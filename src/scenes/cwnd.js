import { t } from '../i18n/index.js';

/* Interactive congestion-window chart: a simplified TCP sender, one step per round trip. */

const ROUNDS = 60;
const MIN = 8, MAX = 64;
const SECONDS_PER_ROUND = 0.2;
const HOLD = 2.5;

const W = 760, H = 300;
const PLOT = { left: 46, right: 744, top: 26, bottom: 250 };

/**
 * One value per round trip. The window doubles until it reaches the threshold, then grows by one.
 * Above `capacity` a segment is dropped: halve and continue, or start again from one.
 */
export function simulate(capacity, mode, rounds = ROUNDS) {
  const out = [];
  let cwnd = 1;
  let threshold = Infinity;
  for (let i = 0; i <= rounds; i++) {
    const lost = cwnd > capacity;
    const phase = lost ? 'loss' : cwnd < threshold ? 'slow' : 'avoid';
    out.push({ cwnd, phase });
    if (lost) {
      threshold = Math.max(2, Math.floor(cwnd / 2));
      cwnd = mode === 'timeout' ? 1 : threshold;
    } else if (cwnd < threshold) {
      cwnd = Math.min(cwnd * 2, threshold);
    } else {
      cwnd += 1;
    }
  }
  return out;
}

export function mountCwnd(container, scene = {}) {
  const state = { capacity: scene.capacity ?? 24, mode: scene.mode || 'fast' };
  const phaseNames = {
    slow: t('Slow start — doubling'), avoid: t('Congestion avoidance — one more per round trip'), loss: t('Loss — back off')
  };

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · CONGESTION WINDOW')}</span>
        <h3>${t('How much TCP dares to send')}</h3>
      </div>
      <div class="subnet-presets" role="group" aria-label="${t('How the loss is noticed')}">
        <button type="button" data-mode="fast">${t('Duplicate ACKs')}</button>
        <button type="button" data-mode="timeout">${t('Timeout')}</button>
      </div>
    </div>
    <div class="graph-card">
      <svg viewBox="0 0 ${W} ${H}" role="img" data-el="svg">
        <g data-el="grid"></g>
        <line class="graph-limit" data-el="limit" x1="${PLOT.left}" x2="${PLOT.right}"/>
        <text class="graph-text graph-text--strong" data-el="limitLabel" x="${PLOT.right}" text-anchor="end"></text>
        <path class="graph-line" data-el="line"/>
        <g data-el="losses"></g>
        <line class="graph-cross" data-el="cross" y1="${PLOT.top}" y2="${PLOT.bottom}" opacity="0"/>
        <circle class="graph-dot" data-el="dot" r="5.5"/>
        <text class="graph-text" x="${(PLOT.left + PLOT.right) / 2}" y="${H - 4}" text-anchor="middle">${t('Time, in round trips')}</text>
      </svg>
    </div>
    <div class="graph-status" data-el="status"></div>
    <div class="subnet-controls">
      <label class="graph-label" for="cwnd-capacity">${t('Path can hold')} <b data-el="capacity"></b></label>
      <input id="cwnd-capacity" type="range" min="${MIN}" max="${MAX}" step="1" data-el="range">
    </div>
    <div class="subnet-results">
      <div class="subnet-result"><span>${t('Average window')}</span><b data-el="average"></b></div>
      <div class="subnet-result"><span>${t('Losses in {n} round trips', { n: ROUNDS })}</span><b data-el="lossCount"></b></div>
      <div class="subnet-result subnet-result--accent"><span>${t('Share of the path used')}</span><b data-el="share"></b></div>
    </div>
  </div></div>`;

  const el = Object.fromEntries([...container.querySelectorAll('[data-el]')].map((n) => [n.dataset.el, n]));
  const modeButtons = [...container.querySelectorAll('[data-mode]')];
  const x = (round) => PLOT.left + (round / ROUNDS) * (PLOT.right - PLOT.left);
  let top, points, y;
  let clock = 0;
  let start = 0;
  let pointed = null; // round under the pointer

  function render() {
    points = simulate(state.capacity, state.mode);
    top = Math.max(...points.map((p) => p.cwnd), state.capacity) * 1.12;
    y = (value) => PLOT.bottom - (value / top) * (PLOT.bottom - PLOT.top);

    const tick = top > 70 ? 20 : top > 30 ? 10 : 5;
    let grid = '';
    for (let v = 0; v < top; v += tick) {
      grid += `<line class="graph-grid" x1="${PLOT.left}" x2="${PLOT.right}" y1="${y(v)}" y2="${y(v)}"/>
        <text class="graph-text" x="${PLOT.left - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    }
    for (let r = 0; r <= ROUNDS; r += 10) {
      grid += `<text class="graph-text" x="${x(r)}" y="${PLOT.bottom + 17}" text-anchor="middle">${r}</text>`;
    }
    el.grid.innerHTML = grid + `<text class="graph-text" x="${PLOT.left - 38}" y="13">${t('Segments in flight')}</text>`;
    el.limit.setAttribute('y1', y(state.capacity));
    el.limit.setAttribute('y2', y(state.capacity));
    el.limitLabel.setAttribute('y', y(state.capacity) - 7);
    el.limitLabel.textContent = t('queue full: {n} segments', { n: state.capacity });
    el.capacity.textContent = t('{n} segments', { n: state.capacity });
    el.range.value = String(state.capacity);
    modeButtons.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.mode === state.mode);
      b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode));
    });

    const average = points.reduce((sum, p) => sum + Math.min(p.cwnd, state.capacity), 0) / points.length;
    const losses = points.filter((p) => p.phase === 'loss').length;
    el.average.textContent = average.toFixed(1);
    el.lossCount.textContent = String(losses);
    el.share.textContent = `${Math.round((average / state.capacity) * 100)}%`;
    el.svg.setAttribute('aria-label', t('Congestion window over {rounds} round trips: average {average} segments, {losses} losses', {
      rounds: ROUNDS, average: average.toFixed(1), losses
    }));
  }

  function draw() {
    const now = Math.min(ROUNDS, Math.max(0, clock - start) / SECONDS_PER_ROUND);
    const whole = Math.floor(now);
    const next = Math.min(ROUNDS, whole + 1);
    const at = points[whole].cwnd + (points[next].cwnd - points[whole].cwnd) * (now - whole);
    let path = '';
    for (let i = 0; i <= whole; i++) path += `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(points[i].cwnd).toFixed(1)}`;
    el.line.setAttribute('d', `${path}L${x(now).toFixed(1)} ${y(at).toFixed(1)}`);
    el.losses.innerHTML = points.slice(0, whole + 1).map((p, i) => (p.phase === 'loss'
      ? `<path class="graph-loss" d="M${x(i) - 5} ${y(p.cwnd) - 5}l10 10m0 -10l-10 10"/>` : '')).join('');

    const shown = pointed == null ? whole : Math.min(pointed, whole);
    el.dot.setAttribute('cx', pointed == null ? x(now) : x(shown));
    el.dot.setAttribute('cy', pointed == null ? y(at) : y(points[shown].cwnd));
    el.cross.setAttribute('opacity', pointed == null ? '0' : '1');
    el.cross.setAttribute('x1', x(shown));
    el.cross.setAttribute('x2', x(shown));
    const text = t('Round trip {round} · window {n} · {phase}', { round: shown, n: points[shown].cwnd, phase: phaseNames[points[shown].phase] });
    if (el.status.textContent !== text) {
      el.status.textContent = text;
      el.status.dataset.phase = points[shown].phase;
    }
  }

  function change(next) {
    Object.assign(state, next);
    start = clock;
    render();
    // Without a running animation, show the finished curve straight away.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) start = clock - ROUNDS * SECONDS_PER_ROUND;
    draw();
  }

  modeButtons.forEach((b) => b.addEventListener('click', () => change({ mode: b.dataset.mode })));
  el.range.addEventListener('input', () => change({ capacity: Number(el.range.value) }));
  el.svg.addEventListener('pointermove', (event) => {
    const box = el.svg.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * W;
    const round = Math.round(((px - PLOT.left) / (PLOT.right - PLOT.left)) * ROUNDS);
    pointed = Math.max(0, Math.min(ROUNDS, round));
    draw();
  });
  el.svg.addEventListener('pointerleave', () => { pointed = null; draw(); });

  const duration = ROUNDS * SECONDS_PER_ROUND + HOLD;
  render();
  draw();
  return {
    duration,
    update(time) {
      clock = time;
      if (time < start || time - start > duration) start = time < start ? 0 : time;
      draw();
    }
  };
}
