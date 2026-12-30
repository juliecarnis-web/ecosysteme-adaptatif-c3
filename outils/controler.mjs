#!/usr/bin/env node
// À lancer avant chaque envoi sur GitHub : npm run controler
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), PUB = join(ROOT, 'public');
const { nom, applis: seules, extras = [] } = JSON.parse(readFileSync(join(ROOT, 'outils/applis.json'), 'utf8')), applis = [...seules, ...extras];
const ko = [], ok = (c, m) => { if (!c) ko.push(m); };
const git = (...a) => { try { return execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return null; } };

ok(existsSync(join(ROOT, '.gitignore')) && readFileSync(join(ROOT, '.gitignore'), 'utf8').split('\n').includes('prive/'), 'Le fichier .gitignore ne protège pas le dossier prive/.');
ok(!git('ls-files', 'prive'), 'Des fichiers de prive/ sont suivis par git : lancez « git rm -r --cached prive ».');
const fichiers = readdirSync(PUB, { recursive: true }).map(String).filter((f) => statSync(join(PUB, f)).isFile());
ok(!fichiers.some((f) => /(^|\/)(prive|exercices\.(mjs|json)|manuel\.pdf|etat\.json)(\/|$)/.test(f)), 'Un fichier privé se trouve dans public/.');
const gros = fichiers.filter((f) => statSync(join(PUB, f)).size > 95e6);
ok(!gros.length, `Fichiers trop lourds pour GitHub : ${gros.join(', ')}`);
const racine = existsSync(join(PUB, 'prof/cle.json')) ? JSON.parse(readFileSync(join(PUB, 'prof/cle.json'), 'utf8')) : null;
ok(racine, 'L’espace enseignant n’est pas encore créé : lancez « npm run chiffrer ».');
for (const a of applis) {
  const d = join(PUB, a.niveau, a.id), t = `${a.nom} ${a.niveau.toUpperCase()}`;
  ok(existsSync(join(d, 'index.html')) && existsSync(join(d, 'js/app.js')), `${t} : l’appli est incomplète.`);
  if (!racine) continue;
  const c = join(d, 'prof/cle.json');
  if (!existsSync(c)) ko.push(`${t} : espace enseignant absent, lancez « npm run chiffrer ».`);
  else ok(JSON.parse(readFileSync(c, 'utf8')).salt === racine.salt, `${t} : chiffrée avec un autre mot de passe, lancez « npm run chiffrer ».`);
}
const poids = fichiers.reduce((s, f) => s + statSync(join(PUB, f)).size, 0) / 1e6;
console.log(`${nom} : ${seules.length} applis${extras.length ? ' + les missions' : ''}, ${fichiers.length} fichiers, ${Math.round(poids)} Mo.`);
if (ko.length) { console.log(ko.map((m) => `✗ ${m}`).join('\n')); process.exit(1); }
console.log('✓ Tout est en ordre : vous pouvez envoyer sur GitHub.');
