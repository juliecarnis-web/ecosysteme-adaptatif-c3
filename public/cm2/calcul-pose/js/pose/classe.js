// En classe (TNI). Deux activités :
//  • Calculs posés : 1, 2 ou 3 calculs projetés ENSEMBLE, chacun avec ses propres réglages (opération, niveau,
//    champ numérique, nombres…) : on peut différencier (même opération, niveaux 1-2-3 ; champs croissants ;
//    opérations différentes). L'enseignante écrit au clavier, ou l'élève au tableau avec le pavé numérique.
//  • QCM de révision (qcmtni.js).
// Touches (calculs) : chiffres, virgule, flèches = écrire dans le calcul actif (clic pour changer de calcul) ·
// Entrée = vérifier · Espace = correction de tous les calculs, puis écran suivant · C = correction · P = étape
// suivante (calcul actif) · I = indice · Page préc./suiv. = écran précédent/suivant · R = vidéos · F = plein écran · Échap = quitter.
import { series, feasible, bornLabel } from './gen.js';
import { mountGrid, wirePad, gridHtml } from './grid.js';
import { calcText, layoutFor } from './train.js';
import { normalize, ajuste, wireSettings } from './settings.js';
import { layoutSub } from './layout.js';
import * as store from '../store.js';
import { TITRE } from '../reglages.js';
import { RESSOURCES, NOTIONS_OF_OP, resLink, resGroupsHtml } from '../content/ressources.js';
import { NOTIONS } from '../content/notions.js';
import { qcmNotions, qcmQuestions, wireQcmSetup, playQcm } from './qcmtni.js';
import { choix as chip, typeActivite, ecranClasse, cartesNotions, onglets } from '../ecran-classe.js';

const OPNAME = { add: 'Addition', sub: 'Soustraction', mul: 'Multiplication', div: 'Division' };
const OPERATIONS = [['add', '+'], ['sub', '−'], ['mul', '×'], ['div', '÷']].map(([id, n]) => ({ id, n, titre: OPNAME[id] }));
const ABC = 'ABC';
const typeLabel = (c) => (c.op === 'div' ? (c.divMode === 'decimal' ? 'décimale' : 'avec reste') : c.types.map((t) => ({ int: 'entiers', dec: 'décimaux', mix: 'entiers et décimaux' }[t])).join(' / '));
const colSummary = (c) => `${OPNAME[c.op]} · niveau ${c.level} · ${bornLabel(c.exp)} · ${typeLabel(c)}${c.op === 'sub' ? ` · ${c.subMethod === 'ecart' ? 'écart constant' : 'cassage'}` : ''}${c.op === 'mul' ? ` · × ${c.mulDigits} chiffre${c.mulDigits > 1 ? 's' : ''}` : ''}`;

// Pavé numérique en une rangée (sous les calculs, ne cache rien)
const PAD_ROW = `<div class="pad padrow" role="group" aria-label="Pavé numérique">
  ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((k) => `<button type="button" data-k="${k}">${k}</button>`).join('')}
  <button type="button" data-k="," aria-label="virgule">,</button><button type="button" data-k="Backspace" aria-label="Effacer">⌫</button>
  <button type="button" data-k="ArrowLeft" aria-label="Case à gauche">←</button><button type="button" data-k="ArrowUp" aria-label="Case au-dessus">↑</button><button type="button" data-k="ArrowDown" aria-label="Case en dessous">↓</button><button type="button" data-k="ArrowRight" aria-label="Case à droite">→</button>
  <button type="button" data-k="Next" aria-label="Case suivante dans le calcul">⤻</button></div>`;

function loadState() {
  const saved = store.getPref('classeCols', null);
  const first = normalize(store.getPref('classePose', {}));
  const cols = Array.isArray(saved) && saved.length === 3 ? saved.map(normalize) : [first, normalize({ ...first, level: 2 }), normalize({ ...first, level: 3 })];
  return { n: store.getPref('classeN', 1), cols, tab: 0, count: store.getPref('classeCount', 5), pad: store.getPref('classePad', true) };
}

export function mountClasse(ctx) {
  const { setView, mount } = ctx;
  mount(null);
  const st = loadState();
  const qst = { ids: ['0'], count: 8, ...store.getPref('classeQcm', {}) };
  const mode = store.getPref('classeMode', 'pose');
  const save = () => { store.setPref('classeCols', st.cols); store.setPref('classeN', st.n); store.setPref('classeCount', st.count); store.setPref('classePad', st.pad); store.setPref('classePose', st.cols[0]); };
  const keys = mode === 'qcm'
    ? '<b>Espace</b> montrer la réponse puis question suivante · <b>← →</b> question précédente/suivante · <b>F</b> plein écran · <b>Échap</b> quitter.'
    : 'Clic (ou A, B, C en bas) pour choisir le calcul où l’on écrit · chiffres, virgule et flèches pour écrire · <b>Entrée</b> vérifier · <b>Espace</b> correction de tous les calculs, puis écran suivant · <b>C</b> correction · <b>P</b> étape suivante · <b>I</b> indice · <b>Page préc./suiv.</b> écran précédent/suivant · <b>R</b> vidéos · <b>F</b> plein écran · <b>Échap</b> quitter.';
  setView(ecranClasse({
    intro: mode === 'qcm' ? 'Projette un QCM de révision : les élèves répondent sur l’ardoise par une lettre.' : 'Projette 1, 2 ou 3 calculs posés en même temps, avec des réglages différents pour chacun : tu différencies selon les élèves.',
    aide: keys,
    ressources: `<div class="panel res-panel"><h2>Ressources complémentaires</h2><p class="vnote">Les vidéos de ton manuel, par notion (nouvel onglet). Pendant la séance de calculs posés : bouton 🎬 ou touche R.</p>${resGroupsHtml(NOTIONS)}</div>`,
  }), { title: 'En classe' });
  const zone = document.querySelector('.clreg'), notions = document.getElementById('notions'), go = document.getElementById('go'), panel = document.getElementById('cfg');
  const type = typeActivite([['pose', 'Calculs posés'], ['qcm', 'QCM de révision']], mode, 'data-mode');
  const changer = () => panel.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { const y = window.scrollY; store.setPref('classeMode', b.dataset.mode); mountClasse(ctx); window.scrollTo(0, y); document.querySelector(`[data-mode="${b.dataset.mode}"]`)?.focus({ preventScroll: true }); }));
  if (mode === 'qcm') {
    notions.innerHTML = qcmNotions(qst);
    panel.innerHTML = `<h2>2. Réglages</h2>${type}${qcmQuestions(qst)}`;
    changer();
    const upd = () => { go.disabled = !qst.ids.length; };
    wireQcmSetup(zone, qst, upd); upd();
    go.addEventListener('click', () => playQcm(ctx, qst, () => mountClasse(ctx)));
    return;
  }
  const allOk = () => st.cols.slice(0, st.n).every((c) => feasible(c));
  function drawPanel() {
    const y = window.scrollY, cols = st.cols.slice(0, st.n);
    panel.innerHTML = `<h2>2. Réglages</h2>${type}
      <div class="field"><span class="lab">Calculs à l’écran en même temps</span><div class="chips">${[1, 2, 3].map((v) => chip('data-n', v, v === 1 ? '1 calcul' : `${v} calculs`, st.n === v)).join('')}</div></div>
      ${st.n > 1 ? `<div class="field"><span class="lab">Différencier en un clic <small>(à partir du calcul A)</small></span><div class="chips">
        <button type="button" class="chip" data-preset="levels">Même opération, niveaux 1 · 2 · 3</button>
        <button type="button" class="chip" data-preset="exp">Même opération, champs numériques croissants</button>
        <button type="button" class="chip" data-preset="ops">Opérations différentes (+ · − · ×)</button></div></div><p class="lab">Réglages du calcul ${ABC[st.tab]}</p>` : ''}
      <div id="sets" class="${st.n > 1 ? 'colsets' : ''}"></div>
      <div class="field"><span class="lab">Nombre d’écrans</span><div class="chips">${[3, 5, 8, 10].map((v) => chip('data-cnt', v, String(v), st.count === v)).join('')}</div></div>
      <label class="switch"><input type="checkbox" id="padq" ${st.pad ? 'checked' : ''}> Pavé numérique sous les calculs (élève au tableau)</label>`;
    changer();
    const colState = { cfg: st.cols[st.tab], operation: false };
    wireSettings(panel.querySelector('#sets'), colState, () => { st.cols[st.tab] = colState.cfg; save(); refreshTabs(); go.disabled = !allOk(); });
    notions.innerHTML = `${onglets(cols, st.tab, colSummary)}${st.n > 1 ? `<p class="vnote">Opération du calcul ${ABC[st.tab]} :</p>` : ''}${cartesNotions(OPERATIONS, st.cols[st.tab].op, 'data-op')}`;
    notions.querySelectorAll('[data-op]').forEach((b) => b.addEventListener('click', () => { st.cols[st.tab] = ajuste({ ...st.cols[st.tab], op: b.dataset.op }); save(); drawPanel(); zone.querySelector(`[data-op="${b.dataset.op}"]`)?.focus({ preventScroll: true }); }));
    notions.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { st.tab = Number(b.dataset.tab); drawPanel(); }));
    refreshTabs();
    panel.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => { st.n = Number(b.dataset.n); st.tab = Math.min(st.tab, st.n - 1); save(); drawPanel(); }));
    panel.querySelectorAll('[data-cnt]').forEach((b) => b.addEventListener('click', () => { st.count = Number(b.dataset.cnt); save(); drawPanel(); }));
    panel.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => { preset(b.dataset.preset); save(); drawPanel(); }));
    panel.querySelector('#padq').addEventListener('change', (e) => { st.pad = e.target.checked; save(); });
    go.disabled = !allOk(); window.scrollTo(0, y);
  }
  function refreshTabs() {
    notions.querySelectorAll('[data-tab]').forEach((b) => { const c = st.cols[Number(b.dataset.tab)]; b.querySelector('span').textContent = colSummary(c); const em = b.querySelector('em'); if (feasible(c) && em) em.remove(); if (!feasible(c) && !em) b.insertAdjacentHTML('beforeend', '<em>impossible</em>'); });
  }
  // Raccourcis de différenciation : on garde les réglages du calcul A et on fait varier un seul critère ;
  // si une combinaison est impossible, on prend le niveau possible le plus proche.
  function preset(kind) {
    const A = st.cols[0];
    const fix = (c) => { if (feasible(c)) return c; for (const l of [c.level, 2, 1, 3]) if (feasible({ ...c, level: l })) return { ...c, level: l }; return c; };
    if (kind === 'levels') st.cols = [1, 2, 3].map((l) => fix(normalize({ ...A, level: l })));
    if (kind === 'exp') { const e0 = Math.min(A.exp, A.op === 'mul' || A.op === 'div' ? 4 : 7); st.cols = [e0, e0 + 1, e0 + 2].map((e) => fix(normalize({ ...A, exp: Math.min(e, A.op === 'mul' || A.op === 'div' ? 6 : 9) }))); }
    if (kind === 'ops') st.cols = ['add', 'sub', 'mul'].map((op) => fix(normalize({ ...A, op, mulDigits: op === 'mul' ? Math.min(A.mulDigits, 2) : A.mulDigits })));
    st.n = Math.max(st.n, kind ? 3 : st.n); st.tab = 0;
  }
  drawPanel();
  go.addEventListener('click', () => play(ctx, st));
}

function play(ctx, st) {
  const cols = st.cols.slice(0, st.n);
  const lists = cols.map((c) => series(c, st.count));
  const nScreens = Math.min(...lists.map((l) => l.length));
  const S = { i: 0, active: 0, grids: [], corr: [], other: [] };
  const app = document.getElementById('app');
  const ops = () => [...new Set(lists.map((l) => l[S.i].op))];
  function draw() {
    S.grids.forEach((g) => g?.destroy());
    S.grids = []; S.corr = cols.map(() => false); S.other = cols.map(() => false);
    const last = S.i === nScreens - 1;
    app.innerHTML = `<div class="flash pposee pmulti n${cols.length}">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion">${cols.length > 1 ? `${cols.length} calculs` : `${OPNAME[lists[0][S.i].op]} · niveau ${cols[0].level}`}</span><span class="fcount">${S.i + 1} / ${nScreens}</span></div>
      <div class="pcols">${cols.map((c, k) => `<section class="pcol${k === S.active ? ' on' : ''}" data-col="${k}" aria-label="Calcul ${ABC[k]}">
        ${cols.length > 1 ? `<p class="pclab"><b>${ABC[k]}</b> ${OPNAME[c.op]} · niveau ${c.level} · ${bornLabel(c.exp)}</p>` : ''}
        <div class="pgbox"><div class="gwrap" id="gw${k}" aria-label="${calcText(lists[k][S.i])}"></div></div><div class="pfb" id="fb${k}" aria-live="polite"></div></section>`).join('')}</div>
      ${st.pad ? PAD_ROW : ''}
      <footer class="fctrl">
        ${cols.length > 1 ? cols.map((_, k) => `<button class="btn ghost colbtn${k === S.active ? ' on' : ''}" data-col="${k}" title="Écrire dans le calcul ${ABC[k]}">${ABC[k]}</button>`).join('') : ''}
        <button class="btn ghost" data-a="prev" ${S.i === 0 ? 'disabled' : ''} title="Écran précédent (Page préc.)">◀</button>
        <button class="btn ghost" data-a="ver" title="Vérifier (Entrée)">✓ Vérifier</button>
        <button class="btn ghost" data-a="hint" title="Indice (I)">Indice</button>
        <button class="btn ghost" data-a="step" title="Étape suivante de la correction (P)">Pas à pas</button>
        <button class="btn go" data-a="primary" title="Espace">${last ? 'Correction · fin' : 'Correction · suivant'}</button>
        <button class="btn ghost" data-a="next" ${last ? 'disabled' : ''} title="Écran suivant (Page suiv.)">▶</button>
        <button class="btn ghost" data-a="res" title="Vidéos du manuel (R)">Vidéos</button>
        <button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button>
        <button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕</button>
      </footer></div>
      <dialog class="resdlg" id="resdlg"><h2>Vidéos</h2><ul class="res-list">${RESSOURCES.filter((r) => ops().some((op) => NOTIONS_OF_OP[op].includes(r.notion))).filter((r, k, a) => a.findIndex((x) => x.url === r.url) === k).map(resLink).join('')}</ul><form method="dialog"><button class="btn">Fermer <kbd>Échap</kbd></button></form></dialog>`;
    cols.forEach((c, k) => {
      const gw = document.getElementById(`gw${k}`), box = gw.closest('.pgbox');
      const boxH = () => box.clientHeight - 12; // le calcul occupe toute la place libre de la carte, centré
      S.grids[k] = mountGrid(gw, layoutFor(lists[k][S.i], c), { onEnter: () => act('ver'), min: 26, max: 170, boxH });
      gw.closest('.pcol').addEventListener('pointerdown', () => setActive(k));
    });
    globalThis.__poseGrids = S.grids; globalThis.__poseGrid = S.grids[S.active];
    if (st.pad) wirePad(app.querySelector('.padrow'), () => S.grids[S.active]);
    app.querySelectorAll('.fctrl [data-a]').forEach((b) => b.addEventListener('click', () => act(b.dataset.a)));
    app.querySelectorAll('.fctrl [data-col]').forEach((b) => b.addEventListener('click', () => setActive(Number(b.dataset.col), true)));
    S.grids[S.active].focusFirst();
    requestAnimationFrame(() => S.grids.forEach((g) => g.resize()));
  }
  function setActive(k, focus = false) {
    if (k === S.active && !focus) return;
    S.active = k; globalThis.__poseGrid = S.grids[k];
    app.querySelectorAll('.pcol').forEach((c) => c.classList.toggle('on', Number(c.dataset.col) === k));
    app.querySelectorAll('.fctrl .colbtn').forEach((c) => c.classList.toggle('on', Number(c.dataset.col) === k));
    if (focus) S.grids[k].focusFirst();
  }
  // pendant la correction, le pavé numérique est inutile : on le cache pour laisser la place au calcul
  const fb = (k, html) => {
    document.getElementById(`fb${k}`).innerHTML = html;
    app.querySelector('.pmulti')?.classList.toggle('corrmode', S.corr.some(Boolean));
    requestAnimationFrame(() => S.grids.forEach((g) => g?.resize()));
  };
  // Soustraction : la correction propose aussi l'autre méthode (cassage ↔ écart constant)
  const otherBtn = (k) => (lists[k][S.i].op === 'sub' ? ` <button type="button" class="btn small ghost" data-other="${k}">${S.other[k] ? 'Revenir' : `Voir aussi : ${cols[k].subMethod === 'ecart' ? 'cassage' : 'écart constant'}`}</button>` : '');
  function showCorr(k) {
    S.corr[k] = true; S.grids[k].showSteps(Infinity);
    fb(k, `<div class="fbk ok"><b>Correction.</b> ${S.grids[k].L.answer}${otherBtn(k)}</div>`);
    wireOther(k);
  }
  function wireOther(k) {
    document.querySelector(`[data-other="${k}"]`)?.addEventListener('click', () => {
      S.other[k] = !S.other[k];
      const gw = document.getElementById(`gw${k}`);
      if (S.other[k]) {
        const [a, b] = lists[k][S.i].terms, L2 = layoutSub(a, b, { method: cols[k].subMethod === 'ecart' ? 'cassage' : 'ecart' });
        const cw = gw.querySelector('.pg')?.style.getPropertyValue('--cw') || '48px';
        gw.dataset.keep = gw.innerHTML; gw.innerHTML = gridHtml(L2, { mode: 'static' }); gw.querySelector('.pg').style.setProperty('--cw', cw);
      } else { gw.innerHTML = gw.dataset.keep; }
      fb(k, `<div class="fbk ok"><b>Correction${S.other[k] ? ` (${cols[k].subMethod === 'ecart' ? 'cassage' : 'écart constant'})` : ''}.</b> ${S.grids[k].L.answer}${otherBtn(k)}</div>`);
      wireOther(k);
    });
  }
  function act(a) {
    const k = S.active, g = S.grids[k];
    if (a === 'ver') S.grids.forEach((gg, j) => { if (S.corr[j]) return; const r = gg.check(); fb(j, r.ok ? `<div class="fbk ok"><b>Bravo !</b> ${gg.L.answer}</div>` : '<div class="fbk ko">Erreur dans la case entourée en rouge.</div>'); });
    else if (a === 'hint') { if (S.corr[k]) return; const r = g.check(); fb(k, r.ok ? '<div class="fbk ok">Tout est juste pour l’instant.</div>' : `<div class="fbk step">💡 ${r.hint}</div>`); }
    else if (a === 'step') { S.corr[k] = true; const s = g.stepK < 0 ? g.showSteps(1) : g.stepNext(); fb(k, `<div class="fbk step"><b>Étape ${s.k} / ${s.total}.</b> ${s.say}</div>`); }
    else if (a === 'corr') {
      if (S.corr.every(Boolean) && S.grids.every((gg) => gg.stepK >= gg.L.steps.length)) { S.grids.forEach((gg, j) => { S.corr[j] = false; S.other[j] = false; gg.backToInput(); fb(j, ''); }); return; }
      S.grids.forEach((_, j) => showCorr(j));
    } else if (a === 'primary') {
      if (!S.corr.every(Boolean) || S.grids.some((gg) => gg.stepK < gg.L.steps.length)) return S.grids.forEach((_, j) => showCorr(j));
      if (S.i < nScreens - 1) { S.i++; draw(); } else quit();
    } else if (a === 'next') { if (S.i < nScreens - 1) { S.i++; draw(); } }
    else if (a === 'prev') { if (S.i > 0) { S.i--; draw(); } }
    else if (a === 'res') { const d = document.getElementById('resdlg'); if (d && !d.open) d.showModal(); }
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); }
    else if (a === 'quit') quit();
  }
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.getElementById('resdlg')?.open) return;
    const k = e.key, inGrid = !!e.target.closest?.('.pg');
    if (k === ' ') { e.preventDefault(); act('primary'); }
    else if (k === 'c' || k === 'C') act('corr');
    else if (k === 'p' || k === 'P') act('step');
    else if (k === 'i' || k === 'I') act('hint');
    else if (k === 'r' || k === 'R') act('res');
    else if (k === 'f' || k === 'F') act('fs');
    else if (k === 'PageDown') { e.preventDefault(); act('next'); }
    else if (k === 'PageUp') { e.preventDefault(); act('prev'); }
    else if (k === 'Escape' && !document.fullscreenElement) quit();
    else if (k === 'Enter' && !inGrid) { e.preventDefault(); act('ver'); }
    else if (!inGrid && !S.corr[S.active] && S.grids[S.active]?.key(k)) e.preventDefault();
  }
  let t = 0; const refit = () => { clearTimeout(t); t = setTimeout(() => S.grids.forEach((g) => g?.resize()), 60); };
  function cleanup() { S.grids.forEach((g) => g?.destroy()); document.removeEventListener('keydown', key); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  function quit() { cleanup(); mountClasse(ctx); }
  document.addEventListener('keydown', key);
  window.addEventListener('resize', refit);
  ctx.mount({ destroy: cleanup });
  document.body.classList.add('tni-play');
  document.title = `En classe · ${TITRE}`;
  draw();
}
