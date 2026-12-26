/**
 * Prag75 — Interactive 6-Question Car Matcher Quiz (/quiz)
 */

import { escapeHtml, fmtNum, fmtPrice, syncCompareButtons } from './app.js';

const QUESTIONS = [
  {
    key: 'budget',
    title: 'Care este bugetul tău?',
    options: [
      { value: 'under_4k', label: 'Sub 4.000 €', hint: 'Prima mașină de buget, fără stres la zgârieturi' },
      { value: '4k_7500', label: '4.000 – 7.500 €', hint: 'Cel mai popular segment din România' },
      { value: '7500_12k', label: '7.500 – 12.000 €', hint: 'Mai nouă, mai sigură și dotări bune' },
      { value: '12k_20k', label: '12.000 – 20.000 €', hint: 'Modele recente, hibride sau aproape noi' },
      { value: 'over_20k', label: 'Peste 20.000 €', hint: 'Mașină nouă sau aproape nouă' },
    ],
  },
  {
    key: 'usage',
    title: 'Unde o să conduci cel mai des?',
    options: [
      { value: 'city', label: 'Mai mult în oraș', hint: 'Facultate, job, cumpărături, parcări strâmte' },
      { value: 'mixed', label: 'Mixt — oraș și drumuri lungi', hint: 'Puțin din toate, inclusiv weekenduri' },
      { value: 'highway', label: 'Mai mult în afara orașului', hint: 'Navetă, drum național sau autostradă' },
    ],
  },
  {
    key: 'transmission',
    title: 'Ce cutie de viteze preferi?',
    options: [
      { value: 'any', label: 'Nu contează', hint: 'Arată-mi cele mai bune variante, indiferent de cutie' },
      { value: 'manual', label: 'Manuală', hint: 'Mai ieftină la cumpărare și întreținere' },
      { value: 'auto', label: 'Automată', hint: 'Relaxare în trafic și la plecarea din rampă' },
    ],
  },
  {
    key: 'space',
    title: 'Cât spațiu ai nevoie?',
    options: [
      { value: 'compact', label: 'Compactă, ușor de parcat', hint: 'Ideală pentru oraș și manevre simple' },
      { value: 'medium', label: 'Medie (hatchback / sedan)', hint: 'Loc bun pentru 4–5 persoane și bagaje' },
      { value: 'suv', label: 'SUV / poziție înaltă', hint: 'Vizibilitate mai bună și borduri fără griji' },
      { value: 'family', label: 'Break / portbagaj mare', hint: 'Mult spațiu pentru drumuri și bagaje' },
    ],
  },
  {
    key: 'priority',
    title: 'Ce contează cel mai mult pentru tine?',
    options: [
      { value: 'reliable', label: 'Fiabilitate', hint: 'Să pornească mereu și să nu stea prin service' },
      { value: 'eco', label: 'Consum și costuri mici', hint: 'Cât mai puțini bani pe combustibil și taxe' },
      { value: 'dynamic', label: 'Cât mai dinamică (dar legală)', hint: 'Aproape de limita de 0,075 kW/kg' },
      { value: 'modern', label: 'Cât mai nouă', hint: 'An recent, siguranță și tehnologie modernă' },
    ],
  },
  {
    key: 'fuel',
    title: 'Ce combustibil preferi?',
    options: [
      { value: 'any', label: 'Nu contează', hint: 'Alege ce e mai potrivit pentru drumurile mele' },
      { value: 'petrol_gpl', label: 'Benzină / GPL', hint: 'Simplu de întreținut și prietenos cu orașul' },
      { value: 'hybrid_ev', label: 'Hibrid / Electric', hint: 'Consum mic în oraș și impozit redus' },
      { value: 'diesel', label: 'Diesel', hint: 'Autonomie mare și consum mic la drum lung' },
    ],
  },
];

function renderPhotoHtml(model) {
  if (model.imageUrl) {
    return `<img src="${escapeHtml(model.imageUrl)}" alt="${escapeHtml(model.fullName)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="car-photo">`;
  }
  return `<div class="car-photo-fallback" aria-hidden="true"><span>${escapeHtml(model.brand || '')}</span><strong>${escapeHtml(model.name || '')}</strong></div>`;
}

function initQuizPage() {
  const root = document.getElementById('quiz-app');
  if (!root) return;

  const stage = document.getElementById('quiz-stage');
  const resultsEl = document.getElementById('quiz-results');
  const stepPill = document.getElementById('quiz-step-pill');
  const progressFill = document.getElementById('quiz-progress-fill');
  const introSub = document.getElementById('quiz-intro-sub');
  const restartTopBtn = document.getElementById('quiz-restart-top');

  const answers = {};
  let currentStep = 0;
  let advanceTimer = null;

  const updateProgress = (done = false) => {
    if (done) {
      if (stepPill) stepPill.textContent = 'Rezultatele tale';
      if (progressFill) progressFill.style.width = '100%';
      if (restartTopBtn) restartTopBtn.hidden = false;
      if (introSub) introSub.hidden = true;
    } else {
      const pct = Math.round(((currentStep + 1) / QUESTIONS.length) * 100);
      if (stepPill) stepPill.textContent = `Întrebarea ${currentStep + 1} din ${QUESTIONS.length}`;
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (restartTopBtn) restartTopBtn.hidden = currentStep === 0 && Object.keys(answers).length === 0;
      if (introSub) introSub.hidden = false;
    }
  };

  const renderQuestion = () => {
    clearTimeout(advanceTimer);
    const q = QUESTIONS[currentStep];
    if (!q) return;

    stage.hidden = false;
    resultsEl.hidden = true;
    updateProgress(false);

    const selected = answers[q.key] || '';
    const isSingleCol = q.options.length <= 3;

    stage.innerHTML = `
      <div class="quiz-question-wrap">
        <h2 class="quiz-question-title">${escapeHtml(q.title)}</h2>
        <div class="quiz-options-grid${isSingleCol ? ' is-compact' : ''}" role="radiogroup" aria-label="${escapeHtml(q.title)}">
          ${q.options
            .map((opt) => {
              const isSelected = selected === opt.value;
              return `<button type="button" class="quiz-option-card${isSelected ? ' is-selected' : ''}" data-quiz-value="${escapeHtml(opt.value)}" role="radio" aria-checked="${isSelected ? 'true' : 'false'}">
                <span class="quiz-option-label">${escapeHtml(opt.label)}</span>
                <span class="quiz-option-hint">${escapeHtml(opt.hint)}</span>
              </button>`;
            })
            .join('')}
        </div>
        <div class="quiz-nav-row">
          ${
            currentStep > 0
              ? `<button type="button" class="btn btn-secondary btn-sm" id="quiz-prev-btn">← Înapoi</button>`
              : '<span></span>'
          }
          ${
            selected && currentStep < QUESTIONS.length - 1
              ? `<button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">Continuă →</button>`
              : selected && currentStep === QUESTIONS.length - 1
                ? `<button type="button" class="btn btn-primary btn-sm" id="quiz-finish-btn">Vezi recomandările →</button>`
                : ''
          }
        </div>
      </div>
    `;

    stage.querySelectorAll('.quiz-option-card[data-quiz-value]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.quizValue;
        answers[q.key] = val;

        stage.querySelectorAll('.quiz-option-card').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });

        clearTimeout(advanceTimer);
        advanceTimer = setTimeout(() => {
          if (currentStep < QUESTIONS.length - 1) {
            currentStep += 1;
            renderQuestion();
          } else {
            fetchAndRenderResults(true);
          }
        }, 140);
      });
    });

    const prevBtn = document.getElementById('quiz-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
          currentStep -= 1;
          renderQuestion();
        }
      });
    }

    const nextBtn = document.getElementById('quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentStep += 1;
        renderQuestion();
      });
    }

    const finishBtn = document.getElementById('quiz-finish-btn');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => fetchAndRenderResults(true));
    }
  };

  const renderResults = (data) => {
    stage.hidden = true;
    resultsEl.hidden = false;
    updateProgress(true);

    const chipsHtml = (data.profileSummary || [])
      .map(
        (item) =>
          `<button type="button" class="quiz-summary-chip" data-edit-key="${escapeHtml(item.key)}" title="Apasă pentru a schimba">${escapeHtml(item.label)} <span aria-hidden="true">✎</span></button>`
      )
      .join('');

    const cardsHtml = (data.results || [])
      .map((item) => {
        const m = item.model;
        const t = item.bestTrim;
        const unit = t.consumptionUnit === 'kWh/100km' ? 'kWh/100' : 'l/100';

        return `<article class="quiz-result-card">
          <div class="model-card-media">
            <a href="/masina/${escapeHtml(m.slug)}" class="car-photo-wrap">
              ${renderPhotoHtml(m)}
              <span class="photo-pill photo-pill-legal">Legală</span>
              <span class="quiz-match-pill">${item.matchPct}% potrivire</span>
            </a>
            <button type="button" class="card-compare-icon compare-toggle-btn" data-icon-only="true" data-trim-id="${escapeHtml(t.id)}" data-trim-label="${escapeHtml(`${m.fullName} ${t.name}`)}" aria-label="Adaugă ${escapeHtml(m.fullName)} la comparație" title="Adaugă la comparație">+</button>
          </div>

          <div class="quiz-result-body">
            <div class="model-card-meta">${escapeHtml(m.brand)} · ${escapeHtml(m.yearStart)}–${escapeHtml(m.yearEnd)}</div>
            <h3 class="model-card-title"><a href="/masina/${escapeHtml(m.slug)}">${escapeHtml(m.fullName)}</a></h3>
            <div class="quiz-trim-tag">${escapeHtml(t.name)} · ${escapeHtml(t.transmission)} · ${t.powerHp} CP</div>

            <div class="card-specs-strip">
              <div class="card-spec-item">
                <span>Preț mediu</span>
                <strong>${fmtPrice(t.avgPriceEur)}</strong>
              </div>
              <div class="card-spec-item">
                <span>Consum</span>
                <strong>${fmtNum(t.consumption, 1)} ${unit}</strong>
              </div>
              <div class="card-spec-item">
                <span>Raport</span>
                <strong>${fmtNum(t.powerToWeight, 4)}</strong>
              </div>
            </div>

            <ul class="quiz-reasons-list">
              ${(item.reasons || []).map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
            </ul>

            <div class="model-card-footer">
              <a href="/masina/${escapeHtml(m.slug)}" class="btn btn-primary btn-sm btn-block">Vezi modelul (${m.totalTrimsCount} motoare) →</a>
            </div>
          </div>
        </article>`;
      })
      .join('');

    resultsEl.innerHTML = `
      <div class="quiz-summary-bar card">
        <div class="quiz-summary-chips">${chipsHtml}</div>
        <div class="quiz-summary-actions">
          <a href="${escapeHtml(data.catalogUrl || '/masini')}" class="btn btn-secondary btn-sm">Vezi toate în catalog →</a>
          <button type="button" class="btn btn-ghost btn-sm" id="quiz-restart-inline">Reia</button>
        </div>
      </div>

      ${
        data.budgetStretched
          ? `<p class="quiz-stretch-note">Pentru combinația aleasă am inclus și opțiuni apropiate de buget ca să ai variante bune și legale.</p>`
          : ''
      }

      <div class="quiz-results-grid">
        ${cardsHtml}
      </div>

      <div class="quiz-bottom-cta">
        <a href="${escapeHtml(data.catalogUrl || '/masini')}" class="btn btn-primary">Explorează mai multe în catalog →</a>
        <a href="/harta" class="btn btn-secondary">Compară pe Hartă</a>
      </div>
    `;

    syncCompareButtons(resultsEl);

    resultsEl.querySelectorAll('.quiz-summary-chip[data-edit-key]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.editKey;
        const idx = QUESTIONS.findIndex((q) => q.key === key);
        if (idx >= 0) {
          currentStep = idx;
          renderQuestion();
        }
      });
    });

    const restartInline = document.getElementById('quiz-restart-inline');
    if (restartInline) restartInline.addEventListener('click', restartQuiz);
  };

  const fetchAndRenderResults = async (pushHistory = false) => {
    const params = new URLSearchParams();
    for (const q of QUESTIONS) {
      if (answers[q.key]) params.set(q.key, answers[q.key]);
    }

    if (pushHistory) {
      const targetUrl = `/quiz?${params.toString()}`;
      window.history.replaceState({}, '', targetUrl);
    }

    stage.hidden = true;
    resultsEl.hidden = false;
    resultsEl.innerHTML = `<div class="card card-pad quiz-loading">Căutăm cele mai potrivite mașini pentru tine...</div>`;
    updateProgress(true);

    try {
      const resp = await fetch(`/api/quiz?${params.toString()}`, {
        headers: { Accept: 'application/json' },
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      renderResults(data);
    } catch (err) {
      console.error('Quiz API error:', err);
      resultsEl.innerHTML = `<div class="empty-state">
        <h3>Nu am putut încărca rezultatele</h3>
        <p>Încearcă din nou sau folosește catalogul cu filtre.</p>
        <div class="empty-state-actions">
          <button type="button" class="btn btn-primary" id="quiz-retry-btn">Încearcă din nou</button>
          <a href="/masini" class="btn btn-secondary">Mergi la catalog</a>
        </div>
      </div>`;
      const retry = document.getElementById('quiz-retry-btn');
      if (retry) retry.addEventListener('click', () => fetchAndRenderResults(false));
    }
  };

  const restartQuiz = () => {
    clearTimeout(advanceTimer);
    for (const key of Object.keys(answers)) delete answers[key];
    currentStep = 0;
    window.history.replaceState({}, '', '/quiz');
    renderQuestion();
  };

  if (restartTopBtn) {
    restartTopBtn.addEventListener('click', restartQuiz);
  }

  // Restore directly into results if all 6 params exist in URL
  const urlParams = new URLSearchParams(window.location.search);
  let allPresent = true;
  for (const q of QUESTIONS) {
    const val = urlParams.get(q.key);
    if (val && q.options.some((o) => o.value === val)) {
      answers[q.key] = val;
    } else {
      allPresent = false;
    }
  }

  if (allPresent) {
    fetchAndRenderResults(false);
  } else {
    renderQuestion();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initQuizPage);
} else {
  initQuizPage();
}
