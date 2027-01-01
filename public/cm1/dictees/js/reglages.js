// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'dictees',
  nom: 'Dictées',
  niveau: 'CM1',
  familles: ['exercices', 'textes', 'langue'],
  description: 'Dictées en CM1 : 26 semaines, 26 œuvres. Dictée de mots, règle, autodictée et dictée préparée, avec la voix, au clavier ou sur le cahier.',
  recherche: 'Application de dictées pour une classe de CM1 : 26 semaines, 26 œuvres. Dictée de mots, règle, autodictée et dictée préparée avec une voix enregistrée, au clavier ou sur le cahier, correction expliquée, trois couleurs, affichage au tableau et dictées à trous à imprimer. Fond clair, bleu ardoise, titres en cursive scolaire.',
  couleurNavigateur: '#416a94',
  logoEntete: 'fond',
  // ⚠ Clés définitives : les changer effacerait la progression des élèves. Pour un autre niveau, en mettre d'autres.
  cles: { progression: 'cm1-dictees-v1', session: 'cm1-dic-prof', coffre: 'dictees-cm1' },
  // Semaine 1 = exercices 10 à 19 … semaine 26 = exercices 260 à 269.
  manuel: { max: 269, chapitreMax: 26, numerotees: true, typographie: true, etendue: 'les exercices vont de 10 (semaine 1) à 269 (semaine 26)' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
