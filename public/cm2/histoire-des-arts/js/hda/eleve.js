// Les pages de l'élève : la semaine et ses étapes, l'aide pour écrire, le musée de la classe et la frise des œuvres.
import { $, esc, semaineCourante, dansHub, dansPont } from './commun.js';
import { oeuvreHtml, cartelHtml, friseHtml, videosHtml, vignette } from './images.js';
import { vues } from './rideau.js';
import { LISTE, SEMAINES } from '../oeuvres/index.js';

/** Les bonus proposés par « Je révise, je mémorise ». */
export const BONUS = [
  { id: 'musee-de-la-classe', titre: 'Le musée de la classe', ico: '🖼️', classe: 'Les œuvres déjà découvertes, à regarder ensemble.', texte: 'Toutes les œuvres que j’ai déjà découvertes.' },
  { id: 'frise-des-oeuvres', titre: 'La frise des œuvres', ico: '⏳', classe: 'Les œuvres rangées, de la Préhistoire à aujourd’hui.', texte: 'Je range les œuvres, de la Préhistoire à aujourd’hui.' },
];
const pied = () => (dansHub() ? '<div class="actions"><a class="btn big" href="#accueil">Terminer</a></div>' : '<div class="actions"><a class="btn ghost" href="#accueil">← Toutes les semaines</a></div>');

/** Un lien vers la dictée de la même semaine, seulement si Dictées est sur le même site. */
let DICTEES = null;
async function lienDictee(s) {
  if (dansHub() || dansPont() || !/\/histoire-des-arts\/(index\.html)?$/.test(location.pathname)) return;
  try { DICTEES ??= (await fetch('../dictees/js/reglages.js', { method: 'HEAD' })).ok; } catch { DICTEES = false; }
  const z = $('#hdictee'); if (DICTEES && z) { z.hidden = false; z.innerHTML = `<a class="btn ghost" href="../dictees/#semaine?n=${s.id}">✏️ La dictée de la même semaine</a>`; }
}
export function pageSemaine(ctx) {
  if (dansHub()) { location.replace('#accueil'); return; }
  const s = semaineCourante(); ctx.mount(null);
  const etape = (n, titre, texte, boutons, cls = '') => `<li class="hetape ${cls}"><span class="hnum" aria-hidden="true">${n}</span><div><h2>${titre}</h2><p>${texte}</p>${boutons ? `<div class="actions">${boutons}</div>` : ''}</div></li>`;
  const a = (h, t, plein = false) => `<a class="btn${plein ? '' : ' ghost'}" href="${h}">${t}</a>`;
  ctx.setView(`<p class="dretour"><a href="#accueil">← Toutes les semaines</a></p><p class="dsem">Semaine ${s.n}</p><h1>${esc(s.court)}</h1><p class="lead">Je suis les étapes, dans l’ordre.</p>
    <ol class="hsteps">
      ${etape(1, 'Je dessine', 'En classe, j’écoute le texte et je dessine ce que j’imagine. Je garde mon dessin.', '')}
      ${etape(2, 'Je découvre', `${s.ecoute ? 'J’écoute l’œuvre.' : 'Je regarde l’œuvre.'} Je lis son cartel et je retiens l’essentiel.`, a(`#apprendre?n=${s.id}&go=1`, 'Je découvre l’œuvre', true))}
      ${etape(3, 'J’écris', 'Je présente l’œuvre, je la décris et je dis ce que je ressens. J’écris dans mon cahier.', a(`#ecrire?n=${s.id}`, 'Des idées et des mots', true))}
      ${etape(4, 'Je m’entraîne', 'Je fais des exercices sur l’œuvre, son cartel et la frise.', a(`#entrainer?n=${s.id}`, 'Je m’entraîne', true))}
      ${etape(5, 'Je révise', 'Je réponds à des questions pour mémoriser.', a(`#reviser?n=${s.id}`, 'Je révise', true))}
      ${etape(6, 'Je vais plus loin', s.videos.some((v) => v.son) ? 'J’écoute la musique et je regarde les vidéos.' : 'Je regarde les vidéos.', videosHtml(s), 'hvid')}
    </ol><p id="hdictee" hidden></p>`, { title: `Semaine ${s.n}` });
  lienDictee(s);
}
export function pageEcrire(ctx) {
  const s = semaineCourante(); ctx.mount(null);
  const noms = { communs: 'Noms communs', propres: 'Noms propres', verbes: 'Verbes', adjectifs: 'Adjectifs', invariables: 'Mots invariables' };
  ctx.setView(`${dansHub() ? '' : `<p class="dretour"><a href="#semaine?n=${s.id}">← La semaine</a></p>`}<p class="dsem">Semaine ${s.n} · ${esc(s.court)}</p><h1>J’écris</h1><p class="lead">J’écris dans mon cahier, sous mon dessin. Les débuts de phrases et les mots sont là pour m’aider.</p>
    <div class="hecr">${s.ecrire.map((t) => `<section class="panel"><h2>${t.titre}</h2><p><b>${esc(t.q)}</b></p><p class="vnote">${esc(t.rappel)}</p><p class="hdeb">${t.debuts.map((d) => `<span>${esc(d)}</span>`).join('')}</p></section>`).join('')}</div>
    <section class="panel secret" data-o="${s.id}"><h2>La banque de mots</h2><div class="hcols">${Object.entries(s.banque).map(([c, L]) => `<section class="hcol ${c}"><h3>${noms[c]}</h3><ul>${L.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>`).join('')}</div></section>
    <div class="lecoeuvre">${oeuvreHtml(s)}<div class="secret" data-o="${s.id}">${cartelHtml(s)}</div></div>${pied()}`, { title: 'J’écris' });
}
export function musee(ctx) {
  ctx.mount(null); const V = vues();
  ctx.setView(`<h1>Le musée de la classe</h1><p class="lead">${V.length ? `J’ai découvert ${V.length} œuvre${V.length > 1 ? 's' : ''} sur 26. Les autres attendent leur tour.` : 'Le musée est encore vide. Une œuvre y entre quand je la découvre.'}</p>
    <ul class="hmusee">${LISTE.map((o) => { const s = SEMAINES[o.id]; return V.includes(o.id) && s ? `<li><a class="hcadre" href="${dansHub() ? `#apprendre?n=${o.id}&auto=1` : `#apprendre?n=${o.id}&go=1`}">${vignette(s)}<b>${esc(o.court)}</b><small>${esc(o.auteur)}<br>${esc(o.date)}</small></a></li>` : `<li><span class="hcadre vide"><span class="hq" aria-hidden="true">?</span><b>Semaine ${o.n}</b><small>à découvrir</small></span></li>`; }).join('')}</ul>${pied()}`, { title: 'Le musée de la classe' });
}
export function frise(ctx) {
  ctx.mount(null); const V = vues();
  ctx.setView(`<h1>La frise des œuvres</h1><p class="lead">${V.length ? 'Les œuvres que j’ai découvertes, rangées de la plus ancienne à la plus récente.' : 'La frise est encore vide. Une œuvre y entre quand je la découvre.'}</p>${friseHtml(V, '', { titre: false, vignettes: (o) => (SEMAINES[o.id] ? vignette(SEMAINES[o.id]) : '') })}${pied()}`, { title: 'La frise des œuvres' });
}
