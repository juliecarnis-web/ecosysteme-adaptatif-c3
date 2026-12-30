// La carte d'identité de l'appli : tout ce que le socle et sa famille ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'histoire',
  nom: 'Histoire',
  niveau: 'CM2',
  familles: ['textes', 'supports', 'documents'],
  description: 'Histoire en CM2 : leçons, méthodes en 4 étapes, exemples guidés, entraînement sur des documents historiques et exercices flash pour le TNI.',
  couleurNavigateur: '#1f3f75',
  logoEntete: 'fond', // logo posé en image de fond (taille réglée dans matiere.css)
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-histoire-v1', session: 'cm2-histoire-prof', coffre: 'histoire-cm2' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
