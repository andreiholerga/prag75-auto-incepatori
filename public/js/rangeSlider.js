/**
 * Prag75 v2 — Custom Dual-Thumb Range Slider
 * Accessible, zero-dependency dual-range slider with live bidirectional input sync,
 * pointer + touch + keyboard support, optional threshold marker (e.g. 0.075 kW/kg),
 * and clean Romanian formatted readouts.
 */

function parseNum(val, fallback) {
  if (val === '' || val === null || val === undefined) return fallback;
  const n = Number(String(val).replace(',', '.').trim());
  return Number.isFinite(n) ? n : fallback;
}

function decimalsFromStep(step) {
  const s = String(step);
  const dot = s.indexOf('.');
  return dot === -1 ? 0 : s.length - dot - 1;
}

function snapToStep(value, min, max, step) {
  const clamped = Math.max(min, Math.min(max, value));
  if (!step || step <= 0) return clamped;
  const steps = Math.round((clamped - min) / step);
  const dec = decimalsFromStep(step);
  const snapped = min + steps * step;
  return Number(Math.max(min, Math.min(max, snapped)).toFixed(dec));
}

function formatReadoutValue(val, step, unit) {
  const dec = decimalsFromStep(step);
  const numStr = Number(val).toLocaleString('ro-RO', {
    minimumFractionDigits: dec > 0 ? Math.min(dec, 3) : 0,
    maximumFractionDigits: dec > 0 ? dec : 0,
  });
  return unit ? `${numStr} ${unit}` : numStr;
}

function isClose(a, b, step) {
  return Math.abs(a - b) <= Math.max(step * 0.25, 1e-6);
}

const SLIDER_INSTANCES = new WeakMap();

function setupDualSlider(container) {
  if (!container || SLIDER_INSTANCES.has(container)) return;

  const track = container.querySelector('.dual-slider-track');
  const inputs = Array.from(container.querySelectorAll('input[type="number"], input[data-slider-bound]'));
  const minInput =
    container.querySelector('[data-slider-min]') ||
    container.querySelector('input[name^="min"]') ||
    inputs[0];
  const maxInput =
    container.querySelector('[data-slider-max]') ||
    container.querySelector('input[name^="max"]') ||
    inputs[1];

  if (!track || !minInput || !maxInput) return;

  const absMin = parseNum(container.dataset.min ?? minInput.min, 0);
  const absMax = parseNum(container.dataset.max ?? maxInput.max, 100);
  const step = parseNum(container.dataset.step ?? minInput.step ?? maxInput.step, 1);
  const unit = (container.dataset.unit || '').trim();
  const markVal =
    container.dataset.mark !== undefined && container.dataset.mark !== ''
      ? parseNum(container.dataset.mark, NaN)
      : NaN;
  const markLabel = container.dataset.markLabel || '';
  const dec = decimalsFromStep(step);

  if (!(absMax > absMin)) return;

  const readoutEl =
    container.querySelector('[data-slider-readout]') ||
    container.querySelector('.dual-slider-readout');

  // Build track internals cleanly
  track.innerHTML = '';
  track.classList.add('is-hydrated');

  const rail = document.createElement('div');
  rail.className = 'dual-slider-rail';

  const fill = document.createElement('div');
  fill.className = 'dual-slider-fill';

  const createThumb = (which, label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `dual-slider-thumb dual-slider-thumb-${which}`;
    btn.setAttribute('role', 'slider');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('aria-valuemin', String(absMin));
    btn.setAttribute('aria-valuemax', String(absMax));
    btn.setAttribute('tabindex', '0');
    btn.dataset.thumb = which;
    return btn;
  };

  const labelPrefix =
    container.dataset.label ||
    container.closest('.filter-group')?.querySelector('.filter-group-title')?.textContent?.trim() ||
    'Interval';

  const thumbMin = createThumb('min', `${labelPrefix} — valoare minimă`);
  const thumbMax = createThumb('max', `${labelPrefix} — valoare maximă`);

  track.appendChild(rail);
  track.appendChild(fill);

  // Optional threshold marker (e.g. 0.075 kW/kg legal limit)
  if (Number.isFinite(markVal) && markVal >= absMin && markVal <= absMax) {
    const markPct = ((markVal - absMin) / (absMax - absMin)) * 100;
    const mark = document.createElement('div');
    mark.className = 'dual-slider-mark';
    mark.style.left = `${markPct.toFixed(2)}%`;
    mark.title = markLabel || `Prag: ${formatReadoutValue(markVal, step, unit)}`;
    if (markLabel) {
      const tag = document.createElement('span');
      tag.className = 'dual-slider-mark-label';
      tag.textContent = markLabel;
      mark.appendChild(tag);
    }
    track.appendChild(mark);
  }

  track.appendChild(thumbMin);
  track.appendChild(thumbMax);

  const state = {
    curMin: absMin,
    curMax: absMax,
    dragging: null,
  };

  const valToPct = (v) => ((v - absMin) / (absMax - absMin)) * 100;

  const updateVisuals = () => {
    const pMin = Math.max(0, Math.min(100, valToPct(state.curMin)));
    const pMax = Math.max(0, Math.min(100, valToPct(state.curMax)));

    fill.style.left = `${pMin}%`;
    fill.style.width = `${Math.max(0, pMax - pMin)}%`;

    thumbMin.style.left = `${pMin}%`;
    thumbMax.style.left = `${pMax}%`;

    // Prevent thumb overlap lock at right edge
    thumbMin.style.zIndex = pMin > 92 ? '4' : '2';
    thumbMax.style.zIndex = pMin > 92 ? '2' : '3';

    thumbMin.setAttribute('aria-valuenow', String(state.curMin));
    thumbMin.setAttribute('aria-valuetext', formatReadoutValue(state.curMin, step, unit));
    thumbMax.setAttribute('aria-valuenow', String(state.curMax));
    thumbMax.setAttribute('aria-valuetext', formatReadoutValue(state.curMax, step, unit));

    const isFullRange = isClose(state.curMin, absMin, step) && isClose(state.curMax, absMax, step);
    container.classList.toggle('is-active-range', !isFullRange);

    if (readoutEl) {
      if (isFullRange) {
        readoutEl.textContent = container.dataset.defaultReadout || 'Oricare';
      } else {
        const minTxt = formatReadoutValue(state.curMin, step, '');
        const maxTxt = formatReadoutValue(state.curMax, step, unit);
        readoutEl.textContent = `${minTxt} – ${maxTxt}`;
      }
    }
  };

  const readFromInputs = () => {
    const rawMin = minInput.value.trim();
    const rawMax = maxInput.value.trim();

    let nextMin = rawMin === '' ? absMin : snapToStep(parseNum(rawMin, absMin), absMin, absMax, step);
    let nextMax = rawMax === '' ? absMax : snapToStep(parseNum(rawMax, absMax), absMin, absMax, step);

    if (nextMin > nextMax) {
      if (rawMax === '') nextMax = absMax;
      else if (rawMin === '') nextMin = absMin;
      else {
        const mid = snapToStep((nextMin + nextMax) / 2, absMin, absMax, step);
        nextMin = mid;
        nextMax = mid;
      }
    }

    state.curMin = nextMin;
    state.curMax = nextMax;
    updateVisuals();
  };

  const writeToInputs = (which, dispatchChange = false) => {
    const fmtVal = (v) => (dec > 0 ? Number(v).toFixed(dec) : String(Math.round(v)));

    if (which === 'min' || which === 'both') {
      const targetVal = isClose(state.curMin, absMin, step) ? '' : fmtVal(state.curMin);
      if (minInput.value !== targetVal) {
        minInput.value = targetVal;
        minInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (dispatchChange) {
        minInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    if (which === 'max' || which === 'both') {
      const targetVal = isClose(state.curMax, absMax, step) ? '' : fmtVal(state.curMax);
      if (maxInput.value !== targetVal) {
        maxInput.value = targetVal;
        maxInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (dispatchChange) {
        maxInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  };

  const clientXToValue = (clientX) => {
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return absMin;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return snapToStep(absMin + ratio * (absMax - absMin), absMin, absMax, step);
  };

  const applyThumbValue = (which, val, emitChange = false) => {
    if (which === 'min') {
      state.curMin = Math.min(val, state.curMax);
    } else {
      state.curMax = Math.max(val, state.curMin);
    }
    updateVisuals();
    writeToInputs(which, emitChange);
  };

  const startDrag = (which, pointerEvent) => {
    pointerEvent.preventDefault();
    state.dragging = which;
    const activeThumb = which === 'min' ? thumbMin : thumbMax;
    activeThumb.classList.add('is-dragging');
    activeThumb.focus({ preventScroll: true });

    if (activeThumb.setPointerCapture && pointerEvent.pointerId != null) {
      try {
        activeThumb.setPointerCapture(pointerEvent.pointerId);
      } catch {
        // ignore synthetic events
      }
    }

    const onMove = (ev) => {
      if (!state.dragging) return;
      const val = clientXToValue(ev.clientX);
      applyThumbValue(state.dragging, val, false);
    };

    const onUp = (ev) => {
      if (!state.dragging) return;
      const finishedWhich = state.dragging;
      const val = clientXToValue(ev.clientX);
      state.dragging = null;
      activeThumb.classList.remove('is-dragging');
      applyThumbValue(finishedWhich, val, true);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  thumbMin.addEventListener('pointerdown', (e) => startDrag('min', e));
  thumbMax.addEventListener('pointerdown', (e) => startDrag('max', e));

  // Click anywhere on the track moves the closest thumb immediately
  track.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.dual-slider-thumb')) return;
    const val = clientXToValue(e.clientX);
    const distMin = Math.abs(val - state.curMin);
    const distMax = Math.abs(val - state.curMax);
    const chosen = distMin <= distMax ? 'min' : 'max';
    applyThumbValue(chosen, val, false);
    startDrag(chosen, e);
  });

  // Keyboard support for accessibility
  const bindKeyboard = (thumb, which) => {
    thumb.addEventListener('keydown', (e) => {
      const bigStep = step * 10;
      let next = which === 'min' ? state.curMin : state.curMax;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next += step;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next -= step;
      else if (e.key === 'PageUp') next += bigStep;
      else if (e.key === 'PageDown') next -= bigStep;
      else if (e.key === 'Home') next = absMin;
      else if (e.key === 'End') next = absMax;
      else return;

      e.preventDefault();
      next = snapToStep(next, absMin, absMax, step);
      applyThumbValue(which, next, true);
    });
  };
  bindKeyboard(thumbMin, 'min');
  bindKeyboard(thumbMax, 'max');

  // Bidirectional sync from typed numeric inputs (never blocks typing!)
  const handleTypedInput = () => {
    const rawMin = minInput.value.trim();
    const rawMax = maxInput.value.trim();

    const parsedMin = rawMin === '' ? absMin : parseNum(rawMin, NaN);
    const parsedMax = rawMax === '' ? absMax : parseNum(rawMax, NaN);

    if (Number.isFinite(parsedMin)) {
      state.curMin = Math.max(absMin, Math.min(absMax, parsedMin));
    }
    if (Number.isFinite(parsedMax)) {
      state.curMax = Math.max(absMin, Math.min(absMax, parsedMax));
    }
    if (state.curMin > state.curMax) {
      // Visually meet without fighting user's live keystrokes
      if (document.activeElement === minInput) {
        state.curMax = state.curMin;
      } else {
        state.curMin = state.curMax;
      }
    }
    updateVisuals();
  };

  const handleInputBlur = () => {
    const rawMin = minInput.value.trim();
    const rawMax = maxInput.value.trim();
    const fmtVal = (v) => (dec > 0 ? Number(v).toFixed(dec) : String(Math.round(v)));
    const allowAboveMax = parseNum(maxInput.dataset.allowAboveSlider, absMax);
    const effectiveMaxCap = Math.max(absMax, allowAboveMax);

    if (rawMin !== '') {
      const clampedMin = snapToStep(parseNum(rawMin, absMin), absMin, effectiveMaxCap, step);
      state.curMin = Math.min(absMax, clampedMin);
      minInput.value = isClose(clampedMin, absMin, step) ? '' : fmtVal(clampedMin);
    } else {
      state.curMin = absMin;
    }

    if (rawMax !== '') {
      const parsedMax = parseNum(rawMax, absMax);
      const clampedMax = snapToStep(parsedMax, absMin, effectiveMaxCap, step);
      state.curMax = Math.min(absMax, clampedMax);
      const isAtDefaultTrackMax = effectiveMaxCap === absMax && isClose(clampedMax, absMax, step);
      maxInput.value = isAtDefaultTrackMax ? '' : fmtVal(clampedMax);
    } else {
      state.curMax = absMax;
    }

    if (state.curMin > state.curMax) {
      const tmp = state.curMin;
      state.curMin = state.curMax;
      state.curMax = tmp;
      minInput.value = isClose(state.curMin, absMin, step) ? '' : fmtVal(state.curMin);
      maxInput.value = isClose(state.curMax, absMax, step) ? '' : fmtVal(state.curMax);
      minInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    updateVisuals();
  };

  minInput.addEventListener('input', handleTypedInput);
  maxInput.addEventListener('input', handleTypedInput);
  minInput.addEventListener('blur', handleInputBlur);
  maxInput.addEventListener('blur', handleInputBlur);

  const instance = { sync: readFromInputs };
  SLIDER_INSTANCES.set(container, instance);
  readFromInputs();
}

export function initDualSliders(root = document) {
  if (!root) return;
  root.querySelectorAll('[data-dual-slider]').forEach((el) => setupDualSlider(el));
}

export function syncDualSliders(root = document) {
  if (!root) return;
  root.querySelectorAll('[data-dual-slider]').forEach((el) => {
    const inst = SLIDER_INSTANCES.get(el);
    if (inst) inst.sync();
    else setupDualSlider(el);
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('prag75:sliders-sync', () => syncDualSliders(document));
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initDualSliders(document));
  } else {
    initDualSliders(document);
  }
}
