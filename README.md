# Prag75 — Ghidul Auto pentru Șoferii Începători din România (≤ 0,075 kW/kg)

**Prag75** este o platformă web SSR optimizată SEO pentru explorarea, filtrarea și compararea autoturismelor conforme cu **Legea nr. 241/2026** (Monitorul Oficial Partea I nr. 1054 / 24 decembrie 2026), care introduce limita raportului putere/masă de **0,075 kW/kg** (75 kW/tonă ≈ 102 CP/tonă) pentru șoferii începători din categoria B în primii 2 ani de permis (aplicabil permiselor obținute după **1 ianuarie 2028**).

## Funcționalități (Versiunea 1)

- **Catalog complet (38 modele · 172 motorizări · 22 mărci din 11 țări)** — acoperire pentru toate cele 7 tipuri de caroserie (`Hatchback`, `Sedan`, `Break`, `SUV`, `City Car`, `Coupé`, `MPV`) și 6 tipuri de propulsie (`Benzină`, `Diesel`, `Hibrid`, `Plug-in Hybrid`, `Electric`, `GPL`).
- **Clasificare automată pe 3 zone legale** la fiecare motorizare:
  - **Legal (`≤ 0,0750 kW/kg`)**
  - **Zonă amendă fără suspendare (`0,0751 – 0,0820 kW/kg`)** — Clasa a IV-a (9–20 puncte amendă: 1.946,25 – 4.325 lei)
  - **Interzis · Suspendare 90 zile (`> 0,0820 kW/kg`)** — Clasa a IV-a + suspendarea permisului 90 de zile
- **Grafic Radial (Radar SVG) pe 5 axe** la fiecare model și motorizare: *Popularitate, Fiabilitate, Economie Consum, Accesibilitate Preț, Scor Recomandat* (interactiv + suprapunere multi-serie în comparator).
- **Ordonare (Sortare) atât la nivel de Modele, cât și la nivel de Motorizări**: Recomandate, Populare, Fiabile, Consum combustibil, Preț mediu, Raport kW/kg, Putere.
- **Filtrare multicriterială (14 dimensiuni)**: status legal, preț mediu (€), cilindree (cm³), combustibil, tip caroserie, dimensiuni (L/l/h mm), greutate proprie (kg), putere (kW/CP), raport putere/greutate (kW/kg), mărci (multi-select), țara mărcii, transmisie, normă Euro + 6 preseturi rapide.
- **Calculator Oficial de Talon / CIV (`/calculator`)**: calcul `P.2 (kW) ÷ Masă proprie (kg)`, convertor orientativ CP→kW cu avertisment legal, bară calibrată cu pragurile `0,075` și `0,082`, calcul rezervă în kW/CP și recomandări instant de mașini similare.
- **Comparator Side-by-Side (`/comparatie`)**: compară până la 3 motorizări cu diagramă radială suprapusă, evidențierea automată a câștigătorului pe criteriu și diferența de cost anual.
- **Estimator Costuri Anuale România (TCO 2026/2027)**: Impozit auto exact conform Art. 470 alin. (2) Cod Fiscal (pe cmc + normă Euro + cotă locală primărie), estimare orientativă RCA începător (B0, <30 ani) și cost anual combustibil.
- **Ghidul complet al Legii nr. 241/2026 (`/lege`)**: cronologie oficială, excepții (însoțitor ≥ 10 ani, scop exclusiv profesional), sancțiuni, cazuri speciale tehnice (EV P.2 continuu 30-min, absența plafonului absolut de kW vs Italia, diferențe de echipare), FAQ și checklist interactiv de achiziție.
- **SEO Tehnic Nativ (SSR)**: HTML complet randat pe server, meta-uri dinamice, canonical, OpenGraph, JSON-LD (`WebSite`, `CollectionPage`, `Car`, `FAQPage`, `WebApplication`, `BreadcrumbList`), `/sitemap.xml` (78 URL-uri) și `/robots.txt`.
- **Arhitectură Scalabilă**: `CatalogRepository` decuplat de storage și `partnerRegistry.js` pregătit cu feature flag (`ENABLE_PARTNER_LISTINGS=false` în v1) pentru integrări viitoare de anunțuri/parteneriate.

## Pornire locală

```bash
npm install
npm run validate
npm run test:worker
npm start
# Deschide http://localhost:8080
```

## Deploy pe Cloudflare Workers (gratuit, cu Static Assets)

Proiectul include entrypoint nativ Web Standards (`src/worker.js`) și configurarea `wrangler.jsonc` cu `./public` servit direct de pe edge.

### Varianta 1 — Deploy automat din GitHub (recomandat)
1. Intră în **Cloudflare Dashboard → Compute (Workers) → Workers & Pages → Create → Import a repository**.
2. Selectează `andreiholerga/prag75-auto-incepatori` (ramura `main`).
3. **Build command:** lasă gol *(nu necesită build)* · **Deploy command:** `npx wrangler deploy`.
4. Click **Deploy** — site-ul va fi live imediat pe `*.workers.dev` (și îi poți atașa un domeniu custom, ex. `prag75.ro`).

### Varianta 2 — Deploy din CLI
```bash
npm run cf:dev     # preview local Wrangler
npm run cf:deploy  # deploy live pe Cloudflare Workers
```

## Documentație & Roadmap

Vezi [docs/analiza-lege-si-roadmap.md](docs/analiza-lege-si-roadmap.md) pentru analiza detaliată a Legii nr. 241/2026 și planul de evoluție al platformei (v2 → v4).
