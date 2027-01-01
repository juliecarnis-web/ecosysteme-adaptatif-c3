// Écriture courte des notes d'une semaine. Chaque fonction : explication, puis les erreurs proposées dans la dictée à choix.
export const propre = { propre: true };
export const V = (inf, suj, aide, ...faux) => ({ dur: 1, v: inf, suj, aide, faux });       // verbe conjugué
export const PL = (aide, ...faux) => ({ dur: 1, n: 's', aide, faux });                     // nom ou adjectif au pluriel (le s ou le x est la marque)
export const FIX = (aide, ...faux) => ({ dur: 1, n: 'i', aide, faux });                    // le s ou le x fait partie du mot
export const ADJ = (nom, aide, ...faux) => ({ dur: 1, adj: nom, aide, faux });             // adjectif au singulier
export const ADJP = (nom, aide, ...faux) => ({ dur: 1, n: 's', adj: nom, aide, faux });    // adjectif au pluriel
export const PP = (aide, ...faux) => ({ dur: 1, pp: true, aide, faux });                   // participe passé
export const INF = (aide, ...faux) => ({ dur: 1, inf: true, aide, faux });                 // infinitif
export const M = (aide, ...faux) => ({ dur: 1, aide, faux });                              // mot difficile
export const R = (x) => ({ ...x, regle: 1 });                                              // mot de la règle de la semaine
/** Liste de mots du lundi : « mot | phrase » séparés par des points-virgules. La phrase est dite aussi, pour les mots qui en ont besoin. */
export const mots = (t) => t.split(';').map((x) => x.trim()).filter(Boolean).map((x) => { const [m, p] = x.split('|').map((y) => y.trim()); return p ? { m, p } : { m }; });
