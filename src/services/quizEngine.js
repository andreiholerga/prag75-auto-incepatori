/**
 * Prag75 — Interactive Car Matcher Quiz Engine (Pure ESM: Node & Cloudflare Workers)
 *
 * Matches beginner drivers to the best legal cars (<= 0.075 kW/kg) from the catalog
 * based on 6 plain-Romanian lifestyle questions.
 */

import { effectiveConsumption } from './filterEngine.js';

export const QUIZ_BUDGETS = {
  under_4k: {
    id: 'under_4k',
    label: 'Sub 4.000 €',
    min: 0,
    max: 4000,
    softMax: 4800,
    catalogParams: { maxPrice: '4000' },
  },
  '4k_7500': {
    id: '4k_7500',
    label: '4.000 – 7.500 €',
    min: 3200,
    max: 7500,
    softMax: 8500,
    catalogParams: { minPrice: '3500', maxPrice: '7500' },
  },
  '7500_12k': {
    id: '7500_12k',
    label: '7.500 – 12.000 €',
    min: 6500,
    max: 12000,
    softMax: 13500,
    catalogParams: { minPrice: '7000', maxPrice: '12000' },
  },
  '12k_20k': {
    id: '12k_20k',
    label: '12.000 – 20.000 €',
    min: 10500,
    max: 20000,
    softMax: 22500,
    catalogParams: { minPrice: '11000', maxPrice: '20000' },
  },
  over_20k: {
    id: 'over_20k',
    label: 'Peste 20.000 €',
    min: 17000,
    max: 70000,
    softMax: 150000,
    catalogParams: { minPrice: '18000' },
  },
};

const LABELS = {
  usage: {
    city: 'Mai mult în oraș',
    mixed: 'Mixt (oraș + drumuri lungi)',
    highway: 'Drumuri lungi / navetă',
  },
  transmission: {
    any: 'Orice cutie',
    manual: 'Manuală',
    auto: 'Automată',
  },
  space: {
    compact: 'Compactă, ușor de parcat',
    medium: 'Medie (hatchback / sedan)',
    suv: 'SUV / poziție înaltă',
    family: 'Spațioasă / portbagaj mare',
  },
  priority: {
    reliable: 'Fiabilitate maximă',
    eco: 'Consum și costuri mici',
    dynamic: 'Cât mai dinamică (legală)',
    modern: 'An mai nou / modernă',
  },
  fuel: {
    any: 'Orice combustibil',
    petrol_gpl: 'Benzină / GPL',
    hybrid_ev: 'Hibrid / Electric',
    diesel: 'Diesel',
  },
};

function isAutomaticTrim(trim) {
  const tr = String(trim?.transmission || '').toLowerCase();
  return (
    tr.includes('autom') ||
    tr.includes('cvt') ||
    tr.includes('dsg') ||
    tr.includes('dct') ||
    tr.includes('edc') ||
    tr.includes('s-tronic') ||
    tr.includes('tiptronic') ||
    tr.includes('multitronic')
  );
}

function hasBreakVariant(model) {
  if (model.bodyType === 'break' || model.bodyType === 'monovolum') return true;
  return (model.bodyVariants || []).some((v) =>
    /break|combi|avant|touring|variant|sw|sportstourer|estate/i.test(v.label || '')
  );
}

function normalizeAnswers(raw = {}) {
  const budget = QUIZ_BUDGETS[raw.budget] ? raw.budget : '4k_7500';
  const usage = LABELS.usage[raw.usage] ? raw.usage : 'mixed';
  const transmission = LABELS.transmission[raw.transmission] ? raw.transmission : 'any';
  const space = LABELS.space[raw.space] ? raw.space : 'compact';
  const priority = LABELS.priority[raw.priority] ? raw.priority : 'reliable';
  const fuel = LABELS.fuel[raw.fuel] ? raw.fuel : 'any';
  return { budget, usage, transmission, space, priority, fuel };
}

function buildCatalogUrl(ans) {
  const params = new URLSearchParams();
  params.set('legal', 'legal');

  const b = QUIZ_BUDGETS[ans.budget];
  if (b?.catalogParams) {
    for (const [k, v] of Object.entries(b.catalogParams)) {
      params.set(k, v);
    }
  }

  if (ans.transmission === 'auto') params.set('transmission', 'automata');
  else if (ans.transmission === 'manual') params.set('transmission', 'manuala');

  if (ans.space === 'compact') params.set('maxLength', '4200');
  else if (ans.space === 'suv') params.set('body', 'suv');
  else if (ans.space === 'family') params.set('body', 'break,sedan,monovolum');

  if (ans.fuel === 'petrol_gpl') params.set('fuel', 'benzina,gpl');
  else if (ans.fuel === 'hybrid_ev') params.set('fuel', 'hibrid,phev,electric');
  else if (ans.fuel === 'diesel') params.set('fuel', 'diesel');

  if (ans.priority === 'reliable') params.set('sort', 'reliable');
  else if (ans.priority === 'eco') params.set('sort', 'consumption');
  else if (ans.priority === 'dynamic') params.set('sort', 'ratio_desc');
  else if (ans.priority === 'modern') params.set('sort', 'year_desc');
  else params.set('sort', 'recommended');

  return `/masini?${params.toString()}`;
}

function scoreTrimForQuiz(model, trim, ans) {
  const budgetCfg = QUIZ_BUDGETS[ans.budget];
  const price = Number(trim.avgPriceEur || model.minCompliantPriceEur || model.minPriceEur || 0);
  const lengthMm = Number(model.dimensions?.lengthMm || 4200);
  const trunkL = Number(model.dimensions?.trunkLiters || 340);
  const cons = effectiveConsumption(trim);
  const rel = Number(trim.scores?.reliability ?? model.scores?.reliability ?? 75);
  const pop = Number(trim.scores?.popularity ?? model.scores?.popularity ?? 70);
  const rec = Number(trim.scores?.recommended ?? model.scores?.recommended ?? 75);
  const ratio = Number(trim.powerToWeight ?? 0.06);
  const yearEnd = Number(model.yearEnd || 2015);
  const yearStart = Number(model.yearStart || 2010);
  const midYear = (yearStart + yearEnd) / 2;
  const fuel = String(trim.fuel || 'benzina').toLowerCase();
  const isAuto = isAutomaticTrim(trim);

  let score = 0;
  const reasons = [];

  // 1. Budget fit (max 28 pts)
  let budgetOk = false;
  if (price >= budgetCfg.min && price <= budgetCfg.max) {
    // Sweet spot inside budget
    const idealPrice =
      ans.budget === 'under_4k'
        ? 3000
        : ans.budget === 'over_20k'
          ? 28000
          : budgetCfg.min + (budgetCfg.max - budgetCfg.min) * 0.65;
    const dist = Math.abs(price - idealPrice) / Math.max(1500, budgetCfg.max - budgetCfg.min);
    score += 28 - Math.min(5, dist * 5);
    budgetOk = true;
    reasons.push({
      priority: 10,
      text: `În bugetul tău (~${price.toLocaleString('ro-RO')} €)`,
    });
  } else if (price < budgetCfg.min) {
    // Cheaper than bracket: still affordable, mild penalty so we don't recommend 1500€ cars for 15k€ budgets
    const gap = (budgetCfg.min - price) / Math.max(2000, budgetCfg.min);
    score += Math.max(6, 20 - gap * 22);
  } else if (price <= budgetCfg.softMax) {
    const over = (price - budgetCfg.max) / Math.max(1000, budgetCfg.softMax - budgetCfg.max);
    score += Math.max(4, 16 - over * 14);
  } else {
    const over = (price - budgetCfg.max) / Math.max(3000, budgetCfg.max);
    score -= Math.min(28, over * 26);
  }

  // 2. Space / Body type fit (max 20 pts)
  if (ans.space === 'compact') {
    if (lengthMm <= 4080 && (model.bodyType === 'city' || model.bodyType === 'hatchback')) {
      score += 20;
      reasons.push({ priority: 8, text: `Ușor de parcat (${(lengthMm / 1000).toFixed(2).replace('.', ',')} m)` });
    } else if (lengthMm <= 4250) {
      score += 13;
    } else if (lengthMm <= 4400) {
      score += 4;
    } else {
      score -= 10;
    }
  } else if (ans.space === 'medium') {
    if (
      (model.bodyType === 'hatchback' || model.bodyType === 'sedan') &&
      lengthMm >= 4000 &&
      lengthMm <= 4650
    ) {
      score += 20;
      reasons.push({ priority: 7, text: `Dimensiune echilibrată (${trunkL} l portbagaj)` });
    } else if (model.bodyType === 'break' || model.bodyType === 'suv') {
      score += 11;
    } else {
      score += 5;
    }
  } else if (ans.space === 'suv') {
    if (model.bodyType === 'suv') {
      score += 22;
      reasons.push({ priority: 9, text: 'Poziție înaltă de condus (SUV/Crossover)' });
    } else if (model.bodyType === 'monovolum') {
      score += 6;
    } else {
      score -= 14;
    }
  } else if (ans.space === 'family') {
    if (hasBreakVariant(model) || trunkL >= 470) {
      score += 21;
      reasons.push({
        priority: 8,
        text: hasBreakVariant(model) && model.bodyType !== 'break'
          ? `Disponibilă și Break/Combi (${trunkL} l+)`
          : `Portbagaj mare (${trunkL} l)`,
      });
    } else if (trunkL >= 400 || model.bodyType === 'suv') {
      score += 12;
    } else {
      score -= 10;
    }
  }

  // 3. Transmission fit (max 15 pts)
  if (ans.transmission === 'auto') {
    if (isAuto) {
      score += 16;
      reasons.push({ priority: 9, text: `Cutie automată (${trim.transmission})` });
    } else {
      score -= 18;
    }
  } else if (ans.transmission === 'manual') {
    if (!isAuto) {
      score += 14;
    } else {
      score -= 10;
    }
  } else {
    score += 10;
  }

  // 4. Fuel preference fit (max 14 pts)
  if (ans.fuel === 'petrol_gpl') {
    if (fuel === 'benzina' || fuel === 'gpl') {
      score += 14;
      if (fuel === 'gpl') reasons.push({ priority: 7, text: 'GPL din fabrică — cost minim la pompă' });
    } else if (fuel === 'hibrid') {
      score += 6;
    } else {
      score -= 14;
    }
  } else if (ans.fuel === 'hybrid_ev') {
    if (fuel === 'hibrid' || fuel === 'phev' || fuel === 'electric') {
      score += 16;
      reasons.push({
        priority: 9,
        text: fuel === 'electric' ? '100% electrică — impozit 40 lei/an' : 'Sistem hibrid eficient',
      });
    } else {
      score -= 18;
    }
  } else if (ans.fuel === 'diesel') {
    if (fuel === 'diesel') {
      score += 15;
      reasons.push({ priority: 7, text: `Diesel economic (${trim.consumption.toFixed(1).replace('.', ',')} l/100km)` });
    } else {
      score -= 16;
    }
  } else {
    score += 9;
  }

  // 5. Usage fit (max 13 pts)
  if (ans.usage === 'city') {
    if (fuel === 'electric' || fuel === 'hibrid' || fuel === 'gpl' || fuel === 'benzina') {
      score += 8;
    } else if (fuel === 'diesel') {
      score -= 6; // DPF less ideal for pure short city hops
    }
    if (lengthMm <= 4150) score += 5;
    else if (lengthMm > 4550) score -= 5;
  } else if (ans.usage === 'highway') {
    if (fuel === 'diesel' || fuel === 'hibrid' || trim.powerHp >= 90) {
      score += 8;
    }
    if (lengthMm >= 4200 && Number(trim.weightKg || 1200) >= 1180) {
      score += 5;
      reasons.push({ priority: 5, text: 'Stabilă la drum lung și autostradă' });
    } else if (lengthMm < 3850) {
      score -= 6;
    }
  } else {
    // Mixed usage
    score += 9;
    if (lengthMm >= 3950 && lengthMm <= 4550) score += 4;
  }

  // 6. Main Priority fit (max 18 pts)
  if (ans.priority === 'reliable') {
    score += (rel / 100) * 14 + (pop / 100) * 4;
    if (rel >= 85) {
      reasons.push({ priority: 10, text: `Foarte fiabilă (${rel}/100)` });
    }
  } else if (ans.priority === 'eco') {
    const ecoPts = Math.max(0, Math.min(18, (8.5 - cons) * 3.4));
    score += ecoPts;
    if (cons <= 5.2) {
      reasons.push({
        priority: 10,
        text: `Consum foarte mic (${trim.consumption.toFixed(1).replace('.', ',')} ${trim.consumptionUnit})`,
      });
    }
  } else if (ans.priority === 'dynamic') {
    // Reward legal trims closest to 0.075 kW/kg and higher HP
    const ratioCloseness = Math.max(0, 1 - Math.abs(0.0735 - ratio) / 0.032);
    const hpBonus = Math.min(1, Number(trim.powerHp || 70) / 130);
    score += ratioCloseness * 12 + hpBonus * 6;
    if (ratio >= 0.064) {
      reasons.push({
        priority: 10,
        text: `Dinamică și legală (${trim.powerHp} CP · ${ratio.toFixed(4).replace('.', ',')} kW/kg)`,
      });
    }
  } else if (ans.priority === 'modern') {
    const yearScore = Math.max(0, Math.min(1, (yearEnd - 2012) / 14)) * 12 +
      Math.max(0, Math.min(1, (midYear - 2012) / 13)) * 6;
    score += yearScore;
    if (yearEnd >= 2020) {
      reasons.push({ priority: 9, text: `Generație modernă (${model.yearStart}–${model.yearEnd})` });
    }
  }

  // Small universal quality tie-breaker (max 6 pts)
  score += (rec / 100) * 3.5 + (pop / 100) * 2.5;

  // Fallback reason if fewer than 2 reasons collected
  if (reasons.length < 2 && rel >= 82) {
    reasons.push({ priority: 4, text: `Fiabilitate solidă (${rel}/100)` });
  }
  if (reasons.length < 2 && cons <= 5.8) {
    reasons.push({
      priority: 3,
      text: `Consum redus (${trim.consumption.toFixed(1).replace('.', ',')} ${trim.consumptionUnit})`,
    });
  }
  if (reasons.length < 2) {
    reasons.push({
      priority: 2,
      text: `Raport legal sigur (${ratio.toFixed(4).replace('.', ',')} kW/kg)`,
    });
  }

  // Sort & dedupe top 3 concise reasons
  const uniqueReasons = [];
  const seen = new Set();
  for (const r of reasons.sort((a, b) => b.priority - a.priority)) {
    if (!seen.has(r.text)) {
      seen.add(r.text);
      uniqueReasons.push(r.text);
    }
    if (uniqueReasons.length >= 3) break;
  }

  return {
    rawScore: score,
    budgetOk,
    reasons: uniqueReasons,
  };
}

function getFamilyKey(model) {
  if (model.baseModelSlug) return model.baseModelSlug;
  return String(model.slug || '')
    .replace(/-(pre-facelift|facelift)$/, '');
}

/**
 * Evaluate quiz answers across all catalog models and return top personalized matches.
 */
export function evaluateQuiz(models, rawAnswers = {}, limit = 6) {
  const answers = normalizeAnswers(rawAnswers);
  const candidates = [];

  for (const model of models || []) {
    const legalTrims = (model.trims || []).filter((t) => t.legalStatus?.status === 'legal');
    if (legalTrims.length === 0) continue;

    let bestTrim = null;
    let bestEval = null;

    for (const trim of legalTrims) {
      const ev = scoreTrimForQuiz(model, trim, answers);
      if (!bestEval || ev.rawScore > bestEval.rawScore) {
        bestEval = ev;
        bestTrim = trim;
      }
    }

    if (bestTrim && bestEval) {
      candidates.push({
        model,
        bestTrim,
        rawScore: bestEval.rawScore,
        budgetOk: bestEval.budgetOk,
        reasons: bestEval.reasons,
      });
    }
  }

  candidates.sort((a, b) => b.rawScore - a.rawScore);

  // Deduplicate by model family & cap max 2 per brand for balanced recommendations
  const picked = [];
  const usedFamilies = new Set();
  const brandCounts = new Map();

  for (const c of candidates) {
    if (picked.length >= limit) break;
    const fam = getFamilyKey(c.model);
    if (usedFamilies.has(fam)) continue;
    const bCount = brandCounts.get(c.model.brandSlug) || 0;
    if (bCount >= 2) continue;

    usedFamilies.add(fam);
    brandCounts.set(c.model.brandSlug, bCount + 1);
    picked.push(c);
  }

  // Normalize match percentage nicely into 74% – 98% relative to theoretical max (~114)
  const topRaw = picked[0]?.rawScore || 95;
  const results = picked.map((c, idx) => {
    const absPct = Math.round(Math.max(68, Math.min(98, (c.rawScore / 112) * 100)));
    const relPct = Math.round(Math.max(72, Math.min(98, 96 - (topRaw - c.rawScore) * 0.9 - idx * 0.5)));
    const matchPct = Math.max(70, Math.min(98, Math.round(absPct * 0.55 + relPct * 0.45)));

    return {
      rank: idx + 1,
      matchPct,
      reasons: c.reasons,
      bestTrim: {
        id: c.bestTrim.id,
        name: c.bestTrim.name,
        fuelLabel: c.bestTrim.fuelLabel,
        transmission: c.bestTrim.transmission,
        powerHp: c.bestTrim.powerHp,
        powerKw: c.bestTrim.powerKw,
        powerToWeight: c.bestTrim.powerToWeight,
        consumption: c.bestTrim.consumption,
        consumptionUnit: c.bestTrim.consumptionUnit || 'l/100km',
        avgPriceEur: c.bestTrim.avgPriceEur,
        legalStatus: c.bestTrim.legalStatus,
      },
      model: {
        slug: c.model.slug,
        brand: c.model.brand,
        name: c.model.name,
        fullName: c.model.fullName,
        yearStart: c.model.yearStart,
        yearEnd: c.model.yearEnd,
        bodyLabel: c.model.bodySummaryLabel || c.model.bodyLabel,
        phaseBadge: c.model.phaseBadge || null,
        phaseKey: c.model.phaseKey || null,
        imageUrl: c.model.imageUrl,
        totalTrimsCount: c.model.totalTrimsCount,
        compliantTrimsCount: c.model.compliantTrimsCount,
        scores: c.model.scores,
      },
    };
  });

  const exactBudgetCount = picked.filter((c) => c.budgetOk).length;

  return {
    answers,
    profileSummary: [
      { key: 'budget', label: QUIZ_BUDGETS[answers.budget].label },
      { key: 'usage', label: LABELS.usage[answers.usage] },
      { key: 'transmission', label: LABELS.transmission[answers.transmission] },
      { key: 'space', label: LABELS.space[answers.space] },
      { key: 'priority', label: LABELS.priority[answers.priority] },
      { key: 'fuel', label: LABELS.fuel[answers.fuel] },
    ],
    budgetStretched: exactBudgetCount < 3,
    totalEvaluated: candidates.length,
    catalogUrl: buildCatalogUrl(answers),
    results,
  };
}
