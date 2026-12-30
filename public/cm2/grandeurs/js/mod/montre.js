// M1 — Montre à aiguilles : on fait tourner les aiguilles (souris, doigt, stylet, clavier).
// L'aiguille des heures avance avec les minutes : quand la grande aiguille passe le 12, l'heure change (comme une vraie montre).
// cfg : { h, m, s (départ, cadran de 12 h), sec: true (trotteuse), avancer: [[libellé, secondes], …] (faire avancer une durée) }
// valeur() → { h: 0 à 11, m, s, t: secondes depuis 12 h }
import { el, txt, COUL, FONT } from '../rep/svg.js';
import { glisser, ptSvg, historique, barre, brancherBarre, esc } from './commun.js';

const R = 100, pt = (a, l) => [Math.sin(a * Math.PI / 180) * l, -Math.cos(a * Math.PI / 180) * l];
const LONG = { h: 54, m: 82, s: 88 }, NOM = { h: 'Petite aiguille (heures)', m: 'Grande aiguille (minutes)', s: 'Trotteuse (secondes)' };
export function monterMontre(hote, cfg = {}, { change = () => {}, actif = () => true } = {}) {
  const sec = cfg.sec !== false, T0 = ((cfg.h || 0) % 12) * 3600 + (cfg.m || 0) * 60 + (sec ? cfg.s || 0 : 0);
  let t = T0;
  const H = historique({ t }, (e) => { t = e.t; dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-montre"><svg class="mm-svg" viewBox="-118 -118 236 236" role="group" aria-label="Montre à aiguilles : fais tourner les aiguilles" style="${FONT}"></svg>
    ${barre((cfg.avancer || []).map(([l, d]) => `<button type="button" class="btn ghost mod-b" data-av="${d}">${esc(l)}</button>`).join(''))}</div>`;
  const svg = hote.querySelector('svg');
  const fond = () => { let g = el('circle', { cx: 0, cy: 0, r: R, fill: '#fff', stroke: COUL.filet, 'stroke-width': 6 }); for (let k = 0; k < 60; k++) { const [x1, y1] = pt(k * 6, R - 4), [x2, y2] = pt(k * 6, R - (k % 5 ? 10 : 17)); g += el('line', { x1, y1, x2, y2, stroke: COUL.encre, 'stroke-width': k % 5 ? 1.2 : 2.6 }); } for (let k = 1; k <= 12; k++) { const [x, y] = pt(k * 30, R - 32); g += txt(x, y + 1, String(k), { 'font-size': 19, 'font-weight': 700 }); } return g; };
  const ang = () => ({ h: (t / 120) % 360, m: ((t % 3600) / 10) % 360, s: (t % 60) * 6 });
  const val = () => ({ h: Math.floor(t / 3600) % 12, m: Math.floor(t / 60) % 60, s: t % 60, t });
  function aiguille(k, a) {
    const [x, y] = pt(a, LONG[k]), [qx, qy] = pt(a + 180, k === 's' ? 20 : 12), w = { h: 10, m: 6, s: 2 }[k], c = { h: COUL.encre, m: COUL.bleu, s: COUL.rouge }[k], v = val();
    const now = k === 'h' ? (v.h || 12) : k === 'm' ? v.m : v.s, max = k === 'h' ? 12 : 59;
    return `<g class="mm-a mm-${k}" data-k="${k}" tabindex="0" role="slider" aria-label="${NOM[k]}" aria-valuemin="${k === 'h' ? 1 : 0}" aria-valuemax="${max}" aria-valuenow="${now}">`
      + el('line', { x1: qx, y1: qy, x2: x, y2: y, stroke: 'transparent', 'stroke-width': 30, 'stroke-linecap': 'round' })
      + el('line', { x1: qx, y1: qy, x2: x, y2: y, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' })
      + el('circle', { cx: x, cy: y, r: k === 's' ? 9 : 13, fill: c, 'fill-opacity': 0.18, stroke: c, 'stroke-width': 2 }) + '</g>';
  }
  function dessin() { const A = ang(); svg.innerHTML = fond() + aiguille('h', A.h) + aiguille('m', A.m) + (sec ? aiguille('s', A.s) : '') + el('circle', { cx: 0, cy: 0, r: 6, fill: COUL.encre }); }
  /** Pose une aiguille à l'angle a (degrés). La grande aiguille entraîne la petite ; la trotteuse n'entraîne rien. */
  function poser(k, a) {
    a = ((a % 360) + 360) % 360; const v = val();
    if (k === 'm') { const m = Math.round(a / 6) % 60; let h = v.h; if (v.m >= 45 && m < 15) h = (h + 1) % 12; else if (v.m < 15 && m >= 45) h = (h + 11) % 12; t = h * 3600 + m * 60 + v.s; }
    else if (k === 's') t = v.h * 3600 + v.m * 60 + (Math.round(a / 6) % 60);
    else { const h = ((Math.round((a - v.m / 2) / 30) % 12) + 12) % 12; t = h * 3600 + v.m * 60 + v.s; }
  }
  let k0 = null;
  glisser(svg, {
    // l'aiguille saisie : celle dont le bout est le plus près du doigt (la petite aiguille reste saisissable quand les aiguilles se superposent)
    debut(e) { if (!actif()) return false; const p = ptSvg(svg, e); if (Math.hypot(p.x, p.y) > R + 8) return false; const A = ang(); k0 = ['h', 'm', ...(sec ? ['s'] : [])].map((k) => { const [x, y] = pt(A[k], LONG[k]); return [k, Math.hypot(p.x - x, p.y - y)]; }).sort((a, b) => a[1] - b[1])[0][0]; return true; },
    bouge(e) { const p = ptSvg(svg, e); poser(k0, Math.atan2(p.x, -p.y) * 180 / Math.PI); dessin(); change(); },
    fin() { H.noter({ t }); dessin(); svg.querySelector(`[data-k="${k0}"]`)?.focus({ preventScroll: true }); },
  });
  svg.addEventListener('keydown', (e) => {
    const g = e.target.closest('[data-k]'); if (!g || !actif()) return; const k = g.dataset.k, U = { h: 3600, m: 60, s: 1 }[k];
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]; if (!d) return; e.preventDefault();
    if (k === 's') { const v = val(); t = v.h * 3600 + v.m * 60 + ((v.s + d + 60) % 60); } else t = (t + d * U + 43200) % 43200;
    H.noter({ t }); dessin(); svg.querySelector(`[data-k="${k}"]`).focus({ preventScroll: true }); change();
  });
  hote.querySelectorAll('[data-av]').forEach((b) => b.addEventListener('click', () => { if (!actif()) return; t = (((t + Number(b.dataset.av)) % 43200) + 43200) % 43200; H.noter({ t }); dessin(); change(); }));
  brancherBarre(hote, H); dessin();
  return { valeur: val, remettre: () => H.remettre(), annuler: () => H.annuler(), poser: (h, m, s = 0) => { t = (h % 12) * 3600 + m * 60 + s; H.noter({ t }); dessin(); change(); } };
}
