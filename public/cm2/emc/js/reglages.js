// La carte d'identité de l'appli : tout ce que le socle et sa famille ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'emc',
  nom: 'EMC',
  niveau: 'CM2',
  familles: ['textes', 'supports', 'documents'],
  description: 'Enseignement moral et civique en CM2 : leçons, méthodes, exemples guidés, situations du quotidien, débats et exercices pour le TNI.',
  recherche: 'Application d’entraînement en enseignement moral et civique pour une classe de CM2. On y apprend les leçons, on révise avec des QCM, on s’entraîne sur des situations, des images et des débats, et on projette des séances au tableau numérique. Interface claire en gris, titres en écriture cursive.',
  couleurNavigateur: '#d9dbde',
  bexDeuxColonnes: true, // recto des BEX : questions sur deux colonnes sous un document large
  logoEntete: 'fond', // logo posé en image de fond (taille réglée dans matiere.css)
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-emc-v1', session: 'cm2-emc-prof', coffre: 'emc-cm2' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
