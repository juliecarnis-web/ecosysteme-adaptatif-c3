// Ce que « Dans ma classe ! » doit savoir de CETTE appli. Le reste est dans pont-prof.js, commun à toutes les applis.
// La fiche et la projection d'un exercice sont celles de l'appli : le pont utilise ses boutons « Préparer le PDF » et « Projeter au TNI ».
// Les fiches d'histoire des arts sont les exercices 238 (avec l'œuvre) et 239 (cadre pour le dessin) de chaque semaine : elles s'impriment depuis « Évaluations ».
import { NOTIONS } from './content/notions.js';
import { chapOf } from './prof.js';
import * as store from './store.js';
import { REGLAGES } from './reglages.js';
import { unlock } from './coffre.js';
export const APPLI = {
  id: REGLAGES.id,
  store,
  deverrouiller: (mdp) => unlock(mdp),
  /** [[numéro, titre], …] : public, tiré de content/notions.js. */
  chapitres: () => NOTIONS.filter((n) => n.ready).map((n) => [String(n.id), String(n.title)]),
  exercices: (coffre) => coffre.EXERCICES.map((e) => ({ n: e.n, chapitre: String(chapOf(e.n)).padStart(2, '0'), titre: String(e.titre || '') })),
  style: '.in-pont .fctrl [data-act="fs"] { display: none; }',
  ouvrir: {
    apprendre: { adresse: (id) => `#apprendre?n=${id}`, bouton: '#go:not([disabled])' },
    classe: { adresse: (id) => `#classe?n=${id}`, bouton: '#launch:not([disabled])', prefs: ['classCfg'] },
  },
};
