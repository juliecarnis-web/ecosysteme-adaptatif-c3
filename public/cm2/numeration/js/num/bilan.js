// Un exercice résumé dans le bilan de « S'entraîner », et les dessins des QCM.
import { esc, md } from './texte.js';
import { CHAMPS } from './champs.js';
import { reponseTexte } from './exo.js';
import { grp } from '../rep/rangs.js';
import { rep } from '../rep/index.js';

const reponseCourte = (P) => P.champs.map((c) => (CHAMPS[c.type] ? CHAMPS[c.type].texte(c) : esc(reponseTexte(c)))).join('<br>');
export const enonceCourt = (P) => `${md(P.consigne)} ${P.expr ? `<b>${md(P.expr)}</b>` : P.support ? '' : `<b>${grp(P.nombre)}</b>`}`;
/** Sous l'énoncé, au bilan : la représentation si l'exercice est à revoir, puis la réponse. */
export const bilanHtml = (P, premier) => `${P.support && !premier ? `<div class="bsup">${rep(P.support)}</div>` : ''}<p class="brep">${reponseCourte(P)}</p>`;

// ───── QCM : sortes de questions et représentations ─────
export const SORTES = { tout: ['vocab', 'methode', 'nombres'], vocab: ['vocab', 'methode'], nombres: ['nombres'] };
export const SORTE_LABEL = { tout: 'Toutes les questions', vocab: 'Vocabulaire et méthode', nombres: 'Nombres et représentations' };
const larg = (S) => (S.cols?.length || S.rods || 10) * 38 + 28; // boulier : même taille de boules quel que soit le nombre de tiges
export const dessin = (S) => (S.figs ? `<div class="figs">${S.figs.map(rep).join('')}</div>` : S.t === 'boulier' ? `<div class="qboul" style="--lb:${larg(S)}px">${rep(S)}</div>` : rep(S));
export const enGrand = (S) => (S.t === 'boulier' ? { ...S, rangs: true } : S);
