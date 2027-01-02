// Semaine 26 : Nanas, Les Trois Grâces. Œuvre protégée, image fournie par Julie et montrée à sa demande : 800 pixels, sans version fine. Sources : README.md. Dictée dessinée : texte de Julie (avec son accord : « elles lèvent les bras »). Texte sur la nudité validé par Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q26 } from './q26.js';
import { X26 } from './x26.js';
export const S26 = {
  id: '26', pret: true, protegee: true,
  image: { l: 800, h: 681, fine: false, alt: 'Trois sculptures de femmes très rondes qui dansent sur un socle rond : une rose, une noire, une jaune. Elles portent des maillots de toutes les couleurs.', credit: '© Niki Charitable Art Foundation / Adagp, Paris. Œuvre protégée, montrée pour l’enseignement' },
  dictee: {
    texte: [
      'Ferme les yeux. Laisse-toi emporter par une explosion de couleurs, de joie et de liberté. Devant toi se dressent trois silhouettes monumentales, gigantesques et toutes rondes, qui semblent danser et sauter de bonheur sous le soleil.',
      'Ce sont Les Trois Grâces, des « Nanas » créées par l’artiste Niki de Saint Phalle. Ces sculptures de femmes aux formes très généreuses et athlétiques débordent d’énergie.',
      'Elles n’ont pas de visage précis, mais leurs corps sont entièrement recouverts de motifs extraordinaires : des cœurs, des étoiles, des fleurs et des lignes géométriques peints de couleurs vibrantes (du jaune éclatant, du bleu cobalt, du rouge vif, du vert et du noir).',
      'Elles lèvent les bras en l’air, légères malgré leur taille, célébrant la vie, la féminité et la liberté de bouger sans contraintes au milieu d’un grand éclat de rire visuel.',
    ],
    consigne: ['Sur ta feuille, trace au crayon trois silhouettes de femmes très rondes, avec de grands bras et des jambes solides en plein mouvement de danse.', 'Laisse de côté les détails du visage pour te concentrer sur l’expression de leurs corps.', 'Amuse-toi ensuite à remplir l’intérieur de leurs silhouettes avec une multitude de décors : dessine des cœurs, des fleurs, des étoiles et des rayures géométriques.', 'Comment imagines-tu cette danse joyeuse et colorée ?'],
  },
  presentation: 'Niki de Saint Phalle crée ses premières Nanas en 1965. Ce sont de grandes femmes rondes, colorées et joyeuses. Ici, trois Nanas dansent. Dans la mythologie, les trois Grâces sont des déesses. Les artistes les représentent souvent nues. Niki de Saint Phalle les habille de maillots de toutes les couleurs.',
  observe: [
    'Trois femmes dansent sur un socle rond.',
    'Une est rose, une est noire, une est jaune.',
    'Leurs corps sont très ronds. Leurs têtes sont toutes petites.',
    'Elles n’ont pas de visage.',
    'Leurs maillots sont couverts de motifs : un cœur, une fleur, des cercles, des écailles.',
    'Chacune est en équilibre sur une seule jambe.',
    'On voit la jaune de dos.',
  ],
  idee: 'Les Nanas de Niki de Saint Phalle sont de grandes femmes rondes et colorées. Elles montrent la joie et la liberté des femmes.',
  mots: [
    ['une Nana', 'une sculpture de femme ronde et colorée, de Niki de Saint Phalle'],
    ['un socle', 'la base qui porte une statue'],
    ['un motif', 'un petit dessin qui décore une surface'],
    ['une silhouette', 'la forme d’un corps, sans les détails'],
    ['l’équilibre', 'le fait de tenir debout sans tomber'],
    ['monumental', 'très grand, comme un monument'],
    ['une série', 'plusieurs œuvres sur le même sujet'],
  ],
  savoir: [
    'Niki de Saint Phalle est née en France en 1930. Elle a grandi en France et aux États-Unis.',
    'Avec ses Nanas, elle voulait montrer des femmes fortes, libres et joyeuses.',
    'Il existe plusieurs versions des Trois Grâces. L’une d’elles, couverte de petits morceaux colorés, a été montrée dans une rue de Washington, aux États-Unis.',
    'Elle a aussi créé un immense jardin de sculptures en Italie : le Jardin des Tarots.',
    'Elle a travaillé avec l’artiste Jean Tinguely, son mari.',
  ],
  pieges: [
    'Les Nanas n’ont <b>pas de visage</b> : c’est <b>voulu</b>. Chacune peut représenter toutes les femmes.',
    'Elles ne se tiennent <b>pas par la main</b> : chacune danse à sa façon.',
    'Ce n’est <b>pas un dessin</b> : ce sont des <b>sculptures</b>. On peut tourner autour.',
  ],
  details: { rose: { x: 90, y: 0, w: 215, h: 640, nom: 'la Nana rose' }, noire: { x: 250, y: 80, w: 255, h: 445, nom: 'la Nana noire' }, jaune: { x: 445, y: 30, w: 295, h: 580, nom: 'la Nana jaune' }, coeur: { x: 130, y: 145, w: 130, h: 125, nom: 'un motif du maillot rose' }, ecailles: { x: 505, y: 230, w: 160, h: 185, nom: 'le maillot de la Nana jaune' } },
  methode: [
    ['Je regarde l’ensemble', 'Je compare les trois <b>silhouettes</b>. Qu’ont-elles de pareil ? De différent ?', ['rose', 'noire', 'jaune']],
    ['Je cherche le mouvement', 'Je regarde les <b>bras</b> et les <b>jambes</b>. J’essaie de prendre la même pose.', null],
    ['Je m’approche des détails', 'Je cherche les <b>motifs</b> : un cœur, une fleur, des cercles.', ['coeur', 'ecailles']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Je suis joyeux, car les couleurs sont vives. »', null],
  ],
  banque: {
    communs: ['une sculpture', 'une danse', 'un maillot', 'une couleur', 'un motif', 'un cœur', 'un socle', 'la joie', 'une jambe', 'un bras', 'la liberté'],
    propres: ['Niki de Saint Phalle', 'les Nanas', 'Washington', 'l’Italie'],
    verbes: ['danser', 'sauter', 'lever', 'tourner', 's’amuser', 'décorer', 'bouger', 'rire'],
    adjectifs: ['rond', 'joyeux', 'coloré', 'libre', 'énorme', 'vif', 'fort', 'drôle', 'léger'],
    invariables: ['ensemble', 'en l’air', 'autour', 'sans', 'partout', 'très'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son auteure, son époque, et ce que c’est.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'Elle a été créée par…', 'Ce sont trois…', 'Une Nana est…'], aide: ['une sculpture', 'Niki de Saint Phalle', 'les Nanas', 'une danse', 'coloré'],
      paras: ['Cette œuvre s’appelle Les Trois Grâces. Elle a été créée par Niki de Saint Phalle.', 'Elle date des années 1990. Ce sont trois sculptures de femmes.', 'On les appelle des Nanas. L’artiste en a fait beaucoup, à partir de 1965. Elles montrent des femmes fortes et joyeuses.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris les trois Nanas : leurs corps, leurs gestes, leurs maillots.', rappel: 'Je décris les Nanas une par une. J’ajoute des adjectifs.',
      debuts: ['La première Nana…', 'Celle du milieu…', 'La dernière…', 'Leurs maillots…'], aide: ['rond', 'une jambe', 'en l’air', 'un cœur', 'coloré', 'un motif'],
      paras: ['La première Nana est rose. Elle lève un bras. Son maillot a un cœur.', 'Celle du milieu est noire. Elle plie les bras et danse sur une jambe.', 'La dernière est jaune. On la voit de dos. Elle lève les deux bras. Son maillot est couvert d’écailles de toutes les couleurs. Les trois femmes sont très rondes.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu ressens devant les Nanas et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Devant les Nanas, je me sens…', 'Ma préférée est…', 'Elles me donnent envie de…', 'J’imagine la musique…'], aide: ['joyeux', 'danser', 'vif', 'parce que', 'libre'],
      paras: ['Devant les Nanas, je me sens joyeux.', 'Je suis joyeux parce que les couleurs sont vives et qu’elles dansent toutes les trois.', 'Ma préférée est la jaune, car elle lève les bras comme si elle avait gagné. Elles me donnent envie de sauter partout.'] },
  ],
  videos: [
    { titre: 'Niki de Saint Phalle', source: 'Lumni', url: 'https://www.lumni.fr/video/niki-de-saint-phalle' },
    { titre: 'Les Nanas au pouvoir', source: 'Galerie Mitterrand, YouTube, 4 min', url: 'https://www.youtube.com/watch?v=FdHuhTfYq4I' },
  ],
  qcm: Q26, exercices: X26,
};
