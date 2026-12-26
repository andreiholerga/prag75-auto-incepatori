/**
 * Prag75 — Catalog modele auto Partea 5/6:
 * Modele premium, SUV-uri mari, coupé-uri & electrice care au opțiuni legale (≤ 0,075 kW/kg)
 * sau cel puțin la limită (0,0751–0,0820 kW/kg) sub Legea nr. 241/2026.
 * Toate modelele cu 0 opțiuni cel puțin la limită au fost eliminate și înlocuite în modelsPart6.js.
 */

export const MODELS_PART_5 = [
  [
    "porsche-taycan",
    "porsche",
    "Taycan",
    "Generația I J1 (2019–2026)",
    2019,
    2026,
    "sedan",
    [
      4963,
      1966,
      1381,
      2900,
      407
    ],
    "Porsche Taycan",
    "Porsche Taycan",
    "Sportivă 100% electrică. Atenție: spre deosebire de EV-urile urbane, chiar și puterea continuă pe 30 min (P.2: ~142–190 kW) depășește sau atinge pragul!",
    "Inclusiv Taycan de bază trece în zona de suspendare sau amendă pe puterea P.2; verifică obligatoriu CIV-ul.",
    [
      "Performanțe electrice uluitoare"
    ],
    [
      "Putere P.2 peste limită pe variantele 4S/Turbo",
      "Depreciere abruptă și reparații scumpe"
    ],
    [
      [
        "taycan-rwd-408",
        "Taycan RWD (408 CP vârf)",
        "EV RWD",
        "electric",
        0,
        142,
        408,
        2050,
        "Automată 2",
        "RWD",
        "Electric",
        21.5,
        0,
        62000,
        "2021–2024",
        [
          74,
          62,
          68,
          18
        ],
        "În talon (P.2) are ~142 kW continuu (193 CP) la 2.050 kg = 0,0693 kW/kg (legal pe unele omologări, verifică exact CIV! Vârf 300 kW / 408 CP).",
        300
      ],
      [
        "taycan-4s-530",
        "Taycan 4S (530 CP vârf)",
        "EV AWD",
        "electric",
        0,
        190,
        530,
        2140,
        "Automată 2",
        "AWD",
        "Electric",
        23,
        0,
        72000,
        "2020–2024",
        [
          78,
          60,
          62,
          15
        ],
        "P.2 continuu ~190 kW (258 CP) la 2.140 kg = 0,0888 kW/kg — interzis (suspendare 90 zile)!",
        390
      ]
    ]
  ],
  [
    "tesla-model-3",
    "tesla",
    "Model 3",
    "Generația I & Highland (2019–2026)",
    2019,
    2026,
    "sedan",
    [
      4720,
      1850,
      1441,
      2875,
      594
    ],
    "Tesla Model 3",
    "Tesla Model 3",
    "Cel mai popular sedan electric din România. Atenție majoră la rubrica P.2: Model 3 RWD are ~88–100 kW continuu pe 30 min în CIV (legal!), dar Long Range și Performance depășesc 0,082 kW/kg!",
    "Model 3 RWD (P.2: ~88 kW continuu / 283 CP vârf) poate fi legal pe talon, însă Long Range și Performance sunt INTERZISE. Verifică fiabilitatea suspensiei (scor slab TÜV).",
    [
      "Cost mic pe km la încărcare acasă",
      "Model 3 RWD intră sub 0,075 kW/kg pe P.2 continuu"
    ],
    [
      "Fiabilitate modestă în rapoartele TÜV (brațe suspensie, frâne, asamblare)",
      "Long Range / Performance depășesc 0,082 kW/kg"
    ],
    [
      [
        "rwd-283",
        "RWD Standard (283 CP vârf)",
        "3D6/3D7",
        "electric",
        0,
        88,
        283,
        1765,
        "Automată 1",
        "RWD",
        "Electric",
        14.4,
        0,
        25900,
        "2019–2026",
        [
          92,
          62,
          94,
          52
        ],
        "Omologare EU CoC: P.2 continuu 30 min este 88 kW (120 CP) la 1.765 kg = 0,0499 kW/kg, deși puterea de vârf este 208 kW (283 CP). Verifică rubrica P.2 în CIV!",
        208
      ],
      [
        "long-range-498",
        "Long Range AWD (498 CP vârf)",
        "3D3+3D5",
        "electric",
        0,
        153,
        498,
        1844,
        "Automată 1",
        "AWD",
        "Electric",
        15.8,
        0,
        29500,
        "2019–2026",
        [
          90,
          60,
          90,
          44
        ],
        "P.2 continuu ~153 kW (208 CP) la 1.844 kg = 0,0830 kW/kg — interzis (suspendare 90 zile)!",
        366
      ],
      [
        "performance-513",
        "Performance AWD (513 CP vârf)",
        "3D1+3D3",
        "electric",
        0,
        190,
        513,
        1855,
        "Automată 1",
        "AWD",
        "Electric",
        17.2,
        0,
        34500,
        "2019–2026",
        [
          84,
          58,
          84,
          38
        ],
        "P.2 continuu ~190 kW (258 CP) = 0,1024 kW/kg — interzis (suspendare 90 zile)!",
        377
      ]
    ]
  ],
  [
    "tesla-model-y",
    "tesla",
    "Model Y",
    "Generația I & Juniper (2021–2026)",
    2021,
    2026,
    "suv",
    [
      4751,
      1921,
      1624,
      2890,
      854
    ],
    "Tesla Model Y",
    "Tesla Model Y",
    "Cel mai vândut SUV electric din Europa. Model Y RWD are P.2 continuu ~88–100 kW la ~1.910 kg (legal!), pe când Long Range și Performance depășesc limita.",
    "Verifică exact rubrica P.2 pe CIV: versiunea RWD e legală (~0,046–0,052 kW/kg), Long Range / Performance sunt interzise.",
    [
      "Portbagaj uriaș (854 L) și rețea Supercharger excelentă",
      "Versiunea RWD intră legal pe P.2 continuu"
    ],
    [
      "Suspensie rigidă și scor slab în inspecțiile TÜV",
      "Long Range AWD și Performance sunt peste limită"
    ],
    [
      [
        "rwd-299",
        "RWD Standard (299 CP vârf)",
        "4D5",
        "electric",
        0,
        88,
        299,
        1909,
        "Automată 1",
        "RWD",
        "Electric",
        15.7,
        0,
        32500,
        "2022–2026",
        [
          94,
          62,
          90,
          40
        ],
        "P.2 continuu 30 min: 88 kW (120 CP) la 1.909 kg = 0,0461 kW/kg (vârf 220 kW / 299 CP). Verifică exact CIV!",
        220
      ],
      [
        "long-range-514",
        "Long Range AWD (514 CP vârf)",
        "3D3+3D5",
        "electric",
        0,
        153,
        514,
        1979,
        "Automată 1",
        "AWD",
        "Electric",
        16.9,
        0,
        37500,
        "2021–2026",
        [
          90,
          60,
          86,
          34
        ],
        "P.2 continuu ~153 kW (208 CP) = 0,0773 kW/kg — zonă de amendă fără suspendare! Verifică exact CIV.",
        378
      ],
      [
        "performance-534",
        "Performance AWD (534 CP vârf)",
        "3D1+3D3",
        "electric",
        0,
        190,
        534,
        1995,
        "Automată 1",
        "AWD",
        "Electric",
        18,
        0,
        43000,
        "2022–2026",
        [
          82,
          58,
          80,
          28
        ],
        "P.2 continuu ~190 kW (258 CP) = 0,0952 kW/kg — interzis (suspendare 90 zile)!",
        393
      ]
    ]
  ],
  [
    "tesla-model-x",
    "tesla",
    "Model X",
    "Generația I (2016–2026)",
    2016,
    2026,
    "suv",
    [
      5037,
      1999,
      1684,
      2965,
      935
    ],
    "Tesla Model X",
    "Tesla Model X",
    "SUV electric masiv cu uși Falcon Wing. Celebru pentru fiabilitate slabă la ușile spate, planetare și suspensie pneumatică.",
    "Mult prea mare (2 m lățime), fiabilitate slabă (~44/100) și peste pragul legal.",
    [
      "Uși Falcon Wing spectaculoase și 6–7 locuri"
    ],
    [
      "Fiabilitate slabă (uși, planetare, suspensie pneumatică)",
      "0,078–0,115 kW/kg (amendă/suspendare)"
    ],
    [
      [
        "100d-525",
        "100D / Long Range AWD",
        "AWD EV",
        "electric",
        0,
        193,
        525,
        2459,
        "Automată 1",
        "AWD",
        "Electric",
        21,
        0,
        44000,
        "2017–2021",
        [
          66,
          44,
          68,
          28
        ],
        "P.2 continuu ~193 kW = 0,0785 kW/kg (zonă de amendă) + costuri mari de service.",
        386
      ],
      [
        "plaid-1020",
        "Plaid Tri-Motor (1.020 CP vârf)",
        "Tri EV",
        "electric",
        0,
        285,
        1020,
        2455,
        "Automată 1",
        "AWD",
        "Electric",
        22.8,
        0,
        98000,
        "2022–2026",
        [
          64,
          52,
          62,
          10
        ],
        "P.2 continuu ~285 kW = 0,1161 kW/kg — interzis (suspendare 90 zile).",
        750
      ]
    ]
  ],
  [
    "bmw-x5-f15",
    "bmw",
    "X5 (F15)",
    "Generația III F15 (2013–2018)",
    2013,
    2018,
    "suv",
    [
      4886,
      1938,
      1762,
      2933,
      650
    ],
    "BMW X5 (F15)",
    "BMW X5",
    "Unul dintre cele mai căutate SUV-uri premium SH în România. Atenție: xDrive25d (218 CP) e chiar la limita legală datorită greutății de 2,1 tone, dar xDrive30d/40d depășesc pragul!",
    "Surpriză legală: X5 25d (2.0 diesel 218 CP la 2.115 kg) are 0,0757 kW/kg (zonă de amendă!), iar 30d/40d sunt în zona de suspendare 90 zile.",
    [
      "Confort premium și cutie ZF 8 trepte excelentă"
    ],
    [
      "Nicio motorizare sub 0,075 kW/kg (25d e 0,0757 — amendă!)",
      "Întreținere și asigurare scumpe"
    ],
    [
      [
        "xdrive25d-218",
        "xDrive25d 218 CP",
        "N47D20",
        "diesel",
        1995,
        160,
        218,
        2115,
        "Automată 8",
        "AWD",
        "Euro 6",
        5.8,
        154,
        23500,
        "2013–2015",
        [
          78,
          56,
          78,
          54
        ],
        "0,0757 kW/kg — chiar peste prag (amendă fără suspendare)! Verifică CIV exact."
      ],
      [
        "xdrive30d-258",
        "xDrive30d 258 CP",
        "N57D30",
        "diesel",
        2993,
        190,
        258,
        2145,
        "Automată 8",
        "AWD",
        "Euro 6",
        6.2,
        164,
        27900,
        "2013–2018",
        [
          92,
          68,
          74,
          48
        ],
        "0,0886 kW/kg — interzis (suspendare 90 zile)."
      ],
      [
        "xdrive40d-313",
        "xDrive40d 313 CP",
        "N57D30",
        "diesel",
        2993,
        230,
        313,
        2185,
        "Automată 8",
        "AWD",
        "Euro 6",
        6.4,
        169,
        31500,
        "2014–2018",
        [
          86,
          64,
          72,
          42
        ],
        "0,1053 kW/kg — interzis (suspendare 90 zile)."
      ]
    ]
  ],
  [
    "bmw-z4-e89",
    "bmw",
    "Z4 (E89)",
    "Generația II E89 (2009–2016)",
    2009,
    2016,
    "coupe",
    [
      4239,
      1790,
      1291,
      2496,
      310
    ],
    "BMW Z4 (E89)",
    "BMW Z4",
    "Roadster superb cu plafon hard-top retractabil. Chiar și versiunea de bază sDrive18i (156 CP) trece ușor de 0,075 kW/kg!",
    "0 motorizări legale: sDrive18i e în zona de amendă (0,0782), restul sunt suspendare 90 zile.",
    [
      "Design roadster de colecție cu plafon metalic"
    ],
    [
      "0 motorizări legale",
      "Doar 2 locuri și portbagaj mic cu plafonul coborât"
    ],
    [
      [
        "sdrive18i-156",
        "sDrive18i 156 CP",
        "N20B20",
        "benzina",
        1997,
        115,
        156,
        1470,
        "Manuală 6",
        "RWD",
        "Euro 5",
        6.8,
        159,
        16500,
        "2013–2016",
        [
          68,
          56,
          70,
          68
        ],
        "0,0782 kW/kg — zonă de amendă fără suspendare! Atenție la lanțul N20."
      ],
      [
        "sdrive20i-184",
        "sDrive20i 184 CP",
        "N20B20",
        "benzina",
        1997,
        135,
        184,
        1470,
        "Automată 8",
        "RWD",
        "Euro 5",
        6.8,
        159,
        18900,
        "2011–2016",
        [
          74,
          56,
          70,
          64
        ],
        "0,0918 kW/kg — interzis (suspendare 90 zile)."
      ],
      [
        "sdrive35i-306",
        "sDrive35i 306 CP",
        "N54B30",
        "benzina",
        2979,
        225,
        306,
        1580,
        "DKG 7",
        "RWD",
        "Euro 5",
        9,
        210,
        24500,
        "2009–2016",
        [
          70,
          52,
          46,
          53
        ],
        "0,1424 kW/kg — interzis (suspendare 90 zile)."
      ]
    ]
  ],
  [
    "bmw-i4",
    "bmw",
    "i4 (G26)",
    "Generația I G26 (2021–2026)",
    2021,
    2026,
    "sedan",
    [
      4783,
      1852,
      1448,
      2856,
      470
    ],
    "BMW i4",
    "BMW i4",
    "Gran Coupé 100% electric. eDrive35/eDrive40 au putere continuă P.2 de ~105 kW la ~2.100 kg (legal!), pe când M50 (544 CP vârf) depășește pragul!",
    "Verifică exact rubrica P.2 pe CIV: eDrive40 are ~105 kW continuu (0,0494 kW/kg), M50 are ~190 kW continuu (0,0858 — interzis)!",
    [
      "Calitate BMW și conducere silențioasă",
      "eDrive40 intră sub limită pe P.2 continuu"
    ],
    [
      "Preț ridicat (42.000–65.000 €)",
      "M50 depășește pragul de suspendare"
    ],
    [
      [
        "edrive40-340",
        "i4 eDrive40 (340 CP vârf)",
        "HA0001N0",
        "electric",
        0,
        105,
        340,
        2125,
        "Automată 1",
        "RWD",
        "Electric",
        16.8,
        0,
        44500,
        "2021–2026",
        [
          78,
          82,
          86,
          27
        ],
        "P.2 continuu 30 min: 105 kW (143 CP) la 2.125 kg = 0,0494 kW/kg (vârf 250 kW / 340 CP). Verifică exact CIV!",
        250
      ],
      [
        "m50-544",
        "i4 M50 AWD (544 CP vârf)",
        "Dual EV",
        "electric",
        0,
        190,
        544,
        2215,
        "Automată 1",
        "AWD",
        "Electric",
        19.2,
        0,
        58000,
        "2021–2026",
        [
          76,
          80,
          76,
          19
        ],
        "P.2 continuu ~190 kW (258 CP) = 0,0858 kW/kg — interzis (suspendare 90 zile)!",
        400
      ]
    ]
  ],
  [
    "audi-q7-4m",
    "audi",
    "Q7 (4M)",
    "Generația II 4M (2015–2026)",
    2015,
    2026,
    "suv",
    [
      5063,
      1970,
      1741,
      2994,
      770
    ],
    "Audi Q7",
    "Audi Q7",
    "SUV mare de 7 locuri ultra-confortabil. Varianta 45 TDI (231 CP la 2.165 kg) intră în zona de amendă (0,0785), iar 50 TDI/SQ7 sunt interzise cu suspendare.",
    "0 motorizări legale + dimensiuni de peste 5 metri.",
    [
      "Confort și spațiu uriaș (7 locuri)"
    ],
    [
      "0 motorizări legale",
      "Lungime 5,06 m și impozit 3.0 l"
    ],
    [
      [
        "45-tdi-231",
        "45 TDI Quattro 231",
        "DHXC",
        "diesel",
        2967,
        170,
        231,
        2165,
        "Automată 8",
        "AWD",
        "Euro 6",
        7.1,
        186,
        44000,
        "2018–2024",
        [
          82,
          70,
          65,
          28
        ],
        "0,0785 kW/kg — zonă de amendă fără suspendare!"
      ],
      [
        "50-tdi-286",
        "50 TDI Quattro 286",
        "DHXA",
        "diesel",
        2967,
        210,
        286,
        2185,
        "Automată 8",
        "AWD",
        "Euro 6",
        7.4,
        194,
        52000,
        "2018–2025",
        [
          88,
          70,
          62,
          22
        ],
        "0,0961 kW/kg — interzis (suspendare 90 zile)."
      ]
    ]
  ],
  [
    "land-rover-freelander-2",
    "land-rover",
    "Freelander 2",
    "Generația II (2006–2014)",
    2006,
    2014,
    "suv",
    [
      4500,
      1910,
      1740,
      2660,
      405
    ],
    "Land Rover Freelander 2",
    "Land Rover Freelander",
    "Cel mai onest Land Rover SH datorită dieselului 2.2 TD4 (origine PSA/Ford, mult mai fiabil decât Ingenium!), legal datorită greutății (~1.770 kg).",
    "2.2 TD4 150 CP e 100% legal (0,0620 kW/kg) și mult mai fiabil decât Range Rover Evoque / Discovery Sport cu motor Ingenium!",
    [
      "2.2 TD4 150 CP legal și capabil în off-road",
      "Preț SH accesibil (~8.200 €)"
    ],
    [
      "Impozit de 2.2 l și diferențial spate Haldex de verificat",
      "Consum ~7,5–8 l"
    ],
    [
      [
        "22-td4-150",
        "2.2 TD4 150 4x4",
        "DW12",
        "diesel",
        2179,
        110,
        150,
        1775,
        "Manuală 6",
        "AWD",
        "Euro 5",
        6.6,
        174,
        8200,
        "2010–2014",
        [
          74,
          64,
          72,
          83
        ],
        "Legal (0,0620 kW/kg); singurul Land Rover SH cu fiabilitate decentă."
      ],
      [
        "22-sd4-190",
        "2.2 SD4 190 4x4",
        "DW12",
        "diesel",
        2179,
        140,
        190,
        1805,
        "Automată 6",
        "AWD",
        "Euro 5",
        7,
        185,
        9600,
        "2010–2014",
        [
          72,
          62,
          68,
          80
        ],
        "0,0776 kW/kg — zonă de amendă fără suspendare."
      ]
    ]
  ],
  [
    "land-rover-discovery-sport",
    "land-rover",
    "Discovery Sport",
    "Generația I L550 (2015–2026)",
    2015,
    2026,
    "suv",
    [
      4597,
      1904,
      1727,
      2741,
      689
    ],
    "Land Rover Discovery Sport",
    "Land Rover Discovery Sport",
    "SUV premium arătos, dar motorul 2.0d Ingenium (2015–2020) are una dintre cele mai slabe reputații de fiabilitate din Europa (lanț distribuție, diluare ulei, turbină, DPF)!",
    "Deși 2.0 TD4 150 CP e legal (0,0620 kW/kg), fiabilitatea slabă a motorului 2.0d Ingenium (38/100) îl face un risc financiar uriaș.",
    [
      "Design atrăgător și opțiune 5+2 locuri",
      "Versiunea 150 CP intră legală sub 0,075 kW/kg"
    ],
    [
      "Motorul 2.0d Ingenium (2015–2020) suferă des de lanț rupt și motor distrus (~38/100)",
      "Electronica capricioasă"
    ],
    [
      [
        "20-td4-150",
        "2.0 TD4 Ingenium 150",
        "AJ200D",
        "diesel",
        1999,
        110,
        150,
        1775,
        "Manuală 6",
        "AWD",
        "Euro 6",
        5.3,
        139,
        15800,
        "2015–2020",
        [
          72,
          38,
          83,
          70
        ],
        "Legal (0,0620 kW/kg), dar risc extrem de lanț distribuție / turbină pe Ingenium!"
      ],
      [
        "20-td4-180",
        "2.0 TD4 Ingenium 180",
        "AJ200D",
        "diesel",
        1999,
        132,
        180,
        1863,
        "Automată 9",
        "AWD",
        "Euro 6",
        5.5,
        144,
        17900,
        "2015–2020",
        [
          78,
          38,
          81,
          66
        ],
        "Legal (0,0709 kW/kg), dar aceleași probleme grave Ingenium + cutie ZF 9 trepte smucită."
      ]
    ]
  ],
  [
    "land-rover-evoque-1",
    "land-rover",
    "Range Rover Evoque I",
    "Generația I L538 (2011–2018)",
    2011,
    2018,
    "suv",
    [
      4370,
      1900,
      1635,
      2660,
      575
    ],
    "Range Rover Evoque",
    "Range Rover Evoque",
    "Unul dintre cele mai dorite SUV-uri de către tinerii din România datorită designului. Versiunea 2.2 TD4 (2011–2015) e acceptabilă, dar 2.0d Ingenium (2015–2018) are fiabilitate foarte slabă!",
    "2.2 eD4 / TD4 150 CP și 2.0 TD4 150 CP sunt legale, dar dacă vrei Evoque caută 2.2 diesel (2012–2015), NU 2.0 Ingenium!",
    [
      "Design fashion iconic",
      "Variantele de 150 CP sunt legale (0,064–0,068 kW/kg)"
    ],
    [
      "Fiabilitate slabă pe 2.0d Ingenium (2015+) și electrică (~42/100)",
      "Vizibilitate spate foarte redusă"
    ],
    [
      [
        "22-td4-150",
        "2.2 TD4 150 4x4",
        "DW12",
        "diesel",
        2179,
        110,
        150,
        1670,
        "Manuală 6",
        "AWD",
        "Euro 5",
        5.7,
        149,
        13900,
        "2011–2015",
        [
          86,
          58,
          80,
          74
        ],
        "Legal (0,0659 kW/kg) și clar mai fiabil decât 2.0 Ingenium."
      ],
      [
        "20-td4-150",
        "2.0 TD4 Ingenium 150",
        "AJ200D",
        "diesel",
        1999,
        110,
        150,
        1674,
        "Automată 9",
        "AWD",
        "Euro 6",
        5.1,
        134,
        15900,
        "2015–2018",
        [
          84,
          40,
          85,
          70
        ],
        "Legal (0,0657 kW/kg), dar risc mare de lanț distribuție și turbină pe Ingenium!"
      ],
      [
        "20-td4-180",
        "2.0 TD4 Ingenium 180",
        "AJ200D",
        "diesel",
        1999,
        132,
        180,
        1745,
        "Automată 9",
        "AWD",
        "Euro 6",
        5.3,
        139,
        17500,
        "2015–2018",
        [
          82,
          40,
          83,
          66
        ],
        "0,0756 kW/kg — zonă de amendă + probleme Ingenium!"
      ]
    ]
  ],
  [
    "land-rover-velar",
    "land-rover",
    "Range Rover Velar",
    "Generația I L560 (2017–2026)",
    2017,
    2026,
    "suv",
    [
      4797,
      1930,
      1665,
      2874,
      558
    ],
    "Range Rover Velar",
    "Range Rover Velar",
    "Design minimalist premiat mondial, dar constant în coada clasamentelor europene de fiabilitate (motoare Ingenium 2.0d + ecrane/electronică).",
    "Chiar dacă D180 intră la limită legal (0,0722 kW/kg), fiabilitatea scăzută (40/100) și costurile de service sunt mari.",
    [
      "Unul dintre cele mai frumoase SUV-uri moderne"
    ],
    [
      "Fiabilitate slabă în toate studiile (40/100)",
      "D240 / D300 depășesc pragul legal"
    ],
    [
      [
        "d180-180",
        "2.0 D180 AWD 180",
        "AJ200D",
        "diesel",
        1999,
        132,
        180,
        1829,
        "Automată 8",
        "AWD",
        "Euro 6",
        5.8,
        152,
        31500,
        "2017–2020",
        [
          80,
          40,
          78,
          42
        ],
        "Legal (0,0722 kW/kg), dar fiabilitate slabă pe 2.0d Ingenium și electrică."
      ],
      [
        "d300-300",
        "3.0 V6 D300 AWD 300",
        "TDV6",
        "diesel",
        2993,
        221,
        300,
        1959,
        "Automată 8",
        "AWD",
        "Euro 6",
        6.8,
        179,
        39500,
        "2017–2020",
        [
          78,
          44,
          68,
          32
        ],
        "0,1128 kW/kg — interzis (suspendare 90 zile) + arbore cotit sensibil pe V6."
      ]
    ]
  ],
  [
    "jaguar-xe",
    "jaguar",
    "XE (X760)",
    "Generația I X760 (2015–2024)",
    2015,
    2024,
    "sedan",
    [
      4672,
      1850,
      1416,
      2835,
      455
    ],
    "Jaguar XE",
    "Jaguar XE",
    "Berlină sportivă britanică foarte ieftină SH (~13.500 €) exact din cauza problemelor notorii ale motorului 2.0d Ingenium!",
    "2.0d 163 CP e chiar la limită legală (0,0748 kW/kg!), dar motorul 2.0d Ingenium (fiabilitate 38/100) are costuri uriașe de reparație.",
    [
      "Șasiu agil din aluminiu și preț SH mic"
    ],
    [
      "Motorul 2.0d Ingenium are probleme grave cu lanțul și turbina (~38/100)",
      "2.0d 180 CP și 2.0T depășesc pragul"
    ],
    [
      [
        "20d-163",
        "2.0d E-Performance 163",
        "AJ200D",
        "diesel",
        1999,
        120,
        163,
        1605,
        "Automată 8",
        "RWD",
        "Euro 6",
        4.5,
        118,
        12900,
        "2015–2019",
        [
          68,
          38,
          91,
          76
        ],
        "0,0748 kW/kg (legal la limită!), dar risc ridicat de lanț distribuție pe Ingenium!"
      ],
      [
        "20d-180",
        "2.0d 180 CP",
        "AJ200D",
        "diesel",
        1999,
        132,
        180,
        1625,
        "Automată 8",
        "RWD",
        "Euro 6",
        4.7,
        124,
        14200,
        "2015–2020",
        [
          72,
          38,
          89,
          73
        ],
        "0,0812 kW/kg (amendă fără suspendare) + probleme Ingenium."
      ]
    ]
  ],
  [
    "jaguar-f-pace",
    "jaguar",
    "F-Pace",
    "Generația I X761 (2016–2026)",
    2016,
    2026,
    "suv",
    [
      4731,
      1936,
      1652,
      2874,
      650
    ],
    "Jaguar F-Pace",
    "Jaguar F-Pace",
    "SUV sportiv arătos de la Jaguar, afectat din păcate pe versiunile 2016–2020 de același motor 2.0d Ingenium sensibil.",
    "2.0d 180 CP intră legal (0,0723 kW/kg) datorită masei, dar verifică riguros lanțul și istoricul motorului Ingenium!",
    [
      "Design dinamic și spațiu bun",
      "2.0d 180 CP este legal pe talon"
    ],
    [
      "Fiabilitate slabă pe 2.0d Ingenium 2016–2020 (~42/100)",
      "Electronică infotainment sensibilă"
    ],
    [
      [
        "20d-180",
        "2.0d AWD 180 CP",
        "AJ200D",
        "diesel",
        1999,
        132,
        180,
        1825,
        "Automată 8",
        "AWD",
        "Euro 6",
        5.5,
        144,
        21500,
        "2016–2020",
        [
          78,
          42,
          81,
          58
        ],
        "Legal (0,0723 kW/kg), dar atenție mare la distribuția Ingenium."
      ],
      [
        "30d-300",
        "3.0 V6 Diesel 300",
        "306DT",
        "diesel",
        2993,
        221,
        300,
        1950,
        "Automată 8",
        "AWD",
        "Euro 6",
        6.2,
        163,
        27500,
        "2016–2020",
        [
          74,
          46,
          74,
          48
        ],
        "0,1133 kW/kg — interzis (suspendare 90 zile)."
      ]
    ]
  ],
  [
    "alfa-romeo-giulia",
    "alfa-romeo",
    "Giulia (952)",
    "Generația I 952 (2016–2026)",
    2016,
    2026,
    "sedan",
    [
      4643,
      1860,
      1436,
      2820,
      480
    ],
    "Alfa Romeo Giulia (952)",
    "Alfa Romeo Giulia",
    "Cea mai plăcută berlină de condus din clasa medie! Versiunea 2.2 Diesel 150 CP e chiar la limita legală (0,0756 → amendă, 136 CP e legală!), iar 2.0T și Quadrifoglio sunt interzise.",
    "Doar versiunea rară 2.2D 136 CP intră sub 0,075 kW/kg; 150/160 CP intră în zona de amendă, iar 2.0T 200/280 CP și QV 510 CP sunt interzise.",
    [
      "Direcție și șasiu de referință absolută",
      "2.2D 136 CP e legal (0,0687 kW/kg)"
    ],
    [
      "Fiabilitate electronică medie (~56/100), atenție la releu pompă/baterie",
      "Versiunile 150–510 CP depășesc pragul"
    ],
    [
      [
        "22d-136",
        "2.2 JTDM 136 CP",
        "55268532",
        "diesel",
        2143,
        100,
        136,
        1455,
        "Automată 8",
        "RWD",
        "Euro 6",
        4.6,
        121,
        17900,
        "2016–2019",
        [
          64,
          58,
          90,
          66
        ],
        "Legal (0,0687 kW/kg) — singura Giulia sub 0,075 kW/kg!"
      ],
      [
        "22d-150",
        "2.2 JTDM 150 CP",
        "55268532",
        "diesel",
        2143,
        110,
        150,
        1455,
        "Automată 8",
        "RWD",
        "Euro 6",
        4.7,
        124,
        18900,
        "2016–2019",
        [
          76,
          58,
          89,
          64
        ],
        "0,0756 kW/kg — chiar peste limită (amendă fără suspendare)!"
      ],
      [
        "20t-280",
        "2.0 Turbo Veloce 280",
        "55273835",
        "benzina",
        1995,
        206,
        280,
        1530,
        "Automată 8",
        "AWD",
        "Euro 6",
        7.6,
        173,
        27900,
        "2017–2026",
        [
          80,
          62,
          60,
          48
        ],
        "0,1346 kW/kg — interzis (suspendare 90 zile)."
      ],
      [
        "qv-510",
        "2.9 V6 Quadrifoglio 510",
        "690T",
        "benzina",
        2891,
        375,
        510,
        1620,
        "Automată 8",
        "RWD",
        "Euro 6",
        10.1,
        229,
        62000,
        "2016–2025",
        [
          84,
          50,
          34,
          18
        ],
        "0,2315 kW/kg — interzis (suspendare 90 zile)."
      ]
    ]
  ],
  [
    "alfa-romeo-stelvio",
    "alfa-romeo",
    "Stelvio",
    "Generația I 949 (2017–2026)",
    2017,
    2026,
    "suv",
    [
      4687,
      1903,
      1671,
      2818,
      525
    ],
    "Alfa Romeo Stelvio",
    "Alfa Romeo Stelvio",
    "SUV italian cu comportament de sportivă. Datorită greutății (~1.660 kg), 2.2D 160 CP intră legal (0,0711 kW/kg!), pe când 210 CP și 2.0T 280 CP sunt interzise.",
    "2.2D 160 CP e legal (0,0711 kW/kg), dar variantele 210 CP / 280 CP / QV sunt interzise.",
    [
      "Cel mai agil SUV din clasa medie",
      "2.2D 160 CP intră sub limită"
    ],
    [
      "Electronică mai sensibilă decât la rivalii japonezi",
      "Costuri premium de piese"
    ],
    [
      [
        "22d-160",
        "2.2 JTDM 160 RWD",
        "55283099",
        "diesel",
        2143,
        118,
        160,
        1660,
        "Automată 8",
        "RWD",
        "Euro 6",
        5.4,
        142,
        22900,
        "2018–2023",
        [
          70,
          58,
          82,
          55
        ],
        "Legal (0,0711 kW/kg)!"
      ],
      [
        "22d-210",
        "2.2 JTDM Q4 210",
        "55283099",
        "diesel",
        2143,
        154,
        209,
        1745,
        "Automată 8",
        "AWD",
        "Euro 6",
        6,
        158,
        26500,
        "2017–2025",
        [
          80,
          58,
          76,
          50
        ],
        "0,0883 kW/kg — interzis (suspendare 90 zile)."
      ],
      [
        "20t-280",
        "2.0 Turbo Q4 280",
        "55273835",
        "benzina",
        1995,
        206,
        280,
        1735,
        "Automată 8",
        "AWD",
        "Euro 6",
        8.5,
        195,
        31000,
        "2017–2026",
        [
          78,
          62,
          50,
          42
        ],
        "0,1187 kW/kg — interzis (suspendare 90 zile)."
      ]
    ]
  ],
  [
    "lexus-nx-300h",
    "lexus",
    "NX 300h / 350h",
    "Generația I & II (2014–2026)",
    2014,
    2026,
    "suv",
    [
      4660,
      1865,
      1660,
      2690,
      545
    ],
    "Lexus NX",
    "Lexus NX",
    "SUV premium hibrid ultra-fiabil (95/100!). NX 300h are motor termic 114 kW (155 CP) la 1.785 kg → 0,0639 kW/kg (100% LEGAL pe P.2 termic!).",
    "Unul dintre cele mai fiabile SUV-uri premium pe care un începător le poate conduce legal (NX 300h = 0,0639 kW/kg pe P.2)!",
    [
      "Fiabilitate excepțională Lexus (95/100)",
      "NX 300h intră confortabil sub 0,075 kW/kg"
    ],
    [
      "Impozit 2.5 l",
      "Preț SH ridicat (22.000–45.000 €)"
    ],
    [
      [
        "300h-197",
        "NX 300h Hybrid (197 CP sistem)",
        "2AR-FXE",
        "hibrid",
        2494,
        114,
        197,
        1785,
        "e-CVT",
        "AWD",
        "Euro 6",
        6.1,
        121,
        24500,
        "2014–2021",
        [
          82,
          95,
          80,
          53
        ],
        "În talon (P.2) apare motorul termic 114 kW (155 CP) la 1.785 kg = 0,0639 kW/kg (sistem combinat 145 kW / 197 CP). Verifică rubrica P.2 în CIV!",
        145
      ],
      [
        "350h-244",
        "NX 350h Hybrid (244 CP sistem)",
        "A25A-FXS",
        "hibrid",
        2487,
        140,
        244,
        1790,
        "e-CVT",
        "AWD",
        "Euro 6",
        6,
        135,
        46500,
        "2021–2026",
        [
          80,
          94,
          81,
          26
        ],
        "P.2 termic 140 kW (190 CP) la 1.790 kg = 0,0782 kW/kg (zonă amendă; sistem combinat 179 kW / 244 CP).",
        179
      ]
    ]
  ],
  [
    "jeep-grand-cherokee-wk2",
    "jeep",
    "Grand Cherokee (WK2)",
    "Generația IV WK2 (2011–2021)",
    2011,
    2021,
    "suv",
    [
      4828,
      1943,
      1781,
      2915,
      782
    ],
    "Jeep Grand Cherokee (WK2)",
    "Jeep Grand Cherokee",
    "SUV american masiv cu diesel 3.0 V6 VM Motori (190/250 CP). Versiunea 190 CP e legală la 2,4 tone, dar 250 CP depășește pragul și fiabilitatea e modestă (~48/100).",
    "3.0 CRD 190 CP intră legal datorită celor 2,4 tone, dar impozitul de 3.0 și fiabilitatea motorului VM (arbore/răcitor) îl fac costisitor.",
    [
      "Prezență masivă și capabilități 4x4"
    ],
    [
      "Fiabilitate modestă (~48/100) pe 3.0 CRD VM Motori și suspensie pneumatică",
      "Impozit 3.0 și dimensiuni mari"
    ],
    [
      [
        "30-crd-190",
        "3.0 V6 CRD 190",
        "EXF",
        "diesel",
        2987,
        140,
        190,
        2360,
        "Automată 8",
        "AWD",
        "Euro 5",
        7.5,
        198,
        17900,
        "2013–2018",
        [
          72,
          48,
          60,
          66
        ],
        "Legal (0,0593 kW/kg) la 2,36 tone; fiabilitate sensibilă pe 3.0 VM."
      ],
      [
        "30-crd-250",
        "3.0 V6 CRD 250",
        "EXF",
        "diesel",
        2987,
        184,
        250,
        2403,
        "Automată 8",
        "AWD",
        "Euro 6",
        7.5,
        198,
        22500,
        "2014–2021",
        [
          78,
          46,
          60,
          56
        ],
        "0,0766 kW/kg — zonă de amendă fără suspendare!"
      ]
    ]
  ],
  [
    "jeep-wrangler-jl",
    "jeep",
    "Wrangler (JL)",
    "Generația IV JL (2018–2026)",
    2018,
    2026,
    "suv",
    [
      4882,
      1894,
      1838,
      3008,
      548
    ],
    "Jeep Wrangler (JL)",
    "Jeep Wrangler",
    "Off-roaderul absolut cu plafon și uși detașabile. 2.2 CRD 200 CP e legal datorită celor 2,1 tone, pe când 2.0T 272 CP depășește limita.",
    "Unic ca stil, dar zgomotos și neprietenos la drum lung; 2.2 CRD 200 CP intră legal (0,0700 kW/kg).",
    [
      "Capabilități off-road imbatabile și design iconic"
    ],
    [
      "Fiabilitate sub medie (~54/100)",
      "Manevrabilitate și confort rutier modeste"
    ],
    [
      [
        "22-crd-200",
        "2.2 CRD 200 4x4 (Unlimited)",
        "EBS",
        "diesel",
        2143,
        147,
        200,
        2100,
        "Automată 8",
        "AWD",
        "Euro 6",
        7.9,
        209,
        39500,
        "2018–2021",
        [
          74,
          54,
          56,
          32
        ],
        "Legal (0,0700 kW/kg) datorită greutății de 2,1 tone."
      ],
      [
        "20t-272",
        "2.0 Turbo 272 4x4",
        "EC1",
        "benzina",
        1995,
        200,
        272,
        2020,
        "Automată 8",
        "AWD",
        "Euro 6",
        10.6,
        240,
        46500,
        "2019–2026",
        [
          76,
          56,
          32,
          26
        ],
        "0,0990 kW/kg — interzis (suspendare 90 zile)."
      ]
    ]
  ],
  [
    "infiniti-q50",
    "infiniti",
    "Q50",
    "Generația I (2013–2019)",
    2013,
    2019,
    "sedan",
    [
      4790,
      1820,
      1445,
      2850,
      500
    ],
    "Infiniti Q50",
    "Infiniti Q50",
    "Berlină premium japoneză cu motor Mercedes 2.2d (170 CP) și design sportiv, dar marca s-a retras din Europa în 2020.",
    "2.2d 170 CP intră legal (0,0742 kW/kg!), dar piesele de caroserie sunt rare după retragerea Infiniti din Europa.",
    [
      "Design agresiv și motor Mercedes OM651 2.2d cunoscut"
    ],
    [
      "Brand retras din Europa — piese caroserie rare",
      "2.2d e chiar la limită (0,0742 — verifică CIV!)"
    ],
    [
      [
        "22d-170",
        "2.2d 170 CP",
        "OM651",
        "diesel",
        2143,
        125,
        170,
        1685,
        "Automată 7",
        "RWD",
        "Euro 6",
        4.9,
        128,
        13900,
        "2014–2019",
        [
          64,
          68,
          88,
          74
        ],
        "Legal la limită (0,0742 kW/kg) — verifică masa proprie exactă pe talon!"
      ],
      [
        "35h-364",
        "3.5 V6 Hybrid 364",
        "VQ35HR",
        "hibrid",
        3498,
        225,
        364,
        1825,
        "Automată 7",
        "AWD",
        "Euro 6",
        6.8,
        159,
        17900,
        "2014–2019",
        [
          60,
          74,
          70,
          66
        ],
        "0,1233 kW/kg — interzis (suspendare 90 zile).",
        268
      ]
    ]
  ],
  [
    "polestar-2",
    "polestar",
    "2",
    "Generația I (2020–2026)",
    2020,
    2026,
    "sedan",
    [
      4606,
      1859,
      1479,
      2735,
      405
    ],
    "Polestar 2",
    "Polestar 2",
    "Fastback electric dezvoltat de Volvo/Geely. Single Motor are P.2 continuu ~105 kW la 1.994 kg (legal!), Dual Motor depășește pragul.",
    "Single Motor intră legal pe P.2 continuu (0,0527 kW/kg), Dual Motor e peste limită.",
    [
      "Calitate suedeză și Android Automotive nativ"
    ],
    [
      "Service oficial limitat în România",
      "Dual Motor e peste limită"
    ],
    [
      [
        "single-272",
        "Single Motor (272 CP vârf)",
        "EV RWD",
        "electric",
        0,
        105,
        272,
        1994,
        "Automată 1",
        "RWD",
        "Electric",
        16.5,
        0,
        31500,
        "2021–2026",
        [
          64,
          74,
          86,
          42
        ],
        "P.2 continuu 30 min: 105 kW (143 CP) la 1.994 kg = 0,0527 kW/kg (vârf 200 kW / 272 CP). Verifică exact CIV!",
        200
      ],
      [
        "dual-421",
        "Dual Motor AWD (421 CP vârf)",
        "EV AWD",
        "electric",
        0,
        190,
        421,
        2108,
        "Automată 1",
        "AWD",
        "Electric",
        18.6,
        0,
        36500,
        "2021–2026",
        [
          66,
          72,
          78,
          35
        ],
        "P.2 continuu ~190 kW (258 CP) = 0,0901 kW/kg — interzis (suspendare 90 zile)!",
        310
      ]
    ]
  ],
  [
    "byd-seal",
    "byd",
    "Seal",
    "Generația I (2023–2026)",
    2023,
    2026,
    "sedan",
    [
      4800,
      1875,
      1460,
      2920,
      400
    ],
    "BYD Seal",
    "BYD Seal",
    "Rivalul direct al lui Tesla Model 3, în topul vânzărilor de EV-uri noi în România în 2026. Design RWD are P.2 ~95 kW (legal!), Excellence AWD (530 CP vârf) depășește limita.",
    "Verifică exact rubrica P.2 pe CIV: versiunea RWD e legală (~0,046 kW/kg), Excellence AWD e interzisă.",
    [
      "Baterie Blade LFP foarte sigură și dotări bogate"
    ],
    [
      "Rețea service încă în dezvoltare în România",
      "Versiunea AWD depășește limita"
    ],
    [
      [
        "design-rwd-313",
        "Design RWD (313 CP vârf)",
        "EV RWD",
        "electric",
        0,
        95,
        313,
        2055,
        "Automată 1",
        "RWD",
        "Electric",
        16.6,
        0,
        41500,
        "2023–2026",
        [
          74,
          78,
          86,
          30
        ],
        "P.2 continuu 30 min: ~95 kW (129 CP) la 2.055 kg = 0,0462 kW/kg (vârf 230 kW / 313 CP). Verifică exact CIV!",
        230
      ],
      [
        "excellence-awd-530",
        "Excellence AWD (530 CP vârf)",
        "EV AWD",
        "electric",
        0,
        195,
        530,
        2185,
        "Automată 1",
        "AWD",
        "Electric",
        18.2,
        0,
        46900,
        "2023–2026",
        [
          72,
          76,
          80,
          26
        ],
        "P.2 continuu ~195 kW (265 CP) = 0,0892 kW/kg — interzis (suspendare 90 zile)!",
        390
      ]
    ]
  ],
  [
    "omoda-5",
    "omoda",
    "Omoda 5",
    "Generația I (2024–2026)",
    2024,
    2026,
    "suv",
    [
      4400,
      1830,
      1588,
      2630,
      378
    ],
    "Chery Omoda 5",
    "Chery Omoda 5",
    "Crossover modern nou intrat puternic pe piața din România în 2025–2026: dotări foarte bogate la ~25.000 €. Varianta 1.6T 147 CP e chiar legală (0,0728 kW/kg)!",
    "1.6 T-GDI 147 CP (varianta EU Euro 6e) și Omoda E5 Electric sunt legale — verifică greutatea din CIV (0,0728 kW/kg e aproape de prag)!",
    [
      "Dotări bogate și garanție mare la ~25.000 € nou",
      "Atât 1.6T 147 CP cât și E5 EV sunt legale"
    ],
    [
      "Fiabilitate pe termen lung încă netestată în Europa (~68/100)",
      "Valoare de revânzare incertă"
    ],
    [
      [
        "16-tgdi-147",
        "1.6 T-GDI 147 DCT",
        "SQRF4J16",
        "benzina",
        1598,
        108,
        147,
        1484,
        "DCT 7",
        "FWD",
        "Euro 6",
        7.4,
        170,
        25500,
        "2024–2026",
        [
          70,
          68,
          64,
          51
        ],
        "Legal la limită (0,0728 kW/kg) — verifică exact talonul!"
      ],
      [
        "e5-204",
        "Omoda E5 Electric (204 CP vârf)",
        "EV FWD",
        "electric",
        0,
        65,
        204,
        1710,
        "Automată 1",
        "FWD",
        "Electric",
        15.5,
        0,
        32900,
        "2024–2026",
        [
          66,
          70,
          90,
          40
        ],
        "P.2 continuu 30 min: ~65 kW (88 CP) la 1.710 kg = 0,0380 kW/kg (vârf 150 kW / 204 CP). Verifică CIV!",
        150
      ]
    ]
  ],
  [
    "chery-tiggo-7-pro",
    "chery",
    "Tiggo 7 Pro",
    "Generația II (2024–2026)",
    2024,
    2026,
    "suv",
    [
      4500,
      1842,
      1705,
      2670,
      475
    ],
    "Chery Tiggo 7",
    "Chery Tiggo 7",
    "SUV familial chinezesc accesibil nou (~27.000 €) cu 1.6 T-GDI 147 CP — legal pe talon datorită masei de ~1.540 kg.",
    "Spațios, nou cu garanție și legal (0,0701 kW/kg), dar brand nou pe piața europeană.",
    [
      "Spațiu bun și garanție lungă la preț competitiv",
      "Legal (0,0701 kW/kg)"
    ],
    [
      "Fiabilitate pe termen lung necunoscută (~66/100)",
      "Consum urban destul de mare"
    ],
    [
      [
        "16-tgdi-147",
        "1.6 T-GDI 147 DCT",
        "SQRF4J16",
        "benzina",
        1598,
        108,
        147,
        1540,
        "DCT 7",
        "FWD",
        "Euro 6",
        7.8,
        178,
        26900,
        "2024–2026",
        [
          64,
          66,
          60,
          49
        ],
        "Legal (0,0701 kW/kg) cu cutie automată DCT 7 trepte."
      ]
    ]
  ]
];
