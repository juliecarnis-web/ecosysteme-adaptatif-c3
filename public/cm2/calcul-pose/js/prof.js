// Famille « exercices » : chaque exercice est une liste de questions.
// Espace enseignant (#prof), protégé par mot de passe : le manuel d'exercices complet (PDF), les exercices du manuel
// projetés un par un au TNI avec leur correction, et le PDF d'une sélection, prêt à imprimer (avec ou sans correction).
// Le contenu (prive/) est chiffré par `npm run chiffrer` dans public/prof/ ; il ne se lit qu'avec le mot de passe.
import { resume, lock, unlocked, readJson, remembered } from './coffre.js';
import { pageConnexion, boutonsManuel } from './connexion.js';
import { framed, BLOCKED, PAGE_PX, MM, seyesSvg, placerVersos, orienterPage, boutonImprimer } from './impression.js';
import { esc } from './lib.js';
import * as LIB from './lib.js';
import * as store from './store.js';
import { REGLAGES, TITRE } from './reglages.js';
import { rubriqueQcm, brancherQcm, creerBanque, lireListe } from './fiche-qcm.js';
import { NOTIONS } from './content/notions.js';
import * as BANQUE from './content/qcm.js';
import { PROF_MATIERE } from './prof-matiere.js'; // corrections propres à la matière (opérations posées, cartes…)

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = () => document.getElementById('app');
let DATA = null; // { CHAPITRES, EXERCICES } une fois déchiffré
// Numéros du manuel : 00 à 99 (chapitre = premier chiffre), puis 100 à 229 (chapitres 10 à 22 = deux premiers chiffres) ;
// A1–A24 → « A », B1–B24 → « B » (pratique délibérée).
export const chapOf = (n) => (/^\d{3}$/.test(n) ? n.slice(0, 2) : n[0]);
const MAX_N = REGLAGES.manuel.max; // dernier numéro du manuel (js/reglages.js)
const MAX_AB = REGLAGES.manuel.deliberee ?? 0; // pratique délibérée : A1 à A24, B1 à B24 (0 : l'appli n'en a pas)
const NUM_ABC = REGLAGES.manuel.numerotees === 'abc'; // a. b. c. ajoutés par l'appli
const NUM = !!REGLAGES.manuel.numerotees; // questions numérotées 1, 2, 3 par l'appli (sinon a), b), c) écrits dans le manuel)
const numOf = (k) => (k < 100 ? String(k).padStart(2, '0') : String(k));
// Ordre des numéros : A1…A24, B1…B24 (début du manuel), puis 00…89.
const rank = (n) => (/^[AB]/.test(n) ? (n[0] === 'A' ? -2000 : -1000) + Number(n.slice(1)) : Number(n));
const byNum = (a, b) => rank(a) - rank(b);
const isAB = (n) => /^[AB]/.test(n);
// Typographie française : espace insécable avant ? ! ; : et à l'intérieur des guillemets (jamais un « ? » seul en début de ligne).
export function typo(html) {
  return String(html).split(/(<[^>]*>)/).map((t) => (t.startsWith('<') ? t : t.replace(/[ \u00a0]+([?!;:»])/g, '\u00a0$1').replace(/«[ \u00a0]+/g, '«\u00a0').replace(/([^\s\u00a0(«>])([?!;])(?=[\s<]|$)/g, '$1\u00a0$2'))).join('');
}

// ───────────────────────── Sélection : « 00, 13, 25 », « 20-25 », « ch1 » (= chapitre 1 entier) ─────────────────────────
export function parseSelection(text, all) {
  const nums = all.map((e) => e.n), out = [], unknown = [], later = [];
  const add = (n) => {
    if (nums.includes(n)) { if (!out.includes(n)) out.push(n); }
    else if (isAB(n) ? Number(n.slice(1)) >= 1 && Number(n.slice(1)) <= MAX_AB : Number(n) <= MAX_N) { if (!later.includes(n)) later.push(n); }
    else if (!unknown.includes(n)) unknown.push(n);
  };
  const nom = (pre, k) => (pre ? pre + k : numOf(k));
  for (const raw0 of String(text).split(/[\s,;]+/).filter(Boolean)) {
    const raw = raw0.toUpperCase();
    const r = raw.match(/^([AB]?)(\d{1,3})\s*[-–À]\s*([AB]?)(\d{1,3})$/);
    if (r && (r[1] === r[3] || !r[3])) { const a = Number(r[2]), b = Number(r[4]); for (let k = Math.min(a, b); k <= Math.max(a, b); k++) add(nom(r[1], k)); continue; }
    const ch = raw.match(/^CH?([AB]|\d{1,2})$/);
    if (ch) {
      const c = /\d/.test(ch[1]) ? String(Number(ch[1])) : ch[1]; const inChap = nums.filter((n) => chapOf(n) === c);
      if (inChap.length) inChap.forEach(add); else if (/[AB]/.test(c) ? MAX_AB : Number(c) <= REGLAGES.manuel.chapitreMax) later.push(`chapitre ${c}`); else unknown.push(`chapitre ${c}`);
      continue;
    }
    if (/^[AB]\d{1,3}$/.test(raw)) add(raw);
    else if (/^\d{1,3}$/.test(raw)) add(numOf(Number(raw))); else unknown.push(raw0);
  }
  return { list: out, unknown, later };
}

// ───────────────────────── Rendu commun (TNI et impression) ─────────────────────────
const chap = (ex) => DATA.CHAPITRES[chapOf(ex.n)];
const chapName = (c) => DATA.CHAPITRES[c].label || `Chapitre ${c}`;
const chapLabel = (ex) => `${chapName(chapOf(ex.n))} · ${chap(ex).titre}`;
const deepTypo = (x) => LIB.deepTypo?.(x) ?? x;
// Liste de mots ou de définitions proposée par le manuel, sous l'exercice.
const listeHtml = (ex) => (ex.liste ? `<p class="pliste">${typo(ex.liste)}</p>` : '');
const consigne = (ex) => ex.consigne || chap(ex).consigne;
const bexOnly = (n) => !!DATA.CHAPITRES[chapOf(n)]?.bex;
// Plusieurs bouliers (chapitres 4, 5, 6) : empilés au TNI avec leur lettre a), b), c).
const abqStack = (ex) => `<div class="abqs">${ex.bouliers.map((b) => `<figure class="abx"><figcaption>${b.l})</figcaption>${b.html}</figure>`).join('')}</div>`;
function supportHtml(ex, { print = false } = {}) {
  // Bande dessinée absente de l'aperçu publié (œuvre protégée) : elle n'existe que sur votre site, chiffrée.
  const img = ex.img ? `<figure class="pimg${ex.bd ? ' pbd' : ''}"><img src="${ex.img}" alt="${ex.bd ? 'Bande dessinée' : 'Illustrations'} de l’exercice ${ex.n}"></figure>`
    : ex.bdOmis ? '<p class="pomis">La bande dessinée de cet exercice n’est pas incluse dans l’aperçu de claude.ai (œuvre protégée). Elle s’affiche sur votre site, après le mot de passe.</p>' : '';
  const txt = ex.bouliers ? `<div class="ptexte">${abqStack(ex)}</div>` : ex.texte ? `<div class="ptexte${print ? ' xtexte' : ''}">${ex.texte}</div>` : '';
  return `${ex.banner ? `<img class="pban" src="${ex.banner}" alt="${esc(ex.titre || '')}">` : ex.titre ? `<p class="ptitre">${esc(ex.titre)}</p>` : ''}
    ${txt}${img}`;
}
const corrList = (ex) => `<ol class="xcl${ex.items.length === 1 ? ' single' : ''}">${ex.items.map((it) => `<li><span class="xq">${typo(it.q)}</span><span class="xc">${typo(it.c)}</span></li>`).join('')}</ol>${ex.note ? `<p class="xnote">${typo(ex.note)}</p>` : ''}`;

// Flèches vertes « mot → mot complété » (chapitres 15 et 18) : <span class="fla" data-fl="1"> (départ) et
// <span class="flb" data-fl="1"> (arrivée), dans la même ligne. Dessinées après la mise en page, au-dessus du texte,
// en SVG (elles s'impriment comme le texte). À relancer quand la taille du texte change.
export function drawArrows(root) {
  if (!root) return;
  root.querySelectorAll('svg.farr').forEach((s) => s.remove());
  const hosts = new Set([...root.querySelectorAll('.fla')].map((a) => a.closest('.bline, .pcorr, .xc, .xcl li, .pql li') || a.parentElement));
  for (const host of hosts) {
    const hb = host.getBoundingClientRect();
    const k = host.offsetWidth ? hb.width / host.offsetWidth : 1; // zoom d'affichage éventuel
    if (!hb.width) continue;
    const fs = parseFloat(getComputedStyle(host).fontSize) || 16;
    let paths = '';
    host.querySelectorAll('.fla').forEach((a) => {
      const b = host.querySelector(`.flb[data-fl="${a.dataset.fl}"]`);
      if (!b) return;
      const ra = a.getClientRects()[0], rb = b.getClientRects()[0];
      if (!ra || !rb) return;
      const xa = (ra.left + ra.width / 2 - hb.left) / k, xb = (rb.left + rb.width / 2 - hb.left) / k;
      // Extrémités juste au-dessus des minuscules (la boîte du texte cursif inclut une grande marge pour les hampes).
      const ya = (ra.top + ra.height * 0.34 - hb.top) / k, yb = (rb.top + rb.height * 0.34 - hb.top) / k;
      const top = Math.min(ya, yb) - fs * 0.34, mx = (xa + xb) / 2;
      const dir = xb >= xa ? 1 : -1, h = fs * 0.2;
      paths += `<path d="M${xa.toFixed(1)} ${ya.toFixed(1)} Q${mx.toFixed(1)} ${top.toFixed(1)} ${xb.toFixed(1)} ${yb.toFixed(1)}" fill="none" stroke="#2e7d32" stroke-width="${(fs * 0.07).toFixed(2)}" stroke-linecap="round"/>`;
      paths += `<path d="M${(xb - dir * h).toFixed(1)} ${(yb - h).toFixed(1)} L${xb.toFixed(1)} ${yb.toFixed(1)} L${(xb - dir * h * 0.15).toFixed(1)} ${(yb - h * 1.15).toFixed(1)}" fill="none" stroke="#2e7d32" stroke-width="${(fs * 0.07).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    if (!paths) continue;
    host.insertAdjacentHTML('beforeend', `<svg class="farr" aria-hidden="true" width="${(hb.width / k).toFixed(1)}" height="${(hb.height / k).toFixed(1)}" viewBox="0 0 ${(hb.width / k).toFixed(1)} ${(hb.height / k).toFixed(1)}">${paths}</svg>`);
  }
}

// ───────────────────────── Écran principal ─────────────────────────
export async function mountProf(ctx) {
  ctx.mount(null);
  if (!unlocked()) await resume();
  if (!unlocked()) return loginView(ctx);
  if (!DATA) {
    ctx.setView('<h1>Espace enseignant</h1><p class="lead">Ouverture du coffre…</p>', { title: 'Espace enseignant' });
    try { DATA = REGLAGES.manuel.typographie ? deepTypo(await readJson('exos.bin')) : await readJson('exos.bin'); } catch { lock(); return loginView(ctx, 'Le contenu n’a pas pu être ouvert. Relancez « npm run chiffrer », puis reconnectez-vous.'); }
  }
  homeView(ctx);
}

function loginView(ctx, msg = '') {
  pageConnexion(ctx, {
    msg, suite: () => mountProf(ctx),
    intro: 'Le manuel d’exercices, les exercices à projeter avec leur correction, et vos fiches à imprimer.',
  });
}

/** Questions des QCM de la leçon, pour les fiches à imprimer. PROF_MATIERE.lireQcm : si l'appli range ses questions autrement. */
const banqueQcm = () => creerBanque(NOTIONS, BANQUE.QCM, PROF_MATIERE.lireQcm ?? lireListe(), { clef: (n) => (BANQUE.QCM[n.id] ? n.id : n.n) });

function homeView(ctx) {
  ctx.mount(null);
  const all = DATA.EXERCICES;
  const cfg = { sel: [], order: 'sel', layout: 'suite', lines: true, corr: false, ...store.getPref('profCfg', {}) };
  cfg.sel = cfg.sel.filter((n) => all.some((e) => e.n === n));
  const save = () => store.setPref('profCfg', cfg);
  const chaps = Object.keys(DATA.CHAPITRES);
  const ordered = () => (cfg.order === 'num' ? [...cfg.sel].sort(byNum) : cfg.sel);
  const manuelOk = globalThis.__PROF ? !!globalThis.__PROF['manuel.bin'] : true;

  ctx.setView(`<h1>Espace enseignant</h1>
    <div class="actions ptop"><span class="vnote">${all.length} exercices du manuel avec leur correction.</span><span class="spacer"></span>${remembered() ? '<span class="vnote">Connectée sur cet ordinateur.</span>' : ''}<button class="btn ghost" id="plock" title="Verrouiller (et oublier le mot de passe sur cet ordinateur)">🔒 Verrouiller</button></div>
    <section class="panel"><h2>Le manuel d’exercices</h2>
      ${manuelOk ? `<p>Le manuel complet, en PDF.</p><div class="actions"><button class="btn" id="pman">📖 Ouvrir dans un nouvel onglet</button><button class="btn ghost" id="pdl">⬇ Télécharger</button><span class="vnote" id="pmanmsg" aria-live="polite"></span></div>`
        : '<p class="vnote">Le manuel complet n’est pas inclus dans l’aperçu (fichier trop lourd) ; il est bien disponible sur le site.</p>'}
    </section>
    <section class="panel"><h2>Choisir des exercices</h2>
      <p class="vnote">Tapez des numéros, des plages ou des chapitres : « 00, 13, 25 », « 20-25 », « ch1 »${MAX_AB ? ', « A1-A12 », « chB »' : ''}. Ou cliquez dans la liste.</p>
      <form class="psel" id="psel"><label class="sr-only" for="pnums">Numéros des exercices</label><input id="pnums" placeholder="00, 13, 25" autocomplete="off"><button class="btn" type="submit">Ajouter</button><span class="vnote" id="punk" aria-live="polite"></span></form>
      <div class="pchaps">${chaps.map((c) => { const exs = all.filter((e) => chapOf(e.n) === c); return `<div class="pchap"><div class="pchap-h"><b>${esc(chapName(c))}</b> ${esc(DATA.CHAPITRES[c].titre)}
        ${exs.length ? `<button type="button" class="chip" data-chap="${c}">Tout le chapitre</button>` : '<span class="vnote">(bientôt)</span>'}</div>
        ${exs.length ? `<div class="chips">${exs.map((e) => `<button type="button" class="chip pex" data-n="${e.n}" aria-pressed="false" title="${esc(e.titre || DATA.CHAPITRES[c].titre)}"><b>${e.n}</b>${e.titre ? ` ${esc(e.titre)}` : ''}</button>`).join('')}</div>` : ''}</div>`; }).join('')}</div>
    </section>
    <section class="panel" aria-labelledby="pcart-h"><h2 id="pcart-h">Ma sélection</h2>
      <ol class="pcart" id="pcart"></ol>
      <div class="field"><span class="lab">Ordre</span><div class="chips"><button type="button" class="chip" data-g="order" data-v="sel">Ordre de ma sélection</button><button type="button" class="chip" data-g="order" data-v="num">Ordre des numéros</button></div></div>
      <p class="vnote" id="pbexnote" hidden></p>
      <div class="actions"><button class="btn big" id="pplay">▶ Projeter au TNI</button><button class="btn ghost" id="pprint">🖨 Préparer le PDF</button><button class="btn ghost" id="pclear">Tout retirer</button></div>
    </section>${rubriqueQcm()}`, { title: 'Espace enseignant' });

  function refresh() {
    $$('.pex').forEach((b) => b.setAttribute('aria-pressed', String(cfg.sel.includes(b.dataset.n))));
    $$('[data-g="order"]').forEach((b) => b.setAttribute('aria-pressed', String(cfg.order === b.dataset.v)));
    const list = ordered();
    $('#pcart').innerHTML = list.length ? list.map((n) => { const e = all.find((x) => x.n === n); return `<li><b>${n}</b> <span>${esc(e.titre ? `${e.titre} · ` : '')}${esc(chap(e).titre)}</span> <button type="button" class="pdel" data-del="${n}" aria-label="Retirer l’exercice ${n}">✕</button></li>`; }).join('') : '<li class="vnote">Aucun exercice choisi.</li>';
    $$('#pcart [data-del]').forEach((b) => b.addEventListener('click', () => { cfg.sel = cfg.sel.filter((x) => x !== b.dataset.del); save(); refresh(); }));
    const tni = list.filter((n) => !bexOnly(n));
    $('#pplay').disabled = !tni.length; $('#pprint').disabled = !list.length;
    $('#pbexnote').hidden = tni.length === list.length;
    $('#pbexnote').textContent = tni.length ? 'La pratique délibérée (A, B) n’est pas projetée au TNI : elle n’est proposée que dans le PDF (BEX). La projection ne reprendra que les autres exercices.' : 'La pratique délibérée (A, B) n’est proposée que dans le PDF (BEX) : utilisez « Préparer le PDF ».';
  }
  $('#psel').addEventListener('submit', (e) => {
    e.preventDefault();
    const { list, unknown, later } = parseSelection($('#pnums').value, all);
    list.forEach((n) => { if (!cfg.sel.includes(n)) cfg.sel.push(n); });
    const msg = [];
    if (list.length) msg.push(`${list.length} ajouté${list.length > 1 ? 's' : ''}.`);
    if (later.length) msg.push(`Pas encore dans l’espace : ${later.join(', ')}.`);
    if (unknown.length) msg.push(`Numéro inconnu : ${unknown.join(', ')} (${REGLAGES.manuel.etendue}).`);
    $('#punk').textContent = msg.join(' ');
    $('#pnums').value = ''; save(); refresh();
  });
  $$('.pex').forEach((b) => b.addEventListener('click', () => { const n = b.dataset.n; cfg.sel = cfg.sel.includes(n) ? cfg.sel.filter((x) => x !== n) : [...cfg.sel, n]; save(); refresh(); }));
  $$('[data-chap]').forEach((b) => b.addEventListener('click', () => { const ns = all.filter((e) => chapOf(e.n) === b.dataset.chap).map((e) => e.n); const allIn = ns.every((n) => cfg.sel.includes(n)); cfg.sel = allIn ? cfg.sel.filter((n) => !ns.includes(n)) : [...cfg.sel, ...ns.filter((n) => !cfg.sel.includes(n))]; save(); refresh(); }));
  $$('[data-g="order"]').forEach((b) => b.addEventListener('click', () => { cfg.order = b.dataset.v; save(); refresh(); }));
  $('#pclear').addEventListener('click', () => { cfg.sel = []; save(); refresh(); });
  $('#plock').addEventListener('click', () => { lock(); DATA = null; location.hash = '#accueil'; });
  $('#pplay').addEventListener('click', () => play(ctx, ordered().filter((n) => !bexOnly(n)).map((n) => all.find((e) => e.n === n))));
  $('#pprint').addEventListener('click', () => printView(ctx, ordered().map((n) => all.find((e) => e.n === n)), cfg, save));
  boutonsManuel();
  brancherQcm(ctx, banqueQcm(), () => homeView(ctx));
  refresh();
}

// ───────────────────────── Projection au TNI ─────────────────────────
function play(ctx, list) {
  const S = { i: 0, shown: 0, corr: false };
  function draw() {
    const ex = list[S.i], n = ex.items.length, last = S.i === list.length - 1, allShown = S.shown >= n;
    // Réponse courte (détective…) : sur la même ligne que la question, dans la couleur du personnage.
    const qs = ex.items.map((it, k) => (k >= S.shown ? '' : `<li class="${NUM && !it.r ? '' : 'pinl'}"><span class="pqq">${typo(S.corr && ex.compact ? it.q.match(/^[a-j]\)/)[0] : it.q)}</span>${S.corr ? `<span class="pcorr"${it.r ? ` data-r="${it.r}"` : ''}>${typo(it.c)}</span>` : ''}</li>`)).join('');
    app().innerHTML = `<div class="flash pplay">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion"><b aria-hidden="true">${ex.n}</b>${esc(chapLabel(ex))}</span><span class="fcount">${S.i + 1} / ${list.length}</span></div>
      <main class="pmain${ex.texte || ex.img || ex.bdOmis || ex.bouliers ? '' : ' solo'}">
        <section class="pdocs${S.corr ? ' corr' : ''}"><div class="psup">${supportHtml(ex)}</div></section>
        <section class="pq${S.corr ? ' corrq' : ''}" aria-live="polite"><div class="pqin"><p class="pconsigne">${typo(consigne(ex))}</p>${ex.titre && !(ex.texte || ex.img || ex.bdOmis || ex.bouliers) ? `<p class="ptitre">${esc(ex.titre)}</p>` : ''}
          ${S.shown ? `<ol class="pql${NUM ? '' : ' nolist'}${S.corr && ex.compact ? ' compact' : ''}${n === 1 ? ' single' : ''}${n >= 6 ? ' cols2' : ''}" style="--rows:${ex.rows || Math.ceil(n / 2)}">${qs}</ol>` : `<p class="vnote">Espace : afficher la première question (${n} question${n > 1 ? 's' : ''}).</p>`}
          ${S.shown ? listeHtml(ex) : ''}${S.corr ? PROF_MATIERE.correctionTni?.(ex) ?? '' : ''}${S.corr && ex.note ? `<p class="pnote">${typo(ex.note)}</p>` : ''}</div></section>
      </main>
      <footer class="fctrl">
        <button class="btn ghost" data-a="prev" ${S.i === 0 ? 'disabled' : ''} title="Exercice précédent (←)">◀</button>
        <button class="btn ghost" data-a="all" ${allShown ? 'disabled' : ''} title="Toutes les questions (A)">Tout afficher</button>
        <button class="btn go" data-a="primary">${allShown ? (last ? 'Terminer' : 'Exercice suivant →') : `Question ${S.shown + 1} / ${n}`} <kbd>Espace</kbd></button>
        <button class="btn ghost" data-a="corr" aria-pressed="${S.corr}" title="Correction (C)">${S.corr ? 'Masquer la correction' : '✔ Correction'}</button>
        <button class="btn ghost" data-a="next" ${last ? 'disabled' : ''} title="Exercice suivant (→)">▶</button>
        <button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button>
        <button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕ Quitter</button>
      </footer></div>`;
    $$('.fctrl [data-a]').forEach((b) => b.addEventListener('click', () => act(b.dataset.a)));
    $$('.pmain img').forEach((im) => { if (!im.complete) im.addEventListener('load', fit, { once: true }); });
    fit(); requestAnimationFrame(() => setTimeout(() => { fit(); drawArrows($('.pq')); }, 60));
    drawArrows($('.pq'));
  }
  // Pas de défilement au TNI : images, puis taille du texte (jamais sous 16 px) ajustées à l'écran, dans chaque colonne.
  // Sur un petit écran, la colonne des questions s'élargit, puis défile si le texte ne tient toujours pas.
  function fit() {
    const m = $('.pmain'); if (!m) return;
    if (innerWidth < 700) return;
    if (m.classList.contains('solo')) { fitText($('.pq'), $('.pqin'), '--pz', 2.2); return; }
    // On essaie plusieurs partages de la largeur entre le texte et les questions ; on garde le premier où tout tient.
    // Sinon (petit écran), on garde celui qui déborde le moins : la colonne des questions défile, le texte ne descend pas sous 16 px.
    let best = null;
    for (const sp of [57, 50, 63, 44, 68, 38]) {
      m.style.gridTemplateColumns = `minmax(0, ${sp}fr) minmax(0, ${100 - sp}fr)`;
      const over = fitAll();
      if (!over) return;
      if (!best || over < best.over) best = { sp, over };
    }
    m.style.gridTemplateColumns = `minmax(0, ${best.sp}fr) minmax(0, ${100 - best.sp}fr)`; fitAll();
  }
  function fitAll() {
    const d = $('.pdocs'), sup = $('.psup'), q = $('.pq'), qi = $('.pqin');
    sup.classList.remove('noban');
    fitText(d, sup, '--tz', 1.9);
    // Écran trop petit : l'image de titre (décorative) s'efface avant que le texte ne défile.
    if (d.style.overflowY === 'auto' && sup.querySelector('.pban')) { sup.classList.add('noban'); fitText(d, sup, '--tz', 1.9); }
    fitText(q, qi, '--pz', 1.6);
    return Math.max(0, d.scrollHeight - d.clientHeight) + Math.max(0, q.scrollHeight - q.clientHeight);
  }
  function fitText(box, inner, v, max) {
    box.style.overflowY = 'hidden';
    const ok = (z) => { inner.style.setProperty(v, z); return box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1; };
    inner.style.setProperty(v, 1);
    const base = parseFloat(getComputedStyle(inner).fontSize) || 20;
    let a = Math.max(0.4, 16 / base), b = max;
    if (ok(b)) return;
    if (!ok(a)) { box.style.overflowY = 'auto'; return; }
    for (let k = 0; k < 10; k++) { const mid = (a + b) / 2; if (ok(mid)) a = mid; else b = mid; }
    ok(a);
  }
  function act(a) {
    const n = list[S.i].items.length;
    if (a === 'primary') { if (S.shown < n) S.shown++; else if (S.i < list.length - 1) return go(S.i + 1); else return quit(); }
    else if (a === 'all') S.shown = n;
    else if (a === 'corr') { S.corr = !S.corr; if (S.corr) S.shown = n; }
    else if (a === 'next') return go(S.i + 1);
    else if (a === 'prev') return go(S.i - 1);
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); return; }
    else if (a === 'quit') return quit();
    draw();
  }
  function go(i) { if (i < 0 || i >= list.length) return; S.i = i; S.shown = 0; S.corr = false; draw(); }
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === ' ' || k === 'Enter') { if (e.target.closest?.('button')) return; e.preventDefault(); act('primary'); }
    else if (k === 'ArrowRight') { e.preventDefault(); act('next'); }
    else if (k === 'ArrowLeft') { e.preventDefault(); act('prev'); }
    else if (k === 'c' || k === 'C') act('corr');
    else if (k === 'a' || k === 'A') act('all');
    else if (k === 'f' || k === 'F') act('fs');
    else if (k === 'Escape' && !document.fullscreenElement) quit();
  }
  let t = 0; const refit = () => { clearTimeout(t); t = setTimeout(() => { fit(); drawArrows($('.pq')); }, 80); };
  function cleanup() { document.removeEventListener('keydown', key); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  function quit() { cleanup(); homeView(ctx); }
  document.addEventListener('keydown', key);
  window.addEventListener('resize', refit);
  ctx.mount({ destroy: cleanup }); // ferme proprement l'écran précédent AVANT de passer en mode TNI
  document.body.classList.add('tni-play');
  document.title = `Exercices du manuel · ${TITRE}`;
  draw();
}

// ───────────────────────── PDF prêt à imprimer ─────────────────────────
// Lignes pour répondre : une par calcul (dix au plus).
const linesFor = (ex) => PROF_MATIERE.lignes?.(ex, { chapitre: chapOf(ex.n) }) ?? Math.min(10, ex.items.length);
// ───── Banque d'exercices (BEX) : A4 paysage, un exercice par page, correction au verso en cursive bleue sur papier Seyès
// Correction telle que l'élève l'écrit dans son cahier : seulement ce qu'il écrit, sans les remarques pour l'enseignant
// (it.cahier si la ligne du cahier diffère de la correction projetée ; les « aussi possible » en <i class="alt"> sont retirés).
export function cahierLine(ex, it) {
  if (PROF_MATIERE.ligneCahier) return PROF_MATIERE.ligneCahier(ex, it, { chapitre: chapOf(ex.n), typo });
  let c = it.cahier ?? it.c;
  c = c.replace(/ ?<i class="alt">[\s\S]*?<\/i>/g, '').replace(/ <i>\(.*\)<\/i>$/, '');
  return typo(c);
}
// Titre de la leçon, écrit en rouge en première ligne comme dans le cahier : « Matière : titre (12) ».
export const titreCahier = (ex) => `${chap(ex).prefixe || REGLAGES.nomCahier || REGLAGES.nom} : ${chap(ex).titre} (${ex.n.padStart(2, '0')})`;

function fitRecto(root) {
  const over = [];
  root.querySelectorAll('.brecto').forEach((r) => {
    const box = r.querySelector('.bbody'), cols = [...box.querySelectorAll('.bcol')]; let z = PROF_MATIERE.zoomMax ?? 2.6;
    const minZ = r.querySelector('.xrow, .xcells') ? 1.62 : PROF_MATIERE.zoomMin ?? 1.17; // texte jamais sous 14 pt (boulier : liste à 0,72 em, soit 14 pt à ×1,62)
    const ql = r.querySelector('.xrow .xql');
    const ok = () => cols.every((c) => c.scrollHeight <= c.clientHeight + 1) && box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1 && (!ql || ql.scrollWidth <= ql.clientWidth + 1);
    box.style.setProperty('--bz', z);
    while (!ok() && z > minZ) { z = Math.max(minZ, z - 0.05); box.style.setProperty('--bz', z.toFixed(2)); }
    r.dataset.pt = (12 * z).toFixed(1); // taille du texte, en points
    if (!ok()) over.push(r.dataset.n);
    // Avec boulier : on remplit la place restante de lignes pour répondre (au plus 14)
    const L = box.querySelector('.xlines');
    if (L && r.querySelector('.xrow, .xcells')) { while (ok() && L.children.length < 14) L.insertAdjacentHTML('beforeend', '<div class="xline"></div>'); if (!ok()) L.lastElementChild.remove(); }
  });
  return over;
}

export function printView(ctx, list, cfg, save) {
  const today = new Date().toLocaleDateString('fr-FR');
  const bex = cfg.layout === 'bex';
  if (bex) cfg.corr = true;
  const head = (sub) => `<header class="xtop"><span class="logo" aria-hidden="true"></span><div><b>${TITRE}</b><span>${sub}</span></div><div class="xname">Prénom : ____________________ &nbsp; Date : ____________</div></header>`;
  // Liste des questions (deux colonnes dès 6 questions ; ex.rows = nombre de lignes de la 1re colonne)
  const qlist = (ex) => `<ol class="xql${NUM ? ' num' : ''}${ex.items.length === 1 ? ' single' : ''}${ex.items.length >= 6 ? ' cols2' : ''}${ex.rows ? ' rws' : ''}"${ex.rows ? ` style="--rows:${ex.rows}"` : ''}>${ex.items.map((it) => `<li>${typo(it.q)}</li>`).join('')}</ol>${listeHtml(ex)}`;
  // Plusieurs bouliers : une cellule par boulier (boulier, puis ses questions), comme dans le manuel
  const cells = (ex) => `<div class="xcells" style="--nc:${ex.bouliers.length}">${ex.bouliers.map((b, k) => `<div class="xcell"><div class="xsup">${b.html}</div><ol class="xql single">${ex.items.filter((it) => it.g === k).map((it) => `<li>${typo(it.q)}</li>`).join('')}</ol></div>`).join('')}</div>`;
  const exHtml = (ex) => `<article class="xex" data-n="${ex.n}">
      <header class="xh"><span class="xn">${ex.n}</span><span class="xsf">${esc(chap(ex).titre)}</span><span class="xch">${esc(chapName(chapOf(ex.n)))}</span></header>
      <p class="xcons">${typo(consigne(ex))}</p>
      ${ex.bouliers ? cells(ex) : `<div class="xsup">${supportHtml(ex, { print: true })}</div>${qlist(ex)}`}
      ${cfg.lines && !bexOnly(ex.n) ? `<div class="xlines" aria-hidden="true">${'<div class="xline"></div>'.repeat(linesFor(ex))}</div>` : ''}
    </article>`;
  const corrHtml = (ex) => `<article class="xex xcorr" data-c="${ex.n}"><header class="xh"><span class="xn">${ex.n}</span><span class="xsf">Correction</span><span class="xch">${esc(chap(ex).titre)}</span></header>${corrList(ex)}</article>`;
  const bexRecto = (ex) => PROF_MATIERE.recto?.(ex, { chapitre: chapOf(ex.n), titre: esc(chap(ex).titre), consigne: typo(consigne(ex)), lignes: cfg.lines ? linesFor(ex) : 0 }) ?? `<section class="bsheet brecto" data-n="${ex.n}">
      <header class="btop"><span class="logo" aria-hidden="true"></span><b>${TITRE}</b><span class="bsub">Banque d’exercices · ${esc(chap(ex).titre)}</span><span class="bnum">${ex.n}</span></header>
      <div class="bbody"><article class="xex" data-n="${ex.n}"><p class="xcons">${typo(consigne(ex))}</p>${ex.titre ? `<p class="ptitre">${esc(ex.titre)}</p>` : ''}
        ${ex.bouliers ? cells(ex) : ex.texte ? `<div class="xrow"><div class="xsup">${supportHtml(ex, { print: true })}</div>${qlist(ex)}</div>` : qlist(ex)}
        ${cfg.lines && !bexOnly(ex.n) ? `<div class="xlines" aria-hidden="true">${'<div class="xline"></div>'.repeat(Math.min(PROF_MATIERE.lignesBex ?? 3, linesFor(ex)))}</div>` : ''}</article></div>
    </section>`;
  const bexVerso = (ex) => PROF_MATIERE.verso?.(ex, { titre: titreCahier(ex), chapitre: chap(ex).titre }) ?? `<section class="bsheet bverso xverso" data-c="${ex.n}">
      <header class="btop"><span class="bsub">Correction de l’exercice</span><span class="bnum">${ex.n}</span><span class="bch">${esc(chap(ex).titre)}</span></header>
      <div class="bseyes">${seyesSvg()}<div class="btext"><p class="bline btitre">${esc(titreCahier(ex))}</p>${ex.cahier
        ? ex.cahier.map((l) => (typeof l === 'string' ? `<p class="bline">${typo(l)}</p>` : `<p class="bline">${l.no ? `<span class="bno">${l.no}</span>` : ''}${typo(l.h)}</p>`)).join('')
        : ex.items.map((it, k) => `<p class="bline">${ex.items.length > 1 ? `<span class="bno">${(/^\s*([a-z])\)/.exec(it.q.replace(/<[^>]+>/g, '')) || [0, NUM_ABC ? 'abcdefghij'[k] : k + 1])[1]}${NUM_ABC ? '.' : ')'}</span>` : ''}${cahierLine(ex, it)}</p>`).join('')}</div></div>
    </section>`;
  const body = bex
    ? list.map((ex) => bexRecto(ex) + bexVerso(ex)).join('')
    : cfg.corr
      ? list.map((ex, k) => `<section class="xsheet${k ? ' xbreak' : ''}">${head('Exercices du manuel')}${exHtml(ex)}</section><section class="xsheet xbreak xverso">${corrHtml(ex)}</section>`).join('')
      : `<section class="xsheet">${head('Exercices du manuel')}${list.map(exHtml).join('')}</section>`;
  const lay = bex ? 'bex' : cfg.corr ? 'page' : cfg.layout;
  ctx.setView(`<div class="no-print pbar">
      <h1>Aperçu avant impression</h1>
      <p class="lead">${list.length} exercice${list.length > 1 ? 's' : ''} : ${list.map((e) => e.n).join(', ')}.</p>
      <div class="field"><span class="lab">Mise en page</span><div class="chips">
        <button type="button" class="chip" data-g="layout" data-v="suite"${cfg.corr && !bex ? ' disabled' : ''}>Fiche A4 portrait : à la suite (sans couper un exercice)</button>
        <button type="button" class="chip" data-g="layout" data-v="page">Fiche A4 portrait : un exercice par page</button>
        <button type="button" class="chip" data-g="layout" data-v="bex">Banque d’exercices (BEX) : A4 paysage, correction au verso</button></div></div>
      <label class="switch"><input type="checkbox" id="xlines" ${cfg.lines ? 'checked' : ''}> Lignes pour répondre sous chaque exercice</label>
      ${bex ? '' : `<label class="switch"><input type="checkbox" id="xcorr" ${cfg.corr ? 'checked' : ''}> Ajouter la correction au verso (sur la page qui suit chaque exercice)</label>`}
      ${bex ? '<p class="vnote"><b>Banque d’exercices</b> : chaque exercice en grand sur une page A4 paysage ; au verso, la correction écrite en cursive bleue sur papier Seyès, comme dans le cahier. Imprimez en <b>recto verso, retournement sur le bord court</b>, et vérifiez que l’orientation choisie est « Paysage ».</p><p class="xmsg" id="xover" hidden></p>'
        : cfg.corr ? '<p class="vnote">Imprimez en <b>recto verso</b> : chaque exercice est au recto, sa correction au verso, invisible pendant la passation.</p><p class="xmsg" id="xover" hidden></p>' : ''}
      <div class="actions"><button class="btn big" id="xprint">🖨 Imprimer / Enregistrer en PDF</button><button class="btn ghost" id="xback">← Retour</button></div>
      <p class="vnote">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » comme imprimante pour obtenir le fichier.</p>
      <p class="xmsg" id="xmsg" role="alert"${framed() ? '' : ' hidden'}>${framed() ? BLOCKED : ''}</p>
    </div>
    <div class="xpaper ${bex ? 'bex' : cfg.corr || cfg.layout === 'page' ? 'perpage' : ''}" id="xpaper">${body}${bex ? '' : `<p class="xfoot">${TITRE} · ${today}</p>`}</div>`, { title: 'Impression' });
  ctx.mount(null);
  document.body.classList.add('printing');
  document.body.classList.toggle('print-bex', bex);
  const pageNormale = orienterPage(bex);
  const re = () => printView(ctx, list, cfg, save);
  $$('[data-g="layout"]').forEach((b) => { b.setAttribute('aria-pressed', String(lay === b.dataset.v)); b.addEventListener('click', () => { if (cfg.layout === 'bex' && b.dataset.v !== 'bex') cfg.corr = false; cfg.layout = b.dataset.v; save(); re(); }); });
  $('#xlines').addEventListener('change', (e) => { cfg.lines = e.target.checked; save(); re(); });
  $('#xcorr')?.addEventListener('change', (e) => { cfg.corr = e.target.checked; save(); re(); });
  const paper = $('#xpaper');
  // Logo en image (et non en fond CSS) : il s'imprime aussi quand le navigateur n'imprime pas les fonds (Safari par défaut).
  paper.querySelectorAll('.logo').forEach((el) => {
    const m = getComputedStyle(el).backgroundImage.match(/url\(["']?(.*?)["']?\)$/);
    if (m) { const big = !!el.closest('.xtop'), w = big ? 44 : 34, h = big ? 54 : 42; el.outerHTML = `<img class="logo-img" src="${m[1]}" alt="" width="${w}" height="${h}" style="width:${w}px;height:${h}px;max-width:${w}px;max-height:${h}px">`; }
  });
  if (bex) {
    const layout = () => {
      paper.style.zoom = '';
      const over = [...fitRecto(paper), ...placerVersos(paper).map((n) => `${n} (correction)`)];
      drawArrows(paper);
      const m = $('#xover');
      if (m) { m.hidden = !over.length; m.innerHTML = over.length ? `Attention : l’exercice ${over.join(', ')} dépasse une page (le verso ne serait plus en face). Décochez les lignes ou imprimez-le à part.` : ''; }
      // À l'écran seulement : les pages paysage sont réduites pour tenir dans la fenêtre.
      const w = 297 * MM + 24; paper.style.zoom = innerWidth < w ? String(Math.max(0.3, (innerWidth - 24) / w)) : '';
    };
    layout();
    // La cursive change la largeur du texte : on recalcule quand les polices sont prêtes.
    document.fonts?.ready.then(() => { if (document.body.contains(paper)) layout(); });
    // Une image chargée après coup ne relance que le recto, en un seul passage par image (regroupé).
    let raf = 0;
    const recto = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; if (!document.body.contains(paper)) return; const z = paper.style.zoom; paper.style.zoom = ''; fitRecto(paper); paper.style.zoom = z; }); };
    paper.querySelectorAll('.brecto img').forEach((im) => { if (!im.complete) im.addEventListener('load', recto, { once: true }); });
    window.addEventListener('beforeprint', () => { if (document.body.contains(paper)) { paper.style.zoom = ''; placerVersos(paper); drawArrows(paper); } });
    window.addEventListener('afterprint', () => { if (document.body.contains(paper)) layout(); });
  } else {
    // Un exercice plus haut qu'une page peut être coupé (sinon il laisserait une page presque vide).
    requestAnimationFrame(() => { $$('.xex').forEach((x) => x.classList.toggle('xlong', x.scrollHeight > PAGE_PX)); drawArrows(paper); });
    document.fonts?.ready.then(() => { if (document.body.contains(paper)) drawArrows(paper); });
    // Recto verso : un exercice qui dépasse une page décalerait toutes les corrections suivantes. On le signale.
    if (cfg.corr) {
      requestAnimationFrame(() => {
        const over = $$('.xsheet:not(.xverso)').filter((s) => s.scrollHeight > PAGE_PX + 40).map((s) => s.querySelector('.xex')?.dataset.n).filter(Boolean);
        const m = $('#xover');
        if (m && over.length) { m.hidden = false; m.innerHTML = `Attention : l’exercice ${over.join(', ')} risque de dépasser une page (le verso ne serait plus en face). Décochez les lignes ou imprimez-le à part.`; }
      });
    }
  }
  boutonImprimer();
  const leave = () => { document.body.classList.remove('printing', 'print-bex'); pageNormale(); };
  $('#xback').addEventListener('click', () => { leave(); homeView(ctx); });
  ctx.mount({ destroy: leave });
}
