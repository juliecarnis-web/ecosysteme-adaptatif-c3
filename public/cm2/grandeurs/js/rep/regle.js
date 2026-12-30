// Règle graduée (cm et mm), avec un objet posé contre elle.
// { t: 'regle', cm: 12, objet: { type: 'crayon' | 'barre' | 'clou' | 'gomme', depart: mm, mm: longueur en mm, couleur? }, lire: true (flèches de lecture), titre? (« côté a ») }
// Échelle : 1 mm = 5 unités du dessin. Une graduation par mm ; trait long au cm, moyen au demi-cm.
import { svg, el, txt, COUL, FONT } from './svg.js';

export const MM = 5;
export function objet(o, y) {
  const x0 = o.depart * MM, L = o.mm * MM, h = 22, c = o.couleur || '#f2b632';
  if (o.type === 'crayon') {
    const p = Math.min(28, L * 0.2);
    return el('rect', { x: x0, y: y - h / 2, width: L - p, height: h, fill: c, stroke: COUL.encre, 'stroke-width': 1.5 })
      + el('rect', { x: x0, y: y - h / 2, width: Math.min(16, L * 0.1), height: h, fill: '#e8a0a0', stroke: COUL.encre, 'stroke-width': 1.5 })
      + el('path', { d: `M${x0 + L - p} ${y - h / 2} L${x0 + L} ${y} L${x0 + L - p} ${y + h / 2} Z`, fill: '#f5deb3', stroke: COUL.encre, 'stroke-width': 1.5 })
      + el('path', { d: `M${x0 + L - p * 0.3} ${y - h * 0.15} L${x0 + L} ${y} L${x0 + L - p * 0.3} ${y + h * 0.15} Z`, fill: COUL.encre });
  }
  if (o.type === 'clou') return el('rect', { x: x0, y: y - 9, width: 7, height: 18, fill: '#9e9e9e', stroke: COUL.encre }) + el('path', { d: `M${x0 + 7} ${y - 3} L${x0 + L - 8} ${y - 3} L${x0 + L} ${y} L${x0 + L - 8} ${y + 3} L${x0 + 7} ${y + 3} Z`, fill: '#bdbdbd', stroke: COUL.encre });
  return el('rect', { x: x0, y: y - h / 2, width: L, height: h, rx: o.type === 'gomme' ? 6 : 2, fill: o.type === 'gomme' ? '#f8bbd0' : c, stroke: COUL.encre, 'stroke-width': 1.5 });
}
export function regle(o) {
  const n = o.cm || 10, W = n * 10 * MM, yR = 54, H = 62;
  let g = el('rect', { x: -14, y: yR, width: W + 28, height: H, rx: 4, fill: '#fff8d6', stroke: COUL.encre, 'stroke-width': 1.5 });
  for (let k = 0; k <= n * 10; k++) {
    const x = k * MM, l = k % 10 ? (k % 5 ? 9 : 15) : 22;
    g += el('line', { x1: x, y1: yR, x2: x, y2: yR + l, stroke: COUL.encre, 'stroke-width': k % 10 ? 0.9 : 1.6 });
    if (!(k % 10)) g += txt(x, yR + 36, String(k / 10), { 'font-size': 15, 'font-weight': 700, fill: COUL.encre });
  }
  g += txt(W + 2, yR + 52, 'cm', { 'font-size': 12, fill: COUL.gris, 'text-anchor': 'end' });
  let lab = `Règle graduée de ${n} cm`;
  if (o.titre) { g += txt(-14, yR - 41, o.titre, { 'font-size': 15, 'font-weight': 700, fill: COUL.encre, 'text-anchor': 'start' }); lab = `${o.titre} : ${lab.toLowerCase()}`; }
  if (o.objet) {
    g += objet(o.objet, yR - 18);
    lab += `, avec un objet posé de la graduation ${o.objet.depart / 10} à la graduation ${(o.objet.depart + o.objet.mm) / 10}`.replace(/\./g, ',');
    if (o.lire) for (const v of [o.objet.depart, o.objet.depart + o.objet.mm]) g += el('line', { x1: v * MM, y1: yR - 34, x2: v * MM, y2: yR + 24, stroke: COUL.rouge, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
  }
  return svg('r-regle', [-18, yR - (o.titre ? 52 : 44), W + 36, H + (o.titre ? 56 : 48)], lab, `<g style="${FONT}">${g}</g>`, { px: Math.min(W + 36, 680) });
}
