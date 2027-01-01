// Semaine 19 — Les mots en -ail, -eil, -euil, -ouil : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const M = 'nom masculin : pas de -le à la fin.', F = 'nom féminin : -lle à la fin.', V = 'c’est un verbe : -lle à la fin.', U = 'après c ou g, j’écris ueil, pour garder le son [k] ou [g].', X = 'les noms formés avec « feuille » gardent -euille, même au masculin.', A = 'l’adjectif s’accorde : -eil au masculin, -eille au féminin.';
const G = lettres('19', { question: 'Complète la fin du mot : ail, aille, eil, eille, euil, ueil…', methode: ['quel son ? est-ce un nom masculin, un nom féminin ou un verbe ?', 'Nom masculin → une seule l. Nom féminin ou verbe → lle.'],
  etapes: (w, why) => [`<b>Je dis le mot</b> et j'écoute la fin : « ${w} ».`, '<b>Je cherche sa nature</b> : nom masculin, nom féminin ou verbe ?', `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis</b> le mot avec son déterminant ou son sujet.'],
  banque: `
1|Le *soleil* brille.|soleille|eil|${M}
1|Une *feuille* tombe.|feuil|euille|${F}
1|Le *travail* est fini.|travaille|ail|${M}
1|L'*abeille* vole.|abeil|eille|${F}
1|Il dort dans un *fauteuil*.|fauteuille|euil|${M}
1|La *grenouille* saute.|grenouil|ouille|${F}
1|J'ai *sommeil*.|sommeille|eil|${M}
1|La *paille* est jaune.|pail|aille|${F}
1|L'*écureuil* grimpe.|écureuille|euil|${M}
1|La *bouteille* est vide.|bouteil|eille|${F}
1|Le *détail* compte.|détaille|ail|${M}
1|Mon *oreille* me fait mal.|oreil|eille|${F}
1|Le *réveil* sonne.|réveille|eil|${M}
1|Une *médaille* d'or.|médail|aille|${F}
1|Le *rail* est droit.|raille|ail|${M}
1|La *corbeille* est pleine.|corbeil|eille|${F}
1|Un bon *conseil*.|conseille|eil|${M}
1|La *taille* du lion.|tail|aille|${F}
1|Le *chevreuil* court.|chevreuille|euil|${M}
1|La *citrouille* est ronde.|citrouil|ouille|${F}
1|L'*ail* sent fort.|aille|ail|${M}
1|La *muraille* est haute.|murail|aille|${F}
1|Un *orteil* cassé.|orteille|eil|${M}
1|La *bataille* commence.|batail|aille|${F}
1|Un *appareil* photo.|appareille|eil|${M}
1|Une *nouille* froide.|nouil|ouille|${F}
1|Le *seuil* de la porte.|seuille|euil|${M}
1|La *veille* de Noël.|veil|eille|${F}
1|Un *éventail* rouge.|éventaille|ail|${M}
1|La *rouille* ronge le fer.|rouil|ouille|${F}
1|Le *portail* est ouvert.|portaille|ail|${M}
1|Une *groseille* rouge.|groseil|eille|${F}
1|Le *cercueil* du pharaon.|cerceuil|ueil|${U}
1|Le *bétail* broute.|bétaille|ail|${M}
1|Une *merveille* de gâteau.|merveil|eille|${F}
1|Un *épouvantail* dans le champ.|épouvantaille|ail|${M}
1|La *volaille* picore.|volail|aille|${F}
1|Le *deuil* du roi.|deuille|euil|${M}
1|Une *trouvaille* étonnante.|trouvail|aille|${F}
1|Le *treuil* soulève la pierre.|treuille|euil|${M}
2|Le long couloir *accueille* les visiteurs.|acceuille|ueille|${U}
2|Le *sommeil* du pharaon est éternel.|sommeille|eil|${M}
2|L'ouvrier *travaille* au soleil.|travail|aille|${V}
2|Le *travail* des ouvriers est difficile.|travaille|ail|${M}
2|Cette pyramide est une *merveille*.|merveil|eille|${F}
2|On nous fait bon *accueil*.|acceuil|ueil|${U}
2|Le guide *conseille* de boire beaucoup.|conseil|eille|${V}
2|Le guide donne un bon *conseil*.|conseille|eil|${M}
2|Maman *réveille* mon frère.|réveil|eille|${V}
2|Le *réveil* est difficile.|réveille|eil|${M}
2|Il range ses billets dans son *portefeuille*.|portefeuil|euille|${X}
2|Un *recueil* de poèmes.|receuil|ueil|${U}
2|Le chien *surveille* la maison.|surveil|eille|${V}
2|Un *vitrail* coloré.|vitraille|ail|${M}
2|Le *gouvernail* du bateau est cassé.|gouvernaille|ail|${M}
2|La *canaille* s'est enfuie.|canail|aille|${F}
2|Quel *orgueil* !|orgeuil|ueil|${U}
2|Elle *cueille* des fleurs.|ceuille|ueille|${U}
2|Un *pareil* exploit est rare.|pareille|eil|${A}
2|Une chance *pareille* est rare.|pareil|eille|${A}
2|Un *vieil* homme creuse le sable.|vieille|eil|${A}
2|Une *vieille* femme prie.|vieil|eille|${A}
2|Le *fenouil* pousse dans le jardin.|fenouille|ouil|${M}
2|Ils mangent du *millefeuille*.|millefeuil|euille|${X}
2|Le pharaon *sommeille* sous la pierre.|sommeil|eille|${V}
2|La clé est couverte de *rouille*.|rouil|ouille|${F}
2|Un *corail* rouge décore le bijou.|coraille|ail|${M}
2|Le sculpteur *taille* la pierre.|tail|aille|${V}
2|La *ferraille* s'entasse au soleil.|ferrail|aille|${F}
2|Un *bouvreuil* chante dans l'arbre.|bouvreuille|euil|${M}
2|La pluie *mouille* le sable.|mouil|ouille|${V}
2|Le train *déraille* dans un virage.|dérail|aille|${V}
2|Le coffre était caché dans le *soupirail*.|soupiraille|ail|${M}
2|Il *fouille* la chambre secrète.|fouil|ouille|${V}
2|La *fouille* a duré dix ans.|fouil|ouille|${F}
2|La *corneille* se pose sur le mur.|corneil|eille|${F}
2|Un *cerfeuil* parfumé.|cerfeuille|euil|${M}
2|Un *chandail* de laine.|chandaille|ail|${M}
2|L'*écaille* du poisson brille.|écail|aille|${F}
2|Un gros *orteil* dépasse de la sandale.|orteille|eil|${M}
3|Le *travail* qu'il fait ne me plaît pas.|travaille|ail|${M}
3|Il *travaille* depuis l'aube dans la carrière.|travail|aille|${V}
3|Le *réveil* du pharaon n'aura jamais lieu.|réveille|eil|${M}
3|Un bruit étrange me *réveille*.|réveil|eille|${V}
3|Chaque *détail* de la tombe est noté.|détaille|ail|${M}
3|Le savant *détaille* la scène peinte.|détail|aille|${V}
3|Je *recueille* l'eau de pluie.|receuille|ueille|${U}
3|Ce *recueil* raconte la vie des pharaons.|receuil|ueil|${U}
3|Son *orgueil* l'a perdu.|orgeuil|ueil|${U}
3|Un *écueil* menace le bateau.|éceuil|ueil|${U}
3|Le *chèvrefeuille* parfume le jardin.|chèvrefeuil|euille|${X}
3|Le gardien *veille* sur le tombeau.|veil|eille|${V}
3|La *veille* du départ, il pleuvait.|veil|eille|${F}
3|Le *cercueil* est en or massif.|cerceuil|ueil|${U}
3|Je lui *conseille* de partir tôt.|conseil|eille|${V}
3|Le *conseil* du roi se réunit.|conseille|eil|${M}
3|Le *soleil* et le sable aveuglent les ouvriers.|soleille|eil|${M}
3|Sans *appareil*, impossible de prendre des photos.|appareille|eil|${M}
3|Le bateau *appareille* à midi.|appareil|eille|${V}
3|Sa *trouvaille* a changé l'histoire.|trouvail|aille|${F}
3|Un trésor *pareil* ne se trouve qu'une fois.|pareille|eil|${A}
3|Il *accueille* ses invités sur le seuil.|acceuille|ueille|${U}
3|Merci pour votre *accueil* chaleureux.|acceuil|ueil|${U}
3|Il faut que j'*aille* voir cette pyramide.|ail|aille|${V}
3|Sur le *seuil*, il se retourne.|seuille|euil|${M}
3|Un vieux *treuil* soulevait les pierres.|treuille|euil|${M}
3|Un *épouvantail* se dresse dans le désert.|épouvantaille|ail|${M}
3|Il *cueille* les dattes une à une.|ceuille|ueille|${U}
3|Un *éventail* de plumes rafraîchit la reine.|éventaille|ail|${M}
3|La *pagaille* règne sur le chantier.|pagail|aille|${F}
3|Le *bail* de la maison est signé.|baille|ail|${M}
3|Il *chatouille* le chameau.|chatouil|ouille|${V}
3|Les *tenailles* servent à tirer les clous.|tenails|ailles|${F}
3|Le *poitrail* du cheval est large.|poitraille|ail|${M}
3|Le *sérail* du sultan est gardé.|séraille|ail|${M}
3|Ce trésor *émerveille* les visiteurs.|émerveil|eille|${V}
3|La *broussaille* cache l'entrée.|broussail|aille|${F}
3|Le *deuil* du pharaon dure soixante-dix jours.|deuille|euil|${M}
3|Je ne trouve pas mon *portefeuille*.|portefeuil|euille|${X}
3|Une *bouteille* et un vase sont brisés.|bouteil|eille|${F}
` });
export const { id, all, random, model } = G;
