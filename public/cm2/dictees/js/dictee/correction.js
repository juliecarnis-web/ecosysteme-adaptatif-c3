// Correction d'une dictée : on aligne ce que l'élève a écrit sur le modèle (un mot oublié ou ajouté ne décale pas la suite),
// puis chaque erreur reçoit une lettre du code de Julie. Aucun affichage ici : ce fichier est testé tout seul (tests/correction.mjs).
export const CODE = {
  C: { nom: 'Conjugaison', conseil: 'Entoure la terminaison du verbe, trouve son sujet et vérifie l’accord.' },
  H: { nom: 'Homophone', conseil: 'Remplace le mot par un autre pour choisir la bonne écriture.' },
  A: { nom: 'Accord', conseil: 'Accorde le nom avec le déterminant ou l’adjectif avec le nom.' },
  M: { nom: 'Majuscule', conseil: 'Ajoute ou retire la majuscule.' },
  P: { nom: 'Ponctuation', conseil: 'Modifie ou ajoute le bon signe.' },
  I: { nom: 'Infinitif / participe passé', conseil: 'Remplace par un verbe du troisième groupe : vendre ou vendu ?' },
  O: { nom: 'Orthographe', conseil: 'Cherche dans ta liste de mots ou dans le dictionnaire.' },
  N: { nom: 'Néant', conseil: 'Ajoute le mot oublié.' },
  S: { nom: 'Son', conseil: 'Le mot écrit ne fait pas le bon son : relis-le à voix haute.' },
  '+': { nom: 'Mot en trop', conseil: 'Ce mot n’était pas dans la dictée.' }, // pas de lettre dans le code
};
export const HOMO = [['a', 'à', 'as'], ['et', 'est', 'es', 'ai'], ['on', 'ont', "on n'"], ['son', 'sont'], ['ou', 'où'], ['ce', 'se'], ['ces', 'ses', "c'est", "s'est", 'sait'], ['la', 'là', "l'a", 'las'], ['des', 'dès'], ['du', 'dû'], ['dans', "d'en", 'dent'], ['leur', 'leurs'], ['mais', 'mes', 'met', 'mets'], ['peu', 'peut', 'peux'], ['près', 'prêt'], ['tout', 'tous'], ['ma', "m'a"], ['ta', "t'a"], ['sa', 'ça', "s'a"], ['si', "s'y"], ['ni', "n'y"], ['quel', 'quelle', "qu'elle"], ['sans', "s'en", "c'en", 'cent'], ['aux', 'au', 'eau', 'haut']];
// Orthographe rectifiée de 1990 : les deux formes sont justes.
const RECTIF = [['aout', 'août'], ['maitre', 'maître'], ['maitres', 'maîtres'], ['ile', 'île'], ['iles', 'îles'], ['surement', 'sûrement'], ['connait', 'connaît'], ['parait', 'paraît'], ['apparait', 'apparaît'], ['reconnait', 'reconnaît'], ['boite', 'boîte'], ['gout', 'goût'], ['cout', 'coût'], ['bruler', 'brûler'], ['fraiche', 'fraîche'], ['chaine', 'chaîne'], ['entrainer', 'entraîner'], ['évènement', 'événement'], ['sècheresse', 'sécheresse'], ['ognon', 'oignon'], ['nénufar', 'nénuphar'], ['diner', 'dîner'], ['gouter', 'goûter'], ['croute', 'croûte'], ['voute', 'voûte'], ['trainer', 'traîner'], ['naitre', 'naître'], ['disparaitre', 'disparaître']];
const autre = new Map(RECTIF.flatMap(([a, b]) => [[a, b], [b, a]]));
const INV = new Set("plusieurs dans pays temps longtemps toujours jamais mais plus moins puis depuis après dès très sans sous dessus dessous au-dessus au-dessous vers pas fois corps bras mois souris gros gris nombreux deux six dix trois heureux prix voix croix choix paix secours discours univers palais français volontiers ailleurs alors lors hors près jadis parfois quelquefois jusque".split(' '));

export const nettoyer = (s) => String(s ?? '').normalize('NFC').replace(/[’‘`´]/g, "'").replace(/[“”„]/g, '"').replace(/[\u00a0\u202f\s]+/g, ' ').replace(/\s*-\s*/g, '-').replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/\.\.\./g, '…').trim();
const bas = (s) => s.toLowerCase();
const nu = (s) => bas(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const LET = 'A-Za-zÀ-ÖØ-öø-ÿ0-9';
/** Mots et signes : « l'ampoule. » → l' · ampoule · . (« aujourd'hui » reste entier). */
export function decouper(texte) {
  const t = nettoyer(texte), out = [], re = new RegExp(`aujourd'hui[a-z]*|[${LET}]+(?:-[${LET}]+)*'?|[.,;:!?…«»"()]`, 'gi');
  for (const m of t.matchAll(re)) out.push({ t: m[0], mot: /[^.,;:!?…«»"()]/.test(m[0]), i: m.index });
  return out;
}
export const estMot = (x) => x.mot;

// ───────── Le son d'un mot (approché) : deux écritures qui se lisent pareil donnent la même suite ─────────
export function sonne(mot, { verbe = false } = {}) {
  let w = bas(nettoyer(mot)).replace(/[-']/g, '').replace(/oe/g, 'E2');
  if (verbe) w = w.replace(/ents?$/, 'e');
  const V = 'aeiouyéèêëàâîïôûùE2';
  w = w.replace(/e?s$/, (m, i) => (i < 2 ? m : m === 'es' ? 'e' : '')).replace(/x$/, '');
  w = w.replace(/([dtp])$/, (m, a, i) => (i < 2 ? m : '')).replace(/s$/, (m, i) => (i < 2 ? m : ''));
  if (w.length > 4 || /^(all|jou|par)er$/.test(w)) w = w.replace(/(er|ez)$/, (m, a, i) => (/^(hiver|amer|cher|enfer|super|mer|fer|ver)$/.test(w) ? m : 'é'));
  w = w.replace(/ph/g, 'f').replace(/sch|sh|ch/g, 'C').replace(/gn/g, 'N').replace(/[tc]ion$/, 'sj3').replace(/ssion$/, 'sj3').replace(/csion$/, 'ksj3').replace(/sion$/, 'zj3');
  w = w.replace(/qu/g, 'k').replace(/q/g, 'k').replace(/cc(?=[eiyéèê])/g, 'ks').replace(/sc(?=[eiyéèê])/g, 's').replace(/ç/g, 's').replace(/cu(?=eil)/g, 'k').replace(/c(?=[eiyéèê])/g, 's').replace(/c/g, 'k');
  w = w.replace(/ge(?=[aou])/g, 'j').replace(/gu(?=[eiyéèê])/g, 'g°').replace(/g(?=[eiyéèê])/g, 'j').replace(/g°/g, 'g');
  w = w.replace(new RegExp(`([${V}])s(?=[${V}])`, 'g'), '$1z').replace(/ss/g, 's');
  w = w.replace(/ill(?=i)/g, 'il').replace(/iy(?=[aeé])/g, 'iY').replace(/ueil(le)?/g, '2Y').replace(/euil(le)?/g, '2Y').replace(/eil(le)?/g, 'èY').replace(/ail(le)?/g, 'aY').replace(/ill(?=.)/g, 'iY');
  w = w.replace(/([aou])y(?=[a-zé])/g, (m, a) => (a === 'a' ? 'èY' : a === 'o' ? 'waY' : 'uiY'));
  w = w.replace(/eaux?|au/g, 'O').replace(/oi/g, 'wa').replace(/ou/g, 'U').replace(/eu|E2/g, '2');
  const nas = (r, x) => { w = w.replace(new RegExp(`(?:${r})(?![${V}mnhwU2OY])`, 'g'), x); };
  nas('ien', 'j5'); nas('ain|ein|aim|yn|ym|in|im|un|um', '5'); nas('an|am|en|em', '4'); nas('on|om', '3');
  w = w.replace(/ai|ei|ê|ë|et$/g, 'è').replace(/e(?=(ll|tt|nn|mm|rr|ff|pp|s[^aeiouyé]|[rlkpbtdfg][^aeiouyérlèY2O3UwhC]))/g, 'è').replace(/e(?=[rlkfst]$)/g, 'è');
  w = w.replace(/â|à/g, 'a').replace(/ô|O/g, 'o').replace(/î|ï|y/g, 'i').replace(/û|ù/g, 'u').replace(/h/g, '');
  w = w.replace(/(.)\1+/g, '$1').replace(/e$/, '');
  return w;
}

// ───────── Distance entre deux mots ─────────
function dist(a, b) {
  const D = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) D[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : nu(a[i - 1]) === nu(b[j - 1]) ? 0.4 : 1));
  return D[a.length][b.length];
}
const ecart = (a, b) => { const x = bas(a), y = bas(b); return x === y ? 0 : dist(x, y) / Math.max(x.length, y.length); };
const colle = (l) => l.map((x) => bas(x.t).replace(/['-]/g, '')).join('');

/** Aligne : liste de { m: [mots du modèle], e: [mots de l'élève] }. m vide = en trop ; e vide = oublié ; 2 pour 1 = mots collés ou coupés. */
export function aligner(M, E) {
  const n = M.length, k = E.length, C = Array.from({ length: n + 1 }, () => Array(k + 1).fill(Infinity)), P = Array.from({ length: n + 1 }, () => Array(k + 1));
  C[0][0] = 0;
  const pose = (i, j, c, pi, pj) => { if (c < C[i][j] - 1e-9) { C[i][j] = c; P[i][j] = [pi, pj]; } };
  for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) {
    const c = C[i][j];
    if (c === Infinity) continue;
    if (i < n && j < k && M[i].mot === E[j].mot) {
      const d = M[i].mot ? ecart(M[i].t, E[j].t) : M[i].t === E[j].t ? 0 : 0.5;
      if (d < 0.68 || (M[i].mot && HOMO.some((h) => h.includes(bas(M[i].t)) && h.includes(bas(E[j].t))))) pose(i + 1, j + 1, c + (d === 0 ? 0 : 0.15 + d * 1.2), i, j);
    }
    if (i < n) pose(i + 1, j, c + (M[i].mot ? 0.75 : 0.35), i, j);
    if (j < k) pose(i, j + 1, c + (E[j].mot ? 0.75 : 0.35), i, j);
    // mots collés (« dela ») ou coupés (« au dessus », « long temps »)
    for (const [a, b] of [[2, 1], [3, 1], [1, 2], [1, 3]]) if (i + a <= n && j + b <= k) {
      const g = M.slice(i, i + a), h = E.slice(j, j + b);
      if ([...g, ...h].some((x) => !x.mot)) continue;
      const x = colle(g), y = colle(h), d = x === y ? 0 : dist(x, y) / Math.max(x.length, y.length);
      const bout = x.startsWith(y) ? x.slice(y.length) : y.startsWith(x) ? y.slice(x.length) : null; // « dampoule » pour « d'ampoules »
      if (d < 0.2 && (x.length === y.length || /^[sxte]$/.test(bout ?? ''))) pose(i + a, j + b, c + 0.3 + d, i, j);
    }
  }
  const out = [];
  for (let i = n, j = k; i || j;) { const [a, b] = P[i][j]; out.unshift({ m: M.slice(a, i), e: E.slice(b, j) }); i = a; j = b; }
  return out;
}

const finVerbe = /(?:aient|ait|ais|ents|ent|ons|ont|ez|es|er|é|e|t|s|d)$/;
const racine = (w) => { const r = nu(w).replace(/(?:aient|ait|ais|ents|ent|ons|ont|ez|es|er|e|t|s|d)$/, ''); return r.length >= 2 ? r : nu(w); };
const SONE = /(?:é|ée|és|ées|er|ez|ait|ais|ai|et)$/;
const phonE = (w) => bas(w).replace(SONE, '');
/** Classe une erreur. note : ce que la semaine dit de ce mot. Renvoie [] si c'est juste. */
export function classer(modele, eleve, note = {}) {
  const m = nettoyer(modele), e = nettoyer(eleve), ml = bas(m), el = bas(e);
  if (m === e) return [];
  const juste = (x) => x === ml || autre.get(ml) === x || (note.variantes || []).includes(x);
  if (juste(el)) return m[0] !== e[0] && bas(m[0]) === bas(e[0]) || (m !== e && ml === el) ? ['M'] : [];
  const maj = m[0] !== bas(m[0]) && e[0] === bas(e[0]) || (m[0] === bas(m[0]) && e[0] !== bas(e[0])) ? ['M'] : [];
  if ((note.homo || []).some((x) => bas(nettoyer(x)) === el) || HOMO.some((h) => h.includes(ml) && h.includes(el))) return ['H', ...maj];
  const codes = [];
  if (note.v || note.inf || note.pp) {
    const infpp = (note.inf || note.pp) && SONE.test(ml) && SONE.test(el) && phonE(ml) !== '' ;
    const fm = ml.match(finVerbe)?.[0] ?? '', fe = el.match(finVerbe)?.[0] ?? '';
    if (infpp && ml.match(SONE)[0] !== el.match(SONE)[0]) { codes.push(ml.match(SONE)[0].replace(/e?s$/, '') === el.match(SONE)[0].replace(/e?s$/, '') ? 'A' : 'I'); if (phonE(ml) !== phonE(el)) codes.push(sonne(ml) === sonne(el) ? 'O' : 'S'); return [...codes, ...maj]; }
    if (note.v && racine(ml) === racine(el) && fm !== fe && !accentSeul(ml, el)) { codes.push('C'); const a = bas(m).replace(finVerbe, ''), b = bas(e).replace(finVerbe, ''); if (a !== b && nu(a) === nu(b)) codes.push(sonne(ml, { verbe: true }) === sonne(el, { verbe: true }) ? 'O' : 'S'); return [...codes, ...maj]; }
    if (note.v && fm !== fe && ecart(ml.replace(finVerbe, ''), el.replace(finVerbe, '')) < 0.45 && el.length > 3) { codes.push('C'); codes.push(sonne(ml, { verbe: true }) === sonne(el, { verbe: true }) ? 'O' : 'S'); return [...codes, ...maj]; }
    return [sonne(ml, { verbe: !!note.v }) === sonne(el, { verbe: !!note.v }) ? 'O' : 'S', ...maj];
  }
  // Accord : le nombre (s, x), puis le genre pour un adjectif ou un participe.
  const fixe = note.n === 'i' || INV.has(ml);
  let a = ml, b = el;
  if (!fixe) {
    const pm = /(?:s|x)$/.test(ml), pe = /(?:s|x|nt)$/.test(el) && !(/nt$/.test(el) && /nt$/.test(ml.replace(/s$/, '')));
    const sm = ml.replace(/s$/, ''), se = el.replace(/s$/, '');
    if (/aux$/.test(ml) && /(ail|ails|al|als)$/.test(el)) return ['A', ...maj];
    if (pm !== pe) { codes.push('A'); a = sm; b = pe && /ent$/.test(el) && !/ent$/.test(ml) ? el.replace(/nt$/, '') : se; }
    if (note.adj && pm === pe) { a = sm; b = se; }
    if (note.adj && a !== b && a.replace(/e$/, '') === b.replace(/e$/, '')) { if (!codes.includes('A')) codes.push('A'); return [...codes, ...maj]; }
  } else if (el.replace(/[sx]$/, '') === ml.replace(/[sx]$/, '')) return ['O', ...maj];
  if (a !== b) codes.push(sonne(a) === sonne(b) ? 'O' : 'S');
  return [...codes, ...maj];
}
const accentSeul = (a, b) => a !== b && nu(a) === nu(b);

/**
 * Corrige un texte. Renvoie { lignes, justes, total, pct, codes, erreurs }.
 * Chaque ligne : { type: 'ok' | 'erreur' | 'oubli' | 'trop' | 'propre', modele, eleve, codes, note, mot, detail }.
 * total = les mots du modèle ; la ponctuation est montrée, mais ne compte pas dans le pourcentage ; un mot en trop retire un mot juste.
 */
export function corriger(modele, eleve, notes = {}) {
  const noteDe = (t) => notes[t] ?? notes[bas(t)] ?? notes[bas(t).replace(/'$/, '')] ?? {};
  const beaux = new Map([...String(modele).matchAll(/[A-Za-zÀ-ÿ]*[œŒ][A-Za-zÀ-ÿ]*/g)].map(([x]) => [nettoyer(x), x])), beau = (t) => beaux.get(t) ?? t; // « œuvre » reste écrit avec œ à l'écran
  const M = decouper(modele), E = decouper(eleve), lignes = [];
  for (const { m, e } of aligner(M, E)) {
    const mt = m.map((x) => beau(x.t)), et = e.map((x) => x.t), mot = (m[0] ?? e[0]).mot, note = noteDe(mt[0] ?? '');
    if (!m.length) { lignes.push({ type: 'trop', modele: '', eleve: et[0], codes: [mot ? '+' : 'P'], note: {}, mot, nb: 0 }); continue; }
    if (!e.length) { lignes.push({ type: 'oubli', modele: mt[0], eleve: '', codes: [mot ? 'N' : 'P'], note, mot, nb: 1 }); continue; }
    if (m.length > 1 || e.length > 1) {
      const trait = m.length === 1 && mt[0].includes('-');
      const x = m.length > 1 ? `${m.length > 2 ? 'Ces mots sont collés' : 'Deux mots sont collés'} : on écrit « ${joindre(mt)} ».` : trait ? `Il manque un trait d’union : ${mt[0]}.` : `C’est un seul mot : ${mt[0]}.`;
      lignes.push({ type: 'erreur', modele: joindre(mt), eleve: joindre(et), codes: ['O'], note, mot, detail: x, nb: m.length }); continue;
    }
    if (!mot) { lignes.push({ type: mt[0] === et[0] ? 'ok' : 'erreur', modele: mt[0], eleve: et[0], codes: mt[0] === et[0] ? [] : ['P'], note: {}, mot: false, nb: 0 }); continue; }
    const codes = classer(mt[0], et[0], note);
    lignes.push({ type: !codes.length ? 'ok' : note.propre ? 'propre' : 'erreur', modele: mt[0], eleve: et[0], codes, note, mot, nb: 1, variante: !codes.length && bas(nettoyer(mt[0])) !== bas(et[0]), detail: accentSeul(bas(mt[0]), bas(et[0])) ? 'Les lettres sont justes : regarde bien les accents.' : '' });
  }
  return { lignes, ...score(lignes) };
}
const joindre = (l) => l.join(' ').replace(/' /g, "'");
export function score(lignes) {
  const mots = lignes.filter((l) => l.mot), total = mots.reduce((a, l) => a + (l.type === 'trop' ? 0 : l.nb), 0);
  const faux = mots.reduce((a, l) => a + (l.type === 'erreur' || l.type === 'oubli' ? l.nb : 0), 0), trop = mots.filter((l) => l.type === 'trop').length;
  const justes = Math.max(0, total - faux - trop), codes = {};
  for (const l of lignes) if (l.type !== 'ok' && l.type !== 'propre') for (const c of l.codes) codes[c] = (codes[c] || 0) + 1;
  return { total, justes, faux, trop, pct: pourcent(justes, total), codes };
}
/** Arrondi par défaut : 99,6 % ne devient jamais 100 %. */
export const pourcent = (justes, total) => (total ? Math.floor((justes / total) * 100) : 0);
/** La règle de Julie, à la dictée bilan du vendredi : 100 % → monte ; moins de 80 % → descend ; sinon, garde sa couleur. */
export function couleurSuivante(couleur, pct) {
  const c = pct >= 100 ? couleur + 1 : pct < 80 ? couleur - 1 : couleur;
  return Math.min(3, Math.max(1, c));
}
