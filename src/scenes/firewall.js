import { icon } from '../lib/icons.js';
import { t } from '../i18n/index.js';

/* Interactive firewall: switch rules on and off, reorder them, and see which packets pass. */

const RULES = {
  replies: { allow: true, on: true, text: t('Replies to connections we opened'), match: (p) => p.reply },
  web: { allow: true, on: true, text: t('Anyone → web server, port 443'), match: (p) => p.port === 443 && !p.reply },
  ssh: { allow: true, on: true, text: t('Office → SSH, port 22'), match: (p) => p.port === 22 && p.office },
  open: { allow: true, on: false, text: t('Everything (just for testing…)'), match: () => true },
  deny: { allow: false, on: true, text: t('Everything'), match: () => true }
};
const ORDER = ['replies', 'web', 'ssh', 'open', 'deny'];
/* `wanted`: whether the packet should pass in a sensible setup */
const PACKETS = [
  { name: t('Visitor → website'), detail: 'TCP :443', port: 443, wanted: true },
  { name: t('Admin in the office → SSH'), detail: 'TCP :22', port: 22, office: true, wanted: true },
  { name: t('Reply to our update download'), detail: 'TCP :50112', port: 50112, reply: true, wanted: true },
  { name: t('Stranger → SSH'), detail: 'TCP :22', port: 22, wanted: false },
  { name: t('Stranger → database'), detail: 'TCP :5432', port: 5432, wanted: false }
];

/** The first active rule that matches decides. Without any match the packet is dropped. */
export function decide(packet, order, active) {
  const id = order.find((rule) => active[rule] && RULES[rule].match(packet)) || null;
  return { rule: id, allow: id ? RULES[id].allow : false };
}

export function mountFirewall(container) {
  let order, active;
  const reset = () => {
    order = [...ORDER];
    active = Object.fromEntries(ORDER.map((id) => [id, RULES[id].on]));
  };
  reset();

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab fw-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · FIREWALL RULES')}</span>
        <h3>${t('The first matching rule decides')}</h3>
      </div>
      <div class="subnet-presets"><button type="button" data-reset>${t('Start over')}</button></div>
    </div>
    <div class="fw-grid">
      <div><h4>${t('Rules, from top to bottom')}</h4><ol class="fw-rules"></ol></div>
      <div><h4>${t('Arriving packets')}</h4><ul class="fw-packets"></ul></div>
    </div>
    <p class="subnet-note" aria-live="polite"></p>
  </div></div>`;
  const rules = container.querySelector('.fw-rules');
  const packets = container.querySelector('.fw-packets');
  const note = container.querySelector('.subnet-note');

  function render() {
    const results = PACKETS.map((p) => decide(p, order, active));
    rules.innerHTML = order.map((id, i) => {
      const rule = RULES[id];
      return `<li class="${active[id] ? '' : 'is-off'}" data-allow="${rule.allow}">
        <label><input type="checkbox" data-toggle="${id}" ${active[id] ? 'checked' : ''}><span><b>${rule.allow ? t('allow') : t('deny')}</b> ${rule.text}</span></label>
        <span class="fw-move">
          <button type="button" data-move="${id}" data-by="-1" ${i === 0 ? 'disabled' : ''} aria-label="${t('Move up: {rule}', { rule: rule.text })}">↑</button>
          <button type="button" data-move="${id}" data-by="1" ${i === order.length - 1 ? 'disabled' : ''} aria-label="${t('Move down: {rule}', { rule: rule.text })}">↓</button>
        </span></li>`;
    }).join('');
    packets.innerHTML = PACKETS.map((p, i) => {
      const { rule, allow } = results[i];
      const why = rule ? t('rule {n}: {rule}', { n: order.indexOf(rule) + 1, rule: RULES[rule].text }) : t('no rule matches');
      return `<li data-pass="${allow}" class="${allow === p.wanted ? '' : 'is-wrong'}">
        <span class="fw-verdict">${icon(allow ? 'check' : 'x', { size: 13, stroke: 3 })}</span>
        <span><b>${p.name}</b> <code>${p.detail}</code><small>${allow ? t('passes') : t('dropped')} · ${why}</small></span></li>`;
    }).join('');

    const intruders = PACKETS.filter((p, i) => !p.wanted && results[i].allow).length;
    const blocked = PACKETS.filter((p, i) => p.wanted && !results[i].allow).length;
    note.textContent = intruders && blocked ? t('Two problems at once: strangers get in, and wanted traffic is blocked.')
      : intruders ? t('Careful: strangers get in ({n} of 2).', { n: intruders })
        : blocked ? t('Safe but broken: wanted traffic is blocked ({n} of 3).', { n: blocked })
          : t('Well done: everything needed passes, and strangers stay outside.');
    note.dataset.state = intruders || blocked ? 'bad' : 'good';
  }

  container.querySelector('.fw-lab').addEventListener('click', (event) => {
    if (event.target.closest('[data-reset]')) { reset(); render(); return; }
    const move = event.target.closest('[data-move]');
    if (!move) return;
    const { move: id, by } = move.dataset;
    const from = order.indexOf(id);
    order.splice(from, 1);
    order.splice(from + Number(by), 0, id);
    render();
    // Keep the keyboard focus on the rule that was moved.
    const buttons = [...rules.querySelectorAll(`[data-move="${id}"]`)];
    (buttons.find((b) => b.dataset.by === by && !b.disabled) || buttons.find((b) => !b.disabled))?.focus();
  });
  rules.addEventListener('change', (event) => {
    const id = event.target.dataset.toggle;
    active[id] = event.target.checked;
    render();
    rules.querySelector(`[data-toggle="${id}"]`).focus();
  });

  render();
  return { update() {}, duration: 0, animated: false };
}
