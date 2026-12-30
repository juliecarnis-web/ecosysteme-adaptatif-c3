// Ce que « Dans ma classe ! » doit savoir de CETTE appli (Calcul posé). Le reste est dans pont-prof.js, commun à toutes les applis.
// Ici, la fiche et la projection d'un exercice sont celles de l'appli elle-même : le pont utilise ses boutons « Préparer le PDF » et « Projeter au TNI ».
import { NOTIONS, byId } from './content/notions.js';
import { normalize } from './pose/settings.js';
import { feasible } from './pose/gen.js';
import { chapOf } from './prof.js';
import * as store from './store.js';
import { unlock } from './coffre.js';

/** Chapitre d'un exercice, avec le même numéro que dans la liste des notions. */
const chapitreDe = (n) => String(chapOf(n));
export const APPLI = {
  id: 'calcul-pose',
  store,
  deverrouiller: (mdp) => unlock(mdp),
  /** [[numéro, titre], …] : public, tiré de content/notions.js. */
  chapitres: () => NOTIONS.map((n) => [String(n.id), String(n.title)]),
  /** Liste des exercices du coffre ouvert. */
  exercices: (coffre) => coffre.EXERCICES.filter((e) => !coffre.CHAPITRES[chapOf(e.n)]?.bex).map((e) => ({ n: e.n, chapitre: chapitreDe(e.n), titre: String(e.titre || '') })),
  /** Écrans ouverts directement sur une notion : l'adresse de l'appli, puis son bouton de lancement. */
  ouvrir: {
    apprendre: { adresse: (id) => `#apprendre?n=${id}` },
    classe: {
      adresse: () => '#classe', bouton: '#go:not([disabled])', prefs: ['classeMode', 'classeCols', 'classePose', 'classeN', 'classeCount', 'classePad', 'classeQcm'],
      /** Les réglages de la notion, aux niveaux 1, 2 et 3 (ou le niveau possible le plus proche). */
      avant(id) {
        const cols = [1, 2, 3].map((level) => { const c = normalize({ ...byId[id].preset, level }); return [level, 2, 1, 3].map((l) => ({ ...c, level: l })).find(feasible) ?? c; });
        store.setPref('classeMode', 'pose'); store.setPref('classeCols', cols); store.setPref('classePose', cols[0]);
        store.setPref('classeQcm', { ids: [String(id)], count: 8 });
      },
    },
  },
};
