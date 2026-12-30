// Projection des exercices du manuel au TNI, exactement comme « En classe » : a), b), c) côte à côte, la consigne au-dessus ; la correction s'affiche
// à la demande, ou à la fin du chrono si on le choisit. Exercice / réponse, jamais la méthode.
// Espace = correction, puis exercice suivant · C = correction · M = représentation · P = pause du chrono · + − = 5 s · 1 2 3 = exercice actif ·
// Z = agrandir · ← → = exercice précédent, suivant · F = plein écran · Échap = quitter. Aucun défilement, texte ≥ 16 px.
import { PLUS, md, curs, questionsDe, versionsQuestion, tenir } from '../particularites.js';
import { appui, TOUS, GRAND } from './classe.js';
import { REGLAGES, TITRE } from '../reglages.js';
import { creerChrono } from './chrono.js';

// questions : a), b), c) sont des questions (bouton « Correction » avant le bouton principal), sinon des exercices.
const QU = !!PLUS.questions, GO = '<button class="btn go" data-a="primary"></button>', CORR = '<button class="btn ghost" data-a="corr" title="Montrer ou cacher la correction (C)"></button>';
export function projeter(ctx, list, chapDe, cfg, onQuit) {
  const app = document.getElementById('app'), S = { i: 0, actif: 0, corr: false, dessin: false, zoom: false, raf: 0 }; let I = [];
  const $ = (s) => app.querySelector(s), bx = (k) => document.getElementById(`tb${k}`), col = (k) => app.querySelector(`.pcol[data-col="${k}"]`), seul = () => I.length === 1;
  const chrono = creerChrono(cfg, { montrer: () => { S.corr = true; etat(); }, maj: () => refit() });
  /** Outils de l'appli (instruments de géométrie…), s'il y en a. */
  const G = PLUS.outilsTableau?.({ col, bx, actif: () => S.actif, nb: () => I.length, refit: () => refit() });
  const versions = (k) => versionsQuestion(I[k], { ex: list[S.i], chapitre: chapDe(list[S.i]), corrige: S.corr, dessin: S.dessin });
  const ajuste = () => { G?.avant(); I.forEach((_, k) => { const b = bx(k); if (b?.offsetParent) tenir(b, versions(k)); }); G?.apres(); };
  const refit = () => { cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(ajuste); };
  function ecran() {
    const ex = list[S.i], der = S.i === list.length - 1; I = questionsDe(ex, chapDe(ex)); S.actif = 0; S.corr = S.dessin = false; G?.nouvelEcran(); const lib = (x) => (QU ? `${x.lettre})` : x.lettre);
    app.innerHTML = `<div class="flash ptni pmulti rtni ctni pman n${I.length}${S.zoom && !seul() ? ' zoom' : ''}">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion"><b>${ex.n}</b>${REGLAGES.nom}</span><span class="pcons">${curs(md(chapDe(ex).consigne))}</span>${chrono.horloge()}<span class="fcount">${S.i + 1} / ${list.length}</span></div>${chrono.bande()}
      ${PLUS.commun?.(ex, false) ? '<div class="pdroite" id="pdroite"></div>' : ''}<div class="pcols">${I.map((x, k) => `<section class="pcol" data-col="${k}" aria-label="Exercice ${ex.n} ${x.lettre}">${x.lettre ? `<p class="pclab"><b>${lib(x)}</b></p>` : ''}<div class="tbox" id="tb${k}"><div class="tin2"></div></div></section>`).join('')}</div>${G ? `
      ${G.barre()}` : ''}
      <footer class="fctrl">${seul() ? '' : I.map((x, k) => `<button class="btn ghost colbtn" data-col="${k}" title="${QU ? 'Question' : 'Exercice'} ${x.lettre} (${k + 1})">${x.lettre}</button>`).join('')}
        <button class="btn ghost" data-a="prev" ${S.i ? '' : 'disabled'} title="Exercice précédent (←)">◀</button>${chrono.boutons()}${G ? `
        ${G.boutons}` : ''}
        ${QU ? CORR + GO : GO + CORR}${PLUS.representation ? '\n        <button class="btn ghost" data-a="dessin" title="Montrer ou cacher la représentation (M)">Représentation</button>' : ''}
        <button class="btn ghost" data-a="next" ${der ? 'disabled' : ''} title="Exercice suivant (→)">▶</button>
        ${seul() ? '' : '<button class="btn ghost" data-a="zoom" title="Agrandir (Z)" aria-label="Agrandir"></button>'}
        <button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button><button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕</button></footer></div>`;
    I.forEach((_, k) => col(k).addEventListener('pointerdown', () => active(k)));
    (G?.appui ?? appui)(app.querySelector('.fctrl'), (b) => (b.dataset.a ? agir(b.dataset.a) : active(Number(b.dataset.col))), '[data-a], [data-col]'); G?.brancher(app);
    globalThis.__pman = { S, list, get I() { return I; }, agir, ajuste, chrono, O: G?.O, va: (i) => { S.i = i; ecran(); } }; etat(); chrono.lancer();
  }
  function etat() {
    const der = S.i === list.length - 1; if (S.corr) chrono.arreter(); else S.dessin = false;
    marque(); app.querySelectorAll('.pcol').forEach((c) => c.classList.toggle('corrige', S.corr));
    I.forEach((_, k) => { const b = bx(k); if (b) b.innerHTML = '<div class="tin2"></div>'; });
    const dr = document.getElementById('pdroite'); if (dr) dr.innerHTML = PLUS.commun(list[S.i], S.corr);
    $('[data-a="primary"]').innerHTML = `${S.corr ? (der ? 'Terminer' : 'Exercice suivant →') : 'Correction'} <kbd>Espace</kbd>`;
    $('[data-a="corr"]').textContent = 'Masquer la correction'; $('[data-a="corr"]').hidden = !S.corr; const d = $('[data-a="dessin"]'); if (d) { d.hidden = !S.corr; d.setAttribute('aria-pressed', S.dessin); }
    const z = $('[data-a="zoom"]'); if (z) z.innerHTML = S.zoom ? TOUS : GRAND; refit();
  }
  const marque = () => app.querySelectorAll('.pcol, .colbtn').forEach((c) => c.classList.toggle('on', (QU || !seul()) && Number(c.dataset.col) === S.actif));
  function active(k) { if (k >= I.length || S.actif === k) return; S.actif = k; marque(); G?.maj(); refit(); }
  function agir(a) {
    if (chrono.agir(a) || G?.agir(a, S.actif)) return;
    if (a === 'primary') { if (!S.corr) { S.corr = true; etat(); } else if (S.i < list.length - 1) { S.i++; ecran(); } else quitter(); }
    else if (a === 'corr') { S.corr = !S.corr; etat(); } else if (a === 'dessin') { if (S.corr && PLUS.representation) { S.dessin = !S.dessin; etat(); } }
    else if (a === 'next') { if (S.i < list.length - 1) { S.i++; ecran(); } } else if (a === 'prev') { if (S.i) { S.i--; ecran(); } }
    else if (a === 'zoom') { if (!seul()) { S.zoom = !S.zoom; $('.ctni').classList.toggle('zoom', S.zoom); etat(); } }
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); } else if (a === 'quit') quitter();
  }
  function touche(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
    if (e.target?.tagName === 'BUTTON' && k === 'Enter') return;
    const A = { ...chrono.touches, ...G?.touches, ' ': 'primary', Enter: 'primary', c: 'corr', ...(PLUS.representation ? { m: 'dessin' } : {}), z: 'zoom', f: 'fs', ArrowRight: 'next', PageDown: 'next', ArrowLeft: 'prev', PageUp: 'prev' }[k.length === 1 ? k.toLowerCase() : k];
    if (A) { e.preventDefault(); if (e.target?.tagName === 'BUTTON') e.target.blur(); agir(A); } else if (/^[1-8]$/.test(k)) active(Number(k) - 1); else if (k === 'Escape' && !document.fullscreenElement && !G?.echap()) quitter();
  }
  function nettoie() { chrono.arreter(); cancelAnimationFrame(S.raf); document.removeEventListener('keydown', touche); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  function quitter() { nettoie(); onQuit(); }
  document.addEventListener('keydown', touche); window.addEventListener('resize', refit); ctx.mount({ destroy: nettoie });
  document.body.classList.add('tni-play'); document.title = `Exercices du manuel · ${TITRE}`; ecran(); document.fonts?.ready.then(refit);
}
