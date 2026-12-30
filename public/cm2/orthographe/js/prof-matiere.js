// Espace enseignant : ce qui est propre à l'orthographe (la famille « exercices » s'occupe du reste).
// La famille transmet ce qu'il faut (numéro du chapitre, typographie) : ne pas importer prof.js ici, il importe déjà ce fichier.
export const PROF_MATIERE = {
  // Lignes pour recopier : environ deux par phrase (un texte du chapitre 2 : six lignes).
  lignes: (ex, { chapitre }) => (chapitre === '2' ? 6 : Math.min(10, ex.items.length * 2)),
  lignesBex: 6,
  zoomMin: 0.92, // recto des BEX : les textes longs peuvent être un peu plus petits
  // Correction telle que l'élève l'écrit dans son cahier : la phrase juste, sans les explications pour l'enseignant.
  // Au chapitre 5, la consigne demande aussi la raison : elle est écrite à la suite.
  ligneCahier(ex, it, { chapitre, typo }) {
    let c = it.c;
    const why = c.match(/ <i>\((.*)\)<\/i>$/);
    c = c.replace(/ <i>\(.*\)<\/i>$/, '');
    if (why && chapitre === '5') c += ` → ${why[1].replace(/^pas de -e muet : /, 'pas de -e muet : ')}`;
    return typo(c);
  },
};
