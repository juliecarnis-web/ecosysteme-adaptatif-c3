// « En classe » : la liste du lundi et les textes du jeudi et du vendredi au tableau ; les dictées à trous à imprimer ou à projeter.
import { dansPont, params, aff, esc, typo, s_, store, infoCouleur, cfgVoix, entete, lien, semaineCourante, propres, puces, valeur, ecranTni, feuille, imprimer, titreSemaine } from './commun.js';
import { NOTIONS } from '../content/notions.js';
import { $, $$ } from '../ui.js';
import { COULEURS, SEMAINES, motsDe, phrases } from '../semaines/index.js';
import { dicteur, taire, precharger } from './voix.js';
import { jetons, possibles, tirer, trou, assembler, QUOI, AIDES } from './trous.js';

/** Ouvert depuis l'espace enseignant ou « Dans ma classe ! » : on y revient, et rien n'est montré au départ. */
/** Pendant une évaluation, pas le nom de l'œuvre : il donnerait des mots de la dictée. */
const entree = (s) => (deProf() ? `Semaine ${s.n}` : titreSemaine(s));
const deProf = () => params().get('de') === 'prof';
/** Pendant une projection d'une étape gardée dans « Dans ma classe ! » : l'accueil, qui prévient le portail que c'est fini. */
const retourClasse = () => { location.hash = deProf() ? '#prof' : dansPont() && !document.documentElement.classList.contains('pont-regle') ? '#accueil' : '#classe'; };
/** Bas de la page « En classe » : choisir la semaine, puis le jour. */
/** Nombre de lignes par colonne (lundi) qui donne les plus grandes lettres au tableau. */
const lignes = (n) => { let m = [0, 9]; for (let r = 7; r <= 14; r++) { const t = Math.min(1240 / (n.reduce((a, x) => a + Math.ceil(x / r), 0) * 6.2 + n.length * 1.6), 530 / ((r + 2) * 1.3)); if (t > m[0]) m = [t, r]; } return m[1]; };
export function rubrique() {
  const P = SEMAINES.filter((s) => s.pret), id = (params().get('n') || '').split(',')[0], s = P.find((x) => x.id === id) ?? P.find((x) => x.id === store.getPref('semaine', '01')) ?? P[0]; // #classe?n=05 : la semaine demandée
  const c = (href, t, x) => `<a class="ncard bcard" style="text-decoration:none" href="${href}"><span class="ntitle">${t}</span><span class="bdesc">${x}</span></a>`;
  return `<section class="bclasse" id="dclasse" aria-labelledby="dcl"><h2 id="dcl">Les dictées de la semaine</h2>
    <p><label for="dsemaine"><b>Semaine</b></label> <select id="dsemaine">${SEMAINES.map((x) => `<option value="${x.id}" ${x.id === s.id ? 'selected' : ''} ${x.pret ? '' : 'disabled'}>${x.n} · ${x.oeuvre}${x.pret ? '' : ' (bientôt)'}</option>`).join('')}</select></p>
    <div class="picker" id="djoursc">${cartes(s).map((x) => c(...x)).join('')}</div></section>`;
}
// « outil= » : ces adresses ouvrent directement le tableau. « Dans ma classe ! » les enregistre comme réglage et les projette telles quelles.
const TABLEAU = '&outil=dictee';
const cartes = (s) => [[lien('classe-lundi', s, TABLEAU), 'Lundi : dictée de mots', 'La liste par couleur, à montrer ou à masquer.'], [lien('classe-jeudi', s, TABLEAU), 'Jeudi : autodictée', 'Les noms propres, puis la correction par couleur.'], [lien('classe-vendredi', s, TABLEAU), 'Vendredi : dictée préparée', 'La voix peut dicter. Puis la correction par couleur.'], [lien('classe-trous', s, TABLEAU), 'Dictée à trous', 'Une fiche à imprimer ou à projeter, pour les élèves en difficulté.']];
export function brancherRubrique() { $('#dsemaine')?.addEventListener('change', (e) => { store.setPref('semaine', e.target.value); const s = SEMAINES.find((x) => x.id === e.target.value); $$('#djoursc a').forEach((a, i) => { a.href = cartes(s)[i][0]; }); }); }

export function ouvrir(ctx, jour) { const s = semaineCourante(); ({ lundi: mots, mardi: regle }[jour] ?? texte)(ctx, s, jour); }

// ───── Mardi : la règle, point par point ─────
function regle(ctx, s) {
  const r = NOTIONS.find((n) => n.id === s.id).retiens, T = [...r.points, `<b>L'idée clé :</b> ${r.idea}`]; let n = 1, ui = { maj() {} };
  const A = { suite: () => { if (n < T.length) { n++; ui.maj(); } }, avant: () => { if (n > 1) { n--; ui.maj(); } } };
  ui = ecranTni(ctx, { titre: `${titreSemaine(s)} · Mardi`, quitter: retourClasse, touches: { ' ': A.suite, ArrowRight: A.suite, ArrowLeft: A.avant },
    dessiner: () => ({ actions: A, max: 2, cls: 'texte', droite: `${n} / ${T.length}`, corps: `<div class="dregletni"><h2>${s.regle}</h2>${T.slice(0, n).map((x, k) => `<p class="${k === T.length - 1 ? 'idee' : ''}">${x}</p>`).join('')}</div>`,
      boutons: `<button class="btn ghost" data-act="avant" ${n > 1 ? '' : 'disabled'} aria-label="Revenir">◀</button><button class="btn go" data-act="suite" ${n < T.length ? '' : 'disabled'}>${n < T.length ? 'La suite' : 'Règle complète'} <kbd>Espace</kbd></button>` }) });
}

// ───── Lundi ─────
function mots(ctx, s) {
  const L = motsDe(s, 3); let caches = new Set(deProf() ? L.map((_, i) => i) : []), cols = store.getPref('tniCouleurs', [1, 2, 3]);
  const A = { masquer: () => { caches = caches.size ? new Set() : new Set(L.map((_, i) => i)); ui.maj(); } };
  for (const c of [1, 2, 3]) A[`c${c}`] = () => { cols = cols.includes(c) ? (cols.length > 1 ? cols.filter((x) => x !== c) : cols) : [...cols, c].sort(); store.setPref('tniCouleurs', cols); ui.maj(); };
  let ui = { maj() {} };
  ui = ecranTni(ctx, { titre: `${entree(s)} · Lundi`, quitter: retourClasse, touches: { ' ': A.masquer, 1: A.c1, 2: A.c2, 3: A.c3 },
    dessiner() {
      setTimeout(() => $$('.dtm').forEach((b) => b.addEventListener('click', (e) => { const i = Number(b.dataset.i); if (!caches.delete(i)) caches.add(i); ui.maj(); if (!e.detail) $(`.dtm[data-i="${i}"]`)?.focus(); })), 0);
      return { actions: A, max: 2.2, droite: `${L.filter((x) => cols.includes(x.couleur)).length} mots`, cls: 'cols',
        corps: `<div class="dcols" style="--n:${cols.length};--r:${lignes(cols.map((c) => L.filter((x) => x.couleur === c).length))}">${cols.map((c) => `<section class="dcol ${infoCouleur(c).cls}"><h2>${infoCouleur(c).nom}</h2><ul>${L.map((x, i) => (x.couleur === c ? `<li><button type="button" class="dtm${caches.has(i) ? ' cache' : ''}" data-i="${i}" ${caches.has(i) ? 'aria-label="mot masqué"' : ''}>${x.m}</button></li>` : '')).join('')}</ul></section>`).join('')}</div>`,
        boutons: `<button class="btn go" data-act="masquer">${caches.size ? 'Montrer les mots' : 'Masquer les mots'} <kbd>Espace</kbd></button>${bCouleurs(cols)}` };
    } });
}
const bCouleurs = (cols) => COULEURS.map((c) => `<button class="btn ghost dbc ${c.cls}" data-act="c${c.id}" aria-pressed="${cols.includes(c.id)}" title="${c.nom} (${c.id})">${c.nom}</button>`).join('');

// ───── Jeudi et vendredi ─────
function texte(ctx, s, jour) {
  const J = jetons(s, jour, 3), P = phrases(s, jour, 3); let vu = 0, regle = false, mot = null, max = store.getPref('tniMax', 3), voix = null, etat = null;
  precharger(P.flatMap((p) => [p.son, ...p.groupes.flatMap((g) => g.sons)]));
  const A = {
    suite: () => { arreter(); if (vu < max) vu++; else regle = !regle; mot = null; ui.maj(); },
    avant: () => { if (regle) regle = false; else vu = Math.max(0, vu - 1); mot = null; ui.maj(); },
    dicter: () => { if (!voix) voix = dicteur(phrases(s, jour, max), cfgVoix(), (e) => { etat = e; ui.maj(); }); if (etat?.etat === 'joue' || (etat?.etat === 'attend' && cfgVoix().avance === 'auto')) voix.pause(); else if (etat?.etat === 'attend') voix.suivant(); else voix.lire(); },
    encore: () => voix?.encore(),
  };
  for (const c of [1, 2, 3]) A[`c${c}`] = () => { arreter(); max = c; vu = Math.min(vu, c); store.setPref('tniMax', c); ui.maj(); };
  const arreter = () => { voix?.arreter(); voix = null; etat = null; };
  let ui = { maj() {} };
  const noms = () => propres(s, jour, max);
  ui = ecranTni(ctx, { titre: `${entree(s)} · ${jour === 'jeudi' ? 'Jeudi, autodictée' : 'Vendredi, dictée'}`, quitter: retourClasse, nettoyer: taire, touches: { ' ': A.suite, ArrowRight: A.suite, ArrowLeft: A.avant, d: A.dicter, r: A.encore, 1: A.c1, 2: A.c2, 3: A.c3 },
    dessiner() {
      setTimeout(() => $$('.dtj').forEach((b) => b.addEventListener('click', () => { mot = mot === Number(b.dataset.k) ? null : Number(b.dataset.k); ui.maj(); })), 0);
      const bloc = (b) => `<p class="dbloc ${infoCouleur(b).cls}">${b > vu ? '<span class="datt">…</span>' : assembler(J.filter((j) => j.couleur === b), (j) => `${j.note.aide ? `<button type="button" class="dtj${regle && j.note.regle ? ' regle' : ''}${mot === j.k ? ' on' : ''}" data-k="${j.k}">${aff(j.t)}</button>` : aff(j.t)}`)}</p>`;
      const j = mot != null && J[mot];
      return { actions: A, max: 2.4, droite: etat ? typo(etat.etape.titre) : '', cls: 'texte',
        corps: vu === 0 ? `<div class="dattente"><h2>${jour === 'jeudi' ? "J'écris le texte de mémoire" : "J'écoute, puis j'écris"}</h2><div class="dfaits">${[1, 2, 3].slice(0, max).map((c) => `<span class="past ${infoCouleur(c).cls}">${infoCouleur(c).nom} : ${c} partie${s_(c)}</span>`).join('')}</div>${noms().length ? `<p class="dnoms">${noms().map((x) => `<b>${aff(x)}</b>`).join('')}</p>` : ''}${etat ? `<p class="detat">${etat.etat === 'attend' ? '✍️ J’écris.' : etat.etat === 'joue' ? '👂 J’écoute.' : etat.etat === 'erreur' ? 'Le son n’a pas pu être lu.' : ''}</p>` : ''}</div>`
          : `<div class="dcorrige">${[1, 2, 3].slice(0, max).map(bloc).join('')}</div>${j ? `<p class="dexp"><b>${aff(j.t)}</b> ${j.note.aide}</p>` : regle ? `<p class="dexp"><b>${s.regle}</b> ${J.some((x) => x.note.regle && x.couleur <= max) ? 'Les mots de la règle sont encadrés.' : 'Aucun mot de ce texte ne suit la règle de la semaine.'}</p>` : ''}`,
        boutons: `<button class="btn ghost" data-act="avant" ${vu ? '' : 'disabled'} title="Revenir (←)" aria-label="Revenir">◀</button><button class="btn go" data-act="suite">${vu === 0 ? 'Montrer le texte jaune' : vu < max ? `Montrer le ${infoCouleur(vu + 1).nom.toLowerCase()}` : regle ? 'Cacher la règle' : 'Montrer la règle'} <kbd>Espace</kbd></button>
          ${vu === 0 ? `<button class="btn ghost" data-act="dicter" title="La voix dicte (D)">${etat?.etat === 'joue' ? '⏸ Pause' : etat?.etat === 'attend' ? (cfgVoix().avance === 'auto' ? '⏸ Pause' : 'Groupe suivant 🔊') : '🔊 La voix dicte'}</button>${etat ? '<button class="btn ghost" data-act="encore" title="Répéter (R)">↺</button>' : ''}` : ''}
          ${COULEURS.map((c) => `<button class="btn ghost dbc ${c.cls}" data-act="c${c.id}" aria-pressed="${max >= c.id}" title="Jusqu'au ${c.nom.toLowerCase()} (${c.id})">${c.nom}</button>`).join('')}` };
    } });
}

// ───── Dictée à trous : fiche et tableau ─────
const DEF = { jour: 'vendredi', couleur: 1, quoi: 'regle', n: 6, aide: 'aucune', police: 16 };
export function trous(ctx) {
  const s = semaineCourante(), cfg = { ...DEF, ...store.getPref('trous', {}) }; let J, T, sel;
  // Certains textes n'ont aucun mot de la règle (semaine 7) : ce choix n'est alors pas proposé.
  let sortes = QUOI; cfg.voulu ??= cfg.quoi;
  const refaire = (tirage = true) => { J = jetons(s, cfg.jour, cfg.couleur); sortes = QUOI.filter(([q]) => q === 'clic' || possibles(J, s, q).length); cfg.quoi = sortes.some(([q]) => q === cfg.voulu) ? cfg.voulu : sortes[0][0]; if (cfg.quoi === 'clic') sel = tirage ? [] : sel; else if (tirage) sel = tirer(J, s, cfg.quoi, cfg.n); T = new Map(sel.map((k) => [k, trou(J[k], cfg.quoi, cfg.aide)])); };
  ctx.mount(null);
  ctx.setView(`<div class="no-print">${entete(s, 'Dictée à trous', "Pour un élève en grande difficulté : le texte est écrit, il n'écoute et n'écrit que les mots choisis.", ['classe', 'En classe'])}
      <div class="two-col"><div class="panel" id="p"></div><div><h2>Aperçu</h2><p class="vnote" id="info"></p><div id="ap" class="dap"></div></div></div>
      <div class="actions"><button class="btn big" data-i="eleve">🖨 Fiche de l'élève</button><button class="btn ghost" data-i="corrige">🖨 Corrigé</button><button class="btn ghost" id="proj">▶ Projeter</button><button class="btn ghost" id="autre">↻ D'autres trous</button></div><p class="vnote" id="msg" role="status"></p></div>
    <div id="feuilles"></div>`, { title: 'Dictée à trous' });
  const corps = (sol, clic) => [1, 2, 3].slice(0, cfg.couleur).map((b) => `<p>${assembler(J.filter((j) => j.couleur === b), (j) => `${T.has(j.k) ? blanc(T.get(j.k), sol, clic ? j.k : null) : clic && j.mot ? `<button type="button" class="dcli" data-k="${j.k}">${aff(j.t)}</button>` : aff(j.t)}`)}</p>`).join('');
  const blanc = (t, sol, k) => { const fin = t.mot.slice((t.avant + t.reponse).length); const x = sol ? `${esc(t.avant)}<b class="drep">${esc(t.reponse)}</b>${esc(fin)}` : `${esc(t.avant)}<span class="dblanc" style="width:${Math.max(2.2, t.reponse.length * 0.75 + 1.2)}em"></span>${t.choix ? ` <small class="dch2">(${t.choix.map(esc).join(' / ')})</small>` : ''}`; return k != null ? `<button type="button" class="dcli on" data-k="${k}">${x}</button>` : `<span class="dbl">${x}</span>`; };
  const banque = () => (cfg.aide === 'liste' && sel.length ? `<p class="dbanque">${[...sel].map((k) => T.get(k).mot).sort((a, b) => a.localeCompare(b, 'fr')).map((x) => `<span>${esc(x)}</span>`).join('')}</p>` : '');
  function maj(foc) {
    store.setPref('trous', cfg);
    const poss = cfg.quoi === 'clic' ? J.filter((j) => j.mot).length : possibles(J, s, cfg.quoi).length;
    $('#p').innerHTML = typo(`<h2>Réglages</h2>${puces(cfg, 'jour', 'Texte', [['jeudi', 'Jeudi'], ['vendredi', 'Vendredi']])}${puces(cfg, 'couleur', 'Longueur', [[1, 'Jaune'], [2, 'Jaune + vert'], [3, 'Les trois']])}${puces(cfg, 'quoi', "Ce que l'élève écrit", sortes)}
      ${cfg.quoi === 'clic' ? '' : `<div class="field"><span class="lab">Nombre de trous (${poss} possibles)</span><div class="stepper"><button type="button" data-n="-1" aria-label="Un trou de moins">−</button><output aria-live="polite">${sel.length}</output><button type="button" data-n="1" aria-label="Un trou de plus">+</button></div></div>`}
      ${puces(cfg, 'aide', 'Aide', AIDES)}${puces(cfg, 'police', 'Taille sur la fiche', [[14, '14'], [16, '16'], [20, '20'], [24, '24']])}`);
    $('#info').textContent = typo(cfg.quoi === 'clic' ? 'Clique sur les mots à enlever.' : "Clique sur un mot pour l'enlever ou le remettre.");
    $('#ap').innerHTML = typo(banque() + corps(false, true));
    const t = `Semaine ${s.n} · Dictée à trous`, st = `style="font-size:${cfg.police}pt"`;
    $('#feuilles').innerHTML = typo(feuille('eleve', t, `<div class="dft" ${st}>${banque()}${corps(false)}</div>`) + feuille('corrige', t, `<div class="dft" ${st}>${corps(true)}</div><p class="dnote">Texte à dicter en entier, en marquant une pause à chaque trou.</p>`));
    $$('#p .chip[data-g]').forEach((b) => b.addEventListener('click', () => { const g = b.dataset.g; cfg[g] = valeur(b.dataset.v); if (g === 'quoi') cfg.voulu = cfg.quoi; refaire(g !== 'aide' && g !== 'police'); maj(`.chip[data-g="${g}"][data-v="${b.dataset.v}"]`); }));
    $$('#p [data-n]').forEach((b) => b.addEventListener('click', () => { cfg.n = Math.min(poss, Math.max(1, sel.length + Number(b.dataset.n))); refaire(); maj(`[data-n="${b.dataset.n}"]`); }));
    $$('#ap .dcli').forEach((b) => b.addEventListener('click', () => { const k = Number(b.dataset.k); sel = sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k].sort((a, c) => a - c); if (cfg.quoi !== 'clic') cfg.n = Math.max(1, sel.length); T = new Map(sel.map((x) => [x, T.get(x) ?? trou(J[x], cfg.quoi === 'fins' && !possibles(J, s, 'fins').includes(x) ? 'clic' : cfg.quoi, cfg.aide)])); maj(); }));
    if (foc) $(foc)?.focus();
  }
  refaire(); maj();
  $('#autre').addEventListener('click', () => { if (cfg.quoi === 'clic') { sel = []; T = new Map(); } else refaire(); maj(); });
  $$('[data-i]').forEach((b) => b.addEventListener('click', () => imprimer(b.dataset.i, $('#msg'))));
  $('#proj').addEventListener('click', () => { let sol = false, ui = { maj() {} }; const A = { voir: () => { sol = !sol; ui.maj(); } }; ui = ecranTni(ctx, { titre: `${titreSemaine(s)} · Dictée à trous`, quitter: () => trous(ctx), touches: { ' ': A.voir }, dessiner: () => ({ actions: A, max: 2.4, cls: 'texte', droite: `${sel.length} trou${s_(sel.length)}`, corps: `<div class="dcorrige dtp">${sol ? '' : banque()}${corps(sol)}</div>`, boutons: `<button class="btn go" data-act="voir">${sol ? 'Cacher les réponses' : 'Montrer les réponses'} <kbd>Espace</kbd></button>` }) }); });
}
