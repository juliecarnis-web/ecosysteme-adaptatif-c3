// Un exercice du manuel tel qu'il est imprimé (fiche A4 et recto des BEX).
import { chapOf } from './manuel.js';

/** classe : style des fiches de l'appli ; questionsHtml(P, lignes) : ses questions ; mesurer : chapitres dont les figures ne sont jamais réduites. */
export function creerFiche({ classe, md, esc, typo, enonceHtml, questionsHtml, mesurer = [] }) {
  const itemHtml = (chapitre, { lettre, P }, li) => `<section class="xit">${lettre ? `<b class="xlet">${lettre})</b>` : ''}<div class="xfig">${enonceHtml({ ...P, consigne: P.consigne === chapitre.consigne ? '' : P.consigne })}${questionsHtml(P, li)}</div></section>`;
  const article = (ex, chapitre, li, titre) => `<article class="xex ${classe} xc${chapOf(ex.n)}" data-n="${ex.n}">${titre}<p class="xcons">${md(chapitre.consigne)}</p><div class="xitems n${ex.items.length}">${ex.items.map((it) => itemHtml(chapitre, it, li)).join('')}</div></article>`;
  /** chapitre : { titre, consigne } ; li : avec des lignes pour répondre. */
  const articleHtml = (ex, chapitre, li) => article(ex, chapitre, li, `<header class="xh"><span class="xn">${ex.n}</span><span class="xsf">${typo(esc(chapitre.titre))}</span></header>\n      `);
  const rectoHtml = (ex, chapitre) => article(ex, chapitre, false, '');
  /** Recto des BEX : texte le plus grand possible, figures en taille réelle, puis le cadre de travail s'il reste de la place. */
  function ajusterRecto(r, box, work) {
    const ok = () => box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1 && [...box.querySelectorAll('svg, .xz')].every((g) => { const a = g.getBoundingClientRect(), b = box.getBoundingClientRect(); return a.right <= b.right + 1 && a.bottom <= b.bottom + 1; });
    const ajuster = () => { let z = 2; box.style.setProperty('--bz', z); while (!ok() && z > 1.17) { z = Math.max(1.17, Math.round((z - 0.05) * 100) / 100); box.style.setProperty('--bz', z); } return z; };
    if (work) work.hidden = false; let z = ajuster();
    if (work && (!ok() || z < 1.3)) { work.hidden = true; z = ajuster(); }
    // Si l'exercice ne tient pas, les figures sont réduites (jamais sous 60 %), sauf aux chapitres où l'on mesure sur la figure.
    const G = [...box.querySelectorAll('svg.fsvg[data-cm]')]; let f = 1;
    if (!ok() && !mesurer.includes(chapOf(r.dataset.n))) { while (!ok() && f > 0.6) { f = Math.round((f - 0.05) * 100) / 100; G.forEach((g) => { g.style.width = `${Math.round(Number(g.dataset.cm) * f * 100) / 100}cm`; }); z = ajuster(); } }
    r.dataset.reduit = String(f);
    return { z, ok };
  }
  return { articleHtml, rectoHtml, ajusterRecto };
}
