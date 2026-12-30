// Chapitre 1 — Rendre la monnaie. Types : monnaie à rendre (écrite, ou posée dans la caisse : module M2), compléments (sauts), euros et centimes, centimes.
// Niveau 1 : prix < 5 €, multiples de 5 c, on verse 1, 2 ou 5 €. Niveau 2 : prix < 20 €, on verse 10 ou 20 €. Niveau 3 : prix < 100 €, centimes quelconques, on verse 20, 50 ou 100 €.
import { rendreEx, complementEx, eurosCentimesEx, centimesEx } from '../gm/fabrique.js';
import { rendreCaisseEx } from '../gm/fabrique3.js';
import { moinsEx, panierEx, budgetEx } from '../gm/fabrique4.js';
import { ri, pick, jusqua } from './outils.js';
import { achatVrai } from './vraisemblable.js';

const PRIX = { 1: [5, 495, 5], 2: [105, 1995, 5], 3: [501, 9999, 1] };
const VERSE = { 1: [100, 200, 500], 2: [1000, 2000], 3: [2000, 5000, 10000] };
// l'objet d'abord, puis un prix vraisemblable pour lui (gen/vraisemblable.js), dans les bornes du niveau
function achat(r, niv) { return jusqua(() => { const [a, b, p] = PRIX[niv], A = achatVrai(r, a, b, p); if (!A) return null; const [o, prix] = A, V = VERSE[niv].filter((v) => v > prix); if (!V.length) return null; return [prix, V[0] === V.at(-1) ? V[0] : pick(r, V.slice(0, 2)), o]; }); }
export function gen1(r, niv, type = null) {
  const t = type || pick(r, ['rendre', 'rendre', 'caisse', 'complement', 'euros', niv === 1 ? 'centimes' : 'caisse', 'moins', ...(niv > 1 ? ['panier'] : []), ...(niv === 3 ? ['budget'] : [])]);
  if (t === 'moins') { const [p, v, o] = achat(r, niv); return { ...moinsEx(p, v, o), type: t, sig: `mo|${p}|${v}` }; }
  if (t === 'panier' || t === 'budget') return jusqua(() => { // deux ou trois articles différents, prix vraisemblables
    const n = niv === 3 ? 3 : 2, B = niv === 1 ? [5, 250, 5] : niv === 2 ? [50, 990, 5] : [100, 3000, 1], A = [];
    for (let k = 0; k < n; k++) { const x = achatVrai(r, ...B); if (!x || A.some(([o]) => o === x[0])) return null; A.push(x); }
    const tot = A.reduce((s, [, p]) => s + p, 0);
    if (t === 'panier') { const V = [500, 1000, 2000, 5000, 10000].filter((v) => v > tot); if (!V.length) return null; const v = V[0]; return { ...panierEx(A, v, niv === 3), type: t, sig: `pa|${A.flat().join('|')}|${v}` }; }
    const [qui, fem] = pick(r, [['Léa', true], ['Tom', false], ['Inès', true], ['Hugo', false], ['Zoé', true], ['Nathan', false]]), budget = Math.max(500, Math.round((tot + ri(r, -1200, 1200)) / 500) * 500);
    if (budget === tot) return null;
    return { ...budgetEx(qui, fem, budget, A), type: t, sig: `bu|${A.flat().join('|')}|${budget}` };
  });
  if (t === 'caisse') { const [p, v, o] = achat(r, niv); return { ...rendreCaisseEx(p, v, { objet: o }), type: t, sig: `k|${p}|${v}` }; }
  if (t === 'rendre') { const [p, v, o] = achat(r, niv); return { ...rendreEx(p, v, { objet: o }), type: 'rendre', sig: `r|${p}|${v}` }; }
  if (t === 'complement') { const [p, v] = achat(r, niv); return { ...complementEx(p, v), type: 'complement', sig: `s|${p}|${v}` }; }
  if (t === 'euros') { const c = niv === 1 ? ri(r, 21, 99) * 5 : niv === 2 ? ri(r, 101, 1999) : ri(r, 1001, 9999); return { ...eurosCentimesEx(c), type: 'euros', sig: `e|${c}` }; }
  const c = ri(r, 1, 19) * 5; return { ...centimesEx(c), type: 'centimes', sig: `c|${c}` };
}
