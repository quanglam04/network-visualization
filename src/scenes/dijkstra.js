import { t } from '../i18n/index.js';

/* Interactive Dijkstra: step through the algorithm, cut links or change their cost, watch the routes. */

const START = 'A';
const POSITIONS = { A: [52, 170], B: [185, 58], C: [185, 282], D: [320, 170], E: [455, 58], F: [455, 282], G: [588, 170] };
const LINKS = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['B', 'E', 5], ['D', 'E', 2], ['C', 'F', 10], ['D', 'F', 3], ['E', 'G', 5], ['F', 'G', 3]];
const MAX_COST = 20;

/**
 * Every stage of the algorithm as a list of snapshots. In each one, `done` are the routers whose cost
 * is final, `cost` and `via` what is known so far, and `changes` what the latest router improved.
 */
export function trace(links, start = START, names = Object.keys(POSITIONS)) {
  const neighbours = Object.fromEntries(names.map((n) => [n, []]));
  for (const { a, b, cost, cut } of links) {
    if (cut) continue;
    neighbours[a].push([b, cost]);
    neighbours[b].push([a, cost]);
  }
  const cost = { [start]: 0 };
  const via = {};
  const done = [];
  const stages = [{ current: null, done: [], cost: { ...cost }, via: {}, changes: [] }];
  for (;;) {
    const open = names.filter((n) => n in cost && !done.includes(n));
    if (!open.length) return stages;
    const current = open.reduce((a, b) => (cost[b] < cost[a] ? b : a));
    done.push(current);
    const changes = [];
    for (const [next, step] of neighbours[current]) {
      const total = cost[current] + step;
      if (done.includes(next) || total >= (cost[next] ?? Infinity)) continue;
      changes.push({ to: next, from: cost[next], cost: total });
      cost[next] = total;
      via[next] = current;
    }
    stages.push({ current, done: [...done], cost: { ...cost }, via: { ...via }, changes });
  }
}

/** The routers from the start to `target`, or an empty list if it cannot be reached. */
export function pathTo(target, { cost, via }, start = START) {
  if (!(target in cost)) return [];
  const path = [target];
  while (path[0] !== start) path.unshift(via[path[0]]);
  return path;
}

export function mountDijkstra(container) {
  let links, stages, at, target, selected;

  container.innerHTML = `<div class="scene-html"><div class="subnet-lab graph-lab dj-lab">
    <div class="subnet-head">
      <div>
        <span class="encap-kicker">${t('INTERACTIVE · DIJKSTRA’S ALGORITHM')}</span>
        <h3>${t('Router A works out its routes')}</h3>
      </div>
      <div class="subnet-presets"><button type="button" data-do="reset">${t('Start over')}</button></div>
    </div>
    <div class="dj-grid">
      <div class="graph-card">
        <svg viewBox="0 0 640 340" role="group" aria-label="${t('Map of seven routers and the links between them')}"><g data-el="links"></g><g data-el="nodes"></g></svg>
        <div class="dj-edit" data-el="edit"></div>
      </div>
      <table class="dj-table"><thead><tr><th>${t('To')}</th><th>${t('Cost')}</th><th>${t('Path')}</th></tr></thead><tbody></tbody></table>
    </div>
    <div class="dj-bar">
      <button type="button" class="dj-next" data-do="next"></button>
      <button type="button" data-do="back">${t('Back')}</button>
      <button type="button" data-do="end">${t('Run to the end')}</button>
      <span data-el="count"></span>
    </div>
    <p class="subnet-note" aria-live="polite"></p>
  </div></div>`;

  const lab = container.querySelector('.dj-lab');
  const el = Object.fromEntries([...lab.querySelectorAll('[data-el]')].map((n) => [n.dataset.el, n]));
  const body = lab.querySelector('tbody');
  const note = lab.querySelector('.subnet-note');
  const button = (name) => lab.querySelector(`[data-do="${name}"]`);

  function reset() {
    links = LINKS.map(([a, b, cost]) => ({ a, b, cost, cut: false }));
    stages = trace(links);
    at = 0;
    target = 'G';
    selected = null;
  }

  /** After a change to the map: a finished table is worked out again at once, as real routers do. */
  function recompute() {
    const finished = at === stages.length - 1;
    stages = trace(links);
    at = finished ? stages.length - 1 : 0;
  }

  function explain(stage) {
    const names = Object.keys(POSITIONS);
    if (at === 0) return t('Router A only knows itself, at cost 0. Everything else is still unknown.');
    if (at === stages.length - 1) {
      const lost = names.filter((n) => !(n in stage.cost));
      const path = pathTo(target, stage);
      const route = path.length > 1 ? t('To {to}, A sends packets to {next}: {path}, cost {cost}.', { to: target, next: path[1], path: path.join(' → '), cost: stage.cost[target] })
        : target === START ? t('Router A itself. Choose another router on the map.') : t('No route to {to}: every way there is cut.', { to: target });
      return `${lost.length ? t('Finished, but {names} cannot be reached.', { names: lost.join(', ') }) : t('Finished: all costs are final.')} ${route}`;
    }
    const what = stage.changes.map((c) => (c.from == null ? t('{to} found at cost {cost}', { to: c.to, cost: c.cost })
      : t('{to} improves from {from} to {cost}', { to: c.to, from: c.from, cost: c.cost })));
    return `${t('{name} has the lowest open cost ({cost}), so it is final now.', { name: stage.current, cost: stage.cost[stage.current] })} ${what.length ? t('Looking through it: {changes}.', { changes: what.join('; ') }) : t('It offers no better way to anyone.')}`;
  }

  function render() {
    const stage = stages[at];
    const finished = at === stages.length - 1;
    const path = finished ? pathTo(target, stage) : [];
    const onPath = (a, b) => path.some((n, i) => (n === a && path[i + 1] === b) || (n === b && path[i + 1] === a));
    const inTree = (a, b) => (stage.via[a] === b || stage.via[b] === a);

    el.links.innerHTML = links.map((l, i) => {
      const [[x1, y1], [x2, y2]] = [POSITIONS[l.a], POSITIONS[l.b]];
      const state = l.cut ? 'cut' : onPath(l.a, l.b) ? 'path' : inTree(l.a, l.b) ? 'tree' : '';
      const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
      return `<g class="dj-link ${i === selected ? 'is-selected' : ''}" data-link="${i}" data-state="${state}" role="button" tabindex="0" aria-pressed="${i === selected}"
        aria-label="${l.cut ? t('Link {a}–{b}, cut', { a: l.a, b: l.b }) : t('Link {a}–{b}, cost {cost}', { a: l.a, b: l.b, cost: l.cost })}">
        <line class="dj-hit" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line class="dj-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>
        <circle cx="${mx}" cy="${my}" r="14"/><text x="${mx}" y="${my + 4.5}">${l.cut ? '✕' : l.cost}</text></g>`;
    }).join('');
    el.nodes.innerHTML = Object.entries(POSITIONS).map(([name, [x, y]]) => {
      const state = finished ? (path.includes(name) ? 'path' : name in stage.cost ? 'done' : 'lost') : name === stage.current ? 'current' : stage.done.includes(name) ? 'done' : name in stage.cost ? 'open' : '';
      return `<g class="dj-node" data-node="${name}" data-state="${state}" role="button" tabindex="0" aria-label="${t('Router {name}', { name })}">
        <circle cx="${x}" cy="${y}" r="25"/><text x="${x}" y="${y - 1}">${name}</text><text class="dj-cost" x="${x}" y="${y + 13}">${stage.cost[name] ?? '?'}</text></g>`;
    }).join('');

    body.innerHTML = Object.keys(POSITIONS).filter((n) => n !== START).map((name) => {
      const changed = stage.changes.some((c) => c.to === name) && !finished;
      const final = stage.done.includes(name);
      return `<tr data-node="${name}" class="${changed ? 'is-changed' : ''} ${final ? 'is-final' : ''} ${finished && name === target ? 'is-target' : ''}">
        <td>${name}</td><td>${stage.cost[name] ?? '–'}${final ? ' ✓' : ''}</td><td>${pathTo(name, stage).join(' → ') || '–'}</td></tr>`;
    }).join('');

    const l = links[selected];
    el.edit.innerHTML = l ? `<b>${t('Link {a}–{b}', { a: l.a, b: l.b })}</b>
        <button type="button" data-cost="-1" ${l.cut || l.cost <= 1 ? 'disabled' : ''} aria-label="${t('Lower the cost')}">−</button><span>${t('cost {cost}', { cost: l.cost })}</span>
        <button type="button" data-cost="1" ${l.cut || l.cost >= MAX_COST ? 'disabled' : ''} aria-label="${t('Raise the cost')}">+</button>
        <button type="button" data-do="cut">${l.cut ? t('Restore') : t('Cut')}</button>`
      : `<span>${t('Click a link to cut it or change its cost.')}</span>`;
    button('next').textContent = finished ? t('Finished ✓') : t('Next step');
    button('next').disabled = finished;
    button('end').disabled = finished;
    button('back').disabled = at === 0;
    el.count.textContent = t('Step {n} of {total}', { n: at, total: stages.length - 1 });
    note.textContent = explain(stage);
  }

  function act(source) {
    const { do: what, cost } = source.closest('[data-do], [data-cost]')?.dataset || {};
    const link = source.closest('[data-link]')?.dataset.link;
    const node = source.closest('[data-node]')?.dataset.node;
    if (what === 'next') at += 1;
    else if (what === 'back') at -= 1;
    else if (what === 'end') at = stages.length - 1;
    else if (what === 'reset') reset();
    else if (what === 'cut') { links[selected].cut = !links[selected].cut; recompute(); }
    else if (cost) { links[selected].cost += Number(cost); recompute(); }
    else if (link != null) selected = selected === Number(link) ? null : Number(link);
    else if (node) target = node;
    else return;
    // Drawing replaces the elements, so put the keyboard focus back where it was.
    const again = ['do', 'cost', 'link', 'node'].map((k) => source.closest(`[data-${k}]`)?.dataset[k] != null && `[data-${k}="${source.closest(`[data-${k}]`).dataset[k]}"]`).find(Boolean);
    render();
    lab.querySelector(again)?.focus({ preventScroll: true });
  }
  lab.addEventListener('click', (event) => act(event.target));
  lab.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('g[role="button"]')) {
      event.preventDefault();
      event.stopPropagation();
      act(event.target);
    }
  });

  reset();
  render();
  return { update() {}, duration: 0, animated: false };
}
