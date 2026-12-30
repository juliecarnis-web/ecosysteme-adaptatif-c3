// Chapitre 8 — Différencier aire et périmètre. Modules : colorier une figure d'aire et de périmètre donnés, repasser sur le contour (M7). Types : aire et périmètre d'une figure ; comparer les aires et les périmètres de deux figures.
// Niveau 1 : rectangles. Niveau 2 : figures en L (une ou deux encoches) ; paires de même aire ou de même périmètre.
// Niveau 3 : figures en U, en escalier, en croix ; paires construites pour piéger (même aire, périmètres différents, et l'inverse).
// Modules ajoutés : même aire que A et périmètre plus grand ou plus petit (« meme-aire », niveaux 2 et 3), enlever un carreau sans changer le périmètre (« enlever »),
// doubler les côtés d'un rectangle : l'aire est multipliée par 4 (« doubler »).
import { aireEtPerimetreEx, comparerAPEx } from '../gm/fabrique2.js';
import { colorierEx, contourEx } from '../gm/fabrique3.js';
import { memeAireEx, enleverEx, doublerEx } from '../gm/fabrique4.js';
import { mesures, casesDe } from '../rep/quadrillage.js';
import { ri, pick, jusqua, forme, empreinte } from './outils.js';

const fig = (r, niv) => (niv === 1 ? forme(r, { W: ri(r, 2, 6), H: ri(r, 2, 5), encoches: 0 }) : niv === 2 ? forme(r, { W: ri(r, 3, 6), H: ri(r, 3, 5), encoches: ri(r, 1, 2) }) : forme(r, { W: ri(r, 4, 7), H: ri(r, 3, 6), encoches: ri(r, 2, 4), bord: true }));
const M = (L) => mesures(casesDe({ lignes: L }));
const entre = (L, cols = 8, rows = 5) => L.length <= rows && L[0].length <= cols;
export function gen8(r, niv, type = null) {
  const t = type || pick(r, ['ap', 'ap', 'comparer', 'colorier', 'contour', 'enlever', 'doubler', ...(niv > 1 ? ['meme-aire'] : [])]);
  if (t === 'doubler') { const [L, l] = niv === 1 ? [ri(r, 2, 3), ri(r, 1, 2)] : niv === 2 ? [ri(r, 2, 4), ri(r, 2, 3)] : [ri(r, 3, 5), ri(r, 1, 3)]; return { ...doublerEx(L, l), type: t, sig: `x|${L}|${l}` }; }
  if (t === 'enlever') { const A = niv === 1 ? forme(r, { W: ri(r, 3, 5), H: ri(r, 2, 4) }) : forme(r, { W: ri(r, 3, niv === 3 ? 7 : 6), H: ri(r, 3, 5), encoches: ri(r, 1, niv === 3 ? 3 : 2), bord: niv === 3 }); const P = enleverEx(A); return P ? { ...P, type: t, sig: `e|${empreinte(A)}` } : gen8(r, niv, t); }
  if (t === 'meme-aire') return jusqua(() => {
    const A = forme(r, { W: ri(r, 2, 5), H: ri(r, 2, 4), encoches: niv === 3 ? ri(r, 1, 2) : ri(r, 0, 1) }), a = M(A), sens = pick(r, ['plus', 'moins']);
    if (!entre(A) || a.aire < 4 || a.aire > 12) return null;
    for (let k = 0; k < 400; k++) { const w = ri(r, 1, 8), h = ri(r, 1, 5); if (w * h < a.aire) continue; const B = forme(r, { W: w, H: h, encoches: w * h === a.aire ? 0 : ri(r, 1, 3) }); if (!B) continue; const b = M(B); if (b.aire === a.aire && (sens === 'plus' ? b.perimetre > a.perimetre : b.perimetre < a.perimetre) && entre(B)) return { ...memeAireEx(A, sens, B), type: t, sig: `m|${empreinte(A)}|${sens}` }; }
    return null;
  }, 3000);
  if (t === 'contour') { const A = fig(r, niv); return { ...contourEx(A), type: t, sig: `q|${empreinte(A)}` }; }
  if (t === 'colorier') { const A = forme(r, { W: ri(r, 2, niv === 1 ? 5 : 7), H: ri(r, 2, niv === 1 ? 4 : 5), encoches: niv === 1 ? 0 : ri(r, 1, 2) }), m = M(A); return { ...colorierEx(m.aire, m.perimetre, A), type: t, sig: `o|${m.aire}|${m.perimetre}` }; }
  if (t === 'ap') { const A = fig(r, niv); return { ...aireEtPerimetreEx(A), type: t, sig: `a|${empreinte(A)}` }; }
  return jusqua(() => {
    const A = fig(r, niv), B = fig(r, niv), a = M(A), b = M(B), lien = niv === 1 ? null : pick(r, ['aire', 'perimetre', null]);
    if (empreinte(A) === empreinte(B)) return null;
    if (lien === 'aire' && a.aire !== b.aire) return null; if (lien === 'perimetre' && a.perimetre !== b.perimetre) return null;
    if (niv === 3 && a.aire !== b.aire && a.perimetre !== b.perimetre) return null;
    return { ...comparerAPEx(A, B), type: 'comparer', sig: `c|${[empreinte(A), empreinte(B)].join('|')}` };
  }, 3000) || gen8(r, niv, 'ap');
}
