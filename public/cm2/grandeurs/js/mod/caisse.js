// M2 — Caisse : on pose des pièces et des billets (vos illustrations) dans un ou deux plateaux.
// Toucher ou cliquer une pièce de la caisse la pose dans le plateau choisi ; on peut aussi la faire glisser jusqu'au plateau (aimantée).
// Toucher une pièce du plateau la remet dans la caisse. Clavier : Entrée sur une pièce de la caisse ; Entrée ou Suppr sur une pièce du plateau.
// cfg : { plateaux: ['Ma monnaie'] ou ['Première façon', 'Deuxième façon'], valeurs: [centimes disponibles], sans: [valeurs épuisées, barrées], total: false }
// valeur() → [[centimes…], …] (un tableau par plateau)
import { unite, taille } from '../rep/monnaie.js';
import { VALEURS, nomValeur, estBillet, ecrireEuros } from '../gm/dec.js';
import { historique, barre, brancherBarre, esc } from './commun.js';

/** Taille d'affichage : les pièces gardent leurs proportions ; un billet fait environ deux pièces de 2 €. */
const px = (v, k) => Math.round((estBillet(v) ? 118 : taille(v)[0] * 0.85) * k);
const nom = (v) => (estBillet(v) ? `billet de ${nomValeur(v)}` : `pièce de ${nomValeur(v)}`);
export function monterCaisse(hote, cfg = {}, { change = () => {}, actif = () => true } = {}) {
  const P = cfg.plateaux || ['Ma monnaie'], V = cfg.valeurs || [...VALEURS].reverse();
  let pl = P.map(() => []), act = 0;
  const H = historique({ pl }, (e) => { pl = e.pl; dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-caisse"><div class="ca-plateaux">${P.map((t, i) => `<section class="ca-pl" data-pl="${i}"><h3><button type="button" class="ca-choix" data-act="${i}" aria-pressed="${i === act}">${esc(t)}</button></h3><div class="ca-zone" aria-live="polite"></div>${cfg.total ? '<p class="ca-tot"></p>' : ''}</section>`).join('')}</div>
    <div class="ca-caisse" role="group" aria-label="La caisse : touche une pièce ou un billet pour le poser">${V.map((v) => ((cfg.sans || []).includes(v) ? `<span class="ca-src ca-epuise" aria-label="Plus de ${nom(v)}s dans la caisse">${unite(v, px(v, 1))}<b>épuisé</b></span>` : `<button type="button" class="ca-src" data-v="${v}" aria-label="Poser une ${nom(v)}">${unite(v, px(v, 1))}</button>`)).join('')}</div>${barre()}</div>`;
  const zones = [...hote.querySelectorAll('.ca-zone')];
  function dessin() {
    zones.forEach((z, i) => { z.innerHTML = pl[i].length ? pl[i].map((v, k) => `<button type="button" class="ca-el" data-i="${k}" aria-label="Enlever la ${nom(v)}">${unite(v, px(v, 0.9))}</button>`).join('') : '<span class="vnote">Vide</span>'; });
    hote.querySelectorAll('.ca-choix').forEach((b, i) => b.setAttribute('aria-pressed', String(i === act)));
    hote.querySelectorAll('.ca-pl').forEach((s, i) => s.classList.toggle('actif', i === act));
    if (cfg.total) hote.querySelectorAll('.ca-tot').forEach((p, i) => { p.textContent = `Total : ${ecrireEuros(pl[i].reduce((a, b) => a + b, 0))}`; });
  }
  const poser = (v, i = act) => { if (!actif()) return; pl = pl.map((L, k) => (k === i ? [...L, v].sort((a, b) => b - a) : L)); H.noter({ pl }); dessin(); change(); };
  hote.querySelectorAll('.ca-choix').forEach((b) => b.addEventListener('click', () => { act = Number(b.dataset.act); dessin(); }));
  // glisser une pièce de la caisse vers un plateau (sinon : un simple toucher la pose dans le plateau choisi)
  hote.querySelectorAll('button.ca-src').forEach((b) => {
    let fantome = null, x0 = 0, y0 = 0, parti = false;
    b.style.touchAction = 'none';
    b.addEventListener('pointerdown', (e) => { if (!actif() || (e.pointerType === 'mouse' && e.button)) return; x0 = e.clientX; y0 = e.clientY; parti = false; b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove', (e) => {
      if (!b.hasPointerCapture(e.pointerId)) return;
      if (!parti && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) { parti = true; fantome = b.firstElementChild.cloneNode(true); fantome.classList.add('ca-fantome'); document.body.append(fantome); }
      if (fantome) { fantome.style.left = `${e.clientX}px`; fantome.style.top = `${e.clientY}px`; const z = document.elementFromPoint(e.clientX, e.clientY)?.closest('.ca-pl'); hote.querySelectorAll('.ca-pl').forEach((s) => s.classList.toggle('vise', s === z)); }
    });
    const fin = (e) => { if (!b.hasPointerCapture(e.pointerId)) return; b.releasePointerCapture(e.pointerId); if (parti) { fantome?.remove(); fantome = null; const z = document.elementFromPoint(e.clientX, e.clientY)?.closest('.ca-pl'); hote.querySelectorAll('.ca-pl').forEach((s) => s.classList.remove('vise')); if (z && hote.contains(z)) poser(Number(b.dataset.v), Number(z.dataset.pl)); b.dataset.glisse = '1'; } };
    b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', (e) => { fantome?.remove(); fantome = null; fin(e); });
    b.addEventListener('click', () => { if (b.dataset.glisse) { delete b.dataset.glisse; return; } poser(Number(b.dataset.v)); });
  });
  hote.querySelectorAll('.ca-zone').forEach((z, i) => {
    const enlever = (k) => { if (!actif()) return; pl = pl.map((L, j) => (j === i ? L.filter((_, x) => x !== k) : L)); H.noter({ pl }); dessin(); change(); const r = z.querySelectorAll('.ca-el'); (r[Math.min(k, r.length - 1)] || hote.querySelector('.ca-src')).focus({ preventScroll: true }); };
    z.addEventListener('click', (e) => { const b = e.target.closest('.ca-el'); if (b) enlever(Number(b.dataset.i)); });
    z.addEventListener('keydown', (e) => { const b = e.target.closest('.ca-el'); if (b && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); enlever(Number(b.dataset.i)); } });
  });
  brancherBarre(hote, H); dessin();
  return { valeur: () => pl.map((L) => [...L]), remettre: () => H.remettre(), annuler: () => H.annuler(), poser };
}
