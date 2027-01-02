// Semaine 14 : les mégalithes de Carnac (un site, pas un tableau). Sources : README.md. Dictée dessinée : texte de Julie. Le reste est rédigé par Claude, validé par Julie.
// Non repris, faute de source : les feux, les cailloux cassés et les « traces vers le ciel » de la dictée (écart n° 17, validé par Julie).
import { Q14 } from './q14.js';
import { X14 } from './x14.js';
export const S14 = {
  id: '14', pret: true,
  noms: { auteur: 'Auteurs', technique: 'Architecture' },
  dimensions: 'De moins de 1 m à plus de 3 m de haut, sur 4 km',
  image: { l: 1300, h: 745, alt: 'Les alignements de Kermario, à Carnac : des files de pierres dressées dans l’herbe, devant des pins.', legende: 'Les alignements de Kermario, à Carnac', credit: 'Photo : Vassil, 2007, domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Laisse-toi transporter en Bretagne, il y a des milliers d’années, sur une immense lande sauvage balayée par le vent de l’océan.',
      'Devant toi, sous un ciel changeant, se dresse un spectacle absolument mystérieux et grandiose : des milliers de pierres géantes et grises, dressées vers les nuages. Ce sont les alignements de Carnac, érigés par les hommes de la Préhistoire.',
      'Ces blocs de roche brute, sculptés seulement par le temps et recouverts de mousse et de lichen argenté, sont plantés dans le sol en de longues lignes parallèles parfaitement régulières qui s’étirent à perte de vue.',
      'On dirait une armée silencieuse de géants de pierre veillant sur la terre depuis la nuit des temps, gardant jalousement le secret de leur création.',
    ],
    consigne: [
      'Sur ta feuille, trace au crayon la ligne douce de la colline herbeuse.',
      'Dessine ensuite ces silhouettes de pierres dressées, plus grandes au premier plan et devenant de plus en plus petites à mesure qu’elles s’alignent et s’éloignent vers l’horizon.',
      'Comment imagines-tu ce chemin de géants sous le vent de Bretagne ?',
    ],
  },
  presentation: 'Les alignements de Carnac sont en Bretagne, dans le Morbihan. À la fin de la Préhistoire, des hommes et des femmes ont planté là environ 3 000 grandes pierres, en longues files. On les appelle des menhirs. Personne ne sait exactement à quoi ils servaient. Depuis 2025, le site est inscrit au patrimoine mondial de l’Unesco.',
  observe: [
    'Des dizaines de pierres sont plantées debout dans l’herbe.',
    'Elles forment plusieurs files, presque parallèles.',
    'Chaque pierre a une forme différente. Elles ne sont pas taillées comme des briques.',
    'Les pierres sont grises. Des plantes poussent sur certaines d’entre elles.',
    'Les pierres du fond paraissent toutes petites, car elles sont loin.',
    'Derrière les files, il y a des pins. Autour, l’herbe est haute.',
  ],
  idee: 'Environ 3 000 menhirs forment les alignements de Carnac. Ils datent de la fin de la Préhistoire, vers 4500 av. J.-C.',
  mots: [
    ['un mégalithe', 'une très grande pierre, dressée ou posée par des hommes'],
    ['un menhir', 'une grande pierre plantée debout dans le sol'],
    ['un dolmen', 'un monument fait de grosses pierres, avec une dalle posée dessus comme un toit'],
    ['un alignement', 'une file d’objets placés les uns derrière les autres'],
    ['le Néolithique', 'la fin de la Préhistoire, quand les hommes deviennent agriculteurs'],
    ['le granite', 'la roche dure de Bretagne dont les menhirs sont faits'],
    ['une hypothèse', 'une explication possible, que l’on n’a pas encore prouvée'],
    ['le patrimoine mondial', 'les lieux du monde entier que l’on protège, car ils sont importants pour tous'],
  ],
  savoir: [
    'Les alignements s’étendent sur environ 4 kilomètres. Les trois plus connus s’appellent le Ménec, Kermario et Kerlescan.',
    'Les archéologues pensent que c’était un lieu sacré. C’est une hypothèse : personne n’en est sûr.',
    'Une légende raconte que ces pierres sont des soldats romains. Saint Cornély, poursuivi, les aurait changés en pierre.',
    'Ils sont plus vieux que la pyramide de Khéops, d’environ 2 000 ans.',
  ],
  pieges: [
    'Ce n’est pas une légende ou un décor : les menhirs ont été dressés par de <b>vrais hommes et femmes</b>.',
    'Ils ne datent <b>pas des Gaulois</b>. Les Gaulois vivent plus de 3 000 ans plus tard !',
    'Un <b>menhir</b> est debout. Un <b>dolmen</b> ressemble à une table.',
  ],
  details: {},
  methode: [
    ['Je regarde l’ensemble', 'Je me demande : où suis-je ? Ici, ce n’est pas un tableau. C’est un <b>lieu</b>, un <b>site</b>, que l’on peut visiter.', null],
    ['Je m’approche des détails', 'Je regarde la <b>forme</b> des pierres, leur <b>couleur</b>, leur <b>taille</b>, et la façon dont elles sont rangées.', null],
    ['Je cherche qui a fait cela, et quand', 'Je lis le cartel. Les auteurs sont <b>inconnus</b>, car à cette époque personne n’écrivait. Les archéologues font des <b>hypothèses</b>.', null],
    ['Je dis ce que je ressens', 'Il n’y a pas une seule bonne réponse. J’explique <b>pourquoi</b> : « Je me sens tout petit, car ces pierres sont là depuis plus de 6 000 ans. »', null],
  ],
  banque: {
    communs: ['un menhir', 'une pierre', 'un alignement', 'une file', 'la lande', 'l’herbe', 'le vent', 'un mystère', 'un géant', 'une armée', 'le granite', 'le lichen'],
    propres: ['Carnac', 'la Bretagne', 'le Morbihan', 'Kermario', 'l’Unesco'],
    verbes: ['dresser', 'planter', 'aligner', 'porter', 'résister', 'imaginer', 'protéger', 'veiller'],
    adjectifs: ['immense', 'gris', 'lourd', 'mystérieux', 'silencieux', 'préhistorique', 'dressé', 'rugueux', 'ancien'],
    invariables: ['debout', 'autrefois', 'au loin', 'partout', 'peut-être', 'encore'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente le site : son nom, le lieu, l’époque, et ceux qui l’ont construit.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Ce site s’appelle…', 'Il se trouve…', 'Il date de…', 'Il a été construit par…'], aide: ['les alignements de Carnac', 'la Bretagne', 'le Néolithique', 'un menhir', 'des hommes et des femmes'],
      paras: ['Ce site s’appelle les alignements de Carnac. Il se trouve en Bretagne.', 'Il date de la fin de la Préhistoire, vers 4500 av. J.-C. Il compte environ 3 000 menhirs.', 'Il a été construit par des hommes et des femmes du Néolithique. On ne connaît pas leurs noms. Depuis 2025, il est inscrit au patrimoine mondial de l’Unesco.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris le site : les pierres, puis ce qu’il y a autour.', rappel: 'Je décris d’abord les pierres, puis le paysage. J’ajoute des adjectifs.',
      debuts: ['On voit…', 'Les pierres sont…', 'Elles forment…', 'Autour, il y a…', 'Au loin,…'], aide: ['une file', 'gris', 'dressé', 'lourd', 'l’herbe', 'au loin'],
      paras: ['On voit beaucoup de grandes pierres dressées dans l’herbe.', 'Les pierres sont grises et lourdes. Chacune a une forme différente. Elles forment de longues files.', 'Au loin, les pierres paraissent toutes petites. Autour, il y a de l’herbe haute et des pins. On dirait une armée qui ne bouge plus.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu ressens devant ce site et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Devant ces pierres, je ressens…', 'Elles me font penser à…', 'Je me demande…', 'Peut-être que…'], aide: ['un mystère', 'mystérieux', 'parce que', 'peut-être', 'imaginer'],
      paras: ['Devant ces pierres, je me sens tout petit.', 'Je me sens tout petit parce qu’elles sont très lourdes et très anciennes.', 'Elles me font penser à des géants endormis. Je me demande comment ils ont fait sans machines. Peut-être que tout le village aidait.'] },
  ],
  videos: [{ titre: 'Les menhirs de Carnac classés à l’Unesco ?', source: 'Lumni (vidéo tournée avant 2025 : depuis, le site est inscrit)', url: 'https://www.lumni.fr/video/les-menhirs-classes-a-l-unesco-ndash-1218' }],
  qcm: Q14, exercices: X14,
};
