// Chaîne des unités (fiches mémo) : les unités dans des cases, « × 10 » au-dessus (vers l'unité plus petite), « ÷ 10 » au-dessous.
// { t: 'unites', u: ['km', …, 'mm'], pas: ['10', …] (un par intervalle ; défaut 10), fort: 'm' (unité de référence) }
import { svg, el, txt, COUL, FONT } from './svg.js';

export function unites(o) {
  const U = o.u, n = U.length, W = 74, G = 22, H = 44, y = 52, P = o.pas || U.slice(1).map(() => '10');
  let g = '';
  U.forEach((u, i) => { const x = i * (W + G), f = u === o.fort; g += el('rect', { x, y, width: W, height: H, rx: 10, fill: f ? COUL.filet : COUL.bleuClair, stroke: COUL.bleu, 'stroke-width': 2 }) + txt(x + W / 2, y + H / 2, u, { 'font-size': 22, 'font-weight': 700, fill: f ? '#fff' : COUL.bleu }); });
  P.forEach((p, i) => {
    const a = i * (W + G) + W * 0.55, b = (i + 1) * (W + G) + W * 0.45, m = (a + b) / 2;
    g += el('path', { d: `M${a} ${y - 3} Q${m} ${y - 34} ${b} ${y - 3}`, fill: 'none', stroke: COUL.filet, 'stroke-width': 2 }) + el('path', { d: `M${b - 9} ${y - 9} L${b} ${y - 2} L${b - 11} ${y - 1}`, fill: 'none', stroke: COUL.filet, 'stroke-width': 2 });
    g += el('path', { d: `M${b} ${y + H + 3} Q${m} ${y + H + 34} ${a} ${y + H + 3}`, fill: 'none', stroke: COUL.filet, 'stroke-width': 2 }) + el('path', { d: `M${a + 9} ${y + H + 9} L${a} ${y + H + 2} L${a + 11} ${y + H + 1}`, fill: 'none', stroke: COUL.filet, 'stroke-width': 2 });
    g += txt(m, y - 34, `× ${p}`, { 'font-size': 16, 'font-weight': 700, fill: COUL.encre }) + txt(m, y + H + 34, `÷ ${p}`, { 'font-size': 16, 'font-weight': 700, fill: COUL.encre });
  });
  const Wt = n * W + (n - 1) * G;
  return svg('r-unites', [-4, 6, Wt + 8, H + 92], `Les unités, de la plus grande à la plus petite : ${U.join(', ')}. Vers l’unité suivante, plus petite, on multiplie ; vers la précédente, plus grande, on divise.`, `<g style="${FONT}">${g}</g>`, { px: Math.min(Wt + 8, 680) });
}
