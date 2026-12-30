// M6 — Récipient gradué : on le remplit ou on le vide (poignée à glisser sur la surface du liquide, aimantée aux graduations ; boutons « Verser » et « Vider »).
// cfg : { max: 1000, pas: 50, etiquettes: 200, u: 'mL', niveau: 0, libelles: ['Verser un verre de 25 cL', 'Reprendre un verre'] (boutons) }
// valeur() → niveau (entier, dans l'unité u)
import { recipient } from '../rep/recipient.js';
import { glisser, ptSvg, historique, barre, brancherBarre, clamp } from './commun.js';

export function monterRecipient(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  let v = cfg.niveau || 0;
  const H = historique({ v }, (e) => { v = e.v; dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-rec"><div class="rc-vue" tabindex="0" role="slider" aria-label="Niveau du liquide : flèches haut et bas pour remplir ou vider" aria-valuemin="0" aria-valuemax="${cfg.max}"></div>${barre(`<button type="button" class="btn ghost mod-b" data-d="1">💧 ${cfg.libelles ? cfg.libelles[0] : `Verser ${cfg.pas} ${cfg.u}`}</button><button type="button" class="btn ghost mod-b" data-d="-1">${cfg.libelles ? cfg.libelles[1] : `Vider ${cfg.pas} ${cfg.u}`}</button>`)}</div>`;
  const vue = hote.querySelector('.rc-vue');
  // géométrie du dessin (rep/recipient.js) : fond à y = 300, haut de la graduation à y = 40, 260 unités pour max
  const yDe = (x) => 300 - x * 260 / cfg.max;
  function dessin() {
    vue.innerHTML = recipient({ ...cfg, niveau: v });
    const s = vue.querySelector('svg'); s.insertAdjacentHTML('beforeend', `<g class="rc-p"><rect x="58" y="${yDe(v) - 18}" width="154" height="36" fill="transparent"/><path d="M150 ${yDe(v) - 13} l12 -9 l12 9 M150 ${yDe(v) + 13} l12 9 l12 -9" fill="none" stroke="#163a9c" stroke-width="3"/></g>`);
    vue.setAttribute('aria-valuenow', String(v)); vue.setAttribute('aria-valuetext', `${v} ${cfg.u}`);
  }
  const fixer = (x) => { v = clamp(Math.round(x / cfg.pas) * cfg.pas, 0, cfg.max); };
  glisser(vue, { debut: () => actif(), bouge(e) { const p = ptSvg(vue.querySelector('svg'), e); fixer((300 - p.y) * cfg.max / 260); dessin(); change(); }, fin() { H.noter({ v }); vue.focus({ preventScroll: true }); } });
  vue.addEventListener('keydown', (e) => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key]; if (!d || !actif()) return; e.preventDefault(); fixer(v + d * cfg.pas); H.noter({ v }); dessin(); change(); });
  hote.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => { if (!actif()) return; fixer(v + Number(b.dataset.d) * cfg.pas); H.noter({ v }); dessin(); change(); }));
  brancherBarre(hote, H); dessin();
  return { valeur: () => v, remettre: () => H.remettre(), annuler: () => H.annuler(), fixer: (x) => { fixer(x); H.noter({ v }); dessin(); change(); } };
}
