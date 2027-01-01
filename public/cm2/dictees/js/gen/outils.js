// Fabrique des exercices flash : trois formes, communes à toutes les semaines.
import { esc, shuffle, pick } from '../lib.js';
export const lire = (t) => t.trim().split('\n').filter(Boolean).map((l) => l.split('|').map((x) => x.trim()));
export const g = (s) => `« ${s} »`;
const trou = '<span class="blank" aria-label="mot manquant"></span>';
const base = (x) => ({ viz: [], ...x });
/** Écrire la réponse : avant … après. */
export const saisie = (x) => base({ kind: 'input', accepted: [x.answer], answerHtml: `<b>${esc(x.answer)}</b>`, okWords: [], traps: [], ...x });
/** Choisir la forme : phrase avec *forme juste*, et les autres formes [forme, pourquoi c'est faux]. */
export function choix(x, phrase, autres, rng) {
  const ok = phrase.match(/\*([^*]+)\*/)[1], opts = shuffle(rng, [{ t: ok }, ...autres.map(([t, why]) => ({ t, why }))]);
  return base({ kind: 'choice', long: true, q: `<span class="phrase">${esc(phrase).replace(/\*[^*]+\*/, trou)}</span>`, qPlain: phrase.replace(/\*[^*]+\*/, '…'), choices: opts.map((o) => esc(o.t)), correct: [opts.findIndex((o) => o.t === ok)], choiceMsgs: opts.map((o) => o.why ?? null), answerHtml: `<b>${esc(ok)}</b>`, ...x });
}
/** Trouver la ou les fautes : phrase avec *juste>faux*. */
export function faute(x, phrase, why) {
  const toks = [], correct = [], what = {}, justes = [];
  for (const m of phrase.matchAll(/(\s*)(?:\*([^>]+)>([^*]+)\*|([A-Za-zÀ-ÿœŒ0-9-]+'?)|([.,;:!?…]))/g)) {
    const [, sp, ok, ko, mot, sig] = m;
    if (ok) { correct.push(toks.length); justes.push([ok, ko]); }
    toks.push({ w: ko ?? mot ?? sig, word: !sig, sp: !!sp });
  }
  toks.forEach((t, k) => { if (t.word && !correct.includes(k)) what[k] = 'Ce mot est bien écrit.'; });
  const juste = phrase.replace(/\*([^>]+)>[^*]+\*/g, '<b>$1</b>');
  return base({ kind: 'pick', long: true, q: '', qPlain: phrase.replace(/\*[^>]+>([^*]+)\*/g, '$1'), pick: { toks, bold: [], correct, label: 'le mot mal écrit', what, mode: 'faute' }, answerHtml: juste, solution: x.solution ?? why, ...x });
}
export { pick };
