// Réponses construites avec un module interactif (étape 3) : la valeur est lue sur ce que l'élève a construit,
// puis vérifiée comme une réponse tapée (indice, 2 essais, message ciblé, correction).
// Chaque type : html(c), fin, monter(root, c), lire(root, c), verifier(P, c, val), texte(c), dit(c, val).
import { md, esc } from './texte.js';
import { fig } from '../rep/index.js';
import { lire, ecrire, egal, convertir, ecrireEuros, rendu, nomValeur, estBillet, FAMILLES, dureeTexte } from './dec.js';
import { placer } from '../rep/tableau.js';
import { casesDe, mesures } from '../rep/quadrillage.js';
import { saine } from '../gen/outils.js';
import { monterMontre } from '../mod/montre.js';
import { monterCaisse } from '../mod/caisse.js';
import { monterTableau } from '../mod/tableau.js';
import { monterRegle } from '../mod/regle.js';
import { monterRanger } from '../mod/ranger.js';
import { monterTransvaser } from '../mod/transvaser.js';
import { monterFrise, heureLab } from '../mod/frise.js';
import { monterBalance } from '../mod/balance.js';
import { monterRecipient } from '../mod/recipient.js';
import { monterGrille, cotesContour } from '../mod/grille.js';

const vide = (m) => ({ ok: false, code: 'vide', msg: m }), bon = (msg = '') => ({ ok: true, code: 'ok', msg }), faux = (msg, code = 'faux') => ({ ok: false, code, msg });
const zone = (root, c) => root.querySelector(`[data-z="${c.id}"]`);
const html = (c) => `<div class="champ module"><span>${md(c.label)}</span><div class="zmod" data-z="${c.id}" data-f="${c.id}"></div>`;
const monter = (f) => (root, c) => { const z = zone(root, c); z._m = f(z, c.cfg, { actif: () => !z.dataset.fige, change: () => z.dispatchEvent(new Event('input', { bubbles: true })) }); };
const lireM = (root, c) => zone(root, c)._m.valeur();
const E = (c) => (c % 100 ? ecrireEuros(c) : `${c / 100}\u00a0€`);
const somme = (L) => L.reduce((a, b) => a + b, 0);
const cmT = (mm) => `${Math.floor(mm / 10)}${mm % 10 ? `,${mm % 10}` : ''}`;
const hTxt = (v, s) => `${v.h || 12} h ${v.m} min${s ? ` ${v.s} s` : ''} (sur le cadran)`;

export const CHAMPS_MOD = {
  /** c.rep : { h (0-11), m, s } ; c.sec */
  montre: {
    html, fin: '</div>', monter: monter(monterMontre), lire: lireM,
    texte: (c) => fig({ t: 'horloge', h: c.rep.h, m: c.rep.m, s: c.rep.s, sec: !!c.sec, px: 150 }), dit: (c, v) => fig({ t: 'horloge', h: v.h, m: v.m, s: v.s, sec: !!c.sec, px: 150 }),
    verifier(P, c, v) {
      const R = c.rep; if (v.t === (c.cfg.h % 12) * 3600 + (c.cfg.m || 0) * 60 + (c.sec ? c.cfg.s || 0 : 0) && (v.h !== R.h || v.m !== R.m)) return vide('Fais tourner les aiguilles de la montre.');
      if (v.h === R.h && v.m === R.m && (!c.sec || v.s === R.s)) return bon();
      if (v.m === (R.h * 5) % 60 && v.h === Math.round(R.m / 5) % 12) return faux('Les aiguilles sont inversées : la petite aiguille indique les heures, la grande les minutes.', 'piege');
      if (v.m === R.m && v.h !== R.h) return faux(`Les minutes sont bonnes. La petite aiguille doit être entre le ${R.h || 12} et le ${(R.h % 12) + 1}${R.m < 30 ? ', plus près du ' + (R.h || 12) : ''}.`, 'piege');
      if (v.h === R.h && R.m % 5 === 0 && v.m === R.m / 5 && R.m) return faux(`La grande aiguille compte les minutes de 5 en 5 : pour ${R.m} min, elle va sur le ${R.m / 5}.`, 'piege');
      if (v.h === R.h && v.m !== R.m) return faux('L’heure est bonne. Vérifie la grande aiguille (les minutes).', 'piege');
      if (c.sec && v.h === R.h && v.m === R.m) return faux('Les heures et les minutes sont bonnes. Vérifie la trotteuse (les secondes).', 'piege');
      return faux(`Ta montre indique ${hTxt(v, c.sec)}. Relis l’heure demandée.`);
    },
  },
  /** c.mode : 'somme' (c.rep centimes ; c.minimum : conseiller la première manière) ou 'deux' (deux façons différentes de payer c.rep) */
  caisse: {
    html, fin: '</div>', monter: monter(monterCaisse), lire: lireM,
    texte: (c) => (c.mode === 'deux' ? `${fig({ t: 'monnaie', valeurs: rendu(c.rep), plus: true, k: 0.5 })}${fig({ t: 'monnaie', valeurs: c.autre, plus: true, k: 0.5 })}` : fig({ t: 'monnaie', valeurs: rendu(c.rep), plus: true, k: 0.55 })),
    dit: (c, v) => v.map((L) => (L.length ? `${E(somme(L))}` : 'vide')).join(' ; '),
    verifier(P, c, v) {
      if (v.every((L) => !L.length)) return vide(c.mode === 'deux' ? 'Pose des pièces et des billets dans les deux plateaux.' : 'Pose des pièces et des billets dans le plateau.');
      if (c.mode === 'deux') {
        if (v.some((L) => !L.length)) return vide('Remplis aussi l’autre plateau.');
        const k = v.findIndex((L) => somme(L) !== c.rep); if (k >= 0) { const d = somme(v[k]) - c.rep; return faux(`${k ? 'La deuxième' : 'La première'} façon fait ${E(somme(v[k]))} : ${d > 0 ? `${E(d)} de trop` : `il manque ${E(-d)}`}.`, 'piege'); }
        if (v[0].join() === v[1].join()) return faux('Tes deux façons utilisent les mêmes pièces et billets : échange un billet ou une pièce contre d’autres de même valeur.', 'piege');
        return bon();
      }
      const t = somme(v[0]), d = t - c.rep;
      if ((c.sans || []).some((x) => v[0].includes(x))) return faux('Tu as utilisé une pièce ou un billet qui n’est plus dans la caisse.', 'piege');
      if (d) return faux(`Ton plateau fait ${E(t)} : ${d > 0 ? `c’est ${E(d)} de trop` : `il manque ${E(-d)}`}.`, 'piege');
      if (c.moins && v[0].length > rendu(c.rep).length) return faux(`C’est bien ${E(c.rep)}, mais avec ${v[0].length} pièces et billets : on peut rendre la même somme avec ${rendu(c.rep).length} seulement. Remplace plusieurs petites pièces par une plus grande.`, 'piege');
      return bon(c.minimum && v[0].length > rendu(c.rep).length ? `C’est juste. On pouvait le faire avec moins de pièces et de billets (${rendu(c.rep).length}) : commence par la plus grande valeur possible.` : '');
    },
  },
  /** c.cfg : { famille, nombre, u } ; c.vers ; c.rep : nombre attendu (texte) */
  tableau: {
    html, fin: '</div>', monter: monter(monterTableau), lire: lireM,
    texte: (c) => `${fig({ t: 'tableau', famille: c.cfg.famille, nombre: c.cfg.nombre, u: c.cfg.u, vers: c.vers, etape: 'fin' })}<b>${ecrire(lire(c.rep))}\u00a0${esc(c.vers)}</b>`, dit: (c, v) => (v.nombre ? `${esc(v.nombre)}${v.u ? `\u00a0${esc(v.u)}` : ''}` : 'tableau incomplet'),
    // L'élève a écrit lui-même la mesure donnée, puis placé l'unique virgule : on vérifie dans l'ordre de la méthode.
    verifier(P, c, v) {
      const { nombre, u, famille } = c.cfg, F = FAMILLES[famille], ch = v.chiffres || {}, cols = Object.keys(ch).map(Number).sort((a, b) => a - b);
      const A = placer(famille, nombre, u), ud = A.find((a) => a.col === (F.u.indexOf(u) + 1) * F.pas - 1)?.c ?? '0';
      const nomCol = (k) => F.u[Math.floor(k / F.pas)] || '';
      if (!cols.length) return vide(`Écris d’abord ${nombre} ${u} dans le tableau : le chiffre des unités (${ud}) dans la colonne des ${u}, un chiffre par colonne.`);
      if (A.some((a) => ch[a.col] !== a.c)) {
        // le nombre est-il écrit, mais décalé ?
        for (const k of [-3, -2, -1, 1, 2, 3].map((x) => x * F.pas)) if (A.every((a) => ch[a.col + k] === a.c)) return faux(`Ton nombre est décalé : le chiffre des unités de ${nombre} ${u} (${ud}) va dans la colonne des ${u}, pas dans celle des ${nomCol((F.u.indexOf(u) + 1) * F.pas - 1 + k)}.`, 'piege');
        return faux(`Écris exactement ${nombre} ${u} : le chiffre des unités (${ud}) dans la colonne des ${u}, puis les autres chiffres dans les colonnes voisines, un par colonne.`, 'piege');
      }
      const enTrop = cols.filter((k) => !A.some((a) => a.col === k) && ch[k] !== '0');
      if (enTrop.length) return faux(`Il y a un chiffre en trop (${ch[enTrop[0]]}, colonne des ${nomCol(enTrop[0])}) : on complète seulement avec des 0.`, 'piege');
      if (v.virgule === null) return vide(`Le nombre est bien écrit. Fais maintenant glisser la virgule juste après la colonne des ${c.vers}.`);
      if (!v.u) return faux('La virgule se place juste après la colonne d’une unité (à droite de ses deux cases).', 'piege');
      if (v.u !== c.vers) return v.u === u ? faux(`Ta virgule est après la colonne des ${u}, comme dans la mesure de départ. Pour écrire la mesure en ${c.vers}, fais-la glisser juste après la colonne des ${c.vers}.`, 'piege') : faux(`La virgule doit être juste après la colonne des ${c.vers} (l’unité demandée), pas des ${v.u}.`, 'piege');
      const lo = Math.min(cols[0], v.virgule), hi = Math.max(cols.at(-1), v.virgule), manque = [];
      for (let k = lo; k <= hi; k++) if (ch[k] === undefined) manque.push(k);
      if (manque.length) return faux(manque.includes(v.virgule) && v.virgule < cols[0] ? `Il manque des 0 : la colonne des ${c.vers}, juste avant la virgule, ne peut pas rester vide (écris 0), ni les colonnes vides après la virgule.` : `Il manque des 0 : écris un 0 dans chaque colonne vide${v.virgule > cols.at(-1) ? ` jusqu’à la colonne des ${c.vers}` : ''}.`, 'piege');
      if (egal(lire(v.nombre), lire(c.rep))) return bon();
      return faux('Vérifie : chaque chiffre de la mesure de départ reste dans sa colonne ; on ajoute seulement des 0 et on place la virgule.');
    },
  },
  /** c.rep : longueur en mm (construire une baguette) */
  regle: {
    html, fin: '</div>', monter: monter(monterRegle), lire: lireM,
    texte: (c) => (c.cfg.base ? `<b>${cmT(c.rep)} cm</b>` : fig({ t: 'regle', cm: c.cfg.cm, objet: { type: 'barre', depart: 0, mm: c.rep }, lire: true })), dit: (c, v) => `${cmT(v.mm)}\u00a0cm`,
    verifier(P, c, v) {
      if (v.mm === (c.cfg.mm0 ?? 10)) return vide('Fais glisser le bout de la baguette.');
      if (v.mm === c.rep) return bon();
      const B = (c.cfg.base || []).reduce((s, x) => s + x, 0);
      if (B) { // ligne brisée : la baguette prolonge les segments déjà posés
        if (v.mm === c.total) return faux(`Ta baguette mesure ${cmT(v.mm)} cm : c’est la longueur de toute la ligne. Le segment 3 ne mesure que ce qui manque.`, 'piege');
        if (v.total === c.rep) return faux(`Ta ligne s’arrête à la graduation ${cmT(v.total)} : le segment 3 part du bout du segment 2 (graduation ${cmT(B)}), il doit s’arrêter à ${cmT(c.total)}.`, 'piege');
        return faux(`Ta ligne mesure ${cmT(v.total)} cm en tout : elle doit mesurer ${cmT(c.total)} cm. Vérifie ton calcul du segment 3.`);
      }
      if (Math.abs(v.mm - c.rep) % 10 === 0 && Math.abs(v.mm - c.rep) <= 20) return faux(`Ta baguette mesure ${cmT(v.mm)} cm : les centimètres ne sont pas bons. Chaque nombre de la règle compte 1 cm.`, 'piege');
      if (Math.floor(v.mm / 10) === Math.floor(c.rep / 10)) return faux(`Les centimètres sont bons ; compte les millimètres (les petits traits) après le ${Math.floor(c.rep / 10)}.`, 'piege');
      if (v.mm * 10 === c.rep || v.mm === c.rep * 10) return faux('Attention aux unités : 1 cm = 10 mm.', 'piege');
      return faux(`Ta baguette mesure ${cmT(v.mm)} cm. Convertis la longueur demandée en millimètres, puis compte.`);
    },
  },
  /** Deux repères à poser sur les bouts d'un objet : c.rep { a, b } (mm) */
  reperes: {
    html, fin: '</div>', monter: monter(monterRegle), lire: lireM,
    texte: (c) => fig({ t: 'regle', cm: c.cfg.cm, objet: { type: c.cfg.objet, depart: c.cfg.depart, mm: c.cfg.mm }, lire: true }), dit: (c, v) => `repères à ${cmT(v.a)} cm et ${cmT(v.b)} cm`,
    verifier(P, c, v) {
      if (v.a === Math.min(c.cfg.a0, c.cfg.b0) && v.b === Math.max(c.cfg.a0, c.cfg.b0)) return vide('Fais glisser les deux repères rouges sur les deux bouts de l’objet.');
      const okA = v.a === c.rep.a, okB = v.b === c.rep.b;
      if (okA && okB) return bon();
      if (v.a === 0 && !okA) return faux('Ton repère de gauche est sur le 0 : l’objet ne commence pas au 0. Place le repère exactement au début de l’objet.', 'piege');
      if (!okA && Math.abs(v.a - c.rep.a) <= 4) return faux('Presque : le repère de gauche doit être exactement au début de l’objet, au millimètre près.', 'piege');
      if (!okB && Math.abs(v.b - c.rep.b) <= 4) return faux('Presque : le repère de droite doit être exactement au bout de l’objet, au millimètre près.', 'piege');
      return faux(okA ? 'Le repère de gauche est bien placé. Place l’autre au bout de l’objet.' : okB ? 'Le repère de droite est bien placé. Place l’autre au début de l’objet.' : 'Place un repère au début de l’objet et l’autre à son bout.');
    },
  },
  /** Frise des durées : c.rep = durée (s) ; c.cfg { deb, fin } */
  frise: {
    html, fin: '</div>', monter: monter(monterFrise), lire: lireM,
    texte: (c) => { const { deb, fin } = c.cfg, p = Math.ceil(deb / 3600) * 3600, P = [{ v: deb, lab: heureLab(deb) }], S = []; if (p > deb && p < fin) { P.push({ v: p, lab: heureLab(p) }); S.push({ de: 0, a: 1, lab: `+ ${dureeTexte(p - deb, ['min'])}` }); } P.push({ v: fin, lab: heureLab(fin) }); S.push({ de: P.length - 2, a: P.length - 1, lab: `+ ${dureeTexte(fin - P.at(-2).v, fin - P.at(-2).v >= 3600 ? ['h', 'min'] : ['min']).replace(' 0 min', '')}` }); return fig({ t: 'sauts', titre: 'Frise du temps', points: P, sauts: S }); },
    dit: (c, v) => `frise de ${dureeTexte(v.total, ['h', 'min'])}`,
    verifier(P, c, v) {
      if (!v.sauts.length) return vide(`Ajoute des sauts à partir de ${heureLab(c.cfg.deb)} jusqu’à ${heureLab(c.cfg.fin)}.`);
      if (v.total === c.rep) return bon();
      if (v.total > c.rep) return faux(`Ta frise arrive à ${heureLab(c.cfg.deb + v.total)} : elle dépasse ${heureLab(c.cfg.fin)} de ${dureeTexte(v.total - c.rep, v.total - c.rep >= 3600 ? ['h', 'min'] : ['min'])}. Annule le dernier saut et choisis un saut plus petit.`, 'piege');
      return faux(`Ta frise s’arrête à ${heureLab(c.cfg.deb + v.total)} : il manque ${dureeTexte(c.rep - v.total, c.rep - v.total >= 3600 ? ['h', 'min'] : ['min'])} pour arriver à ${heureLab(c.cfg.fin)}. Ajoute des sauts.`, 'piege');
    },
  },
  /** Transvasements : c.cfg { a, b, cible } ; c.mini : nombre minimal d'actions */
  transvaser: {
    html, fin: '</div>', monter: monter(monterTransvaser), lire: lireM,
    texte: (c) => `<b>${c.cfg.cible} L dans l’un des récipients</b> (solution la plus courte : ${c.mini} actions)`, dit: (c, v) => `A : ${v.A} L, B : ${v.B} L`,
    verifier(P, c, v) {
      if (!v.n) return vide('Utilise le robinet : remplis un récipient, verse-le dans l’autre…');
      if (v.A === c.cfg.cible || v.B === c.cfg.cible) return bon(v.n > c.mini ? `Réussi en ${v.n} actions. On peut aussi y arriver en ${c.mini} actions.` : `Réussi en ${v.n} actions : c’est le plus court possible !`);
      return faux(`A contient ${v.A} L et B contient ${v.B} L : tu n’as pas encore ${c.cfg.cible} L. Pense à ce qui reste quand tu verses le grand récipient dans le petit.`, 'piege');
    },
  },
  /** Ranger des étiquettes : c.rep = ordre des indices */
  ranger: {
    html, fin: '</div>', monter: monter(monterRanger), lire: lireM,
    texte: (c) => `<b>${c.rep.map((i) => md(c.cfg.cartes[i])).join(' &lt; ')}</b>`, dit: (c, v) => v.map((i) => (i === null ? '…' : md(c.cfg.cartes[i]))).join(' ; '),
    verifier(P, c, v) {
      if (v.some((i) => i === null)) return vide('Place toutes les étiquettes, une sur chaque place.');
      if (v.every((i, k) => i === c.rep[k])) return bon();
      if (v.every((i, k) => i === c.rep[c.rep.length - 1 - k])) return faux(`Tu as rangé ${c.cfg.droite.replace(/^la /, 'de la ')} ${c.cfg.gauche.replace(/^la /, 'à la ')} : c’est l’ordre inverse.`, 'piege');
      return faux(`Compare dans la même unité : ${c.conv}.`, 'piege');
    },
  },
  /** c.cfg : { objet, g } ; c.rep : g */
  balance: {
    html, fin: '</div>', monter: monter(monterBalance), lire: lireM,
    texte: (c) => fig({ t: 'balance', gauche: [{ objet: c.cfg.objet, g: c.rep }], droite: c.masses, penche: 0 }), dit: (c, v) => `${v.total}\u00a0g`,
    verifier(P, c, v) { if (!v.masses.length) return vide('Pose des masses marquées sur le plateau de droite.'); if (c.cfg.stock && Object.entries(c.cfg.stock).some(([g, k]) => v.masses.filter((x) => x === Number(g)).length > k)) return faux('Tu as utilisé plus de masses que la boîte n’en contient.', 'piege'); if (v.total === c.rep) return bon(); return faux(v.total < c.rep ? 'La balance penche du côté de l’objet : ajoute des masses.' : 'La balance penche du côté des masses : c’est trop lourd, retires-en une.', 'piege'); },
  },
  /** c.cfg : { max, pas, etiquettes, u } ; c.rep : niveau (unité c.cfg.u) */
  recipient: {
    html, fin: '</div>', monter: monter(monterRecipient), lire: lireM,
    texte: (c) => fig({ ...c.cfg, t: 'recipient', niveau: c.rep }), dit: (c, v) => `${v}\u00a0${c.cfg.u}`,
    verifier(P, c, v) {
      if (!v) return vide(c.cfg.libelles ? 'Verse des verres dans la bouteille.' : 'Remplis le récipient.'); if (v === c.rep) return bon();
      if (c.cfg.libelles && v < c.rep) return faux('La bouteille n’est pas encore pleine : verse encore des verres.', 'piege');
      const p = (c.pieges || []).find(([x]) => x === v); if (p) return faux(p[1], 'piege');
      return faux(`Ton récipient contient ${v} ${c.cfg.u}. ${Math.abs(v - c.rep) === c.cfg.pas ? 'Une graduation de trop ou de moins.' : 'Relis la quantité demandée.'}`, Math.abs(v - c.rep) === c.cfg.pas ? 'piege' : 'faux');
    },
  },
  /** Colorier une figure : c.aire (en carreaux, ou en cm² si c.par), c.perimetre (facultatif) ; options : c.par (cm² par carreau), c.demi (aire en demi-carreaux : c.aire2),
   *  c.ref { aire, perimetre, sens: 'plus' | 'moins' } (même aire qu'une figure A, périmètre plus grand ou plus petit), c.rect [L, l] (rectangle aux côtés doublés). */
  aire: {
    html, fin: '</div>', monter: monter(monterGrille), lire: lireM,
    texte: (c) => fig({ t: 'quadrillage', lignes: c.exemple, aire: true, contour: !!c.ref, marge: c.ref ? 1 : 0, px: 24, ...(c.par ? { legende: `1 carreau = ${c.par} cm²` } : {}) }) + `<p class="vnote">${c.rect ? 'Le rectangle aux côtés deux fois plus longs.' : 'Un exemple de figure juste ; d’autres sont justes.'}</p>`,
    dit: (c, v) => { const d = v.filter((k) => k.endsWith('/')).length, p = v.length - d; return `${p} carreau${p > 1 ? 'x' : ''}${d ? ` et ${d} demi-carreau${d > 1 ? 'x' : ''}` : ''}`; },
    verifier(P, c, v) {
      if (!v.length) return vide('Colorie des carreaux du quadrillage.');
      const pl = v.filter((k) => !k.endsWith('/')), dm = v.filter((k) => k.endsWith('/')).map((k) => k.slice(0, -1)), XY = [...pl, ...dm].map((k) => k.split(',').map(Number));
      const W = Math.max(...XY.map((p) => p[0])) + 1, Hh = Math.max(...XY.map((p) => p[1])) + 1, S2 = new Set(XY.map(([x, y]) => `${x},${y}`)), M = mesures(new Set(pl));
      if (!saine(S2, W, Hh)) return faux('Ta figure doit être d’un seul morceau, sans trou : chaque carreau touche un autre carreau par un côté.', 'piege');
      if (c.demi) {
        const a2 = 2 * pl.length + dm.length, A = (n) => ecrire(lire(String(n / 2).replace('.', ',')));
        if (a2 === c.aire2) return bon();
        if (pl.length + dm.length === c.aire2 / 2 && dm.length) return faux(`Tu as compté chaque demi-carreau comme un carreau entier. Un demi-carreau vaut 0,5 cm² : ta figure mesure ${A(a2)} cm².`, 'piege');
        return faux(`Ta figure mesure ${A(a2)} cm² (${pl.length} carreau${pl.length > 1 ? 'x' : ''}${dm.length ? ` et ${dm.length} demi-carreau${dm.length > 1 ? 'x' : ''}` : ''}), pas ${A(c.aire2)} cm².${c.aire2 % 2 && !(dm.length % 2) ? ' Pour obtenir « virgule 5 », il faut un nombre impair de demi-carreaux.' : ''}`, 'piege');
      }
      if (dm.length) return faux('Colorie des carreaux entiers.', 'piege');
      if (c.par) { if (M.aire * c.par === c.aire) return bon(); if (M.aire === c.aire) return faux(`Tu as colorié ${M.aire} carreaux, mais chaque carreau vaut ${c.par} cm² : ta figure mesure ${M.aire * c.par} cm². Il faut ${c.aire} : ${c.par} = ${c.aire / c.par} carreaux.`, 'piege'); return faux(`Ta figure a ${M.aire} carreau${M.aire > 1 ? 'x' : ''} : son aire est ${M.aire} × ${c.par} = ${M.aire * c.par} cm², pas ${c.aire} cm².`, 'piege'); }
      if (c.rect) {
        const [L, l] = c.rect, w = W - Math.min(...XY.map((p) => p[0])), h = Hh - Math.min(...XY.map((p) => p[1]));
        if (w * h !== M.aire) return faux('Colorie un rectangle : une figure sans encoche.', 'piege');
        const dims = [Math.max(w, h), Math.min(w, h)], eq = (a, b) => (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0]);
        if (eq(dims, [2 * L, 2 * l])) return bon();
        if (eq(dims, [L, l])) return faux('Tu as colorié le même rectangle. Ses deux côtés doivent être deux fois plus longs.', 'piege');
        if (eq(dims, [2 * L, l]) || eq(dims, [L, 2 * l])) return faux(`Tu n’as doublé qu’un côté (${dims[0]} cm × ${dims[1]} cm). Les deux côtés doivent être deux fois plus longs : ${2 * L} cm et ${2 * l} cm.`, 'piege');
        if (M.aire === 2 * L * l) return faux(`Ton rectangle a une aire deux fois plus grande, mais ses côtés (${dims[0]} cm et ${dims[1]} cm) ne sont pas deux fois plus longs : il faut ${2 * L} cm et ${2 * l} cm.`, 'piege');
        return faux(`Ton rectangle mesure ${dims[0]} cm sur ${dims[1]} cm. Il faut ${2 * L} cm sur ${2 * l} cm.`, 'piege');
      }
      if (M.aire !== c.aire) return faux(`Ta figure a ${M.aire} carreaux : son aire est ${M.aire} cm², pas ${c.aire} cm².`, 'piege');
      if (c.ref) { const { perimetre: p, sens } = c.ref; if (sens === 'plus' ? M.perimetre > p : M.perimetre < p) return bon(`Même aire (${M.aire} cm²), et un périmètre de ${M.perimetre} cm.`); return faux(`L’aire est la même, mais le périmètre de ta figure est ${M.perimetre} cm ; celui de A est ${p} cm. Il le faut plus ${sens === 'plus' ? 'grand : allonge ta figure' : 'petit : rends ta figure plus ramassée'}.`, 'piege'); }
      if (c.perimetre && M.perimetre !== c.perimetre) return faux(`L’aire est bonne (${M.aire} cm²), mais le périmètre de ta figure est ${M.perimetre} cm, pas ${c.perimetre} cm. ${M.perimetre > c.perimetre ? 'Rends ta figure plus ramassée.' : 'Allonge ta figure.'}`, 'piege');
      return bon();
    },
  },
  /** Enlever un carreau sans changer le périmètre : c.cfg.depart (carreaux de la figure), c.perimetre */
  enlever: {
    html, fin: '</div>', monter: monter(monterGrille), lire: lireM,
    texte: (c) => fig({ t: 'quadrillage', cases: c.exemple, aire: true, contour: true, marge: 0, px: 24 }) + '<p class="vnote">Un carreau de coin a été enlevé ; d’autres choix sont justes.</p>', dit: (c, v) => `${c.cfg.depart.length - v.length} carreau(x) enlevé(s)`,
    verifier(P, c, v) {
      const D0 = new Set(c.cfg.depart), V = new Set(v), ajout = v.filter((k) => !D0.has(k)).length, enl = c.cfg.depart.filter((k) => !V.has(k)).length;
      if (ajout) return faux('N’ajoute pas de carreau : touche un carreau de la figure pour l’enlever.', 'piege');
      if (!enl) return vide('Touche le carreau que tu veux enlever.');
      if (enl > 1) return faux(`Tu as enlevé ${enl} carreaux : il faut n’en enlever qu’un seul.`, 'piege');
      const XY = v.map((k) => k.split(',').map(Number)), mx = Math.min(...XY.map((p) => p[0])), my = Math.min(...XY.map((p) => p[1])), S2 = new Set(XY.map(([x, y]) => `${x - mx},${y - my}`));
      if (!saine(S2, Math.max(...XY.map((p) => p[0])) - mx + 1, Math.max(...XY.map((p) => p[1])) - my + 1)) return faux('La figure doit rester d’un seul morceau, sans trou.', 'piege');
      const p = mesures(V).perimetre; if (p === c.perimetre) return bon();
      return faux(`Le périmètre est maintenant ${p} cm au lieu de ${c.perimetre} cm. ${p > c.perimetre ? 'Ce carreau avait trop de voisins : en l’enlevant, tu crées de nouveaux côtés.' : 'Ce carreau avait trop de côtés sur le bord.'} Cherche un carreau de coin, qui touche 2 carreaux.`, 'piege');
    },
  },
  /** Repasser sur le contour : c.cfg.lignes */
  contour: {
    html, fin: '</div>', monter: monter(monterGrille), lire: lireM,
    texte: (c) => fig({ t: 'quadrillage', lignes: c.cfg.lignes, contour: true, marge: 1, px: 24 }), dit: (c, v) => `${v.length} côté${v.length > 1 ? 's' : ''} repassé${v.length > 1 ? 's' : ''}`,
    verifier(P, c, v) {
      if (!v.length) return vide('Repasse sur les côtés du contour.');
      const B = new Set(cotesContour(c.cfg.lignes)), hors = v.filter((k) => !B.has(k)).length, manque = [...B].filter((k) => !v.includes(k)).length;
      if (hors) return faux(`${hors} trait${hors > 1 ? 's ne sont' : ' n’est'} pas sur le contour : on ne repasse que les côtés du bord de la figure.`, 'piege');
      if (manque) return faux(`Il manque ${manque} côté${manque > 1 ? 's' : ''} du contour. N’oublie pas les décrochements.`, 'piege');
      return bon();
    },
  },
};
void nomValeur; void estBillet; void casesDe;
