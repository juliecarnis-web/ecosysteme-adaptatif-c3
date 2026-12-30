// « En classe » et les bonus : la même mise en page dans toutes les applis.
//   1. Notions de la séance (à gauche) · 2. Réglages, dont le type d'activité (à droite) · Lancer la séance · Bonus · Ressources · Aide.
export const choix = (a, v, t, on) => `<button type="button" class="chip" ${a}="${v}" aria-pressed="${on}">${t}</button>`;
/** Type d'activité : toujours en premier dans « 2. Réglages ». liste : [[id, texte], …]. */
export const typeActivite = (liste, id, a = 'data-act') => `<div class="field"><span class="lab">Type d’activité</span><div class="chips">${liste.map(([k, t]) => choix(a, k, t, k === id)).join('')}</div></div>`;
/** #notions et #cfg sont remplis ensuite par l'appli. */
export const ecranClasse = ({ intro, aide, bonus = '', ressources = '' }) => `<h1>En classe</h1>
    <p class="lead">${intro}</p>
    <div class="two-col clreg">
      <div><h2>1. Notions de la séance</h2><div id="notions"></div></div>
      <div class="panel" id="cfg"></div>
    </div>
    <div class="actions"><button class="btn big" id="go">▶ Lancer la séance</button></div>
    ${bonus}${ressources}
    <div class="panel"><h2>Au tableau</h2><p class="vnote">${aide}</p></div>`;
/** Cartes de notions dont une seule est choisie. liste : [{ id, n, titre }]. */
export const cartesNotions = (liste, id, a = 'data-ch') => `<div class="picker">${liste.map((x) => `<button type="button" class="ncard" ${a}="${x.id}" aria-pressed="${x.id === id}"><span class="nnum" aria-hidden="true">${x.n}</span><span class="ntitle">${x.titre}</span></button>`).join('')}</div>`;
/** Exercices A, B, C projetés ensemble : on clique sur l'un pour choisir sa notion. */
export const onglets = (cols, actif, texte) => (cols.length < 2 ? '' : `<div class="ctabs" role="tablist">${cols.map((x, k) => `<button type="button" role="tab" class="ctab${k === actif ? ' on' : ''}" data-tab="${k}" aria-selected="${k === actif}"><b>${'ABC'[k]}</b><span>${texte(x)}</span></button>`).join('')}</div>`);
/** Niveau de chaque exercice projeté. */
export const niveaux = (cols, quoi) => `<div class="field"><span class="lab">${cols.length > 1 ? 'Niveaux de difficulté' : 'Niveau de difficulté'}</span>${cols.map((x, k) => `<div class="chips clniv"${cols.length > 1 ? ` role="group" aria-label="${quoi} ${'ABC'[k]}"` : ''}>${cols.length > 1 ? `<b>${'ABC'[k]}</b>` : ''}${[1, 2, 3].map((v) => `<button type="button" class="chip" data-niv="${v}" data-k="${k}" aria-pressed="${x.niveau === v}">Niveau ${v}</button>`).join('')}</div>`).join('')}</div>`;
/** Bonus : en bas de l'accueil et en bas de « En classe ». cartes : [{ lien, titre, texte, ico }]. */
export const sectionBonus = (cartes, phrase, id = 'bonus') => (cartes.length ? `<section class="bclasse" id="${id}" aria-labelledby="${id}-t"><h2 id="${id}-t">Bonus</h2><p class="lead">${phrase}</p><div class="picker">${cartes.map((b) => `<a class="ncard bcard" style="text-decoration:none" href="${b.lien}">${b.ico ? `<span class="bico" aria-hidden="true">${b.ico}</span>` : ''}<span class="ntitle">${b.titre}</span><span class="bdesc">${b.texte}</span></a>`).join('')}</div></section>` : '');
