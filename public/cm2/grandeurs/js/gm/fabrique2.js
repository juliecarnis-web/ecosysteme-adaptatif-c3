// Fabrique d'exercices, chapitres 3 à 8 : heures et durées, masses et contenances (balance, récipient), périmètres, aires.
// Mêmes principes que fabrique.js : données → consigne, représentations, réponses, pièges (message ciblé), indice, correction pas à pas.
// Durées en secondes entières ; longueurs et aires en décimaux exacts (dec.js).
import { lire, ecrire, D, plus, convertir, ecart, puissance, egal, cmp, dureeTexte, dureeParts } from './dec.js';
import { casesDe, mesures } from '../rep/quadrillage.js';

const SIG = ['<', '>', '='];
const sg = (s) => (s < 0 ? 0 : s > 0 ? 1 : 2);
const d2 = (n) => String(n).padStart(2, '0');

// ───── Heures et durées ─────
/** Moment de la journée d'une heure (0 à 23). */
export const moment = (h) => (h < 12 ? 'le matin' : h < 18 ? 'l’après-midi' : 'le soir');
const heureTxt = (sec, sAussi = true) => { const [h, m, s] = dureeParts(sec, ['h', 'min', 's']); return `${h} h ${m} min${sAussi ? ` ${s} s` : ''}`; };
/** Lire une horloge à aiguilles et écrire l'heure au format 24 h. */
export function lireHorlogeEx(h, m, s, o = {}) {
  const sec = o.sec !== false, h12 = h % 12 || 12, rep = h * 3600 + m * 60 + (sec ? s : 0), parts = sec ? ['h', 'min', 's'] : ['h', 'min'];
  const val = (hh, mm, ss = sec ? s : 0) => hh * 3600 + mm * 60 + ss;
  const pieges = [
    [val((h + 12) % 24, m), h < 12 ? `C’est ${moment(h)} : on n’ajoute pas 12 h.` : `C’est ${moment(h)} : il faut ajouter 12 h.`],
    [val(h < 12 ? (Math.round(m / 5) % 12) : (Math.round(m / 5) % 12) + 12, (h12 % 12) * 5), 'Tu as inversé les aiguilles : la petite aiguille indique les heures, la grande les minutes.'],
    [val(h, m % 5 === 0 ? m / 5 : m), 'La grande aiguille montre le nombre du cadran, mais il faut compter les minutes de 5 en 5 : le 5 du cadran, c’est 25 minutes.'],
    [val((h + 1) % 24, m), 'La petite aiguille n’a pas encore atteint le nombre suivant : on lit le nombre qu’elle a dépassé.'],
    ...(sec && s % 5 === 0 && s ? [[val(h, m, s / 5), 'Les secondes se comptent comme les minutes : de 5 en 5 pour chaque nombre du cadran.']] : []),
  ].filter(([v], i, A) => v !== rep && A.findIndex(([w]) => w === v) === i);
  return {
    consigne: `Lis l’heure et écris-la au format 24 h. C’est ${moment(h)}.`, figs: [{ t: 'horloge', h: h12 % 12, m, s: sec ? s : 0, sec }],
    champs: [{ id: 'r', type: 'duree', parts, label: 'Il est', ligne: true, rep, pieges }],
    indice: 'La petite aiguille indique les heures ; la grande, les minutes (de 5 en 5, puis graduation par graduation). Pense au moment de la journée.',
    etapes: [
      { titre: 'Je lis les heures (petite aiguille)', vues: [[`La petite aiguille a dépassé le **${h12}** : ${h12} h.`, { t: 'horloge', h: h12 % 12, m, s: sec ? s : 0, sec }]] },
      { titre: 'Je compte les minutes (grande aiguille)', vues: [[`De 5 en 5, puis graduation par graduation : **${m} min**.`]] },
      ...(sec ? [{ titre: 'Je lis les secondes (trotteuse)', vues: [[`La trotteuse indique **${s} s**.`]] }] : []),
      { titre: 'Je tiens compte du moment de la journée', vues: [[h === 12 ? 'Il est midi passé : la petite aiguille a dépassé le 12, il est 12 h (je n’ajoute rien).' : h > 12 ? `C’est ${moment(h)} : ${h12} + 12 = ${h}.` : h === 0 ? 'C’est juste après minuit : 12 devient 0.' : `C’est ${moment(h)} : je garde ${h12} h.`, { rep: `Il est ${heureTxt(rep, sec)}.` }]] },
    ],
    donnees: { type: 'lire-horloge', h, m, s: sec ? s : 0, sec },
  };
}
/** Horloge numérique AM/PM → format 24 h. */
export function lireNumeriqueEx(h12, m, s0, ampm) {
  const sAff = s0 !== null, s = s0 ?? 0; // s0 = null : horloge sans les secondes (08:25 AM)
  const h = ampm === 'AM' ? h12 % 12 : (h12 % 12) + 12, rep = h * 3600 + m * 60 + s;
  const pieges = [
    [((h12 % 12) + (ampm === 'AM' ? 12 : 0)) * 3600 + m * 60 + s, ampm === 'PM' ? 'PM, c’est l’après-midi ou le soir : il faut ajouter 12 h.' : 'AM, c’est le matin : on n’ajoute pas 12 h.'],
    [h12 * 3600 + m * 60 + s, h12 === 12 ? (ampm === 'AM' ? '12:… AM, c’est minuit passé : 12 h devient 0 h.' : '12:… PM, c’est midi passé : il est déjà 12 h, on n’ajoute rien.') : ampm === 'PM' ? 'PM : il faut ajouter 12 h.' : ''],
    [(h12 + 12) * 3600 + m * 60 + s, h12 === 12 && ampm === 'PM' ? '12:… PM, c’est midi passé : on n’ajoute pas 12 h, sinon on dépasse 23 h.' : 'AM : on n’ajoute pas 12 h.'],
  ].filter(([v, t], i, A) => t && v !== rep && A.findIndex(([w]) => w === v) === i);
  const regle = ampm === 'AM' ? (h12 === 12 ? '12:… AM : 12 devient 0.' : 'AM : je garde les heures.') : h12 === 12 ? '12:… PM : il est déjà 12 h, je garde 12.' : `PM : j’ajoute 12 aux heures. ${h12} + 12 = ${h}.`;
  return {
    consigne: 'Écris l’heure au format 24 h.', figs: [{ t: 'numerique', h: sAff ? h12 : d2(h12), m, s: sAff ? s : null, ampm }],
    champs: [{ id: 'r', type: 'duree', parts: sAff ? ['h', 'min', 's'] : ['h', 'min'], label: 'Il est', ligne: true, rep, pieges }],
    indice: 'AM : je garde les heures, sauf 12 qui devient 0. PM : j’ajoute 12 aux heures, sauf s’il est déjà 12 h.',
    etapes: [{ titre: 'Je repère AM ou PM', vues: [[`${ampm} : ${ampm === 'AM' ? 'le matin' : 'l’après-midi ou le soir'}.`]] }, { titre: 'J’écris l’heure au format 24 h', vues: [[regle, { rep: `${sAff ? h12 : d2(h12)}:${d2(m)}${sAff ? `:${d2(s)}` : ''} ${ampm} → ${heureTxt(rep, sAff)}` }]] }],
    donnees: { type: 'lire-numerique', h12, m, s, ampm },
  };
}
/** Quelle horloge indique cette heure ? (en attendant la montre à manipuler de l'étape 3) */
export function choisirHorlogeEx(r, h, m) {
  const h12 = h % 12, cand = [[h12, m, null], [Math.round(m / 5) % 12, (h12 || 12) * 5 % 60, 'Les aiguilles sont inversées : la petite aiguille indique les heures.'], [(h12 + 1) % 12, m, 'La petite aiguille n’est pas sur la bonne heure.'], [h12, (m + 30) % 60, 'La grande aiguille n’indique pas les bonnes minutes.'], [h12, m % 5 === 0 && m ? m / 5 : (m + 15) % 60, 'La grande aiguille compte les minutes de 5 en 5 : le 5 du cadran, c’est 25 minutes.']];
  const L = []; for (const c of cand) if (!L.some((x) => x[0] === c[0] && x[1] === c[1])) L.push(c);
  const opts = L.slice(0, 4); for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
  const rep = opts.findIndex((x) => !x[2]);
  return {
    consigne: `Quelle horloge indique ${h} h ${m} min (${moment(h)}) ?`, figs: [],
    champs: [{ id: 'r', type: 'choix', label: 'Choisis l’horloge :', opts: opts.map(([hh, mm], i) => ({ rep: { t: 'horloge', h: hh, m: mm, sec: false, px: 130 }, alt: `Horloge ${'ABCD'[i]}` })), rep, msgs: opts.map((x) => x[2]) }],
    indice: 'Cherche d’abord la grande aiguille (les minutes), puis vérifie que la petite aiguille est entre les bons nombres.',
    etapes: [{ titre: 'Je place les aiguilles', vues: [[`${h} h, c’est ${h12 || 12} h sur le cadran ; la petite aiguille avance entre deux nombres au cours de l’heure.`, { t: 'horloge', h: h12, m, sec: false }, m % 5 === 0 ? `La grande aiguille sur ${m} min : ${m} = ${m / 5} × 5, elle est sur le ${m / 5 || 12} du cadran.` : `La grande aiguille sur ${m} min : ${m} = ${Math.floor(m / 5)} × 5 + ${m % 5}, elle est ${m % 5} graduation${m % 5 > 1 ? 's' : ''} après le ${Math.floor(m / 5) || 12}.`]] }],
    donnees: { type: 'choisir-horloge', h, m, opts: opts.map(([a, b]) => [a, b]) },
  };
}
const TYPES_CONV = {
  'h-min': { de: ['h', 'min'], vers: ['min'], titre: 'heures et minutes → minutes' },
  'min-s': { de: ['min', 's'], vers: ['s'], titre: 'minutes et secondes → secondes' },
  'min-hmin': { de: ['min'], vers: ['h', 'min'], titre: 'minutes → heures et minutes' },
  's-mins': { de: ['s'], vers: ['min', 's'], titre: 'secondes → minutes et secondes' },
  'h-s': { de: ['h'], vers: ['s'], titre: 'heures → secondes' },
  's-h': { de: ['s'], vers: ['h'], titre: 'secondes → heures' },
  'hms-s': { de: ['h', 'min', 's'], vers: ['s'], titre: 'heures, minutes et secondes → secondes' },
};
/** Convertir une durée (sec en secondes). type : clé de TYPES_CONV. */
export function convDureeEx(type, sec) {
  const T = TYPES_CONV[type], depart = dureeTexte(sec, T.de), un = T.vers.length === 1, u = T.vers[0];
  const rep = sec, M = { h: 3600, min: 60, s: 1 };
  const P = dureeParts(sec, T.de), base100 = P.reduce((s2, x, k) => s2 + x * 100 ** (P.length - 1 - k), 0); // 2 h 15 min → 215
  const pieges = [];
  if (un && T.de.length > 1) pieges.push([base100 * M[u], `Attention : 1 ${T.de[0]} = 60 ${T.de[1]}, et non 100. Il faut calculer ${P[0]} × 60.`]);
  if (!un) { const q = Math.floor(sec / M[T.vers[0]] / 100 * 100); void q; const n = sec / M[T.de[0]], h = Math.floor(n / 100), r = n % 100; pieges.push([h * M[T.vers[0]] + r * M[T.vers[1]], `Attention : 1 ${T.vers[0]} = 60 ${T.vers[1]}, et non 100. Cherche combien de fois 60 il y a dans ${n}.`]); }
  if (un && T.de.length === 1) pieges.push([sec / (M[T.de[0]] / M[u]) / (M[T.de[0]] / M[u]) * (M[T.de[0]] >= M[u] ? 1 : 1) || -1, `Vers une unité plus ${M[u] < M[T.de[0]] ? 'petite, je multiplie' : 'grande, je divise'}.`]);
  const calc = un && T.de.length > 1 ? [`${P.map((x, k) => (k < P.length - 1 ? `${x} × ${M[T.de[k]] / M[u]}` : `${x}`)).join(' + ')} = ${ecrire(D(sec / M[u]))}`]
    : un ? [`${ecrire(D(P[0]))} ${M[T.de[0]] > M[u] ? '×' : '÷'} ${ecrire(D(M[T.de[0]] > M[u] ? M[T.de[0]] / M[u] : M[u] / M[T.de[0]]))} = ${ecrire(D(sec / M[u]))}`]
      : [`${ecrire(D(sec / M[T.de[0]]))} = ${dureeParts(sec, T.vers)[0]} × 60 + ${dureeParts(sec, T.vers)[1]}`];
  const champ = un ? { id: 'r', type: 'entier', label: `${depart} =`, ligne: true, u, rep: sec / M[u], pieges: pieges.filter(([v]) => v !== sec && v > 0 && Number.isInteger(v / M[u])).map(([v, t]) => [v / M[u], t]) }
    : { id: 'r', type: 'duree', label: `${depart} =`, ligne: true, parts: T.vers, rep, pieges: pieges.filter(([v]) => v !== sec && v > 0) };
  return {
    consigne: 'Convertis la durée dans l’unité demandée.', figs: [], champs: [champ],
    indice: 'On utilise les égalités : 1 h = 60 min et 1 min = 60 s (1 h = 3 600 s).',
    etapes: [{ titre: 'Je repère l’unité de départ et l’unité demandée', vues: [[`${T.titre}. 1 h = 60 min ; 1 min = 60 s ; 1 h = 3 600 s.`]] }, { titre: 'Je multiplie ou je divise', vues: [[{ calc }]] }, { titre: 'J’écris le résultat', vues: [[{ rep: `${depart} = ${un ? `${ecrire(D(sec / M[u]))} ${u}` : dureeTexte(sec, T.vers)}` }]] }],
    donnees: { type: 'conv-duree', conv: type, sec },
  };
}
/** Heures décimales : « 2,5 h = … min », « 1,5 h = … h … min ». */
export function heureDecimaleEx(dixiemes, vers) {
  const sec = dixiemes * 360, x = D(dixiemes, 1);
  const champ = vers === 'min' ? { id: 'r', type: 'entier', ligne: true, label: `${ecrire(x)} h =`, u: 'min', rep: sec / 60, pieges: [[Math.floor(dixiemes / 10) * 60 + (dixiemes % 10) * 10, `${ecrire(x)} h, ce n’est pas ${Math.floor(dixiemes / 10)} h ${(dixiemes % 10) * 10} min : 0,5 h = une demi-heure = 30 min. Calcule ${ecrire(x)} × 60.`]] }
    : { id: 'r', type: 'duree', ligne: true, label: `${ecrire(x)} h =`, parts: ['h', 'min'], rep: sec, pieges: [[Math.floor(dixiemes / 10) * 3600 + (dixiemes % 10) * 600, `${ecrire(x)} h ≠ ${Math.floor(dixiemes / 10)} h ${(dixiemes % 10) * 10} min : une demi-heure correspond à 30 minutes. ${ecrire(D(dixiemes % 10, 1))} h = ${ecrire(D(dixiemes % 10, 1))} × 60 min.`]] };
  return {
    consigne: 'Convertis la durée dans l’unité demandée.', figs: [], champs: [champ], indice: '1 h = 60 min. Une demi-heure, c’est 30 minutes.',
    etapes: [{ titre: 'Je multiplie par 60', vues: [[{ calc: [`${ecrire(x)} × 60 = ${sec / 60}`] }, { rep: `${ecrire(x)} h = ${vers === 'min' ? `${sec / 60} min` : dureeTexte(sec, ['h', 'min'])}` }]] }],
    donnees: { type: 'heure-decimale', dixiemes, vers },
  };
}
/** Minutes décimales en secondes : « 4,5 min = … s » (fiche mémo 03). */
export function minuteDecimaleEx(dixiemes) {
  const x = D(dixiemes, 1), rep = dixiemes * 6, e = Math.floor(dixiemes / 10), d = dixiemes % 10;
  const pieges = [[e * 60 + d * 10, `${ecrire(x)} min, ce n’est pas ${e} min ${d * 10} s : 0,5 min = une demi-minute = 30 s. Calcule ${ecrire(x)} × 60.`], [dixiemes, `Tu as seulement enlevé la virgule. 1 min = 60 s : calcule ${ecrire(x)} × 60.`]].filter(([v]) => v !== rep);
  return {
    consigne: 'Convertis la durée dans l’unité demandée.', figs: [], champs: [{ id: 'r', type: 'entier', ligne: true, label: `${ecrire(x)} min =`, u: 's', rep, pieges }],
    indice: '1 min = 60 s. Une demi-minute, c’est 30 secondes.',
    etapes: [{ titre: 'Vers une unité plus petite, je multiplie par 60', vues: [[{ calc: [`${ecrire(x)} × 60 = ${rep}`] }, { rep: `${ecrire(x)} min = ${rep} s` }]] }],
    donnees: { type: 'min-decimale', dixiemes },
  };
}
/** Calculer une durée entre deux heures (secondes depuis minuit). */
export function dureeEx(deb, fin, o = {}) {
  const sec = o.sec || (deb % 60) || (fin % 60), parts = sec ? ['h', 'min', 's'] : ['h', 'min'], d = fin - deb;
  const hm = (t) => { const [h, m] = dureeParts(t, ['h', 'min']); return h * 100 + m; };
  const naif = hm(fin) - hm(deb), naifSec = Math.floor(naif / 100) * 3600 + (naif % 100) * 60;
  const suivant = Math.ceil(deb / 3600) * 3600, pts = [{ v: deb, lab: heureTxt(deb, !!sec).replace(/ 0 s$/, '').replace(/ min$/, '').replace(' h ', ' h ') }];
  const lab = (t) => { const [h, m, s] = dureeParts(t, ['h', 'min', 's']); return `${h} h${m || s ? ` ${d2(m)}` : ''}${s ? ` min ${s} s` : ''}`; };
  pts[0].lab = lab(deb); const sauts = [];
  if (suivant > deb && suivant < fin) { pts.push({ v: suivant, lab: lab(suivant) }); sauts.push({ de: 0, a: 1, lab: `+ ${dureeTexte(suivant - deb, ['min'])}` }); }
  pts.push({ v: fin, lab: lab(fin) }); sauts.push({ de: pts.length - 2, a: pts.length - 1, lab: `+ ${dureeTexte(fin - pts.at(-2).v, fin - pts.at(-2).v >= 3600 ? ['h', 'min'] : ['min'])}`.replace(' 0 min', '') });
  const pieges = naifSec !== d && naif > 0 && naif % 100 < 60 ? [[naifSec, 'Tu as soustrait comme avec des nombres : les heures ne comptent pas 100 minutes mais 60. Avance d’abord jusqu’à l’heure pleine.']] : [];
  return {
    consigne: `${o.quoi || 'Le film'} commence à ${lab(deb)} et se termine à ${lab(fin)}. Combien de temps dure-t-${o.fem ? 'elle' : 'il'} ?`, figs: [{ t: 'sauts', titre: 'Frise du temps', points: pts, sauts: sauts.map((s) => ({ ...s, cache: true })) }],
    champs: [{ id: 'r', type: 'duree', parts, label: 'Durée :', ligne: true, rep: d, pieges }],
    indice: 'Avance d’abord jusqu’à l’heure pleine, puis jusqu’à l’heure de fin. Additionne les sauts.',
    etapes: [{ titre: 'J’avance jusqu’à l’heure pleine, puis jusqu’à la fin', vues: [[{ t: 'sauts', titre: 'Frise du temps', points: pts, sauts }]] }, { titre: 'J’additionne les sauts', vues: [[{ rep: `Durée : ${dureeTexte(d, parts)}` }]] }],
    donnees: { type: 'duree', deb, fin },
  };
}
/** Heure de fin : début + durée. */
export function heureFinEx(deb, duree, o = {}) {
  const fin = (deb + duree) % 86400, parts = (deb % 60) || (duree % 60) ? ['h', 'min', 's'] : ['h', 'min'];
  const lab = (t) => dureeTexte(t, parts).replace(/ 0\u00a0s$/, '');
  return {
    consigne: `${o.quoi || 'La séance'} commence à ${lab(deb)} et dure ${dureeTexte(duree, duree >= 3600 ? ['h', 'min'] : ['min'])}. À quelle heure se termine-t-${o.fem === false ? 'il' : 'elle'} ?`, figs: [{ t: 'horloge', h: Math.floor(deb / 3600) % 12, m: Math.floor(deb / 60) % 60, sec: false }],
    champs: [{ id: 'r', type: 'duree', parts, label: 'Elle se termine à', ligne: true, rep: fin }],
    indice: 'Ajoute d’abord les heures, puis les minutes. Si tu dépasses 60 minutes, c’est une heure de plus.',
    etapes: [{ titre: 'J’ajoute la durée', vues: [[{ calc: [`${lab(deb)} + ${dureeTexte(duree, duree >= 3600 ? ['h', 'min'] : ['min'])} = ${lab(fin)}`] }]] }, { titre: 'J’écris l’heure de fin', vues: [[{ rep: lab(fin) }]] }],
    donnees: { type: 'heure-fin', deb, duree },
  };
}

// ───── Masses et contenances : balance, récipient ─────
const nomMasse = (g) => (g >= 1000 ? `${ecrire(D(g, 3))} kg` : `${g} g`);
/** La balance est en équilibre : masse de l'objet (en g, ou en kg si vers = 'kg'). */
export function balanceEx(objet, nomObjet, masses, vers = 'g') {
  const t = masses.reduce((s, x) => s + x, 0), rep = vers === 'kg' ? ecrire(D(t, 3)) : ecrire(D(t));
  const pieges = [...new Set(masses)].map((x) => [vers === 'kg' ? ecrire(D(t - x, 3)) : String(t - x), `Tu as oublié une masse marquée : additionne toutes les masses du plateau.`]).filter(([v]) => !egal(lire(v), lire(rep)));
  if (vers === 'kg') pieges.push([String(t), 'Ce nombre est en grammes : 1 kg = 1 000 g. Divise par 1 000.']);
  return {
    consigne: `La balance est en équilibre. Quelle est la masse ${nomObjet} ?`, figs: [{ t: 'balance', gauche: [{ objet, g: t }], droite: masses, penche: 0 }],
    champs: [{ id: 'r', type: 'nombre', ligne: true, label: 'Masse :', u: vers, rep, pieges, why: `À l’équilibre, l’objet a la même masse que toutes les masses marquées réunies. ${masses.map(nomMasse).join(' + ')} = ${nomMasse(t)}${vers === 'kg' ? ` = ${rep} kg` : ''}. Masse : ${rep} ${vers}.` }],
    indice: 'À l’équilibre, l’objet a la même masse que toutes les masses marquées réunies : additionne-les.',
    etapes: [{ titre: 'J’additionne les masses marquées', vues: [[{ calc: [`${masses.map(nomMasse).join(' + ')} = ${nomMasse(t)}`] }]] }, ...(vers === 'kg' ? [{ titre: 'Je convertis en kg', vues: [[{ calc: [`${ecrire(D(t))} ÷ 1 000 = ${rep}`] }]] }] : []), { titre: 'J’écris la masse', vues: [[{ rep: `${rep} ${vers}` }]] }],
    donnees: { type: 'balance', masses, vers },
  };
}
/** Lire un récipient gradué (valeurs entières dans l'unité u). */
export function recipientEx(max, pas, etiq, niveau, u) {
  const n = niveau / pas;
  const pieges = [[String(n), `Tu as compté les graduations (${n}) : chaque graduation vaut ${pas} ${u}.`], [String(niveau + pas), 'Une graduation de trop : vérifie où arrive le liquide.'], [String(niveau - pas), 'Il manque une graduation : vérifie où arrive le liquide.']].filter(([v]) => Number(v) !== niveau && Number(v) > 0);
  return {
    consigne: 'Quelle quantité de liquide contient ce récipient ?', figs: [{ t: 'recipient', max, pas, etiquettes: etiq, niveau, u }],
    champs: [{ id: 'r', type: 'nombre', ligne: true, label: 'Il contient', u, rep: String(niveau), pieges }],
    indice: `Cherche combien vaut une petite graduation : entre deux nombres écrits, il y a ${etiq / pas} graduations.`,
    etapes: [{ titre: 'Je cherche la valeur d’une graduation', vues: [[`Entre deux nombres écrits, il y a ${etiq} ${u} et ${etiq / pas} graduations : une graduation vaut **${pas} ${u}**.`]] }, { titre: 'Je lis le niveau du liquide', vues: [[{ t: 'recipient', max, pas, etiquettes: etiq, niveau, u }, { rep: `${ecrire(D(niveau))} ${u}` }]] }],
    donnees: { type: 'recipient', pas, niveau, u },
  };
}

// ───── Périmètres ─────
/** cotes : [{ v: '4,5', u: 'cm' } | { egal: k } (côté codé égal au côté k)], pts : sommets, vers : unité demandée. */
export function perimetreEx(o) {
  const C = o.cotes.map((c) => (c.egal !== undefined ? { ...o.cotes[c.egal], cache: true } : c)), vers = o.vers;
  const L = C.map((c) => convertir(lire(c.v), c.u, vers)), tot = L.reduce((s, x) => plus(s, x), D(0));
  const conv = C.map((c, k) => (c.u !== vers && !c.cache ? `${c.v} ${c.u} = ${ecrire(L[k])} ${vers}` : null)).filter(Boolean);
  const pieges = [];
  const vus = C.filter((c) => !c.cache); if (vus.length < C.length) pieges.push([ecrire(vus.reduce((s, c) => plus(s, convertir(lire(c.v), c.u, vers)), D(0))), 'Tu as oublié des côtés : les côtés codés de la même façon ont la même longueur. Compte chaque côté une seule fois, mais tous les côtés.']);
  if (C.some((c) => c.u !== vers)) pieges.push([ecrire(C.reduce((s, c) => plus(s, lire(c.v)), D(0))), 'Les longueurs ne sont pas toutes dans la même unité : convertis-les d’abord dans l’unité demandée.']);
  if (o.rect) pieges.push([ecrire(D(0)), '']); // place réservée (aire), complétée ci-dessous
  const P = pieges.filter(([v, t]) => t && !egal(lire(v), tot));
  if (o.rect) { const [a, b] = [L[0], L[1]], ab = D(a.n * b.n, a.d + b.d); if (!egal(ab, tot)) P.push([ecrire(ab), 'Tu as multiplié la longueur par la largeur : c’est l’aire. Le périmètre, c’est la longueur du contour : on additionne les côtés.']); const dl = plus(plus(a, a), b); if (!egal(dl, tot)) P.push([ecrire(dl), 'Il manque un côté : un rectangle a 4 côtés.']); }
  const somme = o.carre ? `P = 4 × ${ecrire(L[0])}` : o.rect ? `P = ${ecrire(L[0])} + ${ecrire(L[1])} + ${ecrire(L[0])} + ${ecrire(L[1])}` : `P = ${L.map(ecrire).join(' + ')}`;
  const fig = { t: 'polygone', pts: o.pts, cotes: o.cotes.map((c) => (c.egal !== undefined ? null : `${c.v} ${c.u}`)), codes: o.codes, droits: o.droits, nom: o.nom };
  return {
    consigne: `Calcule le périmètre de la figure. Écris ton calcul et exprime le résultat en ${vers}.`, figs: [fig],
    champs: [{ id: 'r', type: 'nombre', ligne: true, label: 'P =', u: vers, rep: ecrire(tot), pieges: P, why: `${conv.length ? `Je convertis en ${vers} : ${conv.join(' ; ')}. ` : ''}${o.codes?.some(Boolean) ? 'Les côtés codés de la même façon ont la même longueur. ' : ''}J’additionne les ${C.length} côtés : ${L.map(ecrire).join(' + ')} = ${ecrire(tot)}. P = ${ecrire(tot)} ${vers}.` }],
    indice: `Fais le tour de la figure : chaque côté une fois.${o.codes?.some(Boolean) ? ' Les côtés codés de la même façon ont la même longueur.' : ''}${C.some((c) => c.u !== vers) ? ' Exprime toutes les longueurs dans la même unité.' : ''}`,
    etapes: [
      { titre: 'Je repère le contour de la figure', vues: [[`${o.nom || 'La figure'} a ${C.length} côtés.${o.codes?.some(Boolean) ? ' Les côtés codés de la même façon ont la même longueur.' : ''}`, fig]] },
      ...(conv.length ? [{ titre: 'Je convertis les longueurs', vues: [[{ calc: conv }]] }] : []),
      { titre: 'J’additionne les longueurs des côtés', vues: [[{ calc: [somme, ...(o.carre || o.rect ? [`P = ${L.map(ecrire).join(' + ')}`] : [])] }, { rep: `P = ${ecrire(tot)} ${vers}` }]] },
    ],
    donnees: { type: 'perimetre', cotes: C.map((c) => [c.v, c.u]), vers },
  };
}

// ───── Aires (quadrillage) ─────
const UA = (u) => u; // unité d'aire : 'cm²', 'dm²', 'm²'
/** Aire d'une figure en comptant les carreaux. */
export function aireComptageEx(lignes, u) {
  const M = mesures(casesDe({ lignes }));
  return {
    consigne: 'Quelle est l’aire de la figure ?', figs: [{ t: 'quadrillage', lignes, legende: `1 carreau = 1 ${u}` }],
    champs: [{ id: 'r', type: 'entier', ligne: true, label: 'Aire :', u: UA(u), rep: M.aire, why: `L’aire, c’est le nombre de carreaux à l’intérieur. Je les compte rangée par rangée : ${lignes.map((l) => [...l].filter((c) => c === '#').length).filter(Boolean).join(' + ')} = ${M.aire}. Aire = ${M.aire} ${u}.`, pieges: M.perimetre !== M.aire ? [[M.perimetre, 'Tu as compté les côtés du contour : c’est le périmètre. L’aire, ce sont les carreaux à l’intérieur.']] : [] }],
    indice: 'Compte les carreaux à l’intérieur de la figure, rangée par rangée.',
    etapes: [{ titre: 'Je compte les carreaux, rangée par rangée', vues: [[{ t: 'quadrillage', lignes, numeros: true }, { calc: [`${lignes.map((l) => [...l].filter((c) => c === '#').length).filter(Boolean).join(' + ')} = ${M.aire}`] }]] }, { titre: 'J’écris l’aire avec son unité', vues: [[{ rep: `Aire = ${M.aire} ${u}` }]] }],
    donnees: { type: 'aire-comptage', lignes, u },
  };
}
/** Aire d'un rectangle ou d'un carré : longueur × largeur (en carreaux de 1 u²). */
export function aireRectEx(L, l, u) {
  const lignes = Array.from({ length: l }, () => '#'.repeat(L)), ul = u.replace('²', '');
  return {
    consigne: `Calcule l’aire du ${L === l ? 'carré' : 'rectangle'}.`, figs: [{ t: 'quadrillage', lignes, cotes: [`${L} ${ul}`, `${l} ${ul}`], legende: `1 carreau = 1 ${u}` }],
    champs: [{ id: 'r', type: 'entier', ligne: true, label: 'Aire :', u, rep: L * l, why: `${l} rangée${l > 1 ? 's' : ''} de ${L} carreaux : ${L} × ${l} = ${L * l}. Aire = ${L * l} ${u}.`, pieges: [[L + l, 'Tu as additionné la longueur et la largeur. L’aire, c’est le nombre de carreaux : nombre de carreaux d’une rangée × nombre de rangées.'], [2 * (L + l), 'Tu as calculé le périmètre (le tour de la figure). L’aire, c’est le nombre de carreaux à l’intérieur.']].filter(([v]) => v !== L * l) }],
    indice: 'Compte les carreaux d’une rangée, puis le nombre de rangées, et multiplie.',
    etapes: [{ titre: 'Je compte les rangées', vues: [[`${l} rangée${l > 1 ? 's' : ''} de ${L} carreaux.`, { calc: [`${L} × ${l} = ${L * l}`] }]] }, { titre: 'J’écris l’aire', vues: [[{ rep: `Aire = ${L * l} ${u}` }]] }],
    donnees: { type: 'aire-rect', L, l, u },
  };
}
/** Exercice du manuel : comparer les aires de A et B, exprimer l'aire de A dans une autre unité, calculer l'aire de B. */
export function aireAB(A, uA, versA, B, uB) {
  const nA = mesures(casesDe({ lignes: A })).aire, [L, l] = B, nB = L * l, ul = uB.replace('²', '');
  const aConv = convertir(D(nA), uA, versA), aComp = convertir(D(nA), uA, uB), s = cmp(aComp, D(nB)), rep = sg(s), naif = sg(Math.sign(nA - nB));
  const lignesB = Array.from({ length: l }, () => '#'.repeat(L));
  return {
    consigne: 'Compare les aires des figures A et B avec <, > ou =, exprime l’aire de la figure A dans l’unité demandée, puis calcule l’aire de la figure B.',
    figs: [{ rang: [{ f: { t: 'quadrillage', lignes: A, px: 26 }, lab: `Figure A (1 carreau = 1 ${uA})` }, { f: { t: 'quadrillage', lignes: lignesB, cotes: [`${L} ${ul}`, `${l} ${ul}`], px: 26 }, lab: 'Figure B' }] }],
    champs: [
      { id: 'c', type: 'choix', label: 'Aire de A … aire de B', opts: SIG, gros: true, rep, why: `Aire de A = ${nA} ${uA}${uA !== uB ? ` = ${ecrire(aComp)} ${uB}` : ''} ; aire de B = ${L} × ${l} = ${nB} ${uB}. Dans la même unité : ${ecrire(aComp)} ${SIG[rep]} ${nB}, donc aire de A ${SIG[rep]} aire de B.`, sol: null, msgs: SIG.map((x, i) => (i === rep ? null : uA === uB ? `Calcule les deux aires : A = ${nA} ${uA} et B = ${nB} ${uB}, puis compare ces nombres.` : i === naif ? `Tu as comparé ${nA} et ${nB} sans regarder les unités : ${uA} et ${uB}. Convertis d’abord.` : `Exprime d’abord les deux aires dans la même unité : aire de A = ${ecrire(aComp)} ${uB}.`)) },
      { id: 'a', type: 'nombre', ligne: true, label: 'Aire de A =', u: versA, rep: ecrire(aConv), why: `Je compte les carreaux de A : ${nA} ${uA}. Entre deux unités d’aire voisines, je multiplie ou je divise par 100 : ${nA} ${ecart(uA, versA) > 0 ? '×' : '÷'} ${puissance(ecart(uA, versA))} = ${ecrire(aConv)}. Aire de A = ${ecrire(aConv)} ${versA}.`, sol: { t: 'tableau', famille: 'aire', nombre: String(nA), u: uA, vers: versA, etape: 'fin' }, pieges: [[ecrire(D(nA)), `C’est l’aire en ${uA}. Convertis-la en ${versA}.`], [ecrire(convertir(D(nA), uA === 'm²' ? 'm' : uA.replace('²', ''), versA.replace('²', ''))), `Entre deux unités d’aire voisines, on multiplie ou on divise par **100**, pas par 10.`]].filter(([v]) => !egal(lire(v), aConv)) },
      { id: 'b', type: 'nombre', ligne: true, label: 'Aire de B =', u: uB, rep: String(nB), why: `B est un rectangle : je multiplie la longueur par la largeur. ${L} × ${l} = ${nB}. Aire de B = ${nB} ${uB}.`, sol: null, pieges: [[String(L + l), 'Tu as additionné les côtés : l’aire, c’est longueur × largeur (le nombre de carreaux).'], [String(2 * (L + l)), 'Tu as calculé le périmètre. L’aire, c’est le nombre de carreaux.']].filter(([v]) => Number(v) !== nB) },
    ],
    indice: `Compte les carreaux de A ; pour B, multiplie la longueur par la largeur. Pour comparer, exprime les deux aires dans la même unité (1 ${'m²'} = 100 dm² ; 1 dm² = 100 cm²).`,
    etapes: [
      { titre: 'Je compte les carreaux de A', vues: [[{ t: 'quadrillage', lignes: A, numeros: true, px: 26 }, `Aire de A = ${nA} ${uA}`]] },
      { titre: 'Je calcule l’aire de B', vues: [[{ calc: [`${L} × ${l} = ${nB}`] }, `Aire de B = ${nB} ${uB}`]] },
      { titre: `J’exprime l’aire de A en ${versA}`, vues: [[{ calc: [`${nA} ${ecart(uA, versA) > 0 ? '×' : '÷'} ${puissance(ecart(uA, versA))} = ${ecrire(aConv)}`] }, { t: 'tableau', famille: 'aire', nombre: String(nA), u: uA, vers: versA, etape: 'fin' }, { rep: `Aire de A = ${ecrire(aConv)} ${versA}` }]] },
      { titre: 'Je compare dans la même unité', vues: [[uA !== uB ? `${nA} ${uA} = ${ecrire(aComp)} ${uB}` : 'Les deux aires sont dans la même unité.', { rep: `${ecrire(aComp)} ${uB} ${SIG[rep]} ${nB} ${uB} : Aire A ${SIG[rep]} Aire B` }]] },
    ],
    donnees: { type: 'aire-ab', A, uA, versA, B, uB },
  };
}

// ───── Aire et périmètre ─────
/** Aire (cm²) et périmètre (cm) d'une figure sur quadrillage. */
export function aireEtPerimetreEx(lignes) {
  const M = mesures(casesDe({ lignes })), bord = (() => { const C = casesDe({ lignes }); let n = 0; for (const c of C) { const [x, y] = c.split(',').map(Number); if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !C.has(`${x + a},${y + b}`))) n++; } return n; })();
  return {
    consigne: 'Calcule l’aire et le périmètre de la figure.', figs: [{ t: 'quadrillage', lignes, legende: '1 carreau = 1 cm²' }],
    champs: [
      { id: 'a', type: 'entier', ligne: true, label: 'Aire :', u: 'cm²', rep: M.aire, why: `L’aire, c’est le nombre de carreaux à l’intérieur de la figure : je les compte rangée par rangée. ${lignes.map((l) => [...l].filter((c) => c === '#').length).filter(Boolean).join(' + ')} = ${M.aire}. Aire = ${M.aire} cm².`, sol: { t: 'quadrillage', lignes, numeros: true, aire: true }, pieges: M.perimetre !== M.aire ? [[M.perimetre, 'Ce nombre est le périmètre (le contour). L’aire, ce sont les carreaux à l’intérieur.']] : [] },
      { id: 'p', type: 'entier', ligne: true, label: 'Périmètre :', u: 'cm', rep: M.perimetre, why: `Le périmètre, c’est la longueur du contour : je compte les côtés de carreaux sur le bord (chacun mesure 1 cm), sans oublier les décrochements. Périmètre = ${M.perimetre} cm.`, sol: { t: 'quadrillage', lignes, contour: true, marge: 1 }, pieges: [...(M.aire !== M.perimetre ? [[M.aire, 'Ce nombre est l’aire (les carreaux). Le périmètre, c’est la longueur du contour : compte les côtés de carreaux sur le bord.']] : []), ...(bord !== M.perimetre && bord !== M.aire ? [[bord, 'Tu as compté les carreaux du bord. Il faut compter les côtés du contour : un carreau dans un coin compte pour 2 côtés.']] : [])] },
    ],
    indice: 'Aire : je compte les carreaux à l’intérieur. Périmètre : je compte les côtés de carreaux sur le contour, sans oublier les décrochements.',
    etapes: [{ titre: 'Pour l’aire : je compte les carreaux', vues: [[{ t: 'quadrillage', lignes, numeros: true, aire: true }, { rep: `A = ${M.aire} cm²` }]] }, { titre: 'Pour le périmètre : je fais le tour du contour', vues: [[{ t: 'quadrillage', lignes, contour: true, marge: 1 }, { rep: `P = ${M.perimetre} cm` }]] }],
    donnees: { type: 'aire-perimetre', lignes },
  };
}
/** Comparer les aires et les périmètres de deux figures. */
export function comparerAPEx(A, B) {
  const a = mesures(casesDe({ lignes: A })), b = mesures(casesDe({ lignes: B })), ra = sg(a.aire - b.aire), rp = sg(a.perimetre - b.perimetre);
  const msg = (q, i, r) => (i === r ? null : q === 'a' ? `Compte les carreaux : A en a ${a.aire}, B en a ${b.aire}.` : `Compte les côtés du contour : A mesure ${a.perimetre} cm, B mesure ${b.perimetre} cm.${ra === 2 ? ' Même aire ne veut pas dire même périmètre !' : ''}`);
  return {
    consigne: 'Compare les aires, puis les périmètres des figures A et B, avec <, > ou =.', figs: [{ rang: [{ f: { t: 'quadrillage', lignes: A, px: 26 }, lab: 'Figure A' }, { f: { t: 'quadrillage', lignes: B, px: 26 }, lab: 'Figure B' }] }],
    champs: [{ id: 'a', type: 'choix', label: 'Aire de A … aire de B', opts: SIG, gros: true, rep: ra, msgs: SIG.map((x, i) => msg('a', i, ra)) }, { id: 'p', type: 'choix', label: 'Périmètre de A … périmètre de B', opts: SIG, gros: true, rep: rp, msgs: SIG.map((x, i) => msg('p', i, rp)) }],
    indice: 'Calcule d’abord l’aire et le périmètre de chaque figure. Deux figures de même aire peuvent avoir des périmètres différents.',
    etapes: [{ titre: 'Je calcule l’aire et le périmètre de A', vues: [[{ t: 'quadrillage', lignes: A, contour: true, marge: 1, px: 24 }, `A = ${a.aire} cm² ; P = ${a.perimetre} cm`]] }, { titre: 'Je calcule l’aire et le périmètre de B', vues: [[{ t: 'quadrillage', lignes: B, contour: true, marge: 1, px: 24 }, `A = ${b.aire} cm² ; P = ${b.perimetre} cm`]] }, { titre: 'Je compare', vues: [[{ rep: `Aire A ${SIG[ra]} Aire B | Périmètre A ${SIG[rp]} Périmètre B` }]] }],
    donnees: { type: 'comparer-ap', A, B },
  };
}
export { mesures, casesDe };
