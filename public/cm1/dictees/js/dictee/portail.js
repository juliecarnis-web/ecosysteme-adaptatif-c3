// Les dictées de la semaine dans l'espace enseignant et dans « Dans ma classe ! ».
// Le portail demande à l'appli la liste de ses exercices, puis « projette le n° 126 » ou « donne la fiche du n° 126 ».
// On ajoute donc à cette liste, pour chaque semaine : le lundi, le mardi, le jeudi, le vendredi et la dictée surprise. Aucun texte de dictée n'est dans cette liste ni sur les fiches.
import { aff, lien, esc, typo, propres, infoCouleur, app, store } from './commun.js';
import { SEMAINES, motsDe } from '../semaines/index.js';
import { NOTIONS } from '../content/notions.js';
import { APPLI } from '../pont-appli.js';
import { $, $$ } from '../ui.js';

/** Numéro = semaine puis rang : 120 à 122 sont les exercices de la semaine 12 ; 123 à 127, ses dictées. */
const JOURS = [
  { rang: 3, nom: 'Lundi : dictée de mots', adresse: (s) => lien('classe-lundi', s, '&de=prof') },
  { rang: 4, nom: 'Mardi : la règle', adresse: (s) => lien('classe-mardi', s, '&de=prof') },
  { rang: 5, nom: 'Jeudi : autodictée', adresse: (s) => lien('classe-jeudi', s, '&de=prof') },
  { rang: 6, nom: 'Vendredi : dictée préparée', adresse: (s) => lien('classe-vendredi', s, '&de=prof') },
  { rang: 7, nom: 'Dictée bilan surprise', adresse: (s) => lien('surprise', s, '&de=prof') },
];
const P = SEMAINES.filter((s) => s.pret);
const numero = (s, j) => `${s.n}${j.rang}`;
const trouver = (n) => { const s = P.find((x) => String(x.n) === String(n).slice(0, -1)), j = JOURS.find((x) => x.rang === Number(String(n).slice(-1))); return s && j ? { s, j } : null; };
/** La liste donnée au portail : les dictées de la semaine, puis les exercices du coffre. */
export function ajouter(exercices) {
  return (coffre) => { const E = exercices(coffre); return P.flatMap((s) => [...JOURS.filter((j) => j.rang !== 7 || coffre.SURPRISES?.[s.id]).map((j) => ({ n: numero(s, j), chapitre: s.id, titre: j.nom })), ...E.filter((e) => e.chapitre === s.id)]).concat(E.filter((e) => !P.some((s) => s.id === e.chapitre))); };
}
APPLI.exercices = ajouter(APPLI.exercices);

// ───── La fiche de l'élève : de quoi écrire, jamais le texte à écrire ─────
const lignes = (n) => `<div class="dlig" aria-hidden="true">${'<div class="dli"></div>'.repeat(n)}</div>`;
const couleurs = () => `<p class="dpast">Ma couleur : ${[1, 2, 3].map((c) => `<span class="past ${infoCouleur(c).cls}">${infoCouleur(c).nom}</span>`).join(' ')}</p>`;
function corps(s, j) {
  if (j.rang === 3) return `<p class="xcons">J'écris les mots dictés. Je m'arrête à la fin de ma couleur.</p><div class="dmots">${[1, 2, 3].map((c) => `<div><span class="past ${infoCouleur(c).cls}">${infoCouleur(c).nom}</span><ol>${motsDe(s, 3).filter((x) => x.couleur === c).map(() => '<li></li>').join('')}</ol></div>`).join('')}</div>`;
  if (j.rang === 4) { const r = NOTIONS.find((n) => n.id === s.id).retiens; return `<p class="xcons">Je retiens</p><ul class="dregle">${r.points.map((x) => `<li>${x}</li>`).join('')}</ul><p><b>L'idée clé :</b> ${r.idea}</p>`; }
  const noms = j.rang === 7 ? [] : propres(s, j.rang === 5 ? 'jeudi' : 'vendredi', 3);
  return `<p class="xcons">${j.rang === 5 ? "J'écris le texte de mémoire." : "J'écris le texte dicté."}</p>${noms.length ? `<p class="dnp">Noms donnés : ${noms.map((x) => `<b>${aff(x)}</b>`).join(', ')}</p>` : ''}${couleurs()}${lignes(j.rang === 5 ? 7 : 11)}`;
}
const fiche = ({ s, j }) => typo(`<article class="xex dxex" data-n="${numero(s, j)}"><header class="xh"><span class="xn">${numero(s, j)}</span><span class="xsf">${j.nom}</span><span class="xch">Semaine ${s.n}${j.rang === 4 ? ` · ${esc(s.oeuvre)}` : ''}</span></header>${corps(s, j)}</article>`);

/** Espace enseignant affiché : si le portail a choisi une dictée, les boutons « Projeter » et « Préparer le PDF » ouvrent cette dictée. */
export function choisie() {
  const sel = store.getPref('profCfg', {}).sel ?? [], x = sel.length === 1 && trouver(sel[0]); if (!x) return;
  for (const [id, f] of [['#pplay', () => { location.hash = x.j.adresse(x.s); }], ['#pprint', () => { app().innerHTML = `<div class="xsheet">${fiche(x)}</div>`; }]]) {
    const b = $(id); if (!b) continue;
    const c = b.cloneNode(true); c.disabled = false; c.addEventListener('click', f); b.replaceWith(c); // sans l'action d'origine, qui ne connaît que le manuel
  }
}
/** Espace enseignant : projeter les dictées de la semaine. */
export function rubrique() {
  const id = store.getPref('semaine', '01'), s = P.find((x) => x.id === id) ?? P[0];
  const sec = document.createElement('section'); sec.className = 'panel'; sec.id = 'djprof';
  sec.innerHTML = typo(`<h2>Projeter les dictées de la semaine</h2><div class="dcoul"><label class="schoix">Semaine <select id="djsem">${P.map((x) => `<option value="${x.id}"${x === s ? ' selected' : ''}>${x.n} · ${esc(x.oeuvre)}</option>`).join('')}</select></label></div><div class="actions">${JOURS.map((j) => `<a class="btn${j.rang === 7 ? ' ghost' : ''}" href="${j.adresse(s)}">▶ ${j.nom}</a>`).join('')}</div><p class="vnote">Rien n'est montré au départ : les mots et les textes restent cachés jusqu'à la barre d'espace.</p>`);
  $('#surprises').before(sec);
  $('#djsem').addEventListener('change', (e) => { store.setPref('semaine', e.target.value); const y = P.find((z) => z.id === e.target.value); $$('a', sec).forEach((a, k) => { a.href = JOURS[k].adresse(y); }); });
}
