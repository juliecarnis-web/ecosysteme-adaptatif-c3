// Pont du module Missions avec « Dans ma classe ! » (le site de l'enseignante). Même dialogue et mêmes sécurités que pont-prof.js.
// Ce fichier ne fait RIEN quand le module est ouvert normalement : il s'active seulement dans un cadre, avec ?pont=1.
//  - Il n'obéit qu'aux adresses exactes de la liste ORIGINES, et ne répond qu'à elles (jamais « * »).
//  - Sans le bon mot de passe, il ne peut rien donner : les missions sont chiffrées (prof/).
//  - Rien n'est enregistré dans le navigateur : ni le mot de passe, ni la clé, ni l'avancement, ni les missions projetées.
import { pourPont } from './missions.js';

export const ORIGINES = ['https://dans-ma-classe.vercel.app'];
export const PONT = window.parent !== window && new URLSearchParams(location.search).get('pont') === '1';

export function demarrerPont() {
  let module = null, correspondant = null;
  const dire = (type, data = {}) => { if (correspondant) window.parent.postMessage({ source: 'pont-prof', v: 1, id: 0, type, ...data }, correspondant); };

  // ───── Coffre : même format que coffre.js, sans rien garder
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), texte = (u8) => new TextDecoder().decode(u8);
  async function fichier(nom) {
    let r; try { r = await fetch(`prof/${nom}`, { cache: 'no-cache' }); } catch { throw new Error('reseau'); }
    if (!r.ok) throw new Error(r.status === 404 ? 'absent' : 'reseau');
    return new Uint8Array(await r.arrayBuffer());
  }
  const meta = async () => JSON.parse(texte(await fichier('cle.json')));
  const dechiffrer = async (cle, u8) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8.subarray(0, 12) }, cle, u8.subarray(12)));
  async function cleBonne(mdp) {
    const m = await meta();
    for (const essai of [...new Set([mdp, mdp.trim()])].filter(Boolean)) {
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(essai.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
      const cle = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(m.salt), iterations: m.iter }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      try { await dechiffrer(cle, b64(m.check)); return cle; } catch { /* mauvais mot de passe */ }
    }
    return null;
  }

  const ACTIONS = {
    async bonjour() {
      let protege = true;
      try { await meta(); } catch (e) { protege = e.message !== 'absent'; }
      return { ok: true, missions: true, protege };
    },
    async deverrouiller({ mdp }) {
      if (typeof mdp !== 'string' || !mdp || mdp.length > 200) return { ok: false, raison: 'mdp' };
      try {
        const cle = await cleBonne(mdp);
        if (!cle) return { ok: false, raison: 'mdp' };
        const contenu = JSON.parse(texte(await dechiffrer(cle, await fichier('exos.bin'))));
        module?.ranger();
        module = pourPont(contenu, { fini: () => dire('fini'), plein: () => dire('plein'), touche: (touche) => dire('touche', { touche }), seance: (seance, niveaux) => dire('seance', { seance, niveaux }) });
        return { ok: true, missions: module.missions };
      } catch (e) { return { ok: false, raison: e.message === 'absent' ? 'absent' : 'reseau' }; }
    },
    projeter: (d) => (module ? module.projeter(d) : { ok: false, raison: 'verrou' }),
    feuille: (d) => (module ? module.feuille(d) : { ok: false, raison: 'verrou' }),
    ranger: () => { module?.ranger(); return { ok: true }; },
  };

  document.documentElement.classList.add('in-pont');
  window.addEventListener('message', async (e) => {
    if (e.source !== window.parent || !ORIGINES.includes(e.origin)) return;
    const d = e.data;
    if (!d || typeof d !== 'object' || d.source !== 'dans-ma-classe' || typeof d.id !== 'number' || !Object.hasOwn(ACTIONS, d.type)) return;
    correspondant = e.origin;
    let rep;
    try { rep = await ACTIONS[d.type](d); } catch { rep = { ok: false, raison: 'erreur' }; }
    window.parent.postMessage({ source: 'pont-prof', v: 1, id: d.id, type: d.type, ...rep }, correspondant);
  });
}
