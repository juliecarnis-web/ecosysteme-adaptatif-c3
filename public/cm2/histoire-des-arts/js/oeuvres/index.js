// Les semaines prêtes. Ajouter une semaine : créer sNN.js, l'inscrire ici, puis mettre ses images dans assets/docs/ (sNN.jpg, sNN-g.jpg, sNN-p.jpg).
import { LISTE, parId } from './liste.js';
import { S01 } from './s01.js';
import { S02 } from './s02.js';
import { S03 } from './s03.js';
import { S04 } from './s04.js';
import { S05 } from './s05.js';
import { S06 } from './s06.js';
import { S07 } from './s07.js';
import { S08 } from './s08.js';
import { S09 } from './s09.js';
import { S10 } from './s10.js';
import { S11 } from './s11.js';
import { S12 } from './s12.js';
import { S13 } from './s13.js';
import { S14 } from './s14.js';
import { S15 } from './s15.js';
import { S16 } from './s16.js';
import { S17 } from './s17.js';
import { S18 } from './s18.js';
import { S19 } from './s19.js';
import { S20 } from './s20.js';
import { S21 } from './s21.js';
import { S22 } from './s22.js';
import { S23 } from './s23.js';
import { S24 } from './s24.js';
import { S25 } from './s25.js';
import { S26 } from './s26.js';
// Les questions « Que ressens-tu ? » sont les mêmes pour les 26 œuvres (textes de Julie). Une semaine peut avoir les siennes.
const RESSENTI = [
    'Maintenant, observe bien l’image. Considérant ce que tu sais désormais, donne tous les mots qui te passent par l’esprit et qui évoquent cette œuvre. Au fur et à mesure, organise-les par classe grammaticale (nom, verbe, adjectif…).',
    'Fais un bilan de ce que tu ressens devant cette œuvre.',
  ];
const CONTENU = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26];
export const SEMAINES = Object.fromEntries(CONTENU.map((s) => [s.id, { ressenti: RESSENTI, ...parId[s.id], ...s }]));
/** Une semaine prête, ou rien. */
export const semaine = (id) => SEMAINES[id];
export const PRETES = LISTE.filter((o) => SEMAINES[o.id]).map((o) => SEMAINES[o.id]);
export { LISTE, parId };
