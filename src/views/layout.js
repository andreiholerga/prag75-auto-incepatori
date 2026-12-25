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
  { href: '/masini', label: 'Catalog Mașini', key: 'catalog' },
  { href: '/calculator', label: 'Calculator Talon', key: 'calculator' },
  { href: '/comparatie', label: 'Comparație', key: 'compare' },
  { href: '/lege', label: 'Legea 241/2026', key: 'law' },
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
  <meta property="og:image" content="${escapeHtml(meta?.ogImage || (meta?.canonical ? new URL('/assets/og-prag75.jpg', meta.canonical).href : '/assets/og-prag75.jpg'))}">
  <meta property="og:image:width" content="1408">
  <meta property="og:image:height" content="768">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(meta?.title || SITE_NAME)}">
  <meta name="twitter:description" content="${escapeHtml(meta?.description || '')}">
  <meta name="twitter:image" content="${escapeHtml(meta?.ogImage || (meta?.canonical ? new URL('/assets/og-prag75.jpg', meta.canonical).href : '/assets/og-prag75.jpg'))}">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/styles.css">
  ${jsonLdTags}
</head>
<body class="${escapeHtml(bodyClass)}">
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand-mark" aria-label="Prag75 — Acasă">
        <span class="brand-logo-box" aria-hidden="true">75</span>
        <span>Prag75</span>
        <span class="brand-sub">0,075 kW/kg · RO</span>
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
      <div>
        <a href="/" class="brand-mark">
          <span class="brand-logo-box" aria-hidden="true">75</span>
          <span>Prag75</span>
        </a>
        <p style="margin-top: 12px;">
          Platformă independentă de informare tehnică și conformitate pentru șoferii începători din România, aliniată la Legea nr. 241/2026 (Monitorul Oficial nr. 1054 / 24 decembrie 2026).
        </p>
        <p style="margin-top: 10px; font-size: 0.78rem; color: var(--ink-muted);">
          Datele tehnice (putere P.2, masă proprie, consum, prețuri medii și estimări RCA/impozit) au rol orientativ. Verificați întotdeauna valorile exacte din Cartea de Identitate a Vehiculului (CIV) și certificatul de înmatriculare al mașinii concrete înainte de achiziție.
        </p>
      </div>

      <div class="footer-col">
        <h4>Instrumente</h4>
        <ul>
          <li><a href="/masini">Catalog complet mașini</a></li>
          <li><a href="/masini?preset=budget_7k">Mașini legale sub 10.000 €</a></li>
          <li><a href="/masini?preset=eco_5l">Motorizări cu consum mic</a></li>
          <li><a href="/calculator">Calculator talon P.2 / kg</a></li>
          <li><a href="/comparatie">Comparator motorizări</a></li>
          <li><a href="/lege">Ghid Legea nr. 241/2026</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Caroserii &amp; Combustibili</h4>
        <ul>
          <li><a href="/caroserie/hatchback">Hatchback începători</a></li>
          <li><a href="/caroserie/sedan">Sedan &amp; Berlină</a></li>
          <li><a href="/caroserie/suv">SUV &amp; Crossover legal</a></li>
          <li><a href="/caroserie/break">Break / Combi</a></li>
          <li><a href="/combustibil/hibrid">Mașini Hibrid</a></li>
          <li><a href="/combustibil/gpl">Mașini Benzină + GPL</a></li>
          <li><a href="/combustibil/electric">Mașini Electrice (EV)</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Mărci populare</h4>
        <ul>
          <li><a href="/marca/dacia">Dacia pentru începători</a></li>
          <li><a href="/marca/volkswagen">Volkswagen ≤ 0,075 kW/kg</a></li>
          <li><a href="/marca/toyota">Toyota pentru începători</a></li>
          <li><a href="/marca/skoda">Škoda pentru începători</a></li>
          <li><a href="/marca/renault">Renault pentru începători</a></li>
          <li><a href="/marca/hyundai">Hyundai pentru începători</a></li>
          <li><a href="/marca/bmw">BMW legal pentru începători</a></li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© 2026 Prag75 · Ghid tehnic categoria B (≤ 0,075 kW/kg)</span>
      <span class="mono">Prag legal: 0,0750 kW/kg · Prag suspendare: &gt; 0,0820 kW/kg</span>
    </div>
  </footer>

  <div id="compare-tray" class="compare-tray" hidden aria-live="polite" aria-label="Mașini selectate pentru comparație"></div>

  ${inlineDataTag}
  <script type="module" src="/js/radialChart.js"></script>
  <script type="module" src="/js/silhouettes.js"></script>
  <script type="module" src="/js/app.js"></script>
  ${extraScriptTags}
</body>
</html>`;
}
