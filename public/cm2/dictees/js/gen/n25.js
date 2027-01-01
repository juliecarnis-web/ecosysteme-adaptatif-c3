// Semaine 25 — Les noms féminins en -tion et -ssion : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const t = (x) => (x ? `pense au mot « ${x} » : -tion.` : 'c’est la fin la plus fréquente : -tion.'), ss = (x) => (x ? `pense au mot « ${x} », avec deux s : -ssion.` : 'c’est un mot à retenir : -ssion.'), s1 = (x) => `après l, n ou r, on trouve souvent -sion${x ? ` ; pense à « ${x} »` : ''}.`, z = (x) => `j’entends « zion », avec le son [z] : -sion${x ? ` ; pense à « ${x} »` : ''}.`;
const L = `
1|Une *addition* facile.|addission|tion|t additif
1|La *mission* est finie.|mition|ssion|s
1|Fais *attention* !|attenssion|tion|t attentif
1|Une *passion* pour les fleurs.|pation|ssion|s passer
1|La *récréation* sonne.|récréassion|tion|t
1|Une *émission* de radio.|émition|ssion|s
1|Ma *position* est bonne.|posission|tion|t
1|La *natation* est un sport.|natassion|tion|t
1|Quelle est ta *profession* ?|profetion|ssion|s professeur
1|Une *question* difficile.|quession|tion|t
1|La *punition* est lourde.|punission|tion|t punitif
1|La *permission* de sortir.|permition|ssion|s
1|La *station* est proche.|stassion|tion|t
1|L'*invention* du téléphone.|invenssion|tion|t inventer
1|Une *impression* étrange.|impretion|ssion|s impressionner
1|Une *potion* magique.|possion|tion|t
1|La *solution* du problème.|solussion|tion|t
1|La *discussion* est longue.|discution|ssion|s
1|L'*opération* est juste.|opérassion|tion|t opérateur
1|Une *collection* de timbres.|collecssion|tion|t collecter
1|La *circulation* est dense.|circulassion|tion|t
1|Une forte *pression*.|pretion|ssion|s presser
1|La *multiplication* est posée.|multiplicassion|tion|t multiplicateur
1|La *fraction* est simple.|fracssion|tion|t
1|Une bonne *action*.|acssion|tion|t acteur
1|La *direction* de l'école.|direcssion|tion|t directeur
1|La *section* est fermée.|secssion|tion|t
1|Une *dictée* et une *conjugaison* ; une *création* !|créassion|tion|t créateur
1|Une *réaction* rapide.|réacssion|tion|t
1|La *pollution* de l'eau.|pollussion|tion|t
1|Une *portion* de frites.|porssion|tion|t
1|La *protection* du lac.|protecssion|tion|t protecteur
1|La *correction* est au tableau.|correcssion|tion|t correcteur
1|Une *émotion* forte.|émossion|tion|t
1|Une *dimension* énorme.|dimention|sion|1
1|Une *télévision* neuve.|télévition|sion|z visible
1|La *décision* est prise.|décition|sion|z
1|La *fusion* des couleurs.|fution|sion|z
1|Une *section* et une *intersection*.|intersecssion|tion|t
1|La *location* d'un vélo.|locassion|tion|t locataire
2|L'*exposition* du peintre commence.|exposission|tion|t
2|Sa *profession* est peintre.|profetion|ssion|s professeur
2|Les *variations* de la lumière.|variassions|tions|t
2|La *perception* des couleurs.|percepssion|tion|t
2|Ce tableau donne une *impression* de calme.|impretion|ssion|s impressionner
2|L'*apparition* du soleil.|apparission|tion|t
2|Il travaille avec *précision*.|précition|sion|z précis
2|La *représentation* du lac.|représentassion|tion|t
2|Une *expression* triste.|expretion|ssion|s expressif
2|La *végétation* est dense.|végétassion|tion|t
2|La *progression* est lente.|progretion|ssion|s progresser
2|Une *sensation* de froid.|sensassion|tion|t
2|La *réflexion* et l'*observation*.|observassion|tion|t observateur
2|L'*agression* est punie.|agretion|ssion|s agresser
2|L'*admiration* du public.|admirassion|tion|t admirateur
2|La *succession* des saisons.|succetion|ssion|s successeur
2|Une *illustration* colorée.|illustrassion|tion|t illustrateur
2|Une *composition* florale.|composission|tion|t compositeur
2|La *tradition* du village.|tradission|tion|t
2|La *possession* d'un jardin.|possetion|ssion|s posséder
2|L'*évaporation* de l'eau.|évaporassion|tion|t
2|Une *version* différente.|vertion|sion|1
2|La *tension* monte.|tention|sion|1
2|La *plantation* de bambous.|plantassion|tion|t
2|L'*éducation* des enfants.|éducassion|tion|t éducateur
2|La *transmission* du savoir.|transmition|ssion|s
2|Une *explosion* de couleurs.|explotion|sion|z
2|La *transformation* du jardin.|transformassion|tion|t transformateur
2|Une *exception* à la règle.|excepssion|tion|t
2|La *commission* se réunit.|commition|ssion|s
2|La *nation* est fière.|nassion|tion|t
2|L'*inspiration* du peintre.|inspirassion|tion|t
2|Une *excursion* au bord du lac.|excurtion|sion|1
2|La *décoration* du pont.|décorassion|tion|t décorateur
2|La *dépression* du terrain.|dépretion|ssion|s
2|Une *proposition* honnête.|proposission|tion|t
2|La *concession* est rare.|concetion|ssion|s
2|Une *occasion* unique.|occation|sion|z
2|La *floraison* et la *pollinisation*.|pollinisassion|tion|t
2|La *réparation* du bassin.|réparassion|tion|t réparateur
3|Sa *démission* a surpris tout le monde.|démition|ssion|s
3|La *réalisation* du tableau a pris un an.|réalisassion|tion|t réalisateur
3|L'*évolution* de son style est visible.|évolussion|tion|t
3|L'*obsession* du peintre, ce sont les reflets.|obsetion|ssion|s obsessionnel
3|La *conservation* des toiles est délicate.|conservassion|tion|t conservateur
3|Une *compression* de métal.|compretion|ssion|s compresseur
3|Une *expansion* rapide.|expantion|sion|1
3|La *disparition* du brouillard.|disparission|tion|t
3|L'*interprétation* de l'œuvre est libre.|interprétassion|tion|t
3|La *procession* traverse le pont.|procetion|ssion|s
3|Il manque d'*ambition*.|ambission|tion|t
3|La *diffusion* de ce film est gratuite.|diffution|sion|z
3|Une longue *méditation* au bord de l'eau.|méditassion|tion|t méditatif
3|L'*ascension* du sommet est difficile.|ascention|sion|1
3|La *destruction* du jardin l'attriste.|destrucssion|tion|t destructeur
3|La *répression* fut sévère.|répretion|ssion|s
3|La *contemplation* des nymphéas apaise.|contemplassion|tion|t
3|Une *confession* sincère.|confetion|ssion|s confesser
3|La *superposition* des couleurs crée la lumière.|superposission|tion|t
3|La *conversion* en euros est facile.|convertion|sion|1
3|La *signification* de ce tableau m'échappe.|significassion|tion|t significatif
3|La *soumission* au roi était totale.|soumition|ssion|s
3|La *dissolution* du sel dans l'eau.|dissolussion|tion|t
3|Les *émotions* du peintre passent dans ses toiles.|émossions|tions|t
3|La *conclusion* est claire.|conclution|sion|z
3|L'*acquisition* de ce tableau a coûté cher.|acquisission|tion|t
3|Une *parution* récente.|parussion|tion|t
3|L'*oppression* du peuple cesse enfin.|oppretion|ssion|s oppresseur
3|La *fascination* du public est réelle.|fascinassion|tion|t
3|L'*accession* au trône.|accetion|ssion|s accessible
3|Une *extension* du musée est prévue.|extention|sion|1
3|La *participation* est gratuite.|participassion|tion|t
3|L'*exagération* l'agace.|exagérassion|tion|t
3|La *récession* inquiète le pays.|récetion|ssion|s
3|La *simplification* des formes.|simplificassion|tion|t simplificateur
3|Une *intrusion* dans le jardin.|intrution|sion|z
3|Son *admission* à l'école d'art.|admition|ssion|s
3|La *vibration* de la lumière.|vibrassion|tion|t
3|Les *professions* artistiques l'attirent.|profetions|ssions|s professeur
3|La *révision* du tableau est terminée.|révition|sion|z
`.replace('1|Une *dictée* et une *conjugaison* ; une *création* !', '1|Une *création* originale.').replace('1|Une *section* et une *intersection*.', "1|L'*intersection* est dangereuse.").replace('2|La *réflexion* et l\'*observation*.', "2|L'*observation* du ciel.").replace('2|La *floraison* et la *pollinisation*.', '2|La *pollinisation* des fleurs.')
  .trim().split('\n').map((l) => { const [n, ph, ko, x, c] = l.split('|'), f = c.slice(2); return [n, ph, ko, x, { t, s: ss, 1: s1, z }[c[0]](f)].join('|'); }).join('\n');
const G = lettres('25', { question: 'Écris la fin du nom : tion, ssion ou sion.', methode: ['quel son ? quel mot de la même famille ?', 'Un mot de la famille avec ss → -ssion. Après l, n ou r, ou avec le son [z] → souvent -sion. Sinon → -tion.'], banque: L,
  etapes: (w, why) => [`<b>Je dis le mot</b> « ${w} » et j'écoute la fin.`, '<b>Je cherche un mot de la même famille.</b>', `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis.</b> Si j’hésite encore, je cherche dans le dictionnaire.'] });
export const { id, all, random, model } = G;
