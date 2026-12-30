// Chapitre 7 — Comparer et calculer des aires. Modules : colorier une figure d'aire donnée (M7), avec 1 carreau = 4 ou 9 cm² (« unite »), avec des demi-carreaux (« demi ») ; tableau de conversion des aires à remplir (M3). Types : aire en comptant les carreaux, aire d'un rectangle, exercice du manuel
// (comparer A et B, aire de A dans une autre unité, aire de B), convertir une aire, comparer deux aires, lire une aire avec des demi-carreaux (« demi-lire », niveaux 2 et 3).
// Niveau 1 : petites figures (une encoche au plus), cm² et dm². Niveau 2 : figures en L, U, deux encoches ; dm² et m². Niveau 3 : jusqu'à 3 encoches ; m² ↔ cm² (× 10 000), 0,0…
import { aireComptageEx, aireRectEx, aireAB } from '../gm/fabrique2.js';
import { convertirEx, comparerEx } from '../gm/fabrique.js';
import { tableauEx, colorierEx } from '../gm/fabrique3.js';
import { uniteEx, demiEx, demiLireEx } from '../gm/fabrique4.js';
import { mesures, casesDe } from '../rep/quadrillage.js';
import { placer, resultat } from '../rep/tableau.js';
import { convertir, lire, ecrire, D, ecart } from '../gm/dec.js';
import { ri, pick, jusqua, forme, empreinte } from './outils.js';

const U = ['m²', 'dm²', 'cm²'];
const fig = (r, niv) => forme(r, niv === 1 ? { W: ri(r, 2, 5), H: ri(r, 2, 4), encoches: ri(r, 0, 1) } : niv === 2 ? { W: ri(r, 3, 6), H: ri(r, 3, 5), encoches: ri(r, 1, 2), bord: true } : { W: ri(r, 4, 7), H: ri(r, 3, 6), encoches: ri(r, 2, 3), bord: true });
const UNITES_AB = { 1: [['cm²', 'dm²', 'cm²'], ['dm²', 'cm²', 'dm²']], 2: [['dm²', 'm²', 'dm²'], ['m²', 'dm²', 'm²'], ['dm²', 'cm²', 'cm²'], ['cm²', 'dm²', 'dm²']], 3: [['cm²', 'm²', 'cm²'], ['m²', 'cm²', 'm²'], ['dm²', 'm²', 'cm²'], ['m²', 'dm²', 'cm²']] };
/** Figure avec des demi-carreaux (lignes : '#' carreau, '/' demi-carreau en bas à gauche) : coins en haut à droite coupés, ou demi-carreaux ajoutés à droite. */
export function figDemi(r, niv, impair = false) {
  return jusqua(() => {
    const L = forme(r, { W: ri(r, 2, niv === 3 ? 6 : 5), H: ri(r, 2, 4), encoches: niv === 3 ? ri(r, 0, 2) : ri(r, 0, 1) }).map((l) => [...l, '.']), H = L.length, W = L[0].length;
    const has = (x, y) => y >= 0 && y < H && x >= 0 && x < W && L[y][x] === '#';
    const cand = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (has(x, y) && !has(x, y - 1) && !has(x + 1, y)) cand.push(['c', x, y]); if (!has(x, y) && has(x - 1, y) && L[y][x] === '.') cand.push(['a', x, y]); }
    const n = impair ? pick(r, niv === 3 ? [1, 3] : [1]) : ri(r, 2, niv === 3 ? 4 : 3), choix = [];
    for (let k = 0; k < n && cand.length; k++) { const [c] = cand.splice(ri(r, 0, cand.length - 1), 1); if (!choix.some(([, x, y]) => x === c[1] && y === c[2])) choix.push(c); }
    if (choix.length !== n) return null; for (const [, x, y] of choix) L[y][x] = '/';
    const R = L.map((l) => l.join('')); return R.every((l) => l.endsWith('.')) ? R.map((l) => l.slice(0, -1)) : R;
  });
}
export function gen7(r, niv, type = null) {
  const t = type || pick(r, ['comptage', 'rect', 'ab', 'ab', 'conv', 'comparer', 'tableau', 'colorier', 'unite', ...(niv > 1 ? ['demi', 'demi-lire'] : [])]);
  if (t === 'unite') { const par = niv === 3 ? pick(r, [4, 9]) : 4, n = ri(r, 3, par === 9 ? 6 : 10), A = forme(r, { W: Math.min(n, ri(r, 2, 5)), H: 2, encoches: 0 }), ex = A.join('').length === n ? A : (() => { const R = []; for (let k = 0; k < n; k += 4) R.push('#'.repeat(Math.min(4, n - k)).padEnd(4, '.')); return R; })(); return { ...uniteEx(n * par, par, ex), type: t, sig: `u|${n}|${par}` }; }
  if (t === 'demi') { const A = figDemi(r, niv, true); return { ...demiEx(A), type: t, sig: `d|${A.join('/')}` }; }
  if (t === 'demi-lire') { const A = figDemi(r, niv); return { ...demiLireEx(A), type: t, sig: `dl|${A.join('/')}` }; }
  if (t === 'colorier') { const A = forme(r, { W: ri(r, 2, niv === 1 ? 4 : 7), H: ri(r, 2, 4), encoches: niv === 1 ? 0 : ri(r, 0, 2) }), a = mesures(casesDe({ lignes: A })).aire; return { ...colorierEx(a, null, A), type: t, sig: `o|${a}` + (niv > 1 ? `|${empreinte(A)}` : '') }; }
  if (t === 'tableau') return jusqua(() => { const P = gen7(r, niv, 'conv'), { nombre, u, vers } = P.donnees; if ([...placer('aire', nombre, u), ...resultat('aire', nombre, u, vers)].some((a) => a.col < 0 || a.col >= 6)) return null; return { ...tableauEx(nombre, u, vers), type: 'tableau', sig: `T|${nombre}|${u}|${vers}` }; });
  if (t === 'comptage') { const A = fig(r, niv), u = pick(r, niv === 1 ? ['cm²'] : U); return { ...aireComptageEx(A, u), type: t, sig: `n|${empreinte(A)}|${u}` }; }
  if (t === 'rect') { const L = ri(r, 2, niv === 1 ? 6 : 10), l = ri(r, 2, niv === 1 ? 5 : 8), u = pick(r, niv === 1 ? ['cm²'] : U); const [a, b] = L >= l ? [L, l] : [l, L]; return { ...aireRectEx(a, b, u), type: t, sig: `r|${a}x${b}|${u}` }; }
  if (t === 'ab') { const A = fig(r, niv), [uA, versA, uB] = pick(r, UNITES_AB[niv]), L = ri(r, 2, niv === 1 ? 6 : 8), l = ri(r, 2, niv === 1 ? 5 : 6); return { ...aireAB(A, uA, versA, [Math.max(L, l), Math.min(L, l)], uB), type: t, sig: `a|${empreinte(A)}|${uA}|${versA}|${Math.max(L, l)}x${Math.min(L, l)}|${uB}` }; }
  if (t === 'conv') return jusqua(() => {
    const u = pick(r, U), v = pick(r, U.filter((x) => x !== u && (niv === 3 || Math.abs(ecart(x, u)) === 2))), x = niv === 1 ? String(ri(r, 2, 95)) : niv === 2 ? ecrire(D(ri(r, 11, 999), 1)) : ecrire(D(ri(r, 1, 9999), 2)), y = convertir(lire(x), u, v);
    if (y.d > 4 || y.n === 0 || y.n >= 1e7) return null; return { ...convertirEx(x, u, v), type: t, sig: `c|${x}|${u}|${v}` };
  });
  return jusqua(() => {
    const ua = pick(r, U), ub = pick(r, U.filter((x) => x !== ua && (niv === 3 || Math.abs(ecart(x, ua)) === 2))), a = niv === 1 ? String(ri(r, 1, 9)) : ecrire(D(ri(r, 11, 99), 1)), A = convertir(lire(a), ua, ub);
    if (A.d > 2 || A.n >= 1e7) return null; const B = pick(r, [A, D(A.n + ri(r, 1, 30), A.d), D(Math.max(1, A.n - ri(r, 1, 30)), A.d)]);
    return { ...comparerEx(a, ua, ecrire(B), ub), type: 'comparer', sig: `k|${a}|${ua}|${ecrire(B)}|${ub}` };
  });
}
