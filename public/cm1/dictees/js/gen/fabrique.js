// Fabrique les exercices d'une semaine à partir d'une banque de phrases (une ligne = un exercice), pour trois sortes de règles.
//   homophones(…) : a / à, et / est…   lettres(…) : s ou ss, g ou gu…   accords(…) : adjectifs et noms à accorder
// Chaque niveau alterne trois formes : choisir, écrire, trouver l'erreur.
import { lire, g, saisie, choix, faute, pick } from './outils.js';
const TROU = '<span class="blank" aria-label="mot manquant"></span>';
const maj = (modele, x) => (modele[0] !== modele[0].toLowerCase() ? x[0].toUpperCase() + x.slice(1) : x);
const parNiveau = (L) => { const n = {}; return L.map((l) => { n[l[0]] = (n[l[0]] ?? -1) + 1; return [...l, n[l[0]]]; }); };
function semaine(id, faire, L, modele) {
  const T = parNiveau(L).map((l, i) => [Number(l[0]), (r) => faire(l, l.at(-1), `${id}|${i}`, r)]);
  return { id, all: () => T.map(([, f]) => f(Math.random)), random: (level, rng) => pick(rng, T.filter(([n]) => n === level))[1](rng), model: modele };
}

/** Homophones. tests = { a: ['avait', 'verbe avoir'], à: [null, 'préposition'] } ; paire = { a: 'à', à: 'a' }. Banque : niveau | phrase avec un ou plusieurs *mots*. */
export function homophones(id, { formes, paire, dire, banque }) {
  const liste = formes.map(g).join(' ou ');
  const sol = (w) => [`<b>Je lis toute la phrase</b> et je repère le mot à choisir : ${liste}.`, `<b>Je fais le test :</b> ${dire(w, true)}`, `<b>J'écris</b> <b>${w}</b>.`, '<b>Je relis</b> la phrase : elle a un sens.'];
  const faire = ([lv, ph, k], _k, key, rng) => {
    const M = [...ph.matchAll(/\*([^*]+)\*/g)].map((m) => m[1]), w = M[0], base = { notion: id, level: Number(lv), hint: dire(w), solution: sol(w) };
    if (M.length > 1 || k % 3 === 2) {
      const faux = M.map((_, i) => (M.length === 1 ? true : k % 3 === 0 ? i === 0 : k % 3 === 1 ? i === M.length - 1 : true)); let i = -1;
      const p = ph.replace(/\*([^*]+)\*/g, (_, x) => { i++; return faux[i] ? `*${x}>${maj(x, paire[x.toLowerCase()])}*` : x; }), n = faux.filter(Boolean).length, F = M.filter((_, j) => faux[j]);
      return faute({ ...base, hint: `Fais le test sur chaque ${liste}.`, key: `${key}|faute`, instr: n > 1 ? `Trouve les ${n === 2 ? 'deux' : n} erreurs : ${liste} ?` : `Trouve l'erreur : ${liste} ?`, solution: [`<b>Je repère</b> tous les ${liste}.`, `<b>Je fais le test :</b> ${[...new Set(F)].map((x) => dire(x, true)).join(' ')}`, `<b>Je corrige.</b>`, '<b>Je relis</b> la phrase.'] }, p);
    }
    if (k % 3 === 1) return saisie({ ...base, long: true, key: `${key}|ecrire`, instr: `Écris ${liste}.`, q: `<span class="phrase">${ph.replace(/\*[^*]+\*/, TROU)}</span>`, qPlain: ph.replace(/\*[^*]+\*/, '…'), answer: w, traps: [{ f: paire[w.toLowerCase()], msg: dire(w) }] });
    return choix({ ...base, key: `${key}|choix`, instr: `${formes.map((x) => x).join(' ou ')} ?` }, ph, [[maj(w, paire[w.toLowerCase()]), dire(w)]], rng);
  };
  const m = lire(banque)[0];
  return semaine(id, faire, lire(banque), () => faire(['1', m[1], 1], 1, `${id}|modele`, Math.random));
}

/** Où est le trou : l'endroit où l'écriture fausse diffère. */
const place = (w, ko, l) => { for (let i = 0; i + l.length <= w.length; i++) if (w.startsWith(l, i) && ko.startsWith(w.slice(0, i)) && ko.endsWith(w.slice(i + l.length)) && ko.length >= w.length - l.length && ko !== w) return i; return Math.max(0, w.indexOf(l, 1)); };
/** Lettres. Banque : niveau | phrase avec le *mot* | écriture fausse | lettres à écrire (le trou) | explication. */
export function lettres(id, { question, methode, banque, etapes }) {
  const faire = ([lv, ph, ko, let_, why], k, key, rng) => {
    const w = ph.match(/\*([^*]+)\*/)[1], i = place(w, ko, let_), base = { notion: id, level: Number(lv), hint: methode[1], solution: etapes ? etapes(w, why) : [`<b>Je dis le mot</b> et j'écoute le son : ${g(w)}.`, `<b>Je regarde les lettres autour :</b> ${methode[0]}`, `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis</b> à voix haute pour vérifier.'] };
    if (k % 3 === 0) return choix({ ...base, key: `${key}|choix`, instr: 'Quelle est la bonne écriture ?' }, ph, [[ko, why]], rng);
    if (k % 3 === 1) return saisie({ ...base, long: true, key: `${key}|lettres`, instr: question, q: `<span class="phrase">${ph.replace(/\*[^*]+\*/, `<b>${w.slice(0, i)}${TROU}${w.slice(i + let_.length)}</b>`)}</span>`, qPlain: ph.replace(/\*[^*]+\*/, `${w.slice(0, i)}…${w.slice(i + let_.length)}`), answer: let_, accepted: [let_, w], answerHtml: `<b>${let_}</b> → ${w}`, inputHint: 'lettres', traps: [{ f: ko, msg: why }], fallback: why });
    return faute({ ...base, key: `${key}|faute`, instr: 'Trouve le mot mal écrit.' }, ph.replace(/\*[^*]+\*/, `*${w}>${ko}*`));
  };
  const L = lire(banque);
  return semaine(id, faire, L, () => faire(L[1], 1, `${id}|modele`, Math.random));
}

const GN = { ms: 'masculin singulier', fs: 'féminin singulier', mp: 'masculin pluriel', fp: 'féminin pluriel' };
/** Les quatre formes d'un adjectif : « grand,grande ». */
export const formesDe = (a) => { const [m, f] = a.split(','), pl = (x) => (/[sx]$/.test(x) ? x : /eau$/.test(x) ? `${x}x` : `${x}s`); return { ms: m, fs: f, mp: pl(m), fp: pl(f) }; };
/** Accords. Banque : niveau | phrase avec l'*adjectif* | le nom | genre et nombre (ms, fs, mp, fp) | masculin,féminin. */
export function accords(id, banque) {
  const faire = ([lv, ph, nom, gn, adj], k, key, rng) => {
    const F = formesDe(adj), w = ph.match(/\*([^*]+)\*/)[1], autres = [...new Set(Object.values(F))].filter((x) => x !== w.toLowerCase()).map((x) => maj(w, x)), dit = `${g(nom)} est au ${GN[gn]}`;
    const why = (x) => { const c = Object.keys(F).find((y) => F[y] === x.toLowerCase()); return `${dit} ; ${g(x)} est au ${GN[c]}.`; };
    const base = { notion: id, level: Number(lv), hint: `De quel nom parle-t-on ? Ici : ${g(nom)}.`, solution: [`<b>Je cherche le nom</b> que l'adjectif précise : ${g(nom)}.`, `<b>Je trouve son genre et son nombre :</b> ${GN[gn]}.`, `<b>J'accorde l'adjectif :</b> <b>${w}</b>.`, '<b>Je relis</b> tout le groupe nominal.'] };
    if (k % 3 === 0 && autres.length > 1) return choix({ ...base, key: `${key}|choix`, instr: 'Quelle forme convient ?' }, ph, autres.slice(0, 3).map((x) => [x, why(x)]), rng);
    if (k % 3 === 2 && autres.length) { const x = autres[k % autres.length]; return faute({ ...base, key: `${key}|faute`, instr: "Trouve l'adjectif mal accordé." }, ph.replace(/\*[^*]+\*/, `*${w}>${x}*`)); }
    return saisie({ ...base, long: true, key: `${key}|ecrire`, instr: "Accorde l'adjectif entre parenthèses.", q: `<span class="phrase">${ph.replace(/\*[^*]+\*/, `${TROU} (${F.ms})`)}</span>`, qPlain: ph.replace(/\*[^*]+\*/, `… (${F.ms})`), answer: w, traps: autres.map((x) => ({ f: x, msg: why(x) })), fallback: `${dit} : accorde l'adjectif.` });
  };
  const L = lire(banque);
  return semaine(id, faire, L, () => faire(L[1], 1, `${id}|modele`, Math.random));
}

/** Transformer un nom (pluriel, féminin). Banque : niveau | phrase avec le *mot* | mot de départ | formes fausses séparées par des virgules | explication. */
export function transformer(id, { consigne, quoi, but, erreur, methode, banque, etapes }) {
  const faire = ([lv, ph, depart, faux, why], k, key, rng) => {
    const w = ph.match(/\*([^*]+)\*/)[1], F = faux.split(',').map((x) => maj(w, x.trim()));
    const base = { notion: id, level: Number(lv), hint: `Pars de ${g(depart)}. ${methode}`, solution: etapes ? etapes(w, why, depart) : [`<b>Je pars du mot</b> ${g(depart)}.`, `<b>Je regarde sa fin :</b> ${methode}`, `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis</b> tout le groupe de mots.'] };
    if (k % 3 === 0) return choix({ ...base, key: `${key}|choix`, instr: `Quel est le ${but} de ${g(depart)} ?` }, ph, F.map((x) => [x, why]), rng);
    if (k % 3 === 1) return saisie({ ...base, long: true, key: `${key}|ecrire`, instr: consigne, q: `<span class="phrase">${ph.replace(/\*[^*]+\*/, `${TROU} (${depart})`)}</span>`, qPlain: ph.replace(/\*[^*]+\*/, `… (${depart})`), answer: w, accepted: [...new Set([w, w.replace(/î/g, 'i').replace(/û/g, 'u').replace('guë', 'güe')])], traps: [...F, ...(F.includes(depart) || depart === w ? [] : [depart])].map((f) => ({ f, msg: f === depart ? `C'est encore le ${quoi} : ${why}` : why })), fallback: why });
    return faute({ ...base, key: `${key}|faute`, instr: erreur }, ph.replace(/\*[^*]+\*/, `*${w}>${F[0]}*`));
  };
  const L = lire(banque);
  return semaine(id, faire, L, () => faire(L[1], 1, `${id}|modele`, Math.random));
}
