// Jeudi (autodictée) et vendredi (dictée préparée) : j'apprends, j'écris au clavier ou sur mon cahier, je me relis, je me corrige.
import { dansHub, dansPont, aff, esc, typo, s_, app, store, couleur, setCouleur, infoCouleur, pastille, cfgVoix, brancherReglages, titre, lien, semaineCourante, params, propres } from './commun.js';
import { phrases, texteDe } from '../semaines/index.js';
import { dicteur, dire, taire, precharger } from './voix.js';
import { corriger, CODE, pourcent, couleurSuivante } from './correction.js';
import { jetons, tirer, assembler } from './trous.js';
import { $, $$, stars } from '../ui.js';
import { shuffle } from '../lib.js';
import { barre as barreJours } from './jours.js';
import { LIENS } from '../content/liens.js';

export function ouvrir(ctx, jour) {
  const s = semaineCourante(), a = params().get('a');
  if (a === 'choisir') return choisir(ctx, s, jour);
  if (a === 'bilan' && jour === 'vendredi') return choisir(ctx, s, jour, true);
  return apprendre(ctx, s, jour);
}
const TITRES = { jeudi: 'Jeudi : autodictée', vendredi: 'Vendredi : dictée préparée' };

// ───────────── J'apprends ─────────────
function apprendre(ctx, s, jour) {
  const c = couleur(), J = jetons(s, jour, c), P = phrases(s, jour, c); let part = 0;
  const ordre = shuffle(Math.random, J.filter((j) => j.mot).map((j) => j.k));
  ctx.mount({ destroy: taire });
  ctx.setView(`${barreJours(s, jour, 'apprendre')}${titre(TITRES[jour], jour === 'jeudi' ? "J'apprends le texte par cœur : j'efface de plus en plus de mots, et je le récite." : "Je lis le texte, je l'écoute et je retiens les mots difficiles.")}
    <div class="dtexte" id="t"></div>
    <div class="actions"><button class="btn ghost" id="ec">🔊 Écouter le texte</button><a class="btn" href="${lien(jour, s, '&a=choisir')}">Je m'entraîne →</a></div>
    <div class="panel"><div class="field"><span class="lab">J'efface des mots</span><div class="chips">${[[0, 'Aucun'], [0.25, 'Quelques-uns'], [0.5, 'La moitié'], [0.8, 'Presque tous'], [1, 'Tous']].map(([v, t]) => `<button type="button" class="chip" data-part="${v}">${t}</button>`).join('')}</div><p class="vnote">Clique sur un mot effacé pour le revoir. Sans effacer, clique sur un mot souligné : je t'explique son orthographe.</p></div></div>
    <div id="aide" role="status"></div>`, { title: TITRES[jour] });
  const vus = new Set();
  function dessiner() {
    const caches = new Set(ordre.slice(0, Math.round(ordre.length * part)).filter((k) => !vus.has(k)));
    let h = '';
    for (let b = 1; b <= c; b++) h += `<p class="dbloc ${infoCouleur(b).cls}">${assembler(J.filter((j) => j.couleur === b), (j) => `${caches.has(j.k) ? `<button type="button" class="deff" data-k="${j.k}" aria-label="mot effacé" style="width:${Math.max(1.4, j.t.length * 0.55)}em"></button>` : j.note.aide && !part ? `<button type="button" class="ddur" data-k="${j.k}">${aff(j.t)}</button>` : aff(j.t)}`)}</p>`;
    $('#t').innerHTML = typo(h);
    $$('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.part) === part)));
    $$('.deff').forEach((b) => b.addEventListener('click', () => { vus.add(Number(b.dataset.k)); dessiner(); }));
    $$('.ddur').forEach((b) => b.addEventListener('click', () => { const j = J[b.dataset.k]; $('#aide').innerHTML = typo(`<div class="fb info"><strong class="v">${aff(j.t)}</strong>${j.note.aide}</div>`); }));
  }
  dessiner();
  $$('[data-part]').forEach((b) => b.addEventListener('click', () => { part = Number(b.dataset.part); vus.clear(); $('#aide').innerHTML = ''; dessiner(); }));
  let joue = false;
  $('#ec').addEventListener('click', async () => { if (joue) { taire(); return; } joue = true; $('#ec').textContent = '⏹ Arrêter'; await dire(P.flatMap((p, k) => (k ? [700, p.son] : [p.son])), cfgVoix().vitesse); joue = false; if ($('#ec')) $('#ec').textContent = '🔊 Écouter le texte'; });
}

// ───────────── Je choisis comment écrire ─────────────
function choisir(ctx, s, jour, bilan = false) {
  const c = couleur(); ctx.mount(null);
  const carte = (id, ico, t, x) => `<button type="button" class="dmode" data-m="${id}"><span aria-hidden="true">${ico}</span><b>${t}</b><small>${x}</small></button>`;
  const fait = bilan && store.getPref('bilans', {})[s.id];
  ctx.setView(`${barreJours(s, jour, 'entrainer')}${titre(bilan ? '★ Ma dictée bilan' : TITRES[jour], bilan ? 'C’est la dictée du vendredi : j’écris sans modèle, je me relis trois fois, puis je découvre mon résultat.' : jour === 'jeudi' ? "J'écris de mémoire, sans modèle." : 'Je choisis ma façon de m’entraîner.')}
    <p>Ma couleur : ${pastille(c)}</p>${fait ? `<p class="fb info">Tu as déjà fait ta dictée bilan de cette semaine (${fait.pct} %). Tu peux recommencer : ta couleur ne changera plus.</p>` : ''}
    <div class="dmodes">${carte('clavier', '⌨️', 'Au clavier', "J'écris ici, l'appli corrige.")}${carte('cahier', '📓', 'Sur mon cahier', "J'écris sur mon cahier, puis je me corrige avec le texte.")}
      ${jour === 'vendredi' && !bilan ? carte('trous', '🧩', 'Dictée à trous', "Le texte est écrit : j'écris les mots qui manquent.") + carte('choix', '👆', 'Dictée à choix', 'Je choisis la bonne écriture de chaque mot.') : ''}</div>
    <div class="panel" id="reg"></div>`, { title: TITRES[jour] });
  brancherReglages($('#reg'));
  $$('.dmode').forEach((b) => b.addEventListener('click', () => { const m = b.dataset.m, X = { ctx, s, jour, c, bilan }; if (m === 'trous' || m === 'choix') aTrous(X, m); else ecrire(X, m); }));
}

// ───────────── La barre de la voix ─────────────
function barre(X, zone) {
  const P = phrases(X.s, X.jour, X.c), D = dicteur(P, cfgVoix(), maj);
  precharger(P.flatMap((p) => [p.son, ...p.groupes.flatMap((g) => g.sons)]));
  zone.innerHTML = typo(`<div class="dvoix"><div class="dvinfo"><b id="vt">${X.jour === 'jeudi' ? 'Une aide, si tu es bloqué' : "J'écoute tout le texte"}</b><progress id="vp" max="${D.total}" value="0" aria-label="Avancée de la dictée"></progress></div>
    <div class="dvb"><button type="button" class="btn ghost" data-v="precedent" title="Groupe précédent" aria-label="Groupe précédent">◀</button><button type="button" class="btn ghost" data-v="encore">↺ Répéter</button><button type="button" class="btn" data-v="lire" id="vl">▶ ${X.jour === 'jeudi' ? 'Écouter' : 'Commencer'}</button><button type="button" class="btn ghost" data-v="suivant">Suivant ▶</button></div><p class="vnote" id="vn" role="status"></p></div>`);
  function maj(e) {
    if (!$('#vt')) return;
    $('#vt').textContent = typo(e.etape.titre); $('#vp').value = e.i + 1;
    const b = $('#vl'); b.dataset.v = e.etat === 'joue' ? 'pause' : e.etat === 'attend' && cfgVoix().avance === 'moi' ? 'suivant' : 'lire';
    b.textContent = { joue: '⏸ Pause', attend: cfgVoix().avance === 'moi' ? 'Groupe suivant ▶' : '⏸ Pause', pause: '▶ Reprendre', fini: '↺ Réécouter', erreur: '▶ Réessayer', pret: '▶ Commencer' }[e.etat];
    if (e.etat === 'attend' && cfgVoix().avance === 'auto') b.dataset.v = 'pause';
    $('#vn').textContent = typo(e.etat === 'erreur' ? "Le son n'a pas pu être lu. Vérifie le volume, puis réessaie." : e.etape.sorte === 'lecture' ? "J'écoute seulement, je n'écris pas encore." : e.etape.sorte === 'relecture' ? 'Je suis mon texte avec les yeux.' : e.etat === 'attend' ? "J'écris ce groupe de mots." : '');
  }
  $$('[data-v]', zone).forEach((b) => b.addEventListener('click', () => D[b.dataset.v]()));
  return D;
}
const auTableau = (X) => { const p = propres(X.s, X.jour, X.c); return p.length ? `<p class="dpropres"><b>Au tableau :</b> ${p.map(aff).join(' · ')}</p>` : ''; };

// ───────────── J'écris ─────────────
function ecrire(X, mode, texte = '') {
  const { ctx, s, jour } = X;
  ctx.mount({ destroy: taire });
  ctx.setView(`<p class="dsem">Semaine ${s.n} · ${X.bilan ? '★ Dictée bilan' : TITRES[jour]} ${pastille(X.c)}</p><h1 class="dt1">${mode === 'cahier' ? "J'écris sur mon cahier" : "J'écris ma dictée"}</h1>${auTableau(X)}
    <div id="voix"></div>${mode === 'clavier' ? `<label class="dlab" for="dz">Mon texte</label><textarea id="dz" class="dzone" rows="7" lang="fr" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" data-gramm="false" data-lt-active="false">${esc(texte)}</textarea>` : `<p class="dcahier">📓 ${jour === 'jeudi' ? 'J’écris le texte de mémoire sur mon cahier de mémoire.' : 'J’écris la dictée sur mon cahier, en sautant une ligne.'}</p>`}
    <div class="actions"><button class="btn ghost" id="quit">Quitter</button><span class="spacer"></span><button class="btn big" id="fini">J'ai fini, je me relis →</button></div><p class="vnote" id="msg" role="status"></p>`, { title: TITRES[jour] });
  barre(X, $('#voix')); if (mode === 'clavier' && jour === 'jeudi') $('#dz').focus();
  $('#quit').addEventListener('click', () => { taire(); location.hash = lien('semaine', s).slice(1); });
  $('#fini').addEventListener('click', () => { const t = $('#dz')?.value ?? ''; if (mode === 'clavier' && !t.trim()) { $('#msg').textContent = typo("Écris ton texte avant de le corriger."); $('#dz').focus(); return; } taire(); relire(X, mode, t); });
}

// ───────────── Les trois relectures de la fiche « Mes méthodes » ─────────────
const RELECTURES = [["J'ai écrit tous les mots.", "J'ai mis les points, les virgules et les majuscules.", 'Je repère les mots dont je ne suis pas sûr.'], ["J'ai accordé les déterminants, les noms et les adjectifs.", "J'ai bien conjugué les verbes : je cherche leur sujet."], ['Je reviens sur les mots dont je doutais.', 'Je vérifie les homophones : a / à, et / est, son / sont…', "J'applique la règle de la semaine."]];
function relire(X, mode, texte) {
  const { ctx } = X; let n = 0;
  ctx.mount({ destroy: taire });
  ctx.setView(`<p class="dsem">Semaine ${X.s.n} ${pastille(X.c)}</p><h1 class="dt1">Je me relis trois fois</h1>${auTableau(X)}
    <div id="r"></div>${mode === 'clavier' ? `<label class="dlab" for="dz">Mon texte (je peux encore le changer)</label><textarea id="dz" class="dzone" rows="7" lang="fr" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" data-gramm="false">${esc(texte)}</textarea>` : ''}
    <div class="actions"><button class="btn ghost" id="ret">← Réécouter</button><span class="spacer"></span><button class="btn big" id="suite"></button></div>`, { title: 'Relecture' });
  const maj = () => { $('#r').innerHTML = typo(`<div class="box ok"><h2>Relecture ${n + 1} sur 3 : ${X.s.id && n === 2 ? X.s.regle.toLowerCase() : ['le texte complet', 'les accords et les verbes'][n]}</h2><ul>${RELECTURES[n].map((t) => `<li>${t}</li>`).join('')}</ul></div>`); $('#suite').textContent = n < 2 ? 'Relecture suivante →' : mode === 'cahier' ? 'Je découvre le texte →' : 'Je corrige ma dictée →'; };
  maj();
  $('#ret').addEventListener('click', () => ecrire(X, mode, $('#dz')?.value ?? ''));
  $('#suite').addEventListener('click', () => { if (n < 2) { n++; maj(); return; } if (mode === 'cahier') surCahier(X); else auClavier(X, $('#dz').value); });
}

// ───────────── Correction ─────────────
const lettre = (c) => (c === '+' ? '' : `<b class="dcode c${c}">${c}</b>`);
const renvoi = (codes) => { const L = LIENS[codes.find((c) => LIENS[c])]; if (!L) return ''; return !dansHub() && !dansPont() && /\/dictees\/?/.test(location.pathname) ? `<a href="../${L.appli}/#apprendre?n=${L.n}">${L.texte}</a>` : `<span>${L.texte}</span>`; };
function carteErreur(l) {
  const c = l.codes[0], pq = l.type === 'trop' ? CODE[c].conseil : l.detail || (c === 'M' ? CODE.M.conseil : l.note.v && l.codes.includes('C') ? `Son sujet : ${l.note.suj}. ${l.note.aide ?? ''}` : l.note.aide) || CODE[c].conseil;
  const quoi = l.type === 'oubli' ? `Il manque <span class="ans">${aff(l.modele)}</span>` : l.type === 'trop' ? `<s>${esc(l.eleve)}</s> est en trop` : `<s>${esc(l.eleve)}</s> → <span class="ans">${aff(l.modele)}</span>`;
  return `<li><div class="dch">${l.codes.map(lettre).join('')}<span>${l.codes.map((x) => CODE[x].nom).join(' + ')}</span></div><p>${quoi}</p><p class="dpq">${pq}</p>${renvoi(l.codes) ? `<p class="dlien">Pour revoir : ${renvoi(l.codes)}</p>` : ''}</li>`;
}
function texteCorrige(R) {
  return R.lignes.map((l, i) => {
    const p = R.lignes[i - 1], sp = !i || /'$/.test(p.modele) || (!l.mot && /^[.,…)]$/.test(l.modele || l.eleve)) ? '' : ' ';
    if (l.type === 'ok') return `${sp}${l.note.dur ? `<span class="dbien">${aff(l.modele)}</span>` : aff(l.modele)}`;
    if (l.type === 'propre') return `${sp}${aff(l.modele)}`;
    const a = l.type === 'trop' ? `<s>${esc(l.eleve)}</s>` : l.type === 'oubli' ? `<ins>${aff(l.modele)}</ins>` : `<s>${esc(l.eleve)}</s><ins>${aff(l.modele)}</ins>`;
    return `${sp}<span class="derr">${a}${l.codes.map(lettre).join('')}</span>`;
  }).join('');
}
function auClavier(X, texte) {
  const R = corriger(texteDe(X.s, X.jour, X.c), texte, X.s.notes), err = R.lignes.filter((l) => l.type !== 'ok' && l.type !== 'propre');
  resultat(X, { pct: R.pct, justes: R.justes, total: R.total, codes: R.codes, bien: R.lignes.filter((l) => l.type === 'ok' && l.note.dur).map((l) => l.modele),
    detail: `<h2>Ma dictée corrigée</h2><p class="dcorr" lang="fr">${texteCorrige(R)}</p>${err.length ? `<h2>Je comprends mes erreurs</h2><ul class="derrs">${err.map(carteErreur).join('')}</ul>` : ''}`, refaire: () => ecrire(X, 'clavier') });
}
/** Sur le cahier : l'élève compare avec le texte, clique sur ses erreurs, et l'appli explique chaque mot. */
function surCahier(X) {
  const J = jetons(X.s, X.jour, X.c), faux = new Map(); let trop = 0;
  const compte = (j) => j.mot && !j.note.propre, total = J.filter((j) => j.mot).length;
  X.ctx.mount(null);
  X.ctx.setView(`<p class="dsem">Semaine ${X.s.n} ${pastille(X.c)}</p><h1 class="dt1">Je me corrige avec le texte</h1><p class="lead">Je compare mot à mot avec mon cahier. Je clique ici sur chaque mot que j'ai mal écrit ou oublié.</p>
    <div class="dtexte" id="t">${[1, 2, 3].slice(0, X.c).map((b) => `<p class="dbloc ${infoCouleur(b).cls}">${assembler(J.filter((j) => j.couleur === b), (j) => `${compte(j) ? `<button type="button" class="dcli" data-k="${j.k}" aria-pressed="false">${aff(j.t)}</button>` : aff(j.t)}`)}</p>`).join('')}</div>
    <div class="field dtrop"><span class="lab">Mots en trop sur mon cahier</span><div class="stepper"><button type="button" data-t="-1" aria-label="Un mot de moins">−</button><output id="nt" aria-live="polite">0</output><button type="button" data-t="1" aria-label="Un mot de plus">+</button></div></div>
    <ul class="derrs" id="e" aria-live="polite"></ul>
    <div class="actions"><button class="btn big" id="ok">Voir mon résultat →</button><span class="vnote" id="nb" role="status">Aucune erreur trouvée pour l'instant.</span></div>`, { title: 'Correction' });
  const maj = () => {
    $$('.dcli').forEach((b) => b.setAttribute('aria-pressed', String(faux.has(Number(b.dataset.k)))));
    $('#e').innerHTML = typo([...faux].map(([k, code]) => { const j = J[k]; return `<li><p><span class="ans">${aff(j.t)}</span></p><p class="dpq">${j.note.aide ?? 'Je recopie le mot juste sur mon cahier.'}</p><div class="chips dcodes" role="group" aria-label="Mon erreur sur ${aff(j.t)}">${'CHAMPIONS'.split('').filter((x, i, t) => t.indexOf(x) === i && x !== 'P').map((x) => `<button type="button" class="chip" data-e="${k}" data-c="${x}" aria-pressed="${code === x}" title="${CODE[x].nom}">${x}</button>`).join('')}</div>${code ? `<p class="dpq"><b>${CODE[code].nom} :</b> ${CODE[code].conseil}${renvoi([code]) ? ` Pour revoir : ${renvoi([code])}.` : ''}</p>` : '<p class="vnote">De quelle erreur s’agit-il ? (facultatif)</p>'}</li>`; }).join(''));
    $$('[data-e]').forEach((b) => b.addEventListener('click', () => { faux.set(Number(b.dataset.e), b.dataset.c); maj(); }));
    const n = faux.size + trop; $('#nb').textContent = n ? `${n} erreur${s_(n)}` : "Aucune erreur trouvée pour l'instant."; $('#nt').textContent = trop;
  };
  $$('.dcli').forEach((b) => b.addEventListener('click', () => { const k = Number(b.dataset.k); if (!faux.delete(k)) faux.set(k, null); maj(); }));
  $$('[data-t]').forEach((b) => b.addEventListener('click', () => { trop = Math.max(0, trop + Number(b.dataset.t)); maj(); }));
  $('#ok').addEventListener('click', () => {
    const justes = Math.max(0, total - faux.size - trop), codes = {}; for (const c of faux.values()) if (c) codes[c] = (codes[c] || 0) + 1;
    resultat(X, { pct: pourcent(justes, total), justes, total, codes, bien: J.filter((j) => j.mot && j.note.dur && !faux.has(j.k)).map((j) => j.t), detail: faux.size ? `<h2>Mes mots à recopier</h2><p class="dcorr">${[...faux.keys()].map((k) => esc(J[k].t)).join(' · ')}</p>` : '', refaire: () => ecrire(X, 'cahier') });
  });
}

// ───────────── Résultat : ce qui est réussi d'abord, puis la couleur (dictée bilan seulement) ─────────────
function resultat(X, r) {
  const { s, c } = X; taire(); X.ctx.mount(null);
  let bandeau = '';
  if (X.bilan) {
    const B = store.getPref('bilans', {}), premier = !B[s.id], c2 = couleurSuivante(c, r.pct);
    if (premier) { store.setPref('bilans', { ...B, [s.id]: { pct: r.pct, couleur: c } }); setCouleur(c2); }
    const nom = (x) => infoCouleur(x).nom.toLowerCase();
    bandeau = !premier ? '<div class="dbandeau"><p>C’est un nouvel essai : ta couleur ne change pas.</p></div>'
      : `<div class="dbandeau ${infoCouleur(c2).cls}"><h2>${c2 > c ? `Bravo, tu passes en ${nom(c2)} !` : c2 < c ? `La semaine prochaine, tu travailles en ${nom(c2)}.` : r.pct === 100 ? `Bravo, tu gardes la plus haute couleur !` : `Tu restes en ${nom(c)}.`}</h2><p>${c2 > c ? '100 % de mots justes dans ta couleur.' : c2 < c ? 'Moins de 80 % : une dictée plus courte va t’aider à reprendre confiance.' : r.pct === 100 ? '100 % de mots justes en violet.' : r.pct >= 80 ? 'Il faut 100 % de mots justes pour changer de couleur.' : 'Entraîne-toi avec la dictée à trous : elle t’aidera pour la prochaine.'}</p></div>`;
  }
  const bien = [...new Set(r.bien)], N = Object.entries(r.codes).sort((a, b) => b[1] - a[1]);
  X.ctx.setView(`<p class="dsem">Semaine ${s.n} · ${X.bilan ? '★ Dictée bilan' : TITRES[X.jour]} ${pastille(c)}</p><h1>Mon résultat</h1>
    <p class="score">${r.pct} %</p><p class="lead">${r.justes} mot${s_(r.justes)} juste${s_(r.justes)} sur ${r.total}. ${r.pct === 100 ? 'Sans faute !' : r.pct >= 80 ? 'Très beau travail.' : 'Continue : chaque dictée te fait progresser.'}</p>${bandeau}
    ${bien.length ? `<div class="box ok"><h2>Ce que tu as réussi</h2><p>Tu as bien écrit ${bien.length > 1 ? `ces ${bien.length} mots difficiles` : 'ce mot difficile'} : <b>${bien.map(esc).join(', ')}</b>.</p></div>` : ''}
    ${N.length ? `<div class="box idea"><h3>À travailler</h3><p class="dres">${N.map(([k, n]) => `<span>${lettre(k)} ${CODE[k].nom} : ${n}</span>`).join('')}</p></div>` : ''}
    ${r.detail}
    <div class="actions"><button class="btn ghost" id="re">↺ Recommencer</button><a class="btn ghost" href="${lien(X.jour, s)}">Revoir le texte</a><span class="spacer"></span><a class="btn big" href="${lien('semaine', s)}">Terminer</a></div>`, { title: 'Mon résultat' });
  $('#re').addEventListener('click', r.refaire);
}

// ───────────── À trous et à choix ─────────────
function aTrous(X, mode) {
  const { ctx, s, jour, c } = X, J = jetons(s, jour, c), P = phrases(s, jour, c);
  const cand = J.filter((j) => j.mot && j.note.faux && !j.note.propre), pris = new Set([...tirer(J, s, 'regle', 99).filter((k) => J[k].note.faux), ...shuffle(Math.random, cand.map((j) => j.k))].slice(0, 4 + c * 3));
  const choix = new Map([...pris].map((k) => { const n = J[k].note, maj = (x) => (J[k].t[0] !== J[k].t[0].toLowerCase() ? x[0].toUpperCase() + x.slice(1) : x); return [k, shuffle(Math.random, [J[k].t, ...n.faux.slice(0, 2).map(maj)])]; }));
  ctx.mount({ destroy: taire });
  ctx.setView(`<p class="dsem">Semaine ${s.n} · ${TITRES[jour]} ${pastille(c)}</p><h1 class="dt1">${mode === 'choix' ? 'Je choisis la bonne écriture' : "J'écris les mots qui manquent"}</h1><p class="vnote">🔊 devant une phrase : je l'écoute autant de fois que je veux.</p>
    <form id="f" class="dtexte" autocomplete="off">${[1, 2, 3].slice(0, c).map((b) => `<div class="dbloc ${infoCouleur(b).cls}">${ligne(b)}</div>`).join('')}</form>
    <div id="fb" role="status"></div><div class="actions"><button class="btn ghost" id="quit">Quitter</button><span class="spacer"></span><button class="btn big" id="ok">Vérifier</button></div>`, { title: TITRES[jour] });
  function ligne(b) {
    let ph = P.findIndex((p) => p.couleur === b) - 1;
    return assembler(J.filter((j) => j.couleur === b), (j) => {
      let h = '';
      if (j.debut) { ph++; h += `<button type="button" class="dson petit" data-s="${ph}" aria-label="Écouter la phrase">🔊</button> `; }
      if (!pris.has(j.k)) return h + aff(j.t);
      return `${h}<span class="dtr" data-k="${j.k}">${mode === 'choix' ? `<select aria-label="Mot à choisir"><option value="">…</option>${choix.get(j.k).map((x) => `<option>${esc(x)}</option>`).join('')}</select>` : `<input type="text" aria-label="Mot manquant" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" style="width:${Math.max(4, j.t.length * 0.62 + 1.4)}em">`}</span>`;
    });
  }
  $$('.dson').forEach((b) => b.addEventListener('click', () => dire([P[b.dataset.s].son], cfgVoix().vitesse)));
  $('#quit').addEventListener('click', () => { location.hash = lien('semaine', s).slice(1); });
  $('#f').addEventListener('submit', (e) => { e.preventDefault(); verifier(); });
  $('#ok').addEventListener('click', verifier);
  let fini = false;
  function verifier() {
    if (fini) return aTrous(X, mode);
    const vides = $$('.dtr').filter((z) => !z.firstElementChild.value.trim());
    if (vides.length) { $('#fb').innerHTML = typo(`<p class="fb info">Il reste ${vides.length} mot${s_(vides.length)} à ${mode === 'choix' ? 'choisir' : 'écrire'}.</p>`); vides[0].firstElementChild.focus(); return; }
    let n = 0; const err = [];
    for (const z of $$('.dtr')) { const j = J[z.dataset.k], v = z.firstElementChild.value.trim(), R = corriger(j.t, v, s.notes), ok = R.pct === 100 && !R.trop; if (ok) n++; else err.push(R.lignes.find((l) => l.type !== 'ok') ?? R.lignes[0]); z.classList.add(ok ? 'ok' : 'non'); z.innerHTML = ok ? aff(j.t) : `<s>${esc(v)}</s> <b>${aff(j.t)}</b>`; }
    fini = true; $('#ok').textContent = '↺ Recommencer';
    $('#fb').innerHTML = typo(`<div class="fb ${err.length ? 'info' : 'ok'}"><strong class="v">${n} sur ${pris.size}</strong>${stars(n / pris.size)} ${err.length ? 'Regarde tes erreurs, puis recommence : les mots changent.' : 'Tout est juste ! Essaie maintenant la dictée complète.'}</div>${err.length ? `<ul class="derrs">${err.map(carteErreur).join('')}</ul>` : ''}`);
  }
}
