// La fiche d'histoire des arts (A4) : l'œuvre ou un cadre vide, le cartel, la frise, le petit texte, et du papier Seyès à la taille du cahier.
// Utilisée par l'espace enseignant (fiches.js) et, avec une hauteur fixe, par les exercices 238 et 239 (prive/exercices.mjs) que « Dans ma classe ! » imprime.
import { esc, imgSrc } from '../lib.js';
import { lignesCartel, friseHtml } from './images.js';
import { seyes } from './seyes.js';
/** L'image, telle quelle (pas de rideau : c'est l'enseignante qui imprime). */
const image = (s) => `<img class="fimg" src="${imgSrc(`s${s.id}`)}" alt="${esc(s.image.alt)}">`;
const cartel = (s) => `<div class="fcartel"><p class="ct">${esc(s.titre)}</p>${lignesCartel(s).map(([a, b]) => `<p><b>${a} :</b> ${esc(b)}</p>`).join('')}</div>`;
/** o : { dessin : cadre vide, texte : avec le petit texte, l et h : place du Seyès en mm (h absent : ajustée à l'écran) } */
export const corpsFiche = (s, { dessin = false, texte = true, l = 190, h = 0 } = {}) => `<div class="fhaut${dessin ? ' dessin' : ''}">${dessin ? '<div class="fcadre"><span>Je colle mon dessin ici</span></div>' : image(s)}<div>${cartel(s)}${texte ? `<p class="fpres">${esc(s.presentation)}</p>` : ''}</div></div>
  <div class="ffrise">${friseHtml([s.id], s.id, { titre: false })}</div><p class="fsous">Mon texte</p><div class="fseyes">${h ? seyes(l, h) : ''}</div>`;
/** La page de garde du livret : le nom et le prénom n'y sont écrits qu'une fois, à la main. */
export const pageDeGarde = () => `<section class="hfi garde"><span class="logo" aria-hidden="true"></span><h1>Histoire des arts</h1><p class="gsous">Mon livret</p><div class="glignes">${['Nom', 'Prénom', 'Classe', 'Année scolaire'].map((x) => `<p><span>${x} :</span><i></i></p>`).join('')}</div></section>`;
export const ficheA4 = (s, o = {}) => `<section class="hfi" data-s="${s.id}"><header class="dtete"><span class="logo" aria-hidden="true"></span><span class="dt">Histoire des arts<small>Semaine ${s.n} · ${esc(s.court)}</small></span>${o.page ? '<span class="dnom">Date : ...........................</span>' : '<span class="dnom">Prénom : ........................<br>Date : ...........................</span>'}</header>${corpsFiche(s, o)}${o.page ? `<p class="fpage">${o.page}</p>` : ''}</section>`;
export const ficheDictee = (s) => `<section class="hfi dictee" data-s="${s.id}"><header class="dtete"><span class="logo" aria-hidden="true"></span><span class="dt">Dictée dessinée<small>Semaine ${s.n} · ${esc(s.court)}</small></span><span class="dnom">Pour l’enseignante</span></header>
  <h2>Je lis</h2>${s.dictee.texte.map((p) => `<p>${esc(p)}</p>`).join('')}<h2>Je dessine</h2><ul>${s.dictee.consigne.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><h2>Que ressens-tu ?</h2><ul>${s.ressenti.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>`;
export const ficheDescription = (s, D) => `<section class="hfi dictee" data-s="${s.id}"><header class="dtete"><span class="logo" aria-hidden="true"></span><span class="dt">Pour préparer la séance<small>Semaine ${s.n} · ${esc(s.court)}</small></span><span class="dnom">Pour l’enseignante</span></header>
  ${D.parties.map(([t, L]) => `<h2>${t}</h2>${L.map((p) => `<p>${p}</p>`).join('')}`).join('')}<p class="fsrc">Sources : ${D.sources.join(' ; ')}.</p></section>`;
