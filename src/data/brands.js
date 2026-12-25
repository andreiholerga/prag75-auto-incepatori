/**
 * Prag75 — Catalog mărci auto și țări de origine (54 mărci, 12 țări)
 * Acoperă întreaga piață din România: mașini vechi, accesibile, de volum, premium, electrice și sport/exotice.
 */

export const BRANDS = [
  {
    slug: 'dacia',
    name: 'Dacia',
    country: 'România',
    countryCode: 'RO',
    founded: 1966,
    segment: 'Accesibil / Volum',
    description:
      'Cea mai cumpărată marcă din România. Întreținere foarte ieftină, versiuni cu GPL din fabrică și aproape toate motoarele sunt legale pentru șoferii începători.'
  },
  {
    slug: 'volkswagen',
    name: 'Volkswagen',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1937,
    segment: 'Volum / Referință',
    description:
      'Liderul pieței second-hand din România. Piese pe toate drumurile, confort solid și o mulțime de motoare 1.0–1.6 pe benzină și diesel care respectă limita de putere.'
  },
  {
    slug: 'skoda',
    name: 'Škoda',
    country: 'Cehia',
    countryCode: 'CZ',
    founded: 1895,
    segment: 'Practic / Familie',
    description:
      'Mecanică Volkswagen într-un pachet mai spațios și mai accesibil. Fabia, Octavia și Kamiq sunt printre cele mai sigure pariuri pentru prima mașină.'
  },
  {
    slug: 'opel',
    name: 'Opel',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1862,
    segment: 'Accesibil / Volum',
    description:
      'Prețuri prietenoase la achiziție și piese ușor de găsit. Corsa și Astra sunt prezente în toate bugetele, de la 2.000 € până la modele aproape noi.'
  },
  {
    slug: 'ford',
    name: 'Ford',
    country: 'SUA',
    countryCode: 'US',
    founded: 1903,
    segment: 'Volum / Dinamic',
    description:
      'Direcție precisă și stabilitate foarte bună în curbe. Fiesta, Focus și Puma fabricat la Craiova oferă multe variante economice și legale pentru începători.'
  },
  {
    slug: 'bmw',
    name: 'BMW',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1916,
    segment: 'Premium',
    description:
      'Marcă premium foarte populară în România. Versiunile de intrare (114i, 116d, 316d, 318d, X1 sDrive16d) sunt legale datorită greutății, însă 20d/30i depășesc limita.'
  },
  {
    slug: 'audi',
    name: 'Audi',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1909,
    segment: 'Premium',
    description:
      'Interior bine finisat și motoare din grupul VW (1.0 TFSI, 1.6 TDI, 2.0 TDI 136/143) care le permit începătorilor să conducă legal un model premium.'
  },
  {
    slug: 'mercedes-benz',
    name: 'Mercedes-Benz',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1926,
    segment: 'Premium',
    description:
      'Confort, siguranță și imagine premium. Versiunile 160, 180 și 180 d de pe Clasa A, B, C și GLA rămân confortabil sub pragul pentru începători.'
  },
  {
    slug: 'smart',
    name: 'Smart',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1994,
    segment: 'Urban / Mini',
    description:
      'Mașini ultra-scurte care se parchează aproape oriunde în oraș. Motoarele mici pe benzină și versiunile electrice EQ sunt 100% legale.'
  },
  {
    slug: 'renault',
    name: 'Renault',
    country: 'Franța',
    countryCode: 'FR',
    founded: 1899,
    segment: 'Volum',
    description:
      'Foarte răspândit pe piața din România, renumit pentru dieselul economic 1.5 dCi, versiunile GPL și confortul bun al suspensiei pe drumuri denivelate.'
  },
  {
    slug: 'peugeot',
    name: 'Peugeot',
    country: 'Franța',
    countryCode: 'FR',
    founded: 1810,
    segment: 'Volum / Design',
    description:
      'Design modern, interior atractiv și motoare diesel BlueHDi sau electrice e-208/e-2008 care se încadrează ușor în limita legală.'
  },
  {
    slug: 'citroen',
    name: 'Citroën',
    country: 'Franța',
    countryCode: 'FR',
    founded: 1919,
    segment: 'Confort / Volum',
    description:
      'Axat pe confort și costuri mici de achiziție. C3, C4 și C3 Aircross sunt ușor de condus în oraș și au aproape toate versiunile legale.'
  },
  {
    slug: 'seat',
    name: 'SEAT',
    country: 'Spania',
    countryCode: 'ES',
    founded: 1950,
    segment: 'Volum / Tineresc',
    description:
      'Mecanică Volkswagen cu un stil mai sportiv și prețuri adesea mai mici decât pe Golf sau Polo. Ibiza, Leon și Arona sunt alegeri excelente la început.'
  },
  {
    slug: 'cupra',
    name: 'Cupra',
    country: 'Spania',
    countryCode: 'ES',
    founded: 2018,
    segment: 'Sport / Stil',
    description:
      'Divizia sportivă desprinsă din SEAT. Chiar dacă majoritatea versiunilor VZ depășesc limita, motoarele 1.5 TSI 150 CP pe Formentor rămân aproape de prag.'
  },
  {
    slug: 'fiat',
    name: 'Fiat',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1899,
    segment: 'Urban / Accesibil',
    description:
      'Specialiști în mașini mici de oraș cu piese ieftine. Fiat 500, Panda, Punto și Tipo sunt ușor de manevrat și au întreținere simplă.'
  },
  {
    slug: 'alfa-romeo',
    name: 'Alfa Romeo',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1910,
    segment: 'Stil / Dinamic',
    description:
      'Design italian expresiv și plăcere la condus. Versiunile de intrare de pe MiTo, Giulietta (1.4 TB 105/120, 1.6 JTDM) și Tonale hibrid intră legal.'
  },
  {
    slug: 'volvo',
    name: 'Volvo',
    country: 'Suedia',
    countryCode: 'SE',
    founded: 1927,
    segment: 'Premium / Siguranță',
    description:
      'Recunoscut pentru cel mai înalt nivel de siguranță. Datorită caroseriilor solide, versiunile D2, T2 și D3 de pe V40, S60 și XC40 sunt legale.'
  },
  {
    slug: 'mini',
    name: 'MINI',
    country: 'Marea Britanie',
    countryCode: 'GB',
    founded: 1959,
    segment: 'Premium Urban',
    description:
      'Stil inconfundabil și dimensiuni compacte. Versiunile One și One D sunt perfecte pentru începători, în timp ce Cooper S depășește clar pragul.'
  },
  {
    slug: 'jeep',
    name: 'Jeep',
    country: 'SUA',
    countryCode: 'US',
    founded: 1941,
    segment: 'SUV / Stil',
    description:
      'Aspect robust de SUV și poziție înaltă la volan. Renegade și Compass cu motoare 1.6 diesel sau 1.0/1.5 benzină respectă limita legală.'
  },
  {
    slug: 'chevrolet',
    name: 'Chevrolet',
    country: 'SUA',
    countryCode: 'US',
    founded: 1911,
    segment: 'SH / Accesibil',
    description:
      'O opțiune foarte accesibilă pe piața second-hand din România. Spark, Aveo și Cruze oferă prețuri mici de intrare și motoare aspirate simple.'
  },
  {
    slug: 'toyota',
    name: 'Toyota',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1937,
    segment: 'Fiabilitate / Hibrid',
    description:
      'Etalonul fiabilității și al hibrizilor fără bătăi de cap. Cutia automată e-CVT și consumul redus în oraș fac din Yaris și Corolla favoritele începătorilor.'
  },
  {
    slug: 'hyundai',
    name: 'Hyundai',
    country: 'Coreea de Sud',
    countryCode: 'KR',
    founded: 1967,
    segment: 'Volum / Fiabil',
    description:
      'Dotări bogate, garanție lungă și motoare simple pe benzină aspirată (1.2 MPi, 1.5 DPi) foarte ușor de întreținut pe termen lung.'
  },
  {
    slug: 'kia',
    name: 'Kia',
    country: 'Coreea de Sud',
    countryCode: 'KR',
    founded: 1944,
    segment: 'Volum / Modern',
    description:
      'Design atrăgător, garanție de până la 7 ani și o gamă completă de la micul Picanto până la Ceed, Stonic, Niro și Sportage.'
  },
  {
    slug: 'suzuki',
    name: 'Suzuki',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1909,
    segment: 'Compact / Fiabil',
    description:
      'Mașini ușoare, simple mecanic și extrem de rezistente. Swift, Ignis, Vitara și S-Cross consumă puțin și țin foarte bine la preț.'
  },
  {
    slug: 'mazda',
    name: 'Mazda',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1920,
    segment: 'Semi-premium / Fiabil',
    description:
      'Motoare pe benzină fără turbină (Skyactiv-G) renumite pentru longevitate, interior elegant și cutii manuale foarte plăcute.'
  },
  {
    slug: 'honda',
    name: 'Honda',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1948,
    segment: 'Fiabilitate / Tehnic',
    description:
      'Inginerie japoneză curată și spațiu interior surprinzător. Jazz și Civic oferă fiabilitate excelentă și versiuni economice sub limita legală.'
  },
  {
    slug: 'nissan',
    name: 'Nissan',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1933,
    segment: 'Crossover / Volum',
    description:
      'Creatorul segmentului crossover modern prin Qashqai și Juke, cu motoare economice din alianța Renault-Nissan și poziție comodă la volan.'
  },
  {
    slug: 'mitsubishi',
    name: 'Mitsubishi',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1917,
    segment: 'Practic / Fiabil',
    description:
      'Mecanică simplă și robustă fără complicații inutile. Space Star, Colt, Lancer și ASX sunt opțiuni solide și accesibile la întreținere.'
  },
  {
    slug: 'subaru',
    name: 'Subaru',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1953,
    segment: '4x4 / Siguranță',
    description:
      'Tracțiune integrală permanentă și stabilitate excelentă pe ploaie sau zăpadă. Impreza, XV și Forester 1.6/2.0 aspirate sunt opțiuni sigure.'
  },
  {
    slug: 'lexus',
    name: 'Lexus',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1989,
    segment: 'Premium / Hibrid',
    description:
      'Divizia de lux Toyota: fiabilitate de top, liniște la interior și sisteme hibride automate care consumă puțin în oraș.'
  },
  {
    slug: 'byd',
    name: 'BYD',
    country: 'China',
    countryCode: 'CN',
    founded: 1995,
    segment: 'Electric / Nou',
    description:
      'Lider mondial în mașini electrice și hibride, intrat puternic pe piața din România cu Dolphin, Atto 3 și Seal U, toate cu baterii LFP foarte sigure.'
  },
  {
    slug: 'mg',
    name: 'MG',
    country: 'China',
    countryCode: 'CN',
    founded: 1924,
    segment: 'Accesibil / Nou',
    description:
      'Unul dintre cele mai rapide succese pe piața de mașini noi din România: 7 ani garanție, prețuri competitive și opțiuni benzină, hibrid și electric.'
  },
  {
    slug: 'kgm',
    name: 'KGM (SsangYong)',
    country: 'Coreea de Sud',
    countryCode: 'KR',
    founded: 1954,
    segment: 'SUV / Accesibil',
    description:
      'Fostul SsangYong, foarte popular în România datorită SUV-urilor Tivoli și Korando cu garanție mare și raport excelent preț/dotări.'
  },
  {
    slug: 'porsche',
    name: 'Porsche',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1931,
    segment: 'Sport / Lux',
    description:
      'Marcă germană de referință pentru mașini sport și SUV-uri de performanță. Aproape toate modelele depășesc clar limita de 0,075 kW/kg pentru începători.'
  },
  {
    slug: 'tesla',
    name: 'Tesla',
    country: 'SUA',
    countryCode: 'US',
    founded: 2003,
    segment: 'Electric / Premium',
    description:
      'Liderul mașinilor electrice din România (Model 3, Model Y). Atenție la rubrica P.2 din talon: puterea continuă pe 30 de minute este mult mai mică decât puterea de vârf, dar majoritatea versiunilor rămân peste prag.'
  },
  {
    slug: 'land-rover',
    name: 'Land Rover',
    country: 'Marea Britanie',
    countryCode: 'GB',
    founded: 1948,
    segment: 'SUV / Premium',
    description:
      'SUV-uri britanice cu capacități off-road și imagine premium. Versiunile diesel de bază de pe Freelander 2, Evoque și Discovery Sport pot intra legal datorită masei mari, dar costurile de întreținere sunt ridicate.'
  },
  {
    slug: 'jaguar',
    name: 'Jaguar',
    country: 'Marea Britanie',
    countryCode: 'GB',
    founded: 1922,
    segment: 'Premium / Sport',
    description:
      'Berline și SUV-uri britanice cu design elegant. Motoarele 2.0 diesel de intrare de pe XE, XF și E-Pace sunt aproape de prag, însă întreținerea și motoarele Ingenium necesită atenție sporită.'
  },
  {
    slug: 'maserati',
    name: 'Maserati',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1914,
    segment: 'Lux / Sport',
    description:
      'Marcă italiană de lux cu motoare puternice V6 și V8. Toate modelele depășesc pragul legal pentru șoferii începători și implică costuri mari de exploatare.'
  },
  {
    slug: 'ferrari',
    name: 'Ferrari',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1939,
    segment: 'Supercar / Exotic',
    description:
      'Simbolul supercarurilor italiene. Nicio versiune nu este legală pentru începători — raportul putere/masă depășește de 4–6 ori limita admisă de Legea 241/2026.'
  },
  {
    slug: 'lamborghini',
    name: 'Lamborghini',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1963,
    segment: 'Supercar / Exotic',
    description:
      'Supercaruri și SUV-uri extreme din Sant’Agata Bolognese. Complet interzise șoferilor începători din cauza raportului masiv putere/greutate.'
  },
  {
    slug: 'aston-martin',
    name: 'Aston Martin',
    country: 'Marea Britanie',
    countryCode: 'GB',
    founded: 1913,
    segment: 'Lux / GT',
    description:
      'Grand Tourere și SUV-uri britanice de lux cu motoare V8 și V12. Toate versiunile depășesc categoric limita legală pentru începători.'
  },
  {
    slug: 'bentley',
    name: 'Bentley',
    country: 'Marea Britanie',
    countryCode: 'GB',
    founded: 1919,
    segment: 'Ultra-Lux',
    description:
      'Limuzine, coupé-uri și SUV-uri ultra-luxoase. În ciuda masei de peste 2,3 tone, motoarele V8 și W12 depășesc cu mult pragul de 0,075 kW/kg.'
  },
  {
    slug: 'dodge',
    name: 'Dodge',
    country: 'SUA',
    countryCode: 'US',
    founded: 1900,
    segment: 'American / Muscle',
    description:
      'Cunoscut în România atât prin modelele accesibile vechi (Caliber, Journey), cât și prin muscle car-urile Challenger și Charger care depășesc masiv limita.'
  },
  {
    slug: 'chrysler',
    name: 'Chrysler',
    country: 'SUA',
    countryCode: 'US',
    founded: 1925,
    segment: 'American / SH',
    description:
      'Marcă americană prezentă pe piața SH din România prin modele precum 300C, PT Cruiser și Voyager, cu motoare diesel și benzină mari.'
  },
  {
    slug: 'lancia',
    name: 'Lancia',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1906,
    segment: 'Urban / Stil SH',
    description:
      'Marcă italiană cu mecanică Fiat. Ypsilon și Delta au motoare mici și economice pe piața second-hand, majoritatea legale pentru începători.'
  },
  {
    slug: 'saab',
    name: 'Saab',
    country: 'Suedia',
    countryCode: 'SE',
    founded: 1945,
    segment: 'Clasic / SH',
    description:
      'Marcă suedeză dispărută, dar apreciată de pasionați. 9-3 și 9-5 au motoare diesel 1.9 TiD și benzină turbo, cu piese specifice mai greu de găsit.'
  },
  {
    slug: 'daewoo',
    name: 'Daewoo',
    country: 'Coreea de Sud',
    countryCode: 'KR',
    founded: 1967,
    segment: 'Ultra-Buget / SH',
    description:
      'Fostă marcă fabricată și la Craiova (Matiz, Cielo, Nubira, Tico). Extrem de ieftine la achiziție și 100% legale, dar afectate sever de vârstă, rugină și siguranță slabă.'
  },
  {
    slug: 'ds',
    name: 'DS Automobiles',
    country: 'Franța',
    countryCode: 'FR',
    founded: 2014,
    segment: 'Premium / Design',
    description:
      'Divizia premium a grupului Stellantis (fost Citroën DS). DS 3, DS 4 și DS 7 au versiuni diesel BlueHDi legale, dar versiunile 1.2 PureTech necesită verificarea curelei în ulei.'
  },
  {
    slug: 'polestar',
    name: 'Polestar',
    country: 'Suedia',
    countryCode: 'SE',
    founded: 2017,
    segment: 'Electric / Premium',
    description:
      'Marcă electrică scandinavă desprinsă din Volvo. Polestar 2 are versiuni cu putere continuă P.2 în talon aproape de limita legală.'
  },
  {
    slug: 'infiniti',
    name: 'Infiniti',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1989,
    segment: 'Premium / SH',
    description:
      'Divizia de lux Nissan, retrasă din Europa. Q30 și Q50 cu motoare 1.5d/2.2d de origine Mercedes pot intra legal, dar piesele de caroserie sunt scumpe.'
  },
  {
    slug: 'omoda',
    name: 'Omoda',
    country: 'China',
    countryCode: 'CN',
    founded: 2022,
    segment: 'SUV / Nou',
    description:
      'Marcă nouă din grupul Chery intrată recent pe piața din România cu SUV-uri moderne (Omoda 5 benzină și electric), garanție extinsă și preț competitiv.'
  },
  {
    slug: 'chery',
    name: 'Chery',
    country: 'China',
    countryCode: 'CN',
    founded: 1997,
    segment: 'SUV / Accesibil',
    description:
      'Unul dintre cei mai mari constructori chinezi, prezent în Europa cu gama Tiggo (benzină și plug-in hybrid) la prețuri accesibile.'
  },
  {
    slug: 'abarth',
    name: 'Abarth',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1949,
    segment: 'Hot Hatch / Sport',
    description:
      'Divizia sportivă a lui Fiat. Modelele 595 și 695 sunt foarte ușoare (~1.035 kg) și puternice (145–180 CP), depășind clar limita pentru începători.'
  },
  {
    slug: 'rover',
    name: 'Rover',
    country: 'Marea Britanie',
    countryCode: 'GB',
    founded: 1904,
    segment: 'Clasic / Ultra-Buget SH',
    description:
      'Marcă britanică istorică ieșită din producție în 2005 (Rover 25, 45, 75). Încă prezentă ocazional pe piața SH din România la prețuri mici, dar cu fiabilitate și piese problematice.'
  }
];

export const BRAND_MAP = Object.fromEntries(BRANDS.map((brand) => [brand.slug, brand]));

export const COUNTRIES = Array.from(
  new Map(BRANDS.map((b) => [b.countryCode, { code: b.countryCode, name: b.country }])).values()
);
