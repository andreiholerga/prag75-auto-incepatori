/**
 * Prag75 — Technical Engineering Side-Profile Silhouettes
 * Crisp European automotive blueprint elevations for all 7 body types.
 */

const PROFILES = {
  hatchback: {
    label: 'Hatchback',
    body: 'M34 86 L28 84 L26 75 L29 66 L54 61 L84 42 C96 36 124 35 152 37 C171 38 182 44 191 56 L195 69 L194 84 L184 86',
    greenhouse: 'M65 60 L90 44 C102 40 124 39 148 41 C161 42 170 46 177 56 L174 60 Z',
    pillar: 'M122 40 L118 60',
    beltline: 'M31 70 L189 63',
    wheels: [
      { cx: 59, cy: 86, r: 14 },
      { cx: 162, cy: 86, r: 14 },
    ],
  },
  sedan: {
    label: 'Sedan',
    body: 'M24 86 L19 83 L19 72 L24 64 L56 59 L86 41 C100 35 130 35 152 40 L172 56 L198 60 L203 68 L201 84 L191 86',
    greenhouse: 'M67 58 L91 44 C104 40 128 40 146 44 L164 57 Z',
    pillar: 'M118 41 L115 58',
    beltline: 'M23 69 L197 64',
    wheels: [
      { cx: 55, cy: 86, r: 14 },
      { cx: 168, cy: 86, r: 14 },
    ],
  },
  break: {
    label: 'Break / Combi',
    body: 'M22 86 L18 83 L18 72 L23 64 L55 59 L84 40 C98 35 142 35 186 38 L197 54 L202 68 L200 84 L190 86',
    greenhouse: 'M66 58 L89 43 C103 40 142 40 180 42 L189 56 Z',
    pillar: 'M115 41 L112 58 M153 41 L151 57',
    beltline: 'M22 69 L198 62',
    wheels: [
      { cx: 54, cy: 86, r: 14 },
      { cx: 167, cy: 86, r: 14 },
    ],
  },
  suv: {
    label: 'SUV / Crossover',
    body: 'M26 83 L22 79 L23 64 L29 56 L58 53 L83 34 C99 30 140 30 176 34 L192 50 L198 62 L197 79 L188 83',
    greenhouse: 'M68 52 L89 37 C104 34 138 34 170 37 L182 51 Z',
    pillar: 'M118 35 L115 52 M152 36 L151 51',
    beltline: 'M27 62 L195 57',
    wheels: [
      { cx: 58, cy: 84, r: 16 },
      { cx: 164, cy: 84, r: 16 },
    ],
  },
  city: {
    label: 'Citadină',
    body: 'M42 86 L37 83 L36 73 L40 64 L62 59 L82 39 C96 34 128 34 156 37 C169 39 176 47 180 61 L182 74 L180 84 L172 86',
    greenhouse: 'M71 58 L87 43 C99 39 128 39 152 42 C161 44 166 49 169 57 Z',
    pillar: 'M121 40 L118 58',
    beltline: 'M40 68 L178 64',
    wheels: [
      { cx: 64, cy: 86, r: 13 },
      { cx: 154, cy: 86, r: 13 },
    ],
  },
  coupe: {
    label: 'Coupé',
    body: 'M22 86 L18 82 L19 72 L27 65 L64 60 L96 42 C112 37 136 38 156 46 L182 58 L199 63 L202 72 L199 84 L190 86',
    greenhouse: 'M76 59 L101 45 C115 41 135 42 151 48 L168 58 Z',
    pillar: 'M128 43 L123 58',
    beltline: 'M24 70 L196 65',
    wheels: [
      { cx: 56, cy: 86, r: 14.5 },
      { cx: 167, cy: 86, r: 14.5 },
    ],
  },
  mpv: {
    label: 'Monovolum / 7 locuri',
    body: 'M23 85 L19 81 L20 67 L26 58 L54 53 L80 34 C96 30 144 30 183 34 L195 49 L200 66 L198 81 L189 85',
    greenhouse: 'M64 53 L86 37 C100 34 142 34 176 37 L186 52 Z',
    pillar: 'M112 35 L109 53 M148 35 L146 52',
    beltline: 'M25 63 L197 58',
    wheels: [
      { cx: 56, cy: 85, r: 14.5 },
      { cx: 166, cy: 85, r: 14.5 },
    ],
  },
};

function fmtInt(n) {
  const v = Number(n);
  if (!Number.isFinite(v) || v <= 0) return '';
  return Math.round(v).toLocaleString('ro-RO');
}

/**
 * Returns crisp SVG string for a car body blueprint.
 */
export function buildSilhouetteSvg(bodyType, options = {}) {
  const key = PROFILES[bodyType] ? bodyType : 'hatchback';
  const p = PROFILES[key];
  const lengthMm = options.lengthMm ? Number(options.lengthMm) : null;
  const weightKg = options.weightKg ? Number(options.weightKg) : null;
  const heightMm = options.heightMm ? Number(options.heightMm) : null;
  const showDimensions = options.showDimensions !== false && (lengthMm || weightKg);

  const [w1, w2] = p.wheels;
  const sillY = Math.min(w1.cy, w2.cy);
  const wheelSpanStart = w1.cx + w1.r + 3;
  const wheelSpanEnd = w2.cx - w2.r - 3;

  const viewHeight = showDimensions ? 120 : 106;

  return `
<svg class="silhouette-svg" viewBox="0 0 220 ${viewHeight}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Profil tehnic ${p.label}${lengthMm ? `, lungime ${fmtInt(lengthMm)} mm` : ''}">
  <!-- Datum ground baseline -->
  <line x1="12" y1="100" x2="208" y2="100" stroke="#C9C4B6" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Body shell fill & precision outline -->
  <path d="${p.body} L${w2.cx + w2.r + 2} ${sillY} A${w2.r + 2} ${w2.r + 2} 0 0 0 ${w2.cx - w2.r - 2} ${sillY} L${w1.cx + w1.r + 2} ${sillY} A${w1.r + 2} ${w1.r + 2} 0 0 0 ${w1.cx - w1.r - 2} ${sillY} Z" fill="rgba(21, 62, 77, 0.055)" stroke="#153E4D" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"/>

  <!-- Greenhouse aperture -->
  <path d="${p.greenhouse}" fill="rgba(21, 62, 77, 0.09)" stroke="#3B4A54" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="${p.pillar}" stroke="#3B4A54" stroke-width="1.2" stroke-linecap="round"/>

  <!-- Subtle shoulder crease -->
  <path d="${p.beltline}" stroke="#153E4D" stroke-opacity="0.28" stroke-width="1" stroke-linecap="round"/>

  <!-- Underbody sill -->
  <line x1="${wheelSpanStart}" y1="${sillY}" x2="${wheelSpanEnd}" y2="${sillY}" stroke="#153E4D" stroke-width="1.6"/>

  <!-- Front & rear wheels -->
  ${p.wheels
    .map(
      (w) => `
    <circle cx="${w.cx}" cy="${w.cy}" r="${w.r}" fill="#F6F5F0" stroke="#153E4D" stroke-width="1.9"/>
    <circle cx="${w.cx}" cy="${w.cy}" r="${(w.r * 0.62).toFixed(1)}" fill="none" stroke="#4B525B" stroke-width="1.15"/>
    <circle cx="${w.cx}" cy="${w.cy}" r="2.4" fill="#153E4D"/>
  `
    )
    .join('')}

  ${
    showDimensions
      ? `
  <!-- Dimension ticks -->
  <g class="silhouette-dims" fill="#707782" stroke="#C9C4B6" stroke-width="0.9">
    <line x1="22" y1="106" x2="22" y2="114"/>
    <line x1="198" y1="106" x2="198" y2="114"/>
    <line x1="22" y1="110" x2="40" y2="110"/>
    <line x1="180" y1="110" x2="198" y2="110"/>
    <rect x="40" y="103" width="140" height="14" rx="2" fill="var(--bg-surface, #FFFFFF)" stroke="none"/>
    <text x="110" y="113.5" text-anchor="middle" stroke="none" font-family="'IBM Plex Mono', ui-monospace, monospace" font-size="8.2" font-weight="500" fill="#4B525B">${[
      lengthMm ? `L ${fmtInt(lengthMm)} mm` : '',
      heightMm ? `H ${fmtInt(heightMm)} mm` : '',
      weightKg ? `${fmtInt(weightKg)} kg` : '',
    ]
      .filter(Boolean)
      .slice(0, 2)
      .join(' · ')}</text>
  </g>
  `
      : ''
  }
</svg>`.trim();
}

export function renderSilhouette(container, bodyType, options = {}) {
  if (!container) return;
  container.innerHTML = buildSilhouetteSvg(bodyType, options);
  container.classList.add('silhouette-hydrated');
}

export function hydrateSilhouettes(root = document) {
  const els = root.querySelectorAll('[data-silhouette]');
  els.forEach((el) => {
    const bodyType = el.dataset.silhouette || 'hatchback';
    const lengthMm = el.dataset.length ? Number(el.dataset.length) : null;
    const heightMm = el.dataset.height ? Number(el.dataset.height) : null;
    const weightKg = el.dataset.weight ? Number(el.dataset.weight) : null;
    const showDimensions = el.dataset.showDims !== 'false';
    renderSilhouette(el, bodyType, { lengthMm, heightMm, weightKg, showDimensions });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => hydrateSilhouettes());
  } else {
    hydrateSilhouettes();
  }
}
