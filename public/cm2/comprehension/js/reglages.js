// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'comprehension',
  nom: 'Compréhension',
  nomCahier: 'Lecture-Compréhension', // titre écrit dans le cahier, au verso des BEX
  niveau: 'CM2',
  familles: ['exercices', 'textes', 'supports'],
  description: 'Lecture-compréhension en CM2 : stratégies de lecture, méthodes en 4 étapes, exemples guidés, entraînement sur des textes et exercices flash pour le TNI.',
  couleurNavigateur: '#c4520a',
  logoEntete: 'fond', // logo posé en image de fond (taille réglée dans matiere.css)
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-comprehension-v1', session: 'cm2-comprehension-prof', coffre: 'comprehension-cm2' },
  // Décembre 2026 : les chapitres sont passés des codes 01 à 08 aux codes 0 à 7 (ceux du manuel).
  // La progression enregistrée avant ce changement est convertie une fois. Inutile pour un nouveau niveau.
  progression: {
    version: 2,
    convertir(d) {
      const neuf = (c) => (/^0[1-8]$/.test(c) ? String(Number(c) - 1) : c);
      if (d.notions) d.notions = Object.fromEntries(Object.entries(d.notions).map(([k, v]) => [neuf(k), v]));
      for (const k of ['learnSel', 'reviseSel', 'trainSel']) if (Array.isArray(d.prefs?.[k])) d.prefs[k] = d.prefs[k].map(neuf);
      if (Array.isArray(d.prefs?.classCfg?.ids)) d.prefs.classCfg.ids = d.prefs.classCfg.ids.map(neuf);
    },
  },
  // Numéros du manuel d'exercices (chapitre = premier chiffre).
  manuel: { max: 79, chapitreMax: 7, numerotees: true, etendue: 'le manuel va de 00 à 79' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
