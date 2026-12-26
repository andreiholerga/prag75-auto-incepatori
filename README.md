# Prag75 — Ghidul Auto pentru Șoferii Începători din România (≤ 0,075 kW/kg)

**Prag75** este o platformă web SSR optimizată SEO pentru explorarea, filtrarea și compararea autoturismelor conforme cu **Legea nr. 241/2026** (Monitorul Oficial Partea I nr. 1054 / 24 decembrie 2026), care introduce limita raportului putere/masă de **0,075 kW/kg** (75 kW/tonă ≈ 102 CP/tonă) pentru șoferii începători din categoria B în primii 2 ani de permis (aplicabil permiselor obținute după **1 ianuarie 2028**).

## Funcționalități (Versiunea 2.6)

- **Catalog complet pe tot spectrul pieței auto din România (467 modele · 1.336 motorizări · 54 mărci din 12 țări)** — acoperă mașini din **1990–2026**, prețuri de la **950 € la 225.000 €** și scoruri reale de fiabilitate (**34–98/100**), inclusiv **71 modele sport/lux fără nicio motorizare legală**.
- **Variante de caroserie unificate pe fiecare model (159 modele multi-caroserie · 129 cu opțiune Break/Combi)** — Sedan, Combi/Break/Variant/Avant/Touring/SW/MCV, Hatchback, Fastback, Stepway, Coupé sau Cabrio sunt listate direct în pagina aceluiași model (ex. Škoda Octavia III: *Liftback / Sedan*, *Combi*, *Combi Scout*), cu **recalculare live a greutății (CIV), raportului kW/kg și verdictului legal** la schimbarea caroseriei!
- **Diferențiere clară Non-Facelift vs Facelift / LCI / Phase II (136 modele cross-verificate)** — card dedicat cu diferențele cheie (exterior, motoare, norme Euro, fiabilitate ex. BMW N47 vs B47, Audi EA888 Gen2 vs Gen3, Octavia 3 Pre-FL vs FL 2017) + filtre și etichete `Non-Facelift` / `Facelift` pe fiecare motorizare.
- **Claritate completă pe puterea P.2 continuă la electrice/hibride (0 anomalii)** — toate cele 63 de motorizări EV/Hibrid cu diferență între puterea continuă pe 30 de minute din rubrica **P.2** a talonului și puterea de vârf din broșură afișează explicit `P.2: X kW (Y CP continuu) · vârf Z CP` + tooltip explicativ.
- **Poze reale pentru 100% dintre modele (467/467)** — imagini verificate Wikimedia Commons servite rapid cu `loading="lazy"`.
- **Experiență duală „Mod Simplu” (pentru începători de 18 ani) & „Mod Tehnic” (kW/kg & CIV)** — design aerisit, fără aglomerare și fără jargon tehnic la prima vedere.
- **Filtre customizabile cu slidere duble (Min–Max + input numeric direct)** — poți combina simultan buget (900–250.000 €), an fabricație (1990–2026), combustibil, cutie, caroserie (inclusiv toate variantele Break/Combi/Sedan ale fiecărui model), mărci (54 mărci cu căutare instant), plus 10 filtre avansate opționale (putere CP, consum, fiabilitate 30–100, raport kW/kg, cilindree, greutate, lungime, Facelift/Non-Facelift, țara mărcii, normă Euro 2–6).
- **Harta Interactivă a Mașinilor (`/harta`)** — grafic scatter/bubble Retina cu zoom & pan, unde poți explora vizual toate cele 467 de modele după Preț, Fiabilitate, Consum, Vechime sau Raport kW/kg (cu linia limitei de `0,075 kW/kg`).
- **Grafic Radial (Radar SVG) pe 5 axe** (*Populară, Fiabilă, Economică, Accesibilă, Recomandată*) + **Calculator Oficial de Talon / CIV (`/calculator`)**, **Comparator Side-by-Side (`/comparatie`)**, **Estimator Costuri Anuale RO** și **Ghidul Legii nr. 241/2026 (`/lege`)**.
- **SEO Nativ SSR + Cloudflare Workers Ready** — `server.js` (Express) și `src/worker.js` + `wrangler.jsonc` (Cloudflare Workers + Static Assets), JSON-LD complet și `/sitemap.xml` cu 540 URL-uri.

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
