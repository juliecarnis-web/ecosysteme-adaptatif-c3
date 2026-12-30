// Espace enseignant : ce qui est propre au calcul posé (les opérations dessinées dans les corrections).
import { buildQ } from './content/qcm.js';
import { esc } from './lib.js';
import { versoSvg, setMeasure } from './pose/seyes.js';
import { itemLayout, itemLines } from './pose/bex.js';
import { gridHtml } from './pose/grid.js';

const texte = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export const PROF_MATIERE = {
  /** QCM : les calculs et leurs réponses fausses sont fabriqués par buildQ. */
  lireQcm: (it) => { const Q = buildQ(it); return { q: texte(Q.q), choix: Q.choices.map(texte), why: texte(Q.why) }; },
  /** Correction au TNI : les opérations posées complètes (retenues comprises), côte à côte. */
  correctionTni: (ex) => (ex.ops ? `<div class="pgrids">${ex.ops.map((it) => `<figure class="pgf">${it[0] ? `<figcaption>${it[0]}</figcaption>` : ''}${gridHtml(itemLayout(it), { mode: 'static' })}</figure>`).join('')}</div>` : ''),
  /** Verso du BEX : opérations écrites en cursive, un chiffre par carreau (pose/seyes.js), au plus grand zoom qui tient.
   *  Renvoie null pour un exercice sans opération posée : le socle dessine alors son verso habituel. */
  verso(ex, { titre, chapitre }) {
    if (!ex.ops) return null;
    const cv = document.createElement('canvas').getContext('2d');
    setMeasure((t, fsCar) => { cv.font = '300 100px "Playwrite FR Moderne"'; return (cv.measureText(t).width / 100) * fsCar; });
    const items = ex.ops.map((it, k) => { const L = itemLayout(it); return { label: it[0], L, lines: ex.lines?.[k] ?? itemLines(it, L) }; });
    const v = versoSvg(items, titre);
    return `<section class="bsheet bverso xverso" data-c="${ex.n}" data-z="${v.z}" data-over="${v.over}">
      <header class="btop"><span class="bsub">Correction de l’exercice</span><span class="bnum">${ex.n}</span><span class="bch">${esc(chapitre)}</span></header>
      <div class="bseyes">${v.svg}</div></section>`;
  },
};
