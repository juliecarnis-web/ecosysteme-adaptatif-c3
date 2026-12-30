// M7 — Quadrillage : colorier des carreaux (aire) ou repasser sur le contour d'une figure, côté de carreau par côté de carreau (périmètre).
// Aire : toucher un carreau le colorie ou l'efface ; en glissant, on colorie plusieurs carreaux. Contour : toucher un côté le repasse ou l'efface.
// Clavier : flèches pour se déplacer, Entrée ou Espace pour colorier (ou repasser).
// cfg : { mode: 'aire' | 'contour', cols, rows, lignes (figure de départ, mode contour), depart: ['x,y', …] (carreaux déjà coloriés, mode aire),
//   demi: true (toucher un carreau le fait passer : vide → colorié → demi-carreau → vide), modele: { w, h, nom } (rectangle de référence dessiné en pointillés en haut à gauche) }
// valeur() → aire : ['x,y', …] (un demi-carreau s'écrit 'x,y/') ; contour : ['h:x,y' (côté horizontal au-dessus du carreau x,y) | 'v:x,y' (côté vertical à gauche du carreau x,y), …]
import { el, COUL, uid } from '../rep/svg.js';
import { casesDe } from '../rep/quadrillage.js';
import { glisser, ptSvg, historique, barre, brancherBarre } from './commun.js';

const C = 44;
export function monterGrille(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  const contour = cfg.mode === 'contour', fig = contour ? casesDe({ lignes: cfg.lignes }) : new Set(), m = contour ? 1 : 0;
  const cols = cfg.cols || (contour ? cfg.lignes[0].length : 8), rows = cfg.rows || (contour ? cfg.lignes.length : 6), W = (cols + 2 * m) * C, Hh = (rows + 2 * m) * C;
  let S = new Set(cfg.depart || []), foc = contour ? 'h:0,0' : '0,0';
  const etat = (k) => (S.has(k) ? 1 : S.has(k + '/') ? 2 : 0), poser = (k, e) => { S.delete(k); S.delete(k + '/'); if (e === 1) S.add(k); if (e === 2) S.add(k + '/'); };
  const H = historique({ S: [...S] }, (e) => { S = new Set(e.S); dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-grille"><svg class="gr-svg" viewBox="-6 -6 ${W + 12} ${Hh + 12}" tabindex="0" role="application" aria-label="${contour ? 'Figure sur quadrillage : repasse sur chaque côté du contour (flèches pour te déplacer, Entrée pour repasser)' : 'Quadrillage : colorie des carreaux (flèches pour te déplacer, Entrée pour colorier)'}"></svg><p class="sr-only" aria-live="polite"></p>${barre()}</div>`;
  const svg = hote.querySelector('svg'), id = uid('gh');
  const X = (x) => (x + m) * C, Y = (y) => (y + m) * C;
  function dessin() {
    let g = `<defs><pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${COUL.filet}" stroke-opacity=".35" stroke-width="3"/></pattern></defs>`;
    for (let x = 0; x <= cols + 2 * m; x++) g += el('line', { x1: x * C, y1: 0, x2: x * C, y2: Hh, stroke: '#c9d3ea', 'stroke-width': 1 });
    for (let y = 0; y <= rows + 2 * m; y++) g += el('line', { x1: 0, y1: y * C, x2: W, y2: y * C, stroke: '#c9d3ea', 'stroke-width': 1 });
    if (contour) {
      for (const c of fig) { const [x, y] = c.split(',').map(Number); g += el('rect', { x: X(x), y: Y(y), width: C, height: C, fill: COUL.bleuClair, stroke: COUL.filet, 'stroke-width': 1.2 }); }
      for (const s of S) { const [t, xy] = s.split(':'), [x, y] = xy.split(',').map(Number); g += t === 'h' ? el('line', { x1: X(x), y1: Y(y), x2: X(x + 1), y2: Y(y), stroke: COUL.rouge, 'stroke-width': 7, 'stroke-linecap': 'round' }) : el('line', { x1: X(x), y1: Y(y), x2: X(x), y2: Y(y + 1), stroke: COUL.rouge, 'stroke-width': 7, 'stroke-linecap': 'round' }); }
      const [t, xy] = foc.split(':'), [x, y] = xy.split(',').map(Number);
      g += `<g class="gr-foc">${t === 'h' ? el('rect', { x: X(x) + 4, y: Y(y) - 7, width: C - 8, height: 14, rx: 6, fill: 'none', stroke: COUL.encre, 'stroke-width': 2, 'stroke-dasharray': '4 3' }) : el('rect', { x: X(x) - 7, y: Y(y) + 4, width: 14, height: C - 8, rx: 6, fill: 'none', stroke: COUL.encre, 'stroke-width': 2, 'stroke-dasharray': '4 3' })}</g>`;
    } else {
      for (const c of S) { const [x, y] = c.replace('/', '').split(',').map(Number); if (c.endsWith('/')) { const pts = `${X(x)},${Y(y)} ${X(x)},${Y(y) + C} ${X(x) + C},${Y(y) + C}`; g += el('polygon', { points: pts, fill: COUL.bleuClair, stroke: COUL.filet, 'stroke-width': 2, 'stroke-linejoin': 'round' }) + el('polygon', { points: pts, fill: `url(#${id})` }); } else g += el('rect', { x: X(x), y: Y(y), width: C, height: C, fill: COUL.bleuClair, stroke: COUL.filet, 'stroke-width': 2 }) + el('rect', { x: X(x), y: Y(y), width: C, height: C, fill: `url(#${id})` }); }
      const [x, y] = foc.split(',').map(Number); g += `<g class="gr-foc">${el('rect', { x: X(x) + 3, y: Y(y) + 3, width: C - 6, height: C - 6, rx: 4, fill: 'none', stroke: COUL.encre, 'stroke-width': 2, 'stroke-dasharray': '4 3' })}</g>`;
    }
    if (cfg.modele) { const { w, h, nom } = cfg.modele; g += el('rect', { x: X(0), y: Y(0), width: w * C, height: h * C, fill: 'none', stroke: COUL.rouge, 'stroke-width': 4, 'stroke-dasharray': '10 6', 'pointer-events': 'none' }) + `<text class="gr-r" x="${X(0) + 8}" y="${Y(0) + 26}" font-size="24" fill="${COUL.rouge}" pointer-events="none">${nom}</text>`; }
    svg.innerHTML = g;
  }
  /** Élément touché : un carreau (aire) ou le côté le plus proche (contour). */
  function cible(p) {
    const gx = p.x / C - m, gy = p.y / C - m;
    if (!contour) { const x = Math.floor(gx), y = Math.floor(gy); return x >= 0 && y >= 0 && x < cols && y < rows ? `${x},${y}` : null; }
    const fx = gx - Math.floor(gx), fy = gy - Math.floor(gy), dh = Math.min(fy, 1 - fy), dv = Math.min(fx, 1 - fx);
    if (Math.min(dh, dv) > 0.3) return null;
    return dh < dv ? `h:${Math.floor(gx)},${Math.round(gy)}` : `v:${Math.round(gx)},${Math.floor(gy)}`;
  }
  const dire = (t) => { hote.querySelector('[aria-live]').textContent = t; };
  let peint = null;
  glisser(svg, {
    debut(e) { if (!actif()) return false; const k = cible(ptSvg(svg, e)); if (!k) return false; foc = k; if (contour) { peint = !S.has(k); S[peint ? 'add' : 'delete'](k); } else { peint = cfg.demi ? (etat(k) + 1) % 3 : etat(k) ? 0 : 1; poser(k, peint); } dessin(); change(); return true; },
    bouge(e) { if (contour) return; const k = cible(ptSvg(svg, e)); if (k && etat(k) !== peint) { poser(k, peint); foc = k; dessin(); change(); } },
    fin() { H.noter({ S: [...S] }); },
  });
  svg.addEventListener('keydown', (e) => {
    if (!actif()) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (contour) S.has(foc) ? S.delete(foc) : S.add(foc); else poser(foc, cfg.demi ? (etat(foc) + 1) % 3 : etat(foc) ? 0 : 1); H.noter({ S: [...S] }); dessin(); change(); dire(contour ? (S.has(foc) ? 'Côté repassé' : 'Effacé') : ['Effacé', 'Carreau colorié', 'Demi-carreau colorié'][etat(foc)]); return; }
    const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]; if (!d) return; e.preventDefault();
    if (!contour) { const [x, y] = foc.split(',').map(Number); foc = `${Math.max(0, Math.min(cols - 1, x + d[0]))},${Math.max(0, Math.min(rows - 1, y + d[1]))}`; }
    else { // on parcourt les côtés : horizontaux avec ← →, verticaux avec ↑ ↓ ; Tab passe de l'un à l'autre
      const [t, xy] = foc.split(':'); let [x, y] = xy.split(',').map(Number);
      if (d[0]) { if (t === 'h') x = Math.max(-1, Math.min(cols, x + d[0])); else { foc = `h:${x},${y}`; dessin(); return; } }
      else if (t === 'v') y = Math.max(-1, Math.min(rows, y + d[1])); else { foc = `v:${x},${y}`; dessin(); return; }
      foc = `${t}:${x},${y}`;
    }
    dessin();
  });
  brancherBarre(hote, H); dessin();
  return { valeur: () => [...S], remettre: () => H.remettre(), annuler: () => H.annuler(), fixer: (L) => { S = new Set(L); H.noter({ S: [...S] }); dessin(); change(); } };
}
/** Côtés du contour d'une figure, dans la notation de valeur() (contour). */
export function cotesContour(lignes) {
  const F = casesDe({ lignes }), B = [];
  for (const c of F) { const [x, y] = c.split(',').map(Number); if (!F.has(`${x},${y - 1}`)) B.push(`h:${x},${y}`); if (!F.has(`${x},${y + 1}`)) B.push(`h:${x},${y + 1}`); if (!F.has(`${x - 1},${y}`)) B.push(`v:${x},${y}`); if (!F.has(`${x + 1},${y}`)) B.push(`v:${x + 1},${y}`); }
  return B;
}
