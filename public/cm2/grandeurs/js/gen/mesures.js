// Générateur commun aux chapitres 0 (longueurs), 4 (masses) et 5 (contenances) : estimer, convertir, comparer.
// Niveau 1 : unités voisines de la fiche mémo, nombres entiers ou à 1 décimale. Niveau 2 : toutes les unités voisines (écart ≤ 3 rangs), 2 décimales.
// Niveau 3 : unités éloignées, 3 décimales, zéros intercalés (3,05 km), résultats en 0,0…
import { convertirEx, comparerEx, estimerEx } from '../gm/fabrique.js';
import { tableauEx } from '../gm/fabrique3.js';
import { placer, resultat } from '../rep/tableau.js';
import { lire, ecrire, D, convertir, ecart, fois10, plus, FAMILLES } from '../gm/dec.js';
import { ri, pick, jusqua } from './outils.js';

const UNITES = { longueur: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], masse: ['t', 'kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], contenance: ['hL', 'daL', 'L', 'dL', 'cL', 'mL'] };
const VOISINES = { longueur: [['km', 'm'], ['m', 'cm'], ['cm', 'mm'], ['m', 'mm'], ['m', 'dm']], masse: [['t', 'kg'], ['kg', 'g'], ['g', 'mg']], contenance: [['hL', 'L'], ['L', 'cL'], ['L', 'mL'], ['L', 'dL']] };
const ESTIMER = { longueur: ['mm', 'cm', 'm', 'km'], masse: ['mg', 'g', 'kg', 't'], contenance: ['mL', 'cL', 'L', 'hL'] };
/** Repères : [dessin, ce qu'on estime, valeur, unité, valeur au niveau 3 (décimale) ou null]. */
export const BANQUES = {
  longueur: [['porte', 'La hauteur d’une porte', '2', 'm', '2,1'], ['table', 'La hauteur d’une table', '75', 'cm', '0,75 m'], ['gomme', 'La longueur d’une gomme', '5', 'cm', '4,5'], ['livre', 'La longueur d’un livre', '25', 'cm', '2,5 dm'], ['brosse', 'La longueur d’une brosse à dents', '18', 'cm', '1,8 dm'], ['lit', 'La longueur d’un lit', '2', 'm', '1,9'], ['cle', 'La longueur d’une clé', '6', 'cm', '5,5'], ['terrain', 'La longueur d’un terrain de football', '100', 'm', '0,1 km'], ['cartable', 'La hauteur d’un cartable', '40', 'cm', '4 dm'], ['velo', 'La longueur d’un vélo', '2', 'm', '1,8'], ['camion', 'La longueur d’un camion', '12', 'm', '12,5'], ['trombone', 'La longueur d’un trombone', '3', 'cm', '3,2'], ['riz', 'La longueur d’un grain de riz', '6', 'mm', '0,6 cm'], ['chat', 'La longueur d’un chat', '50', 'cm', '0,5 m'], ['enfant', 'La taille d’un enfant de 10 ans', '140', 'cm', '1,4 m'], ['bouteille', 'La hauteur d’une bouteille d’eau', '30', 'cm', '3 dm'], ['route', 'La distance entre deux villages', '8', 'km', '7,5'], ['crayon', 'L’épaisseur d’un crayon', '7', 'mm', '0,7 cm'], ['oeuf', 'La hauteur d’un œuf', '6', 'cm', '5,5'], ['elephant', 'La hauteur d’un éléphant', '3', 'm', '3,2'], ['arrosoir', 'La hauteur d’un arrosoir', '50', 'cm', '5 dm'], ['tonneau', 'La hauteur d’un tonneau', '1', 'm', '0,9'], ['voiture', 'La largeur d’une voiture', '2', 'm', '1,8']],
  masse: [['voiture', 'La masse d’une voiture', '1', 't', '1,2'], ['farine', 'La masse d’un paquet de farine', '1', 'kg', null], ['pomme', 'La masse d’une pomme', '150', 'g', '0,15 kg'], ['trombone', 'La masse d’un trombone', '1', 'g', null], ['riz', 'La masse d’un grain de riz', '25', 'mg', null], ['elephant', 'La masse d’un éléphant adulte', '4', 't', '4,5'], ['chat', 'La masse d’un chat adulte', '4', 'kg', '4,5'], ['chocolat', 'La masse d’une tablette de chocolat', '100', 'g', '0,1 kg'], ['oeuf', 'La masse d’un œuf de poule', '60', 'g', null], ['velo', 'La masse d’un vélo', '12', 'kg', '12,5'], ['camion', 'La masse d’un camion chargé', '18', 't', '18,5'], ['enfant', 'La masse d’un enfant de 10 ans', '35', 'kg', '32,5'], ['cartable', 'La masse d’un cartable rempli', '3', 'kg', '3,5'], ['livre', 'La masse d’un livre', '500', 'g', '0,5 kg'], ['gomme', 'La masse d’une gomme', '20', 'g', null], ['cle', 'La masse d’une clé', '10', 'g', null], ['lait', 'La masse d’une brique de lait', '1', 'kg', null], ['crayon', 'La masse d’un crayon', '5', 'g', null], ['table', 'La masse d’une table', '15', 'kg', '14,5']],
  contenance: [['tonneau', 'La contenance d’un tonneau', '1', 'hL', null], ['seau', 'La contenance d’un seau', '10', 'L', '1 daL'], ['lait', 'La contenance d’une brique de lait', '1', 'L', null], ['canette', 'La contenance d’une canette', '33', 'cL', '0,33 L'], ['verre', 'La contenance d’un verre', '20', 'cL', '2 dL'], ['cuillere', 'La contenance d’une cuillère à café', '5', 'mL', null], ['baignoire', 'La contenance d’une baignoire', '150', 'L', '1,5 hL'], ['bouteille', 'La contenance d’une bouteille d’eau', '1,5', 'L', '150 cL'], ['gourde', 'La contenance d’une gourde', '50', 'cL', '0,5 L'], ['arrosoir', 'La contenance d’un arrosoir', '5', 'L', '0,5 daL']],
};

/** Valeur décimale tirée au hasard selon le niveau. */
function valeur(r, niv) {
  if (niv === 1) return r() < 0.5 ? String(ri(r, 2, 95)) : ecrire(D(ri(r, 11, 199), 1));
  if (niv === 2) return pick(r, [() => ecrire(D(ri(r, 101, 999), 2)), () => ecrire(D(ri(r, 11, 999), 1)), () => String(ri(r, 105, 9950))])();
  return pick(r, [() => ecrire(D(ri(r, 1001, 9999), 3)), () => { const e = ri(r, 1, 30), c = ri(r, 1, 9); return ecrire(D(e * 100 + c, 2)); }, () => String(ri(r, 2, 99)), () => ecrire(D(ri(r, 1, 99), 2))])();
}
const MAXD = { 1: 1, 2: 2, 3: 3 };
function paire(r, fam, niv) {
  const U = UNITES[fam];
  if (niv === 1) { const [a, b] = pick(r, VOISINES[fam]); return r() < 0.5 ? [a, b] : [b, a]; }
  return jusqua(() => { const a = pick(r, U), b = pick(r, U), k = Math.abs(ecart(a, b)); return a !== b && (niv === 2 ? k <= 3 : k >= 2) ? [a, b] : null; });
}
export function convertirGen(r, fam, niv) {
  return jusqua(() => {
    const [u, v] = paire(r, fam, niv), x = valeur(r, niv), y = convertir(lire(x), u, v);
    if (y.d > MAXD[niv] || y.n === 0 || String(Math.abs(y.n)).length > 7) return null;
    if (niv === 1 && y.n >= 1e5) return null;
    return { ...convertirEx(x, u, v), type: `convertir-${ecart(u, v) > 0 ? 'x' : 'd'}`, sig: `c|${x}|${u}|${v}` };
  });
}
export function comparerGen(r, fam, niv) {
  return jusqua(() => {
    const [ua, ub] = paire(r, fam, niv), a = valeur(r, niv), A = convertir(lire(a), ua, ub);
    if (A.d > MAXD[niv] || A.n === 0 || A.n >= 1e7) return null;
    // b : la même mesure, un peu plus ou un peu moins (ou égale)
    const pas = fois10(D(1), -Math.max(0, A.d)), choix = ri(r, 0, 4), k = ri(r, 1, niv === 3 ? 5 : 50);
    const B = choix === 0 ? A : choix < 3 ? plus(A, D(pas.n * k, pas.d)) : (() => { const m = plus(A, D(-pas.n * k, pas.d)); return m.n > 0 ? m : null; })();
    if (!B) return null;
    const b = ecrire(B); if (lire(b).d > MAXD[niv]) return null;
    return { ...comparerEx(a, ua, b, ub), type: 'comparer', sig: `k|${a}|${ua}|${b}|${ub}` };
  });
}
export function estimerGen(r, fam, niv) {
  const B = BANQUES[fam], E = ESTIMER[fam];
  return jusqua(() => {
    const [obj, quoi, v, u, v3] = pick(r, B);
    let val = v, uu = u;
    if (niv === 3 && v3) { const m = v3.split(' '); val = m[0]; uu = m[1] || u; }
    const i = E.indexOf(uu); if (i < 0) return null; // unité hors des repères (dm, daL) : la valeur décimale est écrite dans une autre unité
    const lo = Math.max(0, Math.min(E.length - 3, i - ri(r, 0, 2))), opts = E.slice(lo, lo + 3).map((x) => `${val} ${x}`);
    if (!opts.includes(`${val} ${uu}`)) return null;
    return { ...estimerEx(obj, quoi, opts, opts.indexOf(`${val} ${uu}`)), type: 'estimer', sig: `e|${obj}|${opts.join('/')}` };
  }) || estimerGen(r, fam, 1);
}
export { UNITES, FAMILLES };
/** Convertir avec le tableau à remplir (module M3) : le nombre et le résultat tiennent dans les colonnes de la leçon. */
export function tableauGen(r, fam, niv) {
  const n = FAMILLES[fam].u.length * FAMILLES[fam].pas;
  return jusqua(() => {
    const P = convertirGen(r, fam, niv); if (!P) return null; const { nombre, u, vers } = P.donnees;
    const A = [...placer(fam, nombre, u), ...resultat(fam, nombre, u, vers)];
    if (A.some((a) => a.col < 0 || a.col >= n)) return null;
    if (FAMILLES[fam].u.some((x, i) => !x && A.some((a) => Math.floor(a.col / FAMILLES[fam].pas) === i)) && niv === 1) return null;
    return { ...tableauEx(nombre, u, vers), type: 'tableau', sig: `T|${nombre}|${u}|${vers}` };
  });
}
