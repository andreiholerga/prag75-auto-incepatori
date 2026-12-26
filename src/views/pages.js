import { escapeHtml, safeJsonAttr } from './layout.js';
import { PRESETS, SORT_OPTIONS } from '../services/filterEngine.js';

const RADIAL_AXES = [
  { key: 'popularity', label: 'Populară' },
  { key: 'reliability', label: 'Fiabilă' },
  { key: 'economy', label: 'Economică' },
  { key: 'affordability', label: 'Accesibilă' },
  { key: 'recommended', label: 'Recomandată' },
];

const ADVANCED_FILTER_OPTIONS = [
  { key: 'power', label: 'Putere (CP)', fields: ['minPowerHp', 'maxPowerHp', 'minPowerKw', 'maxPowerKw'] },
  { key: 'consumption', label: 'Consum (l/100km)', fields: ['minConsumption', 'maxConsumption'] },
  { key: 'reliability', label: 'Fiabilitate (0–100)', fields: ['minReliability', 'maxReliability'] },
  { key: 'ratio', label: 'Raport kW/kg', fields: ['minRatio', 'maxRatio'] },
  { key: 'displacement', label: 'Cilindree (cm³)', fields: ['minCc', 'maxCc'] },
  { key: 'weight', label: 'Greutate (kg)', fields: ['minWeight', 'maxWeight'] },
  { key: 'dimensions', label: 'Lungime (mm)', fields: ['minLength', 'maxLength', 'maxWidth', 'maxHeight'] },
  { key: 'phase', label: 'Facelift / Non-Facelift', fields: ['phase'] },
  { key: 'country', label: 'Țara mărcii', fields: ['countries'] },
  { key: 'euro', label: 'Normă Euro', fields: ['euro'] },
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

export function humanStatusText(status, short = false) {
  if (status === 'legal') return short ? 'Legală' : 'Ai voie (≤ 0,075 kW/kg)';
  if (status === 'fine_only') return short ? 'La limită' : 'La limită (amendă)';
  return short ? 'Peste limită' : 'Peste limită (suspendare)';
}

const P2_TOOLTIP_TEXT =
  'La electrice/hibride, legea folosește puterea continuă pe 30 de minute din rubrica P.2 a talonului (nu puterea de vârf). Verifică exact CIV-ul!';

export function isContinuousP2Trim(trim) {
  if (!trim) return false;
  if (trim.isContinuousP2) return true;
  const kw = Number(trim.powerKw);
  const peak = Number(trim.peakKw);
  return Number.isFinite(kw) && Number.isFinite(peak) && peak > kw + 4;
}

export function getContinuousP2Info(trim) {
  const powerKw = Number(trim?.powerKw ?? 0);
  const talonHp = Number.isFinite(Number(trim?.talonHp))
    ? Number(trim.talonHp)
    : Math.round(powerKw * 1.35962);
  const peakKw = Number.isFinite(Number(trim?.peakKw)) && Number(trim.peakKw) > 0
    ? Number(trim.peakKw)
    : null;
  const peakHp = Number.isFinite(Number(trim?.peakHp)) && Number(trim.peakHp) > 0
    ? Number(trim.peakHp)
    : Number.isFinite(Number(trim?.powerHp)) && Number(trim.powerHp) > 0
      ? Number(trim.powerHp)
      : peakKw
        ? Math.round(peakKw * 1.35962)
        : talonHp;
  const isContinuous = isContinuousP2Trim(trim);
  return { isContinuous, powerKw, talonHp, peakKw, peakHp };
}

function renderPowerCellHtml(trim) {
  const info = getContinuousP2Info(trim);
  if (info.isContinuous) {
    return `<div class="p2-power-cell">
      <strong>P.2: ${info.powerKw} kW (${info.talonHp} CP continuu)</strong>
      <span class="trim-name-sub">vârf ${info.peakHp} CP${info.peakKw ? ` (${info.peakKw} kW)` : ''}</span>
      <span class="p2-pill" tabindex="0" title="${escapeHtml(P2_TOOLTIP_TEXT)}" data-tooltip="${escapeHtml(P2_TOOLTIP_TEXT)}">EV/Hibrid · P.2 30 min</span>
    </div>`;
  }
  return `<strong>${info.peakHp} CP</strong><br><span class="trim-name-sub">${info.powerKw} kW (P.2)</span>`;
}

function renderCardTechPowerHtml(primaryTrim, model) {
  if (primaryTrim && isContinuousP2Trim(primaryTrim)) {
    const info = getContinuousP2Info(primaryTrim);
    return `<strong>P.2: ${info.powerKw} kW (${info.talonHp} CP continuu)</strong>
      <span class="tech-p2-sub">vârf ${info.peakHp} CP</span>
      <span class="p2-pill p2-pill-sm" tabindex="0" title="${escapeHtml(P2_TOOLTIP_TEXT)}" data-tooltip="${escapeHtml(P2_TOOLTIP_TEXT)}">EV/Hibrid · P.2 30 min</span>`;
  }
  const kw = primaryTrim?.powerKw ?? model.minPowerKw ?? '—';
  const hp = primaryTrim?.powerHp ?? model.minPowerHp ?? '—';
  return `<strong>${kw} kW · ${hp} CP</strong>`;
}

export function statusBadge(legalStatus, short = false) {
  const st = typeof legalStatus === 'string' ? legalStatus : legalStatus?.status || 'legal';
  const text = humanStatusText(st, short);
  return `<span class="badge badge-${escapeHtml(st)}">${escapeHtml(text)}</span>`;
}

function getModelBestStatus(model) {
  if ((model.compliantTrimsCount ?? 0) > 0) {
    return { status: 'legal', pillClass: 'photo-pill-legal', pillText: 'Legală' };
  }
  const hasFineOnly =
    (model.fineOnlyTrimsCount ?? 0) > 0 ||
    (model.trims || []).some((t) => t.legalStatus?.status === 'fine_only');
  if (hasFineOnly) {
    return { status: 'fine_only', pillClass: 'photo-pill-warn', pillText: 'La limită' };
  }
  return { status: 'suspended', pillClass: 'photo-pill-danger', pillText: 'Peste limită' };
}

function renderCarPhoto(imageUrl, fullName, brand, name, className = 'car-photo') {
  if (imageUrl) {
    return `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(fullName)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="${escapeHtml(className)}">`;
  }
  return `<div class="car-photo-fallback" aria-hidden="true"><span>${escapeHtml(brand || '')}</span><strong>${escapeHtml(name || fullName || '')}</strong></div>`;
}

/**
 * Zero-FOUC SSR 5-axis SVG Radial Chart (hydrated interactively by public/js/radialChart.js).
 */
export function renderSsrRadialSvg(scores = {}, size = 'compact') {
  const isLarge = size === 'large';
  const vbW = isLarge ? 320 : 220;
  const vbH = isLarge ? 286 : 186;
  const cx = vbW / 2;
  const cy = isLarge ? 148 : 96;
  const maxR = isLarge ? 90 : 54;
  const labelR = maxR + (isLarge ? 26 : 19);

  const pt = (r, idx) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const rings = [0.25, 0.5, 0.75, 1]
    .map((pct, i) => {
      const pts = RADIAL_AXES.map((_, idx) => pt(maxR * pct, idx).map((v) => v.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="#E5E7EB" stroke-width="${i === 3 ? 1.1 : 0.8}"/>`;
    })
    .join('');

  const spokes = RADIAL_AXES.map((_, idx) => {
    const [x, y] = pt(maxR, idx);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#E5E7EB" stroke-width="0.9"/>`;
  }).join('');

  const values = RADIAL_AXES.map((axis) => Math.max(0, Math.min(100, Number(scores?.[axis.key] ?? 70))));
  const polyPts = values
    .map((val, idx) => pt((maxR * val) / 100, idx).map((v) => v.toFixed(1)).join(','))
    .join(' ');

  const dots = values
    .map((val, idx) => {
      const [x, y] = pt((maxR * val) / 100, idx);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isLarge ? 4 : 2.6}" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.8"/>`;
    })
    .join('');

  const labels = RADIAL_AXES.map((axis, idx) => {
    const [x, y] = pt(labelR, idx);
    const anchor = idx === 0 ? 'middle' : idx === 1 || idx === 2 ? 'start' : 'end';
    const scoreText = isLarge ? ` (${Math.round(values[idx])})` : '';
    return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="${anchor}" font-family="'DM Sans', sans-serif" font-size="${isLarge ? 10.5 : 8.5}" font-weight="600" fill="#4B5563">${axis.label}${scoreText}</text>`;
  }).join('');

  return `<svg class="radial-svg" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="Profil 5 axe: Populară, Fiabilă, Economică, Accesibilă, Recomandată">
    ${rings}
    ${spokes}
    <polygon points="${polyPts}" fill="rgba(29, 78, 216, 0.14)" stroke="#1D4ED8" stroke-width="2" stroke-linejoin="round"/>
    ${dots}
    ${labels}
  </svg>`;
}

export function renderBreadcrumbs(items = []) {
  return `<nav class="breadcrumbs" aria-label="Navigare pagină">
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
 * Dual-Thumb Range Slider + Editable Min/Max Numeric Inputs (hydrated by public/js/rangeSlider.js)
 */
function renderDualSlider({
  nameMin,
  nameMax,
  min,
  max,
  inputMin = min,
  inputMax = max,
  step = 1,
  unit = '',
  valMin = null,
  valMax = null,
  mark = null,
  markLabel = '',
}) {
  const markAttrs =
    mark !== null && mark !== undefined
      ? ` data-mark="${escapeHtml(mark)}" data-mark-label="${escapeHtml(markLabel)}"`
      : '';
  const allowAboveAttr =
    inputMax > max ? ` data-allow-above-slider="${escapeHtml(inputMax)}"` : '';
  return `<div class="dual-slider-group" data-dual-slider data-min="${escapeHtml(min)}" data-max="${escapeHtml(max)}" data-step="${escapeHtml(step)}" data-unit="${escapeHtml(unit)}"${markAttrs}>
    <div class="dual-slider-track"></div>
    <div class="dual-slider-inputs">
      <label class="dual-input-box">
        <span>Min</span>
        <input type="number" name="${escapeHtml(nameMin)}" min="${escapeHtml(inputMin)}" max="${escapeHtml(inputMax)}" step="${escapeHtml(step)}" value="${valMin ?? ''}" placeholder="${escapeHtml(min)}" inputmode="decimal"${allowAboveAttr}>
      </label>
      <span class="dual-input-sep" aria-hidden="true">–</span>
      <label class="dual-input-box">
        <span>Max</span>
        <input type="number" name="${escapeHtml(nameMax)}" min="${escapeHtml(inputMin)}" max="${escapeHtml(inputMax)}" step="${escapeHtml(step)}" value="${valMax ?? ''}" placeholder="${escapeHtml(inputMax > max ? `${max}+` : max)}" inputmode="decimal"${allowAboveAttr}>
      </label>
    </div>
  </div>`;
}

/**
 * Photo-First Model Card (Calm "Mod Simplu" by default; reveals `.tech-only` specs under `body.tech-mode`)
 */
export function renderModelCard(model) {
  const trimsToShow = (
    model.matchingTrims && model.matchingTrims.length > 0 ? model.matchingTrims : model.trims || []
  ).slice(0, 3);

  const primaryTrim =
    model.bestMatchingTrim ||
    (model.trims || []).find((t) => t.legalStatus?.status === 'legal') ||
    (model.trims || [])[0];

  const totalCount = model.totalTrimsCount || (model.trims || []).length || 1;
  const compliantCount = model.compliantTrimsCount ?? 0;
  const bestStatus = getModelBestStatus(model);

  const displayPrice = model.minCompliantPriceEur || model.minPriceEur || primaryTrim?.avgPriceEur;
  const consVal = primaryTrim?.consumption ?? model.bestCompliantConsumption ?? model.minConsumption;
  const consUnit =
    primaryTrim?.consumptionUnit === 'kWh/100km' || model.bestConsumptionUnit === 'kWh/100km'
      ? 'kWh/100km'
      : 'l/100km';

  const legalCountPhrase =
    compliantCount > 0
      ? compliantCount === totalCount
        ? `Toate cele ${totalCount} motoare legale`
        : `${compliantCount} din ${totalCount} motoare legale`
      : 'Niciun motor sub limita legală';

  const highlightLine = consVal
    ? `${legalCountPhrase} · de la ${fmtNum(consVal, 1)} ${consUnit}`
    : legalCountPhrase;

  const primaryP2 = primaryTrim && isContinuousP2Trim(primaryTrim) ? getContinuousP2Info(primaryTrim) : null;

  const radialMeta = {
    consumption: consVal ?? null,
    unit: consUnit,
    minPrice: model.minPriceEur,
    maxPrice: model.maxPriceEur,
    price: displayPrice,
    ratio: primaryTrim?.powerToWeight ?? model.minRatio,
  };

  return `<article class="model-card" data-model-slug="${escapeHtml(model.slug)}">
    <div class="model-card-media">
      <a href="/masina/${escapeHtml(model.slug)}" class="car-photo-wrap">
        ${renderCarPhoto(model.imageUrl, model.fullName, model.brand, model.name)}
        <span class="photo-pill ${bestStatus.pillClass}">${escapeHtml(bestStatus.pillText)}</span>
      </a>
      ${
        primaryTrim
          ? `<button type="button" class="card-compare-icon compare-toggle-btn" data-icon-only="true" data-trim-id="${escapeHtml(primaryTrim.id)}" data-trim-label="${escapeHtml(`${model.fullName} ${primaryTrim.name}`)}" aria-label="Adaugă ${escapeHtml(model.fullName)} la comparație" title="Adaugă la comparație">+</button>`
          : ''
      }
    </div>

    <div class="model-card-body">
      <div class="model-card-meta">${escapeHtml(model.brand)} · ${escapeHtml(model.yearStart)}–${escapeHtml(model.yearEnd)} · ${escapeHtml(model.bodySummaryLabel || model.bodyLabel)}</div>
      <h3 class="model-card-title"><a href="/masina/${escapeHtml(model.slug)}">${escapeHtml(model.fullName)}</a></h3>

      ${
        model.hasMultipleBodies || model.phaseBadge
          ? `<div class="card-variant-pills">
              ${
                model.phaseBadge
                  ? `<span class="variant-chip ${model.phaseKey === 'facelift' ? 'variant-chip-fl' : 'variant-chip-pre'}">${escapeHtml(model.phaseBadge)}</span>`
                  : ''
              }
              ${
                model.hasMultipleBodies
                  ? (model.bodyVariants || [])
                      .slice(0, 3)
                      .map((v) => `<span class="variant-chip">${escapeHtml(v.label.split(' (')[0])}</span>`)
                      .join('')
                  : ''
              }
            </div>`
          : ''
      }

      <div class="model-card-price-row">
        <span class="model-card-price">de la ${fmtPrice(displayPrice)}</span>
        <span class="model-card-price-sub">preț mediu</span>
      </div>

      <p class="model-card-highlight">${escapeHtml(highlightLine)}</p>
      ${
        primaryP2
          ? `<div class="card-p2-note"><span class="p2-pill p2-pill-sm" tabindex="0" title="${escapeHtml(P2_TOOLTIP_TEXT)}" data-tooltip="${escapeHtml(P2_TOOLTIP_TEXT)}">EV/Hibrid · P.2 30 min</span><span class="card-p2-text">P.2: ${primaryP2.powerKw} kW (${primaryP2.talonHp} CP continuu) · vârf ${primaryP2.peakHp} CP</span></div>`
          : ''
      }

      <div class="model-card-radar">
        <div class="radial-chart-wrap radial-size-compact" data-radial-size="compact" data-radial-label="${escapeHtml(model.fullName)}" data-radial-scores="${safeJsonAttr(model.scores || {})}" data-radial-meta="${safeJsonAttr(radialMeta)}">
          ${renderSsrRadialSvg(model.scores, 'compact')}
        </div>
      </div>

      <div class="model-card-tech tech-only">
        <div class="tech-spec-grid">
          <div class="tech-spec-cell">
            <span>Raport</span>
            <strong>${fmtNum(primaryTrim?.powerToWeight ?? model.minRatio, 4)} kW/kg</strong>
          </div>
          <div class="tech-spec-cell">
            <span>Putere P.2</span>
            ${renderCardTechPowerHtml(primaryTrim, model)}
          </div>
          <div class="tech-spec-cell">
            <span>Greutate</span>
            <strong>${fmtNum(primaryTrim?.weightKg ?? model.minWeightKg, 0)} kg</strong>
          </div>
          <div class="tech-spec-cell">
            <span>Cilindree / L</span>
            <strong>${primaryTrim?.displacementCc > 0 ? `${fmtNum(primaryTrim.displacementCc, 0)} cm³` : 'EV'} · ${fmtNum(model.dimensions?.lengthMm, 0)} mm</strong>
          </div>
        </div>
        <div class="tech-trims-list">
          ${trimsToShow
            .map((t) => {
              const p2 = isContinuousP2Trim(t) ? getContinuousP2Info(t) : null;
              return `<div class="mini-trim-row">
                <span class="mini-trim-name">${escapeHtml(t.name)}${p2 ? ` <span class="mini-trim-p2" title="P.2: ${p2.powerKw} kW (${p2.talonHp} CP continuu), vârf ${p2.peakHp} CP. ${escapeHtml(P2_TOOLTIP_TEXT)}">P.2 ${p2.powerKw} kW</span>` : ''}</span>
                <span class="mini-trim-ratio">${fmtNum(t.powerToWeight, 4)}</span>
                ${statusBadge(t.legalStatus, true)}
              </div>`;
            })
            .join('')}
        </div>
      </div>

      <div class="model-card-footer">
        <a href="/masina/${escapeHtml(model.slug)}" class="btn btn-secondary btn-sm btn-block">Vezi motoarele (${totalCount}) →</a>
      </div>
    </div>
  </article>`;
}

/**
 * Reusable Talon Calculator Widget (used on /calculator)
 */
export function renderCalculatorWidget({ kw = 74, weight = 1152, mode = 'full', calc = null }) {
  const ratio = calc?.ratio ?? +(kw / weight).toFixed(4);
  const hpPerTonne = calc?.hpPerTonne ?? +(ratio * 1359.62).toFixed(1);
  const status =
    calc?.classification?.status ||
    (ratio <= 0.075 ? 'legal' : ratio <= 0.082 ? 'fine_only' : 'suspended');
  const needlePct = Math.max(0, Math.min(100, (ratio / 0.12) * 100));
  const maxLegalKw = Math.floor(weight * 0.075);
  const deltaKw = +(maxLegalKw - kw).toFixed(1);
  const deltaHp = Math.round(deltaKw * 1.35962);

  const verdictHeading =
    status === 'legal'
      ? 'Ai voie să conduci această mașină'
      : status === 'fine_only'
        ? 'E la limită — risc de amendă (fără suspendare)'
        : 'Peste limită — risc de suspendare a permisului (90 zile)';

  return `<div class="calculator-card" id="talon-calculator" data-mode="${escapeHtml(mode)}">
    <div class="calc-header">
      <div>
        <h2>Introdu cifrele din talon sau CIV</h2>
        <p class="calc-subtitle">Împărțim puterea (rubrica P.2 în kW) la greutatea proprie (kg). Limita legală este 0,075 kW/kg (~102 CP/tonă).</p>
      </div>
      <span class="badge badge-neutral">Limită: 0,075 kW/kg</span>
    </div>

    <div class="calc-inputs-grid">
      <div class="calc-field">
        <label for="calc-kw">Putere motor (kW) <span class="field-code">rubrica P.2</span></label>
        <input type="number" id="calc-kw" name="kw" min="10" max="500" step="1" value="${escapeHtml(kw)}" inputmode="decimal" autocomplete="off">
      </div>
      <div class="calc-field">
        <label for="calc-weight">Greutate proprie (kg) <span class="field-code">din CIV</span></label>
        <input type="number" id="calc-weight" name="weight" min="450" max="3500" step="1" value="${escapeHtml(weight)}" inputmode="numeric" autocomplete="off">
      </div>
      <div class="calc-field">
        <label for="calc-hp">Nu știi kW? Scrie Cai Putere <span class="field-code">CP → kW</span></label>
        <input type="number" id="calc-hp" name="hp" min="15" max="700" step="1" placeholder="ex: 100 CP" inputmode="decimal" autocomplete="off">
      </div>
    </div>

    <div class="calc-hp-warning" id="calc-hp-warning" hidden>
      Atenție: Conversia din CP este orientativă. Poliția verifică valoarea exactă în <strong>kW din rubrica P.2</strong> a talonului.
    </div>

    <div class="gauge-wrap" id="calc-gauge">
      <div class="gauge-track-box">
        <div class="gauge-needle" id="calc-needle" style="left:${needlePct.toFixed(2)}%">
          <span class="gauge-needle-label" id="calc-needle-label">${fmtNum(ratio, 4)}</span>
        </div>
        <div class="gauge-track" aria-hidden="true">
          <div class="gauge-zone-legal" title="Ai voie: ≤ 0,0750 kW/kg"></div>
          <div class="gauge-zone-warn" title="La limită (amendă): 0,0751 – 0,0820 kW/kg"></div>
          <div class="gauge-zone-danger" title="Peste limită (suspendare 90 zile): > 0,0820 kW/kg"></div>
        </div>
        <div class="gauge-ticks">
          <span class="gauge-tick tick-start">0,000</span>
          <span class="gauge-tick tick-75">0,075 · Limită</span>
          <span class="gauge-tick tick-82">0,082</span>
          <span class="gauge-tick tick-end">0,120+</span>
        </div>
      </div>
    </div>

    <div class="calc-result-box status-${escapeHtml(status)}" id="calc-result" aria-live="polite">
      <div class="calc-result-top">
        <div>
          <div class="calc-verdict-title">${escapeHtml(verdictHeading)}</div>
          <span class="calc-ratio-big">${fmtRatio(ratio)}</span>
        </div>
        ${statusBadge(status, false)}
      </div>
      <div class="calc-result-details">
        <span>Asta înseamnă <strong>${fmtNum(hpPerTonne, 1)} CP/tonă</strong> · La ${fmtNum(weight, 0)} kg, puterea maximă legală este <strong>${maxLegalKw} kW (~${Math.round(maxLegalKw * 1.35962)} CP)</strong>.</span>
        <span>${
          status === 'legal'
            ? `Mai ai o marjă de siguranță de <strong>+${fmtNum(Math.max(0, deltaKw), 1)} kW (+${Math.max(0, deltaHp)} CP)</strong> sub limită.`
            : status === 'fine_only'
              ? `Depășește limita cu <strong>${fmtNum(ratio - 0.075, 4)} kW/kg</strong> — se încadrează în zona de amendă (1.946 – 4.325 lei), fără suspendarea permisului.`
              : `Depășește pragul de 0,0820 kW/kg — amendă 1.946 – 4.325 lei + <strong>suspendarea permisului 90 de zile</strong>.`
        }</span>
      </div>
    </div>
  </div>`;
}

/**
 * 1. HOMEPAGE (/) — Spacious, Calm, Photo-First & Beginner-Friendly
 */
export function renderHomePage({ stats, topModels, brands }) {
  const topBrands = (brands || []).slice(0, 16);
  const totalBrandsCount = (brands || []).length || stats.brandsCount || 32;

  const brandTiles = topBrands
    .map(
      (b) => `<a href="/marca/${escapeHtml(b.slug)}" class="brand-tile">
        <span class="brand-tile-name">${escapeHtml(b.name)}</span>
        <span class="brand-tile-meta">${b.modelsCount} modele · ${b.compliantTrimsCount} motoare legale</span>
      </a>`
    )
    .join('');

  return `
  <section class="hero-section">
    <div class="container hero-inner">
      <div class="hero-copy">
        <h1>Găsește prima ta mașină legală în România</h1>
        <p class="hero-lead">
          Din 2028, șoferii începători pot conduce în primii 2 ani mașini de până la ~102 CP per tonă (0,075 kW/kg). Am verificat ${fmtNum(stats.totalModels)} modele populare ca să alegi ușor și fără stres.
        </p>
      </div>

      <form class="hero-search-form" action="/masini" method="GET" role="search" aria-label="Caută rapid o mașină legală">
        <input type="hidden" name="legal" value="legal">
        <div class="hero-search-field hero-search-query">
          <label for="hero-q">Marcă sau model</label>
          <input type="search" id="hero-q" name="q" placeholder="ex: Dacia Sandero, Golf, Toyota Yaris..." autocomplete="off">
        </div>
        <div class="hero-search-field">
          <label for="hero-budget">Buget maxim</label>
          <select id="hero-budget" name="maxPrice">
            <option value="">Orice buget</option>
            <option value="4000">Sub 4.000 €</option>
            <option value="5000">Sub 5.000 €</option>
            <option value="7500">Sub 7.500 €</option>
            <option value="10000">Sub 10.000 €</option>
            <option value="15000">Sub 15.000 €</option>
            <option value="20000">Sub 20.000 €</option>
          </select>
        </div>
        <div class="hero-search-field">
          <label for="hero-trans">Cutie de viteze</label>
          <select id="hero-trans" name="transmission">
            <option value="">Manuală sau automată</option>
            <option value="manuala">Manuală</option>
            <option value="automata">Automată</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-lg hero-search-submit">Vezi mașinile legale</button>
      </form>

      <div class="shortcut-grid">
        <a href="/masini?preset=budget_5k" class="shortcut-tile">
          <span class="shortcut-title">Sub 5.000 €</span>
          <span class="shortcut-desc">Modele SH accesibile pentru primul buget</span>
        </a>
        <a href="/masini?preset=automatic" class="shortcut-tile">
          <span class="shortcut-title">Cutie automată</span>
          <span class="shortcut-desc">Conduci relaxat prin traficul de oraș</span>
        </a>
        <a href="/masini?preset=eco_5l" class="shortcut-tile">
          <span class="shortcut-title">Consum mic &amp; fiabilă</span>
          <span class="shortcut-desc">Cheltuieli mici lună de lună cu benzina</span>
        </a>
        <a href="/harta" class="shortcut-tile shortcut-tile-accent">
          <span class="shortcut-title">Explorează Harta Mașinilor</span>
          <span class="shortcut-desc">Vezi vizual toate cele ${fmtNum(stats.totalModels)} modele pe un grafic</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>Cele mai populare &amp; recomandate mașini</h2>
          <p class="section-subtitle">Alese după cât de fiabile, economice, accesibile și căutate sunt în România — toate cu motoare legale pentru începători.</p>
        </div>
        <a href="/masini" class="btn btn-secondary">Vezi toate cele ${fmtNum(stats.compliantModelsCount)} modele legale →</a>
      </div>

      <div class="models-grid">
        ${(topModels || []).map((m) => renderModelCard(m)).join('')}
      </div>
    </div>
  </section>

  <section class="section section-subtle">
    <div class="container">
      <div class="map-promo-banner">
        <div class="map-promo-copy">
          <span class="eyebrow-pill">Nou · Explorare vizuală</span>
          <h2>Harta Mașinilor — compară ${fmtNum(stats.totalModels)} modele dintr-o privire</h2>
          <p>Nu știi de unde să începi? Pune prețul, fiabilitatea, consumul sau anul pe axele graficului și vezi instant ce mașini legale merită banii tăi.</p>
          <div class="map-promo-actions">
            <a href="/harta" class="btn btn-primary btn-lg">Deschide Harta Mașinilor →</a>
            <a href="/masini?preset=top_reliable" class="btn btn-secondary">Sau vezi top fiabilitate</a>
          </div>
        </div>
        <div class="map-promo-visual" aria-hidden="true">
          <div class="map-preview-dots">
            <span class="preview-dot dot-legal" style="left:18%;top:26%">Sandero</span>
            <span class="preview-dot dot-legal" style="left:36%;top:20%">Yaris</span>
            <span class="preview-dot dot-legal" style="left:52%;top:34%">Golf VII</span>
            <span class="preview-dot dot-legal" style="left:28%;top:54%">Clio</span>
            <span class="preview-dot dot-legal" style="left:66%;top:28%">Corolla</span>
            <span class="preview-dot dot-warn" style="left:74%;top:62%">A4</span>
            <span class="preview-dot dot-danger" style="left:82%;top:74%">GTI</span>
          </div>
          <div class="map-preview-axis-x">Preț mediu (€) →</div>
          <div class="map-preview-axis-y">↑ Fiabilitate</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="talon-quick-card">
        <div class="talon-quick-copy">
          <h2>Ai găsit deja o mașină? Verific-o după talon</h2>
          <p>Introdu puterea (kW din rubrica P.2) și greutatea (kg) și îți spunem imediat dacă ai voie să o conduci legal ca începător.</p>
        </div>
        <form class="talon-quick-form" action="/calculator" method="GET">
          <div class="talon-quick-field">
            <label for="home-kw">Putere (kW · rubrica P.2)</label>
            <input type="number" id="home-kw" name="kw" min="15" max="400" step="1" value="74" required>
          </div>
          <div class="talon-quick-field">
            <label for="home-weight">Greutate (kg · CIV)</label>
            <input type="number" id="home-weight" name="weight" min="600" max="3000" step="1" value="1152" required>
          </div>
          <button type="submit" class="btn btn-primary">Verifică acum</button>
        </form>
      </div>
    </div>
  </section>

  <section class="section section-subtle">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>Mărci populare în România</h2>
          <p class="section-subtitle">Alege o marcă pentru a vedea toate modelele și motoarele permise începătorilor.</p>
        </div>
        <a href="/masini" class="btn btn-secondary">Toate cele ${totalBrandsCount} mărci în catalog →</a>
      </div>

      <div class="brand-grid">
        ${brandTiles}
      </div>
    </div>
  </section>`;
}

/**
 * Helper: Build SSR pagination URL preserving current query params
 */
function buildPageUrl(basePath, filters, targetPage) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.legal && filters.legal !== 'legal') params.set('legal', filters.legal);
  if (filters.phase && filters.phase !== 'all') params.set('phase', filters.phase);
  if (filters.sort && filters.sort !== 'recommended') params.set('sort', filters.sort);
  if (filters.preset) params.set('preset', filters.preset);
  if (filters.brands?.length) params.set('brands', filters.brands.join(','));
  if (filters.countries?.length) params.set('countries', filters.countries.join(','));
  if (filters.body?.length) params.set('body', filters.body.join(','));
  if (filters.fuel?.length) params.set('fuel', filters.fuel.join(','));
  if (filters.transmission?.length) params.set('transmission', filters.transmission.join(','));
  if (filters.euro?.length) params.set('euro', filters.euro.join(','));
  const scalars = [
    'minPrice', 'maxPrice', 'minYear', 'maxYear', 'minPowerHp', 'maxPowerHp',
    'minPowerKw', 'maxPowerKw', 'minConsumption', 'maxConsumption',
    'minReliability', 'maxReliability', 'minRatio', 'maxRatio',
    'minCc', 'maxCc', 'minWeight', 'maxWeight', 'minLength', 'maxLength',
  ];
  for (const key of scalars) {
    if (filters[key] !== null && filters[key] !== undefined) {
      params.set(key, String(filters[key]));
    }
  }
  if (targetPage > 1) params.set('page', String(targetPage));
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

function renderPagination(pagination, basePath, filters) {
  if (!pagination || pagination.totalPages <= 1) return '';
  const { page, totalPages, hasPrev, hasNext } = pagination;
  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);

  if (start > 1) {
    pages.push(1);
    if (start > 2) pages.push('...');
  }
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages) {
    if (end < totalPages - 1) pages.push('...');
    pages.push(totalPages);
  }

  return `<nav class="catalog-pagination" id="catalog-pagination" aria-label="Paginare rezultate">
    ${
      hasPrev
        ? `<a href="${escapeHtml(buildPageUrl(basePath, filters, page - 1))}" class="page-btn" data-page="${page - 1}">← Înapoi</a>`
        : `<span class="page-btn is-disabled" aria-disabled="true">← Înapoi</span>`
    }
    <div class="page-numbers">
      ${pages
        .map((p) =>
          p === '...'
            ? `<span class="page-ellipsis" aria-hidden="true">…</span>`
            : `<a href="${escapeHtml(buildPageUrl(basePath, filters, p))}" class="page-btn${p === page ? ' is-active' : ''}" data-page="${p}"${p === page ? ' aria-current="page"' : ''}>${p}</a>`
        )
        .join('')}
    </div>
    ${
      hasNext
        ? `<a href="${escapeHtml(buildPageUrl(basePath, filters, page + 1))}" class="page-btn" data-page="${page + 1}">Înainte →</a>`
        : `<span class="page-btn is-disabled" aria-disabled="true">Înainte →</span>`
    }
  </nav>`;
}

/**
 * 2. CATALOG & CATEGORY PAGES (/masini, /marca/:slug, /caroserie/:slug, /combustibil/:slug)
 */
export function renderCatalogPage({
  result,
  meta,
  pageTitle = 'Mașini pentru șoferi începători',
  pageSubtitle = 'Filtrează după buget, an, cutie, consum sau fiabilitate. Toate modelele sunt verificate după limita legală din România.',
  breadcrumbs = [
    { name: 'Acasă', url: '/' },
    { name: 'Mașini', url: '/masini' },
  ],
  basePath = '/masini',
  categoryIntro = null,
  lockedFilters = {},
}) {
  const f = result.activeFilters;
  const facets = result.facets || {};
  const ranges = meta.ranges || {};

  const isChecked = (arr, val) => ((arr || []).includes(val) ? ' checked' : '');
  const hasAnyField = (fields) =>
    fields.some((field) => {
      const val = f[field];
      return Array.isArray(val) ? val.length > 0 : val !== null && val !== undefined && val !== '';
    });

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

  const priceMinBound = 900;
  const priceSliderMax = 60000;
  const priceInputMax = Math.max(250000, Math.ceil((ranges.price?.max || 225000) / 10000) * 10000);
  const yearMinBound = Math.min(1990, ranges.year?.min || 1990);
  const yearMaxBound = Math.max(2026, ranges.year?.max || 2026);

  return `
  <section class="section-sm">
    <div class="container">
      ${renderBreadcrumbs(breadcrumbs)}

      <div class="catalog-header">
        <div>
          <h1>${escapeHtml(pageTitle)}</h1>
          <p class="section-subtitle">${escapeHtml(pageSubtitle)}</p>
        </div>
        <div class="catalog-header-actions">
          <a href="/harta" class="btn btn-secondary btn-sm">Vezi pe Hartă</a>
          <a href="/comparatie" class="btn btn-secondary btn-sm">Compară mașini</a>
        </div>
      </div>

      ${categoryIntro ? `<div class="card card-pad category-intro-card">${categoryIntro}</div>` : ''}

      <div class="preset-bar">
        <button type="button" class="btn btn-secondary btn-sm mobile-filter-trigger" id="mobile-filter-btn">Filtre</button>
        ${presetChips}
      </div>

      <div class="active-filters-bar" id="active-filters-bar" aria-live="polite"></div>

      <div class="catalog-layout">
        <aside class="filter-sidebar" id="filter-sidebar" aria-label="Filtre catalog mașini">
          <form id="filter-form" method="GET" action="${escapeHtml(basePath)}" data-base-path="${escapeHtml(basePath)}" data-locked-filters="${safeJsonAttr(lockedFilters)}">
            <div class="filter-sidebar-header">
              <span class="filter-sidebar-title">Filtre</span>
              <div class="filter-header-btns">
                <button type="button" class="btn btn-ghost btn-sm" id="reset-filters-btn">Resetează</button>
                <button type="button" class="btn btn-secondary btn-sm filter-close-btn" id="filter-close-btn">Închide</button>
              </div>
            </div>

            <!-- ESSENTIAL FILTERS (always visible by default) -->
            <div class="filter-group">
              <div class="filter-label">Status legal</div>
              <div class="segmented-control">
                <label><input type="radio" name="legal" value="legal"${f.legal === 'legal' ? ' checked' : ''}><span>Doar legale</span></label>
                <label><input type="radio" name="legal" value="all"${f.legal === 'all' ? ' checked' : ''}><span>Toate</span></label>
                <label><input type="radio" name="legal" value="fine_only"${f.legal === 'fine_only' ? ' checked' : ''}><span>La limită</span></label>
                <label><input type="radio" name="legal" value="suspended"${f.legal === 'suspended' ? ' checked' : ''}><span>Peste limită</span></label>
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-label" for="filter-q">Căutare rapidă</label>
              <input type="search" id="filter-q" name="q" value="${escapeHtml(f.q)}" placeholder="ex: Sandero, Golf, Porsche, 1.5 dCi..." autocomplete="off">
            </div>

            <details class="filter-group" open>
              <summary>Buget (€)</summary>
              ${renderDualSlider({
                nameMin: 'minPrice',
                nameMax: 'maxPrice',
                min: priceMinBound,
                max: priceSliderMax,
                inputMin: priceMinBound,
                inputMax: priceInputMax,
                step: 500,
                unit: '€',
                valMin: f.minPrice,
                valMax: f.maxPrice,
              })}
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"minPrice":"","maxPrice":"3000"}'>≤ 3.000 €</button>
                <button type="button" class="mini-pill" data-quick-set='{"minPrice":"","maxPrice":"5000"}'>≤ 5.000 €</button>
                <button type="button" class="mini-pill" data-quick-set='{"minPrice":"","maxPrice":"10000"}'>≤ 10.000 €</button>
                <button type="button" class="mini-pill" data-quick-set='{"minPrice":"","maxPrice":"20000"}'>≤ 20.000 €</button>
              </div>
            </details>

            <details class="filter-group" open>
              <summary>An fabricație</summary>
              ${renderDualSlider({
                nameMin: 'minYear',
                nameMax: 'maxYear',
                min: yearMinBound,
                max: yearMaxBound,
                step: 1,
                unit: '',
                valMin: f.minYear,
                valMax: f.maxYear,
              })}
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"minYear":"","maxYear":"2008"}'>≤ 2008</button>
                <button type="button" class="mini-pill" data-quick-set='{"minYear":"2015","maxYear":""}'>2015+</button>
                <button type="button" class="mini-pill" data-quick-set='{"minYear":"2020","maxYear":""}'>2020+</button>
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
              <summary>Cutie de viteze</summary>
              <div class="check-list">
                <label class="check-item">
                  <input type="checkbox" name="transmission" value="manuala"${isChecked(f.transmission, 'manuala')}>
                  <span>Manuală</span>
                  ${facets.transmission?.manuala !== undefined ? `<span class="check-count">${facets.transmission.manuala}</span>` : ''}
                </label>
                <label class="check-item">
                  <input type="checkbox" name="transmission" value="automata"${isChecked(f.transmission, 'automata')}>
                  <span>Automată</span>
                  ${facets.transmission?.automata !== undefined ? `<span class="check-count">${facets.transmission.automata}</span>` : ''}
                </label>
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
              <summary>Mărci (${(meta.brands || []).length})</summary>
              <input type="search" id="brand-search" class="brand-search-input" placeholder="Caută marcă (ex: Dacia, BMW, Porsche)..." autocomplete="off">
              <div class="check-list check-list-scroll" id="brand-filter-list">
                ${(meta.brands || [])
                  .map((b) => {
                    const count = facets.brands?.[b.slug] ?? '';
                    return `<label class="check-item" data-brand-name="${escapeHtml(b.name.toLowerCase())}">
                      <input type="checkbox" name="brands" value="${escapeHtml(b.slug)}"${isChecked(f.brands, b.slug)}>
                      <span>${escapeHtml(b.name)}</span>
                      <span class="check-count">${count !== '' ? count : escapeHtml(b.countryCode)}</span>
                    </label>`;
                  })
                  .join('')}
              </div>
            </details>

            <!-- CUSTOMIZABLE ADVANCED FILTERS -->
            <div class="filter-customizer-wrap">
              <button type="button" class="btn btn-secondary btn-sm btn-block" id="customize-filters-btn" aria-expanded="false" aria-controls="filter-customizer-panel">
                Personalizează filtrele (+)
              </button>
              <div class="filter-customizer-panel" id="filter-customizer-panel" hidden>
                <div class="filter-customizer-hint">Alege ce filtre suplimentare vrei să vezi în sidebar:</div>
                <div class="check-list">
                  ${ADVANCED_FILTER_OPTIONS.map((opt) => {
                    const active = hasAnyField(opt.fields);
                    return `<label class="check-item">
                      <input type="checkbox" data-toggle-filter="${escapeHtml(opt.key)}"${active ? ' checked' : ''}>
                      <span>${escapeHtml(opt.label)}</span>
                    </label>`;
                  }).join('')}
                </div>
              </div>
            </div>

            <details class="filter-group filter-group-advanced" data-advanced-filter="power"${hasAnyField(['minPowerHp', 'maxPowerHp', 'minPowerKw', 'maxPowerKw']) ? ' open' : ' hidden'}>
              <summary>Putere (CP)</summary>
              ${renderDualSlider({
                nameMin: 'minPowerHp',
                nameMax: 'maxPowerHp',
                min: 35,
                max: 350,
                inputMin: 35,
                inputMax: 750,
                step: 5,
                unit: 'CP',
                valMin: f.minPowerHp,
                valMax: f.maxPowerHp,
              })}
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="consumption"${hasAnyField(['minConsumption', 'maxConsumption']) ? ' open' : ' hidden'}>
              <summary>Consum mixt (l/100km)</summary>
              ${renderDualSlider({
                nameMin: 'minConsumption',
                nameMax: 'maxConsumption',
                min: 1.5,
                max: 18,
                step: 0.2,
                unit: 'l',
                valMin: f.minConsumption,
                valMax: f.maxConsumption,
              })}
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="reliability"${hasAnyField(['minReliability', 'maxReliability']) ? ' open' : ' hidden'}>
              <summary>Fiabilitate (0–100)</summary>
              ${renderDualSlider({
                nameMin: 'minReliability',
                nameMax: 'maxReliability',
                min: 30,
                max: 100,
                step: 1,
                unit: '/100',
                valMin: f.minReliability,
                valMax: f.maxReliability,
              })}
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="ratio"${hasAnyField(['minRatio', 'maxRatio']) ? ' open' : ' hidden'}>
              <summary>Raport putere/greutate (kW/kg)</summary>
              ${renderDualSlider({
                nameMin: 'minRatio',
                nameMax: 'maxRatio',
                min: 0.015,
                max: 0.22,
                inputMin: 0.01,
                inputMax: 0.45,
                step: 0.001,
                unit: 'kW/kg',
                valMin: f.minRatio,
                valMax: f.maxRatio,
                mark: 0.075,
                markLabel: 'Limită 0,075',
              })}
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="displacement"${hasAnyField(['minCc', 'maxCc']) ? ' open' : ' hidden'}>
              <summary>Cilindree (cm³)</summary>
              ${renderDualSlider({
                nameMin: 'minCc',
                nameMax: 'maxCc',
                min: 0,
                max: 6000,
                step: 50,
                unit: 'cm³',
                valMin: f.minCc,
                valMax: f.maxCc,
              })}
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"minCc":"","maxCc":"1200"}'>≤ 1.200</button>
                <button type="button" class="mini-pill" data-quick-set='{"minCc":"","maxCc":"1600"}'>≤ 1.600</button>
                <button type="button" class="mini-pill" data-quick-set='{"minCc":"","maxCc":"2000"}'>≤ 2.000</button>
              </div>
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="weight"${hasAnyField(['minWeight', 'maxWeight']) ? ' open' : ' hidden'}>
              <summary>Greutate proprie (kg)</summary>
              ${renderDualSlider({
                nameMin: 'minWeight',
                nameMax: 'maxWeight',
                min: 600,
                max: 2800,
                step: 25,
                unit: 'kg',
                valMin: f.minWeight,
                valMax: f.maxWeight,
              })}
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="dimensions"${hasAnyField(['minLength', 'maxLength', 'maxWidth', 'maxHeight']) ? ' open' : ' hidden'}>
              <summary>Lungime mașină (mm)</summary>
              ${renderDualSlider({
                nameMin: 'minLength',
                nameMax: 'maxLength',
                min: 2600,
                max: 5300,
                step: 50,
                unit: 'mm',
                valMin: f.minLength,
                valMax: f.maxLength,
              })}
              <div class="quick-bracket-row">
                <button type="button" class="mini-pill" data-quick-set='{"minLength":"","maxLength":"4050"}'>≤ 4,05 m</button>
                <button type="button" class="mini-pill" data-quick-set='{"minLength":"","maxLength":"4300"}'>≤ 4,30 m</button>
              </div>
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="phase"${f.phase && f.phase !== 'all' ? ' open' : ' hidden'}>
              <summary>Facelift / Non-Facelift</summary>
              <div class="segmented-control">
                <label><input type="radio" name="phase" value="all"${!f.phase || f.phase === 'all' ? ' checked' : ''}><span>Toate</span></label>
                <label><input type="radio" name="phase" value="pre_facelift"${f.phase === 'pre_facelift' ? ' checked' : ''}><span>Non-Facelift</span></label>
                <label><input type="radio" name="phase" value="facelift"${f.phase === 'facelift' ? ' checked' : ''}><span>Facelift</span></label>
              </div>
            </details>

            <details class="filter-group filter-group-advanced" data-advanced-filter="country"${hasAnyField(['countries']) ? ' open' : ' hidden'}>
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

            <details class="filter-group filter-group-advanced" data-advanced-filter="euro"${hasAnyField(['euro']) ? ' open' : ' hidden'}>
              <summary>Normă Euro</summary>
              <div class="check-list">
                ${['Euro 6', 'Euro 5', 'Euro 4', 'Euro 3', 'Euro 2', 'Electric']
                  .map(
                    (euro) => `<label class="check-item">
                      <input type="checkbox" name="euro" value="${escapeHtml(euro)}"${isChecked(f.euro, euro)}>
                      <span>${escapeHtml(euro)}</span>
                    </label>`
                  )
                  .join('')}
              </div>
            </details>

            <noscript>
              <button type="submit" class="btn btn-primary btn-block" style="margin-top:12px;">Aplică filtrele</button>
            </noscript>
          </form>
        </aside>

        <div class="catalog-main">
          <div class="sort-bar">
            <div class="results-summary" id="results-summary">
              <strong>${fmtNum(result.totalModels)}</strong> modele <span class="results-sub">(${fmtNum(result.totalMatchingTrims)} motorizări)</span>
            </div>

            <div class="catalog-toolbar-right">
              <div class="view-mode-toggle" id="view-mode-toggle" role="group" aria-label="Mod de afișare carduri">
                <button type="button" class="view-mode-btn is-active" data-view-mode="simple" aria-pressed="true">Mod Simplu</button>
                <button type="button" class="view-mode-btn" data-view-mode="tech" aria-pressed="false">Mod Tehnic</button>
              </div>

              <div class="sort-controls">
                <label for="catalog-sort">Sortare:</label>
                <select id="catalog-sort" name="sort" form="filter-form">
                  ${sortOptionsHtml}
                </select>
              </div>
            </div>
          </div>

          <div class="models-grid" id="models-grid">
            ${
              result.models.length > 0
                ? result.models.map((m) => renderModelCard(m)).join('')
                : `<div class="empty-state">
                    <h3>Niciun model nu corespunde acestor filtre</h3>
                    <p>Încearcă să mărești puțin bugetul sau să scoți un filtru ca să vezi mai multe opțiuni potrivite.</p>
                    <a href="${escapeHtml(basePath)}" class="btn btn-primary">Resetează filtrele</a>
                  </div>`
            }
          </div>

          ${renderPagination(result.pagination, basePath, f)}
        </div>
      </div>
    </div>
  </section>`;
}

/**
 * 2B. INTERACTIVE CAR MAP PAGE (/harta)
 */
export function renderMapPage({ stats, bodyTypes, fuelTypes }) {
  const axisOptions = [
    { value: 'price', label: 'Preț mediu (€)' },
    { value: 'reliability', label: 'Fiabilitate (0–100)' },
    { value: 'consumption', label: 'Consum (l/100km)' },
    { value: 'year', label: 'An fabricație' },
    { value: 'recommended', label: 'Scor recomandat (0–100)' },
    { value: 'popularity', label: 'Popularitate în România' },
    { value: 'ratio', label: 'Raport kW/kg' },
    { value: 'powerHp', label: 'Putere maximă legală (CP)' },
    { value: 'lengthMm', label: 'Lungime (mm)' },
  ];

  const renderAxisOptions = (selected) =>
    axisOptions
      .map(
        (o) =>
          `<option value="${escapeHtml(o.value)}"${o.value === selected ? ' selected' : ''}>${escapeHtml(o.label)}</option>`
      )
      .join('');

  return `
  <section class="section-sm car-map-page">
    <div class="container">
      ${renderBreadcrumbs([
        { name: 'Acasă', url: '/' },
        { name: 'Harta Mașinilor' },
      ])}

      <div class="car-map-header">
        <div>
          <h1>Harta Mașinilor — descoperă vizual ce ți se potrivește</h1>
          <p class="section-subtitle">Compară toate cele ${fmtNum(stats.totalModels)} modele din România pe un grafic interactiv după preț, fiabilitate, consum, an și limita legală.</p>
        </div>
        <a href="/masini" class="btn btn-secondary btn-sm">Înapoi la catalog</a>
      </div>

      <div class="car-map-presets" role="group" aria-label="Preseturi rapide hartă">
        <button type="button" class="preset-chip is-active" data-map-preset="value">Ieftine &amp; Fiabile</button>
        <button type="button" class="preset-chip" data-map-preset="eco">Buget vs Consum</button>
        <button type="button" class="preset-chip" data-map-preset="modern">Vechime vs Fiabilitate</button>
        <button type="button" class="preset-chip" data-map-preset="power">Preț vs Limită legală</button>
      </div>

      <div class="car-map-controls-bar card">
        <div class="car-map-axes">
          <div class="map-control-field">
            <label for="map-x">Axa orizontală (X)</label>
            <select id="map-x">${renderAxisOptions('price')}</select>
          </div>
          <div class="map-control-field">
            <label for="map-y">Axa verticală (Y)</label>
            <select id="map-y">${renderAxisOptions('reliability')}</select>
          </div>
          <div class="map-control-field">
            <label for="map-size">Mărime punct</label>
            <select id="map-size">
              <option value="popularity" selected>Popularitate</option>
              <option value="recommended">Scor recomandat</option>
              <option value="trunk">Portbagaj (l)</option>
              <option value="uniform">Uniformă</option>
            </select>
          </div>
          <div class="map-control-field">
            <label for="map-color">Culoare după</label>
            <select id="map-color">
              <option value="legal" selected>Status legal</option>
              <option value="fuel">Combustibil</option>
              <option value="body">Caroserie</option>
              <option value="era">An / Generație</option>
            </select>
          </div>
        </div>

        <div class="car-map-filters">
          <label class="map-checkbox-pill">
            <input type="checkbox" id="map-only-legal" checked>
            <span>Doar modele legale</span>
          </label>

          <select id="map-max-price" aria-label="Buget maxim">
            <option value="">Orice buget</option>
            <option value="2500">≤ 2.500 €</option>
            <option value="4000">≤ 4.000 €</option>
            <option value="5000">≤ 5.000 €</option>
            <option value="8000">≤ 8.000 €</option>
            <option value="10000">≤ 10.000 €</option>
            <option value="15000">≤ 15.000 €</option>
            <option value="20000">≤ 20.000 €</option>
            <option value="30000">≤ 30.000 €</option>
            <option value="50000">≤ 50.000 €</option>
            <option value="100000">≤ 100.000 €</option>
          </select>

          <select id="map-min-year" aria-label="An minim">
            <option value="">Orice an</option>
            <option value="1995">1995+</option>
            <option value="2000">2000+</option>
            <option value="2005">2005+</option>
            <option value="2010">2010+</option>
            <option value="2014">2014+</option>
            <option value="2017">2017+</option>
            <option value="2020">2020+</option>
            <option value="2023">2023+</option>
          </select>

          <select id="map-fuel" aria-label="Combustibil">
            <option value="">Toți combustibilii</option>
            ${(fuelTypes || [])
              .map(
                (ft) =>
                  `<option value="${escapeHtml(ft.slug || ft.id)}">${escapeHtml(ft.label || ft.name)}</option>`
              )
              .join('')}
          </select>

          <select id="map-body" aria-label="Tip caroserie">
            <option value="">Toate caroseriile</option>
            ${(bodyTypes || [])
              .map(
                (bt) =>
                  `<option value="${escapeHtml(bt.slug || bt.id)}">${escapeHtml(bt.label || bt.name)}</option>`
              )
              .join('')}
          </select>

          <select id="map-transmission" aria-label="Cutie de viteze">
            <option value="">Orice cutie</option>
            <option value="manuala">Manuală</option>
            <option value="automata">Automată</option>
          </select>

          <input type="search" id="map-search" placeholder="Evidențiază pe hartă (ex: Golf, Dacia, Porsche)..." autocomplete="off">
        </div>
      </div>

      <div class="car-map-workspace">
        <div class="car-map-stage card" id="car-map-stage">
          <div class="car-map-stage-bar">
            <span class="car-map-count" id="map-count">Se încarcă modelele pe hartă...</span>
            <div class="car-map-zoom-controls" role="group" aria-label="Zoom hartă">
              <button type="button" class="btn btn-secondary btn-sm map-zoom-box-btn" id="map-zoom-box" aria-pressed="false" title="Trage un dreptunghi pe hartă pentru zoom exact (sau ține Shift + drag)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="2" stroke-dasharray="3 2"></rect><circle cx="17" cy="17" r="3"></circle><path d="m21 21-1.8-1.8"></path></svg>
                <span>Zonă</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm map-zoom-step-btn" id="map-zoom-out" aria-label="Micșorează zoom" title="Micșorează (−)" disabled>−</button>
              <span class="map-zoom-level" id="map-zoom-level" aria-live="polite">1,0×</span>
              <button type="button" class="btn btn-secondary btn-sm map-zoom-step-btn" id="map-zoom-in" aria-label="Mărește zoom" title="Mărește (+)">+</button>
              <button type="button" class="btn btn-ghost btn-sm" id="map-zoom-reset" disabled>Resetează</button>
            </div>
          </div>

          <div class="car-map-canvas-wrap">
            <canvas id="car-map-canvas" aria-label="Harta interactivă a mașinilor pentru începători"></canvas>
          </div>

          <div class="car-map-legend" id="map-legend" aria-live="polite"></div>
        </div>

        <aside class="car-map-preview card" id="map-preview-card" aria-live="polite">
          <div class="map-preview-empty">
            <h3>Alege un model de pe hartă</h3>
            <p>Trece cu mouse-ul sau apasă pe orice punct pentru a vedea fotografia mașinii, scorurile, consumul și motoarele legale.</p>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
}

/**
 * 3. MODEL DETAIL PAGE (/masina/:slug)
 */
export function renderModelDetailPage({ model, sortedTrims, selectedTrim, tco, similarModels }) {
  const dims = model.dimensions || {};
  const bestStatus = getModelBestStatus(model);
  const bodyVariants = Array.isArray(model.bodyVariants) ? model.bodyVariants : [];
  const hasMultipleBodies = bodyVariants.length > 1;
  const hasFacelift = Boolean(model.hasFacelift && model.facelift);
  const preFlCount = sortedTrims.filter((t) => t.phase === 'pre_facelift' || t.phase === 'both').length;
  const flCount = sortedTrims.filter((t) => t.phase === 'facelift' || t.phase === 'both').length;

  const radialMeta = {
    consumption: selectedTrim?.consumption ?? model.bestCompliantConsumption,
    unit: selectedTrim?.consumptionUnit || 'l/100km',
    price: selectedTrim?.avgPriceEur ?? model.avgPriceEur,
    ratio: selectedTrim?.powerToWeight ?? model.minRatio,
  };

  const renderPhasePill = (trim) => {
    if (!hasFacelift || !trim.phaseLabel) return '';
    const cls =
      trim.phase === 'pre_facelift'
        ? 'phase-pill-pre'
        : trim.phase === 'facelift'
          ? 'phase-pill-fl'
          : 'phase-pill-both';
    return `<span class="phase-pill ${cls}">${escapeHtml(trim.phaseLabel)}</span>`;
  };

  const trimsRows = sortedTrims
    .map((trim) => {
      const isSelected = trim.id === selectedTrim.id;
      const st = trim.legalStatus?.status || 'legal';
      const ccLabel = trim.displacementCc > 0 ? `${fmtNum(trim.displacementCc, 0)} cm³` : 'Electric';

      return `<tr class="trim-row${isSelected ? ' is-active' : ''}" data-trim-id="${escapeHtml(trim.id)}" data-status="${escapeHtml(st)}" data-phase="${escapeHtml(trim.phase || 'single')}">
        <td>
          <div class="trim-name-head">
            <span class="trim-name-main">${escapeHtml(trim.name)}</span>
            ${renderPhasePill(trim)}
          </div>
          <span class="trim-name-sub">${escapeHtml(trim.fuelLabel)} · ${ccLabel} · ${escapeHtml(trim.transmission)} · ${escapeHtml(trim.euroNorm)}${trim.years ? ` · ${escapeHtml(trim.years)}` : ''}</span>
          ${trim.notes ? `<span class="trim-name-sub trim-note">${escapeHtml(trim.notes)}</span>` : ''}
        </td>
        <td class="num-cell">${renderPowerCellHtml(trim)}</td>
        <td class="num-cell">${fmtNum(trim.weightKg, 0)} kg</td>
        <td>
          <div class="num-cell" style="font-weight:700; margin-bottom:4px;">${fmtNum(trim.powerToWeight, 4)} kW/kg</div>
          ${statusBadge(trim.legalStatus, true)}
        </td>
        <td class="num-cell">${fmtNum(trim.consumption, 1)} ${escapeHtml(trim.consumptionUnit || 'l/100km')}</td>
        <td class="num-cell">${fmtPrice(trim.avgPriceEur)}</td>
        <td>
          <div class="score-bar-inline">
            <span class="num-cell" style="font-weight:700;">${trim.scores?.recommended ?? 0}</span>
            <span class="score-bar-track"><span class="score-bar-fill" style="width:${trim.scores?.recommended ?? 0}%"></span></span>
          </div>
          <span class="trim-name-sub">Fiabilitate: ${trim.scores?.reliability ?? 0}/100</span>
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
        { name: 'Mașini', url: '/masini' },
        { name: model.brand, url: `/marca/${model.brandSlug}` },
        { name: model.fullName },
      ])}

      ${
        model.compliantTrimsCount === 0
          ? `<div class="zero-legal-banner zero-legal-${escapeHtml(bestStatus.status)}" role="status">
              <div class="zero-legal-copy">
                <strong>${
                  bestStatus.status === 'fine_only'
                    ? 'Atenție: niciun motor de pe acest model nu se încadrează sub 0,075 kW/kg (zonă amendă)'
                    : 'Model interzis șoferilor începători — toate motoarele depășesc pragul legal'
                }</strong>
                <p>${
                  bestStatus.status === 'fine_only'
                    ? 'Cea mai blândă motorizare intră în marja de amendă (0,0751 – 0,0820 kW/kg, fără suspendare), iar cele mai puternice aduc suspendarea permisului 90 de zile.'
                    : 'Toate motorizările acestui model depășesc 0,0820 kW/kg și atrag amendă 1.946 – 4.325 lei + suspendarea permisului 90 de zile pentru șoferii cu sub 2 ani experiență.'
                }</p>
              </div>
              <a href="#similar-legal-models" class="btn btn-secondary btn-sm">Vezi alternative legale ↓</a>
            </div>`
          : ''
      }

      <div class="detail-hero card">
        <div class="detail-hero-grid">
          <div class="detail-hero-main">
            <div class="detail-photo-wrap">
              ${renderCarPhoto(model.imageUrl, model.fullName, model.brand, model.name, 'detail-photo')}
              <span class="photo-pill ${bestStatus.pillClass}">${escapeHtml(bestStatus.pillText)}</span>
            </div>

            <div class="detail-badges-row">
              <a href="/marca/${escapeHtml(model.brandSlug)}" class="badge badge-neutral">${escapeHtml(model.brand)} · ${escapeHtml(model.country)}</a>
              <a href="/caroserie/${escapeHtml(model.bodyType)}" class="badge badge-neutral">${escapeHtml(model.bodySummaryLabel || model.bodyLabel)}</a>
              ${
                model.phaseBadge
                  ? `<span class="badge ${model.phaseKey === 'facelift' ? 'badge-brand' : 'badge-neutral'}">${escapeHtml(model.phaseBadge)}</span>`
                  : ''
              }
              ${
                model.siblingSlug
                  ? `<a href="/masina/${escapeHtml(model.siblingSlug)}" class="badge sibling-phase-badge">${model.phaseKey === 'facelift' ? '← Vezi varianta Non-Facelift' : `Vezi varianta Facelift (${escapeHtml(model.faceliftYear)}) →`}</a>`
                  : ''
              }
              ${
                model.compliantTrimsCount > 0
                  ? `<span class="badge badge-legal">${model.compliantTrimsCount} din ${model.totalTrimsCount} motoare legale</span>`
                  : `<span class="badge badge-fine_only">0 motoare legale · opțiuni la limită (amendă)</span>`
              }
            </div>

            <h1>${escapeHtml(model.fullName)}</h1>
            <p class="detail-subtitle">
              ${escapeHtml(model.generation)} · Preț mediu în România: <strong>${fmtPrice(model.minPriceEur)} – ${fmtPrice(model.maxPriceEur)}</strong>
            </p>
            <p class="detail-summary">${escapeHtml(model.summary)}</p>

            ${
              hasMultipleBodies
                ? `<div class="body-switcher-box" id="detail-body-switcher" role="group" aria-label="Variante de caroserie disponibile">
                    <div class="body-switcher-head">
                      <strong>Variante de caroserie disponibile (${bodyVariants.length}):</strong>
                      <span class="body-switcher-hint" id="detail-body-note">Schimbă caroseria ca să vezi greutatea reală și raportul kW/kg recalculat pe fiecare motor.</span>
                    </div>
                    <div class="body-switcher-pills">
                      ${bodyVariants
                        .map((v, idx) => {
                          const weightTag =
                            v.weightDeltaKg > 0
                              ? `+${v.weightDeltaKg} kg`
                              : v.weightDeltaKg < 0
                                ? `${v.weightDeltaKg} kg`
                                : 'Bază';
                          return `<button type="button" class="body-variant-btn${idx === 0 ? ' is-active' : ''}" data-body-variant-idx="${idx}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
                            <span class="body-variant-name">${escapeHtml(v.label)}</span>
                            <span class="body-variant-meta">${fmtNum(v.trunkLiters, 0)} l · ${escapeHtml(weightTag)}</span>
                          </button>`;
                        })
                        .join('')}
                    </div>
                  </div>`
                : ''
            }

            <div class="detail-dims-grid">
              <div><span class="dim-item-label">Lungime</span><span class="dim-item-val" id="detail-dim-length">${fmtNum(dims.lengthMm, 0)} mm</span></div>
              <div><span class="dim-item-label">Lățime</span><span class="dim-item-val">${fmtNum(dims.widthMm, 0)} mm</span></div>
              <div><span class="dim-item-label">Înălțime</span><span class="dim-item-val">${fmtNum(dims.heightMm, 0)} mm</span></div>
              <div><span class="dim-item-label">Ampatament</span><span class="dim-item-val">${fmtNum(dims.wheelbaseMm, 0)} mm</span></div>
              <div><span class="dim-item-label">Portbagaj</span><span class="dim-item-val" id="detail-dim-trunk">${fmtNum(dims.trunkLiters, 0)} l</span></div>
            </div>

            <div class="verdict-box">
              <strong>Pe scurt pentru un începător:</strong> ${escapeHtml(model.beginnerVerdict)}
            </div>
          </div>

          <div class="detail-radar-panel">
            <div class="detail-radar-head">
              <span class="eyebrow-text">Scoruri pe 5 criterii (0–100)</span>
              <strong id="detail-radar-caption">${escapeHtml(selectedTrim.name)}</strong>
            </div>

            <div id="detail-radial-chart" class="radial-chart-wrap radial-size-large" data-radial-size="large" data-radial-show-scores="true" data-radial-label="${escapeHtml(selectedTrim.name)}" data-radial-scores="${safeJsonAttr(selectedTrim.scores || model.scores)}" data-radial-meta="${safeJsonAttr(radialMeta)}">
              ${renderSsrRadialSvg(selectedTrim.scores || model.scores, 'large')}
            </div>

            <div class="radar-legend" id="detail-radar-legend">
              <span class="radar-legend-item"><span class="radar-legend-swatch" style="background:#1D4ED8;"></span> Motor selectat</span>
              <span class="radar-legend-item"><span class="radar-legend-swatch" style="background:#EA580C;"></span> Media modelului</span>
            </div>
            <p class="detail-radar-hint">
              Apasă pe orice motorizare din tabelul de mai jos ca să actualizezi graficul și costul anual.
            </p>
          </div>
        </div>

        ${
          hasFacelift && model.siblingSlug
            ? `<div class="facelift-compare-card" aria-label="Comparație Non-Facelift vs Facelift">
                <div class="facelift-col facelift-col-pre${model.phaseKey === 'pre_facelift' ? ' is-current' : ''}">
                  <div class="facelift-col-head">
                    <span class="phase-pill phase-pill-pre">${model.phaseKey === 'pre_facelift' ? 'Pagina curentă · Non-Facelift' : 'Non-Facelift'}</span>
                    <strong>${escapeHtml(model.facelift.preLabel)}</strong>
                  </div>
                  <p>${escapeHtml(model.facelift.preSummary)}</p>
                  ${
                    model.phaseKey === 'facelift'
                      ? `<a href="/masina/${escapeHtml(model.siblingSlug)}" class="facelift-sibling-cta">← Deschide varianta Non-Facelift (poze &amp; motoare proprii)</a>`
                      : ''
                  }
                </div>
                <div class="facelift-col facelift-col-fl${model.phaseKey === 'facelift' ? ' is-current' : ''}">
                  <div class="facelift-col-head">
                    <span class="phase-pill phase-pill-fl">${model.phaseKey === 'facelift' ? `Pagina curentă · Facelift (${escapeHtml(model.faceliftYear)})` : `Facelift (${escapeHtml(model.faceliftYear)})`}</span>
                    <strong>${escapeHtml(model.facelift.flLabel)}</strong>
                  </div>
                  <p>${escapeHtml(model.facelift.flSummary)}</p>
                  ${
                    model.phaseKey === 'pre_facelift'
                      ? `<a href="/masina/${escapeHtml(model.siblingSlug)}" class="facelift-sibling-cta">Deschide varianta Facelift ${escapeHtml(model.faceliftYear)} (poze &amp; motoare proprii) →</a>`
                      : ''
                  }
                </div>
              </div>`
            : ''
        }

        <div class="pros-cons-grid">
          <div class="pros-box">
            <h3>Ce ne place la el</h3>
            <ul>${(model.pros || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          </div>
          <div class="cons-box">
            <h3>La ce să fii atent</h3>
            <ul>${(model.cons || []).map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>

      <section class="trims-section" aria-labelledby="trims-heading">
        <div class="trims-toolbar">
          <div>
            <h2 id="trims-heading">Motoare disponibile pe ${escapeHtml(model.fullName)}</h2>
            <p class="section-subtitle" id="trims-active-variant-sub">
              ${
                hasMultipleBodies
                  ? `Caroserie activă: <strong>${escapeHtml(bodyVariants[0].label)}</strong> · Apasă pe orice variantă de mai sus pentru recalculare kW/kg.`
                  : 'Apasă pe un rând pentru a vedea scorul și costul anual estimat al acelui motor.'
              }
            </p>
          </div>

          <div class="trims-toolbar-controls">
            <div class="trims-filter-pills" role="group" aria-label="Filtrare motorizări">
              <button type="button" class="filter-chip is-active" data-trims-filter="all">Toate (${model.totalTrimsCount})</button>
              <button type="button" class="filter-chip" data-trims-filter="legal" id="trims-legal-count-btn">Doar legale (${model.compliantTrimsCount})</button>
            </div>
            <div class="sort-controls">
              <label for="trims-sort">Ordonează:</label>
              <select id="trims-sort">
                <option value="recommended">Recomandate</option>
                <option value="popular">Populare</option>
                <option value="reliable">Fiabile</option>
                <option value="consumption">Consum mic</option>
                <option value="price_asc">Preț crescător</option>
                <option value="ratio_asc">Raport kW/kg (cel mai sigur)</option>
                <option value="ratio_desc">Raport kW/kg (cel mai dinamic)</option>
              </select>
            </div>
          </div>
        </div>

        <div class="table-scroll">
          <table class="spec-table" id="trims-table">
            <thead>
              <tr>
                <th>Motorizare</th>
                <th>Putere</th>
                <th>Greutate</th>
                <th>Status &amp; Raport</th>
                <th>Consum mixt</th>
                <th>Preț mediu</th>
                <th>Scor</th>
                <th>Compară</th>
              </tr>
            </thead>
            <tbody id="trims-list">
              ${trimsRows}
            </tbody>
          </table>
        </div>
      </section>

      <section class="tco-panel card" id="tco-calculator" aria-labelledby="tco-heading">
        <div class="tco-header">
          <div>
            <span class="eyebrow-text">Cât te costă să o întreții pe an</span>
            <h2 id="tco-heading">Impozit 2026 + RCA începător + Combustibil</h2>
          </div>
          <span class="badge badge-neutral" id="tco-trim-name">${escapeHtml(selectedTrim.name)}</span>
        </div>

        <div class="tco-grid">
          <div class="tco-controls">
            <div class="slider-field">
              <label for="tco-km"><span>Câți km mergi pe an?</span><span class="num-cell" id="tco-km-val">10.000 km/an</span></label>
              <input type="range" id="tco-km" min="4000" max="30000" step="1000" value="10000">
            </div>

            <div class="slider-field">
              <label for="tco-surcharge"><span>Cotă adițională impozit local</span><span class="num-cell" id="tco-surcharge-val">0%</span></label>
              <input type="range" id="tco-surcharge" min="0" max="50" step="5" value="0">
            </div>

            <div>
              <label class="filter-label" for="tco-city">Oraș (pentru estimarea RCA la &lt; 30 ani)</label>
              <select id="tco-city" class="select">
                <option value="mic">Oraș mic / rural</option>
                <option value="mediu" selected>Oraș mare / reședință de județ</option>
                <option value="bucuresti_ilfov">București / Ilfov</option>
              </select>
            </div>
          </div>

          <div class="tco-breakdown">
            <div class="tco-line">
              <div>
                <strong>Impozit auto anual</strong>
                <div class="trim-name-sub" id="tco-impozit-note">${escapeHtml(tco.impozitDetail?.note || '')}</div>
              </div>
              <span class="num-cell" style="font-weight:700;" id="tco-impozit">${fmtLei(tco.impozitLei)}</span>
            </div>

            <div class="tco-line">
              <div>
                <strong>RCA orientativ (clasa B0, &lt; 30 ani)</strong>
                <div class="trim-name-sub">Estimare pe 12 luni</div>
              </div>
              <span class="num-cell" style="font-weight:700;" id="tco-rca">${fmtLei(tco.rcaMinLei)} – ${fmtLei(tco.rcaMaxLei)}</span>
            </div>

            <div class="tco-line">
              <div>
                <strong>Combustibil / Energie</strong>
                <div class="trim-name-sub" id="tco-fuel-note">${fmtNum(selectedTrim.consumption, 1)} ${escapeHtml(selectedTrim.consumptionUnit)} × ${fmtNum(tco.fuelUnitPrice, 2)} ${escapeHtml(tco.fuelPriceLabel)}</div>
              </div>
              <span class="num-cell" style="font-weight:700;" id="tco-fuel">${fmtLei(tco.fuelCostLei)}</span>
            </div>

            <div class="tco-total">
              <div>
                <strong>Total anual estimat</strong>
                <div class="trim-name-sub" id="tco-monthly">~ ${fmtLei(tco.monthlyMidLei)} / lună</div>
              </div>
              <span class="tco-total-val" id="tco-total">${fmtLei(tco.totalMidLei)}</span>
            </div>

            <p class="tco-disclaimer" id="tco-disclaimer">${escapeHtml(tco.rcaDisclaimer)}</p>
          </div>
        </div>
      </section>

      ${
        similarModels.length > 0
          ? `<section class="section-sm" id="similar-legal-models" style="padding-bottom:0;">
              <div class="section-header">
                <div>
                  <h2>Alternative legale similare cu ${escapeHtml(model.fullName)}</h2>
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
        { name: 'Verifică talon' },
      ])}

      <div class="section-header" style="margin-bottom:20px;">
        <div>
          <h1>Verifică după talon dacă ai voie să conduci mașina</h1>
          <p class="section-subtitle">
            Scrie puterea din rubrica <strong>P.2 (kW)</strong> și greutatea proprie din <strong>CIV (kg)</strong>. Primești imediat verdictul și alternative legale din aceeași clasă.
          </p>
        </div>
      </div>

      ${renderCalculatorWidget({ kw: initialCalc.powerKw, weight: initialCalc.weightKg, mode: 'full', calc: initialCalc })}

      <section class="section-sm">
        <div class="card card-pad">
          <h2>Tabel rapid: Greutate mașină → Câți cai putere ai voie</h2>
          <p class="section-subtitle" style="margin-bottom:16px;">
            Cu cât mașina este mai grea, cu atât poți conduce legal un motor mai puternic.
          </p>
          <div class="table-scroll">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>Greutate proprie (kg)</th>
                  <th>Putere maximă legală (kW)</th>
                  <th>Aproximativ în CP</th>
                  <th>Zonă amendă fără suspendare</th>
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
                      <td class="num-cell"><strong>${fmtNum(w, 0)} kg</strong></td>
                      <td class="num-cell status-text-legal"><strong>≤ ${maxKwLegal} kW</strong></td>
                      <td class="num-cell">~ ${maxHpLegal} CP</td>
                      <td class="num-cell status-text-warn">${maxKwLegal + 1} – ${maxKwFine} kW (~${maxHpFine} CP)</td>
                      <td class="num-cell status-text-danger">&gt; ${maxKwFine} kW</td>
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
            <h2>Mașini legale apropiate de calculul tău</h2>
          </div>
          <a href="/masini?legal=legal" class="btn btn-secondary btn-sm">Vezi toate mașinile →</a>
        </div>
        <div class="models-grid" id="calc-similar-cars">
          ${similarTrims
            .map(
              (t) => `<article class="card similar-trim-card">
                <a href="/masina/${escapeHtml(t.modelSlug)}" class="car-photo-wrap car-photo-wrap-sm">
                  ${renderCarPhoto(t.imageUrl, t.fullName, t.brand, t.modelName)}
                  <span class="photo-pill photo-pill-legal">Legală</span>
                </a>
                <div class="similar-trim-body">
                  <div class="model-card-meta">${escapeHtml(t.brand)} · ${escapeHtml(t.bodyLabel)}</div>
                  <h3 class="model-card-title"><a href="/masina/${escapeHtml(t.modelSlug)}">${escapeHtml(t.fullName)}</a></h3>
                  <div class="similar-trim-engine">${escapeHtml(t.name)}</div>
                  <div class="similar-trim-specs">
                    <div><span>Putere</span><strong>${t.powerHp} CP (${t.powerKw} kW)</strong></div>
                    <div><span>Raport</span><strong>${fmtNum(t.powerToWeight, 4)}</strong></div>
                    <div><span>Preț</span><strong>${fmtPrice(t.avgPriceEur)}</strong></div>
                  </div>
                  <div class="similar-trim-actions">
                    <a href="/masina/${escapeHtml(t.modelSlug)}" class="btn btn-secondary btn-sm">Detalii</a>
                    <button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(t.id)}" data-trim-label="${escapeHtml(`${t.fullName} ${t.name}`)}">+ Compară</button>
                  </div>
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
  const seriesColors = ['#1D4ED8', '#059669', '#EA580C'];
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
        <div class="compare-slot-top">
          <span class="compare-slot-tag" style="color:${seriesColors[idx]};">Mașina ${idx + 1}</span>
          ${item ? statusBadge(item.trim.legalStatus, true) : '<span class="badge badge-neutral">Gol</span>'}
        </div>
        ${
          item
            ? `<div class="compare-slot-media">
                ${renderCarPhoto(item.trim.imageUrl, item.trim.fullName, item.trim.brand, item.trim.modelName, 'compare-slot-photo')}
              </div>
              <div class="compare-slot-info">
                <strong>${escapeHtml(item.trim.fullName)}</strong>
                <span>${escapeHtml(item.trim.name)}</span>
              </div>`
            : `<div class="compare-slot-info"><span class="muted-text">Selectează o motorizare</span></div>`
        }
        <div class="compare-picker-wrap">
          <input type="search" class="input compare-slot-search" data-slot="${idx}" placeholder="Caută și schimbă mașina..." autocomplete="off">
        </div>
      </div>`;
    })
    .join('');

  return `
  <section class="section-sm">
    <div class="container">
      ${renderBreadcrumbs([
        { name: 'Acasă', url: '/' },
        { name: 'Compară mașini' },
      ])}

      <div class="section-header" style="margin-bottom:20px;">
        <div>
          <h1>Compară până la 3 mașini față în față</h1>
          <p class="section-subtitle">Vezi diferențele de preț, consum, fiabilitate, cost anual și status legal pe același ecran.</p>
        </div>
      </div>

      <div id="compare-app">
        <div class="compare-slots-grid" id="compare-slots">
          ${slotsHtml}
        </div>

        <div class="compare-visual-grid card">
          <div class="compare-radar-col">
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
            <h2>Rezumat rapid</h2>
            <div class="compare-highlights-grid">
              ${initialItems
                .map(
                  (it, idx) => `<div class="compare-highlight-card" style="border-left-color:${seriesColors[idx]};">
                    <div class="compare-highlight-title">${escapeHtml(it.trim.fullName)}</div>
                    <div class="compare-highlight-sub">${escapeHtml(it.trim.name)}</div>
                    <div class="compare-highlight-stats">
                      <div>Preț mediu: <strong>${fmtPrice(it.trim.avgPriceEur)}</strong></div>
                      <div>Cost anual: <strong>${fmtLei(it.tco.totalMidLei)}</strong></div>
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
                  <th>Criteriu</th>
                  ${initialItems
                    .map(
                      (it) =>
                        `<th><a href="/masina/${escapeHtml(it.trim.modelSlug)}">${escapeHtml(it.trim.fullName)}</a><br><span class="th-sub">${escapeHtml(it.trim.name)}</span></th>`
                    )
                    .join('')}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Status legal începători</strong></td>
                  ${initialItems.map((it) => `<td>${statusBadge(it.trim.legalStatus, false)}</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Raport putere / greutate</strong></td>
                  ${initialItems.map((it) => `<td class="num-cell"><strong>${fmtRatio(it.trim.powerToWeight)}</strong></td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Putere motor</strong></td>
                  ${initialItems.map((it) => `<td class="num-cell">${it.trim.powerHp} CP (${it.trim.powerKw} kW)</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Greutate proprie</strong></td>
                  ${initialItems.map((it) => `<td class="num-cell">${fmtNum(it.trim.weightKg, 0)} kg</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Combustibil &amp; Cilindree</strong></td>
                  ${initialItems
                    .map(
                      (it) =>
                        `<td>${escapeHtml(it.trim.fuelLabel)} · ${it.trim.displacementCc > 0 ? `${fmtNum(it.trim.displacementCc, 0)} cm³` : 'Electric'}</td>`
                    )
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Consum mixt</strong></td>
                  ${initialItems
                    .map((it) => `<td class="num-cell">${fmtNum(it.trim.consumption, 1)} ${escapeHtml(it.trim.consumptionUnit)}</td>`)
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Preț mediu în România</strong></td>
                  ${initialItems.map((it) => `<td class="num-cell">${fmtPrice(it.trim.avgPriceEur)}</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Impozit anual</strong></td>
                  ${initialItems.map((it) => `<td class="num-cell">${fmtLei(it.tco.impozitLei)}</td>`).join('')}
                </tr>
                <tr>
                  <td><strong>RCA estimat (&lt; 30 ani, B0)</strong></td>
                  ${initialItems
                    .map((it) => `<td class="num-cell">${fmtLei(it.tco.rcaMinLei)} – ${fmtLei(it.tco.rcaMaxLei)}</td>`)
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Cost anual estimat (10.000 km)</strong></td>
                  ${initialItems.map((it) => `<td class="num-cell"><strong>${fmtLei(it.tco.totalMidLei)}</strong></td>`).join('')}
                </tr>
                <tr>
                  <td><strong>Dimensiuni (L × l × h)</strong></td>
                  ${initialItems
                    .map(
                      (it) =>
                        `<td class="num-cell">${fmtNum(it.trim.dimensions?.lengthMm, 0)} × ${fmtNum(it.trim.dimensions?.widthMm, 0)} × ${fmtNum(it.trim.dimensions?.heightMm, 0)} mm</td>`
                    )
                    .join('')}
                </tr>
                <tr>
                  <td><strong>Fiabilitate / Scor general</strong></td>
                  ${initialItems
                    .map(
                      (it) =>
                        `<td class="num-cell">${it.trim.scores?.reliability ?? 0}/100 · <strong>${it.trim.scores?.recommended ?? 0}/100</strong></td>`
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
        { name: 'Legea pe scurt' },
      ])}

      <div class="section-header" style="margin-bottom:22px;">
        <div>
          <h1>Legea pentru șoferi începători, explicată simplu</h1>
          <p class="section-subtitle">Tot ce trebuie să știi despre limita de putere din 2028 (Legea nr. 241/2026) — fără termeni grei, pe înțelesul tuturor.</p>
        </div>
        <a href="/calculator" class="btn btn-primary">Verifică o mașină după talon</a>
      </div>

      <div class="kpi-strip">
        <div class="kpi-card">
          <div class="kpi-card-val">~102 CP / tonă</div>
          <div class="kpi-card-label">Limita legală exactă este 0,075 kW/kg</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-val">Primii 2 ani</div>
          <div class="kpi-card-label">Cât durează regula de la obținerea permisului</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-val">1 ian. 2028</div>
          <div class="kpi-card-label">Se aplică permiselor luate după această dată</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-val">2 excepții</div>
          <div class="kpi-card-label">Cu însoțitor (permis ≥ 10 ani) sau la muncă</div>
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2>Cum calculezi dacă ai voie să conduci o mașină</h2>
        <div class="verdict-box" style="margin-top:12px; margin-bottom:14px;">
          <div class="formula-big">${escapeHtml(lawInfo.formulaShort)}</div>
          <div>${escapeHtml(lawInfo.formulaText)}</div>
        </div>
        <p>
          <strong>Sfat practic:</strong> Împarte puterea în kW (din rubrica <code>P.2</code> a talonului) la masa proprie în kg (din CIV). Dacă rezultatul este <strong>0,075 sau mai mic</strong>, ai voie legal să o conduci.
        </p>
        <div class="law-extra-note">
          <strong>Regulile din primul an rămân valabile:</strong>
          <ul>
            ${(lawInfo.existingYearOneRules || []).map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2>Ce riști dacă mașina depășește limita</h2>
        <div class="table-scroll" style="margin-top:12px;">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Interval raport</th>
                <th>Status</th>
                <th>Amendă</th>
                <th>Permis</th>
                <th>Ce înseamnă</th>
              </tr>
            </thead>
            <tbody>
              ${(sanctions || [])
                .map(
                  (s) => `<tr>
                    <td class="num-cell"><strong>${escapeHtml(s.rangeLabel)}</strong></td>
                    <td>${statusBadge(s.status, true)}</td>
                    <td class="num-cell"><strong>${escapeHtml(s.fineLei)}</strong><br><span class="trim-name-sub">${escapeHtml(s.finePoints)}</span></td>
                    <td><strong>${escapeHtml(s.suspension)}</strong></td>
                    <td>${escapeHtml(s.description)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="law-two-col">
        ${(exceptions || [])
          .map(
            (ex) => `<article class="card card-pad">
              <span class="badge badge-legal">Excepție legală</span>
              <h2 style="margin-top:10px;">${escapeHtml(ex.title)}</h2>
              <p style="margin-top:8px;">${escapeHtml(ex.summary)}</p>
              <ul class="clean-list">
                ${(ex.requirements || []).map((req) => `<li>${escapeHtml(req)}</li>`).join('')}
              </ul>
            </article>`
          )
          .join('')}
      </div>

      <div class="law-two-col">
        <div class="card card-pad">
          <h2>Cronologia legii</h2>
          <div class="timeline-list">
            ${(timeline || [])
              .map(
                (t) => `<div class="timeline-item">
                  <div class="timeline-date">${escapeHtml(t.date)} ${t.status === 'upcoming' ? '· Urmează' : '· Adoptat'}</div>
                  <h3>${escapeHtml(t.title)}</h3>
                  <p>${escapeHtml(t.description)}</p>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card card-pad" id="buyer-checklist">
          <div class="checklist-head">
            <h2>Checklist când cumperi prima mașină</h2>
            <span class="num-cell status-text-legal" id="checklist-progress-text">0/${(checklist || []).length} bifate</span>
          </div>
          <div class="checklist-progress-bar">
            <div class="checklist-progress-fill" id="checklist-progress-fill" style="width:0%"></div>
          </div>
          ${(checklist || [])
            .map(
              (item) => `<label class="checklist-item" data-step="${item.step}">
                <input type="checkbox" data-checklist-step="${item.step}">
                <div>
                  <div class="checklist-title">${item.step}. ${escapeHtml(item.title)}</div>
                  <div class="checklist-detail">${escapeHtml(item.detail)}</div>
                </div>
              </label>`
            )
            .join('')}
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2>Situații speciale (electrice, hibride, soft / Stage 1)</h2>
        <div class="edge-cases-grid">
          ${(edgeCases || [])
            .map(
              (ec) => `<div class="edge-case-card">
                <span class="badge badge-neutral">${escapeHtml(ec.category)}</span>
                <h3>${escapeHtml(ec.title)}</h3>
                <p>${escapeHtml(ec.summary)}</p>
              </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="card card-pad" style="margin-bottom:24px;">
        <h2>Impozitul auto în România (${escapeHtml(taxGrid?.year || '2026–2027')})</h2>
        <p class="section-subtitle" style="margin-bottom:14px;">Lei pentru fiecare grupă de 200 cm³ (pentru mașini electrice: <strong>${taxGrid?.electricFixed ?? 40} lei/an</strong> fix).</p>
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
                    <td class="num-cell">${fmtNum(b.e03, 1)} lei</td>
                    <td class="num-cell">${fmtNum(b.e4, 1)} lei</td>
                    <td class="num-cell">${fmtNum(b.e5, 1)} lei</td>
                    <td class="num-cell">${fmtNum(b.e6, 1)} lei</td>
                    <td class="num-cell">${fmtNum(b.hybrid, 1)} lei</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading" style="margin-bottom:14px;">Întrebări frecvente</h2>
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
export function renderNotFoundPage(message = 'Pagina pe care o cauți nu există.') {
  return `
  <section class="section">
    <div class="container">
      <div class="empty-state">
        <span class="badge badge-neutral" style="margin-bottom:12px;">404</span>
        <h1>Nu am găsit această pagină</h1>
        <p>${escapeHtml(message)}</p>
        <div class="empty-state-actions">
          <a href="/masini" class="btn btn-primary">Vezi mașinile legale</a>
          <a href="/harta" class="btn btn-secondary">Deschide Harta</a>
        </div>
      </div>
    </div>
  </section>`;
}
