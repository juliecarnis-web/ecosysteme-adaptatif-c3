// Outils communs de l'appli : aléatoire reproductible, mise en forme, mots d'une phrase, images.

// ---------- Aléatoire ----------
export function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
export function shuffle(r, arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- Mise en forme ----------
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** « le vieux sage » → guillemets français avec espaces insécables. */
export const q = (s) => `« ${s} »`;
// ---------- Typographie française ----------
const NB = '\u00a0';
/** Apostrophe courbe, espaces insécables avant ? ! : ; et à l'intérieur des guillemets, points de suspension. Le HTML est respecté. */
export const typo = (s) => String(s).split(/(<[^>]*>)/).map((p, i) => (i % 2 ? p : p
  .replace(/'/g, '’').replace(/\.\.\./g, '…')
  .replace(/[ \u00a0]+([?!:;»])/g, `${NB}$1`).replace(/«[ \u00a0]*/g, `«${NB}`))).join('');
/** Même chose sur toutes les chaînes d'un objet (leçons, questions, banques d'exercices). */
export const deepTypo = (x) => (typeof x === 'string' ? typo(x) : Array.isArray(x) ? x.map(deepTypo) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deepTypo(v)])) : x);
// ---------- Textes : mots et repérage ----------
const LETTER = /[\p{L}\p{N}]/u;
/**
 * Découpe une phrase en jetons { w, word, sp, a, b } (a, b : position dans la phrase).
 * Les élisions (l', j', qu'…) forment un jeton à part ; les mots composés (petit-fils) restent entiers.
 */
export function tokenize(s) {
  const toks = [];
  const re = /([\p{L}\p{N}]+(?:[-‑][\p{L}\p{N}]+)*['’]?)|([^\s\p{L}\p{N}]+)/gu;
  let m;
  while ((m = re.exec(s))) {
    const a = m.index, w = m[0];
    toks.push({ w, word: !!m[1], sp: a > 0 && /\s/.test(s[a - 1]), a, b: a + w.length });
  }
  return toks;
}

// ---------- Ce que l'on travaille (réglage « Je travaille… » de S'entraîner et de « En classe ») ----------
export const BANDS = [
  { id: 'oeuvre', label: "L'œuvre", hint: 'et ses détails' },
  { id: 'cartel', label: 'Le cartel', hint: 'et la frise' },
  { id: 'mots', label: 'Les mots', hint: 'pour en parler' },
];
export const bandOf = (x) => x;

/** Adresse d'une image (assets/docs/NOM.jpg) ; l'aperçu « une seule page » fournit les images dans globalThis.__IMG. */
export const imgSrc = (name) => (globalThis.__IMG && globalThis.__IMG[name]) || `assets/docs/${name}.jpg`;
