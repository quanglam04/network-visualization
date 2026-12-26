import { t } from '../i18n/index.js';

/* Interactive throughput calculator: which of three limits holds a TCP connection back? */

const CHOICES = {
  bandwidth: [10, 50, 100, 300, 1000], // Mbps
  rtt: [2, 10, 30, 80, 180, 300, 600], // ms
  loss: [0, 0.01, 0.1, 1, 2], // %
  window: [64, 256, 1024, 4096, 16384] // KB
};
const MSS_BITS = 1460 * 8;
const PRESETS = [
  { label: t('Same city'), bandwidth: 1000, rtt: 2, loss: 0, window: 4096 },
  { label: t('Another continent'), bandwidth: 1000, rtt: 180, loss: 0, window: 1024 },
  { label: t('Weak Wi-Fi'), bandwidth: 100, rtt: 30, loss: 1, window: 4096 },
  { label: t('Satellite'), bandwidth: 100, rtt: 600, loss: 0.01, window: 4096 }
];

/** All limits in Mbps; `loss` is Infinity on a loss-free path. */
export function limits({ bandwidth, rtt, loss, window }) {
  const seconds = rtt / 1000;
  return {
    bandwidth,
    window: (window * 1024 * 8) / seconds / 1e6,
    // Mathis et al.: MSS / RTT × 1.22 / √p, for classic loss-based TCP
    loss: loss ? (MSS_BITS * 1.22) / (seconds * Math.sqrt(loss / 100)) / 1e6 : Infinity
  };
}

/** Seconds to fetch `bytes` over a new connection: TCP, TLS 1.3 and the request take one round trip each. */
export const fetchTime = (bytes, rtt, mbps) => (3 * rtt) / 1000 + (bytes * 8) / (mbps * 1e6);

const LOW = 0.1, HIGH = 100000; // Mbps, ends of the logarithmic axis
const position = (mbps) => Math.min(100, Math.max(0, (Math.log10(mbps / LOW) / Math.log10(HIGH / LOW)) * 100));

const rate = (mbps) => (mbps >= 1000 ? `${(mbps / 1000).toFixed(mbps >= 10000 ? 0 : 1)} Gbps` : `${mbps.toFixed(mbps >= 100 ? 0 : mbps >= 10 ? 1 : 2)} Mbps`);
const time = (s) => (s >= 100 ? `${Math.round(s)} s` : s >= 1 ? `${s.toFixed(1)} s` : `${Math.round(s * 1000)} ms`);
const size = (kb) => (kb >= 1024 ? `${kb / 1024} MB` : `${kb} KB`);

export function mountThroughput(container, scene = {}) {
  const state = { ...PRESETS[scene.preset ?? 0] };
  const names = { bandwidth: t('Bandwidth'), window: t('Window ÷ RTT'), loss: t('Packet loss') };
  const controls = [
    { key: 'bandwidth', label: t('Bandwidth'), show: rate },
    { key: 'rtt', label: t('Round trip'), show: (v) => `${v} ms` },
    { key: 'window', label: t('TCP window'), show: size },
    { key: 'loss', label: t('Packet loss'), show: (v) => `${v}%` }
  ];
  const ticks = [1, 10, 100, 1000, 10000];

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · WHAT LIMITS THE SPEED?')}</span>
        <h3>${t('The lowest of three limits wins')}</h3>
      </div>
      <div class="subnet-presets" role="group" aria-label="${t('Example connections')}">
        ${PRESETS.map((p, i) => `<button type="button" data-preset="${i}">${p.label}</button>`).join('')}
      </div>
    </div>
    <div class="graph-card">
      ${['bandwidth', 'window', 'loss'].map((key) => `<div class="limit-row" data-limit="${key}">
        <span class="limit-row__name">${names[key]}</span>
        <span class="limit-row__track">${ticks.map((v) => `<i style="left:${position(v)}%"></i>`).join('')}<b></b></span>
        <span class="limit-row__value"></span>
      </div>`).join('')}
      <div class="limit-row limit-row--axis"><span></span><span class="limit-row__track">${ticks.map((v) => `<em style="left:${position(v)}%">${v >= 1000 ? `${v / 1000}G` : `${v}M`}</em>`).join('')}</span><span></span></div>
    </div>
    <div class="graph-controls">
      ${controls.map((c) => `<label class="graph-control"><span>${c.label} <b data-value="${c.key}"></b></span>
        <input type="range" min="0" max="${CHOICES[c.key].length - 1}" step="1" data-key="${c.key}"></label>`).join('')}
    </div>
    <div class="subnet-results">
      <div class="subnet-result subnet-result--accent"><span>${t('Real throughput')}</span><b data-el="rate"></b></div>
      <div class="subnet-result"><span>${t('Fetch a 50 KB page')}</span><b data-el="page"></b></div>
      <div class="subnet-result"><span>${t('Download 100 MB')}</span><b data-el="file"></b></div>
    </div>
    <p class="subnet-note" data-el="note" aria-live="polite"></p>
  </div></div>`;

  const q = (sel) => container.querySelector(sel);
  const inputs = [...container.querySelectorAll('[data-key]')];
  const presets = [...container.querySelectorAll('[data-preset]')];

  function render() {
    const all = limits(state);
    const lowest = Object.keys(all).reduce((a, b) => (all[b] < all[a] ? b : a));
    for (const [key, value] of Object.entries(all)) {
      const row = q(`[data-limit="${key}"]`);
      row.classList.toggle('is-lowest', key === lowest);
      row.querySelector('b').style.left = `${position(value)}%`;
      row.querySelector('b').hidden = value === Infinity;
      row.querySelector('.limit-row__value').textContent = value === Infinity ? t('no limit') : rate(value);
    }
    controls.forEach((c) => {
      q(`[data-value="${c.key}"]`).textContent = c.show(state[c.key]);
    });
    inputs.forEach((input) => { input.value = String(CHOICES[input.dataset.key].indexOf(state[input.dataset.key])); });
    presets.forEach((b, i) => b.classList.toggle('is-active', Object.keys(CHOICES).every((k) => PRESETS[i][k] === state[k])));

    const real = all[lowest];
    const page = fetchTime(50 * 1024, state.rtt, real);
    q('[data-el="rate"]').textContent = rate(real);
    q('[data-el="page"]').textContent = time(page);
    q('[data-el="file"]').textContent = time(fetchTime(100e6, state.rtt, real));
    q('[data-el="note"]').innerHTML = {
      bandwidth: t('The link itself is the limit. Only here does buying more bandwidth help.'),
      window: t('The sender keeps stopping to wait for ACKs. A larger window or a closer server helps; more bandwidth does not.'),
      loss: t('Every loss makes TCP slow down. Fix the loss first; more bandwidth does not help.')
    }[lowest] + ' ' + t('Waiting for round trips makes up <b>{share}%</b> of the small page.', { share: Math.round(((3 * state.rtt) / 1000 / page) * 100) });
  }

  presets.forEach((b, i) => b.addEventListener('click', () => { Object.assign(state, PRESETS[i]); render(); }));
  inputs.forEach((input) => input.addEventListener('input', () => {
    state[input.dataset.key] = CHOICES[input.dataset.key][Number(input.value)];
    render();
  }));
  render();
  return { update() {}, duration: 0, animated: false };
}
