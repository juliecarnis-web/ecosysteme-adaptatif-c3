// Famille « documents » : chaque exercice est une étude de documents, avec des blocs de questions.
// Espace enseignant (#prof), protégé par mot de passe : manuel complet, études documentaires du manuel
// (sans le QCM) projetées une par une au TNI avec leur correction, et PDF d'une sélection, prêt à imprimer.
import { resume, lock, unlocked, readJson, remembered, info, readBytes } from './coffre.js';
import { pageConnexion, boutonsManuel } from './connexion.js';
import { framed, BLOCKED, PAGE_PX, MM, seyesSvg, placerVersos, orienterPage, boutonImprimer } from './impression.js';
import { DOCS } from './content/docs.js';
import { NOTIONS, byId } from './content/notions.js';
import { QCM } from './content/qcm.js';
import { rubriqueQcm, brancherQcm, creerBanque, lireListe } from './fiche-qcm.js';
import { imgSrc, esc } from './lib.js';
import { openZoom, zoomOpen } from './zoom.js';
import * as store from './store.js';
import { REGLAGES, TITRE } from './reglages.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = () => document.getElementById('app');
const docById = Object.fromEntries(DOCS.map((d) => [d.id, d]));
let DATA = null; // { SF, EXERCICES } une fois déchiffré
const chapOf = (n) => `0${n[0]}`;

// ───────────────────────── Sélection : « 00, 13, 25 », « 20-25 », « 1 » (= chapitre 01 entier) ─────────────────────────
export function parseSelection(text, all) {
  const nums = all.map((e) => e.n), out = [], unknown = [];
  const add = (n) => { if (nums.includes(n)) { if (!out.includes(n)) out.push(n); } else if (!unknown.includes(n)) unknown.push(n); };
  for (const raw of String(text).split(/[\s,;]+/).filter(Boolean)) {
    const r = raw.match(/^(\d{1,2})\s*[-–à]\s*(\d{1,2})$/);
    if (r) { const a = Number(r[1]), b = Number(r[2]); for (let k = Math.min(a, b); k <= Math.max(a, b); k++) add(String(k).padStart(2, '0')); continue; }
    if (/^ch?\d$/i.test(raw)) { const c = raw.replace(/\D/g, ''); const inChap = nums.filter((n) => n[0] === c); if (inChap.length) inChap.forEach(add); else unknown.push(`chapitre 0${c}`); continue; }
    if (/^\d{1,2}$/.test(raw)) add(raw.padStart(2, '0')); else unknown.push(raw);
  }
  return { list: out, unknown };
}

// ───────────────────────── Rendu commun (TNI et impression) ─────────────────────────
function figure(d, k, many) {
  const src = d.app ? imgSrc(d.app) : d.img;
  const leg = d.app ? docById[d.app]?.legende ?? '' : d.legende;
  const alt = d.app ? docById[d.app]?.alt ?? leg : leg;
  return `<figure class="doc pdoc"><img src="${src}" alt="${esc(alt)}" loading="eager"><figcaption>${many ? `<b>Doc. ${k + 1}.</b> ` : ''}${leg}</figcaption></figure>`;
}
const docsHtml = (ex) => ex.docs.map((d, k) => figure(d, k, ex.docs.length > 1)).join('');
const sfLabel = (ex) => DATA.SF[ex.sf] ?? ex.sf;
const hasAvis = (ex) => ex.blocs.some((b) => b.items.some((it) => it.avis));
const flat = (ex) => ex.blocs.flatMap((b, bi) => b.items.map((it, ii) => ({ ...it, bi, ii })));

// ───────────────────────── Écran principal ─────────────────────────
export async function mountProf(ctx) {
  const { setView, mount } = ctx;
  mount(null);
  if (!unlocked()) await resume();
  if (!unlocked()) return loginView(ctx);
  if (!DATA) {
    setView('<h1>Espace enseignant</h1><p class="lead">Ouverture du coffre…</p>', { title: 'Espace enseignant' });
    try { DATA = await readJson('exos.bin'); } catch { lock(); return loginView(ctx, 'Le contenu n’a pas pu être ouvert. Relancez « npm run chiffrer », puis reconnectez-vous.'); }
  }
  homeView(ctx);
}

function loginView(ctx, msg = '') {
  pageConnexion(ctx, {
    msg, suite: () => mountProf(ctx),
    intro: 'Le manuel d’exercices, les études documentaires à projeter avec leur correction, et vos fiches à imprimer.',
    note: 'Si votre navigateur remplit le champ tout seul (fond jaune, petite clé), vérifiez avec 👁 que c’est le bon mot de passe.',
  });
}

/** Questions des QCM de la leçon, avec leur document s'il y en a un, pour les fiches à imprimer. */
const banqueQcm = () => creerBanque(NOTIONS, QCM, lireListe((id) => { const d = docById[id]; return d ? `<img class="fq-doc" src="${imgSrc(d.id)}" alt="${esc(d.alt)}">` : ''; }));

function homeView(ctx) {
  const all = DATA.EXERCICES;
  const cfg = { sel: [], order: 'sel', layout: 'suite', lines: true, corr: false, ...store.getPref('profCfg', {}) };
  cfg.sel = cfg.sel.filter((n) => all.some((e) => e.n === n));
  const save = () => store.setPref('profCfg', cfg);
  const chaps = [...new Set(all.map((e) => chapOf(e.n)))];
  const ordered = () => (cfg.order === 'num' ? [...cfg.sel].sort() : cfg.sel);
  const manuelOk = globalThis.__PROF ? !!globalThis.__PROF['manuel.bin'] : true;

  ctx.setView(`<h1>Espace enseignant</h1>
    <div class="actions ptop"><span class="vnote">${all.length} études documentaires (chapitres ${chaps.join(', ')}).</span><span class="spacer"></span>${remembered() ? '<span class="vnote">Connectée sur cet ordinateur.</span>' : ''}<button class="btn ghost" id="plock" title="Verrouiller (et oublier le mot de passe sur cet ordinateur)">🔒 Verrouiller</button></div>
    <section class="panel"><h2>Le manuel d’exercices</h2>
      ${manuelOk ? `<p>Le manuel complet, en PDF.</p><div class="actions"><button class="btn" id="pman">📖 Ouvrir le manuel</button><button class="btn ghost" id="pdl">⬇ Télécharger</button><span class="vnote" id="pmanmsg" aria-live="polite"></span></div>`
        : '<p class="vnote">Le manuel complet n’est pas inclus dans l’aperçu (fichier trop lourd) ; il est bien disponible sur le site.</p>'}
    </section>
    <section class="panel"><h2>Choisir des exercices</h2>
      <p class="vnote">Seule l’étude documentaire est reprise (pas le QCM). Tapez des numéros, des plages ou des chapitres : « 00, 13, 25 », « 20-25 », « ch1 ».</p>
      <form class="psel" id="psel"><label class="sr-only" for="pnums">Numéros des exercices</label><input id="pnums" placeholder="00, 13, 25" autocomplete="off"><button class="btn" type="submit">Ajouter</button><span class="vnote" id="punk" aria-live="polite"></span></form>
      <div class="pchaps">${chaps.map((c) => `<div class="pchap"><div class="pchap-h"><b>${c}</b> ${byId[c]?.short ?? ''} <button type="button" class="chip" data-chap="${c}">Tout le chapitre</button></div>
        <div class="chips">${all.filter((e) => chapOf(e.n) === c).map((e) => `<button type="button" class="chip pex" data-n="${e.n}" aria-pressed="false" title="${esc(sfLabel(e))}"><b>${e.n}</b> ${sfLabel(e)}</button>`).join('')}</div></div>`).join('')}</div>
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
    $('#pcart').innerHTML = list.length ? list.map((n) => { const e = all.find((x) => x.n === n); return `<li><b>${n}</b> <span>${sfLabel(e)} · ${byId[chapOf(n)]?.short ?? ''}</span> <button type="button" class="pdel" data-del="${n}" aria-label="Retirer l’exercice ${n}">✕</button></li>`; }).join('') : '<li class="vnote">Aucun exercice choisi.</li>';
    $$('#pcart [data-del]').forEach((b) => b.addEventListener('click', () => { cfg.sel = cfg.sel.filter((x) => x !== b.dataset.del); save(); refresh(); }));
    $('#pplay').disabled = $('#pprint').disabled = !list.length;
  }
  $('#psel').addEventListener('submit', (e) => {
    e.preventDefault();
    const { list, unknown } = parseSelection($('#pnums').value, all);
    list.forEach((n) => { if (!cfg.sel.includes(n)) cfg.sel.push(n); });
    $('#punk').textContent = unknown.length ? `Pas encore disponible : ${unknown.join(', ')}.` : list.length ? `${list.length} ajouté${list.length > 1 ? 's' : ''}.` : '';
    $('#pnums').value = ''; save(); refresh();
  });
  $$('.pex').forEach((b) => b.addEventListener('click', () => { const n = b.dataset.n; cfg.sel = cfg.sel.includes(n) ? cfg.sel.filter((x) => x !== n) : [...cfg.sel, n]; save(); refresh(); }));
  $$('[data-chap]').forEach((b) => b.addEventListener('click', () => { const ns = all.filter((e) => chapOf(e.n) === b.dataset.chap).map((e) => e.n); const allIn = ns.every((n) => cfg.sel.includes(n)); cfg.sel = allIn ? cfg.sel.filter((n) => !ns.includes(n)) : [...cfg.sel, ...ns.filter((n) => !cfg.sel.includes(n))]; save(); refresh(); }));
  $$('[data-g="order"]').forEach((b) => b.addEventListener('click', () => { cfg.order = b.dataset.v; save(); refresh(); }));
  $('#pclear').addEventListener('click', () => { cfg.sel = []; save(); refresh(); });
  $('#plock').addEventListener('click', () => { lock(); DATA = null; BEXBIN = {}; location.hash = '#accueil'; });
  $('#pplay').addEventListener('click', () => play(ctx, ordered().map((n) => all.find((e) => e.n === n))));
  $('#pprint').addEventListener('click', () => printView(ctx, ordered().map((n) => all.find((e) => e.n === n)), cfg, save));
  boutonsManuel();
  brancherQcm(ctx, banqueQcm(), () => homeView(ctx));
  refresh();
}

// ───────────────────────── Projection au TNI ─────────────────────────
function play(ctx, list) {
  const S = { i: 0, shown: 0, corr: false };
  const total = () => flat(list[S.i]).length;
  function draw() {
    const ex = list[S.i], items = flat(ex), last = S.i === list.length - 1;
    let k = 0;
    const blocs = ex.blocs.map((b) => {
      const lis = b.items.map((it) => { const idx = k++; if (idx >= S.shown) return ''; return `<li class="${b.mental ? 'mental' : ''}"><span class="pqq">${it.q}</span>${S.corr ? `<span class="pcorr">${it.c}</span>` : ''}</li>`; }).join('');
      const firstIdx = k - b.items.length;
      if (firstIdx >= S.shown) return '';
      return `${b.titre ? `<p class="pbt">${b.titre}</p>` : ''}<ol class="pql${b.items.length === 1 ? ' single' : ''}">${lis}</ol>`;
    }).join('');
    const allShown = S.shown >= items.length;
    app().innerHTML = `<div class="flash pplay">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion"><b aria-hidden="true">${ex.n}</b>${sfLabel(ex)} · ${byId[chapOf(ex.n)]?.short ?? ''}</span><span class="fcount">${S.i + 1} / ${list.length}</span></div>
      <main class="pmain">
        <section class="pdocs n${ex.docs.length}">${docsHtml(ex)}</section>
        <section class="pq" aria-live="polite"><div class="pqin"><span class="psf">${sfLabel(ex)}</span>${ex.titre ? `<p class="ptitre">${ex.titre}</p>` : ''}<p class="pconsigne">${ex.consigne}</p>${blocs}
          ${ex.aide && allShown ? `<div class="paide"><b>${ex.aide.titre} :</b> ${ex.aide.texte}</div>` : ''}
          ${!S.shown ? '<p class="vnote">Espace : afficher la première question.</p>' : ''}</div></section>
      </main>
      <footer class="fctrl">
        <button class="btn ghost" data-a="prev" ${S.i === 0 ? 'disabled' : ''} title="Exercice précédent (←)">◀</button>
        <button class="btn ghost" data-a="all" ${allShown ? 'disabled' : ''} title="Toutes les questions (A)">Tout afficher</button>
        <button class="btn go" data-a="primary">${allShown ? (last ? 'Terminer' : 'Exercice suivant →') : `Question ${S.shown + 1} / ${items.length}`} <kbd>Espace</kbd></button>
        <button class="btn ghost" data-a="corr" aria-pressed="${S.corr}" title="Correction (C)">${S.corr ? 'Masquer la correction' : '✔ Correction'}</button>
        <button class="btn ghost" data-a="next" ${last ? 'disabled' : ''} title="Exercice suivant (→)">▶</button>
        <button class="btn ghost" data-a="zoom" title="Agrandir le document (Z)">🔍</button>
        <button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button>
        <button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕ Quitter</button>
      </footer></div>`;
    $$('.fctrl [data-a]').forEach((b) => b.addEventListener('click', () => act(b.dataset.a)));
    $$('.pdocs img').forEach((im) => { im.addEventListener('click', () => openZoom(im)); if (!im.complete) im.addEventListener('load', fit, { once: true }); });
    fit(); requestAnimationFrame(() => setTimeout(fit, 60));
  }
  // Pas de défilement au TNI : la hauteur des images puis la taille du texte s'ajustent à l'écran.
  function fit() {
    const m = $('.pmain'); if (!m) return;
    if (innerWidth < 700) return;
    const d = $('.pdocs'), q = $('.pq'), qi = $('.pqin');
    m.classList.remove('wideq', 'widerq');
    fitIn(m, d, q, qi);
    // Texte trop long pour sa colonne : on élargit la colonne des questions, puis on réajuste.
    if (q.style.overflowY === 'auto' && innerWidth >= 900) { m.classList.add('wideq'); fitIn(m, d, q, qi); }
    // Correction très longue : la colonne des questions prend encore plus de place (le support reste visible, plus petit).
    if (q.style.overflowY === 'auto' && innerWidth >= 900) { m.classList.remove('wideq'); m.classList.add('widerq'); fitIn(m, d, q, qi); }
  }
  function fitIn(m, d, q, qi) {
    const okD = (h) => { d.style.setProperty('--dh', `${h}px`); return d.scrollHeight <= d.clientHeight + 1 && d.scrollWidth <= d.clientWidth + 1; };
    let lo = 80, hi = d.clientHeight;
    if (!okD(hi)) { for (let k = 0; k < 10; k++) { const mid = (lo + hi) / 2; if (okD(mid)) lo = mid; else hi = mid; } okD(lo); }
    // Le texte ne descend pas sous 16 px : sur un petit écran, la colonne des questions défile plutôt.
    q.style.overflowY = 'hidden';
    const okQ = (z) => { qi.style.setProperty('--pz', z); return q.scrollHeight <= q.clientHeight + 1; };
    qi.style.setProperty('--pz', 1);
    const base = Math.min(parseFloat(getComputedStyle(qi).fontSize) || 20, ...[...qi.querySelectorAll('li, p, .pcorr')].map((e) => parseFloat(getComputedStyle(e).fontSize) || 99));
    let a = Math.max(0.55, 16 / base), b = 1.6;
    if (okQ(b)) return;
    if (!okQ(a)) { q.style.overflowY = 'auto'; return; }
    for (let k = 0; k < 9; k++) { const mid = (a + b) / 2; if (okQ(mid)) a = mid; else b = mid; }
    okQ(a);
  }
  function act(a) {
    const n = total();
    if (a === 'primary') { if (S.shown < n) S.shown++; else if (S.i < list.length - 1) go(S.i + 1); else return quit(); }
    else if (a === 'all') S.shown = n;
    else if (a === 'corr') { S.corr = !S.corr; if (S.corr && !S.shown) S.shown = n; }
    else if (a === 'next') return go(S.i + 1);
    else if (a === 'prev') return go(S.i - 1);
    else if (a === 'zoom') { const im = $('.pdocs img'); if (im) openZoom(im); return; }
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); return; }
    else if (a === 'quit') return quit();
    draw();
  }
  function go(i) { if (i < 0 || i >= list.length) return; S.i = i; S.shown = 0; S.corr = false; draw(); }
  function key(e) {
    if (zoomOpen?.() || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === ' ' || k === 'Enter') { if (e.target.closest?.('button')) return; e.preventDefault(); act('primary'); }
    else if (k === 'ArrowRight') { e.preventDefault(); act('next'); }
    else if (k === 'ArrowLeft') { e.preventDefault(); act('prev'); }
    else if (k === 'c' || k === 'C') act('corr');
    else if (k === 'a' || k === 'A') act('all');
    else if (k === 'z' || k === 'Z') act('zoom');
    else if (k === 'f' || k === 'F') act('fs');
    else if (k === 'Escape' && !document.fullscreenElement) quit();
  }
  let t = 0; const refit = () => { clearTimeout(t); t = setTimeout(fit, 80); };
  function cleanup() { document.removeEventListener('keydown', key); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  function quit() { cleanup(); ctx.mount(null); homeView(ctx); }
  // Monter d'abord (ce qui nettoie l'ancienne séance), puis poser la classe et les écouteurs.
  ctx.mount({ destroy: cleanup });
  document.body.classList.add('tni-play');
  document.addEventListener('keydown', key);
  window.addEventListener('resize', refit);
  document.title = `Exercices du manuel · ${TITRE}`;
  draw();
}

// ───────────────────────── Typographie française ─────────────────────────
// Espace insécable avant ? ! ; : et dans les guillemets, apostrophe courbe, ᵉ / er en exposant, milliers séparés par une
// espace insécable. Ne touche qu'au texte, jamais aux balises.
export function typo(html) {
  return String(html).split(/(<[^>]*>)/).map((t) => {
    if (t.startsWith('<')) return t;
    return t
      .replace(/'/g, '\u2019')
      .replace(/[ \u00a0\u202f]+([?!;:\u00bb])/g, '\u00a0$1')
      .replace(/\u00ab[ \u00a0\u202f]*/g, '\u00ab\u00a0')
      .replace(/([^\s\u00a0\u202f(\u00ab>])([?!;])(?=[\s<]|$)/g, '$1\u00a0$2')
      .replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0')
      .replace(/(\d) ?%/g, '$1\u00a0%')
      .replace(/\b1er\b/g, '1<sup>er</sup>');
  }).join('');
}
// Au verso (cursive) : les lettres en exposant deviennent de vrais exposants (la police cursive n'a pas « ᵉ »).
const sup = (html) => html.replace(/ᵉʳ/g, '<sup>er</sup>').replace(/ᵉ/g, '<sup>e</sup>');

// ───────────────────────── PDF prêt à imprimer ─────────────────────────
const notionTitle = (ex) => byId[chapOf(ex.n)]?.title ?? byId[chapOf(ex.n)]?.short ?? '';

// ───── Banque d'exercices (BEX) : A4 paysage, un exercice par feuille, correction au verso en cursive bleue sur Seyès
const DPI_MIN = 150; // une image n'est jamais affichée à moins de 150 points par pouce (sinon elle devient floue)
// Ce que l'élève écrit dans son cahier pour une question : it.cahier (texte, ou liste de lignes) s'il existe, sinon la correction.
// Les questions « dans ta tête » (bloc mental) ne s'écrivent pas : elles sont exclues du verso.
export function cahierLines(ex) {
  const out = [];
  ex.blocs.forEach((b) => {
    if (b.mental) return;
    b.items.forEach((it, k) => {
      const src = it.cahier ?? it.c;
      const lines = Array.isArray(src) ? src : [src];
      lines.forEach((l, j) => out.push({ no: b.items.length > 1 && j === 0 ? String(k + 1) : '', html: typeof l === 'object' ? colorie(l) : sup(typo(l)) }));
    });
  });
  return out;
}
// Coloriage d'une période sur la frise : au verso, l'élève colorie vraiment. { colorie: [1880, 1914], couleur: 'bleu' } donne
// « Je colorie la période : 1880 ▬ 1914 », avec une bande coloriée entre les deux dates (SVG, traits pleins : elle s'imprime).
const COULEURS = { bleu: '#4a7fd4', rouge: '#e0533d', vert: '#3f9a54', jaune: '#f2c230', orange: '#f29a30' };
function colorie({ colorie: [a, b], couleur = 'orange' }) {
  const c = COULEURS[couleur] || couleur;
  const band = `<svg class="bcol" viewBox="0 0 40 4" aria-hidden="true"><line x1="0" y1="2" x2="40" y2="2" stroke="#1d3fa6" stroke-width=".35"/><line x1="6" y1=".4" x2="6" y2="3.6" stroke="#1d3fa6" stroke-width=".35"/><line x1="34" y1=".4" x2="34" y2="3.6" stroke="#1d3fa6" stroke-width=".35"/><rect x="6" y=".9" width="28" height="2.2" fill="${c}" stroke="#1d3fa6" stroke-width=".3"/></svg>`;
  return typo(`Je colorie la période : <span class="bcolw">${a} ${band} ${b}</span>`);
}
// Titre écrit en rouge sur la première ligne : « Matière : titre de la leçon (n°) ».
export const titreCahier = (ex) => `${REGLAGES.nom} : ${notionTitle(ex)} (${ex.n})`;

// Recto : le document le plus grand possible, le texte le plus gros possible (jamais sous 14 pt), sans débordement.
// On essaie plusieurs partages de la feuille (document à gauche, ou en haut pour une frise ou un document très large)
// et plusieurs dispositions des documents ; on garde celle où les documents sont les plus grands, puis on grossit le texte.
const RECTO_SPLITS = { side: [62, 56, 50, 44, 38], top: [58, 50, 42, 34], top2: [66, 60, 54, 48, 42] };
function fitRecto(root) {
  const over = [];
  root.querySelectorAll('.brecto').forEach((r) => {
    const box = r.querySelector('.bbody'), g = r.querySelector('.bgrid'), q = r.querySelector('.bq'), d = r.querySelector('.bdocs');
    const imgs = [...d.querySelectorAll('img')];
    // Plafond de netteté : taille naturelle de l'image à 150 points par pouce.
    imgs.forEach((im) => { if (im.naturalWidth) { im.style.maxWidth = `min(100%, ${(im.naturalWidth / DPI_MIN * 25.4).toFixed(1)}mm)`; } });
    const L = q.querySelector('.xlines'); if (L) L.innerHTML = '';
    // Deux colonnes : un texte trop long ouvrirait une 3ᵉ colonne à droite ; on garde aussi une marge de 4 % en bas,
    // car un léger changement d'échelle (zoom de l'aperçu, impression) peut décaler les retours à la ligne.
    const colsOk = () => { if (!q.classList.contains('bcols')) return true; const R = q.getBoundingClientRect(); return [...q.children].every((c) => { const b = c.getBoundingClientRect(); return b.right <= R.right + 1 && b.bottom <= R.bottom - R.height * 0.04; }); };
    const fits = () => box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1
      && q.scrollHeight <= q.clientHeight + 1 && q.scrollWidth <= q.clientWidth + 1 && d.scrollHeight <= d.clientHeight + 1 && d.scrollWidth <= d.clientWidth + 1 && colsOk();
    const area = () => imgs.reduce((s, im) => { const b = im.getBoundingClientRect(); return s + b.width * b.height; }, 0);
    // Taille du texte : la plus grande qui tient (×1 = 14 pt, jusqu'à ×1,6).
    const setZ = (z) => q.style.setProperty('--bz', z);
    const bestZ = () => { let a = 1, b = 1.6; setZ(b); if (fits()) return b; setZ(a); if (!fits()) return 0; for (let k = 0; k < 8; k++) { const m = (a + b) / 2; setZ(m); if (fits()) a = m; else b = m; } setZ(a); return a; };
    // Hauteur maximale des images : la plus grande qui tient, à texte minimal (puis on regrossit le texte).
    const setH = (h) => d.style.setProperty('--dh', `${h}px`);
    const tryCfg = (mode, sp, arr) => {
      g.dataset.mode = mode; d.dataset.arr = arr;
      // Document en haut : les questions passent sur deux colonnes, pour laisser au support la plus grande place possible.
      q.classList.toggle('bcols', mode === 'top2');
      if (mode === 'side') { g.style.gridTemplateColumns = `minmax(0, ${sp}fr) minmax(0, ${100 - sp}fr)`; g.style.gridTemplateRows = ''; }
      else { g.style.gridTemplateRows = `minmax(0, ${sp}fr) minmax(0, ${100 - sp}fr)`; g.style.gridTemplateColumns = ''; }
      setZ(1);
      let lo = 40, hi = d.clientHeight || 400; setH(hi);
      if (!fits()) { for (let k = 0; k < 9; k++) { const m = (lo + hi) / 2; setH(m); if (fits()) lo = m; else hi = m; } setH(lo); }
      if (!fits()) return null;
      return { mode, sp, arr, area: area() };
    };
    const n = imgs.length, wide = imgs.length && imgs.every((im) => im.naturalWidth / Math.max(1, im.naturalHeight) > 2.1);
    const modes = (wide || r.dataset.frise ? ['top', 'top2', 'side'] : ['side', 'top', 'top2']).filter((m) => m !== 'top2' || REGLAGES.bexDeuxColonnes);
    const arrs = n >= 3 ? ['col', 'row', 'grid'] : n === 2 ? ['col', 'row'] : ['one'];
    let best = null;
    for (const mode of modes) for (const sp of RECTO_SPLITS[mode]) for (const arr of arrs) {
      const c = tryCfg(mode, sp, arr);
      if (c && (!best || c.area > best.area * 1.03)) best = c;
    }
    if (!best) { over.push(r.dataset.n); tryCfg(modes[0], RECTO_SPLITS[modes[0]].at(-1), arrs[0]); return; }
    tryCfg(best.mode, best.sp, best.arr);
    r.dataset.mode = best.mode; r.dataset.z = String(bestZ());
    // Lignes pour répondre au crayon dans la place qui reste (au plus 12), sauf pour les questions « dans ta tête » seules.
    if (L) { while (fits() && L.children.length < 12) L.insertAdjacentHTML('beforeend', '<div class="xline"></div>'); if (!fits() && L.lastElementChild) L.lastElementChild.remove(); }
    if (!fits()) over.push(r.dataset.n);
  });
  return over;
}

// ───── PDF des BEX ─────
// L'impression du navigateur dépend des réglages de chacun (marges, échelle, orientation ; Safari et Firefox gèrent mal l'A4
// paysage) : texte coupé, pages blanches, recto et verso décalés. Les BEX sont donc livrées en PDF tout fait (tools/bex-pdf.py,
// une feuille par page, recto puis verso), chiffré dans le coffre ; on y prend les pages des exercices choisis, dans l'ordre choisi.
let BEXBIN = {};
// Proposé seulement si l'appli le demande (reglages.js : bexPdf) ; sinon, impression par le navigateur.
const bexDispo = () => (globalThis.__PROF ? !!globalThis.__PROF['bex.bin'] : true);
async function bexPdf(list, lignes) {
  const ordre = (await info()).bex || [];
  const manque = list.map((e) => e.n).filter((n) => !ordre.includes(n));
  if (!ordre.length || manque.length) throw Object.assign(new Error('manque'), { manque });
  const name = lignes ? 'bex-lignes.bin' : 'bex.bin';
  if (!BEXBIN[name]) BEXBIN[name] = await readBytes(name);
  const { PDFDocument } = await import('./vendor/pdf-lib.esm.min.js');
  const src = await PDFDocument.load(BEXBIN[name]);
  if (src.getPageCount() !== 2 * ordre.length) throw new Error('pages');
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, list.flatMap((e) => { const i = ordre.indexOf(e.n); return [2 * i, 2 * i + 1]; }));
  pages.forEach((pg) => out.addPage(pg));
  out.setTitle(`Banque d’exercices · ${TITRE} · ${list.map((e) => e.n).join(', ')}`);
  out.setAuthor(TITRE); out.setLanguage('fr-FR'); out.setCreator(TITRE);
  return new Blob([await out.save()], { type: 'application/pdf' });
}
const bexName = (list) => `BEX-${TITRE.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-')}-${list.length <= 8 ? list.map((e) => e.n).join('-') : `${list.length}-exercices`}.pdf`;

export function printView(ctx, list, cfg, save) {
  const today = new Date().toLocaleDateString('fr-FR');
  const bex = cfg.layout === 'bex';
  const pdf = bex && REGLAGES.bexPdf; // BEX en PDF tout fait
  const blocsHtml = (ex) => ex.blocs.map((b) => `${b.titre ? `<p class="xbt">${typo(b.titre)}</p>` : ''}<ol class="xql${b.mental ? ' mental' : ''}${b.items.length === 1 ? ' single' : ''}">${b.items.map((it) => `<li>${typo(it.q)}</li>`).join('')}</ol>`).join('');
  const aideHtml = (ex) => (ex.aide ? `<div class="xaide"><b>${typo(ex.aide.titre)} :</b> ${typo(ex.aide.texte)}</div>` : '');
  const exHtml = (ex) => `<article class="xex" data-n="${ex.n}">
      <header class="xh"><span class="xn">${ex.n}</span><span class="xsf">${sfLabel(ex)}</span><span class="xch">${esc(notionTitle(ex))}</span></header>
      ${ex.titre ? `<p class="xtitre">${typo(ex.titre)}</p>` : ''}<p class="xcons">${typo(ex.consigne)}</p>
      <div class="xdocs n${ex.docs.length}">${docsHtml(ex)}</div>
      ${blocsHtml(ex)}${aideHtml(ex)}
      ${cfg.lines ? `<div class="xlines" aria-hidden="true">${'<span></span>'.repeat(5)}</div>` : ''}
    </article>`;
  // Correction (A4 portrait, page qui suit l'exercice) : la correction de l'enseignante, question par question.
  const corrHtml = (ex) => `<article class="xex xcorr" data-c="${ex.n}"><header class="xh"><span class="xn">${ex.n}</span><span class="xsf">Correction</span><span class="xch">${esc(notionTitle(ex))}</span></header>
      ${ex.blocs.map((b) => `${b.titre ? `<p class="xbt">${typo(b.titre)}</p>` : ''}<ol class="xcl${b.items.length === 1 ? ' single' : ''}">${b.items.map((it) => `<li><span class="xq">${typo(it.q)}</span><span class="xc">${typo(it.c)}</span></li>`).join('')}</ol>`).join('')}</article>`;
  const logo = (w, h) => `<img class="logo-img" src="${logoSrc()}" alt="" width="${w}" height="${h}" style="width:${w}px;height:${h}px;max-width:${w}px;max-height:${h}px">`;
  const head = () => `<header class="xtop">${logo(54, 40)}<div><b>${TITRE}</b><span>Exercices du manuel</span></div><div class="xname">Prénom : ____________________ &nbsp; Date : ____________</div></header>`;
  const isFrise = (ex) => ex.sf === 'situer' && ex.docs.some((d) => d.img && /frise/.test(d.legende || d.img));
  const bexRecto = (ex) => `<section class="bsheet brecto" data-n="${ex.n}"${isFrise(ex) ? ' data-frise="1"' : ''}>
      <header class="btop">${logo(46, 34)}<b>${TITRE}</b><span class="bsub">Banque d’exercices · ${esc(notionTitle(ex))}</span><span class="bsf">${sfLabel(ex)}</span><span class="bnum">${ex.n}</span></header>
      <div class="bbody"><div class="bgrid">
        <div class="bdocs n${ex.docs.length}">${docsHtml(ex)}</div>
        <div class="bq">${ex.titre ? `<p class="xtitre">${typo(ex.titre)}</p>` : ''}<p class="xcons">${typo(ex.consigne)}</p>${blocsHtml(ex)}${aideHtml(ex)}${cfg.lines ? '<div class="xlines" aria-hidden="true"></div>' : ''}</div>
      </div></div>
    </section>`;
  const bexVerso = (ex) => `<section class="bsheet bverso" data-c="${ex.n}">
      <header class="btop"><span class="bsub">Correction de l’exercice</span><span class="bnum">${ex.n}</span><span class="bch">${esc(notionTitle(ex))}</span>${hasAvis(ex) ? '<span class="bavis">Questions d’avis : exemples de réponse, d’autres avis sont possibles.</span>' : ''}</header>
      <div class="bseyes">${seyesSvg()}<div class="btext"><p class="bline btitre">${typo(esc(titreCahier(ex)))}</p>${cahierLines(ex).map((l) => `<p class="bline">${l.no ? `<span class="bno">${l.no}.</span>` : ''}${l.html}</p>`).join('')}</div></div>
    </section>`;
  const body = bex
    ? list.map((ex) => bexRecto(ex) + bexVerso(ex)).join('')
    : cfg.corr
      ? list.map((ex, k) => `<section class="xsheet${k ? ' xbreak' : ''}">${head()}${exHtml(ex)}</section><section class="xsheet xbreak xverso">${corrHtml(ex)}</section>`).join('')
      : `<section class="xsheet">${head()}${list.map(exHtml).join('')}</section>`;
  const lay = bex ? 'bex' : cfg.corr ? 'page' : cfg.layout;
  ctx.setView(`<div class="no-print pbar">
      <h1>Aperçu avant impression</h1>
      <p class="lead">${list.length} exercice${list.length > 1 ? 's' : ''} : ${list.map((e) => e.n).join(', ')}.</p>
      <div class="field"><span class="lab">Mise en page</span><div class="chips">
        <button type="button" class="chip" data-g="layout" data-v="suite"${cfg.corr && !bex ? ' disabled' : ''}>Fiche A4 portrait : à la suite (sans couper un exercice)</button>
        <button type="button" class="chip" data-g="layout" data-v="page">Fiche A4 portrait : un exercice par page</button>
        <button type="button" class="chip" data-g="layout" data-v="bex">Banque d’exercices (BEX) : A4 paysage, correction au verso</button></div></div>
      <label class="switch"><input type="checkbox" id="xlines" ${cfg.lines ? 'checked' : ''}> Lignes pour répondre${bex ? ' (dans la place qui reste au recto)' : ' sous chaque exercice'}</label>
      ${bex ? '' : `<label class="switch"><input type="checkbox" id="xcorr" ${cfg.corr ? 'checked' : ''}> Ajouter la correction au verso (sur la page qui suit chaque exercice)</label>`}
      ${pdf ? `<p class="vnote"><b>Banque d’exercices</b> : chaque exercice en grand sur une page A4 paysage ; au verso, ce que l’élève écrit dans son cahier, en cursive bleue sur papier Seyès. Les questions « dans ta tête » n’y figurent pas.</p><p class="xmsg" id="xover" hidden></p>${bexDispo() ? `<div class="xbexbox">
        <p><b>Pour imprimer, passez par le PDF</b> (une feuille par page : exercice au recto, correction au verso). Ouvrez-le (Aperçu sur Mac, ou Acrobat), puis <b>Imprimer</b> :</p>
        <ul><li>taille : <b>Taille réelle (100 %)</b> ;</li><li><b>Recto verso</b>, reliure sur le <b>bord court</b> ;</li><li>orientation : <b>Paysage</b> (automatique).</li></ul>
        <div class="actions"><button class="btn big" id="xbexopen">📄 Ouvrir le PDF des BEX</button><button class="btn" id="xbexdl">⬇ Télécharger le PDF</button><span class="vnote" id="xbexmsg" aria-live="polite"></span></div>
        <p class="vnote">L’impression directe depuis le navigateur n’est pas proposée pour les BEX : selon le navigateur et ses réglages (marges, échelle), du texte peut manquer et des pages blanches s’insérer.</p></div>` : '<p class="xmsg">Le PDF des BEX n’est pas inclus dans l’aperçu (fichier trop lourd) : il est disponible sur le site. Ici, vous pouvez seulement regarder les feuilles.</p>'}` : bex ? '<p class="vnote"><b>Banque d’exercices</b> : chaque exercice en grand sur une page A4 paysage ; au verso, ce que l’élève écrit dans son cahier, en cursive bleue sur papier Seyès. Les questions « dans ta tête » n’y figurent pas. Imprimez en <b>recto verso, retournement sur le bord court</b>, orientation « Paysage ».</p><p class="xmsg" id="xover" hidden></p>'
        : cfg.corr ? '<p class="vnote">Imprimez en <b>recto verso</b> : chaque exercice est au recto, sa correction au verso.</p><p class="xmsg" id="xover" hidden></p>' : '<p class="vnote">Sans correction.</p>'}
      <div class="actions">${pdf ? '' : '<button class="btn big" id="xprint">🖨 Imprimer / Enregistrer en PDF</button>'}<button class="btn ghost" id="xback">← Retour</button></div>
      ${pdf ? '' : '<p class="vnote">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » comme imprimante pour obtenir le fichier.</p>'}
      <p class="xmsg" id="xmsg" role="alert"${framed() && !pdf ? '' : ' hidden'}>${framed() && !pdf ? BLOCKED : ''}</p>
    </div>
    <div class="xpaper ${bex ? 'bex' : cfg.corr || cfg.layout === 'page' ? 'perpage' : ''}" id="xpaper">${body}${bex ? '' : `<p class="xfoot">${TITRE} · ${today}</p>`}</div>`, { title: 'Impression' });
  ctx.mount(null);
  document.body.classList.add('printing');
  document.body.classList.toggle('print-bex', bex);
  const pageNormale = orienterPage(bex);
  const re = () => printView(ctx, list, cfg, save);
  $$('[data-g="layout"]').forEach((b) => { b.setAttribute('aria-pressed', String(lay === b.dataset.v)); b.addEventListener('click', () => { if (b.dataset.v === 'suite') cfg.corr = false; cfg.layout = b.dataset.v; save(); re(); }); });
  $('#xlines').addEventListener('change', (e) => { cfg.lines = e.target.checked; save(); re(); });
  $('#xcorr')?.addEventListener('change', (e) => { cfg.corr = e.target.checked; if (cfg.corr && cfg.layout === 'suite') cfg.layout = 'page'; save(); re(); });
  const paper = $('#xpaper');
  const msgOver = (over) => { const m = $('#xover'); if (m) { m.hidden = !over.length; m.innerHTML = over.length ? `Attention : ${over.join(' ; ')}. Rien n’a été coupé : réduisez le texte du cahier (champ « cahier ») ou imprimez cet exercice à part.` : ''; } };
  if (bex) {
    const layout = () => {
      paper.style.zoom = '';
      const r = fitRecto(paper), v = placerVersos(paper);
      paper.dataset.over = JSON.stringify({ recto: r, verso: v });
      msgOver([...r.map((n) => `le recto de l’exercice ${n} déborde`), ...v.map((n) => `la correction de l’exercice ${n} ne tient pas sur le verso, même à la plus petite taille`)]);
      const w = 297 * MM + 24; paper.style.zoom = innerWidth < w ? String(Math.max(0.3, (innerWidth - 24) / w)) : '';
      paper.dataset.ready = '1';
    };
    // Mise en page quand les images et la police cursive sont prêtes (la cursive change la largeur du texte).
    const imgs = [...paper.querySelectorAll('img')].filter((im) => !im.complete).map((im) => new Promise((res) => { im.addEventListener('load', res, { once: true }); im.addEventListener('error', res, { once: true }); }));
    Promise.all([...imgs, document.fonts?.ready]).then(() => { if (document.body.contains(paper)) layout(); });
    window.addEventListener('beforeprint', () => { if (document.body.contains(paper)) { paper.style.zoom = ''; } });
    window.addEventListener('afterprint', () => { if (document.body.contains(paper)) layout(); });
  } else {
    requestAnimationFrame(() => {
      $$('.xex').forEach((x) => x.classList.toggle('xlong', x.scrollHeight > PAGE_PX));
      if (cfg.corr) msgOver($$('.xsheet:not(.xverso)').filter((s) => s.scrollHeight > PAGE_PX + 40).map((s) => `l’exercice ${s.querySelector('.xex')?.dataset.n} risque de dépasser une page`));
      paper.dataset.ready = '1';
    });
  }
  const bexGo = async (download) => {
    const w = download ? null : window.open('', '_blank');
    const msg = $('#xbexmsg'); msg.textContent = 'Préparation du PDF…';
    $$('#xbexopen, #xbexdl').forEach((b) => { b.disabled = true; });
    try {
      const url = URL.createObjectURL(await bexPdf(list, cfg.lines));
      if (download || !w) { const a = Object.assign(document.createElement('a'), { href: url, download: bexName(list) }); document.body.append(a); a.click(); a.remove(); }
      else w.location = url;
      msg.textContent = download || !w ? 'PDF téléchargé.' : 'PDF ouvert dans un nouvel onglet.';
      setTimeout(() => URL.revokeObjectURL(url), 300000);
    } catch (e) {
      w?.close();
      msg.textContent = e.manque?.length ? `Le PDF des BEX ne contient pas les exercices ${e.manque.join(', ')}.` : 'Le PDF n’a pas pu être préparé. Rechargez la page et réessayez.';
    } finally { $$('#xbexopen, #xbexdl').forEach((b) => { b.disabled = false; }); }
  };
  $('#xbexopen')?.addEventListener('click', () => bexGo(false));
  $('#xbexdl')?.addEventListener('click', () => bexGo(true));
  boutonImprimer();
  const leave = () => { document.body.classList.remove('printing', 'print-bex'); pageNormale(); };
  $('#xback').addEventListener('click', () => { leave(); homeView(ctx); });
  ctx.mount({ destroy: leave });
}
// Logo : chemin de l'image (fichier sur le site, image intégrée dans l'aperçu en un seul fichier).
function logoSrc() {
  const probe = document.createElement('span'); probe.className = 'logo'; probe.style.display = 'none'; document.body.append(probe);
  const m = getComputedStyle(probe).backgroundImage.match(/url\(["']?(.*?)["']?\)$/); probe.remove();
  return m ? m[1] : 'assets/logo.png';
}
