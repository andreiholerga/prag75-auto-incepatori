/**
 * Prag75 — Realistic December 2026 Romanian Market Price Calibration
 *
 * Calibrates raw catalog prices to real late-2026 Romanian market averages
 * (AutoUncle.ro / Autovit.ro / OLX.ro / official Romanian dealer offers for 2025-2026 models).
 *
 * Key verified December 2026 Romanian market anchors:
 * - VW Golf V (2004-2009): median ~2.600 €
 * - VW Golf VI (2009-2013): median ~4.250 €
 * - VW Golf VII Pre-FL (2013-2016): median ~7.500–8.500 € (2015 median 7.890 €)
 * - VW Golf VII Facelift (2017-2020): median ~10.500–13.000 €
 * - VW Golf VIII (2020-2023): median ~16.800–19.500 €
 * - VW Passat B8 Pre-FL (2015-2018): median ~9.500–12.000 € (2016 median 10.000 €)
 * - Skoda Octavia III Pre-FL (2013-2016): median ~7.200–8.500 € (2015 median 8.000 €)
 * - Skoda Octavia IV (2020-2023): median ~15.500–18.500 € (2026 new: 27.800 €)
 * - Opel Astra J (2010-2015): median ~3.500–4.800 € (2015 median 4.650 €)
 * - Opel Astra K (2016-2019): median ~6.300–7.600 € (2017 median 6.490 €, 2019 median 7.350 €)
 * - Renault Clio IV (2012-2019): 2015 median 4.990 €, 2019 median 7.300 €
 * - Audi A4 B7 (2004-2008): ~2.700–3.500 € (2007 ~2.900 €)
 * - Audi A4 B8 (2008-2011): 2010 median 5.700 €
 * - Audi A4 B9 Pre-FL (2015-2018): ~10.800–14.500 €
 * - BMW 3 Series E90 (2005-2012): Pre-LCI ~3.400–4.500 €, LCI ~4.800–6.500 €
 * - BMW 3 Series F30 (2012-2019): Pre-LCI ~7.500–10.000 €, LCI ~11.000–14.800 €
 * - Dacia Logan I (2004-2012): Pre-FL ~1.300–1.800 €, FL ~2.100–2.900 €
 * - Dacia Logan II (2012-2020): Pre-FL ~3.400–4.600 €, FL ~5.200–6.800 €
 * - Dacia Sandero III / Logan III: 2021-2022 SH ~8.500–10.200 €, 2023-2026 FL ~11.500–15.500 €
 * - Dacia Duster I (2010-2017): Pre-FL ~4.300–5.500 €, FL ~5.800–7.500 €
 * - Dacia Duster II (2018-2023): Pre-FL ~9.500–11.500 € (2018 median 10.490 €), FL ~12.500–15.500 €
 * - Dacia Duster III (2024-2026): ~18.000–23.500 €
 * - Dacia Spring: 2021-2023 SH ~7.500–9.800 €, 2024-2026 FL ~11.500–14.500 €
 * - Toyota Yaris IV (2020-2026): SH ~13.000–18.500 € (new 2026 ~22.000–23.900 €)
 * - Tesla Model 3 (2019-2023): 2020 median ~22.000–24.500 € (range 18.000–27.000 €)
 */

// Brand value-retention multiplier in Romania (1.00 = average European brand)
const BRAND_RETENTION = {
  // High resale retention in Romania
  toyota: 1.04,
  lexus: 1.04,
  honda: 1.02,
  porsche: 1.06,
  dacia: 0.96,
  volkswagen: 0.97,
  skoda: 0.97,
  suzuki: 0.98,
  mazda: 0.97,
  subaru: 0.96,
  mini: 0.95,
  volvo: 0.95,
  mercedes: 0.95,
  'mercedes-benz': 0.95,
  bmw: 0.94,
  audi: 0.94,
  hyundai: 0.94,
  kia: 0.94,
  seat: 0.93,
  cupra: 0.95,
  tesla: 0.90,
  // Faster SH depreciation in Romania
  renault: 0.89,
  ford: 0.88,
  peugeot: 0.88,
  nissan: 0.89,
  mitsubishi: 0.89,
  jeep: 0.91,
  'land-rover': 0.88,
  jaguar: 0.85,
  opel: 0.84,
  citroen: 0.85,
  ds: 0.84,
  fiat: 0.84,
  'alfa-romeo': 0.84,
  chevrolet: 0.82,
  lancia: 0.80,
  saab: 0.82,
  daewoo: 0.80,
  rover: 0.78,
  infiniti: 0.84,
  smart: 0.88,
  byd: 0.95,
  mg: 0.93,
  kgm: 0.92,
  omoda: 0.95,
  chery: 0.95,
  polestar: 0.88,
};

/**
 * Per-model anchor multiplier overrides calibrated directly against
 * December 2026 AutoUncle.ro / Autovit.ro / OLX.ro medians.
 */
const MODEL_PRICE_FACTOR_OVERRIDES = {
  // Dacia (AutoUncle / OLX / Dacia.ro Dec 2026)
  'dacia-logan-1': 0.74,
  'dacia-logan-1-facelift': 0.82,
  'dacia-logan-2': 0.82,
  'dacia-logan-2-facelift': 0.86,
  'dacia-logan-3': 0.88,
  'dacia-logan-3-facelift': 1.00,
  'dacia-sandero-1': 0.78,
  'dacia-sandero-2': 0.78,
  'dacia-sandero-2-facelift': 0.84,
  'dacia-sandero-3': 0.86,
  'dacia-sandero-3-facelift': 0.98,
  'dacia-duster-1': 0.82,
  'dacia-duster-1-facelift': 0.86,
  'dacia-duster': 0.90,
  'dacia-duster-facelift': 0.94,
  'dacia-duster-3': 0.94,
  'dacia-spring': 0.92,
  'dacia-spring-facelift': 1.06,
  'dacia-jogger': 0.95,
  // VW (AutoUncle Dec 2026: Golf V 2.6k, Golf VI 4.25k, Golf VII 7.89k, Passat B8 9.5-12k)
  'volkswagen-golf-4': 0.76,
  'volkswagen-golf-5': 0.72,
  'volkswagen-golf-6': 0.76,
  'volkswagen-golf-7': 0.84,
  'volkswagen-golf-7-facelift': 0.90,
  'volkswagen-golf-8': 0.95,
  'volkswagen-golf-8-facelift': 1.00,
  'volkswagen-passat-b6': 0.74,
  'volkswagen-passat-b7': 0.78,
  'volkswagen-passat-b8': 0.78,
  'volkswagen-passat-b8-facelift': 0.88,
  'volkswagen-polo-4': 0.72,
  'volkswagen-polo-4-facelift': 0.76,
  'volkswagen-polo-5': 0.76,
  'volkswagen-polo-5-facelift': 0.82,
  'volkswagen-polo-6': 0.88,
  'volkswagen-polo-6-facelift': 0.98,
  'volkswagen-new-beetle': 0.70,
  // Skoda (AutoUncle Dec 2026: Octavia III 2015 median 8.0k, Octavia IV 2023 ~16k)
  'skoda-octavia-1': 0.72,
  'skoda-octavia-1-facelift': 0.84,
  'skoda-octavia-2': 0.78,
  'skoda-octavia-2-facelift': 0.80,
  'skoda-octavia-3': 0.86,
  'skoda-octavia-3-facelift': 0.88,
  'skoda-octavia-4': 0.90,
  'skoda-octavia-4-facelift': 1.00,
  'skoda-superb-3': 0.82,
  'skoda-superb-3-facelift': 0.88,
  // Opel (AutoUncle Dec 2026: Astra J 2015 4.65k, Astra K 2017 6.49k, 2019 7.35k)
  'opel-astra-g': 0.74,
  'opel-astra-h': 0.72,
  'opel-astra-j': 0.74,
  'opel-astra-j-facelift': 0.76,
  'opel-astra-k': 0.72,
  'opel-astra-k-facelift': 0.74,
  'opel-corsa-d': 0.74,
  'opel-corsa-d-facelift': 0.76,
  'opel-corsa-e': 0.78,
  'opel-corsa-f': 0.92,
  'opel-corsa-f-facelift': 1.08,
  'opel-insignia-a': 0.70,
  'opel-insignia-a-facelift': 0.74,
  'opel-insignia-b': 0.76,
  'opel-insignia-b-facelift': 0.82,
  // Renault (AutoUncle Dec 2026: Clio 2015 4.99k, Clio 2019 7.3k)
  'renault-clio-3': 0.72,
  'renault-clio-3-facelift': 0.76,
  'renault-clio-4': 0.78,
  'renault-clio-4-facelift': 0.82,
  'renault-clio-5': 0.90,
  'renault-clio-5-facelift': 1.06,
  'renault-megane-3': 0.76,
  'renault-megane-3-facelift': 0.80,
  'renault-megane-4': 0.80,
  'renault-megane-4-facelift': 0.88,
  'renault-zoe': 0.96,
  // Ford
  'ford-focus-2': 0.72,
  'ford-focus-2-facelift': 0.74,
  'ford-focus-3': 0.76,
  'ford-focus-3-facelift': 0.78,
  'ford-focus-4': 0.82,
  'ford-focus-4-facelift': 0.94,
  'ford-fiesta': 0.74,
  'ford-fiesta-facelift': 0.78,
  // Audi (AutoUncle Dec 2026: A4 B7 2.9k, A4 B8 2010 5.7k, A4 B9 2016 11-13k)
  'audi-a4-b7': 0.74,
  'audi-a4-b8': 0.80,
  'audi-a4-b8-facelift': 0.80,
  'audi-a4-b9': 0.76,
  'audi-a4-b9-facelift': 0.88,
  'audi-a3-8p': 0.74,
  'audi-a3-8p-facelift': 0.78,
  'audi-a3-8v': 0.80,
  'audi-a3-8v-facelift': 0.86,
  'audi-a6-c6': 0.72,
  'audi-a6-c7': 0.78,
  'audi-a6-c7-facelift': 0.82,
  // BMW (AutoUncle Dec 2026: E90 FL 5.2k, 118d 5.5k, F30 Pre-LCI 8-10k)
  'bmw-seria-3-e46': 0.80,
  'bmw-seria-3-e46-facelift': 0.82,
  'bmw-seria-3-e90': 0.74,
  'bmw-seria-3-e90-facelift': 0.78,
  'bmw-seria-3-f30': 0.84,
  'bmw-seria-3-f30-facelift': 0.86,
  'bmw-seria-3-g20': 0.90,
  'bmw-seria-3-g20-facelift': 0.98,
  'bmw-seria-1-e87': 0.72,
  'bmw-seria-1-f20': 0.78,
  'bmw-seria-1-f20-facelift': 0.84,
  // Mercedes
  'mercedes-clasa-c-w204': 0.78,
  'mercedes-clasa-c-w204-facelift': 0.80,
  'mercedes-clasa-c-w205': 0.80,
  'mercedes-clasa-c-w205-facelift': 0.88,
  'mercedes-clasa-a-w176': 0.78,
  'mercedes-clasa-a-w176-facelift': 0.82,
  'mercedes-clasa-a-w177': 0.90,
  // Toyota / Honda / Mazda (strong resale)
  'toyota-yaris-3': 0.84,
  'toyota-yaris-3-facelift': 0.90,
  'toyota-yaris-4': 1.00,
  'toyota-corolla-12': 0.94,
  'toyota-corolla-12-facelift': 1.00,
  'toyota-rav4-5': 0.96,
  // SEAT / Fiat recent facelifts slightly undervalued previously
  'seat-ibiza-5-facelift': 1.06,
  'fiat-tipo-facelift': 1.06,
  // Tesla (2020 Model 3 AutoUncle median ~22.9k)
  'tesla-model-3': 0.88,
  'tesla-model-3-facelift': 0.98,
  'tesla-model-y': 0.90,
  'tesla-model-y-facelift': 0.98,
};

/**
 * Compute realistic December 2026 Romanian market average price (€) for a trim.
 * Already-calibrated 2026 trims (flagged `_price2026: true`) are preserved as-is.
 */
export function calibratePrice2026(rawPrice, model, trim) {
  const base = Math.max(700, Number(rawPrice) || 5000);
  if (trim?._price2026) {
    return Math.max(700, Math.round(base / 100) * 100);
  }

  const slug = model.slug;
  const brandSlug = model.brandSlug;
  const yearStart = Number(model.yearStart || 2015);
  const yearEnd = Number(model.yearEnd || 2020);
  const midYear = (yearStart + yearEnd) / 2;

  let factor;

  if (MODEL_PRICE_FACTOR_OVERRIDES[slug] !== undefined) {
    factor = MODEL_PRICE_FACTOR_OVERRIDES[slug];
  } else {
    // General 2026 Romanian market depreciation factor vs 2023-era source estimates
    const retention = BRAND_RETENTION[brandSlug] ?? 0.92;
    let ageFactor;
    if (yearEnd >= 2025 && yearStart >= 2023) {
      ageFactor = 0.98; // Current new / nearly-new 2024-2026 models
    } else if (yearEnd >= 2024 && midYear >= 2022) {
      ageFactor = 0.96;
    } else if (yearEnd >= 2021 && midYear >= 2019.5) {
      ageFactor = 0.91;
    } else if (midYear >= 2016.5) {
      ageFactor = 0.85;
    } else if (midYear >= 2012.5) {
      ageFactor = 0.81;
    } else if (midYear >= 2008.5) {
      ageFactor = 0.78;
    } else if (midYear >= 2004.5) {
      ageFactor = 0.76;
    } else {
      ageFactor = 0.74;
    }
    factor = ageFactor * (0.55 + 0.45 * retention);

    // Extra depreciation for older 2014-2021 EVs (battery aging + lower new EV prices in 2026)
    if (trim?.fuel === 'electric' && yearEnd <= 2023 && base > 11000) {
      factor *= 0.92;
    }
  }

  // Round cleanly to nearest 100 € (or 50 € for budget cars < 3.000 €)
  const rawAdjusted = base * factor;
  let rounded =
    rawAdjusted < 3000
      ? Math.round(rawAdjusted / 50) * 50
      : Math.round(rawAdjusted / 100) * 100;

  // Realistic sanity floor by age
  const floor = yearEnd <= 2002 ? 800 : yearEnd <= 2007 ? 1100 : yearEnd <= 2012 ? 1800 : 2500;
  rounded = Math.max(floor, rounded);

  return rounded;
}

/**
 * Recompute affordability score (1–100) cleanly from calibrated 2026 EUR price.
 * Keeps radial charts, sorting, and Quiz affordability consistent with real prices.
 */
export function computeAffordabilityFromPrice(priceEur) {
  const p = Math.max(800, Number(priceEur) || 10000);
  if (p <= 3000) return 98;
  if (p <= 5000) return Math.round(98 - ((p - 3000) / 2000) * 6); // 92-98
  if (p <= 9000) return Math.round(92 - ((p - 5000) / 4000) * 10); // 82-92
  if (p <= 15000) return Math.round(82 - ((p - 9000) / 6000) * 14); // 68-82
  if (p <= 25000) return Math.round(68 - ((p - 15000) / 10000) * 20); // 48-68
  if (p <= 40000) return Math.round(48 - ((p - 25000) / 15000) * 20); // 28-48
  return Math.max(12, Math.round(28 - ((p - 40000) / 40000) * 16));
}
