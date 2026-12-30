// M4 — Règle graduée. Trois façons de s'en servir :
//   construire : on étire une baguette depuis le 0 (ou depuis le bout de segments déjà posés : cfg.base) jusqu'à la longueur voulue ;
//   reperes    : un objet est posé sur la règle, pas au 0 ; on fait glisser deux repères rouges sur ses deux bouts (lecture par différence) ;
//   mesurer    : on fait glisser l'objet le long de la règle (ancien mode, gardé pour la compatibilité).
// Tout est aimanté au millimètre ; souris, doigt, stylet ; clavier (flèches : 1 mm, Page : 1 cm ; Tab passe d'un repère à l'autre).
// cfg : { cm, mode, mm0 (construire : longueur de départ), base: [mm, …] (construire : segments déjà posés, bout à bout),
//         objet, depart, mm (reperes / mesurer : l'objet), a0, b0 (reperes : positions de départ des repères, en mm) }
// valeur() → construire : { mm (la baguette de l'élève), total } · reperes : { a, b } (positions des repères, a ≤ b) · mesurer : { depart, mm }
import { el, txt, COUL, FONT } from '../rep/svg.js';
import { objet as dessinObjet, MM } from '../rep/regle.js';
import { glisser, ptSvg, historique, barre, brancherBarre, clamp } from './commun.js';

const K = 5; // 1 mm = 5 unités
const COULS = ['#7e57c2', '#26a69a', '#ef6c00'];
export function monterRegle(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  const n = cfg.cm || 12, W = n * 10 * K, mode = cfg.mode || 'construire', base = cfg.base || [], b0 = base.reduce((s, x) => s + x, 0);
  let d = cfg.depart ?? (mode === 'construire' ? 0 : 30), L = mode === 'construire' ? (cfg.mm0 ?? 10) : cfg.mm;
  let R = { a: cfg.a0 ?? 2, b: cfg.b0 ?? n * 10 - 2 }, pris = 'a';
  const etat = () => ({ d, L, R: { ...R } });
  const H = historique(etat(), (e) => { d = e.d; L = e.L; R = { ...e.R }; dessin(); change(); });
  const haut = mode === 'reperes' ? 96 : 70;
  hote.innerHTML = `<div class="mod mod-regle"><svg class="rg-svg" viewBox="-24 -${haut} ${W + 48} ${haut + 80}" style="${FONT}" role="group" aria-label="Règle graduée de ${n} cm"></svg>${barre()}</div>`;
  const svg = hote.querySelector('svg');
  const mmTxt = (x) => `${Math.floor(x / 10)}${x % 10 ? `,${x % 10}` : ''} cm`;
  function dessin() {
    let g = el('rect', { x: -14, y: 0, width: W + 28, height: 62, rx: 4, fill: '#fff8d6', stroke: COUL.encre, 'stroke-width': 1.5 });
    for (let k = 0; k <= n * 10; k++) { const x = k * K, l = k % 10 ? (k % 5 ? 9 : 15) : 22; g += el('line', { x1: x, y1: 0, x2: x, y2: l, stroke: COUL.encre, 'stroke-width': k % 10 ? 0.9 : 1.6 }); if (!(k % 10)) g += txt(x, 38, String(k / 10), { 'font-size': 15, 'font-weight': 700, fill: COUL.encre }); }
    g += txt(W + 2, 56, 'cm', { 'font-size': 12, fill: COUL.gris, 'text-anchor': 'end' });
    const y = -22;
    if (mode === 'construire') {
      let x = 0;
      base.forEach((m, i) => { g += el('rect', { x: x * K, y: y - 9, width: m * K, height: 18, fill: COULS[i % 3], stroke: COUL.encre, 'stroke-width': 1.5 }) + txt((x + m / 2) * K, y - 16, `segment ${i + 1}`, { 'font-size': 12, fill: COUL.encre }); x += m; });
      const x0 = b0 * K, x1 = (b0 + L) * K;
      g += el('rect', { x: x0, y: y - 9, width: Math.max(2, x1 - x0), height: 18, rx: 3, fill: '#8d6e63', stroke: COUL.encre, 'stroke-width': 1.5 });
      if (base.length) g += txt((x0 + x1) / 2, y - 16, 'à construire', { 'font-size': 12, 'font-weight': 700, fill: '#5d4037' });
      g += `<g class="rg-poignee" tabindex="0" role="slider" aria-label="Bout de la baguette" aria-valuemin="1" aria-valuemax="${n * 10 - b0}" aria-valuenow="${L}" aria-valuetext="${mmTxt(L)}">${el('circle', { cx: x1, cy: y, r: 24, fill: COUL.filet, 'fill-opacity': 0.25, stroke: COUL.filet, 'stroke-width': 2 })}${el('circle', { cx: x1, cy: y, r: 6, fill: COUL.filet })}</g>`;
    } else if (mode === 'reperes') {
      const o0 = cfg.depart * K, o1 = (cfg.depart + cfg.mm) * K;
      g += K === MM ? dessinObjet({ type: cfg.objet || 'barre', depart: cfg.depart, mm: cfg.mm }, y) : el('rect', { x: o0, y: y - 11, width: o1 - o0, height: 22, fill: '#f2b632' });
      for (const k of ['a', 'b']) {
        const x = R[k] * K, on = pris === k;
        g += `<g class="rg-repere" data-r="${k}" tabindex="0" role="slider" aria-label="Repère ${k === 'a' ? 'de gauche' : 'de droite'}" aria-valuemin="0" aria-valuemax="${n * 10}" aria-valuenow="${R[k]}" aria-valuetext="${mmTxt(R[k])}">`
          + el('line', { x1: x, y1: -78, x2: x, y2: 24, stroke: COUL.rouge, 'stroke-width': on ? 3 : 2, 'stroke-dasharray': '6 4' })
          + el('path', { d: `M${x - 16} -92 L${x + 16} -92 L${x} -70 Z`, fill: COUL.rouge, stroke: '#fff', 'stroke-width': 1.5 })
          + el('rect', { x: x - 24, y: -96, width: 48, height: 120, fill: 'transparent' }) + '</g>';
      }
    } else {
      const x0 = d * K, x1 = (d + L) * K, p = Math.min(28, L * K * 0.2);
      g += `<g class="rg-objet" tabindex="0" role="slider" aria-label="Objet à mesurer : fais-le glisser le long de la règle" aria-valuemin="0" aria-valuemax="${n * 10 - L}" aria-valuenow="${d}">`
        + el('rect', { x: x0, y: y - 26, width: x1 - x0, height: 52, fill: 'transparent' })
        + el('rect', { x: x0, y: y - 11, width: x1 - x0 - p, height: 22, fill: '#f2b632', stroke: COUL.encre, 'stroke-width': 1.5 })
        + el('path', { d: `M${x1 - p} ${y - 11} L${x1} ${y} L${x1 - p} ${y + 11} Z`, fill: '#f5deb3', stroke: COUL.encre, 'stroke-width': 1.5 }) + '</g>';
    }
    svg.innerHTML = g;
  }
  let dx = 0;
  glisser(svg, {
    debut(e) {
      if (!actif()) return false; const p = ptSvg(svg, e);
      if (mode === 'construire') return Math.abs(p.x - (b0 + L) * K) < 60 || p.y < 0;
      if (mode === 'reperes') { if (p.y > 30) return false; pris = Math.abs(p.x - R.a * K) <= Math.abs(p.x - R.b * K) ? 'a' : 'b'; return true; }
      if (p.y > 0 || p.x < d * K - 20 || p.x > (d + L) * K + 20) return false; dx = p.x / K - d; return true;
    },
    bouge(e) {
      const p = ptSvg(svg, e);
      if (mode === 'construire') L = clamp(Math.round(p.x / K) - b0, 1, n * 10 - b0);
      else if (mode === 'reperes') R[pris] = clamp(Math.round(p.x / K), 0, n * 10);
      else d = clamp(Math.round(p.x / K - dx), 0, n * 10 - L);
      dessin(); change();
    },
    fin() { H.noter(etat()); (svg.querySelector(mode === 'reperes' ? `[data-r="${pris}"]` : '[tabindex]'))?.focus({ preventScroll: true }); },
  });
  svg.addEventListener('focusin', (e) => { const r = e.target.closest?.('[data-r]'); if (r && pris !== r.dataset.r) { pris = r.dataset.r; dessin(); svg.querySelector(`[data-r="${pris}"]`).focus({ preventScroll: true }); } });
  svg.addEventListener('keydown', (e) => {
    const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (!s || !actif()) return; e.preventDefault();
    if (mode === 'construire') L = clamp(L + s, 1, n * 10 - b0); else if (mode === 'reperes') R[pris] = clamp(R[pris] + s, 0, n * 10); else d = clamp(d + s, 0, n * 10 - L);
    H.noter(etat()); dessin(); (svg.querySelector(mode === 'reperes' ? `[data-r="${pris}"]` : '[tabindex]'))?.focus({ preventScroll: true }); change();
  });
  brancherBarre(hote, H); dessin();
  const valeur = () => (mode === 'construire' ? { mm: L, total: b0 + L, depart: 0 } : mode === 'reperes' ? { a: Math.min(R.a, R.b), b: Math.max(R.a, R.b) } : { depart: d, mm: L });
  return {
    valeur, remettre: () => H.remettre(), annuler: () => H.annuler(),
    fixer: (x, y) => { if (mode === 'construire') L = x; else if (mode === 'reperes') R = { a: x, b: y }; else d = x; H.noter(etat()); dessin(); change(); },
  };
}
