// Banque de QCM : 40 questions par chapitre (Réviser et En classe · QCM), dans l'ordre vocabulaire → ce que je dois savoir → méthode → exercices.
//   • vocabulaire, savoir et méthode : 20 questions rédigées d'après les fiches mémo (qcm-textes.js) ;
//   • exercices : 20 questions tirées des générateurs d'exercices (gen/), déjà vérifiés : les nombres et les dessins changent à chaque QCM.
//     La réponse du générateur devient la bonne proposition ; les trois autres sont des erreurs fréquentes (les pièges de l'exercice d'abord :
//     virgule déplacée d'un rang de trop, retenue oubliée, 1 h = 100 min…), et chacune est refusée par la correction de l'exercice (testé).
// Question : { kind, q, texte?, choix: [bonne, 3 distracteurs], why, fig?, sol? } ; une proposition est un texte ou une représentation { rep, alt }.
//   fig : dessins de l'énoncé (liste) ; sol : dessin montré avec « À retenir » ; P, c, vals : l'exercice d'origine, son champ et les valeurs que les tests recorrigent.
import { TEXTES, MOTS_CLES } from './qcm-textes.js';
import { generate } from '../gen/index.js';
import { rng, melange } from '../gen/outils.js';
import { lire, ecrire, D, fois10, plus, ecrireEuros, eurosEtCentimes, dureeTexte } from '../gm/dec.js';

export { MOTS_CLES };
export const KIND_LABEL = { vocab: 'Vocabulaire', savoir: 'Ce que je dois savoir', methode: 'Méthode', exos: 'Exercice' };

/** La bonne réponse, puis les 3 premiers distracteurs différents ; null si on n'en trouve pas trois. */
function quatre(bonne, L, cle = (x) => String(x)) {
  const vus = new Set([cle(bonne)]), out = [bonne];
  for (const x of L) { if (x === null || x === undefined) continue; const k = cle(x); if (!vus.has(k)) { vus.add(k); out.push(x); } if (out.length === 4) return out; }
  return null;
}
const unite = (c) => (c.u ? `\u00a0${c.u}` : '');
const PARTS = { h: 3600, min: 60, s: 1 };
const decoupe = (v, parts) => parts.map((p, k) => { const q = k === 0 ? Math.floor(v / PARTS[p]) : Math.floor((v % PARTS[parts[k - 1]]) / PARTS[p]); return String(q); });
const UNITES_EST = [['mm', 'cm', 'dm', 'm', 'km'], ['mg', 'g', 'kg', 't'], ['mL', 'cL', 'dL', 'L', 'hL']];

// ───── Un champ d'exercice → quatre propositions ─────
// Renvoie { choix, vals } (vals : ce que l'on donne à CHAMPS[c.type].verifier pour chaque proposition) ou null.
const CONV = {
  choix(P, c, r) {
    const ix = quatre(c.rep, melange(r, c.opts.map((_, i) => i).filter((i) => i !== c.rep)));
    if (ix) return { choix: ix.map((i) => c.opts[i]), vals: ix };
    // estimer : trois unités proposées par l'exercice ; la quatrième est une autre unité de la même grandeur
    const m = String(c.opts[c.rep]).match(/^(\S+) (\S+)$/), fam = m && UNITES_EST.find((F) => F.includes(m[2]));
    if (!fam || c.opts.length !== 3) return null;
    const autre = melange(r, fam.filter((u) => !c.opts.some((o) => o.endsWith(` ${u}`))))[0]; if (!autre) return null;
    const ordre = melange(r, [0, 1, 2].filter((i) => i !== c.rep));
    return { choix: [c.opts[c.rep], ...ordre.map((i) => c.opts[i]), `${m[1]} ${autre}`], vals: [c.rep, ...ordre, 99] };
  },
  entier(P, c, r) {
    const v = Number(String(c.rep).replace(/\s|\u202f|\u00a0/g, '')), pieges = (c.pieges || []).map(([x]) => Number(String(x).replace(/\s|\u202f|\u00a0/g, '')));
    const L = [...pieges, ...melange(r, [v + 1, v - 1, v + 2, v * 2, v + 10]), v - 2, v * 10, v + 4].filter((x) => Number.isInteger(x) && x >= 0 && x <= Math.max(100 * v, v + 100)); // pas de proposition absurde (38 880 000 h)
    const ch = quatre(v, L); return ch && { choix: ch.map((x) => `${ecrire(D(x))}${unite(c)}`), vals: ch.map(String) };
  },
  nombre(P, c, r) {
    const x = lire(c.rep); if (!x) return null;
    const pieges = (c.pieges || []).map(([v]) => lire(String(v))).filter(Boolean);
    const voisins = melange(r, [fois10(x, 1), fois10(x, -1), fois10(x, 2), fois10(x, -2)]), autres = [plus(x, D(1, Math.max(0, x.d))), plus(x, D(10 ** Math.max(0, -1), 0)), plus(x, D(2, 0))];
    const eur = c.u === '€', f = (y) => ecrire(y, eur ? { min: y.d > 0 || x.d > 0 ? 2 : 0 } : {}); // une somme d'argent s'écrit avec deux chiffres après la virgule (2,90 €)
    const L = [...pieges, ...voisins, ...autres].filter((y) => y && y.n > 0 && y.d <= (eur ? 2 : 4));
    const ch = quatre(x, L, (y) => ecrire(y)); return ch && { choix: ch.map((y) => `${f(y)}${unite(c)}`), vals: ch.map((y) => ecrire(y)) };
  },
  euros(P, c, r) {
    const v = c.rep, pieges = (c.pieges || []).map(([x]) => x);
    const L = [...pieges, ...melange(r, [v + 100, v - 100, v + 10, v - 10]), v + 1000, v + 5, v - 5].filter((x) => Number.isInteger(x) && x > 0);
    const ch = quatre(v, L); return ch && { choix: ch.map(eurosEtCentimes), vals: ch.map((x) => [String(Math.floor(x / 100)), String(x % 100)]) };
  },
  duree(P, c, r) {
    const v = c.rep, pas = PARTS[c.parts.at(-1)], pieges = (c.pieges || []).map(([x]) => x);
    const voisins = [v + 12 * 3600, v - 12 * 3600, v + 3600, v - 3600, v + 10 * pas, v - 10 * pas, v + 5 * pas, v - 5 * pas, v + 40 * 60];
    const L = [...pieges, ...melange(r, voisins)].filter((x) => Number.isInteger(x) && x >= 0 && x % pas === 0 && (c.parts[0] !== 'h' || x < 24 * 3600 || !/horloge|numerique|fin/.test(P.type)));
    const ch = quatre(v, L); return ch && { choix: ch.map((x) => dureeTexte(x, c.parts, { heure: /horloge|numerique|fin/.test(P.type) })), vals: ch.map((x) => decoupe(x, c.parts)) };
  },
};

// ───── Les 20 questions d'exercices de chaque chapitre ─────
// [type d'exercice, champ (id ou #rang), niveau, question (texte ou fonction, sinon la consigne)]
const QLONG = 'Quelle est la longueur de l’objet ?';
const PLAN = {
  0: [['convertir-x', 'r', 1], ['convertir-d', 'r', 1], ['estimer', 'r', 1], ['mesurer', 'cm', 1, QLONG], ['convertir-x', 'r', 2], ['convertir-d', 'r', 2], ['estimer', 'r', 2], ['mesurer', 'cm', 2, QLONG], ['convertir-x', 'r', 1], ['convertir-d', 'r', 2],
    ['convertir-x', 'r', 3], ['convertir-d', 'r', 3], ['estimer', 'r', 3], ['mesurer', 'cm', 3, QLONG], ['convertir-x', 'r', 2], ['convertir-d', 'r', 3], ['estimer', 'r', 1], ['convertir-x', 'r', 3], ['mesurer', 'mm', 2, 'Quelle est la longueur de l’objet en millimètres ?'], ['convertir-d', 'r', 1]],
  1: [['rendre', 'r', 1], ['euros', 'r', 1], ['centimes', 'r', 1], ['complement', 'r', 1, 'Quelle est la monnaie à rendre ?'], ['rendre', 'r', 2], ['euros', 'r', 2], ['complement', 'r', 2, 'Quelle est la monnaie à rendre ?'], ['rendre', 'r', 1], ['centimes', 'r', 1], ['rendre', 'r', 2],
    ['rendre', 'r', 3], ['euros', 'r', 3], ['complement', 'r', 3, 'Quelle est la monnaie à rendre ?'], ['rendre', 'r', 3], ['euros', 'r', 2], ['rendre', 'r', 2], ['complement', 'r', 1, 'Quelle est la monnaie à rendre ?'], ['rendre', 'r', 3], ['euros', 'r', 3], ['rendre', 'r', 1]],
  2: [['total', 'r', 1], ['remplacer', 'r', 1], ['manque', 'r', 1], ['minimum', 'r', 1], ['total', 'r', 2], ['remplacer', 'r', 2], ['manque', 'r', 2], ['minimum', 'r', 2], ['total', 'r', 1], ['manque', 'r', 1],
    ['total', 'r', 3], ['remplacer', 'r', 3], ['manque', 'r', 3], ['minimum', 'r', 3], ['total', 'r', 2], ['remplacer', 'r', 1], ['manque', 'r', 2], ['minimum', 'r', 2], ['total', 'r', 3], ['minimum', 'r', 3]],
  3: [['horloge', 'r', 1], ['conv', 'r', 1], ['choisir', 'r', 1], ['duree', 'r', 1], ['fin', 'r', 1], ['numerique', 'r', 2], ['horloge', 'r', 2], ['conv', 'r', 2], ['decimale', 'r', 2], ['duree', 'r', 2],
    ['fin', 'r', 2], ['numerique', 'r', 1], ['horloge', 'r', 3], ['conv', 'r', 3], ['decimale', 'r', 3], ['duree', 'r', 3], ['fin', 'r', 3], ['numerique', 'r', 3], ['conv', 'r', 1], ['choisir', 'r', 2]],
  4: [['convertir-x', 'r', 1], ['convertir-d', 'r', 2], ['estimer', 'r', 1], ['balance', 'r', 1], ['convertir-x', 'r', 2], ['convertir-d', 'r', 2], ['estimer', 'r', 2], ['balance', 'r', 2], ['convertir-x', 'r', 1], ['balance', 'r', 1],
    ['convertir-x', 'r', 3], ['convertir-d', 'r', 3], ['estimer', 'r', 3], ['balance', 'r', 3], ['convertir-d', 'r', 2], ['convertir-x', 'r', 2], ['estimer', 'r', 1], ['balance', 'r', 3], ['convertir-d', 'r', 3], ['convertir-x', 'r', 3]],
  5: [['convertir-x', 'r', 1], ['convertir-d', 'r', 1], ['estimer', 'r', 1], ['recipient', 'r', 1], ['convertir-x', 'r', 2], ['convertir-d', 'r', 2], ['estimer', 'r', 2], ['recipient', 'r', 2], ['convertir-x', 'r', 1], ['recipient', 'r', 1],
    ['convertir-x', 'r', 3], ['convertir-d', 'r', 3], ['estimer', 'r', 3], ['recipient', 'r', 3], ['convertir-d', 'r', 2], ['convertir-x', 'r', 2], ['estimer', 'r', 1], ['recipient', 'r', 2], ['convertir-d', 'r', 3], ['recipient', 'r', 3]],
  6: [['rectangle', 'r', 1], ['carre', 'r', 1], ['triangle', 'r', 1], ['rectangle', 'r', 1], ['losange', 'r', 2], ['isocele', 'r', 2], ['equilateral', 'r', 2], ['regulier', 'r', 2], ['trapeze', 'r', 2], ['maison', 'r', 2],
    ['enL', 'r', 2], ['rectangle', 'r', 2], ['carre', 'r', 2], ['enL', 'r', 3], ['rectangle', 'r', 3], ['carre', 'r', 3], ['triangle', 'r', 3], ['enL', 'r', 3], ['losange', 'r', 3], ['trapeze', 'r', 3]],
  7: [['comptage', 'r', 1], ['rect', 'r', 1], ['conv', 'r', 1], ['ab', 'b', 1, 'Quelle est l’aire de la figure B ?'], ['comptage', 'r', 2], ['rect', 'r', 2], ['conv', 'r', 2], ['ab', 'a', 2, (P, c) => `Quelle est l’aire de la figure A, en ${c.u} ?`], ['comptage', 'r', 1], ['rect', 'r', 1],
    ['comptage', 'r', 3], ['rect', 'r', 3], ['conv', 'r', 3], ['ab', 'b', 3, 'Quelle est l’aire de la figure B ?'], ['comptage', 'r', 2], ['conv', 'r', 1], ['rect', 'r', 2], ['ab', 'a', 1, (P, c) => `Quelle est l’aire de la figure A, en ${c.u} ?`], ['conv', 'r', 3], ['comptage', 'r', 3]],
  8: [['ap', 'a', 1, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 1, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 2, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 2, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 1, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 1, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 3, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 3, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 2, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 2, 'Quel est le périmètre de la figure ?'],
    ['ap', 'a', 3, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 3, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 1, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 2, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 2, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 3, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 3, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 1, 'Quel est le périmètre de la figure ?'], ['ap', 'a', 2, 'Quelle est l’aire de la figure ?'], ['ap', 'p', 3, 'Quel est le périmètre de la figure ?']],
};

/** Les 40 questions d'un chapitre : { n: '3.21', ch, kind, … } ; celles d'exercices viennent d'un générateur. */
export const QCM = Object.fromEntries(Object.keys(TEXTES).map((ch) => [ch, [...TEXTES[ch], ...PLAN[ch].map(([type, champ, niv, q]) => ({ kind: 'exos', gen: { type, champ, niv, q } }))].map((x, k) => ({ ...x, ch: Number(ch), n: `${ch}.${String(k + 1).padStart(2, '0')}` }))]));

/** Dernier dessin de la correction pas à pas (montré avec « À retenir »). */
function solution(P) {
  let s = null; const voir = (v) => { if (v && typeof v === 'object' && v.t) s = v; };
  for (const e of P.etapes || []) { for (const vue of e.vues || []) vue.forEach(voir); (e.fin || []).forEach(voir); }
  return s;
}
/** « À retenir » : l'indice de méthode, puis la phrase de la correction quand elle est courte. */
function retenir(P) {
  const e = P.etapes?.at(-1), vue = e && (e.fin || e.vues?.at(-1)) || [];
  const fin = (t) => (/[.!?:;…]\s*$/.test(t.replace(/\*\*$/, '')) ? t : `${t}.`); // chaque phrase finit par un point
  const T = vue.map((x) => (typeof x === 'string' ? x : x?.rep && typeof x.rep === 'string' ? x.rep : null)).filter(Boolean).map(fin).join(' ');
  return T && T.length <= 170 && !T.includes('\n') ? `${fin(P.indice)} ${T}` : fin(P.indice);
}
const champDe = (P, id) => (id[0] === '#' ? P.champs[Number(id.slice(1))] : P.champs.find((c) => c.id === id));
/** L'étiquette de la case, quand elle porte une donnée (« 46 kg = », « La hauteur d’une table : ») ; pas les étiquettes générales. */
const GENERAL = /^(\*\*)?(Ma réponse|Ta réponse|Réponse|Masse|Monnaie|Il manque|Contenance|P =|Aire|Périmètre|Il est|Elle|Il se|Le film|Durée|Mesure|Longueur|Il faut)/;
function question(P, c, q) {
  if (q) return typeof q === 'function' ? q(P, c) : q;
  const lab = (c.label || '').trim(); if (!lab || GENERAL.test(lab) || !(/\d|…|=$/.test(lab) || P.type === 'estimer')) return P.consigne;
  return `${P.consigne} **${lab.replace(/\s*:\s*$/, '').replace(/\s*=\s*$/, ' = …')}**`;
}

/** Question prête à afficher. graine : les mêmes nombres pour la même graine. */
export function buildQ(it, graine = 1) {
  if (!it.gen) return it;
  const { type, champ, niv, q } = it.gen, k0 = Math.imul(graine, 6007) + it.ch * 99991 + Number(it.n.split('.')[1]) * 1009;
  for (let k = 0; k < 600; k++) {
    const seed = (k0 + k * 7919) >>> 0, P = generate(it.ch, niv, seed, type.replace(/-(x|d)$/, '')); if (P.type !== type || P.trace) continue;
    const c = champDe(P, champ); if (!c || !CONV[c.type]) continue;
    const R = CONV[c.type](P, c, rng(seed ^ 0x5bd1e995)); if (!R) continue;
    const fig = P.figs?.length ? P.figs : null, sol = solution(P), meme = sol && (fig || []).some((f) => JSON.stringify(f) === JSON.stringify(sol) || f.t === sol.t); // le même dessin, complété : « À retenir » sans dessin
    return { ...it, q: question(P, c, q), texte: P.texte?.length ? P.texte : null, choix: R.choix, why: c.why || retenir(P), fig, sol: c.sol !== undefined ? c.sol : meme ? null : sol, P, c, vals: R.vals };
  }
  throw new Error(`QCM ${it.n} : aucun exercice « ${type} » utilisable`);
}
export const lettre = (i) => String.fromCharCode(65 + i);
