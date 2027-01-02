// Semaine 24 : la Victoire de Samothrace. Sources : README.md. Dictée dessinée : texte de Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q24 } from './q24.js';
import { X24 } from './x24.js';
export const S24 = {
  id: '24', pret: true,
  dimensions: 'Environ 5 m de haut avec le bateau',
  image: { l: 1000, h: 1328, alt: 'Une statue de femme ailée, sans tête ni bras, debout sur l’avant d’un bateau en pierre grise. Sa robe semble collée par le vent.', credit: 'Photo : Shonagon, CC0 (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Laisse-toi transporter au sommet d’une falaise sauvage de l’île grecque de Samothrace, face à une mer déchaînée. Soudain, au milieu des vagues et des embruns, une divinité ailée descend du ciel pour se poser sur la proue d’un navire de guerre en pierre.',
      'C’est la Victoire de Samothrace. Bien qu’elle ait perdu sa tête et ses bras au fil des siècles, cette statue de marbre blanc semble plus vivante et dynamique que n’importe quelle autre.',
      'Un vent puissant et invisible souffle contre elle, collant son vêtement de tissu très fin contre son corps et faisant tourbillonner les plis de sa robe autour de ses jambes. Ses deux ailes immenses et plumeuses sont déployées vers l’arrière, prêtes à braver la tempête.',
      'Tout dans sa silhouette penche vers l’avant dans un élan de triomphe, de force et de liberté absolue.',
    ],
    consigne: ['Sur ta feuille, trace au crayon la silhouette de la Victoire debout, le buste penché vers l’avant. Dessine ses deux grandes ailes déployées de chaque côté de son dos, s’élevant vers le ciel.', 'Pour donner l’impression du vent, dessine de grandes lignes courbes sur sa robe pour représenter les plis du tissu qui s’envolent vers l’arrière, et pose ses pieds sur une forme triangulaire qui rappelle l’avant d’un bateau.', 'Comment imagines-tu ce vol majestueux au-dessus des vagues ?'],
  },
  presentation: 'La Victoire de Samothrace est une statue grecque en marbre, sculptée vers 190 avant Jésus-Christ. Elle représente Niké, la déesse de la victoire. Elle se pose sur l’avant d’un bateau, sans doute après une bataille gagnée en mer. On l’a retrouvée en morceaux sur l’île de Samothrace, en Grèce, en 1863.',
  observe: [
    'C’est une femme avec de grandes ailes.',
    'Elle n’a plus de tête, ni de bras.',
    'Elle se tient debout sur l’avant d’un bateau.',
    'Sa robe est très fine. Le vent la colle contre son corps.',
    'Les plis du tissu s’envolent derrière elle.',
    'La statue est en marbre blanc. Le bateau est en marbre gris.',
  ],
  idee: 'La Victoire de Samothrace est une statue grecque de l’Antiquité. Elle montre Niké, la déesse de la victoire, qui se pose sur un bateau.',
  mots: [
    ['le marbre', 'une pierre dure et brillante, utilisée pour sculpter'],
    ['une déesse', 'un dieu femme, dans les mythologies'],
    ['une proue', 'l’avant d’un bateau'],
    ['un drapé', 'les plis d’un tissu, dans une œuvre'],
    ['un sanctuaire', 'un lieu sacré où l’on priait les dieux'],
    ['un fragment', 'un morceau d’une chose cassée'],
    ['une restauration', 'le travail qui répare et nettoie une œuvre abîmée'],
  ],
  savoir: [
    'Charles Champoiseau, un Français, découvre la statue en 1863. Elle est cassée en plus de 100 morceaux.',
    'La tête n’a jamais été retrouvée.',
    'On a retrouvé sa main droite en 1950. Elle est au Louvre.',
    'Une des deux ailes, la droite, a été refaite au XIXe siècle.',
    'Elle est placée en haut d’un grand escalier du Louvre depuis les années 1880.',
    'On l’a nettoyée en 2013 et 2014 : le marbre est redevenu plus clair.',
  ],
  pieges: [
    'La Victoire n’est <b>pas un ange</b> : c’est une <b>déesse</b> grecque.',
    'La statue <b>avait une tête et des bras</b>. Ils se sont cassés.',
    'On ne connaît <b>pas le nom</b> du sculpteur.',
  ],
  details: { aile: { x: 525, y: 125, w: 275, h: 225, nom: 'une aile' }, buste: { x: 395, y: 165, w: 210, h: 240, nom: 'le buste' }, robe: { x: 405, y: 395, w: 240, h: 365, nom: 'la robe' }, bateau: { x: 25, y: 675, w: 950, h: 640, nom: 'le bateau' } },
  methode: [
    ['Je tourne autour', 'Une sculpture a <b>plusieurs côtés</b>. Je me demande ce que l’on voit par derrière.', null],
    ['Je cherche le mouvement', 'Je regarde les <b>plis</b> de la robe. D’où vient le <b>vent</b> ?', ['robe']],
    ['Je cherche ce qui manque', 'Il n’y a plus de <b>tête</b> ni de <b>bras</b>. J’imagine leur position.', ['buste']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Je la trouve forte, car elle résiste au vent. »', null],
  ],
  banque: {
    communs: ['une statue', 'une aile', 'une déesse', 'un bateau', 'le marbre', 'une robe', 'un pli', 'le vent', 'une victoire', 'une plume', 'un escalier'],
    propres: ['Niké', 'Samothrace', 'la Grèce', 'le Louvre'],
    verbes: ['voler', 'se poser', 'souffler', 'sculpter', 'triompher', 'avancer', 'résister', 'découvrir'],
    adjectifs: ['ailé', 'antique', 'majestueux', 'blanc', 'grec', 'puissant', 'cassé', 'léger', 'immense'],
    invariables: ['contre', 'en avant', 'sans', 'derrière', 'sur', 'autrefois'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, sa date, sa matière, et le lieu où on peut la voir.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette statue s’appelle…', 'Elle a été sculptée…', 'Elle représente…', 'On peut la voir…'], aide: ['la Victoire de Samothrace', 'le marbre', 'une déesse', 'l’Antiquité', 'le musée du Louvre'],
      paras: ['Cette statue s’appelle la Victoire de Samothrace. Elle est en marbre.', 'Elle a été sculptée en Grèce vers 190 avant Jésus-Christ, pendant l’Antiquité. On ne connaît pas le sculpteur.', 'Elle représente Niké, la déesse de la victoire. On peut la voir au musée du Louvre, à Paris, en haut d’un grand escalier.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris la statue : son corps, ses ailes, sa robe, puis le bateau.', rappel: 'Je décris de haut en bas. J’ajoute des adjectifs.',
      debuts: ['La déesse n’a plus…', 'Ses ailes…', 'Sa robe…', 'Sous ses pieds,…'], aide: ['une aile', 'immense', 'un pli', 'le vent', 'un bateau', 'sans'],
      paras: ['La déesse n’a plus de tête ni de bras. Elle a de grandes ailes.', 'Ses ailes sont ouvertes vers l’arrière. On voit bien les plumes.', 'Sa robe est collée à son corps par le vent, et les plis s’envolent. Sous ses pieds, il y a l’avant d’un bateau en pierre grise. On dirait qu’elle vient juste de se poser.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'La statue est cassée. Est-elle belle quand même ? Explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Je trouve cette statue…', 'Il lui manque…', 'J’imagine…', 'Devant elle, je me sens…'], aide: ['majestueux', 'cassé', 'puissant', 'parce que', 'mystérieux'],
      paras: ['Je trouve cette statue très belle, même cassée.', 'Elle est belle parce qu’elle a l’air vivante. On sent le vent dans sa robe.', 'Il lui manque la tête, alors j’imagine son visage. Je pense qu’elle sourit, car elle annonce une victoire. Devant elle, je me sens tout petit.'] },
  ],
  videos: [
    { titre: 'La Victoire de Samothrace', source: 'France 3 Corse, YouTube, 3 min', url: 'https://www.youtube.com/watch?v=VWEu54QRIEc' },
    { son: true, titre: 'La découverte de la Victoire de Samothrace', source: 'Les Odyssées du Louvre, France Inter, histoire à écouter, 19 min', url: 'https://www.youtube.com/watch?v=Q5nhXIeziDo' },
  ],
  qcm: Q24, exercices: X24,
};
