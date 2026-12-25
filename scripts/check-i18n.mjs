#!/usr/bin/env node
/*
 * Checks the Vietnamese dictionaries in src/i18n/vi against the English sources.
 *
 *   npm run check:i18n            report every problem (an absent or empty dictionary: counts only)
 *   npm run check:i18n -- --all   also list every untranslated string of absent or empty dictionaries
 *
 * Reports:
 *   - displayable strings in src/data/ with no translation, per lesson (and chapters, quiz, reference)
 *   - t('…') strings in src/ (main.js, views/, scenes/) with no entry in ui.js
 *   - dictionary keys that no longer match any English source string
 *   - keys or values that are not Unicode NFC
 *   - translations whose count of **, ` or {placeholders} differs from the original
 *
 * A string that should stay in English is declared with key === value.
 * Exit code is 1 when anything is reported.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { collectStrings } from '../src/i18n/core.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const showAll = process.argv.includes('--all');
const load = async (path) => import(pathToFileURL(join(ROOT, path)).href);

/* English sources. Under Node the app's language is always English, so these are the originals. */
const { chapters, lessons } = await load('src/data/index.js');
const { questions } = await load('src/data/quiz.js');
const { referenceSections } = await load('src/data/glossary.js');

/* Vietnamese dictionaries */
const viLessons = (await load('src/i18n/vi/lessons/index.js')).default;
const viChapters = (await load('src/i18n/vi/chapters.js')).default;
const viQuiz = (await load('src/i18n/vi/quiz.js')).default;
const viGlossary = (await load('src/i18n/vi/glossary.js')).default;
const viUi = (await load('src/i18n/vi/ui.js')).default;

let problems = 0;
const out = [];
const say = (line = '') => out.push(line);
const short = (s, n = 110) => (s.length > n ? s.slice(0, n - 1) + '…' : s).replace(/\n/g, '\\n');
const has = (dict, key) => Object.prototype.hasOwnProperty.call(dict, key) && typeof dict[key] === 'string' && dict[key] !== '';

const count = (s, token) => s.split(token).length - 1;
const placeholders = (s) => (s.match(/\{\w+\}/g) || []).sort().join(' ');
function markupIssues(key, value) {
  const issues = [];
  const bold = [count(key, '**'), count(value, '**')];
  if (bold[0] !== bold[1]) issues.push(`** ${bold[0]} → ${bold[1]}`);
  const tick = [count(key, '`'), count(value, '`')];
  if (tick[0] !== tick[1]) issues.push(`\` ${tick[0]} → ${tick[1]}`);
  const vars = [placeholders(key), placeholders(value)];
  if (vars[0] !== vars[1]) issues.push(`{} [${vars[0]}] → [${vars[1]}]`);
  return issues;
}

/** Checks one dictionary against the set of source strings it should cover. */
function checkDict(label, dict, sources, { file, listMissing = Boolean(dict && Object.keys(dict).length) } = {}) {
  const lines = [];
  const missing = [...sources].filter((s) => !dict || !has(dict, s));
  const extra = dict ? Object.keys(dict).filter((k) => !sources.has(k)) : [];
  const nonNfc = [];
  const markup = [];
  for (const [k, v] of Object.entries(dict || {})) {
    if (k !== k.normalize('NFC')) nonNfc.push(`key: ${short(k)}`);
    if (typeof v === 'string' && v !== v.normalize('NFC')) nonNfc.push(`value of: ${short(k)}`);
    if (typeof v === 'string' && v !== '') {
      const issues = markupIssues(k, v);
      if (issues.length) markup.push(`${short(k, 80)}  (${issues.join('; ')})`);
    }
  }
  const total = sources.size;
  const done = total - missing.length;
  const status = !dict ? 'no dictionary' : `${done}/${total} translated`;
  if (missing.length) {
    lines.push(`  missing (${missing.length}):`);
    if (listMissing || showAll) missing.forEach((s) => lines.push(`    - ${short(s)}`));
  }
  if (extra.length) { lines.push(`  extra keys, no longer in the source (${extra.length}):`); extra.forEach((s) => lines.push(`    - ${short(s)}`)); }
  if (nonNfc.length) { lines.push(`  not NFC (${nonNfc.length}):`); nonNfc.forEach((s) => lines.push(`    - ${s}`)); }
  if (markup.length) { lines.push(`  markup mismatch (${markup.length}):`); markup.forEach((s) => lines.push(`    - ${s}`)); }
  const bad = missing.length + extra.length + nonNfc.length + markup.length;
  problems += bad;
  say(`${bad ? '✗' : '✓'} ${label} — ${status}${file ? `  [${file}]` : ''}`);
  lines.forEach((l) => say(l));
  return { total, done };
}

/* ---------- lessons ---------- */
say('Lessons (src/data/lessons → src/i18n/vi/lessons/<id>.js)');
let lessonTotal = 0, lessonDone = 0;
for (const lesson of lessons) {
  const dict = viLessons[lesson.id];
  const r = checkDict(lesson.id, dict, collectStrings(lesson), {
    file: dict ? `vi/lessons/${lesson.id}.js` : undefined,
    listMissing: Boolean(dict)
  });
  lessonTotal += r.total; lessonDone += r.done;
}
for (const id of Object.keys(viLessons)) {
  if (!lessons.some((l) => l.id === id)) { problems++; say(`✗ vi/lessons index has "${id}", which is not a lesson id`); }
}
say();

/* ---------- chapters, quiz, reference ---------- */
say('Course data');
const chapterStrings = collectStrings(chapters.map(({ lessons: _, ...chapter }) => chapter));
checkDict('chapters', viChapters, chapterStrings, { file: 'vi/chapters.js' });
checkDict('quiz', viQuiz, collectStrings(questions), { file: 'vi/quiz.js' });
checkDict('reference', viGlossary, collectStrings(referenceSections), { file: 'vi/glossary.js' });
say();

/* ---------- interface strings ---------- */
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'i18n' ? [] : walk(path);
    return path.endsWith('.js') ? [path] : [];
  });
}
const unescape = (s) => s.replace(/\\(.)/g, '$1');
const tCalls = new Set();
const literals = new Set();
const dynamicCalls = [];
for (const file of walk(SRC)) {
  const code = readFileSync(file, 'utf8');
  for (const m of code.matchAll(/\bt\(\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1/g)) tCalls.add(unescape(m[2]));
  // one pass per quote type, so quotes nested in template literals are found too
  for (const re of [/'((?:\\.|[^'\\\n])*)'/g, /"((?:\\.|[^"\\\n])*)"/g, /`((?:\\.|[^`\\])*)`/g]) {
    for (const m of code.matchAll(re)) literals.add(unescape(m[1]));
  }
  for (const m of code.matchAll(/\bt\(\s*(?!['"`])([^)]{0,40})/g)) dynamicCalls.push(`${relative(ROOT, file)}: t(${m[1]}…`);
}
say('Interface (t() calls in src/ → src/i18n/vi/ui.js)');
// A ui.js key is "used" when it is passed to t() or appears as a string literal (e.g. kindLabels).
const uiSources = new Set([...tCalls, ...Object.keys(viUi).filter((k) => literals.has(k))]);
checkDict('ui', viUi, uiSources, { file: 'vi/ui.js' });
if (dynamicCalls.length) {
  say(`  note: ${dynamicCalls.length} t() call(s) with a non-literal argument (not checked):`);
  dynamicCalls.forEach((c) => say(`    - ${c}`));
}
say();

say(`Lesson strings translated: ${lessonDone}/${lessonTotal} (${lessons.filter((l) => viLessons[l.id]).length}/${lessons.length} lessons have a dictionary)`);
say(problems ? `✗ ${problems} problem(s)` : '✓ all dictionaries complete');
console.log(out.join('\n'));
process.exit(problems ? 1 : 0);
