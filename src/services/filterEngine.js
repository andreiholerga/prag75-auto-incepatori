/**
 * Multi-facet Filter & Sort Engine for Prag75 Models & Trims.
 * Pure functions operating on model/trim arrays from catalogRepository.
 */

export const PRESETS = Object.freeze({
  budget_7k: {
    id: 'budget_7k',
    label: 'Sub 10.000 €',
    description: 'Modele legale accesibile la buget de primă mașină',
    params: { legal: 'legal', maxPrice: 10000, sort: 'recommended' },
  },
  urban_park: {
    id: 'urban_park',
    label: 'Ușor de parcat (< 4,1 m)',
    description: 'Mașini compacte ideale pentru oraș',
    params: { legal: 'legal', maxLength: 4100, sort: 'consumption' },
  },
  eco_5l: {
    id: 'eco_5l',
    label: 'Consum mic (≤ 5,5 l)',
    description: 'Motorizări economice cu cost mic pe km',
    params: { legal: 'legal', maxConsumption: 5.5, sort: 'consumption' },
  },
  top_reliable: {
    id: 'top_reliable',
    label: 'Top Fiabilitate',
    description: 'Motoare verificate cu scor de fiabilitate ≥ 85',
    params: { legal: 'legal', minReliability: 85, sort: 'reliable' },
  },
  suv_legal: {
    id: 'suv_legal',
    label: 'SUV Legal ≤ 0,075',
    description: 'Poziție înaltă la volan, 100% conform legii',
    params: { legal: 'legal', body: ['suv'], sort: 'recommended' },
  },
  near_limit: {
    id: 'near_limit',
    label: 'Aproape de limită (0,065–0,075)',
    description: 'Maximul legal de agilitate permis începătorilor',
    params: { legal: 'legal', minRatio: 0.065, maxRatio: 0.075, sort: 'ratio_desc' },
  },
});

export const SORT_OPTIONS = Object.freeze([
  { value: 'recommended', label: 'Recomandate începători' },
  { value: 'popular', label: 'Cele mai populare' },
  { value: 'reliable', label: 'Cele mai fiabile' },
  { value: 'consumption', label: 'Consum cel mai mic' },
  { value: 'price_asc', label: 'Preț mediu (crescător)' },
  { value: 'price_desc', label: 'Preț mediu (descrescător)' },
  { value: 'ratio_asc', label: 'Raport kW/kg (cel mai sigur)' },
  { value: 'ratio_desc', label: 'Raport kW/kg (cel mai dinamic)' },
  { value: 'power_desc', label: 'Putere kW (descrescător)' },
]);

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function parseList(value) {
  if (!value) return [];
  const raw = Array.isArray(value) ? value : String(value).split(',');
  return raw
    .map((item) => String(item || '').trim())
    .filter(Boolean);
}

function parseOptionalNumber(value) {
  if (value === undefined || value === null || value === '') return null;
  const num = Number(String(value).replace(',', '.'));
  return Number.isFinite(num) ? num : null;
}

export function effectiveConsumption(trim) {
  const val = Number(trim?.consumption);
  if (!Number.isFinite(val)) return 99;
  if (trim?.consumptionUnit === 'kWh/100km' || trim?.fuel === 'electric') {
    // Equivalent petrol consumption (~1 kWh ≈ 0.18 l cost-equivalent)
    return +(val * 0.18).toFixed(2);
  }
  return val;
}

/**
 * Sort trims array cleanly without mutating the input.
 */
export function sortTrims(trims, sortBy = 'recommended') {
  const list = [...(trims || [])];
  list.sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return (b.scores?.popularity ?? 0) - (a.scores?.popularity ?? 0) ||
          (b.scores?.recommended ?? 0) - (a.scores?.recommended ?? 0);
      case 'reliable':
        return (b.scores?.reliability ?? 0) - (a.scores?.reliability ?? 0) ||
          (b.scores?.recommended ?? 0) - (a.scores?.recommended ?? 0);
      case 'consumption':
        return effectiveConsumption(a) - effectiveConsumption(b) ||
          (b.scores?.economy ?? 0) - (a.scores?.economy ?? 0);
      case 'price_asc':
        return (a.avgPriceEur ?? 999999) - (b.avgPriceEur ?? 999999);
      case 'price_desc':
        return (b.avgPriceEur ?? 0) - (a.avgPriceEur ?? 0);
      case 'ratio_asc':
        return (a.powerToWeight ?? 9) - (b.powerToWeight ?? 9);
      case 'ratio_desc':
        return (b.powerToWeight ?? 0) - (a.powerToWeight ?? 0);
      case 'power_desc':
        return (b.powerKw ?? 0) - (a.powerKw ?? 0);
      case 'recommended':
      default:
        return (b.scores?.recommended ?? 0) - (a.scores?.recommended ?? 0) ||
          (b.scores?.reliability ?? 0) - (a.scores?.reliability ?? 0);
    }
  });
  return list;
}

/**
 * Parse and normalize query params (merging preset defaults when `preset` is present).
 */
export function parseFilterQuery(rawQuery = {}, { defaultLegal = 'legal' } = {}) {
  const presetKey = rawQuery.preset && PRESETS[rawQuery.preset] ? rawQuery.preset : null;
  const presetParams = presetKey ? PRESETS[presetKey].params : {};

  // Explicit query parameters override preset defaults
  const merged = { ...presetParams };
  for (const [key, val] of Object.entries(rawQuery || {})) {
    if (val !== undefined && val !== null && val !== '') {
      merged[key] = val;
    }
  }

  const legalAllowed = new Set(['legal', 'fine_only', 'suspended', 'all']);
  const legal = legalAllowed.has(merged.legal) ? merged.legal : defaultLegal;

  const validSorts = new Set(SORT_OPTIONS.map((o) => o.value));
  const sort = validSorts.has(merged.sort) ? merged.sort : 'recommended';

  return {
    q: String(merged.q || '').trim(),
    legal,
    sort,
    preset: presetKey,
    brands: parseList(merged.brands).map((s) => s.toLowerCase()),
    countries: parseList(merged.countries).map((s) => s.toUpperCase()),
    body: parseList(merged.body).map((s) => s.toLowerCase()),
    fuel: parseList(merged.fuel).map((s) => s.toLowerCase()),
    transmission: parseList(merged.transmission).map((s) => s.toLowerCase()),
    euro: parseList(merged.euro),
    minPrice: parseOptionalNumber(merged.minPrice),
    maxPrice: parseOptionalNumber(merged.maxPrice),
    minCc: parseOptionalNumber(merged.minCc),
    maxCc: parseOptionalNumber(merged.maxCc),
    minLength: parseOptionalNumber(merged.minLength),
    maxLength: parseOptionalNumber(merged.maxLength),
    maxWidth: parseOptionalNumber(merged.maxWidth),
    maxHeight: parseOptionalNumber(merged.maxHeight),
    minWeight: parseOptionalNumber(merged.minWeight),
    maxWeight: parseOptionalNumber(merged.maxWeight),
    minPowerKw: parseOptionalNumber(merged.minPowerKw),
    maxPowerKw: parseOptionalNumber(merged.maxPowerKw),
    minRatio: parseOptionalNumber(merged.minRatio),
    maxRatio: parseOptionalNumber(merged.maxRatio),
    maxConsumption: parseOptionalNumber(merged.maxConsumption),
    minReliability: parseOptionalNumber(merged.minReliability),
  };
}

function trimMatchesFilters(trim, model, filters, modelTextMatched) {
  const status = trim.legalStatus?.status || 'legal';
  if (filters.legal !== 'all' && status !== filters.legal) {
    return false;
  }

  if (filters.fuel.length > 0 && !filters.fuel.includes(String(trim.fuel || '').toLowerCase())) {
    return false;
  }

  if (
    filters.transmission.length > 0 &&
    !filters.transmission.includes(String(trim.transmissionType || '').toLowerCase())
  ) {
    return false;
  }

  if (filters.euro.length > 0) {
    const trimEuro = normalizeText(trim.euroNorm);
    const matchedEuro = filters.euro.some((e) => normalizeText(e) === trimEuro);
    if (!matchedEuro) return false;
  }

  if (filters.minPrice !== null && trim.avgPriceEur < filters.minPrice) return false;
  if (filters.maxPrice !== null && trim.avgPriceEur > filters.maxPrice) return false;

  if (filters.minCc !== null && trim.displacementCc < filters.minCc) return false;
  if (filters.maxCc !== null && trim.displacementCc > filters.maxCc) return false;

  if (filters.minWeight !== null && trim.weightKg < filters.minWeight) return false;
  if (filters.maxWeight !== null && trim.weightKg > filters.maxWeight) return false;

  if (filters.minPowerKw !== null && trim.powerKw < filters.minPowerKw) return false;
  if (filters.maxPowerKw !== null && trim.powerKw > filters.maxPowerKw) return false;

  if (filters.minRatio !== null && trim.powerToWeight < filters.minRatio) return false;
  if (filters.maxRatio !== null && trim.powerToWeight > filters.maxRatio) return false;

  if (filters.maxConsumption !== null && effectiveConsumption(trim) > filters.maxConsumption) {
    return false;
  }

  if (filters.minReliability !== null && (trim.scores?.reliability ?? 0) < filters.minReliability) {
    return false;
  }

  if (filters.q && !modelTextMatched) {
    const needle = normalizeText(filters.q);
    const haystack = normalizeText(
      `${model.brand} ${model.name} ${trim.name} ${trim.code || ''} ${trim.fuelLabel || ''} ${trim.notes || ''}`
    );
    if (!haystack.includes(needle)) return false;
  }

  return true;
}

function modelMatchesModelLevelFilters(model, filters) {
  if (filters.brands.length > 0 && !filters.brands.includes(String(model.brandSlug || '').toLowerCase())) {
    return false;
  }
  if (
    filters.countries.length > 0 &&
    !filters.countries.includes(String(model.countryCode || '').toUpperCase())
  ) {
    return false;
  }
  if (filters.body.length > 0 && !filters.body.includes(String(model.bodyType || '').toLowerCase())) {
    return false;
  }

  const dims = model.dimensions || {};
  if (filters.minLength !== null && (dims.lengthMm ?? 0) < filters.minLength) return false;
  if (filters.maxLength !== null && (dims.lengthMm ?? 99999) > filters.maxLength) return false;
  if (filters.maxWidth !== null && (dims.widthMm ?? 99999) > filters.maxWidth) return false;
  if (filters.maxHeight !== null && (dims.heightMm ?? 99999) > filters.maxHeight) return false;

  return true;
}

function getModelSortValue(entry, sortBy) {
  const best = entry.bestMatchingTrim || entry.matchingTrims[0] || entry.trims[0];
  switch (sortBy) {
    case 'popular':
      return entry.scores?.popularity ?? best?.scores?.popularity ?? 0;
    case 'reliable':
      return Math.max(...entry.matchingTrims.map((t) => t.scores?.reliability ?? 0));
    case 'consumption':
      return Math.min(...entry.matchingTrims.map((t) => effectiveConsumption(t)));
    case 'price_asc':
      return Math.min(...entry.matchingTrims.map((t) => t.avgPriceEur ?? 999999));
    case 'price_desc':
      return Math.max(...entry.matchingTrims.map((t) => t.avgPriceEur ?? 0));
    case 'ratio_asc':
      return Math.min(...entry.matchingTrims.map((t) => t.powerToWeight ?? 9));
    case 'ratio_desc':
      return Math.max(...entry.matchingTrims.map((t) => t.powerToWeight ?? 0));
    case 'power_desc':
      return Math.max(...entry.matchingTrims.map((t) => t.powerKw ?? 0));
    case 'recommended':
    default:
      return Math.max(
        entry.scores?.recommended ?? 0,
        ...entry.matchingTrims.map((t) => t.scores?.recommended ?? 0)
      );
  }
}

/**
 * Filter & sort catalog models AND their trims.
 * Keeps `matchingTrims` and `allTrims` sorted by the selected sort order.
 */
export function filterAndSortCatalog(models, rawQuery = {}, options = {}) {
  const filters = parseFilterQuery(rawQuery, options);
  const needle = normalizeText(filters.q);

  const matched = [];
  let totalMatchingTrims = 0;

  const facets = {
    brands: {},
    countries: {},
    body: {},
    fuel: {},
    transmission: {},
    euro: {},
    legal: { legal: 0, fine_only: 0, suspended: 0 },
  };

  for (const model of models || []) {
    if (!modelMatchesModelLevelFilters(model, filters)) {
      continue;
    }

    const modelTextMatched =
      !needle ||
      normalizeText(
        `${model.brand} ${model.name} ${model.fullName} ${model.generation} ${model.bodyLabel} ${model.country}`
      ).includes(needle);

    const matchingTrims = (model.trims || []).filter((trim) =>
      trimMatchesFilters(trim, model, filters, modelTextMatched)
    );

    if (matchingTrims.length === 0) {
      continue;
    }

    const sortedMatchingTrims = sortTrims(matchingTrims, filters.sort);
    const allTrimsSorted = sortTrims(model.trims || [], filters.sort);

    totalMatchingTrims += sortedMatchingTrims.length;

    // Update facet counters on matched set
    facets.brands[model.brandSlug] = (facets.brands[model.brandSlug] || 0) + 1;
    facets.countries[model.countryCode] = (facets.countries[model.countryCode] || 0) + 1;
    facets.body[model.bodyType] = (facets.body[model.bodyType] || 0) + 1;

    const seenFuels = new Set();
    const seenTrans = new Set();
    const seenEuro = new Set();
    for (const t of sortedMatchingTrims) {
      if (t.fuel && !seenFuels.has(t.fuel)) {
        seenFuels.add(t.fuel);
        facets.fuel[t.fuel] = (facets.fuel[t.fuel] || 0) + 1;
      }
      if (t.transmissionType && !seenTrans.has(t.transmissionType)) {
        seenTrans.add(t.transmissionType);
        facets.transmission[t.transmissionType] =
          (facets.transmission[t.transmissionType] || 0) + 1;
      }
      if (t.euroNorm && !seenEuro.has(t.euroNorm)) {
        seenEuro.add(t.euroNorm);
        facets.euro[t.euroNorm] = (facets.euro[t.euroNorm] || 0) + 1;
      }
      const st = t.legalStatus?.status || 'legal';
      if (facets.legal[st] !== undefined) {
        facets.legal[st] += 1;
      }
    }

    matched.push({
      ...model,
      matchingTrims: sortedMatchingTrims,
      allTrims: allTrimsSorted,
      bestMatchingTrim: sortedMatchingTrims[0],
    });
  }

  const ascendingSorts = new Set(['consumption', 'price_asc', 'ratio_asc']);
  matched.sort((a, b) => {
    const va = getModelSortValue(a, filters.sort);
    const vb = getModelSortValue(b, filters.sort);
    const diff = ascendingSorts.has(filters.sort) ? va - vb : vb - va;
    if (diff !== 0) return diff;
    return (b.scores?.recommended ?? 0) - (a.scores?.recommended ?? 0);
  });

  return {
    models: matched,
    totalModels: matched.length,
    totalMatchingTrims,
    activeFilters: filters,
    appliedPreset: filters.preset,
    facets,
  };
}

/**
 * Filter & sort flattened trims (used by /api/trims and comparator picker).
 */
export function filterAndSortTrims(enrichedTrims, rawQuery = {}, options = { defaultLegal: 'all' }) {
  const filters = parseFilterQuery(rawQuery, options);
  const needle = normalizeText(filters.q);

  const filtered = (enrichedTrims || []).filter((trim) => {
    const modelProxy = {
      brand: trim.brand,
      brandSlug: trim.brandSlug,
      country: trim.country,
      countryCode: trim.countryCode,
      name: trim.modelName,
      fullName: trim.fullName,
      generation: trim.generation,
      bodyType: trim.bodyType,
      bodyLabel: trim.bodyLabel,
      dimensions: trim.dimensions,
    };
    if (!modelMatchesModelLevelFilters(modelProxy, filters)) return false;
    const modelTextMatched =
      !needle ||
      normalizeText(`${trim.brand} ${trim.modelName} ${trim.fullName} ${trim.bodyLabel}`).includes(needle);
    return trimMatchesFilters(trim, modelProxy, filters, modelTextMatched);
  });

  return {
    trims: sortTrims(filtered, filters.sort),
    total: filtered.length,
    activeFilters: filters,
  };
}
