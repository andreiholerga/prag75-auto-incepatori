import { CAR_MODELS, ALL_TRIMS, BODY_TYPES, FUEL_TYPES } from '../data/cars.js';
import { BRANDS, BRAND_MAP, COUNTRIES } from '../data/brands.js';
import { LAW_INFO, TAX_GRID_2026 } from '../data/law.js';
import { effectiveConsumption, sortTrims } from './filterEngine.js';

/**
 * Catalog Repository Abstraction
 *
 * Centralizes all catalog read operations so migrating to PostgreSQL or
 * Firestore in Phase 2 requires swapping only this repository module.
 */

const modelBySlugMap = new Map();
const trimByIdMap = new Map();
const enrichedTrimsList = [];

for (const model of CAR_MODELS) {
  modelBySlugMap.set(model.slug, model);
  const avgYear =
    model.avgYear ??
    Math.round(((model.yearStart || 2018) + (model.yearEnd || 2022)) / 2);

  for (const trim of model.trims || []) {
    const enriched = {
      ...trim,
      modelSlug: model.slug,
      modelName: model.name,
      fullName: model.fullName,
      brand: model.brand,
      brandSlug: model.brandSlug,
      country: model.country,
      countryCode: model.countryCode,
      generation: model.generation,
      yearStart: model.yearStart,
      yearEnd: model.yearEnd,
      avgYear,
      bodyType: model.bodyType,
      bodyLabel: model.bodyLabel,
      dimensions: model.dimensions,
      imageUrl: trim.imageUrl ?? model.imageUrl ?? null,
    };
    trimByIdMap.set(trim.id, enriched);
    enrichedTrimsList.push(enriched);
  }
}

export function getAllModels() {
  return CAR_MODELS;
}

export function getAllTrims() {
  return enrichedTrimsList.length > 0 ? enrichedTrimsList : ALL_TRIMS;
}

export function getModelBySlug(slug) {
  if (!slug) return null;
  return modelBySlugMap.get(String(slug).toLowerCase()) || null;
}

export function getModelsByBrand(brandSlug) {
  const key = String(brandSlug || '').toLowerCase();
  return CAR_MODELS.filter((m) => m.brandSlug === key);
}

export function getModelsByBody(bodySlug) {
  const key = String(bodySlug || '').toLowerCase();
  return CAR_MODELS.filter((m) => m.bodyType === key);
}

export function getModelsByFuel(fuelSlug) {
  const key = String(fuelSlug || '').toLowerCase();
  return CAR_MODELS.filter((m) => (m.trims || []).some((t) => t.fuel === key));
}

export function getTrimById(id) {
  if (!id) return null;
  return trimByIdMap.get(String(id)) || null;
}

export function getBrandBySlug(brandSlug) {
  if (!brandSlug) return null;
  return BRAND_MAP[String(brandSlug).toLowerCase()] || null;
}

export function getBodyTypeBySlug(bodySlug) {
  const key = String(bodySlug || '').toLowerCase();
  return (BODY_TYPES || []).find((b) => (b.slug || b.id || b.key) === key) || null;
}

export function getFuelTypeBySlug(fuelSlug) {
  const key = String(fuelSlug || '').toLowerCase();
  return (FUEL_TYPES || []).find((f) => (f.slug || f.id || f.key) === key) || null;
}

/**
 * Find similar compliant models by model slug or target ratio/object.
 * @param {string | number | { ratio?: number, weightKg?: number, bodyType?: string, avgPriceEur?: number, excludeSlug?: string }} slugOrTarget
 * @param {number} [limit=6]
 */
export function getSimilarCompliantModels(slugOrTarget, limit = 6) {
  let excludeSlug = null;
  let targetRatio = 0.064;
  let targetBody = null;
  let targetPrice = null;

  if (typeof slugOrTarget === 'string') {
    const source = getModelBySlug(slugOrTarget);
    excludeSlug = slugOrTarget;
    if (source) {
      const compliant = (source.trims || []).filter((t) => t.legalStatus?.status === 'legal');
      targetRatio =
        compliant.length > 0
          ? compliant.reduce((acc, t) => acc + t.powerToWeight, 0) / compliant.length
          : source.minRatio ?? 0.064;
      targetBody = source.bodyType;
      targetPrice = source.avgPriceEur;
    }
  } else if (typeof slugOrTarget === 'number' && Number.isFinite(slugOrTarget)) {
    targetRatio = Math.min(slugOrTarget, 0.075);
  } else if (slugOrTarget && typeof slugOrTarget === 'object') {
    excludeSlug = slugOrTarget.excludeSlug || null;
    if (Number.isFinite(slugOrTarget.ratio)) {
      targetRatio = Math.min(slugOrTarget.ratio, 0.075);
    }
    targetBody = slugOrTarget.bodyType || null;
    targetPrice = slugOrTarget.avgPriceEur || null;
  }

  const candidates = CAR_MODELS.filter(
    (m) => m.slug !== excludeSlug && (m.compliantTrimsCount ?? 0) > 0
  ).map((m) => {
    const compliantTrims = (m.trims || []).filter((t) => t.legalStatus?.status === 'legal');
    const bestTrim = [...compliantTrims].sort(
      (a, b) =>
        Math.abs(a.powerToWeight - targetRatio) - Math.abs(b.powerToWeight - targetRatio)
    )[0];

    let distance = Math.abs((bestTrim?.powerToWeight ?? 0.06) - targetRatio) * 1000;
    if (targetBody && m.bodyType === targetBody) {
      distance -= 8;
    }
    if (targetPrice && m.avgPriceEur) {
      distance += Math.min(12, Math.abs(m.avgPriceEur - targetPrice) / 2500);
    }
    distance -= (m.scores?.recommended ?? 80) * 0.05;

    return { model: m, bestTrim, distance };
  });

  candidates.sort((a, b) => a.distance - b.distance);
  return candidates.slice(0, limit).map((c) => c.model);
}

/**
 * Find similar compliant trims near a requested ratio & weight (for Calculator).
 */
export function getSimilarCompliantTrims({ ratio = 0.065, weightKg = null, limit = 6 } = {}) {
  const safeTargetRatio = Math.min(Number(ratio) || 0.065, 0.075);
  const compliant = enrichedTrimsList.filter((t) => t.legalStatus?.status === 'legal');

  // Keep best matching trim per model for variety
  const bestByModel = new Map();
  for (const trim of compliant) {
    let score = Math.abs(trim.powerToWeight - safeTargetRatio) * 1000;
    if (weightKg && Number.isFinite(weightKg)) {
      score += Math.abs(trim.weightKg - weightKg) / 40;
    }
    score -= (trim.scores?.recommended ?? 80) * 0.06;

    const existing = bestByModel.get(trim.modelSlug);
    if (!existing || score < existing.score) {
      bestByModel.set(trim.modelSlug, { trim, score });
    }
  }

  return Array.from(bestByModel.values())
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((entry) => entry.trim);
}

let cachedMapDataset = null;

/**
 * Lightweight dataset of ALL models optimized for the Interactive "Harta Mașinilor" (/harta & /api/map).
 */
export function getMapDataset() {
  if (cachedMapDataset) return cachedMapDataset;

  cachedMapDataset = CAR_MODELS.map((model) => {
    const trims = model.trims || [];
    const legalTrims = trims.filter((t) => t.legalStatus?.status === 'legal');
    const fineOnlyTrims = trims.filter((t) => t.legalStatus?.status === 'fine_only');
    const sortedLegal = sortTrims(legalTrims, 'recommended');
    const sortedAll = sortTrims(trims, 'recommended');
    const primaryTrim = sortedLegal[0] || sortedAll[0] || null;

    const bestStatus =
      legalTrims.length > 0
        ? 'legal'
        : fineOnlyTrims.length > 0
          ? 'fine_only'
          : 'suspended';

    const consumptionPool = legalTrims.length > 0 ? legalTrims : trims;
    const bestConsTrim = consumptionPool.reduce(
      (best, cur) =>
        !best || effectiveConsumption(cur) < effectiveConsumption(best) ? cur : best,
      null
    );

    const bestConsumption = bestConsTrim
      ? +effectiveConsumption(bestConsTrim).toFixed(1)
      : Number(model.bestCompliantConsumption ?? model.minConsumption ?? 6);

    const maxLegalHp =
      legalTrims.length > 0
        ? Math.max(...legalTrims.map((t) => t.powerHp || Math.round((t.powerKw || 0) * 1.35962)))
        : null;

    const avgYear =
      model.avgYear ??
      Math.round(((model.yearStart || 2018) + (model.yearEnd || 2022)) / 2);

    return {
      slug: model.slug,
      brandSlug: model.brandSlug,
      brand: model.brand,
      country: model.country,
      countryCode: model.countryCode,
      fullName: model.fullName,
      name: model.name,
      bodyType: model.bodyType,
      bodyLabel: model.bodyLabel,
      yearStart: model.yearStart,
      yearEnd: model.yearEnd,
      avgYear,
      imageUrl: model.imageUrl || null,
      minPriceEur: model.minPriceEur,
      avgPriceEur: model.avgPriceEur,
      bestConsumption,
      rawConsumption: bestConsTrim?.consumption ?? bestConsumption,
      consumptionUnit: bestConsTrim?.consumptionUnit || 'l/100km',
      minRatio: model.minRatio,
      maxRatio: model.maxRatio,
      maxLegalHp,
      minPowerHp: model.minPowerHp,
      maxPowerHp: model.maxPowerHp,
      lengthMm: model.dimensions?.lengthMm ?? null,
      weightKg: primaryTrim?.weightKg ?? model.minWeightKg ?? null,
      trunkLiters: model.dimensions?.trunkLiters ?? null,
      compliantTrimsCount: model.compliantTrimsCount ?? legalTrims.length,
      totalTrimsCount: model.totalTrimsCount ?? trims.length,
      hasLegal: (model.compliantTrimsCount ?? legalTrims.length) > 0,
      bestStatus,
      fuels: model.fuels || Array.from(new Set(trims.map((t) => t.fuel).filter(Boolean))),
      transmissions:
        model.transmissions ||
        Array.from(new Set(trims.map((t) => t.transmissionType).filter(Boolean))),
      scores: model.scores || {
        popularity: 70,
        reliability: 75,
        economy: 75,
        affordability: 75,
        recommended: 75,
      },
      primaryTrimId: primaryTrim?.id || null,
      primaryTrimName: primaryTrim?.name || null,
    };
  });

  return cachedMapDataset;
}

let cachedStats = null;

export function getCatalogStats() {
  if (cachedStats) return cachedStats;

  const trims = getAllTrims();
  const compliantTrims = trims.filter((t) => t.legalStatus?.status === 'legal');
  const fineOnlyTrims = trims.filter((t) => t.legalStatus?.status === 'fine_only');
  const suspendedTrims = trims.filter((t) => t.legalStatus?.status === 'suspended');
  const compliantModels = CAR_MODELS.filter((m) => (m.compliantTrimsCount ?? 0) > 0);

  const prices = trims.map((t) => t.avgPriceEur).filter(Number.isFinite);
  const ccs = trims.map((t) => t.displacementCc).filter((v) => Number.isFinite(v) && v > 0);
  const weights = trims.map((t) => t.weightKg).filter(Number.isFinite);
  const powers = trims.map((t) => t.powerKw).filter(Number.isFinite);
  const powersHp = trims
    .map((t) => t.powerHp ?? Math.round((t.powerKw || 0) * 1.35962))
    .filter(Number.isFinite);
  const ratios = trims.map((t) => t.powerToWeight).filter(Number.isFinite);
  const consumptions = trims
    .map((t) => effectiveConsumption(t))
    .filter((v) => Number.isFinite(v) && v < 50);
  const reliabilities = trims.map((t) => t.scores?.reliability).filter(Number.isFinite);
  const yearsStart = CAR_MODELS.map((m) => m.yearStart).filter(Number.isFinite);
  const yearsEnd = CAR_MODELS.map((m) => m.yearEnd).filter(Number.isFinite);
  const lengths = CAR_MODELS.map((m) => m.dimensions?.lengthMm).filter(Number.isFinite);
  const widths = CAR_MODELS.map((m) => m.dimensions?.widthMm).filter(Number.isFinite);
  const heights = CAR_MODELS.map((m) => m.dimensions?.heightMm).filter(Number.isFinite);

  cachedStats = {
    totalModels: CAR_MODELS.length,
    compliantModelsCount: compliantModels.length,
    totalTrims: trims.length,
    compliantTrimsCount: compliantTrims.length,
    fineOnlyTrimsCount: fineOnlyTrims.length,
    suspendedTrimsCount: suspendedTrims.length,
    brandsCount: BRANDS.length,
    countriesCount: COUNTRIES.length,
    bodyTypesCount: BODY_TYPES.length,
    fuelTypesCount: FUEL_TYPES.length,
    ranges: {
      price: { min: Math.min(...prices), max: Math.max(...prices) },
      year: {
        min: yearsStart.length ? Math.min(...yearsStart) : 2004,
        max: yearsEnd.length ? Math.max(...yearsEnd) : 2026,
      },
      displacementCc: { min: Math.min(...ccs), max: Math.max(...ccs) },
      weightKg: { min: Math.min(...weights), max: Math.max(...weights) },
      powerKw: { min: Math.min(...powers), max: Math.max(...powers) },
      powerHp: { min: Math.min(...powersHp), max: Math.max(...powersHp) },
      ratio: { min: Math.min(...ratios), max: Math.max(...ratios) },
      consumption: {
        min: consumptions.length ? +Math.min(...consumptions).toFixed(1) : 2.0,
        max: consumptions.length ? +Math.max(...consumptions).toFixed(1) : 12.0,
      },
      reliability: {
        min: reliabilities.length ? Math.min(...reliabilities) : 50,
        max: reliabilities.length ? Math.max(...reliabilities) : 99,
      },
      lengthMm: { min: Math.min(...lengths), max: Math.max(...lengths) },
      widthMm: { min: Math.min(...widths), max: Math.max(...widths) },
      heightMm: { min: Math.min(...heights), max: Math.max(...heights) },
    },
  };

  return cachedStats;
}

export function getMetaPayload() {
  const stats = getCatalogStats();
  return {
    brands: BRANDS,
    countries: COUNTRIES,
    bodyTypes: BODY_TYPES,
    fuelTypes: FUEL_TYPES,
    ranges: stats.ranges,
    stats,
    law: LAW_INFO,
    taxGrid: TAX_GRID_2026,
  };
}
