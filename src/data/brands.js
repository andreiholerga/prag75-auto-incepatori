/**
 * Prag75 — Catalog mărci auto și țări de origine (22 mărci, 11 țări)
 */

export const BRANDS = [
  {
    slug: 'dacia',
    name: 'Dacia',
    country: 'România',
    countryCode: 'RO',
    founded: 1966,
    segment: 'Volum / Accesibil',
    description:
      'Liderul pieței din România, recunoscut pentru costuri minime de întreținere, versiuni ECO-G cu GPL din fabrică și aproape întreaga gamă conformă cu pragul de 0,075 kW/kg.'
  },
  {
    slug: 'volkswagen',
    name: 'Volkswagen',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1937,
    segment: 'Volum / Referință',
    description:
      'Referința segmentului compact și mediu pe piața SH din România, cu piese ușor de găsit și numeroase motorizări TSI și TDI conforme pentru începători.'
  },
  {
    slug: 'opel',
    name: 'Opel',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1862,
    segment: 'Volum',
    description:
      'Alternative accesibile și practice din segmentul B și C, cu costuri rezonabile de achiziție și o variantă electrică Corsa-e avantajoasă prin puterea continuă P.2.'
  },
  {
    slug: 'bmw',
    name: 'BMW',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1916,
    segment: 'Premium',
    description:
      'Constructor premium german; versiunile de bază (114i, 116d, 316d, 316i, 318d, 218i) rămân sub 0,075 kW/kg datorită masei proprii solide, în timp ce 20d/30i sunt interzise.'
  },
  {
    slug: 'audi',
    name: 'Audi',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1909,
    segment: 'Premium',
    description:
      'Calitate interioară de top și motorizări din grupul VAG (1.0 TFSI, 1.6 TDI, 1.4 TFSI 125) care permit începătorilor accesul legal în segmentul premium compact.'
  },
  {
    slug: 'mercedes-benz',
    name: 'Mercedes-Benz',
    country: 'Germania',
    countryCode: 'DE',
    founded: 1926,
    segment: 'Premium',
    description:
      'Standard de siguranță și rafinament; pe Clasa A W176, versiunile A 160, A 180, A 180 d și A 200 d se încadrează legal în pragul de 0,075 kW/kg.'
  },
  {
    slug: 'toyota',
    name: 'Toyota',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1937,
    segment: 'Volum / Hibrid',
    description:
      'Etalon de fiabilitate și eficiență hibridă în oraș, cu transmisie automată e-CVT extrem de prietenoasă pentru șoferii la început de drum.'
  },
  {
    slug: 'suzuki',
    name: 'Suzuki',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1909,
    segment: 'Volum / Compact',
    description:
      'Specialiști în mașini ușoare, simple mecanic și fiabile (Swift, Vitara), unde masa proprie redusă cere atenție la motorizările turbo BoosterJet.'
  },
  {
    slug: 'mazda',
    name: 'Mazda',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1920,
    segment: 'Volum / Semi-premium',
    description:
      'Renumită pentru motoarele aspirate Skyactiv-G fără turbină, cu fiabilitate excelentă și comportament liniar ideal pentru începători (Mazda 3 2.0 G122).'
  },
  {
    slug: 'honda',
    name: 'Honda',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1948,
    segment: 'Volum / Tehnic',
    description:
      'Inginerie japoneză apreciată pentru cutiile manuale precise și dieselul economic 1.6 i-DTEC de 120 CP, confortabil sub limita de 0,075 kW/kg.'
  },
  {
    slug: 'nissan',
    name: 'Nissan',
    country: 'Japonia',
    countryCode: 'JP',
    founded: 1933,
    segment: 'Volum / Crossover',
    description:
      'Pionierul segmentului crossover cu Qashqai, beneficiind de motoare economice dCi și DIG-T din alianța Renault-Nissan și o poziție înaltă la volan.'
  },
  {
    slug: 'hyundai',
    name: 'Hyundai',
    country: 'Coreea de Sud',
    countryCode: 'KR',
    founded: 1967,
    segment: 'Volum',
    description:
      'Raport excelent dotări/preț, garanție solidă și motoare aspirate pe benzină (1.2 MPi, 1.5 DPi) foarte căutate de șoferii începători pentru simplitate.'
  },
  {
    slug: 'kia',
    name: 'Kia',
    country: 'Coreea de Sud',
    countryCode: 'KR',
    founded: 1944,
    segment: 'Volum',
    description:
      'Design modern, garanție extinsă și versatilitate excelentă pe familia Ceed, inclusiv opțiuni hibride plug-in conforme cu pragul de 0,075 kW/kg.'
  },
  {
    slug: 'renault',
    name: 'Renault',
    country: 'Franța',
    countryCode: 'FR',
    founded: 1899,
    segment: 'Volum',
    description:
      'Prezență masivă pe piața din România, cu celebrul diesel 1.5 dCi, motoare TCe pe GPL și o rețea extinsă de service-uri și piese accesibile.'
  },
  {
    slug: 'peugeot',
    name: 'Peugeot',
    country: 'Franța',
    countryCode: 'FR',
    founded: 1810,
    segment: 'Volum',
    description:
      'Stil francez distinctiv și versiuni urbane atractive precum 208 II și electricul e-208, cu 57 kW în P.2 și costuri reduse de exploatare în oraș.'
  },
  {
    slug: 'citroen',
    name: 'Citroën',
    country: 'Franța',
    countryCode: 'FR',
    founded: 1919,
    segment: 'Volum / Confort',
    description:
      'Axat pe confortul suspensiei și ușurința conducerii urbane, cu C3 III oferind motorizări economice 100% conforme cu pragul legal.'
  },
  {
    slug: 'skoda',
    name: 'Škoda',
    country: 'Cehia',
    countryCode: 'CZ',
    founded: 1895,
    segment: 'Volum / Practic',
    description:
      'Favorita familiilor și flotelor din România: spațiu generos, mecanică Volkswagen verificată și valoare excelentă de revânzare pentru Fabia și Octavia.'
  },
  {
    slug: 'fiat',
    name: 'Fiat',
    country: 'Italia',
    countryCode: 'IT',
    founded: 1899,
    segment: 'Urban / Volum',
    description:
      'Maestru al mașinilor de oraș ușor de parcat; Fiat 500 combină dimensiunile compacte cu motorizări simple (1.2 Fire, 1.0 Hybrid) și varianta electrică 500e.'
  },
  {
    slug: 'ford',
    name: 'Ford',
    country: 'SUA',
    countryCode: 'US',
    founded: 1903,
    segment: 'Volum',
    description:
      'Apreciat pentru ținuta de drum exemplară și direcția precisă pe Fiesta și Focus, cu motorizări EcoBoost și diesel EcoBlue/TDCi accesibile.'
  },
  {
    slug: 'seat',
    name: 'SEAT',
    country: 'Spania',
    countryCode: 'ES',
    founded: 1950,
    segment: 'Volum / Dinamic',
    description:
      'Platforme și motoare Volkswagen într-un pachet mai tineresc și adesea mai accesibil la achiziție, cu Ibiza V drept o alegere populară pentru prima mașină.'
  },
  {
    slug: 'volvo',
    name: 'Volvo',
    country: 'Suedia',
    countryCode: 'SE',
    founded: 1927,
    segment: 'Premium / Siguranță',
    description:
      'Sinonimul siguranței pasive și active în Europa; hatchback-ul V40 în versiunile D2 și T2 oferă protecție de top și conformitate confortabilă.'
  },
  {
    slug: 'mini',
    name: 'MINI',
    country: 'Marea Britanie',
    countryCode: 'GB',
    founded: 1959,
    segment: 'Premium Urban',
    description:
      'Stil iconic și agilitate urbană; versiunile One (75 CP, 102 CP) și One D (95 CP) sunt legale pentru începători, în timp ce Cooper 136 CP și Cooper S depășesc pragul.'
  }
];

export const BRAND_MAP = Object.fromEntries(BRANDS.map((brand) => [brand.slug, brand]));

export const COUNTRIES = Array.from(
  new Map(BRANDS.map((b) => [b.countryCode, { code: b.countryCode, name: b.country }])).values()
);
