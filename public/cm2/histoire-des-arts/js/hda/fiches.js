// Espace enseignant : la fiche d'histoire des arts, la dictée dessinée et la description de chaque semaine, d'une à vingt-six dans un seul PDF.
import { $, $$, typo, store, imprimer } from './commun.js';
import { pageDeGarde, ficheA4, ficheDictee, ficheDescription } from './fiche.js';
import { seyes } from './seyes.js';
import { LISTE, SEMAINES, PRETES } from '../oeuvres/index.js';
import { resume, unlocked, readJson } from '../coffre.js';

const SORTES = [['fiche', 'Fiche d’histoire des arts'], ['dictee', 'Texte de la dictée dessinée'], ['description', 'Description pour préparer']];
const lire = () => { const c = { sorte: 'fiche', sel: [], dessin: false, texte: true, livret: false, ...store.getPref('fiches', {}) }; c.sel = (Array.isArray(c.sel) ? c.sel : []).filter((id) => SEMAINES[id]); if (!SORTES.some(([k]) => k === c.sorte)) c.sorte = 'fiche'; return c; };

/** La rubrique, en haut de l'espace enseignant (il est ouvert, donc le mot de passe est bon). */
export function rubriqueProf(app) {
  app.querySelector('#pman')?.closest('section')?.remove(); // cette matière n'a pas de manuel en PDF
  const c = lire(); if (!c.sel.length) c.sel = [PRETES.at(-1).id];
  const garder = () => store.setPref('fiches', c);
  const chip = (g, v, t, on) => `<button type="button" class="chip" data-f="${g}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
  const z = document.createElement('section'); z.className = 'panel'; z.id = 'hfiches'; z.setAttribute('aria-labelledby', 'hfi-h');
  const maj = () => {
    z.innerHTML = typo(`<h2 id="hfi-h">Les fiches d’histoire des arts</h2><p class="vnote">Choisis une ou plusieurs semaines : tout part dans un seul PDF.</p>
      <div class="field"><span class="lab">Je prépare</span><div class="chips">${SORTES.map(([k, t]) => chip('sorte', k, t, c.sorte === k)).join('')}</div></div>
      <div class="field"><span class="lab">Semaines</span><div class="chips hsem">${LISTE.map((o) => (SEMAINES[o.id] ? `<button type="button" class="chip" data-f="sel" data-v="${o.id}" aria-pressed="${c.sel.includes(o.id)}" title="${o.court}">${o.n}</button>` : `<span class="chip" aria-disabled="true" title="${o.court} (bientôt)">${o.n}</span>`)).join('')}<button type="button" class="chip" data-f="toutes">Toutes</button></div></div>
      ${c.sorte === 'fiche' ? `<div class="field"><span class="lab">En haut de la fiche</span><div class="chips">${chip('dessin', 'false', 'L’œuvre', !c.dessin)}${chip('dessin', 'true', 'Un cadre vide pour le dessin', c.dessin)}</div></div>
      <div class="field"><span class="lab">Petit texte de présentation</span><div class="chips">${chip('texte', 'true', 'Avec', c.texte)}${chip('texte', 'false', 'Sans', !c.texte)}</div></div>
      <div class="field"><span class="lab">Présentation</span><div class="chips">${chip('livret', 'false', 'Fiches séparées (prénom sur chaque fiche)', !c.livret)}${chip('livret', 'true', 'Livret (page de garde avec nom et prénom)', c.livret)}</div></div>` : ''}
      <div class="actions"><button type="button" class="btn big" id="hfi-go" ${c.sel.length ? '' : 'disabled'}>Préparer ${c.sel.length > 1 ? `les ${c.sel.length} feuilles` : 'la feuille'} →</button></div>`);
    $$('[data-f]', z).forEach((b) => b.addEventListener('click', () => {
      const { f, v } = b.dataset;
      if (f === 'sorte') c.sorte = v; else if (f === 'toutes') c.sel = c.sel.length === PRETES.length ? [] : PRETES.map((s) => s.id);
      else if (f === 'sel') c.sel = c.sel.includes(v) ? c.sel.filter((x) => x !== v) : [...c.sel, v].sort(); else c[f] = v === 'true';
      garder(); maj(); $(`[data-f="${f}"]${v ? `[data-v="${v}"]` : ''}`, z)?.focus();
    }));
    $('#hfi-go', z).addEventListener('click', () => { garder(); location.hash = '#fiches'; });
  };
  maj(); app.querySelector('.panel').before(z);
}
/** Dessine le Seyès dans la place qui reste en bas de chaque fiche, à la taille réelle. */
export function poserSeyes(root) {
  for (const f of $$('.hfi:not(.dictee, .garde)', root)) {
    const z = $('.fseyes', f); z.innerHTML = ''; const k = 297 / f.getBoundingClientRect().height; // mm par pixel affiché, même si l'écran réduit la feuille
    const r = z.getBoundingClientRect(); z.innerHTML = seyes(r.width * k, r.height * k - 0.6);
  }
}
export async function pageFiches(ctx) {
  ctx.mount(null);
  if (!unlocked()) await resume();
  if (!unlocked()) { location.hash = '#prof'; return; }
  const c = lire(), S = c.sel.map((id) => SEMAINES[id]); let D = {};
  if (!S.length) { location.hash = '#prof'; return; }
  if (c.sorte === 'description') { try { D = (await readJson('exos.bin')).DESCRIPTIONS ?? {}; } catch { location.hash = '#prof'; return; } }
  const livret = c.sorte === 'fiche' && c.livret;
  const une = (s, k) => (c.sorte === 'dictee' ? ficheDictee(s) : c.sorte === 'description' ? (D[s.id] ? ficheDescription(s, D[s.id]) : '') : ficheA4(s, { ...c, page: livret ? k + 1 : 0 }));
  ctx.setView(`<div class="hbarre"><a class="btn ghost" href="#prof">← Espace enseignant</a><button class="btn big" id="himp">🖨 Imprimer ou enregistrer en PDF</button><span class="vnote" id="hmsg" aria-live="polite"></span></div><div class="hfeuilles">${livret ? typo(pageDeGarde()) : ''}${S.map((s, k) => typo(une(s, k))).join('')}</div>`, { title: 'Fiches' });
  await document.fonts?.ready; await Promise.all($$('.hfeuilles img').map((i) => i.decode().catch(() => {})));
  poserSeyes(document);
  $('#himp')?.addEventListener('click', () => imprimer($('#hmsg')));
}
