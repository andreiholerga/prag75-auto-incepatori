/**
 * Prag75 — Side-by-Side Motorizations Comparator (/comparatie)
 * Supports up to 3 trims with overlaid 5-axis SVG Radial Chart, winner highlights,
 * searchable trim picker across all ~165 trims, and localStorage/URL sync.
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
} from './app.js';

const SERIES_COLORS = ['#153E4D', '#C25934', '#0D6B4B'];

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

  // Precedence: explicit ?ids= in URL -> user's localStorage tray -> server's 3 iconic defaults
  let selectedIds =
    urlIds.length > 0
      ? urlIds
      : storedIds.length > 0
        ? storedIds
        : (inlineData.initialIds || []).slice(0, 3);

  let allTrims = [];

  // Load full trims catalog for searchable slot pickers
  const loadTrimsList = async () => {
    try {
      const resp = await fetch('/api/trims?limit=250');
      if (!resp.ok) return;
      const data = await resp.json();
      allTrims = data.trims || [];
    } catch (err) {
      console.warn('Prag75 comparator trims fetch failed:', err);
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
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="mono" style="font-size:0.72rem; font-weight:700; color:${color};">MAȘINA ${idx + 1}</span>
            <div style="display:flex; align-items:center; gap:6px;">
              ${item ? statusBadgeHtml(item.trim.legalStatus, true) : '<span class="badge badge-neutral">Gol</span>'}
              ${
                item && items.length > 1
                  ? `<button type="button" class="btn btn-ghost btn-sm" data-slot-remove="${idx}" style="padding:2px 6px; font-size:0.9rem;" aria-label="Elimină slot ${idx + 1}">&times;</button>`
                  : ''
              }
            </div>
          </div>
          <div style="margin-top:6px; min-height:42px;">
            ${
              item
                ? `<strong style="display:block; font-size:0.96rem;"><a href="/masina/${escapeHtml(item.trim.modelSlug)}">${escapeHtml(item.trim.fullName)}</a></strong>
                   <span style="font-size:0.82rem; color:var(--ink-secondary);">${escapeHtml(item.trim.name)} · <span class="mono">${fmtNum(item.trim.powerToWeight, 4)} kW/kg</span></span>`
                : `<span style="color:var(--ink-muted); font-size:0.85rem;">Adaugă a ${idx + 1}-a motorizare pentru comparație</span>`
            }
          </div>
          <div class="compare-picker-wrap">
            <input type="search" class="input compare-slot-search" data-slot="${idx}" placeholder="${item ? 'Caută și înlocuiește...' : 'Caută model sau motor...'}" autocomplete="off">
            <div class="compare-dropdown" data-slot-dropdown="${idx}" hidden></div>
          </div>
        </div>`;
      })
      .join('');

    // Wire remove buttons
    slotsEl.querySelectorAll('[data-slot-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slotRemove);
        selectedIds.splice(idx, 1);
        refreshComparison(true);
      });
    });

    // Wire searchable dropdowns
    slotsEl.querySelectorAll('.compare-slot-search').forEach((input) => {
      const slotIdx = Number(input.dataset.slot);
      const dropdown = slotsEl.querySelector(`[data-slot-dropdown="${slotIdx}"]`);
      if (!dropdown) return;

      const renderOptions = (query) => {
        const needle = normalizeSearch(query);
        const matches = allTrims
          .filter((t) => {
            if (!needle) return true;
            const hay = normalizeSearch(`${t.brand} ${t.fullName} ${t.name} ${t.fuelLabel} ${t.bodyLabel}`);
            return hay.includes(needle);
          })
          .slice(0, 14);

        if (matches.length === 0) {
          dropdown.innerHTML = `<div style="padding:10px; font-size:0.8rem; color:var(--ink-muted);">Nicio motorizare găsită.</div>`;
        } else {
          dropdown.innerHTML = matches
            .map(
              (t) => `<button type="button" class="compare-dropdown-item" data-pick-id="${escapeHtml(t.id)}">
                <span>
                  <strong>${escapeHtml(t.fullName)}</strong> ${escapeHtml(t.name)}
                  <span style="display:block; font-size:0.72rem; color:var(--ink-muted);">${escapeHtml(t.fuelLabel)} · ${t.powerKw} kW / ${t.weightKg} kg · ${fmtPrice(t.avgPriceEur)}</span>
                </span>
                ${statusBadgeHtml(t.legalStatus, true)}
              </button>`
            )
            .join('');

          dropdown.querySelectorAll('[data-pick-id]').forEach((pickBtn) => {
            pickBtn.addEventListener('click', () => {
              const chosenId = pickBtn.dataset.pickId;
              // Prevent duplicate of same trim in two slots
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

      input.addEventListener('focus', () => renderOptions(input.value));
      input.addEventListener('input', () => renderOptions(input.value));
      input.addEventListener('blur', () => {
        setTimeout(() => {
          dropdown.hidden = true;
        }, 180);
      });
    });
  };

  const renderVisualsAndMatrix = (payload) => {
    const items = payload.items || [];
    const winners = payload.winners || {};

    // 1. Overlaid 5-axis Radial Chart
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

    // 2. Winner summary cards
    if (highlightsEl) {
      const winListFor = (id) => {
        const tags = [];
        if (items.length > 1) {
          if (winners.highestRecommendedId === id) tags.push('Top Recomandat');
          if (winners.lowestPriceId === id) tags.push('Cel mai accesibil');
          if (winners.lowestConsumptionId === id) tags.push('Consum minim');
          if (winners.highestReliabilityId === id) tags.push('Top Fiabilitate');
          if (winners.safestRatioId === id) tags.push('Marjă legală max.');
          if (winners.lowestTcoId === id) tags.push('Cost anual minim');
        }
        return tags;
      };

      highlightsEl.innerHTML = `
        <h2 style="font-size:1.15rem; margin-bottom:12px;">Rezumat câștigători pe criterii</h2>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:10px;">
          ${items
            .map((it, idx) => {
              const tags = winListFor(it.trim.id);
              return `<div style="padding:13px; border-radius:var(--radius-sm); background:var(--bg-canvas); border:1px solid var(--border-hairline); border-left:3px solid ${SERIES_COLORS[idx]};">
                <div style="font-weight:700; font-size:0.9rem;">${escapeHtml(it.trim.fullName)}</div>
                <div style="font-size:0.78rem; color:var(--ink-muted);">${escapeHtml(it.trim.name)}</div>
                <div class="mono" style="margin-top:8px; font-size:0.83rem; display:flex; flex-direction:column; gap:2px;">
                  <div>Raport: <strong>${fmtNum(it.trim.powerToWeight, 4)}</strong></div>
                  <div>Cost/an: <strong>${fmtLei(it.tco.totalMidLei)}</strong></div>
                  <div>Scor: <strong>${it.trim.scores?.recommended ?? 0}/100</strong></div>
                </div>
                ${
                  tags.length > 0
                    ? `<div style="margin-top:8px; display:flex; flex-wrap:wrap; gap:4px;">${tags.map((t) => `<span class="winner-tag" style="margin-left:0;">${escapeHtml(t)}</span>`).join('')}</div>`
                    : ''
                }
              </div>`;
            })
            .join('')}
        </div>
      `;
    }

    // 3. Full comparison matrix with winner highlights
    if (tableEl) {
      const multi = items.length > 1;
      const cell = (val, isWin, badgeLabel = 'Best') =>
        `<td class="mono${multi && isWin ? ' is-winner' : ''}">${val}${multi && isWin ? winnerBadge(true, badgeLabel) : ''}</td>`;

      tableEl.innerHTML = `
        <div class="table-scroll">
          <table class="spec-table compare-matrix">
            <thead>
              <tr>
                <th>Specificație</th>
                ${items
                  .map(
                    (it, idx) =>
                      `<th style="border-top:3px solid ${SERIES_COLORS[idx]};"><a href="/masina/${escapeHtml(it.trim.modelSlug)}">${escapeHtml(it.trim.fullName)}</a><br><span style="font-weight:500; text-transform:none;">${escapeHtml(it.trim.name)}</span></th>`
                  )
                  .join('')}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Verdict Legea 241/2026</strong></td>
                ${items.map((it) => `<td>${statusBadgeHtml(it.trim.legalStatus, false)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Raport putere / masă</strong></td>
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
                <td><strong>Putere P.2 (kW / CP)</strong></td>
                ${items.map((it) => `<td class="mono">${it.trim.powerKw} kW (${it.trim.powerHp} CP)</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Masă proprie (CIV)</strong></td>
                ${items.map((it) => `<td class="mono">${fmtNum(it.trim.weightKg, 0)} kg</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Combustibil &amp; Cilindree</strong></td>
                ${items
                  .map(
                    (it) =>
                      `<td>${escapeHtml(it.trim.fuelLabel)} · <span class="mono">${it.trim.displacementCc > 0 ? `${fmtNum(it.trim.displacementCc, 0)} cm³` : 'Electric'}</span></td>`
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Transmisie &amp; Normă Euro</strong></td>
                ${items.map((it) => `<td>${escapeHtml(it.trim.transmission)} · ${escapeHtml(it.trim.euroNorm)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Consum mixt real</strong></td>
                ${items
                  .map((it) =>
                    cell(
                      `${fmtNum(it.trim.consumption, 1)} ${escapeHtml(it.trim.consumptionUnit)}`,
                      winners.lowestConsumptionId === it.trim.id,
                      'Economic'
                    )
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Preț mediu piață RO</strong></td>
                ${items
                  .map((it) =>
                    cell(fmtPrice(it.trim.avgPriceEur), winners.lowestPriceId === it.trim.id, 'Accesibil')
                  )
                  .join('')}
              </tr>
              <tr>
                <td><strong>Impozit 2026/2027</strong></td>
                ${items.map((it) => `<td class="mono">${fmtLei(it.tco.impozitLei)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>RCA orientativ B0 (&lt;30 ani)</strong></td>
                ${items
                  .map((it) => `<td class="mono">${fmtLei(it.tco.rcaMinLei)} – ${fmtLei(it.tco.rcaMaxLei)}</td>`)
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
                      `<td class="mono">${fmtNum(it.trim.dimensions?.lengthMm, 0)} × ${fmtNum(it.trim.dimensions?.widthMm, 0)} × ${fmtNum(it.trim.dimensions?.heightMm, 0)} mm</td>`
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
                      'Fiabil'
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
                      'Recomandat'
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
    try {
      const resp = await fetch(`/api/compare${qs}`);
      if (!resp.ok) return;
      const payload = await resp.json();
      const items = payload.items || [];
      selectedIds = items.map((i) => i.trim.id);

      // Update shareable URL cleanly
      const newUrl = selectedIds.length > 0 ? `/comparatie?ids=${encodeURIComponent(selectedIds.join(','))}` : '/comparatie';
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
    }
  };

  await loadTrimsList();
  await refreshComparison(false);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initComparator);
} else {
  initComparator();
}
