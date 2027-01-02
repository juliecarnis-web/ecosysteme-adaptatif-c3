// Semaine 16 : le château de Versailles, côté jardin. Sources : README.md. Dictée dessinée : texte de Julie, adapté au côté jardin que montre la photo (écart n° 4, accord de Julie) : voir README. Le reste est rédigé par Claude, validé par Julie.
import { Q16 } from './q16.js';
import { X16 } from './x16.js';
export const S16 = {
  id: '16', pret: true,
  noms: { auteur: 'Architectes' },
  image: { l: 1400, h: 1050, alt: 'La façade du château de Versailles côté jardin : une longue façade de pierre claire avec des dizaines de fenêtres, qui se reflète dans un bassin.', legende: 'Le château de Versailles, côté jardin', credit: 'Photo : Antigone059, CC BY-SA 3.0 (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Imagine-toi au bord d’un immense bassin qui brille de mille feux sous les rayons du soleil. Devant toi s’étend le plus somptueux et le plus grandiose des palais : le château de Versailles, la demeure du Roi-Soleil.',
      'Sa façade de pierre, d’une longueur infinie, est rythmée par des dizaines de hautes fenêtres majestueuses qui reflètent la lumière. Les toits sont ornés de statues et de vases de pierre qui semblent toucher le ciel.',
      'Autour du château, le regard s’évade sur des jardins extraordinaires : de grandes allées géométriques, des bassins d’eau immenses où s’élancent des jets d’eau et des statues de dieux grecs en or, le tout entouré de forêts de verdure parfaitement taillées. Tout ici exprime la démesure, la symétrie et la puissance royale.',
    ],
    consigne: ['Sur ta feuille, trace au crayon la silhouette de ce château symétrique et ses dizaines de fenêtres alignées.', 'Devant lui, dessine un grand bassin rond avec un jet d’eau qui s’élance vers le ciel, entouré de petites silhouettes de haies taillées et de statues.', 'Comment imagines-tu ce palais de l’or et du soleil ?'],
  },
  presentation: 'Versailles était d’abord un petit château de chasse, construit pour Louis XIII. Son fils Louis XIV, le Roi-Soleil, en fait un immense palais. Il s’y installe avec sa cour en 1682. Les architectes sont Louis Le Vau, puis Jules Hardouin-Mansart. André Le Nôtre dessine les jardins. Versailles montre la puissance du roi.',
  observe: [
    'La façade est très longue et droite. Elle est en pierre claire.',
    'Il y a trois niveaux de fenêtres, bien alignées.',
    'Celles du milieu sont les plus hautes.',
    'Des colonnes décorent la façade.',
    'Sur le toit, il y a des statues et des vases.',
    'Devant, le château se reflète dans un bassin, comme dans un miroir.',
  ],
  idee: 'Louis XIV transforme Versailles en un immense palais, au XVIIe siècle. Il y vit avec sa cour à partir de 1682.',
  mots: [
    ['un palais', 'un très grand et très riche château, pour un roi'],
    ['la cour', 'les gens qui vivent autour du roi'],
    ['un courtisan', 'une personne qui vit à la cour et cherche à plaire au roi'],
    ['une colonne', 'un grand pilier rond'],
    ['un bassin', 'une pièce d’eau dans un jardin'],
    ['un jardin à la française', 'un jardin aux formes géométriques, où les plantes sont taillées'],
    ['le Roi-Soleil', 'le surnom de Louis XIV'],
  ],
  savoir: [
    'La pièce la plus célèbre est la galerie des Glaces. Elle mesure 73 mètres et compte 357 miroirs.',
    'Le côté ville est en brique et en pierre. Le côté jardin, celui de la photo, est tout en pierre.',
    'La cour vit à Versailles jusqu’en octobre 1789, au début de la Révolution française.',
    'Il y a plus de deux cents sculptures dans le parc.',
  ],
  pieges: [
    'Versailles n’est <b>pas un château fort</b> : c’est un palais, sans tours ni remparts.',
    'Ce n’est <b>pas Louis XIV qui a construit le premier château</b>, mais son père, Louis XIII.',
    'Le roi n’y vivait <b>pas seul</b> : des milliers de personnes y vivaient ou y travaillaient.',
  ],
  details: { milieu: { x: 480, y: 145, w: 230, h: 330, nom: 'le milieu de la façade' }, toit: { x: 650, y: 90, w: 720, h: 140, nom: 'les statues du toit' }, reflet: { x: 30, y: 515, w: 1340, h: 360, nom: 'le reflet' } },
  methode: [
    ['Je regarde l’ensemble', 'Je cherche les <b>lignes</b>. Ici, tout est droit, long et régulier.', null],
    ['Je m’approche des détails', 'Je compte les <b>niveaux</b> et je cherche ce qui se répète : les fenêtres, les colonnes.', ['milieu']],
    ['Je cherche ce que le roi veut montrer', 'Un palais si grand, c’est un <b>message</b> : « Je suis le plus puissant. »', null],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Je suis étonné, car la façade n’en finit pas. »', null],
  ],
  banque: {
    communs: ['un palais', 'un roi', 'une façade', 'une fenêtre', 'une colonne', 'une statue', 'un bassin', 'un jardin', 'un reflet', 'un miroir', 'un courtisan'],
    propres: ['Versailles', 'Louis XIV', 'le Roi-Soleil', 'Le Nôtre'],
    verbes: ['régner', 'agrandir', 'refléter', 'éblouir', 'aligner', 'décorer', 'se promener', 'admirer'],
    adjectifs: ['royal', 'somptueux', 'long', 'symétrique', 'doré', 'majestueux', 'riche', 'régulier', 'grandiose'],
    invariables: ['devant', 'sur', 'partout', 'autrefois', 'très', 'autour'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente le château : son nom, le lieu, l’époque, et le roi qui l’a transformé.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Ce château s’appelle…', 'Il se trouve…', 'Le roi Louis XIV…', 'Les architectes sont…'], aide: ['le château de Versailles', 'Louis XIV', 'un palais', 'la cour', 'un architecte'],
      paras: ['Ce château s’appelle Versailles. Il se trouve près de Paris.', 'Au XVIIe siècle, le roi Louis XIV a agrandi le petit château de son père. Il en a fait un palais.', 'Il s’y est installé avec sa cour en 1682. Les architectes sont Louis Le Vau et Jules Hardouin-Mansart. Le palais montre la puissance du roi.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris la façade, puis ce qu’il y a devant.', rappel: 'Je décris d’abord la façade, puis le bassin. J’ajoute des adjectifs.',
      debuts: ['La façade est…', 'On voit…', 'Sur le toit,…', 'Devant le château,…'], aide: ['une fenêtre', 'une colonne', 'une statue', 'symétrique', 'un bassin', 'un reflet'],
      paras: ['La façade est très longue. Elle est en pierre claire.', 'On voit des dizaines de fenêtres bien alignées. Il y a aussi des colonnes blanches.', 'Sur le toit, des statues et des vases se détachent sur le ciel bleu. Devant le château, l’eau d’un bassin fait comme un miroir. On voit deux châteaux au lieu d’un.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Aurais-tu aimé vivre à Versailles, à la cour du roi ? Explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['J’aurais aimé…', 'Je n’aurais pas aimé…', 'Devant ce palais, je me sens…', 'Je pense que…'], aide: ['un courtisan', 'somptueux', 'parce que', 'se promener', 'mais'],
      paras: ['J’aurais aimé vivre à Versailles.', 'J’aurais aimé y vivre parce que j’aurais joué dans les jardins et vu les jets d’eau.', 'Mais je n’aurais pas aimé obéir au roi toute la journée. Je pense que ce palais est beau, mais qu’il a coûté beaucoup de travail.'] },
  ],
  videos: [{ titre: 'Versailles, de Louis XIII à la Révolution', source: 'Lumni Enseignement (page pour les enseignants)', url: 'https://enseignants.lumni.fr/fiche-media/00000006030/versailles-de-louis-xiii-a-la-revolution.html' }, { titre: 'Il était une fois Versailles', source: 'Château de Versailles, YouTube, 10 min', url: 'https://www.youtube.com/watch?v=T2b8W_VMx8k' }],
  qcm: Q16, exercices: X16,
};
