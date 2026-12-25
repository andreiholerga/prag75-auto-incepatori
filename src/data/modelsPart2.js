/**
 * Prag75 — Catalog modele auto Partea 2/3:
 * BMW (16), Audi (15), Mercedes-Benz (12), Renault (16), Peugeot (10),
 * Citroën (8), SEAT & Cupra (9), Fiat (5), Alfa Romeo (3), Volvo (5),
 * MINI (3), Smart (2), Jeep (2) = 106 modele.
 */

export const MODELS_PART_2 = [
  // ═══════════════════════════════════════════════════════════════════════════
  // BMW (16 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'bmw-seria-1-e87', 'bmw', 'Seria 1 (E87)', 'Generația I (2004–2011)', 2004, 2011, 'hatchback',
    [4239, 1748, 1421, 2660, 330], 'BMW 1 Series (E87)', 'BMW 1 Series',
    'Singurul hatchback compact cu tracțiune spate din generația lui — foarte popular printre tineri la 3.500–5.500 €.',
    'Alege 116i (115/122 CP) sau 116d (116 CP) pentru a rămâne legal; atenție la lanțul de distribuție pe dieselul N47.',
    ['Direcție sportivă și aspect premium', '116i și 116d sunt 100% legale', 'Preț accesibil SH'],
    ['Spațiu destul de mic pe bancheta din spate', 'Motorul 2.0 diesel N47 (2007+) necesită verificare la lanț'],
    [
      ['116i-115', '116i 115 CP', 'N45B16', 'benzina', 1596, 85, 115, 1320, 'Manuală 5', 'RWD', 'Euro 4', 7.5, 178, 3800, '2004–2007', [90, 82, 68, 95], 'Aspirat clasic și 100% legal (0,0644 kW/kg).'],
      ['116d-116', '116d 116 CP', 'N47D20', 'diesel', 1995, 85, 116, 1375, 'Manuală 6', 'RWD', 'Euro 5', 4.8, 118, 4900, '2009–2011', [94, 81, 92, 93], 'Consum foarte mic și legal (0,0618 kW/kg); verifică istoricul lanțului.'],
      ['118d-143', '118d 143 CP', 'N47D20', 'diesel', 1995, 105, 143, 1395, 'Manuală 6', 'RWD', 'Euro 5', 5.0, 119, 5200, '2007–2011', [92, 81, 90, 92], 'Zonă de amendă (0,0753 kW/kg) — mergi pe 116d pentru liniște!'],
      ['120d-177', '120d 177 CP', 'N47D20', 'diesel', 1995, 130, 177, 1450, 'Automată', 'RWD', 'Euro 5', 5.5, 138, 5600, '2007–2011', [89, 80, 86, 90], 'Interzis pentru începători (0,0897 kW/kg).']
    ]
  ],
  [
    'bmw-seria-1-f20', 'bmw', 'Seria 1 (F20)', 'Generația II (2012–2019)', 2012, 2019, 'hatchback',
    [4329, 1765, 1440, 2690, 360], 'BMW 1 Series (F20)', 'BMW 1 Series',
    'Unul dintre cele mai dorite hatchback-uri premium SH în România: confortabil, cutie automată ZF excelentă și motoare B37/B38 (2015+) mult mai fiabile.',
    'Mergi pe 114i, 116i (după 2015) sau 116d — toate sunt 100% legale și arată foarte bine.',
    ['Calitate premium și cutie automată ZF în 8 trepte excelentă', '114i, 116i (109 CP) și 116d (116 CP) sunt 100% legale', 'Motoarele facelift (2015+) sunt mult mai fiabile'],
    ['118d 150 și 120d 190 depășesc pragul legal', 'Întreținere mai scumpă decât la un Golf'],
    [
      ['114i-102', '114i 102 CP', 'N13B16', 'benzina', 1598, 75, 102, 1360, 'Manuală 6', 'RWD', 'Euro 5', 6.1, 132, 8600, '2012–2015', [87, 79, 80, 88], 'Legal cu marjă mare (0,0551 kW/kg).'],
      ['116i-109', '116i 109 CP', 'B38B15', 'benzina', 1499, 80, 109, 1375, 'Manuală 6', 'RWD', 'Euro 6', 5.7, 125, 11200, '2015–2019', [91, 86, 84, 84], 'Motor modern B38 Euro 6, fiabil și 100% legal!'],
      ['116d-116', '116d 116 CP', 'B37D15', 'diesel', 1496, 85, 116, 1395, 'Automată', 'RWD', 'Euro 6', 4.3, 103, 11900, '2015–2019', [96, 87, 96, 83], 'Consum de 4,3 l, automat ZF și 100% legal (0,0609 kW/kg)!'],
      ['118d-150', '118d 150 CP', 'B47D20', 'diesel', 1995, 110, 150, 1425, 'Automată', 'RWD', 'Euro 6', 4.7, 114, 13400, '2015–2019', [93, 88, 92, 80], 'Zonă de amendă (0,0772 kW/kg) — alege 116d sau 116i!'],
      ['120d-190', '120d 190 CP', 'B47D20', 'diesel', 1995, 140, 190, 1455, 'Automată', 'RWD', 'Euro 6', 5.1, 122, 14900, '2015–2019', [90, 88, 89, 77], 'Interzis pentru începători (0,0962 kW/kg).']
    ]
  ],
  [
    'bmw-seria-1-f40', 'bmw', 'Seria 1 (F40)', 'Generația III (2019–2024)', 2019, 2024, 'hatchback',
    [4319, 1799, 1434, 2670, 380], 'BMW 1 Series (F40)', 'BMW 1 Series',
    'A trecut la tracțiune față, devenind mai sigur pe zăpadă pentru începători, mai spațios în spate și cu bord complet digital.',
    'O compactă premium modernă și sigură iarna: 116i (109 CP) și 116d (116 CP) sunt 100% legale.',
    ['Tracțiune față — comportament previzibil pe ploaie și zăpadă', 'Interior modern de clasă premium', '116i și 116d sunt confortabil sub pragul legal'],
    ['118i 136/140 CP și 118d 150 CP depășesc pragul legal', 'Preț SH de peste 18.000 €'],
    [
      ['116i-109', '116i 109 CP', 'B38A15', 'benzina', 1499, 80, 109, 1365, 'Automată', 'FWD', 'Euro 6', 5.9, 132, 19900, '2020–2024', [88, 86, 82, 74], 'Automat, rafinat și 100% legal (0,0586 kW/kg).'],
      ['116d-116', '116d 116 CP', 'B37C15', 'diesel', 1496, 85, 116, 1435, 'Automată', 'FWD', 'Euro 6', 4.5, 118, 20900, '2019–2024', [93, 88, 95, 72], 'Super economic, Euro 6d și legal cu marjă mare!'],
      ['118i-136', '118i 136 CP', 'B38A15', 'benzina', 1499, 100, 136, 1395, 'Automată', 'FWD', 'Euro 6', 6.0, 136, 21900, '2019–2024', [92, 86, 81, 71], 'Legal (0,0717 kW/kg) cu cutie automată — verifică masa din talon!'],
      ['118d-150', '118d 150 CP', 'B47C20', 'diesel', 1995, 110, 150, 1465, 'Automată', 'FWD', 'Euro 6', 4.8, 125, 22900, '2019–2024', [91, 88, 91, 69], 'Chiar la limită (0,0751 kW/kg — zonă de amendă pe manuală; verifică talonul!).']
    ]
  ],
  [
    'bmw-seria-2-f45', 'bmw', 'Seria 2 Active Tourer (F45)', 'Generația I (2014–2021)', 2014, 2021, 'mpv',
    [4342, 1800, 1555, 2670, 468], 'BMW 2 Series Active Tourer', 'BMW 2 Series Active Tourer',
    'BMW-ul practic cu poziție înaltă la volan, tracțiune față și prețuri SH surprinzător de prietenoase (10.500–14.500 €).',
    'Un BMW sigur, ușor de condus și legal pe 216i, 218i (136 CP) și 216d/218d (150 CP)!',
    ['Poziție înaltă și acces comod', 'Chiar și 218i 136 CP și 218d 150 CP sunt legale datorită masei!', 'Preț SH mult mai bun decât pe X1'],
    ['Design mai practic decât sportiv', '220d 190 CP depășește limita legală'],
    [
      ['216d-116', '216d 116 CP', 'B37C15', 'diesel', 1496, 85, 116, 1440, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 109, 11200, '2014–2021', [88, 87, 95, 85], 'Consum foarte mic și legalitate sigură.'],
      ['218i-136', '218i 136 CP', 'B38A15', 'benzina', 1499, 100, 136, 1435, 'Automată', 'FWD', 'Euro 6', 6.1, 134, 12400, '2014–2021', [91, 86, 80, 83], '136 CP, automat și 100% legal (0,0697 kW/kg)!'],
      ['218d-150', '218d 150 CP', 'B47C20', 'diesel', 1995, 110, 150, 1505, 'Automată', 'FWD', 'Euro 6', 4.8, 122, 13200, '2014–2021', [93, 88, 92, 82], '150 CP, cutie automată și legal (0,0731 kW/kg)!']
    ]
  ],
  [
    'bmw-seria-2-f22', 'bmw', 'Seria 2 Coupé (F22)', 'Generația I (2014–2021)', 2014, 2021, 'coupe',
    [4432, 1774, 1418, 2690, 390], 'BMW 2 Series (F22)', 'BMW 2 Series',
    'Unul dintre puținele coupé-uri autentice cu 2 uși care are versiuni 100% legale pentru șoferii începători (218i 136 CP)!',
    'Vrei coupé sportiv și legal? BMW 218i 136 CP are 0,0702 kW/kg — aspect super sportiv, zero emoții legale.',
    ['Design coupé autentic cu 2 uși și portbagaj bun (390 l)', '218i 136 CP este 100% legal!', 'Cutie automată ZF8 și calitate BMW'],
    ['218d 150 CP intră în zona de amendă, iar 220i/220d sunt interzise', 'Locurile din spate sunt doar pentru drumuri scurte'],
    [
      ['218i-136', '218i 136 CP', 'B38B15', 'benzina', 1499, 100, 136, 1425, 'Automată', 'RWD', 'Euro 6', 6.0, 129, 16900, '2015–2021', [93, 86, 81, 76], '100 kW / 1.425 kg = 0,0702 kW/kg — coupé BMW 100% legal!'],
      ['218d-150', '218d 150 CP', 'B47D20', 'diesel', 1995, 110, 150, 1450, 'Automată', 'RWD', 'Euro 6', 4.7, 114, 17400, '2015–2021', [89, 88, 92, 75], 'Zonă de amendă (0,0759 kW/kg) — mergi pe 218i!'],
      ['220d-190', '220d 190 CP', 'B47D20', 'diesel', 1995, 140, 190, 1465, 'Automată', 'RWD', 'Euro 6', 4.9, 119, 18900, '2014–2021', [88, 88, 90, 72], 'Interzis pentru începători (0,0956 kW/kg).']
    ]
  ],
  [
    'bmw-seria-3-e46', 'bmw', 'Seria 3 (E46)', 'Generația IV (1998–2006)', 1998, 2006, 'sedan',
    [4471, 1739, 1415, 2725, 440], 'BMW 3 Series (E46)', 'BMW 3 Series',
    'Un clasic absolut pe străzile din România. 316i și 318d sunt 100% legale, dar exemplarele curate au devenit rare.',
    'Dacă visezi la un E46 legal, caută 316i (115 CP) sau 318d (116 CP) — evită 320d 150 CP (zonă de amendă).',
    ['Design atemporal și direcție analogică superbă', '316i și 318d sunt 100% legale', 'Prețuri mici de intrare (2.800–4.500 €)'],
    ['Vârstă de peste 20 de ani — multe exemplare au rugină sau au fost abuzate', 'Tracțiunea spate fără anvelope bune de iarnă cere grijă'],
    [
      ['316i-115', '316i 115 CP', 'N42B18', 'benzina', 1796, 85, 115, 1385, 'Manuală 5', 'RWD', 'Euro 4', 7.6, 175, 3100, '2001–2005', [92, 79, 67, 97], 'Legal (0,0614 kW/kg); verifică simeringurile de supape.'],
      ['318d-116', '318d 116 CP', 'M47D20', 'diesel', 1951, 85, 116, 1470, 'Manuală 5', 'RWD', 'Euro 3', 5.7, 151, 3400, '2001–2005', [94, 88, 86, 96], 'Motorul celebru M47 pe lanț — fiabil și 100% legal!'],
      ['320d-150', '320d 150 CP', 'M47D20TU', 'diesel', 1995, 110, 150, 1490, 'Manuală 6', 'RWD', 'Euro 4', 5.9, 153, 3900, '2001–2005', [96, 86, 84, 94], 'Chiar sub limită (0,0738 kW/kg — verifică masa exactă din talon; pe coupe e mai ușor!).']
    ]
  ],
  [
    'bmw-seria-3-e90', 'bmw', 'Seria 3 (E90)', 'Generația V (2005–2012)', 2005, 2012, 'sedan',
    [4531, 1817, 1421, 2760, 460], 'BMW 3 Series (E90)', 'BMW 3 Series',
    'Unul dintre cele mai populare BMW-uri second-hand din România! 316d (116 CP), 318i (143 CP) și 318d (143 CP) sunt toate 100% legale.',
    'O berlină sportivă la 5.000–7.500 €: 318d 143 CP (cu distribuția schimbată) sau 318d M47 (2005–2007, 122 CP) sunt legale!',
    ['316d, 318d (122 și 143 CP) și 318i sunt 100% legale', 'Stabilitate excelentă și interior durabil', 'Piese ușor de găsit peste tot'],
    ['320d 163/177/184 CP depășește clar pragul legal', 'Pe dieselul N47 (2007–2012) cere dovada schimbului de lanț'],
    [
      ['318d-122', '318d 122 CP (M47)', 'M47D20', 'diesel', 1995, 90, 122, 1495, 'Manuală 6', 'RWD', 'Euro 4', 5.6, 150, 5200, '2005–2007', [93, 89, 86, 92], 'Motor M47 foarte fiabil și 100% legal (0,0602 kW/kg)!'],
      ['316d-116', '316d 116 CP', 'N47D20', 'diesel', 1995, 85, 116, 1475, 'Manuală 6', 'RWD', 'Euro 5', 4.7, 118, 6200, '2009–2012', [90, 82, 93, 91], 'Consum excelent și legal cu marjă mare.'],
      ['318d-143', '318d 143 CP', 'N47D20', 'diesel', 1995, 105, 143, 1505, 'Manuală 6', 'RWD', 'Euro 5', 4.9, 119, 6800, '2007–2012', [97, 82, 91, 90], '105 kW / 1.505 kg = 0,0698 kW/kg — 143 CP și 100% legal!'],
      ['320d-184', '320d 184 CP', 'N47D20', 'diesel', 1995, 135, 184, 1505, 'Automată', 'RWD', 'Euro 5', 5.3, 125, 7600, '2010–2012', [95, 82, 87, 87], 'Interzis pentru începători (0,0897 kW/kg — suspendare 90 zile).']
    ]
  ],
  [
    'bmw-seria-3-f30', 'bmw', 'Seria 3 (F30)', 'Generația VI (2012–2019)', 2012, 2019, 'sedan',
    [4633, 1811, 1429, 2810, 480], 'BMW 3 Series (F30)', 'BMW 3 Series',
    'Mașina visurilor multor tineri români: arată modern, are cutie automată ZF în 8 trepte și versiunile 316d, 316i, 318i și 318d (150 CP) sunt legale!',
    'Da, poți conduce legal un BMW F30: mergi pe 318d B47 (150 CP, după 2015) sau 318i (136 CP), NU pe 320d!',
    ['316d, 316i, 318i și chiar 318d 150 CP sunt 100% legale!', 'Cutia automată ZF 8HP este printre cele mai bune din lume', 'Motoarele B47 (după 2015) au rezolvat problemele de lanț'],
    ['320d 184/190 CP și 320i/330i sunt strict interzise pentru începători', 'Costuri de revizie și asigurare de marcă premium'],
    [
      ['316d-116', '316d 116 CP', 'B47D20', 'diesel', 1995, 85, 116, 1505, 'Automată', 'RWD', 'Euro 6', 4.4, 109, 12600, '2015–2019', [91, 88, 95, 83], 'Consum foarte mic și legal cu marjă uriașă.'],
      ['318i-136', '318i 136 CP', 'B38B15', 'benzina', 1499, 100, 136, 1495, 'Automată', 'RWD', 'Euro 6', 5.9, 129, 13800, '2015–2019', [90, 86, 82, 81], '136 CP benzină, automat ZF8 și 100% legal (0,0669 kW/kg).'],
      ['318d-150', '318d 150 CP', 'B47D20', 'diesel', 1995, 110, 150, 1525, 'Automată', 'RWD', 'Euro 6', 4.7, 114, 14600, '2015–2019', [98, 89, 92, 80], '110 kW / 1.525 kg = 0,0721 kW/kg — cel mai căutat BMW legal pentru începători!'],
      ['320d-190', '320d 190 CP', 'B47D20', 'diesel', 1995, 140, 190, 1545, 'Automată', 'RWD', 'Euro 6', 4.9, 118, 16200, '2015–2019', [97, 89, 90, 76], 'Interzis pentru începători (0,0906 kW/kg — suspendare 90 zile!).'],
      ['330i-252', '330i 252 CP', 'B48B20', 'benzina', 1998, 185, 252, 1570, 'Automată', 'RWD', 'Euro 6', 7.1, 138, 19800, '2015–2019', [88, 86, 68, 69], 'Interzis pentru începători (0,1178 kW/kg).']
    ]
  ],
  [
    'bmw-seria-3-g20', 'bmw', 'Seria 3 (G20)', 'Generația VII (2019–2026)', 2019, 2026, 'sedan',
    [4709, 1827, 1435, 2851, 480], 'BMW 3 Series (G20)', 'BMW 3 Series',
    'Interior de ultimă generație, izolare fonică excelentă și 318d (150 CP) cu mild-hybrid 100% legal!',
    'Un BMW modern și rafinat: 318d 150 CP (0,0685 kW/kg) și 318i 156 CP (0,0732 kW/kg) intră ambele legal!',
    ['Atât 318d 150 CP, cât și 318i 156 CP sunt 100% legale', 'Fiabilitate excelentă pe generația B47/B48', 'Tehnologie de top și siguranță maximă'],
    ['320d 190 și 320i 184 sunt interzise', 'Prețuri SH de la ~23.000 €'],
    [
      ['318d-150', '318d 150 CP MHEV', 'B47D20', 'diesel', 1995, 110, 150, 1605, 'Automată', 'RWD', 'Euro 6', 4.8, 125, 24900, '2019–2026', [95, 90, 92, 66], '110 kW / 1.605 kg = 0,0685 kW/kg — automat ZF8, 150 CP și 100% legal!'],
      ['318i-156', '318i 156 CP', 'B48B20', 'benzina', 1998, 115, 156, 1570, 'Automată', 'RWD', 'Euro 6', 6.4, 144, 25900, '2020–2026', [90, 88, 78, 65], '115 kW / 1.570 kg = 0,0732 kW/kg — chiar și 156 CP benzină e legal!'],
      ['320d-190', '320d 190 CP MHEV', 'B47D20', 'diesel', 1995, 140, 190, 1625, 'Automată', 'RWD', 'Euro 6', 5.0, 130, 27900, '2019–2026', [94, 90, 90, 62], 'Interzis pentru începători (0,0862 kW/kg).']
    ]
  ],
  [
    'bmw-seria-4-f32', 'bmw', 'Seria 4 Coupé / Gran Coupé (F32/F36)', 'Generația I (2013–2020)', 2013, 2020, 'coupe',
    [4638, 1825, 1377, 2810, 445], 'BMW 4 Series (F32)', 'BMW 4 Series',
    'Unul dintre cele mai dorite coupé-uri de pe piața SH. Versiunile 418i (136 CP) și 418d (150 CP) intră 100% legal!',
    'Look de coupé sportiv BMW cu 150 CP legal: caută 418d Gran Coupé (150 CP, 0,0696 kW/kg) sau 418i!',
    ['418i 136 CP și 418d 150 CP sunt 100% legale', 'Design spectaculos cu uși fără ramă', 'Varianta Gran Coupé are 4 uși și hayon practic'],
    ['420d 190 și 420i 184 depășesc limita legală', 'Costuri premium pentru anvelope și casco'],
    [
      ['418i-136', '418i 136 CP', 'B38B15', 'benzina', 1499, 100, 136, 1500, 'Automată', 'RWD', 'Euro 6', 6.1, 131, 16900, '2016–2020', [89, 86, 80, 76], '100 kW / 1.500 kg = 0,0667 kW/kg — 100% legal!'],
      ['418d-150', '418d 150 CP', 'B47D20', 'diesel', 1995, 110, 150, 1580, 'Automată', 'RWD', 'Euro 6', 4.7, 115, 17800, '2015–2020', [95, 89, 92, 75], '110 kW / 1.580 kg = 0,0696 kW/kg — 150 CP, ZF8 și complet legal!'],
      ['420d-190', '420d 190 CP', 'B47D20', 'diesel', 1995, 140, 190, 1590, 'Automată', 'RWD', 'Euro 6', 4.9, 119, 19400, '2015–2020', [95, 89, 90, 72], 'Interzis pentru începători (0,0881 kW/kg).']
    ]
  ],
  [
    'bmw-seria-5-e60', 'bmw', 'Seria 5 (E60)', 'Generația V (2003–2010)', 2003, 2010, 'sedan',
    [4841, 1846, 1468, 2888, 520], 'BMW 5 Series (E60)', 'BMW 5 Series',
    'Un favorit clasic al pieței SH din România. Fiind o mașină grea (~1.620 kg), 520d (163 CP) și 520i (170 CP) intră chiar în zona legală sau de limită!',
    'Atenție la E60: doar 520d de 163 CP (0,0741 kW/kg) e legal; 520d 177 CP, 525d și 530d depășesc limita!',
    ['Confort excelent la drum lung', '520d 163 CP (M47) este încă legal datorită greutății mari', 'Prețuri mici la achiziție (4.500–6.500 €)'],
    ['Costuri mari de reparații dacă nimerești un exemplar neîntreținut', '520d 177 CP intră în zona de amendă, iar 525d/530d sunt interzise'],
    [
      ['520d-163', '520d 163 CP (M47)', 'M47D20', 'diesel', 1995, 120, 163, 1620, 'Automată', 'RWD', 'Euro 4', 6.5, 169, 5400, '2005–2007', [94, 85, 78, 91], '120 kW / 1.620 kg = 0,0741 kW/kg — chiar sub limită (verifică masa exactă din talon!).'],
      ['520d-177', '520d 177 CP', 'N47D20', 'diesel', 1995, 130, 177, 1625, 'Automată', 'RWD', 'Euro 5', 5.8, 149, 6400, '2007–2010', [95, 79, 84, 89], 'Zonă de amendă (0,0800 kW/kg) — nu merită riscul!'],
      ['525d-197', '525d 197 CP', 'M57D30', 'diesel', 2993, 145, 197, 1695, 'Automată', 'RWD', 'Euro 4', 7.3, 179, 6900, '2007–2010', [89, 86, 68, 86], 'Interzis pentru începători (0,0855 kW/kg) + impozit mare 3.0.']
    ]
  ],
  [
    'bmw-seria-5-f10', 'bmw', 'Seria 5 (F10)', 'Generația VI (2010–2017)', 2010, 2017, 'sedan',
    [4899, 1860, 1464, 2968, 520], 'BMW 5 Series (F10)', 'BMW 5 Series',
    'Una dintre cele mai elegante și căutate limuzine SH din România. 518d (143/150 CP) este 100% legal și super confortabil!',
    'Dacă vrei BMW Seria 5 F10 legal, caută 518d (143/150 CP) — are 0,0645 kW/kg! 520d (184/190 CP) intră în zona de amendă/suspendare.',
    ['518d 143/150 CP este 100% legal și consumă sub 5,5 l', 'Confort regal și cutie automată ZF8', 'Interior premium care încă arată excelent'],
    ['520d 184/190 CP depășește pragul legal', 'Mașină mare (4,90 m) și întreținere scumpă'],
    [
      ['518d-150', '518d 150 CP', 'B47D20', 'diesel', 1995, 110, 150, 1705, 'Automată', 'RWD', 'Euro 6', 5.0, 124, 13900, '2014–2017', [93, 88, 90, 80], '110 kW / 1.705 kg = 0,0645 kW/kg — limuzină BMW 100% legală!'],
      ['520d-184', '520d 184 CP', 'N47D20', 'diesel', 1995, 135, 184, 1715, 'Automată', 'RWD', 'Euro 5', 5.4, 132, 12900, '2010–2014', [97, 81, 87, 82], 'Zonă de amendă (0,0787 kW/kg) — mergi pe 518d!'],
      ['520d-190', '520d 190 CP', 'B47D20', 'diesel', 1995, 140, 190, 1715, 'Automată', 'RWD', 'Euro 6', 5.1, 124, 15900, '2014–2017', [98, 89, 89, 77], 'Zonă de amendă (0,0816 kW/kg) — depășește pragul legal!']
    ]
  ],
  [
    'bmw-seria-5-g30', 'bmw', 'Seria 5 (G30)', 'Generația VII (2017–2023)', 2017, 2023, 'sedan',
    [4936, 1868, 1479, 2975, 530], 'BMW 5 Series (G30)', 'BMW 5 Series',
    'Limuzina business etalon de la BMW. Surprinzător: 518d (150 CP) este 100% legală pentru începători!',
    'Pentru confort suprem legal la 23.000–28.000 €, 518d B47 (150 CP) are 0,0647 kW/kg; 520d 190 CP depășește limita.',
    ['518d 150 CP este 100% legală și foarte fiabilă', 'Izolare fonică și confort de top', 'Sisteme de siguranță de ultimă generație'],
    ['520d 190 CP e interzisă (0,0824 kW/kg)', 'Costuri mari de întreținere și anvelope'],
    [
      ['518d-150', '518d 150 CP MHEV', 'B47D20', 'diesel', 1995, 110, 150, 1700, 'Automată', 'RWD', 'Euro 6', 5.0, 128, 24800, '2018–2023', [89, 90, 90, 66], '110 kW / 1.700 kg = 0,0647 kW/kg — 100% legal și super rafinat!'],
      ['520d-190', '520d 190 CP', 'B47D20', 'diesel', 1995, 140, 190, 1695, 'Automată', 'RWD', 'Euro 6', 5.1, 130, 26900, '2017–2023', [97, 90, 89, 63], 'Interzis pentru începători (0,0826 kW/kg).']
    ]
  ],
  [
    'bmw-x1-e84', 'bmw', 'X1 (E84)', 'Generația I (2009–2015)', 2009, 2015, 'suv',
    [4454, 1798, 1545, 2760, 420], 'BMW X1 (E84)', 'BMW X1',
    'SUV compact construit pe baza Seriei 3 E90: stabil, plăcut de condus și foarte accesibil acum SH (7.500–10.500 €).',
    'Un BMW înalt și legal: sDrive16d (116 CP) și sDrive18d/xDrive18d (143 CP) intră comod sub prag!',
    ['sDrive16d și 18d 143 CP sunt 100% legale', 'Poziție înaltă și stabilitate de berlină', 'Preț SH foarte atractiv'],
    ['Suspensie ușor rigidă', 'Verifică lanțul pe motorul diesel N47'],
    [
      ['16d-116', 'sDrive16d 116 CP', 'N47D20', 'diesel', 1995, 85, 116, 1540, 'Manuală 6', 'RWD', 'Euro 5', 4.9, 128, 8200, '2012–2015', [86, 82, 91, 87], 'Consum mic și marjă legală amplă.'],
      ['18d-143', 'xDrive18d 143 CP', 'N47D20', 'diesel', 1995, 105, 143, 1650, 'Automată', 'AWD', 'Euro 5', 5.8, 144, 9400, '2009–2015', [95, 82, 84, 85], '143 CP, 4x4, automat și 100% legal (0,0636 kW/kg)!'],
      ['20d-184', 'xDrive20d 184 CP', 'N47D20', 'diesel', 1995, 135, 184, 1660, 'Automată', 'AWD', 'Euro 5', 5.9, 145, 9900, '2012–2015', [92, 82, 83, 84], 'Zonă de amendă (0,0813 kW/kg) — mergi pe 18d!']
    ]
  ],
  [
    'bmw-x1-f48', 'bmw', 'X1 (F48)', 'Generația II (2015–2022)', 2015, 2022, 'suv',
    [4439, 1821, 1598, 2670, 505], 'BMW X1 (F48)', 'BMW X1',
    'Unul dintre cele mai practice SUV-uri premium compacte: portbagaj mare (505 l), tracțiune față/xDrive și motoare B38/B47 foarte fiabile.',
    'SUV premium excelent pentru începători: sDrive16d, sDrive18i (136/140 CP) și sDrive18d/xDrive18d (150 CP) sunt toate 100% legale!',
    ['Toate versiunile 16d, 18i și 18d (150 CP) sunt 100% legale', 'Portbagaj mare (505 litri) și interior spațios', 'Fiabilitate excelentă pe generația F48'],
    ['20d 190 CP depășește pragul legal', 'Preț SH între 15.000 și 22.000 €'],
    [
      ['16d-116', 'sDrive16d 116 CP', 'B37C15', 'diesel', 1496, 85, 116, 1500, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 109, 15800, '2015–2022', [88, 88, 94, 79], 'Economic și foarte confortabil sub prag.'],
      ['18i-140', 'sDrive18i 140 CP', 'B38A15', 'benzina', 1499, 103, 140, 1505, 'Automată', 'FWD', 'Euro 6', 6.3, 134, 17900, '2017–2022', [93, 87, 79, 75], '140 CP, cutie automată și 100% legal (0,0684 kW/kg)!'],
      ['18d-150', 'xDrive18d 150 CP', 'B47C20', 'diesel', 1995, 110, 150, 1615, 'Automată', 'AWD', 'Euro 6', 5.2, 129, 18900, '2015–2022', [96, 89, 88, 74], '150 CP, 4x4, automat și 100% legal (0,0681 kW/kg)!'],
      ['20d-190', 'xDrive20d 190 CP', 'B47C20', 'diesel', 1995, 140, 190, 1650, 'Automată', 'AWD', 'Euro 6', 5.4, 135, 20900, '2015–2022', [92, 89, 87, 71], 'Interzis pentru începători (0,0848 kW/kg).']
    ]
  ],
  [
    'bmw-x3-f25', 'bmw', 'X3 (F25)', 'Generația II (2011–2017)', 2011, 2017, 'suv',
    [4648, 1881, 1661, 2810, 550], 'BMW X3 (F25)', 'BMW X3',
    'SUV premium de clasă medie foarte apreciat în România: spațios, sigur și cu xDrive excelent iarna.',
    'Versiunea sDrive18d (143/150 CP) este 100% legală; chiar și xDrive20d 184 CP intră la limită (zonă de amendă) — alege 18d!',
    ['sDrive18d 143/150 CP este 100% legal', 'Spațiu mare și confort premium', 'Portbagaj de 550 litri'],
    ['xDrive20d 184/190 CP intră în zona de amendă/suspendare', 'Costuri de întreținere de SUV premium'],
    [
      ['18d-150', 'sDrive18d 150 CP', 'B47D20', 'diesel', 1995, 110, 150, 1735, 'Automată', 'RWD', 'Euro 6', 5.2, 132, 14900, '2014–2017', [90, 88, 88, 79], '110 kW / 1.735 kg = 0,0634 kW/kg — SUV BMW mare, 100% legal!'],
      ['20d-190', 'xDrive20d 190 CP', 'B47D20', 'diesel', 1995, 140, 190, 1820, 'Automată', 'AWD', 'Euro 6', 5.6, 138, 16400, '2014–2017', [96, 89, 85, 76], 'Zonă de amendă (0,0769 kW/kg) — alege sDrive18d!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // AUDI (15 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'audi-a1-8x', 'audi', 'A1 (8X)', 'Generația I (2010–2018)', 2010, 2018, 'hatchback',
    [3973, 1746, 1422, 2469, 270], 'Audi A1', 'Audi A1',
    'Un VW Polo îmbrăcat în costum Audi: materiale excelente la interior, dimensiuni mici pentru oraș și 100% legal pe 1.0/1.2 TFSI și 1.6 TDI.',
    'Foarte chic și ușor de parcat în oraș (3,97 m), cu costuri de întreținere rezonabile din grupul VW.',
    ['Sub 4 metri lungime cu interior premium', '1.0 TFSI 95, 1.2 TFSI 86 și 1.6 TDI 90/105 sunt legale', 'Mecanică Volkswagen ușor de reparat'],
    ['Spațiu modest pe bancheta din spate', 'Preț SH mai mare decât pe Polo V'],
    [
      ['12-tfsi-86', '1.2 TFSI 86', 'CBZA', 'benzina', 1197, 63, 86, 1115, 'Manuală 5', 'FWD', 'Euro 5', 5.5, 118, 7900, '2010–2015', [88, 82, 85, 88], 'Agil în oraș și 100% legal.'],
      ['10-tfsi-95', '1.0 TFSI 95', 'CHZB', 'benzina', 999, 70, 95, 1135, 'Manuală 5', 'FWD', 'Euro 6', 4.9, 97, 9800, '2015–2018', [94, 87, 91, 86], 'Euro 6 pe curea, super economic și legal (0,0617 kW/kg).'],
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1215, 'Manuală 5', 'FWD', 'Euro 5', 4.3, 99, 8400, '2010–2015', [91, 84, 96, 87], 'Consum minuscul și 100% legal.'],
      ['14-tfsi-125', '1.4 TFSI 125', 'CZCA', 'benzina', 1395, 92, 125, 1190, 'DSG', 'FWD', 'Euro 6', 5.6, 119, 10900, '2015–2018', [89, 86, 84, 83], 'Zonă de amendă (0,0773 kW/kg) — mergi pe 1.0 TFSI 95!']
    ]
  ],
  [
    'audi-a1-gb', 'audi', 'A1 Sportback (GB)', 'Generația II (2018–2026)', 2018, 2026, 'hatchback',
    [4029, 1740, 1409, 2563, 335], 'Audi A1', 'Audi A1',
    'Design sportiv agresiv, 5 uși standard, bord digital Virtual Cockpit și motoare 25/30 TFSI 100% legale.',
    'O mașină mică premium modernă și foarte cool: 25 TFSI (95 CP) și 30 TFSI (110/116 CP) sunt legale.',
    ['Design super sportiv cu bord digital standard', 'Portbagaj decent (335 l) și 5 uși', '25 TFSI și 30 TFSI S tronic sunt 100% legale'],
    ['35 TFSI 150 CP depășește pragul legal', 'Preț ridicat pentru clasa mică'],
    [
      ['25-tfsi-95', '25 TFSI 95', 'DKLA', 'benzina', 999, 70, 95, 1165, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 120, 16900, '2018–2026', [90, 87, 87, 77], 'Economic, modern și confortabil sub limită.'],
      ['30-tfsi-110', '30 TFSI 110 S tronic', 'DLAA', 'benzina', 999, 81, 110, 1200, 'DSG', 'FWD', 'Euro 6', 5.6, 126, 19400, '2018–2026', [95, 86, 85, 74], 'Automat, fâșneț și 100% legal (0,0675 kW/kg)!'],
      ['35-tfsi-150', '35 TFSI 150 S tronic', 'DPCA', 'benzina', 1498, 110, 150, 1240, 'DSG', 'FWD', 'Euro 6', 6.1, 137, 22400, '2018–2026', [86, 86, 80, 68], 'Interzis pentru începători (0,0887 kW/kg).']
    ]
  ],
  [
    'audi-a3-8p', 'audi', 'A3 (8P)', 'Generația II (2003–2012)', 2003, 2012, 'hatchback',
    [4292, 1765, 1423, 2578, 370], 'Audi A3 (8P)', 'Audi A3',
    'Unul dintre cele mai iubite hatchback-uri SH din România: calitate interioară remarcabilă pentru preț și mecanică de Golf V/VI.',
    'O alegere excelentă la 4.000–6.500 €: mergi pe 1.6 benzină 102 CP, 1.9 TDI 105 sau 1.6 TDI 105.',
    ['Calitate a materialelor peste mulți rivali mai noi', '1.6 MPI, 1.9 TDI și 1.6 TDI sunt 100% legale', 'Ușor de revândut în România'],
    ['2.0 TDI 140 intră în zona de amendă pe 8P (0,0757)', 'Evită 1.4 TFSI timpuriu fără istoric de lanț'],
    [
      ['16-102', '1.6 102', 'BSE', 'benzina', 1595, 75, 102, 1280, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 170, 4200, '2003–2010', [92, 91, 70, 95], 'Simplu, indestructibil și ideal cu GPL.'],
      ['19-tdi-105', '1.9 TDI 105', 'BXE', 'diesel', 1896, 77, 105, 1355, 'Manuală 5', 'FWD', 'Euro 4', 5.2, 134, 4800, '2003–2010', [97, 90, 90, 94], 'Foarte rezistent și 100% legal.'],
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1365, 'Manuală 5', 'FWD', 'Euro 5', 4.5, 114, 5900, '2009–2012', [94, 84, 95, 92], 'Euro 5 economic și 100% legal.'],
      ['20-tdi-140', '2.0 TDI 140 CR', 'CBAB', 'diesel', 1968, 103, 140, 1360, 'Manuală 6', 'FWD', 'Euro 5', 5.1, 129, 6400, '2008–2012', [91, 86, 89, 90], 'Zonă de amendă (0,0757 kW/kg) — mergi pe 1.6 TDI 105 sau 1.9 TDI!']
    ]
  ],
  [
    'audi-a3-8v', 'audi', 'A3 Sportback (8V)', 'Generația III (2013–2020)', 2013, 2020, 'hatchback',
    [4313, 1785, 1426, 2637, 380], 'Audi A3 (8V)', 'Audi A3',
    'Interior minimalist superb care arată modern și azi, calitate germană impecabilă și motoare Euro 6 eficiente.',
    'Premium compact de top la 10.500–15.500 €: 1.0 TFSI 115, 1.4 TFSI 125 și 1.6 TDI 110/116 sunt 100% legale.',
    ['Interior premium care rezistă excelent în timp', '1.0 TFSI, 1.4 TFSI 125 și 1.6 TDI sunt 100% legale', 'Confort și izolare fonică superioare'],
    ['2.0 TDI 150 și 1.5/2.0 TFSI depășesc pragul legal', 'Costuri ușor mai mari decât pe Golf VII'],
    [
      ['10-tfsi-115', '1.0 TFSI 115', 'CHZD', 'benzina', 999, 85, 115, 1255, 'Manuală 6', 'FWD', 'Euro 6', 5.2, 107, 11900, '2016–2020', [91, 87, 88, 84], 'Agil, economic și 100% legal (0,0677 kW/kg).'],
      ['16-tdi-116', '1.6 TDI 116', 'DDYA', 'diesel', 1598, 85, 116, 1335, 'DSG', 'FWD', 'Euro 6', 4.4, 108, 13400, '2017–2020', [96, 87, 95, 82], 'Automat S tronic, consum mic și legal!'],
      ['14-tfsi-125', '1.4 TFSI 125', 'CZCA', 'benzina', 1395, 92, 125, 1280, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 119, 12600, '2014–2018', [93, 86, 84, 83], '4 cilindri rafinați și legal (0,0719 kW/kg).'],
      ['20-tdi-150', '2.0 TDI 150 S tronic', 'CRLB', 'diesel', 1968, 110, 150, 1380, 'DSG', 'FWD', 'Euro 6', 4.9, 118, 14900, '2013–2020', [94, 88, 90, 78], 'Zonă de amendă (0,0797 kW/kg) — mergi pe 1.6 TDI 116!']
    ]
  ],
  [
    'audi-a3-8y', 'audi', 'A3 Sportback (8Y)', 'Generația IV (2020–2026)', 2020, 2026, 'hatchback',
    [4343, 1816, 1449, 2636, 380], 'Audi A3', 'Audi A3',
    'Ultima generație A3: aspect tăios, bord complet digital și butoane fizice pentru climă (mai ușor de folosit decât pe Golf 8!).',
    'Alege 30 TFSI (110 CP) sau 30 TDI (116 CP) — ambele sunt 100% legale și extrem de rafinate.',
    ['Ergonomie superioară (păstrează butoane fizice pentru climă)', '30 TFSI 110 și 30 TDI 116 sunt 100% legale', 'Design modern și sigur'],
    ['35 TFSI 150 și 35 TDI 150 intră în zona de amendă', 'Preț SH de peste 21.000 €'],
    [
      ['30-tfsi-110', '30 TFSI 110 S tronic', 'DLAA', 'benzina', 999, 81, 110, 1320, 'DSG', 'FWD', 'Euro 6', 5.4, 121, 22500, '2020–2024', [92, 86, 86, 70], 'Mild-hybrid automat, silențios și 100% legal (0,0614 kW/kg).'],
      ['30-tdi-116', '30 TDI 116', 'DTRD', 'diesel', 1968, 85, 116, 1420, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 115, 22900, '2020–2026', [93, 88, 95, 70], 'Consum de 4,4 l/100km și marjă legală amplă!'],
      ['35-tfsi-150', '35 TFSI 150 S tronic', 'DXDB', 'benzina', 1498, 110, 150, 1395, 'DSG', 'FWD', 'Euro 6', 5.8, 131, 25400, '2020–2026', [91, 86, 82, 66], 'Zonă de amendă (0,0789 kW/kg) — mergi pe 30 TFSI sau 30 TDI!']
    ]
  ],
  [
    'audi-a4-b7', 'audi', 'A4 (B7)', 'Generația B7 (2004–2008)', 2004, 2008, 'sedan',
    [4586, 1772, 1427, 2648, 460], 'Audi A4 (B7)', 'Audi A4',
    'Un Audi clasic foarte îndrăgit pe piața SH din România la 3.500–5.000 €, renumit pentru interiorul solid și 1.9 TDI 116 CP.',
    'Dacă vrei Audi accesibil și legal, caută 1.6 102 CP, 1.9 TDI 116 CP sau 2.0 TDI 140 CP (cod BPW cu 8 valve).',
    ['Calitate interioară remarcabilă pentru vârsta ei', '1.9 TDI 116 CP și 2.0 TDI 140 CP sunt legale', 'Preț accesibil la achiziție'],
    ['Suspensie față multi-braț mai scumpă de refăcut', 'Multe exemplare au kilometraj ridicat'],
    [
      ['16-102', '1.6 102', 'ALZ', 'benzina', 1595, 75, 102, 1375, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 184, 3600, '2004–2008', [84, 89, 65, 96], 'Simplu, fără turbină, 100% legal.'],
      ['19-tdi-116', '1.9 TDI 116', 'BKE/BRB', 'diesel', 1896, 85, 116, 1465, 'Manuală 5', 'FWD', 'Euro 4', 5.7, 152, 4400, '2004–2008', [96, 90, 86, 94], 'Cel mai recomandat A4 B7: legendar și 100% legal!'],
      ['20-tdi-140', '2.0 TDI 140', 'BPW', 'diesel', 1968, 103, 140, 1505, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 156, 4600, '2005–2008', [92, 82, 84, 93], 'Legal (0,0684 kW/kg); verifică axul pompei de ulei!']
    ]
  ],
  [
    'audi-a4-b8', 'audi', 'A4 (B8)', 'Generația B8 (2008–2015)', 2008, 2015, 'sedan',
    [4703, 1826, 1427, 2808, 480], 'Audi A4 (B8)', 'Audi A4',
    'Unul dintre cele mai cumpărate modele premium SH din România! Datorită greutății de ~1.530 kg, celebrul 2.0 TDI de 136/143/150 CP e 100% legal!',
    'Marea veste: Audi A4 B8 2.0 TDI (120, 136, 143 și 150 CP) este 100% legal pentru începători! Evită primele 1.8/2.0 TFSI care consumau ulei.',
    ['2.0 TDI 136/143/150 CP este super fiabil și 100% legal!', 'Design elegant care încă arată foarte bine', 'Confort excelent la drum lung'],
    ['Primele 1.8/2.0 TFSI (2008–2011) au avut consum mare de ulei', '2.0 TDI 177/190 CP depășește pragul legal'],
    [
      ['20-tdi-120', '2.0 TDI 120', 'CAGC', 'diesel', 1968, 88, 120, 1535, 'Manuală 6', 'FWD', 'Euro 5', 5.0, 119, 7200, '2008–2015', [88, 89, 90, 89], 'Confortabil sub limită și foarte economic.'],
      ['20-tdi-143', '2.0 TDI 143', 'CAGA', 'diesel', 1968, 105, 143, 1535, 'Manuală 6', 'FWD', 'Euro 5', 5.2, 129, 7900, '2008–2013', [98, 90, 89, 88], 'Cel mai căutat A4 B8: 143 CP, fiabil și 100% legal (0,0684 kW/kg)!'],
      ['20-tdi-150', '2.0 TDI 150', 'CJCD', 'diesel', 1968, 110, 150, 1555, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 119, 9400, '2013–2015', [96, 90, 91, 86], 'Facelift Euro 5/6 cu 150 CP — 100% legal (0,0707 kW/kg)!'],
      ['20-tdi-177', '2.0 TDI 177', 'CGLC', 'diesel', 1968, 130, 177, 1565, 'Automată', 'FWD', 'Euro 5', 5.4, 134, 9800, '2011–2015', [92, 88, 87, 84], 'Interzis pentru începători (0,0831 kW/kg).']
    ]
  ],
  [
    'audi-a4-b9', 'audi', 'A4 (B9)', 'Generația B9 (2015–2024)', 2015, 2024, 'break',
    [4738, 1842, 1435, 2820, 505], 'Audi A4 (B9)', 'Audi A4',
    'Interior de referință în clasa medie premium, liniște deplină la interior și motoare 35 TFSI / 35 TDI (150 CP) complet legale!',
    'Premium modern la 15.500–24.000 €: 30 TDI (122/136 CP), 35 TDI (150 CP) și 35 TFSI (150 CP) sunt toate 100% legale!',
    ['Motoarele 35 TFSI și 35 TDI (150 CP) sunt 100% legale!', 'Interior superb cu Virtual Cockpit', 'Consum redus și cutie S tronic rapidă'],
    ['40 TDI 190/204 CP depășește pragul legal', 'Revizii și asigurare de segment premium'],
    [
      ['30-tdi-136', '30 TDI 136 S tronic', 'DEUC', 'diesel', 1968, 100, 136, 1595, 'DSG', 'FWD', 'Euro 6', 4.7, 118, 18500, '2019–2024', [89, 89, 93, 74], 'Automat, consum mic și legal cu marjă mare.'],
      ['35-tfsi-150', '35 TFSI 150 S tronic', 'DLVB', 'benzina', 1984, 110, 150, 1565, 'DSG', 'FWD', 'Euro 6', 6.4, 144, 19800, '2018–2024', [92, 88, 78, 73], '110 kW / 1.565 kg = 0,0703 kW/kg — benzină 2.0 automat, 100% legal!'],
      ['35-tdi-150', '2.0 TDI 150 S tronic', 'DEUA', 'diesel', 1968, 110, 150, 1585, 'DSG', 'FWD', 'Euro 6', 4.8, 116, 17900, '2015–2020', [97, 89, 92, 75], '150 CP, cutie S tronic și 100% legal (0,0694 kW/kg)!'],
      ['40-tdi-190', '40 TDI 190 S tronic', 'DETA', 'diesel', 1968, 140, 190, 1625, 'DSG', 'FWD', 'Euro 6', 5.1, 128, 20900, '2015–2020', [95, 89, 89, 71], 'Interzis pentru începători (0,0862 kW/kg).']
    ]
  ],
  [
    'audi-a5-b8', 'audi', 'A5 (B8)', 'Generația I (2007–2016)', 2007, 2016, 'coupe',
    [4626, 1854, 1372, 2751, 455], 'Audi A5', 'Audi A5',
    'Unul dintre cele mai frumoase coupé-uri/Sportback-uri din ultimele decenii. Versiunile 2.0 TDI 136/143/150 CP sunt 100% legale!',
    'Look de coupé de vis, legal pentru începători: caută Audi A5 Sportback 2.0 TDI 143 sau 150 CP (0,069 kW/kg)!',
    ['Design spectaculos care nu se demodează', '2.0 TDI 136/143/150 CP sunt 100% legale', 'Varianta Sportback are 5 uși și hayon practic'],
    ['2.0 TDI 177/190 și 2.0 TFSI 211 depășesc pragul legal', 'Evită cutia automată Multitronic CVT cu rulaj mare'],
    [
      ['20-tdi-143', '2.0 TDI 143 Sportback', 'CAGA', 'diesel', 1968, 105, 143, 1595, 'Manuală 6', 'FWD', 'Euro 5', 5.1, 126, 9400, '2010–2013', [95, 89, 89, 85], '105 kW / 1.595 kg = 0,0658 kW/kg — coupé/Sportback 100% legal!'],
      ['20-tdi-150', '2.0 TDI 150 Sportback', 'CJCD', 'diesel', 1968, 110, 150, 1595, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 119, 11200, '2013–2016', [96, 90, 91, 83], 'Facelift super arătos, 150 CP și 100% legal (0,0690 kW/kg)!'],
      ['20-tdi-177', '2.0 TDI 177', 'CGLC', 'diesel', 1968, 130, 177, 1615, 'Automată', 'FWD', 'Euro 5', 5.3, 132, 11800, '2011–2016', [93, 88, 88, 81], 'Zonă de amendă (0,0805 kW/kg) — mergi pe versiunea de 150 CP!']
    ]
  ],
  [
    'audi-a6-c6', 'audi', 'A6 (C6)', 'Generația C6 (2004–2011)', 2004, 2011, 'sedan',
    [4927, 1855, 1459, 2843, 546], 'Audi A6 (C6)', 'Audi A6',
    'Limuzină germană mare cu prețuri SH foarte mici acum (4.500–7.000 €). Datorită greutății de ~1.640 kg, 2.0 TDI 136/140 CP e legal!',
    'Dacă vrei confort mare la buget mic, caută facelift-ul 2009–2011 cu 2.0 TDI 136 CP Common Rail (100% legal).',
    ['Confort de clasă mare și spațiu uriaș', '2.0 TDI 136/140 CP este 100% legal', 'Facelift-ul (2009+) are motorul fiabil Common Rail'],
    ['Costuri de întreținere mari pentru un buget de student', 'Versiunile 2.7/3.0 TDI sunt interzise și au impozit mare'],
    [
      ['20-tdi-136', '2.0 TDI 136 CR', 'CAGB', 'diesel', 1968, 100, 136, 1645, 'Manuală 6', 'FWD', 'Euro 5', 5.6, 139, 5900, '2009–2011', [92, 88, 86, 90], '100 kW / 1.645 kg = 0,0608 kW/kg — cel mai sigur A6 C6!'],
      ['20-tdi-170', '2.0 TDI 170 CR', 'CAHA', 'diesel', 1968, 125, 170, 1645, 'Manuală 6', 'FWD', 'Euro 5', 5.9, 149, 6600, '2009–2011', [91, 88, 83, 88], 'Zonă de amendă (0,0760 kW/kg) — mergi pe 136 CP!'],
      ['30-tdi-240', '3.0 TDI 240 quattro', 'CDYA', 'diesel', 2967, 176, 240, 1835, 'Automată', 'AWD', 'Euro 5', 7.9, 189, 7800, '2009–2011', [90, 86, 62, 84], 'Interzis pentru începători (0,0959 kW/kg).']
    ]
  ],
  [
    'audi-a6-c7', 'audi', 'A6 (C7)', 'Generația C7 (2011–2018)', 2011, 2018, 'sedan',
    [4933, 1874, 1455, 2912, 530], 'Audi A6 (C7)', 'Audi A6',
    'Una dintre cele mai căutate limuzine SH din România. 2.0 TDI Ultra de 150 CP este 100% legală, în timp ce 177/190 CP intră la limită/interzis!',
    'Vrei A6 C7 legal? Caută 2.0 TDI 150 CP (0,0645 kW/kg) — super confortabilă, Euro 6 și consum sub 5,5 l!',
    ['2.0 TDI 150 CP este 100% legală', 'Interior premium excelent și izolare fonică de top', 'Consum surprinzător de mic pe autostradă'],
    ['2.0 TDI 190 CP intră în zona de amendă (0,0805 kW/kg)', 'Aproape 5 metri lungime'],
    [
      ['20-tdi-150', '2.0 TDI 150 Ultra', 'CSUD', 'diesel', 1968, 110, 150, 1705, 'DSG', 'FWD', 'Euro 6', 4.9, 118, 14900, '2014–2018', [94, 89, 91, 79], '110 kW / 1.705 kg = 0,0645 kW/kg — limuzină Euro 6 100% legală!'],
      ['20-tdi-177', '2.0 TDI 177', 'CGLC', 'diesel', 1968, 130, 177, 1695, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 129, 12400, '2011–2014', [95, 88, 88, 82], 'Zonă de amendă (0,0767 kW/kg) — alege versiunea de 150 CP!'],
      ['20-tdi-190', '2.0 TDI 190 S tronic', 'CNHA', 'diesel', 1968, 140, 190, 1735, 'DSG', 'FWD', 'Euro 6', 5.1, 122, 16200, '2014–2018', [97, 89, 89, 76], 'Zonă de amendă (0,0807 kW/kg) — depășește pragul legal!']
    ]
  ],
  [
    'audi-q2', 'audi', 'Q2', 'Generația I (2016–2026)', 2016, 2026, 'suv',
    [4208, 1794, 1508, 2601, 405], 'Audi Q2', 'Audi Q2',
    'Mini-SUV urban premium foarte cool și compact (4,20 m): interior de A3, direcție progresivă și motoare 1.0 TFSI / 1.6 TDI 100% legale.',
    'Super ușor de condus și parcat în oraș cu badge Audi: alege 30 TFSI (110/116 CP) sau 30 TDI (116 CP).',
    ['Scurt (4,20 m) și ușor de parcat în oraș', 'Calitate interioară premium Audi', '30 TFSI și 30 TDI sunt 100% legale'],
    ['35 TFSI 150 CP depășește limita legală', 'Spațiu mediu pe bancheta din spate'],
    [
      ['30-tfsi-116', '30 TFSI 116', 'DKRF', 'benzina', 999, 85, 116, 1325, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 124, 17800, '2017–2026', [93, 87, 85, 76], 'Agil, modern și 100% legal (0,0642 kW/kg).'],
      ['30-tdi-116', '30 TDI 116 S tronic', 'DGTE', 'diesel', 1598, 85, 116, 1425, 'DSG', 'FWD', 'Euro 6', 4.7, 118, 18400, '2017–2022', [92, 87, 93, 75], 'Automat, consum mic și legal cu marjă mare!'],
      ['35-tfsi-150', '35 TFSI 150 S tronic', 'DADA', 'benzina', 1498, 110, 150, 1380, 'DSG', 'FWD', 'Euro 6', 6.1, 136, 21400, '2018–2026', [91, 86, 80, 70], 'Zonă de amendă (0,0797 kW/kg) — mergi pe 30 TFSI/TDI!']
    ]
  ],
  [
    'audi-q3-8u', 'audi', 'Q3 (8U)', 'Generația I (2011–2018)', 2011, 2018, 'suv',
    [4388, 1831, 1590, 2603, 460], 'Audi Q3', 'Audi Q3',
    'SUV compact premium foarte popular pe piața SH din România (11.000–15.500 €): 2.0 TDI 140/150 CP este 100% legal!',
    'Poziție înaltă, calitate Audi și 150 CP complet legal datorită masei proprii de ~1.560 kg.',
    ['2.0 TDI 120/140/150 CP este 100% legal', 'Dimensiuni compacte (4,38 m) dar portbagaj bun', 'Disponibil cu tracțiune quattro'],
    ['2.0 TDI 177/184 CP depășește limita legală', 'Infotainment de generație mai veche'],
    [
      ['14-tfsi-150', '1.4 TFSI 150', 'CZEA', 'benzina', 1395, 110, 150, 1475, 'DSG', 'FWD', 'Euro 6', 6.4, 136, 13600, '2015–2018', [89, 86, 78, 81], '110 kW / 1.475 kg = 0,0746 kW/kg — chiar sub limită (verifică masa din talon!).'],
      ['20-tdi-140', '2.0 TDI 140', 'CFFB', 'diesel', 1968, 103, 140, 1520, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 138, 11900, '2011–2014', [94, 90, 86, 84], 'Foarte fiabil și 100% legal (0,0678 kW/kg).'],
      ['20-tdi-150', '2.0 TDI 150 S tronic', 'DFGA', 'diesel', 1968, 110, 150, 1585, 'DSG', 'FWD', 'Euro 6', 5.2, 128, 14800, '2015–2018', [96, 89, 88, 79], 'Euro 6, automat, 150 CP și 100% legal (0,0694 kW/kg)!'],
      ['20-tdi-184', '2.0 TDI 184 quattro', 'CUWA', 'diesel', 1968, 135, 184, 1680, 'DSG', 'AWD', 'Euro 6', 5.9, 146, 15900, '2015–2018', [90, 88, 82, 76], 'Zonă de amendă (0,0804 kW/kg) — mergi pe versiunea de 150 CP!']
    ]
  ],
  [
    'audi-q3-f3', 'audi', 'Q3 (F3)', 'Generația II (2018–2026)', 2018, 2026, 'suv',
    [4484, 1849, 1616, 2680, 530], 'Audi Q3', 'Audi Q3',
    'Design sportiv inspirat de Q8, portbagaj mare (530 litri) și motoare 35 TFSI / 35 TDI (150 CP) complet legale!',
    'Un SUV premium modern foarte sigur: 35 TFSI 150 și 35 TDI 150 sunt ambele 100% legale datorită masei proprii.',
    ['35 TFSI 150 și 35 TDI 150 sunt 100% legale', 'Interior digital de top și banchetă glisantă', 'Disponibil și ca Sportback coupé'],
    ['Preț SH de peste 24.000 €', '40 TDI 190/200 CP depășește pragul legal'],
    [
      ['35-tfsi-150', '35 TFSI 150 S tronic', 'DADA', 'benzina', 1498, 110, 150, 1570, 'DSG', 'FWD', 'Euro 6', 6.5, 146, 26500, '2018–2026', [94, 86, 77, 64], '110 kW / 1.570 kg = 0,0701 kW/kg — automat și 100% legal!'],
      ['35-tdi-150', '35 TDI 150 S tronic', 'DFGA', 'diesel', 1968, 110, 150, 1655, 'DSG', 'FWD', 'Euro 6', 5.3, 136, 26900, '2018–2026', [96, 89, 88, 63], 'Consum excelent și legal (0,0665 kW/kg)!'],
      ['40-tdi-200', '40 TDI 200 quattro', 'DTUA', 'diesel', 1968, 147, 200, 1735, 'DSG', 'AWD', 'Euro 6', 6.2, 160, 31500, '2020–2026', [89, 89, 80, 57], 'Interzis pentru începători (0,0847 kW/kg).']
    ]
  ],
  [
    'audi-q5-8r', 'audi', 'Q5 (8R)', 'Generația I (2008–2017)', 2008, 2017, 'suv',
    [4629, 1898, 1653, 2807, 540], 'Audi Q5', 'Audi Q5',
    'SUV premium de clasă medie extrem de apreciat în România: 2.0 TDI 143/150 CP este 100% legal datorită greutății de ~1.780 kg!',
    'Poți conduce legal un Audi Q5: caută 2.0 TDI 143/150 CP (0,061 kW/kg) — chiar și 177 CP intră în zona de limită, dar 150 CP e 100% sigur.',
    ['2.0 TDI 143 și 150 CP sunt 100% legale', 'Calitate interioară și izolare fonică excelente', 'Foarte stabil pe zăpadă cu quattro'],
    ['2.0 TDI 190 și 3.0 TDI depășesc pragul legal', 'Întreținere scumpă la cutia S tronic dacă nu a avut schimburi de ulei'],
    [
      ['20-tdi-143', '2.0 TDI 143', 'CAGA', 'diesel', 1968, 105, 143, 1755, 'Manuală 6', 'FWD', 'Euro 5', 5.9, 149, 11400, '2009–2013', [91, 89, 83, 84], '105 kW / 1.755 kg = 0,0598 kW/kg — foarte sigur sub limită!'],
      ['20-tdi-150', '2.0 TDI 150 quattro', 'CJCD', 'diesel', 1968, 110, 150, 1825, 'Manuală 6', 'AWD', 'Euro 6', 5.8, 146, 13900, '2013–2017', [95, 90, 84, 80], '4x4 quattro, 150 CP și 100% legal (0,0603 kW/kg)!'],
      ['20-tdi-190', '2.0 TDI 190 quattro', 'CNHA', 'diesel', 1968, 140, 190, 1860, 'DSG', 'AWD', 'Euro 6', 6.0, 149, 15900, '2014–2017', [94, 89, 82, 77], 'Zonă de amendă (0,0753 kW/kg) — mergi pe 150 CP!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // MERCEDES-BENZ (12 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'mercedes-clasa-a-w169', 'mercedes-benz', 'Clasa A (W169)', 'Generația II (2004–2012)', 2004, 2012, 'hatchback',
    [3883, 1764, 1593, 2568, 435], 'Mercedes-Benz A-Class (W169)', 'Mercedes-Benz A-Class',
    'Compactă înaltă și foarte scurtă (3,88 m) cu podea dublă sigură și portbagaj surprinzător de mare (435 l).',
    'Ușor de parcat în oraș și accesibilă SH (3.500–5.200 €); toate versiunile 150, 160, 170, 180 CDI sunt legale.',
    ['Lungime de doar 3,88 m dar portbagaj de 435 litri', 'Poziție înaltă și vizibilitate bună', 'Toate motoarele populare sunt 100% legale'],
    ['Manopera în service poate fi mai scumpă din cauza compartimentului motor înghesuit', 'Evită cutia automată Autotronic CVT cu mulți km'],
    [
      ['a150-95', 'A 150 / A 160 95 CP', 'M266', 'benzina', 1498, 70, 95, 1225, 'Manuală 5', 'FWD', 'Euro 4', 6.5, 148, 3900, '2004–2012', [88, 86, 77, 95], 'Aspirat simplu și 100% legal.'],
      ['a170-116', 'A 170 / A 180 116 CP', 'M266', 'benzina', 1699, 85, 116, 1240, 'Manuală 5', 'FWD', 'Euro 5', 6.8, 157, 4500, '2004–2012', [89, 87, 74, 94], 'Ceva mai sprinten, legal (0,0685 kW/kg).'],
      ['a180-cdi-109', 'A 180 CDI 109 CP', 'OM640', 'diesel', 1991, 80, 109, 1345, 'Manuală 6', 'FWD', 'Euro 4', 5.2, 137, 4300, '2004–2012', [90, 84, 89, 94], 'Motor Mercedes 2.0 diesel economic și 100% legal.']
    ]
  ],
  [
    'mercedes-clasa-a-w176', 'mercedes-benz', 'Clasa A (W176)', 'Generația III (2013–2018)', 2013, 2018, 'hatchback',
    [4299, 1780, 1433, 2699, 341], 'Mercedes-Benz A-Class (W176)', 'Mercedes-Benz A-Class',
    'Mercedes-ul care a schimbat complet imaginea Clasei A într-un hatchback sportiv super dorit de tineri! A 160, A 180, A 180 d și A 200 d sunt legale.',
    'Unul dintre cele mai populare hatchback-uri premium legale: A 180 d (1.5 Renault, consum 4,2 l) sau A 180 (122 CP).',
    ['Design sportiv care arată excelent', 'A 160, A 180, A 180 d și A 200 d (136 CP) sunt 100% legale', 'Motorul A 180 d (1.5 dCi) are întreținere foarte accesibilă'],
    ['Vizibilitate redusă pe lunetă — caută cu cameră marșarier', 'A 200 benzină 156 CP depășește pragul legal'],
    [
      ['a160-102', 'A 160 102 CP', 'M270', 'benzina', 1595, 75, 102, 1370, 'Manuală 6', 'FWD', 'Euro 6', 5.9, 128, 11800, '2015–2018', [86, 87, 82, 85], 'Motor Mercedes 1.6 turbo relaxat și 100% legal.'],
      ['a180-d-109', 'A 180 d 109 CP', 'OM607', 'diesel', 1461, 80, 109, 1395, 'Automată', 'FWD', 'Euro 6', 4.3, 103, 12900, '2013–2018', [97, 87, 96, 83], 'Celebru diesel 1.5 Renault, automat 7G-DCT și 100% legal!'],
      ['a180-122', 'A 180 122 CP', 'M270', 'benzina', 1595, 90, 122, 1395, 'Automată', 'FWD', 'Euro 6', 6.1, 133, 13200, '2013–2018', [94, 87, 80, 82], 'Rafinat, automat și legal cu marjă bună (0,0645 kW/kg).'],
      ['a200-d-136', 'A 200 d 136 CP', 'OM651', 'diesel', 2143, 100, 136, 1485, 'Automată', 'FWD', 'Euro 6', 4.7, 111, 14200, '2014–2018', [92, 88, 92, 80], 'Motor Mercedes 2.1 diesel rezistent și 100% legal (0,0673 kW/kg)!'],
      ['a200-156', 'A 200 156 CP', 'M270', 'benzina', 1595, 115, 156, 1395, 'Automată', 'FWD', 'Euro 6', 6.3, 136, 14800, '2013–2018', [88, 86, 78, 78], 'Interzis pentru începători (0,0824 kW/kg).']
    ]
  ],
  [
    'mercedes-clasa-a-w177', 'mercedes-benz', 'Clasa A (W177)', 'Generația IV (2018–2026)', 2018, 2026, 'hatchback',
    [4419, 1796, 1440, 2729, 370], 'Mercedes-Benz A-Class (W177)', 'Mercedes-Benz A-Class',
    'Interior spectaculos cu ecrane duble MBUX și lumină ambientală — visul multor tineri șoferi! A 160, A 180 (136 CP) și A 180 d (116 CP) sunt legale.',
    'Vrei interiorul MBUX legal? A 180 d (116 CP) și A 180 (136 CP, 0,0727 kW/kg) sunt ambele 100% legale!',
    ['Cel mai spectaculos interior din clasa compactă', 'A 180 d (116 CP) și A 180 (136 CP) sunt 100% legale', 'Siguranță de top (5 stele Euro NCAP)'],
    ['A 200 (163 CP) și A 200 d (150 CP) depășesc pragul legal', 'Prețuri SH de la ~19.500 €'],
    [
      ['a180-d-116', 'A 180 d 116 CP', 'OM608', 'diesel', 1461, 85, 116, 1445, 'Automată', 'FWD', 'Euro 6', 4.5, 116, 20900, '2018–2022', [95, 86, 95, 72], 'Super economic, automat și 100% legal (0,0588 kW/kg).'],
      ['a180-136', 'A 180 136 CP', 'M282', 'benzina', 1332, 100, 136, 1375, 'Automată', 'FWD', 'Euro 6', 5.9, 134, 21800, '2018–2026', [96, 85, 82, 71], '100 kW / 1.375 kg = 0,0727 kW/kg — automat, 136 CP și 100% legal!'],
      ['a200-163', 'A 200 163 CP', 'M282', 'benzina', 1332, 120, 163, 1385, 'Automată', 'FWD', 'Euro 6', 6.1, 138, 23900, '2018–2026', [93, 85, 80, 67], 'Interzis pentru începători (0,0866 kW/kg).']
    ]
  ],
  [
    'mercedes-clasa-b-w246', 'mercedes-benz', 'Clasa B (W246)', 'Generația II (2011–2018)', 2011, 2018, 'mpv',
    [4359, 1786, 1557, 2699, 488], 'Mercedes-Benz B-Class (W246)', 'Mercedes-Benz B-Class',
    'Fratele mai spațios și mai accesibil al Clasei A W176, cu vizibilitate excelentă și portbagaj mare (488 l).',
    'Un Mercedes confortabil, sigur și ușor de condus la 8.500–12.000 € unde B 180, B 180 d și B 200 d sunt 100% legale.',
    ['Poziție înaltă și spațiu interior generos', 'Mai ieftină SH decât Clasa A echivalentă', 'B 180, B 180 d și B 200 d sunt 100% legale'],
    ['Design mai practic decât sportiv', 'Suspensie ușor fermă cu pachet Sport'],
    [
      ['b180-122', 'B 180 122 CP', 'M270', 'benzina', 1595, 90, 122, 1425, 'Automată', 'FWD', 'Euro 6', 6.1, 134, 9600, '2012–2018', [89, 87, 80, 86], 'Rafinat, spațios și legal (0,0632 kW/kg).'],
      ['b180-d-109', 'B 180 d 109 CP', 'OM607', 'diesel', 1461, 80, 109, 1450, 'Automată', 'FWD', 'Euro 6', 4.4, 108, 9900, '2013–2018', [93, 87, 95, 86], 'Consum foarte mic și legalitate deplină.'],
      ['b200-d-136', 'B 200 d 136 CP', 'OM651', 'diesel', 2143, 100, 136, 1505, 'Automată', 'FWD', 'Euro 6', 4.8, 114, 10800, '2014–2018', [90, 88, 92, 84], 'Motor 2.1 Mercedes rezistent și legal (0,0664 kW/kg).']
    ]
  ],
  [
    'mercedes-clasa-b-w247', 'mercedes-benz', 'Clasa B (W247)', 'Generația III (2019–2026)', 2019, 2026, 'mpv',
    [4419, 1796, 1562, 2729, 455], 'Mercedes-Benz B-Class (W247)', 'Mercedes-Benz B-Class',
    'Toată tehnologia MBUX a Clasei A într-o caroserie mai înaltă, mai comodă și mai ușor de văzut din ea.',
    'Excelentă pentru siguranță și confort: B 180 (136 CP), B 180 d (116 CP) și chiar B 200 d (150 CP) sunt 100% legale!',
    ['Interior MBUX modern și vizibilitate excelentă', 'Chiar și B 200 d 150 CP este legal datorită masei!', 'Confort excelent la drum lung'],
    ['Prețuri SH de la ~18.500 €', 'B 200 benzină 163 CP depășește pragul legal'],
    [
      ['b180-136', 'B 180 136 CP', 'M282', 'benzina', 1332, 100, 136, 1435, 'Automată', 'FWD', 'Euro 6', 6.1, 136, 19800, '2019–2026', [89, 85, 80, 74], 'Automat, modern și 100% legal (0,0697 kW/kg).'],
      ['b180-d-116', 'B 180 d 116 CP', 'OM608', 'diesel', 1461, 85, 116, 1485, 'Automată', 'FWD', 'Euro 6', 4.6, 119, 19400, '2019–2022', [90, 86, 94, 75], 'Consum excelent și legal cu marjă mare.'],
      ['b200-d-150', 'B 200 d 150 CP', 'OM654q', 'diesel', 1950, 110, 150, 1535, 'Automată', 'FWD', 'Euro 6', 4.9, 128, 22400, '2019–2026', [92, 89, 91, 70], '150 CP Mercedes 2.0 diesel și 100% legal (0,0717 kW/kg)!']
    ]
  ],
  [
    'mercedes-clasa-c-w204', 'mercedes-benz', 'Clasa C (W204)', 'Generația III (2007–2014)', 2007, 2014, 'sedan',
    [4591, 1770, 1447, 2760, 475], 'Mercedes-Benz C-Class (W204)', 'Mercedes-Benz C-Class',
    'Unul dintre cele mai fiabile și robuste Mercedes-uri moderne, foarte căutat în România la 6.500–9.500 €.',
    'O berlină Mercedes clasică și legală: C 180 CDI (120 CP), C 200 CDI (136 CP) și C 180 (156 CP — pe facelift grea, verifică talonul!).',
    ['Calitate solidă și rezistență excelentă la uzură', 'C 180 CDI și C 200 CDI (136 CP) sunt 100% legale', 'Confort de drum lung superior'],
    ['C 220 CDI (170 CP) depășește clar limita legală', 'Tracțiunea spate necesită anvelope bune iarna'],
    [
      ['c180-cdi-120', 'C 180 CDI 120 CP', 'OM651', 'diesel', 2143, 88, 120, 1585, 'Manuală 6', 'RWD', 'Euro 5', 5.2, 128, 7200, '2010–2014', [88, 88, 89, 89], 'Motor 2.1 diesel relaxat, foarte confortabil sub prag.'],
      ['c200-cdi-136', 'C 200 CDI 136 CP', 'OM651', 'diesel', 2143, 100, 136, 1605, 'Automată', 'RWD', 'Euro 5', 5.4, 134, 8200, '2009–2014', [96, 89, 87, 87], '100 kW / 1.605 kg = 0,0623 kW/kg — vedeta W204 legală!'],
      ['c220-cdi-170', 'C 220 CDI 170 CP', 'OM651', 'diesel', 2143, 125, 170, 1610, 'Automată', 'RWD', 'Euro 5', 5.6, 139, 8900, '2009–2014', [97, 89, 85, 85], 'Zonă de amendă (0,0776 kW/kg) — mergi pe C 200 CDI!']
    ]
  ],
  [
    'mercedes-clasa-c-w205', 'mercedes-benz', 'Clasa C (W205)', 'Generația IV (2014–2021)', 2014, 2021, 'sedan',
    [4686, 1810, 1442, 2840, 480], 'Mercedes-Benz C-Class (W205)', 'Mercedes-Benz C-Class',
    'Un mini S-Class ca design și interior! Versiunile C 180 d (116/122 CP), C 200 d (136/160 CP) și C 160 (129 CP) sunt 100% legale!',
    'Cea mai elegantă berlină premium pentru un începător: alege C 200 d (136 CP) sau C 180 d — ambele sunt 100% legale.',
    ['Design și interior de mini S-Class', 'C 180 d, C 200 d (136 CP) și C 160 sunt 100% legale', 'Confort excelent cu cutia automată 7G/9G-Tronic'],
    ['C 220 d (170/194 CP) și C 200 (184 CP) depășesc pragul legal', 'Costuri premium la service și asigurare'],
    [
      ['c180-d-116', 'C 180 d 116 CP', 'OM626', 'diesel', 1598, 85, 116, 1505, 'Automată', 'RWD', 'Euro 6', 4.6, 112, 15400, '2014–2018', [90, 84, 94, 79], 'Consum mic și 100% legal (0,0565 kW/kg).'],
      ['c200-d-136', 'C 200 d 136 CP', 'OM626', 'diesel', 1598, 100, 136, 1545, 'Automată', 'RWD', 'Euro 6', 4.7, 115, 16900, '2015–2018', [94, 85, 93, 77], '100 kW / 1.545 kg = 0,0647 kW/kg — elegant, automat și legal!'],
      ['c200-d-160', 'C 200 d 160 CP (1.6 OM654)', 'OM654', 'diesel', 1597, 118, 160, 1585, 'Automată', 'RWD', 'Euro 6', 4.9, 124, 19800, '2018–2021', [93, 88, 91, 73], '118 kW / 1.585 kg = 0,0744 kW/kg — facelift 160 CP chiar sub limită (verifică talonul!).'],
      ['c220-d-194', 'C 220 d 194 CP', 'OM654', 'diesel', 1950, 143, 194, 1615, 'Automată', 'RWD', 'Euro 6', 5.0, 126, 21900, '2018–2021', [96, 90, 90, 69], 'Interzis pentru începători (0,0885 kW/kg).']
    ]
  ],
  [
    'mercedes-clasa-c-w206', 'mercedes-benz', 'Clasa C (W206)', 'Generația V (2021–2026)', 2021, 2026, 'sedan',
    [4751, 1820, 1437, 2865, 455], 'Mercedes-Benz C-Class (W206)', 'Mercedes-Benz C-Class',
    'Ecran central vertical uriaș ca pe S-Class și toate motoarele sunt mild-hybrid cu cutie 9G-Tronic. C 200 d (163 CP) și C 180 (170 CP) intră surprinzător în zona legală/limită!',
    'C 200 d (163 CP, 1.730 kg → 0,0694 kW/kg) este 100% legal datorită greutății proprii a noii platforme!',
    ['C 200 d (163 CP) este 100% legal!', 'Interior high-tech cu ecran MBUX uriaș', 'Confort de top și consum sub 5 l'],
    ['Preț SH de peste 30.000 €', 'C 220 d (200 CP) și C 200 (204 CP) sunt interzise'],
    [
      ['c200-d-163', 'C 200 d 163 CP MHEV', 'OM654M', 'diesel', 1993, 120, 163, 1730, 'Automată', 'RWD', 'Euro 6', 4.8, 125, 32900, '2021–2026', [92, 89, 92, 57], '120 kW / 1.730 kg = 0,0694 kW/kg — 163 CP și 100% legal!'],
      ['c180-170', 'C 180 170 CP MHEV', 'M254', 'benzina', 1496, 125, 170, 1650, 'Automată', 'RWD', 'Euro 6', 6.5, 146, 33500, '2021–2026', [89, 86, 77, 56], 'Zonă de amendă (0,0758 kW/kg) — mergi pe C 200 d!'],
      ['c220-d-200', 'C 220 d 200 CP MHEV', 'OM654M', 'diesel', 1993, 147, 200, 1755, 'Automată', 'RWD', 'Euro 6', 5.0, 130, 36500, '2021–2026', [94, 89, 90, 52], 'Interzis pentru începători (0,0838 kW/kg).']
    ]
  ],
  [
    'mercedes-cla-c117', 'mercedes-benz', 'CLA (C117)', 'Generația I (2013–2019)', 2013, 2019, 'coupe',
    [4630, 1777, 1432, 2699, 470], 'Mercedes-Benz CLA', 'Mercedes-Benz CLA',
    'Unul dintre cele mai atrăgătoare coupé-uri cu 4 uși pentru tineri, cu geamuri fără ramă și versiunile CLA 180 / 180 d / 200 d 100% legale!',
    'Design super sportiv cu 4 uși fără ramă: CLA 180 (122 CP), CLA 180 d (109 CP) și CLA 200 d (136 CP) sunt 100% legale!',
    ['Aspect dramatic de coupé cu 4 uși', 'CLA 180, CLA 180 d și CLA 200 d sunt 100% legale', 'Portbagaj surprinzător de mare (470 l)'],
    ['Spațiu la cap redus pe bancheta din spate', 'CLA 200 (156 CP) depășește limita legală'],
    [
      ['cla-180-122', 'CLA 180 122 CP', 'M270', 'benzina', 1595, 90, 122, 1430, 'Automată', 'FWD', 'Euro 6', 6.0, 130, 15900, '2013–2019', [94, 87, 81, 78], '122 CP, automat și 100% legal (0,0629 kW/kg)!'],
      ['cla-180-d-109', 'CLA 180 d 109 CP', 'OM607', 'diesel', 1461, 80, 109, 1455, 'Automată', 'FWD', 'Euro 6', 4.3, 104, 15600, '2014–2019', [95, 87, 96, 78], 'Consum foarte mic, costuri rezonabile și legal.'],
      ['cla-200-d-136', 'CLA 200 d 136 CP', 'OM651', 'diesel', 2143, 100, 136, 1525, 'Automată', 'FWD', 'Euro 6', 4.6, 111, 16900, '2014–2019', [94, 88, 93, 76], '136 CP Mercedes 2.1 diesel și 100% legal (0,0656 kW/kg)!'],
      ['cla-220-d-177', 'CLA 220 d 177 CP', 'OM651', 'diesel', 2143, 130, 177, 1545, 'Automată', 'FWD', 'Euro 6', 4.8, 117, 18400, '2015–2019', [91, 88, 91, 73], 'Interzis pentru începători (0,0841 kW/kg).']
    ]
  ],
  [
    'mercedes-gla-x156', 'mercedes-benz', 'GLA (X156)', 'Generația I (2014–2020)', 2014, 2020, 'suv',
    [4417, 1804, 1494, 2699, 421], 'Mercedes-Benz GLA', 'Mercedes-Benz GLA',
    'Crossover-ul compact pe baza Clasei A W176: mai înalt, mai confortabil pe gropi și legal pe GLA 180, GLA 180 d și GLA 200 d!',
    'Un crossover Mercedes accesibil SH (14.500–19.000 €): GLA 180 d și GLA 200 d (136 CP) sunt 100% legale.',
    ['Gardă la sol mai bună decât Clasa A', 'GLA 180, GLA 180 d și GLA 200 d sunt 100% legale', 'Ușor de condus și parcat'],
    ['Portbagaj și spațiu spate moderate', 'GLA 200 benzină 156 CP intră în zona de amendă'],
    [
      ['gla-180-122', 'GLA 180 122 CP', 'M270', 'benzina', 1595, 90, 122, 1435, 'Automată', 'FWD', 'Euro 6', 6.2, 138, 16400, '2015–2020', [91, 87, 79, 77], 'Automat, rafinat și 100% legal (0,0627 kW/kg).'],
      ['gla-180-d-109', 'GLA 180 d 109 CP', 'OM607', 'diesel', 1461, 80, 109, 1440, 'Automată', 'FWD', 'Euro 6', 4.5, 108, 15900, '2014–2020', [94, 87, 94, 78], 'Super economic și 100% legal.'],
      ['gla-200-d-136', 'GLA 200 d 136 CP', 'OM651', 'diesel', 2143, 100, 136, 1535, 'Automată', 'FWD', 'Euro 6', 4.8, 115, 17400, '2014–2020', [95, 88, 92, 76], '136 CP, cutie automată și 100% legal (0,0651 kW/kg)!']
    ]
  ],
  [
    'mercedes-gla-h247', 'mercedes-benz', 'GLA (H247)', 'Generația II (2020–2026)', 2020, 2026, 'suv',
    [4410, 1834, 1611, 2729, 435], 'Mercedes-Benz GLA', 'Mercedes-Benz GLA',
    'Mult mai înalt și mai spațios decât primul GLA, cu interior digital MBUX și versiunile GLA 180, GLA 180 d și GLA 200 d (150 CP) complet legale!',
    'Crossover Mercedes modern și sigur: GLA 180 (136 CP) și GLA 200 d (150 CP) sunt 100% legale!',
    ['Poziție de SUV veritabil și interior MBUX', 'GLA 180 (136 CP) și GLA 200 d (150 CP) sunt 100% legale', 'Confort excelent în oraș și pe autostradă'],
    ['Preț SH de peste 25.000 €', 'GLA 200 benzină 163 CP intră în zona de amendă'],
    [
      ['gla-180-136', 'GLA 180 136 CP', 'M282', 'benzina', 1332, 100, 136, 1485, 'Automată', 'FWD', 'Euro 6', 6.5, 148, 27900, '2020–2026', [91, 85, 77, 62], '100 kW / 1.485 kg = 0,0673 kW/kg — automat și legal!'],
      ['gla-200-d-150', 'GLA 200 d 150 CP', 'OM654q', 'diesel', 1950, 110, 150, 1615, 'Automată', 'FWD', 'Euro 6', 5.2, 136, 29400, '2020–2026', [94, 89, 89, 60], '110 kW / 1.615 kg = 0,0681 kW/kg — 150 CP Mercedes și 100% legal!'],
      ['gla-200-163', 'GLA 200 163 CP', 'M282', 'benzina', 1332, 120, 163, 1495, 'Automată', 'FWD', 'Euro 6', 6.6, 150, 29900, '2020–2026', [92, 85, 76, 59], 'Zonă de amendă (0,0803 kW/kg) — mergi pe GLA 180 sau GLA 200 d!']
    ]
  ],
  [
    'mercedes-clasa-e-w212', 'mercedes-benz', 'Clasa E (W212)', 'Generația IV (2009–2016)', 2009, 2016, 'sedan',
    [4868, 1854, 1471, 2874, 540], 'Mercedes-Benz E-Class (W212)', 'Mercedes-Benz E-Class',
    'Celebra limuzină Mercedes renumită pentru rezistența ei legendară. E 200 CDI (136 CP) și chiar E 220 CDI (170 CP pe versiuni grele) intră în discuție!',
    'Vrei o limuzină indestructibilă și legală? E 200 CDI (136 CP) are 0,0580 kW/kg — 100% legal și super confortabil!',
    ['E 200 CDI (136 CP) este 100% legal și extrem de confortabil', 'Motorul 2.1 diesel OM651 duce lejer sute de mii de km', 'Siguranță pasivă de top'],
    ['Lungă (4,87 m) și grea pentru parcările urbane', 'E 220 CDI (170 CP) intră foarte aproape de limită (verifică talonul!)'],
    [
      ['e200-cdi-136', 'E 200 CDI 136 CP', 'OM651', 'diesel', 2143, 100, 136, 1725, 'Automată', 'RWD', 'Euro 5', 5.7, 144, 10400, '2009–2016', [94, 90, 85, 84], '100 kW / 1.725 kg = 0,0580 kW/kg — 100% legal și super fiabil!'],
      ['e220-cdi-170', 'E 220 CDI 170 CP', 'OM651', 'diesel', 2143, 125, 170, 1735, 'Automată', 'RWD', 'Euro 6', 5.4, 132, 12400, '2013–2016', [97, 90, 87, 81], '125 kW / 1.735 kg = 0,0720 kW/kg — datorită masei mari, chiar și E 220 CDI e legal!'],
      ['e250-cdi-204', 'E 250 CDI 204 CP', 'OM651', 'diesel', 2143, 150, 204, 1785, 'Automată', 'RWD', 'Euro 6', 5.7, 139, 13400, '2013–2016', [91, 88, 84, 79], 'Interzis pentru începători (0,0840 kW/kg).']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // RENAULT (16 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'renault-clio-3', 'renault', 'Clio III', 'Generația III (2005–2012)', 2005, 2012, 'hatchback',
    [4027, 1720, 1497, 2575, 288], 'Renault Clio III', 'Renault Clio',
    'Mașina Anului 2006 în Europa, foarte sigură la vremea ei (5 stele Euro NCAP), confortabilă și ieftină acum la SH (2.600–4.000 €).',
    'O primă mașină excelentă pentru buget mic: 1.2 16V 75 CP și 1.5 dCi 75/86 CP sunt super fiabile și 100% legale.',
    ['Confortabilă pe denivelări și ușor de parcat', '1.2 16V 75 CP e extrem de simplu și fiabil', '100% legală pe toate versiunile normale'],
    ['Interior cu plastice care se uzează în timp', '1.2 75 CP e calm la drum lung'],
    [
      ['12-16v-75', '1.2 16V 75', 'D4F', 'benzina', 1149, 55, 75, 1090, 'Manuală 5', 'FWD', 'Euro 4', 6.1, 139, 2900, '2005–2012', [94, 91, 80, 98], 'Motorul ideal de începător: 4 cilindri, fără turbină, 100% legal.'],
      ['12-tce-100', '1.2 TCe 100', 'D4Ft', 'benzina', 1149, 74, 100, 1140, 'Manuală 5', 'FWD', 'Euro 5', 6.0, 137, 3400, '2007–2012', [88, 88, 81, 96], 'Mult mai vioi, fiabil și 100% legal.'],
      ['15-dci-86', '1.5 dCi 86', 'K9K', 'diesel', 1461, 63, 86, 1165, 'Manuală 5', 'FWD', 'Euro 4', 4.5, 117, 3300, '2005–2012', [92, 85, 95, 96], 'Consum foarte mic pentru navetă.']
    ]
  ],
  [
    'renault-clio-4', 'renault', 'Clio IV', 'Generația IV (2012–2019)', 2012, 2019, 'hatchback',
    [4062, 1732, 1448, 2589, 300], 'Renault Clio IV', 'Renault Clio',
    'Unul dintre cele mai bine vândute hatchback-uri SH din România! Arată super tineresc și are motoare 0.9 TCe și 1.5 dCi foarte economice.',
    'O alegere fantastică la 5.500–8.500 €: 1.2 16V 75 CP (simplu), 0.9 TCe 90 CP sau 1.5 dCi 90 CP — toate sunt 100% legale!',
    ['Design tineresc care arată încă super modern', '100% legală pe toate motoarele de volum (75–90 CP)', 'Piese ieftine (comune cu Dacia)'],
    ['Izolare fonică medie la autostradă', 'Vizibilitate redusă în spate pe 3/4'],
    [
      ['12-16v-75', '1.2 16V 75', 'D4F', 'benzina', 1149, 54, 73, 1059, 'Manuală 5', 'FWD', 'Euro 6', 5.8, 127, 6200, '2012–2019', [91, 91, 83, 92], 'Aspirat clasic fără turbină, super fiabil în oraș.'],
      ['09-tce-90', '0.9 TCe 90', 'H4Bt', 'benzina', 898, 66, 90, 1082, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 105, 7200, '2013–2019', [97, 87, 87, 90], 'Cel mai căutat Clio IV benzină: lanț, taxe mici și 100% legal!'],
      ['15-dci-90', '1.5 dCi 90', 'K9K', 'diesel', 1461, 66, 90, 1146, 'Manuală 5', 'FWD', 'Euro 6', 4.0, 90, 7400, '2013–2019', [98, 88, 98, 90], 'Consum real ~4 l/100km — campionul economiei pentru navetă!']
    ]
  ],
  [
    'renault-clio-5', 'renault', 'Clio V', 'Generația V (2019–2026)', 2019, 2026, 'hatchback',
    [4053, 1798, 1440, 2583, 391], 'Renault Clio V', 'Renault Clio',
    'Un salt uriaș la interior față de Clio IV: materiale moi, portbagaj uriaș pentru clasa mică (391 l) și versiune GPL din fabrică.',
    'Printre cele mai reușite mașini mici moderne: 1.0 TCe 90/100 GPL și 1.5 Blue dCi 100 sunt 100% legale!',
    ['Interior de calitate mult peste medie în clasa mică', 'Portbagaj imens de 391 litri', 'Disponibil cu GPL din fabrică (TCe 100)'],
    ['Versiunea 1.6 E-Tech Hybrid 145 depășește pragul legal', '1.3 TCe 130/140 depășește pragul legal'],
    [
      ['10-sce-65', '1.0 SCe 65', 'B4D', 'benzina', 999, 49, 65, 1090, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 118, 11200, '2019–2026', [84, 90, 87, 87], 'Simplu și economic pentru oraș.'],
      ['10-tce-90', '1.0 TCe 90', 'H4Dt', 'benzina', 999, 67, 90, 1157, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 118, 12900, '2020–2026', [94, 86, 87, 84], 'Echilibrat, silențios și 100% legal.'],
      ['10-tce-100-gpl', '1.0 TCe 100 GPL', 'H4Dt GPL', 'gpl', 999, 74, 100, 1185, 'Manuală 6', 'FWD', 'Euro 6', 6.7, 107, 13400, '2020–2026', [97, 87, 94, 83], 'GPL din fabrică, interior super modern și 100% legal!'],
      ['15-dci-100', '1.5 Blue dCi 100', 'K9K', 'diesel', 1461, 74, 100, 1248, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 108, 13200, '2019–2025', [92, 87, 97, 84], 'Consum de ~4 l/100km și legal cu marjă mare.'],
      ['16-etech-145', '1.6 E-Tech Hybrid 145', 'H4M HEV', 'hibrid', 1598, 105, 145, 1313, 'Automată', 'FWD', 'Euro 6', 4.3, 96, 16900, '2020–2026', [93, 86, 95, 76], 'Zonă de amendă (0,0800 kW/kg) — mergi pe TCe 100 GPL sau 1.5 dCi!']
    ]
  ],
  [
    'renault-megane-2', 'renault', 'Megane II', 'Generația II (2003–2009)', 2003, 2009, 'hatchback',
    [4209, 1777, 1458, 2625, 330], 'Renault Mégane II', 'Renault Mégane',
    'Foarte confortabilă, sigură (prima compactă de 5 stele Euro NCAP) și extrem de ieftină acum pe piața SH (2.000–3.200 €).',
    'Un hatchback confortabil la buget minim: caută 1.6 16V 110 CP (după 2006) sau 1.5 dCi 86/106 CP.',
    ['Prețuri SH de la ~2.000 €', 'Suspensie foarte moale pe drumurile românești', '100% legală pe motoarele 1.4, 1.6 și 1.5 dCi'],
    ['Mici probleme electrice pe exemplarele neîntreținute', 'Atenție la cuzineții 1.5 dCi la rulaje foarte mari'],
    [
      ['16-16v-110', '1.6 16V 110', 'K4M', 'benzina', 1598, 82, 110, 1225, 'Manuală 5', 'FWD', 'Euro 4', 7.0, 163, 2500, '2003–2009', [91, 88, 72, 98], 'Motor foarte rezistent, excelent cu GPL și 100% legal.'],
      ['15-dci-86', '1.5 dCi 86', 'K9K', 'diesel', 1461, 63, 86, 1245, 'Manuală 5', 'FWD', 'Euro 4', 4.6, 120, 2400, '2005–2009', [90, 83, 94, 98], 'Consum foarte mic și legal cu marjă mare.'],
      ['15-dci-106', '1.5 dCi 106', 'K9K', 'diesel', 1461, 78, 106, 1265, 'Manuală 6', 'FWD', 'Euro 4', 4.7, 124, 2800, '2005–2009', [92, 84, 93, 97], 'Cutie în 6 trepte și consum excelent la drum lung.']
    ]
  ],
  [
    'renault-megane-3', 'renault', 'Megane III', 'Generația III (2009–2016)', 2009, 2016, 'hatchback',
    [4302, 1808, 1471, 2641, 405], 'Renault Mégane III', 'Renault Mégane',
    'Unul dintre cele mai fiabile și recomandate hatchback-uri SH din România! A rezolvat problemele electrice de pe Megane II și are un 1.5 dCi 110 impecabil.',
    'Pariu ultra-sigur la 4.800–7.200 €: 1.6 16V 110 CP (pentru oraș) sau 1.5 dCi 110 CP (pentru drum lung) — ambele 100% legale!',
    ['Fiabilitate excelentă și costuri mici de întreținere', 'Portbagaj mare (405 l) și suspensie confortabilă', '1.6 16V, 1.5 dCi și 1.6 dCi 130 sunt toate 100% legale!'],
    ['Evită motorul 1.2 TCe 115/130 (2012–2016) predispus la consum de ulei', 'Spațiu mediu pe bancheta din spate'],
    [
      ['16-16v-110', '1.6 16V 110', 'K4M', 'benzina', 1598, 81, 110, 1265, 'Manuală 6', 'FWD', 'Euro 5', 6.8, 155, 5200, '2009–2015', [94, 92, 74, 94], 'Aspirat indestructibil, ideal pentru GPL și 100% legal!'],
      ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 81, 110, 1305, 'Manuală 6', 'FWD', 'Euro 5', 4.4, 106, 5800, '2009–2016', [98, 90, 96, 93], 'Regele fiabilității și economiei la 5.500 € — 100% legal!'],
      ['16-dci-130', '1.6 dCi 130', 'R9M', 'diesel', 1598, 96, 130, 1365, 'Manuală 6', 'FWD', 'Euro 5', 4.6, 104, 6500, '2011–2016', [92, 88, 94, 91], '130 CP pe lanț și tot 100% legal (0,0703 kW/kg)!']
    ]
  ],
  [
    'renault-megane-4', 'renault', 'Megane IV Grandtour', 'Generația IV (2016–2024)', 2016, 2024, 'break',
    [4626, 1814, 1449, 2712, 521], 'Renault Mégane IV', 'Renault Mégane',
    'Compactă foarte arătoasă, confortabilă și bine echipată la preț SH mult mai bun decât un Golf VII/VIII din același an.',
    'O alegere modernă și accesibilă (9.500–14.500 €): 1.5 Blue dCi 115 și 1.3 TCe 115 sunt 100% legale, iar 1.3 TCe 140 intră în zona de amendă.',
    ['Design foarte atrăgător cu semnătură luminoasă LED', 'Motorul 1.3 TCe (dezvoltat cu Mercedes) e excelent', '1.5 dCi 95/115 și 1.3 TCe 115 sunt 100% legale'],
    ['1.3 TCe 140 intră în zona de amendă', 'Ecranul vertical R-Link 2 are răspuns puțin lent'],
    [
      ['15-dci-115', '1.5 Blue dCi 115', 'K9K', 'diesel', 1461, 85, 115, 1385, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 108, 11200, '2018–2024', [96, 89, 96, 86], 'Super economic, confortabil și 100% legal (0,0614 kW/kg).'],
      ['13-tce-115', '1.3 TCe 115', 'H5H', 'benzina', 1332, 85, 115, 1340, 'Manuală 6', 'FWD', 'Euro 6', 5.7, 126, 11800, '2018–2023', [91, 88, 84, 85], '4 cilindri rafinați și fiabili, 100% legal!'],
      ['13-tce-140', '1.3 TCe 140 EDC', 'H5H', 'benzina', 1332, 103, 140, 1355, 'Automată', 'FWD', 'Euro 6', 5.9, 130, 13400, '2018–2024', [93, 88, 82, 82], 'Zonă de amendă (0,0760 kW/kg) — mergi pe 1.3 TCe 115 sau 1.5 dCi 115!'],
      ['18-rs-280', '1.8 TCe RS 280', 'M5P', 'benzina', 1798, 205, 280, 1480, 'Automată', 'FWD', 'Euro 6', 8.5, 169, 25900, '2018–2023', [84, 85, 52, 62], 'Interzis pentru începători (0,1385 kW/kg).']
    ]
  ],
  [
    'renault-megane-e-tech', 'renault', 'Megane E-Tech Electric', 'Generația V (2022–2026)', 2022, 2026, 'hatchback',
    [4200, 1768, 1505, 2685, 440], 'Renault Mégane E-Tech Electric', 'Renault Mégane',
    'Electrică modernă cu Google Maps integrat nativ în bord, finisaje excelente și 100% legală datorită puterii continue P.2!',
    'Super compactă (4,20 m), silențioasă, automată și 100% legală pentru începători.',
    ['Google Automotive integrat — cel mai bun sistem multimedia', 'Putere continuă P.2 ~55–68 kW → 100% legală!', 'Portbagaj mare de 440 litri'],
    ['Vizibilitate redusă pe lunetă', 'Preț SH de peste 21.000 €'],
    [
      ['ev40-130', 'EV40 130 CP', '5AM', 'electric', 0, 55, 130, 1588, 'Automată', 'FWD', 'Electric', 15.5, 0, 22400, '2022–2026', [86, 87, 94, 70], 'Putere continuă P.2 ~55 kW / 1.588 kg = 0,0346 kW/kg → 100% legală!', 96],
      ['ev60-220', 'EV60 220 CP', '6AM', 'electric', 0, 68, 220, 1708, 'Automată', 'FWD', 'Electric', 16.1, 0, 25900, '2022–2026', [92, 87, 93, 65], 'Deși are 220 CP de vârf, în talon la P.2 are 68 kW continui → 100% legală!', 160]
    ]
  ],
  [
    'renault-captur-1', 'renault', 'Captur I', 'Generația I (2013–2019)', 2013, 2019, 'suv',
    [4122, 1778, 1566, 2606, 377], 'Renault Captur (first generation)', 'Renault Captur',
    'Crossover-ul urban în două culori extrem de popular în România: scurt (4,12 m), cu banchetă glisantă și motoare 0.9 TCe / 1.5 dCi 100% legale.',
    'O mașină simpatică, ușor de parcat și economică la 7.500–10.500 €.',
    ['Poziție înaltă și lungime compactă (4,12 m)', '0.9 TCe 90 și 1.5 dCi 90/110 sunt 100% legale', 'Banchetă spate glisantă foarte practică'],
    ['Evită 1.2 TCe 120 (2013–2018)', 'Plastice tari la interior'],
    [
      ['09-tce-90', '0.9 TCe 90', 'H4Bt', 'benzina', 898, 66, 90, 1173, 'Manuală 5', 'FWD', 'Euro 6', 5.6, 114, 8400, '2013–2019', [94, 87, 85, 88], 'Fiabil pe lanț, economic și 100% legal.'],
      ['15-dci-90', '1.5 dCi 90 EDC', 'K9K', 'diesel', 1461, 66, 90, 1255, 'Automată', 'FWD', 'Euro 6', 4.3, 103, 9200, '2013–2019', [95, 86, 96, 86], 'Automat, consum de 4,3 l și 100% legal!'],
      ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 81, 110, 1265, 'Manuală 6', 'FWD', 'Euro 6', 4.2, 98, 9600, '2015–2019', [92, 88, 97, 86], 'Cutie în 6 trepte și legal la 0,0640 kW/kg.']
    ]
  ],
  [
    'renault-captur-2', 'renault', 'Captur II', 'Generația II (2020–2026)', 2020, 2026, 'suv',
    [4227, 1797, 1576, 2639, 422], 'Renault Captur (second generation)', 'Renault Captur',
    'Un crossover matur cu interior de calitate, banchetă glisantă (până la 536 l portbagaj!) și versiune ECO-G 100 cu GPL din fabrică.',
    'Unul dintre cele mai complete crossovere urbane: 1.0 TCe 100 GPL, 1.5 Blue dCi 115 și chiar 1.6 E-Tech Hybrid 145 sunt 100% legale!',
    ['Interior modern și portbagaj generos cu banchetă glisantă', 'TCe 100 GPL, 1.5 dCi 115 și E-Tech Hybrid 145 sunt 100% legale!', '5 stele Euro NCAP'],
    ['1.3 TCe 140 depășește ușor pragul legal', 'Suspensie puțin fermă pe jante de 18"'],
    [
      ['10-tce-100-gpl', '1.0 TCe 100 GPL', 'H4Dt GPL', 'gpl', 999, 74, 100, 1272, 'Manuală 6', 'FWD', 'Euro 6', 7.1, 118, 15900, '2020–2026', [97, 87, 92, 80], 'GPL din fabrică, costuri mici și 100% legal!'],
      ['15-dci-115', '1.5 Blue dCi 115', 'K9K', 'diesel', 1461, 85, 115, 1353, 'Automată', 'FWD', 'Euro 6', 4.6, 118, 16800, '2020–2022', [91, 88, 94, 78], 'Automat, consum mic și legal cu marjă mare.'],
      ['16-etech-145', '1.6 E-Tech Hybrid 145', 'H4M HEV', 'hibrid', 1598, 105, 145, 1438, 'Automată', 'FWD', 'Euro 6', 4.7, 106, 20900, '2021–2026', [95, 86, 93, 72], '105 kW / 1.438 kg = 0,0730 kW/kg — automat, hibrid și 100% legal!'],
      ['13-tce-140', '1.3 TCe 140 EDC', 'H5H', 'benzina', 1332, 103, 140, 1342, 'Automată', 'FWD', 'Euro 6', 6.0, 134, 18900, '2020–2025', [90, 88, 81, 75], 'Zonă de amendă (0,0768 kW/kg) — mergi pe TCe 100 GPL sau E-Tech 145!']
    ]
  ],
  [
    'renault-kadjar', 'renault', 'Kadjar', 'Generația I (2015–2022)', 2015, 2022, 'suv',
    [4489, 1836, 1613, 2646, 472], 'Renault Kadjar', 'Renault Kadjar',
    'Fratele tehnic al lui Nissan Qashqai J11, cu interior confortabil și prețuri SH foarte atractive (11.500–15.500 €).',
    'SUV spațios și economic: 1.5 dCi 110/115, 1.6 dCi 130 și 1.3 TCe 140 sunt 100% legale!',
    ['1.5 dCi 115, 1.6 dCi 130 și 1.3 TCe 140 sunt 100% legale', 'Confort bun pe drumuri denivelate', 'Preț SH bun față de Qashqai și Tiguan'],
    ['Evită 1.2 TCe 130 (2015–2018)', 'Infotainment ușor depășit pe modelele 2015–2018'],
    [
      ['15-dci-115', '1.5 Blue dCi 115', 'K9K', 'diesel', 1461, 85, 115, 1428, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 115, 12800, '2018–2021', [95, 89, 94, 83], 'Super economic și 100% legal (0,0595 kW/kg).'],
      ['16-dci-130', '1.6 dCi 130 4x4', 'R9M', 'diesel', 1598, 96, 130, 1536, 'Manuală 6', 'AWD', 'Euro 6', 5.2, 129, 13200, '2015–2018', [92, 88, 88, 82], '4x4 fiabil pe lanț și 100% legal (0,0625 kW/kg).'],
      ['13-tce-140', '1.3 TCe 140', 'H5H', 'benzina', 1332, 103, 140, 1405, 'Manuală 6', 'FWD', 'Euro 6', 6.3, 136, 14200, '2018–2022', [93, 88, 79, 80], '140 CP benzină, 4 cilindri și 100% legal (0,0733 kW/kg)!']
    ]
  ],
  [
    'renault-austral', 'renault', 'Austral', 'Generația I (2022–2026)', 2022, 2026, 'suv',
    [4510, 1825, 1618, 2667, 500], 'Renault Austral', 'Renault Austral',
    'SUV nou cu bord digital Google OpenR, materiale excelente și motor mild-hybrid 1.3 TCe 140/160 CP.',
    'SUV nou de top: versiunea 1.3 Mild Hybrid 140 CP (0,0694 kW/kg) este 100% legală!',
    ['Interior superb cu Google integrat nativ', '1.3 Mild Hybrid 140 CP este 100% legal', 'Banchetă spate glisantă și calitate excelentă'],
    ['1.3 160 CP intră în zona de amendă, iar E-Tech 200 e interzis', 'Preț de achiziție ridicat'],
    [
      ['13-mhev-140', '1.3 Mild Hybrid 140', 'H5H', 'benzina', 1332, 103, 140, 1485, 'Manuală 6', 'FWD', 'Euro 6', 6.2, 139, 28900, '2022–2026', [89, 88, 79, 61], '103 kW / 1.485 kg = 0,0694 kW/kg — modern și 100% legal!'],
      ['13-mhev-160', '1.3 Mild Hybrid 160 Auto', 'H5H', 'benzina', 1332, 116, 158, 1525, 'Automată', 'FWD', 'Euro 6', 6.3, 141, 31500, '2022–2026', [91, 88, 78, 58], 'Zonă de amendă (0,0761 kW/kg) — mergi pe versiunea de 140 CP!'],
      ['12-etech-200', '1.2 E-Tech Full Hybrid 200', 'HR12 HEV', 'hibrid', 1199, 147, 200, 1615, 'Automată', 'FWD', 'Euro 6', 4.8, 106, 35900, '2022–2026', [93, 85, 92, 53], 'Interzis pentru începători (0,0910 kW/kg).']
    ]
  ],
  [
    'renault-arkana', 'renault', 'Arkana', 'Generația I (2021–2026)', 2021, 2026, 'suv',
    [4568, 1821, 1571, 2720, 513], 'Renault Arkana', 'Renault Arkana',
    'SUV-coupé accesibil cu siluetă de BMW X4 și un succes uriaș în România! Ambele versiuni (TCe 140 și E-Tech Hybrid 145) sunt 100% legale!',
    'Look spectaculos de SUV-coupé și 100% legal pe ambele motoare de 140–145 CP!',
    ['Design SUV-coupé atrăgător cu portbagaj mare (513 l)', '1.3 TCe 140 EDC și E-Tech Hybrid 145 sunt 100% legale!', 'Cutie automată standard pe toată gama'],
    ['Vizibilitate redusă pe lunetă', '1.3 TCe 160 depășește pragul legal'],
    [
      ['13-tce-140', '1.3 TCe 140 EDC', 'H5H', 'benzina', 1332, 103, 140, 1411, 'Automată', 'FWD', 'Euro 6', 5.9, 132, 22400, '2021–2026', [95, 88, 82, 70], '103 kW / 1.411 kg = 0,0730 kW/kg — automat, 140 CP și 100% legal!'],
      ['16-etech-145', '1.6 E-Tech Hybrid 145', 'H4M HEV', 'hibrid', 1598, 105, 145, 1510, 'Automată', 'FWD', 'Euro 6', 4.9, 108, 24400, '2021–2026', [96, 86, 91, 67], '105 kW / 1.510 kg = 0,0695 kW/kg — hibrid automat, super economic și 100% legal!'],
      ['13-tce-160', '1.3 TCe 160 EDC', 'H5H', 'benzina', 1332, 116, 158, 1422, 'Automată', 'FWD', 'Euro 6', 6.0, 134, 24900, '2021–2025', [88, 88, 81, 66], 'Zonă de amendă (0,0816 kW/kg) — alege 140 sau E-Tech 145!']
    ]
  ],
  [
    'renault-fluence', 'renault', 'Fluence', 'Generația I (2010–2016)', 2010, 2016, 'sedan',
    [4618, 1809, 1479, 2702, 530], 'Renault Fluence', 'Renault Fluence',
    'Berlina confortabilă bazată pe Megane III: spațiu mare în spate, portbagaj de 530 litri și prețuri SH foarte mici (4.800–7.200 €).',
    'O alternativă super confortabilă și ieftină la Octavia/Logan, cu toate motoarele 100% legale!',
    ['Portbagaj uriaș (530 l) și suspensie foarte moale', '100% legală pe toate versiunile (1.6 110 și 1.5 dCi 90/110)', 'Preț SH extrem de avantajos'],
    ['Lungă (4,62 m) fără senzor/cameră pe versiunile de bază', 'Design mai cuminte'],
    [
      ['16-16v-110', '1.6 16V 110', 'K4M', 'benzina', 1598, 81, 110, 1295, 'Manuală 5', 'FWD', 'Euro 5', 6.9, 155, 5400, '2010–2016', [90, 92, 74, 93], 'Fiabil, simplu și ideal pentru GPL.'],
      ['15-dci-90', '1.5 dCi 90', 'K9K', 'diesel', 1461, 66, 90, 1315, 'Manuală 5', 'FWD', 'Euro 5', 4.5, 115, 5600, '2010–2015', [88, 89, 95, 93], 'Consum minuscul și 100% legal.'],
      ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 81, 110, 1335, 'Manuală 6', 'FWD', 'Euro 5', 4.6, 119, 6400, '2010–2016', [94, 90, 94, 91], 'Cel mai echilibrat Fluence, super confortabil la drum lung.']
    ]
  ],
  [
    'renault-scenic-3', 'renault', 'Scénic III', 'Generația III (2009–2016)', 2009, 2016, 'mpv',
    [4344, 1845, 1637, 2702, 470], 'Renault Scénic III', 'Renault Scénic',
    'Monovolum extrem de practic, luminos și confortabil, cu 3 scaune individuale pe spate și motorizări 1.5/1.6 dCi fiabile.',
    'O mașină practică, ușor de văzut din ea și 100% legală la 5.000–7.500 €.',
    ['Vizibilitate excelentă și spațiu generos în 4,34 m', '1.6 16V, 1.5 dCi 110 și 1.6 dCi 130 sunt 100% legale', 'Preț SH foarte bun'],
    ['Instrumentar de bord digital pe centru (cere acomodare)', 'Evită motorul 1.2 TCe'],
    [
      ['16-16v-110', '1.6 16V 110', 'K4M', 'benzina', 1598, 81, 110, 1395, 'Manuală 6', 'FWD', 'Euro 5', 7.3, 169, 5200, '2009–2015', [84, 91, 70, 93], 'Simplu mecanic și 100% legal.'],
      ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 81, 110, 1465, 'Manuală 6', 'FWD', 'Euro 5', 4.7, 118, 5900, '2009–2016', [93, 90, 93, 92], 'Consum mic și fiabilitate testată.'],
      ['16-dci-130', '1.6 dCi 130', 'R9M', 'diesel', 1598, 96, 130, 1505, 'Manuală 6', 'FWD', 'Euro 5', 4.8, 114, 6800, '2011–2016', [91, 88, 92, 90], '130 CP, agil și 100% legal (0,0638 kW/kg).']
    ]
  ],
  [
    'renault-zoe', 'renault', 'Zoe', 'Generația I / II (2013–2024)', 2013, 2024, 'city',
    [4087, 1787, 1562, 2588, 338], 'Renault Zoe', 'Renault Zoe',
    'Una dintre cele mai accesibile electrice reale din România (8.500–14.500 €), cu autonomie reală de 260–340 km pe bateria de 52 kWh!',
    'Super electrică SH pentru oraș și navetă: 100% legală (P.2 de 51 kW), automată și cost minuscul per km!',
    ['Autonomie reală excelentă (300+ km pe ZE50)', 'Putere continuă P.2 de 51 kW → 100% legală!', 'Încărcare AC rapidă la 22 kW la stații publice'],
    ['La exemplarele vechi (2013–2019) verifică să fie cu bateria cumpărată (nu închiriată)', 'Rezultat slab Euro NCAP pe facelift-ul 2021 fără airbaguri cortină'],
    [
      ['r110-ze40', 'R110 ZE40 (41 kWh)', '5AM', 'electric', 0, 51, 108, 1500, 'Automată', 'FWD', 'Electric', 15.2, 0, 9400, '2018–2020', [91, 87, 95, 88], 'Putere continuă P.2 ~51 kW / 1.500 kg = 0,0340 kW/kg → 100% legală!', 80],
      ['r135-ze50', 'R135 ZE50 (52 kWh)', '6AM', 'electric', 0, 51, 135, 1577, 'Automată', 'FWD', 'Electric', 15.6, 0, 13400, '2020–2024', [95, 88, 94, 83], 'Autonomie de ~320 km, sprintenă și 100% legală (P.2 = 51 kW)!', 100]
    ]
  ],
  [
    'renault-5-e-tech', 'renault', 'Renault 5 E-Tech', 'Generația I (2024–2026)', 2024, 2026, 'city',
    [3922, 1774, 1498, 2540, 326], 'Renault 5 E-Tech', 'Renault 5 E-Tech',
    'Mașina Anului 2025 în Europa! Design retro-futurist absolut superb, Google integrat și 100% legală pentru începători!',
    'Cea mai cool mașină electrică mică din 2025–2026: sub 4 metri, automată, autonomie 300–400 km și 100% legală!',
    ['Design retro-modern adorat de toată lumea', '100% legală pe ambele versiuni (putere continuă P.2 ~50–55 kW)', 'Sub 4 metri cu Google Maps nativ'],
    ['Spațiu modest pe bancheta din spate', 'Preț de mașină nouă (25.000–31.000 €)'],
    [
      ['e-tech-120', 'Urban Range 120 CP (40 kWh)', '6AM', 'electric', 0, 50, 120, 1350, 'Automată', 'FWD', 'Electric', 14.5, 0, 25900, '2025–2026', [91, 88, 96, 66], 'Putere continuă P.2 ~50 kW → 100% legală, autonomie ~310 km!', 90],
      ['e-tech-150', 'Comfort Range 150 CP (52 kWh)', '6AM', 'electric', 0, 55, 150, 1449, 'Automată', 'FWD', 'Electric', 14.9, 0, 29900, '2024–2026', [96, 88, 95, 60], 'Putere continuă P.2 ~55 kW → 100% legală, autonomie ~400 km!', 110]
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // PEUGEOT (10 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'peugeot-207', 'peugeot', '207', 'Generația I (2006–2014)', 2006, 2014, 'hatchback',
    [4030, 1748, 1472, 2540, 270], 'Peugeot 207', 'Peugeot 207',
    'Hatchback compact confortabil, bine construit și foarte ieftin pe piața SH (2.600–4.000 €), cu dieselul 1.4/1.6 HDi extrem de economic.',
    'O primă mașină cinstită la 3.000 €: caută 1.4 8V (73 CP) sau 1.4/1.6 HDi 90 CP (evită 1.6 VTi/THP).',
    ['Preț SH mic și interior plăcut', '1.4 8V și 1.4/1.6 HDi sunt 100% legale și economice', 'Stabilitate bună pe drum'],
    ['Evită motoarele 1.4/1.6 VTi și THP (Prince) cu consum de ulei', 'Spațiu modest în spate'],
    [
      ['14-73', '1.4 8V 73', 'TU3A', 'benzina', 1360, 54, 73, 1140, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 149, 2800, '2006–2012', [88, 88, 77, 98], 'Simplu, clasic, fără problemele motorului VTi.'],
      ['14-hdi-68', '1.4 HDi 68', 'DV4TD', 'diesel', 1398, 50, 68, 1165, 'Manuală 5', 'FWD', 'Euro 4', 4.5, 115, 2900, '2006–2012', [90, 88, 95, 98], 'Consum foarte mic și mecanică rezistentă.'],
      ['16-hdi-90', '1.6 HDi 90', 'DV6TED4', 'diesel', 1560, 66, 90, 1215, 'Manuală 5', 'FWD', 'Euro 5', 4.5, 112, 3400, '2007–2014', [92, 87, 95, 96], 'Cel mai bun motor pe 207: fără volantă cu masă dublă pe multe versiuni, 100% legal.']
    ]
  ],
  [
    'peugeot-208-1', 'peugeot', '208 I', 'Generația I (2012–2019)', 2012, 2019, 'hatchback',
    [3973, 1739, 1460, 2538, 285], 'Peugeot 208 (first generation)', 'Peugeot 208',
    'Volan mic sportiv i-Cockpit, dimensiuni sub 4 metri și dieseluri 1.6 BlueHDi extrem de economice.',
    'Super ușor de parcat în oraș la 5.800–8.500 €: 1.6 BlueHDi 75/100 CP este alegerea cea mai fiabilă!',
    ['Sub 4 metri lungime și direcție foarte agilă', '1.6 BlueHDi consumă sub 4 l/100km și e super fiabil', 'Toate versiunile de volum sunt 100% legale'],
    ['La 1.2 PureTech verifică strict starea curelei de distribuție în ulei', 'Volanul mic poate acoperi puțin ceasurile la unii șoferi'],
    [
      ['12-puretech-82', '1.2 PureTech 82', 'EB2F', 'benzina', 1199, 60, 82, 1050, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 104, 6500, '2012–2019', [92, 79, 88, 91], '100% legal; verifică schimbul curelei de distribuție la 60–80k km.'],
      ['16-bluehdi-75', '1.6 BlueHDi 75', 'DV6FE', 'diesel', 1560, 55, 75, 1090, 'Manuală 5', 'FWD', 'Euro 6', 3.9, 90, 6900, '2015–2019', [89, 88, 98, 90], 'Consum record sub 4 l/100km și foarte legal.'],
      ['16-bluehdi-100', '1.6 BlueHDi 100', 'DV6FD', 'diesel', 1560, 73, 100, 1155, 'Manuală 5', 'FWD', 'Euro 6', 4.0, 94, 7600, '2015–2019', [95, 89, 98, 89], 'Cel mai bun 208 I: agil, economic și 100% legal!']
    ]
  ],
  [
    'peugeot-208-2', 'peugeot', '208 II', 'Generația II (2019–2026)', 2019, 2026, 'hatchback',
    [4055, 1745, 1430, 2540, 311], 'Peugeot 208 (second generation)', 'Peugeot 208',
    'Mașina Anului 2020 în Europa: unul dintre cele mai frumoase hatchback-uri mici, cu bord 3D și varianta electrică e-208 complet legală!',
    'Super stilat pentru tineri: 1.5 BlueHDi 100 și electricul e-208 (57 kW în P.2!) sunt cele mai bune alegeri legale.',
    ['Design exterior și interior spectaculos', 'e-208 electric are 57 kW în talon (P.2) → 100% legal!', '1.5 BlueHDi 100 consumă ~4 l/100km'],
    ['1.2 PureTech 130 depășește pragul legal', 'La 1.2 PureTech pre-2023 verifică cureaua umedă'],
    [
      ['12-puretech-75', '1.2 PureTech 75', 'EB2FA', 'benzina', 1199, 55, 75, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 118, 11900, '2019–2026', [90, 81, 87, 85], 'Aspirat pentru oraș, 100% legal.'],
      ['12-puretech-100', '1.2 PureTech 100', 'EB2ADTD', 'benzina', 1199, 74, 100, 1165, 'Manuală 6', 'FWD', 'Euro 6', 5.4, 120, 13400, '2019–2026', [94, 80, 86, 83], 'Agil și 100% legal; caută variante 2024+ pe lanț (Hybrid 100).'],
      ['15-bluehdi-100', '1.5 BlueHDi 100', 'DV5RD', 'diesel', 1499, 75, 102, 1165, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 106, 13200, '2019–2023', [91, 84, 97, 84], 'Consum foarte mic și legal (0,0644 kW/kg).'],
      ['e-208-136', 'e-208 Electric 136', 'ZK01', 'electric', 0, 57, 136, 1455, 'Automată', 'FWD', 'Electric', 15.5, 0, 15900, '2020–2026', [95, 86, 95, 78], 'În talon la P.2 are 57 kW (30 min) → 100% legal, automat și rapid în oraș!', 100],
      ['12-puretech-130', '1.2 PureTech 130 EAT8', 'EB2ADTS', 'benzina', 1199, 96, 130, 1233, 'Automată', 'FWD', 'Euro 6', 5.8, 129, 15900, '2019–2024', [88, 80, 82, 78], 'Zonă de amendă (0,0779 kW/kg) — mergi pe e-208 sau 100 CP!']
    ]
  ],
  [
    'peugeot-308-1', 'peugeot', '308 I', 'Generația I (2007–2013)', 2007, 2013, 'hatchback',
    [4276, 1815, 1498, 2608, 348], 'Peugeot 308 (first generation)', 'Peugeot 308',
    'Compactă confortabilă cu interior surprinzător de frumos și prețuri mici SH (3.200–4.800 €).',
    'Alege exclusiv dieselul 1.6 HDi (90/92/112 CP) — e super fiabil, economic și 100% legal (evită 1.6 VTi/THP).',
    ['Foarte ieftină SH pentru confortul oferit', '1.6 HDi 92/112 CP e fiabil, economic și 100% legal', 'Interior luminos și comod'],
    ['Evită benzinarele 1.6 VTi și 1.6 THP', 'Suspensie spate puțin rigidă pe denivelări scurte'],
    [
      ['16-hdi-92', '1.6 HDi 92', 'DV6DTED', 'diesel', 1560, 68, 92, 1310, 'Manuală 5', 'FWD', 'Euro 5', 4.5, 110, 3600, '2010–2013', [91, 89, 95, 96], 'Cel mai sigur și economic motor pe 308 I!'],
      ['16-hdi-112', '1.6 e-HDi 112', 'DV6C', 'diesel', 1560, 82, 112, 1350, 'Manuală 6', 'FWD', 'Euro 5', 4.6, 109, 4100, '2010–2013', [92, 87, 94, 95], 'Cutie în 6 trepte și legal (0,0607 kW/kg).'],
      ['20-hdi-140', '2.0 HDi 140', 'DW10BTED4', 'diesel', 1997, 100, 136, 1435, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 139, 4400, '2008–2013', [86, 90, 86, 94], 'Motor 2.0 HDi legendar, 100% legal (0,0697 kW/kg)!']
    ]
  ],
  [
    'peugeot-308-2', 'peugeot', '308 II SW', 'Generația II (2014–2021)', 2014, 2021, 'break',
    [4585, 1804, 1472, 2730, 610], 'Peugeot 308 (second generation)', 'Peugeot 308',
    'Mașina Anului 2014 în Europa: design curat, portbagaj imens pe SW (610 l) și dieselul 1.6 BlueHDi 120 CP extrem de reușit!',
    'O compactă modernă la 7.500–11.500 €: 1.6 BlueHDi 100/120 și 1.5 BlueHDi 130 sunt economice și 100% legale!',
    ['Portbagaj uriaș (610 litri) și design elegant', '1.6 BlueHDi 120 e unul dintre cele mai bune dieseluri mici', 'Preț SH mult mai prietenos decât Golf VII'],
    ['Climatizarea se reglează doar de pe ecranul tactil', '1.2 PureTech 130 depășește ușor pragul pe hatchback'],
    [
      ['16-bluehdi-100', '1.6 BlueHDi 100', 'DV6FD', 'diesel', 1560, 73, 100, 1265, 'Manuală 5', 'FWD', 'Euro 6', 4.0, 95, 8200, '2014–2018', [90, 89, 98, 89], 'Consum incredibil de mic și 100% legal.'],
      ['16-bluehdi-120', '1.6 BlueHDi 120', 'DV6FC', 'diesel', 1560, 88, 120, 1315, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 96, 8900, '2014–2018', [96, 89, 97, 88], 'Vedeta 308 II: agil, consum ~4 l și 100% legal (0,0669 kW/kg)!'],
      ['15-bluehdi-130', '1.5 BlueHDi 130 EAT8', 'DV5RC', 'diesel', 1499, 96, 130, 1365, 'Automată', 'FWD', 'Euro 6', 4.4, 114, 10800, '2018–2021', [93, 84, 95, 85], 'Cutie automată japoneză Aisin în 8 trepte și 100% legal (0,0703 kW/kg)!'],
      ['12-puretech-110', '1.2 PureTech 110', 'EB2DT', 'benzina', 1199, 81, 110, 1265, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 109, 8400, '2014–2020', [86, 80, 87, 88], 'Legal și silențios; verifică istoricul curelei de distribuție.']
    ]
  ],
  [
    'peugeot-308-3', 'peugeot', '308 III', 'Generația III (2021–2026)', 2021, 2026, 'hatchback',
    [4367, 1852, 1441, 2675, 412], 'Peugeot 308 (third generation)', 'Peugeot 308',
    'Unul dintre cele mai atrăgătoare hatchback-uri noi din Europa, cu interior futurist și 1.5 BlueHDi 130 / Hybrid 136 legale!',
    'Design care atrage toate privirile: 1.5 BlueHDi 130 EAT8 și Hybrid 136 (pe lanț!) sunt 100% legale!',
    ['Design exterior și interior de nivel premium', '1.5 BlueHDi 130 EAT8 și Hybrid 136 sunt 100% legale', 'Confort excelent la drum lung'],
    ['Spațiu modest pe bancheta din spate', 'Versiunile PHEV 180/225 depășesc limita legală'],
    [
      ['12-puretech-130', '1.2 PureTech 130 EAT8', 'EB2ADTS', 'benzina', 1199, 96, 130, 1364, 'Automată', 'FWD', 'Euro 6', 5.8, 129, 20400, '2021–2024', [89, 81, 83, 73], '130 CP automat și 100% legal (0,0704 kW/kg).'],
      ['12-hybrid-136', '1.2 Hybrid 136 e-DCS6', 'EB2LTED', 'hibrid', 1199, 100, 136, 1450, 'Automată', 'FWD', 'Euro 6', 4.9, 109, 24900, '2024–2026', [93, 86, 91, 67], 'Noua generație pe lanț! Mild-hybrid automat și 100% legal (0,0690 kW/kg).'],
      ['15-bluehdi-130', '1.5 BlueHDi 130 EAT8', 'DV5RC', 'diesel', 1499, 96, 130, 1436, 'Automată', 'FWD', 'Euro 6', 4.6, 120, 21900, '2021–2026', [94, 85, 94, 71], 'Automat în 8 trepte, super economic și 100% legal (0,0669 kW/kg)!']
    ]
  ],
  [
    'peugeot-2008-1', 'peugeot', '2008 I', 'Generația I (2013–2019)', 2013, 2019, 'suv',
    [4159, 1739, 1556, 2538, 360], 'Peugeot 2008 (first generation)', 'Peugeot 2008',
    'Mini-SUV practic, confortabil și foarte accesibil pe piața SH (7.000–10.500 €), cu dieselul 1.6 BlueHDi 100/120 CP super economic.',
    'Ușor de parcat (4,16 m) și 100% legal pe 1.2 82 CP, 1.2 110 CP și 1.6 BlueHDi 100/120 CP.',
    ['Dimensiuni compacte de oraș cu poziție înaltă', '1.6 BlueHDi 100/120 consumă ~4,2 l și e super fiabil', 'Preț SH foarte accesibil'],
    ['Nu există variantă 4x4 (doar Grip Control)', 'Verifică cureaua umedă pe 1.2 PureTech'],
    [
      ['12-82', '1.2 PureTech 82', 'EB2F', 'benzina', 1199, 60, 82, 1120, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 114, 7400, '2013–2019', [88, 79, 86, 89], 'Simplu de condus în oraș și 100% legal.'],
      ['16-bluehdi-100', '1.6 BlueHDi 100', 'DV6FD', 'diesel', 1560, 73, 100, 1235, 'Manuală 5', 'FWD', 'Euro 6', 4.2, 97, 8400, '2015–2019', [94, 89, 97, 88], 'Consum foarte mic, fiabil și 100% legal!'],
      ['16-bluehdi-120', '1.6 BlueHDi 120', 'DV6FC', 'diesel', 1560, 88, 120, 1275, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 98, 9200, '2015–2019', [92, 89, 96, 86], '120 CP, 6 trepte și 100% legal (0,0690 kW/kg).']
    ]
  ],
  [
    'peugeot-2008-2', 'peugeot', '2008 II', 'Generația II (2020–2026)', 2020, 2026, 'suv',
    [4300, 1770, 1550, 2605, 434], 'Peugeot 2008 (second generation)', 'Peugeot 2008',
    'Unul dintre cele mai bine vândute și mai arătoase SUV-uri mici din Europa! Atât 1.2 100/130, 1.5 BlueHDi cât și electricul e-2008 sunt 100% legale!',
    'Design super modern cu spațiu de familie: 1.5 BlueHDi 110/130, Hybrid 136 și electricul e-2008 sunt toate legale!',
    ['Aspect impresionant de mini-3008 și portbagaj de 434 l', 'e-2008 electric (P.2 = 57 kW) și 1.5 BlueHDi 130 EAT8 sunt 100% legale!', 'Interior i-Cockpit 3D modern'],
    ['La 1.2 PureTech pre-2023 verifică cureaua umedă', 'Preț SH de la ~15.500 €'],
    [
      ['12-puretech-100', '1.2 PureTech 100', 'EB2ADTD', 'benzina', 1199, 74, 100, 1263, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 125, 16200, '2020–2026', [91, 81, 85, 79], 'Agil și confortabil sub limita legală.'],
      ['12-puretech-130', '1.2 PureTech 130 EAT8', 'EB2ADTS', 'benzina', 1199, 96, 130, 1280, 'Automată', 'FWD', 'Euro 6', 5.9, 133, 18400, '2020–2024', [93, 80, 82, 76], 'Exact la limită (0,0750 kW/kg — legal, dar verifică masa din talon!).'],
      ['15-bluehdi-130', '1.5 BlueHDi 130 EAT8', 'DV5RC', 'diesel', 1499, 96, 130, 1310, 'Automată', 'FWD', 'Euro 6', 4.6, 120, 18200, '2020–2025', [94, 85, 94, 76], 'Automat EAT8, consum excelent și 100% legal (0,0733 kW/kg)!'],
      ['e-2008-136', 'e-2008 Electric 136', 'ZK01', 'electric', 0, 57, 136, 1623, 'Automată', 'FWD', 'Electric', 16.5, 0, 18900, '2020–2026', [92, 86, 92, 75], 'Putere continuă P.2 = 57 kW / 1.623 kg = 0,0351 kW/kg → 100% legală!', 100]
    ]
  ],
  [
    'peugeot-3008-2', 'peugeot', '3008 II', 'Generația II (2016–2024)', 2016, 2024, 'suv',
    [4447, 1841, 1624, 2675, 520], 'Peugeot 3008 (second generation)', 'Peugeot 3008',
    'Mașina Anului 2017 în Europa și un hit uriaș în România! Interior futurist, spațiu mare și motoare 1.5/1.6 BlueHDi și 1.2 130 100% legale!',
    'Un SUV spectaculos ca design și super confortabil: 1.6 BlueHDi 120, 1.5 BlueHDi 130 și 1.2 130 sunt toate 100% legale!',
    ['Interior futurist cu butoane tip clapă de pian', 'Portbagaj mare (520 l) și poziție excelentă', '1.6/1.5 BlueHDi 120–130 și 1.2 PureTech 130 sunt 100% legale'],
    ['2.0 BlueHDi 180 și PHEV 225/300 depășesc pragul legal', 'Doar tracțiune față pe versiunile termice'],
    [
      ['16-bluehdi-120', '1.6 BlueHDi 120', 'DV6FC', 'diesel', 1560, 88, 120, 1375, 'Automată', 'FWD', 'Euro 6', 4.6, 108, 14800, '2016–2018', [96, 89, 94, 80], 'Super fiabil, automat și 100% legal (0,0640 kW/kg)!'],
      ['15-bluehdi-130', '1.5 BlueHDi 130 EAT8', 'DV5RC', 'diesel', 1499, 96, 130, 1429, 'Automată', 'FWD', 'Euro 6', 4.8, 121, 17400, '2018–2024', [97, 85, 92, 76], 'Cutie EAT8 în 8 trepte, 130 CP și 100% legal (0,0672 kW/kg)!'],
      ['12-puretech-130', '1.2 PureTech 130 EAT8', 'EB2ADTS', 'benzina', 1199, 96, 130, 1395, 'Automată', 'FWD', 'Euro 6', 6.1, 135, 16900, '2017–2024', [92, 81, 80, 77], 'Legal (0,0688 kW/kg); verifică istoricul curelei umede.'],
      ['20-bluehdi-180', '2.0 BlueHDi 180 EAT8', 'DW10FC', 'diesel', 1997, 130, 177, 1555, 'Automată', 'FWD', 'Euro 6', 5.5, 134, 18900, '2017–2020', [88, 89, 86, 73], 'Interzis pentru începători (0,0836 kW/kg).']
    ]
  ],
  [
    'peugeot-508-1', 'peugeot', '508 I', 'Generația I (2011–2018)', 2011, 2018, 'sedan',
    [4792, 1853, 1456, 2817, 515], 'Peugeot 508 (first generation)', 'Peugeot 508',
    'Berlină elegantă, super confortabilă la autostradă și foarte ieftină SH (5.800–9.000 €), cu dieselul 2.0 HDi 140/150 CP legendar!',
    'Multă mașină și confort de drum lung la preț de compactă: 1.6 HDi 115 și 2.0 HDi 140/150 sunt 100% legale!',
    ['Motorul 2.0 HDi (140/150 CP) e extrem de fiabil și 100% legal', 'Confort excelent pe distanțe lungi', 'Preț SH mult sub Passat/A4 din același an'],
    ['Lungă (4,79 m) pentru oraș', 'Evită cutia robotizată BMP6/ETG6 pe 1.6 e-HDi (alege manuală sau Aisin EAT6)'],
    [
      ['16-hdi-115', '1.6 e-HDi 115', 'DV6C', 'diesel', 1560, 84, 115, 1485, 'Manuală 6', 'FWD', 'Euro 5', 4.6, 112, 6400, '2011–2015', [88, 88, 94, 90], 'Super economic și 100% legal.'],
      ['20-hdi-140', '2.0 HDi 140', 'DW10BTED4', 'diesel', 1997, 103, 140, 1515, 'Manuală 6', 'FWD', 'Euro 5', 5.0, 125, 6900, '2011–2015', [95, 91, 90, 89], 'Unul dintre cele mai fiabile dieseluri europene, 100% legal (0,0680 kW/kg)!'],
      ['20-bluehdi-150', '2.0 BlueHDi 150', 'DW10FD', 'diesel', 1997, 110, 150, 1575, 'Manuală 6', 'FWD', 'Euro 6', 4.7, 109, 8900, '2015–2018', [94, 90, 93, 86], 'Facelift Euro 6, 150 CP și 100% legal (0,0698 kW/kg)!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // CITROËN (8 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'citroen-c1', 'citroen', 'C1 II', 'Generația II (2014–2022)', 2014, 2022, 'city',
    [3466, 1615, 1460, 2340, 196], 'Citroën C1', 'Citroën C1',
    'Construită împreună cu Toyota Aygo (aceeași mecanică Toyota 1.0 VVT-i!). Minusculă (3,46 m), super fiabilă și ieftină de întreținut.',
    'Vrei fiabilitate Toyota la preț mai mic de Citroën? C1 1.0 VTi 69/72 CP e practic indestructibilă în oraș!',
    ['Motor Toyota 1.0 pe lanț — extrem de fiabil!', 'Lungime de 3,46 m — intră în orice loc de parcare', '100% legală și consum de ~4,7 l/100km'],
    ['Portbagaj mic (196 l) și doar 4 locuri', 'Zgomotoasă pe autostradă'],
    [
      ['10-vti-69', '1.0 VTi 69 (Toyota)', '1KR-FE', 'benzina', 998, 51, 69, 915, 'Manuală 5', 'FWD', 'Euro 6', 4.7, 95, 6200, '2014–2018', [92, 95, 93, 92], 'Motor Toyota pur, super fiabil și 100% legal!'],
      ['10-vti-72', '1.0 VTi 72 (Toyota)', '1KR-FE', 'benzina', 998, 53, 72, 915, 'Manuală 5', 'FWD', 'Euro 6', 4.6, 105, 7600, '2018–2022', [93, 95, 94, 89], 'Euro 6d, Apple CarPlay și fiabilitate japoneză!']
    ]
  ],
  [
    'citroen-c3-2', 'citroen', 'C3 II', 'Generația II (2009–2016)', 2009, 2016, 'hatchback',
    [3941, 1728, 1524, 2466, 300], 'Citroën C3 (second generation)', 'Citroën C3',
    'Mașină simpatică de oraș cu parbriz panoramic Zenith opțional, suspensie moale și prețuri mici SH (3.800–5.500 €).',
    'Confortabilă și ușor de parcat (3,94 m): alege 1.4 HDi 68 sau 1.6 HDi 92 pentru fiabilitate maximă.',
    ['Parbriz uriaș și suspensie foarte moale', 'Sub 4 metri lungime și portbagaj bun (300 l)', '100% legală pe toate versiunile'],
    ['La 1.2 PureTech (2013+) verifică cureaua umedă', 'Direcție foarte moale, fără feedback sportiv'],
    [
      ['14-73', '1.4i 73', 'TU3A', 'benzina', 1360, 54, 73, 1105, 'Manuală 5', 'FWD', 'Euro 5', 6.2, 140, 4100, '2009–2013', [86, 88, 79, 95], 'Simplu în 4 cilindri, ușor de reparat și legal.'],
      ['14-hdi-68', '1.4 HDi 68', 'DV4C', 'diesel', 1398, 50, 68, 1140, 'Manuală 5', 'FWD', 'Euro 5', 4.3, 104, 4400, '2009–2015', [89, 89, 96, 94], 'Super economic și rezistent pentru navetă.'],
      ['16-hdi-92', '1.6 HDi 92', 'DV6DTED', 'diesel', 1560, 68, 92, 1155, 'Manuală 5', 'FWD', 'Euro 5', 4.2, 99, 4900, '2010–2016', [91, 89, 97, 93], 'Agil, consum mic și 100% legal.']
    ]
  ],
  [
    'citroen-c3-3', 'citroen', 'C3 III', 'Generația III (2016–2024)', 2016, 2024, 'hatchback',
    [3996, 1749, 1474, 2540, 300], 'Citroën C3 (third generation)', 'Citroën C3',
    'Design simpatic cu protecții laterale Airbump (salvează portierele de zgârieturile din parcări!) și scaune extrem de comode.',
    'O mașină de oraș super confortabilă și 100% legală pe toate motorizările: cel mai fiabil e 1.6/1.5 BlueHDi 100!',
    ['Protecții Airbump împotriva loviturilor de uși în parcare', 'Toate motoarele din gamă sunt 100% legale', 'Confort de suspensie lider de clasă'],
    ['La 1.2 PureTech verifică neapărat cureaua umedă', 'Cutie manuală cu cursă lungă'],
    [
      ['12-puretech-83', '1.2 PureTech 83', 'EB2FA', 'benzina', 1199, 61, 83, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 118, 8600, '2016–2024', [93, 80, 86, 89], 'Simplu de condus în oraș și 100% legal; schimbă uleiul la 10.000 km.'],
      ['12-puretech-110', '1.2 PureTech 110 EAT6', 'EB2DT', 'benzina', 1199, 81, 110, 1165, 'Automată', 'FWD', 'Euro 6', 5.8, 126, 10800, '2017–2024', [91, 80, 82, 86], 'Automat, confortabil și legal (0,0695 kW/kg).'],
      ['16-bluehdi-100', '1.6 / 1.5 BlueHDi 100', 'DV5RD', 'diesel', 1499, 75, 102, 1165, 'Manuală 5', 'FWD', 'Euro 6', 4.1, 104, 9800, '2016–2023', [94, 86, 97, 88], 'Cel mai recomandat C3 III pentru navetă — consum de 4 l și legal!']
    ]
  ],
  [
    'citroen-c3-4', 'citroen', 'C3 IV / ë-C3', 'Generația IV (2024–2026)', 2024, 2026, 'hatchback',
    [4015, 1755, 1577, 2540, 310], 'Citroën C3 (fourth generation)', 'Citroën C3',
    'Noua generație cu gardă la sol de mini-SUV (197 mm!), suspensie Advanced Comfort și noua electrică accesibilă ë-C3!',
    'O mașină nouă ultra-accesibilă: noul 1.2 Turbo 100 pe lanț și electricul ë-C3 (320 km autonomie) sunt 100% legale!',
    ['Motorul 1.2 Turbo 100 (2024+) a trecut pe LANȚ de distribuție!', 'Electricul ë-C3 oferă autonomie de 320 km la preț accesibil', 'Gardă la sol mare și suspensie foarte moale'],
    ['Interior minimalist', 'Viteză maximă limitată la 135 km/h pe ë-C3'],
    [
      ['12-turbo-100', '1.2 Turbo 100 (pe lanț)', 'EB2LTED', 'benzina', 1199, 74, 100, 1226, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 126, 16200, '2024–2026', [92, 86, 85, 81], 'Motorul nou pe lanț fără curea umedă — 100% legal și confortabil!'],
      ['e-c3-113', 'ë-C3 Electric 113', 'EV44', 'electric', 0, 50, 113, 1491, 'Automată', 'FWD', 'Electric', 16.4, 0, 22900, '2024–2026', [94, 86, 93, 72], 'Baterie LFP 44 kWh, putere continuă P.2 ~50 kW → 100% legală și automată!', 83]
    ]
  ],
  [
    'citroen-c3-aircross', 'citroen', 'C3 Aircross', 'Generația I (2017–2025)', 2017, 2025, 'suv',
    [4160, 1756, 1637, 2604, 410], 'Citroën C3 Aircross', 'Citroën C3 Aircross',
    'Mini-SUV plin de culoare, super confortabil, cu banchetă glisantă și portbagaj generos (410–520 l).',
    'Un crossover prietenos pentru oraș și vacanțe: 1.5 BlueHDi 110 și 1.2 PureTech 110 sunt 100% legale.',
    ['Confort de suspensie excelent pe gropi', 'Banchetă spate glisantă și spațiu bun', '1.2 110 și 1.5 BlueHDi 110 sunt 100% legale'],
    ['Ruliu mai pronunțat în curbe rapide', 'Verifică cureaua umedă pe 1.2 benzină'],
    [
      ['12-puretech-110', '1.2 PureTech 110', 'EB2ADTD', 'benzina', 1199, 81, 110, 1254, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 129, 12400, '2017–2024', [90, 81, 83, 84], 'Agil, confortabil și 100% legal (0,0646 kW/kg).'],
      ['15-bluehdi-110', '1.5 BlueHDi 110', 'DV5RD', 'diesel', 1499, 81, 110, 1280, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 116, 12600, '2018–2024', [92, 85, 94, 84], 'Super economic la drum lung și 100% legal.'],
      ['12-puretech-130', '1.2 PureTech 130 EAT6', 'EB2ADTS', 'benzina', 1199, 96, 130, 1285, 'Automată', 'FWD', 'Euro 6', 6.2, 138, 14400, '2018–2024', [88, 81, 79, 80], '130 CP automat și încă legal (0,0747 kW/kg — verifică masa din talon!).']
    ]
  ],
  [
    'citroen-c4-2', 'citroen', 'C4 II', 'Generația II (2010–2018)', 2010, 2018, 'hatchback',
    [4329, 1789, 1489, 2608, 408], 'Citroën C4 (second generation)', 'Citroën C4',
    'Unul dintre cele mai subestimate hatchback-uri SH din România: super confortabil, portbagaj mare (408 l) și diesel 1.6 HDi super fiabil!',
    'O compactă comodă și legală la 5.200–7.500 €: caută 1.6 HDi 92/100/115/120 CP!',
    ['Portbagaj foarte mare pentru un hatchback (408 l)', 'Confort excelent și interior bine finisat', '1.6 HDi / BlueHDi e extrem de economic și 100% legal'],
    ['Evită benzinarele 1.6 VTi/THP', 'Valoare de revânzare mai mică decât Golf'],
    [
      ['16-hdi-92', '1.6 HDi 92', 'DV6DTED', 'diesel', 1560, 68, 92, 1280, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 108, 5400, '2010–2015', [89, 90, 96, 93], 'Fiabilitate de top și consum foarte mic.'],
      ['16-hdi-115', '1.6 e-HDi 115', 'DV6C', 'diesel', 1560, 84, 115, 1350, 'Manuală 6', 'FWD', 'Euro 5', 4.5, 106, 5900, '2011–2015', [92, 88, 95, 92], '6 trepte, super confortabil și 100% legal.'],
      ['16-bluehdi-120', '1.6 BlueHDi 120', 'DV6FC', 'diesel', 1560, 88, 120, 1355, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 98, 7200, '2015–2018', [93, 89, 97, 90], 'Euro 6, consum ~4 l și 100% legal (0,0649 kW/kg)!']
    ]
  ],
  [
    'citroen-c4-cactus', 'citroen', 'C4 Cactus', 'Generația I (2014–2020)', 2014, 2020, 'hatchback',
    [4157, 1729, 1480, 2595, 358], 'Citroën C4 Cactus', 'Citroën C4 Cactus',
    'Un crossover unic, super ușor și confortabil, cu panouri Airbump laterale care te scapă de grija parcărilor strâmte.',
    'Original, economic și ieftin la SH (6.500–9.500 €): 1.6 BlueHDi 100 consumă sub 4 l/100km!',
    ['Protecții laterale Airbump anti-zgârieturi', 'Greutate redusă → consum minuscul', 'Toate motoarele de 82–110 CP sunt 100% legale'],
    ['Geamurile spate se deschid doar rabatabil (nu coboară)', 'Bancheta spate nu se rabatează fracționat pe primele modele'],
    [
      ['12-82', '1.2 PureTech 82', 'EB2F', 'benzina', 1199, 60, 82, 1040, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 107, 6900, '2014–2018', [87, 80, 89, 91], 'Ușor și economic în oraș, 100% legal.'],
      ['16-bluehdi-100', '1.6 BlueHDi 100', 'DV6FD', 'diesel', 1560, 73, 100, 1145, 'Manuală 5', 'FWD', 'Euro 6', 3.8, 90, 7800, '2014–2018', [93, 89, 99, 89], 'Unul dintre cele mai mici consumuri reale de pe piață (<4 l) și legal!'],
      ['15-bluehdi-100', '1.5 BlueHDi 100', 'DV5RD', 'diesel', 1499, 75, 102, 1155, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 104, 9200, '2018–2020', [89, 85, 97, 87], 'Facelift cu suspensie ultra-confortabilă și 6 trepte.']
    ]
  ],
  [
    'citroen-c5-aircross', 'citroen', 'C5 Aircross', 'Generația I (2018–2026)', 2018, 2026, 'suv',
    [4500, 1859, 1689, 2730, 580], 'Citroën C5 Aircross', 'Citroën C5 Aircross',
    'Cel mai confortabil SUV din clasa lui! Are suspensie hidraulică progresivă, 3 scaune spate independente și 1.5 BlueHDi 130 / 1.2 130 100% legale.',
    'Dacă vrei confort maxim ca pe un covor zburător, C5 Aircross 1.5 BlueHDi 130 EAT8 este 100% legal și super practic!',
    ['Suspensie de o finețe unică pe drumurile din România', '3 scaune individuale pe spate și portbagaj de 580 l', '1.2 130, Hybrid 136 și 1.5 BlueHDi 130 sunt 100% legale'],
    ['Nu are tracțiune 4x4', 'Versiunile PHEV 180/225 depășesc limita legală'],
    [
      ['12-puretech-130', '1.2 PureTech 130', 'EB2ADTS', 'benzina', 1199, 96, 130, 1480, 'Manuală 6', 'FWD', 'Euro 6', 6.3, 140, 17400, '2019–2024', [88, 81, 78, 76], '100% legal (0,0649 kW/kg) și ultra-confortabil.'],
      ['15-bluehdi-130', '1.5 BlueHDi 130 EAT8', 'DV5RC', 'diesel', 1499, 96, 130, 1505, 'Automată', 'FWD', 'Euro 6', 4.9, 128, 18900, '2018–2025', [95, 85, 91, 74], 'Automat în 8 trepte, consum mic și 100% legal (0,0638 kW/kg)!'],
      ['12-hybrid-136', '1.2 Hybrid 136 e-DCS6', 'EB2LTED', 'hibrid', 1199, 100, 136, 1535, 'Automată', 'FWD', 'Euro 6', 5.2, 118, 25900, '2024–2026', [91, 86, 89, 65], 'Motor nou pe lanț, mild-hybrid automat și 100% legal (0,0651 kW/kg)!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // SEAT & CUPRA (9 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'seat-ibiza-4', 'seat', 'Ibiza IV (6J)', 'Generația IV (2008–2017)', 2008, 2017, 'hatchback',
    [4052, 1693, 1445, 2469, 292], 'SEAT Ibiza (fourth generation)', 'SEAT Ibiza',
    'Un VW Polo cu design spaniol mult mai tineresc și preț SH mai accesibil (4.200–7.000 €).',
    'Alegere excelentă pentru primul an: 1.4 16V 85 CP (aspirat) sau 1.2 TSI facelift (2015–2017) sunt 100% legale!',
    ['Mecanică Volkswagen la preț mai mic', 'Design sportiv apreciat de tineri', '1.4 85 CP și 1.6 TDI 90/105 sunt 100% legale'],
    ['Interior puțin mai simplu decât pe Polo V', 'Suspensie ușor rigidă'],
    [
      ['14-85', '1.4 16V 85', 'CGGB', 'benzina', 1390, 63, 85, 1075, 'Manuală 5', 'FWD', 'Euro 5', 6.1, 139, 4900, '2008–2015', [93, 90, 80, 94], 'Aspirat în 4 cilindri, super fiabil și 100% legal.'],
      ['12-tsi-90', '1.2 TSI 90', 'CJZC', 'benzina', 1197, 66, 90, 1109, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 107, 6800, '2015–2017', [92, 87, 89, 90], 'Facelift pe curea, agil și economic!'],
      ['16-tdi-90', '1.6 TDI 90', 'CAYB', 'diesel', 1598, 66, 90, 1170, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 109, 5400, '2009–2015', [89, 84, 95, 93], 'Consum excelent pentru navetă.']
    ]
  ],
  [
    'seat-ibiza-5', 'seat', 'Ibiza V (KJ)', 'Generația V (2017–2026)', 2017, 2026, 'hatchback',
    [4059, 1780, 1444, 2564, 355], 'SEAT Ibiza', 'SEAT Ibiza',
    'Aceeași platformă modernă ca Polo VI, cu portbagaj mare de 355 litri, design ascuțit și preț adesea mai prietenos.',
    'O mașină mică tineresc-sportivă și 100% legală pe 1.0 MPI 80 și 1.0 TSI 95/110 DSG.',
    ['Portbagaj mare (355 l) și 5 stele Euro NCAP', '1.0 MPI 80 și 1.0 TSI 95/110 sunt 100% legale', 'Se conduce agil și precis'],
    ['1.5 TSI 150 depășește pragul legal', 'Plastice tari pe modelele pre-facelift (2017–2021)'],
    [
      ['10-mpi-80', '1.0 MPI 80', 'DFNA', 'benzina', 999, 59, 80, 1102, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 116, 10800, '2018–2026', [87, 91, 86, 88], 'Fără turbină, simplu și rezistent în oraș.'],
      ['10-tsi-95', '1.0 TSI 95', 'DKLA', 'benzina', 999, 70, 95, 1140, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 114, 12200, '2017–2026', [95, 87, 88, 86], 'Cel mai echilibrat Ibiza V: fâșneț, economic și legal (0,0614 kW/kg).'],
      ['10-tsi-110-dsg', '1.0 TSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1185, 'DSG', 'FWD', 'Euro 6', 5.5, 122, 14400, '2020–2026', [93, 86, 85, 82], 'Cutie automată DSG și 100% legal (0,0684 kW/kg)!'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1228, 'DSG', 'FWD', 'Euro 6', 5.9, 130, 17900, '2018–2026', [84, 86, 81, 75], 'Interzis pentru începători (0,0896 kW/kg).']
    ]
  ],
  [
    'seat-leon-2', 'seat', 'Leon II (1P)', 'Generația II (2005–2012)', 2005, 2012, 'hatchback',
    [4315, 1768, 1455, 2578, 341], 'SEAT León (second generation)', 'SEAT León',
    'Un Golf V/VI cu linii sportive și mânere ascunse pe ușile din spate. Foarte accesibil SH (3.500–5.500 €)!',
    'Alegere sportivă la buget mic: 1.6 MPI 102, 1.9 TDI 105 și 1.6 TDI 105 sunt super fiabile și 100% legale.',
    ['Mecanică VW Golf la preț mai mic', 'Design sportiv care place tinerilor', '1.6 MPI, 1.9 TDI și 1.6 TDI sunt 100% legale'],
    ['Plastice destul de tari pe bord', 'Stâlpii față groși reduc puțin vizibilitatea în viraje strânse'],
    [
      ['16-102', '1.6 MPI 102', 'BSE', 'benzina', 1595, 75, 102, 1249, 'Manuală 5', 'FWD', 'Euro 4', 7.4, 173, 3800, '2005–2010', [91, 91, 69, 96], 'Indestructibil, perfect cu GPL și 100% legal.'],
      ['19-tdi-105', '1.9 TDI 105', 'BXE', 'diesel', 1896, 77, 105, 1320, 'Manuală 5', 'FWD', 'Euro 4', 5.2, 135, 4200, '2005–2010', [96, 90, 90, 95], 'Consum mic, cuplu bun și fiabilitate legendară.'],
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1325, 'Manuală 5', 'FWD', 'Euro 5', 4.5, 114, 5100, '2010–2012', [92, 84, 95, 93], 'Euro 5 economic și 100% legal.']
    ]
  ],
  [
    'seat-leon-3', 'seat', 'Leon III (5F)', 'Generația III (2013–2020)', 2013, 2020, 'hatchback',
    [4282, 1816, 1459, 2636, 380], 'SEAT León (third generation)', 'SEAT León',
    'Unul dintre cele mai reușite hatchback-uri compacte din ultimul deceniu: platformă de Golf VII, faruri Full LED și preț mai bun!',
    'Vrei Golf VII dar mai sportiv și mai ieftin? Leon III 1.2 TSI 110, 1.4 TSI 125 și 1.6 TDI 115 sunt 100% legale!',
    ['Design super reușit cu faruri Full LED', 'Mecanică de Golf VII la preț SH mai accesibil', '1.0/1.2 TSI, 1.4 TSI 125 și 1.6 TDI 115 sunt 100% legale'],
    ['2.0 TDI 150 și 1.4/1.5 TSI 150 depășesc pragul legal', 'Interior ușor mai simplu decât pe Golf VII'],
    [
      ['12-tsi-110', '1.2 TSI 110', 'CYVB', 'benzina', 1197, 81, 110, 1213, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 114, 9200, '2014–2018', [92, 87, 87, 89], '4 cilindri pe curea, fâșneț și 100% legal!'],
      ['14-tsi-125', '1.4 TSI 125', 'CZCA', 'benzina', 1395, 92, 125, 1235, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 120, 10400, '2014–2018', [94, 87, 84, 87], '125 CP și încă legal (0,0745 kW/kg — verifică masa din talon!).'],
      ['16-tdi-115', '1.6 TDI 115', 'DDYA', 'diesel', 1598, 85, 115, 1295, 'Manuală 5', 'FWD', 'Euro 6', 4.3, 106, 10600, '2016–2020', [96, 87, 96, 87], 'Consum mic și marjă legală mare (0,0656 kW/kg).'],
      ['20-tdi-150', '2.0 TDI 150', 'CRMB', 'diesel', 1968, 110, 150, 1345, 'DSG', 'FWD', 'Euro 6', 4.8, 118, 11900, '2013–2020', [92, 88, 91, 84], 'Zonă de amendă (0,0818 kW/kg) — alege 1.6 TDI 115!']
    ]
  ],
  [
    'seat-leon-4', 'seat', 'Leon IV (KL)', 'Generația IV (2020–2026)', 2020, 2026, 'hatchback',
    [4368, 1799, 1456, 2686, 380], 'SEAT León (fourth generation)', 'SEAT León',
    'Noua generație cu bandă LED pe toată lățimea spatelui, bord digital și motoare 1.0 eTSI 110 / 2.0 TDI 115 100% legale.',
    'O compactă modernă super arătoasă: 1.0 eTSI 110 DSG și 2.0 TDI 115 sunt alegerile legale perfecte.',
    ['Design exterior foarte modern', '1.0 TSI/eTSI 110 și 2.0 TDI 115 sunt 100% legale', 'Spațiu foarte bun pe bancheta din spate'],
    ['Comenzi tactile pentru climă', '1.5 TSI 150 intră în zona de amendă'],
    [
      ['10-etsi-110', '1.0 eTSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1325, 'DSG', 'FWD', 'Euro 6', 5.3, 119, 16900, '2020–2025', [92, 85, 87, 77], 'Mild-hybrid automat, agil și 100% legal (0,0611 kW/kg).'],
      ['20-tdi-115', '2.0 TDI 115', 'DTRD', 'diesel', 1968, 85, 115, 1410, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 112, 17400, '2020–2026', [91, 88, 96, 76], 'Consum foarte mic și marjă legală amplă.'],
      ['15-tsi-150', '1.5 eTSI 150 DSG', 'DXDB', 'benzina', 1498, 110, 150, 1365, 'DSG', 'FWD', 'Euro 6', 5.7, 128, 19800, '2020–2026', [89, 86, 83, 73], 'Zonă de amendă (0,0806 kW/kg) — mergi pe 1.0 eTSI 110!']
    ]
  ],
  [
    'seat-arona', 'seat', 'Arona', 'Generația I (2017–2026)', 2017, 2026, 'suv',
    [4154, 1780, 1537, 2566, 400], 'SEAT Arona', 'SEAT Arona',
    'Mini-SUV urban pe baza lui VW T-Cross, dar cu design mai dinamic și preț SH mai prietenos (12.000–17.000 €).',
    'Scurt (4,15 m), ușor de parcat și 100% legal pe 1.0 TSI 95/110 DSG și 1.6 TDI 95.',
    ['Portbagaj bun (400 l) într-o caroserie scurtă', '1.0 TSI 95/110 DSG este agil și 100% legal', 'Mai accesibil decât VW T-Cross'],
    ['1.5 TSI 150 depășește limita legală', 'Nu are tracțiune 4x4'],
    [
      ['10-tsi-95', '1.0 TSI 95', 'DKLA', 'benzina', 999, 70, 95, 1190, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 122, 13200, '2017–2026', [91, 87, 86, 84], 'Economic, ușor de condus și 100% legal.'],
      ['10-tsi-110-dsg', '1.0 TSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1225, 'DSG', 'FWD', 'Euro 6', 5.6, 127, 15400, '2019–2026', [95, 86, 85, 80], 'Cutie automată DSG și 100% legal (0,0661 kW/kg)!'],
      ['16-tdi-95', '1.6 TDI 95', 'DGTD', 'diesel', 1598, 70, 95, 1300, 'Manuală 5', 'FWD', 'Euro 6', 4.4, 110, 12900, '2018–2020', [84, 87, 95, 84], 'Consum foarte mic pentru navetă.']
    ]
  ],
  [
    'seat-ateca', 'seat', 'Ateca', 'Generația I (2016–2026)', 2016, 2026, 'suv',
    [4381, 1841, 1615, 2638, 510], 'SEAT Ateca', 'SEAT Ateca',
    'Fratele mai dinamic al lui Škoda Karoq: direcție precisă, portbagaj de 510 litri și 1.0 TSI 115 / 1.6 TDI 115 / 2.0 TDI 150 4Drive legale!',
    'SUV compact cu feeling de hatchback: alege 1.0 TSI 115, 2.0 TDI 115 sau 2.0 TDI 150 4Drive (toate 100% legale!).',
    ['Se conduce foarte agil pentru un SUV', '1.0 TSI 115, 1.6/2.0 TDI 115 și 2.0 TDI 150 4Drive sunt 100% legale', 'Portbagaj mare de 510 litri'],
    ['1.5 TSI 150 FWD intră în zona de amendă', 'Interior conservator'],
    [
      ['10-tsi-115', '1.0 TSI 115', 'CHZJ', 'benzina', 999, 85, 115, 1335, 'Manuală 6', 'FWD', 'Euro 6', 5.7, 128, 15900, '2016–2026', [89, 87, 84, 79], 'Surprinzător de vioi și 100% legal (0,0637 kW/kg).'],
      ['16-tdi-115', '1.6 TDI 115', 'DGTE', 'diesel', 1598, 85, 115, 1415, 'Manuală 6', 'FWD', 'Euro 6', 4.7, 118, 15400, '2016–2020', [91, 87, 93, 80], 'Consum excelent și legal cu marjă mare.'],
      ['20-tdi-150-4x4', '2.0 TDI 150 4Drive DSG', 'DTTA', 'diesel', 1968, 110, 150, 1585, 'DSG', 'AWD', 'Euro 6', 5.7, 148, 21400, '2018–2026', [94, 89, 84, 71], '110 kW / 1.585 kg = 0,0694 kW/kg — 4x4, 150 CP și 100% legal!'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1395, 'DSG', 'FWD', 'Euro 6', 6.3, 141, 19800, '2018–2026', [90, 86, 78, 73], 'Zonă de amendă (0,0789 kW/kg) — mergi pe 1.0 TSI sau 2.0 TDI!']
    ]
  ],
  [
    'cupra-leon', 'cupra', 'Leon', 'Generația I (2020–2026)', 2020, 2026, 'hatchback',
    [4398, 1799, 1442, 2686, 380], 'Cupra León', 'SEAT León',
    'Versiunea sportivă cu accente cupru a lui Leon IV. Atenție: chiar și versiunea de bază 1.5 TSI 150 CP e la limită (zonă de amendă) pe hatchback, dar e legală pe Break (Sportstourer)!',
    'Dacă visezi la o Cupra legală, alege varianta Sportstourer (break) 1.5 eTSI 150 DSG (1.475 kg → 0,0746 kW/kg)!',
    ['Design super sportiv cu detalii cupru', 'Varianta Sportstourer 1.5 eTSI 150 intră chiar sub limita legală', 'Dotări bogate standard'],
    ['Hatchback-ul 1.5 TSI 150 intră în zona de amendă (0,0786)', 'Versiunile VZ (245–300 CP) sunt strict interzise pentru începători'],
    [
      ['15-etsi-150-st', '1.5 eTSI 150 Sportstourer DSG', 'DXDB', 'benzina', 1498, 110, 150, 1475, 'DSG', 'FWD', 'Euro 6', 5.8, 131, 25900, '2022–2026', [91, 86, 82, 65], '110 kW / 1.475 kg = 0,0746 kW/kg — chiar sub limită (verifică masa din talon!).'],
      ['15-tsi-150', '1.5 TSI 150 Hatchback', 'DPCA', 'benzina', 1498, 110, 150, 1399, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 131, 23900, '2022–2026', [90, 86, 82, 67], 'Zonă de amendă (0,0786 kW/kg) — mergi pe Sportstourer sau Formentor!'],
      ['20-vz-300', '2.0 TSI VZ 300 DSG', 'DNFC', 'benzina', 1984, 221, 300, 1490, 'DSG', 'FWD', 'Euro 6', 7.9, 175, 32900, '2020–2026', [88, 85, 56, 55], 'Interzis pentru începători (0,1483 kW/kg).']
    ]
  ],
  [
    'cupra-formentor', 'cupra', 'Formentor', 'Generația I (2020–2026)', 2020, 2026, 'suv',
    [4450, 1839, 1528, 2680, 450], 'Cupra Formentor', 'Cupra Formentor',
    'Unul dintre cele mai dorite SUV-uri sportive din România! Marea veste: 1.5 TSI 150 DSG și 2.0 TDI 150 DSG sunt 100% legale datorită greutății!',
    'Da, poți conduce legal o Cupra Formentor! Versiunile 1.5 TSI 150 DSG (0,0738) și 2.0 TDI 150 (0,0711) sunt 100% legale!',
    ['Design spectaculos de SUV sportiv', '1.5 TSI 150 DSG și 2.0 TDI 150 DSG sunt 100% legale!', 'Calitate bună și dotări bogate'],
    ['Versiunile VZ 245/310 CP și e-Hybrid 204/245 sunt interzise', 'Suspensie fermă'],
    [
      ['15-tsi-150-dsg', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1491, 'DSG', 'FWD', 'Euro 6', 6.4, 144, 26900, '2020–2026', [98, 86, 78, 64], '110 kW / 1.491 kg = 0,0738 kW/kg — Cupra automată 100% legală!'],
      ['20-tdi-150-dsg', '2.0 TDI 150 DSG', 'DTTC', 'diesel', 1968, 110, 150, 1548, 'DSG', 'FWD', 'Euro 6', 5.0, 130, 27900, '2021–2026', [93, 89, 90, 62], '110 kW / 1.548 kg = 0,0711 kW/kg — diesel 150 CP și 100% legal!'],
      ['20-vz-310', '2.0 TSI VZ 310 4Drive', 'DNFB', 'benzina', 1984, 228, 310, 1644, 'DSG', 'AWD', 'Euro 6', 8.6, 193, 35900, '2020–2026', [92, 86, 52, 52], 'Interzis pentru începători (0,1387 kW/kg).']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // FIAT (5), ALFA ROMEO (3), VOLVO (5), MINI (3), SMART (2), JEEP (2) = 20 modele
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'fiat-panda-3', 'fiat', 'Panda III', 'Generația III (2012–2026)', 2012, 2026, 'city',
    [3653, 1643, 1551, 2300, 225], 'Fiat Panda', 'Fiat Panda',
    'Mașina indestructibilă de oraș a Italiei: super scurtă (3,65 m), înaltă, cu piese ieftine și motorul 1.2 Fire 69 CP legendar de fiabil.',
    'Perfectă pentru oraș și parcare oriunde: 1.2 Fire 69 CP și 1.0 Hybrid 70 CP sunt 100% legale și ieftine de ținut.',
    ['Se parchează oriunde (3,65 m) și are 5 uși', 'Motorul 1.2 Fire 69 CP este ultra-fiabil', '100% legală pe toate versiunile (inclusiv 4x4!)'],
    ['Siguranță Euro NCAP veche pe exemplarele 2012–2023', 'Strict mașină de oraș și drumuri scurte'],
    [
      ['12-fire-69', '1.2 Fire 69', '169A4', 'benzina', 1242, 51, 69, 940, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 115, 5900, '2012–2020', [93, 93, 88, 92], '4 cilindri aspirat super fiabil și 100% legal!'],
      ['10-hybrid-70', '1.0 Mild Hybrid 70', '46341', 'hibrid', 999, 51, 70, 980, 'Manuală 6', 'FWD', 'Euro 6', 4.9, 108, 10400, '2020–2026', [91, 90, 91, 86], 'Consum foarte mic, cutie în 6 trepte și 100% legal!'],
      ['13-mjet-75', '1.3 MultiJet 75', '199A9', 'diesel', 1248, 55, 75, 1035, 'Manuală 5', 'FWD', 'Euro 5', 4.2, 104, 6200, '2012–2018', [86, 86, 97, 91], 'Consum minuscul pentru navetă.']
    ]
  ],
  [
    'fiat-500', 'fiat', '500 / 500e', 'Generația I / II (2015–2025)', 2015, 2025, 'city',
    [3571, 1627, 1488, 2300, 185], 'Fiat 500 (2007)', 'Fiat 500',
    'Cel mai simpatic și iconic automobil de oraș din Europa! 1.2 Fire 69 CP, 1.0 Hybrid 70 CP și electricul 500e sunt 100% legale!',
    'Stil retro adorat de tineri, parcare în orice spațiu (3,57 m) și fiabilitate excelentă pe 1.2 Fire sau 500e electric.',
    ['Design iconic inconfundabil', 'Se parchează absolut oriunde (3,57 m)', '500e electric are P.2 de 43 kW → 100% legal și automat!'],
    ['Doar 3 uși și portbagaj mic (185 l)', 'Abarth 595 este strict interzis pentru începători'],
    [
      ['12-fire-69', '1.2 Fire 69', '169A4', 'benzina', 1242, 51, 69, 935, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 114, 7900, '2015–2020', [97, 93, 88, 90], 'Cel mai căutat Fiat 500: simplu, fiabil și 100% legal!'],
      ['10-hybrid-70', '1.0 Hybrid 70', '46341', 'hibrid', 999, 51, 70, 980, 'Manuală 6', 'FWD', 'Euro 6', 4.8, 106, 11400, '2020–2025', [95, 90, 92, 85], 'Consum mic, 6 trepte și 100% legal.'],
      ['500e-95', '500e Electric 95 / 118', '332 EV', 'electric', 0, 43, 118, 1365, 'Automată', 'FWD', 'Electric', 14.3, 0, 16900, '2021–2025', [94, 88, 96, 77], 'Putere continuă P.2 = 43 kW → 100% legal, automat și interior modern!', 87],
      ['abarth-595', 'Abarth 595 145', '312A3', 'benzina', 1368, 107, 145, 1070, 'Manuală 5', 'FWD', 'Euro 6', 6.8, 151, 14900, '2016–2023', [89, 85, 70, 77], 'Interzis pentru începători (0,1000 kW/kg).']
    ]
  ],
  [
    'fiat-500x', 'fiat', '500X', 'Generația I (2015–2024)', 2015, 2024, 'suv',
    [4264, 1796, 1595, 2570, 350], 'Fiat 500X', 'Fiat 500X',
    'Fratele stilat al lui Jeep Renegade: aspect retro simpatic, interior de calitate și motoare 1.6 benzină, 1.0/1.3 Firefly și 1.6 MultiJet 100% legale!',
    'Crossover simpatic și accesibil SH (10.000–14.500 €): 1.6 E-TorQ 110 CP, 1.0 T3 120 CP și 1.6 MultiJet 120 CP sunt legale!',
    ['Design retro atrăgător cu 5 uși și poziție înaltă', '1.6 benzină 110, 1.0 turbo 120 și 1.6 diesel 120 sunt 100% legale', 'Preț SH avantajos'],
    ['Portbagaj mediu (350 l)', '1.4 MultiAir 140 intră în zona de amendă'],
    [
      ['16-etorq-110', '1.6 E-TorQ 110', '55263', 'benzina', 1598, 81, 110, 1320, 'Manuală 5', 'FWD', 'Euro 6', 6.4, 147, 10400, '2015–2018', [87, 90, 78, 87], 'Aspirat simplu pe lanț, foarte rezistent și 100% legal.'],
      ['10-t3-120', '1.0 FireFly Turbo 120', '55282', 'benzina', 999, 88, 120, 1320, 'Manuală 6', 'FWD', 'Euro 6', 6.2, 139, 13200, '2018–2024', [90, 86, 80, 83], 'Agil, modern și legal (0,0667 kW/kg).'],
      ['16-mjet-120', '1.6 MultiJet 120', '55260', 'diesel', 1598, 88, 120, 1395, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 112, 11800, '2015–2022', [93, 89, 94, 85], 'Diesel Fiat excelent: economic, fiabil și 100% legal!']
    ]
  ],
  [
    'fiat-grande-punto', 'fiat', 'Grande Punto / Evo', 'Generația III (2005–2018)', 2005, 2018, 'hatchback',
    [4065, 1687, 1490, 2510, 275], 'Fiat Grande Punto', 'Fiat Punto',
    'Design italian semnat Giugiaro, piese ultra-ieftine și motoare 1.2/1.4 Fire indestructibile la 2.400–4.800 €!',
    'Una dintre cele mai bune prime mașini de buget mic: 1.4 8V 77 CP cu mod City pentru parcare ultra-ușoară.',
    ['Preț SH foarte mic și piese ieftine', 'Mod City care face volanul extrem de ușor la parcare', 'Motoarele 1.2 și 1.4 Fire sunt super simple și 100% legale'],
    ['Calitate medie a plasticelor din interior', 'Mici probleme electrice pe exemplarele vechi'],
    [
      ['12-69', '1.2 8V 69', '199A4', 'benzina', 1242, 51, 69, 1025, 'Manuală 5', 'FWD', 'Euro 5', 5.8, 126, 2800, '2006–2017', [90, 92, 83, 98], 'Extrem de simplu și ieftin de reparat.'],
      ['14-77', '1.4 8V 77', '350A1', 'benzina', 1368, 57, 77, 1040, 'Manuală 5', 'FWD', 'Euro 5', 6.1, 132, 3400, '2006–2018', [94, 93, 80, 97], 'Cel mai recomandat Punto: indestructibil, bun cu GPL și 100% legal!'],
      ['13-mjet-75', '1.3 MultiJet 75', '199A2', 'diesel', 1248, 55, 75, 1145, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 112, 3300, '2006–2016', [89, 85, 95, 97], 'Consum minuscul pentru navetă.']
    ]
  ],
  [
    'fiat-tipo', 'fiat', 'Tipo', 'Generația II (2016–2026)', 2016, 2026, 'sedan',
    [4532, 1792, 1497, 2636, 520], 'Fiat Tipo (2015)', 'Fiat Tipo',
    'Rivalul direct al lui Dacia Logan: spațiu mare, portbagaj de 520 litri, 4 cilindri aspirat 1.4 95 CP foarte fiabil și preț SH excelent!',
    'O berlină/hatchback cinstită și modernă la 7.500–12.000 €: 1.4 95 CP și 1.6 MultiJet 120/130 CP sunt 100% legale!',
    ['Portbagaj mare (520 l) și preț SH foarte bun', 'Motorul 1.4 95 CP în 4 cilindri e simplu, fiabil și ideal cu GPL', 'Toate motoarele populare sunt 100% legale'],
    ['Materiale pragmatice la interior', '1.4 95 CP cere retrogradare în depășiri'],
    [
      ['14-95', '1.4 16V 95', '843A1', 'benzina', 1368, 70, 95, 1225, 'Manuală 6', 'FWD', 'Euro 6', 6.3, 132, 8400, '2016–2020', [94, 92, 79, 90], '4 cilindri aspirat, 6 trepte, super fiabil și 100% legal!'],
      ['10-t3-100', '1.0 FireFly Turbo 100', '55282', 'benzina', 999, 74, 100, 1255, 'Manuală 5', 'FWD', 'Euro 6', 5.7, 127, 11900, '2021–2026', [88, 86, 84, 85], 'Mai agil în oraș și 100% legal.'],
      ['16-mjet-120', '1.6 MultiJet 120', '55260', 'diesel', 1598, 88, 120, 1345, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 110, 9600, '2016–2024', [93, 89, 96, 88], 'Diesel foarte rezistent, consum mic și 100% legal!']
    ]
  ],
  [
    'alfa-romeo-mito', 'alfa-romeo', 'MiTo', 'Generația I (2008–2018)', 2008, 2018, 'hatchback',
    [4063, 1720, 1446, 2511, 270], 'Alfa Romeo MiTo', 'Alfa Romeo MiTo',
    'O mică Alfa Romeo super expresivă pe baza lui Fiat Grande Punto (deci piese ieftine!), cu 1.4 78 CP și 1.3 JTDM 100% legale.',
    'Stil italian inconfundabil la 4.500–7.000 €, cu întreținere de Fiat Punto! Caută 1.4 78 CP sau 1.3 JTDM 85/95 CP.',
    ['Design italian unic care iese în evidență', 'Mecanică de Fiat Punto → piese ieftine', '1.4 78 CP și 1.3 JTDM sunt 100% legale'],
    ['Doar 3 uși și portbagaj mic', '1.4 MultiAir 135/170 depășește clar limita legală'],
    [
      ['14-78', '1.4 8V / 16V 78', '350A1', 'benzina', 1368, 57, 78, 1080, 'Manuală 5', 'FWD', 'Euro 5', 6.0, 130, 4900, '2008–2018', [91, 91, 81, 94], 'Creat special pentru șoferii începători din Italia — simplu și 100% legal!'],
      ['13-jtdm-95', '1.3 JTDM 95', '199B1', 'diesel', 1248, 70, 95, 1150, 'Manuală 5', 'FWD', 'Euro 5', 4.3, 104, 5400, '2009–2018', [89, 86, 96, 93], 'Economic, agil și 100% legal.'],
      ['14-tb-155', '1.4 T-Jet 155', '199A8', 'benzina', 1368, 114, 155, 1145, 'Manuală 6', 'FWD', 'Euro 5', 7.1, 153, 5900, '2008–2010', [86, 86, 69, 90], 'Interzis pentru începători (0,0996 kW/kg).']
    ]
  ],
  [
    'alfa-romeo-giulietta', 'alfa-romeo', 'Giulietta', 'Generația I (2010–2020)', 2010, 2020, 'hatchback',
    [4351, 1798, 1465, 2634, 350], 'Alfa Romeo Giulietta (940)', 'Alfa Romeo Giulietta',
    'Unul dintre cele mai frumoase hatchback-uri compacte făcute vreodată, și mult mai fiabil decât miturile! 1.4 T-Jet 105/120 și 1.6 JTDM 105/120 sunt legale!',
    'Design italian pasional și 100% legal: alege celebrul 1.4 T-Jet 120 CP (simplu, fără MultiAir) sau 1.6 JTDM 105/120 CP!',
    ['Design superb care încă întoarce priviri', 'Motorul 1.4 T-Jet 120 CP este super fiabil și 100% legal!', '1.6 JTDM 105/120 consumă puțin și e rezistent'],
    ['1.4 MultiAir 170 și 2.0 JTDM 150/175 depășesc limita legală', 'Spațiu de depozitare redus în cabină'],
    [
      ['14-tjet-105', '1.4 T-Jet 105', '940B1', 'benzina', 1368, 77, 105, 1280, 'Manuală 6', 'FWD', 'Euro 5', 6.6, 148, 6900, '2012–2016', [86, 90, 76, 90], 'Simplu, fără MultiAir, 100% legal.'],
      ['14-tjet-120', '1.4 T-Jet 120', '940B7', 'benzina', 1368, 88, 120, 1280, 'Manuală 6', 'FWD', 'Euro 6', 6.8, 144, 8400, '2010–2020', [95, 91, 75, 88], 'Vedeta Giulietta: fiabil, acceptă GPL și 100% legal (0,0688 kW/kg)!'],
      ['16-jtdm-120', '1.6 JTDM 120', '55280', 'diesel', 1598, 88, 120, 1340, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 103, 9200, '2015–2020', [93, 89, 96, 87], 'Consum mic, cuplu bun și 100% legal (0,0657 kW/kg)!'],
      ['14-multiair-170', '1.4 MultiAir 170', '940A2', 'benzina', 1368, 125, 170, 1290, 'Automată', 'FWD', 'Euro 6', 6.5, 134, 9800, '2010–2018', [88, 81, 76, 84], 'Interzis pentru începători (0,0969 kW/kg).']
    ]
  ],
  [
    'alfa-romeo-tonale', 'alfa-romeo', 'Tonale', 'Generația I (2022–2026)', 2022, 2026, 'suv',
    [4528, 1841, 1601, 2636, 500], 'Alfa Romeo Tonale', 'Alfa Romeo Tonale',
    'SUV-ul italian compact cu design spectaculos și faruri 3+3. Atât 1.5 Mild Hybrid 130 CP, cât și 1.6 Diesel 130 CP sunt 100% legale!',
    'Design italian de lux într-un SUV modern 100% legal pe versiunile de 130 CP (automat)!',
    ['Design spectaculos și direcție foarte precisă', '1.5 MHEV 130 și 1.6 Diesel 130 sunt 100% legale!', 'Cutie automată standard și portbagaj de 500 l'],
    ['1.5 MHEV 160 intră în zona de amendă', 'Preț ridicat de SUV premium nou'],
    [
      ['15-mhev-130', '1.5 Mild Hybrid 130 TCT', '46347', 'hibrid', 1469, 96, 130, 1525, 'Automată', 'FWD', 'Euro 6', 6.1, 135, 29900, '2022–2026', [90, 84, 80, 59], '96 kW / 1.525 kg = 0,0630 kW/kg — automat și 100% legal!'],
      ['16-diesel-130', '1.6 Diesel 130 TCT', '46346', 'diesel', 1598, 96, 130, 1565, 'Automată', 'FWD', 'Euro 6', 5.3, 139, 30900, '2022–2026', [91, 88, 88, 58], 'Diesel Fiat fiabil, cutie automată și 100% legal (0,0613 kW/kg)!'],
      ['15-mhev-160', '1.5 Mild Hybrid 160 TCT', '46347', 'hibrid', 1469, 118, 160, 1525, 'Automată', 'FWD', 'Euro 6', 6.2, 138, 32900, '2022–2026', [89, 84, 79, 55], 'Zonă de amendă (0,0774 kW/kg) — alege versiunea de 130 CP!']
    ]
  ],
  [
    'volvo-c30', 'volvo', 'C30', 'Generația I (2006–2013)', 2006, 2013, 'coupe',
    [4266, 1782, 1447, 2640, 251], 'Volvo C30', 'Volvo C30',
    'Hatchback-coupé suedez super original cu hayon integral din sticlă, siguranță Volvo și mecanică de Ford Focus II!',
    'Un coupé sigur, cu personalitate și accesibil (4.200–6.200 €): 1.6 benzină 100 CP și 1.6D / D2 115 CP sunt 100% legale!',
    ['Design unic cu hayon complet din sticlă', 'Siguranță Volvo și scaune extrem de comode', '1.6 benzină 100 CP și 1.6D / D2 sunt 100% legale'],
    ['Doar 4 locuri și portbagaj mic (251 l)', 'Acces mai greu în spate (3 uși)'],
    [
      ['16-100', '1.6 100 CP', 'B4164S3', 'benzina', 1596, 74, 100, 1279, 'Manuală 5', 'FWD', 'Euro 4', 7.0, 167, 4500, '2006–2010', [86, 90, 72, 94], 'Motor Ford aspirat simplu și 100% legal.'],
      ['16d-109', '1.6D DRIVe 109', 'D4164T', 'diesel', 1560, 80, 109, 1345, 'Manuală 5', 'FWD', 'Euro 4', 4.5, 115, 4800, '2006–2010', [89, 84, 95, 93], 'Consum foarte mic și legal (0,0595 kW/kg).'],
      ['d2-115', 'D2 115 CP', 'D4162T', 'diesel', 1560, 84, 115, 1350, 'Manuală 6', 'FWD', 'Euro 5', 4.3, 114, 5800, '2010–2013', [92, 88, 96, 91], 'Facelift Euro 5, 6 trepte, super economic și 100% legal!']
    ]
  ],
  [
    'volvo-s40-v50', 'volvo', 'S40 / V50', 'Generația II (2004–2012)', 2004, 2012, 'sedan',
    [4476, 1770, 1454, 2640, 404], 'Volvo S40', 'Volvo S40',
    'Siguranță suedeză și scaune ortopedice pe mecanica accesibilă de Ford Focus II, la prețuri SH între 3.500 și 5.500 €.',
    'O berlină/break foarte sigură pentru un șofer nou: D2 115 CP, 1.6 benzină și 2.0D 136 CP sunt toate 100% legale!',
    ['Siguranță pasivă excelentă și scaune ultra-comode', 'Piese de suspensie/frâne comune cu Ford Focus', '1.6, 1.8, D2 115 și 2.0D 136 CP sunt 100% legale'],
    ['Interior minimalist dar spațiu spate mediu', 'Vârsta necesită verificare atentă a ambreiajului și DPF'],
    [
      ['16-100', '1.6 100 CP', 'B4164S3', 'benzina', 1596, 74, 100, 1315, 'Manuală 5', 'FWD', 'Euro 4', 7.1, 169, 3800, '2005–2010', [84, 90, 71, 95], 'Simplu, fără turbină, 100% legal.'],
      ['d2-115', 'D2 115 CP', 'D4162T', 'diesel', 1560, 84, 115, 1390, 'Manuală 6', 'FWD', 'Euro 5', 4.4, 114, 5200, '2010–2012', [91, 88, 96, 92], 'Cel mai economic S40/V50: 6 trepte și 100% legal!'],
      ['20d-136', '2.0D 136 CP', 'D4204T', 'diesel', 1997, 100, 136, 1445, 'Manuală 6', 'FWD', 'Euro 4', 5.6, 148, 4400, '2004–2010', [92, 89, 86, 94], 'Motor 2.0 HDi PSA foarte fiabil și 100% legal (0,0692 kW/kg)!']
    ]
  ],
  [
    'volvo-v40', 'volvo', 'V40', 'Generația I (2013–2019)', 2013, 2019, 'hatchback',
    [4369, 1802, 1420, 2647, 335], 'Volvo V40 (P1)', 'Volvo V40',
    'Cel mai sigur hatchback compact al generației sale (inclusiv airbag pentru pietoni!) cu design elegant și motoare D2 / T2 100% legale.',
    'Dacă părinții vor siguranță maximă la 9.000–13.500 €, Volvo V40 D2 (120 CP) sau T2 (122 CP) e alegerea ideală!',
    ['Siguranță Volvo de top cu frânare automată City Safety standard', 'Scaune considerate cele mai comode din clasă', 'D2 (115/120 CP) și T2 (122 CP) sunt 100% legale'],
    ['Portbagaj relativ mic (335 l)', 'T3 (152 CP) și D4 (190 CP) depășesc pragul legal'],
    [
      ['d2-115', 'D2 115 CP (1.6)', 'D4162T', 'diesel', 1560, 84, 115, 1395, 'Manuală 6', 'FWD', 'Euro 5', 4.2, 94, 9200, '2013–2015', [92, 88, 97, 88], 'Super economic, fiabil și 100% legal.'],
      ['d2-120', 'D2 120 CP (2.0 Volvo)', 'D4204T8', 'diesel', 1969, 88, 120, 1445, 'Automată', 'FWD', 'Euro 6', 4.4, 102, 11400, '2015–2019', [96, 87, 95, 84], 'Euro 6, motor Volvo 2.0 relaxat și 100% legal (0,0609 kW/kg)!'],
      ['t2-122', 'T2 122 CP', 'B4154T5', 'benzina', 1498, 90, 122, 1420, 'Automată', 'FWD', 'Euro 6', 5.9, 127, 11900, '2015–2019', [91, 86, 82, 83], 'Benzină 4 cilindri automată și 100% legală (0,0634 kW/kg)!'],
      ['t3-152', 'T3 152 CP', 'B4154T4', 'benzina', 1498, 112, 152, 1435, 'Automată', 'FWD', 'Euro 6', 6.1, 132, 12400, '2015–2019', [88, 86, 80, 82], 'Zonă de amendă (0,0780 kW/kg) — mergi pe T2 sau D2!'],
      ['d4-190', 'D4 190 CP', 'D4204T14', 'diesel', 1969, 140, 190, 1495, 'Automată', 'FWD', 'Euro 6', 4.9, 112, 12900, '2014–2019', [86, 85, 90, 80], 'Interzis pentru începători (0,0936 kW/kg).']
    ]
  ],
  [
    'volvo-s60-2', 'volvo', 'S60 II', 'Generația II (2010–2018)', 2010, 2018, 'sedan',
    [4635, 1865, 1484, 2776, 380], 'Volvo S60', 'Volvo S60',
    'Berlină suedeză sportivă și ultra-sigură! Datorită greutății de ~1.580 kg, chiar și D3 (136/150 CP) și T3 (152 CP) sunt 100% legale!',
    'O berlină premium sigură la 9.000–13.500 €: D2 (115/120 CP) și D3 (136/150 CP) sunt confortabil sub limită.',
    ['Siguranță pasivă și activă de top', 'D2 (115/120) și D3 (136/150 CP) sunt 100% legale', 'Scaune extraordinar de confortabile'],
    ['Portbagaj destul de mic pentru o berlină (380 l)', 'D4 (181/190 CP) depășește limita legală'],
    [
      ['d2-120', 'D2 120 CP', 'D4204T8', 'diesel', 1969, 88, 120, 1555, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 102, 10800, '2015–2018', [89, 87, 96, 85], 'Super economic și 100% legal (0,0566 kW/kg).'],
      ['d3-150', 'D3 150 CP', 'D4204T9', 'diesel', 1969, 110, 150, 1585, 'Automată', 'FWD', 'Euro 6', 4.8, 116, 12400, '2015–2018', [94, 87, 92, 82], '110 kW / 1.585 kg = 0,0694 kW/kg — 150 CP, automat și 100% legal!'],
      ['d4-190', 'D4 190 CP', 'D4204T14', 'diesel', 1969, 140, 190, 1615, 'Automată', 'FWD', 'Euro 6', 4.9, 119, 13400, '2014–2018', [92, 86, 90, 80], 'Interzis pentru începători (0,0867 kW/kg).']
    ]
  ],
  [
    'volvo-xc40', 'volvo', 'XC40', 'Generația I (2018–2026)', 2018, 2026, 'suv',
    [4425, 1863, 1652, 2702, 452], 'Volvo XC40', 'Volvo XC40',
    'Mașina Anului 2018 în Europa! Un SUV compact premium extrem de sigur, cu T2 (129 CP), D3 (150 CP) și B3 (163 CP pe versiuni grele) legale!',
    'SUV premium super sigur: T2 (129 CP) și D3 (150 CP, 0,0665 kW/kg) sunt ambele 100% legale!',
    ['Design scandinav superb și siguranță de 5 stele', 'T2 (129 CP) și D3 (150 CP) sunt 100% legale!', 'Spații de depozitare geniale în cabină'],
    ['Consum urban destul de mare pe T2/T3 benzină', 'Preț SH de peste 21.000 €'],
    [
      ['t2-129', 'T2 129 CP Automată', 'B3154T9', 'benzina', 1477, 95, 129, 1565, 'Automată', 'FWD', 'Euro 6', 7.1, 160, 23900, '2020–2024', [90, 86, 72, 67], '95 kW / 1.565 kg = 0,0607 kW/kg — automat și 100% legal!'],
      ['d3-150', 'D3 150 CP Automată', 'D4204T16', 'diesel', 1969, 110, 150, 1655, 'Automată', 'FWD', 'Euro 6', 5.5, 144, 22900, '2018–2020', [95, 88, 86, 68], '150 CP, automat și 100% legal (0,0665 kW/kg)!'],
      ['b3-163', 'B3 163 CP Mild Hybrid', 'B420T4', 'benzina', 1969, 120, 163, 1688, 'Automată', 'FWD', 'Euro 6', 6.8, 152, 28900, '2022–2026', [93, 88, 75, 60], '120 kW / 1.688 kg = 0,0711 kW/kg — chiar și B3 163 CP e legal datorită masei!'],
      ['t4-190', 'T4 190 CP', 'B4204T47', 'benzina', 1969, 140, 190, 1690, 'Automată', 'FWD', 'Euro 6', 7.5, 168, 25900, '2018–2021', [88, 87, 67, 64], 'Interzis pentru începători (0,0828 kW/kg).']
    ]
  ],
  [
    'mini-cooper-r56', 'mini', 'Hatch (R56)', 'Generația II (2006–2013)', 2006, 2013, 'city',
    [3723, 1683, 1407, 2467, 160], 'Mini Hatch', 'Mini Hatch',
    'Micul MINI iconic super agil în oraș (3,72 m) și accesibil SH (4.200–6.500 €). Alege One 75/98 CP sau One D 90 CP pentru legalitate!',
    'Distractiv ca un kart în oraș, dar alege exclusiv One (75/98 CP) sau One D (90 CP) — Cooper 120 CP intră peste prag!',
    ['Dimensiuni mini (3,72 m) și manevrabilitate de kart', 'One 75/98 CP și One D 90 CP sunt 100% legale', 'Stil iconic care iese din mulțime'],
    ['Motoarele 1.6 benzină Prince (N12/N14) cer atenție la consumul de ulei', 'Portbagaj mic (160 l) și doar 4 locuri'],
    [
      ['one-75', 'One 75 CP', 'N16B16', 'benzina', 1598, 55, 75, 1135, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 127, 4800, '2010–2013', [89, 81, 83, 94], '100% legal și ușor de condus în oraș.'],
      ['one-98', 'One 98 CP', 'N16B16', 'benzina', 1598, 72, 98, 1140, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 127, 5400, '2010–2013', [92, 82, 83, 92], 'Agil și legal (0,0632 kW/kg).'],
      ['one-d-90', 'One D 90 CP', 'N47C16', 'diesel', 1598, 66, 90, 1165, 'Manuală 6', 'FWD', 'Euro 5', 4.2, 99, 5800, '2010–2013', [90, 84, 97, 91], 'Consum minuscul și 100% legal!'],
      ['cooper-122', 'Cooper 122 CP', 'N16B16', 'benzina', 1598, 90, 122, 1150, 'Manuală 6', 'FWD', 'Euro 5', 5.9, 127, 6200, '2010–2013', [94, 81, 82, 90], 'Zonă de amendă (0,0783 kW/kg) — mergi pe One 98 CP!']
    ]
  ],
  [
    'mini-hatch-f56', 'mini', 'Hatch (F55 / F56)', 'Generația III (2014–2024)', 2014, 2024, 'city',
    [3876, 1727, 1414, 2495, 211], 'Mini Hatch', 'Mini Hatch',
    'Un salt uriaș la fiabilitate față de R56 datorită motoarelor BMW B38/B37! Versiunile One (75/102 CP) și One D (95 CP) sunt 100% legale!',
    'Calitate BMW și distracție în format mini: alege One 102 CP (0,0628 kW/kg) sau One D 95 CP; Cooper 136 CP depășește limita!',
    ['Motoare BMW B38/B37 mult mai fiabile decât pe generația veche', 'One 75/102 CP și One D 95 CP sunt 100% legale', 'Disponibil și cu 5 uși (F55)'],
    ['Cooper 136 CP și Cooper S 192 CP sunt interzise pentru începători', 'Costuri de service nivel BMW'],
    [
      ['one-75', 'One First 75 CP', 'B38A12', 'benzina', 1198, 55, 75, 1160, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 117, 10800, '2014–2020', [85, 88, 87, 86], 'Simplu, fiabil și foarte confortabil sub prag.'],
      ['one-102', 'One 102 CP', 'B38A15', 'benzina', 1499, 75, 102, 1195, 'Automată', 'FWD', 'Euro 6', 5.5, 120, 12900, '2014–2024', [95, 88, 85, 82], 'Cel mai recomandat MINI pentru începători: automat și 100% legal (0,0628 kW/kg)!'],
      ['one-d-95', 'One D 95 CP', 'B37C15', 'diesel', 1496, 70, 95, 1190, 'Manuală 6', 'FWD', 'Euro 6', 4.0, 92, 11800, '2014–2018', [89, 88, 98, 84], 'Consum ~4 l/100km și 100% legal.'],
      ['cooper-136', 'Cooper 136 CP', 'B38A15', 'benzina', 1499, 100, 136, 1205, 'Automată', 'FWD', 'Euro 6', 5.9, 127, 14900, '2014–2024', [93, 88, 81, 78], 'Interzis pentru începători (0,0830 kW/kg — suspendare 90 zile).'],
      ['cooper-s-192', 'Cooper S 192 CP', 'B48A20', 'benzina', 1998, 141, 192, 1250, 'Automată', 'FWD', 'Euro 6', 7.2, 148, 18400, '2014–2024', [88, 86, 66, 71], 'Interzis pentru începători (0,1128 kW/kg).']
    ]
  ],
  [
    'mini-countryman', 'mini', 'Countryman (F60)', 'Generația II (2017–2024)', 2017, 2024, 'suv',
    [4299, 1822, 1557, 2670, 450], 'Mini Countryman', 'Mini Countryman',
    'SUV-ul practic al familiei MINI, construit pe platforma lui BMW X1! Datorită greutății, chiar și Cooper 136 CP și Cooper D 150 CP sunt 100% legale!',
    'Vrei un MINI Cooper 136 CP legal? Pe Countryman F60, Cooper 136 CP (0,0685) și Cooper D 150 CP (0,0717) sunt 100% legale!',
    ['Chiar și Cooper 136 CP și Cooper D 150 CP intră legal!', 'Portbagaj mare (450 l) și 5 locuri reale', 'Calitate și fiabilitate BMW X1'],
    ['Cooper S 192 CP depășește pragul legal', 'Preț SH de peste 16.000 €'],
    [
      ['one-102', 'One 102 CP', 'B38A15', 'benzina', 1499, 75, 102, 1440, 'Manuală 6', 'FWD', 'Euro 6', 6.1, 134, 16400, '2017–2023', [84, 88, 80, 78], 'Foarte confortabil sub pragul legal.'],
      ['cooper-136', 'Cooper 136 CP Automată', 'B38A15', 'benzina', 1499, 100, 136, 1460, 'Automată', 'FWD', 'Euro 6', 6.3, 140, 18900, '2017–2024', [94, 88, 78, 74], '100 kW / 1.460 kg = 0,0685 kW/kg — MINI Cooper 136 CP 100% legal!'],
      ['cooper-d-150', 'Cooper D 150 CP Automată', 'B47C20', 'diesel', 1995, 110, 150, 1535, 'Automată', 'FWD', 'Euro 6', 4.9, 124, 19400, '2017–2023', [93, 89, 91, 73], '150 CP BMW diesel și 100% legal (0,0717 kW/kg)!']
    ]
  ],
  [
    'smart-fortwo-453', 'smart', 'ForTwo (453)', 'Generația III (2014–2024)', 2014, 2024, 'city',
    [2695, 1663, 1555, 1873, 190], 'Smart Fortwo', 'Smart Fortwo',
    'Regele absolut al parcărilor din marile orașe (doar 2,70 m lungime!), cu rază de bracaj de 6,95 m — întoarce practic pe loc!',
    'Cea mai ușor de parcat mașină de pe planetă: alege 1.0 71 CP sau electricul EQ (41 kW în P.2) — 100% legale!',
    ['Se parchează în locuri unde nu încape nicio altă mașină (2,70 m)', 'Toate versiunile de bază și EQ electric sunt 100% legale', 'Rază de bracaj incredibilă'],
    ['Strict 2 locuri și portbagaj mic', 'Autonomie reală mică (~120 km) pe versiunea electrică EQ'],
    [
      ['10-71', '1.0 71 CP', 'H4Da', 'benzina', 999, 52, 71, 905, 'Manuală 5', 'RWD', 'Euro 6', 4.9, 104, 7900, '2014–2019', [93, 89, 91, 89], 'Simplu, fără turbină, 100% legal (0,0575 kW/kg).'],
      ['09-90', '0.9 Turbo 90 CP Automată', 'H4Bt', 'benzina', 898, 66, 90, 940, 'Automată', 'RWD', 'Euro 6', 5.2, 112, 9600, '2015–2019', [91, 86, 88, 86], 'Agil, cutie automată dublu-ambreiaj și 100% legal (0,0702 kW/kg)!'],
      ['eq-82', 'EQ Electric 82 CP', '5AL', 'electric', 0, 41, 82, 1095, 'Automată', 'RWD', 'Electric', 15.2, 0, 10400, '2017–2024', [92, 90, 95, 85], 'Putere continuă P.2 = 41 kW → 100% legal și super distractiv în oraș!', 60]
    ]
  ],
  [
    'smart-forfour-453', 'smart', 'ForFour (453)', 'Generația II (2014–2021)', 2014, 2021, 'city',
    [3495, 1665, 1554, 2494, 185], 'Smart Forfour', 'Smart Forfour',
    'Versiunea cu 4 uși și 4 locuri a lui Smart (dezvoltată cu Renault Twingo): doar 3,49 m lungime și o manevrabilitate genială!',
    'Practic ca un city car cu 5 uși, dar cu bracaj incredibil în oraș — 100% legal pe toate motoarele!',
    ['4 uși și 4 locuri în doar 3,49 m lungime', 'Întoarce aproape pe loc datorită motorului în spate', '100% legală pe toate motorizările'],
    ['Portbagaj mic (185 l) și se încălzește ușor sub podea', 'Nu e gândită pentru drumuri lungi de autostradă'],
    [
      ['10-71', '1.0 71 CP', 'H4Da', 'benzina', 999, 52, 71, 975, 'Manuală 5', 'RWD', 'Euro 6', 5.0, 108, 7600, '2014–2019', [88, 89, 90, 89], 'Simplu, economic și 100% legal.'],
      ['09-90', '0.9 Turbo 90 CP Automată', 'H4Bt', 'benzina', 898, 66, 90, 1025, 'Automată', 'RWD', 'Euro 6', 5.3, 114, 9200, '2015–2019', [89, 86, 87, 86], 'Automat, sprinten și 100% legal (0,0644 kW/kg).'],
      ['eq-82', 'EQ Electric 82 CP', '5AL', 'electric', 0, 41, 82, 1200, 'Automată', 'RWD', 'Electric', 15.8, 0, 10600, '2017–2021', [86, 90, 94, 84], 'Putere continuă P.2 = 41 kW → 100% legal și automat!', 60]
    ]
  ],
  [
    'jeep-renegade', 'jeep', 'Renegade', 'Generația I (2015–2026)', 2015, 2026, 'suv',
    [4236, 1805, 1667, 2570, 351], 'Jeep Renegade', 'Jeep Renegade',
    'Mini-SUV cu caracter autentic Jeep, vizibilitate excelentă și gardă la sol generoasă — foarte popular printre tineri în România!',
    'Arată ca un mic off-roader și se parchează ușor (4,23 m): 1.6 benzină, 1.0 turbo 120, 1.5 e-Hybrid 130 și 1.6 MultiJet 120/130 sunt 100% legale!',
    ['Design Jeep unic și poziție foarte înaltă la volan', '1.6 E-TorQ, 1.0 T3 120, 1.5 e-Hybrid 130 și 1.6 MultiJet sunt 100% legale', 'Ușor de parcat în oraș (4,23 m)'],
    ['Consum puțin mai mare la autostradă din cauza formei pătrățoase', 'Versiunile 4xe 190/240 CP sunt interzise pentru începători'],
    [
      ['16-etorq-110', '1.6 E-TorQ 110', '55263', 'benzina', 1598, 81, 110, 1346, 'Manuală 5', 'FWD', 'Euro 6', 6.7, 149, 11200, '2015–2018', [87, 90, 75, 86], 'Aspirat simplu pe lanț, 100% legal.'],
      ['10-t3-120', '1.0 T3 120', '55282', 'benzina', 999, 88, 120, 1395, 'Manuală 6', 'FWD', 'Euro 6', 6.4, 144, 13900, '2018–2024', [92, 86, 78, 82], 'Agil și 100% legal (0,0631 kW/kg).'],
      ['16-mjet-120', '1.6 MultiJet 120', '55260', 'diesel', 1598, 88, 120, 1405, 'Manuală 6', 'FWD', 'Euro 6', 4.8, 118, 12900, '2015–2022', [95, 89, 92, 83], 'Cel mai căutat Renegade SH: economic, fiabil și 100% legal!'],
      ['15-ehybrid-130', '1.5 e-Hybrid 130 DCT', '46347', 'hibrid', 1469, 96, 130, 1495, 'Automată', 'FWD', 'Euro 6', 5.8, 131, 21900, '2022–2026', [91, 85, 83, 71], 'Automat mild-hybrid și 100% legal (0,0642 kW/kg)!']
    ]
  ],
  [
    'jeep-compass', 'jeep', 'Compass II', 'Generația II (2017–2026)', 2017, 2026, 'suv',
    [4404, 1874, 1629, 2636, 438], 'Jeep Compass', 'Jeep Compass',
    'Fratele mai matur al lui Renegade, cu aspect de mini Grand Cherokee, spațiu de familie și versiuni 1.6 MultiJet 120/130 și 1.5 e-Hybrid 130 100% legale!',
    'SUV impunător și sigur: 1.6 MultiJet 120/130, 1.3 T4 130 și 1.5 e-Hybrid 130 sunt toate 100% legale!',
    ['Design impunător de SUV clasic american', '1.6 MultiJet 120/130, 1.3 130 și 1.5 e-Hybrid 130 sunt 100% legale', 'Interior mult îmbunătățit după facelift-ul din 2021'],
    ['2.0 MultiJet 170 și 4xe 190/240 depășesc pragul legal', 'Consum urban destul de ridicat pe 1.4 MultiAir'],
    [
      ['16-mjet-120', '1.6 MultiJet 120', '55260', 'diesel', 1598, 88, 120, 1505, 'Manuală 6', 'FWD', 'Euro 6', 4.9, 122, 15400, '2017–2021', [91, 89, 91, 79], 'Economic și super confortabil sub limita legală (0,0585 kW/kg).'],
      ['13-t4-130', '1.3 T4 130', '55282', 'benzina', 1332, 96, 130, 1505, 'Manuală 6', 'FWD', 'Euro 6', 6.5, 148, 18900, '2020–2023', [89, 86, 77, 75], '4 cilindri modern și 100% legal (0,0638 kW/kg).'],
      ['15-ehybrid-130', '1.5 e-Hybrid 130 DCT', '46347', 'hibrid', 1469, 96, 130, 1575, 'Automată', 'FWD', 'Euro 6', 5.9, 133, 25900, '2022–2026', [93, 85, 82, 65], 'Automat, interior digital nou și 100% legal (0,0610 kW/kg)!'],
      ['4xe-190', '1.3 PHEV 4xe 190', '4xe', 'phev', 1332, 140, 190, 1935, 'Automată', 'AWD', 'Euro 6', 2.0, 45, 26900, '2020–2026', [90, 84, 90, 64], '140 kW / 1.935 kg = 0,0724 kW/kg — datorită masei bateriei, chiar și 4xe 190 CP intră legal!']
    ]
  ]
];
