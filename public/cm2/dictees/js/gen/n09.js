// Semaine 9 — G ou ge : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const E = 'devant a, o ou u, il faut ge pour garder le son [j].', I = 'devant e, i ou y, un seul g suffit pour faire le son [j].', V = 'le verbe se termine par -ger : devant a ou o, je garde le e.';
const G = lettres('09', { question: 'Écris g ou ge pour compléter le mot.', methode: ['quelle lettre vient juste après le son [j] ?', 'Regarde la lettre qui suit : a, o, u → ge ; e, i, y → g.'],
  banque: `
1|Le *pigeon* s'envole.|pigon|ge|${E}
1|La *girafe* mange des feuilles.|jirafe|g|${I}
1|Voici un *bourgeon*.|bourgon|ge|${E}
1|Il y a du *danger*.|danjer|g|${I}
1|Le *plongeon* est réussi.|plongon|ge|${E}
1|Les *gens* attendent.|jens|g|${I}
1|Nous *mangeons* du pain.|mangons|ge|${V}
1|Le *genou* me fait mal.|jenou|g|${I}
1|Son *visage* est rouge.|visaje|g|${I}
1|Il *nageait* bien.|nagait|ge|${V}
1|Cette *image* est belle.|imaje|g|${I}
1|Le *cageot* est plein.|cagot|ge|${E}
1|Il est très *gentil*.|jentil|g|${I}
1|Nous *rangeons* la classe.|rangons|ge|${V}
1|Le *singe* grimpe.|sinje|g|${I}
1|Il porte un *gilet*.|jilet|g|${I}
1|Mon frère a la *rougeole*.|rougole|ge|${E}
1|La *neige* tombe.|neije|g|${I}
1|Elle *mangeait* une pomme.|mangait|ge|${V}
1|Une *bougie* éclaire la table.|boujie|g|${I}
1|Nous *nageons* dans la mer.|nagons|ge|${V}
1|Le *géant* dort.|jéant|g|${I}
1|Le poisson bouge ses *nageoires*.|nagoires|ge|${E}
1|L'*argent* est dans le coffre.|arjent|g|${I}
1|Il *bougeait* sans arrêt.|bougait|ge|${V}
1|Une *orange* bien mûre.|oranje|g|${I}
1|Nous *partageons* le gâteau.|partagons|ge|${V}
1|Le *gendarme* arrive.|jendarme|g|${I}
1|Un *esturgeon* nage.|esturgon|ge|${E}
1|Tourne la *page*.|paje|g|${I}
1|Il *neigeait* hier.|neigait|ge|${V}
1|Le *garage* est fermé.|garaje|g|${I}
1|Nous *bougeons* la table.|bougons|ge|${V}
1|Elle fait un *geste*.|jeste|g|${I}
1|Le *potage* est chaud.|potaje|g|${I}
1|Nous *plongeons* ensemble.|plongons|ge|${V}
1|La *gelée* couvre l'herbe.|jelée|g|${I}
1|Il *rangeait* ses jouets.|rangait|ge|${V}
1|Le *village* est calme.|villaje|g|${I}
1|Nous *jugeons* la course.|jugons|ge|${V}
2|Les *villageois* se rassemblent.|villagois|ge|${E}
2|Le château *protège* les habitants.|protèje|g|${I}
2|La vue est *plongeante*.|plongante|ge|${E}
2|Cette *région* est belle.|réjion|g|${I}
2|La *vengeance* du roi est terrible.|vengance|ge|${E}
2|Un ennemi peut *surgir*.|surjir|g|${I}
2|Elle boit une *orangeade*.|orangade|ge|${E}
2|Il va *loger* au château.|lojer|g|${I}
2|Les soldats *protégeaient* la tour.|protégaient|ge|${V}
2|Un *régiment* monte la garde.|réjiment|g|${I}
2|Le *bougeoir* est sur la table.|bougoir|ge|${E}
2|Ses *larges* remparts sont solides.|larjes|g|${I}
2|Nous *voyageons* en train.|voyagons|ge|${V}
2|Le *gigot* cuit dans le four.|jigot|g|${I}
2|Le seigneur *exigeait* de l'argent.|exigait|ge|${V}
2|La *magie* n'existe pas.|majie|g|${I}
2|Le guide est très *obligeant*.|obligant|ge|${E}
2|Le *geôlier* ferme la prison.|gôlier|ge|${E}
2|Le *général* donne un ordre.|jénéral|g|${I}
2|Nous *dirigeons* la visite.|dirigons|ge|${V}
2|Il cherche un *refuge*.|refuje|g|${I}
2|Le mur reçoit un *badigeon* blanc.|badigon|ge|${E}
2|La *gymnastique* est à dix heures.|jymnastique|g|${I}
2|Les flammes *ravageaient* le village.|ravagaient|ge|${V}
2|Le *siège* du château dure un an.|sièje|g|${I}
2|Nous *corrigeons* la dictée.|corrigons|ge|${V}
2|L'*étage* est vide.|étaje|g|${I}
2|Le roi *songeait* à la guerre.|songait|ge|${V}
2|Son *courage* est grand.|couraje|g|${I}
2|Nous *longeons* les remparts.|longons|ge|${V}
2|L'*énergie* du soleil est gratuite.|énerjie|g|${I}
2|La *rougeur* de ses joues le trahit.|roujeur|g|${I}
2|Il *jugeait* les voleurs.|jugait|ge|${V}
2|Un *gigantesque* donjon domine la vallée.|jigantesque|g|${I}
2|Nous *mélangeons* la farine et l'eau.|mélangons|ge|${V}
2|Le *messager* arrive au galop.|messajer|g|${I}
2|Il *déménageait* souvent.|déménagait|ge|${V}
2|L'*origine* du château est ancienne.|orijine|g|${I}
2|Nous *changeons* de route.|changons|ge|${V}
2|Un *passage* secret mène au donjon.|passaje|g|${I}
3|En *plongeant*, il a perdu son masque.|plongant|ge|${V}
3|Les paysans se *réfugient* derrière les murs.|réfujient|g|${I}
3|Autrefois, le seigneur *logeait* ici.|logait|ge|${V}
3|Ce château *prestigieux* attire les foules.|prestijieux|g|${I}
3|En *mangeant*, ils racontent la bataille.|mangant|ge|${V}
3|Les *assiégeants* entourent la tour.|assiégants|ge|${E}
3|L'*agilité* du guetteur étonne.|ajilité|g|${I}
3|Tu *partageais* ton repas avec eux.|partagais|ge|${V}
3|Cette *exigence* est normale.|exijence|g|${I}
3|L'eau *submergeait* les fossés.|submergait|ge|${V}
3|La *stratégie* du roi est bonne.|stratéjie|g|${I}
3|Un ciel *changeant* annonce la pluie.|changant|ge|${E}
3|Le chevalier est *courageux*.|courajeux|g|${I}
3|Nous *aménageons* la grande salle.|aménagons|ge|${V}
3|Le *vertige* le prend au sommet.|vertije|g|${I}
3|Il *interrogeait* les prisonniers.|interrogait|ge|${V}
3|Les *voyageurs* dorment à l'auberge.|voyajeurs|g|${I}
3|Un homme *outrageait* le roi.|outragait|ge|${V}
3|L'*ingénieur* répare le pont.|injénieur|g|${I}
3|En *protégeant* le village, il est tombé.|protégant|ge|${V}
3|Les *dirigeants* se réunissent.|dirigants|ge|${E}
3|Le *gisement* de fer est épuisé.|jisement|g|${I}
3|Nous *allégeons* les sacs.|allégons|ge|${V}
3|L'*urgence* est d'éteindre le feu.|urjence|g|${I}
3|Ils *échangeaient* des prisonniers.|échangaient|ge|${V}
3|La *tragédie* se joue ce soir.|trajédie|g|${I}
3|En *voyageant*, on apprend beaucoup.|voyagant|ge|${V}
3|Le *gibier* se cache dans la forêt.|jibier|g|${I}
3|Les murs *émergeaient* du brouillard.|émergaient|ge|${V}
3|Une *longévité* de cent ans.|lonjévité|g|${I}
3|Nous *rédigeons* une lettre au seigneur.|rédigons|ge|${V}
3|Cet *hébergement* est gratuit.|héberjement|g|${I}
3|Un rire *encourageant* le réveille.|encouragant|ge|${E}
3|La *religion* tient une grande place.|relijion|g|${I}
3|Tu *négligeais* les règles.|négligais|ge|${V}
3|Le *vestige* d'une tour reste debout.|vestije|g|${I}
3|Nous *hébergeons* deux voyageurs.|hébergons|ge|${V}
3|La *forge* du village fume.|forje|g|${I}
3|Le boulanger *forgeait* autrefois.|forgait|ge|${V}
3|Son *génie* est reconnu.|jénie|g|${I}
` });
export const { id, all, random, model } = G;
