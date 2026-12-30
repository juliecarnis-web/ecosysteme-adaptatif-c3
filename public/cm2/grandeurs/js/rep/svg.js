// Petits outils communs du moteur de représentations (SVG).
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const r2 = (v) => Math.round(v * 100) / 100;
const att = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false).map(([k, v]) => ` ${k}="${typeof v === 'number' ? r2(v) : esc(v)}"`).join('');
export const el = (tag, o = {}, inner = null) => (inner === null ? `<${tag}${att(o)}/>` : `<${tag}${att(o)}>${inner}</${tag}>`);
/** Texte SVG ; f = taille en unités du dessin. */
export const txt = (x, y, s, o = {}) => el('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', ...o }, esc(s));
/** Enveloppe : largeur naturelle en px (le dessin se réduit sur un petit écran, jamais il ne déborde). */
export function svg(cls, [x0, y0, w, h], label, inner, { px = w, max = null } = {}) {
  return `<svg class="rsvg ${cls}" viewBox="${r2(x0)} ${r2(y0)} ${r2(w)} ${r2(h)}" width="${r2(px)}" style="max-width:min(100%, ${r2(max || px)}px)" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
export const COUL = { encre: '#141414', bleu: '#163a9c', bleuClair: '#e6edfb', filet: '#1e4fd8', rouge: '#c62828', gris: '#767676', grisClair: '#e9e6dd', fond: '#ffffff' };
export const FONT = "font-family:Andika,'Atkinson Hyperlegible','Trebuchet MS',sans-serif";
let nid = 0;
/** Identifiant unique (dégradés, motifs) : plusieurs dessins dans une même page. */
export const uid = (p) => `${p}${++nid}`;
