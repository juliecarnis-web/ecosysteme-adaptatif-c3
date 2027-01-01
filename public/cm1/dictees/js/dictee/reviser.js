// Les trois dictées de la semaine, pour « Je révise, je mémorise » : l'appli les envoie avec ses chapitres (voir hub.js).
// L'élève choisit sa semaine et sa couleur, puis il apprend ou il s'entraîne. La dictée bilan n'y est pas : elle se fait en classe, et change la couleur.
import { titre, lien, semaineCourante, couleur, setCouleur, choixCouleur, ceQueFait, esc, store } from './commun.js';
import { SEMAINES, motsDe } from '../semaines/index.js';
import { $, $$ } from '../ui.js';
export const DICTEES = [
  { id: 'dictee-mots', jour: 'lundi', titre: 'Dictée de mots', texte: "J'apprends les mots de la semaine, puis la voix me les dicte." },
  { id: 'dictee-autodictee', jour: 'jeudi', titre: 'Autodictée', texte: "J'apprends le texte par cœur, puis je l'écris sans modèle." },
  { id: 'dictee-preparee', jour: 'vendredi', titre: 'Dictée préparée', texte: "J'écoute le texte de la semaine et je l'écris." },
];
export function ouvrir(ctx, d) {
  const s = semaineCourante(), c = couleur(); ctx.mount(null);
  ctx.setView(`${titre(d.titre, d.texte)}
    <div class="dcoul"><label class="schoix">Ma semaine <select id="jsem">${SEMAINES.filter((x) => x.pret).map((x) => `<option value="${x.id}"${x === s ? ' selected' : ''}>${x.n} · ${esc(x.oeuvre)}</option>`).join('')}</select></label></div>
    <div class="dcoul"><b>Ma couleur</b>${choixCouleur(c)}<span class="vnote">${ceQueFait(c)}</span></div>
    <div class="actions"><a class="btn ghost big" href="${lien(d.jour, s)}">${d.jour === 'lundi' ? `J'apprends mes ${motsDe(s, c).length} mots` : "J'apprends le texte"}</a><a class="btn big" href="${lien(d.jour, s, d.jour === 'lundi' ? '&a=ecrire' : '&a=choisir')}">🎧 Je m'entraîne →</a></div>`, { title: d.titre });
  $('#jsem').addEventListener('change', (e) => { store.setPref('semaine', e.target.value); ouvrir(ctx, d); $('#jsem').focus(); });
  $$('[data-couleur]').forEach((x) => x.addEventListener('click', () => { setCouleur(Number(x.dataset.couleur)); ouvrir(ctx, d); $('[data-couleur][aria-pressed="true"]').focus(); }));
}
