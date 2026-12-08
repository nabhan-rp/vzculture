import assert from 'node:assert/strict';
import test from 'node:test';
import {
  checkApiRateLimit,
  computeAccountStorageChecksum,
  hashTokenSha256,
  parseJwtParts,
  validateApiRequestSecurity,
  VZ_CLIENT_HEADER_VALUE,
} from './auth0Config';
import {
  CHANGELOG_RELEASES,
  CURRENT_DEV_VERSION,
  filterChangelogReleases,
} from './changelogData';
import {
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPageMetadata,
  getPageSeoEntry,
} from './serviceBrand';

test('hashTokenSha256 produces deterministic 64-char hex digest without exposing plaintext token', async () => {
  const rawToken = 'eyJhbGciOiJSUzI1NiIsImtpZCI6InZ6LWtleS0xIn0.eyJzdWIiOiJhdXRoMHx1c2VyMTIzIn0.c2ln';
  const digestA = await hashTokenSha256(rawToken);
  const digestB = await hashTokenSha256(rawToken);

  assert.equal(digestA, digestB);
  assert.equal(digestA.length, 64);
  assert.match(digestA, /^[0-9a-f]{64}$/);
  assert.notEqual(digestA, rawToken);
});

test('parseJwtParts decodes valid 3-segment JWT header, payload, and signature bytes', () => {
  const headerB64 = Buffer.from(
    JSON.stringify({ alg: 'RS256', typ: 'JWT', kid: 'vz-jwks-1' })
  ).toString('base64url');
  const payloadB64 = Buffer.from(
    JSON.stringify({
      iss: 'https://accounts.vz.gay/',
      sub: 'auth0|vz_curator_01',
      exp: Math.floor(Date.now() / 1000) + 3600,
    })
  ).toString('base64url');
  const sigB64 = Buffer.from('signature-bytes-test').toString('base64url');

  const jwt = `${headerB64}.${payloadB64}.${sigB64}`;
  const parsed = parseJwtParts(jwt);

  assert.ok(parsed);
  assert.equal(parsed.header.alg, 'RS256');
  assert.equal(parsed.header.kid, 'vz-jwks-1');
  assert.equal(parsed.payload.sub, 'auth0|vz_curator_01');
  assert.equal(parsed.payload.iss, 'https://accounts.vz.gay/');
  assert.equal(parsed.signingInput, `${headerB64}.${payloadB64}`);
  assert.equal(parsed.signatureBytes.length > 0, true);

  assert.equal(parseJwtParts('opaque-token-without-dots'), null);
});

test('validateApiRequestSecurity enforces trusted vz.gay origins including culture.vz.gay and X-Requested-With on mutations', () => {
  const validGet = validateApiRequestSecurity({
    method: 'GET',
    originHeader: 'https://culture.vz.gay',
    hostHeader: 'culture.vz.gay',
    requestedWithHeader: VZ_CLIENT_HEADER_VALUE,
    requireCustomHeader: false,
  });
  assert.equal(validGet.ok, true);

  const untrustedOrigin = validateApiRequestSecurity({
    method: 'POST',
    originHeader: 'https://evil-phishing.example.com',
    hostHeader: 'culture.vz.gay',
    requestedWithHeader: VZ_CLIENT_HEADER_VALUE,
    requireCustomHeader: true,
  });
  assert.equal(untrustedOrigin.ok, false);

  const missingCustomHeader = validateApiRequestSecurity({
    method: 'DELETE',
    originHeader: 'https://culture.vz.gay',
    hostHeader: 'culture.vz.gay',
    requestedWithHeader: null,
    requireCustomHeader: true,
  });
  assert.equal(missingCustomHeader.ok, false);
});

test('checkApiRateLimit enforces sliding window quota per client key', () => {
  const key = `test-ip-${Date.now()}`;
  const r1 = checkApiRateLimit(key, 2, 60_000);
  const r2 = checkApiRateLimit(key, 2, 60_000);
  const r3 = checkApiRateLimit(key, 2, 60_000);

  assert.equal(r1.allowed, true);
  assert.equal(r2.allowed, true);
  assert.equal(r3.allowed, false);
  assert.equal(r3.remaining, 0);
});

test('computeAccountStorageChecksum detects tampered client storage payloads', () => {
  const ownerKey = 'sso:auth0_user_1:culture';
  const payloadA = JSON.stringify({ savedReflections: [{ id: 'r1', studyId: 's1' }] });
  const payloadTampered = JSON.stringify({ savedReflections: [{ id: 'r1', studyId: 's999' }] });

  const sumA = computeAccountStorageChecksum(ownerKey, payloadA);
  const sumTampered = computeAccountStorageChecksum(ownerKey, payloadTampered);

  assert.equal(sumA.length, 8);
  assert.notEqual(sumA, sumTampered);
});

test('CHANGELOG_RELEASES covers v0.1.0-dev through v0.4.0-dev and supports category + query filtering', () => {
  assert.equal(CURRENT_DEV_VERSION, 'v0.4.0-dev');
  const versions = CHANGELOG_RELEASES.map((r) => r.version);
  assert.deepEqual(versions, ['v0.4.0-dev', 'v0.3.0-dev', 'v0.2.0-dev', 'v0.1.0-dev']);

  const securityOnly = filterChangelogReleases(CHANGELOG_RELEASES, 'security', '');
  assert.equal(securityOnly.length >= 2, true);
  for (const rel of securityOnly) {
    for (const item of rel.items) {
      assert.equal(item.category, 'security');
    }
  }

  const jwksSearch = filterChangelogReleases(CHANGELOG_RELEASES, 'all', 'JWKS');
  assert.equal(jwksSearch.length, 1);
  assert.equal(jwksSearch[0].version, 'v0.4.0-dev');
});

test('buildPageMetadata and AI crawler generators produce optimal 30-65 char titles, 115-175 char descriptions, and dynamic OG urls for culture.vz.gay', () => {
  const pageKeys = [
    ['culture', 'overview'],
    ['culture', 'atlas'],
    ['culture', 'studies'],
    ['culture', 'languages'],
    ['culture', 'feeds'],
    ['culture', 'community'],
    ['culture', 'changelog'],
  ] as const;

  for (const [portal, key] of pageKeys) {
    const entry = getPageSeoEntry(portal, key);
    assert.ok(
      entry.title.length >= 30 && entry.title.length <= 65,
      `Title length out of optimal range for ${portal}:${key} (${entry.title.length}): ${entry.title}`
    );
    assert.ok(
      entry.description.length >= 115 && entry.description.length <= 175,
      `Description length out of optimal range for ${portal}:${key} (${entry.description.length})`
    );

    const meta = buildPageMetadata(portal, key);
    assert.ok(meta.openGraph);
    assert.equal(
      String(meta.alternates?.canonical).startsWith('https://culture.vz.gay'),
      true
    );
  }

  const llmsCulture = buildLlmsTxt('culture.vz.gay');
  const llmsFullCulture = buildLlmsFullTxt('culture.vz.gay');
  assert.equal(llmsCulture.includes(CURRENT_DEV_VERSION), true);
  assert.equal(llmsCulture.includes('/changelog'), true);
  assert.equal(llmsCulture.includes('/humans.txt'), true);
  assert.equal(llmsFullCulture.includes('RS256 JWKS'), true);
});
