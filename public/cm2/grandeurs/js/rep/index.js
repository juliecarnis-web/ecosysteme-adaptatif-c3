// Moteur de représentations : une représentation = une fiche de données { t, … } ; un seul rendu SVG
// pour les leçons, les exercices, puis les QCM, le TNI, les fiches et les BEX.
//   tableau     tableau de conversion (longueurs, masses, contenances, aires)
//   regle       règle graduée avec un objet
//   horloge     horloge à aiguilles ; numerique : horloge numérique
//   sauts       droite des sauts (monnaie) et frise du temps (durées)
//   monnaie     pièces et billets dessinés ; piece / billet : un seul élément
//   balance     balance à plateaux et masses marquées
//   recipient   récipient gradué
//   polygone    figure cotée et codée (périmètres)
//   quadrillage figure sur quadrillage (aires, périmètres)
//   objet       objet de référence (estimer)
//   unites      chaîne des unités avec × 10 et ÷ 10 (fiches mémo)
import { horaire } from './horaire.js';
import { tableau } from './tableau.js';
import { regle } from './regle.js';
import { horloge, numerique } from './horloge.js';
import { sauts } from './sauts.js';
import { monnaie, unite } from './monnaie.js';
import { balance } from './balance.js';
import { recipient } from './recipient.js';
import { polygone } from './polygone.js';
import { quadrillage } from './quadrillage.js';
import { objet } from './objets.js';
import { unites } from './unites.js';

const R = { horaire, tableau, regle, horloge, numerique, sauts, monnaie, balance, recipient, polygone, quadrillage, objet, unites, piece: (o) => unite(o.v, o.px), billet: (o) => unite(o.v, o.px) };
/** Rendu d'une représentation (chaîne SVG). Les rangées { rang: [représentations] } sont posées côte à côte. */
export function fig(o) {
  if (o.rang) return `<div class="rrang${o.tuiles ? ' tuiles' : ''}">${o.rang.map((x) => (x.f ? `<figure class="rfig">${fig(x.f)}${x.lab || x.val ? `<figcaption>${(x.lab || '').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}${x.val ? `<b class="val">${x.val}</b>` : ''}</figcaption>` : ''}</figure>` : fig(x))).join('')}</div>`;
  const f = R[o.t]; if (!f) throw new Error(`Représentation inconnue : ${o.t}`);
  return f(o);
}
export const TYPES = Object.keys(R);
