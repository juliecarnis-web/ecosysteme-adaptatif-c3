// Texte : typographie française et petit balisage.
import { lire } from './dec.js';
export const NBSP = ' ';
export const NNBSP = ' ';
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** Apostrophe courbe, espaces insécables (? ! : ; « »), milliers, signes d'opération. */
export function typo(s) {
  return String(s).replace(/'/g, '’')
    .replace(/ ([?!;»]|:(?=\s|$|\*|=))/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NNBSP}`).replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NNBSP}`)
    .replace(/ → /g, `${NBSP}→${NBSP}`).replace(/ ([×÷=])/g, `${NBSP}$1`).replace(/× /g, `×${NBSP}`);
}
/** Balisage : **gras**, ==rouge==. Espace insécable entre un nombre et son unité. */
const ORD = { e: 'ᵉ', re: 'ʳᵉ', er: 'ᵉʳ' };
const UNITES = 'km|hm|dam|m|dm|cm|mm|t|kg|hg|dag|g|dg|cg|mg|hL|daL|L|dL|cL|mL|m²|dm²|cm²|€|c|h|min|s|carreaux?|fois';
const RX_U = new RegExp(`(\\d) (${UNITES})(?![\\wÀ-ÿ²])`, 'g');
export const md = (s) => typo(esc(s)).replace(/(\d)(re|er|e)(?![\wÀ-ÿ])/g, (m, n, e) => n + ORD[e]).replace(/([\wÀ-ÿ]+(?:-t)?-(?:ils?|elles?|on))(?![\wÀ-ÿ-])/g, '<span class="nb">$1</span>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<b class="rouge">$1</b>')
  .replace(RX_U, `$1${NBSP}$2`);
/** Adresse d'une image (dans l'aperçu en un seul fichier, l'image est incluse : globalThis.__IMG). */
export const imgSrc = (f) => globalThis.__IMG?.[f] || `assets/img/${f}`;
/** Lit un nombre écrit à la française (« 4,5 », « 2 500 »). null si illisible. Valeur exacte : voir dec.js. */
export const lireNombre = (s) => lire(String(s ?? '').replace(/[a-zA-Zµ²€]+$/, '').trim());
export const nombre = (v) => String(v).replace('.', ',');
/** Texte en cursive (titres, consignes) : espace des milliers plus large, l'espace fine se voit à peine dans Playwrite. */
export const curs = (s) => String(s).replace(/ /g, NBSP);
