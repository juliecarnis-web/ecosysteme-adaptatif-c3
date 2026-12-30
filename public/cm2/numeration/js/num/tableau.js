// Un exercice au tableau : « En classe » et exercices du manuel projetés.
import { enonceHtml, consigneHtml, reponseHtml, avecDessin } from './exo.js';
import { construire } from './manuel.js';

/** « Énoncé, puis correction » : rien de plus que l'énoncé. */
export const ardoiseHtml = () => '';
/** En classe : mises en page à essayer, de la plus complète à la plus resserrée. Sans correction, l'énoncé reste en place (saisie en cours). */
export function versionsCarte(P, corrige, dessin) {
  if (corrige && dessin) return avecDessin(P, enonceHtml(P), consigneHtml(P), reponseHtml(P, true));
  if (corrige) return ['', ' serre'].map((z) => ({ cle: `c${z}`, html: `<div class="ten">${enonceHtml(P)}${reponseHtml(P)}</div>`, cls: `tcorr rcl${z}` }));
  return ['', 'cote', 'serre', 'serre cote'].map((c) => ({ cle: `e${c}`, cls: c }));
}
/** Exercice du manuel : ses questions [{ lettre, P, enonce }]. */
export const questionsDe = construire;
export function versionsQuestion({ P, enonce }, { ex, corrige, dessin }) {
  const e = `<div class="pfig">${enonce}</div>`;
  if (!corrige) return [{ cle: 'e', html: e, cls: '' }, { cle: 'es', html: e, cls: 'serre' }];
  if (dessin) return avecDessin(P, e, '', reponseHtml(P, true, !!ex.droite));
  const h = `<div class="ten">${e}${reponseHtml(P, false, !!ex.droite)}</div>`; return ['', ' serre'].map((z) => ({ cle: `c${z}`, html: h, cls: `tcorr rcl${z}` }));
}
