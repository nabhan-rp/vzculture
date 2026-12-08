/**
 * Cloudflare Worker Entrypoint for VZ Culture (culture.vz.gay).
 * Wraps the OpenNext Cloudflare bundle (.open-next/worker.js) to:
 * 1. Normalize and forward `X-VZ-Portal-Host` from incoming subdomain requests.
 * 2. Expose Cloudflare D1 (`DB_CULTURE`) and KV (`CULTURE_CACHE_KV`) bindings
 *    to server-side API routes for multi-user AES-256-GCM encrypted archive connector vaults.
 * 3. Run scheduled Cron warm-ups for Official Cultural RSS feeds and Open-Meteo heritage site climate caches.
 */
import openNextWorker from '../.open-next/worker.js';

function resolveCanonicalPortalHost(rawHost) {
  const cleaned = String(rawHost || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '');
  if (cleaned === 'culture.vz.gay' || cleaned.startsWith('culture.')) {
    return 'culture.vz.gay';
  }
  if (cleaned === 'health.vz.gay' || cleaned.startsWith('health.')) {
    return 'health.vz.gay';
  }
  if (cleaned === 'fit.vz.gay' || cleaned.startsWith('fit.')) {
    return 'fit.vz.gay';
  }
  return 'culture.vz.gay';
}

const workerHandler = {
  async fetch(request, env, ctx) {
    globalThis.__VZ_CF_ENV__ = env;

    const incomingHost =
      request.headers.get('x-original-host') ||
      request.headers.get('x-forwarded-host') ||
      request.headers.get('host') ||
      'culture.vz.gay';

    const portalHost = resolveCanonicalPortalHost(incomingHost);
    const headers = new Headers(request.headers);
    headers.set('x-vz-portal-host', portalHost);

    const forwardedRequest = new Request(request, { headers });
    return openNextWorker.fetch(forwardedRequest, env, ctx);
  },

  async scheduled(_controller, env, ctx) {
    globalThis.__VZ_CF_ENV__ = env;
    if (!env.WORKER_SELF_REFERENCE) return;
    ctx.waitUntil(
      Promise.allSettled([
        env.WORKER_SELF_REFERENCE.fetch('https://culture.vz.gay/api/health-feeds', {
          headers: { 'x-vz-portal-host': 'culture.vz.gay' },
        }),
        env.WORKER_SELF_REFERENCE.fetch('https://culture.vz.gay/api/environment?city=yogyakarta', {
          headers: { 'x-vz-portal-host': 'culture.vz.gay' },
        }),
      ])
    );
  },
};

export default workerHandler;
