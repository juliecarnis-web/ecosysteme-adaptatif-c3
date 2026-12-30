// En classe (TNI) — exercices par chapitre : 1, 2 ou 3 exercices projetés ENSEMBLE,
// chacun avec son chapitre et son niveau (par défaut : même chapitre, niveaux 1 · 2 · 3). Deux façons de projeter :
//   « Au tableau » : on répond dans la carte et on vérifie ; « Énoncé, puis correction » : les élèves cherchent sur l'ardoise ou le cahier.
// Aucun défilement : la carte s'agrandit ou se resserre (texte jamais sous 16 px). Le nom du chapitre n'est JAMAIS affiché pendant la séance.
// Exercice / réponse : la correction s'affiche à la demande, ou à la fin du chrono si on le choisit (chrono.js) ; elle n'écrit que la
// réponse sous l'énoncé, jamais la méthode. Représentation à la demande (M), ou outils de l'appli (PLUS.outilsTableau : instruments de géométrie…). À la fin de la séance : retour aux réglages.
// Touches : Espace = correction de tous, puis écran suivant · C = correction · M = représentation, ou les touches de l'appli · P = pause du chrono · + − = 5 s · I = indice · Entrée = vérifier ·
// 1 2 3 = carte active · Z = agrandir · ← → = écran précédent / suivant · R = vidéos · F = plein écran · Échap = quitter.
import * as store from '../store.js';
import { NOTIONS, byId } from '../content/notions.js';
import { RESSOURCES, resLink, resGroupsHtml } from '../content/ressources.js';
import { GEN, series } from '../gen/index.js';
import { PLUS, md, esc, typo, enonceHtml, champsHtml, monterChamps, verifierChamp, ardoiseHtml, versionsCarte, tenir } from '../particularites.js';
import { REGLAGES, TITRE } from '../reglages.js';
import { chronoReglages, brancherChrono, creerChrono } from './chrono.js';
import { qcmReglages } from './qcmtni.js';
import { choix as chip, typeActivite, ecranClasse, cartesNotions, onglets, niveaux, sectionBonus } from '../ecran-classe.js';

const mot = (t) => (PLUS.motsMasques ? `<span class="lb"> ${t}</span>` : ` ${t}`); // sur un petit écran, le mot peut s'effacer
export const TOUS = `⤡${mot('Tous')}`;
export const GRAND = `⤢${mot('Agrandir')}`;
const ABC = 'ABC', DISPO = NOTIONS.filter((n) => GEN[n.n]);
const nomCh = (ch) => `${byId[ch].n} · ${typo(esc(byId[ch].short))}`;
const DEF = { n: 3, tab: 0, count: 5, mode: 'tableau', time: 0, auto: false, son: true, cols: [1, 2, 3].map((niveau) => ({ ch: PLUS.chapitreClasse ?? DISPO[0].id, niveau })) };

/** Type d'activité, à la même place dans toutes les applis (ecran-classe.js). */
export const ACTIVITES = [['ex', 'Exercices'], ['qcm', 'QCM de révision']];
const bonus = () => sectionBonus((PLUS.bonus ?? []).map((b) => ({ ...b, lien: b.lienClasse ?? `#classe-${b.id}`, texte: b.classe ?? b.texte })), PLUS.phraseBonus?.classe ?? 'À manipuler ensemble, au tableau.');
/** Ressources, au même endroit et sous le même titre que dans les autres applications. */
export const ressources = () => `<div class="panel res-panel"><h2>Ressources complémentaires</h2><p class="vnote">Les vidéos et les sites du manuel, par chapitre (nouvel onglet).</p>${resGroupsHtml(NOTIONS)}</div>`;
export function mountClasse(ctx, { preset = null } = {}) { // preset : chapitre choisi d'avance (#classe?n=…)
  const act = store.getPref('classeAct', 'ex'), a = !preset && act === 'qcm' ? 'qcm' : 'ex';
  const commun = {
    bonus: bonus(), ressources: ressources(), activite: typeActivite(ACTIVITES, a),
    changer: (zone) => zone.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.act === a) return; const y = window.scrollY; store.setPref('classeAct', b.dataset.act); mountClasse(ctx); window.scrollTo(0, y); document.querySelector(`[data-act="${b.dataset.act}"]`)?.focus({ preventScroll: true }); })),
    retour: () => mountClasse(ctx),
  };
  if (a === 'qcm') qcmReglages(ctx, commun); else reglages(ctx, preset, commun);
}

function reglages(ctx, preset, commun) {
  ctx.mount(null);
  const s = store.getPref('classeEx', null), st = s && Array.isArray(s.cols) && s.cols.length === 3 && s.cols.every((c) => GEN[c.ch]) ? { ...structuredClone(DEF), ...s, tab: 0 } : structuredClone(DEF);
  if (preset && GEN[preset]) st.cols.forEach((c) => { c.ch = String(preset); });
  const save = () => store.setPref('classeEx', st);
  ctx.setView(ecranClasse({
    intro: 'Projette 1, 2 ou 3 exercices en même temps, chacun avec son chapitre et son niveau : tu différencies selon les élèves.',
    aide: `<b>Espace</b> correction de tous les exercices, puis écran suivant · <b>C</b> montrer ou cacher la correction ·${PLUS.aideClasse.touche ? ` ${PLUS.aideClasse.touche} ·` : ''} <b>P</b> pause du chrono, <b>+ −</b> 5 secondes · <b>I</b> indice · <b>Entrée</b> vérifier · <b>1 2 3</b> ou clic : exercice actif · <b>Z</b> agrandir · <b>← →</b> écran précédent, suivant · <b>R</b> vidéos · <b>F</b> plein écran · <b>Échap</b> ${PLUS.aideClasse.echap}. Quand une case est en cours de saisie, les touches écrivent dans la case.${PLUS.aideClasse.suite ? ` ${PLUS.aideClasse.suite}` : ''} Le nom du chapitre n’est jamais affiché pendant la séance.`,
    ...commun,
  }), { title: 'En classe' });
  const zone = document.querySelector('.clreg'), notions = document.getElementById('notions'), box = document.getElementById('cfg');
  const dessine = () => {
    const c = st.cols[st.tab], cols = st.cols.slice(0, st.n);
    notions.innerHTML = `${onglets(cols, st.tab, (x) => `${nomCh(x.ch)} · niveau ${x.niveau}`)}${st.n > 1 ? `<p class="vnote">Chapitre de l’exercice ${ABC[st.tab]} :</p>` : ''}${cartesNotions(DISPO.map((x) => ({ id: x.id, n: x.n, titre: typo(esc(x.short)) })), c.ch)}`;
    box.innerHTML = `<h2>2. Réglages</h2>${commun.activite}
      <div class="field"><span class="lab">Exercices à l’écran en même temps</span><div class="chips">${[1, 2, 3].map((v) => chip('data-n', v, v === 1 ? '1 exercice' : `${v} exercices`, st.n === v)).join('')}</div></div>
      ${niveaux(cols, 'Exercice')}
      ${st.n > 1 ? `<div class="field"><span class="lab">Différencier en un clic <small>(à partir de l’exercice A)</small></span><div class="chips">${[['niveaux', 'Même chapitre, niveaux 1 · 2 · 3'], ['meme', 'Même chapitre, même niveau'], ['chapitres', 'Même niveau, chapitres qui se suivent']].map(([k, t]) => `<button type="button" class="chip" data-pre="${k}">${t}</button>`).join('')}</div></div>` : ''}
      <div class="field"><span class="lab">Projection</span><div class="chips">${chip('data-mode', 'tableau', 'Au tableau : on répond et on vérifie', st.mode === 'tableau')}${chip('data-mode', 'ardoise', 'Énoncé, puis correction', st.mode === 'ardoise')}</div></div>
      <div class="field"><span class="lab">Nombre d’écrans</span><div class="chips">${[3, 5, 8, 10].map((v) => chip('data-cnt', v, v, st.count === v)).join('')}</div></div>${chronoReglages(st)}`;
    commun.changer(box);
    brancherChrono(box, st, save);
    const on = (a, f) => zone.querySelectorAll(`[${a}]`).forEach((b) => b.addEventListener('click', () => { const y = window.scrollY, v = b.getAttribute(a), k = b.dataset.k; f(v, b); save(); dessine(); window.scrollTo(0, y); zone.querySelector(`[${a}="${v}"]${k ? `[data-k="${k}"]` : ''}`)?.focus({ preventScroll: true }); }));
    on('data-n', (v) => { st.n = Number(v); st.tab = Math.min(st.tab, st.n - 1); }); on('data-tab', (v) => { st.tab = Number(v); });
    on('data-ch', (v) => { const meme = new Set(st.cols.map((x) => x.ch)).size === 1 && st.tab === 0; if (meme) st.cols.forEach((x) => { x.ch = v; }); else st.cols[st.tab].ch = v; }); // même chapitre partout : il change partout
    on('data-niv', (v, b) => { st.cols[Number(b.dataset.k)].niveau = Number(v); }); on('data-mode', (v) => { st.mode = v; }); on('data-cnt', (v) => { st.count = Number(v); });
    on('data-pre', (v) => { const A = st.cols[0], i = DISPO.findIndex((x) => x.id === A.ch); st.cols = [0, 1, 2].map((k) => (v === 'niveaux' ? { ch: A.ch, niveau: k + 1 } : v === 'meme' ? { ...A } : { ch: DISPO[(i + k) % DISPO.length].id, niveau: A.niveau })); st.n = 3; st.tab = 0; });
  };
  dessine();
  document.getElementById('go').addEventListener('click', () => jouer(ctx, structuredClone(st)));
}

/** Un clic sur un bouton de la barre (l'appli peut donner le sien, pour le stylet). */
export const appui = (zone, f, sel) => zone.addEventListener('click', (e) => { const b = e.target.closest(sel); if (b && !b.disabled) f(b); });

/** Les exercices de la séance : une liste par carte, sans doublon à l'écran. */
export const seance = (cols, count, seed0 = Date.now() % 1e9, mode = 'tableau') => cols.map((c, k) => series([{ ch: Number(c.ch), niveau: c.niveau }], count, seed0 + k * 100003, [], (P) => PLUS.gardeEnClasse?.(P, { n: cols.length, mode }) ?? true));

function jouer(ctx, st) {
  const cols = st.cols.slice(0, st.n), L = seance(cols, st.count, st.seed, st.mode), nE = Math.min(...L.map((l) => l.length)), app = document.getElementById('app');
  const S = { i: 0, actif: 0, zoom: false, corr: [], dessin: false, lire: [], raf: 0 };
  const chrono = creerChrono(st, { montrer: () => { cols.forEach((_, j) => corrige(j, true)); refit(); }, maj: () => refit() });
  const P = (k) => L[k][S.i], $ = (s) => app.querySelector(s), bx = (k) => document.getElementById(`tb${k}`), col = (k) => app.querySelector(`.pcol[data-col="${k}"]`);
  /** Outils de l'appli (instruments, solide à déplier…), s'il y en a. */
  const G = PLUS.outilsTableau?.({ col, bx, actif: () => S.actif, nb: () => cols.length, P, carte: (k) => carte(k), refit: () => refit() });
  const ajuste = () => { G?.avant(); cols.forEach((_, k) => { const b = bx(k); if (b?.offsetParent && !G?.occupee(k)) (PLUS.tenirCarte ?? tenir)(b, versionsCarte(P(k), S.corr[k], S.dessin, st.mode), PLUS.tenirCarte && S.corr[k]); }); G?.apres(); };
  const refit = () => { cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(ajuste); };

  function carte(k) {
    const p = P(k), b = bx(k); S.lire[k] = null; G?.carte(k);
    b.innerHTML = '<div class="tin2"></div>';
    if (!S.corr[k]) {
      const d = b.firstElementChild, form = st.mode === 'tableau' && !p.trace; // un tracé se fait sur le cahier
      d.innerHTML = `<div class="ten">${enonceHtml(p)}${form ? '' : ardoiseHtml(p)}</div>${form ? `<form class="tform${PLUS.classeForm?.(p) ?? ''}" autocomplete="off">${champsHtml(p)}<button class="btn tver" type="submit">Vérifier</button></form>` : ''}`;
      const f = d.querySelector('form');
      if (f) { S.lire[k] = monterChamps(f, p); f.addEventListener('submit', (e) => { e.preventDefault(); verifie(k); }); f.addEventListener('input', (e) => { const m = e.target.closest('.champ')?.querySelector('.cmsg') ?? e.target.closest('[data-z]')?.parentElement.querySelector('.cmsg'); if (m?.textContent) { m.textContent = ''; m.className = 'cmsg'; } if (PLUS.ajusteSaisie?.(p)) refit(); }); if (PLUS.ajusteSaisie) f.addEventListener('click', () => { if (PLUS.ajusteSaisie(p)) refit(); }); }
    }
    col(k).classList.toggle('corrige', !!S.corr[k]); G?.etat();
  }
  function verifie(k) {
    const p = P(k), f = bx(k).querySelector('form'); if (!f) return;
    const val = S.lire[k](), R = p.champs.map((c) => verifierChamp(p, c, val[c.id]));
    p.champs.forEach((c, i) => { const m = f.querySelector(`#m-${c.id}`); m.className = `cmsg ${R[i].ok ? 'ok' : 'ko'}`; m.innerHTML = R[i].ok ? `✓ ${R[i].msg ? md(R[i].msg) : 'Juste !'}` : `✗ ${md(R[i].msg)}`; if (R[i].cases) f.querySelectorAll(`[data-case="${c.id}"]`).forEach((el, j) => { el.className = R[i].cases[j] ? 'juste' : 'ko'; }); });
    refit();
  }
  function ecran() {
    S.dessin = false;
    S.corr = cols.map(() => false); G?.nouvelEcran();
    const der = S.i === nE - 1;
    app.innerHTML = `<div class="flash ptni pmulti rtni ctni n${cols.length}${S.zoom ? ' zoom' : ''}">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion">${REGLAGES.nom}</span>${chrono.horloge()}<span class="fcount">${S.i + 1} / ${nE}</span></div>${chrono.bande()}
      <div class="pcols">${cols.map((c, k) => `<section class="pcol${k === S.actif ? ' on' : ''}" data-col="${k}" aria-label="Exercice ${ABC[k]}"><p class="pclab">${cols.length > 1 ? `<b>${ABC[k]}</b>` : ''}<span class="lvl l${c.niveau}">niveau ${c.niveau}</span></p><div class="tbox" id="tb${k}"></div></section>`).join('')}</div>${G ? `
      ${G.barre()}` : ''}
      <footer class="fctrl">${cols.length > 1 ? cols.map((_, k) => `<button class="btn ghost colbtn${k === S.actif ? ' on' : ''}" data-col="${k}" title="Exercice ${ABC[k]}">${ABC[k]}</button>`).join('') : ''}
        <button class="btn ghost" data-a="prev" ${S.i ? '' : 'disabled'} title="Écran précédent (←)">◀</button>${chrono.boutons()}${G ? `
        ${G.boutons}` : ''}
        <button class="btn ghost" data-a="hint" title="Indice (I)">Indice</button>${G?.boutonsExercice ? `
        ${G.boutonsExercice}` : ''}
        <button class="btn ghost" data-a="corr" title="Montrer ou cacher la correction (C)">Correction</button>${PLUS.representation ? `
        <button class="btn ghost" data-a="dessin" aria-pressed="false" hidden title="Montrer ou cacher la représentation (M)">Représentation</button>` : ''}
        <button class="btn go" data-a="primary" title="Espace">${der ? 'Correction · fin' : 'Correction · suivant'}</button>
        <button class="btn ghost" data-a="next" ${der ? 'disabled' : ''} title="Écran suivant (→)">▶</button>
        ${cols.length > 1 ? `<button class="btn ghost" data-a="zoom" title="Agrandir l’exercice actif (Z)" aria-label="Agrandir">${S.zoom ? TOUS : GRAND}</button>` : ''}
        <button class="btn ghost" data-a="res" title="Vidéos du manuel (R)">Vidéos</button><button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button><button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕</button></footer></div>
      <dialog class="resdlg" id="resdlg"><h2>Vidéos</h2><ul class="res-list">${[...new Set(cols.map((c) => c.ch))].flatMap((ch) => RESSOURCES.filter((r) => r.notion === ch)).map(resLink).join('') || '<li>Pas de vidéo pour ce chapitre.</li>'}</ul><form method="dialog"><button class="btn">Fermer</button></form></dialog>`;
    cols.forEach((_, k) => { carte(k); col(k).addEventListener('pointerdown', () => active(k)); });
    (G?.appui ?? appui)(app.querySelector('.fctrl'), (b) => (b.dataset.a ? agir(b.dataset.a) : active(Number(b.dataset.col))), '[data-a], [data-col]'); G?.brancher(app);
    globalThis.__classe = { L, S, cols, ajuste, chrono, P, O: G?.O }; chrono.lancer(); G?.etat(); refit();
  }
  function active(k) { if (S.actif === k) return; S.actif = k; app.querySelectorAll('.pcol, .colbtn').forEach((c) => c.classList.toggle('on', Number(c.dataset.col) === k)); if (G) { G.etat(); G.maj(); } if (G || PLUS.questions || S.zoom) refit(); }
  const corrige = (k, on) => {
    if (S.corr[k] === on) return; S.corr[k] = on; carte(k); const t = S.corr.some(Boolean), d = $('[data-a="dessin"]');
    if (t) chrono.arreter(); else S.dessin = false;
    if (d) { if (!t) d.setAttribute('aria-pressed', 'false'); d.hidden = !t; }
  };
  function agir(a) {
    const k = S.actif; if (chrono.agir(a) || G?.agir(a, k)) return;
    if (a === 'hint') {
      const d = bx(k).firstElementChild; if (S.corr[k] || G?.occupee(k)) return;
      const h = d.querySelector('.thint'); if (h) h.remove(); else d.querySelector('.ten').insertAdjacentHTML('beforeend', `<p class="thint">💡 ${md(P(k).indice)}</p>`);
      refit();
    }
    else if (a === 'dessin') { if (!PLUS.representation || !S.corr.some(Boolean)) return; S.dessin = !S.dessin; $('[data-a="dessin"]').setAttribute('aria-pressed', S.dessin); cols.forEach((_, j) => { if (S.corr[j]) carte(j); }); refit(); }
    else if (a === 'corr') { const tout = S.corr.every(Boolean); cols.forEach((_, j) => corrige(j, !tout)); refit(); }
    else if (a === 'primary') { if (!S.corr.every(Boolean)) { cols.forEach((_, j) => corrige(j, true)); refit(); } else if (S.i < nE - 1) { S.i++; ecran(); } else agir('quit'); }
    else if (a === 'next') { if (S.i < nE - 1) { S.i++; ecran(); } } else if (a === 'prev') { if (S.i) { S.i--; ecran(); } }
    else if (a === 'zoom') { if (cols.length > 1) { S.zoom = !S.zoom; $('.ctni').classList.toggle('zoom', S.zoom); $('[data-a="zoom"]').innerHTML = S.zoom ? TOUS : GRAND; refit(); } }
    else if (a === 'res') { const d = document.getElementById('resdlg'); if (!d.open) d.showModal(); }
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); } else if (a === 'quit') { nettoie(); mountClasse(ctx); }
  }
  function touche(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || document.getElementById('resdlg')?.open) return;
    const t = e.target, k = e.key;
    if (t && ['INPUT', 'SELECT'].includes(t.tagName)) { if (k === 'Escape') t.blur(); return; } // Entrée : le formulaire de la carte vérifie
    if (t?.tagName === 'BUTTON' && k === 'Enter') return;
    if (PLUS.gardeTouche?.(t, k)) return; // un module à manipuler garde ses touches
    const A = { ...chrono.touches, ...G?.touches, ' ': 'primary', c: 'corr', ...(PLUS.representation ? { m: 'dessin' } : {}), i: 'hint', z: 'zoom', r: 'res', f: 'fs', ArrowRight: 'next', PageDown: 'next', ArrowLeft: 'prev', PageUp: 'prev' }[k.length === 1 ? k.toLowerCase() : k];
    if (A) { e.preventDefault(); if (t?.tagName === 'BUTTON') t.blur(); agir(A); } else if (k === 'Enter') verifie(S.actif); else if (['1', '2', '3'].includes(k) && Number(k) <= cols.length) active(Number(k) - 1); else if (k === 'Escape' && !document.fullscreenElement && !G?.echap()) agir('quit');
  }
  function nettoie() { chrono.arreter(); cancelAnimationFrame(S.raf); G?.detruire(); document.removeEventListener('keydown', touche); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  document.addEventListener('keydown', touche); window.addEventListener('resize', refit);
  ctx.mount({ destroy: () => nettoie() }); document.body.classList.add('tni-play'); document.title = `En classe · ${TITRE}`;
  ecran(); document.fonts?.ready.then(refit);
}
