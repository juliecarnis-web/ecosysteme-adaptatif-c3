// Tableau d'horaires (bus, train, emploi du temps) : { t: 'horaire', titre: 'Bus ligne 4 — arrêt École', tete: 'Départs', heures: ['13 h 05', …] }
// Dessiné en SVG (une ligne de cases), pour être agrandi comme les autres représentations.
import { svg, el, txt, COUL, FONT } from './svg.js';

export function horaire(o) {
  const n = o.heures.length, cw = 96, hw = 120, W = hw + n * cw, H = 96;
  let g = el('rect', { x: 0, y: 0, width: W, height: 34, fill: '#e6edfb', stroke: COUL.filet, 'stroke-width': 2 }) + txt(W / 2, 17, o.titre, { 'font-size': 17, 'font-weight': 700, fill: '#0f2a73' });
  g += el('rect', { x: 0, y: 34, width: hw, height: H - 34, fill: '#f5f5f2', stroke: COUL.filet, 'stroke-width': 2 }) + txt(hw / 2, 34 + (H - 34) / 2, o.tete || 'Départs', { 'font-size': 16, 'font-weight': 700 });
  o.heures.forEach((h, k) => { g += el('rect', { x: hw + k * cw, y: 34, width: cw, height: H - 34, fill: '#fff', stroke: COUL.filet, 'stroke-width': 2 }) + txt(hw + k * cw + cw / 2, 34 + (H - 34) / 2, h, { 'font-size': 19, 'font-weight': 700 }); });
  return svg('r-horaire', [-2, -2, W + 4, H + 4], `${o.titre} : ${o.tete || 'départs'} à ${o.heures.join(', ')}`, `<g style="${FONT}">${g}</g>`, { px: Math.min(W + 4, 680) });
}
