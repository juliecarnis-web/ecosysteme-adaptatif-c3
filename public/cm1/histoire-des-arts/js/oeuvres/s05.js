// Semaine 5 : Les Quatre Saisons (à écouter). Sources : README.md. Dictée dessinée : texte de Julie (une coquille corrigée avec son accord : « grelotte »). Le reste est rédigé par Claude, validé par Julie.
import { Q05 } from './q05.js';
import { X05 } from './x05.js';
const SON = (n, x) => `https://commons.wikimedia.org/wiki/File:Vivaldi_-_Four_Seasons_${n}_${x}_-_John_Harrison_violin.oga`, QUI = 'John Harrison et l’orchestre de Wichita, sur Wikimedia Commons';
export const S05 = {
  id: '05', pret: true,
  noms: { auteur: 'Compositeur', technique: 'Genre' },
  image: { l: 821, h: 1023, fine: false, alt: 'Portrait d’un homme à perruque claire, en manteau rouge, qui tient un violon et une plume.', legende: 'Portrait présumé d’Antonio Vivaldi, peintre inconnu, 1723', credit: 'Domaine public (Wikimedia Commons)' },
  /** L'image est une illustration : un clic ouvre l'œuvre à écouter. */
  ecoute: { url: SON(1, 'Spring_mvt_1_Allegro'), quoi: 'Le Printemps' },
  devinette: 'Quatre concertos pour violon racontent le printemps, l’été, l’automne et l’hiver. On n’y voit rien : on écoute.',
  dictee: {
    texte: [
      'Ferme les yeux et ouvre grand tes oreilles. Imagine que le vent, la pluie, le soleil brûlant et la neige qui tombe se transforment en une tempête de notes de musique.',
      'Un compositeur italien, Antonio Vivaldi, a réussi le pari fou de peindre la nature et le temps qui passe non pas avec des pinceaux, mais avec des violons.',
      'Dans son œuvre, tu peux entendre le chant joyeux des oiseaux au printemps, l’orage violent qui éclate en plein été, la danse festive des paysans à l’automne, et le froid glaçant de l’hiver où l’on grelotte en tapant des pieds sur la glace.',
      'La musique s’anime, s’accélère, ralentit et dessine des paysages invisibles dans ton esprit.',
    ],
    consigne: [
      'Sur ta feuille, trace au crayon une scène qui rassemble ces saisons.',
      'Tu peux diviser ton dessin en plusieurs espaces ou créer un paysage fantastique où le soleil de l’été côtoie les flocons de l’hiver, les feuilles d’automne et les fleurs du printemps.',
      'Laisse-toi guider par le rythme de la nature et imagine comment dessiner le vent et la musique.',
    ],
  },
  presentation: 'Les Quatre Saisons sont une œuvre à écouter. Antonio Vivaldi, un compositeur italien, a écrit quatre concertos pour violon : un pour chaque saison. Ils sont publiés en 1725. La musique imite la nature : les oiseaux, l’orage, le froid. C’est l’une des musiques les plus connues au monde.',
  observe: [
    'J’entends un violon qui joue seul, puis tout l’orchestre qui lui répond.',
    'Au printemps, les violons imitent le chant des oiseaux.',
    'En été, les notes très rapides et graves imitent le tonnerre.',
    'À l’automne, la musique fait penser à une danse de paysans.',
    'En hiver, les notes courtes et sèches font penser au froid.',
    'La musique est parfois rapide, parfois lente.',
  ],
  idee: 'Vivaldi écrit un concerto pour chaque saison. La musique raconte la nature, sans images et sans paroles.',
  mots: [
    ['un compositeur', 'une personne qui invente de la musique et qui l’écrit'],
    ['un concerto', 'une musique où un instrument joue seul, puis dialogue avec l’orchestre'],
    ['un soliste', 'le musicien qui joue seul, devant l’orchestre'],
    ['un orchestre', 'un groupe de musiciens qui jouent ensemble'],
    ['un mouvement', 'une partie d’un concerto ; chaque saison en a trois'],
    ['le tempo', 'la vitesse de la musique, rapide ou lente'],
    ['un sonnet', 'un poème de quatorze vers ; il y en a un pour chaque saison'],
    ['la musique baroque', 'la musique de l’époque de Vivaldi, aux XVIIe et XVIIIe siècles'],
  ],
  savoir: [
    'Vivaldi naît à Venise, en Italie, en 1678. Il joue très bien du violon.',
    'Il est aussi prêtre et il a les cheveux roux. On le surnomme « le prêtre roux ».',
    'À Venise, il apprend le violon à des jeunes filles orphelines.',
    'Après sa mort, on oublie Les Quatre Saisons pendant longtemps. On les redécouvre au XXe siècle.',
  ],
  pieges: [
    'Le portrait n’est pas l’œuvre. L’œuvre, c’est <b>la musique</b>.',
    'Il n’y a <b>pas de chanteur</b>. Ce sont les instruments qui racontent.',
    'Un concerto n’est pas un concert. Le <b>concerto</b> est la musique ; le <b>concert</b> est le spectacle.',
  ],
  details: {
    violon: { x: 420, y: 530, w: 310, h: 390, nom: 'le violon' },
    plume: { x: 280, y: 640, w: 220, h: 230, nom: 'la plume' },
    partition: { x: 420, y: 840, w: 330, h: 180, nom: 'la partition' },
  },
  methode: [
    ['J’écoute une première fois', 'Je ferme les yeux. Je ne cherche rien de précis. Je me demande : est-ce que la musique est <b>rapide</b> ou <b>lente</b> ? <b>Forte</b> ou <b>douce</b> ?', null],
    ['J’écoute les instruments', 'Je cherche qui joue. Ici, un <b>violon</b> joue seul, puis l’<b>orchestre</b> répond.', ['violon', 'partition']],
    ['Je cherche ce que la musique imite', 'Je lis le titre de la saison. Je me demande : qu’est-ce que j’entends ? Des <b>oiseaux</b> ? Le <b>tonnerre</b> ? Le <b>froid</b> ?', null],
    ['Je dis ce que je ressens', 'Il n’y a pas une seule bonne réponse. J’explique <b>pourquoi</b> : « Cette musique me rend joyeux, car elle est rapide et légère. »', null],
  ],
  banque: {
    communs: ['un violon', 'un orchestre', 'un concerto', 'une saison', 'un oiseau', 'un orage', 'le tonnerre', 'une danse', 'la neige', 'la glace', 'le vent', 'une mélodie'],
    propres: ['Antonio Vivaldi', 'Venise', 'l’Italie', 'Le Printemps', 'L’Hiver'],
    verbes: ['écouter', 'entendre', 'jouer', 'imiter', 'accélérer', 'ralentir', 'grelotter', 'composer'],
    adjectifs: ['rapide', 'lent', 'doux', 'joyeux', 'violent', 'léger', 'grave', 'aigu', 'glacé'],
    invariables: ['soudain', 'puis', 'vite', 'doucement', 'ensemble', 'pendant'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son compositeur, sa date et le genre de musique.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'Elle a été composée par…', 'C’est…', 'Elle a été publiée en…'], aide: ['un compositeur', 'quatre concertos', 'un violon', '1725', 'Antonio Vivaldi'],
      paras: ['Cette œuvre s’appelle Les Quatre Saisons. Elle a été composée par Antonio Vivaldi.', 'C’est une œuvre à écouter. Elle contient quatre concertos pour violon, un pour chaque saison.', 'Vivaldi est un compositeur italien. Son œuvre a été publiée en 1725. Elle est toujours l’une des plus connues au monde.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris ce que tu entends : les instruments, la vitesse, et ce que la musique imite.', rappel: 'Je choisis une saison. Je dis ce que j’entends d’abord, puis ce qui change.',
      debuts: ['Au début, on entend…', 'Ensuite, la musique…', 'Les violons imitent…', 'Le tempo est…'], aide: ['un violon', 'un orchestre', 'rapide', 'lent', 'imiter', 'soudain'],
      paras: ['J’ai choisi Le Printemps. On entend des violons.', 'Les violons imitent le chant des oiseaux. Les notes sont aiguës et rapides.', 'Soudain, la musique devient plus grave : un orage arrive. Puis les oiseaux recommencent à chanter et tout redevient calme.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu ressens en écoutant cette musique et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Quand j’écoute cette musique, je ressens…', 'Elle me fait penser à…', 'Ma saison préférée est… parce que…', 'J’imagine…'], aide: ['joyeux', 'inquiet', 'parce que', 'imaginer', 'la neige'],
      paras: ['Quand j’écoute L’Hiver, j’ai froid.', 'J’ai froid parce que les notes sont courtes et sèches, comme des dents qui claquent.', 'Cette musique me fait penser à un matin de neige. J’imagine quelqu’un qui marche vite pour rentrer chez lui, près du feu.'] },
  ],
  videos: [
    { son: true, titre: 'Le Printemps, premier mouvement', source: QUI, url: SON(1, 'Spring_mvt_1_Allegro') },
    { son: true, titre: 'L’Été, premier mouvement', source: QUI, url: SON(2, 'Summer_mvt_1_Allegro_non_molto') },
    { son: true, titre: 'L’Automne, premier mouvement', source: QUI, url: SON(3, 'Autumn_mvt_1_Allegro') },
    { son: true, titre: 'L’Hiver, premier mouvement', source: QUI, url: SON(4, 'Winter_mvt_1_Allegro_non_molto') },
    { titre: 'Les Quatre Saisons racontées aux enfants', source: 'Éditions Eponymes, YouTube', url: 'https://www.youtube.com/watch?v=9e8sBvl8Trg' },
    { titre: 'Pourquoi il faut écouter les Quatre Saisons', source: 'TED-Ed, YouTube', url: 'https://www.youtube.com/watch?v=pN0WzekIldo' },
  ],
  // Le texte commun dit « observe bien l’image » : adapté à une musique.
  ressenti: ['Maintenant, écoute bien la musique. Considérant ce que tu sais désormais, donne tous les mots qui te passent par l’esprit et qui évoquent cette œuvre. Au fur et à mesure, organise-les par classe grammaticale (nom, verbe, adjectif…).', 'Fais un bilan de ce que tu ressens en écoutant cette œuvre.'],
  qcm: Q05, exercices: X05,
};
