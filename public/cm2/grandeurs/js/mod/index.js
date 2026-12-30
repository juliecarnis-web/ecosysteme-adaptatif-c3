// Les 7 modules interactifs, rattachés à leurs chapitres (comme « Déplier un solide » dans Géométrie).
// Page d'un module (#entrainer?outil=montre&n=3, #classe?outil=montre&n=3) : des exercices du chapitre faits avec le module, l'un après l'autre,
// au niveau choisi ; indice, 2 essais, message ciblé, correction. Au tableau : grande taille, plein écran (F), sans défilement.
import { esc } from '../gm/texte.js';

export const MODULES = [
  { id: 'montre', titre: 'L’horloge et les durées', ico: '🕒', eleve: 'Je place les aiguilles et je calcule des durées.', texte: 'Place les aiguilles, construis la frise des sauts d’une durée, fais reculer la montre pour retrouver une heure de début, choisis un bus dans un horaire.', types: { 3: { 1: ['placer', 'frise'], 2: ['frise', 'debut', 'avancer'], 3: ['debut', 'horaires', 'frise'] } } },
  { id: 'caisse', titre: 'La caisse', ico: '💶', eleve: 'Je paie et je rends la monnaie avec des pièces et des billets.', texte: 'Rends la monnaie avec le moins de pièces possible, paie un panier, vérifie un budget, paie quand la caisse n’a plus certaines pièces, paie de deux façons.', types: { 1: { 1: ['caisse', 'moins'], 2: ['moins', 'panier'], 3: ['panier', 'budget', 'moins'] }, 2: { 1: ['composer', 'limitee'], 2: ['limitee', 'deux-caisse'], 3: ['deux-caisse', 'limitee'] } } },
  { id: 'tableau', titre: 'Le tableau de conversion', ico: '🔢', eleve: 'Je convertis en plaçant les zéros et la virgule.', texte: 'Place les zéros et la virgule dans le tableau pour convertir.', types: { 0: ['tableau'], 4: ['tableau'], 5: ['tableau'], 7: ['tableau'] } },
  { id: 'regle', titre: 'La règle graduée', ico: '📏', eleve: 'Je mesure et je construis des longueurs au millimètre.', texte: 'Construis une longueur au millimètre, mesure un objet qui ne commence pas au 0, construis une ligne brisée, range des longueurs, mesure les côtés d’une figure pour son périmètre.', types: { 0: { 1: ['regle'], 2: ['reperes', 'regle', 'ranger'], 3: ['reperes', 'brisee', 'ranger'] }, 6: ['perim-regle'] } },
  { id: 'balance', titre: 'La balance', ico: '⚖️', eleve: 'J’équilibre la balance avec des masses marquées.', texte: 'Équilibre la balance avec la boîte de masses de la classe, raisonne avec des masses sur les deux plateaux, pèse puis convertis en kg, partage une masse.', types: { 4: { 1: ['equilibrer', 'boite'], 2: ['boite', 'deux-plateaux'], 3: ['deux-plateaux', 'peser-kg', 'partage'] } } },
  { id: 'recipient', titre: 'Les récipients', ico: '🫗', eleve: 'Je remplis, je verse et je compare des contenances.', texte: 'Remplis un récipient gradué (graduations de 25 ou 50 mL, quantité donnée dans une autre unité), compte les verres pour remplir une bouteille, résous des transvasements.', types: { 5: { 1: ['remplir'], 2: ['remplir', 'verres', 'transvaser'], 3: ['transvaser', 'verres', 'remplir'] } } },
  { id: 'quadrillage', titre: 'Le quadrillage', ico: '▦', eleve: 'Je construis des figures et je compte leur aire et leur périmètre.', texte: 'Aires et périmètres : un carreau qui vaut 4 cm², des demi-carreaux, même aire mais autre périmètre, un carreau à enlever, des côtés doublés.', types: { 6: ['contour'], 7: { 1: ['colorier', 'unite'], 2: ['unite', 'demi', 'colorier'], 3: ['demi', 'unite', 'colorier'] }, 8: { 1: ['doubler', 'enlever', 'colorier'], 2: ['meme-aire', 'enlever', 'doubler', 'contour'], 3: ['meme-aire', 'enlever', 'doubler', 'colorier'] } } },
];
export const modulesDu = (ch) => MODULES.filter((m) => m.types[ch]);
/** Liens vers les modules des chapitres choisis (réglages de S'entraîner et d'En classe). */
export function liensModules(chs, route) {
  const L = []; for (const ch of chs) for (const m of modulesDu(ch)) if (!L.some(([x]) => x.id === m.id && x.ch === ch)) L.push([{ ...m, ch }, ch]);
  if (!L.length) return '';
  return `<div class="panel dp-lien mod-liens"><h2>À manipuler</h2><ul class="mod-l">${L.map(([m, ch]) => `<li><a class="btn ghost" href="#${route}?outil=${m.id}&n=${ch}"><span aria-hidden="true">${m.ico}</span> ${esc(m.titre)} <small>chapitre ${ch}</small></a></li>`).join('')}</ul></div>`;
}
