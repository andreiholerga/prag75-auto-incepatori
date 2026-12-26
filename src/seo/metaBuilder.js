/**
 * SEO Metadata & JSON-LD Structured Data Builder for Prag75 v2
 */

export const SITE_NAME = 'Prag75';
export const SITE_TAGLINE = 'Ghidul tău simplu pentru prima mașină legală în România (≤ 0,075 kW/kg)';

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
  const title = 'Prag75 — Găsește prima ta mașină legală în România (≤ 0,075 kW/kg)';
  const description = `Alege fără stres prima mașină legală pentru șoferi începători din România. Compară ${stats.totalModels} modele cu poze reale, ${stats.compliantTrimsCount} motoare legale, harta vizuală a mașinilor și calculatorul de talon.`;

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
  const hasFilters = Object.keys(query || {}).some((k) => query[k] && k !== 'sort' && k !== 'page');
  const title = 'Mașini pentru Începători în România · Filtre & Prețuri | Prag75';
  const description = `Explorează ${totalModels} modele și ${totalMatchingTrims} motorizări populare în România, filtrate după buget, an, cutie, consum, fiabilitate și limita legală pentru începători.`;

  return {
    title,
    description,
    canonical,
    noindex: hasFilters && Boolean(query.q),
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Mașini', url: '/masini' },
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

export function buildMapMeta(baseUrl, stats) {
  const canonical = buildCanonical(baseUrl, '/harta');
  const title = 'Harta Mașinilor pentru Începători — Preț, Fiabilitate, Consum & An | Prag75';
  const description = `Descoperă vizual toate cele ${stats.totalModels} modele de mașini din România pe o hartă interactivă: compară instant prețul, fiabilitatea, consumul, vechimea și limita legală de 0,075 kW/kg.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Harta Mașinilor', url: '/harta' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Harta Mașinilor Prag75',
        url: canonical,
        description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        inLanguage: 'ro-RO',
      },
    ],
  };
}

export function buildModelMeta(baseUrl, model) {
  const canonical = buildCanonical(baseUrl, `/masina/${model.slug}`);
  const compliantText =
    model.compliantTrimsCount > 0
      ? `${model.compliantTrimsCount} din ${model.totalTrimsCount} motoare legale`
      : 'Analiză pentru începători';

  const title = `${model.fullName} pentru începători — ${compliantText} | Prag75`;
  const description = `${model.fullName} (${model.yearStart}–${model.yearEnd}): vezi care motoare sunt legale pentru începători (≤ 0,075 kW/kg), preț mediu de la ${Math.round(model.minPriceEur).toLocaleString('ro-RO')} €, consum real și cost anual în România.`;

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
    ...(model.imageUrl ? { image: model.imageUrl } : {}),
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
    ...(model.imageUrl ? { ogImage: model.imageUrl } : {}),
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Mașini', url: '/masini' },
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
  const description = `Toate modelele ${brand.name} analizate pentru începători: ${models.length} modele și ${compliantCount} motoare legale, cu preț mediu, consum și cost anual în România.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Mașini', url: '/masini' },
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
  const title = `Mașini ${label} legale pentru începători | Prag75`;
  const description = `Descoperă ${models.length} modele ${label} legale pentru începători în România: preț mediu, consum real, fiabilitate și motoare recomandate.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Mașini', url: '/masini' },
        { name: label, url: `/caroserie/${slug}` },
      ]),
    ],
  };
}

export function buildFuelMeta(baseUrl, fuelObj, models) {
  const slug = fuelObj.slug || fuelObj.id || fuelObj.key;
  const label = fuelObj.label || fuelObj.name || slug;
  const canonical = buildCanonical(baseUrl, `/combustibil/${slug}`);
  const title = `Mașini ${label} pentru șoferi începători | Prag75`;
  const description = `Vezi ${models.length} modele ${label} verificate pentru pragul de 0,075 kW/kg: consum real, impozit 2026 și cost anual RCA în România.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Mașini', url: '/masini' },
        { name: label, url: `/combustibil/${slug}` },
      ]),
    ],
  };
}

export function buildCalculatorMeta(baseUrl) {
  const canonical = buildCanonical(baseUrl, '/calculator');
  const title = 'Verifică Talonul (0,075 kW/kg) — Ai voie să conduci mașina? | Prag75';
  const description =
    'Introdu puterea (kW din rubrica P.2) și greutatea (kg) din talon sau CIV. Afli pe loc dacă mașina e legală pentru un șofer începător în România.';

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Verifică talon', url: '/calculator' },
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
  const title = 'Compară Mașini pentru Începători — Până la 3 modele față în față | Prag75';
  const description =
    'Compară până la 3 motorizări pentru șoferi începători: diagramă radială suprapusă, preț, consum real, fiabilitate și cost anual în România.';

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Compară', url: '/comparatie' },
      ]),
    ],
  };
}

export function buildLawMeta(baseUrl, faqList = []) {
  const canonical = buildCanonical(baseUrl, '/lege');
  const title = 'Legea pe scurt pentru începători (0,075 kW/kg — Legea 241/2026) | Prag75';
  const description =
    'Tot ce trebuie să știi pe înțelesul tuturor despre limita de ~102 CP/tonă (Legea nr. 241/2026): când intră în vigoare (2028), excepții, amenzi și întrebări frecvente.';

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
        { name: 'Legea pe scurt', url: '/lege' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Legea nr. 241/2026 — Ghid pe scurt despre pragul de 0,075 kW/kg pentru șoferii începători',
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

export function buildQuizMeta(baseUrl, stats) {
  const canonical = buildCanonical(baseUrl, '/quiz');
  const title = 'Quiz: Ce mașină ți se potrivește ca începător? | Prag75';
  const description = `Răspunde la 6 întrebări rapide și află care dintre cele ${stats?.totalModels || 622} modele legale pentru începători (≤ 0,075 kW/kg) se potrivesc cu bugetul și drumurile tale.`;

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    jsonLd: [
      buildBreadcrumbJsonLd(baseUrl, [
        { name: 'Acasă', url: '/' },
        { name: 'Quiz', url: '/quiz' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Quiz Prag75 — Ce mașină ți se potrivește',
        url: canonical,
        description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        inLanguage: 'ro-RO',
      },
    ],
  };
}

