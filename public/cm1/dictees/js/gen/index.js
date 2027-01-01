// Registre des exercices du mardi (gen/nNN.js : random, model, all) et vérification des réponses.
import { norm, plain } from '../lib.js';
import * as n01 from './n01.js';
import * as n02 from './n02.js';
import * as n03 from './n03.js';
import * as n04 from './n04.js';
import * as n05 from './n05.js';
import * as n06 from './n06.js';
import * as n07 from './n07.js';
import * as n08 from './n08.js';
import * as n09 from './n09.js';
import * as n10 from './n10.js';
import * as n11 from './n11.js';
import * as n12 from './n12.js';
import * as n13 from './n13.js';
import * as n14 from './n14.js';
import * as n15 from './n15.js';
import * as n16 from './n16.js';
import * as n17 from './n17.js';
import * as n18 from './n18.js';
import * as n19 from './n19.js';
import * as n20 from './n20.js';
import * as n21 from './n21.js';
import * as n22 from './n22.js';
import * as n23 from './n23.js';
import * as n24 from './n24.js';
import * as n25 from './n25.js';
import * as n26 from './n26.js';
export const GENS = { '01': n01, '02': n02, '03': n03, '04': n04, '05': n05, '06': n06, '07': n07, '08': n08, '09': n09, '10': n10, '11': n11, '12': n12, '13': n13, '14': n14, '15': n15, '16': n16, '17': n17, '18': n18, '19': n19, '20': n20, '21': n21, '22': n22, '23': n23, '24': n24, '25': n25, '26': n26 };
export const makeExercise = (id, level, rng = Math.random) => GENS[id].random(level, rng);
export const makeModel = (id) => GENS[id].model();
export function makeSet(id, levels, rng = Math.random) {
  const out = [], vus = new Set();
  for (let k = 0; out.length < levels.length && k < 400; k++) { const ex = makeExercise(id, levels[out.length], rng); if (!vus.has(ex.key)) { vus.add(ex.key); out.push(ex); } }
  return out;
}
/** Renvoie { valid, ok, msg }. */
export function check(ex, response) {
  if (ex.kind === 'input') {
    let r = norm(response);
    if (!r) return { valid: false, ok: false, msg: 'Écris ta réponse dans la case.' };
    const mots = r.split(' '); while (mots.length > 1 && ex.okWords.includes(mots[0])) mots.shift(); r = mots.join(' ');
    if (ex.accepted.some((a) => norm(a) === r)) return { valid: true, ok: true };
    const t = ex.traps.find((x) => norm(x.f) === r);
    return { valid: true, ok: false, msg: t ? t.msg : ex.accepted.some((a) => plain(a) === plain(r)) ? 'Presque ! Regarde bien les accents.' : ex.fallback || null };
  }
  if (ex.kind === 'choice') return response == null ? { valid: false, ok: false, msg: 'Choisis une réponse.' } : { valid: true, ok: ex.correct.includes(response), msg: ex.correct.includes(response) ? null : ex.choiceMsgs?.[response] ?? null };
  const P = ex.pick, sel = [...new Set(response || [])];
  if (!sel.length) return { valid: false, ok: false, msg: 'Clique sur un mot de la phrase.' };
  const trop = sel.filter((k) => !P.correct.includes(k)), manque = P.correct.filter((k) => !sel.includes(k));
  if (!trop.length && !manque.length) return { valid: true, ok: true };
  return { valid: true, ok: false, msg: trop.length ? `« ${P.toks[trop[0]].w} » est bien écrit. Regarde les déterminants.` : `Il reste ${manque.length} mot${manque.length > 1 ? 's' : ''} mal écrit${manque.length > 1 ? 's' : ''}.` };
}
