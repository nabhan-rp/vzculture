/**
 * Akun VZ (https://accounts.vz.gay) OIDC Authorization Code + PKCE (S256)
 * Client & Server Verification Engine for VZ Culture (culture.vz.gay).
 *
 * Replaces @auth0/auth0-spa-js completely while maintaining full dual-identity
 * continuity (`vzSub`, `legacyAuth0Sub`, `primaryEmail`, `vzMail`) for users
 * migrating from legacy Auth0 accounts.
 */
import type { PortalService } from './types';

export const DEFAULT_VZ_OIDC_ISSUER = 'https://accounts.vz.gay';
export const DEFAULT_VZ_OIDC_DOMAIN = 'accounts.vz.gay';
export const DEFAULT_VZ_OIDC_CLIENT_ID = 'vzculture';
export const DEFAULT_VZ_MYACCOUNT_URL = 'https://myaccount.vz.gay';
export const DEFAULT_VZ_OIDC_SCOPES = 'openid profile email';

export interface ServiceBindingFetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export interface VzOidcRuntimeConfig {
  portal: PortalService;
  serviceDomain: string;
  appName: string;
  issuer: string;
  domain: string;
  clientId: string;
  myAccountUrl: string;
  redirectUri: string;
  logoutReturnTo: string;
  scope: string;
  isPreviewHost: boolean;
}

export interface VzIdentityClaims {
  sub: string;
  legacyAuth0Sub?: string;
  email?: string;
  vzMail?: string;
  vzMailActivated?: boolean;
  preferredUsername?: string;
  name?: string;
  picture?: string;
  emailVerified?: boolean;
}

export interface DualIdentityCandidates {
  primarySub: string;
  subs: string[];
  emails: string[];
  actorKeys: string[];
}

export type VzTokenVerificationMethod =
  | 'jwks_es256'
  | 'jwks_rs256'
  | 'vzaccounts_service_binding'
  | 'oidc_userinfo';

export interface VerifiedVzSession extends VzIdentityClaims {
  verificationMethod: VzTokenVerificationMethod;
  issuedAt?: number;
  expiresAt: number;
}

export interface PkceSessionTransaction {
  state: string;
  nonce: string;
  codeVerifier: string;
  redirectUri: string;
  returnTo: string;
  createdAt: number;
}

/**
 * Constant-time string comparison (prevents timing attacks on internal RPC secrets
 * and OAuth state / PKCE verification).
 */
export function constantTimeEqualString(a: string, b: string): boolean {
  const aBytes = new TextEncoder().encode(a);
  const bBytes = new TextEncoder().encode(b);
  const maxLen = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < maxLen; i += 1) {
    const ba = i < aBytes.length ? aBytes[i] : 0;
    const bb = i < bBytes.length ? bBytes[i] : 0;
    diff |= ba ^ bb;
  }
  return diff === 0;
}

export function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 =
    typeof btoa === 'function' ? btoa(binary) : Buffer.from(bytes).toString('base64');
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64UrlDecodeToBytes(input: string): Uint8Array {
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  if (typeof atob === 'function') {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(padded, 'base64'));
}

export function base64UrlDecodeToJson<T>(input: string): T | null {
  try {
    const bytes = base64UrlDecodeToBytes(input);
    const text = new TextDecoder().decode(bytes);
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

/**
 * Generates a high-entropy URL-safe random token for PKCE code_verifier, OAuth state, or OIDC nonce.
 * RFC 7636 requires code_verifier to be 43–128 characters. 48 random bytes => 64 base64url chars.
 */
export function generateRandomBase64Url(byteLength = 48): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

/**
 * Derives an RFC 7636 PKCE S256 code_challenge = BASE64URL(SHA256(ASCII(code_verifier))).
 */
export async function derivePkceChallengeS256(codeVerifier: string): Promise<string> {
  const data = new TextEncoder().encode(codeVerifier);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  return base64UrlEncode(digest);
}

export async function verifyPkceS256(
  codeVerifier: string,
  expectedChallenge: string
): Promise<boolean> {
  if (!codeVerifier || codeVerifier.length < 43 || codeVerifier.length > 128) {
    return false;
  }
  const computed = await derivePkceChallengeS256(codeVerifier);
  return constantTimeEqualString(computed, expectedChallenge);
}

export function normalizeIssuerUrl(raw?: string | null): string {
  const trimmed = (raw || '').trim().replace(/\/+$/, '');
  if (!trimmed) return DEFAULT_VZ_OIDC_ISSUER;
  try {
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'https:') return DEFAULT_VZ_OIDC_ISSUER;
    return parsed.origin;
  } catch {
    return DEFAULT_VZ_OIDC_ISSUER;
  }
}

export function buildVzAuthorizeUrl(params: {
  issuer?: string;
  clientId: string;
  redirectUri: string;
  codeChallenge: string;
  state: string;
  nonce: string;
  scope?: string;
  mode?: 'login' | 'signup';
}): string {
  const issuer = normalizeIssuerUrl(params.issuer);
  const url = new URL('/oauth/authorize', issuer);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('client_id', params.clientId);
  url.searchParams.set('redirect_uri', params.redirectUri);
  url.searchParams.set('scope', params.scope || DEFAULT_VZ_OIDC_SCOPES);
  url.searchParams.set('state', params.state);
  url.searchParams.set('nonce', params.nonce);
  url.searchParams.set('code_challenge', params.codeChallenge);
  url.searchParams.set('code_challenge_method', 'S256');
  if (params.mode === 'signup') {
    url.searchParams.set('screen_hint', 'signup');
  }
  return url.toString();
}

export function buildVzLogoutUrl(params: {
  issuer?: string;
  clientId: string;
  postLogoutRedirectUri: string;
  idTokenHint?: string | null;
}): string {
  const issuer = normalizeIssuerUrl(params.issuer);
  const url = new URL('/oauth/logout', issuer);
  url.searchParams.set('client_id', params.clientId);
  url.searchParams.set('post_logout_redirect_uri', params.postLogoutRedirectUri);
  url.searchParams.set('returnTo', params.postLogoutRedirectUri);
  if (params.idTokenHint) {
    url.searchParams.set('id_token_hint', params.idTokenHint);
  }
  return url.toString();
}

export function deriveCultureActorKey(sub: string, portal: PortalService = 'culture'): string {
  const cleaned = sub.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 88);
  const safeSub = cleaned.length >= 4 ? cleaned : 'member';
  return `sso:${safeSub}:${portal}`;
}

/**
 * Dual-identity lookup helper matching `vzdashboard/src/lib/dashboardCore.ts`.
 * Produces deduplicated subs, lowercase emails, and derived `actor_key` candidates
 * across both Akun VZ (`vzu_*`) and legacy Auth0 (`auth0|...`) accounts so existing
 * cultural notes, saved collections, forum posts, and archive connectors remain linked.
 */
export function buildDualIdentityCandidates(params: {
  vzSub?: string | null;
  legacyAuth0Sub?: string | null;
  primaryEmail?: string | null;
  vzMail?: string | null;
}): DualIdentityCandidates {
  const subs = Array.from(
    new Set(
      [params.vzSub, params.legacyAuth0Sub]
        .map((v) => String(v ?? '').trim())
        .filter(Boolean)
    )
  );
  const emails = Array.from(
    new Set(
      [params.primaryEmail, params.vzMail]
        .map((v) => String(v ?? '').trim().toLowerCase())
        .filter(Boolean)
    )
  );

  const actorKeySet = new Set<string>();
  for (const sub of subs) {
    actorKeySet.add(sub);
    actorKeySet.add(deriveCultureActorKey(sub, 'culture'));
    actorKeySet.add(deriveCultureActorKey(sub, 'fit'));
    actorKeySet.add(deriveCultureActorKey(sub, 'health'));
  }
  for (const email of emails) {
    actorKeySet.add(email);
  }

  return {
    primarySub: subs[0] || emails[0] || '',
    subs,
    emails,
    actorKeys: Array.from(actorKeySet),
  };
}

export interface ParsedVzJwt {
  header: {
    alg?: string;
    typ?: string;
    kid?: string;
  };
  payload: {
    iss?: string;
    sub?: string;
    aud?: string | string[];
    exp?: number;
    nbf?: number;
    iat?: number;
    nonce?: string;
    email?: string;
    email_verified?: boolean;
    name?: string;
    preferred_username?: string;
    picture?: string;
    vz_mail?: string;
    vz_mail_activated?: boolean;
    legacy_auth0_sub?: string;
    legacy_sub?: string;
  };
  signingInput: string;
  signatureBytes: Uint8Array;
}

export function parseVzJwt(token: string): ParsedVzJwt | null {
  const segments = token.split('.');
  if (segments.length !== 3) return null;
  const [rawHeader, rawPayload, rawSig] = segments;
  if (!rawHeader || !rawPayload || !rawSig) return null;

  const header = base64UrlDecodeToJson<ParsedVzJwt['header']>(rawHeader);
  const payload = base64UrlDecodeToJson<ParsedVzJwt['payload']>(rawPayload);
  if (!header || !payload) return null;

  try {
    const signatureBytes = base64UrlDecodeToBytes(rawSig);
    return {
      header,
      payload,
      signingInput: `${rawHeader}.${rawPayload}`,
      signatureBytes,
    };
  } catch {
    return null;
  }
}

export interface JwkKeyEntry extends JsonWebKey {
  kid?: string;
  alg?: string;
  use?: string;
}

interface CachedJwks {
  keys: JwkKeyEntry[];
  expiresAt: number;
}

const jwksCacheByIssuer = new Map<string, CachedJwks>();

export function clearJwksCacheForTests(): void {
  jwksCacheByIssuer.clear();
}

export async function fetchVzJwks(
  issuer: string,
  options?: {
    serviceBinding?: ServiceBindingFetcher | null;
    fetchImpl?: typeof fetch;
    bypassCache?: boolean;
  }
): Promise<JwkKeyEntry[]> {
  const safeIssuer = normalizeIssuerUrl(issuer);
  const now = Date.now();
  if (!options?.bypassCache) {
    const cached = jwksCacheByIssuer.get(safeIssuer);
    if (cached && cached.expiresAt > now) {
      return cached.keys;
    }
  }

  const jwksUrl = `${safeIssuer}/.well-known/jwks.json`;
  const doFetch = async (): Promise<Response> => {
    if (options?.serviceBinding) {
      return options.serviceBinding.fetch(jwksUrl, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
    }
    const fn = options?.fetchImpl ?? fetch;
    return fn(jwksUrl, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });
  };

  try {
    const res = await doFetch();
    if (!res.ok) return [];
    const data = (await res.json()) as { keys?: unknown };
    if (!Array.isArray(data.keys)) return [];
    const keys = data.keys.filter((k): k is JwkKeyEntry => Boolean(k && typeof k === 'object'));

    if (!options?.bypassCache && keys.length > 0) {
      jwksCacheByIssuer.set(safeIssuer, {
        keys,
        expiresAt: now + 5 * 60 * 1000,
      });
    }
    return keys;
  } catch {
    return [];
  }
}

/**
 * Cryptographically verifies a 3-segment ES256 (ECDSA P-256 — native Akun VZ)
 * or RS256 (RSA PKCS#1 v1.5 — legacy compatible) JWT against the issuer JWKS.
 */
export async function verifyVzJwtWithJwks(
  token: string,
  issuer = DEFAULT_VZ_OIDC_ISSUER,
  options?: {
    expectedAudience?: string;
    serviceBinding?: ServiceBindingFetcher | null;
    fetchImpl?: typeof fetch;
    bypassCache?: boolean;
  }
): Promise<VerifiedVzSession | null> {
  const parsed = parseVzJwt(token);
  if (!parsed) return null;

  const alg = parsed.header.alg;
  if (alg !== 'ES256' && alg !== 'RS256') {
    return null;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const { payload } = parsed;

  if (typeof payload.sub !== 'string' || !payload.sub.trim()) return null;
  if (typeof payload.exp === 'number' && payload.exp <= nowSec - 15) return null;
  if (typeof payload.nbf === 'number' && payload.nbf > nowSec + 15) return null;

  const safeIssuer = normalizeIssuerUrl(issuer);
  if (payload.iss !== safeIssuer && payload.iss !== `${safeIssuer}/`) {
    return null;
  }

  if (options?.expectedAudience && options.expectedAudience.trim()) {
    const audList = Array.isArray(payload.aud)
      ? payload.aud
      : typeof payload.aud === 'string'
        ? [payload.aud]
        : [];
    if (!audList.includes(options.expectedAudience.trim())) {
      return null;
    }
  }

  try {
    const keys = await fetchVzJwks(safeIssuer, options);
    const expectedKty = alg === 'ES256' ? 'EC' : 'RSA';
    const matchingJwk = keys.find((k) => {
      const ktyMatches = k.kty === expectedKty;
      const useMatches = !k.use || k.use === 'sig';
      const kidMatches = parsed.header.kid ? k.kid === parsed.header.kid : true;
      return ktyMatches && useMatches && kidMatches;
    });
    if (!matchingJwk) return null;

    const dataBytes = new TextEncoder().encode(parsed.signingInput);
    let isValid = false;

    if (alg === 'ES256') {
      const cryptoKey = await crypto.subtle.importKey(
        'jwk',
        matchingJwk,
        { name: 'ECDSA', namedCurve: 'P-256' },
        false,
        ['verify']
      );
      isValid = await crypto.subtle.verify(
        { name: 'ECDSA', hash: 'SHA-256' },
        cryptoKey,
        parsed.signatureBytes as unknown as BufferSource,
        dataBytes
      );
    } else {
      const cryptoKey = await crypto.subtle.importKey(
        'jwk',
        matchingJwk,
        { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
        false,
        ['verify']
      );
      isValid = await crypto.subtle.verify(
        'RSASSA-PKCS1-v1_5',
        cryptoKey,
        parsed.signatureBytes as unknown as BufferSource,
        dataBytes
      );
    }

    if (!isValid) return null;

    const expMs =
      typeof payload.exp === 'number'
        ? Math.min(payload.exp * 1000, Date.now() + 5 * 60 * 1000)
        : Date.now() + 5 * 60 * 1000;

    return {
      sub: payload.sub.trim(),
      legacyAuth0Sub:
        typeof payload.legacy_auth0_sub === 'string' && payload.legacy_auth0_sub.trim()
          ? payload.legacy_auth0_sub.trim()
          : typeof payload.legacy_sub === 'string' && payload.legacy_sub.trim()
            ? payload.legacy_sub.trim()
            : undefined,
      email: typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : undefined,
      vzMail:
        typeof payload.vz_mail === 'string' ? payload.vz_mail.trim().toLowerCase() : undefined,
      vzMailActivated:
        typeof payload.vz_mail_activated === 'boolean' ? payload.vz_mail_activated : undefined,
      preferredUsername:
        typeof payload.preferred_username === 'string'
          ? payload.preferred_username.trim()
          : undefined,
      name: typeof payload.name === 'string' ? payload.name.trim() : undefined,
      picture: typeof payload.picture === 'string' ? payload.picture.trim() : undefined,
      emailVerified:
        typeof payload.email_verified === 'boolean' ? payload.email_verified : undefined,
      verificationMethod: alg === 'ES256' ? 'jwks_es256' : 'jwks_rs256',
      issuedAt: typeof payload.iat === 'number' ? payload.iat * 1000 : undefined,
      expiresAt: expMs,
    };
  } catch {
    return null;
  }
}

/**
 * Verifies a Bearer token against Akun VZ `/oauth/userinfo` (preferring Cloudflare
 * Service Binding `env.VZACCOUNTS` when available, with HTTPS fallback to
 * `https://accounts.vz.gay/oauth/userinfo`).
 */
export async function verifyVzTokenViaUserInfo(
  token: string,
  issuer = DEFAULT_VZ_OIDC_ISSUER,
  options?: {
    serviceBinding?: ServiceBindingFetcher | null;
    fetchImpl?: typeof fetch;
  }
): Promise<VerifiedVzSession | null> {
  const safeIssuer = normalizeIssuerUrl(issuer);
  const endpoint = `${safeIssuer}/oauth/userinfo`;

  try {
    const res = options?.serviceBinding
      ? await options.serviceBinding.fetch(endpoint, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        })
      : await (options?.fetchImpl ?? fetch)(endpoint, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
          cache: 'no-store',
        });

    if (!res.ok) return null;

    const payload = (await res.json()) as {
      sub?: unknown;
      legacy_auth0_sub?: unknown;
      legacy_sub?: unknown;
      email?: unknown;
      email_verified?: unknown;
      vz_mail?: unknown;
      vz_mail_activated?: unknown;
      preferred_username?: unknown;
      name?: unknown;
      picture?: unknown;
    };

    if (typeof payload.sub !== 'string' || !payload.sub.trim()) return null;

    const now = Date.now();
    return {
      sub: payload.sub.trim(),
      legacyAuth0Sub:
        typeof payload.legacy_auth0_sub === 'string' && payload.legacy_auth0_sub.trim()
          ? payload.legacy_auth0_sub.trim()
          : typeof payload.legacy_sub === 'string' && payload.legacy_sub.trim()
            ? payload.legacy_sub.trim()
            : undefined,
      email: typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : undefined,
      vzMail:
        typeof payload.vz_mail === 'string' ? payload.vz_mail.trim().toLowerCase() : undefined,
      vzMailActivated:
        typeof payload.vz_mail_activated === 'boolean' ? payload.vz_mail_activated : undefined,
      preferredUsername:
        typeof payload.preferred_username === 'string'
          ? payload.preferred_username.trim()
          : undefined,
      name: typeof payload.name === 'string' ? payload.name.trim() : undefined,
      picture: typeof payload.picture === 'string' ? payload.picture.trim() : undefined,
      emailVerified:
        typeof payload.email_verified === 'boolean' ? payload.email_verified : undefined,
      verificationMethod: options?.serviceBinding
        ? 'vzaccounts_service_binding'
        : 'oidc_userinfo',
      issuedAt: now,
      expiresAt: now + 5 * 60 * 1000,
    };
  } catch {
    return null;
  }
}
