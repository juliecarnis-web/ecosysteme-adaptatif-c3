# Écosystème DMC! Cycle 3

Toutes les applis de la classe à une seule adresse. Ce dossier est prêt pour GitHub et Vercel.
Il est **fabriqué** à partir du dossier « ecosysteme-socle » : on ne modifie rien ici à la main.

| Dossier | Contenu | Sur GitHub ? |
|---|---|---|
| `public/` | Le site : l'accueil, puis un dossier par niveau (`cm2/`, bientôt `cm1/`) | Oui |
| `prive/` | Manuels, exercices et corrections en clair | **Jamais** (protégé par `.gitignore`) |
| `outils/` | Chiffrement et contrôle | Oui |

## Première mise en ligne
Dans le Terminal, une ligne à la fois :

1. `cd ` puis glisser ce dossier dans la fenêtre du Terminal, et Entrée.
2. `npm run chiffrer` : choisir **un nouveau mot de passe**, le même pour toutes les applis. Le noter dans un endroit sûr.
3. `clear`
4. `npm run controler` : doit finir par « ✓ Tout est en ordre ».
5. Sur github.com, créer un dépôt vide : bouton « New », nom `ecosysteme-dmc-cycle3`, sans README.
6. `git init -b main`
7. `git add .`
8. `git ls-files prive` : **ne doit rien afficher**. Sinon, s'arrêter là.
9. `git commit -m "Site unique"`
10. `git remote add origin https://github.com/VOTRE-COMPTE/ecosysteme-dmc-cycle3.git` (l'adresse est affichée par GitHub)
11. `git config http.postBuffer 524288000`
12. `git push -u origin main` : plusieurs minutes, le site pèse environ 200 Mo.
13. Sur vercel.com : « Add New », « Project », choisir `ecosysteme-dmc-cycle3`, puis « Deploy ». Ne rien changer aux réglages : `vercel.json` s'en occupe.

Les anciens sites ne sont pas touchés. Tester la nouvelle adresse avant de la donner aux élèves.

## À savoir
- **Progression des élèves** : elle est gardée dans leur navigateur, pour une adresse donnée. À la nouvelle adresse, elle repart de zéro. L'ancienne n'est pas effacée.
- **Une seule connexion** : l'espace enseignant (en bas de l'accueil) ouvre toutes les applis. « Verrouiller » les referme toutes.
- **Mémoire des fiches de QCM** : « Exporter » dans l'ancien site, « Importer » dans le nouveau.
- **Adresse directe d'un niveau** : ajouter `/cm1` ou `/cm2` à l'adresse du site.

## Mises à jour
1. Remplacer le contenu de ce dossier par la nouvelle version, avec `cp -R chemin/vers/la/nouvelle/version/. .` (pas avec le Finder, qui effacerait le dossier `.git` et les coffres).
2. `npm run chiffrer` avec **le même mot de passe** : seules les applis nouvelles ou modifiées sont chiffrées de nouveau.
3. `npm run controler`, puis `git add .`, `git commit -m "Mise à jour"`, `git push`.
