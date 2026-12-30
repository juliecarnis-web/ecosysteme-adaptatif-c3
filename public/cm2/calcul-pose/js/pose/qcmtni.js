// En classe · QCM au TNI : une question par écran, réponses A B C D en grand ; les élèves répondent sur l'ardoise par une lettre.
// Touches : Espace = montrer la réponse (avec « À retenir »), puis question suivante · ← → = question précédente/suivante ·
// F = plein écran · Échap = quitter. Pas de défilement : le texte s'ajuste à l'écran (jamais sous 16 px).
import { NOTIONS, byId } from '../content/notions.js';
import { QCM, buildQ } from '../content/qcm.js';
import * as store from '../store.js';
import { TITRE } from '../reglages.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export const qcmNotions = (st) => `<div class="picker" id="qpk">${NOTIONS.map((n) => `<button type="button" class="ncard" data-id="${n.id}" aria-pressed="${st.ids.includes(n.id)}"><span class="nnum" aria-hidden="true">${n.n}</span><span class="ntitle">${esc(n.short)}</span><span class="nstate">${QCM[n.n].length} questions</span></button>`).join('')}</div>`;
export const qcmQuestions = (st) => `<div class="field"><span class="lab">Nombre de questions</span><div class="chips">${[5, 8, 10, 15].map((v) => `<button type="button" class="chip" data-qc="${v}" aria-pressed="${v === st.count}">${v}</button>`).join('')}</div></div>`;
export function wireQcmSetup(root, st, onChange) {
  root.querySelectorAll('#qpk .ncard').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.id; st.ids = st.ids.includes(id) ? st.ids.filter((x) => x !== id) : [...st.ids, id];
    b.setAttribute('aria-pressed', String(st.ids.includes(id))); store.setPref('classeQcm', st); onChange?.();
  }));
  root.querySelectorAll('[data-qc]').forEach((b) => b.addEventListener('click', () => {
    st.count = Number(b.dataset.qc); root.querySelectorAll('[data-qc]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); store.setPref('classeQcm', st);
  }));
}

export function playQcm(ctx, st, onQuit) {
  const ids = NOTIONS.filter((n) => st.ids.includes(n.id)).map((n) => n.id);
  const pool = shuffle(ids.flatMap((id) => QCM[byId[id].n].map((it, k) => ({ id, k, it }))));
  const items = pool.slice(0, st.count).sort((a, b) => a.k / QCM[byId[a.id].n].length - b.k / QCM[byId[b.id].n].length)
    .map((x) => { const Q = buildQ(x.it); return { ...x, Q, order: shuffle(Q.choices.map((_, k) => k)) }; });
  const S = { i: 0, shown: false };
  const app = document.getElementById('app');
  function draw() {
    const x = items[S.i], Q = x.Q, last = S.i === items.length - 1;
    app.innerHTML = `<div class="flash pposee qtni">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion"><b aria-hidden="true">${byId[x.id].n}</b>${esc(byId[x.id].short)} · QCM</span><span class="fcount">${S.i + 1} / ${items.length}</span></div>
      <div class="qbox"><div class="qin">
        <p class="qq">${esc(Q.q)}</p>
        <div class="qch">${x.order.map((k, j) => `<div class="qc${S.shown ? (k === Q.correct ? ' good' : ' dim') : ''}"><b>${'ABCD'[j]}</b><span>${esc(Q.choices[k])}</span></div>`).join('')}</div>
        ${S.shown ? `<p class="qwhy2"><b>À retenir :</b> ${esc(Q.why)}</p>` : ''}
      </div></div>
      <footer class="fctrl">
        <button class="btn ghost" data-a="prev" ${S.i === 0 ? 'disabled' : ''} title="Question précédente (←)">◀</button>
        <button class="btn go" data-a="primary">${S.shown ? (last ? 'Terminer' : 'Question suivante') : 'Montrer la réponse'} <kbd>Espace</kbd></button>
        <button class="btn ghost" data-a="next" ${last ? 'disabled' : ''} title="Question suivante (→)">▶</button>
        <button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button>
        <button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕ Quitter</button>
      </footer></div>`;
    app.querySelectorAll('.fctrl [data-a]').forEach((b) => b.addEventListener('click', () => act(b.dataset.a)));
    fit();
  }
  // Pas de défilement : on cherche la plus grande taille de texte qui tient (16 px au moins).
  function fit() {
    const box = app.querySelector('.qbox'), inn = app.querySelector('.qin'); if (!box) return;
    let a = 16, b = 64;
    const ok = (px) => { inn.style.fontSize = `${px}px`; return box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1; };
    if (ok(b)) return;
    for (let k = 0; k < 12; k++) { const m = (a + b) / 2; if (ok(m)) a = m; else b = m; }
    ok(a);
  }
  function act(a) {
    if (a === 'primary') { if (!S.shown) S.shown = true; else if (S.i < items.length - 1) { S.i++; S.shown = false; } else return quit(); }
    else if (a === 'next') { if (S.i < items.length - 1) { S.i++; S.shown = false; } }
    else if (a === 'prev') { if (S.i > 0) { S.i--; S.shown = false; } }
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); return; }
    else if (a === 'quit') return quit();
    draw();
  }
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === ' ' || k === 'Enter') { if (e.target.closest?.('button')) return; e.preventDefault(); act('primary'); }
    else if (k === 'ArrowRight') { e.preventDefault(); act('next'); }
    else if (k === 'ArrowLeft') { e.preventDefault(); act('prev'); }
    else if (k === 'f' || k === 'F') act('fs');
    else if (k === 'Escape' && !document.fullscreenElement) quit();
  }
  let t = 0; const refit = () => { clearTimeout(t); t = setTimeout(fit, 60); };
  function cleanup() { document.removeEventListener('keydown', key); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  function quit() { cleanup(); onQuit(); }
  document.addEventListener('keydown', key);
  window.addEventListener('resize', refit);
  ctx.mount({ destroy: cleanup });
  document.body.classList.add('tni-play');
  document.title = `QCM · ${TITRE}`;
  draw();
}
