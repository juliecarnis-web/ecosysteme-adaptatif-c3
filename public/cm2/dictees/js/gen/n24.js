// Semaine 24 — L'accord du participe passé : 120 phrases, 40 par couleur (à valider au fil de l'usage).
// Pas de COD placé avant le verbe (les pommes que j'ai mangées) : ce cas n'est pas proposé aux élèves.
import { transformer } from './fabrique.js';
const N = { ms: 'masculin singulier', fs: 'féminin singulier', mp: 'masculin pluriel', fp: 'féminin pluriel' };
const B = `
1|La statue est *cassée*.|casser|fs|la statue
1|Les portes sont *fermées*.|fermer|fp|les portes
1|Le mur est *peint*.|peindre|ms|le mur
1|Les enfants sont *partis*.|partir|mp|les enfants
1|Elle a *mangé* une pomme.|manger|a|elle
1|La lettre est *arrivée*.|arriver|fs|la lettre
1|Les bateaux sont *réparés*.|réparer|mp|les bateaux
1|Ma sœur est *tombée*.|tomber|fs|ma sœur
1|Les filles ont *chanté*.|chanter|a|les filles
1|Une jupe *déchirée*.|déchirer|fs|une jupe
1|Les fleurs sont *fanées*.|faner|fp|les fleurs
1|Mon père est *fatigué*.|fatiguer|ms|mon père
1|Des cheveux *coupés*.|couper|mp|des cheveux
1|La viande est *cuite*.|cuire|fs|la viande
1|Nous avons *gagné*.|gagner|a|nous
1|Les fenêtres sont *ouvertes*.|ouvrir|fp|les fenêtres
1|Le lit est *défait*.|défaire|ms|le lit
1|Des murs *abîmés*.|abîmer|mp|des murs
1|La neige est *tombée*.|tomber|fs|la neige
1|Ils ont *dansé*.|danser|a|ils
1|Une porte *fermée*.|fermer|fs|une porte
1|Les chiens sont *couchés*.|coucher|mp|les chiens
1|La table est *mise*.|mettre|fs|la table
1|Des pommes *pelées*.|peler|fp|des pommes
1|Elles ont *fini*.|finir|a|elles
1|Le verre est *rempli*.|remplir|ms|le verre
1|Les lampes sont *allumées*.|allumer|fp|les lampes
1|Une robe *brodée*.|broder|fs|une robe
1|Les invités sont *venus*.|venir|mp|les invités
1|La vache a *bu*.|boire|a|la vache
1|La maison est *vendue*.|vendre|fs|la maison
1|Des livres *rangés*.|ranger|mp|des livres
1|Mes sœurs sont *rentrées*.|rentrer|fp|mes sœurs
1|Le pain est *grillé*.|griller|ms|le pain
1|Les filles ont *joué*.|jouer|a|les filles
1|Une chambre *éclairée*.|éclairer|fs|une chambre
1|Les oiseaux sont *nourris*.|nourrir|mp|les oiseaux
1|Une histoire *inventée*.|inventer|fs|une histoire
1|Les tasses sont *lavées*.|laver|fp|les tasses
1|Les élèves ont *répondu*.|répondre|a|les élèves
2|La statue est *composée* de marbre.|composer|fs|la statue
2|Les ailes *déployées* impressionnent le public.|déployer|fp|les ailes
2|Un tissu *sculpté* recouvre le corps.|sculpter|ms|un tissu
2|La déesse est *poussée* par le vent.|pousser|fs|la déesse
2|Les Grecs ont *remporté* la bataille.|remporter|a|les Grecs
2|Cette victoire *remportée* en mer est célèbre.|remporter|fs|cette victoire
2|Les navires ennemis furent *coulés*.|couler|mp|les navires ennemis
2|La déesse a *déployé* ses ailes.|déployer|a|la déesse
2|Les pierres sont *taillées* à la main.|tailler|fp|les pierres
2|Le navire est *décoré* de boucliers.|décorer|ms|le navire
2|Les soldats, *blessés*, rentrent au port.|blesser|mp|les soldats
2|La tête de la statue est *perdue*.|perdre|fs|la tête
2|Les archéologues ont *retrouvé* une main.|retrouver|a|les archéologues
2|Une main *retrouvée* en 1950 est au musée.|retrouver|fs|une main
2|Les visiteurs sont *surpris* par sa taille.|surprendre|mp|les visiteurs
2|La statue fut *découverte* en 1863.|découvrir|fs|la statue
2|Les morceaux sont *assemblés* avec soin.|assembler|mp|les morceaux
2|Les élèves ont *admiré* la Victoire.|admirer|a|les élèves
2|Deux ailes *brisées* ont été réparées.|briser|fp|deux ailes
2|La proue est *taillée* dans un marbre gris.|tailler|fs|la proue
2|Le manteau semble *mouillé* par la mer.|mouiller|ms|le manteau
2|Les statues paraissent *endormies*.|endormir|fp|les statues
2|La foule a *applaudi* les vainqueurs.|applaudir|a|la foule
2|Des chants *composés* pour la fête résonnent.|composer|mp|des chants
2|L'île est *entourée* d'eau.|entourer|fs|l'île
2|Les marins ont *prié* la déesse.|prier|a|les marins
2|La salle, *repeinte*, accueille la statue.|repeindre|fs|la salle
2|Les escaliers sont *usés* par les pas.|user|mp|les escaliers
2|Une statue *cachée* attend sous la terre.|cacher|fs|une statue
2|Les ouvriers ont *soulevé* le bloc.|soulever|a|les ouvriers
2|Les voiles sont *gonflées* par le vent.|gonfler|fp|les voiles
2|Le port est *protégé* par un mur.|protéger|ms|le port
2|La flotte est *commandée* par un roi.|commander|fs|la flotte
2|Des vases *peints* racontent la bataille.|peindre|mp|des vases
2|Mes amies sont *montées* voir la statue.|monter|fp|mes amies
2|La déesse a *guidé* les marins.|guider|a|la déesse
2|Une lumière *tamisée* éclaire la salle.|tamiser|fs|une lumière
2|Les gardiens sont *assis* près de la porte.|asseoir|mp|les gardiens
2|Les portes du musée restent *fermées*.|fermer|fp|les portes
2|Les Grecs ont *offert* cette statue aux dieux.|offrir|a|les Grecs
3|*Taillée* dans le marbre, la statue résiste au temps.|tailler|fs|la statue
3|Les plis du manteau sont finement *sculptés*.|sculpter|mp|les plis
3|La statue, comme les vases, a été *restaurée*.|restaurer|fs|la statue
3|*Brisées* par un séisme, les ailes ont été réparées.|briser|fp|les ailes
3|Les archéologues de l'île ont *creusé* longtemps.|creuser|a|les archéologues
3|Les bras de la déesse n'ont jamais été *retrouvés*.|retrouver|mp|les bras
3|La proue et la statue sont *réunies* au musée.|réunir|fp|la proue et la statue
3|Le socle et le navire ont été *nettoyés*.|nettoyer|mp|le socle et le navire
3|Une reine et un roi sont *représentés* ici.|représenter|mp|une reine et un roi
3|Les visiteuses ont *photographié* chaque détail.|photographier|a|les visiteuses
3|*Fatiguées*, les deux amies s'assoient.|fatiguer|fp|les deux amies
3|*Posée* en haut de l'escalier, la Victoire domine la salle.|poser|fs|la Victoire
3|Les blocs, *numérotés*, sont rangés dans des caisses.|numéroter|mp|les blocs
3|La bataille que raconte ce livre est *oubliée*.|oublier|fs|la bataille
3|Sont *exposés* ici des vases très anciens.|exposer|mp|des vases
3|Les rames du navire ont *disparu*.|disparaître|a|les rames
3|Elles sont *revenues* éblouies de leur visite.|revenir|fp|elles
3|La visite des élèves est *terminée*.|terminer|fs|la visite
3|Les gardiens de la salle sont *partis*.|partir|mp|les gardiens
3|La déesse a *vaincu* la mer et le vent.|vaincre|a|la déesse
3|La tunique semble *collée* au corps.|coller|fs|la tunique
3|Ces œuvres, longtemps *ignorées*, sont enfin admirées.|ignorer|fp|ces œuvres
3|Des photos *prises* de nuit montrent les détails.|prendre|fp|des photos
3|Le public, *ébloui*, se tait.|éblouir|ms|le public
3|*Construits* en bois, ces navires étaient légers.|construire|mp|ces navires
3|Les sculpteurs grecs ont *créé* des merveilles.|créer|a|les sculpteurs
3|La main droite, *séparée* du corps, est dans une vitrine.|séparer|fs|la main droite
3|Les offrandes étaient *déposées* devant la déesse.|déposer|fp|les offrandes
3|Le marbre, *poli* avec soin, brille encore.|polir|ms|le marbre
3|Les historiennes ont *étudié* ce monument.|étudier|a|les historiennes
3|Nos amies, *perdues* dans le musée, nous appellent.|perdre|fp|nos amies
3|Sa robe et son manteau sont *plaqués* par le vent.|plaquer|mp|sa robe et son manteau
3|La copie est *placée* près de la fenêtre.|placer|fs|la copie
3|La statue et son socle ont *traversé* la mer en bateau.|traverser|a|la statue et son socle
3|Les noms des sculpteurs sont *inconnus*.|inconnaître|mp|les noms
3|Jamais une statue n'a été autant *copiée*.|copier|fs|une statue
3|*Assises* sur les marches, elles dessinent.|asseoir|fp|elles
3|Les vagues, *soulevées* par la tempête, grondent.|soulever|fp|les vagues
3|La reine aurait *commandé* cette statue.|commander|a|la reine
3|Tous les morceaux furent *envoyés* à Paris.|envoyer|mp|tous les morceaux
`.replace("3|Les noms des sculpteurs sont *inconnus*.|inconnaître|mp|les noms", "3|Les noms des sculpteurs sont *perdus*.|perdre|mp|les noms");
/** Les quatre formes, à partir de celle qui est écrite. */
export const formes = (w, gn) => { const x = w.toLowerCase(); let m = gn === 'fp' ? x.slice(0, -2) : gn === 'fs' ? x.slice(0, -1) : gn === 'mp' && !/(assis|surpris|pris|mis)$/.test(x) ? x.slice(0, -1) : x; return { ms: m, fs: `${m}e`, mp: /s$/.test(m) ? m : `${m}s`, fp: `${m}es` }; };
const banque = B.trim().split('\n').map((l) => {
  const [n, ph, inf, gn, nom] = l.split('|'), w = ph.match(/\*([^*]+)\*/)[1], F = formes(w, gn === 'a' ? 'ms' : gn), nb = { ms: ['fs', 'mp'], fs: ['ms', 'fp'], mp: ['ms', 'fp'], fp: ['fs', 'mp'], a: /^(les|ils|elles|nous)/.test(nom) ? ['mp', 'fp'] : ['fs', 'fp'] }[gn];
  const faux = [...new Set([...nb, 'fs', 'fp', 'ms'].map((x) => F[x]))].filter((x) => x !== w.toLowerCase()).slice(0, 2);
  const why = gn === 'a' ? `avec l’auxiliaire avoir, le participe passé ne s’accorde pas avec le sujet (« ${nom} »).` : `il s’accorde avec « ${nom} » : ${N[gn]}.`;
  return [n, ph, inf, faux.join(','), why].join('|');
}).join('\n');
const G = transformer('24', { consigne: 'Écris le participe passé du verbe entre parenthèses.', quoi: 'verbe à l’infinitif', but: 'participe passé, bien accordé,', erreur: 'Trouve le participe passé mal accordé.', methode: 'Avec être, ou sans auxiliaire : j’accorde avec le nom. Avec avoir : pas d’accord avec le sujet.', banque,
  etapes: (w, why, inf) => [`<b>Je cherche l'auxiliaire</b> : être, avoir, ou aucun ?`, '<b>Je cherche le nom</b> : qui est-ce qui est… ?', `<b>J'écris</b> <b>${w}</b> (« ${inf} ») : ${why}`, '<b>Je relis</b> et je vérifie le genre et le nombre.'] });
export const { id, all, random, model } = G;
