// La carte d'identité de l'appli : tout ce que le socle a besoin de savoir d'elle.
export const REGLAGES = {
  id: 'calcul-pose',
  nom: 'Calcul posé',
  niveau: 'CM2',
  familles: ['exercices', 'nombres', 'pose'],
  description: 'Calcul posé CM2 : poser et effectuer additions, soustractions, multiplications et divisions, case par case, avec retenues, indices et correction pas à pas. Mode TNI.',
  recherche: 'Application d’entraînement au calcul posé pour le CM2 : additions, soustractions, multiplications et divisions à compléter case par case sur un quadrillage, avec retenues, indices et correction pas à pas. Mode TNI pour la classe et espace enseignant protégé par mot de passe avec fiches à imprimer.',
  couleurNavigateur: '#c62828',
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-calcul-pose-v1', session: 'cm2-calcul-pose-prof', coffre: 'calcul-pose-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre ; le manuel les numérote 140 à 239).
  manuel: { max: 99, chapitreMax: 9, etendue: 'le manuel va de 00 à 99' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
