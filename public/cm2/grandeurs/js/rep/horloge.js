// Horloge à aiguilles et horloge numérique.
// { t: 'horloge', h, m, s, sec: true (trotteuse), vide: false (horloge à compléter), r: rayon }
//   aiguille des heures : courte et épaisse ; des minutes : longue ; des secondes : très fine, avec un contrepoids.
//   L'aiguille des heures avance avec les minutes (et les secondes) : 3 h 30 → entre le 3 et le 4.
// { t: 'numerique', h, m, s, ampm: 'AM' | 'PM' | null }
import { svg, el, txt, COUL, FONT } from './svg.js';

const pt = (a, l) => [Math.sin(a * Math.PI / 180) * l, -Math.cos(a * Math.PI / 180) * l];
/** Angles des aiguilles, en degrés depuis le 12, sens des aiguilles d'une montre. */
export function angles(h, m, s = 0) { return { h: ((h % 12) * 3600 + m * 60 + s) / 120, m: (m * 60 + s) / 10, s: s * 6 }; }
const aiguille = (a, l, w, c, queue = 0) => { const [x, y] = pt(a, l), [qx, qy] = pt(a + 180, queue); return el('line', { x1: qx, y1: qy, x2: x, y2: y, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }); };
export function horloge(o) {
  const R = 100; let g = el('circle', { cx: 0, cy: 0, r: R, fill: '#fff', stroke: COUL.filet, 'stroke-width': 6 });
  for (let k = 0; k < 60; k++) { const [x1, y1] = pt(k * 6, R - 4), [x2, y2] = pt(k * 6, R - (k % 5 ? 10 : 17)); g += el('line', { x1, y1, x2, y2, stroke: COUL.encre, 'stroke-width': k % 5 ? 1.2 : 2.6 }); }
  for (let k = 1; k <= 12; k++) { const [x, y] = pt(k * 30, R - 32); g += txt(x, y + 1, String(k), { 'font-size': 19, 'font-weight': 700, fill: COUL.encre }); }
  let lab = 'Horloge sans aiguilles';
  if (!o.vide) {
    const A = angles(o.h, o.m, o.s || 0);
    g += aiguille(A.h, 52, 9, COUL.encre, 10) + aiguille(A.m, 80, 5.5, COUL.bleu, 12);
    if (o.sec !== false) g += aiguille(A.s, 86, 1.8, COUL.rouge, 20);
    lab = `Horloge à aiguilles : la petite aiguille vers le ${Math.floor(A.h / 30) || 12}, la grande aiguille vers ${Math.round(A.m / 6)} minutes${o.sec !== false ? `, la trotteuse vers ${o.s || 0} secondes` : ''}`;
  }
  g += el('circle', { cx: 0, cy: 0, r: 6, fill: COUL.encre });
  const px = o.px || 220;
  return svg('r-horloge', [-R - 6, -R - 6, 2 * R + 12, 2 * R + 12], lab, `<g style="${FONT}">${g}</g>`, { px });
}
const d2 = (n) => String(n).padStart(2, '0');
/** Écriture d'une horloge numérique : « 2:45:30 » (12 h, comme le manuel) ou « 16:35:20 ». */
export const affichage = (o) => `${o.h}:${d2(o.m)}${o.s === undefined || o.s === null ? '' : `:${d2(o.s)}`}`;
export function numerique(o) {
  const t = affichage(o), W = 30 + t.length * 27 + (o.ampm ? 58 : 0), H = 84;
  let g = el('rect', { x: 0, y: 0, width: W, height: H, rx: 14, fill: '#9e9e9e' }) + el('rect', { x: 6, y: 6, width: W - 12, height: H - 12, rx: 10, fill: '#1d1d1d' });
  g += el('text', { x: 18, y: H / 2 + 2, 'dominant-baseline': 'central', 'font-size': 46, 'font-weight': 700, fill: '#fff', style: 'font-family:ui-monospace,Menlo,Consolas,monospace' }, t);
  if (o.ampm) g += txt(W - 36, H / 2 + 8, o.ampm, { 'font-size': 22, 'font-weight': 700, fill: '#fff' });
  return svg('r-numerique', [0, 0, W, H], `Horloge numérique : ${t}${o.ampm ? ` ${o.ampm}` : ''}`, `<g style="${FONT}">${g}</g>`, { px: Math.round(W * 0.8) });
}
