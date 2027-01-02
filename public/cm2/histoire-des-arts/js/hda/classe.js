// « En classe » : la séance de la semaine au tableau, étape par étape. Chaque étape a son adresse (#classe-dessiner?n=23&outil=hda…).
import { $, $$, esc, store, params, semaineCourante, titreSemaine, tableau, ecranTni, imprimer, dansPont, retourClasse } from './commun.js';
import { feuillesSeyes } from './seyes.js';
import { oeuvreHtml, cartelHtml, lienVideo } from './images.js';
import { decouvrir, decouverteIci } from './rideau.js';
import { CLASSES, classer, decouper } from './lexique.js';
import { LISTE, semaine } from '../oeuvres/index.js';
import { codeDe } from '../content/notions.js';

export const ETAPES = [
  ['dessiner', '①', 'Dictée dessinée', 'Le texte, à montrer ou à masquer, et le minuteur. L’œuvre reste cachée.'],
  ['decouvrir', '②', 'Découvrir l’œuvre', 'L’œuvre en grand, la loupe, le cartel et ce que l’on observe.'],
  ['mots', '③', 'Collecte de mots', 'Tu tapes les mots de la classe, l’appli les range.'],
  ['ecrire', '④', 'Production écrite', 'Les consignes et les mots de la classe restent affichés.'],
  ['adulte', '✍', 'Dictée à l’adulte', 'Tu tapes le texte d’un élève. Il s’affiche en grand ou s’imprime en cursive sur Seyès. Rien n’est enregistré.'],
  ['videos', '⑤', 'Vidéos et sons', 'Les liens de la semaine.'],
  ['qcm', '⑥', 'QCM sur l’ardoise', 'Dix questions, une par écran.'],
];
const etapes = (s, ici) => `<nav class="etapes" aria-label="Étapes de la séance">${ETAPES.map(([id, n, t]) => `<a href="${tableau(id, s)}" title="${t}" aria-label="${t}"${id === ici ? ' aria-current="step"' : ''}>${n}</a>`).join('')}</nav>`;

/** Les étapes voisines, pour les flèches ◀ ▶ et les touches ← →. */
const pas = (s, ici) => { const i = ETAPES.findIndex(([id]) => id === ici); return { avant: ETAPES[i - 1] && tableau(ETAPES[i - 1][0], s), apres: ETAPES[i + 1] && tableau(ETAPES[i + 1][0], s) }; };
/** Bas de la page « En classe » : choisir la semaine, puis l'étape. */
export function rubrique() {
  const s = semaine(codeDe((params().get('n') || '').split(',')[0])) ?? semaineCourante();
  return `<section class="bclasse" id="hclasse" aria-labelledby="hcl"><h2 id="hcl">La séance de la semaine</h2>
    <p><label for="hsemaine"><b>Semaine</b></label> <select id="hsemaine">${LISTE.map((o) => `<option value="${o.id}"${o.id === s.id ? ' selected' : ''}${semaine(o.id) ? '' : ' disabled'}>${o.n} · ${esc(o.court)}${semaine(o.id) ? '' : ' (bientôt)'}</option>`).join('')}</select></p>
    <div class="picker hetapes">${ETAPES.map(([id, n, t, x]) => `<a class="ncard bcard" href="${tableau(id, s)}"><span class="ntitle">${n} ${t}</span><span class="bdesc">${x}</span></a>`).join('')}</div></section>`;
}
export function brancherRubrique() {
  $('#hsemaine')?.addEventListener('change', (e) => { const s = semaine(e.target.value); if (!s) return; store.setPref('semaine', s.id); $$('.hetapes a').forEach((a, i) => { a.href = tableau(ETAPES[i][0], s); }); });
}

// ───── ① Dictée dessinée ─────
const MINUTES = [5, 10, 15, 20];
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function bip() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 740; g.gain.setValueAtTime(0.2, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 1); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 1); } catch { /* pas de son */ } }
function dessiner(ctx) {
  const s = semaineCourante(); let vue = 'rien', min = store.getPref('minuteur', 10), reste = min * 60, fin = 0, h = null;
  if (!MINUTES.includes(min)) { min = 10; reste = 600; }
  const tic = () => { reste = Math.max(0, (fin - Date.now()) / 1000); const e = $('#hclock'); if (e) { e.textContent = mmss(Math.ceil(reste)); e.classList.toggle('low', reste <= 30); } if (!reste) { arret(); bip(); ui.maj(); } };
  const arret = () => { clearInterval(h); h = null; };
  const A = {
    texte: () => { vue = vue === 'texte' ? 'rien' : 'texte'; ui.maj(); }, consigne: () => { vue = vue === 'consigne' ? 'rien' : 'consigne'; ui.maj(); },
    minuteur: () => { if (h) arret(); else { if (!reste) reste = min * 60; fin = Date.now() + reste * 1000; h = setInterval(tic, 250); } ui.maj(); },
    moins: () => regler(-1), plus: () => regler(1),
  };
  const regler = (d) => { min = MINUTES[Math.min(MINUTES.length - 1, Math.max(0, MINUTES.indexOf(min) + d))]; store.setPref('minuteur', min); arret(); reste = min * 60; ui.maj(); };
  let ui = { maj() {} };
  ui = ecranTni(ctx, { titre: titreSemaine(s), pas: pas(s, 'dessiner'), nettoyer: arret, touches: { ' ': A.texte, c: A.consigne, m: A.minuteur },
    dessiner: () => ({ actions: A, etapes: etapes(s, 'dessiner'), max: vue === 'rien' ? 2 : 1.5, cls: vue === 'rien' ? 'hcentre' : 'htexte',
      droite: `<span id="hclock" class="hclock${h ? ' marche' : ''}${reste <= 30 ? ' low' : ''}">${mmss(Math.ceil(reste))}</span>`,
      corps: vue === 'texte' ? `<h2>Le texte</h2>${s.dictee.texte.map((p) => `<p>${esc(p)}</p>`).join('')}`
        : vue === 'consigne' ? `<h2>Je dessine</h2><ul class="hcons">${s.dictee.consigne.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`
          : `<p class="hgros" aria-hidden="true">✏️</p><h2>${reste ? 'Ferme les yeux. Écoute. Imagine.' : 'C’est fini : pose ton crayon.'}</h2><p>${reste ? 'Ensuite, tu dessineras ce que tu as imaginé.' : 'Tout à l’heure, tu compareras ton dessin avec l’œuvre.'}</p>`,
      boutons: `<button class="btn go" data-act="texte">${vue === 'texte' ? 'Masquer le texte' : 'Montrer le texte'} <kbd>Espace</kbd></button><button class="btn ghost" data-act="consigne" aria-pressed="${vue === 'consigne'}">${vue === 'consigne' ? 'Masquer la consigne' : 'Montrer la consigne'}</button><button class="btn ghost" data-act="minuteur" title="Minuteur (M)">${h ? '⏸ Pause' : '⏱ Démarrer'}</button><button class="btn ghost hp" data-act="moins" aria-label="Moins de temps">−</button><button class="btn ghost hp" data-act="plus" aria-label="Plus de temps">+</button>` }) });
}

// ───── ② Découvrir l'œuvre ─────
function decouvrirOeuvre(ctx) {
  const s = semaineCourante(); let ouvert = decouverteIci(s.id), cartel = false, obs = 0;
  const A = {
    ouvrir: () => { if (!ouvert) { ouvert = true; decouvrir(s.id); } else ouvert = false; cartel = false; obs = 0; ui.maj(); },
    cartel: () => { if (!ouvert) return; cartel = !cartel; ui.maj(); },
    observer: () => { if (!ouvert) return; obs = obs >= s.observe.length ? 0 : obs + 1; ui.maj(); },
    loupe: () => $('.dmain .oimg')?.click(), ecouter: () => $('.dmain .ecoute')?.click(),
  };
  let ui = { maj() {} };
  ui = ecranTni(ctx, { titre: titreSemaine(s), pas: pas(s, 'decouvrir'), touches: { ' ': () => (ouvert ? A.observer() : A.ouvrir()), c: A.cartel, o: A.observer, z: A.loupe, e: A.ecouter },
    dessiner: () => ({ actions: A, etapes: etapes(s, 'decouvrir'), max: 1.6, cls: ouvert ? `hdec${cartel || obs ? ' avec' : ''}${s.image.l > s.image.h * 1.15 ? ' large' : ''}` : 'hcentre',
      corps: ouvert ? `<div class="hoeuvre">${oeuvreHtml(s, { legende: false })}</div>${cartel || obs ? `<div class="hcote ajuste" data-max="1.5">${cartel ? cartelHtml(s) : ''}${obs ? `<div class="hobs"><h2>${s.ecoute ? 'J’écoute et j’observe' : 'J’observe'}</h2><ul>${s.observe.slice(0, obs).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div>` : ''}`
        : `<p class="hgros" aria-hidden="true">${s.ecoute ? '🎻' : '🖼️'}</p><h2>As-tu fini ton dessin ?</h2><p>${s.ecoute ? 'Pose ton crayon. Nous allons écouter l’œuvre.' : 'Pose ton crayon. Nous allons découvrir l’œuvre.'}</p>`,
      boutons: ouvert ? `<button class="btn go" data-act="observer">${obs >= s.observe.length ? 'Masquer les observations' : obs ? 'Observation suivante' : 'J’observe'} <kbd>Espace</kbd></button><button class="btn ghost" data-act="cartel" aria-pressed="${cartel}">${cartel ? 'Masquer le cartel' : 'Montrer le cartel'}</button>${s.ecoute ? '<button class="btn ghost" data-act="ecouter" title="Écouter (E), ou touche l’image">▶ Écouter</button>' : '<button class="btn ghost" data-act="loupe" title="Agrandir (Z), ou touche l’œuvre">🔍 Agrandir</button>'}<button class="btn ghost" data-act="ouvrir">Recacher</button>` : '<button class="btn go" data-act="ouvrir">Découvrir l’œuvre <kbd>Espace</kbd></button>' }) });
}

// ───── ③ Collecte de mots (gardés en mémoire seulement, jusqu'à la fermeture de la page) ─────
const COLLECTE = {};
const motsDe = (s) => (COLLECTE[s.id] ??= []);
const colonnes = (L, clic = false, choisi = -1) => `<div class="hcols">${CLASSES.filter(([c]) => c !== 'autres' || L.some((m) => m.c === c)).map(([c, nom]) => `<section class="hcol ${c}${L.filter((m) => m.c === c).length > 8 ? ' long' : ''}"><h3>${nom}</h3><ul>${L.map((m, i) => (m.c === c ? `<li>${clic ? `<button type="button" class="hmot${i === choisi ? ' on' : ''}" data-i="${i}">${esc(m.t)}</button>` : esc(m.t)}</li>` : '')).join('')}</ul></section>`).join('')}</div>`;
function mots(ctx) {
  const s = semaineCourante(), L = motsDe(s); let choisi = -1;
  const A = {
    banque: () => { for (const [c, B] of Object.entries(s.banque)) for (const t of B) if (!L.some((m) => m.t.toLowerCase() === t.toLowerCase())) L.push({ t, c }); ui.maj(); },
    vider: () => { L.length = 0; choisi = -1; ui.maj(); },
    oter: () => { if (choisi >= 0) L.splice(choisi, 1); choisi = -1; ui.maj(); },
    ...Object.fromEntries(CLASSES.map(([c]) => [`v-${c}`, () => { if (L[choisi]) L[choisi].c = c; choisi = -1; ui.maj(); }])),
  };
  let ui = { maj() {} };
  ui = ecranTni(ctx, { titre: titreSemaine(s), pas: pas(s, 'mots'), touches: { Delete: A.oter },
    dessiner: () => ({ actions: A, etapes: etapes(s, 'mots'), max: 1.5, cls: 'hmots', droite: L.length ? `${L.length} mot${L.length > 1 ? 's' : ''}` : '',
      corps: `${L.length ? colonnes(L, true, choisi) : '<div class="hvide"><h2>Quels mots pour parler de cette œuvre ?</h2><p>Nous les rangeons par classe de mots.</p></div>'}`,
      boutons: choisi >= 0 ? `<span class="hchoix"><b>« ${esc(L[choisi].t)} »</b> va dans :</span>${CLASSES.map(([c, nom]) => `<button class="btn ghost hcl ${c}" data-act="v-${c}" aria-pressed="${L[choisi].c === c}">${nom}</button>`).join('')}<button class="btn ghost" data-act="oter">🗑 Retirer</button>`
        : `<form id="hajout"><label class="sr-only" for="hmot">Un ou plusieurs mots, séparés par une virgule</label><input id="hmot" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="300" placeholder="un voile, mystérieux, sourire…"><button class="btn" type="submit">Ajouter</button></form><button class="btn ghost" data-act="banque">Ajouter la banque de mots</button>${L.length ? '<button class="btn ghost" data-act="vider">Tout effacer</button>' : ''}`,
      apres: () => {
        $$('.hmot').forEach((b) => b.addEventListener('click', () => { const i = Number(b.dataset.i); choisi = choisi === i ? -1 : i; ui.maj(); }));
        $('#hajout')?.addEventListener('submit', (e) => { e.preventDefault(); for (const t of decouper($('#hmot').value)) if (!L.some((m) => m.t.toLowerCase() === t.toLowerCase())) L.push({ t, c: classer(t) }); ui.maj(); $('#hmot').focus(); });
      } }) });
}

// ───── ④ Production écrite ─────
function ecrire(ctx) {
  const s = semaineCourante(); let k = 0, debuts = true;
  const choisis = () => (motsDe(s).length ? motsDe(s) : Object.entries(s.banque).flatMap(([c, B]) => B.map((t) => ({ t, c }))));
  const A = { debuts: () => { debuts = !debuts; ui.maj(); }, suite: () => { k = (k + 1) % s.ecrire.length; ui.maj(); }, ...Object.fromEntries(s.ecrire.map((_, i) => [`p${i}`, () => { k = i; ui.maj(); }])) };
  let ui = { maj() {} };
  ui = ecranTni(ctx, { titre: titreSemaine(s), pas: pas(s, 'ecrire'), touches: { ' ': A.suite, d: A.debuts },
    dessiner: () => { const t = s.ecrire[k]; return { actions: A, etapes: etapes(s, 'ecrire'), max: 1.5, cls: 'hecrire', droite: motsDe(s).length ? 'Nos mots' : 'Banque de mots',
      corps: `<section class="hcons1"><h2>${k + 1}. ${t.titre}</h2><p><b>${esc(t.q)}</b></p>${debuts ? `<p class="hdeb">${t.debuts.map((d) => `<span>${esc(d)}</span>`).join('')}</p>` : ''}</section>${colonnes(choisis())}`,
      boutons: `${s.ecrire.map((x, i) => `<button class="btn ${i === k ? 'go' : 'ghost'}" data-act="p${i}" aria-pressed="${i === k}">${x.titre}</button>`).join('')}<button class="btn ghost" data-act="debuts">${debuts ? 'Masquer' : 'Montrer'} les débuts de phrases</button>` }; } });
}

// ───── ⑤ Vidéos et sons ─────
function videos(ctx) {
  const s = semaineCourante();
  ecranTni(ctx, { titre: titreSemaine(s), pas: pas(s, 'videos'), dessiner: () => ({ etapes: etapes(s, 'videos'), max: 1.6, cls: 'hvideos', corps: `<h2>Pour aller plus loin</h2><div class="hliens">${s.videos.map(lienVideo).join('')}</div>`, boutons: `<a class="btn go" href="${tableau('qcm', s)}">QCM sur l’ardoise →</a>` }) });
}
/** ⑥ : l'écran « QCM » du moteur, lancé directement. */
let AVANT = null, SEANCE = null;
/** Pendant le QCM lancé depuis la séance : la barre des étapes reste là, et ◀ à la première question revient aux vidéos. */
export function etapesDuQcm() {
  if (!SEANCE) return;
  // « Quitter » pendant une projection de « Dans ma classe ! » : comme les autres étapes, on revient à l'accueil, qui prévient le portail.
  if ($('#launch') && dansPont()) { SEANCE = null; retourClasse(); return; }
  if (!/^#classe\?/.test(location.hash) || $('#launch')) { SEANCE = null; return; }
  const f = $('.ftop .fnotion'); if (!f || $('.etapes')) return;
  f.insertAdjacentHTML('afterend', etapes(SEANCE, 'qcm'));
  const b = $('.fctrl [data-act="prev"][disabled]'), h = tableau('videos', SEANCE); if (b) { b.disabled = false; b.title = 'Étape précédente (←)'; b.addEventListener('click', () => { location.hash = h; }); }
}
if (typeof document !== 'undefined') document.addEventListener?.('keydown', (e) => { if (SEANCE && e.key === 'ArrowLeft' && /^#classe\?/.test(location.hash) && /^1 \//.test($('.fcount')?.textContent ?? '')) location.hash = tableau('videos', SEANCE); });
/** Après le lancement : les réglages habituels de « En classe » reviennent (l'étape ⑥ ne les change pas). */
export const remettreReglages = () => { if (AVANT) { store.setPref('classCfg', AVANT.cfg); AVANT = null; } };
function qcm(ctx) {
  const s = semaineCourante();
  // Réglages de « Dans ma classe ! » : l'adresse de l'étape reste affichée, pour que le portail puisse la garder. Le QCM démarre à la projection.
  if (document.documentElement.classList.contains('pont-regle')) {
    ecranTni(ctx, { titre: titreSemaine(s), pas: pas(s, 'qcm'), dessiner: () => ({ etapes: etapes(s, 'qcm'), max: 2, cls: 'hcentre', corps: '<p class="hgros" aria-hidden="true">❓</p><h2>QCM sur l’ardoise</h2><p>Dix questions sur l’œuvre, une par écran.</p>', boutons: '' }) });
    return;
  }
  AVANT = { cfg: store.getPref('classCfg', undefined) }; SEANCE = s; location.replace(`#classe?n=${s.id}&m=qcm&c=10&go=1`);
}

// ───── Dictée à l'adulte : le texte reste dans la page ouverte, jamais enregistré ni envoyé ─────
let TEXTE = '';
function adulte(ctx) {
  const s = semaineCourante(); let vue = 'saisie', cursive = true;
  const voir = (v) => () => { lire(); if (!TEXTE.trim()) { $('#hda-t')?.focus(); return; } vue = vue === v ? 'saisie' : v; ui.maj(); };
  // Zoom de la feuille, à l'écran seulement : l'impression garde la taille réelle. On garde au centre ce que l'on regardait.
  let taille = Math.min(1.15, (innerWidth - 40) / 794);
  const zoomer = (f) => { const z = $('#hsey'), m = $('.dmain'); if (!z || !m) return; const avant = taille, y = (m.scrollTop + m.clientHeight / 2) / avant, x = (m.scrollLeft + m.clientWidth / 2) / avant; taille = Math.max(0.4, Math.min(4, taille * f)); z.style.setProperty('--zf', taille); m.scrollTop = y * taille - m.clientHeight / 2; m.scrollLeft = x * taille - m.clientWidth / 2; };
  const A = { plus: () => zoomer(1.2), moins: () => zoomer(1 / 1.2), grand: voir('grand'), feuille: voir('feuille'), retour: () => { vue = 'saisie'; ui.maj(); }, imprimer: () => imprimer($('#hmsg')), cursive: () => { cursive = !cursive; ui.maj(); }, effacer: () => { TEXTE = ''; vue = 'saisie'; ui.maj(); $('#hda-t')?.focus(); } };
  const lire = () => { const t = $('#hda-t'); if (t) TEXTE = t.value; };
  const lignes = () => TEXTE.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  const bCursive = () => `<button class="btn ghost" data-act="cursive" aria-pressed="${cursive}">Écriture cursive</button>`;
  let ui = { maj() {} };
  ui = ecranTni(ctx, { titre: titreSemaine(s), pas: pas(s, 'adulte'),
    dessiner: () => ({ actions: A, etapes: etapes(s, 'adulte'), droite: 'Dictée à l’adulte', max: 2.4, cls: vue === 'grand' ? `hgrand${cursive ? ' cursive' : ''}` : vue === 'feuille' ? 'hfeuille' : 'hadulte',
      corps: vue === 'grand' ? lignes().map((p) => `<p>${esc(p)}</p>`).join('') : vue === 'feuille' ? `<div class="hfeuilles" id="hsey" style="--zf:${taille}"></div>`
        : `<label for="hda-t">Tape le texte que l’élève te dicte. Il n’est ni enregistré, ni envoyé : il disparaît quand tu fermes la page. N’écris pas de prénom.</label><textarea id="hda-t" spellcheck="false" autocomplete="off" autocorrect="off">${esc(TEXTE)}</textarea>`,
      boutons: vue === 'feuille' ? `<button class="btn ghost" data-act="moins" title="Réduire la feuille (−)" aria-label="Réduire la feuille">−</button><button class="btn ghost" data-act="plus" title="Agrandir la feuille (+)" aria-label="Agrandir la feuille">+</button><button class="btn go" data-act="imprimer">🖨 Imprimer</button>${bCursive()}<button class="btn ghost" data-act="retour">Modifier le texte</button><span class="vnote" id="hmsg" aria-live="polite"></span>`
        : `<button class="btn go" data-act="grand">${vue === 'grand' ? 'Modifier le texte' : 'Afficher en grand'}</button>${vue === 'grand' ? bCursive() : ''}<button class="btn ghost" data-act="feuille">🖨 Feuille Seyès</button>${vue === 'grand' ? '' : '<button class="btn ghost" data-act="effacer">Effacer</button>'}`,
      apres: () => { const t = $('#hda-t'); t?.addEventListener('input', lire); if (t) setTimeout(() => t.focus(), 30); if (vue === 'feuille') { const z = $('#hsey'), faire = () => z.isConnected && feuillesSeyes(z, lignes(), cursive); faire(); document.fonts?.ready.then(faire); } } }) });
}
export const ROUTES_CLASSE = { 'classe-dessiner': dessiner, 'classe-decouvrir': decouvrirOeuvre, 'classe-mots': mots, 'classe-ecrire': ecrire, 'classe-videos': videos, 'classe-qcm': qcm, 'classe-adulte': adulte };
