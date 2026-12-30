// Espace enseignant, partie commune : page de connexion et ouverture du manuel PDF chiffré.
import { unlock, readBlob } from './coffre.js';
import { TITRE } from './reglages.js';

const $ = (s, r = document) => r.querySelector(s);

/** Page « mot de passe ». suite() est appelée quand le coffre est ouvert. */
export function pageConnexion(ctx, { intro, note = '', msg = '', suite }) {
  ctx.setView(`<h1>Espace enseignant <span aria-hidden="true">🔒</span></h1>
    <p class="lead">${intro}</p>
    <form class="panel plogin" id="plogin" autocomplete="on">
      <input type="text" name="username" value="enseignant" autocomplete="username" hidden>
      <label class="lab" for="pw">Mot de passe</label>
      <div class="pwrow"><input id="pw" name="password" type="password" autocomplete="current-password" required minlength="1" autocapitalize="off" autocorrect="off" spellcheck="false">
        <button type="button" class="btn ghost pweye" id="pweye" aria-pressed="false" aria-label="Afficher le mot de passe" title="Afficher le mot de passe">👁</button></div>
      <p class="xmsg" id="pcaps" hidden>⇪ La touche Verr. Maj (majuscules) est activée.</p>
      <label class="premember"><input type="checkbox" id="premember"> Rester connectée sur cet ordinateur <span class="vnote">(pas sur un ordinateur partagé)</span></label>
      <div class="actions"><button class="btn big" type="submit" id="pgo">Ouvrir</button></div>
      <p class="vnote" id="pmsg" role="alert">${msg}</p>
      <p class="vnote">Le contenu est chiffré : sans le mot de passe, il est illisible, même pour qui connaît l’adresse des fichiers. Sans « Rester connectée », le mot de passe est oublié quand vous fermez l’onglet.</p>${note ? `\n      <p class="vnote">${note}</p>` : ''}
    </form>`, { title: 'Espace enseignant' });
  $('#pw').focus();
  $('#pweye').addEventListener('click', () => {
    const show = $('#pw').type === 'password';
    $('#pw').type = show ? 'text' : 'password';
    $('#pweye').setAttribute('aria-pressed', String(show));
    $('#pweye').setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
    $('#pw').focus();
  });
  const caps = (e) => { if (e.getModifierState) $('#pcaps').hidden = !e.getModifierState('CapsLock'); };
  $('#pw').addEventListener('keydown', caps);
  $('#pw').addEventListener('keyup', caps);
  $('#plogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const b = $('#pgo'); b.disabled = true; $('#pmsg').textContent = 'Vérification…';
    try {
      if (await unlock($('#pw').value, $('#premember').checked)) { $('#pw').value = ''; return suite(); }
      $('#pmsg').textContent = `Mot de passe incorrect (${[...$('#pw').value].length} caractères tapés). Vérifiez avec 👁, puis réessayez.`;
    } catch (err) {
      $('#pmsg').textContent = err.message === 'absent' ? 'L’espace enseignant n’est pas encore créé sur ce site : lancez « npm run chiffrer » sur votre ordinateur, puis publiez (voir README).' : 'Ouverture impossible (connexion ?). Réessayez.';
    }
    b.disabled = false; $('#pw').select();
  });
}

/** Boutons « Ouvrir » (#pman) et « Télécharger » (#pdl) du manuel. */
export function boutonsManuel() {
  const manual = async (download) => {
    const w = download ? null : window.open('', '_blank');
    $('#pmanmsg').textContent = 'Ouverture…';
    try {
      const url = URL.createObjectURL(await readBlob('manuel.bin', 'application/pdf'));
      if (download) { const a = Object.assign(document.createElement('a'), { href: url, download: `Manuel-exercices-${TITRE.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-')}.pdf` }); document.body.append(a); a.click(); a.remove(); }
      else if (w) w.location = url; else location.href = url;
      $('#pmanmsg').textContent = '';
      setTimeout(() => URL.revokeObjectURL(url), 120000);
    } catch { w?.close(); $('#pmanmsg').textContent = 'Le manuel n’a pas pu être ouvert.'; }
  };
  $('#pman')?.addEventListener('click', () => manual(false));
  $('#pdl')?.addEventListener('click', () => manual(true));
}
