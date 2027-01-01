// Espace enseignant : ce qui est propre aux dictées (la famille « exercices » s'occupe du reste).
export const PROF_MATIERE = {
  lignes: (ex) => (ex.items.length === 1 ? 7 : Math.round(ex.items.length * 1.5)), // un texte à recopier : sept lignes
  lignesBex: 6,
  zoomMin: 1.17, // recto des BEX : jamais sous 14 points
  // Au verso, l'élève écrit une seule réponse : « (ou la chasse) » reste réservé à l'enseignant.
  ligneCahier: (ex, it, { typo }) => typo(it.c.replace(/ \(ou .*\)$/, '')),
};
