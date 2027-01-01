// Semaine 1 — Le pluriel des noms (1) : 120 exercices, 40 par couleur (à valider).
// Aucun nom en -al, -ail, -au, -eau, -eu, -ou : ces pluriels sont appris aux semaines 13 et 14.
import { lire, g, saisie, choix, faute, pick } from './outils.js';
export const id = '01';

// niveau | singulier | déterminant pluriel | pluriel
const PLURIEL = lire(`
1|un arbre|des|arbres
1|une fleur|des|fleurs
1|le livre|les|livres
1|une porte|des|portes
1|un sommet|des|sommets
1|une lampe|deux|lampes
1|le chien|les|chiens
1|un ballon|trois|ballons
1|une étoile|des|étoiles
1|la fenêtre|les|fenêtres
1|un crayon|quatre|crayons
1|une heure|deux|heures
1|un ami|des|amis
1|la chanson|les|chansons
1|un avion|des|avions
1|une route|des|routes
2|un pays|des|pays
2|une souris|deux|souris
2|un nez|des|nez
2|un prix|plusieurs|prix
2|une voix|des|voix
2|un bras|les|bras
2|une noix|quelques|noix
2|un tapis|deux|tapis
2|un visiteur|plusieurs|visiteurs
2|une tonne|quelques|tonnes
2|un mois|douze|mois
2|une croix|des|croix
2|cette nuit|ces|nuits
2|mon voisin|mes|voisins
`);
// niveau | nom au pluriel | déterminant singulier | singulier
const SINGULIER = lire(`
3|plusieurs pays|un|pays
3|des repas|un|repas
3|quelques visites|une|visite
3|des autobus|un|autobus
3|les perdrix|une|perdrix
3|des monuments|un|monument
3|des gaz|un|gaz
3|mille mercis|un|merci
`);
// niveau | phrase avec *forme juste* | indice | autres formes (séparées par ;)
const CHOIX = lire(`
1|J'ai cueilli des *fleurs* dans le pré.|des|fleur;fleure
1|Mon frère a perdu un *gant* rouge.|un|gants;gante
1|Les *voitures* roulent lentement.|les|voiture;voitur
1|Ma tante a trois *chats* gris.|trois|chat;chate
1|La maîtresse ouvre la *fenêtre*.|la|fenêtres;fenêtr
1|Nous avons planté dix *arbres*.|dix|arbre;arbr
1|Il range ses *crayons* dans la trousse.|ses|crayon;crayont
1|Je bois un *verre* de lait.|un|verres;verr
1|Les *enfants* jouent dehors.|les|enfant;enfent
1|Une *lampe* éclaire la chambre.|une|lampes;lamp
1|Mes *cousines* arrivent demain.|mes|cousine;cousin
1|Ces *montagnes* sont très hautes.|ces|montagne;montagn
2|Chaque *soir*, la tour s'illumine.|chaque|soirs;soire
2|Plusieurs *visiteurs* attendent au guichet.|plusieurs|visiteur;visiteures
2|Quelques *ampoules* sont cassées.|quelques|ampoule;ampoulles
2|Elle a visité deux *pays* cet été.|deux|pay;payss
2|Chaque *matin*, le gardien ouvre la grille.|chaque|matins;matint
2|Le chat a attrapé deux *souris*.|deux|souri;souriss
2|Plusieurs *mois* ont passé.|plusieurs|moi;moiss
2|Il a gagné trois *prix* au concours.|trois|pri;prixs
2|Quelques *minutes* plus tard, le train part.|quelques|minute;minuttes
2|Chaque *élève* prend son cahier.|chaque|élèves;élèv
2|Les ouvriers montent plusieurs *échelles*.|plusieurs|échelle;échel
2|Nous mangeons des *noix* et du fromage.|des|noi;noixs
2|Cette *année*, nous irons à Paris.|cette|années;anné
2|Le clown a deux grands *nez* rouges.|deux|né;nezs
3|Des milliers de *lampes* brillent dans la nuit.|des milliers de|lampe;lamps
3|Beaucoup de *touristes* prennent des photos.|beaucoup de|touriste;tourist
3|Une dizaine d'*ouvriers* travaillent sur le toit.|une dizaine d'|ouvrier;ouvriés
3|Il ne reste aucune *place* dans l'ascenseur.|aucune|places;plasse
3|Un groupe de *promeneurs* traverse le pont.|un groupe de|promeneur;promeneures
3|Chaque *pays* a son drapeau.|chaque|pay;payss
3|Tant de *marches* fatiguent les visiteurs.|tant de|marche;march
3|Le guide n'a pas une *minute* à perdre.|une|minutes;minut
3|Peu de *monuments* sont aussi hauts.|peu de|monument;monumants
3|Une centaine de *personnes* font la queue.|une centaine de|personne;persones
3|Des tonnes de *peinture* protègent le métal.|la peinture ne se compte pas|peintures;pinture
3|Une vingtaine de *marches* mènent à la porte.|une vingtaine de|marche;marchs
3|Leurs trois *fils* habitent à Lyon.|trois|fil;filss
`).filter((l) => l[3] !== 'x');
// niveau | phrase avec *juste>faux* (une ou deux fautes) | explication
const FAUTES = lire(`
1|Le jardinier arrose les *plantes>plante*.|« Les » annonce un pluriel : les plantes.
1|Papa achète des *tomates>tomate* au marché.|« Des » annonce un pluriel : des tomates.
1|Il y a deux *ponts>pont* sur la rivière.|Deux, c'est plus d'un : deux ponts.
1|Ma *sœur>sœurs* chante très bien.|« Ma » annonce un singulier : ma sœur.
1|Tes *lunettes>lunette* sont sur la table.|« Tes » annonce un pluriel : tes lunettes.
1|Le facteur apporte trois *lettres>lettre*.|Trois, c'est plus d'un : trois lettres.
1|Cette *histoire>histoires* est amusante.|« Cette » annonce un singulier : cette histoire.
1|Les *vagues>vague* frappent la plage.|« Les » annonce un pluriel : les vagues.
1|Mon oncle répare sa *moto>motos*.|« Sa » annonce un singulier : sa moto.
1|Six *canards>canard* nagent sur le lac.|Six, c'est plus d'un : six canards.
1|Nous cherchons des *coquillages>coquillage*.|« Des » annonce un pluriel : des coquillages.
1|La *lune>lunes* brille dans le ciel.|« La » annonce un singulier : la lune.
2|Plusieurs *bougies>bougie* éclairent la pièce.|« Plusieurs » annonce un pluriel : plusieurs bougies.
2|Chaque *joueur>joueurs* lance le dé.|« Chaque » est suivi du singulier : chaque joueur.
2|Il a visité quatre *pays>pay* différents.|« Pays » finit toujours par s.
2|Quelques *nuages>nuage* cachent le soleil.|« Quelques » annonce un pluriel : quelques nuages.
2|Les deux *souris>souri* mangent du pain.|« Souris » finit toujours par s.
2|Chaque *semaine>semaines*, nous allons à la piscine.|« Chaque » est suivi du singulier : chaque semaine.
2|Les chanteurs ont de belles *voix>voi*.|« Voix » finit toujours par x.
2|Il a cassé plusieurs *assiettes>assiette*.|« Plusieurs » annonce un pluriel : plusieurs assiettes.
2|Nos *valises>valise* sont prêtes.|« Nos » annonce un pluriel : nos valises.
2|Dans un *mois>moi*, ce sera l'été.|« Mois » finit toujours par s, même au singulier.
2|Chaque *étage>étages* a son ascenseur.|« Chaque » est suivi du singulier : chaque étage.
2|Il ouvre les *bras>bra* pour nous accueillir.|« Bras » finit toujours par s.
3|Les *marins>marin* ont vu plusieurs *îles>île* au loin.|Les marins, plusieurs îles : deux pluriels.
3|Chaque *année>années*, des *milliers>millier* de gens montent au sommet.|« Chaque » veut le singulier ; « des » veut le pluriel.
3|Deux *ouvriers>ouvrier* portent une longue *poutre>poutres*.|Deux ouvriers (pluriel), une poutre (singulier).
3|Quelques *visiteurs>visiteur* prennent des *photos>photo*.|« Quelques » et « des » annoncent un pluriel.
3|La *ville>villes* accueille beaucoup de *touristes>touriste*.|La ville (singulier), beaucoup de touristes (pluriel).
3|Des centaines d'*étoiles>étoile* brillent chaque *nuit>nuits*.|Des centaines d'étoiles (pluriel), chaque nuit (singulier).
3|Plusieurs *écoles>école* ont reçu un *prix>pri*.|Plusieurs écoles (pluriel) ; « prix » finit toujours par x.
3|Mes *amies>amie* ont mangé trois *noix>noi*.|Mes amies (pluriel) ; « noix » finit toujours par x.
3|Le guide montre la *tour>tours* à une vingtaine d'*élèves>élève*.|La tour (singulier), une vingtaine d'élèves (pluriel).
3|Chaque *tapis>tapi* a coûté cent *euros>euro*.|« Tapis » finit toujours par s ; cent euros (pluriel).
3|Aucun *passager>passagers* n'a vu les deux *phares>phare*.|« Aucun » veut le singulier ; deux phares (pluriel).
3|Les *poutres>poutre* de fer pèsent plusieurs *tonnes>tonne*.|Les poutres, plusieurs tonnes : deux pluriels.
3|Ce *monument>monuments* a trois *étages>étage*.|Ce monument (singulier), trois étages (pluriel).
3|Des *milliers>millier* de *lumières>lumière* s'allument.|Des milliers de lumières : deux pluriels.
3|Chaque *hiver>hivers*, les *nuits>nuit* sont longues.|Chaque hiver (singulier), les nuits (pluriel).
3|La *peinture>peintures* protège les *murs>mur*.|La peinture (singulier), les murs (pluriel).
3|Des tonnes de *sable>sables* recouvrent les *plages>plage*.|Le sable ne se compte pas (singulier), les plages (pluriel).
3|Aucune *étoile>étoiles* ne brille entre les *nuages>nuage*.|« Aucune » veut le singulier ; « les » annonce un pluriel.
3|Cinq *chevreuils>chevreuil* traversent la *forêt>forêts*.|Cinq chevreuils (pluriel), la forêt (singulier).
`).filter((l) => l[2] !== 'x');

const SING = new Set(['un', 'une', 'le', 'la', 'ce', 'cette', 'chaque', 'aucune', 'aucun']);
const fixe = (m) => /[sxz]$/.test(m);
const estPluriel = (ind) => !SING.has(ind.split(' ').pop()) && !/ne se compte pas/.test(ind);
const etapes = (nom, det, forme, pl, inv) => [
  `<b>Je repère le nom :</b> ${g(nom)}.`,
  `<b>Je lis ce qui est devant :</b> ${/compte/.test(det) ? det : g(det)} → ${pl ? 'pluriel' : 'singulier'}.`,
  `<b>Je choisis la fin :</b> ${inv ? `le nom finit déjà par ${forme.slice(-1)}, il ne change pas` : pl ? "j'ajoute un s" : 'pas de s'} → <b>${forme}</b>.`,
  '<b>Je relis tout le groupe</b> pour vérifier.',
];
const ecrire = ([lv, sg, det, pl], i) => { const nom = sg.split(' ')[1], inv = nom === pl; return saisie({ notion: id, level: Number(lv), key: `01|pluriel|${i}`, instr: 'Écris le nom au pluriel.', q: `${sg} → ${det} <span class="blank"></span>`, qPlain: `${sg} → ${det} …`, answer: pl, okWords: [det], hint: inv ? `Regarde la dernière lettre de ${g(nom)}.` : `${g(det)} : il y en a combien ?`,
  traps: inv ? [{ f: `${pl}s`, msg: `${g(nom)} finit déjà par ${pl.slice(-1)} : il ne change pas.` }, { f: pl.slice(0, -1), msg: `${g(nom)} garde sa dernière lettre.` }] : [{ f: nom, msg: `Il y en a plus d'un : il manque la marque du pluriel.` }, { f: `${nom}x`, msg: 'La marque du pluriel est ici un s.' }], solution: etapes(nom, det, pl, true, inv) }); };
const retour = ([lv, pl, det, sg], i) => { const nom = pl.split(' ').pop(), inv = nom === sg; return saisie({ notion: id, level: Number(lv), key: `01|singulier|${i}`, instr: 'Écris le nom au singulier.', q: `${pl} → ${det} <span class="blank"></span>`, qPlain: `${pl} → ${det} …`, answer: sg, okWords: [det], hint: 'Le s est-il la marque du pluriel, ou fait-il partie du mot ?',
  traps: inv ? [{ f: sg.slice(0, -1), msg: `Le ${sg.slice(-1)} fait partie du mot : ${det} ${sg}.` }] : [{ f: nom, msg: `Au singulier, j'enlève la marque du pluriel.` }], solution: etapes(nom, det, sg, false, inv) }); };
const choisir = ([lv, ph, ind, autres], i, rng) => { const ok = ph.match(/\*([^*]+)\*/)[1], pl = estPluriel(ind), inv = fixe(ok) && !/^(fleurs|chats|crayons)$/.test(ok) && autres.includes(`${ok}s`), nom = ok;
  const pourquoi = (f) => (inv ? `${g(ok)} s'écrit toujours avec ${ok.slice(-1)} à la fin.` : [ok.replace(/s$/, ''), `${ok}s`].includes(f) ? (pl ? `${g(ind)} annonce plus d'un : il faut la marque du pluriel.` : /compte/.test(ind) ? 'Ici, la peinture ne se compte pas : singulier.' : `${g(ind)} annonce un singulier.`) : "Ce mot n'est pas bien écrit.");
  return choix({ notion: id, level: Number(lv), key: `01|choix|${i}`, instr: 'Quelle forme convient ?', hint: 'Regarde les mots placés devant le nom.', solution: etapes(nom, ind, ok, pl, inv) }, ph, autres.split(';').map((f) => [f, pourquoi(f)]), rng); };
const chercher = ([lv, ph, why], i) => { const n = (ph.match(/\*/g) || []).length / 2; return faute({ notion: id, level: Number(lv), key: `01|faute|${i}`, instr: n > 1 ? 'Trouve les deux noms mal écrits.' : 'Trouve le nom mal écrit.', hint: 'Compare chaque nom avec son déterminant.', solution: ['<b>Je repère les noms.</b>', '<b>Je lis les déterminants :</b> singulier ou pluriel ?', `<b>Je corrige :</b> ${why}`, '<b>Je relis toute la phrase.</b>'] }, ph); };
const TOUS = [...PLURIEL.map((l, i) => [Number(l[0]), 'p', () => ecrire(l, i)]), ...SINGULIER.map((l, i) => [3, 's', () => retour(l, i)]), ...CHOIX.map((l, i) => [Number(l[0]), 'c', (r) => choisir(l, i, r)]), ...FAUTES.map((l, i) => [Number(l[0]), 'f', () => chercher(l, i)])];
export const all = () => TOUS.map(([, , f]) => f(Math.random));
export const compte = () => [1, 2, 3].map((n) => TOUS.filter(([l]) => l === n).length);
export const random = (level, rng) => pick(rng, TOUS.filter(([l]) => l === level))[2](rng);
export const model = () => ecrire(["1", "une ampoule", "plusieurs", "ampoules"], "modele");
