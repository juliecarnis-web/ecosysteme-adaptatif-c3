// Semaine 25 : Le Bassin aux nymphéas, version de Londres. Sources : README.md. Dictée dessinée : texte de Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q25 } from './q25.js';
import { X25 } from './x25.js';
export const S25 = {
  id: '25', pret: true,
  dimensions: '88 cm de haut, 93 cm de large',
  image: { l: 1200, h: 1164, alt: 'Un étang couvert de nénuphars roses, blancs et jaunes. Un pont en bois bleu et vert passe au-dessus. Tout autour, des herbes hautes et un saule pleureur.', credit: 'Domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Laisse-toi transporter au cœur d’un jardin japonais secret et verdoyant, à Giverny, par un doux matin d’été. Devant toi, le soleil commence à percer à travers le feuillage des saules pleureurs dont les longues branches retombent délicatement comme des cheveux de verdure.',
      'C’est Le Bassin aux nymphéas de Claude Monet. L’eau calme du bassin, d’un vert et d’un bleu profonds, ressemble à un miroir magique qui reflète le ciel et la nature environnante.',
      'À la surface, de petits îlots de nénuphars, les nymphéas, flottent paisiblement, parsemés de touches de fleurs roses, jaunes et blanches qui semblent posées sur l’eau comme des étoiles colorées.',
      'Au-dessus de cette eau tranquille, un élégant pont en bois vert, tout en courbe, enjambe le bassin, entouré de roseaux et d’herbes hautes. Tout ici n’est que calme, fraîcheur et lumière vacillante.',
    ],
    consigne: ['Sur ta feuille, trace au crayon la jolie courbe arrondie du pont en bois qui traverse le dessin d’un côté à l’autre.', 'En dessous du pont, dessine la surface de l’eau avec des petits ovales plats pour représenter les feuilles de nymphéas qui flottent.', 'Tu peux ajouter des petites fleurs sur ces feuilles et, tout autour, dessiner les lignes pendantes des branches de saules pleureurs qui caressent le décor.', 'Comment imagines-tu ce havre de paix au cœur de la nature ?'],
  },
  presentation: 'Claude Monet a peint ce tableau en 1899, à Giverny, en Normandie. Il montre son propre jardin : un bassin couvert de nymphéas et un pont de style japonais. Monet peint par petites touches de couleur, pour montrer la lumière et les reflets. C’est un peintre impressionniste.',
  observe: [
    'Un pont traverse le tableau. Il forme une grande courbe.',
    'Il est bleu et vert.',
    'Sous le pont, l’eau est couverte de nymphéas.',
    'Les fleurs sont roses, blanches et jaunes.',
    'À gauche, les branches d’un saule pleureur retombent.',
    'On ne voit ni le ciel, ni personne.',
    'De près, on voit des petites touches de peinture.',
  ],
  idee: 'Claude Monet, peintre impressionniste, a peint son jardin de Giverny en 1899 : le pont japonais et les nymphéas.',
  mots: [
    ['un nymphéa', 'un nénuphar : une plante qui flotte sur l’eau'],
    ['un bassin', 'une petite étendue d’eau dans un jardin'],
    ['un reflet', 'l’image d’une chose dans l’eau ou dans un miroir'],
    ['une touche', 'une petite trace de pinceau'],
    ['l’impressionnisme', 'une façon de peindre qui montre la lumière et l’instant'],
    ['un saule pleureur', 'un arbre dont les branches tombent vers le sol'],
    ['une série', 'plusieurs œuvres sur le même sujet'],
  ],
  savoir: [
    'En 1893, Monet achète un terrain près de sa maison, à Giverny. Il y fait creuser ce bassin.',
    'En 1899, il peint plusieurs fois le même pont. C’est une série.',
    'Il a peint environ 250 tableaux de nymphéas.',
    'Monet aimait l’art du Japon. Son pont le montre.',
    'Ce tableau est à Londres. D’autres tableaux du même pont sont à Paris et à New York.',
  ],
  pieges: [
    'Un nymphéa n’est <b>pas une nymphe</b> : c’est une <b>fleur</b>.',
    'Ce jardin n’est <b>pas au Japon</b> : il est en <b>France</b>.',
    'Il n’y a <b>pas un seul</b> tableau de ce pont : Monet en a peint <b>plusieurs</b>.',
  ],
  details: { pont: { x: 0, y: 225, w: 1200, h: 340, nom: 'le pont' }, fleurs: { x: 600, y: 640, w: 380, h: 140, nom: 'les fleurs de nymphéas' }, saule: { x: 0, y: 0, w: 480, h: 260, nom: 'le saule pleureur' }, herbes: { x: 860, y: 430, w: 330, h: 330, nom: 'les herbes hautes' } },
  methode: [
    ['Je regarde de loin', 'De loin, je reconnais un <b>pont</b>, de l’<b>eau</b> et des <b>fleurs</b>.', ['pont']],
    ['Je regarde de très près', 'De près, tout devient des <b>touches</b> de couleur.', ['fleurs']],
    ['Je cherche la lumière', 'Je compare les endroits <b>clairs</b> et les endroits <b>sombres</b>.', ['saule', 'herbes']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Je me sens calme, car l’eau ne bouge pas. »', null],
  ],
  banque: {
    communs: ['un pont', 'un bassin', 'une fleur', 'l’eau', 'un reflet', 'un jardin', 'un saule', 'la lumière', 'une herbe', 'une feuille', 'un peintre'],
    propres: ['Monet', 'Giverny', 'Londres', 'le Japon'],
    verbes: ['flotter', 'refléter', 'briller', 'retomber', 'peindre', 'traverser', 'se reposer', 'fleurir'],
    adjectifs: ['calme', 'vert', 'fleuri', 'frais', 'lumineux', 'paisible', 'arrondi', 'rose', 'impressionniste'],
    invariables: ['au-dessus', 'en dessous', 'autour', 'doucement', 'partout', 'parmi'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son auteur, sa date, et le lieu qu’elle montre.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Ce tableau s’appelle…', 'Il a été peint par…', 'Il montre…', 'On peut le voir…'], aide: ['Le Bassin aux nymphéas', 'Claude Monet', '1899', 'un jardin', 'Giverny'],
      paras: ['Ce tableau s’appelle Le Bassin aux nymphéas. Il a été peint par Claude Monet.', 'Monet l’a peint en 1899. C’est une huile sur toile. C’est un tableau impressionniste.', 'Il montre le jardin du peintre, à Giverny, en Normandie. On peut le voir à la National Gallery, à Londres.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris le tableau : le pont, l’eau, puis les plantes.', rappel: 'Je vais du pont vers le bas, puis je regarde autour. J’ajoute des adjectifs.',
      debuts: ['Au milieu, un pont…', 'En dessous,…', 'Les fleurs…', 'Tout autour,…'], aide: ['un pont', 'arrondi', 'en dessous', 'une fleur', 'un saule', 'autour'],
      paras: ['Au milieu, un pont courbe traverse le tableau. Il est bleu et vert.', 'En dessous, l’eau est calme. Elle est couverte de feuilles et de fleurs.', 'Les fleurs sont roses, blanches et jaunes. Tout autour, il y a des herbes hautes et un saule pleureur. L’eau reflète les plantes.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Tu es sur le pont de Monet. Que ressens-tu ?', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Sur le pont, je me sens…', 'J’entends…', 'L’eau me fait penser à…', 'J’aimerais…'], aide: ['calme', 'frais', 'se reposer', 'parce que', 'la lumière'],
      paras: ['Sur le pont, je me sens calme.', 'Je suis calme parce que l’eau ne bouge pas et que tout est vert.', 'J’entends des grenouilles et des oiseaux. L’eau me fait penser à un miroir. J’aimerais m’asseoir dans l’herbe et rester là tout l’après-midi.'] },
  ],
  videos: [
    { titre: 'Une œuvre novatrice, les Nymphéas', source: 'Canopé Île-de-France, YouTube, 3 min', url: 'https://www.youtube.com/watch?v=MFuf26vh3n4' },
    { titre: 'Le Bassin aux nymphéas de Claude Monet', source: 'YouTube, 3 min', url: 'https://www.youtube.com/watch?v=ynMMradwLhE' },
  ],
  qcm: Q25, exercices: X25,
};
