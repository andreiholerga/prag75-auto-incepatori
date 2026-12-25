import { escapeHtml, safeJsonAttr } from './layout.js';
import { PRESETS, SORT_OPTIONS } from '../services/filterEngine.js';

const RADIAL_AXES = [
  { key: 'popularity', label: 'Popular' },
  { key: 'reliability', label: 'Fiabil' },
  { key: 'economy', label: 'Consum' },
  { key: 'affordability', label: 'Preț' },
  { key: 'recommended', label: 'Recomandat' },
];

export function fmtNum(n, decimals = 0) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '—';
  return num.toLocaleString('ro-RO', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtRatio(ratio) {
  return `${fmtNum(ratio, 4)} kW/kg`;
}

export function fmtPrice(eur) {
  const num = Number(eur);
  if (!Number.isFinite(num) || num <= 0) return '—';
  return `${fmtNum(Math.round(num), 0)} €`;
}

export function fmtLei(lei) {
  const num = Number(lei);
  if (!Number.isFinite(num)) return '—';
  return `${fmtNum(Math.round(num), 0)} lei`;
}

export function statusBadge(legalStatus, short = false) {
  const st = legalStatus?.status || 'legal';
  const text = short
    ? legalStatus?.shortLabel || (st === 'legal' ? 'Legal' : st === 'fine_only' ? 'Amendă' : 'Interzis')
    : legalStatus?.label || (st === 'legal' ? 'Legal (≤ 0,075)' : st === 'fine_only' ? 'Amendă fără suspendare' : 'Suspendare 90 zile');
  return `<span class="badge badge-${escapeHtml(st)}">${escapeHtml(text)}</span>`;
}

/**
 * Zero-FOUC SSR 5-axis SVG Radial Chart fallback (immediately visible without JS;
 * hydrated interactively on client by public/js/radialChart.js).
 */
export function renderSsrRadialSvg(scores = {}, size = 'compact') {
  const isLarge = size === 'large';
  const vbW = isLarge ? 320 : 210;
  const vbH = isLarge ? 290 : 185;
  const cx = vbW / 2;
  const cy = isLarge ? 148 : 96;
  const maxR = isLarge ? 92 : 56;
  const labelR = maxR + (isLarge ? 26 : 20);

  const pt = (r, idx) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const rings = [0.25, 0.5, 0.75, 1]
    .map((pct, i) => {
      const pts = RADIAL_AXES.map((_, idx) => pt(maxR * pct, idx).map((v) => v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="#DBD7CC" stroke-width="${i === 3 ? 1.1 : 0.8}"${i < 3 ? ' stroke-dasharray="2 2"' : ''}/>`;
    })
    .join('');

  const spokes = RADIAL_AXES.map((_, idx) => {
    const [x, y] = pt(maxR, idx);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#DBD7CC" stroke-width="0.9"/>`;
  }).join('');

  const values = RADIAL_AXES.map((axis) => Math.max(0, Math.min(100, Number(scores?.[axis.key] ?? 70))));
  const polyPts = values
    .map((val, idx) => pt((maxR * val) / 100, idx).map((v) => v.toFixed(1)).join(','))
    .join(' ');

  const dots = values
    .map((val, idx) => {
      const [x, y] = pt((maxR * val) / 100, idx);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isLarge ? 4 : 2.8}" fill="#FFFFFF" stroke="#153E4D" stroke-width="1.8"/>`;
    })
    .join('');

  const labels = RADIAL_AXES.map((axis, idx) => {
    const [x, y] = pt(labelR, idx);
    const anchor = idx === 0 ? 'middle' : idx === 1 || idx === 2 ? 'start' : 'end';
    const scoreText = isLarge ? ` (${Math.round(values[idx])})` : '';
    return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="${anchor}" font-family="'Plus Jakarta Sans', sans-serif" font-size="${isLarge ? 10.5 : 8.5}" font-weight="600" fill="#4B525B">${axis.label}${scoreText}</text>`;
  }).join('');

  return `<svg class="radial-svg" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="Diagramă radială 5 axe">
    ${rings}
    ${spokes}
    <polygon points="${polyPts}" fill="rgba(21, 62, 77, 0.16)" stroke="#153E4D" stroke-width="2" stroke-linejoin="round"/>
    ${dots}
    ${labels}
  </svg>`;
}

/**
 * Clean SSR SVG fallback silhouette (hydrated with detailed elevation by silhouettes.js).
 */
export function renderSsrSilhouetteSvg(bodyLabel = 'Automobil', lengthMm = null) {
  return `<svg class="silhouette-svg" viewBox="0 0 220 116" fill="none" role="img" aria-label="Profil tehnic ${escapeHtml(bodyLabel)}">
    <line x1="12" y1="98" x2="208" y2="98" stroke="#C9C4B6" stroke-width="1" stroke-dasharray="3 3"/>
    <path d="M30 84 L26 72 L34 62 L58 58 L86 40 C100 35 130 35 156 38 L184 54 L196 66 L194 84 Z" fill="rgba(21, 62, 77, 0.06)" stroke="#153E4D" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="58" cy="84" r="13.5" fill="#F6F5F0" stroke="#153E4D" stroke-width="1.8"/>
    <circle cx="164" cy="84" r="13.5" fill="#F6F5F0" stroke="#153E4D" stroke-width="1.8"/>
    ${
      lengthMm
        ? `<text x="110" y="111" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="8.5" fill="#4B525B">L ${fmtNum(lengthMm, 0)} mm</text>`
        : ''
    }
  </svg>`;
}

export function renderBreadcrumbs(items = []) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    ${items
      .map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast || !item.url) {
          return `<span aria-current="page">${escapeHtml(item.name)}</span>`;
        }
        return `<a href="${escapeHtml(item.url)}">${escapeHtml(item.name)}</a><span class="sep" aria-hidden="true">/</span>`;
      })
      .join('')}
  </nav>`;
}

/**
 * Shared Model Card for Landing, Catalog, Category Pages & Similar Models
 */
export function renderModelCard(model) {
  const trimsToShow = (model.matchingTrims && model.matchingTrims.length > 0
    ? model.matchingTrims
    : model.trims || []
  ).slice(0, 3);

  const primaryTrim =
    model.bestMatchingTrim ||
    (model.trims || []).find((t) => t.legalStatus?.status === 'legal') ||
    (model.trims || [])[0];

  const totalCount = model.totalTrimsCount || (model.trims || []).length || 1;
  const compliantCount = model.compliantTrimsCount ?? 0;
  const compliancePct = Math.round((compliantCount / totalCount) * 100);

  const radialMeta = {
    consumption: primaryTrim?.consumption ?? model.bestCompliantConsumption ?? null,
    unit: primaryTrim?.consumptionUnit || 'l/100km',
    minPrice: model.minPriceEur,
    maxPrice: model.maxPriceEur,
    price: primaryTrim?.avgPriceEur ?? model.avgPriceEur,
    ratio: primaryTrim?.powerToWeight ?? model.minRatio,
  };

  const statusPill =
    compliantCount > 0
      ? `<span class="badge badge-legal">${compliantCount}/${totalCount} legale</span>`
      : `<span class="badge badge-suspended">0 legale</span>`;

  const consumptionStr = primaryTrim
    ? `${fmtNum(primaryTrim.consumption, 1)} ${primaryTrim.consumptionUnit === 'kWh/100km' ? 'kWh' : 'l'}`
    : '—';

  return `<article class="model-card" data-model-slug="${escapeHtml(model.slug)}">
    <div class="model-card-top">
      <div>
        <div class="model-card-brand">${escapeHtml(model.brand)} · ${escapeHtml(model.countryCode)} · ${escapeHtml(model.bodyLabel)}</div>
        <h3 class="model-card-title"><a href="/masina/${escapeHtml(model.slug)}">${escapeHtml(model.fullName)}</a></h3>
        <div class="model-card-gen">${escapeHtml(model.generation)}</div>
      </div>
      ${statusPill}
    </div>

    <div class="model-card-visuals">
      <div class="model-card-silhouette" data-silhouette="${escapeHtml(model.bodyType)}" data-length="${escapeHtml(model.dimensions?.lengthMm || '')}" data-weight="${escapeHtml(primaryTrim?.weightKg || model.minWeightKg || '')}">
        ${renderSsrSilhouetteSvg(model.bodyLabel, model.dimensions?.lengthMm)}
      </div>
      <div class="model-card-radar">
        <div class="radial-chart-wrap radial-size-compact" data-radial-size="compact" data-radial-label="${escapeHtml(model.fullName)}" data-radial-scores="${safeJsonAttr(model.scores || {})}" data-radial-meta="${safeJsonAttr(radialMeta)}">
          ${renderSsrRadialSvg(model.scores, 'compact')}
        </div>
      </div>
    </div>

    <div class="model-card-specs">
      <div class="spec-cell">
        <span class="spec-cell-label">Raport min.</span>
        <span class="spec-cell-val">${fmtNum(primaryTrim?.powerToWeight ?? model.minRatio, 4)}</span>
      </div>
      <div class="spec-cell">
        <span class="spec-cell-label">Consum</span>
        <span class="spec-cell-val">${escapeHtml(consumptionStr)}</span>
      </div>
      <div class="spec-cell">
        <span class="spec-cell-label">Preț mediu</span>
        <span class="spec-cell-val">${fmtPrice(model.minPriceEur)}</span>
      </div>
    </div>

    <div class="model-card-trims">
      <div class="compliance-bar-wrap">
        <span>Conformitate</span>
        <div class="compliance-bar" aria-hidden="true"><div class="compliance-bar-fill" style="width:${compliancePct}%"></div></div>
        <span class="mono">${compliancePct}%</span>
      </div>
      ${trimsToShow
        .map(
          (t) => `<div class="mini-trim-row">
            <span class="mini-trim-name">${escapeHtml(t.name)}</span>
            <span class="mini-trim-ratio">${fmtNum(t.powerToWeight, 4)}</span>
            ${statusBadge(t.legalStatus, true)}
          </div>`
        )
        .join('')}
    </div>

    <div class="model-card-footer">
      <a href="/masina/${escapeHtml(model.slug)}" class="btn btn-primary btn-sm">Fișă &amp; motorizări</a>
      ${
        primaryTrim
          ? `<button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(primaryTrim.id)}" data-trim-label="${escapeHtml(`${model.fullName} ${primaryTrim.name}`)}">+ Compară</button>`
          : ''
      }
    </div>
  </article>`;
}

/**
 * Reusable Talon Calculator Widget (used in compact mode on / and full mode on /calculator)
 */
export function renderCalculatorWidget({ kw = 74, weight = 1152, mode = 'compact', calc = null }) {
  const ratio = calc?.ratio ?? +(kw / weight).toFixed(4);
  const hpPerTonne = calc?.hpPerTonne ?? +(ratio * 1359.62).toFixed(1);
  const status = calc?.classification?.status || (ratio <= 0.075 ? 'legal' : ratio <= 0.082 ? 'fine_only' : 'suspended');
  const needlePct = Math.max(0, Math.min(100, (ratio / 0.12) * 100));
  const maxLegalKw = Math.floor(weight * 0.075);
  const deltaKw = +(maxLegalKw - kw).toFixed(1);
  const deltaHp = Math.round(deltaKw * 1.35962);

  return `<div class="calculator-card" id="talon-calculator" data-mode="${escapeHtml(mode)}">
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
      <div>
        <h2 style="font-size:${mode === 'compact' ? '1.12rem' : '1.35rem'};">Calculator Talon (P.2 ÷ kg)</h2>
        <p style="font-size:0.82rem; color:var(--ink-muted); margin-top:2px;">Verificare instant conform Art. 25 alin. (5) OUG 195/2002</p>
      </div>
      <span class="badge badge-neutral">Limită: 0,075</span>
    </div>

    <div class="calc-inputs-grid">
      <div class="calc-field">
        <label for="calc-kw">Putere motor (kW) <span class="field-code">P.2</span></label>
        <input type="number" id="calc-kw" name="kw" min="10" max="500" step="1" value="${escapeHtml(kw)}" inputmode="decimal" autocomplete="off">
      </div>
      <div class="calc-field">
        <label for="calc-weight">Masă proprie (kg) <span class="field-code">CIV</span></label>
        <input type="number" id="calc-weight" name="weight" min="450" max="3500" step="1" value="${escapeHtml(weight)}" inputmode="numeric" autocomplete="off">
      </div>
      <div class="calc-field">
        <label for="calc-hp">Opțional: Cai Putere <span class="field-code">CP → kW</span></label>
        <input type="number" id="calc-hp" name="hp" min="15" max="700" step="1" placeholder="ex: 100 CP" inputmode="decimal" autocomplete="off">
      </div>
    </div>

    <div class="calc-hp-warning" id="calc-hp-warning" hidden>
      Atenție: Conversia CP × 0,7355 este orientativă. Poliția Rutieră aplică exclusiv valoarea oficială din rubrica <strong>P.2 (kW)</strong> a talonului/CIV.
    </div>

    <div class="gauge-wrap" id="calc-gauge">
      <div class="gauge-track-box">
        <div class="gauge-needle" id="calc-needle" style="left:${needlePct.toFixed(2)}%">
          <span class="gauge-needle-label" id="calc-needle-label">${fmtNum(ratio, 4)}</span>
        </div>
        <div class="gauge-track" aria-hidden="true">
          <div class="gauge-zone-legal" title="Legal: ≤ 0,0750 kW/kg"></div>
          <div class="gauge-zone-warn" title="Amendă fără suspendare: 0,0751 – 0,0820 kW/kg"></div>
          <div class="gauge-zone-danger" title="Interzis · Suspendare 90 zile: > 0,0820 kW/kg"></div>
        </div>
        <div class="gauge-ticks">
          <span class="gauge-tick tick-start">0,000</span>
          <span class="gauge-tick tick-75">0,075</span>
          <span class="gauge-tick tick-82">0,082</span>
          <span class="gauge-tick tick-end">0,120+</span>
        </div>
      </div>
    </div>

    <div class="calc-result-box status-${escapeHtml(status)}" id="calc-result" aria-live="polite">
      <div class="calc-result-top">
        <span class="calc-ratio-big">${fmtRatio(ratio)}</span>
        ${statusBadge(calc?.classification || { status })}
      </div>
      <div class="calc-result-details">
        <span>Echivalent: <strong class="mono">${fmtNum(hpPerTonne, 1)} CP/tonă</strong> · Putere maximă legală la ${fmtNum(weight, 0)} kg: <strong class="mono">${maxLegalKw} kW (${Math.round(maxLegalKw * 1.35962)} CP)</strong></span>
        <span>${
          status === 'legal'
            ? `Marjă disponibilă sub pragul legal: <strong class="mono">+${fmtNum(Math.max(0, deltaKw), 1)} kW (+${Math.max(0, deltaHp)} CP)</strong>.`
            : status === 'fine_only'
              ? `Depășește pragul cu <strong class="mono">${fmtNum(ratio - 0.075, 4)} kW/kg</strong> (zona 0,0751–0,0820: amendă 1.946,25 – 4.325 lei, fără suspendare).`
              : `Depășește pragul de suspendare (0,0820 kW/kg): amendă 1.946,25 – 4.325 lei + <strong>suspendare permis 90 zile</strong>.`
        }</span>
      </div>
    </div>

    ${
      mode === 'compact'
        ? `<div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; gap:10px; font-size:0.8rem;">
            <span style="color:var(--ink-muted);">Exemplu implicit: Dacia Sandero 1.0 ECO-G (74 kW / 1.152 kg)</span>
            <a href="/calculator" style="font-weight:700; white-space:nowrap;">Calculator extins →</a>
          </div>`
        : ''
    }
  </div>`;
}

/**
 * 1. LANDING PAGE (/)
 */
export function renderHomePage({ stats, topModels, brands, bodyTypes, fuelTypes, initialCalc }) {
  const presetCards = Object.values(PRESETS)
    .map(
      (p) => `<a href="/masini?preset=${escapeHtml(p.id)}" class="preset-card">
        <span class="preset-card-tag">Filtru rapid</span>
        <span class="preset-card-title">${escapeHtml(p.label)}</span>
        <span class="preset-card-desc">${escapeHtml(p.description)}</span>
      </a>`
    )
    .join('');

  const brandTiles = (brands || [])
    .map(
      (b) => `<a href="/marca/${escapeHtml(b.slug)}" class="brand-tile">
        <span class="brand-tile-name">${escapeHtml(b.name)}</span>
        <span class="brand-tile-meta">${escapeHtml(b.country)} · ${b.compliantTrimsCount} legale</span>
      </a>`
    )
    .join('');

  return `
  <section class="hero-section">
    <div class="container hero-grid">
      <div>
        <div class="hero-eyebrow">Legea nr. 241/2026 · MO nr. 1054 / 24 dec. 2026</div>
        <h1>Alege prima mașină legală sub <span class="mono">0,075 kW/kg</span></h1>
        <p class="hero-lead">
          Platformă tehnică dedicată șoferilor începători din România. Verifică instant raportul putere/masă din talon (rubrica <strong>P.2 ÷ masa proprie</strong>), compară ${stats.totalTrims} motorizări populare și estimează costul real anual (impozit 2026 + RCA B0 + combustibil).
        </p>

        <div class="hero-actions">
          <a href="/masini" class="btn btn-primary btn-lg">Explorează catalogul (${stats.totalModels} modele)</a>
          <a href="/lege" class="btn btn-secondary btn-lg">Legea 241/2026 explicată</a>
        </div>

        <div class="hero-metrics">
          <div class="hero-metric">
            <span class="hero-metric-val">${stats.compliantTrimsCount}</span>
            <span class="hero-metric-label">Motorizări legale ≤ 0,075</span>
          </div>
          <div class="hero-metric">
            <span class="hero-metric-val">${stats.totalModels}</span>
            <span class="hero-metric-label">Modele populare în RO</span>
          </div>
          <div class="hero-metric">
            <span class="hero-metric-val">1 ian. 2028</span>
            <span class="hero-metric-label">Aplicare permise noi cat. B</span>
          </div>
        </div>
      </div>

      <div>
        ${renderCalculatorWidget({ kw: 74, weight: 1152, mode: 'compact', calc: initialCalc })}
      </div>
    </div>
  </section>

  <div class="law-strip">
    <div class="container law-strip-inner">
      <div class="law-strip-items">
        <span class="law-strip-item">Prag legal: <strong>≤ 0,075 kW/kg</strong> (~102 CP/tonă)</span>
        <span class="law-strip-item">Durată: <strong>Primii 2 ani</strong> de permis</span>
        <span class="law-strip-item">Marjă amendă: <strong>0,0751–0,0820</strong> (fără suspendare)</span>
        <span class="law-strip-item">Suspendare 90 zile: <strong>&gt; 0,0820 kW/kg</strong></span>
      </div>
      <a href="/lege">Citește textul legii și excepțiile →</a>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <div class="section-kicker">Selecții pre-filtrate</div>
          <h2>Caută rapid după buget, consum sau dimensiuni</h2>
        </div>
        <a href="/masini" class="btn btn-secondary btn-sm">Toate filtrele (12+ criterii) →</a>
      </div>
      <div class="preset-grid">
        ${presetCards}
      </div>
    </div>
  </section>

  <section class="section" style="padding-top: 8px;">
    <div class="container">
      <div class="section-header">
        <div>
          <div class="section-kicker">Top Recomandări Prag75</div>
          <h2>Cele mai echilibrate modele legale pentru începători</h2>
          <p class="section-subtitle">Fiecare profil combină 5 criterii: popularitate pe piața din România, fiabilitate mecanică, economie de consum, accesibilitate preț și marjă de siguranță față de pragul legal.</p>
        </div>
        <a href="/masini?legal=legal&sort=recommended" class="btn btn-primary btn-sm">Vezi toate ${stats.compliantModelsCount} modelele legale</a>
      </div>
      <div class="models-grid">
        ${topModels.map((m) => renderModelCard(m)).join('')}
      </div>
    </div>
  </section>

  <section class="section" style="padding-top: 8px;">
    <div class="container">
      <div class="section-header">
        <div>
          <div class="section-kicker">Navigare pe categorii</div>
          <h2>Explorează după marcă, caroserie sau combustibil</h2>
        </div>
      </div>

      <div class="preset-bar" style="margin-bottom: 18px;">
        ${(bodyTypes || [])
          .map(
            (b) => `<a href="/caroserie/${escapeHtml(b.slug || b.id)}" class="preset-chip">${escapeHtml(b.label || b.name)}</a>`
          )
          .join('')}
        ${(fuelTypes || [])
          .map(
            (f) => `<a href="/combustibil/${escapeHtml(f.slug || f.id)}" class="filter-chip">${escapeHtml(f.label || f.name)}</a>`
          )
          .join('')}
      </div>

      <div class="brand-grid">
        ${brandTiles}
      </div>
    </div>
  </section>`;
}

/**
 * 2. CATALOG & CATEGORY PAGES (/masini, /marca/:slug, /caroserie/:slug, /combustibil/:slug)
 */
export function renderCatalogPage({
  result,
  meta,
  pageTitle = 'Catalog Mașini Începători ≤ 0,075 kW/kg',
  pageSubtitle = 'Filtrează după raport kW/kg, preț, cilindree, dimensiuni, combustibil, transmisie și normă Euro. Rezultatele se actualizează instant.',
  breadcrumbs = [
    { name: 'Acasă', url: '/' },
    { name: 'Catalog Mașini', url: '/masini' },
  ],
  basePath = '/masini',
  categoryIntro = null,
  lockedFilters = {},
}) {
  const f = result.activeFilters;
  const facets = result.facets || {};

  const isChecked = (arr, val) => (arr || []).includes(val) ? ' checked' : '';

  const sortOptionsHtml = SORT_OPTIONS.map(
    (opt) =>
      `<option value="${escapeHtml(opt.value)}"${f.sort === opt.value ? ' selected' : ''}>${escapeHtml(opt.label)}</option>`
  ).join('');

  const presetChips = Object.values(PRESETS)
    .map(
      (p) =>
        `<button type="button" class="preset-chip${f.preset === p.id ? ' is-active' : ''}" data-preset="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>`
    )
    .join('');

  return `
  <section class="section-sm">
    <div class="container">
      ${renderBreadcrumbs(breadcrumbs)}

      <div class="section-header" style="margin-bottom: 16px;">
        <div>
          <h1>${escapeHtml(pageTitle)}</h1>
          <p class="section-subtitle">${escapeHtml(pageSubtitle)}</p>
        </div>
        <a href="/comparatie" class="btn btn-secondary btn-sm">Comparator față în față</a>
      </div>

      ${categoryIntro ? `<div class="card card-pad" style="margin-bottom: 18px;">${categoryIntro}</div>` : ''}

      <div class="preset-bar">
        <button type="button" class="btn btn-secondary btn-sm mobile-filter-trigger" id="mobile-filter-btn">Filtre tehnice</button>
        ${presetChips}
      </div>

      <div class="active-filters-bar" id="active-filters-bar" aria-live="polite"></div>

      <div class="catalog-layout">
        <aside class="filter-sidebar" id="filter-sidebar" aria-label="Filtre catalog auto">
          <form id="filter-form" method="GET" action="${escapeHtml(basePath)}" data-base-path="${escapeHtml(basePath)}" data-locked-filters="${safeJsonAttr(lockedFilters)}">
            <div class="filter-sidebar-header">
              <span class="filter-sidebar-title">Filtre tehnice</span>
              <div style="display:flex; gap:6px; align-items:center;">
                <button type="button" class="btn btn-ghost btn-sm" id="reset-filters-btn">Resetează</button>
                <button type="button" class="btn btn-secondary btn-sm filter-close-btn" id="filter-close-btn">Închide</button>
              </div>
            </div>

            <div class="filter-group">
              <div class="filter-label">Conformitate Legea 241/2026</div>
              <div class="segmented-control">
                <label><input type="radio" name="legal" value="legal"${f.legal === 'legal' ? ' checked' : ''}> Doar legale</label>
                <label><input type="radio" name="legal" value="all"${f.legal === 'all' ? ' checked' : ''}> Toate</label>
                <label><input type="radio" name="legal" value="fine_only"${f.legal === 'fine_only' ? ' checked' : ''}> Zonă amendă</label>
                <label><input type="radio" name="legal" value="suspended"${f.legal === 'suspended' ? ' checked' : ''}> Interzise</label>
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-label" for="filter-q">Căutare model sau motor</label>
              <input type="search" id="filter-q" name="q" value="${escapeHtml(f.q)}" placeholder="ex: Sandero, 1.6 TDI, Hybrid...">
            </div>

            <details class="filter-group" open>
              <summary>Preț mediu (€)</summary>
              <div class="range-pair">
                <input type="number" name="minPrice" min="0" max="60000" step="500" placeholder="Min €" value="${f.minPrice ?? ''}">
                <input type="number" name="maxPrice" min="0" max="60000" step="500" placeholder="Max €" value="${f.maxPrice ?? ''}">
              </div>
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"minPrice":"","maxPrice":"10000"}'>≤ 10.000 €</button>
                <button type="button" class="mini-pill" data-quick-set='{"minPrice":"","maxPrice":"14000"}'>≤ 14.000 €</button>
                <button type="button" class="mini-pill" data-quick-set='{"minPrice":"","maxPrice":"20000"}'>≤ 20.000 €</button>
              </div>
            </details>

            <details class="filter-group" open>
              <summary>Combustibil</summary>
              <div class="check-list">
                ${(meta.fuelTypes || [])
                  .map((ft) => {
                    const slug = ft.slug || ft.id;
                    const count = facets.fuel?.[slug] ?? '';
                    return `<label class="check-item">
                      <input type="checkbox" name="fuel" value="${escapeHtml(slug)}"${isChecked(f.fuel, slug)}>
                      <span>${escapeHtml(ft.label || ft.name)}</span>
                      ${count !== '' ? `<span class="check-count">${count}</span>` : ''}
                    </label>`;
                  })
                  .join('')}
              </div>
            </details>

            <details class="filter-group" open>
              <summary>Tip caroserie</summary>
              <div class="check-list">
                ${(meta.bodyTypes || [])
                  .map((bt) => {
                    const slug = bt.slug || bt.id;
                    const count = facets.body?.[slug] ?? '';
                    return `<label class="check-item">
                      <input type="checkbox" name="body" value="${escapeHtml(slug)}"${isChecked(f.body, slug)}>
                      <span>${escapeHtml(bt.label || bt.name)}</span>
                      ${count !== '' ? `<span class="check-count">${count}</span>` : ''}
                    </label>`;
                  })
                  .join('')}
              </div>
            </details>

            <details class="filter-group" open>
              <summary>Raport putere/masă (kW/kg)</summary>
              <div class="range-pair">
                <input type="number" name="minRatio" min="0.02" max="0.20" step="0.001" placeholder="Min (0.04)" value="${f.minRatio ?? ''}">
                <input type="number" name="maxRatio" min="0.02" max="0.20" step="0.001" placeholder="Max (0.075)" value="${f.maxRatio ?? ''}">
              </div>
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"minRatio":"","maxRatio":"0.060"}'>≤ 0,060</button>
                <button type="button" class="mini-pill" data-quick-set='{"minRatio":"0.065","maxRatio":"0.075"}'>0,065–0,075</button>
                <button type="button" class="mini-pill" data-quick-set='{"minRatio":"","maxRatio":"0.075"}'>≤ 0,075</button>
              </div>
            </details>

            <details class="filter-group">
              <summary>Putere motor P.2 (kW)</summary>
              <div class="range-pair">
                <input type="number" name="minPowerKw" min="20" max="250" step="1" placeholder="Min kW" value="${f.minPowerKw ?? ''}">
                <input type="number" name="maxPowerKw" min="20" max="250" step="1" placeholder="Max kW" value="${f.maxPowerKw ?? ''}">
              </div>
              <span class="field-hint" id="power-cp-hint">Ex: 74 kW ≈ 100 CP · 85 kW ≈ 115 CP · 110 kW ≈ 150 CP</span>
            </details>

            <details class="filter-group">
              <summary>Cilindree (cm³ · prag impozit)</summary>
              <div class="range-pair">
                <input type="number" name="minCc" min="0" max="3500" step="50" placeholder="Min cm³" value="${f.minCc ?? ''}">
                <input type="number" name="maxCc" min="0" max="3500" step="50" placeholder="Max cm³" value="${f.maxCc ?? ''}">
              </div>
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"minCc":"","maxCc":"1200"}'>≤ 1.200</button>
                <button type="button" class="mini-pill" data-quick-set='{"minCc":"","maxCc":"1600"}'>≤ 1.600</button>
                <button type="button" class="mini-pill" data-quick-set='{"minCc":"","maxCc":"2000"}'>≤ 2.000</button>
              </div>
            </details>

            <details class="filter-group">
              <summary>Masă proprie (kg)</summary>
              <div class="range-pair">
                <input type="number" name="minWeight" min="800" max="2200" step="25" placeholder="Min kg" value="${f.minWeight ?? ''}">
                <input type="number" name="maxWeight" min="800" max="2200" step="25" placeholder="Max kg" value="${f.maxWeight ?? ''}">
              </div>
            </details>

            <details class="filter-group">
              <summary>Dimensiuni exterioare (mm)</summary>
              <div class="range-pair" style="margin-bottom:6px;">
                <input type="number" name="minLength" min="3000" max="5200" step="50" placeholder="Min L mm" value="${f.minLength ?? ''}">
                <input type="number" name="maxLength" min="3000" max="5200" step="50" placeholder="Max L mm" value="${f.maxLength ?? ''}">
              </div>
              <div class="range-pair">
                <input type="number" name="maxWidth" min="1500" max="2100" step="20" placeholder="Max lățime" value="${f.maxWidth ?? ''}">
                <input type="number" name="maxHeight" min="1300" max="1900" step="20" placeholder="Max înălțime" value="${f.maxHeight ?? ''}">
              </div>
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"maxLength":"4000"}'>≤ 4,0 m</button>
                <button type="button" class="mini-pill" data-quick-set='{"maxLength":"4300"}'>≤ 4,3 m</button>
              </div>
            </details>

            <details class="filter-group">
              <summary>Transmisie &amp; Normă Euro</summary>
              <div class="check-list" style="margin-bottom:10px;">
                <label class="check-item"><input type="checkbox" name="transmission" value="manuala"${isChecked(f.transmission, 'manuala')}><span>Manuală</span></label>
                <label class="check-item"><input type="checkbox" name="transmission" value="automata"${isChecked(f.transmission, 'automata')}><span>Automată / CVT / DSG</span></label>
              </div>
              <div class="check-list">
                ${['Euro 6', 'Euro 5', 'Euro 4', 'Electric']
                  .map(
                    (euro) => `<label class="check-item">
                      <input type="checkbox" name="euro" value="${escapeHtml(euro)}"${isChecked(f.euro, euro)}>
                      <span>${escapeHtml(euro)}</span>
                    </label>`
                  )
                  .join('')}
              </div>
            </details>

            <details class="filter-group">
              <summary>Marcă auto</summary>
              <input type="search" id="brand-filter-search" placeholder="Caută marcă..." style="margin-bottom:8px;">
              <div class="check-list check-list-scroll" id="brand-filter-list">
                ${(meta.brands || [])
                  .map(
                    (b) => `<label class="check-item" data-brand-name="${escapeHtml(b.name.toLowerCase())}">
                      <input type="checkbox" name="brands" value="${escapeHtml(b.slug)}"${isChecked(f.brands, b.slug)}>
                      <span>${escapeHtml(b.name)}</span>
                      <span class="check-count">${b.countryCode}</span>
                    </label>`
                  )
                  .join('')}
              </div>
            </details>

            <details class="filter-group">
              <summary>Țara mărcii</summary>
              <div class="check-list check-list-scroll">
                ${(meta.countries || [])
                  .map(
                    (c) => `<label class="check-item">
                      <input type="checkbox" name="countries" value="${escapeHtml(c.code)}"${isChecked(f.countries, c.code)}>
                      <span>${escapeHtml(c.name)}</span>
                      <span class="check-count">${escapeHtml(c.code)}</span>
                    </label>`
                  )
                  .join('')}
              </div>
            </details>

            <noscript>
              <button type="submit" class="btn btn-primary" style="width:100%; margin-top:12px;">Aplică filtrele</button>
            </noscript>
          </form>
        </aside>

        <div class="catalog-main">
          <div class="sort-bar">
            <div class="results-summary" id="results-summary">
              <strong>${result.totalModels}</strong> modele · <strong>${result.totalMatchingTrims}</strong> motorizări corespund filtrelor
            </div>
            <div class="sort-controls">
              <label for="catalog-sort">Sortare:</label>
              <select id="catalog-sort" name="sort" form="filter-form">
                ${sortOptionsHtml}
              </select>
            </div>
          </div>

          <div class="models-grid" id="models-grid">
            ${
              result.models.length > 0
                ? result.models.map((m) => renderModelCard(m)).join('')
                : `<div class="empty-state">
                    <h3>Niciun model nu corespunde combinației curente de filtre</h3>
                    <p>Încearcă să mărești bugetul maxim, să elimini o restricție de dimensiune sau să incluzi toate statusurile legale pentru a vedea variantele disponibile.</p>
                    <a href="${escapeHtml(basePath)}" class="btn btn-primary">Resetează filtrele</a>
                  </div>`
            }
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

/**
 * 3. MODEL DETAIL PAGE (/masina/:slug)
 */
export function renderModelDetailPage({ model, sortedTrims, selectedTrim, tco, similarModels }) {
  const dims = model.dimensions || {};
  const radialMeta = {
    consumption: selectedTrim?.consumption ?? model.bestCompliantConsumption,
    unit: selectedTrim?.consumptionUnit || 'l/100km',
    price: selectedTrim?.avgPriceEur ?? model.avgPriceEur,
    ratio: selectedTrim?.powerToWeight ?? model.minRatio,
  };

  const trimsRows = sortedTrims
    .map((trim) => {
      const isSelected = trim.id === selectedTrim.id;
      const st = trim.legalStatus?.status || 'legal';
      const powerExtra = trim.peakKw ? ` <span class="trim-name-sub">vârf ${trim.peakKw} kW · P.2 continuu</span>` : '';
      const ccLabel = trim.displacementCc > 0 ? `${fmtNum(trim.displacementCc, 0)} cm³` : 'Electric';

      return `<tr class="trim-row${isSelected ? ' is-active' : ''}" data-trim-id="${escapeHtml(trim.id)}" data-status="${escapeHtml(st)}">
        <td>
          <span class="trim-name-main">${escapeHtml(trim.name)}</span>
          <span class="trim-name-sub">${escapeHtml(trim.fuelLabel)} · ${ccLabel} · ${escapeHtml(trim.transmission)} · ${escapeHtml(trim.euroNorm)}${trim.years ? ` · ${escapeHtml(trim.years)}` : ''}</span>
          ${trim.notes ? `<span class="trim-name-sub" style="color:var(--ink-secondary);">${escapeHtml(trim.notes)}</span>` : ''}
        </td>
        <td class="mono"><strong>${trim.powerKw} kW</strong><br><span class="trim-name-sub">${trim.powerHp} CP</span>${powerExtra}</td>
        <td class="mono">${fmtNum(trim.weightKg, 0)} kg</td>
        <td>
          <div class="mono" style="font-weight:700; margin-bottom:4px;">${fmtNum(trim.powerToWeight, 4)}</div>
          ${statusBadge(trim.legalStatus, true)}
        </td>
        <td class="mono">${fmtNum(trim.consumption, 1)} ${escapeHtml(trim.consumptionUnit || 'l/100km')}</td>
        <td class="mono">${fmtPrice(trim.avgPriceEur)}</td>
        <td>
          <div class="score-bar-inline">
            <span class="mono" style="font-weight:700;">${trim.scores?.recommended ?? 0}</span>
            <span class="score-bar-track"><span class="score-bar-fill" style="width:${trim.scores?.recommended ?? 0}%"></span></span>
          </div>
          <span class="trim-name-sub">Fiabil: ${trim.scores?.reliability ?? 0} · Pop: ${trim.scores?.popularity ?? 0}</span>
        </td>
        <td>
          <button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(trim.id)}" data-trim-label="${escapeHtml(`${model.fullName} ${trim.name}`)}">+ Compară</button>
        </td>
      </tr>`;
    })
    .join('');

  return `
  <section class="section-sm">
    <div class="container">
      ${renderBreadcrumbs([
        { name: 'Acasă', url: '/' },
        { name: 'Catalog Mașini', url: '/masini' },
        { name: model.brand, url: `/marca/${model.brandSlug}` },
        { name: model.fullName },
      ])}

      <div class="detail-hero">
        <div class="detail-hero-grid">
          <div>
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:10px;">
              <a href="/marca/${escapeHtml(model.brandSlug)}" class="badge badge-neutral">${escapeHtml(model.brand)} · ${escapeHtml(model.country)}</a>
              <a href="/caroserie/${escapeHtml(model.bodyType)}" class="badge badge-neutral">${escapeHtml(model.bodyLabel)}</a>
              ${
                model.compliantTrimsCount > 0
                  ? `<span class="badge badge-legal">${model.compliantTrimsCount} din ${model.totalTrimsCount} motorizări legale ≤ 0,075</span>`
                  : `<span class="badge badge-suspended">Nicio motorizare sub 0,075 kW/kg</span>`
              }
            </div>

            <h1>${escapeHtml(model.fullName)}</h1>
            <p style="font-family:var(--font-mono); font-size:0.84rem; color:var(--ink-muted); margin-top:4px;">
              ${escapeHtml(model.generation)} · Preț mediu piață RO: ${fmtPrice(model.minPriceEur)} – ${fmtPrice(model.maxPriceEur)}
            </p>
            <p style="margin-top:12px;">${escapeHtml(model.summary)}</p>

            <div class="detail-blueprint-box">
              <div data-silhouette="${escapeHtml(model.bodyType)}" data-length="${escapeHtml(dims.lengthMm || '')}" data-height="${escapeHtml(dims.heightMm || '')}" data-weight="${escapeHtml(selectedTrim?.weightKg || model.minWeightKg || '')}">
                ${renderSsrSilhouetteSvg(model.bodyLabel, dims.lengthMm)}
              </div>
              <div class="detail-dims-grid">
                <div><span class="dim-item-label">Lungime</span><span class="dim-item-val">${fmtNum(dims.lengthMm, 0)} mm</span></div>
                <div><span class="dim-item-label">Lățime</span><span class="dim-item-val">${fmtNum(dims.widthMm, 0)} mm</span></div>
                <div><span class="dim-item-label">Înălțime</span><span class="dim-item-val">${fmtNum(dims.heightMm, 0)} mm</span></div>
                <div><span class="dim-item-label">Ampatament</span><span class="dim-item-val">${fmtNum(dims.wheelbaseMm, 0)} mm</span></div>
                <div><span class="dim-item-label">Portbagaj</span><span class="dim-item-val">${fmtNum(dims.trunkLiters, 0)} l</span></div>
              </div>
            </div>

            <div class="verdict-box">
              <strong>Verdict pentru șoferi începători:</strong> ${escapeHtml(model.beginnerVerdict)}
            </div>
          </div>

          <div class="detail-radar-panel">
            <div style="text-align:center; margin-bottom:8px;">
              <div class="section-kicker" style="margin-bottom:2px;">Profil multi-criteriu (0–100)</div>
              <strong id="detail-radar-caption" style="font-size:0.9rem;">${escapeHtml(selectedTrim.name)}</strong>
            </div>

            <div id="detail-radial-chart" class="radial-chart-wrap radial-size-large" data-radial-size="large" data-radial-show-scores="true" data-radial-label="${escapeHtml(selectedTrim.name)}" data-radial-scores="${safeJsonAttr(selectedTrim.scores || model.scores)}" data-radial-meta="${safeJsonAttr(radialMeta)}">
              ${renderSsrRadialSvg(selectedTrim.scores || model.scores, 'large')}
            </div>

            <div class="radar-legend" id="detail-radar-legend">
              <span class="radar-legend-item"><span class="radar-legend-swatch" style="background:#153E4D;"></span> Motorizare selectată</span>
              <span class="radar-legend-item"><span class="radar-legend-swatch" style="background:#C25934;"></span> Media modelului</span>
            </div>
            <p style="font-size:0.75rem; color:var(--ink-muted); margin-top:8px; text-align:center;">
              Selectează orice motorizare din tabelul de mai jos pentru a actualiza diagrama și estimatorul de cost anual.
            </p>
          </div>
        </div>

        <div class="pros-cons-grid">
          <div class="pros-box">
            <h3>Avantaje pentru începători</h3>
            <ul>${(model.pros || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          </div>
          <div class="cons-box">
            <h3>Aspecte de verificat</h3>
            <ul>${(model.cons || []).map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>

      <section class="trims-section" aria-labelledby="trims-heading">
        <div class="trims-toolbar">
          <div>
            <h2 id="trims-heading" style="font-size:1.3rem;">Motorizări ${escapeHtml(model.fullName)} &amp; raport kW/kg</h2>
            <p style="font-size:0.84rem; color:var(--ink-muted); margin-top:2px;">Apasă pe un rând pentru a inspecta profilul radar și costurile anuale specifice.</p>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
            <div class="trims-filter-pills" role="group" aria-label="Filtrare motorizări">
              <button type="button" class="filter-chip is-active" data-trims-filter="all">Toate (${model.totalTrimsCount})</button>
              <button type="button" class="filter-chip" data-trims-filter="legal">Doar legale ≤ 0,075 (${model.compliantTrimsCount})</button>
            </div>
            <div class="sort-controls">
              <label for="trims-sort">Ordonează:</label>
              <select id="trims-sort">
                <option value="recommended">Recomandate</option>
                <option value="popular">Populare</option>
                <option value="reliable">Fiabile</option>
                <option value="consumption">Consum mic</option>
                <option value="price_asc">Preț crescător</option>
                <option value="ratio_asc">Raport kW/kg (sigur)</option>
                <option value="ratio_desc">Raport kW/kg (dinamic)</option>
              </select>
            </div>
          </div>
        </div>

        <div class="table-scroll">
          <table class="spec-table" id="trims-table">
            <thead>
              <tr>
                <th>Motorizare</th>
                <th>Putere P.2</th>
                <th>Masă proprie</th>
                <th>Raport kW/kg</th>
                <th>Consum mixt</th>
                <th>Preț mediu</th>
                <th>Scor începători</th>
                <th>Comparație</th>
              </tr>
            </thead>
            <tbody id="trims-list">
              ${trimsRows}
            </tbody>
          </table>
        </div>
      </section>

      <section class="tco-panel" id="tco-calculator" aria-labelledby="tco-heading">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:10px; margin-bottom:16px;">
          <div>
            <div class="section-kicker">Cost de deținere în România (estimare anuală)</div>
            <h2 id="tco-heading" style="font-size:1.28rem;">Impozit 2026 + RCA începător B0 + Combustibil</h2>
          </div>
          <span class="badge badge-neutral" id="tco-trim-name">${escapeHtml(selectedTrim.name)}</span>
        </div>

        <div class="tco-grid">
          <div class="tco-controls">
            <div class="slider-field">
              <label for="tco-km"><span>Rulaj estimat anual</span><span class="mono" id="tco-km-val">10.000 km/an</span></label>
              <input type="range" id="tco-km" min="4000" max="30000" step="1000" value="10000">
            </div>

            <div class="slider-field">
              <label for="tco-surcharge"><span>Cotă adițională impozit local (primărie)</span><span class="mono" id="tco-surcharge-val">0%</span></label>
              <input type="range" id="tco-surcharge" min="0" max="50" step="5" value="0">
            </div>

            <div>
              <label class="filter-label" for="tco-city">Zonă tarifară RCA (șofer &lt; 30 ani, clasa B0)</label>
              <select id="tco-city" class="select">
                <option value="mic">Oraș mic / rural (tarif redus)</option>
                <option value="mediu" selected>Oraș mare / reședință de județ (mediu)</option>
                <option value="bucuresti_ilfov">București / Ilfov (tarif ridicat)</option>
              </select>
            </div>
          </div>

          <div class="tco-breakdown">
            <div class="tco-line">
              <div>
                <strong>Impozit auto 2026/2027</strong>
                <div class="trim-name-sub" id="tco-impozit-note">${escapeHtml(tco.impozitDetail?.note || '')}</div>
              </div>
              <span class="mono" style="font-weight:700;" id="tco-impozit">${fmtLei(tco.impozitLei)}</span>
            </div>

            <div class="tco-line">
              <div>
                <strong>RCA orientativ (B0, &lt; 30 ani)</strong>
                <div class="trim-name-sub">Interval estimat pe 12 luni</div>
              </div>
              <span class="mono" style="font-weight:700;" id="tco-rca">${fmtLei(tco.rcaMinLei)} – ${fmtLei(tco.rcaMaxLei)}</span>
            </div>

            <div class="tco-line">
              <div>
                <strong>Combustibil / Energie</strong>
                <div class="trim-name-sub" id="tco-fuel-note">${fmtNum(selectedTrim.consumption, 1)} ${escapeHtml(selectedTrim.consumptionUnit)} × ${fmtNum(tco.fuelUnitPrice, 2)} ${escapeHtml(tco.fuelPriceLabel)}</div>
              </div>
              <span class="mono" style="font-weight:700;" id="tco-fuel">${fmtLei(tco.fuelCostLei)}</span>
            </div>

            <div class="tco-total">
              <div>
                <strong>Total anual estimat</strong>
                <div class="trim-name-sub" id="tco-monthly">~ ${fmtLei(tco.monthlyMidLei)} / lună</div>
              </div>
              <span class="tco-total-val" id="tco-total">${fmtLei(tco.totalMidLei)}</span>
            </div>

            <p style="font-size:0.74rem; color:var(--ink-muted); margin-top:10px;" id="tco-disclaimer">${escapeHtml(tco.rcaDisclaimer)}</p>
          </div>
        </div>
      </section>

      ${
        similarModels.length > 0
          ? `<section class="section-sm" style="padding-bottom:0;">
              <div class="section-header">
                <div>
                  <div class="section-kicker">Alternative verificate</div>
                  <h2>Modele legale similare cu ${escapeHtml(model.fullName)}</h2>
                </div>
                <a href="/masini?body=${escapeHtml(model.bodyType)}&legal=legal" class="btn btn-secondary btn-sm">Mai multe ${escapeHtml(model.bodyLabel)} →</a>
              </div>
              <div class="models-grid">
                ${similarModels.map((m) => renderModelCard(m)).join('')}
              </div>
            </section>`
          : ''
      }
    </div>
  </section>`;
}

/**
 * 4. DEDICATED CALCULATOR PAGE (/calculator)
 */
export function renderCalculatorPage({ initialCalc, similarTrims }) {
  const weights = [900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800];

  return `
  <section class="section-sm">
    <div class="container">
      ${renderBreadcrumbs([
        { name: 'Acasă', url: '/' },
        { name: 'Calculator Talon 0,075 kW/kg' },
      ])}

      <div class="section-header" style="margin-bottom:20px;">
        <div>
          <div class="section-kicker">Verificare oficială CIV &amp; Talon</div>
          <h1>Calculator raport putere/masă (Legea nr. 241/2026)</h1>
          <p class="section-subtitle">
            Introdu puterea nominală din rubrica <strong>P.2 (kW)</strong> și masa proprie din <strong>CIV (kg)</strong>. Primești instant verdictul legal, marja în kW/CP, sancțiunea aplicabilă și mașini conforme din aceeași clasă.
          </p>
        </div>
      </div>

      ${renderCalculatorWidget({ kw: initialCalc.powerKw, weight: initialCalc.weightKg, mode: 'full', calc: initialCalc })}

      <section class="section-sm">
        <div class="card card-pad">
          <h2 style="font-size:1.22rem; margin-bottom:6px;">Tabel rapid: Greutate mașină → Putere maximă legală</h2>
          <p style="font-size:0.86rem; color:var(--ink-secondary); margin-bottom:16px;">
            România nu are un plafon absolut de cai putere ca Italia — cu cât mașina este mai grea, cu atât puterea maximă permisă în rubrica P.2 crește proporțional.
          </p>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>Masă proprie (CIV)</th>
                  <th>Putere max. legală (≤ 0,075)</th>
                  <th>Echivalent CP legal</th>
                  <th>Prag maxim amendă fără suspendare (≤ 0,082)</th>
                  <th>Suspendare 90 zile</th>
                </tr>
              </thead>
              <tbody>
                ${weights
                  .map((w) => {
                    const maxKwLegal = Math.floor(w * 0.075);
                    const maxHpLegal = Math.floor(w * 0.075 * 1.35962);
                    const maxKwFine = Math.floor(w * 0.082);
                    const maxHpFine = Math.floor(w * 0.082 * 1.35962);
                    return `<tr>
                      <td class="mono"><strong>${fmtNum(w, 0)} kg</strong></td>
                      <td class="mono" style="color:var(--legal-fg); font-weight:700;">≤ ${maxKwLegal} kW</td>
                      <td class="mono">~ ${maxHpLegal} CP</td>
                      <td class="mono" style="color:var(--warn-fg);">${maxKwLegal + 1} – ${maxKwFine} kW (~${maxHpFine} CP)</td>
                      <td class="mono" style="color:var(--danger-fg);">&gt; ${maxKwFine} kW</td>
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="section-sm" style="padding-top:4px;">
        <div class="section-header">
          <div>
            <div class="section-kicker">Alternative conforme apropiate</div>
            <h2>Motorizări legale cu raport și masă similare</h2>
          </div>
          <a href="/masini?legal=legal" class="btn btn-secondary btn-sm">Vezi întreg catalogul →</a>
        </div>
        <div class="models-grid" id="calc-similar-cars">
          ${similarTrims
            .map(
              (t) => `<article class="card card-pad" style="display:flex; flex-direction:column; gap:10px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                  <div>
                    <div class="model-card-brand">${escapeHtml(t.brand)} · ${escapeHtml(t.bodyLabel)}</div>
                    <h3 style="font-size:1rem; margin-top:2px;"><a href="/masina/${escapeHtml(t.modelSlug)}">${escapeHtml(t.fullName)}</a></h3>
                    <div style="font-size:0.84rem; font-weight:600; color:var(--brand-primary);">${escapeHtml(t.name)}</div>
                  </div>
                  ${statusBadge(t.legalStatus, true)}
                </div>
                <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; font-size:0.8rem; background:var(--bg-canvas); padding:9px; border-radius:var(--radius-sm);">
                  <div><span class="dim-item-label">Raport</span><strong class="mono">${fmtNum(t.powerToWeight, 4)}</strong></div>
                  <div><span class="dim-item-label">P.2 / Masă</span><strong class="mono">${t.powerKw} kW / ${t.weightKg} kg</strong></div>
                  <div><span class="dim-item-label">Preț mediu</span><strong class="mono">${fmtPrice(t.avgPriceEur)}</strong></div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
                  <a href="/masina/${escapeHtml(t.modelSlug)}" class="btn btn-secondary btn-sm">Detalii model</a>
                  <button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(t.id)}" data-trim-label="${escapeHtml(`${t.fullName} ${t.name}`)}">+ Compară</button>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </section>
    </div>
  </section>`;
}

/**
 * 5. SIDE-BY-SIDE COMPARATOR PAGE (/comparatie)
 */
export function renderComparePage({ initialItems }) {
  const seriesColors = ['#153E4D', '#C25934', '#0D6B4B'];
  const seriesPayload = initialItems.map((item, idx) => ({
    label: `${item.trim.fullName} ${item.trim.name}`,
    scores: item.trim.scores,
    meta: {
      consumption: item.trim.consumption,
      unit: item.trim.consumptionUnit,
      price: item.trim.avgPriceEur,
      ratio: item.trim.powerToWeight,
    },
    stroke: seriesColors[idx],
  }));

  const slotsHtml = [0, 1, 2]
    .map((idx) => {
      const item = initialItems[idx];
      return `<div class="compare-slot-card" data-series="${idx}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span class="mono" style="font-size:0.72rem; font-weight:700; color:${seriesColors[idx]};">MAȘINA ${idx + 1}</span>
          ${item ? statusBadge(item.trim.legalStatus, true) : '<span class="badge badge-neutral">Gol</span>'}
        </div>
        <div style="margin-top:6px;">
          ${
            item
              ? `<strong style="display:block; font-size:0.96rem;">${escapeHtml(item.trim.fullName)}</strong>
                 <span style="font-size:0.82rem; color:var(--ink-secondary);">${escapeHtml(item.trim.name)}</span>`
              : `<span style="color:var(--ink-muted); font-size:0.85rem;">Selectează o motorizare</span>`
          }
        </div>
        <div class="compare-picker-wrap">
          <input type="search" class="input compare-slot-search" data-slot="${idx}" placeholder="Caută și schimbă motorizarea..." autocomplete="off">
        </div>
      </div>`;
    })
    .join('');

  return `
  <section class="section-sm">
    <div class="container">
      ${renderBreadcrumbs([
        { name: 'Acasă', url: '/' },
        { name: 'Comparație Motorizări' },
      ])}

      <div class="section-header" style="margin-bottom:20px;">
        <div>
          <div class="section-kicker">Analiză comparativă față în față</div>
          <h1>Compară până la 3 motorizări pentru începători</h1>
          <p class="section-subtitle">Suprapune diagramele radiale, verifică marja legală față de 0,075 kW/kg și compară costul anual real (impozit 2026 + RCA B0 + combustibil).</p>
        </div>
      </div>

      <div id="compare-app">
        <div class="compare-slots-grid" id="compare-slots">
          ${slotsHtml}
        </div>

        <div class="compare-visual-grid">
          <div style="display:flex; flex-direction:column; align-items:center;">
            <div id="compare-radar" class="radial-chart-wrap radial-size-large" data-radial-size="large" data-radial-show-scores="false" data-radial-series="${safeJsonAttr(seriesPayload)}">
              ${renderSsrRadialSvg(initialItems[0]?.trim?.scores || {}, 'large')}
            </div>
            <div class="radar-legend" id="compare-radar-legend">
              ${initialItems
                .map(
                  (it, idx) =>
                    `<span class="radar-legend-item"><span class="radar-legend-swatch" style="background:${seriesColors[idx]};"></span>${escapeHtml(it.trim.fullName)} (${escapeHtml(it.trim.name)})</span>`
                )
                .join('')}
            </div>
          </div>

          <div id="compare-highlights">
            <h2 style="font-size:1.15rem; margin-bottom:12px;">Rezumat câștigători pe criterii</h2>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
              ${initialItems
                .map(
                  (it, idx) => `<div style="padding:12px; border-radius:var(--radius-sm); background:var(--bg-canvas); border:1px solid var(--border-hairline); border-left:3px solid ${seriesColors[idx]};">
                    <div style="font-weight:700; font-size:0.88rem;">${escapeHtml(it.trim.fullName)}</div>
                    <div style="font-size:0.78rem; color:var(--ink-muted);">${escapeHtml(it.trim.name)}</div>
                    <div class="mono" style="margin-top:8px; font-size:0.84rem;">
                      <div>Raport: <strong>${fmtNum(it.trim.powerToWeight, 4)}</strong></div>
                      <div>Cost/an: <strong>${fmtLei(it.tco.totalMidLei)}</strong></div>
                      <div>Scor: <strong>${it.trim.scores?.recommended ?? 0}/100</strong></div>
                    </div>
                  </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="card card-pad" id="compare-table">
          <div class="table-scroll">
            <table class="spec-table compare-matrix">
              <thead>
                <tr>
                  <th>Specificație</th>
                  ${initialItems
                    .map(
                      (it) =>
                        `<th><a href="/masina/${escapeHtml(it.trim.modelSlug)}">${escapeHtml(it.trim.fullName)}</a><br><span style="font-weight:500; text-transform:none;">${escapeHtml(it.trim.name)}</span></th>`
                    )
                    .join('')}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Verdict Legea 241/2026</strong></td>
                  ${initialItems.map((it) => `<td>${statusBadge(it.trim.legalStatus, false)}</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Raport putere / masă</strong></td>
                  ${initialItems.map((it) => `<td class="mono"><strong>${fmtRatio(it.trim.powerToWeight)}</strong></td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Putere P.2 (kW / CP)</strong></td>
                  ${initialItems.map((it) => `<td class="mono">${it.trim.powerKw} kW (${it.trim.powerHp} CP)</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Masă proprie (CIV)</strong></td>
                  ${initialItems.map((it) => `<td class="mono">${fmtNum(it.trim.weightKg, 0)} kg</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Combustibil &amp; Cilindree</strong></td>
                  ${initialItems
                    .map(
                      (it) =>
                        `<td>${escapeHtml(it.trim.fuelLabel)} · <span class="mono">${it.trim.displacementCc > 0 ? `${fmtNum(it.trim.displacementCc, 0)} cm³` : 'EV'}</span></td>`
                    )
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Consum mixt real</strong></td>
                  ${initialItems
                    .map((it) => `<td class="mono">${fmtNum(it.trim.consumption, 1)} ${escapeHtml(it.trim.consumptionUnit)}</td>`)
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Preț mediu piață RO</strong></td>
                  ${initialItems.map((it) => `<td class="mono">${fmtPrice(it.trim.avgPriceEur)}</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Impozit 2026/2027</strong></td>
                  ${initialItems.map((it) => `<td class="mono">${fmtLei(it.tco.impozitLei)}</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>RCA orientativ B0 (&lt;30 ani)</strong></td>
                  ${initialItems
                    .map((it) => `<td class="mono">${fmtLei(it.tco.rcaMinLei)} – ${fmtLei(it.tco.rcaMaxLei)}</td>`)
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Total anual estimat (10.000 km)</strong></td>
                  ${initialItems.map((it) => `<td class="mono"><strong>${fmtLei(it.tco.totalMidLei)}</strong></td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Dimensiuni (L × l × h)</strong></td>
                  ${initialItems
                    .map(
                      (it) =>
                        `<td class="mono">${fmtNum(it.trim.dimensions?.lengthMm, 0)} × ${fmtNum(it.trim.dimensions?.widthMm, 0)} × ${fmtNum(it.trim.dimensions?.heightMm, 0)} mm</td>`
                    )
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Scor Fiabilitate / Recomandat</strong></td>
                  ${initialItems
                    .map(
                      (it) =>
                        `<td class="mono">${it.trim.scores?.reliability ?? 0}/100 · <strong>${it.trim.scores?.recommended ?? 0}/100</strong></td>`
                    )
                    .join('')}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

/**
 * 6. LAW GUIDE PAGE (/lege)
 */
export function renderLawPage({ lawInfo, timeline, sanctions, exceptions, edgeCases, checklist, faq, taxGrid }) {
  return `
  <section class="section-sm">
    <div class="container">
      ${renderBreadcrumbs([
        { name: 'Acasă', url: '/' },
        { name: 'Legea nr. 241/2026' },
      ])}

      <div class="section-header" style="margin-bottom:22px;">
        <div>
          <div class="section-kicker">${escapeHtml(lawInfo.monitorulOficial)}</div>
          <h1>Legea nr. 241/2026 explicată pe înțelesul șoferilor începători</h1>
          <p class="section-subtitle">${escapeHtml(lawInfo.fullTitle)} (${escapeHtml(lawInfo.projectCode)}).</p>
        </div>
        <a href="/calculator" class="btn btn-primary">Verifică o mașină în calculator</a>
      </div>

      <div class="kpi-strip">
        <div class="kpi-card">
          <div class="kpi-card-val">0,075 kW/kg</div>
          <div class="kpi-card-label">Prag maxim legal (75 kW/tonă ≈ 101,97 CP/tonă)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-val">2 ani</div>
          <div class="kpi-card-label">Durata restricției de la obținerea permisului cat. B</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-val">1 ian. 2028</div>
          <div class="kpi-card-label">Aplicare efectivă pentru permisele obținute după această dată</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-val">2 excepții</div>
          <div class="kpi-card-label">Însoțitor cu ≥ 10 ani permis sau scop exclusiv profesional</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-val">2 trepte</div>
          <div class="kpi-card-label">Amendă fără suspendare (≤ 0,082) vs. suspendare 90 zile (&gt; 0,082)</div>
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2 style="font-size:1.25rem; margin-bottom:10px;">Formula oficială și unde citești cifrele în talon / CIV</h2>
        <div class="verdict-box" style="margin-top:0; margin-bottom:14px;">
          <div class="mono" style="font-size:1.05rem; font-weight:700;">${escapeHtml(lawInfo.formulaShort)}</div>
          <div style="font-size:0.86rem; margin-top:4px;">${escapeHtml(lawInfo.formulaText)}</div>
        </div>
        <p style="font-size:0.9rem;">
          <strong>Atenție la rubrica G din talon:</strong> Certificatul de înmatriculare afișează la rubrica <code>G</code> masa în ordine de mers (care include 75 kg pentru șofer), în timp ce textul legal (${escapeHtml(lawInfo.articleBase)}) se raportează la <strong>masa proprie</strong> din CIV / documentele de omologare. Dacă mașina este la limită (0,072–0,075 kW/kg), verifică întotdeauna cifrele din CIV!
        </p>
        <div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border-hairline);">
          <strong style="font-size:0.85rem;">Regulile existente din primul an rămân active:</strong>
          <ul style="margin:6px 0 0; padding-left:18px; font-size:0.88rem; color:var(--ink-secondary);">
            ${(lawInfo.existingYearOneRules || []).map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2 style="font-size:1.25rem; margin-bottom:12px;">Sancțiuni: Zona de amendă fără suspendare vs. Suspendare 90 zile</h2>
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Interval raport</th>
                <th>Încadrare legală</th>
                <th>Amendă (Clasa a IV-a)</th>
                <th>Permis</th>
                <th>Detalii</th>
              </tr>
            </thead>
            <tbody>
              ${(sanctions || [])
                .map(
                  (s) => `<tr>
                    <td class="mono"><strong>${escapeHtml(s.rangeLabel)}</strong><br><span class="badge badge-${escapeHtml(s.status)}" style="margin-top:4px;">${escapeHtml(s.title)}</span></td>
                    <td class="mono" style="font-size:0.78rem;">${escapeHtml(s.legalBasis)}</td>
                    <td class="mono"><strong>${escapeHtml(s.fineLei)}</strong><br><span class="trim-name-sub">${escapeHtml(s.finePoints)}</span></td>
                    <td><strong>${escapeHtml(s.suspension)}</strong></td>
                    <td style="font-size:0.84rem; color:var(--ink-secondary);">${escapeHtml(s.description)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:18px; margin-bottom:24px;">
        ${(exceptions || [])
          .map(
            (ex) => `<article class="card card-pad">
              <span class="badge badge-legal">${escapeHtml(ex.article)}</span>
              <h2 style="font-size:1.12rem; margin-top:10px;">${escapeHtml(ex.title)}</h2>
              <p style="font-size:0.88rem; margin-top:8px;">${escapeHtml(ex.summary)}</p>
              <ul style="margin:12px 0 0; padding-left:18px; font-size:0.85rem; color:var(--ink-secondary); display:flex; flex-direction:column; gap:5px;">
                ${(ex.requirements || []).map((req) => `<li>${escapeHtml(req)}</li>`).join('')}
              </ul>
            </article>`
          )
          .join('')}
      </div>

      <div style="display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr); gap:20px; margin-bottom:24px;">
        <div class="card card-pad">
          <h2 style="font-size:1.22rem; margin-bottom:16px;">Cronologia oficială a Legii nr. 241/2026</h2>
          <div class="timeline-list">
            ${(timeline || [])
              .map(
                (t) => `<div class="timeline-item">
                  <div class="timeline-date">${escapeHtml(t.date)} ${t.status === 'upcoming' ? '· Urmează' : '· Adoptat'}</div>
                  <h3 style="font-size:0.96rem; margin-top:2px;">${escapeHtml(t.title)}</h3>
                  <p style="font-size:0.84rem; margin-top:4px;">${escapeHtml(t.description)}</p>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card card-pad" id="buyer-checklist">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
            <h2 style="font-size:1.22rem;">Checklist achiziție prima mașină</h2>
            <span class="mono" id="checklist-progress-text" style="font-size:0.8rem; font-weight:700; color:var(--legal-fg);">0/${(checklist || []).length} verificate</span>
          </div>
          <div class="checklist-progress-bar">
            <div class="checklist-progress-fill" id="checklist-progress-fill" style="width:0%"></div>
          </div>
          ${(checklist || [])
            .map(
              (item) => `<label class="checklist-item" data-step="${item.step}">
                <input type="checkbox" data-checklist-step="${item.step}">
                <div>
                  <div class="checklist-title" style="font-weight:700; font-size:0.88rem;">${item.step}. ${escapeHtml(item.title)}</div>
                  <div style="font-size:0.81rem; color:var(--ink-secondary); margin-top:3px;">${escapeHtml(item.detail)}</div>
                </div>
              </label>`
            )
            .join('')}
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2 style="font-size:1.22rem; margin-bottom:14px;">Cazuri tehnice speciale (EV, hibride, Italia, echipări, Stage 1)</h2>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          ${(edgeCases || [])
            .map(
              (ec) => `<div style="padding:14px; border-radius:var(--radius-md); background:var(--bg-canvas); border:1px solid var(--border-hairline);">
                <span class="badge badge-neutral">${escapeHtml(ec.category)}</span>
                <h3 style="font-size:0.96rem; margin-top:8px;">${escapeHtml(ec.title)}</h3>
                <p style="font-size:0.84rem; margin-top:6px;">${escapeHtml(ec.summary)}</p>
              </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2 style="font-size:1.22rem; margin-bottom:6px;">Grila de impozit auto ${escapeHtml(taxGrid?.year || '2026–2027')}</h2>
        <p style="font-size:0.84rem; color:var(--ink-secondary); margin-bottom:14px;">${escapeHtml(taxGrid?.legalBasis || '')} · Lei / fiecare grupă de 200 cm³ (vehicule electrice: <strong>${taxGrid?.electricFixed ?? 40} lei/an</strong> fix).</p>
        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Capacitate cilindrică</th>
                <th>Euro 0–3</th>
                <th>Euro 4</th>
                <th>Euro 5</th>
                <th>Euro 6</th>
                <th>Hibrid</th>
              </tr>
            </thead>
            <tbody>
              ${(taxGrid?.brackets || [])
                .map(
                  (b) => `<tr>
                    <td><strong>${escapeHtml(b.label)}</strong></td>
                    <td class="mono">${fmtNum(b.e03, 1)} lei</td>
                    <td class="mono">${fmtNum(b.e4, 1)} lei</td>
                    <td class="mono">${fmtNum(b.e5, 1)} lei</td>
                    <td class="mono">${fmtNum(b.e6, 1)} lei</td>
                    <td class="mono">${fmtNum(b.hybrid, 1)} lei</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading" style="font-size:1.35rem; margin-bottom:14px;">Întrebări frecvente (FAQ)</h2>
        <div class="faq-list">
          ${(faq || [])
            .map(
              (item, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
                <summary>${escapeHtml(item.question)}</summary>
                <div class="faq-answer">${escapeHtml(item.answer)}</div>
              </details>`
            )
            .join('')}
        </div>
      </section>
    </div>
  </section>`;
}

/**
 * 404 Not Found Page
 */
export function renderNotFoundPage(message = 'Pagina solicitată nu a fost găsită.') {
  return `
  <section class="section">
    <div class="container">
      <div class="empty-state">
        <span class="badge badge-neutral" style="margin-bottom:12px;">404</span>
        <h1>Nu am găsit această pagină</h1>
        <p>${escapeHtml(message)}</p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <a href="/masini" class="btn btn-primary">Explorează catalogul</a>
          <a href="/calculator" class="btn btn-secondary">Calculator Talon</a>
        </div>
      </div>
    </div>
  </section>`;
}
