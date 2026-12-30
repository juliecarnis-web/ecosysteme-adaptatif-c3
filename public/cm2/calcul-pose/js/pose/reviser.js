// Réviser : QCM (vocabulaire, règles de la méthode, calculs pièges), une ou plusieurs notions, explication après chaque réponse.
import { NOTIONS, byId } from '../content/notions.js';
import { QCM, buildQ } from '../content/qcm.js';
import * as store from '../store.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export function reviseSetup(ctx) {
  ctx.mount(null);
  const sel = new Set(store.getPref('reviseSel', ['0']));
  let count = store.getPref('reviseCount', 6);
  ctx.setView(`<h1>Réviser</h1>
    <p class="lead">Des QCM pour vérifier que je connais le vocabulaire et les règles, et que je repère les erreurs fréquentes.</p>
    <div class="picker" id="pk">${NOTIONS.map((n) => `<button type="button" class="ncard" data-id="${n.id}" aria-pressed="${sel.has(n.id)}"><span class="nnum" aria-hidden="true">${n.n}</span><span class="ntitle">${esc(n.short)}</span><span class="nstate">${QCM[n.n].length} questions</span></button>`).join('')}</div>
    <div class="panel"><div class="field"><span class="lab">Nombre de questions</span><div class="chips">${[6, 10, 15, 20].map((v) => `<button type="button" class="chip" data-c="${v}" aria-pressed="${v === count}">${v}</button>`).join('')}</div><p class="vnote" id="av"></p></div></div>
    <div class="actions"><button class="btn big" id="go">C’est parti →</button></div>`, { title: 'Réviser' });
  const upd = () => {
    document.querySelectorAll('#pk .ncard').forEach((b) => b.setAttribute('aria-pressed', String(sel.has(b.dataset.id))));
    const n = [...sel].reduce((t, id) => t + QCM[byId[id].n].length, 0);
    document.getElementById('av').textContent = sel.size ? `${n} questions disponibles.` : 'Choisis au moins une notion.';
    document.getElementById('go').disabled = !sel.size;
    store.setPref('reviseSel', [...sel]);
  };
  document.querySelectorAll('#pk .ncard').forEach((b) => b.addEventListener('click', () => { sel.has(b.dataset.id) ? sel.delete(b.dataset.id) : sel.add(b.dataset.id); upd(); }));
  document.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => { count = Number(b.dataset.c); store.setPref('reviseCount', count); document.querySelectorAll('[data-c]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
  document.getElementById('go').addEventListener('click', () => runQcm(ctx, [...sel], count));
  upd();
}

export function runQcm(ctx, ids, count) {
  // difficulté progressive : on garde l'ordre de chaque notion (vocabulaire → règles → calculs), notions entremêlées
  const pools = NOTIONS.filter((n) => ids.includes(n.id)).map((n) => QCM[n.n].map((it, k) => ({ notion: n.id, k, it })));
  const picked = [];
  const per = Math.ceil(count / pools.length);
  for (const p of pools) { const keep = new Set(shuffle(p.map((x) => x.k)).slice(0, per)); picked.push(...p.filter((x) => keep.has(x.k))); }
  const items = picked.sort((a, b) => a.k / QCM[byId[a.notion].n].length - b.k / QCM[byId[b.notion].n].length).slice(0, count);
  const R = { i: 0, ok: 0, wrong: [] };
  ctx.mount(null);
  function show() {
    if (R.i >= items.length) return end();
    const x = items[R.i], Q = buildQ(x.it), order = shuffle(Q.choices.map((c, k) => k));
    ctx.setView(`<div class="prog"><span class="tag">${R.i + 1} / ${items.length}</span><div class="bar"><i style="width:${(R.i / items.length) * 100}%"></i></div><span class="tag">Notion ${byId[x.notion].n}</span></div>
      <div class="ex"><p class="ex-q qcm-q">${esc(Q.q)}</p>
      <div class="choices qcm">${order.map((k, j) => `<button type="button" class="choice" data-k="${k}"><b>${'ABCD'[j]}</b> ${esc(Q.choices[k])}</button>`).join('')}</div>
      <div id="fb" aria-live="polite"></div><div class="actions" id="nx"></div></div>`, { title: 'Réviser' });
    const answer = (k) => {
      const good = k === Q.correct;
      if (good) R.ok++; else R.wrong.push({ Q });
      document.querySelectorAll('.choice').forEach((b) => { b.disabled = true; const kk = Number(b.dataset.k); if (kk === Q.correct) b.classList.add('good'); else if (kk === k) b.classList.add('bad'); });
      document.getElementById('fb').innerHTML = `<div class="fbk ${good ? 'ok' : 'ko'}"><b>${good ? 'Bonne réponse !' : `Réponse : ${esc(Q.choices[Q.correct])}.`}</b> <span class="qwhy">À retenir : ${esc(Q.why)}</span></div>`;
      document.getElementById('nx').innerHTML = `<span class="spacer"></span><button class="btn big" id="nxt">${R.i === items.length - 1 ? 'Voir mon bilan' : 'Question suivante'} →</button>`;
      document.getElementById('nxt').addEventListener('click', () => { R.i++; show(); });
      document.getElementById('nxt').focus();
    };
    document.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => answer(Number(b.dataset.k))));
  }
  function end() {
    ctx.setView(`<h1>Bilan de mes révisions</h1><p class="score">${R.ok} / ${items.length}</p>
      ${R.wrong.length ? `<h2>À revoir</h2><div class="errlist">${R.wrong.map((w) => `<details><summary>${esc(w.Q.q)} → ${esc(w.Q.choices[w.Q.correct])}</summary><p>${esc(w.Q.why)}</p></details>`).join('')}</div>` : '<p class="lead">Sans faute, bravo !</p>'}
      <div class="actions"><button class="btn ghost" id="again">Un nouveau QCM</button><span class="spacer"></span><a class="btn big" href="#accueil">Terminer</a></div>`, { title: 'Bilan' });
    document.getElementById('again').addEventListener('click', () => runQcm(ctx, ids, count));
  }
  show();
}
