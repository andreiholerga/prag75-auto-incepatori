import { CAR_MODELS, ALL_TRIMS, BODY_TYPES, FUEL_TYPES } from '../data/cars.js';
import { BRANDS, BRAND_MAP, COUNTRIES } from '../data/brands.js';
import { LAW_INFO, TAX_GRID_2026 } from '../data/law.js';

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
      bodyType: model.bodyType,
      bodyLabel: model.bodyLabel,
      dimensions: model.dimensions,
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
  const ratios = trims.map((t) => t.powerToWeight).filter(Number.isFinite);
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
      displacementCc: { min: Math.min(...ccs), max: Math.max(...ccs) },
      weightKg: { min: Math.min(...weights), max: Math.max(...weights) },
      powerKw: { min: Math.min(...powers), max: Math.max(...powers) },
      ratio: { min: Math.min(...ratios), max: Math.max(...ratios) },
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
