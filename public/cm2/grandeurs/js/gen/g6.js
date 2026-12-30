// Chapitre 6 — Calculer des périmètres. Module : repasser sur le contour d'une figure sur quadrillage (M7). Figures dessinées en proportion des longueurs données (cas 19).
// Niveau 1 : triangles, carrés, rectangles, côtés entiers en cm. Niveau 2 : losanges, triangles isocèles ou équilatéraux, polygones réguliers,
// trapèzes, maisons ; demi-centimètres ; une longueur dans une autre unité. Niveau 3 : figures en L ; longueurs en m, dm, cm et mm mélangés ; résultat en dm ou en m.
import { perimetreEx } from '../gm/fabrique2.js';
import { rectangle, carre, triangle, polyRegulier, losange, enL } from '../rep/polygone.js';
import { ecrire, D, convertir, lire } from '../gm/dec.js';
import { ri, pick, jusqua, forme, empreinte } from './outils.js';
import { contourEx } from '../gm/fabrique3.js';
import { perimRegleEx } from '../gm/fabrique4.js';
import { trapeze } from '../rep/polygone.js';

/** Écrit une longueur (en mm) dans une unité ; null si l'écriture a plus de 2 décimales. */
const ecr = (mm, u) => { const x = convertir(D(mm), 'mm', u); return x.d > 2 ? null : ecrire(x); };
const FORMES = { 1: ['triangle', 'carre', 'rectangle', 'rectangle'], 2: ['losange', 'isocele', 'equilateral', 'regulier', 'trapeze', 'maison', 'rectangle', 'triangle'], 3: ['enL', 'enL', 'rectangle', 'trapeze', 'maison', 'triangle', 'regulier', 'carre'] };
const NOMS = { triangle: 'Un triangle', carre: 'Un carré', rectangle: 'Un rectangle', losange: 'Un losange', isocele: 'Un triangle isocèle', equilateral: 'Un triangle équilatéral', regulier: 'Un polygone régulier', trapeze: 'Un trapèze', maison: 'Un pentagone', enL: 'Un hexagone' };
export function gen6(r, niv, type = null) {
  // mesurer les côtés posés sur des règles, puis calculer le périmètre (module règle) : triangle, puis départs hors du 0, puis quadrilatères
  if (type === 'perim-regle' || (!type && r() < 0.15)) return jusqua(() => {
    const quad = niv === 3 && r() < 0.6, pas = niv === 1 ? 5 : 1, Lg = () => ri(r, 25 / pas, 90 / pas) * pas;
    let cotes, pts, nom;
    if (!quad) { cotes = [Lg(), Lg(), Lg()]; const [a, b, c] = cotes; if (a >= b + c - 8 || b >= a + c - 8 || c >= a + b - 8 || new Set(cotes).size < 2) return null; pts = triangle(a, b, c); nom = 'Ce triangle'; }
    else { const B = ri(r, 60, 90), u = ri(r, 4, 8) * 5, b = B - 3 * u / 5 * 3; if (b < 25 || !Number.isInteger(b)) return null; const h = 4 * u / 5 * 4 / 4; cotes = [B, Math.round(Math.hypot(B - b, h)), b, Math.round(h)]; pts = [[0, 0], [B, 0], [b, h], [0, h]]; if (cotes.some((x) => x < 20 || x > 90)) return null; nom = 'Ce quadrilatère'; void trapeze; }
    const departs = cotes.map(() => (niv === 1 ? 0 : niv === 2 ? ri(r, 1, 3) * 10 : ri(r, 3, 28)));
    return { ...perimRegleEx(nom, pts, cotes, departs), type: 'perim-regle', sig: `pr|${cotes.join(',')}|${departs.join(',')}` };
  });
  if (type === 'contour' || (!type && r() < 0.15)) { const L = forme(r, niv === 1 ? { W: ri(r, 2, 5), H: ri(r, 2, 4) } : { W: ri(r, 3, 6), H: ri(r, 3, 5), encoches: ri(r, 1, niv), bord: niv === 3 }); return { ...contourEx(L), type: 'contour', sig: `q|${empreinte(L)}` }; }
  return jusqua(() => {
    const f = type && FORMES[3].concat(FORMES[2]).includes(type) ? type : pick(r, FORMES[niv]), pas = niv === 1 ? 10 : niv === 2 ? 5 : 10, k = niv === 3 ? 4 : 1; // k : agrandissement au niveau 3 (dm et m)
    const L = (a, b) => ri(r, a / pas, b / pas) * pas * k; // longueur en mm
    let mm, pts, codes = null, droits = null, egal = {};
    if (f === 'triangle') { const a = L(30, 120), b = L(30, 120), c = L(30, 120); if (a >= b + c - 10 * k || b >= a + c - 10 * k || c >= a + b - 10 * k || new Set([a, b, c]).size < 3) return null; mm = [a, b, c]; pts = triangle(a, b, c); }
    else if (f === 'equilateral') { const a = L(25, 90); mm = [a, a, a]; pts = triangle(a, a, a); codes = [1, 1, 1]; egal = { 1: 0, 2: 0 }; }
    else if (f === 'isocele') { const a = L(20, 90), b = L(30, 110); if (b * 2 <= a + 10) return null; mm = [a, b, b]; pts = triangle(a, b, b); codes = [0, 1, 1]; egal = { 2: 1 }; }
    else if (f === 'carre') { const a = L(20, 90); mm = [a, a, a, a]; pts = carre(a); codes = [1, 1, 1, 1]; droits = [0, 1, 2, 3]; egal = { 1: 0, 2: 0, 3: 0 }; }
    else if (f === 'rectangle') { const a = L(40, 130), b = L(20, 80); if (a <= b) return null; mm = [a, b, a, b]; pts = rectangle(a, b); codes = [1, 2, 1, 2]; droits = [0, 1, 2, 3]; egal = { 2: 0, 3: 1 }; }
    else if (f === 'losange') { const a = L(25, 80); mm = [a, a, a, a]; pts = losange(a, ri(r, 55, 70)); codes = [1, 1, 1, 1]; egal = { 0: 1, 2: 1, 3: 1 }; }
    else if (f === 'regulier') { const n = pick(r, [5, 6]), a = L(20, 50); mm = Array(n).fill(a); pts = polyRegulier(n, a); codes = Array(n).fill(1); egal = Object.fromEntries(Array.from({ length: n - 1 }, (_, i) => [i + 1, 0])); }
    else if (f === 'trapeze') { const u = pick(r, [5, 10, 15, 20]) * k, B = L(60, 140), b = B - 3 * u; if (b < 20 * k) return null; mm = [B, 5 * u, b, 4 * u]; pts = [[0, 0], [B, 0], [b, 4 * u], [0, 4 * u]]; droits = [0, 3]; }
    else if (f === 'maison') { const u = pick(r, [5, 10, 15]) * k, w = L(20, 80); mm = [6 * u, w, 5 * u, 5 * u, w]; pts = [[0, 0], [6 * u, 0], [6 * u, w], [3 * u, w + 4 * u], [0, w]]; codes = [0, 2, 1, 1, 2]; droits = [0, 1]; egal = { 3: 2, 4: 1 }; }
    else { const Lg = L(50, 120), H = L(40, 100), ex = L(10, 60), ey = L(10, 60); if (ex >= Lg - 10 * k || ey >= H - 10 * k) return null; mm = [Lg - ex, H - ey, ex, ey, Lg, H]; pts = enL(Lg, H, ex, ey); droits = [0, 1, 3, 4, 5]; }
    // unités des cotes et unité demandée
    const vers = niv === 1 ? 'cm' : niv === 2 ? pick(r, ['cm', 'cm', 'mm']) : pick(r, ['cm', 'dm', 'm']);
    const unites = niv === 1 ? ['cm'] : niv === 2 ? ['cm', 'cm', 'cm', 'mm', 'dm'] : ['dm', 'cm', 'm', 'mm'];
    const cotes = mm.map((x, i) => (egal[i] !== undefined ? { egal: egal[i] } : (() => { const u = pick(r, unites), v = ecr(x, u); return v ? { v, u } : { v: ecr(x, 'mm'), u: 'mm' }; })()));
    if (niv > 1 && !cotes.some((c) => c.u && c.u !== vers)) { const i = cotes.findIndex((c) => c.u); const u = pick(r, unites.filter((x) => x !== vers)), v = ecr(mm[i], u); if (!v) return null; cotes[i] = { v, u }; }
    if (niv === 1 && cotes.some((c) => c.u && lire(c.v).d)) return null;
    const tot = mm.reduce((s, x) => s + x, 0); if (convertir(D(tot), 'mm', vers).d > 3) return null;
    const P = perimetreEx({ pts: pts.map(([x, y]) => [x / 10, y / 10]), cotes, codes, droits, vers, nom: NOMS[f], carre: f === 'carre', rect: f === 'rectangle' });
    return { ...P, type: f, sig: `p|${f}|${cotes.map((c) => (c.egal !== undefined ? `=${c.egal}` : `${c.v}${c.u}`)).join(',')}|${vers}` };
  });
}
