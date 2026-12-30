// Droite des sauts (monnaie par complément) et frise du temps (durées).
// { t: 'sauts', points: [{ v: valeur (entier : centimes, secondes…), lab: '6,75 €' }], sauts: [{ de: 0, a: 1, lab: '+ 0,25 €' }], cache: [indices des étiquettes à trouver] }
// Les points sont placés à leur valeur (échelle) ; deux points trop proches sont écartés pour rester lisibles.
import { svg, el, txt, COUL, FONT } from './svg.js';

export function sauts(o) {
  const P = o.points, W = o.largeur || 560, m = 46, v0 = P[0].v, v1 = P.at(-1).v, ech = (W - 2 * m) / ((v1 - v0) || 1);
  const X = P.map((p) => m + (p.v - v0) * ech);
  for (let k = 1; k < X.length; k++) if (X[k] - X[k - 1] < 92) X[k] = X[k - 1] + 92;
  const Wt = X.at(-1) + m, y = 120;
  let g = el('line', { x1: 8, y1: y, x2: Wt - 8, y2: y, stroke: COUL.encre, 'stroke-width': 2.5 }) + el('path', { d: `M${Wt - 18} ${y - 7} L${Wt - 6} ${y} L${Wt - 18} ${y + 7}`, fill: 'none', stroke: COUL.encre, 'stroke-width': 2.5 });
  P.forEach((p, k) => {
    g += el('line', { x1: X[k], y1: y - 10, x2: X[k], y2: y + 10, stroke: COUL.encre, 'stroke-width': 2.5 });
    g += (o.cache || []).includes(k) ? el('rect', { x: X[k] - 30, y: y + 18, width: 60, height: 30, rx: 6, fill: '#fff', stroke: COUL.encre, 'stroke-dasharray': '4 3' }) + txt(X[k], y + 33, '?', { 'font-size': 20, 'font-weight': 700 }) : txt(X[k], y + 33, p.lab, { 'font-size': 20, 'font-weight': 700, fill: COUL.encre });
  });
  for (const s of o.sauts) {
    const a = X[s.de], b = X[s.a], h = Math.min(70, 26 + (b - a) * 0.22), mx = (a + b) / 2;
    g += el('path', { d: `M${a} ${y - 6} Q${mx} ${y - 6 - 2 * h} ${b} ${y - 6}`, fill: 'none', stroke: COUL.filet, 'stroke-width': 3 });
    g += el('path', { d: `M${b - 10} ${y - 18} L${b} ${y - 6} L${b - 13} ${y - 3}`, fill: 'none', stroke: COUL.filet, 'stroke-width': 3, 'stroke-linejoin': 'round' });
    g += s.cache ? el('rect', { x: mx - 40, y: y - 6 - h - 30, width: 80, height: 30, rx: 6, fill: '#fff', stroke: COUL.filet, 'stroke-dasharray': '4 3' }) + txt(mx, y - h - 21, '?', { 'font-size': 20, 'font-weight': 700, fill: COUL.bleu })
      : txt(mx, y - h - 20, s.lab, { 'font-size': 20, 'font-weight': 700, fill: COUL.bleu });
  }
  const lab = `${o.titre || 'Droite des sauts'} : de ${P[0].lab} à ${P.at(-1).lab}, ${o.sauts.map((s) => (s.cache ? 'un saut à trouver' : `saut de ${s.lab.replace('+ ', '')}`)).join(', ')}`;
  return svg('r-sauts', [0, 10, Wt, 168], lab, `<g style="${FONT}">${g}</g>`, { px: Math.min(Wt, 640) });
}
