// La carte d'identité de l'appli : tout ce que le socle et sa famille ont besoin de savoir d'elle.
export const REGLAGES = {
  id: 'geographie',
  nom: 'Géographie',
  niveau: 'CM2',
  familles: ['textes', 'supports', 'documents'],
  description: 'Géographie en CM2 : leçons, méthodes en 4 étapes, exemples guidés, entraînement sur des cartes, photographies et graphiques, et exercices flash pour le TNI.',
  couleurNavigateur: '#8cc152',
  logoEntete: 'fond', // logo posé en image de fond (taille réglée dans matiere.css)
  bexPdf: true, // les BEX sont livrées en PDF tout fait (tools/bex-pdf.py, puis npm run chiffrer)
  // ⚠ Clés déjà utilisées en ligne : les changer effacerait la progression des élèves ou fermerait le coffre.
  // Pour un autre niveau, mettre d'autres clés (par exemple « cm1-… »). « session » doit finir par « -prof ».
  cles: { progression: 'cm2-geographie-v1', session: 'cm2-geographie-prof', coffre: 'geographie-cm2' },
};
export const TITRE = `${REGLAGES.nom} ${REGLAGES.niveau}`;
