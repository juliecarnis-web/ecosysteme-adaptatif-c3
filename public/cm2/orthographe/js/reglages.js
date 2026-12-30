// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'orthographe',
  nom: 'Orthographe',
  niveau: 'CM2',
  familles: ['exercices', 'textes', 'langue', 'phrases'],
  description: 'Orthographe en CM2 : leçons, méthodes, exemples guidés, entraînement sur des textes littéraires et exercices flash pour le TNI.',
  couleurNavigateur: '#33702a',
  logoEntete: 'fond', // logo posé en image de fond (taille réglée dans la famille « textes » ou dans matiere.css)
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-orthographe-v1', session: 'cm2-orthographe-prof', coffre: 'orthographe-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre, ou deux premiers chiffres à partir de 100).
  manuel: { max: 119, chapitreMax: 11, numerotees: true, etendue: 'le manuel va de 00 à 119' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
