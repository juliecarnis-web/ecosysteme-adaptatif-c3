// Apprendre : une notion → 1. Je retiens (vocabulaire) → 2. Ma méthode (À retenir, conseils, erreurs fréquentes)
// → 3. Exemple guidé (l'opération du mémo posée pas à pas, avec l'explication de chaque étape) → 4. À toi de jouer.
import { NOTIONS, byId } from '../content/notions.js';
import { LECONS } from '../content/lecons.js';
import { parseDec, fmt } from './num.js';
import { layoutAdd, layoutSub, layoutMul, layoutDiv } from './layout.js';
import { mountGrid, gridHtml } from './grid.js';
import { runTraining } from './train.js';
import { normalize } from './settings.js';
import { feasible } from './gen.js';
import { resGroupsHtml } from '../content/ressources.js';

import { HUB } from '../hub.js';
// Depuis l'accueil « Je révise, je mémorise » : Apprendre = relire la leçon (sans « À toi de jouer », qui est l'activité S'entraîner).
const PH = ['Je retiens', 'Ma méthode', 'Exemple guidé', 'À toi de jouer'].slice(0, HUB ? 3 : 4);
const SIGN = { add: '+', sub: '−', mul: '×', div: '÷' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fracDec = (f) => { const [n, d] = f.split('/'); return fmt({ m: BigInt(n), s: d.length - 1 }); };
const fracHtml = (f) => { const [n, d] = f.split('/'); return `<span class="frac" role="math" aria-label="${n} sur ${d}"><span class="num">${n}</span><span class="den">${d}</span></span>`; };

const METH = { cassage: 'emprunt (cassage)', ecart: 'écart constant' };
export const exampleLabel = ([op, , , m]) => ({ add: 'Addition', mul: 'Multiplication', div: 'Division' }[op] || `Soustraction : ${METH[m || 'cassage']}`);
export function exampleLayout([op, a, b, method]) {
  const A = parseDec(a.includes('/') ? fracDec(a) : a), B = parseDec(b.includes('/') ? fracDec(b) : b);
  if (op === 'add') return layoutAdd([A, B]);
  if (op === 'sub') return layoutSub(A, B, { method: method || 'cassage' });
  if (op === 'mul') return layoutMul(A, B);
  return layoutDiv(A, Number(B.m), { mode: A.s ? 'decimal' : 'reste' });
}

export function learnList(ctx) {
  ctx.mount(null);
  ctx.setView(`<h1>Apprendre</h1>
    <p class="lead">Choisis une notion : je retiens le vocabulaire, je découvre la méthode, je regarde un exemple guidé pas à pas, puis je m’entraîne.</p>
    <div class="picker">${NOTIONS.map((n) => `<a class="ncard" style="text-decoration:none" href="#apprendre?n=${n.id}"><span class="nnum" aria-hidden="true">${n.n}</span><span class="ntitle">${esc(n.short)}</span></a>`).join('')}</div>`, { title: 'Apprendre' });
}

export function learnNotion(ctx, id) {
  const n = byId[id], C = LECONS[n.n];
  const S = { phase: 0, ex: 0, grid: null };
  ctx.mount({ destroy: () => S.grid?.destroy() });
  const head = () => `<div class="lhead">
      <h1>${n.n} · ${esc(n.title)}</h1><p class="lead">${esc(C.but)}</p>
      <div class="lsteps" role="list">${PH.map((p, k) => `<button class="lstep${k < S.phase ? ' done' : ''}" role="listitem" data-ph="${k}" ${k === S.phase ? 'aria-current="step"' : ''}>${k + 1}. ${p}</button>`).join('')}</div></div>`;
  const nav = (next) => `<div class="actions">${S.phase ? '<button class="btn ghost" id="prev">← Retour</button>' : ''}<span class="spacer"></span>${next ? `<button class="btn big" id="next">${next} →</button>` : ''}</div>`;
  function wire() {
    document.querySelectorAll('.lstep').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.ph))));
    document.getElementById('prev')?.addEventListener('click', () => go(S.phase - 1));
    document.getElementById('next')?.addEventListener('click', () => go(S.phase + 1));
  }
  function go(p) { if (HUB && p >= PH.length) { location.hash = '#accueil'; return; } S.grid?.destroy(); S.grid = null; S.phase = p; S.ex = 0; draw(); }
  // Ressources : toujours sous la leçon
  const res = () => `<details class="panel res-panel lres"><summary><h2>Ressources : la vidéo de la leçon</h2></summary>${resGroupsHtml(NOTIONS, [id], { open: true })}</details>`;
  const exChips = () => (C.exemples.length > 1 ? `<div class="chips" role="group" aria-label="Exemples">${C.exemples.map((x, k) => `<button type="button" class="chip" data-ex="${k}" aria-pressed="${k === S.ex}">${esc(exampleLabel(x))}</button>`).join('')}</div>` : '');
  const shownOp = (e) => [e[1], e[2]].map((x) => (x.includes('/') ? fracHtml(x) : esc(x.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f')))).join(` ${SIGN[e[0]]} `);
  // La méthode en images : l'opération après chaque étape, l'étape en surbrillance, le calcul fait de tête dans une bulle
  const illus = (e) => {
    const L = exampleLayout(e);
    return `<ol class="illus">${L.steps.map((st, k) => `<li class="istep"><span class="inum">${k + 1}</span><div class="ifig">${gridHtml(L, { mode: 'static', upto: k + 1 })}</div><p class="bubble">${esc(st.say)}</p></li>`).join('')}</ol>`;
  };
  function draw() {
    if (S.phase === 0) {
      ctx.setView(`${head()}<section class="lesson">
        <div class="box"><h2>Vocabulaire</h2><dl class="vocab">${C.vocab.map(([w, d]) => `<dt>${esc(w)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></div>
        <div class="box idea"><h3>Mémo</h3><p>${esc(C.memo)}</p></div>
        <div class="box"><h3>Astuce</h3><p>${esc(C.astuce)}</p></div></section>${nav('Ma méthode')}${res()}`, { title: n.short });
    } else if (S.phase === 1) {
      ctx.setView(`${head()}<section class="lesson">
        <div class="box"><h2>À retenir</h2><ol class="sol">${C.retenir.map((t) => `<li>${esc(t)}</li>`).join('')}</ol></div>
        <div class="box"><h2>La méthode en images</h2>${exChips()}<p class="calc-line">${shownOp(C.exemples[S.ex])}</p>${illus(C.exemples[S.ex])}</div>
        <div class="box idea"><h3>Conseil</h3><ul>${C.conseil.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
        <div class="box trap"><h3>Attention : erreurs fréquentes</h3><ul>${C.attention.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div></section>${nav('Exemple guidé')}${res()}`, { title: n.short });
    } else if (S.phase === 2) {
      const e = C.exemples[S.ex], L = exampleLayout(e);
      const fr = [e[1], e[2]].filter((x) => x.includes('/'));
      const shown = [e[1], e[2]].map((x) => (x.includes('/') ? fracHtml(x) : esc(x.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')))).join(` ${SIGN[e[0]]} `);
      ctx.setView(`${head()}
        ${exChips()}
        <p class="calc-line">Exemple guidé : ${shown}</p>
        ${fr.length ? `<p class="lead" style="text-align:center">Je transforme d’abord la fraction : ${fr.map((f) => `${fracHtml(f)} = ${fracDec(f)}`).join(' ; ')}</p>` : ''}
        ${C.probleme ? `<p class="vnote">${esc(C.probleme)}</p>` : ''}
        <div class="guide"><div class="gwrap" id="gw"></div><div id="say" aria-live="polite"></div></div>
        <div class="actions"><button class="btn ghost" id="sp">← Étape</button><button class="btn" id="sn">Étape suivante →</button><button class="btn ghost" id="sa">Tout montrer</button><button class="btn ghost" id="s0">↺ Recommencer</button></div>
        ${nav(HUB ? 'J’ai fini ma leçon ✓' : 'À toi de jouer')}${res()}`, { title: n.short });
      S.grid = mountGrid(document.getElementById('gw'), L, { min: 30, max: 64 });
      const say = (s) => { document.getElementById('say').innerHTML = s.k ? `<p class="stepno">Étape ${s.k} / ${s.total}</p><p class="bubble big">${esc(s.say)}</p>${s.k === s.total ? `<p class="fbk ok"><b>Résultat :</b> ${esc(L.answer)}</p>` : ''}` : '<p class="bubble big">Clique sur « Étape suivante » : je pose et j’effectue le calcul pas à pas. Dans la bulle : ce que je calcule dans ma tête.</p>'; };
      say(S.grid.showSteps(0));
      document.getElementById('sn').addEventListener('click', () => say(S.grid.stepNext()));
      document.getElementById('sp').addEventListener('click', () => say(S.grid.stepPrev()));
      document.getElementById('sa').addEventListener('click', () => say(S.grid.showSteps(Infinity)));
      document.getElementById('s0').addEventListener('click', () => say(S.grid.showSteps(0)));
    } else {
      const cfg = normalize({ ...n.preset });
      const levels = [1, 1, 2, 2, 3].filter((l) => feasible({ ...cfg, level: l }));
      ctx.setView(`${head()}<p class="lead">5 calculs de plus en plus difficiles sur cette notion : je les pose et je les effectue case par case.</p>
        ${nav(null)}<div class="actions"><button class="btn big" id="play">C’est parti →</button></div>${res()}`, { title: n.short });
      document.getElementById('play').addEventListener('click', () => runTraining(ctx, { ...cfg, level: levels[0], levels }, levels.length, { onExit: () => { location.hash = '#accueil'; } }));
    }
    document.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => { S.grid?.destroy(); S.grid = null; S.ex = Number(b.dataset.ex); draw(); }));
    wire();
  }
  draw();
}
