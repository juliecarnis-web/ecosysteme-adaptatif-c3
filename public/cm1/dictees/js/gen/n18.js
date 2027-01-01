// Semaine 18 — Les lettres finales muettes : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const d = (x) => `on entend la lettre dans « ${x} ».`, m = (x) => `c’est un mot à retenir${x ? ` ; pense à « ${x} »` : ''}.`;
const BANQUE = `
1|Un *grand* jardin.|gran|d|grande
1|Un *petit* chat.|peti|t|petite
1|Le chat est *gris*.|gri|s|grise
1|Un *long* voyage.|lon|g|longue
1|Le mur est *blanc*.|blan|c|blancheur
1|Un *gros* chien.|gro|s|grosse
1|Il fait *froid*.|froi|d|froide
1|Un *lézard* marche.|lézar|d|lézarder
1|Le pull est *vert*.|ver|t|verte
1|J'ai mal au *bras*.|bra|s|brassard
1|Le *chat* dort.|cha|t|chaton
1|Un *rond* rouge.|ron|d|ronde
1|Il est *surpris*.|surpri|s|surprise
1|Il saute d'un *bond*.|bon|d|bondir
1|Le plat est *chaud*.|chau|d|chaude
1|Un *saut* en hauteur.|sau|t|sauter
1|Le *bord* de la mer.|bor|d|border
1|Un *tas* de sable.|ta|s|tasser
1|Le *lait* est froid.|lai|t|laitier
1|Un *complot* secret.|complo|t|comploter
1|Le *vent* souffle.|ven|t|venteux
1|Un *fruit* mûr.|frui|t|fruitier
1|Un mur *bas*.|ba|s|basse
1|Le *chant* de l'oiseau.|chan|t|chanter
1|Un *client* attend.|clien|t|cliente
1|Un *tricot* rouge.|trico|t|tricoter
1|Un *retard* de train.|retar|d|retarder
1|Il est *content*.|conten|t|contente
1|Un *bois* sombre.|boi|s|boiserie
1|Le ciel est *haut*.|hau|t|haute
1|Une *dent* de lait.|den|t|dentiste
1|Le *renard* court.|renar|d|renarde
1|Un *pas* en avant.|pa|s|passer
1|Un oiseau *mort*.|mor|t|morte
1|Le *candidat* parle.|candida|t|candidate
1|Un *éclat* de rire.|écla|t|éclater
1|Il est *assis*.|assi|s|assise
1|Un *lit* confortable.|li|t|literie
1|Le *toit* est rouge.|toi|t|toiture
1|Un *avocat* arrive.|avoca|t|avocate
2|Le *bourgeois* porte un chapeau.|bourgeoi|s|bourgeoise
2|Les nuages sont *épais*.|épai|s|épaisse
2|Le drapeau *français* flotte.|françai|s|française
2|Il porte un *foulard* rouge.|foular|d|
2|Le garçon tient un *pistolet*.|pistoler|t|
2|Un *combat* dans la rue.|comba|t|combattre
2|Un *soldat* blessé crie.|solda|t|
2|Il est *debout* sur la barricade.|debou|t|
2|Un *tapis* recouvre le sol.|tapi|s|tapisser
2|Le *début* du tableau.|débu|t|débuter
2|Le combat fut *sanglant*.|sanglan|t|sanglante
2|Un *regard* triste.|regar|d|regarder
2|Le *départ* du bateau.|dépar|t|partir
2|Un *refus* net.|refu|s|refuser
2|Le *galop* du cheval.|galo|p|galoper
2|Un *camp* de soldats.|cam|p|camper
2|Le *champ* de bataille.|cham|p|champêtre
2|Un *drap* blanc.|dra|p|draper
2|Le *sirop* est sucré.|siro|p|
2|Un *coup* de feu.|cou|p|
2|Le *plomb* est lourd.|plom|b|plombier
2|Un *accord* de paix.|accor|d|accorder
2|Le *récit* est court.|réci|t|réciter
2|Un *permis* de conduire.|permi|s|permission
2|Le *sang* coule.|san|g|sanguin
2|Un *tronc* d'arbre.|tron|c|
2|Le *repos* du peuple.|repo|s|reposer
2|Un *outil* utile.|outi|l|outillage
2|Le *fusil* est chargé.|fusi|l|fusiller
2|Un *croquis* rapide.|croqui|s|
2|Il est *absent*.|absen|t|absente
2|Le *débat* est long.|déba|t|débattre
2|Un *chocolat* chaud.|chocola|t|chocolatier
2|Un *avis* différent.|avi|s|aviser
2|Le *bruit* des canons.|brui|t|bruiteur
2|Un *récent* combat.|récen|t|récente
2|Le *port* est vide.|por|t|portuaire
2|Un *géant* de pierre.|géan|t|géante
2|Ce n'est pas un *hasard*.|hasar|d|hasarder
2|Le *concert* commence.|concer|t|
3|Plusieurs *corps* sont au sol.|cor|ps|corporel
3|Le *temps* de la révolte est venu.|tem|ps|temporel
3|C'est le *prix* de la victoire.|pri|x|
3|Une *croix* sur la cathédrale.|croi|x|
3|Le *poids* du canon est énorme.|poi|ds|
3|Le *pouls* du blessé est faible.|pou|ls|
3|Une *souris* traverse la rue.|souri|s|
3|Il ne dit pas un *mot*.|mo|t|
3|La *paix* revient enfin.|pai|x|
3|Le *choix* du peuple est clair.|choi|x|
3|Une *brebis* s'est égarée.|brebi|s|
3|Il marche *toujours* en tête.|toujour|s|
3|Il y a *longtemps* de cela.|longtem|ps|temporel
3|Le *puits* est à sec.|pui|ts|
3|Une *noix* tombe de l'arbre.|noi|x|
3|Le *remords* le ronge.|remor|ds|
3|Il revient *parfois* à Paris.|parfoi|s|
3|Le *printemps* de la liberté.|printem|ps|
3|*Jamais* il ne reculera.|Jamai|s|
3|La *voix* de la foule.|voi|x|
3|Un *héros* mène le peuple.|héro|s|
3|Un *doigt* pointé vers le ciel.|doi|gt|
3|*Vingt* hommes avancent.|Vin|gt|
3|Le *discours* fut bref.|discour|s|
3|Un *poing* levé.|poin|g|poignet
3|La *fois* suivante, on compte les blessés.|foi|s|
3|Le *fond* du tableau est clair.|fon|d|profonde
3|Le *faubourg* s'est révolté.|faubour|g|bourgade
3|Un *étang* borde la ville.|étan|g|
3|Un *escroc* s'enfuit.|escro|c|
3|Un *instinct* de survie.|instin|ct|
3|Il y a un *accroc* à sa veste.|accro|c|
3|Il reste *dehors*.|dehor|s|
3|Le *velours* de sa veste est déchiré.|velour|s|
3|Un *parcours* difficile.|parcour|s|
3|Le *bourg* voisin est calme.|bour|g|bourgade
3|Il a *tort* de fuir.|tor|t|
3|Le *talus* protège les tireurs.|talu|s|
3|Un *cadenas* ferme la grille.|cadena|s|cadenasser
3|Le *nœud* de sa ceinture.|nœu|d|
`.trim().split('\n').map((l) => { const [n, ph, ko, x, fam] = l.split('|'); return `${n}|${ph}|${ko}|${x}|${fam ? (n === '3' && x.length > 1 ? m(fam) : d(fam)) : m('')}`; }).join('\n');
const G = lettres('18', { question: 'Écris la ou les lettres muettes qui manquent à la fin du mot.', methode: ['y a-t-il une lettre muette ?', 'Cherche un mot de la même famille, ou mets le mot au féminin.'],
  etapes: (w, why) => [`<b>Je dis le mot</b> « ${w} » : la dernière lettre ne s'entend pas.`, '<b>Je cherche un mot de la famille</b>, ou le féminin.', `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis</b> le mot en entier.'], banque: BANQUE });
export const { id, all, random, model } = G;
