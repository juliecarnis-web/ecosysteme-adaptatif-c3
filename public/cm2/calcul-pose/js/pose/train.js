// S'entraîner : une série de calculs posés à faire case par case, avec indice, correction pas à pas et bilan.
import { series, feasible } from './gen.js';
import { layoutOf } from './layout.js';
import { mountGrid, PAD_HTML, wirePad } from './grid.js';
import { fmt } from './num.js';
import { gridHtml } from './grid.js';
import { layoutSub } from './layout.js';

const OPNAME = { add: 'Addition', sub: 'Soustraction', mul: 'Multiplication', div: 'Division' };
export const calcText = (c) => {
  const [a, b] = c.terms;
  if (c.op === 'add') return c.terms.map((t) => fmt(t)).join(' + ');
  if (c.op === 'sub') return `${fmt(a)} − ${fmt(b)}`;
  if (c.op === 'mul') return `${fmt(a)} × ${fmt(b)}`;
  return `${fmt(a)} ÷ ${fmt(b)}`;
};
export const layoutFor = (c, cfg) => layoutOf(c, { method: cfg.subMethod, shift: cfg.shift, carriesRequired: cfg.carries, mode: c.divMode });

export function runTraining(ctx, cfg, count, { onExit } = {}) {
  const { setView, mount } = ctx;
  if (!feasible(cfg)) return;
  const items = series(cfg, count);
  const T = { i: 0, res: [], grid: null, tries: 0, sawCorr: false, k: 0 };
  mount({ destroy: () => T.grid?.destroy() });

  function show() {
    if (T.i >= items.length) return bilan();
    const c = items[T.i], L = layoutFor(c, cfg);
    T.tries = 0; T.sawCorr = false;
    setView(`<div class="prog"><span class="tag">${T.i + 1} / ${items.length}</span><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${T.i}"><i style="width:${(T.i / items.length) * 100}%"></i></div><span class="tag">${OPNAME[c.op]} · niveau ${c.level}</span></div>
      <div class="ptrain"><div>
        <p class="calc-line">Pose et effectue : ${calcText(c)}</p>
        <p class="vnote">${c.op === 'div' ? (c.divMode === 'decimal' ? 'Continue jusqu’à ce que le reste soit nul.' : 'Donne le quotient et le reste.') : c.op === 'sub' ? (cfg.subMethod === 'ecart' ? 'Méthode : écart constant (petit 1 en haut, +1 en bas).' : 'Méthode : cassage (barre le chiffre et écris sa nouvelle valeur au-dessus).') : c.op === 'mul' ? 'Retenues de la multiplication à droite ; retenues de la somme au-dessus du premier produit partiel.' : 'Retenues au-dessus.'}${c.terms.some((t) => t.s) && (c.op === 'add' || c.op === 'sub') ? ' Les zéros utiles (8,5 → 8,50) : tu peux les écrire ou les compter de tête.' : ''} Clique sur une case ou utilise les flèches.</p>
        <div class="gwrap" id="gw"></div>
        <div id="fb" aria-live="polite"></div>
        <div id="other"></div>
        <div class="actions" id="acts"></div>
      </div><aside>${PAD_HTML}</aside></div>`, { title: "S'entraîner" });
    T.grid = mountGrid(document.getElementById('gw'), L, { onEnter: verify, min: 28, max: 60 });
    globalThis.__poseGrid = T.grid; // pour les tests automatiques
    wirePad(document.querySelector('.pad'), () => T.grid);
    T.grid.focusFirst();
    actions('input');
  }
  function actions(state) {
    const a = document.getElementById('acts');
    if (state === 'input') a.innerHTML = '<button class="btn big" id="ver">Vérifier <kbd>Entrée</kbd></button><button class="btn ghost" id="hint">Un indice</button><button class="btn ghost" id="corr">Correction pas à pas</button>';
    else if (state === 'corr') a.innerHTML = '<button class="btn ghost" id="sprev">← Étape</button><button class="btn" id="snext">Étape suivante →</button><button class="btn ghost" id="sall">Tout montrer</button><button class="btn ghost" id="back">Revenir à mon calcul</button><span class="spacer"></span><button class="btn big" id="nxt">Calcul suivant →</button>';
    else a.innerHTML = '<span class="spacer"></span><button class="btn big" id="nxt">Calcul suivant →</button>';
    a.querySelector('#ver')?.addEventListener('click', verify);
    a.querySelector('#hint')?.addEventListener('click', hint);
    a.querySelector('#corr')?.addEventListener('click', () => { T.sawCorr = true; actions('corr'); say(T.grid.showSteps(1)); });
    a.querySelector('#snext')?.addEventListener('click', () => say(T.grid.stepNext()));
    a.querySelector('#sprev')?.addEventListener('click', () => say(T.grid.stepPrev()));
    a.querySelector('#sall')?.addEventListener('click', () => say(T.grid.showSteps(Infinity)));
    a.querySelector('#back')?.addEventListener('click', () => { T.grid.backToInput(); actions('input'); document.getElementById('fb').innerHTML = ''; T.grid.focusFirst(); });
    a.querySelector('#nxt')?.addEventListener('click', next);
    // Soustraction : les deux méthodes sont toujours montrées (cassage et écart constant)
    const c = items[T.i];
    if (state !== 'input' && c.op === 'sub' && !a.querySelector('#oth')) {
      const m2 = cfg.subMethod === 'ecart' ? 'cassage' : 'ecart', nm = m2 === 'ecart' ? 'écart constant' : 'cassage (emprunt)';
      a.insertAdjacentHTML('afterbegin', `<button class="btn ghost" id="oth">Voir aussi : ${nm}</button>`);
      a.querySelector('#oth').addEventListener('click', () => {
        const o = document.getElementById('other');
        if (o.innerHTML) { o.innerHTML = ''; return; }
        o.innerHTML = `<div class="box"><h3>La même soustraction, méthode ${nm}</h3><div class="gwrap">${gridHtml(layoutSub(c.terms[0], c.terms[1], { method: m2 }), { mode: 'static' })}</div></div>`;
        o.querySelector('.pg').style.setProperty('--cw', '44px');
      });
    }
    if (state !== 'input') a.querySelector('#nxt')?.focus({ preventScroll: true });
  }
  const say = (s) => { document.getElementById('fb').innerHTML = `<div class="fbk step"><b>Étape ${s.k} / ${s.total}.</b> ${s.say || ''}</div>`; };
  function verify() {
    if (T.grid.stepK >= 0) return;
    T.tries++;
    const r = T.grid.check();
    const fb = document.getElementById('fb');
    if (r.ok) {
      const first = T.tries === 1 && !T.sawCorr;
      T.res[T.i] = { ok: first, after: !first, c: items[T.i] };
      fb.innerHTML = `<div class="fbk ok"><b>${first ? 'Bravo, tout est juste !' : 'C’est juste maintenant !'}</b> ${T.grid.L.answer}</div>`;
      actions('done');
    } else {
      fb.innerHTML = `<div class="fbk ko"><b>Il y a une erreur dans la case entourée en rouge.</b> Les cases en vert avant elle sont justes. <button class="btn small ghost" id="hint2">Un indice</button></div>`;
      fb.querySelector('#hint2').addEventListener('click', () => { fb.querySelector('.fbk').insertAdjacentHTML('beforeend', `<br>💡 ${r.hint}`); fb.querySelector('#hint2').remove(); });
    }
  }
  function hint() {
    const r = T.grid.check();
    document.getElementById('fb').innerHTML = r.ok ? '<div class="fbk ok">Tout ce que tu as écrit est juste : clique sur « Vérifier ».</div>' : `<div class="fbk step">💡 ${r.hint}</div>`;
  }
  function next() {
    if (!T.res[T.i]) T.res[T.i] = { ok: false, after: false, c: items[T.i] };
    T.grid?.destroy(); T.grid = null; T.i++; show();
  }
  function bilan() {
    const ok = T.res.filter((r) => r.ok).length, after = T.res.filter((r) => r.after).length, n = items.length;
    setView(`<h1>Bilan de ma série</h1><p class="score">${ok} / ${n}</p>
      <p class="lead">${ok} calcul${ok > 1 ? 's' : ''} juste${ok > 1 ? 's' : ''} du premier coup${after ? `, ${after} corrigé${after > 1 ? 's' : ''} ensuite` : ''}.</p>
      ${n < count ? `<p class="vnote">Avec ces réglages, il n’existe que ${n} calculs différents.</p>` : ''}
      <div class="panel"><table class="table"><thead><tr><th>Calcul</th><th>Résultat</th><th></th></tr></thead><tbody>${T.res.map((r) => `<tr><td>${calcText(r.c)}</td><td>${layoutFor(r.c, cfg).answer}</td><td>${r.ok ? '✔ du premier coup' : r.after ? '↺ corrigé' : '✗ à revoir'}</td></tr>`).join('')}</tbody></table></div>
      <div class="actions"><button class="btn ghost" id="again">Une nouvelle série</button><span class="spacer"></span><button class="btn big" id="end">Terminer</button></div>`, { title: 'Bilan' });
    document.getElementById('again').addEventListener('click', () => runTraining(ctx, cfg, count, { onExit }));
    document.getElementById('end').addEventListener('click', () => (onExit ? onExit() : (location.hash = '#accueil')));
  }
  show();
  return items.length;
}
