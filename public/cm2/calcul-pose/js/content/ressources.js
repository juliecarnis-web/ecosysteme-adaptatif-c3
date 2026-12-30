// Ressources complémentaires : les liens du manuel (« MANUEL_CALC_POSE », en-tête de chaque chapitre), rien d'autre.
// Comme dans l'app d'histoire : liste dans les réglages « En classe » et bouton 🎬 / touche R pendant la séance ;
// ici aussi dans la page « Ressources » (pour l'élève). Les liens s'ouvrent dans un nouvel onglet.
// Champs : notion (progression 0-9), type, titre, source, url, note (facultatif).
// Les titres sont lus sur les vignettes du manuel (YouTube et Canopé n'ont pas pu être consultés : voir README).

export const TYPES = {
  video: { ico: '🎬', label: 'Vidéo' },
  fiches: { ico: '🖨', label: 'Fiches à imprimer' },
};

const L = (notion, type, titre, url, note) => ({ notion, type, titre, url, note, source: /youtu/.test(url) ? 'YouTube' : /canope/.test(url) ? 'Canopé · Les Fondamentaux' : 'pages-informatique.com' });

export const RESSOURCES = [
  L('0', 'video', 'Revoir la soustraction posée (Maître Lucas, 10 min 39)', 'https://youtu.be/bczl1rK-BLs'),
  L('1', 'video', 'Additionner et soustraire des nombres décimaux (Maître Lucas, 3 min 44)', 'https://youtu.be/mhNZt2K0Khk'),
  L('2', 'video', 'Additionner et soustraire des nombres décimaux (Maître Lucas, 3 min 44)', 'https://youtu.be/mhNZt2K0Khk'),
  L('3', 'video', 'Additionner et soustraire des nombres décimaux (Maître Lucas, 3 min 44)', 'https://youtu.be/mhNZt2K0Khk'),
  L('4', 'video', 'Poser une multiplication (5 min 26)', 'https://youtu.be/gCtGuG0Qko0'),
  L('5', 'video', 'Multiplier des nombres décimaux (Maître Lucas)', 'https://youtu.be/HccrdysR98o'),
  L('6', 'video', 'Multiplier des nombres décimaux (Maître Lucas)', 'https://youtu.be/HccrdysR98o'),
  L('7', 'video', 'Le sens de la division : interpréter le reste', 'https://lesfondamentaux.reseau-canope.fr/video/mathematiques/operations/le-sens-de-la-division/interpreter-le-reste'),
  L('8', 'video', 'Division posée à 1 chiffre (Maître Lucas, 7 min 06)', 'https://youtu.be/i0Q6aAAZe0U'),
  L('9', 'video', 'Division décimale de 2 entiers (Maître Lucas)', 'https://youtu.be/t5wwXy55Aws', 'La vidéo divise deux entiers (quotient décimal) ; la leçon 9 part d’un dividende décimal.'),
];
/** Lien présent en tête de chaque chapitre du manuel : générateur de fiches d'opérations. */
export const FICHES = L(null, 'fiches', 'Générateur de fiches d’opérations à imprimer', 'https://tuto.pages-informatique.com/additions-a-imprimer.php', 'Le même lien figure en tête de chaque chapitre du manuel.');

/** Notions concernées par une opération du générateur (pour la touche R au TNI). */
export const NOTIONS_OF_OP = { add: ['0', '1', '2'], sub: ['0', '3'], mul: ['4', '5', '6'], div: ['7', '8', '9'] };

const escR = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export function resLink(r) {
  const t = TYPES[r.type] || TYPES.video;
  return `<li><a class="res" href="${escR(r.url)}" target="_blank" rel="noopener noreferrer">
    <span class="res-ico" aria-hidden="true">${t.ico}</span>
    <span class="res-t">${escR(r.titre)}<small>${t.label} · ${r.source}</small>${r.note ? `<em>${escR(r.note)}</em>` : ''}</span>
    <span class="res-go" aria-hidden="true">↗</span><span class="sr-only"> (nouvel onglet)</span></a></li>`;
}
/** Liste groupée par notion. ids : notions à montrer (toutes par défaut). */
export function resGroupsHtml(NOTIONS, ids = null, { open = false } = {}) {
  const list = NOTIONS.filter((n) => !ids || ids.includes(n.id)).map((n) => [n, RESSOURCES.filter((r) => r.notion === n.id)]).filter(([, l]) => l.length);
  return list.map(([n, l]) => `<details class="res-group"${open || list.length <= 3 ? ' open' : ''}><summary><b>${n.n}</b> ${escR(n.title)} <small>(${l.length})</small></summary><ul class="res-list">${l.map(resLink).join('')}</ul></details>`).join('')
    + `<ul class="res-list res-all">${resLink(FICHES)}</ul>`;
}
