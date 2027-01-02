// Espace enseignant : la dictée bilan surprise de chaque semaine. Le texte vient du coffre (prive/surprises.mjs) ; ici, seulement l'écran et les calculs.
import { params, lien, semaineCourante, titreSemaine, feuille, imprimer, ecranTni, app, esc, typo, store } from './commun.js';
import { decouper, pourcent, couleurSuivante } from './correction.js';
import { SEMAINES, COULEURS, texteDe } from '../semaines/index.js';
import { resume, unlocked, readJson } from '../coffre.js';
import { $, $$ } from '../ui.js';

const sansMarque = (t) => t.replace(/\*/g, '').replace(/ \/ /g, ' ');
export const texteSurprise = (L, c) => L.slice(0, c).map(sansMarque).join(' ');
export const nbMots = (t) => decouper(t).filter((x) => x.mot).length;
/** Pour une couleur : { mots, reste : erreurs permises sans changer de couleur, baisse : à partir de ce nombre, on descend }. Même calcul que la dictée bilan de l'élève. */
export function seuils(L, c) {
  const mots = nbMots(texteSurprise(L, c)); let e = 0;
  while (e < mots && pourcent(mots - e - 1, mots) >= 80) e++;
  return { mots, reste: e, baisse: e + 1 };
}
// Mots déjà rencontrés dans les dictées de la semaine : même mot, ou même début (taille / taillée, montrer / montrent).
const PETITS = new Set('le la les un une des du de au aux et ou où a à est sont son sa ses ce cet cette ces se on ont il elle ils elles qui que dans sur sous par pour avec en y ne pas plus mais leur leurs lui même même tout tous toute'.split(' '));
const plat = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f']/g, '').replace(/œ/g, 'oe');
const tronc = (x) => { const r = x.replace(/(aient|ement|ees|ent|ait|ant|ers|ees|er|ee|es|ir|re|e|s|x|t)$/, ''); return r.length >= 4 ? r : x; };
export function travailles(s) {
  const vus = new Set(decouper(`${texteDe(s, 'jeudi', 3)} ${texteDe(s, 'vendredi', 3)}`).filter((x) => x.mot).flatMap((x) => [plat(x.t), tronc(plat(x.t))]));
  return (mot) => !PETITS.has(mot.toLowerCase().replace(/['’]$/, '')) && mot.length > 2 && (vus.has(plat(mot)) || vus.has(tronc(plat(mot))));
}
/** Le texte d'une couleur : règle en gras souligné, mots travaillés en pointillés, pauses « / ». */
export function enHtml(ligne, connu, { reperes = true, pauses = false } = {}) {
  const t = pauses ? ligne : ligne.replace(/ \/ /g, ' ');
  return t.split(/(\*[^*]+\*)/).map((x) => {
    if (x.startsWith('*')) return reperes ? `<b class="sregle">${esc(x.slice(1, -1))}</b>` : esc(x.slice(1, -1));
    return esc(x).replace(/ \/ /g, ' <span class="spause">/</span> ').replace(/(aujourd(?:'|&#39;)hui|[A-Za-zÀ-ÖØ-öø-ÿœŒ]+(?:-[A-Za-zÀ-ÖØ-öø-ÿœŒ]+)*)(?![^<]*>)(?!;)/g, (m) => (reperes && connu(m) ? `<span class="sconnu">${m}</span>` : m));
  }).join('');
}
const nom = (c) => COULEURS[c - 1].nom;
const err = (n) => `${n} erreur${n > 1 ? 's' : ''}`;
const QUI = ['Jaune', 'Jaune + vert', 'Jaune + vert + violet'];
export function tableau(L) {
  return `<table class="stab"><caption>À partir de combien d'erreurs l'élève change de couleur ?</caption><thead><tr><th scope="col">L'élève écrit</th><th scope="col">Mots</th><th scope="col">Il monte</th><th scope="col">Il garde sa couleur</th><th scope="col">Il descend</th></tr></thead><tbody>${[1, 2, 3].map((c) => {
    const { mots, reste, baisse } = seuils(L, c), haut = couleurSuivante(c, 100), bas = couleurSuivante(c, 0);
    return `<tr><th scope="row"><span class="past ${COULEURS[c - 1].cls}">${nom(c)}</span>${c > 1 ? `<small>${QUI[c - 1]}</small>` : ''}</th><td>${mots}</td><td>${haut > c ? `0 erreur<small>passe en ${nom(haut).toLowerCase()}</small>` : '<small>déjà en haut</small>'}</td><td>${c === 3 ? `de 0 à ${err(reste)}` : `de 1 à ${err(reste)}`}</td><td class="sbas" data-baisse="${baisse}"><b>${bas < c ? `dès ${err(baisse)}` : 'ne descend pas'}</b><small>${bas < c ? `passe en ${nom(bas).toLowerCase()}` : `aide à prévoir dès ${err(baisse)}`}</small></td></tr>`;
  }).join('')}</tbody></table>`;
}
const REGLE = "Une erreur = un mot faux, oublié ou en trop (deux fautes dans un même mot comptent pour une). La ponctuation ne compte pas. « L'arbre » compte pour deux mots. Écris les noms propres au tableau. L'élève descend sous 80 % de mots justes.";

const blocsDe = (s, L, o) => { const connu = travailles(s); return L.map((l, k) => `<div class="sbloc ${COULEURS[k].cls}"><span class="past ${COULEURS[k].cls}">${nom(k + 1)}</span><p>${enHtml(l, connu, o)}</p></div>`).join(''); };
const legende = (o) => (o.reperes ? `<p class="sleg"><b class="sregle">mot souligné</b> : la règle de la semaine · <span class="sconnu">mot en pointillés</span> : déjà vu dans les dictées de la semaine</p>` : '');
/** La feuille A4 de l'enseignante pour une semaine. */
const maFeuille = (s, L, o) => feuille('corrige', `Semaine ${s.n} · Dictée bilan surprise`, `<p class="sinfo">${esc(s.oeuvre)} · ${esc(s.regle)}</p>${blocsDe(s, L, o)}${legende(o)}${tableau(L)}<p class="dnote">${REGLE}</p>`).replace('<b class="dcor">Corrigé</b>', "<b class=\"dcor\">Feuille de l'enseignante</b>").replace('aria-label="Corrigé"', 'aria-label="Feuille de l\'enseignante"');
const reglages = () => ({ reperes: true, pauses: false, ...store.getPref('surprise', {}) });
const OPTIONS = (cfg) => `<div class="chips"><button type="button" class="chip" data-o="reperes" aria-pressed="${cfg.reperes}">Montrer les mots travaillés</button><button type="button" class="chip" data-o="pauses" aria-pressed="${cfg.pauses}">Montrer les pauses pour dicter</button></div>`;
const brancherOptions = (cfg, maj) => $$('[data-o]').forEach((b) => b.addEventListener('click', () => { const o = b.dataset.o; cfg[o] = !cfg[o]; b.setAttribute('aria-pressed', String(cfg[o])); store.setPref('surprise', { reperes: cfg.reperes, pauses: cfg.pauses }); maj(); }));

let COFFRE = null;
/** Le coffre ouvert, ou rien (retour à la page du mot de passe). */
async function coffre(ctx) {
  ctx.mount(null);
  if (!unlocked()) await resume();
  if (!unlocked()) { COFFRE = null; location.hash = '#prof'; return false; }
  if (!COFFRE) { ctx.setView('<h1>Dictées bilan surprises</h1><p class="lead">Ouverture du coffre…</p>', { title: 'Dictée surprise' }); if (params().get('de') === 'prof') document.body.classList.add('tni-play'); try { COFFRE = (await readJson('exos.bin')).SURPRISES; } catch { location.hash = '#prof'; return false; } }
  return true;
}
/** #surprises : plusieurs semaines dans un seul PDF, une feuille par semaine. */
export async function plusieurs(ctx) {
  if (!await coffre(ctx)) return;
  const cfg = reglages(), dispo = SEMAINES.filter((s) => COFFRE?.[s.id]), sel = new Set(store.getPref('surprisesSel', []).filter((id) => dispo.some((s) => s.id === id)));
  ctx.setView(typo(`<div class="no-print"><p class="dretour"><a href="#prof">← Espace enseignant</a></p><h1>Plusieurs dictées surprises</h1><p class="lead">Je clique sur les semaines voulues. J'obtiens un seul PDF, avec une feuille par semaine.</p>
    <div class="panel"><div class="chips" id="smulti" role="group" aria-label="Semaines">${dispo.map((s) => `<button type="button" class="chip" data-s="${s.id}" aria-pressed="${sel.has(s.id)}"><b>${s.n}</b> ${esc(s.oeuvre)}</button>`).join('')}</div>
      <div class="actions"><button type="button" class="btn ghost small" id="stout">Toutes les semaines</button><button type="button" class="btn ghost small" id="srien">Tout effacer</button></div></div>
    ${OPTIONS(cfg)}
    <div class="actions"><button class="btn big" id="simp"></button></div><p class="vnote">Dans la fenêtre d'impression, choisis « Enregistrer au format PDF » pour obtenir le fichier.</p><p class="vnote" id="msg" role="status"></p></div>
    <div id="feuilles"></div>`), { title: 'Plusieurs dictées surprises' });
  const maj = () => {
    const L = dispo.filter((s) => sel.has(s.id)); store.setPref('surprisesSel', L.map((s) => s.id));
    $$('[data-s]').forEach((b) => b.setAttribute('aria-pressed', String(sel.has(b.dataset.s))));
    $('#simp').disabled = !L.length; $('#simp').textContent = L.length ? `🖨 Imprimer ou enregistrer en PDF (${L.length} feuille${L.length > 1 ? 's' : ''})` : 'Choisis au moins une semaine';
    $('#feuilles').innerHTML = typo(L.map((s) => maFeuille(s, COFFRE[s.id], cfg)).join(''));
  };
  maj(); brancherOptions(cfg, maj);
  $$('[data-s]').forEach((b) => b.addEventListener('click', () => { if (!sel.delete(b.dataset.s)) sel.add(b.dataset.s); maj(); }));
  $('#stout').addEventListener('click', () => { dispo.forEach((s) => sel.add(s.id)); maj(); });
  $('#srien').addEventListener('click', () => { sel.clear(); maj(); });
  $('#simp').addEventListener('click', () => imprimer('corrige', $('#msg')));
}
export async function ouvrir(ctx) {
  const direct = params().get('de') === 'prof';
  if (direct) document.body.classList.add('tni-play'); // tout de suite : « Dans ma classe ! » croirait sinon la projection finie
  if (!await coffre(ctx)) { document.body.classList.remove('tni-play'); return; }
  const s = semaineCourante();
  const L = COFFRE?.[s.id];
  if (!L) { document.body.classList.remove('tni-play'); ctx.setView('<h1>Dictées bilan surprises</h1><p class="lead">Elles ne sont pas encore dans le coffre : relance « npm run chiffrer ».</p>', { title: 'Dictée surprise' }); return; }
  if (direct && L) return projeter(ctx, s, L, 0);
  const cfg = reglages(), i = SEMAINES.indexOf(s), av = SEMAINES[i - 1], ap = SEMAINES[i + 1];
  ctx.setView(typo(`<div class="no-print"><p class="dretour"><a href="#prof">← Espace enseignant</a></p><p class="dsem">${titreSemaine(s)}</p><h1>Dictée bilan surprise</h1><p class="lead">Règle de la semaine : ${s.regle}. Les trois couleurs se suivent et forment un seul texte.</p>
    <nav class="actions haut" aria-label="Changer de semaine">${av ? `<a class="btn ghost" href="${lien('surprise', av)}">← Semaine ${av.n}</a>` : ''}<label class="schoix">Semaine <select id="ssem">${SEMAINES.map((x) => `<option value="${x.id}"${x === s ? ' selected' : ''}>${x.n} · ${esc(x.oeuvre)}</option>`).join('')}</select></label>${ap ? `<a class="btn ghost" href="${lien('surprise', ap)}">Semaine ${ap.n} →</a>` : ''}</nav></div>
    <div class="no-print">${OPTIONS(cfg)}
      <div id="stexte"></div>${tableau(L)}<p class="vnote snote">${REGLE}</p>
      <div class="actions"><button class="btn big" id="simp">🖨 Imprimer ma feuille</button><button class="btn ghost" id="sproj">▶ Projeter la correction</button><a class="btn ghost" href="#surprises">🖨 Plusieurs semaines en un PDF</a></div><p class="vnote" id="msg" role="status"></p></div>
    <div id="feuilles" class="cachee"></div>`), { title: `Dictée surprise ${s.n}` });
  const maj = () => {
    $('#stexte').innerHTML = typo(blocsDe(s, L, cfg) + legende(cfg));
    $('#feuilles').innerHTML = typo(maFeuille(s, L, cfg));
  };
  maj();
  $('#ssem').addEventListener('change', (e) => { location.hash = `#surprise?n=${e.target.value}`; });
  brancherOptions(cfg, maj);
  $('#simp').addEventListener('click', () => imprimer('corrige', $('#msg')));
  $('#sproj').addEventListener('click', () => projeter(ctx, s, L, 1));
}
/** Au tableau. depart 1 : la correction ; depart 0 : rien n'est montré (évaluation), puis la correction couleur par couleur. */
function projeter(ctx, s, L, depart) {
  const de = depart; let n = depart, rep = false, ui = { maj() {} };
  const A = { suite: () => { if (n < 3) { n++; ui.maj(); } }, moins: () => { if (n > de) { n--; ui.maj(); } }, rep: () => { rep = !rep; ui.maj(); } };
  ui = ecranTni(ctx, { titre: depart ? `${titreSemaine(s)} · Correction` : `Semaine ${s.n} · Dictée surprise`, quitter: depart ? () => ouvrir(ctx) : () => { location.hash = '#prof'; }, touches: { ' ': A.suite, ArrowRight: A.suite, ArrowLeft: A.moins, r: A.rep }, dessiner: () => ({ actions: A, max: 2.2, cls: 'texte', droite: n ? QUI[n - 1] : '', corps: !n ? `<div class="dattente"><h2>J'écoute, puis j'écris</h2><div class="dfaits">${[1, 2, 3].map((c) => `<span class="past ${COULEURS[c - 1].cls}">${nom(c)} : ${c} partie${c > 1 ? 's' : ''}</span>`).join('')}</div></div>` : `<div class="dcorrige">${L.slice(0, n).map((l, k) => `<div class="dbloc sbloc ${COULEURS[k].cls}"><p>${enHtml(l, () => false, { reperes: rep })}</p></div>`).join('')}</div>`, boutons: `<button class="btn ghost" data-act="moins" ${n === de ? 'disabled' : ''}>◀</button><button class="btn go" data-act="suite" ${n === 3 ? 'disabled' : ''}>${!n ? 'Montrer le texte jaune' : n < 3 ? `Ajouter le ${nom(n + 1).toLowerCase()}` : 'Texte complet'} <kbd>Espace</kbd></button><button class="btn ghost" data-act="rep" aria-pressed="${rep}">${rep ? 'Cacher la règle' : 'Montrer la règle'} <kbd>R</kbd></button>` }) });
}
/** Ajoute la rubrique dans l'accueil de l'espace enseignant (une fois le coffre ouvert). */
export function rubrique() {
  const h = $('#pcart-h', app())?.closest('section'); if (!h || $('#surprises')) return;
  const sec = document.createElement('section'); sec.className = 'panel'; sec.id = 'surprises';
  sec.innerHTML = typo(`<h2>Les dictées bilan surprises</h2><p>Un texte nouveau par semaine, avec les mots, les tournures et la règle travaillés. Les élèves ne le voient pas dans l'appli.</p><div class="chips">${SEMAINES.map((s) => `<a class="chip" href="${lien('surprise', s)}"><b>${s.n}</b> ${esc(s.oeuvre)}</a>`).join('')}</div><div class="actions"><a class="btn" href="#surprises">🖨 Plusieurs semaines en un seul PDF</a></div>`);
  app().querySelector('section.panel')?.before(sec);
}
