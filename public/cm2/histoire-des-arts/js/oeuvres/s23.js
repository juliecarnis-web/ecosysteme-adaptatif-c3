// Semaine 23 : La Joconde. Sources : README.md. Textes de la dictée dessinée : de Julie (site « hida-c3 », page 23). Le reste est rédigé par Claude, validé par Julie.
import { Q23 } from './q23.js';
import { X23 } from './x23.js';
export const S23 = {
  id: '23', pret: true,
  dimensions: '77 cm de haut, 53 cm de large',
  image: { l: 1000, h: 1490, alt: 'La Joconde : une femme assise, les mains posées l’une sur l’autre, sourit à peine devant un paysage.', credit: 'Musée du Louvre, Paris. Photo : C2RMF, domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Imagine-toi dans l’atelier du grand génie de la Renaissance, Léonard de Vinci. Devant toi se dresse le portrait le plus célèbre et le plus mystérieux de toute l’histoire de l’art : La Joconde.',
      'Une jeune femme, Mona Lisa, est assise, le corps légèrement de trois quarts et son visage tourné vers toi. Ses mains douces et délicates sont croisées au premier plan avec une grâce infinie. Elle porte un voile sombre et translucide sur ses cheveux, et une robe aux plis de tissu très fins.',
      'Mais ce qui fascine le monde entier depuis des siècles, c’est son visage : un sourire presque invisible flotte sur ses lèvres, et ses yeux semblent te suivre, peu importe où tu te places.',
      'Derrière elle, un paysage fantastique de montagnes, de chemins sinueux et de rivières bleutées se perd dans une brume légère, créant une atmosphère de rêve et de mystère absolu.',
    ],
    consigne: [
      'Sur ta feuille, trace au crayon la silhouette de Mona Lisa, ses cheveux longs qui encadrent son visage et ses mains posées l’une sur l’autre au premier plan.',
      'Dessine ensuite ses yeux attentifs et l’esquisse de son mystérieux sourire.',
      'À l’arrière-plan, imagine un décor de nature sauvage avec un petit pont de pierre et une rivière qui serpente entre des montagnes rocheuses.',
      'Comment imagines-tu ce regard qui semble lire dans tes pensées ?',
    ],
  },
  // Petit texte de présentation : leçon et fiche A4.
  presentation: 'La Joconde est un portrait peint par Léonard de Vinci, un grand artiste italien de la Renaissance. Il le commence en 1503. On y voit Lisa Gherardini, une femme de Florence, en Italie. Elle nous regarde et sourit à peine. En 1518, le roi François Ier achète le tableau. Il est aujourd’hui au musée du Louvre, à Paris.',
  observe: [
    'Une femme est assise. On la voit jusqu’à la taille.',
    'Son corps est tourné sur le côté, son visage est presque de face. Elle nous regarde.',
    'Ses deux mains sont posées l’une sur l’autre, devant elle.',
    'Un voile très fin couvre ses cheveux. Une broderie orne le haut de sa robe.',
    'Derrière elle, il y a un paysage sans personne : un chemin qui tourne, un pont, de l’eau et des montagnes.',
    'En bas du paysage, les couleurs sont chaudes. En haut, elles sont froides.',
  ],
  idee: 'François Ier achète le portrait en 1518. C’est pourquoi il est en France.',
  mots: [
    ['un portrait', 'l’image d’une personne'],
    ['de trois quarts', 'tourné un peu sur le côté, ni de face, ni de profil'],
    ['le premier plan', 'ce qui est le plus près de nous dans l’image'],
    ['l’arrière-plan', 'ce qui est le plus loin dans l’image, au fond'],
    ['la peinture à l’huile', 'une peinture faite de couleurs en poudre mélangées avec de l’huile'],
    ['le sfumato', 'une façon de peindre des contours doux, comme dans la fumée ; c’est un mot italien'],
    ['la Renaissance', 'une période où les artistes, d’abord en Italie, créent un art nouveau ; Léonard de Vinci y vit'],
  ],
  savoir: [
    'Pourquoi ce nom ? Le mari de Lisa s’appelle Francesco del Giocondo. « La Joconde », c’est la femme de Giocondo.',
    'On dit aussi « Mona Lisa ». En italien ancien, cela veut dire « madame Lisa ».',
    'En 1911, un Italien vole le tableau au Louvre. On le retrouve deux ans plus tard à Florence. Tous les journaux en parlent : La Joconde devient encore plus célèbre.',
  ],
  pieges: [
    'La Joconde n’est pas peinte sur une toile. Elle est peinte sur du <b>bois</b>, du peuplier.',
    'Le tableau est petit : <b>77 cm</b> de haut et <b>53 cm</b> de large.',
    'Léonard de Vinci est italien. Mais son tableau est en France, car un roi de France l’a acheté.',
  ],
  // Détails : position dans l'image, en pixels sur une image de 1000 × 1490.
  details: {
    sourire: { x: 360, y: 405, w: 190, h: 125, nom: 'le sourire' },
    mains: { x: 215, y: 1075, w: 390, h: 290, nom: 'les mains' },
    pont: { x: 760, y: 630, w: 200, h: 130, nom: 'le pont' },
    chemin: { x: 60, y: 640, w: 200, h: 205, nom: 'le chemin qui tourne' },
    broderie: { x: 300, y: 730, w: 290, h: 150, nom: 'la broderie de la robe' },
    manche: { x: 95, y: 1030, w: 230, h: 190, nom: 'la manche' },
    montagnes: { x: 690, y: 230, w: 290, h: 210, nom: 'les montagnes' },
  },
  // La méthode de la leçon : regarder une œuvre en quatre étapes.
  methode: [
    ['Je regarde l’ensemble', 'Je me demande : qu’est-ce que je vois en premier ? Ici, je vois une femme assise. C’est un <b>portrait</b>.', null],
    ['Je m’approche des détails', 'Je cherche les petites choses : le <b>sourire</b>, le <b>voile</b>, les <b>mains</b>, le <b>pont</b> dans le paysage.', ['sourire', 'mains', 'pont']],
    ['Je cherche comment c’est fait', 'Je lis le cartel : peinture à l’<b>huile</b>, sur <b>bois</b>. Je regarde les contours : ils sont doux. C’est le <b>sfumato</b>.', ['montagnes', 'manche']],
    ['Je dis ce que je ressens', 'Il n’y a pas une seule bonne réponse. Je donne mon avis et j’explique <b>pourquoi</b> : « Je trouve ce tableau mystérieux, car on ne sait pas pourquoi elle sourit. »', null],
  ],
  banque: {
    communs: ['un portrait', 'une femme', 'un visage', 'un sourire', 'un regard', 'des mains', 'un voile', 'une robe', 'une broderie', 'un paysage', 'un chemin', 'un pont', 'des montagnes', 'la brume'],
    propres: ['Léonard de Vinci', 'Lisa Gherardini', 'Mona Lisa', 'François Ier', 'le Louvre', 'Florence'],
    verbes: ['sourire', 'regarder', 'observer', 'poser', 'porter', 'peindre', 'représenter', 'imaginer'],
    adjectifs: ['célèbre', 'mystérieux', 'calme', 'doux', 'délicat', 'sombre', 'flou', 'lointain', 'fin'],
    invariables: ['devant', 'derrière', 'au loin', 'presque', 'doucement', 'à peine'],
  },
  // Production écrite : trois parties. Débuts de phrases, puis un exemple.
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son auteur, sa date et le lieu où on peut la voir.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'C’est un portrait peint par…', 'Il l’a commencé en…', 'On peut le voir…'],
      aide: ['un portrait', 'Léonard de Vinci', '1503', 'le musée du Louvre', 'peindre'],
      paras: ['Cette œuvre s’appelle La Joconde. Elle est de Léonard de Vinci.', 'C’est un portrait peint à l’huile sur du bois. Léonard de Vinci le commence en 1503, à l’époque de la Renaissance.', 'On peut le voir au musée du Louvre, à Paris. Il est en France car le roi François Ier l’a acheté en 1518.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris l’œuvre : ce que tu vois devant, puis ce que tu vois derrière.', rappel: 'Je décris d’abord le premier plan, puis l’arrière-plan. J’ajoute des adjectifs.',
      debuts: ['Au premier plan, on voit…', 'Elle porte…', 'Ses mains…', 'Derrière elle,…', 'Les couleurs sont…'],
      aide: ['au premier plan', 'à l’arrière-plan', 'un voile', 'un paysage', 'lointain', 'sombre'],
      paras: ['Au premier plan, on voit une femme assise. Ses mains sont posées l’une sur l’autre.', 'Elle porte une robe sombre et un voile fin sur ses cheveux. Elle nous regarde et sourit à peine.', 'À l’arrière-plan, un chemin tourne et un petit pont traverse l’eau. Au loin, des montagnes bleutées se perdent dans la brume.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu ressens devant cette œuvre et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Devant cette œuvre, je ressens…', 'Elle me fait penser à…', 'J’aime… parce que…', 'Je me demande si…'],
      aide: ['mystérieux', 'calme', 'je ressens', 'parce que', 'imaginer'],
      paras: ['Devant ce tableau, je me sens calme.', 'Je me sens calme parce que la femme ne bouge pas et que les couleurs sont douces.', 'Son sourire me semble aussi mystérieux. On ne sait pas à quoi elle pense. Je me demande si elle est heureuse ou un peu triste.'] },
  ],
  videos: [
    { titre: 'La Joconde', source: 'Lumni', url: 'https://www.lumni.fr/video/la-joconde' },
    { titre: 'Léonard de Vinci, Quelle Histoire – TV5 Monde', source: 'Tube cycle 3, Éducation nationale', url: 'https://tube-cycle-3.apps.education.fr/videos/watch/421996d2-089e-440f-95db-9ba2e8b18a90' },
  ],
  qcm: Q23, exercices: X23,
};
