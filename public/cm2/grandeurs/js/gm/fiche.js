// Les exercices du manuel tels qu'ils sont imprimés (fiche A4 et BEX).
import { creerFiche } from '../figures/fiche.js';
import { chapOf } from '../figures/manuel.js';
import { esc, typo, md } from './texte.js';
import { enonceHtml } from './exo.js';
import { verso as versoCahier } from './verso.js';

/** Question telle qu'elle est écrite sur la fiche : son libellé, les propositions à recopier (estimer), puis une ligne (option). */
function questionsHtml(P, lignes) {
  if (P.trace) return lignes ? '<div class="xz"><span>Ma réponse</span></div>' : '';
  const L = lignes ? ' <i class="xl"></i>' : '';
  return `<div class="xqs${P.champs.length > 3 ? ' xcols' : ''}">${P.champs.map((c) => {
    if (c.type === 'choix' && c.recopier) return `<div class="xq"><p>${md(c.label)}</p><p class="xopts">${c.opts.map(md).join(' – ')}</p>${lignes ? '<p><i class="xl xlw"></i></p>' : ''}</div>`;
    if (c.type === 'choix') return `<div class="xq"><p>${md(c.label).replace('…', ' …………… ')}</p></div>`;
    if (c.type === 'nombre' && c.u) return `<div class="xq"><p>${md(c.label)} ${lignes ? '<i class="xl"></i>' : '……………'} ${esc(c.u)}</p></div>`; // « 3,5 km = ______ m », comme le manuel
    return `<div class="xq"><p>${md(c.label)}${L}</p></div>`;
  }).join('')}</div>`;
}
export const { articleHtml, rectoHtml, ajusterRecto } = creerFiche({ classe: 'xgm', md, esc, typo, enonceHtml, questionsHtml });
export const verso = (ex, chapitre, titre) => versoCahier(ex, Number(chapOf(ex.n)), titre);
