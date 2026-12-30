// La carte d'identité de l'appli : tout ce que le socle et ses familles ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'vocabulaire',
  nom: 'Vocabulaire',
  niveau: 'CM2',
  familles: ['exercices', 'textes', 'langue'],
  description: 'Vocabulaire en CM2 : leçons, méthodes, exemples guidés, QCM, entraînement sur trois niveaux et exercices flash pour le TNI.',
  recherche: 'Application de vocabulaire pour une classe de CM2 : leçons, méthodes en 4 étapes, QCM de révision, exercices sur 3 niveaux et affichage pour le tableau numérique (TNI). L’élève choisit ses notions, s’entraîne et voit son bilan. Fond clair, rose framboise, titres en cursive scolaire.',
  couleurNavigateur: '#d6005c',
  logoEntete: 'fond', // logo posé en image de fond (taille réglée dans la famille « textes » ou dans matiere.css)
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-vocabulaire-v1', session: 'cm2-voc-prof', coffre: 'vocabulaire-cm2' },
  // Numéros du manuel d'exercices (chapitre = premier chiffre, ou deux premiers chiffres à partir de 100).
  manuel: { max: 139, chapitreMax: 13, numerotees: 'abc', typographie: true, etendue: 'le manuel va de 00 à 139' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
