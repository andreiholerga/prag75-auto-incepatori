# Prag75 — Analiza completă a Legii nr. 241/2026 („Despicată în 4”) & Planul de Continuare a Aplicației

> **Data analizei:** 25 decembrie 2026  
> **Act normativ:** Legea nr. 241 din 23 decembrie 2026 pentru completarea OUG nr. 195/2002 privind circulația pe drumurile publice, publicată în Monitorul Oficial al României, Partea I, nr. 1054 din 24 decembrie 2026 (proiect L430/2025 Senat / Pl-x 555/2025 Camera Deputaților).

---

## Partea I — Legea nr. 241/2026 „Despicată în 4”

### 1. Cronologia și cadrul legislativ exact
| Etapă | Dată | Detaliu oficial |
| :--- | :--- | :--- |
| Inițiativă legislativă | 2025 | Inițiată de deputatul USR Cezar-Mihail Drăgoescu (L430/2025 / Pl-x 555/2025). Expunerea de motive invocă datele MAI: 17,26% din accidentele grave în 2023 (781/4.526) și 16,5% în 2024 (699/4.234) provocate de șoferi ≤22 ani. |
| Respingere la Senat | 8 dec. 2025 | Prima cameră sesizată respinge proiectul. |
| Raport comun suplimentar | 25 nov. 2026 | Comisiile Camerei Deputaților admit 7 amendamente esențiale: introduc aplicarea pentru permise obținute **după 1 ianuarie 2028**, clarifică excepțiile și diferențiază cele 2 trepte de sancțiuni. |
| Vot decisiv Camera Deputaților | 9 dec. 2026 | Adoptată cu **229 voturi pentru**, 16 contra, 1 abținere. |
| Promulgare Președinte | 22–23 dec. 2026 | Promulgată prin decret prezidențial de Nicușor Dan (**Legea nr. 241/2026**). |
| Publicare în Monitorul Oficial | **24 dec. 2026** | **Monitorul Oficial, Partea I, nr. 1054**. |
| Intrare în vigoare formală | ~24 iunie 2027 | Art. III: la **6 luni** de la publicarea în MO; în termen de **60 de zile** Guvernul actualizează HG nr. 1391/2006 (Regulamentul de aplicare). |
| Aplicare efectivă șoferi | **După 1 ianuarie 2028** | Art. II: restricția se aplică exclusiv persoanelor care obțin permisul categoria B **după 1 ianuarie 2028**, în primii **2 ani** de la obținere. |

### 2. Formula legală, pragul și capcanele tehnice din talon (CIV)
- **Art. 25 alin. (4) din OUG nr. 195/2002:** Conducătorii de autovehicule categoria B cu vechime **sub 2 ani** nu pot conduce autovehicule al căror raport putere/masă **depășește 0,075 kW/kg** (= 75 kW/tonă ≈ 101,97 CP/tonă).
- **Art. 25 alin. (5) — Formula exactă:**
  $$\text{Raport} = \frac{\text{Puterea nominală a motorului (kW)}}{\text{Masa proprie a autovehiculului (kg)}} \le 0{,}0750\ \text{kW/kg}$$
  - **Unde găsești valorile oficiale:**
    - **Puterea nominală (kW):** rubrica **P.2** din Certificatul de Înmatriculare (talon) și din CIV. *Nu* se folosesc caii-putere rotunjiți din anunțuri (1 kW = 1,35962 CP).
    - **Masa proprie (kg):** rubrica **G / Masă proprie** din CIV și documentele de omologare. *Nu* se confundă cu masa totală maximă autorizată (rubrica F.1 / F.2).
  - **Pragul exact:** O valoare de **exact `0,0750 kW/kg`** este **LEGALĂ** (legea interzice doar valorile care *depășesc* 0,075 kW/kg).

#### 5 Edge-Case-uri critice pe care majoritatea articolelor de presă le omit:
1. **România NU are plafon absolut de kW (spre deosebire de Italia):** Italia impune din dec. 2024 atât 75 kW/tonă, cât și un plafon absolut de 105 kW (~142 CP) pe 3 ani. Legea românească are **doar raportul de 0,075 kW/kg** pe 2 ani. Consecință practică majoră: o berlină sau un SUV mai greu (ex. 1.550–1.600 kg cu 110–118 kW / 150–160 CP, precum VW Passat 2.0 TDI 150 CP sau BMW 318d F30 150 CP) poate rămâne **sub 0,075 kW/kg**, în timp ce o mașină mică de oraș de 980 kg cu doar 81 kW (110 CP) **depășește limita** (`0,0827 kW/kg` → suspendare 90 zile!).
2. **Electrice (EV) și Plug-in Hybrid (PHEV):** La omologarea europeană (UNECE R85), în talon la rubrica **P.2** este trecută **puterea continuă pe 30 de minute**, nu puterea de vârf (*peak*) din reclamă! De exemplu, Peugeot e-208 sau Opel Corsa-e au 100 kW (136 CP) *peak*, dar ~57 kW continuu în P.2 la ~1.455 kg → raport oficial ~`0,039 kW/kg` (perfect legal!). Verificarea trebuie făcută întotdeauna pe CIV-ul concret.
3. **Variația masei proprii în funcție de echipare:** Același model și același motor pot varia cu **50–150 kg** între o versiune manuală de bază și una automată, 4x4, break sau cu trapă panoramică. Modelele situate în intervalul sensibil **`0,072 – 0,078 kW/kg`** pot fi legale într-o echipare și ilegale în alta — verificarea pe talon/CIV înainte de avans este obligatorie.
4. **Resoftare / Stage 1 (Chip-Tuning):** Modificarea neomologată a puterii anulează conformitatea tehnică (risc de reținere talon la control RAR + probleme de despăgubire RCA/CASCO în caz de accident), iar o omologare RAR la putere mai mare poate împinge mașina peste 0,075 kW/kg.
5. **Regulile existente din primul an rămân neschimbate:** În primele **12 luni** de permis rămân obligatorii semnul distinctiv de începător („lămâia”) și limita de viteză cu **20 km/h mai mică** în afara localităților (Art. 50 alin. 4 OUG 195/2002).

### 3. Cele 2 Excepții (Derogări) — Art. 25 alin. (6)
Un șofer începător vizat de lege poate conduce un vehicul peste `0,075 kW/kg` **exclusiv** în două situații:
1. **Cu însoțitor experimentat:** În același vehicul se află un titular al unui **permis categoria B valabil**, cu drept de a conduce activ și vechime de **cel puțin 10 ani**, care are obligația de a **supraveghea și îndruma** începătorul pe durata deplasării (nu doar prezență pasivă).
2. **Scop exclusiv profesional:** Vehiculul este utilizat **exclusiv profesional**, în **cadrul programului de lucru**, în baza unui **contract individual de muncă** (sau a altei relații de serviciu / forme legale de activitate), iar șoferul poate face **dovada** necesității folosirii acelui vehicul în atribuțiile de serviciu. *(Deplasările personale cu mașina de firmă NU sunt acoperite!)*

### 4. Sancțiunile — Două praguri clare (Art. 102)
Valoarea punctului-amendă din 1 iulie 2026 (valabilă și ca reper 2027) este **216,25 lei** (5% din salariul minim brut de 4.325 lei).

| Zonă raport kW/kg | Încadrare legală | Sancțiune pecuniară | Sancțiune complementară |
| :--- | :--- | :--- | :--- |
| **`≤ 0,0750 kW/kg`** | **Legal** | Nicio sancțiune | — |
| **`0,0751 – 0,0820 kW/kg`** *(depășire ≤ 0,007 kW/kg)* | Art. 102 alin. (1) pct. 42 | **Clasa a IV-a** (9–20 pct): **1.946,25 – 4.325 lei** *(973,13 lei jumătate din minim în 15 zile)* | **Fără suspendarea permisului** |
| **`> 0,0820 kW/kg`** *(depășire > 0,007 kW/kg)* | Art. 102 alin. (3) lit. i) | **Clasa a IV-a** (9–20 pct): **1.946,25 – 4.325 lei** | **Suspendarea permisului 90 de zile** |

---

## Partea II — Research de Piață & Feature-uri Esențiale

### Benchmark Europa & România
- **Precedentul italian (*neopatentati*):** După introducerea limitei în Italia, căutările lunare pentru *"auto neopatentati"*, *"verifica targa neopatentati"* și *"calcolo rapporto peso potenza"* au devenit un vertical auto de sine stătător, generând trafic organic masiv pentru portaluri dedicate (alVolante, Quattroruote, AutoScout24 filter, Il Portale dell'Automobilista).
- **Situația din România (decembrie 2026):** În acest moment există doar articole de știri și 2–3 calculatoare simple kW/kg pe bloguri. **Nu există încă un catalog structurat pe toate motorizările** cu filtre multicriteriale reale, scoruri vizuale comparative, costuri totale de deținere (Impozit 2026/2027 + RCA B0) și pagini SEO dedicate pe marcă/model/caroserie.
- **Fereastra de oportunitate SEO (2027 → 2028):** Deși sancțiunile lovesc generația de permise de după 1 ianuarie 2028, părinții, elevii școlilor de șoferi și cumpărătorii de primă mașină caută **deja** din 2026–2027. Cine construiește autoritatea de domeniu în 2027 va domina rezultatele Google în vârful de trafic din 2028–2030.

### Feature-uri integrate deja în Versiunea 1 (v1)
1. **Catalog complet 36 modele / 160+ motorizări** cu clasificare automată în 3 zone legale (`Legal ≤ 0,075`, `Zonă amendă 0,0751–0,0820`, `Suspendare 90 zile > 0,0820`).
2. **Grafic Radial (Spider SVG) pe 5 axe** la fiecare model și motorizare: *Popularitate, Fiabilitate, Economie Consum, Accesibilitate Preț, Scor Recomandat* — interactiv cu tooltip-uri și suprapunere în comparator.
3. **Ordonare (Sortare) atât la nivel de Modele cât și la nivel de Motorizări** (Populare, Fiabile, Consum, Preț mediu, Recomandate, Raport kW/kg).
4. **Filtrare completă multicriterială (14 dimensiuni)**: Status legal, Preț €, Cilindree cm³ (cu praguri rapide de impozit), Combustibil, Tip caroserie, Dimensiuni (Lungime/Lățime/Înălțime mm — esențial pentru parcare urbană!), Greutate (kg), Putere (kW/CP), Raport putere/greutate (kW/kg), Mărci (multi-select), Țara mărcii, Transmisie, Normă Euro + **6 Preseturi rapide**.
5. **Calculator Oficial de Talon / CIV** cu scală calibrată (0,075 și 0,082 marcate), convertor orientativ CP→kW cu avertisment legal, calcul rezervă rămasă în kW/CP și sugestii instant de mașini similare legale.
6. **Comparator Side-by-Side (până la 3 motorizări)** cu grafic radial suprapus și evidențierea automată a câștigătorului pe fiecare criteriu.
7. **Estimator Costuri Anuale Începător (TCO România 2026/2027)**: Impozit auto calculat exact după grila art. 470 alin. (2) Cod Fiscal 2026/2027 (pe cmc + normă Euro + cotă locală primărie 0–50%), estimare RCA B0 sub 30 ani și cost anual combustibil ajustabil pe km/an.
8. **Ghid complet al Legii nr. 241/2026 + Checklist interactiv de cumpărare a primei mașini**.
9. **SEO tehnic nativ (SSR)**: HTML complet randat pe server pe toate rutele (`/`, `/masini`, `/masina/:slug`, `/marca/:slug`, `/caroserie/:slug`, `/combustibil/:slug`, `/calculator`, `/comparatie`, `/lege`), meta-uri dinamice, canonical, OpenGraph, JSON-LD (`WebSite`, `ItemList`, `Product/Car`, `FAQPage`, `BreadcrumbList`), `/sitemap.xml` și `/robots.txt`.
10. **Fundație scalabilă pentru parteneriate viitoare**: `CatalogRepository` decuplat de storage + `partnerRegistry.js` cu feature flag `ENABLE_PARTNER_LISTINGS=false` (invizibil în v1, gata pentru integrări în v2).

---

## Partea III — Planul de Continuare a Aplicației (Roadmap v2 → v4)

### Faza 2 (Luni 1–3) — Creștere Catalog, SEO Programatic & Date Verificate
- **Extinderea bazei de date** la **250+ modele / 1.500+ motorizări** (inclusiv generații populare SH 2005–2015: Golf 5/6, Audi A4 B7/B8, BMW E87/E90, Skoda Octavia 2, Logan 1/2, Opel Astra H/J, Ford Focus 2/3, Toyota Auris, Suzuki SX4) prin import structurat dintr-o bază de date relațională (PostgreSQL / Supabase sau Cloud SQL) în spatele `CatalogRepository`.
- **Verificare după serie șasiu (VIN) sau talon crowdsourced:** formular moderat unde șoferii pot introduce valorile reale din CIV (`P.2`, `G`, cod motor, an, echipare) pentru a construi **cel mai precis registru din România de mase proprii reale** pe echipări.
- **Programmatic SEO masiv (500+ pagini indexabile cu intenție comercială):**
  - Pagini pe buget: `/masini-incepatori-sub-5000-euro`, `/masini-incepatori-sub-10000-euro`, `/masini-noi-incepatori`
  - Pagini de comparație directă: `/compara/dacia-sandero-vs-renault-clio`, `/compara/vw-golf-7-vs-skoda-octavia-3`
  - Pagini pe profil: `/masini-automate-incepatori`, `/masini-gpl-incepatori`, `/masini-consum-mic-incepatori`
  - Ghiduri editoriale: actualizare imediată când Guvernul publică **HG de modificare a Regulamentului 1391/2006** (vara 2027).

### Faza 3 (Luni 3–6) — Monetizare & Parteneriate (Activare `partnerRegistry`)
Odată activat feature flag-ul `ENABLE_PARTNER_LISTINGS=true`, platforma poate monetiza natural fără să strice UX-ul:
1. **Agregare anunțuri pre-filtrate legal (`ListingProviderAdapter`):** link-uri deep-linked și feed-uri partenere către Autovit.ro, OLX Auto, Mobile.de, AutoScout24 și dealeri de mașini rulate verificate (Țiriac Auto Rulate, Das WeltAuto, Spotawheel, Bravoauto) — filtrând automat doar motorizările `≤ 0,075 kW/kg` (model CPC / CPL).
2. **Afiliere Verificare Istoric Auto:** integrare contextuală pe pagina fiecărui model SH și în checklist cu **carVertical** / **AutoDNA** + link oficial gratuit **RAR Auto-Pass** (comision CPA per raport).
3. **Comparator & Lead-gen RCA pentru Începători:** RCA-ul este cel mai dureros cost recurent pentru șoferii sub 30 ani cu B0; un parteneriat API cu un broker RCA românesc (ex. Pint, Otto Broker, eMAG/RCA-Ieftin) direct din widget-ul TCO are rată mare de conversie.
4. **Parteneriate cu Școli de Șoferi & Finanțare Auto:** widget embeddable gratuit „Calculator Prag 0,075 kW/kg” pe site-urile școlilor de șoferi (backlink-uri SEO masive + trafic calificat exact în momentul obținerii permisului!).

### Faza 4 (Luni 6–12) — Produs Comunitar & Diferențiere Defensibilă
- **Cont utilizator opțional (Google Sign-In / Firebase Auth):** salvare mașini favorite, alerte de preț și alerte când apar anunțuri verificate sub buget + `≤ 0,075 kW/kg`.
- **Recenzii verificate ale șoferilor începători:** scoruri reale pentru *vizibilitate în oglinzi*, *ușurință la parcare*, *cost real revizie anuală*, *cost piese caroserie* (critice la prima mașină!).
- **Verificator automat de anunț (Browser Extension / Paste URL):** utilizatorul lipește link-ul unui anunț auto din România, iar Prag75 identifică motorizarea, estimează dacă intră sub `0,075 kW/kg`, semnalează dacă e în zona sensibilă `0,072–0,078` și arată costul anual estimat.
- **Expansiune regională (arhitectură multi-țară):** același motor de date și UI poate fi clonat rapid pentru Italia (`neopatentati`, 75 kW/t + 105 kW) și Franța dacă legea franceză trece în 2027.
