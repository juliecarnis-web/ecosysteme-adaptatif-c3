// Les 9 chapitres du manuel « Dans mon cahier CM2 – Grandeurs et mesures » (0 à 8).
// title : titre du chapitre dans le manuel (cas 1 à 7) ; lecon : titre de la leçon (titre des BEX) : celui du mémo s'il en a un, sinon celui du chapitre ; pret : disponible dans « Apprendre ».
// famille : grandeur travaillée (tableau de conversion, modules).
const C = (n, title, lecon, o = {}) => ({ id: String(n), n, title, short: o.short || title, lecon: lecon || title, famille: o.famille || null, pret: !!o.pret });
export const NOTIONS = [
  C(0, 'Comparer, estimer, convertir', null, { pret: true, famille: 'longueur' }),
  C(1, 'Rendre la monnaie (centimes d’€)', null, { pret: true }),
  C(2, 'La monnaie, payer une même somme de différentes manières', null, { pret: true }),
  C(3, 'Les heures, minutes, secondes et conversions de durées', null, { pret: true }),
  C(4, 'Comparer, convertir, estimer des masses de la t au mg', null, { famille: 'masse', pret: true }),
  C(5, 'Comparer, convertir, estimer des contenances de l’hL au mL', null, { famille: 'contenance', pret: true }),
  C(6, 'Calculer des périmètres', null, { pret: true }),
  C(7, 'Comparer et calculer des aires', null, { famille: 'aire', pret: true }),
  C(8, 'Différencier aire et périmètre', null, { pret: true }),
];
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
