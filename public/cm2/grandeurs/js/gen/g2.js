// Chapitre 2 — Payer une même somme de différentes manières. Types : décomposer, somme montrée, première manière (nombre minimal),
// échanger, pièce manquante, deux façons (choix), deux façons sur le cahier (auto-évaluées) ; avec la caisse (module M2) : composer une somme, deux façons de payer.
// Niveau 1 : sommes < 5 €, multiples de 5 c. Niveau 2 : < 20 €. Niveau 3 : < 100 €, centimes quelconques (1 et 2 c).
import { decomposerEx, totalEx, minimumEx, remplacerEx, manqueEx, deuxFaconsEx, deuxFaconsCahierEx, deuxiemeFacon, ECHANGES } from '../gm/fabrique.js';
import { rendu, VALEURS } from '../gm/dec.js';
import { composerCaisseEx, deuxFaconsCaisseEx } from '../gm/fabrique3.js';
import { limiteeEx, renduSans } from '../gm/fabrique4.js';
import { ri, pick, melange, jusqua } from './outils.js';

const SOMME = { 1: () => [21, 99, 5], 2: () => [101, 1999, 1], 3: () => [1001, 9999, 1] };
function somme(r, niv) { const [a, b, p] = SOMME[niv](); const c = ri(r, a, b) * p; return niv === 2 ? c - (c % 5) || 105 : c; }
const PAIRES = VALEURS.flatMap((g) => VALEURS.filter((p) => p < g && g % p === 0 && g / p <= 10 && (g < 500 || p >= 100)).map((p) => [g, p]));
export function gen2(r, niv, type = null) {
  const t = type || pick(r, ['decomposer', 'total', 'minimum', 'remplacer', 'manque', 'deux', 'composer', 'deux-caisse', 'cahier', 'limitee']);
  const c = somme(r, niv);
  if (t === 'limitee') return jusqua(() => { // une ou deux valeurs de la façon habituelle sont épuisées (pas les pièces de 1 c et 2 c)
    const L = [...new Set(rendu(c))].filter((v) => v >= 5); if (!L.length) return null;
    const sans = melange(r, L).slice(0, niv === 3 ? 2 : 1).sort((a, b) => b - a); if (!renduSans(c, sans)) return null;
    return { ...limiteeEx(c, sans), type: t, sig: `li|${c}|${sans.join(',')}` };
  });
  if (t === 'decomposer') return { ...decomposerEx(c), type: t, sig: `d|${c}` };
  if (t === 'minimum') return { ...minimumEx(c), type: t, sig: `m|${c}` };
  if (t === 'composer') return { ...composerCaisseEx(c), type: t, sig: `k|${c}` };
  if (t === 'deux-caisse') return rendu(c).some((v) => ECHANGES[v]) ? { ...deuxFaconsCaisseEx(c), type: t, sig: `K|${c}` } : gen2(r, niv, 'composer');
  if (t === 'cahier') return { ...deuxFaconsCahierEx(c), type: t, sig: `h|${c}` };
  if (t === 'total') { const L = rendu(c), M = r() < 0.5 && L.some((v) => ECHANGES[v]) ? deuxiemeFacon(L).M : L; return { ...totalEx(melange(r, M)), type: t, sig: `t|${[...M].sort((a, b) => b - a).join('+')}` }; }
  if (t === 'remplacer') { const P = PAIRES.filter(([g]) => (niv === 1 ? g <= 200 : niv === 2 ? g <= 2000 : true)); const [g, p] = pick(r, P); return { ...remplacerEx(g, p), type: t, sig: `x|${g}|${p}` }; }
  if (t === 'manque') return jusqua(() => { const L = rendu(c); if (L.length < 3) return null; const k = ri(r, 0, L.length - 1), m = L[k], reste = L.filter((_, i) => i !== k); const autres = melange(r, VALEURS.filter((v) => v !== m && Math.abs(Math.log(v / m)) < 2.4)).slice(0, 3); if (autres.length < 3) return null; return { ...manqueEx(reste, m, autres), type: t, sig: `q|${L.join('+')}|${m}|${[...autres].sort((a, b) => a - b).join('/')}` }; }) || gen2(r, niv, 'minimum');
  // deux façons : B est une vraie deuxième façon, ou une façon fausse (un élément changé)
  return jusqua(() => {
    const A = rendu(c); if (!A.some((v) => ECHANGES[v])) return null; const { M } = deuxiemeFacon(A); let B = M;
    if (r() < 0.4) { const i = ri(r, 0, M.length - 1), w = pick(r, VALEURS.filter((v) => v !== M[i] && Math.abs(Math.log(v / M[i])) < 1.7)); if (!w) return null; B = M.map((v, k) => (k === i ? w : v)).sort((a, b) => b - a); }
    const [X, Y] = r() < 0.5 ? [A, B] : [B, A];
    return { ...deuxFaconsEx(c, X, Y), type: 'deux', sig: `f|${c}|${X.join('+')}|${Y.join('+')}` };
  }) || gen2(r, niv, 'decomposer');
}
