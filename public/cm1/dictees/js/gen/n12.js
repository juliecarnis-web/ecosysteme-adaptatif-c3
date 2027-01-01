// Semaine 12 — C ou ç : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const A = 'devant a, o ou u, il faut une cédille pour garder le son [s].', E = 'devant e, i ou y, le c fait déjà le son [s] : pas de cédille.', V = 'le verbe garde le son [s] : cédille devant a, o ou u.', K = 'ici, on entend [k] : jamais de cédille.';
const G = lettres('12', { question: 'Écris c ou ç pour compléter le mot.', methode: ['quel son ? quelle lettre vient juste après ?', 'J’entends [s] ? Devant a, o, u → ç. Devant e, i, y → c.'],
  banque: `
1|Le *garçon* court vite.|garcon|ç|${A}
1|La *cerise* est mûre.|çerise|c|${E}
1|La *leçon* est finie.|lecon|ç|${A}
1|Le *cinéma* est ouvert.|çinéma|c|${E}
1|Elle parle *français*.|francais|ç|${A}
1|*Merci* pour ton aide.|Merçi|c|${E}
1|Le *maçon* monte un mur.|macon|ç|${A}
1|Il a *cent* billes.|çent|c|${E}
1|Un *glaçon* fond dans le verre.|glacon|ç|${A}
1|Le *ciel* est bleu.|çiel|c|${E}
1|*Ça* va bien ?|Ca|ç|${A}
1|Le *cirque* arrive en ville.|çirque|c|${E}
1|Il est *déçu* par le film.|décu|ç|${A}
1|Prends une *citrouille*.|çitrouille|c|${E}
1|La *façade* est blanche.|facade|ç|${A}
1|Ma *cousine* chante.|çousine|c|${K}
1|J'ai *reçu* une lettre.|recu|ç|${A}
1|Le *cygne* nage.|çygne|c|${E}
1|Un *colimaçon* rampe.|colimacon|ç|${A}
1|Ouvre la *cage* du lapin.|çage|c|${K}
1|Voici un *hameçon* pour pêcher.|hamecon|ç|${A}
1|Le *citron* est jaune.|çitron|c|${E}
1|Il a une *façon* de rire.|facon|ç|${A}
1|La *racine* est longue.|raçine|c|${E}
1|Nous *lançons* la balle.|lancons|ç|${V}
1|Le *facteur* passe.|façteur|c|${K}
1|Elle porte un *caleçon* gris.|calecon|ç|${A}
1|Le *prince* sourit.|prinçe|c|${E}
1|Nous *avançons* vite.|avancons|ç|${V}
1|Le *cactus* pique.|caçtus|c|${K}
1|Un *soupçon* de sel.|soupcon|ç|${A}
1|La *police* arrive.|poliçe|c|${E}
1|Nous *plaçons* les chaises.|placons|ç|${V}
1|J'aime les *épices*.|épiçes|c|${E}
1|Il *lançait* des pierres.|lancait|ç|${V}
1|La *place* est vide.|plaçe|c|${E}
1|La *balançoire* grince.|balancoire|ç|${A}
1|Le *cerf* a peur.|çerf|c|${E}
1|Le film a *commencé* tôt.|commençé|c|${E}
1|Un *pouce* levé.|pouçe|c|${E}
2|Le château est *conçu* pour impressionner.|concu|ç|${A}
2|La *citadelle* domine la ville.|çitadelle|c|${E}
2|Ce livre donne un *aperçu* de la Renaissance.|apercu|ç|${A}
2|Les salles *reçoivent* des invités.|recoivent|ç|${V}
2|L'escalier forme une double *hélice*.|héliçe|c|${E}
2|Il *reçoit* le roi demain.|recoit|ç|${V}
2|Les murs sont *percés* de fenêtres.|perçés|c|${E}
2|Un *remplaçant* arrive ce matin.|remplacant|ç|${A}
2|Il faut *remplacer* la serrure.|remplaçer|c|${E}
2|Le chien *menaçait* le facteur.|menacait|ç|${V}
2|La *princesse* habite la tour.|prinçesse|c|${E}
2|Nous *commençons* la visite.|commencons|ç|${V}
2|La visite va *commencer*.|commençer|c|${E}
2|Une *gerçure* lui fait mal.|gercure|ç|${A}
2|Le *cercle* est bien tracé.|çercle|c|${E}
2|La *rançon* du roi est énorme.|rancon|ç|${A}
2|Les *pièces* du château sont vides.|pièçes|c|${E}
2|Il *aperçoit* le donjon.|apercoit|ç|${V}
2|On va *annoncer* la nouvelle.|annonçer|c|${E}
2|Le balcon orne les deux *façades*.|facades|ç|${A}
2|Le prince est *sincère*.|sinçère|c|${E}
2|Nous *traçons* un plan.|tracons|ç|${V}
2|Le roi a une *cicatrice*.|çicatrice|c|${E}
2|L'enfant se *balançait* doucement.|balancait|ç|${V}
2|Cet *exercice* est facile.|exerçice|c|${E}
2|Ce tableau est *français*.|francais|ç|${A}
2|Le garde cherche un *indice*.|indiçe|c|${E}
2|Elle est *déçue* par la fête.|décue|ç|${A}
2|La *cuisine* du château est immense.|çuisine|c|${K}
2|Il *plaçait* les invités.|placait|ç|${V}
2|Le *silence* règne.|silençe|c|${E}
2|Son *fiancé* habite Blois.|fiançé|c|${E}
2|Cette mouche est *agaçante*.|agacante|ç|${A}
2|Les *ancêtres* du roi sont peints là.|ançêtres|c|${E}
2|La *Provençale* chante en travaillant.|Provencale|ç|${A}
2|Un *caillou* roule.|çaillou|c|${K}
2|Le cheval *avançait* lentement.|avancait|ç|${V}
2|La *force* du vent surprend.|forçe|c|${E}
2|Nous *effaçons* le tableau.|effacons|ç|${V}
2|La *séance* de magie commence.|séançe|c|${E}
3|En *lançant* la balle, il a cassé la vitre.|lancant|ç|${V}
3|Vous *lancez* la balle trop fort.|lançez|c|${E}
3|En *commençant* tôt, nous finirons à midi.|commencant|ç|${V}
3|Nous *commencions* à avoir froid.|commençions|c|${E}
3|Tu *aperçois* les tours au loin.|apercois|ç|${V}
3|Nous *apercevons* les tours au loin.|aperçevons|c|${E}
3|Ils *reçurent* le roi en grande fête.|recurent|ç|${V}
3|Vous *recevez* beaucoup de lettres.|reçevez|c|${E}
3|L'architecte *conçoit* un escalier.|concoit|ç|${V}
3|Il faut *concevoir* un escalier.|conçevoir|c|${E}
3|Nous *renonçons* au voyage.|renoncons|ç|${V}
3|Vous *renoncez* au voyage.|renonçez|c|${E}
3|Le vent *glaçait* les soldats.|glacait|ç|${V}
3|Une eau *glacée* remplit le fossé.|glaçée|c|${E}
3|Un *commerçant* s'installe près du château.|commercant|ç|${A}
3|Ce *commerce* est fermé.|commerçe|c|${E}
3|Une voix *menaçante* résonne.|menacante|ç|${A}
3|Une *menace* pèse sur le château.|menaçe|c|${E}
3|Les gardes se *remplaçaient* chaque nuit.|remplacaient|ç|${V}
3|Les gardes se *remplacent* chaque nuit.|remplaçent|c|${E}
3|Il *exerçait* le métier de maçon.|exercait|ç|${V}
3|Nous *exercions* notre mémoire.|exerçions|c|${E}
3|Il a *aperçu* une ombre.|apercu|ç|${V}
3|C'est *difficile* de monter là-haut.|diffiçile|c|${E}
3|Les *Français* visitent leurs châteaux.|Francais|ç|${A}
3|La *France* possède de beaux châteaux.|Françe|c|${E}
3|Une voix *perçante* s'élève.|percante|ç|${A}
3|La lame va *percer* le tissu.|perçer|c|${E}
3|Nous nous *efforçons* de réussir.|efforcons|ç|${V}
3|Il faut de la *patience* pour tout visiter.|patiençe|c|${E}
3|Ne fais pas de *façons*.|facons|ç|${A}
3|Le *docteur* arrive au château.|doçteur|c|${K}
3|Le mur *grinçait* sous le poids.|grincait|ç|${V}
3|Les *merciers* vendent du fil.|merçiers|c|${E}
3|Il le *soupçonne* d'avoir menti.|soupconne|ç|${A}
3|La *cérémonie* dure trois heures.|çérémonie|c|${E}
3|Des arbres nous *forçaient* à ralentir.|forcaient|ç|${V}
3|Ils se *forcent* à sourire.|forçent|c|${E}
3|Un *tronçon* de la route est fermé.|troncon|ç|${A}
3|Un *électricien* répare la lampe.|électriçien|c|${E}
` });
export const { id, all, random, model } = G;
