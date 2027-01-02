// Ce que Dictées ajoute au moteur « langue » : la page de chaque semaine, les dictées avec la voix, la couleur de l'élève, le tableau.
import * as semaine from './dictee/semaine.js';
import * as lundi from './dictee/lundi.js';
import * as texte from './dictee/texte.js';
import * as classe from './dictee/classe.js';
import * as jours from './dictee/jours.js';
import { HUB } from './hub.js';
import { DICTEES, ouvrir as reviser } from './dictee/reviser.js';
import * as portail from './dictee/portail.js';
import * as surprise from './dictee/surprise.js';
import { appliquerLecture, couleur, setCouleur, choixCouleur, ceQueFait, typo, store } from './dictee/commun.js';
import { SEMAINES } from './semaines/index.js';

appliquerLecture();
const ROUTES = { semaine: semaine.ouvrir, lundi: lundi.ouvrir, jeudi: (c) => texte.ouvrir(c, 'jeudi'), vendredi: (c) => texte.ouvrir(c, 'vendredi'), 'classe-lundi': (c) => classe.ouvrir(c, 'lundi'), 'classe-mardi': (c) => classe.ouvrir(c, 'mardi'), 'classe-jeudi': (c) => classe.ouvrir(c, 'jeudi'), 'classe-vendredi': (c) => classe.ouvrir(c, 'vendredi'), trous: classe.trous, 'classe-trous': classe.trous, ...Object.fromEntries(DICTEES.map((d) => [d.id, (c) => reviser(c, d)])), surprise: surprise.ouvrir, surprises: surprise.plusieurs, jours: jours.choisir };
export const PLUS = {
  accueil: () => `<section class="dcoul" id="macouleur"><b>Ma couleur</b>${choixCouleur(couleur())}<span class="vnote">${ceQueFait(couleur())}</span></section>`,
  classe: classe.rubrique,
  /** Pour « Je révise, je mémorise » : les dictées de la semaine, envoyées avec les 26 chapitres ; revenir à la semaine y veut dire « terminé ». */
  catalogue: DICTEES,
  retour: (path) => path === 'semaine' || path === 'jours',
  /** Adresses propres à l'appli : #semaine?n=01, #lundi, #jeudi, #vendredi, #classe-lundi…, #trous. */
  route(path, { setView, mount }) {
    if (!ROUTES[path]) return false;
    document.querySelector(`#nav a[data-r="${/^(classe-|trous)/.test(path) ? 'classe' : /^surprise/.test(path) ? '' : /a=(entrainer|ecrire|choisir|bilan)/.test(location.hash) ? 'entrainer' : path === 'semaine' ? '' : 'apprendre'}"]`)?.setAttribute('aria-current', 'page');
    ROUTES[path]({ setView, mount }); return true;
  },
};
// ⚠ Provisoire (voir DEMANDES-SOCLE.md) : le moteur n'a pas encore de point d'accroche pour ces retouches, faites juste après l'affichage d'un écran.
function retoucher() {
  const app = document.getElementById('app'), $ = (q) => app.querySelector(q);
  if ($('#pcart')) { portail.choisie(); if (!$('#djprof')) { surprise.rubrique(); portail.rubrique(); } return; }
  if (!HUB && jours.retoucher(app)) return;
  if ($('.modes') && !$('#macouleur')?.dataset.fait) {
    // Accueil : les cartes ouvrent la semaine ; la couleur passe avant elles.
    app.querySelectorAll('.picker a.ncard[data-ids]').forEach((a) => { a.href = `#semaine?n=${a.dataset.ids}`; delete a.dataset.ids; delete a.dataset.pref; });
    const h = $('#mn'); if (h) { h.textContent = 'Mes semaines'; h.nextElementSibling.textContent = typo("Clique sur la semaine : tu y trouves les quatre jours."); }
    const c = $('#macouleur'); if (c) c.dataset.fait = '1'; if (c && h) h.closest('section').before(c);
    c?.querySelectorAll('[data-couleur]').forEach((b) => b.addEventListener('click', () => { setCouleur(Number(b.dataset.couleur)); c.querySelectorAll('[data-couleur]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); c.querySelector('.vnote').textContent = typo(ceQueFait(couleur())); }));
  } else if ($('#dsemaine')) { if (!$('#dsemaine').dataset.fait) { $('#dsemaine').dataset.fait = '1'; $('.lead').after($('#dclasse')); $('#dclasse').insertAdjacentHTML('afterend', typo('<h2 class="dflashs">Les exercices flash du mardi</h2>')); classe.brancherRubrique(); } }
  else if ($('#go') && /^#(apprendre|entrainer)/.test(location.hash) && !$('.dvers')) {
    const s = SEMAINES.find((x) => x.id === store.getPref('semaine', '01') && x.pret) ?? SEMAINES[0], learn = location.hash.startsWith('#apprendre');
    $('.lead')?.insertAdjacentHTML('afterend', typo(`<p class="dvers"><b>Ici, la règle du mardi.</b> Les mots, l'autodictée et la dictée du vendredi sont dans <a href="#semaine?n=${s.id}">la page de la semaine</a>.${learn ? '' : ' 🎧'}</p>`));
  }
}
if (!HUB && typeof document !== 'undefined') document.querySelectorAll?.('#nav a[data-r="apprendre"], #nav a[data-r="entrainer"]').forEach((a) => { a.href = `#jours?a=${a.dataset.r}`; });
if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.getElementById?.('app')) {
  new MutationObserver((m) => { if (m.some((x) => x.target.id === 'app')) retoucher(); }).observe(document.getElementById('app'), { childList: true });
}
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
