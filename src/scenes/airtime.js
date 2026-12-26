import { t } from '../i18n/index.js';

/*
 * Interactive Wi-Fi room: only one device can send at a time, so everyone shares the airtime.
 * Every device always has data to send. A turn carries the same amount of data for everyone, plus a
 * fixed time for listening, waiting and the acknowledgement.
 */

const PLACES = {
  near: { label: t('near'), mbps: 600, radius: 48 },
  middle: { label: t('next room'), mbps: 200, radius: 88 },
  far: { label: t('far away'), mbps: 20, radius: 128 }
};
const TURN_BITS = 30000 * 8;
const OVERHEAD_MS = 0.15;
const NEIGHBOUR_SHARE = 0.4; // airtime taken by a busy network on the same channel
const MAX_DEVICES = 7;

const turnMs = (place) => TURN_BITS / (PLACES[place].mbps * 1000) + OVERHEAD_MS;

/** For every device its share of the airtime (0 to 1) and its real speed in Mbps. */
export function shareAirtime(places, fair, neighbour) {
  const available = neighbour ? 1 - NEIGHBOUR_SHARE : 1;
  const round = places.reduce((sum, p) => sum + turnMs(p), 0);
  return places.map((p) => {
    const share = available * (fair ? 1 / places.length : turnMs(p) / round);
    return { share, mbps: (share * TURN_BITS) / turnMs(p) / 1000 };
  });
}

const CYCLE = 4; // seconds in which everybody has had a turn on screen

export function mountAirtime(container) {
  let devices, fair, neighbour, shares, nextId;
  let talker = -2;

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab air-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · ONE ROOM, ONE CHANNEL')}</span>
        <h3>${t('Everyone shares the same air')}</h3>
      </div>
      <div class="subnet-presets" role="group" aria-label="${t('How the access point shares the time')}">
        <button type="button" data-fair="0">${t('Equal turns')}</button>
        <button type="button" data-fair="1">${t('Equal time')}</button>
      </div>
    </div>
    <div class="air-grid">
      <div class="graph-card"><svg viewBox="-150 -150 300 300" role="img" aria-label="${t('Devices around an access point; the one sending is highlighted')}">
        ${Object.values(PLACES).map((p) => `<circle class="air-ring" r="${p.radius}"/>`).join('')}
        <g data-el="map"></g>
        <circle class="air-ap" r="17"/><path class="air-waves" d="M-8 -2a11 11 0 0 1 16 0M-4.5 2.5a6 6 0 0 1 9 0"/><circle class="air-dot" cy="6.5" r="1.8"/>
      </svg></div>
      <div>
        <div class="air-rows" data-el="rows"></div>
        <div class="air-add"><span>${t('Add a device:')}</span>${Object.entries(PLACES).map(([id, p]) => `<button type="button" data-add="${id}">+ ${p.label}</button>`).join('')}</div>
        <label class="air-neighbour"><input type="checkbox" data-el="neighbour"> ${t('A neighbour’s busy Wi-Fi on the same channel')}</label>
      </div>
    </div>
    <div class="subnet-results">
      <div class="subnet-result subnet-result--accent"><span>${t('All devices together')}</span><b data-el="total"></b></div>
      <div class="subnet-result"><span>${t('Fastest device')}</span><b data-el="fastest"></b></div>
      <div class="subnet-result"><span>${t('Slowest device')}</span><b data-el="slowest"></b></div>
    </div>
    <p class="subnet-note" aria-live="polite"></p>
  </div></div>`;

  const lab = container.querySelector('.air-lab');
  const el = Object.fromEntries([...lab.querySelectorAll('[data-el]')].map((n) => [n.dataset.el, n]));
  const speed = (mbps) => `${mbps >= 10 ? Math.round(mbps) : mbps.toFixed(1)} Mbps`;

  const add = (place) => { devices.push({ id: nextId, place }); nextId += 1; };
  devices = []; nextId = 1; fair = false; neighbour = false;
  add('near'); add('near');

  function advice() {
    const has = (place) => devices.some((d) => d.place === place);
    if (!devices.length) return t('An empty room. Add a device.');
    if (neighbour) return t('The neighbour’s network must be waited for as well. On another channel this time would be free.');
    if (has('far') && has('near') && !fair) return t('The far device needs much longer for the same data, and everyone waits for it. Try “Equal time”.');
    if (has('far') && has('near')) return t('Now the far device can only slow itself down. The near ones keep their share.');
    if (has('far')) return t('A weak signal means slow, robust coding: the same data takes more than 20 times as long.');
    if (devices.length > 1) return t('No collisions, no errors, and still each device gets only part of the speed.');
    return t('Alone in the room: even so, waiting and acknowledgements cost part of the {mbps} Mbps.', { mbps: PLACES[devices[0].place].mbps });
  }

  function render() {
    shares = shareAirtime(devices.map((d) => d.place), fair, neighbour);
    const position = (i) => {
      const angle = (i / devices.length) * 2 * Math.PI - Math.PI / 2;
      const r = PLACES[devices[i].place].radius;
      return [r * Math.cos(angle), r * Math.sin(angle)].map((v) => v.toFixed(1));
    };
    el.map.innerHTML = devices.map((d, i) => {
      const [x, y] = position(i);
      return `<g class="air-device" data-i="${i}"><line x1="0" y1="0" x2="${x}" y2="${y}"/><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${Number(y) + 4.5}">${d.id}</text></g>`;
    }).join('');
    el.rows.innerHTML = devices.map((d, i) => `<div class="air-row" data-i="${i}">
        <b>${d.id}</b><span>${PLACES[d.place].label}</span>
        <span class="air-row__track" title="${t('{n}% of the airtime', { n: Math.round(shares[i].share * 100) })}"><i style="width:${shares[i].share * 100}%"></i></span>
        <span class="air-row__speed">${speed(shares[i].mbps)}</span>
        <button type="button" data-remove="${d.id}" aria-label="${t('Remove device {n}', { n: d.id })}">×</button></div>`).join('')
      + (neighbour ? `<div class="air-row air-row--other" data-i="-1"><b>·</b><span>${t('neighbour')}</span><span class="air-row__track"><i style="width:${NEIGHBOUR_SHARE * 100}%"></i></span><span></span><span></span></div>` : '')
      + `<p class="air-legend">${t('Bars show the share of the airtime, numbers the real speed.')}</p>`;
    lab.querySelectorAll('[data-fair]').forEach((b) => {
      const on = (b.dataset.fair === '1') === fair;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    lab.querySelectorAll('[data-add]').forEach((b) => { b.disabled = devices.length >= MAX_DEVICES; });
    const speeds = shares.map((s) => s.mbps);
    el.total.textContent = speed(speeds.reduce((a, b) => a + b, 0));
    el.fastest.textContent = speeds.length ? speed(Math.max(...speeds)) : '–';
    el.slowest.textContent = speeds.length ? speed(Math.min(...speeds)) : '–';
    lab.querySelector('.subnet-note').textContent = advice();
    talker = -2;
  }

  lab.addEventListener('click', (event) => {
    const { add: place, remove, fair: mode } = event.target.dataset;
    if (place) add(place);
    else if (remove) devices = devices.filter((d) => d.id !== Number(remove));
    else if (mode) fair = mode === '1';
    else return;
    render();
    show(0);
  });
  el.neighbour.addEventListener('change', () => { neighbour = el.neighbour.checked; render(); show(0); });

  /** Highlight whoever is sending: turns on screen last as long as their share of the airtime. */
  function show(time) {
    let rest = (time % CYCLE) / CYCLE;
    let now = -1;
    for (let i = 0; i < shares.length; i++) {
      if (rest < shares[i].share) { now = i; break; }
      rest -= shares[i].share;
    }
    if (now === talker) return;
    talker = now;
    lab.querySelectorAll('[data-i]').forEach((n) => n.classList.toggle('is-talking', Number(n.dataset.i) === now));
  }

  render();
  show(0);
  return { update: show, duration: CYCLE };
}
