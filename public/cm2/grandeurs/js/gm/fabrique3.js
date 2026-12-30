// Fabrique d'exercices avec un module interactif (étape 3) : la réponse se construit (aiguilles, pièces, chiffres, masses, liquide, carreaux).
import { lire, ecrire, D, convertir, ecart, puissance, rendu, dureeTexte } from './dec.js';
import { convertirEx, rendreEx, deuxiemeFacon, sautsComplement } from './fabrique.js';
import { moment } from './fabrique2.js';
import { mesures, casesDe } from '../rep/quadrillage.js';
import { cotesContour } from '../mod/grille.js';

const E = (c) => (c % 100 ? `${ecrire(D(c, 2), { min: 2 })}\u00a0€` : `${c / 100}\u00a0€`);
const ht = (h, m, s, sec) => `${h} h ${m} min${sec ? ` ${s} s` : ''}`;

/** M1 — Placer les aiguilles pour une heure au format 24 h. */
export function placerAiguillesEx(h, m, s = 0, o = {}) {
  const sec = !!o.sec, R = { h: h % 12, m, s: sec ? s : 0 };
  return {
    consigne: `Place les aiguilles de la montre : il est ${ht(h, m, s, sec)} (${moment(h)}).`, figs: [],
    champs: [{ id: 'r', type: 'montre', label: 'Ma montre :', cfg: { h: 0, m: 0, s: 0, sec }, rep: R, sec }],
    indice: `${h >= 12 ? `${h} h, c’est ${h - 12 || 12} h sur le cadran. ` : ''}Place d’abord la grande aiguille (les minutes) : la petite aiguille avance avec elle.`,
    etapes: [
      { titre: 'Je place la grande aiguille (les minutes)', vues: [[`${m} min : ${m % 5 ? `entre le ${Math.floor(m / 5) || 12} et le ${Math.floor(m / 5) + 1}` : `sur le ${m / 5 || 12}`} du cadran.`]] },
      { titre: 'Je place la petite aiguille en tenant compte des minutes', vues: [[`${h >= 12 ? `${h} − 12 = ${h - 12} : ` : ''}la petite aiguille est entre le ${h % 12 || 12} et le ${(h % 12) + 1}${m >= 30 ? ', plus près du ' + ((h % 12) + 1) : ''}.`]] },
      ...(sec ? [{ titre: 'Je place la trotteuse (les secondes)', vues: [[`${s} s.`]] }] : []),
      { titre: 'La montre juste', vues: [[{ t: 'horloge', h: h % 12, m, s: sec ? s : 0, sec }]] },
    ],
    donnees: { type: 'placer', h, m, s: sec ? s : 0, sec },
  };
}
/** M1 — Faire avancer la montre d'une durée. */
export function avancerMontreEx(deb, duree, o = {}) {
  const fin = deb + duree, [h0, m0] = [Math.floor(deb / 3600), Math.floor(deb / 60) % 60], [h1, m1] = [Math.floor(fin / 3600) % 24, Math.floor(fin / 60) % 60];
  return {
    consigne: `${o.quoi || 'Le goûter'} commence à ${h0} h ${String(m0).padStart(2, '0')} et dure ${dureeTexte(duree, duree >= 3600 ? ['h', 'min'] : ['min'])}. Fais avancer la montre jusqu’à l’heure de fin.`, figs: [],
    champs: [{ id: 'r', type: 'montre', label: 'Ma montre :', cfg: { h: h0, m: m0, s: 0, sec: false, avancer: [['+ 1 h', 3600], ['+ 10 min', 600], ['+ 5 min', 300], ['+ 1 min', 60]] }, rep: { h: h1 % 12, m: m1, s: 0 } }],
    indice: 'Ajoute d’abord les heures, puis les minutes. Utilise les boutons « + 1 h », « + 10 min »…',
    etapes: [{ titre: 'J’ajoute la durée', vues: [[`${h0} h ${m0} min + ${dureeTexte(duree, duree >= 3600 ? ['h', 'min'] : ['min'])} = ${h1} h ${m1} min`]] }, { titre: 'La montre juste', vues: [[{ t: 'horloge', h: h1 % 12, m: m1, sec: false }]] }],
    donnees: { type: 'avancer', deb, duree },
  };
}
/** M2 — Rendre la monnaie avec la caisse. */
export function rendreCaisseEx(prix, verse, o = {}) {
  const P = rendreEx(prix, verse, o), r = verse - prix;
  return { ...P, consigne: `Le prix est ${E(prix)}. Le client verse ${E(verse)}. Rends la monnaie : pose les pièces et les billets dans le plateau.`, champs: [{ id: 'r', type: 'caisse', label: 'Monnaie rendue :', cfg: { plateaux: ['Monnaie rendue'] }, rep: r, minimum: true }], donnees: { type: 'rendre-caisse', prix, verse } };
}
/** M2 — Composer une somme avec la caisse. */
export function composerCaisseEx(c) {
  const L = rendu(c);
  return {
    consigne: `Pose dans le plateau des pièces et des billets pour payer exactement ${E(c)}.`, figs: [],
    champs: [{ id: 'r', type: 'caisse', label: 'Je paie :', cfg: { plateaux: ['Je paie'] }, rep: c, minimum: true }],
    indice: 'Commence par le billet ou la pièce de plus grande valeur possible, puis continue avec ce qui reste.',
    etapes: [{ titre: 'Je distingue les euros et les centimes', vues: [[`${E(c)} = ${Math.floor(c / 100)} € et ${c % 100} centimes.`]] }, { titre: 'Je compose avec les plus grandes valeurs possibles', vues: [[{ t: 'monnaie', valeurs: L, plus: true, k: 0.6 }]] }],
    donnees: { type: 'composer', c },
  };
}
/** M2 — Deux façons différentes de payer une somme (deux plateaux). */
export function deuxFaconsCaisseEx(c) {
  const A = rendu(c), { M } = deuxiemeFacon(A);
  return {
    consigne: `Paie ${E(c)} de deux façons différentes : une façon dans chaque plateau. Touche le nom d’un plateau pour le choisir.`, figs: [],
    champs: [{ id: 'r', type: 'caisse', mode: 'deux', label: 'Mes deux façons :', cfg: { plateaux: ['Première façon', 'Deuxième façon'] }, rep: c, autre: M }],
    indice: 'Fais une première façon avec les plus grandes valeurs, puis échange une pièce ou un billet contre d’autres de même valeur.',
    etapes: [{ titre: 'Première façon', vues: [[{ t: 'monnaie', valeurs: A, plus: true, k: 0.6 }]] }, { titre: 'Deuxième façon : j’échange', vues: [[{ t: 'monnaie', valeurs: M, plus: true, k: 0.6 }, 'Les compositions changent, mais la somme reste identique.']] }],
    donnees: { type: 'deux-caisse', c },
  };
}
/** M3 — Convertir avec le tableau à remplir. */
export function tableauEx(nombre, u, vers) {
  const P = convertirEx(nombre, u, vers), F = P.donnees.famille;
  return {
    ...P, consigne: `Convertis ${nombre} ${u} en ${vers}. Écris la mesure dans le tableau, complète avec des 0, puis fais glisser la virgule au bon endroit.`, figs: [],
    champs: [{ id: 'r', type: 'tableau', label: `${nombre} ${u} = … ${vers}`, cfg: { famille: F, nombre, u }, vers, rep: P.champs[0].rep }],
    indice: `Le chiffre des unités de ${nombre} ${u} va dans la colonne des ${u}. La virgule, elle, va juste après la colonne des ${vers} ; écris un 0 dans chaque colonne vide entre les chiffres et la virgule.`,
    donnees: { ...P.donnees, type: 'tableau' },
  };
}
/** M4 — Construire une baguette de longueur donnée sur la règle. */
export function construireRegleEx(mm, o = {}) {
  const ecr = o.en === 'mm' ? `${mm} mm` : `${ecrire(D(mm, 1))} cm`;
  return {
    consigne: `Fais glisser le bout de la baguette pour qu’elle mesure ${ecr}.`, figs: [],
    champs: [{ id: 'r', type: 'regle', label: 'Ma baguette :', cfg: { cm: Math.max(10, Math.ceil(mm / 10) + 1), mode: 'construire', mm0: 10 }, rep: mm }],
    indice: o.en === 'mm' ? `${mm} mm = ${ecrire(D(mm, 1))} cm : ${Math.floor(mm / 10)} cm et ${mm % 10} mm.` : `${Math.floor(mm / 10)} grands traits numérotés (les cm), puis ${mm % 10} petits traits (les mm).`,
    etapes: [{ titre: 'Je lis la longueur demandée', vues: [[`${ecr} = ${Math.floor(mm / 10)} cm et ${mm % 10} mm.`]] }, { titre: 'La baguette juste', vues: [[{ t: 'regle', cm: Math.max(10, Math.ceil(mm / 10) + 1), objet: { type: 'barre', depart: 0, mm }, lire: true }]] }],
    donnees: { type: 'regle', mm },
  };
}
/** M5 — Équilibrer la balance. */
export function balanceModEx(objet, de, g) {
  const L = rendu(g * 100).map((x) => x / 100).filter(Boolean), masses = []; let r = g; for (const x of [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) while (r >= x) { masses.push(x); r -= x; } void L;
  return {
    consigne: `Pose des masses marquées sur le plateau de droite jusqu’à l’équilibre. Tu trouveras la masse ${de}.`, figs: [],
    champs: [{ id: 'r', type: 'balance', label: 'Ma balance :', cfg: { objet, g }, rep: g, masses }],
    indice: 'Commence par une grosse masse. Si la balance penche du côté des masses, enlève-la et essaie plus petit.',
    etapes: [{ titre: 'J’équilibre la balance', vues: [[{ t: 'balance', gauche: [{ objet, g }], droite: masses, penche: 0 }]] }, { titre: 'J’additionne les masses', vues: [[{ rep: `${masses.map((x) => (x >= 1000 ? `${x / 1000} kg` : `${x} g`)).join(' + ')} = ${g} g` }]] }],
    donnees: { type: 'balance-mod', g },
  };
}
/** M6 — Remplir un récipient gradué (la quantité peut être donnée dans une autre unité). */
export function remplirEx(max, pas, etiq, u, cible, uc = u) {
  const v = Number(String(ecrire(convertir(lire(cible), uc, u))).replace(/\s|\u202f/g, ''));
  const pieges = uc !== u ? [[Number(String(cible).replace(',', '.')), `Attention : ${cible} ${uc}, ce n’est pas ${cible} ${u}. Convertis d’abord : ${cible} ${uc} = ${v} ${u}.`]] : [];
  return {
    consigne: `Remplis le récipient jusqu’à ${cible} ${uc}.`, figs: [],
    champs: [{ id: 'r', type: 'recipient', label: 'Mon récipient :', cfg: { max, pas, etiquettes: etiq, u }, rep: v, pieges: pieges.filter(([x]) => Number.isInteger(x) && x !== v) }],
    indice: `${uc !== u ? `Convertis d’abord en ${u}. ` : ''}Une graduation vaut ${pas} ${u}.`,
    etapes: [...(uc !== u ? [{ titre: `Je convertis en ${u}`, vues: [[{ calc: [`${cible} ${uc} = ${v} ${u}`] }]] }] : []), { titre: 'Je remplis jusqu’à la bonne graduation', vues: [[{ t: 'recipient', max, pas, etiquettes: etiq, u, niveau: v }]] }],
    donnees: { type: 'remplir', cible, uc, u },
  };
}
/** M7 — Colorier une figure d'aire donnée (et de périmètre donné). */
export function colorierEx(aire, perimetre, exemple, o = {}) {
  return {
    consigne: perimetre ? `Colorie une figure d’un seul morceau, d’aire ${aire} cm² et de périmètre ${perimetre} cm (1 carreau = 1 cm²).` : `Colorie une figure d’un seul morceau, d’aire ${aire} cm² (1 carreau = 1 cm²).`, figs: [],
    champs: [{ id: 'r', type: 'aire', label: 'Mon quadrillage :', cfg: { mode: 'aire', cols: o.cols || 8, rows: o.rows || 5 }, aire, perimetre, exemple }],
    indice: perimetre ? 'L’aire, ce sont les carreaux ; le périmètre, les côtés du contour. Une figure allongée a un plus grand périmètre qu’une figure ramassée.' : `Colorie ${aire} carreaux qui se touchent par un côté.`,
    etapes: [{ titre: 'Une figure juste', vues: [[{ t: 'quadrillage', lignes: exemple, aire: true, contour: !!perimetre, marge: perimetre ? 1 : 0, px: 26 }, perimetre ? `Aire : ${aire} cm² ; périmètre : ${perimetre} cm. D’autres figures sont justes.` : `${aire} carreaux. D’autres figures sont justes.`]] }],
    donnees: { type: 'colorier', aire, perimetre, exemple },
  };
}
/** M7 — Repasser sur le contour, puis écrire le périmètre. */
export function contourEx(lignes) {
  const M = mesures(casesDe({ lignes })), n = cotesContour(lignes).length;
  return {
    consigne: 'Repasse sur le contour de la figure (touche chaque côté de carreau du bord), puis écris son périmètre. 1 carreau = 1 cm².', figs: [],
    champs: [{ id: 'c', type: 'contour', label: 'Le contour :', cfg: { mode: 'contour', lignes } }, { id: 'p', type: 'entier', ligne: true, label: 'Périmètre :', u: 'cm', rep: n, pieges: M.aire !== n ? [[M.aire, 'Ce nombre est l’aire (les carreaux). Le périmètre, c’est le nombre de côtés repassés.']] : [] }],
    indice: 'Fais le tour de la figure sans oublier les décrochements. Chaque côté de carreau repassé compte 1 cm.',
    etapes: [{ titre: 'Je repasse le contour', vues: [[{ t: 'quadrillage', lignes, contour: true, marge: 1, px: 26 }]] }, { titre: 'Je compte les côtés', vues: [[{ rep: `Périmètre = ${n} cm` }]] }],
    donnees: { type: 'contour', lignes },
  };
}
void ecart; void puissance; void sautsComplement;
