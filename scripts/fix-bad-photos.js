/**
 * Prag75 v2.9 — Precision Photo Replacement via Wikimedia Commons Categories + de/en Wikipedia
 *
 * Uses MariaDB-backed Category API (generator=categorymembers) and Wikipedia article image lists
 * (zero dependency on overloaded CirrusSearch) to pull exact generation & facelift front-3/4 photos.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PHOTO_MAP_PATH = path.resolve(__dirname, '../src/data/photoMap.json');

const UA = 'Prag75Catalog/2.9 (+https://github.com/andreiholerga/prag75-auto-incepatori)';

const GLOBAL_REJECT =
  /interior|innen|cockpit|dashboard|engine|motor|logo|emblem|wheel|rim|headlight|taillight|badge|seat|trunk|boot|kofferraum|key|manual|brochure|drawing|sketch|svg|gif|png$|crash|wreck|damaged|broken|accident|unfall|police|polizei|bundesheer|ambulance|notarzt|feuerwehr|taxi|rally|rallye|wrc|dtm|wtcc|gt3|tcr|race|racing|nascar|drift|top_gear|vauxhall|holden|buick|nanjing|dongfeng|changan|faw-|saic|baic|alpina|brabus|mansory|heckansicht|heck\.|–_h_|_h_\d|_rear\b|\brear[_\s.-]|back_?view|from_behind|seite\.|side_view|detail|scheinwerfer|rückleuchte|tacho|lenkrad|armaturen|felge/i;

/**
 * Each slug maps to:
 *  cats: exact Wikimedia Commons category names (without "Category:")
 *  deWiki: optional German Wikipedia article title
 *  enWiki: optional English Wikipedia article title
 *  must: regex that filename must match
 *  reject: regex of wrong generations / wrong phases / wrong variants
 */
const TARGETS = {
  // ── VOLKSWAGEN ──
  'volkswagen-id3-facelift': {
    cats: ['Volkswagen ID.3 (facelift)', '2023 Volkswagen ID.3', '2024 Volkswagen ID.3'],
    deWiki: 'VW ID.3',
    enWiki: 'Volkswagen ID.3',
    must: /id\.?3/i,
    reject: /2019|2020|2021|2022|1st|gol_/i,
  },
  'volkswagen-passat-b8-facelift': {
    cats: ['Volkswagen Passat B8 (facelift)', 'Volkswagen Passat B8'],
    deWiki: 'VW Passat B8',
    enWiki: 'Volkswagen Passat (B8)',
    must: /passat.*(b8|2019|2020|2021|2022|2023|facelift)/i,
    reject: /\bb5\b|\bb6\b|\bb7\b|\bb9\b|2014|2015|2016|2017|2018|nms|china/i,
  },
  'volkswagen-t-roc': {
    cats: ['Volkswagen T-Roc (2017–2021)', 'Volkswagen T-Roc'],
    deWiki: 'VW T-Roc',
    enWiki: 'Volkswagen T-Roc',
    must: /t-?roc/i,
    reject: /facelift|\(ii\)|2022|2023|2024|2025|2026|cabrio/i,
  },
  'volkswagen-touareg-1': {
    cats: ['Volkswagen Touareg I', 'Volkswagen Touareg (7L)'],
    deWiki: 'VW Touareg I',
    enWiki: 'Volkswagen Touareg',
    must: /touareg/i,
    reject: /7p|cr|iii|\(ii\)|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'volkswagen-touareg-2': {
    cats: ['Volkswagen Touareg II', 'Volkswagen Touareg (7P)'],
    deWiki: 'VW Touareg II',
    enWiki: 'Volkswagen Touareg',
    must: /touareg/i,
    reject: /7l|iii|\(cr\)|2003|2004|2005|2006|2007|2008|2009|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'volkswagen-caddy-3': {
    cats: ['Volkswagen Caddy Life', 'Volkswagen Caddy (Typ 2K)'],
    deWiki: 'VW Caddy (Typ 2K)',
    enWiki: 'Volkswagen Caddy',
    must: /caddy/i,
    reject: /kasten|cargo|van|panel|caddy_v|caddy_iv|2015|2016|2017|2018|2019|2020|2021|2022|2023|199|9kv|14d/i,
  },
  'volkswagen-caddy-4': {
    cats: ['Volkswagen Caddy IV', 'Volkswagen Caddy (Typ 2K, 2015)'],
    deWiki: 'VW Caddy (Typ 2K)',
    enWiki: 'Volkswagen Caddy',
    must: /caddy/i,
    reject: /caddy_v|caddy_5|2020|2021|2022|2023|2024|2025|2004|2005|2006|2007|2008|2009|2010|2011|2012|2013|cargo|kasten|van/i,
  },
  'volkswagen-tiguan-1': {
    cats: ['Volkswagen Tiguan I (pre-facelift)', 'Volkswagen Tiguan I'],
    deWiki: 'VW Tiguan I',
    enWiki: 'Volkswagen Tiguan',
    must: /tiguan/i,
    reject: /china|facelift|ad1|ii|iii|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'volkswagen-tiguan-2-facelift': {
    cats: ['Volkswagen Tiguan II (facelift)', 'Volkswagen Tiguan II'],
    deWiki: 'VW Tiguan II',
    enWiki: 'Volkswagen Tiguan',
    must: /tiguan.*(facelift|2021|2022|2023)/i,
    reject: /5n|iii|2016|2017|2018|2019|2024|2025|2026/i,
  },
  'volkswagen-touran-1': {
    cats: ['Volkswagen Touran I', 'Volkswagen Touran (2006–2010)'],
    deWiki: 'VW Touran I',
    enWiki: 'Volkswagen Touran',
    must: /touran/i,
    reject: /crafter|5t|ii|2016|2017|2018|2019|2020|2021|2022/i,
  },
  'volkswagen-fox': {
    cats: ['Volkswagen Fox (Europe)', 'Volkswagen Fox (2005–2011)', 'Volkswagen Fox'],
    deWiki: 'VW Fox',
    enWiki: 'Volkswagen Fox',
    must: /fox/i,
    reject: /2012|2013|2014|2015|2016|2017|2018|2019|brazil|crossfox|spacefox|sao_paulo|198|199/i,
  },

  // ── OPEL ──
  'opel-corsa-d-facelift': {
    cats: ['Opel Corsa D (facelift)', 'Opel Corsa D'],
    deWiki: 'Opel Corsa D',
    enWiki: 'Opel Corsa D',
    must: /opel.*corsa/i,
    reject: /corsa_e|corsa_f|corsa_c|2006|2007|2008|2009|2010|2015|2016|2017|2018|2019|2020/i,
  },
  'opel-corsa-e': {
    cats: ['Opel Corsa E', 'Opel Corsa E 5-door'],
    deWiki: 'Opel Corsa E',
    enWiki: 'Opel Corsa E',
    must: /corsa/i,
    reject: /corsa-e|corsa_a|corsa_b|corsa_c|corsa_d|corsa_f|electric|2020|2021|2022|2023|2024|198|199|200/i,
  },
  'opel-astra-k': {
    cats: ['Opel Astra K', 'Opel Astra K 5-door'],
    deWiki: 'Opel Astra K',
    enWiki: 'Opel Astra K',
    must: /astra/i,
    reject: /astra_l|\(l\)|astra_j|astra_h|facelift|2020|2021|2022|2023|2024|2025/i,
  },
  'opel-insignia-a': {
    cats: ['Opel Insignia A', 'Opel Insignia A hatchback'],
    deWiki: 'Opel Insignia A',
    enWiki: 'Opel Insignia',
    must: /insignia/i,
    reject: /insignia_b|\(b\)|facelift|2014|2015|2016|2017|2018|2019|2020|2021|2022/i,
  },
  'opel-insignia-b-facelift': {
    cats: ['Opel Insignia B (facelift)', 'Opel Insignia B'],
    deWiki: 'Opel Insignia B',
    enWiki: 'Opel Insignia',
    must: /opel.*insignia.*(facelift|2020|2021|2022)/i,
    reject: /insignia_a|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018/i,
  },
  'opel-mokka-a': {
    cats: ['Opel Mokka A', 'Opel Mokka (2012–2016)'],
    deWiki: 'Opel Mokka A',
    enWiki: 'Opel Mokka',
    must: /mokka/i,
    reject: /mokka_x|mokka_b|mokka-e|electric|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'opel-meriva-a': {
    cats: ['Opel Meriva A'],
    deWiki: 'Opel Meriva A',
    enWiki: 'Opel Meriva',
    must: /meriva/i,
    reject: /meriva_b|\(b\)|2010|2011|2012|2013|2014|2015|2016|2017/i,
  },
  'opel-grandland-x': {
    cats: ['Opel Grandland X'],
    deWiki: 'Opel Grandland',
    enWiki: 'Opel Grandland',
    must: /grandland_x/i,
    reject: /grandland_b|2022|2023|2024|2025|2026/i,
  },

  // ── PEUGEOT ──
  'peugeot-2008-1': {
    cats: ['Peugeot 2008 A (2013–2016)', 'Peugeot 2008 A'],
    deWiki: 'Peugeot 2008 I',
    enWiki: 'Peugeot 2008',
    must: /2008/i,
    reject: /407|facelift|ii|2017|2018|2019|2020|2021|2022|2023|2024|2025|e-2008/i,
  },
  'peugeot-3008-2': {
    cats: ['Peugeot 3008 B (2016–2020)', 'Peugeot 3008 B'],
    deWiki: 'Peugeot 3008 II',
    enWiki: 'Peugeot 3008',
    must: /3008/i,
    reject: /e-3008|iii|facelift|2009|2010|2011|2012|2013|2014|2015|2021|2022|2023|2024|2025|2026/i,
  },
  'peugeot-308-1': {
    cats: ['Peugeot 308 A', 'Peugeot 308 I'],
    deWiki: 'Peugeot 308 I',
    enWiki: 'Peugeot 308',
    must: /308/i,
    reject: /ii|iii|t9|p5|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|sedan|china/i,
  },

  // ── SEAT & CUPRA ──
  'seat-ibiza-4-facelift': {
    cats: ['SEAT Ibiza 6J (facelift)', 'SEAT Ibiza IV'],
    deWiki: 'Seat Ibiza IV',
    enWiki: 'SEAT Ibiza',
    must: /ibiza.*(facelift|6j|2012|2013|2014|2015|2016)/i,
    reject: /6l|6f|kj|v|2008|2009|2010|2011|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'seat-leon-1': {
    cats: ['SEAT León 1M', 'SEAT Leon Mk1'],
    deWiki: 'Seat Leon I',
    enWiki: 'SEAT León',
    must: /le[oó]n/i,
    reject: /cupra_leon|1p|5f|kl|ii|iii|iv|mk2|mk3|mk4|2006|2007|2008|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'seat-leon-2': {
    cats: ['SEAT León 1P', 'SEAT Leon Mk2'],
    deWiki: 'Seat Leon II',
    enWiki: 'SEAT León',
    must: /le[oó]n/i,
    reject: /cupra_leon|1m|5f|kl|iii|iv|mk3|mk4|2000|2001|2002|2003|2004|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'seat-leon-3': {
    cats: ['SEAT León 5F (2012–2016)', 'SEAT León 5F'],
    deWiki: 'Seat Leon III',
    enWiki: 'SEAT León',
    must: /le[oó]n/i,
    reject: /cupra_leon|facelift|1m|1p|kl|iv|mk4|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'seat-leon-3-facelift': {
    cats: ['SEAT León 5F (facelift)', 'SEAT León 5F'],
    deWiki: 'Seat Leon III',
    enWiki: 'SEAT León',
    must: /seat.*le[oó]n.*(facelift|2017|2018|2019)/i,
    reject: /cupra_leon|1m|1p|kl|iv|mk4|2013|2014|2015|2016|2020|2021|2022|2023|2024/i,
  },
  'seat-toledo-4': {
    cats: ['SEAT Toledo IV', 'SEAT Toledo KG'],
    deWiki: 'Seat Toledo IV',
    enWiki: 'SEAT Toledo',
    must: /toledo/i,
    reject: /skoda|rapid|1l|1m|5p|iii|ii|199|2000|2001|2002|2003|2004|2005|2006|2007|2008|2009/i,
  },
  'seat-arona-facelift': {
    cats: ['SEAT Arona (facelift)', 'SEAT Arona'],
    deWiki: 'Seat Arona',
    enWiki: 'SEAT Arona',
    must: /arona.*(facelift|2021|2022|2023|2024|2025)/i,
    reject: /2017|2018|2019|2020/i,
  },
  'seat-ateca-facelift': {
    cats: ['SEAT Ateca (facelift)', 'SEAT Ateca'],
    deWiki: 'Seat Ateca',
    enWiki: 'SEAT Ateca',
    must: /seat.*ateca.*(facelift|2020|2021|2022|2023|2024)/i,
    reject: /cupra|2016|2017|2018|2019/i,
  },
  'cupra-leon': {
    cats: ['Cupra León', 'Cupra Leon'],
    deWiki: 'Seat Leon IV',
    enWiki: 'Cupra León',
    must: /cupra.*le[oó]n/i,
    reject: /seat_leon/i,
  },

  // ── BMW ──
  'bmw-x3-f25': {
    cats: ['BMW F25 (2010–2014)', 'BMW F25'],
    deWiki: 'BMW F25',
    enWiki: 'BMW X3 (F25)',
    must: /bmw.*(x3|f25)/i,
    reject: /g45|g01|e83|facelift|lci|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'bmw-seria-2-f45': {
    cats: ['BMW F45', 'BMW 2 Series Active Tourer (F45)'],
    deWiki: 'BMW F45',
    enWiki: 'BMW 2 Series Active Tourer',
    must: /bmw.*(f45|active_tourer|218|216|220|225)/i,
    reject: /u06|2022|2023|2024|2025/i,
  },
  'bmw-seria-5-e60-facelift': {
    cats: ['BMW E60 (facelift)', 'BMW E60'],
    deWiki: 'BMW E60',
    enWiki: 'BMW 5 Series (E60)',
    must: /bmw.*(e60|520|523|525|530|535|550)/i,
    reject: /f10|g30|e39|2003|2004|2005|2006|2011|2012|2013|2014|2015|2016|2017|2018/i,
  },
  'bmw-seria-5-f10-facelift': {
    cats: ['BMW F10 (facelift)', 'BMW F10'],
    deWiki: 'BMW F10',
    enWiki: 'BMW 5 Series (F10)',
    must: /bmw.*(f10|518|520|525|530|535)/i,
    reject: /f07|gt|gran_turismo|g30|e60|2010|2011|2012|2018|2019|2020|2021/i,
  },
  'bmw-seria-1-f20-facelift': {
    cats: ['BMW F20 (facelift)', 'BMW F20'],
    deWiki: 'BMW F20',
    enWiki: 'BMW 1 Series (F20)',
    must: /bmw.*(f20|116|118|120|125).*(facelift|2015|2016|2017|2018)/i,
    reject: /f40|e87|2011|2012|2013|2014|2020|2021|2022|2023/i,
  },
  'bmw-seria-1-f40': {
    cats: ['BMW F40'],
    deWiki: 'BMW F40',
    enWiki: 'BMW 1 Series (F40)',
    must: /bmw.*(f40|116|118|120|128|m135)/i,
    reject: /f20|f70|e87/i,
  },

  // ── AUDI ──
  'audi-a3-8p': {
    cats: ['Audi A3 8P (2003–2008)', 'Audi A3 8P'],
    deWiki: 'Audi A3 8P',
    enWiki: 'Audi A3',
    must: /audi.*a3/i,
    reject: /facelift|cabrio|8v|8y|8l|2008|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020/i,
  },
  'audi-a3-8v-facelift': {
    cats: ['Audi A3 8V (facelift)', 'Audi A3 8V'],
    deWiki: 'Audi A3 8V',
    enWiki: 'Audi A3',
    must: /audi.*a3.*(8v|2016|2017|2018|2019|facelift)/i,
    reject: /a3l|8y|8p|8l|2012|2013|2014|2015|2020|2021|2022|2023|2024/i,
  },
  'audi-a5-b8': {
    cats: ['Audi A5 8T (2007–2011)', 'Audi A5 8T', 'Audi A5 (B8)'],
    deWiki: 'Audi A5 8T',
    enWiki: 'Audi A5',
    must: /audi.*a5/i,
    reject: /b9|b10|f5|facelift|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'audi-a5-b8-facelift': {
    cats: ['Audi A5 8T (facelift)', 'Audi A5 8T'],
    deWiki: 'Audi A5 8T',
    enWiki: 'Audi A5',
    must: /audi.*a5.*(facelift|2012|2013|2014|2015|2016)/i,
    reject: /b9|b10|f5|2007|2008|2009|2010|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'audi-q3-8u': {
    cats: ['Audi Q3 8U (2011–2014)', 'Audi Q3 8U'],
    deWiki: 'Audi Q3 8U',
    enWiki: 'Audi Q3',
    must: /audi.*q3/i,
    reject: /f3|fj|facelift|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'audi-q5-8r': {
    cats: ['Audi Q5 8R (2008–2012)', 'Audi Q5 8R'],
    deWiki: 'Audi Q5 8R',
    enWiki: 'Audi Q5',
    must: /audi.*q5/i,
    reject: /fy|gu|facelift|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },

  // ── MERCEDES-BENZ ──
  'mercedes-clasa-c-w204-facelift': {
    cats: ['Mercedes-Benz W204 (facelift)', 'Mercedes-Benz W204'],
    deWiki: 'Mercedes-Benz Baureihe 204',
    enWiki: 'Mercedes-Benz C-Class (W204)',
    must: /mercedes.*(w_?204|s_?204|c_?204|c\s?180|c\s?200|c\s?220|c\s?250|c\s?300|c\s?350).*(facelift|2011|2012|2013|2014)/i,
    reject: /w_?203|w_?205|w_?206|2007|2008|2009|2010/i,
  },
  'mercedes-cla-c117': {
    cats: ['Mercedes-Benz C117 (2013–2016)', 'Mercedes-Benz C117'],
    deWiki: 'Mercedes-Benz Baureihe 117',
    enWiki: 'Mercedes-Benz CLA',
    must: /mercedes.*(cla|c_?117)/i,
    reject: /c118|c_118|facelift|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'mercedes-cla-c117-facelift': {
    cats: ['Mercedes-Benz C117 (facelift)', 'Mercedes-Benz C117'],
    deWiki: 'Mercedes-Benz Baureihe 117',
    enWiki: 'Mercedes-Benz CLA',
    must: /mercedes.*(cla|c_?117).*(facelift|2016|2017|2018|2019)/i,
    reject: /c118|c_118|2013|2014|2015|2020|2021|2022|2023|2024|2025/i,
  },

  // ── RENAULT ──
  'renault-clio-2': {
    cats: ['Renault Clio II', 'Renault Clio II Phase 2'],
    deWiki: 'Renault Clio II',
    enWiki: 'Renault Clio',
    must: /clio/i,
    reject: /iii|iv|v|vi|2006|2007|2008|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'renault-clio-3-facelift': {
    cats: ['Renault Clio III Phase II', 'Renault Clio III'],
    deWiki: 'Renault Clio III',
    enWiki: 'Renault Clio',
    must: /clio.*(iii|3).*(facelift|phase|2009|2010|2011|2012)/i,
    reject: /campus|ii|iv|v|2005|2006|2007|2008|2013|2014|2015|2016|2017|2018|2019|2020/i,
  },
  'renault-clio-5-facelift': {
    cats: ['Renault Clio V (facelift)', 'Renault Clio V'],
    deWiki: 'Renault Clio V',
    enWiki: 'Renault Clio',
    must: /clio.*(facelift|2023|2024|phase)/i,
    reject: /clio_vi|clio_6|2019|2020|2021|2022|2026/i,
  },
  'renault-megane-2-facelift': {
    cats: ['Renault Mégane II Phase II', 'Renault Mégane II'],
    deWiki: 'Renault Mégane II',
    enWiki: 'Renault Mégane',
    must: /m[eé]gane/i,
    reject: /iii|iv|v|e-tech|2003|2004|2005|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020/i,
  },
  'renault-megane-3-facelift': {
    cats: ['Renault Mégane III Phase III', 'Renault Mégane III (facelift)', 'Renault Mégane III'],
    deWiki: 'Renault Mégane III',
    enWiki: 'Renault Mégane',
    must: /m[eé]gane.*(facelift|phase_?3|2014|2015|2016)/i,
    reject: /iv|ii|2009|2010|2011|2017|2018|2019|2020/i,
  },
  'renault-megane-4-facelift': {
    cats: ['Renault Mégane IV (facelift)', 'Renault Mégane IV'],
    deWiki: 'Renault Mégane IV',
    enWiki: 'Renault Mégane',
    must: /m[eé]gane.*(facelift|2020|2021|2022|2023|phase)/i,
    reject: /trophy-r|e-tech_electric|2016|2017|2018|2019|iii/i,
  },
  'renault-scenic-2': {
    cats: ['Renault Scénic II'],
    deWiki: 'Renault Scénic',
    enWiki: 'Renault Scénic',
    must: /sc[eé]nic/i,
    reject: /iii|iv|v|e-tech|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020/i,
  },
  'renault-captur-2': {
    cats: ['Renault Captur II (2019–2024)', 'Renault Captur II'],
    deWiki: 'Renault Captur II',
    enWiki: 'Renault Captur',
    must: /captur/i,
    reject: /facelift|2024|2025|2026|2013|2014|2015|2016|2017|2018/i,
  },

  // ── CITROEN & DS ──
  'citroen-c3-1': {
    cats: ['Citroën C3 I'],
    deWiki: 'Citroën C3',
    enWiki: 'Citroën C3',
    must: /c3/i,
    reject: /ii|iii|iv|aircross|picasso|pluriel|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025|2026/i,
  },
  'citroen-c4-2': {
    cats: ['Citroën C4 II'],
    deWiki: 'Citroën C4',
    enWiki: 'Citroën C4',
    must: /c4/i,
    reject: /cactus|picasso|spacetourer|aircross|iii|2004|2005|2006|2007|2008|2009|2020|2021|2022|2023|2024|2025/i,
  },
  'citroen-c3-aircross': {
    cats: ['Citroën C3 Aircross (2017–2021)', 'Citroën C3 Aircross'],
    deWiki: 'Citroën C3 Aircross',
    enWiki: 'Citroën C3 Aircross',
    must: /c3.*aircross/i,
    reject: /ë-c3|e-c3|2024|2025|2026|facelift|2022|2023|brazil|cc24/i,
  },
  'citroen-c5-aircross': {
    cats: ['Citroën C5 Aircross (2017–2022)', 'Citroën C5 Aircross'],
    deWiki: 'Citroën C5 Aircross',
    enWiki: 'Citroën C5 Aircross',
    must: /c5.*aircross/i,
    reject: /facelift|2022|2023|2024|2025|2026/i,
  },
  'ds-ds3': {
    cats: ['DS 3 (hatchback)', 'Citroën DS3'],
    deWiki: 'DS 3',
    enWiki: 'DS 3',
    must: /ds_?3/i,
    reject: /crossback|2019|2020|2021|2022|2023|2024|2025/i,
  },

  // ── DACIA & DAEWOO ──
  'dacia-sandero-3': {
    cats: ['Dacia Sandero III (2020–2022)', 'Dacia Sandero III'],
    deWiki: 'Dacia Sandero III',
    enWiki: 'Dacia Sandero',
    must: /sandero.*(iii|3|2021|2022)/i,
    reject: /facelift|2013|2014|2015|2016|2017|2018|2019|2020|2023|2024|2025|ii/i,
  },
  'dacia-solenza': {
    cats: ['Dacia Solenza'],
    deWiki: 'Dacia Solenza',
    enWiki: 'Dacia Solenza',
    must: /solenza/i,
    reject: /logan|sandero/i,
  },
  'daewoo-cielo': {
    cats: ['Daewoo Nexia', 'Daewoo Cielo'],
    deWiki: 'Daewoo Nexia',
    enWiki: 'Daewoo LeMans',
    must: /daewoo.*(cielo|nexia)/i,
    reject: /n150|2008|2009|2010|2011|2012|2013|2014|2015|uz-daewoo/i,
  },

  // ── SKODA ──
  'skoda-fabia-1': {
    cats: ['Škoda Fabia I'],
    deWiki: 'Škoda Fabia I',
    enWiki: 'Škoda Fabia',
    must: /fabia/i,
    reject: /ii|iii|iv|5j|nj|pj|2007|2008|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'skoda-fabia': {
    cats: ['Škoda Fabia III (2014–2018)', 'Škoda Fabia III'],
    deWiki: 'Škoda Fabia III',
    enWiki: 'Škoda Fabia',
    must: /fabia/i,
    reject: /vrs|ii|iv|facelift|2013|2014|2019|2020|2021|2022|2023|2024/i,
  },
  'skoda-octavia-1': {
    cats: ['Škoda Octavia I (1996–2000)', 'Škoda Octavia I'],
    deWiki: 'Škoda Octavia I',
    enWiki: 'Škoda Octavia',
    must: /octavia/i,
    reject: /facelift|ii|iii|iv|1z|5e|nx|2001|2002|2003|2004|2005|2006|2007|2008|2009|2010|2011|2012|2013|2014|2015/i,
  },
  'skoda-octavia-1-facelift': {
    cats: ['Škoda Octavia I (2000–2010)', 'Škoda Octavia I (facelift)', 'Škoda Octavia I'],
    deWiki: 'Škoda Octavia I',
    enWiki: 'Škoda Octavia',
    must: /octavia.*(1u|tour|i,|facelift|2001|2002|2003|2004|2005)/i,
    reject: /ii|iii|iv|1z|5e|nx|2008|2009|2010|2011|2012|2013|2014|2015/i,
  },
  'skoda-superb-1': {
    cats: ['Škoda Superb I'],
    deWiki: 'Škoda Superb I',
    enWiki: 'Škoda Superb',
    must: /superb/i,
    reject: /ii|iii|iv|3t|3v|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'skoda-superb-3': {
    cats: ['Škoda Superb III (2015–2019)', 'Škoda Superb III'],
    deWiki: 'Škoda Superb III',
    enWiki: 'Škoda Superb',
    must: /superb/i,
    reject: /iv|ii|facelift|2020|2021|2022|2023|2024|2025/i,
  },
  'skoda-kodiaq': {
    cats: ['Škoda Kodiaq I (2016–2021)', 'Škoda Kodiaq I', 'Škoda Kodiaq'],
    deWiki: 'Škoda Kodiaq I',
    enWiki: 'Škoda Kodiaq',
    must: /kodiaq/i,
    reject: /kodiaq_ii|facelift|2021|2022|2023|2024|2025|2026/i,
  },

  // ── FORD ──
  'ford-kuga-1': {
    cats: ['Ford Kuga I'],
    deWiki: 'Ford Kuga',
    enWiki: 'Ford Kuga',
    must: /kuga/i,
    reject: /phev|ii|iii|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'ford-kuga-2-facelift': {
    cats: ['Ford Kuga II (facelift)', 'Ford Kuga II'],
    deWiki: 'Ford Kuga',
    enWiki: 'Ford Kuga',
    must: /kuga.*(facelift|2017|2018|2019)/i,
    reject: /iii|phev|2008|2009|2010|2011|2012|2013|2014|2015|2020|2021|2022|2023|2024|2025/i,
  },
  'ford-kuga-3': {
    cats: ['Ford Kuga III (2019–2024)', 'Ford Kuga III'],
    deWiki: 'Ford Kuga',
    enWiki: 'Ford Kuga',
    must: /kuga/i,
    reject: /china|ii|facelift|2013|2014|2015|2016|2017|2018|2024|2025/i,
  },
  'ford-mondeo-5-facelift': {
    cats: ['Ford Mondeo Mk V (facelift)', 'Ford Mondeo Mk V'],
    deWiki: 'Ford Mondeo',
    enWiki: 'Ford Mondeo (fourth generation)',
    must: /mondeo.*(2019|2020|2021|facelift)/i,
    reject: /china|evos|2014|2015|2016|2017/i,
  },
  'ford-s-max-1': {
    cats: ['Ford S-MAX I'],
    deWiki: 'Ford S-MAX',
    enWiki: 'Ford S-Max',
    must: /s-?max/i,
    reject: /ii|\(ii\)|2015|2016|2017|2018|2019|2020|2021|2022/i,
  },
  'ford-c-max-1': {
    cats: ['Ford C-MAX I', 'Ford Focus C-MAX'],
    deWiki: 'Ford C-MAX',
    enWiki: 'Ford C-Max',
    must: /c-?max/i,
    reject: /ii|\(ii\)|grand_c-max|2011|2012|2013|2014|2015|2016|2017|2018/i,
  },
  'ford-tourneo-courier': {
    cats: ['Ford Tourneo Courier (1st generation)', 'Ford Tourneo Courier'],
    deWiki: 'Ford Transit Courier',
    enWiki: 'Ford Transit Courier',
    must: /tourneo_courier/i,
    reject: /2nd|2023|2024|2025|2026/i,
  },

  // ── VOLVO / MINI / JEEP / LAND ROVER / FIAT / LANCIA / CHEVROLET ──
  'volvo-s60-2': {
    cats: ['Volvo S60 II (2010–2013)', 'Volvo S60 II'],
    deWiki: 'Volvo S60',
    enWiki: 'Volvo S60',
    must: /s60/i,
    reject: /iii|facelift|2001|2002|2003|2004|2005|2006|2007|2008|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'volvo-s60-2-facelift': {
    cats: ['Volvo S60 II (facelift)', 'Volvo S60 II'],
    deWiki: 'Volvo S60',
    enWiki: 'Volvo S60',
    must: /s60.*(facelift|2014|2015|2016|2017|2018)/i,
    reject: /iii|2001|2002|2003|2004|2005|2006|2007|2008|2010|2011|2012|2019|2020|2021|2022|2023|2024/i,
  },
  'volvo-xc90-1': {
    cats: ['Volvo XC90 I'],
    deWiki: 'Volvo XC90',
    enWiki: 'Volvo XC90',
    must: /xc90/i,
    reject: /ii|\(ii\)|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024|2025/i,
  },
  'mini-hatch-f56': {
    cats: ['Mini Hatch (F56)', 'Mini (F56)'],
    deWiki: 'Mini (BMW Group)',
    enWiki: 'Mini Hatch',
    must: /mini.*(f56|f55|cooper|one|hatch)/i,
    reject: /j01|f66|r56|r50|countryman|clubman|2024|2025|2026/i,
  },
  'jeep-compass': {
    cats: ['Jeep Compass (MP)', 'Jeep Compass (2017–2021)'],
    deWiki: 'Jeep Compass',
    enWiki: 'Jeep Compass',
    must: /compass/i,
    reject: /j4u|2025|2026|2007|2008|2009|2010|2011|2012|2013|2014|2015|mk49/i,
  },
  'land-rover-evoque-1-facelift': {
    cats: ['Range Rover Evoque (L538, facelift)', 'Range Rover Evoque (L538)'],
    deWiki: 'Range Rover Evoque',
    enWiki: 'Range Rover Evoque',
    must: /evoque.*(2016|2017|2018|facelift)/i,
    reject: /l551|2011|2012|2013|2014|2019|2020|2021|2022|2023|2024|convertible/i,
  },
  'fiat-500': {
    cats: ['Fiat 500 (2015)', 'Fiat 500 (2007, facelift)', 'Fiat 500 (2007)'],
    deWiki: 'Fiat 500 (2007)',
    enWiki: 'Fiat 500 (2007)',
    must: /fiat.*500/i,
    reject: /500x|500l|500e|abarth|2007|2008|2009|2010|2011|2012|2013|2014|195|196|197/i,
  },
  'fiat-doblo-2': {
    cats: ['Fiat Doblò II'],
    deWiki: 'Fiat Doblò',
    enWiki: 'Fiat Doblò',
    must: /dobl[oò]/i,
    reject: /cargo|kasten|van|work_up|2001|2002|2003|2004|2005|2006|2007|2008|2022|2023|2024/i,
  },
  'lancia-ypsilon': {
    cats: ['Lancia Ypsilon (Type 846)', 'Lancia Ypsilon (2011)'],
    deWiki: 'Lancia Ypsilon',
    enWiki: 'Lancia Ypsilon',
    must: /ypsilon/i,
    reject: /2024|2025|2026|hf|843|840|2003|2004|2005|2006|2007|2008/i,
  },
  'chevrolet-cruze': {
    cats: ['Chevrolet Cruze (J300)', 'Chevrolet Cruze hatchback'],
    deWiki: 'Chevrolet Cruze',
    enWiki: 'Chevrolet Cruze',
    must: /cruze/i,
    reject: /j400|2016|2017|2018|2019|2020/i,
  },

  // ── HYUNDAI & KIA ──
  'hyundai-i10-2': {
    cats: ['Hyundai i10 (IA)'],
    deWiki: 'Hyundai i10',
    enWiki: 'Hyundai i10',
    must: /i10/i,
    reject: /iii|ac3|pa|2008|2009|2010|2011|2012|2020|2021|2022|2023|2024|2025/i,
  },
  'hyundai-i20': {
    cats: ['Hyundai i20 (BC3)'],
    deWiki: 'Hyundai i20',
    enWiki: 'Hyundai i20',
    must: /i20/i,
    reject: /pb|gb|2009|2010|2011|2012|2013|2014|2015|2016|2017|2018|2019|coupe/i,
  },
  'hyundai-i30-2': {
    cats: ['Hyundai i30 (GD, 2012–2015)', 'Hyundai i30 (GD)'],
    deWiki: 'Hyundai i30',
    enWiki: 'Hyundai i30',
    must: /i30/i,
    reject: /pd|fd|facelift|2007|2008|2009|2010|2015|2016|2017|2018|2019|2020|2021|2022|2023/i,
  },
  'hyundai-i30-2-facelift': {
    cats: ['Hyundai i30 (GD, facelift)', 'Hyundai i30 (GD)'],
    deWiki: 'Hyundai i30',
    enWiki: 'Hyundai i30',
    must: /i30.*(gd|2015|2016|facelift)/i,
    reject: /pd|fd|2012|2013|2014|2017|2018|2019|2020|2021|2022|2023/i,
  },
  'hyundai-kona-2': {
    cats: ['Hyundai Kona (SX2)'],
    deWiki: 'Hyundai Kona',
    enWiki: 'Hyundai Kona',
    must: /kona/i,
    reject: /os|kona_n|2017|2018|2019|2020|2021|2022/i,
  },
  'hyundai-tucson-4-facelift': {
    cats: ['Hyundai Tucson (NX4, facelift)', 'Hyundai Tucson (NX4)'],
    deWiki: 'Hyundai Tucson',
    enWiki: 'Hyundai Tucson',
    must: /tucson.*(2024|2025|facelift)/i,
    reject: /nx5|tl|lm|jm|2020|2021|2022|2023/i,
  },
  'hyundai-elantra-6': {
    cats: ['Hyundai Elantra (AD)', 'Hyundai Avante (AD)'],
    deWiki: 'Hyundai Elantra',
    enWiki: 'Hyundai Elantra',
    must: /elantra|avante/i,
    reject: /gt|touring|hatchback|cn7|md|hd|2011|2012|2013|2014|2015|2021|2022|2023|2024|2025/i,
  },
  'kia-ceed-1': {
    cats: ["Kia Cee'd (ED)", 'Kia Ceed (ED)'],
    deWiki: "Kia cee'd",
    enWiki: 'Kia Ceed',
    must: /cee'?d/i,
    reject: /jd|cd|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023/i,
  },
  'kia-ceed-2-facelift': {
    cats: ["Kia Cee'd (JD, facelift)", "Kia Cee'd (JD)"],
    deWiki: "Kia cee'd",
    enWiki: 'Kia Ceed',
    must: /cee'?d.*(jd|2015|2016|2017|facelift)/i,
    reject: /cd|ed|2012|2013|2014|2018|2019|2020|2021|2022|2023/i,
  },
  'kia-sportage-4-facelift': {
    cats: ['Kia Sportage (QL, facelift)', 'Kia Sportage (QL)'],
    deWiki: 'Kia Sportage',
    enWiki: 'Kia Sportage',
    must: /sportage.*(ql|2019|2020|2021|facelift)/i,
    reject: /nq5|sl|je|2016|2017|2022|2023|2024|2025/i,
  },
  'kia-niro-1-facelift': {
    cats: ['Kia Niro (DE, facelift)', 'Kia Niro (DE)'],
    deWiki: 'Kia Niro',
    enWiki: 'Kia Niro',
    must: /niro.*(2019|2020|2021|facelift)/i,
    reject: /sg2|2016|2017|2018|2022|2023|2024|2025/i,
  },

  // ── TOYOTA / SUZUKI / MAZDA / HONDA / NISSAN / SUBARU ──
  'toyota-corolla-12-facelift': {
    cats: ['Toyota Corolla (E210, facelift)', 'Toyota Corolla (E210)'],
    deWiki: 'Toyota Corolla',
    enWiki: 'Toyota Corolla (E210)',
    must: /corolla.*(2023|2024|2025|facelift)/i,
    reject: /gr_corolla|cross|2019|2020|2021|2022/i,
  },
  'toyota-urban-cruiser': {
    cats: ['Toyota Urban Cruiser (XP110)', 'Toyota Urban Cruiser'],
    deWiki: 'Toyota Urban Cruiser',
    enWiki: 'Toyota Urban Cruiser',
    must: /urban_cruiser/i,
    reject: /taisor|hyryder|2020|2021|2022|2023|2024|2025/i,
  },
  'suzuki-sx4': {
    cats: ['Suzuki SX4 (1st generation)', 'Suzuki SX4'],
    deWiki: 'Suzuki SX4',
    enWiki: 'Suzuki SX4',
    must: /sx4/i,
    reject: /s-cross|scross|3rd|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'mazda-2-de': {
    cats: ['Mazda2 (DE)'],
    deWiki: 'Mazda2',
    enWiki: 'Mazda2',
    must: /mazda_?2/i,
    reject: /dy|dj|dl|2003|2004|2005|2006|2015|2016|2017|2018|2019|2020|2021|2022|2023|2024/i,
  },
  'mazda-3-bl': {
    cats: ['Mazda3 (BL)'],
    deWiki: 'Mazda3',
    enWiki: 'Mazda3',
    must: /mazda_?3/i,
    reject: /bk|bm|bn|bp|2004|2005|2006|2007|2014|2015|2016|2017|2018|2019|2020|2021|2022/i,
  },
  'mazda-cx-5-2-facelift': {
    cats: ['Mazda CX-5 (KF, facelift)', 'Mazda CX-5 (KF)'],
    deWiki: 'Mazda CX-5',
    enWiki: 'Mazda CX-5',
    must: /cx-?5.*(2022|2023|2024|2025|facelift)/i,
    reject: /ke|2012|2013|2014|2015|2016|2017|2018|2019|2020/i,
  },
  'honda-hr-v-2': {
    cats: ['Honda HR-V (2nd generation)', 'Honda Vezel (RU)'],
    deWiki: 'Honda HR-V',
    enWiki: 'Honda HR-V',
    must: /hr-?v/i,
    reject: /rv|e:hev|2022|2023|2024|2025|1999|2000|2001|2002|2003|2004/i,
  },
  'nissan-micra-k14': {
    cats: ['Nissan Micra (K14)'],
    deWiki: 'Nissan Micra',
    enWiki: 'Nissan Micra',
    must: /micra/i,
    reject: /k13|k12|k11|2010|2011|2012|2013|2014|2015|2016/i,
  },
  'nissan-juke-1': {
    cats: ['Nissan Juke (F15)'],
    deWiki: 'Nissan Juke',
    enWiki: 'Nissan Juke',
    must: /juke/i,
    reject: /f16|ii|2020|2021|2022|2023|2024|2025/i,
  },
  'nissan-qashqai-j11-facelift': {
    cats: ['Nissan Qashqai (J11, facelift)', 'Nissan Qashqai (J11)'],
    deWiki: 'Nissan Qashqai',
    enWiki: 'Nissan Qashqai',
    must: /qashqai.*(2017|2018|2019|2020|facelift)/i,
    reject: /j12|j10|2014|2015|2016|2021|2022|2023|2024|2025/i,
  },
  'nissan-qashqai-j12': {
    cats: ['Nissan Qashqai (J12, 2021–2024)', 'Nissan Qashqai (J12)'],
    deWiki: 'Nissan Qashqai',
    enWiki: 'Nissan Qashqai',
    must: /qashqai/i,
    reject: /facelift|2024|2025|2026|j11|j10/i,
  },
  'nissan-leaf-2': {
    cats: ['Nissan Leaf (ZE1)'],
    deWiki: 'Nissan Leaf',
    enWiki: 'Nissan Leaf',
    must: /leaf/i,
    reject: /ze0|ze2|2011|2012|2013|2014|2015|2016|2025|2026/i,
  },
  'nissan-almera-n16': {
    cats: ['Nissan Almera (N16)'],
    deWiki: 'Nissan Almera',
    enWiki: 'Nissan Almera',
    must: /almera/i,
    reject: /n17|n18|n15|tino|2012|2013|2014|2015|2016|2017|2018|2019|2020|2021|2022|2023/i,
  },
  'subaru-impreza-4': {
    cats: ['Subaru Impreza (4th generation)', 'Subaru Impreza (GJ)', 'Subaru Impreza (GP)'],
    deWiki: 'Subaru Impreza',
    enWiki: 'Subaru Impreza',
    must: /impreza/i,
    reject: /wrx|sti|2017|2018|2019|2020|2021|2022|2023|2024|2025|2001|2002|2003|2004|2005|2006|2007|2008/i,
  },
  'subaru-forester-4': {
    cats: ['Subaru Forester (SJ)', 'Subaru Forester (4th generation)'],
    deWiki: 'Subaru Forester',
    enWiki: 'Subaru Forester',
    must: /forester/i,
    reject: /sk|sl|sh|sg|sf|2005|2006|2007|2008|2009|2010|2011|2019|2020|2021|2022|2023|2024|2025/i,
  },
};

async function fetchJson(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise((r) => setTimeout(r, 700 * (i + 1)));
    }
  }
  return null;
}

async function fetchCategoryFiles(catName, limit = 50) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=categorymembers' +
    `&gcmtitle=${encodeURIComponent('Category:' + catName)}&gcmtype=file&gcmlimit=${limit}` +
    '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=960';
  const data = await fetchJson(url);
  if (!data?.query?.pages) return [];
  return Object.values(data.query.pages)
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info?.thumburl) return null;
      return {
        title: p.title || '',
        url: info.thumburl,
        width: info.thumbwidth || info.width || 960,
        height: info.thumbheight || info.height || 640,
        mime: info.mime || '',
      };
    })
    .filter(Boolean);
}

async function fetchWikiArticleFiles(lang, articleTitle) {
  const listUrl =
    `https://${lang}.wikipedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(articleTitle)}` +
    '&prop=images&imlimit=80';
  const data = await fetchJson(listUrl);
  const page = Object.values(data?.query?.pages || {})[0];
  if (!page?.images?.length) return [];

  // Normalize File: titles for Commons imageinfo batch query (up to 40 at a time)
  const fileTitles = page.images
    .map((img) => img.title.replace(/^Datei:/i, 'File:'))
    .filter((t) => /\.jpe?g$/i.test(t) && !GLOBAL_REJECT.test(t))
    .slice(0, 45);

  if (fileTitles.length === 0) return [];
  const infoUrl =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    `&titles=${encodeURIComponent(fileTitles.join('|'))}` +
    '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=960';
  const infoData = await fetchJson(infoUrl);
  if (!infoData?.query?.pages) return [];
  return Object.values(infoData.query.pages)
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info?.thumburl) return null;
      return {
        title: p.title || '',
        url: info.thumburl,
        width: info.thumbwidth || info.width || 960,
        height: info.thumbheight || info.height || 640,
        mime: info.mime || '',
      };
    })
    .filter(Boolean);
}

function scoreCandidate(cand, fromExactCat) {
  const t = cand.title.toLowerCase();
  let score = fromExactCat ? 25 : 10;
  if (/frontansicht|front_left|front_right|_front\.|–_f_|_f_\d|\(front\)/i.test(t)) score += 35;
  if (/düsseldorf|ratingen|mettmann|wülfrath|leonberg|stuttgart|münchen|frankfurt|essen/i.test(t)) score += 15;
  if (cand.width >= 800 && cand.height >= 450 && cand.width > cand.height) score += 10;
  const aspect = cand.width / Math.max(1, cand.height);
  if (aspect >= 1.25 && aspect <= 1.85) score += 10;
  return score;
}

function filterCandidates(list, spec, usedUrls, fromExactCat) {
  const out = [];
  for (const r of list) {
    if (r.mime !== 'image/jpeg') continue;
    if (r.width < 600 || r.height < 340 || r.width <= r.height) continue;
    const cleanUrl = r.url.split('?')[0];
    if (usedUrls.has(cleanUrl)) continue;
    const title = r.title.replace(/^File:/i, '');
    if (GLOBAL_REJECT.test(title)) continue;
    if (spec.reject && spec.reject.test(title)) continue;
    if (!spec.must.test(title)) continue;
    out.push({ ...r, score: scoreCandidate(r, fromExactCat) });
  }
  return out;
}

async function resolveSlug(slug, spec, usedUrls) {
  let pool = [];

  // 1. Try exact Wikimedia Commons categories first
  for (let i = 0; i < (spec.cats || []).length; i++) {
    const files = await fetchCategoryFiles(spec.cats[i], 50);
    pool.push(...filterCandidates(files, spec, usedUrls, i === 0));
    if (pool.some((p) => p.score >= 55)) break;
  }

  // 2. Fall back to German Wikipedia article images (super high quality Frontansicht photos!)
  if (pool.length === 0 || Math.max(...pool.map((p) => p.score)) < 50) {
    if (spec.deWiki) {
      const files = await fetchWikiArticleFiles('de', spec.deWiki);
      pool.push(...filterCandidates(files, spec, usedUrls, false));
    }
  }

  // 3. Fall back to English Wikipedia article images
  if (pool.length === 0 || Math.max(...pool.map((p) => p.score)) < 45) {
    if (spec.enWiki) {
      const files = await fetchWikiArticleFiles('en', spec.enWiki);
      pool.push(...filterCandidates(files, spec, usedUrls, false));
    }
  }

  pool.sort((a, b) => b.score - a.score);
  return pool[0] || null;
}

async function main() {
  const raw = await fs.readFile(PHOTO_MAP_PATH, 'utf8');
  const photoMap = JSON.parse(raw);

  const slugs = Object.keys(TARGETS);
  const usedUrls = new Set(
    Object.entries(photoMap)
      .filter(([slug]) => !TARGETS[slug])
      .map(([, v]) => (v?.url || '').split('?')[0])
      .filter(Boolean)
  );

  console.log(`Resolving ${slugs.length} flagged models via Wikimedia Categories + de/en Wikipedia...`);
  const updated = [];
  const failed = [];

  // Process with mild concurrency (4 at a time) so it finishes in ~25 seconds
  const CONC = 4;
  let cursor = 0;
  async function worker() {
    while (cursor < slugs.length) {
      const idx = cursor++;
      const slug = slugs[idx];
      const spec = TARGETS[slug];
      const best = await resolveSlug(slug, spec, usedUrls);
      if (best) {
        const cleanUrl = best.url.split('?')[0];
        if (!usedUrls.has(cleanUrl)) {
          usedUrls.add(cleanUrl);
          photoMap[slug] = {
            url: best.url,
            width: best.width,
            height: best.height,
            source: 'wikimedia-v29-verified',
            title: best.title,
          };
          updated.push(slug);
          console.log(`  [${idx + 1}/${slugs.length}] OK   ${slug} -> ${best.title}`);
          continue;
        }
      }
      failed.push(slug);
      console.log(`  [${idx + 1}/${slugs.length}] MISS ${slug}`);
    }
  }

  await Promise.all(Array.from({ length: CONC }, worker));
  await fs.writeFile(PHOTO_MAP_PATH, JSON.stringify(photoMap, null, 2) + '\n', 'utf8');

  console.log(`\n=== SUMMARY ===`);
  console.log(`Replaced: ${updated.length}/${slugs.length} | Missed: ${failed.length}`);
  if (failed.length) {
    console.log(`Still missed:\n  ${failed.join('\n  ')}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
