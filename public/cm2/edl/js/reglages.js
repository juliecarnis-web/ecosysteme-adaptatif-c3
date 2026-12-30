// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'edl',
  nom: 'Étude de la langue',
  niveau: 'CM2',
  familles: ['exercices', 'textes', 'langue', 'phrases'],
  description: 'Étude de la langue en CM2 : leçons, méthodes, exemples guidés, entraînement sur des textes littéraires et exercices flash pour le TNI.',
  couleurNavigateur: '#2855a6',
  logoEntete: 'fond', // logo posé en image de fond (taille réglée dans la famille « textes » ou dans matiere.css)
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-etude-langue-v1', session: 'cm2-edl-prof', coffre: 'etude-langue-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre, ou deux premiers chiffres à partir de 100).
  manuel: { max: 229, chapitreMax: 22, numerotees: true, etendue: 'le manuel va de 00 à 229' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
