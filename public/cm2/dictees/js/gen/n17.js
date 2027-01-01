// Semaine 17 — Le féminin des adjectifs : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { transformer } from './fabrique.js';
const E = 'le plus souvent, j’ajoute un e au féminin.', X = 'les adjectifs en -eux font leur féminin en -euse.', F = 'les adjectifs en -f font leur féminin en -ve.', R = 'les adjectifs en -er font leur féminin en -ère, avec un accent grave.', N = 'je double la consonne avant le e.', I = 'il finit déjà par e au masculin : il ne change pas.', P = 'ce féminin est particulier : je le retiens.';
const G = transformer('17', { consigne: 'Écris au féminin l’adjectif entre parenthèses.', quoi: 'masculin', but: 'féminin', erreur: 'Trouve l’adjectif mal écrit.', methode: '+ e ; -eux → -euse ; -f → -ve ; -er → -ère ; consonne doublée ; formes à retenir.',
  banque: `
1|Une *petite* maison.|petit|petitte,petit|${E}
1|La robe est *grise*.|gris|grisse,gris|${E}
1|Une fille *heureuse*.|heureux|heureusse,heureuxe|${X}
1|La neige est *blanche*.|blanc|blance,blanque|${P}
1|Une *bonne* soupe.|bon|bone,bon|${N}
1|Ma *première* dent.|premier|premiere,premié|${R}
1|Une voiture *neuve*.|neuf|neufe,neuvve|${F}
1|La porte est *verte*.|vert|verre,vert|${E}
1|Une *longue* route.|long|longe,long|${P}
1|Une pomme *rouge*.|rouge|rougee,rouje|${I}
1|La *belle* dame.|beau|bele,beaue|${P}
1|Une femme *courageuse*.|courageux|courageusse,courageuxe|${X}
1|La soupe est *froide*.|froid|froite,froid|${E}
1|Une élève *active*.|actif|actife,activve|${F}
1|Une valise *légère*.|léger|légere,légé|${R}
1|Ma *vieille* tante.|vieux|vieile,vieuxe|${P}
1|Une *grosse* pierre.|gros|grose,gros|${N}
1|La salle est *ronde*.|rond|ronte,rond|${E}
1|Une peau *douce*.|doux|dousse,douxe|${P}
1|Une réponse *exacte*.|exact|exactte,exact|${E}
1|La *dernière* page.|dernier|derniere,dernié|${R}
1|Une fille *gentille*.|gentil|gentile,gentil|${N}
1|La rue est *large*.|large|largee,larje|${I}
1|Une chanson *française*.|français|françaisse,français|${E}
1|Une nuit *noire*.|noir|noirre,noir|${E}
1|Une table *basse*.|bas|base,bas|${N}
1|La reine est *jalouse*.|jaloux|jalousse,jalouxe|${P}
1|Une histoire *ancienne*.|ancien|anciene,ancien|${N}
1|Une dame *sportive*.|sportif|sportife,sportivve|${F}
1|La *grande* salle.|grand|grante,grand|${E}
1|Une viande *cuite*.|cuit|cuitte,cuit|${E}
1|Une boisson *fraîche*.|frais|fraise,frais|${P}
1|La place est *publique*.|public|publice,public|${P}
1|Une rivière *dangereuse*.|dangereux|dangereusse,dangereuxe|${X}
1|Une chatte *peureuse*.|peureux|peureusse,peureuxe|${X}
1|Une *haute* tour.|haut|hautte,haut|${E}
1|Une plume *fine*.|fin|finne,fin|${E}
1|Une *nouvelle* amie.|nouveau|nouvele,nouveaue|${P}
1|La lampe est *allumée*.|allumé|allumer,allumé|${E}
1|Une *mauvaise* note.|mauvais|mauvaisse,mauvais|${E}
2|Une tapisserie *précieuse* décore le mur.|précieux|précieusse,précieuxe|${X}
2|La tapisserie est *médiévale*.|médiéval|médiévalle,médiéval|${E}
2|Une créature *fabuleuse* regarde la dame.|fabuleux|fabuleusse,fabuleuxe|${X}
2|La scène est très *décorative*.|décoratif|décoratife,décorativve|${F}
2|Une pelouse *printanière* entoure la licorne.|printanier|printaniere,printanié|${R}
2|La dame semble *gracieuse*.|gracieux|gracieusse,gracieuxe|${X}
2|La place *centrale* est réservée à la dame.|central|centralle,central|${E}
2|Une lumière *naturelle* éclaire la salle.|naturel|naturele,naturel|${N}
2|L'œuvre est *mystérieuse*.|mystérieux|mystérieusse,mystérieuxe|${X}
2|Une robe *bleue* attire le regard.|bleu|bleuse,bleu|${E}
2|La laine est *épaisse*.|épais|épaise,épais|${N}
2|Une servante *discrète* apporte un coffre.|discret|discrette,discrete|les adjectifs comme « discret, complet, secret » font -ète, avec un accent grave.
2|La collection est *complète*.|complet|complette,complete|les adjectifs comme « discret, complet, secret » font -ète, avec un accent grave.
2|Une odeur *agréable* se dégage des fleurs.|agréable|agréablee,agréabble|${I}
2|La visite est *gratuite*.|gratuit|gratuitte,gratuit|${E}
2|Cette œuvre est *fameuse*.|fameux|fameusse,fameuxe|${X}
2|Une coutume *italienne*.|italien|italiene,italien|${N}
2|La dame est *pensive*.|pensif|pensife,pensivve|${F}
2|Une ville *étrangère*.|étranger|étrangere,étrangé|${R}
2|La réponse est *fausse*.|faux|fause,fauxe|${P}
2|Une fourrure *rousse*.|roux|rouse,rouxe|${P}
2|La toile est *sèche*.|sec|sèque,secque|${P}
2|Une voix *aiguë* résonne.|aigu|aigue,aigu|« aigu » fait « aiguë » (ou « aigüe ») au féminin.
2|La gardienne est *attentive*.|attentif|attentife,attentivve|${F}
2|Une *ancienne* demeure abrite le musée.|ancien|anciene,ancien|${N}
2|La légende est *cruelle*.|cruel|cruele,cruel|${N}
2|Une corne *pointue* orne son front.|pointu|pointuse,pointu|${E}
2|La forêt est *profonde*.|profond|profonte,profond|${E}
2|Une question *délicate*.|délicat|délicatte,délicat|${E}
2|La scène est *muette*.|muet|muète,muet|${N}
2|Une bête *craintive* se cache.|craintif|craintife,craintivve|${F}
2|La chambre est *secrète*.|secret|secrette,secrete|les adjectifs comme « discret, complet, secret » font -ète, avec un accent grave.
2|Une histoire *merveilleuse*.|merveilleux|merveilleusse,merveilleuxe|${X}
2|La cour *royale* admire l'œuvre.|royal|royalle,royal|${E}
2|Une salle *entière* lui est réservée.|entier|entiere,entié|${R}
2|La dame est *seule*.|seul|seulle,seul|${E}
2|Une pièce *obscure*.|obscur|obscurre,obscur|${E}
2|La brodeuse est *patiente*.|patient|patiante,patient|${E}
2|Une couleur *vive*.|vif|vife,vivve|${F}
2|La fête est *joyeuse*.|joyeux|joyeusse,joyeuxe|${X}
3|Cette tapisserie, *célèbre*, a voyagé.|célèbre|célèbrre,célébre|${I}
3|Une lionne, *fière*, tient un drapeau.|fier|fiere,fierre|${R}
3|La dame paraît *songeuse* devant son miroir.|songeur|songeure,songeusse|« songeur » fait « songeuse » au féminin.
3|Devant une licorne *docile*, la dame sourit.|docile|docille,docil|${I}
3|La chasse à la licorne était *longue* et difficile.|long|longe,long|${P}
3|Cette broderie, *fragile*, craint la lumière.|fragile|fragille,fragil|${I}
3|La laine rouge, jadis *coûteuse*, venait de loin.|coûteux|coûteusse,coûteuxe|${X}
3|L'œuvre était *abîmée* quand on l'a retrouvée.|abîmé|abîmer,abîmé|${E}
3|Une attitude *protectrice* se lit dans son geste.|protecteur|protecteuse,protecteure|« protecteur » fait « protectrice » au féminin.
3|La légende de la licorne est *grecque*.|grec|grèque,grece|${P}
3|Une île *ronde* et fleurie entoure la dame.|rond|ronte,rond|${E}
3|Cette explication me paraît *trompeuse*.|trompeur|trompeure,trompeusse|« trompeur » fait « trompeuse » au féminin.
3|La tapisserie suivante est encore plus *belle*.|beau|bele,beaue|${P}
3|Sa main *gauche* touche la corne.|gauche|gauchee,goche|${I}
3|La restauration fut *lente* et minutieuse.|lent|lante,lent|${E}
3|L'interprétation la plus *ancienne* est oubliée.|ancien|anciene,ancien|${N}
3|Cette série reste *inachevée*, disent certains.|inachevé|inachever,inachevé|${E}
3|La dame, *élégante*, porte un collier.|élégant|élégente,élégant|${E}
3|Une bannière *triangulaire* flotte au vent.|triangulaire|triangulairre,triangulère|${I}
3|La visiteuse, *émue*, reste longtemps.|ému|émuse,ému|${E}
3|Une phrase *brève* est brodée en haut.|bref|brefe,breve|« bref » fait « brève » au féminin, avec un accent grave.
3|La scène du goût est *amusante*.|amusant|amusente,amusant|${E}
3|Une couleur trop *vive* fatigue les yeux.|vif|vife,vivve|${F}
3|La tente, *ouverte*, laisse voir un coffre.|ouvert|ouvertte,ouvert|${E}
3|La *sixième* tapisserie reste un mystère.|sixième|sixièmme,sixiéme|${I}
3|Cette énigme n'est pas *résolue*.|résolu|résoluse,résolu|${E}
3|Une lumière *excessive* détruit les couleurs.|excessif|excessife,excessivve|${F}
3|La cliente a trouvé la boutique *chère*.|cher|chere,cherre|${R}
3|La licorne, *blanche*, regarde le miroir.|blanc|blance,blanque|${P}
3|Cette technique est encore *actuelle*.|actuel|actuele,actuel|${N}
3|La légende est peut-être *menteuse*.|menteur|menteure,menteusse|« menteur » fait « menteuse » au féminin.
3|La demeure, *luxueuse*, appartenait à un noble.|luxueux|luxueusse,luxueuxe|${X}
3|Une fleur *identique* apparaît plus bas.|identique|identiquee,identice|${I}
3|La salle est *pleine* de visiteurs.|plein|pleinne,plaine|${E}
3|Une laine *italienne* de grande qualité.|italien|italiene,italien|${N}
3|La signification est *claire* pour les savants.|clair|clère,clair|${E}
3|L'étoffe est plus *épaisse* qu'on ne croit.|épais|épaise,épais|${N}
3|Une servante *loyale* l'accompagne.|loyal|loyalle,loyal|${E}
3|Cette image est *troublante*.|troublant|troublente,troublant|${E}
3|La fin de l'histoire est *inconnue*.|inconnu|inconnuse,inconnu|${E}
` });
export const { id, all, random, model } = G;
