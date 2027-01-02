// QCM de la leçon (Réviser, ardoise, fiches). Les questions sont dans oeuvres/qNN.js : [question, bonne réponse, [trois autres], « À retenir », regarder l'œuvre ?, semaine].
import { shuffle } from '../lib.js';
import { SEMAINES } from '../oeuvres/index.js';
import { oeuvreHtml } from '../hda/images.js';
export const QCM = Object.fromEntries(Object.values(SEMAINES).map((s) => [s.id, s.qcm.map((q) => (q[4] ? [...q, s.id] : q))]));
export const conceptTotal = (ids) => ids.reduce((a, id) => a + (QCM[id]?.length || 0), 0);
export function buildConcept(id, idx, rng = Math.random) {
  const [q, ok, bad, why, image] = QCM[id][idx], opts = shuffle(rng, [ok, ...bad]);
  return {
    notion: id, level: 0, concept: true, kind: 'choice', key: `qcm|${id}|${idx}`, instr: image ? 'Regarde l’œuvre et choisis la bonne réponse.' : 'Choisis la bonne réponse.', q, why, stack: true,
    ...(image ? { doc: true, texte: `<div class="texte image docs">${oeuvreHtml(SEMAINES[id], { legende: false })}</div>` } : {}),
    choices: opts, correct: [opts.indexOf(ok)], choiceMsgs: opts.map(() => null), answerHtml: ok, solution: [why], solTitle: 'À retenir', viz: [], hint: 'Relis la leçon : « Je retiens ».',
  };
}
/** Série de questions : semaines mélangées (ou l'une après l'autre), sans répétition, au plus `count`. */
export function buildConceptSet({ ids, count, spread = 'mix', rng = Math.random }) {
  const pools = ids.filter((id) => QCM[id]).map((id) => shuffle(rng, QCM[id].map((_, i) => [id, i]))), out = [];
  if (spread === 'block') { for (const p of pools) for (const x of p) if (out.length < count) out.push(buildConcept(...x, rng)); return out; }
  while (out.length < count && pools.some((p) => p.length)) for (const p of shuffle(rng, pools)) { if (out.length >= count) break; const x = p.pop(); if (x) out.push(buildConcept(...x, rng)); }
  return out;
}
