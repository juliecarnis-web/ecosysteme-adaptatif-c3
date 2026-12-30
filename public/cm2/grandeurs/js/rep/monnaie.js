// Pièces et billets en euros : les illustrations de l'enseignante (public/assets/img/piece-*.png, billet-*.png), détourées.
// Les pièces gardent les proportions des vraies (diamètres) ; les billets aussi, entre eux. Valeurs en centimes.
// Affichés en petit, jamais à la taille réelle (voir README, cas 45).
// { t: 'monnaie', valeurs: [1000, 500, 50, 5], plus: true (signes + entre les éléments), total: 'texte sous le dessin' }
import { svg, el, txt, COUL, FONT } from './svg.js';
import { nomValeur, estBillet } from '../gm/dec.js';
import { imgSrc } from '../gm/texte.js';

const DIAM = { 1: 16.25, 2: 18.75, 5: 21.25, 10: 19.75, 20: 22.25, 50: 24.25, 100: 23.25, 200: 25.75 };
const BIL = { 500: [120, 62], 1000: [127, 67], 2000: [133, 72], 5000: [140, 77], 10000: [147, 77] };
const KP = 3.1, KB = 1.05;
/** Taille d'un élément dessiné : [largeur, hauteur]. */
export const taille = (v) => (estBillet(v) ? [BIL[v][0] * KB, BIL[v][1] * KB] : [DIAM[v] * KP, DIAM[v] * KP]);
/** Une pièce, centrée en (cx, cy). */
export function piece(v, cx, cy) {
  const r = DIAM[v] * KP / 2;
  return el('image', { href: imgSrc(`piece-${v}.png`), x: cx - r * 1.04, y: cy - r * 1.04, width: r * 2.08, height: r * 2.08, preserveAspectRatio: 'xMidYMid meet' });
}
/** Un billet, coin haut gauche en (x, y). */
export function billet(v, x, y) {
  const [w0, h0] = BIL[v], w = w0 * KB, h = h0 * KB;
  return el('image', { href: imgSrc(`billet-${v}.png`), x, y, width: w, height: h, preserveAspectRatio: 'none' });
}
/** Une pièce ou un billet seul (propositions, légendes). */
export function unite(v, px = null) {
  const [w, h] = taille(v), g = estBillet(v) ? billet(v, 2, 2) : piece(v, w / 2 + 2, h / 2 + 2);
  return svg('r-monnaie r-un', [0, 0, w + 4, h + 4], estBillet(v) ? `Billet de ${nomValeur(v)}` : `Pièce de ${nomValeur(v)}`, `<g style="${FONT}">${g}</g>`, { px: px || (w + 4) * 0.8 });
}
/** Une rangée (avec retour à la ligne) de pièces et de billets. */
export function monnaie(o) {
  const V = o.valeurs, maxW = o.largeur || 900, gap = o.plus ? 30 : 12; let x = 0, W = 0, g = '';
  // 1. répartition en lignes ; 2. dessin, chaque élément centré sur la hauteur de sa ligne
  const L = [[]];
  V.forEach((v) => { const [w] = taille(v); if (x && x + w > maxW) { L.push([]); x = 0; } L.at(-1).push(v); x += w + gap; });
  let y = 0, i = 0;
  for (const ligne of L) {
    const hl = Math.max(...ligne.map((v) => taille(v)[1])); x = 0;
    for (const v of ligne) {
      const [w, h] = taille(v), yy = y + (hl - h) / 2;
      g += `<g data-v="${v}">${estBillet(v) ? billet(v, x, yy) : piece(v, x + w / 2, yy + h / 2)}</g>`;
      x += w; W = Math.max(W, x); i++;
      if (o.plus && i < V.length) g += txt(x + gap / 2, y + hl / 2, '+', { 'font-size': 26, 'font-weight': 700, fill: COUL.encre });
      x += gap;
    }
    y += hl + 14;
  }
  const H = y - 14;
  const lab = `${V.length} élément${V.length > 1 ? 's' : ''} : ${V.map((v) => (estBillet(v) ? `billet de ${nomValeur(v)}` : `pièce de ${nomValeur(v)}`)).join(', ')}`;
  return svg('r-monnaie', [-2, -2, W + 4, H + 4], lab, `<g style="${FONT}">${g}</g>`, { px: Math.min(W + 4, maxW) * (o.k || 0.85) });
}
