// M9 — Frise des durées : l'élève construit, saut après saut, le chemin de l'heure de début à l'heure de fin (méthode de la fiche :
// d'abord jusqu'à l'heure pile, puis les heures, puis les minutes). Chaque bouton ajoute un saut, dessiné sur la frise avec son étiquette.
// « Annuler » retire le dernier saut. La frise montre l'heure atteinte ; l'heure de fin visée est écrite au-dessus.
// cfg : { deb, fin (secondes depuis minuit), max (nombre de sauts, 8) } · valeur() → { sauts: [s, …], total }
import { historique, barre, brancherBarre, esc } from './commun.js';
import { sauts as frise } from '../rep/sauts.js';
import { dureeTexte, dureeParts } from '../gm/dec.js';

const d2 = (n) => String(n).padStart(2, '0');
export const heureLab = (t) => { const [h, m] = dureeParts(((t % 86400) + 86400) % 86400, ['h', 'min']); return `${h} h ${d2(m)}`; };
const BOUTONS = [['pile', 'jusqu’à l’heure pile'], [3600, '+ 1 h'], [1800, '+ 30 min'], [600, '+ 10 min'], [300, '+ 5 min'], [60, '+ 1 min']];
export function monterFrise(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  let S = [];
  const H = historique({ S }, (e) => { S = [...e.S]; dessin(); change(); });
  hote.innerHTML = `<div class="mod mod-frise"><p class="fr-but">Départ : <b>${heureLab(cfg.deb)}</b> · Arrivée visée : <b>${heureLab(cfg.fin)}</b></p><div class="fr-vue" aria-live="polite"></div>
    <div class="fr-b" role="group" aria-label="Ajouter un saut">${BOUTONS.map(([v, l]) => `<button type="button" class="btn ghost mod-b" data-s="${v}">${esc(l)}</button>`).join('')}</div>${barre()}</div>`;
  const vue = hote.querySelector('.fr-vue');
  const total = () => S.reduce((a, b) => a + b, 0);
  function dessin() {
    let t = cfg.deb; const pts = [{ v: t, lab: heureLab(t) }], sa = [];
    S.forEach((x, k) => { t += x; pts.push({ v: t, lab: heureLab(t) }); sa.push({ de: k, a: k + 1, lab: `+ ${dureeTexte(x, x >= 3600 ? ['h', 'min'] : ['min']).replace(' 0 min', '')}` }); });
    vue.innerHTML = S.length ? frise({ titre: 'Ma frise', points: pts, sauts: sa, largeur: 620 }) : `<p class="fr-vide">Ajoute un premier saut à partir de <b>${heureLab(cfg.deb)}</b>.</p>`;
    const T = cfg.deb + total();
    if (S.length) vue.insertAdjacentHTML('beforeend', `<p class="fr-etat">Tu es à <b>${heureLab(T)}</b>${T === cfg.fin ? ' : c’est l’heure d’arrivée.' : T > cfg.fin ? ' : tu as dépassé l’heure d’arrivée.' : '.'}</p>`);
  }
  hote.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => {
    if (!actif() || S.length >= (cfg.max || 8)) return;
    const T = cfg.deb + total(), x = b.dataset.s === 'pile' ? (3600 - (T % 3600)) % 3600 : Number(b.dataset.s);
    if (!x) return; S = [...S, x]; H.noter({ S }); dessin(); change();
  }));
  brancherBarre(hote, H); dessin();
  return { valeur: () => ({ sauts: [...S], total: total() }), remettre: () => H.remettre(), annuler: () => H.annuler(), fixer: (L) => { S = [...L]; H.noter({ S }); dessin(); change(); } };
}
