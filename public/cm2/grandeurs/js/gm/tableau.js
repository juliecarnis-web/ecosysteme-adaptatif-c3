// Un exercice au tableau : « En classe » et exercices du manuel projetés.
import { creerTableau } from '../figures/tableau.js';
import { enonceHtml, blocs } from './exo.js';
import { CHAMPS } from './champs.js';
import { CHAMPS_MOD } from './champs-mod.js';
import { fig } from '../rep/index.js';
import { tenir } from './tenir.js';
import { md } from './texte.js';

export const estModule = (P) => P.champs.some((c) => CHAMPS_MOD[c.type]);

/** Ce que les élèves voient d'une réponse sans pouvoir y toucher : avant la correction (énoncé, ardoise) ou avec la bonne réponse (rep). */
const lab = (c) => (c.label && !/^(Ma réponse|Ta réponse)/.test(c.label) ? md(c.label) : '');
const opt = (o) => (o && o.rep ? fig(o.rep) : md(o));
export function vueChamp(c, rep) {
  if (CHAMPS_MOD[c.type]) return rep ? `<div class="cv cvmod">${lab(c) && !(c.label || '').includes('…') ? `<p class="cvl">${lab(c)}</p>` : ''}${CHAMPS[c.type].texte(c)}</div>` : '';
  if (c.type === 'choix') return `<div class="cv">${lab(c) ? `<p class="cvl">${lab(c)}</p>` : ''}<span class="chx${c.long ? ' long' : ''}${c.opts.some((o) => o.rep) ? ' figs' : ''}" data-fige="1">${c.opts.map((o, i) => `<span class="chip" aria-pressed="${!!rep && i === c.rep}">${opt(o)}</span>`).join('')}</span></div>`;
  const L = lab(c), sep = /[:=à]\s*$/.test(c.label || '') ? ' ' : ' : ';
  if (rep && L.includes('…')) return `<p class="cvr">${L.replace('…', `<b>${CHAMPS[c.type].texte(c)}</b>`)}</p>`; // « 1 pièce de 10 c = … pièces de 5 c » : la réponse à la place des points
  return `<p class="cvr">${rep ? `${L ? `${L}${sep}` : ''}<b>${CHAMPS[c.type].texte(c)}</b>` : `${L || 'Réponse'}${sep}…`}</p>`;
}
export const reponseHtml = (P) => `<div class="crep">${P.trace ? blocs(P.trace.juste) : P.champs.map((c) => vueChamp(c, true)).join('')}</div>`;
export const ardoiseHtml = (P) => (P.trace ? `<p class="tracer">✏️ ${P.trace.dit || 'Sur ton cahier.'}</p>` : `<div class="cvs">${P.champs.map((c) => vueChamp(c, false)).join('')}</div>`);

const mises = creerTableau({ enonceHtml, reponseHtml, ardoiseHtml });
export const { questionsDe, versionsQuestion } = mises;
/** Un module à manipuler a ses propres mises en page. */
export const versionsCarte = (P, corrige, dessin, mode) => (!corrige && estModule(P) && mode === 'tableau' ? ['mcote', 'mcote serre', '', 'serre', 'cote', 'serre cote'].map((c) => ({ cle: `e${c}`, cls: c })) : mises.versionsCarte(P, corrige));
/** Une carte à manipuler trop haute : seuls les dessins du module rétrécissent (jusqu'à 45 %), jamais le texte. */
export function tenirCarte(b, versions, corrige) {
  const D = corrige ? [] : [...b.querySelectorAll('.tmod .mod svg')].filter((d) => !d.closest('button')); let z = 1;
  const taille = (f) => D.forEach((d) => { if (f === 1) { d.style.width = ''; d.style.maxWidth = ''; return; } d.dataset.w0 ||= d.getBoundingClientRect().width / (parseFloat(b.firstElementChild.style.zoom) || 1); d.style.maxWidth = 'none'; d.style.width = `${d.dataset.w0 * f}px`; });
  taille(1); while (!tenir(b, versions) && D.length && z > 0.46) { z -= 0.05; taille(z); }
}
