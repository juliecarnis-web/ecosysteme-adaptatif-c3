// Papier Seyès à la taille réelle du cahier : grands carreaux de 8 mm, interlignes de 2 mm. Dessiné en traits (SVG) pour s'imprimer même quand le navigateur n'imprime pas les fonds.
import { esc, typo } from '../lib.js';
export const CARREAU = 8, PETIT = 2;
/** l, h : place disponible, en mm. On garde des grands carreaux entiers. marge : position de la ligne rouge. */
export function seyes(l, h, marge = 32) {
  const H = Math.floor(h / CARREAU + 1e-6) * CARREAU, W = Math.floor((l - marge) / CARREAU + 1e-6) * CARREAU + marge; let t = '';
  const L = (x1, y1, x2, y2, c, e) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${e}"/>`;
  for (let y = PETIT; y < H; y += PETIT) if (y % CARREAU) t += L(0, y, W, y, '#c6cdea', 0.12);
  for (let x = marge + CARREAU; x <= W; x += CARREAU) t += L(x, 0, x, H, '#c6cdea', 0.12);
  for (let y = 0; y <= H; y += CARREAU) t += L(0, y, W, y, '#7d84c4', 0.25);
  t += L(marge, 0, marge, H, '#d9403a', 0.35);
  return `<svg class="seyes" data-h="${H}" viewBox="0 -0.2 ${W} ${H + 0.4}" width="${W}mm" height="${H + 0.4}mm" aria-hidden="true">${t}</svg>`;
}

// ───── Un texte écrit sur Seyès, comme dans le cahier : une ligne par grand carreau, l'écriture posée sur la ligne ─────
const PAGE = { l: 190, h: 277, marge: 32 }; // mm
/** Remplit z de feuilles A4 (autant qu'il en faut). La taille de l'écriture est celle des corrections de BEX : 4,6 mm pour la cursive. */
export function feuillesSeyes(z, lignes, cursive = true) {
  const H = Math.floor(PAGE.h / CARREAU) * CARREAU, rangs = H / CARREAU - 2; // on commence à la deuxième grande ligne
  const texte = lignes.map((p) => `<p>${typo(esc(p))}</p>`).join('');
  const page = (k) => `<section class="hfi hsp"><div class="hsc">${seyes(PAGE.l, PAGE.h, PAGE.marge)}<div class="hsv" style="top:${CARREAU + 0.2}mm;height:${rangs * CARREAU + 3}mm;left:${PAGE.marge + 1}mm;right:0"><div class="hst${cursive ? ' cursive' : ''}" style="--k:${k}">${texte}</div></div></div></section>`;
  z.innerHTML = page(0);
  // Où l'écriture se pose dans sa ligne (cela dépend de la police) : mesuré, puis décalé pour tomber sur la grande ligne.
  const t = z.querySelector('.hst'), ech = z.querySelector('.hsp').getBoundingClientRect().width / 210, sonde = document.createElement('span');
  sonde.className = 'hsonde'; t.querySelector('p').prepend(sonde); const base = (sonde.getBoundingClientRect().bottom - t.getBoundingClientRect().top) / ech; sonde.remove();
  const total = Math.round(t.getBoundingClientRect().height / ech / CARREAU), pages = Math.max(1, Math.ceil(total / rangs));
  z.innerHTML = Array.from({ length: pages }, (_, k) => page(k)).join('');
  z.querySelectorAll('.hst').forEach((e, k) => { e.style.top = `${CARREAU - base - k * rangs * CARREAU}mm`; });
  z.dataset.pages = pages;
}
