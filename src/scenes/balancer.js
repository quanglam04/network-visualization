import { t } from '../i18n/index.js';

/* Interactive load balancer: break servers, change the method and the load, and watch the requests. */

const SLOTS = 4; // requests one server works on at the same time
const SERVERS = [{ name: 'A', seconds: 1 }, { name: 'B', seconds: 1 }, { name: 'C', seconds: 2.5 }];
const CHECK_SECONDS = 2; // time until the health check notices a change
const RATES = [2, 4, 6, 8];
const STEP = 0.05;
const RECENT = 20;

/** The simulation, without any drawing. Times are in seconds. */
export class Cluster {
  constructor(method = 'round', rate = 4) {
    this.method = method;
    this.rate = rate;
    this.time = 0;
    this.nextArrival = 0;
    this.turn = 0;
    this.errors = 0;
    this.recent = []; // response times of the latest answers
    this.servers = SERVERS.map((s) => ({ ...s, up: true, listed: true, changed: 0, active: [], queue: [], served: 0, errors: 0 }));
  }

  toggle(i) {
    const s = this.servers[i];
    s.up = !s.up;
    s.changed = this.time;
    if (!s.up) {
      this.fail(s, s.active.length + s.queue.length);
      s.active = [];
      s.queue = [];
    }
  }

  fail(server, count) {
    server.errors += count;
    this.errors += count;
  }

  /** The balancer only knows what the last health check said (`listed`). */
  choose() {
    const listed = this.servers.filter((s) => s.listed);
    if (!listed.length) return null;
    if (this.method === 'least') {
      const busy = (s) => s.active.length + s.queue.length;
      return listed.reduce((a, b) => (busy(b) < busy(a) ? b : a));
    }
    this.turn += 1;
    return listed[this.turn % listed.length];
  }

  step(dt = STEP) {
    this.time += dt;
    for (const s of this.servers) {
      if (s.listed !== s.up && this.time - s.changed >= CHECK_SECONDS) s.listed = s.up;
      s.active = s.active.filter((r) => {
        if (this.time - r.started < s.seconds) return true;
        s.served += 1;
        this.recent.push(this.time - r.arrived);
        if (this.recent.length > RECENT) this.recent.shift();
        return false;
      });
    }
    while (this.time >= this.nextArrival) {
      this.nextArrival += 1 / this.rate;
      const target = this.choose();
      if (!target) this.errors += 1;
      else if (!target.up) this.fail(target, 1);
      else target.queue.push({ arrived: this.time });
    }
    for (const s of this.servers) {
      while (s.up && s.queue.length && s.active.length < SLOTS) s.active.push({ ...s.queue.shift(), started: this.time });
    }
  }

  run(seconds) {
    for (let i = Math.round(seconds / STEP); i > 0; i--) this.step();
    return this;
  }

  get average() {
    return this.recent.length ? this.recent.reduce((a, b) => a + b, 0) / this.recent.length : 0;
  }
}

export function mountBalancer(container) {
  let cluster = new Cluster().run(5);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab lb-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · LOAD BALANCER')}</span>
        <h3>${t('Break a server and see what happens')}</h3>
      </div>
      <div class="subnet-presets" role="group" aria-label="${t('How the next server is chosen')}">
        <button type="button" data-method="round">${t('In turn')}</button>
        <button type="button" data-method="least">${t('Least busy')}</button>
      </div>
    </div>
    <div class="lb-servers">
      ${SERVERS.map((s, i) => `<div class="lb-server" data-server="${i}">
        <div class="lb-server__head"><b>${t('Server {name}', { name: s.name })}</b><small>${s.seconds > 1 ? t('older, 2.5 times slower') : t('1 second per request')}</small></div>
        <div class="lb-slots">${'<i><b></b></i>'.repeat(SLOTS)}</div>
        <div class="lb-server__info"><span data-el="queue"></span><span data-el="served"></span></div>
        <div class="lb-server__foot"><span data-el="status"></span><button type="button" data-toggle="${i}"></button></div>
      </div>`).join('')}
    </div>
    <div class="subnet-controls">
      <label class="graph-label" for="lb-rate">${t('Load')} <b data-el="rate"></b></label>
      <input id="lb-rate" type="range" min="0" max="${RATES.length - 1}" step="1" data-el="range">
    </div>
    <div class="subnet-results">
      <div class="subnet-result subnet-result--accent"><span>${t('Response time, latest 20')}</span><b data-el="average"></b></div>
      <div class="subnet-result"><span>${t('Waiting in queues')}</span><b data-el="waiting"></b></div>
      <div class="subnet-result"><span>${t('Failed requests')}</span><b data-el="errors"></b></div>
    </div>
    <p class="subnet-note" aria-live="polite"></p>
  </div></div>`;

  const q = (name) => container.querySelector(`[data-el="${name}"]`);
  const cards = [...container.querySelectorAll('.lb-server')].map((el) => ({
    el, cells: [...el.querySelectorAll('.lb-slots b')], button: el.querySelector('button'),
    ...Object.fromEntries(['queue', 'served', 'status'].map((k) => [k, el.querySelector(`[data-el="${k}"]`)]))
  }));
  const methods = [...container.querySelectorAll('[data-method]')];
  const note = container.querySelector('.subnet-note');
  const set = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  function advice(waiting) {
    const s = cluster.servers;
    if (s.every((x) => !x.up)) return t('Every server is down. No balancer can help now.');
    if (s.some((x) => x.listed && !x.up)) return t('The balancer has not noticed yet: some requests still go to the broken server.');
    if (s.some((x) => !x.listed && x.up)) return t('The server is back. After a successful health check it gets requests again.');
    const capacity = s.reduce((sum, x) => sum + (x.up ? SLOTS / x.seconds : 0), 0);
    if (waiting > 8 && cluster.method === 'round' && capacity >= cluster.rate) return t('Server C gets as many requests as the others, but is too slow for them. Try “Least busy”.');
    if (waiting > 8) return t('More arrives than the servers can handle. Only more servers, or less load, will help.');
    if (s.some((x) => !x.up)) return t('The health check has removed the broken server. The others carry on, and visitors notice nothing.');
    return t('All servers are healthy. Break one!');
  }

  function draw() {
    let waiting = 0;
    cluster.servers.forEach((s, i) => {
      const card = cards[i];
      waiting += s.queue.length;
      card.el.dataset.state = s.up ? (s.listed ? 'up' : 'returning') : (s.listed ? 'broken' : 'removed');
      set(card.status, { up: t('healthy'), returning: t('being checked…'), broken: t('broken, unnoticed!'), removed: t('taken out') }[card.el.dataset.state]);
      set(card.queue, t('queue: {n}', { n: s.queue.length }));
      set(card.served, t('done: {n}', { n: s.served }));
      set(card.button, s.up ? t('Break') : t('Repair'));
      card.cells.forEach((cell, k) => {
        const r = s.active[k];
        cell.style.transform = `scaleX(${r ? Math.min(1, 0.08 + (0.92 * (cluster.time - r.started)) / s.seconds) : 0})`;
      });
    });
    methods.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.method === cluster.method);
      b.setAttribute('aria-pressed', String(b.dataset.method === cluster.method));
    });
    set(q('rate'), t('{n} requests per second', { n: cluster.rate }));
    q('range').value = String(RATES.indexOf(cluster.rate));
    set(q('average'), `${cluster.average.toFixed(1)} s`);
    set(q('waiting'), String(waiting));
    set(q('errors'), String(cluster.errors));
    set(note, advice(waiting));
  }

  function changed() {
    // Without a running animation, jump to the outcome of the change.
    if (reduced) cluster.run(10);
    draw();
  }
  container.querySelector('.lb-lab').addEventListener('click', (event) => {
    const { toggle, method } = event.target.dataset;
    if (toggle != null) cluster.toggle(Number(toggle));
    else if (method) cluster.method = method;
    else return;
    changed();
  });
  q('range').addEventListener('input', (event) => {
    cluster.rate = RATES[Number(event.target.value)];
    cluster.nextArrival = Math.min(cluster.nextArrival, cluster.time + 1 / cluster.rate);
    changed();
  });

  draw();
  let last = null;
  return {
    duration: 0,
    update(time) {
      if (last != null && time < last) cluster = new Cluster(cluster.method, cluster.rate).run(5); // replay
      else if (last != null) for (let left = Math.min(0.5, time - last) + (cluster.rest || 0); ; left -= STEP) {
        if (left < STEP) { cluster.rest = left; break; }
        cluster.step();
      }
      last = time;
      draw();
    }
  };
}
