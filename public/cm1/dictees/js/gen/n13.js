// Semaine 13 — Le pluriel des noms (2), noms en -eau, -au, -al (et travail) : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { transformer } from './fabrique.js';
const O = 'les noms en -eau prennent un x au pluriel.', U = 'les noms en -au prennent un x au pluriel.', A = 'les noms en -al font leur pluriel en -aux.', S = 'ce nom en -al est une exception : il prend un s.', T = '« travail » fait « travaux ».', L = '« landau » est une exception : il prend un s.';
const G = transformer('13', { consigne: 'Écris au pluriel le nom entre parenthèses.', quoi: 'singulier', but: 'pluriel', erreur: 'Trouve le nom mal écrit.', methode: '-eau et -au → j’ajoute x ; -al → -aux.',
  banque: `
1|Les *oiseaux* chantent.|oiseau|oiseaus,oisaux|${O}
1|Deux *chevaux* galopent.|cheval|chevals,cheveaux|${A}
1|Voici des *gâteaux*.|gâteau|gâteaus,gâtaux|${O}
1|Les *animaux* dorment.|animal|animals,animeaux|${A}
1|Il a trois *bateaux*.|bateau|bateaus,batteaux|${O}
1|Je lis les *journaux*.|journal|journals,journeaux|${A}
1|Mes *manteaux* sont trop petits.|manteau|manteaus,mantaux|${O}
1|Les *tuyaux* fuient.|tuyau|tuyaus,tuyeaux|${U}
1|Des *châteaux* de sable.|château|châteaus,châtaux|${O}
1|Les *hôpitaux* sont pleins.|hôpital|hôpitals,hôpiteaux|${A}
1|Elle a deux *chapeaux*.|chapeau|chapeaus,chapaux|${O}
1|Les *noyaux* sont durs.|noyau|noyaus,noyeaux|${U}
1|Les *tableaux* sont beaux.|tableau|tableaus,tablaux|${O}
1|Trois *canaux* traversent la ville.|canal|canals,caneaux|${A}
1|Les *couteaux* coupent bien.|couteau|couteaus,coutaux|${O}
1|Des *cristaux* brillent.|cristal|cristals,cristeaux|${A}
1|Les *rideaux* sont fermés.|rideau|rideaus,ridaux|${O}
1|Prends les *marteaux*.|marteau|marteaus,martaux|${O}
1|Des *signaux* de fumée.|signal|signals,signeaux|${A}
1|Les *agneaux* bêlent.|agneau|agneaus,agnaux|${O}
1|Les *joyaux* du roi brillent.|joyau|joyaus,joyeaux|${U}
1|Six *cadeaux* pour toi.|cadeau|cadeaus,cadaux|${O}
1|Les *métaux* rouillent.|métal|métals,méteaux|${A}
1|Des *seaux* remplis d'eau.|seau|seaus,saux|${O}
1|Les *drapeaux* flottent.|drapeau|drapeaus,drapaux|${O}
1|Les *amiraux* saluent.|amiral|amirals,amireaux|${A}
1|Deux *corbeaux* noirs.|corbeau|corbeaus,corbaux|${O}
1|Les *travaux* commencent.|travail|travails,traveaux|${T}
1|Des *morceaux* de pain.|morceau|morceaus,morçeaux|${O}
1|Les *généraux* parlent.|général|générals,généreaux|${A}
1|Mes *pinceaux* sont secs.|pinceau|pinceaus,pinçeaux|${O}
1|Les *boyaux* du mouton.|boyau|boyaus,boyeaux|${U}
1|Quatre *poteaux* en bois.|poteau|poteaus,potaux|${O}
1|Des *bocaux* de confiture.|bocal|bocals,boceaux|${A}
1|Les *ruisseaux* chantent.|ruisseau|ruisseaus,ruissaux|${O}
1|Tes *anneaux* sont en or.|anneau|anneaus,annaux|${O}
1|Les *végétaux* poussent.|végétal|végétals,végéteaux|${A}
1|Deux *jumeaux* se ressemblent.|jumeau|jumeaus,jumaux|${O}
1|Des *plateaux* de fruits.|plateau|plateaus,plataux|${O}
1|Les *minéraux* sont rares.|minéral|minérals,minéreaux|${A}
2|Les paysans surveillent leurs *troupeaux*.|troupeau|troupeaus,troupaux|${O}
2|Le duc possède plusieurs *chevaux* rapides.|cheval|chevals,cheveaux|${A}
2|Les *vitraux* laissent entrer la lumière.|vitrail|vitrails,vitreaux|« vitrail » fait « vitraux ».
2|Les *bals* du roi durent toute la nuit.|bal|baux,bales|${S}
2|Des *roseaux* poussent au bord de l'eau.|roseau|roseaus,rosaux|${O}
2|Les *tribunaux* jugent les voleurs.|tribunal|tribunals,tribuneaux|${A}
2|Les *carnavals* attirent la foule.|carnaval|carnavaux,carnavales|${S}
2|Le seigneur offre des *joyaux* à la reine.|joyau|joyaus,joyeaux|${U}
2|Les *louveteaux* suivent leur mère.|louveteau|louveteaus,louvetaux|${O}
2|Tous les *journaux* parlent de lui.|journal|journals,journeaux|${A}
2|Nos *festivals* préférés sont en été.|festival|festivaux,festivales|${S}
2|Ces *travaux* durent depuis un an.|travail|travails,traveaux|${T}
2|On a planté des *poteaux* le long du champ.|poteau|poteaus,potaux|${O}
2|Les *maréchaux* commandent l'armée.|maréchal|maréchals,maréchaus|${A}
2|Les *fourneaux* sont encore chauds.|fourneau|fourneaus,fournaux|${O}
2|Il retire les *noyaux* des cerises.|noyau|noyaus,noyeaux|${U}
2|Quelques *moineaux* picorent des miettes.|moineau|moineaus,moinaux|${O}
2|Les *capitaux* de la banque sont protégés.|capital|capitals,capiteaux|${A}
2|Les *tonneaux* roulent dans la cave.|tonneau|tonneaus,tonnaux|${O}
2|Des *landaus* attendent devant la crèche.|landau|landaux,landeaux|${L}
2|Mille *flambeaux* éclairent la cour.|flambeau|flambeaus,flambaux|${O}
2|Les *arsenaux* du port sont fermés.|arsenal|arsenals,arseneaux|${A}
2|Des *lambeaux* de tissu pendent.|lambeau|lambeaus,lambaux|${O}
2|Les *cardinaux* portent du rouge.|cardinal|cardinals,cardineaux|${A}
2|Le berger soigne ses *chevreaux*.|chevreau|chevreaus,chevraux|${O}
2|Les *récitals* de piano sont gratuits.|récital|récitaux,récitales|${S}
2|Elle peint avec de fins *pinceaux*.|pinceau|pinceaus,pinçeaux|${O}
2|Trois *chacals* rôdent autour du camp.|chacal|chacaux,chacales|${S}
2|Les *barreaux* de la prison sont épais.|barreau|barreaus,barraux|${O}
2|Des *totaux* justes, enfin !|total|totals,toteaux|${A}
2|Les *écriteaux* indiquent le chemin.|écriteau|écriteaus,écritaux|${O}
2|Les *régals* de grand-mère nous manquent.|régal|régaux,régales|${S}
2|Des *esquimaux* à la vanille fondent.|esquimau|esquimaus,esquimeaux|${U}
2|Les *rameaux* plient sous la neige.|rameau|rameaus,ramaux|${O}
2|Plusieurs *caporaux* saluent le duc.|caporal|caporals,caporeaux|${A}
2|Les *fléaux* du Moyen Âge effrayaient les gens.|fléau|fléaus,fléeaux|${U}
2|Les *panneaux* de bois sont peints.|panneau|panneaus,pannaux|${O}
2|Les *chameaux* traversent le désert.|chameau|chameaus,chamaux|${O}
2|Les *piédestaux* portent des statues.|piédestal|piédestals,piédesteaux|${A}
2|Des *copeaux* de bois couvrent le sol.|copeau|copeaus,copaux|${O}
3|Le calendrier montre les *travaux* des champs.|travail|travails,traveaux|${T}
3|Le seigneur nourrit ses faucons et ses *chevaux*.|cheval|chevals,cheveaux|${A}
3|Ces livres étaient de vrais *joyaux*.|joyau|joyaus,joyeaux|${U}
3|Entre deux *carnavals*, la ville s'endort.|carnaval|carnavaux,carnavales|${S}
3|Les *peaux* de mouton servaient de papier.|peau|peaus,paux|${O}
3|Le copiste range ses plumes et ses *pinceaux*.|pinceau|pinceaus,pinçeaux|${O}
3|Des *végétaux* décorent chaque page.|végétal|végétals,végéteaux|${A}
3|Les *landaus* anciens avaient de grandes roues.|landau|landaux,landeaux|${L}
3|Les couleurs viennent de *minéraux* écrasés.|minéral|minérals,minéreaux|${A}
3|Autour des *châteaux* s'étendent les champs.|château|châteaus,châtaux|${O}
3|Les *bals* et les tournois amusent la cour.|bal|baux,bales|${S}
3|Au pied des *coteaux* coule une rivière.|coteau|coteaus,cotaux|${O}
3|Les *hôpitaux* du Moyen Âge accueillaient les pauvres.|hôpital|hôpitals,hôpiteaux|${A}
3|Les *étaux* du menuisier serrent le bois.|étau|étaus,éteaux|${U}
3|Les *festivals* d'été attirent les voyageurs.|festival|festivaux,festivales|${S}
3|Il y a des *signaux* que seuls les marins comprennent.|signal|signals,signeaux|${A}
3|Les *hameaux* voisins ont été abandonnés.|hameau|hameaus,hamaux|${O}
3|Sous les *préaux*, les enfants attendent.|préau|préaus,préeaux|${U}
3|Il compare les *totaux* des deux colonnes.|total|totals,toteaux|${A}
3|Les *vaisseaux* du roi quittent le port.|vaisseau|vaisseaus,vaissaux|${O}
3|Les *vitraux* racontent la vie des saints.|vitrail|vitrails,vitreaux|« vitrail » fait « vitraux ».
3|Les *sceaux* de cire ferment les lettres du duc.|sceau|sceaus,scaux|${O}
3|Quels *régals*, ces tartes du dimanche !|régal|régaux,régales|${S}
3|Des *fanaux* guident les pêcheurs la nuit.|fanal|fanals,faneaux|${A}
3|Les *créneaux* protègent les archers.|créneau|créneaus,crénaux|${O}
3|On a vidé les *bocaux* un par un.|bocal|bocals,boceaux|${A}
3|Les *berceaux* étaient sculptés dans le chêne.|berceau|berceaus,berçeaux|${O}
3|Les *tuyaux* de l'orgue sont en métal.|tuyau|tuyaus,tuyeaux|${U}
3|Les *chacals* hurlent sous la lune.|chacal|chacaux,chacales|${S}
3|Ses *idéaux* le poussent à agir.|idéal|idéeaux,idéaus|${A}
3|Les *fuseaux* des fileuses tournent sans arrêt.|fuseau|fuseaus,fusaux|${O}
3|Des *quintaux* de blé remplissent la grange.|quintal|quintals,quinteaux|${A}
3|Les *taureaux* tirent la charrue.|taureau|taureaus,tauraux|${O}
3|Les *récitals* s'enchaînent toute la semaine.|récital|récitaux,récitales|${S}
3|Les *faisceaux* de lumière balayent la mer.|faisceau|faisceaus,faiscaux|${O}
3|Les *provinciaux* visitent la capitale.|provincial|provincials,provincieaux|${A}
3|Les *tableaux* du duc ont disparu.|tableau|tableaus,tablaux|${O}
3|Les *principaux* de deux collèges se rencontrent.|principal|principals,principeaux|${A}
3|Les *escabeaux* sont rangés au fond.|escabeau|escabeaus,escabaux|${O}
3|Les *rivaux* du duc préparent la guerre.|rival|rivals,riveaux|${A}
` });
export const { id, all, random, model } = G;
