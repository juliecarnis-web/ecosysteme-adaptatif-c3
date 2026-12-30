// Dessins détaillés (volumes, ombres, reflets) des objets qui n'ont pas d'illustration sur les fiches mémo.
// Boîte de 100 × 100, sol vers y = 92. Remplacés par une illustration de l'enseignante dès qu'elle en fournit une (PHOTOS, objets.js).
import { el, uid } from './svg.js';

const E = '#2b2b2b'; // contour
const P = (d, fill, o = {}) => el('path', { d, fill, stroke: E, 'stroke-width': 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...o });
const T = (d, stroke, w = 1.6, o = {}) => el('path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o });
const lin = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rad = (id, a, b) => `<radialGradient id="${id}" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const defs = (s) => `<defs>${s}</defs>`;
const ombre = (cx, rx, y = 93) => el('ellipse', { cx, cy: y, rx, ry: 3, fill: '#000', opacity: 0.12 });

export const DESSINS2 = {
  table: () => { const a = uid('tb'), b = uid('tb'); return defs(lin(a, '#d39b5f', '#b97a3e') + lin(b, '#9a6230', '#7a4a22')) + ombre(50, 44)
    + P('M20 58 L24 58 L24 92 L20 92 Z', `url(#${b})`) + P('M72 58 L76 58 L76 88 L72 88 Z', `url(#${b})`)
    + P('M8 50 L30 36 L92 36 L70 50 Z', `url(#${a})`) + P('M8 50 L70 50 L70 57 L8 57 Z', `url(#${b})`) + P('M70 50 L92 36 L92 43 L70 57 Z', '#6e4320')
    + P('M10 57 L15 57 L15 92 L10 92 Z', `url(#${b})`) + P('M63 57 L68 57 L68 92 L63 92 Z', `url(#${b})`) + P('M86 43 L90 41 L90 84 L86 86 Z', '#6e4320')
    + T('M22 46 L82 39', '#e8bf8a', 1.2) + T('M30 44 L78 41', '#e8bf8a', 1); },
  gomme: () => ombre(50, 38, 80) + P('M10 56 L56 56 L56 76 L10 76 Z', '#f2f2f2') + P('M56 56 L90 56 L90 76 L56 76 Z', '#3f7fd9')
    + P('M10 56 L18 44 L64 44 L56 56 Z', '#ffffff') + P('M56 56 L64 44 L98 44 L90 56 Z', '#6fa3ec')
    + P('M90 56 L98 44 L98 64 L90 76 Z', '#2a5fae') + T('M16 66 L46 66', '#c9c9c9', 1.2) + T('M62 63 L84 63', '#a9c8f3', 1.4),
  livre: () => { const a = uid('lv'); return defs(lin(a, '#e04a3c', '#b5281e', 1, 0)) + ombre(52, 36)
    + P('M24 16 L80 12 L84 82 L28 88 Z', `url(#${a})`) + P('M28 88 L84 82 L84 87 L30 93 Z', '#fbf6e9') + P('M24 16 L28 88 L30 93 L26 22 Z', '#8e1c14')
    + T('M30 89.5 L84 84.5', '#d9cfb6', 0.8) + P('M36 30 L72 27 L73 44 L37 47 Z', '#f6e7c1') + T('M42 35 L67 33', '#b5281e', 2) + T('M43 41 L62 39.5', '#b5281e', 1.4)
    + T('M31 20 L33 84', '#ff8a7a', 1.2, { opacity: 0.7 }); },
  bouteille: () => { const a = uid('bt'), b = uid('bt'); return defs(lin(a, '#e9f6ff', '#b9e0fb', 1, 0) + lin(b, '#5cb8f0', '#2d8fd6', 1, 0)) + ombre(50, 16)
    + P('M43 6 L57 6 L57 14 L43 14 Z', '#1e6fd0') + P('M44 14 L56 14 L57 22 C70 28 70 36 68 44 L68 86 C68 90 65 92 61 92 L39 92 C35 92 32 90 32 86 L32 44 C30 36 30 28 43 22 Z', `url(#${a})`)
    + P('M32.4 50 L67.6 50 L67.6 86 C67.6 90 65 92 61 92 L39 92 C35 92 32.4 90 32.4 86 Z', `url(#${b})`, { stroke: 'none', opacity: 0.85 })
    + P('M32 56 L68 56 L68 70 L32 70 Z', '#ffffff') + T('M38 61 L60 61', '#2d8fd6', 2.2) + T('M40 66 L56 66', '#7cc4f2', 1.4)
    + T('M37 30 C35 40 36 72 37 84', '#ffffff', 2.4, { opacity: 0.8 }); },
  velo: () => { const r = 17, roue = (cx) => el('circle', { cx, cy: 70, r, fill: 'none', stroke: '#222', 'stroke-width': 4 }) + el('circle', { cx, cy: 70, r: r - 3, fill: 'none', stroke: '#9e9e9e', 'stroke-width': 1 })
      + Array.from({ length: 8 }, (_, k) => { const t = (k * Math.PI) / 4; return T(`M${cx} 70 L${(cx + (r - 3) * Math.cos(t)).toFixed(1)} ${(70 + (r - 3) * Math.sin(t)).toFixed(1)}`, '#bdbdbd', 0.8); }).join('') + el('circle', { cx, cy: 70, r: 2.2, fill: '#555' });
    return ombre(50, 40, 89) + roue(22) + roue(78) + T('M22 70 L40 46 L68 46 L50 70 Z', '#e53935', 3.6) + T('M50 70 L40 46', '#e53935', 3.6) + T('M68 46 L78 70', '#e53935', 3.6)
      + T('M40 46 L37 38', '#e53935', 3.2) + P('M30 36 C34 33 42 33 45 36 L43 39 L32 39 Z', '#333') + T('M68 46 L66 34 L74 32', '#424242', 3) + T('M72 31 L78 33', '#222', 3.4)
      + el('circle', { cx: 50, cy: 70, r: 4, fill: '#757575', stroke: E, 'stroke-width': 1.2 }) + T('M50 70 L55 77', '#333', 2); },
  oeuf: () => { const a = uid('oe'); return defs(rad(a, '#fffaf0', '#e9cfa3')) + ombre(50, 22, 91) + el('path', { d: 'M50 12 C68 12 78 40 78 60 C78 78 66 90 50 90 C34 90 22 78 22 60 C22 40 32 12 50 12 Z', fill: `url(#${a})`, stroke: '#b89462', 'stroke-width': 1.6 })
    + el('ellipse', { cx: 40, cy: 36, rx: 6, ry: 10, fill: '#fff', opacity: 0.7, transform: 'rotate(-18 40 36)' }); },
  chocolat: () => ombre(50, 32, 92) + P('M20 50 L80 46 L84 90 L24 92 Z', '#c62828') + P('M20 50 L80 46 L80.6 54 L20.6 58 Z', '#e0a73a')
    + P('M24 12 L76 9 L80 47 L22 51 Z', '#6b3d23') + [0, 1, 2].map((i) => [0, 1, 2, 3].map((j) => { const x = 27 + i * 16.5 - j * 0.4, y = 14 + j * 9 - i * 1; return P(`M${x} ${y} L${x + 14} ${y - 0.9} L${x + 14.4} ${y + 7} L${x + 0.4} ${y + 7.9} Z`, '#7d4a2c', { 'stroke-width': 1, stroke: '#4a2614' }) + T(`M${x + 1.5} ${y + 1.5} L${x + 12} ${y + 0.8}`, '#a5694a', 1); }).join('')).join('')
    + T('M30 72 L74 69', '#ffd54f', 2.4) + T('M34 79 L66 77', '#ffcdd2', 1.6),
  arrosoir: () => { const a = uid('ar'); return defs(lin(a, '#7fd17f', '#3f9e45', 1, 0)) + ombre(52, 30)
    + P('M66 52 L92 28 L95 31 L72 60 Z', '#4caf50') + P('M88 22 C92 19 99 24 97 29 L92 31 Z', '#388e3c')
    + P('M26 40 L68 40 L70 90 L24 90 Z', `url(#${a})`) + el('ellipse', { cx: 47, cy: 40, rx: 21, ry: 5, fill: '#2e7d32', stroke: E, 'stroke-width': 1.6 })
    + T('M30 40 C30 18 64 18 64 40', '#2e7d32', 4.5) + T('M30 40 C30 18 64 18 64 40', '#66bb6a', 1.5)
    + T('M33 48 L32 84', '#c8f0c8', 2.4, { opacity: 0.8 }) + T('M24 74 L70 74', '#2e7d32', 1.2); },
  enfant: () => ombre(50, 20) + P('M40 86 L48 86 L48 92 L36 92 C36 89 37 87 40 86 Z', '#3949ab') + P('M52 86 L60 86 C63 87 64 89 64 92 L52 92 Z', '#3949ab')
    + P('M38 60 L62 60 L61 87 L52 87 L50 70 L48 87 L39 87 Z', '#1e5aa8') + P('M34 38 C34 34 38 32 42 32 L58 32 C62 32 66 34 66 38 L66 62 L34 62 Z', '#f9a825')
    + P('M34 38 L26 58 L31 60 L38 46 Z', '#f9a825') + P('M66 38 L74 58 L69 60 L62 46 Z', '#f9a825') + el('circle', { cx: 28.5, cy: 60, r: 3.4, fill: '#d8a17a', stroke: E, 'stroke-width': 1.2 }) + el('circle', { cx: 71.5, cy: 60, r: 3.4, fill: '#d8a17a', stroke: E, 'stroke-width': 1.2 })
    + P('M46 27 L54 27 L54 32 L46 32 Z', '#d8a17a') + el('circle', { cx: 50, cy: 18, r: 11, fill: '#e6b08a', stroke: E, 'stroke-width': 1.6 })
    + P('M39 17 C38 7 48 4 54 6 C60 7 63 12 61 18 C58 13 52 11 46 13 C43 14 41 16 39 17 Z', '#4e342e')
    + el('circle', { cx: 46, cy: 19, r: 1.3, fill: E }) + el('circle', { cx: 54, cy: 19, r: 1.3, fill: E }) + T('M46.5 23.5 C48.5 25 51.5 25 53.5 23.5', E, 1.2),
  camion: () => { const a = uid('cm'); return defs(lin(a, '#ff9b3d', '#e2680c')) + ombre(50, 46, 90)
    + P('M4 26 L62 26 L62 76 L4 76 Z', `url(#${a})`) + T('M8 32 L58 32', '#ffc58a', 1.4) + P('M62 42 L82 42 L94 58 L94 76 L62 76 Z', '#1565c0')
    + P('M66 46 L80 46 L88 58 L66 58 Z', '#bfe3ff') + P('M88 66 L94 66 L94 70 L88 70 Z', '#ffd54f') + P('M2 74 L96 74 L96 79 L2 79 Z', '#455a64')
    + [18, 46, 80].map((cx) => el('circle', { cx, cy: 81, r: 9, fill: '#263238', stroke: E, 'stroke-width': 1.6 }) + el('circle', { cx, cy: 81, r: 3.6, fill: '#b0bec5' })).join(''); },
  terrain: () => { const a = uid('tr'); return defs(lin(a, '#5cbf60', '#3a9a42')) + P('M18 24 L82 24 L96 84 L4 84 Z', `url(#${a})`)
    + [0, 1, 2, 3, 4].map((k) => k % 2 ? '' : P(`M${18 - k * 2.8} ${24 + k * 12} L${82 + k * 2.8} ${24 + k * 12} L${82 + (k + 1) * 2.8} ${36 + k * 12} L${18 - (k + 1) * 2.8} ${36 + k * 12} Z`, '#6fcf73', { stroke: 'none', opacity: 0.6 })).join('')
    + T('M21 28 L79 28 L91 80 L9 80 Z', '#fff', 1.6) + T('M15 54 L85 54', '#fff', 1.6) + el('ellipse', { cx: 50, cy: 54, rx: 11, ry: 5, fill: 'none', stroke: '#fff', 'stroke-width': 1.6 })
    + T('M38 28 L37 34 L63 34 L62 28', '#fff', 1.4) + T('M33 80 L34 72 L66 72 L67 80', '#fff', 1.4) + T('M43 28 L43 22 L57 22 L57 28', '#fafafa', 2) + T('M40 80 L40 90 L60 90 L60 80', '#fafafa', 2.4); },
  lit: () => ombre(52, 44) + P('M6 30 C6 24 18 24 18 30 L18 92 L6 92 Z', '#8d5a33') + P('M88 56 L94 56 L94 92 L88 92 Z', '#8d5a33')
    + P('M18 62 L92 62 L92 74 L18 74 Z', '#a8733f') + P('M18 54 L92 54 L92 64 L18 64 Z', '#ffffff') + P('M20 44 C20 38 40 38 40 44 L40 54 L20 54 Z', '#f5f5f5')
    + P('M34 50 L92 50 L94 66 L32 66 Z', '#4f8fe0') + T('M44 52 L46 64 M58 52 L59 64 M72 52 L72 64 M86 52 L86 64', '#7fb0ee', 1.2),
  cle: () => { const a = uid('cl'); return defs(lin(a, '#ffe082', '#d4a017', 1, 1)) + ombre(52, 34, 72)
    + el('circle', { cx: 26, cy: 50, r: 17, fill: `url(#${a})`, stroke: '#8a6a0a', 'stroke-width': 1.6 }) + el('circle', { cx: 22, cy: 50, r: 6, fill: '#fffdf6', stroke: '#8a6a0a', 'stroke-width': 1.4 })
    + P('M42 46 L94 46 L94 54 L88 54 L88 62 L82 62 L82 54 L76 54 L76 60 L70 60 L70 54 L42 54 Z', `url(#${a})`, { stroke: '#8a6a0a' })
    + T('M46 48.5 L90 48.5', '#fff6cc', 1.4) + T('M16 40 C20 36 28 35 33 38', '#fff6cc', 2, { opacity: 0.8 }); },
};
