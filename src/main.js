import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './styles/tokens.css';
import './styles/app.css';
import './styles/scenes.css';
import './styles/pages.css';

import { icon } from './lib/icons.js';
import { escapeHtml } from './lib/text.js';
import { t, lang, setLang, foldText } from './i18n/index.js';
import { initTheme, toggleTheme, onTheme, getLastLesson } from './lib/store.js';
import { parseRoute, navigate, lessonHash } from './lib/router.js';
import { lessons, chapters, getLesson, totalSteps, kindLabels } from './data/index.js';
import { questions } from './data/quiz.js';
import { tutorialsView } from './views/tutorials.js';
import { playgroundView } from './views/playground.js';
import { exercisesView } from './views/exercises.js';
import { referenceView } from './views/reference.js';

const app = document.getElementById('app');
initTheme();
document.documentElement.lang = lang;

const brandLogo = `<svg class="brand__logo" width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <path d="M20 2.4 35.4 11.4v17.2L20 37.6 4.6 28.6V11.4z" fill="var(--accent-wash-2)" stroke="var(--accent-strong)" stroke-width="1.9" stroke-linejoin="round"/>
  <path d="M20 11.5 12 25.5m8-14 8 14M12 25.5h16" stroke="var(--accent-strong)" stroke-width="1.7" stroke-linecap="round"/>
  <circle cx="20" cy="10.6" r="3.2" fill="var(--accent-strong)"/>
  <circle cx="11.5" cy="26.4" r="2.7" fill="var(--blue)"/>
  <circle cx="28.5" cy="26.4" r="2.7" fill="var(--green)"/>
</svg>`;

const navItems = [
  { id: 'tutorials', label: t('Tutorials'), icon: 'book-open', hash: lessonHash(lessons[0].id, 1) },
  { id: 'playground', label: t('Playground'), icon: 'braces', hash: '#/playground' },
  { id: 'exercises', label: t('Exercises'), icon: 'layers', hash: '#/exercises' },
  { id: 'reference', label: t('Reference'), icon: 'compass', hash: '#/reference' }
];

const otherLang = lang === 'vi' ? 'en' : 'vi';
const langLabel = otherLang === 'vi' ? t('Switch to Vietnamese') : t('Switch to English');

app.innerHTML = `
  <header class="header">
    <button type="button" class="tool-btn menu-btn" data-action="menu" aria-label="${t('Open course menu')}">${icon('menu', { size: 19 })}</button>
    <a class="brand" href="${lessonHash(lessons[0].id, 1)}" data-nav="${lessonHash(lessons[0].id, 1)}" aria-label="${t('Net Visualized home')}">
      ${brandLogo}
      <span class="brand__text"><strong>Net Visualized</strong><small>${t('Computer Networking Concepts')}</small></span>
    </a>
    <nav class="topnav" aria-label="${t('Primary')}">
      ${navItems.map((item) => `<a class="topnav__item" href="${item.hash}" data-nav="${item.hash}" data-view="${item.id}">${icon(item.icon, { size: 16 })}<span>${item.label}</span></a>`).join('')}
    </nav>
    <div class="header__tools">
      <button type="button" class="search" data-action="search" aria-label="${t('Search')}">${icon('search', { size: 16 })}<span class="search__hint">${t('Search lessons, concepts, pages…')}</span><kbd>Ctrl K</kbd></button>
      <button type="button" class="tool-btn lang-btn" data-action="lang" aria-label="${langLabel}" title="${langLabel}"><span lang="${otherLang}">${otherLang.toUpperCase()}</span></button>
      <button type="button" class="tool-btn theme-btn" data-action="theme" aria-label="${t('Switch theme')}"></button>
    </div>
  </header>
  <div class="menu-veil" data-action="menu-close"></div>
  <div id="view-root"></div>`;

const viewRoot = document.getElementById('view-root');
const views = { tutorials: tutorialsView, playground: playgroundView, exercises: exercisesView, reference: referenceView };

let activeName = null;
let activeView = null;
let finder = null;
let finderInput = null;
let finderList = null;
let finderResults = [];
let finderSelected = 0;

const kindIcon = {
  concept: 'lightbulb', how: 'zap', depth: 'layers', example: 'compass',
  tradeoff: 'swap', problem: 'alert', recap: 'flag'
};
const chapterIcon = Object.fromEntries(chapters.map((c) => [c.id, c.icon]));

function updateThemeButton() {
  const btn = app.querySelector('.theme-btn');
  const dark = document.documentElement.dataset.theme === 'dark';
  btn.innerHTML = icon(dark ? 'sun' : 'moon', { size: 18 });
  btn.setAttribute('aria-label', dark ? t('Switch to light theme') : t('Switch to dark theme'));
}
onTheme(updateThemeButton);
updateThemeButton();

function updateNav(route) {
  app.querySelectorAll('.topnav__item').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.view === route.name);
    if (el.dataset.view === route.name) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  const lesson = route.name === 'tutorials' ? getLesson(route.params.lessonId) : null;
  const titles = {
    tutorials: lesson ? `${lesson.title} · Net Visualized` : 'Net Visualized',
    playground: `${t('Packet Lab')} · Net Visualized`,
    exercises: `${t('Exercises')} · Net Visualized`,
    reference: `${t('Reference')} · Net Visualized`
  };
  document.title = titles[route.name] || 'Net Visualized';
}

function closeMenu() {
  app.classList.remove('is-menu-open');
}

function routeChanged() {
  const route = parseRoute();
  if (route.name === 'home') {
    const last = getLastLesson();
    navigate(lessonHash(getLesson(last)?.id || lessons[0].id, 1));
    return;
  }
  if (route.name !== activeName) {
    if (activeView?.destroy) activeView.destroy();
    viewRoot.innerHTML = '';
    activeName = route.name;
    app.dataset.view = route.name;
    activeView = views[route.name] || views.tutorials;
    activeView.mount(viewRoot, route);
  } else if (activeView?.update) {
    activeView.update(route);
  }
  closeMenu();
  updateNav(route);
}

/* ---------- Search palette ---------- */
const searchIndex = [
  { group: 'Pages', title: t('Packet Lab'), sub: t('Playground · build and send a packet'), meta: t('Interactive'), hash: '#/playground', icon: 'braces' },
  { group: 'Pages', title: t('Exercises'), sub: t('Quiz yourself with instant feedback'), meta: t('{n} questions', { n: questions.length }), hash: '#/exercises', icon: 'layers' },
  { group: 'Pages', title: t('Reference'), sub: t('Ports, prefixes, glossary and commands'), meta: t('Cheat sheets'), hash: '#/reference', icon: 'compass' },
  ...lessons.map((lesson) => {
    const chapter = chapters.find((c) => c.lessons.some((l) => l.id === lesson.id));
    return {
      group: 'Lessons', title: lesson.title, sub: `${chapter?.title || t('Course')} · ${lesson.summary}`,
      meta: `${lesson.extra ? `${t('Extra')} · ` : ''}${t('{n} steps', { n: lesson.steps.length })}`, hash: lessonHash(lesson.id, 1), icon: chapterIcon[chapter?.id] || 'book-open'
    };
  }),
  ...lessons.flatMap((lesson) => lesson.steps.map((step, i) => ({
    group: 'Steps', title: step.title, sub: t('{lesson} · Step {n}', { lesson: lesson.title, n: i + 1 }),
    meta: kindLabels[step.kind] || step.kind, hash: lessonHash(lesson.id, i + 1), icon: kindIcon[step.kind] || 'info'
  })))
];

function searchFor(query) {
  const tokens = foldText(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return searchIndex.slice(0, 16);
  return searchIndex.map((item) => {
    const hay = item.hay || (item.hay = foldText(`${item.title} ${item.sub} ${item.meta}`));
    let score = 0;
    for (const token of tokens) {
      const pos = hay.indexOf(token);
      if (pos < 0) return null;
      score += (foldText(item.title).startsWith(token) ? 6 : 1) + (pos < 28 ? 2 : 0);
    }
    return { item, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 18).map((entry) => entry.item);
}

function renderFinder() {
  if (!finder) return;
  finderResults = searchFor(finderInput.value);
  finderSelected = Math.min(finderSelected, Math.max(0, finderResults.length - 1));
  let html = '';
  let lastGroup = '';
  finderResults.forEach((item, i) => {
    if (item.group !== lastGroup) {
      html += `<div class="finder__section"><span>${escapeHtml(t(item.group))}</span><span>${item.group === 'Lessons' ? t('{n} lessons', { n: lessons.length }) : item.group === 'Steps' ? t('{n} steps', { n: totalSteps }) : t('{n} pages', { n: 3 })}</span></div>`;
      lastGroup = item.group;
    }
    html += `<div class="finder__row ${i === finderSelected ? 'is-selected' : ''}" data-i="${i}">
      <span class="finder__tile">${icon(item.icon, { size: 17 })}</span>
      <span class="finder__names"><b>${escapeHtml(item.title)}</b><span>${escapeHtml(item.sub)}</span></span>
      <span class="finder__meta">${escapeHtml(item.meta || '')}</span>
    </div>`;
  });
  finderList.innerHTML = html || `<div class="finder__empty"><b>${t('No results')}</b>${t('Try “TCP”, “subnet”, “DNS” or “Packet Lab”.')}</div>`;
  const active = finderList.querySelector('.is-selected');
  if (active) active.scrollIntoView({ block: 'nearest' });
}

function closeFinder() {
  if (finder) finder.remove();
  finder = null;
  finderInput = null;
  finderList = null;
  finderResults = [];
}

function openFinder() {
  if (finder) { closeFinder(); return; }
  finder = document.createElement('div');
  finder.className = 'finder';
  finder.setAttribute('role', 'dialog');
  finder.setAttribute('aria-modal', 'true');
  finder.setAttribute('aria-label', t('Search Net Visualized'));
  finder.innerHTML = `
    <div class="finder__panel">
      <div class="finder__field">${icon('search', { size: 19 })}
        <input type="search" placeholder="${t('Search lessons, concepts, pages…')}" autocomplete="off" aria-label="${t('Search query')}">
        <button type="button" class="finder__close" data-action="finder-close" aria-label="${t('Close search')}">${icon('x', { size: 18 })}</button>
      </div>
      <div class="finder__list"></div>
      <div class="finder__foot"><span>${t('Jump straight to any step')}</span>
        <div class="finder__keys"><span><kbd>↑</kbd><kbd>↓</kbd> ${t('navigate')}</span><span><kbd>↵</kbd> ${t('open')}</span><span><kbd>esc</kbd> ${t('close')}</span></div>
      </div>
    </div>`;
  app.appendChild(finder);
  finderInput = finder.querySelector('input');
  finderList = finder.querySelector('.finder__list');
  finderSelected = 0;
  renderFinder();
  finderInput.focus();
  finderInput.select();
  finder.addEventListener('input', () => { finderSelected = 0; renderFinder(); });
  finder.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="finder-close"]')) { closeFinder(); return; }
    if (event.target === finder) { closeFinder(); return; }
    const row = event.target.closest('[data-i]');
    if (row) { const item = finderResults[Number(row.dataset.i)]; if (item) { closeFinder(); navigate(item.hash); } }
  });
}

/* ---------- Global events ---------- */
app.addEventListener('click', (event) => {
  const nav = event.target.closest('[data-nav]');
  if (nav) { event.preventDefault(); closeFinder(); navigate(nav.dataset.nav); closeMenu(); return; }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'menu') app.classList.toggle('is-menu-open');
  else if (action === 'menu-close') closeMenu();
  else if (action === 'theme') toggleTheme();
  else if (action === 'lang') setLang(otherLang);
  else if (action === 'search') openFinder();
});

document.addEventListener('keydown', (event) => {
  const key = event.key;
  if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'k') {
    event.preventDefault();
    openFinder();
    return;
  }
  if (finder) {
    if (key === 'Escape') { event.preventDefault(); closeFinder(); }
    else if (key === 'ArrowDown') { event.preventDefault(); finderSelected = Math.min(finderResults.length - 1, finderSelected + 1); renderFinder(); }
    else if (key === 'ArrowUp') { event.preventDefault(); finderSelected = Math.max(0, finderSelected - 1); renderFinder(); }
    else if (key === 'Enter' && finderResults[finderSelected]) {
      event.preventDefault();
      const hash = finderResults[finderSelected].hash;
      closeFinder();
      navigate(hash);
    }
    return;
  }
  if (key === 'Escape' && app.classList.contains('is-menu-open')) { closeMenu(); return; }
  const tag = event.target.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target.isContentEditable;
  if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
  if (activeName === 'tutorials' && activeView === tutorialsView) {
    if (key === 'ArrowRight') { event.preventDefault(); tutorialsView.goNext(); }
    else if (key === 'ArrowLeft') { event.preventDefault(); tutorialsView.goPrev(); }
    else if (key === ' ' || key === 'Spacebar') {
      if (tutorialsView.static) return;
      event.preventDefault();
      tutorialsView.togglePause();
    } else if (key.toLowerCase() === 'r') { event.preventDefault(); tutorialsView.replay(); }
  }
});

window.addEventListener('hashchange', routeChanged);
routeChanged();