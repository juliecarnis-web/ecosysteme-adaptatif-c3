// M8 — Ranger : des étiquettes (mesures écrites dans des unités différentes) à placer dans l'ordre, sur des places numérotées.
// On fait glisser une étiquette sur une place (souris, doigt, stylet), ou on la touche puis on touche la place ; au clavier : Entrée sur une étiquette,
// puis Entrée sur une place. Une étiquette posée sur une place occupée prend sa place (échange).
// cfg : { cartes: ['7,5 cm', '68 mm', …], gauche: 'le plus court', droite: 'le plus long' }
// valeur() → [indice de la carte sur la place 1, …] (null : place vide)
import { historique, barre, brancherBarre, esc, source } from './commun.js';
import { md } from '../gm/texte.js';

export function monterRanger(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  const N = cfg.cartes.length;
  let P = Array(N).fill(null), pris = null;
  const H = historique({ P }, (e) => { P = [...e.P]; pris = null; dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-ranger"><div class="rn-places" role="group" aria-label="Places, de ${esc(cfg.gauche)} à ${esc(cfg.droite)}"></div><p class="rn-sens"><span>${esc(cfg.gauche)}</span><span aria-hidden="true">→</span><span>${esc(cfg.droite)}</span></p><div class="rn-reserve" role="group" aria-label="Étiquettes à ranger"></div>${barre()}</div>`;
  const places = hote.querySelector('.rn-places'), reserve = hote.querySelector('.rn-reserve');
  const carte = (i) => `<button type="button" class="rn-carte" data-i="${i}" aria-pressed="${pris === i}">${md(cfg.cartes[i])}</button>`;
  const noter = () => { H.noter({ P }); dessin(); change(); };
  function poser(i, k) { // carte i sur la place k (k = -1 : retour dans la réserve)
    if (!actif()) return; const j = P.indexOf(i);
    if (k < 0) { if (j >= 0) P[j] = null; } else { const occ = P[k]; if (j >= 0) P[j] = occ; P[k] = i; }
    P = [...P]; pris = null; noter();
  }
  function dessin() {
    places.innerHTML = P.map((i, k) => `<div class="rn-place" data-k="${k}" role="button" tabindex="0" aria-label="Place ${k + 1}${i === null ? ', vide' : `, ${esc(cfg.cartes[i])}`}"><span class="rn-n" aria-hidden="true">${k + 1}</span>${i === null ? '' : carte(i)}</div>`).join('');
    reserve.innerHTML = cfg.cartes.map((_, i) => (P.includes(i) ? '' : carte(i))).join('') || '<span class="rn-vide">Toutes les étiquettes sont rangées.</span>';
    hote.querySelectorAll('.rn-carte').forEach((b) => {
      const i = Number(b.dataset.i);
      const glisse = source(b, { zones: '.mod-ranger .rn-place, .mod-ranger .rn-reserve', actif, deposer: (z) => poser(i, z.classList.contains('rn-place') ? Number(z.dataset.k) : -1) });
      b.addEventListener('click', (e) => { e.stopPropagation(); if (glisse() || !actif()) return; if (pris !== null && pris !== i && b.closest('.rn-place')) return poser(pris, Number(b.closest('.rn-place').dataset.k)); pris = pris === i ? null : i; dessin(); hote.querySelector(`.rn-carte[data-i="${i}"]`)?.focus({ preventScroll: true }); });
    });
    hote.querySelectorAll('.rn-place').forEach((z) => {
      const k = Number(z.dataset.k), go = () => { if (pris !== null) { poser(pris, k); hote.querySelector(`.rn-place[data-k="${k}"]`)?.focus({ preventScroll: true }); } };
      z.addEventListener('click', go); z.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    hote.classList.toggle('rn-prise', pris !== null);
  }
  reserve.addEventListener('click', () => { if (pris !== null && P.includes(pris)) poser(pris, -1); });
  brancherBarre(hote, H); dessin();
  return { valeur: () => [...P], remettre: () => H.remettre(), annuler: () => H.annuler(), fixer: (L) => { P = [...L]; noter(); } };
}
