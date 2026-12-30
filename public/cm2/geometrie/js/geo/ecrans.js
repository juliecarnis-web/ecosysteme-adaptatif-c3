// Les deux modules de la Géométrie : « Déplier un solide » (chapitre 0) et « Tracer un polygone » (chapitres 4 et 5), leurs adresses et leurs liens.
import { byId } from '../content/notions.js';
import { monterDeplier } from './deplier.js';
import { monterTracer } from './tracerpoly.js';

function depliage(ctx, titre, texte, retour, lib) { ctx.setView(`<h1>${titre}</h1><p class="lead"><a href="${retour}">${lib}</a> · <b>Chapitre 0</b> : ${byId['0'].short}. ${texte}</p><section class="panel deplier" aria-labelledby="dpt"><h2 id="dpt">Déplier un solide</h2><div id="dp"></div></section>`, { title: titre }); ctx.mount(globalThis.__dp = monterDeplier(document.getElementById('dp'))); }
function tracage(ctx, titre, texte, retour, lib, ch) { const c = ch === '4' ? '4' : '5'; ctx.setView(`<h1>${titre}</h1><p class="lead"><a href="${retour}">${lib}</a> · <b>Chapitre ${c}</b> : ${byId[c].short}. ${texte}</p><section class="panel deplier tracer" aria-labelledby="tpt"><h2 id="tpt">Tracer un polygone</h2><div id="tp"></div></section>`, { title: titre }); ctx.mount(globalThis.__tp = monterTracer(document.getElementById('tp'))); }

/** Adresses : #entrainer?outil=…, #classe?outil=…, #solides et #polygones (bonus). */
export function route(path, ctx, p) {
  const o = p.get('outil'), n = p.get('n');
  if (path === 'solides') depliage(ctx, 'Manipuler les solides', 'Fais glisser le dessin pour le tourner, puis le curseur pour le déplier.', '#accueil', '← Accueil');
  else if (path === 'polygones') tracage(ctx, 'Tracer un polygone', 'Regarde la construction étape par étape, puis refais-la sur ton cahier.', '#accueil', '← Accueil', '5');
  else if (path === 'entrainer' && o === 'deplier') depliage(ctx, 'S’entraîner', 'Fais glisser le dessin pour le tourner.', '#entrainer?n=0', '← Les exercices');
  else if (path === 'entrainer' && o === 'tracer') tracage(ctx, 'S’entraîner', 'Regarde la construction étape par étape, puis refais-la sur ton cahier.', `#entrainer?n=${n || '5'}`, '← Les exercices', n);
  else if (path === 'classe' && o === 'deplier') depliage(ctx, 'En classe', 'Faites glisser le dessin pour le tourner.', '#classe?n=0', '← En classe');
  else if (path === 'classe' && o === 'tracer') tracage(ctx, 'En classe', 'Déroulez la construction étape par étape au tableau.', '#classe', '← En classe', n);
  else return false;
  return true;
}
/** Liens proposés selon les chapitres choisis. */
export const outilsEntrainer = (chs) => `${chs.includes('0') ? '<div class="panel dp-lien"><h2>Chapitre 0 : déplier un solide</h2><p>Ouvre un solide jusqu’à son patron, tourne-le et cherche ses autres patrons.</p><a class="btn ghost" href="#entrainer?n=0&outil=deplier">Déplier un solide →</a></div>' : ''}
      ${chs.some((c) => c === '4' || c === '5') ? `<div class="panel dp-lien"><h2>Chapitre ${chs.includes('5') ? '5' : '4'} : tracer un polygone</h2><p>Regarde la construction étape par étape, avec la règle, l’équerre et le compas.</p><a class="btn ghost" href="#entrainer?n=${chs.includes('5') ? '5' : '4'}&outil=tracer">Tracer un polygone →</a></div>` : ''}`;
