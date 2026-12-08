import test from 'node:test';
import assert from 'node:assert/strict';
import { ensureServiceD1Schema, resolveServiceD1, type D1DatabaseLike } from './d1Router';

function createMockD1(): { db: D1DatabaseLike; executedSql: string[] } {
  const executedSql: string[] = [];
  const db: D1DatabaseLike = {
    prepare(query: string) {
      return {
        bind() {
          return this;
        },
        async run() {
          executedSql.push(query);
          return { success: true };
        },
        async all() {
          return { results: [] };
        },
        async first() {
          return null;
        },
      };
    },
  };
  return { db, executedSql };
}

test('resolveServiceD1 resolves culture -> DB_CULTURE (vz_culture_db) and preserves fit/health isolation', () => {
  const cultureMock = createMockD1();
  const fitMock = createMockD1();
  const healthMock = createMockD1();
  const env = {
    DB_CULTURE: cultureMock.db,
    DB_FIT: fitMock.db,
    DB_HEALTH: healthMock.db,
  };

  const cultureShard = resolveServiceD1(env, 'culture');
  const fitShard = resolveServiceD1(env, 'fit');
  const healthShard = resolveServiceD1(env, 'health');

  assert.equal(cultureShard.bindingName, 'DB_CULTURE');
  assert.equal(cultureShard.databaseName, 'vz_culture_db');
  assert.equal(cultureShard.db, cultureMock.db);

  assert.equal(fitShard.bindingName, 'DB_FIT');
  assert.equal(fitShard.databaseName, 'vz_fit_db');
  assert.equal(fitShard.db, fitMock.db);

  assert.equal(healthShard.bindingName, 'DB_HEALTH');
  assert.equal(healthShard.databaseName, 'vz_health_db');
  assert.equal(healthShard.db, healthMock.db);
});

test('ensureServiceD1Schema creates tables for culture D1 and memoizes repeated calls', async () => {
  const cultureMock = createMockD1();

  const cultureCount = await ensureServiceD1Schema(cultureMock.db, 'culture');
  assert.ok(cultureCount >= 6);
  assert.ok(cultureMock.executedSql.some((s) => s.includes('user_connector_secrets')));

  // Second call on same DB instance is a no-op
  assert.equal(await ensureServiceD1Schema(cultureMock.db, 'culture'), 0);
});
