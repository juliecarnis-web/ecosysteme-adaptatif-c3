// L'œuvre à l'écran : cachée derrière un rideau tant qu'on n'a pas choisi de la découvrir (voir rideau.js), le cartel, les détails, la frise.
import { imgSrc, esc } from '../lib.js';
import { PERIODES, LISTE } from '../oeuvres/liste.js';
const RID = (id) => `<span class="rid"><b>🎨 As-tu fait ton dessin ?</b><button type="button" class="btn" data-rideau="${id}">Découvrir l’œuvre</button></span>`;
/** L'œuvre entière. Un clic l'ouvre en grand, la souris montre la loupe.
 *  Œuvre à écouter (s.ecoute = { url, source }) : l'image est une illustration ; un clic ouvre le lien d'écoute dans un nouvel onglet. */
export function oeuvreHtml(s, { legende = true, cls = '' } = {}) {
  const taille = `width="${s.image.l}" height="${s.image.h}" alt="${esc(s.image.alt)}"`, src = imgSrc(`s${s.id}`);
  const image = s.ecoute
    ? `<a class="ecoute" href="${s.ecoute.url}" target="_blank" rel="noopener noreferrer" aria-label="Écouter ${esc(s.ecoute.quoi)} (s’ouvre dans un nouvel onglet)"><img src="${src}" ${taille}><span class="ecb" aria-hidden="true">▶ Écouter ${esc(s.ecoute.quoi)}</span></a>`
    : `<img class="oimg" src="${src}" data-grand="${fine(s)}" ${taille}>`;
  const texte = `${s.image.legende ? esc(s.image.legende) : `${esc(s.court)}, ${esc(s.auteur)}`}. ${esc(s.image.credit)}`;
  return `<figure class="doc oeuvre ${cls}" data-o="${s.id}">${RID(s.id)}${image}${legende ? `<figcaption>${texte}</figcaption>` : ''}</figure>`;
}
/** L'image fine, pour la loupe et les détails (la même si l'original est petit). */
const fine = (s) => imgSrc(`s${s.id}${s.image.fine === false ? '' : '-g'}`);
/** Un détail, découpé dans la grande image. */
export function detailHtml(s, k, { cls = '' } = {}) {
  const d = s.details[k], { l, h } = s.image, p = (v) => `${(v * 100).toFixed(3)}%`;
  return `<figure class="doc oeuvre det ${cls}" data-o="${s.id}">${RID(s.id)}<span class="dcoupe" style="aspect-ratio:${d.w}/${d.h};--r:${(d.w / d.h).toFixed(3)}"><img src="${fine(s)}" alt="Un détail de l’œuvre" style="width:${p(l / d.w)};left:-${p(d.x / d.w)};top:-${p(d.y / d.h)};height:${p(h / d.h)}"></span></figure>`;
}
/** Le nom des lignes du cartel change pour une musique ou un site : s.noms. */
export const nomsCartel = (s) => ({ auteur: 'Artiste', date: 'Date', technique: 'Technique', lieu: 'Lieu', dimensions: 'Dimensions', ...s.noms });
export const lignesCartel = (s) => { const N = nomsCartel(s); return [[N.auteur, s.auteur], [N.date, s.date], [N.technique, s.technique], ...(s.dimensions ? [[N.dimensions, s.dimensions]] : []), [N.lieu, s.lieu]]; };
/** Petite image pour le musée et la frise. */
export const vignette = (s) => `<img src="${imgSrc(`s${s.id}-p`)}" alt="" loading="lazy">`;
export const cartelHtml = (s, lignes = lignesCartel(s)) => `<div class="cartel"><p class="ct">${esc(s.titre)}</p><dl>${lignes.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div>`;
/** Dans un exercice, le cartel attend lui aussi derrière le rideau. */
export const cartelCache = (s, lignes) => `<figure class="doc oeuvre pcart" data-o="${s.id}">${RID(s.id)}${cartelHtml(s, lignes)}</figure>`;
/** La frise : une seule flèche du temps, sans coupure, en cinq grandes périodes. Un repère montre où se place chaque œuvre dans sa période. Seules les œuvres demandées y sont écrites ; celle de la semaine est mise en avant.
 *  Sur les fiches imprimées elle reste toujours horizontale ; sur un téléphone, la flèche descend. */
const BORNES = { prehistoire: [-20000, -3300], antiquite: [-3300, 476], moyenage: [476, 1492], modernes: [1492, 1789], contemporaine: [1789, 2030] };
const place = (o) => { const [a, b] = BORNES[o.periode]; return Math.round(Math.max(4, Math.min(92, ((o.an - a) / (b - a)) * 100))); };
export function friseHtml(ids, courante = '', { vignettes = null, titre = true } = {}) {
  const L = LISTE.filter((o) => ids.includes(o.id)).sort((a, b) => a.an - b.an);
  return `<div class="hfrise-wrap">${titre ? '<p class="hf-title">La frise des œuvres</p>' : ''}<ol class="hfrise cinq">${PERIODES.map((p) => { const O = L.filter((o) => o.periode === p.id); return `<li class="${O.some((o) => o.id === courante) ? 'ici' : ''}"><b class="per"><span>${p.nom}</span>${O.map((o) => `<i class="rep${o.id === courante ? ' oui' : ''}" style="--p:${place(o)}%"></i>`).join('')}</b><small>${p.repere}</small>${O.map((o) => `<span class="hfo${o.id === courante ? ' oui' : ''}">${vignettes?.(o) ?? ''}<span>${o.id === courante ? '★ ' : ''}${esc(o.court)}<small>${esc(o.date)}</small></span></span>`).join('')}</li>`; }).join('')}</ol><p class="hf-note">Le temps avance dans le sens de la flèche. Les périodes ne sont pas à l’échelle.</p></div>`;
}
export const videosHtml = (s) => `<ul class="res-list">${s.videos.map((v) => `<li>${lienVideo(v)}</li>`).join('')}</ul>`;
export const lienVideo = (v) => `<a class="res" href="${v.url}" target="_blank" rel="noopener noreferrer"><span class="res-ico" aria-hidden="true">${v.son ? '🎧' : v.musee ? '🖼️' : '🎬'}</span><span class="res-t">${esc(v.titre)}<small>${esc(v.source)}, s’ouvre dans un nouvel onglet</small></span><span class="res-go" aria-hidden="true">↗</span></a>`;
