import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findRouteMetaByPath,
  getModuleRoutesForPortal,
  getPortalHomeHref,
  inferPortalFromPathname,
  isNavHrefActive,
} from './routeMap';

test('inferPortalFromPathname resolves VZ Culture routes accurately', () => {
  assert.equal(inferPortalFromPathname('/atlas'), 'culture');
  assert.equal(inferPortalFromPathname('/studies'), 'culture');
  assert.equal(inferPortalFromPathname('/languages'), 'culture');
  assert.equal(inferPortalFromPathname('/feeds'), 'culture');
  assert.equal(inferPortalFromPathname('/community'), 'culture');
  assert.equal(inferPortalFromPathname('/culture'), 'culture');

  assert.equal(inferPortalFromPathname('/fit'), 'fit');
  assert.equal(inferPortalFromPathname('/health'), 'health');
  assert.equal(inferPortalFromPathname('/'), 'culture');
});

test('getPortalHomeHref returns root for culture.vz.gay across production and preview hosts', () => {
  assert.equal(getPortalHomeHref('culture', 'culture.vz.gay'), '/');
  assert.equal(getPortalHomeHref('culture', 'localhost'), '/');
  assert.equal(getPortalHomeHref('fit', 'fit.vz.gay'), '/');
  assert.equal(getPortalHomeHref('health', 'health.vz.gay'), '/');
});

test('isNavHrefActive matches exact VZ Culture pages and home routes without false positives', () => {
  assert.equal(isNavHrefActive('/', '/', 'culture'), true);
  assert.equal(isNavHrefActive('/culture', '/', 'culture'), true);
  assert.equal(isNavHrefActive('/atlas', '/', 'culture'), false);
  assert.equal(isNavHrefActive('/atlas', '/atlas', 'culture'), true);
  assert.equal(isNavHrefActive('/studies', '/studies', 'culture'), true);
  assert.equal(isNavHrefActive('/languages', '/languages', 'culture'), true);
});

test('module routes expose 5 dedicated pages for VZ Culture and lookup metadata', () => {
  assert.equal(getModuleRoutesForPortal('culture').length, 5);
  assert.equal(findRouteMetaByPath('/atlas')?.id, 'atlas');
  assert.equal(findRouteMetaByPath('/studies')?.portal, 'culture');
  assert.equal(findRouteMetaByPath('/languages')?.id, 'languages');
});
