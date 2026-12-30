// Panneau de réglages du générateur (S'entraîner et En classe). Les choix impossibles sont grisés, avec la raison.
import { bornesOf, bornLabel, feasible, DEFAULT } from './gen.js';

const OPS = [['add', 'Addition'], ['sub', 'Soustraction'], ['mul', 'Multiplication'], ['div', 'Division']];
const TYPES = [['int', 'Entiers'], ['dec', 'Décimaux'], ['mix', 'Entiers et décimaux']];

export function normalize(cfg) {
  const c = { ...DEFAULT, ...cfg };
  if (!Array.isArray(c.types) || !c.types.length) c.types = ['int'];
  if ((c.op === 'mul' || c.op === 'div') && c.exp > 6) c.exp = 6;
  return c;
}
const usesDec = (c) => (c.op === 'div' ? c.divMode === 'decimal' : c.types.some((t) => t !== 'int'));

export function settingsHtml(c, { count = null, counts = [5, 10, 15, 20], operation = true } = {}) {
  const chip = (g, v, label, on, dis = false, title = '') => `<button type="button" class="chip" data-g="${g}" data-v="${v}" aria-pressed="${on}"${dis ? ' aria-disabled="true"' : ''}${title ? ` title="${title}"` : ''}>${label}</button>`;
  const lvTitle = { 1: 'Peu ou pas de retenue', 2: 'Retenues simples', 3: 'Retenues en cascade, zéros' };
  const bornes = bornesOf(c.op);
  const levelNote = {
    add: ['aucune retenue', 'des retenues, jamais deux colonnes de suite', 'des retenues en cascade'],
    sub: ['aucune retenue', 'des retenues, sans zéro à traverser', 'une retenue traverse un zéro (9 000 − 4 276)'],
    mul: ['aucune retenue', 'des retenues, aucun zéro dans les facteurs', 'des retenues et un zéro dans un facteur, ou des retenues en cascade dans la somme'],
    div: ['tous les restes intermédiaires sont nuls', 'des restes intermédiaires, aucun zéro au quotient', 'un zéro au quotient, ou un premier chiffre plus petit que le diviseur'],
  }[c.op];
  return `<div class="setgrid">
    <div>
      ${operation ? `<div class="field"><span class="lab">Opération</span><div class="chips">${OPS.map(([v, l]) => chip('op', v, l, c.op === v)).join('')}</div></div>` : ''}
      <div class="field"><span class="lab">Niveau</span><div class="chips">${[1, 2, 3].map((v) => chip('level', v, `Niveau ${v}`, c.level === v, !feasible({ ...c, level: v }), lvTitle[v])).join('')}</div>
        <p class="vnote">Niveau ${c.level} : ${levelNote[c.level - 1]}.</p></div>
      <div class="field"><span class="lab">Champ numérique ${c.op === 'div' ? '(dividende)' : c.op === 'mul' ? '(chaque facteur)' : '(chaque nombre)'}</span><div class="chips">${bornes.map((e) => chip('exp', e, bornLabel(e), c.exp === e, !feasible({ ...c, exp: e }))).join('')}</div></div>
      ${c.op === 'div' ? `<div class="field"><span class="lab">Division</span><div class="chips">${chip('divMode', 'reste', 'Avec reste (entiers)', c.divMode === 'reste')}${chip('divMode', 'decimal', 'Division décimale', c.divMode === 'decimal')}</div>
        <p class="vnote">Diviseur à 1 chiffre (2 à 9).${c.divMode === 'decimal' ? ' Le quotient tombe juste ; on ajoute au plus deux zéros au dividende.' : ''}</p></div>`
        : `<div class="field"><span class="lab">Nombres <small>(un ou plusieurs)</small></span><div class="chips">${TYPES.map(([v, l]) => chip('types', v, l, c.types.includes(v), !feasible({ ...c, types: [v] }))).join('')}</div></div>`}
    </div>
    <div>
      ${usesDec(c) ? `<div class="field"><span class="lab">Décimales (au plus)</span><div class="chips">${[1, 2, 3].map((v) => chip('decs', v, String(v), c.decs === v, !feasible({ ...c, decs: v }))).join('')}</div></div>` : ''}
      ${c.op === 'sub' ? `<div class="field"><span class="lab">Méthode</span><div class="chips">${chip('subMethod', 'cassage', 'Cassage (emprunt)', c.subMethod === 'cassage')}${chip('subMethod', 'ecart', 'Écart constant', c.subMethod === 'ecart')}</div></div>` : ''}
      ${c.op === 'mul' ? `<div class="field"><span class="lab">Chiffres du multiplicateur</span><div class="chips">${[1, 2, 3].map((v) => chip('mulDigits', v, String(v), c.mulDigits === v, !feasible({ ...c, mulDigits: v }))).join('')}</div></div>
        <div class="field"><span class="lab">Décalage</span><div class="chips">${chip('shift', 'zeros', 'Zéros écrits', c.shift === 'zeros')}${chip('shift', 'barre', 'Cases barrées', c.shift === 'barre')}</div></div>` : ''}
      ${c.op !== 'div' ? `<div class="field"><span class="lab">Retenues</span><div class="chips">${chip('carries', 1, 'À écrire (vérifiées)', c.carries)}${chip('carries', 0, 'Facultatives', !c.carries)}</div></div>` : ''}
      ${count != null ? `<div class="field"><span class="lab">Nombre de calculs</span><div class="chips">${counts.map((v) => chip('count', v, String(v), count === v)).join('')}</div></div>` : ''}
    </div></div>
    <p class="vnote" id="feas" role="status">${feasible(c) ? '' : 'Ces réglages ne permettent pas de calcul : change le niveau ou le champ numérique (les choix grisés sont impossibles avec les autres réglages).'}</p>`;
}

/** Réglages après un changement : si le niveau choisi devient impossible, on prend le plus proche possible. */
export function ajuste(cfg) {
  const c = normalize(cfg);
  if (!feasible(c)) { const ok = [c.level, 2, 1, 3].find((l) => feasible({ ...c, level: l })); if (ok) c.level = ok; }
  return c;
}
/** Branche les clics. onChange(cfg, count) après chaque modification (le panneau est redessiné). state.operation = false : l'opération se choisit ailleurs. */
export function wireSettings(root, state, onChange) {
  const draw = () => {
    root.innerHTML = settingsHtml(state.cfg, { count: state.count, counts: state.counts, operation: state.operation });
    root.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      const g = b.dataset.g, raw = b.dataset.v, c = state.cfg;
      if (g === 'types') {
        const set = new Set(c.types); set.has(raw) ? set.delete(raw) : set.add(raw);
        if (!set.size) return;
        c.types = TYPES.map(([v]) => v).filter((v) => set.has(v));
      } else if (g === 'count') state.count = Number(raw);
      else if (g === 'carries') c.carries = raw === '1';
      else c[g] = /^\d+$/.test(raw) ? Number(raw) : raw;
      state.cfg = ajuste(c);
      draw(); onChange?.(state);
    }));
  };
  draw();
}
export const cfgFeasible = (c) => feasible(c);
