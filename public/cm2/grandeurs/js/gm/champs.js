// Types de réponses. Chaque type : html(c), fin, monter(root, c), lire(root, c), verifier(P, c, val), texte(c) (réponse attendue, HTML), dit(c, val) (réponse de l'élève, HTML).
// Les nombres sont comparés exactement (dec.js) ; jamais de virgule flottante.
// Les modules interactifs (montre, caisse, tableau de conversion…) arrivent à l'étape 3 : ils fourniront aussi une valeur vérifiée ici.
import { esc, md } from './texte.js';
import { lire, ecrire, egal, decimalesEcrites, eurosEtCentimes, dureeTexte } from './dec.js';
import { fig } from '../rep/index.js';

const vide = (m = 'Écris ta réponse.') => ({ ok: false, code: 'vide', msg: m }), illis = (m) => ({ ok: false, code: 'illisible', msg: m }), bon = (msg = '') => ({ ok: true, code: 'ok', msg }), faux = (msg, code = 'faux') => ({ ok: false, code, msg });
const inp = (c, cls = '', mode = 'text') => `<input type="text" inputmode="${mode}" autocomplete="off" spellcheck="false" class="blank-in ${cls}" data-f="${c.id}" aria-label="${esc(c.label.replace(/\*\*|==/g, ''))}">`;
const zone = (root, c) => root.querySelector(`[data-z="${c.id}"]`), lit = (root, c) => root.querySelector(`[data-f="${c.id}"]`).value.trim();
/** Nombre écrit par l'élève, sans l'unité s'il l'a recopiée. { x, u } ; x = null si illisible. */
function lireMesure(s) {
  const m = String(s).trim().match(/^(.*?)\s*([a-zA-Z€]+[²2]?|²)?$/);
  return { x: lire(m[1]), u: m[2] ? m[2].replace(/2$/, '²') : null, brut: m[1] };
}
/** Pièges : [[valeur (texte), message]] ; la première valeur égale à la réponse donne le message. */
const piege = (c, x) => (c.pieges || []).find(([v]) => lire(String(v)) && egal(lire(String(v)), x));

export const CHAMPS = {
  /** Réponse libre, rédigée (exercices du manuel, espace enseignant) : affichée seulement, jamais corrigée par l'application. */
  libre: {
    html: (c) => `<label class="champ"><span>${md(c.label)}</span>${inp(c)}`, fin: '</label>', lire: lit, texte: (c) => md(c.rep), dit: (c, v) => esc(v),
    verifier: () => bon(),
  },
  /** Nombre entier (nombre de pièces, de carreaux…). */
  entier: {
    html: (c) => `<label class="champ court${c.ligne ? ' en-ligne' : ''}"><span>${md(c.label)}</span><span class="mes">${inp(c, 'ct', 'numeric')}${c.u ? ` <b>${md(c.u)}</b>` : ''}</span>`, fin: '</label>', lire: lit, texte: (c) => `${ecrire(lire(String(c.rep)))}${c.u ? `\u00a0${md(c.u)}` : ''}`, dit: (c, v) => esc(v),
    verifier(P, c, s) { if (!s) return vide(); const { x } = lireMesure(s); if (!x || x.d) return illis('Écris un nombre entier, en chiffres.'); if (egal(x, lire(String(c.rep)))) return bon(); const p = piege(c, x); return faux(p ? p[1] : c.msg || 'Recompte lentement.', p ? 'piege' : 'faux'); },
  },
  /** Nombre décimal avec son unité (affichée à côté de la case). c.rep : '3 500' ; c.u : 'm'. */
  nombre: {
    html: (c) => `<label class="champ${c.ligne ? ' en-ligne' : ''}"><span>${md(c.label)}</span><span class="mes">${inp(c, 'ct nb', 'decimal')} <b>${esc(c.u || '')}</b></span>`, fin: '</label>', lire: lit,
    texte: (c) => `${ecrire(lire(c.rep))}${c.u ? `\u00a0${esc(c.u)}` : ''}`, dit: (c, v) => `${esc(v)}${c.u && !/[a-zA-Z€]$/.test(v) ? `\u00a0${esc(c.u)}` : ''}`,
    verifier(P, c, s) {
      if (!s) return vide();
      const { x, u, brut } = lireMesure(s);
      if (/^[,.]/.test(brut)) return illis('Écris le chiffre des unités avant la virgule : 0,5 et non ,5.');
      if (!x) return illis('Écris un nombre, avec une virgule si besoin (par exemple 3,5).');
      if (u && c.u && u.toLowerCase() !== c.u.toLowerCase()) return faux(`L’unité demandée est le ${c.u}. Tu as écrit ${u}.`, 'unite');
      if (egal(x, lire(c.rep))) return bon(decimalesEcrites(brut) > lire(c.rep).d ? `On peut écrire ${ecrire(lire(c.rep))} : les zéros à la fin de la partie décimale ne servent à rien.` : '');
      const p = piege(c, x); return faux(p ? p[1] : c.msg || 'Vérifie ton calcul.', p ? 'piege' : 'faux');
    },
  },
  /** Somme d'argent en euros et centimes : deux cases (… € et … c). c.rep : centimes. */
  euros: {
    html: (c) => `<div class="champ${c.ligne ? ' en-ligne' : ''}"><span>${md(c.label)}</span><span class="mes eur" data-z="${c.id}"><input type="text" inputmode="numeric" autocomplete="off" class="blank-in ct ce" data-f="${c.id}" data-p="e" aria-label="${esc(c.label.replace(/\*\*|==/g, ''))} : les euros"> <b>€ et</b> <input type="text" inputmode="numeric" autocomplete="off" class="blank-in ct ce" data-p="c" aria-label="les centimes"> <b>c</b></span>`, fin: '</div>',
    lire: (root, c) => { const z = zone(root, c); return [z.querySelector('[data-p="e"]').value.trim(), z.querySelector('[data-p="c"]').value.trim()]; },
    texte: (c) => eurosEtCentimes(c.rep), dit: (c, v) => `${esc(v[0] || '0')}\u00a0€ et ${esc(v[1] || '0')}\u00a0c`,
    verifier(P, c, [e, ct]) {
      if (!e && !ct) return vide('Écris les euros et les centimes (0 s’il n’y en a pas).');
      if (!/^\d{0,4}$/.test(e) || !/^\d{0,3}$/.test(ct)) return illis('Écris des nombres entiers : les euros dans la première case, les centimes dans la seconde.');
      const E = Number(e || 0), Cc = Number(ct || 0);
      if (Cc >= 100) return faux(`${Cc} centimes, c’est plus d’un euro : 100 c = 1 €.`, 'piege');
      const v = E * 100 + Cc; if (v === c.rep) return bon();
      if (ct.length === 1 && E * 100 + Cc * 10 === c.rep) return faux(`Attention : ${Cc} c, c’est ${Cc} centime${Cc > 1 ? 's' : ''}. Tu voulais sans doute écrire ${Cc * 10} c.`, 'piege');
      const p = (c.pieges || []).find(([x]) => x === v); return faux(p ? p[1] : c.msg || 'Vérifie ton calcul.', p ? 'piege' : 'faux');
    },
  },
  /** Durée ou heure en heures, minutes, secondes : une case par unité (c.parts : ['h', 'min'], ['min', 's'], ['h', 'min', 's']). c.rep : secondes. */
  duree: {
    html: (c) => `<div class="champ${c.ligne ? ' en-ligne' : ''}"><span>${md(c.label)}</span><span class="mes eur" data-z="${c.id}">${c.parts.map((p, k) => `<input type="text" inputmode="numeric" autocomplete="off" class="blank-in ct ce" ${k ? '' : `data-f="${c.id}" `}data-p="${p}" aria-label="${esc(c.label.replace(/\*\*|==/g, ''))} : ${({ h: 'les heures', min: 'les minutes', s: 'les secondes' })[p]}"> <b>${p}</b>`).join(' ')}</span>`, fin: '</div>',
    lire: (root, c) => c.parts.map((p) => zone(root, c).querySelector(`[data-p="${p}"]`).value.trim()),
    texte: (c) => dureeTexte(c.rep, c.parts), dit: (c, v) => c.parts.map((p, k) => `${esc(v[k] || '0')}\u00a0${p}`).join(' '),
    verifier(P, c, v) {
      if (v.every((x) => !x)) return vide(`Remplis les cases (0 s’il n’y a rien).`);
      if (v.some((x) => x && !/^\d{1,5}$/.test(x))) return illis('Écris des nombres entiers dans les cases.');
      const n = v.map((x) => Number(x || 0)), M = { h: 3600, min: 60, s: 1 };
      const tot = n.reduce((s, x, k) => s + x * M[c.parts[k]], 0);
      const k60 = c.parts.findIndex((p, k) => k > 0 && n[k] >= 60);
      if (k60 > 0) return tot === c.rep ? faux(`${n[k60]} ${c.parts[k60]}, c’est plus d’une ${c.parts[k60] === 'min' ? 'heure' : 'minute'} : 1 ${c.parts[k60 - 1]} = 60 ${c.parts[k60]}. Convertis encore.`, 'piege') : faux(`Il ne peut pas y avoir ${n[k60]} ${c.parts[k60]} : 1 ${c.parts[k60 - 1]} = 60 ${c.parts[k60]}.`, 'piege');
      if (tot === c.rep) return bon();
      const p = (c.pieges || []).find(([x]) => x === tot); return faux(p ? p[1] : c.msg || 'Vérifie ton calcul : 1 h = 60 min et 1 min = 60 s.', p ? 'piege' : 'faux');
    },
  },
  /** Une réponse à choisir. c.opts : textes ou { rep: représentation, alt } ; c.msgs[i] : message ciblé pour la mauvaise réponse i. */
  choix: {
    html: (c) => `<div class="champ"><span>${md(c.label)}</span><span class="chx${c.long ? ' long' : ''}${c.opts.some((o) => o.rep) ? ' figs' : ''}" data-z="${c.id}" role="group" aria-label="${esc(c.label.replace(/\*\*|==/g, ''))}">${c.opts.map((o, i) => `<button type="button" class="chip${c.gros ? ' gros' : ''}" data-o="${i}" aria-pressed="false"${o.alt ? ` aria-label="${esc(o.alt)}"` : ''}>${o.rep ? fig(o.rep) : md(o)}</button>`).join('')}</span>`, fin: '</div>',
    monter(root, c) { const z = zone(root, c); z.addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (!b || z.dataset.fige) return; z.querySelectorAll('[data-o]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); z.dispatchEvent(new Event('input', { bubbles: true })); }); },
    lire: (root, c) => { const b = zone(root, c).querySelector('[aria-pressed="true"]'); return b ? Number(b.dataset.o) : null; },
    texte: (c) => (c.opts[c.rep].rep ? esc(c.opts[c.rep].alt) : md(c.opts[c.rep])), dit: (c, v) => (c.opts[v].rep ? esc(c.opts[v].alt) : md(c.opts[v])),
    verifier(P, c, v) { if (v === null) return vide('Choisis une réponse.'); return v === c.rep ? bon() : faux(c.msgs?.[v] || c.msg || 'Relis la consigne et observe encore.', c.msgs?.[v] ? 'piege' : 'faux'); },
  },
};
import { CHAMPS_MOD } from './champs-mod.js';
Object.assign(CHAMPS, CHAMPS_MOD);
export const estVide = (r) => ['vide', 'illisible'].includes(r.code);
