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
      bodyTypes: model.bodyTypes || [model.bodyType],
      bodyLabel: model.bodyLabel,
      bodySummaryLabel: model.bodySummaryLabel || model.bodyLabel,
      hasFacelift: Boolean(model.hasFacelift),
      phaseKey: model.phaseKey || 'single',
      phaseBadge: model.phaseBadge || null,
      siblingSlug: model.siblingSlug || null,
      faceliftYear: model.faceliftYear || null,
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
  return CAR_MODELS.filter((m) => (m.bodyTypes || [m.bodyType]).includes(key));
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

function isTrimContinuousP2(trim) {
  if (!trim) return false;
  if (trim.isContinuousP2) return true;
  const kw = Number(trim.powerKw);
  const peak = Number(trim.peakKw);
  return Number.isFinite(kw) && Number.isFinite(peak) && peak > kw + 4;
}

function safeRange(values, fallbackMin, fallbackMax, decimals = null) {
  const valid = (values || []).filter((v) => Number.isFinite(v));
  if (valid.length === 0) {
    return { min: fallbackMin, max: fallbackMax };
  }
  let min = valid[0];
  let max = valid[0];
  for (let i = 1; i < valid.length; i++) {
    if (valid[i] < min) min = valid[i];
    if (valid[i] > max) max = valid[i];
  }
  if (decimals !== null) {
    min = +min.toFixed(decimals);
    max = +max.toFixed(decimals);
  }
  return { min, max };
}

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
      model.bestStatus ||
      (legalTrims.length > 0
        ? 'legal'
        : fineOnlyTrims.length > 0
          ? 'fine_only'
          : 'suspended');

    const consumptionPool = legalTrims.length > 0 ? legalTrims : trims;
    const bestConsTrim = consumptionPool.reduce(
      (best, cur) =>
        !best || effectiveConsumption(cur) < effectiveConsumption(best) ? cur : best,
      null
    );

    const bestConsRaw = bestConsTrim ? effectiveConsumption(bestConsTrim) : null;
    const bestConsumption = Number.isFinite(bestConsRaw) && bestConsRaw < 99
      ? +bestConsRaw.toFixed(1)
      : Number.isFinite(Number(model.bestCompliantConsumption))
        ? Number(model.bestCompliantConsumption)
        : Number.isFinite(Number(model.minConsumption))
          ? Number(model.minConsumption)
          : 6;

    const maxLegalHp =
      legalTrims.length > 0
        ? Math.max(
            ...legalTrims.map(
              (t) =>
                Number(t.powerHp) ||
                Number(t.talonHp) ||
                Math.round((Number(t.powerKw) || 0) * 1.35962)
            )
          )
        : null;

    const avgYear =
      model.avgYear ??
      Math.round(((model.yearStart || 2018) + (model.yearEnd || 2022)) / 2);

    const primaryPowerKw = Number.isFinite(Number(primaryTrim?.powerKw))
      ? Number(primaryTrim.powerKw)
      : null;
    const primaryPowerHp = Number.isFinite(Number(primaryTrim?.powerHp))
      ? Number(primaryTrim.powerHp)
      : primaryPowerKw !== null
        ? Math.round(primaryPowerKw * 1.35962)
        : null;
    const primaryTalonHp = Number.isFinite(Number(primaryTrim?.talonHp))
      ? Number(primaryTrim.talonHp)
      : primaryPowerKw !== null
        ? Math.round(primaryPowerKw * 1.35962)
        : null;
    const primaryPeakKw = Number.isFinite(Number(primaryTrim?.peakKw))
      ? Number(primaryTrim.peakKw)
      : null;
    const primaryPeakHp = Number.isFinite(Number(primaryTrim?.peakHp))
      ? Number(primaryTrim.peakHp)
      : primaryPeakKw !== null
        ? Math.round(primaryPeakKw * 1.35962)
        : primaryPowerHp;
    const primaryIsContinuousP2 = isTrimContinuousP2(primaryTrim);
    const hasContinuousP2 = trims.some((t) => isTrimContinuousP2(t));

    return {
      slug: model.slug,
      brandSlug: model.brandSlug,
      brand: model.brand,
      country: model.country,
      countryCode: model.countryCode,
      fullName: model.fullName,
      name: model.name,
      bodyType: model.bodyType,
      bodyTypes: model.bodyTypes || [model.bodyType],
      bodyLabel: model.bodyLabel,
      bodySummaryLabel: model.bodySummaryLabel || model.bodyLabel,
      hasFacelift: Boolean(model.hasFacelift),
      phaseKey: model.phaseKey || 'single',
      phaseBadge: model.phaseBadge || null,
      siblingSlug: model.siblingSlug || null,
      faceliftYear: model.faceliftYear || null,
      yearStart: model.yearStart,
      yearEnd: model.yearEnd,
      avgYear,
      imageUrl: model.imageUrl || null,
      minPriceEur: model.minPriceEur ?? primaryTrim?.avgPriceEur ?? null,
      avgPriceEur: model.avgPriceEur ?? primaryTrim?.avgPriceEur ?? null,
      bestConsumption,
      rawConsumption: bestConsTrim?.consumption ?? bestConsumption,
      consumptionUnit: bestConsTrim?.consumptionUnit || 'l/100km',
      minRatio: model.minRatio ?? primaryTrim?.powerToWeight ?? null,
      maxRatio: model.maxRatio ?? primaryTrim?.powerToWeight ?? null,
      maxLegalHp,
      minPowerHp: model.minPowerHp ?? primaryPowerHp,
      maxPowerHp: model.maxPowerHp ?? primaryPeakHp ?? primaryPowerHp,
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
      primaryPowerKw,
      primaryPowerHp,
      primaryTalonHp,
      primaryPeakKw,
      primaryPeakHp,
      primaryIsContinuousP2,
      hasContinuousP2,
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

  const prices = trims.map((t) => Number(t.avgPriceEur)).filter((v) => Number.isFinite(v) && v > 0);
  const ccs = trims.map((t) => Number(t.displacementCc)).filter((v) => Number.isFinite(v) && v > 0);
  const weights = trims.map((t) => Number(t.weightKg)).filter((v) => Number.isFinite(v) && v > 0);
  const powersKw = trims.map((t) => Number(t.powerKw)).filter((v) => Number.isFinite(v) && v > 0);
  const powersHp = trims
    .map((t) => {
      const hp = Number(t.powerHp);
      if (Number.isFinite(hp) && hp > 0) return hp;
      const kw = Number(t.powerKw);
      return Number.isFinite(kw) && kw > 0 ? Math.round(kw * 1.35962) : NaN;
    })
    .filter((v) => Number.isFinite(v) && v > 0);
  const ratios = trims.map((t) => Number(t.powerToWeight)).filter((v) => Number.isFinite(v) && v > 0);
  const consumptions = trims
    .map((t) => effectiveConsumption(t))
    .filter((v) => Number.isFinite(v) && v > 0 && v < 50);
  const reliabilities = [
    ...trims.map((t) => Number(t.scores?.reliability)),
    ...CAR_MODELS.map((m) => Number(m.scores?.reliability)),
  ].filter((v) => Number.isFinite(v) && v > 0);
  const yearsStart = CAR_MODELS.map((m) => Number(m.yearStart)).filter((v) => Number.isFinite(v) && v > 1900);
  const yearsEnd = CAR_MODELS.map((m) => Number(m.yearEnd)).filter((v) => Number.isFinite(v) && v > 1900);
  const lengths = CAR_MODELS.map((m) => Number(m.dimensions?.lengthMm)).filter((v) => Number.isFinite(v) && v > 0);
  const widths = CAR_MODELS.map((m) => Number(m.dimensions?.widthMm)).filter((v) => Number.isFinite(v) && v > 0);
  const heights = CAR_MODELS.map((m) => Number(m.dimensions?.heightMm)).filter((v) => Number.isFinite(v) && v > 0);

  const priceRange = safeRange(prices, 900, 240000);
  const yearRange = {
    min: safeRange(yearsStart, 1990, 2026).min,
    max: safeRange(yearsEnd, 1990, 2026).max,
  };
  const ccRange = safeRange(ccs, 600, 6000);
  const weightRange = safeRange(weights, 750, 2600);
  const powerKwRange = safeRange(powersKw, 25, 550);
  const powerHpRange = safeRange(powersHp, 40, 750);
  const ratioRange = safeRange(ratios, 0.02, 0.35, 4);
  const consumptionRange = safeRange(consumptions, 1.5, 16.0, 1);
  const reliabilityRange = safeRange(reliabilities, 35, 97);
  const lengthRange = safeRange(lengths, 2600, 5200);
  const widthRange = safeRange(widths, 1450, 2100);
  const heightRange = safeRange(heights, 1200, 2000);

  const activeBrandSlugs = new Set(CAR_MODELS.map((m) => m.brandSlug));
  const activeBrands = BRANDS.filter((b) => activeBrandSlugs.has(b.slug));
  const activeCountryCodes = new Set(CAR_MODELS.map((m) => m.countryCode));
  const activeCountries = COUNTRIES.filter((c) => activeCountryCodes.has(c.code));

  cachedStats = {
    totalModels: CAR_MODELS.length,
    compliantModelsCount: compliantModels.length,
    nonCompliantModelsCount: CAR_MODELS.length - compliantModels.length,
    totalTrims: trims.length,
    compliantTrimsCount: compliantTrims.length,
    fineOnlyTrimsCount: fineOnlyTrims.length,
    suspendedTrimsCount: suspendedTrims.length,
    brandsCount: activeBrands.length,
    countriesCount: activeCountries.length,
    bodyTypesCount: BODY_TYPES.length,
    fuelTypesCount: FUEL_TYPES.length,
    ranges: {
      price: priceRange,
      year: yearRange,
      displacementCc: ccRange,
      weightKg: weightRange,
      powerKw: powerKwRange,
      powerHp: powerHpRange,
      ratio: ratioRange,
      consumption: consumptionRange,
      reliability: reliabilityRange,
      lengthMm: lengthRange,
      widthMm: widthRange,
      heightMm: heightRange,
      // Flat convenience bounds for wide-spectrum dynamic controls & API consumers
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      minYear: yearRange.min,
      maxYear: yearRange.max,
      minReliability: reliabilityRange.min,
      maxReliability: reliabilityRange.max,
      minPowerHp: powerHpRange.min,
      maxPowerHp: powerHpRange.max,
      minRatio: ratioRange.min,
      maxRatio: ratioRange.max,
      minWeight: weightRange.min,
      maxWeight: weightRange.max,
      minCc: ccRange.min,
      maxCc: ccRange.max,
      minLength: lengthRange.min,
      maxLength: lengthRange.max,
    },
  };

  return cachedStats;
}

export function getMetaPayload() {
  const stats = getCatalogStats();
  const activeBrandSlugs = new Set(CAR_MODELS.map((m) => m.brandSlug));
  const activeBrands = BRANDS.filter((b) => activeBrandSlugs.has(b.slug));
  const activeCountryCodes = new Set(CAR_MODELS.map((m) => m.countryCode));
  const activeCountries = COUNTRIES.filter((c) => activeCountryCodes.has(c.code));
  return {
    brands: activeBrands,
    countries: activeCountries,
    bodyTypes: BODY_TYPES,
    fuelTypes: FUEL_TYPES,
    ranges: stats.ranges,
    stats,
    law: LAW_INFO,
    taxGrid: TAX_GRID_2026,
  };
}
