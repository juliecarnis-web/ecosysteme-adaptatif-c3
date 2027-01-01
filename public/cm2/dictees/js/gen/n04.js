// Semaine 4 — S ou ss : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const D = 'entre deux voyelles, le son [s] s’écrit ss.', Z = 'un seul s entre deux voyelles se dit [z].', C = 'à côté d’une consonne, un seul s suffit pour le son [s].', K = 'dans ce mot formé avec un préfixe, le s reste seul et se dit [s].', B = 'je dis le mot : un seul s se dirait [z].';
const G = lettres('04', { question: 'Écris s ou ss pour compléter le mot.', methode: ['y a-t-il une voyelle de chaque côté ?', 'Entends-tu [s] ou [z] ? Regarde les lettres autour.'],
  banque: `
1|Le *chasseur* suit une trace.|chaseur|ss|${D}
1|Une *rose* pousse près du mur.|rosse|s|${Z}
1|Elle *danse* très bien.|dansse|s|${C}
1|Il y a un *poisson* dans le lac.|poison|ss|${D}
1|Ouvre la *maison*.|maisson|s|${Z}
1|Il porte une *veste* verte.|vesste|s|${C}
1|Pose ta *tasse* sur la table.|tase|ss|${D}
1|La *chaise* est cassée.|chaisse|s|${Z}
1|Le *dessin* est terminé.|desin|ss|${D}
1|Nous mangeons des *fraises*.|fraisses|s|${Z}
1|Mon *costume* est prêt.|cosstume|s|${C}
1|Il *casse* une noix.|case|ss|${D}
1|Elle a mis sa *chemise*.|chemisse|s|${Z}
1|Le *reste* du gâteau est là.|resste|s|${C}
1|Une *brosse* à dents.|brose|ss|${D}
1|Le *vase* est rempli d'eau.|vasse|s|${Z}
1|Un *insecte* se pose.|inssecte|s|${C}
1|La *mousse* est douce.|mouse|ss|${D}
1|Ma *cousine* arrive demain.|coussine|s|${Z}
1|Cette *chanson* est belle.|chansson|s|${C}
1|Il court sans *cesse*.|cese|ss|${D}
1|Le *musée* est ouvert.|mussée|s|${Z}
1|La *liste* est longue.|lisste|s|${C}
1|Il a mis ses *chaussures*.|chausures|ss|${D}
1|L'*oiseau* chante.|oisseau|s|${Z}
1|Une belle *histoire* du soir.|hisstoire|s|${C}
1|Le *passage* est étroit.|pasage|ss|${D}
1|La *valise* est lourde.|valisse|s|${Z}
1|Il faut une *réponse*.|réponsse|s|${C}
1|Prends une *assiette*.|asiette|ss|${D}
1|Le *raisin* est mûr.|raissin|s|${Z}
1|Il *respire* lentement.|resspire|s|${C}
1|Le *message* est arrivé.|mesage|ss|${D}
1|Elle est *curieuse*.|curieusse|s|${Z}
1|Un *bassin* rempli d'eau.|basin|ss|${D}
1|Voici ma *trousse*.|trouse|ss|${D}
1|La *princesse* sourit.|princese|ss|${D}
1|Une *visite* au zoo.|vissite|s|${Z}
1|Le *masque* est rouge.|massque|s|${C}
1|Il *pousse* la porte.|pouse|ss|${D}
2|L'*artiste* a peint un bison.|artisste|s|${C}
2|Ce *poison* est dangereux.|poisson|s|${Z}
2|Au *dessert*, nous mangeons une tarte.|désert|ss|${D}
2|Le chameau traverse le *désert*.|dessert|s|${Z}
2|Pose ta tête sur le *coussin*.|cousin|ss|${D}
2|Mon *cousin* habite à Lyon.|coussin|s|${Z}
2|Range le livre dans la bonne *case*.|casse|s|${Z}
2|La *chasse* au bison était risquée.|chase|ss|${D}
2|Ils ont trouvé des *ossements*.|osements|ss|${D}
2|La paroi est couverte de *dessins*.|desins|ss|${D}
2|Il ne faut pas *croiser* les bras.|croisser|s|${Z}
2|Il va *grossir* cet hiver.|grosir|ss|${D}
2|La blessure est *grise*.|grisse|s|${Z}
2|Ils vont *réussir* l'exercice.|réusir|ss|${D}
2|Il faut *poser* la lampe.|posser|s|${Z}
2|Le renard est *rusé*.|russé|s|${Z}
2|L'animal est *blessé* à la patte.|blesé|ss|${D}
2|Cette *surprise* me plaît.|surprisse|s|${Z}
2|Le *professeur* parle fort.|profeseur|ss|${D}
2|La *caisse* est pleine.|caise|ss|${D}
2|Une *ardoise* et une craie.|ardoisse|s|${Z}
2|Il va *rester* ici.|resster|s|${C}
2|La *vitesse* est limitée.|vitese|ss|${D}
2|Elle a la *permission* de sortir.|permision|ss|${D}
2|Il a *pensé* à tout.|penssé|s|${C}
2|Le *paysage* est superbe.|payssage|s|${Z}
2|Le toit *laisse* passer la pluie.|laise|ss|${D}
2|Un *trésor* est caché ici.|tréssor|s|${Z}
2|La *moisson* a lieu en été.|moison|ss|${D}
2|Il a bu une *boisson* fraîche.|boison|ss|${D}
2|La *persienne* est fermée.|perssienne|s|${C}
2|Nous avons *besoin* d'aide.|bessoin|s|${Z}
2|La *saison* des pluies arrive.|saisson|s|${Z}
2|Il faut *essayer* encore.|esayer|ss|${D}
2|Le peintre *utilise* du charbon.|utilisse|s|${Z}
2|Un *buisson* cache l'entrée.|buison|ss|${D}
2|L'*absence* de lumière l'inquiète.|abssence|s|${C}
2|Le *visage* est dessiné en noir.|vissage|s|${Z}
2|Un *assistant* tient la lampe.|asistant|ss|${D}
2|Ils sont nombreux dans la *fosse*.|fose|ss|${D}
2|La *cuisine* sent bon.|cuissine|s|${Z}
3|Ouvre le *parasol*, il fait chaud.|parassol|s|${K}
3|Le *tournesol* suit la lumière.|tournessol|s|${K}
3|Ces deux mots se *ressemblent*.|resemblent|ss|${B}
3|Il faut *ressortir* par la grotte.|resortir|ss|${B}
3|Elle a fait un *contresens*.|contressens|s|${K}
3|Un poisson n'est pas un *poison*.|poisson|s|${Z}
3|La *discussion* a duré longtemps.|discusion|ss|${D}
3|L'*impression* est étrange.|impresion|ss|${D}
3|La *précision* du trait étonne.|précission|s|${Z}
3|Ce sont des *spécialistes* de la Préhistoire.|spécialisstes|s|${C}
3|L'*assassin* a disparu.|assasin|ss|${D}
3|L'exposition *intéresse* les visiteurs.|intérese|ss|${D}
3|Le chercheur *analyse* une peinture.|analysse|s|${Z}
3|Le savant a une *hypothèse*.|hypothèsse|s|${Z}
3|Il *ressent* une grande joie.|resent|ss|${B}
3|La *possession* du feu change tout.|posession|ss|${D}
3|L'*organisation* du groupe est bonne.|organissation|s|${Z}
3|Cette *trousse* appartient au médecin.|trouse|ss|${D}
3|L'eau *ruisselle* sur la roche.|ruiselle|ss|${D}
3|La grotte *possède* une seule entrée.|posède|ss|${D}
3|C'est une image *saisissante*.|saisisante|ss|${D}
3|L'ouvrier *repose* ses outils.|reposse|s|${Z}
3|Ils habitaient une région *boisée*.|boissée|s|${Z}
3|Le torrent *grossit* après l'orage.|grosit|ss|${D}
3|Cette découverte reste *mystérieuse*.|mystérieusse|s|${Z}
3|Un *dinosaure* vivait bien avant.|dinossaure|s|${K}
3|Il a une *angoisse* dans le noir.|angoise|ss|${D}
3|Le *vernissage* a lieu ce soir.|vernisage|ss|${D}
3|La *profession* de guide lui plaît.|profesion|ss|${D}
3|L'artiste *esquisse* un cheval.|esquise|ss|${D}
3|Son *passeport* est périmé.|paseport|ss|${D}
3|L'*invasion* des touristes abîme la grotte.|invassion|s|${Z}
3|La *finesse* des traits est rare.|finese|ss|${D}
3|Il a la *sensation* de tomber.|senssation|s|${C}
3|Le guide salue la *classe* entière.|clase|ss|${D}
3|La *paresse* est un vilain défaut.|parese|ss|${D}
3|La lampe *grésille* dans le noir.|gréssille|s|${Z}
3|Il a une *musette* sur l'épaule.|mussette|s|${Z}
3|L'os est *lisse* et poli.|lise|ss|${D}
3|L'eau monte dans l'*entresol*.|entressol|s|${K}
3|Le *vaisseau* quitte le port.|vaiseau|ss|${D}
` });
export const { id, all, random, model } = G;
