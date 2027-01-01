// Semaine 20 — Se ou ce : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { homophones } from './fabrique.js';
const G = homophones('20', { formes: ['se', 'ce'], paire: { se: 'ce', ce: 'se' },
  dire: (w, long) => (w.toLowerCase() === 'se' ? `il est devant un verbe et je peux dire <b>je me…</b>${long ? ' : c’est un pronom.' : ', donc se.'}` : `je peux dire <b>un</b> ou <b>cela</b>${long ? ' : le mot montre quelque chose.' : ', donc ce.'}`),
  banque: `
1|Il *se* lave les mains.
1|*Ce* film est drôle.
1|Elle *se* cache derrière la porte.
1|Je veux *ce* livre.
1|Le chat *se* couche.
1|*Ce* matin, il pleut.
1|Paul *se* lève tôt.
1|Regarde *ce* chien.
1|Ils *se* battent.
1|*Ce* gâteau est bon.
1|La porte *se* ferme.
1|Prends *ce* chemin.
1|Léa *se* coiffe.
1|*Ce* barbier est gentil.
1|Les enfants *se* taisent.
1|J'aime *ce* chapeau.
1|Il *se* trompe souvent.
1|*Ce* garçon est mon voisin.
1|Elle *se* promène.
1|Viens *ce* soir.
1|Le soleil *se* couche.
1|*Ce* mur est haut.
1|On *se* repose un peu.
1|Il porte *ce* manteau.
1|Mes sœurs *se* ressemblent.
1|*Ce* jeu est facile.
1|Le bateau *se* rapproche.
1|Je connais *ce* pays.
1|Ma tante *se* marie.
1|*Ce* vélo est neuf.
1|Les gens *se* saluent.
1|Il dort dans *ce* lit.
1|Hugo *se* fâche.
1|*Ce* journal est vieux.
1|La foule *se* lève.
1|Lis *ce* mot.
1|Elle *se* regarde dans le miroir.
1|*Ce* train part à midi.
1|Le lion *se* réveille.
1|Ferme *ce* tiroir.
2|Le film *se* passe dans un pays imaginaire.
2|*Ce* personnage veut dominer le monde.
2|Les deux hommes *se* ressemblent.
2|Pendant *ce* temps, le barbier travaille.
2|L'histoire *se* termine bien.
2|*Ce* sont des soldats.
2|Il ne veut pas *se* battre.
2|Tu sais *ce* que je pense.
2|Le barbier *se* fait passer pour un autre.
2|*Ce* vieux film est en noir et blanc.
2|Les citoyens *se* révoltent.
2|Écoute *ce* long discours.
2|Il va *se* cacher dans la cave.
2|Dis-moi *ce* qui te fait rire.
2|Les acteurs *se* préparent.
2|*Ce* grand acteur était aussi réalisateur.
2|Elle a peur de *se* perdre.
2|Il répète *ce* rôle chaque jour.
2|Le rideau *se* lève lentement.
2|*Ce* serait une bonne idée.
2|Pour *se* défendre, il parle.
2|Tout *ce* bruit me fatigue.
2|Les spectateurs *se* lèvent pour applaudir.
2|Est-*ce* la fin du film ?
2|Le tyran *se* croit le plus fort.
2|Je me souviens de *ce* jour.
2|Ils *se* sont rencontrés à Paris.
2|Fais *ce* que tu veux.
2|La scène *se* déroule dans la rue.
2|*Ce* petit homme a du courage.
2|Le décor *se* transforme.
2|Que veut dire *ce* geste ?
2|Le public *se* moque du tyran.
2|*Ce* n'est pas grave.
2|Les amis *se* retrouvent au cinéma.
2|Avec *ce* chapeau, on le reconnaît.
2|Il *se* demande qui parle.
2|Qui est *ce* monsieur ?
2|Elle *se* souvient de la musique.
2|Je n'aime pas *ce* personnage.
3|*Ce* barbier *se* retrouve à la place du dictateur.
3|Il *se* demande si *ce* discours est sincère.
3|Les soldats *se* trompent : *ce* n'est pas lui.
3|*Ce* film *se* moque des tyrans.
3|Pour *se* protéger, il quitte *ce* quartier.
3|Dans *ce* pays, les gens *se* méfient.
3|*Ce* que tu dis *se* comprend facilement.
3|Elle *se* rappelle *ce* visage.
3|*Ce* soir, le rideau *se* lève à huit heures.
3|Il ne *se* doute pas de *ce* qui l'attend.
3|Les voisins *se* parlent dans *ce* café.
3|*Ce* sont eux qui *se* cachent.
3|Le barbier *se* tait devant *ce* soldat.
3|Chaplin *se* déguise pour *ce* rôle.
3|*Ce* rêve *se* réalisera peut-être.
3|Les deux sosies *se* croisent dans *ce* film.
3|Il faut *se* battre contre *ce* genre d'idées.
3|*Ce* moment *se* grave dans les mémoires.
3|On *se* retrouve devant *ce* cinéma.
3|*Ce* discours ne *se* résume pas en un mot.
3|Il *se* lève et répond à *ce* monsieur.
3|Le tyran *se* fâche à cause de *ce* dessin.
3|*Ce* globe *se* dégonfle d'un coup.
3|La foule *se* réjouit de *ce* changement.
3|Il *se* regarde dans *ce* miroir brisé.
3|*Ce* chapeau *se* porte sur le côté.
3|Les gens *se* souviennent de *ce* visage.
3|Après *ce* voyage, elle *se* repose.
3|Pourquoi *se* moque-t-il de *ce* garçon ?
3|*Ce* quartier *se* vide le soir.
3|Il *se* dit que *ce* sera difficile.
3|Les acteurs *se* changent dans *ce* couloir.
3|Avant *ce* tournage, ils ne *se* connaissaient pas.
3|*Ce* vieux cinéma *se* trouve près de la gare.
3|Le barbier *se* bat pour *ce* qui est juste.
3|Dans *ce* silence, on *se* sent seul.
3|*Ce* chien *se* gratte sans arrêt.
3|Elle *se* lance : *ce* sera son premier film.
3|Il a vu *ce* film et il *se* rappelle la musique.
3|*Ce* portrait *se* vend très cher.
` });
export const { id, all, random, model } = G;
