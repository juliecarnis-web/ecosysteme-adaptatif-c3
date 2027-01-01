// Semaine 23 — É ou er : 120 phrases, 40 par couleur (à valider au fil de l'usage).
import { lettres } from './fabrique.js';
const I = (x) => `je peux dire « ${x} » : c’est un infinitif, -er.`, P = (x) => `je peux dire « ${x} » : c’est un participe passé, -é.`, A = (x, y) => `je peux dire « ${x} » : c’est un participe passé, et il s’accorde (${y}).`;
const L = `
1|Je veux *manger* une pomme.|mangé|er|I vendre
1|J'ai *mangé* une pomme.|manger|é|P vendu
1|Il va *chanter* ce soir.|chanté|er|I vendre
1|Il a *chanté* hier.|chanter|é|P vendu
1|Elle aime *danser*.|dansé|er|I vendre
1|Nous avons *dansé*.|danser|é|P vendu
1|Tu peux *jouer* dehors.|joué|er|I vendre
1|Tu as *joué* dehors.|jouer|é|P vendu
1|Il faut *fermer* la porte.|fermé|er|I vendre
1|Il a *fermé* la porte.|fermer|é|P vendu
1|Je vais *laver* mes mains.|lavé|er|I vendre
1|J'ai *lavé* mes mains.|laver|é|P vendu
1|Elle sait *nager*.|nagé|er|I vendre
1|Elle a *nagé* longtemps.|nager|é|P vendu
1|Paul veut *dessiner*.|dessiné|er|I vendre
1|Paul a *dessiné* un chat.|dessiner|é|P vendu
1|On doit *ranger* la classe.|rangé|er|I vendre
1|On a *rangé* la classe.|ranger|é|P vendu
1|Ils vont *arriver*.|arrivé|er|I vendre
1|Il est *arrivé* en retard.|arriver|é|P vendu
1|Viens *regarder* ce tableau.|regardé|er|I vendre
1|J'ai *regardé* ce tableau.|regarder|é|P vendu
1|Il part *chercher* du pain.|cherché|er|I vendre
1|Il a *cherché* du pain.|chercher|é|P vendu
1|Je dois *parler* au maître.|parlé|er|I vendre
1|J'ai *parlé* au maître.|parler|é|P vendu
1|Léa veut *couper* le gâteau.|coupé|er|I vendre
1|Léa a *coupé* le gâteau.|couper|é|P vendu
1|Tu vas *tomber* !|tombé|er|I vendre
1|Tu es *tombé* ?|tomber|é|P vendu
1|Ils savent *compter*.|compté|er|I vendre
1|Ils ont *compté* jusqu'à cent.|compter|é|P vendu
1|Elle préfère *marcher*.|marché|er|I vendre
1|Elle a *marché* une heure.|marcher|é|P vendu
1|Il faut *écouter* le guide.|écouté|er|I vendre
1|Nous avons *écouté* le guide.|écouter|é|P vendu
1|Je peux *porter* ton sac.|porté|er|I vendre
1|J'ai *porté* ton sac.|porter|é|P vendu
1|Il ose *sauter*.|sauté|er|I vendre
1|Il a *sauté* le mur.|sauter|é|P vendu
2|Léonard apprend à *dessiner*.|dessiné|er|I vendre
2|Léonard a *dessiné* mille machines.|dessiner|é|P vendu
2|Il prend un crayon pour *tracer* un visage.|tracé|er|I vendre
2|Le visage est bien *tracé*.|tracer|é|P vendu
2|Sans *hésiter*, il commence le portrait.|hésité|er|I vendre
2|Il a *hésité* un instant.|hésiter|é|P vendu
2|Des touristes viennent *admirer* la Joconde.|admiré|er|I vendre
2|Le portrait est *admiré* de tous.|admirer|é|P vendu
2|Une vitre sert à *protéger* le tableau.|protégé|er|I vendre
2|Le tableau est *protégé* par une vitre.|protéger|é|P vendu
2|Il est temps de *rentrer*.|rentré|er|I vendre
2|Le gardien est *rentré* chez lui.|rentrer|é|P vendu
2|Elle commence à *sculpter* le marbre.|sculpté|er|I vendre
2|Le marbre *sculpté* brille.|sculpter|é|P vendu
2|Il passe ses journées à *observer* les oiseaux.|observé|er|I vendre
2|Il a longtemps *observé* les oiseaux.|observer|é|P vendu
2|Avant de *voyager*, il range son atelier.|voyagé|er|I vendre
2|Ce peintre a beaucoup *voyagé*.|voyager|é|P vendu
2|Le roi veut *acheter* le portrait.|acheté|er|I vendre
2|Le roi a *acheté* le portrait.|acheter|é|P vendu
2|Il cherche à *influencer* ses élèves.|influencé|er|I vendre
2|Son maître l'a *influencé*.|influencer|é|P vendu
2|Le musée va *fermer* ses portes.|fermé|er|I vendre
2|Le musée est *fermé* le mardi.|fermer|é|P vendu
2|J'aimerais *visiter* Paris.|visité|er|I vendre
2|J'ai déjà *visité* Paris.|visiter|é|P vendu
2|On entend les visiteurs *murmurer*.|murmuré|er|I vendre
2|Quelqu'un a *murmuré* son nom.|murmurer|é|P vendu
2|Il laisse *sécher* la peinture.|séché|er|I vendre
2|Le vernis a *séché* toute la nuit.|sécher|é|P vendu
2|Elle pense *exposer* ses toiles.|exposé|er|I vendre
2|Elle a *exposé* ses toiles.|exposer|é|P vendu
2|Au lieu de *bavarder*, regarde !|bavardé|er|I vendre
2|Ils ont *bavardé* devant le tableau.|bavarder|é|P vendu
2|Le voleur espérait *cacher* le tableau.|caché|er|I vendre
2|Le tableau était *caché* sous un lit.|cacher|é|P vendu
2|Il n'a pas osé *signer* son œuvre.|signé|er|I vendre
2|Il n'a pas *signé* son œuvre.|signer|é|P vendu
2|Ce paysage semble *flotter*.|flotté|er|I vendre
2|Le papier *froissé* est illisible.|froisser|é|P vendu
3|Ce portrait, *commencé* en 1503, est célèbre.|commencer|é|P vendu
3|Après avoir *travaillé* des années, il s'arrête.|travailler|é|P vendu
3|Il a fini par *accepter* l'invitation du roi.|accepté|er|I vendre
3|*Invité* par le roi, Léonard part en France.|Inviter|é|P vendu
3|Les toiles *exposées* au musée sont fragiles.|exposer|ées|A vendues, féminin pluriel
3|Il faut bien regarder avant de *juger*.|jugé|er|I vendre
3|La lumière, trop forte, pourrait *abîmer* la toile.|abîmé|er|I vendre
3|La toile, un peu *abîmée*, a été réparée.|abîmer|ée|A vendue, féminin singulier
3|Les croquis *retrouvés* étaient dans un coffre.|retrouver|és|A vendus, masculin pluriel
3|On a fait *restaurer* le cadre.|restauré|er|I vendre
3|Le cadre vient d'être *restauré*.|restaurer|é|P vendu
3|La salle, *réservée* aux élèves, est vide.|réserver|ée|A vendue, féminin singulier
3|Nous l'avons vu peindre et *dessiner*.|dessiné|er|I vendre
3|Il rêve de *voler* comme un oiseau.|volé|er|I vendre
3|La Joconde a été *volée* en 1911.|voler|ée|A vendue, féminin singulier
3|Je l'ai entendu *expliquer* son projet.|expliqué|er|I vendre
3|Il nous a *expliqué* son projet.|expliquer|é|P vendu
3|Les machines *imaginées* par Léonard étonnent.|imaginer|ées|A vendues, féminin pluriel
3|Il est venu nous *montrer* ses carnets.|montré|er|I vendre
3|Il nous a *montré* ses carnets.|montrer|é|P vendu
3|*Dessiner* demande de la patience.|Dessiné|er|I vendre
3|Le modèle, *fatigué*, ferme les yeux.|fatiguer|é|P vendu
3|Les visiteurs, *serrés*, ne voient rien.|serrer|és|A vendus, masculin pluriel
3|Il a oublié de *dater* son œuvre.|daté|er|I vendre
3|Ce carnet n'est pas *daté*.|dater|é|P vendu
3|Les élèves sont *passionnés* par la science.|passionner|és|A vendus, masculin pluriel
3|On lui a demandé d'*arrêter*.|arrêté|er|I vendre
3|Elle s'est *arrêtée* devant la Joconde.|arrêter|ée|A vendue, féminin singulier
3|Il a réussi à nous *étonner*.|étonné|er|I vendre
3|Nous sommes *étonnés* par son sourire.|étonner|és|A vendus, masculin pluriel
3|Un nouveau tableau va être *accroché*.|accrocher|é|P vendu
3|Ils viennent d'*accrocher* un nouveau tableau.|accroché|er|I vendre
3|Son sourire a *intrigué* le monde entier.|intriguer|é|P vendu
3|Son sourire continue d'*intriguer* le public.|intrigué|er|I vendre
3|Une œuvre *copiée* mille fois reste unique.|copier|ée|A vendue, féminin singulier
3|Les élèves s'entraînent à *copier* l'œuvre.|copié|er|I vendre
3|Il a dû *quitter* l'Italie.|quitté|er|I vendre
3|Il a *quitté* l'Italie sans regret.|quitter|é|P vendu
3|Les portes *fermées* cachent un trésor.|fermer|ées|A vendues, féminin pluriel
3|Le peintre, *entouré* d'amis, sourit enfin.|entourer|é|P vendu
`.trim().split('\n').map((l) => { const [n, ph, ko, x, w] = l.split('|'), y = w.slice(2); return [n, ph, ko, x, w[0] === 'I' ? I(y) : w[0] === 'P' ? P(y) : A(...y.split(', '))].join('|'); }).join('\n');
const G = lettres('23', { question: 'Écris la fin du verbe : é, er (ou é avec son accord).', methode: ['vendre ou vendu ?', 'Remplace par « vendre » ou « vendu ». Vendre → -er. Vendu → -é.'], banque: L,
  etapes: (w, why) => ['<b>Je lis toute la phrase</b> : les deux fins ont le même son.', '<b>Je remplace</b> le verbe par « vendre » ou « vendu » et j’écoute.', `<b>J'écris</b> <b>${w}</b> : ${why}`, '<b>Je relis</b> et, si c’est un participe passé, je vérifie l’accord.'] });
export const { id, all, random, model } = G;
