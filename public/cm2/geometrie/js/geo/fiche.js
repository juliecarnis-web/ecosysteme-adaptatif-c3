// Les exercices du manuel tels qu'ils sont imprimés (fiche A4 et BEX) : figures en taille réelle.
import { esc, typo, md } from './texte.js';
import { enonceHtml } from './exo.js';
import { fig } from '../fig/index.js';
import { creerFiche } from '../figures/fiche.js';
import { chapOf } from '../figures/manuel.js';
import { verso as versoCahier } from './verso.js';

const LARGEUR = 186; // largeur utile de la fiche A4 (mm)
/** Question telle qu'elle est écrite sur la fiche : son libellé, puis une ligne (option) ; les choix et les figures proposées restent visibles. */
function questionsHtml(P, lignes) {
  if (P.trace) return lignes ? '<div class="xz"><span>Ma réponse</span></div>' : '';
  return `<div class="xqs">${P.champs.map((c) => {
    if (c.type === 'figures') return `<div class="xq"><p>${md(c.label)}</p><div class="xfgs">${c.figs.map((S, i) => `<span class="xfgb"><b>${c.num ? `${i + 1})` : 'ABCDEFGH'[i]}</b>${fig(S)}</span>`).join('')}</div></div>`;
    if (c.type === 'choix' && !/^(Ma réponse|Ta réponse)/.test(c.label)) return `<div class="xq"><p>${md(c.label)} ${lignes ? '<i class="xl"></i>' : ''}</p></div>`;
    return `<div class="xq"><p>${md(c.label)}${lignes ? ' <i class="xl"></i>' : ''}</p></div>`;
  }).join('')}</div>`;
}
/** Figures en taille réelle : 1 unité = 1 cm (1 carreau = 8 mm, comme le Seyès). Renvoie les figures trop larges pour la feuille. */
export function tailleReelle(root) {
  const trop = [];
  root.querySelectorAll('svg.fsvg').forEach((g) => {
    let ap = null; try { ap = JSON.parse(g.dataset.ap || 'null'); } catch { /* rien */ }
    const vb = g.viewBox.baseVal; if (!vb?.width) return;
    if (ap?.k) { const cm = (vb.width / ap.k) * (ap.u === 'carreau' ? 0.8 : 1); g.style.width = `${Math.round(cm * 100) / 100}cm`; g.style.maxWidth = 'none'; g.dataset.cm = String(cm); if (cm * 10 > LARGEUR + 0.5) trop.push(g.closest('[data-n]')?.dataset.n); }
  });
  return [...new Set(trop.filter(Boolean))];
}

export const { articleHtml, rectoHtml, ajusterRecto } = creerFiche({ classe: 'xgeo', md, esc, typo, enonceHtml, questionsHtml, mesurer: ['1'] });
export const verso = (ex, chapitre, titre) => versoCahier(ex, Number(chapOf(ex.n)), titre);
