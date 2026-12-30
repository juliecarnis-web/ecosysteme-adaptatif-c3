// Nombres décimaux exacts : { n, d } = n × 10^(−d), n entier (jamais de calcul en virgule flottante).
// Lecture et écriture au format français : virgule décimale, espace des milliers.
// Unités de mesure et conversions (longueurs, masses, contenances, aires), monnaie en centimes, durées en secondes.
export const NNBSP = '\u202f';

const pow = (k) => 10 ** k;
/** Forme réduite : pas de zéro inutile après la virgule. */
export function norm(x) { let { n, d } = x; if (n === 0) return { n: 0, d: 0 }; while (d > 0 && n % 10 === 0) { n /= 10; d--; } if (!Number.isSafeInteger(n)) throw new Error('nombre trop grand'); return { n, d }; }
export const D = (n, d = 0) => norm({ n, d });
/** « 3,5 », « 3.5 », « 2 500 », « 2 500,75 », « ,5 » refusé. null si illisible. */
export function lire(s) {
  const t = String(s ?? '').replace(/[\s\u00a0\u202f]/g, '').replace('.', ',');
  const m = t.match(/^(\d{1,12})(?:,(\d{1,6}))?$/);
  if (!m) return null;
  const dec = m[2] || '';
  return norm({ n: Number(m[1] + dec), d: dec.length });
}
/** Chiffres après la virgule écrits par l'élève (zéros inutiles compris). */
export const decimalesEcrites = (s) => (String(s).replace('.', ',').split(',')[1] || '').replace(/\s/g, '').length;
/** Écriture française : 2 500 ; 3,05 ; 0,048. min : nombre minimal de décimales (2 pour les euros). */
export function ecrire(x, { min = 0, sep = NNBSP } = {}) {
  const { n, d } = norm(x); const D2 = Math.max(d, min);
  const s = String(Math.abs(n) * pow(D2 - d)).padStart(D2 + 1, '0');
  const ent = s.slice(0, s.length - D2), dec = s.slice(s.length - D2);
  const e = ent.length > 3 ? ent.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : ent;
  return (n < 0 ? '−' : '') + e + (D2 ? `,${dec}` : '');
}
/** Multiplie par 10^k (k peut être négatif). */
export function fois10(x, k) { const { n, d } = norm(x); return k >= 0 ? (d >= k ? norm({ n, d: d - k }) : norm({ n: n * pow(k - d), d: 0 })) : norm({ n, d: d - k }); }
const aligne = (a, b) => { const d = Math.max(a.d, b.d); return [a.n * pow(d - a.d), b.n * pow(d - b.d), d]; };
export const plus = (a, b) => { const [x, y, d] = aligne(a, b); return norm({ n: x + y, d }); };
export const moins = (a, b) => { const [x, y, d] = aligne(a, b); return norm({ n: x - y, d }); };
export const cmp = (a, b) => { const [x, y] = aligne(a, b); return Math.sign(x - y); };
export const egal = (a, b) => cmp(a, b) === 0;
/** Partie entière et partie décimale (en chiffres). */
export const entier = (x) => { const { n, d } = norm(x); return Math.trunc(n / pow(d)); };
/** Valeur en unités de 10^(−d) (pour placer les chiffres dans un tableau). */
export const chiffres = (x) => { const { n, d } = norm(x); return { s: String(n).padStart(d + 1, '0'), d }; };

// ───── Unités ─────
/** Colonnes des tableaux de conversion. '' = colonne sans nom (entre t et kg). */
export const FAMILLES = {
  longueur: { u: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], pas: 1, base: 'm' },
  masse: { u: ['t', '', '', 'kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], pas: 1, base: 'g' },
  contenance: { u: ['hL', 'daL', 'L', 'dL', 'cL', 'mL'], pas: 1, base: 'L' },
  aire: { u: ['m²', 'dm²', 'cm²'], pas: 2, base: 'm²' },
};
export const famille = (u) => Object.keys(FAMILLES).find((f) => u && FAMILLES[f].u.includes(u));
/** Rang (puissance de 10) d'une unité, en partant de la plus petite. */
export function rang(u) { const F = FAMILLES[famille(u)]; return (F.u.length - 1 - F.u.indexOf(u)) * F.pas; }
/** Écart en puissances de 10 entre deux unités : 3,5 km → m : 3 (on multiplie par 1 000). */
export const ecart = (u1, u2) => rang(u1) - rang(u2);
export const convertir = (x, u1, u2) => fois10(x, ecart(u1, u2));
/** « 1 000 », « 100 », « 10 » */
export const puissance = (k) => ecrire(D(pow(Math.abs(k))));

// ───── Monnaie (centimes entiers) ─────
export const euros = (c) => D(c, 2);
/** 3,25 € ; 0,05 € (toujours 2 décimales). */
export const ecrireEuros = (c) => `${ecrire(D(c, 2), { min: 2 })}\u00a0€`;
/** « 3 € et 25 c », « 35 c », « 5 € » */
export function eurosEtCentimes(c) { const e = Math.floor(c / 100), r = c % 100; if (!e) return `${r}\u00a0c`; if (!r) return `${ecrire(D(e))}\u00a0€`; return `${ecrire(D(e))}\u00a0€ et ${r}\u00a0c`; }
export const PIECES = [1, 2, 5, 10, 20, 50, 100, 200];
export const BILLETS = [500, 1000, 2000, 5000, 10000];
export const VALEURS = [...BILLETS].reverse().concat([...PIECES].reverse());
/** Première manière : les pièces et billets de plus grande valeur possible. */
export function rendu(c) { const L = []; for (const v of VALEURS) while (c >= v) { L.push(v); c -= v; } return L; }
export const nomValeur = (v) => (v >= 100 ? `${v / 100}\u00a0€` : `${v}\u00a0c`);
export const estBillet = (v) => v >= 500;

// ───── Durées (secondes entières) ─────
export function hms(s) { return { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }; }
export function ecrireDuree(sec, { s = true } = {}) { const t = hms(sec), L = []; if (t.h) L.push(`${t.h}\u00a0h`); if (t.m || (t.h && t.s && s)) L.push(`${t.m}\u00a0min`); if (s && t.s) L.push(`${t.s}\u00a0s`); return L.join(' ') || '0\u00a0s'; }
/** Décompose une durée (secondes) selon les cases demandées : parts ['min', 's'] → [minutes, secondes]. La première case peut dépasser 60. */
export function dureeParts(sec, parts) { const M = { h: 3600, min: 60, s: 1 }; let r = sec; return parts.map((p) => { const q = Math.floor(r / M[p]); r -= q * M[p]; return q; }); }
/** « 2 h 15 min », « 205 s », « 0 h 38 min 24 s » (toutes les cases demandées sont écrites). */
export const dureeTexte = (sec, parts, { heure = false } = {}) => { const P = dureeParts(sec, parts).map((x, k) => [x, parts[k]]), L = P.filter(([x], k) => x || (heure && k === 0)); return (L.length ? L : P.slice(-1)).map(([x, u]) => `${ecrire(D(x))}\u00a0${u}`).join(' '); }; // les parties nulles ne s'écrivent pas : 15 min (et non 0 h 15 min) ; une heure garde ses heures : 0 h 15 min
