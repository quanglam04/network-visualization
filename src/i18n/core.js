/*
 * Pure i18n helpers: no DOM, no storage. Shared by the app and scripts/check-i18n.mjs.
 *
 * Dictionaries are gettext-style: the original English string is the key and the
 * translation is the value. A missing (or empty) value falls back to English.
 */

/** Keys whose values are logic, ids or styling, never text shown to the reader. */
export const SKIP_KEYS = new Set([
  'id', 'type', 'kind', 'tone', 'icon', 'at', 'from', 'to', 'route', 'dir', 'mode',
  'active', 'dim', 'ip', // not 'lang': on code blocks it is a visible caption
  // found while auditing src/data: numeric or structural fields
  'step', 'answer', 'prefix', 'minutes', 'every', 'delay', 'dur', 'color'
]);

/** Replace `{name}` placeholders with values from `vars`. Unknown names are left as-is. */
export function interpolate(text, vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Look up one string. Falls back to the original when the dictionary has no usable entry. */
export function translate(text, dict) {
  if (!dict || typeof text !== 'string') return text;
  const value = Object.prototype.hasOwnProperty.call(dict, text) ? dict[text] : undefined;
  return typeof value === 'string' && value !== '' ? value : text;
}

/**
 * Deep-copy `data`, translating every displayable string through `dict`.
 * The original object is never modified. With no dictionary, `data` is returned untouched.
 */
export function localize(data, dict) {
  if (!dict) return data;
  const walk = (value, key) => {
    if (typeof value === 'string') return key != null && SKIP_KEYS.has(key) ? value : translate(value, dict);
    if (Array.isArray(value)) return value.map((item) => walk(item, key));
    if (value && typeof value === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = SKIP_KEYS.has(k) ? v : walk(v, k);
      return out;
    }
    return value;
  };
  return walk(data, null);
}

/** True when a string contains something worth translating (at least one Latin letter). */
export const isTranslatable = (text) => typeof text === 'string' && /[A-Za-z]/.test(text);

/** Collect every displayable string in `data`, in document order, using the same rules as localize. */
export function collectStrings(data, out = new Set()) {
  const walk = (value, key) => {
    if (typeof value === 'string') { if (!(key != null && SKIP_KEYS.has(key)) && isTranslatable(value)) out.add(value); return; }
    if (Array.isArray(value)) { value.forEach((item) => walk(item, key)); return; }
    if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) walk(v, k);
    }
  };
  walk(data, null);
  return out;
}

/** Search folding: lower-case, strip diacritics (NFD), đ → d. "Định tuyến" → "dinh tuyen". */
export function foldText(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase();
}
