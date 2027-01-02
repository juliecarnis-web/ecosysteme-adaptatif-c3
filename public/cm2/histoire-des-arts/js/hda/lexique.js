// La collecte de mots : l'appli propose une classe pour chaque mot, l'enseignante corrige d'un clic.
import { PRETES } from '../oeuvres/index.js';
export const CLASSES = [['communs', 'Noms communs'], ['propres', 'Noms propres'], ['verbes', 'Verbes'], ['adjectifs', 'Adjectifs'], ['invariables', 'Mots invariables'], ['autres', 'Autres']];
const liste = (t) => t.trim().split(/\s*,\s*/);
// Mots courants pour parler d'une œuvre. Les banques de mots des semaines s'y ajoutent.
const BASE = {
  adjectifs: liste('beau, belle, joli, jolie, laid, laide, grand, grande, petit, petite, gros, grosse, haut, haute, long, longue, court, courte, large, étroit, étroite, rond, ronde, carré, carrée, pointu, pointue, rouge, bleu, bleue, jaune, vert, verte, noir, noire, blanc, blanche, gris, grise, rose, orange, violet, violette, marron, brun, brune, doré, dorée, clair, claire, sombre, vif, vive, pâle, coloré, colorée, chaud, chaude, froid, froide, doux, douce, dur, dure, lisse, rugueux, calme, triste, gai, gaie, joyeux, joyeuse, heureux, heureuse, étrange, bizarre, drôle, effrayant, effrayante, inquiétant, inquiétante, impressionnant, impressionnante, fascinant, fascinante, élégant, élégante, discret, discrète, pensif, pensive, rêveur, rêveuse, vivant, vivante, ancien, ancienne, vieux, vieille, moderne, jeune, nouveau, nouvelle, réaliste, abstrait, abstraite, célèbre, précieux, précieuse, fragile, solide, immense, minuscule, léger, légère, lourd, lourde, fort, forte, lent, lente, rapide, seul, seule, assis, assise, magnifique, sublime, superbe, timide, sage, sérieux, sérieuse, noble, riche, pauvre, simple, flou, floue, net, nette, fin, fine, bleuté, bleutée, brumeux, brumeuse, lumineux, lumineuse, majestueux, majestueuse'),
  verbes: liste('être, avoir, voir, dire, faire, mettre, prendre, peindre, croire, sourire, rire, écrire, lire, vivre, attendre, entendre, descendre, apparaître, disparaître, reconnaître, connaître, comprendre, suivre, construire, détruire, plaire, sourit, regarde, pense, rêve, pose, porte, semble, montre, représente, observe, imagine, attend, cache'),
  invariables: liste('debout, devant, derrière, dessus, dessous, au-dessus, au-dessous, dans, sur, sous, avec, sans, entre, parmi, contre, vers, chez, pour, par, près, loin, au loin, autour, à côté, à gauche, à droite, au milieu, au centre, au fond, en haut, en bas, ici, là, là-bas, partout, très, trop, peu, plus, moins, presque, toujours, jamais, souvent, parfois, aujourd’hui, hier, autrefois, puis, ensuite, enfin, alors, mais, ou, et, donc, or, ni, car, parce que, comme, quand, bien, mal, vite, ensemble, à peine'),
  communs: liste('mystère, beauté, douceur, calme, silence, tristesse, joie, peur, rêve, secret, ombre, lumière, couleur, peinture, tableau, peintre, artiste, modèle, musée, cadre, œuvre, portrait, visage, yeux, regard, bouche, nez, front, cheveux, main, mains, bras, doigts, vêtement, robe, voile, tissu, paysage, nature, montagne, montagnes, rivière, eau, pont, chemin, ciel, brume, brouillard, arbre, arbres, rocher, rochers, femme, dame, homme, personne, mari, roi, reine, château, élégance, grâce, tranquillité, histoire, époque, renaissance, sourire, décor, détail, contour, forme, matière, bois, huile, monument, monuments, bâtiment, bâtiments, instrument, instruments, mouvement, mouvements, moment, sentiment, sentiments, firmament, vêtements, chapeau, bateau, oiseau, animal, cheval, mer, vague, pierre, pierres, tour, mur, porte, fenêtre, soleil, lune, nuit, jour, musique, danse, son, sons, voix, violon, émotion'),
};
const nu = (x) => x.toLowerCase().replace(/'/g, '’').trim();
const DET = /^(un|une|des|le|la|les|l’|du|de la|de l’|au|aux|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|ce|cet|cette|ces|deux|trois|plusieurs|quelques)(?:\s+|(?<=’))/i;
let DICO = null;
function dico() {
  if (DICO) return DICO;
  DICO = new Map();
  for (const B of [BASE, ...PRETES.map((s) => s.banque)]) for (const [c, L] of Object.entries(B)) for (const m of L) { const k = nu(m).replace(c === 'communs' ? DET : /^$/, ''); if (!DICO.has(k)) DICO.set(k, c); }
  return DICO;
}
/** La classe proposée pour un mot ou un groupe de mots. */
export function classer(mot) {
  const brut = mot.trim().replace(/'/g, '’'), k = nu(brut), D = dico(), det = k.match(DET), reste = k.replace(DET, '');
  if (['propres', 'invariables'].includes(D.get(k))) return D.get(k);
  const sansDet = brut.replace(DET, '');
  if (/^\p{Lu}/u.test(sansDet) && (det || brut.split(/\s+/).length > 1 || (!D.has(k) && !/^\p{Lu}+$/u.test(brut)))) return 'propres';
  if (det) return 'communs';
  if (/^(se |s’)/.test(k)) return 'verbes';
  if (D.has(k)) return D.get(k);
  const pluriel = k.replace(/(s|x)$/, ''); if (D.has(pluriel)) return D.get(pluriel);
  if (/[a-zéèê]{2}ment$/.test(k)) return 'invariables';
  if (k.split(' ').length > 1) return 'autres';
  if (/(eux|euse|euses|able|ables|ible|ibles|if|ifs|ive|ives|ique|iques|elle|elles|ante|antes|ante|ueux)$/.test(reste)) return 'adjectifs';
  if (/(tion|tions|té|tés|eur|eurs|age|ages|esse|ure|ures|ance|ence|isme|iste)$/.test(k)) return 'communs';
  if (/(er|ir|oir|dre|tre)$/.test(k)) return 'verbes';
  return 'autres';
}
/** « un voile, sourire ; calme » → la liste des mots. */
export const decouper = (t) => t.split(/[,;\n/]+/).map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean).map((x) => x.slice(0, 40)).slice(0, 30);
