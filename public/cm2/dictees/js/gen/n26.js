// Semaine 26 — L'accord du verbe, cas particuliers : 120 phrases au présent, 40 par couleur (à valider au fil de l'usage).
// Cas : sujet simple, plusieurs sujets, sujet éloigné, sujet après le verbe, « qui », « les » ou « nous » devant le verbe, « on », « tout le monde ».
import { transformer } from './fabrique.js';
const C = { s: (x) => `le sujet est « ${x} ».`, 2: (x) => `il y a plusieurs sujets (« ${x} ») : le verbe est au pluriel.`, e: (x) => `le sujet est « ${x} », même s’il est loin du verbe.`, a: (x) => `le sujet est après le verbe : « ${x} ».`, q: (x) => `« qui » remplace « ${x} » : le verbe s’accorde avec ce mot.`, p: (x) => `le petit mot devant le verbe n’est pas le sujet ; le sujet est « ${x} ».`, o: (x) => `« ${x} » est toujours suivi du singulier.` };
const B = `
1|Les filles *dansent*.|danser|danse,danses|s les filles
1|Le chat *dort*.|dormir|dors,dorment|s le chat
1|Paul et Léa *jouent*.|jouer|joue,joues|2 Paul et Léa
1|On *chante* ensemble.|chanter|chantent,chantes|o on
1|Les statues *brillent*.|briller|brille,brilles|s les statues
1|Ma sœur *aime* le rouge.|aimer|aimes,aiment|s ma sœur
1|Tu *manges* vite.|manger|mange,mangent|s tu
1|Mes amis *arrivent*.|arriver|arrive,arrives|s mes amis
1|Tout le monde *rit*.|rire|rient,ris|o tout le monde
1|Le roi et la reine *parlent*.|parler|parle,parles|2 le roi et la reine
1|Elles *courent* vite.|courir|court,cours|s elles
1|Nous *dessinons* une fleur.|dessiner|dessinent,dessinez|s nous
1|Les enfants *peignent*.|peindre|peint,peins|s les enfants
1|Vous *chantez* bien.|chanter|chantent,chante|s vous
1|La foule *applaudit*.|applaudir|applaudissent,applaudis|s la foule
1|Ses mains *tremblent*.|trembler|tremble,trembles|s ses mains
1|Chacun *écoute*.|écouter|écoutent,écoutes|o chacun
1|Les oiseaux *volent*.|voler|vole,voles|s les oiseaux
1|Mon père *cuisine*.|cuisiner|cuisines,cuisinent|s mon père
1|Hugo et toi *partez*.|partir|partent,part|2 Hugo et toi
1|Des femmes *dansent*.|danser|danse,danses|s des femmes
1|Le ballon *roule*.|rouler|roules,roulent|s le ballon
1|Les couleurs *changent*.|changer|change,changes|s les couleurs
1|Toi et moi *jouons*.|jouer|joue,jouent|2 toi et moi
1|La statue *tourne*.|tourner|tournes,tournent|s la statue
1|Les gens *regardent*.|regarder|regarde,regardes|s les gens
1|On *prend* le train.|prendre|prennent,prends|o on
1|Mes cousins *viennent*.|venir|vient,viens|s mes cousins
1|Le chien et le chat *dorment*.|dormir|dort,dors|2 le chien et le chat
1|Je *colle* l'affiche.|coller|colles,collent|s je
1|Les voisins *sortent*.|sortir|sort,sors|s les voisins
1|Une artiste *peint*.|peindre|peins,peignent|s une artiste
1|Personne ne *bouge*.|bouger|bougent,bouges|o personne
1|Les musées *ouvrent*.|ouvrir|ouvre,ouvres|s les musées
1|Tu *peins* un arbre.|peindre|peint,peignent|s tu
1|Les fleurs *poussent*.|pousser|pousse,pousses|s les fleurs
1|Ma tante *sculpte*.|sculpter|sculptes,sculptent|s ma tante
1|Léa, Tom et Inès *rient*.|rire|rit,ris|2 Léa, Tom et Inès
1|Ils *finissent* tard.|finir|finit,finis|s ils
1|La mer *monte*.|monter|montes,montent|s la mer
2|Les statues de l'artiste *dansent*.|danser|danse,danses|e les statues
2|La couleur des robes *attire* le regard.|attirer|attirent,attires|e la couleur
2|Dans le jardin *tournent* trois statues.|tourner|tourne,tournes|a trois statues
2|Les femmes qui *dansent* sont joyeuses.|danser|danse,danses|q les femmes
2|Je les *regarde* souvent.|regarder|regardent,regardes|p je
2|Le ventre et le corps *tournent* ensemble.|tourner|tourne,tournes|2 le ventre et le corps
2|La statue qui *brille* est en or.|briller|brillent,brilles|q la statue
2|Les critiques du journal *détestent* cette œuvre.|détester|déteste,détestes|e les critiques
2|Elle nous *montre* ses sculptures.|montrer|montrons,montrent|p elle
2|Sur la place *danse* une géante.|danser|dansent,danses|a une géante
2|Tout le monde *admire* ses formes.|admirer|admirent,admires|o tout le monde
2|Les visiteurs la *prennent* en photo.|prendre|prend,prends|p les visiteurs
2|Le musée des enfants *ferme* à midi.|fermer|ferment,fermes|e le musée
2|Ce sont des œuvres qui *résistent* au temps.|résister|résiste,résistes|q des œuvres
2|Niki et son mari *inventent* une fontaine.|inventer|invente,inventes|2 Niki et son mari
2|Au loin *arrivent* les visiteurs.|arriver|arrive,arrives|a les visiteurs
2|Il vous *parle* de son travail.|parler|parlez,parlent|p il
2|Les couleurs de la robe *changent*.|changer|change,changes|e les couleurs
2|Chacun *donne* son avis.|donner|donnent,donnes|o chacun
2|La dame aux bras levés *danse*.|danser|dansent,danses|e la dame
2|Ses sœurs et elle *peignent* la statue.|peindre|peint,peins|2 ses sœurs et elle
2|L'artiste les *installe* dehors.|installer|installent,installes|p l'artiste
2|Derrière le mur *jouent* deux enfants.|jouer|joue,joues|a deux enfants
2|Toi qui *aimes* l'art, viens.|aimer|aime,aiment|q toi
2|Les amies de Zoé *chantent* fort.|chanter|chante,chantes|e les amies
2|Le public nous *applaudit*.|applaudir|applaudissons,applaudissent|p le public
2|Ici *vivent* des artistes.|vivre|vit,vis|a des artistes
2|La sculpture et la peinture *plaisent* à Hugo.|plaire|plaît,plais|2 la sculpture et la peinture
2|On les *voit* de loin.|voir|voient,vois|p on
2|La force des femmes *inspire* l'artiste.|inspirer|inspirent,inspires|e la force
2|Les enfants qui *jouent* ici sont sages.|jouer|joue,joues|q les enfants
2|Personne ne les *comprend*.|comprendre|comprennent,comprends|p personne
2|Que *pensent* les passants ?|penser|pense,penses|a les passants
2|Le bruit des voitures *gêne* l'artiste.|gêner|gênent,gênes|e le bruit
2|Mon frère et moi *visitons* le musée.|visiter|visite,visitent|2 mon frère et moi
2|Une foule de gens *attend*.|attendre|attendent,attends|e une foule
2|C'est une femme qui *ose* tout.|oser|osent,oses|q une femme
2|Tes parents te *cherchent*.|chercher|cherche,cherches|p tes parents
2|Où *vont* ces trois statues ?|aller|va,vas|a ces trois statues
2|Les bras de la danseuse *touchent* le ciel.|toucher|touche,touches|e les bras
3|Les statues que l'artiste peint *dansent*.|danser|danse,danses|e les statues
3|L'artiste, avec ses amis, *installe* la fontaine.|installer|installent,installes|e l'artiste
3|Ses couleurs vives, il les *choisit* avec soin.|choisir|choisissent,choisis|p il
3|Dans ces formes rondes *dort* un message.|dormir|dorment,dors|a un message
3|C'est moi qui *peins* cette statue.|peindre|peint,peignent|q moi
3|Les critiques, parfois, les *piétinent*.|piétiner|piétine,piétines|p les critiques
3|Le regard des passants la *dérange*.|déranger|dérangent,déranges|e le regard
3|Ni le froid ni la pluie ne les *abîment*.|abîmer|abîme,abîmes|2 le froid, la pluie
3|Autour de la fontaine *courent* des enfants joyeux.|courir|court,cours|a des enfants joyeux
3|Le groupe de danseuses *avance* lentement.|avancer|avancent,avances|e le groupe
3|Vous qui *connaissez* l'artiste, parlez-nous d'elle.|connaître|connaissent,connaît|q vous
3|Ces femmes, le sculpteur les *imagine* géantes.|imaginer|imaginent,imagines|p le sculpteur
3|La plus grande des statues *pèse* une tonne.|peser|pèsent,pèses|e la plus grande
3|Son travail et sa vie *inspirent* les jeunes.|inspirer|inspire,inspires|2 son travail et sa vie
3|La colère des critiques la *laisse* indifférente.|laisser|laissent,laisses|e la colère
3|Comme *tournent* vite ces danseuses !|tourner|tourne,tournes|a ces danseuses
3|Les femmes dont parle ce livre *résistent*.|résister|résiste,résistes|e les femmes
3|Je vous les *montre* demain.|montrer|montrez,montres|p je
3|Les robes de la statue, sous le soleil, *brillent*.|briller|brille,brilles|e les robes
3|C'est nous qui *gagnons* !|gagner|gagne,gagnent|q nous
3|Devant les Trois Grâces *passe* un vieil homme.|passer|passent,passes|a un vieil homme
3|Le ventre de ces géantes *fascine* le public.|fasciner|fascinent,fascines|e le ventre
3|Mes sœurs, l'artiste les *connaît* bien.|connaître|connaissent,connais|p l'artiste
3|Rire, danser et peindre *remplissent* sa vie.|remplir|remplit,remplis|2 rire, danser et peindre
3|La boîte de crayons *appartient* à Niki.|appartenir|appartiennent,appartiens|e la boîte
3|Ils le *savent* depuis longtemps.|savoir|sait,sais|p ils
3|À quoi *servent* ces grosses boules ?|servir|sert,sers|a ces grosses boules
3|Aucun des visiteurs ne *part*.|partir|partent,pars|e aucun
3|Ceux qui *aiment* l'art reviendront.|aimer|aime,aimes|q ceux
3|Ses amis lui *offrent* des pinceaux.|offrir|offre,offres|p ses amis
3|L'odeur des peintures *emplit* l'atelier.|emplir|emplissent,emplis|e l'odeur
3|Chacune de ces formes *raconte* une histoire.|raconter|racontent,racontes|e chacune
3|Là-haut *flottent* des drapeaux de toutes les couleurs.|flotter|flotte,flottes|a des drapeaux
3|Les mains de la géante nous *protègent*.|protéger|protégeons,protège|p les mains de la géante
3|La femme importante que montrent ces statues *résiste*.|résister|résistent,résistes|e la femme importante
3|Ni Paul ni Léa ne *veulent* partir.|vouloir|veut,veux|2 Paul, Léa
3|Cette œuvre, que tous admirent, *coûte* cher.|coûter|coûtent,coûtes|e cette œuvre
3|Les enfants, tu les *emmènes* au musée.|emmener|emmènent,emmène|p tu
3|Sous la pluie *dansent* encore les Trois Grâces.|danser|danse,danses|a les Trois Grâces
3|Tout le monde, même les critiques, *applaudit*.|applaudir|applaudissent,applaudis|o tout le monde
`;
const banque = B.trim().split('\n').map((l) => { const [n, ph, inf, faux, c] = l.split('|'); return [n, ph, inf, faux, C[c[0]](c.slice(2))].join('|'); }).join('\n');
const G = transformer('26', { consigne: 'Écris au présent le verbe entre parenthèses.', quoi: 'verbe à l’infinitif', but: 'présent, bien accordé,', erreur: 'Trouve le verbe mal accordé.', methode: 'Cherche le sujet : « Qui est-ce qui… ? » Il peut être loin, ou après le verbe.', banque,
  etapes: (w, why, inf) => [`<b>Je repère le verbe</b> : ${inf}.`, '<b>Je cherche son sujet</b> : « Qui est-ce qui… ? »', `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis</b> le sujet et le verbe ensemble, sans ce qui les sépare.'] });
export const { id, all, random, model } = G;
