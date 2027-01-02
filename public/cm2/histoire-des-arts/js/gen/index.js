// Les exercices de S'entraîner : ceux écrits pour la semaine (oeuvres/xNN.js) et ceux fabriqués à partir du cartel et de la frise.
import { pick, shuffle, tokenize, esc, typo } from '../lib.js';
import { SEMAINES, LISTE, parId } from '../oeuvres/index.js';
import { PERIODES, periode } from '../oeuvres/liste.js';
import { oeuvreHtml, detailHtml, cartelCache, lignesCartel, nomsCartel, friseHtml } from '../hda/images.js';

const bloc = (html, cls = '') => `<div class="texte image docs ${cls}">${html}</div>`;
const MOT_ART = { peinture: 'une peinture', architecture: 'de l’architecture', sculpture: 'une sculpture', musique: 'de la musique', danse: 'de la danse', tapisserie: 'une tapisserie', estampe: 'une estampe', cinéma: 'un film' };
const INSTR = { oeuvre: 'Observe l’œuvre.', detail: 'Observe ce détail.', cartel: 'Lis le cartel.', frise: 'Lis la frise.', mots: 'Cherche le mot juste.', autres: 'Lis les cartels.' };
const PREMIER = { oeuvre: 'Je regarde toute l’œuvre, puis je cherche ce que demande la question.', detail: 'Je regarde le détail, puis je le cherche dans l’œuvre entière.', cartel: 'Je lis le cartel ligne par ligne.', frise: 'Je cherche l’œuvre de la semaine sur la frise.', mots: 'Je lis toute la question et je pense à l’œuvre.', autres: 'Je lis la technique et la date de chaque œuvre.' };

function choix(s, sorte, level, texte, tkey, q, ok, bad, why, plus = {}) {
  return { notion: s.id, level, kind: 'choice', key: `${s.id}|${sorte}|${level}|${tkey}|${q}`, tkey: `${s.id}|${tkey}`, band: sorte === 'oeuvre' || sorte === 'detail' ? 'oeuvre' : sorte === 'mots' ? 'mots' : 'cartel',
    instr: INSTR[sorte], texte, q, qPlain: q, stack: true, choices: [ok, ...bad], correct: [0], answerHtml: ok, hint: PREMIER[sorte],
    solution: [PREMIER[sorte], why, `Donc, la bonne réponse est : <b>${ok}</b>`], viz: [], src: '', ...plus };
}
/** Une œuvre d'un autre art ou d'une autre période, pour les réponses fausses (toujours les mêmes, pour une semaine donnée). */
const autres = (s, filtre, n = 3) => { const L = LISTE.filter((o) => o.id !== s.id && filtre(o)), k = s.n % Math.max(1, L.length); return [...L.slice(k), ...L.slice(0, k)].slice(0, n); };
const differents = (s, champ, n = 3) => { const vus = new Set([s[champ]]), out = []; for (const o of autres(s, () => true, 25)) if (!vus.has(o[champ]) && !/inconnu/i.test(o[champ])) { vus.add(o[champ]); out.push(o[champ]); } return out.slice(0, n); };
const petit = (L) => `<ul class="passages minis">${L.map((o, k) => `<li><span class="pl" aria-hidden="true">${'ABCD'[k]}</span><span><b>${esc(o.court)}</b><small>${esc(o.technique)} · ${esc(o.date)}</small></span></li>`).join('')}</ul>`;

function fabriques(s) {
  const E = [], C = bloc(cartelCache(s), 'uncartel'), F = bloc(friseHtml([s.id], s.id, { titre: false }), 'unefrise'), P = PERIODES.findIndex((p) => p.id === s.periode), nomP = periode(s.periode).nom;
  // Un cartel, trois faux : associer l'œuvre et son cartel
  const ligne = (o) => `${esc(o.court)}, ${esc(o.auteur)}`;
  E.push(choix(s, 'oeuvre', 1, s.devinette ? bloc(`<p class="devin">${esc(s.devinette)}</p>`) : bloc(oeuvreHtml(s)).replace(/<figcaption>.*?<\/figcaption>/, ''), 'associe', `Quel cartel va avec cette ${s.devinette ? 'description' : 'œuvre'} ?`, ligne(s), autres(s, (o) => o.art !== s.art && (s.art === 'musique' || o.art !== 'musique')).map(ligne), `On reconnaît ${s.court}.`));
  // Une erreur s'est glissée dans le cartel
  const { auteur, date, technique, lieu } = nomsCartel(s), noms = { auteur, date, technique, lieu };
  for (const [champ, nom] of Object.entries(noms)) {
    const faux = differents(s, champ, 1)[0], L = lignesCartel(s).map(([a, b]) => [a, a === nom ? faux : b]);
    E.push(choix(s, 'cartel', 3, bloc(cartelCache(s, L), 'uncartel'), `erreur-${champ}`, 'Une ligne de ce cartel est fausse. Laquelle ?', `${nom}`, Object.values(noms).filter((x) => x !== nom), `Il faut lire : ${esc(s[champ])}.`, { instr: 'Lis bien ce cartel. Il contient une erreur.', stack: true }));
  }
  // Classer par art
  E.push(choix(s, 'cartel', 1, C, 'cartel', 'De quel art s’agit-il ?', MOT_ART[s.art], Object.entries(MOT_ART).filter(([a]) => a !== s.art).slice(0, 3).map(([, m]) => m), `La technique est : ${esc(s.technique.toLowerCase())}.`));
  const meme = autres(s, (o) => o.art === s.art), diff = autres(s, (o) => o.art !== s.art, 20);
  meme.forEach((m, k) => { const L = [diff[k], m, diff[k + 4], diff[k + 8]].filter((x, i, a) => x && a.indexOf(x) === i); if (L.length === 4) E.push(choix(s, 'autres', 2, bloc(petit(L)), `art${k}`, `Quelle œuvre est aussi ${MOT_ART[s.art]}, comme ${s.court} ?`, esc(m.court), L.filter((x) => x !== m).map((x) => esc(x.court)), `Je lis la technique : « ${esc(m.technique)} ». C’est ${MOT_ART[m.art]}.`)); });
  const mp = autres(s, (o) => o.periode === s.periode), dp = autres(s, (o) => o.periode !== s.periode, 25);
  mp.forEach((m, k) => { const L = [m, dp[k], dp[k + 5], dp[k + 10]].filter(Boolean); if (L.length === 4) E.push(choix(s, 'autres', 3, bloc(petit(shuffle(() => ((k * 7 + 3) % 10) / 10, L))), `epoque${k}`, `Quelle œuvre est de la même période que ${s.court} ? Cette période va ${periode(s.periode).repere}.`, esc(m.court), L.slice(1).map((x) => esc(x.court)), `Je compare les dates. ${esc(m.court)} : ${esc(m.date.toLowerCase())}.`)); });
  // La frise
  const autreP = PERIODES.filter((p) => p.id !== s.periode).map((p) => p.nom);
  E.push(choix(s, 'frise', 1, F, 'frise', `Dans quelle période se trouve ${s.court} ?`, nomP, autreP.slice(0, 3), `L’étoile est dans la colonne « ${nomP} ».`));
  if (P > 0) E.push(choix(s, 'frise', 2, F, 'frise', 'Quelle période vient juste avant ?', PERIODES[P - 1].nom, PERIODES.filter((_, i) => i !== P - 1).slice(-3).map((p) => p.nom), 'Sur la frise, le temps va de gauche à droite. Juste avant, c’est la colonne de gauche.'));
  if (P < 4) E.push(choix(s, 'frise', 2, F, 'frise', 'Quelle période vient juste après ?', PERIODES[P + 1].nom, PERIODES.filter((_, i) => i !== P + 1).slice(0, 3).map((p) => p.nom), 'Sur la frise, le temps va de gauche à droite. Juste après, c’est la colonne de droite.'));
  E.push(choix(s, 'frise', 3, F, 'frise', 'Que veut dire « les périodes ne sont pas à l’échelle » ?', 'Elles ne durent pas le même temps.', ['Elles durent toutes cent ans.', 'Elles sont rangées au hasard.', 'Elles sont dessinées trop petites.'], 'Les colonnes ont la même largeur, mais la Préhistoire est beaucoup plus longue que les autres.'));
  // Ranger sur la frise
  const parP = PERIODES.map((p) => LISTE.filter((o) => o.periode === p.id));
  for (const [level, n] of [[1, 3], [2, 4], [3, 4]]) for (let k = 0; k < 3; k++) {
    const ps = PERIODES.map((_, i) => i).filter((i) => i !== P).slice(k % 2, k % 2 + n - 1), O = [parId[s.id], ...ps.map((i, j) => parP[i][(s.n + k + j) % parP[i].length])];
    const juste = [...O].sort((a, b) => a.an - b.an), melange = shuffle(() => ((k * 3 + level * 2 + 1) % 7) / 7, O), lettre = (o) => 'ABCD'[melange.indexOf(o)];
    if (melange.every((o, i) => o === juste[i])) melange.reverse();
    E.push({ notion: s.id, level, kind: 'order', key: `${s.id}|range|${level}|${k}`, tkey: `${s.id}|range${level}${k}`, band: 'cartel', instr: 'Range ces œuvres, de la plus ancienne à la plus récente.',
      texte: bloc(`<ul class="passages minis">${melange.map((o) => `<li><span class="pl" aria-hidden="true">${lettre(o)}</span><span><b>${esc(o.court)}</b><small>${esc(o.date)}${level < 3 ? ` · ${periode(o.periode).nom}` : ''}</small></span></li>`).join('')}</ul>`),
      q: '', qPlain: `Ranger : ${juste.map((o) => o.court).join(', ')}`, noun: 'œuvres', items: melange.map(lettre), order: juste.map(lettre), answerHtml: juste.map(lettre).join(' → '),
      hint: 'Commence par l’œuvre la plus ancienne. « Av. J.-C. » veut dire avant notre ère : c’est très ancien.', viz: [], src: '',
      solution: ['Je lis toutes les dates.', 'Je cherche la plus ancienne : la Préhistoire d’abord, puis les dates « av. J.-C. ».', `Je continue jusqu’à la plus récente : ${juste.map((o) => esc(o.court)).join(', puis ')}.`] });
  }
  return E;
}
function ecrits(s) {
  const T = { oeuvre: ['oeuvre', bloc(oeuvreHtml(s, { legende: false }))], cartel: ['cartel', bloc(cartelCache(s), 'uncartel')], mots: ['mots', ''] };
  const E = s.exercices.choix.map(([level, sup, q, ok, bad, why]) => { const d = sup.startsWith('d:') ? sup.slice(2) : null, [sorte, texte] = d ? ['detail', bloc(detailHtml(s, d), 'undetail')] : T[sup]; return choix(s, sorte, level, texte, sup, q, ok, bad, why); });
  for (const [level, instr, phrase, mots, quoi, why] of s.exercices.clics) {
    const toks = tokenize(typo(phrase)), correct = toks.map((t, k) => (mots.includes(t.w) ? k : -1)).filter((k) => k >= 0);
    E.push({ notion: s.id, level, kind: 'pick', key: `${s.id}|clic|${phrase}`, tkey: `${s.id}|clic|${phrase}`, band: 'mots', instr, q: '', qPlain: phrase, textInPick: true, pick: { mode: 'mots', toks, correct, quoi }, answerHtml: mots.join(', '), hint: why, viz: [], src: '', solution: ['Je lis la phrase en entier.', why, `Les mots à trouver : <b>${mots.join(', ')}</b>`] });
  }
  return E;
}
const POOLS = {};
export const poolOf = (id) => (POOLS[id] ??= SEMAINES[id] ? [...ecrits(SEMAINES[id]), ...fabriques(SEMAINES[id])] : []);
export const GENS = Object.fromEntries(Object.keys(SEMAINES).map((id) => [id, { all: () => poolOf(id) }]));

function fresh(e, rng) {
  if (e.kind !== 'choice') return e;
  const o = shuffle(rng, e.choices.map((_, i) => i));
  return { ...e, choices: o.map((i) => e.choices[i]), correct: [o.indexOf(0)] };
}
/** opts.len : ce que l'on travaille ('toutes' ou un de BANDS) ; opts.tkey : même support (plusieurs niveaux au tableau) ; opts.strict : rien plutôt qu'un autre support. */
export function makeExercise(id, level, rng = Math.random, { len = 'toutes', tkey = null, strict = false } = {}) {
  const all = poolOf(id), va = (e) => len === 'toutes' || e.band === len;
  let p = all.filter((e) => e.level === level && va(e) && (!tkey || e.tkey === tkey));
  if (!p.length && strict) return null;
  if (!p.length) p = all.filter((e) => e.level === level && va(e));
  if (!p.length) p = all.filter((e) => e.level === level);
  return fresh(pick(rng, p), rng);
}
/** Un support de la semaine qui a des questions pour le plus de niveaux possible. */
export function drawText(id, rng = Math.random, levels = [1, 2, 3], len = 'toutes') {
  const by = {};
  for (const e of poolOf(id)) if (len === 'toutes' || e.band === len) (by[e.tkey] ??= new Set()).add(e.level);
  const keys = Object.keys(by); if (!keys.length) return null;
  const score = (k) => levels.filter((l) => by[k].has(l)).length, best = Math.max(...keys.map(score));
  return pick(rng, keys.filter((k) => score(k) === best));
}
/** L'exemple guidé de la leçon : une question sur l'œuvre, résolue à voix haute. */
export function makeModel(id) {
  const s = SEMAINES[id], e = poolOf(id).find((x) => x.tkey === `${id}|oeuvre` && x.level === 2);
  return { ...e, solution: ['Je lis la question : je dois dire ce que je vois.', ...e.solution.slice(0, 2), `Je vérifie avec le cartel : ${esc(s.titre)}. Ma réponse : <b>${e.answerHtml}</b>`] };
}
export function makeSet(id, levels, rng = Math.random) {
  const out = [], seen = new Set(); let g = 0;
  while (out.length < levels.length && g++ < 400) { const ex = makeExercise(id, levels[out.length], rng); if (!seen.has(ex.key)) { seen.add(ex.key); out.push(ex); } }
  return out;
}
export const counts = (id, len = 'toutes') => [1, 2, 3].map((l) => poolOf(id).filter((e) => e.level === l && (len === 'toutes' || e.band === len)).length);

/** Vérifie une réponse. Renvoie { valid, ok, msg }. */
export function check(ex, r) {
  if (ex.kind === 'ecrit') return { valid: true, ok: r >= 2, stars: r };
  if (ex.kind === 'choice') return r === null || r === undefined ? { valid: false, ok: false, msg: 'Choisis une réponse.' } : { valid: true, ok: ex.correct.includes(r), msg: null };
  if (ex.kind === 'order') {
    const x = [...(r || [])], n = ex.order.length;
    if (x.length < n) return { valid: false, ok: false, msg: `Place les ${n} œuvres. Il en manque ${n - x.length}.` };
    const bon = x.filter((v, i) => v === ex.order[i]).length;
    return bon === n ? { valid: true, ok: true } : { valid: true, ok: false, msg: `${bon} œuvre${bon > 1 ? 's' : ''} sur ${n} à la bonne place. Cherche d’abord la plus ancienne.` };
  }
  const P = ex.pick, sel = [...new Set(r || [])], trop = sel.filter((k) => !P.correct.includes(k)), manque = P.correct.length - (sel.length - trop.length);
  if (!sel.length) return { valid: false, ok: false, msg: 'Clique sur les mots de la phrase.' };
  if (!trop.length && !manque) return { valid: true, ok: true };
  return { valid: true, ok: false, msg: trop.length ? `« ${P.toks[trop[0]].w} » n’est pas ${P.quoi}.` : `Il manque encore ${manque} mot${manque > 1 ? 's' : ''}.` };
}
