// Semaine 8 — G ou gu : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const U = 'devant e, i ou y, le son [g] s’écrit gu.', A = 'devant a, o ou u, le son [g] s’écrit g.', K = 'devant une consonne, le son [g] s’écrit g.', C = 'le verbe se termine par -guer : il garde son u partout.';
const G = lettres('08', { question: 'Écris g ou gu pour compléter le mot.', methode: ['quelle lettre vient juste après le son [g] ?', 'Regarde la lettre qui suit : e, i, y → gu ; a, o, u ou une consonne → g.'],
  banque: `
1|Il joue de la *guitare*.|gitare|gu|${U}
1|Le train entre en *gare*.|guare|g|${A}
1|La *guerre* est finie.|gerre|gu|${U}
1|Mets ta main *gauche* ici.|guauche|g|${A}
1|La *guêpe* m'a piqué.|gêpe|gu|${U}
1|J'ai mal à la *gorge*.|guorge|g|${A}
1|Le *guide* parle fort.|gide|gu|${U}
1|Prends une *gomme*.|guomme|g|${A}
1|Elle tire la *langue*.|lange|gu|${U}
1|Ce *garçon* est mon ami.|guarçon|g|${A}
1|Il met une *bague* à son doigt.|bage|gu|${U}
1|Nous mangeons un *gâteau*.|guâteau|g|${A}
1|Il va *guérir* vite.|gérir|gu|${U}
1|La voiture est au *garage*.|guarage|g|${A}
1|Une *vague* me renverse.|vage|gu|${U}
1|Le *goûter* est prêt.|guoûter|g|${A}
1|La *figue* est un fruit.|fige|gu|${U}
1|Elle porte des *gants*.|guants|g|${A}
1|Cette rue est *longue*.|longe|gu|${U}
1|Le *légume* est cuit.|léguume|g|${A}
1|Il est *fatigué*.|fatigé|gu|${U}
1|Il fait trois *grimaces*.|guerimaces|g|${K}
1|Une *guirlande* brille.|girlande|gu|${U}
1|Le chat *griffe* le fauteuil.|gueriffe|g|${K}
1|Elle raconte une *blague*.|blage|gu|${U}
1|Le *magasin* est fermé.|maguasin|g|${A}
1|La *marguerite* est blanche.|margerite|gu|${U}
1|Je *regarde* le tableau.|reguarde|g|${A}
1|Les canards *naviguent* sur le lac.|navigent|gu|${U}
1|Il lave le *wagon*.|waguon|g|${A}
1|La *digue* arrête la mer.|dige|gu|${U}
1|Le *kangourou* saute.|kanguourou|g|${A}
1|Il y a du *gui* dans l'arbre.|gi|gu|${U}
1|Ce pain a bon *goût*.|guoût|g|${A}
1|Voici un *guichet* ouvert.|gichet|gu|${U}
1|L'*escargot* avance.|escarguot|g|${A}
1|Elle *guette* le facteur.|gette|gu|${U}
1|Il *gagne* la course.|guagne|g|${A}
1|Une *baguette* bien cuite.|bagette|gu|${U}
1|Le *dragon* crache du feu.|draguon|g|${A}
2|Le vent *guide* le coquillage.|gide|gu|${U}
2|La *figure* de Vénus est douce.|figuure|g|${A}
2|Le bateau *navigue* vers le rivage.|navige|gu|${U}
2|La *navigation* est difficile.|naviguation|g|${A}
2|Il faut *distinguer* les couleurs.|distinger|gu|${U}
2|La *gardienne* ouvre la salle.|guardienne|g|${A}
2|Le chien *guette* son maître.|gette|gu|${U}
2|Le *gouvernail* est cassé.|guouvernail|g|${A}
2|Le skieur *zigzague* entre les arbres.|zigzage|gu|${U}
2|La *régate* part à midi.|réguate|g|${A}
2|C'est un *guerrier* courageux.|gerrier|gu|${U}
2|Le *goéland* vole au ras de l'eau.|guoéland|g|${A}
2|Il parle plusieurs *langues*.|langes|gu|${U}
2|Ma *collègue* est peintre.|collège|gu|${U}
2|Une *gondole* glisse sur l'eau.|guondole|g|${A}
2|Les *vagues* sont hautes.|vages|gu|${U}
2|Il a de la *fatigue*.|fatige|gu|${U}
2|Le *goudron* est chaud.|guoudron|g|${A}
2|L'*orgue* de l'église résonne.|orge|gu|${U}
2|Le *garde* ferme la salle.|guarde|g|${A}
2|La reine porte des *bagues*.|bages|gu|${U}
2|Le *gazon* est mouillé.|guazon|g|${A}
2|Il cueille deux *figues* mûres.|figes|gu|${U}
2|Le peintre *dialogue* avec le roi.|dialoge|gu|${U}
2|Ce *cigare* sent mauvais.|ciguare|g|${A}
2|Elle consulte le *catalogue*.|cataloge|gu|${U}
2|Le vent *gonfle* les voiles.|guonfle|g|${A}
2|La *guenon* porte son petit.|genon|gu|${U}
2|Le *brigand* a fui.|briguand|g|${A}
2|Il marche à l'*aveuglette*.|aveuguelette|g|${K}
2|Le bandit porte une *cagoule*.|caguoule|g|${A}
2|C'est une *guérison* rapide.|gérison|gu|${U}
2|La *langouste* vit dans la mer.|languouste|g|${A}
2|La *pirogue* avance sans bruit.|piroge|gu|${U}
2|Ce *lagon* est transparent.|laguon|g|${A}
2|La *longueur* du tableau est grande.|longeur|gu|${U}
2|Il a coupé un *bégonia*.|béguonia|g|${A}
2|Le *guidon* du vélo est tordu.|gidon|gu|${U}
2|Son *regard* est triste.|reguard|g|${A}
2|Elle *vogue* vers une île.|voge|gu|${U}
3|Nous *naviguons* depuis l'aube.|navigons|gu|${C}
3|Ce travail est *fatigant*.|fatiguant|g|${A}
3|En *naviguant*, il chante.|navigant|gu|${C}
3|Le *navigateur* est seul en mer.|naviguateur|g|${A}
3|Nous *distinguons* une île au loin.|distingons|gu|${C}
3|Son *langage* est clair.|language|g|${A}
3|Le marin se *fatiguait* vite.|fatigait|gu|${C}
3|Le *galion* a coulé près de la côte.|gualion|g|${A}
3|Elle *conjuguait* chaque verbe.|conjugait|gu|${C}
3|La *conjugaison* est facile.|conjuguaison|g|${A}
3|Ils *zigzaguaient* entre les rochers.|zigzagaient|gu|${C}
3|Les pêcheurs mangent des *langoustines*.|languoustines|g|${A}
3|Tu *guettais* l'arrivée du bateau.|gettais|gu|${U}
3|L'homme jette l'ancre près de la *lagune*.|laguune|g|${A}
3|Nous *dialoguons* en silence.|dialogons|gu|${C}
3|Ce *gouffre* est profond.|guouffre|g|${A}
3|Des *algues* flottent autour du coquillage.|alges|gu|${U}
3|L'*élégance* de la déesse frappe le public.|éléguance|g|${A}
3|Une file de *guides* attend.|gides|gu|${U}
3|Il a une *vigueur* étonnante.|vigeur|gu|${U}
3|Le plongeur est très *vigoureux*.|viguoureux|g|${A}
3|La *rigueur* de l'hiver surprend.|rigeur|gu|${U}
3|Ce dessin est *rigoureux*.|riguoureux|g|${A}
3|Il termine son *monologue*.|monologe|gu|${U}
3|La chanson est très *gaie*.|guaie|g|${A}
3|La *mangue* est un fruit sucré.|mange|gu|${U}
3|Le *manguier* donne de l'ombre.|mangier|gu|${U}
3|L'*organisation* de la fête commence.|orguanisation|g|${A}
3|Ce sourire reste une *énigme*.|éniguème|g|${K}
3|Une *intrigue* compliquée.|intrige|gu|${U}
3|C'est un personnage *intrigant*.|intriguant|g|${A}
3|Il a l'air *arrogant*.|arroguant|g|${A}
3|Le *guet-apens* a échoué.|get-apens|gu|${U}
3|La *guimauve* colle aux doigts.|gimauve|gu|${U}
3|La *gastronomie* italienne est célèbre.|guastronomie|g|${A}
3|L'*archéologue* a trouvé une statue.|archéologe|gu|${U}
3|Un vieux *gréement* entre au port.|gueréement|g|${K}
3|Le roi *promulgue* une loi.|promulge|gu|${U}
3|La *virgule* est mal placée.|virguule|g|${A}
3|La *fougue* du cheval est belle.|fouge|gu|${U}
` });
export const { id, all, random, model } = G;
