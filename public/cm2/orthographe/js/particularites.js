// Ce qu'une appli bâtie sur un corpus de phrases ajoute au moteur « langue » : réglages « exercices bruts » et « support »,
// phrases voisines, liste des textes à l'accueil. Une appli sans corpus (Vocabulaire) a son propre particularites.js.
import { TEXTS } from './content/corpus.js';
import { CLASSE } from './content/classe.js';
import { context } from './textes.js';
import { esc } from './lib.js';
import { setConjMode, setSupport, SUPPORTS, bandsOf, drawBrut, BRUT_IDS } from './gen/index.js';
export { setConjMode, setSupport, SUPPORTS, bandsOf, drawBrut };

/** Points d'accroche du moteur. */
export const PLUS = {
  /** Bas de la page d'accueil. */
  accueil: () => `<section aria-labelledby="mt" class="panel"><h2 id="mt">Nos textes</h2>
      <p class="vnote">Les exercices sont fabriqués à partir des phrases des histoires lues en classe :</p>
      <details class="sources"><summary>Voir toutes les sources (${TEXTS.filter((t) => t.kind !== 'manuel').length} textes et le cahier de la classe)</summary>
        <ul class="textlist">${TEXTS.map((t) => `<li><i>${t.titre}</i>${t.auteur ? ` — ${t.auteur}` : ''} <small>(${t.phrases.length} phrases)</small></li>`).join('')}</ul>
      </details>
    </section>`,
};

/** Bandeau « Dans le texte » : phrases voisines (option « Avec le texte »). */
export function contextHtml(ex) {
  const c = ex.sid && context(ex.sid, ex.extract === 'context' ? 4 : 2);
  if (!c || (!c.prev && !c.next)) return '';
  return `<div class="ctx"><span class="lab">${ex.extract ? 'Lis l’extrait' : 'Dans le texte'} · ${esc(c.title)}</span>${c.prev ? esc(c.prev) + ' ' : ''}<span class="now" title="phrase de l’exercice">[…]</span>${c.next ? ' ' + esc(c.next) : ''}</div>`;
}
export const offNote = (ex) => (ex.offSupport ? '<p class="vnote offs">Pas assez de phrases de cette longueur pour cet exercice : voici la plus proche.</p>' : '');

/** Même chose au TNI. */
export const ctxHtml = (ex) => { const c = ex.sid && context(ex.sid, ex.extract === 'context' ? 4 : 2); return c && (c.prev || c.next) ? `<p class="fctx">${ex.extract ? '<span class="fctx-lab">Extrait · </span>' : ''}${esc(c.prev)} <b>[…]</b> ${esc(c.next)}</p>` : ''; };

/** Réglage « conjugaison brute » (notions 01, 02, 09, 14, 16, 19). */
/** « 1, 2, 9 et 14 » : les notions qui ont des exercices sans phrase. */
const notionsBrutes = () => { const l = BRUT_IDS.map(Number).sort((a, b) => a - b); return l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l.at(-1)}` : l.join(''); };
export const CONJ_FIELD = (chip, cur) => `<div class="field"><span class="lab">${CLASSE.brut.titre} <small>(notions ${notionsBrutes()})</small></span><div class="chips">${chip('conj', 'mix', 'Les deux', cur)}${chip('conj', 'textes', 'Phrases des textes', cur)}${chip('conj', 'brut', CLASSE.brut.nom, cur)}</div><p class="vnote">${CLASSE.brut.aide} « Les deux » : environ un exercice sur trois.</p></div>`;

/** Réglage « Support » : longueur des phrases ou extrait de plusieurs phrases. */
export const SUPPORT_FIELD = (chip, cur) => `<div class="field"><span class="lab">Support des exercices</span><div class="chips">${chip('support', 'toutes', 'Toutes les phrases', cur)}${chip('support', 'courte', 'Phrases courtes <small>(8 mots max.)</small>', cur)}${chip('support', 'moyenne', 'Phrases moyennes <small>(9 à 14 mots)</small>', cur)}${chip('support', 'longue', 'Phrases longues <small>(15 mots et +)</small>', cur)}${chip('support', 'extrait', 'Extrait <small>(2 à 4 phrases)</small>', cur)}</div><p class="vnote" id="supnote" aria-live="polite"></p><p class="vnote">Extrait : pour « clique sur tous les… », on cherche dans plusieurs phrases qui se suivent ; sinon, la phrase de l'exercice est replacée dans son extrait. Ne concerne pas ${CLASSE.brut.exclus}.</p></div>`;

const BAND_NAME = { courte: ['courtes', 0], moyenne: ['moyennes', 1], longue: ['longues', 2] };
/** Signale les notions qui ont peu de phrases de la longueur choisie (bands = fonction id → [courtes, moyennes, longues]). */
export function supportNoteText(ids, sup, bands) {
  if (!BAND_NAME[sup] || !ids.length) return '';
  const [nm, b] = BAND_NAME[sup];
  const few = ids.map((id) => [id, bands(id)]).filter(([, c]) => c.some(Boolean) && c[b] < 8);
  return few.length ? `⚠ Peu de phrases ${nm} pour : ${few.map(([id, c]) => `notion ${Number(id)} (${c[b]})`).join(', ')}. L'app complétera avec les phrases de la longueur la plus proche.` : '';
}
