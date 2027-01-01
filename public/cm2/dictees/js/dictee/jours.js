// Se repérer : « Apprendre » et « S'entraîner » demandent d'abord la semaine et le jour ; une barre montre ensuite toujours où l'on est.
import { lien, semaineCourante, params, esc, store } from './commun.js';
import { $ } from '../ui.js';
import { SEMAINES, semaine, motsDe } from '../semaines/index.js';
import { couleur } from './commun.js';
/** L'adresse d'un jour, pour apprendre ou pour s'entraîner. Le mardi ouvre la leçon ou les exercices du moteur, sans repasser par la liste des semaines. */
export const adresse = (s, jour, mode) => (jour === 'mardi' ? `#${mode}?n=${s.id}&jour=mardi` : lien(jour, s, mode === 'entrainer' ? (jour === 'lundi' ? '&a=ecrire' : '&a=choisir') : ''));
const JOURS = [['lundi', 'Lundi', 'Mes mots'], ['mardi', 'Mardi', 'La leçon'], ['jeudi', 'Jeudi', 'Autodictée'], ['vendredi', 'Vendredi', 'Dictée']];
export const MODES = { apprendre: "J'apprends", entrainer: "Je m'entraîne" };
export function barre(s, jour, mode) {
  return `<nav class="dbarre" aria-label="Les jours de la semaine ${s.n}"><p class="dsem"><a href="${lien('semaine', s)}">Semaine ${s.n} · ${esc(s.oeuvre)}</a></p>
    <ul class="dtabs">${JOURS.map(([j, n, t]) => `<li><a href="${adresse(s, j, mode)}"${j === jour ? ' aria-current="page"' : ''}><b>${n}</b><span>${j === 'mardi' && mode === 'entrainer' ? 'Exercices' : t}</span></a></li>`).join('')}</ul>
    <div class="dquoi" role="group" aria-label="Apprendre ou s'entraîner">${Object.entries(MODES).map(([m, t]) => `<a class="chip" href="${adresse(s, jour, m)}"${m === mode ? ' aria-current="true"' : ''}>${t}</a>`).join('')}</div></nav>`;
}
/** #jours?a=apprendre ou a=entrainer : je choisis ma semaine, puis mon jour. */
export function choisir(ctx) {
  const mode = params().get('a') === 'entrainer' ? 'entrainer' : 'apprendre', s = semaineCourante(), nb = motsDe(s, couleur()).length, e = mode === 'entrainer';
  ctx.mount(null);
  const C = e ? { lundi: ['Dictée de mots', "La voix dicte les mots, je les écris.", 'Écrire mes mots'], mardi: [s.regle, 'Je fais des exercices sur la règle.', 'Faire les exercices'], jeudi: ['Autodictée', "J'écris le texte de mémoire, sans modèle.", "Écrire l'autodictée"], vendredi: ['Dictée préparée', "J'écoute le texte et je l'écris.", 'Écrire la dictée'] }
    : { lundi: ['Mes mots', `J'apprends à écrire mes ${nb} mots.`, 'Apprendre mes mots'], mardi: [`La leçon : ${s.regle}`, 'La règle, la méthode, un exemple, puis des exercices avec de l’aide.', 'Apprendre la leçon'], jeudi: ['Autodictée', "J'apprends le texte par cœur.", 'Apprendre le texte'], vendredi: ['Dictée préparée', 'Je lis et j’écoute le texte pour préparer ma dictée bilan.', 'Préparer la dictée'] };
  ctx.setView(`<h1>${e ? "S'entraîner" : 'Apprendre'}</h1><p class="lead">Je choisis ma semaine, puis mon jour.</p>
    <div class="dcoul"><label class="schoix">Ma semaine <select id="jsem">${SEMAINES.filter((x) => x.pret).map((x) => `<option value="${x.id}"${x === s ? ' selected' : ''}>${x.n} · ${esc(x.oeuvre)}</option>`).join('')}</select></label></div>
    <div class="djours">${JOURS.map(([j, n]) => `<section class="djour ${j}" aria-labelledby="j-${j}"><header><span class="dj">${n}</span><h2 id="j-${j}">${C[j][0]}</h2></header><p>${C[j][1]}</p><div class="actions"><a class="btn${e && j === 'vendredi' ? ' ghost' : ''}" href="${adresse(s, j, mode)}">${C[j][2]} →</a>${e && j === 'vendredi' ? `<a class="btn" href="${lien('vendredi', s, '&a=bilan')}">★ Ma dictée bilan</a>` : ''}</div></section>`).join('')}</div>`, { title: e ? "S'entraîner" : 'Apprendre' });
  $('#jsem').addEventListener('change', (ev) => { store.setPref('semaine', ev.target.value); history.replaceState(null, '', `#jours?a=${mode}`); choisir(ctx); $('#jsem').focus(); });
}
/** Les écrans du moteur (leçon, exercices) : on y ajoute la barre des jours, et on y entre et en sort sans détour. */
const semaineIci = () => { const id = (params().get('n') || '').split(',')[0]; return id ? semaine(id) : null; };
export function retoucher(app) {
  const path = location.hash.slice(1).split('?')[0], P = params(), mardi = P.get('jour') === 'mardi';
  // Liens du moteur vers une leçon ou des exercices précis : droit au but.
  app.querySelectorAll('a[data-pref][data-ids]').forEach((a) => { const m = { '#apprendre': 'apprendre', '#entrainer': 'entrainer' }[a.getAttribute('href')]; if (m) a.href = `#${m}?n=${a.dataset.ids}&jour=mardi`; });
  app.querySelectorAll('a.mode').forEach((a) => { const m = a.getAttribute('href').slice(1); if (MODES[m]) { a.href = `#jours?a=${m}`; a.querySelector('p').textContent = m === 'apprendre' ? 'Je choisis ma semaine et mon jour : les mots, la leçon, l’autodictée ou la dictée.' : 'Je choisis ma semaine et mon jour : j’écris mes mots, mes dictées, ou je fais des exercices.'; } });
  if (path !== 'apprendre' && path !== 'entrainer') return false;
  const choix = app.querySelector('#go') && app.querySelector('.picker');
  if (choix && !P.has('n')) { location.replace(`#jours?a=${path}`); app.innerHTML = ''; return true; }
  if (!mardi) return false;
  if (choix && path === 'apprendre') { app.querySelector('#go').click(); return true; }
  const s = semaineIci(); if (!s || app.querySelector('.dbarre, .drappel')) return true;
  store.setPref('semaine', s.id);
  const seul = !P.get('n').includes(',');
  if (app.querySelector('#exo')) app.insertAdjacentHTML('afterbegin', `<p class="dsem drappel">Semaine ${s.n} · Mardi · ${path === 'apprendre' ? 'La leçon' : 'Exercices'}</p>`);
  else if (seul) app.insertAdjacentHTML('afterbegin', barre(s, 'mardi', path));
  if (choix && seul) { const pk = app.querySelector('.picker'); pk.hidden = true; pk.nextElementSibling.hidden = true; app.querySelector('h1').textContent = `Mardi : exercices sur la règle`; app.querySelector('.lead').textContent = `${s.regle}. Je règle ma série, puis je commence.`; }
  const c = app.querySelector('.lcount'); if (c && seul) { c.hidden = true; app.querySelector('.lhead h1').textContent = `Mardi : la leçon · ${s.regle}`; }
  app.querySelectorAll('.actions a.btn.big[href="#accueil"]').forEach((a) => { a.href = lien('semaine', s); a.textContent = 'Retour à ma semaine'; });
  const fin = app.querySelector('.lhead ~ .actions #next'); if (fin?.textContent === 'Terminer') { fin.textContent = 'Retour à ma semaine'; fin.dataset.semaine = s.id; }
  return true;
}
// « Terminer », dans le moteur, ramène à l'accueil : ici, on revient à la semaine.
if (typeof document !== 'undefined') document.addEventListener?.('click', (e) => { const b = e.target.closest?.('#next[data-semaine]'); if (b) { e.stopPropagation(); location.hash = `#semaine?n=${b.dataset.semaine}`; } }, true);
