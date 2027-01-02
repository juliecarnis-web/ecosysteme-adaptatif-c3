// Les 26 œuvres, dans l'ordre de l'année (le même que dans Dictées). Commun à tous les niveaux. Sources des dates et des lieux : README.md.
// [semaine, nom court, titre, auteur, date, période, art, technique, lieu, année pour ranger sur la frise]
const L = [
  ['01', 'La tour Eiffel', 'La tour Eiffel', 'Gustave Eiffel et ses ingénieurs', '1887-1889', 'contemporaine', 'architecture', 'Architecture en fer', 'Paris', 1889],
  ['02', 'Les arènes de Nîmes', 'Les arènes de Nîmes', 'Architecte inconnu', 'Fin du Ier siècle', 'antiquite', 'architecture', 'Architecture en pierre', 'Nîmes', 95],
  ['03', 'La cathédrale de Reims', 'La cathédrale de Reims', 'Jean d’Orbais et d’autres architectes', 'À partir de 1211', 'moyenage', 'architecture', 'Architecture en pierre', 'Reims', 1211],
  ['04', 'La grotte de Lascaux', 'La grotte de Lascaux', 'Artistes inconnus', 'Il y a environ 20 000 ans', 'prehistoire', 'peinture', 'Peinture et gravure sur roche', 'Montignac-Lascaux, Dordogne', -18000],
  ['05', 'Les Quatre Saisons', 'Les Quatre Saisons', 'Antonio Vivaldi', 'Publié en 1725', 'modernes', 'musique', 'Musique pour violon et orchestre', 'Publié à Amsterdam', 1725],
  ['06', 'La Trahison des images', 'La Trahison des images', 'René Magritte', '1929', 'contemporaine', 'peinture', 'Huile sur toile', 'Musée d’art de Los Angeles, États-Unis', 1929],
  ['07', 'Persée et Méduse', 'Persée tenant la tête de Méduse', 'Benvenuto Cellini', '1545-1554', 'modernes', 'sculpture', 'Sculpture en bronze', 'Loggia dei Lanzi, Florence, Italie', 1554],
  ['08', 'La Naissance de Vénus', 'La Naissance de Vénus', 'Sandro Botticelli', 'Vers 1485', 'modernes', 'peinture', 'Peinture à l’œuf sur toile', 'Galerie des Offices, Florence, Italie', 1485],
  ['09', 'Le château de Bonaguil', 'Le château de Bonaguil', 'Architecte inconnu', 'XIIIe siècle, transformé à la fin du XVe siècle', 'moyenage', 'architecture', 'Architecture en pierre : château fort', 'Saint-Front-sur-Lémance, Lot-et-Garonne', 1260],
  ['10', 'Jaune-rouge-bleu', 'Jaune-rouge-bleu', 'Vassily Kandinsky', '1925', 'contemporaine', 'peinture', 'Huile sur toile', 'Centre Pompidou, Paris', 1925],
  ['11', 'Summertime', 'Summertime', 'George Gershwin', '1935', 'contemporaine', 'musique', 'Musique : air d’opéra, devenu un air de jazz', 'États-Unis', 1935],
  ['12', 'Le château de Chambord', 'Le château de Chambord', 'Architecte inconnu, pour François Ier', 'À partir de 1519', 'modernes', 'architecture', 'Architecture en pierre', 'Chambord, Loir-et-Cher', 1519],
  ['13', 'Les Très Riches Heures', 'Les Très Riches Heures du duc de Berry', 'Les frères de Limbourg', 'Vers 1411-1416', 'moyenage', 'peinture', 'Enluminure sur parchemin', 'Musée Condé, Chantilly', 1416],
  ['14', 'Les mégalithes de Carnac', 'Les mégalithes de Carnac', 'Bâtisseurs inconnus', 'Vers 4500 av. J.-C.', 'prehistoire', 'architecture', 'Alignements de grandes pierres', 'Carnac, Morbihan', -4500],
  ['15', 'Le Lac des cygnes', 'Le Lac des cygnes', 'Piotr Ilitch Tchaïkovski', '1877', 'contemporaine', 'danse', 'Ballet', 'Créé à Moscou, Russie', 1877],
  ['16', 'Le château de Versailles', 'Le château de Versailles', 'Louis Le Vau, puis Jules Hardouin-Mansart', 'XVIIe siècle', 'modernes', 'architecture', 'Architecture en pierre', 'Versailles', 1670],
  ['17', 'La Dame à la licorne', 'La Dame à la licorne : « À mon seul désir »', 'Artiste inconnu', 'Vers 1500', 'moyenage', 'tapisserie', 'Tapisserie de laine et de soie', 'Musée de Cluny, Paris', 1500],
  ['18', 'La Liberté guidant le peuple', 'La Liberté guidant le peuple', 'Eugène Delacroix', '1830', 'contemporaine', 'peinture', 'Huile sur toile', 'Musée du Louvre, Paris', 1830],
  ['19', 'La pyramide de Khéops', 'La pyramide de Khéops', 'Attribuée à l’architecte Hémiounou', 'Vers 2560 av. J.-C.', 'antiquite', 'architecture', 'Architecture en pierre', 'Gizeh, Égypte', -2560],
  ['20', 'Le Dictateur', 'Le Dictateur', 'Charlie Chaplin', '1940', 'contemporaine', 'cinéma', 'Film parlant en noir et blanc', 'États-Unis', 1940],
  ['21', 'La Vague', 'La Vague (Sous la grande vague au large de Kanagawa)', 'Katsushika Hokusai', 'Vers 1830-1832', 'contemporaine', 'estampe', 'Estampe : gravure sur bois', 'Japon', 1831],
  ['22', 'La légende arthurienne', 'La légende arthurienne : le Graal apparaît à la Table ronde', 'Peinture attribuée à Évrard d’Espinques', 'Vers 1470', 'moyenage', 'peinture', 'Enluminure d’un manuscrit', 'Bibliothèque nationale de France, Paris', 1470],
  ['23', 'La Joconde', 'La Joconde (Portrait de Lisa Gherardini)', 'Léonard de Vinci', 'À partir de 1503', 'modernes', 'peinture', 'Huile sur bois de peuplier', 'Musée du Louvre, Paris', 1503],
  ['24', 'La Victoire de Samothrace', 'La Victoire de Samothrace', 'Sculpteur inconnu', 'Vers 190 av. J.-C.', 'antiquite', 'sculpture', 'Sculpture en marbre', 'Musée du Louvre, Paris', -190],
  ['25', 'Le Bassin aux nymphéas', 'Le Bassin aux nymphéas', 'Claude Monet', '1899', 'contemporaine', 'peinture', 'Huile sur toile', 'National Gallery, Londres, Royaume-Uni', 1899],
  ['26', 'Nanas : Les Trois Grâces', 'Nanas : Les Trois Grâces', 'Niki de Saint Phalle', 'Années 1990', 'contemporaine', 'sculpture', 'Sculpture', 'Plusieurs versions', 1995],
];
export const LISTE = L.map(([id, court, titre, auteur, date, periode, art, technique, lieu, an]) => ({ id, n: Number(id), court, titre, auteur, date, periode, art, technique, lieu, an }));
export const parId = Object.fromEntries(LISTE.map((o) => [o.id, o]));
/** Les cinq grandes périodes de la frise. Elles n'ont pas la même durée : la frise n'est pas à l'échelle. */
export const PERIODES = [
  { id: 'prehistoire', nom: 'Préhistoire', repere: 'avant l’écriture' },
  { id: 'antiquite', nom: 'Antiquité', repere: 'de l’écriture à 476' },
  { id: 'moyenage', nom: 'Moyen Âge', repere: 'de 476 à 1492' },
  { id: 'modernes', nom: 'Temps modernes', repere: 'de 1492 à 1789' },
  { id: 'contemporaine', nom: 'Époque contemporaine', repere: 'de 1789 à aujourd’hui' },
];
export const periode = (id) => PERIODES.find((p) => p.id === id);
