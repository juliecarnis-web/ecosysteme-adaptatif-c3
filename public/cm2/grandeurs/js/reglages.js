// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'grandeurs',
  nom: 'Grandeurs et mesures',
  niveau: 'CM2',
  familles: ['maths', 'ateliers', 'figures'],
  description: 'Grandeurs et mesures CM2 : estimer, convertir et comparer des longueurs, des masses et des contenances ; rendre la monnaie ; lire l’heure et convertir des durées ; périmètres et aires.',
  recherche: 'Application d’entraînement aux grandeurs et mesures pour le CM2 : longueurs, monnaie, durées, masses, contenances, périmètres et aires. Leçons, exemples guidés pas à pas, tableaux de conversion, horloges, pièces et billets.',
  couleurNavigateur: '#163a9c',
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-grandeurs-mesures-v1', session: 'cm2-grandeurs-mesures-prof', coffre: 'grandeurs-mesures-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre, ou deux premiers chiffres à partir de 100).
  manuel: { max: 89, chapitreMax: 8, etendue: 'le manuel va de 00 à 89' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
