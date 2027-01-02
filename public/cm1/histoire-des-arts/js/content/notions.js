// Les 26 leçons, fabriquées à partir des semaines (oeuvres/sNN.js). Une semaine sans contenu s'affiche « Bientôt ».
import { LISTE, SEMAINES } from '../oeuvres/index.js';
import { oeuvreHtml, detailHtml, cartelHtml, friseHtml } from '../hda/images.js';
const h = (html) => ({ t: 'html', html });
function lecon(s) {
  const mots = `<div class="mots"><p class="hf-title">Les mots de l’œuvre</p><dl>${s.mots.map(([m, d]) => `<div><dt>${m}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`;
  return {
    retiens: {
      top: [h(`<div class="lecoeuvre">${oeuvreHtml(s)}<div class="secret" data-o="${s.id}">${cartelHtml(s)}<p class="lpres">${s.presentation}</p></div></div>`)],
      points: s.observe, idea: s.idee,
      viz: [h(mots), h(`<div class="mots"><p class="hf-title">Le sais-tu ?</p><ul>${s.savoir.map((x) => `<li>${x}</li>`).join('')}</ul></div>`), h(friseHtml([s.id], s.id))],
      traps: s.pieges, liens: s.videos,
    },
    procedure: s.methode.map(([title, text, d]) => ({ title, text, viz: [h(d ? `<div class="dets">${d.map((k) => detailHtml(s, k)).join('')}</div>` : oeuvreHtml(s, { legende: false, cls: 'moyenne' }))] })),
  };
}
export const NOTIONS = LISTE.map((o) => ({ id: o.id, n: o.n, title: o.court, short: o.court, ready: !!SEMAINES[o.id], ...(SEMAINES[o.id] ? lecon(SEMAINES[o.id]) : { retiens: { points: [], idea: '', viz: [], traps: [] }, procedure: [] }) }));
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
/** « 5 » ou « 05 » : la semaine 5. */
export const codeDe = (x) => (/^\d$/.test(x) ? `0${x}` : String(x));
