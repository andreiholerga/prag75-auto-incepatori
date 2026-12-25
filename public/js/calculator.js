/**
 * Prag75 — Interactive Talon/CIV Calculator (P.2 kW / Masa proprie kg)
 * Powers both compact widget on / and full calculator + similar cars on /calculator.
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
      label: 'Legal (≤ 0,075 kW/kg)',
      shortLabel: 'Legal',
    };
  }
  if (ratio <= MAX_FINE_RATIO) {
    return {
      status: 'fine_only',
      label: 'Amendă fără suspendare (0,0751–0,0820)',
      shortLabel: 'Amendă',
    };
  }
  return {
    status: 'suspended',
    label: 'Interzis · Suspendare 90 zile (> 0,082)',
    shortLabel: 'Interzis',
  };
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
          <span>Introdu puterea motorului din rubrica <strong>P.2 (kW)</strong> și <strong>masa proprie (kg)</strong> din CIV pentru a calcula raportul.</span>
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

    // Move calibrated needle along 0.000 -> 0.120 scale
    const pct = Math.max(0, Math.min(100, (ratio / GAUGE_MAX) * 100));
    if (needle) needle.style.left = `${pct.toFixed(2)}%`;
    if (needleLabel) needleLabel.textContent = fmtNum(ratio, 4);

    let verdictSentence = '';
    if (cls.status === 'legal') {
      verdictSentence = `Marjă disponibilă sub pragul legal: <strong class="mono">+${fmtNum(Math.max(0, marginKw), 1)} kW (+${Math.max(0, marginHp)} CP)</strong>. Poți conduce legal în primii 2 ani fără restricții suplimentare de putere.`;
    } else if (cls.status === 'fine_only') {
      const excess = +(ratio - MAX_LEGAL_RATIO).toFixed(4);
      verdictSentence = `Depășește pragul cu <strong class="mono">+${fmtNum(excess, 4)} kW/kg</strong> (zona de toleranță 0,0751–0,0820): amendă Clasa a IV-a (<strong>1.946,25 – 4.325 lei</strong>), <strong>fără suspendarea permisului</strong>. Permis doar cu însoțitor ≥ 10 ani vechime sau în scop exclusiv profesional.`;
    } else {
      const excess = +(ratio - MAX_LEGAL_RATIO).toFixed(4);
      verdictSentence = `Depășește pragul de suspendare (0,0820 kW/kg) cu <strong class="mono">+${fmtNum(excess, 4)} kW/kg</strong> față de limită: amendă <strong>1.946,25 – 4.325 lei + suspendare permis 90 zile</strong> (cu excepția cazurilor Art. 25 alin. 6).`;
    }

    resultBox.className = `calc-result-box status-${cls.status}`;
    resultBox.innerHTML = `
      <div class="calc-result-top">
        <span class="calc-ratio-big">${fmtNum(ratio, 4)} kW/kg</span>
        ${statusBadgeHtml(cls, false)}
      </div>
      <div class="calc-result-details">
        <span>Echivalent: <strong class="mono">${fmtNum(hpPerTonne, 1)} CP/tonă</strong> · Putere maximă legală la ${fmtNum(weight, 0)} kg: <strong class="mono">${maxLegalKw} kW (${maxLegalHp} CP)</strong></span>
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
      if (!resp.ok) return;
      const data = await resp.json();
      const trims = data.similarTrims || [];
      if (trims.length === 0) return;

      similarGrid.innerHTML = trims
        .map(
          (t) => `<article class="card card-pad" style="display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div>
                <div class="model-card-brand">${escapeHtml(t.brand)} · ${escapeHtml(t.bodyLabel)}</div>
                <h3 style="font-size:1rem; margin-top:2px;"><a href="/masina/${escapeHtml(t.modelSlug)}">${escapeHtml(t.fullName)}</a></h3>
                <div style="font-size:0.84rem; font-weight:600; color:var(--brand-primary);">${escapeHtml(t.name)}</div>
              </div>
              ${statusBadgeHtml(t.legalStatus, true)}
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; font-size:0.8rem; background:var(--bg-canvas); padding:9px; border-radius:var(--radius-sm);">
              <div><span class="dim-item-label">Raport</span><strong class="mono">${fmtNum(t.powerToWeight, 4)}</strong></div>
              <div><span class="dim-item-label">P.2 / Masă</span><strong class="mono">${t.powerKw} kW / ${t.weightKg} kg</strong></div>
              <div><span class="dim-item-label">Preț mediu</span><strong class="mono">${fmtPrice(t.avgPriceEur)}</strong></div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
              <a href="/masina/${escapeHtml(t.modelSlug)}" class="btn btn-secondary btn-sm">Detalii model</a>
              <button type="button" class="compare-toggle-btn" data-trim-id="${escapeHtml(t.id)}" data-trim-label="${escapeHtml(`${t.fullName} ${t.name}`)}">+ Compară</button>
            </div>
          </article>`
        )
        .join('');

      syncCompareButtons(similarGrid);
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.warn('Prag75 calculator fetch failed:', err);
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

  // Clickable weight reference table rows on /calculator for instant try-out
  if (root.dataset.mode === 'full') {
    document.querySelectorAll('.page-calculator .spec-table tbody tr').forEach((tr) => {
      tr.style.cursor = 'pointer';
      tr.title = 'Click pentru a testa această masă în calculator';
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
