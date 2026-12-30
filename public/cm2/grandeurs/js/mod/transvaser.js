// M10 — Transvasements : deux récipients sans graduations intermédiaires (seule leur contenance est connue) et un robinet.
// Remplir un récipient, le vider, ou verser l'un dans l'autre jusqu'à ce que l'un soit vide ou l'autre plein. But : obtenir une quantité donnée.
// Chaque action est écrite dans le journal ; « Annuler » revient en arrière.
// cfg : { a, b (contenances, en L), cible } · valeur() → { A, B, n (nombre d'actions), journal }
import { historique, barre, brancherBarre, esc } from './commun.js';
import { recipient } from '../rep/recipient.js';

export const ACTIONS = { RA: 'Remplir A', RB: 'Remplir B', VA: 'Vider A', VB: 'Vider B', AB: 'Verser A dans B', BA: 'Verser B dans A' };
export function agir(a, b, [A, B], k) {
  if (k === 'RA') return [a, B]; if (k === 'RB') return [A, b]; if (k === 'VA') return [0, B]; if (k === 'VB') return [A, 0];
  if (k === 'AB') { const x = Math.min(A, b - B); return [A - x, B + x]; } const x = Math.min(B, a - A); return [A + x, B - x];
}
/** Le chemin le plus court (en nombre d'actions) jusqu'à la quantité cible dans l'un des deux récipients (largeur d'abord). */
export function solution(a, b, cible) {
  const vu = new Map([['0,0', null]]), F = [[0, 0]];
  while (F.length) { const e = F.shift(); if (e[0] === cible || e[1] === cible) { const L = []; let k = e.join(); while (vu.get(k)) { const [p, act] = vu.get(k); L.unshift([act, k.split(',').map(Number)]); k = p; } return L; }
    for (const act of Object.keys(ACTIONS)) { const f = agir(a, b, e, act), kf = f.join(); if (!vu.has(kf)) { vu.set(kf, [e.join(), act]); F.push(f); } } }
  return null;
}
export function monterTransvaser(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  let E = { A: 0, B: 0, J: [] };
  const H = historique(E, (e) => { E = { ...e, J: [...e.J] }; dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-tv"><div class="tv-vue"></div><p class="tv-etat" aria-live="polite"></p><div class="tv-b" role="group" aria-label="Actions">${Object.entries(ACTIONS).map(([k, l]) => `<button type="button" class="btn ghost mod-b" data-k="${k}">${esc(l.replace(' A', ` A (${cfg.a} L)`).replace(' B', ` B (${cfg.b} L)`).replace('A (' + cfg.a + ' L) dans B (' + cfg.b + ' L)', 'A dans B').replace('B (' + cfg.b + ' L) dans A (' + cfg.a + ' L)', 'B dans A'))}</button>`).join('')}</div><ol class="tv-j"></ol>${barre()}</div>`;
  const vue = hote.querySelector('.tv-vue');
  function dessin() {
    const M = Math.max(cfg.a, cfg.b), r = (nom, cap, v) => `<figure class="tv-r" style="--h:${(0.35 + 0.65 * cap / M).toFixed(3)}">${recipient({ max: cap, pas: 1, etiquettes: 1, u: 'L', niveau: v, sansGrad: true })}<figcaption><b>${nom}</b> contient <b>${v} L</b></figcaption></figure>`; // hauteur selon la contenance
    vue.innerHTML = r('A', cfg.a, E.A) + r('B', cfg.b, E.B);
    hote.querySelector('.tv-etat').textContent = E.A === cfg.cible || E.B === cfg.cible ? `Tu as obtenu ${cfg.cible} L !` : `But : obtenir ${cfg.cible} L dans l’un des récipients.`;
    hote.querySelector('.tv-j').innerHTML = E.J.map((k, i) => `<li>${esc(ACTIONS[k])}</li>`).join('');
  }
  hote.querySelectorAll('[data-k]').forEach((btn) => btn.addEventListener('click', () => {
    if (!actif()) return; const [A, B] = agir(cfg.a, cfg.b, [E.A, E.B], btn.dataset.k); if (A === E.A && B === E.B) return;
    E = { A, B, J: [...E.J, btn.dataset.k] }; H.noter(E); dessin(); change();
  }));
  brancherBarre(hote, H); dessin();
  return { valeur: () => ({ A: E.A, B: E.B, n: E.J.length, journal: [...E.J] }), remettre: () => H.remettre(), annuler: () => H.annuler(), jouer: (L) => { for (const k of L) { const [A, B] = agir(cfg.a, cfg.b, [E.A, E.B], k); E = { A, B, J: [...E.J, k] }; } H.noter(E); dessin(); change(); } };
}
