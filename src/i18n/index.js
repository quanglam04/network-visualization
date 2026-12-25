/*
 * Language selection and the UI translator.
 *
 * The language is fixed for the lifetime of the page: many strings (nav items, the
 * search index, the lesson data) are built once when their modules load. Switching
 * language therefore saves the choice and reloads; the URL hash survives the reload,
 * so the reader stays on the same lesson and step.
 */
import { interpolate, translate, localize, foldText } from './core.js';
import viUi from './vi/ui.js';

export { localize, foldText };

const STORAGE_KEY = 'netviz:lang';
export const LANGS = ['en', 'vi'];

export function getLang() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* storage may be unavailable */ }
  try {
    return String(window.navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

export function setLang(next) {
  if (!LANGS.includes(next)) return;
  try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* storage may be unavailable */ }
  window.location.reload();
}

/** The active language, read once at load. */
export const lang = getLang();

/** Returns `dict` when Vietnamese is active, otherwise null (meaning: keep the English original). */
export const forLang = (dict) => (lang === 'vi' ? dict || null : null);

const uiDict = forLang(viUi);

/** Translate a UI string and fill `{name}` placeholders: t('Step {n} of {total}', { n, total }). */
export function t(text, vars) {
  return interpolate(translate(text, uiDict), vars);
}

/** Translate every value of a flat label map (e.g. kind → label) with the UI dictionary. */
export const tLabels = (labels) => localize(labels, uiDict);
