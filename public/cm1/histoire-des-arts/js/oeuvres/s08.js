// Semaine 8 : La Naissance de Vénus. Sources : README.md. Dictée dessinée : texte de Julie (avec son accord : « le dieu du vent et sa compagne », espaces ajoutées). Présentation et texte sur la nudité : validés par Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q08 } from './q08.js';
import { X08 } from './x08.js';
export const S08 = {
  id: '08', pret: true,
  dimensions: '172,5 cm de haut, 278,5 cm de large',
  image: { l: 1500, h: 942, alt: 'Une jeune femme nue aux longs cheveux blonds, debout sur un grand coquillage au bord de la mer. À gauche, deux personnages ailés soufflent. À droite, une femme lui tend un manteau fleuri.', credit: 'Domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Imagine que tu es sur une plage divine, baignée par une lumière douce et dorée, au lever du soleil. Devant toi, surgissant des vagues bleues de la mer, se dresse une magnifique femme aux longs cheveux blonds, ondulants et parsemés de fleurs. C’est Vénus, la déesse de l’amour, qui vient de naître de l’écume.',
      'Elle se tient debout, gracieuse et nue, sur un immense coquillage Saint-Jacques qui lui sert de barque sur l’eau.',
      'De chaque côté, des personnages mystérieux s’activent : à gauche, le dieu du vent et sa compagne, ailés et s’enlaçant, soufflent sur elle pour la guider vers le rivage, faisant voler des roses autour d’elle. À droite, sur la terre ferme, une nymphe l’attend, prête à la couvrir d’un grand manteau rouge orné de fleurs.',
      'Toute la scène est imprégnée de douceur, de mouvement et de la beauté idéale de la Renaissance italienne.',
    ],
    consigne: ['Sur ta feuille, trace au crayon la silhouette gracieuse de Vénus se tenant debout sur son grand coquillage au centre.', 'Dessine le dieu du vent et sa compagne, ailés, qui soufflent à gauche et la nymphe qui l’attend à droite, ainsi que les vagues de la mer autour d’eux.', 'Comment imagines-tu cette naissance divine sortant des eaux ?'],
  },
  presentation: 'Sandro Botticelli a peint ce tableau vers 1485, à Florence. On y voit Vénus, la déesse de l’amour et de la beauté. Elle est née de la mer et arrive sur le rivage, debout sur un coquillage. Le vent la pousse. Une jeune femme lui tend un manteau fleuri.',
  observe: [
    'Vénus est au centre. Elle se tient debout sur un grand coquillage.',
    'Elle a de très longs cheveux blonds. Elle se cache avec ses mains et ses cheveux.',
    'À gauche, deux personnages ailés soufflent. C’est le vent.',
    'Des roses volent dans l’air.',
    'À droite, une jeune femme à la robe fleurie lui tend un manteau.',
    'La mer est vert pâle. Les vagues sont de petits traits blancs.',
  ],
  idee: 'Botticelli peint La Naissance de Vénus vers 1485. Le tableau raconte un mythe : Vénus, née de la mer, arrive sur la terre.',
  mots: [
    ['une déesse', 'une femme puissante et immortelle, dans les mythes'],
    ['un mythe', 'une histoire très ancienne, avec des dieux et des héros'],
    ['la Renaissance', 'l’époque où les artistes redécouvrent l’Antiquité'],
    ['l’écume', 'la mousse blanche des vagues'],
    ['le rivage', 'le bord de la mer'],
    ['une nymphe', 'une divinité de la nature, dans les mythes grecs'],
    ['la peinture à l’œuf', 'une peinture où les couleurs sont mélangées avec de l’œuf'],
  ],
  savoir: [
    'Dans l’Antiquité, les artistes représentaient souvent les dieux et les héros nus, pour montrer un corps parfait. À la Renaissance, les artistes reprennent cette idée.',
    'Le personnage qui souffle s’appelle Zéphyr. C’est le vent de l’ouest.',
    'Vénus est son nom romain. Les Grecs l’appelaient Aphrodite.',
    'Le tableau mesure presque trois mètres de large. Il est peint sur de la toile : à l’époque, on peignait souvent sur du bois.',
  ],
  pieges: [
    'Vénus n’est <b>pas une sirène</b>. Elle a des jambes !',
    'Le tableau ne montre <b>pas vraiment sa naissance</b>, mais son arrivée sur la terre.',
    'Vénus n’a <b>jamais existé</b> : c’est une déesse des mythes.',
  ],
  details: { visage: { x: 730, y: 65, w: 205, h: 220, nom: 'le visage de Vénus' }, vents: { x: 20, y: 0, w: 640, h: 440, nom: 'les personnages ailés' }, coquille: { x: 355, y: 565, w: 660, h: 290, nom: 'le coquillage' }, dame: { x: 920, y: 90, w: 560, h: 790, nom: 'la jeune femme au manteau' } },
  methode: [
    ['Je regarde l’ensemble', 'Je cherche le personnage <b>principal</b>. Il est au centre, dans la lumière.', null],
    ['Je m’approche des détails', 'Je vais de gauche à droite : le <b>vent</b>, Vénus, la <b>jeune femme</b>.', ['vents', 'dame']],
    ['Je cherche le mouvement', 'Je regarde les <b>cheveux</b>, les <b>tissus</b> et les <b>fleurs</b> : le vent les pousse vers la droite.', ['visage']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Je me sens léger, car tout semble flotter. »', null],
  ],
  banque: {
    communs: ['une déesse', 'un coquillage', 'une vague', 'une rose', 'le vent', 'un manteau', 'une chevelure', 'un rivage', 'une aile', 'l’écume', 'la beauté'],
    propres: ['Vénus', 'Sandro Botticelli', 'Zéphyr', 'Florence'],
    verbes: ['naître', 'souffler', 'flotter', 'accueillir', 'couvrir', 'voler', 'arriver', 'onduler'],
    adjectifs: ['gracieux', 'blond', 'léger', 'doux', 'fleuri', 'pâle', 'divin', 'timide', 'harmonieux'],
    invariables: ['au centre', 'à gauche', 'à droite', 'sur', 'vers', 'doucement'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son auteur, sa date et le lieu où on peut la voir.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'C’est un tableau de…', 'Il l’a peint…', 'On peut le voir…'], aide: ['un tableau', 'Sandro Botticelli', 'vers 1485', 'Florence', 'une déesse'],
      paras: ['Cette œuvre s’appelle La Naissance de Vénus. C’est un tableau de Sandro Botticelli.', 'Il l’a peint vers 1485, à l’époque de la Renaissance. C’est une grande peinture sur toile.', 'On peut le voir à la galerie des Offices, à Florence, en Italie. Il raconte un mythe : Vénus, née de la mer, arrive sur la terre.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris le tableau : le centre, la gauche, puis la droite.', rappel: 'Je commence par le personnage principal. J’ajoute des adjectifs.',
      debuts: ['Au centre, on voit…', 'À gauche,…', 'À droite,…', 'Le fond est…'], aide: ['un coquillage', 'blond', 'souffler', 'un manteau', 'une rose', 'à gauche'],
      paras: ['Au centre, on voit Vénus. Elle est debout sur un coquillage.', 'Elle a de longs cheveux blonds. À gauche, deux personnages ailés soufflent. Des roses volent.', 'À droite, une jeune femme porte une robe blanche à fleurs bleues. Elle tend un manteau rose. Le fond est clair : on voit la mer, le rivage et des arbres sombres.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu ressens devant ce tableau et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Ce tableau me rend…', 'Il me fait penser à…', 'Vénus a l’air…', 'Je me demande…'], aide: ['doux', 'léger', 'flotter', 'parce que', 'timide'],
      paras: ['Ce tableau me rend calme.', 'Il me rend calme parce que les couleurs sont douces et que Vénus ne sourit pas vraiment.', 'Vénus a l’air un peu timide. Il me fait penser à un rêve, car les fleurs et les gens flottent dans l’air.'] },
  ],
  videos: [{ titre: 'Explique-moi La Naissance de Vénus', source: 'Studiolo, YouTube, 6 min', url: 'https://www.youtube.com/watch?v=LHtn6InzpvQ' }],
  qcm: Q08, exercices: X08,
};
