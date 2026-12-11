import test from 'node:test';
import assert from 'node:assert/strict';
import {
  base64UrlEncode,
  buildDualIdentityCandidates,
  buildVzAuthorizeUrl,
  buildVzLogoutUrl,
  clearJwksCacheForTests,
  constantTimeEqualString,
  derivePkceChallengeS256,
  generateRandomBase64Url,
  verifyPkceS256,
  verifyVzJwtWithJwks,
  verifyVzTokenViaUserInfo,
  type ServiceBindingFetcher,
} from './vzAccountsOidc';
import {
  assertReadOnlyUserSelectSql,
  buildCultureUserSummary,
  extractInternalUserIdentityHeaders,
  verifyInternalRpcSecret,
} from './userSummary';
import type { D1DatabaseLike, D1PreparedStatementLike } from './d1Router';

test('PKCE S256 verifier, challenge, and OIDC authorize/logout URLs follow RFC 7636 and accounts.vz.gay spec', async () => {
  const verifier = generateRandomBase64Url(48);
  assert.ok(verifier.length >= 43 && verifier.length <= 128);

  const challenge = await derivePkceChallengeS256(verifier);
  assert.equal(await verifyPkceS256(verifier, challenge), true);
  assert.equal(await verifyPkceS256(`${verifier}x`, challenge), false);

  const authUrl = new URL(
    buildVzAuthorizeUrl({
      issuer: 'https://accounts.vz.gay',
      clientId: 'vzculture',
      redirectUri: 'https://culture.vz.gay/auth/callback',
      codeChallenge: challenge,
      state: 'state_abc123',
      nonce: 'nonce_xyz789',
      mode: 'signup',
    })
  );
  assert.equal(authUrl.origin, 'https://accounts.vz.gay');
  assert.equal(authUrl.pathname, '/oauth/authorize');
  assert.equal(authUrl.searchParams.get('response_type'), 'code');
  assert.equal(authUrl.searchParams.get('client_id'), 'vzculture');
  assert.equal(authUrl.searchParams.get('code_challenge_method'), 'S256');
  assert.equal(authUrl.searchParams.get('code_challenge'), challenge);
  assert.equal(authUrl.searchParams.get('screen_hint'), 'signup');

  const logoutUrl = new URL(
    buildVzLogoutUrl({
      issuer: 'https://accounts.vz.gay',
      clientId: 'vzculture',
      postLogoutRedirectUri: 'https://culture.vz.gay',
    })
  );
  assert.equal(logoutUrl.pathname, '/oauth/logout');
  assert.equal(logoutUrl.searchParams.get('post_logout_redirect_uri'), 'https://culture.vz.gay');
});

test('verifyVzJwtWithJwks verifies live ES256 JWT via VZACCOUNTS Service Binding and rejects tampered/expired tokens', async () => {
  clearJwksCacheForTests();
  const keyPair = await crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    true,
    ['sign', 'verify']
  );
  const publicJwk = await crypto.subtle.exportKey('jwk', keyPair.publicKey);
  const jwksPayload = {
    keys: [{ ...publicJwk, use: 'sig', alg: 'ES256', kid: 'vzaccounts-es256-test' }],
  };

  const mockBinding: ServiceBindingFetcher = {
    async fetch(input) {
      const url = String(input);
      if (url.endsWith('/.well-known/jwks.json')) {
        return new Response(JSON.stringify(jwksPayload), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response('not found', { status: 404 });
    },
  };

  const signEs256Jwt = async (payload: Record<string, unknown>) => {
    const headerB64 = base64UrlEncode(
      new TextEncoder().encode(
        JSON.stringify({ alg: 'ES256', typ: 'JWT', kid: 'vzaccounts-es256-test' })
      )
    );
    const payloadB64 = base64UrlEncode(new TextEncoder().encode(JSON.stringify(payload)));
    const signingInput = `${headerB64}.${payloadB64}`;
    const sigBuf = await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      keyPair.privateKey,
      new TextEncoder().encode(signingInput)
    );
    const sigB64 = base64UrlEncode(new Uint8Array(sigBuf));
    return `${signingInput}.${sigB64}`;
  };

  const now = Math.floor(Date.now() / 1000);
  const validJwt = await signEs256Jwt({
    iss: 'https://accounts.vz.gay',
    sub: 'vzu_01JTESTUSER',
    legacy_auth0_sub: 'auth0|legacy_curator_42',
    aud: 'vzculture',
    email: 'kurator@example.com',
    vz_mail: 'kurator@imy.li',
    name: 'Nadia Kurator',
    iat: now,
    exp: now + 3600,
  });

  const verified = await verifyVzJwtWithJwks(validJwt, 'https://accounts.vz.gay', {
    expectedAudience: 'vzculture',
    serviceBinding: mockBinding,
    bypassCache: true,
  });
  assert.ok(verified);
  assert.equal(verified.sub, 'vzu_01JTESTUSER');
  assert.equal(verified.legacyAuth0Sub, 'auth0|legacy_curator_42');
  assert.equal(verified.vzMail, 'kurator@imy.li');
  assert.equal(verified.verificationMethod, 'jwks_es256');

  // Tamper payload character -> must fail signature verification
  const parts = validJwt.split('.');
  const tamperedJwt = `${parts[0]}.${parts[1].slice(0, -2)}AA.${parts[2]}`;
  assert.equal(
    await verifyVzJwtWithJwks(tamperedJwt, 'https://accounts.vz.gay', {
      serviceBinding: mockBinding,
      bypassCache: true,
    }),
    null
  );

  // Expired token -> must reject
  const expiredJwt = await signEs256Jwt({
    iss: 'https://accounts.vz.gay',
    sub: 'vzu_01JTESTUSER',
    iat: now - 7200,
    exp: now - 60,
  });
  assert.equal(
    await verifyVzJwtWithJwks(expiredJwt, 'https://accounts.vz.gay', {
      serviceBinding: mockBinding,
      bypassCache: true,
    }),
    null
  );
});

test('verifyVzTokenViaUserInfo resolves dual-identity claims through VZACCOUNTS Service Binding', async () => {
  const mockBinding: ServiceBindingFetcher = {
    async fetch(input, init) {
      assert.equal(String(input), 'https://accounts.vz.gay/oauth/userinfo');
      const auth = new Headers(init?.headers).get('Authorization');
      if (auth !== 'Bearer vz_at_test_token_123456') {
        return new Response(JSON.stringify({ error: 'invalid_token' }), { status: 401 });
      }
      return new Response(
        JSON.stringify({
          sub: 'vzu_999',
          legacy_auth0_sub: 'auth0|old_999',
          email: 'budaya@example.org',
          vz_mail: 'budaya@imy.li',
          name: 'Raka Budaya',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    },
  };

  const session = await verifyVzTokenViaUserInfo('vz_at_test_token_123456', 'https://accounts.vz.gay', {
    serviceBinding: mockBinding,
  });
  assert.ok(session);
  assert.equal(session.sub, 'vzu_999');
  assert.equal(session.legacyAuth0Sub, 'auth0|old_999');
  assert.equal(session.vzMail, 'budaya@imy.li');
  assert.equal(session.verificationMethod, 'vzaccounts_service_binding');
});

test('Dual-identity lookup merges vzSub, legacyAuth0Sub, primaryEmail, vzMail, and derived actor keys', () => {
  const candidates = buildDualIdentityCandidates({
    vzSub: 'vzu_abc123',
    legacyAuth0Sub: 'auth0|legacy_77',
    primaryEmail: 'User@Example.COM',
    vzMail: 'user@imy.li',
  });

  assert.deepEqual(candidates.subs, ['vzu_abc123', 'auth0|legacy_77']);
  assert.deepEqual(candidates.emails, ['user@example.com', 'user@imy.li']);
  assert.equal(candidates.actorKeys.includes('sso:vzu_abc123:culture'), true);
  assert.equal(candidates.actorKeys.includes('sso:auth0_legacy_77:culture'), true);
  assert.equal(candidates.actorKeys.includes('sso:auth0_legacy_77:fit'), true);
  assert.equal(candidates.actorKeys.includes('user@imy.li'), true);
});

test('Constant-time internal secret verification and SQL read-only guard enforce strict security', () => {
  assert.equal(constantTimeEqualString('secret-123', 'secret-123'), true);
  assert.equal(constantTimeEqualString('secret-123', 'secret-124'), false);
  assert.equal(verifyInternalRpcSecret('top-secret-rpc-key', 'top-secret-rpc-key'), true);
  assert.equal(verifyInternalRpcSecret('wrong-key', 'top-secret-rpc-key'), false);
  assert.equal(verifyInternalRpcSecret('', ''), false);
  assert.equal(verifyInternalRpcSecret('any', undefined), false);

  assert.equal(
    assertReadOnlyUserSelectSql(
      'SELECT COUNT(*) AS total FROM cultural_bookmarks WHERE actor_key IN (?, ?)'
    ).safe,
    true
  );
  assert.equal(
    assertReadOnlyUserSelectSql('DELETE FROM cultural_bookmarks WHERE actor_key = ?').safe,
    false
  );
  assert.equal(
    assertReadOnlyUserSelectSql('SELECT * FROM cultural_bookmarks').safe,
    false
  );
  assert.equal(
    assertReadOnlyUserSelectSql(
      'SELECT COUNT(*) FROM cultural_bookmarks WHERE actor_key = ?; DROP TABLE cultural_bookmarks'
    ).safe,
    false
  );
});

test('buildCultureUserSummary runs strictly read-only dual-identity D1 queries and returns vzculture contract', async () => {
  const executedSql: string[] = [];

  const mockDb: D1DatabaseLike = {
    prepare(query: string): D1PreparedStatementLike {
      executedSql.push(query);
      return {
        bind(...values: unknown[]) {
          assert.ok(values.length > 0);
          return this;
        },
        async run() {
          throw new Error('MUTATION_NOT_ALLOWED_IN_READ_ONLY_SUMMARY');
        },
        async all() {
          return { results: [] };
        },
        async first<T>() {
          if (query.includes('FROM cultural_bookmarks')) {
            return { total: 3, last_at: '2026-12-07T08:00:00.000Z' } as T;
          }
          if (query.includes('FROM cultural_field_notes')) {
            return { total: 1, last_at: '2026-12-08T10:30:00.000Z' } as T;
          }
          if (query.includes('FROM cultural_forum_posts')) {
            return { total: 2, last_at: '2026-12-08T09:15:00.000Z' } as T;
          }
          return { total: 0, last_at: null } as T;
        },
      };
    },
  };

  const headers = new Headers({
    'X-VZ-User-Sub': 'vzu_curator_01',
    'X-VZ-Legacy-Sub': 'auth0|legacy_curator_01',
    'X-VZ-User-Email': 'curator@example.com',
    'X-VZ-Mail': 'curator@imy.li',
  });
  const identity = extractInternalUserIdentityHeaders(headers);

  const summary = await buildCultureUserSummary({
    db: mockDb,
    identity,
  });

  assert.equal(executedSql.length, 4);
  for (const sql of executedSql) {
    assert.equal(assertReadOnlyUserSelectSql(sql).safe, true);
  }

  assert.equal(summary.serviceId, 'vzculture');
  assert.equal(summary.status, 'active');
  assert.equal(summary.itemCount, 6);
  assert.equal(summary.headline, '6 koleksi & kontribusi budaya');
  assert.equal(summary.lastActivityAt, '2026-12-08T10:30:00.000Z');
  assert.equal(summary.highlights.length, 2);
  assert.equal(summary.highlights[0].label, 'Koleksi budaya');
  assert.equal(summary.highlights[0].value, '4');
  assert.equal(summary.highlights[1].label, 'Kontribusi');
  assert.equal(summary.highlights[1].value, '2');
  assert.equal(summary.ok, true);
  assert.equal(summary.hasActivity, true);
});
