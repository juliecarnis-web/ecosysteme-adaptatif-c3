// Calcul posé CM2 — routeur et écrans : Accueil, S'entraîner, En classe (Apprendre, Réviser, Ressources : étapes suivantes).
import { NOTIONS, byId } from './content/notions.js';
import { normalize, wireSettings } from './pose/settings.js';
import { feasible } from './pose/gen.js';
import { runTraining } from './pose/train.js';
import { mountClasse } from './pose/classe.js';
import { mountProf } from './prof.js';
import * as store from './store.js';
import { REGLAGES, TITRE } from './reglages.js';
import { resGroupsHtml } from './content/ressources.js';
import { learnList, learnNotion } from './pose/apprendre.js';
import { reviseSetup, runQcm } from './pose/reviser.js';
import { HUB, hubSend, hubDoneHtml, hubCatalogue } from './hub.js';
import { PONT } from './pont-prof.js'; // pont avec « Dans ma classe ! » : inactif hors de ce site

const app = document.getElementById('app');
let current = null;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function setView(html, { title = '', tni = false } = {}) {
  app.innerHTML = html;
  document.title = title ? `${title} · ${TITRE}` : TITRE;
  document.body.classList.toggle('tni-play', tni);
  if (!tni) window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
export const mount = (screen) => { current?.destroy?.(); current = screen; };
const params = () => new URLSearchParams(location.hash.split('?')[1] || '');

const ICONS = {
  learn: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 18.5V5.5"/><path d="M9 8h6M9 12h4"/></svg>',
  quiz: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.4-1.1.9-1.1 1.8M12 17h.01"/></svg>',
  train: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h8"/></svg>',
  class: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>',
  res: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
};

function home() {
  mount(null);
  setView(`
    <section class="hero">
      <img src="assets/logo.png" alt="Logo Numération et calcul : une calculatrice, 1 + 2 = 3">
      <div><h1>${REGLAGES.nom}</h1>
        <p class="lead">${REGLAGES.niveau} · Je pose mes opérations, j’aligne les chiffres et les virgules, je n’oublie pas mes retenues.</p></div>
    </section>
    <div class="modes">
      <a class="mode" href="#apprendre"><span class="ico">${ICONS.learn}</span><h2>Apprendre</h2><p>Les leçons, la méthode et des exemples guidés pas à pas.</p><span class="go">Je commence →</span></a>
      <a class="mode" href="#reviser"><span class="ico">${ICONS.quiz}</span><h2>Réviser</h2><p>Des QCM pour vérifier que je connais le vocabulaire et les règles.</p><span class="go">Je révise →</span></a>
      <a class="mode" href="#entrainer"><span class="ico">${ICONS.train}</span><h2>S’entraîner</h2><p>Je pose et j’effectue des opérations case par case, avec un indice et la correction pas à pas.</p><span class="go">Je m’entraîne →</span></a>
      <a class="mode" href="#classe"><span class="ico">${ICONS.class}</span><h2>En classe</h2><p>Calculs posés projetés au TNI, à compléter au tableau.</p><span class="go">Mode enseignant →</span></a>
    </div>
    <section aria-labelledby="mn"><h2 id="mn">Mes notions</h2>
      <p class="lead">Clique sur une notion pour revoir la leçon et t’entraîner.</p>
      <div class="picker">${NOTIONS.map((n) => `<a class="ncard" style="text-decoration:none" href="#apprendre?n=${n.id}"><span class="nnum" aria-hidden="true">${n.n}</span><span class="ntitle">${n.short}</span></a>`).join('')}</div>
    </section>
    <details class="panel res-panel homeres"><summary><h2>Nos ressources</h2></summary><p class="vnote">Les vidéos du manuel, notion par notion. Elles s’ouvrent dans un nouvel onglet.</p>${resGroupsHtml(NOTIONS)}</details>`, { title: 'Accueil' });
}

function trainSetup() {
  mount(null);
  const p = params();
  const preset = p.get('n') && byId[p.get('n')] ? byId[p.get('n')].preset : null;
  const state = { cfg: normalize({ ...store.getPref('trainPose', {}), ...(preset || {}) }), count: store.getPref('trainCount', 5), counts: [3, 5, 10, 15] };
  if (preset && !feasible(state.cfg)) state.cfg.level = 1;
  setView(`<h1>S’entraîner</h1>
    <p class="lead">${preset ? `Notion ${byId[p.get('n')].n} · ${byId[p.get('n')].title}. ` : ''}Choisis ton opération et règle ta série.</p>
    <div class="panel"><h2>Ma série</h2><div id="sets"></div></div>
    <div class="actions"><button class="btn big" id="go">C’est parti →</button></div>`, { title: 'S’entraîner' });
  const save = () => { store.setPref('trainPose', state.cfg); store.setPref('trainCount', state.count); };
  wireSettings($('#sets'), state, () => { save(); $('#go').disabled = !feasible(state.cfg); });
  $('#go').disabled = !feasible(state.cfg);
  $('#go').addEventListener('click', () => { save(); runTraining({ setView, mount }, state.cfg, state.count, { onExit: () => { location.hash = '#entrainer'; } }); });
}

// Démarrage direct depuis l'accueil « Je révise, je mémorise » (voir hub.js).
function hubRoute(path) {
  const ctx = { setView, mount };
  if (path === 'catalogue') { hubCatalogue(NOTIONS); return true; }
  if (path === '' || path === 'accueil') { mount(null); setView(hubDoneHtml(), { title: 'Terminé' }); hubSend('fini'); return true; }
  const p = params(), id = p.get('n'), q = Number(p.get('q')) || 3;
  if (!p.has('auto') || !byId[id]) return false;
  if (path === 'apprendre') learnNotion(ctx, id);
  else if (path === 'reviser') runQcm(ctx, [id], q);
  else if (path === 'entrainer') {
    const cfg = normalize({ ...byId[id].preset });
    if (!feasible(cfg)) cfg.level = 1;
    runTraining(ctx, cfg, q, { onExit: () => { location.hash = '#accueil'; } });
  } else return false;
  return true;
}

function route() {
  const path = location.hash.replace(/^#\/?/, '').split('?')[0].replace(/\/$/, '');
  if (HUB && hubRoute(path)) return;
  $$('#nav a').forEach((a) => (a.dataset.r === path ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  document.body.classList.remove('tni-play');
  if (path === 'entrainer') trainSetup();
  else if (path === 'classe') mountClasse({ setView, mount });
  else if (path === 'apprendre') { const id = params().get('n'); if (id && byId[id]) learnNotion({ setView, mount }, id); else learnList({ setView, mount }); }
  else if (path === 'reviser') reviseSetup({ setView, mount });
  else if (path === 'prof') mountProf({ setView, mount });
  else home();
}
window.addEventListener('hashchange', route);
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  if (a.getAttribute('href') === '#app') { e.preventDefault(); app.focus(); return; }
  if (a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});
route();
