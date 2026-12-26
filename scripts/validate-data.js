/**
 * Prag75 — Script de validare a integrității datelor auto, fotografiilor și legislației
 * Rulează cu: node /home/antigravity/scripts/validate-data.js
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PUBLIC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
import {
  LAW_INFO,
  TAX_GRID_2026,
  LEGAL_FAQ,
  BUYER_CHECKLIST,
  TIMELINE,
  SANCTIONS,
  EXCEPTIONS,
  EDGE_CASES,
  classifyRatio
} from '../src/data/law.js';
import { BRANDS, BRAND_MAP, COUNTRIES } from '../src/data/brands.js';
import {
  BODY_TYPES,
  BODY_TYPE_MAP,
  FUEL_TYPES,
  FUEL_TYPE_MAP,
  RAW_MODELS,
  CAR_MODELS,
  CAR_MODEL_MAP,
  ALL_TRIMS
} from '../src/data/cars.js';

let errors = 0;

function check(condition, message) {
  try {
    assert.ok(condition, message);
  } catch (err) {
    errors += 1;
    console.error(`❌ EROARE: ${err.message}`);
  }
}

// 1. Validare law.js
check(LAW_INFO.maxRatio === 0.075, 'LAW_INFO.maxRatio trebuie să fie 0.075');
check(LAW_INFO.fineOnlyMaxRatio === 0.082, 'LAW_INFO.fineOnlyMaxRatio trebuie să fie 0.082');
check(LAW_INFO.fineMinLei === 1946.25 && LAW_INFO.fineMaxLei === 4325, 'Intervalul amenzii 2026 trebuie să fie 1946.25 - 4325 lei');
check(LAW_INFO.suspensionDays === 90, 'Suspendarea trebuie să fie 90 zile');
check(TAX_GRID_2026.electricFixed === 40, 'Impozitul electric 2026 trebuie să fie 40 lei');
check(Array.isArray(TAX_GRID_2026.brackets) && TAX_GRID_2026.brackets.length === 5, 'TAX_GRID_2026 trebuie să aibă 5 praguri');
check(Array.isArray(LEGAL_FAQ) && LEGAL_FAQ.length === 10, `LEGAL_FAQ trebuie să aibă 10 întrebări (are ${LEGAL_FAQ.length})`);
check(Array.isArray(BUYER_CHECKLIST) && BUYER_CHECKLIST.length === 8, `BUYER_CHECKLIST trebuie să aibă 8 pași (are ${BUYER_CHECKLIST.length})`);
check(Array.isArray(TIMELINE) && TIMELINE.length >= 6, 'TIMELINE trebuie să aibă cel puțin 6 etape');
check(Array.isArray(SANCTIONS) && SANCTIONS.length === 3, 'SANCTIONS trebuie să aibă 3 niveluri');
check(Array.isArray(EXCEPTIONS) && EXCEPTIONS.length === 2, 'EXCEPTIONS trebuie să aibă 2 excepții');
check(Array.isArray(EDGE_CASES) && EDGE_CASES.length >= 4, 'EDGE_CASES trebuie să aibă cel puțin 4 cazuri speciale');

// Testare classifyRatio pe valori de frontieră
check(classifyRatio(0.0642).status === 'legal', '0.0642 trebuie să fie legal');
check(classifyRatio(0.075).status === 'legal', '0.0750 exact trebuie să fie legal');
check(classifyRatio(0.0751).status === 'fine_only', '0.0751 trebuie să fie fine_only');
check(classifyRatio(0.082).status === 'fine_only', '0.0820 exact trebuie să fie fine_only');
check(classifyRatio(0.0821).status === 'suspended', '0.0821 trebuie să fie suspended');
check(classifyRatio(0.11).status === 'suspended', '0.1100 trebuie să fie suspended');

// 2. Validare brands.js
check(Array.isArray(BRANDS) && BRANDS.length >= 44, `BRANDS trebuie să aibă cel puțin 44 mărci active (are ${BRANDS.length})`);
check(COUNTRIES.length >= 12, `COUNTRIES trebuie să aibă cel puțin 12 țări (are ${COUNTRIES.length})`);

const brandSlugs = new Set();
for (const brand of BRANDS) {
  check(!brandSlugs.has(brand.slug), `Brand duplicat: ${brand.slug}`);
  brandSlugs.add(brand.slug);
  check(Boolean(BRAND_MAP[brand.slug]), `BRAND_MAP nu conține ${brand.slug}`);
  check(
    Boolean(brand.name && brand.country && brand.countryCode && brand.founded && brand.segment && brand.description),
    `Brand incomplet: ${brand.slug}`
  );
}

// 3. Validare cars.js
check(BODY_TYPES.length === 7, `BODY_TYPES trebuie să aibă 7 tipuri (are ${BODY_TYPES.length})`);
check(FUEL_TYPES.length === 6, `FUEL_TYPES trebuie să aibă 6 combustibili (are ${FUEL_TYPES.length})`);
check(CAR_MODELS.length === RAW_MODELS.length, 'CAR_MODELS și RAW_MODELS trebuie să aibă aceeași lungime');
check(CAR_MODELS.length >= 550, `Trebuie cel puțin 550 modele după separarea Facelift/Non-Facelift (avem ${CAR_MODELS.length})`);

const modelSlugs = new Set();
const trimIds = new Set();
const scoreKeys = ['popularity', 'reliability', 'economy', 'affordability', 'recommended'];

const statusCounts = { legal: 0, fine_only: 0, suspended: 0 };
const bodyCounts = {};
const bodyCompliantModels = {};
const fuelCounts = {};
const fuelCompliantCounts = {};
const countryCounts = {};
const brandModelCounts = {};
let modelsWithPhotos = 0;
let zeroLegalModels = 0;
let suspendedOnlyModels = 0;
let continuousP2Count = 0;
let multiBodyModels = 0;
let preFaceliftModels = 0;
let faceliftModels = 0;
let minRel = 100;
let maxRel = 0;
let minPrice = Infinity;
let maxPrice = 0;
let minYear = 9999;
let maxYear = 0;
const uniquePhotoFiles = new Set();

function canonicalPhotoFile(url) {
  const clean = String(url || '').split('?')[0];
  const m =
    clean.match(/\/thumb\/[^/]+\/[^/]+\/([^/]+)\//) ||
    clean.match(/\/commons\/[^/]+\/[^/]+\/([^/]+)$/);
  return m ? decodeURIComponent(m[1]).toLowerCase() : clean.toLowerCase();
}

for (const model of CAR_MODELS) {
  check(!modelSlugs.has(model.slug), `Slug model duplicat: ${model.slug}`);
  modelSlugs.add(model.slug);
  check(Boolean(CAR_MODEL_MAP[model.slug]), `CAR_MODEL_MAP nu conține ${model.slug}`);

  check(Boolean(BRAND_MAP[model.brandSlug]), `brandSlug invalid pe ${model.slug}: ${model.brandSlug}`);
  check(Boolean(BODY_TYPE_MAP[model.bodyType]), `bodyType invalid pe ${model.slug}: ${model.bodyType}`);
  check(Number.isInteger(model.yearStart) && Number.isInteger(model.yearEnd) && model.yearEnd >= model.yearStart, `Ani invalizi pe ${model.slug}`);
  check(Number.isInteger(model.avgYear) && model.avgYear >= model.yearStart && model.avgYear <= model.yearEnd, `avgYear invalid pe ${model.slug}`);
  check(Number.isInteger(model.ageYears) && model.ageYears >= 0, `ageYears invalid pe ${model.slug}`);

  // Anti-anomaly: zero double-brand fullName (e.g. "Renault Renault 5" or "Mazda Mazda3")
  const normBrand = String(model.brand || '').toLowerCase();
  const normFull = String(model.fullName || '').toLowerCase();
  check(
    !(normBrand && normFull.startsWith(`${normBrand} ${normBrand}`)),
    `Nume marcă dublat pe ${model.slug}: ${model.fullName}`
  );

  if (model.yearStart < minYear) minYear = model.yearStart;
  if (model.yearEnd > maxYear) maxYear = model.yearEnd;
  if (model.compliantTrimsCount === 0) zeroLegalModels += 1;
  if (model.bestStatus === 'suspended') {
    suspendedOnlyModels += 1;
    check(false, `Model fără opțiuni cel puțin la limită (≤ 0,0820 kW/kg): ${model.slug} (minRatio=${model.minRatio})`);
  }

  // Validare variante caroserie (sedan, combi, hatchback, coupe etc.)
  check(Array.isArray(model.bodyVariants) && model.bodyVariants.length >= 1, `Lipsă bodyVariants pe ${model.slug}`);
  check(
    model.bodyVariants.some((v) => v.weightDeltaKg === 0),
    `bodyVariants fără variantă de bază (weightDeltaKg=0) pe ${model.slug}`
  );
  for (const bv of model.bodyVariants) {
    check(Boolean(BODY_TYPE_MAP[bv.key]), `bodyVariant.key invalid pe ${model.slug}: ${bv.key}`);
    check(bv.lengthMm > 2500 && bv.trunkLiters >= 30, `Dimensiuni bodyVariant invalide pe ${model.slug}/${bv.label}`);
  }
  if (model.hasMultipleBodies) multiBodyModels += 1;

  // Validare separare Non-Facelift vs Facelift ca 2 modele distincte cu poze separate
  if (model.phaseKey === 'pre_facelift') preFaceliftModels += 1;
  if (model.phaseKey === 'facelift') faceliftModels += 1;
  if (model.siblingSlug) {
    const sibling = CAR_MODEL_MAP[model.siblingSlug];
    check(Boolean(sibling), `siblingSlug lipsă pe ${model.slug}: ${model.siblingSlug}`);
    if (sibling && model.imageUrl && sibling.imageUrl) {
      check(
        canonicalPhotoFile(model.imageUrl) !== canonicalPhotoFile(sibling.imageUrl),
        `Poza duplicată între Pre-FL și Facelift: ${model.slug} <-> ${sibling.slug}`
      );
    }
  }

  if (model.imageUrl) {
    const isLocalAsset =
      model.imageUrl.startsWith('/assets/cars/') &&
      /\.(jpe?g|webp|png)$/i.test(model.imageUrl) &&
      fs.existsSync(path.join(PUBLIC_DIR, model.imageUrl));
    const isWikiAsset =
      model.imageUrl.startsWith('https://') &&
      model.imageUrl.includes('wikimedia.org') &&
      !/\.svg(\?|$)/i.test(model.imageUrl);
    check(
      isLocalAsset || isWikiAsset,
      `URL foto invalid pe ${model.slug}: ${model.imageUrl}`
    );
    const fk = canonicalPhotoFile(model.imageUrl);
    check(!uniquePhotoFiles.has(fk), `Poză duplicată între două modele diferite pe ${model.slug}: ${fk}`);
    uniquePhotoFiles.add(fk);
    modelsWithPhotos += 1;
  }

  const d = model.dimensions;
  check(
    d &&
      Number.isInteger(d.lengthMm) &&
      d.lengthMm > 2500 &&
      Number.isInteger(d.widthMm) &&
      d.widthMm >= 1350 &&
      Number.isInteger(d.heightMm) &&
      d.heightMm > 1100 &&
      Number.isInteger(d.wheelbaseMm) &&
      d.wheelbaseMm > 1800 &&
      Number.isInteger(d.trunkLiters) &&
      d.trunkLiters >= 30,
    `Dimensiuni invalide pe ${model.slug}`
  );

  check(Array.isArray(model.trims) && model.trims.length >= 1, `Modelul ${model.slug} trebuie să aibă cel puțin 1 motorizare`);
  check(model.summary && model.beginnerVerdict, `Lipsă descriere pe ${model.slug}`);
  check(Array.isArray(model.pros) && model.pros.length >= 2, `Lipsă pros pe ${model.slug}`);
  check(Array.isArray(model.cons) && model.cons.length >= 2, `Lipsă cons pe ${model.slug}`);

  for (const key of scoreKeys) {
    const val = model.scores[key];
    check(Number.isInteger(val) && val >= 1 && val <= 100, `Scor model invalid ${model.slug}.${key}=${val}`);
  }

  bodyCounts[model.bodyType] = (bodyCounts[model.bodyType] || 0) + 1;
  if (model.compliantTrimsCount > 0) {
    bodyCompliantModels[model.bodyType] = (bodyCompliantModels[model.bodyType] || 0) + 1;
  }
  countryCounts[model.countryCode] = (countryCounts[model.countryCode] || 0) + 1;
  brandModelCounts[model.brandSlug] = (brandModelCounts[model.brandSlug] || 0) + 1;

  for (const trim of model.trims) {
    check(!trimIds.has(trim.id), `ID trim duplicat: ${trim.id}`);
    trimIds.add(trim.id);

    check(Boolean(FUEL_TYPE_MAP[trim.fuel]), `Fuel invalid pe ${trim.id}: ${trim.fuel}`);
    check(trim.powerKw > 0 && trim.weightKg > 500, `Putere/masă invalidă pe ${trim.id}`);
    check(trim.powerHp > 0 && trim.avgPriceEur >= 800, `CP/preț invalid pe ${trim.id}`);
    check(trim.transmissionType === 'manuala' || trim.transmissionType === 'automata', `transmissionType invalid pe ${trim.id}`);

    // Anti-anomaly: ICE kW <-> CP consistency & EV/Hybrid continuous P.2 tagging
    const expectedTalonHp = Math.round(trim.powerKw * 1.35962);
    if (['benzina', 'diesel', 'gpl'].includes(trim.fuel)) {
      check(
        Math.abs(trim.powerHp - expectedTalonHp) <= 3,
        `Anomalie kW↔CP pe ICE ${trim.id}: ${trim.powerKw} kW (${expectedTalonHp} CP) vs ${trim.powerHp} CP`
      );
      check(!trim.isContinuousP2, `ICE nu poate fi isContinuousP2 pe ${trim.id}`);
    } else if (Math.abs(trim.powerHp - expectedTalonHp) > 6) {
      check(
        trim.isContinuousP2 === true && Number(trim.peakKw) > trim.powerKw,
        `EV/Hibrid cu diferență P.2 vs vârf fără etichetă isContinuousP2 pe ${trim.id}`
      );
    }
    if (trim.isContinuousP2) continuousP2Count += 1;

    // Anti-anomaly: electric vs ICE displacement & CO2
    if (trim.fuel === 'electric') {
      check(trim.displacementCc === 0 && trim.co2Gkm === 0, `Electric trebuie să aibă 0 cm³ și 0 CO2 pe ${trim.id}`);
    } else {
      check(trim.displacementCc >= 500 && trim.co2Gkm > 0, `Termic/Hibrid cu cilindree/CO2 invalid pe ${trim.id}`);
    }

    const expectedRatio = +(trim.powerKw / trim.weightKg).toFixed(4);
    check(
      trim.powerToWeight === expectedRatio,
      `powerToWeight incorect pe ${trim.id}: ${trim.powerToWeight} !== ${expectedRatio}`
    );

    const expectedStatus = classifyRatio(expectedRatio).status;
    check(
      trim.legalStatus.status === expectedStatus,
      `legalStatus incorect pe ${trim.id}: ${trim.legalStatus.status} !== ${expectedStatus}`
    );

    for (const key of scoreKeys) {
      const val = trim.scores[key];
      check(Number.isInteger(val) && val >= 1 && val <= 100, `Scor trim invalid ${trim.id}.${key}=${val}`);
    }

    if (trim.scores.reliability < minRel) minRel = trim.scores.reliability;
    if (trim.scores.reliability > maxRel) maxRel = trim.scores.reliability;
    if (trim.avgPriceEur < minPrice) minPrice = trim.avgPriceEur;
    if (trim.avgPriceEur > maxPrice) maxPrice = trim.avgPriceEur;

    statusCounts[trim.legalStatus.status] += 1;
    fuelCounts[trim.fuel] = (fuelCounts[trim.fuel] || 0) + 1;
    if (trim.legalStatus.status === 'legal') {
      fuelCompliantCounts[trim.fuel] = (fuelCompliantCounts[trim.fuel] || 0) + 1;
    }
  }
}

// Anti-anomaly: realistic wide market spectrum assertions + 0 suspended-only + 100% unique photos
check(minRel <= 42 && maxRel >= 94, `Spectru fiabilitate prea îngust: ${minRel}–${maxRel}`);
check(minPrice <= 1500 && maxPrice >= 70000, `Spectru preț prea îngust: ${minPrice}–${maxPrice} €`);
check(minYear <= 1995, `Lipsesc modele clasice/vechi (minYear=${minYear})`);
check(suspendedOnlyModels === 0, `Există încă ${suspendedOnlyModels} modele fără nicio opțiune cel puțin la limită!`);
check(preFaceliftModels === faceliftModels && faceliftModels >= 120, `Separare Pre-FL (${preFaceliftModels}) vs Facelift (${faceliftModels}) incompletă`);

const photoCoveragePct = (modelsWithPhotos / CAR_MODELS.length) * 100;
check(
  modelsWithPhotos === CAR_MODELS.length,
  `Acoperire foto incompletă: ${modelsWithPhotos}/${CAR_MODELS.length}`
);
check(
  uniquePhotoFiles.size === CAR_MODELS.length,
  `Există poze duplicate: ${uniquePhotoFiles.size} unice din ${CAR_MODELS.length} modele!`
);

check(ALL_TRIMS.length === trimIds.size, `ALL_TRIMS (${ALL_TRIMS.length}) nu corespunde cu totalul trim-urilor (${trimIds.size})`);

// Verificare acoperire completă caroserii, combustibili, țări, mărci
for (const b of BODY_TYPES) {
  check((bodyCompliantModels[b.key] || 0) >= 1, `Caroseria ${b.key} nu are modele conforme!`);
}
for (const f of FUEL_TYPES) {
  check((fuelCompliantCounts[f.key] || 0) >= 1, `Combustibilul ${f.key} nu are motorizări conforme!`);
}
for (const c of COUNTRIES) {
  check((countryCounts[c.code] || 0) >= 1, `Țara ${c.code} nu are modele!`);
}
for (const br of BRANDS) {
  check((brandModelCounts[br.slug] || 0) >= 1, `Marca ${br.slug} nu are modele!`);
}

console.log('═══════════════════════════════════════════════════════════');
console.log('  PRAG75 v2.7 — RAPORT VALIDARE CATALOG, POZE & ANOMALII');
console.log('═══════════════════════════════════════════════════════════');
console.log(`Modele totale:      ${CAR_MODELS.length} (${CAR_MODELS.length - zeroLegalModels} cu opțiuni legale · ${zeroLegalModels} doar la limită/amendă · ${suspendedOnlyModels} suspendare-only)`);
console.log(`Facelift separat:   ${preFaceliftModels} Non-Facelift + ${faceliftModels} Facelift (modele separate cu poze distincte) · ${multiBodyModels} multi-caroserie`);
console.log(`Motorizări totale:  ${ALL_TRIMS.length} (din care ${continuousP2Count} EV/Hibrid cu P.2 continuu 30 min etichetat)`);
console.log(`Mărci / Țări:       ${BRANDS.length} mărci active din ${COUNTRIES.length} țări`);
console.log(`Spectru real:       Ani ${minYear}–${maxYear} | Preț ${minPrice}–${maxPrice} € | Fiabilitate ${minRel}–${maxRel}/100`);
console.log(`Acoperire poze:     ${modelsWithPhotos}/${CAR_MODELS.length} (${photoCoveragePct.toFixed(1)}%) · ${uniquePhotoFiles.size}/${CAR_MODELS.length} unice (0 duplicate)`);
console.log('───────────────────────────────────────────────────────────');
console.log('Distribuție legală (Legea nr. 241/2026):');
console.log(`  ✅ Legal (≤ 0,0750):              ${statusCounts.legal}`);
console.log(`  ⚠️  Amendă (0,0751 – 0,0820):     ${statusCounts.fine_only}`);
console.log(`  ⛔ Suspendare 90 zile (> 0,0820): ${statusCounts.suspended}`);
console.log('───────────────────────────────────────────────────────────');
console.log('Acoperire caroserii (modele / cu versiuni legale):');
for (const b of BODY_TYPES) {
  console.log(`  • ${b.key.padEnd(10)} ${String(bodyCounts[b.key] || 0).padStart(3)} modele (${bodyCompliantModels[b.key] || 0} conforme)`);
}
console.log('───────────────────────────────────────────────────────────');
console.log('Acoperire propulsie (motorizări / legale):');
for (const f of FUEL_TYPES) {
  console.log(`  • ${f.key.padEnd(10)} ${String(fuelCounts[f.key] || 0).padStart(3)} motorizări (${fuelCompliantCounts[f.key] || 0} legale)`);
}
console.log('───────────────────────────────────────────────────────────');
console.log('Acoperire țări (modele):');
console.log(
  '  ' + COUNTRIES.map((c) => `${c.code}:${countryCounts[c.code] || 0}`).join(' | ')
);
console.log('═══════════════════════════════════════════════════════════');

if (errors > 0) {
  console.error(`\n❌ VALIDARE EȘUATĂ cu ${errors} erori.`);
  process.exit(1);
}

console.log('\n✅ VALIDARE REUȘITĂ — 0 erori și 0 anomalii.');
