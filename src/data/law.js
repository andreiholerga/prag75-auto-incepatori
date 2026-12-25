/**
 * Prag75 — Bază de date legislativă și fiscală (România, dec. 2026)
 * Legea nr. 241 din 23 decembrie 2026 (completare OUG nr. 195/2002)
 * și grila impozit auto Art. 470 alin. (2) Cod Fiscal 2026–2027.
 */

export const MAX_RATIO = 0.075;
export const FINE_ONLY_MAX_RATIO = 0.082;
export const FINE_MARGIN_DELTA = 0.007;

export const LAW_INFO = {
  lawNumber: 'Legea nr. 241/2026',
  fullTitle:
    'Legea nr. 241 din 23 decembrie 2026 pentru completarea Ordonanței de urgență a Guvernului nr. 195/2002 privind circulația pe drumurile publice',
  shortTitle: 'Legea nr. 241/2026 — Pragul 0,075 kW/kg pentru șoferi începători',
  projectCode: 'L430/2025 · Pl-x 555/2025',
  initiator: 'Dep. Cezar-Mihail Drăgoescu (USR)',
  monitorulOficial: 'Monitorul Oficial al României, Partea I, nr. 1054 din 24 decembrie 2026',
  promulgatedBy: 'Președintele României, Nicușor Dan (22–23 decembrie 2026)',
  chamberVote: '229 pentru, 16 contra, 1 abținere (Camera Deputaților, 9 decembrie 2026)',
  effectiveFormalDate: '2027-06-24',
  effectiveFormalLabel: '~24 iunie 2027 (6 luni de la publicarea în Monitorul Oficial)',
  hgUpdateDeadlineDays: 60,
  hgUpdateReference: 'HG nr. 1391/2006 (Regulamentul de aplicare a OUG nr. 195/2002)',
  effectiveEnforcementDate: '2028-01-01',
  effectiveEnforcementLabel: '1 ianuarie 2028 (pentru permisele categoria B obținute după această dată)',
  restrictionDurationYears: 2,
  maxRatio: MAX_RATIO,
  MAX_RATIO,
  fineOnlyMaxRatio: FINE_ONLY_MAX_RATIO,
  fineMarginDelta: FINE_MARGIN_DELTA,
  maxKwPerTonne: 75,
  maxHpPerTonne: 101.97,
  formulaText:
    'Raport (kW/kg) = Putere nominală motor [kW, rubrica P.2 talon/CIV] ÷ Masa proprie [kg, CIV / documente omologare]',
  formulaShort: 'P.2 (kW) ÷ Masa proprie (kg) ≤ 0,075',
  articleBase: 'Art. 25 alin. (5)–(6) din OUG nr. 195/2002',
  articleFineOnly: 'Art. 102 alin. (1) pct. 42 din OUG nr. 195/2002',
  articleSuspension: 'Art. 102 alin. (3) lit. i) din OUG nr. 195/2002',
  fineClass: 'Clasa a IV-a de sancțiuni (9–20 puncte-amendă)',
  pointValueLei: 216.25,
  fineMinPoints: 9,
  fineMaxPoints: 20,
  fineMinLei: 1946.25,
  fineMaxLei: 4325,
  suspensionDays: 90,
  existingYearOneRules: [
    'Semnul distinctiv de începător („lămâia”) amplasat pe parbriz (dreapta jos) și pe lunetă (stânga jos) în primul an de la obținerea permisului.',
    'Viteză maximă admisă cu 20 km/h sub limita categoriei de drum în afara localităților (70 km/h pe drumuri naționale/județene, 80 km/h pe drumuri europene E, 100 km/h pe drum expres, 110 km/h pe autostradă).'
  ]
};

/**
 * Clasifică un raport putere/masă (kW/kg) conform Legii nr. 241/2026.
 * @param {number} ratio - Raportul calculat în kW/kg
 * @returns {{ status: 'legal'|'fine_only'|'suspended', label: string, shortLabel: string, colorKey: string, maxExcessKwPerKg: number }}
 */
export function classifyRatio(ratio) {
  const value = Number(ratio);
  if (!Number.isFinite(value) || value <= 0) {
    return {
      status: 'legal',
      label: 'Legal (≤ 0,075 kW/kg)',
      shortLabel: 'Legal',
      colorKey: 'emerald',
      maxExcessKwPerKg: 0
    };
  }

  // Toleranță de precizie binară (4 zecimale pentru comparația exactă cu 0.075 și 0.082)
  const rounded = +value.toFixed(4);

  if (rounded <= MAX_RATIO) {
    return {
      status: 'legal',
      label: 'Legal (≤ 0,075 kW/kg)',
      shortLabel: 'Legal',
      colorKey: 'emerald',
      maxExcessKwPerKg: 0
    };
  }

  const excess = +(rounded - MAX_RATIO).toFixed(4);

  if (rounded <= FINE_ONLY_MAX_RATIO) {
    return {
      status: 'fine_only',
      label: 'Amendă fără suspendare (0,0751–0,0820)',
      shortLabel: 'Amendă',
      colorKey: 'amber',
      maxExcessKwPerKg: excess
    };
  }

  return {
    status: 'suspended',
    label: 'Interzis · Suspendare 90 zile (> 0,082)',
    shortLabel: 'Interzis',
    colorKey: 'rose',
    maxExcessKwPerKg: excess
  };
}

export const TIMELINE = [
  {
    date: '8 decembrie 2025',
    isoDate: '2025-12-08',
    title: 'Respingere în Senat (prima cameră)',
    description:
      'Proiectul de lege L430/2025, inițiat de deputatul USR Cezar-Mihail Drăgoescu, este respins inițial de Senat și transmis Camerei Deputaților ca for decizional.',
    status: 'completed'
  },
  {
    date: '25 noiembrie 2026',
    isoDate: '2026-11-25',
    title: 'Raport comun suplimentar cu 7 amendamente',
    description:
      'Comisiile de specialitate ale Camerei Deputaților adoptă raportul comun suplimentar cu 7 amendamente cheie: pragul de 0,075 kW/kg, marja de amendă fără suspendare (+0,007 kW/kg), excepțiile și termenul din 2028.',
    status: 'completed'
  },
  {
    date: '9 decembrie 2026',
    isoDate: '2026-12-09',
    title: 'Adoptată de Camera Deputaților',
    description:
      'Pl-x 555/2025 trece cu o largă majoritate în Camera Deputaților (for decizional): 229 voturi pentru, 16 contra și 1 abținere.',
    status: 'completed'
  },
  {
    date: '22–23 decembrie 2026',
    isoDate: '2026-12-23',
    title: 'Promulgată de Președintele Nicușor Dan',
    description:
      'Președintele României semnează decretul de promulgare, actul devenind oficial Legea nr. 241 din 23 decembrie 2026.',
    status: 'completed'
  },
  {
    date: '24 decembrie 2026',
    isoDate: '2026-12-24',
    title: 'Publicată în Monitorul Oficial nr. 1054',
    description:
      'Legea nr. 241/2026 apare în Monitorul Oficial al României, Partea I, nr. 1054, declanșând termenul de 6 luni pentru intrarea în vigoare formală.',
    status: 'completed'
  },
  {
    date: '~24 iunie 2027',
    isoDate: '2027-06-24',
    title: 'Intrare în vigoare formală (6 luni)',
    description:
      'Legea intră formal în vigoare la 6 luni de la publicare. Începe perioada de 60 de zile în care Guvernul actualizează normele din HG nr. 1391/2006.',
    status: 'upcoming'
  },
  {
    date: '~23 august 2027',
    isoDate: '2027-08-23',
    title: 'Actualizarea Regulamentului Rutier (HG 1391/2006)',
    description:
      'Termenul-limită de 60 de zile pentru armonizarea normelor de aplicare (proceduri de control rutier, verificare CIV/talon și model dovadă profesională).',
    status: 'upcoming'
  },
  {
    date: '1 ianuarie 2028',
    isoDate: '2028-01-01',
    title: 'Aplicare efectivă pentru noii posesori de permis cat. B',
    description:
      'Restricția de 0,075 kW/kg se aplică efectiv tuturor conducătorilor care obțin permisul categoria B după 1 ianuarie 2028, pe durata primilor 2 ani de conducere.',
    status: 'upcoming'
  }
];

export const SANCTIONS = [
  {
    id: 'legal',
    status: 'legal',
    title: 'Conform legii (fără sancțiuni)',
    rangeLabel: '≤ 0,0750 kW/kg',
    legalBasis: 'Art. 25 alin. (5) OUG nr. 195/2002',
    finePoints: '0 puncte',
    fineLei: '0 lei',
    suspension: 'Fără suspendare',
    colorKey: 'emerald',
    description:
      'Autovehiculul respectă limita de 75 kW/tonă (~101,97 CP/tonă) și poate fi condus fără restricții suplimentare pe toată perioada primilor 2 ani de permis (rămân valabile regulile din anul 1: semnul „lămâie” și -20 km/h în afara localităților).'
  },
  {
    id: 'fine_only',
    status: 'fine_only',
    title: 'Zona de toleranță (amendă fără suspendare)',
    rangeLabel: '0,0751 – 0,0820 kW/kg',
    legalBasis: 'Art. 102 alin. (1) pct. 42 OUG nr. 195/2002',
    finePoints: '9 – 20 puncte-amendă (Clasa a IV-a)',
    fineLei: '1.946,25 – 4.325 lei',
    suspension: 'Fără suspendarea permisului',
    colorKey: 'amber',
    description:
      'Depășire cu cel mult 0,007 kW/kg peste pragul legal. Se sancționează cu amendă din Clasa a IV-a (la 216,25 lei/punct-amendă), dar fără măsura complementară de suspendare a dreptului de a conduce.'
  },
  {
    id: 'suspended',
    status: 'suspended',
    title: 'Interzis · Suspendare permis 90 zile',
    rangeLabel: '> 0,0820 kW/kg',
    legalBasis: 'Art. 102 alin. (3) lit. i) OUG nr. 195/2002',
    finePoints: '9 – 20 puncte-amendă (Clasa a IV-a)',
    fineLei: '1.946,25 – 4.325 lei',
    suspension: 'Suspendare permis 90 zile',
    colorKey: 'rose',
    description:
      'Depășire cu peste 0,007 kW/kg față de limita legală. Aduce atât amenda din Clasa a IV-a, cât și reținerea permisului în vederea suspendării exercitării dreptului de a conduce pentru 90 de zile.'
  }
];

export const EXCEPTIONS = [
  {
    id: 'companion',
    article: 'Art. 25 alin. (6) lit. a)',
    title: 'Conducerea cu însoțitor experimentat (≥ 10 ani vechime)',
    shortTitle: 'Însoțitor cu ≥ 10 ani permis',
    summary:
      'Poți conduce un autovehicul care depășește 0,075 kW/kg dacă ești însoțit în vehicul de o persoană cu permis categoria B valabil și cel puțin 10 ani vechime.',
    requirements: [
      'Însoțitorul trebuie să se afle fizic în autovehicul pe toată durata deplasării.',
      'Deține permis de conducere categoria B valabil, cu o vechime de minimum 10 ani.',
      'Are dreptul de a conduce activ (permisul nu este suspendat, anulat sau reținut).',
      'Rolul său legal este să supravegheze și să îndrume conducătorul auto începător.'
    ]
  },
  {
    id: 'professional',
    article: 'Art. 25 alin. (6) lit. b)',
    title: 'Utilizare exclusiv profesională (cu dovadă scrisă)',
    shortTitle: 'Scop profesional în program',
    summary:
      'Restricția nu se aplică atunci când autovehiculul este utilizat exclusiv în interes profesional, în timpul programului de lucru, pe baza unui raport legal de muncă sau serviciu.',
    requirements: [
      'Deplasarea se face exclusiv în scop profesional și strict în timpul programului de lucru.',
      'Există un raport de muncă (CIM), raport de serviciu sau altă activitate profesională legală (PFA/SRL).',
      'Șoferul trebuie să dețină asupra sa dovada scrisă (foaie de parcurs, ordin de deplasare, adeverință angajator / contract) la controlul Poliției Rutiere.',
      'Excepția nu acoperă deplasările personale cu mașina de serviciu în afara orelor de program.'
    ]
  }
];

export const EDGE_CASES = [
  {
    id: 'ev-continuous-power',
    title: 'Electrice (EV): Putere continuă P.2 vs. putere de vârf',
    category: 'Propulsie electrică',
    summary:
      'La mașinile electrice, în rubrica P.2 din talon și CIV se trece puterea nominală continuă pe 30 de minute (ECE R85), care este cu 35%–55% mai mică decât puterea maximă de marketing. De exemplu, Peugeot e-208 136 CP (100 kW vârf) are 57 kW în P.2 și 1.455 kg → 0,0392 kW/kg (perfect legal).'
  },
  {
    id: 'hybrid-power-civ',
    title: 'Hibride (HEV / PHEV): Putere termică vs. putere combinată',
    category: 'Hibride & PHEV',
    summary:
      'În CIV-urile eliberate de RAR, rubrica P.2 afișează frecvent puterea motorului termic, iar puterea electrică apare separat la observații sau în fișa de omologare. Pentru siguranță maximă înainte de normele HG 1391/2006, verifică ambele variante (termică și combinată) în calculatorul Prag75.'
  },
  {
    id: 'italy-comparison',
    title: 'Diferența față de Italia: România NU are plafon absolut de kW',
    category: 'Comparație UE',
    summary:
      'Spre deosebire de Codul Rutier din Italia (care impune și un plafon absolut de 105 kW pe lângă raportul de 75 kW/tonă), Legea nr. 241/2026 din România stabilește exclusiv raportul de 0,075 kW/kg. Un sedan/break mai greu (ex. VW Passat B8 2.0 TDI 150 CP / 1.541 kg = 0,0714 kW/kg) este complet legal.'
  },
  {
    id: 'weight-variants',
    title: 'Aceeași motorizare poate fi legală sau nu în funcție de echipare',
    category: 'Masa proprie CIV',
    summary:
      'Cutia automată, tracțiunea 4x4, trapa panoramică sau caroseria Break adaugă 50–130 kg la masa proprie. Un motor de 110 kW (150 CP) poate depăși 0,075 pe un hatchback ușor (1.350 kg → 0,0815), dar este legal pe un break sau sedan de peste 1.470 kg (→ 0,0748).'
  },
  {
    id: 'chip-tuning',
    title: 'Chip tuning / Stage 1: risc legal și de asigurare',
    category: 'Modificări neomologate',
    summary:
      'Creșterea neomologată a puterii motorului nu modifică rubrica P.2 din acte, însă constituie modificare tehnică neautorizată (reținere talon + amendă RAR) și poate atrage regresul asigurătorului RCA/CASCO în caz de accident grav.'
  },
  {
    id: 'exact-threshold',
    title: 'Pragul exact 0,0750 kW/kg și rotunjirea',
    category: 'Calcul matematic',
    summary:
      'Textul legii permite raportul „de cel mult 0,075 kW/kg” (inclusiv exact 0,0750). La 0,0751 kW/kg intri deja în zona de depășire (0,0751–0,0820 kW/kg: amendă fără suspendare). De aceea este recomandată o marjă de siguranță de minimum 0,002 kW/kg.'
  }
];

/**
 * Grila de impozit auto anual Art. 470 alin. (2) Cod Fiscal 2026–2027
 * Valori în lei per fiecare grupă de 200 cm³ (sau fracțiune din aceasta).
 */
export const TAX_GRID_2026 = {
  year: '2026–2027',
  legalBasis: 'Art. 470 alin. (2) din Codul Fiscal (actualizat 2026)',
  unitCc: 200,
  electricFixed: 40,
  brackets: [
    {
      maxCc: 1600,
      label: 'Până la 1.600 cm³',
      e03: 19.5,
      e4: 18.8,
      e5: 17.6,
      e6: 16.5,
      hybrid: 16.2
    },
    {
      maxCc: 2000,
      label: '1.601 – 2.000 cm³',
      e03: 29.7,
      e4: 28.5,
      e5: 26.7,
      e6: 25.1,
      hybrid: 24.6
    },
    {
      maxCc: 2600,
      label: '2.001 – 2.600 cm³',
      e03: 92.2,
      e4: 88.6,
      e5: 82.8,
      e6: 77.8,
      hybrid: 76.3
    },
    {
      maxCc: 3000,
      label: '2.601 – 3.000 cm³',
      e03: 182.9,
      e4: 172.8,
      e5: 154.1,
      e6: 151.2,
      hybrid: 149.8
    },
    {
      maxCc: Infinity,
      label: 'Peste 3.000 cm³',
      e03: 319.0,
      e4: 297.3,
      e5: 294.4,
      e6: 290.0,
      hybrid: 275.5
    }
  ]
};

export const LEGAL_FAQ = [
  {
    id: 'faq-2028-date',
    question: 'Dacă îmi iau permisul în 2026 sau 2027, mi se aplică limita de 0,075 kW/kg?',
    answer:
      'Nu. Deși Legea nr. 241/2026 a fost publicată în Monitorul Oficial nr. 1054 din 24 decembrie 2026 și intră formal în vigoare la 6 luni (~24 iunie 2027), restricția de 0,075 kW/kg se aplică efectiv doar conducătorilor care obțin permisul categoria B după 1 ianuarie 2028, pe durata primilor 2 ani de conducere. Dacă obții permisul până la 31 decembrie 2027, nu intri sub incidența acestui prag.'
  },
  {
    id: 'faq-ev-p2',
    question: 'Cum se calculează raportul la mașinile electrice (EV)? Contează puterea maximă din reclamă?',
    answer:
      'Nu puterea maximă de vârf din broșură contează, ci puterea nominală continuă pe 30 de minute înscrisă în rubrica P.2 a certificatului de înmatriculare (talon) și a CIV-ului (conform regulamentului ONU/ECE R85). La electrice, puterea P.2 este mult mai mică decât cea de vârf, iar bateria crește masa proprie — astfel că modele ca Dacia Spring, Peugeot e-208, Opel Corsa-e sau Fiat 500e sunt confortabil sub 0,075 kW/kg.'
  },
  {
    id: 'faq-chip-tuning',
    question: 'Ce risc dacă fac chip tuning / Stage 1 pe o mașină care în acte respectă 0,075 kW/kg?',
    answer:
      'Resoftarea neomologată (Stage 1) este ilegală pe drumurile publice indiferent de vechimea permisului. Chiar dacă în rubrica P.2 rămâne vechea putere, un control tehnic RAR în trafic sau o expertiză în urma unui accident poate constata modificarea parametrilor motorului, ceea ce atrage reținerea certificatului de înmatriculare, amendă și potențial regres al asigurătorului RCA/CASCO.'
  },
  {
    id: 'faq-parents-car',
    question: 'Pot conduce mașina părinților dacă are peste 0,075 kW/kg?',
    answer:
      'Nu poți conduce singur mașina părinților dacă aceasta depășește 0,075 kW/kg și ai obținut permisul categoria B după 1 ianuarie 2028 (în primii 2 ani). O poți conduce legal doar dacă unul dintre părinți (sau un alt însoțitor) se află cu tine în mașină și are permis categoria B valabil cu vechime de minimum 10 ani și drept activ de a conduce.'
  },
  {
    id: 'faq-companion-rule',
    question: 'Ce condiții exacte trebuie să îndeplinească însoțitorul conform Art. 25 alin. (6)?',
    answer:
      'Însoțitorul trebuie să se afle fizic în autovehicul, să dețină permis de conducere categoria B valabil cu vechime de cel puțin 10 ani și să aibă dreptul de a conduce neîntrerupt/activ (să nu aibă permisul suspendat sau anulat). Scopul prezenței sale în vehicul este să supravegheze și să îndrume conducătorul auto începător.'
  },
  {
    id: 'faq-company-car',
    question: 'Pot conduce mașina de serviciu dacă depășește 0,075 kW/kg?',
    answer:
      'Da, dar strict în condițiile excepției profesionale de la Art. 25 alin. (6): vehiculul trebuie folosit exclusiv în interes profesional, în timpul programului de lucru, în baza unui raport de muncă, de serviciu sau a unei activități legale, și trebuie să ai la bord dovada scrisă (foaie de parcurs, ordin de deplasare, adeverință de la angajator). Folosirea mașinii de firmă în weekend sau în interes personal nu este acoperită.'
  },
  {
    id: 'faq-civ-fields',
    question: 'Exact din ce rubrici ale Talonului și ale CIV-ului iau puterea și greutatea?',
    answer:
      'Puterea nominală a motorului (în kW) se găsește în rubrica P.2 din Certificatul de Înmatriculare (talon) și în rubrica corespunzătoare din Cartea de Identitate a Vehiculului (CIV). Masa proprie (în kg) se ia din CIV / documentele de omologare (rubrica G din talon indică masa în ordine de mers, care include 75 kg pentru șofer — verifică întotdeauna valoarea exactă a masei proprii din CIV, mai ales dacă ești aproape de 0,075 kW/kg!).'
  },
  {
    id: 'faq-rounding',
    question: 'Ce se întâmplă dacă raportul este exact 0,0750 kW/kg sau 0,0751 kW/kg?',
    answer:
      'Pragul legal este de „cel mult 0,075 kW/kg”, deci exact 0,0750 kW/kg este legal. Orice valoare strict peste 0,0750 kW/kg până la 0,0820 kW/kg (depășire cu cel mult 0,007 kW/kg) intră la Art. 102 alin. (1) pct. 42: amendă Clasa a IV-a (1.946,25 – 4.325 lei), fără suspendarea permisului. Peste 0,0820 kW/kg intervine și suspendarea permisului pentru 90 de zile.'
  },
  {
    id: 'faq-italy-cap',
    question: 'Există și în România o limită maximă de cai putere (CP) sau kW, ca în Italia?',
    answer:
      'Nu. Legea nr. 241/2026 nu introduce un plafon absolut de putere în kW sau CP, ci doar raportul maxim de 0,075 kW/kg (75 kW/tonă ≈ 101,97 CP/tonă). Prin urmare, o mașină de familie mai grea (de exemplu un BMW 318d F30 de 110 kW / 1.505 kg = 0,0731 kW/kg sau un VW Passat B8 2.0 TDI 110 kW / 1.541 kg = 0,0714 kW/kg) este complet legală.'
  },
  {
    id: 'faq-year-one-rules',
    question: 'Mai rămân valabile regulile vechi din primul an de permis („lămâia” și limita de viteză)?',
    answer:
      'Da. Legea nr. 241/2026 completează OUG nr. 195/2002 fără să elimine obligațiile existente pentru primul an de permis: afișarea semnului distinctiv de începător („lămâia”) pe parbriz și lunetă și reducerea cu 20 km/h a limitei maxime de viteză în afara localităților. Regula celor 0,075 kW/kg se adaugă peste acestea și durează 2 ani.'
  }
];

export const BUYER_CHECKLIST = [
  {
    step: 1,
    title: 'Cere poză după CIV și Talon (rubrica P.2 și Masa proprie)',
    detail:
      'Nu te baza pe caii putere din anunțul de vânzare. Cere vânzătorului o fotografie clară cu rubrica P.2 (putere în kW) și masa proprie din CIV înainte să bați drumul la vizionare.'
  },
  {
    step: 2,
    title: 'Verifică raportul exact și marja față de 0,0750 kW/kg',
    detail:
      'Introdu valorile exacte din CIV în calculatorul Prag75. Dacă rezultatul este între 0,073 și 0,075 kW/kg, verifică dacă masa din talon (rubrica G) nu include deja șoferul (+75 kg) față de masa proprie din CIV.'
  },
  {
    step: 3,
    title: 'Atenție la diferențele de masă între versiuni',
    detail:
      'Același motor (ex. 1.5 TSI 150 CP sau 1.4 BoosterJet 129 CP) poate fi legal pe varianta Break, 4x4 sau cutie automată, dar ilegal pe hatchback-ul manual cu 80–120 kg mai ușor.'
  },
  {
    step: 4,
    title: 'Verifică istoricul oficial RAR Auto-Pass și kilometrajul',
    detail:
      'Solicită seria de șasiu (VIN) și verifică certificatul RAR Auto-Pass pentru kilometraj real, eventuale daune structurale și mențiuni despre modificări tehnice.'
  },
  {
    step: 5,
    title: 'Exclude mașinile cu Stage 1, DPF/EGR off sau GPL neomologat',
    detail:
      'Verifică în service diagnoza ECU și prezența fizică a sistemelor antipoluare. Instalația GPL aftermarket trebuie trecută obligatoriu în CIV de către RAR.'
  },
  {
    step: 6,
    title: 'Calculează bugetul real anual: RCA sub 30 ani + Impozit 2026',
    detail:
      'Pentru un șofer începător sub 30 de ani (clasa B0), polița RCA poate depăși 1.800–3.200 lei/an în funcție de kW și județ. Motoarele de 999–1.598 cm³ Euro 6 sau electricele au impozit minim (40–132 lei/an).'
  },
  {
    step: 7,
    title: 'Alege cutia și vizibilitatea potrivite primilor 2 ani',
    detail:
      'Senzorii de parcare, camera de marșarier, asistența la plecarea din rampă (Hill Hold) și o cutie lină (manuală precisă sau automată/CVT fiabilă) reduc mult stresul primelor luni.'
  },
  {
    step: 8,
    title: 'Fă o verificare mecanică independentă înainte de contract',
    detail:
      'O inspecție pe elevator + test de compresie/diagnoză costă 250–400 lei, dar poate preveni reparații de 1.500–3.000 EUR (distribuție, volantă/ambreiaj, turbină, injectoare).'
  }
];
