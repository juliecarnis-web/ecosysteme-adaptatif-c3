// Balance à plateaux et masses marquées.
// { t: 'balance', gauche: [{ objet: 'pomme', g?: masse } | masse en g], droite: [masses en g], penche?: -1 | 0 | 1 }
// Le fléau penche du côté le plus lourd (angle limité) ; à l'équilibre, il est horizontal et l'aiguille est au milieu.
import { svg, el, txt, COUL, FONT } from './svg.js';
import { objetSvg } from './objets.js';

const nomMasse = (g) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`).replace('.', ',');
/** Masse marquée (cylindre à bouton) ; taille selon la masse. */
export function masse(g, x, yb) {
  const k = Math.min(1.9, 0.55 + Math.log10(g + 1) * 0.42), w = 34 * k, h = 30 * k;
  return el('rect', { x: x - w / 2, y: yb - h, width: w, height: h, rx: 4, fill: '#b8c0c6', stroke: '#5f6a72', 'stroke-width': 1.5 })
    + el('rect', { x: x - w * 0.18, y: yb - h - 8 * k, width: w * 0.36, height: 8 * k, rx: 3, fill: '#b8c0c6', stroke: '#5f6a72', 'stroke-width': 1.5 })
    + txt(x, yb - h / 2, nomMasse(g), { 'font-size': Math.max(11, 9 * k), 'font-weight': 700, fill: COUL.encre });
}
const larg = (g) => 34 * Math.min(1.9, 0.55 + Math.log10(g + 1) * 0.42) + 6;
const haut = (g) => 38 * Math.min(1.9, 0.55 + Math.log10(g + 1) * 0.42) + 4;
/** Plateau : les masses se rangent sur la largeur du plateau ; s'il y en a trop, elles s'empilent en rangées (les plus lourdes en bas). Renvoie [svg, hauteur de la pile]. */
function plateau(cx, cy, L) {
  let g = el('path', { d: `M${cx - 78} ${cy} L${cx + 78} ${cy} L${cx + 62} ${cy + 12} L${cx - 62} ${cy + 12} Z`, fill: '#dfe3e6', stroke: '#5f6a72', 'stroke-width': 2 });
  const w = (it) => (typeof it === 'number' ? larg(it) : 60), h = (it) => (typeof it === 'number' ? haut(it) : 62), R = [[]];
  for (const it of L) { const r = R.at(-1); if (r.length && r.reduce((s, x) => s + w(x), 0) + w(it) > 160) R.push([it]); else r.push(it); }
  let y = cy;
  for (const r of R) {
    const W = r.reduce((s, x) => s + w(x), 0); let x = cx - W / 2;
    for (const it of r) { g += typeof it === 'number' ? masse(it, x + w(it) / 2, y) : objetSvg(it.objet, x + w(it) / 2, y, 58); x += w(it); }
    y -= Math.max(0, ...r.map(h));
  }
  return [g, cy - y];
}
export function balance(o) {
  const tot = (L) => L.reduce((s, x) => s + (typeof x === 'number' ? x : x.g || 0), 0);
  const dg = o.penche ?? Math.sign(tot(o.droite) - tot(o.gauche)); // 1 : le plateau de droite descend
  const a = dg * 9 * Math.PI / 180, L = 150, cy = 120;
  const [gx, gy] = [-Math.cos(a) * L, cy - Math.sin(a) * L], [dx, dy] = [Math.cos(a) * L, cy + Math.sin(a) * L];
  let g = el('path', { d: 'M-70 300 L70 300 L45 280 L-45 280 Z', fill: '#8d6e63', stroke: '#4e342e', 'stroke-width': 2 }) + el('rect', { x: -7, y: cy, width: 14, height: 160, fill: '#a1887f', stroke: '#4e342e', 'stroke-width': 2 });
  g += el('line', { x1: gx, y1: gy, x2: dx, y2: dy, stroke: '#4e342e', 'stroke-width': 8, 'stroke-linecap': 'round' }) + el('circle', { cx: 0, cy, r: 9, fill: '#4e342e' });
  g += el('line', { x1: 0, y1: cy, x2: Math.sin(a) * 60, y2: cy - Math.cos(a) * 60, stroke: COUL.rouge, 'stroke-width': 3 }) + el('line', { x1: 0, y1: cy - 64, x2: 0, y2: cy - 52, stroke: COUL.encre, 'stroke-width': 2 });
  for (const [x, y] of [[gx, gy], [dx, dy]]) g += el('line', { x1: x, y1: y, x2: x, y2: y + 44, stroke: '#4e342e', 'stroke-width': 3 });
  const [pg, hg] = plateau(gx, gy + 44, o.gauche), [pd, hd] = plateau(dx, dy + 44, o.droite); g += pg + pd;
  const top = Math.max(0, Math.ceil(Math.max(hg - (gy + 44), hd - (dy + 44)) + 4)); // une pile haute agrandit le dessin vers le haut
  const etat = dg === 0 ? 'la balance est en équilibre' : dg > 0 ? 'la balance penche à droite' : 'la balance penche à gauche';
  const desc = (Lx) => Lx.map((x) => (typeof x === 'number' ? nomMasse(x) : x.objet)).join(', ') || 'rien';
  return svg('r-balance', [-250, -top, 500, 310 + top], `Balance à plateaux : à gauche ${desc(o.gauche)} ; à droite ${desc(o.droite)} ; ${etat}`, `<g style="${FONT}">${g}</g>`, { px: 420 });
}
