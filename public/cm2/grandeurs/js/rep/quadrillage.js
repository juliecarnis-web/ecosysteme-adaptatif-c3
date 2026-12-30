// Figures sur quadrillage (aires et périmètres).
// { t: 'quadrillage', cases: ['0,0', '1,0', …] ou lignes: ['###', '#..'] (# = case de la figure, ligne du haut en premier),
//   demis: ['x,y', …] ou '/' dans lignes (demi-carreaux : triangle en bas à gauche), aire: true (carreaux colorés et hachurés), contour: true (contour épais), numeros: true (carreaux numérotés), cote: '1 cm' (unité d'un côté), legende: '1 carreau = 1 cm²' }
// Le carreau mesure 40 unités ; sur les fiches imprimées, 1 carreau = 1 cm (étapes suivantes).
import { svg, el, txt, COUL, FONT, uid } from './svg.js';

export const CAR = 40;
/** Ensemble des cases « x,y » (y vers le bas) à partir des lignes. */
export const casesDe = (o) => new Set(o.cases || o.lignes.flatMap((l, y) => [...l].map((c, x) => (c === '#' ? `${x},${y}` : null)).filter(Boolean)));
/** Aire (nombre de carreaux) et périmètre (nombre de côtés de carreau sur le bord). */
export function mesures(C) { let p = 0; for (const c of C) { const [x, y] = c.split(',').map(Number); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!C.has(`${x + dx},${y + dy}`)) p++; } return { aire: C.size, perimetre: p }; }
/** Côtés du contour (segments) : [[x1, y1, x2, y2], …] en carreaux. */
export function bords(C) { const B = []; for (const c of C) { const [x, y] = c.split(',').map(Number); if (!C.has(`${x},${y - 1}`)) B.push([x, y, x + 1, y]); if (!C.has(`${x},${y + 1}`)) B.push([x, y + 1, x + 1, y + 1]); if (!C.has(`${x - 1},${y}`)) B.push([x, y, x, y + 1]); if (!C.has(`${x + 1},${y}`)) B.push([x + 1, y, x + 1, y + 1]); } return B; }
export function quadrillage(o) {
  const DM = o.demis || (o.lignes ? o.lignes.flatMap((l, y) => [...l].map((c, x) => (c === '/' ? `${x},${y}` : null)).filter(Boolean)) : []);
  const C = casesDe(o), XY = [...C, ...DM].map((c) => c.split(',').map(Number)), mx = Math.max(...XY.map((p) => p[0])) + 1, my = Math.max(...XY.map((p) => p[1])) + 1;
  const cols = o.cols || mx, rows = o.rows || my, m = o.marge ?? 0, W = (cols + 2 * m) * CAR, H = (rows + 2 * m) * CAR, id = uid('hach');
  let g = `<defs><pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${COUL.filet}" stroke-opacity=".28" stroke-width="3"/></pattern></defs>`;
  if (m) { for (let x = 0; x <= cols + 2 * m; x++) g += el('line', { x1: x * CAR, y1: 0, x2: x * CAR, y2: H, stroke: '#c9d3ea', 'stroke-width': 1 }); for (let y = 0; y <= rows + 2 * m; y++) g += el('line', { x1: 0, y1: y * CAR, x2: W, y2: y * CAR, stroke: '#c9d3ea', 'stroke-width': 1 }); }
  let k = 0;
  for (const [x, y] of XY.sort((a, b) => a[1] - b[1] || a[0] - b[0])) {
    const X = (x + m) * CAR, Y = (y + m) * CAR; k++;
    g += el('rect', { x: X, y: Y, width: CAR, height: CAR, fill: COUL.bleuClair, stroke: COUL.filet, 'stroke-width': 1.6 });
    if (o.aire) g += el('rect', { x: X, y: Y, width: CAR, height: CAR, fill: `url(#${id})` });
    if (o.numeros) g += txt(X + CAR / 2, Y + CAR / 2, String(k), { 'font-size': 15, 'font-weight': 700, fill: COUL.bleu });
  }
  for (const d of DM) { const [x, y] = d.split(',').map(Number), X = (x + m) * CAR, Y = (y + m) * CAR, pts = `${X},${Y} ${X},${Y + CAR} ${X + CAR},${Y + CAR}`; g += el('polygon', { points: pts, fill: COUL.bleuClair, stroke: COUL.filet, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }) + (o.aire ? el('polygon', { points: pts, fill: `url(#${id})` }) : ''); }
  if (o.contour) for (const [x1, y1, x2, y2] of bords(C)) g += el('line', { x1: (x1 + m) * CAR, y1: (y1 + m) * CAR, x2: (x2 + m) * CAR, y2: (y2 + m) * CAR, stroke: COUL.rouge, 'stroke-width': 5, 'stroke-linecap': 'round' });
  else for (const [x1, y1, x2, y2] of bords(C)) g += el('line', { x1: (x1 + m) * CAR, y1: (y1 + m) * CAR, x2: (x2 + m) * CAR, y2: (y2 + m) * CAR, stroke: COUL.filet, 'stroke-width': 3 });
  // cotes : longueur du côté du bas et du côté droit (« 5 cm », « 3 cm »)
  let extraD = 0;
  if (o.cotes) { const [cb, cd] = o.cotes; if (cb) g += el('line', { x1: m * CAR, y1: H + 10, x2: (m + cols) * CAR, y2: H + 10, stroke: COUL.encre, 'stroke-width': 1.5, 'marker-end': '' }) + txt((m + cols / 2) * CAR, H + 28, cb, { 'font-size': 18, 'font-weight': 700, fill: COUL.encre }); if (cd) { g += txt(W + 10 + cd.length * 4.6, (m + rows / 2) * CAR, cd, { 'font-size': 18, 'font-weight': 700, fill: COUL.encre }); extraD = 20 + cd.length * 9.2; } }
  let bas = H + (o.cotes?.[0] ? 40 : 0), lgd = '';
  if (o.legende) { lgd = el('rect', { x: 0, y: bas + 16, width: 26, height: 26, fill: COUL.bleuClair, stroke: COUL.filet, 'stroke-width': 1.6 }) + el('text', { x: 36, y: bas + 30, 'dominant-baseline': 'central', 'font-size': 18, fill: COUL.encre }, o.legende); bas += 50; }
  const { aire } = mesures(C);
  const nd = DM.length, lab = `Figure sur quadrillage de ${aire} carreau${aire > 1 ? 'x' : ''}${nd ? ` et ${nd} demi-carreau${nd > 1 ? 'x' : ''}` : ''}${o.legende ? ` (${o.legende})` : ''}${o.contour ? ', contour tracé en trait épais' : ''}`;
  const LW = Math.max(W + extraD, o.legende ? 240 : 0) + 8;
  const hT = o.titre ? 34 : 0; if (o.titre) lgd += el('text', { x: W / 2, y: -14, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: COUL.encre }, o.titre);
  return svg('r-quad', [-4, -4 - hT, LW, bas + 8 + hT], lab, `<g style="${FONT}">${g}${lgd}</g>`, { px: LW * (o.px || 34) / CAR });
}
