// Ce que les Grandeurs et mesures apportent au moteur « ateliers » : leurs représentations (rep/), leurs exercices (gm/), leurs sept modules à manipuler (mod/).
import { solution, versionsQcm } from './figures/qcm.js';
import { cote } from './gm/exo.js';
import { blocLecon } from './gm/lecon.js';
import { estModule, tenirCarte } from './gm/tableau.js';
import { agrandir } from './gm/bilan.js';
import { plancheHtml } from './gm/planche.js';
import { MODULES, liensModules } from './mod/index.js';
import { pageModule } from './mod/page.js';

export { md, esc, typo, curs, imgSrc } from './gm/texte.js';
export { bloc, blocs, framesOf, enonceHtml, champsHtml, monterChamps, verifierChamp, compareHtml, correctionHtml } from './gm/exo.js';
export { enonceCourt, bilanHtml, SORTES, SORTE_LABEL, dessin, enGrand } from './gm/bilan.js';
export { chapOf, parseSelection, apercu } from './figures/manuel.js';
export { tenir } from './gm/tenir.js';
export { ardoiseHtml, versionsCarte, questionsDe, versionsQuestion } from './gm/tableau.js';
export { articleHtml, rectoHtml, ajusterRecto, verso } from './gm/fiche.js';

/** Points d'accroche du moteur. */
export const PLUS = {
  /** Les sept modules : en bonus sur l'accueil (#caisse…) et en bas de « En classe ». */
  bonus: MODULES.map((m) => ({ id: m.id, titre: m.titre, ico: m.ico, texte: m.eleve, classe: m.eleve, lienClasse: `#classe?outil=${m.id}` })),
  phraseBonus: { eleve: 'Manipule la monnaie, les masses, les contenances, les longueurs et les durées.', classe: 'Un module seul, en grand : les élèves viennent manipuler au doigt ou au stylet.' },
  /** Adresses propres à l'appli : un module (#entrainer?outil=…, #classe?outil=…), et la planche de toutes les représentations (page de contrôle, #planche). */
  route(path, ctx, p) {
    if ((path === 'entrainer' || path === 'classe') && p.get('outil')) pageModule(ctx, { id: p.get('outil'), ch: p.get('n'), classe: path === 'classe' });
    else if (MODULES.some((m) => m.id === path)) pageModule(ctx, { id: path, ch: p.get('n'), accueil: true });
    else if (path === 'planche') { ctx.mount(null); ctx.setView(plancheHtml(), { title: 'Représentations' }); } else return false;
    return true;
  },
  /** Liens vers les modules des chapitres choisis. */
  outilsEntrainer: (chs) => liensModules(chs, 'entrainer'),
  // Leçons
  methodesLarges: true, questionExemple: true,
  blocLecon,
  coteACote: cote, // énoncé et réponses côte à côte sur un écran large
  vus: 40, // exercices récents à ne pas redonner trop vite
  /** « En classe » : à 1 exercice « Au tableau », la série contient aussi des exercices à manipuler dans la carte. */
  classeNeuve: true, motsMasques: true,
  aideClasse: { echap: 'quitter', suite: 'Avec 1 exercice « Au tableau », la série contient aussi des exercices à manipuler (montre, caisse, tableau de conversion…).' },
  gardeEnClasse: (P, { n, mode }) => (n === 1 && mode === 'tableau') || !estModule(P),
  classeForm: (P) => (estModule(P) ? ' tmod' : ''),
  ajusteSaisie: (P) => !estModule(P), // la carte se réajuste pendant la saisie, sauf pendant une manipulation
  tenirCarte,
  gardeTouche: (t, k) => !!t?.closest?.('[role="slider"], [role="application"]') && /^(Arrow|Page|Enter| )/.test(k),
  questions: true, // manuel projeté : a), b), c) sont des questions
  solution, versionsQcm, apresQcm: (root) => { agrandir(root); requestAnimationFrame(() => agrandir(root)); }, // QCM
  // Fiches et BEX
  fiche: 'xgm', ficheBex: true, margesFiche: '10mm 12mm 12mm',
  cadres: ['Mon travail'],
  versoContient: 'le titre en rouge, puis les réponses',
};
