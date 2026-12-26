/**
 * Prag75 — Complete Engine Lineup Expansion (Part 3: Major Facelifts, SUVs, Premium & Asian Models)
 *
 * Adds remaining real-world European/Romanian engine variants across:
 * VW (Tiguan, T-Roc, Touran, Arteon, Up, ID.3), Skoda (Kodiaq, Kamiq, Scala, Superb),
 * Opel (Corsa D, Mokka A), Ford (Mondeo 5, Kuga 2, Puma FL),
 * BMW (Seria 2 F22, Seria 3 G20 FL, Seria 4 F32, Seria 5 E60 FL & F10 FL),
 * Audi (A1 GB, A3 8Y, A5 B8 FL, A6 C6 FL & C7 FL, Q2, Q3 8U FL & F3, Q5 8R FL),
 * Mercedes (A W177, C W206, E W212 FL, GLA X156 & H247),
 * Renault (Captur 1/2, Megane 3 FL, Kadjar, Zoe), Peugeot (308 3, 508 1 FL),
 * Citroen (C3 3, C5 Aircross), SEAT/Cupra (Leon 4, Ateca FL, Formentor),
 * Volvo (S60 2 FL), Alfa Romeo (Giulietta FL),
 * Toyota (Corolla 12 FL, C-HR 1/2, RAV4 5), Hyundai (Tucson 3/4, Kona 1/2, i30 2 FL),
 * Kia (Sportage 4/5, Stonic, Niro 1/2), Suzuki (SX4, Vitara FL, S-Cross 2 FL),
 * Mazda (2 DJ, CX-5 2), Honda (Civic 9/10, HR-V 2), Nissan (Qashqai J10/J12, Micra K14),
 * Mitsubishi (ASX, Lancer 9), Subaru (Forester 4), MG (HS, MG4), Tesla (Model 3/Y).
 *
 * Tuple format:
 * [idSuffix, name, code, fuel, cc, kw, weightKg, transmission, drivetrain, euro, cons, co2, price2026Eur, years, rel, notes, peakKw?]
 */

export const COMPLETE_TRIMS_PART_3 = {
  // ── VOLKSWAGEN ───────────────────────────────────────────────────────────────
  'volkswagen-tiguan-2-facelift': [
    ['20tdi-122', '2.0 TDI 122', 'DTSA', 'diesel', 1968, 90, 1595, 'Manuală 6', 'FWD', 'Euro 6d', 5.0, 132, 18900, '2020-2024', 82, 'Diesel modern EA288 Evo legal cu rezervă generoasă (0,056 kW/kg).'],
    ['20tdi-150-4m', '2.0 TDI 150 4Motion DSG', 'DTSB', 'diesel', 1968, 110, 1690, 'DSG 7', 'AWD', 'Euro 6d', 5.7, 150, 22400, '2020-2024', 83, '4Motion DSG7 — legal la 0,065 kW/kg, ideal iarna și la drum lung.'],
    ['20tdi-200-4m', '2.0 TDI 200 4Motion DSG', 'DTUA', 'diesel', 1968, 147, 1735, 'DSG 7', 'AWD', 'Euro 6d', 6.4, 168, 25500, '2020-2024', 79, 'Top diesel — depășește pragul legal (0,0847 kW/kg, suspendare permis).'],
    ['20tsi-190-4m', '2.0 TSI 190 4Motion DSG', 'DNNA', 'benzina', 1984, 140, 1685, 'DSG 7', 'AWD', 'Euro 6d', 7.8, 178, 24800, '2020-2024', 77, 'Benzină turbo puternică 4Motion — suspendare permis (0,0831 kW/kg).'],
    ['14ehybrid-245', '1.4 eHybrid 245 DSG', 'DGEA', 'phev', 1395, 110, 1811, 'DSG 6', 'FWD', 'Euro 6d', 1.8, 41, 23200, '2020-2024', 75, 'Plug-in Hybrid (110 kW termic în talon P.2 / 245 CP sistem) — masa mare de 1811 kg îl face legal!', 180],
    ['20tsi-r-320', '2.0 TSI R 320 4Motion DSG', 'DNFG', 'benzina', 1984, 235, 1746, 'DSG 7', 'AWD', 'Euro 6d', 9.9, 225, 34500, '2021-2024', 74, 'SUV sport Tiguan R — interzis începătorilor.'],
  ],
  'volkswagen-t-roc-facelift': [
    ['15tsi-150-m6', '1.5 TSI 150 Manuală', 'DPCA', 'benzina', 1498, 110, 1345, 'Manuală 6', 'FWD', 'Euro 6d', 6.0, 136, 19800, '2022-2026', 80, 'Manuală mai ușoară — intră la limita zonei de amendă (0,0818 kW/kg).'],
    ['20tdi-150-4m', '2.0 TDI 150 4Motion DSG', 'DTTC', 'diesel', 1968, 110, 1525, 'DSG 7', 'AWD', 'Euro 6d', 5.5, 145, 22900, '2022-2026', 83, 'Masa 4Motion face versiunea de 150 CP complet legală (0,0721 kW/kg)!'],
    ['20tsi-190-4m', '2.0 TSI 190 4Motion DSG', 'DNNA', 'benzina', 1984, 140, 1515, 'DSG 7', 'AWD', 'Euro 6d', 7.6, 173, 24500, '2022-2026', 78, 'Benzină 2.0 4Motion — interzis începătorilor.'],
    ['20tsi-r-300', '2.0 TSI R 300 4Motion DSG', 'DNFC', 'benzina', 1984, 221, 1578, 'DSG 7', 'AWD', 'Euro 6d', 8.9, 202, 32500, '2022-2026', 76, 'T-Roc R — interzis începătorilor.'],
  ],
  'volkswagen-touran-1': [
    ['16-102', '1.6 MPI 102', 'BGU/BSE', 'benzina', 1595, 75, 1465, 'Manuală 5', 'FWD', 'Euro 4', 7.9, 189, 2800, '2003-2010', 84, 'Aspirat simplu, ideal GPL; foarte ușor sub prag (0,051 kW/kg).'],
    ['16fsi-115', '1.6 FSI 115', 'BAG/BLF', 'benzina', 1598, 85, 1475, 'Manuală 6', 'FWD', 'Euro 4', 7.4, 178, 2900, '2003-2007', 74, 'Injecție directă; sensibil la lanț și senzori NOx.'],
    ['12tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 1470, 'Manuală 6', 'FWD', 'Euro 5', 6.4, 149, 4600, '2010-2015', 66, 'EA111 pe lanț; necesită verificare distribuție.'],
    ['14tsi-140', '1.4 TSI 140', 'BMY/CAVC', 'benzina', 1390, 103, 1525, 'Manuală 6', 'FWD', 'Euro 5', 7.2, 169, 4400, '2006-2015', 56, 'Twincharger (compresor + turbo) problematic; legal ca raport (0,0675 kW/kg).'],
    ['19tdi-90', '1.9 TDI 90', 'BRU/BXF', 'diesel', 1896, 66, 1530, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 156, 3000, '2004-2010', 87, 'Extrem de fiabil și economic; legal fără emoții.'],
    ['20tdi-170', '2.0 TDI 170 DSG', 'BMN/CFJA', 'diesel', 1968, 125, 1615, 'DSG 6', 'FWD', 'Euro 5', 6.3, 165, 5100, '2006-2015', 74, 'Zonă amendă (0,0774 kW/kg); preferați CR după 2010.'],
  ],
  'volkswagen-arteon': [
    ['20tsi-190', '2.0 TSI 190 DSG', 'DKZA', 'benzina', 1984, 140, 1615, 'DSG 7', 'FWD', 'Euro 6d', 7.3, 166, 20500, '2017-2024', 79, 'Depășește pragul (0,0867 kW/kg, suspendare permis).'],
    ['20tdi-200-4m', '2.0 TDI 200 4Motion DSG', 'DTUA', 'diesel', 1968, 147, 1745, 'DSG 7', 'AWD', 'Euro 6d', 6.0, 158, 22800, '2020-2024', 80, 'Gran Turismo rapid — interzis începătorilor (0,0842 kW/kg).'],
    ['20tdi-240-bitdi', '2.0 BiTDI 240 4Motion DSG', 'CUAA', 'diesel', 1968, 176, 1828, 'DSG 7', 'AWD', 'Euro 6', 6.5, 171, 21500, '2017-2020', 74, 'Bi-turbo diesel foarte rapid — interzis începătorilor.'],
    ['14ehybrid-218', '1.4 eHybrid 218 DSG', 'DGEB', 'phev', 1395, 115, 1809, 'DSG 6', 'FWD', 'Euro 6d', 1.6, 36, 22200, '2020-2024', 77, 'Plug-in Hybrid (115 kW termic P.2 / 218 CP sistem) — masa de 1809 kg îl face 100% legal (0,0636 kW/kg)!', 160],
    ['20tsi-r-320', '2.0 TSI R 320 4Motion DSG', 'DNFG', 'benzina', 1984, 235, 1785, 'DSG 7', 'AWD', 'Euro 6d', 9.2, 209, 31500, '2020-2024', 76, 'Arteon R — interzis începătorilor.'],
  ],
  'volkswagen-id3': [
    ['pro-150', 'Pro 150 CP (58 kWh)', 'EAZA', 'electric', 0, 70, 1805, 'Automată 1 treaptă', 'RWD', 'Euro 6d', 15.6, 0, 14200, '2020-2022', 80, '70 kW continuu 30 min în talon (P.2), 150 CP vârf — legal fără probleme (0,0388 kW/kg).', 110],
    ['pro-s-204', 'Pro S 204 CP (77 kWh)', 'EBJC', 'electric', 0, 70, 1934, 'Automată 1 treaptă', 'RWD', 'Euro 6d', 16.0, 0, 17200, '2020-2022', 82, 'Baterie mare 77 kWh (~540 km WLTP); 70 kW în talon P.2 → complet legal!', 150],
  ],
  'volkswagen-up': [
    ['10mpi-60-asg', '1.0 MPI 60 ASG Automată', 'CHYA', 'benzina', 999, 44, 935, 'Robotizată 5', 'FWD', 'Euro 5', 4.4, 103, 3900, '2012-2015', 79, 'Cutie robotizată lentă dar ușor de condus în oraș; 0,047 kW/kg.'],
    ['10cng-68', '1.0 Eco Up! 68 CNG', 'CPGA', 'gpl', 999, 50, 1031, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 79, 4100, '2013-2015', 84, 'Versiune bi-fuel ultra-economică, 0,0485 kW/kg.'],
    ['e-up-82', 'e-up! Electric 82 (18.7 kWh)', 'EABA', 'electric', 0, 40, 1214, 'Automată 1 treaptă', 'FWD', 'Euro 6', 11.7, 0, 6200, '2013-2015', 85, '40 kW continuu P.2 / 82 CP vârf — ideal navetă scurtă urbană.', 60],
  ],

  // ── SKODA ────────────────────────────────────────────────────────────────────
  'skoda-kodiaq': [
    ['14tsi-125', '1.4 TSI 125', 'CZCA', 'benzina', 1395, 92, 1525, 'Manuală 6', 'FWD', 'Euro 6', 6.1, 139, 13400, '2017-2018', 81, 'Motorizare entry pe benzină, complet legală (0,060 kW/kg).'],
    ['14tsi-150-4x4', '1.4 TSI 150 4x4 DSG', 'CZEA', 'benzina', 1395, 110, 1650, 'DSG 6', 'AWD', 'Euro 6', 7.1, 163, 14900, '2017-2018', 79, 'Cu tracțiune 4x4, masa de 1650 kg îl păstrează confortabil legal (0,0667 kW/kg).'],
    ['20tsi-190-4x4', '2.0 TSI 190 4x4 DSG', 'DKZA', 'benzina', 1984, 140, 1735, 'DSG 7', 'AWD', 'Euro 6d', 8.1, 185, 17900, '2018-2020', 79, 'Zonă amendă (0,0807 kW/kg).'],
    ['20tdi-190-4x4', '2.0 TDI 190 4x4 DSG', 'DFHA', 'diesel', 1968, 140, 1775, 'DSG 7', 'AWD', 'Euro 6', 6.2, 162, 16800, '2017-2020', 81, 'Zonă amendă (0,0789 kW/kg) din cauza masei mari.'],
    ['20bitdi-rs-240', '2.0 BiTDI RS 240 4x4 DSG', 'CUAA', 'diesel', 1968, 176, 1880, 'DSG 7', 'AWD', 'Euro 6d', 6.8, 178, 22500, '2018-2020', 76, 'Kodiaq RS bi-turbo — interzis începătorilor (0,0936 kW/kg).'],
  ],
  'skoda-kodiaq-facelift': [
    ['15tsi-150-m6', '1.5 TSI 150 Manuală', 'DPCA', 'benzina', 1498, 110, 1585, 'Manuală 6', 'FWD', 'Euro 6d', 6.5, 148, 21500, '2021-2024', 82, 'Legal datorită masei SUV-ului (0,0694 kW/kg).'],
    ['20tdi-150-4x4', '2.0 TDI 150 4x4 DSG', 'DTSB', 'diesel', 1968, 110, 1730, 'DSG 7', 'AWD', 'Euro 6d', 5.8, 153, 24900, '2021-2024', 84, 'Cel mai echilibrat Kodiaq legal pentru familie și începători (0,0636 kW/kg).'],
    ['20tsi-190-4x4', '2.0 TSI 190 4x4 DSG', 'DNNA', 'benzina', 1984, 140, 1740, 'DSG 7', 'AWD', 'Euro 6d', 8.0, 182, 26500, '2021-2024', 80, 'Zonă amendă (0,0805 kW/kg).'],
    ['20tsi-rs-245', '2.0 TSI RS 245 4x4 DSG', 'DNPA', 'benzina', 1984, 180, 1780, 'DSG 7', 'AWD', 'Euro 6d', 8.7, 198, 32000, '2021-2024', 78, 'Kodiaq RS benzină EA888 Evo4 — interzis începătorilor.'],
  ],
  'skoda-kamiq-facelift': [
    ['10tsi-115-m6', '1.0 TSI 115 Manuală', 'DUSA', 'benzina', 999, 85, 1235, 'Manuală 6', 'FWD', 'Euro 6e', 5.4, 123, 18400, '2024-2026', 84, 'Motor 1.0 TSI Evo2 nou, 0,0688 kW/kg — complet legal și vivace.'],
    ['15tsi-150-m6', '1.5 TSI 150 Manuală', 'DXDB', 'benzina', 1498, 110, 1275, 'Manuală 6', 'FWD', 'Euro 6e', 5.7, 130, 20500, '2024-2026', 82, 'Depășește pragul (0,0863 kW/kg, suspendare permis).'],
  ],
  'skoda-scala-facelift': [
    ['10tsi-115-m6', '1.0 TSI 115 Manuală', 'DUSA', 'benzina', 999, 85, 1225, 'Manuală 6', 'FWD', 'Euro 6e', 5.3, 121, 17600, '2024-2026', 85, 'Motor 1.0 TSI Evo2 115 CP — legal cu rezervă (0,0694 kW/kg).'],
    ['15tsi-150-m6', '1.5 TSI 150 Manuală', 'DXDB', 'benzina', 1498, 110, 1265, 'Manuală 6', 'FWD', 'Euro 6e', 5.6, 128, 19800, '2024-2026', 82, 'Depășește pragul (0,0870 kW/kg, suspendare permis).'],
  ],

  // ── OPEL ─────────────────────────────────────────────────────────────────────
  'opel-corsa-d': [
    ['10-60', '1.0 12V 60', 'Z10XEP', 'benzina', 998, 44, 1100, 'Manuală 5', 'FWD', 'Euro 4', 5.6, 134, 1900, '2006-2010', 76, '3 cilindri aspirat lent dar ultra-ieftin la RCA și taxe.'],
    ['12-80', '1.2 16V 80', 'Z12XEP', 'benzina', 1229, 59, 1140, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 139, 2200, '2006-2010', 78, 'Cel mai răspândit motor pe benzină pre-facelift; legal (0,052 kW/kg).'],
    ['14-90', '1.4 16V 90', 'Z14XEP', 'benzina', 1364, 66, 1155, 'Manuală 5', 'FWD', 'Euro 4', 6.1, 146, 2400, '2006-2010', 80, '4 cilindri aspirat fiabil, suportă bine GPL.'],
    ['13cdti-90', '1.3 CDTI 90', 'Z13DTH', 'diesel', 1248, 66, 1215, 'Manuală 6', 'FWD', 'Euro 4', 4.6, 124, 2500, '2006-2010', 72, 'Turbo cu geometrie variabilă + 6 trepte; legal la 0,054 kW/kg.'],
    ['17cdti-125', '1.7 CDTI 125', 'Z17DTR', 'diesel', 1686, 92, 1285, 'Manuală 6', 'FWD', 'Euro 4', 4.9, 130, 2900, '2006-2010', 74, 'Diesel Isuzu viguros — legal la limită (0,0716 kW/kg).'],
    ['16t-gsi-150', '1.6 Turbo GSi 150', 'Z16LEL', 'benzina', 1598, 110, 1245, 'Manuală 6', 'FWD', 'Euro 4', 7.9, 189, 4100, '2007-2010', 64, 'Hot-hatch sportiv — interzis începătorilor (0,0884 kW/kg).'],
    ['16t-opc-192', '1.6 Turbo OPC 192', 'Z16LER', 'benzina', 1598, 141, 1255, 'Manuală 6', 'FWD', 'Euro 4', 8.0, 190, 5800, '2007-2010', 62, 'Corsa OPC — interzis începătorilor.'],
  ],
  'opel-corsa-d-facelift': [
    ['10-65', '1.0 12V 65', 'A10XEP', 'benzina', 998, 48, 1110, 'Manuală 5', 'FWD', 'Euro 5', 5.0, 117, 2700, '2011-2014', 77, 'Euro 5 ultra-accesibil pentru oraș.'],
    ['12-gpl-83', '1.2 LPG 83 (GPL fabrică)', 'A12XER', 'gpl', 1229, 61, 1185, 'Manuală 5', 'FWD', 'Euro 5', 7.4, 119, 3200, '2011-2014', 78, 'GPL din fabrică, cost minim per km.'],
    ['14t-120', '1.4 Turbo 120', 'A14NEL', 'benzina', 1364, 88, 1210, 'Manuală 5', 'FWD', 'Euro 5', 5.5, 129, 3800, '2012-2014', 70, 'Legal la limită (0,0727 kW/kg); atenție la scurgeri lichid răcire.'],
    ['13cdti-95', '1.3 CDTI 95 ecoFLEX', 'A13DTR', 'diesel', 1248, 70, 1225, 'Manuală 5', 'FWD', 'Euro 5', 3.6, 95, 3300, '2011-2014', 73, 'Consum record sub 4 l/100km; legal (0,057 kW/kg).'],
    ['17cdti-130', '1.7 CDTI 130', 'A17DTS', 'diesel', 1686, 96, 1295, 'Manuală 6', 'FWD', 'Euro 5', 4.5, 119, 3700, '2011-2014', 75, 'Legal la limită (0,0741 kW/kg).'],
    ['16t-opc-192', '1.6 Turbo OPC 192', 'A16LER', 'benzina', 1598, 141, 1255, 'Manuală 6', 'FWD', 'Euro 5', 7.6, 178, 6900, '2011-2014', 64, 'Corsa OPC facelift — interzis începătorilor.'],
  ],
  'opel-mokka-a': [
    ['14t-140-4x4', '1.4 Turbo 140 4x4', 'A14NET', 'benzina', 1364, 103, 1450, 'Manuală 6', 'AWD', 'Euro 5', 6.4, 149, 6400, '2012-2015', 70, 'Masa 4x4 de 1450 kg îl face legal (0,0710 kW/kg)!'],
    ['17cdti-130', '1.7 CDTI 130', 'A17DTS', 'diesel', 1686, 96, 1445, 'Manuală 6', 'FWD', 'Euro 5', 4.7, 124, 5900, '2012-2015', 75, 'Diesel Isuzu fiabil, zgomotos dar durabil; legal (0,0664 kW/kg).'],
    ['16cdti-136-4x4', '1.6 CDTI 136 4x4', 'B16DTH', 'diesel', 1598, 100, 1495, 'Manuală 6', 'AWD', 'Euro 6', 4.6, 120, 6700, '2015-2015', 71, 'Whisper Diesel 4x4 Euro 6; atenție la zgomotul lanțului la pornire.'],
  ],
  'opel-mokka-a-facelift': [
    ['14t-140-at6', '1.4 Turbo 140 Automată', 'B14NET', 'benzina', 1364, 103, 1425, 'Automată 6', 'FWD', 'Euro 6', 6.5, 152, 8200, '2016-2019', 71, 'Automată clasică cu convertizor; legal la limită (0,0723 kW/kg).'],
    ['14t-152-4x4', '1.4 Turbo 152 4x4 AT6', 'B14XFT', 'benzina', 1399, 112, 1495, 'Automată 6', 'AWD', 'Euro 6', 6.6, 154, 9200, '2016-2019', 70, 'Injecție directă 4x4 — legal chiar la 0,0749 kW/kg!'],
    ['16cdti-110', '1.6 CDTI 110', 'B16DTU', 'diesel', 1598, 81, 1435, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 109, 7500, '2016-2019', 72, 'Diesel economic Euro 6, 0,0564 kW/kg.'],
  ],

  // ── FORD ─────────────────────────────────────────────────────────────────────
  'ford-mondeo-5': [
    ['10ecoboost-125', '1.0 EcoBoost 125', 'M1CA', 'benzina', 998, 92, 1485, 'Manuală 6', 'FWD', 'Euro 6', 5.2, 119, 6900, '2015-2018', 58, 'Motor mic cu curea în ulei pe o berlină grea; legal (0,062 kW/kg).'],
    ['15ecoboost-160', '1.5 EcoBoost 160', 'UNCA', 'benzina', 1498, 118, 1515, 'Manuală 6', 'FWD', 'Euro 6', 5.9, 137, 8100, '2015-2018', 65, 'Zonă amendă (0,0779 kW/kg); atenție la răcire bloc motor.'],
    ['20ecoboost-203', '2.0 EcoBoost 203 AT6', 'TNCD', 'benzina', 1999, 149, 1575, 'Automată 6', 'FWD', 'Euro 6', 7.4, 171, 8900, '2015-2018', 70, 'Rapid dar depășește pragul legal (0,0946 kW/kg).'],
    ['20hybrid-187', '2.0 Hybrid 187 eCVT', 'UACA', 'hibrid', 1999, 103, 1610, 'e-CVT', 'FWD', 'Euro 6', 4.4, 101, 9800, '2015-2018', 88, 'Sistem hibrid Atkinson foarte fiabil (103 kW termic în talon P.2 → 0,064 kW/kg, legal!).', 138],
    ['20tdci-210', '2.0 TDCi Bi-Turbo 210 PowerShift', 'T9CA', 'diesel', 1997, 154, 1650, 'PowerShift 6', 'FWD', 'Euro 6', 5.0, 129, 9600, '2015-2018', 68, 'Bi-turbo diesel — interzis începătorilor (0,0933 kW/kg).'],
  ],
  'ford-kuga-2': [
    ['16ecoboost-150', '1.6 EcoBoost 150', 'JQMA', 'benzina', 1596, 110, 1580, 'Manuală 6', 'FWD', 'Euro 5', 6.6, 154, 6800, '2013-2014', 65, 'Legal (0,0696 kW/kg); verificați rechemarea furtunelor de răcire.'],
    ['16ecoboost-182-4x4', '1.6 EcoBoost 182 4x4 AT6', 'JTMA', 'benzina', 1596, 134, 1685, 'Automată 6', 'AWD', 'Euro 5', 7.7, 179, 7400, '2013-2014', 65, 'Zonă amendă (0,0795 kW/kg).'],
    ['20tdci-140', '2.0 TDCi 140', 'UFMA', 'diesel', 1997, 103, 1605, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 139, 6900, '2013-2014', 82, 'Cel mai fiabil Kuga 2 (motor PSA DW10C); 0,0642 kW/kg legal!'],
    ['20tdci-163-4x4', '2.0 TDCi 163 4x4 PowerShift', 'TXMA', 'diesel', 1997, 120, 1705, 'PowerShift 6', 'AWD', 'Euro 5', 6.2, 162, 7500, '2013-2014', 76, 'Masa 4x4 face 163 CP 100% legal (0,0704 kW/kg)!'],
  ],
  'ford-puma-facelift': [
    ['10ecoboost-170-st', '1.0 EcoBoost 170 ST Powershift', 'B7JB', 'benzina', 999, 125, 1394, 'Automată 7', 'FWD', 'Euro 6e', 6.0, 135, 25500, '2024-2026', 76, 'Puma ST facelift — interzis începătorilor (0,0897 kW/kg).'],
    ['gen-e-168', 'Gen-E Electric 168 (43 kWh)', 'EV', 'electric', 0, 75, 1563, 'Automată 1 treaptă', 'FWD', 'Euro 6e', 13.1, 0, 26500, '2025-2026', 84, 'Produs la Craiova! Putere continuă P.2 ~75 kW / 168 CP vârf → legal (0,048 kW/kg).', 124],
  ],

  // ── BMW ──────────────────────────────────────────────────────────────────────
  'bmw-seria-2-f22': [
    ['220i-184', '220i 184 CP', 'N20/B48', 'benzina', 1998, 135, 1425, 'Automată 8', 'RWD', 'Euro 6', 6.1, 142, 12900, '2014-2021', 78, 'B48 după 2016 foarte fiabil; interzis începătorilor (0,0947 kW/kg).'],
    ['225d-224', '225d 224 CP', 'B47', 'diesel', 1995, 165, 1495, 'Automată 8', 'RWD', 'Euro 6', 4.6, 121, 14200, '2015-2019', 76, 'Bi-turbo diesel rapid — interzis începătorilor.'],
    ['230i-252', '230i 252 CP', 'B48', 'benzina', 1998, 185, 1455, 'Automată 8', 'RWD', 'Euro 6', 6.4, 147, 16800, '2016-2021', 79, 'Coupé rapid cu B48 — interzis începătorilor.'],
    ['m240i-340', 'M240i 340 CP', 'B58', 'benzina', 2998, 250, 1560, 'Automată 8', 'RWD', 'Euro 6', 7.8, 179, 24500, '2016-2021', 83, '6 cilindri B58 legendar — interzis începătorilor.'],
  ],
  'bmw-seria-3-g20-facelift': [
    ['320i-184', '320i 184 CP', 'B48', 'benzina', 1998, 135, 1575, 'Automată 8', 'RWD', 'Euro 6d', 6.5, 148, 31500, '2022-2026', 84, 'B48 foarte rafinat; interzis începătorilor (0,0857 kW/kg).'],
    ['320e-204', '320e Plug-in Hybrid 204', 'B48+EM', 'phev', 1998, 120, 1845, 'Automată 8', 'RWD', 'Euro 6d', 1.5, 34, 32900, '2022-2026', 80, 'PHEV (120 kW termic P.2 / 204 CP sistem) — la 1845 kg este complet legal (0,065 kW/kg)!', 150],
    ['330e-292', '330e Plug-in Hybrid 292', 'B48+EM', 'phev', 1998, 135, 1880, 'Automată 8', 'RWD', 'Euro 6d', 1.4, 32, 35500, '2022-2026', 80, 'PHEV (135 kW termic P.2 / 292 CP sistem) — masa de 1880 kg face raportul P.2 = 0,0718 kW/kg (legal!).', 215],
    ['330i-245', '330i 245 CP', 'B48', 'benzina', 1998, 180, 1595, 'Automată 8', 'RWD', 'Euro 6d', 6.8, 155, 36500, '2022-2026', 83, 'Interzis începătorilor (0,1129 kW/kg).'],
    ['m340i-374', 'M340i xDrive 374 CP', 'B58', 'benzina', 2998, 275, 1765, 'Automată 8', 'AWD', 'Euro 6d', 8.0, 182, 48500, '2022-2026', 85, '6 cilindri B58 — interzis începătorilor.'],
  ],
  'bmw-seria-4-f32': [
    ['420i-184', '420i 184 CP', 'N20/B48', 'benzina', 1998, 135, 1525, 'Automată 8', 'RWD', 'Euro 6', 6.1, 141, 14500, '2013-2020', 76, 'Alegeți B48 (după 2016); interzis începătorilor (0,0885 kW/kg).'],
    ['425d-224', '425d 224 CP', 'B47', 'diesel', 1995, 165, 1580, 'Automată 8', 'RWD', 'Euro 6', 4.7, 124, 15800, '2016-2019', 77, 'Bi-turbo diesel — interzis începătorilor.'],
    ['430d-258', '430d 258 CP', 'N57', 'diesel', 2993, 190, 1645, 'Automată 8', 'RWD', 'Euro 6', 5.1, 134, 16900, '2013-2020', 80, '6 cilindri diesel — interzis începătorilor.'],
    ['430i-252', '430i 252 CP', 'B48', 'benzina', 1998, 185, 1550, 'Automată 8', 'RWD', 'Euro 6', 6.3, 145, 17800, '2016-2020', 80, 'Rapid și rafinat — interzis începătorilor.'],
  ],
  'bmw-seria-5-e60-facelift': [
    ['520i-170', '520i 170 CP', 'N43B20', 'benzina', 1995, 125, 1545, 'Manuală 6', 'RWD', 'Euro 4', 6.7, 158, 4200, '2007-2010', 54, 'Motor N43 pretențios (injectoare piezo + bobine); zonă amendă (0,0809 kW/kg).'],
    ['523i-190', '523i 190 CP', 'N53B25', 'benzina', 2497, 140, 1590, 'Automată 6', 'RWD', 'Euro 4', 7.7, 184, 4800, '2007-2010', 64, '6 cilindri aspirat injecție directă — interzis începătorilor (0,0881 kW/kg).'],
    ['530d-235', '530d 235 CP', 'M57N2', 'diesel', 2993, 173, 1665, 'Automată 6', 'RWD', 'Euro 4', 6.8, 179, 5900, '2007-2010', 80, 'Legendarul M57 3.0d — interzis începătorilor (0,1039 kW/kg).'],
    ['535d-286', '535d 286 CP', 'M57N2', 'diesel', 2993, 210, 1735, 'Automată 6', 'RWD', 'Euro 4', 6.8, 182, 7200, '2007-2010', 76, 'Bi-turbo diesel emblematic — interzis începătorilor.'],
  ],
  'bmw-seria-5-f10-facelift': [
    ['520i-184', '520i 184 CP', 'N20B20', 'benzina', 1997, 135, 1685, 'Automată 8', 'RWD', 'Euro 6', 6.4, 149, 11800, '2013-2017', 66, 'Zonă amendă (0,0801 kW/kg); verificați lanțul pompei de ulei N20.'],
    ['525d-218', '525d 218 CP', 'N47S1', 'diesel', 1995, 160, 1730, 'Automată 8', 'RWD', 'Euro 6', 5.0, 132, 12400, '2013-2017', 66, '2.0 bi-turbo diesel — interzis începătorilor (0,0925 kW/kg).'],
    ['530d-258', '530d 258 CP', 'N57D30', 'diesel', 2993, 190, 1790, 'Automată 8', 'RWD', 'Euro 6', 5.5, 144, 14500, '2013-2017', 81, '6 cilindri diesel excelent — interzis începătorilor (0,1061 kW/kg).'],
    ['535d-313', '535d 313 CP', 'N57D30T1', 'diesel', 2993, 230, 1835, 'Automată 8', 'RWD', 'Euro 6', 5.6, 148, 15900, '2013-2017', 77, '6 cilindri bi-turbo — interzis începătorilor.'],
  ],

  // ── AUDI ─────────────────────────────────────────────────────────────────────
  'audi-a1-gb': [
    ['30tfsi-110-m6', '30 TFSI 110 Manuală', 'DLAA', 'benzina', 999, 81, 1185, 'Manuală 6', 'FWD', 'Euro 6d', 5.3, 121, 15200, '2018-2026', 84, 'Versiunea manuală 1.0 TFSI 110 CP — legală (0,0684 kW/kg).'],
    ['40tfsi-207', '40 TFSI 207 S tronic', 'DNND', 'benzina', 1984, 152, 1350, 'S tronic 6', 'FWD', 'Euro 6d', 6.7, 152, 22900, '2019-2026', 80, 'Hot-hatch 2.0 TFSI — interzis începătorilor (0,1126 kW/kg).'],
  ],
  'audi-a3-8y': [
    ['30tfsi-110-m6', '30 TFSI 110 Manuală', 'DLAA', 'benzina', 999, 81, 1295, 'Manuală 6', 'FWD', 'Euro 6d', 5.4, 123, 18200, '2020-2023', 84, 'Manuală 1.0 TFSI — legală cu rezervă mare (0,0625 kW/kg).'],
    ['35tdi-150', '35 TDI 150 S tronic', 'DTSB', 'diesel', 1968, 110, 1475, 'S tronic 7', 'FWD', 'Euro 6d', 4.6, 121, 21900, '2020-2023', 84, 'Diesel 2.0 TDI 150 CP — masa de 1475 kg îl ține LEGAL la 0,0746 kW/kg!'],
    ['40tfsi-e-204', '40 TFSI e 204 S tronic', 'DGEA', 'phev', 1395, 110, 1635, 'S tronic 6', 'FWD', 'Euro 6d', 1.4, 31, 22500, '2020-2023', 78, 'Plug-in Hybrid (110 kW termic P.2 / 204 CP sistem) — masa de 1635 kg îl face legal (0,0673 kW/kg)!', 150],
    ['s3-310', 'S3 310 quattro S tronic', 'DNFB', 'benzina', 1984, 228, 1575, 'S tronic 7', 'AWD', 'Euro 6d', 8.1, 184, 34500, '2020-2023', 80, 'Audi S3 — interzis începătorilor.'],
  ],
  'audi-a3-8y-facelift': [
    ['30tfsi-116', '30 TFSI 116 S tronic MHEV', 'DXDE', 'benzina', 1498, 85, 1385, 'S tronic 7', 'FWD', 'Euro 6e', 5.3, 121, 27500, '2024-2026', 85, 'Nou 1.5 TFSI 4 cilindri detunat la 116 CP — extrem de rafinat și legal (0,0614 kW/kg)!'],
    ['35tdi-150', '35 TDI 150 S tronic', 'DTSB', 'diesel', 1968, 110, 1485, 'S tronic 7', 'FWD', 'Euro 6e', 4.7, 123, 30500, '2024-2026', 84, 'Diesel 2.0 TDI 150 CP — legal la limită (0,0741 kW/kg).'],
    ['40tfsi-e-204', '40 TFSI e 204 S tronic (1.5)', 'DUCA', 'phev', 1498, 110, 1675, 'S tronic 6', 'FWD', 'Euro 6e', 0.4, 9, 34500, '2024-2026', 81, 'PHEV nou cu ~140 km autonomie electrică; 110 kW P.2 / 1675 kg = 0,0657 kW/kg legal!', 150],
    ['s3-333', 'S3 333 quattro S tronic', 'DNFF', 'benzina', 1984, 245, 1610, 'S tronic 7', 'AWD', 'Euro 6e', 8.3, 189, 46500, '2024-2026', 81, 'S3 facelift cu torque splitter — interzis începătorilor.'],
  ],
  'audi-a5-b8-facelift': [
    ['18tfsi-170', '1.8 TFSI 170 (EA888 Gen3)', 'CJEB', 'benzina', 1798, 125, 1525, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 136, 9800, '2011-2016', 76, 'Gen3 rezolvă consumul de ulei; depășește pragul (0,0820 kW/kg amendă).'],
    ['20tfsi-225', '2.0 TFSI 225 quattro', 'CNCD', 'benzina', 1984, 165, 1645, 'S tronic 7', 'AWD', 'Euro 6', 6.7, 156, 11800, '2013-2016', 78, 'Rapid și echilibrat — interzis începătorilor.'],
    ['20tdi-190', '2.0 TDI 190 Clean Diesel', 'CNHA', 'diesel', 1968, 140, 1610, 'S tronic 7', 'FWD', 'Euro 6', 4.7, 124, 11200, '2014-2016', 81, 'Euro 6 modern — interzis începătorilor (0,0870 kW/kg).'],
    ['30tdi-204', '3.0 TDI 204 V6', 'CLAB', 'diesel', 2967, 150, 1690, 'Multitronic', 'FWD', 'Euro 5', 5.1, 133, 10800, '2011-2015', 74, 'V6 diesel rafinat — interzis începătorilor (0,0888 kW/kg).'],
    ['30tdi-245-q', '3.0 TDI 245 quattro S tronic', 'CDUC', 'diesel', 2967, 180, 1770, 'S tronic 7', 'AWD', 'Euro 5', 5.8, 152, 12500, '2011-2016', 80, 'V6 quattro foarte popular — interzis începătorilor.'],
  ],
  'audi-a6-c6-facelift': [
    ['20tfsi-170', '2.0 TFSI 170', 'BPJ', 'benzina', 1984, 125, 1605, 'Manuală 6', 'FWD', 'Euro 4', 7.5, 174, 4600, '2008-2011', 64, 'Zonă amendă (0,0779 kW/kg); atenție la consum ulei.'],
    ['27tdi-190', '2.7 TDI 190 V6', 'CANA', 'diesel', 2698, 140, 1765, 'Tiptronic 6', 'FWD', 'Euro 5', 6.4, 169, 5400, '2008-2011', 76, 'V6 diesel — zonă amendă (0,0793 kW/kg).'],
    ['28fsi-220', '2.8 FSI 220 V6 quattro', 'CCEA', 'benzina', 2773, 162, 1775, 'Tiptronic 6', 'AWD', 'Euro 5', 8.9, 207, 5600, '2008-2011', 72, 'V6 aspirat — interzis începătorilor.'],
    ['30tfsi-290', '3.0 TFSI 290 quattro', 'CAJA', 'benzina', 2995, 213, 1800, 'Tiptronic 6', 'AWD', 'Euro 5', 9.4, 219, 7200, '2008-2011', 76, 'V6 compresor foarte rapid — interzis începătorilor.'],
  ],
  'audi-a6-c7-facelift': [
    ['18tfsi-190', '1.8 TFSI 190 S tronic', 'CYGA', 'benzina', 1798, 140, 1665, 'S tronic 7', 'FWD', 'Euro 6', 5.7, 133, 13400, '2014-2018', 78, 'Depășește pragul (0,0841 kW/kg, suspendare permis).'],
    ['20tfsi-252', '2.0 TFSI 252 quattro S tronic', 'CYPA', 'benzina', 1984, 185, 1765, 'S tronic 7', 'AWD', 'Euro 6', 6.5, 152, 15800, '2014-2018', 79, 'Rapid și discret — interzis începătorilor.'],
    ['30tdi-218', '3.0 TDI 218 quattro S tronic', 'CRTE', 'diesel', 2967, 160, 1835, 'S tronic 7', 'AWD', 'Euro 6', 5.1, 133, 15500, '2014-2018', 80, 'V6 diesel eficient — interzis începătorilor (0,0872 kW/kg).'],
    ['30tdi-272', '3.0 TDI 272 quattro S tronic', 'CRTD', 'diesel', 2967, 200, 1845, 'S tronic 7', 'AWD', 'Euro 6', 5.1, 133, 16800, '2014-2018', 80, 'Cel mai dorit A6 C7 facelift — interzis începătorilor.'],
    ['30bitdi-320', '3.0 BiTDI 320 quattro Tiptronic', 'CVUA', 'diesel', 2967, 235, 1910, 'Tiptronic 8', 'AWD', 'Euro 6', 6.0, 159, 19500, '2014-2018', 82, 'Bi-turbo V6 cu cutie ZF8 — interzis începătorilor.'],
  ],
  'audi-q2': [
    ['30tfsi-110-m6', '30 TFSI 110 Manuală', 'DLAA', 'benzina', 999, 81, 1325, 'Manuală 6', 'FWD', 'Euro 6d', 5.8, 132, 15800, '2018-2026', 84, 'Legal cu marjă generoasă (0,0611 kW/kg).'],
    ['35tdi-150', '35 TDI 150 S tronic', 'DFGA', 'diesel', 1968, 110, 1485, 'S tronic 7', 'FWD', 'Euro 6d', 5.2, 137, 18200, '2017-2024', 83, 'Masa de 1485 kg păstrează motorul de 150 CP LEGAL (0,0741 kW/kg)!'],
    ['40tfsi-190-q', '40 TFSI 190 quattro S tronic', 'DKZA', 'benzina', 1984, 140, 1535, 'S tronic 7', 'AWD', 'Euro 6d', 7.3, 166, 20500, '2018-2024', 80, 'Interzis începătorilor (0,0912 kW/kg).'],
  ],
  'audi-q3-8u-facelift': [
    ['20tdi-120', '2.0 TDI 120', 'DFTA', 'diesel', 1968, 88, 1560, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 121, 11600, '2015-2018', 84, 'Motor diesel entry legal cu rezervă (0,0564 kW/kg).'],
    ['20tdi-150-q', '2.0 TDI 150 quattro', 'DFGA', 'diesel', 1968, 110, 1645, 'Manuală 6', 'AWD', 'Euro 6', 5.1, 134, 13200, '2015-2018', 84, '4x4 fiabil și 100% legal (0,0669 kW/kg).'],
    ['20tfsi-180-q', '2.0 TFSI 180 quattro S tronic', 'CULB', 'benzina', 1984, 132, 1650, 'S tronic 7', 'AWD', 'Euro 6', 6.8, 157, 13900, '2015-2018', 76, 'Zonă amendă (0,0800 kW/kg).'],
    ['20tfsi-220-q', '2.0 TFSI 220 quattro S tronic', 'CULC', 'benzina', 1984, 162, 1655, 'S tronic 7', 'AWD', 'Euro 6', 7.0, 161, 15200, '2015-2018', 76, 'Interzis începătorilor (0,0979 kW/kg).'],
  ],
  'audi-q3-f3': [
    ['35tfsi-150-m6', '35 TFSI 150 Manuală', 'DADA', 'benzina', 1498, 110, 1535, 'Manuală 6', 'FWD', 'Euro 6d', 6.3, 143, 22400, '2018-2026', 82, 'Legal (0,0717 kW/kg).'],
    ['40tfsi-190-q', '40 TFSI 190 quattro S tronic', 'DKTC', 'benzina', 1984, 140, 1695, 'S tronic 7', 'AWD', 'Euro 6d', 7.9, 180, 26500, '2018-2026', 81, 'Depășește pragul (0,0826 kW/kg, suspendare permis).'],
    ['45tfsi-e-245', '45 TFSI e 245 S tronic', 'DGEA', 'phev', 1395, 110, 1815, 'S tronic 6', 'FWD', 'Euro 6d', 1.7, 38, 27900, '2021-2026', 79, 'Plug-in Hybrid (110 kW termic P.2 / 245 CP sistem) — la 1815 kg este complet legal (0,0606 kW/kg)!', 180],
    ['45tfsi-245-q', '45 TFSI 245 quattro S tronic', 'DNPA', 'benzina', 1984, 180, 1705, 'S tronic 7', 'AWD', 'Euro 6d', 8.4, 191, 29800, '2019-2026', 80, 'Rapid și rafinat — interzis începătorilor.'],
  ],
  'audi-q5-8r-facelift': [
    ['20tdi-177-q', '2.0 TDI 177 quattro S tronic', 'CGLC', 'diesel', 1968, 130, 1870, 'S tronic 7', 'AWD', 'Euro 5', 6.1, 159, 11800, '2012-2015', 80, 'Masa mare de 1870 kg face Q5 177 CP COMPLET LEGAL (0,0695 kW/kg)!'],
    ['20tfsi-225-q', '2.0 TFSI 225 quattro', 'CNCD', 'benzina', 1984, 165, 1830, 'Tiptronic 8', 'AWD', 'Euro 6', 7.9, 184, 12900, '2012-2017', 76, 'Interzis începătorilor (0,0902 kW/kg).'],
    ['30tdi-245-q', '3.0 TDI 245 quattro S tronic', 'CDUD', 'diesel', 2967, 180, 1935, 'S tronic 7', 'AWD', 'Euro 5', 6.4, 169, 13800, '2012-2017', 81, 'V6 diesel robust — interzis începătorilor (0,0930 kW/kg).'],
    ['sq5-313', 'SQ5 3.0 BiTDI 313 quattro', 'CGQB', 'diesel', 2967, 230, 1995, 'Tiptronic 8', 'AWD', 'Euro 5', 6.8, 179, 17900, '2013-2017', 82, 'SQ5 V6 BiTDI — interzis începătorilor.'],
  ],

  // ── MERCEDES-BENZ ────────────────────────────────────────────────────────────
  'mercedes-clasa-a-w177': [
    ['a160-109', 'A 160 109 CP', 'M282', 'benzina', 1332, 80, 1350, 'Manuală 6', 'FWD', 'Euro 6d', 5.8, 132, 16200, '2018-2022', 81, 'Versiunea entry pe benzină 1.3 turbo — legală cu rezervă (0,0593 kW/kg).'],
    ['a200d-150', 'A 200 d 150 CP 8G-DCT', 'OM654q', 'diesel', 1950, 110, 1490, '8G-DCT', 'FWD', 'Euro 6d', 4.6, 121, 19200, '2019-2022', 84, 'Diesel 2.0 Mercedes autentic (OM654) — legal la limită (0,0738 kW/kg)!'],
    ['a220d-190', 'A 220 d 190 CP 8G-DCT', 'OM654q', 'diesel', 1950, 140, 1515, '8G-DCT', 'FWD', 'Euro 6d', 4.8, 126, 20900, '2019-2022', 84, 'Interzis începătorilor (0,0924 kW/kg).'],
    ['a250e-218', 'A 250 e Plug-in Hybrid 218', 'M282+EM', 'phev', 1332, 118, 1680, '8G-DCT', 'FWD', 'Euro 6d', 1.4, 31, 20200, '2020-2022', 78, 'PHEV (118 kW termic P.2 / 218 CP sistem) — la 1680 kg este complet legal (0,0702 kW/kg)!', 160],
    ['a250-224', 'A 250 224 CP 4MATIC', 'M260', 'benzina', 1991, 165, 1520, '7G-DCT', 'AWD', 'Euro 6d', 7.0, 160, 22400, '2018-2022', 78, 'Interzis începătorilor.'],
    ['a35-amg-306', 'AMG A 35 306 CP 4MATIC', 'M260', 'benzina', 1991, 225, 1555, '7G-DCT', 'AWD', 'Euro 6d', 8.1, 185, 29800, '2018-2022', 77, 'Hot-hatch AMG — interzis începătorilor.'],
  ],
  'mercedes-clasa-c-w206': [
    ['c200-204', 'C 200 204 CP MHEV', 'M254', 'benzina', 1496, 150, 1650, '9G-Tronic', 'RWD', 'Euro 6d', 6.6, 150, 32500, '2021-2026', 80, 'Interzis începătorilor (0,0909 kW/kg).'],
    ['c300d-265', 'C 300 d 265 CP MHEV', 'OM654M', 'diesel', 1993, 195, 1775, '9G-Tronic', 'RWD', 'Euro 6d', 5.2, 136, 36900, '2021-2026', 83, 'Diesel 2.0 bi-turbo foarte rapid — interzis începătorilor.'],
    ['c300e-313', 'C 300 e Plug-in Hybrid 313', 'M254+EM', 'phev', 1999, 150, 2080, '9G-Tronic', 'RWD', 'Euro 6d', 0.6, 14, 37500, '2021-2026', 79, 'PHEV ~100 km electric (150 kW termic P.2 / 313 CP sistem) — la 2080 kg este LEGAL (0,0721 kW/kg)!', 230],
    ['c300-258', 'C 300 258 CP MHEV', 'M254', 'benzina', 1999, 190, 1675, '9G-Tronic', 'RWD', 'Euro 6d', 6.9, 157, 36200, '2021-2026', 80, 'Interzis începătorilor.'],
  ],
  'mercedes-clasa-e-w212-facelift': [
    ['e200-184', 'E 200 184 CP', 'M274', 'benzina', 1991, 135, 1655, '7G-Tronic', 'RWD', 'Euro 6', 6.2, 144, 12800, '2013-2016', 78, 'Zonă amendă (0,0816 kW/kg).'],
    ['e300-bluetec-hybrid', 'E 300 BlueTEC Hybrid 204', 'OM651+EM', 'hibrid', 2143, 150, 1845, '7G-Tronic', 'RWD', 'Euro 5', 4.3, 113, 11900, '2013-2016', 66, 'Diesel-hibrid complex; zonă amendă (0,0813 kW/kg).'],
    ['e350-bluetec-258', 'E 350 BlueTEC 258 CP V6', 'OM642', 'diesel', 2987, 190, 1845, '7G-Tronic', 'RWD', 'Euro 6', 5.5, 144, 14800, '2013-2016', 79, 'V6 diesel extrem de confortabil — interzis începătorilor.'],
    ['e400-333', 'E 400 333 CP V6 BiTurbo', 'M276', 'benzina', 2996, 245, 1795, '7G-Tronic', 'RWD', 'Euro 6', 7.6, 177, 18500, '2013-2016', 82, 'V6 BiTurbo rafinat — interzis începătorilor.'],
  ],
  'mercedes-gla-x156': [
    ['gla200-156', 'GLA 200 156 CP', 'M270', 'benzina', 1595, 115, 1435, '7G-DCT', 'FWD', 'Euro 6', 5.9, 137, 12800, '2014-2020', 80, 'Zonă amendă (0,0801 kW/kg).'],
    ['gla220d-177', 'GLA 220 d 177 CP 4MATIC', 'OM651', 'diesel', 2143, 130, 1595, '7G-DCT', 'AWD', 'Euro 6', 5.0, 130, 13800, '2014-2020', 82, 'Diesel Mercedes 2.1 robust; zonă amendă (0,0815 kW/kg).'],
    ['gla250-211', 'GLA 250 211 CP 4MATIC', 'M270', 'benzina', 1991, 155, 1505, '7G-DCT', 'AWD', 'Euro 6', 6.6, 154, 14800, '2014-2020', 79, 'Interzis începătorilor.'],
  ],
  'mercedes-gla-h247': [
    ['gla180d-116', 'GLA 180 d 116 CP 8G-DCT', 'OM654q', 'diesel', 1950, 85, 1605, '8G-DCT', 'FWD', 'Euro 6d', 5.1, 135, 23900, '2020-2024', 84, 'Diesel 2.0 Mercedes detunat — super legal (0,0530 kW/kg)!'],
    ['gla220d-190', 'GLA 220 d 190 CP 4MATIC', 'OM654q', 'diesel', 1950, 140, 1690, '8G-DCT', 'AWD', 'Euro 6d', 5.6, 147, 27900, '2020-2026', 84, 'Depășește pragul (0,0828 kW/kg, suspendare permis).'],
    ['gla250e-218', 'GLA 250 e Plug-in Hybrid 218', 'M282+EM', 'phev', 1332, 118, 1775, '8G-DCT', 'FWD', 'Euro 6d', 1.4, 32, 26500, '2020-2026', 79, 'PHEV (118 kW termic P.2 / 218 CP sistem) — masa de 1775 kg îl face legal (0,0665 kW/kg)!', 160],
  ],

  // ── RENAULT / PEUGEOT / CITROEN ──────────────────────────────────────────────
  'renault-megane-3-facelift': [
    ['12tce-115', '1.2 TCe 115', 'H5Ft', 'benzina', 1197, 85, 1280, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 119, 5200, '2014-2016', 54, 'Atenție la consumul de ulei H5Ft; legal (0,0664 kW/kg).'],
    ['12tce-130', '1.2 TCe 130', 'H5Ft', 'benzina', 1197, 97, 1285, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 129, 5400, '2014-2016', 52, 'Zonă amendă (0,0755 kW/kg); preferați 1.6 aspirat sau 1.5 dCi.'],
    ['15dci-95', '1.5 dCi 95', 'K9K', 'diesel', 1461, 70, 1295, 'Manuală 6', 'FWD', 'Euro 5', 4.1, 106, 5100, '2014-2016', 84, 'Diesel K9K ultra-economic și fiabil; 0,054 kW/kg.'],
    ['15dci-110-edc', '1.5 dCi 110 EDC', 'K9K', 'diesel', 1461, 81, 1320, 'EDC 6', 'FWD', 'Euro 6', 4.2, 110, 5900, '2014-2016', 79, 'Varianta automată cu dublu ambreiaj; 0,0614 kW/kg.'],
    ['20tce-rs-275', '2.0 TCe R.S. 275', 'F4Rt', 'benzina', 1998, 201, 1387, 'Manuală 6', 'FWD', 'Euro 6', 7.5, 174, 15500, '2014-2016', 81, 'Hot-hatch legendar — interzis începătorilor.'],
  ],
  'renault-captur-1': [
    ['12tce-120-edc', '1.2 TCe 120 EDC', 'H5Ft', 'benzina', 1197, 88, 1255, 'EDC 6', 'FWD', 'Euro 5', 5.5, 127, 6300, '2013-2016', 54, 'Automată comodă dar motorul 1.2 TCe necesită verificare consum ulei; legal (0,0701 kW/kg).'],
    ['15dci-90-m5', '1.5 dCi 90 Manuală', 'K9K', 'diesel', 1461, 66, 1245, 'Manuală 5', 'FWD', 'Euro 5', 3.7, 96, 6100, '2013-2016', 84, 'Cel mai economic și căutat Captur 1 în România; 0,053 kW/kg.'],
  ],
  'renault-captur-1-facelift': [
    ['12tce-120-m6', '1.2 TCe 120 Manuală', 'H5Ft', 'benzina', 1197, 87, 1250, 'Manuală 6', 'FWD', 'Euro 6', 5.5, 125, 7600, '2017-2018', 56, 'Motor 1.2 TCe — verificați istoricul consumului de ulei.'],
    ['13tce-130', '1.3 TCe 130', 'H5H', 'benzina', 1332, 96, 1270, 'Manuală 6', 'FWD', 'Euro 6d', 5.6, 128, 9200, '2018-2019', 82, 'Motor excelent 4 cilindri Mercedes-Renault; zonă amendă (0,0756 kW/kg).'],
    ['13tce-150-edc', '1.3 TCe 150 EDC', 'H5H', 'benzina', 1332, 110, 1300, 'EDC 6', 'FWD', 'Euro 6d', 5.7, 130, 9900, '2018-2019', 81, 'Depășește pragul (0,0846 kW/kg, suspendare permis).'],
    ['15dci-90-m5', '1.5 dCi 90 Manuală', 'K9K', 'diesel', 1461, 66, 1255, 'Manuală 5', 'FWD', 'Euro 6', 3.9, 102, 7900, '2017-2019', 84, 'Super-fiabil și economic, 0,0526 kW/kg.'],
  ],
  'renault-captur-2-facelift': [
    ['10tce-90', '1.0 TCe 90', 'H4Dt', 'benzina', 999, 67, 1265, 'Manuală 6', 'FWD', 'Euro 6e', 5.8, 132, 17900, '2024-2026', 84, 'Versiune entry pe benzină, 0,0530 kW/kg.'],
    ['13tce-160-edc', '1.3 TCe 160 MHEV EDC', 'H5H', 'benzina', 1332, 116, 1355, 'EDC 7', 'FWD', 'Euro 6e', 5.9, 134, 22900, '2024-2026', 83, 'Rapid dar depășește pragul legal (0,0856 kW/kg).'],
  ],
  'renault-kadjar': [
    ['12tce-130', '1.2 TCe 130', 'H5Ft', 'benzina', 1197, 96, 1381, 'Manuală 6', 'FWD', 'Euro 6', 5.7, 129, 8400, '2015-2018', 54, 'Legal (0,0695 kW/kg), dar atenție la consumul de ulei H5Ft.'],
    ['13tce-160-edc', '1.3 TCe 160 EDC', 'H5H', 'benzina', 1332, 117, 1435, 'EDC 7', 'FWD', 'Euro 6d', 6.1, 139, 12200, '2018-2022', 82, 'Zonă amendă (0,0815 kW/kg); motor excelent după 2018.'],
    ['17dci-150-4x4', '1.7 Blue dCi 150 4x4', 'R9N', 'diesel', 1749, 110, 1615, 'Manuală 6', 'AWD', 'Euro 6d', 5.5, 145, 13400, '2019-2022', 82, 'Diesel 1.7 4x4 modern — legal datorită masei (0,0681 kW/kg)!'],
  ],
  'renault-zoe': [
    ['r90-ze40', 'R90 ZE40 (41 kWh)', '5AQ', 'electric', 0, 43, 1480, 'Automată 1 treaptă', 'FWD', 'Euro 6', 14.5, 0, 7200, '2016-2019', 83, '43 kW continuu P.2 / 92 CP vârf — complet legal și foarte accesibil.', 68],
    ['q90-ze40', 'Q90 ZE40 (41 kWh, încărcare AC 43 kW)', '5AQ', 'electric', 0, 43, 1480, 'Automată 1 treaptă', 'FWD', 'Euro 6', 14.8, 0, 7400, '2016-2019', 81, 'Motor Continental cu încărcare rapidă AC 43 kW.', 65],
  ],
  'peugeot-308-3': [
    ['12pt-110', '1.2 PureTech 110', 'EB2ADTD', 'benzina', 1199, 81, 1329, 'Manuală 6', 'FWD', 'Euro 6d', 5.5, 125, 15900, '2021-2023', 66, 'Entry 110 CP — legal (0,0609 kW/kg), curea în ulei.'],
    ['16phev-180', '1.6 Plug-in Hybrid 180 EAT8', 'EP6+EM', 'phev', 1598, 110, 1678, 'EAT8', 'FWD', 'Euro 6d', 1.2, 27, 21900, '2021-2026', 76, 'PHEV (110 kW termic P.2 / 180 CP sistem) — la 1678 kg este complet legal (0,0656 kW/kg)!', 133],
    ['16phev-225', '1.6 Plug-in Hybrid 225 EAT8', 'EP6+EM', 'phev', 1598, 133, 1708, 'EAT8', 'FWD', 'Euro 6d', 1.2, 28, 23900, '2021-2026', 76, 'PHEV 225 CP (133 kW termic P.2) — zonă amendă (0,0779 kW/kg).', 165],
    ['e308-156', 'e-308 Electric 156 (54 kWh)', 'M3', 'electric', 0, 62, 1684, 'Automată 1 treaptă', 'FWD', 'Euro 6e', 14.9, 0, 26500, '2023-2026', 84, '62 kW continuu P.2 / 156 CP vârf — 100% legal (0,0368 kW/kg).', 115],
  ],
  'peugeot-508-1-facelift': [
    ['16thp-165', '1.6 THP 165 EAT6', 'EP6FDT', 'benzina', 1598, 121, 1485, 'EAT6', 'FWD', 'Euro 6', 5.8, 134, 7900, '2014-2018', 68, 'Zonă amendă (0,0815 kW/kg); varianta Euro 6 mai reușită decât 156 CP.'],
    ['20bhdi-180', '2.0 BlueHDi 180 EAT6', 'DW10FC', 'diesel', 1997, 133, 1595, 'EAT6', 'FWD', 'Euro 6', 4.4, 116, 8900, '2014-2018', 81, 'Motor 2.0 HDi excelent; depășește pragul (0,0834 kW/kg, suspendare permis).'],
    ['20rxh-200', '2.0 HDi HYbrid4 RXH 200', 'DW10+EM', 'hibrid', 1997, 120, 1770, 'ETG6', 'AWD', 'Euro 6', 4.0, 104, 8600, '2014-2018', 68, 'Diesel-hibrid 4x4 (120 kW termic P.2 / 1770 kg = 0,0678 kW/kg legal).', 147],
  ],
  'citroen-c3-3': [
    ['12pt-68', '1.2 PureTech 68', 'EB2FB', 'benzina', 1199, 50, 1050, 'Manuală 5', 'FWD', 'Euro 6', 4.7, 108, 6200, '2016-2019', 64, 'Entry simplu aspirat, legal (0,0476 kW/kg); curea distribuție în ulei.'],
    ['16bhdi-75', '1.6 BlueHDi 75', 'DV6FE', 'diesel', 1560, 55, 1145, 'Manuală 5', 'FWD', 'Euro 6', 3.6, 93, 6600, '2016-2018', 80, 'Foarte economic și fiabil; verificați rezervorul AdBlue.'],
  ],
  'citroen-c3-3-facelift': [
    ['12pt-110-m6', '1.2 PureTech 110 Manuală', 'EB2ADTD', 'benzina', 1199, 81, 1165, 'Manuală 6', 'FWD', 'Euro 6d', 5.4, 122, 9200, '2020-2024', 66, 'Legal (0,0695 kW/kg); schimbați uleiul la 10.000 km pentru curea.'],
  ],
  'citroen-c5-aircross': [
    ['16pt-180', '1.6 PureTech 180 EAT8', 'EP6FADTXD', 'benzina', 1598, 133, 1505, 'EAT8', 'FWD', 'Euro 6d', 6.8, 155, 15400, '2018-2021', 74, 'Motor 4 cilindri pe lanț — interzis începătorilor (0,0884 kW/kg).'],
    ['20bhdi-180', '2.0 BlueHDi 180 EAT8', 'DW10FC', 'diesel', 1997, 130, 1615, 'EAT8', 'FWD', 'Euro 6d', 5.6, 147, 15900, '2018-2020', 82, 'Diesel 2.0 excelent la drum lung — zonă amendă (0,0805 kW/kg).'],
    ['16phev-225', '1.6 Plug-in Hybrid 225 EAT8', 'EP6+EM', 'phev', 1598, 133, 1845, 'EAT8', 'FWD', 'Euro 6d', 1.4, 32, 17900, '2020-2021', 76, 'PHEV (133 kW termic P.2 / 225 CP sistem) — la 1845 kg este 100% LEGAL (0,0721 kW/kg)!', 165],
  ],

  // ── SEAT / CUPRA / VOLVO / ALFA ROMEO ────────────────────────────────────────
  'seat-leon-4': [
    ['10tsi-90', '1.0 TSI 90', 'DLAB', 'benzina', 999, 66, 1275, 'Manuală 5', 'FWD', 'Euro 6d', 5.4, 122, 13800, '2020-2023', 84, 'Motor entry economic, legal fără emoții (0,0518 kW/kg).'],
    ['15tsi-130', '1.5 TSI 130', 'DPBA', 'benzina', 1498, 96, 1325, 'Manuală 6', 'FWD', 'Euro 6d', 5.5, 125, 15500, '2020-2024', 83, 'Excelent echilibru 4 cilindri — legal (0,0725 kW/kg)!'],
    ['20tdi-150', '2.0 TDI 150 DSG', 'DTSB', 'diesel', 1968, 110, 1460, 'DSG 7', 'FWD', 'Euro 6d', 4.5, 118, 17800, '2020-2026', 84, 'Zonă amendă foarte aproape de prag (0,0753 kW/kg — pe varianta Sportstourer/Break este legal!).'],
    ['14ehybrid-204', '1.4 e-Hybrid 204 DSG', 'DGEA', 'phev', 1395, 110, 1614, 'DSG 6', 'FWD', 'Euro 6d', 1.3, 30, 17900, '2020-2024', 77, 'PHEV (110 kW termic P.2 / 204 CP sistem) — masa de 1614 kg îl face LEGAL (0,0682 kW/kg)!', 150],
  ],
  'seat-ateca-facelift': [
    ['20tdi-115', '2.0 TDI 115', 'DTRD', 'diesel', 1968, 85, 1485, 'Manuală 6', 'FWD', 'Euro 6d', 4.8, 126, 17600, '2020-2026', 84, 'Diesel 2.0 TDI economic, 0,0572 kW/kg legal.'],
    ['20tsi-190-4d', '2.0 TSI 190 4Drive DSG', 'DNNA', 'benzina', 1984, 140, 1580, 'DSG 7', 'AWD', 'Euro 6d', 7.8, 178, 22400, '2020-2026', 80, 'Interzis începătorilor (0,0886 kW/kg).'],
  ],
  'cupra-formentor': [
    ['20tsi-190-4d', '2.0 TSI 190 4Drive DSG', 'DNNA', 'benzina', 1984, 140, 1595, 'DSG 7', 'AWD', 'Euro 6d', 7.7, 175, 25500, '2021-2026', 80, 'Interzis începătorilor (0,0878 kW/kg).'],
    ['14ehybrid-204', '1.4 e-Hybrid 204 DSG', 'DGEA', 'phev', 1395, 110, 1680, 'DSG 6', 'FWD', 'Euro 6d', 1.4, 32, 24900, '2021-2024', 78, 'PHEV (110 kW termic P.2 / 204 CP sistem) — masa de 1680 kg îl face 100% LEGAL (0,0655 kW/kg)!', 150],
    ['14ehybrid-245-vz', '1.4 VZ e-Hybrid 245 DSG', 'DGEA', 'phev', 1395, 110, 1704, 'DSG 6', 'FWD', 'Euro 6d', 1.5, 34, 26900, '2021-2024', 78, 'Formentor VZ PHEV (110 kW termic P.2 / 245 CP sistem) — legal la 0,0646 kW/kg!', 180],
    ['20tsi-vz-245', '2.0 TSI VZ 245 DSG', 'DNPA', 'benzina', 1984, 180, 1555, 'DSG 7', 'FWD', 'Euro 6d', 7.7, 175, 27500, '2021-2024', 80, 'Hot crossover FWD — interzis începătorilor.'],
  ],
  'volvo-s60-2-facelift': [
    ['t3-152', 'T3 152 CP', 'B4154T4', 'benzina', 1498, 112, 1545, 'Geartronic 6', 'FWD', 'Euro 6', 5.8, 134, 9800, '2015-2018', 78, 'Benzină turbo 4 cilindri legală (0,0725 kW/kg).'],
    ['t4-190', 'T4 190 CP', 'B4204T19', 'benzina', 1969, 140, 1585, 'Geartronic 6', 'FWD', 'Euro 6', 6.1, 142, 10800, '2015-2018', 77, 'Interzis începătorilor (0,0883 kW/kg).'],
    ['d5-225', 'D5 225 CP (5 cilindri)', 'D5244T21', 'diesel', 2400, 165, 1665, 'Geartronic 8', 'FWD', 'Euro 6', 4.8, 125, 11900, '2015-2018', 84, 'Legendarul 5 cilindri Volvo — interzis începătorilor.'],
    ['t6-306', 'T6 306 CP', 'B4204T9', 'benzina', 1969, 225, 1680, 'Geartronic 8', 'FWD', 'Euro 6', 6.7, 157, 13900, '2013-2018', 73, 'Turbo + compresor — interzis începătorilor.'],
  ],
  'alfa-romeo-giulietta-facelift': [
    ['14tjet-gpl-120', '1.4 T-Jet 120 GPL', '940B7000', 'gpl', 1368, 88, 1395, 'Manuală 6', 'FWD', 'Euro 6', 8.2, 134, 8900, '2016-2020', 81, 'T-Jet extrem de rezistent cu GPL din fabrică; legal (0,0631 kW/kg).'],
    ['20jtdm-150', '2.0 JTDM 150', '940B5000', 'diesel', 1956, 110, 1445, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 116, 9400, '2016-2020', 81, 'Zonă amendă foarte aproape de prag (0,0761 kW/kg).'],
    ['20jtdm-175-tct', '2.0 JTDM 175 TCT', '940B4000', 'diesel', 1956, 129, 1465, 'TCT 6', 'FWD', 'Euro 6', 4.6, 120, 10200, '2016-2020', 80, 'Interzis începătorilor (0,0881 kW/kg).'],
    ['1750tbi-veloce-240', '1750 TBi Veloce 240 TCT', '960A1000', 'benzina', 1742, 177, 1445, 'TCT 6', 'FWD', 'Euro 6', 6.8, 157, 15200, '2016-2020', 76, 'Giulietta Veloce sport — interzis începătorilor.'],
  ],

  // ── TOYOTA / HYUNDAI / KIA / SUZUKI / MAZDA / HONDA / NISSAN / MITSUBISHI ────
  'toyota-rav4-5': [
    ['20vvti-175-2wd', '2.0 VVT-i 175 2WD', 'M20A-FKS', 'benzina', 1987, 129, 1575, 'Manuală 6', 'FWD', 'Euro 6d', 6.5, 148, 22900, '2019-2024', 92, 'Aspirat Toyota ultra-fiabil; zonă amendă (0,0819 kW/kg).'],
    ['25phev-306', '2.5 Plug-in Hybrid 306 AWD-i', 'A25A-FXS', 'phev', 2487, 136, 1985, 'e-CVT', 'AWD', 'Euro 6d', 1.0, 22, 34500, '2020-2026', 92, 'PHEV 306 CP sistem (136 kW termic P.2 / 1985 kg = 0,0685 kW/kg — LEGAL în talon!).', 225],
  ],
  'toyota-c-hr-2': [
    ['20phev-223', '2.0 Plug-in Hybrid 223 e-CVT', 'M20A-FXS', 'phev', 1987, 112, 1720, 'e-CVT', 'FWD', 'Euro 6e', 0.9, 19, 34500, '2024-2026', 90, 'PHEV (112 kW termic P.2 / 223 CP sistem) — masa de 1720 kg îl face 100% LEGAL (0,0651 kW/kg)!', 164],
  ],
  'hyundai-tucson-3': [
    ['17crdi-141-dct', '1.7 CRDi 141 7DCT', 'D4FD', 'diesel', 1685, 104, 1585, '7DCT', 'FWD', 'Euro 6', 4.9, 129, 10800, '2015-2017', 78, 'Diesel cu automată DCT — legal cu marjă (0,0656 kW/kg).'],
    ['20crdi-136-4x4', '2.0 CRDi 136 4x4', 'D4HA', 'diesel', 1995, 100, 1695, 'Manuală 6', 'AWD', 'Euro 6', 5.5, 144, 11200, '2015-2017', 84, 'Motor 2.0 CRDi foarte rezistent + 4x4; 0,0590 kW/kg legal!'],
    ['20crdi-185-4x4', '2.0 CRDi 185 4x4 AT6', 'D4HA', 'diesel', 1995, 136, 1775, 'Automată 6', 'AWD', 'Euro 6', 6.5, 170, 12600, '2015-2017', 84, 'Zonă amendă (0,0766 kW/kg).'],
  ],
  'hyundai-tucson-3-facelift': [
    ['16crdi-115', '1.6 CRDi 115', 'D4FE', 'diesel', 1598, 85, 1585, 'Manuală 6', 'FWD', 'Euro 6d', 4.8, 126, 13200, '2018-2020', 81, 'Diesel 1.6 modern cu AdBlue — legal (0,0536 kW/kg).'],
    ['20crdi-185-mhev', '2.0 CRDi 185 MHEV 4x4 AT8', 'D4HA', 'diesel', 1995, 136, 1810, 'Automată 8', 'AWD', 'Euro 6d', 6.0, 158, 15800, '2018-2020', 84, 'Cutie automată 8 trepte; zonă amendă (0,0751 kW/kg — la 1 kg de legal!).'],
  ],
  'hyundai-tucson-4': [
    ['16tgdi-180-4x4', '1.6 T-GDi 180 MHEV 4x4 7DCT', 'G4FP', 'benzina', 1598, 132, 1665, '7DCT', 'AWD', 'Euro 6d', 7.1, 162, 22400, '2021-2023', 80, 'Zonă amendă (0,0793 kW/kg).'],
    ['16phev-265-4x4', '1.6 T-GDi Plug-in Hybrid 265 4x4', 'G4FT', 'phev', 1598, 132, 1893, 'Automată 6', 'AWD', 'Euro 6d', 1.4, 31, 26500, '2021-2023', 82, 'PHEV (132 kW termic P.2 / 265 CP sistem) — masa de 1893 kg îl face 100% LEGAL (0,0697 kW/kg)!', 195],
  ],
  'hyundai-tucson-4-facelift': [
    ['16tgdi-160', '1.6 T-GDi 160 MHEV', 'G4FP', 'benzina', 1598, 118, 1605, 'Manuală 6', 'FWD', 'Euro 6e', 6.8, 154, 26900, '2024-2026', 82, 'Actualizare Euro 6e (160 CP) — legal (0,0735 kW/kg)!'],
    ['16phev-252-4x4', '1.6 T-GDi Plug-in Hybrid 252 4x4', 'G4FT', 'phev', 1598, 118, 1905, 'Automată 6', 'AWD', 'Euro 6e', 1.3, 29, 34900, '2024-2026', 83, 'PHEV facelift (118 kW termic P.2 / 252 CP sistem) — legal la 0,0619 kW/kg!', 185],
  ],
  'hyundai-i30-2-facelift': [
    ['16gdi-135', '1.6 GDi 135', 'G4FD', 'benzina', 1591, 99, 1315, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 134, 6600, '2015-2017', 82, 'Aspirat viguros cu injecție directă; zonă amendă foarte aproape de prag (0,0753 kW/kg).'],
    ['16tgdi-turbo-186', '1.6 T-GDi Turbo 186', 'G4FJ', 'benzina', 1591, 137, 1375, 'Manuală 6', 'FWD', 'Euro 6', 7.3, 169, 8400, '2015-2017', 77, 'Hot-hatch rar — interzis începătorilor.'],
    ['14crdi-90', '1.4 CRDi 90', 'D4FC', 'diesel', 1396, 66, 1335, 'Manuală 6', 'FWD', 'Euro 6', 4.2, 109, 5900, '2015-2017', 84, 'Diesel simplu și foarte economic; 0,0494 kW/kg.'],
  ],
  'hyundai-kona-1': [
    ['16tgdi-177-4x4', '1.6 T-GDi 177 4x4 7DCT', 'G4FJ', 'benzina', 1591, 130, 1480, '7DCT', 'AWD', 'Euro 6d', 6.7, 153, 13400, '2017-2020', 78, 'Crossover rapid 4x4 — interzis începătorilor (0,0878 kW/kg).'],
    ['16crdi-115', '1.6 CRDi 115', 'D4FE', 'diesel', 1598, 85, 1420, 'Manuală 6', 'FWD', 'Euro 6d', 4.3, 113, 11800, '2018-2020', 82, 'Diesel rar dar foarte economic; legal (0,0599 kW/kg).'],
    ['16crdi-136-dct', '1.6 CRDi 136 7DCT', 'D4FE', 'diesel', 1598, 100, 1465, '7DCT', 'FWD', 'Euro 6d', 4.6, 120, 12600, '2018-2020', 81, 'Diesel automat legal (0,0683 kW/kg).'],
  ],
  'hyundai-kona-1-facelift': [
    ['16tgdi-198-4x4', '1.6 T-GDi 198 4x4 7DCT', 'G4FP', 'benzina', 1598, 146, 1505, '7DCT', 'AWD', 'Euro 6d', 7.1, 161, 16900, '2021-2023', 80, 'Interzis începătorilor (0,0970 kW/kg).'],
    ['20tgdi-n-280', '2.0 T-GDi N 280 8DCT', 'G4KH', 'benzina', 1998, 206, 1585, '8DCT', 'FWD', 'Euro 6d', 8.5, 194, 24500, '2021-2023', 80, 'Kona N — interzis începătorilor.'],
  ],
  'hyundai-kona-2': [
    ['16tgdi-198-4x4', '1.6 T-GDi 198 4x4 7DCT', 'G4FP', 'benzina', 1598, 146, 1575, '7DCT', 'AWD', 'Euro 6d', 7.1, 162, 26500, '2023-2026', 82, 'Interzis începătorilor (0,0927 kW/kg).'],
    ['ev-48kwh-156', 'Kona Electric 48 kWh (156 CP)', 'EV', 'electric', 0, 62, 1690, 'Automată 1 treaptă', 'FWD', 'Euro 6e', 14.6, 0, 29500, '2023-2026', 86, '62 kW continuu P.2 / 156 CP vârf — 100% legal (0,0367 kW/kg).', 115],
  ],
  'kia-sportage-4': [
    ['17crdi-141-dct', '1.7 CRDi 141 7DCT', 'D4FD', 'diesel', 1685, 104, 1585, '7DCT', 'FWD', 'Euro 6', 4.9, 129, 11200, '2016-2017', 79, 'Legal (0,0656 kW/kg), cutie automată DCT.'],
    ['20crdi-136-4x4', '2.0 CRDi 136 4x4', 'D4HA', 'diesel', 1995, 100, 1690, 'Manuală 6', 'AWD', 'Euro 6', 5.4, 142, 11600, '2016-2017', 85, 'Foarte fiabil, 4x4 și legal (0,0592 kW/kg).'],
    ['20crdi-185-4x4', '2.0 CRDi 185 4x4 AT6', 'D4HA', 'diesel', 1995, 136, 1775, 'Automată 6', 'AWD', 'Euro 6', 6.3, 166, 12900, '2016-2017', 84, 'Zonă amendă (0,0766 kW/kg).'],
  ],
  'kia-sportage-4-facelift': [
    ['16crdi-115', '1.6 CRDi 115', 'D4FE', 'diesel', 1598, 85, 1585, 'Manuală 6', 'FWD', 'Euro 6d', 4.8, 126, 13200, '2018-2021', 82, 'Diesel entry economic Euro 6d, 0,0536 kW/kg.'],
    ['20crdi-185-mhev', '2.0 CRDi 185 MHEV 4x4 AT8', 'D4HA', 'diesel', 1995, 136, 1810, 'Automată 8', 'AWD', 'Euro 6d', 5.9, 155, 16200, '2018-2021', 84, 'Zonă amendă (0,0751 kW/kg).'],
  ],
  'kia-sportage-5': [
    ['16tgdi-180-4x4', '1.6 T-GDi 180 MHEV 4x4 7DCT', 'G4FP', 'benzina', 1598, 132, 1665, '7DCT', 'AWD', 'Euro 6d', 7.1, 162, 23800, '2022-2024', 81, 'Zonă amendă (0,0793 kW/kg).'],
    ['16tgdi-160', '1.6 T-GDi 160 MHEV', 'G4FP', 'benzina', 1598, 118, 1605, 'Manuală 6', 'FWD', 'Euro 6e', 6.7, 152, 26500, '2024-2026', 83, 'Versiunea Euro 6e (160 CP) — legală (0,0735 kW/kg)!'],
    ['16phev-265-4x4', '1.6 T-GDi Plug-in Hybrid 265 4x4', 'G4FT', 'phev', 1598, 132, 1905, 'Automată 6', 'AWD', 'Euro 6d', 1.3, 29, 28900, '2022-2026', 83, 'PHEV (132 kW termic P.2 / 265 CP sistem) — masa de 1905 kg îl face 100% LEGAL (0,0693 kW/kg)!', 195],
  ],
  'kia-stonic': [
    ['10tgdi-120', '1.0 T-GDi 120 MHEV', 'G3LF', 'benzina', 998, 88, 1230, 'Manuală 6', 'FWD', 'Euro 6d', 5.5, 125, 12800, '2017-2024', 82, 'Legal la limită (0,0715 kW/kg).'],
    ['16crdi-115', '1.6 CRDi 115', 'D4FE', 'diesel', 1598, 85, 1295, 'Manuală 6', 'FWD', 'Euro 6d', 4.3, 113, 10900, '2017-2020', 83, 'Diesel rar dar extrem de economic; 0,0656 kW/kg.'],
  ],
  'suzuki-sx4': [
    ['15-99', '1.5 VVT 99 / 112', 'M15A', 'benzina', 1490, 73, 1190, 'Manuală 5', 'FWD', 'Euro 4', 6.5, 155, 3100, '2006-2013', 89, 'Aspirat japonez indestructibil, legal cu marjă mare (0,0613 kW/kg).'],
    ['19ddis-120', '1.9 DDiS 120 4x4', 'D19AA', 'diesel', 1910, 88, 1365, 'Manuală 6', 'AWD', 'Euro 4', 6.3, 166, 3600, '2006-2009', 79, 'Motor Fiat 1.9 MultiJet robust; legal (0,0645 kW/kg).'],
    ['20ddis-135', '2.0 DDiS 135 4x4', 'D20AA', 'diesel', 1956, 99, 1385, 'Manuală 6', 'AWD', 'Euro 5', 5.5, 143, 4400, '2009-2014', 80, 'Diesel Fiat Euro 5 puternic — legal la limită (0,0715 kW/kg).'],
  ],
  'suzuki-vitara-facelift': [
    ['10boosterjet-112', '1.0 BoosterJet 112', 'K10C', 'benzina', 998, 82, 1165, 'Manuală 5', 'FWD', 'Euro 6d', 5.7, 129, 12900, '2018-2020', 86, 'Turbo 3 cilindri pe lanț, foarte fiabil; legal (0,0704 kW/kg).'],
    ['14boosterjet-129-2wd', '1.4 BoosterJet 129 MHEV 2WD', 'K14D', 'benzina', 1373, 95, 1240, 'Manuală 6', 'FWD', 'Euro 6d', 5.4, 121, 16500, '2020-2026', 88, 'Versiunea 2WD (1240 kg) intră ușor în zona de amendă (0,0766 kW/kg) — alegeți 4x4 AllGrip pentru legalitate!'],
  ],
  'mazda-2-dj': [
    ['15g-115', '1.5 Skyactiv-G 115', 'P5-VPS', 'benzina', 1496, 85, 1080, 'Manuală 6', 'FWD', 'Euro 6', 4.9, 115, 8600, '2015-2022', 90, 'Aspirat sportiv pe caroserie ușoară — zonă amendă (0,0787 kW/kg).'],
    ['15d-105', '1.5 Skyactiv-D 105', 'S5-DPTS', 'diesel', 1499, 77, 1155, 'Manuală 6', 'FWD', 'Euro 6', 3.4, 89, 7200, '2015-2018', 68, 'Diesel sensibil la depuneri carbon; legal (0,0667 kW/kg).'],
  ],
  'mazda-cx-5-2': [
    ['20g-165-2wd', '2.0 Skyactiv-G 165 2WD', 'PE-VPS', 'benzina', 1998, 121, 1515, 'Manuală 6', 'FWD', 'Euro 6d', 6.8, 155, 15500, '2017-2021', 90, 'Aspirat foarte fiabil; zonă amendă (0,0799 kW/kg — varianta AWD AT6 de 1625 kg este legală!).'],
    ['22d-184-awd', '2.2 Skyactiv-D 184 AWD AT6', 'SH-VPTS', 'diesel', 2191, 135, 1735, 'Automată 6', 'AWD', 'Euro 6d', 6.0, 158, 15900, '2018-2021', 64, 'Zonă amendă (0,0778 kW/kg); preferați benzina Skyactiv-G.'],
  ],
  'mazda-cx-5-2-facelift': [
    ['20g-165-2wd', '2.0 Skyactiv-G 165 MHEV 2WD', 'PE-VPS', 'benzina', 1998, 121, 1560, 'Manuală 6', 'FWD', 'Euro 6d', 6.5, 147, 23900, '2022-2026', 91, 'Zonă amendă (0,0776 kW/kg — versiunea AWD AT6 de 1645 kg este legală!).'],
    ['22d-184-awd', '2.2 Skyactiv-D 184 AWD AT6', 'SH-VPTS', 'diesel', 2191, 135, 1745, 'Automată 6', 'AWD', 'Euro 6d', 6.2, 163, 24900, '2022-2025', 66, 'Zonă amendă (0,0774 kW/kg).'],
  ],
  'honda-civic-9': [
    ['22idtec-150', '2.2 i-DTEC 150', 'N22B4', 'diesel', 2199, 110, 1465, 'Manuală 6', 'FWD', 'Euro 5', 4.4, 115, 6800, '2012-2014', 86, 'Diesel japonez extrem de robust; zonă amendă foarte aproape de prag (0,0751 kW/kg).'],
    ['20t-typer-310', '2.0 VTEC Turbo Type R 310', 'K20C1', 'benzina', 1996, 228, 1382, 'Manuală 6', 'FWD', 'Euro 6', 7.3, 170, 21500, '2015-2016', 85, 'Civic Type R FK2 — interzis începătorilor.'],
  ],
  'honda-civic-10': [
    ['10t-126-cvt', '1.0 VTEC Turbo 126 CVT', 'P10A2', 'benzina', 988, 93, 1365, 'CVT', 'FWD', 'Euro 6d', 5.8, 132, 12900, '2017-2022', 66, 'Legal (0,0681 kW/kg); atenție la cureaua în ulei.'],
    ['20t-typer-320', '2.0 VTEC Turbo Type R 320', 'K20C1', 'benzina', 1996, 235, 1380, 'Manuală 6', 'FWD', 'Euro 6d', 7.7, 176, 29500, '2017-2021', 86, 'Civic Type R FK8 — interzis începătorilor.'],
  ],
  'honda-hr-v-2': [
    ['15t-sport-182', '1.5 VTEC Turbo Sport 182', 'L15B7', 'benzina', 1498, 134, 1385, 'Manuală 6', 'FWD', 'Euro 6d', 6.7, 151, 14200, '2019-2021', 85, 'HR-V Sport rar și rapid — interzis începătorilor (0,0968 kW/kg).'],
  ],
  'nissan-qashqai-j10': [
    ['20-141', '2.0 Benzina 141 4x4', 'MR20DE', 'benzina', 1997, 104, 1485, 'Manuală 6', 'AWD', 'Euro 5', 8.1, 189, 5200, '2007-2013', 84, 'Aspirat pe lanț foarte fiabil — legal (0,0700 kW/kg)!'],
    ['20dci-150', '2.0 dCi 150 4x4', 'M9R', 'diesel', 1995, 110, 1565, 'Manuală 6', 'AWD', 'Euro 5', 6.6, 174, 5400, '2007-2013', 82, 'Diesel pe lanț M9R robust — legal (0,0703 kW/kg)!'],
  ],
  'nissan-micra-k14': [
    ['10-71', '1.0 Aspirat 71', 'B4D', 'benzina', 998, 52, 1035, 'Manuală 5', 'FWD', 'Euro 6', 4.6, 103, 6600, '2017-2020', 84, 'Aspirat simplu de oraș, legal cu marjă uriașă (0,0502 kW/kg).'],
    ['10igt-117', '1.0 DIG-T 117', 'HR10DDT', 'benzina', 999, 86, 1135, 'Manuală 6', 'FWD', 'Euro 6d', 5.0, 114, 9200, '2019-2020', 80, 'Zonă amendă foarte aproape de prag (0,0758 kW/kg).'],
  ],
  'mitsubishi-asx': [
    ['18did-116', '1.8 DI-D 116', '4N13', 'diesel', 1798, 85, 1460, 'Manuală 6', 'FWD', 'Euro 5', 5.1, 134, 6200, '2010-2015', 79, 'Diesel japonez pe lanț; 0,0582 kW/kg legal.'],
    ['18did-150-4x4', '1.8 DI-D 150 4x4', '4N13', 'diesel', 1798, 110, 1525, 'Manuală 6', 'AWD', 'Euro 5', 5.7, 150, 6800, '2010-2015', 78, 'Masa 4x4 face 150 CP complet legal (0,0721 kW/kg)!'],
    ['22did-150-4x4', '2.2 DI-D 150 4x4 AT6', '4N14', 'diesel', 2268, 110, 1595, 'Automată 6', 'AWD', 'Euro 6', 5.8, 152, 8600, '2013-2018', 81, 'Automată clasică + 4x4 — complet legal (0,0690 kW/kg)!'],
  ],
  'mitsubishi-lancer-9': [
    ['20did-140', '2.0 DI-D 140', 'BWC', 'diesel', 1968, 103, 1475, 'Manuală 6', 'FWD', 'Euro 4', 6.3, 165, 3800, '2008-2010', 74, 'Motor VW 2.0 TDI PD; legal (0,0698 kW/kg).'],
    ['18did-150', '1.8 DI-D 150', '4N13', 'diesel', 1798, 110, 1445, 'Manuală 6', 'FWD', 'Euro 5', 5.6, 148, 4900, '2010-2015', 80, 'Diesel japonez MIVEC — zonă amendă (0,0761 kW/kg).'],
    ['20t-ralliart-240', '2.0 Turbo Ralliart 240 AWD', '4B11T', 'benzina', 1998, 177, 1595, 'TC-SST 6', 'AWD', 'Euro 5', 10.0, 238, 11500, '2009-2014', 70, 'Versiune sport turbo — interzis începătorilor.'],
  ],
  'subaru-forester-4': [
    ['20d-147', '2.0D Boxer Diesel 147 AWD', 'EE20', 'diesel', 1998, 108, 1620, 'Manuală 6', 'AWD', 'Euro 5', 5.9, 156, 7800, '2013-2018', 54, 'Legal (0,0667 kW/kg), dar Boxer Diesel are risc cunoscut de arbore cotit — preferați 2.0i benzină!'],
    ['20xt-240', '2.0 XT Turbo 240 AWD CVT', 'FA20F', 'benzina', 1998, 177, 1685, 'Lineartronic', 'AWD', 'Euro 6', 8.5, 197, 13900, '2013-2018', 78, 'SUV rapid — interzis începătorilor.'],
  ],
  'mg-4': [
    ['xpower-435', 'XPOWER 435 CP AWD (64 kWh)', 'Dual-EV', 'electric', 0, 160, 1800, 'Automată 1 treaptă', 'AWD', 'Euro 6e', 18.7, 0, 27500, '2023-2026', 82, 'Dual-motor sport (160 kW continuu P.2 / 435 CP vârf) — interzis începătorilor (0,0889 kW/kg).', 320],
  ],
};
