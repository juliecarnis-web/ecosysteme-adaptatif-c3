// Semaine 14 — Le pluriel des noms (3), noms en -eu, -ou, ciel : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { transformer } from './fabrique.js';
const E = 'les noms en -eu prennent un x au pluriel.', P = '« pneu » et « bleu » sont des exceptions : ils prennent un s.', O = 'le plus souvent, les noms en -ou prennent un s au pluriel.', X = 'il fait partie des sept noms en -ou qui prennent un x : bijou, caillou, chou, genou, hibou, joujou, pou.', C = '« le ciel » fait « les cieux ». (Les peintres disent aussi « des ciels ».)', Y = '« un œil » fait « des yeux ».', F = 'il fait partie des noms en -eu qui prennent un s : pneu, bleu, émeu.';
const G = transformer('14', { consigne: 'Écris au pluriel le nom entre parenthèses.', quoi: 'singulier', but: 'pluriel', erreur: 'Trouve le nom mal écrit.', methode: '-eu → x (sauf pneu, bleu) ; -ou → s (sauf les sept noms en x).',
  banque: `
1|Ses *cheveux* sont longs.|cheveu|cheveus,cheuveux|${E}
1|Deux *clous* rouillés.|clou|cloux,clout|${O}
1|Les *feux* brûlent.|feu|feus,feut|${E}
1|Des *cailloux* gris.|caillou|caillous,caillout|${X}
1|Mes *jeux* sont rangés.|jeu|jeus,jeut|${E}
1|Les *trous* sont profonds.|trou|troux,trout|${O}
1|Les *pneus* sont lisses.|pneu|pneux,pneut|${P}
1|Mes *genoux* saignent.|genou|genous,genout|${X}
1|Les *dieux* grecs sont forts.|dieu|dieus,dieut|${E}
1|Trois *kangourous* sautent.|kangourou|kangouroux,kangourout|${O}
1|Des *lieux* calmes.|lieu|lieus,lieut|${E}
1|Ses *bijoux* brillent.|bijou|bijous,bijout|${X}
1|Mes *neveux* arrivent.|neveu|neveus,neveut|${E}
1|Les *cous* des girafes sont longs.|cou|coux,cout|${O}
1|Des *choux* verts.|chou|chous,chout|${X}
1|Les *fous* rient.|fou|foux,fout|${O}
1|Il a des *bleus* aux bras.|bleu|bleux,bleut|${P}
1|Les *hiboux* dorment le jour.|hibou|hibous,hibout|${X}
1|Dix *sous* dans la poche.|sou|soux,sout|${O}
1|Tes *aveux* me touchent.|aveu|aveus,aveut|${E}
1|Les *poux* piquent.|pou|pous,pout|${X}
1|Des *verrous* solides.|verrou|verroux,verrout|${O}
1|Fais trois *vœux*.|vœu|vœus,vœut|« vœu » prend un x, comme les noms en -eu.
1|Les *joujoux* du bébé.|joujou|joujous,joujout|${X}
1|Les *bisous* du matin.|bisou|bisoux,bisout|${O}
1|Les *milieux* sont vides.|milieu|milieus,milieut|${E}
1|Des *coucous* chantent.|coucou|coucoux,coucout|${O}
1|Tes *yeux* sont verts.|œil|œils,yeus|${Y}
1|Les *voyous* s'enfuient.|voyou|voyoux,voyout|${O}
1|Ces *cailloux* sont ronds.|caillou|caillous,caillout|${X}
1|Quatre *pneus* neufs.|pneu|pneux,pneut|${P}
1|Les *écrous* sont serrés.|écrou|écroux,écrout|${O}
1|Un collier et deux *bijoux*.|bijou|bijous,bijout|${X}
1|Les *adieux* sont tristes.|adieu|adieus,adieut|${E}
1|Les *matous* miaulent.|matou|matoux,matout|${O}
1|Deux petits *cheveux* blancs.|cheveu|cheveus,cheuveux|${E}
1|Les *hiboux* ont de grands yeux.|hibou|hibous,hibout|${X}
1|Des *bambous* poussent.|bambou|bamboux,bambout|${O}
1|Il plie les *genoux*.|genou|genous,genout|${X}
1|Les *enjeux* sont grands.|enjeu|enjeus,enjeut|${E}
2|Les *lieux* sacrés attirent les visiteurs.|lieu|lieus,lieut|${E}
2|Le sentier est couvert de *cailloux*.|caillou|caillous,caillout|${X}
2|Les hommes creusaient des *trous* énormes.|trou|troux,trout|${O}
2|Ils priaient leurs *dieux* au lever du soleil.|dieu|dieus,dieut|${E}
2|Les *cieux* sont clairs cette nuit.|ciel|cieus,cieu|${C}
2|Les *sapajous* sont de petits singes.|sapajou|sapajoux,sapajout|${O}
2|Autour des *feux*, on racontait des histoires.|feu|feus,feut|${E}
2|Les *pneus* du tracteur sont usés.|pneu|pneux,pneut|${P}
2|Les *hiboux* chassent la nuit.|hibou|hibous,hibout|${X}
2|Les *clous* tombent par terre un à un.|clou|cloux,clout|${O}
2|Ils inventent de nouveaux *jeux*.|jeu|jeus,jeut|${E}
2|Les *acajous* donnent un beau bois rouge.|acajou|acajoux,acajout|${O}
2|La reine enlève ses *bijoux*.|bijou|bijous,bijout|${X}
2|Les *moyeux* des roues grincent.|moyeu|moyeus,moyeut|${E}
2|Le boxeur est couvert de *bleus*.|bleu|bleux,bleut|${P}
2|Les *filous* ont volé la caisse.|filou|filoux,filout|${O}
2|Le jardinier arrose ses *choux*.|chou|chous,chout|${X}
2|Les *essieux* du chariot ont cassé.|essieu|essieus,essieut|${E}
2|Les *binious* accompagnent la danse bretonne.|biniou|binioux,biniout|${O}
2|À *genoux*, il cherche une pièce.|genou|genous,genout|${X}
2|Les *pieux* sont plantés en cercle.|pieu|pieus,pieut|${E}
2|Des *caribous* traversent la plaine.|caribou|cariboux,caribout|${O}
2|L'infirmière cherche des *poux*.|pou|pous,pout|${X}
2|Les *épieux* servaient à la chasse.|épieu|épieus,épieut|${E}
2|Le gardien ferme les *verrous* le soir.|verrou|verroux,verrout|${O}
2|Tous ses *neveux* sont venus.|neveu|neveus,neveut|${E}
2|Le bébé range ses *joujoux*.|joujou|joujous,joujout|${X}
2|Les *émeus* courent très vite.|émeu|émeux,émeut|${F}
2|Les deux *cous* des cygnes se croisent.|cou|coux,cout|${O}
2|Ses *yeux* suivent les étoiles.|œil|œils,yeus|${Y}
2|Elle récite ses *vœux* pour l'année.|vœu|vœus,vœut|« vœu » prend un x, comme les noms en -eu.
2|Les *toutous* du quartier aboient.|toutou|toutoux,toutout|${O}
2|Leurs *aveux* ont surpris le juge.|aveu|aveus,aveut|${E}
2|Des *gnous* boivent dans la rivière.|gnou|gnoux,gnout|${O}
2|Mille *cailloux* roulent sous les pieds.|caillou|caillous,caillout|${X}
2|Les *lieux* étaient déserts.|lieu|lieus,lieut|${E}
2|Les *kangourous* du zoo se reposent.|kangourou|kangouroux,kangourout|${O}
2|Il gonfle les *pneus* de son vélo.|pneu|pneux,pneut|${P}
2|Les *froufrous* de sa robe.|froufrou|froufroux,froufrout|${O}
2|De vieux *grigous* comptent leur or.|grigou|grigoux,grigout|${O}
3|Certains pensent que ces *lieux* servaient à prier.|lieu|lieus,lieut|${E}
3|Ces *cailloux* énormes pèsent plusieurs tonnes.|caillou|caillous,caillout|${X}
3|On glissait les pierres dans des *trous* creusés à la main.|trou|troux,trout|${O}
3|Les hommes levaient les yeux vers les *cieux*.|ciel|cieus,cieu|${C}
3|Les *pneus* des camions ont écrasé les fleurs.|pneu|pneux,pneut|${P}
3|Les prêtres allumaient des *feux* en l'honneur du soleil.|feu|feus,feut|${E}
3|Les *écrous* et les vis sont dans la boîte.|écrou|écroux,écrout|${O}
3|Dans la tombe, on a trouvé des *bijoux* en or.|bijou|bijous,bijout|${X}
3|Les *cheveux* du vieil homme volent au vent.|cheveu|cheveus,cheuveux|${E}
3|Il porte toujours des *bleus* de travail.|bleu|bleux,bleut|${P}
3|Le menuisier compte ses *clous* un par un.|clou|cloux,clout|${O}
3|Ces *fous* voulaient déplacer la pierre.|fou|foux,fout|${O}
3|Les villageois ont fait des *vœux* devant la pierre.|vœu|vœus,vœut|${E}
3|Les *hiboux* nichent dans les ruines.|hibou|hibous,hibout|${X}
3|Les *camaïeux* de gris rappellent la pierre.|camaïeu|camaïeus,camaïeut|${E}
3|Les *tabous* de ce peuple sont nombreux.|tabou|taboux,tabout|${O}
3|Usés, ses *genoux* ne le portent plus.|genou|genous,genout|${X}
3|Ces oiseaux vivent dans des *milieux* très froids.|milieu|milieus,milieut|${E}
3|Les *mérous* vivent près des rochers.|mérou|méroux,mérout|${O}
3|Le chat a chassé les *poux* et les puces.|pou|pous,pout|${X}
3|Quels *enjeux* se cachent derrière cette histoire ?|enjeu|enjeus,enjeut|${E}
3|Les *bambous* plient mais ne cassent pas.|bambou|bamboux,bambout|${O}
3|Les *émeus* et les autruches ne volent pas.|émeu|émeux,émeut|${F}
3|La soupe aux *choux* réchauffe les bergers.|chou|chous,chout|${X}
3|Après de longs *adieux*, il monte dans le train.|adieu|adieus,adieut|${E}
3|Les *sapajous* se balancent d'arbre en arbre.|sapajou|sapajoux,sapajout|${O}
3|Les *pieux* de la palissade sont pointus.|pieu|pieus,pieut|${E}
3|Le sol, plein de *cailloux*, blesse les pieds.|caillou|caillous,caillout|${X}
3|Les deux *cous* des oies se dressent.|cou|coux,cout|${O}
3|Ses *yeux* s'habituent à l'obscurité.|œil|œils,yeus|${Y}
3|Les *voyous* ont peint sur les pierres.|voyou|voyoux,voyout|${O}
3|Les *jeux* des anciens nous sont inconnus.|jeu|jeus,jeut|${E}
3|Les *clous* n'existaient pas encore à cette époque.|clou|cloux,clout|${O}
3|La vieille dame garde ses *joujoux* d'enfance.|joujou|joujous,joujout|${X}
3|Les *neveux* du chercheur l'accompagnent.|neveu|neveus,neveut|${E}
3|Les *coucous* pondent dans le nid des autres.|coucou|coucoux,coucout|${O}
3|Les *essieux* ne supportent pas ce poids.|essieu|essieus,essieut|${E}
3|Les paysans gardaient leurs *sous* sous le lit.|sou|soux,sout|${O}
3|Les *dieux* de la mer étaient craints.|dieu|dieus,dieut|${E}
3|Les *verrous* rouillés résistent.|verrou|verroux,verrout|${O}
` });
export const { id, all, random, model } = G;
