// La carte d'identité de l'appli : tout ce que le socle a besoin de savoir d'elle.
export const REGLAGES = {
  id: 'calcul-mental',
  nom: 'Calcul mental',
  niveau: 'CM2',
  familles: ['exercices', 'nombres'],
  description: 'S\'entraîner au calcul mental en CM2 : leçons, exemples guidés, entraînement chronométré et exercices flash pour le TNI.',
  couleurNavigateur: '#141414',
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-calcul-mental-v1', session: 'cm2-calc-prof', coffre: 'calcul-mental-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre).
  manuel: { deliberee: 24, max: 89, chapitreMax: 8, etendue: 'le manuel va de 00 à 89, plus A1–A24 et B1–B24' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
