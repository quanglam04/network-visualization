import { referenceSections } from '../data/glossary.js';
import { icon } from '../lib/icons.js';
import { escapeHtml } from '../lib/text.js';
import { t, foldText } from '../i18n/index.js';

let root, els;

function matches(text, query) {
  return !query || foldText(String(text)).includes(query);
}

function renderTable(section, query) {
  const rows = section.rows.filter((row) => row.some((cell) => matches(cell, query)));
  if (!rows.length) return '';
  return `<section class="card ref-section">
    <div class="ref-section__head"><h2>${icon(section.icon, { size: 16 })} ${escapeHtml(section.title)}</h2><span>${t('{n} rows', { n: rows.length })}</span></div>
    <table class="ref-table"><thead><tr>${section.head.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>
  </section>`;
}

function renderTerms(section, query) {
  const items = section.items.filter((item) => matches(item.term, query) || matches(item.text, query));
  if (!items.length) return '';
  return `<section class="card ref-section">
    <div class="ref-section__head"><h2>${icon(section.icon, { size: 16 })} ${escapeHtml(section.title)}</h2><span>${t('{n} terms', { n: items.length })}</span></div>
    <dl class="ref-terms">${items.map((item) => `<div><dt>${escapeHtml(item.term)}</dt><dd>${escapeHtml(item.text)}</dd></div>`).join('')}</dl>
  </section>`;
}

function render() {
  const query = foldText(els.search.value.trim());
  const html = referenceSections.map((section) => section.type === 'table' ? renderTable(section, query) : renderTerms(section, query)).join('');
  const count = query
    ? referenceSections.reduce((sum, section) => sum + (section.rows?.filter((r) => r.some((c) => matches(c, query))).length || section.items?.filter((i) => matches(i.term, query) || matches(i.text, query)).length || 0), 0)
    : referenceSections.reduce((sum, s) => sum + (s.rows?.length || s.items?.length || 0), 0);
  els.count.textContent = t('{n} results', { n: count });
  els.grid.innerHTML = html || `<div class="card ref-empty">${escapeHtml(t('Nothing matched that search. Try “TTL”, “443”, “subnet” or “DNS”.'))}</div>`;
}

export const referenceView = {
  mount(host) {
    root = host;
    root.innerHTML = `
      <div class="workspace workspace--page">
        <main class="page">
          <header class="page-hero">
            <span class="page-kicker">${t('Always at hand')}</span>
            <h1>${t('Reference')}</h1>
            <p class="page-lead">${t('Ports, prefixes, layer maps, commands and the vocabulary of networking — searchable and ready to skim.')}</p>
          </header>
          <label class="ref-search">${icon('search', { size: 17 })}
            <input type="search" data-el="search" placeholder="${t('Filter ports, terms, commands…')}" autocomplete="off" aria-label="${t('Search reference')}">
            <span class="ref-count" data-el="count"></span>
          </label>
          <div class="ref-grid" data-el="grid"></div>
        </main>
      </div>`;
    els = {
      search: root.querySelector('[data-el="search"]'),
      count: root.querySelector('[data-el="count"]'),
      grid: root.querySelector('[data-el="grid"]')
    };
    els.search.addEventListener('input', render);
    render();
  },
  update() {},
  destroy() {
    if (els) els.search.removeEventListener('input', render);
    root = null;
    els = null;
  }
};