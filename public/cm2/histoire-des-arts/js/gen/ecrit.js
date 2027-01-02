// « J'écris » : je présente, je décris, je ressens. L'élève écrit dans son cahier, compare avec un exemple et se donne des étoiles.
import { esc, pick } from '../lib.js';
import { SEMAINES } from '../oeuvres/index.js';
import { oeuvreHtml, cartelCache } from '../hda/images.js';
const LABELS = ['Pour commencer', 'Pour enrichir', 'Pour aller plus loin'];
const GOALS = { 1: 'Objectif niveau 1 : une ou deux phrases (①).', 2: 'Objectif niveau 2 : quelques phrases (① et ②).', 3: 'Objectif niveau 3 : un texte complet (①, ② et ③).' };
export const TEXTES = {
  cahier: () => 'Écris dans ton cahier. Quand tu as fini, compare ton texte avec l’exemple.',
  bouton: () => 'J’ai fini : voir un exemple',
  demande: (t) => (t.avis ? 'Relis ton texte. Combien d’étoiles te donnes-tu ?' : 'Compare avec ton texte. Combien d’étoiles te donnes-tu ?'),
  mots: () => ({ 3: 'Bravo ! Ton texte est complet.', 2: 'Bien ! Tu peux ajouter une idée de l’exemple, avec tes mots.', 1: 'Relis l’exemple et les mots proposés, puis reprends ton texte.' }),
};
export const starsOf = (t) => (t.avis ? [[1, 'Je dis ce que je ressens.'], [2, 'Je dis ce que je ressens et j’explique pourquoi.'], [3, 'J’explique pourquoi et je donne un détail de l’œuvre.']] : [[1, 'J’ai écrit une idée de l’exemple.'], [2, 'J’ai écrit l’essentiel.'], [3, 'J’ai presque tout écrit, avec des mots précis.']]);
export const repTitle = (t) => (t.avis ? 'Un exemple (ton avis peut être différent)' : 'Un exemple');
export const repNote = () => 'C’est un avis parmi d’autres. Le tien est aussi intéressant, si tu l’expliques.';
export const parasHtml = (t, n = 3, target = 3) => `<ol class="ec-paras">${t.paras.slice(0, n).map((p, k) => `<li class="${k < target ? 'target' : 'extra'}"><b class="ec-n" aria-hidden="true">${'①②③'[k]}</b><span class="ec-lab">${LABELS[k]}</span><span class="ec-p">${esc(p)}</span></li>`).join('')}</ol>`;
export const ecritTasks = (id) => (SEMAINES[id]?.ecrire ?? []).map((t) => ({ ...t, notion: id }));
export function ecritExercise(t, level) {
  const s = SEMAINES[t.notion];
  return {
    notion: t.notion, level, kind: 'ecrit', ecrit: true, band: 'mots', key: `${t.notion}|ecrit|${t.id}|${level}`, tkey: `ecrit-${t.id}`, instr: `✍️ J’écris dans mon cahier. ${t.titre}`,
    texte: `<div class="texte image docs${t.id === 'presente' ? ' uncartel' : ''}">${t.id === 'presente' ? cartelCache(s) : oeuvreHtml(s, { legende: false })}</div>`,
    q: esc(t.q), qPlain: t.q, task: t, sf: { n: ['presente', 'decris', 'ressens'].indexOf(t.id) + 1, titre: t.titre }, goal: GOALS[level],
    aideHtml: `<p class="ec-rappel"><b>Méthode :</b> ${esc(t.rappel)}</p><p class="ec-mots"><b>Débuts de phrases :</b> ${t.debuts.map((a) => `<span>${esc(a)}</span>`).join(' ')}</p><p class="ec-mots"><b>Des mots :</b> ${t.aide.map((a) => `<span>${esc(a)}</span>`).join(' ')}</p>`,
    answerHtml: esc(t.paras.slice(0, level).join(' ')), hint: t.rappel, viz: [], src: '', solTitle: 'Un exemple', solution: [esc(t.rappel), ...t.paras.map((p, k) => `<b>${'①②③'[k]}</b> ${esc(p)}`)],
  };
}
export function ecritPick(id, level, rng = Math.random, seen = new Set()) {
  const L = ecritTasks(id); if (!L.length) return null;
  const neufs = L.filter((t) => ![...seen].some((k) => k.startsWith(`${id}|ecrit|${t.id}|`)));
  return neufs.length ? ecritExercise(pick(rng, neufs), level) : null;
}
