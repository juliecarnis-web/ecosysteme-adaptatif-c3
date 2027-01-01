// Semaine 5 — Les accords dans le groupe nominal : 120 phrases, 40 par couleur (à valider au fil de l'usage).
// Pas d'adjectif en -al (pluriel appris à la semaine 16).
import { accords } from './fabrique.js';
const G = accords('05', `
1|J'ai un *petit* chien.|chien|ms|petit,petite
1|Elle porte une robe *verte*.|robe|fs|vert,verte
1|Voici des ballons *bleus*.|ballons|mp|bleu,bleue
1|Il a de *grandes* mains.|mains|fp|grand,grande
1|Une *jolie* maison.|maison|fs|joli,jolie
1|Le chat *noir* dort.|chat|ms|noir,noire
1|Des fleurs *bleues* poussent ici.|fleurs|fp|bleu,bleue
1|Mes *petits* cousins jouent.|cousins|mp|petit,petite
1|La porte *ouverte* claque.|porte|fs|ouvert,ouverte
1|Un vent *fort* souffle.|vent|ms|fort,forte
1|Deux chiens *noirs* aboient.|chiens|mp|noir,noire
1|Trois *petites* filles dansent.|filles|fp|petit,petite
1|Cette soupe est trop *chaude*.|soupe|fs|chaud,chaude
1|Un *grand* arbre cache la rue.|arbre|ms|grand,grande
1|Des yeux *verts* brillent.|yeux|mp|vert,verte
1|Les tables *rondes* sont prises.|tables|fp|rond,ronde
1|La neige *froide* tombe.|neige|fs|froid,froide
1|Un pantalon *gris* sèche.|pantalon|ms|gris,grise
1|Deux *grands* oiseaux passent.|oiseaux|mp|grand,grande
1|Des histoires *courtes* à lire.|histoires|fp|court,courte
1|Une chaise *verte* est libre.|chaise|fs|vert,verte
1|Ce *joli* tableau me plaît.|tableau|ms|joli,jolie
1|Les volets *fermés* sont blancs.|volets|mp|fermé,fermée
1|Des nuits *froides* arrivent.|nuits|fp|froid,froide
1|Ma main *droite* est sale.|main|fs|droit,droite
1|Un sac *lourd* tombe.|sac|ms|lourd,lourde
1|Des crayons *noirs* et une gomme.|crayons|mp|noir,noire
1|Des boîtes *vertes* s'empilent.|boîtes|fp|vert,verte
1|Une *petite* souris court.|souris|fs|petit,petite
1|Un livre *amusant* m'attend.|livre|ms|amusant,amusante
1|Des fruits *mûrs* tombent.|fruits|mp|mûr,mûre
1|Les fenêtres *fermées* protègent du froid.|fenêtres|fp|fermé,fermée
1|La lune *ronde* éclaire le lac.|lune|fs|rond,ronde
1|Un château *hanté* fait peur.|château|ms|hanté,hantée
1|Les murs *gris* sont hauts.|murs|mp|gris,grise
1|Des pommes *vertes* dans un panier.|pommes|fp|vert,verte
1|Une voix *forte* résonne.|voix|fs|fort,forte
1|Le ciel *gris* annonce la pluie.|ciel|ms|gris,grise
1|Des livres *ouverts* traînent.|livres|mp|ouvert,ouverte
1|De *jolies* chansons.|chansons|fp|joli,jolie
2|Une chemise *blanche* sèche au soleil.|chemise|fs|blanc,blanche
2|Des nuages *blancs* passent.|nuages|mp|blanc,blanche
2|Une *longue* promenade nous attend.|promenade|fs|long,longue
2|De *longs* voyages en train.|voyages|mp|long,longue
2|Une musicienne *heureuse* salue.|musicienne|fs|heureux,heureuse
2|Des enfants *heureux* chantent.|enfants|mp|heureux,heureuse
2|Des filles *sportives* s'entraînent.|filles|fp|sportif,sportive
2|Un *vieux* violon est à vendre.|violon|ms|vieux,vieille
2|Une *vieille* horloge sonne.|horloge|fs|vieux,vieille
2|Des plumes *légères* volent.|plumes|fp|léger,légère
2|Un sac *léger* suffit.|sac|ms|léger,légère
2|Une *ancienne* église se dresse là.|église|fs|ancien,ancienne
2|Les *premiers* concerts sont complets.|concerts|mp|premier,première
2|La *première* note est douce.|note|fs|premier,première
2|Les *dernières* feuilles tombent.|feuilles|fp|dernier,dernière
2|Une mélodie *douce* s'élève.|mélodie|fs|doux,douce
2|Des pulls *doux* pour l'hiver.|pulls|mp|doux,douce
2|Des routes *dangereuses* serpentent.|routes|fp|dangereux,dangereuse
2|Un orage *violent* éclate.|orage|ms|violent,violente
2|Des pluies *violentes* inondent la rue.|pluies|fp|violent,violente
2|Une *bonne* idée !|idée|fs|bon,bonne
2|De *bons* souvenirs.|souvenirs|mp|bon,bonne
2|De *grosses* gouttes tombent.|gouttes|fp|gros,grosse
2|Un *gros* nuage arrive.|nuage|ms|gros,grosse
2|Une amie *fidèle* m'accompagne.|amie|fs|fidèle,fidèle
2|Des chiens *fidèles* gardent la maison.|chiens|mp|fidèle,fidèle
2|Des mélodies *magiques* m'endorment.|mélodies|fp|magique,magique
2|Un musicien *célèbre* arrive.|musicien|ms|célèbre,célèbre
2|Une *belle* journée commence.|journée|fs|beau,belle
2|Ce *beau* jardin est ouvert.|jardin|ms|beau,belle
2|De *belles* saisons se suivent.|saisons|fp|beau,belle
2|De *beaux* arbres bordent la route.|arbres|mp|beau,belle
2|Une nuit *entière* de voyage.|nuit|fs|entier,entière
2|Des journées *entières* à lire.|journées|fp|entier,entière
2|Une souris *blanche* se cache.|souris|fs|blanc,blanche
2|Des tapis *épais* couvrent le sol.|tapis|mp|épais,épaisse
2|Une neige *épaisse* recouvre tout.|neige|fs|épais,épaisse
2|Des feuilles *sèches* craquent.|feuilles|fp|sec,sèche
2|Un pays *lointain* le fait rêver.|pays|ms|lointain,lointaine
2|Des pays *lointains* le font rêver.|pays|mp|lointain,lointaine
3|Le bouquet de roses *fanées* est jeté.|roses|fp|fané,fanée
3|Un bouquet *fané* de roses rouges.|bouquet|ms|fané,fanée
3|Une troupe de danseurs *étrangers* arrive.|danseurs|mp|étranger,étrangère
3|La maison aux volets *bleus* est vendue.|volets|mp|bleu,bleue
3|Une boîte de crayons *neufs* m'attend.|crayons|mp|neuf,neuve
3|Une boîte *neuve* de crayons m'attend.|boîte|fs|neuf,neuve
3|Le chant des oiseaux *joyeux* réveille la forêt.|oiseaux|mp|joyeux,joyeuse
3|Un panier de cerises *mûres*.|cerises|fp|mûr,mûre
3|Les touches *noires* du piano brillent.|touches|fp|noir,noire
3|Le violon et la flûte *posés* là sont à moi.|violon et flûte|mp|posé,posée
3|Une robe et un manteau *verts*.|robe et manteau|mp|vert,verte
3|Une robe et une jupe *vertes*.|robe et jupe|fp|vert,verte
3|*Fatiguée*, la violoniste s'assoit.|violoniste|fs|fatigué,fatiguée
3|*Fatigués*, les musiciens s'arrêtent.|musiciens|mp|fatigué,fatiguée
3|De *courageuses* et patientes chanteuses.|chanteuses|fp|courageux,courageuse
3|Des saisons *froides* et pluvieuses.|saisons|fp|froid,froide
3|Une longue et *pénible* marche.|marche|fs|pénible,pénible
3|Les longues soirées *pluvieuses* d'automne.|soirées|fp|pluvieux,pluvieuse
3|Un concert de musiques *anciennes*.|musiques|fp|ancien,ancienne
3|Un concert *ancien* de musique sacrée.|concert|ms|ancien,ancienne
3|Des chevaux aux crinières *blondes* galopent.|crinières|fp|blond,blonde
3|Le chasseur et son chien *épuisés* rentrent.|chasseur et chien|mp|épuisé,épuisée
3|La forêt aux arbres *immenses* fait peur.|arbres|mp|immense,immense
3|Les feuilles *mortes* du chêne tombent.|feuilles|fp|mort,morte
3|Un groupe d'élèves *attentifs* écoute.|élèves|mp|attentif,attentive
3|Une classe d'élèves, *attentive*, écoute.|classe|fs|attentif,attentive
3|La plainte *lente* du violon s'élève.|plainte|fs|lent,lente
3|Des notes *graves* et profondes.|notes|fp|grave,grave
3|Les rivières *gelées* du Nord.|rivières|fp|gelé,gelée
3|Le lac et l'étang *gelés* brillent.|lac et étang|mp|gelé,gelée
3|Une paire de gants *chauds*.|gants|mp|chaud,chaude
3|Une paire *neuve* de gants.|paire|fs|neuf,neuve
3|De *vieilles* partitions sont exposées.|partitions|fp|vieux,vieille
3|*Surpris* par l'orage, les bergers courent.|bergers|mp|surpris,surprise
3|*Surprise* par l'orage, la bergère court.|bergère|fs|surpris,surprise
3|Les vents *violents* de l'hiver.|vents|mp|violent,violente
3|Le compositeur aux idées *nouvelles*.|idées|fp|nouveau,nouvelle
3|De *nouveaux* instruments arrivent.|instruments|mp|nouveau,nouvelle
3|Une pluie de feuilles *rousses* tombe.|feuilles|fp|roux,rousse
3|Une pluie *fine* de printemps.|pluie|fs|fin,fine
`);
export const { id, all, random, model } = G;
