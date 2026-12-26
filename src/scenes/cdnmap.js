import { t } from '../i18n/index.js';

/* Interactive CDN: how long visitors around the world wait for a page hosted in Hanoi. */

const CITIES = [
  { name: t('Hanoi'), km: 50 }, { name: t('Singapore'), km: 2200 }, { name: t('Tokyo'), km: 3700 },
  { name: t('Frankfurt'), km: 8800 }, { name: t('San Francisco'), km: 11900 }, { name: t('São Paulo'), km: 16800 }
];
const EDGE_RTT = 10; // ms to the nearest CDN location
const HIT_RATES = [0, 50, 80, 95, 100];

/** Cables take detours: 1.5 times the straight line, at 200 km per ms, there and back. */
export const roundTrip = (km) => 5 + (2 * km * 1.5) / 200;

/** Average ms until the first byte over a new connection (TCP, TLS 1.3, request). */
export function waiting(km, cdn, hitRate) {
  const origin = roundTrip(km);
  if (!cdn) return 3 * origin;
  // On a miss the edge asks the origin over a connection it keeps open: one more round trip.
  return 3 * EDGE_RTT + (1 - hitRate / 100) * origin;
}

export function mountCdnMap(container) {
  const state = { cdn: false, hit: 80 };
  const longest = waiting(CITIES[CITIES.length - 1].km, false, 0);

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab cdn-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · VISITORS AROUND THE WORLD')}</span>
        <h3>${t('The server is in Hanoi. How long do visitors wait?')}</h3>
      </div>
      <div class="subnet-presets" role="group" aria-label="CDN">
        <button type="button" data-cdn="0">${t('Without CDN')}</button>
        <button type="button" data-cdn="1">${t('With CDN')}</button>
      </div>
    </div>
    <div class="graph-card">
      ${CITIES.map((c, i) => `<div class="cdn-row" data-city="${i}"><span>${c.name}</span><span class="cdn-row__track"><i></i><b></b></span><span class="cdn-row__value"></span></div>`).join('')}
      <p class="cdn-axis">${t('Time until the first byte arrives. The thin line shows the wait without CDN.')}</p>
    </div>
    <div class="subnet-controls">
      <label class="graph-label" for="cdn-hit">${t('Found in the cache')} <b data-el="hit"></b></label>
      <input id="cdn-hit" type="range" min="0" max="${HIT_RATES.length - 1}" step="1">
    </div>
    <div class="subnet-results">
      <div class="subnet-result subnet-result--accent"><span>${t('Average wait')}</span><b data-el="average"></b></div>
      <div class="subnet-result"><span>${t('Farthest visitor')}</span><b data-el="farthest"></b></div>
      <div class="subnet-result"><span>${t('Requests reaching Hanoi')}</span><b data-el="origin"></b></div>
    </div>
    <p class="subnet-note" aria-live="polite"></p>
  </div></div>`;

  const q = (sel) => container.querySelector(sel);
  const range = q('#cdn-hit');
  const buttons = [...container.querySelectorAll('[data-cdn]')];
  const ms = (v) => `${Math.round(v)} ms`;

  function render() {
    const times = CITIES.map((c) => waiting(c.km, state.cdn, state.hit));
    times.forEach((time, i) => {
      const row = q(`[data-city="${i}"]`);
      row.querySelector('i').style.width = `${(waiting(CITIES[i].km, false, 0) / longest) * 100}%`;
      row.querySelector('b').style.width = `${(time / longest) * 100}%`;
      row.querySelector('.cdn-row__value').textContent = ms(time);
    });
    buttons.forEach((b) => {
      const on = (b.dataset.cdn === '1') === state.cdn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    range.value = String(HIT_RATES.indexOf(state.hit));
    range.disabled = !state.cdn;
    q('[data-el="hit"]').textContent = state.cdn ? `${state.hit}%` : '–';
    q('[data-el="average"]').textContent = ms(times.reduce((a, b) => a + b, 0) / times.length);
    q('[data-el="farthest"]').textContent = ms(times[times.length - 1]);
    q('[data-el="origin"]').textContent = `${state.cdn ? 100 - state.hit : 100}%`;
    q('.subnet-note').textContent = !state.cdn ? t('Three round trips to Hanoi: the farther away, the longer the wait, whatever the bandwidth.')
      : state.hit === 0 ? t('Even with an empty cache the CDN helps: connections are set up nearby, and only one trip goes to Hanoi.')
        : t('Most visitors are served nearby. Someone next to the server gains nothing; the farthest gain the most.');
  }

  buttons.forEach((b) => b.addEventListener('click', () => { state.cdn = b.dataset.cdn === '1'; render(); }));
  range.addEventListener('input', () => { state.hit = HIT_RATES[Number(range.value)]; render(); });
  render();
  return { update() {}, duration: 0, animated: false };
}
