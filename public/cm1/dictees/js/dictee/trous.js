// Dictée à trous : quels mots enlever, et avec quelle aide. Sert à l'élève (vendredi) et à l'enseignante (fiches, tableau).
import { phrases, motsDe } from '../semaines/index.js';
import { HOMO } from './correction.js';
import { shuffle } from '../lib.js';
export const QUOI = [['regle', 'Les mots de la règle'], ['lundi', 'Les mots du lundi'], ['fins', 'Les terminaisons'], ['homo', 'Les homophones'], ['clic', 'Je clique sur les mots']];
export const AIDES = [['aucune', 'Aucune'], ['initiale', 'La première lettre'], ['deux', 'Deux choix'], ['liste', 'La liste des mots']];
const PAIRE = { a: 'à', à: 'a', et: 'est', est: 'et', on: 'ont', ont: 'on', son: 'sont', sont: 'son', ou: 'où', où: 'ou', ce: 'se', se: 'ce', ces: 'ses', ses: 'ces', la: 'là' };
/** Le texte découpé : { t, mot, av (ce qui précède), couleur, note, k }. Les majuscules et les signes sont gardés. */
export function jetons(s, jour, couleur) {
  const out = [];
  for (const p of phrases(s, jour, couleur)) {
    let fin = 0;
    for (const m of p.texte.matchAll(/aujourd'hui|[A-Za-zÀ-ÖØ-öø-ÿœŒ0-9]+(?:-[A-Za-zÀ-ÖØ-öø-ÿœŒ0-9]+)*'?|[.,;:!?…«»()]/gi)) {
      const t = m[0], mot = !/^[.,;:!?…«»()]/.test(t), bas = t.toLowerCase().replace(/'$/, '');
      out.push({ t, mot, av: p.texte.slice(fin, m.index), couleur: p.couleur, note: s.notes[t] ?? s.notes[bas] ?? {}, k: out.length, debut: !fin }); fin = m.index + t.length;
    }
  }
  return out;
}
/** Assemble le texte : une apostrophe ou un signe reste toujours collé à son mot, même en fin de ligne. */
export function assembler(L, f) {
  let h = '';
  for (let i = 0; i < L.length; i++) {
    let bloc = f(L[i], i), n = 1;
    while (i + n < L.length && !L[i + n].av && !L[i + n].debut) { bloc += f(L[i + n], i + n); n++; }
    h += (i ? ' ' : '') + (n > 1 ? `<span class="nw">${bloc}</span>` : bloc); i += n - 1;
  }
  return h;
}
const finDe = (j) => { const w = j.t; if (j.note.v) return w.match(/(ent|es|e|ons|ez|ait|aient|t|s)$/)?.[0] ?? ''; if (j.note.n === 's') return w.match(/(aux|s|x)$/)?.[0] ?? ''; return ''; };
export function possibles(J, s, quoi) {
  if (quoi === 'clic') return [];
  const lemmes = motsDe(s, 3).map((x) => x.m.replace(/^(le|la|les|un|une|des|se) |^(l|s)'/, ''));
  const deLundi = (w) => lemmes.some((l) => { const r = l.replace(/(er|ir)$/, ''); return w === l || w === `${l}s` || w === `${l}x` || (r !== l && r.length > 3 && w.startsWith(r)); });
  return J.filter((j) => j.mot && !j.note.propre && (quoi === 'regle' ? j.note.regle : quoi === 'lundi' ? deLundi(j.t.toLowerCase()) : quoi === 'fins' ? finDe(j).length : PAIRE[j.t.toLowerCase()] || (HOMO.some((h) => h.includes(j.t.toLowerCase())) && !/^(du|des|au|aux|les?)$/i.test(j.t)))).map((j) => j.k);
}
/** Choisit les trous : au plus n, répartis au hasard. */
export const tirer = (J, s, quoi, n, rng = Math.random) => shuffle(rng, possibles(J, s, quoi)).slice(0, n).sort((a, b) => a - b);
/** Ce qui est écrit et ce qui manque : { avant, reponse, choix }. */
export function trou(j, quoi, aide, rng = Math.random) {
  const f = quoi === 'fins' ? finDe(j) : '', rep = f || j.t, debut = f ? j.t.slice(0, -f.length) : '';
  const faux = PAIRE[j.t.toLowerCase()] ?? j.note.faux?.find((x) => x !== j.t.toLowerCase()) ?? (/s$/.test(j.t) ? j.t.slice(0, -1) : `${j.t}s`);
  const init = aide === 'initiale' && !f && j.t.length > 2; // la première lettre de « a » donnerait la réponse
  const maj = (x) => (j.t[0] !== j.t[0].toLowerCase() ? x[0].toUpperCase() + x.slice(1) : x);
  return { avant: debut || (init ? j.t[0] : ''), reponse: init ? j.t.slice(1) : rep, mot: j.t, choix: aide === 'deux' ? shuffle(rng, [j.t, maj(faux)]) : null };
}
