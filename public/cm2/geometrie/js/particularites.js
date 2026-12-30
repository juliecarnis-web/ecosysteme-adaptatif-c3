// Ce que la Géométrie apporte au moteur « ateliers » : ses figures (fig/), ses exercices (geo/), ses instruments, ses deux modules.
import { solution, versionsQcm } from './figures/qcm.js';
import { cote } from './geo/exo.js';
import { monterDeplier } from './geo/deplier.js';
import { outilsTableau } from './geo/tableau.js';
import { tailleReelle } from './geo/fiche.js';
import { route, outilsEntrainer } from './geo/ecrans.js';

export { md, esc, typo, curs, imgSrc } from './geo/texte.js';
export { bloc, blocs, framesOf, enonceHtml, champsHtml, monterChamps, verifierChamp, compareHtml, correctionHtml } from './geo/exo.js';
export { enonceCourt, bilanHtml, SORTES, SORTE_LABEL, dessin, enGrand } from './geo/bilan.js';
export { chapOf, parseSelection, apercu } from './figures/manuel.js';
export { tenir } from './geo/tenir.js';
export { ardoiseHtml, versionsCarte, questionsDe, versionsQuestion } from './geo/tableau.js';
export { articleHtml, rectoHtml, ajusterRecto, verso } from './geo/fiche.js';

/** Points d'accroche du moteur. */
export const PLUS = {
  /** Proposé dans « Je révise, je mémorise », à côté des chapitres. */
  bonus: [
    { id: 'solides', titre: 'Manipuler les solides', ico: '🧊', texte: 'Je fais tourner un solide et je le déplie jusqu’à son patron.', classe: 'Un solide à tourner et à déplier au tableau, jusqu’à son patron.', lienClasse: '#classe?outil=deplier' },
    { id: 'polygones', titre: 'Tracer un polygone', ico: '📐', texte: 'Je regarde la construction étape par étape, puis je la refais sur mon cahier.', classe: 'La construction pas à pas, avec la règle, l’équerre et le compas.', lienClasse: '#classe?n=5&outil=tracer' },
  ],
  route, outilsEntrainer,
  diapo: [1300, 918], // taille des images de la méthode
  coteACote: cote, // énoncé et réponses côte à côte sur un écran large
  vus: 40, // exercices récents à ne pas redonner trop vite
  /** Sous une correction, au chapitre 0 : le solide se déplie. */
  apresCorrection: {
    html: (P) => (P.solide && P.solide.n !== 'boule' ? '<div class="dp-ex"><button class="btn ghost" type="button" id="dpx">▶ Déplier ce solide</button></div>' : ''),
    brancher(hote, P) { hote.querySelector('#dpx')?.addEventListener('click', (e) => { const z = e.target.parentElement; z.classList.add('deplier'); z.innerHTML = '<div></div>'; globalThis.__dp = monterDeplier(z.firstChild, { solide: P.solide }); z.querySelector('.dp-vue').focus({ preventScroll: true }); z.scrollIntoView({ block: 'nearest' }); globalThis.__dp.jouer(); }); },
  },
  /** « En classe » */
  chapitreClasse: '1', classeNeuve: true,
  aideClasse: { touche: '<b>O</b> instruments (règle, équerre, compas, crayon, gomme)', echap: 'ranger les instruments, puis quitter' },
  ajusteSaisie: () => true, // la carte se réajuste pendant la saisie
  outilsTableau, motsMasques: true, // la barre du tableau est plus remplie : les mots s'effacent sur un petit écran
  questions: true, // manuel projeté : a), b), c) sont des questions
  solution, versionsQcm, // QCM au tableau
  // Fiches et BEX
  fiche: 'xgeo', ficheBex: true, margesFiche: '10mm 12mm 12mm', tailleReelle,
  cadres: ['Mon travail'],
  versoContient: 'le titre en rouge, les figures, les réponses. Les constructions aux instruments sont sur un papier blanc collé',
};
