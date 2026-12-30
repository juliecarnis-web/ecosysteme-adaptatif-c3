// Famille « ateliers » : espace enseignant (#prof), protégé par mot de passe :
//   • le manuel d'exercices complet (PDF) ; • les exercices du manuel, avec leur correction ; sélection « 00, 13, 25 », « 20-25 », « ch1 » ;
//   • la projection au TNI (ateliers/projmanuel.js) ; • la fiche A4 à imprimer, SANS correction ;
//   • la banque d'exercices (BEX) : A4 paysage, un exercice par feuille, correction cursive sur Seyès au verso (dessinée par l'appli).
// Le contenu (prive/) est chiffré par `npm run chiffrer` dans public/prof/ ; il ne se lit qu'avec le mot de passe.
import { resume, lock, unlocked, readJson, remembered } from './coffre.js';
import { pageConnexion, boutonsManuel } from './connexion.js';
import { framed, BLOCKED, MM, orienterPage, pagesBlanches, boutonImprimer } from './impression.js';
import * as store from './store.js';
import { PLUS, esc, typo, md, dessin, chapOf, parseSelection, apercu, articleHtml, rectoHtml, ajusterRecto, verso } from './particularites.js';
import { setMeasure } from './ateliers/seyes.js';
import { REGLAGES, TITRE } from './reglages.js';
import { CLASSE } from './content/classe.js';
import { NOTIONS, byId } from './content/notions.js';
import { QCM, buildQ } from './content/qcm.js';
import { rubriqueQcm, brancherQcm, creerBanque } from './fiche-qcm.js';
import { projeter } from './ateliers/projmanuel.js';
import { chronoReglages, brancherChrono } from './ateliers/chrono.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let DATA = null; // { CHAPITRES, EXERCICES } une fois déchiffré
const chap = (ex) => DATA.CHAPITRES[chapOf(ex.n)];

export async function mountProf(ctx) {
  ctx.mount(null);
  if (!unlocked()) await resume();
  if (!unlocked()) { loginView(ctx); return; }
  if (!DATA) {
    ctx.setView('<h1>Espace enseignant</h1><p class="lead">Ouverture du coffre…</p>', { title: 'Espace enseignant' });
    try { DATA = await readJson('exos.bin'); } catch { lock(); loginView(ctx, 'Le contenu n’a pas pu être ouvert. Relancez « npm run chiffrer », puis reconnectez-vous.'); return; }
  }
  homeView(ctx);
}

function loginView(ctx, msg = '') {
  pageConnexion(ctx, {
    msg, suite: () => mountProf(ctx),
    intro: 'Le manuel d’exercices, les exercices à projeter avec leur correction, et vos fiches à imprimer.',
  });
}

/** Questions des QCM, pour les fiches à imprimer. Avec la même graine, les mêmes nombres. */
const propQcm = (c) => (typeof c === 'object' ? `<span class="qrep">${dessin(c)}</span>` : md(c));
const banqueQcm = () => creerBanque(NOTIONS, QCM, (it, graine) => {
  const Q = buildQ(it, graine);
  return { q: md(Q.q), choix: Q.choix.map(propQcm), why: md(Q.why), texte: Q.texte ? Q.texte.map((t) => `<p>${md(t)}</p>`).join('') : '', fig: Q.fig ? dessin(Q.fig) : '' };
}, { clef: (n) => n.n, titre: (n) => typo(esc(n.short)) });

function homeView(ctx) {
  ctx.mount(null);
  const all = DATA.EXERCICES; globalThis.__profExos = () => DATA?.EXERCICES || []; // pour les tests du navigateur
  const cfg = { sel: [], order: 'sel', layout: 'suite', lines: false, time: 0, auto: false, son: true, ...store.getPref('profCfg', {}) };
  cfg.sel = cfg.sel.filter((n) => all.some((e) => e.n === n)); if (!['suite', 'page', 'bex'].includes(cfg.layout)) cfg.layout = 'suite';
  const save = () => store.setPref('profCfg', cfg);
  const chaps = Object.keys(DATA.CHAPITRES).sort((a, b) => a - b);
  const ordered = () => (cfg.order === 'num' ? [...cfg.sel].sort((a, b) => a - b) : cfg.sel);
  const manuelOk = globalThis.__PROF ? !!globalThis.__PROF['manuel.bin'] : true;

  ctx.setView(`<h1>Espace enseignant</h1>
    <div class="actions ptop"><span class="vnote">${all.length} exercices du manuel avec leur correction (chapitres ${chaps[0]} à ${chaps.at(-1)}).</span><span class="spacer"></span>${remembered() ? '<span class="vnote">Connectée sur cet ordinateur.</span>' : ''}<button class="btn ghost" id="plock" title="Verrouiller (et oublier le mot de passe sur cet ordinateur)">🔒 Verrouiller</button></div>
    <section class="panel"><h2>Le manuel d’exercices</h2>
      ${manuelOk ? `<p>Le manuel complet, en PDF.</p><div class="actions"><button class="btn" id="pman">📖 Ouvrir dans un nouvel onglet</button><button class="btn ghost" id="pdl">⬇ Télécharger</button><span class="vnote" id="pmanmsg" aria-live="polite"></span></div>`
        : '<p class="vnote">Le manuel complet n’est pas inclus dans l’aperçu (fichier trop lourd) ; il est bien disponible sur le site.</p>'}
    </section>
    <section class="panel"><h2>Choisir des exercices</h2>
      <p class="vnote">Tapez des numéros, des plages ou des chapitres : « 00, 13, 25 », « 20-25 », « ch1 ». Ou cliquez dans la liste.</p>
      <form class="psel" id="psel"><label class="sr-only" for="pnums">Numéros des exercices</label><input id="pnums" placeholder="00, 13, 25" autocomplete="off"><button class="btn" type="submit">Ajouter</button><span class="vnote" id="punk" aria-live="polite"></span></form>
      <div class="pchaps">${chaps.map((c) => { const exs = all.filter((e) => chapOf(e.n) === c); return `<div class="pchap"><div class="pchap-h"><b>Chapitre ${c}</b> ${typo(esc(DATA.CHAPITRES[c].titre))}
        <button type="button" class="chip" data-chap="${c}">Tout le chapitre</button></div>
        <div class="chips">${exs.map((e) => `<button type="button" class="chip pex" data-n="${e.n}" aria-pressed="false" title="Exercice ${e.n} : ${apercu(e)}"><b>${e.n}</b></button>`).join('')}</div></div>`; }).join('')}</div>
    </section>
    <section class="panel" aria-labelledby="pcart-h"><h2 id="pcart-h">Ma sélection</h2>
      <ol class="pcart" id="pcart"></ol>
      <div class="field"><span class="lab">Ordre</span><div class="chips"><button type="button" class="chip" data-g="order" data-v="sel">Ordre de ma sélection</button><button type="button" class="chip" data-g="order" data-v="num">Ordre des numéros</button></div></div>
      <div id="ptps">${chronoReglages(cfg, 'projection, par exercice')}</div>
      <div class="actions"><button class="btn big" id="pplay">▶ Projeter au TNI</button><button class="btn ghost" id="pprint">🖨 Préparer le PDF</button><button class="btn ghost" id="pclear">Tout retirer</button></div>${CLASSE.aideProjection ? `
      <p class="vnote">${CLASSE.aideProjection}</p>` : ''}
    </section>${rubriqueQcm()}`, { title: 'Espace enseignant' });

  function refresh() {
    $$('.pex').forEach((b) => b.setAttribute('aria-pressed', String(cfg.sel.includes(b.dataset.n))));
    $$('[data-g="order"]').forEach((b) => b.setAttribute('aria-pressed', String(cfg.order === b.dataset.v)));
    const list = ordered();
    $('#pcart').innerHTML = list.length ? list.map((n) => { const e = all.find((x) => x.n === n); return `<li><b>${n}</b> <span>${esc(chap(e).titre)} · ${apercu(e)}</span> <button type="button" class="pdel" data-del="${n}" aria-label="Retirer l’exercice ${n}">✕</button></li>`; }).join('') : '<li class="vnote">Aucun exercice choisi.</li>';
    $$('#pcart [data-del]').forEach((b) => b.addEventListener('click', () => { cfg.sel = cfg.sel.filter((x) => x !== b.dataset.del); save(); refresh(); }));
    $('#pplay').disabled = $('#pprint').disabled = !list.length;
  }
  brancherChrono($('#ptps'), cfg, save);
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
  $('#pplay').addEventListener('click', () => projeter(ctx, ordered().map((n) => all.find((e) => e.n === n)), chap, cfg, () => homeView(ctx)));
  $('#pprint').addEventListener('click', () => printView(ctx, ordered().map((n) => all.find((e) => e.n === n)), cfg, save));
  boutonsManuel();
  brancherQcm(ctx, banqueQcm(), () => homeView(ctx));
  refresh();
}

// ───────────────────────── Fiche prête à imprimer (SANS correction) ─────────────────────────
/** Titre écrit en rouge en haut du verso : « {Matière} : {titre de la leçon} ({n°}) ». */
export const titreCahier = (ex) => `${REGLAGES.nom} : ${byId[chapOf(ex.n)].lecon} (${ex.n})`;
// Recto : l'énoncé le plus grand possible (jamais sous 14 pt), puis les cadres de travail s'il reste de la place (réglé par l'appli).
function fitRecto(root) {
  const over = [];
  root.querySelectorAll('.brecto').forEach((r) => {
    const box = r.querySelector('.bbody'), work = r.querySelector('.bwork'), { z, ok } = ajusterRecto(r, box, work);
    r.dataset.z = String(z); r.dataset.work = String(!!work && !work.hidden); if (!ok()) over.push(r.dataset.n);
  });
  return over;
}

export function printView(ctx, list, cfg, save) {
  const today = new Date().toLocaleDateString('fr-FR'), bex = cfg.layout === 'bex', corr = !bex && !!cfg.corr, page = corr || cfg.layout === 'page';
  const exHtml = (ex) => articleHtml(ex, chap(ex), cfg.lines);
  const logo = '<img class="logo-img" src="assets/logo.png" alt="" width="54" height="40">';
  const bexRecto = (ex) => `<section class="bsheet brecto ${PLUS.fiche}" data-n="${ex.n}"><header class="btop">${logo}<b>${TITRE}</b><span class="bsub">Banque d’exercices · ${typo(esc(chap(ex).titre))}</span><span class="bnum">${ex.n}</span></header>
      <div class="bbody"><div class="bex-en">${rectoHtml(ex, chap(ex))}</div>${cfg.lines ? '<div class="bwork" aria-hidden="true">' + PLUS.cadres.map((c) => `<div class="xz"><span>${c}</span></div>`).join('') + '</div>' : ''}</div></section>`;
  let cv = null;
  const calculVerso = (ex) => {
    if (!cv) { cv = document.createElement('canvas').getContext('2d'); setMeasure((t, fs) => { cv.font = '300 100px "Playwrite FR Moderne"'; return (cv.measureText(t).width / 100) * fs; }); }
    const v = verso(ex, chap(ex), titreCahier(ex));
    return v;
  };
  const enteteVerso = (ex) => `<header class="btop"><span class="bsub">Correction de l’exercice</span><span class="bnum">${ex.n}</span><span class="bch">${typo(esc(chap(ex).titre))}</span></header>`;
  const dessinVerso = (ex) => `${enteteVerso(ex)}<div class="bseyes">${calculVerso(ex).svg}</div>`;
  const bexVerso = (ex) => {
    const v = calculVerso(ex);
    return `<section class="bsheet bverso xverso" data-c="${ex.n}" data-z="${v.z}" data-over="${v.over}"><header class="btop"><span class="bsub">Correction de l’exercice</span><span class="bnum">${ex.n}</span><span class="bch">${typo(esc(chap(ex).titre))}</span></header><div class="bseyes">${v.svg}</div></section>`;
  };
  const tete = `<header class="xtop">${logo}<div><b>${TITRE}</b><span>Exercices du manuel</span></div><div class="xname">Prénom : ____________________ &nbsp; Date : ____________</div></header>`;
  const corrPage = (ex) => `<section class="xsheet xbreak xverso corrpage" data-c="${ex.n}">${dessinVerso(ex)}</section>`;
  const corps = bex ? list.map((ex) => bexRecto(ex) + bexVerso(ex)).join('') : `${corr ? list.map((ex, k) => `<section class="xsheet${k ? ' xbreak' : ''}">${tete}${exHtml(ex)}</section>${corrPage(ex)}`).join('') : `<section class="xsheet">${tete}${list.map(exHtml).join('')}</section>`}<p class="xfoot">${TITRE} · ${today}</p>`;
  ctx.mount(null);
  ctx.setView(`<div class="no-print pbar"><h1>Aperçu avant impression</h1>
      <p class="lead">${list.length} exercice${list.length > 1 ? 's' : ''} : ${list.map((e) => e.n).join(', ')}. ${bex || corr ? 'Correction au verso.' : '<b>Sans correction.</b>'}${PLUS.tailleReelle ? ' Figures en taille réelle.' : ''}</p>
      <div class="field"><span class="lab">Mise en page</span><div class="chips">${[['suite', 'Fiche A4 portrait : à la suite (sans couper un exercice)'], ['page', 'Fiche A4 portrait : un exercice par page'], ['bex', 'Banque d’exercices (BEX) : A4 paysage, correction au verso']].map(([v, l]) => `<button type="button" class="chip" data-g="layout" data-v="${v}" aria-pressed="${(corr ? 'page' : cfg.layout) === v}"${corr && v === 'suite' ? ' disabled' : ''}>${l}</button>`).join('')}</div></div>
      <label class="switch"><input type="checkbox" id="xlines" ${cfg.lines ? 'checked' : ''}> ${bex ? `${PLUS.cadres.length > 1 ? 'Cadres' : 'Cadre'} ${PLUS.cadres.map((c) => `« ${c} »`).join(' et ')} (dans la place qui reste au recto)` : 'Lignes pour répondre sur la fiche'}</label>
      ${bex ? '' : `<label class="switch"><input type="checkbox" id="xcorr" ${corr ? 'checked' : ''}> Ajouter la correction au verso (sur la page qui suit chaque exercice)</label>`}
      ${bex ? `<p class="vnote"><b>Banque d’exercices</b> : chaque exercice ${PLUS.bexEnGrand ? 'en grand ' : ''}sur une page A4 paysage ; au verso, ce que l’élève écrit dans son cahier, en cursive bleue sur papier Seyès : ${PLUS.versoContient}. Imprimez en <b>recto verso, retournement sur le bord court</b>, orientation « Paysage ».</p><p class="xmsg" id="xover" hidden></p>` : ''}
      ${CLASSE.imprimer ? `<p class="xmsg xcent">${CLASSE.imprimer}</p>\n      <p class="xmsg" id="xtrop" hidden></p>` : ''}
      <div class="actions"><button class="btn big" id="xprint">🖨 Imprimer / Enregistrer en PDF</button><button class="btn ghost" id="xback">← Retour</button></div>
      <p class="vnote">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » comme imprimante pour obtenir le fichier.</p>
      <p class="xmsg" id="xmsg" role="alert"${framed() ? '' : ' hidden'}>${framed() ? BLOCKED : ''}</p></div>
    <div class="xpaper${bex && !PLUS.ficheBex ? '' : ` ${PLUS.fiche}`}${bex ? ' bex' : page ? ' perpage' : ''}" id="xpaper">${corps}</div>`, { title: 'Impression' });
  document.body.classList.toggle('print-bex', bex);
  document.body.classList.add('printing');
  const pageNormale = orienterPage(bex, PLUS.margesFiche);
  const paper = $('#xpaper');
  if (CLASSE.imprimer) {
    const trop = PLUS.tailleReelle?.(paper) ?? []; // figures trop larges pour la feuille
    paper.dataset.trop = JSON.stringify(trop); $('#xtrop').hidden = !trop.length; $('#xtrop').textContent = trop.length ? `Attention : la figure de l’exercice ${trop.join(', ')} est plus large que la feuille ; elle sera réduite à l’impression.` : '';
  }
  const re = () => { const y = window.scrollY; printView(ctx, list, cfg, save); window.scrollTo(0, y); };
  $$('[data-g="layout"]').forEach((b) => b.addEventListener('click', () => { cfg.layout = b.dataset.v; save(); re(); }));
  $('#xlines').addEventListener('change', (e) => { cfg.lines = e.target.checked; save(); re(); });
  $('#xcorr')?.addEventListener('change', (e) => { cfg.corr = e.target.checked; save(); re(); });
  let stop = () => {};
  if (bex) {
    const layout = () => {
      paper.style.zoom = ''; const rc = fitRecto(paper), v = $$('.bverso[data-over="true"]', paper).map((x) => x.dataset.c); paper.dataset.over = JSON.stringify({ recto: rc, verso: v });
      const L = [...rc.map((n) => `le recto de l’exercice ${n} déborde`), ...v.map((n) => `la correction de l’exercice ${n} ne tient pas sur le verso, même à la taille réelle du cahier (×1) : il faut un texte plus court`)]; $('#xover').hidden = !L.length; $('#xover').textContent = L.length ? `Attention : ${L.join(' ; ')}.` : '';
      const w = 297 * MM + 24; paper.style.zoom = innerWidth < w ? String(Math.max(0.3, (innerWidth - 24) / w)) : ''; paper.dataset.ready = '1';
    };
    layout();
    // La cursive change la largeur du texte : versos recalculés quand les polices sont prêtes.
    Promise.all([document.fonts?.load('300 20px "Playwrite FR Moderne"'), document.fonts?.ready]).then(() => { if (!paper.isConnected) return; $$('.bverso', paper).forEach((v) => { v.outerHTML = bexVerso(list.find((e) => e.n === v.dataset.c)); }); layout(); paper.dataset.polices = '1'; });
    const avant = () => { paper.style.zoom = ''; }; window.addEventListener('beforeprint', avant); window.addEventListener('afterprint', layout); window.addEventListener('resize', layout);
    stop = () => { window.removeEventListener('beforeprint', avant); window.removeEventListener('afterprint', layout); window.removeEventListener('resize', layout); };
  }
  if (corr) { const p = () => paper.isConnected && pagesBlanches(paper); requestAnimationFrame(p); document.fonts?.ready.then(p); paper.querySelectorAll('img').forEach((im) => im.decode?.().then(p, () => {})); }
  if (corr) document.fonts?.load('300 20px "Playwrite FR Moderne"').then(() => { if (paper.isConnected) $$('.corrpage', paper).forEach((v) => { v.innerHTML = dessinVerso(list.find((e) => e.n === v.dataset.c)); }); });
  boutonImprimer();
  const leave = () => { stop(); document.body.classList.remove('printing', 'print-bex'); pageNormale(); };
  $('#xback').addEventListener('click', () => { leave(); homeView(ctx); });
  ctx.mount({ destroy: leave });
}
