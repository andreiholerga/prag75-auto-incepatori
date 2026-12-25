/**
 * Prag75 — Catalog modele auto Partea 1/3:
 * Dacia (14), Volkswagen (24), Škoda (16), Opel (18), Ford (16) = 88 modele.
 * Format compact expandat determinist în src/data/cars.js.
 */

export const MODELS_PART_1 = [
  // ═══════════════════════════════════════════════════════════════════════════
  // DACIA (14 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'dacia-logan-1', 'dacia', 'Logan I', 'Generația I (2004–2012)', 2004, 2012, 'sedan',
    [4250, 1740, 1525, 2630, 510], 'Dacia Logan (first generation)', 'Dacia Logan',
    'Mașina cu care au învățat să conducă generații întregi de români. Simplă mecanic, cu piese foarte ieftine și portbagaj mare.',
    'Cel mai ieftin mod de a-ți lua prima mașină funcțională cu întreținere de buzunar.',
    ['Piese extrem de ieftine la orice colț de stradă', 'Toate motoarele sunt 100% legale', 'Portbagaj mare de 510 litri'],
    ['Siguranță și izolare fonică modeste față de mașinile noi', 'Atenție la rugină pe aripi și praguri'],
    [
      ['14-mpi-75', '1.4 MPI 75', 'K7J', 'benzina', 1390, 55, 75, 975, 'Manuală 5', 'FWD', 'Euro 4', 6.8, 164, 2200, '2004–2010', [95, 90, 74, 99], 'Motor aspirat simplu și indestructibil, ideal pentru buget minim.'],
      ['14-mpi-gpl', '1.4 MPI + GPL 75', 'K7J GPL', 'gpl', 1390, 55, 75, 1020, 'Manuală 5', 'FWD', 'Euro 4', 8.2, 145, 2450, '2005–2010', [92, 88, 86, 98], 'Cost per kilometru minuscul pe GPL, ușor de întreținut oriunde.'],
      ['16-mpi-87', '1.6 MPI 87', 'K7M', 'benzina', 1598, 64, 87, 1025, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 175, 2600, '2004–2012', [88, 91, 70, 97], 'Ceva mai sprinten în afara orașului, rămâne comod sub limita legală.'],
      ['15-dci-70', '1.5 dCi 70', 'K9K', 'diesel', 1461, 50, 68, 1065, 'Manuală 5', 'FWD', 'Euro 4', 4.9, 125, 2750, '2005–2012', [84, 78, 92, 96], 'Consum foarte mic la drum lung; verifică injectoarele Delphi înainte de cumpărare.']
    ]
  ],
  [
    'dacia-logan-2', 'dacia', 'Logan II', 'Generația II (2012–2020)', 2012, 2020, 'sedan',
    [4346, 1733, 1517, 2634, 510], 'Dacia Logan (second generation)', 'Dacia Logan',
    'A doua generație a adus ESP standard, design mai curat și motorul economic 0.9 TCe cu GPL din fabrică. Foarte răspândită pe piața SH.',
    'O alegere echilibrată sub 6.500 € pentru cine vrea costuri mici și fiabilitate testată.',
    ['100% legală pe toate motorizările', 'Consum excelent pe 0.9 TCe GPL și 1.5 dCi', 'Întreținere foarte accesibilă'],
    ['Interior simplu din plastic tare', 'Direcție mai greoaie decât la Logan III'],
    [
      ['12-16v-75', '1.2 16V 75', 'D4F', 'benzina', 1149, 55, 75, 1050, 'Manuală 5', 'FWD', 'Euro 5', 6.1, 137, 4600, '2012–2016', [88, 90, 80, 95], 'Motor clasic în 4 cilindri fără turbină, foarte liniștit în oraș.'],
      ['10-sce-73', '1.0 SCe 73', 'B4D', 'benzina', 999, 54, 73, 1035, 'Manuală 5', 'FWD', 'Euro 6', 5.7, 120, 5600, '2017–2020', [84, 89, 83, 93], 'Euro 6 simplu, impozit minim, potrivit mai ales pentru oraș.'],
      ['09-tce-90-gpl', '0.9 TCe 90 GPL', 'H4Bt', 'gpl', 898, 66, 90, 1110, 'Manuală 5', 'FWD', 'Euro 6', 6.9, 110, 6200, '2013–2020', [96, 86, 92, 92], 'Cel mai căutat Logan II SH: distribuție pe lanț și cost mic cu GPL.'],
      ['15-dci-90', '1.5 dCi 90', 'K9K', 'diesel', 1461, 66, 90, 1145, 'Manuală 5', 'FWD', 'Euro 6', 4.3, 98, 6500, '2013–2020', [92, 87, 96, 91], 'Ideal dacă faci navetă lungă în afara orașului — consum sub 4,5 l/100km.']
    ]
  ],
  [
    'dacia-logan-3', 'dacia', 'Logan III', 'Generația III (2021–2026)', 2021, 2026, 'sedan',
    [4396, 1848, 1501, 2649, 528], 'Dacia Logan (third generation)', 'Dacia Logan',
    'Berlina modernă pe platformă Renault CMF-B, cu portbagaj uriaș de 528 litri și direcție ușoară. Toate motorizările, inclusiv cutia automată CVT, sunt legale.',
    'Super practică pentru prima mașină dacă vrei portbagaj mare, GPL din fabrică sau cutie automată accesibilă.',
    ['Portbagaj uriaș de 528 litri', 'Disponibilă cu GPL din fabrică sau cutie automată CVT', 'Toate motoarele sunt confortabil sub limita legală'],
    ['Vizibilitate spate mai redusă fără cameră', 'Plastice tari la interior'],
    [
      ['10-sce-65', '1.0 SCe 65', 'B4D', 'benzina', 999, 49, 65, 1068, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 121, 10900, '2021–2026', [80, 90, 84, 93], 'Motor aspirat simplu, gândit strict pentru condus calm în oraș.'],
      ['10-tce-90', '1.0 TCe 90', 'H4Dt', 'benzina', 999, 67, 90, 1118, 'Manuală 6', 'FWD', 'Euro 6', 5.5, 119, 12100, '2021–2026', [88, 86, 85, 90], 'Echilibrat în oraș și pe drum național, cu cutie în 6 trepte.'],
      ['10-eco-g-100', '1.0 ECO-G 100 GPL', 'H4Dt GPL', 'gpl', 999, 74, 100, 1162, 'Manuală 6', 'FWD', 'Euro 6', 6.8, 109, 12800, '2021–2026', [98, 87, 94, 90], 'Vedeta gamei Dacia: autonomie peste 1.200 km și cost redus la pompă.'],
      ['10-tce-90-cvt', '1.0 TCe 90 CVT', 'H4Dt CVT', 'benzina', 999, 67, 90, 1158, 'CVT', 'FWD', 'Euro 6', 6.0, 130, 13900, '2021–2026', [90, 84, 80, 86], 'Una dintre cele mai accesibile mașini moderne cu cutie automată.']
    ]
  ],
  [
    'dacia-sandero-1', 'dacia', 'Sandero I', 'Generația I (2008–2012)', 2008, 2012, 'hatchback',
    [4020, 1746, 1534, 2588, 320], 'Dacia Sandero (first generation)', 'Dacia Sandero',
    'Varianta hatchback a primului Logan: mai scurtă, mai ușor de parcat și la fel de simplă de reparat.',
    'O mașină de școală excelentă sub 3.000 €, fără electronice complicate.',
    ['Lungime de 4 metri — se parchează ușor', 'Mecanică simplă și piese ieftine', 'Toate motoarele sunt legale'],
    ['Dotări de bază reduse pe versiunile vechi', 'Izolare fonică slabă la peste 100 km/h'],
    [
      ['12-16v-75', '1.2 16V 75', 'D4F', 'benzina', 1149, 55, 75, 1030, 'Manuală 5', 'FWD', 'Euro 5', 6.2, 139, 2800, '2009–2012', [88, 89, 79, 98], 'Cel mai echilibrat motor pe Sandero I: taxe mici și fiabilitate bună.'],
      ['14-mpi-75', '1.4 MPI 75', 'K7J', 'benzina', 1390, 55, 75, 1030, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 165, 2500, '2008–2010', [86, 90, 72, 99], 'Motor foarte rezistent, acceptă ușor instalație GPL.'],
      ['15-dci-75', '1.5 dCi 75', 'K9K', 'diesel', 1461, 55, 75, 1095, 'Manuală 5', 'FWD', 'Euro 5', 4.6, 118, 3200, '2009–2012', [82, 82, 93, 96], 'Consum foarte bun pentru navetă zilnică.']
    ]
  ],
  [
    'dacia-sandero-2', 'dacia', 'Sandero II', 'Generația II (2012–2020)', 2012, 2020, 'hatchback',
    [4069, 1733, 1519, 2589, 320], 'Dacia Sandero (second generation)', 'Dacia Sandero',
    'Hatchback compact foarte popular pe piața second-hand, inclusiv în varianta înălțată Stepway care trece ușor peste borduri și gropi.',
    'Una dintre cele mai sigure alegeri între 4.800 € și 8.000 € pentru un șofer nou.',
    ['Versiunea Stepway are gardă la sol generoasă', 'Toate motorizările sunt legale', 'Se vinde rapid când vrei să faci upgrade'],
    ['Direcția hidraulică e puțin greoaie la parcare', 'Calitatea materialelor din cabină este modestă'],
    [
      ['12-16v-75', '1.2 16V 75', 'D4F', 'benzina', 1149, 55, 75, 1040, 'Manuală 5', 'FWD', 'Euro 5', 6.0, 135, 4900, '2012–2016', [88, 90, 81, 95], 'Simplu, fără turbină, costuri mici la revizie.'],
      ['09-tce-90', '0.9 TCe 90 Stepway', 'H4Bt', 'benzina', 898, 66, 90, 1098, 'Manuală 5', 'FWD', 'Euro 6', 5.6, 115, 6800, '2013–2020', [95, 86, 85, 91], 'Foarte căutat în versiunea Stepway; agil și legal.'],
      ['09-tce-90-gpl', '0.9 TCe 90 GPL', 'H4Bt GPL', 'gpl', 898, 66, 90, 1120, 'Manuală 5', 'FWD', 'Euro 6', 6.8, 108, 6900, '2015–2020', [94, 86, 93, 91], 'Costuri de combustibil la jumătate față de benzină pură.'],
      ['15-dci-90', '1.5 dCi 90', 'K9K', 'diesel', 1461, 66, 90, 1140, 'Manuală 5', 'FWD', 'Euro 6', 4.2, 98, 7100, '2013–2020', [90, 87, 96, 90], 'Consum foarte mic pentru drumuri extraurbane frecvente.']
    ]
  ],
  [
    'dacia-sandero-3', 'dacia', 'Sandero III', 'Generația III (2021–2026)', 2021, 2026, 'hatchback',
    [4088, 1848, 1499, 2604, 328], 'Dacia Sandero', 'Dacia Sandero',
    'Cel mai vândut hatchback nou din România și Europa, cu direcție ușoară, Apple CarPlay/Android Auto și costuri imbatabile de service.',
    'Alegerea nr. 1 pentru un începător cu buget pragmatic: ECO-G 100 cu GPL din fabrică bate aproape orice rival la costuri.',
    ['Toate motoarele sunt 100% legale', 'GPL omologat din fabrică pe ECO-G 100', 'Piese ieftine și valoare excelentă la revânzare'],
    ['Zgomot de vânt sesizabil pe autostradă', '1.0 SCe 65 e lent în depășiri'],
    [
      ['10-sce-65', '1.0 SCe 65', 'B4D', 'benzina', 999, 49, 65, 1044, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 121, 11200, '2021–2026', [82, 90, 84, 92], 'Aspirat fără turbină, potrivit strict pentru drumuri urbane.'],
      ['10-tce-90', '1.0 TCe 90', 'H4Dt', 'benzina', 999, 67, 90, 1112, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 120, 12400, '2021–2026', [91, 86, 84, 89], 'Echilibrat în oraș și în afară, cu impozit anual minim.'],
      ['10-eco-g-100', '1.0 ECO-G 100 GPL', 'H4Dt GPL', 'gpl', 999, 74, 100, 1152, 'Manuală 6', 'FWD', 'Euro 6', 6.7, 108, 12900, '2021–2026', [99, 87, 94, 89], 'Etalonul clasei pentru începători: GPL din fabrică și autonomie mare.'],
      ['10-tce-110', '1.0 TCe 110 Stepway', 'H5Dt', 'benzina', 999, 81, 110, 1168, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 125, 14800, '2022–2026', [87, 84, 82, 84], 'Cel mai vioi Sandero, cu gardă înaltă Stepway și 100% legal.']
    ]
  ],
  [
    'dacia-duster-1', 'dacia', 'Duster I', 'Generația I (2010–2017)', 2010, 2017, 'suv',
    [4315, 1822, 1625, 2673, 475], 'Dacia Duster (first generation)', 'Dacia Duster',
    'SUV-ul românesc care a cucerit Europa prin simplitate, suspensie confortabilă pe drumuri proaste și preț de achiziție accesibil.',
    'Ideal dacă vrei o poziție înaltă la volan și un SUV accesibil care nu se teme de gropi sau zăpadă.',
    ['Suspensie excelentă pe drumurile din România', 'Disponibil cu 4x4 real și piese ieftine', 'Majoritatea motoarelor sunt legale'],
    ['Interior spartan pe exemplarele pre-facelift (2010–2013)', '1.2 TCe 125 (2013–2017) necesită atenție la consumul de ulei'],
    [
      ['16-16v-105', '1.6 16V 105', 'K4M', 'benzina', 1598, 77, 105, 1160, 'Manuală 5', 'FWD', 'Euro 5', 7.5, 165, 6200, '2010–2015', [90, 92, 68, 92], 'Aspirat clasic foarte rezistent, excelent cu instalație GPL.'],
      ['16-sce-115', '1.6 SCe 115', 'H4M', 'benzina', 1598, 84, 115, 1210, 'Manuală 5', 'FWD', 'Euro 6', 6.9, 145, 7600, '2015–2017', [89, 91, 74, 89], 'Motor Nissan pe lanț, simplu și fiabil, legal pentru începători.'],
      ['15-dci-110', '1.5 dCi 110 4x4', 'K9K', 'diesel', 1461, 80, 110, 1320, 'Manuală 6', 'AWD', 'Euro 6', 5.2, 123, 8400, '2013–2017', [96, 86, 89, 87], 'Cel mai popular Duster I: 4x4 eficient, consum mic și legal.']
    ]
  ],
  [
    'dacia-duster', 'dacia', 'Duster II', 'Generația II (2018–2023)', 2018, 2023, 'suv',
    [4341, 1804, 1693, 2673, 445], 'Dacia Duster (second generation)', 'Dacia Duster',
    'Un salt major la confort, izolare fonică și siguranță față de prima generație. Cel mai căutat SUV accesibil din România.',
    'SUV-ul perfect pentru un începător care vrea vizibilitate bună, dar trebuie evitate versiunile 1.3 TCe 130/150 care depășesc pragul.',
    ['Poziție înaltă și confort excelent pe denivelări', 'ECO-G 100 GPL și 1.5 Blue dCi 115 sunt 100% legale', 'Valoare foarte bună la revânzare'],
    ['Versiunile 1.3 TCe 130 și 150 depășesc pragul legal', 'Portbagaj puțin mai mic pe 4x4'],
    [
      ['10-eco-g-100', '1.0 ECO-G 100 GPL', 'H4Dt GPL', 'gpl', 999, 74, 100, 1252, 'Manuală 6', 'FWD', 'Euro 6', 7.4, 126, 13400, '2020–2023', [97, 87, 90, 86], 'Cea mai rentabilă versiune de Duster II, 100% legală.'],
      ['15-dci-115', '1.5 Blue dCi 115', 'K9K', 'diesel', 1461, 85, 115, 1335, 'Manuală 6', 'FWD', 'Euro 6', 4.9, 126, 14600, '2018–2023', [95, 86, 91, 84], 'Consum redus și cuplu bun, se încadrează comod sub limită.'],
      ['16-sce-115', '1.6 SCe 115', 'H4M', 'benzina', 1598, 84, 115, 1235, 'Manuală 5', 'FWD', 'Euro 6', 7.1, 149, 11800, '2018–2019', [86, 91, 72, 88], 'Simplu mecanic, fără turbină, ușor de întreținut.'],
      ['13-tce-150', '1.3 TCe 150 EDC', 'H5H', 'benzina', 1332, 110, 150, 1315, 'Automată', 'FWD', 'Euro 6', 6.5, 141, 17900, '2021–2023', [84, 85, 76, 76], 'Peste limită pentru începători (depășește pragul de 0,082 kW/kg).']
    ]
  ],
  [
    'dacia-duster-3', 'dacia', 'Duster III', 'Generația III (2024–2026)', 2024, 2026, 'suv',
    [4343, 1813, 1661, 2657, 472], 'Dacia Duster', 'Dacia Duster',
    'Noua generație arată spectaculos, are ecran digital modern și vine cu motoare ECO-G GPL, mild-hybrid 130 și Hybrid 140 automat.',
    'SUV nou cu garanție și tehnologie modernă: alege ECO-G 100 sau Hybrid 140 automat pentru a rămâne legal.',
    ['Design modern și gardă la sol de până la 217 mm', 'Versiunea Hybrid 140 are cutie automată și consum mic', 'ECO-G 100 GPL are costuri imbatabile'],
    ['Nu mai există variantă diesel', 'Plastice tari, dar ușor de curățat'],
    [
      ['10-eco-g-100', '1.0 ECO-G 100 GPL', 'H4Dt GPL', 'gpl', 999, 74, 100, 1276, 'Manuală 6', 'FWD', 'Euro 6', 7.3, 127, 19200, '2024–2026', [96, 87, 91, 80], 'Cel mai accesibil Duster III, 100% legal și foarte economic pe GPL.'],
      ['12-tce-130', '1.2 TCe 130 MHEV', 'HR12', 'benzina', 1199, 96, 130, 1342, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 124, 21900, '2024–2026', [91, 84, 83, 76], 'Echilibrat și vioi, rămâne legal datorită masei proprii.'],
      ['16-hybrid-140', '1.6 Hybrid 140', 'H4M HEV', 'hibrid', 1598, 104, 140, 1420, 'Automată', 'FWD', 'Euro 6', 5.1, 114, 25400, '2024–2026', [93, 86, 90, 71], 'Automat și super economic în oraș; încadrare legală (0,0732 kW/kg).']
    ]
  ],
  [
    'dacia-jogger', 'dacia', 'Jogger', 'Generația I (2022–2026)', 2022, 2026, 'mpv',
    [4547, 1784, 1632, 2897, 708], 'Dacia Jogger', 'Dacia Jogger',
    'Cel mai spațios model de buget din România: disponibil cu 5 sau 7 locuri și un portbagaj imens de 708 litri.',
    'Alegerea ideală dacă ai nevoie de mult spațiu pentru prieteni, biciclete sau excursii, cu costuri de Dacia.',
    ['Spațiu uriaș (5 sau 7 locuri)', 'Toate versiunile sunt 100% legale', 'Disponibil cu GPL sau Hybrid automat'],
    ['Lungimea de 4,55 m cere atenție la parcarea în oraș', 'Izolare fonică medie pe autostradă'],
    [
      ['10-eco-g-100', '1.0 ECO-G 100 GPL', 'H4Dt GPL', 'gpl', 999, 74, 100, 1252, 'Manuală 6', 'FWD', 'Euro 6', 7.2, 118, 16900, '2022–2026', [95, 87, 92, 83], 'Costuri minime pentru o mașină de familie, 100% legală.'],
      ['10-tce-110', '1.0 TCe 110', 'H5Dt', 'benzina', 999, 81, 110, 1235, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 127, 17800, '2022–2026', [86, 84, 82, 81], 'Vioi chiar și încărcat cu pasageri, legal cu marjă bună.'],
      ['16-hybrid-140', '1.6 Hybrid 140', 'H4M HEV', 'hibrid', 1598, 104, 140, 1432, 'Automată', 'FWD', 'Euro 6', 4.9, 108, 22400, '2023–2026', [90, 86, 92, 74], 'Cutie automată și consum de 4,9 l/100km; legal la 0,0726 kW/kg.']
    ]
  ],
  [
    'dacia-spring', 'dacia', 'Spring', 'Generația I (2021–2026)', 2021, 2026, 'city',
    [3734, 1579, 1516, 2423, 308], 'Dacia Spring', 'Dacia Spring',
    'Cea mai accesibilă mașină electrică din România. Încape în orice loc de parcare și costă foarte puțin de încărcat acasă.',
    'Excelentă strict pentru oraș și navetă scurtă: automată, ieftină și 100% legală.',
    ['Se parchează oriunde (3,73 m)', 'Cost de încărcare minuscul și impozit 40 lei/an', 'Cutie automată simplă de folosit'],
    ['Autonomie reală de ~180–210 km, nu e pentru autostradă', 'Nu excelează la viteze de peste 100 km/h'],
    [
      ['electric-45', 'Electric 45', 'EV45', 'electric', 0, 33, 45, 970, 'Automată', 'FWD', 'Electric', 13.9, 0, 8900, '2021–2026', [92, 85, 97, 94], 'Strict urbană; putere mică și raport 0,0340 kW/kg — 100% legală.', 33],
      ['electric-65', 'Electric 65', 'EV65', 'electric', 0, 48, 65, 984, 'Automată', 'FWD', 'Electric', 14.1, 0, 11900, '2023–2026', [95, 86, 96, 90], 'Mult mai fâșneață în trafic decât versiunea 45 și tot 100% legală.', 48]
    ]
  ],
  [
    'dacia-bigster', 'dacia', 'Bigster', 'Generația I (2025–2026)', 2025, 2026, 'suv',
    [4570, 1813, 1711, 2702, 667], 'Dacia Bigster', 'Dacia Bigster',
    'Cel mai mare și mai bine echipat SUV produs vreodată de Dacia, cu portbagaj uriaș și noul motor Hybrid 155.',
    'O opțiune nouă de familie cu mult spațiu; versiunile TCe 130/140 și Hybrid 155 intră legal datorită masei proprii.',
    ['Spațiu interior și portbagaj de 667 litri', 'Dotări moderne (trapă, climă bi-zonă, hayon electric)', 'Versiunile mild-hybrid și ECO-G 140 sunt legale'],
    ['Dimensiuni mai mari de parcat în oraș pentru un începător', 'Preț de intrare peste 23.000 €'],
    [
      ['12-tce-140-gpl', '1.2 ECO-G 140 MHEV', 'HR12 GPL', 'gpl', 1199, 103, 140, 1425, 'Manuală 6', 'FWD', 'Euro 6', 6.9, 122, 23900, '2025–2026', [91, 85, 90, 74], 'Mild-hybrid cu GPL din fabrică; 103 kW / 1.425 kg = 0,0723 kW/kg (legal).'],
      ['12-tce-130-4x4', '1.2 TCe 130 4x4', 'HR12 AWD', 'benzina', 1199, 96, 130, 1480, 'Manuală 6', 'AWD', 'Euro 6', 6.2, 137, 26400, '2025–2026', [87, 84, 80, 70], '4x4 capabil și foarte confortabil sub pragul legal.'],
      ['18-hybrid-155', '1.8 Hybrid 155', 'HR18 HEV', 'hibrid', 1798, 114, 155, 1545, 'Automată', 'FWD', 'Euro 6', 4.8, 106, 28900, '2025–2026', [92, 86, 92, 66], 'Cutie automată și consum mic; 114 kW / 1.545 kg = 0,0738 kW/kg (legal).']
    ]
  ],
  [
    'dacia-dokker', 'dacia', 'Dokker', 'Generația I (2012–2021)', 2012, 2021, 'mpv',
    [4363, 1751, 1814, 2810, 800], 'Dacia Dokker', 'Dacia Dokker',
    'Utilitară de pasageri cu uși culisante și spațiu uriaș de încărcare, foarte îndrăgită pentru excursii, sport sau mică afacere.',
    'Practică la extrem și 100% legală, dacă pui utilitatea înaintea aspectului sportiv.',
    ['Uși laterale culisante și portbagaj de 800 litri', '100% legală pe toate versiunile', 'Întreținere ieftină'],
    ['Aspect și confort de utilitară', 'Zgomot mare la viteze de autostradă'],
    [
      ['16-sce-100', '1.6 SCe 102', 'H4M', 'benzina', 1598, 75, 102, 1205, 'Manuală 5', 'FWD', 'Euro 6', 6.8, 140, 6900, '2015–2020', [82, 91, 75, 90], 'Simplu, fără turbină, ușor de pus pe GPL.'],
      ['15-dci-90', '1.5 dCi 90', 'K9K', 'diesel', 1461, 66, 90, 1275, 'Manuală 5', 'FWD', 'Euro 6', 4.6, 115, 7600, '2013–2020', [88, 86, 93, 88], 'Consum foarte mic și cuplu bun chiar și cu bagaje.'],
      ['13-tce-100', '1.3 TCe 100', 'H5H', 'benzina', 1332, 75, 102, 1260, 'Manuală 6', 'FWD', 'Euro 6', 6.1, 138, 8900, '2019–2021', [79, 85, 80, 85], 'Motor modern în 4 cilindri, silențios și legal.']
    ]
  ],
  [
    'dacia-lodgy', 'dacia', 'Lodgy', 'Generația I (2012–2022)', 2012, 2022, 'mpv',
    [4498, 1751, 1680, 2810, 827], 'Dacia Lodgy', 'Dacia Lodgy',
    'Monovolum accesibil cu 5 sau 7 locuri reale și un portbagaj imens, construit pe mecanica simplă Dacia/Renault.',
    'O mașină încăpătoare, legală și ușor de întreținut pentru familii tinere sau grupuri mari.',
    ['Disponibilă cu 7 locuri reale', 'Prețuri SH accesibile', 'Motoare simple și economice'],
    ['Design conservator', 'Siguranță pasivă medie pentru standardele actuale'],
    [
      ['16-sce-102', '1.6 SCe 102', 'H4M', 'benzina', 1598, 75, 102, 1190, 'Manuală 5', 'FWD', 'Euro 6', 6.7, 139, 6400, '2015–2020', [78, 91, 76, 91], 'Aspirat fiabil, perfect pentru GPL.'],
      ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 80, 110, 1280, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 112, 7400, '2013–2021', [86, 86, 94, 89], 'Cel mai potrivit motor pentru Lodgy: economic și 100% legal.'],
      ['13-tce-130', '1.3 TCe 130', 'H5H', 'benzina', 1332, 96, 130, 1265, 'Manuală 6', 'FWD', 'Euro 6', 6.1, 136, 9600, '2019–2022', [75, 85, 80, 84], 'La limită (0,0759 kW/kg — zonă de amendă); alege versiunea 100 CP sau 1.5 dCi.']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // VOLKSWAGEN (24 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'volkswagen-golf-4', 'volkswagen', 'Golf IV', 'Generația IV (1998–2006)', 1998, 2006, 'hatchback',
    [4149, 1735, 1444, 2511, 330], 'Volkswagen Golf Mk4', 'Volkswagen Golf',
    'Un clasic nemuritor pe șoselele din România. Caroserie bine galvanizată, piese foarte ieftine și celebru pentru 1.9 TDI.',
    'O primă mașină solidă la 2.200–3.200 €, dacă găsești un exemplar îngrijit și fără rugină.',
    ['Piese extrem de ieftine și orice mecanic o cunoaște', 'Motoarele 1.4, 1.6 și 1.9 TDI 90/101 sunt legale', 'Interior rezistent pentru vârsta ei'],
    ['Vârsta de peste 20 de ani înseamnă reparații de uzură', 'Normă Euro 3/4 — atenție la taxe în orașele mari'],
    [
      ['14-16v-75', '1.4 16V 75', 'BCA', 'benzina', 1390, 55, 75, 1140, 'Manuală 5', 'FWD', 'Euro 4', 6.8, 160, 2200, '1999–2005', [91, 82, 74, 99], 'Ieftin de cumpărat și asigurat; verifică să nu consume ulei.'],
      ['16-16v-105', '1.6 16V 105', 'AZD', 'benzina', 1598, 77, 105, 1180, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 170, 2600, '2000–2005', [92, 85, 70, 98], 'Cel mai plăcut Golf IV pe benzină, 100% legal.'],
      ['19-tdi-101', '1.9 TDI 101 (ALH/AXR)', 'AXR', 'diesel', 1896, 74, 101, 1265, 'Manuală 5', 'FWD', 'Euro 4', 5.2, 138, 2900, '2001–2006', [98, 92, 90, 97], 'Legendar pentru fiabilitate și consum mic; 100% legal la 0,0585 kW/kg.'],
      ['19-tdi-131', '1.9 TDI 131', 'ASZ', 'diesel', 1896, 96, 131, 1295, 'Manuală 6', 'FWD', 'Euro 3', 5.5, 146, 3300, '2001–2005', [89, 88, 86, 94], 'Foarte aproape de limită (0,0741 kW/kg — încă legal, dar verifică masa din talon!).']
    ]
  ],
  [
    'volkswagen-golf-5', 'volkswagen', 'Golf V', 'Generația V (2004–2009)', 2004, 2009, 'hatchback',
    [4204, 1759, 1485, 2578, 350], 'Volkswagen Golf Mk5', 'Volkswagen Golf',
    'Unul dintre cele mai cumpărate hatchback-uri second-hand din România: suspensie spate independentă, stabilitate excelentă și spațiu bun.',
    'O alegere foarte sigură la 3.500–4.800 €: mergi pe 1.6 MPI 102 CP sau 1.9 TDI 105 CP.',
    ['Stabilitate și siguranță foarte bune pentru preț', 'Motoarele 1.6 MPI și 1.9 TDI 105 sunt super fiabile', 'Ușor de revândut ulterior'],
    ['Rugină frecventă la aripile față și praguri', 'Evită primele 1.4 TSI cu lanț sensibil'],
    [
      ['14-80', '1.4 16V 80', 'BUD', 'benzina', 1390, 59, 80, 1215, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 165, 3400, '2006–2009', [86, 85, 73, 97], 'Liniștit în oraș, simplu mecanic și 100% legal.'],
      ['16-mpi-102', '1.6 MPI 102', 'BSE', 'benzina', 1595, 75, 102, 1235, 'Manuală 5', 'FWD', 'Euro 4', 7.5, 176, 3900, '2004–2009', [95, 92, 68, 96], 'Cel mai recomandat Golf V pe benzină: rezistent și ideal pentru GPL.'],
      ['19-tdi-105', '1.9 TDI 105', 'BXE/BKC', 'diesel', 1896, 77, 105, 1315, 'Manuală 5', 'FWD', 'Euro 4', 5.2, 135, 4300, '2004–2009', [98, 90, 90, 95], 'Favoritul românilor: consum mic, cuplu bun și legal la 0,0586 kW/kg.'],
      ['20-tdi-140', '2.0 TDI 140', 'BKD', 'diesel', 1968, 103, 140, 1365, 'Manuală 6', 'FWD', 'Euro 4', 5.7, 148, 4500, '2004–2008', [86, 78, 84, 93], 'La limită (0,0755 kW/kg — zonă de amendă); mai bine alege 1.9 TDI 105.']
    ]
  ],
  [
    'volkswagen-golf-6', 'volkswagen', 'Golf VI', 'Generația VI (2009–2013)', 2009, 2013, 'hatchback',
    [4199, 1786, 1479, 2578, 350], 'Volkswagen Golf Mk6', 'Volkswagen Golf',
    'Rafinat, silențios și cu un interior care arată bine și azi. A introdus dieselurile Common Rail Euro 5 (1.6 TDI și 2.0 TDI).',
    'Sweet-spot excelent la 5.500–7.500 €: 1.6 TDI 105 sau 1.6 MPI 102 sunt legale și ușor de întreținut.',
    ['Interior foarte bine antifonat și confortabil', 'Euro 5 — taxe mai bune decât la Golf V', 'Multe versiuni legale și piese peste tot'],
    ['Injectoarele 1.6 TDI și EGR necesită verificare la rulaje mari', 'Evită 1.4 TSI 160 CP (dublă supraalimentare)'],
    [
      ['14-80', '1.4 16V 80', 'CGGA', 'benzina', 1390, 59, 80, 1217, 'Manuală 5', 'FWD', 'Euro 5', 6.4, 149, 5400, '2009–2012', [84, 88, 77, 94], 'Simplu, fără turbină, costuri previzibile în oraș.'],
      ['16-mpi-102', '1.6 MPI 102', 'BSE', 'benzina', 1595, 75, 102, 1232, 'Manuală 5', 'FWD', 'Euro 5', 7.1, 166, 6100, '2009–2010', [91, 92, 71, 92], 'Rar dar extrem de căutat pentru fiabilitate.'],
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1314, 'Manuală 5', 'FWD', 'Euro 5', 4.6, 119, 6400, '2009–2013', [97, 84, 94, 91], 'Cel mai vândut Golf VI SH: consum mic și 100% legal.'],
      ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 122, 1290, 'Manuală 6', 'FWD', 'Euro 5', 6.2, 144, 6800, '2009–2013', [89, 80, 79, 90], 'Plăcut la condus și legal (0,0698 kW/kg); verifică zgomotul lanțului la rece.'],
      ['20-gti-210', '2.0 GTI 210', 'CCZB', 'benzina', 1984, 155, 210, 1393, 'DSG', 'FWD', 'Euro 5', 8.2, 173, 11900, '2009–2013', [88, 80, 55, 78], 'Peste limita legală (suspendare 90 zile pentru începători).']
    ]
  ],
  [
    'volkswagen-golf-7', 'volkswagen', 'Golf VII', 'Generația VII (2013–2020)', 2013, 2020, 'hatchback',
    [4258, 1790, 1492, 2620, 380], 'Volkswagen Golf Mk7', 'Volkswagen Golf',
    'Considerat de mulți cel mai bun Golf făcut vreodată: ușor de condus, foarte sigur, interior de calitate și motoare pe curea mult mai fiabile.',
    'Referința compactelor între 8.500 € și 14.000 €: 1.0 TSI, 1.4 TSI 125 și 1.6 TDI sunt alegeri de top.',
    ['Calitate interioară și ergonomie de referință', 'Motoarele TSI din generația EA211 (pe curea) sunt foarte reușite', 'Opțiuni excelente cu cutie automată DSG'],
    ['2.0 TDI 150 și GTI depășesc pragul legal', 'Prețuri SH mai mari decât la rivali'],
    [
      ['10-tsi-85', '1.0 TSI 85', 'CHZC', 'benzina', 999, 63, 85, 1216, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 108, 9800, '2017–2020', [84, 88, 87, 88], 'Foarte economic și ușor de condus în oraș.'],
      ['12-tsi-105', '1.2 TSI 105', 'CJZA', 'benzina', 1197, 77, 105, 1210, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 114, 9200, '2013–2015', [91, 86, 85, 89], '4 cilindri silențioși pe curea, 100% legal.'],
      ['16-tdi-115', '1.6 TDI 115', 'DDYA', 'diesel', 1598, 85, 115, 1305, 'Manuală 5', 'FWD', 'Euro 6', 4.4, 106, 11400, '2017–2020', [97, 87, 95, 86], 'Consum excelent și marjă legală amplă.'],
      ['14-tsi-125', '1.4 TSI 125 DSG', 'CZCA', 'benzina', 1395, 92, 125, 1269, 'DSG', 'FWD', 'Euro 6', 5.8, 120, 12600, '2014–2018', [94, 86, 82, 83], 'Rapid, rafinat, automat DSG și încă legal (0,0725 kW/kg)!'],
      ['20-tdi-150', '2.0 TDI 150', 'CRLB', 'diesel', 1968, 110, 150, 1375, 'DSG', 'FWD', 'Euro 6', 5.0, 118, 13800, '2013–2020', [92, 88, 89, 80], 'La limită — zonă de amendă (0,0800 kW/kg).'],
      ['20-gti-230', '2.0 GTI 230', 'CHHA', 'benzina', 1984, 169, 230, 1386, 'DSG', 'FWD', 'Euro 6', 7.9, 149, 19800, '2013–2020', [90, 84, 58, 68], 'Interzis pentru începători (peste 0,082 kW/kg).']
    ]
  ],
  [
    'volkswagen-golf-8', 'volkswagen', 'Golf VIII', 'Generația VIII (2020–2026)', 2020, 2026, 'hatchback',
    [4284, 1789, 1456, 2636, 381], 'Volkswagen Golf Mk8', 'Volkswagen Golf',
    'Cel mai nou Golf: bord complet digital, sisteme de asistență de ultimă generație și motoare eTSI mild-hybrid foarte economice.',
    'O compactă modernă și sigură: 1.0 eTSI 110 sau 2.0 TDI 115 sunt perfecte și 100% legale.',
    ['Sisteme moderne de siguranță (frânare automată, lane assist)', '1.0 eTSI 110 și 2.0 TDI 115 consumă extrem de puțin', 'Rafinament excelent la drum lung'],
    ['Comenzile tactile pe primele modele (2020–2023) cer acomodare', 'Preț mai ridicat decât la Golf VII'],
    [
      ['10-tsi-110', '1.0 TSI 110', 'DLAA', 'benzina', 999, 81, 110, 1255, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 119, 16800, '2020–2024', [88, 85, 87, 78], 'Motor agil și economic, 100% legal.'],
      ['10-etsi-110', '1.0 eTSI 110 DSG', 'DLAA MHEV', 'benzina', 999, 81, 110, 1300, 'DSG', 'FWD', 'Euro 6', 5.2, 117, 18900, '2020–2024', [92, 84, 88, 75], 'Cutie automată DSG lină și consum mic în oraș, complet legal.'],
      ['20-tdi-115', '2.0 TDI 115', 'DTRD', 'diesel', 1968, 85, 115, 1380, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 112, 18400, '2020–2026', [91, 88, 96, 76], 'Diesel modern super economic, foarte confortabil sub pragul legal.'],
      ['15-tsi-150', '1.5 eTSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1340, 'DSG', 'FWD', 'Euro 6', 5.7, 128, 21900, '2020–2026', [89, 85, 83, 70], 'Zonă de amendă (0,0821 kW/kg — chiar peste pragul de suspendare!).']
    ]
  ],
  [
    'volkswagen-passat-b6', 'volkswagen', 'Passat B6', 'Generația B6 (2005–2010)', 2005, 2010, 'sedan',
    [4765, 1820, 1472, 2709, 565], 'Volkswagen Passat (B6)', 'Volkswagen Passat',
    'Una dintre cele mai populare berline de pe șoselele românești. Foarte spațioasă, confortabilă la drum lung și ieftină acum la SH.',
    'Surprinzător, datorită greutății mari, chiar și 2.0 TDI 140 CP (după 2008 Common Rail) intră legal! Caută exemplare 2008–2010.',
    ['Spațiu imens și confort de clasă medie', 'Chiar și 2.0 TDI 140 CP respectă pragul legal', 'Prețuri SH între 3.500 și 5.500 €'],
    ['Exemplarele 2005–2007 2.0 TDI PD au avut probleme la injectoare/pompa de ulei', 'Dimensiune mare (4,76 m) — mai greu de parcat în oraș'],
    [
      ['16-mpi-102', '1.6 MPI 102', 'BSE', 'benzina', 1595, 75, 102, 1348, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 182, 3600, '2005–2010', [84, 90, 65, 96], 'Liniștit dar simplu și foarte fiabil, acceptă ușor GPL.'],
      ['19-tdi-105', '1.9 TDI 105', 'BXE', 'diesel', 1896, 77, 105, 1419, 'Manuală 5', 'FWD', 'Euro 4', 5.6, 148, 4200, '2005–2009', [96, 89, 87, 94], 'Motor extrem de fiabil și economic, 100% legal.'],
      ['20-tdi-140', '2.0 TDI 140 CR', 'CBAB', 'diesel', 1968, 103, 140, 1455, 'Manuală 6', 'FWD', 'Euro 5', 5.7, 146, 4900, '2008–2010', [95, 86, 86, 92], 'Alege codul CBAB (Common Rail Euro 5): 103 kW / 1.455 kg = 0,0708 kW/kg (legal!).']
    ]
  ],
  [
    'volkswagen-passat-b7', 'volkswagen', 'Passat B7', 'Generația B7 (2010–2015)', 2010, 2015, 'break',
    [4771, 1820, 1516, 2712, 603], 'Volkswagen Passat (B7)', 'Volkswagen Passat',
    'Un B6 mult mai matur, cu motoare Common Rail fiabile, interior bine antifonat și portbagaj uriaș în varianta Variant.',
    'O mașină de drum lung excelentă la 6.500–9.000 €: 1.6 TDI 105 și 2.0 TDI 140 sunt 100% legale.',
    ['Motorul 2.0 TDI 140 CFFB este unul dintre cele mai fiabile dieseluri VW', 'Portbagaj uriaș și confort excelent', 'Multe exemplare bine echipate pe piața din România'],
    ['Rulaje reale adesea mari — verifică istoricul', 'Lungime de 4,77 m la parcările strâmte'],
    [
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1499, 'Manuală 6', 'FWD', 'Euro 5', 4.8, 116, 6800, '2010–2014', [90, 84, 92, 90], 'Consum foarte bun și taxe mici; suficient pentru mers calm.'],
      ['20-tdi-140', '2.0 TDI 140', 'CFFB', 'diesel', 1968, 103, 140, 1532, 'Manuală 6', 'FWD', 'Euro 5', 5.2, 125, 7900, '2010–2015', [98, 90, 89, 88], 'Vedeta Passat B7: fiabil, puternic și 100% legal (0,0672 kW/kg)!'],
      ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 122, 1440, 'Manuală 6', 'FWD', 'Euro 5', 6.5, 146, 6900, '2010–2014', [82, 80, 77, 89], 'Alternativă bună pe benzină, legală la 0,0625 kW/kg.'],
      ['20-tdi-177', '2.0 TDI 177 DSG', 'CFGC', 'diesel', 1968, 130, 177, 1595, 'DSG', 'FWD', 'Euro 5', 5.6, 139, 9200, '2012–2015', [86, 87, 85, 84], 'Zonă de amendă (0,0815 kW/kg) — mergi pe varianta de 140 CP.']
    ]
  ],
  [
    'volkswagen-passat-b8', 'volkswagen', 'Passat B8 Variant', 'Generația B8 (2015–2023)', 2015, 2023, 'break',
    [4767, 1832, 1477, 2791, 650], 'Volkswagen Passat (B8)', 'Volkswagen Passat',
    'Una dintre cele mai elegante și spațioase mașini de drum lung din România. Datorită greutății proprii, chiar și 2.0 TDI 150 CP intră legal!',
    'Dacă faci des drumuri lungi și vrei 150 CP legal, Passat B8 Variant 2.0 TDI 150 e o super-descoperire.',
    ['Chiar și motoarele de 150 CP sunt legale pe caroseria Variant', 'Interior modern și portbagaj de 650 litri', 'Cutia DSG în 6/7 trepte umedă e foarte plăcută'],
    ['Lungime mare pentru orașe aglomerate', 'Întreținere ceva mai scumpă decât la Golf'],
    [
      ['16-tdi-120', '1.6 TDI 120', 'DCXA', 'diesel', 1598, 88, 120, 1485, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 109, 12400, '2015–2019', [90, 86, 94, 84], 'Super economic, cu marjă legală uriașă.'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DADA', 'benzina', 1498, 110, 150, 1475, 'DSG', 'FWD', 'Euro 6', 6.1, 130, 15800, '2018–2023', [89, 86, 80, 78], '110 kW / 1.475 kg = 0,0746 kW/kg — chiar sub pragul legal!'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'CRLB/DTSB', 'diesel', 1968, 110, 150, 1545, 'DSG', 'FWD', 'Euro 6', 5.0, 119, 15200, '2015–2023', [98, 89, 90, 79], 'Cel mai căutat Passat B8: 150 CP, cutie DSG și 100% legal (0,0712 kW/kg)!'],
      ['20-tdi-190', '2.0 TDI 190 DSG', 'DDAA', 'diesel', 1968, 140, 190, 1580, 'DSG', 'FWD', 'Euro 6', 5.3, 126, 17400, '2015–2020', [91, 88, 87, 75], 'Interzis pentru începători (0,0886 kW/kg — suspendare 90 zile).']
    ]
  ],
  [
    'volkswagen-passat-b9', 'volkswagen', 'Passat B9 Variant', 'Generația B9 (2024–2026)', 2024, 2026, 'break',
    [4917, 1849, 1497, 2841, 690], 'Volkswagen Passat (B9)', 'Volkswagen Passat',
    'Noua generație vine exclusiv break, cu ecran uriaș, cutie automată DSG standard și motoare mild-hybrid și diesel extrem de rafinate.',
    'Mașină nouă de clasă mare unde 1.5 eTSI 150 și 2.0 TDI 150 sunt 100% legale datorită greutății.',
    ['Confort de top și portbagaj de 690 litri', 'Cutie automată DSG standard pe toate versiunile', '1.5 eTSI 150 și 2.0 TDI 150 sunt legale'],
    ['Aproape 5 metri lungime', 'Preț de achiziție ridicat'],
    [
      ['15-etsi-150', '1.5 eTSI 150 DSG', 'DXDB', 'benzina', 1498, 110, 150, 1575, 'DSG', 'FWD', 'Euro 6', 5.6, 126, 35900, '2024–2026', [86, 86, 84, 55], '110 kW / 1.575 kg = 0,0698 kW/kg — legal și foarte rafinat.'],
      ['20-tdi-122', '2.0 TDI 122 DSG', 'DTRB', 'diesel', 1968, 90, 122, 1650, 'DSG', 'FWD', 'Euro 6', 4.8, 125, 36800, '2024–2026', [82, 88, 92, 54], 'Consum mic pentru drumuri foarte lungi, legal cu marjă mare.'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DXPA', 'diesel', 1968, 110, 150, 1678, 'DSG', 'FWD', 'Euro 6', 5.0, 130, 38500, '2024–2026', [90, 89, 90, 52], 'Automat, spațios și legal (0,0656 kW/kg).']
    ]
  ],
  [
    'volkswagen-polo-4', 'volkswagen', 'Polo IV (9N)', 'Generația IV (2002–2009)', 2002, 2009, 'hatchback',
    [3916, 1650, 1465, 2460, 270], 'Volkswagen Polo Mk4', 'Volkswagen Polo',
    'Mașina mică de oraș clasică de la Volkswagen: solidă, ușor de parcat și cu prețuri care pornesc de pe la 2.300 €.',
    'O alegere cinstită pentru buget foarte mic: caută 1.4 16V 75/80 CP sau 1.4 TDI.',
    ['Sub 4 metri lungime — parcare fără stres', '100% legală pe versiunile de bază', 'Calitate mai bună decât mulți rivali din anii 2000'],
    ['Motorul 1.2 în 3 cilindri e lent și zgomotos', 'Interior simplu și dotări puține pe modelele vechi'],
    [
      ['12-64', '1.2 12V 64', 'AZQ', 'benzina', 1198, 47, 64, 1055, 'Manuală 5', 'FWD', 'Euro 4', 6.3, 144, 2300, '2002–2007', [86, 80, 78, 99], 'Ieftin de cumpărat și de asigurat, strict pentru oraș.'],
      ['14-16v-80', '1.4 16V 80', 'BUD', 'benzina', 1390, 59, 80, 1085, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 152, 2900, '2006–2009', [91, 86, 77, 97], 'Cel mai echilibrat motor pe Polo IV, 4 cilindri și legal.'],
      ['14-tdi-70', '1.4 TDI 70', 'BNM', 'diesel', 1422, 51, 70, 1140, 'Manuală 5', 'FWD', 'Euro 4', 4.7, 124, 2800, '2005–2009', [85, 87, 92, 97], 'Consum mic și mecanică rezistentă, ușor zgomotos în 3 cilindri.']
    ]
  ],
  [
    'volkswagen-polo-5', 'volkswagen', 'Polo V (6R/6C)', 'Generația V (2009–2017)', 2009, 2017, 'hatchback',
    [3970, 1682, 1453, 2470, 280], 'Volkswagen Polo Mk5', 'Volkswagen Polo',
    'Un mini-Golf foarte reușit: design curat, calitate germană a interiorului și prețuri accesibile pe piața SH (5.000–8.500 €).',
    'Una dintre cele mai bune mașini de oraș pentru un începător: alege 1.4 85 CP, 1.0 MPI sau 1.2 TSI (după 2014).',
    ['Se conduce ușor și are vizibilitate bună', 'Interior solid, fără greierași', 'Costuri rezonabile și valoare bună la revânzare'],
    ['Spațiu modest pe bancheta din spate', 'Primele 1.2 TSI (2010–2013) au avut lanț sensibil'],
    [
      ['12-70', '1.2 70', 'CGPA', 'benzina', 1198, 51, 70, 1067, 'Manuală 5', 'FWD', 'Euro 5', 5.8, 128, 5200, '2009–2014', [88, 84, 82, 94], 'Simplu și bun pentru oraș, 100% legal.'],
      ['14-85', '1.4 16V 85', 'CGGB', 'benzina', 1390, 63, 85, 1070, 'Manuală 5', 'FWD', 'Euro 5', 6.1, 139, 5900, '2009–2014', [93, 90, 80, 92], '4 cilindri aspirat, foarte fiabil și ușor de întreținut.'],
      ['12-tsi-90', '1.2 TSI 90', 'CJZC', 'benzina', 1197, 66, 90, 1107, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 107, 7400, '2014–2017', [94, 87, 89, 89], 'Generația facelift pe curea — fâșneț, economic și legal!'],
      ['16-tdi-90', '1.6 TDI 90', 'CAYB', 'diesel', 1598, 66, 90, 1157, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 112, 6400, '2009–2014', [90, 84, 95, 91], 'Consum de 4,4 l/100km pentru navetiști.']
    ]
  ],
  [
    'volkswagen-polo-6', 'volkswagen', 'Polo VI', 'Generația VI (2018–2026)', 2018, 2026, 'hatchback',
    [4074, 1751, 1451, 2552, 351], 'Volkswagen Polo Mk6', 'Volkswagen Polo',
    'A crescut aproape cât un Golf V, cu portbagaj mare de 351 litri, bord digital și 5 stele Euro NCAP.',
    'Ideal dacă vrei o mașină mică, modernă și sigură, cu 1.0 TSI 95 CP manual sau DSG.',
    ['Portbagaj foarte generos pentru clasa mică (351 litri)', 'Siguranță de top și interior modern', '1.0 MPI 80 și 1.0 TSI 95 sunt 100% legale'],
    ['Versiunea 1.0 TSI 110/115 e foarte aproape de limită', 'Preț SH mai mare decât la Clio sau Fabia'],
    [
      ['10-mpi-80', '1.0 MPI 80', 'DFNA', 'benzina', 999, 59, 80, 1105, 'Manuală 5', 'FWD', 'Euro 6', 5.5, 118, 11800, '2018–2026', [87, 91, 85, 86], 'Fără turbină, simplu și extrem de fiabil în oraș.'],
      ['10-tsi-95', '1.0 TSI 95', 'DKLA', 'benzina', 999, 70, 95, 1145, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 116, 13400, '2018–2026', [96, 87, 88, 84], 'Cel mai bun Polo VI: agil, economic și 100% legal (0,0611 kW/kg).'],
      ['10-tsi-95-dsg', '1.0 TSI 95 DSG', 'DKLA DSG', 'benzina', 999, 70, 95, 1180, 'DSG', 'FWD', 'Euro 6', 5.5, 122, 14900, '2018–2026', [94, 85, 85, 80], 'Cutie automată DSG super comodă în traficul urban, legală!'],
      ['16-tdi-95', '1.6 TDI 95', 'DGTD', 'diesel', 1598, 70, 95, 1280, 'Manuală 5', 'FWD', 'Euro 6', 4.3, 108, 12900, '2018–2020', [84, 87, 96, 84], 'Consum minuscul la drum lung, 100% legal.'],
      ['20-gti-207', '2.0 GTI 207 DSG', 'DNND', 'benzina', 1984, 152, 207, 1355, 'DSG', 'FWD', 'Euro 6', 7.3, 155, 24900, '2021–2026', [82, 85, 62, 62], 'Interzis pentru începători (peste 0,082 kW/kg).']
    ]
  ],
  [
    'volkswagen-tiguan-1', 'volkswagen', 'Tiguan I', 'Generația I (2007–2016)', 2007, 2016, 'suv',
    [4427, 1809, 1703, 2604, 470], 'Volkswagen Tiguan', 'Volkswagen Tiguan',
    'SUV compact german foarte căutat pe piața SH din România, cu poziție înaltă la volan și 2.0 TDI 140 CP legal!',
    'Un SUV solid sub 10.000 € unde greutatea proprie îți permite să conduci legal 2.0 TDI 140 CP.',
    ['2.0 TDI 110 și 140 CP sunt complet legale', 'Vizibilitate excelentă și calitatea materialelor VW', 'Disponibil cu 4Motion pentru iarnă'],
    ['Evită motorul 1.4 TSI 150/160 CP din 2008–2012', 'Consum ceva mai mare decât la un hatchback'],
    [
      ['20-tdi-110', '2.0 TDI 110', 'CFFD', 'diesel', 1968, 81, 110, 1543, 'Manuală 6', 'FWD', 'Euro 5', 5.6, 139, 8600, '2010–2015', [88, 89, 86, 87], 'Foarte confortabil sub limită și fiabil.'],
      ['20-tdi-140', '2.0 TDI 140 4Motion', 'CFFB', 'diesel', 1968, 103, 140, 1640, 'Manuală 6', 'AWD', 'Euro 5', 6.1, 150, 9600, '2010–2015', [96, 89, 82, 85], '103 kW / 1.640 kg = 0,0628 kW/kg — 4x4, 140 CP și 100% legal!'],
      ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 122, 1501, 'Manuală 6', 'FWD', 'Euro 5', 6.9, 152, 8400, '2010–2015', [82, 80, 74, 87], 'Variantă pe benzină legală pentru cine merge mai mult în oraș.']
    ]
  ],
  [
    'volkswagen-tiguan-2', 'volkswagen', 'Tiguan II', 'Generația II (2016–2024)', 2016, 2024, 'suv',
    [4486, 1839, 1654, 2677, 615], 'Volkswagen Tiguan (second generation)', 'Volkswagen Tiguan',
    'Unul dintre cele mai bine vândute SUV-uri din Europa: portbagaj uriaș, interior modern și motoare de 150 CP complet legale.',
    'SUV modern cu 150 CP legal și cutie DSG — perfect pentru siguranță și confort la drum lung.',
    ['Atât 1.5 TSI 150, cât și 2.0 TDI 150 sunt 100% legale', 'Portbagaj imens de 615 litri', '5 stele Euro NCAP și sisteme de asistență moderne'],
    ['Prețuri SH de la 16.000 € în sus', '2.0 TDI 190/200 CP depășește pragul legal'],
    [
      ['15-tsi-130', '1.5 TSI 130', 'DACB', 'benzina', 1498, 96, 130, 1490, 'Manuală 6', 'FWD', 'Euro 6', 6.3, 138, 17800, '2018–2023', [87, 86, 79, 75], 'Motor modern pe benzină, 100% legal.'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DADA', 'benzina', 1498, 110, 150, 1525, 'DSG', 'FWD', 'Euro 6', 6.6, 145, 20500, '2018–2024', [94, 86, 76, 72], '110 kW / 1.525 kg = 0,0721 kW/kg — automat DSG și complet legal!'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DFGA', 'diesel', 1968, 110, 150, 1615, 'DSG', 'FWD', 'Euro 6', 5.4, 135, 19800, '2016–2024', [97, 89, 87, 73], 'Cel mai căutat Tiguan II: 150 CP, consum bun și legal la 0,0681 kW/kg.'],
      ['20-tdi-190', '2.0 TDI 190 4Motion', 'DFHA', 'diesel', 1968, 140, 190, 1735, 'DSG', 'AWD', 'Euro 6', 6.2, 155, 22400, '2016–2020', [89, 88, 79, 68], 'Zonă de amendă (0,0807 kW/kg) — mergi pe versiunea de 150 CP!']
    ]
  ],
  [
    'volkswagen-tiguan-3', 'volkswagen', 'Tiguan III', 'Generația III (2024–2026)', 2024, 2026, 'suv',
    [4539, 1842, 1658, 2677, 652], 'Volkswagen Tiguan', 'Volkswagen Tiguan',
    'A treia generație aduce cutie automată DSG standard, suspensie confortabilă și motoare eTSI mild-hybrid sau TDI 150 CP legale.',
    'SUV nou foarte sigur și ușor de condus, cu motoare de 130–150 CP legal încadrate.',
    ['Cutie automată DSG standard', '1.5 eTSI 130/150 și 2.0 TDI 150 sunt 100% legale', 'Sisteme excelente de asistență la parcare'],
    ['Preț de achiziție de peste 33.000 €', 'Comenzi climatizare pe ecranul central'],
    [
      ['15-etsi-130', '1.5 eTSI 130 DSG', 'DXDC', 'benzina', 1498, 96, 130, 1580, 'DSG', 'FWD', 'Euro 6', 6.1, 139, 34500, '2024–2026', [86, 86, 80, 56], 'Foarte confortabil sub pragul legal (0,0608 kW/kg).'],
      ['15-etsi-150', '1.5 eTSI 150 DSG', 'DXDB', 'benzina', 1498, 110, 150, 1616, 'DSG', 'FWD', 'Euro 6', 6.2, 141, 36900, '2024–2026', [91, 86, 79, 53], '150 CP, mild-hybrid automat și 100% legal (0,0681 kW/kg).'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DXPA', 'diesel', 1968, 110, 150, 1680, 'DSG', 'FWD', 'Euro 6', 5.3, 139, 38900, '2024–2026', [90, 88, 88, 50], 'Consum excelent la drum lung, legal la 0,0655 kW/kg.']
    ]
  ],
  [
    'volkswagen-touran-1', 'volkswagen', 'Touran I', 'Generația I (2003–2015)', 2003, 2015, 'mpv',
    [4397, 1794, 1674, 2678, 695], 'Volkswagen Touran', 'Volkswagen Touran',
    'Monovolumul practic construit pe mecanica lui Golf: vizibilitate panoramică, 5 sau 7 locuri și prețuri mici SH.',
    'O mașină practică, ușor de văzut din ea și 100% legală pe motoarele 1.6 TDI / 1.9 TDI / 2.0 TDI 140.',
    ['Vizibilitate excelentă prin geamuri mari', 'Spațiu interior impresionant în doar 4,40 m', 'Toate dieselurile populare (105–140 CP) sunt legale'],
    ['Aspect sobru de mașină de familie', 'Atenție la rugină pe exemplarele pre-2010'],
    [
      ['19-tdi-105', '1.9 TDI 105', 'BXE', 'diesel', 1896, 77, 105, 1498, 'Manuală 6', 'FWD', 'Euro 4', 5.8, 152, 4200, '2005–2010', [92, 89, 85, 95], 'Extrem de fiabil și legal cu marjă uriașă.'],
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1539, 'Manuală 6', 'FWD', 'Euro 5', 5.1, 129, 6400, '2010–2015', [89, 84, 90, 91], 'Economic și ușor de întreținut.'],
      ['20-tdi-140', '2.0 TDI 140', 'CFHC', 'diesel', 1968, 103, 140, 1575, 'DSG', 'FWD', 'Euro 5', 5.6, 142, 7600, '2010–2015', [91, 88, 86, 88], '140 CP, cutie DSG și complet legal datorită greutății!']
    ]
  ],
  [
    'volkswagen-touran-2', 'volkswagen', 'Touran II', 'Generația II (2015–2026)', 2015, 2026, 'mpv',
    [4527, 1829, 1659, 2791, 743], 'Volkswagen Touran', 'Volkswagen Touran',
    'Monovolum modern pe platforma MQB cu 3 locuri individuale Isofix în spate, portbagaj imens și motorizări de 150 CP legale.',
    'Super practic pentru familii tinere și drumuri lungi, cu ergonomie excelentă.',
    ['Portbagaj de 743 litri și 7 locuri opțional', '1.6 TDI 115, 1.5 TSI 150 și 2.0 TDI 150 sunt legale', 'Confort și siguranță de top'],
    ['Prețuri destul de ridicate pe piața SH', 'Design clasic, fără ambiții sportive'],
    [
      ['16-tdi-115', '1.6 TDI 115', 'DGDA', 'diesel', 1598, 85, 115, 1530, 'Manuală 6', 'FWD', 'Euro 6', 4.7, 118, 13500, '2016–2020', [86, 86, 93, 82], 'Consum mic și raport putere/masă foarte sigur.'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DADA', 'benzina', 1498, 110, 150, 1515, 'DSG', 'FWD', 'Euro 6', 6.2, 138, 17900, '2018–2026', [88, 86, 79, 74], '110 kW / 1.515 kg = 0,0726 kW/kg — automat și legal!'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DFEA', 'diesel', 1968, 110, 150, 1580, 'DSG', 'FWD', 'Euro 6', 5.1, 128, 16900, '2015–2026', [91, 89, 89, 76], 'Ideal pentru autostradă și vacanțe cu bagaje, 100% legal.']
    ]
  ],
  [
    'volkswagen-t-roc', 'volkswagen', 'T-Roc', 'Generația I (2017–2026)', 2017, 2026, 'suv',
    [4236, 1819, 1584, 2590, 445], 'Volkswagen T-Roc', 'Volkswagen T-Roc',
    'Crossover-ul compact preferat al tinerilor din Europa: dimensiuni de Golf, dar poziție mai înaltă și look modern.',
    'Foarte ușor de condus în oraș și stilat — alege 1.0 TSI 110/115 sau 2.0 TDI 115 pentru legalitate sigură.',
    ['Dimensiuni ideale pentru oraș (4,23 m) cu portbagaj mare', 'Aspect tineresc și revânzare foarte bună', '1.0 TSI 110/115 și 1.6/2.0 TDI 115 sunt legale'],
    ['1.5 TSI 150 depășește pragul legal pe T-Roc', 'Plastice tari pe modelele 2017–2021 (îmbunătățite la facelift 2022)'],
    [
      ['10-tsi-110', '1.0 TSI 110 / 115', 'DLAA', 'benzina', 999, 81, 110, 1270, 'Manuală 6', 'FWD', 'Euro 6', 5.7, 128, 17400, '2017–2026', [95, 86, 84, 77], 'Motorul ideal pentru un începător pe T-Roc: agil și legal (0,0638 kW/kg).'],
      ['16-tdi-115', '1.6 TDI 115', 'DGTE', 'diesel', 1598, 85, 115, 1395, 'Manuală 6', 'FWD', 'Euro 6', 4.7, 118, 16900, '2018–2020', [91, 86, 93, 78], 'Consum foarte mic și 100% legal.'],
      ['20-tdi-115', '2.0 TDI 115', 'DTRD', 'diesel', 1968, 85, 115, 1430, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 120, 19800, '2021–2026', [89, 88, 94, 73], 'Diesel modern Euro 6d cu marjă legală mare.'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1350, 'DSG', 'FWD', 'Euro 6', 6.2, 138, 21900, '2018–2026', [92, 86, 79, 70], 'Atenție: 0,0815 kW/kg — zonă de amendă! Alege versiunea 1.0 TSI sau 2.0 TDI 115.']
    ]
  ],
  [
    'volkswagen-t-cross', 'volkswagen', 'T-Cross', 'Generația I (2019–2026)', 2019, 2026, 'suv',
    [4127, 1760, 1584, 2551, 385], 'Volkswagen T-Cross', 'Volkswagen T-Cross',
    'Mini-SUV urban pe baza lui Polo, cu banchetă glisantă și poziție înaltă din care vezi ușor tot traficul din jur.',
    'Excelent pentru oraș: scurt de parcat, înalt și 100% legal pe 1.0 TSI 95/110.',
    ['Doar 4,12 m lungime, dar interior foarte practic', 'Banchetă spate glisantă pentru mai mult portbagaj', 'Disponibil cu cutie automată DSG pe 1.0 TSI'],
    ['Nu există versiune 4x4', '1.5 TSI 150 depășește clar limita legală'],
    [
      ['10-tsi-95', '1.0 TSI 95', 'DKLA', 'benzina', 999, 70, 95, 1245, 'Manuală 5', 'FWD', 'Euro 6', 5.6, 125, 15600, '2019–2026', [92, 87, 85, 80], 'Ușor de condus și foarte confortabil sub pragul legal.'],
      ['10-tsi-110-dsg', '1.0 TSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1277, 'DSG', 'FWD', 'Euro 6', 5.8, 130, 17900, '2019–2026', [94, 86, 83, 76], 'Automat DSG, fâșneț și 100% legal (0,0634 kW/kg).'],
      ['16-tdi-95', '1.6 TDI 95', 'DGTD', 'diesel', 1598, 70, 95, 1345, 'Manuală 5', 'FWD', 'Euro 6', 4.5, 112, 15200, '2019–2020', [82, 86, 94, 80], 'Economic și legal, bun pentru navetă.']
    ]
  ],
  [
    'volkswagen-taigo', 'volkswagen', 'Taigo', 'Generația I (2021–2026)', 2021, 2026, 'suv',
    [4266, 1757, 1518, 2554, 440], 'Volkswagen Nivus', 'Volkswagen Nivus',
    'SUV-coupé compact foarte atractiv vizual, cu portbagaj generos de 440 litri și costuri de Polo.',
    'O alegere modernă și arătoasă pentru tineri: 1.0 TSI 95 și 110 DSG sunt 100% legale.',
    ['Design sportiv SUV-coupé la preț accesibil', 'Portbagaj mai mare decât pe T-Cross (440 litri)', 'Dotări moderne standard'],
    ['Vizibilitate puțin redusă pe lunetă', '1.5 TSI 150 depășește limita legală'],
    [
      ['10-tsi-95', '1.0 TSI 95', 'DLAC', 'benzina', 999, 70, 95, 1220, 'Manuală 5', 'FWD', 'Euro 6', 5.5, 123, 17900, '2021–2026', [87, 87, 86, 77], 'Simplu, economic și 100% legal.'],
      ['10-tsi-110-dsg', '1.0 TSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1260, 'DSG', 'FWD', 'Euro 6', 5.7, 129, 19900, '2021–2026', [92, 86, 84, 74], 'Cea mai căutată versiune: automată DSG și legală (0,0643 kW/kg).'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1304, 'DSG', 'FWD', 'Euro 6', 6.1, 138, 23200, '2021–2026', [84, 86, 80, 68], 'Interzis pentru începători (0,0844 kW/kg).']
    ]
  ],
  [
    'volkswagen-up', 'volkswagen', 'up!', 'Generația I (2012–2023)', 2012, 2023, 'city',
    [3600, 1645, 1504, 2407, 251], 'Volkswagen Up', 'Volkswagen Up',
    'O mașină de oraș genială: minusculă la exterior (3,60 m), dar surprinzător de matură pe drum și cu costuri minime.',
    'Dacă vrei să parchezi oriunde în București sau Cluj fără emoții, VW up! (sau electricul e-up!) e fantastic.',
    ['Parcare fără stres oriunde', 'Motorul 1.0 MPI este extrem de fiabil', 'Versiunea electrică e-up! are autonomie reală ~230 km'],
    ['Doar 4 locuri și portbagaj mic pentru vacanțe', 'Nu e făcută pentru autostradă zilnică'],
    [
      ['10-mpi-60', '1.0 MPI 60', 'CHYA', 'benzina', 999, 44, 60, 929, 'Manuală 5', 'FWD', 'Euro 6', 4.9, 108, 6200, '2012–2023', [91, 92, 91, 91], 'Foarte economic și indestructibil în oraș, 100% legal.'],
      ['10-mpi-75', '1.0 MPI 75', 'CHYB', 'benzina', 999, 55, 75, 940, 'Manuală 5', 'FWD', 'Euro 6', 5.0, 110, 7100, '2012–2020', [93, 92, 90, 89], 'Un plus binevenit de ritm la drum întins, tot 100% legal.'],
      ['e-up-83', 'e-up! Electric 83', 'EBMA', 'electric', 0, 40, 83, 1235, 'Automată', 'FWD', 'Electric', 13.5, 0, 11400, '2019–2023', [90, 90, 98, 84], 'În talon are ~40 kW putere continuă (P.2) → 100% legal, automat și foarte agil în oraș!', 61]
    ]
  ],
  [
    'volkswagen-jetta-6', 'volkswagen', 'Jetta VI', 'Generația VI (2011–2018)', 2011, 2018, 'sedan',
    [4644, 1778, 1482, 2651, 510], 'Volkswagen Jetta (A6)', 'Volkswagen Jetta',
    'Un Golf cu portbagaj mare de sedan (510 litri): confortabilă, arătoasă și mai accesibilă decât un Passat.',
    'O berlină elegantă și ușor de condus la 6.500–9.500 €, unde 1.2 TSI, 1.6 TDI și 1.4 TSI 122 sunt legale.',
    ['Portbagaj mare de 510 litri', 'Mecanică de Golf, piese ușor de găsit', 'Preț mai accesibil decât Golf/Passat echivalent'],
    ['Plastice puțin mai dure decât pe Golf', 'Mai rară pe piața SH decât Octavia'],
    [
      ['12-tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 105, 1305, 'Manuală 6', 'FWD', 'Euro 5', 5.9, 134, 6800, '2011–2015', [84, 83, 82, 90], 'Economic și confortabil sub limita legală.'],
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1392, 'Manuală 5', 'FWD', 'Euro 5', 4.7, 119, 7400, '2011–2015', [91, 84, 93, 89], 'Consum excelent la drum lung, 100% legal.'],
      ['14-tsi-125', '1.4 TSI 125', 'CZCA', 'benzina', 1395, 92, 125, 1340, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 129, 8900, '2015–2018', [86, 86, 83, 86], 'Motor modern pe curea, 100% legal la 0,0687 kW/kg.'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'CUUB', 'diesel', 1968, 110, 150, 1460, 'DSG', 'FWD', 'Euro 6', 5.0, 124, 9800, '2015–2018', [88, 88, 90, 84], 'La limită (0,0753 kW/kg — zonă de amendă).']
    ]
  ],
  [
    'volkswagen-arteon', 'volkswagen', 'Arteon', 'Generația I (2017–2024)', 2017, 2024, 'sedan',
    [4862, 1871, 1450, 2837, 563], 'Volkswagen Arteon', 'Volkswagen Arteon',
    'Unul dintre cele mai arătoase fastback-uri de pe șosele, cu geamuri fără ramă și spațiu uriaș în spate.',
    'Surpriză mare: datorită greutății de ~1.580 kg, versiunile 1.5 TSI 150 și 2.0 TDI 150 sunt 100% legale pentru începători!',
    ['Aspect spectaculos și portbagaj uriaș tip hayon (563 l)', 'Versiunile de 150 CP sunt 100% legale', 'Confort de nivel premium la drum lung'],
    ['Foarte lungă (4,86 m) și lată — cere atenție la parcare', 'Versiunile 2.0 TDI 190/200 și 2.0 TSI sunt interzise'],
    [
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DADA', 'benzina', 1498, 110, 150, 1525, 'DSG', 'FWD', 'Euro 6', 6.3, 140, 23500, '2018–2023', [88, 86, 78, 67], '110 kW / 1.525 kg = 0,0721 kW/kg — aspect super sportiv, 100% legal!'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DFGA', 'diesel', 1968, 110, 150, 1615, 'DSG', 'FWD', 'Euro 6', 5.1, 128, 22900, '2017–2024', [94, 89, 89, 68], '150 CP, cutie DSG, consum mic și 100% legal (0,0681 kW/kg)!'],
      ['20-tdi-190', '2.0 TDI 190 DSG', 'DFHA', 'diesel', 1968, 140, 190, 1651, 'DSG', 'FWD', 'Euro 6', 5.5, 139, 25400, '2017–2020', [91, 88, 85, 64], 'Interzis pentru începători (0,0848 kW/kg).']
    ]
  ],
  [
    'volkswagen-id3', 'volkswagen', 'ID.3', 'Generația I (2020–2026)', 2020, 2026, 'hatchback',
    [4261, 1809, 1568, 2770, 385], 'Volkswagen ID.3', 'Volkswagen ID.3',
    'Electrica de dimensiunile unui Golf cu spațiu interior de Passat, rază de bracaj minusculă și autonomie reală de 350–450 km.',
    'O super-opțiune electrică SH sau nouă: în talon la P.2 are 70 kW putere continuă, deci e 100% legală deși accelerează sprinten!',
    ['100% legală datorită puterii continue P.2 de 70 kW', 'Virează extrem de scurt — ușor de parcat', 'Autonomie bună și cost mic per km'],
    ['Software lent pe primele exemplare 2020 (rezolvat prin update)', 'Încărcarea rapidă necesită stație publică dacă nu ai priză acasă'],
    [
      ['pro-145', 'Pure / Pro 145', 'EBJA', 'electric', 0, 70, 145, 1772, 'Automată', 'RWD', 'Electric', 15.6, 0, 17900, '2020–2023', [87, 84, 94, 75], 'Putere continuă P.2 ~70 kW / 1.772 kg = 0,0395 kW/kg — 100% legal!', 107],
      ['pro-perf-204', 'Pro Performance 204', 'EBJC', 'electric', 0, 70, 204, 1812, 'Automată', 'RWD', 'Electric', 15.8, 0, 20900, '2020–2026', [94, 85, 93, 71], 'Atenție: are 204 CP de vârf, dar în talon la P.2 sunt 70 kW continui (30 min) → legal!', 150]
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // ŠKODA (16 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'skoda-octavia-2', 'skoda', 'Octavia II', 'Generația II (2004–2013)', 2004, 2013, 'sedan',
    [4572, 1769, 1462, 2578, 560], 'Škoda Octavia (second generation)', 'Škoda Octavia',
    'Un simbol al fiabilității în România: mecanică de Golf V/VI, portbagaj imens cu hayon și costuri prietenoase.',
    'Una dintre cele mai pragmatice mașini între 3.500 € și 6.000 €: caută 1.6 MPI sau 1.9 TDI 105.',
    ['Portbagaj uriaș cu deschidere tip hayon (560 l)', 'Piese ieftine din grupul Volkswagen', '1.6 MPI, 1.9 TDI și 1.6 TDI sunt 100% legale'],
    ['Multe exemplare au kilometraj foarte mare', 'Rugină la praguri pe modelele mai vechi'],
    [
      ['16-mpi-102', '1.6 MPI 102', 'BSE', 'benzina', 1595, 75, 102, 1255, 'Manuală 5', 'FWD', 'Euro 4', 7.4, 172, 3900, '2004–2012', [94, 92, 69, 96], 'Indestructibil, perfect pentru GPL și 100% legal.'],
      ['19-tdi-105', '1.9 TDI 105', 'BXE/BJB', 'diesel', 1896, 77, 105, 1345, 'Manuală 5', 'FWD', 'Euro 4', 5.2, 135, 4500, '2004–2010', [98, 91, 90, 94], 'Cel mai căutat motor pe Octavia II, legal și super economic.'],
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1365, 'Manuală 5', 'FWD', 'Euro 5', 4.6, 119, 5400, '2009–2013', [93, 84, 94, 92], 'Euro 5 Common Rail, consum mic și legal.'],
      ['20-tdi-140', '2.0 TDI 140', 'CFHC', 'diesel', 1968, 103, 140, 1410, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 134, 6200, '2010–2013', [90, 88, 88, 90], '103 kW / 1.410 kg = 0,0730 kW/kg — chiar și versiunea de 140 CP e legală!']
    ]
  ],
  [
    'skoda-octavia-3', 'skoda', 'Octavia III', 'Generația III (2013–2020)', 2013, 2020, 'sedan',
    [4670, 1814, 1461, 2686, 590], 'Škoda Octavia (third generation)', 'Škoda Octavia',
    'Favorita flotelor și familiilor din România: spațiu uriaș în spate, portbagaj de 590 litri și motoare extrem de economice.',
    'Alegerea ideală pentru drumuri lungi și spațiu: 1.0 TSI 115, 1.2 TSI 105 și 1.6 TDI 115 sunt 100% legale.',
    ['Portbagaj lider de clasă (590 litri)', 'Consum extrem de redus pe 1.6 TDI și 1.0 TSI', 'Fiabilitate bună și valoare mare la revânzare'],
    ['2.0 TDI 150 și 1.4 TSI 150 intră în zona de amendă/suspendare', 'Suspensie puțin fermă pe puntea spate simplă'],
    [
      ['10-tsi-115', '1.0 TSI 115', 'CHZD', 'benzina', 999, 85, 115, 1225, 'Manuală 6', 'FWD', 'Euro 6', 5.2, 110, 10400, '2016–2020', [91, 87, 88, 87], 'Surprinzător de fâșneț, economic și 100% legal (0,0694 kW/kg).'],
      ['16-tdi-115', '1.6 TDI 115', 'DDYA', 'diesel', 1598, 85, 115, 1305, 'Manuală 5', 'FWD', 'Euro 6', 4.3, 106, 11200, '2017–2020', [98, 87, 96, 86], 'Cea mai căutată Octavia III: consum de 4,3 l și complet legală.'],
      ['14-tsi-150', '1.4 TSI 150', 'CZDA', 'benzina', 1395, 110, 150, 1265, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 121, 11800, '2015–2018', [89, 87, 84, 84], 'Interzis pentru începători (0,0870 kW/kg — suspendare 90 zile).'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'CRMB', 'diesel', 1968, 110, 150, 1385, 'DSG', 'FWD', 'Euro 6', 4.8, 117, 13200, '2013–2020', [94, 89, 91, 82], 'Zonă de amendă (0,0794 kW/kg) — alege 1.6 TDI 115!'],
      ['20-rs-230', '2.0 TSI RS 230', 'CHHA', 'benzina', 1984, 169, 230, 1445, 'DSG', 'FWD', 'Euro 6', 7.8, 149, 17900, '2015–2020', [86, 85, 58, 72], 'Interzis pentru începători (0,1170 kW/kg).']
    ]
  ],
  [
    'skoda-octavia-4', 'skoda', 'Octavia IV', 'Generația IV (2020–2026)', 2020, 2026, 'sedan',
    [4689, 1829, 1470, 2686, 600], 'Škoda Octavia', 'Škoda Octavia',
    'Noua Octavia aduce un design foarte elegant, portbagaj de 600 litri și motoare e-TEC mild-hybrid sau 2.0 TDI 115 extrem de eficiente.',
    'O berlină modernă excelentă: mergi pe 1.0 e-TEC 110 DSG sau 2.0 TDI 115 pentru legalitate fără griji.',
    ['Portbagaj record de 600 litri', 'Consum impresionant pe 2.0 TDI 115 și 1.0 e-TEC', 'Interior rafinat și foarte sigur'],
    ['Primele versiuni 2020–2021 au avut mici bug-uri de infotainment', '1.5 TSI 150 e la limita zonei de amendă'],
    [
      ['10-tsi-110', '1.0 e-TEC 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1345, 'DSG', 'FWD', 'Euro 6', 5.2, 117, 18600, '2020–2024', [92, 85, 88, 75], 'Automat DSG, liniștit și 100% legal (0,0602 kW/kg).'],
      ['20-tdi-115', '2.0 TDI 115', 'DTRD', 'diesel', 1968, 85, 115, 1425, 'Manuală 6', 'FWD', 'Euro 6', 4.2, 110, 18900, '2020–2026', [95, 88, 97, 75], 'Consum real sub 4,5 l/100km și legal cu marjă mare!'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DXDB', 'benzina', 1498, 110, 150, 1395, 'DSG', 'FWD', 'Euro 6', 5.6, 126, 21800, '2020–2026', [91, 86, 84, 70], 'Zonă de amendă (0,0789 kW/kg) — mergi pe 1.0 e-TEC 110 sau 2.0 TDI 115.'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DSTB', 'diesel', 1968, 110, 150, 1468, 'DSG', 'FWD', 'Euro 6', 4.6, 119, 22900, '2020–2026', [93, 89, 93, 68], 'Exact la limită (0,0749 kW/kg — verifică masa exactă din talon înainte de achiziție!).']
    ]
  ],
  [
    'skoda-fabia-2', 'skoda', 'Fabia II', 'Generația II (2007–2014)', 2007, 2014, 'hatchback',
    [4000, 1642, 1498, 2462, 315], 'Škoda Fabia (second generation)', 'Škoda Fabia',
    'Mașina mică de oraș cu cele mai pragmatice soluții din clasa ei: vizibilitate mare, portbagaj generos și piese de Polo.',
    'O primă mașină ieftină și cinstită la 3.500–5.200 €: caută motorul 1.4 16V 86 CP.',
    ['Se parchează ușor (4,00 m fix)', 'Toate versiunile de bază sunt legale', 'Întreținere ieftină'],
    ['Motorul 1.2 HTP în 3 cilindri e slab la drum lung', 'Design înalt și îngust'],
    [
      ['12-htp-70', '1.2 HTP 70', 'CGPA', 'benzina', 1198, 51, 70, 1090, 'Manuală 5', 'FWD', 'Euro 5', 5.9, 128, 3700, '2007–2014', [88, 82, 82, 96], 'Bun pentru oraș și ieftin de asigurat, 100% legal.'],
      ['14-16v-86', '1.4 16V 86', 'CGGB', 'benzina', 1390, 63, 86, 1105, 'Manuală 5', 'FWD', 'Euro 5', 6.2, 139, 4400, '2007–2014', [94, 90, 79, 95], 'Cel mai reușit motor pe Fabia II: 4 cilindri fiabili și legal.'],
      ['16-tdi-90', '1.6 TDI 90', 'CAYB', 'diesel', 1598, 66, 90, 1204, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 109, 4900, '2010–2014', [88, 84, 95, 93], 'Consum foarte redus pentru navetă.']
    ]
  ],
  [
    'skoda-fabia', 'skoda', 'Fabia III', 'Generația III (2015–2021)', 2015, 2021, 'hatchback',
    [3997, 1732, 1467, 2470, 330], 'Škoda Fabia (third generation)', 'Škoda Fabia',
    'Arată mult mai modern decât Fabia II, are portbagaj de 330 litri și motoare Euro 6 fiabile și economice.',
    'Una dintre cele mai inteligente alegeri de primă mașină între 7.000 € și 10.500 €.',
    ['Sub 4 metri lungime, dar portbagaj mare', '1.0 MPI 75 și 1.0 TSI 95 sunt extrem de economice', '100% legală pe versiunile populare'],
    ['Plastice tari la interior', '1.0 TSI 110 depășește ușor limita legală (0,076)'],
    [
      ['10-mpi-75', '1.0 MPI 75', 'CHYB', 'benzina', 999, 55, 75, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 108, 7600, '2015–2020', [91, 92, 88, 90], 'Fără turbină, costuri minime de întreținere și 100% legal.'],
      ['10-tsi-95', '1.0 TSI 95', 'DKLD', 'benzina', 999, 70, 95, 1110, 'Manuală 5', 'FWD', 'Euro 6', 5.0, 106, 9400, '2017–2021', [96, 87, 90, 87], 'Motorul ideal pe Fabia III: vioi, economic și legal (0,0631 kW/kg).'],
      ['12-tsi-90', '1.2 TSI 90', 'CJZC', 'benzina', 1197, 66, 90, 1109, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 107, 8400, '2015–2017', [92, 87, 89, 89], '4 cilindri silențioși pe curea, 100% legal.'],
      ['14-tdi-90', '1.4 TDI 90', 'CUSB', 'diesel', 1422, 66, 90, 1156, 'Manuală 5', 'FWD', 'Euro 6', 4.1, 93, 8600, '2015–2018', [85, 84, 97, 88], 'Consum incredibil de mic, legal cu marjă mare.']
    ]
  ],
  [
    'skoda-fabia-4', 'skoda', 'Fabia IV', 'Generația IV (2021–2026)', 2021, 2026, 'hatchback',
    [4108, 1780, 1459, 2564, 380], 'Škoda Fabia', 'Škoda Fabia',
    'Noua Fabia are portbagaj de 380 litri (cât un Golf!) și cea mai bună aerodinamică din clasa ei, cu consum de ~5 l/100km.',
    'O mașină nouă sau aproape nouă super practică: 1.0 MPI 80 și 1.0 TSI 95/110 DSG sunt perfecte.',
    ['Portbagaj record în clasa mică (380 litri)', '5 stele Euro NCAP și interior ergonomic', 'Versiunile 1.0 MPI 80 și 1.0 TSI 95/110 sunt legale'],
    ['Nu există variantă hibridă sau diesel', '1.5 TSI 150 este interzis pentru începători'],
    [
      ['10-mpi-80', '1.0 MPI 80', 'DSGA', 'benzina', 999, 59, 80, 1116, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 115, 14200, '2021–2026', [89, 91, 87, 83], 'Simplu și fără stres, perfect pentru oraș.'],
      ['10-tsi-95', '1.0 TSI 95', 'DLAC', 'benzina', 999, 70, 95, 1151, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 113, 15900, '2021–2026', [95, 87, 89, 80], 'Alegerea optimă: agil, consumă puțin și 100% legal.'],
      ['10-tsi-110-dsg', '1.0 TSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1192, 'DSG', 'FWD', 'Euro 6', 5.4, 121, 17900, '2021–2026', [93, 86, 86, 76], 'Automat DSG și 100% legal (0,0680 kW/kg)!'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1230, 'DSG', 'FWD', 'Euro 6', 5.8, 128, 21400, '2021–2026', [82, 86, 82, 70], 'Interzis pentru începători (0,0894 kW/kg).']
    ]
  ],
  [
    'skoda-superb-2', 'skoda', 'Superb II', 'Generația II (2008–2015)', 2008, 2015, 'sedan',
    [4838, 1817, 1462, 2761, 595], 'Škoda Superb (second generation)', 'Škoda Superb',
    'Limuzină accesibilă cu spațiu de limuzină de lux pe bancheta din spate și portbagaj dublu TwinDoor.',
    'Dacă faci navetă lungă și vrei confort maxim la 6.500–8.500 €, 2.0 TDI 140 CP e 100% legal.',
    ['Spațiu incredibil pentru pasageri și bagaje', '2.0 TDI 140 CP este legal și foarte fiabil', 'Confort excelent la autostradă'],
    ['Mașină foarte lungă (4,84 m) pentru oraș', 'Multe exemplare au peste 250.000 km'],
    [
      ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 105, 1474, 'Manuală 5', 'FWD', 'Euro 5', 4.9, 119, 6600, '2010–2015', [84, 84, 91, 90], 'Consum foarte mic, dar calm la accelerații.'],
      ['20-tdi-140', '2.0 TDI 140', 'CFFB', 'diesel', 1968, 103, 140, 1554, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 134, 7800, '2010–2015', [95, 90, 87, 88], '140 CP, super fiabil și 100% legal (0,0663 kW/kg)!'],
      ['20-tdi-170', '2.0 TDI 170 DSG', 'CFGB', 'diesel', 1968, 125, 170, 1590, 'DSG', 'FWD', 'Euro 5', 5.8, 149, 8600, '2010–2015', [88, 88, 83, 85], 'Zonă de amendă (0,0786 kW/kg) — mergi pe versiunea de 140 CP.']
    ]
  ],
  [
    'skoda-superb-3', 'skoda', 'Superb III', 'Generația III (2015–2023)', 2015, 2023, 'break',
    [4856, 1864, 1477, 2841, 660], 'Škoda Superb (third generation)', 'Škoda Superb',
    'Design impunător, confort de clasă mare și un portbagaj imens. Motoarele de 150 CP se încadrează legal!',
    'Una dintre cele mai rafinate mașini pe care un începător o poate conduce legal cu 150 CP și cutie DSG.',
    ['1.5 TSI 150 și 2.0 TDI 150 sunt 100% legale', 'Spațiu imens și confort de limuzină', 'Consum foarte bun pe autostradă'],
    ['Lungă și lată în parcările aglomerate', 'Versiunile 190/200 CP depășesc pragul legal'],
    [
      ['16-tdi-120', '1.6 TDI 120', 'DCXA', 'diesel', 1598, 88, 120, 1485, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 110, 13900, '2015–2019', [86, 86, 94, 81], 'Foarte economică și legală cu marjă mare.'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DADA', 'benzina', 1498, 110, 150, 1500, 'DSG', 'FWD', 'Euro 6', 6.1, 134, 17900, '2018–2023', [90, 86, 80, 75], '110 kW / 1.500 kg = 0,0733 kW/kg — automată și legală!'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'CRLB/DTSB', 'diesel', 1968, 110, 150, 1560, 'DSG', 'FWD', 'Euro 6', 4.9, 120, 17400, '2015–2023', [96, 89, 91, 76], '150 CP, cutie DSG, consum sub 5 l și 100% legală (0,0705 kW/kg)!'],
      ['20-tdi-190', '2.0 TDI 190 DSG', 'DFCA', 'diesel', 1968, 140, 190, 1580, 'DSG', 'FWD', 'Euro 6', 5.3, 129, 19400, '2015–2020', [91, 88, 87, 72], 'Interzisă pentru începători (0,0886 kW/kg).']
    ]
  ],
  [
    'skoda-superb-4', 'skoda', 'Superb IV', 'Generația IV (2024–2026)', 2024, 2026, 'break',
    [4902, 1849, 1482, 2841, 690], 'Škoda Superb', 'Škoda Superb',
    'Noua generație păstrează butoanele rotative inteligente Smart Dials, confortul regal și cutia automată DSG standard.',
    'Limuzină nouă de familie unde 1.5 TSI mHEV 150 și 2.0 TDI 150 sunt 100% legale.',
    ['Ergonomie superioară cu butoane fizice Smart Dials', 'Portbagaj de 690 litri și cutie automată standard', 'Versiunile de 150 CP sunt confortabil sub limită'],
    ['Dimensiune de 4,90 m', 'Preț de achiziție de peste 35.000 €'],
    [
      ['15-mhev-150', '1.5 TSI mHEV 150 DSG', 'DXDB', 'benzina', 1498, 110, 150, 1575, 'DSG', 'FWD', 'Euro 6', 5.6, 124, 36500, '2024–2026', [88, 86, 84, 54], 'Mild-hybrid automat, foarte rafinat și legal (0,0698 kW/kg).'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DXPA', 'diesel', 1968, 110, 150, 1665, 'DSG', 'FWD', 'Euro 6', 4.9, 129, 39200, '2024–2026', [91, 89, 91, 50], 'Consum excelent pentru autostradă și 100% legal (0,0661 kW/kg).']
    ]
  ],
  [
    'skoda-rapid', 'skoda', 'Rapid', 'Generația I (2012–2019)', 2012, 2019, 'sedan',
    [4483, 1706, 1461, 2602, 550], 'Škoda Rapid (2012)', 'Škoda Rapid',
    'Poziționată între Fabia și Octavia: portbagaj uriaș de 550 litri, mecanică simplă VW și prețuri prietenoase SH.',
    'O alternativă super practică la Logan sau Octavia, cu motoare economice și întreținere ieftină.',
    ['Portbagaj uriaș (550 l) la lungime compactă', '1.0 TSI 95, 1.2 TSI 90 și 1.6 TDI 90/115 sunt legale', 'Prețuri SH între 6.000 și 9.500 €'],
    ['Interior mai simplu și îngust decât la Octavia', 'Suspensie cam rigidă pe denivelări'],
    [
      ['12-mpi-75', '1.2 MPI 75', 'CGPC', 'benzina', 1198, 55, 75, 1135, 'Manuală 5', 'FWD', 'Euro 5', 5.9, 134, 5800, '2012–2015', [80, 86, 82, 92], 'Simplu pentru oraș, dar lent la drum lung.'],
      ['12-tsi-90', '1.2 TSI 90', 'CJZC', 'benzina', 1197, 66, 90, 1165, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 107, 7400, '2015–2017', [90, 87, 89, 89], 'Pe curea, economic și 100% legal.'],
      ['10-tsi-95', '1.0 TSI 95', 'CHZB', 'benzina', 999, 70, 95, 1165, 'Manuală 5', 'FWD', 'Euro 6', 5.0, 104, 8400, '2017–2019', [92, 87, 90, 88], 'Foarte agil și economic, 100% legal.'],
      ['16-tdi-115', '1.6 TDI 115', 'CXMA', 'diesel', 1598, 85, 115, 1270, 'Manuală 5', 'FWD', 'Euro 6', 4.3, 109, 8200, '2015–2019', [89, 86, 96, 88], 'Consum foarte mic și legal (0,0669 kW/kg).']
    ]
  ],
  [
    'skoda-scala', 'skoda', 'Scala', 'Generația I (2019–2026)', 2019, 2026, 'hatchback',
    [4362, 1793, 1471, 2649, 467], 'Škoda Scala', 'Škoda Scala',
    'Hatchback compact cu unul dintre cele mai mari portbagaje din segment (467 litri) și interior modern de calitate.',
    'O compactă modernă adesea mai ieftină decât un Golf echivalent: 1.0 TSI 95/110 DSG e ideală.',
    ['Portbagaj uriaș pentru un hatchback (467 litri)', 'Spațiu excelent pe bancheta din spate', 'Motoarele 1.0 TSI și 1.6 TDI sunt 100% legale'],
    ['1.5 TSI 150 depășește limita legală', 'Nu are versiune hibridă'],
    [
      ['10-tsi-95', '1.0 TSI 95', 'DKLA', 'benzina', 999, 70, 95, 1192, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 118, 13400, '2019–2026', [88, 87, 88, 83], 'Economic, spațios și 100% legal.'],
      ['10-tsi-110-dsg', '1.0 TSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1245, 'DSG', 'FWD', 'Euro 6', 5.4, 122, 15900, '2019–2026', [94, 86, 86, 79], 'Automat DSG, agil și complet legal (0,0651 kW/kg).'],
      ['16-tdi-115', '1.6 TDI 115', 'DGTA', 'diesel', 1598, 85, 115, 1324, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 112, 14200, '2019–2020', [87, 87, 95, 82], 'Ideal pentru drumuri dese în afara orașului.'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1265, 'DSG', 'FWD', 'Euro 6', 5.7, 128, 17900, '2019–2026', [84, 86, 83, 76], 'Interzis pentru începători (0,0870 kW/kg).']
    ]
  ],
  [
    'skoda-kamiq', 'skoda', 'Kamiq', 'Generația I (2019–2026)', 2019, 2026, 'suv',
    [4241, 1793, 1553, 2651, 400], 'Škoda Kamiq', 'Škoda Kamiq',
    'Crossover urban foarte popular în România: ușor de condus ca un hatchback, dar cu poziție mai înaltă și gardă la sol bună.',
    'Unul dintre cele mai bune crossovere pentru un șofer nou: 1.0 TSI 95 sau 110 DSG sunt 100% legale.',
    ['Interior foarte bine gândit și spațios', 'Ușor de parcat (4,24 m) și vizibilitate bună', 'Motoarele 1.0 TSI sunt agile și economice'],
    ['Doar tracțiune față', '1.5 TSI 150 depășește limita legală'],
    [
      ['10-tsi-95', '1.0 TSI 95', 'DKLA', 'benzina', 999, 70, 95, 1214, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 122, 15800, '2019–2026', [90, 87, 86, 80], 'Echilibrat și foarte confortabil sub pragul legal.'],
      ['10-tsi-110-dsg', '1.0 TSI 110 DSG', 'DLAA', 'benzina', 999, 81, 110, 1255, 'DSG', 'FWD', 'Euro 6', 5.6, 127, 18200, '2019–2026', [96, 86, 85, 76], 'Cea mai căutată versiune de Kamiq: automată DSG și 100% legală!'],
      ['16-tdi-115', '1.6 TDI 115', 'DGTA', 'diesel', 1598, 85, 115, 1345, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 115, 15900, '2019–2020', [85, 87, 94, 80], 'Consum excelent și legalitate deplină.'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1277, 'DSG', 'FWD', 'Euro 6', 5.9, 134, 20900, '2019–2026', [84, 86, 81, 72], 'Interzis pentru începători (0,0861 kW/kg).']
    ]
  ],
  [
    'skoda-karoq', 'skoda', 'Karoq', 'Generația I (2018–2026)', 2018, 2026, 'suv',
    [4390, 1841, 1603, 2638, 521], 'Škoda Karoq', 'Škoda Karoq',
    'SUV compact cu spațiu mare, ergonomie impecabilă și fiabilitate solidă — fratele mai practic al lui VW T-Roc/Tiguan.',
    'SUV sigur și spațios: 1.0 TSI 110/115 și 2.0 TDI 115 sunt 100% legale, iar 2.0 TDI 150 4x4 intră și el legal!',
    ['Portbagaj mare (521 litri) și scaune spate foarte practice', 'Versiunile 1.0 TSI 115, 1.6/2.0 TDI 115 și 2.0 TDI 150 4x4 sunt legale', 'Confort excelent la drum lung'],
    ['1.5 TSI 150 FWD e la limita de amendă (0,0785)', 'Preț de intrare mai mare decât la Kamiq'],
    [
      ['10-tsi-115', '1.0 TSI 115', 'CHZJ', 'benzina', 999, 85, 115, 1340, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 130, 17900, '2018–2026', [88, 86, 83, 76], 'Surprinzător de capabil și confortabil sub pragul legal.'],
      ['20-tdi-115', '2.0 TDI 115 DSG', 'DTRD', 'diesel', 1968, 85, 115, 1465, 'DSG', 'FWD', 'Euro 6', 4.9, 128, 21500, '2021–2026', [91, 88, 91, 71], 'Super economic, automat DSG și 100% legal!'],
      ['20-tdi-150-4x4', '2.0 TDI 150 4x4 DSG', 'DTTA', 'diesel', 1968, 110, 150, 1595, 'DSG', 'AWD', 'Euro 6', 5.7, 148, 23900, '2018–2026', [94, 89, 84, 68], 'Datorită tracțiunii 4x4 (1.595 kg), chiar și 150 CP e 100% legal (0,0690 kW/kg)!'],
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DPCA', 'benzina', 1498, 110, 150, 1400, 'DSG', 'FWD', 'Euro 6', 6.3, 142, 21800, '2018–2026', [91, 86, 78, 71], 'Zonă de amendă (0,0786 kW/kg) — mergi pe 1.0 TSI sau 2.0 TDI 115/150 4x4!']
    ]
  ],
  [
    'skoda-kodiaq', 'skoda', 'Kodiaq', 'Generația I / II (2017–2026)', 2017, 2026, 'suv',
    [4697, 1882, 1681, 2791, 720], 'Škoda Kodiaq', 'Škoda Kodiaq',
    'SUV-ul mare de familie al Škoda, disponibil și cu 7 locuri. Datorită greutății de ~1.650 kg, motoarele de 150 CP sunt 100% legale!',
    'Dacă vrei un SUV mare și super sigur cu 150 CP și DSG, Kodiaq e legal pe ambele versiuni de 150 CP.',
    ['1.5 TSI 150 și 2.0 TDI 150 sunt 100% legale', 'Spațiu imens și opțiune 7 locuri', 'Siguranță pasivă excelentă'],
    ['Dimensiuni mari pentru parcări urbane înguste', 'Consum mai mare în oraș'],
    [
      ['15-tsi-150', '1.5 TSI 150 DSG', 'DADA', 'benzina', 1498, 110, 150, 1585, 'DSG', 'FWD', 'Euro 6', 6.9, 154, 22900, '2018–2026', [90, 86, 74, 68], '110 kW / 1.585 kg = 0,0694 kW/kg — 150 CP și automat, 100% legal!'],
      ['20-tdi-150', '2.0 TDI 150 DSG', 'DFGA', 'diesel', 1968, 110, 150, 1675, 'DSG', 'FWD', 'Euro 6', 5.6, 143, 23800, '2017–2026', [96, 89, 85, 67], 'Cel mai căutat Kodiaq: consum bun și legal la 0,0657 kW/kg.'],
      ['20-tdi-200', '2.0 TDI 200 4x4 DSG', 'DTUA', 'diesel', 1968, 147, 200, 1790, 'DSG', 'AWD', 'Euro 6', 6.5, 168, 28900, '2020–2025', [88, 88, 77, 60], 'Interzis pentru începători (0,0821 kW/kg).']
    ]
  ],
  [
    'skoda-citigo', 'skoda', 'Citigo', 'Generația I (2012–2020)', 2012, 2020, 'city',
    [3597, 1645, 1478, 2420, 251], 'Škoda Citigo', 'Škoda Citigo',
    'Fratele identic mecanic al lui VW up!, dar adesea mai ieftin cu 1.000 € la achiziție. Simplu, simpatic și super economic.',
    'O mini-mașină de oraș excelentă pentru primul an de permis: se parchează în orice spațiu liber.',
    ['Doar 3,60 m lungime', 'Motor 1.0 MPI extrem de rezistent și economic', '100% legală pe toate versiunile'],
    ['Doar 4 locuri', 'Portbagaj mic pentru călătorii lungi'],
    [
      ['10-mpi-60', '1.0 MPI 60', 'CHYA', 'benzina', 999, 44, 60, 929, 'Manuală 5', 'FWD', 'Euro 6', 4.8, 106, 5600, '2012–2019', [88, 92, 92, 92], 'Ieftină, economică și 100% legală.'],
      ['10-mpi-75', '1.0 MPI 75', 'CHYB', 'benzina', 999, 55, 75, 940, 'Manuală 5', 'FWD', 'Euro 6', 5.0, 108, 6300, '2012–2019', [89, 92, 90, 91], 'Ceva mai sprintenă, dar la fel de simplă.'],
      ['citigo-e-iv', 'Citigo-e iV Electric', 'EBMA', 'electric', 0, 40, 83, 1235, 'Automată', 'FWD', 'Electric', 13.8, 0, 10800, '2019–2020', [84, 90, 97, 85], 'Putere continuă P.2 ~40 kW → 100% legală și automată!', 61]
    ]
  ],
  [
    'skoda-yeti', 'skoda', 'Yeti', 'Generația I (2009–2017)', 2009, 2017, 'suv',
    [4222, 1793, 1691, 2578, 416], 'Škoda Yeti', 'Škoda Yeti',
    'Un crossover adorat de proprietari: scurt ca un hatchback, înalt, cu vizibilitate impecabilă și scaune spate detașabile.',
    'Foarte practic și ușor de condus la 6.500–9.500 €: 1.2 TSI facelift, 1.6 TDI și 2.0 TDI 110/140 sunt legale.',
    ['Vizibilitate superbă în toate direcțiile', 'Scurt (4,22 m) — ușor de parcat în oraș', 'Disponibil cu 4x4 și diesel 2.0 TDI fiabil'],
    ['Design boxy care nu place tuturor', 'Primele 1.2 TSI (2009–2013) au avut lanț sensibil'],
    [
      ['12-tsi-110', '1.2 TSI 110', 'CYVB', 'benzina', 1197, 81, 110, 1340, 'Manuală 6', 'FWD', 'Euro 6', 5.9, 128, 8600, '2015–2017', [86, 86, 82, 87], 'Versiunea pe curea Euro 6 — ușoară de condus și legală.'],
      ['20-tdi-110', '2.0 TDI 110', 'CFHA', 'diesel', 1968, 81, 110, 1445, 'Manuală 5', 'FWD', 'Euro 5', 5.4, 135, 7900, '2010–2017', [90, 89, 87, 88], 'Foarte rezistent și confortabil sub limită.'],
      ['20-tdi-140-4x4', '2.0 TDI 140 4x4', 'CFHC', 'diesel', 1968, 103, 140, 1535, 'Manuală 6', 'AWD', 'Euro 5', 6.1, 152, 9200, '2010–2015', [92, 89, 81, 86], '4x4 excelent iarna și 100% legal (0,0671 kW/kg)!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // OPEL (18 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'opel-astra-g', 'opel', 'Astra G', 'Generația G (1998–2009)', 1998, 2009, 'hatchback',
    [4110, 1709, 1425, 2606, 370], 'Opel Astra G', 'Opel Astra',
    'Unul dintre cele mai ieftine și rezistente hatchback-uri din România. Piese la preț de nimic și mecanică simplă.',
    'O mașină de buget minim (~2.000 €) cu care îți faci mâna fără emoții financiare.',
    ['Prețuri SH de la ~1.900 €', 'Motorul 1.7 DTI Isuzu și 1.6 benzină sunt celebre pentru rezistență', '100% legală pe versiunile clasice'],
    ['Vârsta își spune cuvântul la dotări și rugină', 'Motorul 1.6 16V poate consuma ulei la rulaje mari'],
    [
      ['14-16v-90', '1.4 16V 90', 'Z14XEP', 'benzina', 1364, 66, 90, 1150, 'Manuală 5', 'FWD', 'Euro 4', 6.5, 154, 2100, '2003–2009', [89, 86, 76, 99], 'Distribuție pe lanț, simplu și 100% legal.'],
      ['16-8v-84', '1.6 8V 84', 'Z16SE', 'benzina', 1598, 62, 84, 1165, 'Manuală 5', 'FWD', 'Euro 4', 7.1, 168, 2000, '2000–2004', [90, 91, 71, 99], 'Unul dintre cele mai indestructibile motoare Opel.'],
      ['17-cdti-80', '1.7 CDTI 80', 'Z17DTL', 'diesel', 1686, 59, 80, 1255, 'Manuală 5', 'FWD', 'Euro 4', 4.9, 130, 2300, '2003–2009', [88, 88, 92, 98], 'Diesel Isuzu super economic și legal.']
    ]
  ],
  [
    'opel-astra-h', 'opel', 'Astra H', 'Generația H (2004–2014)', 2004, 2014, 'hatchback',
    [4249, 1753, 1460, 2614, 380], 'Opel Astra H', 'Opel Astra',
    'Un pilon al pieței second-hand românești: caroserie solidă, protejată bine contra ruginii și întreținere foarte accesibilă.',
    'O alegere super cinstită la 3.000–4.500 €: 1.6 benzină 115 CP sau 1.7 CDTI 101/110 CP sunt legale și rezistente.',
    ['Caroserie rezistentă la rugină', 'Prețuri SH foarte prietenoase', 'Motoarele 1.4, 1.6 și 1.7 CDTI sunt 100% legale'],
    ['Nu are indicator fizic pentru temperatura apei pe bord', '1.9 CDTI 150 depășește limita legală'],
    [
      ['14-90', '1.4 16V 90', 'Z14XEP', 'benzina', 1364, 66, 90, 1215, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 148, 3100, '2004–2011', [89, 87, 77, 97], 'Ideal pentru oraș, costuri minime.'],
      ['16-115', '1.6 16V 115', 'Z16XER', 'benzina', 1598, 85, 115, 1250, 'Manuală 5', 'FWD', 'Euro 5', 6.9, 155, 3800, '2007–2014', [95, 88, 74, 96], 'Cel mai căutat Astra H pe benzină: simplu, sprinten și legal (0,0680 kW/kg).'],
      ['17-cdti-110', '1.7 CDTI 110', 'A17DTJ', 'diesel', 1686, 81, 110, 1355, 'Manuală 6', 'FWD', 'Euro 5', 5.0, 128, 4100, '2007–2014', [93, 86, 91, 95], 'Consum redus și rezistență bună la drum lung.'],
      ['19-cdti-150', '1.9 CDTI 150', 'Z19DTH', 'diesel', 1910, 110, 150, 1393, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 154, 4200, '2005–2010', [84, 83, 83, 94], 'Zonă de amendă (0,0790 kW/kg) — mergi pe 1.7 CDTI 110!']
    ]
  ],
  [
    'opel-astra-j', 'opel', 'Astra J', 'Generația J (2010–2015)', 2010, 2015, 'hatchback',
    [4419, 1814, 1510, 2685, 370], 'Opel Astra J', 'Opel Astra',
    'Design curbat foarte plăcut și confort bun pe drumuri lungi. Pentru că e o mașină grea (~1.420 kg), chiar și 1.4 Turbo 140 CP e legal!',
    'Un avantaj ascuns pentru începători: datorită greutății proprii, Astra J 1.4 Turbo 140 CP și 1.6 CDTI 136 CP sunt legale!',
    ['Confortabilă și foarte stabilă la viteză', 'Chiar și 1.4 Turbo 140 CP intră sub limita legală', 'Prețuri SH accesibile (5.000–7.500 €)'],
    ['Greutatea mare crește puțin consumul pe benzină', 'Consolă centrală cu foarte multe butoane'],
    [
      ['16-115', '1.6 16V 115', 'A16XER', 'benzina', 1598, 85, 115, 1393, 'Manuală 5', 'FWD', 'Euro 5', 6.8, 149, 5400, '2010–2015', [91, 88, 74, 93], 'Simplu mecanic, fără turbină, 100% legal.'],
      ['14-turbo-140', '1.4 Turbo 140', 'A14NET', 'benzina', 1364, 103, 140, 1425, 'Manuală 6', 'FWD', 'Euro 5', 6.4, 138, 6300, '2010–2015', [95, 83, 78, 91], '103 kW / 1.425 kg = 0,0723 kW/kg — 140 CP și 100% legal! Acceptă și GPL.'],
      ['16-cdti-110', '1.6 CDTI 110', 'B16DTL', 'diesel', 1598, 81, 110, 1445, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 104, 6800, '2014–2015', [90, 84, 96, 90], 'Foarte silențios și economic, Euro 6.'],
      ['17-cdti-110', '1.7 CDTI 110', 'A17DTJ', 'diesel', 1686, 81, 110, 1465, 'Manuală 6', 'FWD', 'Euro 5', 5.0, 124, 5900, '2010–2014', [88, 86, 91, 92], 'Robust și legal cu marjă mare.']
    ]
  ],
  [
    'opel-astra-k', 'opel', 'Astra K Sports Tourer', 'Generația K (2016–2021)', 2016, 2021, 'break',
    [4702, 1809, 1510, 2662, 540], 'Opel Astra K', 'Opel Astra',
    'Mașina Anului 2016 în Europa: cu ~150 kg mai ușoară decât Astra J, interior curat, Apple CarPlay și dotări foarte bune la preț SH corect.',
    'O compactă modernă cu preț excelent (8.500–12.000 €): alege 1.4 100 CP, 1.0 Turbo 105 sau 1.6 CDTI 110.',
    ['Mult mai ieftină SH decât un Golf VII din același an', 'Dotări excelente (faruri LED Matrix, scaune ergonomice AGR)', 'Consum foarte mic pe 1.6 CDTI 110'],
    ['1.4 Turbo 150 e interzis, iar 1.6 CDTI 136 e în zona de amendă', 'Verifică lanțul pe 1.6 CDTI la rulaje mari'],
    [
      ['10-turbo-105', '1.0 Turbo 105', 'B10XFT', 'benzina', 999, 77, 105, 1273, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 107, 9400, '2016–2019', [86, 85, 87, 89], 'Economic, ușor de condus și 100% legal.'],
      ['14-100', '1.4 100', 'B14XE', 'benzina', 1399, 74, 100, 1263, 'Manuală 5', 'FWD', 'Euro 6', 5.9, 128, 9200, '2016–2019', [88, 90, 82, 89], 'Aspirat în 4 cilindri fără turbină — simplu și rezistent.'],
      ['16-cdti-110', '1.6 CDTI 110', 'B16DTU', 'diesel', 1598, 81, 110, 1350, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 101, 10400, '2016–2019', [94, 84, 96, 87], 'Ideal pentru drumuri extraurbane, 100% legal.'],
      ['16-cdti-136', '1.6 CDTI 136', 'B16DTH', 'diesel', 1598, 100, 136, 1320, 'Manuală 6', 'FWD', 'Euro 6', 4.7, 112, 10900, '2016–2019', [89, 84, 92, 86], 'Zonă de amendă (0,0758 kW/kg) — mergi pe versiunea de 110 CP.'],
      ['14-turbo-150', '1.4 Turbo 150', 'B14XFT', 'benzina', 1399, 110, 150, 1308, 'Automată', 'FWD', 'Euro 6', 6.1, 128, 11600, '2016–2019', [87, 83, 80, 84], 'Interzis pentru începători (0,0841 kW/kg).']
    ]
  ],
  [
    'opel-astra-l', 'opel', 'Astra L', 'Generația L (2022–2026)', 2022, 2026, 'hatchback',
    [4374, 1860, 1441, 2675, 422], 'Opel Astra L', 'Opel Astra',
    'Design german tăios cu fața Vizor, ecrane duble curate și opțiuni benzină, diesel, hibrid și electric.',
    'O compactă nouă cu design reușit: 1.2 Turbo 110, 1.5 Diesel 130 și electricul Astra Electric sunt 100% legale.',
    ['Design foarte atrăgător și interior modern', '1.5 Diesel 130 automat și Astra Electric sunt legale', 'Confort excelent al scaunelor'],
    ['Motorul 1.2 Turbo 130 depășește ușor pragul pe versiunea ușoară', 'Spațiu mediu pe bancheta din spate'],
    [
      ['12-turbo-110', '1.2 Turbo 110', 'EB2ADTD', 'benzina', 1199, 81, 110, 1332, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 126, 19800, '2022–2025', [86, 82, 85, 74], '100% legală și ușor de condus.'],
      ['15-diesel-130', '1.5 Diesel 130 AT8', 'DV5RC', 'diesel', 1499, 96, 130, 1438, 'Automată', 'FWD', 'Euro 6', 4.6, 120, 22400, '2022–2026', [90, 84, 94, 70], 'Cutie automată în 8 trepte, consum mic și 100% legală (0,0668 kW/kg).'],
      ['astra-electric', 'Astra Electric 156', 'M3 EV', 'electric', 0, 62, 156, 1679, 'Automată', 'FWD', 'Electric', 15.1, 0, 27900, '2023–2026', [84, 86, 95, 62], 'Putere continuă P.2 ~62 kW → 100% legală, automată și silențioasă!', 115]
    ]
  ],
  [
    'opel-corsa-c', 'opel', 'Corsa C', 'Generația C (2000–2006)', 2000, 2006, 'hatchback',
    [3839, 1646, 1440, 2491, 260], 'Opel Corsa C', 'Opel Corsa',
    'Mașina de buget mic pe care o găsești peste tot în România sub 2.200 €. Scurtă, simplă și ușor de parcat.',
    'O variantă bună pentru un buget de ~2.000 € dacă vrei să înveți traficul fără stres.',
    ['Preț minim de achiziție', 'Dimensiuni foarte compacte (3,84 m)', '100% legală pe toate motoarele populare'],
    ['Siguranță și confort la nivelul anilor 2000', 'Atenție la caseta de direcție și lanțul de distribuție'],
    [
      ['12-75', '1.2 16V 75', 'Z12XE', 'benzina', 1199, 55, 75, 1035, 'Manuală 5', 'FWD', 'Euro 4', 6.1, 146, 1950, '2000–2006', [91, 84, 80, 99], 'Cel mai echilibrat Corsa C pe benzină, 4 cilindri și legal.'],
      ['14-90', '1.4 16V 90', 'Z14XEP', 'benzina', 1364, 66, 90, 1055, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 150, 2250, '2003–2006', [86, 86, 77, 99], 'Sprinten în oraș și 100% legal.'],
      ['13-cdti-70', '1.3 CDTI 70', 'Z13DT', 'diesel', 1248, 51, 70, 1110, 'Manuală 5', 'FWD', 'Euro 4', 4.6, 122, 2200, '2003–2006', [88, 84, 93, 99], 'Motor Fiat MultiJet super economic în oraș și în afară.']
    ]
  ],
  [
    'opel-corsa-d', 'opel', 'Corsa D', 'Generația D (2006–2014)', 2006, 2014, 'hatchback',
    [3999, 1713, 1488, 2511, 285], 'Opel Corsa D', 'Opel Corsa',
    'Unul dintre cele mai cumpărate hatchback-uri SH pentru tineri în România: arată simpatic, are 5 stele Euro NCAP la vremea ei și piese ieftine.',
    'O primă mașină foarte bună între 3.300 € și 5.200 €: mergi pe 1.2 85 CP sau 1.4 90/100 CP.',
    ['Exact 4 metri lungime — parcare ușoară', 'Design încă plăcut și piese ieftine', '100% legală pe toate versiunile normale'],
    ['Motoarele aspirate cer turații la depășiri', 'Atenție la garnitura de chiulasă pe 1.2/1.4 neîntreținute'],
    [
      ['12-85', '1.2 16V 85', 'A12XER', 'benzina', 1229, 63, 85, 1145, 'Manuală 5', 'FWD', 'Euro 5', 5.8, 129, 3900, '2010–2014', [95, 86, 83, 96], 'Vedeta Corsa D: simplu, Euro 5 și 100% legal.'],
      ['14-100', '1.4 16V 100', 'A14XER', 'benzina', 1398, 74, 100, 1163, 'Manuală 5', 'FWD', 'Euro 5', 6.1, 134, 4400, '2010–2014', [92, 87, 80, 95], 'Mai relaxat la drum lung, legal cu marjă bună.'],
      ['13-cdti-75', '1.3 CDTI 75', 'A13DTC', 'diesel', 1248, 55, 75, 1235, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 112, 4200, '2007–2014', [88, 84, 95, 95], 'Consum mic pentru navetă zilnică.']
    ]
  ],
  [
    'opel-corsa-e', 'opel', 'Corsa E', 'Generația E (2014–2019)', 2014, 2019, 'hatchback',
    [4021, 1746, 1479, 2510, 285], 'Opel Corsa E', 'Opel Corsa',
    'Interior mult modernizat față de Corsa D, direcție foarte ușoară cu mod City și motoare aspirate în 4 cilindri super fiabile.',
    'O alegere extrem de prietenoasă între 6.200 € și 8.800 €: motorul 1.4 90 CP e simplu, fiabil și ideal cu GPL.',
    ['Mod City care face volanul super ușor la parcare', 'Motorul 1.4 90 CP este simplu și foarte fiabil', 'Ecran tactil cu CarPlay pe modelele 2016+'],
    ['Spațiu mediu în spate', '1.4 Turbo 150 depășește limita legală'],
    [
      ['12-70', '1.2 70', 'B12XEL', 'benzina', 1229, 51, 70, 1141, 'Manuală 5', 'FWD', 'Euro 6', 5.7, 124, 6500, '2014–2019', [86, 89, 84, 92], 'Calm, simplu și ieftin de întreținut în oraș.'],
      ['14-90', '1.4 90', 'B14XEL', 'benzina', 1398, 66, 90, 1163, 'Manuală 5', 'FWD', 'Euro 6', 5.9, 126, 7600, '2014–2019', [96, 91, 82, 90], 'Cel mai recomandat Corsa E: 4 cilindri fără turbină, 100% legal!'],
      ['14-90-at', '1.4 90 Automată', 'B14XEL AT6', 'benzina', 1398, 66, 90, 1199, 'Automată', 'FWD', 'Euro 6', 6.5, 139, 8600, '2015–2019', [90, 88, 76, 88], 'Cutie automată clasică cu convertizor — super fiabilă în oraș!'],
      ['13-cdti-95', '1.3 CDTI 95', 'B13DTE', 'diesel', 1248, 70, 95, 1237, 'Manuală 5', 'FWD', 'Euro 6', 4.1, 99, 7400, '2014–2018', [85, 84, 97, 90], 'Consum foarte mic și 100% legal.']
    ]
  ],
  [
    'opel-corsa-f', 'opel', 'Corsa F', 'Generația F (2019–2026)', 2019, 2026, 'hatchback',
    [4060, 1765, 1435, 2538, 309], 'Opel Corsa F', 'Opel Corsa',
    'Noua Corsa construită pe platforma Peugeot 208: arată sportiv, se conduce ușor și oferă și versiunea electrică Corsa-e.',
    'Alege 1.2 75 CP pentru oraș, 1.5 Diesel 102 pentru drum lung sau Corsa-e electrică pentru confort automat 100% legal.',
    ['Design modern și dimensiuni compacte', 'Corsa-e electrică are 57 kW în P.2 → 100% legală!', 'Consum foarte redus pe 1.5 Diesel'],
    ['La 1.2 benzină verifică istoricul curelei de distribuție', '1.2 Turbo 130 depășește pragul legal'],
    [
      ['12-75', '1.2 75', 'EB2FA', 'benzina', 1199, 55, 75, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 117, 10900, '2019–2026', [90, 83, 87, 87], 'Simplu, fără turbină, potrivit pentru oraș.'],
      ['12-turbo-100', '1.2 Turbo 100', 'EB2ADTD', 'benzina', 1199, 74, 100, 1165, 'Manuală 6', 'FWD', 'Euro 6', 5.4, 119, 12600, '2019–2026', [93, 80, 86, 85], 'Agil și 100% legal; respectă schimburile de ulei la 10.000 km.'],
      ['15-diesel-102', '1.5 Diesel 102', 'DV5RD', 'diesel', 1499, 75, 102, 1165, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 105, 12200, '2019–2023', [88, 84, 97, 86], 'Consum minuscul la drum lung, 100% legal.'],
      ['corsa-e-136', 'Corsa-e 136', 'ZK01', 'electric', 0, 57, 136, 1455, 'Automată', 'FWD', 'Electric', 15.6, 0, 14900, '2020–2026', [91, 86, 94, 80], 'În talon la P.2 sunt 57 kW (30 min) / 1.455 kg = 0,0392 kW/kg → 100% legală!', 100],
      ['12-turbo-130', '1.2 Turbo 130 AT8', 'EB2ADTS', 'benzina', 1199, 96, 130, 1233, 'Automată', 'FWD', 'Euro 6', 5.8, 128, 14900, '2019–2024', [84, 80, 82, 80], 'Zonă de amendă (0,0779 kW/kg) — mergi pe versiunea de 100 CP sau Corsa-e.']
    ]
  ],
  [
    'opel-insignia-a', 'opel', 'Insignia A', 'Generația A (2009–2017)', 2009, 2017, 'sedan',
    [4830, 1856, 1498, 2737, 500], 'Opel Insignia (first generation)', 'Opel Insignia',
    'Berlină mare cu aspect elegant și prețuri SH foarte atractive (5.000–8.500 €). Greutatea mare face legal chiar și motorul de 140 CP!',
    'Multă mașină la bani puțini: 1.4 Turbo 140, 1.6 CDTI 136 și 2.0 CDTI 130/140 sunt 100% legale.',
    ['Aspect impunător la preț de compactă SH', 'Motoarele de 130–140 CP sunt legale datorită greutății', 'Confort foarte bun la autostradă'],
    ['La 2.0 CDTI verifică/schimbă preventiv oringul sorbului de ulei', 'Lungă (4,83 m) pentru oraș'],
    [
      ['14-turbo-140', '1.4 Turbo 140', 'A14NET', 'benzina', 1364, 103, 140, 1503, 'Manuală 6', 'FWD', 'Euro 5', 6.8, 149, 6400, '2011–2017', [88, 84, 74, 90], '103 kW / 1.503 kg = 0,0685 kW/kg — legal și compatibil GPL.'],
      ['16-cdti-136', '1.6 CDTI 136', 'B16DTH', 'diesel', 1598, 100, 136, 1575, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 114, 7900, '2015–2017', [90, 84, 94, 88], 'Euro 6 silențios, consum mic și legal la 0,0635 kW/kg.'],
      ['20-cdti-140', '2.0 CDTI 140', 'A20DTE', 'diesel', 1956, 103, 140, 1613, 'Manuală 6', 'FWD', 'Euro 5', 5.1, 119, 6800, '2013–2015', [93, 82, 89, 89], 'Confort mare pe autostradă și 100% legal (0,0639 kW/kg).'],
      ['20-cdti-170', '2.0 CDTI 170', 'B20DTH', 'diesel', 1956, 125, 170, 1613, 'Automată', 'FWD', 'Euro 6', 5.6, 136, 8600, '2015–2017', [87, 85, 85, 85], 'Zonă de amendă (0,0775 kW/kg) — mergi pe 1.6 CDTI 136 sau 2.0 CDTI 140!']
    ]
  ],
  [
    'opel-insignia-b', 'opel', 'Insignia B', 'Generația B (2017–2022)', 2017, 2022, 'break',
    [4986, 1863, 1500, 2829, 560], 'Opel Insignia (second generation)', 'Opel Insignia',
    'Unul dintre cele mai arătoase și mai spațioase modele de clasă medie SH la 12.000–16.000 €, mult mai ușor decât Insignia A.',
    'Super confortabilă la drum lung; alege 1.5 Turbo 140 CP sau 1.6 CDTI 136 CP pentru a rămâne legal.',
    ['Design spectaculos și scaune ergonomice excelente', 'Preț SH foarte competitiv față de Passat B8', '1.5 Turbo 140 și 1.6 Diesel 136 sunt legale'],
    ['Aproape 5 metri lungime în varianta Sports Tourer', 'Versiunile 165/170 CP depășesc pragul legal'],
    [
      ['15-turbo-140', '1.5 Turbo 140', 'B15XFL', 'benzina', 1490, 103, 140, 1487, 'Manuală 6', 'FWD', 'Euro 6', 6.4, 142, 12800, '2017–2020', [86, 85, 78, 83], '140 CP pe benzină, 100% legal (0,0693 kW/kg).'],
      ['16-cdti-136', '1.6 CDTI 136', 'B16DTH', 'diesel', 1598, 100, 136, 1522, 'Automată', 'FWD', 'Euro 6', 4.9, 125, 13400, '2017–2020', [91, 84, 91, 82], 'Automat, consum mic și legal la 0,0657 kW/kg.'],
      ['15-diesel-122', '1.5 Diesel 122', 'F15DVH', 'diesel', 1496, 90, 122, 1503, 'Automată', 'FWD', 'Euro 6', 4.7, 121, 14900, '2020–2022', [85, 84, 93, 79], 'Euro 6d economic și foarte sigur sub limită.'],
      ['20-cdti-170', '2.0 CDTI 170 AT8', 'D20DTH', 'diesel', 1956, 125, 170, 1633, 'Automată', 'FWD', 'Euro 6', 5.7, 145, 15400, '2017–2020', [90, 85, 84, 78], 'Zonă de amendă (0,0765 kW/kg) — mergi pe 1.6 CDTI 136!']
    ]
  ],
  [
    'opel-mokka-a', 'opel', 'Mokka A / X', 'Generația I (2012–2019)', 2012, 2019, 'suv',
    [4275, 1780, 1658, 2555, 356], 'Opel Mokka', 'Opel Mokka',
    'SUV compact cu poziție foarte înaltă la volan, ușor de parcat și accesibil pe piața second-hand (8.000–12.000 €).',
    'Foarte plăcut pentru începători care vor poziție înaltă: 1.6 115, 1.4 Turbo 140 și 1.6 CDTI 136 sunt toate legale!',
    ['Poziție înaltă cu vizibilitate excelentă', 'Chiar și 1.4 Turbo 140 și 1.6 CDTI 136 sunt 100% legale', 'Disponibil cu 4x4 și GPL din fabrică'],
    ['Portbagaj mediu (356 litri)', 'Suspensie puțin fermă pe gropi scurte'],
    [
      ['16-115', '1.6 115', 'B16XER', 'benzina', 1598, 85, 115, 1335, 'Manuală 5', 'FWD', 'Euro 6', 6.9, 153, 8600, '2012–2018', [86, 88, 74, 88], 'Aspirat simplu, fără turbină, 100% legal.'],
      ['14-turbo-140', '1.4 Turbo 140 GPL', 'B14NET', 'gpl', 1364, 103, 140, 1418, 'Manuală 6', 'FWD', 'Euro 6', 7.8, 134, 10200, '2014–2019', [94, 84, 87, 85], '140 CP, GPL și legal (0,0726 kW/kg)!'],
      ['16-cdti-136', '1.6 CDTI 136', 'B16DTH', 'diesel', 1598, 100, 136, 1449, 'Manuală 6', 'FWD', 'Euro 6', 4.7, 114, 9900, '2015–2019', [92, 84, 93, 86], 'Consum excelent și legal cu marjă bună (0,0690 kW/kg).']
    ]
  ],
  [
    'opel-mokka-b', 'opel', 'Mokka B', 'Generația II (2021–2026)', 2021, 2026, 'suv',
    [4151, 1791, 1534, 2557, 350], 'Opel Mokka (second generation)', 'Opel Mokka',
    'Unul dintre cele mai cool crossovere urbane ca design, foarte compact (4,15 m) și cu bord digital futurist.',
    'Stilat și ușor de parcat în oraș: alege 1.2 Turbo 100, 1.5 Diesel 110 sau Mokka Electric.',
    ['Design spectaculos care atrage priviri', 'Scurt (4,15 m) — parcare ușoară', 'Mokka Electric e 100% legală și automată'],
    ['Spațiu modest pe bancheta din spate', '1.2 Turbo 130 depășește ușor pragul legal'],
    [
      ['12-turbo-100', '1.2 Turbo 100', 'EB2ADTD', 'benzina', 1199, 74, 100, 1270, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 125, 16800, '2021–2026', [90, 81, 85, 78], '100% legal și agil în oraș.'],
      ['15-diesel-110', '1.5 Diesel 110', 'DV5RD', 'diesel', 1499, 81, 110, 1295, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 116, 17400, '2021–2023', [87, 84, 94, 77], 'Foarte economic și legal (0,0625 kW/kg).'],
      ['mokka-e-136', 'Mokka Electric 136', 'ZK01', 'electric', 0, 57, 136, 1598, 'Automată', 'FWD', 'Electric', 16.2, 0, 18900, '2021–2026', [91, 86, 93, 74], 'Putere continuă P.2 ~57 kW → 100% legală și foarte comodă!', 100],
      ['12-turbo-130', '1.2 Turbo 130 AT8', 'EB2ADTS', 'benzina', 1199, 96, 130, 1295, 'Automată', 'FWD', 'Euro 6', 6.0, 133, 19800, '2021–2025', [86, 81, 81, 73], 'Exact la limita legală (0,0741 kW/kg — verifică masa exactă din talon!).']
    ]
  ],
  [
    'opel-crossland', 'opel', 'Crossland / X', 'Generația I (2017–2024)', 2017, 2024, 'suv',
    [4212, 1765, 1605, 2604, 410], 'Opel Crossland', 'Opel Crossland',
    'Crossover practic cu intrare ușoară, vizibilitate bună și portbagaj generos pentru lungimea sa.',
    'O mașină calmă, confortabilă și accesibilă SH (10.000–14.000 €), ideală pentru oraș.',
    ['Poziție înaltă și acces ușor în cabină', 'Portbagaj practic de 410 litri', '1.2 83, 1.2 Turbo 110 și 1.5 Diesel 110 sunt legale'],
    ['Ținută de drum orientată spre confort, nu sportivitate', 'Verifică distribuția pe curea umedă la 1.2 benzină'],
    [
      ['12-83', '1.2 83', 'EB2F', 'benzina', 1199, 61, 83, 1170, 'Manuală 5', 'FWD', 'Euro 6', 5.8, 128, 10200, '2017–2022', [84, 83, 83, 87], 'Aspirat simplu pentru oraș, 100% legal.'],
      ['12-turbo-110', '1.2 Turbo 110', 'EB2DT', 'benzina', 1199, 81, 110, 1245, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 130, 11900, '2017–2024', [90, 81, 83, 85], 'Agil și 100% legal (0,0651 kW/kg).'],
      ['15-diesel-110', '1.5 Diesel 110', 'DV5RD', 'diesel', 1499, 81, 110, 1289, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 115, 11800, '2018–2024', [88, 84, 94, 85], 'Consum mic și marjă legală amplă.']
    ]
  ],
  [
    'opel-meriva-b', 'opel', 'Meriva B', 'Generația B (2010–2017)', 2010, 2017, 'mpv',
    [4288, 1812, 1615, 2644, 400], 'Opel Meriva', 'Opel Meriva',
    'Monovolum compact celebru pentru ușile spate cu deschidere inversă (FlexDoors) și scaunele foarte comode.',
    'O mașină practică, înaltă și ieftină SH (4.500–6.500 €) cu toate motoarele 100% legale.',
    ['Toate motoarele sunt 100% legale', 'Acces ușor și poziție înaltă la volan', 'Preț SH foarte mic pentru spațiul oferit'],
    ['Destul de grea pentru motorul 1.4 100 CP aspirat', 'Design conservator'],
    [
      ['14-100', '1.4 100', 'A14XER', 'benzina', 1398, 74, 100, 1360, 'Manuală 5', 'FWD', 'Euro 5', 6.5, 144, 4800, '2010–2017', [85, 88, 77, 94], 'Simplu, fără turbină, ideal în oraș.'],
      ['14-turbo-120', '1.4 Turbo 120', 'A14NEL', 'benzina', 1364, 88, 120, 1393, 'Manuală 5', 'FWD', 'Euro 6', 6.3, 139, 5600, '2010–2017', [88, 84, 79, 92], 'Mult mai plăcut la drum lung, 100% legal.'],
      ['16-cdti-110', '1.6 CDTI 110', 'B16DTL', 'diesel', 1598, 81, 110, 1480, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 116, 6200, '2014–2017', [86, 84, 94, 91], 'Silențios și foarte economic.']
    ]
  ],
  [
    'opel-zafira-b', 'opel', 'Zafira B', 'Generația B (2005–2014)', 2005, 2014, 'mpv',
    [4467, 1801, 1635, 2703, 645], 'Opel Zafira B', 'Opel Zafira',
    'Monovolum cu 7 locuri ascunse în podea, extrem de popular în România pentru familii și călătorii cu prietenii.',
    'O mașină spațioasă și ieftină (3.200–5.000 €), cu toate motoarele populare sub limita legală.',
    ['7 locuri integrate în podea', 'Piese de Astra H, foarte accesibile', '1.6, 1.8 benzină și 1.7/1.9 CDTI 120 sunt legale'],
    ['Interior învechit', 'Consum urban mai ridicat pe benzină'],
    [
      ['16-115', '1.6 115', 'Z16XER', 'benzina', 1598, 85, 115, 1455, 'Manuală 5', 'FWD', 'Euro 5', 7.3, 165, 3600, '2008–2014', [86, 88, 70, 96], 'Simplu mecanic și legal.'],
      ['18-140', '1.8 140', 'Z18XER', 'benzina', 1796, 103, 140, 1503, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 177, 3900, '2005–2011', [88, 87, 65, 95], 'Aspirat viguros, legal datorită greutății (0,0685 kW/kg).'],
      ['17-cdti-110', '1.7 CDTI 110', 'A17DTJ', 'diesel', 1686, 81, 110, 1578, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 134, 4400, '2008–2014', [90, 86, 87, 94], 'Cel mai bun echilibru consum/fiabilitate.']
    ]
  ],
  [
    'opel-zafira-c', 'opel', 'Zafira Tourer C', 'Generația C (2012–2019)', 2012, 2019, 'mpv',
    [4658, 1884, 1685, 2760, 710], 'Opel Zafira Tourer C', 'Opel Zafira',
    'Monovolum modern și elegant cu parbriz mare, confort excelent de drum lung și 7 locuri practice.',
    'O alegere foarte confortabilă și sigură: 1.4 Turbo 140, 1.6 CDTI 136 și 2.0 CDTI 130 sunt 100% legale.',
    ['7 locuri și spațiu uriaș de bagaje', 'Toate motoarele de 120–140 CP sunt legale', 'Preț SH bun față de VW Touran'],
    ['Gabarit destul de mare pentru oraș', 'Greutate mare (~1.650 kg)'],
    [
      ['14-turbo-140', '1.4 Turbo 140', 'B14NET', 'benzina', 1364, 103, 140, 1571, 'Manuală 6', 'FWD', 'Euro 6', 6.9, 152, 8200, '2012–2019', [86, 84, 74, 88], '140 CP pe benzină, 100% legal (0,0656 kW/kg).'],
      ['16-cdti-136', '1.6 CDTI 136', 'B16DTH', 'diesel', 1598, 100, 136, 1665, 'Manuală 6', 'FWD', 'Euro 6', 4.9, 119, 8900, '2014–2019', [91, 84, 91, 86], 'Silențios, Euro 6 și super legal (0,0601 kW/kg).'],
      ['20-cdti-170', '2.0 CDTI 170', 'B20DTH', 'diesel', 1956, 125, 170, 1733, 'Automată', 'FWD', 'Euro 6', 5.7, 145, 9800, '2015–2019', [88, 85, 84, 84], 'Surprinzător, datorită masei de 1.733 kg e încă legal (0,0721 kW/kg)!']
    ]
  ],
  [
    'opel-vectra-c', 'opel', 'Vectra C', 'Generația C (2002–2008)', 2002, 2008, 'sedan',
    [4611, 1798, 1460, 2700, 500], 'Opel Vectra C', 'Opel Vectra',
    'Berlină spațioasă, robustă și foarte accesibilă pe piața SH (2.300–3.500 €), cu dieselul 1.9 CDTI 120 extrem de reușit.',
    'O mașină de drum lung foarte ieftină de cumpărat și 100% legală pe 1.6, 1.8 și 1.9 CDTI 120.',
    ['Spațiu generos și portbagaj de 500 litri', '1.9 CDTI 120 CP (motor Fiat) e foarte fiabil', 'Prețuri mici la achiziție'],
    ['Vârsta ridicată cere verificare atentă la suspensie', 'Interior sobru'],
    [
      ['18-122', '1.8 16V 122', 'Z18XE', 'benzina', 1796, 90, 122, 1385, 'Manuală 5', 'FWD', 'Euro 4', 7.6, 178, 2500, '2002–2005', [84, 88, 67, 98], 'Motor simplu, acceptă ușor GPL și e legal.'],
      ['19-cdti-120', '1.9 CDTI 120', 'Z19DT', 'diesel', 1910, 88, 120, 1475, 'Manuală 6', 'FWD', 'Euro 4', 5.7, 151, 2900, '2004–2008', [92, 90, 86, 97], 'Cel mai bun motor pe Vectra C: 8 valve, super rezistent și 100% legal!'],
      ['19-cdti-150', '1.9 CDTI 150', 'Z19DTH', 'diesel', 1910, 110, 150, 1503, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 156, 3200, '2004–2008', [86, 83, 83, 96], '110 kW / 1.503 kg = 0,0732 kW/kg — chiar și 150 CP intră legal pe Vectra C!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // FORD (16 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'ford-focus-2', 'ford', 'Focus II', 'Generația II (2005–2011)', 2005, 2011, 'hatchback',
    [4337, 1839, 1497, 2640, 385], 'Ford Focus (second generation)', 'Ford Focus',
    'Unul dintre cele mai bine vândute hatchback-uri SH din România: direcție precisă, stabilitate excelentă și piese foarte ieftine.',
    'Alegere de top sub 4.000 €: motorul 1.6 benzină 100 CP este simplu, rezistent și 100% legal.',
    ['Ținută de drum de referință în clasă', '1.6 benzină 100 CP și 1.6 TDCi 90/109 sunt 100% legale', 'Costuri foarte mici de întreținere'],
    ['Interior simplu și predispus la mici greierași', 'Verifică turbina și injectoarele pe 1.6 TDCi 109 CP'],
    [
      ['14-80', '1.4 16V 80', 'ASDA', 'benzina', 1388, 59, 80, 1247, 'Manuală 5', 'FWD', 'Euro 4', 6.8, 159, 2800, '2005–2010', [84, 88, 74, 98], 'Liniștit, simplu și ieftin pentru oraș.'],
      ['16-100', '1.6 16V 100', 'SHDA', 'benzina', 1596, 74, 100, 1257, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 159, 3400, '2005–2011', [96, 91, 73, 97], 'Cel mai recomandat Focus II: simplu, fiabil și legal!'],
      ['16-tdci-109', '1.6 TDCi 109', 'G8DA', 'diesel', 1560, 80, 109, 1357, 'Manuală 5', 'FWD', 'Euro 4', 4.8, 119, 3600, '2005–2011', [92, 82, 92, 96], 'Consum foarte mic; verifică istoricul de revizii.'],
      ['18-tdci-115', '1.8 TDCi 115', 'KKDA', 'diesel', 1753, 85, 115, 1392, 'Manuală 5', 'FWD', 'Euro 4', 5.4, 137, 3700, '2005–2010', [87, 86, 87, 96], 'Robust, fără filtru DPF pe multe exemplare, 100% legal.']
    ]
  ],
  [
    'ford-focus-3', 'ford', 'Focus III', 'Generația III (2011–2018)', 2011, 2018, 'hatchback',
    [4358, 1823, 1484, 2648, 363], 'Ford Focus (third generation)', 'Ford Focus',
    'Foarte plăcut la condus, sigur și cu prețuri SH excelente (5.500–8.500 €). Caută 1.6 Ti-VCT aspirat sau 1.5/1.6 TDCi.',
    'O compactă grozavă ca dinamică: 1.6 Ti-VCT 105 CP e super fiabil, iar 1.5 TDCi 120 consumă sub 4,5 l.',
    ['Direcție și stabilitate excelentă', 'Preț SH mult mai mic decât Golf VII', '1.6 Ti-VCT, 1.0 EcoBoost 100 și 1.5/1.6 TDCi sunt legale'],
    ['Evită cutia automată PowerShift pe benzină', 'Spațiu puțin mai strâns pe bancheta spate'],
    [
      ['16-tivct-105', '1.6 Ti-VCT 105', 'IQDB', 'benzina', 1596, 77, 105, 1270, 'Manuală 5', 'FWD', 'Euro 5', 6.4, 136, 6200, '2011–2018', [93, 91, 78, 92], 'Motor aspirat simplu fără turbină — alegerea cea mai sigură!'],
      ['10-ecoboost-100', '1.0 EcoBoost 100', 'M2DA', 'benzina', 998, 74, 100, 1276, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 105, 6800, '2012–2018', [89, 78, 87, 90], 'Economic și legal, dar cere curea de distribuție schimbată la timp și ulei exact 5W20.'],
      ['16-tdci-115', '1.6 TDCi 115', 'T1DA', 'diesel', 1560, 85, 115, 1344, 'Manuală 6', 'FWD', 'Euro 5', 4.5, 109, 6500, '2011–2015', [92, 85, 94, 91], 'Mult mai rafinat decât pe Focus II, consum mic și legal.'],
      ['15-tdci-120', '1.5 TDCi 120', 'XWDA', 'diesel', 1499, 88, 120, 1343, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 98, 7900, '2015–2018', [94, 86, 96, 89], 'Euro 6 super economic și 100% legal (0,0655 kW/kg)!'],
      ['15-ecoboost-150', '1.5 EcoBoost 150', 'M8DA', 'benzina', 1498, 110, 150, 1325, 'Manuală 6', 'FWD', 'Euro 6', 6.3, 127, 8600, '2015–2018', [82, 81, 78, 86], 'Interzis pentru începători (0,0830 kW/kg).']
    ]
  ],
  [
    'ford-focus-4', 'ford', 'Focus IV', 'Generația IV (2018–2025)', 2018, 2025, 'hatchback',
    [4378, 1825, 1471, 2700, 375], 'Ford Focus (fourth generation)', 'Ford Focus',
    'Focus modern cu spațiu mare în spate, distribuție pe lanț pe noul 1.0 EcoBoost (2018+) și manevrabilitate de top.',
    'O compactă modernă foarte reușită: 1.0 EcoBoost 125 și 1.5 EcoBlue 120 sunt agile și 100% legale.',
    ['Noul 1.0 EcoBoost (2018+) a trecut pe lanț de distribuție', 'Spațiu interior mult mai mare decât pe Focus III', '1.0 EcoBoost 100/125 și 1.5 EcoBlue 95/120 sunt legale'],
    ['1.5 EcoBoost 150 depășește pragul legal', 'Modelul iese treptat din producție în 2025'],
    [
      ['10-ecoboost-100', '1.0 EcoBoost 100', 'B3DA', 'benzina', 999, 74, 100, 1322, 'Manuală 6', 'FWD', 'Euro 6', 5.4, 118, 11900, '2018–2022', [88, 86, 86, 86], 'Economic, pe lanț și 100% legal.'],
      ['10-ecoboost-125', '1.0 EcoBoost 125 MHEV', 'B7DA', 'benzina', 999, 92, 125, 1344, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 116, 13800, '2020–2025', [95, 86, 87, 83], '125 CP, mild-hybrid și 100% legal (0,0685 kW/kg)!'],
      ['15-ecoblue-120', '1.5 EcoBlue 120 AT8', 'ZTDA', 'diesel', 1499, 88, 120, 1398, 'Automată', 'FWD', 'Euro 6', 4.6, 112, 13600, '2018–2024', [93, 84, 94, 83], 'Automat în 8 trepte, consum excelent și complet legal.'],
      ['15-ecoboost-150', '1.5 EcoBoost 150', 'YZDA', 'benzina', 1496, 110, 150, 1369, 'Automată', 'FWD', 'Euro 6', 6.3, 138, 15800, '2018–2021', [86, 84, 78, 78], 'Zonă de amendă (0,0804 kW/kg) — mergi pe 1.0 EcoBoost 125!']
    ]
  ],
  [
    'ford-fiesta-6', 'ford', 'Fiesta VI (Mk6)', 'Generația VI (2002–2008)', 2002, 2008, 'hatchback',
    [3924, 1683, 1468, 2486, 284], 'Ford Fiesta (fifth generation)', 'Ford Fiesta',
    'Mașina mică ultra-accesibilă de la Ford, cu direcție foarte plăcută și motoare simple pe benzină 1.25 / 1.4.',
    'O variantă excelentă sub 2.600 € pentru primul an: simplă, ieftină și ușor de parcat.',
    ['Sub 4 metri lungime și direcție precisă', 'Motorul 1.25 benzină (dezvoltat cu Yamaha) e foarte rezistent', '100% legală pe toate motoarele de bază'],
    ['Interior spartan și izolare fonică modestă', 'Verifică rugina pe aripi spate'],
    [
      ['125-75', '1.25 16V 75', 'FUJA', 'benzina', 1242, 55, 75, 1105, 'Manuală 5', 'FWD', 'Euro 4', 6.2, 147, 2100, '2002–2008', [91, 90, 79, 99], 'Unul dintre cele mai fiabile motoare mici pe benzină!'],
      ['14-80', '1.4 16V 80', 'FXJA', 'benzina', 1388, 59, 80, 1110, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 152, 2400, '2002–2008', [89, 89, 77, 98], 'Puțin mai sprinten, la fel de simplu.'],
      ['14-tdci-68', '1.4 TDCi 68', 'F6JA', 'diesel', 1399, 50, 68, 1140, 'Manuală 5', 'FWD', 'Euro 4', 4.6, 119, 2300, '2002–2008', [86, 85, 93, 98], 'Consum foarte mic pentru navetă.']
    ]
  ],
  [
    'ford-fiesta', 'ford', 'Fiesta VII', 'Generația VII (2009–2017)', 2009, 2017, 'hatchback',
    [3969, 1722, 1495, 2489, 290], 'Ford Fiesta (sixth generation)', 'Ford Fiesta',
    'Unul dintre cele mai populare hatchback-uri mici din Europa: design tineresc, direcție sportivă și motorul aspirat 1.25 extrem de fiabil.',
    'Super alegere la 4.500–7.000 €: motorul 1.25 de 82 CP e probabil cel mai sigur pariu mecanic din clasă.',
    ['Se conduce extraordinar de plăcut în oraș și în curbe', '1.25 aspirat (60/82 CP) este extrem de fiabil', 'Prețuri SH accesibile'],
    ['Consolă centrală aglomerată cu butoane', '1.0 EcoBoost 125 necesită atenție strictă la cureaua umedă'],
    [
      ['125-82', '1.25 16V 82', 'SNJA', 'benzina', 1242, 60, 82, 1055, 'Manuală 5', 'FWD', 'Euro 5', 5.6, 125, 5200, '2009–2017', [96, 93, 85, 94], 'Vedeta Fiesta VII: simplu, fără turbină, 100% legal!'],
      ['10-ecoboost-100', '1.0 EcoBoost 100', 'SFJA', 'benzina', 998, 74, 100, 1101, 'Manuală 5', 'FWD', 'Euro 6', 5.0, 99, 6400, '2013–2017', [91, 78, 90, 91], 'Foarte agil și legal, verifică să aibă distribuția schimbată.'],
      ['15-tdci-75', '1.5 TDCi 75', 'UGJC', 'diesel', 1499, 55, 75, 1118, 'Manuală 5', 'FWD', 'Euro 6', 4.1, 98, 6200, '2013–2017', [88, 87, 97, 92], 'Consum minuscul și legal cu marjă uriașă.']
    ]
  ],
  [
    'ford-fiesta-8', 'ford', 'Fiesta VIII', 'Generația VIII (2018–2023)', 2018, 2023, 'hatchback',
    [4040, 1735, 1476, 2493, 303], 'Ford Fiesta (seventh generation)', 'Ford Fiesta',
    'Ultima și cea mai rafinată Fiesta: interior curat cu ecran mare, Apple CarPlay și ținută de drum de top.',
    'Ideală pentru oraș și drumuri naționale: 1.1 75 CP și 1.0 EcoBoost 95/100 sunt 100% legale.',
    ['Cea mai bună dinamică din clasa mică', 'Interior modern cu SYNC 3 foarte rapid', '1.1 Ti-VCT 75, 1.0 EcoBoost 95/100 și 1.5 TDCi 85 sunt legale'],
    ['1.0 EcoBoost 125 depășește limita legală pe Fiesta', 'Spațiu mediu în spate'],
    [
      ['11-tivct-75', '1.1 Ti-VCT 75', 'XYJB', 'benzina', 1084, 55, 75, 1135, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 116, 9800, '2018–2023', [89, 89, 87, 88], 'Fără turbină, simplu și perfect pentru oraș.'],
      ['10-ecoboost-95', '1.0 EcoBoost 95', 'M0JA', 'benzina', 999, 70, 95, 1164, 'Manuală 6', 'FWD', 'Euro 6', 5.1, 114, 11600, '2019–2023', [94, 86, 89, 86], 'Motorul modern pe lanț (2020+), agil și 100% legal!'],
      ['15-tdci-85', '1.5 TDCi 85', 'XUJA', 'diesel', 1499, 63, 85, 1188, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 102, 10800, '2018–2020', [85, 87, 97, 87], 'Consum de 4 l/100km și legalitate deplină.'],
      ['10-ecoboost-125', '1.0 EcoBoost 125 MHEV', 'B7JA', 'benzina', 999, 92, 125, 1205, 'Manuală 6', 'FWD', 'Euro 6', 5.2, 114, 13400, '2020–2023', [90, 86, 88, 82], 'Zonă de amendă (0,0763 kW/kg) — mergi pe versiunea de 95 CP!'],
      ['15-st-200', '1.5 EcoBoost ST 200', 'YZJA', 'benzina', 1496, 147, 200, 1262, 'Manuală 6', 'FWD', 'Euro 6', 7.2, 151, 19400, '2018–2023', [84, 85, 65, 70], 'Interzis pentru începători (0,1165 kW/kg).']
    ]
  ],
  [
    'ford-mondeo-4', 'ford', 'Mondeo IV', 'Generația IV (2007–2014)', 2007, 2014, 'sedan',
    [4778, 1886, 1500, 2850, 540], 'Ford Mondeo (third generation)', 'Ford Mondeo',
    'O berlină uriașă cu confort și ținută de drum excelente, la prețuri SH adesea sub cele ale unui Golf din același an.',
    'O super-ofertă de drum lung la 4.500–6.500 €: 2.0 TDCi 140 CP e fiabil, spațios și 100% legal.',
    ['Spațiu imens și portbagaj de 540 litri', 'Motorul 2.0 TDCi (PSA) de 140 CP e foarte fiabil și legal', 'Preț SH extrem de avantajos'],
    ['Lungă și lată (4,78 m) pentru parcările din oraș', 'Evită cutia automată PowerShift cu dublu ambreiaj'],
    [
      ['16-tivct-120', '1.6 Ti-VCT 120', 'KGBA', 'benzina', 1596, 88, 120, 1435, 'Manuală 5', 'FWD', 'Euro 5', 6.9, 159, 4900, '2010–2014', [82, 89, 73, 94], 'Aspirat simplu și legal.'],
      ['16-tdci-115', '1.6 TDCi 115', 'T1BA', 'diesel', 1560, 85, 115, 1496, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 114, 5200, '2011–2014', [86, 85, 91, 93], 'Consum foarte mic pentru o mașină așa mare.'],
      ['20-tdci-140', '2.0 TDCi 140', 'UFBA', 'diesel', 1997, 103, 140, 1557, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 139, 5900, '2010–2014', [95, 90, 86, 92], '140 CP, super fiabil și 100% legal (0,0662 kW/kg)!']
    ]
  ],
  [
    'ford-mondeo-5', 'ford', 'Mondeo V', 'Generația V (2015–2022)', 2015, 2022, 'break',
    [4867, 1852, 1501, 2850, 525], 'Ford Mondeo (fourth generation)', 'Ford Mondeo',
    'Design frontal sportiv stil Aston Martin, liniște la interior și motorul 2.0 TDCi 150 CP complet legal!',
    'O mașină mare și confortabilă la 11.000–15.000 € unde 2.0 TDCi 150 și 2.0 Hybrid intră legal.',
    ['Confort de clasă mare și stabilitate excelentă', '2.0 TDCi 150 și 1.5 TDCi 120 sunt 100% legale', 'Design foarte arătos'],
    ['Lungime de 4,87 m', 'La 2.0 Hybrid portbagajul e mai mic din cauza bateriei'],
    [
      ['15-tdci-120', '1.5 TDCi 120', 'UGCA', 'diesel', 1499, 88, 120, 1515, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 107, 11200, '2015–2019', [86, 86, 94, 85], 'Consum foarte mic și legal cu marjă uriașă.'],
      ['20-tdci-150', '2.0 TDCi 150', 'T7CE', 'diesel', 1997, 110, 150, 1585, 'Manuală 6', 'FWD', 'Euro 6', 5.1, 125, 12900, '2015–2022', [95, 89, 89, 83], '150 CP, super confortabil și 100% legal (0,0694 kW/kg)!'],
      ['20-tdci-180', '2.0 TDCi 180', 'T8CA', 'diesel', 1997, 132, 180, 1605, 'Automată', 'FWD', 'Euro 6', 5.6, 139, 13900, '2015–2020', [88, 86, 85, 80], 'Interzis pentru începători (0,0822 kW/kg).']
    ]
  ],
  [
    'ford-puma', 'ford', 'Puma', 'Generația I (2020–2026)', 2020, 2026, 'suv',
    [4186, 1805, 1536, 2588, 456], 'Ford Puma (crossover)', 'Ford Puma',
    'Produsă la Craiova în România! Un crossover agil, arătos și extrem de practic datorită compartimentului MegaBox de sub podeaua portbagajului.',
    'Unul dintre cele mai populare crossovere noi din România: 1.0 EcoBoost 125 MHEV e 100% legal (0,0719 kW/kg)!',
    ['Fabricată în România, cu revânzare excelentă', 'Portbagaj imens pentru clasa ei (456 l cu MegaBox)', '1.0 EcoBoost 125 MHEV (manuală sau automată) este 100% legală!'],
    ['Versiunile 155 CP și ST depășesc pragul legal', 'Suspensie ușor sportivă pe jante mari'],
    [
      ['10-mhev-125', '1.0 EcoBoost 125 MHEV', 'B7JA', 'benzina', 999, 92, 125, 1280, 'Manuală 6', 'FWD', 'Euro 6', 5.4, 121, 16900, '2020–2026', [98, 86, 87, 79], 'Vedeta Puma: 125 CP, agil, pe lanț și 100% legal (0,0719 kW/kg)!'],
      ['10-mhev-125-at', '1.0 EcoBoost 125 AT7', 'B7JA AT7', 'benzina', 999, 92, 125, 1334, 'Automată', 'FWD', 'Euro 6', 5.7, 129, 18800, '2021–2026', [95, 85, 84, 76], 'Cutie automată în 7 trepte și 100% legală (0,0690 kW/kg).'],
      ['15-ecoblue-120', '1.5 EcoBlue 120', 'ZTJA', 'diesel', 1499, 88, 120, 1353, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 118, 16400, '2020–2022', [84, 85, 94, 79], 'Consum excelent la drum lung, 100% legal.'],
      ['10-mhev-155', '1.0 EcoBoost 155 MHEV', 'BZJA', 'benzina', 999, 114, 155, 1280, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 125, 19400, '2020–2025', [88, 85, 84, 74], 'Interzis pentru începători (0,0891 kW/kg).']
    ]
  ],
  [
    'ford-kuga-1', 'ford', 'Kuga I', 'Generația I (2008–2012)', 2008, 2012, 'suv',
    [4443, 1842, 1710, 2690, 410], 'Ford Kuga', 'Ford Kuga',
    'SUV compact accesibil cu comportament excelent pe asfalt și motorul diesel 2.0 TDCi 136/140 CP legal și fiabil.',
    'Un SUV cinstit sub 7.500 € care se conduce aproape la fel de bine ca un Focus.',
    ['2.0 TDCi 136/140 CP e legal și rezistent', 'Ținută de drum excelentă pentru un SUV', 'Preț accesibil la SH'],
    ['Portbagaj modest față de Kuga II', 'Consum urban mai mare pe versiunile AWD'],
    [
      ['20-tdci-136', '2.0 TDCi 136 4x4', 'G6DG', 'diesel', 1997, 100, 136, 1613, 'Manuală 6', 'AWD', 'Euro 4', 6.4, 169, 6400, '2008–2010', [89, 88, 79, 91], '4x4 capabil și 100% legal (0,0620 kW/kg).'],
      ['20-tdci-140', '2.0 TDCi 140', 'UFDA', 'diesel', 1997, 103, 140, 1584, 'Manuală 6', 'FWD', 'Euro 5', 5.9, 154, 7200, '2010–2012', [92, 89, 83, 89], 'Euro 5 fiabil și confortabil sub limită (0,0650 kW/kg).'],
      ['20-tdci-163', '2.0 TDCi 163 4x4', 'TXDA', 'diesel', 1997, 120, 163, 1613, 'Manuală 6', 'AWD', 'Euro 5', 6.3, 165, 7600, '2010–2012', [86, 88, 79, 88], 'Chiar la limită (0,0744 kW/kg — verifică masa din talon!).']
    ]
  ],
  [
    'ford-kuga-2', 'ford', 'Kuga II', 'Generația II (2013–2019)', 2013, 2019, 'suv',
    [4524, 1838, 1703, 2690, 456], 'Ford Kuga (second generation)', 'Ford Kuga',
    'Unul dintre cele mai bine vândute SUV-uri SH din România: spațios, sigur și cu dieselul 2.0 TDCi 150 CP complet legal!',
    'Alegere solidă între 10.500 € și 14.500 €: mergi pe 1.5 TDCi 120 sau 2.0 TDCi 150 cu cutie manuală.',
    ['2.0 TDCi 150 CP e 100% legal și foarte fiabil', 'Interior confortabil și poziție înaltă', 'Preț mai accesibil decât VW Tiguan din același an'],
    ['1.5 EcoBoost 150 pe benzină consumă destul de mult în oraș', 'Evită cutia automată PowerShift cu istoric neclar'],
    [
      ['15-tdci-120', '1.5 TDCi 120', 'XWMA', 'diesel', 1499, 88, 120, 1591, 'Manuală 6', 'FWD', 'Euro 6', 4.9, 115, 11400, '2016–2019', [90, 86, 91, 85], 'Super economic și cu marjă legală uriașă.'],
      ['20-tdci-150', '2.0 TDCi 150', 'T7MA', 'diesel', 1997, 110, 150, 1614, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 122, 12600, '2014–2019', [96, 89, 88, 83], '150 CP, fiabil și 100% legal (0,0682 kW/kg)!'],
      ['15-ecoboost-150', '1.5 EcoBoost 150', 'BNMA', 'benzina', 1498, 110, 150, 1579, 'Manuală 6', 'FWD', 'Euro 6', 7.3, 145, 11900, '2015–2019', [86, 81, 70, 84], '150 CP benzină legal (0,0697 kW/kg), dar consumă mai mult în oraș.'],
      ['20-tdci-180', '2.0 TDCi 180 4x4', 'T8MA', 'diesel', 1997, 132, 180, 1716, 'Automată', 'AWD', 'Euro 6', 6.1, 140, 13900, '2015–2019', [88, 86, 81, 80], 'Zonă de amendă (0,0769 kW/kg) — mergi pe versiunea de 150 CP!']
    ]
  ],
  [
    'ford-kuga-3', 'ford', 'Kuga III', 'Generația III (2020–2026)', 2020, 2026, 'suv',
    [4614, 1883, 1678, 2710, 526], 'Ford Kuga', 'Ford Kuga',
    'SUV modern foarte apreciat în România mai ales în versiunile 2.5 Hybrid și PHEV (tehnologie de tip Toyota e-CVT) și 1.5/2.0 EcoBlue.',
    'SUV confortabil și modern: 1.5 EcoBoost 150 și 2.0 EcoBlue 150 sunt 100% legale.',
    ['Banchetă spate glisantă cu spațiu generos', '1.5 EcoBoost 150 și 1.5/2.0 EcoBlue sunt 100% legale', 'Sisteme moderne de siguranță'],
    ['2.5 FHEV 190 și PHEV 225/243 depășesc pragul legal', 'Interior mai simplu decât la rivalii germani'],
    [
      ['15-ecoboost-150', '1.5 EcoBoost 150', 'YZDA', 'benzina', 1496, 110, 150, 1564, 'Manuală 6', 'FWD', 'Euro 6', 6.6, 148, 19800, '2020–2026', [91, 85, 76, 74], '150 CP pe benzină, 100% legal (0,0703 kW/kg)!'],
      ['15-ecoblue-120', '1.5 EcoBlue 120 AT8', 'ZTDA', 'diesel', 1499, 88, 120, 1598, 'Automată', 'FWD', 'Euro 6', 4.9, 127, 19400, '2020–2023', [89, 84, 91, 75], 'Automat, super economic și 100% legal.'],
      ['20-ecoblue-150', '2.0 EcoBlue 150 MHEV', 'YLDA', 'diesel', 1995, 110, 150, 1680, 'Manuală 6', 'FWD', 'Euro 6', 5.0, 130, 21200, '2020–2023', [90, 86, 90, 72], 'Consum mic și confort excelent, legal (0,0655 kW/kg).'],
      ['25-phev-225', '2.5 Plug-in Hybrid 225', 'BGDC', 'phev', 2488, 165, 225, 1844, 'e-CVT', 'FWD', 'Euro 6', 1.4, 26, 24900, '2020–2025', [92, 88, 92, 66], 'Interzis pentru începători (putere sistem mare, peste 0,082 kW/kg).']
    ]
  ],
  [
    'ford-ecosport', 'ford', 'EcoSport', 'Generația II (2014–2023)', 2014, 2023, 'suv',
    [4096, 1765, 1653, 2519, 356], 'Ford EcoSport', 'Ford EcoSport',
    'Mini-SUV fabricat la Craiova: scurt (4,09 m), foarte înalt și accesibil la SH (9.500–13.500 €).',
    'Ușor de parcat în oraș și cu vizibilitate înaltă; alege 1.0 EcoBoost 100/125 (după 2018) sau 1.5 TDCi.',
    ['Fabricat la Craiova, piese ușor de găsit', 'Gardă la sol mare și lungime de doar 4,09 m', 'Toate motoarele populare sunt legale'],
    ['Ușa portbagajului se deschide lateral (cere spațiu în spate)', 'Portbagaj mai mic decât pe Puma'],
    [
      ['10-ecoboost-100', '1.0 EcoBoost 100', 'SFJC', 'benzina', 998, 74, 100, 1280, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 125, 10400, '2018–2023', [87, 83, 83, 87], 'Legal și ușor de condus în oraș.'],
      ['10-ecoboost-125', '1.0 EcoBoost 125', 'M1JC', 'benzina', 998, 92, 125, 1295, 'Manuală 6', 'FWD', 'Euro 6', 5.9, 128, 11900, '2018–2023', [93, 83, 82, 85], '125 CP și 100% legal (0,0710 kW/kg)!'],
      ['15-tdci-100', '1.5 EcoBlue 100', 'XVJC', 'diesel', 1499, 74, 100, 1345, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 115, 11400, '2018–2022', [86, 86, 94, 86], 'Consum foarte mic și legal cu marjă mare.']
    ]
  ],
  [
    'ford-c-max-2', 'ford', 'C-Max II', 'Generația II (2010–2019)', 2010, 2019, 'mpv',
    [4379, 1828, 1610, 2648, 471], 'Ford C-Max', 'Ford C-Max',
    'Un Focus mai înalt și mai spațios: păstrează direcția excelentă Ford dar oferă poziție ridicată și mult loc în cabină.',
    'O mașină de familie accesibilă SH (5.500–8.500 €) unde 1.6 Ti-VCT, 1.5/1.6 TDCi și 2.0 TDCi 140 sunt legale.',
    ['Se conduce mult mai plăcut decât alte monovolume', 'Poziție înaltă și spațiu generos', 'Prețuri SH prietenoase'],
    ['Design sobru', 'Evită 1.0 EcoBoost cu istoric neclar de distribuție'],
    [
      ['16-tivct-105', '1.6 Ti-VCT 105', 'IQDA', 'benzina', 1596, 77, 105, 1374, 'Manuală 5', 'FWD', 'Euro 5', 6.7, 149, 5900, '2010–2018', [86, 90, 75, 92], 'Aspirat simplu, rezistent și 100% legal.'],
      ['16-tdci-115', '1.6 TDCi 115', 'T1DA', 'diesel', 1560, 85, 115, 1390, 'Manuală 6', 'FWD', 'Euro 5', 4.8, 119, 6400, '2010–2015', [90, 85, 92, 91], 'Consum mic și 100% legal.'],
      ['15-tdci-120', '1.5 TDCi 120', 'XWDA', 'diesel', 1499, 88, 120, 1403, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 108, 7900, '2015–2019', [91, 86, 94, 89], 'Euro 6 economic și confortabil sub prag.'],
      ['20-tdci-140', '2.0 TDCi 140', 'UFDB', 'diesel', 1997, 103, 140, 1471, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 134, 6800, '2010–2015', [87, 89, 87, 90], '140 CP, super fiabil și legal (0,0700 kW/kg)!']
    ]
  ],
  [
    'ford-b-max', 'ford', 'B-Max', 'Generația I (2012–2017)', 2012, 2017, 'mpv',
    [4077, 1751, 1604, 2489, 318], 'Ford B-Max', 'Ford B-Max',
    'Produs la Craiova cu uși spate culisante fără stâlp central! Scurt cât o Fiesta, dar extrem de ușor de urcat și parcat.',
    'Super practic pentru oraș și acces ușor, cu motorul 1.4 90 CP aspirat super fiabil și 100% legal.',
    ['Uși culisante fără stâlp central — ideal în parcări înguste', 'Fabricat la Craiova, piese accesibile', '100% legal pe toate versiunile'],
    ['Portbagaj relativ mic (318 l)', 'Greutate mai mare decât pe Fiesta'],
    [
      ['14-90', '1.4 Duratec 90', 'SPJD', 'benzina', 1388, 66, 90, 1275, 'Manuală 5', 'FWD', 'Euro 5', 6.2, 139, 5900, '2012–2017', [88, 91, 79, 92], 'Aspirat în 4 cilindri, extrem de simplu și fiabil!'],
      ['10-ecoboost-100', '1.0 EcoBoost 100', 'SFJA', 'benzina', 998, 74, 100, 1279, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 114, 6400, '2012–2017', [86, 79, 87, 91], 'Agil și 100% legal; verifică cureaua umedă.'],
      ['15-tdci-75', '1.5 TDCi 75', 'UGJC', 'diesel', 1499, 55, 75, 1310, 'Manuală 5', 'FWD', 'Euro 6', 4.3, 104, 6600, '2012–2017', [84, 87, 96, 91], 'Consum minuscul și 100% legal.']
    ]
  ],
  [
    'ford-ka-plus', 'ford', 'Ka+', 'Generația III (2016–2020)', 2016, 2020, 'city',
    [3929, 1695, 1524, 2489, 270], 'Ford Ka', 'Ford Ka',
    'Mașină mică cu 5 uși simplă și robustă, construită pe platforma Fiesta cu motor aspirat 1.2 fără turbină.',
    'O variantă cinstită, modernă și 100% legală pentru începători care vor simplitate la 6.500–8.500 €.',
    ['Sub 4 metri cu 5 uși și interior surprinzător de încăpător', 'Motor aspirat simplu fără turbină', '100% legală pe toate motorizările'],
    ['Interior simplu din plastic tare', 'Mai puțin sprintenă pe autostradă'],
    [
      ['12-70', '1.2 Ti-VCT 70', 'B2KA', 'benzina', 1196, 51, 70, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 114, 6900, '2016–2020', [80, 90, 86, 91], 'Simplu, economic și foarte ieftin de întreținut.'],
      ['12-85', '1.2 Ti-VCT 85', 'YSKD', 'benzina', 1196, 63, 85, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.5, 117, 7800, '2016–2020', [86, 90, 85, 89], 'Versiunea mai vioaie, 100% legală și fiabilă.']
    ]
  ]
];
