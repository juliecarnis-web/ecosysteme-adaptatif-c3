// M3 — Tableau de conversion : le tableau est vide. L'élève y écrit lui-même la mesure donnée (un chiffre par colonne, le chiffre des unités
// dans la colonne de l'unité), complète avec des 0, puis fait glisser L'UNIQUE virgule juste après la colonne de l'unité demandée.
// Chiffres : au clavier (la case suivante prend la main), ou un chiffre de la réserve touché puis une case, ou glissé sur la case.
// Virgule : une seule, dans sa réserve sous le tableau ; on la fait glisser sur un emplacement entre deux colonnes (ou on la touche, puis l'emplacement) ;
// au clavier : flèches ← → sur la virgule. On peut la reprendre et la déplacer, ou la remettre dans sa réserve.
// cfg : { famille, nombre, u (la mesure donnée, que l'élève doit écrire) }
// valeur() → { chiffres: { colonne: chiffre }, virgule: indice de la colonne avant la virgule | null, nombre: '3,5' | null, u: unité de la colonne avant la virgule, trou: bool }
import { FAMILLES } from '../gm/dec.js';
import { placer } from '../rep/tableau.js';
import { historique, barre, brancherBarre, esc } from './commun.js';

export function lireTableau(fam, chiffres, virgule) {
  const F = FAMILLES[fam], cols = Object.keys(chiffres).map(Number).sort((a, b) => a - b);
  if (!cols.length || virgule === null) return { nombre: null, u: null, trou: false };
  const c0 = Math.min(cols[0], virgule + 1), c1 = Math.max(cols.at(-1), virgule);
  let ent = '', dec = '', trou = false;
  for (let c = c0; c <= c1; c++) { const d = chiffres[c]; if (d === undefined && c >= cols[0] && c <= cols.at(-1)) trou = true; const x = d === undefined ? '0' : d; if (c <= virgule) ent += x; else dec += x; }
  const u = F.u[Math.floor(virgule / F.pas)] || null, sousCol = virgule % F.pas === F.pas - 1;
  return { nombre: `${ent.replace(/^0+(?=\d)/, '') || '0'}${dec ? `,${dec}` : ''}`, u: sousCol ? u : null, trou };
}
export function monterTableau(hote, cfg, { change = () => {}, actif = () => true } = {}) {
  const F = FAMILLES[cfg.famille], n = F.u.length * F.pas;
  let ch = {}, vg = null, choisi = null, vgPrise = false;
  const H = historique({ ch, vg }, (e) => { ch = e.ch; vg = e.vg; dessin(); change(); });
  const nomCol = (c) => `${esc(F.u[Math.floor(c / F.pas)] || 'sans nom')}${F.pas === 2 ? (c % 2 ? ', à droite' : ', à gauche') : ''}`;
  hote.innerHTML = `<div class="mod mod-tab"><div class="tb-scroll"><table class="tb-t ${F.pas === 2 ? 'aire' : ''}"><thead><tr>${F.u.map((u) => `<th colspan="${F.pas}" scope="col" class="${u ? '' : 'gris'}">${esc(u)}</th>`).join('')}</tr></thead>
      <tbody><tr>${Array.from({ length: n }, (_, c) => `<td class="${F.u[Math.floor(c / F.pas)] ? '' : 'gris'}"><input type="text" inputmode="numeric" maxlength="1" autocomplete="off" class="tb-c" data-c="${c}" aria-label="Colonne ${nomCol(c)}"></td>`).join('')}</tr>
      <tr class="tb-vg">${Array.from({ length: n }, (_, c) => `<td><span class="tb-v" data-v="${c}" aria-hidden="true"></span></td>`).join('')}</tr></tbody></table></div>
    <div class="tb-bas"><div class="tb-vres" aria-hidden="true"><span class="tb-vres-l">La virgule</span><span class="tb-v tb-vnid" data-v="-1"></span></div>
      <div class="tb-res" role="group" aria-label="Chiffres : touche un chiffre, puis une case">${[...'0123456789'].map((d) => `<button type="button" class="tb-d" data-d="${d}" aria-pressed="false">${d}</button>`).join('')}<button type="button" class="tb-d tb-eff" data-d="" aria-pressed="false" aria-label="Gomme : vider une case">⌫</button></div></div>
    <button type="button" class="tb-virg" aria-pressed="false">,</button>${barre()}</div>`;
  const cases = [...hote.querySelectorAll('.tb-c')], virg = hote.querySelector('.tb-virg'), mod = hote.querySelector('.mod-tab');
  const nid = (c) => hote.querySelector(`.tb-v[data-v="${c}"]`);
  // La virgule est un seul bouton, posé (en position absolue) sur son emplacement : sous le tableau, ou dans sa réserve.
  function poserVirgule() {
    const cible = nid(vg ?? -1); if (!cible) return; const a = cible.getBoundingClientRect(), m = mod.getBoundingClientRect(), z = (m.width / mod.offsetWidth || 1);
    virg.style.left = `${Math.min(mod.offsetWidth - 22, Math.max(22, (a.left + a.width / 2 - m.left) / z))}px`; virg.style.top = `${(a.top + a.height / 2 - m.top) / z}px`;
    virg.classList.toggle('posee', vg !== null);
    virg.setAttribute('aria-label', vg === null ? 'La virgule, dans sa réserve : fais-la glisser entre deux colonnes, ou utilise les flèches' : `Virgule après la colonne ${nomCol(vg)} : fais-la glisser ailleurs, ou utilise les flèches`);
  }
  function dessin() {
    cases.forEach((i, c) => { if (document.activeElement !== i || i.value !== (ch[c] ?? '')) i.value = ch[c] ?? ''; });
    hote.querySelectorAll('.tb-d').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.d === choisi)));
    virg.setAttribute('aria-pressed', String(vgPrise)); hote.classList.toggle('tb-vise', vgPrise);
    poserVirgule();
  }
  const noter = () => { H.noter({ ch, vg }); dessin(); change(); };
  const ecrire = (c, d) => { if (!actif()) return; if (d === '' || d === null) delete ch[c]; else ch[c] = d; ch = { ...ch }; noter(); };
  const mettreVirgule = (c) => { if (!actif()) return; vg = c < 0 ? null : c; vgPrise = false; noter(); };
  cases.forEach((i, c) => {
    i.addEventListener('input', () => { const d = i.value.replace(/\D/g, '').slice(-1); ecrire(c, d); if (d && c + 1 < n) cases[c + 1].focus(); });
    i.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' && c + 1 < n) { e.preventDefault(); cases[c + 1].focus(); } if (e.key === 'ArrowLeft' && c) { e.preventDefault(); cases[c - 1].focus(); } if (e.key === 'Backspace' && !i.value && c) { e.preventDefault(); cases[c - 1].focus(); } if (e.key === ',' || e.key === '.') { e.preventDefault(); mettreVirgule(c); } });
    i.addEventListener('click', () => { if (choisi !== null) ecrire(c, choisi); });
    if (!actif()) i.readOnly = true;
  });
  // emplacements de la virgule : un toucher (quand la virgule est prise) la pose
  hote.querySelectorAll('.tb-v').forEach((s) => s.addEventListener('click', () => { if (vgPrise) mettreVirgule(Number(s.dataset.v)); }));
  // le plus proche emplacement du point lâché (aimant : à moins de 60 px)
  const proche = (x, y) => { let best = null, dmin = 60; hote.querySelectorAll('.tb-v').forEach((s) => { const r = s.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); if (d < dmin) { dmin = d; best = Number(s.dataset.v); } }); return best; };
  { let x0 = 0, y0 = 0, parti = false, ox = 0, oy = 0; virg.style.touchAction = 'none';
    virg.addEventListener('pointerdown', (e) => { if (!actif() || (e.pointerType === 'mouse' && e.button)) return; x0 = e.clientX; y0 = e.clientY; parti = false; const r = virg.getBoundingClientRect(); ox = e.clientX - (r.left + r.width / 2); oy = e.clientY - (r.top + r.height / 2); virg.setPointerCapture(e.pointerId); });
    virg.addEventListener('pointermove', (e) => {
      if (!virg.hasPointerCapture(e.pointerId)) return;
      if (!parti && Math.hypot(e.clientX - x0, e.clientY - y0) > 6) { parti = true; virg.classList.add('glisse'); }
      if (parti) { const m = mod.getBoundingClientRect(), z = (m.width / mod.offsetWidth || 1); virg.style.left = `${(e.clientX - ox - m.left) / z}px`; virg.style.top = `${(e.clientY - oy - m.top) / z}px`; const p = proche(e.clientX - ox, e.clientY - oy); hote.querySelectorAll('.tb-v').forEach((s) => s.classList.toggle('vise', Number(s.dataset.v) === p)); }
    });
    const fin = (e) => { if (!virg.hasPointerCapture(e.pointerId)) return; virg.releasePointerCapture(e.pointerId); virg.classList.remove('glisse'); hote.querySelectorAll('.tb-v.vise').forEach((s) => s.classList.remove('vise'));
      if (parti) { const p = proche(e.clientX - ox, e.clientY - oy); if (p !== null) mettreVirgule(p); else dessin(); } else { vgPrise = !vgPrise; dessin(); } };
    virg.addEventListener('pointerup', fin); virg.addEventListener('pointercancel', (e) => { parti = false; fin(e); });
    virg.addEventListener('keydown', (e) => { const s = { ArrowRight: 1, ArrowLeft: -1, Home: -99, End: 99 }[e.key]; if (s === undefined && !['Enter', ' ', 'Delete', 'Backspace'].includes(e.key)) return; e.preventDefault(); if (!actif()) return;
      if (['Delete', 'Backspace'].includes(e.key)) return mettreVirgule(-1);
      if (s === undefined) { vgPrise = !vgPrise; return dessin(); }
      mettreVirgule(Math.max(0, Math.min(n - 1, (vg ?? (s > 0 ? -1 : n)) + s))); virg.focus({ preventScroll: true }); });
  }
  hote.querySelectorAll('.tb-d').forEach((b) => {
    b.addEventListener('click', () => { if (b.dataset.glisse) { delete b.dataset.glisse; return; } choisi = choisi === b.dataset.d ? null : b.dataset.d; dessin(); });
    // glisser un chiffre sur une case
    let fant = null, x0 = 0, y0 = 0; b.style.touchAction = 'none';
    b.addEventListener('pointerdown', (e) => { if (!actif()) return; x0 = e.clientX; y0 = e.clientY; b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove', (e) => { if (!b.hasPointerCapture(e.pointerId)) return; if (!fant && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) { fant = document.createElement('span'); fant.className = 'tb-fantome'; fant.textContent = b.dataset.d || '⌫'; document.body.append(fant); } if (fant) { fant.style.left = `${e.clientX}px`; fant.style.top = `${e.clientY}px`; } });
    const fin = (e) => { if (!b.hasPointerCapture(e.pointerId)) return; b.releasePointerCapture(e.pointerId); if (fant) { fant.remove(); fant = null; const c = document.elementFromPoint(e.clientX, e.clientY)?.closest('td')?.querySelector('.tb-c'); if (c && hote.contains(c)) ecrire(Number(c.dataset.c), b.dataset.d); b.dataset.glisse = '1'; } };
    b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
  });
  brancherBarre(hote, H); dessin();
  new ResizeObserver(() => poserVirgule()).observe(mod); requestAnimationFrame(poserVirgule); document.fonts?.ready.then(poserVirgule);
  return { valeur: () => ({ chiffres: { ...ch }, virgule: vg, ...lireTableau(cfg.famille, ch, vg) }), remettre: () => H.remettre(), annuler: () => H.annuler(), fixer: (c2, v2) => { ch = { ...c2 }; vg = v2; noter(); } };
}
