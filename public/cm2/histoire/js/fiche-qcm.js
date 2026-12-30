// Espace enseignant : fiches de QCM à imprimer (A4 portrait), à partir des questions de l'appli.
// L'enseignant choisit les chapitres et le nombre de questions ; l'appli prend d'abord les questions jamais imprimées, puis les plus anciennes.
// La mémoire (questions imprimées, dernières fiches) reste dans ce navigateur ; un fichier permet de la porter sur un autre ordinateur.
// banque : { chapitres: [{ id, n, titre, total }], question(id, k, graine) => { q, choix: [bonne, …], why, fig } } (HTML).
import * as store from './store.js';
import { REGLAGES, TITRE } from './reglages.js';
import { framed, BLOCKED, orienterPage, boutonImprimer } from './impression.js';

export const MIN = 5, MAX = 40;
const GARDEES = 40; // dernières fiches gardées
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cle = (id, k) => `${id}|${k}`;
const s = (n) => (n > 1 ? 's' : '');
const melange = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
/** Typographie française, hors des balises. */
const typo = (h) => String(h).split(/(<[^>]*>)/).map((t) => (t.startsWith('<') ? t : t.replace(/'/g, '’').replace(/[ \u00a0]+([?!;:»])/g, '\u00a0$1').replace(/«[ \u00a0]+/g, '«\u00a0'))).join('');
const long = (h) => { const t = String(h).replace(/<svg[^]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').replace(/&\w+;/g, 'x'); return t.length; };

/** Banque à partir des notions et de content/qcm.js. lire(question, graine) => { q, choix, why, fig } ; clef : le nom du chapitre dans la banque. */
export const creerBanque = (NOTIONS, QCM, lire, { clef = (n) => n.id, titre = (n) => n.short } = {}) => {
  const de = Object.fromEntries(NOTIONS.filter((n) => QCM[clef(n)]?.length).map((n) => [n.id, QCM[clef(n)]]));
  return { chapitres: NOTIONS.filter((n) => de[n.id]).map((n) => ({ id: n.id, n: String(n.n), titre: titre(n), total: de[n.id].length })), question: (id, k, graine) => lire(de[id][k], graine) };
};
/** Forme des applis de français, d'histoire, de géographie, d'EMC et de calcul mental : [question, bonne réponse, [les trois autres], « À retenir », sorte, document]. */
export const lireListe = (image = () => '') => ([q, ok, autres, why, , doc]) => ({ q, choix: [ok, ...autres], why, fig: doc ? image(doc) : '' });

// ───── Mémoire ─────
export const memoire = () => { const m = store.getPref('profQcm', {}); return { ids: [], count: 10, corr: 'sans', vus: {}, fiches: [], ...m }; };
const garder = (m) => store.setPref('profQcm', m);
/** Questions d'un chapitre jamais imprimées. */
export const nouvelles = (banque, m, id) => { const c = banque.chapitres.find((x) => x.id === id); let n = 0; for (let k = 0; k < c.total; k++) if (!m.vus[cle(id, k)]) n++; return n; };
/** Réunit la mémoire d'un autre ordinateur : pour chaque question, la date la plus récente ; toutes les fiches. */
export function reunir(m, autre) {
  const vus = { ...m.vus };
  for (const [k, t] of Object.entries(autre.vus ?? {})) if (Number.isFinite(t)) vus[k] = Math.max(vus[k] ?? 0, t);
  const fiches = [...m.fiches]; for (const f of autre.fiches ?? []) if (f && Number.isFinite(f.t) && Array.isArray(f.items) && !fiches.some((x) => x.t === f.t)) fiches.push({ t: f.t, items: f.items });
  return { ...m, vus, fiches: fiches.sort((a, b) => b.t - a.t).slice(0, GARDEES) };
}

// ───── Tirage ─────
/** n questions d'un chapitre : jamais imprimées d'abord, puis les plus anciennes ; au hasard à ancienneté égale. */
function choisir(banque, m, id, n, sauf = new Set()) {
  const c = banque.chapitres.find((x) => x.id === id);
  const L = melange(Array.from({ length: c.total }, (_, k) => k).filter((k) => !sauf.has(cle(id, k))));
  return L.sort((a, b) => (m.vus[cle(id, a)] ?? 0) - (m.vus[cle(id, b)] ?? 0)).slice(0, n);
}
const item = (id, k) => ({ id, k, g: 1 + Math.floor(Math.random() * 1e6), o: melange([0, 1, 2, 3]) });
/** Autant de questions dans chaque chapitre (à une près) ; dans l'ordre des chapitres. */
export function tirer(banque, m, ids, count) {
  const parts = Object.fromEntries(ids.map((id) => [id, 0])), total = Object.fromEntries(banque.chapitres.map((c) => [c.id, c.total]));
  const neuf = (id) => nouvelles(banque, m, id) - parts[id]; // la question en plus va au chapitre qui a le plus de questions nouvelles
  let reste = count;
  while (reste > 0) { const libres = melange(ids.filter((id) => parts[id] < total[id])).sort((a, b) => neuf(b) - neuf(a)); if (!libres.length) break; for (const id of libres) { if (!reste) break; parts[id]++; reste--; } }
  return ids.flatMap((id) => choisir(banque, m, id, parts[id]).sort((a, b) => a - b).map((k) => item(id, k)));
}

// ───── Rubrique de l'espace enseignant ─────
export const rubriqueQcm = () => '<section class="panel fqcm" id="fq" aria-labelledby="fq-h"></section>';
export function brancherQcm(ctx, banque, retour) {
  const box = $('#fq'), m = memoire(), ordre = banque.chapitres.map((c) => c.id);
  m.ids = ordre.filter((id) => m.ids.includes(id));
  const chapitres = (items) => ordre.filter((id) => items.some((x) => x.id === id)).map((id) => banque.chapitres.find((c) => c.id === id).n).join(', ');
  const ouvrir = (items, t = 0) => { garder(m); apercu(ctx, banque, { items, t, corr: m.corr }, retour); };
  function dessine(msg = '') {
    const neuves = m.ids.reduce((a, id) => a + nouvelles(banque, m, id), 0), nb = m.ids.length;
    box.innerHTML = `<h2 id="fq-h">Fiche QCM</h2>
      <p class="vnote">Pour vérifier que la leçon est sue : une fiche A4 à imprimer, avec les questions des chapitres choisis. Les questions déjà imprimées ne reviennent qu’en dernier.</p>
      <div class="field"><span class="lab">Chapitres</span><div class="chips fq-ch">${banque.chapitres.map((c) => { const n = nouvelles(banque, m, c.id); return `<button type="button" class="chip" data-fqc="${c.id}" aria-pressed="${m.ids.includes(c.id)}"><b>${c.n}</b> ${c.titre} <small>${n === c.total ? `${n} questions` : n ? `${n} nouvelle${s(n)} sur ${c.total}` : 'toutes déjà imprimées'}</small></button>`; }).join('')}</div>
        <div class="picker-tools"><button type="button" class="btn small ghost" id="fqtout">Tout choisir</button><button type="button" class="btn small ghost" id="fqrien">Tout enlever</button></div></div>
      <div class="field"><label class="lab" for="fqn">Nombre de questions : <output id="fqo">${m.count}</output></label><input type="range" id="fqn" min="${MIN}" max="${MAX}" step="1" value="${m.count}"></div>
      <div class="field"><span class="lab">Correction</span><div class="chips">${[['sans', 'Sans correction'], ['avec', 'Avec la correction, sur une page à part'], ['seule', 'La correction seule']].map(([k, t]) => `<button type="button" class="chip" data-fqr="${k}" aria-pressed="${m.corr === k}">${t}</button>`).join('')}</div></div>
      <div class="actions"><button type="button" class="btn big" id="fqgo"${nb ? '' : ' disabled'}>🖨 Préparer la fiche QCM</button><span class="vnote" id="fqav" role="status"></span></div>
      ${m.fiches.length ? `<details class="fq-f"${msg ? ' open' : ''}><summary>Mes dernières fiches (${m.fiches.length})</summary><ul>${m.fiches.map((f, i) => `<li><span><b>${new Date(f.t).toLocaleDateString('fr-FR')}</b> · ${f.items.length} questions · chapitre${s(chapitres(f.items).split(',').length)} ${chapitres(f.items)}</span> <button type="button" class="btn small ghost" data-fqf="${i}">Rouvrir</button> <button type="button" class="pdel" data-fqd="${i}" aria-label="Retirer cette fiche de la liste">✕</button></li>`).join('')}</ul></details>` : ''}
      <details class="fq-f"><summary>Mémoire des questions déjà imprimées</summary><p class="vnote">Elle est gardée dans ce navigateur, sur cet ordinateur. Pour la retrouver ailleurs : enregistrez-la dans un fichier, puis ouvrez ce fichier sur l’autre ordinateur.</p>
        <div class="actions"><button type="button" class="btn small ghost" id="fqexp">⬇ Enregistrer ma mémoire</button><button type="button" class="btn small ghost" id="fqimp">⬆ Ouvrir une mémoire</button><input type="file" id="fqfic" accept=".json,application/json" hidden><button type="button" class="btn small ghost" id="fqraz">Tout remettre à zéro</button></div></details>
      <p class="vnote" id="fqmsg" role="status">${msg}</p>`;
    const avis = () => { const deja = m.count - neuves; $('#fqav').textContent = !nb ? 'Choisissez au moins un chapitre.' : m.count < nb ? `${nb} chapitres pour ${m.count} questions : certains chapitres n’auront pas de question.` : deja > 0 ? `Il reste ${neuves} question${s(neuves)} nouvelle${s(neuves)} : ${deja} question${s(deja)} déjà imprimée${s(deja)} reviendr${deja > 1 ? 'ont' : 'a'}, les plus anciennes d’abord.` : `${nb} chapitre${s(nb)} · ${neuves} questions nouvelles.`; };
    avis();
    const fait = (f, sel) => { f(); garder(m); dessine(); if (sel) $(sel)?.focus({ preventScroll: true }); };
    $$('[data-fqc]', box).forEach((b) => b.addEventListener('click', () => fait(() => { const id = b.dataset.fqc; m.ids = ordre.filter((x) => (x === id ? !m.ids.includes(id) : m.ids.includes(x))); }, `[data-fqc="${b.dataset.fqc}"]`)));
    $('#fqtout').addEventListener('click', () => fait(() => { m.ids = [...ordre]; }, '#fqtout')); $('#fqrien').addEventListener('click', () => fait(() => { m.ids = []; }, '#fqrien'));
    $('#fqn').addEventListener('input', (e) => { m.count = Number(e.target.value); $('#fqo').textContent = m.count; garder(m); avis(); });
    $$('[data-fqr]', box).forEach((b) => b.addEventListener('click', () => fait(() => { m.corr = b.dataset.fqr; }, `[data-fqr="${b.dataset.fqr}"]`)));
    $('#fqgo').addEventListener('click', () => ouvrir(tirer(banque, m, m.ids, m.count)));
    $$('[data-fqf]', box).forEach((b) => b.addEventListener('click', () => { const f = m.fiches[Number(b.dataset.fqf)]; ouvrir(f.items, f.t); }));
    $$('[data-fqd]', box).forEach((b) => b.addEventListener('click', () => { m.fiches.splice(Number(b.dataset.fqd), 1); garder(m); dessine('Fiche retirée de la liste. Ses questions restent comptées comme déjà imprimées.'); }));
    $('#fqexp').addEventListener('click', () => {
      const url = URL.createObjectURL(new Blob([JSON.stringify({ appli: REGLAGES.id, niveau: REGLAGES.niveau, vus: m.vus, fiches: m.fiches })], { type: 'application/json' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: `memoire-qcm-${REGLAGES.id}-${REGLAGES.niveau.toLowerCase()}.json` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
    });
    $('#fqimp').addEventListener('click', () => $('#fqfic').click());
    $('#fqfic').addEventListener('change', async (e) => {
      try {
        const d = JSON.parse(await e.target.files[0].text());
        if (d.appli !== REGLAGES.id || d.niveau !== REGLAGES.niveau) { dessine('Ce fichier ne vient pas de cette appli : rien n’a été changé.'); return; }
        Object.assign(m, reunir(m, d)); garder(m); dessine('Les deux mémoires sont réunies.');
      } catch { dessine('Ce fichier n’a pas pu être lu : rien n’a été changé.'); }
    });
    let sur = false;
    $('#fqraz').addEventListener('click', (e) => { if (!sur) { sur = true; e.target.textContent = 'Confirmer : effacer la mémoire et la liste des fiches'; return; } m.vus = {}; m.fiches = []; garder(m); dessine('Mémoire effacée : toutes les questions sont de nouveau nouvelles.'); });
  }
  dessine();
}

// ───── La fiche ─────
const tete = (F, corr) => `<header class="fq-tete"><img class="fq-logo" src="assets/logo.png" alt=""><div><b>${TITRE}</b><span>${corr ? 'Correction du QCM' : 'QCM'} · ${F.titres}</span></div>${corr ? '' : `<div class="fq-nom"><span>Prénom : ………………………………</span><span>Date : ………………………</span><b class="fq-note">…… / ${F.items.length}</b></div>`}</header>`;
function questionHtml(x, i, Q) {
  const L = Math.max(...Q.choix.map(long)), dessins = Q.choix.some((c) => /<svg|class="qrep"/.test(c)), cols = dessins ? (/class="qrep large/.test(Q.choix.join('')) ? 2 : 4) : L <= 13 ? 4 : L <= 42 ? 2 : 1;
  return `<li class="fq-q" data-i="${i}"><div class="fq-e"><b>${i + 1}.</b> <span>${typo(Q.q)}</span><button type="button" class="btn small ghost no-print" data-fqx="${i}" title="Remplacer cette question par une autre du même chapitre">↻ Remplacer</button></div>${Q.texte ? `<div class="fq-txt">${Q.texte}</div>` : ''}
      <div class="fq-r">${Q.fig ? `<div class="fq-fig">${Q.fig}</div>` : ''}<ul class="fq-c c${cols}"${dessins && cols === 4 ? ' data-large' : ''}>${x.o.map((k, j) => `<li><i class="fq-case" aria-hidden="true"></i><b>${'ABCD'[j]}</b> <span>${typo(Q.choix[k])}</span></li>`).join('')}</ul></div></li>`;
}
const corrigeHtml = (x, i, Q, c) => `<li class="fq-k"><b class="fq-kn">${i + 1}.</b><b class="fq-kl">${'ABCD'[x.o.indexOf(0)]}</b><div><span class="fq-kq">${typo(Q.q)}</span><span class="fq-kr">${typo(Q.choix[0])}</span><span class="fq-kw">${typo(Q.why)} <small>(chapitre ${c.n})</small></span></div></li>`;

/** Largeur réelle d'un dessin : un dessin limité en hauteur ne remplit pas toute sa boîte. */
const largeur = (d) => { const r = d.getBoundingClientRect(), v = d.viewBox?.baseVal; return v?.width && v.height ? Math.min(r.width, (r.height * v.width) / v.height) : r.width; };
/** Réponses à côté de la figure, quand cela gagne de la place sans la rapetisser. */
function cote(page) {
  page.style.width = '190mm'; page.style.maxWidth = 'none';
  // Réponses dessinées : quatre de front ; deux si un dessin serait coupé en deux rangées, ou ses lettres trop petites.
  page.querySelectorAll('.fq-c[data-large]').forEach((c) => {
    const h = () => [...c.querySelectorAll('.qrep')].map((x) => x.getBoundingClientRect().height);
    c.classList.replace('c4', 'c2'); const deux = h(); c.classList.replace('c2', 'c4');
    const petit = [...c.querySelectorAll('.qrep svg')].some((d) => d.querySelector('text') && d.viewBox?.baseVal && d.viewBox.baseVal.width > d.viewBox.baseVal.height * 1.15); // figure large avec des lettres : elles seraient illisibles
    if (petit || h().some((x, k) => x > deux[k] * 1.05)) c.classList.replace('c4', 'c2');
  });
  page.querySelectorAll('.fq-r:has(.fq-fig)').forEach((r) => {
    r.classList.remove('cote');
    const f = r.querySelector('.fq-fig'), dessins = [...f.querySelectorAll('svg, img, table')], L = () => dessins.map(largeur), h = r.getBoundingClientRect().height, l = L();
    r.classList.add('cote');
    const l2 = L(), serre = f.scrollWidth > f.clientWidth + 1 || dessins.some((d, k) => l[k] && l2[k] < l[k] * 0.8);
    if (serre || r.querySelector('.fq-c .qrep') || r.getBoundingClientRect().height > h * 0.92) r.classList.remove('cote');
  });
  page.style.width = ''; page.style.maxWidth = '';
}
/** Si un texte à peine plus petit fait gagner une page, on le prend (jamais sous 10,5 pt pour l'élève). */
function ajuster(page, tailles) {
  const pages = () => Math.ceil(page.getBoundingClientRect().height / ((272 * 96) / 25.4));
  page.style.width = '190mm'; page.style.maxWidth = 'none';
  const n = tailles.map((t) => { page.style.fontSize = `${t}pt`; return pages(); }), mieux = Math.min(...n);
  page.style.fontSize = `${tailles[n.indexOf(mieux)]}pt`; page.style.width = ''; page.style.maxWidth = '';
}

function apercu(ctx, banque, F, retour) {
  const chap = Object.fromEntries(banque.chapitres.map((c) => [c.id, c]));
  F.items = F.items.filter((x) => chap[x.id] && x.k < chap[x.id].total);
  let quitter = () => {};
  function dessine(y = 0) {
    quitter();
    const ids = [...new Set(F.items.map((x) => x.id))], Qs = F.items.map((x) => banque.question(x.id, x.k, x.g));
    F.titres = ids.length === 1 ? `Chapitre ${chap[ids[0]].n} : ${chap[ids[0]].titre}` : `Chapitres ${ids.map((id) => chap[id].n).join(', ').replace(/, ([^,]*)$/, ' et $1')}`;
    const fiche = `<section class="fq-page">${tete(F, false)}<p class="fq-cons">Coche la bonne réponse. Une seule réponse est juste.</p><ol class="fq-l">${F.items.map((x, i) => questionHtml(x, i, Qs[i])).join('')}</ol></section>`;
    const corrige = `<section class="fq-page fq-corr${F.corr === 'avec' ? ' fq-saut' : ''}">${tete(F, true)}<ol class="fq-l">${F.items.map((x, i) => corrigeHtml(x, i, Qs[i], chap[x.id])).join('')}</ol></section>`;
    ctx.setView(`<div class="no-print pbar"><h1>Fiche QCM : aperçu avant impression</h1>
      <p class="lead">${F.items.length} questions · ${F.titres}.</p>
      <div class="field"><span class="lab">Correction</span><div class="chips">${[['sans', 'Sans correction'], ['avec', 'Avec la correction, sur une page à part'], ['seule', 'La correction seule']].map(([k, t]) => `<button type="button" class="chip" data-fqr="${k}" aria-pressed="${F.corr === k}">${t}</button>`).join('')}</div></div>
      <div class="actions"><button class="btn big" id="xprint">🖨 Imprimer / Enregistrer en PDF</button><button class="btn ghost" id="xback">← Retour</button></div>
      <p class="vnote" id="fqetat" role="status"></p>
      <p class="vnote">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » comme imprimante pour obtenir le fichier.</p>
      <p class="xmsg" id="xmsg" role="alert"${framed() ? '' : ' hidden'}>${framed() ? BLOCKED : ''}</p></div>
      <div class="xpaper fq-papier" id="xpaper">${F.corr === 'seule' ? '' : fiche}${F.corr === 'sans' ? '' : corrige}</div>`, { title: 'Fiche QCM' });
    ctx.mount(null);
    window.scrollTo(0, y);
    document.body.classList.add('printing');
    const pageNormale = orienterPage(false);
    quitter = () => { document.body.classList.remove('printing'); pageNormale(); };
    ctx.mount({ destroy: quitter });
    const place = () => $$('.fq-page').forEach((x) => { cote(x); ajuster(x, x.classList.contains('fq-corr') ? [10.5, 10, 9.5] : [11.5, 11, 10.5]); });
    place(); document.fonts?.ready.then(place); $$('.fq-papier img').forEach((im) => im.decode?.().then(place, () => {}));
    const etat = () => { $('#fqetat').textContent = F.t ? `Fiche gardée dans « Mes dernières fiches » (${new Date(F.t).toLocaleDateString('fr-FR')}) : ses questions sont comptées comme déjà imprimées.` : 'Les questions seront comptées comme déjà imprimées quand vous cliquerez sur « Imprimer ».'; };
    etat();
    $$('[data-fqr]').forEach((b) => b.addEventListener('click', () => { F.corr = b.dataset.fqr; const m = memoire(); m.corr = F.corr; garder(m); dessine(window.scrollY); $(`[data-fqr="${F.corr}"]`)?.focus({ preventScroll: true }); }));
    $$('[data-fqx]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.fqx), x = F.items[i]; F.passees ??= new Set(); F.passees.add(cle(x.id, x.k));
      const sauf = new Set([...F.passees, ...F.items.map((z) => cle(z.id, z.k))]), pris = new Set(F.items.map((z) => cle(z.id, z.k)));
      const k = choisir(banque, memoire(), x.id, 1, sauf)[0] ?? choisir(banque, memoire(), x.id, 1, pris)[0];
      if (k === undefined) return; // les 40 questions du chapitre sont déjà sur la fiche
      F.items = F.items.map((z, j) => (j === i ? item(x.id, k) : z)); F.t = 0; // la fiche a changé : c'est une nouvelle fiche
      dessine(window.scrollY); $(`[data-fqx="${i}"]`)?.focus({ preventScroll: true });
    }));
    $('#xprint').addEventListener('click', () => {
      if (F.t) return;
      const m = memoire(); F.t = Date.now(); for (const x of F.items) m.vus[cle(x.id, x.k)] = F.t;
      m.fiches = [{ t: F.t, items: F.items }, ...m.fiches].slice(0, GARDEES); garder(m); etat();
    });
    boutonImprimer();
    $('#xback').addEventListener('click', () => { quitter(); retour(); $('#fq')?.scrollIntoView(); });
  }
  dessine();
}
