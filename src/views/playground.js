import { icon } from '../lib/icons.js';
import { escapeHtml } from '../lib/text.js';
import { mountScene } from '../scenes/index.js';
import { t } from '../i18n/index.js';

const SRC_IP = '192.168.1.10';
const SRC_MAC = '3A:1B:4C:5D:6E:7F';
const NAT_IP = '203.0.113.7';
const GW_MAC = '9C:3D:5E:21:0B:44';
const LOCAL_MAC = '40:8D:5C:1A:77:E2';

const PROTOCOLS = {
  TCP: { unit: t('TCP segment'), port: 443, kind: 'req', reply: t('SYN-ACK → 200 OK') },
  UDP: { unit: t('UDP datagram'), port: 443, kind: 'udp', reply: t('no reply expected (QUIC)') },
  ICMP: { unit: t('ICMP echo request'), port: null, kind: 'info', reply: t('Echo reply from the host') }
};
const DESTINATIONS = {
  web: { name: t('Web server · 93.184.216.34'), ip: '93.184.216.34', mac: t('server MAC'), label: t('Web server') },
  local: { name: t('Local NAS · 192.168.1.50'), ip: '192.168.1.50', mac: LOCAL_MAC, label: t('NAS') }
};

const NODES = [
  { id: 'laptop', type: 'laptop', at: [-240, 95], label: t('Laptop'), sub: SRC_IP },
  { id: 'switch', type: 'switch', at: [-90, 20], label: t('Switch'), sub: t('home LAN') },
  { id: 'local', type: 'server', at: [70, 95], label: t('NAS'), sub: '192.168.1.50' },
  { id: 'router', type: 'router', at: [-40, -85], label: t('Router'), sub: t('NAT · gateway') },
  { id: 'cloud', type: 'cloud', at: [140, -85], label: t('Internet'), sub: t('routers') },
  { id: 'web', type: 'server', at: [290, 25], label: t('Web server'), sub: '93.184.216.34' }
];
const LINKS = [
  { from: 'laptop', to: 'switch' }, { from: 'switch', to: 'local' }, { from: 'switch', to: 'router' },
  { from: 'router', to: 'cloud' }, { from: 'cloud', to: 'web' }
];

let root, els;
let engine = null;
let raf = 0;
let lastFrame = 0;
let clock = 0;
let timers = [];
let busy = false;
let state = { protocol: 'TCP', destination: 'web', ttl: 64 };

/* Inspector keys stay English (they are object keys, overridden via spread); renderInspector translates them. */
const gatewayMac = () => t('{mac} (gateway)', { mac: GW_MAC });

function baseInspector(dest) {
  const remote = state.destination === 'web';
  const p = PROTOCOLS[state.protocol];
  return {
    'Source IP': SRC_IP,
    'Destination IP': dest.ip,
    'Source MAC': SRC_MAC,
    'Destination MAC': remote ? gatewayMac() : dest.mac,
    'Protocol': p.port ? t('{protocol} · port {port}', { protocol: state.protocol, port: p.port }) : t('{protocol} · no ports', { protocol: state.protocol }),
    'TTL': String(state.ttl),
    'Payload': p.unit
  };
}

function planHops() {
  const dest = DESTINATIONS[state.destination];
  const p = PROTOCOLS[state.protocol];
  const remote = state.destination === 'web';
  const hops = [];
  const first = baseInspector(dest);
  hops.push({
    id: 'laptop', tone: '', label: t('Laptop'),
    text: p.port
      ? t('{unit} built — src {src}, dst {dst}, TTL {ttl}, port {port}.', { unit: p.unit, src: SRC_IP, dst: dest.ip, ttl: state.ttl, port: p.port })
      : t('{unit} built — src {src}, dst {dst}, TTL {ttl}.', { unit: p.unit, src: SRC_IP, dst: dest.ip, ttl: state.ttl }),
    inspector: first
  });

  if (!remote) {
    hops.push({
      id: 'switch', tone: '', label: t('Switch'),
      text: t('Frame forwarded only out the port leading to {mac} — the router never sees it.', { mac: dest.mac }),
      inspector: { ...first, 'Destination MAC': dest.mac }
    });
    hops.push({
      id: 'local', tone: 'ok', label: t('NAS'),
      text: t('Delivered locally. Switches do not decrement TTL — it is still {ttl}.', { ttl: state.ttl }),
      inspector: { ...first, 'Destination MAC': dest.mac, 'Note': t('arrived ✓') }
    });
    return { hops, route: ['laptop', 'switch', 'local'], ok: true, reply: p.reply };
  }

  hops.push({
    id: 'switch', tone: '', label: t('Switch'),
    text: t('Destination is off-link, so the frame goes to the gateway MAC {mac}.', { mac: GW_MAC }),
    inspector: { ...first, 'Destination MAC': gatewayMac() }
  });

  const afterRouter = state.ttl - 1;
  if (afterRouter <= 0) {
    hops.push({
      id: 'router', tone: 'error', label: t('Router · TTL expired'),
      text: t('TTL {ttl} → 0. Router drops the packet and sends an ICMP Time Exceeded message back.', { ttl: state.ttl }),
      inspector: { ...first, 'TTL': '0', 'Destination MAC': gatewayMac(), 'Note': t('dropped ✕') }
    });
    return { hops, route: ['laptop', 'switch', 'router'], ok: false, failedAt: 'router' };
  }
  hops.push({
    id: 'router', tone: '', label: t('Router'),
    text: t('TTL {ttl} → {next}. NAT rewrites source {src} → {nat}; a new Ethernet header is written for the next link.', { ttl: state.ttl, next: afterRouter, src: SRC_IP, nat: NAT_IP }),
    inspector: { ...first, 'Source IP': NAT_IP, 'Destination MAC': t('next-hop MAC'), 'TTL': String(afterRouter) }
  });

  const afterCloud = Math.max(0, state.ttl - 2);
  if (afterCloud <= 0) {
    hops.push({
      id: 'cloud', tone: 'error', label: t('Internet · TTL expired'),
      text: t('TTL {ttl} → 0 at an Internet router. Packet discarded; ICMP Time Exceeded is returned.', { ttl: afterRouter }),
      inspector: { ...first, 'Source IP': NAT_IP, 'Destination MAC': t('next-hop MAC'), 'TTL': '0', 'Note': t('dropped ✕') }
    });
    return { hops, route: ['laptop', 'switch', 'router', 'cloud'], ok: false, failedAt: 'cloud' };
  }
  hops.push({
    id: 'cloud', tone: '', label: t('Internet'),
    text: t('Routers forward the packet hop by hop toward {ip} using longest-prefix matching.', { ip: dest.ip }),
    inspector: { ...first, 'Source IP': NAT_IP, 'Destination MAC': t('next-hop MAC'), 'TTL': String(afterCloud) }
  });
  hops.push({
    id: 'web', tone: 'ok', label: t('Web server'),
    text: t('Arrived at {ip}. {reply}.', { ip: dest.ip, reply: p.reply }),
    inspector: { ...first, 'Source IP': NAT_IP, 'Destination MAC': t('server MAC'), 'TTL': String(afterCloud), 'Note': t('arrived ✓') }
  });
  return { hops, route: ['laptop', 'switch', 'router', 'cloud', 'web'], ok: true, reply: p.reply };
}

function renderInspector(fields) {
  els.inspect.innerHTML = Object.entries(fields).map(([key, value]) =>
    `<div class="inspect-row"><span>${escapeHtml(t(key))}</span><b>${escapeHtml(value)}</b></div>`).join('');
}

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function mountSceneFor(plan) {
  const p = PROTOCOLS[state.protocol];
  const flows = [{
    route: plan.route, label: state.protocol === 'ICMP' ? t('echo') : state.protocol === 'UDP' ? t('datagram') : t('SYN / GET'),
    kind: p.kind, dur: 2.5, every: 99, delay: 0.1
  }];
  if (plan.ok) {
    flows.push({ route: [...plan.route].reverse(), label: state.protocol === 'ICMP' ? t('echo reply') : state.protocol === 'UDP' ? t('UDP') : t('SYN-ACK'), kind: 'ok', dur: 2.5, every: 99, delay: 2.9 });
  } else {
    const back = [...plan.route].reverse();
    flows.push({ route: back, label: t('ICMP error'), kind: 'err', dur: 2.0, every: 99, delay: 2.9 });
  }
  engine = mountScene(els.scene, {
    type: 'topology',
    ariaLabel: t('Animated packet lab showing a packet travelling hop by hop through a small network'),
    nodes: NODES.map((n) => ({ ...n, active: plan.route.includes(n.id) })),
    links: LINKS,
    flows,
    notes: [{ at: 'router', text: t('NAT · TTL'), tone: 'accent' }, { at: 'switch', text: t('MAC forwarding'), tone: 'blue' }]
  });
}

function setStatus(text, kind) {
  els.status.textContent = text;
  els.status.dataset.state = kind;
}

function send() {
  if (busy) return;
  clearTimers();
  busy = true;
  els.send.disabled = true;
  const plan = planHops();
  els.log.innerHTML = '';
  mountSceneFor(plan);
  setStatus(t('Sending…'), 'running');
  renderInspector(plan.hops[0].inspector);

  plan.hops.forEach((hop, i) => {
    timers.push(setTimeout(() => {
      const item = document.createElement('div');
      item.className = `log-item ${hop.tone === 'ok' ? 'is-ok' : hop.tone === 'error' ? 'is-error' : ''}`;
      item.innerHTML = `<i></i><span><b>${escapeHtml(hop.label)}</b> — ${escapeHtml(hop.text)}</span>`;
      els.log.appendChild(item);
      els.log.scrollTop = els.log.scrollHeight;
      renderInspector(hop.inspector);
    }, 550 + i * 700));
  });

  const doneAt = 550 + plan.hops.length * 700 + 500;
  timers.push(setTimeout(() => {
    busy = false;
    els.send.disabled = false;
    setStatus(plan.ok ? t('Delivered') : t('Time exceeded'), plan.ok ? 'ok' : 'error');
  }, doneAt));
}

function reset() {
  clearTimers();
  busy = false;
  els.send.disabled = false;
  setStatus(t('Ready'), 'ready');
  els.log.innerHTML = `<div class="log-empty">${escapeHtml(t('Send a packet to see each hop, the changing addresses and the TTL.'))}</div>`;
  renderInspector(baseInspector(DESTINATIONS[state.destination]));
  mountSceneFor({ hops: [], route: [], ok: true });
}

function onChange(event) {
  if (event.target === els.dest) state.destination = els.dest.value;
  if (event.target === els.ttl) state.ttl = Number(els.ttl.value);
  if (!busy) reset();
}

function onClick(event) {
  const protocolBtn = event.target.closest('[data-protocol]');
  if (protocolBtn) {
    state.protocol = protocolBtn.dataset.protocol;
    els.protocol.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === protocolBtn));
    if (!busy) reset();
    return;
  }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'send') send();
  if (action === 'reset') reset();
}

function frame(ts) {
  if (!lastFrame) lastFrame = ts;
  const dt = Math.min(0.06, (ts - lastFrame) / 1000);
  lastFrame = ts;
  clock += dt;
  if (engine) engine.update(clock);
  raf = requestAnimationFrame(frame);
}

export const playgroundView = {
  mount(host) {
    root = host;
    root.innerHTML = `
      <div class="workspace workspace--page">
        <main class="page">
          <header class="page-hero">
            <span class="page-kicker">${t('Interactive playground')}</span>
            <h1>${t('Packet Lab')}</h1>
            <p class="page-lead">${t('Build a packet, choose its destination and TTL, then watch it travel hop by hop. The inspector shows exactly which addresses change — and which do not.')}</p>
          </header>
          <section class="lab">
            <div class="card lab-stage">
              <div class="lab-stage__head">
                <div><span class="encap-kicker">${t('LIVE NETWORK')}</span><h2>${t('A small network, one packet')}</h2></div>
                <span class="lab-status" data-el="status" data-state="ready">${t('Ready')}</span>
              </div>
              <div class="lab-canvas"><div class="stage__mount" data-el="scene"></div></div>
              <p class="lab-caption">${t('Tip: try TTL 1 or 2 toward the web server to see ICMP Time Exceeded. Switches never decrement TTL — only routers do.')}</p>
            </div>
            <div class="lab-side">
              <div class="card lab-controls">
                <h3>${t('Configure a packet')}</h3>
                <div class="control-field"><label for="lab-dest">${t('Destination')}</label>
                  <select id="lab-dest" data-el="dest">
                    <option value="web">${t('Web server · 93.184.216.34')}</option>
                    <option value="local">${t('Local NAS · 192.168.1.50')}</option>
                  </select>
                </div>
                <div class="control-field"><label>${t('Protocol')}</label>
                  <div class="segmented" data-el="protocol">
                    <button type="button" data-protocol="TCP" class="is-active">TCP</button>
                    <button type="button" data-protocol="UDP">UDP</button>
                    <button type="button" data-protocol="ICMP">ICMP</button>
                  </div>
                </div>
                <div class="control-field"><label for="lab-ttl">${t('Time to live')}</label>
                  <select id="lab-ttl" data-el="ttl">
                    <option value="64">${t('64 · normal')}</option>
                    <option value="16">${t('16 · short')}</option>
                    <option value="4">${t('4 · shorter')}</option>
                    <option value="2">${t('2 · expires at the Internet')}</option>
                    <option value="1">${t('1 · expires at the router')}</option>
                  </select>
                </div>
                <div class="control-actions">
                  <button type="button" class="btn-primary" data-action="send">${icon('send', { size: 15 })} ${t('Send packet')}</button>
                  <button type="button" class="btn-ghost" data-action="reset">${icon('trash', { size: 15 })} ${t('Reset')}</button>
                </div>
              </div>
              <div class="card lab-inspector"><h3>${t('Packet inspector')}</h3><div data-el="inspect"></div></div>
              <div class="card lab-log"><h3>${t('Hop log')}</h3><div class="log-list" data-el="log"><div class="log-empty">${t('Send a packet to see each hop, the changing addresses and the TTL.')}</div></div></div>
            </div>
          </section>
        </main>
      </div>`;
    els = {
      scene: root.querySelector('[data-el="scene"]'),
      status: root.querySelector('[data-el="status"]'),
      dest: root.querySelector('[data-el="dest"]'),
      ttl: root.querySelector('[data-el="ttl"]'),
      protocol: root.querySelector('[data-el="protocol"]'),
      inspect: root.querySelector('[data-el="inspect"]'),
      log: root.querySelector('[data-el="log"]'),
      send: root.querySelector('[data-action="send"]')
    };
    root.addEventListener('click', onClick);
    els.dest.addEventListener('change', onChange);
    els.ttl.addEventListener('change', onChange);
    state = { protocol: 'TCP', destination: 'web', ttl: 64 };
    reset();
    raf = requestAnimationFrame(frame);
  },
  update() {},
  destroy() {
    clearTimers();
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    engine = null;
    if (root) root.removeEventListener('click', onClick);
    root = null;
    els = null;
  }
};