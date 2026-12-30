// Leçons « Apprendre », chapitres 0 à 2 (chapitres 3 à 8 : lecons2.js) : textes recopiés des fiches mémo (version du 19 décembre) :
// 1 Vocabulaire, 2 Ce que je dois savoir, 7 À retenir (Je retiens) ; 3 Ma méthode, 4 Je réussis si… (Ma méthode) ; 5 Exemple guidé ; 6 Je m'entraîne (À toi de jouer).
// Les dessins (horloges, tableaux, monnaie, objets) sont faits par le moteur de représentations ; les pièces et billets sont les illustrations de l'enseignante.
// Ajouts (À toi de jouer, après les exercices de la fiche) : liste « À valider » du README.
// Blocs : chaîne (texte ; **gras**, ==rouge==), représentation { t, … }, { rang }, { calc }, { bulle }, { alerte }, { liste }, { centre }, { h }, { rep }, { table }.
import { convertirEx, comparerEx, estimerEx, mesurerEx, rendreEx, complementEx, eurosCentimesEx, centimesEx, decomposerEx, totalEx, minimumEx, remplacerEx, manqueEx, deuxFaconsCahierEx } from '../gm/fabrique.js';
import { rendu, PIECES, BILLETS } from '../gm/dec.js';
import { LECONS2 } from './lecons2.js';

const TU = (nom, lab, val) => ({ f: { t: 'objet', nom, px: 104 }, lab, val });
const TUILES = (...L) => ({ rang: L, tuiles: true });
const MEMO = (n) => `Fiche mémo ${n}`;
const X = (source, P, chip) => ({ ...P, source, ...(chip ? { chip } : {}) });
const LONG = { t: 'unites', u: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], fort: 'm' };
const MONNAIE = [{ t: 'monnaie', valeurs: PIECES, largeur: 1200, k: 0.75 }, { t: 'monnaie', valeurs: BILLETS, largeur: 1200, k: 0.75 }, { centre: '**1 € = 100 centimes**' }];

export const LECONS = {
  0: {
    intro: 'Estimer des longueurs à l’aide de repères connus, convertir des mesures entières ou décimales du kilomètre au millimètre et comparer des longueurs exprimées dans différentes unités.',
    vocab: [['Longueur', 'mesure d’une dimension ou d’une distance.'], ['Unité de mesure', 'unité utilisée pour exprimer une grandeur.'], ['Estimer', 'donner une mesure approximative, sans mesurer précisément.'], ['Convertir', 'exprimer une même mesure dans une autre unité.'], ['Comparer', 'déterminer quelle longueur est la plus grande, la plus petite ou si elles sont égales.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: [
        '**Les unités de longueur**, du **kilomètre** au **millimètre** :', LONG, { calc: ['1 km = 1 000 m', '1 hm = 100 m', '1 dam = 10 m', '1 m = 10 dm', '1 m = 100 cm', '1 m = 1 000 mm'] },
        '**Le mètre (m)** est l’unité de référence des longueurs.',
        { comprends: ['Chaque unité est **10 fois plus grande** que celle qui est à sa droite : 1 m = 10 dm, 1 dm = 10 cm, 1 cm = 10 mm.', 'Les noms aident : **kilo**mètre = 1 000 mètres ; **centi**mètre = centième de mètre (1 m = 100 cm) ; **milli**mètre = millième de mètre (1 m = 1 000 mm).'] },
        '**Des repères pour estimer :**', TUILES(TU('fourmi', 'Une fourmi', '≈ 5 mm'), TU('crayon', 'Un crayon', '≈ 15 cm'), TU('voiture', 'Une voiture', '≈ 4 m'), TU('route', 'Un trajet', '≈ 10 km')),
      ] },
    ],
    aRetenir: ['Je connais les unités de longueur.', 'J’utilise des repères pour **estimer**.', 'Vers une unité plus petite, je **multiplie**.', 'Vers une unité plus grande, je **divise**.', 'Je compare dans une **même unité**.'],
    methodes: [
      { titre: 'A. Estimer une longueur', etapes: ['J’observe l’objet ou la distance.', 'Je pense à une longueur de référence que je connais.', 'Je choisis l’estimation la plus vraisemblable.'],
        ex: [TUILES(TU('cartable', 'La largeur d’un cartable', '40 mm – 40 cm – 40 m ?')), { liste: ['Je pense au crayon : il mesure environ **15 cm**.', 'Un cartable est un peu plus large que deux crayons mis bout à bout.', '40 mm = 4 cm, c’est trop petit. 40 m, c’est plus long que dix voitures : c’est trop grand.'] }, { rep: 'Je choisis 40 cm.' }] },
      { titre: 'B. Convertir une longueur', etapes: ['Je repère l’unité de départ et l’unité demandée.', 'Je détermine la relation entre les deux unités.', 'Je multiplie ou je divise par 10, 100, 1 000…', 'J’écris le résultat avec la nouvelle unité.'],
        apres: [{ comprends: ['1 m = 100 cm. Quand je passe à une unité **plus petite**, il en faut **plus** pour la même longueur : le nombre devient plus grand, je multiplie.', 'Quand je passe à une unité **plus grande**, il en faut **moins** : le nombre devient plus petit, je divise.'] }],
        ex: [{ table: { tete: ['Vers une unité plus petite : je **multiplie**.', 'Vers une unité plus grande : je **divise**.'], lignes: [['2,45 m = 2,45 × 100 = **245 cm**', '350 cm = 350 ÷ 100 = **3,5 m**']] } }, 'Dans le tableau, le chiffre des unités de 2,45 va dans la colonne des **m** ; la virgule se place après la colonne des **cm** :', { t: 'tableau', famille: 'longueur', nombre: '2,45', u: 'm', vers: 'cm', etape: 'fin' }] },
      { titre: 'C. Comparer des longueurs', etapes: ['Je convertis les longueurs dans une même unité.', 'Je compare les nombres obtenus.', 'J’écris la comparaison avec le signe qui convient : <, > ou =.'],
        ex: [{ centre: '**1,6 m … 150 cm**' }, { calc: ['1,6 m = 160 cm', '160 cm > 150 cm', '**1,6 m > 150 cm**'] }] },
    ],
    reussis: ['Je connais les unités de longueur et leurs relations.', 'Je choisis une estimation vraisemblable.', 'Je sais quand multiplier ou diviser.', 'Je convertis correctement les nombres décimaux.', 'Je compare des longueurs dans une même unité.', 'Je n’oublie jamais d’écrire l’unité de mesure.'],
    exemples: [
      X(MEMO(0), estimerEx('porte', 'La hauteur d’une porte', ['2 cm', '2 m', '2 km'], 1, { pourquoiRef: 'Une porte est un peu plus haute qu’un adulte. Un adulte mesure un peu moins de 2 m.' }), 'Estimer'),
      X(MEMO(0), convertirEx('4,25', 'm', 'cm'), '4,25 m en cm'),
      X(MEMO(0), convertirEx('125', 'mm', 'm'), '125 mm en m'),
      X(MEMO(0), comparerEx('0,8', 'm', '850', 'mm'), 'Comparer'),
    ],
    jouer: [
      X(MEMO(0), estimerEx('brosse', 'La longueur d’une brosse à dents', ['18 mm', '18 cm', '18 m'], 1, { pourquoiRef: 'Un crayon mesure environ 15 cm : une brosse à dents est à peu près aussi longue.' })),
      ...[['3,75', 'km', 'm'], ['2 450', 'm', 'km'], ['4,6', 'dam', 'm'], ['85', 'cm', 'm'], ['2,5', 'dm', 'mm'], ['375', 'mm', 'm']].map(([n, u, v]) => X(MEMO(0), convertirEx(n, u, v))),
      ...[['2,4', 'km', '2 450', 'm'], ['3,6', 'm', '360', 'cm'], ['0,7', 'm', '650', 'mm']].map(([a, ua, b, ub]) => X(MEMO(0), comparerEx(a, ua, b, ub))),
      X('Ajout', mesurerEx('crayon', 84)),
    ],
  },
  1: {
    intro: 'Calculer la monnaie à rendre lors d’un achat et exprimer le résultat en euros et en centimes.',
    vocab: [['Prix', 'somme d’argent que coûte un article.'], ['Somme versée', 'somme d’argent donnée pour payer un achat.'], ['Monnaie à rendre', 'différence entre la somme versée et le prix de l’achat.'], ['Euro (€)', 'unité monétaire.'], ['Centime', 'centième d’euro (0,01 €).']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: ['**La monnaie en euros :**', ...MONNAIE, '**Un prix** s’écrit avec une **virgule** : il est composé de la partie « euros » et de la partie « centimes ».', { decomp: ['6', '75'] }, { calc: ['0,01 € = 1 centime', '0,10 € = 10 centimes', '0,50 € = 50 centimes'] },
        { comprends: ['Les deux chiffres après la virgule sont les **centimes** : 6,75 € se lit « 6 euros 75 ».', 'Attention : 0,5 € = 0,50 € = **50 centimes** (et non 5 centimes) ; 0,05 € = **5 centimes**.'] }] },
    ],
    aRetenir: ['1 € = 100 centimes.', 'Je calcule la différence ou le complément.', 'J’écris le résultat en euros et en centimes.', 'Prix + monnaie rendue = somme versée.'],
    methodes: [
      { titre: 'A. Calculer la différence (par soustraction)', etapes: ['Je repère le prix de l’achat.', 'Je repère la somme versée.', 'Je soustrais le prix à la somme versée.', 'J’exprime le résultat en euros et en centimes.'], ex: [{ bulle: ['**Somme versée – Prix = Monnaie à rendre**'] }, { calc: ['10 – 6,75 = 3,25 €'] }, { centre: '3 euros et 25 centimes' }, { calc: ['Je vérifie : 6,75 + 3,25 = 10 €'] }] },
      { titre: 'B. Calculer le complément (par ajouts successifs)', etapes: ['Je pars du prix de l’achat.', 'Je complète jusqu’à un nombre entier d’euros.', 'Je complète jusqu’à la somme versée.', 'J’additionne les compléments.'], ex: [{ t: 'sauts', points: [{ v: 675, lab: '6,75 €' }, { v: 700, lab: '7 €' }, { v: 1000, lab: '10 €' }], sauts: [{ de: 0, a: 1, lab: '+ 0,25 €' }, { de: 1, a: 2, lab: '+ 3 €' }] }, { calc: ['0,25 + 3 = 3,25 €'] }, { centre: '3 euros et 25 centimes' }] },
    ],
    reussis: ['Je distingue le prix et la somme versée.', 'Je sais que 1 € vaut 100 centimes.', 'Je choisis une méthode de calcul adaptée.', 'Je calcule correctement avec les nombres décimaux.', 'J’exprime mon résultat en euros et en centimes.', 'Je vérifie que le prix et la monnaie rendue donnent la somme versée.'],
    exemples: [
      X(MEMO(1), { ...rendreEx(2785, 5000, { objet: 'cartable' }), consigne: 'J’achète un cartable à 27,85 €. Je paie avec un billet de 50 €. Quelle monnaie doit-on me rendre ?' }, 'Le cartable'),
      X(MEMO(1), rendreEx(675, 1000, { objet: 'livre' }), '6,75 € et 10 €'),
    ],
    jouer: [
      ...[[65, 100], [135, 200], [380, 500], [745, 1000], [1375, 2000], [3690, 5000]].map(([p, v]) => X(MEMO(1), rendreEx(p, v))),
      X('Ajout', complementEx(470, 1000)),
      X('Ajout', eurosCentimesEx(305)),
      X('Ajout', centimesEx(8)),
    ],
  },
  2: {
    intro: 'Savoir payer une même somme de différentes manières en utilisant des pièces et des billets, et mobiliser les décompositions additives des nombres décimaux.',
    vocab: [['Somme d’argent', 'quantité d’argent exprimée en euros et en centimes.'], ['Composer', 'réunir plusieurs pièces ou billets pour obtenir une somme.'], ['Décomposer', 'écrire une somme sous la forme d’une addition.'], ['Échanger', 'remplacer des pièces ou des billets par d’autres de même valeur.'], ['Équivalent', 'qui possède la même valeur.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: ['**Les pièces et les billets en euros :**', ...MONNAIE, '**Je distingue les euros et les centimes.**', { decomp: ['16', '85'] }, '**Je connais quelques échanges utiles.**', { calc: ['20 € = 10 € + 10 €', '10 € = 5 € + 5 €', '2 € = 1 € + 1 €', '1 € = 50 c + 50 c'] }, { bulle: ['Je modifie la décomposition, mais la somme reste identique.'] }] },
    ],
    aRetenir: ['1 € = 100 centimes.', 'Je décompose la somme en euros et en centimes.', 'J’échange des pièces ou des billets de même valeur.', 'Les compositions changent, mais la somme reste identique.'],
    methodes: [{ titre: 'Ma méthode', etapes: ['**Je distingue les euros et les centimes.** 16,85 € = 16 € et 85 centimes.', '**Je cherche des décompositions additives.** 16 € = 10 € + 5 € + 1 € ; 85 c = 50 c + 20 c + 10 c + 5 c.', '**Je compose une première somme.** Je peux commencer par les pièces et billets de plus grande valeur possible.', '**Je trouve une deuxième façon de payer.** J’échange le billet de 10 € contre deux billets de 5 €.'], exTitre: 'Exemple : 16,85 €',
      ex: ['**Première façon :**', { t: 'monnaie', valeurs: rendu(1685), plus: true, largeur: 1000, k: 0.62 }, { calc: ['10 + 5 + 1 + 0,50 + 0,20 + 0,10 + 0,05 = 16,85 €'] }, '**Deuxième façon** (le billet de 10 € échangé contre 5 € + 5 €) :', { t: 'monnaie', valeurs: [500, 500, 500, 100, 50, 20, 10, 5], plus: true, largeur: 1000, k: 0.62 }, { calc: ['5 + 5 + 5 + 1 + 0,50 + 0,20 + 0,10 + 0,05 = 16,85 €'] }] }],
    reussis: ['Je reconnais la valeur des pièces et des billets.', 'Je distingue les euros et les centimes.', 'Je décompose correctement une somme.', 'J’utilise uniquement des pièces et des billets qui existent.', 'Je propose deux compositions réellement différentes.', 'Je vérifie que les deux sommes sont égales.'],
    exemples: [
      { chip: 'Le jeu à 23,60 €', source: MEMO(2), consigne: 'Je souhaite acheter un jeu à 23,60 €. Je cherche deux façons différentes de payer exactement cette somme.', figs: [{ t: 'objet', nom: 'jeu' }], champs: [], indice: '',
        etapes: [
          { titre: 'Première façon', vues: [[{ t: 'monnaie', valeurs: [2000, 200, 100, 50, 10], plus: true, k: 0.7 }, { calc: ['20 + 2 + 1 + 0,50 + 0,10 = 23,60 €'] }]] },
          { titre: 'J’échange', vues: [['J’échange 50 c contre 20 c + 20 c + 10 c.']] },
          { titre: 'Deuxième façon', vues: [[{ t: 'monnaie', valeurs: [2000, 200, 100, 20, 20, 10, 10], plus: true, k: 0.7 }, { calc: ['20 + 2 + 1 + 0,20 + 0,20 + 0,10 + 0,10 = 23,60 €'] }]] },
          { titre: 'Je vérifie', vues: [[{ rep: 'Les deux compositions ont la même valeur.' }]] },
        ] },
      X(MEMO(2), decomposerEx(1685), 'Décomposer 16,85 €'),
      X(MEMO(2), remplacerEx(1000, 500), '10 € = 5 € + 5 €'),
    ],
    jouer: [
      ...[465, 1735, 6480].map((c) => X(MEMO(2), deuxFaconsCahierEx(c))),
      X('Ajout', decomposerEx(2465)),
      X('Ajout', totalEx([2000, 200, 50, 20, 2])),
      X('Ajout', minimumEx(835)),
      X('Ajout', remplacerEx(2000, 500)),
      X('Ajout', manqueEx([200, 100, 5], 2, [1, 5, 20])),
    ],
  },
  ...LECONS2,
};
