// Exercices des modules « de niveau CM2 » (après les essais du 23 décembre) : un vrai problème à chaque fois.
// Règle graduée : construire au millimètre, mesurer un objet hors du 0 (deux repères), ligne brisée, ranger des longueurs, périmètre en mesurant.
import { D, lire, ecrire, egal, convertir, cmp, dureeTexte, rendu, VALEURS } from './dec.js';
import { dureeEx } from './fabrique2.js';
import { heureLab } from '../mod/frise.js';
import { solution as cheminTv, ACTIONS as ACT_TV } from '../mod/transvaser.js';
import { mesures, casesDe } from '../rep/quadrillage.js';
import { saine } from '../gen/outils.js';

const cmTxt = (mm) => ecrire(D(mm, 1));
const NOM = { crayon: 'le crayon', barre: 'la baguette', clou: 'le clou', gomme: 'la gomme' }, DU = { crayon: 'du crayon', barre: 'de la baguette', clou: 'du clou', gomme: 'de la gomme' };

/** Règle — construire une baguette donnée en cm et mm (6,8 cm), en mm (74 mm), en dm (0,74 dm) ou en « 7 cm 4 mm ». */
export function construireEx(mm, en) {
  const ecr = { cm: `${cmTxt(mm)} cm`, mm: `${mm} mm`, dm: `${ecrire(D(mm, 2))} dm`, cmmm: `${Math.floor(mm / 10)} cm ${mm % 10} mm` }[en];
  const conv = { cm: `${cmTxt(mm)} cm = ${mm} mm`, mm: `${mm} mm = ${Math.floor(mm / 10)} cm et ${mm % 10} mm`, dm: `${ecrire(D(mm, 2))} dm = ${cmTxt(mm)} cm = ${mm} mm`, cmmm: `${Math.floor(mm / 10)} cm ${mm % 10} mm = ${mm} mm` }[en];
  const cm = Math.max(10, Math.ceil(mm / 10) + 1);
  return {
    consigne: `Fais glisser le bout de la baguette pour qu’elle mesure ${ecr}.`, figs: [],
    champs: [{ id: 'r', type: 'regle', label: 'Ma baguette :', cfg: { cm, mode: 'construire', mm0: 10 }, rep: mm }],
    indice: en === 'dm' ? `Convertis d’abord : 1 dm = 10 cm = 100 mm. ${conv}.` : en === 'cm' ? `${cmTxt(mm)} cm, c’est ${Math.floor(mm / 10)} cm et ${mm % 10} mm : ${Math.floor(mm / 10)} grands traits numérotés, puis ${mm % 10} petits traits.` : `1 cm = 10 mm : ${conv}.`,
    etapes: [{ titre: 'Je convertis en millimètres', vues: [[`${conv}.`]] }, { titre: 'La baguette juste', vues: [[{ t: 'regle', cm, objet: { type: 'barre', depart: 0, mm }, lire: true }]] }],
    donnees: { type: 'regle', mm, en },
  };
}

/** Règle — l'objet ne commence pas au 0 : poser deux repères sur ses bouts, puis écrire sa longueur (lecture par différence). */
export function reperesEx(objet, depart, mm, u) {
  const fin = depart + mm, cm = Math.ceil(fin / 10) + 1, nom = NOM[objet] || 'l’objet';
  const rep = u === 'mm' ? String(mm) : cmTxt(mm), lu = (x) => (u === 'mm' ? String(x) : cmTxt(x));
  const pieges = [[lu(fin), `Tu as lu la graduation au bout de ${nom}. Il ne commence pas au 0 : soustrais la graduation du début (${lu(depart)} ${u}).`], [lu(fin + depart), 'Tu as additionné les deux graduations : pour une longueur, on soustrait (fin − début).'], [u === 'mm' ? cmTxt(mm) : String(mm), u === 'mm' ? 'Ce nombre est en centimètres : écris la longueur en millimètres (1 cm = 10 mm).' : 'Ce nombre est en millimètres : écris la longueur en centimètres (10 mm = 1 cm).']];
  return {
    consigne: `${nom[0].toUpperCase()}${nom.slice(1)} ne commence pas au 0. Fais glisser les deux repères rouges sur ses deux bouts, puis écris sa longueur en ${u === 'mm' ? 'millimètres' : 'centimètres'}.`, figs: [],
    champs: [
      { id: 'r', type: 'reperes', label: 'Les repères :', cfg: { cm, mode: 'reperes', objet, depart, mm, a0: 0, b0: cm * 10 }, rep: { a: depart, b: fin } },
      { id: 'l', type: 'nombre', label: `Longueur ${DU[objet] || 'de l’objet'} :`, u, ligne: true, rep, pieges: pieges.filter(([v]) => !egal(lire(v), lire(rep))) },
    ],
    indice: `Lis la graduation au début (${nom} commence entre deux nombres : compte les petits traits) et à la fin, puis calcule fin − début.`,
    etapes: [
      { titre: 'Je lis les deux graduations', vues: [[{ t: 'regle', cm, objet: { type: objet, depart, mm }, lire: true }, `Début : ${cmTxt(depart)} cm (${depart} mm). Fin : ${cmTxt(fin)} cm (${fin} mm).`]] },
      { titre: 'Je soustrais', vues: [[{ rep: `${fin} mm − ${depart} mm = ${mm} mm = ${cmTxt(mm)} cm` }]] },
    ],
    donnees: { type: 'reperes', objet, depart, mm, u },
  };
}

/** Règle — ligne brisée : longueur totale donnée, deux segments donnés ; calculer puis construire le troisième. */
export function briseeEx(a, b, total) {
  const c = total - a - b, cm = Math.ceil(total / 10) + 1;
  const pieges = [[cmTxt(total), 'C’est la longueur de toute la ligne : le troisième segment, c’est seulement ce qui manque.'], [cmTxt(total - a), `Tu as enlevé seulement le premier segment : enlève aussi le deuxième (${cmTxt(b)} cm).`], [cmTxt(a + b), 'Tu as additionné les deux segments donnés : il faut enlever cette somme à la longueur totale.']];
  return {
    consigne: `Une ligne brisée de trois segments mesure ${cmTxt(total)} cm en tout. Le segment 1 mesure ${cmTxt(a)} cm et le segment 2 mesure ${cmTxt(b)} cm. Calcule la longueur du segment 3, puis construis-le au bout des deux autres.`, figs: [],
    champs: [
      { id: 'c', type: 'nombre', label: 'Segment 3 :', u: 'cm', ligne: true, rep: cmTxt(c), pieges: pieges.filter(([v]) => !egal(lire(v), D(c, 1))) },
      { id: 'r', type: 'regle', label: 'Je construis le segment 3 :', cfg: { cm, mode: 'construire', base: [a, b], mm0: 5 }, rep: c, total },
    ],
    indice: `Le segment 3, c’est la longueur totale moins les deux autres : ${cmTxt(total)} − ${cmTxt(a)} − ${cmTxt(b)}. Construis-le à partir du bout du segment 2 (graduation ${cmTxt(a + b)}).`,
    etapes: [
      { titre: 'Je calcule', vues: [[{ rep: `${cmTxt(a)} + ${cmTxt(b)} = ${cmTxt(a + b)} cm` }, { rep: `${cmTxt(total)} − ${cmTxt(a + b)} = ${cmTxt(c)} cm` }]] },
      { titre: 'Je construis', vues: [[`Le segment 3 part de la graduation ${cmTxt(a + b)} et s’arrête à ${cmTxt(total)} : il mesure ${cmTxt(c)} cm.`]] },
    ],
    donnees: { type: 'brisee', a, b, total },
  };
}

/** Règle — ranger trois longueurs écrites dans des unités différentes (de la plus courte à la plus longue). */
export function rangerEx(L) { // L : [[valeur, unité], …] dans l'ordre d'affichage
  const mm = L.map(([v, u]) => convertir(lire(v), u, 'mm')), ordre = [...mm.keys()].sort((i, j) => cmp(mm[i], mm[j]));
  const conv = L.map(([v, u], i) => `${v} ${u} = ${ecrire(mm[i])} mm`).join(' ; ');
  return {
    consigne: 'Range ces baguettes de la plus courte à la plus longue : fais glisser chaque étiquette sur une place.', figs: [],
    champs: [{ id: 'r', type: 'ranger', label: 'Mon rangement :', cfg: { cartes: L.map(([v, u]) => `${v} ${u}`), gauche: 'la plus courte', droite: 'la plus longue' }, rep: ordre, conv }],
    indice: 'Pour comparer, exprime les trois longueurs dans la même unité (par exemple en millimètres), puis range les nombres.',
    etapes: [
      { titre: 'Je convertis en millimètres', vues: [[`${conv}.`]] },
      { titre: 'Je range', vues: [[{ rep: ordre.map((i) => `${L[i][0]} ${L[i][1]}`).join(' < ') }]] },
    ],
    donnees: { type: 'ranger', L },
  };
}

/** Périmètre (chapitre 6) — chaque côté est posé sur une règle ; mesurer les côtés (parfois hors du 0), puis calculer le périmètre. */
export function perimRegleEx(nomFig, pts, cotes, departs) { // cotes, departs en mm
  const N = 'abcd'.slice(0, cotes.length), P = cotes.reduce((s, x) => s + x, 0), cm = Math.ceil(Math.max(...cotes.map((x, i) => x + departs[i])) / 10) + 1;
  const couls = ['#7e57c2', '#26a69a', '#ef6c00', '#c2185b'];
  const figs = [{ t: 'polygone', pts: pts.map(([x, y]) => [x / 10, y / 10]), cotes: [...N].map((n) => `côté ${n}`) }, ...cotes.map((x, i) => ({ t: 'regle', cm, titre: `côté ${N[i]}`, objet: { type: 'barre', depart: departs[i], mm: x, couleur: couls[i] } }))];
  const champs = cotes.map((x, i) => ({ id: N[i], type: 'nombre', label: `Côté ${N[i]} :`, u: 'cm', ligne: true, rep: cmTxt(x), pieges: departs[i] ? [[cmTxt(x + departs[i]), `Le côté ${N[i]} ne commence pas au 0 de la règle : soustrais la graduation du début (${cmTxt(departs[i])} cm).`]] : [[String(x), 'Ce nombre est en millimètres : écris le côté en centimètres.']] }));
  champs.push({ id: 'p', type: 'nombre', label: 'Périmètre :', u: 'cm', ligne: true, rep: cmTxt(P), pieges: [[cmTxt(P - cotes.at(-1)), 'Tu as oublié un côté : additionne tous les côtés.']] });
  return {
    consigne: `${nomFig} : chacun de ses côtés est posé sur une règle. Mesure chaque côté en centimètres, puis calcule le périmètre.`, figs,
    champs,
    indice: 'Pour chaque côté : graduation de fin − graduation de début. Puis le périmètre : additionne tous les côtés.',
    etapes: [
      { titre: 'Je mesure chaque côté', vues: [cotes.map((x, i) => (departs[i] ? `Côté ${N[i]} : ${cmTxt(departs[i] + x)} − ${cmTxt(departs[i])} = ${cmTxt(x)} cm.` : `Côté ${N[i]} : ${cmTxt(x)} cm (il commence au 0).`))] },
      { titre: 'J’additionne', vues: [[{ rep: `P = ${cotes.map(cmTxt).join(' + ')} = ${cmTxt(P)} cm` }]] },
    ],
    donnees: { type: 'perim-regle', cotes, departs },
  };
}

// ───── Horloge et durées (chapitre 3) ─────
const ilElle = (fem) => (fem ? 'elle' : 'il');

/** Durée par la frise : l'élève construit les sauts de l'heure de début à l'heure de fin, puis écrit la durée. */
export function friseEx(quoi, fem, deb, fin) {
  const P = dureeEx(deb, fin, { quoi, fem }), d = fin - deb;
  return {
    ...P,
    consigne: `${quoi} commence à ${heureLab(deb)} et se termine à ${heureLab(fin)}. Construis la frise des sauts, de ${heureLab(deb)} à ${heureLab(fin)}, puis écris combien de temps ${quoi.startsWith('L’') ? 'cela' : ilElle(fem)} dure.`,
    figs: [],
    champs: [{ id: 'f', type: 'frise', label: 'Ma frise :', cfg: { deb, fin }, rep: d }, { ...P.champs[0], id: 'r' }],
    indice: `Commence par un saut « jusqu’à l’heure pile » (${heureLab(Math.ceil(deb / 3600) * 3600)}), puis ajoute des heures, puis des minutes jusqu’à ${heureLab(fin)}. La durée, c’est la somme des sauts.`,
    donnees: { type: 'frise', deb, fin },
  };
}
/** Retrouver l'heure de début : on connaît l'heure de fin et la durée. La montre montre l'heure de fin ; on la fait reculer. */
export function debutEx(quoi, fem, fin, d) {
  const deb = fin - d, [h0, m0] = [Math.floor(deb / 3600), Math.floor(deb / 60) % 60], [h1, m1] = [Math.floor(fin / 3600), Math.floor(fin / 60) % 60];
  const dT = dureeTexte(d, d >= 3600 ? ['h', 'min'] : ['min']).replace(' 0 min', '');
  const pieges = [[(fin + d) % 86400, 'Tu as ajouté la durée : on cherche l’heure du début, avant la fin. Il faut reculer (enlever la durée).']];
  const naif = (h1 - Math.floor(d / 3600)) * 100 + m1 - Math.floor(d / 60) % 60; if (m1 < Math.floor(d / 60) % 60 && naif > 0) { const nh = Math.floor(naif / 100), nm = naif % 100; if (nm < 60) pieges.push([(nh * 3600 + nm * 60), 'Tu as calculé comme avec des nombres : une heure compte 60 minutes, pas 100. Recule d’abord jusqu’à l’heure pile.']); }
  return {
    consigne: `${quoi} se termine à ${heureLab(fin)} et ${quoi.startsWith('L’') ? 'cela' : ilElle(fem)} a duré ${dT}. La montre indique l’heure de fin : fais-la reculer pour trouver l’heure du début, puis écris cette heure (format 24 h).`, figs: [],
    champs: [
      { id: 'm', type: 'montre', label: 'Ma montre :', cfg: { h: h1 % 12, m: m1, s: 0, sec: false, avancer: [['− 1 h', -3600], ['− 10 min', -600], ['− 5 min', -300], ['− 1 min', -60]] }, rep: { h: h0 % 12, m: m0, s: 0 } },
      { id: 'r', type: 'duree', parts: ['h', 'min'], label: 'Début :', ligne: true, rep: deb, pieges: pieges.filter(([v]) => v !== deb) },
    ],
    indice: `Recule de ${dT} à partir de ${heureLab(fin)} : d’abord les heures, puis les minutes (en passant par l’heure pile si besoin).`,
    etapes: [
      { titre: 'Je recule de la durée', vues: [[{ t: 'sauts', titre: 'Frise du temps', points: [{ v: deb, lab: heureLab(deb) }, { v: fin, lab: heureLab(fin) }], sauts: [{ de: 0, a: 1, lab: `+ ${dT}` }] }, `${heureLab(fin)} − ${dT} = ${heureLab(deb)}`]] },
      { titre: 'La montre juste', vues: [[{ t: 'horloge', h: h0 % 12, m: m0, sec: false }, { rep: `${quoi} a commencé à ${heureLab(deb)}.` }]] },
    ],
    donnees: { type: 'debut', fin, d },
  };
}
/** Horaires de bus : choisir le dernier bus qui arrive à l'heure, puis donner son heure d'arrivée. */
export function horairesEx(qui, fem, lieu, arret, departs, trajet, limite) {
  const arr = departs.map((t) => t + trajet), ok = arr.map((a) => a <= limite), rep = ok.lastIndexOf(true), tT = dureeTexte(trajet, trajet >= 3600 ? ['h', 'min'] : ['min']).replace(' 0 min', '');
  const msgs = departs.map((t, i) => (i === rep ? '' : ok[i] ? `Ce bus arrive à ${heureLab(arr[i])}, à l’heure. Mais le bus de ${heureLab(departs[rep])} arrive aussi avant ${heureLab(limite)} : on cherche le dernier possible.` : `Ce bus arrive à ${heureLab(arr[i])} : c’est après ${heureLab(limite)}, trop tard.`));
  return {
    consigne: `${qui} doit être ${lieu} avant ${heureLab(limite)}. Le trajet en bus dure ${tT}. Quel est le dernier bus qu’${ilElle(fem)} peut prendre ? À quelle heure arrivera-t-${ilElle(fem)} ?`,
    figs: [{ t: 'horaire', titre: `Bus — arrêt ${arret}`, tete: 'Départs', heures: departs.map(heureLab) }],
    champs: [
      { id: 'b', type: 'choix', label: 'Le dernier bus possible :', opts: departs.map(heureLab), rep, msgs },
      { id: 'r', type: 'duree', parts: ['h', 'min'], label: 'Heure d’arrivée :', ligne: true, rep: arr[rep], pieges: [[departs[rep], 'C’est l’heure de départ du bus : ajoute la durée du trajet.']] },
    ],
    indice: `Pour chaque bus, calcule l’heure d’arrivée : départ + ${tT}. Garde le dernier qui arrive avant ${heureLab(limite)}.`,
    etapes: [
      { titre: 'J’ajoute la durée du trajet à chaque départ', vues: [departs.map((t, i) => `${heureLab(t)} + ${tT} = ${heureLab(arr[i])} ${ok[i] ? '(à l’heure)' : '(trop tard)'}`)] },
      { titre: 'Je choisis le dernier bus à l’heure', vues: [[{ rep: `Le bus de ${heureLab(departs[rep])}, qui arrive à ${heureLab(arr[rep])}.` }]] },
    ],
    donnees: { type: 'horaires', departs, trajet, limite },
  };
}

// ───── Caisse (chapitres 1 et 2) ─────
const Eu = (c) => (c % 100 ? `${ecrire(D(c, 2), { min: 2 })}\u00a0€` : `${c / 100}\u00a0€`);
const somme = (L) => L.reduce((a, b) => a + b, 0);
const NOMV = (v) => (v >= 500 ? `billets de ${v / 100} €` : v >= 100 ? `pièces de ${v / 100} €` : `pièces de ${v} c`);
/** Rendu avec seulement certaines valeurs (glouton : avec les pièces et billets européens, il donne aussi le moins d'éléments possible parmi ceux qui restent). */
export const renduSans = (c, sans = []) => { const L = []; for (const v of VALEURS.filter((x) => !sans.includes(x))) while (c >= v) { L.push(v); c -= v; } return c ? null : L; };
const lesArticles = (A) => ({ rang: A.map(([o, p]) => ({ f: { t: 'objet', nom: o, px: 96 }, lab: Eu(p) })) });

/** Rendre la monnaie avec le moins de pièces et de billets possible. */
export function moinsEx(prix, verse, objet) {
  const r = verse - prix, L = rendu(r);
  return {
    consigne: `Le prix est ${Eu(prix)}. Le client verse ${Eu(verse)}. Rends la monnaie avec le moins de pièces et de billets possible.`,
    figs: [{ rang: [{ f: { t: 'objet', nom: objet, px: 110 }, lab: `Prix : ${Eu(prix)}` }, { f: { t: 'monnaie', valeurs: rendu(verse), k: 0.7 }, lab: `Versé : ${Eu(verse)}` }] }],
    champs: [{ id: 'r', type: 'caisse', label: 'Monnaie rendue :', cfg: { plateaux: ['Monnaie rendue'], total: true }, rep: r, moins: true }],
    indice: `Calcule d’abord la monnaie : ${Eu(verse)} − ${Eu(prix)}. Puis prends à chaque fois le billet ou la pièce de plus grande valeur possible.`,
    etapes: [
      { titre: 'Je calcule la monnaie à rendre', vues: [[{ rep: `${Eu(verse)} − ${Eu(prix)} = ${Eu(r)}` }]] },
      { titre: 'Je prends les plus grandes valeurs possibles', vues: [[{ t: 'monnaie', valeurs: L, plus: true, k: 0.6 }, `${L.length} pièce${L.length > 1 ? 's' : ''} ou billet${L.length > 1 ? 's' : ''} : on ne peut pas faire moins.`]] },
    ],
    donnees: { type: 'moins', prix, verse },
  };
}
/** Payer une somme alors que la caisse n'a plus certaines pièces ou certains billets. */
export function limiteeEx(c, sans) {
  const L = renduSans(c, sans), liste = sans.map(NOMV).join(', ').replace(/, ([^,]*)$/, ' ni de $1');
  return {
    consigne: `La caisse n’a plus de ${liste}. Paie exactement ${Eu(c)} avec les pièces et les billets qui restent.`, figs: [],
    champs: [{ id: 'r', type: 'caisse', label: 'Je paie :', cfg: { plateaux: ['Je paie'], sans, total: true }, rep: c, sans }],
    indice: `Sans ${sans.map(NOMV).join(' ni ')}, remplace-les par des pièces ou des billets plus petits qui font la même valeur.`,
    etapes: [
      { titre: 'La façon habituelle', vues: [[{ t: 'monnaie', valeurs: rendu(c), plus: true, k: 0.55 }, `Mais il n’y a plus de ${liste}.`]] },
      { titre: 'J’échange contre des valeurs qui restent', vues: [[{ t: 'monnaie', valeurs: L, plus: true, k: 0.55 }, `La somme reste ${Eu(c)}.`]] },
    ],
    donnees: { type: 'limitee', c, sans },
  };
}
/** Un panier de 2 ou 3 articles : calculer le total, puis rendre la monnaie avec la caisse. */
export function panierEx(articles, verse, moins = false) {
  const tot = somme(articles.map(([, p]) => p)), r = verse - tot;
  const piegesT = [];
  const sansRet = articles.reduce((s, [, p]) => s + Math.floor(p / 100) * 100, 0) + (somme(articles.map(([, p]) => p % 100)) % 100);
  if (sansRet !== tot) piegesT.push([sansRet, 'Attention aux centimes : quand ils dépassent 100, on retient 1 € (100 c = 1 €).']);
  return {
    consigne: `Au magasin, on achète ${articles.length === 2 ? 'ces deux articles' : 'ces trois articles'} et on paie avec ${Eu(verse)}. Calcule le prix total, puis rends la monnaie avec la caisse${moins ? ', avec le moins de pièces et de billets possible' : ''}.`,
    figs: [lesArticles(articles)],
    champs: [
      { id: 't', type: 'euros', label: 'Prix total :', rep: tot, pieges: piegesT },
      { id: 'r', type: 'caisse', label: 'Monnaie rendue :', cfg: { plateaux: ['Monnaie rendue'], total: true }, rep: r, moins },
    ],
    indice: 'Additionne d’abord les euros, puis les centimes (100 c = 1 €). La monnaie, c’est la somme versée moins le total.',
    etapes: [
      { titre: 'Je calcule le total', vues: [[{ rep: `${articles.map(([, p]) => Eu(p)).join(' + ')} = ${Eu(tot)}` }]] },
      { titre: 'Je calcule la monnaie', vues: [[{ rep: `${Eu(verse)} − ${Eu(tot)} = ${Eu(r)}` }, { t: 'monnaie', valeurs: rendu(r), plus: true, k: 0.55 }]] },
    ],
    donnees: { type: 'panier', articles, verse },
  };
}
/** Budget : a-t-on assez d'argent pour ces articles ? combien reste-t-il, ou combien manque-t-il ? */
export function budgetEx(qui, fem, budget, articles) {
  const tot = somme(articles.map(([, p]) => p)), assez = tot <= budget, ecartV = Math.abs(budget - tot);
  return {
    consigne: `${qui} a ${Eu(budget)}. ${fem ? 'Elle' : 'Il'} veut acheter ces ${articles.length} articles. A-t-${fem ? 'elle' : 'il'} assez d’argent ? Combien lui reste-t-il, ou combien lui manque-t-il ?`,
    figs: [lesArticles(articles)],
    champs: [
      { id: 't', type: 'euros', label: 'Prix total :', rep: tot },
      { id: 'a', type: 'choix', label: `${qui} a-t-${fem ? 'elle' : 'il'} assez d’argent ?`, opts: ['Oui, assez', 'Non, pas assez'], rep: assez ? 0 : 1, msgs: [`${Eu(tot)} > ${Eu(budget)} : le total dépasse l’argent de ${qui}.`, `${Eu(tot)} ≤ ${Eu(budget)} : le total ne dépasse pas l’argent de ${qui}.`] },
      { id: 'e', type: 'euros', label: 'Ce qui reste, ou ce qui manque :', rep: ecartV, pieges: [[tot, 'C’est le prix total : on demande la différence entre l’argent et le total.']].filter(([v]) => v !== ecartV) },
    ],
    indice: `Calcule le prix total, compare-le à ${Eu(budget)}, puis calcule la différence (le plus grand moins le plus petit).`,
    etapes: [
      { titre: 'Je calcule le total', vues: [[{ rep: `${articles.map(([, p]) => Eu(p)).join(' + ')} = ${Eu(tot)}` }]] },
      { titre: 'Je compare et je calcule la différence', vues: [[{ rep: assez ? `${Eu(tot)} ≤ ${Eu(budget)} : il reste ${Eu(budget)} − ${Eu(tot)} = ${Eu(ecartV)}.` : `${Eu(tot)} > ${Eu(budget)} : il manque ${Eu(tot)} − ${Eu(budget)} = ${Eu(ecartV)}.` }]] },
    ],
    donnees: { type: 'budget', budget, articles },
  };
}

// ───── Balance (chapitre 4) ─────
const nomG = (g) => (g >= 1000 && g % 1000 === 0 ? `${g / 1000} kg` : `${g} g`);
const kgT = (g) => ecrire(D(g, 3));
/** La boîte de masses marquées de la classe (exemple usuel) : avec elle, on peut faire toutes les masses de 1 g à 1 111 g. */
export const BOITE = { 500: 1, 200: 2, 100: 1, 50: 1, 20: 2, 10: 1, 5: 1, 2: 2, 1: 1 };
export const avecBoite = (g) => { const R = []; const S = { ...BOITE }; for (const x of Object.keys(S).map(Number).sort((a, b) => b - a)) while (g >= x && S[x]) { R.push(x); g -= x; S[x]--; } return g ? null : R; };
/** Équilibrer avec une boîte de masses limitée. */
export function boiteEx(objet, de, g) {
  const M = avecBoite(g);
  return {
    consigne: `Avec la boîte de masses marquées de la classe (chaque masse en un ou deux exemplaires), équilibre la balance pour trouver la masse ${de}.`, figs: [],
    champs: [{ id: 'r', type: 'balance', label: 'Ma balance :', cfg: { objet, g, stock: BOITE }, rep: g, masses: M }],
    indice: 'Commence par la plus grande masse qui ne fait pas pencher la balance du côté des masses, puis complète avec les plus petites. Regarde combien il en reste de chaque sorte.',
    etapes: [{ titre: 'J’équilibre avec les masses de la boîte', vues: [[{ t: 'balance', gauche: [{ objet, g }], droite: M, penche: 0 }]] }, { titre: 'J’additionne les masses', vues: [[{ rep: `${M.map(nomG).join(' + ')} = ${g} g` }]] }],
    donnees: { type: 'boite', g },
  };
}
/** Des masses sur les deux plateaux : objet + masses à gauche, masses à droite (raisonnement par différence). */
export function deuxPlateauxEx(objet, de, g, gauche, droite, vers = 'g') {
  const D0 = droite.reduce((a, b) => a + b, 0), G0 = gauche.reduce((a, b) => a + b, 0), rep = vers === 'kg' ? kgT(g) : String(g), t = (x) => (vers === 'kg' ? kgT(x) : String(x));
  const pieges = [[t(D0), `C’est la masse de tout le plateau de droite. Mais à gauche, il y a aussi ${nomG(G0)} avec l’objet : enlève-les.`], [t(D0 + G0), 'Tu as ajouté les masses de gauche : elles sont du même côté que l’objet, il faut les enlever.']].filter(([v]) => !egal(lire(v), lire(rep)));
  if (vers === 'kg') pieges.push([String(g), 'Ce nombre est en grammes : écris la masse en kilogrammes (1 kg = 1 000 g).']);
  return {
    consigne: `La balance est en équilibre. Sur le plateau de gauche, il y a ${de.replace(/^de la /, 'la ').replace(/^du /, 'le ').replace(/^de l’/, 'l’')} et ${gauche.length > 1 ? 'des masses marquées' : 'une masse marquée'}. Quelle est la masse ${de} ?`,
    figs: [{ t: 'balance', gauche: [{ objet, g }, ...gauche], droite, penche: 0 }],
    champs: [{ id: 'r', type: 'nombre', ligne: true, label: 'Masse :', u: vers, rep, pieges }],
    indice: 'Les deux plateaux ont la même masse. Calcule la masse du plateau de droite, puis enlève les masses posées à côté de l’objet.',
    etapes: [
      { titre: 'Les deux plateaux ont la même masse', vues: [[{ rep: `À droite : ${droite.map(nomG).join(' + ')} = ${nomG(D0)}` }]] },
      { titre: 'J’enlève les masses posées avec l’objet', vues: [[{ rep: `${nomG(D0)} − ${nomG(G0)} = ${g} g${vers === 'kg' ? ` = ${kgT(g)} kg` : ''}` }]] },
    ],
    donnees: { type: 'deux-plateaux', gauche, droite, vers },
  };
}
/** Peser avec la balance, puis écrire la masse en kilogrammes. */
export function peserKgEx(objet, de, g) {
  const M = []; let x = g; for (const m of [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) while (x >= m) { M.push(m); x -= m; }
  return {
    consigne: `Équilibre la balance pour trouver la masse ${de}, puis écris cette masse en kilogrammes.`, figs: [],
    champs: [
      { id: 'r', type: 'balance', label: 'Ma balance :', cfg: { objet, g }, rep: g, masses: M },
      { id: 'k', type: 'nombre', ligne: true, label: 'En kilogrammes :', u: 'kg', rep: kgT(g), pieges: [[String(g), 'Ce nombre est en grammes : 1 kg = 1 000 g, divise par 1 000.'], [ecrire(D(g, 2)), 'Tu as divisé par 100 : 1 kg = 1 000 g, il faut diviser par 1 000.']].filter(([v]) => !egal(lire(v), lire(kgT(g)))) },
    ],
    indice: 'Équilibre d’abord la balance avec les plus grosses masses. Puis convertis : 1 kg = 1 000 g.',
    etapes: [{ titre: 'J’équilibre', vues: [[{ t: 'balance', gauche: [{ objet, g }], droite: M, penche: 0 }, { rep: `${M.map(nomG).join(' + ')} = ${g} g` }]] }, { titre: 'Je convertis en kg', vues: [[{ rep: `${g} g = ${kgT(g)} kg` }]] }],
    donnees: { type: 'peser-kg', g },
  };
}
/** Partage : n objets identiques équilibrés par des masses ; masse d'un seul objet. */
export function partageEx(objet, nomPl, nomSg, n, u, masses) {
  const t = n * u;
  return {
    consigne: `La balance est en équilibre : ${n} ${nomPl} identiques d’un côté, des masses marquées de l’autre. Combien pèse ${nomSg} ?`,
    figs: [{ t: 'balance', gauche: Array.from({ length: n }, () => ({ objet, g: u })), droite: masses, penche: 0 }],
    champs: [{ id: 'r', type: 'nombre', ligne: true, label: `Masse ${nomSg.startsWith('une') ? 'd’une' : 'd’un'} ${nomSg.split(' ').slice(1).join(' ')} :`, u: 'g', rep: String(u), pieges: [[String(t), `C’est la masse des ${n} ${nomPl} ensemble : partage-la en ${n}.`]] }],
    indice: `Additionne les masses marquées : c’est la masse des ${n} ${nomPl}. Puis divise par ${n}.`,
    etapes: [{ titre: 'La masse de tous les objets', vues: [[{ rep: `${masses.map(nomG).join(' + ')} = ${t} g` }]] }, { titre: 'Je partage', vues: [[{ rep: `${t} g ÷ ${n} = ${u} g` }]] }],
    donnees: { type: 'partage', n, masses },
  };
}

// ───── Récipients (chapitre 5) ─────
/** Remplir une bouteille avec des verres : combien de verres ? (la contenance de la bouteille est donnée dans une autre unité) */
export function verresEx(bouteille, ub, verre, uv) { // ex. 1,5 L ; 25 cL
  const cap = Number(String(ecrire(convertir(lire(bouteille), ub, uv))).replace(/\s|\u202f/g, '')), n = cap / verre;
  return {
    consigne: `Une bouteille contient ${bouteille} ${ub}. On la remplit avec un verre de ${verre} ${uv}. Verse des verres jusqu’à ce que la bouteille soit pleine, puis écris combien il en faut.`, figs: [],
    champs: [
      { id: 'r', type: 'recipient', label: 'La bouteille :', cfg: { max: cap, pas: verre, etiquettes: cap % (verre * 2) === 0 ? verre * 2 : verre, u: uv, libelles: [`Verser un verre de ${verre} ${uv}`, 'Reprendre un verre'] }, rep: cap, pieges: [] },
      { id: 'n', type: 'entier', ligne: true, label: 'Nombre de verres :', rep: n, pieges: [[ecrire(lire(bouteille)), `Ce nombre est la contenance en ${ub}. Convertis-la en ${uv} (${bouteille} ${ub} = ${cap} ${uv}), puis cherche combien de fois ${verre} ${uv} y entre.`]].filter(([v]) => v !== String(n) && /^\d+$/.test(v)) },
    ],
    indice: `Convertis d’abord : ${bouteille} ${ub} = … ${uv}. Puis compte combien de verres de ${verre} ${uv} il faut pour y arriver.`,
    etapes: [{ titre: `Je convertis en ${uv}`, vues: [[{ rep: `${bouteille} ${ub} = ${cap} ${uv}` }]] }, { titre: 'Je compte les verres', vues: [[{ rep: `${cap} ÷ ${verre} = ${n} (car ${n} × ${verre} = ${cap})` }]] }],
    donnees: { type: 'verres', bouteille, ub, verre, uv },
  };
}
/** Transvasements : avec deux récipients de a L et b L (sans autres graduations) et un robinet, obtenir c L. */
export function transvaserEx(a, b, c) {
  const S = cheminTv(a, b, c);
  return {
    consigne: `Tu as un récipient A de ${a} L, un récipient B de ${b} L, sans graduations, et un robinet. Obtiens exactement ${c} L dans l’un des deux récipients.`, figs: [],
    champs: [{ id: 'r', type: 'transvaser', label: 'Mes transvasements :', cfg: { a, b, cible: c }, rep: c, mini: S.length }],
    indice: `Remplis le plus grand récipient, puis verse-le dans le plus petit : il reste la différence (${b} − ${a} = ${b - a} L). Recommence en pensant à ce qui reste.`,
    etapes: [{ titre: `Une solution en ${S.length} actions`, vues: [S.map(([k, [A, B]], i) => `${i + 1}. ${ACT_TV[k]} : A contient ${A} L, B contient ${B} L.`)] }, { titre: 'Le résultat', vues: [[{ rep: `On a ${c} L dans ${S.at(-1)[1][0] === c ? 'A' : 'B'}.` }]] }],
    donnees: { type: 'transvaser', a, b, c },
  };
}

// ——— Quadrillage (M7) : unité différente, demi-carreaux, même aire / périmètre différent, enlever un carreau, doubler les côtés ———
const lignesDe = (C) => { const XY = [...C].map((k) => k.split(',').map(Number)), mx = Math.min(...XY.map((p) => p[0])), my = Math.min(...XY.map((p) => p[1])), W = Math.max(...XY.map((p) => p[0])) - mx + 1, H = Math.max(...XY.map((p) => p[1])) - my + 1; return Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (C.has(`${x + mx},${y + my}`) ? '#' : '.')).join('')); };
const aTxt = (a2) => ecrire(D(a2 * 5, 1)); // aire en demi-carreaux → « 7,5 »

/** Colorier une figure d'aire donnée quand 1 carreau = par cm² (4 ou 9). */
export function uniteEx(aire, par, exemple) {
  const n = aire / par, cote = Math.round(Math.sqrt(par));
  return {
    consigne: `Sur ce quadrillage, 1 carreau = ${par} cm² (son côté mesure ${cote} cm). Colorie une figure d’un seul morceau, d’aire ${aire} cm².`, figs: [],
    champs: [{ id: 'r', type: 'aire', label: 'Mon quadrillage :', cfg: { mode: 'aire', cols: 8, rows: 5 }, aire, par, exemple }],
    indice: `Chaque carreau vaut ${par} cm². Combien de carreaux pour ${aire} cm² ?`,
    etapes: [{ titre: 'Je cherche le nombre de carreaux', vues: [[{ calc: [`${aire} : ${par} = ${n}`] }, `Il faut colorier ${n} carreaux.`]] }, { titre: 'Une figure juste', vues: [[{ t: 'quadrillage', lignes: exemple, aire: true, px: 26, legende: `1 carreau = ${par} cm²` }, `${n} carreaux × ${par} cm² = ${aire} cm². D’autres figures sont justes.`]] }],
    donnees: { type: 'unite', aire, par },
  };
}
/** Colorier une figure d'aire non entière avec des demi-carreaux ; exemple : lignes avec '#' (carreau) et '/' (demi-carreau). */
export function demiEx(exemple) {
  const pl = exemple.join('').split('#').length - 1, dm = exemple.join('').split('/').length - 1, a2 = 2 * pl + dm;
  return {
    consigne: `Colorie une figure d’un seul morceau, d’aire ${aTxt(a2)} cm² (1 carreau = 1 cm²). Touche un carreau une fois pour le colorier en entier, deux fois pour n’en colorier que la moitié.`, figs: [],
    champs: [{ id: 'r', type: 'aire', label: 'Mon quadrillage :', cfg: { mode: 'aire', cols: 8, rows: 5, demi: true }, demi: true, aire2: a2, exemple }],
    indice: 'Un demi-carreau vaut 0,5 cm² : deux demi-carreaux font 1 cm².',
    etapes: [{ titre: 'Je décompose l’aire', vues: [[`${aTxt(a2)} cm², c’est ${Math.floor(a2 / 2)} carreau${a2 > 3 ? 'x' : ''} entier${a2 > 3 ? 's' : ''}${a2 % 2 ? ' et un demi-carreau' : ''}.`, { calc: [`${pl} × 1 cm² + ${dm} × 0,5 cm² = ${aTxt(a2)} cm²`] }]] }, { titre: 'Une figure juste', vues: [[{ t: 'quadrillage', lignes: exemple, aire: true, px: 26 }, 'D’autres figures sont justes.']] }],
    donnees: { type: 'demi', a2 },
  };
}
/** Lire l'aire d'une figure qui a des demi-carreaux (sans module). */
export function demiLireEx(lignes) {
  const pl = lignes.join('').split('#').length - 1, dm = lignes.join('').split('/').length - 1, a2 = 2 * pl + dm;
  return {
    consigne: 'Quelle est l’aire de cette figure ? 1 carreau = 1 cm².', figs: [{ t: 'quadrillage', lignes, px: 30 }],
    champs: [{ id: 'r', type: 'nombre', ligne: true, label: 'Aire :', u: 'cm²', rep: aTxt(a2), pieges: [[String(pl + dm), 'Tu as compté chaque demi-carreau comme un carreau entier : un demi-carreau vaut 0,5 cm².'], ...(pl !== pl + dm ? [[String(pl), 'Tu as oublié les demi-carreaux : chacun vaut 0,5 cm².']] : [])].filter(([x]) => x !== aTxt(a2)) }],
    indice: 'Compte les carreaux entiers, puis les demi-carreaux : deux demi-carreaux font 1 cm².',
    etapes: [{ titre: 'Je compte', vues: [[{ t: 'quadrillage', lignes, aire: true, px: 26 }, `${pl} carreaux entiers et ${dm} demi-carreau${dm > 1 ? 'x' : ''}.`]] }, { titre: 'Je calcule', vues: [[{ calc: [`${pl} + ${dm} × 0,5 = ${pl} + ${ecrire(D(dm * 5, 1))} = ${aTxt(a2)}`] }, { rep: `Aire = ${aTxt(a2)} cm²` }]] }],
    donnees: { type: 'demi-lire', a2 },
  };
}
/** Même aire que la figure A, périmètre plus grand ou plus petit. */
export function memeAireEx(A, sens, exemple) {
  const a = mesures(casesDe({ lignes: A })), e = mesures(casesDe({ lignes: exemple }));
  return {
    consigne: `Colorie une figure B d’un seul morceau, qui a la même aire que la figure A mais un périmètre plus ${sens === 'plus' ? 'grand' : 'petit'} (1 carreau = 1 cm²).`, figs: [{ t: 'quadrillage', lignes: A, contour: true, marge: 1, px: 32, titre: 'Figure A' }],
    champs: [{ id: 'r', type: 'aire', label: 'Ma figure B :', cfg: { mode: 'aire', cols: 8, rows: 5 }, aire: a.aire, ref: { perimetre: a.perimetre, sens }, exemple }],
    indice: `Compte d’abord l’aire et le périmètre de A. ${sens === 'plus' ? 'Une figure allongée' : 'Une figure ramassée, proche du carré,'} a un périmètre plus ${sens === 'plus' ? 'grand' : 'petit'}.`,
    etapes: [{ titre: 'Je mesure la figure A', vues: [[{ t: 'quadrillage', lignes: A, contour: true, marge: 1, px: 26, titre: 'Figure A' }, `A : aire ${a.aire} cm², périmètre ${a.perimetre} cm.`]] }, { titre: `Je cherche une figure de ${a.aire} carreaux plus ${sens === 'plus' ? 'allongée' : 'ramassée'}`, vues: [[{ t: 'quadrillage', lignes: exemple, aire: true, contour: true, marge: 1, px: 26 }, `Aire ${e.aire} cm², périmètre ${e.perimetre} cm. D’autres figures sont justes : même aire ne veut pas dire même périmètre.`]] }],
    donnees: { type: 'meme-aire', aire: a.aire, perimetre: a.perimetre, sens },
  };
}
/** Enlever un carreau sans changer le périmètre ; la figure est posée au milieu d'un quadrillage plus grand. */
export function enleverEx(lignes) {
  const C = casesDe({ lignes }), M = mesures(C), dep = [...C].map((k) => { const [x, y] = k.split(',').map(Number); return `${x + 1},${y + 1}`; });
  const S = new Set(dep), W = lignes[0].length + 2, H = lignes.length + 2, coin = dep.find((k) => { const R = new Set(dep.filter((j) => j !== k)); return mesures(R).perimetre === M.perimetre && saine(R, W, H); });
  if (!coin) return null; const ex = dep.filter((k) => k !== coin); void S;
  return {
    consigne: 'Enlève un seul carreau à cette figure sans changer son périmètre : touche le carreau pour l’effacer. Puis écris l’aire et le périmètre de la nouvelle figure (1 carreau = 1 cm²).', figs: [],
    champs: [{ id: 'c', type: 'enlever', label: 'La figure :', cfg: { mode: 'aire', cols: lignes[0].length + 2, rows: lignes.length + 2, depart: dep }, perimetre: M.perimetre, exemple: ex },
      { id: 'a', type: 'entier', ligne: true, label: 'Nouvelle aire :', u: 'cm²', rep: M.aire - 1, pieges: [[M.aire, 'Tu as enlevé un carreau : l’aire a diminué de 1 cm².']] },
      { id: 'p', type: 'entier', ligne: true, label: 'Nouveau périmètre :', u: 'cm', rep: M.perimetre, pieges: [[M.perimetre - 2, 'Compte bien : en enlevant un carreau de coin, on perd 2 côtés mais on en gagne 2.'], [M.perimetre - 4, 'Compte bien : en enlevant un carreau de coin, on perd 2 côtés mais on en gagne 2.']] }],
    indice: 'Un carreau de coin touche 2 carreaux : quand on l’enlève, on perd 2 côtés du contour, mais on en gagne 2.',
    etapes: [{ titre: 'Je mesure la figure', vues: [[{ t: 'quadrillage', lignes, contour: true, marge: 1, px: 26 }, `Aire ${M.aire} cm², périmètre ${M.perimetre} cm.`]] }, { titre: 'J’enlève un carreau de coin', vues: [[{ t: 'quadrillage', cases: ex, aire: true, contour: true, marge: 0, px: 26 }, `Aire ${M.aire - 1} cm² : l’aire diminue. Périmètre ${M.perimetre} cm : il ne change pas.`]] }],
    donnees: { type: 'enlever', lignes },
  };
}
/** Doubler les côtés d'un rectangle L × l : l'aire est multipliée par 4. */
export function doublerEx(L, l) {
  const lignes = Array.from({ length: l }, () => '#'.repeat(L)), a = L * l, A = 4 * a, ex = Array.from({ length: 2 * l }, () => '#'.repeat(2 * L));
  return {
    consigne: `Le rectangle R (en pointillés) mesure ${L} cm sur ${l} cm. Colorie un rectangle dont les côtés sont deux fois plus longs. Puis compare les aires (1 carreau = 1 cm²).`, figs: [],
    champs: [{ id: 'r', type: 'aire', label: 'Mon grand rectangle :', cfg: { mode: 'aire', cols: 10, rows: 6, modele: { w: L, h: l, nom: 'R' } }, rect: [L, l], exemple: ex },
      { id: 'a', type: 'entier', ligne: true, label: 'Aire du grand rectangle :', u: 'cm²', rep: A, pieges: [[2 * a, `${2 * a} cm², c’est l’aire de R multipliée par 2. Compte les carreaux de ton grand rectangle.`], [2 * (L + l) * 2, 'Ce nombre est le périmètre. L’aire, ce sont les carreaux.']].filter(([x]) => x !== A) },
      { id: 'f', type: 'choix', ligne: true, label: 'L’aire a été multipliée par :', opts: ['2', '4', '8'], rep: 1, msgs: ['On a doublé la longueur ET la largeur : l’aire est multipliée par 2, puis encore par 2.', null, `Compare : ${a} cm² × 4 = ${A} cm².`] }],
    indice: `Les côtés du grand rectangle mesurent ${L} × 2 et ${l} × 2.`,
    etapes: [{ titre: 'Je double les côtés', vues: [[{ t: 'quadrillage', lignes, aire: true, px: 26, legende: `R : ${L} cm × ${l} cm` }, { calc: [`${L} × 2 = ${2 * L}`, `${l} × 2 = ${2 * l}`] }, { t: 'quadrillage', lignes: ex, aire: true, px: 22 }]] }, { titre: 'Je compare les aires', vues: [[{ calc: [`R : ${L} × ${l} = ${a} cm²`, `grand rectangle : ${2 * L} × ${2 * l} = ${A} cm²`] }, `${A} = ${a} × 4 : quand on double les côtés, l’aire est multipliée par 4 (le grand rectangle contient 4 rectangles R).`]] }],
    donnees: { type: 'doubler', L, l },
  };
}
export { lignesDe };
