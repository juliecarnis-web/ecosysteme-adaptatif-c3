// Semaine 10 — Son ou sont : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { homophones } from './fabrique.js';
const G = homophones('10', { formes: ['son', 'sont'], paire: { son: 'sont', sont: 'son' },
  dire: (w, long) => (w.toLowerCase() === 'sont' ? `je peux dire <b>étaient</b>${long ? ' : c’est le verbe être.' : ', donc sont.'}` : `je peux dire <b>mon</b>${long ? ' : le mot dit à qui c’est.' : ', donc son.'}`),
  banque: `
1|Il range *son* vélo.
1|Les murs *sont* blancs.
1|Léa cherche *son* chat.
1|Mes amis *sont* là.
1|*Son* père est peintre.
1|Les cercles *sont* bleus.
1|Il a perdu *son* stylo.
1|Elles *sont* contentes.
1|Paul met *son* manteau.
1|Les fleurs *sont* rouges.
1|*Son* frère a dix ans.
1|Ils *sont* en retard.
1|Elle ouvre *son* livre.
1|Les enfants *sont* dehors.
1|Le chien mange *son* os.
1|Ces lignes *sont* droites.
1|Il aime *son* métier.
1|Les portes *sont* fermées.
1|Elle finit *son* dessin.
1|Tes mains *sont* froides.
1|*Son* chapeau est jaune.
1|Les pinceaux *sont* sales.
1|Il prend *son* sac.
1|Où *sont* mes gants ?
1|Marie appelle *son* oncle.
1|Les chats *sont* noirs.
1|Le roi quitte *son* château.
1|Deux verres *sont* cassés.
1|Elle boit *son* lait.
1|Ses yeux *sont* verts.
1|*Son* atelier est grand.
1|Les pommes *sont* mûres.
1|Il plie *son* pull.
1|Mes parents *sont* partis.
1|Hugo prête *son* ballon.
1|Les couleurs *sont* chaudes.
1|Elle vide *son* verre.
1|Vos places *sont* ici.
1|Il ferme *son* cahier.
1|Les rues *sont* calmes.
2|*Son* amie habite à côté.
2|Les formes *sont* importantes.
2|Le peintre signe *son* œuvre.
2|Les tableaux *sont* accrochés au mur.
2|Elle raconte *son* histoire.
2|Les visiteurs *sont* étonnés.
2|Il cherche *son* équilibre.
2|Que *sont* devenus ses dessins ?
2|Chacun a *son* idée.
2|Les croix *sont* peintes en rouge.
2|Il utilise *son* imagination.
2|Ce *sont* des rectangles jaunes.
2|Elle a oublié *son* écharpe.
2|Quels *sont* tes peintres préférés ?
2|La fillette berce *son* ours.
2|Combien *sont*-ils ?
2|Le musée fête *son* ouverture.
2|Les deux ateliers *sont* voisins.
2|Il attend *son* arrivée avec joie.
2|Les couleurs froides *sont* apaisantes.
2|*Son* émotion est grande.
2|Mes crayons *sont* tous taillés.
2|Il pose *son* pinceau sur la table.
2|Paul et Inès *sont* assis devant la toile.
2|Le tableau a trouvé *son* public.
2|Elles *sont* venues voir l'exposition.
2|La ville protège *son* musée.
2|Les lignes brisées *sont* noires.
2|L'arbre perd *son* écorce.
2|Ces images *sont* très différentes.
2|Le maître félicite *son* élève.
2|Les cadres *sont* en bois doré.
2|Elle refuse *son* aide.
2|Tous les billets *sont* vendus.
2|L'artiste explique *son* choix.
2|Voici les lettres qui *sont* arrivées.
2|Il a invité *son* amie Léa.
2|Les émotions *sont* parfois cachées.
2|*Son* adresse a changé.
2|Les gardiens *sont* à l'entrée.
3|Les amis de *son* frère *sont* arrivés.
3|*Son* crayon et *son* cahier *sont* sur la table.
3|Les couleurs de *son* tableau *sont* vives.
3|Ses parents *sont* fiers de *son* travail.
3|*Son* père et sa mère *sont* absents.
3|Les murs de *son* atelier *sont* couverts de dessins.
3|Ils *sont* partis dans *son* pays.
3|Les pages de *son* carnet *sont* déchirées.
3|Où *sont* les clés de *son* bureau ?
3|Les cercles de *son* œuvre *sont* bleus.
3|*Son* chat et *son* chien *sont* amis.
3|Les visiteurs *sont* devant *son* portrait.
3|Les roues de *son* vélo *sont* usées.
3|Ses idées *sont* dans *son* carnet.
3|*Son* oncle dit que les places *sont* chères.
3|Les lignes *sont* le secret de *son* art.
3|Les volets de *son* appartement *sont* fermés.
3|*Son* manteau et ses gants *sont* mouillés.
3|Ce *sont* les couleurs de *son* enfance.
3|Les élèves *sont* assis autour de *son* bureau.
3|Quand *son* train arrive, ils *sont* déjà là.
3|Les voisins *sont* invités à *son* anniversaire.
3|*Son* sourire et *son* regard *sont* doux.
3|Les poches de *son* pantalon *sont* trouées.
3|Ses mains *sont* plus petites que *son* visage.
3|Les fleurs de *son* jardin *sont* fanées.
3|*Son* idée est bonne, mais ils *sont* contre.
3|Les tubes de peinture *sont* dans *son* tiroir.
3|Quels *sont* les défauts de *son* tableau ?
3|Les lettres de *son* prénom *sont* en rouge.
3|*Son* équipe a gagné, ils *sont* heureux.
3|Les rideaux de *son* salon *sont* jaunes.
3|Elles *sont* jalouses de *son* succès.
3|*Son* violon et *son* archet *sont* fragiles.
3|Les souvenirs *sont* cachés dans *son* cœur.
3|Les marches de *son* escalier *sont* hautes.
3|Il montre *son* œuvre : les gens *sont* émus.
3|*Son* bateau et *son* équipage *sont* au port.
3|Les cadeaux *sont* sous *son* lit.
3|Les cadres *sont* prêts pour *son* exposition.
` });
export const { id, all, random, model } = G;
