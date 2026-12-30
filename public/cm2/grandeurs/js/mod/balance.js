// M5 — Balance à plateaux : on pose des masses marquées sur le plateau de droite jusqu'à l'équilibre.
// Toucher une masse de la boîte la pose (ou la faire glisser sur le plateau) ; toucher une masse du plateau la retire. Le fléau penche du côté le plus lourd.
// cfg : { objet: 'pomme', g: 150 (masse cachée de l'objet), boite: [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1],
//         stock: { 500: 1, 200: 2, … } (boîte limitée : nombre de masses de chaque sorte ; une masse épuisée ne se pose plus) }
// valeur() → { masses: [g…], total }
import { balance, masse } from '../rep/balance.js';
import { historique, barre, brancherBarre, source } from './commun.js';

const nomM = (g) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);
export function monterBalance(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  const B = cfg.boite || (cfg.stock ? Object.keys(cfg.stock).map(Number).sort((a, b) => b - a) : [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]);
  let M = [];
  const H = historique({ M }, (e) => { M = e.M; dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-bal"><div class="bl-vue"></div><p class="bl-etat" aria-live="polite"></p><div class="bl-boite" role="group" aria-label="Boîte de masses marquées : touche une masse pour la poser">${B.map((g) => `<button type="button" class="bl-m" data-g="${g}" aria-label="Poser la masse de ${nomM(g)}"><svg viewBox="-36 -66 72 70" width="62" aria-hidden="true">${masse(g, 0, 0)}</svg><span class="bl-n">${nomM(g)}</span>${cfg.stock ? '<span class="bl-k"></span>' : ''}</button>`).join('')}</div>${barre()}</div>`;
  const vue = hote.querySelector('.bl-vue');
  function dessin() {
    const tot = M.reduce((a, b) => a + b, 0), s = Math.sign(tot - cfg.g);
    vue.innerHTML = balance({ gauche: [{ objet: cfg.objet, g: cfg.g }], droite: M, penche: s });
    hote.querySelector('.bl-etat').textContent = !M.length ? 'Le plateau de droite est vide.' : s === 0 ? 'La balance est en équilibre.' : s > 0 ? 'La balance penche du côté des masses : c’est trop lourd.' : 'La balance penche du côté de l’objet : il manque des masses.';
    if (cfg.stock) hote.querySelectorAll('.bl-m').forEach((b) => { const k = reste(Number(b.dataset.g)); b.disabled = k <= 0; b.querySelector('.bl-k').textContent = `× ${k}`; });
    hote.querySelector('.bl-retire').innerHTML = M.map((g, i) => `<button type="button" class="bl-r" data-i="${i}" aria-label="Retirer la masse de ${nomM(g)}">${nomM(g)} ✕</button>`).join('');
  }
  hote.querySelector('.bl-etat').insertAdjacentHTML('afterend', '<div class="bl-retire" role="group" aria-label="Masses posées : touche une masse pour la retirer"></div>');
  const reste = (g) => (cfg.stock ? (cfg.stock[g] || 0) - M.filter((x) => x === g).length : Infinity);
  const poser = (g) => { if (!actif() || reste(g) <= 0) return; M = [...M, g].sort((a, b) => b - a); H.noter({ M }); dessin(); change(); };
  hote.querySelectorAll('.bl-m').forEach((b) => { const glisse = source(b, { zones: '.mod-bal .bl-vue', deposer: () => poser(Number(b.dataset.g)), actif }); b.addEventListener('click', () => { if (!glisse()) poser(Number(b.dataset.g)); }); });
  hote.querySelector('.bl-retire').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b || !actif()) return; M = M.filter((_, i) => i !== Number(b.dataset.i)); H.noter({ M }); dessin(); change(); hote.querySelector('.bl-r, .bl-m')?.focus({ preventScroll: true }); });
  brancherBarre(hote, H); dessin();
  return { valeur: () => ({ masses: [...M], total: M.reduce((a, b) => a + b, 0) }), remettre: () => H.remettre(), annuler: () => H.annuler(), poser };
}
