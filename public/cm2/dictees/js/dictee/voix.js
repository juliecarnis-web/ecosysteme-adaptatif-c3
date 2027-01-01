// La voix : des enregistrements rangés dans audio/femme/ (tools/voix/). Aucun service extérieur, aucune voix du navigateur.
export const urlSon = (nom) => globalThis.__AUDIO?.[`femme/${nom}.mp3`] || `audio/femme/${nom}.mp3`;
let tour = 0, lecteur = null, minuteur = null;
export function taire() { tour++; lecteur?.pause(); clearTimeout(minuteur); }
export const precharger = (noms) => { if (!globalThis.__AUDIO) for (const n of new Set(noms)) fetch(urlSon(n)).catch(() => {}); };
const attendre = (ms, id) => new Promise((ok) => { setTimeout(() => ok(id === tour), ms); });
function jouer(nom, vitesse, id) {
  return new Promise((ok) => {
    lecteur ??= new Audio(); // un seul lecteur, débloqué par le premier toucher (iPad)
    const a = lecteur, fin = (x) => { a.onended = a.onerror = null; ok(x === 'erreur' ? x : id === tour); };
    a.onended = () => fin(); a.onerror = () => fin('erreur');
    a.src = urlSon(nom); a.preservesPitch = true; a.defaultPlaybackRate = vitesse; a.playbackRate = vitesse;
    a.play().catch((e) => fin(id === tour && e.name !== 'AbortError' ? 'erreur' : ''));
  });
}
/** Joue des sons à la suite (une chaîne = un son, un nombre = une pause en ms). true à la fin, false si on l'a coupé, 'erreur' si un son manque. */
export async function dire(suite, vitesse = 1) {
  taire(); const id = tour;
  for (const x of suite) { const r = typeof x === 'number' ? await attendre(x, id) : await jouer(x, vitesse, id); if (r !== true) return r; }
  return true;
}

export const REGLAGES_VOIX = { vitesse: 1, rep: 2, avance: 'moi', pause: 1 };
/** Ce qu'on entend, étape par étape : lecture entière, groupes de mots avec la ponctuation, relecture. */
export function etapes(phrases) {
  const tout = phrases.flatMap((p, k) => (k ? [700, p.son] : [p.son]));
  return [{ sorte: 'lecture', titre: "J'écoute tout le texte", sons: tout, lettres: 0 },
    ...phrases.flatMap((p, i) => p.groupes.map((g, k) => ({ sorte: 'groupe', titre: `Groupe ${phrases.slice(0, i).reduce((a, q) => a + q.groupes.length, 0) + k + 1} sur ${phrases.reduce((a, q) => a + q.groupes.length, 0)}`, sons: g.sons.flatMap((s, n) => (n ? [250, s] : [s])), lettres: g.lettres }))),
    { sorte: 'relecture', titre: 'Relecture : je suis avec les yeux', sons: tout, lettres: 0 }];
}
/** Un lecteur de dictée. change(état) est appelé à chaque étape : { i, etape, etat: 'pret' | 'joue' | 'attend' | 'pause' | 'fini' | 'erreur' }. */
export function dicteur(phrases, cfg, change) {
  const E = etapes(phrases), S = { i: 0, etat: 'pret' };
  const dit = (etat) => { S.etat = etat; change({ ...S, etape: E[S.i], total: E.length }); };
  async function lire(une = false) {
    const e = E[S.i], n = e.sorte === 'groupe' && !une ? cfg.rep : 1;
    dit('joue');
    const r = await dire(Array.from({ length: n }, (_, k) => [...(k ? [1500] : []), ...e.sons]).flat(), cfg.vitesse);
    if (r === false || r === '') return;
    if (r === 'erreur') return dit('erreur');
    if (cfg.avance === 'auto' && S.i < E.length - 1) {
      dit('attend');
      minuteur = setTimeout(() => { S.i++; lire(); }, e.sorte === 'groupe' ? Math.max(2500, e.lettres * 850 * cfg.pause) : 2500);
    } else dit(S.i === E.length - 1 ? 'fini' : 'attend');
  }
  const aller = (i) => { taire(); S.i = Math.min(E.length - 1, Math.max(0, i)); lire(); };
  return { lire: () => { taire(); lire(); }, encore: () => { taire(); lire(true); }, suivant: () => aller(S.i + 1), precedent: () => aller(S.i - 1), pause: () => { taire(); dit('pause'); }, debut: () => aller(0), arreter: taire, get etat() { return S.etat; }, get i() { return S.i; }, total: E.length };
}
