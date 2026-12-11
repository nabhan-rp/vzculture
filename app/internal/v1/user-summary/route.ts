import { NextRequest, NextResponse } from 'next/server';
import { getRuntimeCloudflareEnv, resolveServiceD1 } from '@/lib/d1Router';
import {
  buildCultureUserSummary,
  extractInternalUserIdentityHeaders,
  verifyInternalRpcSecret,
} from '@/lib/userSummary';

export const dynamic = 'force-dynamic';

/**
 * GET /internal/v1/user-summary
 *
 * Strictly read-only internal RPC endpoint called via Cloudflare Service Binding
 * by `myaccount.vz.gay` (`vzdashboard`) and sibling services (`vztour` via `VZCULTURE_SERVICE`).
 *
 * Security:
 * - Constant-time verification of `X-VZ-Internal-Secret` against `INTERNAL_RPC_SECRET`.
 * - Dual-identity lookup (`X-VZ-User-Sub`, `X-VZ-Legacy-Sub`, `X-VZ-User-Email`, `X-VZ-Mail`).
 * - Executes strictly parameterized read-only SELECT queries against `vz_culture_db` (`DB_CULTURE`).
 */
export async function GET(req: NextRequest) {
  const cfEnv = getRuntimeCloudflareEnv();
  const configuredSecret = cfEnv?.INTERNAL_RPC_SECRET || process.env.INTERNAL_RPC_SECRET || '';
  const providedSecret = req.headers.get('x-vz-internal-secret');

  if (!verifyInternalRpcSecret(providedSecret, configuredSecret)) {
    return NextResponse.json(
      { ok: false, error: 'UNAUTHORIZED' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const identity = extractInternalUserIdentityHeaders(req.headers);
  if (
    !identity.vzSub &&
    !identity.legacyAuth0Sub &&
    !identity.primaryEmail &&
    !identity.vzMail
  ) {
    return NextResponse.json(
      { ok: false, error: 'MISSING_USER_IDENTITY' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const resolvedD1 = resolveServiceD1(cfEnv, 'culture');
  const summary = await buildCultureUserSummary({
    db: resolvedD1.db,
    identity,
  });

  return NextResponse.json(summary, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
      'X-VZ-Service-Id': 'vzculture',
    },
  });
}
