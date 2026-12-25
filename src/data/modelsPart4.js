/**
 * Prag75 — Catalog modele auto Partea 4/5:
 * Modele mai vechi (1991–2016), buget redus (900 € – 12.000 €), clasice SH din România
 * și modele cunoscute pentru costuri mai mari de întreținere / fiabilitate redusă (34–86).
 * Format compact expandat determinist în src/data/cars.js.
 */

export const MODELS_PART_4 = [
  // ═══════════════════════════════════════════════════════════════════════════
  // DACIA CLASICE & DAEWOO ROMÂNIA (9 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'dacia-1310', 'dacia', '1310', 'Seria 1310 (1991–2004)', 1991, 2004, 'sedan',
    [4385, 1636, 1434, 2441, 420], 'Dacia 1310', 'Dacia 1300',
    'Simbolul auto al României, încă prezent pe piața SH foarte ieftină și la pasionați. Mecanică elementară, dar rugină frecventă și zero sisteme moderne de siguranță.',
    'Doar pentru buget extrem de mic sau pasiune — lipsește ABS/ESP și protecția modernă la impact.',
    ['Preț minim pe piața SH (sub 1.500 €)', 'Toate motoarele sunt mult sub limita legală', 'Se repară cu scule de bază'],
    ['Fără airbag-uri, ABS sau ESP', 'Rugină severă și fiabilitate modestă la exemplarele neîntreținute'],
    [
      ['14-carb-62', '1.4 Carburator 62', 'C1J', 'benzina', 1397, 46, 63, 940, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 185, 1100, '1991–2000', [72, 40, 62, 100], 'Carburator clasic; necesită reglaje dese și atenție la coroziune.'],
      ['16-inj-72', '1.6 Injecție 72', '106', 'benzina', 1557, 53, 72, 980, 'Manuală 5', 'FWD', 'Euro 4', 8.1, 192, 1350, '1998–2004', [68, 44, 59, 99], 'Versiunea cu injecție monopunct/multipunct, ceva mai ușor de pornit iarna.']
    ]
  ],
  [
    'dacia-supernova', 'dacia', 'SupeRNova', 'Generația I (2000–2003)', 2000, 2003, 'hatchback',
    [4085, 1665, 1435, 2475, 330], 'Dacia SupeRNova', 'Dacia Nova',
    'Primul model Dacia echipat cu motor și cutie Renault (1.4 MPI). Simplu și ieftin, dar cu caroserie predispusă la rugină.',
    'O variantă foarte ieftină pentru antrenament, cu motor Renault fiabil dar caroserie fragilă.',
    ['Motor Renault 1.4 E7J simplu', 'Preț de achiziție în jur de 1.100 €', 'Legală 100%'],
    ['Caroserie care ruginește rapid', 'Siguranță pasivă depășită'],
    [
      ['14-mpi-75', '1.4 MPI 75', 'E7J', 'benzina', 1390, 55, 75, 950, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 164, 1100, '2000–2003', [60, 48, 70, 100], 'Motorul Renault rezistă bine, punctul slab rămâne tabla și instalația electrică.']
    ]
  ],
  [
    'dacia-solenza', 'dacia', 'Solenza', 'Generația I (2003–2005)', 2003, 2005, 'hatchback',
    [4085, 1665, 1435, 2475, 330], 'Dacia Solenza', 'Dacia SupeRNova',
    'Succesorul direct al SupeRNova, disponibil inclusiv cu motor 1.9 diesel aspirat. Încă apare la anunțuri sub 1.600 €.',
    'Buget minim pentru primii kilometri, dar mai bine merită un Logan I sau Sandero I dacă bugetul permite.',
    ['Foarte ieftină la cumpărare și piese', 'Ușor de condus în oraș', 'Legală pe toate variantele'],
    ['Siguranță redusă, rar cu ABS', 'Probleme frecvente de rugină'],
    [
      ['14-mpi-75', '1.4 MPI 75', 'K7J', 'benzina', 1390, 55, 75, 965, 'Manuală 5', 'FWD', 'Euro 4', 6.8, 162, 1300, '2003–2005', [66, 52, 71, 99], 'Același motor 1.4 MPI simplu preluat apoi pe Logan.'],
      ['19-d-63', '1.9 D 63', 'F8Q', 'diesel', 1870, 46, 63, 1055, 'Manuală 5', 'FWD', 'Euro 4', 5.6, 149, 1450, '2003–2005', [54, 58, 82, 99], 'Diesel aspirat lent și zgomotos, dar foarte simplu mecanic.']
    ]
  ],
  [
    'daewoo-tico', 'daewoo', 'Tico', 'Generația I (1991–2001)', 1991, 2001, 'city',
    [3340, 1400, 1395, 2335, 125], 'Daewoo Tico', 'Suzuki Alto',
    'Micro-citadina asamblată la Craiova pe bază Suzuki Alto, celebră pentru dimensiunile minuscule și consumul mic.',
    'Extrem de ușor de parcat, dar lipsa totală de siguranță modernă o face nepotrivită pentru drumuri extraurbane.',
    ['Se parchează aproape oriunde (3,34 m)', 'Consum mic în oraș', 'Preț sub 1.000 €'],
    ['Siguranță extrem de slabă la impact', 'Vârstă mare și rugină avansată'],
    [
      ['08-41', '0.8 41 CP', 'F8C', 'benzina', 796, 30, 41, 680, 'Manuală 5', 'FWD', 'Euro 4', 5.4, 130, 950, '1991–2001', [58, 50, 84, 100], 'Motor în 3 cilindri pe carburator; foarte ușoară (680 kg), strict pentru oraș.']
    ]
  ],
  [
    'daewoo-matiz', 'daewoo', 'Matiz', 'Generația I M100/M150 (1998–2008)', 1998, 2008, 'city',
    [3495, 1495, 1485, 2340, 155], 'Daewoo Matiz', 'Chevrolet Spark',
    'Una dintre cele mai populare prime mașini ieftine din România. Minusculă, cu vizibilitate bună și taxe de nimic.',
    'Bună ca primă mașină strict urbană sub 1.500 €, dar atenție la rugină pe lonjeroane și praguri.',
    ['Ultra-ușor de parcat (3,49 m)', 'Impozit și piese extrem de ieftine', 'Legală 100%'],
    ['Rugină severă pe exemplarele neîngrijite', 'Stabilitate modestă pe autostradă și siguranță slabă'],
    [
      ['08-52', '0.8 52 CP', 'F8CV', 'benzina', 796, 38, 52, 815, 'Manuală 5', 'FWD', 'Euro 4', 6.1, 145, 1150, '1998–2008', [82, 54, 78, 100], 'Foarte agilă prin oraș; motorul de 0.8 consumă puțin dar suferă la drum lung.'],
      ['10-64', '1.0 64 CP', 'B10S', 'benzina', 995, 47, 64, 850, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 152, 1400, '2003–2008', [64, 56, 76, 99], 'Varianta în 4 cilindri, mai rafinată și mai rară pe piața SH.']
    ]
  ],
  [
    'daewoo-cielo', 'daewoo', 'Cielo', 'Generația I (1995–2007)', 1995, 2007, 'sedan',
    [4482, 1662, 1393, 2520, 530], 'Daewoo Nexia', 'Daewoo Nexia',
    'Berlina clasică produsă la Craiova pe platformă Opel Kadett, cu portbagaj mare și motoare 1.5 simple.',
    'Doar pentru buget sub 1.500 € — consumă destul de mult în oraș și rugina e principala problemă.',
    ['Portbagaj mare (530 L) la preț minuscul', 'Piese ieftine', 'Legală pe toate variantele'],
    ['Consum urban ridicat (9–10 l/100km)', 'Coroziune frecventă și siguranță depășită'],
    [
      ['15-8v-75', '1.5 8V 75', 'G15MF', 'benzina', 1498, 55, 75, 1025, 'Manuală 5', 'FWD', 'Euro 4', 7.9, 188, 1200, '1995–2004', [70, 50, 60, 100], 'Motor simplu în 8 supape, fiabil mecanic dar gurmand în oraș.'],
      ['15-16v-86', '1.5 16V 86', 'A15MF', 'benzina', 1498, 63, 86, 1065, 'Manuală 5', 'FWD', 'Euro 4', 7.6, 180, 1450, '1999–2007', [62, 48, 63, 99], 'Ceva mai sprinten; atenție la garnitura de chiulasă și electrică.']
    ]
  ],
  [
    'daewoo-nubira-2', 'daewoo', 'Nubira II', 'Generația II (1999–2008)', 1999, 2008, 'sedan',
    [4495, 1700, 1430, 2570, 370], 'Daewoo Nubira', 'Daewoo Nubira',
    'Berlină compactă spațioasă asamblată în România, ieftină pe piața SH, dar cu fiabilitate sub medie și consum mare.',
    'Atenție la consumul mare de benzină și uzura generală — merită doar dacă are GPL omologat și ITP curat.',
    ['Confort decent pentru prețul de ~1.500 €', 'Motorul 1.6 este legal', 'Spațioasă pentru 4 persoane'],
    ['Fiabilitate scăzută pe electrică și suspensie', 'Consum mare în oraș (10+ l/100km)'],
    [
      ['16-16v-106', '1.6 16V 106', 'A16DMS', 'benzina', 1598, 78, 106, 1185, 'Manuală 5', 'FWD', 'Euro 4', 8.1, 192, 1450, '1999–2008', [58, 45, 58, 99], 'Legală (0,0658 kW/kg), dar cu consum ridicat și probleme frecvente de senzori.']
    ]
  ],
  [
    'daewoo-lacetti', 'daewoo', 'Lacetti', 'Generația I (2004–2011)', 2004, 2011, 'hatchback',
    [4295, 1725, 1445, 2600, 275], 'Daewoo Lacetti', 'Chevrolet Lacetti',
    'Compactă desenată de Giugiaro, vândută ca Daewoo și Chevrolet. Ieftină SH, dar cu fiabilitate mediocră și consum mare pe benzină.',
    'Accesibilă în jur de 2.100 €, dar verifică atent scurgerile de ulei și rugina.',
    ['Preț mic pe piața second-hand', 'Spațiu interior surprinzător de bun', 'Legală pe 1.4 și 1.6'],
    ['Consum mare de benzină', 'Piese de caroserie mai greu de găsit decât la Golf/Astra'],
    [
      ['14-16v-95', '1.4 16V 95', 'F14D3', 'benzina', 1399, 70, 95, 1190, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 173, 2000, '2004–2011', [55, 52, 66, 98], 'Motor aspirat simplu, legal dar lent la turații joase.'],
      ['16-16v-109', '1.6 16V 109', 'F16D3', 'benzina', 1598, 80, 109, 1215, 'Manuală 5', 'FWD', 'Euro 4', 7.6, 181, 2300, '2004–2011', [56, 50, 63, 97], 'Legal (0,0658 kW/kg), adesea convertit pe GPL.']
    ]
  ],
  [
    'rover-75', 'rover', '75', 'Generația I (1999–2005)', 1999, 2005, 'sedan',
    [4745, 1778, 1427, 2745, 432], 'Rover 75', 'Rover 75',
    'Berlină britanică elegantă cu interior retro, foarte ieftină SH în România dar recunoscută pentru garnitura de chiulasă sensibilă la motoarele K-Series și piese greu de găsit.',
    'De evitat ca primă mașină dacă nu ești pasionat — reparațiile pot depăși rapid valoarea mașinii.',
    ['Interior luxos retro la ~2.200 €', 'Dieselul 2.0 CDT de origine BMW este legal și rezistent'],
    ['Fiabilitate foarte slabă pe benzină K-Series (chiulasă)', 'Piese rare și mecanici puțini'],
    [
      ['18-120', '1.8 120 CP', '18K4F', 'benzina', 1796, 88, 120, 1415, 'Manuală 5', 'FWD', 'Euro 4', 8.0, 189, 2100, '1999–2005', [42, 36, 59, 98], 'Celebru pentru arderea garniturii de chiulasă; risc mare de costuri.'],
      ['20-cdt-116', '2.0 CDT 116', 'M47R', 'diesel', 1951, 85, 116, 1510, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 156, 2500, '1999–2005', [48, 54, 79, 97], 'Motor diesel derivat din BMW M47 — singura alegere rezonabilă pe Rover 75.']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // VOLKSWAGEN VECHI & GAMA EXTINSĂ (13 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'volkswagen-golf-3', 'volkswagen', 'Golf III', 'Generația III (1991–1998)', 1991, 1998, 'hatchback',
    [4020, 1695, 1425, 2475, 330], 'Volkswagen Golf Mk3', 'Volkswagen Golf',
    'Clasic al anilor ’90 care a introdus faimosul 1.9 TDI în România. Mecanic simplu, dar vârsta de ~30 de ani aduce rugină masivă.',
    'O piesă de istorie auto ieftină, însă pentru siguranța unui începător merită măcar Golf IV/V.',
    ['Motoare 1.9 TDI și 1.8 extrem de simple', 'Preț mic pe piața SH (~1.600 €)'],
    ['Rugină gravă pe podea și aripi', 'Siguranță mult sub standardele actuale'],
    [
      ['14-60', '1.4 60 CP', 'ABD', 'benzina', 1391, 44, 60, 1015, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 165, 1400, '1991–1997', [62, 54, 71, 99], 'Simplu și legal, dar lent și greu de găsit fără rugină.'],
      ['19-tdi-90', '1.9 TDI 90', '1Z/AHU', 'diesel', 1896, 66, 90, 1135, 'Manuală 5', 'FWD', 'Euro 4', 5.1, 136, 1850, '1993–1998', [76, 66, 88, 98], 'Motorul legendar care a făcut 500.000 km, dar caroseria e punctul slab.'],
      ['28-vr6-174', '2.8 VR6 174', 'AAA', 'benzina', 2792, 128, 174, 1230, 'Manuală 5', 'FWD', 'Euro 4', 10.6, 250, 7500, '1992–1997', [54, 52, 32, 84], 'Clasică de colecție; raport 0,1041 kW/kg — interzisă începătorilor.']
    ]
  ],
  [
    'volkswagen-bora', 'volkswagen', 'Bora', 'Generația I (1998–2005)', 1998, 2005, 'sedan',
    [4376, 1735, 1446, 2513, 455], 'Volkswagen Bora', 'Volkswagen Jetta',
    'Varianta sedan a lui Golf IV, extrem de populară în România cu legendarul 1.9 TDI ALH/ASZ.',
    'O berlină ieftină (2.000–3.200 €) și robustă mecanic, cu 1.6 16V și 1.9 TDI 90/101/115 CP legale.',
    ['Motoare 1.9 TDI foarte durabile', 'Portbagaj generos (455 L)', 'Piese ieftine oriunde'],
    ['Exemplare cu 300.000+ km reali', 'Impozit crescut din 2026 la Euro 3/4'],
    [
      ['16-16v-105', '1.6 16V 105', 'AZD/BCB', 'benzina', 1598, 77, 105, 1220, 'Manuală 5', 'FWD', 'Euro 4', 7.2, 172, 2050, '2000–2005', [74, 66, 67, 98], 'Benzină aspirat legal (0,0631 kW/kg); atenție la consumul de ulei la rece.'],
      ['19-tdi-90', '1.9 TDI 90 (ALH)', 'ALH', 'diesel', 1896, 66, 90, 1285, 'Manuală 5', 'FWD', 'Euro 4', 5.0, 135, 2400, '1998–2004', [88, 76, 89, 97], 'Unul dintre cele mai rezistente dieseluri construite vreodată.'],
      ['19-tdi-131', '1.9 TDI 131 (ASZ)', 'ASZ', 'diesel', 1896, 96, 131, 1345, 'Manuală 6', 'FWD', 'Euro 4', 5.3, 143, 2850, '2001–2005', [80, 74, 86, 96], 'Legal la limită (0,0714 kW/kg) și foarte sprinten.']
    ]
  ],
  [
    'volkswagen-passat-b5', 'volkswagen', 'Passat B5 / B5.5', 'Generația V (1996–2005)', 1996, 2005, 'sedan',
    [4703, 1746, 1462, 2703, 475], 'Volkswagen Passat (B5)', 'Volkswagen Passat',
    'Unul dintre cele mai iubite autoturisme din istoria pieței SH românești. Confortabil, spațios și cu motorul 1.9 TDI aproape indestructibil.',
    'Excelentă la 2.200–3.500 € pe 1.9 TDI 101/131 CP (ambele legale datorită masei!), dar verifică brațele suspensiei față.',
    ['1.9 TDI 131 CP AWX/AVF este 100% legal pe Passat', 'Foarte spațios și stabil la drum lung', 'Piese din belșug'],
    ['Suspensia față multi-link costisitoare dacă e uzată', 'Majoritatea au peste 350.000 km'],
    [
      ['16-102', '1.6 MPI 102', 'ALZ', 'benzina', 1595, 75, 102, 1320, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 187, 1950, '2000–2005', [72, 70, 62, 98], 'Motor aspirat simplu, cam lent pentru caroserie dar legal și ușor de reparat.'],
      ['19-tdi-101', '1.9 TDI 101 (AVB)', 'AVB', 'diesel', 1896, 74, 101, 1410, 'Manuală 5', 'FWD', 'Euro 4', 5.5, 148, 2450, '2000–2005', [86, 76, 85, 97], 'Foarte economic și legal (0,0525 kW/kg).'],
      ['19-tdi-131', '1.9 TDI 131 (AVF)', 'AVF/AWX', 'diesel', 1896, 96, 131, 1435, 'Manuală 6', 'FWD', 'Euro 4', 5.7, 154, 3100, '2000–2005', [95, 78, 83, 95], 'Regele SH al României: 131 CP și totuși 100% legal (0,0669 kW/kg).'],
      ['18-t-150', '1.8 T 150', 'AWT', 'benzina', 1781, 110, 150, 1395, 'Manuală 5', 'FWD', 'Euro 4', 8.3, 199, 2900, '2000–2005', [68, 62, 57, 96], 'Depășește ușor pragul (0,0789 kW/kg → zonă de amendă fără suspendare).']
    ]
  ],
  [
    'volkswagen-lupo', 'volkswagen', 'Lupo', 'Generația I (1998–2005)', 1998, 2005, 'city',
    [3527, 1639, 1459, 2323, 130], 'Volkswagen Lupo', 'Volkswagen Lupo',
    'Citadină minusculă dar solid construită de VW, cu variante extrem de economice precum 1.4 TDI și 1.2 TDI 3L.',
    'Super simpatică și ușor de parcat sub 2.500 €, perfectă pentru oraș.',
    ['Doar 3,52 m lungime — parcare ușoară', 'Calitate mai bună decât alte mini-uri din anii 2000', 'Consum minuscul'],
    ['Portbagaj simbolic (130 L)', 'Doar 2 uși și spațiu mic în spate'],
    [
      ['10-50', '1.0 MPI 50', 'AUC', 'benzina', 999, 37, 50, 920, 'Manuală 5', 'FWD', 'Euro 4', 5.8, 139, 1800, '1998–2005', [62, 66, 81, 98], 'Ideal pentru oraș; taxe și RCA minime.'],
      ['14-16v-75', '1.4 16V 75', 'AHW/BBY', 'benzina', 1390, 55, 75, 970, 'Manuală 5', 'FWD', 'Euro 4', 6.3, 151, 2150, '1998–2005', [68, 64, 76, 98], 'Mai versatil în afara orașului, confortabil sub limita legală.'],
      ['14-tdi-75', '1.4 TDI 75', 'AMF', 'diesel', 1422, 55, 75, 1020, 'Manuală 5', 'FWD', 'Euro 4', 4.4, 119, 2300, '1999–2005', [60, 68, 94, 97], 'Diesel în 3 cilindri zgomotos dar cu consum sub 4,5 l/100km.']
    ]
  ],
  [
    'volkswagen-new-beetle', 'volkswagen', 'New Beetle', 'Generația I (1998–2010)', 1998, 2010, 'coupe',
    [4081, 1724, 1498, 2515, 209], 'Volkswagen New Beetle', 'Volkswagen Beetle',
    'Design iconic pe platformă tehnică de VW Golf IV — mult stil pentru un tânăr, dar vizibilitate și portbagaj modeste.',
    'O alegere cu personalitate sub 4.500 € dacă vrei ceva diferit, dar verifică 1.6 benzină sau 1.9 TDI.',
    ['Design distinctiv adorat de tineri', 'Mecanică comună cu Golf IV (piese ușor de găsit)'],
    ['Portbagaj mic și loc limitat în spate', 'Bord foarte adânc — necesită obișnuință la parcare'],
    [
      ['16-102', '1.6 MPI 102', 'BFS', 'benzina', 1595, 75, 102, 1235, 'Manuală 5', 'FWD', 'Euro 4', 7.6, 182, 3400, '2000–2010', [66, 66, 64, 95], 'Simplu, legal (0,0607 kW/kg) și ieftin de reparat.'],
      ['19-tdi-105', '1.9 TDI 105', 'BSW', 'diesel', 1896, 77, 105, 1320, 'Manuală 5', 'FWD', 'Euro 4', 5.4, 145, 3900, '2005–2010', [68, 72, 86, 94], 'Consum bun și motor durabil.'],
      ['18-t-150', '1.8 T 150', 'AWU', 'benzina', 1781, 110, 150, 1300, 'Manuală 5', 'FWD', 'Euro 4', 8.4, 202, 4600, '1999–2010', [56, 60, 56, 92], 'Raport 0,0846 kW/kg — interzisă începătorilor (suspendare 90 zile).']
    ]
  ],
  [
    'volkswagen-sharan-1', 'volkswagen', 'Sharan I', 'Generația I (1995–2010)', 1995, 2010, 'mpv',
    [4634, 1810, 1730, 2841, 852], 'Volkswagen Sharan', 'Volkswagen Sharan',
    'Monovolum mare de 7 locuri foarte prezent în România, dar greu de parcat și cu probleme electrice la exemplarele vechi.',
    'Legală datorită greutății mari (~1.700 kg), însă dimensiunile și electrica o fac dificilă pentru un începător.',
    ['7 locuri și spațiu uriaș', '1.9 TDI 115/131 CP legal datorită masei mari'],
    ['Fiabilitate electrică slabă (climatronic, geamuri, încuietori)', 'Voluminoasă în oraș'],
    [
      ['19-tdi-116', '1.9 TDI 116', 'AUY', 'diesel', 1896, 85, 116, 1690, 'Manuală 6', 'FWD', 'Euro 4', 6.4, 172, 3100, '2000–2010', [72, 58, 75, 95], 'Motor bun, dar caroseria și electronica cedează des.'],
      ['20-tdi-140', '2.0 TDI 140', 'BRT', 'diesel', 1968, 103, 140, 1735, 'Manuală 6', 'FWD', 'Euro 4', 6.7, 178, 3800, '2005–2010', [66, 52, 72, 94], 'Legală (0,0594 kW/kg), dar atenție la pompa de ulei pe 2.0 TDI PD.']
    ]
  ],
  [
    'volkswagen-touareg-1', 'volkswagen', 'Touareg I (7L)', 'Generația I (2002–2010)', 2002, 2010, 'suv',
    [4754, 1928, 1726, 2855, 555], 'Volkswagen Touareg', 'Volkswagen Touareg',
    'SUV premium mare care a ajuns foarte ieftin la cumpărare (~5.500 €), dar rămâne o capcană financiară la întreținere, impozit (2.5–3.0 l) și suspensie pneumatică.',
    'Atenție! Deși 2.5 TDI e legal datorită masei de 2,2 tone, costurile de service și impozitul sunt uriașe pentru un începător.',
    ['Confort și tracțiune 4x4 serioasă', '2.5 TDI intră sub 0,075 kW/kg datorită greutății de 2.250 kg'],
    ['Fiabilitate slabă (suspensie pneumatică, electronică, 2.5 TDI R5)', 'Impozit auto uriaș (> 1.500–3.000 lei/an) și consum de 10–13 l'],
    [
      ['25-tdi-174', '2.5 TDI R5 174', 'BAC/BPE', 'diesel', 2461, 128, 174, 2245, 'Automată 6', 'AWD', 'Euro 4', 10.1, 267, 5400, '2003–2010', [74, 44, 38, 90], 'Paradox legal: 174 CP dar doar 0,0570 kW/kg la 2,24 tone! Costuri mari de reparații.'],
      ['30-tdi-224', '3.0 V6 TDI 224', 'BKS', 'diesel', 2967, 165, 224, 2321, 'Automată 6', 'AWD', 'Euro 4', 10.7, 283, 6800, '2004–2008', [82, 54, 35, 86], '0,0711 kW/kg (legal pe masa proprie!), dar impozitul de 3.0 și mentenanța sunt uriașe.'],
      ['30-tdi-240', '3.0 V6 TDI 240', 'CASA', 'diesel', 2967, 176, 239, 2321, 'Automată 6', 'AWD', 'Euro 5', 9.9, 262, 8500, '2007–2010', [78, 56, 40, 82], '0,0758 kW/kg — zonă de amendă fără suspendare + costuri premium.']
    ]
  ],
  [
    'volkswagen-touareg-2', 'volkswagen', 'Touareg II (7P)', 'Generația II (2010–2018)', 2010, 2018, 'suv',
    [4795, 1940, 1709, 2893, 580], 'Volkswagen Touareg', 'Volkswagen Touareg',
    'A doua generație Touareg a rezolvat multe probleme ale primului model, fiind un SUV foarte popular SH cu 3.0 V6 TDI.',
    'SUV mare și scump de întreținut; varianta 204 CP intră legală datorită masei, dar 245/262 CP depășesc pragul.',
    ['Rafinament excelent și cutie Tiptronic 8 trepte', 'Versiunea 3.0 TDI 204 CP e legală la limită'],
    ['Impozit 3.000 cm³ foarte ridicat', 'Întreținere de clasă premium și dimensiuni mari (4,80 m)'],
    [
      ['30-tdi-204', '3.0 V6 TDI 204', 'CASD/CJMA', 'diesel', 2967, 150, 204, 2153, 'Automată 8', 'AWD', 'Euro 5', 7.4, 195, 14900, '2010–2018', [76, 66, 62, 72], 'Legal (0,0697 kW/kg) grație masei de peste 2,1 tone.'],
      ['30-tdi-245', '3.0 V6 TDI 245', 'CRCA', 'diesel', 2967, 180, 245, 2174, 'Automată 8', 'AWD', 'Euro 5', 7.5, 197, 16800, '2011–2014', [84, 65, 60, 68], '0,0828 kW/kg — depășește pragul de suspendare 90 zile.'],
      ['30-tdi-262', '3.0 V6 TDI 262', 'CVVA', 'diesel', 2967, 193, 262, 2185, 'Automată 8', 'AWD', 'Euro 6', 6.9, 180, 19800, '2014–2018', [82, 66, 66, 62], '0,0883 kW/kg — interzis începătorilor (suspendare 90 zile).']
    ]
  ],
  [
    'volkswagen-passat-cc', 'volkswagen', 'Passat CC / CC', 'Generația I (2008–2016)', 2008, 2016, 'coupe',
    [4799, 1855, 1417, 2711, 532], 'Volkswagen CC', 'Volkswagen CC',
    'Coupé cu 4 uși foarte râvnit de tinerii din România pentru designul fără rame la geamuri. Atenție la 1.8 TSI (consum ulei) și DSG uzat.',
    '2.0 TDI 140 CP este legal datorită masei (~1.515 kg) și arată spectaculos, dar evită 1.8 TSI din 2008–2012!',
    ['Design coupé spectaculos cu 4 uși', '2.0 TDI 140 CP este 100% legal (0,0680 kW/kg)'],
    ['1.8 TSI și 2.0 TSI EA888 Gen2 consumă masiv ulei', 'Vizibilitate spate redusă'],
    [
      ['20-tdi-140', '2.0 TDI 140', 'CBAB/CFFB', 'diesel', 1968, 103, 140, 1515, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 139, 7900, '2008–2015', [88, 66, 85, 84], 'Cea mai sigură alegere pe CC: legal și consum mic.'],
      ['18-tsi-160', '1.8 TSI 160', 'CDAA', 'benzina', 1798, 118, 160, 1455, 'Manuală 6', 'FWD', 'Euro 5', 7.3, 171, 6900, '2008–2012', [68, 44, 65, 86], 'Atenție: motor celebru pentru segmenți/consum ulei + 0,0811 kW/kg (amendă).'],
      ['20-tdi-177', '2.0 TDI 177 DSG', 'CFGC', 'diesel', 1968, 130, 177, 1585, 'DSG 6', 'FWD', 'Euro 5', 5.5, 144, 9600, '2012–2016', [84, 66, 82, 80], '0,0820 kW/kg — chiar la limita zonei de amendă (verifică CIV exact!).']
    ]
  ],
  [
    'volkswagen-scirocco-3', 'volkswagen', 'Scirocco III', 'Generația III (2008–2017)', 2008, 2017, 'coupe',
    [4256, 1810, 1404, 2578, 312], 'Volkswagen Scirocco', 'Volkswagen Scirocco',
    'Coupé sportiv pe platformă de Golf, foarte căutat de tineri. Motoarele 1.4 TSI Twincharger (160 CP) au însă reputație foarte proastă de fiabilitate.',
    'Doar 1.4 TSI 122/125 CP sau 2.0 TDI 140 CP sunt legale — evită categoric 1.4 TSI 160 CP CAVD!',
    ['Aspect sportiv autentic', '1.4 TSI 122 CP și 2.0 TDI 140 CP intră sub limită'],
    ['1.4 TSI 160 CP (CAVD) are probleme grave cu pistoanele și lanțul', 'Vizibilitate redusă în spate'],
    [
      ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 122, 1244, 'Manuală 6', 'FWD', 'Euro 5', 6.4, 149, 6900, '2008–2014', [72, 56, 74, 86], 'Legal la limită (0,0723 kW/kg); verifică lanțul de distribuție.'],
      ['14-tsi-160', '1.4 TSI 160 Twincharger', 'CAVD', 'benzina', 1390, 118, 160, 1271, 'Manuală 6', 'FWD', 'Euro 5', 6.6, 154, 6600, '2008–2014', [64, 38, 72, 87], 'Motor de evitat (fiabilitate foarte slabă) + 0,0928 kW/kg (suspendare 90 zile).'],
      ['20-tdi-140', '2.0 TDI 140', 'CFHC', 'diesel', 1968, 103, 140, 1385, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 129, 8200, '2008–2014', [78, 68, 88, 83], 'Legal (0,0744 kW/kg — verifică talonul!) și mult mai fiabil decât 1.4 TSI 160.'],
      ['20-tsi-210', '2.0 TSI 210', 'CCZB', 'benzina', 1984, 155, 211, 1360, 'DSG 6', 'FWD', 'Euro 5', 7.5, 174, 10500, '2009–2014', [70, 56, 62, 78], '0,1140 kW/kg — interzis începătorilor (suspendare 90 zile).']
    ]
  ],
  [
    'volkswagen-eos', 'volkswagen', 'Eos', 'Generația I (2006–2015)', 2006, 2015, 'coupe',
    [4407, 1791, 1443, 2578, 380], 'Volkswagen Eos', 'Volkswagen Eos',
    'Cabriolet cu acoperiș hard-top retractabil pe bază Golf/Passat. Arată bine vara, dar plafonul complex suferă des de infiltrații de apă.',
    'Plafonul hard-top este scump de reparat și intră apă pe chedere — verifică-l cu mare atenție!',
    ['Decapotabilă cu plafon metalic utilizabilă tot anul', '2.0 TDI 140 CP și 1.4 TSI 122 CP sunt legale'],
    ['Infiltrații de apă frecvente la plafonul retractabil', 'Masă mare (~1.550 kg)'],
    [
      ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 122, 1465, 'Manuală 6', 'FWD', 'Euro 5', 6.6, 152, 5400, '2008–2015', [52, 50, 72, 90], 'Legal (0,0614 kW/kg); atenție la etanșeitatea plafonului.'],
      ['20-tdi-140', '2.0 TDI 140', 'CBAB', 'diesel', 1968, 103, 140, 1555, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 144, 5900, '2008–2015', [56, 56, 83, 89], 'Legal datorită greutății mari a mecanismului de decapotare.']
    ]
  ],
  [
    'volkswagen-fox', 'volkswagen', 'Fox', 'Generația I (2005–2011)', 2005, 2011, 'city',
    [3828, 1660, 1544, 2465, 260], 'Volkswagen Fox', 'Volkswagen Fox',
    'Citadină low-cost produsă de VW în Brazilia, vândută ieftin în Europa. Simplă, dar cu calitate inferioară lui Polo.',
    'Ieftină și legală (~2.200 €), dar un Polo V sau Fabia II e clar mai bine finisat.',
    ['Preț accesibil și parcare ușoară', 'Toate motoarele sunt legale'],
    ['Doar 3 uși și dotări spartane', 'Calitate de fabricație sub media VW'],
    [
      ['12-55', '1.2 55 CP', 'BMD', 'benzina', 1198, 40, 54, 978, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 139, 2100, '2005–2010', [50, 58, 80, 98], 'Motor 3 cilindri simplu, potrivit doar de oraș.'],
      ['14-75', '1.4 75 CP', 'BKR', 'benzina', 1390, 55, 75, 1015, 'Manuală 5', 'FWD', 'Euro 4', 6.7, 159, 2400, '2005–2011', [48, 62, 72, 97], '4 cilindri mai echilibrat pentru drumuri mixte.']
    ]
  ],
  [
    'volkswagen-phaeton', 'volkswagen', 'Phaeton', 'Generația I (2002–2016)', 2002, 2016, 'sedan',
    [5055, 1903, 1450, 2881, 500], 'Volkswagen Phaeton', 'Volkswagen Phaeton',
    'Limuzina de lux VW construită pe platformă comună cu Bentley. Preț tentant SH (6.500–12.000 €), dar costuri astronomice de întreținere!',
    'Capcană clasică de piață SH: ieftină la cumpărare, dar o singură reparație la suspensie/electronică poate costa cât mașina.',
    ['Confort de limuzină de lux', '3.0 TDI 224 CP e chiar legal la 2,2 tone!'],
    ['Costuri de service de nivel Bentley/S-Class', 'Lungime de 5,05 m — coșmar la parcare în oraș'],
    [
      ['30-tdi-224', '3.0 V6 TDI 224', 'BMK', 'diesel', 2967, 165, 224, 2235, 'Automată 6', 'AWD', 'Euro 4', 9.6, 254, 6800, '2004–2007', [54, 44, 42, 86], '0,0738 kW/kg (legal pe talon datorită celor 2,23 tone!), dar extrem de scump de întreținut.'],
      ['30-tdi-240', '3.0 V6 TDI 240', 'CEXA', 'diesel', 2967, 176, 239, 2235, 'Automată 6', 'AWD', 'Euro 5', 8.5, 224, 9800, '2008–2014', [58, 48, 52, 79], '0,0787 kW/kg (amendă fără suspendare) + impozit 3.0 mare.']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // AUDI, BMW, MERCEDES VECHI & PROBLEMATICE (16 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'audi-80-b4', 'audi', '80 (B4)', 'Generația IV B4 (1991–1996)', 1991, 1996, 'sedan',
    [4482, 1695, 1408, 2612, 430], 'Audi 80', 'Audi 80',
    'Caroserie galvanizată care a rezistat remarcabil timpului și legendarul 1.9 TDI de 90 CP. Un tanc mecanic vechi de peste 30 de ani.',
    'Robustețe legendară, dar lipsa tehnologiilor moderne de siguranță o recomandă mai degrabă pasionaților.',
    ['Caroserie galvanizată rezistentă la rugină', '1.9 TDI 90 CP extrem de simplu', 'Legală 100%'],
    ['Vârstă de peste 30 de ani', 'Dotări de siguranță minime'],
    [
      ['19-tdi-90', '1.9 TDI 90 (1Z)', '1Z', 'diesel', 1896, 66, 90, 1270, 'Manuală 5', 'FWD', 'Euro 4', 5.3, 142, 1900, '1991–1996', [68, 70, 86, 98], 'Motor indestructibil, dar mașina are peste 30 de ani.'],
      ['20-90', '2.0 E 90 CP', 'ABT', 'benzina', 1984, 66, 90, 1230, 'Manuală 5', 'FWD', 'Euro 4', 8.2, 195, 1750, '1991–1996', [58, 68, 58, 99], 'Benzină simplu, consum cam mare și impozit de 2.0.']
    ]
  ],
  [
    'audi-a2', 'audi', 'A2', 'Generația I 8Z (1999–2005)', 1999, 2005, 'city',
    [3826, 1673, 1553, 2405, 390], 'Audi A2', 'Audi A2',
    'Citadină revoluționară din aluminiu (nu ruginește deloc!), foarte ușoară și economică, dar piese de caroserie scumpe la accident.',
    'Deșteaptă, legală și imună la rugină — verifică doar piesele de aluminiu dacă a avut lovituri.',
    ['Caroserie 100% din aluminiu — zero rugină', 'Consum minuscul și portbagaj mare (390 L)', 'Toate motoarele sunt legale'],
    ['Reparații de tinichigerie scumpe', 'Interior și design atipic'],
    [
      ['14-75', '1.4 16V 75', 'AUA/BBY', 'benzina', 1390, 55, 75, 895, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 142, 2900, '2000–2005', [60, 68, 81, 96], 'Greutate record de doar 895 kg, confortabil legal (0,0615 kW/kg).'],
      ['14-tdi-75', '1.4 TDI 75', 'AMF', 'diesel', 1422, 55, 75, 990, 'Manuală 5', 'FWD', 'Euro 4', 4.3, 116, 3200, '2000–2005', [64, 70, 95, 95], 'Consum real sub 4,5 l/100km.']
    ]
  ],
  [
    'audi-a3-8l', 'audi', 'A3 (8L)', 'Generația I 8L (1996–2003)', 1996, 2003, 'hatchback',
    [4152, 1735, 1423, 2512, 350], 'Audi A3', 'Audi A3',
    'Prima generație A3 pe platformă de Golf IV. Premium la vremea ei, acum ieftină SH (2.200–3.200 €) cu motoare 1.6 și 1.9 TDI.',
    'O alternativă mai arătoasă la Golf IV, cu 1.6 benzină și 1.9 TDI 90/110 CP legale.',
    ['Calitate bună a interiorului pentru vârsta ei', '1.9 TDI foarte rezistent și economic'],
    ['Multe exemplare obosite / tunate prost', 'Probleme electrice de vârstă (ceasuri bord)'],
    [
      ['16-102', '1.6 MPI 102', 'AVU/BFQ', 'benzina', 1595, 75, 102, 1140, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 166, 2100, '2000–2003', [72, 68, 70, 98], 'Simplu și legal (0,0658 kW/kg).'],
      ['19-tdi-110', '1.9 TDI 110', 'ASV', 'diesel', 1896, 81, 110, 1215, 'Manuală 5', 'FWD', 'Euro 4', 4.9, 132, 2600, '1997–2003', [80, 74, 90, 97], 'Economic, durabil și legal (0,0667 kW/kg).'],
      ['18-t-150', '1.8 T 150', 'AUM', 'benzina', 1781, 110, 150, 1235, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 187, 3400, '1998–2003', [68, 60, 61, 95], '0,0891 kW/kg — interzis începătorilor (suspendare 90 zile).']
    ]
  ],
  [
    'audi-a4-b5', 'audi', 'A4 (B5)', 'Generația I B5 (1994–2001)', 1994, 2001, 'sedan',
    [4479, 1733, 1415, 2617, 440], 'Audi A4 (B5)', 'Audi A4',
    'Un clasic absolut pe șoselele din România. Ieftin (~2.100 €), cu 1.9 TDI de cursă lungă, dar brațe de suspensie scumpe dacă sunt uzate.',
    'Legal pe 1.6 și 1.9 TDI, dar caută un exemplar îngrijit, nu cel mai ieftin de pe anunțuri.',
    ['Motoare 1.9 TDI foarte fiabile', 'Aspect clasic Audi la buget mic'],
    ['Suspensie față multi-link sensibilă', 'Vârstă de 25+ ani'],
    [
      ['16-101', '1.6 101 CP', 'AHL', 'benzina', 1595, 74, 101, 1230, 'Manuală 5', 'FWD', 'Euro 4', 7.7, 184, 1900, '1995–2001', [70, 66, 63, 98], 'Simplu și legal, dar leneș în depășiri.'],
      ['19-tdi-110', '1.9 TDI 110 (AFN)', 'AFN', 'diesel', 1896, 81, 110, 1300, 'Manuală 5', 'FWD', 'Euro 4', 5.2, 140, 2350, '1996–2001', [86, 74, 87, 97], 'Legendarul motor AFN — consum mic și durabilitate mare.']
    ]
  ],
  [
    'audi-a4-b6', 'audi', 'A4 (B6)', 'Generația II B6 (2000–2004)', 2000, 2004, 'sedan',
    [4547, 1766, 1428, 2650, 445], 'Audi A4 (B6)', 'Audi A4',
    'Unul dintre cele mai bine asamblate Audi ale anilor 2000, extrem de popular în România cu 1.9 TDI 131 CP (legal!) și 1.6 benzină.',
    'O alegere solidă sub 3.600 € dacă prinzi un 1.9 TDI AVF îngrijit; evită 2.5 TDI V6 (axe cu came) și cutia Multitronic!',
    ['1.9 TDI 131 CP este legal (0,0681 kW/kg) și foarte durabil', 'Interior rezistent pentru vârsta ei'],
    ['2.5 TDI V6 și cutia Multitronic au fiabilitate foarte slabă', 'Brațe aluminiu sensibile pe drumuri proaste'],
    [
      ['16-102', '1.6 MPI 102', 'ALZ', 'benzina', 1595, 75, 102, 1300, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 187, 2600, '2000–2004', [74, 68, 62, 97], 'Simplu, legal, potrivit pentru mers liniștit.'],
      ['19-tdi-131', '1.9 TDI 131 (AVF)', 'AVF/AWX', 'diesel', 1896, 96, 131, 1410, 'Manuală 6', 'FWD', 'Euro 4', 5.6, 151, 3450, '2001–2004', [94, 76, 84, 95], 'Alegerea de aur pe B6: legal, economic și fiabil.'],
      ['25-tdi-163', '2.5 V6 TDI 163', 'BDG', 'diesel', 2496, 120, 163, 1575, 'Manuală 6', 'FWD', 'Euro 4', 6.9, 186, 2900, '2002–2004', [60, 42, 70, 96], 'De evitat: probleme scumpe cu pompa VP44/axe cu came + 0,0762 kW/kg (amendă).']
    ]
  ],
  [
    'audi-a6-c5', 'audi', 'A6 (C5)', 'Generația II C5 (1997–2004)', 1997, 2004, 'sedan',
    [4796, 1810, 1453, 2760, 551], 'Audi A6 (C5)', 'Audi A6',
    'Berlină executivă veche, foarte ieftină la cumpărare (~2.800 €), dar 2.5 TDI V6 are reputație dezastruoasă de fiabilitate.',
    'Doar 1.9 TDI 131 CP merită luat în calcul; 2.5 TDI V6 și 2.4/2.8 V6 sunt capcane de costuri.',
    ['Spațiu și confort mare la preț mic', '1.9 TDI 131 CP este legal'],
    ['2.5 TDI V6 extrem de problematic (fiabilitate ~38/100)', 'Dimensiuni mari (4,80 m)'],
    [
      ['19-tdi-131', '1.9 TDI 131', 'AWX/AVF', 'diesel', 1896, 96, 131, 1495, 'Manuală 6', 'FWD', 'Euro 4', 5.8, 157, 3100, '2001–2004', [82, 72, 82, 95], 'Legal (0,0642 kW/kg) și singurul motor cu adevărat fiabil pe C5.'],
      ['25-tdi-180', '2.5 V6 TDI 180 Quattro', 'AKE', 'diesel', 2496, 132, 180, 1710, 'Automată 5', 'AWD', 'Euro 4', 8.9, 240, 2700, '2000–2004', [62, 38, 51, 96], '0,0772 kW/kg (amendă) + uzură celebră la axe cu came și pompă injecție.']
    ]
  ],
  [
    'audi-a8-d3', 'audi', 'A8 (D3)', 'Generația II D3 (2002–2010)', 2002, 2010, 'sedan',
    [5062, 1894, 1444, 2944, 500], 'Audi A8 (D3)', 'Audi A8',
    'Limuzină de aluminiu cu suspensie pneumatică, vândută ieftin SH (~7.500 €), dar cu reparații foarte scumpe și motoare mari peste limită.',
    'Evită ca primă mașină: chiar dacă prețul SH pare mic, întreținerea, impozitul și puterea sunt de lux.',
    ['Confort regal și caroserie din aluminiu'],
    ['Fiabilitate slabă pe perne de aer și electronică', 'Motoare mari cu impozit uriaș și raport peste 0,075 kW/kg'],
    [
      ['30-tdi-233', '3.0 V6 TDI 233 Quattro', 'ASB', 'diesel', 2967, 171, 233, 1830, 'Automată 6', 'AWD', 'Euro 4', 8.5, 226, 7200, '2004–2010', [72, 46, 54, 85], '0,0934 kW/kg — interzis începătorilor (suspendare 90 zile) + costuri mari.'],
      ['42-v8-335', '4.2 V8 335 Quattro', 'BFM', 'benzina', 4172, 246, 334, 1780, 'Automată 6', 'AWD', 'Euro 4', 12.1, 289, 8500, '2002–2006', [60, 42, 24, 82], '0,1382 kW/kg — interzis (suspendare 90 zile) + impozit enorm.']
    ]
  ],
  [
    'bmw-seria-3-e36', 'bmw', 'Seria 3 (E36)', 'Generația III E36 (1990–2000)', 1990, 2000, 'sedan',
    [4433, 1698, 1393, 2700, 435], 'BMW 3 Series (E36)', 'BMW 3 Series',
    'Clasicul BMW al anilor ’90 cu tracțiune spate, îndrăgit de pasionați. 316i și 318i sunt legale, dar exemplarele ieftine sunt adesea ruginite sau abuzate.',
    'Tracțiune spate fără ESP modern — cere respect pe ploaie/iarnă; 316i/318i sunt legale, 320i/325i/328i sunt interzise.',
    ['316i și 318i intră sub limita legală', 'Mecanică apreciată de pasionați'],
    ['Fără ESP și siguranță slabă la impact (1,5 stele Euro NCAP)', 'Multe exemplare cu rugină și improvizații'],
    [
      ['316i-102', '316i 102 CP', 'M43B16', 'benzina', 1596, 75, 102, 1210, 'Manuală 5', 'RWD', 'Euro 4', 7.8, 185, 3100, '1993–1999', [76, 62, 62, 95], 'Legal (0,0620 kW/kg) cu motor M43 pe lanț.'],
      ['318i-115', '318i 115 CP', 'M43B18', 'benzina', 1796, 85, 116, 1245, 'Manuală 5', 'RWD', 'Euro 4', 8.1, 193, 3500, '1993–1999', [78, 62, 59, 94], 'Legal (0,0683 kW/kg), bun echilibru pentru un clasic.'],
      ['320i-150', '320i 150 CP (6 cil.)', 'M52B20', 'benzina', 1991, 110, 150, 1320, 'Manuală 5', 'RWD', 'Euro 4', 9.2, 218, 4900, '1994–1999', [82, 66, 48, 91], '0,0833 kW/kg — interzis începătorilor (suspendare 90 zile).'],
      ['328i-193', '328i 193 CP', 'M52B28', 'benzina', 2793, 142, 193, 1365, 'Manuală 5', 'RWD', 'Euro 4', 9.6, 228, 8200, '1995–1999', [74, 66, 44, 83], '0,1040 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-seria-5-e39', 'bmw', 'Seria 5 (E39)', 'Generația IV E39 (1995–2003)', 1995, 2003, 'sedan',
    [4775, 1800, 1435, 2830, 460], 'BMW 5 Series (E39)', 'BMW 5 Series',
    'Considerată de mulți cea mai reușită Seria 5 clasică. Confort și ținută de drum superbe, dar sistemele de răcire și rugina cer buget de pasionat.',
    '520d (136 CP) și 520i (150 CP) intră legal datorită masei (~1.570 kg), dar 525d/530d sunt peste prag.',
    ['520d și 520i sunt legale pe talon', 'Ținută de drum și izolare fonică excelente'],
    ['Rugină la praguri și sistem de răcire sensibil', 'Piese și consum mai mari decât la o compactă'],
    [
      ['520d-136', '520d 136 CP', 'M47D20', 'diesel', 1951, 100, 136, 1565, 'Manuală 5', 'RWD', 'Euro 4', 5.9, 156, 3900, '2000–2003', [80, 62, 79, 94], 'Legal (0,0639 kW/kg); atenție la pompa de injecție VP44.'],
      ['520i-150', '520i 150 CP', 'M52B20', 'benzina', 1991, 110, 150, 1510, 'Manuală 5', 'RWD', 'Euro 4', 9.1, 216, 4200, '1996–2000', [74, 66, 49, 93], 'Legal la limită (0,0728 kW/kg) cu 6 cilindri în linie.'],
      ['530d-193', '530d 193 CP', 'M57D30', 'diesel', 2926, 142, 193, 1650, 'Automată 5', 'RWD', 'Euro 4', 7.4, 196, 5600, '2000–2003', [86, 68, 64, 89], '0,0861 kW/kg — interzis începătorilor (suspendare 90 zile).']
    ]
  ],
  [
    'bmw-seria-7-e65', 'bmw', 'Seria 7 (E65)', 'Generația IV E65 (2001–2008)', 2001, 2008, 'sedan',
    [5039, 1902, 1491, 2990, 500], 'BMW 7 Series (E65)', 'BMW 7 Series',
    'Faimoasă pentru electronica extrem de complexă de început de anii 2000 și costuri enorme de reparație. Foarte ieftină la cumpărare, extrem de scumpă la deținere.',
    'Nu cumpăra sub nicio formă ca primă mașină: fiabilitate foarte slabă, impozit de 3.0+ și peste limita legală.',
    ['Confort uriaș pe autostradă'],
    ['Fiabilitate electronică și mecanică dezastruoasă (~38/100)', 'Peste pragul legal pe toate motoarele'],
    [
      ['730d-218', '730d 218 CP', 'M57TU', 'diesel', 2993, 160, 218, 1975, 'Automată 6', 'RWD', 'Euro 4', 8.5, 227, 5800, '2002–2005', [68, 42, 54, 89], '0,0810 kW/kg (amendă) + electronică iDrive/module extrem de capricioase.'],
      ['745i-333', '745i V8 333 CP', 'N62B44', 'benzina', 4398, 245, 333, 1945, 'Automată 6', 'RWD', 'Euro 4', 11.4, 274, 6500, '2001–2005', [58, 34, 28, 87], '0,1260 kW/kg (suspendare 90 zile) + celebrul motor N62 cu simeringuri supape scumpe.']
    ]
  ],
  [
    'bmw-x5-e53', 'bmw', 'X5 (E53)', 'Generația I E53 (1999–2006)', 1999, 2006, 'suv',
    [4667, 1872, 1715, 2820, 465], 'BMW X5 (E53)', 'BMW X5',
    'Primul SUV BMW, ieftin azi SH (~5.800 €), dar cu cutie automată GM sensibilă, impozit mare de 3.0 și consum ridicat.',
    '3.0d 184 CP e legal datorită masei de 2,1 tone, însă costurile de întreținere și impozitul îl fac nepotrivit la 18 ani.',
    ['3.0d 184 CP e legal (0,0641 kW/kg) datorită greutății mari', 'Poziție înaltă și tracțiune integrală'],
    ['Cutia automată GM 5L40E și suspensia cedează des', 'Impozit de 3.000 cm³ și consum mare'],
    [
      ['30d-184', '3.0d 184 CP', 'M57D30', 'diesel', 2926, 135, 184, 2105, 'Automată 5', 'AWD', 'Euro 4', 9.4, 250, 5400, '2001–2003', [74, 48, 44, 90], 'Legal pe talon, dar scump la impozit și reparații.'],
      ['30d-218', '3.0d 218 CP', 'M57TU', 'diesel', 2993, 160, 218, 2170, 'Automată 6', 'AWD', 'Euro 4', 9.2, 246, 6500, '2003–2006', [80, 52, 46, 87], '0,0737 kW/kg — legal la limită, dar impozit și consum de SUV mare.']
    ]
  ],
  [
    'mercedes-c-w202', 'mercedes-benz', 'Clasa C (W202)', 'Generația I W202 (1993–2000)', 1993, 2000, 'sedan',
    [4516, 1720, 1424, 2690, 430], 'Mercedes-Benz C-Class (W202)', 'Mercedes-Benz C-Class',
    'Mercedes clasic, ieftin (~2.400 €) și confortabil, dar cunoscut pentru rugină și vârstă avansată.',
    'C 180 și C 200 CDI sunt legale și rezistente mecanic, dar verifică podeaua de rugină!',
    ['Motoare simple și durabile', 'Confort clasic de Mercedes la preț mic'],
    ['Rugină frecventă pe aripi și praguri', 'Tracțiune spate fără ESP pe modelele timpurii'],
    [
      ['c180-122', 'C 180 122 CP', 'M111', 'benzina', 1799, 90, 122, 1350, 'Manuală 5', 'RWD', 'Euro 4', 8.4, 199, 2300, '1993–2000', [66, 66, 56, 97], 'Legal (0,0667 kW/kg), motor M111 rezistent.'],
      ['c200-cdi-102', 'C 200 CDI 102', 'OM611', 'diesel', 2151, 75, 102, 1410, 'Manuală 5', 'RWD', 'Euro 4', 6.1, 161, 2500, '1998–2000', [68, 64, 77, 97], 'Legal, dar capacitate de 2.151 cm³ (impozit mai mare).']
    ]
  ],
  [
    'mercedes-c-w203', 'mercedes-benz', 'Clasa C (W203)', 'Generația II W203 (2000–2007)', 2000, 2007, 'sedan',
    [4526, 1728, 1426, 2715, 455], 'Mercedes-Benz C-Class (W203)', 'Mercedes-Benz C-Class',
    'Foarte popular în România datorită prețului mic SH (~3.400 €). Modelele pre-facelift (2000–2004) ruginesc rău și au probleme electrice; facelift-ul (2004–2007) e net mai bun.',
    'Alege doar facelift 2004–2007 pe C 200 CDI sau C 180 Kompressor — evită exemplarele ruginite pre-2004.',
    ['Confort bun și C 200 CDI / C 220 CDI (143 CP) legale', 'Piese accesibile pe piața aftermarket'],
    ['Rugină severă pe 2000–2004 și module SAM capricioase', 'Cilindree 2.148 cm³ cu impozit de peste 2.000 cm³'],
    [
      ['c180k-143', 'C 180 Kompressor 143', 'M271', 'benzina', 1796, 105, 143, 1485, 'Manuală 6', 'RWD', 'Euro 4', 8.2, 196, 3300, '2002–2007', [74, 52, 58, 95], 'Legal (0,0707 kW/kg), dar atenție la lanțul subțire de distribuție M271!'],
      ['c200-cdi-122', 'C 200 CDI 122', 'OM646', 'diesel', 2148, 90, 122, 1515, 'Manuală 6', 'RWD', 'Euro 4', 6.1, 161, 3500, '2003–2007', [82, 66, 78, 95], 'Legal (0,0594 kW/kg), motor OM646 foarte durabil, dar impozit 2.2 l.'],
      ['c220-cdi-150', 'C 220 CDI 150', 'OM646', 'diesel', 2148, 110, 150, 1530, 'Automată 5', 'RWD', 'Euro 4', 6.6, 174, 3900, '2004–2007', [86, 66, 73, 94], 'Legal (0,0719 kW/kg) și foarte confortabil la drum lung.']
    ]
  ],
  [
    'mercedes-e-w210', 'mercedes-benz', 'Clasa E (W210)', 'Generația II W210 (1995–2002)', 1995, 2002, 'sedan',
    [4818, 1799, 1440, 2833, 520], 'Mercedes-Benz E-Class (W210)', 'Mercedes-Benz E-Class',
    'Celebra „ochi de broască” — motoare diesel de 1 milion km, dar cea mai ruginită generație din istoria Mercedes.',
    'Doar dacă găsești o caroserie miraculos fără rugină; altfel reparațiile de tablă sunt fără sfârșit.',
    ['Motoare OM611/OM612 extrem de rezistente', 'Confort de limuzină la ~2.900 €'],
    ['Rugină catastrofală pe aripi, praguri și oale amortizoare', 'Dimensiuni mari și impozit 2.2/2.7 l'],
    [
      ['e200-cdi-116', 'E 200 CDI 116', 'OM611', 'diesel', 2148, 85, 116, 1590, 'Manuală 6', 'RWD', 'Euro 4', 6.3, 166, 2700, '1999–2002', [66, 52, 76, 96], 'Legal, motor solid, dar caroseria ruginește grav.'],
      ['e220-cdi-143', 'E 220 CDI 143', 'OM611', 'diesel', 2148, 105, 143, 1610, 'Automată 5', 'RWD', 'Euro 4', 6.6, 174, 3100, '1999–2002', [74, 54, 73, 95], 'Legal (0,0652 kW/kg) și foarte confortabil dacă are tablă sănătoasă.']
    ]
  ],
  [
    'mercedes-e-w211', 'mercedes-benz', 'Clasa E (W211)', 'Generația III W211 (2002–2009)', 2002, 2009, 'sedan',
    [4856, 1822, 1483, 2854, 540], 'Mercedes-Benz E-Class (W211)', 'Mercedes-Benz E-Class',
    'Una dintre cele mai frumoase Clase E, foarte populară SH în România. Atenție la pompa de frână SBC pe 2002–2006 (scumpă!) — alege facelift 2006–2009.',
    'E 200 CDI / E 220 CDI (150 CP) sunt legale datorită masei (~1.630 kg), dar caută obligatoriu facelift (2006–2009) fără SBC!',
    ['Confort excelent la drum lung', 'E 220 CDI facelift (OM646) e foarte durabil'],
    ['Sistemul de frânare SBC pe 2002–2006 este scump de înlocuit', 'Impozit 2.2 l și dimensiuni mari (4,85 m)'],
    [
      ['e200-cdi-136', 'E 200 CDI 136', 'OM646', 'diesel', 2148, 100, 136, 1610, 'Manuală 6', 'RWD', 'Euro 4', 6.3, 167, 4800, '2006–2009', [76, 66, 76, 92], 'Legal (0,0621 kW/kg), cel mai sigur W211 facelift.'],
      ['e220-cdi-170', 'E 220 CDI 170', 'OM646 EVO', 'diesel', 2148, 125, 170, 1650, 'Automată 5', 'RWD', 'Euro 4', 6.7, 177, 5900, '2006–2009', [88, 68, 72, 89], '0,0758 kW/kg — chiar peste limită (zonă de amendă fără suspendare!).'],
      ['e320-cdi-224', 'E 320 CDI V6 224', 'OM642', 'diesel', 2987, 165, 224, 1755, 'Automată 7', 'RWD', 'Euro 4', 7.6, 202, 6500, '2005–2009', [82, 54, 62, 87], '0,0940 kW/kg — interzis (suspendare 90 zile) + răcitor ulei V6 scump.']
    ]
  ],
  [
    'mercedes-ml-w164', 'mercedes-benz', 'Clasa M / ML (W164)', 'Generația II W164 (2005–2011)', 2005, 2011, 'suv',
    [4780, 1911, 1815, 2915, 551], 'Mercedes-Benz M-Class (W164)', 'Mercedes-Benz GLE',
    'SUV premium mare ajuns la ~7.500 € SH, dar cu perne Airmatic, cutie 7G-Tronic sensibilă și motor OM642 scump de întreținut.',
    'Nu e recomandat la 18 ani: fiabilitate modestă, impozit 3.0 mare și 320 CDI depășește pragul.',
    ['Sigur, înalt și confortabil', 'ML 280 CDI (190 CP) intră legal datorită celor 2,2 tone'],
    ['Fiabilitate slabă (Airmatic, 7G-Tronic, răcitor ulei OM642)', 'Impozit 3.0 și consum ~10 l'],
    [
      ['ml280-cdi-190', 'ML 280 CDI 190', 'OM642', 'diesel', 2987, 140, 190, 2185, 'Automată 7', 'AWD', 'Euro 4', 9.4, 249, 6900, '2005–2009', [72, 46, 44, 86], '0,0641 kW/kg (legal la 2,18 tone), dar costuri mari de întreținere.'],
      ['ml320-cdi-224', 'ML 320 CDI 224', 'OM642', 'diesel', 2987, 165, 224, 2185, 'Automată 7', 'AWD', 'Euro 4', 9.6, 254, 7800, '2005–2009', [80, 46, 42, 84], '0,0755 kW/kg — chiar în zona de amendă!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // OPEL & FORD VECHI (12 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'opel-astra-f', 'opel', 'Astra F', 'Generația I F (1991–1998)', 1991, 1998, 'hatchback',
    [4051, 1696, 1410, 2517, 360], 'Opel Astra F', 'Opel Astra',
    'Compactă clasică extrem de ieftină (~1.200 €), mecanică elementară dar grav afectată de rugină și vârstă.',
    'Doar buget de urgență sub 1.500 € — mai sigur un Astra G sau Corsa D.',
    ['Piese aproape gratis', 'Legală 100%'],
    ['Rugină avansată și lipsă sisteme moderne de siguranță'],
    [
      ['14-60', '1.4i 60 CP', 'X14NZ', 'benzina', 1389, 44, 60, 1020, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 165, 1100, '1991–1998', [58, 52, 71, 100], 'Motor indestructibil cu 8 supape, dar mașina are ~30 de ani.'],
      ['16-75', '1.6i 75 CP', 'X16SZR', 'benzina', 1598, 55, 75, 1060, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 174, 1300, '1994–1998', [60, 56, 67, 99], 'Simplu și ușor de reparat.']
    ]
  ],
  [
    'opel-corsa-b', 'opel', 'Corsa B', 'Generația II B (1993–2000)', 1993, 2000, 'city',
    [3729, 1608, 1420, 2443, 260], 'Opel Corsa B', 'Opel Corsa',
    'Mică, simpatică și ieftină (~1.100 €). Ușor de condus prin oraș, dar depășită la siguranță.',
    'Strict pentru primii pași în oraș cu buget minim; caută cu servodirecție!',
    ['3,73 m lungime — parcare foarte ușoară', 'Piese foarte ieftine', 'Legală 100%'],
    ['Multe exemplare fără AC sau servodirecție', 'Rugină și siguranță slabă'],
    [
      ['10-12v-54', '1.0 12V 54', 'X10XE', 'benzina', 973, 40, 54, 915, 'Manuală 5', 'FWD', 'Euro 4', 5.8, 139, 1050, '1997–2000', [64, 52, 81, 100], 'Consum mic, taxe minime.'],
      ['12-16v-65', '1.2 16V 65', 'X12XE', 'benzina', 1199, 48, 65, 955, 'Manuală 5', 'FWD', 'Euro 4', 6.2, 148, 1250, '1998–2000', [66, 56, 77, 99], 'Ceva mai vioi în 4 cilindri.']
    ]
  ],
  [
    'opel-vectra-b', 'opel', 'Vectra B', 'Generația II B (1995–2002)', 1995, 2002, 'sedan',
    [4495, 1707, 1425, 2637, 500], 'Opel Vectra B', 'Opel Vectra',
    'Berlină mare și ieftină (~1.500 €), dar cu probleme cunoscute de rugină, consum de ulei pe 1.6 16V și pompă VP44 pe 2.0 DTI.',
    'Ieftină, dar fiabilitatea modestă o face mai riscantă decât un Passat B5 sau Octavia I.',
    ['Spațioasă și portbagaj de 500 L', 'Toate motoarele uzuale sunt legale'],
    ['1.6 16V consumă ulei; 2.0 DTI are pompă scumpă', 'Rugină pe pasajele roților spate'],
    [
      ['16-16v-101', '1.6 16V 101', 'X16XEL', 'benzina', 1598, 74, 101, 1255, 'Manuală 5', 'FWD', 'Euro 4', 7.5, 179, 1450, '1995–2002', [66, 46, 65, 99], 'Legal, dar celebru pentru consumul de ulei.'],
      ['20-dti-101', '2.0 DTI 101', 'Y20DTH', 'diesel', 1995, 74, 101, 1380, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 159, 1650, '1998–2002', [68, 48, 80, 99], 'Legal și economic, dar atenție la pompa de injecție VP44.']
    ]
  ],
  [
    'opel-omega-b', 'opel', 'Omega B', 'Generația II B (1994–2003)', 1994, 2003, 'sedan',
    [4898, 1776, 1455, 2730, 530], 'Opel Omega B', 'Opel Omega',
    'Ultimul Opel mare cu tracțiune spate, extrem de confortabil dar mare, gurmand și afectat de rugină.',
    'Prea mare (4,90 m) și sensibilă electric pentru un începător obișnuit.',
    ['Spațiu enorm și confort bun', '2.0 16V și 2.2 DTI intră sub limită'],
    ['Lungă de aproape 5 metri', 'Fiabilitate slabă pe electrică și coroziune'],
    [
      ['20-16v-136', '2.0 16V 136', 'X20XEV', 'benzina', 1998, 100, 136, 1510, 'Manuală 5', 'RWD', 'Euro 4', 9.1, 217, 1800, '1994–2000', [50, 48, 49, 98], 'Legal (0,0662 kW/kg), dar consum ridicat.'],
      ['22-dti-120', '2.2 DTI 120', 'Y22DTH', 'diesel', 2172, 88, 120, 1620, 'Manuală 5', 'RWD', 'Euro 4', 7.1, 190, 2100, '2000–2003', [54, 46, 68, 98], 'Legal, dar impozit peste 2.0 și pompă sensibilă.']
    ]
  ],
  [
    'opel-antara', 'opel', 'Antara', 'Generația I (2006–2015)', 2006, 2015, 'suv',
    [4575, 1850, 1704, 2707, 420], 'Opel Antara', 'Opel Antara',
    'SUV accesibil pe piața SH (~5.400 €), dar recunoscut pentru probleme de filtru DPF, consum mare și fiabilitate sub media SUV-urilor japoneze.',
    'Legal datorită greutății mari (~1.850 kg), dar o Toyota RAV4 sau Dacia Duster e mult mai fiabilă.',
    ['Preț mic pentru un SUV 4x4', '2.0 CDTi 150 CP e legal pe talon'],
    ['Fiabilitate slabă (DPF, electronică, cutie automată)', 'Consum ridicat pentru puterea oferită'],
    [
      ['20-cdti-150', '2.0 CDTi 150 4x4', 'Z20DMH', 'diesel', 1991, 110, 150, 1845, 'Manuală 5', 'AWD', 'Euro 4', 7.6, 201, 5100, '2006–2010', [60, 46, 62, 91], 'Legal (0,0596 kW/kg), dar DPF problematic în oraș.'],
      ['22-cdti-163', '2.2 CDTi 163 4x4', 'A22DM', 'diesel', 2231, 120, 163, 1890, 'Manuală 6', 'AWD', 'Euro 5', 6.8, 179, 6400, '2011–2015', [58, 50, 70, 88], 'Legal (0,0635 kW/kg), dar impozit de 2.2 l.']
    ]
  ],
  [
    'opel-agila', 'opel', 'Agila B', 'Generația II B (2008–2014)', 2008, 2014, 'city',
    [3740, 1680, 1590, 2360, 225], 'Opel Agila', 'Suzuki Splash',
    'Fratele geamăn al lui Suzuki Splash, cu motoare japoneze fiabile pe lanț și poziție înaltă la volan.',
    'O mini-mașină excelentă și subestimată sub 3.800 €: vizibilitate mare, ușor de parcat și mecanică Suzuki!',
    ['Mecanică Suzuki fiabilă (distribuție pe lanț)', 'Poziție înaltă și 3,74 m lungime', '100% legală'],
    ['Portbagaj mic (225 L)', 'Aspect mai conservator'],
    [
      ['10-65', '1.0 65 CP', 'K10B', 'benzina', 996, 48, 65, 975, 'Manuală 5', 'FWD', 'Euro 5', 5.0, 118, 3200, '2008–2014', [54, 82, 88, 95], 'Motor japonez foarte simplu și economic în oraș.'],
      ['12-86', '1.2 86 CP', 'K12B', 'benzina', 1242, 63, 86, 1015, 'Manuală 5', 'FWD', 'Euro 5', 5.5, 130, 3800, '2008–2014', [58, 86, 84, 94], '4 cilindri aspirat extrem de fiabil, excelent pentru un începător.']
    ]
  ],
  [
    'ford-focus-1', 'ford', 'Focus I', 'Generația I Mk1 (1998–2004)', 1998, 2004, 'hatchback',
    [4152, 1699, 1430, 2615, 350], 'Ford Focus (first generation)', 'Ford Focus',
    'Mașina care a revoluționat ținuta de drum în clasa compactă. Ieftină (~1.600 €), plăcută la condus, dar rugina a afectat majoritatea exemplarelor.',
    'Motorul 1.6 16V Zetec de 101 CP e legal și foarte plăcut de condus — verifică doar pragurile de rugină!',
    ['Ținută de drum excelentă pentru un buget mic', '1.6 Zetec 101 CP simplu și legal'],
    ['Rugină severă pe praguri și aripi', '1.8 TDCi are injecție Delphi sensibilă'],
    [
      ['14-75', '1.4 16V 75', 'FXDA', 'benzina', 1388, 55, 75, 1077, 'Manuală 5', 'FWD', 'Euro 4', 6.6, 158, 1450, '1998–2004', [64, 62, 74, 99], 'Lent, dar ieftin și legal.'],
      ['16-101', '1.6 16V 101', 'FYDA', 'benzina', 1596, 74, 101, 1110, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 165, 1700, '1998–2004', [78, 68, 70, 99], 'Cea mai bună variantă pe Focus I: legal (0,0667 kW/kg) și agil.'],
      ['18-tdci-115', '1.8 TDCi 115', 'F9DA', 'diesel', 1753, 85, 116, 1255, 'Manuală 5', 'FWD', 'Euro 4', 5.5, 145, 1850, '2001–2004', [70, 52, 84, 98], 'Legal, dar injecția Delphi și volanta sunt sensibile.']
    ]
  ],
  [
    'ford-fiesta-5', 'ford', 'Fiesta V', 'Generația V Mk5 (2002–2008)', 2002, 2008, 'hatchback',
    [3917, 1683, 1464, 2486, 284], 'Ford Fiesta (fifth generation)', 'Ford Fiesta',
    'Subcompactă foarte populară pentru începători: direcție precisă, ușor de parcat și motoare simple 1.25/1.4 benzină sau 1.4 TDCi.',
    'Una dintre cele mai bune alegeri sub 2.500 € pe 1.25 sau 1.4 benzină — simplă, legală și ușor de condus.',
    ['Direcție și manevrabilitate excelentă în oraș', 'Motoare aspirate 1.25 / 1.4 fiabile', '100% legală pe variantele uzuale'],
    ['Interior auster din plastic', 'Rugină pe pasajele roților la exemplarele vechi'],
    [
      ['125-75', '1.25 16V 75', 'FUJA', 'benzina', 1242, 55, 75, 1080, 'Manuală 5', 'FWD', 'Euro 4', 6.0, 142, 2000, '2002–2008', [78, 74, 79, 98], 'Motor durabil co-dezvoltat cu Yamaha, ideal la 18 ani.'],
      ['14-80', '1.4 16V 80', 'FXJA', 'benzina', 1388, 59, 80, 1105, 'Manuală 5', 'FWD', 'Euro 4', 6.3, 150, 2250, '2002–2008', [76, 74, 76, 98], 'Echilibrat oraș + extraurban.'],
      ['14-tdci-68', '1.4 TDCi 68', 'F6JA', 'diesel', 1399, 50, 68, 1125, 'Manuală 5', 'FWD', 'Euro 4', 4.5, 119, 2150, '2002–2008', [74, 68, 93, 98], 'Consum foarte mic; atenție la șaibele de foc ale injectoarelor.']
    ]
  ],
  [
    'ford-mondeo-3', 'ford', 'Mondeo III', 'Generația III Mk3 (2000–2007)', 2000, 2007, 'sedan',
    [4731, 1812, 1429, 2754, 500], 'Ford Mondeo (second generation)', 'Ford Mondeo',
    'Berlină foarte spațioasă și ieftină (~2.000 €), dar celebrele 2.0 TDCi Delphi sunt pretențioase la motorină și au probleme scumpe de injecție.',
    'Alege 1.8/2.0 benzină aspirat dacă vrei fiabilitate; evită 2.0 TDCi dacă nu are facturi recente la injectoare!',
    ['Spațiu imens și ținută de drum foarte bună', '1.8 / 2.0 benzină și 2.0 TDCi 115/130 CP sunt legale'],
    ['Injecția Delphi pe 2.0 TDCi pică scump', 'Lungă (4,73 m) și sensibilă la rugină'],
    [
      ['18-125', '1.8 16V 125', 'CHBA', 'benzina', 1798, 92, 125, 1375, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 187, 1950, '2000–2007', [64, 66, 61, 98], 'Legal (0,0669 kW/kg), lanț de distribuție, mai sigur decât TDCi.'],
      ['20-tdci-131', '2.0 TDCi 131', 'FMBA', 'diesel', 1998, 96, 131, 1495, 'Manuală 6', 'FWD', 'Euro 4', 6.0, 159, 2150, '2001–2007', [76, 48, 79, 98], 'Legal (0,0642 kW/kg), dar risc ridicat la pompă + injectoare Delphi.']
    ]
  ],
  [
    'ford-ka-1', 'ford', 'Ka I / II', 'Generația I & II (1996–2016)', 1996, 2016, 'city',
    [3620, 1658, 1505, 2300, 224], 'Ford Ka', 'Ford Ka',
    'Citadină minusculă; generația II (2008–2016) e construită pe platformă Fiat 500 cu motorul 1.2 Fire foarte fiabil.',
    'Caută generația II (după 2008, ~3.400 €) — motorul 1.2 Fire de 69 CP e indestructibil și 100% legal!',
    ['Generația II folosește motorul fiabil Fiat 1.2 Fire', 'Foarte ușor de parcat (3,62 m)', 'Legală 100%'],
    ['Generația I (pre-2008) ruginește sever', 'Doar 3 uși și spațiu spate îngust'],
    [
      ['13-60', '1.3 60 CP (Mk1)', 'A9A', 'benzina', 1299, 44, 60, 895, 'Manuală 5', 'FWD', 'Euro 4', 6.3, 150, 1300, '1998–2008', [58, 46, 76, 99], 'Ieftină, dar caroseria Mk1 are probleme mari cu rugina.'],
      ['12-69', '1.2 69 CP (Mk2)', '169A4000', 'benzina', 1242, 51, 69, 940, 'Manuală 5', 'FWD', 'Euro 5', 5.1, 119, 3500, '2008–2016', [70, 80, 87, 95], 'Mecanică de Fiat 500 la preț mai mic — excelentă primă mașină urbană.']
    ]
  ],
  [
    'ford-fusion', 'ford', 'Fusion', 'Generația I (2002–2012)', 2002, 2012, 'mpv',
    [4013, 1724, 1543, 2486, 337], 'Ford Fusion (Europe)', 'Ford Fusion (Europe)',
    'Un Ford Fiesta înălțat cu gardă la sol mai mare și acces ușor în cabină. Practic, simplu și foarte ieftin SH.',
    'O alegere discretă și deșteaptă la ~2.500 €: trece ușor peste borduri, se parchează ușor (4,01 m) și e 100% legală.',
    ['Poziție înaltă de condus și lungime de doar 4 m', 'Motoare simple 1.4 benzină și 1.4 TDCi', 'Legală 100%'],
    ['Design utilitar simplu', 'Suspensie cam rigidă'],
    [
      ['14-80', '1.4 16V 80', 'FXJA', 'benzina', 1388, 59, 80, 1150, 'Manuală 5', 'FWD', 'Euro 4', 6.5, 154, 2450, '2002–2012', [68, 76, 74, 97], 'Simplu, fiabil și confortabil sub limita legală.'],
      ['14-tdci-68', '1.4 TDCi 68', 'F6JA', 'diesel', 1399, 50, 68, 1165, 'Manuală 5', 'FWD', 'Euro 4', 4.6, 122, 2550, '2002–2012', [66, 70, 92, 97], 'Foarte economică pentru navetă.']
    ]
  ],
  [
    'ford-s-max-1', 'ford', 'S-Max I', 'Generația I (2006–2015)', 2006, 2015, 'mpv',
    [4768, 1884, 1658, 2850, 755], 'Ford S-Max', 'Ford S-Max',
    'Monovolum sportiv și foarte spațios (5–7 locuri). Motorul 2.0 TDCi PSA (140 CP) e legal și bun, dar cutia automată PowerShift are probleme scumpe!',
    'Alege doar manuală cu 2.0 TDCi 140 CP; evită cutia automată PowerShift pe această generație.',
    ['Spațiu imens și ținută de drum surprinzător de agilă', '2.0 TDCi 140 CP e legal'],
    ['Cutia automată PowerShift are fiabilitate slabă', 'Mare și lat (1,88 m) pentru parcări înguste'],
    [
      ['20-tdci-140', '2.0 TDCi 140', 'QXWA', 'diesel', 1997, 103, 140, 1689, 'Manuală 6', 'FWD', 'Euro 5', 6.0, 159, 5500, '2006–2015', [70, 64, 79, 90], 'Legal (0,0610 kW/kg), motor PSA rezistent cu cutie manuală.'],
      ['20-tdci-163-ps', '2.0 TDCi 163 PowerShift', 'TXWA', 'diesel', 1997, 120, 163, 1730, 'Automată 6', 'FWD', 'Euro 5', 6.1, 162, 6200, '2010–2015', [62, 46, 78, 88], 'Legal (0,0694 kW/kg), dar cutia PowerShift e riscantă și scumpă la reparație.']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // RENAULT, PEUGEOT, CITROËN, DS VECHI & FIABILITATE SCĂZUTĂ (17 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'renault-clio-2', 'renault', 'Clio II', 'Generația II (1998–2012)', 1998, 2012, 'hatchback',
    [3812, 1639, 1417, 2472, 255], 'Renault Clio II', 'Renault Clio',
    'Una dintre cele mai vândute mașini mici SH din România. 1.2 benzină e simplu și ieftin, 1.5 dCi consumă puțin dar primele serii au avut probleme cu pompa Delphi.',
    'O primă mașină ieftină (~1.700 €) și ușor de condus pe 1.2 benzină (60/75 CP).',
    ['Dimensiuni compacte (3,81 m)', '1.2 16V D4F foarte simplu și economic', 'Legală pe toate variantele uzuale'],
    ['Primele 1.5 dCi (2001–2005) fac pilitură în pompa Delphi', 'Electronica de vârstă (imobilizator/cheie)'],
    [
      ['12-16v-75', '1.2 16V 75', 'D4F', 'benzina', 1149, 55, 75, 980, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 139, 1650, '2001–2012', [82, 74, 81, 99], 'Alegerea sigură pe Clio II: simplu, legal și ieftin.'],
      ['15-dci-65', '1.5 dCi 65', 'K9K', 'diesel', 1461, 48, 65, 1025, 'Manuală 5', 'FWD', 'Euro 4', 4.3, 115, 1750, '2001–2008', [76, 56, 95, 99], 'Consum record, dar verifică sistemul de injecție Delphi!']
    ]
  ],
  [
    'renault-megane-1', 'renault', 'Mégane I', 'Generația I (1995–2002)', 1995, 2002, 'hatchback',
    [4164, 1698, 1420, 2580, 348], 'Renault Mégane I', 'Renault Mégane',
    'Compactă confortabilă din anii ’90, încă disponibilă la ~1.400 € SH, dar veche și predispusă la rugină și probleme electrice.',
    'Strict buget foarte mic — verifică puntea spate cu bare de torsiune.',
    ['Confortabilă și ieftină', '1.4 / 1.6 16V sunt motoare rezistente'],
    ['Punte spate și electrică sensibile', 'Vârstă avansată'],
    [
      ['14-16v-95', '1.4 16V 95', 'K4J', 'benzina', 1390, 70, 95, 1110, 'Manuală 5', 'FWD', 'Euro 4', 6.6, 158, 1350, '1999–2002', [60, 58, 74, 99], 'Legal (0,0631 kW/kg), bobine de inducție ieftine de schimbat.'],
      ['16-16v-107', '1.6 16V 107', 'K4M', 'benzina', 1598, 79, 107, 1135, 'Manuală 5', 'FWD', 'Euro 4', 7.0, 168, 1500, '1999–2002', [64, 62, 70, 99], 'Legal (0,0696 kW/kg) și destul de vioi.']
    ]
  ],
  [
    'renault-laguna-2', 'renault', 'Laguna II', 'Generația II (2001–2007)', 2001, 2007, 'sedan',
    [4576, 1772, 1429, 2745, 430], 'Renault Laguna II', 'Renault Laguna',
    'Prima mașină de 5 stele Euro NCAP, dar celebră în toată Europa pentru fiabilitatea catastrofală a electronicii (cartelă, senzori) și turbinele picate pe 1.9 dCi 120 CP!',
    'Deși e foarte ieftină (~1.900 €) și sigură la impact, problemele electrice și 1.9 dCi o fac una dintre cele mai riscante mașini SH.',
    ['5 stele Euro NCAP și confort excelent', 'Preț foarte mic (~1.800 €)'],
    ['Fiabilitate electronică extrem de slabă (~38/100)', 'Turbina și cuzineții pe 1.9 dCi cedează frecvent'],
    [
      ['16-16v-110', '1.6 16V 110', 'K4M', 'benzina', 1598, 81, 110, 1320, 'Manuală 5', 'FWD', 'Euro 4', 7.4, 176, 1800, '2001–2007', [62, 48, 66, 98], 'Motorul e ok, dar electronica mașinii rămâne problematică.'],
      ['19-dci-120', '1.9 dCi 120', 'F9Q', 'diesel', 1870, 88, 120, 1390, 'Manuală 6', 'FWD', 'Euro 4', 5.6, 150, 1950, '2001–2005', [74, 36, 84, 98], 'Legal, dar faimos pentru turbină picată și probleme de ungere!']
    ]
  ],
  [
    'renault-laguna-3', 'renault', 'Laguna III', 'Generația III (2007–2015)', 2007, 2015, 'sedan',
    [4695, 1811, 1445, 2756, 450], 'Renault Laguna III', 'Renault Laguna',
    'Răzbunarea Renault după eșecul Laguna II: fiabilitate mult îmbunătățită (mai ales 2.0 dCi M9R pe lanț!) și preț SH excelent datorită reputației vechii generații.',
    'Un „pont” excelent la ~4.600 €: 1.5 dCi și 2.0 dCi 131 CP sunt legale, fiabile și foarte confortabile.',
    ['2.0 dCi M9R (lanț) este printre cele mai fiabile dieseluri europene', 'Preț SH mic datorită reputației Laguna II'],
    ['Design polarizant', 'Revânzare mai lentă decât un Passat'],
    [
      ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 81, 110, 1410, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 130, 4400, '2007–2015', [74, 72, 89, 93], 'Legal (0,0574 kW/kg), foarte economic la drum lung.'],
      ['20-dci-131', '2.0 dCi 131', 'M9R', 'diesel', 1995, 96, 131, 1520, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 152, 4800, '2007–2015', [76, 82, 81, 92], 'Legal (0,0632 kW/kg) și foarte fiabil cu distribuție pe lanț.'],
      ['20-dci-150', '2.0 dCi 150', 'M9R', 'diesel', 1995, 110, 150, 1530, 'Manuală 6', 'FWD', 'Euro 5', 5.9, 155, 5200, '2007–2015', [74, 82, 80, 91], 'Legal la limită (0,0719 kW/kg) și puternic.']
    ]
  ],
  [
    'renault-scenic-2', 'renault', 'Scénic II', 'Generația II (2003–2009)', 2003, 2009, 'mpv',
    [4259, 1810, 1620, 2685, 430], 'Renault Scénic II', 'Renault Scénic',
    'Monovolum compact foarte spațios, dar celebru pentru bordul digital care se stinge, frâna de mână electrică defectă și problemele 1.5/1.9 dCi timpurii.',
    'Confortabil și legal, dar electronica (bord + frână de mână electrică) dă des bătăi de cap.',
    ['Spațiu interior modular excelent', 'Preț SH foarte mic (~2.300 €)'],
    ['Fiabilitate electrică slabă (bord digital, frână electrică, geamuri)', 'Atenție la cuzineți pe 1.5 dCi pre-2008'],
    [
      ['16-16v-113', '1.6 16V 113', 'K4M', 'benzina', 1598, 83, 113, 1320, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 174, 2200, '2003–2009', [66, 52, 66, 98], 'Legal; motorul e ok dar electronica mașinii cere atenție.'],
      ['15-dci-106', '1.5 dCi 106', 'K9K', 'diesel', 1461, 78, 106, 1340, 'Manuală 6', 'FWD', 'Euro 4', 5.2, 138, 2450, '2005–2009', [72, 46, 87, 97], 'Economic și legal, dar verifică istoricul de cuzineți și bordul.']
    ]
  ],
  [
    'renault-espace-4', 'renault', 'Espace IV', 'Generația IV (2002–2014)', 2002, 2014, 'mpv',
    [4661, 1860, 1746, 2803, 650], 'Renault Espace IV', 'Renault Espace',
    'Monovolum imens cu 7 locuri, foarte confortabil dar faimos în clasamentele TÜV pentru probleme cronice pe 2.2 dCi / 3.0 dCi și electronică.',
    'Doar versiunea facelift 2.0 dCi (după 2007) merită luată în seamă; 2.2 dCi e un dezastru mecanic.',
    ['Cel mai mare spațiu interior la ~3.800 €', 'Legal pe 2.0 dCi datorită greutății (~1.850 kg)'],
    ['2.2 dCi are fiabilitate catastrofală (~34/100)', 'Greu de parcat și electronică capricioasă'],
    [
      ['22-dci-150', '2.2 dCi 150', 'G9T', 'diesel', 2188, 110, 150, 1845, 'Manuală 6', 'FWD', 'Euro 4', 7.7, 206, 2600, '2002–2006', [52, 34, 62, 97], 'Unul dintre cele mai problematice motoare diesel din Europa — de evitat!'],
      ['20-dci-150', '2.0 dCi 150', 'M9R', 'diesel', 1995, 110, 150, 1850, 'Manuală 6', 'FWD', 'Euro 5', 6.8, 180, 4400, '2007–2014', [60, 62, 70, 93], 'Mult mai bun decât 2.2 dCi, legal (0,0595 kW/kg).']
    ]
  ],
  [
    'peugeot-206', 'peugeot', '206', 'Generația I (1998–2012)', 1998, 2012, 'hatchback',
    [3835, 1652, 1428, 2442, 245], 'Peugeot 206', 'Peugeot 206',
    'Unul dintre cele mai populare hatchback-uri mici pentru fete și băieți la 18 ani: drăguț, ieftin (~1.800 €) și ușor de parcat.',
    'Bună primă mașină sub 2.200 € pe 1.4 benzină sau 1.4 HDi — verifică puntea spate (roțile să nu stea crăcănate)!',
    ['Design plăcut, lungime de doar 3,83 m', '1.4 benzină și 1.4 HDi foarte economice', 'Piese ieftine'],
    ['Puntea spate cu rulmenți cu ace necesită recondiționare', 'Electronica COM2000 (manete semnalizare)'],
    [
      ['11-60', '1.1 60 CP', 'TU1JP', 'benzina', 1124, 44, 60, 960, 'Manuală 5', 'FWD', 'Euro 4', 6.2, 148, 1550, '1998–2009', [76, 66, 77, 99], 'Simplu și legal, strict de oraș.'],
      ['14-75', '1.4 75 CP', 'TU3JP', 'benzina', 1360, 55, 75, 1025, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 152, 1850, '1998–2012', [86, 68, 75, 98], 'Cea mai echilibrată variantă pe 206.'],
      ['14-hdi-68', '1.4 HDi 68', 'DV4TD', 'diesel', 1398, 50, 68, 1060, 'Manuală 5', 'FWD', 'Euro 4', 4.3, 113, 1950, '2001–2010', [84, 70, 95, 98], 'Consum incredibil sub 4,5 l/100km și legal 100%.']
    ]
  ],
  [
    'peugeot-307', 'peugeot', '307', 'Generația I (2001–2008)', 2001, 2008, 'hatchback',
    [4202, 1746, 1510, 2608, 341], 'Peugeot 307', 'Peugeot 307',
    'Compactă spațioasă și ieftină (~2.100 €), dar recunoscută pentru probleme frecvente la electronica multiplex BSI și 1.6 HDi cu turbină sensibilă.',
    'Alege doar facelift (2005–2008) pe 1.6 16V benzină (TU5JP4) sau 2.0 HDi 90 CP; modelele 2001–2004 au multe defecte electrice.',
    ['Cabină luminoasă și spațioasă', '1.6 16V benzină și 2.0 HDi 90 CP sunt solide'],
    ['Probleme electrice cronice pe 2001–2004 (BSI, COM2000)', '1.6 HDi 110 CP are sită de ulei sensibilă la turbină'],
    [
      ['16-16v-109', '1.6 16V 109', 'TU5JP4', 'benzina', 1587, 80, 109, 1215, 'Manuală 5', 'FWD', 'Euro 4', 7.4, 174, 2100, '2001–2008', [74, 60, 66, 98], 'Legal (0,0658 kW/kg), cel mai sigur motor de pe 307.'],
      ['16-hdi-109', '1.6 HDi 109', 'DV6TED4', 'diesel', 1560, 80, 109, 1300, 'Manuală 5', 'FWD', 'Euro 4', 4.9, 129, 2250, '2004–2008', [80, 46, 89, 98], 'Economic și legal, dar sensibil la șaibe injectoare și ungere turbină.']
    ]
  ],
  [
    'peugeot-407', 'peugeot', '407', 'Generația I (2004–2011)', 2004, 2011, 'sedan',
    [4676, 1811, 1445, 2725, 407], 'Peugeot 407', 'Peugeot 407',
    'Berlină elegantă și ieftină (~2.800 €), dar cu bot lung foarte jos (atinge ușor bordurile), electronică sensibilă și suspensie față complicată.',
    'Arată bine pentru banii ei și 2.0 HDi 136 CP e legal, dar atenție la botul jos și pivoții suspensiei față.',
    ['Design elegant la sub 3.000 €', '2.0 HDi 136 CP este legal și rezistent'],
    ['Consolă față foarte lungă și joasă', 'Fiabilitate electrică și pivoți suspensie slabi (~45/100)'],
    [
      ['16-hdi-109', '1.6 HDi 109', 'DV6TED4', 'diesel', 1560, 80, 109, 1475, 'Manuală 5', 'FWD', 'Euro 4', 5.5, 145, 2500, '2004–2010', [72, 44, 84, 97], 'Submotorizat pentru masă și sensibil la turbină.'],
      ['20-hdi-136', '2.0 HDi 136', 'DW10BTED4', 'diesel', 1997, 100, 136, 1555, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 155, 3100, '2004–2011', [80, 56, 80, 96], 'Legal (0,0643 kW/kg) și mult mai solid decât 1.6 HDi.']
    ]
  ],
  [
    'peugeot-107', 'peugeot', '107', 'Generația I (2005–2014)', 2005, 2014, 'city',
    [3430, 1630, 1470, 2340, 139], 'Peugeot 107', 'Toyota Aygo',
    'Fratele identic mecanic cu Toyota Aygo și Citroën C1: motor Toyota 1.0 pe lanț extrem de fiabil și costuri minime.',
    'Una dintre cele mai inteligente mașini de oraș sub 3.000 € — fiabilitate Toyota la preț de Peugeot!',
    ['Motor Toyota 1.0 VVT-i foarte fiabil', '3,43 m — parcare fără efort', 'Consum sub 5 l/100km'],
    ['Portbagaj minuscul (139 L)', 'Izolare fonică modestă'],
    [
      ['10-68', '1.0 68 CP', '1KR-FE', 'benzina', 998, 50, 68, 865, 'Manuală 5', 'FWD', 'Euro 5', 4.6, 106, 2850, '2005–2014', [76, 86, 92, 96], 'Mecanică 100% Toyota, distribuție pe lanț, perfectă la 18 ani.']
    ]
  ],
  [
    'peugeot-rcz', 'peugeot', 'RCZ', 'Generația I (2010–2015)', 2010, 2015, 'coupe',
    [4287, 1845, 1359, 2612, 321], 'Peugeot RCZ', 'Peugeot RCZ',
    'Coupé superb cu plafon „double bubble”, dar motoarele pe benzină 1.6 THP (Prince) sunt notorii pentru lanț, pompă înaltă presiune și consum de ulei!',
    'Arată ca un Audi TT, dar 1.6 THP 156/200 CP sunt și problematice mecanic, și peste limita de 0,075 kW/kg!',
    ['Design spectaculos care atrage toate privirile', '2.0 HDi 163 CP e mult mai fiabil decât benzina'],
    ['1.6 THP Prince are fiabilitate slabă (~42/100)', 'Nicio motorizare nu intră sub 0,075 kW/kg!'],
    [
      ['16-thp-156', '1.6 THP 156', 'EP6CDT', 'benzina', 1598, 115, 156, 1350, 'Manuală 6', 'FWD', 'Euro 5', 6.7, 155, 8900, '2010–2015', [62, 42, 71, 82], '0,0852 kW/kg (suspendare 90 zile) + motor Prince sensibil.'],
      ['20-hdi-163', '2.0 HDi 163', 'DW10CTED4', 'diesel', 1997, 120, 163, 1445, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 139, 9800, '2010–2015', [66, 66, 85, 80], '0,0830 kW/kg — chiar peste pragul de suspendare 90 zile.'],
      ['16-thp-200', '1.6 THP 200', 'EP6CDTX', 'benzina', 1598, 147, 200, 1372, 'Manuală 6', 'FWD', 'Euro 5', 6.9, 159, 11200, '2010–2015', [58, 44, 69, 77], '0,1071 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'citroen-c3-1', 'citroen', 'C3 I', 'Generația I (2002–2009)', 2002, 2009, 'hatchback',
    [3850, 1667, 1519, 2460, 305], 'Citroën C3 (first generation)', 'Citroën C3',
    'Citadină rotundă și confortabilă cu poziție înaltă și parbriz generos. Simplă și ieftină SH (~2.000 €), dar sensibilă pe electrică.',
    'Ușor de condus și parcat la ~2.000 € pe 1.4 benzină sau 1.4 HDi; evită cutia robotizată SensoDrive!',
    ['Poziție înaltă, direcție foarte ușoară', 'Portbagaj surprinzător de bun (305 L)'],
    ['Cutia robotizată SensoDrive e problematică', 'Arcuri suspensie față care se rup'],
    [
      ['14-73', '1.4 73 CP', 'TU3JP', 'benzina', 1360, 54, 73, 1050, 'Manuală 5', 'FWD', 'Euro 4', 6.2, 148, 1950, '2002–2009', [72, 64, 77, 98], 'Motor simplu, legal și ușor de întreținut.'],
      ['14-hdi-68', '1.4 HDi 68', 'DV4TD', 'diesel', 1398, 50, 68, 1095, 'Manuală 5', 'FWD', 'Euro 4', 4.3, 115, 2100, '2002–2009', [74, 66, 95, 98], 'Consum excelent și legală 100%.']
    ]
  ],
  [
    'citroen-c4-1', 'citroen', 'C4 I', 'Generația I (2004–2010)', 2004, 2010, 'hatchback',
    [4260, 1773, 1458, 2608, 320], 'Citroën C4 (first generation)', 'Citroën C4',
    'Design futurist cu volan cu butuc fix și bord digital central. Ieftină SH (~2.500 €), dar 1.6 VTi/THP din 2008–2010 au probleme serioase.',
    'Alege 1.6 16V 109 CP (2004–2008) sau 1.6 HDi 90 CP; evită 1.6 VTi/THP (motoare Prince)!',
    ['Design original și dotări bune la ~2.500 €', 'Legală pe motoarele uzuale'],
    ['Motoarele 1.6 VTi / THP (2008+) consumă ulei și întind lanțul', 'Electrica de vârstă'],
    [
      ['16-16v-109', '1.6 16V 109', 'TU5JP4', 'benzina', 1587, 80, 109, 1255, 'Manuală 5', 'FWD', 'Euro 4', 7.1, 169, 2400, '2004–2008', [72, 62, 68, 97], 'Motor clasic PSA fiabil și legal (0,0637 kW/kg).'],
      ['16-vti-120', '1.6 VTi 120', 'EP6', 'benzina', 1598, 88, 120, 1270, 'Manuală 5', 'FWD', 'Euro 5', 6.7, 159, 2700, '2008–2010', [64, 42, 72, 96], 'Legal (0,0693 kW/kg), dar motorul Prince EP6 consumă mult ulei.'],
      ['16-hdi-90', '1.6 HDi 90', 'DV6ATED4', 'diesel', 1560, 66, 90, 1305, 'Manuală 5', 'FWD', 'Euro 4', 4.7, 125, 2550, '2004–2010', [78, 62, 91, 97], 'Fără volantă cu masă dublă și fără DPF pe multe versiuni — economic și legal.']
    ]
  ],
  [
    'citroen-c5-2', 'citroen', 'C5 II (X7)', 'Generația II X7 (2008–2017)', 2008, 2017, 'sedan',
    [4779, 1860, 1451, 2815, 439], 'Citroën C5', 'Citroën C5',
    'Berlină cu design germanic și suspensie hidropneumatică Hydractive III+ ultra-confortabilă pe versiunile superioare. 2.0 HDi 140 CP e legal și durabil, dar suspensia hidraulică cere service specializat.',
    'Confort de limuzină la ~5.500 € pe 2.0 HDi 140 CP (arcuri clasice = fără griji), dar evită 1.6 THP!',
    ['Confort de top și izolare fonică excelentă', '2.0 HDi 140 CP este legal (0,0622 kW/kg) și fiabil'],
    ['1.6 THP Prince are fiabilitate slabă', 'Suspensia Hydractive și greutatea mare (1.650 kg)'],
    [
      ['16-thp-156', '1.6 THP 156', 'EP6CDT', 'benzina', 1598, 115, 156, 1545, 'Manuală 6', 'FWD', 'Euro 5', 7.1, 165, 4900, '2009–2015', [54, 40, 68, 92], 'Legal la limită (0,0744 kW/kg), dar motor problematic.'],
      ['20-hdi-140', '2.0 HDi 140', 'DW10BTED4', 'diesel', 1997, 103, 140, 1655, 'Manuală 6', 'FWD', 'Euro 5', 5.7, 149, 5600, '2008–2015', [80, 68, 82, 90], 'Cea mai bună variantă pe C5: legal, confortabil și durabil.'],
      ['20-hdi-163', '2.0 HDi 163', 'DW10CTED4', 'diesel', 1997, 120, 163, 1680, 'Automată 6', 'FWD', 'Euro 5', 6.2, 163, 6400, '2010–2015', [76, 68, 77, 88], 'Legal (0,0714 kW/kg) cu cutie automată Aisin japoneză fiabilă.']
    ]
  ],
  [
    'citroen-xsara-picasso', 'citroen', 'Xsara Picasso', 'Generația I (1999–2010)', 1999, 2010, 'mpv',
    [4276, 1751, 1637, 2760, 550], 'Citroën Xsara Picasso', 'Citroën Xsara Picasso',
    'Monovolum extrem de practic și ieftin (~1.900 €) cu 3 scaune individuale în spate și 2.0 HDi 90 CP aproape nemuritor.',
    'Urâțică dar super practică și ieftină — 2.0 HDi 90 CP rezistă ușor la 400.000 km.',
    ['Spațiu uriaș (550 L) la sub 2.000 €', '2.0 HDi 90 CP foarte fiabil'],
    ['Design învechit', 'Puntea spate necesită verificări'],
    [
      ['16-109', '1.6 16V 109', 'TU5JP4', 'benzina', 1587, 80, 109, 1300, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 172, 1800, '2005–2010', [62, 66, 66, 98], 'Simplu și legal.'],
      ['20-hdi-90', '2.0 HDi 90', 'DW10TD', 'diesel', 1997, 66, 90, 1345, 'Manuală 5', 'FWD', 'Euro 4', 5.5, 147, 1950, '1999–2006', [74, 74, 84, 98], 'Motor legendar PSA fără DPF, 100% legal.']
    ]
  ],
  [
    'ds-ds3', 'ds', 'DS 3', 'Generația I (2009–2019)', 2009, 2019, 'hatchback',
    [3948, 1715, 1458, 2464, 285], 'DS 3', 'DS 3',
    'Hatchback chic în 3 uși rival pentru MINI. Arată foarte cool pentru un tânăr, dar motoarele 1.2 PureTech (curea în ulei) și 1.6 VTi/THP (Prince) au fiabilitate slabă!',
    'Dacă îți place designul, caută 1.6 HDi 92/100 CP (mult mai fiabil!) și evită 1.6 THP/VTi și 1.2 PureTech neîntreținute.',
    ['Design fashion personalizabil, lungime de 3,95 m', '1.6 HDi 92/100 CP este economic și legal'],
    ['1.6 VTi/THP și 1.2 PureTech au fiabilitate scăzută (~44/100)', 'Doar 3 uși'],
    [
      ['12-puretech-82', '1.2 PureTech 82', 'EB2', 'benzina', 1199, 60, 82, 1050, 'Manuală 5', 'FWD', 'Euro 6', 4.9, 109, 5600, '2013–2019', [66, 46, 89, 90], 'Legal, dar verifică starea curelei de distribuție în ulei!'],
      ['16-hdi-92', '1.6 e-HDi 92', 'DV6DTED', 'diesel', 1560, 68, 92, 1155, 'Manuală 5', 'FWD', 'Euro 5', 4.0, 99, 5900, '2010–2015', [72, 68, 97, 89], 'Cea mai inspirată variantă pe DS 3: legal și consum ~4 l.'],
      ['16-thp-156', '1.6 THP 156', 'EP6CDT', 'benzina', 1598, 115, 156, 1240, 'Manuală 6', 'FWD', 'Euro 5', 6.7, 155, 6800, '2010–2015', [58, 38, 71, 87], '0,0927 kW/kg (suspendare 90 zile) + motor Prince problematic.']
    ]
  ],
  [
    'ds-ds7-crossback', 'ds', 'DS 7 Crossback', 'Generația I (2017–2026)', 2017, 2026, 'suv',
    [4573, 1895, 1625, 2738, 555], 'DS 7 Crossback', 'DS 7 Crossback',
    'SUV franțuzesc de lux cu interior spectaculos din piele și ceas B.R.M. 1.5 BlueHDi 130 CP e legal, dar atenție la lanțul axelor cu came (7 mm pe 2018–2022) și sistemul AdBlue.',
    'Lux franțuzesc accesibil SH (~21.000 €); 1.5 BlueHDi 130 CP intră lejer sub 0,075 kW/kg.',
    ['Interior de lux unic în clasă', '1.5 BlueHDi 130 CP e legal (0,0641 kW/kg)'],
    ['1.5 BlueHDi pre-2023 are lanț subțire (7 mm) și rezervor AdBlue sensibil', 'Depreciere rapidă'],
    [
      ['15-bluehdi-130', '1.5 BlueHDi 130 EAT8', 'DV5RC', 'diesel', 1499, 96, 131, 1498, 'Automată 8', 'FWD', 'Euro 6', 4.9, 128, 21500, '2018–2026', [68, 54, 88, 60], 'Legal (0,0641 kW/kg); verifică dacă s-a făcut upgrade-ul la lanțul de 8 mm!'],
      ['20-bluehdi-180', '2.0 BlueHDi 180 EAT8', 'DW10FC', 'diesel', 1997, 130, 177, 1610, 'Automată 8', 'FWD', 'Euro 6', 5.6, 146, 23900, '2018–2021', [64, 68, 81, 56], '0,0807 kW/kg — zonă de amendă fără suspendare.']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // FIAT, ALFA ROMEO, LANCIA, SAAB, CHRYSLER (11 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'fiat-punto-2', 'fiat', 'Punto II (188)', 'Generația II (1999–2010)', 1999, 2010, 'hatchback',
    [3840, 1660, 1480, 2460, 297], 'Fiat Punto (second generation)', 'Fiat Punto',
    'Citadină italiană celebră pentru butonul „City” care face volanul extrem de ușor la parcare. Motorul 1.2 8V Fire e simplu și ieftin de reparat.',
    'O mașină excelentă sub 1.800 € pentru oraș — butonul City face parcările joacă de copii.',
    ['Modul City pentru direcție ultra-ușoară', 'Motor 1.2 8V Fire simplu și ieftin', 'Legală 100%'],
    ['Motorul electric al coloanei de direcție (City) mai cedează', 'Plastic simplu și rugină de vârstă'],
    [
      ['12-8v-60', '1.2 8V 60 Fire', '188A4000', 'benzina', 1242, 44, 60, 935, 'Manuală 5', 'FWD', 'Euro 4', 5.8, 136, 1450, '1999–2010', [74, 66, 82, 99], 'Motor fără interferență supape — foarte ieftin de întreținut.'],
      ['13-mjet-70', '1.3 MultiJet 70', '188A9000', 'diesel', 1248, 51, 69, 1055, 'Manuală 5', 'FWD', 'Euro 4', 4.5, 119, 1750, '2003–2010', [68, 64, 93, 99], 'Diesel mic cu lanț, consum minuscul.']
    ]
  ],
  [
    'fiat-stilo', 'fiat', 'Stilo', 'Generația I (2001–2007)', 2001, 2007, 'hatchback',
    [4182, 1784, 1525, 2600, 335], 'Fiat Stilo', 'Fiat Stilo',
    'Compactă cu motor diesel 1.9 JTD excelent, dar celebră pentru erorile constante din bord (airbag, ECU poziționat pe motor).',
    'De evitat pe benzină 1.6 (ECU sensibil); 1.9 JTD 115 CP are motor super, dar electronica rămâne capricioasă.',
    ['Motor 1.9 JTD foarte rezistent', 'Preț SH minuscul (~1.700 €)'],
    ['Fiabilitate electrică foarte slabă (~40/100)', 'Erori permanente de senzori airbag/ECU'],
    [
      ['16-16v-103', '1.6 16V 103', '182B6000', 'benzina', 1596, 76, 103, 1225, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 173, 1600, '2001–2006', [54, 38, 66, 99], 'ECU montat pe blocul motor se defectează des de la căldură.'],
      ['19-jtd-115', '1.9 JTD 115', '192A1000', 'diesel', 1910, 85, 116, 1340, 'Manuală 5', 'FWD', 'Euro 4', 5.4, 143, 1850, '2001–2007', [66, 56, 85, 98], 'Motorul 1.9 JTD e tanc și legal (0,0634 kW/kg), păcat de electrică.']
    ]
  ],
  [
    'fiat-bravo-2', 'fiat', 'Bravo II', 'Generația II (2007–2014)', 2007, 2014, 'hatchback',
    [4336, 1792, 1498, 2600, 400], 'Fiat Bravo (2007)', 'Fiat Bravo',
    'Mult mai reușită decât Stilo: design italian frumos, motor 1.4 T-Jet solid și 1.6/1.9 MultiJet fiabile la preț sub Golf VI.',
    'O alternativă simpatică și accesibilă (~3.400 €) pe 1.4 90 CP sau 1.6 MultiJet 105 CP; 1.4 T-Jet 120 CP e legal la limită!',
    ['Design italian reușit și portbagaj de 400 L', 'Motoare 1.4 T-Jet și 1.6 MultiJet robuste'],
    ['Cutia M32 pe unele 1.4 T-Jet are rulmenți sensibili', 'Valoare de revânzare mai mică decât la VW'],
    [
      ['14-90', '1.4 16V 90', '192B2000', 'benzina', 1368, 66, 90, 1205, 'Manuală 6', 'FWD', 'Euro 4', 6.7, 158, 3100, '2007–2014', [60, 72, 72, 96], 'Aspirat simplu, 100% legal.'],
      ['14-tjet-120', '1.4 T-Jet 120', '198A4000', 'benzina', 1368, 88, 120, 1260, 'Manuală 6', 'FWD', 'Euro 5', 6.6, 156, 3700, '2007–2014', [68, 66, 73, 94], 'Legal (0,0698 kW/kg) și foarte plăcut de condus!'],
      ['16-mjet-105', '1.6 MultiJet 105', '198A3000', 'diesel', 1598, 77, 105, 1320, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 129, 3600, '2008–2014', [66, 70, 89, 94], 'Consum excelent și legal (0,0583 kW/kg).']
    ]
  ],
  [
    'fiat-500l', 'fiat', '500L', 'Generația I (2012–2022)', 2012, 2022, 'mpv',
    [4147, 1784, 1665, 2612, 412], 'Fiat 500L', 'Fiat 500L',
    'Monovolum retro pe bază de Fiat 500, foarte spațios dar criticat în studiile de fiabilitate pentru electrică și cutia automată Dualogic.',
    'Legal pe toate variantele, cu vizibilitate panoramică bună — alege cutie manuală și 1.4 benzină sau 1.3/1.6 MultiJet.',
    ['Vizibilitate excelentă și cabină foarte luminoasă', '100% legală pe toate motoarele'],
    ['Fiabilitate sub medie (~56/100) pe electrică și Dualogic', 'Design neobișnuit'],
    [
      ['14-95', '1.4 16V 95', '843A1000', 'benzina', 1368, 70, 95, 1320, 'Manuală 6', 'FWD', 'Euro 6', 6.4, 145, 6600, '2012–2020', [58, 64, 74, 87], 'Simplu și legal, dar modest în depășiri.'],
      ['13-mjet-95', '1.3 MultiJet 95', '330A1000', 'diesel', 1248, 70, 95, 1390, 'Manuală 5', 'FWD', 'Euro 6', 4.4, 112, 7200, '2015–2021', [60, 56, 94, 86], 'Consum foarte bun; atenție la DPF dacă mergi doar în oraș.']
    ]
  ],
  [
    'alfa-romeo-147', 'alfa-romeo', '147', 'Generația I (2000–2010)', 2000, 2010, 'hatchback',
    [4223, 1729, 1442, 2546, 292], 'Alfa Romeo 147', 'Alfa Romeo 147',
    'Compactă italiană superbă cu direcție ultra-directă, dar celebră pentru brațele suspensiei față sensibile și benzinarele Twin Spark consumatoare de ulei.',
    'Alege 1.9 JTD 115/120 CP (motor excelent și legal!) — 1.6 Twin Spark cere schimburi de distribuție la 60.000 km și ulei bun.',
    ['Design pasional și direcție incisivă', '1.9 JTD 115/120 CP foarte rezistent'],
    ['Suspensie față fragilă pe gropile din România', 'Fiabilitate slabă pe Twin Spark / Selespeed (~44/100)'],
    [
      ['16-ts-105', '1.6 Twin Spark 105', 'AR37203', 'benzina', 1598, 77, 105, 1250, 'Manuală 5', 'FWD', 'Euro 4', 8.1, 192, 2000, '2000–2010', [66, 44, 59, 98], 'Legal (0,0616 kW/kg), sunet frumos dar consum mare și întreținere sensibilă.'],
      ['19-jtd-120', '1.9 JTDM 120', '937A2000', 'diesel', 1910, 88, 120, 1335, 'Manuală 5', 'FWD', 'Euro 4', 5.8, 153, 2400, '2005–2010', [72, 62, 81, 97], 'Legal (0,0659 kW/kg) și cel mai sănătos motor de pe 147.']
    ]
  ],
  [
    'alfa-romeo-159', 'alfa-romeo', '159', 'Generația I (2005–2011)', 2005, 2011, 'sedan',
    [4660, 1828, 1417, 2700, 405], 'Alfa Romeo 159', 'Alfa Romeo 159',
    'Probabil cea mai frumoasă berlină accesibilă SH (~4.500 €). Grea (~1.580 kg), ceea ce face 1.9 JTDM 150 CP legal! Atenție însă la cutia M32, caseta de direcție și rugină pe cadrul motor.',
    'O tentație enormă la 18 ani pentru cum arată — 1.9 JTDM 120/150 CP sunt legale, dar pregătește un buget de rezervă pentru suspensie și cutie!',
    ['Design atemporal semnat Giugiaro', '1.9 JTDM 150 CP este 100% legal datorită masei (0,0694 kW/kg)'],
    ['Cutia M32 (rulmenți), caseta de direcție și puntea față cedează des', 'Fiabilitate sub medie (~48/100)'],
    [
      ['19-jtdm-120', '1.9 JTDM 8V 120', '939A1000', 'diesel', 1910, 88, 120, 1565, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 157, 4200, '2005–2010', [74, 56, 80, 93], 'Cel mai simplu 159 diesel, legal (0,0562 kW/kg).'],
      ['19-jtdm-150', '1.9 JTDM 16V 150', '939A2000', 'diesel', 1910, 110, 150, 1585, 'Manuală 6', 'FWD', 'Euro 4', 6.0, 159, 4600, '2005–2010', [84, 52, 79, 92], 'Legal (0,0694 kW/kg); atenție la clapetele swirl și cutia M32!'],
      ['24-jtdm-200', '2.4 JTDM 200', '939A3000', 'diesel', 2387, 147, 200, 1690, 'Manuală 6', 'FWD', 'Euro 4', 6.8, 179, 5200, '2005–2010', [68, 42, 70, 91], '0,0870 kW/kg (suspendare 90 zile) + chiulasă sensibilă și impozit 2.4.']
    ]
  ],
  [
    'lancia-ypsilon', 'lancia', 'Ypsilon', 'Generația II & III (2003–2023)', 2003, 2023, 'city',
    [3842, 1676, 1518, 2390, 245], 'Lancia Ypsilon', 'Lancia Ypsilon',
    'Citadină italiană chic pe platformă Fiat Panda/500, foarte ușoară și ieftină, cu motorul 1.2 Fire 69 CP fiabil.',
    'O alternativă mai elegantă și mai ieftină la Fiat 500 — 1.2 69 CP e simplu, economic și 100% legal.',
    ['Mecanică simplă Fiat 1.2 Fire', '5 uși pe generația III (după 2011)', 'Legală 100%'],
    ['Piese de caroserie mai rare în România', 'Evită 0.9 TwinAir (fiabilitate redusă)'],
    [
      ['12-69', '1.2 69 CP', '169A4000', 'benzina', 1242, 51, 69, 965, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 118, 4500, '2011–2020', [52, 74, 86, 93], 'Simplu, legal și economic în oraș.'],
      ['13-mjet-95', '1.3 MultiJet 95', '199B1000', 'diesel', 1248, 70, 95, 1050, 'Manuală 5', 'FWD', 'Euro 5', 3.9, 99, 4900, '2011–2018', [48, 62, 98, 92], 'Consum minuscul la drum lung.']
    ]
  ],
  [
    'lancia-delta-3', 'lancia', 'Delta III', 'Generația III (2008–2014)', 2008, 2014, 'hatchback',
    [4520, 1797, 1499, 2700, 380], 'Lancia Delta', 'Lancia Delta',
    'Hatchback mare cu design avangardist și interior luxos pe platformă Fiat Bravo, dar cu revânzare grea și piese de caroserie rare.',
    'Foarte spațioasă în spate și legală pe 1.4 T-Jet 120 CP / 1.6 MultiJet 120 CP, dar verifică disponibilitatea pieselor.',
    ['Spațiu spate uriaș și design unic', '1.4 T-Jet 120 CP și 1.6 MultiJet 120 CP sunt legale'],
    ['Piese de caroserie scumpe/rare', 'Electronica și cutia M32 sensibile'],
    [
      ['14-tjet-120', '1.4 T-Jet 120', '198A4000', 'benzina', 1368, 88, 120, 1395, 'Manuală 6', 'FWD', 'Euro 5', 6.6, 154, 4600, '2008–2014', [46, 56, 72, 92], 'Legal (0,0631 kW/kg) și rafinat.'],
      ['16-mjet-120', '1.6 MultiJet 120', '198A2000', 'diesel', 1598, 88, 120, 1485, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 130, 4900, '2008–2014', [52, 58, 89, 92], 'Legal (0,0593 kW/kg) și economic la drum lung.']
    ]
  ],
  [
    'saab-9-3-2', 'saab', '9-3 II', 'Generația II (2002–2011)', 2002, 2011, 'sedan',
    [4647, 1762, 1450, 2675, 425], 'Saab 9-3', 'Saab 9-3',
    'Berlină suedeză cu personalitate, sigură și confortabilă, construită pe platformă GM/Opel Vectra C cu motoare diesel Fiat 1.9 TiD. Marca a dispărut în 2011, deci unele piese specifice sunt rare.',
    '1.9 TiD 120/150 CP sunt legale și au piese mecanice comune cu Opel/Fiat, dar piesele de caroserie sunt greu de găsit.',
    ['Scaune și siguranță excelente', '1.9 TiD 120 și 150 CP sunt legale'],
    ['Brand dispărut — piese de caroserie și module CIM/ECU rare', 'Fiabilitate modestă (~52/100)'],
    [
      ['19-tid-120', '1.9 TiD 120', 'Z19DT', 'diesel', 1910, 88, 120, 1515, 'Manuală 6', 'FWD', 'Euro 4', 5.8, 154, 3800, '2004–2010', [50, 58, 81, 94], 'Legal (0,0581 kW/kg), motor Fiat 8V rezistent.'],
      ['19-tid-150', '1.9 TiD 150', 'Z19DTH', 'diesel', 1910, 110, 150, 1535, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 158, 4400, '2004–2010', [56, 54, 80, 93], 'Legal (0,0717 kW/kg); atenție la galeria de admisie.'],
      ['20t-210', '2.0T Aero 210', 'B207R', 'benzina', 1998, 154, 209, 1510, 'Manuală 6', 'FWD', 'Euro 4', 8.7, 206, 6200, '2003–2010', [54, 52, 52, 88], '0,1020 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'chrysler-300c', 'chrysler', '300C', 'Generația I (2004–2010)', 2004, 2010, 'sedan',
    [4999, 1881, 1483, 3050, 504], 'Chrysler 300', 'Chrysler 300',
    'Berlină americană impunătoare cu look de Bentley și motor Mercedes 3.0 CRD V6, dar impozit uriaș, dimensiuni de 5 metri și fiabilitate modestă.',
    'Nu e pentru un începător: aproape 5 metri lungime, impozit 3.0 mare și 3.0 CRD depășește pragul de 0,075 kW/kg.',
    ['Prezență rutieră masivă la ~6.200 €'],
    ['Toate motoarele populare sunt peste limita legală', 'Impozit 3.0/5.7 uriaș, piese americane rare, fiabilitate slabă'],
    [
      ['30-crd-218', '3.0 CRD V6 218', 'OM642', 'diesel', 2987, 160, 218, 1910, 'Automată 5', 'RWD', 'Euro 4', 8.1, 215, 6200, '2005–2010', [66, 46, 58, 88], '0,0838 kW/kg — interzis (suspendare 90 zile) + costuri OM642.'],
      ['57-hemi-340', '5.7 V8 HEMI 340', 'EZB', 'benzina', 5654, 250, 340, 1935, 'Automată 5', 'RWD', 'Euro 4', 12.2, 291, 9500, '2004–2010', [58, 44, 22, 80], '0,1292 kW/kg — interzis + impozit anual de peste 9.000 lei!']
    ]
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // ŠKODA, SEAT, JAPONEZE & COREEENE VECHI (21 modele)
  // ═══════════════════════════════════════════════════════════════════════════
  [
    'skoda-octavia-1', 'skoda', 'Octavia I (Tour)', 'Generația I (1996–2010)', 1996, 2010, 'sedan',
    [4507, 1731, 1431, 2512, 528], 'Škoda Octavia', 'Škoda Octavia',
    'Legenda taximetriștilor din România: 1.9 TDI ALH de 90 CP și 1.6 MPI simple, portbagaj imens de 528 L și piese foarte ieftine.',
    'Una dintre cele mai robuste mașini sub 2.800 € — 1.9 TDI ALH și 1.6 MPI sunt 100% legale și ușor de întreținut.',
    ['1.9 TDI ALH rezistă fără probleme 500.000+ km', 'Portbagaj uriaș (528 L)', 'Piese ieftine peste tot'],
    ['Spațiu mic la genunchi în spate', 'Majoritatea au rulaje uriașe și rugină la praguri'],
    [
      ['16-102', '1.6 MPI 102', 'BFQ', 'benzina', 1595, 75, 102, 1215, 'Manuală 5', 'FWD', 'Euro 4', 7.1, 170, 2100, '2000–2010', [84, 78, 69, 98], 'Simplu, fără turbină, 100% legal și bun cu GPL.'],
      ['19-tdi-90', '1.9 TDI 90 (ALH)', 'ALH', 'diesel', 1896, 66, 90, 1285, 'Manuală 5', 'FWD', 'Euro 4', 4.9, 132, 2400, '1998–2010', [95, 80, 90, 97], 'Etalonul durabilității SH din România.'],
      ['19-tdi-101', '1.9 TDI 101 (AXR)', 'AXR', 'diesel', 1896, 74, 101, 1300, 'Manuală 5', 'FWD', 'Euro 4', 5.0, 135, 2650, '2005–2010', [90, 78, 89, 97], 'Octavia Tour Euro 4 — foarte economică și legală.']
    ]
  ],
  [
    'skoda-fabia-1', 'skoda', 'Fabia I', 'Generația I (1999–2007)', 1999, 2007, 'hatchback',
    [3960, 1646, 1451, 2462, 260], 'Škoda Fabia', 'Škoda Fabia',
    'Subcompactă cehă pe platformă VW Polo, extrem de răspândită la școlile de șoferi. Simplă și ușor de parcat (3,96 m).',
    'Ideală ca primă mașină sub 2.200 € pe 1.4 16V sau 1.9 SDI/TDI; evită 1.2 HTP în 3 cilindri dacă are rulaj mare!',
    ['Compactă (3,96 m) și ușor de condus', '1.4 16V și 1.9 SDI/TDI sunt foarte robuste'],
    ['1.2 HTP 3 cilindri are probleme de supape și lanț', 'Dotări modeste'],
    [
      ['12-htp-64', '1.2 HTP 64', 'AZQ', 'benzina', 1198, 47, 64, 1055, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 144, 1750, '2002–2007', [78, 54, 80, 99], 'Ieftină, dar 1.2 HTP nu e cel mai durabil motor VW.'],
      ['14-16v-75', '1.4 16V 75', 'BBY', 'benzina', 1390, 55, 75, 1085, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 154, 2000, '2000–2007', [82, 74, 75, 98], '4 cilindri echilibrat, legal și fiabil.'],
      ['19-sdi-64', '1.9 SDI 64', 'ASY', 'diesel', 1896, 47, 64, 1170, 'Manuală 5', 'FWD', 'Euro 4', 4.8, 130, 2100, '1999–2007', [72, 84, 91, 98], 'Diesel fără turbină: extrem de lent, dar literalmente indestructibil.']
    ]
  ],
  [
    'skoda-superb-1', 'skoda', 'Superb I', 'Generația I (2001–2008)', 2001, 2008, 'sedan',
    [4803, 1765, 1469, 2803, 462], 'Škoda Superb', 'Škoda Superb',
    'Construită pe platformă alungită de Passat B5.5, cu spațiu de limuzină în spate și motor 1.9 TDI 131 CP fiabil.',
    '1.9 TDI 131 CP e legal și super confortabil la ~3.100 €, dar lungimea de 4,80 m cere grijă la parcări.',
    ['Spațiu uriaș la genunchi în spate', '1.9 TDI 131 CP legal și durabil'],
    ['Lungă (4,80 m) și brațe față multi-link', 'Evită 2.5 TDI V6'],
    [
      ['19-tdi-131', '1.9 TDI 131', 'AWX', 'diesel', 1896, 96, 131, 1490, 'Manuală 5', 'FWD', 'Euro 4', 5.7, 154, 3100, '2002–2008', [72, 74, 83, 96], 'Legal (0,0644 kW/kg) și foarte confortabil.']
    ]
  ],
  [
    'seat-leon-1', 'seat', 'Leon I (1M)', 'Generația I 1M (1999–2006)', 1999, 2006, 'hatchback',
    [4183, 1742, 1457, 2513, 340], 'SEAT León', 'SEAT León',
    'Un VW Golf IV cu design latin mai sportiv, extrem de popular printre tineri cu 1.6 16V și 1.9 TDI.',
    'Alegere reușită sub 2.800 € pe 1.6 16V sau 1.9 TDI 110 CP — verifică doar infiltrațiile de apă pe la fețele de uși!',
    ['Mecanică 100% VW Golf IV', 'Design mai dinamic decât Golf IV'],
    ['Infiltrații de apă frecvente pe la etanșarea ușilor', 'Multe exemplare modificate abuziv'],
    [
      ['16-16v-105', '1.6 16V 105', 'BCB', 'benzina', 1598, 77, 105, 1190, 'Manuală 5', 'FWD', 'Euro 4', 7.0, 168, 2250, '2000–2006', [74, 68, 69, 98], 'Legal (0,0647 kW/kg) și ușor de întreținut.'],
      ['19-tdi-110', '1.9 TDI 110', 'ASV', 'diesel', 1896, 81, 110, 1275, 'Manuală 5', 'FWD', 'Euro 4', 5.1, 138, 2650, '2000–2006', [84, 76, 88, 97], 'Economic, durabil și legal.'],
      ['18-20vt-180', '1.8 20VT 180', 'AUQ', 'benzina', 1781, 132, 180, 1320, 'Manuală 6', 'FWD', 'Euro 4', 8.4, 202, 4800, '2000–2005', [70, 62, 56, 92], '0,1000 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'seat-ibiza-3', 'seat', 'Ibiza III (6L)', 'Generația III 6L (2002–2008)', 2002, 2008, 'hatchback',
    [3953, 1698, 1441, 2460, 267], 'SEAT Ibiza', 'SEAT Ibiza',
    'Subcompactă sportivă pe platformă VW Polo 9N / Fabia I. Ușor de parcat și populară printre tineri.',
    'Alege 1.4 16V (75/86 CP) sau 1.9 TDI 101 CP; evită 1.2 3 cilindri obosite.',
    ['Compactă (3,95 m) și look tineresc', 'Piese ieftine din grupul VW'],
    ['Suspensie mai tare', 'Interior din plastic tare'],
    [
      ['14-16v-75', '1.4 16V 75', 'BBY', 'benzina', 1390, 55, 75, 1055, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 154, 2100, '2002–2008', [76, 72, 75, 98], 'Alegerea simplă și legală pentru oraș.'],
      ['19-tdi-101', '1.9 TDI 101', 'AXR', 'diesel', 1896, 74, 101, 1165, 'Manuală 5', 'FWD', 'Euro 4', 4.9, 132, 2500, '2002–2008', [82, 76, 90, 97], 'Sprintenă, economică și legală (0,0635 kW/kg).']
    ]
  ],
  [
    'seat-altea', 'seat', 'Altea / Altea XL', 'Generația I (2004–2015)', 2004, 2015, 'mpv',
    [4280, 1768, 1568, 2578, 409], 'SEAT Altea', 'SEAT Altea',
    'Monovolum compact pe platformă Golf V, cu poziție înaltă și motoare VW (1.6 MPI, 1.9 TDI, 1.6 TDI).',
    'Practică și legală în jur de 3.600 € — 1.6 MPI și 1.9 TDI 105 CP sunt opțiunile cele mai sigure.',
    ['Poziție înaltă și portbagaj generos', 'Mecanică de VW Golf V'],
    ['Montanții A groși reduc vizibilitatea în viraje', 'Evită 1.4 TSI EA111 pre-2012'],
    [
      ['16-mpi-102', '1.6 MPI 102', 'BSE', 'benzina', 1595, 75, 102, 1320, 'Manuală 5', 'FWD', 'Euro 4', 7.6, 180, 3300, '2004–2010', [64, 76, 64, 95], 'Simplu, aspirat, foarte fiabil.'],
      ['19-tdi-105', '1.9 TDI 105', 'BKC/BLS', 'diesel', 1896, 77, 105, 1395, 'Manuală 5', 'FWD', 'Euro 4', 5.4, 143, 3800, '2004–2010', [72, 72, 85, 94], 'Economic și legal (0,0552 kW/kg).']
    ]
  ],
  [
    'toyota-yaris-1', 'toyota', 'Yaris I (XP10)', 'Generația I (1999–2005)', 1999, 2005, 'city',
    [3640, 1660, 1500, 2370, 205], 'Toyota Yaris (XP10)', 'Toyota Yaris',
    'Unul dintre cele mai fiabile autoturisme mici construite vreodată. Motoare pe lanț care merg fără probleme 300.000+ km.',
    'Dacă ai buget ~2.300 € și vrei să NU vezi mecanicul, Yaris I 1.0 sau 1.3 VVT-i e greu de bătut!',
    ['Fiabilitate legendară Toyota (distribuție pe lanț)', '3,64 m — parcare ultra-ușoară', '100% legală'],
    ['Rugină pe puntea spate la exemplarele aduse din nord', 'Bord digital central neconvențional'],
    [
      ['10-vvti-68', '1.0 VVT-i 68', '1SZ-FE', 'benzina', 998, 50, 68, 880, 'Manuală 5', 'FWD', 'Euro 4', 5.6, 134, 2150, '1999–2005', [78, 86, 84, 98], 'Motor de 4 cilindri pe lanț extrem de durabil.'],
      ['13-vvti-87', '1.3 VVT-i 87', '2SZ-FE', 'benzina', 1298, 64, 87, 945, 'Manuală 5', 'FWD', 'Euro 4', 5.8, 138, 2500, '2000–2005', [76, 88, 82, 97], 'Vioi, legal (0,0677 kW/kg) și ultra-fiabil.']
    ]
  ],
  [
    'toyota-corolla-e120', 'toyota', 'Corolla (E120)', 'Generația IX E120 (2002–2007)', 2002, 2007, 'hatchback',
    [4180, 1710, 1475, 2600, 289], 'Toyota Corolla (E120)', 'Toyota Corolla',
    'Una dintre cele mai fiabile compacte din istorie: motoare 1.4/1.6 VVT-i și 1.4 D-4D construite să reziste decenii.',
    'O alegere de nota 10 la ~3.200 € pentru un începător care vrea zero griji mecanice.',
    ['Fiabilitate de top (88/100)', 'Toate motoarele uzuale sunt legale', 'Costuri previzibile de întreținere'],
    ['Design conservator', 'Piese de caroserie puțin mai scumpe decât la Golf'],
    [
      ['14-vvti-97', '1.4 VVT-i 97', '4ZZ-FE', 'benzina', 1398, 71, 97, 1140, 'Manuală 5', 'FWD', 'Euro 4', 6.7, 159, 3000, '2002–2007', [76, 88, 73, 96], 'Legal (0,0623 kW/kg) și ultra-fiabil pe lanț.'],
      ['16-vvti-110', '1.6 VVT-i 110', '3ZZ-FE', 'benzina', 1598, 81, 110, 1175, 'Manuală 5', 'FWD', 'Euro 4', 7.0, 168, 3300, '2002–2007', [78, 89, 70, 95], 'Legal (0,0689 kW/kg), bun și pe autostradă.'],
      ['14-d4d-90', '1.4 D-4D 90', '1ND-TV', 'diesel', 1364, 66, 90, 1215, 'Manuală 5', 'FWD', 'Euro 4', 4.8, 128, 3450, '2004–2007', [74, 86, 91, 95], 'Unul dintre cele mai bune dieseluri mici fără DPF.']
    ]
  ],
  [
    'toyota-avensis-t25', 'toyota', 'Avensis (T25)', 'Generația II T25 (2003–2009)', 2003, 2009, 'sedan',
    [4645, 1760, 1480, 2700, 520], 'Toyota Avensis', 'Toyota Avensis',
    'Berlină japoneză confortabilă și solidă. Motoarele pe benzină 1.8 VVT-i (facelift 2006+) și 2.0 D-4D 116/126 CP sunt foarte rezistente.',
    'Alege 1.8 VVT-i facelift sau 2.0 D-4D 126 CP (ambele legale); evită 2.2 D-CAT (probleme de chiulasă și filtru).',
    ['Spațiu mare și confort silențios', '2.0 D-4D 126 CP și 1.8 VVT-i sunt legale și fiabile'],
    ['2.2 D-CAT 177 CP are probleme scumpe de garnitură chiulasă', '1.8 VVT-i pre-2006 poate consuma ulei'],
    [
      ['18-vvti-129', '1.8 VVT-i 129', '1ZZ-FE', 'benzina', 1794, 95, 129, 1345, 'Manuală 5', 'FWD', 'Euro 4', 7.2, 171, 3600, '2003–2009', [70, 82, 68, 94], 'Legal (0,0706 kW/kg); preferă exemplarele 2006–2009.'],
      ['20-d4d-126', '2.0 D-4D 126', '1AD-FTV', 'diesel', 1998, 93, 126, 1465, 'Manuală 6', 'FWD', 'Euro 4', 5.5, 146, 3950, '2006–2009', [78, 80, 84, 94], 'Legal (0,0635 kW/kg), distribuție pe lanț, economic.']
    ]
  ],
  [
    'toyota-prius-2', 'toyota', 'Prius II (XW20)', 'Generația II (2003–2009)', 2003, 2009, 'hatchback',
    [4450, 1725, 1490, 2700, 408], 'Toyota Prius (XW20)', 'Toyota Prius',
    'Hibridul legendar al taximetriștilor — cutie automată e-CVT fără ambreiaj, fără volantă, fără alternator, consum 4,5 l în oraș!',
    'Cea mai ieftină mașină automată cu adevărat fiabilă (~5.200 €) — verifică doar sănătatea bateriei hibride la test.',
    ['Cutie automată e-CVT practic indestructibilă', 'Consum ~4,5 l/100km în oraș', '100% legală'],
    ['Bateria hibridă îmbătrânită costă ~900–1.500 € recondiționare/înlocuire', 'Design atipic'],
    [
      ['15-hybrid-112', '1.5 Hybrid 112 e-CVT', '1NZ-FXE', 'hibrid', 1497, 57, 112, 1300, 'e-CVT', 'FWD', 'Euro 4', 4.5, 104, 5200, '2004–2009', [78, 88, 94, 91], 'În talon (P.2) apare puterea motorului termic (57 kW / 77 CP), sistem combinat 82 kW (112 CP) — legal chiar și pe puterea combinată (0,0631 kW/kg)!', 82]
    ]
  ],
  [
    'toyota-rav4-3', 'toyota', 'RAV4 III (XA30)', 'Generația III (2005–2012)', 2005, 2012, 'suv',
    [4395, 1815, 1685, 2560, 410], 'Toyota RAV4 (XA30)', 'Toyota RAV4',
    'SUV japonez compact cu reputație solidă pe 2.0 benzină aspirat și 2.2 D-4D 136 CP. Atenție la 2.2 D-CAT 177 CP (chiulasă)!',
    'Excelent SUV SH pe 2.0 benzină 152 CP (legal datorită masei de 1.560 kg!) — evită dieselul 2.2 D-CAT 177 CP.',
    ['2.0 benzină aspirat foarte fiabil și legal', 'Dimensiune compactă de SUV (4,39 m)'],
    ['Dieselul 2.2 D-CAT are probleme grave de garnitură chiulasă', 'Impozit peste 2.0 la dieselul 2.2'],
    [
      ['20-vvti-152', '2.0 VVT-i 152 4x4', '1AZ-FE', 'benzina', 1998, 112, 152, 1560, 'Manuală 5', 'AWD', 'Euro 4', 8.6, 202, 7600, '2006–2010', [74, 86, 54, 84], 'Legal (0,0718 kW/kg) și foarte fiabil, dar consum urban mai mare.'],
      ['22-d4d-136', '2.2 D-4D 136 4x4', '2AD-FTV', 'diesel', 2231, 100, 136, 1645, 'Manuală 6', 'AWD', 'Euro 4', 6.6, 173, 7200, '2006–2009', [76, 66, 73, 86], 'Legal (0,0608 kW/kg), dar impozit 2.2 și atenție la chiulasă.'],
      ['22-dcat-177', '2.2 D-CAT 177 4x4', '2AD-FHV', 'diesel', 2231, 130, 177, 1690, 'Manuală 6', 'AWD', 'Euro 4', 7.0, 185, 6900, '2006–2010', [64, 46, 69, 86], '0,0769 kW/kg (amendă) + motor de evitat din cauza chiulasei!']
    ]
  ],
  [
    'honda-civic-7', 'honda', 'Civic VII', 'Generația VII (2000–2005)', 2000, 2005, 'hatchback',
    [4285, 1695, 1495, 2680, 370], 'Honda Civic (seventh generation)', 'Honda Civic',
    'Hatchback japonez spațios și foarte fiabil cu schimbător montat sus pe consolă și motoare VTEC aspirate simple.',
    'O alegere discretă și extrem de fiabilă sub 3.000 € pe 1.4 sau 1.6 VTEC.',
    ['Fiabilitate Honda excelentă', 'Podea plată în spate și spațiu generos'],
    ['Rulmenții cutiei manuale pe 1.4/1.6 mai pot zumzăi', 'Rugină pe aripile spate'],
    [
      ['14-90', '1.4 iS 90', 'D14Z6', 'benzina', 1396, 66, 90, 1145, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 153, 2500, '2001–2005', [62, 84, 76, 97], 'Simplu, legal și rezistent.'],
      ['16-vtec-110', '1.6 VTEC 110', 'D16V1', 'benzina', 1590, 81, 110, 1185, 'Manuală 5', 'FWD', 'Euro 4', 6.6, 157, 2900, '2001–2005', [66, 86, 74, 96], 'Legal (0,0684 kW/kg) și plăcut de condus.']
    ]
  ],
  [
    'honda-accord-7', 'honda', 'Accord VII (CL)', 'Generația VII (2002–2008)', 2002, 2008, 'sedan',
    [4665, 1760, 1445, 2670, 459], 'Honda Accord (seventh generation)', 'Honda Accord',
    'Una dintre cele mai fiabile berline din anii 2000: motorul 2.0 i-VTEC K20 pe lanț și 2.2 i-CTDi sunt legendare.',
    '2.2 i-CTDi (140 CP) intră legal datorită masei (~1.530 kg), iar 2.0 i-VTEC (155 CP) e chiar la limită (0,078 → amendă!).',
    ['Fiabilitate japoneză de referință (86/100)', 'Ținută de drum sportivă și precizie mecanică'],
    ['2.0 benzină 155 CP intră ușor în zona de amendă (0,0785)', 'Impozit de 2.2 l pe diesel'],
    [
      ['22-ictdi-140', '2.2 i-CTDi 140', 'N22A1', 'diesel', 2204, 103, 140, 1530, 'Manuală 6', 'FWD', 'Euro 4', 5.5, 146, 4400, '2004–2008', [76, 82, 84, 93], 'Legal (0,0673 kW/kg) și foarte rafinat; impozit de 2.2 l.'],
      ['20-ivtec-155', '2.0 i-VTEC 155', 'K20A6', 'benzina', 1998, 114, 155, 1452, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 185, 4900, '2003–2008', [78, 90, 62, 92], '0,0785 kW/kg — zonă de amendă fără suspendare! Motor K20 indestructibil.'],
      ['24-ivtec-190', '2.4 i-VTEC 190', 'K24A3', 'benzina', 2354, 140, 190, 1505, 'Manuală 6', 'FWD', 'Euro 4', 9.0, 214, 6200, '2003–2008', [70, 90, 50, 88], '0,0930 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'honda-cr-v-3', 'honda', 'CR-V III', 'Generația III (2006–2012)', 2006, 2012, 'suv',
    [4530, 1820, 1675, 2620, 524], 'Honda CR-V (third generation)', 'Honda CR-V',
    'SUV familial extrem de fiabil și practic, foarte apreciat SH pe 2.0 i-VTEC 150 CP (100% legal!).',
    'Unul dintre cele mai fiabile SUV-uri SH sub 9.000 € — 2.0 i-VTEC 150 CP e legal (0,0690 kW/kg) și fără bătăi de cap.',
    ['Fiabilitate Honda excelentă', 'Atât 2.0 benzină cât și 2.2 diesel sunt 100% legale', 'Portbagaj mare (524 L)'],
    ['Consum urban ~10 l pe 2.0 benzină', 'Impozit 2.2 pe diesel'],
    [
      ['20-ivtec-150', '2.0 i-VTEC 150 4x4', 'R20A2', 'benzina', 1997, 110, 150, 1595, 'Manuală 6', 'AWD', 'Euro 5', 8.2, 192, 8400, '2007–2012', [80, 88, 58, 83], 'Legal (0,0690 kW/kg) și extrem de fiabil.'],
      ['22-idtec-150', '2.2 i-DTEC 150 4x4', 'N22B', 'diesel', 2199, 110, 150, 1715, 'Manuală 6', 'AWD', 'Euro 5', 6.5, 171, 7900, '2010–2012', [76, 80, 74, 84], 'Legal (0,0641 kW/kg), impozit de 2.2 l.']
    ]
  ],
  [
    'mazda-6-gh', 'mazda', 'Mazda6 (GG / GH)', 'Generația I & II (2002–2012)', 2002, 2012, 'sedan',
    [4755, 1795, 1440, 2725, 519], 'Mazda6', 'Mazda6',
    'Berlină japoneză cu aspect sportiv și motoare benzină aspirate foarte bune, dar generația GG/GH suferă de rugină și dieselurile 2.0/2.2 MZR-CD au probleme de DPF/sorb ulei.',
    'Alege 1.8 benzină 120 CP (legal și foarte fiabil!) și verifică dedesubtul de rugină; evită 2.0/2.2 diesel!',
    ['1.8 benzină aspirat foarte fiabil și legal', 'Ținută de drum plăcută'],
    ['Rugină severă pe punți/pasaje roți', 'Dieselurile 2.0/2.2 MZR-CD au probleme scumpe de ungere și DPF'],
    [
      ['18-mzr-120', '1.8 MZR 120', 'L8', 'benzina', 1798, 88, 120, 1365, 'Manuală 5', 'FWD', 'Euro 5', 6.8, 159, 3900, '2008–2012', [68, 80, 71, 94], 'Legal (0,0645 kW/kg), distribuție pe lanț.'],
      ['20-cd-140', '2.0 MZR-CD 140', 'RF7J', 'diesel', 1998, 103, 140, 1485, 'Manuală 6', 'FWD', 'Euro 4', 5.6, 149, 3500, '2008–2010', [70, 48, 83, 95], 'Legal, dar atenție mare la șaibele injectoarelor și sorbul de ulei!']
    ]
  ],
  [
    'mazda-rx8', 'mazda', 'RX-8', 'Generația I (2003–2012)', 2003, 2012, 'coupe',
    [4435, 1770, 1340, 2700, 290], 'Mazda RX-8', 'Mazda RX-8',
    'Coupé sportiv legendar cu motor rotativ Wankel (1.3 l, 9.000 rpm!) și uși suicide. Foarte ieftin la cumpărare (~5.500 €), dar necesită rebuild de motor la ~100.000 km și consumă 14+ l!',
    'Cea mai faimoasă capcană sportivă SH: interzisă începătorilor (0,104–0,126 kW/kg), fiabilitate de motor rotativ (~35/100) și consum uriaș.',
    ['Impozit mic pe 1.308 cm³ și manevrabilitate genială'],
    ['Motorul Wankel necesită rebuild scump la ~100.000 km (fiabilitate 35/100)', 'Interzisă 100% începătorilor + consum 13–16 l/100km'],
    [
      ['13-192', '1.3 Renesis 192', '13B-MSP', 'benzina', 1308, 141, 192, 1350, 'Manuală 5', 'RWD', 'Euro 4', 10.8, 267, 5400, '2003–2008', [64, 35, 28, 90], '0,1044 kW/kg (suspendare 90 zile) + uzură rapidă a apex seals.'],
      ['13-231', '1.3 Renesis 231', '13B-MSP HP', 'benzina', 1308, 170, 231, 1350, 'Manuală 6', 'RWD', 'Euro 4', 11.4, 284, 6500, '2003–2010', [70, 34, 24, 87], '0,1259 kW/kg (suspendare 90 zile) + consum real de 14–16 l/100km.']
    ]
  ],
  [
    'nissan-almera-n16', 'nissan', 'Almera (N16)', 'Generația II N16 (2000–2006)', 2000, 2006, 'hatchback',
    [4184, 1706, 1448, 2535, 355], 'Nissan Almera', 'Nissan Almera',
    'Compactă japoneză ieftină (~1.800 €) cu benzină 1.5 pe lanț (atenție la întinderea lanțului) și rugină de vârstă.',
    'O variantă ieftină și legală, dar Yaris sau Corolla din aceiași ani sunt superioare la fiabilitate.',
    ['Preț mic și spațiu decent', '100% legală'],
    ['Lanțul de distribuție pe 1.5 QG15 se întinde', 'Rugină pe traversa radiatorului și praguri'],
    [
      ['15-98', '1.5 16V 98', 'QG15DE', 'benzina', 1497, 72, 98, 1185, 'Manuală 5', 'FWD', 'Euro 4', 6.6, 160, 1750, '2002–2006', [54, 64, 74, 99], 'Legal (0,0608 kW/kg), simplu dar verifică lanțul și rugina.'],
      ['15-dci-82', '1.5 dCi 82', 'K9K', 'diesel', 1461, 60, 82, 1250, 'Manuală 5', 'FWD', 'Euro 4', 4.8, 128, 1850, '2003–2006', [52, 54, 91, 98], 'Motor Renault K9K timpuriu — consum mic, injecție sensibilă.']
    ]
  ],
  [
    'hyundai-getz', 'hyundai', 'Getz', 'Generația I (2002–2011)', 2002, 2011, 'city',
    [3825, 1665, 1490, 2455, 254], 'Hyundai Getz', 'Hyundai Getz',
    'Citadină coreeană incredibil de onestă și ieftină (~2.100 €). Simplă, cu vizibilitate bună și motoare aspirate rezistente.',
    'O surpriză foarte plăcută la 2.000 €: fiabilă, ușor de parcat (3,82 m) și 100% legală.',
    ['Simplă și surprinzător de fiabilă', 'Ușor de parcat (3,82 m)', '100% legală'],
    ['Izolare fonică modestă', 'Interior din plastic simplu'],
    [
      ['11-67', '1.1 67 CP', 'G4HG', 'benzina', 1086, 49, 67, 990, 'Manuală 5', 'FWD', 'Euro 4', 5.5, 130, 1950, '2005–2011', [68, 76, 84, 98], 'Excelent de oraș, taxe minime.'],
      ['14-97', '1.4 16V 97', 'G4EE', 'benzina', 1399, 71, 97, 1055, 'Manuală 5', 'FWD', 'Euro 4', 6.0, 141, 2250, '2005–2011', [70, 78, 80, 98], 'Sprinten și legal (0,0673 kW/kg).']
    ]
  ],
  [
    'hyundai-i30-1', 'hyundai', 'i30 I (FD)', 'Generația I FD (2007–2012)', 2007, 2012, 'hatchback',
    [4245, 1775, 1480, 2650, 340], 'Hyundai i30 (FD)', 'Hyundai i30',
    'Prima generație i30 care a pus Hyundai pe harta compactelor europene: motoare simple pe lanț și 1.6 CRDi rezistent.',
    'Foarte bună sub 4.500 €: 1.4 109 CP (legal la 0,0645 kW/kg) și 1.6 CRDi 90/116 CP sunt fiabile și economice.',
    ['Raport calitate/preț excelent la ~4.000 €', '1.6 CRDi pe lanț foarte durabil'],
    ['Direcție artificială (servodirecție electrică poate bate ușor)', '1.4 benzină are cutia scurtă pe autostradă'],
    [
      ['14-109', '1.4 CVVT 109', 'G4FA', 'benzina', 1396, 80, 109, 1240, 'Manuală 5', 'FWD', 'Euro 5', 6.1, 145, 3900, '2007–2012', [74, 76, 78, 94], 'Aspirat simplu, legal și ușor de întreținut.'],
      ['16-crdi-116', '1.6 CRDi 116', 'D4FB', 'diesel', 1582, 85, 116, 1345, 'Manuală 6', 'FWD', 'Euro 5', 4.7, 125, 4300, '2007–2012', [76, 78, 91, 93], 'Legal (0,0632 kW/kg) și foarte rezistent la kilometri.']
    ]
  ],
  [
    'kia-ceed-1', 'kia', 'Cee\'d I (ED)', 'Generația I ED (2006–2012)', 2006, 2012, 'hatchback',
    [4235, 1790, 1480, 2650, 340], 'Kia Ceed (ED)', 'Kia Ceed',
    'Sora tehnică a lui Hyundai i30 I — fiabilă, onestă și foarte accesibilă pe piața SH (~4.000 €).',
    'O alegere sigură la 3.800–4.500 € pentru un începător: întreținere simplă și toate motoarele uzuale sunt legale.',
    ['Mecanică simplă și robustă', '1.4 CVVT și 1.6 CRDi 100% legale'],
    ['Plastice tari în cabină', 'Suspensie cam fermă'],
    [
      ['14-109', '1.4 CVVT 109', 'G4FA', 'benzina', 1396, 80, 109, 1240, 'Manuală 5', 'FWD', 'Euro 5', 6.1, 145, 3800, '2006–2012', [74, 76, 78, 94], 'Aspirat simplu, legal și fără probleme majore.'],
      ['16-crdi-116', '1.6 CRDi 116', 'D4FB', 'diesel', 1582, 85, 116, 1340, 'Manuală 6', 'FWD', 'Euro 5', 4.7, 125, 4200, '2006–2012', [76, 78, 91, 93], 'Foarte economic și fiabil.']
    ]
  ],
  [
    'kia-sportage-3', 'kia', 'Sportage III (SL)', 'Generația III SL (2010–2015)', 2010, 2015, 'suv',
    [4440, 1855, 1635, 2640, 564], 'Kia Sportage (SL)', 'Kia Sportage',
    'SUV-ul care a schimbat complet imaginea Kia în România. Design reușit și motoare 1.6 GDI / 1.7 CRDi 100% legale.',
    'Un SUV foarte popular sub 10.000 € — 1.7 CRDi 116 CP și 1.6 GDI 135 CP sunt legale și fiabile.',
    ['Design modern și portbagaj mare (564 L)', '1.6 GDI și 1.7 CRDi sunt confortabil sub 0,075 kW/kg'],
    ['Vizibilitate spate redusă (lunetă mică)', '2.0 CRDi 184 CP depășește limita'],
    [
      ['16-gdi-135', '1.6 GDI 135', 'G4FD', 'benzina', 1591, 99, 135, 1380, 'Manuală 6', 'FWD', 'Euro 5', 6.8, 158, 8900, '2010–2015', [80, 76, 71, 82], 'Legal (0,0717 kW/kg), aspirat direct fără turbină.'],
      ['17-crdi-116', '1.7 CRDi 116', 'D4FD', 'diesel', 1685, 85, 116, 1480, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 139, 9200, '2010–2015', [86, 76, 86, 81], 'Cel mai căutat Sportage III SH: legal (0,0574 kW/kg) și economic.'],
      ['20-crdi-184', '2.0 CRDi 184 4x4', 'D4HA', 'diesel', 1995, 135, 184, 1685, 'Automată 6', 'AWD', 'Euro 5', 7.2, 189, 10800, '2010–2015', [76, 74, 66, 78], '0,0801 kW/kg — zonă de amendă fără suspendare!']
    ]
  ],
  [
    'suzuki-grand-vitara-2', 'suzuki', 'Grand Vitara II', 'Generația II (2005–2015)', 2005, 2015, 'suv',
    [4500, 1810, 1695, 2640, 398], 'Suzuki Grand Vitara', 'Suzuki Vitara',
    '4x4 adevărat cu reductor, foarte apreciat la munte și pe drumuri forestiere. Alege benzină (1.6 / 2.0) — dieselul 1.9 DDiS de origine Renault e mai sensibil!',
    'Excelent dacă mergi pe drumuri proaste — 1.6/2.0 benzină și 1.9 DDiS sunt legale datorită greutății.',
    ['Tracțiune 4x4 autentică cu reductor', 'Toate motoarele uzuale sunt legale'],
    ['Consum mare pe benzină (9–10 l)', '1.9 DDiS Renault are DPF și turbină mai sensibile'],
    [
      ['16-106', '1.6 VVT 106 (3 uși)', 'M16A', 'benzina', 1586, 78, 106, 1410, 'Manuală 5', 'AWD', 'Euro 4', 8.2, 195, 6200, '2005–2014', [64, 82, 58, 88], 'Compactă 4x4 foarte fiabilă și legală.'],
      ['20-140', '2.0 140 4x4', 'J20A', 'benzina', 1995, 103, 140, 1555, 'Manuală 5', 'AWD', 'Euro 4', 9.1, 217, 6900, '2005–2010', [70, 80, 50, 86], 'Legal (0,0662 kW/kg), fiabil dar gurmand.'],
      ['19-ddis-129', '1.9 DDiS 129 4x4', 'F9Q', 'diesel', 1870, 95, 129, 1665, 'Manuală 5', 'AWD', 'Euro 4', 7.4, 195, 6500, '2005–2015', [74, 54, 65, 87], 'Legal, dar motor Renault F9Q sensibil la DPF/turbină.']
    ]
  ],
  [
    'volvo-s60-1', 'volvo', 'S60 I', 'Generația I (2000–2009)', 2000, 2009, 'sedan',
    [4603, 1804, 1428, 2715, 424], 'Volvo S60', 'Volvo S60',
    'Berlină suedeză ultra-sigură cu legendarul motor 2.4 D5 în 5 cilindri și scaune incredibil de comode.',
    '2.4D (126/131 CP) și 2.4 benzină 140 CP sunt legale și extrem de rezistente, dar raza de bracaj e uriașă și impozitul e de 2.4 l!',
    ['Scaune și siguranță de top', 'Motorul 2.4 D5 în 5 cilindri rezistă 500.000+ km'],
    ['Rază de bracaj uriașă — greu de întors pe străzi înguste', 'Impozit mare (2.400 cm³)'],
    [
      ['24-140', '2.4 140 CP (5 cil.)', 'B5244S2', 'benzina', 2435, 103, 140, 1485, 'Manuală 5', 'FWD', 'Euro 4', 8.8, 210, 3500, '2000–2009', [60, 80, 52, 95], 'Legal (0,0694 kW/kg), aspirat indestructibil dar impozit 2.4 l.'],
      ['24d-126', '2.4D 126 CP', 'D5244T7', 'diesel', 2401, 93, 126, 1555, 'Manuală 5', 'FWD', 'Euro 4', 6.4, 169, 3900, '2005–2009', [70, 80, 75, 94], 'Legal (0,0598 kW/kg), foarte durabil dar impozit 2.4 l.'],
      ['d5-185', '2.4 D5 185 CP', 'D5244T4', 'diesel', 2401, 136, 185, 1585, 'Automată 6', 'FWD', 'Euro 4', 7.3, 194, 4600, '2005–2009', [74, 76, 66, 92], '0,0858 kW/kg — interzis (suspendare 90 zile).']
    ]
  ],
  [
    'volvo-xc90-1', 'volvo', 'XC90 I', 'Generația I (2002–2014)', 2002, 2014, 'suv',
    [4807, 1898, 1784, 2857, 615], 'Volvo XC90', 'Volvo XC90',
    'SUV suedez ultra-sigur de 7 locuri, foarte căutat SH (~8.500 €). Motorul D5 de 163/185 CP e legal datorită celor 2,1 tone, dar cutia automată și transmisia AWD Haldex cer întreținere serioasă.',
    'Legal datorită greutății mari (2.100 kg), însă impozitul de 2.4 l și dimensiunile de 4,81 m îl fac greu pentru un începător.',
    ['Siguranță legendară și 7 locuri', 'Chiar și D5 185/200 CP intră sub 0,075 kW/kg la 2,1 tone!'],
    ['Cutia automată Aisin și grupul unghiular AWD costă scump', 'Impozit de 2.400 cm³ și consum ~9 l'],
    [
      ['d5-185', '2.4 D5 185 AWD', 'D5244T4', 'diesel', 2401, 136, 185, 2115, 'Automată 6', 'AWD', 'Euro 4', 8.5, 224, 7900, '2005–2010', [80, 62, 54, 84], 'Legal (0,0643 kW/kg) la 2,1 tone, motor durabil dar cutie/AWD de verificat.'],
      ['d5-200', '2.4 D5 200 AWD', 'D5244T18', 'diesel', 2401, 147, 200, 2150, 'Automată 6', 'AWD', 'Euro 5', 8.3, 219, 10200, '2010–2014', [78, 66, 56, 79], 'Legal (0,0684 kW/kg) — 200 CP legali datorită masei proprii de 2.150 kg!']
    ]
  ]
];
