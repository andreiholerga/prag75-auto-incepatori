/**
 * Prag75 — Complete Real-World European/Romanian Engine Lineups (Part 1)
 * Covers: Dacia, Volkswagen, Škoda, Opel, Ford, BMW, Audi, Mercedes-Benz, SEAT, Cupra.
 *
 * Tuple format (keyed by exact split model slug):
 * [idSuffix, name, code, fuel, cc, kw, weightKg, transmission, drivetrain, euro, cons, co2, price2026Eur, years, rel, notes, peakKw?]
 * All prices are realistic December 2026 Romanian market averages (€).
 */
export const COMPLETE_TRIMS_PART_1 = {
  // ========================= DACIA =========================
  'dacia-logan-1': [
    ['16-16v-105', '1.6 16V 105', 'K4M', 'benzina', 1598, 77, 1090, 'Manuală 5', 'FWD', 'Euro 4', 7.1, 170, 1750, '2006–2007', 86, 'Motor 16V mai dinamic și rezistent, ideal pentru extraurban.'],
    ['15-dci-65', '1.5 dCi 65', 'K9K', 'diesel', 1461, 48, 1065, 'Manuală 5', 'FWD', 'Euro 3', 4.7, 125, 1450, '2005–2007', 74, 'Prima versiune diesel pe Logan; consum mic, atenție la injectoarele Delphi.'],
  ],
  'dacia-logan-1-facelift': [
    ['16-16v-105', '1.6 16V 105', 'K4M', 'benzina', 1598, 77, 1105, 'Manuală 5', 'FWD', 'Euro 4', 7.1, 169, 2500, '2008–2012', 85, 'Cea mai agilă benzină aspirată pe Logan I Facelift.'],
    ['16-mpi-85-gpl', '1.6 MPI 85 GPL', 'K7M', 'gpl', 1598, 62, 1110, 'Manuală 5', 'FWD', 'Euro 5', 7.8, 145, 2600, '2010–2012', 87, 'GPL din fabrică Euro 5, întreținere extrem de ieftină.'],
    ['15-dci-75-e5', '1.5 dCi 75 Euro 5', 'K9K', 'diesel', 1461, 55, 1115, 'Manuală 5', 'FWD', 'Euro 5', 4.3, 112, 2650, '2010–2012', 82, 'Diesel Euro 5 cu injecție îmbunătățită și DPF.'],
    ['15-dci-90-e5', '1.5 dCi 90 Euro 5', 'K9K', 'diesel', 1461, 66, 1125, 'Manuală 5', 'FWD', 'Euro 5', 4.3, 112, 2850, '2010–2012', 83, 'Versiunea de top diesel pe Logan I Facelift; foarte economică.'],
  ],
  'dacia-logan-2': [
    ['12-16v-75-gpl', '1.2 16V 75 GPL', 'D4F', 'gpl', 1149, 55, 1080, 'Manuală 5', 'FWD', 'Euro 5', 7.2, 127, 4000, '2013–2015', 86, 'Benzină aspirată + GPL din fabrică; simplu, fără turbină.'],
    ['09-tce-90', '0.9 TCe 90', 'H4Bt', 'benzina', 898, 66, 1085, 'Manuală 5', 'FWD', 'Euro 5', 5.4, 120, 4100, '2012–2015', 83, 'Turbo pe lanț, taxe minime și reprize bune în oraș.'],
    ['15-dci-75', '1.5 dCi 75', 'K9K', 'diesel', 1461, 55, 1130, 'Manuală 5', 'FWD', 'Euro 5', 4.0, 103, 4100, '2012–2015', 84, 'Cel mai mic consum din gamă, excelent la navetă.'],
  ],
  'dacia-logan-2-facelift': [
    ['09-tce-90', '0.9 TCe 90', 'H4Bt', 'benzina', 898, 66, 1090, 'Manuală 5', 'FWD', 'Euro 6', 5.3, 118, 5700, '2016–2020', 84, 'Motor turbo fiabil Euro 6, costuri mici de întreținere.'],
    ['09-tce-90-easyr', '0.9 TCe 90 Easy-R', 'H4Bt', 'benzina', 898, 66, 1105, 'Automată 5 (Easy-R)', 'FWD', 'Euro 6', 5.4, 120, 6100, '2016–2020', 76, 'Cutie robotizată pentru oraș; mai lentă decât o automată clasică.'],
    ['15-dci-75', '1.5 dCi 75 / Blue dCi 75', 'K9K', 'diesel', 1461, 55, 1140, 'Manuală 5', 'FWD', 'Euro 6', 3.9, 101, 5900, '2016–2020', 84, 'Diesel foarte economic pentru kilometri mulți.'],
    ['15-bluedci-95', '1.5 Blue dCi 95', 'K9K', 'diesel', 1461, 70, 1155, 'Manuală 5', 'FWD', 'Euro 6', 4.1, 106, 6700, '2018–2020', 84, 'Ultima evoluție diesel pe Logan II, cu AdBlue și cuplu generos.'],
  ],
  'dacia-sandero-1': [
    ['16-mpi-87', '1.6 MPI 87', 'K7M', 'benzina', 1598, 64, 1060, 'Manuală 5', 'FWD', 'Euro 4', 7.0, 165, 2200, '2008–2010', 86, 'Motor simplu 8V pe benzină, ideal și pentru conversie GPL.'],
    ['16-16v-105', '1.6 16V 105', 'K4M', 'benzina', 1598, 77, 1095, 'Manuală 5', 'FWD', 'Euro 4', 7.2, 168, 2400, '2009–2012', 85, 'Cel mai sprinten motor pe Sandero I.'],
    ['15-dci-85', '1.5 dCi 85 / 90', 'K9K', 'diesel', 1461, 65, 1110, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 115, 2600, '2009–2012', 83, 'Consum mic și cuplu bun în afara orașului.'],
  ],
  'dacia-sandero-2': [
    ['12-16v-75-gpl', '1.2 16V 75 GPL', 'D4F', 'gpl', 1149, 55, 1065, 'Manuală 5', 'FWD', 'Euro 5', 7.1, 127, 4200, '2013–2015', 86, 'Costuri minime per km, motor aspirat simplu.'],
    ['15-dci-75', '1.5 dCi 75', 'K9K', 'diesel', 1461, 55, 1120, 'Manuală 5', 'FWD', 'Euro 5', 3.9, 102, 4300, '2012–2015', 84, 'Economic și ușor de condus pentru începători.'],
  ],
  'dacia-sandero-2-facelift': [
    ['10-sce-73', '1.0 SCe 73', 'B4D', 'benzina', 999, 54, 1045, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 119, 5400, '2016–2020', 86, 'Aspirat 3 cilindri simplu și ieftin pentru oraș.'],
    ['09-tce-90-easyr', '0.9 TCe 90 Easy-R', 'H4Bt', 'benzina', 898, 66, 1105, 'Automată 5 (Easy-R)', 'FWD', 'Euro 6', 5.4, 120, 6200, '2016–2020', 76, 'Varianta automatizată Easy-R pentru traficul urban.'],
    ['15-bluedci-95', '1.5 Blue dCi 95', 'K9K', 'diesel', 1461, 70, 1150, 'Manuală 5', 'FWD', 'Euro 6', 4.1, 106, 6800, '2018–2020', 84, 'Diesel Euro 6d-Temp cu autonomie excelentă.'],
  ],
  'dacia-sandero-3': [
    ['10-tce-90-cvt', '1.0 TCe 90 CVT', 'H4D', 'benzina', 999, 67, 1158, 'Automată CVT', 'FWD', 'Euro 6', 6.1, 134, 10400, '2021–2022', 83, 'Cutie automată CVT lină, foarte comodă în oraș pentru începători.'],
  ],
  'dacia-sandero-3-facelift': [
    ['10-tce-90-cvt', '1.0 TCe 90 CVT', 'H4D', 'benzina', 999, 67, 1165, 'Automată CVT', 'FWD', 'Euro 6', 6.1, 134, 13900, '2022–2026', 84, 'Varianta automată CVT pe Sandero III Facelift / Stepway.'],
    ['12-ecog-120', '1.2 ECO-G 120 GPL', 'HR12', 'gpl', 1199, 88, 1210, 'Manuală 6', 'FWD', 'Euro 6', 6.4, 122, 15200, '2025–2026', 84, 'Noua motorizare ECO-G 120 GPL din 2025–2026 (0,0727 kW/kg, legală!).'],
  ],
  'dacia-duster-1': [
    ['16-16v-105-4x4', '1.6 16V 105 4x4', 'K4M', 'benzina', 1598, 77, 1250, 'Manuală 6', 'AWD', 'Euro 5', 8.0, 185, 5100, '2010–2012', 85, 'Tracțiune integrală simplă și robustă cu treapta 1 scurtă.'],
    ['16-16v-105-gpl', '1.6 16V 105 GPL', 'K4M', 'gpl', 1598, 77, 1205, 'Manuală 5', 'FWD', 'Euro 5', 8.6, 155, 4900, '2011–2012', 86, 'Versiune benzină + GPL cu costuri mici pe km.'],
    ['15-dci-85', '1.5 dCi 85 / 90 4x2', 'K9K', 'diesel', 1461, 66, 1205, 'Manuală 5', 'FWD', 'Euro 5', 5.0, 130, 4800, '2010–2012', 83, 'Diesel economic 4x2, ușor de întreținut.'],
    ['15-dci-110-4x2', '1.5 dCi 110 4x2', 'K9K', 'diesel', 1461, 80, 1230, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 139, 5200, '2010–2012', 83, 'Cutie în 6 trepte, ideal la drum lung.'],
    ['15-dci-110-4x4', '1.5 dCi 110 4x4', 'K9K', 'diesel', 1461, 80, 1315, 'Manuală 6', 'AWD', 'Euro 5', 5.6, 145, 5600, '2010–2012', 84, 'Cea mai căutată combinație pe Duster I: diesel 110 CP + 4x4.'],
  ],
  'dacia-duster-1-facelift': [
    ['12-tce-125', '1.2 TCe 125', 'H5Ft', 'benzina', 1197, 92, 1277, 'Manuală 6', 'FWD', 'Euro 6', 6.4, 145, 6200, '2013–2017', 58, 'Atenție: motorul 1.2 TCe H5Ft are risc cunoscut de consum de ulei și lanț.'],
    ['15-dci-90', '1.5 dCi 90 4x2', 'K9K', 'diesel', 1461, 66, 1225, 'Manuală 5', 'FWD', 'Euro 6', 4.7, 123, 6100, '2013–2017', 84, 'Foarte economic și fiabil pentru navetă.'],
    ['15-dci-110-edc', '1.5 dCi 110 EDC', 'K9K', 'diesel', 1461, 80, 1295, 'Automată EDC 6', 'FWD', 'Euro 6', 4.8, 125, 7400, '2016–2017', 81, 'Primul Duster cu cutie automată EDC cu dublu ambreiaj.'],
  ],
  'dacia-duster': [
    ['10-tce-100', '1.0 TCe 100', 'H4D', 'benzina', 999, 74, 1228, 'Manuală 5', 'FWD', 'Euro 6', 5.8, 130, 10200, '2019–2020', 84, 'Benzină turbo simplă și economică 4x2.'],
    ['13-tce-130', '1.3 TCe 130', 'H5H', 'benzina', 1332, 96, 1280, 'Manuală 6', 'FWD', 'Euro 6', 6.3, 142, 11400, '2019–2020', 85, 'Motor modern 4 cilindri Mercedes-Renault, exact pe pragul legal (0,0750).'],
    ['13-tce-150', '1.3 TCe 150', 'H5H', 'benzina', 1332, 110, 1310, 'Manuală 6', 'FWD', 'Euro 6', 6.5, 147, 12200, '2019–2020', 85, 'Peste limita legală pentru începători (0,0840 kW/kg).'],
    ['15-bluedci-95', '1.5 Blue dCi 95', 'K9K', 'diesel', 1461, 70, 1285, 'Manuală 6', 'FWD', 'Euro 6', 4.7, 122, 10400, '2018–2020', 84, 'Diesel entry-level cu consum excelent.'],
    ['15-bluedci-115-4x4', '1.5 Blue dCi 115 4x4', 'K9K', 'diesel', 1461, 85, 1405, 'Manuală 6', 'AWD', 'Euro 6', 5.3, 138, 12500, '2018–2020', 85, 'Cel mai apreciat Duster II 4x4 din România; raport sigur 0,0605 kW/kg.'],
  ],
  'dacia-duster-facelift': [
    ['10-tce-90', '1.0 TCe 90', 'H4D', 'benzina', 999, 67, 1245, 'Manuală 6', 'FWD', 'Euro 6', 5.9, 133, 12600, '2021–2023', 84, 'Cutie în 6 trepte pe Facelift, fiabil și accesibil.'],
    ['13-tce-130', '1.3 TCe 130', 'H5H', 'benzina', 1332, 96, 1295, 'Manuală 6', 'FWD', 'Euro 6', 6.2, 141, 14500, '2021–2023', 86, '4 cilindri rafinat și legal pentru începători (0,0741 kW/kg).'],
    ['15-bluedci-115-4x4', '1.5 Blue dCi 115 4x4', 'K9K', 'diesel', 1461, 85, 1420, 'Manuală 6', 'AWD', 'Euro 6', 5.3, 139, 15800, '2021–2023', 86, 'Ultimul Duster diesel 4x4 produs vreodată; ține prețul excelent.'],
  ],
  'dacia-duster-3': [
    ['12-tce-130-4x4', '1.2 TCe 130 4x4 MHEV', 'HR12', 'benzina', 1199, 96, 1390, 'Manuală 6', 'AWD', 'Euro 6', 6.1, 137, 22400, '2024–2026', 84, 'Varianta 4x4 a noului Duster III, complet legală (0,0691 kW/kg).'],
    ['12-ecog-120', '1.2 ECO-G 120 GPL', 'HR12', 'gpl', 1199, 88, 1310, 'Manuală 6', 'FWD', 'Euro 6', 6.8, 124, 19100, '2026', 85, 'Noua versiune ECO-G 120 din gama 2026, autonomie peste 1.300 km.'],
  ],

  // ========================= VOLKSWAGEN =========================
  'volkswagen-golf-4': [
    ['16-sr-100', '1.6 SR 100', 'AKL/AEH', 'benzina', 1595, 74, 1175, 'Manuală 5', 'FWD', 'Euro 4', 7.5, 180, 1750, '1998–2003', 82, '8 supape, fiabil și simplu de reparat oriunde.'],
    ['19-sdi-68', '1.9 SDI 68', 'AGP/AQM', 'diesel', 1896, 50, 1215, 'Manuală 5', 'FWD', 'Euro 3', 5.1, 138, 1550, '1998–2004', 88, 'Diesel aspirat fără turbină — lent, dar aproape indestructibil.'],
    ['19-tdi-90-alh', '1.9 TDI 90 (ALH)', 'ALH', 'diesel', 1896, 66, 1240, 'Manuală 5', 'FWD', 'Euro 3', 5.0, 135, 1950, '1998–2003', 91, 'Legendarul 1.9 TDI ALH cu pompă rotativă — simbolul fiabilității VW.'],
    ['19-tdi-110', '1.9 TDI 110 (ASV)', 'AHF/ASV', 'diesel', 1896, 81, 1255, 'Manuală 5', 'FWD', 'Euro 3', 5.1, 137, 2150, '1998–2003', 88, 'Puternic și economic, 100% legal pentru începători (0,0645 kW/kg).'],
    ['18t-gti-150', '1.8 T GTI 150', 'AGU/AUM', 'benzina', 1781, 110, 1265, 'Manuală 5', 'FWD', 'Euro 4', 8.2, 194, 4200, '1998–2003', 79, 'Peste limita legală (0,0870 kW/kg) — suspendare permis pentru începători.'],
  ],
  'volkswagen-golf-5': [
    ['16-fsi-115', '1.6 FSI 115', 'BLF', 'benzina', 1598, 85, 1260, 'Manuală 6', 'FWD', 'Euro 4', 6.8, 162, 2550, '2004–2007', 74, 'Injecție directă; mai sensibil la combustibil și lanț decât 1.6 MPI.'],
    ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 1275, 'Manuală 6', 'FWD', 'Euro 4', 6.4, 149, 2800, '2007–2009', 64, 'Legală (0,0706 kW/kg), dar verifică lanțul de distribuție EA111.'],
    ['19-tdi-90', '1.9 TDI 90', 'BRU/BXF', 'diesel', 1896, 66, 1315, 'Manuală 5', 'FWD', 'Euro 4', 5.0, 132, 2450, '2004–2009', 86, 'Versiune relaxată a lui 1.9 TDI, foarte durabilă.'],
    ['20-tdi-170-gt', '2.0 TDI 170 GT', 'BMN', 'diesel', 1968, 125, 1390, 'Manuală 6', 'FWD', 'Euro 4', 6.1, 161, 3600, '2006–2008', 66, 'Peste limită (0,0899 kW/kg); injectoare Siemens sensibile.'],
    ['20-tfsi-gti-200', '2.0 TFSI GTI 200', 'AXX/BWA', 'benzina', 1984, 147, 1365, 'Manuală 6', 'FWD', 'Euro 4', 8.4, 199, 6400, '2005–2009', 72, 'Hot-hatch clasic, mult peste limita legală (0,1077 kW/kg).'],
  ],
  'volkswagen-golf-6': [
    ['12-tsi-85', '1.2 TSI 85', 'CBZA', 'benzina', 1197, 63, 1215, 'Manuală 5', 'FWD', 'Euro 5', 5.6, 129, 3900, '2010–2013', 66, 'Mic și agil, dar necesită verificarea lanțului de distribuție.'],
    ['12-tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 1228, 'Manuală 6', 'FWD', 'Euro 5', 5.7, 134, 4150, '2009–2013', 65, 'Legală (0,0627 kW/kg); verifică istoricul lanțului EA111.'],
    ['14-tsi-160', '1.4 TSI 160', 'CAVD', 'benzina', 1390, 118, 1310, 'Manuală 6', 'FWD', 'Euro 5', 6.5, 150, 4800, '2009–2012', 46, 'Twincharger problematic (pistoane/lanț) și peste limită (0,0901).'],
    ['16-tdi-90', '1.6 TDI 90', 'CAYB', 'diesel', 1598, 66, 1315, 'Manuală 5', 'FWD', 'Euro 5', 4.5, 118, 4100, '2009–2013', 79, 'Consum foarte mic, legală și ușor de asigurat.'],
    ['20-tdi-110', '2.0 TDI 110 CR', 'CBDC', 'diesel', 1968, 81, 1355, 'Manuală 5', 'FWD', 'Euro 5', 4.8, 126, 4450, '2009–2010', 84, '2.0 Common-Rail detunat — fiabilitate de top și 100% legal (0,0598).'],
    ['20-tdi-140', '2.0 TDI 140 CR', 'CBAB/CFFB', 'diesel', 1968, 103, 1375, 'Manuală 6', 'FWD', 'Euro 5', 5.0, 132, 5100, '2009–2013', 84, 'Chiar sub pragul legal (0,0749 kW/kg) pe caroseria de 1.375 kg!'],
    ['20-tdi-170-gtd', '2.0 TDI 170 GTD', 'CBBB/CFGB', 'diesel', 1968, 125, 1410, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 144, 6500, '2009–2013', 81, 'Peste limita legală (0,0887 kW/kg) — interzisă începătorilor.'],
  ],
  'volkswagen-golf-7': [
    ['12-tsi-85', '1.2 TSI 85', 'CJZB', 'benzina', 1197, 63, 1205, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 116, 6800, '2013–2016', 84, 'Pe curea (EA211), mult mai fiabil decât vechiul Golf 6 TSI.'],
    ['14-tsi-122', '1.4 TSI 122', 'CMBA/CXSA', 'benzina', 1395, 90, 1255, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 123, 7600, '2013–2015', 84, 'Distribuție pe curea, rapid și încă legal (0,0717 kW/kg).'],
    ['14-tsi-140', '1.4 TSI 140 / 150 ACT', 'CHPA/CZEA', 'benzina', 1395, 110, 1295, 'Manuală 6', 'FWD', 'Euro 6', 5.2, 119, 8600, '2013–2016', 83, 'Peste limita legală pe hatchback (0,0849 kW/kg).'],
    ['16-tdi-90', '1.6 TDI 90', 'CLHB', 'diesel', 1598, 66, 1295, 'Manuală 5', 'FWD', 'Euro 5', 4.1, 106, 6900, '2013–2016', 83, 'Consum minim, perfect pentru navetă lungă.'],
    ['16-tdi-110', '1.6 TDI 110 Euro 6', 'CRKB/CXXB', 'diesel', 1598, 81, 1305, 'Manuală 5', 'FWD', 'Euro 6', 4.0, 104, 7700, '2014–2016', 84, 'Cel mai vândut Golf 7 în România — Euro 6 fără AdBlue.'],
    ['20-tdi-184-gtd', '2.0 TDI 184 GTD DSG', 'CUNA', 'diesel', 1968, 135, 1415, 'Automată DSG 6', 'FWD', 'Euro 6', 5.0, 129, 10800, '2013–2016', 81, 'Diesel sportiv, peste limită (0,0954 kW/kg).'],
    ['e-golf-115', 'e-Golf 115 (24 kWh · P.2 50 kW)', 'EAGA', 'electric', 0, 50, 1585, 'Automată 1', 'FWD', 'Electric', 13.5, 0, 9200, '2014–2016', 86, 'Electric urban cu 50 kW continuu în talon (100% legal).', 85],
    ['20-tsi-r-300', '2.0 TSI R 300 4Motion', 'CJXC', 'benzina', 1984, 221, 1476, 'Automată DSG 6', 'AWD', 'Euro 6', 8.5, 165, 18500, '2014–2016', 78, 'Mult peste limita legală (0,1497 kW/kg).'],
  ],
  'volkswagen-golf-7-facelift': [
    ['10-tsi-110-115', '1.0 TSI 110 / 115', 'CHZC/DKRF', 'benzina', 999, 85, 1240, 'Manuală 6', 'FWD', 'Euro 6', 5.0, 113, 9800, '2017–2020', 85, 'Motor 1.0 turbo foarte reușit, legal (0,0685 kW/kg).'],
    ['16-tdi-115-dsg', '1.6 TDI 115 DSG', 'DDYA/DGTE', 'diesel', 1598, 85, 1335, 'Automată DSG 7', 'FWD', 'Euro 6', 4.3, 112, 11200, '2017–2020', 83, 'Una dintre cele mai căutate versiuni automate legale (0,0637).'],
    ['20-tdi-184-gtd', '2.0 TDI 184 GTD DSG', 'DGCA', 'diesel', 1968, 135, 1425, 'Automată DSG 7', 'FWD', 'Euro 6', 5.1, 134, 14200, '2017–2020', 82, 'Peste limita legală (0,0947 kW/kg).'],
    ['e-golf-136', 'e-Golf 136 (35,8 kWh · P.2 50 kW)', 'EBSA', 'electric', 0, 50, 1615, 'Automată 1', 'FWD', 'Electric', 13.8, 0, 12500, '2017–2020', 88, 'Autonomie ~230 km reali, 50 kW continuu în P.2 (100% legal).', 100],
    ['14-gte-204', '1.4 GTE Plug-in Hybrid 204', 'CUKB', 'phev', 1395, 110, 1615, 'Automată DSG 6', 'FWD', 'Euro 6', 2.4, 42, 13900, '2017–2020', 79, 'Hibrid plug-in cu putere termică 110 kW (0,0681 kW/kg). Verifică P.2!', 150],
    ['20-tsi-r-310', '2.0 TSI R 310 4Motion', 'DJHA', 'benzina', 1984, 228, 1505, 'Automată DSG 7', 'AWD', 'Euro 6', 8.6, 164, 24500, '2017–2020', 79, 'Mult peste limita legală (0,1515 kW/kg).'],
  ],
  'volkswagen-golf-8': [
    ['10-tsi-90', '1.0 TSI 90', 'DLAB', 'benzina', 999, 66, 1255, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 116, 14800, '2020–2023', 84, 'Cea mai accesibilă variantă de Golf 8, legală (0,0526 kW/kg).'],
    ['15-tsi-130', '1.5 TSI 130', 'DPBA', 'benzina', 1498, 96, 1325, 'Manuală 6', 'FWD', 'Euro 6', 5.4, 122, 17400, '2020–2023', 84, '4 cilindri cu dezactivare cilindri ACT, legal (0,0725 kW/kg).'],
    ['20-tdi-150-dsg', '2.0 TDI 150 DSG', 'DTSB', 'diesel', 1968, 110, 1465, 'Automată DSG 7', 'FWD', 'Euro 6', 4.6, 121, 19800, '2020–2023', 84, 'Chiar la limita legală (0,0751 kW/kg — zonă amendă pe hatch, legal pe Variant!).'],
    ['20-tsi-gti-245', '2.0 TSI GTI 245 DSG', 'DNPA', 'benzina', 1984, 180, 1463, 'Automată DSG 7', 'FWD', 'Euro 6', 7.6, 168, 26500, '2020–2023', 80, 'Mult peste limita legală (0,1230 kW/kg).'],
    ['14-ehybrid-204', '1.4 eHybrid 204 DSG', 'DGEA', 'phev', 1395, 110, 1590, 'Automată DSG 6', 'FWD', 'Euro 6', 1.8, 32, 20500, '2020–2023', 80, 'Plug-in Hybrid 60 km electric, P.2 termic 110 kW.', 150],
  ],
  'volkswagen-golf-8-facelift': [
    ['15-tsi-115', '1.5 TSI 115', 'DXDB', 'benzina', 1498, 85, 1335, 'Manuală 6', 'FWD', 'Euro 6', 5.4, 123, 21500, '2024–2026', 86, 'Noul motor de bază 4 cilindri de pe Golf 8.5 (înlocuiește 1.0 TSI), legal (0,0637).'],
    ['15-etsi-115-dsg', '1.5 eTSI 115 DSG', 'DXDB', 'benzina', 1498, 85, 1375, 'Automată DSG 7', 'FWD', 'Euro 6', 5.2, 119, 23200, '2024–2026', 86, 'Mild-hybrid automată foarte confortabilă și 100% legală (0,0618).'],
    ['20-tdi-150-dsg', '2.0 TDI 150 DSG', 'DXPA', 'diesel', 1968, 110, 1475, 'Automată DSG 7', 'FWD', 'Euro 6', 4.6, 121, 26500, '2024–2026', 85, 'Exact legală pe Golf 8.5 (0,0746 kW/kg)!'],
    ['20-tsi-gti-265', '2.0 TSI GTI 265 DSG', 'DNPA', 'benzina', 1984, 195, 1466, 'Automată DSG 7', 'FWD', 'Euro 6', 7.5, 167, 36500, '2024–2026', 82, 'Peste limita legală (0,1330 kW/kg).'],
  ],
  'volkswagen-passat-b6': [
    ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 1390, 'Manuală 6', 'FWD', 'Euro 4', 6.8, 157, 3100, '2007–2010', 64, 'Legală (0,0647 kW/kg), verifică lanțul de distribuție.'],
    ['18-tsi-160', '1.8 TSI 160', 'BZB/CDAA', 'benzina', 1798, 118, 1435, 'Manuală 6', 'FWD', 'Euro 5', 7.6, 178, 3400, '2007–2010', 54, 'Peste limită (0,0822) și risc de consum mare de ulei pe CDAA.'],
    ['20-tdi-110-cr', '2.0 TDI 110 CR', 'CBDC', 'diesel', 1968, 81, 1465, 'Manuală 5', 'FWD', 'Euro 5', 5.2, 136, 3400, '2008–2010', 84, 'Common-Rail fiabil și foarte sigur legal (0,0553 kW/kg).'],
    ['20-tdi-170-cr', '2.0 TDI 170 CR DSG', 'CBBB', 'diesel', 1968, 125, 1525, 'Automată DSG 6', 'FWD', 'Euro 5', 5.9, 154, 4100, '2008–2010', 80, 'Peste limita legală (0,0820 la limită amendă).'],
  ],
  'volkswagen-passat-b7': [
    ['14-tsi-160', '1.4 TSI 160', 'CKMA', 'benzina', 1390, 118, 1460, 'Manuală 6', 'FWD', 'Euro 5', 6.4, 149, 5500, '2010–2014', 52, 'Twincharger sensibil; zonă amendă (0,0808 kW/kg).'],
    ['18-tsi-160', '1.8 TSI 160', 'CDAA', 'benzina', 1798, 118, 1495, 'Manuală 6', 'FWD', 'Euro 5', 7.2, 165, 5800, '2010–2014', 56, 'Atenție la consumul de ulei EA888 Gen2; zonă amendă (0,0789).'],
    ['20-tdi-170-dsg', '2.0 TDI 170 DSG', 'CFGB', 'diesel', 1968, 125, 1565, 'Automată DSG 6', 'FWD', 'Euro 5', 5.6, 145, 6800, '2010–2012', 82, 'Motorizare populară; zonă amendă (0,0799 kW/kg).'],
  ],
  'volkswagen-passat-b8': [
    ['14-tsi-125', '1.4 TSI 125', 'CZCA', 'benzina', 1395, 92, 1410, 'Manuală 6', 'FWD', 'Euro 6', 5.7, 125, 9200, '2015–2018', 84, 'Benzină fiabilă pe curea, 100% legală (0,0652 kW/kg).'],
    ['14-tsi-150-act', '1.4 TSI 150 ACT', 'CZEA', 'benzina', 1395, 110, 1440, 'Manuală 6', 'FWD', 'Euro 6', 5.5, 124, 10200, '2015–2018', 83, 'Zonă amendă pe sedan (0,0764), dar legală pe Variant/DSG!'],
    ['20-tdi-150-mt', '2.0 TDI 150 Manuală', 'CRLB', 'diesel', 1968, 110, 1505, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 119, 10200, '2015–2018', 86, 'Cea mai echilibrată alegere pe Passat B8 — 100% legală (0,0731 kW/kg).'],
    ['18-tsi-180-dsg', '1.8 TSI 180 DSG', 'CJSA', 'benzina', 1798, 132, 1505, 'Automată DSG 7', 'FWD', 'Euro 6', 6.4, 142, 11200, '2015–2018', 80, 'Peste limita legală (0,0877 kW/kg).'],
    ['20-bitdi-240', '2.0 BiTDI 240 4Motion DSG', 'CUAA', 'diesel', 1968, 176, 1735, 'Automată DSG 7', 'AWD', 'Euro 6', 6.0, 149, 14200, '2015–2018', 75, 'Vârf diesel, mult peste limită (0,1014 kW/kg).'],
    ['14-gte-218', '1.4 GTE Plug-in Hybrid 218', 'CUKC', 'phev', 1395, 115, 1722, 'Automată DSG 6', 'FWD', 'Euro 6', 2.2, 39, 12800, '2015–2018', 80, 'Plug-in hybrid cu motor termic 115 kW (0,0668 kW/kg). Verifică P.2!', 160],
  ],
  'volkswagen-passat-b8-facelift': [
    ['20-tdi-200-dsg', '2.0 TDI 200 EVO DSG', 'DTUA', 'diesel', 1968, 147, 1615, 'Automată DSG 7', 'FWD', 'Euro 6', 5.2, 134, 17800, '2020–2023', 82, 'Diesel puternic Euro 6d, peste limită (0,0910 kW/kg).'],
    ['14-gte-218-fl', '1.4 GTE Plug-in Hybrid 218', 'DGEB', 'phev', 1395, 115, 1730, 'Automată DSG 6', 'FWD', 'Euro 6', 1.9, 34, 17500, '2019–2023', 82, 'Baterie mărită la 13 kWh (55 km electric), P.2 termic 115 kW.', 160],
    ['20-tsi-190-dsg', '2.0 TSI 190 DSG', 'DKZA', 'benzina', 1984, 140, 1570, 'Automată DSG 7', 'FWD', 'Euro 6', 6.8, 152, 17200, '2019–2023', 82, 'Benzină rafinată, peste limită (0,0892 kW/kg).'],
  ],
  'volkswagen-polo-4': [
    ['12-6v-54', '1.2 6V 54', 'AWY', 'benzina', 1198, 40, 1030, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 142, 1400, '2002–2004', 76, 'Cel mai ieftin Polo 9N pentru oraș.'],
    ['14-16v-75', '1.4 16V 75', 'BBY', 'benzina', 1390, 55, 1075, 'Manuală 5', 'FWD', 'Euro 4', 6.5, 154, 1650, '2002–2004', 82, 'Cel mai echilibrat motor aspirat pe Polo IV (4 cilindri).'],
    ['14-tdi-75', '1.4 TDI 75', 'AMF/BAY', 'diesel', 1422, 55, 1140, 'Manuală 5', 'FWD', 'Euro 3', 4.7, 125, 1700, '2002–2004', 83, '3 cilindri diesel zgomotos, dar extrem de economic și rezistent.'],
    ['19-sdi-64', '1.9 SDI 64', 'ASY', 'diesel', 1896, 47, 1160, 'Manuală 5', 'FWD', 'Euro 3', 4.8, 130, 1600, '2002–2004', 87, 'Diesel aspirat indestructibil, fără turbină.'],
    ['19-tdi-101', '1.9 TDI 101', 'ATD/AXR', 'diesel', 1896, 74, 1210, 'Manuală 5', 'FWD', 'Euro 4', 5.0, 135, 1950, '2002–2004', 86, 'Rar, dar foarte rapid și 100% legal (0,0612 kW/kg).'],
  ],
  'volkswagen-polo-5': [
    ['12-60', '1.2 60', 'CGPB', 'benzina', 1198, 44, 1055, 'Manuală 5', 'FWD', 'Euro 5', 5.5, 128, 3600, '2009–2013', 79, 'Entry-level strict pentru oraș.'],
    ['12-tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 1110, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 124, 4300, '2009–2013', 66, 'Dinamic și legal (0,0694 kW/kg), verifică lanțul.'],
    ['12-tdi-75', '1.2 TDI 75 BlueMotion', 'CFWA', 'diesel', 1199, 55, 1140, 'Manuală 5', 'FWD', 'Euro 5', 3.9, 99, 3900, '2010–2013', 76, 'Consum record sub 4 l/100km.'],
    ['16-tdi-75', '1.6 TDI 75', 'CAYA', 'diesel', 1598, 55, 1157, 'Manuală 5', 'FWD', 'Euro 5', 4.2, 109, 4100, '2009–2013', 80, '4 cilindri diesel lin și economic.'],
    ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 1170, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 112, 4600, '2009–2013', 80, 'Cel mai sprinten diesel legal pe Polo V (0,0658 kW/kg).'],
  ],
  'volkswagen-polo-5-facelift': [
    ['10-mpi-60', '1.0 MPI 60', 'CHYA', 'benzina', 999, 44, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.0, 108, 5400, '2014–2017', 86, 'Aspirat simplu pe curea, ideal pentru oraș.'],
    ['10-mpi-75', '1.0 MPI 75', 'CHYB', 'benzina', 999, 55, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.1, 108, 5700, '2014–2017', 86, 'Fără turbină, întreținere foarte ieftină.'],
    ['12-tsi-110', '1.2 TSI 110', 'CJZD', 'benzina', 1197, 81, 1135, 'Manuală 6', 'FWD', 'Euro 6', 5.1, 114, 6500, '2014–2017', 84, '4 cilindri pe curea EA211, rapid și legal (0,0714 kW/kg).'],
    ['10-tsi-95', '1.0 TSI 95', 'CHZB', 'benzina', 999, 70, 1105, 'Manuală 5', 'FWD', 'Euro 6', 4.8, 106, 6200, '2014–2017', 85, 'Turbo eficient introdus pe facelift.'],
    ['14-tdi-75', '1.4 TDI 75', 'CUSA', 'diesel', 1422, 55, 1155, 'Manuală 5', 'FWD', 'Euro 6', 3.9, 98, 5800, '2014–2017', 79, '3 cilindri diesel Euro 6 cu consum minim.'],
    ['14-tdi-90', '1.4 TDI 90', 'CUSB', 'diesel', 1422, 66, 1165, 'Manuală 5', 'FWD', 'Euro 6', 4.0, 102, 6200, '2014–2017', 80, 'Cel mai popular diesel pe Polo 6C Facelift.'],
  ],
  'volkswagen-id3-facelift': [
    ['pure-170', 'Pure 170 (52 kWh · P.2 70 kW)', 'APP310', 'electric', 0, 70, 1787, 'Automată 1', 'RWD', 'Electric', 15.2, 0, 22900, '2024–2026', 86, 'Versiunea accesibilă ID.3 Facelift, 70 kW continuu în P.2 (0,0392 kW/kg).', 125],
    ['pro-s-204', 'Pro S 204 (77 kWh · P.2 70 kW)', 'APP310', 'electric', 0, 70, 1934, 'Automată 1', 'RWD', 'Electric', 15.6, 0, 27500, '2023–2026', 87, 'Baterie mare 77 kWh (~500 km autonomie), legală (0,0362 kW/kg).', 150],
    ['gtx-286', 'GTX 286 (79 kWh · P.2 89 kW)', 'APP550', 'electric', 0, 89, 1985, 'Automată 1', 'RWD', 'Electric', 16.5, 0, 35900, '2024–2026', 85, 'Versiunea sportivă cu P.2 89 kW continuu (legală pe talon: 0,0448 kW/kg!).', 210],
  ],

  // ========================= SKODA =========================
  'skoda-octavia-1': [
    ['16-mpi-75', '1.6 MPI 75', 'AEE', 'benzina', 1598, 55, 1210, 'Manuală 5', 'FWD', 'Euro 3', 7.3, 175, 1300, '1996–1999', 83, 'Benzină simplă de intrare pe Octavia I.'],
    ['16-sr-101', '1.6 SR 101', 'AKL/AEH', 'benzina', 1595, 74, 1225, 'Manuală 5', 'FWD', 'Euro 3', 7.6, 182, 1450, '1997–1999', 84, 'Simplu, ieftin de întreținut și ușor de trecut pe GPL.'],
    ['19-sdi-68', '1.9 SDI 68', 'AGP', 'diesel', 1896, 50, 1265, 'Manuală 5', 'FWD', 'Euro 3', 5.2, 140, 1350, '1997–1999', 89, 'Fără turbină, consum mic și durabilitate legendară.'],
    ['19-tdi-110', '1.9 TDI 110', 'AHF/ASV', 'diesel', 1896, 81, 1305, 'Manuală 5', 'FWD', 'Euro 3', 5.1, 136, 1650, '1997–1999', 89, 'Puternic, economic și 100% legal (0,0621 kW/kg).'],
    ['18t-150', '1.8 T 20V 150', 'AGU', 'benzina', 1781, 110, 1320, 'Manuală 5', 'FWD', 'Euro 4', 8.0, 192, 2300, '1998–1999', 81, 'Peste limita legală (0,0833 kW/kg).'],
  ],
  'skoda-octavia-2': [
    ['14-16v-75-80', '1.4 16V 75 / 80', 'BCA/BUD', 'benzina', 1390, 59, 1230, 'Manuală 5', 'FWD', 'Euro 4', 6.8, 162, 2500, '2004–2008', 83, 'Aspirat modest, dar foarte fiabil și ieftin.'],
    ['16-fsi-115', '1.6 FSI 115', 'BLF', 'benzina', 1598, 85, 1280, 'Manuală 6', 'FWD', 'Euro 4', 6.9, 166, 2700, '2004–2008', 75, 'Legală (0,0664 kW/kg), mai pretențioasă decât 1.6 MPI.'],
    ['20-fsi-150', '2.0 FSI 150', 'BLR/BVY', 'benzina', 1984, 110, 1355, 'Manuală 6', 'FWD', 'Euro 4', 7.8, 187, 3000, '2004–2008', 74, 'Zonă amendă (0,0812 kW/kg).'],
    ['18-tsi-160', '1.8 TSI 160', 'BZB', 'benzina', 1798, 118, 1370, 'Manuală 6', 'FWD', 'Euro 4', 7.5, 176, 3300, '2007–2008', 68, 'Peste limită (0,0861 kW/kg).'],
    ['20-tdi-140', '2.0 TDI 140 PD', 'BKD/BMM', 'diesel', 1968, 103, 1395, 'Manuală 6', 'FWD', 'Euro 4', 5.6, 148, 3300, '2004–2008', 77, 'Foarte populară și legală (0,0738 kW/kg); BMM 8V mai fiabil decât BKD.'],
    ['20-tfsi-rs-200', '2.0 TFSI RS 200', 'BWA', 'benzina', 1984, 147, 1430, 'Manuală 6', 'FWD', 'Euro 4', 8.3, 195, 5500, '2005–2008', 74, 'Octavia RS benzină, peste limita legală (0,1028 kW/kg).'],
    ['20-tdi-rs-170', '2.0 TDI RS 170', 'BMN', 'diesel', 1968, 125, 1455, 'Manuală 6', 'FWD', 'Euro 4', 6.0, 159, 4400, '2006–2008', 68, 'Peste limita legală (0,0859 kW/kg).'],
  ],
  'skoda-octavia-2-facelift': [
    ['12-tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 1265, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 134, 3800, '2010–2013', 65, 'Legală (0,0609 kW/kg), verifică lanțul de distribuție.'],
    ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 1295, 'Manuală 6', 'FWD', 'Euro 5', 6.3, 148, 4100, '2009–2013', 67, 'Legală (0,0695 kW/kg), verifică lanțul EA111.'],
    ['18-tsi-160', '1.8 TSI 160', 'CDAA', 'benzina', 1798, 118, 1385, 'Manuală 6', 'FWD', 'Euro 5', 7.2, 164, 4300, '2009–2013', 52, 'Risc mare de consum ulei segmenți + peste limită (0,0852).'],
    ['20-tdi-110-cr', '2.0 TDI 110 CR', 'CFHF', 'diesel', 1968, 81, 1390, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 129, 4400, '2010–2013', 86, 'Excelent pentru începători: 2.0 Common-Rail fiabil și 0,0583 kW/kg.'],
    ['20-tdi-170-rs', '2.0 TDI RS 170 CR', 'CEGA', 'diesel', 1968, 125, 1465, 'Manuală 6', 'FWD', 'Euro 5', 5.7, 149, 6200, '2009–2013', 82, 'Common-Rail fiabil, dar peste limită (0,0853 kW/kg).'],
  ],
  'skoda-octavia-3': [
    ['12-tsi-86', '1.2 TSI 86', 'CJZB', 'benzina', 1197, 63, 1225, 'Manuală 5', 'FWD', 'Euro 5', 5.2, 119, 6400, '2013–2016', 84, 'Distribuție pe curea, simplu și economic.'],
    ['14-tsi-140', '1.4 TSI 140', 'CHPA', 'benzina', 1395, 103, 1265, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 121, 7400, '2013–2015', 84, 'Zonă amendă pe sedan (0,0814 kW/kg).'],
    ['16-tdi-90', '1.6 TDI 90', 'CLHB', 'diesel', 1598, 66, 1300, 'Manuală 5', 'FWD', 'Euro 5', 4.1, 108, 6500, '2013–2016', 83, 'Consum minim pentru navetă lungă.'],
    ['16-tdi-110', '1.6 TDI 110 Euro 6', 'CXXB', 'diesel', 1598, 81, 1315, 'Manuală 5', 'FWD', 'Euro 6', 4.0, 103, 7500, '2014–2016', 84, 'Cel mai căutat diesel pe Octavia 3 în România (0,0616 kW/kg).'],
    ['20-tdi-150-mt', '2.0 TDI 150 Manuală', 'CKFC/CRMB', 'diesel', 1968, 110, 1385, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 115, 8400, '2013–2016', 86, 'Fiabilitate de top; la limită amendă pe sedan (0,0794), legal pe 4x4/Combi.'],
    ['18-tsi-180', '1.8 TSI 180 DSG', 'CJSA', 'benzina', 1798, 132, 1375, 'Automată DSG 7', 'FWD', 'Euro 6', 6.1, 138, 8800, '2013–2016', 79, 'Peste limita legală (0,0960 kW/kg).'],
    ['20-tdi-184-rs', '2.0 TDI RS 184 DSG', 'CUPA', 'diesel', 1968, 135, 1460, 'Automată DSG 6', 'FWD', 'Euro 6', 5.0, 129, 10600, '2013–2016', 81, 'Peste limita legală (0,0925 kW/kg).'],
  ],
  'skoda-octavia-3-facelift': [
    ['10-tsi-115-dsg', '1.0 TSI 115 DSG', 'CHZD', 'benzina', 999, 85, 1265, 'Automată DSG 7', 'FWD', 'Euro 6', 5.1, 115, 10200, '2017–2020', 84, 'Automată legală și economică (0,0672 kW/kg).'],
    ['16-tdi-115-dsg', '1.6 TDI 115 DSG', 'DDYA/DGTE', 'diesel', 1598, 85, 1350, 'Automată DSG 7', 'FWD', 'Euro 6', 4.3, 112, 10800, '2017–2020', 84, 'Foarte căutată cu DSG și 100% legală (0,0630 kW/kg).'],
    ['20-tdi-184-rs', '2.0 TDI RS 184 4x4 DSG', 'DJGA', 'diesel', 1968, 135, 1525, 'Automată DSG 7', 'AWD', 'Euro 6', 5.3, 138, 14500, '2017–2020', 82, 'Peste limita legală (0,0885 kW/kg).'],
  ],
  'skoda-fabia-2': [
    ['12-htp-60', '1.2 HTP 60', 'BBM', 'benzina', 1198, 44, 1080, 'Manuală 5', 'FWD', 'Euro 4', 5.9, 140, 2400, '2007–2009', 79, 'Simplu, ideal strict pentru oraș.'],
    ['16-16v-105', '1.6 16V 105', 'BTS', 'benzina', 1598, 77, 1150, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 165, 2950, '2007–2009', 85, 'Aspirat pe lanț foarte rezistent, 100% legal (0,0670 kW/kg).'],
    ['14-tdi-70', '1.4 TDI 70', 'BNM', 'diesel', 1422, 51, 1185, 'Manuală 5', 'FWD', 'Euro 4', 4.8, 127, 2650, '2007–2009', 82, '3 cilindri diesel economic și fiabil.'],
    ['14-tdi-80', '1.4 TDI 80', 'BMS/BNV', 'diesel', 1422, 59, 1190, 'Manuală 5', 'FWD', 'Euro 4', 4.8, 127, 2750, '2007–2009', 82, 'Economic la navetă.'],
    ['19-tdi-105', '1.9 TDI 105', 'BLS/BSW', 'diesel', 1896, 77, 1245, 'Manuală 5', 'FWD', 'Euro 4', 5.0, 130, 3100, '2007–2009', 84, 'Super puternică pentru o subcompactă și încă legală (0,0618 kW/kg)!'],
  ],
  'skoda-fabia-facelift': [
    ['10-mpi-60', '1.0 MPI 60', 'CHYA', 'benzina', 999, 44, 1055, 'Manuală 5', 'FWD', 'Euro 6', 5.0, 112, 7200, '2018–2021', 87, 'Motor aspirat simplu, zero probleme costisitoare.'],
    ['10-tsi-95-dsg', '1.0 TSI 95 DSG', 'DKLD', 'benzina', 999, 70, 1135, 'Automată DSG 7', 'FWD', 'Euro 6', 5.1, 116, 9400, '2018–2021', 84, 'Automată compactă legală (0,0617 kW/kg).'],
    ['10-tsi-110', '1.0 TSI 110', 'DKRC', 'benzina', 999, 81, 1125, 'Manuală 6', 'FWD', 'Euro 6', 5.0, 113, 9100, '2018–2021', 85, 'Rapidă și legală (0,0720 kW/kg), cutie în 6 trepte.'],
  ],
  'skoda-superb-1': [
    ['18t-150', '1.8 T 150', 'AWT', 'benzina', 1781, 110, 1465, 'Manuală 5', 'FWD', 'Euro 4', 8.4, 199, 2400, '2001–2008', 80, 'Exact pe limita legală (0,0751 zonă amendă pe manuală).'],
    ['19-tdi-101', '1.9 TDI 101', 'AVB', 'diesel', 1896, 74, 1480, 'Manuală 5', 'FWD', 'Euro 3', 5.6, 151, 2100, '2002–2005', 87, 'Foarte rezistent și 100% legal (0,0500 kW/kg).'],
    ['19-tdi-115', '1.9 TDI 115', 'BPZ', 'diesel', 1896, 85, 1495, 'Manuală 5', 'FWD', 'Euro 4', 5.7, 153, 2350, '2005–2008', 85, 'Euro 4 simplu și spațiu uriaș pe banchetă (0,0569 kW/kg).'],
    ['20-tdi-140', '2.0 TDI 140', 'BSS', 'diesel', 1968, 103, 1525, 'Manuală 6', 'FWD', 'Euro 4', 6.1, 162, 2450, '2005–2008', 72, 'Legală (0,0675 kW/kg), dar 1.9 TDI 131 rămâne alegerea mai sigură.'],
    ['25-v6-tdi-163', '2.5 V6 TDI 163', 'BDG', 'diesel', 2496, 120, 1620, 'Manuală 6', 'FWD', 'Euro 4', 7.2, 192, 2500, '2003–2008', 62, 'Legală la limită (0,0741 kW/kg), dar impozit și întreținere mari.'],
  ],
  'skoda-superb-4': [
    ['20-tdi-193-4x4', '2.0 TDI 193 4x4 DSG', 'DXPA', 'diesel', 1968, 142, 1755, 'Automată DSG 7', 'AWD', 'Euro 6', 5.6, 147, 43500, '2024–2026', 84, 'Zonă amendă (0,0809 kW/kg), tracțiune integrală.'],
    ['20-tsi-265-4x4', '2.0 TSI 265 4x4 DSG', 'DNPA', 'benzina', 1984, 195, 1735, 'Automată DSG 7', 'AWD', 'Euro 6', 7.8, 177, 46500, '2024–2026', 82, 'Peste limita legală (0,1124 kW/kg).'],
    ['15-tsi-iv-204', '1.5 TSI iV PHEV 204 DSG', 'DUCA', 'phev', 1498, 110, 1850, 'Automată DSG 6', 'FWD', 'Euro 6', 1.4, 24, 42500, '2024–2026', 83, 'Autonomie electrică >100 km, motor termic 110 kW (0,0595 kW/kg).', 150],
  ],
  'skoda-yeti': [
    ['12-tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 1340, 'Manuală 6', 'FWD', 'Euro 5', 6.4, 149, 4900, '2009–2012', 66, 'Benzină legală (0,0575 kW/kg); verifică lanțul de distribuție.'],
    ['14-tsi-122', '1.4 TSI 122', 'CAXA', 'benzina', 1390, 90, 1375, 'Manuală 6', 'FWD', 'Euro 5', 6.8, 159, 5300, '2010–2012', 68, 'Legală (0,0655 kW/kg), verifică lanțul EA111.'],
    ['16-tdi-105', '1.6 TDI 105 GreenLine', 'CAYC', 'diesel', 1598, 77, 1410, 'Manuală 5', 'FWD', 'Euro 5', 4.6, 119, 5400, '2010–2012', 80, 'Cel mai mic consum pe Yeti (0,0546 kW/kg).'],
    ['20-tdi-170-4x4', '2.0 TDI 170 4x4', 'CEGA', 'diesel', 1968, 125, 1560, 'Manuală 6', 'AWD', 'Euro 5', 6.0, 155, 6500, '2009–2012', 82, 'Zonă amendă (0,0801 kW/kg).'],
  ],

  // ========================= OPEL =========================
  'opel-astra-g': [
    ['12-16v-75', '1.2 16V 75', 'Z12XE', 'benzina', 1199, 55, 1110, 'Manuală 5', 'FWD', 'Euro 4', 6.3, 151, 1250, '2000–2004', 82, 'Economic și simplu pe lanț, ideal de buget.'],
    ['16-16v-101', '1.6 16V 101', 'Z16XE', 'benzina', 1598, 74, 1170, 'Manuală 5', 'FWD', 'Euro 4', 7.3, 174, 1450, '1998–2005', 79, 'Foarte răspândit în România, legal (0,0632 kW/kg).'],
    ['18-16v-125', '1.8 16V 125', 'Z18XE', 'benzina', 1796, 92, 1215, 'Manuală 5', 'FWD', 'Euro 4', 7.8, 187, 1650, '2000–2005', 83, 'Foarte fiabil; zonă amendă (0,0757 kW/kg pe hatch, legal pe Caravan!).'],
    ['20-dti-101', '2.0 DTI 101', 'Y20DTH', 'diesel', 1995, 74, 1285, 'Manuală 5', 'FWD', 'Euro 3', 5.8, 154, 1450, '1999–2005', 76, 'Atenție la pompa de injecție VP44.'],
  ],
  'opel-astra-h': [
    ['16-105', '1.6 Twinport 105', 'Z16XEP', 'benzina', 1598, 77, 1255, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 165, 2150, '2004–2007', 82, 'Simplu și accesibil, legal (0,0614 kW/kg).'],
    ['18-140', '1.8 16V 140', 'Z18XER', 'benzina', 1796, 103, 1285, 'Manuală 5', 'FWD', 'Euro 4', 7.5, 177, 2500, '2006–2010', 81, 'Zonă amendă (0,0802 kW/kg).'],
    ['13-cdti-90', '1.3 CDTI 90', 'Z13DTH', 'diesel', 1248, 66, 1300, 'Manuală 6', 'FWD', 'Euro 4', 4.8, 130, 2200, '2005–2010', 78, 'Consum foarte mic, 6 trepte (0,0508 kW/kg).'],
    ['17-cdti-101', '1.7 CDTI 101 (Isuzu)', 'Z17DTH', 'diesel', 1686, 74, 1345, 'Manuală 5', 'FWD', 'Euro 4', 5.2, 138, 2350, '2004–2010', 84, 'Motor Isuzu foarte rezistent, 100% legal (0,0550 kW/kg).'],
    ['19-cdti-120', '1.9 CDTI 120 (8V)', 'Z19DT', 'diesel', 1910, 88, 1385, 'Manuală 6', 'FWD', 'Euro 4', 5.8, 154, 2550, '2005–2010', 86, '8 supape Fiat — cel mai fiabil diesel mare pe Astra H (0,0635 kW/kg).'],
  ],
  'opel-astra-j': [
    ['14-100', '1.4 16V 100', 'A14XER', 'benzina', 1398, 74, 1373, 'Manuală 5', 'FWD', 'Euro 5', 6.3, 146, 3500, '2010–2011', 83, 'Aspirat simplu, fără turbină, 100% legal (0,0539 kW/kg).'],
    ['14-turbo-120', '1.4 Turbo 120', 'A14NEL', 'benzina', 1364, 88, 1415, 'Manuală 6', 'FWD', 'Euro 5', 6.2, 144, 3800, '2010–2011', 77, 'Varianta de 120 CP a lui 1.4T, foarte echilibrată (0,0622 kW/kg).'],
    ['13-cdti-95', '1.3 CDTI 95', 'A13DTE', 'diesel', 1248, 70, 1395, 'Manuală 5', 'FWD', 'Euro 5', 4.3, 114, 3500, '2010–2011', 79, 'Consum mic, taxe minime (0,0502 kW/kg).'],
    ['17-cdti-125', '1.7 CDTI 125', 'A17DTR', 'diesel', 1686, 92, 1475, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 129, 4000, '2010–2011', 82, 'Diesel solid Isuzu, legal (0,0624 kW/kg).'],
    ['20-cdti-160', '2.0 CDTI 160', 'A20DTH', 'diesel', 1956, 118, 1503, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 141, 4200, '2010–2011', 72, 'Zonă amendă (0,0785 kW/kg); atenție la garnitura sorbului de ulei.'],
  ],
  'opel-astra-j-facelift': [
    ['14-100', '1.4 16V 100', 'B14XER', 'benzina', 1398, 74, 1373, 'Manuală 5', 'FWD', 'Euro 6', 6.2, 144, 4400, '2012–2015', 84, 'Aspirat simplu, ideal în oraș (0,0539 kW/kg).'],
    ['16-cdti-136', '1.6 CDTI 136', 'B16DTH', 'diesel', 1598, 100, 1465, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 114, 5100, '2014–2015', 76, 'Silenzios și legal (0,0683 kW/kg), verifică lanțul din spate.'],
    ['20-cdti-165', '2.0 CDTI 165', 'A20DTH', 'diesel', 1956, 121, 1515, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 139, 5200, '2012–2015', 74, 'Zonă amendă (0,0799 kW/kg).'],
  ],
  'opel-astra-k-facelift': [
    ['12-turbo-130', '1.2 Turbo 130', 'F12SHL', 'benzina', 1199, 96, 1290, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 121, 7600, '2019–2021', 77, 'Motor GM 3 cilindri pe lanț/curea, legal (0,0744 kW/kg).'],
    ['12-turbo-145', '1.2 Turbo 145', 'F12SHT', 'benzina', 1199, 107, 1305, 'Manuală 6', 'FWD', 'Euro 6', 5.5, 125, 8100, '2019–2021', 76, 'Zonă amendă (0,0820 kW/kg).'],
    ['14-turbo-145-cvt', '1.4 Turbo 145 CVT', 'F14SHT', 'benzina', 1342, 107, 1350, 'Automată CVT', 'FWD', 'Euro 6', 6.0, 136, 8500, '2019–2021', 75, 'Automată CVT; zonă amendă (0,0793 kW/kg).'],
    ['15-diesel-122', '1.5 Diesel 122', 'F15DVH', 'diesel', 1496, 90, 1380, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 117, 7900, '2019–2021', 78, '3 cilindri diesel economic, disponibil și cu AT9 (0,0652 kW/kg).'],
  ],
  'opel-insignia-a': [
    ['16-115', '1.6 16V 115', 'A16XER', 'benzina', 1598, 85, 1485, 'Manuală 6', 'FWD', 'Euro 5', 7.6, 179, 3600, '2009–2012', 79, 'Benzină aspirată de bază, 100% legală (0,0572 kW/kg).'],
    ['18-140', '1.8 16V 140', 'A18XER', 'benzina', 1796, 103, 1503, 'Manuală 6', 'FWD', 'Euro 5', 7.8, 184, 3900, '2009–2012', 80, 'Aspirat simplu, legal datorită greutății mari (0,0685 kW/kg).'],
    ['20-cdti-110', '2.0 CDTI 110', 'A20DTC', 'diesel', 1956, 81, 1590, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 144, 3800, '2009–2012', 70, 'Legală (0,0509 kW/kg); schimbă preventiv garnitura sorbului de ulei!'],
    ['20-cdti-130', '2.0 CDTI 130', 'A20DTJ', 'diesel', 1956, 96, 1605, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 146, 4100, '2009–2012', 70, 'Cea mai răspândită Insignia A (0,0598 kW/kg).'],
    ['20-cdti-160', '2.0 CDTI 160', 'A20DTH', 'diesel', 1956, 118, 1613, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 154, 4400, '2009–2012', 69, '100% legală (0,0732 kW/kg) datorită masei de 1.613 kg!'],
    ['20-turbo-220', '2.0 Turbo 220', 'A20NHT', 'benzina', 1998, 162, 1610, 'Manuală 6', 'FWD', 'Euro 5', 9.2, 214, 5200, '2009–2012', 72, 'Peste limita legală (0,1006 kW/kg).'],
  ],
  'opel-insignia-b-facelift': [
    ['15-diesel-122-at8', '1.5 Diesel 122 AT8', 'F15DVH', 'diesel', 1496, 90, 1530, 'Automată 8', 'FWD', 'Euro 6', 4.9, 128, 12800, '2020–2022', 79, 'Automată 8 trepte foarte economică și 100% legală (0,0588 kW/kg).'],
    ['20-diesel-174-at8', '2.0 Diesel 174 AT8', 'F20DVH', 'diesel', 1995, 128, 1625, 'Automată 8', 'FWD', 'Euro 6', 5.3, 139, 14200, '2020–2022', 80, 'Zonă amendă (0,0788 kW/kg).'],
    ['20-turbo-200-at9', '2.0 Turbo 200 AT9', 'F20SHT', 'benzina', 1998, 147, 1585, 'Automată 9', 'FWD', 'Euro 6', 7.3, 166, 15400, '2020–2022', 80, 'Peste limita legală (0,0927 kW/kg).'],
  ],

  // ========================= FORD =========================
  'ford-fiesta': [
    ['125-60', '1.25 16V 60', 'STJA', 'benzina', 1242, 44, 1045, 'Manuală 5', 'FWD', 'Euro 5', 5.6, 130, 3100, '2009–2012', 86, 'Varianta de bază a lui 1.25 Duratec — foarte fiabilă pentru oraș.'],
    ['14-96', '1.4 16V 96', 'SPJA', 'benzina', 1388, 71, 1065, 'Manuală 5', 'FWD', 'Euro 5', 6.0, 138, 3550, '2009–2012', 85, '4 cilindri aspirat, disponibil și cu cutie automată clasică (0,0667).'],
    ['14-96-at', '1.4 16V 96 Automată', 'SPJA', 'benzina', 1388, 71, 1095, 'Automată 4', 'FWD', 'Euro 5', 6.8, 154, 4100, '2009–2012', 83, 'Cutie automată clasică cu convertizor — excelentă pentru începători!'],
    ['16-tivct-120', '1.6 Ti-VCT 120', 'HXJA', 'benzina', 1596, 88, 1095, 'Manuală 5', 'FWD', 'Euro 5', 6.3, 145, 3900, '2009–2012', 84, 'Zonă amendă (0,0804 kW/kg).'],
    ['14-tdci-68', '1.4 TDCi 68 / 70', 'F6JD', 'diesel', 1399, 51, 1110, 'Manuală 5', 'FWD', 'Euro 5', 4.3, 112, 3400, '2009–2012', 82, 'Diesel PSA simplu, consum foarte mic.'],
    ['16-tdci-95', '1.6 TDCi 90 / 95', 'TZJA', 'diesel', 1560, 70, 1130, 'Manuală 5', 'FWD', 'Euro 5', 4.2, 108, 3750, '2009–2012', 83, 'Agil, economic și 100% legal (0,0619 kW/kg).'],
  ],
  'ford-fiesta-facelift': [
    ['10-80', '1.0 Ti-VCT 80', 'P4JA', 'benzina', 998, 59, 1055, 'Manuală 5', 'FWD', 'Euro 6', 4.9, 110, 4600, '2013–2017', 74, 'Aspirat fără turbină, dar tot cu curea în ulei — verifică distribuția.'],
    ['10-ecoboost-125', '1.0 EcoBoost 125', 'M1JE', 'benzina', 998, 92, 1110, 'Manuală 5', 'FWD', 'Euro 6', 5.2, 114, 5200, '2013–2017', 58, 'Peste limită (0,0829 kW/kg) și atenție la cureaua în ulei.'],
    ['15-tdci-95', '1.5 TDCi 95', 'XVJA', 'diesel', 1499, 70, 1135, 'Manuală 5', 'FWD', 'Euro 6', 3.9, 98, 5300, '2015–2017', 84, 'Cel mai fiabil diesel de pe Fiesta VII Facelift (0,0617 kW/kg).'],
    ['16-st-182', '1.6 EcoBoost ST 182', 'JTJA', 'benzina', 1596, 134, 1163, 'Manuală 6', 'FWD', 'Euro 6', 6.9, 138, 9500, '2013–2017', 81, 'Hot-hatch celebru, mult peste limită (0,1152 kW/kg).'],
  ],
  'ford-focus-2': [
    ['16-tivct-115', '1.6 Ti-VCT 115', 'HXDA', 'benzina', 1596, 85, 1270, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 159, 2250, '2005–2007', 83, 'Distribuție variabilă, 100% legal (0,0669 kW/kg).'],
    ['18-125', '1.8 16V 125', 'QQDB', 'benzina', 1798, 92, 1315, 'Manuală 5', 'FWD', 'Euro 4', 7.5, 175, 2350, '2006–2007', 82, 'Lanț de distribuție Mazda, 100% legal (0,0700 kW/kg).'],
    ['16-tdci-90', '1.6 TDCi 90 (fără DPF)', 'HHDA', 'diesel', 1560, 66, 1335, 'Manuală 5', 'FWD', 'Euro 4', 4.8, 127, 2200, '2005–2007', 85, 'Versiunea fără DPF și fără volantă cu masă dublă — super fiabilă!'],
    ['20-tdci-136', '2.0 TDCi 136', 'G6DA', 'diesel', 1997, 100, 1410, 'Manuală 6', 'FWD', 'Euro 4', 5.6, 148, 2550, '2005–2007', 84, 'Motor PSA DW10 extrem de rezistent, 100% legal (0,0709 kW/kg).'],
  ],
  'ford-focus-3': [
    ['16-tivct-125', '1.6 Ti-VCT 125', 'PNDA', 'benzina', 1596, 92, 1280, 'Manuală 5', 'FWD', 'Euro 5', 6.3, 144, 4500, '2011–2013', 85, 'Cel mai sigur motor pe benzină de pe Focus III (0,0719 kW/kg).'],
    ['10-ecoboost-125', '1.0 EcoBoost 125', 'M1DA', 'benzina', 998, 92, 1280, 'Manuală 6', 'FWD', 'Euro 5', 5.6, 125, 4400, '2012–2013', 56, 'Legal (0,0719), dar verifică neapărat cureaua în ulei.'],
    ['20-tdci-140', '2.0 TDCi 140', 'UFDB', 'diesel', 1997, 103, 1425, 'Manuală 6', 'FWD', 'Euro 5', 5.2, 134, 4900, '2011–2013', 85, 'Motor 2.0 foarte robust și 100% legal (0,0723 kW/kg).'],
    ['20-tdci-163', '2.0 TDCi 163', 'TXDB', 'diesel', 1997, 120, 1435, 'Manuală 6', 'FWD', 'Euro 5', 5.3, 139, 5300, '2011–2013', 84, 'Peste limita legală (0,0836 kW/kg).'],
  ],
  'ford-focus-4-facelift': [
    ['10-ecoboost-125-at7', '1.0 EcoBoost 125 MHEV AT7', 'B7DA', 'benzina', 999, 92, 1375, 'Automată 7', 'FWD', 'Euro 6', 5.5, 125, 15200, '2022–2025', 82, 'Pe lanț (generație revizuită), cutie automată, 100% legal (0,0669).'],
    ['10-ecoboost-155-mhev', '1.0 EcoBoost 155 MHEV', 'BZJA', 'benzina', 999, 114, 1380, 'Automată 7', 'FWD', 'Euro 6', 5.6, 127, 16800, '2022–2025', 80, 'Peste limita legală (0,0826 kW/kg).'],
    ['23-st-280', '2.3 EcoBoost ST 280', 'N3DA', 'benzina', 2261, 206, 1508, 'Manuală 6', 'FWD', 'Euro 6', 8.4, 183, 27500, '2022–2025', 81, 'Hot-hatch, mult peste limită (0,1366 kW/kg).'],
  ],
  'ford-mondeo-5-facelift': [
    ['20-hybrid-187', '2.0 Hybrid 187 eCVT', 'UACA', 'hibrid', 1999, 103, 1650, 'Automată e-CVT', 'FWD', 'Euro 6', 5.2, 118, 14800, '2019–2022', 88, 'Sistem hibrid ultra-fiabil (arhitectură similară Toyota); P.2 termic 103 kW (0,0624 kW/kg)!', 138],
    ['20-ecoblue-150-at8', '2.0 EcoBlue 150 AT8', 'YLCA', 'diesel', 1995, 110, 1625, 'Automată 8', 'FWD', 'Euro 6', 5.4, 142, 13800, '2019–2022', 78, 'Diesel automată foarte confortabilă, 100% legală (0,0677 kW/kg).'],
    ['20-ecoblue-190-at8', '2.0 EcoBlue 190 AT8 AWD', 'BCCA', 'diesel', 1995, 140, 1735, 'Automată 8', 'AWD', 'Euro 6', 6.0, 156, 15600, '2019–2022', 77, 'Zonă amendă (0,0807 kW/kg).'],
  ],
  'ford-kuga-3-facelift': [
    ['25-fhev-180', '2.5 Duratec FHEV 180 eCVT', 'BGDA', 'hibrid', 2488, 112, 1689, 'Automată e-CVT', 'FWD', 'Euro 6', 5.4, 122, 26900, '2024–2026', 89, 'Full Hybrid aspirat extrem de fiabil; 112 kW termic (0,0663 kW/kg).', 132],
    ['25-fhev-183-awd', '2.5 Duratec FHEV 183 AWD', 'BGDA', 'hibrid', 2488, 112, 1765, 'Automată e-CVT', 'AWD', 'Euro 6', 5.8, 131, 29500, '2024–2026', 89, 'Full Hybrid 4x4, 100% legal în talon (0,0635 kW/kg).', 135],
  ],

  // ========================= BMW =========================
  'bmw-seria-1-e87': [
    ['118i-129', '118i 129 CP', 'N46B20', 'benzina', 1995, 95, 1345, 'Manuală 6', 'RWD', 'Euro 4', 7.5, 176, 2850, '2004–2006', 66, 'Legal (0,0706 kW/kg), verifică semeringurile de supape N46.'],
    ['120i-150', '120i 150 CP', 'N46B20', 'benzina', 1995, 110, 1355, 'Manuală 6', 'RWD', 'Euro 4', 7.8, 184, 3100, '2004–2006', 66, 'Zonă amendă (0,0812 kW/kg).'],
    ['118d-122-m47', '118d 122 CP (M47)', 'M47D20', 'diesel', 1995, 90, 1385, 'Manuală 6', 'RWD', 'Euro 4', 5.6, 148, 3100, '2004–2006', 86, 'Celebrul diesel M47 cu lanț în față — mult mai fiabil decât N47 și 100% legal (0,0650)!'],
    ['120d-163-m47', '120d 163 CP (M47)', 'M47D20', 'diesel', 1995, 120, 1415, 'Manuală 6', 'RWD', 'Euro 4', 5.8, 152, 3450, '2004–2006', 84, 'M47 fiabil, dar peste limita legală (0,0848 kW/kg).'],
    ['130i-265', '130i 265 CP (6 cil.)', 'N52B30', 'benzina', 2996, 195, 1450, 'Manuală 6', 'RWD', 'Euro 4', 9.4, 221, 7800, '2005–2006', 82, '6 cilindri aspirat legendar, mult peste limită (0,1345 kW/kg).'],
  ],
  'bmw-seria-1-e87-facelift': [
    ['116i-122', '116i 122 CP', 'N43B16/B20', 'benzina', 1995, 90, 1350, 'Manuală 6', 'RWD', 'Euro 5', 6.4, 149, 3900, '2007–2011', 60, 'Legal (0,0667 kW/kg), verifică injectoarele piezo și bobinele N43.'],
    ['118i-143', '118i 143 CP', 'N43B20', 'benzina', 1995, 105, 1365, 'Manuală 6', 'RWD', 'Euro 5', 6.5, 150, 4200, '2007–2011', 60, 'Zonă amendă (0,0769 kW/kg).'],
    ['120i-170', '120i 170 CP', 'N43B20', 'benzina', 1995, 125, 1380, 'Manuală 6', 'RWD', 'Euro 5', 6.8, 156, 4600, '2007–2011', 60, 'Peste limita legală (0,0906 kW/kg).'],
    ['123d-204', '123d 204 CP Bi-Turbo', 'N47S', 'diesel', 1995, 150, 1475, 'Manuală 6', 'RWD', 'Euro 5', 5.6, 142, 5400, '2007–2011', 62, 'Peste limita legală (0,1017 kW/kg).'],
  ],
  'bmw-seria-1-f20': [
    ['116i-136', '116i 136 CP', 'N13B16', 'benzina', 1598, 100, 1365, 'Manuală 6', 'RWD', 'Euro 5', 6.0, 137, 6800, '2012–2014', 64, '100% legal (0,0733 kW/kg); motor Prince N13, verifică lanțul și consumul de ulei.'],
    ['118i-170', '118i 170 CP', 'N13B16', 'benzina', 1598, 125, 1375, 'Automată 8', 'RWD', 'Euro 5', 6.2, 140, 7400, '2012–2014', 64, 'Peste limita legală (0,0909 kW/kg).'],
    ['114d-95', '114d 95 CP', 'N47D16', 'diesel', 1598, 70, 1390, 'Manuală 6', 'RWD', 'Euro 5', 4.3, 112, 6300, '2012–2014', 68, 'Cel mai blând diesel pe F20 (0,0504 kW/kg).'],
    ['116d-116', '116d 116 CP', 'N47D20', 'diesel', 1995, 85, 1395, 'Manuală 6', 'RWD', 'Euro 5', 4.5, 116, 6800, '2012–2014', 68, 'Cel mai popular F20 în România — 100% legal (0,0609 kW/kg). Verifică lanțul N47!'],
    ['118d-143', '118d 143 CP', 'N47D20', 'diesel', 1995, 105, 1410, 'Manuală 6', 'RWD', 'Euro 5', 4.6, 119, 7300, '2012–2014', 69, 'Exact sub pragul legal (0,0745 kW/kg)!'],
    ['120d-184', '120d 184 CP', 'N47D20', 'diesel', 1995, 135, 1435, 'Automată 8', 'RWD', 'Euro 5', 4.9, 125, 8200, '2012–2014', 69, 'Peste limita legală (0,0941 kW/kg).'],
    ['m135i-320', 'M135i 320 CP (6 cil.)', 'N55B30', 'benzina', 2979, 235, 1515, 'Automată 8', 'RWD', 'Euro 5', 8.5, 175, 14800, '2012–2014', 78, 'Mult peste limita legală (0,1551 kW/kg).'],
  ],
  'bmw-seria-1-f20-facelift': [
    ['118i-136', '118i 136 CP (B38)', 'B38B15', 'benzina', 1499, 100, 1380, 'Automată 8', 'RWD', 'Euro 6', 5.7, 129, 10800, '2015–2019', 83, 'Motor nou modular B38, mult mai fiabil și 100% legal (0,0725 kW/kg).'],
    ['120i-184', '120i 184 CP (B48)', 'B48B20', 'benzina', 1998, 135, 1455, 'Automată 8', 'RWD', 'Euro 6', 6.3, 140, 12800, '2016–2019', 85, 'B48 excelent, dar peste limită (0,0928 kW/kg).'],
    ['114d-95', '114d 95 CP (B37)', 'B37D15', 'diesel', 1496, 70, 1395, 'Manuală 6', 'RWD', 'Euro 6', 4.1, 106, 9200, '2015–2019', 82, '3 cilindri B37 economic și legal (0,0502 kW/kg).'],
    ['m140i-340', 'M140i 340 CP (B58)', 'B58B30', 'benzina', 2998, 250, 1545, 'Automată 8', 'RWD', 'Euro 6', 8.6, 169, 21500, '2016–2019', 86, 'Motor B58 legendar, mult peste limită (0,1618 kW/kg).'],
  ],
  'bmw-seria-3-e46': [
    ['316i-105', '316i 105 CP (1.9)', 'M43B19', 'benzina', 1895, 77, 1360, 'Manuală 5', 'RWD', 'Euro 3', 7.8, 185, 2200, '1998–2000', 81, '8 supape simplu și fiabil, legal (0,0566 kW/kg).'],
    ['318i-118', '318i 118 CP (1.9)', 'M43B19', 'benzina', 1895, 87, 1365, 'Manuală 5', 'RWD', 'Euro 3', 7.9, 188, 2400, '1998–2000', 81, 'Clasic E46 pe benzină, 100% legal (0,0637 kW/kg).'],
    ['320d-136', '320d 136 CP (M47)', 'M47D20', 'diesel', 1951, 100, 1450, 'Manuală 5', 'RWD', 'Euro 3', 5.8, 153, 2500, '1998–2000', 79, '100% legal (0,0690 kW/kg); atenție la pompa de injecție VP44.'],
    ['320i-150', '320i 150 CP (6 cil.)', 'M52TUB20', 'benzina', 1991, 110, 1440, 'Manuală 5', 'RWD', 'Euro 3', 8.9, 213, 3200, '1998–2000', 84, '6 cilindri în linie; zonă amendă (0,0764 kW/kg).'],
    ['323i-170', '323i / 325i 170–192 CP', 'M52/M54', 'benzina', 2494, 125, 1455, 'Manuală 5', 'RWD', 'Euro 3', 9.2, 215, 4200, '1998–2000', 83, 'Peste limita legală (0,0859 kW/kg).'],
    ['330d-184', '330d 184 CP (M57)', 'M57D30', 'diesel', 2926, 135, 1595, 'Manuală 5', 'RWD', 'Euro 3', 7.0, 184, 3900, '1999–2000', 86, '6 cilindri diesel legendar, peste limită (0,0846 kW/kg).'],
  ],
  'bmw-seria-3-e46-facelift': [
    ['318i-143', '318i 143 CP', 'N42B20', 'benzina', 1995, 105, 1395, 'Manuală 5', 'RWD', 'Euro 4', 7.4, 175, 2900, '2001–2005', 66, 'Zonă amendă (0,0753 kW/kg); Valvetronic sensibil la semeringuri.'],
    ['320i-170', '320i 170 CP (6 cil.)', 'M54B22', 'benzina', 2171, 125, 1465, 'Manuală 5', 'RWD', 'Euro 4', 9.0, 213, 3900, '2001–2005', 83, '6 cilindri M54, peste limită (0,0853 kW/kg).'],
    ['325i-192', '325i 192 CP (6 cil.)', 'M54B25', 'benzina', 2494, 141, 1485, 'Manuală 5', 'RWD', 'Euro 4', 9.3, 217, 4900, '2001–2005', 83, 'Peste limita legală (0,0949 kW/kg).'],
    ['330d-204', '330d 204 CP (M57)', 'M57TUD30', 'diesel', 2993, 150, 1615, 'Manuală 6', 'RWD', 'Euro 4', 6.8, 177, 4900, '2003–2005', 86, 'Motor M57 indestructibil, peste limită (0,0929 kW/kg).'],
  ],
  'bmw-seria-3-e90': [
    ['316i-115', '316i 115 CP', 'N45B16', 'benzina', 1596, 85, 1425, 'Manuală 6', 'RWD', 'Euro 4', 7.4, 176, 3400, '2005–2007', 74, 'Cea mai blândă benzină pe E90 — 100% legală (0,0596 kW/kg).'],
    ['318i-129', '318i 129 CP', 'N46B20', 'benzina', 1995, 95, 1435, 'Manuală 6', 'RWD', 'Euro 4', 7.5, 175, 3600, '2005–2007', 66, '100% legală (0,0662 kW/kg), verifică consumul de ulei N46.'],
    ['320i-150', '320i 150 CP', 'N46B20', 'benzina', 1995, 110, 1445, 'Manuală 6', 'RWD', 'Euro 4', 7.6, 178, 3850, '2005–2007', 66, 'Zonă amendă (0,0761 kW/kg pe sedan, legală pe Touring!).'],
    ['320d-163-m47', '320d 163 CP (M47)', 'M47T2', 'diesel', 1995, 120, 1505, 'Manuală 6', 'RWD', 'Euro 4', 5.8, 153, 4400, '2005–2007', 85, 'Cel mai căutat E90 — M47 fiabil; zonă amendă (0,0797 kW/kg).'],
    ['325i-218', '325i 218 CP (N52)', 'N52B25', 'benzina', 2497, 160, 1505, 'Manuală 6', 'RWD', 'Euro 4', 8.9, 203, 5600, '2005–2007', 82, '6 cilindri aspirat, peste limită (0,1063 kW/kg).'],
    ['330d-231', '330d 231 CP (M57)', 'M57T2', 'diesel', 2993, 170, 1610, 'Automată 6', 'RWD', 'Euro 4', 6.8, 174, 5900, '2005–2007', 85, 'Peste limita legală (0,1056 kW/kg).'],
  ],
  'bmw-seria-3-e90-facelift': [
    ['316i-122', '316i 122 CP', 'N43B16', 'benzina', 1599, 90, 1430, 'Manuală 6', 'RWD', 'Euro 5', 6.4, 146, 4500, '2008–2011', 61, 'Benzină legală (0,0629 kW/kg), verifică injectoarele N43.'],
    ['318i-143', '318i 143 CP', 'N43B20', 'benzina', 1995, 105, 1435, 'Manuală 6', 'RWD', 'Euro 5', 6.5, 149, 4800, '2008–2011', 61, '100% legală (0,0732 kW/kg)!'],
    ['320i-170', '320i 170 CP', 'N43B20', 'benzina', 1995, 125, 1450, 'Manuală 6', 'RWD', 'Euro 5', 6.7, 152, 5200, '2008–2011', 61, 'Peste limita legală (0,0862 kW/kg).'],
    ['320d-163-ed', '320d EfficientDynamics 163', 'N47D20', 'diesel', 1995, 120, 1500, 'Manuală 6', 'RWD', 'Euro 5', 4.5, 109, 5400, '2010–2012', 69, 'Zonă amendă (0,0800 kW/kg); consum excelent.'],
    ['330d-245', '330d 245 CP (N57)', 'N57D30', 'diesel', 2993, 180, 1615, 'Automată 6', 'RWD', 'Euro 5', 6.4, 160, 7900, '2008–2012', 82, '6 cilindri puternic, peste limită (0,1115 kW/kg).'],
  ],
  'bmw-seria-3-f30': [
    ['316i-136', '316i 136 CP', 'N13B16', 'benzina', 1598, 100, 1460, 'Manuală 6', 'RWD', 'Euro 5', 6.0, 137, 7900, '2012–2014', 66, 'Benzină turbo 100% legală pe F30 (0,0685 kW/kg).'],
    ['320i-184', '320i 184 CP', 'N20B20', 'benzina', 1997, 135, 1500, 'Automată 8', 'RWD', 'Euro 5', 6.6, 147, 8900, '2012–2014', 68, 'Peste limită (0,0900 kW/kg); verifică lanțul de distribuție N20.'],
    ['328i-245', '328i 245 CP', 'N20B20', 'benzina', 1997, 180, 1530, 'Automată 8', 'RWD', 'Euro 5', 7.1, 154, 10500, '2012–2014', 67, 'Peste limita legală (0,1176 kW/kg).'],
    ['320d-163-ed', '320d EfficientDynamics 163', 'N47D20', 'diesel', 1995, 120, 1500, 'Automată 8', 'RWD', 'Euro 5', 4.5, 114, 8400, '2012–2014', 69, 'Zonă amendă (0,0800 kW/kg).'],
    ['330d-258', '330d 258 CP (N57)', 'N57D30', 'diesel', 2993, 190, 1615, 'Automată 8', 'RWD', 'Euro 6', 5.8, 135, 11800, '2012–2014', 82, 'Peste limita legală (0,1176 kW/kg).'],
  ],
  'bmw-seria-3-f30-facelift': [
    ['320i-184-b48', '320i 184 CP (B48)', 'B48B20', 'benzina', 1998, 135, 1525, 'Automată 8', 'RWD', 'Euro 6', 6.2, 138, 13400, '2015–2019', 85, 'B48 foarte fiabil, peste limită (0,0885 kW/kg).'],
    ['320d-163-ed-b47', '320d EfficientDynamics 163 (B47)', 'B47D20', 'diesel', 1995, 120, 1515, 'Automată 8', 'RWD', 'Euro 6', 4.4, 109, 12200, '2015–2019', 84, 'B47 fiabil; zonă amendă (0,0792 kW/kg).'],
    ['330e-252', '330e Plug-in Hybrid 252', 'B48B20', 'phev', 1998, 135, 1735, 'Automată 8', 'RWD', 'Euro 6', 2.4, 49, 13800, '2016–2019', 81, 'Motor termic 135 kW (0,0778 zonă amendă). Verifică P.2!', 185],
    ['330d-258', '330d 258 CP (N57)', 'N57D30', 'diesel', 2993, 190, 1625, 'Automată 8', 'RWD', 'Euro 6', 5.7, 134, 15800, '2015–2019', 83, 'Peste limita legală (0,1169 kW/kg).'],
  ],
  'bmw-seria-3-g20': [
    ['320i-184', '320i 184 CP', 'B48B20', 'benzina', 1998, 135, 1560, 'Automată 8', 'RWD', 'Euro 6', 6.3, 141, 21800, '2019–2021', 86, 'B48 super fiabil, peste limită (0,0865 kW/kg).'],
    ['330i-258', '330i 258 CP', 'B48B20', 'benzina', 1998, 190, 1570, 'Automată 8', 'RWD', 'Euro 6', 6.8, 148, 25500, '2019–2021', 85, 'Peste limita legală (0,1210 kW/kg).'],
    ['330e-292', '330e Plug-in Hybrid 292', 'B48B20', 'phev', 1998, 135, 1845, 'Automată 8', 'RWD', 'Euro 6', 2.0, 38, 23400, '2019–2021', 84, 'Termic 135 kW / 1.845 kg = 0,0732 kW/kg (legal în talon dacă P.2 = 135 kW!).', 215],
  ],
  'bmw-seria-5-e60': [
    ['520i-170', '520i 170 CP (6 cil.)', 'M54B22', 'benzina', 2171, 125, 1560, 'Manuală 6', 'RWD', 'Euro 4', 9.2, 219, 3900, '2003–2005', 82, '6 cilindri aspirat M54; zonă amendă (0,0801 kW/kg).'],
    ['525d-177', '525d 177 CP (M57)', 'M57D25', 'diesel', 2497, 130, 1660, 'Automată 6', 'RWD', 'Euro 4', 7.3, 189, 4300, '2004–2006', 84, '6 cilindri M57; zonă amendă (0,0783 kW/kg).'],
    ['530d-218', '530d 218 CP (M57)', 'M57D30', 'diesel', 2993, 160, 1685, 'Automată 6', 'RWD', 'Euro 4', 7.6, 198, 4800, '2003–2006', 84, 'Peste limita legală (0,0950 kW/kg).'],
    ['525i-218', '525i 218 CP (N52)', 'N52B25', 'benzina', 2497, 160, 1590, 'Automată 6', 'RWD', 'Euro 4', 9.1, 214, 4900, '2005–2006', 81, 'Peste limita legală (0,1006 kW/kg).'],
  ],
  'bmw-seria-5-f10': [
    ['523i-204', '523i 204 CP (6 cil.)', 'N53B30', 'benzina', 2996, 150, 1700, 'Automată 8', 'RWD', 'Euro 5', 8.2, 185, 8900, '2010–2011', 72, 'Peste limita legală (0,0882 kW/kg).'],
    ['520i-184', '520i 184 CP', 'N20B20', 'benzina', 1997, 135, 1685, 'Automată 8', 'RWD', 'Euro 5', 6.9, 157, 9400, '2011–2012', 68, 'Zonă amendă (0,0801 kW/kg).'],
    ['525d-204', '525d 204 CP (3.0 N57)', 'N57D30', 'diesel', 2993, 150, 1765, 'Automată 8', 'RWD', 'Euro 5', 6.4, 162, 9900, '2010–2011', 83, '6 cilindri diesel 3.0; peste limită (0,0850 kW/kg).'],
    ['530d-245', '530d 245 / 258 CP', 'N57D30', 'diesel', 2993, 180, 1790, 'Automată 8', 'RWD', 'Euro 5', 6.5, 165, 10800, '2010–2012', 83, 'Peste limita legală (0,1006 kW/kg).'],
  ],
  'bmw-seria-5-g30': [
    ['520i-184', '520i 184 CP (B48)', 'B48B20', 'benzina', 1998, 135, 1645, 'Automată 8', 'RWD', 'Euro 6', 6.6, 146, 19800, '2017–2019', 86, 'Zonă amendă (0,0821 la limită), motor B48 excelent.'],
    ['530e-252', '530e Plug-in Hybrid 252', 'B48B20', 'phev', 1998, 135, 1845, 'Automată 8', 'RWD', 'Euro 6', 2.3, 46, 20500, '2017–2019', 83, 'Motor termic 135 kW / 1.845 kg = 0,0732 kW/kg (legal în talon!).', 185],
    ['530d-265', '530d 265 CP (B57)', 'B57D30', 'diesel', 2993, 195, 1765, 'Automată 8', 'RWD', 'Euro 6', 5.9, 142, 23900, '2017–2019', 86, '6 cilindri B57 de top, peste limită (0,1105 kW/kg).'],
  ],
  'bmw-x3-f25': [
    ['xdrive20i-184', 'xDrive20i 184 CP', 'N20B20', 'benzina', 1997, 135, 1795, 'Automată 8', 'AWD', 'Euro 5', 7.9, 175, 10500, '2011–2013', 68, 'Zonă amendă (0,0752 kW/kg).'],
    ['xdrive20d-184', 'xDrive20d 184 CP (N47)', 'N47D20', 'diesel', 1995, 135, 1805, 'Automată 8', 'AWD', 'Euro 5', 5.8, 147, 10400, '2011–2013', 69, '100% legal pe X3 datorită greutății de 1.805 kg (0,0748 kW/kg)!'],
    ['xdrive30d-258', 'xDrive30d 258 CP', 'N57D30', 'diesel', 2993, 190, 1875, 'Automată 8', 'AWD', 'Euro 5', 6.5, 159, 12800, '2011–2013', 82, 'Peste limita legală (0,1013 kW/kg).'],
  ],

  // ========================= AUDI =========================
  'audi-a1-8x': [
    ['14-tfsi-122', '1.4 TFSI 122', 'CAXA', 'benzina', 1390, 90, 1185, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 134, 6500, '2010–2014', 67, 'Zonă amendă (0,0759 kW/kg); verifică lanțul EA111.'],
    ['16-tdi-90', '1.6 TDI 90', 'CAYB', 'diesel', 1598, 66, 1215, 'Manuală 5', 'FWD', 'Euro 5', 4.1, 105, 6200, '2011–2014', 80, 'Diesel economic 100% legal (0,0543 kW/kg).'],
    ['20-tdi-143', '2.0 TDI 143', 'CFHD', 'diesel', 1968, 105, 1265, 'Manuală 6', 'FWD', 'Euro 5', 4.5, 115, 7600, '2011–2014', 83, 'Rar și rapid, peste limită (0,0830 kW/kg).'],
  ],
  'audi-a1-8x-facelift': [
    ['14-tdi-90', '1.4 TDI 90', 'CUSB', 'diesel', 1422, 66, 1195, 'Manuală 5', 'FWD', 'Euro 6', 3.9, 98, 7900, '2015–2018', 80, 'Consum foarte mic Euro 6, 100% legal (0,0552 kW/kg).'],
    ['16-tdi-116', '1.6 TDI 116', 'CXMA', 'diesel', 1598, 85, 1250, 'Manuală 5', 'FWD', 'Euro 6', 4.0, 103, 8600, '2015–2018', 83, '4 cilindri diesel Euro 6, 100% legal (0,0680 kW/kg).'],
    ['14-tfsi-150-cod', '1.4 TFSI 150 COD', 'CZEA', 'benzina', 1395, 110, 1215, 'Automată S tronic', 'FWD', 'Euro 6', 5.2, 118, 9900, '2015–2018', 83, 'Peste limita legală (0,0905 kW/kg).'],
  ],
  'audi-a3-8p': [
    ['16-fsi-115', '1.6 FSI 115', 'BLF', 'benzina', 1598, 85, 1300, 'Manuală 6', 'FWD', 'Euro 4', 6.8, 162, 2900, '2003–2007', 74, '100% legal (0,0654 kW/kg).'],
    ['20-fsi-150', '2.0 FSI 150', 'BLR/BVY', 'benzina', 1984, 110, 1360, 'Manuală 6', 'FWD', 'Euro 4', 7.8, 184, 3200, '2003–2007', 73, 'Zonă amendă (0,0809 kW/kg).'],
    ['20-tdi-140', '2.0 TDI 140 PD', 'BKD/BMM', 'diesel', 1968, 103, 1410, 'Manuală 6', 'FWD', 'Euro 4', 5.6, 148, 3500, '2003–2007', 77, '100% legal pe A3 8P (0,0730 kW/kg)!'],
    ['20-tdi-170', '2.0 TDI 170 PD', 'BMN', 'diesel', 1968, 125, 1425, 'Manuală 6', 'FWD', 'Euro 4', 5.9, 156, 3900, '2006–2007', 66, 'Peste limita legală (0,0877 kW/kg).'],
    ['20-tfsi-200', '2.0 TFSI 200', 'AXX/BWA', 'benzina', 1984, 147, 1420, 'Manuală 6', 'FWD', 'Euro 4', 8.2, 195, 5200, '2004–2007', 72, 'Peste limita legală (0,1035 kW/kg).'],
  ],
  'audi-a3-8p-facelift': [
    ['12-tfsi-105', '1.2 TFSI 105', 'CBZB', 'benzina', 1197, 77, 1280, 'Manuală 6', 'FWD', 'Euro 5', 5.8, 134, 4400, '2010–2012', 66, 'Legal (0,0602 kW/kg), verifică lanțul.'],
    ['14-tfsi-125', '1.4 TFSI 125', 'CAXC', 'benzina', 1390, 92, 1320, 'Manuală 6', 'FWD', 'Euro 5', 6.2, 144, 4800, '2008–2012', 67, 'Legal (0,0697 kW/kg), verifică lanțul EA111.'],
    ['20-tdi-170-cr', '2.0 TDI 170 CR', 'CBBB/CFGB', 'diesel', 1968, 125, 1435, 'Automată S tronic', 'FWD', 'Euro 5', 5.5, 143, 6100, '2008–2012', 82, 'Common-Rail fiabil, dar peste limită (0,0871 kW/kg).'],
  ],
  'audi-a3-8v': [
    ['12-tfsi-105', '1.2 TFSI 105 / 110', 'CJZA/CYVB', 'benzina', 1197, 81, 1255, 'Manuală 6', 'FWD', 'Euro 6', 5.2, 117, 8800, '2013–2015', 84, 'Pe curea EA211, fiabil și 100% legal (0,0645 kW/kg).'],
    ['16-tdi-105', '1.6 TDI 105 / 110', 'CLHA/CRKB', 'diesel', 1598, 81, 1320, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 104, 9200, '2013–2015', 84, 'Cel mai căutat A3 8V în România — 100% legal (0,0614 kW/kg).'],
    ['14-tfsi-150-cod', '1.4 TFSI 150 COD', 'CZEA', 'benzina', 1395, 110, 1315, 'Manuală 6', 'FWD', 'Euro 6', 5.1, 117, 10200, '2014–2015', 83, 'Peste limita legală (0,0837 kW/kg).'],
    ['18-tfsi-180', '1.8 TFSI 180 S tronic', 'CJSA', 'benzina', 1798, 132, 1385, 'Automată S tronic', 'FWD', 'Euro 6', 6.1, 139, 11200, '2013–2015', 79, 'Peste limita legală (0,0953 kW/kg).'],
    ['20-tdi-184-quattro', '2.0 TDI 184 quattro S tronic', 'CUNA', 'diesel', 1968, 135, 1495, 'Automată S tronic', 'AWD', 'Euro 6', 5.1, 133, 12400, '2013–2015', 82, 'Peste limita legală (0,0903 kW/kg).'],
  ],
  'audi-a3-8v-facelift': [
    ['15-tfsi-150', '1.5 TFSI / 35 TFSI 150', 'DADA', 'benzina', 1498, 110, 1335, 'Automată S tronic', 'FWD', 'Euro 6', 5.5, 124, 13800, '2017–2020', 84, 'Peste limita legală (0,0824 kW/kg).'],
    ['20-tdi-184-quattro', '2.0 TDI 184 quattro S tronic', 'DJGA', 'diesel', 1968, 135, 1505, 'Automată S tronic', 'AWD', 'Euro 6', 5.2, 136, 15900, '2016–2020', 83, 'Peste limita legală (0,0897 kW/kg).'],
  ],
  'audi-a4-b7': [
    ['18t-163', '1.8 T 163', 'BFB', 'benzina', 1781, 120, 1465, 'Manuală 5', 'FWD', 'Euro 4', 8.4, 198, 3400, '2004–2008', 81, 'Motor turbo clasic; zonă amendă (0,0819 kW/kg).'],
    ['20-130', '2.0 20V 130', 'ALT', 'benzina', 1984, 96, 1425, 'Manuală 5', 'FWD', 'Euro 4', 8.2, 192, 2700, '2004–2008', 66, 'Legal (0,0674), dar cunoscut pentru consumul de ulei ALT.'],
    ['20-tdi-170', '2.0 TDI 170 PD', 'BRD', 'diesel', 1968, 125, 1530, 'Manuală 6', 'FWD', 'Euro 4', 6.1, 159, 3400, '2006–2008', 64, 'Zonă amendă (0,0817); injectoare Siemens sensibile.'],
    ['30-tdi-233', '3.0 V6 TDI 233 quattro', 'ASB', 'diesel', 2967, 171, 1720, 'Automată Tiptronic', 'AWD', 'Euro 4', 7.8, 206, 4600, '2006–2008', 80, 'V6 diesel solid, peste limită (0,0994 kW/kg).'],
  ],
  'audi-a4-b8': [
    ['18-tfsi-160', '1.8 TFSI 160', 'CDHB', 'benzina', 1798, 118, 1485, 'Manuală 6', 'FWD', 'Euro 5', 7.3, 169, 4900, '2008–2010', 52, 'Consum ridicat de ulei EA888 Gen2 + zonă amendă (0,0795).'],
    ['20-tdi-136', '2.0 TDIe 136', 'CAGB', 'diesel', 1968, 100, 1535, 'Manuală 6', 'FWD', 'Euro 5', 4.8, 125, 5300, '2009–2010', 84, 'Versiunea ultra-economică a lui 2.0 TDI CR, 100% legală (0,0651).'],
    ['20-tdi-170', '2.0 TDI 170', 'CAHA', 'diesel', 1968, 125, 1555, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 144, 5900, '2008–2010', 83, 'Common-Rail excelent; zonă amendă (0,0804 kW/kg).'],
    ['30-tdi-240', '3.0 V6 TDI 240 quattro', 'CAPA/CCWA', 'diesel', 2967, 176, 1730, 'Automată Tiptronic', 'AWD', 'Euro 5', 7.1, 184, 7400, '2008–2010', 82, 'Peste limita legală (0,1017 kW/kg).'],
  ],
  'audi-a4-b9': [
    ['14-tfsi-150', '1.4 TFSI 150', 'CVNA', 'benzina', 1395, 110, 1445, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 126, 11500, '2015–2018', 84, 'Pe curea EA211; zonă amendă (0,0761 pe manuală, legal pe Avant/S tronic).'],
    ['20-tdi-122', '2.0 TDI 122', 'DEUC', 'diesel', 1968, 90, 1535, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 112, 10800, '2016–2018', 85, 'Cel mai accesibil A4 B9 diesel, 100% legal (0,0586 kW/kg).'],
    ['20-tfsi-190', '2.0 TFSI 190 Ultra S tronic', 'CVKB', 'benzina', 1984, 140, 1545, 'Automată S tronic', 'FWD', 'Euro 6', 6.1, 134, 13400, '2015–2018', 83, 'Peste limita legală (0,0906 kW/kg).'],
    ['30-tdi-218', '3.0 V6 TDI 218 S tronic', 'CSWB', 'diesel', 2967, 160, 1690, 'Automată S tronic', 'FWD', 'Euro 6', 5.6, 136, 14900, '2015–2018', 81, 'Peste limita legală (0,0947 kW/kg).'],
  ],
  'audi-a5-b8': [
    ['18-tfsi-160', '1.8 TFSI 160', 'CDHB', 'benzina', 1798, 118, 1535, 'Manuală 6', 'FWD', 'Euro 5', 7.4, 169, 6400, '2007–2010', 54, 'Zonă amendă (0,0769); verifică consumul de ulei EA888.'],
    ['20-tdi-170', '2.0 TDI 170', 'CAHA', 'diesel', 1968, 125, 1610, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 144, 7200, '2008–2010', 83, 'Zonă amendă (0,0776 kW/kg); motor Common-Rail foarte solid.'],
    ['27-tdi-190', '2.7 V6 TDI 190', 'CGKA', 'diesel', 2698, 140, 1695, 'Automată Multitronic', 'FWD', 'Euro 5', 6.6, 169, 7600, '2007–2010', 74, 'Peste limită (0,0826) și atenție la cutia Multitronic.'],
    ['30-tdi-240', '3.0 V6 TDI 240 quattro', 'CAPA/CCWA', 'diesel', 2967, 176, 1755, 'Automată S tronic', 'AWD', 'Euro 5', 7.0, 179, 8900, '2007–2010', 82, 'Peste limita legală (0,1003 kW/kg).'],
  ],
  'audi-a6-c6': [
    ['20-tdi-140', '2.0 TDI 140 PD', 'BLB/BRE', 'diesel', 1968, 103, 1625, 'Manuală 6', 'FWD', 'Euro 4', 6.0, 159, 3400, '2004–2007', 74, '100% legal (0,0634 kW/kg); verifică axul pompei de ulei la BLB/BRE.'],
    ['20-tfsi-170', '2.0 TFSI 170', 'BPJ', 'benzina', 1984, 125, 1595, 'Manuală 6', 'FWD', 'Euro 4', 8.1, 192, 3700, '2005–2007', 72, 'Zonă amendă (0,0784 kW/kg).'],
    ['27-tdi-180', '2.7 V6 TDI 180', 'BPP', 'diesel', 2698, 132, 1735, 'Manuală 6', 'FWD', 'Euro 4', 7.1, 186, 4100, '2004–2007', 79, 'Zonă amendă (0,0761 kW/kg).'],
    ['30-tdi-224-233', '3.0 V6 TDI 224 / 233 quattro', 'BMK/ASB', 'diesel', 2967, 171, 1840, 'Automată Tiptronic', 'AWD', 'Euro 4', 8.2, 215, 4800, '2004–2007', 80, 'Peste limita legală (0,0929 kW/kg).'],
  ],
  'audi-a6-c7': [
    ['20-tdi-136', '2.0 TDI 136', 'CGLE', 'diesel', 1968, 100, 1660, 'Manuală 6', 'FWD', 'Euro 5', 4.9, 129, 8900, '2012–2013', 84, '100% legală pe A6 C7 (0,0602 kW/kg) și consum excelent.'],
    ['20-tdi-163', '2.0 TDI 163', 'CGLD', 'diesel', 1968, 120, 1675, 'Manuală 6', 'FWD', 'Euro 5', 5.0, 132, 9400, '2011–2013', 84, '100% legală (0,0716 kW/kg) datorită masei proprii de 1.675 kg!'],
    ['20-tfsi-180', '2.0 TFSI 180', 'CDNB', 'benzina', 1984, 132, 1645, 'Manuală 6', 'FWD', 'Euro 5', 7.2, 164, 9200, '2011–2013', 60, 'Zonă amendă (0,0802); atenție la consumul de ulei EA888.'],
    ['30-tdi-204', '3.0 V6 TDI 204', 'CLAB', 'diesel', 2967, 150, 1775, 'Automată S tronic', 'FWD', 'Euro 5', 5.8, 149, 10600, '2011–2013', 81, 'Peste limita legală (0,0845 kW/kg).'],
    ['30-tdi-245-quattro', '3.0 V6 TDI 245 quattro', 'CDUC', 'diesel', 2967, 180, 1850, 'Automată S tronic', 'AWD', 'Euro 5', 6.4, 158, 11800, '2011–2013', 81, 'Peste limita legală (0,0973 kW/kg).'],
  ],
  'audi-q3-8u': [
    ['14-tfsi-150', '1.4 TFSI 150', 'CHPB', 'benzina', 1395, 110, 1460, 'Manuală 6', 'FWD', 'Euro 5', 6.2, 137, 9400, '2013–2014', 82, 'Zonă amendă (0,0753 kW/kg).'],
    ['20-tdi-177-quattro', '2.0 TDI 177 quattro S tronic', 'CFGC', 'diesel', 1968, 130, 1660, 'Automată S tronic', 'AWD', 'Euro 5', 6.1, 156, 10800, '2011–2014', 82, 'Zonă amendă (0,0783 kW/kg).'],
    ['20-tfsi-170-quattro', '2.0 TFSI 170 quattro', 'CCZC', 'benzina', 1984, 125, 1615, 'Manuală 6', 'AWD', 'Euro 5', 7.8, 174, 9800, '2011–2014', 65, 'Zonă amendă (0,0774 kW/kg).'],
  ],
  'audi-q5-8r': [
    ['20-tdi-170-quattro', '2.0 TDI 170 quattro', 'CAHA', 'diesel', 1968, 125, 1825, 'Manuală 6', 'AWD', 'Euro 5', 6.5, 172, 9200, '2008–2011', 82, '100% legal pe Q5 datorită greutății de 1.825 kg (0,0685 kW/kg)!'],
    ['20-tfsi-211-quattro', '2.0 TFSI 211 quattro', 'CDNC', 'benzina', 1984, 155, 1820, 'Automată S tronic', 'AWD', 'Euro 5', 8.9, 197, 8900, '2008–2011', 50, 'Peste limită (0,0852) și risc major de consum ulei segmenți!'],
    ['30-tdi-240-quattro', '3.0 V6 TDI 240 quattro', 'CCWA', 'diesel', 2967, 176, 1955, 'Automată S tronic', 'AWD', 'Euro 5', 7.6, 199, 10800, '2008–2011', 81, 'Peste limita legală (0,0900 kW/kg).'],
  ],

  // ========================= MERCEDES-BENZ =========================
  'mercedes-clasa-c-w204': [
    ['c180k-156', 'C 180 Kompressor 156 CP', 'M271', 'benzina', 1796, 115, 1510, 'Manuală 6', 'RWD', 'Euro 4', 7.9, 180, 5200, '2007–2010', 76, 'Zonă amendă (0,0762 kW/kg); verifică lanțul și pinioanele M271.'],
    ['c200k-184', 'C 200 Kompressor 184 CP', 'M271', 'benzina', 1796, 135, 1525, 'Automată 5', 'RWD', 'Euro 4', 8.2, 186, 5600, '2007–2010', 76, 'Peste limita legală (0,0885 kW/kg).'],
    ['c250-cdi-204', 'C 250 CDI 204 CP', 'OM651', 'diesel', 2143, 150, 1625, 'Automată 5', 'RWD', 'Euro 5', 6.0, 153, 6600, '2008–2010', 80, 'Bi-turbo diesel, peste limită (0,0923 kW/kg).'],
    ['c320-cdi-224', 'C 320 CDI V6 224 CP', 'OM642', 'diesel', 2987, 165, 1710, 'Automată 7G-Tronic', 'RWD', 'Euro 4', 7.5, 193, 6900, '2007–2009', 82, 'V6 diesel rafinat, peste limită (0,0965 kW/kg).'],
  ],
  'mercedes-clasa-c-w204-facelift': [
    ['c180-156-cgi', 'C 180 BlueEFFICIENCY 156 CP', 'M274', 'benzina', 1595, 115, 1495, 'Automată 7G-Tronic', 'RWD', 'Euro 5', 6.5, 149, 7200, '2012–2014', 81, 'Motor 1.6 turbo rafinat; zonă amendă (0,0769 kW/kg).'],
    ['c250-cdi-204', 'C 250 CDI 204 CP', 'OM651', 'diesel', 2143, 150, 1625, 'Automată 7G-Tronic', 'RWD', 'Euro 5', 5.6, 143, 8400, '2011–2014', 83, 'Peste limita legală (0,0923 kW/kg).'],
  ],
  'mercedes-clasa-c-w205': [
    ['c160-129', 'C 160 129 CP', 'M274', 'benzina', 1595, 95, 1455, 'Manuală 6', 'RWD', 'Euro 6', 6.1, 134, 11800, '2015–2017', 83, 'Benzină 100% legală pe W205 (0,0653 kW/kg).'],
    ['c180-156', 'C 180 156 CP', 'M274', 'benzina', 1595, 115, 1495, 'Automată 7G-Tronic', 'RWD', 'Euro 6', 6.3, 139, 12800, '2014–2017', 83, 'Zonă amendă pe sedan (0,0769), legal pe T-Modell/Break!'],
    ['c200-184', 'C 200 184 CP', 'M274', 'benzina', 1991, 135, 1530, 'Automată 7G-Tronic', 'RWD', 'Euro 6', 6.7, 148, 13800, '2014–2017', 82, 'Peste limita legală (0,0882 kW/kg).'],
    ['c220d-170', 'C 220 d 170 CP', 'OM651', 'diesel', 2143, 125, 1585, 'Automată 7G-Tronic', 'RWD', 'Euro 6', 4.9, 117, 13900, '2014–2017', 85, 'Cel mai vândut W205 în România; zonă amendă (0,0789 kW/kg).'],
    ['c250d-204', 'C 250 d 204 CP', 'OM651', 'diesel', 2143, 150, 1615, 'Automată 9G-Tronic', 'RWD', 'Euro 6', 5.2, 124, 14900, '2014–2017', 84, 'Peste limita legală (0,0929 kW/kg).'],
    ['c350e-279', 'C 350 e Plug-in Hybrid', 'M274', 'phev', 1991, 155, 1780, 'Automată 7G-Tronic', 'RWD', 'Euro 6', 2.6, 54, 14200, '2015–2017', 76, 'Peste limită (0,0871 kW/kg pe motorul termic).', 205],
  ],
  'mercedes-clasa-c-w205-facelift': [
    ['c180-156-fl', 'C 180 156 CP (1.5 / 1.6)', 'M264', 'benzina', 1497, 115, 1535, 'Automată 9G-Tronic', 'RWD', 'Euro 6', 6.4, 144, 17400, '2018–2021', 84, 'Exact legal (0,0749 kW/kg) cu 9G-Tronic!'],
    ['c200-184-mhev', 'C 200 184 CP EQ Boost', 'M264', 'benzina', 1497, 135, 1565, 'Automată 9G-Tronic', 'RWD', 'Euro 6', 6.5, 146, 18900, '2018–2021', 83, 'Peste limita legală (0,0863 kW/kg).'],
    ['c180d-122-fl', 'C 180 d 122 CP (OM654)', 'OM654', 'diesel', 1597, 90, 1575, 'Automată 9G-Tronic', 'RWD', 'Euro 6', 4.7, 121, 16800, '2018–2021', 85, 'Motor nou Mercedes 1.6 OM654, 100% legal (0,0571 kW/kg).'],
    ['c300de-306', 'C 300 de Diesel PHEV 306', 'OM654', 'phev', 1950, 143, 1895, 'Automată 9G-Tronic', 'RWD', 'Euro 6', 2.0, 42, 20900, '2019–2021', 82, 'Diesel Plug-in Hybrid; zonă amendă pe termic (0,0755 kW/kg).', 225],
  ],
  'mercedes-clasa-e-w212': [
    ['e220-cdi-170', 'E 220 CDI 170 CP', 'OM651', 'diesel', 2143, 125, 1735, 'Automată 7G-Tronic', 'RWD', 'Euro 5', 5.6, 144, 7900, '2009–2012', 85, 'Cel mai căutat W212 — 100% legal datorită masei de 1.735 kg (0,0720 kW/kg)!'],
    ['e250-cdi-204', 'E 250 CDI 204 CP', 'OM651', 'diesel', 2143, 150, 1765, 'Automată 7G-Tronic', 'RWD', 'Euro 5', 5.9, 152, 8500, '2009–2012', 83, 'Peste limita legală (0,0850 kW/kg).'],
    ['e200-cgi-184', 'E 200 CGI 184 CP', 'M271', 'benzina', 1796, 135, 1645, 'Automată 7G-Tronic', 'RWD', 'Euro 5', 7.5, 169, 7800, '2009–2012', 75, 'Zonă amendă (0,0821 la limită).'],
    ['e350-cdi-231-265', 'E 350 CDI V6 231 / 265 CP', 'OM642', 'diesel', 2987, 170, 1835, 'Automată 7G-Tronic', 'RWD', 'Euro 5', 7.2, 185, 9200, '2009–2012', 83, 'V6 diesel rafinat, peste limită (0,0926 kW/kg).'],
  ],
  'mercedes-clasa-a-w177-facelift': [
    ['a180d-116-fl', 'A 180 d 116 CP (2.0 OM654q)', 'OM654q', 'diesel', 1950, 85, 1485, 'Automată 8G-DCT', 'FWD', 'Euro 6', 4.9, 128, 24900, '2023–2026', 86, 'Motor Mercedes 2.0 diesel detunat, 100% legal (0,0572 kW/kg).'],
    ['a200d-150-fl', 'A 200 d 150 CP (2.0 OM654q)', 'OM654q', 'diesel', 1950, 110, 1505, 'Automată 8G-DCT', 'FWD', 'Euro 6', 5.0, 130, 26800, '2023–2026', 86, '100% legal (0,0731 kW/kg) și foarte rapid!'],
    ['a250e-218-fl', 'A 250 e Plug-in Hybrid 218', 'M282', 'phev', 1332, 120, 1695, 'Automată 8G-DCT', 'FWD', 'Euro 6', 1.6, 28, 28500, '2023–2026', 83, 'Termic 120 kW / 1.695 kg = 0,0708 kW/kg (legal!).', 160],
  ],

  // ========================= SEAT & CUPRA =========================
  'seat-ibiza-4': [
    ['12-60-70', '1.2 12V 70', 'BZG/CGPA', 'benzina', 1198, 51, 1055, 'Manuală 5', 'FWD', 'Euro 5', 5.8, 134, 3100, '2008–2011', 80, 'Motor urban simplu și ieftin.'],
    ['12-tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 1115, 'Manuală 5', 'FWD', 'Euro 5', 5.4, 124, 3700, '2010–2011', 66, 'Dinamic și legal (0,0691 kW/kg), verifică lanțul.'],
    ['14-tdi-80', '1.4 TDI 80', 'BMS', 'diesel', 1422, 59, 1140, 'Manuală 5', 'FWD', 'Euro 4', 4.6, 119, 3250, '2008–2010', 82, 'Diesel 3 cilindri economic.'],
    ['16-tdi-105', '1.6 TDI 105', 'CAYC', 'diesel', 1598, 77, 1170, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 114, 3850, '2009–2011', 81, 'Agil și 100% legal (0,0658 kW/kg).'],
  ],
  'seat-leon-2': [
    ['14-16v-85', '1.4 16V 85', 'BXW/CGGB', 'benzina', 1390, 63, 1225, 'Manuală 5', 'FWD', 'Euro 5', 6.5, 152, 2900, '2006–2012', 84, 'Aspirat simplu, fără turbină, 100% legal (0,0514 kW/kg).'],
    ['12-tsi-105', '1.2 TSI 105', 'CBZB', 'benzina', 1197, 77, 1245, 'Manuală 6', 'FWD', 'Euro 5', 5.7, 132, 3600, '2010–2012', 65, 'Legal (0,0618 kW/kg), verifică lanțul.'],
    ['14-tsi-125', '1.4 TSI 125', 'CAXC', 'benzina', 1390, 92, 1285, 'Manuală 6', 'FWD', 'Euro 5', 6.3, 146, 3800, '2007–2012', 67, 'Legal (0,0716 kW/kg), verifică lanțul EA111.'],
    ['20-tdi-140', '2.0 TDI 140', 'BKD/CFHC', 'diesel', 1968, 103, 1380, 'Manuală 6', 'FWD', 'Euro 5', 5.2, 134, 4100, '2005–2012', 82, '100% legal (0,0746 kW/kg); caută cod CFHC Common-Rail (2010+).'],
    ['20-tdi-170-fr', '2.0 TDI 170 FR', 'CEGA', 'diesel', 1968, 125, 1415, 'Manuală 6', 'FWD', 'Euro 5', 5.6, 146, 4900, '2006–2012', 80, 'Peste limita legală (0,0883 kW/kg).'],
  ],
  'seat-arona-facelift': [
    ['10-tsi-115-dsg', '1.0 TSI 115 DSG', 'DUSA', 'benzina', 999, 85, 1240, 'Automată DSG 7', 'FWD', 'Euro 6', 5.5, 125, 16800, '2024–2026', 85, 'Versiunea revizuită de 115 CP, 100% legală (0,0685 kW/kg).'],
    ['15-tsi-150-dsg', '1.5 TSI 150 FR DSG', 'DADA/DXDB', 'benzina', 1498, 110, 1275, 'Automată DSG 7', 'FWD', 'Euro 6', 5.8, 131, 18900, '2021–2026', 84, 'Versiune sportivă FR, peste limita legală (0,0863 kW/kg).'],
  ],
};
