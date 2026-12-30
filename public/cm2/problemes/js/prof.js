// Espace enseignant (#prof), protégé par mot de passe :
//   • le manuel d'exercices complet (PDF) : ouvrir dans un nouvel onglet ou télécharger ;
//   • les exercices du manuel, un par un, avec leur correction (schéma, calcul posé, phrase réponse) ;
//   • une sélection d'exercices de chapitres différents : « 00, 13, 25 », « 20-25 », « ch1 », ou clic dans la liste ;
//   • la projection au TNI (énoncé, puis la correction étape par étape) ;
//   • le PDF de la sélection, prêt à imprimer : fiche A4 portrait SANS correction, ou banque d'exercices (BEX) en A4
//     paysage, un exercice par feuille, avec au verso la correction écrite dans le cahier (cursive bleue sur Seyès).
// Le contenu (prive/) est chiffré par `npm run chiffrer` dans public/prof/ ; il ne se lit qu'avec le mot de passe.
import { resume, lock, unlocked, readJson, remembered } from './coffre.js';
import { pageConnexion, boutonsManuel } from './connexion.js';
import { framed, BLOCKED, PAGE_PX, MM, orienterPage, pagesBlanches, boutonImprimer } from './impression.js';
import { REGLAGES, TITRE } from './reglages.js';
import * as store from './store.js';
import { esc, typo, plain, md } from './pb/texte.js';
import { docHtml } from './pb/graph.js';
import { correctionEtapes } from './pb/probleme.js';
import { fitCard } from './pb/classe.js';
import { NOTIONS, byId } from './content/notions.js';
import { QCM, buildQ, SCHEMA_DE } from './content/qcm.js';
import { MODELES } from './pb/interact.js';
import { schemaSvg } from './pb/schema.js';
import { rubriqueQcm, brancherQcm, creerBanque } from './fiche-qcm.js';
import { versoProbleme } from './pb/verso.js';
import { setMeasure } from './pose/seyes.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = () => document.getElementById('app');
let DATA = null; // { CHAPITRES, EXERCICES } une fois déchiffré
export const chapOf = (n) => n[0];
const MAX_N = REGLAGES.manuel.max; // dernier numéro du manuel (js/reglages.js)

// ───────────────────────── Sélection : « 00, 13, 25 », « 20-25 », « ch1 » (= chapitre 1 entier) ─────────────────────────
export function parseSelection(text, all) {
  const nums = all.map((e) => e.n), out = [], unknown = [], later = [];
  const add = (n) => {
    if (nums.includes(n)) { if (!out.includes(n)) out.push(n); }
    else if (Number(n) <= MAX_N) { if (!later.includes(n)) later.push(n); }
    else if (!unknown.includes(n)) unknown.push(n);
  };
  for (const raw of String(text).split(/[\s,;]+/).filter(Boolean)) {
    const r = raw.match(/^(\d{1,2})\s*[-–àÀ]\s*(\d{1,2})$/);
    if (r) { const a = Number(r[1]), b = Number(r[2]); for (let k = Math.min(a, b); k <= Math.max(a, b); k++) add(String(k).padStart(2, '0')); continue; }
    const ch = raw.match(/^ch?(\d)$/i);
    if (ch) { const inChap = nums.filter((n) => chapOf(n) === ch[1]); if (inChap.length) inChap.forEach(add); else if (Number(ch[1]) <= REGLAGES.manuel.chapitreMax) later.push(`chapitre ${ch[1]}`); else unknown.push(`chapitre ${ch[1]}`); continue; }
    if (/^\d{1,2}$/.test(raw)) add(raw.padStart(2, '0')); else unknown.push(raw);
  }
  return { list: out, unknown, later };
}

// ───────────────────────── Rendu commun ─────────────────────────
const chap = (ex) => DATA.CHAPITRES[chapOf(ex.n)];
const chapLabel = (ex) => `Chapitre ${chapOf(ex.n)} · ${chap(ex).titre}`;
const consigne = (ex) => ex.consigne || chap(ex).consigne;
const P = (ex) => ({ ...ex, ch: Number(chapOf(ex.n)) });
/** Questions qui suivent l'énoncé (probabilités, problèmes algébriques). */
const qsHtml = (ex, cls = 'pqs') => (ex.qs ? `<ul class="${cls}">${ex.qs.map((q) => `<li>${typo(esc(q))}</li>`).join('')}</ul>` : '');
/** Cadres de travail de l'élève au recto (selon le chapitre). */
const cadres = (ex) => chap(ex).cadres || ['Mon schéma', 'Mes calculs', 'Ma phrase réponse'];

// ───────────────────────── Écran principal ─────────────────────────
export async function mountProf(ctx) {
  ctx.mount(null);
  if (!unlocked()) await resume();
  if (!unlocked()) return loginView(ctx);
  if (!DATA) {
    ctx.setView('<h1>Espace enseignant</h1><p class="lead">Ouverture du coffre…</p>', { title: 'Espace enseignant' });
    try { DATA = await readJson('exos.bin'); } catch { lock(); return loginView(ctx, 'Le contenu n’a pas pu être ouvert. Relancez « npm run chiffrer », puis reconnectez-vous.'); }
  }
  homeView(ctx);
}

function loginView(ctx, msg = '') {
  pageConnexion(ctx, {
    msg, suite: () => mountProf(ctx),
    intro: 'Le manuel d’exercices, les exercices à projeter avec leur correction, et vos fiches à imprimer.',
  });
}

/** Questions des QCM, pour les fiches à imprimer : l'énoncé du problème, son document, et les schémas proposés. */
const gras = (t) => typo(esc(t)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const banqueQcm = () => creerBanque(NOTIONS, QCM, (it) => {
  const Q = buildQ(it), choix = [Q.choices[Q.correct], ...Q.choices.filter((_, k) => k !== Q.correct)];
  return {
    q: gras(Q.q), why: gras(Q.why), texte: Q.enonce ? `<p>${plain(Q.enonce)}</p>` : '', fig: Q.docs ? docHtml(Q.docs) : '',
    choix: choix.map((t) => (Q.schemas && SCHEMA_DE[t] ? `${gras(t)}<span class="qrep large">${schemaSvg(MODELES[SCHEMA_DE[t]])}</span>` : gras(t))),
  };
}, { clef: (n) => n.n, titre: (n) => esc(n.short) });

function homeView(ctx) {
  ctx.mount(null);
  const all = DATA.EXERCICES;
  const cfg = { sel: [], order: 'sel', layout: 'suite', lines: true, ...store.getPref('profCfg', {}) };
  cfg.sel = cfg.sel.filter((n) => all.some((e) => e.n === n));
  const save = () => store.setPref('profCfg', cfg);
  const chaps = Object.keys(DATA.CHAPITRES);
  const ordered = () => (cfg.order === 'num' ? [...cfg.sel].sort() : cfg.sel);
  const manuelOk = globalThis.__PROF ? !!globalThis.__PROF['manuel.bin'] : true;

  ctx.setView(`<h1>Espace enseignant</h1>
    <div class="actions ptop"><span class="vnote">${all.length} exercices du manuel avec leur correction (chapitres ${chaps.join(', ')}).</span><span class="spacer"></span>${remembered() ? '<span class="vnote">Connectée sur cet ordinateur.</span>' : ''}<button class="btn ghost" id="plock" title="Verrouiller (et oublier le mot de passe sur cet ordinateur)">🔒 Verrouiller</button></div>
    <section class="panel"><h2>Le manuel d’exercices</h2>
      ${manuelOk ? `<p>Le manuel complet, en PDF.</p><div class="actions"><button class="btn" id="pman">📖 Ouvrir dans un nouvel onglet</button><button class="btn ghost" id="pdl">⬇ Télécharger</button><span class="vnote" id="pmanmsg" aria-live="polite"></span></div>`
        : '<p class="vnote">Le manuel complet n’est pas inclus dans l’aperçu (fichier trop lourd) ; il est bien disponible sur le site.</p>'}
    </section>
    <section class="panel"><h2>Choisir des exercices</h2>
      <p class="vnote">Tapez des numéros, des plages ou des chapitres : « 00, 13, 25 », « 20-25 », « ch1 ». Ou cliquez dans la liste.</p>
      <form class="psel" id="psel"><label class="sr-only" for="pnums">Numéros des exercices</label><input id="pnums" placeholder="00, 13, 25" autocomplete="off"><button class="btn" type="submit">Ajouter</button><span class="vnote" id="punk" aria-live="polite"></span></form>
      <div class="pchaps">${chaps.map((c) => { const exs = all.filter((e) => chapOf(e.n) === c); return `<div class="pchap"><div class="pchap-h"><b>Chapitre ${c}</b> ${esc(DATA.CHAPITRES[c].titre)}
        <button type="button" class="chip" data-chap="${c}">Tout le chapitre</button></div>
        <div class="chips">${exs.map((e) => `<button type="button" class="chip pex" data-n="${e.n}" aria-pressed="false" title="${esc(e.titre)}"><b>${e.n}</b> ${esc(e.titre)}</button>`).join('')}</div></div>`; }).join('')}</div>
    </section>
    <section class="panel" aria-labelledby="pcart-h"><h2 id="pcart-h">Ma sélection</h2>
      <ol class="pcart" id="pcart"></ol>
      <div class="field"><span class="lab">Ordre</span><div class="chips"><button type="button" class="chip" data-g="order" data-v="sel">Ordre de ma sélection</button><button type="button" class="chip" data-g="order" data-v="num">Ordre des numéros</button></div></div>
      <div class="actions"><button class="btn big" id="pplay">▶ Projeter au TNI</button><button class="btn ghost" id="pprint">🖨 Préparer le PDF</button><button class="btn ghost" id="pclear">Tout retirer</button></div>
    </section>${rubriqueQcm()}`, { title: 'Espace enseignant' });

  function refresh() {
    $$('.pex').forEach((b) => b.setAttribute('aria-pressed', String(cfg.sel.includes(b.dataset.n))));
    $$('[data-g="order"]').forEach((b) => b.setAttribute('aria-pressed', String(cfg.order === b.dataset.v)));
    const list = ordered();
    $('#pcart').innerHTML = list.length ? list.map((n) => { const e = all.find((x) => x.n === n); return `<li><b>${n}</b> <span>${esc(e.titre)} · ${esc(chap(e).titre)}</span> <button type="button" class="pdel" data-del="${n}" aria-label="Retirer l’exercice ${n}">✕</button></li>`; }).join('') : '<li class="vnote">Aucun exercice choisi.</li>';
    $$('#pcart [data-del]').forEach((b) => b.addEventListener('click', () => { cfg.sel = cfg.sel.filter((x) => x !== b.dataset.del); save(); refresh(); }));
    $('#pplay').disabled = $('#pprint').disabled = !list.length;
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
  $('#pplay').addEventListener('click', () => play(ctx, ordered().map((n) => all.find((e) => e.n === n))));
  $('#pprint').addEventListener('click', () => printView(ctx, ordered().map((n) => all.find((e) => e.n === n)), cfg, save));
  boutonsManuel();
  brancherQcm(ctx, banqueQcm(), () => homeView(ctx));
  refresh();
}

// ───────────────────────── Projection au TNI ─────────────────────────
// À gauche : la consigne et l'énoncé (codé dès l'étape 1). À droite : la correction, étape par étape (Espace).
// Aucun défilement : la taille du texte s'adapte à l'écran (jamais sous 16 px).
function play(ctx, list) {
  const S = { i: 0, shown: 0 };
  function draw() {
    const ex = list[S.i], E = correctionEtapes(P(ex), { anim: false, enonce: false }), n = E.length, last = S.i === list.length - 1, allShown = S.shown >= n;
    app().innerHTML = `<div class="flash pplay ppb ptni">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion"><b aria-hidden="true">${ex.n}</b>${esc(chapLabel(ex))}</span><span class="fcount">${S.i + 1} / ${list.length}</span></div>
      <div class="tbox" id="pbox"><div class="tin ppin${S.shown ? ' avec-corr' : ''}${ex.docs ? ' avec-doc' : ''}">
        <section class="pen"><p class="pconsigne">${typo(esc(consigne(ex)))}</p>${ex.enonce ? `<div class="enonce-box"><p class="enonce${S.shown ? ' coded' : ''}">${S.shown ? md(ex.enonce) : plain(ex.enonce)}</p></div>` : ''}${qsHtml(ex)}${ex.docs ? docHtml(ex.docs) : ''}</section>
        ${S.shown ? `<section class="pcorrs">${(ex.schemas ? [[0, 2, 3], [1]] : [[0, 2], [1, 3]]).map((ks) => `<ol class="corr">${ks.filter((k) => k < S.shown).map((k) => `<li class="cstep" value="${k + 1}"><span class="cnum">${k + 1}</span><h3>${esc(E[k].titre)}</h3>${E[k].html}</li>`).join('')}</ol>`).join('')}</section>` : ''}
      </div></div>
      <footer class="fctrl">
        <button class="btn ghost" data-a="prev" ${S.i === 0 ? 'disabled' : ''} title="Exercice précédent (←)">◀</button>
        <button class="btn go" data-a="primary">${allShown ? (last ? 'Terminer' : 'Exercice suivant →') : `Correction : étape ${S.shown + 1} / ${n}`} <kbd>Espace</kbd></button>
        <button class="btn ghost" data-a="corr" aria-pressed="${allShown}" title="Toute la correction (C)">${allShown ? 'Masquer la correction' : '✔ Toute la correction'}</button>
        <button class="btn ghost" data-a="next" ${last ? 'disabled' : ''} title="Exercice suivant (→)">▶</button>
        <button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button>
        <button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕ Quitter</button>
      </footer></div>`;
    $$('.fctrl [data-a]').forEach((b) => b.addEventListener('click', () => act(b.dataset.a)));
    globalThis.__profPlay = { S, list, act, draw };
    fit(); requestAnimationFrame(() => setTimeout(fit, 60));
  }
  // Petit écran : si rien ne tient à 16 px, la zone de l'exercice défile (le texte ne descend jamais sous 16 px).
  function fit() { const b = $('#pbox'); if (!b) return; b.style.overflowY = 'hidden'; if (!fitCard(b)) b.style.overflowY = 'auto'; }
  function act(a) {
    const n = correctionEtapes(P(list[S.i]), { enonce: false }).length;
    if (a === 'primary') { if (S.shown < n) S.shown++; else if (S.i < list.length - 1) return go(S.i + 1); else return quit(); }
    else if (a === 'corr') S.shown = S.shown >= n ? 0 : n;
    else if (a === 'next') return go(S.i + 1);
    else if (a === 'prev') return go(S.i - 1);
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); return; }
    else if (a === 'quit') return quit();
    draw();
  }
  function go(i) { if (i < 0 || i >= list.length) return; S.i = i; S.shown = 0; draw(); }
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === ' ' || k === 'Enter') { if (k === 'Enter' && e.target.closest?.('button')) return; e.preventDefault(); act('primary'); }
    else if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); act('next'); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); act('prev'); }
    else if (k === 'c' || k === 'C') act('corr');
    else if (k === 'f' || k === 'F') act('fs');
    else if (k === 'Escape' && !document.fullscreenElement) quit();
  }
  let t = 0; const refit = () => { clearTimeout(t); t = setTimeout(fit, 80); };
  function cleanup() { document.removeEventListener('keydown', key); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  function quit() { cleanup(); homeView(ctx); }
  document.addEventListener('keydown', key);
  window.addEventListener('resize', refit);
  ctx.mount({ destroy: cleanup });
  document.body.classList.add('tni-play');
  document.title = `Exercices du manuel · ${TITRE}`;
  draw();
}

// ───────────────────────── PDF prêt à imprimer (sans correction) ─────────────────────────

// ───── Banque d'exercices (BEX) : A4 paysage, un exercice par feuille ; au verso, la correction écrite dans le cahier
// (cursive bleue sur Seyès : titre rouge, schéma, calculs posés, phrase réponse — pb/verso.js).
/** Titre écrit en rouge sur la première ligne du verso : « Problèmes : {titre de la leçon} ({n°}) » (« Gestion de données » au chapitre 4). */
export const titreCahier = (ex) => `${byId[chapOf(ex.n)]?.gd ? 'Gestion de données' : 'Problèmes'} : ${byId[chapOf(ex.n)]?.title ?? chap(ex).titre} (${ex.n})`;
// Recto : texte le plus gros possible (jamais sous 14 pt), puis les cadres de travail dans la place qui reste.
function fitRecto(root) {
  const over = [];
  root.querySelectorAll('.brecto').forEach((r) => {
    const box = r.querySelector('.bbody'), work = r.querySelector('.bwork');
    if (work) work.hidden = false; // la mise en page est refaite quand les polices sont prêtes : on repart des cadres
    const im0 = box.querySelector('img.docimg[data-mm]');
    if (im0) { im0.style.width = im0.dataset.w0 || im0.style.width; im0.style.height = im0.dataset.h0 || im0.style.height; im0.dataset.w0 = im0.style.width; im0.dataset.h0 = im0.style.height; }
    const ok = () => box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1;
    // texte le plus gros possible (jamais sous 14 pt : --bz ≥ 1)
    const ajuster = () => { let z = 2.2; box.style.setProperty('--bz', z); while (!ok() && z > 1) { z = Math.max(1, Math.round((z - 0.05) * 100) / 100); box.style.setProperty('--bz', z); } return z; };
    let z = ajuster();
    // sans la place pour les cadres de travail : on les enlève, et le texte reprend sa plus grande taille possible
    if (!ok() && work) { work.hidden = true; z = ajuster(); }
    // en dernier recours, le document rapetisse un peu (il reste net : il est alors à plus de 150 ppp)
    const im = box.querySelector('img.docimg[data-mm]');
    for (let k = 0; im && !ok() && k < 12; k++) { im.style.width = `${parseFloat(im.style.width) * 0.93}mm`; im.style.height = `${parseFloat(im.style.height) * 0.93}mm`; }
    r.dataset.z = String(z);
    r.dataset.work = String(!!work && !work.hidden);
    if (!ok()) over.push(r.dataset.n);
  });
  return over;
}

export function printView(ctx, list, cfg, save) {
  const today = new Date().toLocaleDateString('fr-FR');
  const bex = cfg.layout === 'bex', corr = !bex && !!cfg.corr;
  const head = () => `<header class="xtop"><span class="logo" aria-hidden="true"></span><div><b>${TITRE}</b><span>Exercices du manuel</span></div><div class="xname">Prénom : ____________________ &nbsp; Date : ____________</div></header>`;
  // Zones de travail de l'élève : je code (sur l'énoncé), je fais le schéma, je calcule, je réponds.
  const zones = (ex) => { const C = cadres(ex).filter((c) => c !== 'Ma phrase réponse'); return `<div class="xzones n${C.length}" aria-hidden="true">${C.map((c) => `<div class="xz"><span>${c}</span></div>`).join('')}</div><div class="xlines">${'<div class="xline"></div>'.repeat(2)}</div>`; };
  const exHtml = (ex) => `<article class="xex" data-n="${ex.n}">
      <header class="xh"><span class="xn">${ex.n}</span><span class="xsf">${esc(chap(ex).titre)}</span></header>
      <p class="xcons">${typo(esc(consigne(ex)))}</p>
      ${ex.enonce ? `<p class="xtexte">${plain(ex.enonce)}</p>` : ''}${qsHtml(ex, 'xqs')}${ex.docs ? `<div class="xdocs">${docHtml(ex.docs)}</div>` : ''}
      ${cfg.lines ? zones(ex) : ''}
    </article>`;
  const bexRecto = (ex) => {
    const doc = ex.docs?.find((d) => d.type === 'img' && d.w);
    const C = cadres(ex), work = cfg.lines ? `<div class="bwork n${C.length}" aria-hidden="true">${C.map((c) => `<div class="xz${c === 'Ma phrase réponse' ? ' bwide' : ''}"><span>${c}</span></div>`).join('')}</div>` : '';
    const textes = `<p class="xcons">${typo(esc(consigne(ex)))}</p>${ex.enonce ? `<p class="btexte">${plain(ex.enonce)}</p>` : ''}${qsHtml(ex, 'bqs')}`;
    let inner;
    if (doc) {
      // Document du manuel : le plus grand possible, jamais au-delà de 150 ppp (net à l'impression) ; en haut ou à droite, selon ce qui l'agrandit.
      const wmm = (doc.w / 150) * 25.4, hmm = (doc.h / 150) * 25.4, W = 275, H = 168;
      const sHaut = Math.min(1, W / wmm, (H * 0.6) / hmm), sCote = Math.min(1, (W * 0.58) / wmm, H / hmm);
      const haut = sHaut >= sCote, sc = haut ? sHaut : sCote;
      const im = docHtml(ex.docs).replace('<img class="docimg"', `<img class="docimg" data-mm="${(wmm * sc).toFixed(1)}" style="width:${(wmm * sc).toFixed(1)}mm;height:${(hmm * sc).toFixed(1)}mm"`);
      inner = haut ? `<div class="bbody bhaut">${textes}<div class="bdocs">${im}</div>${work}</div>` : `<div class="bbody bcote"><div class="bleft">${textes}${work}</div><div class="bdocs">${im}</div></div>`;
    } else inner = `<div class="bbody">${textes}${ex.docs ? `<div class="bdocs">${docHtml(ex.docs)}</div>` : ''}${work}</div>`;
    return `<section class="bsheet brecto" data-n="${ex.n}">
      <header class="btop"><span class="logo" aria-hidden="true"></span><b>${TITRE}</b><span class="bsub">Banque d’exercices · ${esc(byId[chapOf(ex.n)]?.title ?? chap(ex).titre)}</span><span class="bnum">${ex.n}</span></header>
      ${inner}
    </section>`;
  };
  let cv = null;
  const bexVerso = (ex) => {
    if (!cv) { cv = document.createElement('canvas').getContext('2d'); setMeasure((t, fsCar) => { cv.font = '300 100px "Playwrite FR Moderne"'; return (cv.measureText(t).width / 100) * fsCar; }); }
    const v = versoProbleme(P(ex), titreCahier(ex));
    return `<section class="bsheet bverso xverso" data-c="${ex.n}" data-z="${v.z}" data-over="${v.over}">
      <header class="btop"><span class="bsub">Correction de l’exercice</span><span class="bnum">${ex.n}</span><span class="bch">${esc(chap(ex).titre)}</span></header>
      <div class="bseyes">${v.svg}</div></section>`;
  };
  const dessinVerso = (ex) => { const t = document.createElement('template'); t.innerHTML = bexVerso(ex); return t.content.firstElementChild.innerHTML; };
  const body = bex ? list.map((ex) => bexRecto(ex) + bexVerso(ex)).join('')
    : corr ? list.map((ex, k) => `<section class="xsheet${k ? ' xbreak' : ''}">${head()}${exHtml(ex)}</section><section class="xsheet xbreak xverso corrpage" data-c="${ex.n}">${dessinVerso(ex)}</section>`).join('')
      : `<section class="xsheet">${head()}${list.map(exHtml).join('')}</section>`;
  ctx.setView(`<div class="no-print pbar">
      <h1>Aperçu avant impression</h1>
      <p class="lead">${list.length} exercice${list.length > 1 ? 's' : ''} : ${list.map((e) => e.n).join(', ')}. ${bex || corr ? 'Correction au verso.' : '<b>Sans correction.</b>'}</p>
      <div class="field"><span class="lab">Mise en page</span><div class="chips">
        <button type="button" class="chip" data-g="layout" data-v="suite"${corr ? ' disabled' : ''}>Fiche A4 portrait : à la suite (sans couper un exercice)</button>
        <button type="button" class="chip" data-g="layout" data-v="page">Fiche A4 portrait : un exercice par page</button>
        <button type="button" class="chip" data-g="layout" data-v="bex">Banque d’exercices (BEX) : A4 paysage, correction au verso</button></div></div>
      <label class="switch"><input type="checkbox" id="xlines" ${cfg.lines ? 'checked' : ''}> Cadres « Mon schéma », « Mes calculs »${bex ? ', « Ma phrase réponse » (dans la place qui reste au recto)' : ' et lignes pour la phrase réponse'}</label>
      ${bex ? '' : `<label class="switch"><input type="checkbox" id="xcorr" ${corr ? 'checked' : ''}> Ajouter la correction au verso (sur la page qui suit chaque exercice)</label>`}
      ${bex ? '<p class="vnote"><b>Banque d’exercices</b> : chaque exercice en grand sur une page A4 paysage ; au verso, ce que l’élève écrit dans son cahier, en cursive bleue sur papier Seyès : le titre en rouge, le schéma, les calculs posés et la phrase réponse. Imprimez en <b>recto verso, retournement sur le bord court</b>, orientation « Paysage ».</p><p class="xmsg" id="xover" hidden></p>' : ''}
      <div class="actions"><button class="btn big" id="xprint">🖨 Imprimer / Enregistrer en PDF</button><button class="btn ghost" id="xback">← Retour</button></div>
      <p class="vnote">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » comme imprimante pour obtenir le fichier.</p>
      <p class="xmsg" id="xmsg" role="alert"${framed() ? '' : ' hidden'}>${framed() ? BLOCKED : ''}</p>
    </div>
    <div class="xpaper ${bex ? 'bex' : corr || cfg.layout === 'page' ? 'perpage' : ''}" id="xpaper">${body}${bex ? '' : `<p class="xfoot">${TITRE} · ${today}</p>`}</div>`, { title: 'Impression' });
  ctx.mount(null);
  document.body.classList.add('printing');
  document.body.classList.toggle('print-bex', bex);
  const pageNormale = orienterPage(bex);
  const re = () => printView(ctx, list, cfg, save);
  $$('[data-g="layout"]').forEach((b) => { b.setAttribute('aria-pressed', String((corr ? 'page' : cfg.layout) === b.dataset.v)); b.addEventListener('click', () => { cfg.layout = b.dataset.v; save(); re(); }); });
  $('#xlines').addEventListener('change', (e) => { cfg.lines = e.target.checked; save(); re(); });
  $('#xcorr')?.addEventListener('change', (e) => { cfg.corr = e.target.checked; save(); re(); });
  const paper = $('#xpaper');
  // Logo en image (et non en fond CSS) : il s'imprime aussi quand le navigateur n'imprime pas les fonds.
  paper.querySelectorAll('.logo').forEach((el) => {
    const m = getComputedStyle(el).backgroundImage.match(/url\(["']?(.*?)["']?\)$/);
    if (m) el.outerHTML = `<img class="logo-img" src="${m[1]}" alt="" width="54" height="40" style="width:54px;height:40px;max-width:54px;max-height:40px;object-fit:contain">`;
  });
  if (bex) {
    const layout = () => {
      paper.style.zoom = '';
      const r = fitRecto(paper), v = $$('.bverso[data-over="true"]', paper).map((x) => x.dataset.c);
      paper.dataset.over = JSON.stringify({ recto: r, verso: v });
      const m = $('#xover');
      if (m) { const L = [...r.map((n) => `le recto de l’exercice ${n} déborde`), ...v.map((n) => `la correction de l’exercice ${n} ne tient pas sur le verso, même à la taille réelle du cahier (×1) : je vous propose un texte plus court`)]; m.hidden = !L.length; m.innerHTML = L.length ? `Attention : ${L.join(' ; ')}. Rien n’a été coupé.` : ''; }
      const w = 297 * MM + 24; paper.style.zoom = innerWidth < w ? String(Math.max(0.3, (innerWidth - 24) / w)) : '';
      paper.dataset.ready = '1';
    };
    // La cursive change la largeur du texte : versos recalculés quand la police est prête.
    const versos = () => { $$('.bverso', paper).forEach((v) => { const ex = list.find((e) => e.n === v.dataset.c); const tmp = document.createElement('div'); tmp.innerHTML = bexVerso(ex); v.replaceWith(tmp.firstElementChild); }); layout(); };
    layout();
    document.fonts?.load('300 20px "Playwrite FR Moderne"').then(() => { if (document.body.contains(paper)) versos(); });
    window.addEventListener('beforeprint', () => { if (document.body.contains(paper)) paper.style.zoom = ''; });
    window.addEventListener('afterprint', () => { if (document.body.contains(paper)) layout(); });
  } else requestAnimationFrame(() => { $$('.xex').forEach((x) => x.classList.toggle('xlong', x.scrollHeight > PAGE_PX)); paper.dataset.ready = '1'; });
  if (corr) { const p = () => paper.isConnected && pagesBlanches(paper); requestAnimationFrame(p); document.fonts?.ready.then(p); paper.querySelectorAll('img').forEach((im) => im.decode?.().then(p, () => {})); }
  if (corr) document.fonts?.load('300 20px "Playwrite FR Moderne"').then(() => { if (paper.isConnected) $$('.corrpage', paper).forEach((v) => { v.innerHTML = dessinVerso(list.find((e) => e.n === v.dataset.c)); }); });
  boutonImprimer();
  const leave = () => { document.body.classList.remove('printing', 'print-bex'); pageNormale(); };
  $('#xback').addEventListener('click', () => { leave(); homeView(ctx); });
  ctx.mount({ destroy: leave });
}
