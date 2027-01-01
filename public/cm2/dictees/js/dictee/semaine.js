// La page d'une semaine : ma couleur, puis les quatre jours.
import { couleur, setCouleur, choixCouleur, ceQueFait, lien, semaineCourante, store } from './commun.js';
import { adresse } from './jours.js';
import { $$ } from '../ui.js';
import { motsDe } from '../semaines/index.js';
export function ouvrir(ctx) {
  const s = semaineCourante(), c = couleur(), b = store.getPref('bilans', {})[s.id];
  ctx.mount(null);
  const jour = (cls, j, titre, texte, boutons) => `<section class="djour ${cls}" aria-labelledby="j-${cls}"><header><span class="dj">${j}</span><h2 id="j-${cls}">${titre}</h2></header><p>${texte}</p><div class="actions">${boutons}</div></section>`;
  const a = (href, t, plein = false, extra = '') => `<a class="btn${plein ? '' : ' ghost'}" href="${href}"${extra}>${t}</a>`;
  ctx.setView(`<p class="dretour"><a href="#accueil">← Toutes les semaines</a></p>
    <p class="dsem">Semaine ${s.n}</p><h1>${s.oeuvre}</h1><p class="lead">Règle de la semaine : ${s.regle}.</p>
    <div class="dcoul"><b>Ma couleur</b>${choixCouleur(c)}<span class="vnote">${ceQueFait(c)}</span></div>
    <div class="djours">
      ${jour('lundi', 'Lundi', 'Dictée de mots', `J'apprends mes ${motsDe(s, c).length} mots, puis je les écris.`, a(lien('lundi', s), "J'apprends") + a(lien('lundi', s, '&a=ecrire'), "🎧 Je m'entraîne", true))}
      ${jour('mardi', 'Mardi', s.regle, 'Je révise la règle, puis je fais des exercices.', a(adresse(s, 'mardi', 'apprendre'), "J'apprends la leçon") + a(adresse(s, 'mardi', 'entrainer'), "Je m'entraîne", true))}
      ${jour('jeudi', 'Jeudi', 'Autodictée', "J'apprends le texte par cœur, puis je l'écris sans modèle.", a(lien('jeudi', s), "J'apprends") + a(lien('jeudi', s, '&a=choisir'), "Je m'entraîne", true))}
      ${jour('vendredi', 'Vendredi', 'Dictée préparée', b ? `Ma dictée bilan : <b>${b.pct} %</b> de mots justes.` : "J'écoute le texte et je l'écris. C'est ma dictée bilan.", a(lien('vendredi', s), "J'apprends") + a(lien('vendredi', s, '&a=choisir'), "🎧 Je m'entraîne") + a(lien('vendredi', s, '&a=bilan'), '★ Ma dictée bilan', true))}
    </div>`, { title: `Semaine ${s.n}` });
  $$('[data-couleur]').forEach((x) => x.addEventListener('click', () => { setCouleur(Number(x.dataset.couleur)); ouvrir(ctx); document.querySelector('[data-couleur][aria-pressed="true"]').focus(); }));
}
