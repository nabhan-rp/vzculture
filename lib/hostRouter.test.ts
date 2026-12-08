import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeHostname, resolvePortalFromRequest } from './hostRouter';
import { buildLlmsFullTxt, buildLlmsTxt, buildPortalJsonLd, getPortalBrandMeta } from './serviceBrand';

test('normalizeHostname strips protocols, paths, ports, and proxy lists', () => {
  assert.equal(normalizeHostname('https://CULTURE.VZ.GAY:443/atlas'), 'culture.vz.gay');
  assert.equal(normalizeHostname('culture.vz.gay, 10.0.0.1'), 'culture.vz.gay');
  assert.equal(normalizeHostname('localhost:3000'), 'localhost');
});

test('host router resolves single-domain culture.vz.gay as primary default and preserves legacy routes', () => {
  assert.equal(resolvePortalFromRequest({ hostHeader: 'culture.vz.gay' }).service, 'culture');
  assert.equal(resolvePortalFromRequest({ hostHeader: 'localhost:3000' }).service, 'culture');
  assert.equal(
    resolvePortalFromRequest({ hostHeader: 'localhost:3000', pathname: '/atlas' }).service,
    'culture'
  );
  assert.equal(
    resolvePortalFromRequest({ hostHeader: 'localhost:3000', pathname: '/studies' }).service,
    'culture'
  );
  assert.equal(
    resolvePortalFromRequest({ hostHeader: 'localhost:3000', pathname: '/languages' }).service,
    'culture'
  );
  assert.equal(
    resolvePortalFromRequest({ hostHeader: 'localhost:3000', pathname: '/feeds' }).service,
    'culture'
  );
  assert.equal(
    resolvePortalFromRequest({ hostHeader: 'localhost:3000', pathname: '/community' }).service,
    'culture'
  );
  assert.equal(resolvePortalFromRequest({ hostHeader: 'health.vz.gay' }).service, 'health');
  assert.equal(resolvePortalFromRequest({ hostHeader: 'fit.vz.gay' }).service, 'fit');
});

test('AI crawler guides and Schema.org JSON-LD reflect culture.vz.gay and include llvm/llms links', () => {
  const cultureTxt = buildLlmsTxt('culture.vz.gay');
  assert.ok(cultureTxt.includes('https://culture.vz.gay/llms.txt'));
  assert.ok(cultureTxt.includes('https://culture.vz.gay/llvm.txt'));
  assert.ok(cultureTxt.includes('https://culture.vz.gay/llvm-full.txt'));
  assert.ok(cultureTxt.includes('Portal Edukasi Budaya Global'));

  const cultureFull = buildLlmsFullTxt('culture.vz.gay');
  assert.ok(cultureFull.includes('Aksara Jawa'));
  assert.ok(cultureFull.includes('RS256 JWKS'));

  const jsonLd = buildPortalJsonLd(getPortalBrandMeta('culture.vz.gay'));
  assert.equal(jsonLd['@context'], 'https://schema.org');
});
