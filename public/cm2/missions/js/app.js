// Missions : réservé à l'enseignante. Même connexion que tout l'espace enseignant du site (coffre commun).
import { resume, lock, readJson } from '../../../js/coffre.js';
import { pageConnexion } from '../../../js/connexion.js';
import { demarrer } from './missions.js';
import { PONT, demarrerPont } from './pont-missions.js'; // « Dans ma classe ! »

const app = document.getElementById('app');
const connexion = (msg = '') => pageConnexion({ setView: (html) => { app.innerHTML = html; } }, { intro: 'Les missions : des tâches complexes pour les équipes, avec les notions déjà enseignées.', msg, suite: ouvrir });
async function ouvrir() {
  try { demarrer(await readJson('exos.bin'), () => { lock(); connexion(); }); } catch { connexion('Les missions n’ont pas pu s’ouvrir. Vérifiez la connexion, puis réessayez.'); }
}
if (PONT) demarrerPont();
else if (await resume()) ouvrir(); else connexion();
