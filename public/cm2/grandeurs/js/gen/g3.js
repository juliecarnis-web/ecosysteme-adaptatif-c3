// Chapitre 3 — Les heures, minutes, secondes et conversions de durées.
// Types : lire une horloge à aiguilles, lire une horloge numérique (AM/PM), choisir l'horloge qui indique une heure, convertir une durée,
// heures décimales (1,5 h), calculer une durée, heure de fin ; avec la montre (module M1) : placer les aiguilles, faire avancer la montre d'une durée,
// retrouver l'heure de début (la montre recule) ; frise des sauts de durée (module M9) ; horaires de bus (dernier bus possible, heure d'arrivée).
// Niveau 1 : minutes de 5 en 5, pas de secondes ; conversions h et min ≤ 4 h. Niveau 2 : minutes quelconques, secondes de 5 en 5, AM/PM, min et s.
// Niveau 3 : secondes quelconques, 12:… AM et PM, h min s → s, s → h, durées qui passent midi.
import { lireHorlogeEx, lireNumeriqueEx, choisirHorlogeEx, convDureeEx, heureDecimaleEx, dureeEx, heureFinEx } from '../gm/fabrique2.js';
import { ri, pick, jusqua } from './outils.js';
import { placerAiguillesEx, avancerMontreEx } from '../gm/fabrique3.js';
import { activite, ACTIVITES } from './vraisemblable.js';
import { friseEx, debutEx, horairesEx } from '../gm/fabrique4.js';

const TYPES = { 1: ['horloge', 'horloge', 'numerique', 'choisir', 'placer', 'conv', 'conv', 'duree', 'fin', 'avancer', 'frise'], 2: ['horloge', 'numerique', 'placer', 'placer', 'conv', 'conv', 'decimale', 'duree', 'fin', 'avancer', 'frise', 'debut', 'horaires'], 3: ['horloge', 'numerique', 'numerique', 'placer', 'conv', 'conv', 'decimale', 'duree', 'fin', 'avancer', 'frise', 'debut', 'horaires'] };
export function gen3(r, niv, type = null) {
  const t = type || pick(r, TYPES[niv]);
  if (t === 'horloge') { const h = ri(r, 0, 23), m = niv === 1 ? ri(r, 0, 11) * 5 : ri(r, 0, 59), s = niv === 1 ? 0 : niv === 2 ? ri(r, 0, 11) * 5 : ri(r, 0, 59); return { ...lireHorlogeEx(h, m, s, { sec: niv > 1 }), type: t, sig: `h|${h}|${m}|${s}` }; }
  if (t === 'numerique') { const h12 = niv === 3 && r() < 0.4 ? 12 : ri(r, 1, 11), m = ri(r, 0, 59), s = niv === 1 ? 0 : ri(r, 0, 59), ap = pick(r, ['AM', 'PM']); return { ...lireNumeriqueEx(h12, m, s, ap), type: t, sig: `n|${h12}|${m}|${s}|${ap}` }; }
  if (t === 'choisir') { const h = ri(r, 1, 22), m = niv === 1 ? ri(r, 1, 11) * 5 : ri(r, 1, 59); return { ...choisirHorlogeEx(r, h, m), type: t, sig: `c|${h % 12}|${m}` }; }
  if (t === 'placer') { const h = ri(r, 0, 23), m = niv === 1 ? ri(r, 0, 11) * 5 : ri(r, 0, 59), s = niv === 3 ? ri(r, 0, 59) : 0; return { ...placerAiguillesEx(h, m, s, { sec: niv === 3 }), type: t, sig: `p|${h}|${m}|${s}` }; }
  if (t === 'avancer') { const { quoi, fem, deb, d } = activite(r, niv === 1 ? 15 : 1, niv === 1 ? 15 : 5); return { ...avancerMontreEx(deb, d, { quoi, fem }), type: t, sig: `a|${deb}|${d}` }; }
  if (t === 'frise') { const { quoi, fem, deb, d } = activite(r, niv === 1 ? 5 : 1, niv === 1 ? 5 : 1); if (Math.ceil(deb / 3600) * 3600 === deb) return gen3(r, niv, 'frise'); return { ...friseEx(quoi, fem, deb, deb + d), type: t, sig: `fr|${deb}|${d}` }; }
  if (t === 'debut') { const { quoi, fem, deb, d } = activite(r, niv === 2 ? 5 : 1, niv === 2 ? 5 : 1); return { ...debutEx(quoi, fem, deb + d, d), type: t, sig: `db|${deb}|${d}` }; }
  if (t === 'horaires') return jusqua(() => {
    const [qui, fem, lieu] = pick(r, [['Léa', true, 'à la piscine'], ['Tom', false, 'au stade'], ['Inès', true, 'au cinéma'], ['Hugo', false, 'à la gare'], ['Zoé', true, 'chez sa grand-mère'], ['Nathan', false, 'au conservatoire'], ['Lina', true, 'à la médiathèque'], ['Sacha', false, 'au judo']]);
    const ecart = niv === 2 ? pick(r, [15, 20, 30]) * 60 : ri(r, 11, 26) * 60, n = 5, t0 = (ri(r, 7, 17) * 60 + ri(r, 0, 11) * 5) * 60;
    const departs = Array.from({ length: n }, (_, k) => t0 + k * ecart + (niv === 3 ? ri(r, 0, 3) * 60 : 0)), trajet = (niv === 2 ? ri(r, 2, 9) * 5 : ri(r, 17, 75)) * 60;
    const k = ri(r, 1, n - 2), limite = departs[k] + trajet + ri(r, 1, Math.max(1, Math.floor((departs[k + 1] - departs[k]) / 60) - 1)) * 60;
    if (departs[k + 1] + trajet <= limite || limite >= 86400) return null;
    return { ...horairesEx(qui, fem, lieu, pick(r, ['École', 'Mairie', 'Gare', 'Collège', 'Marché']), departs, trajet, limite), type: 'horaires', sig: `hb|${departs.join(',')}|${trajet}|${limite}` };
  });
  if (t === 'decimale') { const d = ri(r, 1, niv === 2 ? 6 : 12) * 10 + pick(r, niv === 2 ? [5] : [5, 2, 1, 4]), v = pick(r, ['min', 'hmin']); return { ...heureDecimaleEx(d, v), type: t, sig: `x|${d}|${v}` }; }
  if (t === 'conv') {
    const K = niv === 1 ? ['h-min', 'min-hmin'] : niv === 2 ? ['h-min', 'min-hmin', 'min-s', 's-mins'] : ['h-min', 'min-hmin', 'min-s', 's-mins', 'hms-s', 's-h', 'h-s'];
    const k = pick(r, K), sec = { 'h-min': () => (ri(r, 1, niv === 1 ? 4 : 12) * 60 + (niv === 1 ? ri(r, 1, 11) * 5 : ri(r, 1, 59))) * 60, 'min-hmin': () => (ri(r, 1, niv === 1 ? 4 : 12) * 60 + (niv === 1 ? ri(r, 1, 11) * 5 : ri(r, 1, 59))) * 60, 'min-s': () => ri(r, 1, niv === 2 ? 15 : 59) * 60 + ri(r, 1, 59), 's-mins': () => ri(r, 1, niv === 2 ? 15 : 59) * 60 + ri(r, 1, 59), 'hms-s': () => ri(r, 1, 3) * 3600 + ri(r, 1, 59) * 60 + ri(r, 1, 59), 's-h': () => ri(r, 1, 10) * 3600, 'h-s': () => ri(r, 1, 10) * 3600 }[k]();
    return { ...convDureeEx(k, sec), type: t, sig: `v|${k}|${sec}` };
  }
  // durée et heure de fin : une activité vraisemblable (gen/vraisemblable.js), avec sa durée et son heure de début
  if (t === 'duree') { const { quoi, fem, deb, d } = activite(r, niv === 1 ? 15 : 1, niv === 1 ? 15 : niv === 2 ? 5 : 1), s = niv === 3 ? ri(r, 1, 59) : 0; return { ...dureeEx(deb, deb + d + s, { quoi, fem }), type: t, sig: `d|${deb}|${d + s}` }; }
  const { quoi, fem, deb, d } = activite(r, niv === 1 ? 30 : 1, niv === 1 ? 15 : 1);
  return { ...heureFinEx(deb, d, { quoi, fem }), type: 'fin', sig: `f|${deb}|${d}` };
}
