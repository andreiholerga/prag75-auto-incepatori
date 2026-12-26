import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import compression from 'compression';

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
} from './src/data/law.js';
import { BRANDS } from './src/data/brands.js';
import { BODY_TYPES, FUEL_TYPES } from './src/data/cars.js';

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
} from './src/services/catalogRepository.js';
import {
  filterAndSortCatalog,
  filterAndSortTrims,
  sortTrims,
  effectiveConsumption,
} from './src/services/filterEngine.js';
import { calculateAnnualTco, DEFAULT_FUEL_PRICES } from './src/services/tcoCalculator.js';
import { getPartnerListings } from './src/services/partnerRegistry.js';
import { evaluateQuiz } from './src/services/quizEngine.js';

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
} from './src/seo/metaBuilder.js';

import { renderLayout, escapeHtml } from './src/views/layout.js';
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
} from './src/views/pages.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', true);
app.disable('x-powered-by');

app.use(compression());
app.use(express.json({ limit: '64kb' }));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// Static assets
app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: process.env.K_SERVICE ? '1d' : 0,
    etag: true,
  })
);

// Helper: Compute detailed legal calculation payload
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

// Helper: Pick default 3 iconic starter trims for Comparator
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

// =============================================================================
// REST API ROUTES
// =============================================================================

app.get('/api/health', (_req, res) => {
  const stats = getCatalogStats();
  res.json({
    ok: true,
    modelsCount: stats.totalModels,
    trimsCount: stats.totalTrims,
    compliantTrimsCount: stats.compliantTrimsCount,
  });
});

app.get('/api/meta', (_req, res) => {
  res.json({
    ...getMetaPayload(),
    defaultFuelPrices: DEFAULT_FUEL_PRICES,
  });
});

app.get('/api/map', (_req, res) => {
  const models = getMapDataset();
  res.json({
    total: models.length,
    models,
  });
});

app.get('/api/models', (req, res) => {
  const result = filterAndSortCatalog(getAllModels(), req.query, { defaultLegal: 'legal' });
  res.json(result);
});

app.get('/api/models/:slug', async (req, res) => {
  const model = getModelBySlug(req.params.slug);
  if (!model) {
    return res.status(404).json({ error: 'Modelul nu a fost găsit.' });
  }

  const sortBy = String(req.query.sort || 'recommended');
  const sortedTrims = sortTrims(model.trims || [], sortBy).map((trim) => ({
    ...trim,
    tco: calculateAnnualTco({
      trim,
      kmPerYear: Number(req.query.km) || 10000,
      localSurchargePct: Number(req.query.surcharge) || 0,
      cityTier: String(req.query.city || 'mediu'),
    }),
  }));

  const similarModels = getSimilarCompliantModels(model.slug, 4);
  const partnerListings = await getPartnerListings(model.slug);

  res.json({
    model,
    trims: sortedTrims,
    similarModels,
    partnerListings,
  });
});

app.get('/api/trims', (req, res) => {
  const result = filterAndSortTrims(getAllTrims(), req.query, { defaultLegal: 'all' });
  const limit = Math.min(250, Math.max(1, Number(req.query.limit) || 200));
  res.json({
    total: result.total,
    activeFilters: result.activeFilters,
    trims: result.trims.slice(0, limit),
  });
});

app.get('/api/calculate', (req, res) => {
  const calc = computeTalonCalculation(req.query.kw, req.query.weight);
  const similarTrims = getSimilarCompliantTrims({
    ratio: calc.ratio,
    weightKg: calc.weightKg,
    limit: 6,
  });

  res.json({
    ...calc,
    similarTrims,
  });
});

app.get('/api/quiz', (req, res) => {
  const payload = evaluateQuiz(getAllModels(), req.query, 6);
  res.json(payload);
});

app.post('/api/quiz', (req, res) => {
  const payload = evaluateQuiz(getAllModels(), req.body || {}, 6);
  res.json(payload);
});

app.get('/api/compare', (req, res) => {
  const trims = resolveCompareTrims(req.query.ids);
  const payload = computeComparePayload(trims, {
    kmPerYear: req.query.km,
    localSurchargePct: req.query.surcharge,
    cityTier: req.query.city,
  });
  res.json(payload);
});

// =============================================================================
// SEO TECHNICAL ROUTES (sitemap.xml, robots.txt)
// =============================================================================

app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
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
    ...BRANDS.map((b) => ({
      loc: `/marca/${b.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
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

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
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

  res.type('application/xml').send(xml);
});

// =============================================================================
// SSR HTML ROUTES
// =============================================================================

app.get('/', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const stats = getCatalogStats();
  const filtered = filterAndSortCatalog(
    getAllModels(),
    { legal: 'legal', sort: 'recommended', pageSize: 8 },
    { defaultLegal: 'legal' }
  );
  const topModels = filtered.models.slice(0, 8);

  const brandsWithCounts = BRANDS.map((b) => {
    const brandModels = getModelsByBrand(b.slug);
    const compliantTrimsCount = brandModels.reduce((sum, m) => sum + (m.compliantTrimsCount || 0), 0);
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

  res.send(
    renderLayout({
      meta,
      activeNav: 'home',
      bodyClass: 'page-home',
      content,
    })
  );
});

app.get('/masini', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const result = filterAndSortCatalog(getAllModels(), req.query, { defaultLegal: 'legal' });
  const catalogMeta = getMetaPayload();
  const seoMeta = buildCatalogMeta(baseUrl, {
    totalModels: result.totalModels,
    totalMatchingTrims: result.totalMatchingTrims,
    query: req.query,
  });

  const content = renderCatalogPage({
    result,
    meta: catalogMeta,
    basePath: '/masini',
  });

  res.send(
    renderLayout({
      meta: seoMeta,
      activeNav: 'catalog',
      bodyClass: 'page-catalog',
      content,
      extraScripts: ['/js/rangeSlider.js'],
    })
  );
});

app.get('/harta', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const stats = getCatalogStats();
  const mapModels = getMapDataset();
  const seoMeta = buildMapMeta(baseUrl, stats);
  const content = renderMapPage({
    stats,
    bodyTypes: BODY_TYPES,
    fuelTypes: FUEL_TYPES,
  });

  res.send(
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
});

app.get('/quiz', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const stats = getCatalogStats();
  const seoMeta = buildQuizMeta(baseUrl, stats);
  const content = renderQuizPage({ stats });

  res.send(
    renderLayout({
      meta: seoMeta,
      activeNav: 'quiz',
      bodyClass: 'page-quiz',
      content,
      extraScripts: ['/js/quiz.js'],
    })
  );
});

app.get('/masina/:slug', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const model = getModelBySlug(req.params.slug);
  if (!model) {
    return res.status(404).send(
      renderLayout({
        meta: { title: 'Model negăsit | Prag75', description: 'Modelul auto solicitat nu a fost găsit.' },
        content: renderNotFoundPage('Modelul auto solicitat nu există în catalogul Prag75.'),
      })
    );
  }

  const sortedTrims = sortTrims(model.trims || [], 'recommended');
  const selectedTrim =
    sortedTrims.find((t) => t.legalStatus?.status === 'legal') || sortedTrims[0];
  const tco = calculateAnnualTco({ trim: selectedTrim, kmPerYear: 10000, localSurchargePct: 0 });
  const similarModels = getSimilarCompliantModels(model.slug, 3);
  const seoMeta = buildModelMeta(baseUrl, model);

  const content = renderModelDetailPage({
    model,
    sortedTrims,
    selectedTrim,
    tco,
    similarModels,
  });

  res.send(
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
});

app.get('/marca/:brandSlug', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const brand = getBrandBySlug(req.params.brandSlug);
  if (!brand) {
    return res.status(404).send(
      renderLayout({
        meta: { title: 'Marcă negăsită | Prag75', description: 'Marca auto solicitată nu a fost găsită.' },
        content: renderNotFoundPage('Marca auto solicitată nu există în catalog.'),
      })
    );
  }

  const brandModels = getModelsByBrand(brand.slug);
  const compliantTrims = brandModels.reduce((sum, m) => sum + (m.compliantTrimsCount || 0), 0);
  const totalTrims = brandModels.reduce((sum, m) => sum + (m.totalTrimsCount || 0), 0);

  const mergedQuery = { legal: 'all', ...req.query, brands: brand.slug };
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

  res.send(
    renderLayout({
      meta: seoMeta,
      activeNav: 'catalog',
      bodyClass: 'page-catalog page-brand',
      content,
      extraScripts: ['/js/rangeSlider.js'],
    })
  );
});

app.get('/caroserie/:bodySlug', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const bodyObj = getBodyTypeBySlug(req.params.bodySlug);
  if (!bodyObj) {
    return res.status(404).send(
      renderLayout({
        meta: { title: 'Caroserie negăsită | Prag75', description: 'Tipul de caroserie nu a fost găsit.' },
        content: renderNotFoundPage('Tipul de caroserie solicitat nu există.'),
      })
    );
  }

  const slug = bodyObj.slug || bodyObj.id;
  const label = bodyObj.label || bodyObj.name;
  const bodyModels = getModelsByBody(slug);
  const mergedQuery = { legal: 'legal', ...req.query, body: slug };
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

  res.send(
    renderLayout({
      meta: seoMeta,
      activeNav: 'catalog',
      bodyClass: 'page-catalog page-body',
      content,
      extraScripts: ['/js/rangeSlider.js'],
    })
  );
});

app.get('/combustibil/:fuelSlug', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const fuelObj = getFuelTypeBySlug(req.params.fuelSlug);
  if (!fuelObj) {
    return res.status(404).send(
      renderLayout({
        meta: { title: 'Combustibil negăsit | Prag75', description: 'Tipul de combustibil nu a fost găsit.' },
        content: renderNotFoundPage('Tipul de combustibil solicitat nu există.'),
      })
    );
  }

  const slug = fuelObj.slug || fuelObj.id;
  const label = fuelObj.label || fuelObj.name;
  const fuelModels = getModelsByFuel(slug);
  const mergedQuery = { legal: 'legal', ...req.query, fuel: slug };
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

  res.send(
    renderLayout({
      meta: seoMeta,
      activeNav: 'catalog',
      bodyClass: 'page-catalog page-fuel',
      content,
      extraScripts: ['/js/rangeSlider.js'],
    })
  );
});

app.get('/calculator', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const initialCalc = computeTalonCalculation(req.query.kw || 74, req.query.weight || 1152);
  const similarTrims = getSimilarCompliantTrims({
    ratio: initialCalc.ratio,
    weightKg: initialCalc.weightKg,
    limit: 6,
  });

  const seoMeta = buildCalculatorMeta(baseUrl);
  const content = renderCalculatorPage({ initialCalc, similarTrims });

  res.send(
    renderLayout({
      meta: seoMeta,
      activeNav: 'calculator',
      bodyClass: 'page-calculator',
      content,
      extraScripts: ['/js/calculator.js'],
    })
  );
});

app.get('/comparatie', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const trims = resolveCompareTrims(req.query.ids);
  const comparePayload = computeComparePayload(trims);
  const seoMeta = buildCompareMeta(baseUrl);

  const content = renderComparePage({
    initialItems: comparePayload.items,
  });

  res.send(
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
});

app.get('/lege', (req, res) => {
  const baseUrl = getBaseUrl(req);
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

  res.send(
    renderLayout({
      meta: seoMeta,
      activeNav: 'law',
      bodyClass: 'page-law',
      content,
    })
  );
});

// 404 fallback
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Endpoint API inexistent.' });
  }
  res.status(404).send(
    renderLayout({
      meta: { title: 'Pagină negăsită | Prag75', description: 'Pagina solicitată nu a fost găsită.' },
      content: renderNotFoundPage(),
    })
  );
});

// Error handler
app.use((err, req, res, _next) => {
  console.error('[Prag75] Server error:', err);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'Eroare internă de server.' });
  }
  res.status(500).send(
    renderLayout({
      meta: { title: 'Eroare temporară | Prag75', description: 'A apărut o eroare temporară.' },
      content: renderNotFoundPage('A apărut o eroare neașteptată. Te rugăm să încerci din nou.'),
    })
  );
});

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(PORT, HOST, () => {
  console.log(`Prag75 listening on http://localhost:${PORT}`);
});
