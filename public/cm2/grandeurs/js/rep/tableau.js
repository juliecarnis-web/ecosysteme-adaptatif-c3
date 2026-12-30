// Tableau de conversion (longueurs, masses, contenances, aires).
// { t: 'tableau', famille, nombre: '3,5', u: 'km', vers: 'm', etape: 'vide' | 'place' | 'virgule' | 'fin', de?: 'km', a?: 'mm' }
//  - place : les chiffres du nombre, le chiffre des unités dans la colonne de son unité, la virgule après cette colonne ;
//  - virgule : la virgule déplacée après la colonne de l'unité demandée (flèche) ;
//  - fin : les zéros ajoutés (dans un cadre pointillé) et le résultat.
// Aires : deux colonnes par unité. Masses : deux colonnes sans nom entre t et kg (1 t = 1 000 kg).
import { svg, el, txt, COUL, FONT } from './svg.js';
import { FAMILLES, lire, chiffres } from '../gm/dec.js';

const CW = 58, HH = 44, RH = 58;
/** Position (indice de sous-colonne) de chaque chiffre d'un nombre écrit dans l'unité u. */
export function placer(fam, nombre, u) {
  const F = FAMILLES[fam], x = typeof nombre === 'string' ? lire(nombre) : nombre, { s, d } = chiffres(x);
  const ucol = (F.u.indexOf(u) + 1) * F.pas - 1; // sous-colonne du chiffre des unités
  return [...s].map((c, j) => ({ c, col: ucol - (s.length - 1 - j - d) }));
}
/** Les chiffres du résultat : ceux du nombre, plus des zéros (encadrés) dans les colonnes vides
 *  entre le nombre et la colonne de l'unité demandée. On ne retire aucun chiffre (7 6 0 dam → 7,60 km, qui s'écrit 7,6 km). */
export function resultat(fam, nombre, u, vers) {
  const F = FAMILLES[fam], A = placer(fam, nombre, u), cv = (F.u.indexOf(vers) + 1) * F.pas - 1;
  const c0 = Math.min(A[0].col, cv), c1 = Math.max(A.at(-1).col, cv), par = new Map(A.map((a) => [a.col, a.c]));
  const R = []; for (let c = c0; c <= c1; c++) R.push(par.has(c) ? { c: par.get(c), col: c, ajout: false } : { c: '0', col: c, ajout: true });
  return R;
}
export function tableau(o) {
  const F = FAMILLES[o.famille], P = F.pas, n = F.u.length * P; // n : sous-colonnes des unités de la leçon
  const et = o.etape || (o.nombre ? 'place' : 'vide');
  let A = o.nombre ? placer(o.famille, o.nombre, o.u) : [];
  if (et === 'fin') A = resultat(o.famille, o.nombre, o.u, o.vers);
  // nombre trop grand ou trop petit pour les unités de la leçon : colonnes grises sans nom ajoutées à gauche ou à droite
  const cols = A.map((a) => a.col), gl = Math.max(0, Math.ceil(-Math.min(0, ...cols) / P)), gr = Math.max(0, Math.ceil((Math.max(n - 1, ...cols) - n + 1) / P));
  const U = [...Array(gl).fill(''), ...F.u, ...Array(gr).fill('')], N = U.length * P;
  A = A.map((a) => ({ ...a, col: a.col + gl * P }));
  const W = N * CW / (P === 2 ? 1.25 : 1), cw = W / N, H = HH + RH + 30;
  const uc = (u) => (U.indexOf(u) + 1) * P; // bord droit de la colonne de l'unité (en sous-colonnes)
  let g = '';
  // en-têtes
  U.forEach((u, i) => {
    const x = i * P * cw, w = P * cw, vide = u === '', cible = u && (u === o.vers && et !== 'place' && et !== 'vide'), dep = u && u === o.u;
    g += el('rect', { x, y: 0, width: w, height: HH, fill: vide ? '#f1f1ef' : cible ? COUL.filet : COUL.bleuClair, stroke: COUL.bleu, 'stroke-width': 1.5 });
    if (!vide) g += txt(x + w / 2, HH / 2, u, { 'font-size': 21, 'font-weight': 700, fill: cible ? '#fff' : COUL.bleu, 'text-decoration': dep && et !== 'vide' ? 'underline' : null });
    g += el('rect', { x, y: HH, width: w, height: RH, fill: vide ? '#f1f1ef' : '#fff', stroke: COUL.bleu, 'stroke-width': 1.5 });
    if (P === 2) g += el('line', { x1: x + cw, y1: HH + 4, x2: x + cw, y2: HH + RH - 4, stroke: COUL.bleu, 'stroke-width': 0.8, 'stroke-dasharray': '3 4' });
  });
  // chiffres
  for (const a of A) {
    const cx = (a.col + 0.5) * cw, cy = HH + RH / 2;
    if (a.ajout) g += el('rect', { x: cx - 15, y: cy - 19, width: 30, height: 38, rx: 6, fill: 'none', stroke: COUL.rouge, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
    g += txt(cx, cy + 1, a.c, { 'font-size': 30, 'font-weight': 700, fill: a.ajout ? COUL.rouge : COUL.encre });
  }
  // virgule(s)
  const virg = (u, plein) => { const x = uc(u) * cw; return el('circle', { cx: x, cy: HH + RH - 12, r: 5.5, fill: plein ? COUL.rouge : '#fff', stroke: COUL.rouge, 'stroke-width': 2 }); };
  if (et === 'place' && o.u) g += virg(o.u, true);
  if ((et === 'virgule' || et === 'fin') && o.vers) {
    const x1 = uc(o.u) * cw, x2 = uc(o.vers) * cw;
    if (x1 !== x2) {
      g += virg(o.u, false);
      const y = HH + RH + 12, dir = Math.sign(x2 - x1);
      g += el('path', { d: `M${x1} ${HH + RH - 4} Q${x1} ${y + 6} ${x1 + dir * 10} ${y + 6} L${x2 - dir * 10} ${y + 6} Q${x2} ${y + 6} ${x2} ${HH + RH - 2}`, fill: 'none', stroke: COUL.rouge, 'stroke-width': 2 });
      g += el('path', { d: `M${x2 - 6} ${HH + RH + 6} L${x2} ${HH + RH - 2} L${x2 + 6} ${HH + RH + 6}`, fill: 'none', stroke: COUL.rouge, 'stroke-width': 2 });
    }
    g += virg(o.vers, true);
  }
  const lab = o.nombre ? `Tableau de conversion : ${o.nombre} ${o.u}${o.vers && et !== 'place' ? ` exprimé en ${o.vers}` : ''}` : 'Tableau de conversion';
  return svg('r-tableau', [-2, -2, W + 4, H + 4], lab, `<g style="${FONT}">${g}</g>`, { px: Math.min(W + 4, 640) });
}
