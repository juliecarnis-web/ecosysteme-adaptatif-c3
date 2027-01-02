// Semaine 21 : La Vague. Sources : README.md. Dictée dessinée : texte de Julie (« vous » est devenu « tu », avec son accord). Le reste est rédigé par Claude, validé par Julie.
import { Q21 } from './q21.js';
import { X21 } from './x21.js';
export const S21 = {
  id: '21', pret: true,
  dimensions: 'Environ 25 cm sur 37 cm',
  image: { l: 1500, h: 1008, alt: 'Une immense vague bleue et blanche, dont l’écume ressemble à des griffes, va retomber sur des barques. Au fond, le mont Fuji, tout petit.', credit: 'Domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux un instant. Tu es au Japon, il y a deux siècles. Une tempête terrible fait rage.',
      'Sur ta feuille, au centre et à gauche, une griffe géante d’écume blanche s’apprête à s’abattre. Elle est immense, menaçante, et semble vouloir tout avaler. Juste en dessous, au milieu des rouleaux bleus, dessine une longue barque en bois qui glisse sur la pente de l’eau. Ses passagers s’agrippent pour survivre.',
      'Mais le vrai mystère est tout au fond, bien centré à l’arrière-plan. Là-bas, minuscule et paisible sous la tempête, se dresse un volcan sacré au sommet enneigé. Il observe la scène sans bouger, comme si de rien n’était.',
    ],
    consigne: ['À gauche et au centre : une vague géante, avec son écume en forme de griffes.', 'En dessous : une longue barque, avec ses passagers.', 'Tout au fond : un volcan enneigé, minuscule.', 'Pose ton crayon. Tu viens de dessiner la plus célèbre estampe du monde…'],
  },
  presentation: 'La Vague est une estampe du Japonais Katsushika Hokusai. Il l’a dessinée vers 1830-1832. Une estampe est une image imprimée avec une planche de bois gravée. On peut donc en faire beaucoup. Hokusai montre une vague énorme, des barques en danger et, tout au fond, le mont Fuji, le plus haut volcan du Japon.',
  observe: [
    'Une vague immense se dresse à gauche. Elle va retomber.',
    'Son écume blanche ressemble à des griffes.',
    'Trois longues barques sont prises dans la tempête.',
    'Les rameurs se penchent et s’accrochent.',
    'Tout au fond, le mont Fuji paraît minuscule, avec de la neige au sommet.',
    'En haut à gauche, il y a des signes japonais : le titre et la signature.',
  ],
  idee: 'Hokusai crée La Vague au Japon, vers 1830-1832. C’est une estampe : une image imprimée avec du bois gravé.',
  mots: [
    ['une estampe', 'une image imprimée à partir d’une planche gravée'],
    ['graver', 'creuser un dessin dans une matière dure'],
    ['l’écume', 'la mousse blanche des vagues'],
    ['un rameur', 'une personne qui fait avancer une barque avec des rames'],
    ['l’arrière-plan', 'le fond de l’image, ce qui est le plus loin'],
    ['une série', 'plusieurs œuvres sur le même sujet'],
    ['le bleu de Prusse', 'un bleu profond, nouveau au Japon à cette époque'],
  ],
  savoir: [
    'La Vague fait partie d’une série : les Trente-six vues du mont Fuji.',
    'Hokusai avait environ 70 ans quand il a commencé cette série.',
    'Il a dessiné l’image. Un graveur a creusé le bois, puis un imprimeur a posé les couleurs.',
    'Il existe plusieurs exemplaires de La Vague, dans des musées du monde entier.',
    'Les artistes français du XIXe siècle admiraient beaucoup les estampes japonaises. Ils s’en sont inspirés.',
  ],
  pieges: [
    'Ce n’est <b>pas une peinture</b> : c’est une <b>estampe</b>, une image imprimée.',
    'Le triangle blanc au fond n’est <b>pas une vague</b> : c’est le <b>mont Fuji</b>.',
    'Il n’existe <b>pas un seul original</b> : on en a imprimé beaucoup.',
  ],
  details: { griffes: { x: 640, y: 225, w: 260, h: 230, nom: 'l’écume' }, fuji: { x: 830, y: 630, w: 260, h: 140, nom: 'le mont Fuji' }, barque: { x: 605, y: 745, w: 635, h: 230, nom: 'une barque' }, signes: { x: 20, y: 55, w: 130, h: 280, nom: 'les signes japonais' } },
  methode: [
    ['Je regarde l’ensemble', 'Je suis la <b>ligne</b> de la vague avec mon doigt. Elle forme une grande courbe.', null],
    ['Je compare les tailles', 'Je compare la <b>vague</b>, les <b>barques</b> et le <b>mont Fuji</b>. Qui paraît le plus grand ?', ['fuji', 'barque']],
    ['Je m’approche des détails', 'Je regarde l’<b>écume</b> : à quoi ressemble-t-elle ?', ['griffes']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « J’ai peur pour les rameurs, car la vague va tomber. »', null],
  ],
  banque: {
    communs: ['une vague', 'une barque', 'l’écume', 'une griffe', 'une tempête', 'un volcan', 'un rameur', 'une estampe', 'la mer', 'un danger', 'la neige'],
    propres: ['le Japon', 'Hokusai', 'le mont Fuji', 'Kanagawa'],
    verbes: ['déferler', 'menacer', 's’abattre', 'ramer', 's’accrocher', 'graver', 'imprimer', 'trembler'],
    adjectifs: ['énorme', 'bleu', 'menaçant', 'fragile', 'enneigé', 'minuscule', 'paisible', 'effrayant', 'japonais'],
    invariables: ['au fond', 'en dessous', 'au-dessus', 'bientôt', 'soudain', 'loin'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son auteur, sa date, et comment elle est faite.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'C’est une estampe de…', 'Elle a été faite…', 'Une estampe est…'], aide: ['une estampe', 'Hokusai', 'le Japon', 'graver', 'imprimer'],
      paras: ['Cette œuvre s’appelle La Vague. Elle est de l’artiste japonais Hokusai.', 'Elle date d’environ 1830-1832. C’est une estampe : une image imprimée avec une planche de bois gravée.', 'Elle fait partie d’une série, les Trente-six vues du mont Fuji. On en a imprimé beaucoup. Il y en a dans plusieurs musées du monde.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris l’image : la vague, les barques, puis le fond.', rappel: 'Je vais du plus grand au plus petit. J’ajoute des adjectifs.',
      debuts: ['À gauche, une vague…', 'Son écume ressemble…', 'En dessous,…', 'Au fond,…'], aide: ['énorme', 'une griffe', 'une barque', 'un rameur', 'au fond', 'minuscule'],
      paras: ['À gauche, une vague énorme se dresse. Elle est bleue et blanche.', 'Son écume ressemble à des griffes. En dessous, des barques sont en danger. Les rameurs s’accrochent.', 'Au fond, on voit le mont Fuji. Il est minuscule et calme. Il a de la neige au sommet. Le ciel est gris et beige.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Tu es dans une des barques. Que ressens-tu ?', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Dans la barque, je ressens…', 'La vague me fait…', 'J’entends…', 'J’espère que…'], aide: ['effrayant', 'menaçant', 'trembler', 'parce que', 's’accrocher'],
      paras: ['J’ai très peur dans la barque.', 'J’ai peur parce que la vague est au-dessus de ma tête et qu’elle va tomber.', 'J’entends le bruit de l’eau et les cris des rameurs. Je regarde le mont Fuji, au loin. Il est calme, et cela me donne un peu de courage.'] },
  ],
  videos: [{ titre: 'Le sens caché de la Vague', source: 'Culturez-vous, YouTube, 1 min', url: 'https://www.youtube.com/watch?v=aBPBDCi6poc' }],
  qcm: Q21, exercices: X21,
};
