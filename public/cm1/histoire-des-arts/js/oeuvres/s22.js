// Semaine 22 : la légende arthurienne. L'image vient d'un manuscrit de la BnF (français 112, tome 3, folio 5). Sources : README.md. Dictée dessinée : texte de Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q22 } from './q22.js';
import { X22 } from './x22.js';
export const S22 = {
  id: '22', pret: true,
  noms: { auteur: 'Artiste' },
  image: { l: 1000, h: 1429, alt: 'Une page de manuscrit : du texte ancien, une bordure de fleurs et, au centre, des chevaliers assis autour d’une grande table ronde où apparaît le Graal.', legende: 'Le Graal apparaît à la Table ronde, vers 1470', credit: 'Bibliothèque nationale de France. Domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Entre dans le grand château de Camelot pour assister à l’une des réunions les plus secrètes et mystérieuses de la légende arthurienne. Devant toi, dans une salle solennelle, de nobles chevaliers couronnés sont assis tout autour d’une immense table ronde recouverte d’une nappe blanche.',
      'Au centre de cette table, un grand espace vide laisse apparaître une étrange lueur : le Saint Graal vient de se manifester dans une lumière divine et dorée, enveloppé d’un fin tissu.',
      'Les chevaliers, vêtus de lourds manteaux rouges, bleus et dorés, joignent leurs mains pour prier ou lèvent les yeux vers le ciel, impressionnés par ce miracle.',
      'Tout autour de cette magnifique scène, la page du manuscrit est décorée d’une splendide bordure de vignes fines, de petites fleurs colorées et de détails dorés, comme un écrin de nature fantastique entourant les secrets de la Table Ronde.',
    ],
    consigne: ['Sur ta feuille, trace au crayon la forme d’un grand ovale pour représenter la Table Ronde vue d’un peu plus haut.', 'Dessine les silhouettes des chevaliers tout autour, assis sur leurs sièges en bois, et au centre de la table, une coupe mystérieuse d’où s’échappent des rayons de lumière.', 'N’hésite pas à tracer une jolie bordure fleurie tout autour de ton dessin pour décorer ta page comme l’enlumineur du Moyen Âge !', 'Comment imagines-tu cette réunion légendaire ?'],
  },
  presentation: 'Le roi Arthur est le héros d’une très vieille légende. Ses chevaliers se réunissent autour de la Table ronde. Ils partent à la recherche du Graal, un objet sacré. Cette image est une enluminure : une peinture dans un livre du Moyen Âge, fait à la main vers 1470. Le Graal apparaît au milieu de la table.',
  observe: [
    'C’est une page de livre, avec du texte écrit à la main sur deux colonnes.',
    'Au milieu, des hommes sont assis autour d’une grande table ronde.',
    'La nappe est blanche. Le Graal brille au centre, dans une lumière.',
    'Beaucoup de personnages portent une couronne. Certains joignent les mains.',
    'Leurs habits sont rouges, bleus, verts et dorés.',
    'Tout autour, la bordure est décorée de fleurs, de fruits et de feuilles.',
  ],
  idee: 'La légende du roi Arthur est racontée dans des livres du Moyen Âge. Cette image montre le Graal qui apparaît à la Table ronde.',
  mots: [
    ['une légende', 'une histoire merveilleuse, racontée depuis très longtemps'],
    ['un chevalier', 'au Moyen Âge, un guerrier à cheval au service d’un seigneur'],
    ['le Graal', 'dans la légende, une coupe sacrée et mystérieuse'],
    ['une quête', 'une longue recherche'],
    ['une enluminure', 'une peinture qui décore un livre du Moyen Âge'],
    ['un manuscrit', 'un livre écrit à la main'],
    ['un copiste', 'une personne qui recopiait les livres à la main'],
  ],
  savoir: [
    'À une table ronde, il n’y a pas de première place : tous les chevaliers sont égaux.',
    'L’écrivain Chrétien de Troyes raconte leurs aventures au XIIe siècle. C’est lui qui parle le premier du Graal.',
    'L’enlumineur a peint ces chevaliers avec les habits de son époque, le XVe siècle.',
    'Quelques héros : Lancelot, Perceval, Galaad, l’enchanteur Merlin, la fée Morgane et la reine Guenièvre.',
  ],
  pieges: [
    'On n’a <b>aucune preuve</b> que le roi Arthur a existé.',
    'La légende est du <b>XIIe siècle</b>. L’image, elle, a été peinte <b>vers 1470</b>, 300 ans plus tard.',
    'Ce n’est <b>pas un tableau</b> : c’est la page d’un <b>livre</b>.',
  ],
  details: { table: { x: 143, y: 352, w: 687, h: 655, nom: 'la Table ronde' }, graal: { x: 380, y: 575, w: 220, h: 135, nom: 'le Graal' }, bordure: { x: 385, y: 1160, w: 230, h: 170, nom: 'les fleurs de la bordure' }, lettre: { x: 135, y: 1035, w: 120, h: 115, nom: 'une lettre décorée' } },
  methode: [
    ['Je regarde l’ensemble', 'Je sépare trois choses : le <b>texte</b>, l’<b>image</b> et la <b>bordure</b>.', null],
    ['Je m’approche de l’image', 'Je cherche le <b>centre</b> : tous les regards et la lumière m’y conduisent.', ['table', 'graal']],
    ['Je regarde le décor', 'Je cherche les <b>fleurs</b>, les <b>fruits</b> et les grandes <b>lettres</b> décorées.', ['bordure', 'lettre']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Je suis curieux, car je voudrais savoir ce qu’est le Graal. »', null],
  ],
  banque: {
    communs: ['un chevalier', 'une table', 'une coupe', 'une couronne', 'une légende', 'un livre', 'une bordure', 'une quête', 'un roi', 'une lumière', 'une prière'],
    propres: ['Arthur', 'Lancelot', 'Merlin', 'le Graal'],
    verbes: ['apparaître', 'briller', 'prier', 'chercher', 'se réunir', 'raconter', 'copier', 'enluminer'],
    adjectifs: ['légendaire', 'rond', 'sacré', 'noble', 'merveilleux', 'fleuri', 'mystérieux', 'médiéval', 'brillant'],
    invariables: ['autour', 'au centre', 'ensemble', 'soudain', 'autrefois', 'parmi'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : ce que c’est, sa date, et la légende qu’elle raconte.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre est…', 'Elle a été peinte…', 'Elle raconte…', 'On y voit…'], aide: ['une enluminure', 'un manuscrit', 'le roi Arthur', 'un chevalier', 'le Graal'],
      paras: ['Cette œuvre est une page de livre. Elle raconte la légende du roi Arthur.', 'C’est une enluminure, peinte à la main vers 1470. Elle est à la Bibliothèque nationale de France, à Paris.', 'On y voit les chevaliers de la Table ronde. Le Graal apparaît au milieu d’eux. Ensuite, ils partiront à sa recherche.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris la page : l’image du centre, puis ce qu’il y a autour.', rappel: 'Je commence par l’image. J’ajoute des adjectifs.',
      debuts: ['Au milieu de la page,…', 'Les chevaliers…', 'Sur la table,…', 'Autour de l’image,…'], aide: ['une table', 'rond', 'une couronne', 'au centre', 'une bordure', 'fleuri'],
      paras: ['Au milieu de la page, des chevaliers sont assis autour d’une table ronde.', 'Les chevaliers portent des couronnes et de beaux habits rouges, bleus et verts. Certains prient.', 'Au centre de la table, le Graal brille. Autour de l’image, il y a du texte ancien et une bordure fleurie. On reconnaît des fraises et des feuilles bleues.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Tu es un chevalier de la Table ronde. Le Graal apparaît. Que ressens-tu ?', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Quand le Graal apparaît, je…', 'Je suis…', 'Autour de moi,…', 'Je décide de…'], aide: ['merveilleux', 'briller', 'une quête', 'parce que', 'soudain'],
      paras: ['Je suis émerveillé. Une lumière brille sur la table.', 'Je suis émerveillé parce que je n’ai jamais vu une chose aussi belle.', 'Autour de moi, tout le monde se tait. Soudain, le Graal disparaît. Je décide de partir à sa recherche, même si la route est dangereuse.'] },
  ],
  videos: [
    { son: true, titre: 'La légende du roi Arthur, épisode 1', source: 'Les Odyssées, France Inter, histoire à écouter, 16 min', url: 'https://www.youtube.com/watch?v=lwz4-7ni5-w' },
    { son: true, titre: 'La légende du roi Arthur, épisode 2', source: 'Les Odyssées, France Inter, histoire à écouter, 18 min', url: 'https://www.youtube.com/watch?v=0LjATwLOgWw' },
    { son: true, titre: 'La puissante fée Morgane', source: 'Les Odyssées, France Inter, histoire à écouter, 20 min', url: 'https://www.youtube.com/watch?v=WO2wDw8caoM' },
  ],
  qcm: Q22, exercices: X22,
};
