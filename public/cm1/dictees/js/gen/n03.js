// Semaine 3 — Et ou est : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { homophones } from './fabrique.js';
const G = homophones('03', { formes: ['et', 'est'], paire: { et: 'est', est: 'et' },
  dire: (w, long) => (w.toLowerCase() === 'est' ? `je peux dire <b>était</b>${long ? ' : c’est le verbe être.' : ', donc est.'}` : `je peux dire <b>et puis</b>${long ? ' : c’est le mot qui relie.' : ', donc et.'}`),
  banque: `
1|Le ciel *est* bleu.
1|J'aime les pommes *et* les poires.
1|Mon frère *est* grand.
1|Un crayon *et* une gomme.
1|La porte *est* ouverte.
1|Léa *et* Tom jouent dehors.
1|Le chat *est* sur le toit.
1|Il mange du pain *et* du fromage.
1|Cette tour *est* très haute.
1|Le roi *et* la reine arrivent.
1|La soupe *est* chaude.
1|Prends ton manteau *et* ton bonnet.
1|Le lac *est* gelé.
1|Je vois un âne *et* un cheval.
1|Ma chambre *est* rangée.
1|Il chante *et* il danse.
1|Papa *est* au jardin.
1|Une robe blanche *et* bleue.
1|Le train *est* en retard.
1|Le soleil *et* la lune brillent.
1|Ton dessin *est* magnifique.
1|Le tigre *et* le lion rugissent.
1|La cour *est* vide.
1|Elle ouvre son livre *et* lit.
1|Ce gâteau *est* délicieux.
1|Du sel *et* du poivre.
1|La nuit *est* tombée.
1|Mon oncle *et* ma tante habitent ici.
1|Le film *est* fini.
1|Ses gants sont noirs *et* rouges.
1|Le chien *est* fatigué.
1|Il pleut *et* il vente.
1|Mon sac *est* lourd.
1|Le pain *et* le beurre sont là.
1|La rue *est* calme.
1|Il court *et* tombe.
1|Ce monument *est* célèbre.
1|Deux filles *et* trois garçons attendent.
1|Le musée *est* fermé.
1|Des fleurs *et* des feuilles.
2|Qui *est* arrivé en premier ?
2|La cathédrale *est* ouverte aux visiteurs.
2|Il range sa chambre *et* fait ses devoirs.
2|Où *est* passé mon stylo ?
2|Le vitrail *est* rouge comme le feu.
2|Prends la clé *et* ferme la porte.
2|Le sommet *est* couvert de neige.
2|Marie, Paul *et* Inès sont partis.
2|Ce livre *est* à moi.
2|Elle écoute le guide *et* regarde les vitraux.
2|Le roi *est* sacré à Reims.
2|Le maçon taille la pierre *et* la pose.
2|Il *est* temps de partir.
2|Une grande *et* belle maison.
2|Le trésor *est* caché sous la dalle.
2|Il ferme les yeux *et* s'endort.
2|Mon meilleur ami *est* malade.
2|Lave tes mains *et* viens manger.
2|L'entrée *est* gratuite pour les enfants.
2|La pluie *et* le vent abîment la pierre.
2|Aucun élève n'*est* absent.
2|Il a trois sœurs *et* un frère.
2|Cette statue *est* plus ancienne.
2|Le peintre recule *et* observe son tableau.
2|Tout *est* prêt pour la fête.
2|Les tours *et* les murs sont en pierre.
2|Le toit *est* en mauvais état.
2|Tu tournes à droite *et* tu continues.
2|L'orgue *est* un instrument immense.
2|Elle a peur *et* elle crie.
2|Rien n'*est* cassé.
2|Il prend son souffle *et* plonge.
2|La lumière *est* douce ce matin.
2|Le jour *et* la nuit se suivent.
2|Mon grand-père *est* né en hiver.
2|Il neige *et* le sol devient blanc.
2|Ta réponse *est* juste.
2|Je lis *et* j'écris tous les jours.
2|Quelle *est* la hauteur de la tour ?
2|Des anges *et* des rois ornent la façade.
3|Le ciel *est* gris *et* il pleut.
3|La porte *est* lourde *et* ancienne.
3|Paul *est* tombé *et* il pleure.
3|Mon chat *est* noir *et* blanc.
3|La maison *est* grande *et* claire.
3|Le vitrail *est* cassé *et* sale.
3|Elle *est* arrivée *et* tout le monde sourit.
3|Le lion *est* fort *et* rapide.
3|Ce film *est* drôle *et* court.
3|Le lac *est* calme *et* profond.
3|Il *est* tard *et* nous rentrons.
3|Marc *est* mon cousin *et* mon ami.
3|Le bus *est* plein *et* bruyant.
3|La soupe *est* salée *et* froide.
3|Le guide *est* prêt *et* nous attend.
3|La pierre *est* dure *et* lisse.
3|Son père *est* maçon *et* sa mère *est* peintre.
3|Le roi *est* couronné *et* la foule crie.
3|Ce pain *est* chaud *et* doré.
3|L'eau *est* bonne *et* le soleil brille.
3|Le chemin *est* long *et* difficile.
3|Le sac *est* ouvert *et* vide.
3|La nuit *est* tombée *et* les rues sont vides.
3|Ta lettre *est* belle *et* bien écrite.
3|Le chien *est* rentré *et* il dort.
3|Le jardin *est* fleuri *et* bien tenu.
3|La tour *est* haute *et* l'escalier *est* étroit.
3|Le vent *est* froid *et* violent.
3|Mon vélo *est* neuf *et* bleu.
3|Le musée *est* gratuit *et* ouvert.
3|Lucie *est* partie *et* Hugo *est* resté.
3|La place *est* pavée *et* ronde.
3|Le train *est* parti *et* nous attendons.
3|La forêt *est* sombre *et* silencieuse.
3|Ce roi *est* juste *et* courageux.
3|Le toit *est* abîmé *et* il fuit.
3|La statue *est* en marbre *et* le socle *est* en bois.
3|Sa voix *est* douce *et* grave.
3|Le bateau *est* rapide *et* solide.
3|L'histoire *est* vraie *et* triste.
` });
export const { id, all, random, model } = G;
