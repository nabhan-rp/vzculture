/**
 * Cloudflare Worker Entrypoint for VZ Culture (culture.vz.gay).
 * Wraps the OpenNext Cloudflare bundle (.open-next/worker.js) matching the exact
 * architecture of nabhan-rp/vzlibrary, nabhan-rp/vzfithealth, and nabhan-rp/vzbuilder:
 * 1. Normalizes and forwards `X-VZ-Portal-Host` from incoming subdomain or Service Binding requests
 *    (preserving full compatibility when called by `myaccount.vz.gay` (`VZCULTURE`) or `vztour` (`VZCULTURE_SERVICE`)).
 * 2. Exposes Cloudflare D1 (`DB_CULTURE`), KV (`CULTURE_CACHE_KV`), Akun VZ Service Binding (`VZACCOUNTS`),
 *    `INTERNAL_RPC_SECRET`, and ecosystem Service Bindings via `globalThis.__VZ_CF_ENV__`.
 * 3. Runs scheduled Cron warm-ups for Official Cultural/UNESCO RSS feeds and heritage climate caches.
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
    headers.set('x-vz-original-host', incomingHost);
    headers.set('x-vz-portal-host', portalHost);

    const forwardedRequest = new Request(request, { headers });
    const response = await openNextWorker.fetch(forwardedRequest, env, ctx);
    const outHeaders = new Headers(response.headers);
    outHeaders.set('X-VZ-Portal-Host', portalHost);
    outHeaders.set('X-VZ-Service-Id', 'vzculture');

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: outHeaders,
    });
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
