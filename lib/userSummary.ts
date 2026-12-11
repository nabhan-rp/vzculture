/**
 * Strictly Read-Only Internal User Summary Engine for VZ Culture (`vzculture`).
 *
 * Called by `myaccount.vz.gay` (`vzdashboard`) and sibling services (`vztour`)
 * via Cloudflare Service Binding on `GET /internal/v1/user-summary`.
 *
 * Security invariants:
 * - Constant-time verification of `X-VZ-Internal-Secret` against `env.INTERNAL_RPC_SECRET`.
 * - Every D1 query passes `assertReadOnlyUserSelectSql` (single SELECT + parameterized WHERE).
 * - Zero mutations (INSERT / UPDATE / DELETE / DDL are structurally blocked).
 * - Dual-identity lookup resolves both Akun VZ (`vzSub`, `vzMail`) and legacy Auth0
 *   (`legacyAuth0Sub`, `primaryEmail`) records seamlessly.
 */
import type { D1DatabaseLike } from './d1Router';
import {
  buildDualIdentityCandidates,
  constantTimeEqualString,
} from './vzAccountsOidc';

const FORBIDDEN_WRITE_SQL_PATTERN =
  /\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE|ATTACH|DETACH|PRAGMA|VACUUM|REINDEX|BEGIN|COMMIT|ROLLBACK)\b/i;

export interface CultureSummaryHighlight {
  label: string;
  labelId: string;
  labelEn: string;
  value: string;
}

export interface CultureUserSummaryResponse {
  ok: true;
  serviceId: 'vzculture';
  status: 'active';
  hasActivity: boolean;
  headline: string;
  summaryId: string;
  summaryEn: string;
  itemCount: number;
  lastActivityAt: string | null;
  highlights: CultureSummaryHighlight[];
}

export interface InternalUserHeaders {
  vzSub: string;
  legacyAuth0Sub: string;
  primaryEmail: string;
  vzMail: string;
}

/**
 * Verifies the internal RPC shared secret in constant time.
 * Fails closed whenever the server secret is unset or empty.
 */
export function verifyInternalRpcSecret(
  providedHeader: string | null | undefined,
  configuredSecret: string | null | undefined
): boolean {
  const expected = (configuredSecret || '').trim();
  const provided = (providedHeader || '').trim();
  if (!expected || !provided) return false;
  return constantTimeEqualString(provided, expected);
}

/**
 * Extracts user identity headers sent by `myaccount.vz.gay` (`vzdashboard`)
 * or sibling Service Binding callers (`vztour`).
 * Accepts both `X-VZ-Mail` and `X-VZ-User-VzMail` for full compatibility.
 */
export function extractInternalUserIdentityHeaders(headers: Headers): InternalUserHeaders {
  const vzSub = (headers.get('x-vz-user-sub') || '').trim().slice(0, 160);
  const legacyAuth0Sub = (headers.get('x-vz-legacy-sub') || '').trim().slice(0, 160);
  const primaryEmail = (headers.get('x-vz-user-email') || '').trim().toLowerCase().slice(0, 200);
  const vzMail = (
    headers.get('x-vz-mail') ||
    headers.get('x-vz-user-vzmail') ||
    ''
  )
    .trim()
    .toLowerCase()
    .slice(0, 200);

  return {
    vzSub,
    legacyAuth0Sub,
    primaryEmail,
    vzMail,
  };
}

/**
 * Guard matching `vzdashboard/src/lib/dashboardCore.ts`:
 * guarantees that only a single parameterized `SELECT ... WHERE ... ?` query
 * can ever execute inside the internal summary endpoint.
 */
export function assertReadOnlyUserSelectSql(sql: string): { safe: boolean; reason?: string } {
  const trimmed = sql.trim();
  if (!trimmed) return { safe: false, reason: 'EMPTY_SQL' };
  if (trimmed.includes(';')) return { safe: false, reason: 'MULTI_STATEMENT_BLOCKED' };
  if (!/^SELECT\s+/i.test(trimmed)) return { safe: false, reason: 'ONLY_SELECT_ALLOWED' };
  if (FORBIDDEN_WRITE_SQL_PATTERN.test(trimmed)) {
    return { safe: false, reason: 'WRITE_KEYWORD_BLOCKED' };
  }
  if (!/\bWHERE\b/i.test(trimmed)) {
    return { safe: false, reason: 'USER_WHERE_SCOPE_REQUIRED' };
  }
  if (!trimmed.includes('?')) {
    return { safe: false, reason: 'PARAMETERIZED_BINDING_REQUIRED' };
  }
  return { safe: true };
}

interface CountTimestampRow {
  total?: number | string | null;
  last_at?: string | null;
}

async function runReadOnlyCountQuery(
  db: D1DatabaseLike,
  sql: string,
  params: unknown[]
): Promise<{ total: number; lastAt: string | null }> {
  const guard = assertReadOnlyUserSelectSql(sql);
  if (!guard.safe) {
    throw new Error(`READ_ONLY_GUARD_BLOCKED:${guard.reason}`);
  }
  try {
    const row = await db
      .prepare(sql)
      .bind(...params)
      .first<CountTimestampRow>();
    const total = Math.max(0, Number(row?.total ?? 0) || 0);
    const lastAt =
      typeof row?.last_at === 'string' && row.last_at.trim() ? row.last_at.trim() : null;
    return { total, lastAt };
  } catch {
    // Table may not exist yet on a fresh D1 database — never mutate or fail the RPC
    return { total: 0, lastAt: null };
  }
}

function pickLatestIsoTimestamp(candidates: Array<string | null | undefined>): string | null {
  let bestMs = -1;
  let bestIso: string | null = null;
  for (const raw of candidates) {
    if (!raw) continue;
    const ms = Date.parse(raw);
    if (!Number.isNaN(ms) && ms > bestMs) {
      bestMs = ms;
      bestIso = new Date(ms).toISOString();
    }
  }
  return bestIso;
}

function buildInClausePlaceholders(count: number): string {
  return Array.from({ length: count }, () => '?').join(', ');
}

/**
 * Executes strictly read-only parameterized SELECT queries against `vz_culture_db`
 * (`DB_CULTURE`) scoped to the user's dual-identity candidates.
 */
export async function buildCultureUserSummary(params: {
  db: D1DatabaseLike | null;
  identity: InternalUserHeaders;
}): Promise<CultureUserSummaryResponse> {
  const candidates = buildDualIdentityCandidates({
    vzSub: params.identity.vzSub,
    legacyAuth0Sub: params.identity.legacyAuth0Sub,
    primaryEmail: params.identity.primaryEmail,
    vzMail: params.identity.vzMail,
  });

  // Cap parameter list to stay well under D1 bind limits
  const actorKeys = candidates.actorKeys.slice(0, 12);

  let collectionCount = 0;
  let contributionCount = 0;
  let lastActivityAt: string | null = null;

  if (params.db && actorKeys.length > 0) {
    const inPlaceholders = buildInClausePlaceholders(actorKeys.length);

    const [bookmarks, fieldNotes, forumPosts, legacyNotes] = await Promise.all([
      runReadOnlyCountQuery(
        params.db,
        `SELECT COUNT(*) AS total, MAX(saved_at) AS last_at FROM cultural_bookmarks WHERE actor_key IN (${inPlaceholders})`,
        actorKeys
      ),
      runReadOnlyCountQuery(
        params.db,
        `SELECT COUNT(*) AS total, MAX(created_at) AS last_at FROM cultural_field_notes WHERE actor_key IN (${inPlaceholders})`,
        actorKeys
      ),
      runReadOnlyCountQuery(
        params.db,
        `SELECT COUNT(*) AS total, MAX(created_at) AS last_at FROM cultural_forum_posts WHERE actor_key IN (${inPlaceholders})`,
        actorKeys
      ),
      runReadOnlyCountQuery(
        params.db,
        `SELECT COUNT(*) AS total, MAX(created_at) AS last_at FROM bmi_logs WHERE actor_key IN (${inPlaceholders})`,
        actorKeys
      ),
    ]);

    collectionCount = bookmarks.total + fieldNotes.total + legacyNotes.total;
    contributionCount = forumPosts.total;
    lastActivityAt = pickLatestIsoTimestamp([
      bookmarks.lastAt,
      fieldNotes.lastAt,
      forumPosts.lastAt,
      legacyNotes.lastAt,
    ]);
  }

  const itemCount = collectionCount + contributionCount;
  const headline =
    itemCount > 0
      ? `${itemCount} koleksi & kontribusi budaya`
      : 'Belum ada koleksi atau kontribusi budaya';
  const summaryEn =
    itemCount > 0
      ? `${itemCount} cultural collections & contributions`
      : 'No cultural collections or contributions yet';

  return {
    ok: true,
    serviceId: 'vzculture',
    status: 'active',
    hasActivity: itemCount > 0,
    headline,
    summaryId: headline,
    summaryEn,
    itemCount,
    lastActivityAt,
    highlights: [
      {
        label: 'Koleksi budaya',
        labelId: 'Koleksi budaya',
        labelEn: 'Cultural collections',
        value: String(collectionCount),
      },
      {
        label: 'Kontribusi',
        labelId: 'Kontribusi',
        labelEn: 'Contributions',
        value: String(contributionCount),
      },
    ],
  };
}
