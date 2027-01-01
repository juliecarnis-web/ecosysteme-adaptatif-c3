// Lundi : j'apprends mes mots (je regarde, je cache, j'écris dans ma tête, je vérifie), puis la voix les dicte.
import { esc, typo, s_, couleur, pastille, cfgVoix, brancherReglages, titre, lien, semaineCourante, params } from './commun.js';
import { motsDe, sonMot, sonExemple } from '../semaines/index.js';
import { barre as barreJours } from './jours.js';
import { dire, taire, precharger } from './voix.js';
import { corriger, CODE } from './correction.js';
import { $, $$, stars } from '../ui.js';
import { shuffle } from '../lib.js';

// Les huit méthodes de la fiche « Mes méthodes pour réussir mes dictées ».
const METHODES = [['📷', "L'appareil photo", 'Regarde le mot en détail, photographie-le dans ta tête, ferme les yeux et revois-le.'], ['📖', 'Les histoires', "Si une partie te semble difficile, invente une histoire pour t'en souvenir."], ['✒️', 'La calligraphie', 'Recopie le mot avec des lettres très belles ou amusantes.'], ['🌈', "L'arc-en-ciel", 'Recopie le mot en changeant de couleur à chaque lettre.'], ['🏖️', 'Le sable', 'Écris le mot avec le doigt sur la table, comme dans le sable.'], ['🔤', 'Les lettres mobiles', "Forme le mot avec des lettres découpées ou celles d'un jeu."], ['👂', "L'épellation", 'Regarde le mot en disant ses lettres, cache-le, puis épelle-le par cœur.'], ['🎵', 'Le chant', 'Donne un rythme aux lettres, ou chante-les.']];

export function ouvrir(ctx) { (params().get('a') === 'ecrire' ? ecrire : apprendre)(ctx, semaineCourante()); }

function apprendre(ctx, s) {
  const c = couleur(), L = motsDe(s, c), caches = new Set(), v = cfgVoix;
  ctx.mount({ destroy: taire });
  ctx.setView(`${barreJours(s, 'lundi', 'apprendre')}${titre("Lundi : j'apprends mes mots", 'Je regarde un mot, je le cache, je l’écris sur mon ardoise, puis je le découvre pour vérifier.')}
    <div class="actions haut"><button class="btn ghost" id="tout">Tout cacher</button><a class="btn" href="${lien('lundi', s, '&a=ecrire')}">🎧 Je m'entraîne</a></div>
    ${[1, 2, 3].slice(0, c).map((k) => `<section class="dliste">${pastille(k)}<ul>${L.map((x, i) => (x.couleur === k ? `<li><button type="button" class="dmot" data-i="${i}" aria-pressed="false">${x.m}</button><button type="button" class="dson" data-s="${i}" aria-label="Écouter : ${esc(x.m)}">🔊</button></li>` : '')).join('')}</ul></section>`).join('')}
    <details class="dreg"><summary>💡 Huit façons d'apprendre un mot</summary><ol class="dmeth">${METHODES.map(([i, t, x]) => `<li><span aria-hidden="true">${i}</span><b>${t}</b><small>${x}</small></li>`).join('')}</ol></details>`, { title: 'Mes mots' });
  const maj = () => { $$('.dmot').forEach((b) => { const k = caches.has(b.dataset.i); b.classList.toggle('cache', k); b.setAttribute('aria-pressed', String(k)); if (k) b.setAttribute('aria-label', 'Mot caché, cliquer pour le montrer'); else b.removeAttribute('aria-label'); }); $('#tout').textContent = caches.size === L.length ? 'Tout montrer' : 'Tout cacher'; };
  $$('.dmot').forEach((b) => b.addEventListener('click', () => { if (!caches.delete(b.dataset.i)) caches.add(b.dataset.i); maj(); }));
  $('#tout').addEventListener('click', () => { const p = caches.size === L.length; caches.clear(); if (!p) L.forEach((_, i) => caches.add(String(i))); maj(); });
  $$('.dson').forEach((b) => b.addEventListener('click', () => { const x = L[b.dataset.s]; dire(x.p ? [sonMot(s, x.m), 500, sonExemple(s, x.m)] : [sonMot(s, x.m)], v().vitesse); }));
}

function ecrire(ctx, s) {
  const L = motsDe(s, couleur());
  let nb = Math.min(10, L.length);
  ctx.mount(null);
  const N = [5, 10, L.length].filter((x, i, t) => x <= L.length && t.indexOf(x) === i);
  ctx.setView(`${barreJours(s, 'lundi', 'entrainer')}${titre('Lundi : dictée de mots', "J'écoute le mot, puis je l'écris avec son déterminant.")}
    <div class="panel"><div class="field"><span class="lab">Nombre de mots</span><div class="chips">${N.map((x) => `<button type="button" class="chip" data-nb="${x}" aria-pressed="${x === nb}">${x === L.length ? `Tous (${x})` : x}</button>`).join('')}</div></div><div id="reg"></div></div>
    <div class="actions"><button class="btn big" id="go">🎧 Je commence</button></div>`, { title: 'Dictée de mots' });
  brancherReglages($('#reg'));
  $$('[data-nb]').forEach((b) => b.addEventListener('click', () => { nb = Number(b.dataset.nb); $$('[data-nb]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
  $('#go').addEventListener('click', () => serie(ctx, s, shuffle(Math.random, L).slice(0, nb)));
}

function serie(ctx, s, mots) {
  const rep = mots.map(() => null); let i = 0;
  precharger(mots.flatMap((x) => [sonMot(s, x.m), ...(x.p ? [sonExemple(s, x.m)] : [])]));
  ctx.mount({ destroy: taire });
  const cfg = cfgVoix(), ditDe = (x) => { const m = sonMot(s, x.m); return [m, ...(x.p ? [600, sonExemple(s, x.m), 600, m] : []), ...Array(cfg.rep - 1).fill(0).flatMap(() => [900, m])]; };
  const lire = async () => { const r = await dire(ditDe(mots[i]), cfg.vitesse); if (r === 'erreur' && $('#fb')) $('#fb').textContent = typo("Le son n'a pas pu être lu. Vérifie le volume, puis clique sur « Écouter »."); };
  // Le nom seul est accepté ; un déterminant différent est signalé sans compter comme une faute (« un sommet » pour « le sommet »).
  const juger = (x, r) => { const sans = (t) => t.replace(/^(un|une|le|la|les|des|se) |^(l|s)['’]/i, ''), d = corriger(x.m, r); if (d.pct === 100 && !d.trop) return { ok: true, d }; const n = corriger(sans(x.m), sans(r.trim())); return { ok: n.pct === 100 && !n.trop, d: n, det: n.pct === 100 && !n.trop }; };
  function ecran(auto = true) {
    const x = mots[i], r = rep[i], j = r != null ? juger(x, r) : null, fin = i === mots.length - 1;
    ctx.setView(`<div class="dcadre"><p class="dprog"><b>Mot ${i + 1} sur ${mots.length}</b><progress max="${mots.length}" value="${rep.filter((y) => y != null).length}" aria-label="Mots écrits"></progress></p><h1 class="sr-only">Dictée de mots</h1>
      <div class="dcarte"><button class="btn big" id="ec">🔊 ${j ? 'Réécouter' : 'Écouter'}</button>
      <form id="f"><label for="ans">J'écris le mot</label><input id="ans" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(r || '')}" ${j ? 'readonly' : ''}>${j ? '' : '<button class="btn" type="submit">Valider</button>'}</form>
      <div id="fb" role="status">${j ? (j.ok ? `<div class="fb ok"><strong class="v">Bravo !</strong> ${x.m}${j.det && r.trim() !== x.m ? '<br><small>Dans la liste, il est écrit ainsi.</small>' : ''}</div>` : `<div class="fb ko"><strong class="v">Presque !</strong>Tu as écrit <s>${esc(r)}</s>. On écrit <span class="ans">${x.m}</span><br>${conseil(j.d, x)}</div>`) : ''}</div></div>
      <div class="actions"><button class="btn ghost" id="quit">Quitter</button><span class="spacer"></span>${j ? `<button class="btn big" id="suiv">${fin ? 'Voir mon bilan →' : 'Mot suivant →'}</button>` : ''}</div></div>`, { title: 'Dictée de mots' });
    $('#ec').addEventListener('click', lire);
    $('#quit').addEventListener('click', () => { taire(); location.hash = lien('semaine', s).slice(1); });
    $('#f').addEventListener('submit', (e) => { e.preventDefault(); if (j) return; const t = $('#ans').value.trim(); if (!t) { $('#fb').textContent = "Écris le mot avant de valider."; $('#ans').focus(); return; } taire(); rep[i] = t; ecran(false); $('#suiv').focus(); });
    $('#suiv')?.addEventListener('click', () => { if (fin) return bilan(); i++; ecran(); });
    if (auto) { $('#ans').focus(); lire(); }
  }
  const conseil = (d, x) => { const e = d.lignes.find((l) => l.type !== 'ok'); if (!e) return ''; return e.detail || x.aide || (e.type === 'trop' || e.type === 'oubli' ? 'Réécoute le mot, puis compare lettre par lettre.' : CODE[e.codes[0]].conseil); };
  function bilan() {
    taire(); const J = mots.map((x, k) => juger(x, rep[k])), n = J.filter((j) => j.ok).length, err = mots.filter((_, k) => !J[k].ok);
    ctx.setView(`<div class="dcadre"><h1>Mon bilan</h1><p class="score">${n} / ${mots.length}</p>${stars(n / mots.length)}<p class="lead">${n === mots.length ? 'Tous tes mots sont justes, bravo !' : `${n} mot${s_(n)} juste${s_(n)}. Il t'en reste ${err.length} à revoir.`}</p>
      <ul class="dbil">${mots.map((x, k) => `<li class="${J[k].ok ? 'ok' : 'non'}"><b>${x.m}</b>${J[k].ok ? '' : ` <span>tu as écrit : ${esc(rep[k])}</span>`}</li>`).join('')}</ul>
      <div class="actions">${err.length ? `<button class="btn" id="err">Refaire mes erreurs (${err.length})</button>` : ''}<button class="btn ghost" id="re">Nouvelle dictée</button><a class="btn ghost" href="${lien('semaine', s)}">Terminer</a></div></div>`, { title: 'Mon bilan' });
    $('#err')?.addEventListener('click', () => serie(ctx, s, err)); $('#re').addEventListener('click', () => ecrire(ctx, s));
  }
  ecran();
}
