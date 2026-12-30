// Outils communs aux générateurs : aléatoire à graine (même graine = même exercice), nombres décimaux tirés au hasard,
// figures sur quadrillage sans trou, empreinte d'une figure (identique si on la tourne ou la retourne).
import { ecrire, D, convertir, lire } from '../gm/dec.js';
export function rng(seed) { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const pick = (r, A) => A[Math.floor(r() * A.length)];
export function melange(r, A) { const L = [...A]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; }
/** Répète f jusqu'à un résultat (f renvoie null quand un contrôle échoue). */
export function jusqua(f, n = 400) { for (let i = 0; i < n; i++) { const x = f(i); if (x) return x; } return null; }
/** Nombre décimal (texte français) : n chiffres significatifs entre min et max, d décimales au plus, jamais terminé par 0 après la virgule. */
export function decimal(r, min, max, d) { const k = 10 ** d, v = ri(r, Math.round(min * k), Math.round(max * k)); return ecrire(D(v, d)); }
/** Nombre décimal x dans l'unité u, dont la conversion en v a au plus dmax décimales et au plus 7 chiffres. */
export const convOk = (x, u, v, dmax = 3) => { const y = convertir(lire(x), u, v); return y.d <= dmax && Math.abs(y.n) < 1e7 && y.n !== 0; };

// ───── Figures sur quadrillage ─────
export const versLignes = (C, W, H) => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (C.has(`${x},${y}`) ? '#' : '.')).join(''));
/** Pas de trou et d'un seul tenant. */
export function saine(C, W, H) {
  if (!C.size) return false;
  const vu = new Set(), [d] = C, pile = [d]; vu.add(d);
  while (pile.length) { const [x, y] = pile.pop().split(',').map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = `${x + a},${y + b}`; if (C.has(k) && !vu.has(k)) { vu.add(k); pile.push(k); } } }
  if (vu.size !== C.size) return false;
  const ext = new Set(['-1,-1']), p2 = ['-1,-1'];
  while (p2.length) { const [x, y] = p2.pop().split(',').map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, k = `${X},${Y}`; if (X < -1 || Y < -1 || X > W || Y > H || ext.has(k) || C.has(k)) continue; ext.add(k); p2.push(k); } }
  return (W + 2) * (H + 2) - ext.size === C.size;
}
/** Rectangle W × H privé de « encoches » (blocs pris dans les coins ou au milieu d'un bord). */
export function forme(r, { W, H, encoches = 0, bord = false }) {
  return jusqua(() => {
    const C = new Set(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) C.add(`${x},${y}`);
    for (let k = 0; k < encoches; k++) {
      const w = ri(r, 1, Math.max(1, W - 2)), h = ri(r, 1, Math.max(1, H - 2)), mil = bord && r() < 0.5;
      let x0 = r() < 0.5 ? 0 : W - w, y0 = r() < 0.5 ? 0 : H - h;
      if (mil) { if (r() < 0.5) { x0 = ri(r, 1, Math.max(1, W - w - 1)); } else { y0 = ri(r, 1, Math.max(1, H - h - 1)); } }
      for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) C.delete(`${x},${y}`);
    }
    if (!saine(C, W, H) || C.size < 3) return null;
    // la figure touche les 4 bords du cadre
    const XY = [...C].map((c) => c.split(',').map(Number)); if (Math.min(...XY.map((p) => p[0])) || Math.min(...XY.map((p) => p[1])) || Math.max(...XY.map((p) => p[0])) !== W - 1 || Math.max(...XY.map((p) => p[1])) !== H - 1) return null;
    if (encoches && C.size === W * H) return null;
    return versLignes(C, W, H);
  });
}
/** Empreinte d'une figure : la même pour ses 8 positions (tournée, retournée). */
export function empreinte(lignes) {
  let M = lignes.map((l) => [...l]); const V = [];
  for (let k = 0; k < 4; k++) { M = M[0].map((_, x) => M.map((l) => l[x]).reverse()); V.push(M.map((l) => l.join('')).join('/'), M.map((l) => [...l].reverse().join('')).join('/')); }
  return V.sort()[0];
}
