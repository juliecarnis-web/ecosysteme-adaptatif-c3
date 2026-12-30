// Fabrique d'exercices : à partir des données (nombre, unités, prix…), un exercice complet :
// consigne, représentations, champs de réponse, pièges (message ciblé), indice et correction pas à pas.
// Toutes les réponses sont calculées exactement (dec.js). Sert aux leçons (Apprendre) et, à l'étape 2, aux générateurs.
import { objetPour } from '../gen/vraisemblable.js';
import { lire, ecrire, D, fois10, convertir, ecart, egal, cmp, puissance, FAMILLES, euros, ecrireEuros, eurosEtCentimes, rendu, nomValeur, estBillet, famille } from './dec.js';

const N = (s) => ecrire(lire(s)); // écriture française normalisée
const nomFam = { longueur: 'longueurs', masse: 'masses', contenance: 'contenances', aire: 'aires' };
const fam = (u) => Object.keys(FAMILLES).find((f) => FAMILLES[f].u.includes(u));

// ───── Convertir ─────
/** « 3,5 km = … m ». */
export function convertirEx(nombre, u, vers, o = {}) {
  const F = fam(u), x = lire(nombre), k = ecart(u, vers), y = convertir(x, u, vers), p = puissance(k), plusPetite = k > 0;
  const op = plusPetite ? `${N(nombre)} × ${p}` : `(${N(nombre)} ÷ ${p})`;
  const pieges = [
    [ecrire(x), `Tu as recopié le nombre : il faut le convertir. 1 ${plusPetite ? u : vers} = ${p} ${plusPetite ? vers : u}.`],
    [ecrire(fois10(x, -k)), `Le ${vers} est une unité plus ${plusPetite ? 'petite' : 'grande'} que le ${u} : il faut ${plusPetite ? 'multiplier' : 'diviser'}, pas ${plusPetite ? 'diviser' : 'multiplier'}.`],
    [ecrire(fois10(x, k - Math.sign(k))), `La virgule n’est pas au bon endroit : de ${u} à ${vers}, on ${plusPetite ? 'multiplie' : 'divise'} par ${p}. Il manque un zéro ou un rang.`],
    [ecrire(fois10(x, k + Math.sign(k))), `La virgule n’est pas au bon endroit : de ${u} à ${vers}, on ${plusPetite ? 'multiplie' : 'divise'} par ${p}, pas par ${puissance(k + Math.sign(k))}.`],
  ].filter(([v]) => lire(v)).filter(([v], i, A) => !egal(lire(v), y) && A.findIndex(([w]) => egal(lire(w), lire(v))) === i);
  const T = (etape) => ({ t: 'tableau', famille: F, nombre: N(nombre), u, vers, etape });
  const etapes = [
    { titre: 'Je compare les unités', vues: [[`Le **${vers}** est une unité plus **${plusPetite ? 'petite' : 'grande'}** que le **${u}** : je **${plusPetite ? 'multiplie' : 'divise'}**.`, `1 ${plusPetite ? u : vers} = ${p} ${plusPetite ? vers : u}`]] },
    { titre: 'Je place le nombre dans le tableau', vues: [[`Le chiffre des unités va dans la colonne des **${u}** ; la virgule se place juste après.`, T('place')]] },
    { titre: 'Je déplace la virgule', vues: [[`Je déplace la virgule après la colonne des **${vers}** : ${Math.abs(k)} rang${Math.abs(k) > 1 ? 's' : ''} vers la ${plusPetite ? 'droite' : 'gauche'}.`, T('virgule')], [`Je complète avec des zéros les colonnes vides (ils sont encadrés).`, T('fin')]] },
    { titre: 'J’écris le résultat', vues: [[{ calc: [`1 ${plusPetite ? u : vers} = ${p} ${plusPetite ? vers : u}`, `${N(nombre)} ${plusPetite ? '×' : '÷'} ${p} = ${ecrire(y)}`] }, { rep: `${N(nombre)} ${u} = ${ecrire(y)} ${vers}` }]] },
  ];
  void op;
  return {
    consigne: o.consigne || `Convertis dans l’unité demandée.`, figs: o.figs || [],
    champs: [{ id: 'r', type: 'nombre', ligne: true, label: `${N(nombre)} ${u} =`, u: vers, rep: ecrire(y), pieges, why: `Le ${vers} est une unité plus ${plusPetite ? 'petite' : 'grande'} que le ${u} : je ${plusPetite ? 'multiplie' : 'divise'}. 1 ${plusPetite ? u : vers} = ${p} ${plusPetite ? vers : u}, donc ${N(nombre)} ${plusPetite ? '×' : '÷'} ${p} = ${ecrire(y)}. ${N(nombre)} ${u} = ${ecrire(y)} ${vers}.` }],
    indice: `Le ${vers} est-il plus petit ou plus grand que le ${u} ? Place le nombre dans le tableau de conversion, puis déplace la virgule.`,
    etapes, donnees: { type: 'convertir', famille: F, nombre: N(nombre), u, vers },
  };
}

// ───── Comparer ─────
const SIGNES = ['<', '>', '='];
/** « 1,6 m … 150 cm » : comparer avec <, > ou =. On convertit dans la plus petite des deux unités. */
export function comparerEx(a, ua, b, ub, o = {}) {
  const F = fam(ua), A = lire(a), B = lire(b), u = ecart(ua, ub) >= 0 ? ub : ua;
  const Ac = convertir(A, ua, u), Bc = convertir(B, ub, u), s = cmp(Ac, Bc), rep = s < 0 ? 0 : s > 0 ? 1 : 2;
  const naif = cmp(A, B), iNaif = naif < 0 ? 0 : naif > 0 ? 1 : 2;
  const msgs = SIGNES.map((_, i) => (i === rep ? null : i === iNaif ? `Tu as comparé ${N(a)} et ${N(b)} sans regarder les unités. Exprime d’abord les deux ${nomFam[F]} dans la même unité.` : `Exprime d’abord les deux ${nomFam[F]} dans la même unité : ${ua !== u ? `${N(a)} ${ua} = ${ecrire(Ac)} ${u}` : `${N(b)} ${ub} = ${ecrire(Bc)} ${u}`}.`));
  const conv = ua !== u ? [N(a), ua] : ub !== u ? [N(b), ub] : null;
  const etapes = [
    { titre: 'Je convertis dans une même unité', vues: conv ? [[`Je convertis en **${u}** :`, { calc: [`${conv[0]} × ${puissance(ecart(conv[1], u))} = ${ecrire(convertir(lire(conv[0]), conv[1], u))}`, `${conv[0]} ${conv[1]} = ${ecrire(convertir(lire(conv[0]), conv[1], u))} ${u}`] }, { t: 'tableau', famille: F, nombre: conv[0], u: conv[1], vers: u, etape: 'fin' }]] : [['Les deux mesures sont déjà dans la même unité.']] },
    { titre: 'Je compare les nombres', vues: [[{ rep: `${ecrire(Ac)} ${SIGNES[rep]} ${ecrire(Bc)}` }]] },
    { titre: 'J’écris la comparaison demandée', vues: [[{ rep: `${N(a)} ${ua} ${SIGNES[rep]} ${N(b)} ${ub}` }]] },
  ];
  return {
    consigne: o.consigne || 'Compare avec le signe <, > ou =.', figs: [],
    champs: [{ id: 'r', type: 'choix', label: `${N(a)} ${ua} … ${N(b)} ${ub}`, opts: SIGNES, rep, msgs, gros: true }],
    indice: 'Exprime les deux mesures dans la même unité, puis compare les nombres.', etapes, donnees: { type: 'comparer', a: N(a), ua, b: N(b), ub },
  };
}

// ───── Estimer ─────
/** Repères des fiches mémo, par unité. */
export const REPERES = {
  mm: 'Le millimètre est très petit : une fourmi mesure environ 5 mm.', cm: 'Un crayon mesure environ 15 cm.', dm: '1 dm = 10 cm : c’est un peu moins qu’un crayon.', m: 'Une voiture mesure environ 4 m.', km: 'Le kilomètre sert pour les trajets : un trajet, environ 10 km.',
  t: 'La tonne sert pour les objets très lourds : une voiture pèse environ 1 t.', kg: 'Un paquet de farine pèse 1 kg.', g: 'Une pomme pèse environ 150 g ; un trombone, environ 1 g.', mg: 'Le milligramme est très petit : un grain de riz pèse environ 25 mg.',
  hL: 'Un tonneau contient environ 1 hL (100 L).', L: 'Une brique de lait contient 1 L ; un seau, environ 10 L.', dL: '1 dL = 10 cL : c’est la moitié d’un verre.', cL: 'Une canette contient 33 cL ; un verre, environ 20 cL.', mL: 'Une cuillère à café contient environ 5 mL.',
};
/** L'estimation vraisemblable parmi trois. objet : nom du dessin ; quoi : « La hauteur d'une table » ; opts : ['75 mm', '75 cm', '75 m'] ; rep : indice ; refs : message par unité. */
export function estimerEx(objet, quoi, opts, rep, o = {}) {
  const REF = { ...REPERES, ...(o.refs || {}) };
  const unite = (t) => t.split(' ').at(-1);
  // une proposition fausse est trop petite ou trop grande : comparaison dans une même unité
  const val = (t) => convertir(lire(t.split(' ').slice(0, -1).join(' ')), unite(t), unite(opts[rep]));
  const masse = famille(unite(opts[rep])) === 'masse';
  const sens = (t) => (cmp(val(t), lire(opts[rep].split(' ').slice(0, -1).join(' '))) < 0 ? (masse ? 'trop léger' : 'trop petit') : (masse ? 'trop lourd' : 'trop grand'));
  const elim = opts.filter((t, i) => i !== rep).map((t) => `**${t}**, c’est ${sens(t)}.`);
  return {
    consigne: o.consigne || 'Choisis l’estimation correcte.', figs: [{ t: 'objet', nom: objet }],
    champs: [{ id: 'r', type: 'choix', label: `${quoi} :`, opts, rep, why: `${o.pourquoiRef || REF[unite(opts[rep])]} ${elim.join(' ').replace(/\*\*/g, '')} ${quoi} : ${opts[rep]}.`, msgs: opts.map((t, i) => (i === rep ? null : `${t}, c’est ${sens(t)}. ${REF[unite(t)] || ''}`)) }],
    indice: o.indice || 'Pense à un objet de référence de la leçon, puis choisis l’estimation la plus vraisemblable.',
    etapes: [
      { titre: 'J’observe l’objet et je lis les propositions', vues: [[`${quoi} : **${opts.join(' – ')}** ?`]] },
      { titre: 'Je pense à une mesure de référence que je connais', vues: [[o.pourquoiRef || REF[unite(opts[rep])]]] },
      { titre: 'J’élimine les propositions impossibles', vues: [elim] },
      { titre: 'Je choisis l’estimation la plus vraisemblable', vues: [[{ rep: `${quoi} : ${opts[rep]}` }]] },
    ],
    donnees: { type: 'estimer', objet, opts, rep },
  };
}

// ───── Mesurer avec la règle ─────
export function mesurerEx(objet, mm, o = {}) {
  const cm = D(mm, 1), depart = o.depart || 0, fin = depart + mm, n = o.cm || Math.ceil(fin / 10) + 1, R = { t: 'regle', cm: n, objet: { type: objet, depart, mm } };
  const pieges = [[ecrire(D(mm + 10, 1)), 'Tu as commencé à compter à 1. On lit la longueur à partir du 0 de la règle.'], [ecrire(D(mm, 0)), 'Ce nombre est en millimètres : chaque petit trait vaut 1 mm, et 1 cm = 10 mm.']];
  if (depart) pieges.unshift([ecrire(D(fin, 1)), `Tu as lu la graduation au bout de l’objet. Il ne commence pas au 0 : il faut enlever ${ecrire(D(depart, 1))} cm.`]);
  const nom = { crayon: 'le crayon', barre: 'la baguette', clou: 'le clou', gomme: 'la gomme' }[objet] || 'l’objet';
  return {
    consigne: o.consigne || `Mesure ${nom} avec la règle.`, figs: [R],
    champs: [{ id: 'cm', type: 'nombre', label: 'Sa longueur :', u: 'cm', ligne: true, rep: ecrire(cm), pieges: pieges.filter(([v]) => !egal(lire(v), cm)) },
      { id: 'mm', type: 'nombre', label: 'Sa longueur en millimètres :', u: 'mm', ligne: true, rep: String(mm), pieges: [[ecrire(D(mm, 1)), 'Ce nombre est en centimètres. 1 cm = 10 mm : multiplie par 10.'], ...(depart ? [[String(fin), 'L’objet ne commence pas au 0 : soustrais la graduation de départ.']] : [])] }],
    indice: depart ? 'L’objet ne commence pas au 0 : lis la graduation au début et à la fin, puis soustrais.' : 'Le bout de l’objet est sur le 0. Lis le nombre de centimètres, puis compte les petits traits (les millimètres).',
    etapes: [
      { titre: 'Je lis les graduations', vues: [[depart ? `L’objet commence à ${ecrire(D(depart, 1))} cm et finit à ${ecrire(D(fin, 1))} cm : ${ecrire(D(fin, 1))} – ${ecrire(D(depart, 1))} = ${ecrire(cm)}.` : `L’objet commence au 0 et dépasse le ${Math.floor(mm / 10)} : il mesure ${Math.floor(mm / 10)} cm et ${mm % 10} mm.`, { ...R, lire: true }]] },
      { titre: 'J’écris la mesure', vues: [[{ rep: `${ecrire(cm)} cm = ${mm} mm` }]] },
    ],
    donnees: { type: 'mesurer', mm, depart },
  };
}

// ───── Monnaie (centimes entiers) ─────
/** 6,75 € ; 7 € (sans « ,00 », comme le mémo). */
const E = (c) => (c % 100 ? ecrireEuros(c) : `${ecrire(D(c / 100))}\u00a0€`);
/** Points et sauts du calcul par complément : prix → euro suivant → somme donnée. */
export function sautsComplement(prix, donne) {
  const pts = [{ v: prix, lab: E(prix) }], sauts = [], suivant = Math.ceil(prix / 100) * 100;
  if (suivant !== prix && suivant < donne) { pts.push({ v: suivant, lab: E(suivant) }); sauts.push({ de: 0, a: 1, lab: `+ ${E(suivant - prix)}`, v: suivant - prix }); }
  pts.push({ v: donne, lab: E(donne) }); sauts.push({ de: pts.length - 2, a: pts.length - 1, lab: `+ ${E(donne - pts.at(-2).v)}`, v: donne - pts.at(-2).v });
  return { pts, sauts };
}
/** Calculer la monnaie à rendre. */
export function rendreEx(prix, donne, o = {}) {
  const r = donne - prix, { pts, sauts } = sautsComplement(prix, donne), pe = Math.floor(prix / 100), pc = prix % 100;
  const pieges = [
    [r + 100, `Attention à la retenue : de ${E(prix)} à ${E((pe + 1) * 100)}, il y a ${100 - pc} c ; puis de ${E((pe + 1) * 100)} à ${E(donne)}, ${E(donne - (pe + 1) * 100)}.`],
    [(Math.floor(donne / 100) - pe - 1) * 100 + pc, 'Tu as recopié les centimes du prix. Calcule ce qu’il faut pour arriver à l’euro suivant.'],
    [donne + prix, 'Tu as ajouté le prix et la somme versée. La monnaie à rendre, c’est ce qui manque au prix pour arriver à la somme versée.'],
  ].filter(([v], i, A) => v !== r && v > 0 && A.findIndex(([w]) => w === v) === i);
  return {
    consigne: o.consigne || 'Calcule la monnaie à rendre. Exprime le résultat en euros et en centimes.',
    figs: [{ rang: [{ f: { t: 'objet', nom: o.objet || objetPour(prix), px: 110 }, lab: `Prix : ${E(prix)}` }, { f: { t: 'monnaie', valeurs: rendu(donne), k: 0.7 }, lab: `Versé : ${E(donne)}` }] }],
    champs: [{ id: 'r', type: 'euros', label: 'Monnaie à rendre :', rep: r, pieges }],
    indice: `Complète le prix jusqu’à l’euro suivant, puis jusqu’à ${E(donne)}. Additionne les compléments.`,
    etapes: [
      { titre: 'Je calcule le complément', vues: [[`Je pars du prix, ${E(prix)}, et je complète jusqu’à la somme versée, ${E(donne)}.`, { t: 'sauts', points: pts, sauts: sauts.map((s) => ({ ...s, cache: true })) }], [{ t: 'sauts', points: pts, sauts }]] },
      { titre: 'J’additionne les compléments', vues: [[{ calc: [sauts.length > 1 ? `${sauts.map((s) => E(s.v)).join(' + ')} = ${E(r)}` : `Un seul complément : ${E(r)}`] }]] },
      { titre: 'Ou je calcule la différence', vues: [['Somme versée – Prix = Monnaie à rendre', { calc: [`${E(donne)} – ${E(prix)} = ${E(r)}`] }]] },
      { titre: 'J’écris la monnaie rendue et je vérifie', vues: [[{ rep: `Monnaie rendue : ${eurosEtCentimes(r)}` }, `Je vérifie : ${E(prix)} + ${E(r)} = ${E(donne)}`]] },
    ],
    donnees: { type: 'rendre', prix, donne },
  };
}
/** Compléter les sauts du calcul par complément. */
export function complementEx(prix, donne, o = {}) {
  const { pts, sauts } = sautsComplement(prix, donne), r = donne - prix;
  const champs = sauts.map((s, k) => ({ id: `s${k}`, type: 'nombre', label: `Saut ${k + 1} : de ${pts[s.de].lab} à ${pts[s.a].lab}, +`, u: '€', rep: ecrire(euros(s.v)), pieges: k === 0 && prix % 100 && prix % 100 !== s.v ? [[ecrire(euros(prix % 100)), 'Tu as écrit les centimes du prix. Compte ce qu’il faut ajouter pour arriver à l’euro suivant.']] : [] }));
  champs.push({ id: 'r', type: 'euros', label: 'Monnaie à rendre :', rep: r });
  return {
    consigne: o.consigne || 'Complète les sauts, puis écris la monnaie à rendre.',
    figs: [{ t: 'sauts', points: pts, sauts: sauts.map((s) => ({ ...s, cache: true })) }], champs,
    indice: 'Pour le premier saut, cherche combien de centimes il faut pour arriver à l’euro suivant (100 c = 1 €).',
    etapes: [{ titre: 'Je calcule chaque saut', vues: [[{ t: 'sauts', points: pts, sauts }]] }, { titre: 'J’additionne les sauts', vues: [[{ rep: `${sauts.map((s) => E(s.v)).join(' + ')} = ${E(r)} = ${eurosEtCentimes(r)}` }]] }],
    donnees: { type: 'complement', prix, donne },
  };
}
/** « 2,35 € = … € et … c ». */
export function eurosCentimesEx(c, o = {}) {
  return {
    consigne: o.consigne || 'Écris la somme en euros et en centimes.', figs: [],
    champs: [{ id: 'r', type: 'euros', ligne: true, label: `${E(c)} =`, rep: c }], indice: 'Le nombre avant la virgule, ce sont les euros ; les deux chiffres après la virgule, ce sont les centimes.',
    etapes: [{ titre: 'Je sépare les euros et les centimes', vues: [[`1 € = 100 centimes. Avant la virgule : ${Math.floor(c / 100)} € ; après la virgule : ${c % 100} c.`, { t: 'monnaie', valeurs: rendu(c), k: 0.7 }]] }, { titre: 'J’écris la somme', vues: [[{ rep: `${E(c)} = ${eurosEtCentimes(c)}` }]] }],
    donnees: { type: 'euros-centimes', c },
  };
}
/** « 0,05 € = … c ». */
export function centimesEx(c, o = {}) {
  return {
    consigne: o.consigne || 'Écris la somme en centimes.', figs: [],
    champs: [{ id: 'r', type: 'entier', ligne: true, label: `${E(c)} =`, u: 'c', rep: c, pieges: [[c % 10 === 0 ? c / 10 : c * 10, `Attention aux chiffres après la virgule : 0,50 € = 50 c et 0,05 € = 5 c.`]] }],
    indice: '1 € = 100 centimes. Regarde les deux chiffres après la virgule.',
    etapes: [{ titre: 'J’utilise 1 € = 100 centimes', vues: [[{ rep: `${E(c)} = ${c} c` }]] }], donnees: { type: 'centimes', c },
  };
}

// ───── Composer une somme ─────
const nomEl = (v) => (estBillet(v) ? `billet de ${nomValeur(v)}` : `pièce de ${nomValeur(v)}`), un = (v) => `${estBillet(v) ? 'un' : 'une'} ${nomEl(v)}`;
/** Décomposer : partie entière (euros), partie décimale (centimes). */
export function decomposerEx(c, o = {}) {
  return {
    consigne: o.consigne || 'Décompose la somme.', figs: [], texte: [`**${E(c)}**`],
    champs: [{ id: 'e', type: 'entier', label: 'Partie entière :', u: 'euros', rep: Math.floor(c / 100), pieges: [[c % 100, 'Les euros sont écrits avant la virgule.']].filter(([v]) => v !== Math.floor(c / 100)) }, { id: 'c', type: 'entier', label: 'Partie décimale :', u: 'centimes', rep: c % 100, pieges: [[Math.floor(c / 100), 'Les centimes sont écrits après la virgule.'], ...(c % 10 === 0 ? [[c % 100 / 10, `Deux chiffres après la virgule : ${E(c)}, c’est ${c % 100} centimes.`]] : [])].filter(([v], k, A) => v !== c % 100 && A.findIndex(([w]) => w === v) === k) }],
    indice: 'Avant la virgule : les euros. Après la virgule : les centimes.',
    etapes: [{ titre: 'Je sépare la partie entière et la partie décimale', vues: [[{ rep: `${E(c)} : ${Math.floor(c / 100)} euros et ${c % 100} centimes` }]] }], donnees: { type: 'decomposer', c },
  };
}
/** Quelle somme ? (pièces et billets montrés) */
export function totalEx(valeurs, o = {}) {
  const t = valeurs.reduce((s, v) => s + v, 0), tri = [...valeurs].sort((a, b) => b - a);
  const pieges = [...new Set(valeurs)].map((v) => [ecrire(euros(t - v)), `Tu as oublié ${un(v)} : compte les pièces et les billets un par un.`]);
  return {
    consigne: o.consigne || 'Quelle somme d’argent y a-t-il ?', figs: [{ t: 'monnaie', valeurs, k: 0.75 }],
    champs: [{ id: 'r', type: 'nombre', label: 'Somme :', u: '€', rep: ecrire(euros(t)), pieges }],
    indice: 'Commence par les billets, puis les pièces en euros, puis les centimes.',
    etapes: [{ titre: 'Je range du plus grand au plus petit', vues: [[{ t: 'monnaie', valeurs: tri, plus: true, k: 0.7 }]] }, { titre: 'J’additionne', vues: [[{ rep: `${tri.map((v) => E(v)).join(' + ')} = ${E(t)}` }]] }],
    donnees: { type: 'total', valeurs },
  };
}
/** Nombre minimal de pièces et billets (première manière : la plus grande valeur possible d'abord). */
export function minimumEx(c, o = {}) {
  const L = rendu(c);
  return {
    consigne: o.consigne || `Tu paies ${E(c)} avec les pièces et les billets de plus grande valeur possible. Combien de pièces et de billets utilises-tu ?`, figs: [],
    champs: [{ id: 'r', type: 'entier', label: 'Nombre de pièces et de billets :', rep: L.length, pieges: [[L.length + 1, 'C’est possible avec moins : prends à chaque fois le billet ou la pièce de plus grande valeur possible.']] }],
    indice: 'Commence par le plus grand billet possible, puis continue avec ce qui reste.',
    etapes: [{ titre: 'Je commence par la plus grande valeur possible', vues: [[{ t: 'monnaie', valeurs: L, plus: true, k: 0.7 }]] }, { titre: 'Je compte', vues: [[{ rep: `${L.map((v) => E(v)).join(' + ')} = ${E(c)} : ${L.length} pièces et billets` }]] }],
    donnees: { type: 'minimum', c },
  };
}
/** « 1 billet de 20 € = … billets de 5 € ». */
export function remplacerEx(grand, petit, o = {}) {
  const n = grand / petit;
  return {
    consigne: o.consigne || 'Je remplace une pièce ou un billet par plusieurs pièces ou billets de même valeur.', figs: [{ t: 'monnaie', valeurs: [grand], k: 0.75 }],
    champs: [{ id: 'r', type: 'entier', label: `1 ${nomEl(grand)} = … ${estBillet(petit) ? 'billets' : 'pièces'} de ${nomValeur(petit)}`, rep: n, pieges: [[n * 10, 'Compare bien les valeurs : centimes ou euros ?'], [Math.max(1, n - 1), `Vérifie : ${n - 1} × ${nomValeur(petit)}, ce n’est pas ${nomValeur(grand)}.`]] }],
    indice: `Compte de ${nomValeur(petit)} en ${nomValeur(petit)} jusqu’à ${nomValeur(grand)}.`,
    etapes: [{ titre: 'Je remplace', vues: [[{ t: 'monnaie', valeurs: Array(n).fill(petit), plus: true, k: 0.7 }, { rep: `${nomValeur(grand)} = ${Array(n).fill(nomValeur(petit)).join(' + ')}` }, `Il faut **${n}** ${estBillet(petit) ? 'billets' : 'pièces'} de ${nomValeur(petit)}.`]] }],
    donnees: { type: 'remplacer', grand, petit },
  };
}
/** Quelle pièce manque pour obtenir la somme ? */
export function manqueEx(valeurs, manque, autres, o = {}) {
  const t = valeurs.reduce((s, v) => s + v, 0) + manque, opts = [manque, ...autres].sort((a, b) => a - b);
  return {
    consigne: o.consigne || `Il faut payer ${E(t)}. Quelle pièce ou quel billet manque-t-il ?`, figs: [{ t: 'monnaie', valeurs, plus: true, k: 0.7 }],
    champs: [{ id: 'r', type: 'choix', label: 'Il manque :', opts: opts.map((v) => ({ rep: { t: estBillet(v) ? 'billet' : 'piece', v, px: estBillet(v) ? 110 : 60 }, alt: nomEl(v) })), rep: opts.indexOf(manque), msgs: opts.map((v) => (v === manque ? null : `Avec ${un(v)}, on obtiendrait ${E(t - manque + v)}, pas ${E(t)}.`)) }],
    indice: `Additionne ce qui est déjà là, puis cherche ce qui manque pour arriver à ${E(t)}.`,
    etapes: [{ titre: 'J’additionne ce qui est là', vues: [[{ rep: `${valeurs.map((v) => E(v)).join(' + ')} = ${E(t - manque)}` }]] }, { titre: 'Je cherche ce qui manque', vues: [[{ rep: `${E(t)} – ${E(t - manque)} = ${E(manque)} : il manque ${un(manque)}.` }]] }],
    donnees: { type: 'manque', valeurs, manque },
  };
}
/** Deux façons de payer : lesquelles donnent bien la somme ? */
export function deuxFaconsEx(c, A, B, o = {}) {
  const ok = [A, B].map((L) => L.reduce((s, v) => s + v, 0) === c), rep = ok[0] && ok[1] ? 0 : ok[0] ? 1 : ok[1] ? 2 : 3;
  const opts = ['Les deux', 'Seulement A', 'Seulement B', 'Aucune'];
  return {
    consigne: o.consigne || `Ces façons de payer ${E(c)} sont-elles justes ?`,
    figs: [{ rang: [{ f: { t: 'monnaie', valeurs: A, k: 0.62 }, lab: 'A' }, { f: { t: 'monnaie', valeurs: B, k: 0.62 }, lab: 'B' }] }],
    champs: [{ id: 'r', type: 'choix', label: 'Quelles façons donnent bien la somme ?', opts, rep, msgs: opts.map((x, i) => (i === rep ? null : `Calcule chaque somme : A fait ${E(A.reduce((s, v) => s + v, 0))} et B fait ${E(B.reduce((s, v) => s + v, 0))}.`)) }],
    indice: 'Calcule la somme de A, puis celle de B, et compare avec la somme à payer.',
    etapes: [['A', A], ['B', B]].map(([n, L]) => ({ titre: `Je calcule la somme ${n}`, vues: [[{ rep: `${L.map((v) => E(v)).join(' + ')} = ${E(L.reduce((s, v) => s + v, 0))}` }]] })).concat([{ titre: 'Je conclus', vues: [[{ rep: opts[rep] }, 'Je modifie la décomposition, mais la somme reste identique.']] }]),
    donnees: { type: 'deux-facons', c, A, B },
  };
}

// ───── Deux façons de payer (exercice « Sur ton cahier ») ─────
/** Échanges utiles (fiche mémo 2) : une pièce ou un billet → plusieurs de même valeur. */
export const ECHANGES = { 10000: [5000, 5000], 5000: [2000, 2000, 1000], 2000: [1000, 1000], 1000: [500, 500], 500: [200, 200, 100], 200: [100, 100], 100: [50, 50], 50: [20, 20, 10], 20: [10, 10], 10: [5, 5], 5: [2, 2, 1], 2: [1, 1] };
/** Deuxième façon : on échange le premier élément qui peut l'être (le plus grand). */
export function deuxiemeFacon(L) { const i = L.findIndex((v) => ECHANGES[v]); const M = [...L.slice(0, i), ...ECHANGES[L[i]], ...L.slice(i + 1)].sort((a, b) => b - a); return { M, de: L[i], en: ECHANGES[L[i]] }; }
const plusE = (L) => L.map((v) => (v % 100 ? ecrire(euros(v)) : String(v / 100))).join(' + ');
export function deuxFaconsCahierEx(c, o = {}) {
  const A = rendu(c), { M, de, en } = deuxiemeFacon(A);
  return {
    consigne: o.consigne || `Écris deux façons différentes de payer ${E(c)} en utilisant des pièces et/ou des billets.`, figs: [], champs: [], etapes: [],
    indice: 'Commence par les pièces et les billets de plus grande valeur possible. Puis échange un billet ou une pièce contre d’autres de même valeur.',
    trace: { titre: 'Une réponse possible', juste: ['**Première façon**', { t: 'monnaie', valeurs: A, plus: true, largeur: 1000, k: 0.62 }, { calc: [`${plusE(A)} = ${E(c)}`] }, `J’échange ${nomValeur(de)} contre ${en.map(nomValeur).join(' + ')}.`, '**Deuxième façon**', { t: 'monnaie', valeurs: M, plus: true, largeur: 1000, k: 0.62 }, { calc: [`${plusE(M)} = ${E(c)}`] }],
      controle: ['J’ai utilisé seulement des pièces et des billets qui existent.', `Chaque façon fait bien ${E(c)} : je l’ai vérifié en additionnant.`, 'Mes deux façons n’utilisent pas les mêmes pièces et billets.', 'D’autres réponses sont justes.'] },
    donnees: { type: 'deux-facons-cahier', c },
  };
}
