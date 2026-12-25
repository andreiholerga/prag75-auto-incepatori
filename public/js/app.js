/**
 * Prag75 — Core Interactive Application Controller
 * Handles:
 * - Mobile nav & mobile filter drawer
 * - Persistent Comparison Tray (localStorage: prag75_compare) + nav badge
 * - Live AJAX Catalog filtering, presets, active chips, sort & URL sync
 * - Model Detail interactive trim sorting/filtering, 2-series Radial Chart & live Romania TCO estimator
 * - Law Guide (/lege) interactive buyer checklist with localStorage persistence
 */

import { renderRadialChart, hydrateRadialCharts } from './radialChart.js';
import { hydrateSilhouettes } from './silhouettes.js';

const COMPARE_STORAGE_KEY = 'prag75_compare';
const CHECKLIST_STORAGE_KEY = 'prag75_buyer_checklist';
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

export function statusBadgeHtml(legalStatus, short = false) {
  const st = legalStatus?.status || 'legal';
  const text = short
    ? legalStatus?.shortLabel ||
      (st === 'legal' ? 'Legal' : st === 'fine_only' ? 'Amendă' : 'Interzis')
    : legalStatus?.label ||
      (st === 'legal'
        ? 'Legal (≤ 0,075 kW/kg)'
        : st === 'fine_only'
          ? 'Amendă fără suspendare'
          : 'Suspendare 90 zile');
  return `<span class="badge badge-${escapeHtml(st)}">${escapeHtml(text)}</span>`;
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
    // Replace oldest so user never gets stuck, or notify smoothly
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
    btn.textContent = active ? '✓ În comparație' : '+ Compară';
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

  // Hide floating tray on /comparatie itself since full comparator is already on screen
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
      <button type="button" class="btn btn-ghost btn-sm" id="tray-clear-btn" style="color:rgba(255,255,255,0.78);">Golește</button>
      <a href="/comparatie?ids=${idsParam}" class="btn btn-accent btn-sm">Compară acum (${items.length}/${MAX_COMPARE_ITEMS})</a>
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

/* ---------- Catalog Live AJAX Filtering (/masini & SEO Category Pages) ---------- */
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
      <div class="model-card-silhouette" data-silhouette="${escapeHtml(model.bodyType)}" data-length="${escapeHtml(model.dimensions?.lengthMm || '')}" data-weight="${escapeHtml(primaryTrim?.weightKg || model.minWeightKg || '')}"></div>
      <div class="model-card-radar">
        <div class="radial-chart-wrap radial-size-compact" data-radial-size="compact" data-radial-label="${escapeHtml(model.fullName)}" data-radial-scores='${escapeHtml(JSON.stringify(model.scores || {}))}' data-radial-meta='${escapeHtml(JSON.stringify(radialMeta))}'></div>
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
            ${statusBadgeHtml(t.legalStatus, true)}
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

const PRESET_DEFINITIONS = {
  budget_7k: { label: 'Sub 7.000 €', set: { legal: 'legal', maxPrice: '7000', sort: 'recommended' } },
  urban_park: { label: 'Ușor de parcat (< 4,1 m)', set: { legal: 'legal', maxLength: '4100', sort: 'consumption' } },
  eco_5l: { label: 'Consum mic (≤ 5,5 l)', set: { legal: 'legal', sort: 'consumption' }, extra: { maxConsumption: '5.5' } },
  top_reliable: { label: 'Top Fiabilitate', set: { legal: 'legal', sort: 'reliable' }, extra: { minReliability: '85' } },
  suv_legal: { label: 'SUV Legal ≤ 0,075', set: { legal: 'legal', body: ['suv'], sort: 'recommended' } },
  near_limit: { label: 'Aproape de limită (0,065–0,075)', set: { legal: 'legal', minRatio: '0.065', maxRatio: '0.075', sort: 'ratio_desc' } },
};

const FILTER_LABELS = {
  q: 'Căutare',
  legal: 'Status',
  minPrice: 'Preț min.',
  maxPrice: 'Preț max.',
  minCc: 'Cilindree min.',
  maxCc: 'Cilindree max.',
  minLength: 'Lungime min.',
  maxLength: 'Lungime max.',
  maxWidth: 'Lățime max.',
  maxHeight: 'Înălțime max.',
  minWeight: 'Masă min.',
  maxWeight: 'Masă max.',
  minPowerKw: 'Putere min.',
  maxPowerKw: 'Putere max.',
  minRatio: 'Raport min.',
  maxRatio: 'Raport max.',
  fuel: 'Combustibil',
  body: 'Caroserie',
  brands: 'Marcă',
  countries: 'Țară',
  transmission: 'Transmisie',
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
  const brandSearchInput = document.getElementById('brand-filter-search');
  const powerHintEl = document.getElementById('power-cp-hint');

  const basePath = form.dataset.basePath || '/masini';
  let lockedFilters = {};
  try {
    lockedFilters = JSON.parse(form.dataset.lockedFilters || '{}');
  } catch {
    lockedFilters = {};
  }

  let activePreset = new URLSearchParams(window.location.search).get('preset') || '';
  let abortCtrl = null;

  // Create mobile backdrop for drawer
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

  // Brand live search inside sidebar
  if (brandSearchInput) {
    brandSearchInput.addEventListener('input', () => {
      const needle = brandSearchInput.value.trim().toLowerCase();
      document.querySelectorAll('#brand-filter-list .check-item').forEach((item) => {
        const name = item.dataset.brandName || '';
        item.style.display = !needle || name.includes(needle) ? '' : 'none';
      });
    });
  }

  // Live kW -> CP hint in Power filter
  const updatePowerHint = () => {
    if (!powerHintEl) return;
    const minKw = Number(form.querySelector('input[name="minPowerKw"]')?.value);
    const maxKw = Number(form.querySelector('input[name="maxPowerKw"]')?.value);
    const parts = [];
    if (minKw > 0) parts.push(`Min: ${minKw} kW ≈ ${Math.round(minKw * 1.35962)} CP`);
    if (maxKw > 0) parts.push(`Max: ${maxKw} kW ≈ ${Math.round(maxKw * 1.35962)} CP`);
    powerHintEl.textContent =
      parts.length > 0
        ? parts.join(' · ')
        : 'Ex: 74 kW ≈ 100 CP · 85 kW ≈ 115 CP · 110 kW ≈ 150 CP';
  };
  updatePowerHint();

  const collectQueryParams = () => {
    const params = new URLSearchParams();
    const fd = new FormData(form);

    // Multi-value checkbox groups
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

    // Apply locked category filters (e.g., on /marca/dacia, /caroserie/suv, /combustibil/hibrid)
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

    return params;
  };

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
      const map = { all: 'Toate statusurile', fine_only: 'Zonă amendă', suspended: 'Interzise (> 0,082)' };
      addChip('legal', map[legal] || legal);
    }

    if (activePreset && PRESET_DEFINITIONS[activePreset]) {
      addChip('preset', PRESET_DEFINITIONS[activePreset].label);
    }

    const scalarFields = [
      ['minPrice', '€'],
      ['maxPrice', '€'],
      ['minCc', 'cm³'],
      ['maxCc', 'cm³'],
      ['minLength', 'mm'],
      ['maxLength', 'mm'],
      ['maxWidth', 'mm'],
      ['maxHeight', 'mm'],
      ['minWeight', 'kg'],
      ['maxWeight', 'kg'],
      ['minPowerKw', 'kW'],
      ['maxPowerKw', 'kW'],
      ['minRatio', 'kW/kg'],
      ['maxRatio', 'kW/kg'],
    ];
    scalarFields.forEach(([key, unit]) => {
      const v = params.get(key);
      if (v) addChip(key, `${v} ${unit}`);
    });

    ['fuel', 'body', 'brands', 'countries', 'transmission', 'euro'].forEach((key) => {
      const val = params.get(key);
      if (!val) return;
      const lockedSet = new Set(lockedFilters[key] || []);
      val.split(',').forEach((item) => {
        if (lockedSet.has(item)) return; // Don't show removable chip for page's locked category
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
      <button type="button" class="btn btn-ghost btn-sm" id="chips-clear-all">Resetează filtrele</button>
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
        updatePowerHint();
        fetchCatalog();
      });
    });

    const clearAllBtn = activeFiltersBar.querySelector('#chips-clear-all');
    if (clearAllBtn) clearAllBtn.addEventListener('click', resetAllFilters);
  };

  const syncPresetButtons = () => {
    document.querySelectorAll('.preset-chip[data-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.preset === activePreset);
    });
  };

  const resetAllFilters = () => {
    activePreset = '';
    form.querySelectorAll('input[type="search"], input[type="text"], input[type="number"]').forEach((el) => {
      if (el.id !== 'brand-filter-search') el.value = '';
    });
    form.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      const locked = lockedFilters[cb.name] || [];
      cb.checked = locked.includes(cb.value);
    });
    const defaultLegal = basePath.startsWith('/marca/') ? 'all' : 'legal';
    const legalRadio = form.querySelector(`input[name="legal"][value="${defaultLegal}"]`);
    if (legalRadio) legalRadio.checked = true;
    if (sortSelect) sortSelect.value = 'recommended';
    syncPresetButtons();
    updatePowerHint();
    fetchCatalog();
  };

  const fetchCatalog = async () => {
    const params = collectQueryParams();
    renderActiveChips(params);

    // Sync browser URL cleanly without reloading
    const urlParams = new URLSearchParams(params);
    // Avoid duplicating locked filter in category URL if it matches default
    for (const [k, vals] of Object.entries(lockedFilters)) {
      if (urlParams.get(k) === vals.join(',')) urlParams.delete(k);
    }
    const qs = urlParams.toString();
    const newUrl = qs ? `${basePath}?${qs}` : basePath;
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
        resultsSummary.innerHTML = `<strong>${data.totalModels}</strong> modele · <strong>${data.totalMatchingTrims}</strong> motorizări corespund filtrelor`;
      }

      if (!data.models || data.models.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>Niciun model nu corespunde combinației curente de filtre</h3>
            <p>Încearcă să mărești bugetul maxim, să elimini o restricție de dimensiune sau să incluzi toate statusurile legale.</p>
            <button type="button" class="btn btn-primary" id="empty-reset-btn">Resetează filtrele</button>
          </div>
        `;
        const emptyReset = grid.querySelector('#empty-reset-btn');
        if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);
      } else {
        grid.innerHTML = data.models.map((m) => buildModelCardHtml(m)).join('');
        hydrateRadialCharts(grid);
        hydrateSilhouettes(grid);
        syncCompareButtons(grid);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.warn('Prag75 catalog filter fetch failed:', err);
      }
    } finally {
      grid.classList.remove('is-loading');
    }
  };

  const debouncedFetch = debounce(fetchCatalog, 150);

  // Form events
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    fetchCatalog();
    closeDrawer();
  });

  form.addEventListener('input', (e) => {
    if (e.target.id === 'brand-filter-search') return;
    activePreset = '';
    syncPresetButtons();
    if (e.target.name === 'minPowerKw' || e.target.name === 'maxPowerKw') {
      updatePowerHint();
    }
    debouncedFetch();
  });

  form.addEventListener('change', (e) => {
    if (e.target.id === 'brand-filter-search') return;
    if (e.target.type === 'checkbox' || e.target.type === 'radio') {
      activePreset = '';
      syncPresetButtons();
      fetchCatalog();
    }
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => fetchCatalog());
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAllFilters);
  }

  // Quick bracket mini-pills (data-quick-set='{"maxPrice":"7000"}')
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
        updatePowerHint();
        fetchCatalog();
      } catch {
        // ignore invalid JSON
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

      // Clear previous non-locked inputs first
      form.querySelectorAll('input[type="search"], input[type="text"], input[type="number"]').forEach((el) => {
        if (el.id !== 'brand-filter-search') el.value = '';
      });
      form.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        const locked = lockedFilters[cb.name] || [];
        cb.checked = locked.includes(cb.value);
      });

      activePreset = id;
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
      updatePowerHint();
      fetchCatalog();
    });
  });

  // Render initial active chips on load
  renderActiveChips(collectQueryParams());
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
    note: `${units} fracțiuni × 200 cm³ × ${rate.toFixed(1).replace('.', ',')} lei${surcharge > 0 ? ` (+${surcharge}% local)` : ''}`,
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
  const fuelPrices = data.fuelPrices || { benzina: 7.45, diesel: 7.55, gpl: 3.65, electric: 1.35 };
  const taxGrid = data.taxGrid;

  let currentFilter = 'all';
  let currentSort = 'recommended';
  let activeTrim = trims.find((t) => t.id === data.selectedTrimId) || trims[0];

  const updateRadar = (trim) => {
    if (!radarEl || !trim) return;
    if (radarCaption) radarCaption.textContent = trim.name;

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
        stroke: '#153E4D',
        fill: 'rgba(21, 62, 77, 0.18)',
      },
    ];

    if (modelInfo.scores) {
      series.push({
        label: `Media ${modelInfo.fullName || 'modelului'}`,
        scores: modelInfo.scores,
        stroke: '#C25934',
        fill: 'rgba(194, 89, 52, 0.08)',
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
    const filtered =
      currentFilter === 'legal'
        ? trims.filter((t) => t.legalStatus?.status === 'legal')
        : trims;
    const ordered = sortTrimsClient(filtered, currentSort);

    if (ordered.length === 0) {
      trimsListEl.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; padding:24px; color:var(--ink-muted);">
            Nu există motorizări sub pragul 0,075 kW/kg pentru acest model. Comută pe „Toate” pentru a vedea variantele analizate.
          </td>
        </tr>
      `;
      return;
    }

    trimsListEl.innerHTML = ordered
      .map((trim) => {
        const isSelected = activeTrim && trim.id === activeTrim.id;
        const st = trim.legalStatus?.status || 'legal';
        const powerExtra = trim.peakKw
          ? ` <span class="trim-name-sub">vârf ${trim.peakKw} kW · P.2 continuu</span>`
          : '';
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
            ${statusBadgeHtml(trim.legalStatus, true)}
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
            <button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(trim.id)}" data-trim-label="${escapeHtml(`${modelInfo.fullName} ${trim.name}`)}">+ Compară</button>
          </td>
        </tr>`;
      })
      .join('');

    syncCompareButtons(trimsListEl);
  };

  // Row click selects trim and updates radar + TCO
  if (trimsListEl) {
    trimsListEl.addEventListener('click', (e) => {
      if (e.target.closest('.compare-toggle-btn')) return;
      const row = e.target.closest('.trim-row[data-trim-id]');
      if (!row) return;
      const found = trims.find((t) => t.id === row.dataset.trimId);
      if (!found) return;
      activeTrim = found;
      trimsListEl.querySelectorAll('.trim-row').forEach((r) => {
        r.classList.toggle('is-active', r.dataset.trimId === found.id);
      });
      updateRadar(activeTrim);
      updateTco(activeTrim);
    });
  }

  // Filter buttons (Toate / Doar legale)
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

  // TCO interactive controls
  if (kmSlider) kmSlider.addEventListener('input', () => updateTco(activeTrim));
  if (surchargeSlider) surchargeSlider.addEventListener('input', () => updateTco(activeTrim));
  if (citySelect) citySelect.addEventListener('change', () => updateTco(activeTrim));

  // Initial upgrade to 2-series radar (selected trim vs model average)
  if (activeTrim) {
    updateRadar(activeTrim);
    updateTco(activeTrim);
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
    if (progressText) progressText.textContent = `${checked.length}/${checkboxes.length} verificate`;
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
  initMobileNav();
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
