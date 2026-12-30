// Chapitre 5 — Contenances (de l'hL au mL). Types : estimer, convertir, comparer, lire un récipient gradué.
// Modules : tableau de conversion à remplir (M3) ; récipient à remplir (M6), la quantité donnée dans une autre unité aux niveaux 2 et 3 ;
// verres pour remplir une bouteille (niveaux 2 et 3) ; transvasements avec deux récipients (M10, niveaux 2 et 3).
// Récipient : niveau 1 graduations de 100 en 100 mL ; niveau 2 de 50 en 50 mL ou de 10 en 10 cL ; niveau 3 de 25 en 25 mL, de 5 en 5 cL, de 20 en 20 mL.
import { convertirGen, comparerGen, estimerGen, tableauGen } from './mesures.js';
import { remplirEx } from '../gm/fabrique3.js';
import { ecrire, D, convertir } from '../gm/dec.js';
import { recipientEx } from '../gm/fabrique2.js';
import { ri, pick } from './outils.js';
import { verresEx, transvaserEx } from '../gm/fabrique4.js';
import { solution } from '../mod/transvaser.js';
// transvasements possibles (récipients de 2 à 10 L) : niveau 2 en 2 à 4 actions, niveau 3 en 5 actions ou plus
const TV = []; for (let a = 2; a <= 9; a++) for (let b = a + 1; b <= 10; b++) for (let c = 1; c < b; c++) if (c !== a) { const S = solution(a, b, c); if (S) TV.push([a, b, c, S.length]); }
const BOUT = [['1', 'L'], ['1,5', 'L'], ['2', 'L'], ['0,75', 'L'], ['0,5', 'L'], ['50', 'cL'], ['3', 'L'], ['1,25', 'L']], VERRE = [[10, 'cL'], [20, 'cL'], [25, 'cL'], [50, 'cL'], [125, 'mL'], [250, 'mL'], [200, 'mL'], [100, 'mL']];

const GRAD = { 1: [[1000, 100, 200, 'mL'], [100, 10, 20, 'cL']], 2: [[1000, 50, 200, 'mL'], [100, 10, 50, 'cL'], [500, 50, 100, 'mL'], [2000, 100, 500, 'mL']], 3: [[1000, 25, 100, 'mL'], [100, 5, 20, 'cL'], [1000, 20, 100, 'mL'], [50, 5, 10, 'cL']] };
export function gen5(r, niv, type = null) {
  const t = type || pick(r, ['estimer', 'convertir', 'tableau', 'comparer', 'comparer', 'recipient', 'remplir', ...(niv > 1 ? ['verres', 'transvaser'] : [])]);
  if (t === 'transvaser') { const L = TV.filter(([, , , n]) => (niv === 3 ? n >= 5 : n >= 2 && n <= 4)), [a, b, c] = pick(r, L); return { ...transvaserEx(a, b, c), type: t, sig: `tv|${a}|${b}|${c}` }; }
  if (t === 'verres') { for (;;) { const [bv, ub] = pick(r, BOUT), [v, uv] = pick(r, VERRE.filter(([, u]) => niv === 3 || u === 'cL')), cap = Number(String(ecrire(convertir(D(Number(bv.replace(',', '.')) * 100, 2), ub, uv))).replace(/\s|\u202f/g, '')); if (Number.isInteger(cap) && cap % v === 0 && cap / v >= 2 && cap / v <= 15) return { ...verresEx(bv, ub, v, uv), type: t, sig: `ve|${bv}|${ub}|${v}|${uv}` }; } }
  if (t === 'estimer') return estimerGen(r, 'contenance', niv);
  if (t === 'convertir') return convertirGen(r, 'contenance', niv);
  if (t === 'comparer') return comparerGen(r, 'contenance', niv);
  if (t === 'tableau') return tableauGen(r, 'contenance', niv);
  if (t === 'remplir') {
    const [max, pas, et, u] = pick(r, GRAD[niv]), v = ri(r, 1, max / pas - 1) * pas;
    // niveau 2 et 3 : la quantité est donnée dans une autre unité (L ou cL pour un récipient gradué en mL)
    const uc = niv === 1 ? u : pick(r, u === 'mL' ? ['L', 'cL', 'mL'] : ['L', 'cL']), cible = ecrire(convertir(D(v), u, uc));
    return { ...remplirEx(max, pas, et, u, cible, uc), type: t, sig: `p|${max}|${pas}|${v}|${uc}` };
  }
  const [max, pas, et, u] = pick(r, GRAD[niv]), niveau = ri(r, 1, max / pas - 1) * pas;
  return { ...recipientEx(max, pas, et, niveau, u), type: 'recipient', sig: `r|${max}|${pas}|${niveau}|${u}` };
}
