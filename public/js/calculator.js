/**
 * Prag75 v2 — Interactive Talon/CIV Calculator (P.2 kW / Greutate proprie kg)
 * Powers /calculator with live gauge needle, plain Romanian verdicts,
 * clickable weight reference rows, and photo-first similar legal car cards.
 */

import { escapeHtml, fmtNum, fmtPrice, statusBadgeHtml, syncCompareButtons } from './app.js';

const MAX_LEGAL_RATIO = 0.075;
const MAX_FINE_RATIO = 0.082;
const GAUGE_MAX = 0.12;
const KW_PER_HP = 0.735499;
const HP_PER_KW = 1.35962;

function classifyLocal(ratio) {
  if (ratio <= MAX_LEGAL_RATIO) {
    return {
      status: 'legal',
      verdictHeading: 'Ai voie să conduci această mașină',
    };
  }
  if (ratio <= MAX_FINE_RATIO) {
    return {
      status: 'fine_only',
      verdictHeading: 'E la limită — risc de amendă (fără suspendare)',
    };
  }
  return {
    status: 'suspended',
    verdictHeading: 'Peste limită — risc de suspendare a permisului (90 zile)',
  };
}

function renderSimilarPhoto(trim) {
  if (trim.imageUrl) {
    return `<img src="${escapeHtml(trim.imageUrl)}" alt="${escapeHtml(trim.fullName)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="car-photo">`;
  }
  return `<div class="car-photo-fallback" aria-hidden="true"><span>${escapeHtml(trim.brand || '')}</span><strong>${escapeHtml(trim.modelName || trim.fullName || '')}</strong></div>`;
}

function initTalonCalculator() {
  const root = document.getElementById('talon-calculator');
  if (!root) return;

  const kwInput = document.getElementById('calc-kw');
  const weightInput = document.getElementById('calc-weight');
  const hpInput = document.getElementById('calc-hp');
  const hpWarning = document.getElementById('calc-hp-warning');
  const needle = document.getElementById('calc-needle');
  const needleLabel = document.getElementById('calc-needle-label');
  const resultBox = document.getElementById('calc-result');
  const similarGrid = document.getElementById('calc-similar-cars');

  if (!kwInput || !weightInput || !resultBox) return;

  let fetchTimer = null;
  let abortCtrl = null;

  const renderResult = (kw, weight) => {
    if (!Number.isFinite(kw) || kw <= 0 || !Number.isFinite(weight) || weight < 300) {
      resultBox.className = 'calc-result-box';
      resultBox.innerHTML = `
        <div class="calc-result-details">
          <span>Introdu puterea motorului din rubrica <strong>P.2 (kW)</strong> și <strong>greutatea proprie (kg)</strong> din CIV pentru a calcula raportul.</span>
        </div>
      `;
      return null;
    }

    const ratio = +(kw / weight).toFixed(4);
    const hpPerTonne = +(ratio * HP_PER_KW * 1000).toFixed(1);
    const cls = classifyLocal(ratio);

    const exactMaxLegalKw = +(weight * MAX_LEGAL_RATIO).toFixed(1);
    const maxLegalKw = Math.floor(weight * MAX_LEGAL_RATIO);
    const maxLegalHp = Math.floor(weight * MAX_LEGAL_RATIO * HP_PER_KW);
    const marginKw = +(exactMaxLegalKw - kw).toFixed(1);
    const marginHp = Math.round(marginKw * HP_PER_KW);

    const pct = Math.max(0, Math.min(100, (ratio / GAUGE_MAX) * 100));
    if (needle) needle.style.left = `${pct.toFixed(2)}%`;
    if (needleLabel) needleLabel.textContent = fmtNum(ratio, 4);

    let verdictSentence = '';
    if (cls.status === 'legal') {
      verdictSentence = `Mai ai o marjă de siguranță de <strong>+${fmtNum(Math.max(0, marginKw), 1)} kW (+${Math.max(0, marginHp)} CP)</strong> sub limită. O poți conduce fără restricții suplimentare de putere.`;
    } else if (cls.status === 'fine_only') {
      const excess = +(ratio - MAX_LEGAL_RATIO).toFixed(4);
      verdictSentence = `Depășește limita cu <strong>+${fmtNum(excess, 4)} kW/kg</strong> — se încadrează în zona de amendă (<strong>1.946 – 4.325 lei</strong>), <strong>fără suspendarea permisului</strong>. Permis doar cu însoțitor (permis ≥ 10 ani) sau la muncă.`;
    } else {
      const excess = +(ratio - MAX_LEGAL_RATIO).toFixed(4);
      verdictSentence = `Depășește pragul de 0,0820 kW/kg (cu <strong>+${fmtNum(excess, 4)} kW/kg</strong> peste limită) — amendă <strong>1.946 – 4.325 lei + suspendarea permisului 90 de zile</strong>.`;
    }

    resultBox.className = `calc-result-box status-${cls.status}`;
    resultBox.innerHTML = `
      <div class="calc-result-top">
        <div>
          <div class="calc-verdict-title">${escapeHtml(cls.verdictHeading)}</div>
          <span class="calc-ratio-big">${fmtNum(ratio, 4)} kW/kg</span>
        </div>
        ${statusBadgeHtml(cls.status, false)}
      </div>
      <div class="calc-result-details">
        <span>Asta înseamnă <strong>${fmtNum(hpPerTonne, 1)} CP/tonă</strong> · La ${fmtNum(weight, 0)} kg, puterea maximă legală este <strong>${maxLegalKw} kW (~${maxLegalHp} CP)</strong>.</span>
        <span>${verdictSentence}</span>
      </div>
    `;

    return { kw, weight, ratio };
  };

  const fetchSimilarCars = async (kw, weight) => {
    if (!similarGrid) return;
    if (abortCtrl) abortCtrl.abort();
    abortCtrl = new AbortController();

    try {
      const resp = await fetch(
        `/api/calculate?kw=${encodeURIComponent(kw)}&weight=${encodeURIComponent(weight)}`,
        { signal: abortCtrl.signal }
      );
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const trims = data.similarTrims || [];
      if (trims.length === 0) return;

      similarGrid.innerHTML = trims
        .map(
          (t) => `<article class="card similar-trim-card">
            <a href="/masina/${escapeHtml(t.modelSlug)}" class="car-photo-wrap car-photo-wrap-sm">
              ${renderSimilarPhoto(t)}
              <span class="photo-pill photo-pill-legal">Legală</span>
            </a>
            <div class="similar-trim-body">
              <div class="model-card-meta">${escapeHtml(t.brand)} · ${escapeHtml(t.bodyLabel)}</div>
              <h3 class="model-card-title"><a href="/masina/${escapeHtml(t.modelSlug)}">${escapeHtml(t.fullName)}</a></h3>
              <div class="similar-trim-engine">${escapeHtml(t.name)}</div>
              <div class="similar-trim-specs">
                <div><span>Putere</span><strong>${t.powerHp} CP (${t.powerKw} kW)</strong></div>
                <div><span>Raport</span><strong>${fmtNum(t.powerToWeight, 4)}</strong></div>
                <div><span>Preț</span><strong>${fmtPrice(t.avgPriceEur)}</strong></div>
              </div>
              <div class="similar-trim-actions">
                <a href="/masina/${escapeHtml(t.modelSlug)}" class="btn btn-secondary btn-sm">Detalii</a>
                <button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(t.id)}" data-trim-label="${escapeHtml(`${t.fullName} ${t.name}`)}">+ Compară</button>
              </div>
            </div>
          </article>`
        )
        .join('');

      syncCompareButtons(similarGrid);
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.warn('Prag75 calculator fetch failed (keeping current SSR list):', err);
      }
    }
  };

  const scheduleSync = (kw, weight) => {
    if (!similarGrid) return;
    clearTimeout(fetchTimer);
    fetchTimer = setTimeout(() => {
      if (window.location.pathname === '/calculator') {
        try {
          window.history.replaceState(null, '', `/calculator?kw=${kw}&weight=${weight}`);
        } catch {
          // ignore
        }
      }
      fetchSimilarCars(kw, weight);
    }, 240);
  };

  const handlePrimaryInput = () => {
    const kw = Number(String(kwInput.value).replace(',', '.'));
    const weight = Number(String(weightInput.value).replace(',', '.'));
    if (hpWarning) hpWarning.hidden = true;
    const computed = renderResult(kw, weight);
    if (computed) scheduleSync(computed.kw, computed.weight);
  };

  kwInput.addEventListener('input', () => {
    if (hpInput) hpInput.value = '';
    handlePrimaryInput();
  });

  weightInput.addEventListener('input', handlePrimaryInput);

  if (hpInput) {
    hpInput.addEventListener('input', () => {
      const hp = Number(String(hpInput.value).replace(',', '.'));
      if (Number.isFinite(hp) && hp > 0) {
        const kwConv = Math.round(hp * KW_PER_HP * 10) / 10;
        kwInput.value = String(kwConv);
        if (hpWarning) hpWarning.hidden = false;
        const weight = Number(String(weightInput.value).replace(',', '.'));
        const computed = renderResult(kwConv, weight);
        if (computed) scheduleSync(computed.kw, computed.weight);
      } else {
        if (hpWarning) hpWarning.hidden = true;
      }
    });
  }

  // Clickable weight reference rows on /calculator for instant testing
  if (root.dataset.mode === 'full') {
    document.querySelectorAll('.page-calculator .spec-table tbody tr').forEach((tr) => {
      tr.style.cursor = 'pointer';
      tr.title = 'Apasă pentru a testa această greutate în calculator';
      tr.addEventListener('click', () => {
        const firstCell = tr.querySelector('td')?.textContent || '';
        const digits = Number(firstCell.replace(/[^\d]/g, ''));
        if (digits >= 500 && digits <= 3500) {
          weightInput.value = String(digits);
          kwInput.value = String(Math.floor(digits * MAX_LEGAL_RATIO));
          if (hpInput) hpInput.value = '';
          if (hpWarning) hpWarning.hidden = true;
          handlePrimaryInput();
          root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTalonCalculator);
} else {
  initTalonCalculator();
}
