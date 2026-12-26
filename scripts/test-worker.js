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
  '/masini?preset=budget_5k',
  '/masini?preset=budget_7k',
  '/masini?preset=budget_10k',
  '/masini?preset=automatic&minYear=2016',
  '/harta',
  '/quiz',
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
  '/api/map',
  '/api/quiz?budget=4k_7500&usage=city&transmission=auto&space=compact&priority=reliable&fuel=any',
  '/api/models?preset=budget_10k&page=1&pageSize=12',
  '/api/models?minYear=2018&maxConsumption=6.0&minReliability=80&minPowerHp=70&maxPowerHp=120',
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
  if (route === '/harta') {
    assert.ok(body.includes('id="car-map-canvas"'), 'Missing #car-map-canvas on /harta');
    assert.ok(body.includes('id="map-preview-card"'), 'Missing #map-preview-card on /harta');
    assert.ok(body.includes('/js/carMap.js'), 'Missing /js/carMap.js on /harta');
  }
  if (route === '/quiz') {
    assert.ok(body.includes('id="quiz-app"'), 'Missing #quiz-app on /quiz');
    assert.ok(body.includes('/js/quiz.js'), 'Missing /js/quiz.js on /quiz');
  }
  if (route === '/masini') {
    assert.ok(!body.includes('id="view-mode-toggle"'), 'Legacy #view-mode-toggle should be removed');
    assert.ok(!body.includes('model-card-radar'), 'Preview radial chart should be removed from cards');
    assert.ok(body.includes('card-specs-strip'), 'Missing unified .card-specs-strip on /masini');
    assert.ok(body.includes('id="customize-filters-btn"'), 'Missing #customize-filters-btn on /masini');
    assert.ok(body.includes('data-dual-slider'), 'Missing dual slider markup on /masini');
    assert.ok(body.includes('/js/rangeSlider.js'), 'Missing /js/rangeSlider.js on /masini');
  }
}

for (const route of jsonRoutes) {
  const res = await worker.fetch(new Request(`${BASE}${route}`), {});
  assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
  const data = await res.json();
  assert.ok(data && typeof data === 'object', `Invalid JSON payload on ${route}`);
  if (route === '/api/map') {
    assert.ok(Array.isArray(data.models) && data.models.length > 0, 'Expected non-empty models in /api/map');
    const first = data.models[0];
    assert.ok(first.slug && first.fullName && first.scores, 'Missing core fields in /api/map item');
  }
  if (route.startsWith('/api/quiz')) {
    assert.ok(Array.isArray(data.results) && data.results.length === 6, 'Expected 6 quiz results');
    assert.ok(data.results[0].matchPct >= 70 && data.results[0].reasons.length >= 2, 'Invalid quiz item');
  }
  if (route.startsWith('/api/models?preset=budget_10k')) {
    assert.ok(data.pagination && typeof data.pagination.totalPages === 'number', 'Missing pagination on /api/models');
    assert.ok(data.models.length <= 12, 'pageSize=12 not respected');
  }
}

// Verify POST /api/quiz works on Worker too
const postQuizRes = await worker.fetch(
  new Request(`${BASE}/api/quiz`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      budget: '7500_12k',
      usage: 'highway',
      transmission: 'manual',
      space: 'suv',
      priority: 'eco',
      fuel: 'diesel',
    }),
  }),
  {}
);
assert.equal(postQuizRes.status, 200, 'Expected 200 for POST /api/quiz');
const postQuizData = await postQuizRes.json();
assert.ok(Array.isArray(postQuizData.results) && postQuizData.results.length === 6, 'Expected 6 POST quiz results');

const sitemapRes = await worker.fetch(new Request(`${BASE}/sitemap.xml`), {});
assert.equal(sitemapRes.status, 200);
const sitemapText = await sitemapRes.text();
const urlCount = (sitemapText.match(/<loc>/g) || []).length;
assert.ok(urlCount >= 70, `Expected >= 70 sitemap URLs, got ${urlCount}`);
assert.ok(sitemapText.includes('/harta</loc>'), 'Missing /harta in sitemap.xml');
assert.ok(sitemapText.includes('/quiz</loc>'), 'Missing /quiz in sitemap.xml');

const robotsRes = await worker.fetch(new Request(`${BASE}/robots.txt`), {});
assert.equal(robotsRes.status, 200);
assert.ok((await robotsRes.text()).includes(`${BASE}/sitemap.xml`));

const notFoundRes = await worker.fetch(new Request(`${BASE}/pagina-inexistenta`), {});
assert.equal(notFoundRes.status, 404);

const api404 = await worker.fetch(new Request(`${BASE}/api/inexistent`), {});
assert.equal(api404.status, 404);

console.log(
  `✅ Cloudflare Worker smoke test passed: ${htmlRoutes.length} SSR HTML routes, ${jsonRoutes.length + 1} API routes, sitemap (${urlCount} URLs), robots.txt, and 404s.`
);
