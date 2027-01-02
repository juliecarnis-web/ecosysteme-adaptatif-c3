// Ce qu'Histoire des arts ajoute au moteur « supports » : la page de chaque semaine, le rideau, la loupe, la séance au tableau, les fiches, les bonus.
import { HUB, hubCatalogue } from './hub.js';
import * as store from './store.js';
import { typo, imgSrc } from './lib.js';
import { PRETES, SEMAINES } from './oeuvres/index.js';
import { NOTIONS, codeDe } from './content/notions.js';
import { initZoom as initLoupe, openZoom } from './hda/loupe.js';
import { initRideau } from './hda/rideau.js';
import { lienVideo } from './hda/images.js';
import { sectionBonus } from './ecran-classe.js';
import { BONUS, pageSemaine, pageEcrire, musee, frise } from './hda/eleve.js';
import { rubrique, brancherRubrique, remettreReglages, etapesDuQcm, ROUTES_CLASSE } from './hda/classe.js';
import { rubriqueProf, pageFiches } from './hda/fiches.js';
export { codeDe, openZoom };
export { TEXTES, ecritTasks, ecritPick, ecritExercise, parasHtml, starsOf, repTitle, repNote } from './gen/ecrit.js';
export const initZoom = () => { initLoupe(); { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.append(m); } // l'appli reste hors des moteurs de recherche
  initRideau(); };

export const PLUS = {
  ecrit: true, ressources: false,
  /** Crédits des images, en bas de l'accueil. */
  supports: () => PRETES.map((s) => [s.court, `${s.image.legende ? `${s.image.legende}. ` : ''}${s.image.credit}`]),
};
// Les vidéos de la semaine, derrière le bouton 🎬 des exercices flash.
export const ressourcesOf = (id) => ({ here: [], other: SEMAINES[id]?.videos ?? [] });
export const resLink = (v) => `<li>${lienVideo(v)}</li>`;
export const resSetupHtml = () => '';

// ⚠ Provisoire (voir DEMANDES-SOCLE.md) : la famille « supports » n'a pas encore PLUS.route, PLUS.catalogue ni de point d'accroche pour l'accueil.
// Les adresses de l'appli sont donc prises ici, juste avant que le moteur ne les lise.
const ROUTES = { semaine: pageSemaine, ecrire: pageEcrire, 'musee-de-la-classe': musee, 'frise-des-oeuvres': frise, fiches: pageFiches, ...ROUTES_CLASSE };
const NAVIGATEUR = typeof document !== 'undefined' && !!document.getElementById?.('app');
const chemin = () => location.hash.replace(/^#\/?/, '').split('?')[0].replace(/\/$/, '');
/** Le moteur (app.js), une fois chargé. Dans l'aperçu en un seul fichier, les modules sont dans __m. */
const moteur = async () => (typeof __m !== 'undefined' ? (await null, __m['js/app.js']) : import('./app.js')); // eslint-disable-line no-undef
function aiguiller() {
  const p = chemin();
  if (HUB && p === 'catalogue') { hubCatalogue(NOTIONS.filter((n) => n.ready), BONUS); return true; }
  const f = Object.hasOwn(ROUTES, p) && ROUTES[p]; if (!f) return false;
  const voulu = location.hash;
  moteur().then(({ setView, mount }) => {
    if (location.hash !== voulu) return;
    document.body.classList.remove('tni-play', 'printing');
    document.querySelectorAll('#nav a').forEach((a) => (/^classe/.test(p) && a.dataset.r === 'classe' ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    f({ setView, mount });
  });
  return true;
}
/** Retouches faites juste après l'affichage d'un écran du moteur. */
function retoucher() {
  const app = document.getElementById('app'), $ = (q) => app.querySelector(q), q = new URLSearchParams(location.hash.split('?')[1] || '');
  if (globalThis.__IMG) app.querySelectorAll('img[src^="assets/docs/"]').forEach((i) => { const u = imgSrc(i.getAttribute('src').slice(12, -4)); if (u.startsWith('data:')) i.src = u; }); // aperçu en un seul fichier
  // « go=1 » : la leçon ou le QCM démarre sans passer par l'écran de choix (une seule fois).
  const b = q.has('go') && $('#go:not([disabled]), #launch:not([disabled])');
  if (b) { q.delete('go'); history.replaceState(null, '', `#${chemin()}?${q}`); b.click(); remettreReglages(); return; }
  etapesDuQcm();
  if ($('#pcart') && !$('#hfiches')) return rubriqueProf(app);
  if (HUB) return;
  if ($('.modes') && !$('#bonus')) {
    app.querySelectorAll('.picker a.ncard[data-ids]').forEach((a) => { a.href = `#semaine?n=${a.dataset.ids}`; delete a.dataset.ids; delete a.dataset.pref; });
    const h = $('#mn'); if (h) { h.textContent = 'Mes semaines'; h.nextElementSibling.textContent = typo('Une œuvre par semaine. Clique sur ta semaine pour suivre les étapes.'); $('.modes').after(h.closest('section')); h.closest('section').insertAdjacentHTML('afterend', typo(sectionBonus(BONUS.map((b) => ({ ...b, lien: `#${b.id}` })), 'Pour aller plus loin, quand tu veux.'))); }
  } else if ($('#launch') && !$('#hclasse')) { $('.lead').insertAdjacentHTML('afterend', typo(`${rubrique()}<h2 class="hflash">Les exercices flash</h2>`)); brancherRubrique(); app.insertAdjacentHTML('beforeend', typo(sectionBonus(BONUS.map((b) => ({ ...b, lien: `#${b.id}`, texte: b.classe })), 'À projeter, en plus des séances.'))); }
}
if (NAVIGATEUR) {
  // « #catalogue » au chargement : on répond nous-mêmes, avec les bonus, et le moteur n'a plus rien à envoyer.
  if (HUB && chemin() === 'catalogue') { aiguiller(); history.replaceState(null, '', '#pret'); }
  const depart = () => aiguiller();
  window.addEventListener('hashchange', (e) => { if (aiguiller()) { e.stopImmediatePropagation(); } });
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash && Object.hasOwn(ROUTES, chemin())) { e.preventDefault(); e.stopImmediatePropagation(); aiguiller(); } }, true);
  new MutationObserver((m) => { if (m.some((x) => x.target.id === 'app')) retoucher(); }).observe(document.getElementById('app'), { childList: true });
  depart();
}
