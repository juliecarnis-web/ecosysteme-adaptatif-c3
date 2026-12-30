// Planche des représentations (#planche) : toutes les représentations du moteur, pour les vérifier d'un coup d'œil.
// Page de contrôle pour l'enseignante ; elle n'est pas dans le menu.
import { fig } from '../rep/index.js';
import { carre, rectangle, triangle, polyRegulier, enL, trapeze, losange } from '../rep/polygone.js';
import { rendu, VALEURS } from './dec.js';
import { DESSINS } from '../rep/objets.js';
import { esc } from './texte.js';

const G = [
  ['Chaîne des unités (fiches mémo)', 'Vers l’unité plus petite : × ; vers l’unité plus grande : ÷. L’unité de référence est en couleur.', [
    { t: 'unites', u: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], fort: 'm' }, { t: 'unites', u: ['t', 'kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], pas: ['1 000', '10', '10', '10', '10', '10', '10'], fort: 'kg' },
    { t: 'unites', u: ['hL', 'daL', 'L', 'dL', 'cL', 'mL'], fort: 'L' }, { t: 'unites', u: ['m²', 'dm²', 'cm²'], pas: ['100', '100'] }]],
  ['Tableau de conversion', 'Le nombre est placé (chiffre des unités dans la colonne de son unité, virgule juste après), puis la virgule est déplacée ; les zéros ajoutés sont encadrés.', [
    { t: 'tableau', famille: 'longueur', etape: 'vide' }, { t: 'tableau', famille: 'longueur', nombre: '2,4', u: 'm', vers: 'cm', etape: 'place' }, { t: 'tableau', famille: 'longueur', nombre: '2,4', u: 'm', vers: 'cm', etape: 'fin' },
    { t: 'tableau', famille: 'longueur', nombre: '350', u: 'cm', vers: 'm', etape: 'virgule' }, { t: 'tableau', famille: 'masse', nombre: '2,75', u: 't', vers: 'kg', etape: 'fin' },
    { t: 'tableau', famille: 'contenance', nombre: '450', u: 'mL', vers: 'L', etape: 'fin' }, { t: 'tableau', famille: 'aire', nombre: '4,5', u: 'dm²', vers: 'cm²', etape: 'fin' }]],
  ['Règle graduée', '1 graduation = 1 mm ; l’objet est posé contre la règle.', [{ t: 'regle', cm: 12, objet: { type: 'crayon', depart: 0, mm: 84 }, lire: true }, { t: 'regle', cm: 10, objet: { type: 'clou', depart: 20, mm: 47 } }]],
  ['Horloges', 'Petite aiguille épaisse (heures), grande aiguille (minutes), aiguille fine avec contrepoids (secondes) ; l’aiguille des heures avance avec les minutes.', [{ rang: [{ t: 'horloge', h: 1, m: 25, s: 0 }, { t: 'horloge', h: 3, m: 30, s: 45 }, { t: 'horloge', h: 11, m: 55, sec: false }, { t: 'horloge', vide: true }] }, { rang: [{ t: 'numerique', h: 1, m: 33, s: 40, ampm: 'PM' }, { t: 'numerique', h: 13, m: 33, s: 40 }] }]],
  ['Droite des sauts et frise du temps', 'Les points sont placés à leur valeur ; un saut peut être caché (à trouver).', [{ t: 'sauts', points: [{ v: 675, lab: '6,75 €' }, { v: 700, lab: '7 €' }, { v: 1000, lab: '10 €' }], sauts: [{ de: 0, a: 1, lab: '+ 0,25 €' }, { de: 1, a: 2, lab: '+ 3 €' }] }, { t: 'sauts', titre: 'Frise du temps', points: [{ v: 0, lab: '13 h 50' }, { v: 600, lab: '14 h' }, { v: 2400, lab: '14 h 30' }], sauts: [{ de: 0, a: 1, lab: '+ 10 min' }, { de: 1, a: 2, cache: true }] }]],
  ['Pièces et billets', 'Vos illustrations, détourées. Les pièces respectent les diamètres des vraies pièces ; les billets, leurs proportions.', [{ t: 'monnaie', valeurs: [...VALEURS].reverse() }, { t: 'monnaie', valeurs: rendu(1685), plus: true }]],
  ['Balance et masses marquées', '', [{ rang: [{ t: 'balance', gauche: [{ objet: 'pomme', g: 150 }], droite: [100, 50] }, { t: 'balance', gauche: [{ objet: 'farine', g: 1000 }], droite: [500, 200] }] }]],
  ['Récipients gradués', '', [{ rang: [{ t: 'recipient', max: 1000, pas: 50, etiquettes: 200, niveau: 650, u: 'mL' }, { t: 'recipient', max: 100, pas: 10, etiquettes: 20, niveau: 30, u: 'cL' }, { t: 'recipient', max: 2, pas: 1, etiquettes: 1, u: 'L' }] }]],
  ['Figures cotées et codées (périmètres)', 'Dessinées en proportion des longueurs données.', [{ rang: [{ t: 'polygone', pts: triangle(7, 6, 5), cotes: ['7 cm', '6 cm', '5 cm'] }, { t: 'polygone', pts: carre(4.5), cotes: ['4,5 cm', null, null, null], codes: [1, 1, 1, 1], droits: [0, 1, 2, 3] }, { t: 'polygone', pts: rectangle(15, 8), cotes: ['1,5 dm', '8 cm', null, null], droits: [0, 1, 2, 3] }, { t: 'polygone', pts: trapeze(8, 4, 3.4), cotes: ['8 cm', '4 cm', '4 cm', '4 cm'] }, { t: 'polygone', pts: enL(7, 6, 3, 2), cotes: ['4 cm', '4 cm', '3 cm', '2 cm', '7 cm', '6 cm'] }, { t: 'polygone', pts: polyRegulier(6, 2), codes: [1, 1, 1, 1, 1, 1], cotes: ['2 cm', null, null, null, null, null] }, { t: 'polygone', pts: losange(3), codes: [1, 1, 1, 1], cotes: [null, '3 cm', null, null] }, { t: 'polygone', pts: polyRegulier(5, 3), cotes: ['3 cm', '3 cm', '3 cm', '3 cm', '3 cm'] }] }]],
  ['Figures sur quadrillage (aires et périmètres)', 'Aire : carreaux colorés et hachurés ; périmètre : contour en trait épais.', [{ rang: [{ t: 'quadrillage', lignes: ['####', '####', '##..'], aire: true, legende: '1 carreau = 1 cm²' }, { t: 'quadrillage', lignes: ['####', '####', '##..'], contour: true, marge: 1 }, { t: 'quadrillage', lignes: ['.##.', '####', '####', '.##.'], numeros: true }] }]],
  ['Horaires de bus et quadrillage avec demi-carreaux', 'Fiche horaire (modules de l’horloge) ; demi-carreaux et rectangle de référence (module du quadrillage).', [{ rang: [{ t: 'horaire', titre: 'Bus — arrêt École', tete: 'Départs', heures: ['8 h 10', '8 h 35', '9 h 05', '9 h 40'] }, { t: 'quadrillage', lignes: ['###/', '###.'], aire: true, titre: 'Figure A' }] }]],
  ['Objets de référence', '', [{ rang: Object.entries(DESSINS).map(([n, d]) => ({ t: 'objet', nom: n, legende: d.nom, px: 104 })) }]],
];
export function plancheHtml() {
  return `<h1>Les représentations</h1><p class="lead">Toutes les représentations de l’application, dessinées par un seul moteur. Page de contrôle : elle n’est pas dans le menu.</p>
    ${G.map(([t, d, L]) => `<section class="panel planche"><h2>${esc(t)}</h2>${d ? `<p class="vnote">${esc(d)}</p>` : ''}${L.map((x) => `<div class="pl-item">${fig(x)}</div>`).join('')}</section>`).join('')}`;
}
