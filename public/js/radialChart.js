/**
 * Prag75 v2 — 5-Axis SVG Radial Chart Engine
 * Clean, airy European automotive consumer visualization. Zero dependencies.
 */

export const RADIAL_AXES = [
  {
    key: 'popularity',
    label: 'Populară',
    shortLabel: 'Populară',
    explain: 'Cât de des e aleasă în România (piese & service ușor de găsit)',
  },
  {
    key: 'reliability',
    label: 'Fiabilă',
    shortLabel: 'Fiabilă',
    explain: 'Rezistență mecanică și costuri reduse cu reparațiile',
  },
  {
    key: 'economy',
    label: 'Economică',
    shortLabel: 'Economică',
    explain: 'Consum redus de combustibil / energie în utilizare zilnică',
  },
  {
    key: 'affordability',
    label: 'Accesibilă',
    shortLabel: 'Accesibilă',
    explain: 'Preț de achiziție prietenos pentru un prim buget',
  },
  {
    key: 'recommended',
    label: 'Recomandată',
    shortLabel: 'Recomandată',
    explain: 'Scor general pentru un șofer începător',
  },
];

export const SERIES_PALETTE = [
  {
    stroke: '#1D4ED8',
    fill: 'rgba(29, 78, 216, 0.14)',
    fillHover: 'rgba(29, 78, 216, 0.22)',
    dot: '#1D4ED8',
  },
  {
    stroke: '#059669',
    fill: 'rgba(5, 150, 105, 0.13)',
    fillHover: 'rgba(5, 150, 105, 0.22)',
    dot: '#059669',
  },
  {
    stroke: '#EA580C',
    fill: 'rgba(234, 88, 12, 0.13)',
    fillHover: 'rgba(234, 88, 12, 0.22)',
    dot: '#EA580C',
  },
];

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== null && v !== undefined) el.setAttribute(k, String(v));
  }
  if (text !== null) el.textContent = text;
  return el;
}

function clampScore(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function formatRoNum(val, decimals = 0) {
  const n = Number(val);
  if (!Number.isFinite(n)) return '';
  return n.toLocaleString('ro-RO', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatMetaForAxis(axisKey, meta) {
  if (!meta || typeof meta !== 'object') return '';
  if (axisKey === 'economy' && meta.consumption != null) {
    const unit = meta.unit || meta.consumptionUnit || 'l/100km';
    return `consum ~${formatRoNum(meta.consumption, 1)} ${unit}`;
  }
  if (axisKey === 'affordability') {
    if (meta.price != null) return `~${formatRoNum(meta.price, 0)} €`;
    if (meta.minPrice != null && meta.maxPrice != null && meta.minPrice !== meta.maxPrice) {
      return `${formatRoNum(meta.minPrice, 0)}–${formatRoNum(meta.maxPrice, 0)} €`;
    }
    if (meta.minPrice != null) return `de la ${formatRoNum(meta.minPrice, 0)} €`;
  }
  if (axisKey === 'recommended' && meta.ratio != null) {
    return `${formatRoNum(meta.ratio, 4)} kW/kg`;
  }
  if (axisKey === 'reliability' && meta.reliabilityNote) {
    return String(meta.reliabilityNote);
  }
  if (axisKey === 'popularity' && meta.popularityNote) {
    return String(meta.popularityNote);
  }
  return '';
}

function polarPoint(cx, cy, radius, axisIndex, totalAxes = 5) {
  const angle = -Math.PI / 2 + (axisIndex * 2 * Math.PI) / totalAxes;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
    angle,
  };
}

function normalizeSeries(seriesList) {
  if (!seriesList) return [];
  if (!Array.isArray(seriesList)) {
    if (seriesList.scores) return [seriesList];
    return [{ label: 'Profil', scores: seriesList }];
  }
  return seriesList
    .filter(Boolean)
    .slice(0, 3)
    .map((item, idx) => {
      if (item.scores) return item;
      return { label: `Mașina ${idx + 1}`, scores: item };
    });
}

/**
 * Render an interactive 5-axis SVG radial chart into `container`.
 *
 * @param {HTMLElement} container
 * @param {Object|Array} seriesList - Single scores object or array of { label, scores, meta?, stroke?, fill?, dashed? }
 * @param {Object} options - { size: 'compact'|'medium'|'large', showScores?, interactive?, ariaLabel? }
 */
export function renderRadialChart(container, seriesList, options = {}) {
  if (!container) return;
  const series = normalizeSeries(seriesList);
  if (!series.length) return;

  const size = options.size || container.dataset.radialSize || 'compact';
  const interactive = options.interactive !== false;
  const isLarge = size === 'large';
  const isMedium = size === 'medium';

  // Generous geometry so plain Romanian labels never clip
  const vbWidth = isLarge ? 390 : isMedium ? 316 : 264;
  const vbHeight = isLarge ? 336 : isMedium ? 276 : 216;
  const cx = vbWidth / 2;
  const cy = isLarge ? 172 : isMedium ? 142 : 112;
  const maxR = isLarge ? 104 : isMedium ? 84 : 62;
  const labelOffset = isLarge ? 26 : isMedium ? 21 : 17;

  const showScores =
    options.showScores !== undefined ? options.showScores : isLarge && series.length === 1;

  container.innerHTML = '';
  container.classList.add('radial-chart-wrap', `radial-size-${size}`);

  const svg = svgEl('svg', {
    class: 'radial-svg',
    viewBox: `0 0 ${vbWidth} ${vbHeight}`,
    role: 'img',
    'aria-label':
      options.ariaLabel ||
      `Profil pe 5 criterii: ${RADIAL_AXES.map((a) => `${a.label} ${clampScore(series[0].scores?.[a.key])}/100`).join(', ')}`,
  });

  // Concentric pentagonal grid (25, 50, 75, 100%)
  const gridGroup = svgEl('g', { class: 'radial-grid' });
  [25, 50, 75, 100].forEach((pct) => {
    const r = (maxR * pct) / 100;
    const pts = RADIAL_AXES.map((_, i) => {
      const p = polarPoint(cx, cy, r, i);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    gridGroup.appendChild(
      svgEl('polygon', {
        points: pts,
        fill: pct === 100 ? 'rgba(245, 246, 248, 0.7)' : 'none',
        stroke: pct === 100 ? '#D1D5DB' : '#E5E7EB',
        'stroke-width': pct === 100 ? '1.1' : '0.9',
        'stroke-dasharray': pct === 100 ? null : '2.5 2.5',
      })
    );
  });

  // Spokes
  const spokeEls = [];
  RADIAL_AXES.forEach((_, i) => {
    const p = polarPoint(cx, cy, maxR, i);
    const line = svgEl('line', {
      x1: cx.toFixed(1),
      y1: cy.toFixed(1),
      x2: p.x.toFixed(1),
      y2: p.y.toFixed(1),
      stroke: '#E5E7EB',
      'stroke-width': '0.9',
      class: 'radial-spoke',
      'data-axis-index': i,
    });
    spokeEls.push(line);
    gridGroup.appendChild(line);
  });

  if (isLarge) {
    [50, 100].forEach((pct) => {
      const y = cy - (maxR * pct) / 100;
      gridGroup.appendChild(
        svgEl(
          'text',
          {
            x: (cx + 5).toFixed(1),
            y: (y + 3).toFixed(1),
            class: 'radial-scale-tick',
            'font-size': '9',
            fill: '#9CA3AF',
          },
          String(pct)
        )
      );
    });
  }
  svg.appendChild(gridGroup);

  // Series polygons & dots
  const seriesGroup = svgEl('g', { class: 'radial-series-group' });
  const vertexMatrix = RADIAL_AXES.map(() => []);

  series.forEach((s, sIdx) => {
    const palette = SERIES_PALETTE[sIdx % SERIES_PALETTE.length];
    const stroke = s.stroke || palette.stroke;
    const fill = s.fill || (s.dashed ? 'rgba(107, 114, 128, 0.06)' : palette.fill);
    const dotColor = s.dot || stroke;

    const coords = RADIAL_AXES.map((axis, aIdx) => {
      const val = clampScore(s.scores?.[axis.key]);
      const r = (maxR * val) / 100;
      return { ...polarPoint(cx, cy, r, aIdx), val, axis };
    });

    const ptsStr = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');

    seriesGroup.appendChild(
      svgEl('polygon', {
        points: ptsStr,
        fill,
        stroke,
        'stroke-width': s.dashed ? '1.6' : isLarge ? '2.2' : '1.9',
        'stroke-linejoin': 'round',
        'stroke-dasharray': s.dashed ? '5 3.5' : null,
        class: 'radial-polygon',
      })
    );

    coords.forEach((c, aIdx) => {
      const baseR = s.dashed ? 2.8 : isLarge ? 4.2 : 3.1;
      const dot = svgEl('circle', {
        cx: c.x.toFixed(1),
        cy: c.y.toFixed(1),
        r: baseR,
        fill: '#FFFFFF',
        stroke: dotColor,
        'stroke-width': s.dashed ? '1.6' : '2',
        class: 'radial-vertex',
        'data-axis-index': aIdx,
        'data-series-index': sIdx,
      });
      vertexMatrix[aIdx].push({ dot, dotColor, baseR });
      seriesGroup.appendChild(dot);
    });
  });

  svg.appendChild(seriesGroup);

  // Axis labels
  const labelsGroup = svgEl('g', { class: 'radial-labels' });
  const labelEls = [];

  RADIAL_AXES.forEach((axis, i) => {
    const lp = polarPoint(cx, cy, maxR + labelOffset, i);
    let anchor = 'middle';
    let dx = 0;
    let dy = 0;

    if (i === 0) {
      anchor = 'middle';
      dy = showScores ? -8 : -2;
    } else if (i === 1) {
      anchor = 'start';
      dx = -4;
      dy = 2;
    } else if (i === 2) {
      anchor = 'start';
      dx = -6;
      dy = 8;
    } else if (i === 3) {
      anchor = 'end';
      dx = 6;
      dy = 8;
    } else if (i === 4) {
      anchor = 'end';
      dx = 4;
      dy = 2;
    }

    const g = svgEl('g', {
      class: 'radial-axis-label-group',
      'data-axis-index': i,
      style: interactive ? 'cursor:pointer' : null,
    });

    g.appendChild(
      svgEl(
        'text',
        {
          x: (lp.x + dx).toFixed(1),
          y: (lp.y + dy).toFixed(1),
          'text-anchor': anchor,
          class: 'radial-axis-label',
          'font-size': isLarge ? '12' : isMedium ? '10.8' : '9.8',
        },
        axis.label
      )
    );

    if (showScores) {
      const primaryScore = clampScore(series[0].scores?.[axis.key]);
      g.appendChild(
        svgEl(
          'text',
          {
            x: (lp.x + dx).toFixed(1),
            y: (lp.y + dy + 14).toFixed(1),
            'text-anchor': anchor,
            class: 'radial-axis-score',
            'font-size': '10.5',
          },
          `${primaryScore}/100`
        )
      );
    }

    labelEls.push(g);
    labelsGroup.appendChild(g);
  });

  svg.appendChild(labelsGroup);

  // Interactive tooltip
  let tooltip = null;
  if (interactive) {
    tooltip = document.createElement('div');
    tooltip.className = 'radial-tooltip';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.hidden = true;

    const hitGroup = svgEl('g', { class: 'radial-hit-targets' });

    const highlightAxis = (aIdx) => {
      spokeEls.forEach((sp, idx) => {
        sp.setAttribute('stroke', idx === aIdx ? '#1D4ED8' : '#E5E7EB');
        sp.setAttribute('stroke-width', idx === aIdx ? '1.6' : '0.9');
      });
      labelEls.forEach((lg, idx) => {
        lg.classList.toggle('is-active', idx === aIdx);
      });
      vertexMatrix.forEach((list, idx) => {
        list.forEach(({ dot, dotColor, baseR }) => {
          if (idx === aIdx) {
            dot.setAttribute('r', String(baseR + 2));
            dot.setAttribute('fill', dotColor);
            dot.setAttribute('stroke', '#FFFFFF');
          } else {
            dot.setAttribute('r', String(baseR));
            dot.setAttribute('fill', '#FFFFFF');
            dot.setAttribute('stroke', dotColor);
          }
        });
      });

      const axis = RADIAL_AXES[aIdx];
      if (series.length === 1) {
        const s0 = series[0];
        const score = clampScore(s0.scores?.[axis.key]);
        const metaStr = formatMetaForAxis(axis.key, s0.meta);
        tooltip.innerHTML = `
          <div class="radial-tt-head">${axis.label}: <strong>${score}/100</strong>${metaStr ? ` · <span class="radial-tt-meta">${metaStr}</span>` : ''}</div>
          <div class="radial-tt-explain">${axis.explain}</div>
        `;
      } else {
        const rows = series
          .map((s, sIdx) => {
            const palette = SERIES_PALETTE[sIdx % SERIES_PALETTE.length];
            const color = s.stroke || palette.stroke;
            const score = clampScore(s.scores?.[axis.key]);
            const metaStr = formatMetaForAxis(axis.key, s.meta);
            return `
              <div class="radial-tt-series">
                <span class="radial-tt-dot" style="background:${color}"></span>
                <span class="radial-tt-name">${s.label || `Mașina ${sIdx + 1}`}</span>
                <strong class="radial-tt-val">${score}/100</strong>
                ${metaStr ? `<span class="radial-tt-meta">${metaStr}</span>` : ''}
              </div>
            `;
          })
          .join('');
        tooltip.innerHTML = `
          <div class="radial-tt-head">${axis.label}</div>
          ${rows}
          <div class="radial-tt-explain">${axis.explain}</div>
        `;
      }

      const anchorPt = polarPoint(cx, cy, maxR * 0.68, aIdx);
      const xPct = (anchorPt.x / vbWidth) * 100;
      const yPct = (anchorPt.y / vbHeight) * 100;
      tooltip.style.left = `${Math.max(20, Math.min(80, xPct))}%`;
      tooltip.style.top = `${Math.max(16, Math.min(84, yPct))}%`;
      tooltip.hidden = false;
    };

    const clearHighlight = () => {
      spokeEls.forEach((sp) => {
        sp.setAttribute('stroke', '#E5E7EB');
        sp.setAttribute('stroke-width', '0.9');
      });
      labelEls.forEach((lg) => lg.classList.remove('is-active'));
      vertexMatrix.forEach((list) => {
        list.forEach(({ dot, dotColor, baseR }) => {
          dot.setAttribute('r', String(baseR));
          dot.setAttribute('fill', '#FFFFFF');
          dot.setAttribute('stroke', dotColor);
        });
      });
      tooltip.hidden = true;
    };

    RADIAL_AXES.forEach((axis, aIdx) => {
      const prevAngle = -Math.PI / 2 + ((aIdx - 0.5) * 2 * Math.PI) / 5;
      const nextAngle = -Math.PI / 2 + ((aIdx + 0.5) * 2 * Math.PI) / 5;
      const hitR = maxR + labelOffset + 20;
      const p1 = { x: cx + hitR * Math.cos(prevAngle), y: cy + hitR * Math.sin(prevAngle) };
      const p2 = { x: cx + hitR * Math.cos(nextAngle), y: cy + hitR * Math.sin(nextAngle) };

      const wedge = svgEl('polygon', {
        points: `${cx.toFixed(1)},${cy.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`,
        fill: 'transparent',
        class: 'radial-hit-wedge',
        tabindex: '0',
        role: 'button',
        'aria-label': `${axis.label}: ${clampScore(series[0].scores?.[axis.key])} din 100`,
      });

      wedge.addEventListener('mouseenter', () => highlightAxis(aIdx));
      wedge.addEventListener('focus', () => highlightAxis(aIdx));
      wedge.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        highlightAxis(aIdx);
      });

      hitGroup.appendChild(wedge);
    });

    svg.addEventListener('mouseleave', clearHighlight);
    svg.addEventListener('focusout', (e) => {
      if (!svg.contains(e.relatedTarget)) clearHighlight();
    });

    svg.appendChild(hitGroup);
  }

  container.appendChild(svg);
  if (tooltip) container.appendChild(tooltip);
}

/**
 * Auto-hydrate all [data-radial-scores] and [data-radial-series] elements within root.
 */
export function hydrateRadialCharts(root = document) {
  const nodes = root.querySelectorAll('[data-radial-scores], [data-radial-series]');
  nodes.forEach((el) => {
    try {
      const size = el.dataset.radialSize || 'compact';
      const showScoresAttr = el.dataset.radialShowScores;
      const showScores =
        showScoresAttr === 'true' ? true : showScoresAttr === 'false' ? false : undefined;

      if (el.dataset.radialSeries) {
        const series = JSON.parse(el.dataset.radialSeries);
        renderRadialChart(el, series, { size, showScores });
      } else if (el.dataset.radialScores) {
        const scores = JSON.parse(el.dataset.radialScores);
        const meta = el.dataset.radialMeta ? JSON.parse(el.dataset.radialMeta) : undefined;
        const label = el.dataset.radialLabel || 'Profil';
        renderRadialChart(el, [{ label, scores, meta }], { size, showScores });
      }
    } catch (err) {
      console.warn('Prag75 radialChart hydration skipped:', err);
    }
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => hydrateRadialCharts());
  } else {
    hydrateRadialCharts();
  }
}
