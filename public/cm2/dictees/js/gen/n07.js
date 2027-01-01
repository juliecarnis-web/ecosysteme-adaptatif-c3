// Semaine 7 — Ou ou où : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { homophones } from './fabrique.js';
const G = homophones('07', { formes: ['ou', 'où'], paire: { ou: 'où', où: 'ou' },
  dire: (w, long) => (w.toLowerCase() === 'ou' ? `je peux dire <b>ou bien</b>${long ? ' : je choisis entre deux choses.' : ', donc ou, sans accent.'}` : `je ne peux pas dire « ou bien »${long ? ' : le mot indique un lieu ou un moment.' : ', donc où, avec un accent.'}`),
  banque: `
1|Tu veux une pomme *ou* une poire ?
1|*Où* habites-tu ?
1|Préfères-tu le rouge *ou* le bleu ?
1|Voici la maison *où* je suis né.
1|Il viendra lundi *ou* mardi.
1|*Où* est mon cartable ?
1|Tu restes *ou* tu pars ?
1|Je sais *où* il se cache.
1|Un chat *ou* un chien ?
1|*Où* vas-tu ?
1|Prends un stylo *ou* un crayon.
1|La ville *où* j'habite est grande.
1|Il boit de l'eau *ou* du lait.
1|Dis-moi *où* tu vas.
1|C'est vrai *ou* c'est faux ?
1|*Où* sont tes gants ?
1|Il a neuf *ou* dix ans.
1|C'est l'école *où* va mon frère.
1|Viens seul *ou* avec Paul.
1|*Où* as-tu mal ?
1|On joue dehors *ou* dedans ?
1|Voilà la grotte *où* vit l'ours.
1|À pied *ou* à vélo ?
1|*Où* as-tu mis la clé ?
1|Une tarte *ou* un gâteau ?
1|Le tiroir *où* je range mes livres est plein.
1|Tu chantes *ou* tu danses ?
1|*Où* se trouve la gare ?
1|Ce serpent est mort *ou* vivant ?
1|Je cherche un coin *où* dormir.
1|Il est grand *ou* petit ?
1|*Où* dors-tu ce soir ?
1|Mange ta soupe *ou* tes légumes.
1|La rue *où* il marche est vide.
1|Rouge, vert *ou* jaune ?
1|*Où* finit ce chemin ?
1|Appelle ton père *ou* ta mère.
1|Le lit *où* il dort est dur.
1|Le matin *ou* le soir ?
1|*Où* est passée Méduse ?
2|Le jour *où* il est parti, il pleuvait.
2|Persée doit vaincre *ou* mourir.
2|D'*où* viens-tu ?
2|Il combat avec une épée *ou* une lance.
2|Par *où* sont-ils passés ?
2|Est-ce un dieu *ou* un héros ?
2|La montagne *où* vit le monstre est haute.
2|Ferme les yeux *ou* regarde ailleurs.
2|Au moment *où* elle se retourne, il bondit.
2|Dépêche-toi, *ou* tu seras en retard.
2|Il ignore *où* se trouve la grotte.
2|Tu peux lire *ou* dessiner en silence.
2|L'année *où* je suis né, il a neigé.
2|Tôt *ou* tard, il reviendra.
2|Là *où* tu iras, j'irai.
2|Plus *ou* moins cent personnes attendent.
2|Personne ne sait *où* dort le serpent.
2|Mon oncle *ou* ma tante viendra te chercher.
2|C'est l'heure *où* les lions vont boire.
2|Est-ce un rêve *ou* la réalité ?
2|Le palais *où* règne le roi est immense.
2|Avec *ou* sans casque ?
2|Il demande *où* sont les sandales ailées.
2|Tu avances *ou* tu recules ?
2|Voici le pays d'*où* vient ce conte.
2|Il faut un miroir *ou* un bouclier brillant.
2|Le soir *où* tu es venu, il faisait froid.
2|Cette pierre est lourde *ou* légère ?
2|N'importe *où*, il trouve des amis.
2|Il part à midi *ou* à une heure.
2|Cherche l'endroit *où* la carte est déchirée.
2|Veux-tu entendre l'histoire de Persée *ou* celle d'Ulysse ?
2|*Où* que tu sois, écris-moi.
2|Oui *ou* non, viendras-tu ?
2|L'île *où* ils débarquent est déserte.
2|Une *ou* deux gouttes suffisent.
2|Je me demande *où* mène cet escalier.
2|Il écrit à la main *ou* au clavier.
2|La boîte *où* se trouvent les photos est rouge.
2|Tu te caches *ou* tu te bats ?
3|*Où* préfères-tu dormir : ici *ou* là-bas ?
3|Dis-moi *où* tu vas, *ou* je te suis.
3|Il ne sait plus *où* aller, à droite *ou* à gauche.
3|Est-ce le jour *où* tu pars *ou* le lendemain ?
3|La grotte *où* il entre est-elle vide *ou* habitée ?
3|Lundi *ou* mardi, je te dirai *où* me rejoindre.
3|*Où* as-tu trouvé ce casque : au grenier *ou* à la cave ?
3|Le lieu *où* il se bat est une île *ou* une montagne.
3|Vaincre *ou* fuir : *où* est le courage ?
3|D'*où* vient ce bruit, du toit *ou* de la rue ?
3|Par *où* passer, par la porte *ou* par la fenêtre ?
3|Le pays *où* il vit est chaud *ou* froid ?
3|Un roi *ou* un dieu habite là *où* tu regardes.
3|Tu sais *où* est la clé, oui *ou* non ?
3|À l'heure *où* il dort, elle lit *ou* dessine.
3|Le village *où* nous allons a deux *ou* trois rues.
3|Tôt *ou* tard, on saura *où* il se cache.
3|*Où* sont les sandales, sous le lit *ou* dans l'armoire ?
3|Ce monstre, *où* le cacher : dans un sac *ou* sous une pierre ?
3|La ville *où* tu habites est-elle grande *ou* petite ?
3|Choisis l'endroit *où* tu veux t'asseoir, devant *ou* derrière.
3|Au moment *où* il arrive, elle rit *ou* elle pleure ?
3|Le bois *où* il marche cache un loup *ou* un renard.
3|Reste là *où* tu es, *ou* tu vas tomber.
3|Je ne sais ni *où* ni quand, mais tôt *ou* tard il viendra.
3|Va *où* tu veux, seul *ou* avec moi.
3|*Où* mène ce chemin : à la mer *ou* à la montagne ?
3|L'école *où* il va est à un *ou* deux kilomètres.
3|Le tiroir *où* il fouille contient une carte *ou* une lettre.
3|Seul *ou* accompagné, il ira là *où* vit Méduse.
3|Le mois *où* il est né, c'est mai *ou* juin ?
3|Demande au guide *ou* au gardien *où* se trouve la statue.
3|Il cherche un abri *où* passer une *ou* deux nuits.
3|Prends la route *ou* le sentier d'*où* l'on voit la mer.
3|Le mur *où* il s'appuie est en pierre *ou* en brique.
3|Pleure *ou* ris, mais dis-moi *où* tu étais.
3|*Où* iras-tu cet été, en Grèce *ou* en Italie ?
3|Un an *ou* deux ont passé depuis le jour *où* il est parti.
3|Là *où* il pose les yeux, un homme *ou* une bête se fige.
3|Héros *ou* fou, il va là *où* personne ne va.
` });
export const { id, all, random, model } = G;
