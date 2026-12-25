/**
 * SEO Metadata & JSON-LD Structured Data Builder for Prag75
 */

export const SITE_NAME = 'Prag75';
export const SITE_TAGLINE = 'Catalog auto 0,075 kW/kg pentru șoferi începători din România';

export function getBaseUrl(req, env = null) {
  const configured =
    env?.PUBLIC_BASE_URL ||
    (typeof process !== 'undefined' ? process.env?.PUBLIC_BASE_URL : null);
  if (configured) {
    return String(configured).replace(/\/+$/, '');
  }
  if (!req) return 'https://prag75.ro';
  if (typeof req === 'string') return req.replace(/\/+$/, '');
  if (typeof req.url === 'string' && /^https?:\/\//.test(req.url)) {
    return new URL(req.url).origin;
  }
  const protoHeader = req.headers?.['x-forwarded-proto'];
  const proto = protoHeader ? String(protoHeader).split(',')[0].trim() : req.protocol || 'http';
  const host = req.headers?.['x-forwarded-host'] || req.get?.('host') || 'localhost:8080';
  return `${proto}://${host}`;
}

export function buildCanonical(baseUrl, pathname = '/') {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${baseUrl.replace(/\/+$/, '')}${cleanPath}`;
}

export function buildBreadcrumbJsonLd(baseUrl, items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url ? buildCanonical(baseUrl, item.url) : undefined,
    })),
  };
}

export function buildHomeMeta(baseUrl, stats) {
  const canonical = buildCanonical(baseUrl, '/');
  const title = 'Prag75 — Mașini legale ≤ 0,075 kW/kg pentru șoferi începători (Legea 241/2026)';
  const description = `Verifică instant raportul putere/masă (P.2 kW ÷ kg) conform Legii nr. 241/2026. Explorează ${stats.totalModels} modele și ${stats.compliantTrimsCount} motorizări legale pentru începători din România, cu impozit 2026 și cost anual RCA.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: canonical,
        description,
        inLanguage: 'ro-RO',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${baseUrl}/masini?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildCatalogMeta(baseUrl, { totalModels, totalMatchingTrims, query = {} }) {
  const canonical = buildCanonical(baseUrl, '/masini');
  const hasFilters = Object.keys(query || {}).some((k) => query[k] && k !== 'sort');
  const title = 'Catalog Mașini Începători ≤ 0,075 kW/kg · Filtre complete | Prag75';
  const description = `Explorează ${totalModels} modele și ${totalMatchingTrims} motorizări verificate după raportul kW/kg, preț, consum, cilindree, dimensiuni și normă Euro conform Legii 241/2026.`;

  return {
    title,
    description,
    canonical,
    noindex: hasFilters && Boolean(query.q),
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Catalog Mașini', url: '/masini' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonical,
        inLanguage: 'ro-RO',
      },
    ],
  };
}

export function buildModelMeta(baseUrl, model) {
  const canonical = buildCanonical(baseUrl, `/masina/${model.slug}`);
  const compliantText =
    model.compliantTrimsCount > 0
      ? `${model.compliantTrimsCount} din ${model.totalTrimsCount} motorizări legale ≤ 0,075 kW/kg`
      : 'Analiză conformitate Legea 241/2026';

  const title = `${model.fullName} pentru începători — ${compliantText} | Prag75`;
  const description = `${model.fullName} (${model.generation}): verifică toate motorizările după raportul P.2 kW/kg (de la ${Number(model.minRatio).toFixed(4).replace('.', ',')} kW/kg), preț mediu de la ${Math.round(model.minPriceEur).toLocaleString('ro-RO')} €, consum și cost anual în România.`;

  const carSchema = {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: model.fullName,
    brand: {
      '@type': 'Brand',
      name: model.brand,
    },
    bodyType: model.bodyLabel,
    modelDate: `${model.yearStart}-${model.yearEnd}`,
    description: model.summary,
    url: canonical,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: model.minPriceEur,
      highPrice: model.maxPriceEur,
      offerCount: model.totalTrimsCount,
    },
  };

  return {
    title,
    description,
    canonical,
    ogType: 'article',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Catalog Mașini', url: '/masini' },
        { name: model.brand, url: `/marca/${model.brandSlug}` },
        { name: model.fullName, url: `/masina/${model.slug}` },
      ]),
      carSchema,
    ],
  };
}

export function buildBrandMeta(baseUrl, brand, models) {
  const canonical = buildCanonical(baseUrl, `/marca/${brand.slug}`);
  const compliantCount = models.reduce((sum, m) => sum + (m.compliantTrimsCount || 0), 0);
  const title = `Mașini ${brand.name} pentru șoferi începători (≤ 0,075 kW/kg) | Prag75`;
  const description = `Toate modelele ${brand.name} analizate conform Legii 241/2026: ${models.length} modele și ${compliantCount} motorizări legale pentru începători, cu raport kW/kg, preț mediu și impozit 2026.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Catalog Mașini', url: '/masini' },
        { name: brand.name, url: `/marca/${brand.slug}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonical,
        inLanguage: 'ro-RO',
      },
    ],
  };
}

export function buildBodyMeta(baseUrl, bodyObj, models) {
  const slug = bodyObj.slug || bodyObj.id || bodyObj.key;
  const label = bodyObj.label || bodyObj.name || slug;
  const canonical = buildCanonical(baseUrl, `/caroserie/${slug}`);
  const title = `Mașini ${label} legale pentru începători (≤ 0,075 kW/kg) | Prag75`;
  const description = `Descoperă ${models.length} modele ${label} conforme cu pragul de 0,075 kW/kg din Legea nr. 241/2026: dimensiuni exacte, consum real și motorizări recomandate începătorilor.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Catalog Mașini', url: '/masini' },
        { name: label, url: `/caroserie/${slug}` },
      ]),
    ],
  };
}

export function buildFuelMeta(baseUrl, fuelObj, models) {
  const slug = fuelObj.slug || fuelObj.id || fuelObj.key;
  const label = fuelObj.label || fuelObj.name || slug;
  const canonical = buildCanonical(baseUrl, `/combustibil/${slug}`);
  const title = `Mașini ${label} pentru șoferi începători (≤ 0,075 kW/kg) | Prag75`;
  const description = `Catalogul modelelor ${label} verificate pentru pragul de 0,075 kW/kg (Legea 241/2026): ${models.length} modele cu consum real, impozit 2026 și cost anual RCA în România.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Catalog Mașini', url: '/masini' },
        { name: label, url: `/combustibil/${slug}` },
      ]),
    ],
  };
}

export function buildCalculatorMeta(baseUrl) {
  const canonical = buildCanonical(baseUrl, '/calculator');
  const title = 'Calculator Talon 0,075 kW/kg — Verifică dacă mașina e legală | Prag75';
  const description =
    'Introdu puterea din rubrica P.2 (kW) și masa proprie (kg) din talon/CIV. Află instant dacă mașina respectă Legea 241/2026 (≤ 0,075 kW/kg), marja disponibilă în kW/CP și sancțiunea aplicabilă.';

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Calculator Talon', url: '/calculator' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Calculator raport putere/masă Prag75',
        url: canonical,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        inLanguage: 'ro-RO',
      },
    ],
  };
}

export function buildCompareMeta(baseUrl) {
  const canonical = buildCanonical(baseUrl, '/comparatie');
  const title = 'Comparator Auto Începători — Până la 3 motorizări față în față | Prag75';
  const description =
    'Compară până la 3 motorizări pentru șoferi începători: diagramă radială suprapusă, raport kW/kg, consum real, fiabilitate, dimensiuni și cost anual (impozit 2026 + RCA B0 + combustibil).';

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Comparație Auto', url: '/comparatie' },
      ]),
    ],
  };
}

export function buildLawMeta(baseUrl, faqList = []) {
  const canonical = buildCanonical(baseUrl, '/lege');
  const title = 'Legea nr. 241/2026 explicată — Pragul 0,075 kW/kg pentru începători | Prag75';
  const description =
    'Ghid complet despre Legea nr. 241/2026 (MO nr. 1054/24.12.2026): aplicare din 1 ianuarie 2028, prag 0,075 kW/kg, excepții legale, amenzi fără suspendare vs suspendare 90 zile și cazuri tehnice (EV, hibride, CIV).';

  const faqJsonLd =
    faqList.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqList.map((item) => ({
            '@type': 'Question',
            name: item.question || item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer || item.a,
            },
          })),
        }
      : null;

  return {
    title,
    description,
    canonical,
    ogType: 'article',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Legea 241/2026', url: '/lege' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Legea nr. 241/2026 — Ghid complet privind pragul de 0,075 kW/kg pentru șoferii începători',
        datePublished: '2026-12-24',
        dateModified: '2026-12-25',
        inLanguage: 'ro-RO',
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
      },
      ...(faqJsonLd ? [faqJsonLd] : []),
    ],
  };
}
