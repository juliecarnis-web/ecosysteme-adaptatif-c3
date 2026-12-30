// Chapitre 0 — Comparer, estimer, convertir (longueurs). Types : estimer, convertir (× et ÷), comparer, mesurer à la règle.
// Modules : tableau de conversion à remplir (M3) ; règle graduée (M4) : construire au millimètre (cm et mm, mm, dm), mesurer un objet
// hors du 0 avec deux repères (niveaux 2 et 3), ligne brisée (niveau 3) ; ranger des longueurs écrites dans des unités différentes (M8, niveaux 2 et 3).
// Mesurer : niveau 1 en centimètres entiers, niveau 2 en cm et mm, niveau 3 objet qui ne commence pas au 0 de la règle.
import { convertirGen, comparerGen, estimerGen, tableauGen } from './mesures.js';
import { construireEx, reperesEx, briseeEx, rangerEx } from '../gm/fabrique4.js';
import { ecrire, D } from '../gm/dec.js';
import { mesurerEx } from '../gm/fabrique.js';
import { ri, pick } from './outils.js';
import { longueurVraie } from './vraisemblable.js';

export const TYPES0 = ['estimer', 'convertir', 'comparer', 'mesurer', 'tableau', 'regle', 'reperes', 'brisee', 'ranger'];
const nonRond = (r, a, b) => { let x; do x = ri(r, a, b); while (x % 10 === 0); return x; };
const ECR = { mm: (x) => String(x), cm: (x) => ecrire(D(x, 1)), dm: (x) => ecrire(D(x, 2)), m: (x) => ecrire(D(x, 3)) };
export function gen0(r, niv, type = null) {
  const t = type || pick(r, ['estimer', 'convertir', 'tableau', 'comparer', 'comparer', 'mesurer', 'regle', ...(niv > 1 ? ['reperes', 'ranger'] : []), ...(niv === 3 ? ['brisee'] : [])]);
  if (t === 'estimer') return estimerGen(r, 'longueur', niv);
  if (t === 'convertir') return convertirGen(r, 'longueur', niv);
  if (t === 'comparer') return comparerGen(r, 'longueur', niv);
  if (t === 'tableau') return tableauGen(r, 'longueur', niv);
  if (t === 'regle') { const mm = nonRond(r, 15, 118), en = niv === 1 ? pick(r, ['cm', 'cmmm']) : niv === 2 ? pick(r, ['mm', 'cm']) : pick(r, ['dm', 'mm', 'cmmm']); return { ...construireEx(mm, en), type: 'regle', sig: `g|${mm}|${en}` }; }
  if (t === 'reperes') { const [obj, mm] = longueurVraie(r, 20, 85, 1), depart = niv === 2 ? ri(r, 1, 4) * 10 : nonRond(r, 8, 45); return { ...reperesEx(obj, depart, mm, niv === 2 ? 'mm' : 'cm'), type: 'reperes', sig: `p|${obj}|${depart}|${mm}` }; }
  if (t === 'brisee') { const a = nonRond(r, 18, 55), b = nonRond(r, 18, 55), c = ri(r, 15, 50), total = a + b + c; return { ...briseeEx(a, b, total), type: 'brisee', sig: `b|${a}|${b}|${total}` }; }
  if (t === 'ranger') { // trois longueurs proches (moins de 12 mm d'écart), chacune dans une autre unité
    const x = ri(r, 45, 95), E = [x, x + ri(r, 1, 6), x - ri(r, 1, 6)].map((v, i, A) => (A.indexOf(v) === i ? v : v + 7));
    const U = niv === 2 ? pick(r, [['cm', 'mm', 'cm'], ['mm', 'cm', 'mm'], ['cm', 'mm', 'mm']]) : pick(r, [['cm', 'mm', 'dm'], ['dm', 'cm', 'mm'], ['mm', 'dm', 'm'], ['m', 'cm', 'mm']]);
    const ord = [0, 1, 2].sort(() => r() - 0.5), L = ord.map((k) => [ECR[U[k]](E[k]), U[k]]);
    return { ...rangerEx(L), type: 'ranger', sig: `r|${L.flat().join('|')}` };
  }
  const [obj, mm] = niv === 1 ? longueurVraie(r, 30, 120, 10) : longueurVraie(r, 21, 118, 1), depart = niv === 3 ? ri(r, 1, 4) * 10 : 0;
  return { ...mesurerEx(obj, mm, { depart }), type: 'mesurer', sig: `m|${obj}|${mm}|${depart}` };
}
