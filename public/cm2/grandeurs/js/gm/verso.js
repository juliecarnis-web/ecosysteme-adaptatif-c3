// Verso des BEX : la correction telle que l'élève l'écrit dans son cahier (même principe que Géométrie et Numération CM2). Titre rouge souligné
// « Grandeurs et mesures : {leçon} ({n°}) », puis les réponses en cursive bleue, posées sur les lignes du Seyès. Tout est en SVG (mm).
// On garde le plus grand agrandissement (×4 … ×1) qui tient ; ×1 = taille réelle du cahier, jamais en dessous.
import { SEY, ZOOMS, margeOf, seyesLines, mesure, r3 } from '../ateliers/seyes.js';
import { fig } from '../rep/index.js';

const BLUE = '#1d3fa6', RED = '#c62828', FS = 0.5, POSE = 0.2;
const SYM = {};
const FL = { '>': '→', '<': '←', '^': '↑', v: '↓' };
/** Texte du cahier : sans balises ; flèches et symboles en caractères ; ^ABC^ (nom d'angle) gardé pour le chapeau. */
export const net = (t) => String(t).replace(/\*\*|==/g, '').replace(/:(>|<|\^|v):/g, (m, f) => FL[f]).replace(/:([a-z]+):/g, (m, s) => SYM[s] || m).replace(/<[^>]+>/g, '');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FLECHE = { '→': 0, '↓': 90, '←': 180, '↑': -90 }; // les flèches sont dessinées (la cursive n'en a pas)

// ───── Ce que l'élève écrit ─────
const E = (c) => { const e = Math.floor(c / 100), r = c % 100; return `${e},${String(r).padStart(2, '0')}\u00a0€`; };
const EE = (c) => (c % 100 ? E(c) : `${c / 100}\u00a0€`), V = (v) => (v >= 100 ? `${v / 100}\u00a0€` : `${v}\u00a0c`);
// Espaces insécables dans une mesure (« 3 500 m », « 50 c ») : la ligne ne se coupe jamais au milieu.
const sans = (t) => String(t).replace(/\u202f/g, '\u00a0');
/** { lignes, figs } pour un exercice du manuel ; ch : numéro du chapitre. Une ligne qui commence par § continue la question précédente (retrait). */
export function cahier(ex, ch) {
  const it = ex.items;
  switch (ch) {
    // Ch. 0 : l'estimation recopiée, les conversions, les comparaisons écrites avec le signe.
    case 0: { const [a, b, c] = it.map((x) => x.P), ca = a.champs[0];
      return { figs: [], lignes: [`a) ${sans(ca.label)} ${ca.opts[ca.rep]}`, ...b.champs.map((x, k) => `${k ? '§' : 'b) '}${sans(x.label)} ${sans(x.rep)}\u00a0${x.u}`), ...c.champs.map((x, k) => `${k ? '§' : 'c) '}${sans(x.label).replace('…', x.opts[x.rep])}`)] }; }
    // Ch. 1 : la soustraction et la réponse en euros et en centimes (cas 76).
    case 1: return { figs: [], lignes: it[0].P.champs.map((x, k) => { const [p, d] = it[0].P.donnees.achats[k]; return `${'abcdef'[k]}) ${EE(d)} − ${E(p)} = ${sans(x.rep)}`; }) };
    // Ch. 2 : les deux façons, écrites comme des additions de pièces et de billets.
    case 2: return { figs: [], lignes: it.flatMap((x) => { const s = x.P.donnees.c; return x.P.trace.juste.filter((y) => y?.t === 'monnaie').map((y, k) => `${k ? '§' : `${x.lettre}) `}${EE(s)} = ${y.valeurs.map(V).join(' + ')}`); }) };
    // Ch. 3 : les heures lues, l'heure représentée (horloge dessinée), les durées converties comme la leçon (« 2 h 15 min = 2 × 60 + 15 = 135 min »).
    case 3: { const [a, b] = it.map((x) => x.P), h3 = a.champs[2].rep;
      return { figs: [{ S: { t: 'horloge', h: h3.h, m: h3.m, s: h3.s, sec: true }, lab: 'a)', mm: 40 }], cote: true,
        lignes: [`a) ${sans(a.champs[0].rep)}`, `§${sans(a.champs[1].rep)}`, `§${sans(a.champs[2].label).replace(/ :$/, '')} : l’horloge ci-contre.`, ...b.etapes.map((e, k) => `${k ? '§' : 'b) '}${sans(e.vues[0][0].calc[0])}`)] }; }
    // Ch. 4 et 5 : comme le chapitre 0.
    case 4: case 5: return cahier(ex, 0);
    // Ch. 6 : le calcul de chaque périmètre.
    case 6: return { figs: [], lignes: it.map((x) => `${x.lettre}) ${sans(x.P.champs[0].rep)}`) };
    // Ch. 7 : la comparaison, l'aire de A convertie, l'aire de B.
    case 7: { const P = it[0].P, [c, a, b] = P.champs; return { figs: [], lignes: [sans(c.label).replace('…', c.opts[c.rep]), `${sans(a.label)} ${sans(a.rep)}\u00a0${a.u}`, `${sans(b.label)} ${sans(b.rep)}`] }; }
    // Ch. 8 : aire et périmètre de A et de B, puis les deux comparaisons.
    case 8: { const C = Object.fromEntries(it[0].P.champs.map((x) => [x.id, x])), v = (k) => `${C[k].rep}\u00a0${C[k].u}`;
      return { figs: [], lignes: [`Figure A : aire = ${v('aa')} ; périmètre = ${v('pa')}`, `Figure B : aire = ${v('ab')} ; périmètre = ${v('pb')}`, `Aires : A ${C.ca.opts[C.ca.rep]} B`, `Périmètres : A ${C.cp.opts[C.cp.rep]} B`] }; }
    default: throw new Error(`verso : chapitre ${ch}`);
  }
}

// ───── Dessin ─────
const txt = (x, y, t, fs, c = BLUE, a = 'start', cls = '') => `<text${cls ? ` class="${cls}"` : ''} x="${r3(x)}" y="${r3(y)}" font-size="${r3(fs)}" fill="${c}" text-anchor="${a}">${esc(t)}</text>`;
const trait = (x1, y1, x2, y2, w, c) => `<line x1="${r3(x1)}" y1="${r3(y1)}" x2="${r3(x2)}" y2="${r3(y2)}" stroke="${c}" stroke-width="${r3(w)}" stroke-linecap="round"/>`;
/** Tableau tracé sur les carreaux : titres en rouge, réponses en bleu, chaque texte posé sur la ligne du bas de sa case. */
function tableau({ cols, rows }) {
  const W = cols.map((c, k) => Math.ceil(Math.max(mesure(c, FS * 0.8), ...rows.map((r) => mesure(net(String(r[k])).replace(/\^/g, ''), FS))) + 0.5)), w = W.reduce((a, b) => a + b, 0), h = rows.length + 1;
  return { w, h, souple: false, dessine(x, y, car, t) {
    let s = '', cx = x; const X = [x]; W.forEach((v) => { cx += v * car; X.push(cx); });
    for (const xx of X) s += trait(xx, y, xx, y + h * car, 0.3 * t, '#4a4a4a');
    for (let r = 0; r <= h; r++) s += trait(x, y + r * car, X.at(-1), y + r * car, (r < 2 || r === h ? 0.4 : 0.25) * t, '#4a4a4a');
    cols.forEach((c, k) => { s += txt(X[k] + car * 0.25, y + car - POSE, c, car * FS * 0.8, RED, 'start', 'bt'); });
    rows.forEach((r, i) => r.forEach((v, k) => { if (v === '') return; const l = couper(String(v), 99); s += ecrire(l[0], X[k] + car * 0.2, y + (i + 2) * car, car, t); }));
    return s;
  } };
}
/** Figure : largeur et hauteur en carreaux à ×1 (taille réelle), dessin calé sur les carreaux. */
function figure(f) {
  if (f.tab) return tableau(f.tab);
  const S = f.seyes ? { ...f.S, grille: false } : f.S, svg = fig(S), [, , vw, vh] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  let ap = null; try { ap = JSON.parse((svg.match(/data-ap='([^']+)'/) || [])[1] || 'null'); } catch { /* rien */ }
  const mm = ap?.k ? (vw / ap.k) * (f.S.grille || ap.u === 'carreau' ? 8 : 10) : (f.mm || 50), w = mm / 8, h = (w * vh) / vw, e = f.lab ? (f.seyes ? 1 : 1.2) : 0, p = f.papier ? 0.5 : 0;
  return { w: w + e + 2 * p, h: Math.ceil(h + 2 * p), souple: !f.seyes, dessine(x, y, car, t, k = 1) {
    const W = w * car * k, H = h * car * k, X = x + (e + p) * car, Y = y + p * car;
    const fond = f.papier ? `<rect x="${r3(X - p * car * 0.8)}" y="${r3(Y - p * car * 0.8)}" width="${r3(W + p * car * 1.6)}" height="${r3(H + p * car * 1.6)}" fill="#ffffff" stroke="#b8b8b8" stroke-width="${r3(0.25 * t)}"/>` : '';
    return `${f.lab ? txt(x + car * 0.1, y + car - POSE, f.lab, car * FS, BLUE, 'start', 'bl') : ''}${fond}${svg.replace(/<svg class="([^"]*)"[^>]*?viewBox/, `<svg class="bschema" x="${r3(X)}" y="${r3(Y)}" width="${r3(W)}" height="${r3(H)}" preserveAspectRatio="xMidYMin meet" viewBox`)}`;
  } };
}
/** Une ligne → lignes d'écriture qui tiennent en largeur. Les noms d'angles ^ABC^ portent un chapeau. */
function couper(t0, largeur) {
  let t = net(t0).replace(/([→←↑↓]) × (\d+)/g, '$1\u00a0×\u00a0$2'); const suite = t.startsWith('§'); t = suite ? t.slice(1) : t;
  const mots = t.split(' ').filter(Boolean).map((m) => ({ p: m.split(/(\^[A-Z]{3}\^|[→←↑↓])/).filter(Boolean).map((x) => { const a = x.match(/^\^([A-Z]{3})\^$/); return a ? { t: a[1], hat: true, w: mesure(a[1], FS) } : FLECHE[x] !== undefined ? { fl: FLECHE[x], w: 0.62 } : { t: x, w: mesure(x, FS) }; }) }));
  const esp = mesure(' ', FS) || 0.14, out = [{ p: [], x: suite ? 0.9 : 0 }]; let w = out[0].x;
  for (const m of mots) { const mw = m.p.reduce((a, q) => a + q.w, 0), e = out.at(-1).p.length ? esp : 0; if (out.at(-1).p.length && w + e + mw > largeur) { out.push({ p: [], x: 0.9 }); w = 0.9; } else if (e) { out.at(-1).p.push({ t: '\u00a0', w: e }); w += e; } /* espace insécable : SVG garderait sinon l'espace qui suit un nom d'angle */ out.at(-1).p.push(...m.p); w += mw; if (w > largeur) return null; }
  return out;
}
function ecrire(l, x0, yb, car, t) {
  let x = x0 + l.x * car, s = '', cur = '', cx = x; const vide = () => { if (cur.trim()) s += txt(cx, yb - POSE, cur, car * FS, BLUE, 'start', 'bl'); cur = ''; };
  for (const q of l.p) {
    if (q.fl !== undefined) { vide(); const cx2 = x + (q.w * car) / 2, cy = yb - car * 0.32, L = car * 0.24; s += `<path d="M${r3(-L)} 0H${r3(L)}M${r3(L * 0.35)} ${r3(-L * 0.55)}L${r3(L)} 0L${r3(L * 0.35)} ${r3(L * 0.55)}" transform="translate(${r3(cx2)} ${r3(cy)}) rotate(${q.fl})" fill="none" stroke="${BLUE}" stroke-width="${r3(0.3 * t)}" stroke-linecap="round" stroke-linejoin="round"/>`; x += q.w * car; cx = x; continue; }
    if (q.hat) { vide(); s += txt(x, yb - POSE, q.t, car * FS, BLUE, 'start', 'bl'); const a = x + car * 0.05, b = x + (q.w - 0.05) * car, h = yb - car * 0.62; s += `<path d="M${r3(a)} ${r3(h + car * 0.08)}Q${r3((a + b) / 2)} ${r3(h - car * 0.1)} ${r3(b)} ${r3(h + car * 0.08)}" fill="none" stroke="${BLUE}" stroke-width="${r3(0.25 * t)}"/>`; x += q.w * car; cx = x; }
    else { if (!cur) cx = x; cur += q.t; x += q.w * car; }
  }
  vide(); return s;
}
function placer(C, titre, z, { top, gap, cote }) {
  const car = SEY.big * z, x0 = margeOf(z), t = Math.min(z, 2.5), cols = Math.floor((SEY.w - x0 - car * 0.3) / car);
  const tl = couper(titre, cols - 0.4); if (!tl || tl.length > 2) return null;
  let body = `<g font-family="'Playwrite FR Moderne', cursive" font-weight="300">`;
  tl.forEach((l, k) => { const yb = (k + 1) * car, s = l.p.map((q) => q.t).join(''), len = l.p.reduce((a, q) => a + q.w, 0) * car, x = x0 + car * 0.2; body += txt(x, yb - POSE, s, car * FS, RED, 'start', 'bt') + trait(x, yb + car * 0.12, x + len, yb + car * 0.12, 0.3 * t, RED); });
  const y0 = tl.length + top - 1, figs = C.figs.map(figure), fw = figs.length ? Math.max(...figs.map((f) => f.w)) : 0; let k = 1;
  const dispo = cote ? Math.floor(Math.min(fw, cols * 0.55)) : cols - 0.2;
  if (fw > dispo) { if (!figs.every((f) => f.souple)) return null; k = dispo / fw; if (k < 0.5) return null; }
  const R = []; for (const f of figs) { const w = f.w * k, r = R.at(-1); if (r && !cote && r.w + 1 + w <= cols) { r.it.push({ f, x: Math.ceil(r.w + 1) }); r.w = Math.ceil(r.w + 1) + w; r.h = Math.max(r.h, Math.ceil(f.h * k)); } else R.push({ w, h: Math.ceil(f.h * k), it: [{ f, x: 0 }] }); }
  const hf = R.reduce((a, r) => a + r.h, 0) + Math.max(0, R.length - 1) * gap, xf = cote ? x0 + (cols - dispo) * car : x0, larg = cote && figs.length ? cols - dispo - 1 : cols - 0.4; if (larg < 8) return null;
  let y = y0; for (const r of R) { for (const { f, x } of r.it) body += f.dessine(xf + x * car, y * car, car, t, k); y += r.h + gap; }
  const bas = y0 + hf; let ly = cote || !figs.length ? y0 : bas + gap, der = ly;
  for (const ligne of C.lignes) { const c = couper(ligne, larg); if (!c) return null; for (const l of c) { der = ly + 1; body += ecrire(l, x0 + car * 0.2, (ly + 1) * car, car, t); ly += 1; } }
  if (Math.max(bas, der + 0.4) * car > SEY.h) return null; // (place pour les jambages de la dernière ligne)
  return { body: `${body}</g>` };
}
const ESSAIS = [false, true].map((cote) => ({ top: 2, gap: 1, cote })), SERRE = [false, true].map((cote) => ({ top: 1, gap: 0, cote }));
/** Verso complet : { svg, z, over }. */
export function verso(ex, ch, titre) {
  const C = cahier(ex, ch), page = (z, b) => `<svg class="bsvg" viewBox="0 0 ${SEY.w} ${SEY.h}" width="${SEY.w}mm" height="${SEY.h}mm" xmlns="http://www.w3.org/2000/svg">${seyesLines(z)}${b}</svg>`;
  for (const z of ZOOMS) for (const e of (z === 1 ? [...ESSAIS, ...SERRE] : ESSAIS).filter((e2) => !C.cote || e2.cote)) { const p = placer(C, titre, z, e); if (p) return { svg: page(z, p.body), z, over: false }; }
  return { svg: page(1, ''), z: 1, over: true };
}
