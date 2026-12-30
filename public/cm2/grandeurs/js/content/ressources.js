// Ressources : les vidéos et sites du manuel « Dans mon cahier – Grandeurs et mesures », chapitre par chapitre.
// Liens relevés dans le PDF du manuel (vignette d'ouverture de chaque chapitre). Paramètres de suivi retirés (?si=…).
// Titres : d'après l'adresse de la page (à vérifier, README). La rubrique reste masquée pour un chapitre sans lien.
export const TYPES = { video: { ico: '🎬', label: 'Vidéo' }, site: { ico: '🧩', label: 'À manipuler en ligne' } };
const L = (notion, type, titre, url) => ({ notion: String(notion), type, titre, url, source: /youtu/.test(url) ? 'YouTube' : new URL(url).hostname.replace(/^www\./, '') });
const FOND = 'https://lesfondamentaux.reseau-canope.fr';
export const RESSOURCES = [
  L(0, 'video', 'Les fondamentaux (Canopé) : grandeurs et mesures', `${FOND}/discipline/mathematiques/grandeurs-et-mesures`),
  L(1, 'video', 'Les fondamentaux (Canopé) : la monnaie', `${FOND}/discipline/mathematiques/grandeurs-et-mesures/la-monnaie`),
  L(2, 'video', 'Les fondamentaux (Canopé) : la monnaie', `${FOND}/discipline/mathematiques/grandeurs-et-mesures/la-monnaie`),
  L(3, 'video', 'Les fondamentaux (Canopé) : mesures de durée', `${FOND}/discipline/mathematiques/grandeurs-et-mesures/mesures-de-duree`),
  L(4, 'video', 'Les fondamentaux (Canopé) : mesures de masse', `${FOND}/discipline/mathematiques/grandeurs-et-mesures/mesures-de-masse`),
  L(5, 'video', 'Les contenances (vidéo)', 'https://youtu.be/ZAQxUayXpBc'),
  L(6, 'video', 'Les fondamentaux (Canopé) : calculer des périmètres', `${FOND}/video/mathematiques/grandeurs-et-mesures/aires-et-perimetres/calculer-des-perimetres`),
  L(7, 'video', 'Les fondamentaux (Canopé) : comparer des aires', `${FOND}/video/mathematiques/grandeurs-et-mesures/aires-et-perimetres/comparer-des-aires`),
  L(8, 'video', 'Les fondamentaux (Canopé) : différencier aire et périmètre', `${FOND}/video/mathematiques/grandeurs-et-mesures/aires-et-perimetres/differencier-aire-et-perimetre`),
];
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export function resLink(r) {
  const t = TYPES[r.type];
  return `<li><a class="res" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><span class="res-ico" aria-hidden="true">${t.ico}</span>
    <span class="res-t">${esc(r.titre)}<small>${t.label} · ${r.source}</small></span><span class="res-go" aria-hidden="true">↗</span><span class="sr-only"> (nouvel onglet)</span></a></li>`;
}
export function resGroupsHtml(NOTIONS, ids = null) {
  return NOTIONS.filter((n) => !ids || ids.includes(n.id)).map((n) => [n, RESSOURCES.filter((r) => r.notion === n.id)]).filter(([, l]) => l.length)
    .map(([n, l]) => `<details class="res-group"${ids ? ' open' : ''}><summary><b>${n.n}</b> ${esc(n.title)} <small>(${l.length})</small></summary><ul class="res-list">${l.map(resLink).join('')}</ul></details>`).join('');
}
/** Y a-t-il des ressources (pour un chapitre, ou en tout) ? */
export const aDesRessources = (id = null) => RESSOURCES.some((r) => id === null || r.notion === id);
