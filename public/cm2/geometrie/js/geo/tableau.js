// Un exercice au tableau : « En classe » et exercices du manuel projetés ; instruments et solide à déplier.
import { creerTableau } from '../figures/tableau.js';
import { enonceHtml, blocs } from './exo.js';
import { CHAMPS } from './champs.js';
import { fig } from '../fig/index.js';
import { flechesHtml } from '../fig/cases.js';
import { creerOutils, appui } from './outils.js';
import { monterDeplier } from './deplier.js';
import { md, esc } from './texte.js';

const LET = 'ABCDEFGH';
/** Ce que l'élève voit d'une réponse sans pouvoir y toucher : avant la correction (énoncé, ardoise) ou avec la bonne réponse (rep). */
const sansLab = (c) => (/^(Ma réponse|Ta réponse)/.test(c.label) ? '' : `${md(c.label)} : `);
export function vueChamp(c, rep) {
  if (c.type === 'cible' || c.type === 'cibles') { const sel = rep ? (c.type === 'cibles' ? c.rep : c.fig.t === 'cases' ? c.bons[0] : c.bons) : null; return `<div class="cv"><div class="zfig" data-fige="1">${fig({ ...c.fig, jeu: !!rep, sel })}</div>${rep ? `<p class="cvr">${md(c.txt)}</p>` : ''}</div>`; }
  if (c.type === 'figures') return `<div class="cv">${c.num ? `<p class="cvl">${md(c.label)}</p>` : ''}<span class="fgs n${c.figs.length}" data-fige="1">${c.figs.map((S, i) => `<span class="fgb" aria-pressed="${!!rep && c.rep.includes(i)}"><b>${c.num ? `${i + 1})` : LET[i]}</b>${fig(S)}</span>`).join('')}</span></div>`;
  if (c.type === 'choix') return `<div class="cv">${/^(Ma réponse|Ta réponse)/.test(c.label) ? '' : `<p class="cvl">${md(c.label)}</p>`}<span class="chx${c.long ? ' long' : ''}" data-fige="1">${c.opts.map((o, i) => `<span class="chip" aria-pressed="${!!rep && i === c.rep}">${md(o)}</span>`).join('')}</span></div>`;
  if (c.type === 'ordre') return rep ? `<div class="cv">${CHAMPS.ordre.texte(c)}</div>` : `<div class="cv"><ol class="od-txt let">${c.aff.map((i, k) => `<li><b>${LET[k]}</b> ${md(c.etapes[i])}</li>`).join('')}</ol></div>`;
  if (c.type === 'trous') return rep ? `<div class="cv">${CHAMPS.trous.texte(c)}</div>` : `<div class="cv"><ol class="od-txt">${c.lignes.map((l) => `<li>${l.split(/(\{\d+\})/).map((x) => { const m = x.match(/^\{(\d+)\}$/); return m ? `<b class="trou">…</b> <small class="trch">(${c.opts[m[1]].map(esc).join(' · ')})</small>` : md(x); }).join('')}</li>`).join('')}</ol></div>`;
  if (c.type === 'trajet') return `<p class="cvr">${rep ? `${sansLab(c)}${flechesHtml(c.rep)}` : `${md(c.label)} : …`}</p>`;
  return `<p class="cvr">${rep ? `${sansLab(c)}<b>${CHAMPS[c.type].texte(c)}</b>` : `${md(c.label)} : …`}</p>`;
}
export const reponseHtml = (P) => `<div class="crep">${P.corrFig ? fig(P.corrFig) : ''}${P.trace ? blocs(P.trace.juste) : P.champs.map((c) => vueChamp(c, true)).join('')}</div>`;
export const ardoiseHtml = (P) => (P.trace ? `<p class="tracer">✏️ ${P.trace.dit || 'Trace sur ton cahier.'}</p>` : `<div class="cvs">${P.champs.map((c) => vueChamp(c, false)).join('')}</div>`);

/** Mises en page (En classe, exercices du manuel projetés) : voir figures/tableau.js. */
export const { versionsCarte, questionsDe, versionsQuestion } = creerTableau({ enonceHtml, reponseHtml, ardoiseHtml });

// ───── Instruments (O) et « Déplier » ─────
const seDeplie = (P) => !!P?.solide && P.solide.n !== 'boule';
/** Ce que la Géométrie ajoute à l'écran du tableau. T : { col, bx, actif, nb, P (exercice d'une carte), carte (la redessiner), refit }.
 *  Instruments : barre cachée, bouton ou touche O ; ils agissent sur la carte active, les tracés restent à la correction et s'effacent à l'écran suivant.
 *  Chapitre 0, en classe : le solide de l'exercice actif se déplie dans sa carte. */
export function outilsTableau(T) {
  const O = creerOutils({ pcol: T.col, actif: T.actif, nb: T.nb }); let dp = [];
  const range = () => { dp.forEach((x) => x?.destroy?.()); dp = []; };
  function deplier(k) {
    const P = T.P(k); if (!seDeplie(P)) return;
    if (dp[k]) { T.carte(k); T.refit(); return; }
    const b = T.bx(k); b.innerHTML = '<div class="tin2 dpcarte"><div></div></div>'; dp[k] = globalThis.__dp = monterDeplier(b.firstElementChild.firstElementChild, { solide: P.solide }); dp[k].jouer?.(); etat(); T.refit();
  }
  function etat() { const d = document.querySelector('.fctrl [data-a="deplier"]'); if (d) { d.hidden = !seDeplie(T.P(T.actif())); d.setAttribute('aria-pressed', String(!!dp[T.actif()])); } }
  return {
    O, appui, touches: { o: 'outils' },
    boutons: '<button class="btn ghost" data-a="outils" aria-pressed="false" title="Instruments : règle, équerre, compas, crayon (O)" aria-label="Instruments">📐<span class="lb"> Instruments</span></button>',
    boutonsExercice: T.P ? '<button class="btn ghost" data-a="deplier" aria-pressed="false" hidden title="Déplier le solide">Déplier</button>' : '',
    barre: () => O.barre(), brancher: (app) => O.brancherBarre(app, T.refit),
    nouvelEcran() { range(); O.reinit(); },
    /** Une carte est redessinée : son solide déplié est rangé. */
    carte(k) { dp[k]?.destroy?.(); dp[k] = null; },
    occupee: (k) => !!dp[k], etat, maj: () => O.maj(), avant: () => O.poser(), apres: () => O.rendre(),
    agir(a, k) { if (a === 'outils') O.ouvrir(); else if (a === 'deplier') deplier(k); else return false; return true; },
    /** Échap : range d'abord les instruments. */
    echap() { if (!O.E.ouvert) return false; O.ouvrir(false); return true; },
    detruire: range,
  };
}
