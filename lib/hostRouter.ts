import type { PortalHost, PortalService } from './types';

export const CULTURE_HOST: PortalHost = 'culture.vz.gay';
export const FIT_HOST: PortalHost = 'fit.vz.gay';
export const HEALTH_HOST: PortalHost = 'health.vz.gay';

export interface ResolvedPortalTarget {
  host: PortalHost;
  service: PortalService;
  explicitMatch: boolean;
}

/**
 * Normalizes an incoming Host / X-Forwarded-Host / query override into a bare lowercase hostname.
 */
export function normalizeHostname(raw: string | null | undefined): string {
  if (!raw) return '';
  const first = raw.split(',')[0]?.trim().toLowerCase() ?? '';
  const withoutProtocol = first.replace(/^https?:\/\//, '');
  const withoutPath = withoutProtocol.split('/')[0] ?? '';
  return withoutPath.replace(/:\d+$/, '').trim();
}

/**
 * Resolves the canonical VZ Culture portal (culture.vz.gay).
 * VZ Culture is a single-subdomain service (`culture.vz.gay`), while preserving
 * compatibility helpers if explicit `fit` or `health` test parameters are passed.
 */
export function resolvePortalFromRequest(input: {
  hostHeader?: string | null;
  portalQuery?: string | null;
  hostQuery?: string | null;
  pathname?: string | null;
}): ResolvedPortalTarget {
  const queryPortal = (input.portalQuery ?? '').trim().toLowerCase();
  if (queryPortal === 'culture' || queryPortal === 'vzculture' || queryPortal === 'budaya') {
    return { host: CULTURE_HOST, service: 'culture', explicitMatch: true };
  }
  if (queryPortal === 'health' || queryPortal === 'vzhealth') {
    return { host: HEALTH_HOST, service: 'health', explicitMatch: true };
  }
  if (queryPortal === 'fit' || queryPortal === 'vzfit') {
    return { host: FIT_HOST, service: 'fit', explicitMatch: true };
  }

  const queryHost = normalizeHostname(input.hostQuery);
  if (
    queryHost === CULTURE_HOST ||
    queryHost === 'budaya.vz.gay' ||
    queryHost.startsWith('culture.')
  ) {
    return { host: CULTURE_HOST, service: 'culture', explicitMatch: true };
  }
  if (queryHost === HEALTH_HOST || queryHost.startsWith('health.')) {
    return { host: HEALTH_HOST, service: 'health', explicitMatch: true };
  }
  if (queryHost === FIT_HOST || queryHost.startsWith('fit.')) {
    return { host: FIT_HOST, service: 'fit', explicitMatch: true };
  }

  const pathname = (input.pathname ?? '').trim().toLowerCase();
  if (
    pathname === '/atlas' ||
    pathname.startsWith('/atlas/') ||
    pathname === '/studies' ||
    pathname.startsWith('/studies/') ||
    pathname === '/languages' ||
    pathname.startsWith('/languages/') ||
    pathname === '/feeds' ||
    pathname.startsWith('/feeds/') ||
    pathname === '/community' ||
    pathname.startsWith('/community/') ||
    pathname === '/culture' ||
    pathname.startsWith('/culture/')
  ) {
    return { host: CULTURE_HOST, service: 'culture', explicitMatch: true };
  }

  const hostname = normalizeHostname(input.hostHeader);
  if (
    hostname === CULTURE_HOST ||
    hostname === 'budaya.vz.gay' ||
    hostname.startsWith('culture.')
  ) {
    return { host: CULTURE_HOST, service: 'culture', explicitMatch: true };
  }
  if (
    hostname === HEALTH_HOST ||
    hostname === 'kesehatan.vz.gay' ||
    hostname.startsWith('health.')
  ) {
    return { host: HEALTH_HOST, service: 'health', explicitMatch: true };
  }
  if (
    hostname === FIT_HOST ||
    hostname === 'olahraga.vz.gay' ||
    hostname.startsWith('fit.')
  ) {
    return { host: FIT_HOST, service: 'fit', explicitMatch: true };
  }

  // Default canonical portal for VZ Culture single-subdomain service
  return { host: CULTURE_HOST, service: 'culture', explicitMatch: false };
}

export function getHostForService(service: PortalService): PortalHost {
  if (service === 'health') return HEALTH_HOST;
  if (service === 'fit') return FIT_HOST;
  return CULTURE_HOST;
}
