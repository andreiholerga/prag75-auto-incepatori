import { TAX_GRID_2026 } from '../data/law.js';

export const DEFAULT_FUEL_PRICES = Object.freeze({
  benzina: 7.45,
  diesel: 7.55,
  gpl: 3.65,
  electric: 1.35,
});

const FALLBACK_BRACKETS = [
  { maxCc: 1600, rates: { e03: 19.5, e4: 18.8, e5: 17.6, e6: 16.5, hybrid: 16.2 } },
  { maxCc: 2000, rates: { e03: 29.7, e4: 28.5, e5: 26.7, e6: 25.1, hybrid: 24.6 } },
  { maxCc: 2600, rates: { e03: 92.2, e4: 88.6, e5: 82.8, e6: 77.8, hybrid: 76.3 } },
  { maxCc: 3000, rates: { e03: 182.9, e4: 172.8, e5: 154.1, e6: 151.2, hybrid: 149.8 } },
  { maxCc: Infinity, rates: { e03: 319.0, e4: 297.3, e5: 294.4, e6: 290.0, hybrid: 275.5 } },
];

function resolveTaxBrackets() {
  if (!TAX_GRID_2026 || !TAX_GRID_2026.brackets) {
    return FALLBACK_BRACKETS;
  }
  const b = TAX_GRID_2026.brackets;
  if (Array.isArray(b)) {
    return b.map((row) => ({
      maxCc: row.maxCc ?? row.upToCc ?? Infinity,
      rates: row.rates ?? row,
    }));
  }
  return FALLBACK_BRACKETS;
}

function resolveEuroBucket(euroNorm, fuel) {
  const f = String(fuel || '').toLowerCase();
  if (f === 'hibrid' || f === 'phev') {
    return 'hybrid';
  }
  const norm = String(euroNorm || '').toLowerCase();
  if (norm.includes('6')) return 'e6';
  if (norm.includes('5')) return 'e5';
  if (norm.includes('4')) return 'e4';
  return 'e03';
}

/**
 * Calculează impozitul auto anual 2026/2027 conform Art. 470 alin. (2) Cod Fiscal.
 */
export function calculateImpozit2026({
  displacementCc = 0,
  euroNorm = 'Euro 6',
  fuel = 'benzina',
  localSurchargePct = 0,
  phevLowCo2DiscountPct = 0,
} = {}) {
  const surcharge = Math.max(0, Math.min(50, Number(localSurchargePct) || 0));
  const f = String(fuel || '').toLowerCase();
  const cc = Math.max(0, Number(displacementCc) || 0);

  if (f === 'electric' || cc === 0) {
    const fixed = Number(TAX_GRID_2026?.electricFixed ?? 40);
    const finalLei = Math.round(fixed * (1 + surcharge / 100));
    return {
      baseLei: fixed,
      finalLei,
      units200cc: 0,
      ratePer200cc: 0,
      euroBucket: 'electric',
      localSurchargePct: surcharge,
      note: 'Impozit fix 2026 pentru vehicule 100% electrice (40 lei/an).',
    };
  }

  const brackets = resolveTaxBrackets();
  const bracket = brackets.find((row) => cc <= row.maxCc) || brackets[brackets.length - 1];
  const euroBucket = resolveEuroBucket(euroNorm, fuel);
  const ratePer200cc = Number(bracket.rates?.[euroBucket] ?? bracket.rates?.e6 ?? 16.5);
  const units200cc = Math.ceil(cc / 200);
  let baseLei = units200cc * ratePer200cc;

  let discountApplied = 0;
  if (f === 'phev' && phevLowCo2DiscountPct > 0) {
    discountApplied = Math.max(0, Math.min(30, Number(phevLowCo2DiscountPct) || 0));
    baseLei = baseLei * (1 - discountApplied / 100);
  }

  const finalLei = Math.round(baseLei * (1 + surcharge / 100));

  return {
    baseLei: Math.round(baseLei),
    finalLei,
    units200cc,
    ratePer200cc,
    euroBucket,
    localSurchargePct: surcharge,
    discountAppliedPct: discountApplied,
    note: `${units200cc} fracțiuni × 200 cm³ × ${ratePer200cc.toFixed(1).replace('.', ',')} lei`,
  };
}

/**
 * Estimează RCA anual orientativ în România pentru șofer începător (< 30 ani, clasă B0).
 */
export function estimateRcaBeginner({ powerKw = 70, cityTier = 'mediu' } = {}) {
  const kw = Math.max(20, Number(powerKw) || 70);

  // Orientative 2026 B0 (<30 ani) bands in RON
  let minBase;
  let maxBase;
  let powerBracket;

  if (kw <= 50) {
    minBase = 1750;
    maxBase = 2350;
    powerBracket = '≤ 50 kW';
  } else if (kw <= 75) {
    minBase = 2050;
    maxBase = 2850;
    powerBracket = '51–75 kW';
  } else if (kw <= 100) {
    minBase = 2400;
    maxBase = 3350;
    powerBracket = '76–100 kW';
  } else if (kw <= 125) {
    minBase = 2850;
    maxBase = 3950;
    powerBracket = '101–125 kW';
  } else if (kw <= 150) {
    minBase = 3350;
    maxBase = 4650;
    powerBracket = '126–150 kW';
  } else {
    minBase = 4100;
    maxBase = 5800;
    powerBracket = '> 150 kW';
  }

  const tierMultipliers = {
    mic: 0.9,
    mediu: 1.0,
    bucuresti_ilfov: 1.24,
  };
  const multiplier = tierMultipliers[cityTier] ?? 1.0;

  const minLei = Math.round((minBase * multiplier) / 10) * 10;
  const maxLei = Math.round((maxBase * multiplier) / 10) * 10;
  const midLei = Math.round((minLei + maxLei) / 2);

  return {
    minLei,
    maxLei,
    midLei,
    powerBracket,
    cityTier,
    disclaimer:
      'Estimare orientativă pentru șofer sub 30 ani, clasă Bonus-Malus B0 (12 luni). Tariful real depinde de județ, CNP, asigurător și istoricul de daune.',
  };
}

/**
 * Calculează costul anual orientativ (TCO: impozit + RCA B0 + combustibil/energie) în lei.
 */
export function calculateAnnualTco({
  trim,
  kmPerYear = 10000,
  fuelPrices = DEFAULT_FUEL_PRICES,
  localSurchargePct = 0,
  cityTier = 'mediu',
  phevLowCo2DiscountPct = 0,
} = {}) {
  const safeKm = Math.max(1000, Math.min(100000, Number(kmPerYear) || 10000));
  const prices = { ...DEFAULT_FUEL_PRICES, ...(fuelPrices || {}) };

  const impozit = calculateImpozit2026({
    displacementCc: trim?.displacementCc ?? 0,
    euroNorm: trim?.euroNorm ?? 'Euro 6',
    fuel: trim?.fuel ?? 'benzina',
    localSurchargePct,
    phevLowCo2DiscountPct:
      phevLowCo2DiscountPct || (trim?.fuel === 'phev' && (trim?.co2Gkm ?? 99) <= 50 ? 30 : 0),
  });

  const rca = estimateRcaBeginner({
    powerKw: trim?.powerKw ?? 70,
    cityTier,
  });

  const fuel = String(trim?.fuel || 'benzina').toLowerCase();
  const consumption = Number(trim?.consumption) || 6.0;
  let unitPrice = prices.benzina;
  let fuelPriceLabel = 'lei/l benzină';

  if (fuel === 'diesel') {
    unitPrice = prices.diesel;
    fuelPriceLabel = 'lei/l motorină';
  } else if (fuel === 'gpl') {
    unitPrice = prices.gpl;
    fuelPriceLabel = 'lei/l GPL';
  } else if (fuel === 'electric') {
    unitPrice = prices.electric;
    fuelPriceLabel = 'lei/kWh';
  } else if (fuel === 'phev') {
    // Mixed real-world estimate combining fuel + home charging
    unitPrice = prices.benzina;
    fuelPriceLabel = 'lei/l (mixt PHEV)';
  }

  const fuelCostLei = Math.round((safeKm / 100) * consumption * unitPrice);
  const totalMinLei = impozit.finalLei + rca.minLei + fuelCostLei;
  const totalMaxLei = impozit.finalLei + rca.maxLei + fuelCostLei;
  const totalMidLei = impozit.finalLei + rca.midLei + fuelCostLei;

  return {
    impozitLei: impozit.finalLei,
    impozitDetail: impozit,
    rcaMinLei: rca.minLei,
    rcaMaxLei: rca.maxLei,
    rcaMidLei: rca.midLei,
    rcaDisclaimer: rca.disclaimer,
    fuelCostLei,
    fuelUnitPrice: unitPrice,
    fuelPriceLabel,
    kmPerYear: safeKm,
    totalMinLei,
    totalMaxLei,
    totalMidLei,
    monthlyMinLei: Math.round(totalMinLei / 12),
    monthlyMidLei: Math.round(totalMidLei / 12),
    monthlyMaxLei: Math.round(totalMaxLei / 12),
  };
}
