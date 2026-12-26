/**
 * Prag75 v2 — Core Interactive Application Controller
 * Handles:
 * - Beginner ("Mod Simplu") vs Technical ("Mod Tehnic") view toggle (localStorage persisted)
 * - Customizable filter sidebar (pin/unpin advanced filter groups, localStorage persisted)
 * - Dual-range sliders sync, instant brand search, multi-filter live AJAX + pagination + SSR fallback
 * - Photo-first model cards with graceful broken-image fallback
 * - Model Detail interactive motorizations table, 2-series Radial Chart & live Romania TCO estimator
 * - Persistent Comparison Tray (localStorage: prag75_compare) + nav badge + icon-only card buttons
 * - Mobile nav, mobile filter drawer, and /lege interactive buyer checklist
 */

import { renderRadialChart, hydrateRadialCharts } from './radialChart.js';

const COMPARE_STORAGE_KEY = 'prag75_compare';
const CHECKLIST_STORAGE_KEY = 'prag75_buyer_checklist';
const VIEW_MODE_STORAGE_KEY = 'prag75_view_mode';
const PINNED_FILTERS_STORAGE_KEY = 'prag75_pinned_filters';
const MAX_COMPARE_ITEMS = 3;

/* ---------- Shared Utilities ---------- */
export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function fmtNum(n, decimals = 0) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '—';
  return num.toLocaleString('ro-RO', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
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

export function statusBadgeHtml(legalStatus, short = false) {
  const st = typeof legalStatus === 'string' ? legalStatus : legalStatus?.status || 'legal';
  const text = humanStatusText(st, short);
  return `<span class="badge badge-${escapeHtml(st)}">${escapeHtml(text)}</span>`;
}

function normalizeSearchText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function debounce(fn, ms = 160) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

function getInlinePageData() {
  const el = document.getElementById('prag75-page-data');
  if (!el) return null;
  try {
    return JSON.parse(el.textContent || '{}');
  } catch {
    return null;
  }
}

function syncSliders() {
  window.dispatchEvent(new Event('prag75:sliders-sync'));
}

/* ---------- Graceful Photo Fallback ---------- */
function replaceBrokenImg(img) {
  if (!img || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  const fallback = document.createElement('div');
  fallback.className = 'car-photo-fallback';
  fallback.setAttribute('aria-hidden', 'true');
  const alt = (img.alt || 'Prag75').trim();
  const parts = alt.split(/\s+/);
  const brand = parts[0] || 'Auto';
  const rest = parts.slice(1).join(' ') || alt;
  fallback.innerHTML = `<span>${escapeHtml(brand)}</span><strong>${escapeHtml(rest)}</strong>`;
  img.replaceWith(fallback);
}

function initPhotoFallback() {
  const selector = '.car-photo, .detail-photo, .compare-slot-photo, .map-preview-img';
  document.addEventListener(
    'error',
    (e) => {
      const target = e.target;
      if (target instanceof HTMLImageElement && target.matches(selector)) {
        replaceBrokenImg(target);
      }
    },
    true
  );

  // Catch any images that already failed prior to script execution
  document.querySelectorAll(selector).forEach((img) => {
    if (img instanceof HTMLImageElement && img.complete && img.naturalWidth === 0) {
      replaceBrokenImg(img);
    }
  });
}

/* ---------- Persistent Comparison Tray ---------- */
export function getCompareItems() {
  try {
    const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.id === 'string' && item.id.trim())
      .slice(0, MAX_COMPARE_ITEMS);
  } catch {
    return [];
  }
}

export function saveCompareItems(items) {
  const clean = (items || []).slice(0, MAX_COMPARE_ITEMS);
  try {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // ignore storage quota errors
  }
  renderCompareTray();
  syncCompareButtons();
  window.dispatchEvent(new CustomEvent('prag75:compare-changed', { detail: clean }));
}

function toggleCompareItem(id, label) {
  if (!id) return;
  const list = getCompareItems();
  const idx = list.findIndex((item) => item.id === id);
  if (idx >= 0) {
    list.splice(idx, 1);
    saveCompareItems(list);
    return;
  }
  if (list.length >= MAX_COMPARE_ITEMS) {
    list.shift();
  }
  list.push({ id, label: label || id });
  saveCompareItems(list);
}

export function syncCompareButtons(root = document) {
  const selectedIds = new Set(getCompareItems().map((i) => i.id));
  root.querySelectorAll('.compare-toggle-btn[data-trim-id]').forEach((btn) => {
    const id = btn.dataset.trimId;
    const active = selectedIds.has(id);
    btn.classList.toggle('is-selected', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (btn.dataset.iconOnly === 'true') {
      btn.textContent = active ? '✓' : '+';
      btn.title = active ? 'Elimină din comparație' : 'Adaugă la comparație';
    } else {
      btn.textContent = active ? '✓ În comparație' : '+ Compară';
    }
  });
}

function renderCompareTray() {
  const tray = document.getElementById('compare-tray');
  const navBadge = document.getElementById('nav-compare-badge');
  const items = getCompareItems();

  if (navBadge) {
    navBadge.textContent = String(items.length);
    navBadge.hidden = items.length === 0;
  }

  if (!tray) return;

  if (document.body.classList.contains('page-compare') || items.length === 0) {
    tray.hidden = true;
    tray.innerHTML = '';
    document.body.classList.remove('has-compare-tray');
    return;
  }

  const idsParam = encodeURIComponent(items.map((i) => i.id).join(','));
  tray.hidden = false;
  document.body.classList.add('has-compare-tray');
  tray.innerHTML = `
    <div class="compare-tray-items">
      ${items
        .map(
          (it) => `<span class="compare-tray-pill">
            <span>${escapeHtml(it.label)}</span>
            <button type="button" data-tray-remove="${escapeHtml(it.id)}" aria-label="Elimină ${escapeHtml(it.label)}">&times;</button>
          </span>`
        )
        .join('')}
    </div>
    <div class="compare-tray-actions">
      <button type="button" class="btn btn-ghost btn-sm compare-tray-clear" id="tray-clear-btn">Golește</button>
      <a href="/comparatie?ids=${idsParam}" class="btn btn-primary btn-sm">Compară (${items.length}/${MAX_COMPARE_ITEMS})</a>
    </div>
  `;

  tray.querySelectorAll('[data-tray-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.trayRemove;
      saveCompareItems(getCompareItems().filter((i) => i.id !== id));
    });
  });

  const clearBtn = tray.querySelector('#tray-clear-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => saveCompareItems([]));
  }
}

function initCompareDelegation() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.compare-toggle-btn[data-trim-id]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    toggleCompareItem(btn.dataset.trimId, btn.dataset.trimLabel || btn.dataset.trimId);
  });
  renderCompareTray();
  syncCompareButtons();
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('main-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Închide' : 'Meniu';
  });

  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('is-open')) return;
    if (!nav.contains(e.target) && !btn.contains(e.target)) {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Meniu';
    }
  });
}

/* ---------- Beginner ("Mod Simplu") vs Technical ("Mod Tehnic") Toggle ---------- */
function initViewModeToggle() {
  const toggleWrap = document.getElementById('view-mode-toggle');

  let savedMode = 'simple';
  try {
    const stored = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    if (stored === 'tech' || stored === 'simple') savedMode = stored;
  } catch {
    savedMode = 'simple';
  }

  const applyMode = (mode) => {
    const isTech = mode === 'tech';
    document.body.classList.toggle('tech-mode', isTech);
    if (toggleWrap) {
      toggleWrap.querySelectorAll('.view-mode-btn[data-view-mode]').forEach((btn) => {
        const active = btn.dataset.viewMode === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    try {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    } catch {
      // ignore
    }
  };

  applyMode(savedMode);

  if (toggleWrap) {
    toggleWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.view-mode-btn[data-view-mode]');
      if (!btn) return;
      applyMode(btn.dataset.viewMode === 'tech' ? 'tech' : 'simple');
    });
  }
}

/* ---------- Photo-First Model Card Renderer (Matches SSR pages.js 100%) ---------- */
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

function renderCarPhotoHtml(imageUrl, fullName, brand, name) {
  if (imageUrl) {
    return `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(fullName)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="car-photo">`;
  }
  return `<div class="car-photo-fallback" aria-hidden="true"><span>${escapeHtml(brand || '')}</span><strong>${escapeHtml(name || fullName || '')}</strong></div>`;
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
  const peakKw = Number.isFinite(Number(trim?.peakKw)) && Number(trim.peakKw) > 0 ? Number(trim.peakKw) : null;
  const peakHp =
    Number.isFinite(Number(trim?.peakHp)) && Number(trim.peakHp) > 0
      ? Number(trim.peakHp)
      : Number.isFinite(Number(trim?.powerHp)) && Number(trim.powerHp) > 0
        ? Number(trim.powerHp)
        : peakKw
          ? Math.round(peakKw * 1.35962)
          : talonHp;
  return { isContinuous: isContinuousP2Trim(trim), powerKw, talonHp, peakKw, peakHp };
}

export function renderPowerCellHtml(trim) {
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

function buildModelCardHtml(model) {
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
        ${renderCarPhotoHtml(model.imageUrl, model.fullName, model.brand, model.name)}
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
        <div class="radial-chart-wrap radial-size-compact" data-radial-size="compact" data-radial-label="${escapeHtml(model.fullName)}" data-radial-scores='${escapeHtml(JSON.stringify(model.scores || {}))}' data-radial-meta='${escapeHtml(JSON.stringify(radialMeta))}'></div>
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
                ${statusBadgeHtml(t.legalStatus, true)}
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

/* ---------- Catalog Presets & Labels (Synced with filterEngine.js) ---------- */
const PRESET_DEFINITIONS = {
  budget_5k: { label: 'Sub 5.000 €', set: { legal: 'legal', maxPrice: '5000', sort: 'recommended' } },
  budget_7k: { label: 'Sub 7.000 €', set: { legal: 'legal', maxPrice: '7000', sort: 'recommended' } },
  budget_10k: { label: 'Sub 10.000 €', set: { legal: 'legal', maxPrice: '10000', sort: 'recommended' } },
  automatic: { label: 'Cutie automată', set: { legal: 'legal', transmission: ['automata'], sort: 'recommended' } },
  urban_park: {
    label: 'De oraș (ușor de parcat)',
    set: { legal: 'legal', maxLength: '4150', sort: 'recommended' },
    reveal: ['dimensions'],
  },
  eco_5l: {
    label: 'Consum mic (≤ 5,5 l)',
    set: { legal: 'legal', maxConsumption: '5.5', sort: 'consumption' },
    reveal: ['consumption'],
  },
  top_reliable: {
    label: 'Super fiabile (≥ 85)',
    set: { legal: 'legal', minReliability: '85', sort: 'reliable' },
    reveal: ['reliability'],
  },
  suv_legal: { label: 'SUV legal', set: { legal: 'legal', body: ['suv'], sort: 'recommended' } },
  near_limit: {
    label: 'Cât mai puternice (dar legale)',
    set: { legal: 'legal', minRatio: '0.064', maxRatio: '0.075', sort: 'ratio_desc' },
    reveal: ['ratio'],
  },
  sport_forbidden: {
    label: 'Doar interzise / Sport (> 0,082)',
    set: { legal: 'suspended', sort: 'power_desc' },
  },
};

const FILTER_LABELS = {
  q: 'Căutare',
  legal: 'Status',
  phase: 'Fază',
  minPrice: 'Preț min.',
  maxPrice: 'Preț max.',
  minYear: 'An min.',
  maxYear: 'An max.',
  minPowerHp: 'Putere min.',
  maxPowerHp: 'Putere max.',
  minPowerKw: 'Putere min.',
  maxPowerKw: 'Putere max.',
  minConsumption: 'Consum min.',
  maxConsumption: 'Consum max.',
  minReliability: 'Fiabilitate min.',
  maxReliability: 'Fiabilitate max.',
  minCc: 'Cilindree min.',
  maxCc: 'Cilindree max.',
  minLength: 'Lungime min.',
  maxLength: 'Lungime max.',
  maxWidth: 'Lățime max.',
  maxHeight: 'Înălțime max.',
  minWeight: 'Greutate min.',
  maxWeight: 'Greutate max.',
  minRatio: 'Raport min.',
  maxRatio: 'Raport max.',
  fuel: 'Combustibil',
  body: 'Caroserie',
  brands: 'Marcă',
  countries: 'Țară',
  transmission: 'Cutie',
  euro: 'Normă',
  preset: 'Preset',
};

function initCatalogPage() {
  const form = document.getElementById('filter-form');
  const grid = document.getElementById('models-grid');
  if (!form || !grid) return;

  const sidebar = document.getElementById('filter-sidebar');
  const mobileOpenBtn = document.getElementById('mobile-filter-btn');
  const mobileCloseBtn = document.getElementById('filter-close-btn');
  const resetBtn = document.getElementById('reset-filters-btn');
  const sortSelect = document.getElementById('catalog-sort');
  const resultsSummary = document.getElementById('results-summary');
  const activeFiltersBar = document.getElementById('active-filters-bar');
  const brandSearchInput = document.getElementById('brand-search');
  const customizerBtn = document.getElementById('customize-filters-btn');
  const customizerPanel = document.getElementById('filter-customizer-panel');
  const catalogMain = grid.closest('.catalog-main') || grid.parentElement;

  const basePath = form.dataset.basePath || '/masini';
  let lockedFilters = {};
  try {
    lockedFilters = JSON.parse(form.dataset.lockedFilters || '{}');
  } catch {
    lockedFilters = {};
  }

  const initialUrlParams = new URLSearchParams(window.location.search);
  let activePreset = initialUrlParams.get('preset') || '';
  let currentPage = Math.max(1, Number.parseInt(initialUrlParams.get('page') || '1', 10) || 1);
  let abortCtrl = null;

  /* ----- Mobile Filter Drawer ----- */
  const backdrop = document.createElement('div');
  backdrop.className = 'filter-backdrop';
  backdrop.hidden = true;
  document.body.appendChild(backdrop);

  const openDrawer = () => {
    if (!sidebar) return;
    sidebar.classList.add('is-open');
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    if (!sidebar) return;
    sidebar.classList.remove('is-open');
    backdrop.hidden = true;
    document.body.style.overflow = '';
  };

  if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openDrawer);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  /* ----- Instant Brand Search (diacritic-insensitive) ----- */
  if (brandSearchInput) {
    brandSearchInput.addEventListener('input', () => {
      const needle = normalizeSearchText(brandSearchInput.value);
      document.querySelectorAll('#brand-filter-list .check-item').forEach((item) => {
        const name = normalizeSearchText(item.dataset.brandName || item.textContent);
        item.style.display = !needle || name.includes(needle) ? '' : 'none';
      });
    });
  }

  /* ----- Customizable Advanced Filter Groups (localStorage persisted) ----- */
  const loadPinnedFilters = () => {
    try {
      const raw = localStorage.getItem(PINNED_FILTERS_STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  };

  const savePinnedFilters = (set) => {
    try {
      localStorage.setItem(PINNED_FILTERS_STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch {
      // ignore
    }
  };

  const pinnedSet = loadPinnedFilters();

  const setAdvancedFilterVisibility = (key, visible, { clearValues = false, persist = true } = {}) => {
    const group = form.querySelector(`details.filter-group-advanced[data-advanced-filter="${CSS.escape(key)}"]`);
    const toggleCb = form.querySelector(`input[data-toggle-filter="${CSS.escape(key)}"]`);
    if (toggleCb) toggleCb.checked = visible;

    let hadValues = false;
    if (group) {
      group.hidden = !visible;
      if (visible) {
        group.open = true;
      } else if (clearValues) {
        group.querySelectorAll('input[type="number"], input[type="text"], input[type="search"]').forEach((inp) => {
          if (inp.value !== '') {
            inp.value = '';
            hadValues = true;
          }
        });
        group.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
          if (cb.checked) {
            cb.checked = false;
            hadValues = true;
          }
        });
      }
    }

    if (persist) {
      if (visible) pinnedSet.add(key);
      else pinnedSet.delete(key);
      savePinnedFilters(pinnedSet);
    }

    if (visible) {
      syncSliders();
    }
    return hadValues;
  };

  // Restore saved pinned filters + keep any SSR-active advanced filters visible
  form.querySelectorAll('input[data-toggle-filter]').forEach((cb) => {
    const key = cb.dataset.toggleFilter;
    if (!key) return;
    if (cb.checked || pinnedSet.has(key)) {
      setAdvancedFilterVisibility(key, true, { persist: false });
    }
    cb.addEventListener('change', () => {
      const cleared = setAdvancedFilterVisibility(key, cb.checked, { clearValues: !cb.checked, persist: true });
      if (cleared) {
        currentPage = 1;
        syncSliders();
        fetchCatalog(1);
      }
    });
  });

  if (customizerBtn && customizerPanel) {
    customizerBtn.addEventListener('click', () => {
      const isHidden = customizerPanel.hidden;
      customizerPanel.hidden = !isHidden;
      customizerBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      customizerBtn.textContent = isHidden ? 'Ascunde lista de filtre (−)' : 'Personalizează filtrele (+)';
    });
  }

  /* ----- Query Collection & URL Sync ----- */
  const collectQueryParams = (pageOverride = currentPage) => {
    const params = new URLSearchParams();
    const fd = new FormData(form);

    const multiKeys = ['fuel', 'body', 'brands', 'countries', 'transmission', 'euro'];
    const multiMap = {};
    multiKeys.forEach((k) => {
      multiMap[k] = [];
    });

    for (const [key, val] of fd.entries()) {
      const str = String(val || '').trim();
      if (!str) continue;
      if (multiMap[key]) {
        multiMap[key].push(str);
      } else {
        params.set(key, str);
      }
    }

    for (const [k, vals] of Object.entries(lockedFilters)) {
      if (Array.isArray(vals) && vals.length > 0) {
        if (!multiMap[k] || multiMap[k].length === 0) {
          multiMap[k] = [...vals];
        }
      }
    }

    multiKeys.forEach((k) => {
      if (multiMap[k].length > 0) {
        params.set(k, Array.from(new Set(multiMap[k])).join(','));
      }
    });

    if (sortSelect && sortSelect.value) {
      params.set('sort', sortSelect.value);
    }

    if (activePreset && PRESET_DEFINITIONS[activePreset]) {
      params.set('preset', activePreset);
    }

    if (pageOverride > 1) {
      params.set('page', String(pageOverride));
    }

    return params;
  };

  const buildPublicUrl = (params) => {
    const urlParams = new URLSearchParams(params);
    for (const [k, vals] of Object.entries(lockedFilters)) {
      if (urlParams.get(k) === vals.join(',')) urlParams.delete(k);
    }
    if (urlParams.get('legal') === 'legal' && !basePath.startsWith('/marca/')) {
      urlParams.delete('legal');
    }
    if (urlParams.get('sort') === 'recommended') {
      urlParams.delete('sort');
    }
    const qs = urlParams.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  /* ----- Active Filter Chips ----- */
  const renderActiveChips = (params) => {
    if (!activeFiltersBar) return;
    const chips = [];
    const addChip = (key, displayVal, removeValue = null) => {
      chips.push({ key, displayVal, removeValue });
    };

    const q = params.get('q');
    if (q) addChip('q', `"${q}"`);

    const legal = params.get('legal');
    if (legal && legal !== 'legal') {
      const map = { all: 'Toate statusurile', fine_only: 'La limită (amendă)', suspended: 'Peste limită' };
      addChip('legal', map[legal] || legal);
    }

    if (activePreset && PRESET_DEFINITIONS[activePreset]) {
      addChip('preset', PRESET_DEFINITIONS[activePreset].label);
    }

    const scalarFields = [
      ['minPrice', '€'],
      ['maxPrice', '€'],
      ['minYear', ''],
      ['maxYear', ''],
      ['minPowerHp', 'CP'],
      ['maxPowerHp', 'CP'],
      ['minPowerKw', 'kW'],
      ['maxPowerKw', 'kW'],
      ['minConsumption', 'l/100km'],
      ['maxConsumption', 'l/100km'],
      ['minReliability', '/100'],
      ['maxReliability', '/100'],
      ['minRatio', 'kW/kg'],
      ['maxRatio', 'kW/kg'],
      ['minCc', 'cm³'],
      ['maxCc', 'cm³'],
      ['minWeight', 'kg'],
      ['maxWeight', 'kg'],
      ['minLength', 'mm'],
      ['maxLength', 'mm'],
      ['maxWidth', 'mm'],
      ['maxHeight', 'mm'],
    ];

    scalarFields.forEach(([key, unit]) => {
      const v = params.get(key);
      if (v) addChip(key, unit ? `${v} ${unit}` : v);
    });

    ['fuel', 'body', 'brands', 'countries', 'transmission', 'euro'].forEach((key) => {
      const val = params.get(key);
      if (!val) return;
      const lockedSet = new Set(lockedFilters[key] || []);
      val.split(',').forEach((item) => {
        if (lockedSet.has(item)) return;
        const cb = form.querySelector(`input[name="${key}"][value="${CSS.escape(item)}"]`);
        const labelText = cb?.closest('label')?.querySelector('span')?.textContent || item;
        addChip(key, labelText, item);
      });
    });

    if (chips.length === 0) {
      activeFiltersBar.innerHTML = '';
      return;
    }

    activeFiltersBar.innerHTML = `
      ${chips
        .map(
          (c) => `<span class="active-chip">
            <span>${escapeHtml(FILTER_LABELS[c.key] || c.key)}: <strong>${escapeHtml(c.displayVal)}</strong></span>
            <button type="button" data-remove-key="${escapeHtml(c.key)}" data-remove-val="${escapeHtml(c.removeValue || '')}" aria-label="Elimină filtrul">&times;</button>
          </span>`
        )
        .join('')}
      <button type="button" class="btn btn-ghost btn-sm" id="chips-clear-all">Resetează tot</button>
    `;

    activeFiltersBar.querySelectorAll('[data-remove-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.removeKey;
        const val = btn.dataset.removeVal;
        if (key === 'preset') {
          activePreset = '';
          syncPresetButtons();
        } else if (key === 'legal') {
          const legalRadio = form.querySelector('input[name="legal"][value="legal"]');
          if (legalRadio) legalRadio.checked = true;
        } else if (val) {
          const cb = form.querySelector(`input[name="${key}"][value="${CSS.escape(val)}"]`);
          if (cb) cb.checked = false;
        } else {
          const inp = form.querySelector(`[name="${key}"]`);
          if (inp) inp.value = '';
        }
        currentPage = 1;
        syncSliders();
        fetchCatalog(1);
      });
    });

    const clearAllBtn = activeFiltersBar.querySelector('#chips-clear-all');
    if (clearAllBtn) clearAllBtn.addEventListener('click', resetAllFilters);
  };

  /* ----- Pagination Rendering & Events ----- */
  const renderPaginationNav = (pagination, params) => {
    let nav = document.getElementById('catalog-pagination');
    if (!pagination || pagination.totalPages <= 1) {
      if (nav) nav.remove();
      return;
    }

    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'catalog-pagination';
      nav.className = 'catalog-pagination';
      nav.setAttribute('aria-label', 'Paginare rezultate');
      if (catalogMain) catalogMain.appendChild(nav);
    }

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

    const pageHref = (p) => {
      const clone = new URLSearchParams(params);
      if (p > 1) clone.set('page', String(p));
      else clone.delete('page');
      return buildPublicUrl(clone);
    };

    nav.innerHTML = `
      ${
        hasPrev
          ? `<a href="${escapeHtml(pageHref(page - 1))}" class="page-btn" data-page="${page - 1}">← Înapoi</a>`
          : `<span class="page-btn is-disabled" aria-disabled="true">← Înapoi</span>`
      }
      <div class="page-numbers">
        ${pages
          .map((p) =>
            p === '...'
              ? `<span class="page-ellipsis" aria-hidden="true">…</span>`
              : `<a href="${escapeHtml(pageHref(p))}" class="page-btn${p === page ? ' is-active' : ''}" data-page="${p}"${p === page ? ' aria-current="page"' : ''}>${p}</a>`
          )
          .join('')}
      </div>
      ${
        hasNext
          ? `<a href="${escapeHtml(pageHref(page + 1))}" class="page-btn" data-page="${page + 1}">Înainte →</a>`
          : `<span class="page-btn is-disabled" aria-disabled="true">Înainte →</span>`
      }
    `;
  };

  if (catalogMain) {
    catalogMain.addEventListener('click', (e) => {
      const link = e.target.closest('#catalog-pagination a.page-btn[data-page]');
      if (!link) return;
      e.preventDefault();
      const targetPage = Math.max(1, Number.parseInt(link.dataset.page || '1', 10) || 1);
      currentPage = targetPage;
      fetchCatalog(targetPage, { scrollTop: true });
    });
  }

  const syncPresetButtons = () => {
    document.querySelectorAll('.preset-chip[data-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.preset === activePreset);
    });
  };

  const resetAllFilters = () => {
    activePreset = '';
    currentPage = 1;
    form.querySelectorAll('input[type="search"], input[type="text"], input[type="number"]').forEach((el) => {
      if (el.id !== 'brand-search') el.value = '';
    });
    form.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      if (cb.hasAttribute('data-toggle-filter')) return;
      const locked = lockedFilters[cb.name] || [];
      cb.checked = locked.includes(cb.value);
    });
    const defaultLegal = basePath.startsWith('/marca/') ? 'all' : 'legal';
    const legalRadio = form.querySelector(`input[name="legal"][value="${defaultLegal}"]`);
    if (legalRadio) legalRadio.checked = true;
    if (sortSelect) sortSelect.value = 'recommended';
    syncPresetButtons();
    syncSliders();
    fetchCatalog(1);
  };

  /* ----- Live AJAX Fetch with Graceful SSR Fallback ----- */
  const fetchCatalog = async (page = currentPage, { scrollTop = false } = {}) => {
    currentPage = Math.max(1, Number(page) || 1);
    const params = collectQueryParams(currentPage);
    renderActiveChips(params);

    const newUrl = buildPublicUrl(params);
    try {
      window.history.replaceState(null, '', newUrl);
    } catch {
      // ignore history errors
    }

    if (abortCtrl) abortCtrl.abort();
    abortCtrl = new AbortController();

    grid.classList.add('is-loading');

    try {
      const resp = await fetch(`/api/models?${params.toString()}`, {
        signal: abortCtrl.signal,
        headers: { Accept: 'application/json' },
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      if (resultsSummary) {
        resultsSummary.innerHTML = `<strong>${fmtNum(data.totalModels)}</strong> modele <span class="results-sub">(${fmtNum(data.totalMatchingTrims)} motorizări)</span>`;
      }

      if (!data.models || data.models.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>Niciun model nu corespunde acestor filtre</h3>
            <p>Încearcă să mărești puțin bugetul, să scoți un filtru sau să incluzi toate statusurile legale.</p>
            <button type="button" class="btn btn-primary" id="empty-reset-btn">Resetează filtrele</button>
          </div>
        `;
        const emptyReset = grid.querySelector('#empty-reset-btn');
        if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);
        renderPaginationNav(null, params);
      } else {
        grid.innerHTML = data.models.map((m) => buildModelCardHtml(m)).join('');
        hydrateRadialCharts(grid);
        syncCompareButtons(grid);
        renderPaginationNav(data.pagination, params);
      }

      if (scrollTop) {
        catalogMain.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.warn('Prag75 catalog filter fetch failed, falling back to SSR:', err);
        window.location.href = newUrl;
      }
    } finally {
      grid.classList.remove('is-loading');
    }
  };

  const debouncedFetch = debounce(() => {
    currentPage = 1;
    fetchCatalog(1);
  }, 170);

  /* ----- Form & Controls Wiring ----- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    currentPage = 1;
    fetchCatalog(1);
    closeDrawer();
  });

  form.addEventListener('input', (e) => {
    if (e.target.id === 'brand-search' || e.target.hasAttribute('data-toggle-filter')) return;
    activePreset = '';
    syncPresetButtons();
    debouncedFetch();
  });

  form.addEventListener('change', (e) => {
    if (e.target.id === 'brand-search' || e.target.hasAttribute('data-toggle-filter')) return;
    if (e.target.type === 'checkbox' || e.target.type === 'radio') {
      activePreset = '';
      syncPresetButtons();
      currentPage = 1;
      fetchCatalog(1);
    }
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentPage = 1;
      fetchCatalog(1);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAllFilters);
  }

  // Quick bracket mini-pills (data-quick-set='{"minPrice":"","maxPrice":"5000"}')
  form.querySelectorAll('.mini-pill[data-quick-set]').forEach((pill) => {
    pill.addEventListener('click', () => {
      try {
        const values = JSON.parse(pill.dataset.quickSet || '{}');
        activePreset = '';
        syncPresetButtons();
        for (const [k, v] of Object.entries(values)) {
          const inp = form.querySelector(`[name="${k}"]`);
          if (inp) inp.value = v;
        }
        currentPage = 1;
        syncSliders();
        fetchCatalog(1);
      } catch {
        // ignore
      }
    });
  });

  // 1-click Preset chips
  document.querySelectorAll('.preset-chip[data-preset]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.preset;
      if (activePreset === id) {
        resetAllFilters();
        return;
      }
      const def = PRESET_DEFINITIONS[id];
      if (!def) return;

      form.querySelectorAll('input[type="search"], input[type="text"], input[type="number"]').forEach((el) => {
        if (el.id !== 'brand-search') el.value = '';
      });
      form.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        if (cb.hasAttribute('data-toggle-filter')) return;
        const locked = lockedFilters[cb.name] || [];
        cb.checked = locked.includes(cb.value);
      });

      activePreset = id;
      currentPage = 1;

      if (Array.isArray(def.reveal)) {
        def.reveal.forEach((advKey) => setAdvancedFilterVisibility(advKey, true, { persist: false }));
      }

      for (const [k, v] of Object.entries(def.set || {})) {
        if (k === 'sort' && sortSelect) {
          sortSelect.value = v;
        } else if (k === 'legal') {
          const radio = form.querySelector(`input[name="legal"][value="${v}"]`);
          if (radio) radio.checked = true;
        } else if (Array.isArray(v)) {
          v.forEach((val) => {
            const cb = form.querySelector(`input[name="${k}"][value="${CSS.escape(val)}"]`);
            if (cb) cb.checked = true;
          });
        } else {
          const inp = form.querySelector(`[name="${k}"]`);
          if (inp) inp.value = v;
        }
      }

      syncPresetButtons();
      syncSliders();
      fetchCatalog(1);
    });
  });

  renderActiveChips(collectQueryParams(currentPage));
}

/* ---------- Model Detail Page (/masina/:slug) ---------- */
function computeClientImpozit(trim, surchargePct, taxGrid) {
  const surcharge = Math.max(0, Math.min(50, Number(surchargePct) || 0));
  const fuel = String(trim?.fuel || 'benzina').toLowerCase();
  const cc = Math.max(0, Number(trim?.displacementCc) || 0);

  if (fuel === 'electric' || cc === 0) {
    const fixed = Number(taxGrid?.electricFixed ?? 40);
    return {
      finalLei: Math.round(fixed * (1 + surcharge / 100)),
      note: 'Impozit fix 2026 pentru vehicule 100% electrice (40 lei/an).',
    };
  }

  const brackets = taxGrid?.brackets || [
    { maxCc: 1600, e03: 19.5, e4: 18.8, e5: 17.6, e6: 16.5, hybrid: 16.2 },
    { maxCc: 2000, e03: 29.7, e4: 28.5, e5: 26.7, e6: 25.1, hybrid: 24.6 },
    { maxCc: 2600, e03: 92.2, e4: 88.6, e5: 82.8, e6: 77.8, hybrid: 76.3 },
    { maxCc: 3000, e03: 182.9, e4: 172.8, e5: 154.1, e6: 151.2, hybrid: 149.8 },
    { maxCc: Infinity, e03: 319.0, e4: 297.3, e5: 294.4, e6: 290.0, hybrid: 275.5 },
  ];

  const row = brackets.find((b) => cc <= (b.maxCc ?? b.upToCc ?? Infinity)) || brackets[brackets.length - 1];
  const rates = row.rates || row;

  let bucket = 'e6';
  const norm = String(trim?.euroNorm || '').toLowerCase();
  if (fuel === 'hibrid' || fuel === 'phev') bucket = 'hybrid';
  else if (norm.includes('6')) bucket = 'e6';
  else if (norm.includes('5')) bucket = 'e5';
  else if (norm.includes('4')) bucket = 'e4';
  else bucket = 'e03';

  const rate = Number(rates[bucket] ?? rates.e6 ?? 16.5);
  const units = Math.ceil(cc / 200);
  let base = units * rate;
  if (fuel === 'phev' && (trim?.co2Gkm ?? 99) <= 50) {
    base = base * 0.7;
  }

  return {
    finalLei: Math.round(base * (1 + surcharge / 100)),
    note: `${units} grupe × 200 cm³ × ${rate.toFixed(1).replace('.', ',')} lei${surcharge > 0 ? ` (+${surcharge}% local)` : ''}`,
  };
}

function computeClientRca(powerKw, cityTier) {
  const kw = Math.max(20, Number(powerKw) || 70);
  let minBase = 2050;
  let maxBase = 2850;
  if (kw <= 50) {
    minBase = 1750;
    maxBase = 2350;
  } else if (kw <= 75) {
    minBase = 2050;
    maxBase = 2850;
  } else if (kw <= 100) {
    minBase = 2400;
    maxBase = 3350;
  } else if (kw <= 125) {
    minBase = 2850;
    maxBase = 3950;
  } else if (kw <= 150) {
    minBase = 3350;
    maxBase = 4650;
  } else {
    minBase = 4100;
    maxBase = 5800;
  }
  const mult = cityTier === 'mic' ? 0.9 : cityTier === 'bucuresti_ilfov' ? 1.24 : 1.0;
  const minLei = Math.round((minBase * mult) / 10) * 10;
  const maxLei = Math.round((maxBase * mult) / 10) * 10;
  return { minLei, maxLei, midLei: Math.round((minLei + maxLei) / 2) };
}

function effectiveCons(trim) {
  const val = Number(trim?.consumption) || 99;
  if (trim?.consumptionUnit === 'kWh/100km' || trim?.fuel === 'electric') return +(val * 0.18).toFixed(2);
  return val;
}

function sortTrimsClient(trims, sortBy) {
  return [...trims].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return (b.scores?.popularity ?? 0) - (a.scores?.popularity ?? 0);
      case 'reliable':
        return (b.scores?.reliability ?? 0) - (a.scores?.reliability ?? 0);
      case 'consumption':
        return effectiveCons(a) - effectiveCons(b);
      case 'price_asc':
        return (a.avgPriceEur ?? 999999) - (b.avgPriceEur ?? 999999);
      case 'ratio_asc':
        return (a.powerToWeight ?? 9) - (b.powerToWeight ?? 9);
      case 'ratio_desc':
        return (b.powerToWeight ?? 0) - (a.powerToWeight ?? 0);
      case 'recommended':
      default:
        return (b.scores?.recommended ?? 0) - (a.scores?.recommended ?? 0);
    }
  });
}

function initModelDetailPage() {
  const data = getInlinePageData();
  if (!data || data.page !== 'model-detail') return;

  const trimsListEl = document.getElementById('trims-list');
  const trimsSortEl = document.getElementById('trims-sort');
  const radarEl = document.getElementById('detail-radial-chart');
  const radarCaption = document.getElementById('detail-radar-caption');

  const kmSlider = document.getElementById('tco-km');
  const kmValEl = document.getElementById('tco-km-val');
  const surchargeSlider = document.getElementById('tco-surcharge');
  const surchargeValEl = document.getElementById('tco-surcharge-val');
  const citySelect = document.getElementById('tco-city');

  const trims = data.trims || [];
  const modelInfo = data.model || {};
  const bodyVariants = Array.isArray(modelInfo.bodyVariants) && modelInfo.bodyVariants.length > 0
    ? modelInfo.bodyVariants
    : [];
  const hasFacelift = Boolean(modelInfo.hasFacelift);
  const fuelPrices = data.fuelPrices || { benzina: 7.45, diesel: 7.55, gpl: 3.65, electric: 1.35 };
  const taxGrid = data.taxGrid;

  const bodySwitcherEl = document.getElementById('detail-body-switcher');
  const dimLengthEl = document.getElementById('detail-dim-length');
  const dimTrunkEl = document.getElementById('detail-dim-trunk');
  const variantSubEl = document.getElementById('trims-active-variant-sub');
  const legalCountBtn = document.getElementById('trims-legal-count-btn');

  let currentFilter = 'all';
  let currentPhase = 'all';
  let currentSort = 'recommended';
  let activeVariant = bodyVariants[0] || null;
  let activeTrimId = data.selectedTrimId || trims[0]?.id || null;

  const classifyClientRatio = (ratio) => {
    if (ratio <= 0.075) return { status: 'legal' };
    if (ratio <= 0.082) return { status: 'fine_only' };
    return { status: 'suspended' };
  };

  const applyVariantToTrim = (trim) => {
    if (!trim || !activeVariant) return trim;
    const wDelta = Number(activeVariant.weightDeltaKg || 0);
    const pDelta = Number(activeVariant.priceDeltaEur || 0);
    const cDelta = Number(activeVariant.consumptionDelta || 0);
    if (wDelta === 0 && pDelta === 0 && cDelta === 0) return trim;

    const adjWeight = Math.max(550, Math.round(Number(trim.weightKg) + wDelta));
    const adjRatio = +(Number(trim.powerKw) / adjWeight).toFixed(4);
    const adjStatus = classifyClientRatio(adjRatio);
    const adjPrice = Math.max(800, Math.round(Number(trim.avgPriceEur) + pDelta));
    const adjCons = +(Math.max(1.0, Number(trim.consumption) + cDelta)).toFixed(1);
    const flippedToLegal =
      trim.legalStatus?.status !== 'legal' && adjStatus.status === 'legal';

    return {
      ...trim,
      weightKg: adjWeight,
      powerToWeight: adjRatio,
      legalStatus: adjStatus,
      isLegal: adjStatus.status === 'legal',
      avgPriceEur: adjPrice,
      consumption: adjCons,
      _flippedToLegal: flippedToLegal,
    };
  };

  const getAdjustedTrims = () => trims.map(applyVariantToTrim);
  const getActiveTrim = () => {
    const adjusted = getAdjustedTrims();
    return adjusted.find((t) => t.id === activeTrimId) || adjusted[0];
  };

  const renderPhasePillHtml = (trim) => {
    if (!hasFacelift || !trim.phaseLabel) return '';
    const cls =
      trim.phase === 'pre_facelift'
        ? 'phase-pill-pre'
        : trim.phase === 'facelift'
          ? 'phase-pill-fl'
          : 'phase-pill-both';
    return `<span class="phase-pill ${cls}">${escapeHtml(trim.phaseLabel)}</span>`;
  };

  const updateRadar = (trim) => {
    if (!radarEl || !trim) return;
    if (radarCaption) {
      radarCaption.textContent =
        activeVariant && bodyVariants.length > 1
          ? `${trim.name} · ${activeVariant.shortLabel || activeVariant.label}`
          : trim.name;
    }

    const series = [
      {
        label: trim.name,
        scores: trim.scores || modelInfo.scores,
        meta: {
          consumption: trim.consumption,
          unit: trim.consumptionUnit || 'l/100km',
          price: trim.avgPriceEur,
          ratio: trim.powerToWeight,
        },
        stroke: '#1D4ED8',
        fill: 'rgba(29, 78, 216, 0.16)',
      },
    ];

    if (modelInfo.scores) {
      series.push({
        label: `Media ${modelInfo.fullName || 'modelului'}`,
        scores: modelInfo.scores,
        stroke: '#EA580C',
        fill: 'rgba(234, 88, 12, 0.08)',
        dashed: true,
      });
    }

    renderRadialChart(radarEl, series, { size: 'large', showScores: true });
  };

  const updateTco = (trim) => {
    if (!trim) return;
    const km = Number(kmSlider?.value || 10000);
    const surcharge = Number(surchargeSlider?.value || 0);
    const city = citySelect?.value || 'mediu';

    if (kmValEl) kmValEl.textContent = `${fmtNum(km, 0)} km/an`;
    if (surchargeValEl) surchargeValEl.textContent = `${surcharge}%`;

    const impozit = computeClientImpozit(trim, surcharge, taxGrid);
    const rca = computeClientRca(trim.powerKw, city);

    const fuel = String(trim.fuel || 'benzina').toLowerCase();
    let unitPrice = fuelPrices.benzina;
    let priceLabel = 'lei/l benzină';
    if (fuel === 'diesel') {
      unitPrice = fuelPrices.diesel;
      priceLabel = 'lei/l motorină';
    } else if (fuel === 'gpl') {
      unitPrice = fuelPrices.gpl;
      priceLabel = 'lei/l GPL';
    } else if (fuel === 'electric') {
      unitPrice = fuelPrices.electric;
      priceLabel = 'lei/kWh';
    } else if (fuel === 'phev') {
      unitPrice = fuelPrices.benzina;
      priceLabel = 'lei/l (mixt PHEV)';
    }

    const fuelCostLei = Math.round((km / 100) * (Number(trim.consumption) || 6) * unitPrice);
    const totalMid = impozit.finalLei + rca.midLei + fuelCostLei;
    const monthlyMid = Math.round(totalMid / 12);

    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setTxt('tco-trim-name', trim.name);
    setTxt('tco-impozit', fmtLei(impozit.finalLei));
    setTxt('tco-impozit-note', impozit.note);
    setTxt('tco-rca', `${fmtLei(rca.minLei)} – ${fmtLei(rca.maxLei)}`);
    setTxt('tco-fuel', fmtLei(fuelCostLei));
    setTxt(
      'tco-fuel-note',
      `${fmtNum(trim.consumption, 1)} ${trim.consumptionUnit || 'l/100km'} × ${fmtNum(unitPrice, 2)} ${priceLabel}`
    );
    setTxt('tco-total', fmtLei(totalMid));
    setTxt('tco-monthly', `~ ${fmtLei(monthlyMid)} / lună`);
  };

  const renderTrimsRows = () => {
    if (!trimsListEl) return;
    const adjustedAll = getAdjustedTrims();

    if (legalCountBtn) {
      const legalCnt = adjustedAll.filter((t) => t.legalStatus?.status === 'legal').length;
      legalCountBtn.textContent = `Doar legale (${legalCnt})`;
    }

    let filtered = adjustedAll;
    if (currentPhase === 'pre_facelift') {
      filtered = filtered.filter((t) => t.phase === 'pre_facelift' || t.phase === 'both');
    } else if (currentPhase === 'facelift') {
      filtered = filtered.filter((t) => t.phase === 'facelift' || t.phase === 'both');
    }
    if (currentFilter === 'legal') {
      filtered = filtered.filter((t) => t.legalStatus?.status === 'legal');
    }

    const ordered = sortTrimsClient(filtered, currentSort);

    if (ordered.length === 0) {
      trimsListEl.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; padding:28px; color:var(--ink-muted);">
            Nicio motorizare nu corespunde combinației curente de filtre. Apasă pe „Toate” ca să vezi toate versiunile.
          </td>
        </tr>
      `;
      return;
    }

    trimsListEl.innerHTML = ordered
      .map((trim) => {
        const isSelected = activeTrimId && trim.id === activeTrimId;
        const st = trim.legalStatus?.status || 'legal';
        const ccLabel = trim.displacementCc > 0 ? `${fmtNum(trim.displacementCc, 0)} cm³` : 'Electric';
        return `<tr class="trim-row${isSelected ? ' is-active' : ''}" data-trim-id="${escapeHtml(trim.id)}" data-status="${escapeHtml(st)}" data-phase="${escapeHtml(trim.phase || 'single')}">
          <td>
            <div class="trim-name-head">
              <span class="trim-name-main">${escapeHtml(trim.name)}</span>
              ${renderPhasePillHtml(trim)}
            </div>
            <span class="trim-name-sub">${escapeHtml(trim.fuelLabel)} · ${ccLabel} · ${escapeHtml(trim.transmission)} · ${escapeHtml(trim.euroNorm)}${trim.years ? ` · ${escapeHtml(trim.years)}` : ''}</span>
            ${trim.notes ? `<span class="trim-name-sub trim-note">${escapeHtml(trim.notes)}</span>` : ''}
          </td>
          <td class="num-cell">${renderPowerCellHtml(trim)}</td>
          <td class="num-cell">${fmtNum(trim.weightKg, 0)} kg</td>
          <td>
            <div class="num-cell" style="font-weight:700; margin-bottom:4px;">${fmtNum(trim.powerToWeight, 4)} kW/kg</div>
            ${statusBadgeHtml(trim.legalStatus, true)}
            ${trim._flippedToLegal ? `<span class="variant-legal-flip-note">Devine legală pe această caroserie!</span>` : ''}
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
            <button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(trim.id)}" data-trim-label="${escapeHtml(`${modelInfo.fullName} ${trim.name}`)}">+ Compară</button>
          </td>
        </tr>`;
      })
      .join('');

    syncCompareButtons(trimsListEl);
  };

  if (bodySwitcherEl && bodyVariants.length > 1) {
    bodySwitcherEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-body-variant-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.bodyVariantIdx);
      if (!bodyVariants[idx]) return;
      activeVariant = bodyVariants[idx];

      bodySwitcherEl.querySelectorAll('[data-body-variant-idx]').forEach((b) => {
        const isAct = Number(b.dataset.bodyVariantIdx) === idx;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });

      if (dimLengthEl && activeVariant.lengthMm) {
        dimLengthEl.textContent = `${fmtNum(activeVariant.lengthMm, 0)} mm`;
      }
      if (dimTrunkEl && activeVariant.trunkLiters) {
        dimTrunkEl.textContent = `${fmtNum(activeVariant.trunkLiters, 0)} l`;
      }
      if (variantSubEl) {
        const wDelta = Number(activeVariant.weightDeltaKg || 0);
        const wNote = wDelta > 0 ? ` (+${wDelta} kg față de bază)` : wDelta < 0 ? ` (${wDelta} kg față de bază)` : '';
        variantSubEl.innerHTML = `Caroserie activă: <strong>${escapeHtml(activeVariant.label)}</strong>${escapeHtml(wNote)} · Raportul kW/kg și greutatea sunt recalculate live.`;
      }

      renderTrimsRows();
      const cur = getActiveTrim();
      if (cur) {
        updateRadar(cur);
        updateTco(cur);
      }
    });
  }

  document.querySelectorAll('[data-phase-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentPhase = btn.dataset.phaseFilter || 'all';
      document.querySelectorAll('[data-phase-filter]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderTrimsRows();
    });
  });

  if (trimsListEl) {
    trimsListEl.addEventListener('click', (e) => {
      if (e.target.closest('.compare-toggle-btn')) return;
      const row = e.target.closest('.trim-row[data-trim-id]');
      if (!row) return;
      activeTrimId = row.dataset.trimId;
      const found = getActiveTrim();
      if (!found) return;
      trimsListEl.querySelectorAll('.trim-row').forEach((r) => {
        r.classList.toggle('is-active', r.dataset.trimId === found.id);
      });
      updateRadar(found);
      updateTco(found);
    });
  }

  document.querySelectorAll('[data-trims-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.trimsFilter || 'all';
      document.querySelectorAll('[data-trims-filter]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderTrimsRows();
    });
  });

  if (trimsSortEl) {
    trimsSortEl.addEventListener('change', () => {
      currentSort = trimsSortEl.value;
      renderTrimsRows();
    });
  }

  if (kmSlider) kmSlider.addEventListener('input', () => updateTco(getActiveTrim()));
  if (surchargeSlider) surchargeSlider.addEventListener('input', () => updateTco(getActiveTrim()));
  if (citySelect) citySelect.addEventListener('change', () => updateTco(getActiveTrim()));

  const initialActive = getActiveTrim();
  if (initialActive) {
    updateRadar(initialActive);
    updateTco(initialActive);
  }
}

/* ---------- Law Guide Interactive Buyer Checklist (/lege) ---------- */
function initBuyerChecklist() {
  const container = document.getElementById('buyer-checklist');
  if (!container) return;

  const checkboxes = Array.from(container.querySelectorAll('input[data-checklist-step]'));
  const progressText = document.getElementById('checklist-progress-text');
  const progressFill = document.getElementById('checklist-progress-fill');
  if (checkboxes.length === 0) return;

  let savedSteps = [];
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (raw) savedSteps = JSON.parse(raw);
    if (!Array.isArray(savedSteps)) savedSteps = [];
  } catch {
    savedSteps = [];
  }

  const updateProgress = () => {
    const checked = [];
    checkboxes.forEach((cb) => {
      const label = cb.closest('.checklist-item');
      if (label) label.classList.toggle('is-checked', cb.checked);
      if (cb.checked) checked.push(cb.dataset.checklistStep);
    });

    const pct = Math.round((checked.length / checkboxes.length) * 100);
    if (progressText) progressText.textContent = `${checked.length}/${checkboxes.length} bifate`;
    if (progressFill) progressFill.style.width = `${pct}%`;

    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore
    }
  };

  checkboxes.forEach((cb) => {
    cb.checked = savedSteps.includes(String(cb.dataset.checklistStep));
    cb.addEventListener('change', updateProgress);
  });

  updateProgress();
}

/* ---------- Bootstrap ---------- */
function initApp() {
  initPhotoFallback();
  initMobileNav();
  initViewModeToggle();
  initCompareDelegation();
  initCatalogPage();
  initModelDetailPage();
  initBuyerChecklist();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
