// Espace enseignant : ce qui est propre au vocabulaire (la famille « exercices » s'occupe du reste).
// La famille transmet ce qu'il faut (numéro du chapitre, typographie) : ne pas importer prof.js ici, il importe déjà ce fichier.
export const PROF_MATIERE = {
  // Lignes pour répondre : deux par phrase, trois quand il faut ajouter les indices, le sens ou le registre.
  lignes: (ex, { chapitre }) => (chapitre === '1' ? 5 : ['0', '5', '10', '11'].includes(chapitre) ? 9 : 6),
  lignesBex: 6,
  zoomMin: 0.92, // recto des BEX : les textes longs peuvent être un peu plus petits
};
