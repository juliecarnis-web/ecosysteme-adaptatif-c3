// Semaine 16 — Le pluriel des adjectifs : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { transformer } from './fabrique.js';
const S = 'le plus souvent, l’adjectif prend un s au pluriel.', A = 'au masculin pluriel, -al devient -aux.', F = 'au féminin, -ale prend simplement un s : -ales.', O = 'les adjectifs en -eau prennent un x au pluriel.', I = 'il finit déjà par s ou x au singulier : on n’ajoute rien.', E = 'cet adjectif en -al est une exception : il prend un s.', B = '« bleu » prend un s au pluriel.';
const G = transformer('16', { consigne: 'Écris au pluriel l’adjectif entre parenthèses.', quoi: 'singulier', but: 'pluriel', erreur: 'Trouve l’adjectif mal écrit.', methode: '+ s le plus souvent ; -eau → -eaux ; -al → -aux ; -s et -x ne changent pas.',
  banque: `
1|Des chats *noirs*.|noir|noirt,noire|${S}
1|Les *petites* portes.|petite|petitent,petits|${S}
1|De *beaux* jardins.|beau|beaus,bau|${O}
1|Des enfants *joyeux*.|joyeux|joyeu,joyeus|${I}
1|Les murs sont *blancs*.|blanc|blancx,blans|${S}
1|Des robes *vertes*.|verte|vertent,verts|${S}
1|Les *nouveaux* élèves.|nouveau|nouveaus,nouvaux|${O}
1|Des pulls *gris*.|gris|grit,griss|${I}
1|Mes *jeunes* frères.|jeune|jeunent,jaunes|${S}
1|Des palais *royaux*.|royal|royals,royeaux|${A}
1|Les pommes sont *rouges*.|rouge|rougent,rougges|${S}
1|Des yeux *bleus*.|bleu|bleux,bleut|${B}
1|Des garçons *heureux*.|heureux|heureus,heureu|${I}
1|Les *grands* arbres.|grand|grant,grandx|${S}
1|Des fêtes *royales*.|royale|royalent,royaux|${F}
1|Les *longs* couloirs.|long|lons,longx|${S}
1|Des frères *jumeaux*.|jumeau|jumeaus,jumaux|${O}
1|Des chiens *peureux*.|peureux|peureus,peureu|${I}
1|Les chaises sont *basses*.|basse|bassent,basces|${S}
1|Des résultats *égaux*.|égal|égals,égeaux|${A}
1|Les *mauvais* élèves.|mauvais|mauvai,mauvaits|${I}
1|Des fleurs *jaunes*.|jaune|jaunent,jaunnes|${S}
1|Des lits *doux*.|doux|dous,dou|${I}
1|Les *vieilles* maisons.|vieille|vieillent,vieils|${S}
1|Des amis *fidèles*.|fidèle|fidèlent,fidels|${S}
1|Les plats sont *chauds*.|chaud|chaux,chauts|${S}
1|Des chants *français*.|français|françaiss,françai|${I}
1|Les rues sont *vides*.|vide|vident,videx|${S}
1|De *gros* nuages.|gros|gro,grosx|${I}
1|Des bancs *publics*.|public|publiques,publicx|${S}
1|Des filles *contentes*.|contente|contentent,contents|${S}
1|Les *vieux* châteaux.|vieux|vieus,vieu|${I}
1|Des gestes *lents*.|lent|lens,lentx|${S}
1|Les routes *nationales*.|nationale|nationalent,nationaux|${F}
1|Des combats *loyaux*.|loyal|loyals,loyeaux|${A}
1|Des soupes *froides*.|froide|froident,froids|${S}
1|Les *beaux* miroirs.|beau|beaus,baux|${O}
1|Des couteaux *pointus*.|pointu|pointux,pointut|${S}
1|Les mots *difficiles*.|difficile|difficilent,difficils|${S}
1|Des cheveux *frisés*.|frisé|frisez,friser|${S}
2|Les *nombreux* miroirs brillent.|nombreux|nombreus,nombreu|${I}
2|Le roi reçoit dans ses appartements *royaux*.|royal|royals,royeaux|${A}
2|Les jardins *français* sont célèbres.|français|françaiss,françai|${I}
2|Des allées *géométriques* traversent le parc.|géométrique|géométriquent,géomètriques|${S}
2|Les portes *principales* sont fermées.|principale|principalent,principaux|${F}
2|Deux bâtiments *principaux* entourent la cour.|principal|principals,principeaux|${A}
2|Les fontaines sont *somptueuses*.|somptueuse|somptueusent,somptueux|${S}
2|Des costumes *somptueux* attendent les invités.|somptueux|somptueus,somptueu|${I}
2|Les arbustes *taillés* ont des formes étranges.|taillé|taillez,tailler|${S}
2|Ces tableaux *originaux* valent cher.|original|originals,origineaux|${A}
2|Les *nouveaux* jardins plaisent au roi.|nouveau|nouveaus,nouvaux|${O}
2|Des vents *glacials* soufflent sur le parc.|glacial|glacialent,glaciales|${E}
2|Les élèves sont *attentifs*.|attentif|attentives,attentifes|${S}
2|Les hivers sont longs et *froids*.|froid|frois,froidx|${S}
2|Des jeux *amusants* sont organisés.|amusant|amusans,amusantx|${S}
2|Les salles *immenses* résonnent.|immense|immensent,imenses|${S}
2|Ils ont des goûts *bizarres*.|bizarre|bizarrent,bizares|${S}
2|Ces outils sont *médiévaux*.|médiéval|médiévals,médiéveaux|${A}
2|Des rois *puissants* ont vécu ici.|puissant|puissans,puissantx|${S}
2|Les glaces sont *brisées*.|brisée|briser,brisés|${S}
2|Les *derniers* invités partent.|dernier|derniés,dernierx|${S}
2|Des couloirs *étroits* mènent à la cuisine.|étroit|étrois,étroitx|${S}
2|Les chantiers *navals* emploient mille ouvriers.|naval|navaux,navales|${E}
2|Des valets *silencieux* portent les plats.|silencieux|silencieus,silencieu|${I}
2|Les musées *nationaux* sont gratuits.|national|nationals,nationeaux|${A}
2|Les pelouses sont *fraîches*.|fraîche|fraîchent,frais|${S}
2|Des élèves *curieux* posent des questions.|curieux|curieus,curieu|${I}
2|Les rideaux *épais* cachent la lumière.|épais|épai,épaiss|${I}
2|De *beaux* costumes brillent sous les lustres.|beau|beaus,baux|${O}
2|Des perruques *blanches* couvrent leurs têtes.|blanche|blanchent,blancs|${S}
2|Les jardiniers sont *matinaux*.|matinal|matinals,matineaux|${A}
2|Les statues sont *identiques*.|identique|identiquent,identiqes|${S}
2|Des carrosses *dorés* arrivent.|doré|dorer,dorez|${S}
2|Les réponses sont *exactes*.|exacte|exactent,exacts|${S}
2|Ses *nouvelles* robes sont prêtes.|nouvelle|nouvellent,nouveles|${S}
2|Des problèmes *familiaux* inquiètent la reine.|familial|familials,famileaux|${A}
2|Les convives sont *affamés*.|affamé|affamer,affamez|${S}
2|Ces lustres sont *précieux*.|précieux|précieus,précieu|${I}
2|Les voyages en mer sont *dangereux*.|dangereux|dangereus,dangereu|${I}
2|Des rubans *bleus* décorent la salle.|bleu|bleux,bleut|${B}
3|Les fêtes du roi étaient *magnifiques*.|magnifique|magnifiquent,manifiques|${S}
3|Ces palais sont *royaux* depuis des siècles.|royal|royals,royeaux|${A}
3|Les miroirs, *nombreux* et brillants, étonnent les invités.|nombreux|nombreus,nombreu|${I}
3|Les *principaux* ministres vivaient au palais.|principal|principals,principeaux|${A}
3|Les roses du jardin sont presque *fanées*.|fanée|faner,fanés|${S}
3|Ils paraissent *heureux* de visiter le château.|heureux|heureus,heureu|${I}
3|Les examens *finals* ont lieu en juin.|final|finales,finalent|« final » fait le plus souvent « finals » au masculin pluriel.
3|Les allées que tu vois sont *parallèles*.|parallèle|parallèlent,paralèles|${S}
3|Les bassins et les canaux sont *artificiels*.|artificiel|artificielles,artificielx|${S}
3|Ces accidents auraient pu être *fatals*.|fatal|fataux,fatales|${E}
3|Les grilles, *hautes* et dorées, brillent au soleil.|haute|hautent,hauts|${S}
3|*Nouveaux* ou anciens, les meubles sont protégés.|nouveau|nouveaus,nouvaux|${O}
3|Les jardiniers restent *courageux* sous la pluie.|courageux|courageus,courageu|${I}
3|Ils ont quitté leurs villages *natals*.|natal|nataux,natales|${E}
3|Les repas de la cour semblaient *interminables*.|interminable|interminablent,intermimables|${S}
3|Ces plantes sont *tropicales*.|tropicale|tropicalent,tropicaux|${F}
3|Les climats *tropicaux* ne leur conviennent pas.|tropical|tropicals,tropiceaux|${A}
3|Les visiteurs, *surpris*, s'arrêtent devant la galerie.|surpris|surprit,surpri|${I}
3|Les bosquets sont *profonds* et sombres.|profond|profons,profonts|${S}
3|Les menus du roi étaient *copieux*.|copieux|copieus,copieu|${I}
3|Des objets *banals* deviennent des trésors.|banal|banaux,banales|${E}
3|Les vêtements de la reine sont *luxueux*.|luxueux|luxueus,luxueu|${I}
3|*Fatigués*, les musiciens rangent leurs instruments.|fatigué|fatiguer,fatiguez|${S}
3|Les décors de la fête étaient *spéciaux*.|spécial|spécials,spéceaux|${A}
3|Les vitres de la galerie sont *propres*.|propre|proprent,proppres|${S}
3|Les escaliers *secrets* permettent de fuir.|secret|secrès,secretx|${S}
3|Les ministres se montrent *loyaux* envers le roi.|loyal|loyals,loyeaux|${A}
3|Ces histoires sont *vraies*.|vraie|vraient,vrais|${S}
3|Les ouvriers les plus *habiles* ont sculpté la pierre.|habile|habilent,abiles|${S}
3|Les bruits *matinaux* réveillent la cour.|matinal|matinals,matineaux|${A}
3|Ils étaient *jaloux* du palais de leur voisin.|jaloux|jalous,jalou|${I}
3|Les livres du roi sont *rares* et anciens.|rare|rarent,rarres|${S}
3|Les statues *colossales* gardent l'entrée.|colossale|colossalent,colossaux|${F}
3|Des efforts *colossaux* ont été nécessaires.|colossal|colossals,colosseaux|${A}
3|Les invités du roi sont *bavards*.|bavard|bavars,bavarts|${S}
3|Ces chevaux, *beaux* et rapides, viennent d'Espagne.|beau|beaus,baux|${O}
3|Les arbres de l'allée sont *centenaires*.|centenaire|centenairent,centenères|${S}
3|Les fous du roi étaient *drôles*.|drôle|drôlent,droles|${S}
3|Des bassins *ovales* ornent la terrasse.|ovale|ovalent,ovaux|« ovale » finit par e : il prend simplement un s.
3|Les documents *royaux* sont conservés aux archives.|royal|royals,royeaux|${A}
` });
export const { id, all, random, model } = G;
