// Semaine 2 — A ou à : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { homophones } from './fabrique.js';
const G = homophones('02', { formes: ['a', 'à'], paire: { a: 'à', à: 'a' },
  dire: (w, long) => (w.toLowerCase() === 'a' ? `je peux dire <b>avait</b>${long ? ' : c’est le verbe avoir, sans accent.' : ', donc a, sans accent.'}` : `je ne peux pas dire « avait »${long ? ' : c’est la préposition, avec un accent.' : ', donc à, avec un accent.'}`),
  banque: `
1|Léa *a* un vélo rouge.
1|Nous allons *à* la piscine.
1|Mon chat *a* faim.
1|Il habite *à* Nîmes.
1|Papa *a* mal au dos.
1|Je vais *à* l'école en bus.
1|La maîtresse *a* une belle écharpe.
1|Tom rentre *à* midi.
1|Ma sœur *a* dix ans.
1|Le train arrive *à* huit heures.
1|Ce chien *a* de grandes oreilles.
1|Elle écrit *à* sa grand-mère.
1|Le roi *a* un château.
1|Nous restons *à* la maison.
1|Mon oncle *a* deux chevaux.
1|Il pense *à* ses vacances.
1|L'arbre *a* perdu ses feuilles.
1|Je parle *à* mon voisin.
1|Le gardien *a* les clés.
1|On joue *à* la balle.
1|Ma cousine *a* gagné la course.
1|Tu vas *à* la bibliothèque.
1|Le bébé *a* sommeil.
1|Donne ce livre *à* Paul.
1|Il *a* froid ce matin.
1|Le bateau est *à* quai.
1|Zoé *a* oublié son cahier.
1|Le marché ouvre *à* sept heures.
1|Le lion *a* une crinière.
1|Mamie habite *à* la campagne.
1|Hugo *a* cassé son crayon.
1|Le facteur sonne *à* la porte.
1|Cette maison *a* un jardin.
1|Elle joue *à* la corde.
1|Le vent *a* soufflé fort.
1|Je pense *à* toi.
1|Mon frère *a* une idée.
1|Rendez-vous *à* la gare.
1|La pluie *a* cessé.
1|Le maçon travaille *à* Lyon.
2|Il commence *à* pleuvoir.
2|Le spectateur *a* applaudi longtemps.
2|Elle cherche une machine *à* coudre.
2|Le public *a* envahi les gradins.
2|Nous avons des exercices *à* finir.
2|Le musée *a* fermé plus tôt.
2|Il apprend *à* nager.
2|Le gladiateur *a* levé son épée.
2|Elle porte une robe *à* fleurs.
2|Qui *a* pris ma gomme ?
2|Ce chemin mène *à* l'arène.
2|On *a* retrouvé une pièce romaine.
2|J'ai une lettre *à* poster.
2|Mon frère *a* fait la vaisselle ce soir.
2|Il reste trois kilomètres *à* parcourir.
2|Le guide nous *a* expliqué l'histoire.
2|Une tasse *à* café est tombée.
2|Hier, il *a* neigé toute la nuit.
2|Le peintre se met *à* dessiner.
2|Chaque place *a* un numéro.
2|Elle réussit *à* ouvrir le coffre.
2|Mon voisin m'*a* prêté son échelle.
2|Il marche *à* petits pas.
2|Le monument *a* deux mille ans.
2|Ce gâteau est *à* partager.
2|La foule *a* crié de joie.
2|Le bus passe *à* côté du théâtre.
2|Il y *a* du monde aujourd'hui.
2|Ils jouent *à* cache-cache.
2|Elle *a* bien dormi.
2|Je tiens beaucoup *à* ce dessin.
2|Son père *a* construit une cabane.
2|Le potier travaille *à* la main.
2|Le directeur *a* parlé aux élèves.
2|Prépare ton sac *à* dos.
2|Le cheval *a* sauté la barrière.
2|Le fer *à* repasser est chaud.
2|Tout le monde *a* ri.
2|Elle s'habitue *à* sa nouvelle école.
2|Le soleil *a* disparu derrière la colline.
3|Il *a* du mal *à* ouvrir la porte.
3|Marie *a* offert un cadeau *à* son frère.
3|Le guide *a* demandé *à* tous d'avancer.
3|La ville *a* un théâtre *à* visiter.
3|Paul *a* mangé une tarte *à* la fraise.
3|Elle *a* réussi *à* finir le puzzle.
3|Le lion *a* bondi *à* travers l'arène.
3|Mon père *a* appris *à* conduire.
3|On *a* rendez-vous *à* dix heures.
3|Le maçon *a* posé la pierre *à* la main.
3|Il y *a* une lettre *à* poster.
3|Ma tante *a* habité *à* Rome.
3|Elle *a* pensé *à* fermer la fenêtre.
3|Le chien *a* couru *à* toute vitesse.
3|Il *a* commencé *à* neiger ce matin.
3|Le train *a* du retard *à* cause de la neige.
3|Le public *a* applaudi *à* la fin.
3|Lucas *a* prêté sa trousse *à* Inès.
3|Le bateau *a* une voile *à* rayures.
3|Le marchand *a* des fruits *à* vendre.
3|Mamie *a* raconté une histoire *à* Noé.
3|Personne n'*a* répondu *à* la question.
3|Elle *a* une machine *à* écrire.
3|Le soldat *a* obéi *à* son chef.
3|Le roi *a* parlé *à* son peuple.
3|Il *a* aidé sa mère *à* porter les sacs.
3|Notre équipe *a* joué *à* Marseille.
3|Le peintre *a* renoncé *à* finir son tableau.
3|L'enfant *a* tendu la main *à* son père.
3|Le bus *a* tourné *à* gauche.
3|Ce livre *a* plu *à* toute la classe.
3|Le voisin *a* un outil *à* rendre.
3|La nageuse *a* touché le mur *à* temps.
3|Zoé *a* écrit *à* sa correspondante.
3|Le gardien *a* fermé la grille *à* clé.
3|L'oiseau *a* appris *à* voler.
3|Le cuisinier *a* une recette *à* essayer.
3|L'artiste *a* travaillé *à* Paris.
3|Le vent *a* poussé le voilier *à* l'ouest.
3|Le témoin *a* tout dit *à* la police.
` });
export const { id, all, random, model } = G;
