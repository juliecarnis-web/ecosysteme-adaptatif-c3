// Situations vraisemblables : chaque objet a sa fourchette de prix, de masse ou de longueur, chaque activité sa durée et son heure.
// Le générateur choisit d'abord l'objet, puis une valeur dans sa fourchette, compatible avec le niveau (bornes et pas).
// Fourchettes : ordres de grandeur d'un magasin ou d'une cuisine en France (à valider par l'enseignante, README).
import { ri, pick } from './outils.js';

/** Prix en centimes : [dessin, min, max]. */
export const PRIX = [
  ['gomme', 50, 250], ['crayon', 40, 250], ['pomme', 30, 120], ['lait', 90, 180], ['farine', 80, 250], ['chocolat', 100, 450], ['canette', 50, 150],
  ['bouteille', 50, 300], ['brosse', 100, 450], ['cuillere', 100, 400], ['verre', 150, 600], ['seau', 200, 900], ['gourde', 500, 2000],
  ['arrosoir', 400, 1800], ['livre', 500, 2500], ['jeu', 1000, 4500], ['cartable', 1500, 6000], ['velo', 7900, 9999],
];
/** Masses en grammes : [dessin, « de la pomme », min, max]. */
export const MASSES = [
  ['gomme', 'de la gomme', 10, 40], ['cle', 'de la clé', 10, 30], ['cuillere', 'de la cuillère', 20, 60], ['oeuf', 'de l’œuf', 50, 70],
  ['chocolat', 'de la tablette de chocolat', 100, 200], ['pomme', 'de la pomme', 120, 250], ['verre', 'du verre', 150, 300], ['livre', 'du livre', 150, 800],
  ['canette', 'de la canette', 330, 360], ['jeu', 'de la boîte de jeu', 400, 1500], ['bouteille', 'de la bouteille d’eau', 500, 1600], ['farine', 'du paquet de farine', 500, 1000],
  ['lait', 'de la brique de lait', 1000, 1060], ['cartable', 'du cartable', 1000, 1999],
];
/** Longueurs à mesurer à la règle, en millimètres : [objet dessiné sur la règle, min, max]. */
export const LONGUEURS = [['gomme', 25, 60], ['clou', 20, 80], ['crayon', 50, 118], ['barre', 20, 118]];
/** Activités : [nom, féminin ?, durée min et max (minutes), début au plus tôt et au plus tard (heures)]. */
export const ACTIVITES = [
  ['Le film', false, 80, 150, 14, 20], ['Le match de football', false, 90, 120, 14, 20], ['La séance de piscine', true, 30, 90, 9, 17],
  ['Le spectacle', false, 45, 120, 14, 20], ['La sortie au musée', true, 60, 180, 9, 15], ['Le voyage en train', false, 30, 300, 7, 18],
  ['La récréation', true, 15, 20, 10, 16], ['Le concert', false, 60, 150, 18, 21], ['La randonnée', true, 120, 300, 9, 14], ['Le cours de judo', false, 45, 90, 16, 19],
  ['Le goûter', false, 15, 30, 16, 17], ['La classe de découverte en car', true, 60, 240, 8, 14],
];

/** Un objet vraisemblable pour un prix donné (le premier de la liste dont la fourchette le contient), pour les exercices écrits à la main. */
export const objetPour = (prix) => (PRIX.find(([, a, b]) => prix >= a && prix <= b) || PRIX.find(([, , b]) => prix <= b) || PRIX.at(-1))[0];
/** Un multiple de pas dans [a, b] (null s'il n'y en a pas). */
function dans(r, a, b, pas) { const lo = Math.ceil(a / pas), hi = Math.floor(b / pas); return lo > hi ? null : ri(r, lo, hi) * pas; }

/** Un achat : [dessin, prix en centimes] dans [a, b], au pas donné, prix non rond (pas un nombre entier d'euros). */
export function achatVrai(r, a, b, pas) {
  const O = PRIX.filter(([, x, y]) => Math.max(x, a) + pas <= Math.min(y, b));
  for (let k = 0; k < 40; k++) { const [o, x, y] = pick(r, O), p = dans(r, Math.max(x, a), Math.min(y, b), pas); if (p !== null && p % 100) return [o, p]; }
  return null;
}
/** Un objet à peser dont la masse vaut g grammes (null si aucun objet n'est vraisemblable). */
export function objetDeMasse(r, g) { const O = MASSES.filter(([, , x, y]) => g >= x && g <= y); return O.length ? pick(r, O) : null; }
/** Un objet à peser et sa masse, dans [a, b], au pas donné. */
export function masseVraie(r, a, b, pas) {
  const O = MASSES.filter(([, , x, y]) => Math.max(x, a) <= Math.min(y, b) && dans(r, Math.max(x, a), Math.min(y, b), pas) !== null);
  const [o, de, x, y] = pick(r, O); return [o, de, dans(r, Math.max(x, a), Math.min(y, b), pas)];
}
/** Un objet à mesurer et sa longueur en mm, dans [a, b], au pas donné. */
export function longueurVraie(r, a, b, pas) {
  const O = LONGUEURS.filter(([, x, y]) => dans(r, Math.max(x, a), Math.min(y, b), pas) !== null);
  const [o, x, y] = pick(r, O); return [o, dans(r, Math.max(x, a), Math.min(y, b), pas)];
}
/** Une activité, son début (s) et sa durée (s) : durée multiple de pasD minutes, début multiple de pasH minutes ; fin le même jour. */
export function activite(r, pasD, pasH = pasD) {
  const O = ACTIVITES.filter(([, , a, b]) => dans(r, a, b, pasD) !== null);
  const [quoi, fem, a, b, h0, h1] = pick(r, O), d = dans(r, a, b, pasD), deb = dans(r, h0 * 60, h1 * 60 + 59, pasH);
  return { quoi, fem, deb: deb * 60, d: d * 60 };
}
