// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'geometrie',
  nom: 'Géométrie',
  niveau: 'CM2',
  familles: ['maths', 'ateliers', 'figures'],
  description: 'Géométrie CM2 : solides, plans, symétrie, figures planes, cercle, angles, programmes de construction. Leçons, exemples guidés, figures.',
  recherche: 'Application d’entraînement à la géométrie pour le CM2 : leçons, exemples guidés pas à pas avec les instruments, solides et patrons, plans et déplacements, symétrie, figures planes, cercle, angles.',
  couleurNavigateur: '#3f7f1f',
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-geometrie-v1', session: 'cm2-geometrie-prof', coffre: 'geometrie-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre, ou deux premiers chiffres à partir de 100).
  manuel: { max: 89, chapitreMax: 8, etendue: 'le manuel va de 00 à 89' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
