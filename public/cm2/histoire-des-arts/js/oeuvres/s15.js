// Semaine 15 : Le Lac des cygnes (à écouter). L'image est un tableau de Degas, avec son vrai titre : une illustration (écart n° 3, validé par Julie). Sources : README.md. Dictée dessinée : texte de Julie. Le reste est rédigé par Claude, validé par Julie.
import { Q15 } from './q15.js';
import { X15 } from './x15.js';
export const S15 = {
  id: '15', pret: true,
  noms: { auteur: 'Compositeur', technique: 'Genre' },
  image: { l: 1400, h: 1116, fine: false, alt: 'Un tableau brun et blanc : des danseuses en tutu répètent sur la scène d’un théâtre ; certaines dansent, d’autres attendent.', legende: 'Edgar Degas, Répétition d’un ballet sur la scène, 1874, musée d’Orsay. Ce tableau ne montre pas Le Lac des cygnes', credit: 'Domaine public (Wikimedia Commons)' },
  ecoute: { url: 'https://commons.wikimedia.org/wiki/File:Tchaikovsky_Swan_Lake_Op.20_No.10._Sc%C3%A8ne.ogg', quoi: 'la scène du lac' },
  devinette: 'Un prince rencontre une princesse. Un sorcier l’a changée en oiseau. Leur histoire se danse, au bord de l’eau.',
  dictee: {
    texte: [
      'Ferme les yeux. Laisse-toi transporter au bord d’un lac mystérieux caché au cœur d’une forêt sombre, sous la lueur argentée de la pleine lune. Une musique douce, envoûtante et mélancolique s’élève dans la nuit, portée par le chant plaintif d’un hautbois.',
      'Sur l’eau scintillante enveloppée d’une brume légère, des silhouettes d’une grâce infinie apparaissent : ce sont des ballerines vêtues de tutus d’un blanc éclatant, semblables à de délicates plumes de cygne.',
      'Au centre, la reine des cygnes se tient sur une jambe, les bras gracieusement levés et arqués comme des ailes prêtes à s’envoler. Sa tête est délicatement penchée, couronnée d’un diadème de plumes blanches.',
      'Autour d’elle, les autres danseuses forment un cercle parfait, créant une vague poétique de mouvements synchronisés qui semble flotter entre l’eau et le ciel.',
    ],
    consigne: ['Sur ta feuille, trace au crayon la silhouette de la reine des cygnes en pleine danse, debout sur la pointe des pieds, ses bras étirés comme des ailes majestueuses.', 'Dessine autour d’elle la forme ronde du lac sous une grande lune brillante, et quelques silhouettes de danseuses ou de cygnes qui l’accompagnent sur l’eau.', 'Comment imagines-tu cette danse magique au clair de lune ?'],
  },
  presentation: 'Le Lac des cygnes est un ballet : une histoire racontée par la danse et la musique, sans paroles. Le compositeur russe Piotr Ilitch Tchaïkovski a écrit la musique. Le ballet est dansé pour la première fois à Moscou, en 1877. Il raconte l’histoire d’Odette, une princesse changée en cygne par un sorcier.',
  observe: [
    'La musique commence doucement, avec un hautbois.',
    'Elle est lente et un peu triste.',
    'Puis tout l’orchestre joue : elle devient plus forte.',
    'Personne ne chante. Ce sont les instruments et les danseurs qui racontent.',
    'Sur le tableau de Degas, des danseuses répètent. Certaines dansent, d’autres se reposent.',
    'Leurs tutus sont blancs et légers, comme des plumes.',
  ],
  idee: 'Le Lac des cygnes est un ballet de Tchaïkovski, dansé pour la première fois en 1877. La danse et la musique racontent l’histoire.',
  mots: [
    ['un ballet', 'un spectacle où l’on raconte une histoire en dansant'],
    ['un chorégraphe', 'une personne qui invente les mouvements de la danse'],
    ['une ballerine', 'une danseuse de ballet'],
    ['un tutu', 'la jupe légère des danseuses'],
    ['un hautbois', 'un instrument à vent, en bois, au son doux'],
    ['un acte', 'une grande partie d’un spectacle ; ce ballet en a quatre'],
    ['mélancolique', 'un peu triste et rêveur'],
  ],
  savoir: [
    'Le jour, Odette est un cygne. La nuit, elle redevient une femme.',
    'Le prince Siegfried lui jure son amour. Mais le sorcier Rothbart le trompe avec sa fille Odile, le cygne noir.',
    'La fin change selon les spectacles : parfois heureuse, parfois triste.',
    'En 1877, le ballet n’a pas eu un grand succès. En 1895, Marius Petipa et Lev Ivanov inventent de nouveaux pas : c’est cette version que l’on connaît.',
    'La même danseuse joue Odette et Odile, le cygne blanc et le cygne noir.',
  ],
  pieges: [
    'Le tableau n’est <b>pas l’œuvre de la semaine</b>. Degas a peint une autre répétition, trois ans avant.',
    'Tchaïkovski a écrit la <b>musique</b>. Ce n’est pas lui qui a inventé les <b>pas de danse</b>.',
    'Dans un ballet, on <b>ne parle pas</b>.',
  ],
  details: { attente: { x: 0, y: 395, w: 560, h: 680, nom: 'les danseuses qui attendent' }, danse: { x: 815, y: 395, w: 245, h: 325, nom: 'les danseuses qui dansent' }, assise: { x: 470, y: 605, w: 445, h: 475, nom: 'la danseuse assise' } },
  methode: [
    ['J’écoute, les yeux fermés', 'Je me demande : la musique est-elle <b>lente</b> ou <b>rapide</b> ? <b>Douce</b> ou <b>forte</b> ?', null],
    ['Je cherche les instruments', 'Au début, j’entends un <b>hautbois</b>. Ensuite, d’autres instruments arrivent.', null],
    ['Je pense à l’histoire', 'Odette est prisonnière d’un <b>sort</b>. La musique dit sa <b>tristesse</b>.', null],
    ['Je dis ce que je ressens', 'J’explique <b>pourquoi</b> : « Cette musique me rend triste, car elle est lente. »', null],
  ],
  banque: {
    communs: ['un ballet', 'une danseuse', 'un cygne', 'un lac', 'un tutu', 'une plume', 'un sorcier', 'un prince', 'une musique', 'un orchestre', 'la lune'],
    propres: ['Tchaïkovski', 'Odette', 'Siegfried', 'Moscou'],
    verbes: ['danser', 'tourner', 'glisser', 's’envoler', 'écouter', 'pleurer', 'aimer', 'tromper'],
    adjectifs: ['gracieux', 'blanc', 'léger', 'triste', 'mélancolique', 'romantique', 'doux', 'magique', 'fragile'],
    invariables: ['doucement', 'lentement', 'soudain', 'ensemble', 'sous', 'autour'],
  },
  ecrire: [
    { id: 'presente', titre: 'Je présente', q: 'Présente l’œuvre : son titre, son compositeur, sa date, et ce que c’est.', rappel: 'Je lis le cartel et je fais des phrases complètes.',
      debuts: ['Cette œuvre s’appelle…', 'C’est un ballet…', 'La musique est de…', 'Il a été dansé pour la première fois…'], aide: ['un ballet', 'Tchaïkovski', 'Moscou', '1877', 'un cygne'],
      paras: ['Cette œuvre s’appelle Le Lac des cygnes. C’est un ballet.', 'La musique est de Piotr Ilitch Tchaïkovski, un compositeur russe. Le ballet a été dansé pour la première fois à Moscou, en 1877.', 'Il raconte l’histoire d’Odette. Un sorcier l’a changée en cygne. Le prince Siegfried tombe amoureux d’elle.'] },
    { id: 'decris', titre: 'Je décris', q: 'Décris la musique : sa vitesse, sa force, ses instruments.', rappel: 'Je décris ce que j’entends, dans l’ordre. J’ajoute des adjectifs.',
      debuts: ['Au début, j’entends…', 'La musique est…', 'Ensuite,…', 'À la fin,…'], aide: ['un hautbois', 'lentement', 'doux', 'l’orchestre', 'plus fort', 'mélancolique'],
      paras: ['Au début, j’entends un hautbois. La musique est lente.', 'La musique est douce et mélancolique. Elle ressemble à une plainte.', 'Ensuite, tout l’orchestre joue. Le son grandit, comme si un danger arrivait. On imagine les cygnes qui glissent sur l’eau.'] },
    { id: 'ressens', titre: 'Je ressens', avis: true, q: 'Dis ce que tu ressens en écoutant cette musique et explique pourquoi.', rappel: 'Je donne mon avis avec « je », puis j’explique avec « parce que » ou « car ».',
      debuts: ['Cette musique me rend…', 'Elle me fait penser à…', 'J’imagine…', 'J’aimerais…'], aide: ['triste', 'un cygne', 'la lune', 'parce que', 'doucement'],
      paras: ['Cette musique me rend un peu triste.', 'Elle me rend triste parce qu’elle est lente et que le hautbois semble pleurer.', 'J’imagine un lac, la nuit, avec des cygnes blancs. J’aimerais qu’Odette soit libérée à la fin.'] },
  ],
  videos: [
    { son: true, titre: 'La scène du lac (acte II)', source: 'Orchestre philharmonique de Londres, direction John Barbirolli, 1933, sur Wikimedia Commons, 2 min 30', url: 'https://commons.wikimedia.org/wiki/File:Tchaikovsky_Swan_Lake_Op.20_No.10._Sc%C3%A8ne.ogg' },
    { titre: 'Le Lac des cygnes, symbole du romantisme', source: 'Lumni', url: 'https://www.lumni.fr/video/le-lac-des-cygnes-symbole-du-romantisme' },
    { son: true, titre: 'Le Lac des cygnes raconté par Natalie Dessay', source: 'Didier Jeunesse, YouTube, 56 min : à écouter en plusieurs fois', url: 'https://www.youtube.com/watch?v=c4FjyGPxFqk' },
  ],
  // Le texte commun dit « observe bien l’image » : adapté à une musique.
  ressenti: ['Maintenant, écoute bien la musique. Considérant ce que tu sais désormais, donne tous les mots qui te passent par l’esprit et qui évoquent cette œuvre. Au fur et à mesure, organise-les par classe grammaticale (nom, verbe, adjectif…).', 'Fais un bilan de ce que tu ressens en écoutant cette œuvre.'],
  qcm: Q15, exercices: X15,
};
