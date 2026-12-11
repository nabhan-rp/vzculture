import type { PortalService } from './types';
import { getRuntimeCloudflareEnv } from './d1Router';
import {
  DEFAULT_VZ_MYACCOUNT_URL,
  DEFAULT_VZ_OIDC_CLIENT_ID,
  DEFAULT_VZ_OIDC_DOMAIN,
  DEFAULT_VZ_OIDC_ISSUER,
  DEFAULT_VZ_OIDC_SCOPES,
  normalizeIssuerUrl,
  parseVzJwt,
  verifyVzJwtWithJwks,
  verifyVzTokenViaUserInfo,
  type ServiceBindingFetcher,
  type VzTokenVerificationMethod,
} from './vzAccountsOidc';

export const DEFAULT_AUTH0_DOMAIN = DEFAULT_VZ_OIDC_DOMAIN;
export const DEFAULT_AUTH0_CLIENT_ID = DEFAULT_VZ_OIDC_CLIENT_ID;
export const DEFAULT_VZ_ISSUER = DEFAULT_VZ_OIDC_ISSUER;
export const VZ_MYACCOUNT_URL = DEFAULT_VZ_MYACCOUNT_URL;
export const VZ_CLIENT_HEADER_NAME = 'x-requested-with';
export const VZ_CLIENT_HEADER_VALUE = 'VZ-Web-Client';

export interface Auth0RuntimeConfig {
  portal: PortalService;
  serviceDomain: string;
  appName: string;
  issuer: string;
  domain: string;
  clientId: string;
  audience: string;
  myAccountUrl: string;
  scope: string;
  redirectUri: string;
  logoutReturnTo: string;
  isPreviewHost: boolean;
}

export interface VzAuthUser {
  sub: string;
  legacyAuth0Sub?: string;
  name: string;
  nickname?: string;
  preferredUsername?: string;
  email?: string;
  vzMail?: string;
  vzMailActivated?: boolean;
  email_verified?: boolean;
  picture?: string;
  avatarInitials: string;
  ownerKey: string;
}

export type TokenVerificationMethod = VzTokenVerificationMethod | 'auth0_userinfo';

export interface VerifiedAuth0Session {
  sub: string;
  legacyAuth0Sub?: string;
  email?: string;
  vzMail?: string;
  vzMailActivated?: boolean;
  preferredUsername?: string;
  name?: string;
  picture?: string;
  verificationMethod: TokenVerificationMethod;
  issuedAt?: number;
  expiresAt: number;
}

export function getSubdomainSessionOptInKey(portal: PortalService): string {
  if (portal === 'culture') return 'vz_auth_subdomain_optin_culture';
  return portal === 'health'
    ? 'vz_auth_subdomain_optin_health'
    : 'vz_auth_subdomain_optin_fit';
}

export function getGuestOwnerKey(portal: PortalService): string {
  if (portal === 'culture') return 'guest:culture';
  return portal === 'health' ? 'guest:health' : 'guest:fit';
}

export function deriveSsoOwnerKey(sub: string, portal: PortalService): string {
  const cleaned = sub.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 88);
  const safeSub = cleaned.length >= 4 ? cleaned : 'member';
  return `sso:${safeSub}:${portal}`;
}

export function deriveUserInitials(name: string): string {
  const tokens = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return 'VZ';
  if (tokens.length === 1) return tokens[0].slice(0, 2).toUpperCase();
  return `${tokens[0][0]}${tokens[1][0]}`.toUpperCase();
}

export function isPreviewOrIframeHost(hostname: string, isFramed: boolean): boolean {
  const lower = hostname.trim().toLowerCase();
  const isLocalOrPreview =
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower.endsWith('.run.app') ||
    lower.endsWith('.webcontainer.io') ||
    lower.endsWith('.stackblitz.io');
  return isLocalOrPreview || isFramed;
}

/**
 * Strictly constrains post-login returnTo targets to same-origin relative
 * paths and strips OAuth callback query parameters (code, state, error).
 */
export function sanitizeSsoReturnTo(rawReturnTo: unknown, currentOrigin: string): string {
  if (typeof rawReturnTo !== 'string') return '/';
  const trimmed = rawReturnTo.trim();
  if (!trimmed || !trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return '/';
  }

  try {
    const parsed = new URL(trimmed, currentOrigin);
    if (parsed.origin !== currentOrigin) return '/';
    parsed.searchParams.delete('code');
    parsed.searchParams.delete('state');
    parsed.searchParams.delete('error');
    parsed.searchParams.delete('error_description');
    const qs = parsed.searchParams.toString();
    return `${parsed.pathname}${qs ? `?${qs}` : ''}`;
  } catch {
    return '/';
  }
}

export function sanitizeHttpsAvatarUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function resolveAuth0RuntimeConfig(
  portal: PortalService,
  origin: string,
  hostname: string,
  isFramed: boolean
): Auth0RuntimeConfig {
  const rawIssuer =
    process.env.NEXT_PUBLIC_VZ_OIDC_ISSUER ||
    process.env.NEXT_PUBLIC_AUTH0_DOMAIN ||
    DEFAULT_VZ_OIDC_ISSUER;
  const issuer = normalizeIssuerUrl(rawIssuer);
  const domain = new URL(issuer).hostname;
  const clientId =
    (
      process.env.NEXT_PUBLIC_VZ_OIDC_CLIENT_ID ||
      process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID ||
      DEFAULT_VZ_OIDC_CLIENT_ID
    ).trim() || DEFAULT_VZ_OIDC_CLIENT_ID;
  const audience = (process.env.NEXT_PUBLIC_VZ_OIDC_AUDIENCE || '').trim();
  const myAccountUrl =
    (process.env.NEXT_PUBLIC_VZ_MYACCOUNT_URL || DEFAULT_VZ_MYACCOUNT_URL).trim() ||
    DEFAULT_VZ_MYACCOUNT_URL;

  const serviceDomain =
    portal === 'culture'
      ? 'culture.vz.gay'
      : portal === 'health'
        ? 'health.vz.gay'
        : 'fit.vz.gay';
  const appName =
    portal === 'culture' ? 'VZ Culture' : portal === 'health' ? 'VZ Health' : 'VZ Fit';
  const safeOrigin = (origin || `https://${serviceDomain}`).replace(/\/+$/, '');

  return {
    portal,
    serviceDomain,
    appName,
    issuer,
    domain,
    clientId,
    audience,
    myAccountUrl,
    scope: DEFAULT_VZ_OIDC_SCOPES,
    redirectUri: `${safeOrigin}/auth/callback`,
    logoutReturnTo: safeOrigin,
    isPreviewHost: isPreviewOrIframeHost(hostname, isFramed),
  };
}

/**
 * Decides whether the current subdomain should attempt to restore a cached Akun VZ
 * session on mount. Guarantees strict subdomain isolation across vz.gay services.
 */
export function shouldRestoreSubdomainSession(params: {
  hasOAuthCallbackParams: boolean;
  subdomainOptInFlag: string | null;
}): boolean {
  if (params.hasOAuthCallbackParams) return true;
  return params.subdomainOptInFlag === '1';
}

export function extractBearerToken(authorizationHeader: string | null): string | null {
  if (!authorizationHeader) return null;
  const match = authorizationHeader.match(/^Bearer\s+([^\s]+)$/i);
  if (!match) return null;
  const token = match[1].trim();
  return token.length >= 16 && token.length <= 4096 ? token : null;
}

/**
 * Computes a fast deterministic FNV-1a integrity checksum for client-side
 * account storage envelopes to detect tampering or corruption.
 */
export function computeAccountStorageChecksum(ownerKey: string, serializedData: string): string {
  const input = `${ownerKey}::${serializedData}::vz_integrity_v2`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

/**
 * Computes a SHA-256 hex digest using standard Web Crypto API so raw bearer
 * tokens are never stored as plaintext keys in server memory caches.
 */
export async function hashTokenSha256(token: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(token);
  const digestBuffer = await crypto.subtle.digest('SHA-256', data);
  const bytes = new Uint8Array(digestBuffer);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export interface ParsedJwtParts {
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
    email?: string;
    vz_mail?: string;
    legacy_auth0_sub?: string;
    name?: string;
  };
  signingInput: string;
  signatureBytes: Uint8Array;
}

export function parseJwtParts(token: string): ParsedJwtParts | null {
  return parseVzJwt(token);
}

const serverUserInfoCache = new Map<string, VerifiedAuth0Session>();

/**
 * Verifies a 3-segment ES256 or RS256 JWT against Akun VZ JWKS (`/.well-known/jwks.json`)
 * via Service Binding `VZACCOUNTS` (if bound) or pinned HTTPS issuer.
 */
export async function verifyJwtWithJwks(
  token: string,
  issuerOrDomain: string,
  expectedAudience?: string,
  serviceBinding?: ServiceBindingFetcher | null
): Promise<VerifiedAuth0Session | null> {
  const issuer = normalizeIssuerUrl(issuerOrDomain);
  return verifyVzJwtWithJwks(token, issuer, {
    expectedAudience,
    serviceBinding,
  });
}

export async function purgeServerTokenCache(authorizationHeader: string | null): Promise<boolean> {
  const token = extractBearerToken(authorizationHeader);
  if (!token) return false;
  const tokenHash = await hashTokenSha256(token);
  return serverUserInfoCache.delete(tokenHash);
}

/**
 * Verifies an Akun VZ Bearer token on the server:
 * 1. Checks SHA-256 hashed in-memory cache (5-minute max TTL).
 * 2. If the token is a 3-segment ES256/RS256 JWT, verifies cryptographic signature
 *    against `https://accounts.vz.gay/.well-known/jwks.json` (preferring Cloudflare
 *    Service Binding `env.VZACCOUNTS` when available).
 * 3. Falls back to `GET https://accounts.vz.gay/oauth/userinfo` (via Service Binding
 *    `VZACCOUNTS` or pinned HTTPS) for opaque tokens or enriched dual-identity claims.
 */
export async function verifyVzBearerToken(
  authorizationHeader: string | null,
  issuerOverride?: string
): Promise<VerifiedAuth0Session | null> {
  const token = extractBearerToken(authorizationHeader);
  if (!token) return null;

  const now = Date.now();
  const tokenHash = await hashTokenSha256(token);
  const cached = serverUserInfoCache.get(tokenHash);
  if (cached && cached.expiresAt > now) {
    return cached;
  }

  const cfEnv = getRuntimeCloudflareEnv();
  const serviceBinding: ServiceBindingFetcher | null = cfEnv?.VZACCOUNTS ?? null;
  const issuer = normalizeIssuerUrl(
    issuerOverride ||
      cfEnv?.VZ_ACCOUNTS_ISSUER ||
      process.env.VZ_ACCOUNTS_ISSUER ||
      process.env.NEXT_PUBLIC_VZ_OIDC_ISSUER ||
      DEFAULT_VZ_OIDC_ISSUER
  );

  // 1. Cryptographic ES256 / RS256 JWKS verification for JWTs
  if (token.split('.').length === 3) {
    const jwksVerified = await verifyVzJwtWithJwks(token, issuer, {
      expectedAudience: process.env.NEXT_PUBLIC_VZ_OIDC_AUDIENCE,
      serviceBinding,
    });
    if (jwksVerified) {
      serverUserInfoCache.set(tokenHash, jwksVerified);
      return jwksVerified;
    }
  }

  // 2. UserInfo verification via Service Binding `VZACCOUNTS` or pinned HTTPS issuer
  const userInfoVerified = await verifyVzTokenViaUserInfo(token, issuer, {
    serviceBinding,
  });
  if (userInfoVerified) {
    serverUserInfoCache.set(tokenHash, userInfoVerified);
    return userInfoVerified;
  }

  return null;
}

/** Backwards-compatible alias for existing route imports */
export const verifyAuth0BearerToken = verifyVzBearerToken;

// Sliding-window per-IP rate limiter for authentication & mutation API endpoints
interface RateWindow {
  count: number;
  resetAt: number;
}

const ipRateWindows = new Map<string, RateWindow>();

export function checkApiRateLimit(
  clientKey: string,
  limit = 40,
  windowMs = 60_000
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const safeKey = (clientKey || 'anon').slice(0, 96);
  const existing = ipRateWindows.get(safeKey);

  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    ipRateWindows.set(safeKey, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}

/**
 * Validates Origin / Referer and custom X-Requested-With header on authenticated
 * or state-changing API requests to prevent cross-site request forgery (CSRF).
 */
export function validateApiRequestSecurity(params: {
  method: string;
  originHeader: string | null;
  hostHeader: string | null;
  requestedWithHeader: string | null;
  requireCustomHeader?: boolean;
}): { ok: boolean; reason?: string } {
  if (params.requireCustomHeader) {
    const rw = (params.requestedWithHeader ?? '').trim();
    if (rw !== VZ_CLIENT_HEADER_VALUE) {
      return { ok: false, reason: 'Missing or invalid X-Requested-With client header' };
    }
  }

  const origin = (params.originHeader ?? '').trim();
  if (origin) {
    try {
      const parsedOrigin = new URL(origin);
      const originHost = parsedOrigin.hostname.toLowerCase();
      const requestHost = (params.hostHeader ?? '')
        .split(',')[0]
        .trim()
        .replace(/:\d+$/, '')
        .toLowerCase();

      const isAllowedVzOrigin =
        originHost === 'culture.vz.gay' ||
        originHost === 'myaccount.vz.gay' ||
        originHost === 'accounts.vz.gay' ||
        originHost === 'fit.vz.gay' ||
        originHost === 'health.vz.gay' ||
        originHost === 'vz.gay' ||
        originHost === 'localhost' ||
        originHost === '127.0.0.1' ||
        originHost.endsWith('.run.app') ||
        (requestHost && originHost === requestHost);

      if (!isAllowedVzOrigin) {
        return { ok: false, reason: 'Untrusted request Origin' };
      }
    } catch {
      return { ok: false, reason: 'Malformed Origin header' };
    }
  } else if (params.method.toUpperCase() !== 'GET' && params.method.toUpperCase() !== 'HEAD') {
    if ((params.requestedWithHeader ?? '').trim() !== VZ_CLIENT_HEADER_VALUE) {
      return { ok: false, reason: 'Missing Origin and X-Requested-With on mutation request' };
    }
  }

  return { ok: true };
}
