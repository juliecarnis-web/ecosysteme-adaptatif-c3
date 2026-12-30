// Chapitre 4 — Masses (de la t au mg). Types : estimer, convertir, comparer, peser avec la balance.
// Modules : tableau de conversion à remplir (M3) ; balance à équilibrer (M5), avec la boîte de masses de la classe (limitée) au niveau 2 ;
// problèmes : masses sur les deux plateaux (différence), peser puis écrire en kg, partage (n objets identiques).
// Balance : niveau 1 masses en g ; niveau 2 masses en g et kg, réponse en g ; niveau 3 réponse en kg.
import { convertirGen, comparerGen, estimerGen, tableauGen } from './mesures.js';
import { balanceModEx } from '../gm/fabrique3.js';
import { balanceEx } from '../gm/fabrique2.js';
import { ri, pick, jusqua } from './outils.js';
import { masseVraie, objetDeMasse, MASSES } from './vraisemblable.js';
import { boiteEx, deuxPlateauxEx, peserKgEx, partageEx } from '../gm/fabrique4.js';

const POIDS = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
export function gen4(r, niv, type = null) {
  const t = type || pick(r, ['estimer', 'convertir', 'tableau', 'comparer', 'comparer', 'balance', 'equilibrer', ...(niv > 1 ? ['boite', 'deux-plateaux'] : []), ...(niv === 3 ? ['peser-kg', 'partage'] : [])]);
  if (t === 'estimer') return estimerGen(r, 'masse', niv);
  if (t === 'convertir') return convertirGen(r, 'masse', niv);
  if (t === 'comparer') return comparerGen(r, 'masse', niv);
  if (t === 'tableau') return tableauGen(r, 'masse', niv);
  if (t === 'boite') { const [o, de, g] = niv === 1 ? masseVraie(r, 20, 190, 1) : masseVraie(r, 105, 1111, 1); return { ...boiteEx(o, de, g), type: t, sig: `bo|${o}|${g}` }; }
  if (t === 'peser-kg') { const [o, de, g] = masseVraie(r, 1001, 1999, 1); return { ...peserKgEx(o, de, g), type: t, sig: `pk|${o}|${g}` }; }
  if (t === 'deux-plateaux') return jusqua(() => {
    const [o, de, g] = niv === 2 ? masseVraie(r, 105, 600, 5) : masseVraie(r, 300, 1600, 1), G = [pick(r, niv === 2 ? [50, 100, 200] : [20, 50, 100, 200, 500])], tot = g + G[0];
    const Dr = []; let x = tot; for (const m of [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) while (x >= m) { Dr.push(m); x -= m; } if (Dr.length > 6) return null;
    return { ...deuxPlateauxEx(o, de, g, G, Dr, niv === 3 && r() < 0.5 && tot > 1000 ? 'kg' : 'g'), type: t, sig: `dp|${o}|${g}|${G.join('+')}` };
  });
  if (t === 'partage') return jusqua(() => {
    const [o, pl, sg] = pick(r, [['pomme', 'pommes', 'une pomme'], ['oeuf', 'œufs', 'un œuf'], ['chocolat', 'tablettes de chocolat', 'une tablette'], ['canette', 'canettes', 'une canette'], ['livre', 'livres', 'un livre'], ['verre', 'verres', 'un verre']]);
    const [, , a, b] = MASSES.find(([m]) => m === o), n = ri(r, 2, 6), u = ri(r, Math.ceil(a / 5), Math.floor(b / 5)) * 5, t2 = n * u;
    const M = []; let x = t2; for (const m of [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) while (x >= m) { M.push(m); x -= m; } if (M.length > 6) return null;
    return { ...partageEx(o, pl, sg, n, u, M), type: t, sig: `pt|${o}|${n}|${u}` };
  });
  if (t === 'equilibrer') { const [o, de, g] = niv === 1 ? masseVraie(r, 20, 190, 10) : niv === 2 ? masseVraie(r, 105, 495, 5) : masseVraie(r, 105, 1999, 1); return { ...balanceModEx(o, de, g), type: t, sig: `q|${o}|${g}` }; }
  return jusqua(() => {
    const P = niv === 1 ? POIDS.slice(1, 8) : POIDS, n = ri(r, 2, niv === 1 ? 3 : 5), M = Array.from({ length: n }, () => pick(r, P)).sort((a, b) => b - a);
    if (niv === 1 && M.some((x) => x >= 1000)) return null; if (niv === 3 && !M.some((x) => x >= 500)) return null;
    const O = objetDeMasse(r, M.reduce((s, x) => s + x, 0)); if (!O) return null; // un objet qui peut peser cette masse
    const [o, de] = O, vers = niv === 3 ? 'kg' : 'g';
    return { ...balanceEx(o, de, M, vers), type: 'balance', sig: `b|${M.join('+')}|${vers}` };
  });
}
