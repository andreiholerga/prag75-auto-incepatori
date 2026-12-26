/**
 * Prag75 — Cloudflare Workers Entrypoint (Zero-dependency Web Standards Fetch)
 *
 * Serves all SSR SEO HTML pages, JSON REST APIs, /sitemap.xml, and /robots.txt
 * directly on Cloudflare's global edge network, while static files in ./public
 * are served automatically via Cloudflare Workers Static Assets (`env.ASSETS`).
 */

import {
  LAW_INFO,
  TAX_GRID_2026,
  LEGAL_FAQ,
  BUYER_CHECKLIST,
  TIMELINE,
  SANCTIONS,
  EXCEPTIONS,
  EDGE_CASES,
  classifyRatio,
} from './data/law.js';
import { BRANDS } from './data/brands.js';
import { BODY_TYPES, FUEL_TYPES } from './data/cars.js';

import {
  getAllModels,
  getAllTrims,
  getModelBySlug,
  getModelsByBrand,
  getModelsByBody,
  getModelsByFuel,
  getTrimById,
  getBrandBySlug,
  getBodyTypeBySlug,
  getFuelTypeBySlug,
  getSimilarCompliantModels,
  getSimilarCompliantTrims,
  getMapDataset,
  getCatalogStats,
  getMetaPayload,
} from './services/catalogRepository.js';
import {
  filterAndSortCatalog,
  filterAndSortTrims,
  sortTrims,
  effectiveConsumption,
} from './services/filterEngine.js';
import { calculateAnnualTco, DEFAULT_FUEL_PRICES } from './services/tcoCalculator.js';
import { getPartnerListings } from './services/partnerRegistry.js';
import { evaluateQuiz } from './services/quizEngine.js';

import {
  getBaseUrl,
  buildCanonical,
  buildHomeMeta,
  buildCatalogMeta,
  buildMapMeta,
  buildQuizMeta,
  buildModelMeta,
  buildBrandMeta,
  buildBodyMeta,
  buildFuelMeta,
  buildCalculatorMeta,
  buildCompareMeta,
  buildLawMeta,
} from './seo/metaBuilder.js';

import { renderLayout, escapeHtml } from './views/layout.js';
import {
  renderHomePage,
  renderCatalogPage,
  renderMapPage,
  renderModelDetailPage,
  renderCalculatorPage,
  renderComparePage,
  renderLawPage,
  renderQuizPage,
  renderNotFoundPage,
} from './views/pages.js';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
};

function htmlResponse(html, status = 200, extraHeaders = {}) {
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': status === 200 ? 'public, max-age=300, s-maxage=3600' : 'no-store',
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': status === 200 ? 'public, max-age=60, s-maxage=600' : 'no-store',
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function textResponse(text, contentType = 'text/plain; charset=utf-8', status = 200) {
  return new Response(text, {
    status,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=3600',
      ...SECURITY_HEADERS,
    },
  });
}

function parseQuery(url) {
  const query = {};
  for (const [key, val] of url.searchParams.entries()) {
    if (key in query) {
      query[key] = Array.isArray(query[key]) ? [...query[key], val] : [query[key], val];
    } else {
      query[key] = val;
    }
  }
  return query;
}

function computeTalonCalculation(rawKw, rawWeight) {
  const powerKw = Math.max(1, Math.min(1000, Number(String(rawKw ?? 74).replace(',', '.')) || 74));
  const weightKg = Math.max(
    300,
    Math.min(5000, Number(String(rawWeight ?? 1152).replace(',', '.')) || 1152)
  );
  const ratio = +(powerKw / weightKg).toFixed(4);
  const kwPerTonne = +(ratio * 1000).toFixed(1);
  const hpPerTonne = +(ratio * 1359.62).toFixed(1);
  const powerHp = Math.round(powerKw * 1.35962);

  const exactMaxLegalKw = +(weightKg * LAW_INFO.maxRatio).toFixed(1);
  const maxLegalKw = Math.floor(weightKg * LAW_INFO.maxRatio);
  const maxLegalHp = Math.floor(weightKg * LAW_INFO.maxRatio * 1.35962);
  const maxFineOnlyKw = Math.floor(weightKg * LAW_INFO.fineOnlyMaxRatio);

  const marginKw = +(exactMaxLegalKw - powerKw).toFixed(1);
  const marginHp = Math.round(marginKw * 1.35962);
  const classification = classifyRatio(ratio);
  const sanction = SANCTIONS.find((s) => s.status === classification.status) || SANCTIONS[0];

  return {
    powerKw,
    powerHp,
    weightKg,
    ratio,
    kwPerTonne,
    hpPerTonne,
    maxLegalKw,
    maxLegalHp,
    maxFineOnlyKw,
    marginKw,
    marginHp,
    classification,
    sanction,
  };
}

function resolveCompareTrims(idsParam) {
  const requestedIds = String(idsParam || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);

  const trims = requestedIds.map((id) => getTrimById(id)).filter(Boolean);
  if (trims.length > 0) return trims;

  const all = getAllTrims().filter((t) => t.legalStatus?.status === 'legal');
  const preferredPatterns = [
    (t) =>
      t.modelSlug.includes('sandero') &&
      (t.fuel === 'gpl' || t.name.toLowerCase().includes('eco-g')),
    (t) => t.modelSlug.includes('golf') && (t.fuel === 'diesel' || t.name.includes('1.6 TDI')),
    (t) => t.modelSlug.includes('yaris') && t.fuel === 'hibrid',
  ];

  const picked = [];
  const usedModels = new Set();
  for (const matcher of preferredPatterns) {
    const found = all.find((t) => matcher(t) && !usedModels.has(t.modelSlug));
    if (found) {
      picked.push(found);
      usedModels.add(found.modelSlug);
    }
  }

  for (const t of sortTrims(all, 'recommended')) {
    if (picked.length >= 3) break;
    if (!usedModels.has(t.modelSlug)) {
      picked.push(t);
      usedModels.add(t.modelSlug);
    }
  }

  return picked;
}

function computeComparePayload(trims, tcoOpts = {}) {
  const items = trims.map((trim) => ({
    trim,
    tco: calculateAnnualTco({
      trim,
      kmPerYear: Number(tcoOpts.kmPerYear) || 10000,
      localSurchargePct: Number(tcoOpts.localSurchargePct) || 0,
      cityTier: tcoOpts.cityTier || 'mediu',
    }),
  }));

  if (items.length === 0) {
    return { items: [], winners: {} };
  }

  const pickMin = (fn) =>
    items.reduce((best, cur) => (fn(cur) < fn(best) ? cur : best), items[0]).trim.id;
  const pickMax = (fn) =>
    items.reduce((best, cur) => (fn(cur) > fn(best) ? cur : best), items[0]).trim.id;

  return {
    items,
    winners: {
      lowestPriceId: pickMin((i) => i.trim.avgPriceEur),
      lowestConsumptionId: pickMin((i) => effectiveConsumption(i.trim)),
      highestReliabilityId: pickMax((i) => i.trim.scores?.reliability ?? 0),
      safestRatioId: pickMin((i) => i.trim.powerToWeight),
      lowestTcoId: pickMin((i) => i.tco.totalMidLei),
      highestRecommendedId: pickMax((i) => i.trim.scores?.recommended ?? 0),
    },
  };
}

function buildSitemapXml(baseUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/masini', priority: '0.95', changefreq: 'weekly' },
    { loc: '/quiz', priority: '0.92', changefreq: 'weekly' },
    { loc: '/harta', priority: '0.9', changefreq: 'weekly' },
    { loc: '/calculator', priority: '0.9', changefreq: 'monthly' },
    { loc: '/comparatie', priority: '0.85', changefreq: 'monthly' },
    { loc: '/lege', priority: '0.9', changefreq: 'monthly' },
    ...getAllModels().map((m) => ({
      loc: `/masina/${m.slug}`,
      priority: '0.85',
      changefreq: 'monthly',
    })),
    ...BRANDS.map((b) => ({ loc: `/marca/${b.slug}`, priority: '0.8', changefreq: 'monthly' })),
    ...BODY_TYPES.map((bt) => ({
      loc: `/caroserie/${bt.slug || bt.id}`,
      priority: '0.75',
      changefreq: 'monthly',
    })),
    ...FUEL_TYPES.map((ft) => ({
      loc: `/combustibil/${ft.slug || ft.id}`,
      priority: '0.75',
      changefreq: 'monthly',
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(buildCanonical(baseUrl, u.loc))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
      const method = request.method.toUpperCase();

      const isQuizPost = method === 'POST' && pathname === '/api/quiz';
      if (method !== 'GET' && method !== 'HEAD' && !isQuizPost) {
        return jsonResponse({ error: 'Metodă HTTP neacceptată.' }, 405);
      }

      const query = parseQuery(url);
      const baseUrl = getBaseUrl(request, env);

      // -----------------------------------------------------------------------
      // REST API ROUTES
      // -----------------------------------------------------------------------
      if (pathname === '/api/health') {
        const stats = getCatalogStats();
        return jsonResponse({
          ok: true,
          modelsCount: stats.totalModels,
          trimsCount: stats.totalTrims,
          compliantTrimsCount: stats.compliantTrimsCount,
        });
      }

      if (pathname === '/api/meta') {
        return jsonResponse({
          ...getMetaPayload(),
          defaultFuelPrices: DEFAULT_FUEL_PRICES,
        });
      }

      if (pathname === '/api/map') {
        const models = getMapDataset();
        return jsonResponse({
          total: models.length,
          models,
        });
      }

      if (pathname === '/api/quiz') {
        let input = query;
        if (method === 'POST') {
          try {
            input = (await request.json()) || {};
          } catch {
            input = {};
          }
        }
        const payload = evaluateQuiz(getAllModels(), input, 6);
        return jsonResponse(payload);
      }

      if (pathname === '/api/models') {
        const result = filterAndSortCatalog(getAllModels(), query, { defaultLegal: 'legal' });
        return jsonResponse(result);
      }

      if (pathname.startsWith('/api/models/')) {
        const slug = decodeURIComponent(pathname.slice('/api/models/'.length));
        const model = getModelBySlug(slug);
        if (!model) return jsonResponse({ error: 'Modelul nu a fost găsit.' }, 404);

        const sortBy = String(query.sort || 'recommended');
        const sortedTrims = sortTrims(model.trims || [], sortBy).map((trim) => ({
          ...trim,
          tco: calculateAnnualTco({
            trim,
            kmPerYear: Number(query.km) || 10000,
            localSurchargePct: Number(query.surcharge) || 0,
            cityTier: String(query.city || 'mediu'),
          }),
        }));
        const similarModels = getSimilarCompliantModels(model.slug, 4);
        const partnerListings = await getPartnerListings(model.slug);
        return jsonResponse({ model, trims: sortedTrims, similarModels, partnerListings });
      }

      if (pathname === '/api/trims') {
        const result = filterAndSortTrims(getAllTrims(), query, { defaultLegal: 'all' });
        const limit = Math.min(250, Math.max(1, Number(query.limit) || 200));
        return jsonResponse({
          total: result.total,
          activeFilters: result.activeFilters,
          trims: result.trims.slice(0, limit),
        });
      }

      if (pathname === '/api/calculate') {
        const calc = computeTalonCalculation(query.kw, query.weight);
        const similarTrims = getSimilarCompliantTrims({
          ratio: calc.ratio,
          weightKg: calc.weightKg,
          limit: 6,
        });
        return jsonResponse({ ...calc, similarTrims });
      }

      if (pathname === '/api/compare') {
        const trims = resolveCompareTrims(query.ids);
        const payload = computeComparePayload(trims, {
          kmPerYear: query.km,
          localSurchargePct: query.surcharge,
          cityTier: query.city,
        });
        return jsonResponse(payload);
      }

      if (pathname.startsWith('/api/')) {
        return jsonResponse({ error: 'Endpoint API inexistent.' }, 404);
      }

      // -----------------------------------------------------------------------
      // SEO TECHNICAL ROUTES
      // -----------------------------------------------------------------------
      if (pathname === '/robots.txt') {
        return textResponse(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
      }

      if (pathname === '/sitemap.xml') {
        return textResponse(buildSitemapXml(baseUrl), 'application/xml; charset=utf-8');
      }

      // -----------------------------------------------------------------------
      // SSR HTML ROUTES
      // -----------------------------------------------------------------------
      if (pathname === '/') {
        const stats = getCatalogStats();
        const filtered = filterAndSortCatalog(
          getAllModels(),
          { legal: 'legal', sort: 'recommended', pageSize: 8 },
          { defaultLegal: 'legal' }
        );
        const topModels = filtered.models.slice(0, 8);
        const brandsWithCounts = BRANDS.map((b) => {
          const brandModels = getModelsByBrand(b.slug);
          const compliantTrimsCount = brandModels.reduce(
            (sum, m) => sum + (m.compliantTrimsCount || 0),
            0
          );
          return { ...b, modelsCount: brandModels.length, compliantTrimsCount };
        })
          .filter((b) => b.modelsCount > 0)
          .sort((a, b) => b.modelsCount - a.modelsCount || b.compliantTrimsCount - a.compliantTrimsCount);

        const meta = buildHomeMeta(baseUrl, stats);
        const content = renderHomePage({
          stats,
          topModels,
          brands: brandsWithCounts,
        });

        return htmlResponse(
          renderLayout({
            meta,
            activeNav: 'home',
            bodyClass: 'page-home',
            content,
          })
        );
      }

      if (pathname === '/masini') {
        const result = filterAndSortCatalog(getAllModels(), query, { defaultLegal: 'legal' });
        const catalogMeta = getMetaPayload();
        const seoMeta = buildCatalogMeta(baseUrl, {
          totalModels: result.totalModels,
          totalMatchingTrims: result.totalMatchingTrims,
          query,
        });
        const content = renderCatalogPage({ result, meta: catalogMeta, basePath: '/masini' });
        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'catalog',
            bodyClass: 'page-catalog',
            content,
            extraScripts: ['/js/rangeSlider.js'],
          })
        );
      }

      if (pathname === '/harta') {
        const stats = getCatalogStats();
        const mapModels = getMapDataset();
        const seoMeta = buildMapMeta(baseUrl, stats);
        const content = renderMapPage({
          stats,
          bodyTypes: BODY_TYPES,
          fuelTypes: FUEL_TYPES,
        });
        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'map',
            bodyClass: 'page-map',
            content,
            extraScripts: ['/js/carMap.js'],
            inlineData: {
              page: 'map',
              models: mapModels,
            },
          })
        );
      }

      if (pathname === '/quiz') {
        const stats = getCatalogStats();
        const seoMeta = buildQuizMeta(baseUrl, stats);
        const content = renderQuizPage({ stats });
        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'quiz',
            bodyClass: 'page-quiz',
            content,
            extraScripts: ['/js/quiz.js'],
          })
        );
      }

      if (pathname.startsWith('/masina/')) {
        const slug = decodeURIComponent(pathname.slice('/masina/'.length));
        const model = getModelBySlug(slug);
        if (!model) {
          return htmlResponse(
            renderLayout({
              meta: { title: 'Model negăsit | Prag75', description: 'Modelul auto solicitat nu a fost găsit.' },
              content: renderNotFoundPage('Modelul auto solicitat nu există în catalogul Prag75.'),
            }),
            404
          );
        }

        const sortedTrims = sortTrims(model.trims || [], 'recommended');
        const selectedTrim =
          sortedTrims.find((t) => t.legalStatus?.status === 'legal') || sortedTrims[0];
        const tco = calculateAnnualTco({ trim: selectedTrim, kmPerYear: 10000, localSurchargePct: 0 });
        const similarModels = getSimilarCompliantModels(model.slug, 3);
        const seoMeta = buildModelMeta(baseUrl, model);
        const content = renderModelDetailPage({ model, sortedTrims, selectedTrim, tco, similarModels });

        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'catalog',
            bodyClass: 'page-detail',
            content,
            inlineData: {
              page: 'model-detail',
              model: {
                slug: model.slug,
                fullName: model.fullName,
                scores: model.scores,
                dimensions: model.dimensions,
                bodyVariants: model.bodyVariants || [],
                hasFacelift: Boolean(model.hasFacelift),
                phaseKey: model.phaseKey || 'single',
                phaseBadge: model.phaseBadge || null,
                siblingSlug: model.siblingSlug || null,
                facelift: model.facelift || null,
                phases: model.phases || [],
              },
              selectedTrimId: selectedTrim.id,
              trims: sortedTrims,
              taxGrid: TAX_GRID_2026,
              fuelPrices: DEFAULT_FUEL_PRICES,
            },
          })
        );
      }

      if (pathname.startsWith('/marca/')) {
        const brandSlug = decodeURIComponent(pathname.slice('/marca/'.length));
        const brand = getBrandBySlug(brandSlug);
        if (!brand) {
          return htmlResponse(
            renderLayout({
              meta: { title: 'Marcă negăsită | Prag75', description: 'Marca auto solicitată nu a fost găsită.' },
              content: renderNotFoundPage('Marca auto solicitată nu există în catalog.'),
            }),
            404
          );
        }

        const brandModels = getModelsByBrand(brand.slug);
        const compliantTrims = brandModels.reduce((sum, m) => sum + (m.compliantTrimsCount || 0), 0);
        const totalTrims = brandModels.reduce((sum, m) => sum + (m.totalTrimsCount || 0), 0);
        const mergedQuery = { legal: 'all', ...query, brands: brand.slug };
        const result = filterAndSortCatalog(getAllModels(), mergedQuery, { defaultLegal: 'all' });
        const catalogMeta = getMetaPayload();
        const seoMeta = buildBrandMeta(baseUrl, brand, brandModels);

        const categoryIntro = `
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px;">
            <div style="max-width:68ch;">
              <div class="eyebrow-text">${escapeHtml(brand.country)} · Fondată în ${brand.founded} · ${escapeHtml(brand.segment)}</div>
              <p style="margin-top:6px;">${escapeHtml(brand.description)}</p>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <span class="badge badge-legal">${compliantTrims} motoare legale</span>
              <span class="badge badge-neutral">${totalTrims} total analizate</span>
            </div>
          </div>`;

        const content = renderCatalogPage({
          result,
          meta: catalogMeta,
          pageTitle: `Mașini ${brand.name} pentru șoferi începători`,
          pageSubtitle: `Toate modelele ${brand.name} din catalog și motoarele care se încadrează sub limita legală.`,
          breadcrumbs: [
            { name: 'Acasă', url: '/' },
            { name: 'Mașini', url: '/masini' },
            { name: brand.name },
          ],
          basePath: `/marca/${brand.slug}`,
          categoryIntro,
          lockedFilters: { brands: [brand.slug] },
        });

        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'catalog',
            bodyClass: 'page-catalog page-brand',
            content,
            extraScripts: ['/js/rangeSlider.js'],
          })
        );
      }

      if (pathname.startsWith('/caroserie/')) {
        const bodySlug = decodeURIComponent(pathname.slice('/caroserie/'.length));
        const bodyObj = getBodyTypeBySlug(bodySlug);
        if (!bodyObj) {
          return htmlResponse(
            renderLayout({
              meta: { title: 'Caroserie negăsită | Prag75', description: 'Tipul de caroserie nu a fost găsit.' },
              content: renderNotFoundPage('Tipul de caroserie solicitat nu există.'),
            }),
            404
          );
        }

        const slug = bodyObj.slug || bodyObj.id;
        const label = bodyObj.label || bodyObj.name;
        const bodyModels = getModelsByBody(slug);
        const mergedQuery = { legal: 'legal', ...query, body: slug };
        const result = filterAndSortCatalog(getAllModels(), mergedQuery, { defaultLegal: 'legal' });
        const catalogMeta = getMetaPayload();
        const seoMeta = buildBodyMeta(baseUrl, bodyObj, bodyModels);

        const content = renderCatalogPage({
          result,
          meta: catalogMeta,
          pageTitle: `Mașini ${label} legale pentru începători`,
          pageSubtitle:
            bodyObj.description ||
            `Modele ${label} populare în România, filtrate după buget, consum, fiabilitate și limita legală.`,
          breadcrumbs: [
            { name: 'Acasă', url: '/' },
            { name: 'Mașini', url: '/masini' },
            { name: label },
          ],
          basePath: `/caroserie/${slug}`,
          lockedFilters: { body: [slug] },
        });

        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'catalog',
            bodyClass: 'page-catalog page-body',
            content,
            extraScripts: ['/js/rangeSlider.js'],
          })
        );
      }

      if (pathname.startsWith('/combustibil/')) {
        const fuelSlug = decodeURIComponent(pathname.slice('/combustibil/'.length));
        const fuelObj = getFuelTypeBySlug(fuelSlug);
        if (!fuelObj) {
          return htmlResponse(
            renderLayout({
              meta: { title: 'Combustibil negăsit | Prag75', description: 'Tipul de combustibil nu a fost găsit.' },
              content: renderNotFoundPage('Tipul de combustibil solicitat nu există.'),
            }),
            404
          );
        }

        const slug = fuelObj.slug || fuelObj.id;
        const label = fuelObj.label || fuelObj.name;
        const fuelModels = getModelsByFuel(slug);
        const mergedQuery = { legal: 'legal', ...query, fuel: slug };
        const result = filterAndSortCatalog(getAllModels(), mergedQuery, { defaultLegal: 'legal' });
        const catalogMeta = getMetaPayload();
        const seoMeta = buildFuelMeta(baseUrl, fuelObj, fuelModels);

        const content = renderCatalogPage({
          result,
          meta: catalogMeta,
          pageTitle: `Mașini ${label} pentru șoferi începători`,
          pageSubtitle:
            fuelObj.description ||
            `Motorizări ${label} legale pentru începători, cu consum real și estimare de cost anual.`,
          breadcrumbs: [
            { name: 'Acasă', url: '/' },
            { name: 'Mașini', url: '/masini' },
            { name: label },
          ],
          basePath: `/combustibil/${slug}`,
          lockedFilters: { fuel: [slug] },
        });

        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'catalog',
            bodyClass: 'page-catalog page-fuel',
            content,
            extraScripts: ['/js/rangeSlider.js'],
          })
        );
      }

      if (pathname === '/calculator') {
        const initialCalc = computeTalonCalculation(query.kw || 74, query.weight || 1152);
        const similarTrims = getSimilarCompliantTrims({
          ratio: initialCalc.ratio,
          weightKg: initialCalc.weightKg,
          limit: 6,
        });
        const seoMeta = buildCalculatorMeta(baseUrl);
        const content = renderCalculatorPage({ initialCalc, similarTrims });

        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'calculator',
            bodyClass: 'page-calculator',
            content,
            extraScripts: ['/js/calculator.js'],
          })
        );
      }

      if (pathname === '/comparatie') {
        const trims = resolveCompareTrims(query.ids);
        const comparePayload = computeComparePayload(trims);
        const seoMeta = buildCompareMeta(baseUrl);
        const content = renderComparePage({ initialItems: comparePayload.items });

        return htmlResponse(
          renderLayout({
            meta: seoMeta,
            activeNav: 'compare',
            bodyClass: 'page-compare',
            content,
            extraScripts: ['/js/compare.js'],
            inlineData: {
              page: 'compare',
              initialIds: trims.map((t) => t.id),
            },
          })
        );
      }

      if (pathname === '/lege') {
        const seoMeta = buildLawMeta(baseUrl, LEGAL_FAQ);
        const content = renderLawPage({
          lawInfo: LAW_INFO,
          timeline: TIMELINE,
          sanctions: SANCTIONS,
          exceptions: EXCEPTIONS,
          edgeCases: EDGE_CASES,
          checklist: BUYER_CHECKLIST,
          faq: LEGAL_FAQ,
          taxGrid: TAX_GRID_2026,
        });

        return htmlResponse(
          renderLayout({ meta: seoMeta, activeNav: 'law', bodyClass: 'page-law', content })
        );
      }

      // Fallback to static assets if bound
      if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
        const assetResp = await env.ASSETS.fetch(request);
        if (assetResp && assetResp.status !== 404) {
          return assetResp;
        }
      }

      return htmlResponse(
        renderLayout({
          meta: { title: 'Pagină negăsită | Prag75', description: 'Pagina solicitată nu a fost găsită.' },
          content: renderNotFoundPage(),
        }),
        404
      );
    } catch (err) {
      console.error('[Prag75 Worker] Error:', err);
      return htmlResponse(
        renderLayout({
          meta: { title: 'Eroare temporară | Prag75', description: 'A apărut o eroare temporară.' },
          content: renderNotFoundPage('A apărut o eroare neașteptată. Te rugăm să încerci din nou.'),
        }),
        500
      );
    }
  },
};
