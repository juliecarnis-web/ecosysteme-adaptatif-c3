// Figures cotées et codées (périmètres).
// { t: 'polygone', pts: [[x, y], …] (unités quelconques, y vers le haut), cotes: ['4 cm', null, …] (côté k : du point k au point k+1),
//   codes: [nombre de traits par côté], droits: [indices des sommets à angle droit], echelleNote: true }
// Constructeurs exacts : rectangle(L, l), carre(c), triangle(a, b, c) (trois côtés), polyRegulier(n, c), enL(…), losange(c, angle).
// Le dessin est proportionnel aux longueurs données ; il est mis à la taille de l'écran.
import { svg, el, txt, COUL, FONT } from './svg.js';

export const rectangle = (L, l) => [[0, 0], [L, 0], [L, l], [0, l]];
export const carre = (c) => rectangle(c, c);
/** Triangle de côtés a (base), b (à droite), c (à gauche) : base de (0,0) à (a,0). */
export function triangle(a, b, c) { const x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x)); return [[0, 0], [a, 0], [x, y]]; }
export function polyRegulier(n, c) { const R = c / (2 * Math.sin(Math.PI / n)), P = []; for (let k = 0; k < n; k++) { const t = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * k) / n; P.push([R * Math.cos(t), R * Math.sin(t)]); } return P; }
export function losange(c, deg = 70) { const t = deg * Math.PI / 180; return [[0, 0], [c, 0], [c + c * Math.cos(t), c * Math.sin(t)], [c * Math.cos(t), c * Math.sin(t)]]; }
/** Figure en L : largeur totale L, hauteur totale H, encoche en haut à droite (ex, ey). */
export const enL = (L, H, ex, ey) => [[0, 0], [L - ex, 0], [L - ex, H - ey], [L, H - ey], [L, H], [0, H]];
/** Trapèze isocèle : grande base B, petite base b, hauteur h. */
export const trapeze = (B, b, h) => [[0, 0], [B, 0], [(B + b) / 2, h], [(B - b) / 2, h]];

// ───── Place des mesures : à l'extérieur de la figure, sans toucher un trait ni une autre mesure ─────
const HAUT = 20; // hauteur d'une mesure écrite
/** Le segment ab passe-t-il dans le rectangle de centre (x, y) ? */
function traverse([ax, ay], [bx, by], x, y, l, h) {
  let t0 = 0, t1 = 1;
  for (const [p, d, c, r] of [[ax, bx - ax, x, l / 2], [ay, by - ay, y, h / 2]]) {
    if (Math.abs(d) < 1e-9) { if (Math.abs(p - c) > r) return false; continue; }
    const u = (c - r - p) / d, v = (c + r - p) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); if (t0 > t1) return false;
  }
  return true;
}
const dedans = (Q, x, y) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [xi, yi] = Q[i], [xj, yj] = Q[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
/** La place est-elle libre ? boites : mesures déjà écrites [x, y, largeur]. */
export const libre = (Q, boites, x, y, tw) => !dedans(Q, x, y) && !Q.some((a, i) => traverse(a, Q[(i + 1) % Q.length], x, y, tw + 2, HAUT)) && !boites.some(([bx, by, w2]) => Math.abs(bx - x) < (w2 + tw) / 2 + 12 && Math.abs(by - y) < 24);

export function polygone(o) {
  const P = o.pts, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const S = (o.taille || 230) / Math.max(w, h * 1.15), x0 = Math.min(...xs), y1 = Math.max(...ys);
  const Q = P.map(([x, y]) => [(x - x0) * S, (y1 - y) * S]), n = Q.length, sens = Math.sign(Q.reduce((s, p, i) => { const q = Q[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) || 1;
  let g = el('path', { d: `M${Q.map((p) => p.join(' ')).join(' L')} Z`, fill: COUL.bleuClair, stroke: COUL.filet, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  const boites = [], cote = (k) => {
    const a = Q[k], b = Q[(k + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return { mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2, dx, dy, l, nx: (sens * dy) / l, ny: (-sens * dx) / l }; // (nx, ny) : vers l'extérieur, même pour un côté rentrant
  };
  // Les mesures des petits côtés, qui ont le moins de place, sont posées d'abord.
  const ordre = Q.map((_, k) => k).filter((k) => o.cotes?.[k]).sort((a, b) => cote(a).l - cote(b).l), places = {};
  for (const k of ordre) {
    const { mx, my, dx, dy, l, nx, ny } = cote(k), tw = o.cotes[k].length * 9.5, d0 = 16 + Math.abs(nx) * tw / 2;
    const place = (d, g2) => [mx + nx * d + (dx / l) * g2, my + ny * (Math.abs(ny) > 0.5 ? d + 2 - Math.abs(nx) * tw / 2 : d) + (dy / l) * g2];
    // au milieu du côté ; sinon la place libre la plus proche : de préférence en glissant le long du côté, sinon en s'éloignant
    let [tx, ty] = place(d0, 0), pied = [mx, my], loin = false; // pied : point du côté d'où part le trait
    if (!libre(Q, boites, tx, ty, tw)) {
      let mieux = Infinity;
      for (let d = d0; d <= d0 + 84; d += 4) for (let g2 = -100; g2 <= 100; g2 += 4) {
        const hors = Math.max(0, Math.abs(g2) - l / 2), c = (d - d0) * 4 + Math.abs(g2) + hors; if (c >= mieux) continue;
        const [x, y] = place(d, g2); if (!libre(Q, boites, x, y, tw)) continue;
        const p = [0, -0.2, 0.2, -0.38, 0.38].map((t) => [mx + dx * t, my + dy * t]).find((q) => !boites.some(([bx, by, w2]) => traverse(q, [x, y], bx, by, w2 + 4, HAUT)));
        if (p) { mieux = c; [tx, ty] = [x, y]; pied = p; loin = d - d0 > 8 || hors > 8; }
      }
    }
    boites.push([tx, ty, tw]);
    // mesure éloignée de son côté : un trait fin la relie
    const ux = pied[0] - tx, uy = pied[1] - ty, r = Math.min(1, 1 / Math.max(Math.abs(ux) / (tw / 2 + 2), Math.abs(uy) / (HAUT / 2 + 1)));
    places[k] = { tx, ty, trait: loin && Math.hypot(ux, uy) * (1 - r) > 22 ? [tx + ux * r, ty + uy * r, ...pied] : null };
  }
  for (let k = 0; k < n; k++) {
    const { mx, my, dx, dy, l, nx, ny } = cote(k);
    for (let t = 0; t < (o.codes?.[k] || 0); t++) { const s = (t - ((o.codes[k] - 1) / 2)) * 6, px = mx + dx / l * s, py = my + dy / l * s; g += el('line', { x1: px - nx * 9, y1: py - ny * 9, x2: px + nx * 9, y2: py + ny * 9, stroke: COUL.filet, 'stroke-width': 2.5 }); }
    if (!places[k]) continue;
    const { tx, ty, trait } = places[k];
    if (trait) g += el('line', { x1: trait[0], y1: trait[1], x2: trait[2], y2: trait[3], stroke: COUL.encre, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' });
    g += txt(tx, ty, o.cotes[k], { 'font-size': 18, 'font-weight': 700, fill: COUL.encre });
  }
  for (const k of o.droits || []) {
    const p = Q[k], a = Q[(k + n - 1) % n], b = Q[(k + 1) % n], u = [(a[0] - p[0]), (a[1] - p[1])], v = [(b[0] - p[0]), (b[1] - p[1])], lu = Math.hypot(...u), lv = Math.hypot(...v), s = Math.min(13, lu * 0.45, lv * 0.45); // petit côté : petit carré
    const A = [p[0] + u[0] / lu * s, p[1] + u[1] / lu * s], B = [p[0] + v[0] / lv * s, p[1] + v[1] / lv * s], C = [A[0] + v[0] / lv * s, A[1] + v[1] / lv * s];
    g += el('path', { d: `M${A.join(' ')} L${C.join(' ')} L${B.join(' ')}`, fill: 'none', stroke: COUL.filet, 'stroke-width': 2 });
  }
  const bx = boites.flatMap(([x, , w2]) => [x - w2 / 2, x + w2 / 2]), by = boites.flatMap(([, y]) => [y - 12, y + 12]);
  const X0 = Math.min(0, ...bx) - 6, Y0 = Math.min(0, ...by) - 6, X1 = Math.max(w * S, ...bx) + 6, Y1 = Math.max(h * S, ...by) + 6;
  const lab = `${o.nom || 'Figure'}${o.cotes ? ` ; côtés : ${o.cotes.map((c, k) => c || (o.codes?.[k] ? 'côté codé' : 'sans mesure')).join(', ')}` : ''}${o.droits?.length ? ` ; ${o.droits.length} angle${o.droits.length > 1 ? 's' : ''} droit${o.droits.length > 1 ? 's' : ''} codé${o.droits.length > 1 ? 's' : ''}` : ''}`;
  return svg('r-poly', [X0, Y0, X1 - X0, Y1 - Y0], lab, `<g style="${FONT}">${g}</g>`, { px: Math.min(X1 - X0, 340) });
}
