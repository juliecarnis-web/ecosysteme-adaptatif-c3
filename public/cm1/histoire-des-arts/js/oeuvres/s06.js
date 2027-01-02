// Semaine 6 : La Trahison des images. Œuvre protégée (Magritte est mort en 1967), montrée pour l'enseignement à la demande de Julie : image limitée à 800 pixels, sans version fine.
// Sources : README.md. Dictée dessinée : texte de Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q06 } from './q06.js';
import { X06 } from './x06.js';
export const S06 = {
  id: '06', pret: true, protegee: true,
  dimensions: '60 cm de haut, 81 cm de large',
  image: { l: 800, h: 589, fine: false, alt: 'La Trahison des images : une pipe peinte et, dessous, une phrase écrite à la main.', credit: '© Adagp, Paris. Œuvre protégée, montrée pour l’enseignement' },
  dictee: {
    texte: [
      'Ferme les yeux. Imagine une image d’une simplicité déconcertante, presque enfantine, qui cache pourtant l’un des plus grands pièges de l’histoire de l’art.',
      'Sur un fond uni et clair, flotte un objet du quotidien tout à fait ordinaire, dessiné avec un réalisme parfait. C’est une pipe en bois brun, avec un tuyau noir et un fourneau bien arrondi, semblable à celle qu’un grand-père fumerait au coin du feu.',
      'Mais le véritable mystère se trouve juste en dessous : l’artiste belge René Magritte y a tracé une phrase mystérieuse dans une écriture scolaire appliquée, qui affirme pourtant le contraire de ce que tes yeux voient : « Ceci n’est pas une pipe. »',
      'L’image et les mots se disputent pour te faire réfléchir et te rappeler qu’un dessin n’est jamais la réalité, mais seulement sa représentation.',
    ],
    consigne: [
      'Sur ta feuille, trace au crayon cette fameuse pipe en bois aux courbes élégantes, flottant seule au milieu de l’espace.',
      'En dessous d’elle, écris soigneusement cette phrase qui remet en question tout ce que tu regardes : « Ceci n’est pas une pipe. »',
      'Comment imagines-tu ce jeu de piste entre l’image et les mots ?',
    ],
  },
  presentation: 'La Trahison des images est un tableau de René Magritte, un peintre belge. Il le peint en 1929. On y voit une pipe et une phrase : « Ceci n’est pas une pipe. » Magritte a raison : ce n’est pas une vraie pipe, c’est l’image d’une pipe. On ne peut pas la prendre dans sa main. Le tableau est dans un musée de Los Angeles, aux États-Unis.',
  observe: [
    'Il y a un seul objet : une pipe. Elle est grande et au milieu du tableau.',
    'La pipe a l’air vraie. On voit la lumière briller sur le bois.',
    'Le fond est clair et vide. On ne sait pas où est la pipe : elle semble flotter.',
    'Dessous, une phrase est écrite à la main, avec des lettres bien formées.',
    'La phrase dit le contraire de ce que l’on croit voir.',
    'En bas à droite, le peintre a signé : Magritte.',
  ],
  idee: 'L’image d’une pipe n’est pas une pipe : on ne peut pas la fumer. Une image n’est pas l’objet, elle le représente.',
  mots: [
    ['représenter', 'montrer quelque chose avec une image, un dessin ou des mots'],
    ['réaliste', 'qui ressemble beaucoup à la réalité'],
    ['une trahison', 'le fait de tromper quelqu’un qui nous fait confiance'],
    ['le surréalisme', 'un groupe d’artistes du XXe siècle qui aiment les rêves, les surprises et les images étranges'],
    ['le fond', 'ce qui est derrière l’objet, dans un tableau'],
    ['une légende', 'une phrase écrite sous une image pour l’expliquer'],
    ['une signature', 'le nom de l’artiste, écrit de sa main sur l’œuvre'],
  ],
  savoir: [
    'René Magritte naît en Belgique en 1898. C’est un grand peintre du surréalisme.',
    'Il aime peindre des objets de tous les jours : des pommes, des pipes, des chapeaux, des nuages.',
    'Son tableau ressemble exprès à une publicité ou à une planche de livre d’école.',
    'Le titre prévient : les images nous « trahissent », car on croit voir l’objet lui-même.',
  ],
  pieges: [
    'La phrase n’est <b>pas une erreur</b>. Elle est vraie : c’est une peinture.',
    'Magritte est <b>belge</b>, pas français.',
    'Ce n’est pas une photo. C’est une <b>peinture à l’huile</b> sur toile.',
  ],
  details: {},
  methode: [
    ['Je regarde l’ensemble', 'Je me demande : qu’est-ce que je vois en premier ? Ici, un seul <b>objet</b> et une <b>phrase</b>.', null],
    ['Je m’approche des détails', 'Je regarde comment l’objet est peint : les <b>reflets</b>, le <b>fond vide</b>, l’<b>écriture</b>.', null],
    ['Je compare l’image et les mots', 'L’image montre une pipe. Les mots disent « pas une pipe ». Je cherche <b>pourquoi</b> les deux ont raison.', null],
    ['Je dis ce que je ressens', 'Il n’y a pas une seule bonne réponse. J’explique <b>pourquoi</b> : « Ce tableau me fait sourire, car il me tend un piège. »', null],
  ],
  banque: {
    communs: ['une pipe', 'une image', 'un objet', 'une phrase', 'une écriture', 'un fond', 'un piège', 'un reflet', 'la réalité', 'une légende'],
    propres: ['René Magritte', 'la Belgique', 'Los Angeles'],
    verbes: ['représenter', 'flotter', 'tromper', 'écrire', 'réfléchir', 'ressembler', 'croire', 'peindre'],
    adjectifs: ['réaliste', 'simple', 'étrange', 'brun', 'vide', 'surprenant', 'drôle', 'vrai', 'faux'],
    invariables: ['dessous', 'au milieu', 'pourtant', 'comme', 'mais', 'vraiment'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son auteur, sa date et le lieu où on peut la voir.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'C’est un tableau peint par…', 'Il l’a peint en…', 'On peut le voir…'], aide: ['un tableau', 'René Magritte', '1929', 'un peintre belge', 'Los Angeles'],
      paras: ['Cette œuvre s’appelle La Trahison des images. Elle est de René Magritte.', 'C’est une peinture à l’huile sur toile. Magritte, un peintre belge, l’a faite en 1929.', 'On peut la voir dans un musée de Los Angeles, aux États-Unis. Magritte fait partie des surréalistes, des artistes qui aiment surprendre.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris l’œuvre : l’objet, le fond, puis la phrase.', rappel: 'Je décris d’abord l’objet, puis ce qu’il y a autour. J’ajoute des adjectifs.',
      debuts: ['Au milieu, on voit…', 'Le fond est…', 'Dessous, il est écrit…', 'L’écriture est…'], aide: ['au milieu', 'une pipe', 'brun', 'réaliste', 'dessous', 'une phrase'],
      paras: ['Au milieu, on voit une grande pipe brune. Dessous, il y a une phrase.', 'La pipe est très réaliste : la lumière brille sur le bois. Le fond est clair et vide. La pipe semble flotter.', 'Dessous, il est écrit « Ceci n’est pas une pipe. » L’écriture est soignée, comme dans un cahier d’école. Le peintre a signé en bas à droite.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu penses de ce tableau et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Au début, j’ai cru que…', 'Ce tableau me surprend parce que…', 'Je trouve que Magritte…', 'Je me demande si…'], aide: ['surprenant', 'drôle', 'je pense que', 'parce que', 'réfléchir'],
      paras: ['Ce tableau me surprend.', 'Il me surprend parce que je vois une pipe et que la phrase dit le contraire.', 'Au début, j’ai cru que le peintre s’était trompé. Puis j’ai compris : on ne peut pas fumer un dessin. Maintenant, je trouve ce tableau drôle et malin.'] },
  ],
  videos: [{ musee: true, titre: 'Le tableau sur le site du musée', source: 'LACMA, Los Angeles, en anglais', url: 'https://collections.lacma.org/node/239578' }, { titre: 'Nom d’une pipe !', source: 'Des histoires d’art 64, YouTube', url: 'https://www.youtube.com/watch?v=QErY7jlz1gI' }],
  qcm: Q06, exercices: X06,
};
