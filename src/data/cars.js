/**
 * Prag75 — Catalog auto complet pentru șoferi începători din România (Legea nr. 241/2026)
 * 468 modele distincte (pe generații, 1990–2026), 54 mărci, 12 țări, toate cele 7 tipuri de caroserie
 * și toate cele 6 tipuri de propulsie. Toate rapoartele kW/kg, agregatele și fotografiile
 * sunt atașate determinist prin enrichModel().
 */

import { BRAND_MAP } from './brands.js';
import { classifyRatio } from './law.js';
import photoMap from './photoMap.json' with { type: 'json' };
import { MODELS_PART_1 } from './modelsPart1.js';
import { MODELS_PART_2 } from './modelsPart2.js';
import { MODELS_PART_3 } from './modelsPart3.js';
import { MODELS_PART_4 } from './modelsPart4.js';
import { MODELS_PART_5 } from './modelsPart5.js';
import { MODELS_PART_6 } from './modelsPart6.js';
import {
  MODEL_BODY_VARIANTS,
  MODEL_FACELIFTS,
  EXTRA_PHASE_TRIMS,
} from './variantsAndFacelifts.js';
import {
  calibratePrice2026,
  computeAffordabilityFromPrice,
} from './priceCalibration.js';
import { COMPLETE_TRIMS_PART_1 } from './completeTrimsPart1.js';
import { COMPLETE_TRIMS_PART_2 } from './completeTrimsPart2.js';
import { COMPLETE_TRIMS_PART_3 } from './completeTrimsPart3.js';

const ALL_COMPLETE_TRIMS = {
  ...COMPLETE_TRIMS_PART_1,
  ...COMPLETE_TRIMS_PART_2,
  ...COMPLETE_TRIMS_PART_3,
};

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

/**
 * Calibrate real-world reliability for legacy Parts 1-3 trims (which originally sat in 76-98)
 * based on well-documented European/Romanian mechanical reliability data (TÜV/ADAC/mechanics).
 * Parts 4 and 5 already ship pre-calibrated across 34-95.
 */
function recalibrateLegacyReliability(raw, trim) {
  let rel = trim.scores.reliability;
  const text = `${raw.slug} ${trim.name} ${trim.code || ''} ${trim.notes || ''}`.toLowerCase();

  // High-risk / notorious engines & wet-belt / timing-chain / oil-burner families
  if (/puretech|eb2|1\.2 turbo.*(opel|corsa-f|mokka-b|astra-l|crossland)/.test(text) && raw.yearStart <= 2023) {
    rel -= 34; // Curea distribuție în ulei (PureTech 2014-2022)
  } else if (/ecoboost/.test(text) && raw.yearStart <= 2019) {
    rel -= 28; // 1.0 EcoBoost curea în ulei / răcire (2012-2019)
  } else if (/(1\.4 tsi|1\.2 tsi|caxa|cavd|cbzb)/.test(text) && raw.yearStart <= 2012) {
    rel -= 26; // EA111 lanț distribuție
  } else if (/(1\.8 tfsi|2\.0 tfsi|cdaa|cdnb|cdnc)/.test(text) && raw.yearStart <= 2013) {
    rel -= 30; // EA888 Gen1-2 consum ulei segmenți
  } else if (/(n47|n43|n14|prince|1\.6 thp|1\.6 vti|ep6)/.test(text)) {
    rel -= 30; // BMW N47 / MINI Prince / PSA THP
  } else if (/1\.2 tce|1\.2 dig-t|h5ft/.test(text)) {
    rel -= 28; // Renault/Nissan 1.2 TCe / DIG-T consum ulei
  } else if (/twinair|multiair/.test(text)) {
    rel -= 24; // Fiat/Alfa/Jeep TwinAir / MultiAir
  } else if (/1\.5 bluehdi|dv5/.test(text) && raw.yearStart <= 2022) {
    rel -= 22; // PSA 1.5 BlueHDi lanț 7 mm + AdBlue
  } else if (/insignia-a|opel-vectra|opel-zafira-b|bmw-seria-5-e60|peugeot-207|peugeot-308-1|renault-megane-2|mini-cooper-r56|chevrolet-/.test(raw.slug)) {
    rel -= 22;
  } else if (/(alfa-romeo|jeep|fiat|citroen|peugeot|mini|smart)/.test(raw.brandSlug)) {
    rel -= 14;
  } else if (/(bmw|audi|mercedes-benz|opel|renault|ford|volvo|nissan)/.test(raw.brandSlug)) {
    rel -= raw.yearEnd <= 2014 ? 14 : 8;
  } else if (/(volkswagen|skoda|seat|cupra|dacia)/.test(raw.brandSlug)) {
    rel -= raw.yearEnd <= 2014 ? 10 : 5;
  } else if (/(hyundai|kia|byd|mg|kgm)/.test(raw.brandSlug)) {
    rel -= 4;
  }
  // Age penalty for very old SH generations (wear/corrosion)
  if (raw.yearEnd <= 2010) rel -= 6;
  else if (raw.yearEnd <= 2015) rel -= 3;

  return clampScore(Math.max(38, rel));
}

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

function expandTrimTuple(slug, t, preCalibrated = false) {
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
    _preCalibrated: preCalibrated,
    scores: {
      popularity: scoreTuple[0],
      reliability: scoreTuple[1],
      economy: scoreTuple[2],
      affordability: scoreTuple[3]
    },
    notes
  };
}

function parseTrimYearSpan(yearsStr, fallbackStart, fallbackEnd) {
  const matches = String(yearsStr || '').match(/\d{4}/g);
  if (!matches || matches.length === 0) return [fallbackStart, fallbackEnd];
  const y1 = Number(matches[0]);
  const y2 = matches.length > 1 ? Number(matches[1]) : y1;
  return [Math.min(y1, y2), Math.max(y1, y2)];
}

function classifyTrimPhase(trim, facelift, modelStart, modelEnd) {
  if (!facelift || !facelift.year) {
    return { phase: 'single', phaseLabel: null };
  }
  const flYear = facelift.year;
  const nameLower = String(trim.name || '').toLowerCase();
  if (/pre-fl|pre-lci|non-facelift|phase\s*i\b/.test(nameLower)) {
    return { phase: 'pre_facelift', phaseLabel: 'Non-Facelift' };
  }
  if (/facelift|\bfl\b|\blci\b|phase\s*ii\b|phase\s*iii\b|ph2\b|b8\.5|7\.5|8\.5/.test(nameLower)) {
    return { phase: 'facelift', phaseLabel: 'Facelift' };
  }

  const [yStart, yEnd] = parseTrimYearSpan(trim.years, modelStart, modelEnd);
  if (yEnd <= flYear && yStart < flYear) {
    return { phase: 'pre_facelift', phaseLabel: 'Non-Facelift' };
  }
  if (yStart >= flYear) {
    return { phase: 'facelift', phaseLabel: 'Facelift' };
  }
  return { phase: 'both', phaseLabel: 'Pre-FL & FL' };
}

function expandCompactModel(tuple, isLegacyPart = false) {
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
  const extraTrims = EXTRA_PHASE_TRIMS[slug] || [];
  const baseTrims = compactTrims.map((t) => expandTrimTuple(slug, t, !isLegacyPart));
  const seenIds = new Set(baseTrims.map((t) => t.id));
  const mergedTrims = [
    ...baseTrims,
    ...extraTrims
      .map((t) => expandTrimTuple(slug, t, true))
      .filter((t) => !seenIds.has(t.id))
  ];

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
    _isLegacyPart: isLegacyPart,
    trims: mergedTrims
  };
}

const BASE_RAW_MODELS = [
  ...MODELS_PART_1.map((t) => expandCompactModel(t, true)),
  ...MODELS_PART_2.map((t) => expandCompactModel(t, true)),
  ...MODELS_PART_3.map((t) => expandCompactModel(t, true)),
  ...MODELS_PART_4.map((t) => expandCompactModel(t, false)),
  ...MODELS_PART_5.map((t) => expandCompactModel(t, false)),
  ...MODELS_PART_6.map((t) => expandCompactModel(t, false))
];

function cloneTrimForPhase(trim, targetSlug, phaseKey, phaseStart, phaseEnd, isSharedAcrossPhases) {
  const [yStart, yEnd] = parseTrimYearSpan(trim.years, phaseStart, phaseEnd);
  const clippedStart = Math.max(phaseStart, Math.min(phaseEnd, yStart));
  const clippedEnd = Math.max(clippedStart, Math.min(phaseEnd, yEnd));
  const newYears = clippedStart === clippedEnd ? String(clippedStart) : `${clippedStart}–${clippedEnd}`;

  let price = trim.avgPriceEur;
  let rel = trim.scores.reliability;
  if (isSharedAcrossPhases) {
    if (phaseKey === 'pre_facelift') {
      price = Math.max(950, Math.round((price * 0.91) / 100) * 100);
    } else if (phaseKey === 'facelift') {
      price = Math.max(1200, Math.round((price * 1.12) / 100) * 100);
      rel = Math.min(98, rel + 2);
    }
  }

  const suffix = trim.id.startsWith(`${trim._baseSlug || ''}-`)
    ? trim.id.slice((trim._baseSlug || '').length + 1)
    : trim.id;

  return {
    ...trim,
    id: `${targetSlug}-${suffix}`,
    years: newYears,
    avgPriceEur: price,
    scores: {
      ...trim.scores,
      reliability: rel
    }
  };
}

function splitModelByFacelift(raw) {
  const rawFacelift = MODEL_FACELIFTS[raw.slug] || null;
  const hasRealFacelift = Boolean(
    rawFacelift && rawFacelift.year > raw.yearStart && rawFacelift.year <= raw.yearEnd
  );

  if (!hasRealFacelift) {
    return [
      {
        ...raw,
        baseSlug: raw.slug,
        phaseKey: 'single',
        phaseBadge: null,
        siblingSlug: null,
        siblingLabel: null,
        faceliftInfo: null
      }
    ];
  }

  const flYear = rawFacelift.year;
  // Avoid awkward single-year splits like 2021-2021 when facelift launched in mid-2022
  const preEnd = flYear === raw.yearStart + 1 ? flYear : Math.max(raw.yearStart, flYear - 1);
  const flSlug = `${raw.slug}-facelift`;

  const taggedTrims = raw.trims.map((t) => ({
    ...t,
    _baseSlug: raw.slug,
    _classified: classifyTrimPhase(t, rawFacelift, raw.yearStart, raw.yearEnd).phase
  }));

  let preSource = taggedTrims.filter((t) => t._classified === 'pre_facelift' || t._classified === 'both');
  let flSource = taggedTrims.filter((t) => t._classified === 'facelift' || t._classified === 'both');

  // Ensure both Pre-FL and Facelift have trims and at least one <= 0.0820 kW/kg option
  const hasEligible = (list) => list.some((t) => t.powerKw / t.weightKg <= 0.0820);
  if (preSource.length === 0 || !hasEligible(preSource)) {
    const eligibleFallback = taggedTrims.filter((t) => t.powerKw / t.weightKg <= 0.0820);
    const existingIds = new Set(preSource.map((t) => t.id));
    preSource = [...preSource, ...eligibleFallback.filter((t) => !existingIds.has(t.id))];
  }
  if (flSource.length === 0 || !hasEligible(flSource)) {
    const eligibleFallback = taggedTrims.filter((t) => t.powerKw / t.weightKg <= 0.0820);
    const existingIds = new Set(flSource.map((t) => t.id));
    flSource = [...flSource, ...eligibleFallback.filter((t) => !existingIds.has(t.id))];
  }

  const preTrims = preSource.map((t) =>
    cloneTrimForPhase(t, raw.slug, 'pre_facelift', raw.yearStart, preEnd, t._classified !== 'pre_facelift')
  );
  const flTrims = flSource.map((t) =>
    cloneTrimForPhase(t, flSlug, 'facelift', flYear, raw.yearEnd, t._classified !== 'facelift')
  );

  const preLabel = rawFacelift.preLabel || `Non-Facelift (${raw.yearStart}–${preEnd})`;
  const flLabel = rawFacelift.flLabel || `Facelift (${flYear}–${raw.yearEnd})`;
  const faceliftInfo = {
    year: flYear,
    preLabel,
    flLabel,
    preSummary: rawFacelift.preSummary || '',
    flSummary: rawFacelift.flSummary || ''
  };

  const preModel = {
    ...raw,
    slug: raw.slug,
    baseSlug: raw.slug,
    name: `${raw.name} (Non-Facelift)`,
    generation: preLabel,
    yearStart: raw.yearStart,
    yearEnd: preEnd,
    phaseKey: 'pre_facelift',
    phaseBadge: 'Non-Facelift',
    siblingSlug: flSlug,
    siblingLabel: `${raw.name} Facelift (${flYear}–${raw.yearEnd})`,
    faceliftInfo,
    summary: rawFacelift.preSummary
      ? `${rawFacelift.preSummary} ${raw.summary}`
      : raw.summary,
    trims: preTrims
  };

  const flModel = {
    ...raw,
    slug: flSlug,
    baseSlug: raw.slug,
    name: `${raw.name} Facelift`,
    generation: flLabel,
    yearStart: flYear,
    yearEnd: raw.yearEnd,
    phaseKey: 'facelift',
    phaseBadge: `Facelift ${flYear}`,
    siblingSlug: raw.slug,
    siblingLabel: `${raw.name} Non-Facelift (${raw.yearStart}–${preEnd})`,
    faceliftInfo,
    summary: rawFacelift.flSummary
      ? `${rawFacelift.flSummary} ${raw.summary}`
      : raw.summary,
    trims: flTrims
  };

  return [preModel, flModel];
}

function computeEconomyScore(fuel, consumption) {
  if (fuel === 'electric') {
    return clampScore(98 - (consumption - 11.5) * 2.4);
  }
  if (fuel === 'phev') {
    return clampScore(96 - (consumption - 1.0) * 6);
  }
  if (fuel === 'gpl') {
    // GPL costs ~45% less per liter than petrol
    return clampScore(96 - (consumption - 6.0) * 5.0);
  }
  return clampScore(99 - (consumption - 3.6) * 8.2);
}

function expandCompleteTrimTuple(slug, tuple, basePopularity) {
  const [
    idSuffix,
    name,
    code,
    fuel,
    displacementCc,
    powerKw,
    weightKg,
    transmission,
    drivetrain,
    euroNorm,
    consumption,
    co2Gkm,
    price2026Eur,
    years,
    reliability,
    notes,
    peakKw = null
  ] = tuple;

  const transmissionType = /^manual/i.test(transmission) ? 'manuala' : 'automata';
  const talonHp = Math.round(powerKw * 1.35962);
  const powerHp = peakKw && peakKw > powerKw + 4 ? Math.round(peakKw * 1.35962) : talonHp;
  const isNicheHot = powerKw >= 150 || /gti|rs\b|opc|type r|amg|m\d|v6|v8|cupra|r32|r36|st\b|xpower/i.test(name);
  const popularity = clampScore(isNicheHot ? Math.max(48, basePopularity - 14) : basePopularity - 3);

  return {
    id: `${slug}-${idSuffix}`,
    name,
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
    avgPriceEur: price2026Eur,
    years,
    _preCalibrated: true,
    _price2026: true,
    scores: {
      popularity,
      reliability: clampScore(reliability),
      economy: computeEconomyScore(fuel, consumption),
      affordability: computeAffordabilityFromPrice(price2026Eur)
    },
    notes
  };
}

function isDuplicateTrim(existingTrims, candidate) {
  for (const t of existingTrims) {
    if (t.id === candidate.id) return true;
    if (t.name.toLowerCase().trim() === candidate.name.toLowerCase().trim()) return true;
    const sameFuel = t.fuel === candidate.fuel;
    const sameKw = Math.abs(t.powerKw - candidate.powerKw) <= 2;
    const sameCc = Math.abs(t.displacementCc - candidate.displacementCc) <= 40;
    const sameTrans = t.transmissionType === candidate.transmissionType;
    const sameDrive = (t.drivetrain || 'FWD') === (candidate.drivetrain || 'FWD');
    if (sameFuel && sameKw && sameCc && sameTrans && sameDrive) return true;
  }
  return false;
}

function mergeCompleteTrims(model) {
  const extras = ALL_COMPLETE_TRIMS[model.slug];
  if (!extras || extras.length === 0) return model;

  const basePop =
    model.trims.length > 0
      ? Math.round(model.trims.reduce((s, t) => s + (t.scores?.popularity || 75), 0) / model.trims.length)
      : 78;

  const merged = [...model.trims];
  for (const tuple of extras) {
    const expanded = expandCompleteTrimTuple(model.slug, tuple, basePop);
    if (!isDuplicateTrim(merged, expanded)) {
      merged.push(expanded);
    }
  }
  return { ...model, trims: merged };
}

export const RAW_MODELS = BASE_RAW_MODELS.flatMap(splitModelByFacelift).map(mergeCompleteTrims);

function enrichModel(raw) {
  const brandInfo = BRAND_MAP[raw.brandSlug];
  if (!brandInfo) {
    throw new Error(`Unknown brandSlug "${raw.brandSlug}" on model "${raw.slug}"`);
  }
  const bodyInfo = BODY_TYPE_MAP[raw.bodyType];
  if (!bodyInfo) {
    throw new Error(`Unknown bodyType "${raw.bodyType}" on model "${raw.slug}"`);
  }

  // Prevent double brand names like "Renault Renault 5 E-Tech" or "Mazda Mazda3"
  const normBrand = brandInfo.name.toLowerCase();
  const normName = raw.name.toLowerCase();
  const fullName =
    normName.startsWith(normBrand) || (raw.brandSlug === 'land-rover' && normName.startsWith('range rover'))
      ? raw.name
      : `${brandInfo.name} ${raw.name}`;

  const avgYear = Math.round((raw.yearStart + raw.yearEnd) / 2);
  const ageYears = Math.max(0, 2026 - raw.yearEnd);
  const photoEntry = photoMap[raw.slug] || null;
  const imageUrl = photoEntry?.url || null;

  // Body variants (unified inside each model — inherited by both Pre-FL and Facelift entries)
  const rawVariants = MODEL_BODY_VARIANTS[raw.slug] || MODEL_BODY_VARIANTS[raw.baseSlug];
  const bodyVariants =
    Array.isArray(rawVariants) && rawVariants.length > 0
      ? rawVariants.map((v, idx) => ({
          id: `${raw.slug}-body-${idx}`,
          key: v.key,
          label: v.label,
          shortLabel: BODY_TYPE_MAP[v.key]?.shortLabel || v.label,
          weightDeltaKg: Number(v.weightDeltaKg || 0),
          lengthMm: Number(v.lengthMm || raw.dimensions.lengthMm),
          trunkLiters: Number(v.trunkLiters || raw.dimensions.trunkLiters),
          priceDeltaEur: Number(v.priceDeltaEur || 0),
          consumptionDelta: Number(v.consumptionDelta || 0),
          isBase: Number(v.weightDeltaKg || 0) === 0
        }))
      : [
          {
            id: `${raw.slug}-body-0`,
            key: raw.bodyType,
            label: bodyInfo.label,
            shortLabel: bodyInfo.shortLabel,
            weightDeltaKg: 0,
            lengthMm: raw.dimensions.lengthMm,
            trunkLiters: raw.dimensions.trunkLiters,
            priceDeltaEur: 0,
            consumptionDelta: 0,
            isBase: true
          }
        ];

  const bodyTypes = Array.from(new Set([raw.bodyType, ...bodyVariants.map((v) => v.key)]));
  const hasMultipleBodies = bodyVariants.length > 1;
  const bodySummaryLabel = hasMultipleBodies
    ? bodyVariants.map((v) => v.shortLabel).filter((v, i, a) => a.indexOf(v) === i).join(' / ')
    : bodyInfo.label;

  const facelift = raw.faceliftInfo || null;
  const hasFacelift = Boolean(facelift);
  const phaseKey = raw.phaseKey || 'single';
  const phaseBadge = raw.phaseBadge || null;
  const siblingSlug = raw.siblingSlug || null;
  const siblingLabel = raw.siblingLabel || null;
  const phases = [];

  const enrichedTrims = raw.trims.map((trim) => {
    const fuelInfo = FUEL_TYPE_MAP[trim.fuel];
    if (!fuelInfo) {
      throw new Error(`Unknown fuel "${trim.fuel}" on trim "${trim.id}"`);
    }

    const talonHp = Math.round(trim.powerKw * 1.35962);
    const isContinuousP2 = Boolean(trim.peakKw && trim.peakKw > trim.powerKw + 4);
    const peakHp = isContinuousP2 ? Math.round(trim.peakKw * 1.35962) : talonHp;

    // Enforce exact kW <-> CP consistency on all pure ICE trims (benzina, diesel, gpl)
    const normalizedPowerHp = isContinuousP2
      ? Math.max(trim.powerHp || peakHp, talonHp)
      : Math.abs((trim.powerHp || 0) - talonHp) > 2
        ? talonHp
        : trim.powerHp;

    const powerToWeight = +(trim.powerKw / trim.weightKg).toFixed(4);
    const legalStatus = classifyRatio(powerToWeight);
    const consumptionUnit = fuelInfo.unit;

    const calibratedPrice = calibratePrice2026(trim.avgPriceEur, raw, trim);

    const calibratedRel =
      raw._isLegacyPart && !trim._preCalibrated
        ? recalibrateLegacyReliability(raw, trim)
        : clampScore(trim.scores.reliability);

    const calibratedScores = {
      popularity: clampScore(trim.scores.popularity),
      reliability: calibratedRel,
      economy: clampScore(trim.scores.economy),
      affordability: computeAffordabilityFromPrice(calibratedPrice)
    };
    const recommended = computeTrimRecommendedScore(calibratedScores, legalStatus.status, powerToWeight);

    let notes = trim.notes || '';
    if (isContinuousP2 && !/P\.2|continuu|30 min/i.test(notes)) {
      notes = `${notes} (În talon rubrica P.2: ${trim.powerKw} kW / ${talonHp} CP continuu 30 min; putere vârf ${trim.peakKw} kW / ${normalizedPowerHp} CP.)`.trim();
    }

    const phase = phaseKey;
    const phaseLabel = phaseBadge;
    const { _preCalibrated, _price2026, _baseSlug, _classified, ...cleanTrim } = trim;

    return {
      ...cleanTrim,
      avgPriceEur: calibratedPrice,
      powerHp: normalizedPowerHp,
      talonHp,
      peakHp: isContinuousP2 ? normalizedPowerHp : talonHp,
      isContinuousP2,
      fuelLabel: fuelInfo.label,
      consumptionUnit,
      powerToWeight,
      legalStatus,
      isLegal: legalStatus.status === 'legal',
      phase,
      phaseLabel,
      notes,
      scores: {
        ...calibratedScores,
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

  const bestStatus =
    compliantTrims.length > 0 ? 'legal' : fineOnlyTrims.length > 0 ? 'fine_only' : 'suspended';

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

  const normalizedPros = [...(raw.pros || [])];
  if (normalizedPros.length < 2) {
    if (compliantTrims.length > 0) {
      normalizedPros.push(`Disponibil cu ${compliantTrims.length} motorizări legale sub pragul de 0,075 kW/kg`);
    } else if (raw.dimensions?.trunkLiters >= 450) {
      normalizedPros.push(`Habitaclu generos și portbagaj de ${raw.dimensions.trunkLiters} litri`);
    } else {
      normalizedPros.push(`Design recognoscibil și echipare bogată în segmentul ${bodyInfo.shortLabel}`);
    }
  }

  const normalizedCons = [...(raw.cons || [])];
  if (normalizedCons.length < 2) {
    if (compliantTrims.length === 0) {
      normalizedCons.push(
        'Niciun motor sub 0,075 kW/kg — cele mai slabe versiuni intră în zona de amendă (0,0751–0,0820 kW/kg)'
      );
    } else if (Math.min(...prices) <= 2500) {
      normalizedCons.push('Vârstă avansată — necesită verificare atentă la rugină, frâne și direcție');
    } else {
      normalizedCons.push('Costuri de asigurare RCA și întreținere mai ridicate decât la modelele de oraș');
    }
  }

  const { _isLegacyPart, faceliftInfo, ...cleanRaw } = raw;
  return {
    ...cleanRaw,
    pros: normalizedPros,
    cons: normalizedCons,
    brand: brandInfo.name,
    country: brandInfo.country,
    countryCode: brandInfo.countryCode,
    fullName,
    bodyLabel: bodyInfo.label,
    bodySummaryLabel,
    bodyTypes,
    bodyVariants,
    hasMultipleBodies,
    hasFacelift,
    phaseKey,
    phaseBadge,
    siblingSlug,
    siblingLabel,
    faceliftYear: facelift?.year || null,
    facelift,
    phases,
    bestStatus,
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

const ENRICHED_MODELS = RAW_MODELS.map(enrichModel);
const ENRICHED_BY_SLUG = Object.fromEntries(ENRICHED_MODELS.map((m) => [m.slug, m]));

// Guarantee no Facelift model ends up priced lower than its older Non-Facelift sibling
for (const model of ENRICHED_MODELS) {
  if (model.phaseKey !== 'facelift' || !model.siblingSlug) continue;
  const pre = ENRICHED_BY_SLUG[model.siblingSlug];
  if (!pre) continue;
  const minFloor = Math.round((pre.minPriceEur * 1.08) / 100) * 100;
  if (model.minPriceEur < minFloor) {
    const lift = minFloor - model.minPriceEur;
    for (const t of model.trims) {
      t.avgPriceEur = Math.round((t.avgPriceEur + lift) / 100) * 100;
      t.scores.affordability = computeAffordabilityFromPrice(t.avgPriceEur);
      t.scores.recommended = computeTrimRecommendedScore(
        t.scores,
        t.legalStatus.status,
        t.powerToWeight
      );
    }
    const prices = model.trims.map((t) => t.avgPriceEur);
    const compliantPrices = model.trims
      .filter((t) => t.legalStatus.status === 'legal')
      .map((t) => t.avgPriceEur);
    model.minPriceEur = Math.min(...prices);
    model.maxPriceEur = Math.max(...prices);
    model.avgPriceEur = Math.round(prices.reduce((s, p) => s + p, 0) / prices.length);
    model.minCompliantPriceEur = compliantPrices.length > 0 ? Math.min(...compliantPrices) : null;
    const scoreSource =
      model.trims.filter((t) => t.legalStatus.status === 'legal').length > 0
        ? model.trims.filter((t) => t.legalStatus.status === 'legal')
        : model.trims;
    model.scores.affordability = clampScore(
      scoreSource.reduce((s, t) => s + t.scores.affordability, 0) / scoreSource.length
    );
    model.scores.recommended = clampScore(
      scoreSource.reduce((s, t) => s + t.scores.recommended, 0) / scoreSource.length
    );
  }
}

export const CAR_MODELS = ENRICHED_MODELS;

export const CAR_MODEL_MAP = ENRICHED_BY_SLUG;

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
    bodyTypes: model.bodyTypes,
    bodyLabel: model.bodyLabel,
    bodySummaryLabel: model.bodySummaryLabel,
    hasFacelift: model.hasFacelift,
    phaseKey: model.phaseKey,
    phaseBadge: model.phaseBadge,
    siblingSlug: model.siblingSlug,
    faceliftYear: model.faceliftYear,
    generation: model.generation,
    yearStart: model.yearStart,
    yearEnd: model.yearEnd,
    avgYear: model.avgYear,
    ageYears: model.ageYears,
    imageUrl: model.imageUrl,
    dimensions: model.dimensions
  }))
);
