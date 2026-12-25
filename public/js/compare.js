/**
 * Prag75 v2 — Side-by-Side Car Comparator (/comparatie)
 * Supports up to 3 trims with real car photos, overlaid 3-color 5-axis SVG Radial Chart,
 * winner highlights, remote-backed searchable trim picker across all models, and URL/localStorage sync.
 */

import { renderRadialChart } from './radialChart.js';
import {
  escapeHtml,
  fmtNum,
  fmtPrice,
  fmtLei,
  statusBadgeHtml,
  getCompareItems,
  saveCompareItems,
  getContinuousP2Info,
  renderPowerCellHtml,
} from './app.js';

const SERIES_COLORS = ['#1D4ED8', '#059669', '#EA580C'];

function normalizeSearch(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getInlineData() {
  const el = document.getElementById('prag75-page-data');
  if (!el) return {};
  try {
    return JSON.parse(el.textContent || '{}');
  } catch {
    return {};
  }
}

function renderSlotPhoto(trim) {
  if (trim.imageUrl) {
    return `<img src="${escapeHtml(trim.imageUrl)}" alt="${escapeHtml(trim.fullName)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="compare-slot-photo">`;
  }
  return `<div class="car-photo-fallback" aria-hidden="true"><span>${escapeHtml(trim.brand || '')}</span><strong>${escapeHtml(trim.modelName || trim.fullName || '')}</strong></div>`;
}

async function initComparator() {
  const appRoot = document.getElementById('compare-app');
  if (!appRoot) return;

  const slotsEl = document.getElementById('compare-slots');
  const radarEl = document.getElementById('compare-radar');
  const legendEl = document.getElementById('compare-radar-legend');
  const highlightsEl = document.getElementById('compare-highlights');
  const tableEl = document.getElementById('compare-table');

  const inlineData = getInlineData();
  const urlParams = new URLSearchParams(window.location.search);
  const urlIds = (urlParams.get('ids') || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);

  const storedIds = getCompareItems().map((i) => i.id);

  let selectedIds =
    urlIds.length > 0
      ? urlIds
      : storedIds.length > 0
        ? storedIds
        : (inlineData.initialIds || []).slice(0, 3);

  let cachedTrims = [];

  const loadInitialTrims = async () => {
    try {
      const resp = await fetch('/api/trims?limit=250');
      if (!resp.ok) return;
      const data = await resp.json();
      cachedTrims = data.trims || [];
    } catch (err) {
      console.warn('Prag75 comparator initial trims fetch failed:', err);
    }
  };

  const searchRemoteTrims = async (query) => {
    try {
      const resp = await fetch(`/api/trims?q=${encodeURIComponent(query)}&limit=25`);
      if (!resp.ok) return null;
      const data = await resp.json();
      return data.trims || [];
    } catch {
      return null;
    }
  };

  const winnerBadge = (isWin, label = 'Best') =>
    isWin ? `<span class="winner-tag">${escapeHtml(label)}</span>` : '';

  const renderSlots = (items) => {
    if (!slotsEl) return;
    slotsEl.innerHTML = [0, 1, 2]
      .map((idx) => {
        const item = items[idx];
        const color = SERIES_COLORS[idx];
        return `<div class="compare-slot-card" data-series="${idx}">
          <div class="compare-slot-top">
            <span class="compare-slot-tag" style="color:${color};">Mașina ${idx + 1}</span>
            <div class="compare-slot-top-right">
              ${item ? statusBadgeHtml(item.trim.legalStatus, true) : '<span class="badge badge-neutral">Gol</span>'}
              ${
                item && items.length > 1
                  ? `<button type="button" class="btn btn-ghost btn-sm compare-slot-remove" data-slot-remove="${idx}" aria-label="Elimină mașina ${idx + 1}">&times;</button>`
                  : ''
              }
            </div>
          </div>
          ${
            item
              ? `<div class="compare-slot-media">
                  <a href="/masina/${escapeHtml(item.trim.modelSlug)}">${renderSlotPhoto(item.trim)}</a>
                </div>
                <div class="compare-slot-info">
                  <strong><a href="/masina/${escapeHtml(item.trim.modelSlug)}">${escapeHtml(item.trim.fullName)}</a></strong>
                  <span>${escapeHtml(item.trim.name)} · ${fmtPrice(item.trim.avgPriceEur)}</span>
                </div>`
              : `<div class="compare-slot-empty-media">Adaugă a ${idx + 1}-a mașină</div>
                <div class="compare-slot-info"><span class="muted-text">Caută mai jos un model sau motor</span></div>`
          }
          <div class="compare-picker-wrap">
            <input type="search" class="input compare-slot-search" data-slot="${idx}" placeholder="${item ? 'Schimbă mașina (ex: Golf, Yaris)...' : 'Caută model sau motor...'}" autocomplete="off">
            <div class="compare-dropdown" data-slot-dropdown="${idx}" hidden></div>
          </div>
        </div>`;
      })
      .join('');

    slotsEl.querySelectorAll('[data-slot-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slotRemove);
        selectedIds.splice(idx, 1);
        refreshComparison(true);
      });
    });

    slotsEl.querySelectorAll('.compare-slot-search').forEach((input) => {
      const slotIdx = Number(input.dataset.slot);
      const dropdown = slotsEl.querySelector(`[data-slot-dropdown="${slotIdx}"]`);
      if (!dropdown) return;

      let searchTimer = null;

      const paintList = (matches) => {
        if (!matches || matches.length === 0) {
          dropdown.innerHTML = `<div class="compare-dropdown-empty">Nicio motorizare găsită.</div>`;
        } else {
          dropdown.innerHTML = matches
            .slice(0, 14)
            .map((t) => {
              const p2 = getContinuousP2Info(t);
              const powerMeta = p2.isContinuous
                ? `P.2 ${p2.powerKw} kW (${p2.talonHp} CP cont. · vârf ${p2.peakHp} CP)`
                : `${p2.peakHp} CP (${p2.powerKw} kW)`;
              return `<button type="button" class="compare-dropdown-item" data-pick-id="${escapeHtml(t.id)}">
                <span>
                  <strong>${escapeHtml(t.fullName)}</strong> ${escapeHtml(t.name)}
                  <span class="compare-dropdown-meta">${escapeHtml(t.fuelLabel)} · ${powerMeta} · ${fmtPrice(t.avgPriceEur)}</span>
                </span>
                ${statusBadgeHtml(t.legalStatus, true)}
              </button>`;
            })
            .join('');

          dropdown.querySelectorAll('[data-pick-id]').forEach((pickBtn) => {
            pickBtn.addEventListener('mousedown', (e) => e.preventDefault());
            pickBtn.addEventListener('click', () => {
              const chosenId = pickBtn.dataset.pickId;
              const existingIdx = selectedIds.indexOf(chosenId);
              if (existingIdx >= 0 && existingIdx !== slotIdx) {
                selectedIds.splice(existingIdx, 1);
              }
              selectedIds[slotIdx] = chosenId;
              selectedIds = selectedIds.filter(Boolean).slice(0, 3);
              dropdown.hidden = true;
              refreshComparison(true);
            });
          });
        }
        dropdown.hidden = false;
      };

      const runSearch = (query) => {
        const needle = normalizeSearch(query);
        const localMatches = cachedTrims.filter((t) => {
          if (!needle) return true;
          const hay = normalizeSearch(`${t.brand} ${t.fullName} ${t.name} ${t.fuelLabel} ${t.bodyLabel}`);
          return hay.includes(needle);
        });

        paintList(localMatches);

        if (needle.length >= 2) {
          clearTimeout(searchTimer);
          searchTimer = setTimeout(async () => {
            const remote = await searchRemoteTrims(query.trim());
            if (remote && document.activeElement === input) {
              paintList(remote);
            }
          }, 180);
        }
      };

      input.addEventListener('focus', () => runSearch(input.value));
      input.addEventListener('input', () => runSearch(input.value));
      input.addEventListener('blur', () => {
        setTimeout(() => {
          dropdown.hidden = true;
        }, 160);
      });
    });
  };

  const renderVisualsAndMatrix = (payload) => {
    const items = payload.items || [];
    const winners = payload.winners || {};

    if (radarEl && items.length > 0) {
      const series = items.map((it, idx) => ({
        label: `${it.trim.fullName} ${it.trim.name}`,
        scores: it.trim.scores,
        meta: {
          consumption: it.trim.consumption,
          unit: it.trim.consumptionUnit,
          price: it.trim.avgPriceEur,
          ratio: it.trim.powerToWeight,
        },
        stroke: SERIES_COLORS[idx],
      }));
      renderRadialChart(radarEl, series, { size: 'large', showScores: false });
    }

    if (legendEl) {
      legendEl.innerHTML = items
        .map(
          (it, idx) =>
            `<span class="radar-legend-item"><span class="radar-legend-swatch" style="background:${SERIES_COLORS[idx]};"></span>${escapeHtml(it.trim.fullName)} (${escapeHtml(it.trim.name)})</span>`
        )
        .join('');
    }

    if (highlightsEl) {
      const winListFor = (id) => {
        const tags = [];
        if (items.length > 1) {
          if (winners.highestRecommendedId === id) tags.push('Top Recomandată');
          if (winners.lowestPriceId === id) tags.push('Cel mai bun preț');
          if (winners.lowestConsumptionId === id) tags.push('Consum minim');
          if (winners.highestReliabilityId === id) tags.push('Cea mai fiabilă');
          if (winners.safestRatioId === id) tags.push('Cea mai sigură legal');
          if (winners.lowestTcoId === id) tags.push('Cel mai mic cost/an');
        }
        return tags;
      };

      highlightsEl.innerHTML = `
        <h2>Rezumat rapid</h2>
        <div class="compare-highlights-grid">
          ${items
            .map((it, idx) => {
              const tags = winListFor(it.trim.id);
              return `<div class="compare-highlight-card" style="border-left-color:${SERIES_COLORS[idx]};">
                <div class="compare-highlight-title">${escapeHtml(it.trim.fullName)}</div>
                <div class="compare-highlight-sub">${escapeHtml(it.trim.name)}</div>
                <div class="compare-highlight-stats">
                  <div>Preț mediu: <strong>${fmtPrice(it.trim.avgPriceEur)}</strong></div>
                  <div>Cost/an: <strong>${fmtLei(it.tco.totalMidLei)}</strong></div>
                  <div>Scor general: <strong>${it.trim.scores?.recommended ?? 0}/100</strong></div>
                </div>
                ${
                  tags.length > 0
                    ? `<div class="compare-winner-tags">${tags.map((t) => `<span class="winner-tag">${escapeHtml(t)}</span>`).join('')}</div>`
                    : ''
                }
              </div>`;
            })
            .join('')}
        </div>
      `;
    }

    if (tableEl) {
      const multi = items.length > 1;
      const cell = (val, isWin, badgeLabel = 'Top') =>
        `<td class="num-cell${multi && isWin ? ' is-winner' : ''}">${val}${multi && isWin ? winnerBadge(true, badgeLabel) : ''}</td>`;

      tableEl.innerHTML = `
        <div class="table-scroll">
          <table class="spec-table compare-matrix">
            <thead>
              <tr>
                <th>Criteriu</th>
                ${items
                  .map(
                    (it, idx) =>
                      `<th style="border-top:3px solid ${SERIES_COLORS[idx]};"><a href="/masina/${escapeHtml(it.trim.modelSlug)}">${escapeHtml(it.trim.fullName)}</a><br><span class="th-sub">${escapeHtml(it.trim.name)}</span></th>`
                  )
                  .join('')}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Status legal începători</strong></td>
                ${items.map((it) => `<td>${statusBadgeHtml(it.trim.legalStatus, false)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Raport putere / greutate</strong></td>
                ${items
                  .map((it) =>
                    cell(
                      `<strong>${fmtNum(it.trim.powerToWeight, 4)} kW/kg</strong>`,
                      winners.safestRatioId === it.trim.id,
                      'Cel mai sigur'
                    )
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Putere motor (P.2)</strong></td>
                ${items.map((it) => `<td class="num-cell">${renderPowerCellHtml(it.trim)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Greutate proprie (CIV)</strong></td>
                ${items.map((it) => `<td class="num-cell">${fmtNum(it.trim.weightKg, 0)} kg</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Combustibil &amp; Cilindree</strong></td>
                ${items
                  .map(
                    (it) =>
                      `<td>${escapeHtml(it.trim.fuelLabel)} · ${it.trim.displacementCc > 0 ? `${fmtNum(it.trim.displacementCc, 0)} cm³` : 'Electric'}</td>`
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Cutie &amp; Normă Euro</strong></td>
                ${items.map((it) => `<td>${escapeHtml(it.trim.transmission)} · ${escapeHtml(it.trim.euroNorm)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Consum mixt real</strong></td>
                ${items
                  .map((it) =>
                    cell(
                      `${fmtNum(it.trim.consumption, 1)} ${escapeHtml(it.trim.consumptionUnit)}`,
                      winners.lowestConsumptionId === it.trim.id,
                      'Economică'
                    )
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Preț mediu în România</strong></td>
                ${items
                  .map((it) =>
                    cell(fmtPrice(it.trim.avgPriceEur), winners.lowestPriceId === it.trim.id, 'Accesibilă')
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Impozit anual 2026</strong></td>
                ${items.map((it) => `<td class="num-cell">${fmtLei(it.tco.impozitLei)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>RCA orientativ B0 (&lt;30 ani)</strong></td>
                ${items
                  .map((it) => `<td class="num-cell">${fmtLei(it.tco.rcaMinLei)} – ${fmtLei(it.tco.rcaMaxLei)}</td>`)
                  .join('')}
              </tr>
              <tr>
                <td><strong>Total anual estimat (10.000 km)</strong></td>
                ${items
                  .map((it) =>
                    cell(
                      `<strong>${fmtLei(it.tco.totalMidLei)}</strong><br><span class="trim-name-sub">~${fmtLei(it.tco.monthlyMidLei)}/lună</span>`,
                      winners.lowestTcoId === it.trim.id,
                      'Cost minim'
                    )
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Dimensiuni (L × l × h)</strong></td>
                ${items
                  .map(
                    (it) =>
                      `<td class="num-cell">${fmtNum(it.trim.dimensions?.lengthMm, 0)} × ${fmtNum(it.trim.dimensions?.widthMm, 0)} × ${fmtNum(it.trim.dimensions?.heightMm, 0)} mm</td>`
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Scor Fiabilitate</strong></td>
                ${items
                  .map((it) =>
                    cell(
                      `${it.trim.scores?.reliability ?? 0}/100`,
                      winners.highestReliabilityId === it.trim.id,
                      'Fiabilă'
                    )
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Scor Recomandat Începători</strong></td>
                ${items
                  .map((it) =>
                    cell(
                      `<strong>${it.trim.scores?.recommended ?? 0}/100</strong>`,
                      winners.highestRecommendedId === it.trim.id,
                      'Recomandată'
                    )
                  )
                  .join('')}
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }
  };

  const refreshComparison = async (syncStorage = false) => {
    const qs = selectedIds.length > 0 ? `?ids=${encodeURIComponent(selectedIds.join(','))}` : '';
    const targetUrl =
      selectedIds.length > 0 ? `/comparatie?ids=${encodeURIComponent(selectedIds.join(','))}` : '/comparatie';

    try {
      const resp = await fetch(`/api/compare${qs}`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const payload = await resp.json();
      const items = payload.items || [];
      selectedIds = items.map((i) => i.trim.id);

      const newUrl =
        selectedIds.length > 0 ? `/comparatie?ids=${encodeURIComponent(selectedIds.join(','))}` : '/comparatie';
      try {
        window.history.replaceState(null, '', newUrl);
      } catch {
        // ignore
      }

      if (syncStorage) {
        saveCompareItems(
          items.map((i) => ({
            id: i.trim.id,
            label: `${i.trim.fullName} ${i.trim.name}`,
          }))
        );
      }

      renderSlots(items);
      renderVisualsAndMatrix(payload);
    } catch (err) {
      console.warn('Prag75 comparator refresh failed:', err);
      if (syncStorage) {
        window.location.href = targetUrl;
      }
    }
  };

  await loadInitialTrims();
  await refreshComparison(false);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initComparator);
} else {
  initComparator();
}
