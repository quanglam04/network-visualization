import { t } from '../i18n/index.js';

/*
 * Interactive race: HTTP/1.1, HTTP/2 and HTTP/3 load the same files over the same link.
 *
 * Deliberately simple model, stated below the picture: the link always sends at full speed (no slow
 * start), every file has the same size, and a lost packet arrives one round trip later. All three
 * versions lose the same packets, so they differ only in how they use the connection.
 */

const PACKETS = 15; // per file, about 18 KB
const PACKET_MS = 0.48; // 1200 bytes at 20 Mbps
const H1_CONNECTIONS = 6; // what browsers open per site

const CHOICES = { rtt: [10, 20, 50, 100, 200, 300], loss: [0, 0.5, 1, 2, 5], files: [6, 12, 24] };
const PRESETS = [
  { label: t('Fibre, nearby'), rtt: 10, loss: 0, files: 24 },
  { label: t('Far away'), rtt: 200, loss: 0, files: 24 },
  { label: t('Moving train'), rtt: 100, loss: 2, files: 24 }
];

/** The same packets get lost for every version: a fixed pseudo-random sequence. */
function lossPattern(percent) {
  let seed = 11;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 < percent / 100;
  };
}

/** For every file, the times in ms at which its packets become usable, in ascending order. */
export function simulate(version, { rtt, loss, files }) {
  const isLost = lossPattern(loss);
  const arrival = (sent) => sent + rtt / 2 + (isLost() ? rtt : 0);
  const done = Array.from({ length: files }, () => []);

  if (version !== 1) {
    // TCP and TLS take two round trips, QUIC does both in one. Then all requests leave at once.
    const start = (version === 2 ? 2 : 1) * rtt + rtt / 2;
    let connection = 0; // when everything sent so far has arrived
    const stream = Array(files).fill(0);
    for (let k = 0; k < files * PACKETS; k++) {
      const file = k % files; // packets of all files take turns
      const at = arrival(start + k * PACKET_MS);
      connection = Math.max(connection, at);
      stream[file] = Math.max(stream[file], at);
      // TCP hands over bytes strictly in order; QUIC only keeps the order within one file.
      done[file].push(version === 2 ? connection : stream[file]);
    }
    return done;
  }

  // HTTP/1.1: several connections, one file at a time on each.
  let next = 0;
  let clock = 0;
  const take = (time) => (next < files ? { file: next++, left: PACKETS, ready: time + rtt / 2, last: 0 } : null);
  const connections = Array.from({ length: Math.min(H1_CONNECTIONS, files) }, () => take(2 * rtt));
  let turn = 0;
  while (connections.some(Boolean)) {
    const open = connections.filter(Boolean);
    clock = Math.max(clock, Math.min(...open.map((c) => c.ready)));
    while (!connections[turn] || connections[turn].ready > clock) turn = (turn + 1) % connections.length;
    const c = connections[turn];
    c.last = Math.max(c.last, arrival(clock));
    done[c.file].push(c.last);
    clock += PACKET_MS;
    if (--c.left === 0) connections[turn] = take(c.last); // ask for the next file only now
    turn = (turn + 1) % connections.length;
  }
  return done;
}

const lastOf = (list) => list[list.length - 1];
export const finish = (files) => Math.max(...files.map(lastOf));
/** When half of the files are complete, which is when a page starts to look usable. */
export const halfway = (files) => files.map(lastOf).sort((a, b) => a - b)[Math.ceil(files.length / 2) - 1];

const RACE_SECONDS = 7; // the slowest version takes this long on screen
const HOLD = 3;

export function mountHttpRace(container, scene = {}) {
  const state = { ...PRESETS[scene.preset ?? 0] };
  const names = { 1: 'HTTP/1.1', 2: 'HTTP/2', 3: 'HTTP/3' };
  const how = { 1: t('6 connections, one file each'), 2: t('1 TCP connection, all files'), 3: t('1 QUIC connection, all files') };
  const controls = [
    { key: 'rtt', label: t('Round trip'), show: (v) => `${v} ms` },
    { key: 'loss', label: t('Packet loss'), show: (v) => `${v}%` },
    { key: 'files', label: t('Files on the page'), show: String }
  ];

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab race-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · THE SAME PAGE, THREE TIMES')}</span>
        <h3>${t('Which version finishes first?')}</h3>
      </div>
      <div class="subnet-presets" role="group" aria-label="${t('Example connections')}">
        ${PRESETS.map((p, i) => `<button type="button" data-preset="${i}">${p.label}</button>`).join('')}
      </div>
    </div>
    ${[1, 2, 3].map((v) => `<div class="race-lane" data-lane="${v}">
      <div class="race-lane__name"><b>${names[v]}</b><small>${how[v]}</small></div>
      <div class="race-files"></div>
      <div class="race-lane__state"><b></b><small></small></div>
    </div>`).join('')}
    <div class="graph-controls race-controls">
      ${controls.map((c) => `<label class="graph-control"><span>${c.label} <b data-value="${c.key}"></b></span>
        <input type="range" min="0" max="${CHOICES[c.key].length - 1}" step="1" data-key="${c.key}"></label>`).join('')}
    </div>
    <p class="subnet-note" aria-live="polite"></p>
    <p class="race-model">${t('Simplified: 20 Mbps, files of 18 KB, no slow start. Real differences are often smaller.')}</p>
  </div></div>`;

  const q = (sel) => container.querySelector(sel);
  const inputs = [...container.querySelectorAll('[data-key]')];
  const presets = [...container.querySelectorAll('[data-preset]')];
  const lanes = [1, 2, 3].map((version) => {
    const el = q(`[data-lane="${version}"]`);
    return { version, el, box: el.querySelector('.race-files'), state: el.querySelector('.race-lane__state b'), sub: el.querySelector('.race-lane__state small') };
  });
  let clock = 0;
  let start = 0;
  let slowest = 1;

  function verdict() {
    const [h1, h2] = lanes.map((l) => l.total);
    const [, half2, half3] = lanes.map((l) => l.half);
    // One round trip of the difference is only the faster start of QUIC.
    if (state.loss && half2 - half3 > state.rtt * 1.3) return t('A lost packet holds up every file in HTTP/2, but only one in HTTP/3: compare when half of the files are ready.');
    if (h1 > h2 * 1.3) return t('HTTP/1.1 loses time because each connection must finish a file before it asks for the next.');
    if (state.rtt <= 20) return t('On a short, clean path the version hardly matters.');
    return t('With few files, HTTP/1.1 keeps up. HTTP/3 still saves one round trip at the start.');
  }

  function setup() {
    for (const lane of lanes) {
      lane.files = simulate(lane.version, state);
      lane.total = finish(lane.files);
      lane.half = halfway(lane.files);
      lane.all = lane.files.flat().sort((a, b) => a - b);
      lane.box.innerHTML = lane.files.map(() => '<i><b></b></i>').join('');
      lane.cells = [...lane.box.querySelectorAll('b')];
    }
    slowest = Math.max(...lanes.map((l) => l.total));
    const best = Math.min(...lanes.map((l) => l.total));
    lanes.forEach((l) => { l.best = l.total === best; });
    controls.forEach((c) => { q(`[data-value="${c.key}"]`).textContent = c.show(state[c.key]); });
    inputs.forEach((i) => { i.value = String(CHOICES[i.dataset.key].indexOf(state[i.dataset.key])); });
    presets.forEach((b, i) => b.classList.toggle('is-active', Object.keys(CHOICES).every((k) => PRESETS[i][k] === state[k])));
    q('.subnet-note').textContent = verdict();
  }

  function draw() {
    const now = Math.max(0, ((clock - start) / RACE_SECONDS) * slowest);
    for (const lane of lanes) {
      lane.files.forEach((times, i) => {
        const got = times.filter((time) => time <= now).length;
        lane.cells[i].style.transform = `scaleY(${got / PACKETS})`;
      });
      const got = lane.all.filter((time) => time <= now).length;
      const finished = got === lane.all.length;
      const last = got ? lane.all[got - 1] : 0;
      let text, kind;
      if (finished) { text = `${Math.round(lane.total)} ms`; kind = 'done'; }
      else if (!got) { text = t('connecting…'); kind = 'wait'; }
      else if (lane.all[got] - last > state.rtt * 0.4) { text = t('waiting…'); kind = 'wait'; }
      else { text = t('loading…'); kind = 'load'; }
      if (lane.state.textContent !== text) lane.state.textContent = text;
      const files = lane.files.filter((f) => f[PACKETS - 1] <= now).length;
      const sub = finished ? t('half ready: {ms} ms', { ms: Math.round(lane.half) }) : t('{n} of {total} files', { n: files, total: state.files });
      if (lane.sub.textContent !== sub) lane.sub.textContent = sub;
      lane.el.dataset.state = kind;
      lane.el.classList.toggle('is-best', finished && lane.best);
    }
  }

  function change(next) {
    Object.assign(state, next);
    start = clock;
    setup();
    // Without a running animation, show the result straight away.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) start = clock - RACE_SECONDS - 0.1;
    draw();
  }
  presets.forEach((b, i) => b.addEventListener('click', () => change({ ...PRESETS[i] })));
  inputs.forEach((i) => i.addEventListener('input', () => change({ [i.dataset.key]: CHOICES[i.dataset.key][Number(i.value)] })));

  const duration = RACE_SECONDS + HOLD;
  setup();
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
