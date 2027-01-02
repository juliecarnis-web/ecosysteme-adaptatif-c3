// Ce que partagent les écrans de l'appli : adresses, tableau, feuilles A4. L'écran de tableau suit le modèle de Dictées (dictee/commun.js).
import * as store from '../store.js';
import { TITRE } from '../reglages.js';
import { esc, typo } from '../lib.js';
import { semaine, PRETES, parId } from '../oeuvres/index.js';
import { codeDe } from '../content/notions.js';
export { esc, typo, store };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const app = () => document.getElementById('app');
export const dansPont = () => document.documentElement.classList.contains('in-pont');
export const dansHub = () => document.documentElement.classList.contains('in-hub');
export const params = () => new URLSearchParams(location.hash.split('?')[1] || '');
/** La semaine de l'adresse, sinon la dernière ouverte, sinon la première prête. */
export function semaineCourante() {
  const s = semaine(codeDe((params().get('n') || '').split(',')[0])) ?? semaine(store.getPref('semaine', '')) ?? PRETES[0];
  store.setPref('semaine', s.id); return s;
}
export const titreSemaine = (s) => `Semaine ${parId[s.id].n} · ${s.court}`;
// « outil=hda » : ces adresses ouvrent directement le tableau. « Dans ma classe ! » les garde comme réglage et les projette telles quelles.
export const tableau = (etape, s) => `#classe-${etape}?n=${s.id}&outil=hda`;
/** Quitter le tableau : retour à « En classe » ; pendant une projection de « Dans ma classe ! », l'accueil, qui prévient le portail que c'est fini. */
export const retourClasse = () => { location.hash = dansPont() && !document.documentElement.classList.contains('pont-regle') ? '#accueil' : '#classe'; };

// ───── Plein écran du tableau : tout tient sans défiler, la taille du texte s'ajuste ─────
export function ecranTni(ctx, { titre, dessiner, touches = {}, quitter = retourClasse, nettoyer, pas = null }) {
  if (!dansPont() && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}); // dans « Dans ma classe ! », le plein écran appartient au portail
  let veille = null, quitte = false;
  navigator.wakeLock?.request('screen').then((w) => { veille = w; }).catch(() => {});
  function ajuster() {
    for (const m of $$('.dmain, .dmain .ajuste')) {
      const tient = (z) => { m.style.setProperty('--z', z); return m.scrollHeight <= m.clientHeight + 1 && m.scrollWidth <= m.clientWidth + 1; };
      let lo = 0.4, hi = Number(m.dataset.max) || 2;
      if (tient(hi)) continue;
      for (let k = 0; k < 10; k++) { const x = (lo + hi) / 2; if (tient(x)) lo = x; else hi = x; }
      m.style.setProperty('--z', (lo * 0.985).toFixed(3));
    }
  }
  const aller = (sens) => { const v = pas?.[sens]; if (v) location.hash = v; };
  function maj() {
    const v = dessiner(), foyer = document.activeElement?.dataset?.act;
    app().innerHTML = typo(`<div class="flash dflash"><h1 class="sr-only">${titre}</h1><div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion">${titre}</span>${v.etapes ?? ''}<span class="fcount">${v.droite || ''}</span></div>
      <main class="dmain ${v.cls || ''}" data-max="${v.max || 2}">${v.corps}</main>
      <footer class="fctrl">${pas ? `<button class="btn ghost hfl" data-act="avant" title="Étape précédente (←)" aria-label="Étape précédente"${pas.avant ? '' : ' disabled'}>◀</button>` : ''}${v.boutons}${pas ? `<button class="btn ghost hfl" data-act="apres" title="Étape suivante (→)" aria-label="Étape suivante"${pas.apres ? '' : ' disabled'}>▶</button>` : ''}<button class="btn ghost" data-act="fs" title="Plein écran (F)" aria-label="Plein écran">⛶</button><button class="btn ghost" data-act="quit" title="Quitter (Échap)">✕ Quitter</button></footer></div>`);
    $$('[data-act]', app()).forEach((b) => b.addEventListener('click', () => { const a = b.dataset.act; if (a === 'fs') plein(); else if (pas && (a === 'avant' || a === 'apres')) aller(a); else if (a === 'quit') sortir(); else v.actions?.[a]?.(b); }));
    v.apres?.(); ajuster(); requestAnimationFrame(() => setTimeout(ajuster, 60));
    $$('.dmain img').forEach((i) => { if (!i.complete) i.addEventListener('load', ajuster, { once: true }); });
    if (foyer) $(`[data-act="${foyer}"]`)?.focus({ preventScroll: true });
  }
  const plein = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}));
  function touche(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button, a')) return;
    if (/^f$/i.test(e.key)) return plein();
    if (e.key === 'Escape' && !document.fullscreenElement) return sortir();
    if (pas && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); return aller(e.key === 'ArrowLeft' ? 'avant' : 'apres'); }
    const f = touches[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (f) { e.preventDefault(); f(); }
  }
  let t = 0; const re = () => { clearTimeout(t); t = setTimeout(ajuster, 60); };
  document.addEventListener('keydown', touche); window.addEventListener('resize', re); document.fonts?.ready.then(re);
  const fermer = () => {
    document.removeEventListener('keydown', touche); window.removeEventListener('resize', re); nettoyer?.(); veille?.release?.().catch(() => {});
    if (document.fullscreenElement && (quitte || !/^#classe-/.test(location.hash))) document.exitFullscreen().catch(() => {}); // d'une étape à l'autre, le plein écran reste
    document.body.classList.remove('tni-play');
  };
  const sortir = () => { quitte = true; ctx.mount(null); quitter(); };
  ctx.mount({ destroy: fermer });
  document.body.classList.add('tni-play'); document.title = `${typo(titre)} · ${TITRE}`;
  maj();
  return { maj, sortir, ajuster };
}

// ───── Impression ─────
export const MSG_IMPRESSION = "L'impression est bloquée dans cet aperçu. Sur ton site, ce bouton ouvre la fenêtre d'impression : choisis « Enregistrer au format PDF » pour garder un fichier.";
/** Page A4 sans marge (les feuilles ont les leurs), puis retour à la normale. */
export function imprimer(message) {
  let st = $('#hda-page'); if (!st) { st = document.createElement('style'); st.id = 'hda-page'; document.head.append(st); }
  st.textContent = '@page { size: A4 portrait; margin: 0; }';
  let vu = false; const oui = () => { vu = true; };
  window.addEventListener('beforeprint', oui, { once: true });
  try { window.print(); } catch { /* bloqué */ }
  setTimeout(() => { window.removeEventListener('beforeprint', oui); if (vu) { const fin = () => { st.textContent = ''; }; window.matchMedia?.('print').matches ? window.addEventListener('afterprint', fin, { once: true }) : fin(); } if (message) message.textContent = vu ? '' : typo(MSG_IMPRESSION); }, 600);
}
