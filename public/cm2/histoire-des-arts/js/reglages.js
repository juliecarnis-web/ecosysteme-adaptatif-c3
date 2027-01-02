// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'histoire-des-arts',
  nom: 'Histoire des arts',
  niveau: 'CM2',
  familles: ['exercices', 'textes', 'supports'],
  description: 'Histoire des arts en CM2 : 26 semaines, 26 œuvres. Dictée dessinée, découverte de l’œuvre, collecte de mots, production écrite, frise, QCM et exercices sur trois niveaux.',
  recherche: 'Application d’histoire des arts pour une classe de CM2 : 26 semaines, 26 œuvres. Œuvre à découvrir avec une loupe, cartel, frise, QCM, exercices sur trois niveaux, séance au tableau et fiches à imprimer. Fond clair, couleur bronze, titres en cursive scolaire.',
  couleurNavigateur: '#80601a',
  logoEntete: 'fond',
  // ⚠ Clés définitives : les changer effacerait la progression des élèves. Pour un autre niveau, en mettre d'autres.
  cles: { progression: 'cm2-hda-v1', session: 'cm2-hda-prof', coffre: 'histoire-des-arts-cm2' },
  // Semaine 1 = exercices 10 à 19 … semaine 26 = exercices 260 à 269.
  manuel: { max: 269, chapitreMax: 26, numerotees: true, typographie: true, etendue: 'les exercices vont de 10 (semaine 1) à 269 (semaine 26)' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
