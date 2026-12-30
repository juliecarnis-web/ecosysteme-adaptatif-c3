// Ce que la Compréhension ajoute au moteur « supports » : la liste de ses textes et l'ancienne numérotation des notions.
// Pas de tâches d'écriture « J'écris », ni de ressources du manuel, ni de loupe sur un document.
import { RECITS, MOTS, REPRISES, SOURCES } from './content/textes.js';
export { codeDe } from './content/notions.js'; // anciennes adresses (n=01…)

/** Points d'accroche du moteur. */
export const PLUS = {
  ecrit: false,
  ressources: false,
  texteMin: 12, // « En classe » : le texte et les questions des trois niveaux restent visibles ensemble, sans défilement ; aucun mot sous 12 px
  /** Liste des textes, en bas de l'accueil : [titre, origine]. */
  supports: () => [...RECITS, ...MOTS, ...REPRISES].map((t) => [t.titre, SOURCES[t.src](t.ex)]),
};
// Tâches d'écriture, ressources, loupe : sans objet.
export const TEXTES = {};
export const ecritTasks = () => [];
export const ecritPick = () => null;
export const ecritExercise = () => null;
export const parasHtml = () => '';
export const starsOf = () => [];
export const repTitle = () => '';
export const repNote = () => '';
export const ressourcesOf = () => ({ here: [], other: [] });
export const resLink = () => '';
export const resSetupHtml = () => '';
export const initZoom = () => {};
export const openZoom = () => {};
