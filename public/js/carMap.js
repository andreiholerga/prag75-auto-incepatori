/**
 * Prag75 v2 — Harta Mașinilor (/harta)
 * Interactive Retina Canvas scatter/bubble explorer for ~240 car models in Romania.
 * Zero external dependencies; uses Prag75's 5-axis SVG radialChart.js for preview cards.
 */

import { renderRadialChart } from './radialChart.js';

const COMPARE_STORAGE_KEY = 'prag75_compare';
const LEGAL_LIMIT_RATIO = 0.075;
const FINE_LIMIT_RATIO = 0.082;
const FONT_FAMILY = '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const DISPLAY_FONT = '"Bricolage Grotesque", "DM Sans", -apple-system, sans-serif';

/* ---------- Helpers ---------- */

function toFinite(val) {
  if (val === null || val === undefined || val === '') return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtRo(val, decimals = 0) {
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString('ro-RO', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[șş]/g, 's')
    .replace(/[țţ]/g, 't')
    .replace(/[ăâ]/g, 'a')
    .replace(/î/g, 'i')
    .trim();
}

/** Deterministic pseudo-random in [-1, 1] from string seed (for tiny tie-breaking jitter). */
function seededJitter(seed) {
  let h = 2166136261;
  const s = String(seed || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) / 4294967295) * 2 - 1;
}

function shortCanvasLabel(model) {
  let name = String(model.fullName || model.name || '').trim();
  name = name
    .replace(/^Volkswagen\s+/i, 'VW ')
    .replace(/^Mercedes-Benz\s+/i, 'Mercedes ')
    .replace(/^Alfa Romeo\s+/i, 'Alfa ')
    .replace(/^Mitsubishi\s+/i, 'Mitsub. ')
    .replace(/^Chevrolet\s+/i, 'Chevy ')
    .replace(/\s+Active Tourer/i, ' AT');
  if (name.length > 22) {
    name = `${name.slice(0, 20).trimEnd()}…`;
  }
  return name;
}

function isPureElectric(model) {
  const fuels = Array.isArray(model.fuels) ? model.fuels : [];
  return fuels.length > 0 && fuels.every((f) => f === 'electric');
}

function getCompareIds() {
  try {
    const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.map((item) => item?.id).filter(Boolean));
  } catch {
    return new Set();
  }
}

/* ---------- Metrics, Sizes, Colors & Presets ---------- */

const METRICS = {
  price: {
    key: 'price',
    label: 'Preț mediu (€)',
    shortLabel: 'Preț mediu',
    axisLabel: 'Preț mediu (€)',
    accessor: (m) => toFinite(m.avgPriceEur) ?? toFinite(m.minPriceEur),
    formatTick: (v) => `${fmtRo(Math.round(v), 0)} €`,
    formatValue: (v) => `${fmtRo(Math.round(v), 0)} €`,
    hardMin: 0,
    minSpan: 1500,
    minZoomSpan: 300,
    maxJitter: 65,
    padRatio: 0.07,
  },
  reliability: {
    key: 'reliability',
    label: 'Fiabilitate (0–100)',
    shortLabel: 'Fiabilitate',
    axisLabel: 'Scor fiabilitate (0–100)',
    accessor: (m) => toFinite(m.scores?.reliability),
    formatTick: (v) => String(Math.round(v)),
    formatValue: (v) => `${Math.round(v)}/100`,
    hardMin: 30,
    hardMax: 102,
    minSpan: 8,
    minZoomSpan: 2,
    maxJitter: 0.22,
    padRatio: 0.08,
  },
  consumption: {
    key: 'consumption',
    label: 'Consum (l/100km)',
    shortLabel: 'Consum',
    axisLabel: 'Consum (l/100km · mai mic = mai economic)',
    accessor: (m) => {
      const c = toFinite(m.bestConsumption) ?? toFinite(m.minConsumption);
      if (c === null) return null;
      if (isPureElectric(m) && c > 10) {
        return +(c * 0.18).toFixed(1);
      }
      return c;
    },
    formatTick: (v) => `${fmtRo(v, 1)} l`,
    formatValue: (v, m) => {
      const raw = toFinite(m?.rawConsumption) ?? toFinite(m?.bestConsumption) ?? toFinite(m?.minConsumption);
      if (m?.consumptionUnit === 'kWh/100km' && raw !== null) {
        return `${fmtRo(raw, 1)} kWh/100km`;
      }
      if (m && isPureElectric(m) && raw !== null && raw > 10) {
        return `${fmtRo(raw, 1)} kWh/100km`;
      }
      return `${fmtRo(v, 1)} l/100km`;
    },
    hardMin: 0,
    minSpan: 1.0,
    minZoomSpan: 0.35,
    maxJitter: 0.04,
    padRatio: 0.1,
  },
  year: {
    key: 'year',
    label: 'An fabricație (Vechime)',
    shortLabel: 'An fabricație',
    axisLabel: 'An mediu fabricație',
    accessor: (m) =>
      toFinite(m.avgYear) ??
      (toFinite(m.yearStart) !== null && toFinite(m.yearEnd) !== null
        ? Math.round((m.yearStart + m.yearEnd) / 2)
        : toFinite(m.yearEnd)),
    formatTick: (v) => String(Math.round(v)),
    formatValue: (v, m) =>
      m && m.yearStart && m.yearEnd ? `${m.yearStart}–${m.yearEnd}` : String(Math.round(v)),
    hardMin: 1989,
    hardMax: 2027.5,
    minSpan: 3,
    minZoomSpan: 1.0,
    maxJitter: 0.08,
    padRatio: 0.07,
  },
  recommended: {
    key: 'recommended',
    label: 'Scor recomandat începători (0–100)',
    shortLabel: 'Recomandat',
    axisLabel: 'Scor recomandat începători (0–100)',
    accessor: (m) => toFinite(m.scores?.recommended),
    formatTick: (v) => String(Math.round(v)),
    formatValue: (v) => `${Math.round(v)}/100`,
    hardMin: 20,
    hardMax: 102,
    minSpan: 8,
    minZoomSpan: 2,
    maxJitter: 0.22,
    padRatio: 0.08,
  },
  popularity: {
    key: 'popularity',
    label: 'Popularitate în România (0–100)',
    shortLabel: 'Popularitate RO',
    axisLabel: 'Popularitate în România (0–100)',
    accessor: (m) => toFinite(m.scores?.popularity),
    formatTick: (v) => String(Math.round(v)),
    formatValue: (v) => `${Math.round(v)}/100`,
    hardMin: 15,
    hardMax: 102,
    minSpan: 8,
    minZoomSpan: 2,
    maxJitter: 0.22,
    padRatio: 0.08,
  },
  ratio: {
    key: 'ratio',
    label: 'Raport putere/greutate (kW/kg)',
    shortLabel: 'Raport kW/kg',
    axisLabel: 'Raport putere / greutate (kW/kg)',
    accessor: (m) => toFinite(m.minRatio),
    formatTick: (v) => fmtRo(v, 3),
    formatValue: (v) => `${fmtRo(v, 4)} kW/kg`,
    hardMin: 0.012,
    minSpan: 0.008,
    minZoomSpan: 0.002,
    maxJitter: 0.00025,
    padRatio: 0.1,
    referenceLine: {
      value: LEGAL_LIMIT_RATIO,
      label: '0,075 kW/kg — Limita legală',
      color: '#DC2626',
    },
  },
  powerHp: {
    key: 'powerHp',
    label: 'Putere maximă legală (CP)',
    shortLabel: 'Putere (CP)',
    axisLabel: 'Putere maximă legală (CP)',
    accessor: (m) => toFinite(m.maxLegalHp) ?? toFinite(m.minPowerHp) ?? toFinite(m.maxPowerHp),
    formatTick: (v) => `${Math.round(v)} CP`,
    formatValue: (v) => `${Math.round(v)} CP`,
    hardMin: 30,
    minSpan: 15,
    minZoomSpan: 5,
    maxJitter: 0.4,
    padRatio: 0.08,
  },
  lengthMm: {
    key: 'lengthMm',
    label: 'Lungime (mm)',
    shortLabel: 'Lungime',
    axisLabel: 'Lungime caroserie (mm)',
    accessor: (m) => toFinite(m.lengthMm) ?? toFinite(m.dimensions?.lengthMm),
    formatTick: (v) => `${fmtRo(Math.round(v), 0)} mm`,
    formatValue: (v) => `${fmtRo(Math.round(v), 0)} mm`,
    hardMin: 2400,
    minSpan: 250,
    minZoomSpan: 80,
    maxJitter: 8,
    padRatio: 0.07,
  },
};

const COLOR_SCHEMES = {
  legal: {
    label: 'Status legal',
    categories: [
      { key: 'legal', label: 'Legală (≤ 0,075)', fill: '#16A34A', stroke: '#15803D' },
      { key: 'fine_only', label: 'La limită (amendă)', fill: '#D97706', stroke: '#B45309' },
      { key: 'suspended', label: 'Peste limită (suspendare)', fill: '#DC2626', stroke: '#B91C1C' },
    ],
    getKey(m) {
      if (m.bestStatus === 'legal' || m.hasLegal) return 'legal';
      if (m.bestStatus === 'fine_only') return 'fine_only';
      if (m.bestStatus === 'suspended') return 'suspended';
      const r = toFinite(m.minRatio);
      if (r === null) return 'legal';
      if (r <= LEGAL_LIMIT_RATIO) return 'legal';
      if (r <= FINE_LIMIT_RATIO) return 'fine_only';
      return 'suspended';
    },
  },
  fuel: {
    label: 'Combustibil',
    categories: [
      { key: 'benzina', label: 'Benzină', fill: '#2563EB', stroke: '#1D4ED8' },
      { key: 'diesel', label: 'Diesel', fill: '#475569', stroke: '#334155' },
      { key: 'hibrid', label: 'Hibrid', fill: '#059669', stroke: '#047857' },
      { key: 'gpl', label: 'Benzină + GPL', fill: '#EA580C', stroke: '#C2410C' },
      { key: 'electric', label: 'Electric', fill: '#7C3AED', stroke: '#6D28D9' },
      { key: 'phev', label: 'Plug-in Hybrid', fill: '#0D9488', stroke: '#0F766E' },
    ],
    getKey(m) {
      const fuels = Array.isArray(m.fuels) ? m.fuels : [];
      if (fuels.length === 1) return fuels[0];
      if (fuels.includes('electric') && fuels.length <= 1) return 'electric';
      if (fuels.includes('gpl')) return 'gpl';
      if (fuels.includes('hibrid')) return 'hibrid';
      if (fuels.includes('phev')) return 'phev';
      if (fuels.includes('electric')) return 'electric';
      if (fuels.includes('benzina')) return 'benzina';
      if (fuels.includes('diesel')) return 'diesel';
      return 'benzina';
    },
  },
  body: {
    label: 'Caroserie',
    categories: [
      { key: 'hatchback', label: 'Hatchback', fill: '#2563EB', stroke: '#1D4ED8' },
      { key: 'sedan', label: 'Sedan', fill: '#0F766E', stroke: '#115E59' },
      { key: 'suv', label: 'SUV / Crossover', fill: '#D97706', stroke: '#B45309' },
      { key: 'break', label: 'Break / Combi', fill: '#4F46E5', stroke: '#4338CA' },
      { key: 'city', label: 'City / Oraș', fill: '#DB2777', stroke: '#BE185D' },
      { key: 'coupe', label: 'Coupé', fill: '#DC2626', stroke: '#B91C1C' },
      { key: 'mpv', label: 'MPV / Familie', fill: '#65A30D', stroke: '#4D7C0F' },
    ],
    getKey(m) {
      return m.bodyType || 'hatchback';
    },
  },
  era: {
    label: 'Generație',
    categories: [
      { key: 'era_old', label: '1990–2008', fill: '#64748B', stroke: '#475569' },
      { key: 'era_mid', label: '2009–2017', fill: '#0284C7', stroke: '#0369A1' },
      { key: 'era_new', label: '2018–2026', fill: '#059669', stroke: '#047857' },
    ],
    getKey(m) {
      const y = METRICS.year.accessor(m) ?? 2016;
      if (y <= 2008) return 'era_old';
      if (y <= 2017) return 'era_mid';
      return 'era_new';
    },
  },
};

const PRESETS = {
  value: {
    key: 'value',
    label: 'Ieftine & Fiabile',
    x: 'price',
    y: 'reliability',
    size: 'popularity',
    color: 'legal',
    zone: {
      corner: 'top-left',
      text: 'Zonă ideală: accesibile & fiabile',
      accent: '#15803D',
      bg: 'rgba(236, 253, 245, 0.9)',
      border: 'rgba(134, 239, 172, 0.9)',
    },
  },
  eco: {
    key: 'eco',
    label: 'Buget vs Consum',
    x: 'price',
    y: 'consumption',
    size: 'recommended',
    color: 'fuel',
    zone: {
      corner: 'bottom-left',
      text: 'Zonă ideală: ieftine & economice',
      accent: '#15803D',
      bg: 'rgba(236, 253, 245, 0.9)',
      border: 'rgba(134, 239, 172, 0.9)',
    },
  },
  modern: {
    key: 'modern',
    label: 'Vechime vs Fiabilitate',
    x: 'year',
    y: 'reliability',
    size: 'popularity',
    color: 'body',
    zone: {
      corner: 'top-right',
      text: 'Mai noi & foarte fiabile',
      accent: '#1D4ED8',
      bg: 'rgba(239, 246, 255, 0.92)',
      border: 'rgba(147, 197, 253, 0.9)',
    },
  },
  power: {
    key: 'power',
    label: 'Preț vs Limită Legală (kW/kg)',
    x: 'price',
    y: 'ratio',
    size: 'recommended',
    color: 'legal',
    zone: {
      corner: 'bottom-left',
      text: 'Accesibile & sub limita de 0,075 kW/kg',
      accent: '#15803D',
      bg: 'rgba(236, 253, 245, 0.9)',
      border: 'rgba(134, 239, 172, 0.9)',
    },
  },
};

function getEditorialZone(xKey, yKey, activePreset) {
  if (activePreset && PRESETS[activePreset]) {
    const p = PRESETS[activePreset];
    if (p.x === xKey && p.y === yKey) return p.zone;
  }
  for (const preset of Object.values(PRESETS)) {
    if (preset.x === xKey && preset.y === yKey) return preset.zone;
  }
  return null;
}

/* ---------- Nice Tick Generator ---------- */

function generateNiceTicks(min, max, targetCount = 6, integerOnly = false) {
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return [min || 0];
  const range = max - min;
  const roughStep = range / Math.max(2, targetCount);
  const exp = Math.floor(Math.log10(roughStep));
  const pow10 = Math.pow(10, exp);
  const fraction = roughStep / pow10;

  let niceFraction;
  if (fraction <= 1.2) niceFraction = 1;
  else if (fraction <= 2.4) niceFraction = 2;
  else if (fraction <= 3.5) niceFraction = 2.5;
  else if (fraction <= 6.5) niceFraction = 5;
  else niceFraction = 10;

  let step = niceFraction * pow10;
  if (integerOnly && step < 1) step = 1;

  const start = Math.ceil((min - step * 1e-6) / step) * step;
  const ticks = [];
  let guard = 0;
  for (let v = start; v <= max + step * 1e-6 && guard < 40; v += step, guard++) {
    // Eliminate -0 / floating point tails
    const clean = Number(v.toFixed(6));
    if (clean >= min - step * 0.01 && clean <= max + step * 0.01) {
      ticks.push(clean);
    }
  }
  return ticks;
}

/* ---------- Main Controller ---------- */

class CarMapExplorer {
  constructor() {
    this.canvas = document.getElementById('car-map-canvas');
    this.canvasWrap =
      this.canvas?.closest('.car-map-canvas-wrap') || this.canvas?.parentElement || null;
    this.stage = document.getElementById('car-map-stage') || this.canvasWrap;
    if (!this.canvas || !this.canvasWrap) return;

    this.ctx = this.canvas.getContext('2d');

    // Controls
    this.els = {
      x: document.getElementById('map-x'),
      y: document.getElementById('map-y'),
      size: document.getElementById('map-size'),
      color: document.getElementById('map-color'),
      onlyLegal: document.getElementById('map-only-legal'),
      maxPrice: document.getElementById('map-max-price'),
      minYear: document.getElementById('map-min-year'),
      fuel: document.getElementById('map-fuel'),
      body: document.getElementById('map-body'),
      transmission: document.getElementById('map-transmission'),
      search: document.getElementById('map-search'),
      zoomIn: document.getElementById('map-zoom-in'),
      zoomOut: document.getElementById('map-zoom-out'),
      zoomReset: document.getElementById('map-zoom-reset'),
      zoomBox: document.getElementById('map-zoom-box'),
      zoomLevel: document.getElementById('map-zoom-level'),
      legend: document.getElementById('map-legend'),
      count: document.getElementById('map-count'),
      preview: document.getElementById('map-preview-card'),
      presets: Array.from(document.querySelectorAll('[data-map-preset]')),
    };

    // Data & State
    this.allModels = [];
    this.visibleModels = [];
    this.searchMatchSet = new Set();
    this.searchQuery = '';
    this.activeLegendKey = null;

    this.state = {
      preset: 'value',
      xKey: this.els.x?.value || 'price',
      yKey: this.els.y?.value || 'reliability',
      sizeKey: this.els.size?.value || 'popularity',
      colorKey: this.els.color?.value || 'legal',
    };

    // Canvas geometry
    this.width = 800;
    this.height = 540;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.pad = { top: 28, right: 26, bottom: 52, left: 70 };

    // Base & current data viewport domains
    this.baseDomain = { xMin: 0, xMax: 35000, yMin: 50, yMax: 100 };
    this.viewDomain = { xMin: 0, xMax: 35000, yMin: 50, yMax: 100 };
    this.viewAnim = null;

    // Animated node screen/normalized state keyed by slug
    this.nodePositions = new Map();
    this.animStart = 0;
    this.animDuration = 360;
    this.animating = false;
    this.rafId = null;

    // Rendered screen dots cache for hit-testing
    this.renderedNodes = [];

    // Interaction state
    this.hoveredSlug = null;
    this.lockedSlug = null;
    this.pointerPos = { x: 0, y: 0, inside: false };
    this.dragging = false;
    this.dragMoved = false;
    this.dragStart = { x: 0, y: 0, view: null };
    this.boxZoomMode = false;
    this.boxZoomRect = null;
    this.pinchState = null;

    this.init();
  }

  async init() {
    this.bindControls();
    this.bindCanvasEvents();
    this.setupResizeObserver();
    this.syncPresetButtons();

    await this.loadData();

    // Ensure initial dropdowns match default state if preset is set
    this.recomputeVisible(false);
    this.computeBaseDomain(true);
    this.renderLegend();
    this.updateCount();
    this.updateZoomUI();
    this.renderPreviewCard(null);
    this.scheduleDraw();

    window.addEventListener('prag75:compare-changed', () => this.syncPreviewCompareBtn());
    window.addEventListener('storage', (e) => {
      if (e.key === COMPARE_STORAGE_KEY) this.syncPreviewCompareBtn();
    });
  }

  async loadData() {
    let rawModels = null;

    // 1. Try preloaded JSON in #prag75-page-data
    const inlineEl = document.getElementById('prag75-page-data');
    if (inlineEl) {
      try {
        const parsed = JSON.parse(inlineEl.textContent || '{}');
        if (Array.isArray(parsed)) rawModels = parsed;
        else if (Array.isArray(parsed.models)) rawModels = parsed.models;
        else if (Array.isArray(parsed.mapModels)) rawModels = parsed.mapModels;
      } catch {
        // Fallback to fetch
      }
    }

    // 2. Fallback to GET /api/map
    if (!rawModels || rawModels.length === 0) {
      try {
        const res = await fetch('/api/map', { headers: { Accept: 'application/json' } });
        if (res.ok) {
          const data = await res.json();
          rawModels = Array.isArray(data) ? data : data.models || [];
        }
      } catch (err) {
        console.error('Prag75 carMap fetch error:', err);
      }
    }

    this.allModels = (rawModels || []).map((m) => this.normalizeModel(m));
  }

  normalizeModel(m) {
    const yearStart = toFinite(m.yearStart) ?? 2015;
    const yearEnd = toFinite(m.yearEnd) ?? yearStart;
    const avgYear = toFinite(m.avgYear) ?? Math.round((yearStart + yearEnd) / 2);
    const minRatio = toFinite(m.minRatio);
    const hasLegal =
      typeof m.hasLegal === 'boolean'
        ? m.hasLegal
        : (m.compliantTrimsCount ?? 0) > 0 || (minRatio !== null && minRatio <= LEGAL_LIMIT_RATIO);
    const bestStatus =
      m.bestStatus ||
      (hasLegal
        ? 'legal'
        : minRatio !== null && minRatio <= FINE_LIMIT_RATIO
          ? 'fine_only'
          : 'suspended');

    const fullName = m.fullName || `${m.brand || ''} ${m.name || ''}`.trim() || m.slug;

    return {
      ...m,
      fullName,
      yearStart,
      yearEnd,
      avgYear,
      hasLegal,
      bestStatus,
      fuels: Array.isArray(m.fuels) ? m.fuels : [],
      transmissions: Array.isArray(m.transmissions) ? m.transmissions : [],
      scores: {
        popularity: toFinite(m.scores?.popularity) ?? 65,
        reliability: toFinite(m.scores?.reliability) ?? 72,
        economy: toFinite(m.scores?.economy) ?? 70,
        affordability: toFinite(m.scores?.affordability) ?? 70,
        recommended: toFinite(m.scores?.recommended) ?? 72,
      },
      _searchKey: normalizeText(`${fullName} ${m.brand || ''} ${m.name || ''} ${m.bodyLabel || ''} ${m.slug || ''}`),
      _jx: seededJitter(`${m.slug}-x`),
      _jy: seededJitter(`${m.slug}-y`),
    };
  }

  /* ---------- Controls & Events ---------- */

  bindControls() {
    // Axis / visual selectors
    if (this.els.x) {
      this.els.x.addEventListener('change', () => {
        this.state.xKey = this.els.x.value;
        this.state.preset = this.detectMatchingPreset();
        this.syncPresetButtons();
        this.onMetricChange();
      });
    }

    if (this.els.y) {
      this.els.y.addEventListener('change', () => {
        this.state.yKey = this.els.y.value;
        this.state.preset = this.detectMatchingPreset();
        this.syncPresetButtons();
        this.onMetricChange();
      });
    }

    if (this.els.size) {
      this.els.size.addEventListener('change', () => {
        this.state.sizeKey = this.els.size.value;
        this.state.preset = this.detectMatchingPreset();
        this.syncPresetButtons();
        this.triggerAnimation();
      });
    }

    if (this.els.color) {
      this.els.color.addEventListener('change', () => {
        this.state.colorKey = this.els.color.value;
        this.activeLegendKey = null;
        this.state.preset = this.detectMatchingPreset();
        this.syncPresetButtons();
        this.renderLegend();
        this.scheduleDraw();
      });
    }

    // Presets
    this.els.presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.mapPreset;
        if (!key || !PRESETS[key]) return;
        this.applyPreset(key);
      });
    });

    // Live filters
    const filterHandler = () => {
      this.viewAnim = null;
      this.recomputeVisible(false);
      this.computeBaseDomain(true);
      this.updateCount();
      this.renderLegend();
      this.updateZoomUI();
      if (this.lockedSlug && !this.visibleModels.some((m) => m.slug === this.lockedSlug)) {
        this.lockedSlug = null;
        this.renderPreviewCard(null);
      }
      this.triggerAnimation();
    };

    [
      this.els.onlyLegal,
      this.els.fuel,
      this.els.body,
      this.els.transmission,
    ].forEach((el) => {
      if (el) el.addEventListener('change', filterHandler);
    });

    [this.els.maxPrice, this.els.minYear].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', filterHandler);
      el.addEventListener('change', filterHandler);
    });

    if (this.els.search) {
      this.els.search.addEventListener('input', () => {
        this.searchQuery = this.els.search.value.trim();
        this.updateSearchMatches();
        this.updateCount();
        this.scheduleDraw();
      });
      this.els.search.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && this.searchMatchSet.size > 0) {
          e.preventDefault();
          const matched = this.visibleModels.filter((m) => this.searchMatchSet.has(m.slug));
          this.focusModelsOnMap(matched);
          if (matched.length === 1) {
            this.lockedSlug = matched[0].slug;
            this.renderPreviewCard(matched[0]);
          }
        } else if (e.key === 'Escape' && this.els.search.value) {
          this.els.search.value = '';
          this.searchQuery = '';
          this.updateSearchMatches();
          this.updateCount();
          this.scheduleDraw();
        }
      });
    }

    // Zoom buttons (smooth animated)
    if (this.els.zoomIn) {
      this.els.zoomIn.addEventListener('click', () => this.zoomByFactor(0.64, true));
    }
    if (this.els.zoomOut) {
      this.els.zoomOut.addEventListener('click', () => this.zoomByFactor(1.56, true));
    }
    if (this.els.zoomReset) {
      this.els.zoomReset.addEventListener('click', () => this.resetZoom(true));
    }
    if (this.els.zoomBox) {
      this.els.zoomBox.addEventListener('click', () => this.setBoxZoomMode(!this.boxZoomMode));
    }

    // Keyboard shortcuts when not typing in an input/select
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'Escape') {
        if (this.boxZoomMode || this.boxZoomRect) {
          this.boxZoomRect = null;
          this.setBoxZoomMode(false);
          this.scheduleDraw();
          return;
        }
        if (this.lockedSlug) {
          this.lockedSlug = null;
          this.renderPreviewCard(this.getModelBySlug(this.hoveredSlug));
          this.scheduleDraw();
        }
        return;
      }

      if (inField || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        this.zoomByFactor(0.64, true);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        this.zoomByFactor(1.56, true);
      } else if (e.key === '0') {
        e.preventDefault();
        this.resetZoom(true);
      }
    });
  }

  applyPreset(presetKey) {
    const preset = PRESETS[presetKey];
    if (!preset) return;

    this.state.preset = presetKey;
    this.state.xKey = preset.x;
    this.state.yKey = preset.y;
    this.state.sizeKey = preset.size;
    this.state.colorKey = preset.color;
    this.activeLegendKey = null;

    if (this.els.x) this.els.x.value = preset.x;
    if (this.els.y) this.els.y.value = preset.y;
    if (this.els.size) this.els.size.value = preset.size;
    if (this.els.color) this.els.color.value = preset.color;

    // On "Preț vs Limită legală", show ALL models (green, amber, red) around the 0.075 kW/kg line
    if (presetKey === 'power' && this.els.onlyLegal && this.els.onlyLegal.type === 'checkbox') {
      this.els.onlyLegal.checked = false;
    }

    this.syncPresetButtons();
    this.onMetricChange();
    this.renderLegend();
  }

  detectMatchingPreset() {
    for (const p of Object.values(PRESETS)) {
      if (
        p.x === this.state.xKey &&
        p.y === this.state.yKey &&
        p.size === this.state.sizeKey &&
        p.color === this.state.colorKey
      ) {
        return p.key;
      }
    }
    return null;
  }

  syncPresetButtons() {
    this.els.presets.forEach((btn) => {
      const active = btn.dataset.mapPreset === this.state.preset;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  onMetricChange() {
    this.viewAnim = null;
    this.snapshotCurrentNodePositions();
    this.recomputeVisible(false);
    this.computeBaseDomain(true);
    this.updateCount();
    this.updateZoomUI();
    this.triggerAnimation();
    if (this.lockedSlug) {
      this.renderPreviewCard(this.getModelBySlug(this.lockedSlug));
    }
  }

  /* ---------- Filtering & Search ---------- */

  readFilterValues() {
    const onlyLegal = this.els.onlyLegal
      ? this.els.onlyLegal.type === 'checkbox'
        ? this.els.onlyLegal.checked
        : this.els.onlyLegal.value === 'legal' || this.els.onlyLegal.value === 'true'
      : false;

    const maxPrice = toFinite(this.els.maxPrice?.value);
    const minYear = toFinite(this.els.minYear?.value);
    const fuel = this.els.fuel?.value && this.els.fuel.value !== 'all' ? this.els.fuel.value : '';
    const body = this.els.body?.value && this.els.body.value !== 'all' ? this.els.body.value : '';
    const transmission =
      this.els.transmission?.value && this.els.transmission.value !== 'all'
        ? this.els.transmission.value
        : '';

    return { onlyLegal, maxPrice, minYear, fuel, body, transmission };
  }

  recomputeVisible() {
    const f = this.readFilterValues();
    const xMetric = METRICS[this.state.xKey] || METRICS.price;
    const yMetric = METRICS[this.state.yKey] || METRICS.reliability;

    this.visibleModels = this.allModels.filter((m) => {
      if (f.onlyLegal && !m.hasLegal) return false;
      if (f.maxPrice !== null && f.maxPrice > 0) {
        const price = toFinite(m.avgPriceEur) ?? toFinite(m.minPriceEur);
        if (price !== null && price > f.maxPrice) return false;
      }
      if (f.minYear !== null && f.minYear >= 1990) {
        if (m.yearEnd < f.minYear) return false;
      }
      if (f.fuel && !m.fuels.includes(f.fuel)) return false;
      if (f.body) {
        const bodies = Array.isArray(m.bodyTypes) && m.bodyTypes.length > 0 ? m.bodyTypes : [m.bodyType];
        if (!bodies.includes(f.body)) return false;
      }
      if (f.transmission && !m.transmissions.includes(f.transmission)) return false;

      // Must have finite coordinates on active X and Y axes
      const xv = xMetric.accessor(m);
      const yv = yMetric.accessor(m);
      return xv !== null && yv !== null;
    });

    this.updateSearchMatches();
  }

  updateSearchMatches() {
    this.searchMatchSet.clear();
    const q = normalizeText(this.searchQuery);
    if (!q) return;
    const tokens = q.split(/\s+/).filter(Boolean);
    for (const m of this.visibleModels) {
      if (tokens.every((t) => m._searchKey.includes(t))) {
        this.searchMatchSet.add(m.slug);
      }
    }
  }

  updateCount() {
    if (!this.els.count) return;
    const total = this.visibleModels.length;
    if (this.searchQuery) {
      const matched = this.searchMatchSet.size;
      this.els.count.textContent = `${matched} ${matched === 1 ? 'model găsit' : 'modele găsite'} pentru „${this.searchQuery}” din ${total} pe hartă`;
    } else {
      this.els.count.textContent = `Afișate ${total} ${total === 1 ? 'model' : 'modele'} pe hartă`;
    }
  }

  /* ---------- Domains & Coordinate Mapping ---------- */

  computeBaseDomain(resetView = true) {
    const xMetric = METRICS[this.state.xKey] || METRICS.price;
    const yMetric = METRICS[this.state.yKey] || METRICS.reliability;

    let xMin = Infinity;
    let xMax = -Infinity;
    let yMin = Infinity;
    let yMax = -Infinity;

    for (const m of this.visibleModels) {
      const xv = xMetric.accessor(m);
      const yv = yMetric.accessor(m);
      if (xv < xMin) xMin = xv;
      if (xv > xMax) xMax = xv;
      if (yv < yMin) yMin = yv;
      if (yv > yMax) yMax = yv;
    }

    if (!Number.isFinite(xMin) || !Number.isFinite(yMin)) {
      xMin = 0;
      xMax = 30000;
      yMin = 50;
      yMax = 100;
    }

    // Ensure reference line (0.075 kW/kg) is always comfortably visible when ratio is on an axis
    if (xMetric.referenceLine) {
      xMin = Math.min(xMin, xMetric.referenceLine.value - 0.012);
      xMax = Math.max(xMax, xMetric.referenceLine.value + 0.01);
    }
    if (yMetric.referenceLine) {
      yMin = Math.min(yMin, yMetric.referenceLine.value - 0.012);
      yMax = Math.max(yMax, yMetric.referenceLine.value + 0.01);
    }

    const xSpan = Math.max(xMax - xMin, xMetric.minSpan || 1);
    const ySpan = Math.max(yMax - yMin, yMetric.minSpan || 1);

    const xPad = xSpan * (xMetric.padRatio ?? 0.08);
    const yPad = ySpan * (yMetric.padRatio ?? 0.09);

    let bxMin = xMin - xPad;
    let bxMax = xMax + xPad;
    let byMin = yMin - yPad;
    let byMax = yMax + yPad;

    if (xMetric.hardMin !== undefined) bxMin = Math.max(xMetric.hardMin, bxMin);
    if (xMetric.hardMax !== undefined) bxMax = Math.min(xMetric.hardMax, bxMax);
    if (yMetric.hardMin !== undefined) byMin = Math.max(yMetric.hardMin, byMin);
    if (yMetric.hardMax !== undefined) byMax = Math.min(yMetric.hardMax, byMax);

    if (bxMax - bxMin < (xMetric.minSpan || 1)) {
      const mid = (bxMin + bxMax) / 2;
      bxMin = mid - (xMetric.minSpan || 1) / 2;
      bxMax = mid + (xMetric.minSpan || 1) / 2;
    }
    if (byMax - byMin < (yMetric.minSpan || 1)) {
      const mid = (byMin + byMax) / 2;
      byMin = mid - (yMetric.minSpan || 1) / 2;
      byMax = mid + (yMetric.minSpan || 1) / 2;
    }

    this.baseDomain = { xMin: bxMin, xMax: bxMax, yMin: byMin, yMax: byMax };
    if (resetView) {
      this.viewDomain = { ...this.baseDomain };
    }
  }

  getPlotBox() {
    const narrow = this.width < 560;
    const left = narrow ? 56 : 76;
    const right = narrow ? 24 : 32;
    const top = 24;
    const bottom = narrow ? 48 : 54;
    const pw = Math.max(120, this.width - left - right);
    const ph = Math.max(120, this.height - top - bottom);
    return { left, top, right, bottom, pw, ph, x2: left + pw, y2: top + ph };
  }

  dataToScreen(xv, yv, box) {
    const { xMin, xMax, yMin, yMax } = this.viewDomain;
    const sx = box.left + ((xv - xMin) / (xMax - xMin)) * box.pw;
    const sy = box.y2 - ((yv - yMin) / (yMax - yMin)) * box.ph;
    return { sx, sy };
  }

  screenToData(sx, sy, box) {
    const { xMin, xMax, yMin, yMax } = this.viewDomain;
    const xv = xMin + ((sx - box.left) / box.pw) * (xMax - xMin);
    const yv = yMin + ((box.y2 - sy) / box.ph) * (yMax - yMin);
    return { xv, yv };
  }

  getZoomLimits() {
    const xMetric = METRICS[this.state.xKey] || METRICS.price;
    const yMetric = METRICS[this.state.yKey] || METRICS.reliability;
    const bd = this.baseDomain;
    const baseW = Math.max(1e-6, bd.xMax - bd.xMin);
    const baseH = Math.max(1e-6, bd.yMax - bd.yMin);
    const minW = Math.min(xMetric.minZoomSpan || baseW / 24, baseW / 4);
    const minH = Math.min(yMetric.minZoomSpan || baseH / 24, baseH / 4);
    return { baseW, baseH, minW, minH };
  }

  getZoomLevel(domain = this.viewDomain) {
    const { baseW, baseH } = this.getZoomLimits();
    const curW = Math.max(1e-6, domain.xMax - domain.xMin);
    const curH = Math.max(1e-6, domain.yMax - domain.yMin);
    const zx = Math.max(1, baseW / curW);
    const zy = Math.max(1, baseH / curH);
    return Math.sqrt(zx * zy);
  }

  isAtMaxZoom(domain = this.viewDomain) {
    const { minW, minH } = this.getZoomLimits();
    const curW = domain.xMax - domain.xMin;
    const curH = domain.yMax - domain.yMin;
    return curW <= minW * 1.02 && curH <= minH * 1.02;
  }

  setBoxZoomMode(active) {
    this.boxZoomMode = Boolean(active);
    if (!this.boxZoomMode) {
      this.boxZoomRect = null;
    }
    if (this.els.zoomBox) {
      this.els.zoomBox.classList.toggle('is-active', this.boxZoomMode);
      this.els.zoomBox.setAttribute('aria-pressed', this.boxZoomMode ? 'true' : 'false');
    }
    if (this.canvasWrap) {
      this.canvasWrap.classList.toggle('is-box-zoom', this.boxZoomMode);
    }
    this.updateCanvasCursor();
  }

  updateZoomUI(domain = this.viewAnim ? this.viewAnim.to : this.viewDomain) {
    const zoom = this.getZoomLevel(domain);
    const isZoomed = zoom > 1.02;
    const atMax = this.isAtMaxZoom(domain);

    if (this.els.zoomLevel) {
      this.els.zoomLevel.textContent = zoom >= 10 ? `${fmtRo(zoom, 0)}×` : `${fmtRo(zoom, 1)}×`;
    }
    if (this.els.zoomOut) this.els.zoomOut.disabled = !isZoomed;
    if (this.els.zoomReset) this.els.zoomReset.disabled = !isZoomed;
    if (this.els.zoomIn) this.els.zoomIn.disabled = atMax;
    if (this.canvasWrap) {
      this.canvasWrap.classList.toggle('is-zoomed', isZoomed);
    }
  }

  updateCanvasCursor(hitSlug = this.hoveredSlug) {
    if (!this.canvas) return;
    if (this.boxZoomRect || this.boxZoomMode) {
      this.canvas.style.cursor = 'crosshair';
    } else if (this.dragging && this.dragMoved) {
      this.canvas.style.cursor = 'grabbing';
    } else if (hitSlug) {
      this.canvas.style.cursor = 'pointer';
    } else if (this.getZoomLevel() > 1.02) {
      this.canvas.style.cursor = 'grab';
    } else {
      this.canvas.style.cursor = 'crosshair';
    }
  }

  computeBubbleRadius(m) {
    const zoom = this.getZoomLevel();
    // Keep bubble growth subtle on zoom so dense clusters open up cleanly instead of re-overlapping
    const zoomBoost = Math.min(1.15, 1 + Math.log2(Math.max(1, zoom)) * 0.045);
    const compactScale = this.width < 560 ? 0.86 : 1;
    let base = 7.2;

    if (this.state.sizeKey === 'uniform') {
      base = 7.2;
    } else if (this.state.sizeKey === 'popularity') {
      const v = clamp(m.scores?.popularity ?? 60, 20, 100);
      base = 4.6 + Math.sqrt((v - 20) / 80) * 8.2;
    } else if (this.state.sizeKey === 'recommended') {
      const v = clamp(m.scores?.recommended ?? 65, 30, 100);
      base = 4.6 + Math.sqrt((v - 30) / 70) * 8.2;
    } else if (this.state.sizeKey === 'trunk') {
      const v = clamp(toFinite(m.trunkLiters) ?? 350, 150, 680);
      base = 4.6 + Math.sqrt((v - 150) / 530) * 8.2;
    }

    return base * zoomBoost * compactScale;
  }

  getModelColor(m) {
    const scheme = COLOR_SCHEMES[this.state.colorKey] || COLOR_SCHEMES.legal;
    const key = scheme.getKey(m);
    const cat = scheme.categories.find((c) => c.key === key) || scheme.categories[0];
    return { key, fill: cat.fill, stroke: cat.stroke, label: cat.label };
  }

  getTargetPoint(m, box) {
    const xMetric = METRICS[this.state.xKey] || METRICS.price;
    const yMetric = METRICS[this.state.yKey] || METRICS.reliability;
    const xSpanBase = this.baseDomain.xMax - this.baseDomain.xMin;
    const ySpanBase = this.baseDomain.yMax - this.baseDomain.yMin;
    const zoomDamp = 1 / Math.sqrt(Math.max(1, this.getZoomLevel()));

    // Bounded deterministic micro-jitter so overlapping points separate without distorting zoomed values
    const jxAmp = Math.min(xSpanBase * 0.0028, xMetric.maxJitter ?? xSpanBase * 0.0035) * zoomDamp;
    const jyAmp = Math.min(ySpanBase * 0.0028, yMetric.maxJitter ?? ySpanBase * 0.0035) * zoomDamp;
    const xv = xMetric.accessor(m) + m._jx * jxAmp;
    const yv = yMetric.accessor(m) + m._jy * jyAmp;
    const { sx, sy } = this.dataToScreen(xv, yv, box);
    const r = this.computeBubbleRadius(m);
    return { sx, sy, r, xv, yv };
  }

  snapshotCurrentNodePositions() {
    const box = this.getPlotBox();
    const now = performance.now();
    const t = this.animating ? clamp((now - this.animStart) / this.animDuration, 0, 1) : 1;
    const ease = 1 - Math.pow(1 - t, 3);

    for (const m of this.visibleModels) {
      const prev = this.nodePositions.get(m.slug);
      if (prev) {
        prev.fromX = prev.fromX + (prev.toX - prev.fromX) * ease;
        prev.fromY = prev.fromY + (prev.toY - prev.fromY) * ease;
        prev.fromR = prev.fromR + (prev.toR - prev.fromR) * ease;
      } else {
        const target = this.getTargetPoint(m, box);
        this.nodePositions.set(m.slug, {
          fromX: target.sx,
          fromY: target.sy,
          fromR: target.r,
          toX: target.sx,
          toY: target.sy,
          toR: target.r,
        });
      }
    }
  }

  triggerAnimation() {
    const box = this.getPlotBox();
    for (const m of this.visibleModels) {
      const target = this.getTargetPoint(m, box);
      const existing = this.nodePositions.get(m.slug);
      if (existing) {
        existing.toX = target.sx;
        existing.toY = target.sy;
        existing.toR = target.r;
      } else {
        this.nodePositions.set(m.slug, {
          fromX: target.sx,
          fromY: target.sy,
          fromR: 2,
          toX: target.sx,
          toY: target.sy,
          toR: target.r,
        });
      }
    }
    this.animStart = performance.now();
    this.animating = true;
    this.scheduleDraw();
  }

  /* ---------- Zoom & Pan ---------- */

  clampViewDomain(vd, anchor = null) {
    const bd = this.baseDomain;
    const { baseW, baseH, minW, minH } = this.getZoomLimits();

    const w = clamp(vd.xMax - vd.xMin, minW, baseW);
    const h = clamp(vd.yMax - vd.yMin, minH, baseH);

    let xMin;
    let yMin;
    if (anchor) {
      xMin = anchor.xv - anchor.u * w;
      yMin = anchor.yv - anchor.v * h;
    } else {
      const cx = (vd.xMin + vd.xMax) / 2;
      const cy = (vd.yMin + vd.yMax) / 2;
      xMin = cx - w / 2;
      yMin = cy - h / 2;
    }

    // Tiny overscroll margin (3%) when zoomed in; lock tightly to baseDomain at 1x
    const overX = w < baseW * 0.995 ? baseW * 0.03 : 0;
    const overY = h < baseH * 0.995 ? baseH * 0.03 : 0;

    xMin = clamp(xMin, bd.xMin - overX, bd.xMax + overX - w);
    yMin = clamp(yMin, bd.yMin - overY, bd.yMax + overY - h);

    return { xMin, xMax: xMin + w, yMin, yMax: yMin + h };
  }

  animateViewDomainTo(targetDomain, duration = 210) {
    this.animating = false;
    const clamped = this.clampViewDomain(targetDomain);
    if (duration <= 0) {
      this.viewAnim = null;
      this.viewDomain = clamped;
      this.updateZoomUI(clamped);
      this.scheduleDraw();
      return;
    }
    this.viewAnim = {
      from: { ...this.viewDomain },
      to: clamped,
      start: performance.now(),
      duration,
    };
    this.updateZoomUI(clamped);
    this.scheduleDraw();
  }

  zoomAtScreenPoint(factor, sx, sy, animate = false) {
    const box = this.getPlotBox();
    // Base next zoom off the active target domain so rapid clicks stack cleanly
    const vd = animate && this.viewAnim ? this.viewAnim.to : this.viewDomain;

    const clampedX = clamp(sx, box.left, box.x2);
    const clampedY = clamp(sy, box.top, box.y2);
    const u = (clampedX - box.left) / box.pw;
    const v = (box.y2 - clampedY) / box.ph;

    const curW = vd.xMax - vd.xMin;
    const curH = vd.yMax - vd.yMin;
    const xv = vd.xMin + u * curW;
    const yv = vd.yMin + v * curH;

    const nextW = curW * factor;
    const nextH = curH * factor;

    const next = this.clampViewDomain(
      {
        xMin: xv - u * nextW,
        xMax: xv + (1 - u) * nextW,
        yMin: yv - v * nextH,
        yMax: yv + (1 - v) * nextH,
      },
      { xv, yv, u, v }
    );

    if (animate) {
      this.animateViewDomainTo(next, 190);
    } else {
      this.animating = false;
      this.viewAnim = null;
      this.viewDomain = next;
      this.updateZoomUI(next);
      this.updateCanvasCursor();
      this.scheduleDraw();
    }
  }

  zoomByFactor(factor, animate = false) {
    const box = this.getPlotBox();
    this.zoomAtScreenPoint(factor, box.left + box.pw / 2, box.top + box.ph / 2, animate);
  }

  resetZoom(animate = false) {
    this.setBoxZoomMode(false);
    if (animate) {
      this.animateViewDomainTo({ ...this.baseDomain }, 220);
    } else {
      this.animating = false;
      this.viewAnim = null;
      this.viewDomain = { ...this.baseDomain };
      this.updateZoomUI(this.viewDomain);
      this.updateCanvasCursor();
      this.scheduleDraw();
    }
  }

  focusModelsOnMap(models) {
    if (!Array.isArray(models) || models.length === 0) return;
    const xMetric = METRICS[this.state.xKey] || METRICS.price;
    const yMetric = METRICS[this.state.yKey] || METRICS.reliability;
    const { baseW, baseH } = this.getZoomLimits();

    let xMin = Infinity;
    let xMax = -Infinity;
    let yMin = Infinity;
    let yMax = -Infinity;
    for (const m of models) {
      const xv = xMetric.accessor(m);
      const yv = yMetric.accessor(m);
      if (xv === null || yv === null) continue;
      if (xv < xMin) xMin = xv;
      if (xv > xMax) xMax = xv;
      if (yv < yMin) yMin = yv;
      if (yv > yMax) yMax = yv;
    }
    if (!Number.isFinite(xMin) || !Number.isFinite(yMin)) return;

    const spanX = Math.max(xMax - xMin, baseW * 0.14);
    const spanY = Math.max(yMax - yMin, baseH * 0.18);
    const padX = spanX * 0.35;
    const padY = spanY * 0.35;
    const cx = (xMin + xMax) / 2;
    const cy = (yMin + yMax) / 2;

    this.animateViewDomainTo(
      {
        xMin: cx - spanX / 2 - padX,
        xMax: cx + spanX / 2 + padX,
        yMin: cy - spanY / 2 - padY,
        yMax: cy + spanY / 2 + padY,
      },
      260
    );
  }

  /* ---------- Canvas Pointer & Touch Events ---------- */

  getCanvasCoords(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }

  findHitNode(sx, sy, extraPadding = 8) {
    // Check in reverse draw order (topmost visible bubbles first!)
    let best = null;
    let bestDist = Infinity;

    for (let i = this.renderedNodes.length - 1; i >= 0; i--) {
      const node = this.renderedNodes[i];
      if (!node.inBounds) continue;
      const dx = sx - node.sx;
      const dy = sy - node.sy;
      const dist = Math.hypot(dx, dy);
      const hitR = node.r + extraPadding;
      if (dist <= hitR) {
        // Direct inside-circle hit beats halo hit; smaller/topmost beats larger
        const score = dist <= node.r ? dist * 0.5 : dist + 6;
        if (score < bestDist) {
          bestDist = score;
          best = node;
        }
      }
    }
    return best;
  }

  bindCanvasEvents() {
    const canvas = this.canvas;

    // Smooth continuous wheel & trackpad-pinch zoom anchored precisely at cursor
    canvas.addEventListener(
      'wheel',
      (e) => {
        if (e.deltaY === 0) return;
        e.preventDefault();
        const { x, y } = this.getCanvasCoords(e.clientX, e.clientY);

        // Normalize across pixel (trackpad/smooth mouse), line (notched wheel), and page modes
        let deltaPx = e.deltaY;
        if (e.deltaMode === 1) deltaPx *= 28;
        else if (e.deltaMode === 2) deltaPx *= 320;

        deltaPx = clamp(deltaPx, -180, 180);
        // Browser trackpad pinch fires wheel with ctrlKey=true and smaller deltaY values
        const sensitivity = e.ctrlKey ? 0.0075 : 0.0018;
        const factor = Math.exp(deltaPx * sensitivity);
        this.zoomAtScreenPoint(factor, x, y, false);
      },
      { passive: false }
    );

    // Mouse drag pan, Shift+drag / Box-zoom, and click selection
    canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      const { x, y } = this.getCanvasCoords(e.clientX, e.clientY);
      const box = this.getPlotBox();

      // Box-zoom mode (toolbar toggle OR Shift + drag anywhere in plot)
      if (this.boxZoomMode || e.shiftKey) {
        const sx = clamp(x, box.left, box.x2);
        const sy = clamp(y, box.top, box.y2);
        this.boxZoomRect = { x0: sx, y0: sy, x1: sx, y1: sy };
        this.dragging = false;
        this.viewAnim = null;
        this.updateCanvasCursor(null);
        this.scheduleDraw();
        return;
      }

      this.viewAnim = null;
      this.dragging = true;
      this.dragMoved = false;
      this.dragStart = { x, y, view: { ...this.viewDomain } };
      if (this.canvasWrap) this.canvasWrap.classList.add('is-dragging');
      canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
      const { x, y } = this.getCanvasCoords(e.clientX, e.clientY);

      if (this.boxZoomRect) {
        const box = this.getPlotBox();
        this.boxZoomRect.x1 = clamp(x, box.left, box.x2);
        this.boxZoomRect.y1 = clamp(y, box.top, box.y2);
        this.scheduleDraw();
        return;
      }

      if (this.dragging) {
        const dx = x - this.dragStart.x;
        const dy = y - this.dragStart.y;
        if (Math.hypot(dx, dy) > 4) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          const box = this.getPlotBox();
          const v0 = this.dragStart.view;
          const dataDx = (dx / box.pw) * (v0.xMax - v0.xMin);
          const dataDy = (dy / box.ph) * (v0.yMax - v0.yMin);
          this.animating = false;
          this.viewAnim = null;
          this.viewDomain = this.clampViewDomain({
            xMin: v0.xMin - dataDx,
            xMax: v0.xMax - dataDx,
            yMin: v0.yMin + dataDy,
            yMax: v0.yMax + dataDy,
          });
          this.scheduleDraw();
        }
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      this.pointerPos = { x, y, inside };
      if (!inside) {
        if (this.hoveredSlug !== null) {
          this.hoveredSlug = null;
          if (!this.lockedSlug) this.renderPreviewCard(null);
          this.scheduleDraw();
        }
        return;
      }

      const hit = this.findHitNode(x, y, 7);
      const nextSlug = hit ? hit.model.slug : null;
      this.updateCanvasCursor(nextSlug);

      if (nextSlug !== this.hoveredSlug) {
        this.hoveredSlug = nextSlug;
        if (!this.lockedSlug) {
          this.renderPreviewCard(hit ? hit.model : null);
        }
        this.scheduleDraw();
      } else if (this.lockedSlug && nextSlug && nextSlug !== this.lockedSlug) {
        this.scheduleDraw();
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (this.boxZoomRect) {
        const r = this.boxZoomRect;
        this.boxZoomRect = null;
        const bw = Math.abs(r.x1 - r.x0);
        const bh = Math.abs(r.y1 - r.y0);

        if (bw >= 14 && bh >= 14) {
          const box = this.getPlotBox();
          const p1 = this.screenToData(Math.min(r.x0, r.x1), Math.max(r.y0, r.y1), box);
          const p2 = this.screenToData(Math.max(r.x0, r.x1), Math.min(r.y0, r.y1), box);
          this.setBoxZoomMode(false);
          this.animateViewDomainTo(
            {
              xMin: Math.min(p1.xv, p2.xv),
              xMax: Math.max(p1.xv, p2.xv),
              yMin: Math.min(p1.yv, p2.yv),
              yMax: Math.max(p1.yv, p2.yv),
            },
            220
          );
        } else {
          this.scheduleDraw();
        }
        return;
      }

      if (!this.dragging) return;
      this.dragging = false;
      if (this.canvasWrap) this.canvasWrap.classList.remove('is-dragging');
      const { x, y } = this.getCanvasCoords(e.clientX, e.clientY);

      if (!this.dragMoved) {
        const hit = this.findHitNode(x, y, 8);
        if (hit) {
          if (this.lockedSlug === hit.model.slug) {
            this.lockedSlug = null;
            this.renderPreviewCard(hit.model);
          } else {
            this.lockedSlug = hit.model.slug;
            this.renderPreviewCard(hit.model);
          }
        } else if (this.lockedSlug) {
          this.lockedSlug = null;
          this.renderPreviewCard(null);
        }
        this.scheduleDraw();
      }

      const hitNow = this.findHitNode(x, y, 7);
      this.updateCanvasCursor(hitNow ? hitNow.model.slug : null);
    });

    canvas.addEventListener('dblclick', (e) => {
      const { x, y } = this.getCanvasCoords(e.clientX, e.clientY);
      const hit = this.findHitNode(x, y, 6);
      if (hit) return; // Don't accidentally zoom when double-clicking a car
      if (this.isAtMaxZoom()) {
        this.resetZoom(true);
      } else {
        this.zoomAtScreenPoint(0.55, x, y, true);
      }
    });

    // Touch pan, simultaneous 2-finger pinch + pan, and tap select
    canvas.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) {
          const t = e.touches[0];
          const { x, y } = this.getCanvasCoords(t.clientX, t.clientY);
          this.viewAnim = null;
          this.dragging = true;
          this.dragMoved = false;
          this.dragStart = { x, y, view: { ...this.viewDomain } };
          this.pinchState = null;
        } else if (e.touches.length === 2) {
          e.preventDefault();
          this.viewAnim = null;
          this.dragging = false;
          const p1 = this.getCanvasCoords(e.touches[0].clientX, e.touches[0].clientY);
          const p2 = this.getCanvasCoords(e.touches[1].clientX, e.touches[1].clientY);
          const box = this.getPlotBox();
          const cx = clamp((p1.x + p2.x) / 2, box.left, box.x2);
          const cy = clamp((p1.y + p2.y) / 2, box.top, box.y2);
          const v0 = { ...this.viewDomain };
          const xv = v0.xMin + ((cx - box.left) / box.pw) * (v0.xMax - v0.xMin);
          const yv = v0.yMin + ((box.y2 - cy) / box.ph) * (v0.yMax - v0.yMin);
          this.pinchState = {
            dist: Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
            xv,
            yv,
            view: v0,
          };
        }
      },
      { passive: false }
    );

    canvas.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length === 1 && this.dragging) {
          const t = e.touches[0];
          const { x, y } = this.getCanvasCoords(t.clientX, t.clientY);
          const dx = x - this.dragStart.x;
          const dy = y - this.dragStart.y;
          if (Math.hypot(dx, dy) > 6) {
            this.dragMoved = true;
          }
          if (this.dragMoved) {
            e.preventDefault();
            const box = this.getPlotBox();
            const v0 = this.dragStart.view;
            const dataDx = (dx / box.pw) * (v0.xMax - v0.xMin);
            const dataDy = (dy / box.ph) * (v0.yMax - v0.yMin);
            this.animating = false;
            this.viewDomain = this.clampViewDomain({
              xMin: v0.xMin - dataDx,
              xMax: v0.xMax - dataDx,
              yMin: v0.yMin + dataDy,
              yMax: v0.yMax + dataDy,
            });
            this.scheduleDraw();
          }
        } else if (e.touches.length === 2 && this.pinchState) {
          e.preventDefault();
          const p1 = this.getCanvasCoords(e.touches[0].clientX, e.touches[0].clientY);
          const p2 = this.getCanvasCoords(e.touches[1].clientX, e.touches[1].clientY);
          const dist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
          const scale = this.pinchState.dist / dist;
          const box = this.getPlotBox();
          const curCx = clamp((p1.x + p2.x) / 2, box.left, box.x2);
          const curCy = clamp((p1.y + p2.y) / 2, box.top, box.y2);
          const u = (curCx - box.left) / box.pw;
          const v = (box.y2 - curCy) / box.ph;
          const v0 = this.pinchState.view;
          const nextW = (v0.xMax - v0.xMin) * scale;
          const nextH = (v0.yMax - v0.yMin) * scale;
          this.animating = false;
          this.viewDomain = this.clampViewDomain(
            {
              xMin: this.pinchState.xv - u * nextW,
              xMax: this.pinchState.xv + (1 - u) * nextW,
              yMin: this.pinchState.yv - v * nextH,
              yMax: this.pinchState.yv + (1 - v) * nextH,
            },
            { xv: this.pinchState.xv, yv: this.pinchState.yv, u, v }
          );
          this.updateZoomUI(this.viewDomain);
          this.scheduleDraw();
        }
      },
      { passive: false }
    );

    canvas.addEventListener('touchend', (e) => {
      if (this.dragging && !this.dragMoved && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        const { x, y } = this.getCanvasCoords(t.clientX, t.clientY);
        const hit = this.findHitNode(x, y, 14);
        if (hit) {
          this.lockedSlug = hit.model.slug;
          this.hoveredSlug = hit.model.slug;
          this.renderPreviewCard(hit.model);
        } else if (this.lockedSlug) {
          this.lockedSlug = null;
          this.hoveredSlug = null;
          this.renderPreviewCard(null);
        }
        this.scheduleDraw();
      }
      if (e.touches.length === 1 && this.pinchState) {
        // Transition smoothly from 2-finger pinch to 1-finger pan without jumping
        const t = e.touches[0];
        const { x, y } = this.getCanvasCoords(t.clientX, t.clientY);
        this.dragging = true;
        this.dragMoved = true;
        this.dragStart = { x, y, view: { ...this.viewDomain } };
        this.pinchState = null;
        return;
      }
      this.dragging = false;
      this.pinchState = null;
    });
  }

  /* ---------- ResizeObserver (Retina DPR Scaling) ---------- */

  setupResizeObserver() {
    const resize = () => {
      const rect = this.canvasWrap.getBoundingClientRect();
      const w = Math.max(280, Math.floor(rect.width));
      const cssH = Math.floor(rect.height);
      const fallbackH = w < 520 ? 390 : w < 860 ? 480 : 540;
      // Use CSS container height when explicitly sized (>= 300px), otherwise deterministic responsive height
      const h = cssH >= 300 && cssH <= 900 ? cssH : fallbackH;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);

      if (this.width !== w || this.height !== h) {
        this.width = w;
        this.height = h;
        this.canvas.width = Math.round(w * this.dpr);
        this.canvas.height = Math.round(h * this.dpr);
        this.canvas.style.width = `${w}px`;
        this.canvas.style.height = `${h}px`;
        this.animating = false;
        this.scheduleDraw();
      }
    };

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(resize);
      ro.observe(this.canvasWrap);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();
  }

  /* ---------- Canvas Rendering Pipeline ---------- */

  scheduleDraw() {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame((ts) => {
      this.rafId = null;
      this.draw(ts);
      if (this.animating || this.viewAnim) {
        this.scheduleDraw();
      }
    });
  }

  draw(now = performance.now()) {
    const ctx = this.ctx;
    if (!ctx) return;

    // Smooth viewport zoom/pan animation
    if (this.viewAnim) {
      const va = this.viewAnim;
      const rawT = clamp((now - va.start) / va.duration, 0, 1);
      const vEase = 1 - Math.pow(1 - rawT, 3);
      this.viewDomain = {
        xMin: va.from.xMin + (va.to.xMin - va.from.xMin) * vEase,
        xMax: va.from.xMax + (va.to.xMax - va.from.xMax) * vEase,
        yMin: va.from.yMin + (va.to.yMin - va.from.yMin) * vEase,
        yMax: va.from.yMax + (va.to.yMax - va.from.yMax) * vEase,
      };
      if (rawT >= 1) {
        this.viewDomain = { ...va.to };
        this.viewAnim = null;
        this.updateZoomUI(this.viewDomain);
        this.updateCanvasCursor();
      }
    }

    const w = this.width;
    const h = this.height;
    const box = this.getPlotBox();
    const xMetric = METRICS[this.state.xKey] || METRICS.price;
    const yMetric = METRICS[this.state.yKey] || METRICS.reliability;

    // Animation progress
    let ease = 1;
    if (this.animating) {
      const rawT = clamp((now - this.animStart) / this.animDuration, 0, 1);
      ease = 1 - Math.pow(1 - rawT, 3);
      if (rawT >= 1) this.animating = false;
    }

    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // 1. Clean crisp white canvas background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    // Subtle plot area background tint
    ctx.fillStyle = '#FAFBFD';
    ctx.fillRect(box.left, box.top, box.pw, box.ph);

    // 2. Gridlines & Ticks
    const xTargetTicks = w < 520 ? 4 : w < 800 ? 6 : 7;
    const yTargetTicks = h < 420 ? 5 : 6;
    const xTicks = generateNiceTicks(
      this.viewDomain.xMin,
      this.viewDomain.xMax,
      xTargetTicks,
      this.state.xKey === 'year'
    );
    const yTicks = generateNiceTicks(
      this.viewDomain.yMin,
      this.viewDomain.yMax,
      yTargetTicks,
      this.state.yKey === 'year'
    );

    // Gridlines clipped to plot box
    ctx.save();
    ctx.beginPath();
    ctx.rect(box.left, box.top, box.pw, box.ph);
    ctx.clip();

    // Subtle red-tinted forbidden zone above 0.075 kW/kg when ratio is plotted
    if (yMetric.referenceLine) {
      const refY = this.dataToScreen(this.viewDomain.xMin, yMetric.referenceLine.value, box).sy;
      if (refY > box.top) {
        ctx.fillStyle = 'rgba(254, 226, 226, 0.34)';
        ctx.fillRect(box.left, box.top, box.pw, Math.min(box.ph, refY - box.top));
      }
    }
    if (xMetric.referenceLine) {
      const refX = this.dataToScreen(xMetric.referenceLine.value, this.viewDomain.yMin, box).sx;
      if (refX < box.x2) {
        ctx.fillStyle = 'rgba(254, 226, 226, 0.34)';
        ctx.fillRect(Math.max(box.left, refX), box.top, box.x2 - Math.max(box.left, refX), box.ph);
      }
    }

    ctx.strokeStyle = '#EAEEF4';
    ctx.lineWidth = 1;
    for (const xv of xTicks) {
      const sx = Math.round(this.dataToScreen(xv, this.viewDomain.yMin, box).sx) + 0.5;
      if (sx < box.left || sx > box.x2) continue;
      ctx.beginPath();
      ctx.moveTo(sx, box.top);
      ctx.lineTo(sx, box.y2);
      ctx.stroke();
    }
    for (const yv of yTicks) {
      const sy = Math.round(this.dataToScreen(this.viewDomain.xMin, yv, box).sy) + 0.5;
      if (sy < box.top || sy > box.y2) continue;
      ctx.beginPath();
      ctx.moveTo(box.left, sy);
      ctx.lineTo(box.x2, sy);
      ctx.stroke();
    }

    // Track occupied label rectangles so auto-labels never collide with reference/zone badges
    const placedRects = [];

    // 3. Reference Line (0,075 kW/kg — Limita legală)
    if (yMetric.referenceLine) {
      const ref = yMetric.referenceLine;
      const refY = this.dataToScreen(this.viewDomain.xMin, ref.value, box).sy;
      if (refY >= box.top - 4 && refY <= box.y2 + 4) {
        ctx.save();
        ctx.strokeStyle = ref.color;
        ctx.lineWidth = 1.75;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(box.left, refY);
        ctx.lineTo(box.x2, refY);
        ctx.stroke();
        ctx.restore();

        // Crisp pill label on the right of the line
        ctx.font = `600 11px ${FONT_FAMILY}`;
        const tw = ctx.measureText(ref.label).width;
        const pillW = tw + 18;
        const pillH = 22;
        const pillX = box.x2 - pillW - 10;
        const pillY = refY > box.top + 30 ? refY - pillH - 6 : refY + 6;
        this.drawPill(ctx, pillX, pillY, pillW, pillH, 'rgba(254, 242, 242, 0.96)', '#FECACA', ref.color, ref.label);
        placedRects.push({ x1: pillX - 4, y1: pillY - 4, x2: pillX + pillW + 4, y2: pillY + pillH + 4 });
      }
    }

    if (xMetric.referenceLine) {
      const ref = xMetric.referenceLine;
      const refX = this.dataToScreen(ref.value, this.viewDomain.yMin, box).sx;
      if (refX >= box.left - 4 && refX <= box.x2 + 4) {
        ctx.save();
        ctx.strokeStyle = ref.color;
        ctx.lineWidth = 1.75;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(refX, box.top);
        ctx.lineTo(refX, box.y2);
        ctx.stroke();
        ctx.restore();

        ctx.font = `600 11px ${FONT_FAMILY}`;
        const tw = ctx.measureText(ref.label).width;
        const pillW = tw + 18;
        const pillH = 22;
        const pillX = clamp(refX - pillW / 2, box.left + 8, box.x2 - pillW - 8);
        const pillY = box.top + 10;
        this.drawPill(ctx, pillX, pillY, pillW, pillH, 'rgba(254, 242, 242, 0.96)', '#FECACA', ref.color, ref.label);
        placedRects.push({ x1: pillX - 4, y1: pillY - 4, x2: pillX + pillW + 4, y2: pillY + pillH + 4 });
      }
    }

    // 4. Subtle Editorial Zone Callout (top-left / bottom-left / top-right)
    const zone = getEditorialZone(this.state.xKey, this.state.yKey, this.state.preset);
    if (zone && this.visibleModels.length > 0) {
      ctx.font = `600 11.5px ${FONT_FAMILY}`;
      const tw = ctx.measureText(zone.text).width;
      const pillW = tw + 22;
      const pillH = 26;
      let zx = box.left + 12;
      let zy = box.top + 12;
      if (zone.corner === 'bottom-left') {
        zx = box.left + 12;
        zy = box.y2 - pillH - 12;
      } else if (zone.corner === 'top-right') {
        zx = box.x2 - pillW - 12;
        zy = box.top + 12;
      }
      this.drawPill(ctx, zx, zy, pillW, pillH, zone.bg, zone.border, zone.accent, zone.text);
      placedRects.push({ x1: zx - 4, y1: zy - 4, x2: zx + pillW + 4, y2: zy + pillH + 4 });
    }

    // 5. Compute screen coordinates for all visible models
    const hasSearch = this.searchQuery.length > 0;
    const hasLegendFilter = this.activeLegendKey !== null;
    const nodes = [];

    for (const m of this.visibleModels) {
      const target = this.getTargetPoint(m, box);
      let sx = target.sx;
      let sy = target.sy;
      let r = target.r;

      if (this.animating) {
        const anim = this.nodePositions.get(m.slug);
        if (anim) {
          sx = anim.fromX + (anim.toX - anim.fromX) * ease;
          sy = anim.fromY + (anim.toY - anim.fromY) * ease;
          r = anim.fromR + (anim.toR - anim.fromR) * ease;
        }
      } else {
        this.nodePositions.set(m.slug, {
          fromX: sx,
          fromY: sy,
          fromR: r,
          toX: sx,
          toY: sy,
          toR: r,
        });
      }

      const color = this.getModelColor(m);
      const isSearchMatch = hasSearch && this.searchMatchSet.has(m.slug);
      const isLegendMatch = !hasLegendFilter || color.key === this.activeLegendKey;
      const isHovered = this.hoveredSlug === m.slug;
      const isLocked = this.lockedSlug === m.slug;
      const isDimmed = (hasSearch && !isSearchMatch) || (hasLegendFilter && !isLegendMatch);
      const inBounds = sx >= box.left - r && sx <= box.x2 + r && sy >= box.top - r && sy <= box.y2 + r;

      nodes.push({
        model: m,
        sx,
        sy,
        r,
        color,
        isSearchMatch,
        isHovered,
        isLocked,
        isDimmed,
        inBounds,
      });
    }

    // Painter's order: dimmed first -> normal (big to small so small sit on top) -> search matches -> locked -> hovered
    nodes.sort((a, b) => {
      const tier = (n) => {
        if (n.isHovered) return 4;
        if (n.isLocked) return 3;
        if (n.isSearchMatch) return 2;
        if (n.isDimmed) return 0;
        return 1;
      };
      const ta = tier(a);
      const tb = tier(b);
      if (ta !== tb) return ta - tb;
      return b.r - a.r;
    });

    this.renderedNodes = nodes;

    // 6. Draw Bubbles
    for (const n of nodes) {
      if (!n.inBounds) continue;

      const drawR = n.isHovered ? n.r + 2.5 : n.isLocked ? n.r + 2 : n.r;

      if (n.isDimmed && !n.isHovered && !n.isLocked) {
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        continue;
      }

      // Outer focus / search highlight rings
      if (n.isHovered || n.isLocked) {
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, drawR + 6, 0, Math.PI * 2);
        ctx.fillStyle = n.isLocked ? 'rgba(29, 78, 216, 0.16)' : 'rgba(29, 78, 216, 0.12)';
        ctx.fill();
      } else if (n.isSearchMatch) {
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, drawR + 4.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(29, 78, 216, 0.16)';
        ctx.fill();
      }

      // Main bubble circle
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, drawR, 0, Math.PI * 2);
      ctx.globalAlpha = n.isHovered || n.isLocked || n.isSearchMatch ? 0.96 : 0.78;
      ctx.fillStyle = n.color.fill;
      ctx.fill();
      ctx.globalAlpha = 1;

      if (n.isLocked || n.isHovered) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, drawR + 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (n.isSearchMatch) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, drawR + 1.4, 0, Math.PI * 2);
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      } else {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
    }

    // 7. Smart Non-Overlapping Labels (NYT / FT Editorial Style)
    this.drawSmartLabels(ctx, nodes, box, placedRects, hasSearch);

    // 8. Lightweight canvas tooltip if user hovers a different bubble while another is locked
    if (this.lockedSlug && this.hoveredSlug && this.hoveredSlug !== this.lockedSlug) {
      const hoveredNode = nodes.find((n) => n.model.slug === this.hoveredSlug);
      if (hoveredNode && hoveredNode.inBounds) {
        this.drawMiniHoverTooltip(ctx, hoveredNode, box, xMetric, yMetric);
      }
    }

    // 8b. Box-zoom selection rectangle (Shift + drag or "Zonă" tool)
    if (this.boxZoomRect) {
      const r = this.boxZoomRect;
      const rx = Math.min(r.x0, r.x1);
      const ry = Math.min(r.y0, r.y1);
      const rw = Math.abs(r.x1 - r.x0);
      const rh = Math.abs(r.y1 - r.y0);
      if (rw > 2 && rh > 2) {
        ctx.save();
        ctx.fillStyle = 'rgba(37, 99, 235, 0.12)';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(rx + 0.5, ry + 0.5, rw - 1, rh - 1);
        ctx.restore();

        if (rw >= 24 && rh >= 20) {
          const d1 = this.screenToData(rx, ry + rh, box);
          const d2 = this.screenToData(rx + rw, ry, box);
          const rangeLabel = `${xMetric.formatTick(d1.xv)} – ${xMetric.formatTick(d2.xv)}`;
          ctx.font = `600 11px ${FONT_FAMILY}`;
          const tw = ctx.measureText(rangeLabel).width;
          const pw = tw + 16;
          const px = clamp(rx + rw / 2 - pw / 2, box.left + 6, box.x2 - pw - 6);
          const py = ry > box.top + 28 ? ry - 26 : ry + 6;
          this.drawPill(ctx, px, py, pw, 20, 'rgba(37, 99, 235, 0.94)', '#1D4ED8', '#FFFFFF', rangeLabel);
        }
      }
    }

    // Empty state message inside plot
    if (this.visibleModels.length === 0) {
      ctx.font = `600 15px ${DISPLAY_FONT}`;
      ctx.fillStyle = '#374151';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Niciun model nu corespunde filtrelor curente', box.left + box.pw / 2, box.top + box.ph / 2 - 10);
      ctx.font = `400 13px ${FONT_FAMILY}`;
      ctx.fillStyle = '#6B7280';
      ctx.fillText('Relaxează bugetul, anul sau filtrele de caroserie pentru a vedea mașini pe hartă.', box.left + box.pw / 2, box.top + box.ph / 2 + 14);
    }

    ctx.restore(); // End plot clip

    // 9. Crisp Axis Spines, Tick Labels & Axis Titles
    ctx.strokeStyle = '#D1D5DB';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(box.left, box.top);
    ctx.lineTo(box.left, box.y2);
    ctx.lineTo(box.x2, box.y2);
    ctx.stroke();

    // X Ticks
    ctx.font = `500 11px ${FONT_FAMILY}`;
    ctx.fillStyle = '#6B7280';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    let lastXLabelRight = -Infinity;
    for (const xv of xTicks) {
      const sx = this.dataToScreen(xv, this.viewDomain.yMin, box).sx;
      if (sx < box.left - 2 || sx > box.x2 + 2) continue;
      const txt = xMetric.formatTick(xv);
      const tw = ctx.measureText(txt).width;
      if (sx - tw / 2 < lastXLabelRight + 8) continue;

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(sx, box.y2);
      ctx.lineTo(sx, box.y2 + 5);
      ctx.stroke();

      ctx.fillText(txt, sx, box.y2 + 8);
      lastXLabelRight = sx + tw / 2;
    }

    // Y Ticks
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const yv of yTicks) {
      const sy = this.dataToScreen(this.viewDomain.xMin, yv, box).sy;
      if (sy < box.top - 2 || sy > box.y2 + 2) continue;
      const txt = yMetric.formatTick(yv);

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(box.left - 5, sy);
      ctx.lineTo(box.left, sy);
      ctx.stroke();

      ctx.fillText(txt, box.left - 9, sy);
    }

    // X Axis Title
    ctx.font = `600 12px ${FONT_FAMILY}`;
    ctx.fillStyle = '#374151';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(xMetric.axisLabel, box.left + box.pw / 2, h - 8);

    // Y Axis Title (rotated)
    ctx.save();
    ctx.translate(15, box.top + box.ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(yMetric.axisLabel, 0, 0);
    ctx.restore();

    // Subtle helper hint while Box-Zoom tool is armed
    if (this.boxZoomMode && !this.boxZoomRect) {
      const hintText = 'Trage un dreptunghi peste zona dorită';
      ctx.font = `600 11px ${FONT_FAMILY}`;
      const tw = ctx.measureText(hintText).width;
      this.drawPill(
        ctx,
        box.x2 - tw - 24,
        box.y2 - 30,
        tw + 16,
        22,
        'rgba(239, 246, 255, 0.96)',
        '#93C5FD',
        '#1D4ED8',
        hintText
      );
    }

    ctx.restore();
  }

  roundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, rad);
      return;
    }
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  drawPill(ctx, x, y, w, h, bg, border, textColor, text) {
    const r = h / 2;
    ctx.save();
    this.roundedRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = bg;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
    ctx.restore();
  }

  drawSmartLabels(ctx, nodes, box, placedRects, hasSearch) {
    const zoom = this.getZoomLevel();
    const maxAutoLabels =
      this.width < 560
        ? Math.min(18, Math.round(8 + Math.log2(Math.max(1, zoom)) * 4))
        : Math.min(36, Math.round(12 + Math.log2(Math.max(1, zoom)) * 7));

    // Build prioritized candidate list
    const priorityNodes = [];
    const seen = new Set();

    const pushUnique = (n, kind) => {
      if (!n || !n.inBounds || seen.has(n.model.slug)) return;
      seen.add(n.model.slug);
      priorityNodes.push({ node: n, kind });
    };

    // 1. Locked & Hovered first
    if (this.lockedSlug) {
      pushUnique(nodes.find((n) => n.model.slug === this.lockedSlug), 'focus');
    }
    if (this.hoveredSlug && this.hoveredSlug !== this.lockedSlug) {
      pushUnique(nodes.find((n) => n.model.slug === this.hoveredSlug), 'focus');
    }

    // 2. Search matches (up to 18)
    if (hasSearch) {
      const matches = nodes
        .filter((n) => n.isSearchMatch && n.inBounds)
        .sort((a, b) => (b.model.scores.popularity || 0) - (a.model.scores.popularity || 0));
      for (const m of matches.slice(0, 18)) {
        pushUnique(m, 'search');
      }
    } else {
      // 3. Top popular & recommended visible models
      const autoCandidates = nodes
        .filter((n) => !n.isDimmed && n.inBounds)
        .sort((a, b) => {
          const sa = (a.model.scores.popularity || 0) * 0.65 + (a.model.scores.recommended || 0) * 0.35;
          const sb = (b.model.scores.popularity || 0) * 0.65 + (b.model.scores.recommended || 0) * 0.35;
          return sb - sa;
        });
      for (const c of autoCandidates) {
        if (priorityNodes.length >= maxAutoLabels + 2) break;
        pushUnique(c, 'auto');
      }
    }

    const intersects = (a, b) =>
      !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);

    let autoCount = 0;

    for (const item of priorityNodes) {
      const { node, kind } = item;
      if (kind === 'auto' && autoCount >= maxAutoLabels) continue;

      const label = shortCanvasLabel(node.model);
      const isStrong = kind === 'focus' || kind === 'search';
      ctx.font = isStrong ? `600 11.5px ${FONT_FAMILY}` : `500 10.8px ${FONT_FAMILY}`;
      const tw = ctx.measureText(label).width;
      const padX = isStrong ? 7 : 3;
      const boxW = tw + padX * 2;
      const boxH = isStrong ? 20 : 15;
      const gap = node.r + (isStrong ? 7 : 5);

      // 4 candidate placements around bubble: right, top, left, bottom
      const candidates = [
        { x: node.sx + gap, y: node.sy - boxH / 2 },
        { x: node.sx - boxW / 2, y: node.sy - gap - boxH },
        { x: node.sx - gap - boxW, y: node.sy - boxH / 2 },
        { x: node.sx - boxW / 2, y: node.sy + gap },
      ];

      let chosen = null;
      for (const c of candidates) {
        const rect = { x1: c.x, y1: c.y, x2: c.x + boxW, y2: c.y + boxH };
        // Must fit cleanly inside plot box
        if (
          rect.x1 < box.left + 4 ||
          rect.x2 > box.x2 - 4 ||
          rect.y1 < box.top + 4 ||
          rect.y2 > box.y2 - 4
        ) {
          continue;
        }
        // Check collision with previously placed labels
        const paddedRect = {
          x1: rect.x1 - 3,
          y1: rect.y1 - 2,
          x2: rect.x2 + 3,
          y2: rect.y2 + 2,
        };
        if (placedRects.some((r) => intersects(paddedRect, r))) {
          continue;
        }
        chosen = rect;
        break;
      }

      if (!chosen && kind === 'focus') {
        // Force placement for locked/hovered even if tight
        const fx = clamp(node.sx - boxW / 2, box.left + 6, box.x2 - boxW - 6);
        const fy =
          node.sy - gap - boxH > box.top + 6
            ? node.sy - gap - boxH
            : clamp(node.sy + gap, box.top + 6, box.y2 - boxH - 6);
        chosen = { x1: fx, y1: fy, x2: fx + boxW, y2: fy + boxH };
      }

      if (!chosen) continue;

      placedRects.push(chosen);
      if (kind === 'auto') autoCount++;

      if (kind === 'focus') {
        this.drawPill(
          ctx,
          chosen.x1,
          chosen.y1,
          boxW,
          boxH,
          '#111827',
          '#111827',
          '#FFFFFF',
          label
        );
      } else if (kind === 'search') {
        this.drawPill(
          ctx,
          chosen.x1,
          chosen.y1,
          boxW,
          boxH,
          'rgba(239, 246, 255, 0.96)',
          '#93C5FD',
          '#1E40AF',
          label
        );
      } else {
        // Clean NYT-style crisp halo text without heavy pill clutter
        const tx = chosen.x1 + padX;
        const ty = chosen.y1 + boxH / 2 + 0.5;
        ctx.save();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 3.5;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.strokeText(label, tx, ty);
        ctx.fillStyle = '#374151';
        ctx.fillText(label, tx, ty);
        ctx.restore();
      }
    }
  }

  drawMiniHoverTooltip(ctx, node, box, xMetric, yMetric) {
    const m = node.model;
    const title = m.fullName;
    const line2 = `${xMetric.shortLabel}: ${xMetric.formatValue(xMetric.accessor(m), m)} · ${yMetric.shortLabel}: ${yMetric.formatValue(yMetric.accessor(m), m)}`;

    ctx.save();
    ctx.font = `600 12px ${FONT_FAMILY}`;
    const w1 = ctx.measureText(title).width;
    ctx.font = `400 11px ${FONT_FAMILY}`;
    const w2 = ctx.measureText(line2).width;

    const tw = Math.max(w1, w2) + 22;
    const th = 44;
    let tx = node.sx + node.r + 12;
    let ty = node.sy - th / 2;
    if (tx + tw > box.x2 - 8) tx = node.sx - node.r - 12 - tw;
    tx = clamp(tx, box.left + 8, box.x2 - tw - 8);
    ty = clamp(ty, box.top + 8, box.y2 - th - 8);

    ctx.shadowColor = 'rgba(17, 24, 39, 0.14)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    this.roundedRectPath(ctx, tx, ty, tw, th, 10);
    ctx.fillStyle = '#111827';
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = `600 12px ${FONT_FAMILY}`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(title, tx + 11, ty + 8);

    ctx.font = `400 11px ${FONT_FAMILY}`;
    ctx.fillStyle = '#D1D5DB';
    ctx.fillText(line2, tx + 11, ty + 24);
    ctx.restore();
  }

  /* ---------- Dynamic Color Legend ---------- */

  renderLegend() {
    const container = this.els.legend;
    if (!container) return;

    const scheme = COLOR_SCHEMES[this.state.colorKey] || COLOR_SCHEMES.legal;

    // Count visible models per category so legend only displays relevant items
    const counts = new Map();
    for (const m of this.visibleModels) {
      const key = scheme.getKey(m);
      counts.set(key, (counts.get(key) || 0) + 1);
    }

    const itemsHtml = scheme.categories
      .filter((cat) => counts.get(cat.key) > 0 || this.state.colorKey === 'legal')
      .map((cat) => {
        const count = counts.get(cat.key) || 0;
        const active = this.activeLegendKey === cat.key;
        const dimmed = this.activeLegendKey !== null && !active;
        return `<button type="button" class="map-legend-item${active ? ' is-active' : ''}${dimmed ? ' is-dimmed' : ''}" data-legend-key="${escapeHtml(cat.key)}" aria-pressed="${active ? 'true' : 'false'}">
          <span class="map-legend-dot" style="background:${cat.fill};border-color:${cat.stroke}"></span>
          <span class="map-legend-label">${escapeHtml(cat.label)}</span>
          <span class="map-legend-count">${count}</span>
        </button>`;
      })
      .join('');

    container.innerHTML = itemsHtml;

    container.querySelectorAll('[data-legend-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.legendKey;
        this.activeLegendKey = this.activeLegendKey === key ? null : key;
        this.renderLegend();
        this.scheduleDraw();
      });
    });
  }

  /* ---------- Rich Car Preview Card (#map-preview-card) ---------- */

  getModelBySlug(slug) {
    if (!slug) return null;
    return this.allModels.find((m) => m.slug === slug) || null;
  }

  renderPreviewCard(model) {
    const card = this.els.preview;
    if (!card) return;

    if (!model) {
      const topPicks = [...this.visibleModels]
        .sort((a, b) => (b.scores.recommended || 0) - (a.scores.recommended || 0))
        .slice(0, 4);

      card.classList.remove('is-locked', 'has-selection');
      card.innerHTML = `
        <div class="map-preview-empty">
          <div class="map-preview-empty-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="14" r="3"></circle>
              <circle cx="16" cy="8" r="4"></circle>
              <circle cx="16" cy="17" r="2"></circle>
              <path d="M3 3v18h18"></path>
            </svg>
          </div>
          <h3 class="map-preview-empty-title">Selectează un model de pe hartă</h3>
          <p class="map-preview-empty-desc">
            Treci cu mouse-ul peste orice cerc pentru detalii instant sau dă click pentru a bloca mașina și a-i analiza profilul.
          </p>
          ${
            topPicks.length > 0
              ? `<div class="map-preview-picks">
                  <span class="map-preview-picks-label">Sugestii rapide din selecția curentă:</span>
                  <div class="map-preview-picks-list">
                    ${topPicks
                      .map(
                        (p) =>
                          `<button type="button" class="map-pick-chip" data-map-pick="${escapeHtml(p.slug)}">${escapeHtml(p.fullName)}</button>`
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }
        </div>
      `;

      card.querySelectorAll('[data-map-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = this.getModelBySlug(btn.dataset.mapPick);
          if (!picked) return;
          this.lockedSlug = picked.slug;
          this.hoveredSlug = picked.slug;
          this.renderPreviewCard(picked);
          const xMetric = METRICS[this.state.xKey] || METRICS.price;
          const yMetric = METRICS[this.state.yKey] || METRICS.reliability;
          const xv = xMetric.accessor(picked);
          const yv = yMetric.accessor(picked);
          const vd = this.viewDomain;
          if (
            this.getZoomLevel() > 1.05 &&
            xv !== null &&
            yv !== null &&
            (xv < vd.xMin || xv > vd.xMax || yv < vd.yMin || yv > vd.yMax)
          ) {
            this.focusModelsOnMap([picked]);
          } else {
            this.scheduleDraw();
          }
        });
      });
      return;
    }

    const isLocked = this.lockedSlug === model.slug;
    card.classList.add('has-selection');
    card.classList.toggle('is-locked', isLocked);

    const status = model.bestStatus || (model.hasLegal ? 'legal' : 'suspended');
    const legalCount = model.compliantTrimsCount ?? (model.hasLegal ? 1 : 0);
    const totalCount = model.totalTrimsCount ?? Math.max(1, legalCount);

    let badgeClass = 'badge-legal';
    let badgeText = `Legală · ${legalCount}/${totalCount} motoare`;
    if (status === 'fine_only') {
      badgeClass = 'badge-fine_only';
      badgeText = 'La limită (amendă)';
    } else if (status === 'suspended') {
      badgeClass = 'badge-suspended';
      badgeText = 'Peste limită (suspendare)';
    }

    const priceVal = METRICS.price.accessor(model);
    const relVal = METRICS.reliability.accessor(model);
    const consVal = METRICS.consumption.accessor(model);
    const ratioVal = METRICS.ratio.accessor(model);

    const priceStr = priceVal !== null ? METRICS.price.formatValue(priceVal, model) : '—';
    const relStr = relVal !== null ? METRICS.reliability.formatValue(relVal, model) : '—';
    const consStr = consVal !== null ? METRICS.consumption.formatValue(consVal, model) : '—';
    const ratioStr = ratioVal !== null ? `${fmtRo(ratioVal, 4)}` : '—';

    const trimId = model.primaryTrimId || `${model.slug}-primary`;
    const trimLabel = model.primaryTrimName
      ? `${model.fullName} ${model.primaryTrimName}`
      : model.fullName;
    const isCompared = getCompareIds().has(trimId);

    const photoHtml = model.imageUrl
      ? `<img src="${escapeHtml(model.imageUrl)}" alt="${escapeHtml(model.fullName)}" class="map-preview-img" referrerpolicy="no-referrer" loading="eager">`
      : '';

    card.innerHTML = `
      <div class="map-preview-media">
        ${photoHtml}
        <div class="map-preview-photo-fallback"${model.imageUrl ? ' hidden' : ''}>
          <span>${escapeHtml(model.brand || '')}</span>
          <small>${escapeHtml(model.bodyLabel || '')}</small>
        </div>
        <span class="badge ${badgeClass} map-preview-badge">${escapeHtml(badgeText)}</span>
        ${
          isLocked
            ? `<button type="button" class="map-preview-unlock" id="map-preview-unlock" aria-label="Deblochează selecția" title="Deblochează selecția">×</button>`
            : ''
        }
      </div>

      <div class="map-preview-body">
        <div class="map-preview-head">
          <div class="map-preview-meta-line">
            <span>${escapeHtml(model.brand || '')}</span>
            <span>·</span>
            <span>${escapeHtml(`${model.yearStart}–${model.yearEnd}`)}</span>
            ${(model.bodySummaryLabel || model.bodyLabel) ? `<span>·</span><span>${escapeHtml(model.bodySummaryLabel || model.bodyLabel)}</span>` : ''}
            ${model.hasFacelift && model.faceliftYear ? `<span>·</span><span>FL ${escapeHtml(model.faceliftYear)}</span>` : ''}
          </div>
          <h3 class="map-preview-title">
            <a href="/masina/${encodeURIComponent(model.slug)}">${escapeHtml(model.fullName)}</a>
          </h3>
        </div>

        <div class="map-preview-stats">
          <div class="map-stat">
            <span class="map-stat-label">Preț mediu</span>
            <strong class="map-stat-value">${escapeHtml(priceStr)}</strong>
          </div>
          <div class="map-stat">
            <span class="map-stat-label">Fiabilitate</span>
            <strong class="map-stat-value">${escapeHtml(relStr)}</strong>
          </div>
          <div class="map-stat">
            <span class="map-stat-label">Consum</span>
            <strong class="map-stat-value">${escapeHtml(consStr)}</strong>
          </div>
          <div class="map-stat">
            <span class="map-stat-label">Raport kW/kg</span>
            <strong class="map-stat-value map-stat-ratio-${escapeHtml(status)}">${escapeHtml(ratioStr)}</strong>
          </div>
        </div>
        ${
          model.primaryIsContinuousP2 && model.primaryPowerKw
            ? `<div class="map-preview-p2">
                <span class="p2-pill p2-pill-sm" tabindex="0" title="La electrice/hibride, legea folosește puterea continuă pe 30 de minute din rubrica P.2 a talonului (nu puterea de vârf). Verifică exact CIV-ul!" data-tooltip="La electrice/hibride, legea folosește puterea continuă pe 30 de minute din rubrica P.2 a talonului (nu puterea de vârf). Verifică exact CIV-ul!">EV/Hibrid · P.2 30 min</span>
                <span>P.2: ${escapeHtml(model.primaryPowerKw)} kW (${escapeHtml(model.primaryTalonHp || Math.round(model.primaryPowerKw * 1.35962))} CP continuu) · vârf ${escapeHtml(model.primaryPeakHp || model.primaryPowerHp)} CP</span>
              </div>`
            : ''
        }

        <div class="map-preview-radial" id="map-preview-radial"></div>

        <div class="map-preview-actions">
          <a href="/masina/${encodeURIComponent(model.slug)}" class="btn btn-primary btn-sm map-preview-cta">
            Vezi toate motorizările →
          </a>
          <button
            type="button"
            class="btn btn-secondary btn-sm compare-toggle-btn${isCompared ? ' is-selected' : ''}"
            data-trim-id="${escapeHtml(trimId)}"
            data-trim-label="${escapeHtml(trimLabel)}"
            aria-pressed="${isCompared ? 'true' : 'false'}"
          >${isCompared ? '✓ În comparație' : '+ Compară'}</button>
        </div>
      </div>
    `;

    // Graceful photo error fallback
    const imgEl = card.querySelector('.map-preview-img');
    const fallbackEl = card.querySelector('.map-preview-photo-fallback');
    if (imgEl && fallbackEl) {
      imgEl.addEventListener('error', () => {
        imgEl.hidden = true;
        fallbackEl.hidden = false;
      });
    }

    // Unlock button
    const unlockBtn = card.querySelector('#map-preview-unlock');
    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        this.lockedSlug = null;
        this.renderPreviewCard(null);
        this.scheduleDraw();
      });
    }

    // Render compact 5-axis SVG radial chart
    const radialWrap = card.querySelector('#map-preview-radial');
    if (radialWrap && model.scores) {
      renderRadialChart(
        radialWrap,
        [
          {
            label: model.fullName,
            scores: model.scores,
            meta: {
              consumption:
                toFinite(model.rawConsumption) ??
                toFinite(model.bestConsumption) ??
                toFinite(model.minConsumption),
              unit:
                model.consumptionUnit ||
                (isPureElectric(model) && (toFinite(model.rawConsumption ?? model.bestConsumption) ?? 0) > 10
                  ? 'kWh/100km'
                  : 'l/100km'),
              price: priceVal,
              minPrice: toFinite(model.minPriceEur),
              ratio: ratioVal,
            },
          },
        ],
        { size: 'compact', interactive: true }
      );
    }
  }

  syncPreviewCompareBtn() {
    const card = this.els.preview;
    if (!card) return;
    const ids = getCompareIds();
    card.querySelectorAll('.compare-toggle-btn[data-trim-id]').forEach((btn) => {
      const active = ids.has(btn.dataset.trimId);
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.textContent = active ? '✓ În comparație' : '+ Compară';
    });
  }
}

/* ---------- Bootstrap ---------- */

function initCarMap() {
  if (!document.getElementById('car-map-canvas')) return;
  new CarMapExplorer();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCarMap);
  } else {
    initCarMap();
  }
}
