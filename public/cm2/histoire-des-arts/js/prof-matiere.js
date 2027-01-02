// Espace enseignant : ce qui est propre à l'histoire des arts (la famille « exercices » s'occupe du reste).
import { imgSrc } from './lib.js';
export const PROF_MATIERE = {
  lignes: (ex) => (ex.fiche ? 0 : Math.min(10, Math.round(ex.items.length * (ex.long ? 2 : 1)))),
  lignesBex: 6, zoomMin: 1.17, zoomMax: 2.2,
  ligneCahier: (ex, it, { typo }) => typo(it.cahier ?? it.c),
  /** Une fiche d'histoire des arts choisie en BEX (paysage) : l'œuvre ou le cadre, le cartel, et des lignes. */
  recto: (ex, { titre, consigne }) => (ex.fiche ? `<section class="bsheet brecto" data-n="${ex.n}"><header class="btop"><span class="logo" aria-hidden="true"></span><b>Histoire des arts</b><span class="bsub">${titre}</span><span class="bnum">${ex.n}</span></header><div class="bbody"><article class="xex" data-n="${ex.n}"><p class="xcons">${consigne}</p>${ex.bex}<div class="xlines" aria-hidden="true">${'<div class="xline"></div>'.repeat(5)}</div></article></div></section>` : undefined),
  /** Fiches de QCM : l'œuvre est imprimée en petit quand il faut la regarder pour répondre. */
  lireQcm: ([q, ok, autres, why, image, id]) => ({ q, choix: [ok, ...autres], why, fig: image ? `<img class="fqo" src="${imgSrc(`s${id}-p`)}" alt="">` : '' }),
};
