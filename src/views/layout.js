import { SITE_NAME } from '../seo/metaBuilder.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeJsonAttr(obj) {
  return escapeHtml(JSON.stringify(obj));
}

export function safeJsonScript(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/-->/g, '--\\>');
}

const NAV_ITEMS = [
  { href: '/', label: 'Acasă', key: 'home' },
  { href: '/masini', label: 'Mașini', key: 'catalog' },
  { href: '/harta', label: 'Hartă', key: 'map' },
  { href: '/calculator', label: 'Verifică talon', key: 'calculator' },
  { href: '/comparatie', label: 'Compară', key: 'compare' },
  { href: '/lege', label: 'Legea pe scurt', key: 'law' },
];

export function renderLayout({
  meta,
  activeNav = '',
  bodyClass = '',
  content = '',
  extraScripts = [],
  inlineData = null,
}) {
  const jsonLdTags = (meta?.jsonLd || [])
    .map(
      (schema) =>
        `<script type="application/ld+json">${safeJsonScript(schema)}</script>`
    )
    .join('\n  ');

  const navLinks = NAV_ITEMS.map((item) => {
    const isActive = activeNav === item.key;
    const compareBadge =
      item.key === 'compare'
        ? '<span class="nav-compare-badge" id="nav-compare-badge" hidden>0</span>'
        : '';
    return `<a href="${item.href}" class="nav-link${isActive ? ' is-active' : ''}"${
      isActive ? ' aria-current="page"' : ''
    }>${escapeHtml(item.label)}${compareBadge}</a>`;
  }).join('');

  const extraScriptTags = (extraScripts || [])
    .map((src) => `<script type="module" src="${escapeHtml(src)}"></script>`)
    .join('\n  ');

  const inlineDataTag = inlineData
    ? `<script id="prag75-page-data" type="application/json">${safeJsonScript(inlineData)}</script>`
    : '';

  const ogImage =
    meta?.ogImage ||
    (meta?.canonical
      ? new URL('/assets/og-prag75.jpg', meta.canonical).href
      : '/assets/og-prag75.jpg');

  return `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(meta?.title || SITE_NAME)}</title>
  <meta name="description" content="${escapeHtml(meta?.description || '')}">
  ${meta?.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
  ${meta?.canonical ? `<link rel="canonical" href="${escapeHtml(meta.canonical)}">` : ''}

  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:locale" content="ro_RO">
  <meta property="og:type" content="${escapeHtml(meta?.ogType || 'website')}">
  <meta property="og:title" content="${escapeHtml(meta?.title || SITE_NAME)}">
  <meta property="og:description" content="${escapeHtml(meta?.description || '')}">
  ${meta?.canonical ? `<meta property="og:url" content="${escapeHtml(meta.canonical)}">` : ''}
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(meta?.title || SITE_NAME)}">
  <meta name="twitter:description" content="${escapeHtml(meta?.description || '')}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/styles.css">
  ${jsonLdTags}
</head>
<body class="${escapeHtml(bodyClass)}">
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand-mark" aria-label="Prag75 — Acasă">
        <span class="brand-logo-box" aria-hidden="true">75</span>
        <span class="brand-wordmark">Prag75</span>
        <span class="brand-sub">Prima ta mașină legală</span>
      </a>

      <nav class="main-nav" id="main-nav" aria-label="Navigare principală">
        ${navLinks}
      </nav>

      <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Deschide meniul" aria-expanded="false" aria-controls="main-nav">
        Meniu
      </button>
    </div>
  </header>

  <main id="main-content" class="site-main">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-about">
        <a href="/" class="brand-mark">
          <span class="brand-logo-box" aria-hidden="true">75</span>
          <span class="brand-wordmark">Prag75</span>
        </a>
        <p class="footer-desc">
          Ghid clar și independent pentru șoferii începători din România. Verifică ușor ce mașini ai voie să conduci în primii 2 ani de permis (Legea nr. 241/2026).
        </p>
        <p class="footer-disclaimer">
          Prețurile medii, consumul și estimările de RCA/impozit au rol orientativ. Înainte să cumperi o mașină, verifică mereu rubrica P.2 (kW) și masa proprie din CIV-ul mașinii concrete.
        </p>
      </div>

      <div class="footer-col">
        <h4>Explorează</h4>
        <ul>
          <li><a href="/masini">Toate mașinile legale</a></li>
          <li><a href="/harta">Harta Mașinilor (vizual)</a></li>
          <li><a href="/masini?preset=budget_5k">Mașini sub 5.000 €</a></li>
          <li><a href="/masini?preset=budget_10k">Mașini sub 10.000 €</a></li>
          <li><a href="/masini?preset=automatic">Mașini cu cutie automată</a></li>
          <li><a href="/calculator">Verifică talonul mașinii</a></li>
          <li><a href="/comparatie">Compară mașini față în față</a></li>
          <li><a href="/lege">Legea pe scurt</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>După tip &amp; combustibil</h4>
        <ul>
          <li><a href="/caroserie/hatchback">Hatchback</a></li>
          <li><a href="/caroserie/sedan">Sedan / Berlină</a></li>
          <li><a href="/caroserie/suv">SUV &amp; Crossover</a></li>
          <li><a href="/caroserie/break">Break / Combi</a></li>
          <li><a href="/combustibil/benzina">Benzină</a></li>
          <li><a href="/combustibil/hibrid">Hibrid</a></li>
          <li><a href="/combustibil/gpl">Benzină + GPL</a></li>
          <li><a href="/combustibil/electric">Electrice</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Mărci populare</h4>
        <ul>
          <li><a href="/marca/dacia">Dacia</a></li>
          <li><a href="/marca/volkswagen">Volkswagen</a></li>
          <li><a href="/marca/skoda">Škoda</a></li>
          <li><a href="/marca/toyota">Toyota</a></li>
          <li><a href="/marca/renault">Renault</a></li>
          <li><a href="/marca/hyundai">Hyundai</a></li>
          <li><a href="/marca/ford">Ford</a></li>
          <li><a href="/marca/bmw">BMW</a></li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© 2026 Prag75 · Ghid pentru șoferi începători din România</span>
      <span>Limită legală din 2028: 0,075 kW/kg (~102 CP/tonă)</span>
    </div>
  </footer>

  <div id="compare-tray" class="compare-tray" hidden aria-live="polite" aria-label="Mașini selectate pentru comparație"></div>

  ${inlineDataTag}
  <script type="module" src="/js/radialChart.js"></script>
  <script type="module" src="/js/app.js"></script>
  ${extraScriptTags}
</body>
</html>`;
}
