// Semaine 17 : La Dame à la licorne, « À mon seul désir ». Sources : README.md. Dictée dessinée : texte de Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q17 } from './q17.js';
import { X17 } from './x17.js';
export const S17 = {
  id: '17', pret: true,
  noms: { auteur: 'Artiste' },
  image: { l: 1400, h: 1137, alt: 'Une tapisserie rouge couverte de fleurs : une dame devant une tente bleue, sa servante, un lion à gauche et une licorne blanche à droite.', legende: 'La Dame à la licorne : « À mon seul désir »', credit: 'Domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Imagine que tu pénètres dans une grande salle de château tapissée de laine et de soie précieuse. Devant toi se déploie un chef-d’œuvre du Moyen Âge, baigné d’un rouge mystérieux et flamboyant. C’est la tapisserie de La Dame à la licorne.',
      'Sur un fond parsemé d’une multitude de petites fleurs sauvages, d’oiseaux et de petits lapins qui gambadent, une élégante jeune femme vêtue d’une robe somptueuse se tient debout sur une île bleue.',
      'À sa gauche, un lion majestueux porte fièrement une bannière armoriée. À sa droite, une douce licorne blanche, pure et légendaire, dresse sa corne fine vers le ciel.',
      'La dame interagit avec ces animaux légendaires au cœur d’un jardin enchanté, suspendu dans le temps, célébrant la beauté et la poésie des sens.',
    ],
    consigne: ['Sur ta feuille, trace au crayon la silhouette de la dame debout sur son île.', 'À ses côtés, dessine le lion courageux et la gracieuse licorne blanche avec sa longue corne pointue.', 'Remplis tout l’espace autour d’eux de petites fleurs, d’arbres fins et de petits animaux sauvages pour créer ton propre jardin secret.', 'Comment imagines-tu cette rencontre magique sur la tapisserie ?'],
  },
  presentation: 'La Dame à la licorne est une suite de six tapisseries, tissées vers 1500 en laine et en soie. Cinq montrent les cinq sens. Celle-ci est la sixième. On y lit « À mon seul désir », et personne n’est sûr de ce que cela veut dire. Une dame touche des bijoux, entre un lion et une licorne.',
  observe: [
    'Le fond est rouge, couvert de petites fleurs et d’animaux.',
    'Une dame, en robe riche, se tient devant une tente bleue.',
    'Sa servante lui présente un coffret de bijoux.',
    'À gauche, il y a un lion. À droite, il y a une licorne blanche.',
    'Ils tiennent des drapeaux rouges avec trois lunes : ce sont les armoiries d’une famille.',
    'On trouve aussi un petit chien, un singe, des lapins et des oiseaux.',
  ],
  idee: 'La Dame à la licorne est une suite de six tapisseries faites vers 1500. La sixième garde son mystère.',
  mots: [
    ['une tapisserie', 'une grande image tissée avec des fils de couleur'],
    ['tisser', 'croiser des fils pour faire un tissu'],
    ['une licorne', 'un animal imaginaire : un cheval avec une corne sur le front'],
    ['des armoiries', 'les dessins qui représentent une famille noble'],
    ['les cinq sens', 'la vue, l’ouïe, l’odorat, le goût et le toucher'],
    ['un coffret', 'une petite boîte pour ranger des objets précieux'],
    ['une bannière', 'un grand drapeau'],
  ],
  savoir: [
    'Les trois lunes des drapeaux sont les armoiries de la famille Le Viste.',
    'Les tapisseries étaient accrochées dans un château, celui de Boussac. Elles s’y abîmaient, avec l’humidité.',
    'L’écrivain Prosper Mérimée les a remarquées en 1841. Le musée de Cluny les a achetées en 1882.',
    'Au Moyen Âge, beaucoup de gens croyaient que les licornes existaient vraiment.',
  ],
  pieges: [
    'Ce n’est <b>pas une peinture</b> : l’image est faite de <b>fils</b>.',
    'Il n’y a <b>pas une seule tapisserie</b>, mais <b>six</b>.',
    'La licorne n’a <b>jamais existé</b>.',
  ],
  details: { lion: { x: 280, y: 595, w: 205, h: 395, nom: 'le lion' }, licorne: { x: 940, y: 425, w: 220, h: 545, nom: 'la licorne' }, dame: { x: 590, y: 380, w: 300, h: 540, nom: 'la dame et sa servante' }, texte: { x: 515, y: 295, w: 365, h: 100, nom: 'les mots sur la tente' }, singe: { x: 705, y: 870, w: 95, h: 110, nom: 'le singe' } },
  methode: [
    ['Je regarde l’ensemble', 'Je cherche le personnage <b>principal</b>. Il est au centre, devant la tente.', null],
    ['Je m’approche des détails', 'Je joue à trouver les <b>animaux</b> cachés parmi les fleurs.', ['singe', 'lion']],
    ['Je cherche des indices', 'Je lis les mots de la <b>tente</b>. Je regarde ce que la dame tient dans ses mains.', ['texte', 'dame']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Je suis curieux, car personne ne connaît le secret. »', null],
  ],
  banque: {
    communs: ['une dame', 'une licorne', 'un lion', 'une tente', 'une fleur', 'un coffret', 'un bijou', 'un lapin', 'une tapisserie', 'un fil', 'un secret'],
    propres: ['Paris', 'le Moyen Âge', 'Prosper Mérimée', 'le musée de Cluny'],
    verbes: ['tisser', 'choisir', 'offrir', 'garder', 'décorer', 'porter', 'entourer', 'rêver'],
    adjectifs: ['rouge', 'élégant', 'imaginaire', 'mystérieux', 'précieux', 'fleuri', 'blanc', 'noble', 'raffiné'],
    invariables: ['au centre', 'à gauche', 'à droite', 'devant', 'parmi', 'partout'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, ce que c’est, sa date et le lieu où on peut la voir.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'C’est une tapisserie…', 'Elle a été faite…', 'On peut la voir…'], aide: ['une tapisserie', 'la laine', 'la soie', 'vers 1500', 'Paris'],
      paras: ['Cette œuvre s’appelle La Dame à la licorne. C’est une tapisserie.', 'Elle a été tissée vers 1500, en laine et en soie. On ne connaît pas l’artiste.', 'Elle fait partie d’une suite de six tapisseries. On peut la voir au musée de Cluny, à Paris. Sur la tente, on lit « À mon seul désir ».'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris la tapisserie : la dame, les animaux, puis le fond.', rappel: 'Je commence par le centre. J’ajoute des adjectifs.',
      debuts: ['Au centre, on voit…', 'À gauche,…', 'À droite,…', 'Le fond est…'], aide: ['une dame', 'élégant', 'un lion', 'une licorne', 'rouge', 'fleuri'],
      paras: ['Au centre, on voit une dame devant une tente bleue.', 'Elle porte une robe riche. Sa servante lui tend un coffret. À gauche, un lion tient un drapeau. À droite, une licorne blanche en tient un autre.', 'Le fond est rouge. Il est couvert de petites fleurs. Parmi elles se cachent des lapins, des oiseaux et un singe.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'À ton avis, quel est le « seul désir » de la dame ? Que ressens-tu devant elle ?', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Je pense que son désir est…', 'La dame a l’air…', 'Devant cette tapisserie, je ressens…', 'J’aimerais…'], aide: ['mystérieux', 'un secret', 'peut-être', 'parce que', 'rêver'],
      paras: ['Je trouve cette tapisserie mystérieuse.', 'Elle est mystérieuse parce que l’on ne sait pas ce que veut la dame.', 'Je pense que son désir est peut-être d’être libre, car elle range ses bijoux. J’aimerais entrer dans ce jardin et caresser la licorne.'] },
  ],
  videos: [{ titre: 'La Dame à la licorne : À mon seul désir', source: 'Une minute au musée, YouTube, 1 min', url: 'https://www.youtube.com/watch?v=SyBJHqMZXOM' }],
  qcm: Q17, exercices: X17,
};
