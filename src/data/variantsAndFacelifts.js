/**
 * Prag75 v2.6 — Variante de Caroserie & Diferențiere Non-Facelift vs Facelift (LCI / Phase II)
 * Date verificate prin cross-check multi-sursă (auto-data.net, ultimatespecs.com, Wikipedia, ADAC).
 *
 * Convenție:
 * - bodyVariants: prima variantă cu weightDeltaKg === 0 corespunde caroseriei de bază din catalog.
 *   Celelalte variante aplică delta real de greutate (CIV), lungime, portbagaj, preț și consum,
 *   recalculând live raportul kW/kg și verdictul legal pe fiecare motorizare.
 * - facelifts: anul real al facelift-ului + diferențe cheie (exterior, motoare, norme Euro, fiabilitate).
 * - extraPhaseTrims: motorizări suplimentare verificate (Pre-FL / Facelift) pentru modelele populare
 *   care aveau anterior motorizări doar dintr-o singură fază.
 */

export const MODEL_BODY_VARIANTS = {
  // ── DACIA ────────────────────────────────────────────────────────────────
  'dacia-1310': [
    { key: 'sedan', label: 'Berlină (Sedan)', weightDeltaKg: 0, lengthMm: 4385, trunkLiters: 420, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Break (1310 Break)', weightDeltaKg: 45, lengthMm: 4410, trunkLiters: 520, priceDeltaEur: 150, consumptionDelta: 0.2 },
  ],
  'dacia-logan-1': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4288, trunkLiters: 510, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'MCV (Break · 5/7 locuri)', weightDeltaKg: 95, lengthMm: 4473, trunkLiters: 700, priceDeltaEur: 400, consumptionDelta: 0.3 },
  ],
  'dacia-logan-2': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4346, trunkLiters: 510, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'MCV (Break)', weightDeltaKg: 55, lengthMm: 4494, trunkLiters: 573, priceDeltaEur: 550, consumptionDelta: 0.1 },
    { key: 'suv', label: 'MCV Stepway (Crossover)', weightDeltaKg: 70, lengthMm: 4528, trunkLiters: 573, priceDeltaEur: 950, consumptionDelta: 0.2 },
  ],
  'dacia-sandero-1': [
    { key: 'hatchback', label: 'Hatchback', weightDeltaKg: 0, lengthMm: 4020, trunkLiters: 320, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'suv', label: 'Stepway (Gardă înaltă)', weightDeltaKg: 35, lengthMm: 4024, trunkLiters: 320, priceDeltaEur: 450, consumptionDelta: 0.2 },
  ],
  'dacia-sandero-2': [
    { key: 'hatchback', label: 'Hatchback', weightDeltaKg: 0, lengthMm: 4058, trunkLiters: 320, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'suv', label: 'Stepway (Crossover)', weightDeltaKg: 40, lengthMm: 4089, trunkLiters: 320, priceDeltaEur: 750, consumptionDelta: 0.2 },
  ],
  'dacia-sandero-3': [
    { key: 'hatchback', label: 'Streetway (Hatchback)', weightDeltaKg: 0, lengthMm: 4088, trunkLiters: 328, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'suv', label: 'Stepway (Crossover)', weightDeltaKg: 48, lengthMm: 4099, trunkLiters: 328, priceDeltaEur: 1400, consumptionDelta: 0.3 },
  ],

  // ── ŠKODA ────────────────────────────────────────────────────────────────
  'skoda-octavia-1': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4507, trunkLiters: 528, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 45, lengthMm: 4513, trunkLiters: 548, priceDeltaEur: 300, consumptionDelta: 0.1 },
  ],
  'skoda-octavia-2': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4569, trunkLiters: 560, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 40, lengthMm: 4569, trunkLiters: 580, priceDeltaEur: 450, consumptionDelta: 0.1 },
  ],
  'skoda-octavia-3': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4670, trunkLiters: 590, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 45, lengthMm: 4667, trunkLiters: 610, priceDeltaEur: 650, consumptionDelta: 0.1 },
    { key: 'suv', label: 'Combi Scout (4x4)', weightDeltaKg: 115, lengthMm: 4687, trunkLiters: 610, priceDeltaEur: 1900, consumptionDelta: 0.4 },
  ],
  'skoda-octavia-4': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4689, trunkLiters: 600, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 35, lengthMm: 4689, trunkLiters: 640, priceDeltaEur: 950, consumptionDelta: 0.1 },
  ],
  'skoda-octavia-rs': [
    { key: 'sedan', label: 'RS Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4689, trunkLiters: 590, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'RS Combi (Break)', weightDeltaKg: 40, lengthMm: 4689, trunkLiters: 610, priceDeltaEur: 900, consumptionDelta: 0.1 },
  ],
  'skoda-fabia-1': [
    { key: 'hatchback', label: 'Hatchback', weightDeltaKg: 0, lengthMm: 3960, trunkLiters: 260, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 45, lengthMm: 4222, trunkLiters: 426, priceDeltaEur: 250, consumptionDelta: 0.1 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 35, lengthMm: 4222, trunkLiters: 438, priceDeltaEur: 150, consumptionDelta: 0.1 },
  ],
  'skoda-fabia-2': [
    { key: 'hatchback', label: 'Hatchback', weightDeltaKg: 0, lengthMm: 4000, trunkLiters: 315, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 40, lengthMm: 4247, trunkLiters: 505, priceDeltaEur: 400, consumptionDelta: 0.1 },
  ],
  'skoda-fabia': [
    { key: 'hatchback', label: 'Hatchback', weightDeltaKg: 0, lengthMm: 3992, trunkLiters: 330, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 40, lengthMm: 4262, trunkLiters: 530, priceDeltaEur: 550, consumptionDelta: 0.1 },
  ],
  'skoda-superb-2': [
    { key: 'sedan', label: 'TwinDoor Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4838, trunkLiters: 595, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 45, lengthMm: 4838, trunkLiters: 633, priceDeltaEur: 600, consumptionDelta: 0.1 },
  ],
  'skoda-superb-3': [
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 0, lengthMm: 4856, trunkLiters: 660, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: -35, lengthMm: 4861, trunkLiters: 625, priceDeltaEur: -700, consumptionDelta: -0.1 },
  ],
  'skoda-superb-4': [
    { key: 'break', label: 'Combi (Break)', weightDeltaKg: 0, lengthMm: 4902, trunkLiters: 690, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: -30, lengthMm: 4912, trunkLiters: 645, priceDeltaEur: -1100, consumptionDelta: -0.1 },
  ],
  'skoda-rapid': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4483, trunkLiters: 550, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Spaceback (Hatchback)', weightDeltaKg: -15, lengthMm: 4304, trunkLiters: 415, priceDeltaEur: -250, consumptionDelta: 0 },
  ],

  // ── VOLKSWAGEN ───────────────────────────────────────────────────────────
  'volkswagen-golf-3': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4020, trunkLiters: 330, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 65, lengthMm: 4340, trunkLiters: 466, priceDeltaEur: 200, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Cabrio', weightDeltaKg: 110, lengthMm: 4074, trunkLiters: 270, priceDeltaEur: 700, consumptionDelta: 0.3 },
  ],
  'volkswagen-golf-4': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4149, trunkLiters: 330, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 65, lengthMm: 4397, trunkLiters: 460, priceDeltaEur: 250, consumptionDelta: 0.2 },
  ],
  'volkswagen-golf-5': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4204, trunkLiters: 350, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 75, lengthMm: 4556, trunkLiters: 505, priceDeltaEur: 350, consumptionDelta: 0.2 },
    { key: 'mpv', label: 'Golf Plus (MPV)', weightDeltaKg: 85, lengthMm: 4206, trunkLiters: 395, priceDeltaEur: 300, consumptionDelta: 0.2 },
  ],
  'volkswagen-golf-6': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4199, trunkLiters: 350, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 70, lengthMm: 4534, trunkLiters: 505, priceDeltaEur: 450, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Cabriolet', weightDeltaKg: 135, lengthMm: 4246, trunkLiters: 250, priceDeltaEur: 1400, consumptionDelta: 0.3 },
  ],
  'volkswagen-golf-7': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4258, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 65, lengthMm: 4567, trunkLiters: 605, priceDeltaEur: 650, consumptionDelta: 0.1 },
    { key: 'mpv', label: 'Sportsvan (MPV)', weightDeltaKg: 75, lengthMm: 4351, trunkLiters: 500, priceDeltaEur: 550, consumptionDelta: 0.2 },
  ],
  'volkswagen-golf-8': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4284, trunkLiters: 381, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 60, lengthMm: 4633, trunkLiters: 611, priceDeltaEur: 1100, consumptionDelta: 0.1 },
  ],
  'vw-golf-r': [
    { key: 'hatchback', label: 'Hatchback (GTI / R)', weightDeltaKg: 0, lengthMm: 4284, trunkLiters: 374, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'R Variant (Break)', weightDeltaKg: 65, lengthMm: 4633, trunkLiters: 611, priceDeltaEur: 1800, consumptionDelta: 0.2 },
  ],
  'volkswagen-bora': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4376, trunkLiters: 455, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 55, lengthMm: 4409, trunkLiters: 460, priceDeltaEur: 250, consumptionDelta: 0.1 },
  ],
  'volkswagen-passat-b5': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4703, trunkLiters: 475, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 50, lengthMm: 4682, trunkLiters: 495, priceDeltaEur: 250, consumptionDelta: 0.1 },
  ],
  'volkswagen-passat-b6': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4765, trunkLiters: 565, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 45, lengthMm: 4774, trunkLiters: 603, priceDeltaEur: 400, consumptionDelta: 0.1 },
  ],
  'volkswagen-passat-b7': [
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 0, lengthMm: 4771, trunkLiters: 603, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: -40, lengthMm: 4769, trunkLiters: 565, priceDeltaEur: -450, consumptionDelta: -0.1 },
    { key: 'suv', label: 'Alltrack (4Motion)', weightDeltaKg: 75, lengthMm: 4771, trunkLiters: 588, priceDeltaEur: 1200, consumptionDelta: 0.4 },
  ],
  'volkswagen-passat-b8': [
    { key: 'break', label: 'Variant (Break)', weightDeltaKg: 0, lengthMm: 4773, trunkLiters: 650, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: -40, lengthMm: 4775, trunkLiters: 586, priceDeltaEur: -750, consumptionDelta: -0.1 },
    { key: 'suv', label: 'Alltrack (4Motion)', weightDeltaKg: 85, lengthMm: 4780, trunkLiters: 639, priceDeltaEur: 2200, consumptionDelta: 0.4 },
  ],
  'volkswagen-arteon': [
    { key: 'sedan', label: 'Fastback (5 uși)', weightDeltaKg: 0, lengthMm: 4862, trunkLiters: 563, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Shooting Brake (Combi)', weightDeltaKg: 25, lengthMm: 4866, trunkLiters: 565, priceDeltaEur: 1400, consumptionDelta: 0.1 },
  ],
  'volkswagen-tiguan-2': [
    { key: 'suv', label: 'SUV Standard (5 locuri)', weightDeltaKg: 0, lengthMm: 4509, trunkLiters: 615, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'mpv', label: 'Allspace (Lung · 5/7 locuri)', weightDeltaKg: 90, lengthMm: 4728, trunkLiters: 760, priceDeltaEur: 2200, consumptionDelta: 0.3 },
  ],
  'volkswagen-t-roc': [
    { key: 'suv', label: 'SUV (5 uși)', weightDeltaKg: 0, lengthMm: 4236, trunkLiters: 445, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'coupe', label: 'Cabriolet (2 uși)', weightDeltaKg: 155, lengthMm: 4268, trunkLiters: 284, priceDeltaEur: 2800, consumptionDelta: 0.4 },
  ],

  // ── BMW ──────────────────────────────────────────────────────────────────
  'bmw-seria-1-e87': [
    { key: 'hatchback', label: 'Hatchback 5/3 uși (E87/E81)', weightDeltaKg: 0, lengthMm: 4239, trunkLiters: 330, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'coupe', label: 'Coupé / Cabrio (E82/E88)', weightDeltaKg: 55, lengthMm: 4360, trunkLiters: 370, priceDeltaEur: 1200, consumptionDelta: 0.2 },
  ],
  'bmw-seria-2-f22': [
    { key: 'coupe', label: 'Coupé (F22)', weightDeltaKg: 0, lengthMm: 4432, trunkLiters: 390, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Cabrio (F23)', weightDeltaKg: 145, lengthMm: 4432, trunkLiters: 335, priceDeltaEur: 2100, consumptionDelta: 0.3 },
  ],
  'bmw-seria-2-f45': [
    { key: 'mpv', label: 'Active Tourer (F45 · 5 locuri)', weightDeltaKg: 0, lengthMm: 4342, trunkLiters: 468, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Gran Tourer (F46 · 7 locuri)', weightDeltaKg: 95, lengthMm: 4556, trunkLiters: 645, priceDeltaEur: 1300, consumptionDelta: 0.2 },
  ],
  'bmw-seria-3-e36': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4433, trunkLiters: 435, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring (Break)', weightDeltaKg: 65, lengthMm: 4433, trunkLiters: 370, priceDeltaEur: 300, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coupé / Cabrio', weightDeltaKg: 25, lengthMm: 4433, trunkLiters: 405, priceDeltaEur: 1100, consumptionDelta: 0.1 },
    { key: 'hatchback', label: 'Compact (3 uși)', weightDeltaKg: -75, lengthMm: 4210, trunkLiters: 300, priceDeltaEur: -400, consumptionDelta: -0.2 },
  ],
  'bmw-seria-3-e46': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4471, trunkLiters: 440, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring (Break)', weightDeltaKg: 75, lengthMm: 4478, trunkLiters: 435, priceDeltaEur: 300, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coupé / Cabrio', weightDeltaKg: 20, lengthMm: 4488, trunkLiters: 410, priceDeltaEur: 1200, consumptionDelta: 0.1 },
    { key: 'hatchback', label: 'Compact (3 uși)', weightDeltaKg: -55, lengthMm: 4262, trunkLiters: 310, priceDeltaEur: -500, consumptionDelta: -0.2 },
  ],
  'bmw-seria-3-e90': [
    { key: 'sedan', label: 'Sedan (E90)', weightDeltaKg: 0, lengthMm: 4531, trunkLiters: 460, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring / Break (E91)', weightDeltaKg: 75, lengthMm: 4527, trunkLiters: 460, priceDeltaEur: 450, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coupé / Cabrio (E92/E93)', weightDeltaKg: 15, lengthMm: 4612, trunkLiters: 440, priceDeltaEur: 1400, consumptionDelta: 0.1 },
  ],
  'bmw-seria-3-f30': [
    { key: 'sedan', label: 'Sedan (F30)', weightDeltaKg: 0, lengthMm: 4633, trunkLiters: 480, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring / Break (F31)', weightDeltaKg: 75, lengthMm: 4633, trunkLiters: 495, priceDeltaEur: 800, consumptionDelta: 0.2 },
    { key: 'hatchback', label: 'Gran Turismo / GT (F34)', weightDeltaKg: 110, lengthMm: 4824, trunkLiters: 520, priceDeltaEur: 1100, consumptionDelta: 0.3 },
  ],
  'bmw-seria-3-g20': [
    { key: 'sedan', label: 'Sedan (G20)', weightDeltaKg: 0, lengthMm: 4709, trunkLiters: 480, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring / Break (G21)', weightDeltaKg: 70, lengthMm: 4709, trunkLiters: 500, priceDeltaEur: 1400, consumptionDelta: 0.2 },
  ],
  'bmw-m3-g80': [
    { key: 'sedan', label: 'M3 Sedan (G80)', weightDeltaKg: 0, lengthMm: 4794, trunkLiters: 480, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'M3 Touring / Break (G81)', weightDeltaKg: 85, lengthMm: 4794, trunkLiters: 500, priceDeltaEur: 5500, consumptionDelta: 0.3 },
  ],
  'bmw-seria-4-f32': [
    { key: 'coupe', label: 'Coupé (F32)', weightDeltaKg: 0, lengthMm: 4638, trunkLiters: 445, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Gran Coupé 5 uși (F36)', weightDeltaKg: 65, lengthMm: 4638, trunkLiters: 480, priceDeltaEur: 900, consumptionDelta: 0.1 },
  ],
  'bmw-seria-5-e39': [
    { key: 'sedan', label: 'Sedan (E39)', weightDeltaKg: 0, lengthMm: 4775, trunkLiters: 460, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring (Break)', weightDeltaKg: 95, lengthMm: 4805, trunkLiters: 410, priceDeltaEur: 350, consumptionDelta: 0.3 },
  ],
  'bmw-seria-5-e60': [
    { key: 'sedan', label: 'Sedan (E60)', weightDeltaKg: 0, lengthMm: 4841, trunkLiters: 520, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring / Break (E61)', weightDeltaKg: 95, lengthMm: 4843, trunkLiters: 500, priceDeltaEur: 450, consumptionDelta: 0.3 },
  ],
  'bmw-seria-5-f10': [
    { key: 'sedan', label: 'Sedan (F10)', weightDeltaKg: 0, lengthMm: 4907, trunkLiters: 520, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring / Break (F11)', weightDeltaKg: 100, lengthMm: 4907, trunkLiters: 560, priceDeltaEur: 900, consumptionDelta: 0.3 },
  ],
  'bmw-seria-5-g30': [
    { key: 'sedan', label: 'Sedan (G30)', weightDeltaKg: 0, lengthMm: 4963, trunkLiters: 530, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring / Break (G31)', weightDeltaKg: 95, lengthMm: 4963, trunkLiters: 570, priceDeltaEur: 1600, consumptionDelta: 0.2 },
  ],

  // ── AUDI ─────────────────────────────────────────────────────────────────
  'audi-80-b4': [
    { key: 'sedan', label: 'Sedan (B4)', weightDeltaKg: 0, lengthMm: 4482, trunkLiters: 430, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 55, lengthMm: 4482, trunkLiters: 370, priceDeltaEur: 300, consumptionDelta: 0.2 },
  ],
  'audi-a3-8p': [
    { key: 'hatchback', label: 'Sportback / Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4292, trunkLiters: 370, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'coupe', label: 'Cabriolet', weightDeltaKg: 120, lengthMm: 4238, trunkLiters: 260, priceDeltaEur: 1200, consumptionDelta: 0.3 },
  ],
  'audi-a3-8v': [
    { key: 'hatchback', label: 'Sportback (5 uși)', weightDeltaKg: 0, lengthMm: 4313, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Limousine / Sedan (4 uși)', weightDeltaKg: 25, lengthMm: 4458, trunkLiters: 425, priceDeltaEur: 900, consumptionDelta: 0 },
    { key: 'coupe', label: 'Cabriolet', weightDeltaKg: 130, lengthMm: 4423, trunkLiters: 320, priceDeltaEur: 2200, consumptionDelta: 0.3 },
  ],
  'audi-a3-8y': [
    { key: 'hatchback', label: 'Sportback (5 uși)', weightDeltaKg: 0, lengthMm: 4343, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan / Limousine', weightDeltaKg: 20, lengthMm: 4495, trunkLiters: 425, priceDeltaEur: 950, consumptionDelta: 0 },
  ],
  'audi-s3-8v': [
    { key: 'hatchback', label: 'Sportback (5 uși)', weightDeltaKg: 0, lengthMm: 4322, trunkLiters: 340, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan / Limousine', weightDeltaKg: 20, lengthMm: 4469, trunkLiters: 390, priceDeltaEur: 1100, consumptionDelta: 0 },
  ],
  'audi-rs3-8y': [
    { key: 'hatchback', label: 'Sportback (5 uși)', weightDeltaKg: 0, lengthMm: 4389, trunkLiters: 282, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan / Limousine', weightDeltaKg: 15, lengthMm: 4542, trunkLiters: 321, priceDeltaEur: 1500, consumptionDelta: 0 },
  ],
  'audi-a4-b5': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4479, trunkLiters: 440, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 55, lengthMm: 4488, trunkLiters: 390, priceDeltaEur: 250, consumptionDelta: 0.2 },
  ],
  'audi-a4-b6': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4547, trunkLiters: 445, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 60, lengthMm: 4544, trunkLiters: 442, priceDeltaEur: 350, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Cabriolet', weightDeltaKg: 165, lengthMm: 4573, trunkLiters: 315, priceDeltaEur: 1300, consumptionDelta: 0.3 },
  ],
  'audi-a4-b7': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4586, trunkLiters: 460, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 55, lengthMm: 4586, trunkLiters: 442, priceDeltaEur: 400, consumptionDelta: 0.2 },
  ],
  'audi-a4-b8': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4703, trunkLiters: 480, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 60, lengthMm: 4703, trunkLiters: 490, priceDeltaEur: 650, consumptionDelta: 0.2 },
    { key: 'suv', label: 'Allroad quattro', weightDeltaKg: 120, lengthMm: 4721, trunkLiters: 490, priceDeltaEur: 1700, consumptionDelta: 0.4 },
  ],
  'audi-a4-b9': [
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 0, lengthMm: 4762, trunkLiters: 495, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: -45, lengthMm: 4762, trunkLiters: 460, priceDeltaEur: -850, consumptionDelta: -0.1 },
    { key: 'suv', label: 'Allroad quattro', weightDeltaKg: 80, lengthMm: 4762, trunkLiters: 495, priceDeltaEur: 2400, consumptionDelta: 0.4 },
  ],
  'audi-a5-b8': [
    { key: 'coupe', label: 'Coupé (2 uși)', weightDeltaKg: 0, lengthMm: 4626, trunkLiters: 455, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sportback (5 uși)', weightDeltaKg: 55, lengthMm: 4712, trunkLiters: 480, priceDeltaEur: 800, consumptionDelta: 0.1 },
  ],
  'audi-a6-c5': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4796, trunkLiters: 551, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 65, lengthMm: 4796, trunkLiters: 455, priceDeltaEur: 300, consumptionDelta: 0.2 },
  ],
  'audi-a6-c6': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4927, trunkLiters: 546, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 70, lengthMm: 4933, trunkLiters: 565, priceDeltaEur: 500, consumptionDelta: 0.2 },
  ],
  'audi-a6-c7': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4933, trunkLiters: 530, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Avant (Break)', weightDeltaKg: 65, lengthMm: 4943, trunkLiters: 565, priceDeltaEur: 950, consumptionDelta: 0.2 },
  ],

  // ── MERCEDES-BENZ ────────────────────────────────────────────────────────
  'mercedes-clasa-a-w177': [
    { key: 'hatchback', label: 'Hatchback (W177)', weightDeltaKg: 0, lengthMm: 4419, trunkLiters: 370, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan / Limuzină (V177)', weightDeltaKg: 25, lengthMm: 4549, trunkLiters: 420, priceDeltaEur: 950, consumptionDelta: 0 },
  ],
  'mercedes-c-w202': [
    { key: 'sedan', label: 'Sedan (W202)', weightDeltaKg: 0, lengthMm: 4516, trunkLiters: 430, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S202)', weightDeltaKg: 70, lengthMm: 4516, trunkLiters: 465, priceDeltaEur: 300, consumptionDelta: 0.2 },
  ],
  'mercedes-c-w203': [
    { key: 'sedan', label: 'Sedan (W203)', weightDeltaKg: 0, lengthMm: 4526, trunkLiters: 455, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S203)', weightDeltaKg: 75, lengthMm: 4541, trunkLiters: 470, priceDeltaEur: 350, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'SportCoupé (CL203)', weightDeltaKg: -30, lengthMm: 4343, trunkLiters: 310, priceDeltaEur: -250, consumptionDelta: -0.1 },
  ],
  'mercedes-clasa-c-w204': [
    { key: 'sedan', label: 'Sedan (W204)', weightDeltaKg: 0, lengthMm: 4591, trunkLiters: 475, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S204)', weightDeltaKg: 65, lengthMm: 4606, trunkLiters: 485, priceDeltaEur: 600, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coupé (C204)', weightDeltaKg: 10, lengthMm: 4590, trunkLiters: 450, priceDeltaEur: 1300, consumptionDelta: 0.1 },
  ],
  'mercedes-clasa-c-w205': [
    { key: 'sedan', label: 'Sedan (W205)', weightDeltaKg: 0, lengthMm: 4686, trunkLiters: 480, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S205)', weightDeltaKg: 60, lengthMm: 4702, trunkLiters: 490, priceDeltaEur: 900, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coupé / Cabrio (C205/A205)', weightDeltaKg: 35, lengthMm: 4686, trunkLiters: 400, priceDeltaEur: 2400, consumptionDelta: 0.1 },
  ],
  'mercedes-clasa-c-w206': [
    { key: 'sedan', label: 'Sedan (W206)', weightDeltaKg: 0, lengthMm: 4751, trunkLiters: 455, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S206)', weightDeltaKg: 55, lengthMm: 4751, trunkLiters: 490, priceDeltaEur: 1400, consumptionDelta: 0.2 },
  ],
  'mercedes-cla-c117': [
    { key: 'coupe', label: 'Coupé 4 uși (C117)', weightDeltaKg: 0, lengthMm: 4640, trunkLiters: 470, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Shooting Brake (X117)', weightDeltaKg: 40, lengthMm: 4630, trunkLiters: 495, priceDeltaEur: 750, consumptionDelta: 0.1 },
  ],
  'mercedes-cls-c218': [
    { key: 'coupe', label: 'Coupé 4 uși (C218)', weightDeltaKg: 0, lengthMm: 4940, trunkLiters: 520, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Shooting Brake (X218)', weightDeltaKg: 55, lengthMm: 4956, trunkLiters: 590, priceDeltaEur: 1400, consumptionDelta: 0.2 },
  ],
  'mercedes-e-w210': [
    { key: 'sedan', label: 'Sedan (W210)', weightDeltaKg: 0, lengthMm: 4818, trunkLiters: 520, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S210)', weightDeltaKg: 95, lengthMm: 4839, trunkLiters: 600, priceDeltaEur: 350, consumptionDelta: 0.3 },
  ],
  'mercedes-e-w211': [
    { key: 'sedan', label: 'Sedan (W211)', weightDeltaKg: 0, lengthMm: 4856, trunkLiters: 540, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S211)', weightDeltaKg: 100, lengthMm: 4884, trunkLiters: 690, priceDeltaEur: 450, consumptionDelta: 0.3 },
  ],
  'mercedes-clasa-e-w212': [
    { key: 'sedan', label: 'Sedan (W212)', weightDeltaKg: 0, lengthMm: 4879, trunkLiters: 540, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'T-Modell / Break (S212)', weightDeltaKg: 105, lengthMm: 4905, trunkLiters: 695, priceDeltaEur: 850, consumptionDelta: 0.3 },
    { key: 'coupe', label: 'Coupé / Cabrio (C207/A207)', weightDeltaKg: -35, lengthMm: 4703, trunkLiters: 450, priceDeltaEur: 1600, consumptionDelta: 0 },
  ],

  // ── OPEL ─────────────────────────────────────────────────────────────────
  'opel-astra-f': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4051, trunkLiters: 360, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 25, lengthMm: 4239, trunkLiters: 500, priceDeltaEur: 100, consumptionDelta: 0.1 },
    { key: 'break', label: 'Caravan (Break)', weightDeltaKg: 60, lengthMm: 4278, trunkLiters: 500, priceDeltaEur: 150, consumptionDelta: 0.2 },
  ],
  'opel-astra-g': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4110, trunkLiters: 370, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 30, lengthMm: 4252, trunkLiters: 460, priceDeltaEur: 150, consumptionDelta: 0.1 },
    { key: 'break', label: 'Caravan (Break)', weightDeltaKg: 65, lengthMm: 4288, trunkLiters: 480, priceDeltaEur: 200, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Bertone Coupé / Cabrio', weightDeltaKg: 45, lengthMm: 4267, trunkLiters: 460, priceDeltaEur: 750, consumptionDelta: 0.2 },
  ],
  'opel-astra-h': [
    { key: 'hatchback', label: 'Hatchback 5 uși / GTC 3 uși', weightDeltaKg: 0, lengthMm: 4249, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Caravan (Break)', weightDeltaKg: 65, lengthMm: 4515, trunkLiters: 500, priceDeltaEur: 300, consumptionDelta: 0.2 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 40, lengthMm: 4587, trunkLiters: 490, priceDeltaEur: 250, consumptionDelta: 0.1 },
    { key: 'coupe', label: 'TwinTop (Cabrio)', weightDeltaKg: 145, lengthMm: 4476, trunkLiters: 440, priceDeltaEur: 850, consumptionDelta: 0.3 },
  ],
  'opel-astra-j': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4419, trunkLiters: 370, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Sports Tourer (Break)', weightDeltaKg: 65, lengthMm: 4698, trunkLiters: 500, priceDeltaEur: 450, consumptionDelta: 0.2 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 35, lengthMm: 4658, trunkLiters: 460, priceDeltaEur: 350, consumptionDelta: 0.1 },
    { key: 'coupe', label: 'GTC (3 uși)', weightDeltaKg: 15, lengthMm: 4466, trunkLiters: 380, priceDeltaEur: 550, consumptionDelta: 0.1 },
  ],
  'opel-astra-k': [
    { key: 'break', label: 'Sports Tourer (Break)', weightDeltaKg: 0, lengthMm: 4702, trunkLiters: 540, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: -55, lengthMm: 4370, trunkLiters: 370, priceDeltaEur: -550, consumptionDelta: -0.1 },
  ],
  'opel-astra-l': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4374, trunkLiters: 422, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Sports Tourer (Break)', weightDeltaKg: 55, lengthMm: 4642, trunkLiters: 597, priceDeltaEur: 1100, consumptionDelta: 0.1 },
  ],
  'opel-vectra-b': [
    { key: 'sedan', label: 'Sedan / Hatchback', weightDeltaKg: 0, lengthMm: 4495, trunkLiters: 500, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Caravan (Break)', weightDeltaKg: 60, lengthMm: 4496, trunkLiters: 460, priceDeltaEur: 200, consumptionDelta: 0.2 },
  ],
  'opel-vectra-c': [
    { key: 'sedan', label: 'Sedan / GTS Hatchback', weightDeltaKg: 0, lengthMm: 4611, trunkLiters: 500, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Caravan (Break)', weightDeltaKg: 75, lengthMm: 4839, trunkLiters: 530, priceDeltaEur: 300, consumptionDelta: 0.2 },
  ],
  'opel-omega-b': [
    { key: 'sedan', label: 'Sedan / Berlină', weightDeltaKg: 0, lengthMm: 4898, trunkLiters: 530, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Caravan (Break)', weightDeltaKg: 75, lengthMm: 4898, trunkLiters: 540, priceDeltaEur: 250, consumptionDelta: 0.3 },
  ],
  'opel-insignia-a': [
    { key: 'sedan', label: 'Sedan / Hatchback 5 uși', weightDeltaKg: 0, lengthMm: 4842, trunkLiters: 530, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Sports Tourer (Break)', weightDeltaKg: 85, lengthMm: 4913, trunkLiters: 540, priceDeltaEur: 550, consumptionDelta: 0.2 },
  ],
  'opel-insignia-b': [
    { key: 'break', label: 'Sports Tourer (Break)', weightDeltaKg: 0, lengthMm: 4986, trunkLiters: 560, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Grand Sport (Liftback)', weightDeltaKg: -50, lengthMm: 4897, trunkLiters: 490, priceDeltaEur: -750, consumptionDelta: -0.1 },
  ],

  // ── FORD ─────────────────────────────────────────────────────────────────
  'ford-focus-1': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4174, trunkLiters: 350, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Turnier (Break)', weightDeltaKg: 55, lengthMm: 4454, trunkLiters: 520, priceDeltaEur: 200, consumptionDelta: 0.2 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 30, lengthMm: 4382, trunkLiters: 490, priceDeltaEur: 150, consumptionDelta: 0.1 },
  ],
  'ford-focus-2': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4337, trunkLiters: 396, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Turnier / Wagon (Break)', weightDeltaKg: 55, lengthMm: 4468, trunkLiters: 503, priceDeltaEur: 350, consumptionDelta: 0.2 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 35, lengthMm: 4481, trunkLiters: 537, priceDeltaEur: 300, consumptionDelta: 0.1 },
  ],
  'ford-focus-3': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4358, trunkLiters: 363, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Turnier / Wagon (Break)', weightDeltaKg: 55, lengthMm: 4556, trunkLiters: 490, priceDeltaEur: 500, consumptionDelta: 0.1 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 30, lengthMm: 4534, trunkLiters: 475, priceDeltaEur: 400, consumptionDelta: 0.1 },
  ],
  'ford-focus-4': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4378, trunkLiters: 375, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Turnier / Wagon (Break)', weightDeltaKg: 50, lengthMm: 4668, trunkLiters: 608, priceDeltaEur: 850, consumptionDelta: 0.1 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 25, lengthMm: 4647, trunkLiters: 511, priceDeltaEur: 600, consumptionDelta: 0 },
  ],
  'ford-mondeo-3': [
    { key: 'sedan', label: 'Sedan / Liftback 5 uși', weightDeltaKg: 0, lengthMm: 4731, trunkLiters: 500, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Turnier (Break)', weightDeltaKg: 60, lengthMm: 4804, trunkLiters: 540, priceDeltaEur: 250, consumptionDelta: 0.2 },
  ],
  'ford-mondeo-4': [
    { key: 'sedan', label: 'Sedan / Liftback 5 uși', weightDeltaKg: 0, lengthMm: 4844, trunkLiters: 540, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Turnier (Break)', weightDeltaKg: 55, lengthMm: 4837, trunkLiters: 554, priceDeltaEur: 450, consumptionDelta: 0.2 },
  ],
  'ford-mondeo-5': [
    { key: 'break', label: 'Turnier / Wagon (Break)', weightDeltaKg: 0, lengthMm: 4867, trunkLiters: 525, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: -35, lengthMm: 4871, trunkLiters: 550, priceDeltaEur: -600, consumptionDelta: -0.1 },
  ],
  'ford-c-max-2': [
    { key: 'mpv', label: 'C-MAX (5 locuri)', weightDeltaKg: 0, lengthMm: 4380, trunkLiters: 471, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grand C-MAX (7 locuri · uși glisante)', weightDeltaKg: 95, lengthMm: 4520, trunkLiters: 600, priceDeltaEur: 750, consumptionDelta: 0.2 },
  ],
  'ford-mustang-6': [
    { key: 'coupe', label: 'Fastback Coupé', weightDeltaKg: 0, lengthMm: 4784, trunkLiters: 408, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Convertible (Cabrio)', weightDeltaKg: 85, lengthMm: 4784, trunkLiters: 332, priceDeltaEur: 3200, consumptionDelta: 0.3 },
  ],

  // ── RENAULT ──────────────────────────────────────────────────────────────
  'renault-clio-2': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 3812, trunkLiters: 255, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Symbol / Thalia (Sedan)', weightDeltaKg: 35, lengthMm: 4171, trunkLiters: 510, priceDeltaEur: 150, consumptionDelta: 0.1 },
  ],
  'renault-clio-3': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4027, trunkLiters: 288, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grandtour / Estate (Break)', weightDeltaKg: 45, lengthMm: 4228, trunkLiters: 439, priceDeltaEur: 350, consumptionDelta: 0.1 },
  ],
  'renault-clio-4': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4062, trunkLiters: 300, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grandtour / Estate (Break)', weightDeltaKg: 45, lengthMm: 4267, trunkLiters: 443, priceDeltaEur: 450, consumptionDelta: 0.1 },
  ],
  'renault-megane-1': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4164, trunkLiters: 348, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Classic (Sedan)', weightDeltaKg: 30, lengthMm: 4435, trunkLiters: 510, priceDeltaEur: 150, consumptionDelta: 0.1 },
    { key: 'break', label: 'Break (Grandtour)', weightDeltaKg: 55, lengthMm: 4437, trunkLiters: 485, priceDeltaEur: 200, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coach Coupé / Cabrio', weightDeltaKg: -10, lengthMm: 3931, trunkLiters: 288, priceDeltaEur: 300, consumptionDelta: 0 },
  ],
  'renault-megane-2': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4209, trunkLiters: 330, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 35, lengthMm: 4498, trunkLiters: 520, priceDeltaEur: 250, consumptionDelta: 0.1 },
    { key: 'break', label: 'Grandtour (Break)', weightDeltaKg: 55, lengthMm: 4500, trunkLiters: 520, priceDeltaEur: 300, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coupé-Cabriolet (CC)', weightDeltaKg: 145, lengthMm: 4355, trunkLiters: 490, priceDeltaEur: 700, consumptionDelta: 0.3 },
  ],
  'renault-megane-3': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4295, trunkLiters: 405, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grandtour (Break)', weightDeltaKg: 55, lengthMm: 4559, trunkLiters: 524, priceDeltaEur: 400, consumptionDelta: 0.1 },
    { key: 'coupe', label: 'Coupé (3 uși)', weightDeltaKg: -15, lengthMm: 4299, trunkLiters: 377, priceDeltaEur: 350, consumptionDelta: 0 },
  ],
  'renault-megane-4': [
    { key: 'break', label: 'Grandtour (Break)', weightDeltaKg: 0, lengthMm: 4626, trunkLiters: 521, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: -50, lengthMm: 4359, trunkLiters: 384, priceDeltaEur: -550, consumptionDelta: -0.1 },
    { key: 'sedan', label: 'Grand Coupé (Sedan)', weightDeltaKg: -20, lengthMm: 4632, trunkLiters: 550, priceDeltaEur: -250, consumptionDelta: 0 },
  ],
  'renault-laguna-2': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4576, trunkLiters: 430, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grandtour (Break)', weightDeltaKg: 50, lengthMm: 4700, trunkLiters: 475, priceDeltaEur: 250, consumptionDelta: 0.2 },
  ],
  'renault-laguna-3': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 4695, trunkLiters: 450, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grandtour (Break)', weightDeltaKg: 55, lengthMm: 4803, trunkLiters: 508, priceDeltaEur: 350, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Coupé (2 uși)', weightDeltaKg: -15, lengthMm: 4643, trunkLiters: 423, priceDeltaEur: 900, consumptionDelta: 0 },
  ],
  'renault-scenic-2': [
    { key: 'mpv', label: 'Scénic II (5 locuri)', weightDeltaKg: 0, lengthMm: 4259, trunkLiters: 430, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grand Scénic (7 locuri)', weightDeltaKg: 90, lengthMm: 4493, trunkLiters: 550, priceDeltaEur: 350, consumptionDelta: 0.3 },
  ],
  'renault-scenic-3': [
    { key: 'mpv', label: 'Scénic III (5 locuri)', weightDeltaKg: 0, lengthMm: 4344, trunkLiters: 437, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Grand Scénic (7 locuri)', weightDeltaKg: 85, lengthMm: 4560, trunkLiters: 645, priceDeltaEur: 500, consumptionDelta: 0.2 },
  ],

  // ── PEUGEOT & CITROËN ────────────────────────────────────────────────────
  'peugeot-206': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 3835, trunkLiters: 245, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: '206 SW (Break)', weightDeltaKg: 50, lengthMm: 4028, trunkLiters: 313, priceDeltaEur: 200, consumptionDelta: 0.1 },
    { key: 'coupe', label: '206 CC (Cabrio)', weightDeltaKg: 115, lengthMm: 3835, trunkLiters: 320, priceDeltaEur: 500, consumptionDelta: 0.3 },
  ],
  'peugeot-207': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4030, trunkLiters: 270, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: '207 SW (Break)', weightDeltaKg: 55, lengthMm: 4156, trunkLiters: 337, priceDeltaEur: 300, consumptionDelta: 0.1 },
    { key: 'coupe', label: '207 CC (Cabrio)', weightDeltaKg: 135, lengthMm: 4037, trunkLiters: 370, priceDeltaEur: 750, consumptionDelta: 0.3 },
  ],
  'peugeot-307': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4202, trunkLiters: 341, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: '307 SW / Break', weightDeltaKg: 75, lengthMm: 4419, trunkLiters: 520, priceDeltaEur: 250, consumptionDelta: 0.2 },
    { key: 'coupe', label: '307 CC (Cabrio)', weightDeltaKg: 155, lengthMm: 4357, trunkLiters: 350, priceDeltaEur: 650, consumptionDelta: 0.3 },
  ],
  'peugeot-308-1': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4276, trunkLiters: 348, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: '308 SW (Break)', weightDeltaKg: 85, lengthMm: 4500, trunkLiters: 573, priceDeltaEur: 350, consumptionDelta: 0.2 },
    { key: 'coupe', label: '308 CC (Cabrio)', weightDeltaKg: 165, lengthMm: 4440, trunkLiters: 403, priceDeltaEur: 1100, consumptionDelta: 0.3 },
  ],
  'peugeot-308-2': [
    { key: 'break', label: '308 SW (Break)', weightDeltaKg: 0, lengthMm: 4585, trunkLiters: 610, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: -85, lengthMm: 4253, trunkLiters: 420, priceDeltaEur: -600, consumptionDelta: -0.2 },
  ],
  'peugeot-308-3': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4367, trunkLiters: 412, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: '308 SW (Break)', weightDeltaKg: 55, lengthMm: 4636, trunkLiters: 608, priceDeltaEur: 1100, consumptionDelta: 0.1 },
  ],
  'peugeot-407': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4676, trunkLiters: 407, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: '407 SW (Break)', weightDeltaKg: 60, lengthMm: 4763, trunkLiters: 448, priceDeltaEur: 250, consumptionDelta: 0.2 },
  ],
  'peugeot-508-1': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4792, trunkLiters: 515, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: '508 SW (Break)', weightDeltaKg: 55, lengthMm: 4813, trunkLiters: 560, priceDeltaEur: 550, consumptionDelta: 0.2 },
  ],
  'citroen-c5-2': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4779, trunkLiters: 439, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Tourer (Break)', weightDeltaKg: 55, lengthMm: 4829, trunkLiters: 533, priceDeltaEur: 450, consumptionDelta: 0.2 },
  ],

  // ── SEAT, CUPRA, FIAT, ALFA, VOLVO ───────────────────────────────────────
  'seat-ibiza-4': [
    { key: 'hatchback', label: 'Hatchback 5 uși / SC 3 uși', weightDeltaKg: 0, lengthMm: 4061, trunkLiters: 292, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Ibiza ST (Break)', weightDeltaKg: 45, lengthMm: 4236, trunkLiters: 430, priceDeltaEur: 400, consumptionDelta: 0.1 },
  ],
  'seat-leon-3': [
    { key: 'hatchback', label: 'Hatchback 5 uși / SC 3 uși', weightDeltaKg: 0, lengthMm: 4282, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Leon ST (Break)', weightDeltaKg: 50, lengthMm: 4549, trunkLiters: 587, priceDeltaEur: 600, consumptionDelta: 0.1 },
  ],
  'seat-leon-4': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4368, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Sportstourer (Break)', weightDeltaKg: 55, lengthMm: 4642, trunkLiters: 620, priceDeltaEur: 1100, consumptionDelta: 0.1 },
  ],
  'cupra-leon': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4398, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Sportstourer (Break)', weightDeltaKg: 55, lengthMm: 4657, trunkLiters: 620, priceDeltaEur: 1400, consumptionDelta: 0.1 },
  ],
  'fiat-tipo': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4532, trunkLiters: 520, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 25, lengthMm: 4368, trunkLiters: 440, priceDeltaEur: 350, consumptionDelta: 0.1 },
    { key: 'break', label: 'Station Wagon (Break)', weightDeltaKg: 65, lengthMm: 4571, trunkLiters: 550, priceDeltaEur: 750, consumptionDelta: 0.2 },
    { key: 'suv', label: 'Tipo Cross (Crossover)', weightDeltaKg: 55, lengthMm: 4386, trunkLiters: 440, priceDeltaEur: 1200, consumptionDelta: 0.2 },
  ],
  'fiat-stilo': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4253, trunkLiters: 335, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Multi Wagon (Break)', weightDeltaKg: 60, lengthMm: 4516, trunkLiters: 510, priceDeltaEur: 200, consumptionDelta: 0.2 },
  ],
  'alfa-romeo-159': [
    { key: 'sedan', label: 'Berlina (Sedan)', weightDeltaKg: 0, lengthMm: 4660, trunkLiters: 405, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Sportwagon (Break)', weightDeltaKg: 50, lengthMm: 4660, trunkLiters: 445, priceDeltaEur: 450, consumptionDelta: 0.2 },
  ],
  'volvo-s40-v50': [
    { key: 'sedan', label: 'S40 (Sedan)', weightDeltaKg: 0, lengthMm: 4476, trunkLiters: 404, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'V50 (Combi / Break)', weightDeltaKg: 45, lengthMm: 4522, trunkLiters: 417, priceDeltaEur: 400, consumptionDelta: 0.1 },
  ],
  'volvo-s60-2': [
    { key: 'sedan', label: 'S60 (Sedan)', weightDeltaKg: 0, lengthMm: 4635, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'V60 (Combi / Break)', weightDeltaKg: 55, lengthMm: 4635, trunkLiters: 430, priceDeltaEur: 750, consumptionDelta: 0.2 },
  ],
  'mini-hatch-f56': [
    { key: 'city', label: 'Hatch 3 uși (F56)', weightDeltaKg: 0, lengthMm: 3876, trunkLiters: 211, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatch 5 uși (F55)', weightDeltaKg: 60, lengthMm: 4023, trunkLiters: 278, priceDeltaEur: 750, consumptionDelta: 0.1 },
  ],

  // ── TOYOTA, HYUNDAI, KIA, MAZDA, HONDA, SUBARU, CHEVROLET, DAEWOO ───────
  'toyota-corolla-e120': [
    { key: 'hatchback', label: 'Hatchback (3/5 uși)', weightDeltaKg: 0, lengthMm: 4180, trunkLiters: 289, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 25, lengthMm: 4410, trunkLiters: 437, priceDeltaEur: 250, consumptionDelta: 0.1 },
    { key: 'break', label: 'Wagon (Break)', weightDeltaKg: 50, lengthMm: 4410, trunkLiters: 402, priceDeltaEur: 350, consumptionDelta: 0.2 },
  ],
  'toyota-auris-2': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4330, trunkLiters: 360, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring Sports (Combi)', weightDeltaKg: 45, lengthMm: 4595, trunkLiters: 530, priceDeltaEur: 750, consumptionDelta: 0.1 },
  ],
  'toyota-corolla-12': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4630, trunkLiters: 471, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: -25, lengthMm: 4370, trunkLiters: 361, priceDeltaEur: -400, consumptionDelta: 0 },
    { key: 'break', label: 'Touring Sports (Combi)', weightDeltaKg: 35, lengthMm: 4650, trunkLiters: 596, priceDeltaEur: 1100, consumptionDelta: 0.1 },
  ],
  'toyota-avensis-t25': [
    { key: 'sedan', label: 'Sedan / Liftback', weightDeltaKg: 0, lengthMm: 4645, trunkLiters: 520, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Wagon (Break)', weightDeltaKg: 55, lengthMm: 4715, trunkLiters: 520, priceDeltaEur: 350, consumptionDelta: 0.2 },
  ],
  'toyota-avensis-t27': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4750, trunkLiters: 509, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring Sports (Break)', weightDeltaKg: 50, lengthMm: 4820, trunkLiters: 543, priceDeltaEur: 600, consumptionDelta: 0.2 },
  ],
  'hyundai-i30-1': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4245, trunkLiters: 340, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'i30 CW (Combi)', weightDeltaKg: 60, lengthMm: 4475, trunkLiters: 415, priceDeltaEur: 350, consumptionDelta: 0.2 },
  ],
  'hyundai-i30-2': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4300, trunkLiters: 378, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'i30 Wagon / CW (Combi)', weightDeltaKg: 60, lengthMm: 4485, trunkLiters: 528, priceDeltaEur: 500, consumptionDelta: 0.1 },
  ],
  'hyundai-i30': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4340, trunkLiters: 395, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Wagon / CW (Combi)', weightDeltaKg: 65, lengthMm: 4585, trunkLiters: 602, priceDeltaEur: 850, consumptionDelta: 0.1 },
    { key: 'sedan', label: 'Fastback (5 uși)', weightDeltaKg: 20, lengthMm: 4455, trunkLiters: 450, priceDeltaEur: 700, consumptionDelta: 0 },
  ],
  'hyundai-i30-n': [
    { key: 'hatchback', label: 'i30 N Hatchback', weightDeltaKg: 0, lengthMm: 4340, trunkLiters: 381, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'i30 N Fastback', weightDeltaKg: 25, lengthMm: 4455, trunkLiters: 436, priceDeltaEur: 900, consumptionDelta: 0.1 },
  ],
  'kia-ceed-1': [
    { key: 'hatchback', label: 'Hatchback 5 uși / Pro_cee’d', weightDeltaKg: 0, lengthMm: 4260, trunkLiters: 340, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'cee’d SW (Combi)', weightDeltaKg: 55, lengthMm: 4490, trunkLiters: 534, priceDeltaEur: 350, consumptionDelta: 0.2 },
  ],
  'kia-ceed-2': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4310, trunkLiters: 380, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'cee’d SW (Sportswagon)', weightDeltaKg: 60, lengthMm: 4505, trunkLiters: 528, priceDeltaEur: 550, consumptionDelta: 0.1 },
  ],
  'kia-ceed': [
    { key: 'break', label: 'Ceed SW (Sportswagon)', weightDeltaKg: 0, lengthMm: 4600, trunkLiters: 625, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Ceed Hatchback (5 uși)', weightDeltaKg: -55, lengthMm: 4310, trunkLiters: 395, priceDeltaEur: -750, consumptionDelta: -0.1 },
    { key: 'coupe', label: 'ProCeed (Shooting Brake)', weightDeltaKg: 20, lengthMm: 4605, trunkLiters: 594, priceDeltaEur: 1800, consumptionDelta: 0.1 },
  ],
  'mazda-3-bl': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4460, trunkLiters: 340, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 10, lengthMm: 4580, trunkLiters: 430, priceDeltaEur: 200, consumptionDelta: 0 },
  ],
  'mazda-3': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4460, trunkLiters: 358, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 15, lengthMm: 4660, trunkLiters: 450, priceDeltaEur: 400, consumptionDelta: -0.1 },
  ],
  'mazda-6-gh': [
    { key: 'sedan', label: 'Sedan / Hatchback', weightDeltaKg: 0, lengthMm: 4755, trunkLiters: 519, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Wagon (Break)', weightDeltaKg: 45, lengthMm: 4785, trunkLiters: 519, priceDeltaEur: 350, consumptionDelta: 0.2 },
  ],
  'mazda-6-gj': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4870, trunkLiters: 480, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Wagon (Combi / Break)', weightDeltaKg: 35, lengthMm: 4805, trunkLiters: 522, priceDeltaEur: 650, consumptionDelta: 0.1 },
  ],
  'honda-civic-8': [
    { key: 'hatchback', label: 'Hatchback 5 uși (UFO)', weightDeltaKg: 0, lengthMm: 4255, trunkLiters: 456, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 30, lengthMm: 4545, trunkLiters: 389, priceDeltaEur: 350, consumptionDelta: 0.1 },
  ],
  'honda-civic-9': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4370, trunkLiters: 477, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Tourer (Combi / Break)', weightDeltaKg: 55, lengthMm: 4535, trunkLiters: 624, priceDeltaEur: 750, consumptionDelta: 0.1 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 25, lengthMm: 4545, trunkLiters: 440, priceDeltaEur: 300, consumptionDelta: 0 },
  ],
  'honda-civic-10': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4648, trunkLiters: 519, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: -20, lengthMm: 4518, trunkLiters: 478, priceDeltaEur: 350, consumptionDelta: 0.1 },
  ],
  'honda-accord-7': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4665, trunkLiters: 459, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Tourer (Break)', weightDeltaKg: 85, lengthMm: 4750, trunkLiters: 576, priceDeltaEur: 450, consumptionDelta: 0.3 },
  ],
  'mitsubishi-lancer-9': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4570, trunkLiters: 400, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Sportback (5 uși)', weightDeltaKg: 25, lengthMm: 4585, trunkLiters: 344, priceDeltaEur: 200, consumptionDelta: 0.1 },
  ],
  'chevrolet-cruze': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4597, trunkLiters: 450, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: -10, lengthMm: 4510, trunkLiters: 413, priceDeltaEur: -150, consumptionDelta: 0 },
    { key: 'break', label: 'Station Wagon (Break)', weightDeltaKg: 55, lengthMm: 4675, trunkLiters: 500, priceDeltaEur: 350, consumptionDelta: 0.2 },
  ],
  'chevrolet-aveo': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4039, trunkLiters: 290, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 25, lengthMm: 4399, trunkLiters: 502, priceDeltaEur: 200, consumptionDelta: 0.1 },
  ],
  'daewoo-nubira-2': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4495, trunkLiters: 370, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Wagon (Break)', weightDeltaKg: 50, lengthMm: 4545, trunkLiters: 550, priceDeltaEur: 150, consumptionDelta: 0.2 },
  ],
  'daewoo-lacetti': [
    { key: 'hatchback', label: 'Hatchback (5 uși)', weightDeltaKg: 0, lengthMm: 4295, trunkLiters: 275, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 20, lengthMm: 4515, trunkLiters: 405, priceDeltaEur: 150, consumptionDelta: 0 },
    { key: 'break', label: 'Station Wagon (Break)', weightDeltaKg: 55, lengthMm: 4580, trunkLiters: 400, priceDeltaEur: 250, consumptionDelta: 0.2 },
  ],
  'saab-9-3-2': [
    { key: 'sedan', label: 'Sport Sedan', weightDeltaKg: 0, lengthMm: 4647, trunkLiters: 425, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'SportCombi (Break)', weightDeltaKg: 55, lengthMm: 4670, trunkLiters: 419, priceDeltaEur: 400, consumptionDelta: 0.2 },
    { key: 'coupe', label: 'Cabriolet', weightDeltaKg: 135, lengthMm: 4647, trunkLiters: 352, priceDeltaEur: 1400, consumptionDelta: 0.3 },
  ],
  'rover-75': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 4747, trunkLiters: 432, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Tourer (Break)', weightDeltaKg: 65, lengthMm: 4792, trunkLiters: 400, priceDeltaEur: 300, consumptionDelta: 0.2 },
  ],
  'chrysler-300c': [
    { key: 'sedan', label: 'Sedan (4 uși)', weightDeltaKg: 0, lengthMm: 5015, trunkLiters: 504, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Touring (Break)', weightDeltaKg: 70, lengthMm: 5015, trunkLiters: 630, priceDeltaEur: 700, consumptionDelta: 0.3 },
  ],

  // ── SPORT / LUX / PREMIUM MULTI-BODY ────────────────────────────────────
  'porsche-911-997': [
    { key: 'coupe', label: 'Coupé', weightDeltaKg: 0, lengthMm: 4427, trunkLiters: 135, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Cabriolet / Targa', weightDeltaKg: 85, lengthMm: 4427, trunkLiters: 135, priceDeltaEur: 5500, consumptionDelta: 0.3 },
  ],
  'porsche-911-992': [
    { key: 'coupe', label: 'Coupé', weightDeltaKg: 0, lengthMm: 4519, trunkLiters: 132, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'sedan', label: 'Cabriolet / Targa', weightDeltaKg: 75, lengthMm: 4519, trunkLiters: 132, priceDeltaEur: 14000, consumptionDelta: 0.3 },
  ],
  'porsche-panamera-2': [
    { key: 'sedan', label: 'Liftback / Sedan', weightDeltaKg: 0, lengthMm: 5049, trunkLiters: 495, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Sport Turismo (Shooting Brake)', weightDeltaKg: 35, lengthMm: 5049, trunkLiters: 520, priceDeltaEur: 4500, consumptionDelta: 0.2 },
  ],
  'porsche-taycan': [
    { key: 'sedan', label: 'Sedan', weightDeltaKg: 0, lengthMm: 4963, trunkLiters: 447, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'break', label: 'Cross / Sport Turismo (Break)', weightDeltaKg: 40, lengthMm: 4974, trunkLiters: 488, priceDeltaEur: 3500, consumptionDelta: 0.5 },
  ],
  'porsche-cayenne-3': [
    { key: 'suv', label: 'SUV Standard', weightDeltaKg: 0, lengthMm: 4930, trunkLiters: 772, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'coupe', label: 'Cayenne Coupé', weightDeltaKg: 25, lengthMm: 4930, trunkLiters: 592, priceDeltaEur: 5500, consumptionDelta: 0.1 },
  ],
  'mercedes-gle-v167': [
    { key: 'suv', label: 'GLE SUV (V167)', weightDeltaKg: 0, lengthMm: 4924, trunkLiters: 630, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'coupe', label: 'GLE Coupé (C167)', weightDeltaKg: 30, lengthMm: 4939, trunkLiters: 655, priceDeltaEur: 6500, consumptionDelta: 0.2 },
  ],
  'nissan-qashqai-j10': [
    { key: 'suv', label: 'Qashqai (5 locuri)', weightDeltaKg: 0, lengthMm: 4330, trunkLiters: 410, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'mpv', label: 'Qashqai+2 (7 locuri)', weightDeltaKg: 100, lengthMm: 4541, trunkLiters: 550, priceDeltaEur: 650, consumptionDelta: 0.3 },
  ],
  'jeep-wrangler-jl': [
    { key: 'suv', label: 'Unlimited 4 uși', weightDeltaKg: 0, lengthMm: 4882, trunkLiters: 548, priceDeltaEur: 0, consumptionDelta: 0 },
    { key: 'coupe', label: 'Short 2 uși', weightDeltaKg: -175, lengthMm: 4334, trunkLiters: 192, priceDeltaEur: -3500, consumptionDelta: -0.5 },
  ],
};

/**
 * Cross-checked Facelift / LCI / Phase II definitions across major generations.
 * Only models that actually received a documented facelift are listed here.
 */
export const MODEL_FACELIFTS = {
  // ── DACIA ────────────────────────────────────────────────────────────────
  'dacia-logan-1': {
    year: 2008,
    preLabel: 'Phase I (Non-Facelift)',
    flLabel: 'Phase II (Facelift 2008)',
    preSummary: 'Grilă îngustă veche, stopuri clasice, motoare Euro 3/4 (1.4 MPI, 1.6 MPI, 1.5 dCi 65–70 CP).',
    flSummary: 'Siglă nouă „desfăcător”, faruri mari, bord redesenat de Sandero, motoare Euro 4/5 (1.2 16v 75 CP, 1.5 dCi 75/85 CP).',
  },
  'dacia-logan-2': {
    year: 2016,
    preLabel: 'Non-Facelift (2012–2016)',
    flLabel: 'Facelift (2016–2020)',
    preSummary: 'Semnătură halogen, motor aspirat 1.2 16V 75 CP în 4 cilindri, comenzi geamuri pe consola centrală.',
    flSummary: 'Lumini zi LED (4 segmente), volan nou cu 4 spițe și claxon pe centru, motor 1.0 SCe 73 CP și 1.5 Blue dCi Euro 6d-Temp.',
  },
  'dacia-sandero-2': {
    year: 2016,
    preLabel: 'Non-Facelift (2012–2016)',
    flLabel: 'Facelift (2016–2020)',
    preSummary: 'Faruri fără LED DRL, 1.2 16V 75 CP, interior simplu cu comenzi geamuri pe consolă.',
    flSummary: 'Faruri LED DRL, grilă tip fagure, volan nou, 1.0 SCe 73 CP (înlocuiește 1.2 16V) și 1.5 Blue dCi 95 CP.',
  },
  'dacia-sandero-3': {
    year: 2022,
    preLabel: 'Pre-FL Siglă Veche (2021–2022)',
    flLabel: 'Facelift Dacia Link (2022–2026)',
    preSummary: 'Grilă cromată cu sigla veche Dacia, motorizări SCe 65, TCe 90 și ECO-G 100.',
    flSummary: 'Noua identitate vizuală Dacia Link (grilă albă DC), update echipări 2024–2025 (GSR2 siguranță activă) și interior revizuit.',
  },
  'dacia-logan-3': {
    year: 2022,
    preLabel: 'Pre-FL Siglă Veche (2021–2022)',
    flLabel: 'Facelift Dacia Link (2022–2026)',
    preSummary: 'Lansare pe platforma CMF-B cu sigla cromată clasică, SCe 65, TCe 90 și ECO-G 100.',
    flSummary: 'Noua grilă cu emblema DC albă, sisteme obligatorii GSR2 din 2024 și revizuire 2025.',
  },
  'dacia-duster-1': {
    year: 2013,
    preLabel: 'Phase I (2010–2013)',
    flLabel: 'Phase II Facelift (2013–2017)',
    preSummary: 'Bord de Logan I, antifonare modestă, 1.6 16V 105 CP K4M și 1.5 dCi 85/90/110 CP.',
    flSummary: 'Bord complet nou cu MediaNav, faruri duble, antifonare mult îmbunătățită, 1.6 SCe 114 CP Nissan (lanț) și 1.5 dCi Euro 6.',
  },
  'dacia-duster': {
    year: 2021,
    preLabel: 'Duster II Pre-FL (2018–2021)',
    flLabel: 'Duster II Facelift (2021–2023)',
    preSummary: 'Faruri clasice cu LED simplu, cutie manuală, MediaNav 7", motoare 1.0 TCe 100, 1.3 TCe și 1.5 Blue dCi.',
    flSummary: 'Faruri și stopuri în forma literei Y, ecran 8" wireless, opțiune cutie automată EDC și emblema nouă DC din 2022.',
  },
  'dacia-spring': {
    year: 2024,
    preLabel: 'Spring I Pre-FL (2021–2023)',
    flLabel: 'Spring Facelift (2024–2026)',
    preSummary: 'Design original rotunjit, bord analog simplu, motor 45 CP (și Extreme 65 CP din 2023).',
    flSummary: 'Caroserie redesenată inspirată de Duster 3, instrumentar digital 7", ecran 10", V2L și frânare regenerativă mod B.',
  },

  // ── ŠKODA ────────────────────────────────────────────────────────────────
  'skoda-octavia-1': {
    year: 2000,
    preLabel: 'Pre-FL (1996–2000)',
    flLabel: 'Facelift & Tour (2000–2010)',
    preSummary: 'Faruri din sticlă, bare clasice, primele 1.6 MPI și 1.9 TDI 90/110 CP.',
    flSummary: 'Faruri clare policarbonat, interior mai calitativ, motoare 1.9 TDI ALH/AXR Euro 4 și producție prelungită ca Octavia Tour.',
  },
  'skoda-octavia-2': {
    year: 2009,
    preLabel: 'Non-Facelift (2004–2008)',
    flLabel: 'Facelift (2009–2013)',
    preSummary: 'Faruri rectangulare, legendarul 1.9 TDI PD 105 CP (BXE/BKC), 1.6 MPI 102 CP și 2.0 TDI PD.',
    flSummary: 'Faruri alungite „curbate”, oglinzi mari, trecere la Common-Rail (1.6 TDI 105, 2.0 TDI CR 140) și 1.2/1.4 TSI.',
  },
  'skoda-octavia-3': {
    year: 2017,
    preLabel: 'Non-Facelift (2013–2016)',
    flLabel: 'Facelift (2017–2020)',
    preSummary: 'Faruri întregi dintr-o bucată; motoare 1.2 TSI 105/110, 1.4 TSI 140/150, 1.6 TDI 105/110 și 2.0 TDI 150.',
    flSummary: 'Faruri duble separate (split LED), infotainment din sticlă 8–9,2", motoare noi 1.0 TSI 115, 1.5 TSI 150 și 1.6 TDI 115 Euro 6d-Temp.',
  },
  'skoda-octavia-4': {
    year: 2024,
    preLabel: 'Non-Facelift (2020–2024)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: 'Lansare MQB Evo cu 1.0 TSI/e-TEC 110 CP, 1.5 TSI 150 CP și 2.0 TDI 115/150 CP.',
    flSummary: 'Faruri Matrix LED revizuite, ecran 10–13" stabilizat, 1.5 TSI 115 CP înlocuiește 1.0 TSI, RS urcă la 265 CP.',
  },
  'skoda-fabia-1': {
    year: 2004,
    preLabel: 'Non-Facelift (1999–2004)',
    flLabel: 'Facelift (2004–2007)',
    preSummary: 'Bară față cu proiectoare dreptunghiulare, motoare 1.4 MPI OHV, 1.2 HTP și 1.9 SDI/TDI.',
    flSummary: 'Bară redesenată cu proiectoare rotunde, stopuri noi tip C, volan de Octavia 2 și motoare Euro 4.',
  },
  'skoda-fabia-2': {
    year: 2010,
    preLabel: 'Non-Facelift (2007–2010)',
    flLabel: 'Facelift (2010–2014)',
    preSummary: 'Grilă mai îngustă, motoare aspirate 1.2 HTP / 1.4 16V și diesel PD 1.4/1.9 TDI.',
    flSummary: 'Grilă și faruri lărgite, trecere la motoare Euro 5 (1.2 TSI, 1.2/1.6 TDI CR) și versiuni Monte Carlo.',
  },
  'skoda-fabia': {
    year: 2018,
    preLabel: 'Fabia III Pre-FL (2015–2018)',
    flLabel: 'Fabia III Facelift (2018–2021)',
    preSummary: 'Disponibil cu 1.0 MPI, 1.2 TSI (4 cilindri EA211) și 1.4 TDI 3 cilindri.',
    flSummary: 'Renunțare totală la diesel; faruri LED, grilă nouă, exclusiv motoare 1.0 MPI și 1.0 TSI 95/110 CP Euro 6d-Temp.',
  },
  'skoda-superb-2': {
    year: 2013,
    preLabel: 'Non-Facelift (2008–2013)',
    flLabel: 'Facelift (2013–2015)',
    preSummary: 'Stopuri clasice cu inserție crom, 1.4/1.8 TSI și 2.0 TDI 140/170 CP.',
    flSummary: 'Grilă și logo nou, faruri bi-xenon LED, stopuri LED tip C, consum redus cu Start-Stop pe 2.0 TDI.',
  },
  'skoda-superb-3': {
    year: 2019,
    preLabel: 'Non-Facelift (2015–2019)',
    flLabel: 'Facelift (2019–2023)',
    preSummary: 'Emblemă clasică pe portbagaj, 1.4 TSI, 1.6 TDI 120, 2.0 TDI 150/190 CP.',
    flSummary: 'Inscripție ŠKODA pe hayon, faruri Matrix LED, Virtual Cockpit, 1.5 TSI 150, 2.0 TDI EVO și versiune iV PHEV.',
  },
  'skoda-scala': {
    year: 2024,
    preLabel: 'Non-Facelift (2019–2023)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: '1.0 TSI 95/110 CP, 1.5 TSI 150 CP și 1.6 TDI 115 CP (până în 2020).',
    flSummary: 'Faruri Matrix LED opționale, bare noi, panou climatizare cu butoane fizice revizuite și 1.0 TSI 115 CP EVO2.',
  },
  'skoda-kamiq': {
    year: 2024,
    preLabel: 'Non-Facelift (2019–2023)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: '1.0 TSI 95/110 CP, 1.5 TSI 150 CP și 1.6 TDI 115 CP (2019–2020).',
    flSummary: 'Grilă verticală mai mare, Matrix LED, instrumentar digital 8" standard și 1.0 TSI 115 CP EVO2.',
  },
  'skoda-karoq': {
    year: 2022,
    preLabel: 'Non-Facelift (2018–2021)',
    flLabel: 'Facelift (2022–2026)',
    preSummary: 'Faruri rectangulare, 1.0 TSI 115, 1.5 TSI 150, 1.6 TDI 115 și 2.0 TDI 150.',
    flSummary: 'Grilă hexagonală nouă, faruri LED mai subțiri, eliminarea 1.6 TDI (rămâne 2.0 TDI EVO 115/150 CP).',
  },
  'skoda-kodiaq': {
    year: 2021,
    preLabel: 'Non-Facelift (2017–2021)',
    flLabel: 'Facelift (2021–2024)',
    preSummary: 'Grilă clasică, 1.4/1.5 TSI și 2.0 TDI 150/190 CP.',
    flSummary: 'Capotă mai înaltă, Matrix LED, 2.0 TDI EVO 150/200 CP și RS pe benzină 2.0 TSI 245 CP.',
  },
  'skoda-yeti': {
    year: 2013,
    preLabel: 'Non-Facelift (2009–2013)',
    flLabel: 'Facelift City / Outdoor (2013–2017)',
    preSummary: 'Proiectoare rotunde mari integrate în faruri, 1.2 TSI EA111 (lanț) și 2.0 TDI Euro 5.',
    flSummary: 'Parte frontală pătrățoasă modernă, 1.2 TSI 110 CP pe curea (EA211 — mult mai fiabil!) și 2.0 TDI Euro 6.',
  },

  // ── VOLKSWAGEN ───────────────────────────────────────────────────────────
  'volkswagen-golf-7': {
    year: 2017,
    preLabel: 'Golf 7 Pre-FL (2013–2016)',
    flLabel: 'Golf 7.5 Facelift (2017–2020)',
    preSummary: 'Faruri bi-xenon / halogen, 1.2 TSI 85/105, 1.4 TSI 122/125/140, 1.6 TDI 105/110 CP.',
    flSummary: 'Faruri Full LED, Digital Cockpit opțional, stopuri LED dinamice; apar 1.0 TSI 85/115, 1.5 TSI 130/150 și 1.6 TDI 115 CP.',
  },
  'volkswagen-golf-8': {
    year: 2024,
    preLabel: 'Golf 8 Pre-FL (2020–2024)',
    flLabel: 'Golf 8.5 Facelift (2024–2026)',
    preSummary: 'Butoane tactile pe volan, slider neiluminat sub ecran, 1.0 TSI 90/110 CP și 1.5 TSI.',
    flSummary: 'Revin butoanele fizice pe volan, slider iluminat, software MIB4 rapid, 1.5 TSI 115 CP înlocuiește 1.0 TSI.',
  },
  'volkswagen-passat-b5': {
    year: 2000,
    preLabel: 'Passat B5 (1996–2000)',
    flLabel: 'Passat B5.5 Facelift (2000–2005)',
    preSummary: 'Faruri și stopuri clasice, 1.9 TDI 90/110/115 CP și 1.6/1.8 benzină.',
    flSummary: 'Restyling major cu faruri clare, stopuri rotunde cromate și legendarul 1.9 TDI PD 101/131 CP (AVF/AWX).',
  },
  'volkswagen-passat-b8': {
    year: 2019,
    preLabel: 'Passat B8 Pre-FL (2015–2019)',
    flLabel: 'Passat B8.5 Facelift (2019–2023)',
    preSummary: 'Ceas analogic pe bord, 1.4 TSI, 1.6 TDI 120 CP, 2.0 TDI 150/190 CP.',
    flSummary: 'Inscripție PASSAT pe portbagaj, IQ.Light Matrix LED, Travel Assist, 1.5 TSI 150 și 2.0 TDI EVO 122/150/200 CP.',
  },
  'volkswagen-polo-4': {
    year: 2005,
    preLabel: 'Polo 9N (2002–2005)',
    flLabel: 'Polo 9N3 Facelift (2005–2009)',
    preSummary: 'Cele 4 faruri rotunde distincte, 1.2/1.4 benzină și 1.4/1.9 TDI.',
    flSummary: 'Faruri trapezoidale într-o singură carcasă și grilă în V, motoare Euro 4 revizuite.',
  },
  'volkswagen-polo-5': {
    year: 2014,
    preLabel: 'Polo 6R Pre-FL (2009–2014)',
    flLabel: 'Polo 6C Facelift (2014–2017)',
    preSummary: '1.2 TSI EA111 (lanț sensibil), 1.4 16V aspirat, 1.2/1.6 TDI Euro 5.',
    flSummary: 'Upgrade major de fiabilitate: 1.0 MPI, 1.2 TSI EA211 (curea, fiabil!) și 1.4 TDI Euro 6 + infotainment de Golf 7.',
  },
  'volkswagen-polo-6': {
    year: 2021,
    preLabel: 'Non-Facelift (2018–2021)',
    flLabel: 'Facelift (2021–2026)',
    preSummary: 'Stopuri compacte pătrate, Digital Cockpit opțional, 1.0 MPI/TSI și 1.6 TDI (până în 2020).',
    flSummary: 'Bandă LED frontală, stopuri duble tip Golf 8, Digital Cockpit standard, exclusiv benzină 1.0 MPI/TSI.',
  },
  'volkswagen-tiguan-1': {
    year: 2011,
    preLabel: 'Non-Facelift (2007–2011)',
    flLabel: 'Facelift (2011–2016)',
    preSummary: 'Faruri rotunjite, 1.4 TSI Twincharger (sensibil) și 2.0 TDI 140 CP.',
    flSummary: 'Design angular tip Golf 6/Touareg, faruri LED DRL, 2.0 TDI revizuit 110/140/150/177 CP.',
  },
  'volkswagen-tiguan-2': {
    year: 2020,
    preLabel: 'Non-Facelift (2016–2020)',
    flLabel: 'Facelift (2020–2024)',
    preSummary: '1.4/1.5 TSI și 2.0 TDI 115/150/190 CP cu comenzi fizice climatizare.',
    flSummary: 'Faruri IQ.Light, siglă nouă VW, 2.0 TDI EVO Twin-Dosing și versiune eHybrid PHEV.',
  },
  'volkswagen-t-roc': {
    year: 2022,
    preLabel: 'Non-Facelift (2017–2021)',
    flLabel: 'Facelift (2022–2026)',
    preSummary: 'Bord din plastic tare criticate, 1.0 TSI 115, 1.5 TSI 150, 1.6/2.0 TDI.',
    flSummary: 'Bord moale spumat (mult îmbunătățit!), Digital Cockpit standard, bandă LED și 2.0 TDI EVO.',
  },
  'volkswagen-t-cross': {
    year: 2024,
    preLabel: 'Non-Facelift (2019–2023)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: 'Faruri halogen/LED standard, bord din plastic dur, 1.0 TSI 95/110 CP.',
    flSummary: 'Faruri IQ.Light Matrix LED, materiale bord moi, Digital Cockpit standard și 1.0 TSI 115 CP.',
  },
  'volkswagen-up': {
    year: 2016,
    preLabel: 'Non-Facelift (2012–2016)',
    flLabel: 'Facelift (2016–2023)',
    preSummary: '1.0 MPI 60/75 CP, e-up! 18,7 kWh, bare rotunjite.',
    flSummary: 'Bare restilizate cu LED DRL, apare 1.0 TSI 90 CP, e-up! primește baterie mare 32,3 kWh din 2019.',
  },
  'volkswagen-id3': {
    year: 2023,
    preLabel: 'ID.3 Pre-FL (2020–2023)',
    flLabel: 'ID.3 Facelift (2023–2026)',
    preSummary: 'Plastice interioare tari, soft inițial lent, bară față cu model fagure.',
    flSummary: 'Materiale interioare moi, ecran mai mare 12,9" cu soft ID.4.0/5.0 rapid și bară față redesenată.',
  },

  // ── BMW ──────────────────────────────────────────────────────────────────
  'bmw-seria-1-e87': {
    year: 2007,
    preLabel: 'Pre-LCI (2004–2007)',
    flLabel: 'LCI Facelift (2007–2011)',
    preSummary: 'Motoare M47 diesel (lanț în față — foarte fiabil!), interior simplu.',
    flSummary: 'Stopuri LED, interior cu materiale mai bune, trecere la motoarele N47 (lanț sensibil în spate) și N43 benzină.',
  },
  'bmw-seria-1-f20': {
    year: 2015,
    preLabel: 'Pre-LCI (2012–2015)',
    flLabel: 'LCI Facelift (2015–2019)',
    preSummary: 'Faruri mari controversate, stopuri pătrate, motoare N47 diesel și N13 benzină.',
    flSummary: 'Faruri și stopuri complet redesenate (mult mai reușite!), trecere la motoarele modulare B38/B47 (fiabilitate mult mai bună!).',
  },
  'bmw-seria-3-e46': {
    year: 2001,
    preLabel: 'Pre-FL (1998–2001)',
    flLabel: 'Facelift (2001–2006)',
    preSummary: 'Semnalizatoare orientate în jos, 320d 136 CP (pompă VP44), cutie 5 trepte.',
    flSummary: 'Semnalizatoare orientate în sus, 320d Common-Rail 150 CP (M47TU), 318d 115 CP și cutie 6 trepte din 2003.',
  },
  'bmw-seria-3-e90': {
    year: 2008,
    preLabel: 'Pre-LCI (2005–2008)',
    flLabel: 'LCI Facelift (2008–2012)',
    preSummary: 'M47 diesel 122/163 CP (fiabil!), capotă netedă, stopuri cu semnalizare albă.',
    flSummary: 'Capotă cu nervuri, stopuri full LED, iDrive CIC nou, motoare N47 (316d/318d/320d) Euro 5.',
  },
  'bmw-seria-3-f30': {
    year: 2015,
    preLabel: 'Pre-LCI (2012–2015)',
    flLabel: 'LCI Facelift (2015–2019)',
    preSummary: 'Motoare N47 diesel (lanț distribuție de verificat!) și N13/N20 benzină, faruri xenon/halogen.',
    flSummary: 'Faruri și stopuri Full LED, suspensie rafinată, trecere la motoarele B47 (316d/318d/320d) și B38/B48 — salt major de fiabilitate!',
  },
  'bmw-seria-3-g20': {
    year: 2022,
    preLabel: 'Pre-LCI (2019–2022)',
    flLabel: 'LCI Facelift (2022–2026)',
    preSummary: 'Două ecrane separate cu butoane fizice climatizare și selector cutie clasic.',
    flSummary: 'Curved Display iDrive 8/8.5, faruri redesenate fără „crestătură”, mic selector de viteze.',
  },
  'bmw-seria-5-e60': {
    year: 2007,
    preLabel: 'Pre-LCI (2003–2007)',
    flLabel: 'LCI Facelift (2007–2010)',
    preSummary: 'Motoare M47/M57 (520d 163, 525d 177, 530d 218/231 CP), selector mecanic.',
    flSummary: 'Joystick electronic cutie automată, stopuri LED, 520d trece la N47 177 CP, interior îmbunătățit.',
  },
  'bmw-seria-5-f10': {
    year: 2013,
    preLabel: 'Pre-LCI (2010–2013)',
    flLabel: 'LCI Facelift (2013–2017)',
    preSummary: '520d N47 184 CP, faruri xenon, iDrive CIC.',
    flSummary: 'Faruri LED adaptive, iDrive NBT, din 2014 520d primește motorul nou B47 190 CP (mult mai fiabil).',
  },
  'bmw-seria-5-g30': {
    year: 2020,
    preLabel: 'Pre-LCI (2017–2020)',
    flLabel: 'LCI Facelift (2020–2023)',
    preSummary: 'Faruri LED duble rotunjite, motoare B47/B48 fără sistem 48V inițial.',
    flSummary: 'Faruri LED în formă de L, stopuri 3D fumurii, sistem Mild-Hybrid 48V pe toate motoarele 4/6 cilindri.',
  },
  'bmw-x1-f48': {
    year: 2019,
    preLabel: 'Pre-LCI (2015–2019)',
    flLabel: 'LCI Facelift (2019–2022)',
    preSummary: 'Grile separate, proiectoare rotunde sub faruri, sDrive16d/18d/18i.',
    flSummary: 'Grile unite mai mari, faruri LED hexagonale, ecran central mai mare și versiune xDrive25e PHEV.',
  },
  'bmw-x3-f25': {
    year: 2014,
    preLabel: 'Pre-LCI (2011–2014)',
    flLabel: 'LCI Facelift (2014–2017)',
    preSummary: 'Motor 20d N47 184 CP (lanț de verificat!), faruri separate de grilă.',
    flSummary: 'Faruri unite cu grila, motor 20d B47 190 CP (mult mai fiabil!), iDrive NBT.',
  },

  // ── AUDI ─────────────────────────────────────────────────────────────────
  'audi-a1-8x': {
    year: 2015,
    preLabel: 'Non-Facelift (2010–2014)',
    flLabel: 'Facelift (2015–2018)',
    preSummary: '1.2 TFSI (lanț EA111) și 1.6 TDI 90/105 CP Euro 5.',
    flSummary: 'Faruri mai ascuțite, 1.0 TFSI 95 CP, 1.4 TFSI 125 CP și 1.4/1.6 TDI Euro 6.',
  },
  'audi-a3-8p': {
    year: 2008,
    preLabel: 'Pre-FL (2003–2008)',
    flLabel: 'Facelift (2008–2012)',
    preSummary: '1.6 MPI 102 CP, 1.9 TDI PD 105 CP, 2.0 TDI PD (140/170 CP).',
    flSummary: 'Faruri cu LED DRL, trecere la Common-Rail (1.6 TDI 90/105, 2.0 TDI CR 140) și 1.2/1.4 TFSI.',
  },
  'audi-a3-8v': {
    year: 2016,
    preLabel: 'Non-Facelift (2013–2016)',
    flLabel: 'Facelift (2016–2020)',
    preSummary: 'Faruri drepte, 1.2 TFSI 105/110, 1.4 TFSI, 1.6 TDI 105/110 CP.',
    flSummary: 'Faruri „zimțate” tip A4 B9, Virtual Cockpit disponibil, apar 1.0 TFSI 115, 1.5 TFSI 150 și 1.6 TDI 116 CP.',
  },
  'audi-a3-8y': {
    year: 2024,
    preLabel: 'Non-Facelift (2020–2024)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: '30 TFSI (1.0 110 CP), 35 TFSI (1.5 150 CP), 30/35 TDI.',
    flSummary: 'Grilă mai plată, semnături LED configurabile, 30 TFSI trece la 1.5 116 CP, apare versiunea allstreet.',
  },
  'audi-a4-b8': {
    year: 2011,
    preLabel: 'B8 Pre-FL (2008–2011)',
    flLabel: 'B8.5 Facelift (2011–2015)',
    preSummary: 'Faruri cu LED punctat; 1.8/2.0 TFSI EA888 Gen2 (consum mare de ulei!), 2.0 TDI 120/143 CP.',
    flSummary: 'Faruri LED bandă continuă, volan nou, 1.8 TFSI Gen3 170 CP (rezolvă consumul de ulei!) și 2.0 TDI 136/150/177 CP.',
  },
  'audi-a4-b9': {
    year: 2019,
    preLabel: 'B9 Pre-FL (2015–2019)',
    flLabel: 'B9.5 Facelift (2019–2024)',
    preSummary: 'MMI cu rotiță fizică pe consolă, 1.4 TFSI 150, 2.0 TDI 122/150/190 CP.',
    flSummary: 'Ecran tactil MMI 10,1" (dispare rotița), bare și faruri noi, Mild-Hybrid 12V pe 35 TFSI / 35 TDI.',
  },
  'audi-a5-b8': {
    year: 2011,
    preLabel: 'B8 Pre-FL (2007–2011)',
    flLabel: 'B8.5 Facelift (2011–2016)',
    preSummary: 'Faruri LED punctate, 1.8/2.0 TFSI EA888 Gen2 cu risc consum ulei, 2.0 TDI 170 CP.',
    flSummary: 'Faruri LED continue, 1.8 TFSI 170 CP Gen3 mult mai fiabil, 2.0 TDI 136/150/177/190 CP.',
  },
  'audi-a6-c6': {
    year: 2008,
    preLabel: 'Pre-FL (2004–2008)',
    flLabel: 'Facelift (2008–2011)',
    preSummary: '2.0 TDI PD 140 CP (ax pompă ulei sensibil), stopuri pătrate.',
    flSummary: 'Faruri cu LED DRL, stopuri LED alungite, 2.0 TDI Common-Rail 136/170 CP (mult mai rafinat și fiabil).',
  },
  'audi-a6-c7': {
    year: 2014,
    preLabel: 'Pre-FL (2011–2014)',
    flLabel: 'Facelift (2014–2018)',
    preSummary: '2.0 TDI 177 CP, cutie Multitronic pe tracțiune față.',
    flSummary: 'Faruri Matrix LED, S tronic înlocuiește Multitronic, 2.0 TDI Ultra 150/190 CP Euro 6.',
  },
  'audi-q3-8u': {
    year: 2015,
    preLabel: 'Pre-FL (2011–2014)',
    flLabel: 'Facelift (2015–2018)',
    preSummary: 'Grilă separată de faruri, 2.0 TDI 140/177 CP Euro 5.',
    flSummary: 'Grilă 3D unită cu farurile xenon/LED, 1.4 TFSI 150 CP și 2.0 TDI 120/150/184 CP Euro 6.',
  },
  'audi-q5-8r': {
    year: 2012,
    preLabel: 'Pre-FL (2008–2012)',
    flLabel: 'Facelift (2012–2017)',
    preSummary: '2.0 TFSI EA888 Gen2 (consum ulei), 2.0 TDI 143/170 CP.',
    flSummary: 'Faruri LED continue, 2.0 TDI 150/177/190 CP, 2.0 TFSI Gen3 revizuit.',
  },

  // ── MERCEDES-BENZ ────────────────────────────────────────────────────────
  'mercedes-clasa-a-w176': {
    year: 2015,
    preLabel: 'Pre-FL (2013–2015)',
    flLabel: 'Facelift (2015–2018)',
    preSummary: 'Suspensie foarte rigidă, ecran 5,8", A 180 CDI (1.5 Renault) / A 180.',
    flSummary: 'Suspensie mai confortabilă, faruri LED High Performance, Apple CarPlay, denumire nouă A 160 d / A 180 d.',
  },
  'mercedes-clasa-a-w177': {
    year: 2023,
    preLabel: 'Pre-FL (2018–2022)',
    flLabel: 'Facelift (2023–2026)',
    preSummary: 'MBUX Gen1 cu touchpad pe consola centrală, A 180 d 1.5 (până 2020) și 2.0.',
    flSummary: 'MBUX Gen2 fără touchpad, volan nou, Mild-Hybrid 48V pe benzină, faruri LED revizuite.',
  },
  'mercedes-clasa-c-w204': {
    year: 2011,
    preLabel: 'Pre-FL (2007–2011)',
    flLabel: 'Facelift (2011–2014)',
    preSummary: 'Bord cu ecran retractabil, materiale mai dure, primele OM651 cu injectoare Delphi.',
    flSummary: 'Interior complet nou (calitate mult superioară!), faruri cu LED în C, cutie 7G-Tronic Plus și OM651 îmbunătățit.',
  },
  'mercedes-clasa-c-w205': {
    year: 2018,
    preLabel: 'Pre-FL (2014–2018)',
    flLabel: 'Facelift (2018–2021)',
    preSummary: 'Ceasuri analogice, C 180 d (1.6 Renault), C 220 d 170 CP (2.1 OM651), cutie 7G-Tronic.',
    flSummary: 'Ceasuri digitale 12,3", Multibeam LED, motoare noi OM654 (1.6 160 CP / 2.0 194 CP) + cutie 9G-Tronic.',
  },
  'mercedes-clasa-e-w212': {
    year: 2013,
    preLabel: 'Pre-FL 4 Faruri (2009–2013)',
    flLabel: 'Facelift (2013–2016)',
    preSummary: 'Cele 4 faruri separate distincte, aripi spate tip Ponton, OM651 Euro 5.',
    flSummary: 'Faruri dintr-o singură bucată Full LED, interior revizuit cu ceas analogic, sisteme asistență de Clasa S și Euro 6.',
  },
  'mercedes-e-w211': {
    year: 2006,
    preLabel: 'Pre-FL SBC (2002–2006)',
    flLabel: 'Facelift (2006–2009)',
    preSummary: 'Sistem frânare electro-hidraulic SBC (costisitor la înlocuire!), grilă rotunjită.',
    flSummary: 'Eliminarea sistemului SBC (frâne clasice fiabile!), 2.000 de componente revizuite, 220 CDI urcă la 170 CP.',
  },
  'mercedes-cla-c117': {
    year: 2016,
    preLabel: 'Pre-FL (2013–2016)',
    flLabel: 'Facelift (2016–2019)',
    preSummary: 'Bi-xenon, ecran 7" gros, CLA 180 / 180 CDI.',
    flSummary: 'Faruri LED High Performance, ecran subțire 8" cu Apple CarPlay, bare sport redesenate.',
  },

  // ── OPEL ─────────────────────────────────────────────────────────────────
  'opel-astra-j': {
    year: 2012,
    preLabel: 'Pre-FL (2010–2012)',
    flLabel: 'Facelift (2012–2015)',
    preSummary: 'Motoare diesel 1.7 CDTI Isuzu (zgomotos) și 1.4/1.6 aspirat.',
    flSummary: 'Bară față redesenată, din 2014 apare excelentul 1.6 CDTI „Whisper Diesel” 110/136 CP Euro 6.',
  },
  'opel-astra-k': {
    year: 2019,
    preLabel: 'Pre-FL (2016–2019)',
    flLabel: 'Facelift (2019–2021)',
    preSummary: 'Motoare GM 4 cilindri: 1.4 100, 1.4 Turbo 125/150, 1.6 CDTI 110/136 CP.',
    flSummary: 'Grilă 3D activă, instrumentar digital parțial, motoare noi în 3 cilindri 1.2 Turbo (110/130/145 CP) și 1.5 Diesel (105/122 CP).',
  },
  'opel-corsa-d': {
    year: 2011,
    preLabel: 'Pre-FL (2006–2010)',
    flLabel: 'Facelift (2011–2014)',
    preSummary: 'Faruri simple fără „aripă”, 1.2 80 CP / 1.4 90 CP Euro 4.',
    flSummary: 'Faruri tip „ochi de vultur” cu DRL, grilă nouă, motoare Euro 5 (1.2 85 CP, 1.4 100 CP, 1.3 CDTI 75/95 CP).',
  },
  'opel-corsa-f': {
    year: 2023,
    preLabel: 'Pre-FL (2019–2023)',
    flLabel: 'Facelift Vizor (2023–2026)',
    preSummary: 'Grilă clasică, 1.2 PureTech (curea în ulei — de verificat!), 1.5 Diesel, Corsa-e 136 CP.',
    flSummary: 'Parte frontală Opel Vizor neagră, versiuni 1.2 Hybrid 48V (distribuție pe lanț!) și Corsa Electric 156 CP.',
  },
  'opel-insignia-a': {
    year: 2013,
    preLabel: 'Pre-FL (2009–2013)',
    flLabel: 'Facelift (2013–2017)',
    preSummary: 'Consolă centrală cu zeci de butoane, 2.0 CDTI 130/160 CP (garnitură sorb ulei sensibilă).',
    flSummary: 'Consolă curată cu ecran IntelliLink, grilă mai lată, motoare noi 1.6 CDTI 136 CP și 2.0 CDTI 170 CP Euro 6.',
  },
  'opel-insignia-b': {
    year: 2020,
    preLabel: 'Pre-FL (2017–2020)',
    flLabel: 'Facelift (2020–2022)',
    preSummary: '1.5 Turbo 140/165 CP, 1.6 CDTI 136 CP, 2.0 CDTI 170 CP.',
    flSummary: 'Faruri Pixel LED (84 elemente), motoare noi 1.5 Diesel 122 CP și 2.0 Diesel 174 CP.',
  },
  'opel-mokka-a': {
    year: 2016,
    preLabel: 'Mokka Pre-FL (2012–2016)',
    flLabel: 'Mokka X Facelift (2016–2019)',
    preSummary: 'Consolă cu multe butoane tip Astra J, 1.6 aspirat / 1.4 Turbo / 1.7 CDTI.',
    flSummary: 'Redenumit Mokka X, interior complet nou cu ecran 7–8", faruri LED și 1.6 CDTI 110/136 CP.',
  },

  // ── FORD ─────────────────────────────────────────────────────────────────
  'ford-focus-2': {
    year: 2008,
    preLabel: 'Focus II Pre-FL (2005–2007)',
    flLabel: 'Focus II Facelift (2008–2011)',
    preSummary: 'Faruri rectangulare simple, interior sobru, 1.6 100 CP și 1.6/1.8 TDCi.',
    flSummary: 'Design Kinetic cu faruri alungite spre spate, bord redesenat, ceasuri cu afișaj roșu/alb și motoare Euro 5.',
  },
  'ford-focus-3': {
    year: 2014,
    preLabel: 'Focus III Pre-FL (2011–2014)',
    flLabel: 'Focus III Facelift (2014–2018)',
    preSummary: 'Bară față cu 3 grile triunghiulare, consolă aglomerată cu butoane, 1.6 TDCi 95/115 CP.',
    flSummary: 'Grilă trapezoidală „Aston Martin”, interior mult simplificat cu SYNC 2/3, 1.5 TDCi 95/120 CP (înlocuiește 1.6 TDCi).',
  },
  'ford-focus-4': {
    year: 2022,
    preLabel: 'Focus IV Pre-FL (2018–2021)',
    flLabel: 'Focus IV Facelift (2022–2025)',
    preSummary: 'Ecran 8" SYNC 3, butoane fizice climatizare, 1.0 EcoBoost (lanț!) și 1.5 EcoBlue.',
    flSummary: 'Ecran uriaș 13,2" SYNC 4, faruri LED standard, logo mutat pe grilă, Mild-Hybrid 48V 125/155 CP.',
  },
  'ford-fiesta-6': {
    year: 2005,
    preLabel: 'Pre-FL (2002–2005)',
    flLabel: 'Facelift (2005–2008)',
    preSummary: 'Faruri simple, bord plastic tare monocolor, 1.25 / 1.4 benzină și 1.4 TDCi.',
    flSummary: 'Faruri cu semnalizatoare „bulboase”, bord moale bicolore, stopuri noi.',
  },
  'ford-fiesta': {
    year: 2013,
    preLabel: 'Fiesta VII Pre-FL (2009–2012)',
    flLabel: 'Fiesta VII Facelift (2013–2017)',
    preSummary: 'Grilă inferioară mare, motoare aspirate 1.25/1.4 și diesel 1.4/1.6 TDCi.',
    flSummary: 'Grilă cromată „Aston Martin”, SYNC, apar 1.0 EcoBoost 100/125 și 1.5 TDCi 75/95 CP.',
  },
  'ford-fiesta-8': {
    year: 2022,
    preLabel: 'Pre-FL (2018–2021)',
    flLabel: 'Facelift (2022–2023)',
    preSummary: 'Siglă pe capotă, faruri halogen/LED, 1.1 75/85 CP, 1.0 EcoBoost și 1.5 TDCi.',
    flSummary: 'Siglă pe grilă, faruri Matrix LED, instrumentar digital 12,3", exclusiv 1.0 EcoBoost MHEV.',
  },
  'ford-mondeo-4': {
    year: 2010,
    preLabel: 'Pre-FL (2007–2010)',
    flLabel: 'Facelift (2010–2014)',
    preSummary: 'Faruri fără LED DRL, 1.6/2.0 benzină și 1.8/2.0 TDCi 140 CP.',
    flSummary: 'LED DRL în bară, stopuri LED, motoare EcoBoost și 2.0 TDCi 140/163 CP Euro 5.',
  },
  'ford-mondeo-5': {
    year: 2019,
    preLabel: 'Pre-FL (2015–2018)',
    flLabel: 'Facelift (2019–2022)',
    preSummary: '2.0 TDCi 150/180 CP, cutie PowerShift (sensibilă!), SYNC 2/3.',
    flSummary: '2.0 EcoBlue 150/190 CP cu cutie automată clasică 8 trepte (convertizor, mult mai fiabilă!) și Hybrid disponibil pe Turnier.',
  },
  'ford-kuga-2': {
    year: 2016,
    preLabel: 'Pre-FL (2013–2016)',
    flLabel: 'Facelift (2016–2019)',
    preSummary: 'Consolă cu multe butoane tip Focus 3 Pre-FL, 1.6 EcoBoost și 2.0 TDCi.',
    flSummary: 'Grilă hexagonală mare, SYNC 3 tactil 8", 1.5 EcoBoost și 1.5/2.0 TDCi Euro 6.',
  },
  'ford-kuga-3': {
    year: 2024,
    preLabel: 'Pre-FL (2020–2023)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: 'Ecran 8" SYNC 3, 1.5 EcoBoost, 1.5/2.0 EcoBlue și 2.5 FHEV/PHEV.',
    flSummary: 'Bandă LED frontală, ecran 13,2" SYNC 4, eliminarea dieselului, versiune Active.',
  },
  'ford-puma': {
    year: 2024,
    preLabel: 'Pre-FL (2020–2023)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: 'Ecran 8" SYNC 3, butoane fizice climatizare, 1.0 EcoBoost MHEV 125/155 CP.',
    flSummary: 'Bord complet redesenat cu ecran 12" SYNC 4, faruri cu semnătură nouă LED, siglă pe grilă.',
  },

  // ── RENAULT ──────────────────────────────────────────────────────────────
  'renault-clio-3': {
    year: 2009,
    preLabel: 'Phase I (2005–2009)',
    flLabel: 'Phase II Facelift (2009–2012)',
    preSummary: 'Grile laterale lângă emblemă, 1.2 16V 75 CP și 1.5 dCi 70/85 CP.',
    flSummary: 'Parte frontală simplificată (grilă joasă largă), navigație TomTom integrată, 1.5 dCi Euro 5 (75/90 CP).',
  },
  'renault-clio-4': {
    year: 2016,
    preLabel: 'Phase I (2012–2016)',
    flLabel: 'Phase II Facelift (2016–2019)',
    preSummary: 'LED DRL în grilă, plastice lucioase la interior, 1.2 16V 75 / 0.9 TCe / 1.5 dCi.',
    flSummary: 'Faruri Full LED Pure Vision (semnătură C), materiale interioare îmbunătățite, 0.9 TCe 75/90 și 1.5 dCi 75/90/110 CP.',
  },
  'renault-clio-5': {
    year: 2023,
    preLabel: 'Phase I (2019–2023)',
    flLabel: 'Phase II Facelift (2023–2026)',
    preSummary: 'Faruri cu semnătură C, logo clasic, 1.0 SCe/TCe, 1.5 Blue dCi și E-Tech 140.',
    flSummary: 'Parte frontală agresivă cu DRL bumerang, logo nou Nouvel’R, versiune Esprit Alpine și E-Tech 145.',
  },
  'renault-megane-2': {
    year: 2006,
    preLabel: 'Phase I (2003–2005)',
    flLabel: 'Phase II Facelift (2006–2009)',
    preSummary: 'Probleme electronice mai frecvente (card, geamuri), 1.5 dCi 82/101 CP (pompă Delphi sensibilă).',
    flSummary: 'Grilă în V, faruri cu lupă, electronică stabilizată și 1.5 dCi 86/106 CP (injecție Siemens/Continental mult mai fiabilă!).',
  },
  'renault-megane-3': {
    year: 2014,
    preLabel: 'Phase I & II (2009–2013)',
    flLabel: 'Phase III Facelift (2014–2016)',
    preSummary: 'Siglă mică pe capotă, 1.6 16V K4M, 1.5 dCi 90/110 CP, 1.4 TCe.',
    flSummary: 'Siglă mare pe grilă neagră tip Clio 4, R-Link, 1.5 dCi 95/110 CP Euro 5/6 și 1.2 TCe (atenție consum ulei!).',
  },
  'renault-megane-4': {
    year: 2020,
    preLabel: 'Phase I (2016–2020)',
    flLabel: 'Phase II Facelift (2020–2024)',
    preSummary: 'R-Link 2, 1.2 TCe (până 2018 — sensibil!), 1.5 dCi 110, din 2018 1.3 TCe excelent.',
    flSummary: 'Sistem Easy Link rapid, ceasuri digitale 10,2", Full LED standard, 1.3 TCe 140, 1.5 Blue dCi 115 și E-Tech PHEV.',
  },
  'renault-captur-1': {
    year: 2017,
    preLabel: 'Phase I (2013–2017)',
    flLabel: 'Phase II Facelift (2017–2019)',
    preSummary: 'Plastice interioare tari, 0.9 TCe 90, 1.2 TCe 120, 1.5 dCi 90.',
    flSummary: 'Semnătură LED C-Shape, plastice bord mai bune, 1.3 TCe 130/150 din 2018.',
  },
  'renault-captur-2': {
    year: 2024,
    preLabel: 'Phase I (2020–2024)',
    flLabel: 'Phase II Facelift (2024–2026)',
    preSummary: 'Design rotunjit cu C-Shape, Easy Link, 1.0 TCe, 1.3 TCe, E-Tech 145.',
    flSummary: 'Parte frontală complet nouă stil Scenic/Clio 5, OpenR Link cu Google integrat.',
  },

  // ── PEUGEOT & CITROËN ────────────────────────────────────────────────────
  'peugeot-208-1': {
    year: 2015,
    preLabel: 'Phase I (2012–2015)',
    flLabel: 'Phase II Facelift (2015–2019)',
    preSummary: '1.0/1.2 VTi 68/82 CP, 1.4/1.6 HDi Euro 5.',
    flSummary: 'Stopuri LED cu 3 gheare, grilă 3D, Apple CarPlay, 1.2 PureTech și 1.6 BlueHDi Euro 6.',
  },
  'peugeot-208-2': {
    year: 2023,
    preLabel: 'Phase I (2019–2023)',
    flLabel: 'Phase II Facelift (2023–2026)',
    preSummary: '1 „colț” LED pe bară, 1.2 PureTech (curea în ulei!), 1.5 BlueHDi, e-208 136 CP.',
    flSummary: '3 gheare LED pe bară, noua emblemă Peugeot, 1.2 Hybrid 100/136 CP (distribuție pe lanț!) și e-208 156 CP.',
  },
  'peugeot-308-2': {
    year: 2017,
    preLabel: 'Phase I (2014–2017)',
    flLabel: 'Phase II Facelift (2017–2021)',
    preSummary: 'Logo pe capotă, 1.6 BlueHDi 100/120 CP (foarte fiabil!), cutie EAT6.',
    flSummary: 'Logo mutat pe grilă, cutie automată EAT8, apare 1.5 BlueHDi 130 CP (atenție lanț 7 mm la primele loturi!).',
  },
  'peugeot-2008-1': {
    year: 2016,
    preLabel: 'Phase I (2013–2016)',
    flLabel: 'Phase II Facelift (2016–2019)',
    preSummary: 'Grilă orizontală, aspect de break ridicat, 1.2 VTi și 1.6 e-HDi.',
    flSummary: 'Grilă verticală SUV, protecții aripi negre, Apple CarPlay, 1.6 BlueHDi Euro 6.',
  },
  'peugeot-2008-2': {
    year: 2023,
    preLabel: 'Phase I (2020–2023)',
    flLabel: 'Phase II Facelift (2023–2026)',
    preSummary: 'Un colț LED vertical, 1.2 PureTech (curea), 1.5 BlueHDi, e-2008 136 CP.',
    flSummary: '3 gheare LED, ecran 10" standard, Hybrid 48V pe lanț și e-2008 156 CP (54 kWh).',
  },
  'peugeot-3008-2': {
    year: 2020,
    preLabel: 'Phase I (2016–2020)',
    flLabel: 'Phase II Facelift (2020–2024)',
    preSummary: 'Grilă cu ramă cromată, 1.6/1.5 BlueHDi, 1.2 PureTech, 1.6 THP.',
    flSummary: 'Grilă fără ramă și colți LED verticali, ecran 10", night vision, versiuni Hybrid 225/300 și 1.2 Hybrid 136.',
  },
  'peugeot-508-1': {
    year: 2014,
    preLabel: 'Phase I (2011–2014)',
    flLabel: 'Phase II Facelift (2014–2018)',
    preSummary: 'Faruri rotunjite, logo pe capotă, 1.6 e-HDi 112/115 și 2.0 HDi 140/163 CP.',
    flSummary: 'Grilă verticală nouă, faruri Full LED, ecran tactil 7", motoare BlueHDi 120/150/180 CP Euro 6.',
  },
  'citroen-c3-3': {
    year: 2020,
    preLabel: 'Phase I (2016–2020)',
    flLabel: 'Phase II Facelift (2020–2024)',
    preSummary: 'Airbump-uri clasice, scaune standard, 1.2 PureTech 68/82/110 și 1.6 BlueHDi.',
    flSummary: 'Faruri LED standard, scaune ultra-confort Advanced Comfort, 1.5 BlueHDi 100 CP.',
  },
  'citroen-c5-aircross': {
    year: 2022,
    preLabel: 'Phase I (2018–2022)',
    flLabel: 'Phase II Facelift (2022–2026)',
    preSummary: 'Faruri duble rotunjite, ecran 8", 1.2 PureTech / 1.5 BlueHDi.',
    flSummary: 'Faruri unite cu semnătură în V, ecran nou 10", scaune Advanced Comfort Gen2, Hybrid 136.',
  },

  // ── SEAT, FIAT, ALFA, VOLVO ──────────────────────────────────────────────
  'seat-ibiza-4': {
    year: 2012,
    preLabel: 'Pre-FL (2008–2012)',
    flLabel: 'Facelift (2012–2017)',
    preSummary: '1.2/1.4 MPI, 1.2 TSI EA111, 1.6 TDI.',
    flSummary: 'Faruri LED ascuțite; din 2015 (FL2) primește interior nou cu Full Link și motoare 1.0 MPI/TSI + 1.4 TDI Euro 6.',
  },
  'seat-ibiza-5': {
    year: 2021,
    preLabel: 'Pre-FL (2017–2021)',
    flLabel: 'Facelift (2021–2026)',
    preSummary: 'Bord din plastic tare, ecran integrat 6,5–8", 1.0 MPI/TSI și 1.6 TDI (până 2020).',
    flSummary: 'Bord moale complet redesenat, ecran flotant 8,25–9,2", faruri LED standard.',
  },
  'seat-leon-3': {
    year: 2017,
    preLabel: 'Pre-FL (2013–2016)',
    flLabel: 'Facelift (2017–2020)',
    preSummary: 'Frână de mână manuală, 1.2 TSI 105/110, 1.4 TSI, 1.6 TDI 105/110 CP.',
    flSummary: 'Frână de parcare electrică, ecran 8" fără butoane, Digital Cockpit (2018+), 1.0 TSI 115, 1.5 TSI 130/150 și 1.6 TDI 115.',
  },
  'seat-arona': {
    year: 2021,
    preLabel: 'Pre-FL (2017–2021)',
    flLabel: 'Facelift (2021–2026)',
    preSummary: 'Bord plastic tare, 1.0 TSI 95/115 și 1.6 TDI 95 CP.',
    flSummary: 'Bord moale nou cu aeratoare iluminate, ecran flotant, proiectoare rotunde Xperience.',
  },
  'seat-ateca': {
    year: 2020,
    preLabel: 'Pre-FL (2016–2020)',
    flLabel: 'Facelift (2020–2026)',
    preSummary: 'Grilă mică, 1.0 TSI 115, 1.4/1.5 TSI, 1.6 TDI 115 și 2.0 TDI 150.',
    flSummary: 'Grilă hexagonală tip Tarraco, ecran 9,2", 2.0 TDI EVO 115/150 CP (elimină 1.6 TDI).',
  },
  'fiat-tipo': {
    year: 2021,
    preLabel: 'Pre-FL (2016–2020)',
    flLabel: 'Facelift (2021–2026)',
    preSummary: '1.4 95 CP aspirat (excelent pe GPL!), 1.3/1.6 MultiJet, logo clasic roșu.',
    flSummary: 'Inscripție mare FIAT pe grilă, ceasuri digitale 7", ecran 10,25", 1.0 T3 100 CP și 1.5 Hybrid 130 CP.',
  },
  'alfa-romeo-giulietta': {
    year: 2016,
    preLabel: 'Pre-FL (2010–2015)',
    flLabel: 'Facelift (2016–2020)',
    preSummary: 'Grilă cu bare cromate orizontale, 1.4 TB / MultiAir și 1.6/2.0 JTDm Euro 5.',
    flSummary: 'Grilă tip fagure ca Giulia, sistem Uconnect Live, 1.6 JTDm 120 CP Euro 6 (opțional TCT).',
  },
  'alfa-romeo-giulia': {
    year: 2020,
    preLabel: 'Pre-FL (2016–2019)',
    flLabel: 'Facelift MY20 / MY23 (2020–2026)',
    preSummary: 'Ecran ne-tactil, consolă centrală plastică, primele revizii software.',
    flSummary: 'Ecran tactil 8,8", interior finisat superior, iar din 2023 faruri Matrix LED 3+3 și ceasuri digitale.',
  },
  'volvo-v40': {
    year: 2016,
    preLabel: 'Pre-FL (2013–2016)',
    flLabel: 'Facelift Thor’s Hammer (2016–2019)',
    preSummary: 'Faruri xenon clasice, D2 1.6 PSA (până 2015) și 2.0 VEA din 2015.',
    flSummary: 'Faruri LED „Ciocanul lui Thor”, grilă nouă, exclusiv motoare Volvo 2.0 VEA (D2 120 / T2 122 CP).',
  },
  'volvo-s60-2': {
    year: 2013,
    preLabel: 'Pre-FL (2010–2013)',
    flLabel: 'Facelift (2013–2018)',
    preSummary: 'Faruri duble cu DRL separat, motoare 5 cilindri D3/D4/D5.',
    flSummary: 'Faruri integrate dintr-o bucată, ceasuri digitale TFT, motoare noi 2.0 Drive-E (D2/D3/D4).',
  },

  // ── TOYOTA, HYUNDAI, KIA, MAZDA, HONDA, NISSAN, SUZUKI ──────────────────
  'toyota-yaris-3': {
    year: 2014,
    preLabel: 'Pre-FL (2011–2014)',
    flLabel: 'Facelift X-Face (2014–2020)',
    preSummary: 'Parte frontală simplă orizontală, 1.0 / 1.33 VVT-i, 1.4 D-4D, 1.5 Hybrid.',
    flSummary: 'Design frontal în X, antifonare și suspensie mult îmbunătățite; din 2017 (FL2) 1.5 VVT-iE 111 CP înlocuiește 1.33.',
  },
  'toyota-auris-2': {
    year: 2015,
    preLabel: 'Pre-FL (2013–2015)',
    flLabel: 'Facelift (2015–2018)',
    preSummary: 'Bord vertical, 1.33 / 1.6 Valvematic, 1.4 D-4D, 1.8 Hybrid.',
    flSummary: 'Faruri LED, Toyota Safety Sense, interior mult mai finisat, apare 1.2 Turbo 116 CP și 1.6 D-4D BMW.',
  },
  'toyota-corolla-12': {
    year: 2023,
    preLabel: 'Pre-FL Hybrid Gen4 (2019–2022)',
    flLabel: 'Facelift Hybrid Gen5 (2023–2026)',
    preSummary: '1.8 Hybrid 122 CP și 2.0 Hybrid 184 CP (baterie NiMH/Li-Ion Gen4), infotainment clasic cu butoane.',
    flSummary: 'Sistem Hybrid Gen5 mai rapid și mai silențios: 1.8 urcă la 140 CP, 2.0 la 196 CP + instrumentar digital 12,3" și ecran 10,5".',
  },
  'toyota-c-hr-1': {
    year: 2020,
    preLabel: 'Pre-FL (2016–2019)',
    flLabel: 'Facelift (2020–2023)',
    preSummary: 'Doar 1.2 Turbo și 1.8 Hybrid 122 CP, fără Apple CarPlay inițial.',
    flSummary: 'Apple CarPlay/Android Auto standard, faruri LED redesenate, apare 2.0 Hybrid 184 CP.',
  },
  'toyota-avensis-t27': {
    year: 2015,
    preLabel: 'Pre-FL & FL1 (2009–2015)',
    flLabel: 'Facelift Major (2015–2018)',
    preSummary: 'Motoare 1.6/1.8 Valvematic și 2.0 D-4D Toyota (124/126 CP).',
    flSummary: 'Parte frontală nouă LED, Toyota Safety Sense, interior modernizat, diesel 1.6/2.0 D-4D de origine BMW.',
  },
  'hyundai-i20-2': {
    year: 2018,
    preLabel: 'Pre-FL (2014–2018)',
    flLabel: 'Facelift (2018–2020)',
    preSummary: '1.25 75/84 CP, 1.4 100 CP, 1.1/1.4 CRDi, bară spate cu număr pe hayon.',
    flSummary: 'Grilă Cascading, ecran 7" cu CarPlay, 1.0 T-GDI 100 CP (opțional 7DCT), eliminarea dieselului.',
  },
  'hyundai-i30-2': {
    year: 2015,
    preLabel: 'Pre-FL (2012–2014)',
    flLabel: 'Facelift (2015–2017)',
    preSummary: '1.4/1.6 MPI & GDI, 1.6 CRDi 110/128 CP Euro 5.',
    flSummary: 'Grilă hexagonală cromată, cutie 7DCT nouă, 1.6 CRDi 110/136 CP Euro 6 și versiune 1.6 T-GDI Turbo.',
  },
  'hyundai-i30': {
    year: 2020,
    preLabel: 'i30 PD Pre-FL (2017–2020)',
    flLabel: 'i30 PD Facelift (2020–2026)',
    preSummary: '1.4 MPI 100 CP, 1.0 T-GDI 120, 1.4 T-GDI 140, 1.6 CRDi 115/136 CP.',
    flSummary: 'Faruri LED în V, ecran 10,25", motoare noi 1.5 DPI 110 CP (aspirat simplu, foarte fiabil!) și 1.5 T-GDI 48V.',
  },
  'hyundai-kona-1': {
    year: 2021,
    preLabel: 'Pre-FL (2017–2020)',
    flLabel: 'Facelift (2021–2023)',
    preSummary: 'Protecții groase de plastic, 1.0 T-GDI 120, 1.6 T-GDI 177, Hybrid & Electric.',
    flSummary: 'Parte frontală mai fină, instrumentar digital 10,25", 1.6 T-GDI 198 CP și N Line.',
  },
  'hyundai-tucson-3': {
    year: 2018,
    preLabel: 'Pre-FL (2015–2018)',
    flLabel: 'Facelift (2018–2020)',
    preSummary: 'Ecran integrat în bord, 1.6 GDI/T-GDI, 1.7 CRDi și 2.0 CRDi.',
    flSummary: 'Ecran flotant 8", faruri Full LED, 1.6 CRDi Smartstream înlocuiește 1.7 CRDi + Mild-Hybrid 48V pe 2.0 CRDi.',
  },
  'hyundai-tucson-4': {
    year: 2024,
    preLabel: 'Pre-FL (2021–2024)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: 'Consolă centrală lucios-neagră cu comenzi tactile, două ecrane 10,25".',
    flSummary: 'Bord panoramic curbat 2×12,3" (tip Ioniq 5), revin rotițe fizice de climatizare, selector la volan.',
  },
  'kia-ceed-2': {
    year: 2015,
    preLabel: 'Pre-FL (2012–2015)',
    flLabel: 'Facelift (2015–2018)',
    preSummary: '1.4/1.6 aspirat & GDI, 1.6 CRDi 128 CP Euro 5.',
    flSummary: 'Apare 1.0 T-GDI 100/120 CP, 1.6 CRDi urcă la 136 CP Euro 6 cu cutie 7DCT, versiune GT Line.',
  },
  'kia-ceed': {
    year: 2021,
    preLabel: 'Ceed CD Pre-FL (2018–2021)',
    flLabel: 'Ceed CD Facelift (2021–2026)',
    preSummary: 'Siglă ovală veche Kia, 1.4 MPI/T-GDI și 1.6 CRDi 115/136 CP.',
    flSummary: 'Noua emblemă KIA, faruri LED cu 3 săgeți, ceasuri digitale 12,3", 1.5 T-GDI 140/160 CP înlocuiește 1.4 T-GDI.',
  },
  'kia-sportage-4': {
    year: 2018,
    preLabel: 'Pre-FL (2016–2018)',
    flLabel: 'Facelift (2018–2021)',
    preSummary: '1.6 GDI/T-GDI, 1.7 CRDi 115/141 CP și 2.0 CRDi.',
    flSummary: 'Faruri LED 4 puncte, stopuri redesenate, 1.6 CRDi 115/136 CP înlocuiește 1.7 CRDi + 2.0 CRDi 48V.',
  },
  'kia-niro-1': {
    year: 2019,
    preLabel: 'Pre-FL (2016–2019)',
    flLabel: 'Facelift (2019–2022)',
    preSummary: 'Ecran 7–8", frână de parcare la picior, 1.6 GDI Hybrid/PHEV.',
    flSummary: 'Ecran 10,25", frână electrică + Auto Hold, padele pe volan, faruri duble cu DRL săgeată.',
  },
  'mazda-6-gj': {
    year: 2018,
    preLabel: 'Pre-FL & FL1 (2013–2017)',
    flLabel: 'Facelift Major (2018–2023)',
    preSummary: '2.0/2.5 Skyactiv-G fiabile; 2.2 Skyactiv-D cu probleme de diluție ulei/arbore cu came.',
    flSummary: 'Grilă 3D, interior luxos de nivel premium, antifonare excelentă, 2.0/2.5 Skyactiv-G cu dezactivare cilindri.',
  },
  'mazda-cx-5-2': {
    year: 2022,
    preLabel: 'Pre-FL (2017–2021)',
    flLabel: 'Facelift (2022–2026)',
    preSummary: 'Faruri LED cu semnătură rotundă, ecran 7–8", 2.0/2.5 Skyactiv-G & 2.2 D.',
    flSummary: 'Faruri LED duble în L, ecran 10,25", suspensie confortabilă revizuită, 2.0 e-Skyactiv G MHEV.',
  },
  'nissan-qashqai-j11': {
    year: 2017,
    preLabel: 'Pre-FL (2014–2017)',
    flLabel: 'Facelift (2017–2021)',
    preSummary: '1.2 DIG-T (consum ulei sensibil!), 1.5 dCi 110 CP, 1.6 dCi 130 CP.',
    flSummary: 'Grilă V-Motion mare, volan sport, antifonare mai bună; din 2018 apare excelentul 1.3 DIG-T 140/160 CP și 1.5 dCi 115.',
  },
  'nissan-qashqai-j12': {
    year: 2024,
    preLabel: 'Pre-FL (2021–2024)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: 'Grilă V-Motion cromată, 1.3 MHEV 140/158 CP și e-POWER 190 CP.',
    flSummary: 'Grilă tip armură inspirată de samurai, Google Built-In nativ, camere 360° 3D.',
  },
  'suzuki-vitara': {
    year: 2018,
    preLabel: 'Pre-FL (2015–2018)',
    flLabel: 'Facelift & Hybrid (2018–2026)',
    preSummary: '1.6 VVT 120 CP aspirat (indestructibil!) și 1.6 DDiS Fiat.',
    flSummary: 'Bord moale, stopuri LED 3D, motoare turbo BoosterJet (1.0 / 1.4 48V Mild-Hybrid) și 1.5 Strong Hybrid.',
  },
  'suzuki-s-cross-2': {
    year: 2022,
    preLabel: 'SX4 S-Cross (2013–2021)',
    flLabel: 'Noul S-Cross (2022–2026)',
    preSummary: '1.6 VVT, 1.0/1.4 BoosterJet, aspect mai rotunjit.',
    flSummary: 'Caroserie complet redesenată cu grilă neagră mare, camere 360°, 1.4 BoosterJet 48V și 1.5 Full Hybrid.',
  },

  // ── TESLA, PORSCHE, PREMIUM ──────────────────────────────────────────────
  'tesla-model-3': {
    year: 2024,
    preLabel: 'Pre-FL (2019–2023)',
    flLabel: 'Facelift Highland (2024–2026)',
    preSummary: 'Manete fizice de semnalizare și viteze, suspensie fermă, geamuri spate simple.',
    flSummary: 'Faruri subțiri, antifonare excelentă (geamuri acustice 360°), suspensie mult mai confortabilă, ecran spate, fără manete.',
  },
  'tesla-model-y': {
    year: 2025,
    preLabel: 'Pre-FL (2021–2024)',
    flLabel: 'Facelift Juniper (2025–2026)',
    preSummary: 'Design original cu faruri de Model 3 Pre-FL, suspensie mai fermă.',
    flSummary: 'Bare LED față-spate pe toată lățimea, antifonare și suspensie rafinate, ecran spate și manetă semnalizare păstrată.',
  },
  'porsche-911-997': {
    year: 2008,
    preLabel: '997.1 Pre-FL (2004–2008)',
    flLabel: '997.2 Facelift (2008–2012)',
    preSummary: 'Motoare M96/M97 cu risc rulment IMS și Tiptronic; fiabilitate mai sensibilă.',
    flSummary: 'Motoare complet noi DFI fără rulment IMS (fiabilitate excelentă!), cutie PDK dublu ambreiaj, stopuri LED.',
  },
  'porsche-911-992': {
    year: 2024,
    preLabel: '992.1 Pre-FL (2019–2024)',
    flLabel: '992.2 Facelift (2024–2026)',
    preSummary: 'Turometru central analogic, Carrera 385 CP, GTS 480 CP pur termic.',
    flSummary: 'Bord 100% digital, buton Start, Carrera 394 CP și primul 911 T-Hybrid (GTS 541 CP).',
  },
  'porsche-taycan': {
    year: 2024,
    preLabel: 'Pre-FL (2019–2023)',
    flLabel: 'Facelift (2024–2026)',
    preSummary: 'Încărcare până la 270 kW, autonomie ~400–450 km WLTP.',
    flSummary: 'Autonomie crescută cu până la +35%, încărcare ultra-rapidă 320 kW și puteri mărite pe toate versiunile.',
  },
  'land-rover-evoque-1': {
    year: 2015,
    preLabel: 'Pre-FL (2011–2015)',
    flLabel: 'Facelift Ingenium (2015–2018)',
    preSummary: 'Motor 2.2 SD4/TD4 PSA-Ford (mult mai fiabil decât Ingenium!).',
    flSummary: 'Faruri LED adaptive, dar trecere la motorul 2.0 Ingenium (lanț distribuție și turbină problematice!).',
  },
};

/**
 * Motorizări suplimentare verificate (cross-check auto-data.net & ultimatespecs.com)
 * pentru modele populare care aveau anterior doar una dintre faze (Pre-FL sau Facelift).
 * Format compact identic cu tuples din modelsPart1–5.
 */
export const EXTRA_PHASE_TRIMS = {
  'skoda-octavia-3': [
    ['12-tsi-105', '1.2 TSI 105 (Pre-FL)', 'CJZA', 'benzina', 1197, 77, 105, 1230, 'Manuală 6 tr.', 'FWD', 'Euro 5/6', 5.2, 119, 7900, '2013–2016', [92, 82, 84, 88], 'EA211 pe curea (fără problemele de lanț de la Octavia 2); ideală sub 0,075 kW/kg.'],
    ['16-tdi-105', '1.6 TDI 105 (Pre-FL)', 'CLHA', 'diesel', 1598, 77, 105, 1305, 'Manuală 5 tr.', 'FWD', 'Euro 5', 4.3, 109, 7800, '2013–2015', [95, 81, 92, 88], 'Cel mai căutat diesel SH pe Octavia 3 Non-Facelift; consum mic și raport 0,0590 kW/kg.'],
    ['15-tsi-150', '1.5 TSI 150 ACT (Facelift)', 'DADA', 'benzina', 1498, 110, 150, 1295, 'Manuală 6 tr.', 'FWD', 'Euro 6d', 5.6, 127, 13400, '2018–2020', [84, 79, 80, 72], 'Pe Liftback intră în suspendare (0,0849 kW/kg); pe Combi scade la 0,0821 kW/kg.'],
  ],
  'volkswagen-golf-7': [
    ['16-tdi-105', '1.6 TDI 105 (Pre-FL)', 'CLHA', 'diesel', 1598, 77, 105, 1295, 'Manuală 5 tr.', 'FWD', 'Euro 5', 4.2, 107, 8200, '2013–2015', [95, 82, 92, 86], 'Dieselul de bază pe Golf 7 Pre-FL; foarte economic și 100% legal (0,0595 kW/kg).'],
    ['15-tsi-130', '1.5 TSI 130 EVO (Golf 7.5 FL)', 'DACA', 'benzina', 1498, 96, 130, 1298, 'Manuală 6 tr.', 'FWD', 'Euro 6d', 5.3, 120, 13500, '2017–2020', [88, 82, 83, 72], 'Motorizarea modernă Golf 7.5 Facelift; 0,0740 kW/kg — chiar la limita legală!'],
    ['15-tsi-150', '1.5 TSI 150 DSG (Golf 7.5 FL)', 'DADA', 'benzina', 1498, 110, 150, 1320, 'Automată DSG 7', 'FWD', 'Euro 6d', 5.6, 128, 14600, '2017–2020', [86, 80, 79, 68], 'Pe Hatchback depășește limita (0,0833); pe Variant (Break) coboară în zona de amendă!'],
  ],
  'bmw-seria-3-f30': [
    ['316d-116-n47', '316d 116 CP (Pre-LCI · N47)', 'N47D20', 'diesel', 1995, 85, 116, 1495, 'Manuală 6 tr.', 'RWD', 'Euro 5', 4.7, 118, 9200, '2012–2015', [88, 61, 86, 82], 'Pre-LCI cu motor N47 — verifică neapărat distribuția pe lanț! Raport 0,0569 kW/kg legal.'],
    ['318d-143-n47', '318d 143 CP (Pre-LCI · N47)', 'N47D20', 'diesel', 1995, 105, 143, 1505, 'Automată 8 tr.', 'RWD', 'Euro 5', 4.8, 123, 9800, '2012–2015', [92, 60, 85, 80], 'Cel mai vândut F30 Pre-LCI în România; 0,0698 kW/kg legal, dar necesită kit distribuție verificat.'],
    ['320d-184-n47', '320d 184 CP (Pre-LCI · N47)', 'N47D20', 'diesel', 1995, 135, 184, 1525, 'Automată 8 tr.', 'RWD', 'Euro 5', 5.0, 129, 10400, '2012–2015', [94, 59, 82, 78], 'Peste pragul legal (0,0885 kW/kg — suspendare 90 zile) + atenție la lanțul N47.'],
  ],
  'audi-a4-b8': [
    ['18-tfsi-120', '1.8 TFSI 120 (Pre-FL · EA888)', 'CABA', 'benzina', 1798, 88, 120, 1485, 'Manuală 6 tr.', 'FWD', 'Euro 5', 7.3, 169, 6400, '2008–2011', [74, 46, 65, 88], 'Legal ca raport (0,0593 kW/kg), dar EA888 Gen2 Pre-FL are risc major de consum de ulei!'],
    ['18-tfsi-170-fl', '1.8 TFSI 170 (B8.5 Facelift)', 'CJEB', 'benzina', 1798, 125, 170, 1505, 'Manuală 6 tr.', 'FWD', 'Euro 5/6', 6.4, 149, 9800, '2012–2015', [78, 74, 72, 76], 'EA888 Gen3 (rezolvă consumul de ulei!), dar depășește limita legală (0,0831 kW/kg).'],
  ],
  'opel-astra-k': [
    ['12-turbo-110-fl', '1.2 Turbo 110 (Facelift)', 'F12SHL', 'benzina', 1199, 81, 110, 1280, 'Manuală 6 tr.', 'FWD', 'Euro 6d', 5.3, 121, 10900, '2019–2021', [76, 74, 83, 76], 'Motor 3 cilindri GM introdus la Facelift 2019; 100% legal și economic (0,0633 kW/kg).'],
    ['15-d-105-fl', '1.5 Diesel 105 (Facelift)', 'F15DVH', 'diesel', 1496, 77, 105, 1365, 'Manuală 6 tr.', 'FWD', 'Euro 6d', 4.4, 115, 11400, '2019–2021', [78, 72, 91, 74], 'Dieselul Euro 6d de pe Astra K Facelift; consum excelent pe Sports Tourer și 0,0564 kW/kg.'],
  ],
  'dacia-logan-1': [
    ['12-16v-75-fl', '1.2 16V 75 (Facelift Ph2)', 'D4F', 'benzina', 1149, 55, 75, 1055, 'Manuală 5 tr.', 'FWD', 'Euro 5', 5.9, 138, 2900, '2009–2012', [88, 86, 79, 96], 'Introdus pe Logan I Phase II Facelift; impozit minuscul și fiabilitate excelentă.'],
    ['15-dci-85-fl', '1.5 dCi 85 (Facelift Ph2)', 'K9K', 'diesel', 1461, 63, 86, 1135, 'Manuală 5 tr.', 'FWD', 'Euro 4/5', 4.6, 120, 3100, '2008–2012', [86, 80, 90, 95], 'Versiune revizuită pe Facelift 2008; consum excelent sub 5 l/100km.'],
  ],
  'dacia-duster-1': [
    ['16-sce-114-fl', '1.6 SCe 114 (Facelift Ph2)', 'H4M', 'benzina', 1598, 84, 114, 1235, 'Manuală 5 tr.', 'FWD', 'Euro 6', 6.8, 145, 7600, '2015–2017', [86, 89, 69, 84], 'Motor aspirat Nissan pe lanț introdus pe Duster 1 Facelift; foarte fiabil și legal (0,0680 kW/kg).'],
  ],
  'ford-focus-3': [
    ['16-tdci-95-prefl', '1.6 TDCi 95 (Pre-FL)', 'T3DA', 'diesel', 1560, 70, 95, 1338, 'Manuală 6 tr.', 'FWD', 'Euro 5', 4.4, 114, 5400, '2011–2014', [88, 83, 91, 90], 'Varianta 8V fiabilă pe Pre-FL; foarte sigură legal (0,0523 kW/kg) și ieftină la întreținere.'],
  ],
  'renault-megane-4': [
    ['15-dci-110-prefl', '1.5 dCi 110 (Pre-FL)', 'K9K 646', 'diesel', 1461, 81, 110, 1365, 'Manuală 6 tr.', 'FWD', 'Euro 6b', 4.2, 95, 9200, '2016–2018', [92, 87, 94, 82], 'Pre-FL fără AdBlue (Euro 6b); unul dintre cele mai fiabile și economice motoare de pe Megane 4.'],
    ['12-tce-130-prefl', '1.2 TCe 130 (Pre-FL)', 'H5Ft', 'benzina', 1197, 97, 132, 1320, 'Manuală 6 tr.', 'FWD', 'Euro 6b', 5.8, 120, 8400, '2016–2018', [72, 46, 75, 84], 'Atenție: motorul 1.2 TCe Pre-FL este cunoscut pentru consum excesiv de ulei! Preferă 1.3 TCe din 2018+.'],
  ],
  'volkswagen-passat-b8': [
    ['20-tdi-122-fl', '2.0 TDI 122 EVO DSG (B8.5 FL)', 'DSRB', 'diesel', 1968, 90, 122, 1545, 'Automată DSG 7', 'FWD', 'Euro 6d', 4.6, 120, 17800, '2020–2023', [84, 85, 90, 62], 'Introdus pe Passat B8.5 Facelift în locul lui 1.6 TDI; 0,0583 kW/kg legal și extrem de relaxat la drum lung.'],
  ],
  'skoda-octavia-4': [
    ['15-tsi-115-fl', '1.5 TSI 115 (Facelift 2024)', 'DXDB', 'benzina', 1498, 85, 115, 1345, 'Manuală 6 tr.', 'FWD', 'Euro 6e', 5.3, 120, 23900, '2024–2026', [84, 86, 84, 52], 'Înlocuiește 1.0 TSI pe Octavia 4 Facelift 2024; 4 cilindri rafinați și 100% legal (0,0632 kW/kg).'],
  ],
  'skoda-superb-3': [
    ['15-tsi-150-fl', '1.5 TSI 150 DSG (Facelift)', 'DADA', 'benzina', 1498, 110, 150, 1485, 'Automată DSG 7', 'FWD', 'Euro 6d', 6.1, 138, 18900, '2019–2023', [86, 82, 76, 60], 'Introdus pe Facelift 2019; 0,0741 kW/kg — LEGAL pe Superb Combi (pe Liftback intră la 0,0759 amendă!).'],
  ],
};
