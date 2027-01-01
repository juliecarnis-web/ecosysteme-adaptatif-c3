// Les 26 semaines, communes à tous les niveaux : [numéro, œuvre, règle du mardi]. Une semaine sans contenu s'affiche « Bientôt ».
// Ajouter une semaine : créer sNN.js, l'inscrire dans CONTENU, ajouter sa leçon (content/notions.js), ses exercices (gen/nNN.js), ses QCM, puis ses sons (tools/voix/).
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
export const LISTE = [
  ['01', 'La tour Eiffel', 'Le pluriel des noms (1)'], ['02', 'Les arènes de Nîmes', 'A ou à'], ['03', 'La cathédrale de Reims', 'Et ou est'],
  ['04', 'La grotte de Lascaux', 'S ou ss'], ['05', 'Les Quatre Saisons', 'Les accords dans le groupe nominal'], ['06', 'La Trahison des images', 'Les marques du pluriel'],
  ['07', 'Persée et Méduse', 'Ou ou où'], ['08', 'La Naissance de Vénus', 'G ou gu'], ['09', 'Le château de Bonaguil', 'G ou ge'],
  ['10', 'Jaune-rouge-bleu', 'Son ou sont'], ['11', 'Summertime', 'On ou ont'], ['12', 'Le château de Chambord', 'C ou ç'],
  ['13', 'Les Très Riches Heures du duc de Berry', 'Le pluriel des noms (2)'], ['14', 'Les mégalithes de Carnac', 'Le pluriel des noms (3)'], ['15', 'Le Lac des cygnes', 'Le féminin des noms'],
  ['16', 'Le château de Versailles', 'Le pluriel des adjectifs'], ['17', 'La Dame à la licorne', 'Le féminin des adjectifs'], ['18', 'La Liberté guidant le peuple', 'Les lettres finales muettes'],
  ['19', 'La pyramide de Khéops', 'Les mots en -ail, -eil, -euil, -ouil'], ['20', 'Le Dictateur', 'Se ou ce'], ['21', 'La Vague', 'Les accents : é, è, ê'],
  ['22', 'La légende arthurienne', 'Les accents : accentuer ou non la lettre e'], ['23', 'La Joconde', 'É ou er'], ['24', 'La Victoire de Samothrace', "L'accord du participe passé"],
  ['25', 'Le Bassin aux nymphéas', 'Les noms féminins en -tion et -ssion'], ['26', 'Nanas : Les Trois Grâces', "L'accord du verbe : cas particuliers"],
];
const CONTENU = { '01': S01, '02': S02, '03': S03, '04': S04, '05': S05, '06': S06, '07': S07, '08': S08, '09': S09, '10': S10, '11': S11, '12': S12, '13': S13, '14': S14, '15': S15, '16': S16, '17': S17, '18': S18, '19': S19, '20': S20, '21': S21, '22': S22, '23': S23, '24': S24, '25': S25, '26': S26 };
export const SEMAINES = LISTE.map(([id, oeuvre, regle]) => ({ id, n: String(Number(id)), oeuvre, regle, pret: !!CONTENU[id], ...CONTENU[id] }));
export const semaine = (id) => SEMAINES.find((s) => s.id === id && s.pret) ?? SEMAINES.find((s) => s.pret);

export const COULEURS = [{ id: 1, nom: 'Jaune', cls: 'jaune' }, { id: 2, nom: 'Vert', cls: 'vert' }, { id: 3, nom: 'Violet', cls: 'violet' }];
export const JOURS = { lundi: 'Lundi', mardi: 'Mardi', jeudi: 'Jeudi', vendredi: 'Vendredi' };
/** Les mots du lundi : une couleur fait aussi les couleurs d'avant. */
export const motsDe = (s, couleur) => s.mots.slice(0, couleur).flatMap((l, k) => l.map((x) => ({ ...x, couleur: k + 1 })));

const plat = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
export const sonMot = (s, m) => `s${s.id}-mot-${plat(m)}`;
export const sonExemple = (s, m) => `s${s.id}-exemple-${plat(m)}`;
export const PONCT = { ',': ['virgule', 'virgule'], '.': ['point', 'point'], ';': ['point-virgule', 'point-virgule'], ':': ['deux-points', 'deux points'], '!': ['point-exclamation', "point d'exclamation"], '?': ['point-interrogation', "point d'interrogation"], '«': ['ouvrez-guillemets', 'ouvrez les guillemets'], '»': ['fermez-guillemets', 'fermez les guillemets'] };
/** Le texte d'un jour, phrase par phrase : { couleur, texte, son, groupes: [{ texte, sons, lettres }] }. */
export function phrases(s, jour, couleur) {
  return s[jour].slice(0, couleur).flatMap((bloc, c) => bloc.map((brut, p) => {
    const son = `s${s.id}-${jour}-${c + 1}-${p + 1}`;
    const groupes = brut.split('/').map((g, k) => {
      const texte = g.trim(), avant = texte.match(/^«/) ? ['«'] : [], fin = [...(texte.match(/[\s.,;:!?»]+$/)?.[0] ?? '')].filter((x) => PONCT[x]);
      return { texte, dit: texte.replace(/^[«\s]+|[\s.,;:!?»]+$/g, ''), sons: [...avant.map((x) => PONCT[x][0]), `${son}-g${k + 1}`, ...fin.map((x) => PONCT[x][0])], lettres: texte.length };
    });
    return { couleur: c + 1, texte: brut.replace(/\s*\/\s*/g, ' '), son, groupes };
  }));
}
export const texteDe = (s, jour, couleur) => phrases(s, jour, couleur).map((p) => p.texte).join(' ');
/** Tous les sons d'une semaine : [nom du fichier, texte à dire, sorte]. Sert à les fabriquer et à les vérifier. */
export function sonsDe(s) {
  // s.dit : ce qui s'écrit d'une façon et se lit d'une autre (Ier → premier)
  const lu = (t) => Object.entries(s.dit ?? {}).reduce((a, [x, y]) => a.replaceAll(x, y), t);
  const out = Object.values(PONCT).map(([f, t]) => [f, t, 'ponctuation']);
  for (const x of motsDe(s, 3)) { out.push([sonMot(s, x.m), x.m, 'mot']); if (x.p) out.push([sonExemple(s, x.m), x.p, 'phrase']); }
  for (const j of ['jeudi', 'vendredi']) for (const p of phrases(s, j, 3)) { out.push([p.son, lu(p.texte), 'phrase']); p.groupes.forEach((g, k) => out.push([`${p.son}-g${k + 1}`, lu(g.dit), 'groupe'])); }
  return out;
}
