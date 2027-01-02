// Le rideau : l'œuvre n'apparaît jamais avant la dictée dessinée. Elle se découvre par un clic sur « Découvrir l'œuvre ».
// Chez l'élève, l'appli s'en souvient (numéros des semaines, dans ce navigateur). En classe et dans « Dans ma classe ! », le rideau est toujours refermé à l'ouverture.
import * as store from '../store.js';
import { PRETES } from '../oeuvres/index.js';
const SEANCE = new Set(); // découvertes depuis l'ouverture de la page
const gardees = () => { const v = store.getPref('vues', []); return Array.isArray(v) ? v.filter((x) => /^\d\d$/.test(x)) : []; };
const enPont = () => typeof document !== 'undefined' && document.documentElement.classList.contains('in-pont');
export const vues = () => [...new Set([...gardees(), ...SEANCE])].sort();
export const decouverteIci = (id) => SEANCE.has(id);
/** Visible tout de suite pour un élève qui l'a déjà découverte. */
export const dejaVue = (id) => SEANCE.has(id) || (!enPont() && gardees().includes(id));
function appliquer() {
  let st = document.getElementById('hda-vues');
  if (!st) { st = document.createElement('style'); st.id = 'hda-vues'; document.head.append(st); }
  const regle = (avant, id) => `${avant}figure.oeuvre[data-o="${id}"] > .rid { display: none; } ${avant}figure.oeuvre[data-o="${id}"] > :not(.rid) { display: block; }`;
  // Tant que l'œuvre est cachée, sa leçon l'est aussi : le cartel, la description et les observations apparaissent avec elle.
  const cacher = (avant, id) => `${avant}.secret[data-o="${id}"], ${avant}.lesson:has(figure[data-o="${id}"]) > :not(:first-child), ${avant}.pstep:has(figure[data-o="${id}"]) > p { display: none !important; }`;
  const caches = PRETES.map((s) => s.id).filter((id) => !SEANCE.has(id)).map((id) => cacher(gardees().includes(id) ? 'html.in-pont ' : '', id));
  st.textContent = [...caches, ...[...SEANCE].map((id) => regle('', id)), ...gardees().filter((id) => !SEANCE.has(id)).map((id) => regle('html:not(.in-pont) body:not(.tni-play) ', id))].join('\n');
}
export function decouvrir(id) {
  if (!/^\d\d$/.test(id)) return;
  SEANCE.add(id); store.setPref('vues', vues()); appliquer();
  window.dispatchEvent(new Event('resize')); // le tableau recalcule ses tailles
}
export function initRideau() {
  appliquer();
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-rideau]'); if (!b) return;
    e.preventDefault(); const f = b.closest('figure'); decouvrir(b.dataset.rideau); f?.querySelector('.oimg')?.focus?.({ preventScroll: true });
  });
}
