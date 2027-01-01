// Semaine 6 — Les marques du pluriel (-s ou -nt) : 120 phrases, 40 par couleur (à valider au fil de l'usage).
// Pas de pluriel en -x à trouver : ces noms sont appris aux semaines 13 et 14.
import { lettres } from './fabrique.js';
const N = 'c’est un nom au pluriel : il prend un s.', A = 'c’est un adjectif, il s’accorde avec un nom au pluriel : il prend un s.', V = 'c’est un verbe, son sujet est au pluriel : il se termine par -nt.';
const G = lettres('06', { question: 'Écris la marque du pluriel : s ou nt.', methode: ['est-ce un nom, un adjectif ou un verbe ?', 'Puis-je le conjuguer avec « ils » ? Alors c’est un verbe : -nt. Sinon : -s.'],
  etapes: (w, why) => ['<b>Je cherche</b> si je parle de plusieurs.', `<b>Je trouve la nature du mot</b> « ${w} » : nom, adjectif ou verbe ?`, `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis</b> la phrase et je vérifie chaque pluriel.'],
  banque: `
1|Les enfants *jouent* dehors.|joues|nt|${V}
1|Je range mes *livres*.|livrent|s|${N}
1|Les oiseaux *chantent*.|chantes|nt|${V}
1|Elle a deux *pommes*.|pomme|s|${N}
1|Mes frères *dansent*.|danses|nt|${V}
1|Il ouvre les *portes*.|portent|s|${N}
1|Les chiens *aboient*.|aboies|nt|${V}
1|Voici des *images*.|imagent|s|${N}
1|Ils *mangent* du pain.|manges|nt|${V}
1|Tu as trois *cartes*.|carte|s|${N}
1|Les filles *parlent* bas.|parles|nt|${V}
1|Des *vaches* broutent l'herbe.|vache|s|${N}
1|Elles *marchent* vite.|marches|nt|${V}
1|Compte sur tes *doigts*.|doigt|s|${N}
1|Les cloches *sonnent*.|sonnes|nt|${V}
1|Ces *fleurs* sentent bon.|fleur|s|${N}
1|Deux avions *passent*.|passes|nt|${V}
1|Il dessine des *pipes*.|pipent|s|${N}
1|Les élèves *écoutent*.|écoutes|nt|${V}
1|Nous avons six *poules*.|poulent|s|${N}
1|Mes parents *arrivent*.|arrives|nt|${V}
1|Papa coupe les *tomates*.|tomatent|s|${N}
1|Les étoiles *brillent*.|brilles|nt|${V}
1|Les *arbres* sont verts.|arbre|s|${N}
1|Ils *regardent* un tableau.|regardes|nt|${V}
1|Ses *poches* sont vides.|pochent|s|${N}
1|Les bateaux *flottent*.|flottes|nt|${V}
1|Je connais ces *artistes*.|artistent|s|${N}
1|Elles *aiment* la peinture.|aimes|nt|${V}
1|Quatre *garçons* courent.|garçon|s|${N}
1|Les feuilles *tombent*.|tombes|nt|${V}
1|Mets les *assiettes* ici.|assiettent|s|${N}
1|Les bébés *pleurent*.|pleures|nt|${V}
1|Il a des *gants* neufs.|gant|s|${N}
1|Les voisins *déménagent*.|déménages|nt|${V}
1|Prends tes *crayons*.|crayon|s|${N}
1|Ces lampes *éclairent* bien.|éclaires|nt|${V}
1|Les *affiches* sont collées.|affichent|s|${N}
1|Elles *entrent* en classe.|entres|nt|${V}
1|Voilà cinq *tartes*.|tartent|s|${N}
2|Les peintres *dessinent* une pipe.|dessines|nt|${V}
2|Il découvre des mots *étranges*.|étrangent|s|${A}
2|Les visiteurs *découvrent* le tableau.|découvres|nt|${V}
2|Les couleurs *vives* attirent le regard.|vivent|s|${A}
2|Ces images nous *étonnent*.|étonnes|nt|${V}
2|Elle porte des chaussures *rouges*.|rougent|s|${A}
2|Les spectateurs *applaudissent*.|applaudisses|nt|${V}
2|De *jeunes* artistes exposent ici.|jeunent|s|${A}
2|Les poètes *rêvent* la nuit.|rêves|nt|${V}
2|Ce sont des tableaux *célèbres*.|célèbrent|s|${A}
2|Les forains *installent* leur manège.|installes|nt|${V}
2|Il pose des *questions* difficiles.|questionnent|s|${N}
2|Dans la rue *passent* des musiciens.|passes|nt|${V}
2|Ils vivent dans des maisons *vides*.|vident|s|${A}
2|Les écrivains *racontent* leur vie.|racontes|nt|${V}
2|Les *visites* du musée sont courtes.|visitent|s|${N}
2|Les touristes *visitent* le musée.|visites|nt|${V}
2|J'aime tes idées *drôles*.|drôlent|s|${A}
2|Les affiches *cachent* le mur.|caches|nt|${V}
2|Les enfants connaissent de bonnes *caches*.|cachent|s|${N}
2|Les guides *expliquent* le tableau.|expliques|nt|${V}
2|Il a fait plusieurs *rêves*.|rêvent|s|${N}
2|Chaque matin, ils *traversent* le pont.|traverses|nt|${V}
2|Quelques nuages *sombres* arrivent.|sombrent|s|${A}
2|Les deux amies *partagent* un atelier.|partages|nt|${V}
2|Ces chaises sont *libres*.|librent|s|${A}
2|Les musiciens *répètent* souvent.|répètes|nt|${V}
2|Les jours *calmes* passent vite.|calment|s|${A}
2|Les ombres *changent* le décor.|changes|nt|${V}
2|Il collectionne les *timbres*.|timbrent|s|${N}
2|Les murs *tremblent* un peu.|trembles|nt|${V}
2|Elle raconte des histoires *tristes*.|tristent|s|${A}
2|Les acteurs *oublient* leur texte.|oublies|nt|${V}
2|Ses *journées* sont longues.|journée|s|${N}
2|Paul et Léa *collent* une affiche.|colles|nt|${V}
2|Il existe plusieurs *colles* à bois.|collent|s|${N}
2|Mes cousins *habitent* à Paris.|habites|nt|${V}
2|Il y a des places *réservées*.|réservée|s|${A}
2|Les tables *occupent* la salle.|occupes|nt|${V}
2|Voici de très *belles* peintures.|bellent|s|${A}
3|Les cloches qui *sonnent* annoncent midi.|sonnes|nt|${V}
3|Il répare de vieilles *montres*.|montrent|s|${N}
3|Ces gens *portent* de lourds paquets.|portes|nt|${V}
3|Les *portes* du musée ferment à six heures.|portent|s|${N}
3|Ces dessins étranges nous *trompent*.|trompes|nt|${V}
3|Les *trompes* des éléphants sont longues.|trompent|s|${N}
3|Au loin *brillent* les lumières de la ville.|brilles|nt|${V}
3|Les images du livre sont *fausses*.|faussent|s|${A}
3|Les peintres du village *exposent* leurs toiles.|exposes|nt|${V}
3|Les *danses* de ce pays sont rapides.|dansent|s|${N}
3|Les mots de ce poète nous *touchent*.|touches|nt|${V}
3|Les *touches* du piano sont noires et blanches.|touchent|s|${N}
3|Tous les passants le *regardent*.|regardes|nt|${V}
3|Les *signes* du peintre sont mystérieux.|signent|s|${N}
3|Les artistes *signent* leurs œuvres.|signes|nt|${V}
3|Ses *marches* dans la forêt durent longtemps.|marchent|s|${N}
3|Que *pensent* les visiteurs de ce tableau ?|penses|nt|${V}
3|Les *courses* de chevaux attirent la foule.|coursent|s|${N}
3|Les questions qu'ils *posent* sont étranges.|poses|nt|${V}
3|Les *poses* du modèle durent une heure.|posent|s|${N}
3|Magritte et ses amis *inventent* un jeu.|inventes|nt|${V}
3|Les idées *immenses* naissent la nuit.|immensent|s|${A}
3|Les amis de Paul *peuvent* venir.|peuves|nt|${V}
3|Ses *peintures* troublent le public.|peinturent|s|${N}
3|Sur le mur *pendent* trois cadres.|pendes|nt|${V}
3|Les *voiles* des bateaux sont blanches.|voilent|s|${N}
3|Les nuages *voilent* le soleil.|voiles|nt|${V}
3|Il découpe des *formes* bizarres.|forment|s|${N}
3|Ces quatre lettres *forment* un mot.|formes|nt|${V}
3|Les *ruses* du renard amusent les enfants.|rusent|s|${N}
3|Les tableaux de ce peintre *intéressent* tout le monde.|intéresses|nt|${V}
3|Les réponses données sont *exactes*.|exacte|s|${A}
3|Les bruits du dehors le *réveillent*.|réveilles|nt|${V}
3|Les *bouches* des métros sont pleines de monde.|bouchent|s|${N}
3|Des feuilles mortes *bouchent* le tuyau.|bouches|nt|${V}
3|Les *plantes* du jardin ont soif.|plantent|s|${N}
3|Mes voisins *plantent* un pommier.|plantes|nt|${V}
3|Les *gardes* du château dorment.|gardent|s|${N}
3|Deux hommes *gardent* le tableau.|gardes|nt|${V}
3|Les *places* sont chères ce soir.|placent|s|${N}
` });
export const { id, all, random, model } = G;
