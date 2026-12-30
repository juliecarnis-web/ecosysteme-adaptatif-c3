// Un exercice de grandeurs et mesures : voir figures/exo.js.
import { creerExo } from '../figures/exo.js';
import { md, esc, typo, curs, imgSrc } from './texte.js';
import { fig } from '../rep/index.js';
import { CHAMPS } from './champs.js';

export const { bloc, blocs, consigneHtml, enonceHtml, correctionHtml, framesOf, champsHtml, monterChamps, verifierChamp, compareHtml } = creerExo({ md, esc, typo, curs, imgSrc, fig, CHAMPS, courts: ['entier', 'nombre'] });
/** Énoncé et réponses côte à côte sur un écran large, quand les réponses prennent beaucoup de place. */
export const cote = (P) => !P.trace && !!(P.figs?.length) && P.champs.length > 3;
