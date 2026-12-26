/**
 * Prag75 — Complete Real-World European/Romanian Engine Lineups (Part 2)
 * Covers: Renault, Peugeot, Citroën, Fiat, Alfa Romeo, Volvo, MINI, Toyota,
 * Hyundai, Kia, Suzuki, Mazda, Honda, Nissan, Mitsubishi, Subaru, Land Rover, Porsche, etc.
 *
 * Tuple format (keyed by exact split model slug):
 * [idSuffix, name, code, fuel, cc, kw, weightKg, transmission, drivetrain, euro, cons, co2, price2026Eur, years, rel, notes, peakKw?]
 * All prices are realistic December 2026 Romanian market averages (€).
 */
export const COMPLETE_TRIMS_PART_2 = {
  // ========================= RENAULT =========================
  'renault-clio-2': [
    ['12-8v-60', '1.2 8V 60', 'D7F', 'benzina', 1149, 43, 955, 'Manuală 5', 'FWD', 'Euro 3', 5.9, 140, 1100, '1998–2005', 84, 'Simplu și extrem de ieftin de reparat.'],
    ['14-16v-98', '1.4 16V 98', 'K4J', 'benzina', 1390, 72, 1020, 'Manuală 5', 'FWD', 'Euro 4', 6.7, 158, 1350, '2000–2005', 83, 'Agil și legal (0,0706 kW/kg).'],
    ['15-dci-82', '1.5 dCi 82', 'K9K', 'diesel', 1461, 60, 1045, 'Manuală 5', 'FWD', 'Euro 3', 4.3, 115, 1350, '2002–2005', 75, 'Consum minuscul, verifică injecția Delphi.'],
  ],
  'renault-clio-3': [
    ['14-16v-98', '1.4 16V 98', 'K4J', 'benzina', 1390, 72, 1155, 'Manuală 5', 'FWD', 'Euro 4', 6.6, 158, 2200, '2005–2008', 84, 'Aspirat 4 cilindri foarte echilibrat (0,0623 kW/kg).'],
    ['16-16v-112', '1.6 16V 112', 'K4M', 'benzina', 1598, 82, 1175, 'Manuală 5', 'FWD', 'Euro 4', 6.9, 160, 2400, '2005–2008', 85, 'Rapid, fiabil și legal (0,0698 kW/kg).'],
    ['15-dci-68', '1.5 dCi 68', 'K9K', 'diesel', 1461, 50, 1155, 'Manuală 5', 'FWD', 'Euro 4', 4.5, 118, 2000, '2005–2008', 80, 'Economic pentru oraș și navetă.'],
    ['15-dci-106', '1.5 dCi 106', 'K9K', 'diesel', 1461, 78, 1215, 'Manuală 6', 'FWD', 'Euro 4', 4.6, 121, 2500, '2005–2008', 83, '6 trepte, injecție Siemens mai fiabilă și 100% legal (0,0642 kW/kg).'],
  ],
  'renault-clio-4': [
    ['12-tce-120-edc', '1.2 TCe 120 EDC', 'H5Ft', 'benzina', 1197, 88, 1165, 'Automată EDC 6', 'FWD', 'Euro 5', 5.6, 125, 5200, '2013–2015', 56, 'Atenție: motorul 1.2 TCe H5Ft are risc de consum de ulei (0,0755 zonă amendă).'],
    ['15-dci-75', '1.5 dCi 75', 'K9K', 'diesel', 1461, 55, 1140, 'Manuală 5', 'FWD', 'Euro 5', 3.9, 95, 4500, '2012–2015', 85, 'Consum record sub 4 l/100km, 100% legal (0,0482 kW/kg).'],
    ['15-dci-90-edc', '1.5 dCi 90 EDC', 'K9K', 'diesel', 1461, 66, 1175, 'Automată EDC 6', 'FWD', 'Euro 5', 4.1, 102, 5400, '2013–2015', 83, 'Cutie automată EDC + diesel economic, 100% legal (0,0562 kW/kg).'],
  ],
  'renault-clio-4-facelift': [
    ['15-dci-75', '1.5 dCi 75', 'K9K', 'diesel', 1461, 55, 1145, 'Manuală 5', 'FWD', 'Euro 6', 3.8, 92, 5800, '2016–2019', 86, 'Euro 6 fără AdBlue, fiabil și ultra-economic.'],
    ['15-dci-90-edc', '1.5 dCi 90 EDC', 'K9K', 'diesel', 1461, 66, 1185, 'Automată EDC 6', 'FWD', 'Euro 6', 4.0, 99, 6800, '2016–2019', 84, 'Automată economică și 100% legală (0,0557 kW/kg).'],
    ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 81, 1190, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 103, 7100, '2016–2019', 85, '6 trepte, sprinten și 100% legal (0,0681 kW/kg).'],
    ['16-tce-rs-200', '1.6 TCe RS 200 EDC', 'M5Mt', 'benzina', 1618, 147, 1280, 'Automată EDC 6', 'FWD', 'Euro 6', 7.2, 135, 11900, '2016–2018', 80, 'Hot-hatch, mult peste limita legală (0,1148 kW/kg).'],
  ],
  'renault-clio-5': [
    ['10-tce-90-cvt', '1.0 TCe 90 X-Tronic CVT', 'H4D', 'benzina', 999, 67, 1185, 'Automată CVT', 'FWD', 'Euro 6', 5.8, 129, 10900, '2020–2022', 84, 'Automată lină pentru oraș, 100% legală (0,0565 kW/kg).'],
    ['13-tce-130-edc', '1.3 TCe 130 EDC', 'H5H', 'benzina', 1332, 96, 1248, 'Automată EDC 7', 'FWD', 'Euro 6', 5.8, 128, 12400, '2019–2021', 85, '4 cilindri rafinat; zonă amendă (0,0769 kW/kg).'],
    ['15-bluedci-85', '1.5 Blue dCi 85', 'K9K', 'diesel', 1461, 63, 1215, 'Manuală 6', 'FWD', 'Euro 6', 4.0, 104, 10400, '2019–2021', 85, 'Consum minuscul, 6 trepte, 100% legal (0,0519 kW/kg).'],
  ],
  'renault-megane-3': [
    ['14-tce-130', '1.4 TCe 130', 'H4J', 'benzina', 1397, 96, 1315, 'Manuală 6', 'FWD', 'Euro 5', 7.2, 153, 3900, '2009–2013', 80, '4 cilindri turbo pe lanț, legal (0,0730 kW/kg).'],
    ['15-dci-90', '1.5 dCi 90', 'K9K', 'diesel', 1461, 66, 1290, 'Manuală 5', 'FWD', 'Euro 5', 4.4, 114, 3700, '2009–2013', 85, 'Cel mai economic Megane III, 100% legal (0,0512 kW/kg).'],
    ['15-dci-110-edc', '1.5 dCi 110 EDC', 'K9K', 'diesel', 1461, 81, 1345, 'Automată EDC 6', 'FWD', 'Euro 5', 4.6, 118, 4600, '2010–2013', 82, 'Diesel automată foarte accesibilă și legală (0,0602 kW/kg).'],
    ['19-dci-131', '1.9 dCi 131', 'F9Q', 'diesel', 1870, 96, 1385, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 138, 4100, '2009–2011', 82, 'Cuplu mare și 100% legal (0,0693 kW/kg).'],
  ],
  'renault-megane-4': [
    ['16-sce-115', '1.6 SCe 115', 'H4M', 'benzina', 1598, 84, 1280, 'Manuală 5', 'FWD', 'Euro 6', 6.5, 143, 7200, '2016–2018', 87, 'Aspirat Nissan pe lanț — cel mai fiabil motor pe benzină de pe Megane IV (0,0656)!'],
    ['15-dci-90', '1.5 dCi 90', 'K9K', 'diesel', 1461, 66, 1320, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 105, 7100, '2016–2018', 86, 'Consum mic, 100% legal (0,0500 kW/kg).'],
    ['15-dci-110-edc', '1.5 dCi 110 EDC', 'K9K', 'diesel', 1461, 81, 1365, 'Automată EDC 6', 'FWD', 'Euro 6', 4.3, 108, 8400, '2016–2018', 84, 'Automată economică și 100% legală (0,0593 kW/kg).'],
    ['16-dci-130', '1.6 dCi 130', 'R9M', 'diesel', 1598, 96, 1395, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 114, 8300, '2016–2018', 82, 'Puternic, economic și legal (0,0688 kW/kg).'],
    ['16-tce-gt-205', '1.6 TCe GT 205 EDC', 'M5M', 'benzina', 1618, 151, 1465, 'Automată EDC 7', 'FWD', 'Euro 6', 6.8, 134, 11800, '2016–2018', 80, 'Direcție 4Control, peste limita legală (0,1031 kW/kg).'],
  ],
  'renault-megane-4-facelift': [
    ['16-etech-phev-160', '1.6 E-Tech Plug-in Hybrid 160', 'H4M', 'phev', 1598, 67, 1603, 'Automată Multi-mode', 'FWD', 'Euro 6', 1.8, 30, 14500, '2020–2024', 82, 'Termic 67 kW + electric (160 CP sistem) — super legal în talon (0,0418 kW/kg)!', 117],
    ['13-tce-160-edc', '1.3 TCe 160 EDC', 'H5H', 'benzina', 1332, 116, 1390, 'Automată EDC 7', 'FWD', 'Euro 6', 6.1, 136, 14200, '2020–2023', 85, 'Peste limita legală (0,0835 kW/kg).'],
  ],

  // ========================= PEUGEOT & CITROEN =========================
  'peugeot-107': [
    ['14-hdi-54', '1.4 HDi 54', 'DV4', 'diesel', 1398, 40, 920, 'Manuală 5', 'FWD', 'Euro 4', 4.1, 109, 2100, '2005–2010', 83, 'Consum ultra-mic, 100% legal (0,0435 kW/kg).'],
  ],
  'citroen-c1-1': [
    ['14-hdi-54', '1.4 HDi 54', 'DV4', 'diesel', 1398, 40, 920, 'Manuală 5', 'FWD', 'Euro 4', 4.1, 109, 2000, '2005–2010', 83, 'Consum extrem de redus, 100% legal (0,0435 kW/kg).'],
  ],
  'peugeot-108': [
    ['12-puretech-82', '1.2 PureTech 82', 'EB2', 'benzina', 1199, 60, 940, 'Manuală 5', 'FWD', 'Euro 6', 4.8, 99, 5500, '2014–2018', 60, 'Mai agil decât 1.0, dar are curea în ulei (0,0638 kW/kg).'],
  ],
  'citroen-c1': [
    ['12-puretech-82', '1.2 PureTech 82', 'EB2', 'benzina', 1199, 60, 940, 'Manuală 5', 'FWD', 'Euro 6', 4.8, 99, 5400, '2014–2018', 60, 'Mai dinamic, dar verifică cureaua în ulei (0,0638 kW/kg).'],
  ],
  'peugeot-208-1': [
    ['10-vti-68', '1.0 VTi 68', 'EB0', 'benzina', 999, 50, 1050, 'Manuală 5', 'FWD', 'Euro 5', 5.0, 104, 4100, '2012–2014', 65, 'Strict urban, consum mic (0,0476 kW/kg).'],
    ['14-vti-95', '1.4 VTi 95', 'EP3', 'benzina', 1397, 70, 1145, 'Manuală 5', 'FWD', 'Euro 5', 6.0, 129, 4300, '2012–2014', 62, '4 cilindri aspirat, legal (0,0611 kW/kg); atenție la consumul de ulei.'],
    ['14-hdi-68', '1.4 HDi 68', 'DV4', 'diesel', 1398, 50, 1125, 'Manuală 5', 'FWD', 'Euro 5', 4.0, 98, 4300, '2012–2014', 84, 'Diesel simplu și foarte rezistent (0,0444 kW/kg).'],
    ['16-ehdi-92', '1.6 e-HDi 92', 'DV6D', 'diesel', 1560, 68, 1155, 'Manuală 5', 'FWD', 'Euro 5', 4.0, 98, 4700, '2012–2014', 85, 'Cel mai bun motor pe 208 I — fiabil, economic și 100% legal (0,0589)!'],
    ['16-ehdi-115', '1.6 e-HDi 115', 'DV6C', 'diesel', 1560, 84, 1165, 'Manuală 6', 'FWD', 'Euro 5', 4.2, 99, 5100, '2012–2014', 84, '6 trepte, sprinten și 100% legal (0,0721 kW/kg)!'],
  ],
  'peugeot-208-1-facelift': [
    ['12-puretech-110-eat6', '1.2 PureTech 110 EAT6', 'EB2DT', 'benzina', 1199, 81, 1165, 'Automată EAT6', 'FWD', 'Euro 6', 5.2, 108, 6600, '2015–2019', 55, 'Automată Aisin plăcută, legală (0,0695), dar verifică cureaua în ulei!'],
    ['15-bluehdi-100', '1.5 BlueHDi 100', 'DV5RD', 'diesel', 1499, 75, 1165, 'Manuală 6', 'FWD', 'Euro 6', 3.9, 95, 6500, '2018–2019', 72, 'Euro 6d-Temp, 6 trepte, verifică lanțul de 7 mm (0,0644 kW/kg).'],
    ['16-gti-208', '1.6 THP GTi 208', 'EP6FDTX', 'benzina', 1598, 153, 1235, 'Manuală 6', 'FWD', 'Euro 6', 6.8, 125, 11200, '2015–2018', 70, 'Hot-hatch, mult peste limită (0,1239 kW/kg).'],
  ],
  'peugeot-308-2': [
    ['12-puretech-82', '1.2 PureTech 82', 'EB2', 'benzina', 1199, 60, 1165, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 114, 5400, '2014–2016', 58, 'Aspirat de bază, 100% legal (0,0515 kW/kg).'],
    ['12-puretech-130', '1.2 PureTech 130', 'EB2DTS', 'benzina', 1199, 96, 1235, 'Manuală 6', 'FWD', 'Euro 6', 5.3, 114, 6200, '2014–2016', 54, 'Zonă amendă (0,0777); verifică cureaua în ulei.'],
    ['16-hdi-92', '1.6 HDi 92', 'DV6D', 'diesel', 1560, 68, 1255, 'Manuală 5', 'FWD', 'Euro 5', 4.1, 95, 5700, '2014–2015', 86, 'Fără AdBlue, super fiabil și 100% legal (0,0542 kW/kg)!'],
    ['20-bluehdi-150', '2.0 BlueHDi 150', 'DW10FD', 'diesel', 1997, 110, 1390, 'Manuală 6', 'FWD', 'Euro 6', 4.6, 105, 6900, '2014–2016', 84, 'Motor 2.0 excelent; zonă amendă pe hatch (0,0791), legal pe SW!'],
  ],
  'peugeot-3008-2-facelift': [
    ['16-hybrid-225', '1.6 Hybrid 225 e-EAT8', 'EP6FADTX', 'phev', 1598, 133, 1835, 'Automată e-EAT8', 'FWD', 'Euro 6', 1.8, 32, 20500, '2020–2024', 79, 'Plug-in Hybrid 225 CP sistem; termic 133 kW / 1.835 kg = 0,0725 kW/kg (legal!).', 165],
    ['12-hybrid-136', '1.2 Hybrid 136 e-DCS6 (lanț)', 'EB2LTEDH2', 'hibrid', 1199, 100, 1485, 'Automată e-DCS6', 'FWD', 'Euro 6', 5.6, 127, 21900, '2023–2024', 82, 'Distribuție pe lanț! 100% legal (0,0673 kW/kg).'],
  ],
  'peugeot-508-1': [
    ['16-vti-120', '1.6 VTi 120', 'EP6C', 'benzina', 1598, 88, 1465, 'Manuală 5', 'FWD', 'Euro 5', 6.8, 149, 4300, '2011–2013', 64, 'Benzină legală (0,0601 kW/kg), verifică consumul de ulei.'],
    ['20-hdi-163-at', '2.0 HDi 163 Automată', 'DW10CTED4', 'diesel', 1997, 120, 1595, 'Automată 6 (Aisin)', 'FWD', 'Euro 5', 5.9, 149, 5400, '2011–2013', 85, 'Cutie Aisin fiabilă + 2.0 HDi robust; la limită (0,0752 zonă amendă pe sedan, legal pe SW!).'],
    ['22-hdi-204-gt', '2.2 HDi 204 GT', 'DW12C', 'diesel', 2179, 150, 1660, 'Automată 6 (Aisin)', 'FWD', 'Euro 5', 6.3, 150, 5900, '2011–2013', 83, 'Peste limita legală (0,0904 kW/kg).'],
  ],

  // ========================= TOYOTA =========================
  'toyota-yaris-2': [
    ['133-vvti-99', '1.33 Dual VVT-i 99', '1NR-FE', 'benzina', 1329, 73, 1055, 'Manuală 6', 'FWD', 'Euro 5', 5.4, 120, 3200, '2009–2011', 89, '6 trepte, motor foarte fiabil pe lanț (0,0692 kW/kg).'],
  ],
  'toyota-yaris-3': [
    ['14-d4d-90', '1.4 D-4D 90', '1ND-TV', 'diesel', 1364, 66, 1110, 'Manuală 6', 'FWD', 'Euro 5', 4.1, 104, 5900, '2011–2013', 89, 'Diesel Toyota ultra-fiabil, 6 trepte, 100% legal (0,0595 kW/kg).'],
  ],
  'toyota-yaris-3-facelift': [
    ['15-vvti-111', '1.5 Dual VVT-i 111', '2NR-FKE', 'benzina', 1496, 82, 1095, 'Manuală 6', 'FWD', 'Euro 6', 5.2, 112, 8400, '2017–2020', 93, 'Aspirat 4 cilindri super fiabil (înlocuiește 1.33) — 100% legal (0,0749 kW/kg)!'],
    ['14-d4d-90', '1.4 D-4D 90', '1ND-TV', 'diesel', 1364, 66, 1115, 'Manuală 6', 'FWD', 'Euro 6', 4.0, 99, 7400, '2014–2017', 89, 'Diesel economic și durabil (0,0592 kW/kg).'],
  ],
  'toyota-yaris-4': [
    ['15-hybrid-130', '1.5 Hybrid 130 e-CVT', 'M15A-FXE', 'hibrid', 1490, 68, 1185, 'Automată e-CVT', 'FWD', 'Euro 6', 4.2, 96, 20900, '2024–2026', 95, 'Versiunea Hybrid 130 (2024+), motor termic 68 kW P.2 (0,0574 kW/kg)!', 96],
  ],
  'toyota-auris-2': [
    ['16-valvematic-132', '1.6 Valvematic 132', '1ZR-FAE', 'benzina', 1598, 97, 1305, 'Manuală 6', 'FWD', 'Euro 5', 6.3, 138, 7600, '2013–2014', 92, 'Benzină aspirată Toyota extrem de fiabilă, 100% legală (0,0743 kW/kg).'],
    ['14-d4d-90', '1.4 D-4D 90', '1ND-TV', 'diesel', 1364, 66, 1325, 'Manuală 6', 'FWD', 'Euro 5', 4.3, 109, 7200, '2013–2014', 90, 'Diesel super economic și rezistent (0,0498 kW/kg).'],
    ['20-d4d-124', '2.0 D-4D 124', '1AD-FTV', 'diesel', 1998, 91, 1410, 'Manuală 6', 'FWD', 'Euro 5', 4.8, 115, 7600, '2013–2014', 87, 'Diesel de autostradă, 100% legal (0,0645 kW/kg).'],
  ],
  'toyota-auris-2-facelift': [
    ['16-valvematic-132', '1.6 Valvematic 132', '1ZR-FAE', 'benzina', 1598, 97, 1310, 'Manuală 6', 'FWD', 'Euro 6', 6.2, 140, 9200, '2015–2018', 92, 'Aspirat pe lanț fără turbină, 100% legal (0,0740 kW/kg).'],
    ['14-d4d-90', '1.4 D-4D 90', '1ND-TV', 'diesel', 1364, 66, 1330, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 104, 8600, '2015–2018', 90, 'Diesel economic și simplu (0,0496 kW/kg).'],
    ['16-d4d-112', '1.6 D-4D 112', '1WW (BMW)', 'diesel', 1598, 82, 1370, 'Manuală 6', 'FWD', 'Euro 6', 4.3, 108, 8800, '2015–2018', 78, 'Motor diesel BMW N47 1.6, legal (0,0599 kW/kg).'],
  ],
  'toyota-corolla-12': [
    ['12-turbo-116', '1.2 Turbo 116', '8NR-FTS', 'benzina', 1197, 85, 1320, 'Manuală 6', 'FWD', 'Euro 6', 5.8, 130, 14200, '2019–2022', 88, 'Turbo 4 cilindri pe hatchback/TS, 100% legal (0,0644 kW/kg).'],
    ['16-valvematic-132', '1.6 Valvematic 132 Sedan', '1ZR-FAE', 'benzina', 1598, 97, 1335, 'Manuală 6', 'FWD', 'Euro 6', 6.3, 139, 14500, '2019–2020', 93, 'Aspirat clasic Toyota pe Sedan, 100% legal (0,0727 kW/kg).'],
    ['20-hybrid-184', '2.0 Hybrid 184 e-CVT', 'M20A-FXS', 'hibrid', 1987, 112, 1460, 'Automată e-CVT', 'FWD', 'Euro 6', 4.5, 102, 18900, '2019–2022', 94, 'Termic 112 kW / 1.460 kg = 0,0767 (zonă amendă pe hatch, legal pe Touring Sports!).', 135],
  ],
  'toyota-avensis-t27-facelift': [
    ['16-d4d-112', '1.6 D-4D 112', '1WW', 'diesel', 1598, 82, 1515, 'Manuală 6', 'FWD', 'Euro 6', 4.5, 114, 7900, '2015–2018', 79, 'Diesel economic pe Avensis FL, 100% legal (0,0541 kW/kg).'],
    ['20-d4d-143', '2.0 D-4D 143', '2WW (BMW)', 'diesel', 1995, 105, 1560, 'Manuală 6', 'FWD', 'Euro 6', 4.8, 120, 8600, '2015–2018', 81, 'Motor 2.0 diesel Euro 6, 100% legal (0,0673 kW/kg).'],
  ],

  // ========================= HYUNDAI & KIA =========================
  'hyundai-i10-2': [
    ['10-lpg-67', '1.0 MPi GPL 67', 'G3LA', 'gpl', 998, 49, 1015, 'Manuală 5', 'FWD', 'Euro 6', 6.5, 104, 5200, '2014–2019', 88, 'GPL din fabrică, costuri minuscule în oraș.'],
    ['12-87-at', '1.2 MPi 87 Automată', 'G4LA', 'benzina', 1248, 64, 1015, 'Automată 4', 'FWD', 'Euro 6', 6.4, 142, 6200, '2014–2019', 88, 'Automată clasică fiabilă pe 4 cilindri, legală (0,0631 kW/kg).'],
  ],
  'hyundai-i10-3': [
    ['10-tgdi-100-nline', '1.0 T-GDi 100 N Line', 'G3LC', 'benzina', 998, 74, 1065, 'Manuală 5', 'FWD', 'Euro 6', 5.4, 123, 13500, '2020–2026', 86, 'Versiunea sportivă N Line, încă 100% legală (0,0695 kW/kg)!'],
    ['12-84-amt', '1.2 MPi 84 Automată AMT', 'G4LF', 'benzina', 1197, 62, 1030, 'Automată AMT 5', 'FWD', 'Euro 6', 5.5, 125, 12400, '2020–2026', 86, 'Opțiunea fără pedală de ambreiaj pentru oraș (0,0602 kW/kg).'],
  ],
  'hyundai-i20-2-facelift': [
    ['10-tgdi-100-7dct', '1.0 T-GDi 100 7DCT', 'G3LC', 'benzina', 998, 74, 1145, 'Automată 7DCT', 'FWD', 'Euro 6', 5.5, 121, 8600, '2018–2020', 83, 'Automată rapidă cu 7 trepte, 100% legală (0,0646 kW/kg).'],
    ['10-tgdi-120', '1.0 T-GDi 120', 'G3LC', 'benzina', 998, 88, 1135, 'Manuală 6', 'FWD', 'Euro 6', 5.5, 124, 8300, '2018–2020', 84, 'Zonă amendă (0,0775 kW/kg).'],
  ],
  'hyundai-i30-2': [
    ['16-gdi-135', '1.6 GDi 135', 'G4FD', 'benzina', 1591, 99, 1300, 'Manuală 6', 'FWD', 'Euro 5', 6.5, 145, 5100, '2012–2014', 84, 'Zonă amendă (0,0762 kW/kg pe hatch, legal pe Wagon!).'],
    ['14-crdi-90', '1.4 CRDi 90', 'D4FC', 'diesel', 1396, 66, 1345, 'Manuală 6', 'FWD', 'Euro 5', 4.5, 115, 4800, '2012–2014', 86, 'Diesel pe lanț foarte rezistent (0,0491 kW/kg).'],
    ['16-crdi-128', '1.6 CRDi 128', 'D4FB', 'diesel', 1582, 94, 1365, 'Manuală 6', 'FWD', 'Euro 5', 4.7, 119, 5300, '2012–2014', 88, 'Foarte fiabil, cuplu excelent și 100% legal (0,0689 kW/kg).'],
  ],
  'hyundai-i30': [
    ['14-mpi-100', '1.4 MPi 100', 'G4LC', 'benzina', 1368, 73, 1265, 'Manuală 6', 'FWD', 'Euro 6', 6.2, 136, 9200, '2017–2019', 90, '4 cilindri aspirat super fiabil, 100% legal (0,0577 kW/kg).'],
    ['14-tgdi-140', '1.4 T-GDi 140', 'G4LD', 'benzina', 1353, 103, 1315, 'Manuală 6', 'FWD', 'Euro 6', 6.1, 135, 10600, '2017–2019', 86, 'Zonă amendă (0,0783 pe hatch, legal pe Wagon/7DCT!).'],
    ['16-crdi-136-7dct', '1.6 CRDi 136 7DCT', 'D4FB', 'diesel', 1582, 100, 1405, 'Automată 7DCT', 'FWD', 'Euro 6', 4.7, 119, 10900, '2017–2019', 87, 'Diesel automată fiabilă și 100% legală (0,0712 kW/kg)!'],
    ['20-tgdi-n-275', '2.0 T-GDi N Performance 275', 'G4KH', 'benzina', 1998, 202, 1504, 'Manuală 6', 'FWD', 'Euro 6', 8.5, 178, 19800, '2017–2019', 85, 'Hot-hatch, mult peste limita legală (0,1343 kW/kg).'],
  ],
  'kia-ceed-2': [
    ['16-gdi-135', '1.6 GDi 135', 'G4FD', 'benzina', 1591, 99, 1300, 'Manuală 6', 'FWD', 'Euro 5', 6.5, 145, 5100, '2012–2014', 84, 'Zonă amendă (0,0762 kW/kg).'],
    ['14-crdi-90', '1.4 CRDi 90', 'D4FC', 'diesel', 1396, 66, 1345, 'Manuală 6', 'FWD', 'Euro 5', 4.5, 114, 4800, '2012–2014', 86, 'Diesel pe lanț durabil (0,0491 kW/kg).'],
    ['16-crdi-110', '1.6 CRDi 110', 'D4FB', 'diesel', 1582, 81, 1360, 'Manuală 6', 'FWD', 'Euro 5', 4.5, 114, 5200, '2012–2014', 88, 'Fiabil și economic, 100% legal (0,0596 kW/kg).'],
  ],
  'kia-ceed-2-facelift': [
    ['10-tgdi-120', '1.0 T-GDi 120', 'G3LC', 'benzina', 998, 88, 1295, 'Manuală 6', 'FWD', 'Euro 6', 5.6, 120, 6400, '2015–2018', 84, 'Turbo introdus pe facelift, 100% legal (0,0680 kW/kg).'],
    ['16-crdi-136-7dct', '1.6 CRDi 136 7DCT', 'D4FB', 'diesel', 1582, 100, 1405, 'Automată 7DCT', 'FWD', 'Euro 6', 4.6, 115, 7400, '2015–2018', 87, 'Diesel automată foarte reușită și 100% legală (0,0712 kW/kg).'],
  ],
  'kia-rio-4': [
    ['10-tgdi-120-7dct', '1.0 T-GDi 120 7DCT', 'G3LC', 'benzina', 998, 88, 1185, 'Automată 7DCT', 'FWD', 'Euro 6', 5.5, 122, 10500, '2018–2023', 84, 'Rapid și automată, 100% legal (0,0743 kW/kg)!'],
    ['14-crdi-90', '1.4 CRDi 90', 'D4FC', 'diesel', 1396, 66, 1220, 'Manuală 6', 'FWD', 'Euro 6', 4.1, 98, 8600, '2017–2018', 86, 'Diesel pe lanț rar, dar foarte economic (0,0541 kW/kg).'],
  ],

  // ========================= VOLVO, FIAT, MAZDA, HONDA, NISSAN, SUZUKI =========================
  'volvo-s60-2': [
    ['t3-150', 'T3 150 CP (1.6 Turbo)', 'B4164T3', 'benzina', 1596, 110, 1525, 'Manuală 6', 'FWD', 'Euro 5', 6.9, 154, 6900, '2010–2012', 75, 'Benzină 100% legală (0,0721 kW/kg).'],
    ['d3-163-5cil', 'D3 163 CP (2.0 5 cil.)', 'D5204T2', 'diesel', 1984, 120, 1595, 'Automată 6', 'FWD', 'Euro 5', 5.8, 149, 7600, '2010–2012', 88, 'Celebrul motor Volvo 5 cilindri! Zonă amendă (0,0752 kW/kg).'],
    ['d5-205-215', 'D5 205 / 215 CP (2.4 5 cil.)', 'D5244T10', 'diesel', 2400, 158, 1650, 'Automată 6', 'FWD', 'Euro 5', 6.4, 166, 8400, '2010–2012', 87, '5 cilindri de top, peste limita legală (0,0958 kW/kg).'],
  ],
  'fiat-tipo': [
    ['14-tjet-120', '1.4 T-Jet 120 (GPL)', '198A4000', 'benzina', 1368, 88, 1280, 'Manuală 6', 'FWD', 'Euro 6', 6.8, 139, 6800, '2016–2020', 87, 'Motorul 1.4 T-Jet super fiabil și ideal pentru GPL — 100% legal (0,0688 kW/kg)!'],
    ['13-multijet-95', '1.3 MultiJet 95', '55266963', 'diesel', 1248, 70, 1285, 'Manuală 5', 'FWD', 'Euro 6', 4.3, 108, 6500, '2016–2020', 84, 'Consum minim, taxe mici, 100% legal (0,0545 kW/kg).'],
    ['16-multijet-120-dct', '1.6 MultiJet 120 DCT', '55260384', 'diesel', 1598, 88, 1365, 'Automată DCT 6', 'FWD', 'Euro 6', 4.6, 115, 7600, '2017–2020', 83, 'Diesel automată economică și 100% legală (0,0645 kW/kg).'],
  ],
  'fiat-tipo-facelift': [
    ['15-hybrid-130-dct', '1.5 Hybrid 130 DCT', '46347812', 'hibrid', 1469, 96, 1415, 'Automată DCT 7', 'FWD', 'Euro 6', 5.4, 122, 13900, '2022–2026', 84, 'Mild-hybrid 48V automată, 100% legală (0,0678 kW/kg).'],
    ['13-multijet-95-fl', '1.3 MultiJet 95', '46345266', 'diesel', 1248, 70, 1315, 'Manuală 5', 'FWD', 'Euro 6', 4.4, 114, 11400, '2021–2023', 84, 'Diesel economic Euro 6d (0,0532 kW/kg).'],
  ],
  'mazda-6-gj': [
    ['22-skyactivd-150', '2.2 Skyactiv-D 150', 'SH-VPTS', 'diesel', 2191, 110, 1495, 'Manuală 6', 'FWD', 'Euro 6', 4.9, 119, 8600, '2013–2017', 62, 'Legal (0,0736), dar verifică atent șaibele injectoarelor și axul cu came pe 2.2D!'],
    ['22-skyactivd-175', '2.2 Skyactiv-D 175 AT6', 'SH-VPTS', 'diesel', 2191, 129, 1525, 'Automată 6', 'FWD', 'Euro 6', 5.5, 129, 9400, '2013–2017', 61, 'Peste limita legală (0,0846 kW/kg).'],
    ['25-skyactivg-192', '2.5 Skyactiv-G 192 AT6', 'PY-VPR', 'benzina', 2488, 141, 1475, 'Automată 6', 'FWD', 'Euro 6', 7.3, 148, 11900, '2013–2017', 93, 'Aspirat super fiabil, dar peste limită (0,0956 kW/kg).'],
  ],
  'mazda-6-gj-facelift': [
    ['25-skyactivg-194', '2.5 Skyactiv-G 194 AT6', 'PY-VPS', 'benzina', 2488, 143, 1530, 'Automată 6', 'FWD', 'Euro 6', 7.4, 156, 17500, '2018–2023', 94, 'Aspirat rafinat, peste limita legală (0,0935 kW/kg).'],
    ['22-skyactivd-184', '2.2 Skyactiv-D 184 AT6', 'SH-VPTR', 'diesel', 2191, 135, 1595, 'Automată 6', 'FWD', 'Euro 6', 5.6, 145, 14800, '2018–2021', 70, 'Peste limita legală (0,0846 kW/kg).'],
  ],
  'mazda-cx-5-1': [
    ['20-skyactivg-160-awd', '2.0 Skyactiv-G 160 AWD AT6', 'PE-VPS', 'benzina', 1998, 118, 1545, 'Automată 6', 'AWD', 'Euro 6', 7.4, 155, 10800, '2012–2017', 93, 'Benzină aspirată 4x4 foarte fiabilă; zonă amendă (0,0764 kW/kg).'],
    ['22-skyactivd-175-awd', '2.2 Skyactiv-D 175 AWD AT6', 'SH-VPTS', 'diesel', 2191, 129, 1615, 'Automată 6', 'AWD', 'Euro 6', 6.1, 144, 9800, '2012–2017', 62, 'Zonă amendă (0,0799 kW/kg); preferă benzina pe CX-5!'],
  ],
  'honda-civic-8': [
    ['14-idsi-83', '1.4 i-DSI 83', 'L13A7', 'benzina', 1339, 61, 1235, 'Manuală 6', 'FWD', 'Euro 4', 6.1, 139, 3200, '2006–2008', 92, 'Extrem de fiabil pe lanț, 100% legal (0,0494 kW/kg).'],
    ['20-type-r-201', '2.0 i-VTEC Type R 201 (FN2)', 'K20Z4', 'benzina', 1998, 148, 1338, 'Manuală 6', 'FWD', 'Euro 4', 9.2, 215, 8900, '2007–2010', 90, 'Aspirat legendar 8.000 rpm, mult peste limită (0,1106 kW/kg).'],
  ],
  'nissan-qashqai-j11': [
    ['12-digt-115', '1.2 DIG-T 115', 'HRA2DDT', 'benzina', 1197, 85, 1360, 'Manuală 6', 'FWD', 'Euro 6', 6.1, 129, 8600, '2014–2016', 56, 'Legal (0,0625), dar același bloc 1.2 TCe cu risc de consum ulei!'],
    ['16-digt-163', '1.6 DIG-T 163', 'MR16DDT', 'benzina', 1618, 120, 1415, 'Manuală 6', 'FWD', 'Euro 6', 6.4, 134, 9800, '2015–2016', 84, 'Mult mai fiabil decât 1.2 DIG-T, dar peste limită (0,0848 kW/kg).'],
    ['15-dci-110', '1.5 dCi 110', 'K9K', 'diesel', 1461, 81, 1415, 'Manuală 6', 'FWD', 'Euro 6', 4.4, 99, 9200, '2014–2016', 86, 'Cel mai căutat motor pe Qashqai J11 — 100% legal (0,0572 kW/kg)!'],
  ],
  'nissan-juke-1': [
    ['12-digt-115', '1.2 DIG-T 115', 'HRA2DDT', 'benzina', 1197, 85, 1236, 'Manuală 6', 'FWD', 'Euro 6', 6.0, 128, 6200, '2014–2019', 56, 'Legal (0,0688), dar atenție la consumul de ulei 1.2 DIG-T.'],
    ['16-94', '1.6 94 CP', 'HR16DE', 'benzina', 1598, 69, 1205, 'Manuală 5', 'FWD', 'Euro 5', 6.3, 138, 5600, '2013–2018', 90, 'Aspirat Nissan foarte fiabil și 100% legal (0,0573 kW/kg).'],
    ['16-digt-190', '1.6 DIG-T 190', 'MR16DDT', 'benzina', 1618, 140, 1315, 'Manuală 6', 'FWD', 'Euro 5', 7.4, 159, 7600, '2010–2018', 82, 'Peste limita legală (0,1065 kW/kg).'],
  ],
  'suzuki-vitara': [
    ['16-ddis-120-4x4', '1.6 DDiS 120 AllGrip 4x4', 'D16AA', 'diesel', 1598, 88, 1370, 'Manuală 6', 'AWD', 'Euro 6', 4.6, 111, 10800, '2015–2017', 86, 'Diesel Fiat 1.6 MultiJet foarte economic și 100% legal (0,0642 kW/kg).'],
    ['16-vvt-120-at', '1.6 VVT 120 Automată', 'M16A', 'benzina', 1586, 88, 1195, 'Automată 6 (Aisin)', 'FWD', 'Euro 6', 6.1, 127, 11400, '2015–2017', 93, 'Aspirat + automată clasică Aisin, 100% legală (0,0736 kW/kg)!'],
  ],
  'suzuki-s-cross-2': [
    ['10-boosterjet-112', '1.0 BoosterJet 112', 'K10C', 'benzina', 998, 82, 1175, 'Manuală 5', 'FWD', 'Euro 6', 5.5, 113, 9800, '2016–2020', 87, 'Turbo Suzuki fiabil, 100% legal (0,0698 kW/kg).'],
    ['16-ddis-120-4x4', '1.6 DDiS 120 AllGrip', 'D16AA', 'diesel', 1598, 88, 1355, 'Manuală 6', 'AWD', 'Euro 6', 4.6, 114, 9600, '2013–2018', 86, 'Diesel economic cu 4x4, 100% legal (0,0649 kW/kg).'],
    ['14-boosterjet-140', '1.4 BoosterJet 140', 'K14C', 'benzina', 1373, 103, 1245, 'Manuală 6', 'FWD', 'Euro 6', 5.9, 127, 12400, '2016–2020', 90, 'Peste limita legală (0,0827 kW/kg).'],
  ],
  'land-rover-evoque-1': [
    ['22-sd4-190-4x4', '2.2 SD4 190 4x4', 'DW12', 'diesel', 2179, 140, 1745, 'Automată 6', 'AWD', 'Euro 5', 6.8, 174, 11800, '2011–2014', 80, 'Motor 2.2 PSA fiabil; zonă amendă (0,0802 kW/kg).'],
    ['22-ed4-150-2wd', '2.2 eD4 150 2WD', 'DW12', 'diesel', 2179, 110, 1640, 'Manuală 6', 'FWD', 'Euro 5', 5.5, 133, 10600, '2012–2014', 82, 'Tracțiune față, consum mai mic, 100% legal (0,0671 kW/kg).'],
    ['20-si4-240-4x4', '2.0 Si4 240 4x4', 'EcoBoost', 'benzina', 1999, 177, 1690, 'Automată 6', 'AWD', 'Euro 5', 9.2, 199, 12200, '2011–2014', 72, 'Peste limita legală (0,1047 kW/kg).'],
  ],
  'porsche-taycan-facelift': [
    ['taycan-4s-fl', 'Taycan 4S (598 CP vârf · P.2 190 kW)', 'J1-FL', 'electric', 0, 190, 2170, 'Automată 2', 'AWD', 'Electric', 18.8, 0, 92000, '2024–2026', 84, 'Peste limita legală chiar și pe P.2 (0,0876 kW/kg).', 440],
  ],
  'daewoo-nubira-2': [
    ['20-16v-133', '2.0 16V 133', 'X20SED', 'benzina', 1998, 98, 1265, 'Manuală 5', 'FWD', 'Euro 3', 8.6, 205, 1250, '1999–2004', 76, 'Zonă amendă (0,0775 kW/kg).'],
  ],
};
