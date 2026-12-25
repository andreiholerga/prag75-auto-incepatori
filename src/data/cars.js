/**
 * Prag75 — Catalog auto complet pentru șoferi începători din România (Legea nr. 241/2026)
 * 284 modele distincte (pe generații), 33 mărci, 12 țări, toate cele 7 tipuri de caroserie
 * și toate cele 6 tipuri de propulsie. Toate rapoartele kW/kg, agregatele și fotografiile
 * sunt atașate determinist prin enrichModel().
 */

import { BRAND_MAP } from './brands.js';
import { classifyRatio } from './law.js';
import photoMap from './photoMap.json' with { type: 'json' };
import { MODELS_PART_1 } from './modelsPart1.js';
import { MODELS_PART_2 } from './modelsPart2.js';
import { MODELS_PART_3 } from './modelsPart3.js';

export const BODY_TYPES = [
  {
    key: 'hatchback',
    slug: 'hatchback',
    id: 'hatchback',
    label: 'Hatchback',
    shortLabel: 'Hatchback',
    description: 'Compacte și subcompacte versatile, ușor de parcat în oraș și practice la drum lung.'
  },
  {
    key: 'sedan',
    slug: 'sedan',
    id: 'sedan',
    label: 'Sedan / Berlină',
    shortLabel: 'Sedan',
    description: 'Berline clasice cu portbagaj separat și masă proprie avantajoasă pentru limita de putere.'
  },
  {
    key: 'break',
    slug: 'break',
    id: 'break',
    label: 'Break / Combi',
    shortLabel: 'Break',
    description: 'Spațiu maxim pentru bagaje; masa proprie mai mare permite legal motoare de până la 150 CP.'
  },
  {
    key: 'suv',
    slug: 'suv',
    id: 'suv',
    label: 'SUV / Crossover',
    shortLabel: 'SUV',
    description: 'Poziție înaltă la volan, vizibilitate excelentă și gardă la sol potrivită drumurilor din România.'
  },
  {
    key: 'city',
    slug: 'city',
    id: 'city',
    label: 'City / Mini',
    shortLabel: 'City',
    description: 'Dimensiuni ultra-compacte pentru trafic urban aglomerat și costuri minime de întreținere.'
  },
  {
    key: 'coupe',
    slug: 'coupe',
    id: 'coupe',
    label: 'Coupé',
    shortLabel: 'Coupé',
    description: 'Siluetă sportivă cu 2 sau 4 uși fără ramă; există opțiuni legale de 115–150 CP.'
  },
  {
    key: 'mpv',
    slug: 'mpv',
    id: 'mpv',
    label: 'MPV / Monovolum',
    shortLabel: 'MPV',
    description: 'Vehicule familiale spațioase cu 5–7 locuri și motorizări economice sub pragul legal.'
  }
];

export const BODY_TYPE_MAP = Object.fromEntries(BODY_TYPES.map((b) => [b.key, b]));

export const FUEL_TYPES = [
  { key: 'benzina', slug: 'benzina', id: 'benzina', label: 'Benzină', shortLabel: 'Benzină', unit: 'l/100km' },
  { key: 'diesel', slug: 'diesel', id: 'diesel', label: 'Diesel', shortLabel: 'Diesel', unit: 'l/100km' },
  { key: 'hibrid', slug: 'hibrid', id: 'hibrid', label: 'Hibrid (HEV)', shortLabel: 'Hibrid', unit: 'l/100km' },
  { key: 'phev', slug: 'phev', id: 'phev', label: 'Plug-in Hybrid (PHEV)', shortLabel: 'PHEV', unit: 'l/100km' },
  { key: 'electric', slug: 'electric', id: 'electric', label: 'Electric (BEV)', shortLabel: 'Electric', unit: 'kWh/100km' },
  { key: 'gpl', slug: 'gpl', id: 'gpl', label: 'Benzină + GPL', shortLabel: 'GPL', unit: 'l/100km' }
];

export const FUEL_TYPE_MAP = Object.fromEntries(FUEL_TYPES.map((f) => [f.key, f]));

const clampScore = (val) => Math.max(1, Math.min(100, Math.round(val)));

function computeTrimRecommendedScore(scores, status, ratio) {
  let legalSafety = 10;
  if (status === 'legal') {
    legalSafety = ratio <= 0.070 ? 100 : 88;
  } else if (status === 'fine_only') {
    legalSafety = 35;
  }
  const weighted =
    scores.reliability * 0.3 +
    scores.economy * 0.25 +
    scores.affordability * 0.2 +
    scores.popularity * 0.15 +
    legalSafety * 0.1;
  return clampScore(weighted);
}

function expandCompactModel(tuple) {
  const [
    slug,
    brandSlug,
    name,
    generation,
    yearStart,
    yearEnd,
    bodyType,
    dims,
    wikiTitle,
    fallbackWikiTitle,
    summary,
    beginnerVerdict,
    pros,
    cons,
    compactTrims
  ] = tuple;

  const [lengthMm, widthMm, heightMm, wheelbaseMm, trunkLiters] = dims;

  return {
    slug,
    brandSlug,
    name,
    generation,
    yearStart,
    yearEnd,
    bodyType,
    dimensions: { lengthMm, widthMm, heightMm, wheelbaseMm, trunkLiters },
    wikiTitle,
    fallbackWikiTitle,
    summary,
    beginnerVerdict,
    pros,
    cons,
    trims: compactTrims.map((t) => {
      const [
        idSuffix,
        trimName,
        code,
        fuel,
        displacementCc,
        powerKw,
        powerHp,
        weightKg,
        transmission,
        drivetrain,
        euroNorm,
        consumption,
        co2Gkm,
        avgPriceEur,
        years,
        scoreTuple,
        notes,
        peakKw = null
      ] = t;

      const transmissionType = /^manual/i.test(transmission) ? 'manuala' : 'automata';

      return {
        id: `${slug}-${idSuffix}`,
        name: trimName,
        code,
        fuel,
        displacementCc,
        powerKw,
        peakKw,
        powerHp,
        weightKg,
        transmission,
        transmissionType,
        drivetrain,
        euroNorm,
        consumption,
        co2Gkm,
        avgPriceEur,
        years,
        scores: {
          popularity: scoreTuple[0],
          reliability: scoreTuple[1],
          economy: scoreTuple[2],
          affordability: scoreTuple[3]
        },
        notes
      };
    })
  };
}

export const RAW_MODELS = [
  ...MODELS_PART_1,
  ...MODELS_PART_2,
  ...MODELS_PART_3
].map(expandCompactModel);

function enrichModel(raw) {
  const brandInfo = BRAND_MAP[raw.brandSlug];
  if (!brandInfo) {
    throw new Error(`Unknown brandSlug "${raw.brandSlug}" on model "${raw.slug}"`);
  }
  const bodyInfo = BODY_TYPE_MAP[raw.bodyType];
  if (!bodyInfo) {
    throw new Error(`Unknown bodyType "${raw.bodyType}" on model "${raw.slug}"`);
  }

  const fullName = `${brandInfo.name} ${raw.name}`;
  const avgYear = Math.round((raw.yearStart + raw.yearEnd) / 2);
  const ageYears = Math.max(0, 2026 - raw.yearEnd);
  const photoEntry = photoMap[raw.slug] || null;
  const imageUrl = photoEntry?.url || null;

  const enrichedTrims = raw.trims.map((trim) => {
    const fuelInfo = FUEL_TYPE_MAP[trim.fuel];
    if (!fuelInfo) {
      throw new Error(`Unknown fuel "${trim.fuel}" on trim "${trim.id}"`);
    }
    const powerToWeight = +(trim.powerKw / trim.weightKg).toFixed(4);
    const legalStatus = classifyRatio(powerToWeight);
    const consumptionUnit = fuelInfo.unit;
    const recommended = computeTrimRecommendedScore(trim.scores, legalStatus.status, powerToWeight);

    return {
      ...trim,
      fuelLabel: fuelInfo.label,
      consumptionUnit,
      powerToWeight,
      legalStatus,
      isLegal: legalStatus.status === 'legal',
      scores: {
        popularity: clampScore(trim.scores.popularity),
        reliability: clampScore(trim.scores.reliability),
        economy: clampScore(trim.scores.economy),
        affordability: clampScore(trim.scores.affordability),
        recommended
      }
    };
  });

  const compliantTrims = enrichedTrims.filter((t) => t.legalStatus.status === 'legal');
  const fineOnlyTrims = enrichedTrims.filter((t) => t.legalStatus.status === 'fine_only');
  const suspendedTrims = enrichedTrims.filter((t) => t.legalStatus.status === 'suspended');

  const scoreSource = compliantTrims.length > 0 ? compliantTrims : enrichedTrims;
  const avgScore = (key) =>
    clampScore(scoreSource.reduce((sum, t) => sum + t.scores[key], 0) / scoreSource.length);

  const primaryTrim = [...scoreSource].sort(
    (a, b) => b.scores.recommended - a.scores.recommended || a.avgPriceEur - b.avgPriceEur
  )[0];

  const prices = enrichedTrims.map((t) => t.avgPriceEur);
  const compliantPrices = compliantTrims.map((t) => t.avgPriceEur);
  const ratios = enrichedTrims.map((t) => t.powerToWeight);
  const compliantRatios = compliantTrims.map((t) => t.powerToWeight);
  const powersKw = enrichedTrims.map((t) => t.powerKw);
  const powersHp = enrichedTrims.map((t) => t.powerHp);
  const weights = enrichedTrims.map((t) => t.weightKg);
  const displacements = enrichedTrims.map((t) => t.displacementCc);

  // Best consumption among compliant trims (preferring liquid l/100km unless EV-only model)
  const liquidCompliant = compliantTrims.filter((t) => t.fuel !== 'electric');
  const consumptionPool =
    liquidCompliant.length > 0
      ? liquidCompliant
      : compliantTrims.length > 0
        ? compliantTrims
        : enrichedTrims;
  const bestConsumptionTrim = consumptionPool.reduce((best, cur) =>
    cur.consumption < best.consumption ? cur : best
  );

  const liquidAll = enrichedTrims.filter((t) => t.fuel !== 'electric');
  const minConsumptionPool = liquidAll.length > 0 ? liquidAll : enrichedTrims;
  const minConsumption = Math.min(...minConsumptionPool.map((t) => t.consumption));

  return {
    ...raw,
    brand: brandInfo.name,
    country: brandInfo.country,
    countryCode: brandInfo.countryCode,
    fullName,
    bodyLabel: bodyInfo.label,
    avgYear,
    ageYears,
    imageUrl,
    imageWidth: photoEntry?.width || null,
    imageHeight: photoEntry?.height || null,
    scores: {
      popularity: avgScore('popularity'),
      reliability: avgScore('reliability'),
      economy: avgScore('economy'),
      affordability: avgScore('affordability'),
      recommended: avgScore('recommended')
    },
    primaryTrimId: primaryTrim?.id || null,
    primaryTrimName: primaryTrim?.name || null,
    compliantTrimsCount: compliantTrims.length,
    fineOnlyTrimsCount: fineOnlyTrims.length,
    suspendedTrimsCount: suspendedTrims.length,
    totalTrimsCount: enrichedTrims.length,
    hasCompliantTrim: compliantTrims.length > 0,
    minPriceEur: Math.min(...prices),
    maxPriceEur: Math.max(...prices),
    avgPriceEur: Math.round(prices.reduce((s, p) => s + p, 0) / prices.length),
    minCompliantPriceEur: compliantPrices.length > 0 ? Math.min(...compliantPrices) : null,
    minConsumption,
    bestCompliantConsumption: bestConsumptionTrim.consumption,
    bestConsumptionUnit: bestConsumptionTrim.consumptionUnit,
    minRatio: Math.min(...ratios),
    maxRatio: Math.max(...ratios),
    bestCompliantRatio: compliantRatios.length > 0 ? Math.min(...compliantRatios) : null,
    minPowerKw: Math.min(...powersKw),
    maxPowerKw: Math.max(...powersKw),
    minPowerHp: Math.min(...powersHp),
    maxPowerHp: Math.max(...powersHp),
    maxLegalHp: compliantTrims.length > 0 ? Math.max(...compliantTrims.map((t) => t.powerHp)) : null,
    minWeightKg: Math.min(...weights),
    maxWeightKg: Math.max(...weights),
    minDisplacementCc: Math.min(...displacements),
    maxDisplacementCc: Math.max(...displacements),
    fuels: Array.from(new Set(enrichedTrims.map((t) => t.fuel))),
    compliantFuels: Array.from(new Set(compliantTrims.map((t) => t.fuel))),
    transmissions: Array.from(new Set(enrichedTrims.map((t) => t.transmissionType))),
    euroNorms: Array.from(new Set(enrichedTrims.map((t) => t.euroNorm))),
    trims: enrichedTrims
  };
}

export const CAR_MODELS = RAW_MODELS.map(enrichModel);

export const CAR_MODEL_MAP = Object.fromEntries(CAR_MODELS.map((m) => [m.slug, m]));

export const ALL_TRIMS = CAR_MODELS.flatMap((model) =>
  model.trims.map((trim) => ({
    ...trim,
    modelSlug: model.slug,
    modelName: model.name,
    fullName: model.fullName,
    brandSlug: model.brandSlug,
    brand: model.brand,
    country: model.country,
    countryCode: model.countryCode,
    bodyType: model.bodyType,
    bodyLabel: model.bodyLabel,
    generation: model.generation,
    yearStart: model.yearStart,
    yearEnd: model.yearEnd,
    avgYear: model.avgYear,
    ageYears: model.ageYears,
    imageUrl: model.imageUrl,
    dimensions: model.dimensions
  }))
);
