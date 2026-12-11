'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_AUTH0_CLIENT_ID,
  DEFAULT_AUTH0_DOMAIN,
  DEFAULT_VZ_ISSUER,
  deriveSsoOwnerKey,
  deriveUserInitials,
  getSubdomainSessionOptInKey,
  resolveAuth0RuntimeConfig,
  sanitizeHttpsAvatarUrl,
  sanitizeSsoReturnTo,
  VZ_CLIENT_HEADER_VALUE,
  VZ_MYACCOUNT_URL,
  type Auth0RuntimeConfig,
  type TokenVerificationMethod,
  type VzAuthUser,
} from '@/lib/auth0Config';
import {
  buildVzAuthorizeUrl,
  buildVzLogoutUrl,
  constantTimeEqualString,
  DEFAULT_VZ_OIDC_SCOPES,
  derivePkceChallengeS256,
  generateRandomBase64Url,
  parseVzJwt,
  type PkceSessionTransaction,
} from '@/lib/vzAccountsOidc';
import type { PortalService } from '@/lib/types';

export interface ServerSessionVerificationState {
  verified: boolean;
  verificationMethod: TokenVerificationMethod | null;
  checkedAt: number | null;
  expiresAt: number | null;
}

interface Auth0BridgeValue {
  user: VzAuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  config: Auth0RuntimeConfig;
  isIframePreview: boolean;
  sessionSecurity: ServerSessionVerificationState;
  login: () => Promise<void>;
  signup: () => Promise<void>;
  logout: (options?: { localSubdomainOnly?: boolean }) => Promise<void>;
  verifyServerSession: () => Promise<boolean>;
  getAccessToken: () => Promise<string | null>;
  authFetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
}

const Auth0BridgeContext = createContext<Auth0BridgeValue | null>(null);

const PKCE_TX_STORAGE_KEY = 'vz_culture_oidc_pkce_tx_v1';
const PKCE_TX_MAX_AGE_MS = 10 * 60 * 1000;

interface RawOidcProfile {
  sub?: unknown;
  legacy_auth0_sub?: unknown;
  legacy_sub?: unknown;
  name?: unknown;
  nickname?: unknown;
  preferred_username?: unknown;
  email?: unknown;
  email_verified?: unknown;
  vz_mail?: unknown;
  vz_mail_activated?: unknown;
  picture?: unknown;
}

function mapOidcProfileToUser(raw: RawOidcProfile | null | undefined, portal: PortalService): VzAuthUser | null {
  if (!raw || typeof raw.sub !== 'string' || !raw.sub.trim()) return null;
  const sub = raw.sub.trim();
  const legacyAuth0Sub =
    typeof raw.legacy_auth0_sub === 'string' && raw.legacy_auth0_sub.trim()
      ? raw.legacy_auth0_sub.trim()
      : typeof raw.legacy_sub === 'string' && raw.legacy_sub.trim()
        ? raw.legacy_sub.trim()
        : undefined;
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : undefined;
  const vzMail = typeof raw.vz_mail === 'string' ? raw.vz_mail.trim().toLowerCase() : undefined;
  const preferredUsername =
    typeof raw.preferred_username === 'string' && raw.preferred_username.trim()
      ? raw.preferred_username.trim()
      : undefined;
  const displayName =
    (typeof raw.name === 'string' && raw.name.trim()) ||
    preferredUsername ||
    (typeof raw.nickname === 'string' && raw.nickname.trim()) ||
    email ||
    vzMail ||
    'Anggota Akun VZ';

  return {
    sub,
    legacyAuth0Sub,
    name: displayName,
    nickname: typeof raw.nickname === 'string' ? raw.nickname : preferredUsername,
    preferredUsername,
    email,
    vzMail,
    vzMailActivated: typeof raw.vz_mail_activated === 'boolean' ? raw.vz_mail_activated : undefined,
    email_verified: Boolean(raw.email_verified),
    picture: sanitizeHttpsAvatarUrl(raw.picture),
    avatarInitials: deriveUserInitials(displayName),
    ownerKey: deriveSsoOwnerKey(sub, portal),
  };
}

function writeSubdomainOptIn(portal: PortalService, active: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getSubdomainSessionOptInKey(portal);
    if (active) {
      window.localStorage.setItem(key, '1');
    } else {
      window.localStorage.removeItem(key);
    }
  } catch {
    // ignore storage restrictions
  }
}

function savePkceTransaction(tx: PkceSessionTransaction): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PKCE_TX_STORAGE_KEY, JSON.stringify(tx));
  } catch {
    // ignore storage restrictions
  }
}

function consumePkceTransaction(): PkceSessionTransaction | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(PKCE_TX_STORAGE_KEY);
    window.sessionStorage.removeItem(PKCE_TX_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PkceSessionTransaction>;
    if (
      typeof parsed.state !== 'string' ||
      typeof parsed.nonce !== 'string' ||
      typeof parsed.codeVerifier !== 'string' ||
      typeof parsed.redirectUri !== 'string' ||
      typeof parsed.createdAt !== 'number'
    ) {
      return null;
    }
    if (Date.now() - parsed.createdAt > PKCE_TX_MAX_AGE_MS) {
      return null;
    }
    return {
      state: parsed.state,
      nonce: parsed.nonce,
      codeVerifier: parsed.codeVerifier,
      redirectUri: parsed.redirectUri,
      returnTo: typeof parsed.returnTo === 'string' ? parsed.returnTo : '/',
      createdAt: parsed.createdAt,
    };
  } catch {
    return null;
  }
}

function getInitialConfig(portal: PortalService): Auth0RuntimeConfig {
  const serviceDomain =
    portal === 'culture'
      ? 'culture.vz.gay'
      : portal === 'health'
        ? 'health.vz.gay'
        : 'fit.vz.gay';
  return {
    portal,
    serviceDomain,
    appName:
      portal === 'culture' ? 'VZ Culture' : portal === 'health' ? 'VZ Health' : 'VZ Fit',
    issuer: (process.env.NEXT_PUBLIC_VZ_OIDC_ISSUER || DEFAULT_VZ_ISSUER).trim(),
    domain: DEFAULT_AUTH0_DOMAIN,
    clientId: (
      process.env.NEXT_PUBLIC_VZ_OIDC_CLIENT_ID ||
      process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID ||
      DEFAULT_AUTH0_CLIENT_ID
    ).trim(),
    audience: (process.env.NEXT_PUBLIC_VZ_OIDC_AUDIENCE || '').trim(),
    myAccountUrl: (process.env.NEXT_PUBLIC_VZ_MYACCOUNT_URL || VZ_MYACCOUNT_URL).trim(),
    scope: DEFAULT_VZ_OIDC_SCOPES,
    redirectUri: `https://${serviceDomain}/auth/callback`,
    logoutReturnTo: `https://${serviceDomain}`,
    isPreviewHost: false,
  };
}

const INITIAL_SECURITY_STATE: ServerSessionVerificationState = {
  verified: false,
  verificationMethod: null,
  checkedAt: null,
  expiresAt: null,
};

interface Auth0VzProviderProps {
  portal: PortalService;
  children: ReactNode;
}

export function Auth0VzProvider({ portal, children }: Auth0VzProviderProps) {
  const [config, setConfig] = useState<Auth0RuntimeConfig>(() => getInitialConfig(portal));
  const [isIframePreview, setIsIframePreview] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<VzAuthUser | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [sessionSecurity, setSessionSecurity] =
    useState<ServerSessionVerificationState>(INITIAL_SECURITY_STATE);

  // Tokens remain strictly in volatile React memory (never written to localStorage/sessionStorage)
  const memoryTokenRef = useRef<{
    accessToken: string;
    idToken?: string;
    expiresAt: number;
  } | null>(null);

  const verifyTokenAgainstServer = useCallback(async (token: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/session', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Requested-With': VZ_CLIENT_HEADER_VALUE,
        },
        cache: 'no-store',
      });
      if (!res.ok) {
        setSessionSecurity(INITIAL_SECURITY_STATE);
        return false;
      }
      const data = (await res.json()) as {
        authenticated?: boolean;
        verificationMethod?: TokenVerificationMethod;
        expiresAt?: number;
      };
      if (data.authenticated) {
        setSessionSecurity({
          verified: true,
          verificationMethod: data.verificationMethod ?? 'jwks_es256',
          checkedAt: Date.now(),
          expiresAt: typeof data.expiresAt === 'number' ? data.expiresAt : null,
        });
        return true;
      }
      setSessionSecurity(INITIAL_SECURITY_STATE);
      return false;
    } catch {
      setSessionSecurity(INITIAL_SECURITY_STATE);
      return false;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let active = true;

    let framed = false;
    try {
      framed = window.self !== window.top;
    } catch {
      framed = true;
    }

    const runtimeCfg = resolveAuth0RuntimeConfig(
      portal,
      window.location.origin,
      window.location.hostname,
      framed
    );

    queueMicrotask(() => {
      if (!active) return;
      setConfig(runtimeCfg);
      setIsIframePreview(framed);
      setAuthError(null);
    });

    const params = new URLSearchParams(window.location.search);
    const hasCallbackError = params.has('error');
    const code = params.get('code');
    const returnedState = params.get('state');
    const hasCallbackCode = Boolean(code && returnedState);

    if (hasCallbackError) {
      consumePkceTransaction();
      const errCode = params.get('error') || 'auth_error';
      const errDesc = params.get('error_description') || '';
      const cleanPath =
        window.location.pathname === '/auth/callback'
          ? '/'
          : sanitizeSsoReturnTo(
              `${window.location.pathname}${window.location.search}`,
              window.location.origin
            );
      window.history.replaceState({}, document.title, cleanPath);
      queueMicrotask(() => {
        if (!active) return;
        setAuthError(
          errDesc
            ? `Proses masuk dibatalkan (${errCode}): ${errDesc}`
            : `Proses masuk tidak dapat diselesaikan (${errCode}).`
        );
        setUser(null);
        setSessionSecurity(INITIAL_SECURITY_STATE);
        setIsLoading(false);
      });
      return () => {
        active = false;
      };
    }

    if (!hasCallbackCode) {
      return () => {
        active = false;
      };
    }

    const timeoutId = window.setTimeout(() => {
      if (!active) return;
      setIsLoading(false);
    }, 8000);

    queueMicrotask(() => {
      if (active) setIsLoading(true);
    });

    (async () => {
      try {
        const tx = consumePkceTransaction();
        if (!tx || !returnedState || !constantTimeEqualString(tx.state, returnedState)) {
          throw new Error('Sesi masuk tidak valid atau sudah kedaluwarsa. Silakan coba masuk lagi.');
        }

        const tokenEndpoint = new URL('/oauth/token', runtimeCfg.issuer).toString();
        const formBody = new URLSearchParams({
          grant_type: 'authorization_code',
          code: code!,
          client_id: runtimeCfg.clientId,
          redirect_uri: tx.redirectUri,
          code_verifier: tx.codeVerifier,
        });

        const tokenRes = await fetch(tokenEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'application/json',
          },
          body: formBody.toString(),
        });

        if (!tokenRes.ok) {
          throw new Error('Gagal menukar kode masuk dengan Akun VZ. Silakan ulangi kembali.');
        }

        const tokenJson = (await tokenRes.json()) as {
          access_token?: string;
          id_token?: string;
          expires_in?: number;
        };

        if (!tokenJson.access_token) {
          throw new Error('Respons masuk dari Akun VZ tidak lengkap.');
        }

        const expiresInSec =
          typeof tokenJson.expires_in === 'number' && tokenJson.expires_in > 0
            ? tokenJson.expires_in
            : 3600;

        let profile: RawOidcProfile | null = null;
        if (tokenJson.id_token) {
          const parsedId = parseVzJwt(tokenJson.id_token);
          if (parsedId) {
            if (parsedId.payload.nonce && !constantTimeEqualString(parsedId.payload.nonce, tx.nonce)) {
              throw new Error('Validasi sesi masuk tidak cocok. Silakan coba masuk lagi.');
            }
            profile = parsedId.payload as RawOidcProfile;
          }
        }

        // Enrich profile from /oauth/userinfo when available
        try {
          const userInfoRes = await fetch(new URL('/oauth/userinfo', runtimeCfg.issuer).toString(), {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${tokenJson.access_token}`,
              Accept: 'application/json',
            },
            cache: 'no-store',
          });
          if (userInfoRes.ok) {
            const uiData = (await userInfoRes.json()) as RawOidcProfile;
            profile = { ...(profile ?? {}), ...uiData };
          }
        } catch {
          // Keep verified ID token claims if userinfo call fails
        }

        const mapped = mapOidcProfileToUser(profile, portal);
        if (!mapped) {
          throw new Error('Profil Akun VZ tidak ditemukan.');
        }

        memoryTokenRef.current = {
          accessToken: tokenJson.access_token,
          idToken: tokenJson.id_token,
          expiresAt: Date.now() + Math.min(expiresInSec, 3600) * 1000,
        };
        writeSubdomainOptIn(portal, true);

        const safeReturnTo = sanitizeSsoReturnTo(tx.returnTo, window.location.origin);
        window.history.replaceState({}, document.title, safeReturnTo);

        if (active) {
          setUser(mapped);
          await verifyTokenAgainstServer(tokenJson.access_token);
        }
      } catch (err) {
        if (!active) return;
        memoryTokenRef.current = null;
        writeSubdomainOptIn(portal, false);
        setUser(null);
        setSessionSecurity(INITIAL_SECURITY_STATE);
        const cleanFallback =
          window.location.pathname === '/auth/callback' ? '/' : window.location.pathname;
        window.history.replaceState({}, document.title, cleanFallback);
        setAuthError(
          err instanceof Error
            ? err.message
            : 'Gagal menyelesaikan proses masuk Akun VZ.'
        );
      } finally {
        window.clearTimeout(timeoutId);
        if (active) setIsLoading(false);
      }
    })();

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, [portal, verifyTokenAgainstServer]);

  const startAuthFlow = useCallback(
    async (mode: 'login' | 'signup') => {
      if (typeof window === 'undefined') return;
      setAuthError(null);
      setIsLoading(true);

      try {
        const safeReturnTo = sanitizeSsoReturnTo(
          `${window.location.pathname}${window.location.search}`,
          window.location.origin
        );
        const codeVerifier = generateRandomBase64Url(48);
        const codeChallenge = await derivePkceChallengeS256(codeVerifier);
        const state = generateRandomBase64Url(24);
        const nonce = generateRandomBase64Url(24);

        savePkceTransaction({
          state,
          nonce,
          codeVerifier,
          redirectUri: config.redirectUri,
          returnTo: safeReturnTo,
          createdAt: Date.now(),
        });
        writeSubdomainOptIn(portal, true);

        const authorizeUrl = buildVzAuthorizeUrl({
          issuer: config.issuer,
          clientId: config.clientId,
          redirectUri: config.redirectUri,
          codeChallenge,
          state,
          nonce,
          scope: config.scope,
          mode,
        });

        window.location.assign(authorizeUrl);
      } catch (err) {
        writeSubdomainOptIn(portal, false);
        setIsLoading(false);
        setAuthError(
          err instanceof Error
            ? err.message
            : 'Tidak dapat membuka halaman masuk Akun VZ saat ini.'
        );
      }
    },
    [config, portal]
  );

  const login = useCallback(() => startAuthFlow('login'), [startAuthFlow]);
  const signup = useCallback(() => startAuthFlow('signup'), [startAuthFlow]);

  const logout = useCallback(
    async (options?: { localSubdomainOnly?: boolean }) => {
      const existingToken = memoryTokenRef.current?.accessToken ?? null;
      const existingIdToken = memoryTokenRef.current?.idToken ?? null;
      memoryTokenRef.current = null;
      writeSubdomainOptIn(portal, false);
      setUser(null);
      setAuthError(null);
      setSessionSecurity(INITIAL_SECURITY_STATE);

      if (typeof window === 'undefined') return;

      if (existingToken) {
        try {
          await fetch('/api/auth/session', {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${existingToken}`,
              'X-Requested-With': VZ_CLIENT_HEADER_VALUE,
            },
          });
        } catch {
          // ignore network errors during logout purge
        }
      }

      if (options?.localSubdomainOnly || isIframePreview) {
        return;
      }

      const logoutUrl = buildVzLogoutUrl({
        issuer: config.issuer,
        clientId: config.clientId,
        postLogoutRedirectUri: config.logoutReturnTo,
        idTokenHint: existingIdToken,
      });
      window.location.assign(logoutUrl);
    },
    [config, isIframePreview, portal]
  );

  const getAccessToken = useCallback(async (): Promise<string | null> => {
    if (!user) return null;
    const cached = memoryTokenRef.current;
    if (cached && cached.expiresAt > Date.now() + 15_000) {
      return cached.accessToken;
    }
    return null;
  }, [user]);

  const verifyServerSession = useCallback(async (): Promise<boolean> => {
    const token = await getAccessToken();
    if (!token) {
      setSessionSecurity(INITIAL_SECURITY_STATE);
      return false;
    }
    return verifyTokenAgainstServer(token);
  }, [getAccessToken, verifyTokenAgainstServer]);

  const authFetch = useCallback(
    async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const headers = new Headers(init?.headers);
      headers.set('X-Requested-With', VZ_CLIENT_HEADER_VALUE);
      const token = await getAccessToken();
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return fetch(input, { ...init, headers });
    },
    [getAccessToken]
  );

  const value = useMemo<Auth0BridgeValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      authError,
      config,
      isIframePreview,
      sessionSecurity,
      login,
      signup,
      logout,
      verifyServerSession,
      getAccessToken,
      authFetch,
    }),
    [
      user,
      isLoading,
      authError,
      config,
      isIframePreview,
      sessionSecurity,
      login,
      signup,
      logout,
      verifyServerSession,
      getAccessToken,
      authFetch,
    ]
  );

  return <Auth0BridgeContext.Provider value={value}>{children}</Auth0BridgeContext.Provider>;
}

export function useAuth0Vz(): Auth0BridgeValue {
  const ctx = useContext(Auth0BridgeContext);
  if (!ctx) {
    throw new Error('useAuth0Vz must be used within Auth0VzProvider');
  }
  return ctx;
}

export const VzAccountProvider = Auth0VzProvider;
export const useVzAccount = useAuth0Vz;
