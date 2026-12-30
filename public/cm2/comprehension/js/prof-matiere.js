// Espace enseignant : ce qui est propre à la compréhension (la famille « exercices » s'occupe du reste).
// Ne pas importer prof.js ici : il importe déjà ce fichier.
import { esc, imgSrc } from './lib.js';
import { TITRE } from './reglages.js';

const lignes = (ex, { chapitre }) => (chapitre === '0' ? 8 : chapitre === '2' ? Math.min(8, ex.items.length + 1) : 5);
// Le cinéaste (chapitre 5) : les 4 illustrations en grille 2 × 2 (images de l'appli, une par illustration) pour qu'on les voie en grand.
const ill4 = (ex) => `<div class="pgrid4">${[1, 2, 3, 4].map((i) => `<img src="${imgSrc(`c${ex.n}-${i}`)}" alt="Illustration ${i}">`).join('')}</div>`;

export const PROF_MATIERE = {
  lignes,
  zoomMin: 14 / 12, // recto des BEX : jamais sous 14 pt
  zoomMax: 2.4,
  /** Recto des BEX : le texte du manuel à gauche, la consigne et les questions à droite ; l'illustration ou la BD en grand. */
  recto(ex, { chapitre: k, titre, consigne, lignes: n }) {
    const wide = !ex.texte; // BD : l'image prend la plus grande place
    // Le titre remplace l'image de titre (chapitre 0) : toute la hauteur va au texte.
    const fig = ex.img ? `<figure class="pimg${ex.bd ? ' pbd' : ''}"><img src="${ex.img}" alt="${ex.bd ? 'Bande dessinée' : 'Illustrations'} de l’exercice ${ex.n}"></figure>`
      : ex.bdOmis ? '<p class="pomis">La bande dessinée de cet exercice n’est pas incluse dans l’aperçu de claude.ai (œuvre protégée). Elle s’imprime depuis votre site, après le mot de passe.</p>' : '';
    const left = `${ex.titre ? `<p class="ptitre">${esc(ex.titre)}</p>` : ''}${ex.texte ? `<div class="ptexte xtexte">${ex.texte}</div>` : fig}`;
    return `<section class="bsheet brecto" data-n="${ex.n}">
      <header class="btop"><span class="logo" aria-hidden="true"></span><b>${TITRE}</b><span class="bsub">Banque d’exercices · ${titre}</span><span class="bnum">${ex.n}</span></header>
      <div class="bbody${wide ? ' bwide' : ''} bch${k}">
        <div class="bcol bsup">${left}</div>
        <div class="bcol bq"><p class="xcons">${consigne}</p>
          <ol class="xql num${ex.items.length === 1 ? ' single' : ''}">${ex.items.map((it) => `<li>${it.q}</li>`).join('')}</ol>
          ${n ? `<div class="xlines" aria-hidden="true">${'<div class="xline"></div>'.repeat(k === '5' ? 2 : Math.min(5, n))}</div>` : ''}
          ${k === '5' ? ill4(ex) : ex.texte ? fig : ''}</div>
      </div>
    </section>`;
  },
};
