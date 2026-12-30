// Outils communs aux modules interactifs : glisser (souris, doigt, stylet du VPI), historique (annuler, tout remettre), barre de boutons.
// Un module : monter(hote, cfg, { change }) → { valeur(), figer(), remettre(), annuler() }.
// Règles : éléments d'au moins 44 px, aimantage, clavier (flèches, Entrée, Suppr), aucune action ne dépend de la couleur seule.
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** Coordonnées d'un événement dans le repère d'un SVG (viewBox). */
export function ptSvg(svg, e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
/** Glisser un élément : debut(e) → bouge(e) → fin(e). Une seule pointe à la fois ; le défilement de la page est bloqué pendant le geste. */
export function glisser(el, { debut = () => true, bouge = () => {}, fin = () => {} }) {
  let id = null;
  el.style.touchAction = 'none';
  el.addEventListener('pointerdown', (e) => {
    if (id !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (debut(e) === false) return;
    id = e.pointerId; e.preventDefault(); try { el.setPointerCapture(id); } catch { /* rien */ }
  });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === id) { e.preventDefault(); bouge(e); } });
  const stop = (e) => { if (e.pointerId !== id) return; id = null; fin(e); };
  el.addEventListener('pointerup', stop); el.addEventListener('pointercancel', stop);
}
/** Glisser-déposer d'une source (bouton) vers une zone : un fantôme suit la pointe ; lâché sur la zone → deposer(zone).
 *  Un simple toucher (sans déplacement) reste un clic : poser directement. */
export function source(b, { zones, deposer, actif = () => true }) {
  let fantome = null, x0 = 0, y0 = 0, parti = false;
  b.style.touchAction = 'none';
  const sous = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest(zones);
  b.addEventListener('keydown', () => { delete b.dataset.glisse; }); // au clavier, jamais de glisser en cours
  b.addEventListener('pointerdown', (e) => { delete b.dataset.glisse; if (!actif() || (e.pointerType === 'mouse' && e.button)) return; x0 = e.clientX; y0 = e.clientY; parti = false; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', (e) => {
    if (!b.hasPointerCapture(e.pointerId)) return;
    if (!parti && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) { parti = true; fantome = (b.firstElementChild || b).cloneNode(true); fantome.classList.add('ca-fantome'); document.body.append(fantome); }
    if (fantome) { fantome.style.left = `${e.clientX}px`; fantome.style.top = `${e.clientY}px`; const z = sous(e); document.querySelectorAll(zones).forEach((s) => s.classList.toggle('vise', s === z)); }
  });
  const fin = (e) => { if (!b.hasPointerCapture(e.pointerId)) return; b.releasePointerCapture(e.pointerId); if (parti) { fantome?.remove(); fantome = null; const z = sous(e); document.querySelectorAll(zones).forEach((s) => s.classList.remove('vise')); if (z) deposer(z); b.dataset.glisse = '1'; setTimeout(() => { delete b.dataset.glisse; }, 400); } }; // (le clic qui suit le glisser arrive tout de suite ; si le bouton est devenu inactif, il n'arrive pas : on oublie le glisser)
  b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', (e) => { fantome?.remove(); fantome = null; parti = false; fin(e); });
  return () => { if (b.dataset.glisse) { delete b.dataset.glisse; return true; } return false; }; // vrai si le clic suit un glisser
}
/** Historique d'états (copie JSON) : annuler revient à l'état précédent ; remettre, à l'état de départ. */
export function historique(depart, appliquer) {
  const H = [JSON.stringify(depart)];
  return {
    noter(etat) { const s = JSON.stringify(etat); if (s !== H.at(-1)) H.push(s); },
    annuler() { if (H.length > 1) H.pop(); appliquer(JSON.parse(H.at(-1))); },
    remettre() { H.length = 1; appliquer(JSON.parse(H[0])); },
    peut: () => H.length > 1,
  };
}
/** Barre « Annuler » / « Tout remettre » (+ boutons propres au module). */
export const barre = (extra = '') => `<div class="mod-barre" role="group" aria-label="Commandes">${extra}<button type="button" class="btn ghost mod-b" data-m="annuler">↶ Annuler</button><button type="button" class="btn ghost mod-b" data-m="remettre">⟲ Tout remettre</button></div>`;
export function brancherBarre(hote, H) {
  hote.querySelector('[data-m="annuler"]').addEventListener('click', () => H.annuler());
  hote.querySelector('[data-m="remettre"]').addEventListener('click', () => H.remettre());
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
