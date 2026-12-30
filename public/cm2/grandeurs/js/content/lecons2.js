// Leçons « Apprendre », chapitres 3 à 8 : textes recopiés des fiches mémo 03 à 08 (version du 19 décembre), coquilles corrigées (cas 39) ;
// exemples des méthodes repris des premières fiches « Mémo » (mêmes chapitres) quand elles en donnent un ; « Je comprends » et autres explications : rédigés (À valider).
// 1 Vocabulaire, 2 Ce que je dois savoir, 7 À retenir (Je retiens) ; 3 Ma méthode (+ exemple illustré), 4 Je réussis si… ; 5 Exemple guidé ; 6 Je m'entraîne (À toi de jouer).
// Ajouts (À toi de jouer, après les exercices de la fiche) : liste « À valider » du README.
import { convertirEx, comparerEx, estimerEx } from '../gm/fabrique.js';
import { lireHorlogeEx, lireNumeriqueEx, convDureeEx, heureDecimaleEx, minuteDecimaleEx, perimetreEx, aireComptageEx, aireRectEx, aireAB, aireEtPerimetreEx, comparerAPEx } from '../gm/fabrique2.js';
import { placerAiguillesEx } from '../gm/fabrique3.js';
import { rectangle, carre, triangle, trapeze, enL } from '../rep/polygone.js';

const MEMO = (n) => `Fiche mémo ${n}`;
const X = (source, P, chip) => ({ ...P, source, ...(chip ? { chip } : {}) });
const R = (L, l) => Array.from({ length: l }, () => '#'.repeat(L)); // rectangle de L × l carreaux
const Q = (lignes, lab, o = {}) => ({ f: { t: 'quadrillage', lignes, px: 26, ...o }, lab });
const cm = (v) => ({ v, u: 'cm' });
/** Repères à estimer, en tuiles comme sur les fiches : illustration, nom, valeur. */
const TU = (nom, lab, val) => ({ f: { t: 'objet', nom, px: 104 }, lab, val });
const TUILES = (...L) => ({ rang: L, tuiles: true });
/** Deux cases « vers une unité plus petite / plus grande » (fiches 04, 05, 07). */
const DEUX = (a, b) => ({ table: { tete: ['Vers une unité plus petite : je **multiplie**.', 'Vers une unité plus grande : je **divise**.'], lignes: [[a, b]] } });

// Chapitre 6 : figures des fiches et des ajouts (sommets en cm, y vers le haut)
const H15 = Math.sqrt(15); // trapèze isocèle 7 cm / 5 cm, côtés obliques de 4 cm
const POLY_L = [[0, 0], [4, 0], [4, 2], [8, 2], [8, 5], [0, 5]];
const P6 = {
  triangle: () => perimetreEx({ pts: triangle(7, 6, 5), cotes: [cm('7'), cm('6'), cm('5')], vers: 'cm', nom: 'Un triangle' }),
  carre45: () => perimetreEx({ pts: carre(4.5), cotes: [cm('4,5'), { egal: 0 }, { egal: 0 }, { egal: 0 }], codes: [1, 1, 1, 1], droits: [0, 1, 2, 3], vers: 'cm', nom: 'Un carré', carre: true }),
  rect127: () => perimetreEx({ pts: rectangle(12, 7), cotes: [{ v: '1,2', u: 'dm' }, cm('7'), { egal: 0 }, { egal: 1 }], codes: [1, 2, 1, 2], droits: [0, 1, 2, 3], vers: 'cm', nom: 'Un rectangle', rect: true }),
  trapA: () => perimetreEx({ pts: trapeze(7, 5, H15), cotes: [cm('7'), cm('4'), cm('5'), cm('4')], vers: 'cm', nom: 'Figure A' }),
  carreB: () => perimetreEx({ pts: carre(6.5), cotes: [cm('6,5'), { egal: 0 }, { egal: 0 }, { egal: 0 }], codes: [1, 1, 1, 1], droits: [0, 1, 2, 3], vers: 'cm', nom: 'Figure B', carre: true }),
  rectC: () => perimetreEx({ pts: rectangle(15, 8), cotes: [{ v: '1,5', u: 'dm' }, cm('8'), { egal: 0 }, { egal: 1 }], codes: [1, 2, 1, 2], droits: [0, 1, 2, 3], vers: 'cm', nom: 'Figure C', rect: true }),
  // ajouts
  hexa: () => perimetreEx({ pts: enL(9, 6, 4, 2), cotes: [cm('5'), cm('4'), cm('4'), cm('2'), cm('9'), cm('6')], droits: [0, 1, 2, 3, 4, 5], vers: 'cm', nom: 'Un hexagone' }),
  isocele: () => perimetreEx({ pts: triangle(4, 6.5, 6.5), cotes: [cm('4'), cm('6,5'), { egal: 1 }], codes: [0, 1, 1], vers: 'cm', nom: 'Un triangle isocèle' }),
  maison: () => perimetreEx({ pts: [[0, 0], [6, 0], [6, 4], [3, 8], [0, 4]], cotes: [{ v: '60', u: 'mm' }, cm('4'), cm('5'), { egal: 2 }, { egal: 1 }], codes: [0, 2, 1, 1, 2], droits: [0, 1], vers: 'cm', nom: 'Un pentagone' }),
};

export const LECONS2 = {
  3: {
    intro: 'Lire et représenter une heure au format 24 h et convertir des durées en heures, minutes et secondes.',
    vocab: [['Heure', 'indication d’un moment de la journée.'], ['Durée', 'temps écoulé entre deux instants.'], ['Cadran', 'partie graduée d’une horloge.'], ['Trotteuse', 'aiguille qui indique les secondes.'], ['Convertir', 'exprimer une même durée dans une autre unité.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: [
        '**Les trois aiguilles de l’horloge :**', { rang: [{ f: { t: 'horloge', h: 10, m: 15, s: 30, sec: true, px: 230 }, lab: '**10 h 15 min 30 s**' }] },
        { liste: ['**La petite aiguille** indique les heures.', '**La grande aiguille** indique les minutes.', '**La trotteuse** (l’aiguille fine) indique les secondes.', 'Une graduation correspond à 1 minute ou à 1 seconde.', 'Entre deux nombres consécutifs, il y a 5 minutes ou 5 secondes.'] },
        { comprends: ['Sur le cadran, le 1 de la grande aiguille veut dire **5 minutes**, le 2 veut dire **10 minutes**, le 3 veut dire **15 minutes**… Je compte de 5 en 5 : **1 × 5, 2 × 5, 3 × 5…**', 'La petite aiguille fait le tour du cadran en 12 heures : dans une journée de 24 heures, elle fait **deux tours**, un le matin et un l’après-midi. C’est pourquoi je dois savoir si c’est le matin ou l’après-midi.'] },
        '**Les formats 12 h et 24 h :**', { rang: [{ f: { t: 'numerique', h: '08', m: 25, ampm: 'AM' }, lab: 'AM, le matin : **8 h 25**' }, { f: { t: 'numerique', h: '08', m: 25, ampm: 'PM' }, lab: 'PM, l’après-midi ou le soir : **20 h 25**' }] },
        { alerte: ['**Attention aux cas particuliers :**', '12:00 AM = 0 h (minuit)', '12:00 PM = 12 h (midi)'] },
        '**Les unités de durée et leurs relations :**', { t: 'unites', u: ['h', 'min', 's'], pas: ['60', '60'] },
        { calc: ['1 h = 60 min', '1 min = 60 s', '1 h = 3 600 s', '1 jour = 24 h'] },
        { comprends: ['Pour les durées, on ne compte **pas de 10 en 10** comme pour les longueurs : on compte **de 60 en 60**.', 'Une demi-heure, c’est 30 min ; un quart d’heure, c’est 15 min. Donc **1,5 h = 1 h 30 min** (et non 1 h 50 min).'] },
      ] },
    ],
    aRetenir: ['Je distingue les heures, les minutes et les secondes.', 'Je tiens compte du moment de la journée.', '1 h = 60 min. 1 min = 60 s.', 'Je multiplie ou divise pour convertir.'],
    methodes: [
      { titre: 'A. Lire l’heure sur une horloge', etapes: ['Je lis les heures indiquées par la petite aiguille.', 'Je compte les minutes de 5 en 5, puis graduation par graduation.', 'Je lis les secondes indiquées par la trotteuse.', 'Je tiens compte du moment de la journée.'],
        ex: [{ rang: [{ f: { t: 'horloge', h: 1, m: 25, s: 0, sec: true, px: 190 } }] }, { liste: ['La petite aiguille a dépassé le 1 : **1 h**.', 'La grande aiguille est sur le 5 : 5 × 5 = **25 min**.', 'La trotteuse est sur le 12 : **0 s**.'] }, { rep: 'Il est 1 h 25 min 0 s.' }] },
      { titre: 'B. Lire une heure au format 24 h', etapes: ['Je repère l’indication AM ou PM.', 'Pour AM, je conserve les heures, sauf 12 qui devient 0.', 'Pour PM, j’ajoute 12 aux heures, sauf lorsqu’il est déjà 12 h.'],
        ex: [{ rang: [{ f: { t: 'numerique', h: 1, m: 33, s: 40, ampm: 'PM' } }] }, { liste: ['Je lis l’heure : 1 h 33 min 40 s.', 'PM veut dire « l’après-midi » : j’ajoute 12 aux heures.', '1 h + 12 h = 13 h.'] }, { rep: '1:33:40 PM = 13 h 33 min 40 s' }, { calc: ['03:45 PM → 3 + 12 = 15 → **15 h 45**', '12:30 AM → 12 devient 0 → **0 h 30**'] }] },
      { titre: 'C. Placer les aiguilles', etapes: ['Je place la petite aiguille en tenant compte des minutes.', 'Je place la grande aiguille sur la graduation des minutes.', 'Je place la trotteuse sur la graduation des secondes.'], apres: [{ alerte: ['**Attention :** la petite aiguille avance progressivement entre deux nombres au cours de l’heure.'] }],
        ex: [{ centre: 'Je place **7 h 30**.' }, { rang: [{ f: { t: 'horloge', h: 7, m: 30, s: 0, px: 190 } }] }, { liste: ['30 min = 6 × 5 : la grande aiguille va sur le **6**.', 'À 7 h 30, la moitié de l’heure est passée : la petite aiguille est **au milieu, entre le 7 et le 8**.'] }] },
      { titre: 'D. Convertir une durée', etapes: ['Je repère l’unité de départ et l’unité demandée.', 'J’utilise les relations entre les unités.', 'Je multiplie ou je divise par 60 ou par 3 600.', 'J’additionne les durées converties si nécessaire.'],
        ex: ['**Heures → minutes**', { calc: ['2 h 15 min = 2 × 60 + 15 = 135 min'] }, '**Minutes → secondes**', { calc: ['3 min 25 s = 3 × 60 + 25 = 205 s'] }, '**Minutes → heures et minutes**', { calc: ['150 min = 2 × 60 + 30 = 2 h 30 min'] }, '**Nombres décimaux**', { calc: ['2,5 h = 2,5 × 60 = 150 min', '180 s = 180 ÷ 60 = 3 min'] }] },
    ],
    reussis: ['Je distingue les heures et les durées.', 'Je reconnais le rôle des trois aiguilles.', 'Je lis et représente une heure précise.', 'Je sais passer du format AM/PM au format 24 h.', 'Je connais les relations entre h, min et s.', 'Je choisis le bon calcul pour convertir une durée.', 'Je n’oublie pas les unités dans mes réponses.'],
    exemples: [
      X(MEMO(3), lireHorlogeEx(9, 20, 0, { sec: false }), 'Je lis l’heure'),
      X(MEMO(3), placerAiguillesEx(16, 45), 'Je place les aiguilles'),
      X(MEMO(3), convDureeEx('h-min', 2 * 3600 + 15 * 60), '2 h 15 min en min'),
      X(MEMO(3), heureDecimaleEx(15, 'hmin'), '1,5 h = 1 h 30 min'),
    ],
    jouer: [
      X(MEMO(3), lireHorlogeEx(9, 30, 30)),
      X(MEMO(3), lireNumeriqueEx(4, 35, null, 'PM')),
      X(MEMO(3), placerAiguillesEx(18, 40, 15, { sec: true })),
      X(MEMO(3), convDureeEx('h-min', 2 * 3600 + 35 * 60)),
      X(MEMO(3), minuteDecimaleEx(45)),
      X(MEMO(3), convDureeEx('s-h', 7200)),
    ],
  },
  4: {
    intro: 'Estimer des masses à l’aide de repères connus, convertir des masses exprimées dans différentes unités et comparer des masses.',
    vocab: [['Masse', 'grandeur que l’on mesure à l’aide d’une balance.'], ['Unité de masse', 'unité utilisée pour exprimer une masse.'], ['Estimer', 'donner une valeur approximative, sans mesurer précisément.'], ['Convertir', 'exprimer une même masse dans une autre unité.'], ['Comparer', 'déterminer quelle masse est la plus grande, la plus petite ou si elles sont égales.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: [
        '**Les unités de masse**, de la **tonne** au **milligramme** :', { t: 'unites', u: ['t', 'kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], pas: ['1 000', '10', '10', '10', '10', '10', '10'], fort: 'kg' }, { calc: ['1 t = 1 000 kg', '1 kg = 1 000 g', '1 g = 1 000 mg'] },
        '**Le kilogramme (kg)** est l’unité de référence des masses.',
        { comprends: ['Du kilogramme au milligramme, chaque unité est **10 fois plus grande** que celle qui est à sa droite : 1 kg = 10 hg, 1 hg = 10 dag, 1 dag = 10 g…', 'Entre la tonne et le kilogramme, c’est différent : **1 t = 1 000 kg**. Dans le tableau de conversion, il y a deux colonnes sans nom entre t et kg.'] },
        '**Des repères pour estimer :**', TUILES(TU('voiture', 'Une voiture', '≈ 1 t'), TU('farine', 'Un paquet de farine', '1 kg'), TU('pomme', 'Une pomme', '≈ 150 g'), TU('trombone', 'Un trombone', '≈ 1 g'), TU('riz', 'Un grain de riz', '≈ 25 mg')),
      ] },
    ],
    aRetenir: ['Je connais les unités de masse.', 'J’utilise des repères pour **estimer**.', 'Vers une unité plus petite, je **multiplie**.', 'Vers une unité plus grande, je **divise**.', 'Je compare dans une **même unité**.'],
    methodes: [
      { titre: 'A. Estimer une masse', etapes: ['J’observe l’objet.', 'Je pense à une masse de référence que je connais.', 'Je choisis l’estimation la plus vraisemblable.'],
        ex: [TUILES(TU('lait', 'La masse d’une brique de lait pleine', '1 g – 1 kg – 1 t ?')), { liste: ['Je pense au paquet de farine : **1 kg**.', 'Une brique de lait pleine est à peu près aussi lourde.', '1 g, c’est trop léger (c’est un trombone). 1 t, c’est trop lourd (c’est une voiture).'] }, { rep: 'Je choisis 1 kg.' }] },
      { titre: 'B. Convertir une masse', etapes: ['Je repère l’unité de départ et l’unité demandée.', 'Je détermine la relation entre les deux unités.', 'Je multiplie ou je divise par 10, 100, 1 000…', 'J’écris le résultat avec la nouvelle unité.'],
        ex: [DEUX('3,5 t = 3,5 × 1 000 = **3 500 kg**', '350 g = 350 ÷ 1 000 = **0,35 kg**'), 'Dans le tableau, je place le chiffre des unités de 3,5 dans la colonne des **t**, puis je complète par des zéros jusqu’à la colonne des **kg** :', { t: 'tableau', famille: 'masse', nombre: '3,5', u: 't', vers: 'kg', etape: 'fin' }] },
      { titre: 'C. Comparer des masses', etapes: ['Je convertis les masses dans une même unité.', 'Je compare les nombres obtenus.', 'J’écris la comparaison avec le signe qui convient : <, > ou =.'],
        ex: [{ centre: '**1,8 kg … 1 950 g**' }, { calc: ['1,8 kg = 1 800 g', '1 800 < 1 950', '**1,8 kg < 1 950 g**'] }] },
    ],
    reussis: ['Je connais les unités de masse et leurs relations.', 'Je choisis une estimation vraisemblable.', 'Je sais quand multiplier ou diviser.', 'Je convertis correctement les nombres décimaux.', 'Je compare des masses dans une même unité.', 'Je n’oublie jamais d’écrire l’unité de mesure.'],
    exemples: [
      X(MEMO(4), estimerEx('elephant', 'La masse d’un éléphant adulte', ['4 kg', '4 t', '4 g'], 1, { pourquoiRef: 'Une voiture pèse environ 1 t. Un éléphant adulte est bien plus lourd qu’une voiture : il pèse plusieurs tonnes.' }), 'Estimer'),
      X(MEMO(4), convertirEx('3,5', 't', 'kg'), '3,5 t en kg'),
      X(MEMO(4), convertirEx('350', 'g', 'kg'), '350 g en kg'),
      X(MEMO(4), comparerEx('2,5', 'kg', '2 050', 'g'), 'Comparer'),
    ],
    jouer: [
      X(MEMO(4), estimerEx('chat', 'La masse d’un chat adulte', ['4 g', '4 kg', '4 t'], 1, { pourquoiRef: 'Un paquet de farine pèse 1 kg. Un chat pèse autant que quelques paquets de farine.' })),
      ...[['2,8', 't', 'kg'], ['3 250', 'kg', 't'], ['4,6', 'kg', 'g'], ['75', 'g', 'kg'], ['2,5', 'g', 'mg'], ['350', 'mg', 'g']].map(([n, u, v]) => X(MEMO(4), convertirEx(n, u, v))),
      ...[['1,5', 't', '1 450', 'kg'], ['2,8', 'kg', '2 800', 'g'], ['0,6', 'g', '650', 'mg']].map(([a, ua, b, ub]) => X(MEMO(4), comparerEx(a, ua, b, ub))),
    ],
  },
  5: {
    intro: 'Estimer des contenances à l’aide de repères connus, convertir des mesures exprimées dans différentes unités et comparer des contenances.',
    vocab: [['Contenance', 'quantité de liquide qu’un récipient peut contenir.'], ['Unité de mesure', 'unité utilisée pour exprimer une grandeur.'], ['Estimer', 'donner une valeur approximative, sans mesurer précisément.'], ['Convertir', 'exprimer une même mesure dans une autre unité.'], ['Comparer', 'déterminer quelle contenance est la plus grande, la plus petite ou si elles sont égales.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: [
        '**Les unités de contenance**, de l’**hectolitre** au **millilitre** :', { t: 'unites', u: ['hL', 'daL', 'L', 'dL', 'cL', 'mL'], fort: 'L' }, { calc: ['1 hL = 100 L', '1 daL = 10 L', '1 L = 10 dL = 100 cL = 1 000 mL', '1 cL = 10 mL'] },
        '**Le litre (L)** est l’unité de référence des contenances.',
        { comprends: ['Chaque unité est **10 fois plus grande** que celle qui est à sa droite : 1 hL = 10 daL, 1 daL = 10 L, 1 L = 10 dL…', 'Les noms aident : **centi**litre = centième de litre (1 L = 100 cL) ; **milli**litre = millième de litre (1 L = 1 000 mL).'] },
        '**Des repères pour estimer :**', TUILES(TU('tonneau', 'Un tonneau', '≈ 1 hL'), TU('seau', 'Un seau', '≈ 10 L'), TU('lait', 'Une brique de lait', '1 L'), TU('canette', 'Une canette', '33 cL'), TU('verre', 'Un verre', '≈ 20 cL'), TU('cuillere', 'Une cuillère à café', '≈ 5 mL')),
      ] },
    ],
    aRetenir: ['Je connais les unités de contenance.', 'J’utilise des repères pour **estimer**.', 'Vers une unité plus petite, je **multiplie**.', 'Vers une unité plus grande, je **divise**.', 'Je compare dans une **même unité**.'],
    methodes: [
      { titre: 'A. Estimer une contenance', etapes: ['J’observe le récipient.', 'Je pense à une contenance de référence que je connais.', 'Je choisis l’estimation la plus vraisemblable.'],
        ex: [TUILES(TU('seau', 'La contenance d’un seau', '10 mL – 10 L – 10 hL ?')), { liste: ['Je pense à la brique de lait : **1 L**.', 'Il faut environ 10 briques de lait pour remplir un seau.', '10 mL, c’est trop petit (deux cuillères à café). 10 hL = 1 000 L, c’est trop grand.'] }, { rep: 'Je choisis 10 L.' }] },
      { titre: 'B. Convertir une contenance', etapes: ['Je repère l’unité de départ et l’unité demandée.', 'Je détermine la relation entre les deux unités.', 'Je multiplie ou je divise par 10, 100, 1 000…', 'J’écris le résultat avec la nouvelle unité.'],
        ex: [DEUX('2,75 L = 2,75 × 100 = **275 cL**', '450 mL = 450 ÷ 1 000 = **0,45 L**'), 'Dans le tableau, le chiffre des unités de 2,75 va dans la colonne des **L** ; la virgule se place après la colonne des **cL** :', { t: 'tableau', famille: 'contenance', nombre: '2,75', u: 'L', vers: 'cL', etape: 'fin' }] },
      { titre: 'C. Comparer des contenances', etapes: ['Je convertis les contenances dans une même unité.', 'Je compare les nombres obtenus.', 'J’écris la comparaison avec le signe qui convient : <, > ou =.'],
        ex: [{ centre: '**1,5 L … 145 cL**' }, { calc: ['1,5 L = 150 cL', '150 > 145', '**1,5 L > 145 cL**'] }] },
    ],
    reussis: ['Je connais les unités de contenance et leurs relations.', 'Je choisis une estimation vraisemblable.', 'Je sais quand multiplier ou diviser.', 'Je convertis correctement les nombres décimaux.', 'Je compare des contenances dans une même unité.', 'Je n’oublie jamais d’écrire l’unité de mesure.'],
    exemples: [
      X(MEMO(5), estimerEx('baignoire', 'La contenance d’une baignoire', ['150 mL', '150 L', '150 hL'], 1, { pourquoiRef: 'Un seau, c’est environ 10 L. Pour remplir une baignoire, il faut beaucoup de seaux : environ 15.' }), 'Estimer'),
      X(MEMO(5), convertirEx('4,25', 'L', 'cL'), '4,25 L en cL'),
      X(MEMO(5), convertirEx('125', 'mL', 'L'), '125 mL en L'),
      X(MEMO(5), comparerEx('0,8', 'L', '850', 'mL'), 'Comparer'),
    ],
    jouer: [
      X(MEMO(5), estimerEx('gourde', 'La contenance d’une petite gourde', ['50 mL', '50 cL', '50 L'], 1, { pourquoiRef: 'Une canette contient 33 cL. Une petite gourde contient un peu plus qu’une canette.' })),
      ...[['3,75', 'hL', 'L'], ['245', 'L', 'hL'], ['4,6', 'daL', 'L'], ['85', 'cL', 'L'], ['2,5', 'dL', 'mL'], ['375', 'mL', 'L']].map(([n, u, v]) => X(MEMO(5), convertirEx(n, u, v))),
      ...[['2,4', 'hL', '245', 'L'], ['3,6', 'L', '360', 'cL'], ['0,7', 'L', '650', 'mL']].map(([a, ua, b, ub]) => X(MEMO(5), comparerEx(a, ua, b, ub))),
    ],
  },
  6: {
    intro: 'Identifier le contour d’une figure, calculer son périmètre en additionnant les longueurs de ses côtés et exprimer le résultat dans l’unité demandée.',
    vocab: [['Périmètre', 'longueur du contour d’une figure fermée.'], ['Contour', 'ligne qui délimite une figure.'], ['Côté', 'segment qui forme une partie du contour d’un polygone.'], ['Polygone', 'figure fermée formée de segments.'], ['Unité de longueur', 'unité utilisée pour exprimer une longueur ou un périmètre.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: [
        { comprends: ['Le périmètre, c’est la longueur du chemin que je parcours si je fais **tout le tour** de la figure en suivant ses bords, et que je reviens à mon point de départ.', 'Le périmètre est une **longueur** : il s’exprime en mm, cm, dm, m, km…'] },
        '**Le périmètre d’un polygone :** pour calculer le périmètre d’un polygone, j’additionne les longueurs de tous ses côtés.',
        { t: 'polygone', pts: POLY_L, cotes: ['4 cm', '2 cm', '4 cm', '3 cm', '8 cm', '5 cm'], droits: [0, 1, 2, 3, 4, 5], taille: 170 }, { calc: ['P = 8 + 3 + 4 + 2 + 4 + 5', 'P = 26 cm'] },
        '**Les propriétés des figures m’aident à calculer :**',
        { cartes: [
          { titre: 'Le carré', L: [{ t: 'polygone', pts: carre(4), cotes: ['4 cm', null, null, null], codes: [1, 1, 1, 1], droits: [0, 1, 2, 3], taille: 120 }, 'Les quatre côtés ont la même longueur.', { calc: ['4 + 4 + 4 + 4 = 16', 'ou 4 × 4 = 16', 'P = 16 cm'] }] },
          { titre: 'Le rectangle', L: [{ t: 'polygone', pts: rectangle(6, 3), cotes: ['6 cm', '3 cm', null, null], codes: [1, 2, 1, 2], droits: [0, 1, 2, 3], taille: 140 }, 'Les côtés opposés ont la même longueur.', { calc: ['6 + 3 + 6 + 3 = 18', 'ou 2 × (6 + 3) = 18', 'P = 18 cm'] }] },
        ] },
        '**Les unités du périmètre :** km – hm – dam – m – dm – cm – mm.', { bulle: ['Avant d’additionner les longueurs, je les exprime dans une même unité.'] },
      ] },
    ],
    aRetenir: ['Le périmètre est la longueur du **contour**.', 'Je détermine la longueur de chaque côté.', 'Je convertis dans une **même unité**.', 'J’additionne les longueurs des côtés.'],
    methodes: [{ titre: 'Ma méthode', etapes: ['**Je repère le contour de la figure.** J’identifie tous les côtés.', '**Je détermine la longueur de chaque côté.** J’utilise les mesures données et les propriétés de la figure.', '**Je convertis les longueurs si nécessaire.** Je les exprime toutes dans l’unité demandée.', '**J’additionne les longueurs des côtés.** J’écris mon calcul et le résultat avec la bonne unité.'],
      ex: [{ t: 'polygone', pts: rectangle(12, 7), cotes: ['1,2 dm', '7 cm', null, null], codes: [1, 2, 1, 2], droits: [0, 1, 2, 3], taille: 170 }, { liste: ['Le contour a **4 côtés**.', 'C’est un rectangle : les côtés opposés mesurent 1,2 dm et 7 cm.', 'Les unités sont différentes : 1,2 dm = **12 cm**.', 'J’additionne les 4 côtés.'] }, { calc: ['P = 12 + 7 + 12 + 7', 'P = 38 cm'] }] }],
    reussis: ['Je repère le contour de la figure.', 'Je détermine la longueur de chaque côté.', 'J’utilise les propriétés des figures.', 'J’exprime les longueurs dans une même unité.', 'Je compte chaque côté une seule fois.', 'J’écris mon calcul et le résultat avec l’unité demandée.'],
    exemples: [
      X(MEMO(6), P6.triangle(), 'Additionner : un triangle'),
      X(MEMO(6), P6.carre45(), 'Utiliser les propriétés : un carré'),
      X(MEMO(6), P6.rect127(), 'Convertir et calculer : un rectangle'),
    ],
    jouer: [
      X(MEMO(6), P6.trapA()),
      X(MEMO(6), P6.carreB()),
      X(MEMO(6), P6.rectC()),
      X('Ajout', P6.hexa()),
      X('Ajout', P6.isocele()),
      X('Ajout', P6.maison()),
    ],
  },
  7: {
    intro: 'Comparer des aires, déterminer l’aire d’une figure à l’aide d’une unité d’aire, convertir des mesures d’aire et calculer l’aire d’un carré ou d’un rectangle.',
    vocab: [['Surface', 'partie du plan occupée par une figure.'], ['Aire', 'mesure d’une surface.'], ['Unité d’aire', 'surface de référence utilisée pour mesurer une aire.'], ['Pavage', 'recouvrement d’une surface sans trou ni chevauchement.'], ['Convertir', 'exprimer une même aire dans une autre unité.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: [
        '**L’aire est la mesure de la surface occupée par une figure.** Pour la mesurer, je compte combien de fois l’unité d’aire (un carreau) recouvre la figure.',
        { rang: [Q(R(4, 2), 'A : 8 unités', { aire: true }), Q(['###', '###', '##.'], 'B : 8 unités', { aire: true }), Q(['#'], '1 unité d’aire', { aire: true })] },
        { bulle: ['Des figures de formes différentes peuvent avoir la même aire.'] },
        '**Les unités d’aire sont construites à partir de carrés :** 1 m² est l’aire d’un carré de 1 m de côté, 1 dm² celle d’un carré de 1 dm de côté, 1 cm² celle d’un carré de 1 cm de côté.',
        { rang: [{ f: { t: 'quadrillage', lignes: R(10, 10), px: 24, cotes: ['1 dm', '1 dm'] }, lab: '**1 dm² = 100 cm²**' }] },
        { comprends: ['1 dm = 10 cm. Dans un carré de 1 dm de côté, il y a **10 rangées de 10 petits carrés** de 1 cm² : 10 × 10 = 100.', 'Attention : pour les longueurs, 1 dm = 10 cm ; pour les aires, **1 dm² = 100 cm²**. On passe d’une unité d’aire à l’unité voisine en multipliant ou en divisant par **100**.'] },
        '**Les relations entre les unités d’aire :**', { t: 'unites', u: ['m²', 'dm²', 'cm²'], pas: ['100', '100'] }, { calc: ['1 m² = 100 dm²', '1 dm² = 100 cm²', '1 m² = 10 000 cm²'] },
        '**Des repères pour estimer :**', { liste: ['Un petit carreau de mosaïque ≈ **1 cm²**', 'Un dessous de verre carré ≈ **100 cm²**', 'Un petit tapis carré ≈ **1 m²**'] },
      ] },
    ],
    aRetenir: ['L’aire mesure une **surface**.', 'Je compte les carrés unités.', 'Je convertis d’une unité à la suivante : **× 100** ou **÷ 100**.', 'Je multiplie pour calculer l’aire d’un rectangle ou d’un carré.', 'Je n’oublie pas l’**unité d’aire**.'],
    methodes: [
      { titre: 'A. Comparer des aires', etapes: ['Je repère l’unité d’aire utilisée.', 'Je détermine le nombre d’unités d’aire de chaque figure.', 'Je compare les nombres dans une même unité.', 'J’écris le signe qui convient : <, > ou =.'],
        ex: [{ rang: [Q(R(4, 2), 'A : 8 unités', { aire: true }), Q(['###', '###', '##.'], 'B : 8 unités', { aire: true })] }, { calc: ['8 = 8', '**Aire de A = aire de B**'] }] },
      { titre: 'B. Convertir une aire', etapes: ['Je repère l’unité de départ et l’unité demandée.', 'Je détermine la relation entre les deux unités.', 'Je multiplie ou je divise par 100 ou 10 000.', 'J’écris le résultat avec la nouvelle unité.'],
        ex: [DEUX('2,5 dm² = 2,5 × 100 = **250 cm²**', '350 cm² = 350 ÷ 100 = **3,5 dm²**'), 'Dans le tableau des aires, chaque unité a **deux colonnes** :', { t: 'tableau', famille: 'aire', nombre: '2,5', u: 'dm²', vers: 'cm²', etape: 'fin' }] },
      { titre: 'C. Calculer l’aire d’un carré ou d’un rectangle', etapes: ['Je repère les dimensions de la figure.', 'Je les exprime dans une même unité.', 'Je multiplie le nombre de carrés d’une rangée par le nombre de rangées (ou les dimensions).', 'J’écris le résultat dans l’unité d’aire qui convient.'],
        ex: [{ cartes: [
          { titre: 'Le carré', L: [{ t: 'quadrillage', lignes: R(4, 4), px: 24, cotes: ['4 cm', '4 cm'] }, { calc: ['4 rangées de 4 carrés', '4 + 4 + 4 + 4 = 16', '4 × 4 = 16', 'Aire : 16 cm²'] }] },
          { titre: 'Le rectangle', L: [{ t: 'quadrillage', lignes: R(6, 3), px: 24, cotes: ['6 cm', '3 cm'] }, { calc: ['3 rangées de 6 carrés', '6 + 6 + 6 = 18', '3 × 6 = 18', 'Aire : 18 cm²'] }] },
        ] }] },
    ],
    reussis: ['Je distingue une surface de son contour.', 'Je repère l’unité d’aire utilisée.', 'Je détermine correctement le nombre de carrés unités.', 'Je connais les relations entre les unités d’aire.', 'Je compare des aires exprimées dans une même unité.', 'Je calcule l’aire d’un carré ou d’un rectangle.', 'J’écris le résultat avec la bonne unité d’aire.'],
    exemples: [
      X(MEMO(7), aireAB(R(4, 3), 'cm²', 'dm²', [5, 3], 'cm²'), 'Comparer, convertir, calculer'),
      X(MEMO(7), convertirEx('2,5', 'dm²', 'cm²'), '2,5 dm² en cm²'),
      X(MEMO(7), convertirEx('350', 'cm²', 'dm²'), '350 cm² en dm²'),
    ],
    jouer: [
      X(MEMO(7), aireAB(R(5, 3), 'cm²', 'dm²', [4, 4], 'cm²')),
      X('Ajout', aireComptageEx(['####.', '#####', '##...'], 'cm²')),
      X('Ajout', aireRectEx(7, 4, 'cm²')),
      X('Ajout', convertirEx('4,2', 'm²', 'dm²')),
      X('Ajout', convertirEx('1 800', 'cm²', 'dm²')),
      X('Ajout', comparerEx('2', 'dm²', '190', 'cm²')),
    ],
  },
  8: {
    intro: 'Distinguer l’aire et le périmètre d’une figure, les calculer et comprendre que deux figures de même aire peuvent avoir des périmètres différents, et inversement.',
    vocab: [['Surface', 'partie du plan occupée par une figure.'], ['Contour', 'ligne qui délimite une figure.'], ['Aire', 'mesure d’une surface.'], ['Périmètre', 'longueur du contour d’une figure fermée.']],
    retenir: [
      { titre: 'Ce que je dois savoir', L: [
        { cartes: [
          { titre: 'L’aire', L: [{ t: 'quadrillage', lignes: R(4, 3), px: 26, aire: true }, 'C’est la mesure de la **surface** occupée par une figure.', 'Je compte les carreaux.', { centre: 'En **cm²**, **dm²**, **m²**…' }] },
          { titre: 'Le périmètre', L: [{ t: 'quadrillage', lignes: R(4, 3), px: 26, contour: true }, 'C’est la longueur du **contour** d’une figure.', 'Je mesure le tour de la figure.', { centre: 'En **cm**, **dm**, **m**…' }] },
        ] },
        '**L’aire et le périmètre sont deux grandeurs différentes.** Pour une même figure :',
        { rang: [{ f: { t: 'quadrillage', lignes: ['####', '####', '##..'], px: 30, legende: '1 carreau = 1 cm²', contour: true }, lab: '' }] },
        { cartes: [{ titre: 'Pour l’aire', L: ['Je compte les carreaux à l’intérieur.', { calc: ['4 + 4 + 2 = 10', 'Aire = 10 cm²'] }] }, { titre: 'Pour le périmètre', L: ['J’additionne les longueurs du contour, sans oublier les décrochements.', { calc: ['4 + 2 + 2 + 1 + 2 + 3 = 14', 'Périmètre = 14 cm'] }] }] },
        '**Une même aire, des périmètres différents :**', { rang: [Q(R(3, 4), 'Aire : 12 cm² — Périmètre : 14 cm', { contour: true }), Q(R(6, 2), 'Aire : 12 cm² — Périmètre : 16 cm', { contour: true })] },
        '**Un même périmètre, des aires différentes :**', { rang: [Q(R(4, 4), 'Aire : 16 cm² — Périmètre : 16 cm', { contour: true }), Q(R(6, 2), 'Aire : 12 cm² — Périmètre : 16 cm', { contour: true })] },
        { bulle: ['L’aire et le périmètre ne varient pas nécessairement de la même manière.'] },
        { comprends: ['Si j’allonge une figure en la rendant plus étroite, son aire peut rester la même alors que son contour s’allonge : c’est le cas des deux figures de 12 cm² ci-dessus.', 'Je ne peux donc pas dire : « la figure qui a le plus grand périmètre a forcément la plus grande aire ». Je dois **calculer les deux**.'] },
      ] },
    ],
    aRetenir: ['**Aire** : je mesure la surface en cm², dm² ou m².', '**Périmètre** : je mesure le contour en unités de longueur.', '**Même aire** : périmètres souvent différents.', '**Même périmètre** : aires souvent différentes.'],
    methodes: [
      { titre: 'A. Calculer l’aire', etapes: ['Je repère l’unité d’aire utilisée.', 'Je compte les carrés unités ou je multiplie les dimensions du carré ou du rectangle exprimées dans une même unité.', 'J’écris le résultat avec la bonne unité d’aire.'],
        ex: [{ rang: [{ f: { t: 'quadrillage', lignes: R(4, 3), px: 28, aire: true, legende: '1 carreau = 1 cm²' } }] }, { calc: ['3 rangées de 4 carrés', '4 × 3 = 12', 'A = 12 cm²'] }] },
      { titre: 'B. Calculer le périmètre', etapes: ['Je repère le contour de la figure.', 'Je détermine la longueur de chaque côté.', 'J’exprime les longueurs dans une même unité.', 'J’additionne les longueurs des côtés et j’écris le résultat avec la bonne unité.'],
        ex: [{ rang: [{ f: { t: 'quadrillage', lignes: R(4, 3), px: 28, contour: true, cotes: ['4 cm', '3 cm'] } }] }, { calc: ['4 + 3 + 4 + 3 = 14', 'P = 14 cm'] }] },
      { titre: 'C. Comparer les aires et les périmètres', etapes: ['Je compare les aires dans une même unité d’aire.', 'Je compare les périmètres dans une même unité de longueur.', 'J’écris chaque comparaison avec le signe qui convient : <, > ou =.'],
        ex: [{ rang: [Q(R(4, 4), 'A : 16 cm² — P : 16 cm', { contour: true }), Q(R(6, 2), 'B : 12 cm² — P : 16 cm', { contour: true })] }, { calc: ['16 > 12 : **Aire de A > aire de B**', '16 = 16 : **Périmètre de A = périmètre de B**'] }] },
    ],
    reussis: ['Je distingue la surface du contour.', 'Je calcule correctement l’aire de chaque figure.', 'Je calcule correctement le périmètre de chaque figure.', 'J’exprime les longueurs dans une même unité.', 'Je compare des aires exprimées dans une même unité.', 'Je compare les périmètres entre eux.', 'J’écris mon calcul et le résultat avec l’unité demandée.'],
    exemples: [
      X(MEMO(8), comparerAPEx(R(4, 4), R(8, 2)), 'Comparer A et B'),
      X(MEMO(8), aireEtPerimetreEx(['####', '####', '##..']), 'Aire et périmètre'),
    ],
    jouer: [
      X(MEMO(8), aireEtPerimetreEx(R(5, 4))),
      X(MEMO(8), aireEtPerimetreEx(R(6, 2))),
      X(MEMO(8), comparerAPEx(R(5, 4), R(6, 2))),
      X('Ajout', aireEtPerimetreEx(['###', '#..', '###'])),
      X('Ajout', comparerAPEx(R(5, 1), R(4, 2))),
      X('Ajout', comparerAPEx(['###', '###'], ['##..', '####'])),
    ],
  },
};
