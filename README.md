# Prag75 — Ghidul Auto pentru Șoferii Începători din România (≤ 0,075 kW/kg)

**Prag75** este o platformă web SSR optimizată SEO pentru explorarea, filtrarea și compararea autoturismelor conforme cu **Legea nr. 241/2026** (Monitorul Oficial Partea I nr. 1054 / 24 decembrie 2026), care introduce limita raportului putere/masă de **0,075 kW/kg** (75 kW/tonă ≈ 102 CP/tonă) pentru șoferii începători din categoria B în primii 2 ani de permis (aplicabil permiselor obținute după **1 ianuarie 2028**).

## Funcționalități (Versiunea 2.5)

- **Catalog complet pe tot spectrul pieței auto din România (468 modele · 1.317 motorizări · 54 mărci din 12 țări)** — acoperă mașini din **1990–2026**, prețuri de la **950 € la 225.000 €** și scoruri reale de fiabilitate (**34–98/100**): de la clasice SH de buget (Dacia 1310/Solenza/Logan, Daewoo Tico/Matiz/Cielo, Golf III–VII, Astra F–K) și modele cu fiabilitate problematică (1.2 PureTech, N47, EA111, Wankel RX-8, Range Rover, Maserati), până la **71 modele sport/lux fără nicio motorizare legală** (Porsche 911, BMW M2–M5, Audi RS3/RS6/R8, Mercedes-AMG, Ferrari, Lamborghini, Ford Mustang, Golf R).
- **Claritate completă pe puterea P.2 continuă la electrice/hibride (0 anomalii)** — toate cele 63 de motorizări EV/Hibrid cu diferență între puterea continuă pe 30 de minute din rubrica **P.2** a talonului și puterea de vârf din broșură afișează explicit `P.2: X kW (Y CP continuu) · vârf Z CP` + etichetă explicativă cu tooltip, eliminând confuziile apparente (ex. 204 CP vârf cu 28–70 kW continuu în CIV).
- **Poze reale pentru 100% dintre modele (468/468)** — imagini verificate Wikimedia Commons servite rapid cu `loading="lazy"`.
- **Experiență duală „Mod Simplu” (pentru începători de 18 ani) & „Mod Tehnic” (kW/kg & CIV)** — design aerisit, fără aglomerare și fără jargon tehnic la prima vedere.
- **Filtre customizabile cu slidere duble (Min–Max + input numeric direct)** — poți combina simultan buget (900–250.000 €), an fabricație (1990–2026), combustibil, cutie, caroserie, mărci (54 mărci cu căutare instant), plus 9 filtre avansate opționale (putere CP, consum, fiabilitate 30–100, raport kW/kg, cilindree, greutate, lungime, țara mărcii, normă Euro 2–6).
- **Harta Interactivă a Mașinilor (`/harta`)** — grafic scatter/bubble Retina cu zoom & pan, unde poți explora vizual toate cele 468 de modele după Preț, Fiabilitate, Consum, Vechime sau Raport kW/kg (cu linia limitei de `0,075 kW/kg` care compară modelele legale verzi, cele la amendă portocalii și cele interzise roșii).
- **Grafic Radial (Radar SVG) pe 5 axe** (*Populară, Fiabilă, Economică, Accesibilă, Recomandată*) + ordonare atât pentru modele, cât și pentru motorizări.
- **Calculator Oficial de Talon / CIV (`/calculator`)**, **Comparator Side-by-Side (`/comparatie`)**, **Estimator Costuri Anuale RO (Impozit 2026/2027 + RCA B0 + combustibil)** și **Ghidul complet al Legii nr. 241/2026 (`/lege`)**.
- **SEO Nativ SSR + Cloudflare Workers Ready** — `server.js` (Express) și `src/worker.js` + `wrangler.jsonc` (Cloudflare Workers + Static Assets), JSON-LD complet și `/sitemap.xml` cu 541 URL-uri.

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
