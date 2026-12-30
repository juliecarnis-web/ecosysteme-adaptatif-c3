#!/usr/bin/env node
// Chiffre l'espace enseignant de TOUTES les applis du site avec UN SEUL mot de passe.
//   npm run chiffrer          (le mot de passe s'affiche en clair pendant la frappe)
// Même mot de passe que la dernière fois : seules les applis nouvelles ou modifiées sont chiffrées de nouveau.
// Nouveau mot de passe : tout est chiffré de nouveau.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { webcrypto as crypto } from 'node:crypto';
import readline from 'node:readline';
import { creerCle, fabriquer, ouvreCoffre } from './fabrique-coffre.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), PUB = join(ROOT, 'public'), PRIV = join(ROOT, 'prive');
const { site, applis: seules, extras = [] } = JSON.parse(readFileSync(join(ROOT, 'outils/applis.json'), 'utf8')), applis = [...seules, ...extras];
const lire = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
const ask = (q) => new Promise((ok) => { const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true }); rl.question(q, (a) => { rl.close(); ok(a.trim()); }); });
const oui = async (q) => ['o', 'oui', 'y', 'yes'].includes((await ask(q)).toLowerCase());
const stop = (m) => { console.error(`✗ ${m}`); process.exit(1); };
const RACINE = join(PUB, 'prof/cle.json'), ancien = lire(RACINE);

if (!applis.length) stop('Aucune appli dans ce site.');
let pw = process.env.MDP?.trim();
if (!pw) {
  console.log('Un seul mot de passe pour toutes les applis du site. Il s’affiche en clair pendant la frappe, pour que vous puissiez le vérifier.');
  pw = await ask(ancien ? 'Mot de passe de l’espace enseignant (l’actuel, ou un nouveau) : ' : 'Choisissez le mot de passe de l’espace enseignant : ');
}
if ([...pw].length < 10) stop('Il faut au moins 10 caractères (une phrase courte, par exemple).');
let cle = ancien ? await ouvreCoffre(pw, ancien) : null;
const nouveau = !cle;
if (nouveau) {
  if (!process.env.MDP) {
    console.log(`\nMot de passe : « ${pw} »  (${[...pw].length} caractères)`);
    if (!await oui(ancien ? 'Ce n’est pas le mot de passe actuel. Le remplacer par celui-ci ? (o/n) : ' : 'Est-ce exactement le mot de passe voulu ? (o/n) : ')) stop('Rien n’a été modifié.');
  }
  cle = await creerCle(pw, `ecosysteme-${site}`);
}
/** Empreinte de tout ce qui entre dans le coffre d'une appli : inchangée, l'appli n'est pas chiffrée de nouveau. */
export function empreinte(d) {
  const h = createHash('sha256');
  for (const f of readdirSync(d, { recursive: true }).map(String).sort()) { const p = join(d, f); if (f.endsWith('.DS_Store') || statSync(p).isDirectory()) continue; h.update(f); h.update(readFileSync(p)); }
  return h.digest('hex');
}
const etat = nouveau ? {} : lire(join(PRIV, 'etat.json')) ?? {}, sansManuel = [];
let faites = 0;
for (const a of applis) {
  const nom = `${a.niveau}/${a.id}`, prive = join(PRIV, a.niveau, a.id), sortie = join(PUB, a.niveau, a.id, 'prof'), e = empreinte(prive);
  if (!a.sansManuel && !existsSync(join(prive, 'manuel.pdf'))) sansManuel.push(`${a.nom} ${a.niveau.toUpperCase()}`);
  if (etat[nom] === e && existsSync(join(sortie, 'exos.bin'))) continue;
  const r = await fabriquer({ prive, sortie, reglages: { bexPdf: a.bexPdf, cles: { coffre: a.coffre } }, contenu: lire(join(prive, 'exercices.json')), cle, mdp: pw, groupe: true });
  etat[nom] = e; faites++;
  console.log(`✓ ${a.nom} ${a.niveau.toUpperCase()} : ${a.sujets ? `${a.sujets} sujets` : `${r.exos} exercices`}${r.manuel ? ' + manuel' : ''}${r.bex ? ' + PDF des BEX' : ''}`);
}
if (nouveau) {
  // Le coffre de l'accueil : il ne contient rien, il sert à vérifier le mot de passe.
  const iv = crypto.getRandomValues(new Uint8Array(12)), ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cle.cle, new TextEncoder().encode(`ecosysteme-${site}`)));
  mkdirSync(join(PUB, 'prof'), { recursive: true });
  writeFileSync(RACINE, JSON.stringify({ v: 1, iter: 310000, salt: Buffer.from(cle.sel).toString('base64'), check: Buffer.concat([iv, ct]).toString('base64'), manuel: false, groupe: true, n: 0 }, null, 1));
}
writeFileSync(join(PRIV, 'etat.json'), JSON.stringify(etat, null, 1));
if (!await ouvreCoffre(pw, lire(RACINE))) stop('Le contrôle a échoué : relancez la commande.');
console.log(faites ? `\n✓ ${faites} appli(s) chiffrée(s). Contrôle réussi : ce mot de passe ouvre tout le site.` : '\n✓ Tout était déjà à jour.');
if (sansManuel.length) console.log(`ℹ Sans manuel PDF (prive/<niveau>/<appli>/manuel.pdf) : ${sansManuel.join(', ')}.`);
console.log('  Notez le mot de passe dans un endroit sûr, tapez « clear » pour effacer l’écran, puis lancez « npm run controler ».');
