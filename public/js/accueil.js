// Accueil du site unique : choix du niveau (#cm1, #cm2) et espace enseignant commun (#prof).
import { SITE } from './site.js';
import { resume, lock, unlocked } from './coffre.js';
import { pageConnexion } from './connexion.js';

const $$ = (s) => [...document.querySelectorAll(s)];
const prof = document.getElementById('prof'), eleves = document.getElementById('eleves');
const MEMOIRE = `ecosysteme-${SITE.id}-niveau`; // dernier niveau choisi : reste dans ce navigateur
const lire = () => { try { return localStorage.getItem(MEMOIRE); } catch { return null; } };
const retenir = (n) => { try { localStorage.setItem(MEMOIRE, n); } catch { /* navigation privée */ } };
const connu = (id) => SITE.niveaux.some((n) => n.id === id);
let niveau = connu(lire()) ? lire() : SITE.depart;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function pageProf() {
  const n = SITE.niveaux.find((x) => x.id === niveau);
  const groupes = n.matieres.map((m) => ({ ...m, applis: m.applis.filter((a) => a.url) })).filter((m) => m.applis.length);
  prof.innerHTML = `<div class="entete"><h1>Espace enseignant · ${n.nom}</h1><p class="lead">Une seule connexion ouvre l’espace enseignant de toutes les applis.</p></div>
    <div class="barre"><button type="button" class="btn ghost" id="verrou">🔒 Verrouiller</button><a href="#${n.id}">Retour à l’accueil des élèves</a></div>
    ${n.missions ? `<ul class="portes" style="margin-bottom:28px"><li class="porte mission" style="--c:#141414"><span class="boussole" aria-hidden="true">🧭</span><strong>Missions</strong><div><a href="${n.missions}">Choisir et projeter une tâche complexe</a></div></li></ul>` : ''}${groupes.map((m) => `<section class="matiere" style="--c:${m.couleur}"><h2>${esc(m.nom)}</h2><ul class="portes">${m.applis.map((a) => `<li class="porte"><img src="${a.logo}" alt=""><strong>${esc(a.nom)}</strong><div><a href="${a.url}#prof" aria-label="Exercices et fiches, ${esc(a.nom)}">Exercices et fiches</a><a href="${a.url}#classe" aria-label="En classe, ${esc(a.nom)}">En classe</a></div></li>`).join('')}</ul></section>`).join('')
    || `<p class="bientot-note">Les applis de ${n.nom} sont en préparation : leurs espaces enseignants apparaîtront ici.</p>`}`;
  document.getElementById('verrou').addEventListener('click', () => { lock(); location.hash = niveau; });
}
async function afficher() {
  const h = location.hash.slice(1), enseignant = h === 'prof' || /^prof-/.test(h), voulu = enseignant ? h.slice(5) : h;
  if (connu(voulu)) { niveau = voulu; retenir(niveau); }
  $$('[data-niveau]').forEach((a) => { if (a.dataset.niveau === niveau) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); a.setAttribute('href', `#${enseignant ? 'prof-' : ''}${a.dataset.niveau}`); });
  $$('[data-page]').forEach((s) => { s.hidden = s.dataset.page !== niveau; });
  eleves.hidden = enseignant; prof.hidden = !enseignant;
  const nom = SITE.niveaux.find((n) => n.id === niveau).nom;
  document.title = enseignant ? `Espace enseignant · ${SITE.nom}` : `${nom} · ${SITE.nom}`;
  if (!enseignant) { prof.innerHTML = ''; return; }
  if (unlocked() || await resume()) { if (!prof.hidden) pageProf(); } else if (!prof.querySelector('#plogin')) pageConnexion({ setView: (html) => { prof.innerHTML = html; } }, { intro: 'Pour toutes les applis du site : manuels, exercices à projeter, fiches et corrections.', suite: pageProf });
}
window.addEventListener('hashchange', () => { afficher(); window.scrollTo(0, 0); });
afficher();
