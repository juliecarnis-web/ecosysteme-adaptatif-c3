// Fabrique un coffre chiffré (public/prof/) à partir d'un dossier privé. Partagé par « npm run chiffrer » d'une appli seule et par le site unique.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { webcrypto as crypto } from 'node:crypto';

const ITER = 310000;
const b64 = (u8) => Buffer.from(u8).toString('base64');

/** Clé tirée du mot de passe. Sel : nom de l'appli (ou du site) + 16 octets aléatoires, sauf si on en donne un. */
export async function creerCle(mdp, nom, sel = new Uint8Array([...new TextEncoder().encode(`${nom}:`), ...crypto.getRandomValues(new Uint8Array(16))])) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(mdp.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return { sel, cle: await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sel, iterations: ITER }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']) };
}
/** Le mot de passe ouvre-t-il ce coffre (contenu de cle.json) ? Renvoie la clé, ou null. */
export async function ouvreCoffre(mdp, m) {
  const k = await creerCle(mdp, null, new Uint8Array(Buffer.from(m.salt, 'base64'))), chk = Buffer.from(m.check, 'base64');
  try { await crypto.subtle.decrypt({ name: 'AES-GCM', iv: chk.subarray(0, 12) }, k.cle, chk.subarray(12)); return k; } catch { return null; }
}
/** contenu : ce qu'exporte prive/exercices.mjs. groupe : coffre du site unique, ouvert par la même connexion que les autres. */
export async function fabriquer({ prive, sortie, reglages, contenu, cle, mdp, groupe = false }) {
  const seal = async (bytes) => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cle.cle, bytes));
    const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return out;
  };

  // Exercices : les images privées sont incluses dans le fichier chiffré.
  // Tout ce qu'exporte prive/exercices.mjs (EXERCICES, et selon la famille CHAPITRES ou SF) part dans le coffre.
  const { EXERCICES, ...reste } = contenu;
  const uri = (f) => `data:image/jpeg;base64,${readFileSync(join(prive, 'img', f)).toString('base64')}`;
  // APERCU=1 (aperçu publié sur claude.ai uniquement) : les bandes dessinées (œuvres protégées) ne sont pas incluses.
  const APERCU = process.env.APERCU === '1';
  // Dimensions d'une image JPEG (marqueur SOF) : pour l'afficher sans la flouter (≥ 150 ppp à l'impression).
  function dimsJpeg(f) {
    const b = readFileSync(join(prive, 'img', f));
    for (let i = 2; i < b.length;) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1], len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
      i += 2 + len;
    }
    throw new Error(`Image illisible : prive/img/${f}`);
  }
  const exos = EXERCICES.map((e) => {
    if (APERCU && e.bd) { const { img, ...rest } = e; return { ...rest, bdOmis: true }; }
    return { ...e, ...(e.banner ? { banner: uri(e.banner) } : {}), ...(e.img ? { img: uri(e.img) } : {}), ...(e.docs ? { docs: e.docs.map((d) => (d.img ? { ...d, img: uri(d.img), ...dimsJpeg(d.img) } : d)) } : {}) };
  });
  mkdirSync(sortie, { recursive: true });
  writeFileSync(join(sortie, 'exos.bin'), await seal(new TextEncoder().encode(JSON.stringify({ ...reste, EXERCICES: exos }))));
  let manuel = false;
  if (existsSync(join(prive, 'manuel.pdf'))) { writeFileSync(join(sortie, 'manuel.bin'), await seal(readFileSync(join(prive, 'manuel.pdf')))); manuel = true; }
  // BEX : PDF tout faits (tools/bex-pdf.py), une feuille A4 paysage par page, 2 pages par exercice.
  let bex = null;
  const BEXF = ['bex.pdf', 'bex-lignes.pdf'].map((f) => join(prive, f));
  if (BEXF.every(existsSync) && existsSync(join(prive, 'bex.json'))) {
    const info = JSON.parse(readFileSync(join(prive, 'bex.json'), 'utf8'));
    const nums = EXERCICES.map((e) => e.n);
    const manque = nums.filter((n) => !info.ordre.includes(n));
    const vieux = existsSync(join(prive, 'exercices.mjs')) && statSync(join(prive, 'exercices.mjs')).mtimeMs > Math.min(...BEXF.map((f) => statSync(f).mtimeMs)) + 1000;
    if (manque.length) console.log(`⚠ Les PDF des BEX n’ont pas les exercices ${manque.join(', ')} : ils seront absents du PDF.`);
    if (vieux) console.log('⚠ prive/exercices.mjs a été modifié après la fabrication des PDF des BEX : leurs corrections peuvent être anciennes (relancer tools/bex-pdf.py).');
    writeFileSync(join(sortie, 'bex.bin'), await seal(readFileSync(BEXF[0])));
    writeFileSync(join(sortie, 'bex-lignes.bin'), await seal(readFileSync(BEXF[1])));
    bex = info.ordre;
  } else {
    if (reglages.bexPdf) console.log('⚠ Pas de PDF des BEX dans prive/ (bex.pdf, bex-lignes.pdf, bex.json) : l’espace enseignant proposera seulement l’impression du navigateur.');
    for (const f of ['bex.bin', 'bex-lignes.bin']) rmSync(join(sortie, f), { force: true });
  }
  writeFileSync(join(sortie, 'cle.json'), JSON.stringify({ v: 1, iter: ITER, salt: b64(cle.sel), check: b64(await seal(new TextEncoder().encode(reglages.cles.coffre))), manuel, ...(groupe ? { groupe: true } : {}), ...(bex ? { bex } : {}), n: exos.length }, null, 1));
  // Contrôle : on rouvre ce qui vient d'être écrit avec le mot de passe saisi.
  const m = JSON.parse(readFileSync(join(sortie, 'cle.json'), 'utf8'));
  const key2 = (await creerCle(mdp, null, Buffer.from(m.salt, 'base64'))).cle;
  const chk = Buffer.from(m.check, 'base64');
  await crypto.subtle.decrypt({ name: 'AES-GCM', iv: chk.subarray(0, 12) }, key2, chk.subarray(12));
  return { exos: exos.length, manuel, bex };
}
