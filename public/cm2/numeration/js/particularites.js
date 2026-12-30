// Ce que la Numération apporte au moteur « ateliers » : son matériel (rep/), ses exercices (num/), son bonus.
import { mountAtelier } from './num/atelier.js';
import { mountProjection } from './num/projection.js';
import { droiteCommune } from './num/manuel.js';
import { rep } from './rep/index.js';

export { md, esc, typo, curs, imgSrc } from './num/texte.js';
export { bloc, blocs, framesOf, enonceHtml, champsHtml, monterChamps, verifierChamp, compareHtml, correctionHtml } from './num/exo.js';
export { enonceCourt, bilanHtml, SORTES, SORTE_LABEL, dessin, enGrand } from './num/bilan.js';
export { chapOf, parseSelection, apercu } from './num/manuel.js';
export { tenir } from './num/tenir.js';
export { ardoiseHtml, versionsCarte, questionsDe, versionsQuestion } from './num/tableau.js';
export { articleHtml, rectoHtml, ajusterRecto, verso } from './num/fiche.js';

/** Points d'accroche du moteur. */
export const PLUS = {
  /** Bonus : carte sur l'accueil et dans « Je révise, je mémorise ». */
  bonus: [{ id: 'bonus1', titre: 'Un nombre, plusieurs représentations', texte: 'Je change le nombre : le boulier, le tableau et les autres représentations changent ensemble.', classe: 'Un nombre à projeter : je montre une représentation, les élèves trouvent les autres.' }],
  prefsClasse: ['projNum'], // réglages de cette activité, gérés aussi par « Dans ma classe ! »
  diapo: [746, 527], // taille des images de la méthode
  /** « En classe » : la représentation se montre à la demande (touche M). */
  representation: true,
  aideClasse: { touche: '<b>M</b> montrer ou cacher la représentation', echap: 'quitter' },
  /** Droite graduée commune à toutes les questions d'un exercice du manuel. */
  commun: (ex, corrige) => (ex.droite ? rep(droiteCommune(ex, corrige)) : ''),
  /** QCM au tableau : dessin de « À retenir », et mises en page à essayer. */
  solution: (Q, images) => (Q.sol && !(images && Q.sol.t === Q.choix[0].t && Q.sol.t === 'boulier') ? Q.sol : null),
  versionsQcm: (Q, montree) => (Q.fig ? ['cote', '', 'cote serre', 'serre'] : montree && Q.sol ? ['', 'cote2', 'serre', 'cote2 serre'] : ['', 'serre']),
  /** Adresses propres à l'appli : #bonus1 et #classe-bonus1. */
  route(path, ctx, params) { if (path === 'bonus1') mountAtelier(ctx, params.get('o')); else if (path === 'classe-bonus1') mountProjection(ctx); else return false; return true; },
  fiche: 'xnum', bexEnGrand: true, // style des fiches
  // BEX : cadres de travail au recto, et ce que l'élève trouve au verso.
  cadres: ['Ma représentation', 'Mes réponses'],
  versoContient: 'le titre en rouge, la représentation et les réponses',
};
