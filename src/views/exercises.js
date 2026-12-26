import { coreQuestions, extraQuestions } from '../data/quiz.js';
import { icon } from '../lib/icons.js';
import { fmt, escapeHtml } from '../lib/text.js';
import { getQuizState, saveQuizState } from '../lib/store.js';
import { navigate } from '../lib/router.js';
import { t } from '../i18n/index.js';

const SETS = { core: coreQuestions, extra: extraQuestions };

let root, els;
let set = 'core';
let questions = SETS[set];
let index = 0;
let selected = null;
let answers = [];
let finished = false;
let best = 0;

function score() {
  return questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
}

function resultTitle(s) {
  const share = s / questions.length;
  if (share >= 0.9) return t('Networking pro!');
  if (share >= 0.65) return t('Solid understanding.');
  if (share >= 0.4) return t('A good start.');
  return t('Keep going — the lessons are here to help.');
}

function renderResult() {
  const s = score();
  els.progress.innerHTML = questions.map(() => '<i class="is-done"></i>').join('');
  els.meta.textContent = t('{score} / {total} correct', { score: s, total: questions.length });
  els.card.className = 'card result-card';
  els.card.innerHTML = `
    <div class="result-score">${s}<small> / ${questions.length}</small></div>
    <div class="result-title">${escapeHtml(resultTitle(s))}</div>
    <div class="result-sub">${escapeHtml(t('Your best so far: {best} / {total}. Review the answers below, or retry to beat your score.', { best, total: questions.length }))}</div>
    <div class="result-review">
      <h3>${t('Review')}</h3>
      ${questions.map((q, i) => {
        const ok = answers[i] === q.answer;
        return `<div class="review-row ${ok ? '' : 'is-wrong'}">
          <b>${i + 1}. ${escapeHtml(q.q)}</b><br>${ok ? escapeHtml(q.options[q.answer]) : escapeHtml(t('Correct answer: {answer}', { answer: q.options[q.answer] }))} — ${fmt(q.why)}
        </div>`;
      }).join('')}
    </div>
    <div class="quiz-actions" style="justify-content:center;margin-top:22px">
      <button type="button" class="btn-primary" data-action="retry">${icon('replay', { size: 15 })} ${t('Try again')}</button>
      <button type="button" class="btn-ghost" data-action="lessons">${icon('book-open', { size: 15 })} ${t('Back to lessons')}</button>
    </div>`;
}

function renderQuestion() {
  const q = questions[index];
  els.progress.innerHTML = questions.map((_, i) => `<i class="${i < index ? 'is-done' : i === index ? 'is-current' : ''}"></i>`).join('');
  els.meta.textContent = t('Question {n} of {total}', { n: index + 1, total: questions.length });
  els.card.className = 'card quiz-card';
  const chose = selected !== null;
  const correct = chose && selected === q.answer;
  els.card.innerHTML = `
    <span class="quiz-topic">${escapeHtml(q.topic)}</span>
    <h2>${fmt(q.q)}</h2>
    <div class="quiz-options">
      ${q.options.map((option, i) => {
        const isCorrect = chose && i === q.answer;
        const isWrong = chose && i === selected && i !== q.answer;
        return `<button type="button" class="quiz-option ${isCorrect ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''} ${chose ? 'is-disabled' : ''}" data-option="${i}" ${chose ? 'disabled' : ''}>
          <span class="letter">${'ABCD'[i] || i + 1}</span><span>${fmt(option)}</span>
        </button>`;
      }).join('')}
    </div>
    ${chose ? `<div class="quiz-feedback"><b>${correct ? t('Correct!') : t('Not quite.')}</b> ${fmt(q.why)}</div>` : ''}
    ${chose ? `<div class="quiz-actions"><button type="button" class="btn-primary" data-action="next">${index === questions.length - 1 ? t('See results') : t('Next question')} ${icon('arrow-right', { size: 15 })}</button></div>` : ''}`;
}

function finish() {
  const s = score();
  best = Math.max(best, s);
  saveQuizState({ ...getQuizState(), [set]: best });
  finished = true;
  renderResult();
}

function start(name) {
  set = name;
  questions = SETS[name];
  best = Number(getQuizState()[name]) || 0;
  index = 0; selected = null; answers = []; finished = false;
  els.sets.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.set === name);
    b.setAttribute('aria-pressed', String(b.dataset.set === name));
  });
  renderQuestion();
}

function onClick(event) {
  const chosen = event.target.closest('[data-set]')?.dataset.set;
  if (chosen) { start(chosen); return; }
  const option = event.target.closest('[data-option]');
  if (option && selected === null) {
    selected = Number(option.dataset.option);
    answers[index] = selected;
    renderQuestion();
    return;
  }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'next') {
    if (index === questions.length - 1) finish();
    else { index += 1; selected = null; renderQuestion(); }
    return;
  }
  if (action === 'retry') { start(set); return; }
  if (action === 'lessons') navigate('#/what-is-a-network/1');
}

export const exercisesView = {
  mount(host) {
    root = host;
    root.innerHTML = `
      <div class="workspace workspace--page">
        <main class="page">
          <header class="page-hero">
            <span class="page-kicker">${t('Check what you know')}</span>
            <h1>${t('Exercises')}</h1>
            <p class="page-lead">${t('Quick questions on the lessons. Feedback arrives immediately, with an explanation for every answer.')}</p>
          </header>
          <div class="quiz">
            <div class="segmented quiz-sets" data-el="sets" role="group" aria-label="${t('Choose the questions')}">
              <button type="button" data-set="core">${t('Core · {n} questions', { n: coreQuestions.length })}</button>
              <button type="button" data-set="extra">${t('Extra · {n} questions', { n: extraQuestions.length })}</button>
            </div>
            <div class="quiz-top"><div class="quiz-progress" data-el="progress"></div><span class="quiz-meta" data-el="meta"></span></div>
            <section class="card quiz-card" data-el="card"></section>
          </div>
        </main>
      </div>`;
    els = {
      sets: root.querySelector('[data-el="sets"]'),
      progress: root.querySelector('[data-el="progress"]'),
      meta: root.querySelector('[data-el="meta"]'),
      card: root.querySelector('[data-el="card"]')
    };
    root.addEventListener('click', onClick);
    start('core');
  },
  update() {},
  destroy() {
    if (root) root.removeEventListener('click', onClick);
    root = null;
    els = null;
  }
};