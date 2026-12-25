# Prag75 — Ghidul Auto pentru Șoferii Începători din România (≤ 0,075 kW/kg)

**Prag75** este o platformă web SSR optimizată SEO pentru explorarea, filtrarea și compararea autoturismelor conforme cu **Legea nr. 241/2026** (Monitorul Oficial Partea I nr. 1054 / 24 decembrie 2026), care introduce limita raportului putere/masă de **0,075 kW/kg** (75 kW/tonă ≈ 102 CP/tonă) pentru șoferii începători din categoria B în primii 2 ani de permis (aplicabil permiselor obținute după **1 ianuarie 2028**).

## Funcționalități (Versiunea 2)

- **Catalog extins pe piața reală din România (284 modele · 910 motorizări · 33 mărci din 12 țări)** — acoperă topul înmatriculărilor noi și second-hand din România (MAI/DGPCI & ACAROM 2025–2026), de la mașini accesibile de 2.000–5.000 € (Golf 4/5, Logan 1/2, Corsa D, Astra H, Clio 3/4) până la modele noi 2025–2026 (Dacia Bigster, Duster 3, BYD Dolphin/Atto 3, MG3/MG4, Toyota Yaris Cross).
- **Poze reale pentru 100% dintre modele (284/284)** — imagini verificate Wikimedia Commons servite rapid cu `loading="lazy"`.
- **Experiență duală „Mod Simplu” (pentru începători de 18 ani) & „Mod Tehnic” (kW/kg & CIV)** — design aerisit, fără aglomerare și fără jargon tehnic la prima vedere.
- **Filtre customizabile cu slidere duble (Min–Max + input numeric direct)** — poți combina simultan buget (€), an fabricație, combustibil, cutie, caroserie, mărci (cu căutare instant), plus 9 filtre avansate opționale pe care le poți activa/ascunde din sidebar (putere CP, consum, fiabilitate, raport kW/kg, cilindree, greutate, lungime, țara mărcii, normă Euro).
- **Harta Interactivă a Mașinilor (`/harta`)** — grafic scatter/bubble Retina cu zoom & pan, unde poți explora vizual toate cele 284 de modele după Preț, Fiabilitate, Consum, Vechime sau Raport kW/kg (cu linia limitei de `0,075 kW/kg` și previzualizare instant cu poză).
- **Grafic Radial (Radar SVG) pe 5 axe** (*Populară, Fiabilă, Economică, Accesibilă, Recomandată*) + ordonare atât pentru modele, cât și pentru motorizări.
- **Calculator Oficial de Talon / CIV (`/calculator`)**, **Comparator Side-by-Side (`/comparatie`)**, **Estimator Costuri Anuale RO (Impozit 2026/2027 + RCA B0 + combustibil)** și **Ghidul complet al Legii nr. 241/2026 (`/lege`)**.
- **SEO Nativ SSR + Cloudflare Workers Ready** — `server.js` (Express) și `src/worker.js` + `wrangler.jsonc` (Cloudflare Workers + Static Assets), JSON-LD complet și `/sitemap.xml` cu 336 URL-uri.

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
