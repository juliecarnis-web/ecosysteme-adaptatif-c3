// BEX (banque d'exercices, A4 paysage) : recto = l'exercice ; verso = la correction écrite comme dans le cahier,
// opérations posées en cursive sur Seyès (seyes.js). Utilisé par l'espace enseignant et par le prototype.
import { REGLAGES, TITRE } from '../reglages.js';
import { parseDec, fmt } from './num.js';
import { layoutAdd, layoutSub, layoutMul, layoutDiv } from './layout.js';
import { versoSvg, setMeasure } from './seyes.js';
import { NOTIONS } from '../content/notions.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SIGN = { add: '+', sub: '−', mul: '×', div: '÷' };
// Typographie : espace insécable avant : ; ! ? et dans les guillemets
export const typo = (s) => String(s).replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ');

/** Opération posée d'un item [label, op, a, b] ; opts = méthode de la classe (cassage, zéros de décalage). */
export function itemLayout([, op, ...xs], opts = {}) {
  const T = xs.map(parseDec);
  if (op === 'add') return layoutAdd(T);
  if (op === 'sub') return layoutSub(T[0], T[1], { method: opts.subMethod || 'cassage' });
  if (op === 'mul') return layoutMul(T[0], T[1], { shift: opts.shift || 'zeros' });
  return layoutDiv(T[0], Number(T[1].m), { mode: T[0].s ? 'decimal' : 'reste' });
}
/** Lignes écrites sous l'opération (division : D = (q × d) + r). */
export function itemLines(it, L) {
  if (it[1] !== 'div') return [];
  const A = parseDec(it[2]);
  return [`${fmt(A)} = (${fmt(L.quot)} × ${it[3]}) + ${String(L.rest)}`];
}
export const titreCahier = (ex) => `${REGLAGES.nom} : ${NOTIONS[ex.chap].title} (${ex.n})`;

export function buildBex(root, list, opts = {}) {
  // mesure réelle de l'écriture cursive (en carreaux)
  const cv = document.createElement('canvas').getContext('2d');
  setMeasure((t, fsCar) => { cv.font = `300 100px "Playwrite FR Moderne"`; return (cv.measureText(t).width / 100) * fsCar; });
  const html = list.map((ex) => {
    const items = ex.items.map((it) => { const L = itemLayout(it, opts); return { label: it[0], L, lines: itemLines(it, L) }; });
    const v = versoSvg(items, titreCahier(ex));
    ex._z = v.z; ex._over = v.over;
    const recto = `<section class="bsheet brecto" data-n="${ex.n}">
      <header class="btop"><span class="logo" aria-hidden="true"></span><b>${TITRE}</b><span class="bsub">Banque d’exercices · ${esc(NOTIONS[ex.chap].title)}</span><span class="bnum">${ex.n}</span></header>
      <div class="bbody"><article class="xex"><p class="xcons">${esc(typo(ex.consigne))}</p>
        <ul class="xops">${ex.items.map((it) => `<li>${it[0] ? `${it[0]} ` : ''}${esc(it[2])} ${SIGN[it[1]]} ${esc(it[3])}</li>`).join('')}</ul></article></div></section>`;
    const verso = `<section class="bsheet bverso" data-c="${ex.n}" data-z="${v.z}">
      <header class="btop"><span class="bsub">Correction de l’exercice</span><span class="bnum">${ex.n}</span><span class="bch">${esc(NOTIONS[ex.chap].title)}</span></header>
      <div class="bseyes">${v.svg}</div></section>`;
    return recto + verso;
  }).join('');
  root.innerHTML = `<div class="xpaper bex">${html}</div>`;
  // recto : le plus grand texte qui tient, jamais sous 14 pt
  const over = [];
  root.querySelectorAll('.brecto').forEach((r) => {
    const box = r.querySelector('.bbody'); let z = 3;
    const ok = () => box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1;
    box.style.setProperty('--bz', z);
    while (!ok() && z > 1.17) { z = Math.max(1.17, z - 0.05); box.style.setProperty('--bz', z.toFixed(2)); }
    if (!ok()) over.push(r.dataset.n);
  });
  return { versos: list.map((e) => ({ n: e.n, z: e._z, over: e._over })), rectoOver: over };
}
