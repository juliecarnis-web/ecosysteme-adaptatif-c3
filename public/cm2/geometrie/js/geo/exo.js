// Un exercice de géométrie : voir figures/exo.js.
import { creerExo } from '../figures/exo.js';
import { md, esc, typo, curs, imgSrc } from './texte.js';
import { fig } from '../fig/index.js';
import { CHAMPS } from './champs.js';

export const { bloc, blocs, consigneHtml, enonceHtml, correctionHtml, framesOf, champsHtml, monterChamps, verifierChamp, compareHtml } = creerExo({ md, esc, typo, curs, imgSrc, fig, CHAMPS, courts: ['entier', 'coord', 'nom'] });
/** Énoncé et réponses côte à côte sur un écran large, quand les réponses prennent beaucoup de place. */
export const cote = (P) => !P.trace && !!(P.figs?.length) && !P.champs.some((c) => c.type === 'figures' && P.champs.length === 1) && (P.champs.length > 3 || P.type === 'mesurer' || P.champs.some((c) => ['ordre', 'trous', 'trajet'].includes(c.type) || c.long));
