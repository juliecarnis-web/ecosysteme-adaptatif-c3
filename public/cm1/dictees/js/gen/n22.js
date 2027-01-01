// Semaine 22 — Accentuer ou non la lettre e : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const D = 'le e est devant une consonne double : pas d’accent.', X = 'le e est devant un x : jamais d’accent.', K = 'le e est suivi de deux consonnes qui se séparent : pas d’accent.', F = 'le e est devant la consonne finale du mot : pas d’accent.', A = 'le son « é » termine la syllabe : accent aigu.', G = 'le son « è » termine la syllabe, et la syllabe suivante contient un e muet : accent grave.', M = 'le e se prononce « e », ou ne s’entend pas : pas d’accent.';
const S = lettres('22', { question: 'Écris la lettre qui manque : e, é ou è.', methode: ['quelles lettres suivent ce e ?', 'Consonne double, x, ou deux consonnes qui se séparent → pas d’accent. Syllabe qui finit par le son « é » → é.'],
  banque: `
1|La *terre* est ronde.|térre|e|${D}
1|L'*école* ouvre.|ecole|é|${A}
1|Mon *frère* joue.|frere|è|${G}
1|Une *assiette* blanche.|assiètte|e|${D}
1|Un *numéro* gagnant.|numero|é|${A}
1|La *mer* est calme.|mèr|e|${F}
1|Une *veste* chaude.|vèste|e|${K}
1|Le *bébé* pleure.|bebé|é|${A}
1|La *lettre* est arrivée.|lèttre|e|${D}
1|Un *mètre* de tissu.|metre|è|${G}
1|Il mange du *sel*.|sèl|e|${F}
1|Un *exercice* facile.|éxercice|e|${X}
1|La *télévision* est éteinte.|telévision|é|${A}
1|Une *perle* blanche.|pèrle|e|${K}
1|Une *pelle* bleue.|pèlle|e|${D}
1|Le *lézard* file.|lezard|é|${A}
1|Ma *mère* lit.|mere|è|${G}
1|La porte est *fermée*.|férmée|e|${K}
1|Le *cheval* galope.|chéval|e|${M}
1|Un *verre* d'eau.|vèrre|e|${D}
1|Un *examen* difficile.|éxamen|e|${X}
1|Le *décor* est beau.|decor|é|${A}
1|La reine est *belle*.|bèlle|e|${D}
1|Le *chef* parle.|chèf|e|${F}
1|Un *élève* sage.|éleve|è|${G}
1|Il *cherche* ses clés.|chèrche|e|${K}
1|Une *réponse* juste.|reponse|é|${A}
1|Une *princesse* danse.|princèsse|e|${D}
1|Un *texte* court.|tèxte|e|${X}
1|Le *départ* est proche.|depart|é|${A}
1|Ils *restent* ici.|rèstent|e|${K}
1|Une *règle* en fer.|regle|è|${G}
1|Un joli *dessin*.|déssin|e|${D}
1|Le *petit* chat.|pétit|e|${M}
1|La *météo* est bonne.|metéo|é|${A}
1|Un *insecte* vole.|insècte|e|${K}
1|Une *cachette* secrète.|cachètte|e|${D}
1|Un cahier *vert*.|vèrt|e|${K}
1|La *sorcière* rit.|sorciere|è|${G}
1|Un *expert* arrive.|éxpert|e|${X}
2|La *légende* est connue.|legende|é|${A}
2|Le chevalier a une *épée*.|epée|é|${A}
2|Un *ennemi* approche.|énnemi|e|${D}
2|Une *terrible* bataille éclate.|térrible|e|${D}
2|Ses *exploits* sont célèbres.|éxploits|e|${X}
2|Chaque *personnage* a un secret.|pèrsonnage|e|${K}
2|Il *relève* le défi.|releve|è|${G}
2|Son *objectif* est clair.|objèctif|e|${K}
2|Le chevalier *cruel* est vaincu.|cruèl|e|${F}
2|Il *accepte* l'aventure.|accèpte|e|${K}
2|Un *récit* merveilleux.|recit|é|${A}
2|Une *merveille* se cache ici.|mèrveille|e|${K}
2|Il *sert* son roi.|sèrt|e|${K}
2|Le roi est *généreux*.|genéreux|é|${A}
2|Une *pierre* précieuse.|piérre|e|${D}
2|Le danger est *réel*.|réèl|e|${F}
2|Une *épreuve* l'attend.|epreuve|é|${A}
2|Il cherche la coupe *secrète*.|secrete|è|${G}
2|Le *message* est codé.|méssage|e|${D}
2|Un *cercle* de pierres.|cèrcle|e|${K}
2|La *pièce* est sombre.|piece|è|${G}
2|La *noblesse* du chevalier.|noblèsse|e|${D}
2|Il *explique* son plan.|éxplique|e|${X}
2|Une *fée* apparaît.|fee|é|${A}
2|Les chevaliers *respectent* la règle.|réspectent|e|${K}
2|Il *exige* une réponse.|éxige|e|${X}
2|Une *caverne* profonde.|cavèrne|e|${K}
2|Le château est *désert*.|desert|é|${A}
2|Le *tonnerre* gronde.|tonnèrre|e|${D}
2|Une *flèche* vole.|fleche|è|${G}
2|Il *reste* une épreuve.|rèste|e|${K}
2|Une *sagesse* immense.|sagèsse|e|${D}
2|Le *départ* aura lieu à l'aube.|depart|é|${A}
2|La *dernière* épreuve.|derniere|è|${G}
2|Un *serpent* garde l'épée.|sèrpent|e|${K}
2|Un *effort* suffit.|éffort|e|${D}
2|Il *protège* le royaume.|protege|è|${G}
2|Une *richesse* cachée.|richèsse|e|${D}
2|La *réunion* commence.|reunion|é|${A}
2|Un pot de *miel* doré.|mièl|e|${F}
3|Il *jette* son épée dans le lac.|jètte|e|${D}
3|Elle *appelle* le chevalier.|appèlle|e|${D}
3|Il *achète* un cheval.|achete|è|${G}
3|Nous *achetons* un cheval.|achètons|e|${M}
3|Il *lève* son épée.|leve|è|${G}
3|Nous *levons* nos épées.|lévons|e|${M}
3|Un *exemple* de courage.|éxemple|e|${X}
3|L'*expédition* dure un an.|éxpédition|e|${X}
3|Il *espère* la victoire.|èspère|e|${K}
3|L'*espérance* le guide.|esperance|é|${A}
3|Cette *échelle* mène à la tour.|échèlle|e|${D}
3|Une *nouvelle* quête commence.|nouvèlle|e|${D}
3|Le roi *possède* une table ronde.|possede|è|${G}
3|Sa *possession* est précieuse.|posséssion|e|${D}
3|L'*architecte* dessine le château.|architècte|e|${K}
3|Il *projette* de partir.|projètte|e|${D}
3|Ils *projettent* un voyage.|projéttent|e|${D}
3|Une tempête *exceptionnelle*.|exceptionnèlle|e|${D}
3|Le *spectacle* est terminé.|spèctacle|e|${K}
3|Une *herbe* magique.|hèrbe|e|${K}
3|La *prophétie* se réalise.|prophetie|é|${A}
3|Le *prophète* parle.|prophete|è|${G}
3|Il *gèle* dans la grotte.|gele|è|${G}
3|La *gelée* couvre la plaine.|gélée|e|${M}
3|Une *querelle* éclate.|querèlle|e|${D}
3|Le *complexe* plan de Merlin.|complèxe|e|${X}
3|La *vieillesse* l'inquiète.|vieillèsse|e|${D}
3|Il *inquiète* ses amis.|inquiete|è|${G}
3|Un *reflet* dans l'armure.|réflet|e|${M}
3|Une *réflexion* profonde.|réfléxion|e|${X}
3|Il *exagère* toujours.|exagere|è|${G}
3|Sans *exagérer*, il a tout perdu.|exagerer|é|${A}
3|La *perception* du danger.|percèption|e|${K}
3|Une *dette* ancienne.|détte|e|${D}
3|Le *geste* est noble.|gèste|e|${K}
3|La *serrure* résiste.|sérrure|e|${D}
3|Un *secret* bien gardé.|sécret|e|${M}
3|L'*annexe* du château.|annèxe|e|${X}
3|Le *dédale* des couloirs.|dedale|é|${A}
3|Une *semelle* usée.|semèlle|e|${D}
` });
export const { id, all, random, model } = S;
