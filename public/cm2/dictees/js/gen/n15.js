// Semaine 15 — Le féminin des noms : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { transformer } from './fabrique.js';
const E = 'le plus souvent, j’ajoute un e au féminin.', R = 'les noms en -er font leur féminin en -ère.', N = 'je double la consonne avant le e.', S = 'ce nom fait son féminin en -esse.', T = 'ce nom en -teur fait son féminin en -trice.', U = 'ce nom en -eur fait son féminin en -euse.', D = 'le féminin est un mot différent.', X = 'le x devient -se au féminin.', F = 'le f devient -ve au féminin.', M = 'ce nom ne change pas : seul le déterminant change.', A = 'ce nom a un féminin particulier, à retenir.';
const G = transformer('15', { consigne: 'Écris au féminin le nom entre parenthèses.', quoi: 'masculin', but: 'féminin', erreur: 'Trouve le nom mal écrit.', methode: '+ e, -ère, consonne doublée, -esse, -trice, -euse… ou un mot différent.',
  banque: `
1|Mon *amie* est petite.|ami|ami,amit|${E}
1|La *reine* sourit.|roi|rène,roie|${D}
1|Une *voisine* chante.|voisin|voisinne,voisin|${E}
1|La *princesse* danse.|prince|prinsesse,princèsse|${S}
1|Ma *cousine* est là.|cousin|cousinne,cousin|${E}
1|La *fermière* trait la vache.|fermier|fermiere,fermiaire|${R}
1|Une *marchande* de fleurs.|marchand|marchante,marchand|${E}
1|La *chanteuse* salue.|chanteur|chanteure,chantrice|${U}
1|La *boulangère* vend du pain.|boulanger|boulangere,boulangaire|${R}
1|Une *chienne* aboie.|chien|chiene,chien|${N}
1|La *danseuse* tourne.|danseur|danseure,dansrice|${U}
1|La *lionne* chasse.|lion|lione,lion|${N}
1|Ma *mère* est partie.|père|mêre,pèresse|${D}
1|L'*actrice* pleure.|acteur|acteuse,acteure|${T}
1|Une *vendeuse* m'aide.|vendeur|vendeure,vendrice|${U}
1|La *tigresse* rugit.|tigre|tigrèsse,tigrece|${S}
1|Cette *femme* est grande.|homme|fame,hommesse|${D}
1|Une *étudiante* lit.|étudiant|étudiente,étudiant|${E}
1|La *caissière* rend la monnaie.|caissier|caissiere,caissiaire|${R}
1|Ma *sœur* a six ans.|frère|sœure,seur|${D}
1|La *maîtresse* écrit au tableau.|maître|maîtrèsse,maîtrece|${S}
1|Une *chatte* miaule.|chat|chate,chat|${N}
1|La *coiffeuse* coupe mes cheveux.|coiffeur|coiffeure,coiffrice|${U}
1|La *directrice* entre.|directeur|directeuse,directeure|${T}
1|Une *cliente* attend.|client|cliante,client|${E}
1|La *poule* pond un œuf.|coq|poulle,coque|${D}
1|L'*écolière* prend son sac.|écolier|écoliere,écoliaire|${R}
1|La *magicienne* sort un lapin.|magicien|magiciene,magicien|${N}
1|Une *renarde* passe.|renard|renarte,renard|${E}
1|La *patronne* rit.|patron|patrone,patron|${N}
1|La *lectrice* tourne la page.|lecteur|lecteuse,lecteure|${T}
1|Une *ourse* et son petit.|ours|oursse,ource|${E}
1|Ma *tante* habite ici.|oncle|tente,onclesse|${D}
1|La *nageuse* plonge.|nageur|nageure,nagrice|${U}
1|Une *élève* lève la main.|élève|élèvesse,éleve|${M}
1|La *sorcière* vole.|sorcier|sorciere,sorciaire|${R}
1|L'*avocate* parle bien.|avocat|avocatte,avocat|${E}
1|La *vache* broute.|taureau|vâche,taurelle|${D}
1|La *gardienne* ferme la grille.|gardien|gardiene,gardien|${N}
1|Une *géante* apparaît.|géant|géente,géant|${E}
2|La *magicienne* transforme le prince en cygne.|magicien|magiciene,magicien|${N}
2|La *prisonnière* attend dans la tour.|prisonnier|prisonniere,prisonniaire|${R}
2|Cette *spectatrice* applaudit longtemps.|spectateur|spectateuse,spectateure|${T}
2|L'*ensorceleuse* trompe le prince.|ensorceleur|ensorceleure,ensorcelrice|${U}
2|L'*héroïne* du ballet est une princesse.|héros|héroine,hérosse|${A}
2|La *duchesse* arrive au bal.|duc|duquesse,ducesse|${S}
2|Une *étrangère* entre dans la salle.|étranger|étrangere,étrangaire|${R}
2|L'*épouse* du roi porte une couronne.|époux|épouxe,épousse|${X}
2|La *comtesse* invite toute la cour.|comte|comtèsse,comtece|${S}
2|La *musicienne* accorde son violon.|musicien|musiciene,musicien|${N}
2|La *séductrice* n'est pas la vraie princesse.|séducteur|séducteuse,séducteure|${T}
2|Une *veuve* pleure son mari.|veuf|veufe,veusse|${F}
2|La *cavalière* accepte de danser.|cavalier|cavaliere,cavaliaire|${R}
2|L'*ânesse* porte les sacs.|âne|ânèsse,ânne|${S}
2|La *baronne* quitte la fête.|baron|barone,baron|${N}
2|Une *menteuse* a trompé tout le monde.|menteur|menteure,mentrice|${U}
2|La *fille* du sorcier est belle.|fils|file,filse|${D}
2|La *déesse* protège les cygnes.|dieu|déese,dieue|${A}
2|L'*institutrice* raconte l'histoire du lac.|instituteur|instituteuse,instituteure|${T}
2|Une *sportive* court autour du lac.|sportif|sportife,sportivve|${F}
2|La *jardinière* arrose les roses.|jardinier|jardiniere,jardiniaire|${R}
2|La *comédienne* oublie son texte.|comédien|comédiene,comédien|${N}
2|L'*inventrice* montre sa machine.|inventeur|inventeuse,inventeure|${T}
2|La *joueuse* marque un but.|joueur|joueure,jourice|${U}
2|La *louve* protège ses petits.|loup|louvve,loupe|${A}
2|La *paysanne* rentre les foins.|paysan|paysane,paysan|${N}
2|L'*invitée* du roi est absente.|invité|invité,inviter|${E}
2|La *traîtresse* a été démasquée.|traître|traîtrèsse,traîtrece|${S}
2|Une *ambitieuse* veut le trône.|ambitieux|ambitieuxe,ambitieusse|${X}
2|La *brebis* suit le troupeau.|bélier|brebie,bélière|${D}
2|La *championne* lève les bras.|champion|champione,champion|${N}
2|Une *visiteuse* prend une photo.|visiteur|visiteure,visitrice|${U}
2|Sa *nièce* danse à l'opéra.|neveu|nièsse,neveue|${D}
2|L'*ouvrière* répare le décor.|ouvrier|ouvriere,ouvriaire|${R}
2|La *conductrice* freine.|conducteur|conducteuse,conducteure|${T}
2|La *jument* galope dans le pré.|cheval|jumant,chevalle|${D}
2|Une *Parisienne* visite le lac.|Parisien|Parisiene,Parisien|${N}
2|L'*artiste* salue, elle est émue.|artiste|artistesse,artite|${M}
2|La *copine* de Léa fait du ballet.|copain|copaine,copinne|${A}
2|La *truie* dort dans la boue.|cochon|truit,cochone|${D}
3|La *danseuse* étoile interprète deux rôles.|danseur|danseure,dansrice|${U}
3|La *victime* du sort est un jeune prince.|victime|victimesse,victimme|« victime » est toujours féminin, même pour un garçon.
3|L'*impératrice* assiste au ballet.|empereur|empératrice,empereuse|${A}
3|Trompé, il promet d'épouser la *séductrice*.|séducteur|séducteuse,séducteure|${T}
3|La *maladroite* a renversé le décor.|maladroit|maladroitte,maladroit|${E}
3|La *créatrice* des costumes est absente.|créateur|créateuse,créateure|${T}
3|La *campeuse* s'installe au bord du lac.|campeur|campeure,camprice|${U}
3|Près du lac, une *chasseuse* tend son arc.|chasseur|chasseure,chassrice|${U}
3|La *compagne* du prince est un cygne.|compagnon|compagnonne,compagnone|${A}
3|Sa *jumelle* lui ressemble beaucoup.|jumeau|jumeaue,jumèle|${A}
3|L'*hôtesse* accueille les invités.|hôte|hôtèsse,hôtece|${S}
3|La *traductrice* du livret est russe.|traducteur|traducteuse,traducteure|${T}
3|La *cane* et ses petits nagent sur le lac.|canard|canne,canarde|${A}
3|Une *rêveuse* regarde les cygnes.|rêveur|rêveure,rêvrice|${U}
3|La *marquise* arrive en carrosse.|marquis|marquisse,marquie|${E}
3|La *captive* attend qu'on la délivre.|captif|captife,captivve|${F}
3|L'*oie* suit les cygnes.|jars|oix,jarse|${D}
3|La *gagnante* reçoit une couronne.|gagnant|gagnente,gagnant|${E}
3|La *spectatrice* du premier rang s'est endormie.|spectateur|spectateuse,spectateure|${T}
3|La *vieille* du village connaît le sortilège.|vieux|vieuse,vieile|${A}
3|La *Russe* applaudit son compatriote.|Russe|Russesse,Rusce|${M}
3|La *biche* s'approche du lac.|cerf|bîche,cerve|${D}
3|La *rédactrice* du programme a fait une erreur.|rédacteur|rédacteuse,rédacteure|${T}
3|L'*orpheline* trouve refuge au château.|orphelin|orphelinne,orphelin|${E}
3|La *porteuse* d'eau traverse la scène.|porteur|porteure,portrice|${U}
3|La *bergère* a vu passer le prince.|berger|bergere,bergaire|${R}
3|Une *espionne* se cache derrière le rideau.|espion|espione,espion|${N}
3|La *guenon* du cirque imite les danseurs.|singe|genon,singesse|${D}
3|L'*admiratrice* attend à la sortie.|admirateur|admirateuse,admirateure|${T}
3|La *peureuse* ne s'approche pas du lac.|peureux|peureuxe,peureusse|${X}
3|La *chevrière* rentre avant la nuit.|chevrier|chevriere,chevriaire|${R}
3|La *citoyenne* donne son avis.|citoyen|citoyene,citoyen|${N}
3|La *diablesse* éclate de rire.|diable|diablèsse,diablece|${S}
3|La *laie* protège ses marcassins.|sanglier|lait,sanglière|${D}
3|L'*organisatrice* du bal compte les invités.|organisateur|organisateuse,organisateure|${T}
3|La *voleuse* a pris l'apparence d'une autre.|voleur|voleure,volrice|${U}
3|La *dinde* s'enfuit dans la cour.|dindon|dainde,dindonnesse|${D}
3|Une *bavarde* a révélé le secret.|bavard|bavarte,bavard|${E}
3|L'*Européenne* a gagné le concours de danse.|Européen|Européene,Européen|${N}
3|La *chèvre* grimpe sur le rocher.|bouc|chêvre,bouque|${D}
` });
export const { id, all, random, model } = G;
