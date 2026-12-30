// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'numeration',
  nom: 'Numération',
  niveau: 'CM2',
  familles: ['maths', 'ateliers'],
  description: 'Numération CM2 : boulier chinois, grands nombres, fractions, nombres décimaux. Leçons, exemples guidés, représentations à manipuler.',
  recherche: 'Application d’entraînement à la numération pour le CM2 : leçons, exemples guidés pas à pas, boulier chinois à manipuler, tableau de numération, compteur, cartons, cubes et fractions dont toutes les représentations changent ensemble.',
  couleurNavigateur: '#c62828',
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-numeration-v1', session: 'cm2-numeration-prof', coffre: 'numeration-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre, ou deux premiers chiffres à partir de 100).
  manuel: { max: 139, chapitreMax: 13, etendue: 'le manuel va de 00 à 139' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
