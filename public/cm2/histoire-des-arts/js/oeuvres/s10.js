// Semaine 10 : Jaune-rouge-bleu. Sources : README.md. Dictée dessinée : texte de Julie (avec son accord : espaces ajoutées, « Wassily » écrit « Vassily » comme au musée). Le reste est rédigé par Claude, validé par Julie.
import { Q10 } from './q10.js';
import { X10 } from './x10.js';
export const S10 = {
  id: '10', pret: true,
  dimensions: '128 cm de haut, 201,5 cm de large',
  image: { l: 1500, h: 950, alt: 'Un tableau abstrait : un rectangle jaune à gauche, des formes rouges au milieu, un grand cercle bleu à droite, et des lignes noires partout.', credit: 'Domaine public (Wikimedia Commons)' },
  dictee: {
    texte: [
      'Ferme les yeux. Imagine que ton esprit est une immense toile blanche et que trois couleurs puissantes et pures se préparent à y faire la fête. L’artiste Vassily Kandinsky, un magicien des couleurs, a décidé de les laisser danser ensemble.',
      'D’un côté, un grand rectangle d’un jaune éclatant, chaud et lumineux, s’avance. De l’autre, un immense cercle d’un bleu profond, calme et infini, l’attend. Entre les deux, une forme libre, une tache d’un rouge vif, énergique et passionné, vient s’intercaler pour faire le lien.',
      'Tout autour de ce trio, des lignes noires et fines, des petits damiers, des triangles et des arcs de cercle s’agitent et flottent, comme si la musique elle-même s’était transformée en dessins géométriques. Rien ne représente un objet réel, tout est une symphonie visuelle qui vibre et te fait ressentir des émotions.',
    ],
    consigne: ['Sur ta feuille, trace au crayon ce monde abstrait. Dessine un grand rectangle jaune d’un côté, un immense cercle bleu de l’autre, et une forme rouge dynamique entre les deux.', 'Ajoute ensuite des lignes s’entrecroisant, des petits carrés et d’autres formes géométriques qui dansent tout autour.', 'Laisse-toi emporter par le rythme et la couleur !'],
  },
  presentation: 'Jaune-rouge-bleu est un tableau de Vassily Kandinsky. Il le peint en 1925, en Allemagne, où il est professeur dans une école d’art. Le tableau ne montre ni personne, ni objet. Il est fait de couleurs, de formes et de lignes : c’est de l’art abstrait. On peut le voir au Centre Pompidou, à Paris.',
  observe: [
    'À gauche, il y a un rectangle jaune. À droite, un grand cercle bleu.',
    'Entre les deux, des formes rouges et roses se croisent.',
    'Une grosse ligne noire ondule comme un serpent.',
    'À gauche, les lignes sont droites. À droite, elles sont plutôt courbes.',
    'On trouve aussi des petits damiers, des triangles et des ronds.',
    'On ne reconnaît aucun objet réel. Chacun peut imaginer ce qu’il veut.',
  ],
  idee: 'Kandinsky peint Jaune-rouge-bleu en 1925. C’est un tableau abstrait : des couleurs et des formes, sans objet à reconnaître.',
  mots: [
    ['abstrait', 'qui ne représente pas une chose que l’on reconnaît'],
    ['figuratif', 'le contraire d’abstrait : on reconnaît des personnes ou des objets'],
    ['une couleur primaire', 'une couleur que l’on ne peut pas faire en mélangeant : jaune, rouge, bleu en peinture'],
    ['une forme géométrique', 'un carré, un cercle, un triangle, un rectangle…'],
    ['une ligne courbe', 'une ligne arrondie, qui n’est pas droite'],
    ['un contraste', 'une grande différence entre deux choses, comme le clair et le foncé'],
    ['la composition', 'la façon de placer les choses dans un tableau'],
  ],
  savoir: [
    'Kandinsky est né en Russie en 1866. Il est mort en France en 1944.',
    'Il a commencé à peindre vers trente ans. Avant, il avait étudié le droit.',
    'Il enseignait au Bauhaus, une école d’art très célèbre en Allemagne.',
    'Le titre donne l’ordre des couleurs, de gauche à droite : jaune, rouge, bleu.',
    'Sa femme, Nina, a donné ce tableau au musée en 1976.',
  ],
  pieges: [
    'Il n’y a <b>rien à deviner</b> : le peintre n’a pas caché un objet.',
    'Abstrait ne veut <b>pas dire « fait au hasard »</b> : le peintre a choisi chaque place.',
    'Kandinsky n’est <b>pas un musicien</b>, même si ses tableaux font penser à la musique.',
  ],
  details: { jaune: { x: 365, y: 195, w: 280, h: 445, nom: 'le rectangle jaune' }, bleu: { x: 965, y: 85, w: 420, h: 480, nom: 'le cercle bleu' }, damier: { x: 918, y: 555, w: 180, h: 165, nom: 'un petit damier' }, rond: { x: 555, y: 12, w: 190, h: 185, nom: 'le rond gris' } },
  methode: [
    ['Je regarde l’ensemble', 'Je ne cherche pas un objet. Je regarde d’abord les <b>couleurs</b>, de gauche à droite.', null],
    ['Je m’approche des détails', 'Je nomme les <b>formes</b> : rectangle, cercle, triangle, damier.', ['damier']],
    ['Je compare les deux côtés', 'À gauche : du <b>jaune</b>, des lignes droites. À droite : du <b>bleu</b>, des courbes.', ['bleu']],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Ce tableau me donne envie de danser, car ses lignes bougent. »', null],
  ],
  banque: {
    communs: ['une couleur', 'une forme', 'une ligne', 'un cercle', 'un rectangle', 'un triangle', 'un damier', 'une courbe', 'un rythme', 'une musique', 'un mouvement'],
    propres: ['Vassily Kandinsky', 'Paris', 'la Russie', 'l’Allemagne'],
    verbes: ['danser', 'flotter', 'se croiser', 'onduler', 'tourner', 'vibrer', 'mélanger', 'imaginer'],
    adjectifs: ['abstrait', 'jaune', 'rouge', 'bleu', 'géométrique', 'vif', 'joyeux', 'droit', 'coloré'],
    invariables: ['à gauche', 'à droite', 'entre', 'partout', 'autour', 'ensemble'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son auteur, sa date et le lieu où on peut la voir.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'C’est un tableau de…', 'Il l’a peint en…', 'On peut le voir…'], aide: ['un tableau', 'Vassily Kandinsky', '1925', 'abstrait', 'Paris'],
      paras: ['Cette œuvre s’appelle Jaune-rouge-bleu. C’est un tableau de Vassily Kandinsky.', 'Il l’a peint en 1925, à l’huile, sur une grande toile.', 'C’est un tableau abstrait : on n’y reconnaît aucun objet. On peut le voir au Centre Pompidou, à Paris.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris le tableau de gauche à droite : les couleurs, les formes, les lignes.', rappel: 'Je suis l’ordre du titre : jaune, rouge, bleu. J’ajoute des adjectifs.',
      debuts: ['À gauche, on voit…', 'Au milieu,…', 'À droite,…', 'Des lignes noires…'], aide: ['un rectangle', 'un cercle', 'une ligne', 'un damier', 'à gauche', 'à droite'],
      paras: ['À gauche, on voit un rectangle jaune. À droite, on voit un grand cercle bleu.', 'Au milieu, des formes rouges et roses se croisent. Il y a aussi des triangles.', 'Des lignes noires traversent le tableau. L’une d’elles ondule comme un serpent. De petits damiers colorés sont posés çà et là.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu ressens devant ce tableau et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Ce tableau me fait penser à…', 'Je ressens…', 'J’aime… parce que…', 'Si c’était une musique,…'], aide: ['joyeux', 'une musique', 'danser', 'parce que', 'imaginer'],
      paras: ['Ce tableau me rend joyeux.', 'Il me rend joyeux parce que les couleurs sont vives et que tout a l’air de danser.', 'Si c’était une musique, elle serait rapide, avec beaucoup d’instruments. J’aime imaginer ce que je veux dans ces formes.'] },
  ],
  videos: [{ titre: 'Vassily Kandinsky, l’inventeur de l’art abstrait', source: 'Lumni', url: 'https://www.lumni.fr/video/vassily-kandinsky-l-inventeur-de-l-art-abstrait' }],
  qcm: Q10, exercices: X10,
};
