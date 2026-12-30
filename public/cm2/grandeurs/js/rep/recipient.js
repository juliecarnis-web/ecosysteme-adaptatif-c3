// Récipient gradué (verre doseur).
// { t: 'recipient', max: 1000, pas: 100, niveau: 650, u: 'mL', etiquettes: 200 (une étiquette tous les … ; défaut : 2 pas), sansGrad: true (seule la contenance est écrite) }
// Valeurs entières dans l'unité u. Le niveau du liquide est exact : il tombe sur la graduation.
import { svg, el, txt, COUL, FONT } from './svg.js';
import { ecrire, D } from '../gm/dec.js';

export function recipient(o) {
  const H = 260, top = 40, bas = top + H, L = 150, x0 = 60, k = H / o.max, et = o.etiquettes || o.pas * 2;
  const yN = bas - (o.niveau || 0) * k;
  let g = '';
  if (o.niveau) g += el('path', { d: `M${x0 + 3} ${yN} L${x0 + L - 3} ${yN} L${x0 + L - 3} ${bas - 3} Q${x0 + L / 2} ${bas + 2} ${x0 + 3} ${bas - 3} Z`, fill: '#9fd3f0', 'fill-opacity': 0.85 }) + el('line', { x1: x0 + 3, y1: yN, x2: x0 + L - 3, y2: yN, stroke: '#1976d2', 'stroke-width': 2.5 });
  g += el('path', { d: `M${x0} ${top - 14} L${x0} ${bas} Q${x0 + L / 2} ${bas + 8} ${x0 + L} ${bas} L${x0 + L} ${top - 14} L${x0 + L + 14} ${top - 24}`, fill: 'none', stroke: COUL.encre, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  g += el('path', { d: `M${x0 + L} ${top + 10} Q${x0 + L + 44} ${top + 20} ${x0 + L + 40} ${top + 80} Q${x0 + L + 36} ${top + 120} ${x0 + L} ${top + 130}`, fill: 'none', stroke: COUL.encre, 'stroke-width': 5 });
  if (o.sansGrad) { g += txt(x0 + L / 2, top - 30, `${ecrire(D(o.max))} ${o.u}`, { 'font-size': 32, 'font-weight': 700, fill: COUL.encre }); } else for (let v = o.pas; v <= o.max; v += o.pas) {
    const y = bas - v * k, grand = v % et === 0;
    g += el('line', { x1: x0, y1: y, x2: x0 + (grand ? 34 : 20), y2: y, stroke: COUL.encre, 'stroke-width': grand ? 2 : 1.2 });
    if (grand) g += txt(x0 - 8, y, `${ecrire(D(v))}`, { 'font-size': 15, 'font-weight': 700, 'text-anchor': 'end', fill: COUL.encre });
  }
  if (!o.sansGrad) g += txt(x0 - 8, top - 22, o.u, { 'font-size': 15, 'font-weight': 700, 'text-anchor': 'end', fill: COUL.gris });
  const lab = o.sansGrad ? `Récipient de ${ecrire(D(o.max))} ${o.u}, sans graduations, ${o.niveau ? `qui contient ${ecrire(D(o.niveau))} ${o.u}` : 'vide'}` : `Récipient gradué jusqu’à ${ecrire(D(o.max))} ${o.u}, graduations de ${ecrire(D(o.pas))} en ${ecrire(D(o.pas))} ${o.u}${o.niveau ? ' ; le liquide arrive à une graduation' : ', vide'}`;
  return svg('r-recipient', o.sansGrad ? [0, -20, x0 + L + 60, bas + 36] : [0, 0, x0 + L + 60, bas + 16], lab, `<g style="${FONT}">${g}</g>`, { px: 230 });
}
