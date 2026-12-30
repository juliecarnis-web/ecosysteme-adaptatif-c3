// Ce que le Vocabulaire ajoute au moteur « langue » : bonus sur les mots de l'année, illustrations des leçons.
// Il n'a pas de corpus de phrases : les réglages « exercices bruts » et « support » n'existent pas ici.
import { LISTES } from './content/corpus.js';
import { BONUS } from './bonus/index.js';
import { img } from './viz.js';

const NMOTS = LISTES.reduce((a, l) => a + l.mots.length, 0);
const cartes = (lien, texte) => `<div class="picker">${BONUS.map((b) => `<a class="ncard bcard" style="text-decoration:none" href="#${lien}${b.id}"><span class="ntitle">${b.titre}</span><span class="bdesc">${b[texte]}</span></a>`).join('')}</div>`;

/** Points d'accroche du moteur. */
export const PLUS = {
  /** Bas de la page d'accueil. */
  accueil: () => `<section aria-labelledby="mb" id="bonus"><h2 id="mb">Bonus</h2>
      <p class="lead">Entraîne-toi à mémoriser les ${NMOTS} mots étudiés cette année.</p>
      ${cartes('', 'texte')}
    </section>`,
  /** Bas de la page « En classe ». */
  classe: () => `
    <section class="bclasse" aria-labelledby="bcl"><h2 id="bcl">Bonus</h2><p class="lead">Les ${NMOTS} mots étudiés cette année, à projeter ou à imprimer.</p>${cartes('classe-', 'classe')}</section>`,
  /** Illustrations : l'élève en tête de leçon, l'image de l'exemple guidé. */
  eleve: (n) => `<div class="eleve" aria-hidden="true">${img(`eleve-${n.id}`)}</div>`,
  modele: (n) => (n.modele ? `<figure class="modele">${img(n.modele)}</figure>` : ''),
  imagesDabord: true, // les images de la leçon suivent directement « Je retiens », en grand
  serre: true, // TNI : mise en page resserrée quand tout ne tient pas (.fmain.serre dans matiere.css)
  /** Bonus proposés à « Je révise, je mémorise » ; « ← Bonus » y ramène aussi. */
  catalogue: BONUS,
  retour: (path) => path === 'bonus',
  /** Adresses propres à l'appli : #dictee, #classe-dictee… et #bonus. */
  route(path, { setView, mount, home }) {
    if (path === 'bonus') { home(); document.getElementById('bonus')?.scrollIntoView(); return true; }
    const classe = path.startsWith('classe-'), b = BONUS.find((x) => x.id === path.replace(/^classe-/, ''));
    if (!b) return false;
    if (classe) document.querySelector('#nav a[data-r="classe"]')?.setAttribute('aria-current', 'page');
    b.ouvrir({ setView, mount, classe });
    return true;
  },
};
// Réglages du corpus de phrases : sans objet.
export const SUPPORTS = [];
export const setConjMode = () => {};
export const setSupport = () => {};
export const bandsOf = () => [];
export const drawBrut = () => false;
export const CONJ_FIELD = () => '';
export const SUPPORT_FIELD = () => '';
export const supportNoteText = () => '';
export const contextHtml = () => '';
export const offNote = () => '';
export const ctxHtml = () => '';
