// Page d'un module interactif (ctx.monterExercice : le même exercice que dans S'entraîner).
import { generate } from '../gen/index.js';
import { byId } from '../content/notions.js';
import { esc } from '../gm/texte.js';
import { MODULES } from './index.js';

/** Page d'un module. */
export function pageModule(ctx, { id, ch, classe = false, accueil = false }) {
  const M = MODULES.find((m) => m.id === id); let C = M && (M.types[ch] ? String(ch) : Object.keys(M.types)[0]);
  if (!M) { location.hash = classe ? '#classe' : '#entrainer'; return; }
  const chs = Object.keys(M.types), choisir = !ch && chs.length > 1; // ouvert depuis les bonus : le chapitre se choisit ici
  const S = { niv: 1, k: 0, seed: Date.now() % 1e6 };
  ctx.mount(null);
  const retour = classe ? '#classe' : accueil ? '#accueil' : `#entrainer?n=${C}`;
  function draw() {
    const T0 = M.types[C], T = Array.isArray(T0) ? T0 : T0[S.niv], P = generate(C, S.niv, S.seed + S.k, T[S.k % T.length]); // types par chapitre, ou par chapitre et par niveau
    const niv = `${choisir ? `<div class="chips" role="group" aria-label="Chapitre">${chs.map((c) => `<button type="button" class="chip" data-mch="${c}" aria-pressed="${c === C}" title="${esc(byId[c].short)}">Chapitre ${c}</button>`).join('')}</div>` : ''}<div class="chips" role="group" aria-label="Niveau">${[1, 2, 3].map((n) => `<button type="button" class="chip" data-niv="${n}" aria-pressed="${S.niv === n}">Niveau ${n}</button>`).join('')}${classe ? '<button type="button" class="chip" id="plein">⛶ Plein écran (F)</button>' : ''}</div>`;
    ctx.setView(classe
      ? `<div class="mod-page au-tableau"><div class="mod-barre-t"><a class="btn ghost small" href="${retour}">← En classe</a><h1><span aria-hidden="true">${M.ico}</span> ${esc(M.titre)}</h1>${niv}</div><div class="scene"><div class="ex pb" id="exhote"></div></div></div>`
      : `<div class="mod-page"><div class="mod-tete"><h1><span aria-hidden="true">${M.ico}</span> ${esc(M.titre)}</h1>
      <p class="lead"><a href="${retour}">${accueil ? '← Accueil' : '← Les exercices'}</a> · <b>Chapitre ${C}</b> : ${esc(byId[C].short)}. ${esc(M.texte)}</p>${niv}</div>
      <div class="ex pb" id="exhote"></div></div>`, { title: M.titre, tni: classe });
    globalThis.__ex = P;
    ctx.monterExercice(document.getElementById('exhote'), P, { suite: 'Autre exercice', onSuite: () => { S.k++; draw(); } });
    if (classe) { ajuster(); document.fonts?.ready.then(ajuster); obs.disconnect(); obs.observe(document.getElementById('exhote'), { childList: true, subtree: true, characterData: true }); ro.disconnect(); ro.observe(document.getElementById('exhote')); }
    document.querySelectorAll('[data-niv]').forEach((b) => b.addEventListener('click', () => { S.niv = Number(b.dataset.niv); S.k++; draw(); }));
    document.querySelectorAll('[data-mch]').forEach((b) => b.addEventListener('click', () => { C = b.dataset.mch; S.k = 0; draw(); }));
    document.getElementById('plein')?.addEventListener('click', plein);
  }
  /** Au tableau : le plateau (module + réponse) est agrandi pour remplir l'écran, au centre (jamais plus de 3 fois).
   *  S'il est trop grand pour l'écran (petit tableau), seuls les dessins du module rétrécissent (jusqu'à 55 %) : le texte garde sa taille (≥ 16 px). */
  // (agrandissement par transform: scale : les coordonnées du doigt, du stylet et de la souris restent justes dans tous les navigateurs)
  function ajuster() {
    const e = document.getElementById('exhote'), sc = e?.parentElement; if (!e || !sc?.classList.contains('scene') || innerWidth < 900) return;
    const D = [...e.querySelectorAll('.chs .mod svg, .exo-sup svg')].filter((d) => !d.closest('button'));
    e.style.transform = ''; e.style.zoom = ''; D.forEach((d) => { d.style.width = ''; });
    const R = () => { const a = sc.getBoundingClientRect(); return Math.min((a.width - 16) / e.offsetWidth, (a.height - 12) / e.offsetHeight); };
    let z = R();
    if (z < 1) { const w0 = D.map((d) => d.getBoundingClientRect().width); for (let f = 0.95; f >= 0.4 && R() < 1; f -= 0.05) D.forEach((d, i) => { d.style.width = `${w0[i] * f}px`; }); z = R(); }
    e.style.transform = z > 1 ? `scale(${Math.min(z, 3).toFixed(4)})` : '';
  }
  // la correction ou l'indice agrandissent le plateau : on l'ajuste de nouveau ; pendant la manipulation, seulement s'il déborde
  let raf = 0; const reajuster = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(ajuster); };
  const obs = new MutationObserver((M) => { if (M.some((m) => m.target.closest?.('#fb, #hintbox, .ex-actions') || m.target.id === 'fb' || m.target.id === 'hintbox')) reajuster(); });
  const deborde = () => { const sc = document.querySelector('.au-tableau .scene'), e = document.getElementById('exhote'); if (sc && e && (e.getBoundingClientRect().height > sc.getBoundingClientRect().height + 1 || e.getBoundingClientRect().width > sc.getBoundingClientRect().width + 1)) reajuster(); }; // (transform : les dimensions affichées)
  const ro = new ResizeObserver(deborde); // un message, une correction ou des pièces posées agrandissent le plateau : s'il déborde, on l'ajuste
  if (classe) { document.addEventListener('input', deborde); document.addEventListener('fullscreenchange', reajuster); }
  addEventListener('resize', reajuster);
  const plein = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch { /* refusé */ } };
  const touche = (e) => { if (classe && (e.key === 'f' || e.key === 'F') && !e.target.closest('input')) plein(); };
  document.addEventListener('keydown', touche);
  ctx.mount({ destroy: () => { document.removeEventListener('keydown', touche); removeEventListener('resize', reajuster); obs.disconnect(); ro.disconnect(); document.removeEventListener('input', deborde); document.removeEventListener('fullscreenchange', reajuster); } });
  draw();
}
