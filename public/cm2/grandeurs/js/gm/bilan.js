// Un exercice résumé dans le bilan de « S'entraîner », et les dessins des QCM.
import { md } from './texte.js';
import { CHAMPS } from './champs.js';
import { bloc, blocs } from './exo.js';
import { fig } from '../rep/index.js';

export const enonceCourt = (P) => md(P.consigne);
const reponseCourte = (P) => (P.trace ? '' : P.champs.map((c) => `${md(c.label)} ${c.type === 'choix' && c.opts[c.rep].rep ? `<span class="bfigs">${fig(c.opts[c.rep].rep)}</span>` : CHAMPS[c.type].texte(c)}`).join('<br>'));
/** Sous l'énoncé, au bilan : le dessin si l'exercice est à revoir, puis la réponse. */
export const bilanHtml = (P, premier) => `${!premier ? `<div class="bsup">${blocs(P.trace ? P.trace.juste : P.figs?.length ? P.figs : P.champs[0].fig ? [P.champs[0].fig] : [])}</div>` : ''}${P.trace ? '' : `<div class="brep">${reponseCourte(P)}</div>`}`;

// ───── QCM : sortes de questions et dessins ─────
export const SORTES = { tout: ['vocab', 'savoir', 'methode', 'exos'], cours: ['vocab', 'savoir', 'methode'], exos: ['exos'] };
export const SORTE_LABEL = { tout: 'Toutes les questions', cours: 'Vocabulaire, ce que je dois savoir, méthode', exos: 'Exercices' };
/** Un dessin : une représentation { t, … }, une proposition { rep, alt } ou la liste des dessins d'un énoncé. */
export const dessin = (S) => (Array.isArray(S) ? (S.length > 1 ? bloc({ figs: S }) : fig(S[0])) : S.rep ? fig(S.rep) : fig(S));
export const enGrand = (S) => S;
/** Réviser : les dessins de la question et de « À retenir » sont agrandis pour occuper la place disponible
 *  (jusqu'à 2,2 fois, sans dépasser 45 % de la hauteur de l'écran ; 32 % pour « À retenir »). */
export function agrandir(root = document) {
  root.querySelectorAll('.qcmx .qfig').forEach((f) => {
    const c = [...f.children].find((x) => !x.classList.contains('loupe-btn')); if (!c) return;
    c.style.zoom = 1;
    const L = f.getBoundingClientRect().width - 44, r = c.getBoundingClientRect(); if (!r.width || !r.height || L <= 0) return;
    const z = Math.min(2.2, L / r.width, (innerHeight * (f.closest('.fbk') ? 0.32 : 0.45)) / r.height);
    if (z > 1.05) c.style.zoom = z.toFixed(3);
  });
}
