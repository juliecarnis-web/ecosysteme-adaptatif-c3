// Un exercice résumé dans le bilan de « S'entraîner », et les figures des QCM.
import { md } from './texte.js';
import { CHAMPS } from './champs.js';
import { blocs } from './exo.js';
import { fig } from '../fig/index.js';

export const enonceCourt = (P) => md(P.consigne);
const reponseCourte = (P) => (P.trace ? '' : P.champs.map((c) => `${P.champs.length > 1 ? `${md(c.label)} : ` : ''}${c.type === 'figures' ? `<span class="bfigs">${c.rep.length ? c.rep.map((i) => `<span><b>${'ABCDE'[i]}</b>${fig(c.figs[i])}</span>`).join('') : 'aucun'}</span>` : CHAMPS[c.type].texte(c)}`).join('<br>'));
/** Sous l'énoncé, au bilan : la figure si l'exercice est à revoir, puis la réponse. */
export const bilanHtml = (P, premier) => `${!premier ? `<div class="bsup">${blocs(P.trace ? P.trace.juste : P.figs?.length ? P.figs : P.champs[0].fig ? [P.champs[0].fig] : [])}</div>` : ''}${P.trace ? '' : `<div class="brep">${reponseCourte(P)}</div>`}`;

// ───── QCM : sortes de questions et figures ─────
export const SORTES = { tout: ['vocab', 'proprietes', 'methode', 'figures'], vocab: ['vocab', 'proprietes', 'methode'], figures: ['figures'] };
export const SORTE_LABEL = { tout: 'Toutes les questions', vocab: 'Vocabulaire, propriétés, méthode', figures: 'Lecture de figures' };
export const dessin = (S) => (S.figs ? `<div class="figs n${S.figs.length}">${S.figs.map(fig).join('')}</div>` : fig(S));
export const enGrand = (S) => S;
