// Générateur de calculs posés : opération, niveau 1-2-3, champ numérique (borne de fin, début toujours 0),
// type de nombres, décimales, rangs du multiplicateur, division avec reste ou décimale.
// Tout est exact (BigInt). Une graine donne toujours la même série (tests). Jamais de calcul absurde :
// une combinaison de réglages impossible est signalée par feasible() et grisée dans l'interface.
import { rng, ri, pick, dec, P10, scaleTo, norm, mul, fmt, digitsOf } from './num.js';

export const BORNES = [1, 2, 3, 4, 5, 6, 9]; // exposants : < 10, < 100 … < 1 000 000 000
export const BORNES_MUL = [1, 2, 3, 4, 5, 6]; // multiplication et division : < 1 000 000 au plus (écran du TNI)
export const bornesOf = (op) => (op === 'mul' || op === 'div' ? BORNES_MUL : BORNES);
export const bornLabel = (e) => `< ${fmt(dec(P10(e)))}`;

export const DEFAULT = { op: 'add', level: 1, exp: 3, types: ['int'], decs: 2, mulDigits: 1, divMode: 'reste', subMethod: 'cassage', shift: 'zeros', carries: true };

// ───────── Fabrication d'un nombre ─────────
// k chiffres dans la partie entière (0 : « 0,… »), s décimales (la dernière n'est jamais 0), chiffres tirés par dg().
function makeNum(r, k, s, dg, lead) {
  let str = '';
  for (let i = 0; i < k; i++) str += String(i === 0 ? lead() : dg());
  if (!k) str = '0';
  let f = '';
  for (let i = 0; i < s; i++) f += String(i === s - 1 ? nz(r, dg) : dg());
  return norm({ m: BigInt(str + f), s });
}
const nz = (r, dg) => { for (let t = 0; t < 20; t++) { const v = dg(); if (v) return v; } return ri(r, 1, 9); };
const intDigitsCount = (r, exp, allowZero) => {
  const x = r();
  if (allowZero && x < 0.1) return 0;
  if (x < 0.7 || exp === 1) return exp;               // le plus souvent, des nombres qui remplissent le champ choisi
  if (x < 0.9) return exp - 1;
  return ri(r, 1, exp - 1);
};
const decCount = (r, decs) => (r() < 0.5 ? decs : ri(r, 1, decs));

// ───────── Propriétés (servent aux niveaux) ─────────
/** Retenues d'une addition : tableau de booléens « la colonne envoie une retenue », de droite à gauche. */
export function addCarries(terms) {
  const S = Math.max(...terms.map((t) => t.s));
  let ms = terms.map((t) => scaleTo(t, S).m), carry = 0n;
  const out = [];
  while (ms.some((m) => m > 0n) || carry) {
    const tot = ms.reduce((a, m) => a + (m % 10n), 0n) + carry;
    carry = tot / 10n; out.push(carry > 0n);
    ms = ms.map((m) => m / 10n);
  }
  return out;
}
/** Soustraction : { borrows: [colonne reçoit une retenue], zeroCross: une retenue traverse un zéro du haut }. */
export function subBorrows(a, b) {
  const S = Math.max(a.s, b.s);
  let x = scaleTo(a, S).m, y = scaleTo(b, S).m, br = 0n;
  const need = [], recv = [], tops = [];
  while (x > 0n || y > 0n) {
    const t = x % 10n, u = y % 10n + br;
    tops.push(t); recv.push(br > 0n);
    br = t < u ? 1n : 0n; need.push(br > 0n);
    x /= 10n; y /= 10n;
  }
  const zeroCross = tops.some((t, j) => t === 0n && recv[j]);
  return { borrows: need, any: need.some(Boolean), zeroCross };
}
/** Multiplication : retenues dans les produits partiels, zéros dans les facteurs, cascade dans la somme. */
export function mulProps(a, b) {
  let A = a.m.toString(), B = b.m.toString();
  if (B.length > A.length) [A, B] = [B, A];
  let partCarry = false;
  // retenue = ce qui passe au chiffre suivant du multiplicande (la retenue du dernier chiffre s'écrit directement)
  for (const bc of B) { let c = 0; for (let i = A.length - 1; i >= 0; i--) { const p = Number(A[i]) * Number(bc) + c; c = Math.floor(p / 10); if (c && i > 0) partCarry = true; } }
  const zero = /0/.test(A.slice(1)) || /0/.test(B.slice(1));
  let cascade = false;
  if (B.length > 1) {
    const parts = [...B].reverse().map((bc, k) => BigInt(A) * BigInt(bc) * P10(k)).filter((v) => v > 0n);
    const fl = addCarries(parts.map((m) => ({ m, s: 0 })));
    for (let i = 1; i < fl.length; i++) if (fl[i] && fl[i - 1]) cascade = true;
  }
  return { partCarry, zero, cascade };
}
/** Division (diviseur à 1 chiffre) : restes intermédiaires, chiffres du quotient, premier chiffre < diviseur. */
export function divProps(D, d, mode) {
  const dd = digitsOf(D).split('').map(Number);
  const ip = dd.length - D.s;
  let r = 0, started = false, extra = 0;
  const q = [], inter = [];
  for (let i = 0; i < dd.length; i++) {
    if (i === ip && (D.s || extra) && !q.length) q.push(0);
    const cur = r * 10 + dd[i];
    if (!started && cur < d && i < dd.length - 1) { r = cur; continue; }
    started = true;
    q.push(Math.floor(cur / d)); r = cur % d;
    if (mode === 'decimal' && i === dd.length - 1 && r && extra < 3) { dd.push(0); extra++; }
    if (i < dd.length - 1) inter.push(r);
  }
  return { q, inter, rest: r, firstLt: dd[0] < d, extra, zeroInQ: q.includes(0) };
}

export function levelOf(calc) {
  const [a, b] = calc.terms;
  if (calc.op === 'add') {
    const c = addCarries(calc.terms);
    if (!c.some(Boolean)) return 1;
    for (let i = 1; i < c.length; i++) if (c[i] && c[i - 1]) return 3;
    return 2;
  }
  if (calc.op === 'sub') { const p = subBorrows(a, b); return !p.any ? 1 : p.zeroCross ? 3 : 2; }
  if (calc.op === 'mul') { const p = mulProps(a, b); return !p.partCarry ? 1 : p.zero || p.cascade ? 3 : 2; }
  const p = divProps(a, Number(b.m), calc.divMode);
  if (p.zeroInQ || (p.firstLt && p.inter.some(Boolean))) return 3;
  if (!p.firstLt && p.inter.every((x) => x === 0)) return 1;
  if (!p.firstLt && !p.zeroInQ && p.inter.some(Boolean)) return 2;
  return 0; // premier chiffre < diviseur sans reste intermédiaire : aucun niveau
}

// ───────── Un calcul ─────────
const D9 = (r) => () => ri(r, 0, 9);
function candidate(cfg, r) {
  const { op, level, exp, decs } = cfg;
  const type = op === 'div' ? (cfg.divMode === 'decimal' ? 'dec' : 'int') : pick(r, cfg.types);
  const small = (r2) => () => ri(r2, 0, 4), lead14 = () => ri(r, 1, 4), lead19 = () => ri(r, 1, 9);
  if (op === 'add' || op === 'sub') {
    const sA = type === 'int' ? 0 : type === 'dec' ? decCount(r, decs) : 0;
    let sB = type === 'int' ? 0 : type === 'dec' ? decCount(r, decs) : decs;
    if (type === 'dec' && sA < decs && sB < decs) sB = decs;
    let [s1, s2] = type === 'mix' && r() < 0.5 ? [sB, sA] : [sA, sB];
    if (op === 'add') {
      const dg = level === 1 ? small(r) : D9(r), ld = level === 1 ? lead14 : lead19;
      const a = makeNum(r, intDigitsCount(r, exp, s1 > 0), s1, dg, ld);
      const b = makeNum(r, intDigitsCount(r, exp, s2 > 0), s2, dg, ld);
      return { op, terms: r() < 0.5 ? [a, b] : [b, a], type };
    }
    // soustraction : a > b
    if (type === 'mix' && level === 1) { s1 = sB; s2 = 0; } // niveau 1 : seul un haut décimal évite la retenue
    const top = level === 1 ? () => ri(r, 5, 9) : level === 3 ? () => (r() < 0.3 ? 0 : ri(r, 0, 9)) : D9(r);
    const a = makeNum(r, intDigitsCount(r, exp, s1 > 0), s1, top, lead19);
    const b = makeNum(r, intDigitsCount(r, exp, s2 > 0), s2, level === 1 ? small(r) : D9(r), level === 1 ? lead14 : lead19);
    return { op, terms: [a, b], type, method: cfg.subMethod };
  }
  if (op === 'mul') {
    const m = cfg.mulDigits;
    const dgA = level === 1 ? () => ri(r, 0, 3) : level === 2 ? () => ri(r, 1, 9) : () => (r() < 0.25 ? 0 : ri(r, 1, 9));
    const dgB = level === 1 ? () => ri(r, 1, 3) : level === 2 ? () => ri(r, 1, 9) : () => (r() < 0.2 ? 0 : ri(r, 1, 9));
    const ldA = level === 1 ? () => ri(r, 1, 3) : lead19, ldB = level === 1 ? () => ri(r, 1, 3) : lead19;
    // multiplicateur : m chiffres significatifs
    const decB = type === 'dec' || (type === 'mix' && r() < 0.35);
    const decA = type === 'dec' || (type === 'mix' && !decB);
    let sB = decB ? ri(r, 1, Math.min(decs, m)) : 0;
    const kB = m - sB;
    let bStr = ''; for (let i = 0; i < m; i++) bStr += String(i === 0 ? ldB() : i === m - 1 && sB ? nz(r, dgB) : dgB());
    if (kB === 0) bStr = bStr; // 0,75
    const b = { m: BigInt(bStr), s: sB };
    // multiplicande : au moins m chiffres significatifs
    const nA = ri(r, m, Math.max(m, exp + (decA ? decs : 0)));
    const sA = decA ? ri(r, 1, Math.min(decs, nA)) : 0;
    let aStr = ''; for (let i = 0; i < nA; i++) aStr += String(i === 0 ? ldA() : i === nA - 1 && sA ? nz(r, dgA) : dgA());
    const a = { m: BigInt(aStr), s: sA };
    return { op, terms: [a, b], type };
  }
  // division
  const d = ri(r, 2, 9);
  if (cfg.divMode === 'reste') {
    let D;
    if (level === 1) {
      const qmax = Math.floor(9 / d), k = intDigitsCount(r, exp, false);
      let s = ''; for (let i = 0; i < k; i++) s += String(ri(r, 1, qmax) * d);
      const last = Number(s[s.length - 1]); const rr = ri(r, 0, Math.min(d - 1, 9 - last));
      s = s.slice(0, -1) + String(last + rr);
      D = { m: BigInt(s), s: 0 };
    } else D = makeNum(r, intDigitsCount(r, exp, false), 0, level === 3 && r() < 0.3 ? () => (r() < 0.4 ? 0 : ri(r, 0, 9)) : D9(r), lead19);
    return { op, terms: [D, dec(d)], type: 'int', divMode: 'reste' };
  }
  // décimale : quotient exact (au plus 2 zéros ajoutés au dividende)
  const t = ri(r, 1, decs + 1);
  const kq = Math.max(0, intDigitsCount(r, exp, true) - (r() < 0.5 ? 1 : 0));
  const dq = level === 1 ? () => ri(r, 1, Math.floor(9 / d)) : level === 3 ? () => (r() < 0.3 ? 0 : ri(r, 0, 9)) : D9(r);
  const q = makeNum(r, kq, t, dq, () => (level === 1 ? ri(r, 1, Math.floor(9 / d)) : ri(r, 1, 9)));
  const D = norm(mul(q, dec(d)));
  return { op, terms: [D, dec(d)], type: 'dec', divMode: 'decimal', q };
}

/** Le calcul respecte-t-il TOUS les réglages ? (le même contrôle est refait, indépendamment, par les tests) */
export function accepts(cfg, c) {
  const lim = P10(cfg.exp);
  const [a, b] = c.terms;
  const under = (x) => scaleTo(x, x.s).m < lim * P10(x.s);
  const decOk = (x) => x.s <= cfg.decs && (x.s === 0 || x.m % 10n !== 0n);
  if (c.op === 'div') {
    const d = Number(b.m);
    if (d < 2 || d > 9 || !under(a)) return false;
    const p = divProps(a, d, cfg.divMode);
    if (cfg.divMode === 'reste') { if (a.s) return false; if (a.m < BigInt(d)) return false; }
    else { if (!a.s || !decOk(a) || a.s !== cfg.decs || p.rest !== 0 || p.extra > 2) return false; if (a.m < BigInt(d)) return false; }
    if (p.q.join('') === '1') return false; // quotient 1 : trop simple
  } else {
    if (!c.terms.every(under) || !c.terms.every(decOk)) return false;
    if (c.terms.some((x) => x.m === 0n)) return false;
    const nd = c.terms.filter((x) => x.s > 0).length;
    if (c.type === 'int' && nd) return false;
    if (c.type === 'dec' && nd !== c.terms.length) return false;
    if (c.type === 'mix' && (nd === 0 || nd === c.terms.length)) return false;
    if (nd && Math.max(...c.terms.map((x) => x.s)) !== cfg.decs) return false;
    if (c.op === 'sub') { const S = Math.max(a.s, b.s); if (scaleTo(a, S).m <= scaleTo(b, S).m) return false; }
    if (c.op === 'mul') {
      let A = a.m.toString(), B = b.m.toString();
      if (B.length > A.length) [A, B] = [B, A];
      if (B.length !== cfg.mulDigits) return false;
      if (/^10*$/.test(A) || /^10*$/.test(B)) return false;                       // × 1, × 10, × 100 : pas un calcul posé
      if (B.length > 1 && B.replace(/0/g, '').length < 2) return false;          // 20, 300 : une seule ligne utile
    }
  }
  return levelOf(c) === cfg.level;
}

export function keyOf(c) { return `${c.op}|${c.terms.map((t) => fmt(t)).join('|')}|${c.divMode || ''}`; }

/** Un calcul conforme aux réglages, ou null si aucun n'est trouvé (combinaison impossible). */
export function generate(cfg, r, avoid = new Set(), tries = 6000) {
  cfg = { ...DEFAULT, ...cfg };
  for (let k = 0; k < tries; k++) {
    const c = candidate(cfg, r);
    if (!c || !accepts(cfg, c)) continue;
    const key = keyOf(c);
    if (avoid.has(key)) continue;
    c.key = key; c.level = cfg.level;
    if (c.op === 'sub') c.method = cfg.subMethod;
    return c;
  }
  return null;
}

/** Série de calculs tous différents ; graine facultative (reproductible). */
export function series(cfg, count, seed = (Math.random() * 2 ** 32) >>> 0) {
  const r = rng(seed), seen = new Set(), out = [];
  const levels = Array.isArray(cfg.levels) && cfg.levels.length ? cfg.levels : [cfg.level];
  for (let i = 0; i < count; i++) {
    const c = generate({ ...cfg, level: levels[i % levels.length] }, r, seen, 3000);
    if (!c) break;
    seen.add(c.key); out.push(c);
  }
  return out;
}

const feasCache = new Map();
/** Les réglages permettent-ils au moins quelques calculs différents ? */
export function feasible(cfg) {
  cfg = { ...DEFAULT, ...cfg };
  const k = JSON.stringify(cfg);
  if (feasCache.has(k)) return feasCache.get(k);
  let ok = false;
  if (cfg.op === 'mul' && cfg.mulDigits > cfg.exp + (cfg.types.includes('int') && cfg.types.length === 1 ? 0 : cfg.decs)) ok = false;
  else if (cfg.op !== 'div' && !cfg.types.length) ok = false;
  else {
    const r = rng(12345);
    const seen = new Set();
    for (let i = 0; i < 3; i++) { const c = generate(cfg, r, seen, 2500); if (c) seen.add(c.key); }
    ok = seen.size >= 2;
  }
  feasCache.set(k, ok);
  return ok;
}
