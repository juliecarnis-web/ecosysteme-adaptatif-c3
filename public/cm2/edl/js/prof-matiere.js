// Espace enseignant : ce qui est propre à l'étude de la langue (la famille « exercices » s'occupe du reste).
// La famille transmet ce qu'il faut (numéro du chapitre, typographie) : ne pas importer prof.js ici, il importe déjà ce fichier.
const TEXTE_A_RECOPIER = ['1', '9', '14', '16', '19']; // chapitres de conjugaison : tout un texte à réécrire
export const PROF_MATIERE = {
  // Lignes pour répondre : environ deux par phrase ; un texte à recopier : six lignes.
  lignes: (ex, { chapitre }) => (TEXTE_A_RECOPIER.includes(chapitre) ? 6 : Math.min(10, ex.items.length * 2)),
  lignesBex: 6,
  zoomMin: 0.92, // recto des BEX : les textes longs peuvent être un peu plus petits
};
