// Semaine 11 — On ou ont : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { homophones } from './fabrique.js';
const G = homophones('11', { formes: ['on', 'ont'], paire: { on: 'ont', ont: 'on' },
  dire: (w, long) => (w.toLowerCase() === 'ont' ? `je peux dire <b>avaient</b>${long ? ' : c’est le verbe avoir.' : ', donc ont.'}` : `je peux dire <b>il</b>${long ? ' : c’est un pronom sujet.' : ', donc on.'}`),
  banque: `
1|*On* chante une chanson.
1|Les musiciens *ont* chaud.
1|Demain, *on* part en train.
1|Mes sœurs *ont* un piano.
1|*On* joue dans la cour.
1|Ils *ont* faim.
1|Ici, *on* parle bas.
1|Les chats *ont* des moustaches.
1|*On* mange à midi.
1|Elles *ont* un secret.
1|Ce soir, *on* danse.
1|Les enfants *ont* gagné.
1|*On* frappe à la porte.
1|Mes parents *ont* une guitare.
1|*On* ferme les yeux.
1|Ils *ont* dix ans.
1|Le matin, *on* se lève tôt.
1|Les arbres *ont* des feuilles.
1|*On* cherche la clé.
1|Paul et Léa *ont* froid.
1|*On* range la classe.
1|Les vaches *ont* soif.
1|*On* écoute la radio.
1|Elles *ont* peur du noir.
1|Parfois, *on* se trompe.
1|Les voisins *ont* un chien.
1|*On* prend le bus.
1|Tes amis *ont* raison.
1|*On* compte jusqu'à dix.
1|Les filles *ont* fini.
1|Le dimanche, *on* dort.
1|Ils *ont* perdu.
1|*On* dessine un bateau.
1|Les oiseaux *ont* des ailes.
1|*On* lave la table.
1|Mes cousins *ont* un vélo.
1|Quand il pleut, *on* lit.
1|Elles *ont* mal aux pieds.
1|*On* attend le facteur.
1|Les maisons *ont* des volets.
2|Dans cette chanson, *on* entend une trompette.
2|Les esclaves *ont* chanté leur peine.
2|Avec un piano, *on* peut improviser.
2|Les musiciens *ont* appris cette mélodie.
2|Que fait-*on* ce soir ?
2|Combien *ont*-ils de disques ?
2|*On* raconte que cette chanteuse était timide.
2|Ceux qui *ont* un instrument restent ici.
2|Quand *on* aime la musique, le temps passe vite.
2|Mes deux frères *ont* la même voix.
2|*On* arrive bientôt, dit le chauffeur.
2|Les spectateurs *ont* applaudi longtemps.
2|Peut-*on* entrer sans billet ?
2|Quelques élèves *ont* oublié leur flûte.
2|Si *on* chantait tous ensemble ?
2|Les cloches *ont* sonné midi.
2|Au loin, *on* aperçoit la scène.
2|Tous *ont* reconnu cet air.
2|En hiver, *on* allume le feu.
2|Les feuilles *ont* jauni.
2|Comment appelle-t-*on* cet instrument ?
2|Les artistes *ont* besoin de silence.
2|*On* imagine une histoire triste.
2|Où *ont*-elles rangé la batterie ?
2|Il fait nuit, *on* rentre.
2|Les chansons qu'elles *ont* choisies sont belles.
2|D'ici, *on* voit toute la salle.
2|Certains *ont* préféré la guitare.
2|Chez nous, *on* aime le jazz.
2|Les deux amis *ont* inventé un air.
2|Pour jouer juste, *on* doit s'entraîner.
2|Ces vieux disques *ont* de la valeur.
2|Lorsqu'*on* écoute bien, le piano semble proche.
2|Les gens *ont* dansé toute la nuit.
2|Va-t-*on* au concert demain ?
2|Plusieurs peuples *ont* souffert.
2|Hier, *on* a répété trois heures.
2|Les micros *ont* cessé de marcher.
2|*On* reconnaît sa voix entre mille.
2|Les rues *ont* retrouvé leur calme.
3|*On* sait qu'ils *ont* du talent.
3|Quand ils *ont* fini, *on* applaudit.
3|*On* dit que les chats *ont* neuf vies.
3|Les musiciens *ont* joué et *on* a dansé.
3|Ils *ont* une chanson qu'*on* adore.
3|*On* voit bien qu'elles *ont* répété.
3|Les amis qu'*on* invite *ont* accepté.
3|*On* attend ceux qui *ont* du retard.
3|Mes sœurs *ont* chanté pendant qu'*on* jouait.
3|Si elles *ont* froid, *on* fermera la porte.
3|*On* cherche les disques qu'ils *ont* perdus.
3|Les places *ont* disparu, *on* restera debout.
3|Pendant qu'ils *ont* le dos tourné, *on* se cache.
3|*On* leur demande ce qu'ils *ont* entendu.
3|Elles *ont* dit qu'*on* pouvait entrer.
3|*On* admire les artistes qui *ont* de l'audace.
3|Les voisins *ont* sonné, mais *on* dormait.
3|Dès qu'*on* chante, ils *ont* le sourire.
3|Tous *ont* compris qu'*on* partait.
3|*On* oublie souvent que les esclaves *ont* tant souffert.
3|Les gens *ont* ri quand *on* est tombés.
3|Là où *on* joue, les murs *ont* des oreilles.
3|*On* espère que nos amis *ont* reçu la lettre.
3|Les enfants *ont* demandé si *on* restait.
3|Plus *on* écoute, plus les notes *ont* du sens.
3|*On* pense qu'elles *ont* menti.
3|Ils *ont* la guitare, *on* a la voix.
3|Comme les trains *ont* du retard, *on* marche.
3|*On* répare les vélos qui *ont* une roue tordue.
3|Les loups *ont* hurlé et *on* a couru.
3|Ce qu'*on* aime, d'autres l'*ont* détesté.
3|*On* devine que les musiciens *ont* le trac.
3|Les chanteurs *ont* salué, puis *on* est sortis.
3|Voici les photos qu'*on* cherchait, elles *ont* cent ans.
3|*On* prête nos livres à ceux qui n'en *ont* pas.
3|Les invités *ont* mangé tout ce qu'*on* a préparé.
3|Quand les oiseaux *ont* froid, *on* les nourrit.
3|*On* se tait, car ils *ont* sommeil.
3|Les juges *ont* choisi la chanson qu'*on* préfère.
3|*On* croit qu'ils *ont* tort, mais ils *ont* raison.
` });
export const { id, all, random, model } = G;
