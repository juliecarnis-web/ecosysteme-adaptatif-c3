// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'problemes',
  nom: 'Résolution de problèmes',
  niveau: 'CM2',
  familles: ['maths', 'pose'],
  description: 'Résolution de problèmes CM2 : partie-tout, comparaison, transformation, partage, proportionnalité, tableaux et diagrammes, probabilités, problèmes algébriques. Schémas pas à pas, mode TNI.',
  recherche: 'Application d’entraînement à la résolution de problèmes et à la gestion de données pour le CM2 : leçons, schémas en barres dessinés pas à pas, exemples guidés, problèmes à résoudre avec phrase réponse, QCM, mode TNI et espace enseignant.',
  couleurNavigateur: '#e8a317',
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-reso-pb-v1', session: 'cm2-reso-pb-prof', coffre: 'reso-pb-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre, ou deux premiers chiffres à partir de 100).
  manuel: { max: 69, chapitreMax: 6, etendue: 'le manuel va de 00 à 69' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
