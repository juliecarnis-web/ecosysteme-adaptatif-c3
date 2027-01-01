// Semaine 1 — La tour Eiffel · Le pluriel des noms (1). Textes de Julie. « / » sépare les groupes de mots dictés.
// notes : pour chaque mot délicat, ce que la correction doit savoir.
//   v = infinitif (verbe conjugué), suj = son sujet · n = 's' (pluriel) ou 'i' (le s ou le x fait partie du mot) · adj = accord avec…
//   aide = explication · faux = erreurs proposées dans la dictée à choix · propre = nom propre, écrit au tableau · dur = mot difficile
import { mots } from './outils.js';
export const S01 = {
  id: '01',
  // Mots choisis dans les dictées de Julie (jeudi et vendredi), chacun dans la couleur où il apparaît.
  // Mots choisis dans les dictées de Julie (jeudi et vendredi), chacun dans la couleur où il apparaît.
  mots: [
    mots("la tour | La tour du château est haute.; la construction; nécessiter | Ce travail va nécessiter du temps.; plusieurs; un millier; une tonne | Cette voiture pèse une tonne.; le fer | Cette grille est en fer.; après; les travaux; se terminer | Le film va se terminer tard.; la peinture; protéger | Il faut protéger la nature.; la structure; métallique"),
    mots("chaque | Chaque matin, je bois du lait.; le soir; le début; la nuit; une ampoule; briller | Les étoiles vont briller cette nuit.; le sommet; au-dessus; rayonner | Le soleil va rayonner toute la journée.; longtemps; le ciel"),
    mots("aujourd'hui; célèbre; un monument; accueillir; un million; un visiteur; venu | Il est venu à pied.; nombreux; un pays | La France est un pays.; demeurer | La porte doit demeurer fermée.; un symbole; le monde; entier | Il a mangé le gâteau entier."),
  ],
  jeudi: [
    ["La tour Eiffel / nécessite plusieurs milliers / de tonnes de fer."],
    ["Chaque soir, / des milliers d'ampoules / brillent jusqu'au sommet."],
    ["Aujourd'hui, / ce célèbre monument / accueille des visiteurs / venus du monde entier."],
  ],
  vendredi: [
    ["La construction / de la tour Eiffel / nécessite plusieurs milliers / de tonnes de fer.", "Après deux ans, / les travaux se terminent / et de la peinture protège / la structure métallique."],
    ["Au début de chaque nuit, / des milliers d'ampoules / brillent au-dessus du sommet / et rayonnent longtemps / dans le ciel."],
    ["Aujourd'hui, / ce monument célèbre / accueille des millions de visiteurs / venus de nombreux pays / et demeure un symbole / de la France."],
  ],
  notes: {
    Eiffel: { propre: true }, France: { propre: true },
    construction: { dur: 1, aide: 'Le son « sion » s’écrit -tion : la construction.', faux: ['construcsion', 'constructions'] },
    nécessite: { dur: 1, v: 'nécessiter', suj: 'la tour ou la construction (elle)', aide: 'Un c, puis deux s : né-ces-site.', faux: ['nécessites', 'nécessitent'] },
    plusieurs: { dur: 1, n: 'i', aide: '« Plusieurs » veut dire « plus d’un » : il finit toujours par s.', faux: ['plusieur', 'plusieures'] },
    milliers: { dur: 1, n: 's', regle: 1, det: 'plusieurs / des', aide: '« Plusieurs » et « des » annoncent un pluriel : milliers prend un s.', faux: ['millier', 'milliés'] },
    tonnes: { n: 's', regle: 1, aide: 'Il y a des milliers de tonnes : plus d’une, donc un s.', faux: ['tonne', 'tones'] },
    fer: { aide: 'Le fer est un métal. « Faire » est un verbe.', homo: ['faire'], faux: ['faire', 'fers'] },
    chaque: { dur: 1, aide: '« Chaque » est toujours suivi d’un nom au singulier.', faux: ['chaques', 'chac'] },
    soir: { aide: 'Après « chaque », le nom reste au singulier : chaque soir.', regle: 1, faux: ['soirs', 'soire'] },
    nuit: { aide: 'Après « chaque », le nom reste au singulier : chaque nuit.', regle: 1, faux: ['nuits', 'nuie'] },
    ampoules: { dur: 1, n: 's', regle: 1, aide: 'Des milliers d’ampoules : il y en a plusieurs, donc un s. Devant p, j’écris m.', faux: ['ampoule', 'anpoules'] },
    brillent: { dur: 1, v: 'briller', suj: 'des milliers d’ampoules (elles)', aide: 'Elles brillent : le verbe prend -ent.', faux: ['brille', 'brilles'] },
    jusqu: { dur: 1 },
    sommet: { dur: 1, aide: 'Deux m, et un t muet à la fin : le sommet.', faux: ['somet', 'sommé'] },
    "aujourd'hui": { dur: 1, aide: 'Un seul mot, avec une apostrophe : aujourd’hui.', faux: ['aujourdhui', "aujourd'huit"] },
    célèbre: { dur: 1, aide: 'Un accent aigu, puis un accent grave : cé-lè-bre.', faux: ['celèbre', 'célébre'] },
    monument: { aide: 'Un t muet à la fin : le monument.', regle: 1, faux: ['monuments', 'monumant'] },
    accueille: { dur: 1, v: 'accueillir', suj: 'ce monument (il)', aide: 'Après le c, j’écris -ueil- : il accueille.', faux: ['accueil', 'acceuille'] },
    visiteurs: { n: 's', regle: 1, aide: '« Des visiteurs » : plus d’un, donc un s.', faux: ['visiteur', 'visiteures'] },
    venus: { dur: 1, n: 's', adj: 'visiteurs', aide: 'Qui est venu ? Les visiteurs : masculin pluriel, venus.', faux: ['venu', 'venues'] },
    entier: { aide: 'Le monde entier : au féminin, on entend le r (entière).', faux: ['entié', 'entiers'] },
    après: { dur: 1, n: 'i', aide: 'Un accent grave et un s : après.', faux: ['aprés', 'aprè'] },
    ans: { n: 's', regle: 1, aide: 'Deux ans : plus d’un, donc un s.', homo: ['en'], faux: ['an', 'en'] },
    travaux: { dur: 1, n: 's', aide: 'Un travail, des travaux : le pluriel se finit par -aux.', faux: ['travails', 'traveaux'] },
    terminent: { dur: 1, v: 'se terminer', suj: 'les travaux (ils)', aide: 'Ils se terminent : le verbe prend -ent.', faux: ['termine', 'terminents'] },
    peinture: { dur: 1, aide: 'Comme « peindre » : le son « in » s’écrit ein.', faux: ['pinture', 'peintures'] },
    protège: { dur: 1, v: 'protéger', suj: 'la peinture (elle)', aide: 'Un accent grave devant -ge : elle protège.', faux: ['protége', 'protègent'] },
    structure: { dur: 1, faux: ['structures', 'strukture'] },
    métallique: { dur: 1, adj: 'structure', aide: 'Deux l, comme dans « métallisé » : métallique.', faux: ['métalique', 'métalliques'] },
    début: { dur: 1, aide: 'Un t muet, comme dans « débuter ».', faux: ['débu', 'débuts'] },
    'au-dessus': { dur: 1, n: 'i', aide: 'Deux s et un trait d’union : au-dessus.', faux: ['au dessus', 'au-desus'] },
    rayonnent: { dur: 1, v: 'rayonner', suj: 'des milliers d’ampoules (elles)', aide: 'Elles rayonnent : le verbe prend -ent.', faux: ['rayonne', 'rayonnes'] },
    longtemps: { dur: 1, n: 'i', aide: 'Long + temps, en un seul mot : longtemps.', faux: ['longtemp', 'lontemps'] },
    ciel: { aide: 'Le ciel est au-dessus de nous. Le sel est dans la salière.', faux: ['ciels', 'siel'] },
    millions: { dur: 1, n: 's', regle: 1, aide: 'Des millions : plus d’un, donc un s.', faux: ['million', 'milions'] },
    nombreux: { dur: 1, n: 'i', adj: 'pays', aide: 'Nombreux finit toujours par x au masculin. Devant b, j’écris m.', faux: ['nombreus', 'nonbreux'] },
    pays: { dur: 1, n: 'i', regle: 1, aide: '« Pays » finit déjà par s au singulier : il ne change pas au pluriel.', faux: ['pay', 'payx'] },
    demeure: { dur: 1, v: 'demeurer', suj: 'ce monument (il)', aide: 'Il demeure = il reste : le verbe prend -e.', faux: ['demeures', 'demeurent'] },
    symbole: { dur: 1, aide: 'Un y, et un m devant le b : le symbole.', faux: ['simbole', 'symboles'] },
    dans: { n: 'i', faux: ['dent', 'dan'] },
  },
};
