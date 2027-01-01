// Semaine 21 — Les accents é, è, ê : 120 mots en contexte, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const A = 'j’entends « é », comme dans « café » : accent aigu.', G = 'j’entends « è », comme dans « mère », et la syllabe qui suit contient un e muet : accent grave.', C = 'l’accent circonflexe s’apprend : je retiens le mot.', S = 'les mots qui finissent par le son « è » suivi d’un s prennent un accent grave.', V = 'le verbe change : è devant un e muet.';
const G21 = lettres('21', { question: 'Écris la lettre qui manque : é, è ou ê.', methode: ['est-ce que j’entends « é » ou « è » ?', '« é » fermé → accent aigu. « è » ouvert → accent grave, ou circonflexe dans les mots à retenir.'],
  banque: `
1|Le *bébé* dort.|bébè|é|${A}
1|Ma *mère* arrive.|mére|è|${G}
1|J'ai mal à la *tête*.|tète|ê|${C}
1|Un *café* noir.|cafè|é|${A}
1|Mon *père* rit.|pére|è|${G}
1|La *fête* commence.|fète|ê|${C}
1|L'*école* est fermée.|ècole|é|${A}
1|La *rivière* coule.|riviére|è|${G}
1|La *forêt* est sombre.|forèt|ê|${C}
1|Un *éléphant* barrit.|élèphant|é|${A}
1|Mon *frère* court.|frére|è|${G}
1|Il va à la *pêche*.|pèche|ê|${C}
1|Le *cinéma* est plein.|cinèma|é|${A}
1|Une *règle* en bois.|régle|è|${G}
1|Ouvre la *fenêtre*.|fenètre|ê|${C}
1|Le *vélo* est neuf.|vèlo|é|${A}
1|Un *élève* lit.|éléve|è|${G}
1|Un *rêve* étrange.|rève|ê|${C}
1|Une *étoile* brille.|ètoile|é|${A}
1|La *crème* est froide.|créme|è|${G}
1|Une *bête* sauvage.|bète|ê|${C}
1|Il est *fatigué*.|fatiguè|é|${A}
1|La *chèvre* broute.|chévre|è|${G}
1|Un *chêne* immense.|chène|ê|${C}
1|La *télé* est cassée.|télè|é|${A}
1|Un *poème* court.|poéme|è|${G}
1|La *guêpe* pique.|guèpe|ê|${C}
1|Une *idée* folle.|idèe|é|${A}
1|La *sorcière* vole.|sorciére|è|${G}
1|Les *arêtes* du poisson.|arètes|ê|${C}
1|Le *marché* est ouvert.|marchè|é|${A}
1|Il y a de la *poussière*.|poussiére|è|${G}
1|Il est *prêt* à partir.|prèt|ê|${C}
1|Un *métier* utile.|mètier|é|${A}
1|La *lumière* s'éteint.|lumiére|è|${G}
1|C'est le *même* pull.|mème|ê|${C}
1|Un *héros* courageux.|hèros|é|${A}
1|Le *zèbre* galope.|zébre|è|${G}
1|Une *crêpe* au sucre.|crèpe|ê|${C}
1|Le *désert* est vaste.|dèsert|é|${A}
2|La vague s'*élève* au-dessus des bateaux.|éléve|è|${V}
2|La *tempête* approche.|tempète|ê|${C}
2|Ce *célèbre* tableau vient du Japon.|célébre|è|${G}
2|Le volcan est *sacré*.|sacrè|é|${A}
2|La *colère* de la mer fait peur.|colére|è|${G}
2|Le bateau de *pêche* rentre au port.|pèche|ê|${C}
2|Il avance *malgré* le vent.|malgrè|é|${A}
2|La Terre est une *planète*.|planéte|è|${G}
2|Il faut *arrêter* le moteur.|arrèter|ê|${C}
2|L'*écume* blanche couvre la mer.|ècume|é|${A}
2|Cette montagne est un *emblème* du pays.|embléme|è|${G}
2|Il porte un *vêtement* chaud.|vètement|ê|${C}
2|La *moitié* des marins dort.|moitiè|é|${A}
2|*Derrière* la vague, on voit le mont.|Derriére|è|${G}
2|L'*ancêtre* du marin était pirate.|ancètre|ê|${C}
2|Il est *considéré* comme un grand artiste.|considérè|é|${A}
2|Un *mètre* sépare les deux bateaux.|métre|è|${G}
2|Une *enquête* est ouverte.|enquète|ê|${C}
2|La *réalité* est différente.|rèalité|é|${A}
2|Un *modèle* réduit du bateau.|modéle|è|${G}
2|L'*intérêt* du tableau est grand.|intérèt|ê|${C}
2|Une *cérémonie* a lieu au temple.|cèrémonie|é|${A}
2|La *dernière* barque disparaît.|derniére|è|${G}
2|La *bêtise* l'agace.|bètise|ê|${C}
2|La *géométrie* du dessin étonne.|gèométrie|é|${A}
2|Le *siècle* dernier.|siécle|è|${G}
2|La *grêle* frappe le pont.|grèle|ê|${C}
2|Le *phénomène* est rare.|phénoméne|è|${G}
2|La *liberté* des marins.|libertè|é|${A}
2|Un *pêcheur* répare son filet.|pècheur|ê|${C}
2|La *barrière* est tombée.|barriére|è|${G}
2|Il *répète* son rôle.|répéte|è|${V}
2|La *récolte* est perdue.|rècolte|é|${A}
2|La *quête* du trésor.|quète|ê|${C}
2|Le *succès* de l'estampe est immense.|succés|è|${S}
2|Le ciel est *étoilé* ce soir.|étoilè|é|${A}
2|Il a *progressé* en dessin.|progressè|é|${A}
2|Une *scène* de tempête.|scéne|è|${G}
2|Une *réparation* est nécessaire.|rèparation|é|${A}
2|La *guérison* est proche.|guèrison|é|${A}
3|Il *préfère* la mer à la montagne.|préfére|è|${V}
3|Nous *préférons* la mer.|préfèrons|é|${A}
3|Elle *célèbre* la beauté de la nature.|célébre|è|${V}
3|Ils veulent *célébrer* leur retour.|célèbrer|é|${A}
3|La vague *pénètre* dans la cale.|pénétre|è|${V}
3|L'eau va *pénétrer* dans la cale.|pénètrer|é|${A}
3|Le *progrès* est visible.|progrés|è|${S}
3|L'*accès* au port est interdit.|accés|è|${S}
3|Un *excès* de vitesse.|excés|è|${S}
3|Un règlement *très* strict.|trés|è|${S}
3|Le mont est *même* visible de la ville.|mème|ê|${C}
3|La *conquête* du sommet a duré trois jours.|conquète|ê|${C}
3|Le marin *complète* son carnet.|compléte|è|${V}
3|Le marin va *compléter* son carnet.|complèter|é|${A}
3|Un *extrême* danger.|extrème|ê|${C}
3|L'*extrémité* de la vague ressemble à une griffe.|extrèmité|é|${A}
3|Ils sont sans *arrêt* en mer.|arrèt|ê|${C}
3|Cela me *gêne* un peu.|gène|ê|${C}
3|Un *système* de cordes.|systéme|è|${G}
3|La *bibliothèque* possède cette estampe.|bibliothéque|è|${G}
3|Le *caractère* de l'artiste est vif.|caractére|è|${G}
3|Un *hélicoptère* survole la vague.|hèlicoptère|é|${A}
3|Le *mystère* demeure.|mystére|è|${G}
3|Un récit *mystérieux*.|mystèrieux|é|${A}
3|Son *honnêteté* est connue.|honnèteté|ê|${C}
3|Le *quatrième* bateau a coulé.|quatriéme|è|${G}
3|Elle *possède* trois estampes.|posséde|è|${V}
3|Elle voudrait *posséder* cette estampe.|possèder|é|${A}
3|Il *espère* rentrer avant la nuit.|espére|è|${V}
3|Sans *espérer* de retour, il donne tout.|espèrer|é|${A}
3|Un *évêque* bénit les bateaux.|évèque|ê|${C}
3|Cette *décision* a marqué le village.|dècision|é|${A}
3|La *matière* est douce au toucher.|matiére|è|${G}
3|Le *matériel* est à bord.|matèriel|é|${A}
3|Une *fidèle* amie l'attend.|fidéle|è|${G}
3|Sa *fidélité* est sans limite.|fidèlité|é|${A}
3|Ce *suprême* effort le sauve.|suprème|ê|${C}
3|Le *piège* se referme.|piége|è|${G}
3|Le peintre a *piégé* la lumière.|piègé|é|${A}
3|Un *revêtement* solide protège la coque.|revètement|ê|${C}
` });
export const { id, all, random, model } = G21;
