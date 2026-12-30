// Objets de référence (estimer une longueur, une masse, une contenance) : petits dessins simples, dans une boîte de 100 × 100.
// { t: 'objet', nom: 'fourmi', legende: 'Une fourmi : 5 mm' }
import { svg, el, txt, COUL, FONT } from './svg.js';
import { imgSrc } from '../gm/texte.js';
import { DESSINS2 } from './objets-dessins.js';

const L = (d, o = {}) => el('path', { d, fill: 'none', stroke: COUL.encre, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o });
const F = (d, fill, o = {}) => el('path', { d, fill, stroke: COUL.encre, 'stroke-width': 2.5, 'stroke-linejoin': 'round', ...o });
const C = (cx, cy, r, fill) => el('circle', { cx, cy, r, fill, stroke: COUL.encre, 'stroke-width': 2.5 });
const R = (x, y, w, h, fill, rx = 3) => el('rect', { x, y, width: w, height: h, rx, fill, stroke: COUL.encre, 'stroke-width': 2.5 });
export const DESSINS = {
  fourmi: { nom: 'une fourmi', g: () => L('M38 50 L20 32 M38 52 L16 54 M40 54 L22 76 M58 50 L56 30 M58 52 L66 30 M58 54 L64 78 M28 40 L12 24 M24 44 L8 38', { 'stroke-width': 2.5 }) + C(26, 48, 10, '#6d3b1f') + C(48, 52, 9, '#6d3b1f') + el('ellipse', { cx: 74, cy: 54, rx: 17, ry: 12, fill: '#6d3b1f', stroke: COUL.encre, 'stroke-width': 2.5 }) },
  crayon: { nom: 'un crayon', g: () => F('M8 60 L70 34 L84 30 L76 42 L14 68 Z', '#f2b632') + F('M8 60 L14 68 L6 72 L2 64 Z', '#e8a0a0') + F('M70 34 L84 30 L76 42 Z', '#f5deb3') },
  voiture: { nom: 'une voiture', g: () => F('M6 64 L10 48 L26 44 L36 30 L68 30 L80 44 L94 48 L96 64 Z', '#3b7dd8') + F('M40 34 L52 34 L52 44 L32 44 Z', '#cfe8ff') + F('M56 34 L66 34 L74 44 L56 44 Z', '#cfe8ff') + C(26, 66, 10, '#424242') + C(76, 66, 10, '#424242') },
  route: { nom: 'un trajet', g: () => F('M30 96 C34 70 70 66 60 40 C54 24 62 10 76 4 L88 6 C74 12 68 26 74 40 C86 68 50 72 48 96 Z', '#616161') + L('M40 92 C46 74 68 66 66 44 C64 30 70 18 82 8', { stroke: '#fff', 'stroke-dasharray': '6 6', 'stroke-width': 2 }) + C(16, 28, 10, '#7cb342') + C(88, 72, 9, '#7cb342') },
  porte: { nom: 'une porte', g: () => R(28, 6, 44, 90, '#a1887f', 2) + R(34, 12, 32, 34, '#bcaaa4', 2) + R(34, 52, 32, 38, '#bcaaa4', 2) + C(64, 52, 3, '#ffd54f') },
  table: { nom: 'une table', g: () => R(8, 34, 84, 10, '#a1887f') + R(14, 44, 8, 48, '#8d6e63', 1) + R(78, 44, 8, 48, '#8d6e63', 1) },
  gomme: { nom: 'une gomme', g: () => R(16, 38, 68, 26, '#f8bbd0', 6) + R(16, 38, 26, 26, '#90caf9', 6) },
  livre: { nom: 'un livre', g: () => R(18, 14, 62, 76, '#c62828', 4) + R(24, 20, 50, 64, '#ef9a9a', 2) + L('M32 36 L66 36 M32 46 L60 46', { stroke: '#fff' }) },
  pomme: { nom: 'une pomme', g: () => F('M50 30 C30 18 10 34 16 58 C20 78 36 92 50 86 C64 92 80 78 84 58 C90 34 70 18 50 30 Z', '#e53935') + L('M50 30 C50 20 54 12 58 8') + F('M54 18 C62 8 74 10 76 14 C68 20 60 20 54 18 Z', '#7cb342') },
  trombone: { nom: 'un trombone', g: () => L('M30 70 L30 28 C30 16 48 16 48 28 L48 66 C48 74 38 74 38 66 L38 34 M48 28 L48 24 C48 10 70 10 70 24 L70 74 C70 88 30 88 30 70', { stroke: '#757575' }) },
  riz: { nom: 'un grain de riz', g: () => el('ellipse', { cx: 50, cy: 52, rx: 26, ry: 10, fill: '#fafafa', stroke: COUL.encre, 'stroke-width': 2.5, transform: 'rotate(-18 50 52)' }) },
  farine: { nom: 'un paquet de farine', g: () => F('M22 20 L78 20 L82 92 L18 92 Z', '#fff3c4') + R(28, 40, 44, 26, '#ffffff', 3) + txt(50, 53, 'Farine', { 'font-size': 12, 'font-weight': 700, fill: COUL.bleu }) },
  lait: { nom: 'une brique de lait', g: () => F('M30 26 L50 8 L70 26 L70 94 L30 94 Z', '#e3f2fd') + F('M30 26 L50 8 L70 26 Z', '#90caf9') + txt(50, 52, 'Lait', { 'font-size': 14, 'font-weight': 700, fill: COUL.bleu }) },
  canette: { nom: 'une canette', g: () => R(32, 14, 36, 80, '#e53935', 8) + R(36, 10, 28, 8, '#bdbdbd', 3) + L('M38 40 L62 40', { stroke: '#fff' }) },
  verre: { nom: 'un verre', g: () => F('M26 14 L74 14 L68 92 L32 92 Z', '#e3f2fd') + F('M29 42 L71 42 L68 92 L32 92 Z', '#90caf9') },
  cuillere: { nom: 'une cuillère', g: () => el('ellipse', { cx: 30, cy: 70, rx: 18, ry: 12, fill: '#cfd8dc', stroke: COUL.encre, 'stroke-width': 2.5, transform: 'rotate(-35 30 70)' }) + L('M42 60 L88 18', { 'stroke-width': 6, stroke: '#90a4ae' }) },
  seau: { nom: 'un seau', g: () => F('M20 30 L80 30 L72 92 L28 92 Z', '#42a5f5') + L('M20 30 C20 0 80 0 80 30', { 'stroke-width': 2.5 }) },
  cuve: { nom: 'une cuve', g: () => el('ellipse', { cx: 50, cy: 20, rx: 30, ry: 8, fill: '#bcaaa4', stroke: COUL.encre, 'stroke-width': 2.5 }) + F('M20 20 L20 84 C20 96 80 96 80 84 L80 20', '#a1887f') + L('M20 44 C30 50 70 50 80 44 M20 66 C30 72 70 72 80 66', { stroke: '#4e342e' }) },
  elephant: { nom: 'un éléphant', g: () => F('M16 40 C16 20 70 16 76 34 L90 40 L92 80 L84 80 L82 52 L76 56 L74 88 L62 88 L60 62 L36 62 L34 88 L22 88 L20 62 C14 58 16 48 16 40 Z', '#9e9e9e') + C(80, 40, 2, COUL.encre) },
  brosse: { nom: 'une brosse à dents', g: () => F('M8 66 L62 44 C66 42 68 46 64 48 L10 72 C4 74 2 68 8 66 Z', '#42a5f5') + F('M62 40 L88 30 L92 40 L66 50 Z', '#fafafa') + L('M68 38 L66 30 M74 36 L72 28 M80 34 L78 26 M86 32 L84 24', { 'stroke-width': 2 }) },
  cartable: { nom: 'un cartable', g: () => R(16, 30, 68, 62, '#1e88e5', 8) + R(26, 52, 48, 30, '#fbc02d', 5) + L('M36 30 C36 14 64 14 64 30') },
  jeu: { nom: 'un jeu', g: () => F('M10 34 L70 22 L92 36 L92 86 L30 94 L10 84 Z', '#ffca28') + F('M10 34 L70 22 L92 36 L30 46 Z', '#ffe082') + txt(52, 66, 'Jeu', { 'font-size': 20, 'font-weight': 700, fill: COUL.bleu }) },
  tonneau: { nom: 'un tonneau', g: () => F('M24 12 C16 40 16 62 24 92 L76 92 C84 62 84 40 76 12 Z', '#1e88e5') + L('M20 32 L80 32 M18 72 L82 72', { stroke: '#0d47a1' }) + el('ellipse', { cx: 50, cy: 12, rx: 26, ry: 6, fill: '#64b5f6', stroke: COUL.encre, 'stroke-width': 2.5 }) },
  gourde: { nom: 'une gourde', g: () => R(32, 26, 36, 68, '#29b6f6', 12) + R(40, 10, 20, 18, '#424242', 4) },
  bouteille: { nom: 'une bouteille d’eau', g: () => F('M40 8 L60 8 L60 22 C74 30 74 36 74 46 L74 92 L26 92 L26 46 C26 36 26 30 40 22 Z', '#e3f2fd') + R(26, 52, 48, 22, '#81d4fa', 0) },
  baignoire: { nom: 'une baignoire', g: () => F('M6 40 L94 40 L88 72 C86 80 80 84 72 84 L28 84 C20 84 14 80 12 72 Z', '#fafafa') + L('M20 84 L16 94 M80 84 L84 94 M16 40 L16 22 C16 14 26 14 28 22') },
  velo: { nom: 'un vélo', g: () => C(24, 68, 16, 'none') + C(76, 68, 16, 'none') + L('M24 68 L42 42 L66 42 L76 68 M42 42 L52 68 L66 42 M40 34 L48 34 M66 42 L64 30 L74 30') },
  oeuf: { nom: 'un œuf', g: () => el('ellipse', { cx: 50, cy: 54, rx: 26, ry: 34, fill: '#fff3e0', stroke: COUL.encre, 'stroke-width': 2.5 }) },
  chocolat: { nom: 'une tablette de chocolat', g: () => R(22, 14, 56, 80, '#6d4c41', 4) + L('M22 34 L78 34 M22 54 L78 54 M22 74 L78 74 M41 14 L41 94 M59 14 L59 94', { stroke: '#4e342e', 'stroke-width': 2 }) },
  arrosoir: { nom: 'un arrosoir', g: () => F('M28 34 L70 34 L74 90 L24 90 Z', '#66bb6a') + L('M72 50 L94 26 M28 40 C10 44 10 70 24 74', { 'stroke-width': 5 }) },
  enfant: { nom: 'un enfant', g: () => C(50, 20, 12, '#ffe0b2') + F('M34 36 L66 36 L70 66 L58 66 L58 94 L42 94 L42 66 L30 66 Z', '#1e88e5') },
  camion: { nom: 'un camion', g: () => R(6, 30, 62, 40, '#ef6c00', 3) + F('M68 44 L86 44 L96 58 L96 70 L68 70 Z', '#ffb74d') + C(24, 74, 9, '#424242') + C(80, 74, 9, '#424242') },
  terrain: { nom: 'un terrain de sport', g: () => R(6, 24, 88, 56, '#66bb6a', 2) + L('M50 24 L50 80', { stroke: '#fff' }) + el('circle', { cx: 50, cy: 52, r: 10, fill: 'none', stroke: '#fff', 'stroke-width': 2.5 }) },
  lit: { nom: 'un lit', g: () => R(8, 50, 84, 22, '#90caf9', 3) + R(8, 34, 10, 50, '#8d6e63', 2) + R(18, 42, 22, 10, '#fff', 4) + L('M14 84 L14 92 M88 72 L88 92') },
  cle: { nom: 'une clé', g: () => C(28, 50, 14, '#ffd54f') + F('M42 46 L90 46 L90 54 L82 54 L82 62 L74 62 L74 54 L42 54 Z', '#ffd54f') },
  chat: { nom: 'un chat', g: () => F('M24 88 C18 60 30 46 46 46 L72 46 C84 46 86 70 80 88 Z', '#ffb74d') + F('M56 46 C50 22 62 16 66 20 L70 10 L76 22 L84 12 L84 30 C90 44 70 50 56 46 Z', '#ffb74d') + L('M80 88 C96 80 96 66 90 60') },
};
// Illustrations de l'enseignante (fiches mémo), recadrées par prive/outils/illustrations.py : elles remplacent les dessins.
export const PHOTOS = ['voiture', 'farine', 'pomme', 'trombone', 'riz', 'cuve', 'seau', 'lait', 'canette', 'verre', 'cuillere', 'fourmi', 'crayon', 'route', 'porte', 'brosse', 'elephant', 'chat', 'tonneau', 'baignoire', 'gourde', 'cartable', 'jeu', 'table', 'gomme', 'livre', 'bouteille', 'velo', 'oeuf', 'chocolat', 'arrosoir', 'enfant', 'camion', 'terrain', 'lit', 'cle'];
for (const [n, g] of Object.entries(DESSINS2)) if (DESSINS[n]) DESSINS[n] = { ...DESSINS[n], g };
for (const n of PHOTOS) if (DESSINS[n]) DESSINS[n] = { ...DESSINS[n], photo: true, g: () => el('image', { href: imgSrc(`obj-${n}.png`), x: 0, y: 0, width: 100, height: 100, preserveAspectRatio: 'xMidYMax meet' }) }; // posé en bas de sa boîte (plateau de la balance)
/** Dessin placé : centre horizontal cx, base yb, taille t. */
export const objetSvg = (nom, cx, yb, t = 60) => `<g transform="translate(${cx - t / 2} ${yb - t}) scale(${t / 100})">${(DESSINS[nom] || DESSINS.livre).g()}</g>`;
export function objet(o) {
  const D2 = DESSINS[o.nom], H = o.legende ? 132 : 104;
  return svg('r-objet', [-2, -2, o.legende ? Math.max(104, o.legende.length * 9.5) : 104, H], o.legende || D2.nom, `<g style="${FONT}"><g transform="translate(${o.legende ? Math.max(104, o.legende.length * 9.5) / 2 - 52 : 0} 0)">${D2.g()}</g>${o.legende ? txt(Math.max(104, o.legende.length * 9.5) / 2 - 2, 118, o.legende, { 'font-size': 16, 'font-weight': 700, fill: COUL.encre }) : ''}</g>`, { px: o.px || 120 });
}
