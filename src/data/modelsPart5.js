/**
 * Prag75 — Catalog modele auto Partea 5/5:
 * Modele puternice, sportive, premium, scumpe, lux, SUV-uri mari & EV performante
 * (12.000 € – 245.000 €), incluzând 70+ modele cu 0 motorizări legale (doar amendă/suspendare),
 * plus modele cunoscute cu fiabilitate slabă (Land Rover, Jaguar, Maserati, etc.).
 * Format compact expandat determinist în src/data/cars.js.
 */

export const MODELS_PART_5 = [
  // ═══════════════════════════════════════════════════════════════════════════
  // PORSCHE (8 modele — 0 legale!)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'porsche-911-997', 'porsche', '911 (997)', 'Generația VI 997 (2004–2012)', 2004, 2012, 'coupe',
    [4427, 1808, 1310, 2350, 135], 'Porsche 911 (997)', 'Porsche 911',
    'Coupé sportiv iconic. Mecanică excelentă pe 997.2 (2009+), dar complet interzis șoferilor începători din cauza raportului uriaș putere/masă.',
    'Interzis începătorilor (0,170+ kW/kg — de peste două ori peste limită). Poate fi condus doar cu însoțitor ≥ 10 ani vechime.',
    ['Valoare de revânzare excelentă', 'Fiabilitate bună pe 997.2 (2009–2012)'],
    ['0 motorizări legale (suspendare 90 zile)', 'Întreținere și asigurare de nivel Porsche'],
    [
      ['carrera-36-325', 'Carrera 3.6 325 CP', 'M96/05', 'benzina', 3596, 239, 325, 1395, 'Manuală 6', 'RWD', 'Euro 4', 11.0, 266, 52000, '2004–2008', [72, 66, 26, 22], '0,1713 kW/kg — interzis (suspendare 90 zile); atenție la rulmentul IMS pe 997.1.'],
      ['carrera-s-385', 'Carrera S 3.8 385 CP', 'MA1.01', 'benzina', 3800, 283, 385, 1425, 'PDK 7', 'RWD', 'Euro 5', 10.6, 250, 69000, '2008–2012', [74, 80, 28, 16], '0,1986 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'porsche-911-992', 'porsche', '911 (992)', 'Generația VIII 992 (2019–2026)', 2019, 2026, 'coupe',
    [4519, 1852, 1298, 2450, 132], 'Porsche 911 (992)', 'Porsche 911',
    'Etalonul mondial al mașinilor sport moderne, extrem de fiabil mecanic dar cu rapoarte de 0,185–0,295 kW/kg.',
    '100% interzis în primii 2 ani de permis (suspendare 90 zile).',
    ['Fiabilitate mecanică de top printre sportive', 'Performanțe etalon'],
    ['0 motorizări legale', 'Preț de achiziție peste 115.000 €'],
    [
      ['carrera-385', 'Carrera 3.0 BiTurbo 385', '9A2 Evo', 'benzina', 2981, 283, 385, 1505, 'PDK 8', 'RWD', 'Euro 6', 10.3, 233, 118000, '2019–2024', [82, 86, 30, 8], '0,1880 kW/kg — interzis (suspendare 90 zile).'],
      ['carrera-4s-450', 'Carrera 4S 450 CP', '9A2 Evo', 'benzina', 2981, 331, 450, 1565, 'PDK 8', 'AWD', 'Euro 6', 10.7, 244, 142000, '2019–2024', [80, 86, 26, 6], '0,2115 kW/kg — interzis (suspendare 90 zile).'],
      ['turbo-s-650', '911 Turbo S 650 CP', '9A2 Evo', 'benzina', 3745, 478, 650, 1640, 'PDK 8', 'AWD', 'Euro 6', 12.0, 271, 225000, '2020–2026', [78, 84, 20, 4], '0,2915 kW/kg — aproape 4x peste limita legală!']
    ]
  ],
  [
    'porsche-718-cayman', 'porsche', '718 Cayman / Boxster', 'Seria 982 (2016–2025)', 2016, 2025, 'coupe',
    [4379, 1801, 1295, 2475, 425], 'Porsche 718 Boxster and Cayman', 'Porsche Cayman',
    'Sportivă cu motor central și echilibru de invidiat, dar fiecare variantă are peste 0,160 kW/kg.',
    'Complet interzisă șoferilor începători (suspendare 90 zile).',
    ['Manevrabilitate de referință și fiabilitate bună'],
    ['0 motorizări legale', 'Doar 2 locuri'],
    [
      ['20t-300', '718 2.0 Turbo 300 CP', 'MA2.20', 'benzina', 1988, 220, 299, 1365, 'PDK 7', 'RWD', 'Euro 6', 8.9, 201, 56000, '2016–2025', [74, 82, 46, 20], '0,1612 kW/kg — interzis (suspendare 90 zile).'],
      ['gts-40-400', '718 GTS 4.0 400 CP', 'MDG', 'benzina', 3995, 294, 400, 1435, 'Manuală 6', 'RWD', 'Euro 6', 10.9, 247, 89000, '2020–2025', [70, 85, 28, 12], '0,2049 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'porsche-macan-1', 'porsche', 'Macan', 'Generația I 95B (2014–2024)', 2014, 2024, 'suv',
    [4696, 1923, 1624, 2807, 488], 'Porsche Macan', 'Porsche Macan',
    'Cel mai vândut Porsche în România: SUV sportiv pe platformă Q5, cu dinamică de hatchback. Nicio motorizare nu intră sub 0,075 kW/kg.',
    'Chiar și versiunea de bază 2.0T (252 CP) are 0,104 kW/kg — interzis începătorilor.',
    ['Cel mai sportiv SUV compact și fiabilitate bună'],
    ['0 motorizări legale (suspendare 90 zile)', 'Costuri Porsche la service'],
    [
      ['20t-252', 'Macan 2.0T 252 CP', 'CYNB', 'benzina', 1984, 185, 252, 1770, 'PDK 7', 'AWD', 'Euro 6', 8.8, 198, 36000, '2015–2021', [82, 76, 48, 35], '0,1045 kW/kg — interzis (suspendare 90 zile).'],
      ['30-s-diesel-258', 'Macan S Diesel 258', 'CTBA', 'diesel', 2967, 190, 258, 1880, 'PDK 7', 'AWD', 'Euro 6', 6.8, 178, 29500, '2014–2018', [86, 72, 68, 44], '0,1011 kW/kg — interzis (suspendare 90 zile).'],
      ['29-gts-440', 'Macan GTS 2.9 440', 'DGR', 'benzina', 2894, 324, 441, 1960, 'PDK 7', 'AWD', 'Euro 6', 11.3, 255, 78000, '2021–2024', [74, 78, 26, 14], '0,1653 kW/kg — interzis.']
    ]
  ],
  [
    'porsche-cayenne-2', 'porsche', 'Cayenne II (958)', 'Generația II 958 (2010–2018)', 2010, 2018, 'suv',
    [4855, 1939, 1705, 2895, 670], 'Porsche Cayenne (Type 958)', 'Porsche Cayenne',
    'SUV premium foarte popular SH în România, dar toate variantele depășesc 0,082 kW/kg și au impozit de 3.0+ l.',
    '0 motorizări legale: chiar și Cayenne Diesel 245 CP are 0,085 kW/kg (suspendare 90 zile).',
    ['Confort excelent și 3.0 Diesel robust'],
    ['0 motorizări legale', 'Impozit mare și cutia de transfer sensibilă'],
    [
      ['30-diesel-245', 'Cayenne 3.0 Diesel 245', 'CRCA', 'diesel', 2967, 180, 245, 2100, 'Automată 8', 'AWD', 'Euro 5', 7.4, 195, 21500, '2010–2014', [84, 68, 62, 58], '0,0857 kW/kg — interzis (suspendare 90 zile).'],
      ['30-diesel-262', 'Cayenne 3.0 Diesel 262', 'CVVA', 'diesel', 2967, 193, 262, 2110, 'Automată 8', 'AWD', 'Euro 6', 6.8, 179, 27500, '2014–2018', [86, 70, 68, 48], '0,0915 kW/kg — interzis (suspendare 90 zile).'],
      ['48-turbo-500', 'Cayenne Turbo 4.8 V8 500', 'M48.52', 'benzina', 4806, 368, 500, 2170, 'Automată 8', 'AWD', 'Euro 5', 11.8, 275, 29000, '2010–2014', [70, 52, 24, 46], '0,1696 kW/kg — interzis + costuri uriașe.']
    ]
  ],
  [
    'porsche-cayenne-3', 'porsche', 'Cayenne III (E3)', 'Generația III E3 (2018–2026)', 2018, 2026, 'suv',
    [4930, 1983, 1698, 2895, 772], 'Porsche Cayenne', 'Porsche Cayenne',
    'Generația actuală Cayenne — lux, tehnologie și performanțe de sportivă într-un SUV de 2,1 tone, complet peste limita legală.',
    'Interzis începătorilor pe toate versiunile (0,125–0,210+ kW/kg).',
    ['Tehnologie și finisaje de top'],
    ['0 motorizări legale', 'Preț ridicat (60.000–130.000 €)'],
    [
      ['30-v6-340', 'Cayenne 3.0 V6 340', 'DCBE', 'benzina', 2995, 250, 340, 1985, 'Automată 8', 'AWD', 'Euro 6', 10.6, 240, 64000, '2018–2023', [80, 74, 32, 18], '0,1259 kW/kg — interzis (suspendare 90 zile).'],
      ['e-hybrid-462', 'Cayenne E-Hybrid 462', 'DCBE+E', 'phev', 2995, 250, 462, 2295, 'Automată 8', 'AWD', 'Euro 6', 3.4, 78, 72000, '2019–2023', [78, 68, 86, 15], 'Chiar și pe P.2 termic (250 kW / 340 CP) are 0,1089 kW/kg — interzis!', 340]
    ]
  ],
  [
    'porsche-panamera-2', 'porsche', 'Panamera II (971)', 'Generația II 971 (2016–2023)', 2016, 2023, 'sedan',
    [5049, 1937, 1423, 2950, 495], 'Porsche Panamera', 'Porsche Panamera',
    'Limuzină sportivă de 5 metri, ultra-rapidă și complet peste pragul legal de 0,075 kW/kg.',
    'Interzisă începătorilor pe toate motorizările.',
    ['Confort și performanță de excepție'],
    ['0 motorizări legale', 'Lungime 5,05 m și costuri premium'],
    [
      ['30-330', 'Panamera 3.0 V6 330', 'CSZA', 'benzina', 2995, 243, 330, 1815, 'PDK 8', 'RWD', 'Euro 6', 8.9, 202, 56000, '2016–2020', [74, 72, 46, 20], '0,1339 kW/kg — interzis (suspendare 90 zile).'],
      ['4-ehybrid-462', 'Panamera 4 E-Hybrid 462', 'CSZB+E', 'phev', 2894, 243, 462, 2170, 'PDK 8', 'AWD', 'Euro 6', 2.9, 66, 62000, '2017–2020', [78, 66, 88, 18], 'Chiar și pe P.2 termic (243 kW) are 0,1120 kW/kg — interzis!', 340]
    ]
  ],
  [
    'porsche-taycan', 'porsche', 'Taycan', 'Generația I J1 (2019–2026)', 2019, 2026, 'sedan',
    [4963, 1966, 1381, 2900, 407], 'Porsche Taycan', 'Porsche Taycan',
    'Sportivă 100% electrică. Atenție: spre deosebire de EV-urile urbane, chiar și puterea continuă pe 30 min (P.2: ~142–190 kW) depășește sau atinge pragul!',
    'Inclusiv Taycan de bază trece în zona de suspendare sau amendă pe puterea P.2; verifică obligatoriu CIV-ul.',
    ['Performanțe electrice uluitoare'],
    ['Putere P.2 peste limită pe variantele 4S/Turbo', 'Depreciere abruptă și reparații scumpe'],
    [
      ['taycan-rwd-408', 'Taycan RWD (408 CP vârf)', 'EV RWD', 'electric', 0, 142, 408, 2050, 'Automată 2', 'RWD', 'Electric', 21.5, 0, 62000, '2021–2024', [74, 62, 68, 18], 'În talon (P.2) are ~142 kW continuu (193 CP) la 2.050 kg = 0,0693 kW/kg (legal pe unele omologări, verifică exact CIV! Vârf 300 kW / 408 CP).', 300],
      ['taycan-4s-530', 'Taycan 4S (530 CP vârf)', 'EV AWD', 'electric', 0, 190, 530, 2140, 'Automată 2', 'AWD', 'Electric', 23.0, 0, 72000, '2020–2024', [78, 60, 62, 15], 'P.2 continuu ~190 kW (258 CP) la 2.140 kg = 0,0888 kW/kg — interzis (suspendare 90 zile)!', 390]
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // TESLA (4 modele — cu explicație exactă P.2 continuu 30 min vs Peak!)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'tesla-model-3', 'tesla', 'Model 3', 'Generația I & Highland (2019–2026)', 2019, 2026, 'sedan',
    [4720, 1850, 1441, 2875, 594], 'Tesla Model 3', 'Tesla Model 3',
    'Cel mai popular sedan electric din România. Atenție majoră la rubrica P.2: Model 3 RWD are ~88–100 kW continuu pe 30 min în CIV (legal!), dar Long Range și Performance depășesc 0,082 kW/kg!',
    'Model 3 RWD (P.2: ~88 kW continuu / 283 CP vârf) poate fi legal pe talon, însă Long Range și Performance sunt INTERZISE. Verifică fiabilitatea suspensiei (scor slab TÜV).',
    ['Cost mic pe km la încărcare acasă', 'Model 3 RWD intră sub 0,075 kW/kg pe P.2 continuu'],
    ['Fiabilitate modestă în rapoartele TÜV (brațe suspensie, frâne, asamblare)', 'Long Range / Performance depășesc 0,082 kW/kg'],
    [
      ['rwd-283', 'RWD Standard (283 CP vârf)', '3D6/3D7', 'electric', 0, 88, 283, 1765, 'Automată 1', 'RWD', 'Electric', 14.4, 0, 25900, '2019–2026', [92, 62, 94, 52], 'Omologare EU CoC: P.2 continuu 30 min este 88 kW (120 CP) la 1.765 kg = 0,0499 kW/kg, deși puterea de vârf este 208 kW (283 CP). Verifică rubrica P.2 în CIV!', 208],
      ['long-range-498', 'Long Range AWD (498 CP vârf)', '3D3+3D5', 'electric', 0, 153, 498, 1844, 'Automată 1', 'AWD', 'Electric', 15.8, 0, 29500, '2019–2026', [90, 60, 90, 44], 'P.2 continuu ~153 kW (208 CP) la 1.844 kg = 0,0830 kW/kg — interzis (suspendare 90 zile)!', 366],
      ['performance-513', 'Performance AWD (513 CP vârf)', '3D1+3D3', 'electric', 0, 190, 513, 1855, 'Automată 1', 'AWD', 'Electric', 17.2, 0, 34500, '2019–2026', [84, 58, 84, 38], 'P.2 continuu ~190 kW (258 CP) = 0,1024 kW/kg — interzis (suspendare 90 zile)!', 377]
    ]
  ],
  [
    'tesla-model-y', 'tesla', 'Model Y', 'Generația I & Juniper (2021–2026)', 2021, 2026, 'suv',
    [4751, 1921, 1624, 2890, 854], 'Tesla Model Y', 'Tesla Model Y',
    'Cel mai vândut SUV electric din Europa. Model Y RWD are P.2 continuu ~88–100 kW la ~1.910 kg (legal!), pe când Long Range și Performance depășesc limita.',
    'Verifică exact rubrica P.2 pe CIV: versiunea RWD e legală (~0,046–0,052 kW/kg), Long Range / Performance sunt interzise.',
    ['Portbagaj uriaș (854 L) și rețea Supercharger excelentă', 'Versiunea RWD intră legal pe P.2 continuu'],
    ['Suspensie rigidă și scor slab în inspecțiile TÜV', 'Long Range AWD și Performance sunt peste limită'],
    [
      ['rwd-299', 'RWD Standard (299 CP vârf)', '4D5', 'electric', 0, 88, 299, 1909, 'Automată 1', 'RWD', 'Electric', 15.7, 0, 32500, '2022–2026', [94, 62, 90, 40], 'P.2 continuu 30 min: 88 kW (120 CP) la 1.909 kg = 0,0461 kW/kg (vârf 220 kW / 299 CP). Verifică exact CIV!', 220],
      ['long-range-514', 'Long Range AWD (514 CP vârf)', '3D3+3D5', 'electric', 0, 153, 514, 1979, 'Automată 1', 'AWD', 'Electric', 16.9, 0, 37500, '2021–2026', [90, 60, 86, 34], 'P.2 continuu ~153 kW (208 CP) = 0,0773 kW/kg — zonă de amendă fără suspendare! Verifică exact CIV.', 378],
      ['performance-534', 'Performance AWD (534 CP vârf)', '3D1+3D3', 'electric', 0, 190, 534, 1995, 'Automată 1', 'AWD', 'Electric', 18.0, 0, 43000, '2022–2026', [82, 58, 80, 28], 'P.2 continuu ~190 kW (258 CP) = 0,0952 kW/kg — interzis (suspendare 90 zile)!', 393]
    ]
  ],
  [
    'tesla-model-s', 'tesla', 'Model S', 'Generația I & Palladium (2014–2026)', 2014, 2026, 'sedan',
    [4970, 1964, 1445, 2960, 793], 'Tesla Model S', 'Tesla Model S',
    'Limuzină electrică rapidă. Modelele vechi SH (2014–2018) au fiabilitate slabă pe mânere, suspensie pneumatică și motoare/baterii, iar versiunile Dual Motor / Plaid sunt mult peste limită.',
    'Interzisă pe versiunile Dual Motor/Performance/Plaid + costuri mari de reparație la exemplarele SH ieftine.',
    ['Autonomie bună și spațiu uriaș'],
    ['Fiabilitate scăzută la exemplarele 2014–2018 (~48/100)', 'Peste limita legală pe majoritatea versiunilor'],
    [
      ['100d-525', '100D / Long Range (525 CP vârf)', 'AWD EV', 'electric', 0, 193, 525, 2241, 'Automată 1', 'AWD', 'Electric', 18.5, 0, 34000, '2017–2021', [70, 50, 78, 38], 'P.2 continuu ~193 kW (262 CP) = 0,0861 kW/kg — interzis (suspendare 90 zile).', 386],
      ['plaid-1020', 'Plaid Tri-Motor (1.020 CP vârf)', 'Tri EV', 'electric', 0, 285, 1020, 2162, 'Automată 1', 'AWD', 'Electric', 20.8, 0, 92000, '2022–2026', [74, 58, 70, 12], 'P.2 continuu ~285 kW (388 CP) = 0,1318 kW/kg — interzis!', 750]
    ]
  ],
  [
    'tesla-model-x', 'tesla', 'Model X', 'Generația I (2016–2026)', 2016, 2026, 'suv',
    [5037, 1999, 1684, 2965, 935], 'Tesla Model X', 'Tesla Model X',
    'SUV electric masiv cu uși Falcon Wing. Celebru pentru fiabilitate slabă la ușile spate, planetare și suspensie pneumatică.',
    'Mult prea mare (2 m lățime), fiabilitate slabă (~44/100) și peste pragul legal.',
    ['Uși Falcon Wing spectaculoase și 6–7 locuri'],
    ['Fiabilitate slabă (uși, planetare, suspensie pneumatică)', '0,078–0,115 kW/kg (amendă/suspendare)'],
    [
      ['100d-525', '100D / Long Range AWD', 'AWD EV', 'electric', 0, 193, 525, 2459, 'Automată 1', 'AWD', 'Electric', 21.0, 0, 44000, '2017–2021', [66, 44, 68, 28], 'P.2 continuu ~193 kW = 0,0785 kW/kg (zonă de amendă) + costuri mari de service.', 386],
      ['plaid-1020', 'Plaid Tri-Motor (1.020 CP vârf)', 'Tri EV', 'electric', 0, 285, 1020, 2455, 'Automată 1', 'AWD', 'Electric', 22.8, 0, 98000, '2022–2026', [64, 52, 62, 10], 'P.2 continuu ~285 kW = 0,1161 kW/kg — interzis (suspendare 90 zile).', 750]
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // BMW M, LUX & SUV MARI (11 modele — majoritatea 0 legale!)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'bmw-m2-f87', 'bmw', 'M2 (F87)', 'Generația I F87 (2016–2021)', 2016, 2021, 'coupe',
    [4461, 1854, 1410, 2693, 390], 'BMW M2', 'BMW M2',
    'Unul dintre cele mai iubite BMW-uri M moderne: compact, tracțiune spate, 370–410 CP. Complet interzis șoferilor începători.',
    '0 motorizări legale (~0,180–0,195 kW/kg — suspendare 90 zile).',
    ['Dinamică pură BMW M și valoare bună la revânzare'],
    ['0 motorizări legale', 'Tracțiune spate brutală pentru un începător'],
    [
      ['m2-370', 'M2 3.0 370 CP', 'N55B30', 'benzina', 2979, 272, 370, 1495, 'Manuală 6', 'RWD', 'Euro 6', 8.5, 199, 39000, '2016–2018', [82, 74, 50, 32], '0,1819 kW/kg — interzis (suspendare 90 zile).'],
      ['m2-comp-410', 'M2 Competition 410 CP', 'S55B30', 'benzina', 2979, 302, 411, 1550, 'DKG 7', 'RWD', 'Euro 6', 9.8, 224, 51000, '2018–2021', [86, 76, 38, 22], '0,1948 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-m3-f80', 'bmw', 'M3 (F80)', 'Generația V F80 (2014–2018)', 2014, 2018, 'sedan',
    [4671, 1877, 1424, 2812, 480], 'BMW M3', 'BMW M3',
    'Berlină super-sport cu 6 cilindri biturbo (431–450 CP) și tracțiune spate. Complet interzisă în primii 2 ani.',
    'Interzisă 100% începătorilor (0,208 kW/kg — aproape triplu față de limită).',
    ['Performanțe de supercar într-o berlină practică'],
    ['0 motorizări legale', 'Costuri mari de anvelope, frâne și asigurare'],
    [
      ['m3-431', 'M3 3.0 BiTurbo 431', 'S55B30', 'benzina', 2979, 317, 431, 1520, 'DKG 7', 'RWD', 'Euro 6', 8.8, 204, 46000, '2014–2018', [86, 72, 46, 26], '0,2086 kW/kg — interzis (suspendare 90 zile).'],
      ['m3-comp-450', 'M3 Competition 450', 'S55B30', 'benzina', 2979, 331, 450, 1560, 'DKG 7', 'RWD', 'Euro 6', 8.8, 204, 54000, '2016–2018', [84, 72, 46, 21], '0,2122 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-m3-g80', 'bmw', 'M3 (G80)', 'Generația VI G80 (2021–2026)', 2021, 2026, 'sedan',
    [4794, 1903, 1433, 2857, 480], 'BMW M3', 'BMW M3',
    'Cea mai rapidă Seria 3 M de serie (480–530 CP), cu motorul S58 extrem de robust dar cu raport de ~0,220 kW/kg.',
    'Complet interzisă șoferilor începători (suspendare 90 zile).',
    ['Motor S58 extrem de rezistent și rapid'],
    ['0 motorizări legale', 'Preț peste 75.000 €'],
    [
      ['m3-480', 'M3 480 CP Manual', 'S58B30', 'benzina', 2993, 353, 480, 1705, 'Manuală 6', 'RWD', 'Euro 6', 10.1, 229, 76000, '2021–2026', [84, 80, 34, 14], '0,2070 kW/kg — interzis (suspendare 90 zile).'],
      ['m3-comp-xdrive-510', 'M3 Competition xDrive 510', 'S58B30', 'benzina', 2993, 375, 510, 1780, 'Automată 8', 'AWD', 'Euro 6', 10.1, 229, 86000, '2021–2026', [88, 80, 34, 12], '0,2107 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-m4-f82', 'bmw', 'M4 (F82 / G82)', 'Generația I & II (2014–2026)', 2014, 2026, 'coupe',
    [4794, 1887, 1393, 2857, 440], 'BMW M4', 'BMW M4',
    'Coupé-ul sportiv de vis al multor tineri din România, dar complet interzis șoferilor cu sub 2 ani de permis.',
    'Interzis 100% începătorilor (peste 0,205 kW/kg).',
    ['Design agresiv și performanțe remarcabile'],
    ['0 motorizări legale (suspendare 90 zile)'],
    [
      ['f82-431', 'M4 F82 431 CP', 'S55B30', 'benzina', 2979, 317, 431, 1497, 'DKG 7', 'RWD', 'Euro 6', 8.8, 204, 44000, '2014–2020', [88, 72, 46, 28], '0,2118 kW/kg — interzis (suspendare 90 zile).'],
      ['g82-510', 'M4 Competition G82 510', 'S58B30', 'benzina', 2993, 375, 510, 1725, 'Automată 8', 'AWD', 'Euro 6', 10.1, 229, 84000, '2021–2026', [86, 80, 34, 12], '0,2174 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-m5-f90', 'bmw', 'M5 (F90)', 'Generația VI F90 (2018–2023)', 2018, 2023, 'sedan',
    [4965, 1903, 1473, 2982, 530], 'BMW M5', 'BMW M5',
    'Super-berlină V8 biturbo de 600–625 CP cu tracțiune integrală M xDrive.',
    'Interzisă 100% începătorilor (0,238 kW/kg — peste triplu față de limită).',
    ['Accelerație 0–100 km/h în 3,3 secunde'],
    ['0 motorizări legale', 'V8 4.4 l cu impozit și întreținere enorme'],
    [
      ['m5-600', 'M5 4.4 V8 600 CP', 'S63B44', 'benzina', 4395, 441, 600, 1855, 'Automată 8', 'AWD', 'Euro 6', 10.8, 246, 69000, '2018–2020', [80, 62, 28, 16], '0,2377 kW/kg — interzis (suspendare 90 zile).'],
      ['m5-comp-625', 'M5 Competition 625 CP', 'S63B44', 'benzina', 4395, 460, 625, 1865, 'Automată 8', 'AWD', 'Euro 6', 11.1, 253, 82000, '2018–2023', [84, 64, 26, 13], '0,2466 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-x5-f15', 'bmw', 'X5 (F15)', 'Generația III F15 (2013–2018)', 2013, 2018, 'suv',
    [4886, 1938, 1762, 2933, 650], 'BMW X5 (F15)', 'BMW X5',
    'Unul dintre cele mai căutate SUV-uri premium SH în România. Atenție: xDrive25d (218 CP) e chiar la limita legală datorită greutății de 2,1 tone, dar xDrive30d/40d depășesc pragul!',
    'Surpriză legală: X5 25d (2.0 diesel 218 CP la 2.115 kg) are 0,0757 kW/kg (zonă de amendă!), iar 30d/40d sunt în zona de suspendare 90 zile.',
    ['Confort premium și cutie ZF 8 trepte excelentă'],
    ['Nicio motorizare sub 0,075 kW/kg (25d e 0,0757 — amendă!)', 'Întreținere și asigurare scumpe'],
    [
      ['xdrive25d-218', 'xDrive25d 218 CP', 'N47D20', 'diesel', 1995, 160, 218, 2115, 'Automată 8', 'AWD', 'Euro 6', 5.8, 154, 23500, '2013–2015', [78, 56, 78, 54], '0,0757 kW/kg — chiar peste prag (amendă fără suspendare)! Verifică CIV exact.'],
      ['xdrive30d-258', 'xDrive30d 258 CP', 'N57D30', 'diesel', 2993, 190, 258, 2145, 'Automată 8', 'AWD', 'Euro 6', 6.2, 164, 27900, '2013–2018', [92, 68, 74, 48], '0,0886 kW/kg — interzis (suspendare 90 zile).'],
      ['xdrive40d-313', 'xDrive40d 313 CP', 'N57D30', 'diesel', 2993, 230, 313, 2185, 'Automată 8', 'AWD', 'Euro 6', 6.4, 169, 31500, '2014–2018', [86, 64, 72, 42], '0,1053 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-x5-g05', 'bmw', 'X5 (G05)', 'Generația IV G05 (2018–2026)', 2018, 2026, 'suv',
    [4922, 2004, 1745, 2975, 650], 'BMW X5 (G05)', 'BMW X5',
    'SUV-ul de lux etalon al BMW, cu motoare B57/B58 fiabile, dar complet peste limita legală pentru începători.',
    '0 motorizări legale (0,091–0,180 kW/kg — suspendare 90 zile).',
    ['Motoare 3.0 B57/B58 fiabile și rafinate'],
    ['0 motorizări legale', 'Lățime 2,00 m și preț peste 45.000 €'],
    [
      ['xdrive30d-265', 'xDrive30d 265 CP', 'B57D30', 'diesel', 2993, 195, 265, 2110, 'Automată 8', 'AWD', 'Euro 6', 6.8, 179, 49500, '2018–2023', [90, 78, 68, 24], '0,0924 kW/kg — interzis (suspendare 90 zile).'],
      ['xdrive40i-340', 'xDrive40i 340 CP', 'B58B30', 'benzina', 2998, 250, 340, 2135, 'Automată 8', 'AWD', 'Euro 6', 9.2, 211, 56000, '2018–2023', [84, 82, 44, 20], '0,1171 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-x6-f16', 'bmw', 'X6 (F16)', 'Generația II F16 (2014–2019)', 2014, 2019, 'suv',
    [4909, 1989, 1702, 2933, 580], 'BMW X6 (F16)', 'BMW X6',
    'SUV-coupé extrem de popular în România, cu motoare de 3.0 diesel de 258–381 CP — toate interzise începătorilor.',
    '0 motorizări legale (suspendare 90 zile pe toate versiunile).',
    ['Imagine puternică și confort la drum lung'],
    ['0 motorizări legale', 'Vizibilitate spate slabă și costuri premium'],
    [
      ['xdrive30d-258', 'xDrive30d 258 CP', 'N57D30', 'diesel', 2993, 190, 258, 2140, 'Automată 8', 'AWD', 'Euro 6', 6.0, 159, 31000, '2014–2019', [90, 68, 76, 42], '0,0888 kW/kg — interzis (suspendare 90 zile).'],
      ['m50d-381', 'M50d Tri-Turbo 381', 'N57S', 'diesel', 2993, 280, 381, 2265, 'Automată 8', 'AWD', 'Euro 6', 6.6, 174, 38500, '2014–2019', [82, 54, 70, 33], '0,1236 kW/kg — interzis + sistem tri-turbo scump de reparat.']
    ]
  ],
  [
    'bmw-z4-e89', 'bmw', 'Z4 (E89)', 'Generația II E89 (2009–2016)', 2009, 2016, 'coupe',
    [4239, 1790, 1291, 2496, 310], 'BMW Z4 (E89)', 'BMW Z4',
    'Roadster superb cu plafon hard-top retractabil. Chiar și versiunea de bază sDrive18i (156 CP) trece ușor de 0,075 kW/kg!',
    '0 motorizări legale: sDrive18i e în zona de amendă (0,0782), restul sunt suspendare 90 zile.',
    ['Design roadster de colecție cu plafon metalic'],
    ['0 motorizări legale', 'Doar 2 locuri și portbagaj mic cu plafonul coborât'],
    [
      ['sdrive18i-156', 'sDrive18i 156 CP', 'N20B20', 'benzina', 1997, 115, 156, 1470, 'Manuală 6', 'RWD', 'Euro 5', 6.8, 159, 16500, '2013–2016', [68, 56, 70, 68], '0,0782 kW/kg — zonă de amendă fără suspendare! Atenție la lanțul N20.'],
      ['sdrive20i-184', 'sDrive20i 184 CP', 'N20B20', 'benzina', 1997, 135, 184, 1470, 'Automată 8', 'RWD', 'Euro 5', 6.8, 159, 18900, '2011–2016', [74, 56, 70, 64], '0,0918 kW/kg — interzis (suspendare 90 zile).'],
      ['sdrive35i-306', 'sDrive35i 306 CP', 'N54B30', 'benzina', 2979, 225, 306, 1580, 'DKG 7', 'RWD', 'Euro 5', 9.0, 210, 24500, '2009–2016', [70, 52, 46, 53], '0,1424 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-seria-7-g11', 'bmw', 'Seria 7 (G11)', 'Generația VI G11 (2015–2022)', 2015, 2022, 'sedan',
    [5098, 1902, 1467, 3070, 515], 'BMW 7 Series (G11)', 'BMW 7 Series',
    'Limuzină de lux cu structură Carbon Core — ușoară pentru clasa ei (~1.830 kg), deci toate motoarele depășesc 0,082 kW/kg.',
    'Interzisă 100% începătorilor + 5,10 m lungime.',
    ['Confort de top și motoare B57/B58 solide'],
    ['0 motorizări legale', 'Lungime peste 5 metri și costuri de limuzină'],
    [
      ['730d-265', '730d xDrive 265 CP', 'B57D30', 'diesel', 2993, 195, 265, 1870, 'Automată 8', 'AWD', 'Euro 6', 5.2, 137, 34500, '2015–2020', [84, 72, 84, 38], '0,1043 kW/kg — interzis (suspendare 90 zile).'],
      ['740d-320', '740d xDrive 320 CP', 'B57D30', 'diesel', 2993, 235, 320, 1915, 'Automată 8', 'AWD', 'Euro 6', 5.6, 148, 39500, '2016–2020', [80, 70, 80, 32], '0,1227 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-i4', 'bmw', 'i4 (G26)', 'Generația I G26 (2021–2026)', 2021, 2026, 'sedan',
    [4783, 1852, 1448, 2856, 470], 'BMW i4', 'BMW i4',
    'Gran Coupé 100% electric. eDrive35/eDrive40 au putere continuă P.2 de ~105 kW la ~2.100 kg (legal!), pe când M50 (544 CP vârf) depășește pragul!',
    'Verifică exact rubrica P.2 pe CIV: eDrive40 are ~105 kW continuu (0,0494 kW/kg), M50 are ~190 kW continuu (0,0858 — interzis)!',
    ['Calitate BMW și conducere silențioasă', 'eDrive40 intră sub limită pe P.2 continuu'],
    ['Preț ridicat (42.000–65.000 €)', 'M50 depășește pragul de suspendare'],
    [
      ['edrive40-340', 'i4 eDrive40 (340 CP vârf)', 'HA0001N0', 'electric', 0, 105, 340, 2125, 'Automată 1', 'RWD', 'Electric', 16.8, 0, 44500, '2021–2026', [78, 82, 86, 27], 'P.2 continuu 30 min: 105 kW (143 CP) la 2.125 kg = 0,0494 kW/kg (vârf 250 kW / 340 CP). Verifică exact CIV!', 250],
      ['m50-544', 'i4 M50 AWD (544 CP vârf)', 'Dual EV', 'electric', 0, 190, 544, 2215, 'Automată 1', 'AWD', 'Electric', 19.2, 0, 58000, '2021–2026', [76, 80, 76, 19], 'P.2 continuu ~190 kW (258 CP) = 0,0858 kW/kg — interzis (suspendare 90 zile)!', 400]
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // AUDI S / RS & LUXURY SUV (10 modele — 0 legale!)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'audi-s3-8v', 'audi', 'S3 (8V)', 'Generația III 8V (2013–2020)', 2013, 2020, 'hatchback',
    [4313, 1785, 1404, 2631, 340], 'Audi S3', 'Audi A3',
    'Hot-hatch Quattro de 300–310 CP foarte căutat de tineri, dar complet interzis începătorilor (0,150+ kW/kg).',
    '0 motorizări legale — dublu față de pragul de 0,075 kW/kg!',
    ['Tracțiune Quattro și motor 2.0 TFSI EA888 Gen3 rezistent'],
    ['0 motorizări legale (suspendare 90 zile)'],
    [
      ['20-tfsi-300', '2.0 TFSI 300 Quattro', 'CJXC', 'benzina', 1984, 221, 300, 1445, 'S tronic 6', 'AWD', 'Euro 6', 7.0, 162, 23500, '2013–2016', [84, 72, 66, 54], '0,1529 kW/kg — interzis (suspendare 90 zile).'],
      ['20-tfsi-310', '2.0 TFSI 310 Quattro', 'DJHA', 'benzina', 1984, 228, 310, 1465, 'S tronic 7', 'AWD', 'Euro 6', 6.9, 158, 28500, '2016–2020', [86, 74, 67, 46], '0,1556 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'audi-rs3-8y', 'audi', 'RS 3 (8V / 8Y)', 'Generația II & III (2015–2026)', 2015, 2026, 'hatchback',
    [4389, 1851, 1436, 2631, 282], 'Audi RS 3', 'Audi A3',
    'Legendarul motor în 5 cilindri de 400 CP într-o caroserie compactă — unul dintre cele mai rapide hatchback-uri din lume.',
    '0 motorizări legale (0,188 kW/kg — suspendare 90 zile).',
    ['Sunet unic 2.5 TFSI 5 cilindri și fiabilitate bună'],
    ['0 motorizări legale', 'Preț ridicat (38.000–72.000 €)'],
    [
      ['25-tfsi-400-8v', '2.5 TFSI 400 (8V)', 'DAZA', 'benzina', 2480, 294, 400, 1510, 'S tronic 7', 'AWD', 'Euro 6', 8.4, 192, 42000, '2017–2020', [84, 78, 50, 29], '0,1947 kW/kg — interzis (suspendare 90 zile).'],
      ['25-tfsi-400-8y', '2.5 TFSI 400 (8Y)', 'DNWC', 'benzina', 2480, 294, 400, 1570, 'S tronic 7', 'AWD', 'Euro 6', 9.0, 205, 64000, '2021–2026', [86, 80, 44, 18], '0,1873 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'audi-rs6-c8', 'audi', 'RS 6 Avant (C8)', 'Generația IV C8 (2019–2026)', 2019, 2026, 'break',
    [4995, 1951, 1460, 2929, 565], 'Audi RS 6', 'Audi RS 6',
    'Cel mai faimos break de performanță din lume: V8 4.0 biturbo de 600–630 CP.',
    '0 motorizări legale (0,212 kW/kg — aproape triplu față de limită).',
    ['Practicabilitate de break cu performanțe de supercar'],
    ['0 motorizări legale', 'Preț peste 100.000 €'],
    [
      ['40-v8-600', '4.0 TFSI V8 600', 'DJP', 'benzina', 3996, 441, 600, 2075, 'Automată 8', 'AWD', 'Euro 6', 12.1, 276, 108000, '2019–2024', [88, 70, 22, 9], '0,2125 kW/kg — interzis (suspendare 90 zile).'],
      ['40-v8-630', '4.0 TFSI Performance 630', 'DYG', 'benzina', 3996, 463, 630, 2090, 'Automată 8', 'AWD', 'Euro 6', 12.4, 282, 138000, '2023–2026', [84, 72, 20, 6], '0,2215 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'audi-a7-c8', 'audi', 'A7 Sportback (C7 / C8)', 'Generația I & II (2010–2026)', 2010, 2026, 'coupe',
    [4969, 1908, 1422, 2926, 535], 'Audi A7', 'Audi A7',
    'Fastback-ul de lux adorat în România. Atenție: chiar și versiunea de bază 40 TDI (204 CP la 1.775 kg) depășește pragul (0,0845 kW/kg → suspendare 90 zile)!',
    '0 motorizări legale: inclusiv 2.0 TDI 204 CP intră în zona de suspendare 90 zile.',
    ['Design spectaculos și hayon practic'],
    ['0 motorizări legale', 'Lungime aproape 5 m și întreținere scumpă'],
    [
      ['30-tdi-218', '3.0 TDI 218 (C7)', 'CRTE', 'diesel', 2967, 160, 218, 1850, 'S tronic 7', 'AWD', 'Euro 6', 5.2, 138, 22500, '2014–2018', [86, 66, 84, 56], '0,0865 kW/kg — interzis (suspendare 90 zile).'],
      ['40-tdi-204', '40 TDI 204 (C8)', 'DFBA', 'diesel', 1968, 150, 204, 1775, 'S tronic 7', 'FWD', 'Euro 6', 5.4, 142, 41000, '2019–2025', [84, 74, 82, 30], '0,0845 kW/kg — interzis (suspendare 90 zile).'],
      ['50-tdi-286', '50 TDI Quattro 286 (C8)', 'DDVB', 'diesel', 2967, 210, 286, 1955, 'Automată 8', 'AWD', 'Euro 6', 6.8, 178, 49500, '2018–2025', [88, 72, 68, 24], '0,1074 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'audi-tt-8s', 'audi', 'TT (8J / 8S)', 'Generația II & III (2006–2023)', 2006, 2023, 'coupe',
    [4191, 1832, 1353, 2505, 305], 'Audi TT', 'Audi TT',
    'Coupé compact și ușor (~1.300 kg) — tocmai greutatea redusă face ca TOATE motoarele (de la 1.8 TFSI 160 CP până la TT RS 400 CP) să depășească 0,082 kW/kg!',
    '0 motorizări legale: fiind foarte ușor (~1.300 kg), chiar și cel mai mic motor are peste 0,090 kW/kg.',
    ['Design iconic și interior Virtual Cockpit excelent pe 8S'],
    ['0 motorizări legale (suspendare 90 zile)', 'Locuri spate doar simbolice'],
    [
      ['18-tfsi-180', '1.8 TFSI 180 (8S)', 'CJSA', 'benzina', 1798, 132, 180, 1285, 'Manuală 6', 'FWD', 'Euro 6', 6.0, 138, 21500, '2015–2018', [76, 72, 78, 58], '0,1027 kW/kg — interzis (suspendare 90 zile).'],
      ['20-tdi-184', '2.0 TDI 184 (8S)', 'CUNA', 'diesel', 1968, 135, 184, 1340, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 120, 19900, '2014–2018', [78, 74, 90, 62], '0,1007 kW/kg — interzis (suspendare 90 zile).'],
      ['20-tfsi-230', '2.0 TFSI 230 Quattro (8S)', 'CHHC', 'benzina', 1984, 169, 230, 1410, 'S tronic 6', 'AWD', 'Euro 6', 6.8, 156, 26500, '2014–2018', [82, 74, 70, 50], '0,1199 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'audi-q7-4m', 'audi', 'Q7 (4M)', 'Generația II 4M (2015–2026)', 2015, 2026, 'suv',
    [5063, 1970, 1741, 2994, 770], 'Audi Q7', 'Audi Q7',
    'SUV mare de 7 locuri ultra-confortabil. Varianta 45 TDI (231 CP la 2.165 kg) intră în zona de amendă (0,0785), iar 50 TDI/SQ7 sunt interzise cu suspendare.',
    '0 motorizări legale + dimensiuni de peste 5 metri.',
    ['Confort și spațiu uriaș (7 locuri)'],
    ['0 motorizări legale', 'Lungime 5,06 m și impozit 3.0 l'],
    [
      ['45-tdi-231', '45 TDI Quattro 231', 'DHXC', 'diesel', 2967, 170, 231, 2165, 'Automată 8', 'AWD', 'Euro 6', 7.1, 186, 44000, '2018–2024', [82, 70, 65, 28], '0,0785 kW/kg — zonă de amendă fără suspendare!'],
      ['50-tdi-286', '50 TDI Quattro 286', 'DHXA', 'diesel', 2967, 210, 286, 2185, 'Automată 8', 'AWD', 'Euro 6', 7.4, 194, 52000, '2018–2025', [88, 70, 62, 22], '0,0961 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'audi-q8', 'audi', 'Q8', 'Generația I 4M8 (2018–2026)', 2018, 2026, 'suv',
    [4986, 1995, 1705, 2995, 605], 'Audi Q8', 'Audi Q8',
    'SUV-coupé flagship Audi, foarte prezent pe străzile din București/Cluj, complet peste limita legală.',
    '0 motorizări legale (0,078–0,200 kW/kg).',
    ['Design impunător și cabină hi-tech'],
    ['0 motorizări legale', 'Preț peste 52.000 €'],
    [
      ['50-tdi-286', '50 TDI Quattro 286', 'DHXA', 'diesel', 2967, 210, 286, 2220, 'Automată 8', 'AWD', 'Euro 6', 7.6, 199, 58000, '2018–2025', [88, 70, 60, 19], '0,0946 kW/kg — interzis (suspendare 90 zile).'],
      ['rs-q8-600', 'RS Q8 4.0 V8 600', 'DHUB', 'benzina', 3996, 441, 600, 2390, 'Automată 8', 'AWD', 'Euro 6', 13.4, 305, 118000, '2020–2026', [80, 68, 18, 8], '0,1845 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'audi-r8-4s', 'audi', 'R8 (4S)', 'Generația II 4S (2015–2024)', 2015, 2024, 'coupe',
    [4426, 1940, 1240, 2650, 112], 'Audi R8', 'Audi R8',
    'Supercar cu motor V10 5.2 aspirat natural de 540–620 CP — o bijuterie mecanică complet interzisă începătorilor.',
    '0 motorizări legale (0,248–0,285 kW/kg).',
    ['Motor V10 aspirat legendar și fiabil pentru un supercar'],
    ['0 motorizări legale', 'Preț 110.000–185.000 €'],
    [
      ['v10-540', '5.2 FSI V10 540', 'CSPA', 'benzina', 5204, 397, 540, 1595, 'S tronic 7', 'AWD', 'Euro 6', 11.8, 272, 115000, '2015–2018', [74, 78, 22, 8], '0,2489 kW/kg — interzis (suspendare 90 zile).'],
      ['v10-perf-620', '5.2 FSI V10 Performance 620', 'DKAA', 'benzina', 5204, 456, 620, 1595, 'S tronic 7', 'AWD', 'Euro 6', 13.1, 297, 165000, '2019–2024', [76, 80, 18, 5], '0,2859 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // MERCEDES-AMG & LUXURY (9 modele — 0 legale!)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'mercedes-amg-a45', 'mercedes-benz', 'AMG A 35 / A 45 (W177)', 'Generația IV W177 (2019–2026)', 2019, 2026, 'hatchback',
    [4445, 1850, 1412, 2729, 370], 'Mercedes-Benz A-Class (W177)', 'Mercedes-Benz A-Class',
    'Cele mai puternice hot-hatch-uri de serie din lume: 306 CP pe A 35 și 421 CP dintr-un 2.0 litri pe A 45 S!',
    '0 motorizări legale (0,144–0,190 kW/kg — suspendare 90 zile).',
    ['Performanțe uluitoare dintr-un motor de 2.0 l'],
    ['0 motorizări legale', 'Suspensie foarte rigidă și întreținere AMG'],
    [
      ['a35-306', 'AMG A 35 4MATIC 306', 'M260', 'benzina', 1991, 225, 306, 1555, 'Automată 7', 'AWD', 'Euro 6', 7.8, 178, 36500, '2019–2025', [82, 70, 56, 35], '0,1447 kW/kg — interzis (suspendare 90 zile).'],
      ['a45s-421', 'AMG A 45 S 4MATIC+ 421', 'M139', 'benzina', 1991, 310, 421, 1635, 'Automată 8', 'AWD', 'Euro 6', 8.9, 202, 54000, '2019–2026', [86, 72, 46, 21], '0,1896 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'mercedes-amg-c63', 'mercedes-benz', 'AMG C 63 (W205)', 'Generația IV W205 (2015–2021)', 2015, 2021, 'sedan',
    [4756, 1839, 1426, 2840, 455], 'Mercedes-AMG C 63', 'Mercedes-Benz C-Class',
    'Legendarul V8 4.0 biturbo de 476–510 CP pe tracțiune spate — sunet inconfundabil și complet interzis începătorilor.',
    '0 motorizări legale (0,204–0,219 kW/kg).',
    ['Motor V8 M177 fabulos'],
    ['0 motorizări legale (suspendare 90 zile)', 'Tracțiune spate cu 700 Nm'],
    [
      ['c63-476', 'AMG C 63 4.0 V8 476', 'M177', 'benzina', 3982, 350, 476, 1715, 'Automată 7', 'RWD', 'Euro 6', 9.9, 227, 49000, '2015–2018', [82, 68, 36, 24], '0,2041 kW/kg — interzis (suspendare 90 zile).'],
      ['c63s-510', 'AMG C 63 S 4.0 V8 510', 'M177', 'benzina', 3982, 375, 510, 1730, 'Automată 9', 'RWD', 'Euro 6', 10.3, 234, 59500, '2015–2021', [86, 68, 34, 19], '0,2168 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'mercedes-cls-c218', 'mercedes-benz', 'CLS (C218)', 'Generația II C218 (2011–2018)', 2011, 2018, 'coupe',
    [4940, 1881, 1416, 2874, 520], 'Mercedes-Benz CLS (C218)', 'Mercedes-Benz CLS',
    'Coupé-ul cu 4 uși foarte căutat SH (~18.500 €). Chiar și CLS 250 CDI (204 CP la 1.785 kg) intră în zona de suspendare (0,0840 kW/kg)!',
    '0 motorizări legale: inclusiv 250 CDI depășește pragul de 0,082 kW/kg (suspendare 90 zile).',
    ['Design spectaculos și rafinament de Clasa E'],
    ['0 motorizări legale', 'Lungime 4,94 m și perne spate sensibile'],
    [
      ['cls250-204', 'CLS 250 CDI 204', 'OM651', 'diesel', 2143, 150, 204, 1785, 'Automată 7', 'RWD', 'Euro 5', 5.3, 139, 17900, '2011–2018', [84, 66, 83, 66], '0,0840 kW/kg — interzis (suspendare 90 zile)!'],
      ['cls350-258', 'CLS 350 BlueTEC 258', 'OM642', 'diesel', 2987, 190, 258, 1895, 'Automată 9', 'AWD', 'Euro 6', 6.1, 159, 22900, '2014–2018', [88, 60, 76, 55], '0,1003 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'mercedes-gle-v167', 'mercedes-benz', 'GLE (V167)', 'Generația IV V167 (2019–2026)', 2019, 2026, 'suv',
    [4924, 1947, 1772, 2995, 630], 'Mercedes-Benz GLE (V167)', 'Mercedes-Benz GLE',
    'SUV de lux Mercedes, foarte popular în România. Chiar și GLE 300d (245 CP la 2.165 kg) trece de 0,082 kW/kg!',
    '0 motorizări legale (0,083–0,120+ kW/kg — suspendare 90 zile).',
    ['Confort regal și cabină modernă MBUX'],
    ['0 motorizări legale', 'Fiabilitate electronică sub media japoneză (~58/100)'],
    [
      ['gle300d-245', 'GLE 300d 4MATIC 245', 'OM654', 'diesel', 1950, 180, 245, 2165, 'Automată 9', 'AWD', 'Euro 6', 6.9, 181, 52000, '2019–2023', [88, 60, 68, 22], '0,0831 kW/kg — interzis (suspendare 90 zile).'],
      ['gle400d-330', 'GLE 400d 4MATIC 330', 'OM656', 'diesel', 2925, 243, 330, 2265, 'Automată 9', 'AWD', 'Euro 6', 7.8, 204, 64000, '2019–2023', [86, 62, 58, 18], '0,1073 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'mercedes-s-w222', 'mercedes-benz', 'Clasa S (W222)', 'Generația VI W222 (2013–2020)', 2013, 2020, 'sedan',
    [5116, 1899, 1496, 3035, 510], 'Mercedes-Benz S-Class (W222)', 'Mercedes-Benz S-Class',
    'Etalonul limuzinelor de lux din ultimul deceniu. Toate versiunile (de la S 350d 258 CP la S 63 AMG) sunt peste limita legală.',
    '0 motorizări legale + lungime de 5,12 m.',
    ['Cel mai confortabil interior din segment'],
    ['0 motorizări legale (suspendare 90 zile)', 'Mentenanță scumpă de clasă S'],
    [
      ['s350d-258', 'S 350d 4MATIC 258', 'OM642', 'diesel', 2987, 190, 258, 1995, 'Automată 7', 'AWD', 'Euro 6', 6.2, 162, 36000, '2013–2017', [88, 62, 74, 36], '0,0952 kW/kg — interzis (suspendare 90 zile).'],
      ['s400d-340', 'S 400d 4MATIC 340', 'OM656', 'diesel', 2925, 250, 340, 2065, 'Automată 9', 'AWD', 'Euro 6', 6.4, 168, 52000, '2017–2020', [84, 68, 72, 22], '0,1211 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'mercedes-g-w463', 'mercedes-benz', 'Clasa G (W463)', 'Generația II W463 (2018–2026)', 2018, 2026, 'suv',
    [4817, 1931, 1969, 2890, 667], 'Mercedes-Benz G-Class', 'Mercedes-Benz G-Class',
    'Legendarul off-roader de lux de ~2,5 tone. Chiar și la 2,5 tone, G 350d (286 CP) are 0,085 kW/kg (suspendare!), iar G 63 AMG are 0,168 kW/kg!',
    '0 motorizări legale — chiar și G 350d depășește 0,082 kW/kg.',
    ['Valoare de revânzare incredibilă și capabilități off-road'],
    ['0 motorizări legale', 'Preț între 110.000 și 240.000 €'],
    [
      ['g350d-286', 'G 350d 286 CP', 'OM656', 'diesel', 2925, 210, 286, 2451, 'Automată 9', 'AWD', 'Euro 6', 9.8, 257, 118000, '2019–2023', [80, 70, 38, 8], '0,0857 kW/kg — interzis (suspendare 90 zile).'],
      ['g63-amg-585', 'AMG G 63 V8 585 CP', 'M177', 'benzina', 3982, 430, 585, 2560, 'Automată 9', 'AWD', 'Euro 6', 14.5, 330, 198000, '2018–2026', [88, 68, 16, 4], '0,1680 kW/kg — interzis (suspendare 90 zile) + consum ~16–20 l!']
    ]
  ],
  [
    'mercedes-amg-gt', 'mercedes-benz', 'AMG GT', 'Generația I C190 (2015–2023)', 2015, 2023, 'coupe',
    [4546, 1939, 1288, 2630, 350], 'Mercedes-AMG GT', 'Mercedes-AMG GT',
    'Supercar pur cu capotă interminabilă și motor V8 4.0 biturbo (462–585 CP).',
    '0 motorizări legale (0,210–0,260 kW/kg).',
    ['Design exotic de top și performanțe brute'],
    ['0 motorizări legale', 'Preț peste 85.000 €'],
    [
      ['gt-476', 'AMG GT 4.0 V8 476', 'M178', 'benzina', 3982, 350, 476, 1615, 'Automată 7', 'RWD', 'Euro 6', 10.4, 238, 88000, '2015–2021', [74, 70, 32, 12], '0,2167 kW/kg — interzis (suspendare 90 zile).'],
      ['gt-r-585', 'AMG GT R 585 CP', 'M178', 'benzina', 3982, 430, 585, 1630, 'Automată 7', 'RWD', 'Euro 6', 11.8, 268, 148000, '2017–2021', [76, 70, 22, 6], '0,2638 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // LAND ROVER / RANGE ROVER, JAGUAR, MASERATI, ALFA (13 modele — fiabilitate REALĂ 36–58!)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'land-rover-freelander-2', 'land-rover', 'Freelander 2', 'Generația II (2006–2014)', 2006, 2014, 'suv',
    [4500, 1910, 1740, 2660, 405], 'Land Rover Freelander 2', 'Land Rover Freelander',
    'Cel mai onest Land Rover SH datorită dieselului 2.2 TD4 (origine PSA/Ford, mult mai fiabil decât Ingenium!), legal datorită greutății (~1.770 kg).',
    '2.2 TD4 150 CP e 100% legal (0,0620 kW/kg) și mult mai fiabil decât Range Rover Evoque / Discovery Sport cu motor Ingenium!',
    ['2.2 TD4 150 CP legal și capabil în off-road', 'Preț SH accesibil (~8.200 €)'],
    ['Impozit de 2.2 l și diferențial spate Haldex de verificat', 'Consum ~7,5–8 l'],
    [
      ['22-td4-150', '2.2 TD4 150 4x4', 'DW12', 'diesel', 2179, 110, 150, 1775, 'Manuală 6', 'AWD', 'Euro 5', 6.6, 174, 8200, '2010–2014', [74, 64, 72, 83], 'Legal (0,0620 kW/kg); singurul Land Rover SH cu fiabilitate decentă.'],
      ['22-sd4-190', '2.2 SD4 190 4x4', 'DW12', 'diesel', 2179, 140, 190, 1805, 'Automată 6', 'AWD', 'Euro 5', 7.0, 185, 9600, '2010–2014', [72, 62, 68, 80], '0,0776 kW/kg — zonă de amendă fără suspendare.']
    ]
  ],
  [
    'land-rover-discovery-sport', 'land-rover', 'Discovery Sport', 'Generația I L550 (2015–2026)', 2015, 2026, 'suv',
    [4597, 1904, 1727, 2741, 689], 'Land Rover Discovery Sport', 'Land Rover Discovery Sport',
    'SUV premium arătos, dar motorul 2.0d Ingenium (2015–2020) are una dintre cele mai slabe reputații de fiabilitate din Europa (lanț distribuție, diluare ulei, turbină, DPF)!',
    'Deși 2.0 TD4 150 CP e legal (0,0620 kW/kg), fiabilitatea slabă a motorului 2.0d Ingenium (38/100) îl face un risc financiar uriaș.',
    ['Design atrăgător și opțiune 5+2 locuri', 'Versiunea 150 CP intră legală sub 0,075 kW/kg'],
    ['Motorul 2.0d Ingenium (2015–2020) suferă des de lanț rupt și motor distrus (~38/100)', 'Electronica capricioasă'],
    [
      ['20-td4-150', '2.0 TD4 Ingenium 150', 'AJ200D', 'diesel', 1999, 110, 150, 1775, 'Manuală 6', 'AWD', 'Euro 6', 5.3, 139, 15800, '2015–2020', [72, 38, 83, 70], 'Legal (0,0620 kW/kg), dar risc extrem de lanț distribuție / turbină pe Ingenium!'],
      ['20-td4-180', '2.0 TD4 Ingenium 180', 'AJ200D', 'diesel', 1999, 132, 180, 1863, 'Automată 9', 'AWD', 'Euro 6', 5.5, 144, 17900, '2015–2020', [78, 38, 81, 66], 'Legal (0,0709 kW/kg), dar aceleași probleme grave Ingenium + cutie ZF 9 trepte smucită.']
    ]
  ],
  [
    'land-rover-evoque-1', 'land-rover', 'Range Rover Evoque I', 'Generația I L538 (2011–2018)', 2011, 2018, 'suv',
    [4370, 1900, 1635, 2660, 575], 'Range Rover Evoque', 'Range Rover Evoque',
    'Unul dintre cele mai dorite SUV-uri de către tinerii din România datorită designului. Versiunea 2.2 TD4 (2011–2015) e acceptabilă, dar 2.0d Ingenium (2015–2018) are fiabilitate foarte slabă!',
    '2.2 eD4 / TD4 150 CP și 2.0 TD4 150 CP sunt legale, dar dacă vrei Evoque caută 2.2 diesel (2012–2015), NU 2.0 Ingenium!',
    ['Design fashion iconic', 'Variantele de 150 CP sunt legale (0,064–0,068 kW/kg)'],
    ['Fiabilitate slabă pe 2.0d Ingenium (2015+) și electrică (~42/100)', 'Vizibilitate spate foarte redusă'],
    [
      ['22-td4-150', '2.2 TD4 150 4x4', 'DW12', 'diesel', 2179, 110, 150, 1670, 'Manuală 6', 'AWD', 'Euro 5', 5.7, 149, 13900, '2011–2015', [86, 58, 80, 74], 'Legal (0,0659 kW/kg) și clar mai fiabil decât 2.0 Ingenium.'],
      ['20-td4-150', '2.0 TD4 Ingenium 150', 'AJ200D', 'diesel', 1999, 110, 150, 1674, 'Automată 9', 'AWD', 'Euro 6', 5.1, 134, 15900, '2015–2018', [84, 40, 85, 70], 'Legal (0,0657 kW/kg), dar risc mare de lanț distribuție și turbină pe Ingenium!'],
      ['20-td4-180', '2.0 TD4 Ingenium 180', 'AJ200D', 'diesel', 1999, 132, 180, 1745, 'Automată 9', 'AWD', 'Euro 6', 5.3, 139, 17500, '2015–2018', [82, 40, 83, 66], '0,0756 kW/kg — zonă de amendă + probleme Ingenium!']
    ]
  ],
  [
    'land-rover-velar', 'land-rover', 'Range Rover Velar', 'Generația I L560 (2017–2026)', 2017, 2026, 'suv',
    [4797, 1930, 1665, 2874, 558], 'Range Rover Velar', 'Range Rover Velar',
    'Design minimalist premiat mondial, dar constant în coada clasamentelor europene de fiabilitate (motoare Ingenium 2.0d + ecrane/electronică).',
    'Chiar dacă D180 intră la limită legal (0,0722 kW/kg), fiabilitatea scăzută (40/100) și costurile de service sunt mari.',
    ['Unul dintre cele mai frumoase SUV-uri moderne'],
    ['Fiabilitate slabă în toate studiile (40/100)', 'D240 / D300 depășesc pragul legal'],
    [
      ['d180-180', '2.0 D180 AWD 180', 'AJ200D', 'diesel', 1999, 132, 180, 1829, 'Automată 8', 'AWD', 'Euro 6', 5.8, 152, 31500, '2017–2020', [80, 40, 78, 42], 'Legal (0,0722 kW/kg), dar fiabilitate slabă pe 2.0d Ingenium și electrică.'],
      ['d300-300', '3.0 V6 D300 AWD 300', 'TDV6', 'diesel', 2993, 221, 300, 1959, 'Automată 8', 'AWD', 'Euro 6', 6.8, 179, 39500, '2017–2020', [78, 44, 68, 32], '0,1128 kW/kg — interzis (suspendare 90 zile) + arbore cotit sensibil pe V6.']
    ]
  ],
  [
    'land-rover-range-rover-sport-2', 'land-rover', 'Range Rover Sport II', 'Generația II L494 (2013–2022)', 2013, 2022, 'suv',
    [4850, 1983, 1780, 2923, 522], 'Range Rover Sport', 'Range Rover Sport',
    'SUV de lux extrem de popular în România, dar cunoscut pentru arborele cotit sensibil la 3.0 SDV6, suspensie pneumatică și electronică scumpă.',
    '0 motorizări legale (0,089–0,165 kW/kg) + fiabilitate scăzută (42/100).',
    ['Lux, prestigiu și capabilitate off-road'],
    ['0 motorizări legale', 'Fiabilitate slabă (3.0 SDV6 arbore cotit, perne aer, electrică)'],
    [
      ['30-tdv6-258', '3.0 TDV6 258 CP', '306DT', 'diesel', 2993, 190, 258, 2115, 'Automată 8', 'AWD', 'Euro 6', 7.0, 185, 31000, '2013–2018', [86, 44, 66, 42], '0,0898 kW/kg — interzis (suspendare 90 zile).'],
      ['30-sdv6-306', '3.0 SDV6 306 CP', '306DT', 'diesel', 2993, 225, 306, 2178, 'Automată 8', 'AWD', 'Euro 6', 7.4, 194, 37500, '2015–2020', [88, 40, 62, 34], '0,1033 kW/kg — interzis + risc de rupere arbore cotit pe 3.0 SDV6!']
    ]
  ],
  [
    'land-rover-range-rover-l405', 'land-rover', 'Range Rover (L405)', 'Generația IV L405 (2012–2021)', 2012, 2021, 'suv',
    [5000, 1983, 1835, 2922, 707], 'Range Rover (L405)', 'Range Rover',
    'Flagship-ul SUV-urilor de lux britanice. Confort divin, dar printre cele mai scumpe mașini de reparat din piața SH (fiabilitate ~40/100).',
    '0 motorizări legale (0,088–0,168 kW/kg) + costuri de întreținere de lux.',
    ['Confort absolut și poziție dominantă'],
    ['0 motorizări legale', 'Fiabilitate slabă (40/100) și facturi enorme la service'],
    [
      ['30-tdv6-258', '3.0 TDV6 Vogue 258', '306DT', 'diesel', 2993, 190, 258, 2160, 'Automată 8', 'AWD', 'Euro 6', 7.5, 196, 36000, '2013–2018', [84, 42, 62, 36], '0,0880 kW/kg — interzis (suspendare 90 zile).'],
      ['44-sdv8-339', '4.4 SDV8 Autobiography 339', '448DT', 'diesel', 4367, 250, 340, 2360, 'Automată 8', 'AWD', 'Euro 6', 8.7, 229, 46000, '2013–2020', [82, 48, 50, 26], '0,1059 kW/kg — interzis (suspendare 90 zile) + impozit 4.4 l.']
    ]
  ],
  [
    'jaguar-xe', 'jaguar', 'XE (X760)', 'Generația I X760 (2015–2024)', 2015, 2024, 'sedan',
    [4672, 1850, 1416, 2835, 455], 'Jaguar XE', 'Jaguar XE',
    'Berlină sportivă britanică foarte ieftină SH (~13.500 €) exact din cauza problemelor notorii ale motorului 2.0d Ingenium!',
    '2.0d 163 CP e chiar la limită legală (0,0748 kW/kg!), dar motorul 2.0d Ingenium (fiabilitate 38/100) are costuri uriașe de reparație.',
    ['Șasiu agil din aluminiu și preț SH mic'],
    ['Motorul 2.0d Ingenium are probleme grave cu lanțul și turbina (~38/100)', '2.0d 180 CP și 2.0T depășesc pragul'],
    [
      ['20d-163', '2.0d E-Performance 163', 'AJ200D', 'diesel', 1999, 120, 163, 1605, 'Automată 8', 'RWD', 'Euro 6', 4.5, 118, 12900, '2015–2019', [68, 38, 91, 76], '0,0748 kW/kg (legal la limită!), dar risc ridicat de lanț distribuție pe Ingenium!'],
      ['20d-180', '2.0d 180 CP', 'AJ200D', 'diesel', 1999, 132, 180, 1625, 'Automată 8', 'RWD', 'Euro 6', 4.7, 124, 14200, '2015–2020', [72, 38, 89, 73], '0,0812 kW/kg (amendă fără suspendare) + probleme Ingenium.']
    ]
  ],
  [
    'jaguar-f-pace', 'jaguar', 'F-Pace', 'Generația I X761 (2016–2026)', 2016, 2026, 'suv',
    [4731, 1936, 1652, 2874, 650], 'Jaguar F-Pace', 'Jaguar F-Pace',
    'SUV sportiv arătos de la Jaguar, afectat din păcate pe versiunile 2016–2020 de același motor 2.0d Ingenium sensibil.',
    '2.0d 180 CP intră legal (0,0723 kW/kg) datorită masei, dar verifică riguros lanțul și istoricul motorului Ingenium!',
    ['Design dinamic și spațiu bun', '2.0d 180 CP este legal pe talon'],
    ['Fiabilitate slabă pe 2.0d Ingenium 2016–2020 (~42/100)', 'Electronică infotainment sensibilă'],
    [
      ['20d-180', '2.0d AWD 180 CP', 'AJ200D', 'diesel', 1999, 132, 180, 1825, 'Automată 8', 'AWD', 'Euro 6', 5.5, 144, 21500, '2016–2020', [78, 42, 81, 58], 'Legal (0,0723 kW/kg), dar atenție mare la distribuția Ingenium.'],
      ['30d-300', '3.0 V6 Diesel 300', '306DT', 'diesel', 2993, 221, 300, 1950, 'Automată 8', 'AWD', 'Euro 6', 6.2, 163, 27500, '2016–2020', [74, 46, 74, 48], '0,1133 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'jaguar-f-type', 'jaguar', 'F-Type', 'Generația I X152 (2013–2024)', 2013, 2024, 'coupe',
    [4470, 1923, 1311, 2622, 310], 'Jaguar F-Type', 'Jaguar F-Type',
    'Unul dintre cele mai frumoase coupé-uri din secolul XXI, cu sunet fabulos V6/V8 și complet interzis începătorilor.',
    '0 motorizări legale (0,145–0,240 kW/kg — suspendare 90 zile).',
    ['Design și sunet de evacuare memorabile'],
    ['0 motorizări legale', 'Fiabilitate sub Porsche (~56/100)'],
    [
      ['p300-300', 'P300 2.0T 300 CP', 'AJ200P', 'benzina', 1997, 221, 300, 1525, 'Automată 8', 'RWD', 'Euro 6', 8.1, 184, 42000, '2017–2024', [70, 58, 54, 29], '0,1449 kW/kg — interzis (suspendare 90 zile).'],
      ['v6-380', '3.0 V6 S 380 CP', 'AJ126', 'benzina', 2995, 280, 381, 1594, 'Automată 8', 'RWD', 'Euro 6', 9.2, 213, 46000, '2013–2019', [74, 56, 44, 26], '0,1757 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'maserati-ghibli', 'maserati', 'Ghibli (M157)', 'Generația III M157 (2013–2023)', 2013, 2023, 'sedan',
    [4971, 1945, 1461, 2998, 500], 'Maserati Ghibli (M157)', 'Maserati Ghibli',
    'Berlină italiană exotică ajunsă surprinzător de ieftină SH (~24.000 €), dar cu costuri de întreținere de Ferrari și fiabilitate slabă (40/100).',
    '0 motorizări legale (peste 0,104 kW/kg) + mentenanță extrem de scumpă!',
    ['Design și emblemă exotică italiană'],
    ['0 motorizări legale', 'Fiabilitate slabă (40/100) și piese extrem de scumpe'],
    [
      ['30-diesel-275', '3.0 V6 Diesel 275', 'VM A630', 'diesel', 2987, 202, 275, 1910, 'Automată 8', 'RWD', 'Euro 6', 6.4, 168, 24500, '2014–2020', [74, 42, 72, 53], '0,1058 kW/kg — interzis (suspendare 90 zile).'],
      ['30-s-q4-430', '3.0 V6 Biturbo S Q4 430', 'F160', 'benzina', 2979, 316, 430, 1945, 'Automată 8', 'AWD', 'Euro 6', 10.9, 250, 35000, '2017–2022', [72, 38, 28, 37], '0,1625 kW/kg — interzis + costuri exotice.']
    ]
  ],
  [
    'maserati-levante', 'maserati', 'Levante', 'Generația I M161 (2016–2024)', 2016, 2024, 'suv',
    [5003, 1968, 1679, 3004, 580], 'Maserati Levante', 'Maserati Levante',
    'SUV italian spectaculos, dar cu depreciere uriașă, fiabilitate slabă (38/100) și toate motoarele peste limita de 0,082 kW/kg.',
    '0 motorizări legale (0,091–0,150 kW/kg) + fiabilitate slabă.',
    ['Sunet și stil italian unic'],
    ['0 motorizări legale', 'Fiabilitate slabă (38/100) și service foarte scump'],
    [
      ['30-diesel-275', '3.0 V6 Diesel 275', 'VM A630', 'diesel', 2987, 202, 275, 2205, 'Automată 8', 'AWD', 'Euro 6', 7.4, 194, 34000, '2016–2020', [72, 40, 62, 38], '0,0916 kW/kg — interzis (suspendare 90 zile).'],
      ['30-s-430', '3.0 V6 Biturbo S 430', 'F160', 'benzina', 2979, 316, 430, 2109, 'Automată 8', 'AWD', 'Euro 6', 11.8, 270, 44000, '2016–2022', [70, 36, 22, 28], '0,1498 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'alfa-romeo-giulia', 'alfa-romeo', 'Giulia (952)', 'Generația I 952 (2016–2026)', 2016, 2026, 'sedan',
    [4643, 1860, 1436, 2820, 480], 'Alfa Romeo Giulia (952)', 'Alfa Romeo Giulia',
    'Cea mai plăcută berlină de condus din clasa medie! Versiunea 2.2 Diesel 150 CP e chiar la limita legală (0,0756 → amendă, 136 CP e legală!), iar 2.0T și Quadrifoglio sunt interzise.',
    'Doar versiunea rară 2.2D 136 CP intră sub 0,075 kW/kg; 150/160 CP intră în zona de amendă, iar 2.0T 200/280 CP și QV 510 CP sunt interzise.',
    ['Direcție și șasiu de referință absolută', '2.2D 136 CP e legal (0,0687 kW/kg)'],
    ['Fiabilitate electronică medie (~56/100), atenție la releu pompă/baterie', 'Versiunile 150–510 CP depășesc pragul'],
    [
      ['22d-136', '2.2 JTDM 136 CP', '55268532', 'diesel', 2143, 100, 136, 1455, 'Automată 8', 'RWD', 'Euro 6', 4.6, 121, 17900, '2016–2019', [64, 58, 90, 66], 'Legal (0,0687 kW/kg) — singura Giulia sub 0,075 kW/kg!'],
      ['22d-150', '2.2 JTDM 150 CP', '55268532', 'diesel', 2143, 110, 150, 1455, 'Automată 8', 'RWD', 'Euro 6', 4.7, 124, 18900, '2016–2019', [76, 58, 89, 64], '0,0756 kW/kg — chiar peste limită (amendă fără suspendare)!'],
      ['20t-280', '2.0 Turbo Veloce 280', '55273835', 'benzina', 1995, 206, 280, 1530, 'Automată 8', 'AWD', 'Euro 6', 7.6, 173, 27900, '2017–2026', [80, 62, 60, 48], '0,1346 kW/kg — interzis (suspendare 90 zile).'],
      ['qv-510', '2.9 V6 Quadrifoglio 510', '690T', 'benzina', 2891, 375, 510, 1620, 'Automată 8', 'RWD', 'Euro 6', 10.1, 229, 62000, '2016–2025', [84, 50, 34, 18], '0,2315 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'alfa-romeo-stelvio', 'alfa-romeo', 'Stelvio', 'Generația I 949 (2017–2026)', 2017, 2026, 'suv',
    [4687, 1903, 1671, 2818, 525], 'Alfa Romeo Stelvio', 'Alfa Romeo Stelvio',
    'SUV italian cu comportament de sportivă. Datorită greutății (~1.660 kg), 2.2D 160 CP intră legal (0,0711 kW/kg!), pe când 210 CP și 2.0T 280 CP sunt interzise.',
    '2.2D 160 CP e legal (0,0711 kW/kg), dar variantele 210 CP / 280 CP / QV sunt interzise.',
    ['Cel mai agil SUV din clasa medie', '2.2D 160 CP intră sub limită'],
    ['Electronică mai sensibilă decât la rivalii japonezi', 'Costuri premium de piese'],
    [
      ['22d-160', '2.2 JTDM 160 RWD', '55283099', 'diesel', 2143, 118, 160, 1660, 'Automată 8', 'RWD', 'Euro 6', 5.4, 142, 22900, '2018–2023', [70, 58, 82, 55], 'Legal (0,0711 kW/kg)!'],
      ['22d-210', '2.2 JTDM Q4 210', '55283099', 'diesel', 2143, 154, 209, 1745, 'Automată 8', 'AWD', 'Euro 6', 6.0, 158, 26500, '2017–2025', [80, 58, 76, 50], '0,0883 kW/kg — interzis (suspendare 90 zile).'],
      ['20t-280', '2.0 Turbo Q4 280', '55273835', 'benzina', 1995, 206, 280, 1735, 'Automată 8', 'AWD', 'Euro 6', 8.5, 195, 31000, '2017–2026', [78, 62, 50, 42], '0,1187 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // HOT HATCHES, SPORTIVE & VISURILE DE LA 18 ANI (22 modele — 0 legale!)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'ford-mustang-6', 'ford', 'Mustang VI (S550)', 'Generația VI S550 (2015–2023)', 2015, 2023, 'coupe',
    [4784, 1916, 1381, 2720, 408], 'Ford Mustang (sixth generation)', 'Ford Mustang',
    'Muscle car american adorat în România: 2.3 EcoBoost (317 CP) și 5.0 V8 GT (450 CP) — complet interzis șoferilor începători!',
    '0 motorizări legale (0,136–0,192 kW/kg — suspendare 90 zile).',
    ['Aspect iconic și preț accesibil pentru un sportiv V8'],
    ['0 motorizări legale', 'Tracțiune spate cu putere mare + impozit enorm pe 5.0 V8'],
    [
      ['23-ecoboost-317', '2.3 EcoBoost 317 CP', 'GTDI', 'benzina', 2261, 233, 317, 1653, 'Automată 10', 'RWD', 'Euro 6', 9.0, 205, 25500, '2015–2020', [86, 66, 46, 51], '0,1410 kW/kg — interzis (suspendare 90 zile).'],
      ['50-v8-450', '5.0 V8 GT 450 CP', 'Coyote', 'benzina', 5038, 331, 450, 1743, 'Manuală 6', 'RWD', 'Euro 6', 12.1, 277, 37500, '2018–2023', [90, 78, 22, 34], '0,1899 kW/kg — interzis + impozit > 8.000 lei/an!']
    ]
  ],
  [
    'ford-focus-st-rs', 'ford', 'Focus ST / RS (Mk3 & Mk4)', 'Versiuni Performance (2012–2025)', 2012, 2025, 'hatchback',
    [4388, 1825, 1458, 2700, 341], 'Ford Focus ST', 'Ford Focus',
    'Hot-hatch-urile de performanță Ford (250–350 CP) — toate mult peste pragul de 0,082 kW/kg.',
    '0 motorizări legale (0,130–0,164 kW/kg — suspendare 90 zile).',
    ['Șasiu sportiv de referință'],
    ['0 motorizări legale'],
    [
      ['st-20-250', 'Focus ST 2.0 EcoBoost 250', 'R9DA', 'benzina', 1999, 184, 250, 1437, 'Manuală 6', 'FWD', 'Euro 6', 7.2, 169, 15500, '2012–2018', [78, 70, 64, 70], '0,1280 kW/kg — interzis (suspendare 90 zile).'],
      ['st-23-280', 'Focus ST 2.3 EcoBoost 280', 'B7DA', 'benzina', 2261, 206, 280, 1508, 'Manuală 6', 'FWD', 'Euro 6', 8.0, 182, 29500, '2019–2025', [80, 74, 56, 44], '0,1366 kW/kg — interzis (suspendare 90 zile).'],
      ['rs-23-350', 'Focus RS 2.3 AWD 350', 'YVDA', 'benzina', 2261, 257, 349, 1599, 'Manuală 6', 'AWD', 'Euro 6', 8.5, 195, 34500, '2016–2018', [82, 62, 50, 38], '0,1607 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'vw-golf-r', 'volkswagen', 'Golf GTI / R (Mk7 & Mk8)', 'Performance (2013–2026)', 2013, 2026, 'hatchback',
    [4290, 1789, 1458, 2628, 341], 'Volkswagen Golf R', 'Volkswagen Golf',
    'Cele mai râvnite versiuni sport de Golf: GTI (245–265 CP) și R 4Motion (300–333 CP). Complet interzise în primii 2 ani.',
    '0 motorizări legale (0,128–0,160 kW/kg — suspendare 90 zile).',
    ['Performanțe de top utilizabile zilnic'],
    ['0 motorizări legale'],
    [
      ['gti-245', 'Golf GTI 2.0 TSI 245', 'DLBA/DNP', 'benzina', 1984, 180, 245, 1410, 'DSG 7', 'FWD', 'Euro 6', 7.4, 168, 25500, '2017–2024', [92, 74, 62, 51], '0,1277 kW/kg — interzis (suspendare 90 zile).'],
      ['r-300', 'Golf VII R 300 4Motion', 'CJXC', 'benzina', 1984, 221, 300, 1495, 'DSG 6', 'AWD', 'Euro 6', 7.5, 170, 24500, '2014–2019', [90, 74, 60, 53], '0,1478 kW/kg — interzis (suspendare 90 zile).'],
      ['r-320', 'Golf VIII R 320 4Motion', 'DNFG', 'benzina', 1984, 235, 320, 1551, 'DSG 7', 'AWD', 'Euro 6', 7.9, 179, 41500, '2021–2026', [88, 72, 56, 30], '0,1515 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'hyundai-i30-n', 'hyundai', 'i30 N', 'Generația I (2017–2024)', 2017, 2024, 'hatchback',
    [4335, 1795, 1451, 2650, 395], 'Hyundai i30 N', 'Hyundai i30',
    'Hot-hatch-ul surpriză care a cucerit pasionații din Europa: 250–280 CP și evacuare cu pops & bangs din fabrică.',
    '0 motorizări legale (0,125–0,142 kW/kg — suspendare 90 zile).',
    ['Fiabilitate bună și distracție pură'],
    ['0 motorizări legale'],
    [
      ['20-tgdi-250', '2.0 T-GDi 250 CP', 'G4KH', 'benzina', 1998, 184, 250, 1475, 'Manuală 6', 'FWD', 'Euro 6', 7.8, 176, 22500, '2017–2020', [80, 78, 58, 56], '0,1247 kW/kg — interzis (suspendare 90 zile).'],
      ['20-tgdi-280', '2.0 T-GDi Performance 280', 'G4KH', 'benzina', 1998, 206, 280, 1519, 'DCT 8', 'FWD', 'Euro 6', 8.4, 191, 31500, '2021–2024', [84, 80, 52, 42], '0,1356 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'hyundai-i20-n', 'hyundai', 'i20 N', 'Generația I (2021–2024)', 2021, 2024, 'hatchback',
    [4075, 1775, 1440, 2580, 352], 'Hyundai i20 N', 'Hyundai i20',
    'Mini hot-hatch de doar 1.190 kg cu 204 CP — un raport putere/masă de 0,126 kW/kg care îl face interzis începătorilor.',
    '0 motorizări legale (0,1261 kW/kg — suspendare 90 zile).',
    ['Ultra-agil, diferențial autoblocant mecanic'],
    ['0 motorizări legale'],
    [
      ['16-tgdi-204', '1.6 T-GDi 204 CP', 'G4FP', 'benzina', 1598, 150, 204, 1190, 'Manuală 6', 'FWD', 'Euro 6', 7.0, 158, 25500, '2021–2024', [76, 82, 66, 51], '0,1261 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'honda-civic-type-r', 'honda', 'Civic Type R (FK8 / FL5)', 'Performance (2017–2026)', 2017, 2026, 'hatchback',
    [4594, 1890, 1407, 2735, 410], 'Honda Civic Type R', 'Honda Civic',
    'Cel mai rapid hot-hatch cu tracțiune față de pe Nürburgring (320–329 CP) — fiabilitate Honda dar complet interzis începătorilor.',
    '0 motorizări legale (0,169 kW/kg — suspendare 90 zile).',
    ['Fiabilitate excelentă și valoare mare la revânzare'],
    ['0 motorizări legale', 'Preț 36.000–58.000 €'],
    [
      ['fk8-320', '2.0 VTEC Turbo 320 (FK8)', 'K20C1', 'benzina', 1996, 235, 320, 1380, 'Manuală 6', 'FWD', 'Euro 6', 8.2, 186, 37500, '2017–2021', [78, 86, 54, 34], '0,1703 kW/kg — interzis (suspendare 90 zile).'],
      ['fl5-329', '2.0 VTEC Turbo 329 (FL5)', 'K20C1', 'benzina', 1996, 242, 329, 1429, 'Manuală 6', 'FWD', 'Euro 6', 8.2, 187, 54000, '2023–2026', [76, 88, 54, 21], '0,1693 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'toyota-gr-yaris', 'toyota', 'GR Yaris', 'Generația I (2020–2026)', 2020, 2026, 'hatchback',
    [3995, 1805, 1455, 2560, 174], 'Toyota GR Yaris', 'Toyota Yaris',
    'Mașină de raliu omologată pentru stradă: 1.6 turbo 3 cilindri, 261–280 CP, 4x4 și doar 1.280 kg!',
    '0 motorizări legale (0,150–0,161 kW/kg — dublu față de limită).',
    ['Fiabilitate Toyota într-un pachet de raliu pur'],
    ['0 motorizări legale'],
    [
      ['16t-261', '1.6 Turbo GR-FOUR 261', 'G16E-GTS', 'benzina', 1618, 192, 261, 1280, 'Manuală 6', 'AWD', 'Euro 6', 8.2, 186, 36500, '2020–2023', [78, 86, 54, 35], '0,1500 kW/kg — interzis (suspendare 90 zile).'],
      ['16t-280', '1.6 Turbo GR-FOUR 280', 'G16E-GTS', 'benzina', 1618, 206, 280, 1280, 'Automată 8', 'AWD', 'Euro 6', 8.7, 197, 48000, '2024–2026', [74, 86, 48, 25], '0,1609 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'toyota-gt86-gr86', 'toyota', 'GT86 / GR86', 'Generația I & II (2012–2025)', 2012, 2025, 'coupe',
    [4265, 1775, 1310, 2575, 226], 'Toyota 86', 'Toyota 86',
    'Coupé ușor cu tracțiune spate (1.240 kg) și motor boxer aspirat de 200–234 CP. Complet interzis începătorilor.',
    '0 motorizări legale (0,118–0,135 kW/kg — suspendare 90 zile).',
    ['Șasiu pur de sportivă accesibilă'],
    ['0 motorizări legale'],
    [
      ['gt86-200', 'GT86 2.0 Boxer 200', 'FA20', 'benzina', 1998, 147, 200, 1239, 'Manuală 6', 'RWD', 'Euro 6', 7.8, 181, 19500, '2012–2020', [78, 76, 58, 63], '0,1186 kW/kg — interzis (suspendare 90 zile).'],
      ['gr86-234', 'GR86 2.4 Boxer 234', 'FA24', 'benzina', 2387, 172, 234, 1276, 'Manuală 6', 'RWD', 'Euro 6', 8.8, 200, 34500, '2022–2025', [76, 78, 48, 38], '0,1348 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'toyota-gr-supra', 'toyota', 'GR Supra (A90)', 'Generația V A90 (2019–2026)', 2019, 2026, 'coupe',
    [4379, 1854, 1292, 2470, 290], 'Toyota Supra', 'Toyota Supra',
    'Coupé sportiv dezvoltat împreună cu BMW (motoare B48 258 CP și B58 340 CP). Complet interzis începătorilor.',
    '0 motorizări legale (0,136–0,167 kW/kg).',
    ['Motoare BMW B48/B58 fiabile și design spectaculos'],
    ['0 motorizări legale'],
    [
      ['20-258', '2.0 Turbo 258 CP', 'B48', 'benzina', 1998, 190, 258, 1395, 'Automată 8', 'RWD', 'Euro 6', 7.3, 167, 46000, '2020–2025', [74, 82, 62, 26], '0,1362 kW/kg — interzis (suspendare 90 zile).'],
      ['30-340', '3.0 Turbo 340 CP', 'B58', 'benzina', 2998, 250, 340, 1495, 'Automată 8', 'RWD', 'Euro 6', 8.2, 188, 56000, '2019–2026', [80, 84, 54, 20], '0,1672 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'subaru-wrx-sti', 'subaru', 'Impreza WRX STI', 'Generația III & IV (2008–2018)', 2008, 2018, 'sedan',
    [4595, 1795, 1475, 2650, 460], 'Subaru WRX', 'Subaru Impreza',
    'Legendă de raliu 4x4 cu motor boxer 2.5 turbo de 300 CP, dar motorul EJ257 este faimos pentru pistoanele și garnitura de chiulasă sensibile.',
    '0 motorizări legale (0,147 kW/kg) + fiabilitate sensibilă pe 2.5 turbo EJ257 (~50/100).',
    ['Tracțiune integrală simetrică de raliu'],
    ['0 motorizări legale', 'Motor 2.5 turbo sensibil la pistoane/chiulasă (~50/100)'],
    [
      ['25-sti-300', '2.5 Boxer Turbo STI 300', 'EJ257', 'benzina', 2457, 221, 300, 1500, 'Manuală 6', 'AWD', 'Euro 6', 10.4, 242, 28500, '2014–2018', [76, 50, 32, 46], '0,1473 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'nissan-370z', 'nissan', '350Z / 370Z', 'Generația V & VI (2003–2020)', 2003, 2020, 'coupe',
    [4265, 1845, 1315, 2550, 235], 'Nissan 370Z', 'Nissan 350Z',
    'Coupé clasic japonez cu V6 3.5/3.7 aspirat, tracțiune spate și mecanică solidă, dar complet interzis începătorilor.',
    '0 motorizări legale (0,140–0,161 kW/kg) + impozit mare 3.5/3.7 l.',
    ['Motor V6 aspirat fiabil și plăcere pură de condus'],
    ['0 motorizări legale', 'Impozit mare (> 3.000 cm³)'],
    [
      ['350z-280', '350Z 3.5 V6 280', 'VQ35DE', 'benzina', 3498, 206, 280, 1525, 'Manuală 6', 'RWD', 'Euro 4', 11.4, 273, 14500, '2003–2007', [76, 74, 26, 72], '0,1351 kW/kg — interzis (suspendare 90 zile).'],
      ['370z-328', '370Z 3.7 V6 328', 'VQ37VHR', 'benzina', 3696, 241, 328, 1496, 'Manuală 6', 'RWD', 'Euro 6', 10.6, 248, 24500, '2009–2020', [74, 80, 30, 53], '0,1611 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'nissan-gt-r', 'nissan', 'GT-R (R35)', 'Generația R35 (2009–2024)', 2009, 2024, 'coupe',
    [4710, 1895, 1370, 2780, 315], 'Nissan GT-R', 'Nissan GT-R',
    '„Godzilla” — supercarul 4x4 cu V6 3.8 biturbo de 485–570 CP.',
    '0 motorizări legale (0,210–0,240 kW/kg).',
    ['Performanțe legendare și tracțiune integrală incredibilă'],
    ['0 motorizări legale', 'Întreținere și preț de supercar (75.000–130.000 €)'],
    [
      ['38-550', '3.8 V6 BiTurbo 550', 'VR38DETT', 'benzina', 3799, 404, 549, 1740, 'Automată 6', 'AWD', 'Euro 5', 11.8, 275, 82000, '2012–2016', [82, 72, 22, 13], '0,2322 kW/kg — interzis (suspendare 90 zile).'],
      ['38-570', '3.8 V6 BiTurbo 570', 'VR38DETT', 'benzina', 3799, 419, 570, 1752, 'Automată 6', 'AWD', 'Euro 6', 11.8, 275, 112000, '2017–2024', [80, 74, 22, 8], '0,2392 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'abarth-595', 'abarth', '595 / 695', 'Seria 312 (2012–2024)', 2012, 2024, 'city',
    [3660, 1627, 1485, 2300, 185], 'Abarth 595', 'Fiat 500',
    'Fiat 500 cu steroizi: doar 1.035 kg și 145–180 CP! Pare mic și inofensiv, dar din cauza masei minuscule are 0,103–0,127 kW/kg — complet interzis începătorilor!',
    'Capcană clasică de raport kW/kg: deși are doar 145 CP, cântărește ~1 tonă → 0,1034 kW/kg (suspendare 90 zile)!',
    ['Distracție uriașă și sunet spectaculos în 3,66 m'],
    ['0 motorizări legale (toate peste 0,100 kW/kg!)', 'Suspensie foarte rigidă'],
    [
      ['14-tjet-145', '1.4 T-Jet 145 CP', '312A3000', 'benzina', 1368, 107, 145, 1035, 'Manuală 5', 'FWD', 'Euro 6', 6.8, 155, 13900, '2016–2023', [78, 72, 68, 74], '0,1034 kW/kg — interzis (suspendare 90 zile) din cauza masei mici!'],
      ['14-comp-180', '595 Competizione 180', '312A3000', 'benzina', 1368, 132, 180, 1045, 'Manuală 5', 'FWD', 'Euro 6', 7.1, 162, 18900, '2016–2024', [82, 72, 65, 64], '0,1263 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'skoda-octavia-rs', 'skoda', 'Octavia RS (III & IV)', 'Performance (2013–2026)', 2013, 2026, 'sedan',
    [4702, 1829, 1457, 2681, 600], 'Škoda Octavia RS', 'Škoda Octavia',
    'Octavia de familie cu 200–265 CP (2.0 TDI 184/200 CP și 2.0 TSI 220–265 CP). Toate depășesc pragul de 0,082 kW/kg!',
    '0 motorizări legale: inclusiv 2.0 TDI RS 184 CP are 0,093 kW/kg (suspendare 90 zile).',
    ['Portbagaj uriaș (600 L) + performanțe sportive'],
    ['0 motorizări legale (suspendare 90 zile)'],
    [
      ['20-tdi-184', '2.0 TDI RS 184 (III)', 'CUPA', 'diesel', 1968, 135, 184, 1450, 'DSG 6', 'FWD', 'Euro 6', 5.0, 129, 15900, '2013–2020', [88, 74, 87, 70], '0,0931 kW/kg — interzis (suspendare 90 zile).'],
      ['20-tsi-245', '2.0 TSI RS 245 (IV)', 'DNPA', 'benzina', 1984, 180, 245, 1520, 'DSG 7', 'FWD', 'Euro 6', 7.0, 158, 31500, '2020–2025', [86, 76, 66, 42], '0,1184 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'kia-stinger', 'kia', 'Stinger', 'Generația I (2017–2023)', 2017, 2023, 'sedan',
    [4830, 1870, 1400, 2905, 406], 'Kia Stinger', 'Kia Stinger',
    'Gran Turismo coreean spectaculos cu tracțiune spate/AWD și motoare de 200–370 CP — toate peste limita legală.',
    '0 motorizări legale (0,082–0,145 kW/kg — suspendare 90 zile).',
    ['Design exotic și raport preț/performanță excelent'],
    ['0 motorizări legale'],
    [
      ['22-crdi-200', '2.2 CRDi 200 CP', 'D4HB', 'diesel', 2199, 147, 200, 1778, 'Automată 8', 'RWD', 'Euro 6', 6.4, 169, 23500, '2017–2020', [72, 76, 72, 54], '0,0827 kW/kg — chiar peste pragul de suspendare 90 zile!'],
      ['33-v6-366', '3.3 T-GDi V6 GT 366', 'G6DP', 'benzina', 3342, 269, 366, 1855, 'Automată 8', 'AWD', 'Euro 6', 10.9, 247, 34500, '2017–2023', [76, 76, 28, 38], '0,1450 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'dodge-challenger', 'dodge', 'Challenger', 'Generația III (2008–2023)', 2008, 2023, 'coupe',
    [5027, 1923, 1460, 2950, 459], 'Dodge Challenger', 'Dodge Challenger',
    'Muscle car american pur, lung de 5 metri, cu V6 3.6 (305 CP) și V8 HEMI 5.7/6.4/6.2 Hellcat (375–717 CP).',
    '0 motorizări legale (0,126–0,260 kW/kg) + impozit uriaș de motor american.',
    ['Look retro-american inconfundabil'],
    ['0 motorizări legale', 'Impozit > 4.000–10.000 lei/an și consum mare'],
    [
      ['36-v6-305', '3.6 V6 Pentastar 305', 'ERB', 'benzina', 3604, 224, 305, 1775, 'Automată 8', 'RWD', 'Euro 6', 10.5, 245, 26500, '2015–2023', [78, 66, 32, 50], '0,1262 kW/kg — interzis (suspendare 90 zile).'],
      ['57-v8-375', '5.7 V8 R/T HEMI 375', 'EZH', 'benzina', 5654, 276, 375, 1900, 'Automată 8', 'RWD', 'Euro 6', 12.8, 295, 36500, '2015–2023', [80, 68, 20, 35], '0,1453 kW/kg — interzis + impozit uriaș.'],
      ['62-hellcat-717', '6.2 V8 SRT Hellcat 717', 'ESD', 'benzina', 6166, 527, 717, 2018, 'Automată 8', 'RWD', 'Euro 6', 15.8, 365, 76000, '2015–2023', [84, 62, 14, 14], '0,2611 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'chevrolet-camaro-6', 'chevrolet', 'Camaro VI', 'Generația VI (2016–2024)', 2016, 2024, 'coupe',
    [4784, 1897, 1348, 2811, 257], 'Chevrolet Camaro (sixth generation)', 'Chevrolet Camaro',
    'Rivalul direct al lui Mustang: 2.0 Turbo 275 CP și 6.2 V8 SS 453 CP, complet interzis începătorilor.',
    '0 motorizări legale (0,131–0,200 kW/kg).',
    ['Șasiu surprinzător de precis'],
    ['0 motorizări legale', 'Vizibilitate redusă din cabină'],
    [
      ['20t-275', '2.0 Turbo 275 CP', 'LTG', 'benzina', 1998, 202, 275, 1539, 'Automată 8', 'RWD', 'Euro 6', 8.5, 195, 25500, '2016–2022', [74, 64, 50, 51], '0,1313 kW/kg — interzis (suspendare 90 zile).'],
      ['62-v8-453', '6.2 V8 SS 453 CP', 'LT1', 'benzina', 6162, 333, 453, 1660, 'Automată 10', 'RWD', 'Euro 6', 12.6, 290, 44000, '2016–2024', [78, 72, 20, 28], '0,2006 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // LEXUS, INFINITI, JEEP, POLESTAR, EXOTICE & NOI 2025-2026 (15 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'lexus-is-300h', 'lexus', 'IS 300h (XE30)', 'Generația III XE30 (2013–2020)', 2013, 2020, 'sedan',
    [4665, 1810, 1430, 2800, 450], 'Lexus IS (XE30)', 'Lexus IS',
    'Berlină premium hibridă cu fiabilitate legendară (95/100!). Atenție la P.2: motorul termic 2.5 are 133 kW la 1.620 kg = 0,0821 kW/kg (chiar la limita de suspendare)!',
    'Excepțional de fiabilă (95/100), dar chiar și pe P.2 termic (133 kW / 181 CP) depășește limita legală (0,0821 kW/kg)!',
    ['Fiabilitate de top absolut (95/100)', 'Consum real ~5,5 l pe o berlină premium'],
    ['Raport 0,0821 kW/kg — depășește pragul legal!', 'Impozit 2.5 l hibrid'],
    [
      ['25-300h-223', '2.5 Hybrid 300h (223 CP sistem)', '2AR-FSE', 'hibrid', 2494, 133, 223, 1620, 'e-CVT', 'RWD', 'Euro 6', 5.4, 107, 19500, '2013–2020', [78, 95, 86, 63], 'În talon (P.2) apare motorul termic 133 kW (181 CP) la 1.620 kg = 0,0821 kW/kg (vârf sistem 164 kW / 223 CP) — peste limita legală!', 164]
    ]
  ],
  [
    'lexus-nx-300h', 'lexus', 'NX 300h / 350h', 'Generația I & II (2014–2026)', 2014, 2026, 'suv',
    [4660, 1865, 1660, 2690, 545], 'Lexus NX', 'Lexus NX',
    'SUV premium hibrid ultra-fiabil (95/100!). NX 300h are motor termic 114 kW (155 CP) la 1.785 kg → 0,0639 kW/kg (100% LEGAL pe P.2 termic!).',
    'Unul dintre cele mai fiabile SUV-uri premium pe care un începător le poate conduce legal (NX 300h = 0,0639 kW/kg pe P.2)!',
    ['Fiabilitate excepțională Lexus (95/100)', 'NX 300h intră confortabil sub 0,075 kW/kg'],
    ['Impozit 2.5 l', 'Preț SH ridicat (22.000–45.000 €)'],
    [
      ['300h-197', 'NX 300h Hybrid (197 CP sistem)', '2AR-FXE', 'hibrid', 2494, 114, 197, 1785, 'e-CVT', 'AWD', 'Euro 6', 6.1, 121, 24500, '2014–2021', [82, 95, 80, 53], 'În talon (P.2) apare motorul termic 114 kW (155 CP) la 1.785 kg = 0,0639 kW/kg (sistem combinat 145 kW / 197 CP). Verifică rubrica P.2 în CIV!', 145],
      ['350h-244', 'NX 350h Hybrid (244 CP sistem)', 'A25A-FXS', 'hibrid', 2487, 140, 244, 1790, 'e-CVT', 'AWD', 'Euro 6', 6.0, 135, 46500, '2021–2026', [80, 94, 81, 26], 'P.2 termic 140 kW (190 CP) la 1.790 kg = 0,0782 kW/kg (zonă amendă; sistem combinat 179 kW / 244 CP).', 179]
    ]
  ],
  [
    'lexus-rx-450h', 'lexus', 'RX 450h (AL20)', 'Generația IV AL20 (2015–2022)', 2015, 2022, 'suv',
    [4890, 1895, 1685, 2790, 539], 'Lexus RX', 'Lexus RX',
    'SUV mare de lux hibrid V6 cu fiabilitate incredibilă (94/100), dar motorul V6 3.5 (193 kW termic) îl trece peste limita legală.',
    'Super fiabil, dar interzis începătorilor (0,091 kW/kg) + impozit 3.5 l.',
    ['Fiabilitate de top printre SUV-urile mari de lux (94/100)'],
    ['0 motorizări legale', 'Impozit 3.5 l'],
    [
      ['450h-313', 'RX 450h V6 Hybrid (313 CP sistem)', '2GR-FXS', 'hibrid', 3456, 193, 313, 2100, 'e-CVT', 'AWD', 'Euro 6', 7.6, 134, 34500, '2015–2022', [78, 94, 68, 38], 'P.2 termic 193 kW (262 CP) = 0,0919 kW/kg — interzis (suspendare 90 zile).', 230]
    ]
  ],
  [
    'jeep-grand-cherokee-wk2', 'jeep', 'Grand Cherokee (WK2)', 'Generația IV WK2 (2011–2021)', 2011, 2021, 'suv',
    [4828, 1943, 1781, 2915, 782], 'Jeep Grand Cherokee (WK2)', 'Jeep Grand Cherokee',
    'SUV american masiv cu diesel 3.0 V6 VM Motori (190/250 CP). Versiunea 190 CP e legală la 2,4 tone, dar 250 CP depășește pragul și fiabilitatea e modestă (~48/100).',
    '3.0 CRD 190 CP intră legal datorită celor 2,4 tone, dar impozitul de 3.0 și fiabilitatea motorului VM (arbore/răcitor) îl fac costisitor.',
    ['Prezență masivă și capabilități 4x4'],
    ['Fiabilitate modestă (~48/100) pe 3.0 CRD VM Motori și suspensie pneumatică', 'Impozit 3.0 și dimensiuni mari'],
    [
      ['30-crd-190', '3.0 V6 CRD 190', 'EXF', 'diesel', 2987, 140, 190, 2360, 'Automată 8', 'AWD', 'Euro 5', 7.5, 198, 17900, '2013–2018', [72, 48, 60, 66], 'Legal (0,0593 kW/kg) la 2,36 tone; fiabilitate sensibilă pe 3.0 VM.'],
      ['30-crd-250', '3.0 V6 CRD 250', 'EXF', 'diesel', 2987, 184, 250, 2403, 'Automată 8', 'AWD', 'Euro 6', 7.5, 198, 22500, '2014–2021', [78, 46, 60, 56], '0,0766 kW/kg — zonă de amendă fără suspendare!']
    ]
  ],
  [
    'jeep-wrangler-jl', 'jeep', 'Wrangler (JL)', 'Generația IV JL (2018–2026)', 2018, 2026, 'suv',
    [4882, 1894, 1838, 3008, 548], 'Jeep Wrangler (JL)', 'Jeep Wrangler',
    'Off-roaderul absolut cu plafon și uși detașabile. 2.2 CRD 200 CP e legal datorită celor 2,1 tone, pe când 2.0T 272 CP depășește limita.',
    'Unic ca stil, dar zgomotos și neprietenos la drum lung; 2.2 CRD 200 CP intră legal (0,0700 kW/kg).',
    ['Capabilități off-road imbatabile și design iconic'],
    ['Fiabilitate sub medie (~54/100)', 'Manevrabilitate și confort rutier modeste'],
    [
      ['22-crd-200', '2.2 CRD 200 4x4 (Unlimited)', 'EBS', 'diesel', 2143, 147, 200, 2100, 'Automată 8', 'AWD', 'Euro 6', 7.9, 209, 39500, '2018–2021', [74, 54, 56, 32], 'Legal (0,0700 kW/kg) datorită greutății de 2,1 tone.'],
      ['20t-272', '2.0 Turbo 272 4x4', 'EC1', 'benzina', 1995, 200, 272, 2020, 'Automată 8', 'AWD', 'Euro 6', 10.6, 240, 46500, '2019–2026', [76, 56, 32, 26], '0,0990 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'infiniti-q50', 'infiniti', 'Q50', 'Generația I (2013–2019)', 2013, 2019, 'sedan',
    [4790, 1820, 1445, 2850, 500], 'Infiniti Q50', 'Infiniti Q50',
    'Berlină premium japoneză cu motor Mercedes 2.2d (170 CP) și design sportiv, dar marca s-a retras din Europa în 2020.',
    '2.2d 170 CP intră legal (0,0742 kW/kg!), dar piesele de caroserie sunt rare după retragerea Infiniti din Europa.',
    ['Design agresiv și motor Mercedes OM651 2.2d cunoscut'],
    ['Brand retras din Europa — piese caroserie rare', '2.2d e chiar la limită (0,0742 — verifică CIV!)'],
    [
      ['22d-170', '2.2d 170 CP', 'OM651', 'diesel', 2143, 125, 170, 1685, 'Automată 7', 'RWD', 'Euro 6', 4.9, 128, 13900, '2014–2019', [64, 68, 88, 74], 'Legal la limită (0,0742 kW/kg) — verifică masa proprie exactă pe talon!'],
      ['35h-364', '3.5 V6 Hybrid 364', 'VQ35HR', 'hibrid', 3498, 225, 364, 1825, 'Automată 7', 'AWD', 'Euro 6', 6.8, 159, 17900, '2014–2019', [60, 74, 70, 66], '0,1233 kW/kg — interzis (suspendare 90 zile).', 268]
    ]
  ],
  [
    'polestar-2', 'polestar', '2', 'Generația I (2020–2026)', 2020, 2026, 'sedan',
    [4606, 1859, 1479, 2735, 405], 'Polestar 2', 'Polestar 2',
    'Fastback electric dezvoltat de Volvo/Geely. Single Motor are P.2 continuu ~105 kW la 1.994 kg (legal!), Dual Motor depășește pragul.',
    'Single Motor intră legal pe P.2 continuu (0,0527 kW/kg), Dual Motor e peste limită.',
    ['Calitate suedeză și Android Automotive nativ'],
    ['Service oficial limitat în România', 'Dual Motor e peste limită'],
    [
      ['single-272', 'Single Motor (272 CP vârf)', 'EV RWD', 'electric', 0, 105, 272, 1994, 'Automată 1', 'RWD', 'Electric', 16.5, 0, 31500, '2021–2026', [64, 74, 86, 42], 'P.2 continuu 30 min: 105 kW (143 CP) la 1.994 kg = 0,0527 kW/kg (vârf 200 kW / 272 CP). Verifică exact CIV!', 200],
      ['dual-421', 'Dual Motor AWD (421 CP vârf)', 'EV AWD', 'electric', 0, 190, 421, 2108, 'Automată 1', 'AWD', 'Electric', 18.6, 0, 36500, '2021–2026', [66, 72, 78, 35], 'P.2 continuu ~190 kW (258 CP) = 0,0901 kW/kg — interzis (suspendare 90 zile)!', 310]
    ]
  ],
  [
    'byd-seal', 'byd', 'Seal', 'Generația I (2023–2026)', 2023, 2026, 'sedan',
    [4800, 1875, 1460, 2920, 400], 'BYD Seal', 'BYD Seal',
    'Rivalul direct al lui Tesla Model 3, în topul vânzărilor de EV-uri noi în România în 2026. Design RWD are P.2 ~95 kW (legal!), Excellence AWD (530 CP vârf) depășește limita.',
    'Verifică exact rubrica P.2 pe CIV: versiunea RWD e legală (~0,046 kW/kg), Excellence AWD e interzisă.',
    ['Baterie Blade LFP foarte sigură și dotări bogate'],
    ['Rețea service încă în dezvoltare în România', 'Versiunea AWD depășește limita'],
    [
      ['design-rwd-313', 'Design RWD (313 CP vârf)', 'EV RWD', 'electric', 0, 95, 313, 2055, 'Automată 1', 'RWD', 'Electric', 16.6, 0, 41500, '2023–2026', [74, 78, 86, 30], 'P.2 continuu 30 min: ~95 kW (129 CP) la 2.055 kg = 0,0462 kW/kg (vârf 230 kW / 313 CP). Verifică exact CIV!', 230],
      ['excellence-awd-530', 'Excellence AWD (530 CP vârf)', 'EV AWD', 'electric', 0, 195, 530, 2185, 'Automată 1', 'AWD', 'Electric', 18.2, 0, 46900, '2023–2026', [72, 76, 80, 26], 'P.2 continuu ~195 kW (265 CP) = 0,0892 kW/kg — interzis (suspendare 90 zile)!', 390]
    ]
  ],
  [
    'omoda-5', 'omoda', 'Omoda 5', 'Generația I (2024–2026)', 2024, 2026, 'suv',
    [4400, 1830, 1588, 2630, 378], 'Chery Omoda 5', 'Chery Omoda 5',
    'Crossover modern nou intrat puternic pe piața din România în 2025–2026: dotări foarte bogate la ~25.000 €. Varianta 1.6T 147 CP e chiar legală (0,0728 kW/kg)!',
    '1.6 T-GDI 147 CP (varianta EU Euro 6e) și Omoda E5 Electric sunt legale — verifică greutatea din CIV (0,0728 kW/kg e aproape de prag)!',
    ['Dotări bogate și garanție mare la ~25.000 € nou', 'Atât 1.6T 147 CP cât și E5 EV sunt legale'],
    ['Fiabilitate pe termen lung încă netestată în Europa (~68/100)', 'Valoare de revânzare incertă'],
    [
      ['16-tgdi-147', '1.6 T-GDI 147 DCT', 'SQRF4J16', 'benzina', 1598, 108, 147, 1484, 'DCT 7', 'FWD', 'Euro 6', 7.4, 170, 25500, '2024–2026', [70, 68, 64, 51], 'Legal la limită (0,0728 kW/kg) — verifică exact talonul!'],
      ['e5-204', 'Omoda E5 Electric (204 CP vârf)', 'EV FWD', 'electric', 0, 65, 204, 1710, 'Automată 1', 'FWD', 'Electric', 15.5, 0, 32900, '2024–2026', [66, 70, 90, 40], 'P.2 continuu 30 min: ~65 kW (88 CP) la 1.710 kg = 0,0380 kW/kg (vârf 150 kW / 204 CP). Verifică CIV!', 150]
    ]
  ],
  [
    'chery-tiggo-7-pro', 'chery', 'Tiggo 7 Pro', 'Generația II (2024–2026)', 2024, 2026, 'suv',
    [4500, 1842, 1705, 2670, 475], 'Chery Tiggo 7', 'Chery Tiggo 7',
    'SUV familial chinezesc accesibil nou (~27.000 €) cu 1.6 T-GDI 147 CP — legal pe talon datorită masei de ~1.540 kg.',
    'Spațios, nou cu garanție și legal (0,0701 kW/kg), dar brand nou pe piața europeană.',
    ['Spațiu bun și garanție lungă la preț competitiv', 'Legal (0,0701 kW/kg)'],
    ['Fiabilitate pe termen lung necunoscută (~66/100)', 'Consum urban destul de mare'],
    [
      ['16-tgdi-147', '1.6 T-GDI 147 DCT', 'SQRF4J16', 'benzina', 1598, 108, 147, 1540, 'DCT 7', 'FWD', 'Euro 6', 7.8, 178, 26900, '2024–2026', [64, 66, 60, 49], 'Legal (0,0701 kW/kg) cu cutie automată DCT 7 trepte.']
    ]
  ],
  [
    'ferrari-488-gtb', 'ferrari', '488 GTB', 'Seria F142M (2015–2019)', 2015, 2019, 'coupe',
    [4568, 1952, 1213, 2650, 230], 'Ferrari 488', 'Ferrari 488',
    'Supercar italian V8 biturbo de 670 CP — inclus ca reper suprem al spectrului de putere și preț de pe hartă.',
    '0 motorizări legale (0,333 kW/kg — de 4,4 ori peste limita legală!).',
    ['Performanțe și prestigiu Ferrari'],
    ['0 motorizări legale', 'Preț peste 185.000 €'],
    [
      ['39-v8-670', '3.9 V8 BiTurbo 670 CP', 'F154CB', 'benzina', 3902, 492, 669, 1475, 'DCT 7', 'RWD', 'Euro 6', 11.4, 260, 195000, '2015–2019', [72, 68, 24, 5], '0,3336 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'lamborghini-urus', 'lamborghini', 'Urus', 'Generația I (2018–2026)', 2018, 2026, 'suv',
    [5112, 2016, 1638, 3003, 616], 'Lamborghini Urus', 'Lamborghini Urus',
    'Cel mai popular super-SUV din România, cu V8 4.0 biturbo de 650–666 CP — de aproape 3x peste limita de 0,075 kW/kg.',
    '0 motorizări legale (0,217 kW/kg — suspendare 90 zile).',
    ['Performanțe de supercar într-un SUV'],
    ['0 motorizări legale', 'Preț peste 190.000 €'],
    [
      ['40-v8-650', '4.0 V8 BiTurbo 650 CP', 'DHU', 'benzina', 3996, 478, 650, 2200, 'Automată 8', 'AWD', 'Euro 6', 12.7, 292, 215000, '2018–2023', [84, 66, 18, 4], '0,2173 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'lamborghini-huracan', 'lamborghini', 'Huracán', 'Seria LP610/EVO (2014–2024)', 2014, 2024, 'coupe',
    [4520, 1933, 1165, 2620, 100], 'Lamborghini Huracán', 'Lamborghini Huracán',
    'Supercar V10 aspirat de 610–640 CP, reperul de top pe harta raportului putere/greutate.',
    '0 motorizări legale (0,305 kW/kg — de 4 ori peste limită).',
    ['Motor V10 aspirat de referință'],
    ['0 motorizări legale', 'Preț peste 180.000 €'],
    [
      ['52-v10-610', '5.2 V10 LP610-4 610 CP', 'CSJ', 'benzina', 5204, 449, 610, 1522, 'DCT 7', 'AWD', 'Euro 6', 13.7, 315, 195000, '2014–2020', [78, 72, 16, 5], '0,2950 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'aston-martin-vantage', 'aston-martin', 'Vantage', 'Generația II (2018–2026)', 2018, 2026, 'coupe',
    [4465, 1942, 1273, 2704, 350], 'Aston Martin Vantage (2018)', 'Aston Martin Vantage',
    'Sportivă britanică cu motor Mercedes-AMG V8 4.0 biturbo (510 CP).',
    '0 motorizări legale (0,230 kW/kg — suspendare 90 zile).',
    ['Design britanic atemporal și motor AMG V8'],
    ['0 motorizări legale', 'Mentenanță exotică și preț > 105.000 €'],
    [
      ['40-v8-510', '4.0 V8 BiTurbo 510 CP', 'M177', 'benzina', 3982, 375, 510, 1630, 'Automată 8', 'RWD', 'Euro 6', 10.5, 245, 112000, '2018–2024', [64, 62, 30, 8], '0,2301 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bentley-continental-gt', 'bentley', 'Continental GT', 'Generația II & III (2011–2026)', 2011, 2026, 'coupe',
    [4850, 1954, 1405, 2851, 358], 'Bentley Continental GT', 'Bentley Continental GT',
    'Grand Tourer de ultra-lux britanic (V8 507–550 CP și W12 635 CP) — peste 2,1 tone dar tot aproape triplu față de limită.',
    '0 motorizări legale (0,175–0,210 kW/kg — suspendare 90 zile).',
    ['Calitate artizanală absolută a interiorului'],
    ['0 motorizări legale', 'Costuri uriașe de întreținere'],
    [
      ['40-v8-507', '4.0 V8 BiTurbo 507 (II)', 'CYC', 'benzina', 3993, 373, 507, 2295, 'Automată 8', 'AWD', 'Euro 6', 10.6, 246, 68000, '2012–2018', [68, 58, 30, 16], '0,1625 kW/kg — interzis (suspendare 90 zile).'],
      ['40-v8-550', '4.0 V8 BiTurbo 550 (III)', 'DWC', 'benzina', 3996, 404, 549, 2165, 'DCT 8', 'AWD', 'Euro 6', 11.8, 268, 165000, '2019–2025', [70, 64, 22, 5], '0,1866 kW/kg — interzis (suspendare 90 zile).']
    ]
  ]
];
