// Ce que les applis à documents ajoutent au moteur « supports » : tâches d'écriture « J'écris », ressources du manuel, loupe.
// Une appli sans tout cela (Compréhension) a son propre particularites.js.
import { RESSOURCES, TYPES } from './content/ressources.js';
import { DOCS } from './content/docs.js';
import { ECRIT } from './content/ecrit.js';
import { byId } from './content/notions.js';
export { ressourcesOf } from './content/ressources.js';
export { parasHtml, starsOf, repTitle, repNote, TEXTES, ecritTasks, ecritExercise, ecritPick } from './gen/ecrit.js';
export { initZoom, openZoom } from './zoom.js';

/** Points d'accroche du moteur. */
export const PLUS = {
  ecrit: true, // tâches d'écriture : S'entraîner, « En classe », bilans
  ressources: true, // vidéos et dossiers du manuel dans « En classe »
  /** Liste des supports, en bas de l'accueil : [titre, crédit]. */
  supports: () => DOCS.map((d) => [d.titre, d.credit]),
};
/** Anciens numéros de notions dans les adresses : aucun. */
export const codeDe = (id) => id;

// ───────────────────────── Ressources complémentaires (liens du manuel) ─────────────────────────
const docTitre = { ...Object.fromEntries(DOCS.map((d) => [d.id, d.titre])), ...Object.fromEntries(ECRIT.map((t) => [`ecrit:${t.id}`, (t.q || '').replace(/ — .*/, '')])) };
const escR = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export function resLink(r, withDoc = true) {
  const t = TYPES[r.type] || TYPES.video;
  return `<li><a class="res" href="${escR(r.url)}" target="_blank" rel="noopener noreferrer">
    <span class="res-ico" aria-hidden="true">${t.ico}</span>
    <span class="res-t">${r.titre}<small>${t.label} · ${r.source}${withDoc && r.doc ? ` · avec « ${docTitre[r.doc] || r.doc} »` : ''}${r.manuel ? ` · manuel : ${r.manuel}` : ''}</small>${r.note ? `<em>${r.note}</em>` : ''}</span>
    <span class="res-go" aria-hidden="true">↗</span><span class="sr-only"> (nouvel onglet)</span></a></li>`;
}
export function resSetupHtml(ids) {
  const groups = ids.map((id) => [id, RESSOURCES.filter((r) => r.notion === id)]).filter(([, l]) => l.length);
  if (!groups.length) return '<p class="vnote">Choisis une notion pour voir ses ressources.</p>';
  return groups.map(([id, l]) => `<details class="res-group"${groups.length <= 2 ? ' open' : ''}><summary><b>${byId[id].n}</b> ${byId[id].short} <small>(${l.length})</small></summary><ul class="res-list">${l.map((r) => resLink(r)).join('')}</ul></details>`).join('');
}
