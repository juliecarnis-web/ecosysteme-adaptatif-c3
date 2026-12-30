// Un exercice à figures au tableau : les mises en page que le moteur essaie, de la plus complète à la plus resserrée.
/** L'appli donne son énoncé, sa réponse, et ce que voient les élèves qui cherchent sur l'ardoise. */
export function creerTableau({ enonceHtml, reponseHtml, ardoiseHtml }) {
  /** En classe : mises en page à essayer, de la plus complète à la plus resserrée. Sans correction, l'énoncé reste en place (saisie en cours). */
  const MISES = ['', 'cote', 'serre', 'serre cote', 'serre fp', 'serre fpp'];
  const versionsCarte = (P, corrige) => MISES.map((z) => (corrige ? { cle: `c${z}`, html: `<div class="ten">${enonceHtml(P)}</div>${reponseHtml(P)}`, cls: `tcorr ${z}` } : { cle: `e${z}`, cls: z }));

  // ───── Exercices du manuel ─────
  const questionsDe = (ex) => ex.items;
  const MISES_Q = ['', 'cote', 'q2c', 'serre', 'serre cote', 'serre q2c', 'serre fp', 'serre fpp'];
  /** La consigne du chapitre est en haut de l'écran : on ne la répète pas dans la carte. Corrigé : le plan rempli remplace le plan vide. */
  function versionsQuestion({ P: Q }, { chapitre, corrige }) {
    const P0 = { ...Q, consigne: Q.consigne === chapitre.consigne ? '' : Q.consigne }, P = corrige && (P0.trace || P0.corrFig) ? { ...P0, figs: P0.figs.filter((f) => f.t === 'fleches') } : P0, e = `<div class="ten">${enonceHtml(P)}`;
    return MISES_Q.map((z) => (corrige ? { cle: `c${z}`, html: `${e}</div>${reponseHtml(P)}`, cls: `tcorr ${z}` } : { cle: `e${z}`, html: `${e}${ardoiseHtml(P)}</div>`, cls: z }));
  }
  return { versionsCarte, questionsDe, versionsQuestion };
}
