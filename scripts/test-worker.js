/**
 * Smoke test harness for src/worker.js using standard Web Request/Response APIs.
 * Ensures zero Node-only runtime dependencies break Cloudflare Workers execution.
 */
import assert from 'node:assert/strict';
import worker from '../src/worker.js';

const BASE = 'https://prag75.workers.dev';

const htmlRoutes = [
  '/',
  '/masini',
  '/masini?preset=budget_7k',
  '/masina/volkswagen-golf-7',
  '/marca/dacia',
  '/caroserie/suv',
  '/combustibil/hibrid',
  '/calculator?kw=74&weight=1152',
  '/comparatie',
  '/lege',
];

const jsonRoutes = [
  '/api/health',
  '/api/meta',
  '/api/models?preset=budget_7k',
  '/api/models/volkswagen-golf-7',
  '/api/trims?limit=5',
  '/api/calculate?kw=100&weight=1300',
  '/api/compare',
];

for (const route of htmlRoutes) {
  const res = await worker.fetch(new Request(`${BASE}${route}`), {});
  assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
  const ct = res.headers.get('content-type') || '';
  assert.ok(ct.includes('text/html'), `Expected text/html for ${route}, got ${ct}`);
  const body = await res.text();
  assert.ok(body.includes('<!DOCTYPE html>'), `Missing doctype on ${route}`);
  assert.ok(!body.includes('>undefined<'), `Found undefined literal on ${route}`);
}

for (const route of jsonRoutes) {
  const res = await worker.fetch(new Request(`${BASE}${route}`), {});
  assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
  const data = await res.json();
  assert.ok(data && typeof data === 'object', `Invalid JSON payload on ${route}`);
}

const sitemapRes = await worker.fetch(new Request(`${BASE}/sitemap.xml`), {});
assert.equal(sitemapRes.status, 200);
const sitemapText = await sitemapRes.text();
const urlCount = (sitemapText.match(/<loc>/g) || []).length;
assert.ok(urlCount >= 70, `Expected >= 70 sitemap URLs, got ${urlCount}`);

const robotsRes = await worker.fetch(new Request(`${BASE}/robots.txt`), {});
assert.equal(robotsRes.status, 200);
assert.ok((await robotsRes.text()).includes(`${BASE}/sitemap.xml`));

const notFoundRes = await worker.fetch(new Request(`${BASE}/pagina-inexistenta`), {});
assert.equal(notFoundRes.status, 404);

const api404 = await worker.fetch(new Request(`${BASE}/api/inexistent`), {});
assert.equal(api404.status, 404);

console.log(`✅ Cloudflare Worker smoke test passed: ${htmlRoutes.length} SSR HTML routes, ${jsonRoutes.length} API routes, sitemap (${urlCount} URLs), robots.txt, and 404s.`);
