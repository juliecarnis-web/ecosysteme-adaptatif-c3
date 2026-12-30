// Les questions d'un exercice du manuel, telles qu'elles sont imprimées (fiche A4 et recto des BEX).
import { construire, droiteCommune } from './manuel.js';
import { rep } from '../rep/index.js';
import { esc, typo, md } from './texte.js';
import { verso as versoCahier } from './verso.js';

const lignes = (c) => (c.lignes.length ? `<div class="xrep" aria-hidden="true">${c.lignes.map((l) => `<p><span>${l ? `${l} :` : ''}</span><i></i></p>`).join('')}</div>` : '');
const droite = (ex) => { const D = droiteCommune(ex); return D ? `<div class="xdroite">${rep(D)}</div>` : ''; };
/** chapitre : { type, consigne, lignes } ; li : avec des lignes pour répondre. */
const itemsHtml = (ex, chapitre, li) => `${droite(ex)}<div class="xitems n${ex.items.length} ${chapitre.type}">${construire(ex, chapitre).map((x) => `<section class="xit">${x.lettre ? `<b class="xlet">${x.lettre})</b>` : ''}<div class="xfig">${x.enonce}</div>${li ? lignes(chapitre) : ''}</section>`).join('')}</div>`;
export const articleHtml = (ex, chapitre, li) => `<article class="xex" data-n="${ex.n}"><header class="xh"><span class="xn">${ex.n}</span><span class="xsf">${typo(esc(chapitre.titre))}</span></header>
      <p class="xcons">${md(chapitre.consigne)}</p>${itemsHtml(ex, chapitre, li)}</article>`;
export const rectoHtml = (ex, chapitre) => `<p class="xcons">${md(chapitre.consigne)}</p>${itemsHtml(ex, chapitre, false)}`;
/** Recto des BEX : le plus grand possible, puis les cadres de travail s'il reste au moins 45 mm. */
export function ajusterRecto(r, box, work) {
  const E = box.querySelector('.bex-en');
  const dedans = () => [...E.querySelectorAll('.xit')].every((x) => x.scrollWidth <= x.clientWidth + 1) && [...E.querySelectorAll('.exo-nb, .ptxt, .psous, .carton, .etiq, .compteur, svg')].every((x) => { const a = x.getBoundingClientRect(), b = (x.closest('.xit') || box).getBoundingClientRect(); return a.right <= b.right + 1 && a.left >= b.left - 1; });
  const ok = () => box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1 && dedans();
  const ajuster = () => { let z = 2.4; box.style.setProperty('--bz', z); while (!ok() && z > 1) { z = Math.max(1, Math.round((z - 0.05) * 100) / 100); box.style.setProperty('--bz', z); } return z; };
  if (work) work.hidden = false; let z = ajuster();
  if (work && (!ok() || z < 1.15)) { work.hidden = true; z = ajuster(); }
  return { z, ok };
}
export const verso = (ex, chapitre, titre) => versoCahier(ex, chapitre, construire(ex, chapitre), titre);
