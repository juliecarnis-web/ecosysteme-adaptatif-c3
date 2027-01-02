// Ce que partagent les écrans de Dictées : la couleur de l'élève, les réglages, la lecture d'une adresse, le plein écran du tableau, les fiches.
import * as store from '../store.js';
import { CLASSE } from '../content/classe.js';
import { COULEURS, semaine } from '../semaines/index.js';
import { jetons } from './trous.js';
import { REGLAGES, TITRE } from '../reglages.js';
import { esc, typo } from '../lib.js';
import { $, $$ } from '../ui.js';
import { REGLAGES_VOIX } from './voix.js';
export { esc, typo, store };
/** Dans un des deux portails : « Dans ma classe ! » (pont) ou « Je révise, je mémorise » (hub). */
export const dansPont = () => document.documentElement.classList.contains('in-pont');
export const dansHub = () => document.documentElement.classList.contains('in-hub');
export const app = () => document.getElementById('app');
/** Affiche un mot du texte : Ier et XIIIe avec leur fin en exposant. */
export const aff = (t) => esc(t).replace(/^([IVX]+)(er|e)$/, '$1<sup>$2</sup>');
export const s_ = (n) => (n > 1 ? 's' : '');

// ───── Couleur de l'élève : gardée seulement dans ce navigateur ─────
export const couleur = () => { const c = store.getPref('couleur', CLASSE.couleurDepart); return [1, 2, 3].includes(c) ? c : CLASSE.couleurDepart; };
export const setCouleur = (c) => store.setPref('couleur', c);
export const infoCouleur = (c) => COULEURS[c - 1];
export const pastille = (c) => `<span class="past ${infoCouleur(c).cls}">${infoCouleur(c).nom}</span>`;
export const choixCouleur = (c, nom = 'couleur') => `<div class="chips couleurs" role="group" aria-label="Ma couleur">${COULEURS.map((x) => `<button type="button" class="chip ${x.cls}" data-${nom}="${x.id}" aria-pressed="${x.id === c}">${x.nom}</button>`).join('')}</div>`;
export const ceQueFait = (c) => (c === 1 ? 'Je fais la partie jaune.' : c === 2 ? 'Je fais le jaune et le vert.' : 'Je fais le jaune, le vert et le violet.');

// ───── Réglages de la voix et de l'affichage ─────
export const cfgVoix = () => { const c = { ...REGLAGES_VOIX, ...store.getPref('voix', {}) }; if (![0.8, 1].includes(c.vitesse)) c.vitesse = 1; if (![1, 2, 3].includes(c.rep)) c.rep = 2; return c; };
export const cfgLecture = () => ({ taille: 1, aere: false, ...store.getPref('lecture', {}) });
export function appliquerLecture() { const l = cfgLecture(), h = document.documentElement; h.style.setProperty('--dz', l.taille); h.classList.toggle('aere', !!l.aere); }
export const puces = (cfg, g, label, opts) => `<div class="field"><span class="lab" id="l-${g}">${label}</span><div class="chips" role="group" aria-labelledby="l-${g}">${opts.map(([v, t]) => `<button type="button" class="chip" data-g="${g}" data-v="${v}" aria-pressed="${String(cfg[g]) === String(v)}">${t}</button>`).join('')}</div></div>`;
export const valeur = (v) => (v === 'true' ? true : v === 'false' ? false : v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v);
export function panneauReglages(ouvert = false) {
  const v = cfgVoix(), l = cfgLecture();
  return `<details class="dreg" ${ouvert ? 'open' : ''}><summary>⚙ Régler la voix et l'affichage</summary>
    ${puces(v, 'vitesse', 'Vitesse de la voix', [[0.8, 'Lente'], [1, 'Normale']])}
    ${puces(v, 'rep', 'Chaque groupe est dit', [[1, '1 fois'], [2, '2 fois'], [3, '3 fois']])}
    ${puces(v, 'avance', 'Pour passer au groupe suivant', [['moi', "C'est moi qui clique"], ['auto', 'La voix continue toute seule']])}
    ${v.avance === 'auto' ? puces(v, 'pause', "Temps pour écrire", [[0.7, 'Court'], [1, 'Normal'], [1.5, 'Long']]) : ''}
    ${puces(l, 'taille', 'Taille du texte', [[1, 'Normale'], [1.25, 'Grande'], [1.5, 'Très grande']])}
    ${puces(l, 'aere', 'Espacement', [[false, 'Normal'], [true, 'Aéré']])}</details>`;
}
export function brancherReglages(zone, change) {
  zone.innerHTML = typo(panneauReglages(!!zone.querySelector('details')?.open));
  $$('.chip[data-g]', zone).forEach((b) => b.addEventListener('click', () => {
    const g = b.dataset.g, x = valeur(b.dataset.v), lecture = g === 'taille' || g === 'aere';
    store.setPref(lecture ? 'lecture' : 'voix', { ...(lecture ? cfgLecture() : cfgVoix()), [g]: x });
    appliquerLecture(); brancherReglages(zone, change); $(`.chip[data-g="${g}"][data-v="${b.dataset.v}"]`, zone)?.focus(); change?.();
  }));
}

// ───── Adresses : #vendredi?n=01&a=ecrire ─────
export const params = () => new URLSearchParams(location.hash.split('?')[1] || '');
export const semaineCourante = () => { const s = semaine(params().get('n') || store.getPref('semaine', '01')); store.setPref('semaine', s.id); return s; };
export const lien = (path, s, plus = '') => `#${path}?n=${s.id}${plus}`;
export const titreSemaine = (s) => `Semaine ${s.n} · ${s.oeuvre}`;
export const entete = (s, titre, texte = '', retour = ['semaine', 'La semaine']) => `<p class="dretour"><a href="${lien(retour[0], s)}">← ${retour[1]}</a></p><p class="dsem">${titreSemaine(s)}</p><h1>${titre}</h1>${texte ? `<p class="lead">${texte}</p>` : ''}`;
export const titre = (t, texte = '') => `<h1>${t}</h1>${texte ? `<p class="lead">${texte}</p>` : ''}`;
export const propres = (s, jour, c) => [...new Set(jetons(s, jour, c).filter((j) => j.note.propre).map((j) => j.t))];

// ───── Plein écran du tableau : tout tient sans défiler, la taille s'ajuste ─────
export function ecranTni(ctx, { titre, dessiner, touches = {}, quitter, nettoyer }) {
  if (!dansPont() && params().get('de') !== 'prof') document.documentElement.requestFullscreen?.().catch(() => {}); // dans « Dans ma classe ! », le plein écran appartient au portail
  let veille = null;
  navigator.wakeLock?.request('screen').then((w) => { veille = w; }).catch(() => {});
  function ajuster() {
    const m = $('.dmain'); if (!m) return;
    const tient = (z) => { m.style.setProperty('--z', z); return m.scrollHeight <= m.clientHeight + 1 && m.scrollWidth <= m.clientWidth + 1; };
    let lo = 0.4, hi = Number(m.dataset.max) || 2;
    if (tient(hi)) return;
    for (let k = 0; k < 10; k++) { const x = (lo + hi) / 2; if (tient(x)) lo = x; else hi = x; }
    m.style.setProperty('--z', (lo * 0.985).toFixed(3));
  }
  function maj() {
    const v = dessiner();
    app().innerHTML = typo(`<div class="flash dflash"><h1 class="sr-only">${titre}</h1><div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion">${titre}</span><span class="fcount">${v.droite || ''}</span></div>
      <main class="dmain ${v.cls || ''}" data-max="${v.max || 2}">${v.corps}</main>
      <footer class="fctrl">${v.boutons}<button class="btn ghost" data-act="fs" title="Plein écran (F)" aria-label="Plein écran">⛶</button><button class="btn ghost" data-act="quit" title="Quitter (Échap)">✕ Quitter</button></footer></div>`);
    $$('[data-act]', app()).forEach((b) => b.addEventListener('click', () => { const a = b.dataset.act; if (a === 'fs') plein(); else if (a === 'quit') sortir(); else v.actions?.[a]?.(b); }));
    ajuster(); requestAnimationFrame(() => setTimeout(ajuster, 60));
  }
  const plein = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}));
  function touche(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button')) return;
    if (/^f$/i.test(e.key)) return plein();
    if (e.key === 'Escape' && !document.fullscreenElement) return sortir();
    const f = touches[e.key.length === 1 ? e.key.toLowerCase() : e.key] || (e.key === 'Enter' ? touches[' '] : null);
    if (f) { e.preventDefault(); f(); }
  }
  let t = 0; const re = () => { clearTimeout(t); t = setTimeout(ajuster, 80); };
  document.addEventListener('keydown', touche); window.addEventListener('resize', re); document.fonts?.ready.then(re);
  const fermer = () => { document.removeEventListener('keydown', touche); window.removeEventListener('resize', re); nettoyer?.(); veille?.release?.().catch(() => {}); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); document.body.classList.remove('tni-play'); };
  const sortir = () => { ctx.mount(null); quitter(); };
  ctx.mount({ destroy: fermer });
  document.body.classList.add('tni-play'); document.title = `${typo(titre)} · ${TITRE}`;
  maj();
  return { maj, sortir };
}

// ───── Fiches A4 : la fiche de l'élève et, sur une feuille à part, le corrigé ─────
export const feuille = (role, titre, html) => `<section class="dfiche ${role}" aria-label="${role === 'corrige' ? 'Corrigé' : "Fiche de l'élève"}"><header class="dtete"><span class="logo" aria-hidden="true"></span><span class="dt">${titre}</span>${role === 'corrige' ? '<b class="dcor">Corrigé</b>' : '<span class="dnom">Prénom : ........................<br>Date : ...........................</span>'}</header>${html}</section>`;
export function imprimer(quoi, message) {
  document.body.dataset.imp = quoi; let vu = false; const oui = () => { vu = true; };
  window.addEventListener('beforeprint', oui, { once: true });
  try { window.print(); } catch { /* bloqué */ }
  setTimeout(() => { window.removeEventListener('beforeprint', oui); delete document.body.dataset.imp; if (message) message.textContent = vu ? '' : typo("L'impression est bloquée dans cet aperçu. Elle fonctionnera sur le site publié (ou « Enregistrer au format PDF »)."); }, 500);
}
export const NOM = REGLAGES.nom;
