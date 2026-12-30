// Impression, partie commune à toutes les familles : papier Seyès, corrections en cursive au verso des BEX,
// orientation de la page et bouton « Imprimer ». Le contenu des fiches est fabriqué par le prof.js de la famille.
const $ = (s, r = document) => r.querySelector(s);

// L'aperçu publié sur claude.ai s'affiche dans un cadre protégé qui interdit l'impression : on le signale.
export const framed = () => { try { return !!globalThis.__PROF && window.top !== window; } catch { return true; } };
export const BLOCKED = '<b>L’impression est bloquée dans l’aperçu de claude.ai</b> (protection de l’aperçu). Sur votre site, ce bouton ouvre la fenêtre d’impression. Pour essayer avant de publier : dans le terminal de VS Code, <code>npm start</code>, puis ouvrez l’adresse affichée suivie de <code>#prof</code>.';
export const PAGE_PX = 257 * 96 / 25.4; // hauteur utile d'une page A4 portrait (297 mm − marges − en-tête), en pixels CSS
export const MM = 96 / 25.4; // pixels CSS par millimètre
const SEYES = { w: 277, h: 170, big: 8, small: 2, marge: 24, margeMax: 32 }; // zone Seyès du verso (mm), au zoom ×1
// Agrandissement adaptatif du verso : le cahier entier est agrandi (carreaux, écriture, traits, marge). Pour chaque fiche,
// on garde le plus grand cran pour lequel la correction tient sur le verso, en une seule page.
export const ZOOMS = [4, 3.5, 3, 2.5, 2, 1.75, 1.5, 1.25, 1];
const margeOf = (z) => Math.min(SEYES.marge * z, SEYES.margeMax);
// Papier Seyès dessiné en SVG (et non en image de fond) : il s'imprime même quand le navigateur n'imprime pas les fonds
// (Safari par défaut), avec des traits pleins, sans transparence. Au zoom z, tout est multiplié par z (traits : ×2,5 au plus).
export function seyesSvg(z = 1) {
  const { w, h } = SEYES, big = SEYES.big * z, small = SEYES.small * z, marge = margeOf(z), t = Math.min(z, 2.5);
  const r = (v) => Math.round(v * 1000) / 1000;
  let l = '';
  for (let k = 1; k * small < h; k++) if (k % 4) l += `<line x1="0" y1="${r(k * small)}" x2="${w}" y2="${r(k * small)}" stroke="#c6cdea" stroke-width="${r(0.12 * t)}"/>`;
  for (let x = marge + big; x < w; x += big) l += `<line x1="${r(x)}" y1="0" x2="${r(x)}" y2="${h}" stroke="#c6cdea" stroke-width="${r(0.12 * t)}"/>`;
  for (let k = 1; k * big < h; k++) l += `<line class="bmain" x1="0" y1="${r(k * big)}" x2="${w}" y2="${r(k * big)}" stroke="#7d84c4" stroke-width="${r(0.25 * t)}"/>`;
  l += `<line x1="${r(marge)}" y1="0" x2="${r(marge)}" y2="${h}" stroke="#d9403a" stroke-width="${r(0.35 * t)}"/>`;
  return `<svg class="bsvg" viewBox="0 0 ${w} ${h}" width="${w}mm" height="${h}mm" aria-hidden="true"><rect width="${w}" height="${h}" fill="#ffffff"/>${l}</svg>`;
}

// Applique le zoom z à un verso (écriture, interligne, marge) — sans le SVG, redessiné une seule fois à la fin.
function setZoom(v, z) {
  const t = v.querySelector('.btext');
  v.dataset.z = String(z);
  t.style.setProperty('--z', z);
  t.style.setProperty('--zn', Math.min(z, 2));
  t.style.setProperty('--zt', Math.min(z, 2.5));
  t.style.setProperty('--marge', `${margeOf(z)}mm`);
  t.style.paddingTop = '0px';
}
// Mise en page de tous les versos, par lots : toutes les fiches essaient ×4, puis seules celles qui débordent essaient le
// cran suivant, etc. Chaque lot groupe les écritures puis les lectures du DOM. La première ligne d'écriture est posée
// sur une grande ligne (la 1re à partir de ×2, la 2e en dessous), et toutes les lignes font 8 mm × z.
// Renvoie les numéros des exercices dont la correction ne tient pas.
export function placerVersos(root) {
  const versos = [...root.querySelectorAll('.bverso')].filter((v) => v.querySelector('.btext')); // un verso dessiné par la matière est déjà placé
  const posed = [...root.querySelectorAll('.bverso[data-over]')].filter((v) => v.dataset.over === 'true').map((v) => v.dataset.c);
  let pending = versos;
  for (const z of ZOOMS) {
    if (!pending.length) break;
    pending.forEach((v) => setZoom(v, z)); // écritures
    const probes = pending.map((v) => { const p = document.createElement('span'); p.className = 'bprobe'; v.querySelector('.btext .bline').prepend(p); return p; });
    const bases = pending.map((v, k) => probes[k].getBoundingClientRect().top - v.querySelector('.btext').getBoundingClientRect().top); // lectures
    probes.forEach((p) => p.remove());
    pending.forEach((v, k) => { // écritures
      const target = (z >= 2 ? 1 : 2) * SEYES.big * z * MM;
      v.querySelector('.btext').style.paddingTop = `${Math.max(0, target - bases[k])}px`;
    });
    const fits = pending.map((v) => { const t = v.querySelector('.btext'); return t.scrollHeight <= t.clientHeight + 1 && t.scrollWidth <= t.clientWidth + 1; }); // lectures
    pending = z === ZOOMS.at(-1) ? [] : pending.filter((_, k) => !fits[k]);
  }
  // Le papier Seyès est redessiné une fois, au zoom retenu.
  versos.forEach((v) => { const z = Number(v.dataset.z); if (v.dataset.svgz !== v.dataset.z) { v.querySelector('.bsvg').outerHTML = seyesSvg(z); v.dataset.svgz = v.dataset.z; } });
  return [...posed, ...versos.filter((v) => { const t = v.querySelector('.btext'); return t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1; }).map((v) => v.dataset.c)];
}

/** Paysage pour la banque d'exercices, portrait sinon. Renvoie la fonction qui remet la page normale. */
export function orienterPage(bex, marges = '10mm 10mm 12mm') {
  let ps = document.getElementById('xpagesize');
  if (!ps) { ps = document.createElement('style'); ps.id = 'xpagesize'; document.head.append(ps); }
  ps.textContent = bex ? '@page { size: A4 landscape; margin: 0; }' : `@page { size: A4 portrait; margin: ${marges}; }`;
  return () => { ps.textContent = ''; };
}

/** Fiches avec correction au verso : si l'exercice occupe deux pages, une page blanche suit sa correction, pour que l'exercice suivant commence au recto. */
export function pagesBlanches(root, haut = 275 * MM) {
  root.querySelectorAll('.pageblanche').forEach((x) => x.remove());
  root.querySelectorAll('.corrpage').forEach((c) => {
    const pages = Math.ceil(c.previousElementSibling.getBoundingClientRect().height / haut);
    if (pages % 2 === 0 && c.nextElementSibling) c.insertAdjacentHTML('afterend', '<section class="xsheet xbreak pageblanche" aria-hidden="true">\u00a0</section>');
  });
}

/** Bouton « Imprimer » (#xprint). */
export function boutonImprimer() {
  $('#xprint')?.addEventListener('click', () => {
    // Certains cadres (l'aperçu de claude.ai) ignorent window.print() sans rien dire : on le détecte et on l'explique.
    let fired = false;
    const on = () => { fired = true; };
    window.addEventListener('beforeprint', on, { once: true });
    try { window.print(); } catch { /* refusé */ }
    setTimeout(() => {
      window.removeEventListener('beforeprint', on);
      if (!fired) { const m = $('#xmsg'); if (m) { m.hidden = false; m.innerHTML = BLOCKED; } }
    }, 700);
  });
}
