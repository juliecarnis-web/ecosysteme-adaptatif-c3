// Les leçons du mardi, une par semaine (rédigées pour l'appli, à valider). HTML simple : <b>, <i>, <br>.
import { deepTypo } from '../lib.js';
import { SEMAINES } from '../semaines/index.js';
const T = (s) => `<span class="ter">${s}</span>`;
const fleche = (rows) => `<table class="dtab"><tbody>${rows.map(([a, b]) => `<tr><td>${a}</td><td aria-hidden="true">→</td><td>${b}</td></tr>`).join('')}</tbody></table>`;

const CONTENT = {
  '01': {
    retiens: {
      points: [
        `Dans un groupe nominal, le nom prend la marque du nombre annoncé par le déterminant : <i>une ampoule, des ampoule${T('s')}</i>.`,
        `Le plus souvent, un nom au pluriel se termine par <b>s</b> : <i>un visiteur, deux visiteur${T('s')}</i>.`,
        `Un nom qui finit déjà par <b>s</b>, <b>x</b> ou <b>z</b> ne change pas : <i>un pays, des pays ; un prix, des prix ; un nez, des nez</i>.`,
      ],
      idea: `Je regarde le déterminant : combien y en a-t-il ? Plus d'un → j'écris la marque du pluriel, même si je ne l'entends pas.`,
      traps: [
        `« Plusieurs », « quelques », « deux », « des milliers de » annoncent aussi un pluriel.`,
        `« Chaque » est toujours suivi du singulier : <i>chaque soir, chaque nuit</i>.`,
        `Le s du pluriel ne s'entend pas : je dois y penser en écrivant.`,
      ],
      viz: [{ t: 'html', html: fleche([[`une ampoule`, `des ampoule${T('s')}`], [`le visiteur`, `plusieurs visiteur${T('s')}`], ['un pays', 'des pays']]) }],
    },
    procedure: [
      { title: 'Je repère le nom', text: `Je cherche le nom et le petit mot qui l'accompagne.<br><i>plusieurs <b>tonne…</b></i>` },
      { title: 'Je lis le déterminant', text: `Il me dit s'il y en a un seul ou plusieurs.<br>• un, une, le, la, ce, chaque → <b>singulier</b><br>• des, les, ces, deux, plusieurs, quelques → <b>pluriel</b>` },
      { title: "Je choisis la fin du nom", text: `Au pluriel, j'ajoute <b>s</b>. Si le nom finit déjà par s, x ou z, je ne change rien.<br><i>une tonne → plusieurs tonne${T('s')} · un pays → plusieurs pays</i>` },
      { title: 'Je relis tout le groupe', text: `Je vérifie que le déterminant et le nom vont ensemble.<br><i>plusieurs tonne${T('s')} de fer</i> ✓` },
    ],
  },
  '02': {
    retiens: {
      points: [
        `<b>a</b> (sans accent) est le verbe <b>avoir</b>. Je peux le remplacer par <b>avait</b> : <i>Chaque spectateur a une place → avait une place</i>.`,
        `<b>à</b> (avec un accent grave) est une <b>préposition</b> : un petit mot qui ne change jamais. Je ne peux pas dire « avait » : <i>Il vit à Nîmes</i>.`,
      ],
      idea: `J'essaie « avait ». Ça marche → <b>a</b>. Ça ne marche pas → <b>à</b>.`,
      traps: [`Les deux peuvent être dans la même phrase : <i>Il <b>a</b> du mal <b>à</b> ouvrir la porte.</i>`, `Devant un infinitif, c'est souvent <b>à</b> : <i>un livre à lire</i>.`, `Avec « tu », le verbe avoir s'écrit <b>as</b> : <i>tu as froid</i>.`],
      viz: [{ t: 'html', html: fleche([['a', 'avait → verbe avoir'], ['à', '« avait » est impossible → préposition']]) }],
    },
    procedure: [
      { title: 'Je lis toute la phrase', text: `Le son est le même : seul le sens m'aide.<br><i>Le public … applaudi.</i>` },
      { title: "J'essaie « avait »", text: `<i>Le public avait applaudi.</i> ✓ La phrase a un sens.<br><i>Il habite avait Nîmes.</i> ✗ La phrase n'a plus de sens.` },
      { title: "J'écris a ou à", text: `« Avait » marche → <b>a</b> : <i>Le public a applaudi.</i><br>« Avait » ne marche pas → <b>à</b> : <i>Il habite à Nîmes.</i>` },
      { title: 'Je relis', text: `Je vérifie chaque « a » de mon texte, un par un.` },
    ],
  },
  '03': {
    retiens: {
      points: [
        `<b>est</b> est le verbe <b>être</b>. Je peux le remplacer par <b>était</b> : <i>La cathédrale est ouverte → était ouverte</i>.`,
        `<b>et</b> relie deux mots ou deux groupes de mots. Je peux le remplacer par <b>et puis</b> : <i>le roi et la reine → le roi et puis la reine</i>.`,
      ],
      idea: `J'essaie « était ». Ça marche → <b>est</b>. J'essaie « et puis ». Ça marche → <b>et</b>.`,
      traps: [`Les deux peuvent être dans la même phrase : <i>Le ciel <b>est</b> gris <b>et</b> il pleut.</i>`, `Devant un participe passé, je fais quand même le test : <i>il <b>est</b> venu (était venu)</i>, mais <i>fatigué <b>et</b> déçu (et puis déçu)</i>.`, `Avec « tu », le verbe être s'écrit <b>es</b> : <i>tu es grand</i>.`],
      viz: [{ t: 'html', html: fleche([['est', 'était → verbe être'], ['et', 'et puis → je relie']]) }],
    },
    procedure: [
      { title: 'Je lis toute la phrase', text: `<i>La tour … haute … étroite.</i>` },
      { title: "J'essaie « était »", text: `<i>La tour était haute.</i> ✓ C'est le verbe être.` },
      { title: "J'essaie « et puis »", text: `<i>haute et puis étroite</i> ✓ Le mot relie deux adjectifs.` },
      { title: "J'écris et je relis", text: `<i>La tour <b>est</b> haute <b>et</b> étroite.</i>` },
    ],
  },
  '04': {
    retiens: {
      points: [
        `Entre deux voyelles, <b>ss</b> se dit [s] : <i>un chasseur, un dessin</i>.`,
        `Entre deux voyelles, un seul <b>s</b> se dit [z] : <i>un bison, réaliser</i>.`,
        `Au début d'un mot, ou à côté d'une consonne, un seul <b>s</b> suffit pour dire [s] : <i>un signe, un artiste, danser</i>.`,
      ],
      idea: `Je regarde les deux lettres voisines. Une voyelle de chaque côté et j'entends [s] → <b>ss</b>.`,
      traps: [`Un oubli peut changer le mot : <i>un poisson, un poison ; un coussin, un cousin</i>.`, `Quelques mots formés avec un préfixe gardent un seul s : <i>un parasol, un tournesol</i>.`, `Le son [s] peut aussi s'écrire avec un c ou un ç : <i>une place, un garçon</i>.`],
      viz: [{ t: 'html', html: fleche([['cha<b>ss</b>eur', '[s] entre deux voyelles'], ['bi<b>s</b>on', '[z] entre deux voyelles'], ['arti<b>s</b>te', '[s] devant une consonne']]) }],
    },
    procedure: [
      { title: 'Je dis le mot', text: `J'écoute : est-ce que j'entends [s] ou [z] ?<br><i>un cha…eur</i> → j'entends [s].` },
      { title: 'Je regarde les voisines', text: `Y a-t-il une voyelle de chaque côté ?<br><i>ch<b>a</b> … <b>e</b>ur</i> → oui, a et e.` },
      { title: "J'écris s ou ss", text: `[s] entre deux voyelles → <b>ss</b> : <i>chasseur</i>. [z] → <b>s</b> : <i>bison</i>. À côté d'une consonne → <b>s</b> : <i>artiste</i>.` },
      { title: 'Je relis à voix haute', text: `Je lis exactement ce que j'ai écrit. « Chaseur » se lirait [chazeur] : je corrige.` },
    ],
  },
  '05': {
    retiens: {
      points: [
        `Dans un groupe nominal, le déterminant et l'adjectif s'accordent avec le <b>nom</b>.`,
        `Ils prennent son <b>genre</b> (masculin ou féminin) et son <b>nombre</b> (singulier ou pluriel).`,
        `Souvent, l'adjectif prend <b>e</b> au féminin et <b>s</b> au pluriel : <i>un vent violent, une pluie violent${T('e')}, des pluies violent${T('es')}</i>.`,
      ],
      idea: `Je cherche le nom : c'est lui le chef du groupe. Tous les autres mots l'imitent.`,
      traps: [`L'adjectif peut être avant le nom : <i>une <b>longue</b> marche</i>.`, `Un autre nom peut se glisser entre les deux : <i>un bouquet de roses <b>fané</b></i> (c'est le bouquet qui est fané).`, `Certains noms finissent par s au singulier : <i>un printemps fleuri</i>, sans s à fleuri.`],
      viz: [{ t: 'html', html: fleche([['un vent', 'froid'], ['une pluie', `froid${T('e')}`], ['des vents', `froid${T('s')}`], ['des pluies', `froid${T('es')}`]]) }],
    },
    procedure: [
      { title: "Je repère l'adjectif", text: `<i>les <b>dernier…</b> concertos</i>` },
      { title: 'Je cherche le nom', text: `Qu'est-ce qui est « dernier » ? <i>les concertos</i>.` },
      { title: 'Je trouve le genre et le nombre', text: `<i>un concerto, les concertos</i> → masculin pluriel.` },
      { title: "J'accorde et je relis", text: `<i>les dernier${T('s')} concertos</i>. Je relis tout le groupe : déterminant, adjectif, nom.` },
    ],
  },
  '06': {
    retiens: {
      points: [
        `Au pluriel, le <b>nom</b> et l'<b>adjectif</b> prennent un <b>${T('s')}</b> : <i>des image${T('s')} étrange${T('s')}</i>. (Certains prennent un x : je les verrai plus tard.)`,
        `Au pluriel, le <b>verbe</b> se termine par <b>${T('nt')}</b> avec ils ou elles : <i>les peintres dessine${T('nt')}</i>.`,
        `À l'oral, on n'entend souvent ni le s ni le nt : il faut réfléchir à la nature du mot.`,
      ],
      idea: `Je peux dire « ils » devant ? C'est un verbe → <b>nt</b>. Je peux dire « des » devant ? C'est un nom → <b>s</b>.`,
      traps: [`Un même mot peut être un nom ou un verbe : <i>les <b>portes</b> (nom), ils <b>portent</b> (verbe)</i>.`, `Le sujet peut être après le verbe : <i>dans le ciel <b>brillent</b> les étoiles</i>.`, `« Les » n'est pas toujours devant un nom : <i>il les <b>montre</b></i> (il montre : singulier).`],
      viz: [{ t: 'html', html: fleche([['les mots', `nom → ${T('s')}`], ['étranges', `adjectif → ${T('s')}`], ['ils jouent', `verbe → ${T('nt')}`]]) }],
    },
    procedure: [
      { title: 'Je cherche si on parle de plusieurs', text: `<i>Les image… trouble… le public.</i> « Les » annonce un pluriel.` },
      { title: 'Je trouve la nature de chaque mot', text: `<i>des images</i> → « image » est un <b>nom</b>.<br><i>elles troublent</i> → « troubler » est un <b>verbe</b>.` },
      { title: 'Je mets la bonne marque', text: `Nom ou adjectif → <b>s</b>. Verbe → <b>nt</b>.<br><i>Les image${T('s')} trouble${T('nt')} le public.</i>` },
      { title: 'Je relis', text: `Je vérifie : jamais -nt à la fin d'un nom, jamais -s à la fin d'un verbe avec ils ou elles.` },
    ],
  },
  '07': {
    retiens: {
      points: [
        `<b>ou</b> (sans accent) propose un choix. Je peux le remplacer par <b>ou bien</b> : <i>une épée ou une lance → une épée ou bien une lance</i>.`,
        `<b>où</b> (avec un accent grave) indique un <b>lieu</b> ou un <b>moment</b> : <i>la grotte où vit Méduse ; le jour où il est parti</i>.`,
      ],
      idea: `J'essaie « ou bien ». Ça marche → <b>ou</b>. Ça ne marche pas → <b>où</b>.`,
      traps: [`« Où » peut indiquer un moment, pas seulement un lieu : <i>au moment <b>où</b> il arrive</i>.`, `Au début d'une question sur le lieu, c'est <b>où</b> : <i><b>Où</b> vas-tu ?</i>`, `Après « d' » et « par », c'est souvent <b>où</b> : <i>d'<b>où</b> viens-tu ? par <b>où</b> passes-tu ?</i>`],
      viz: [{ t: 'html', html: fleche([['ou', 'ou bien → un choix'], ['où', '« ou bien » est impossible → un lieu, un moment']]) }],
    },
    procedure: [
      { title: 'Je lis toute la phrase', text: `<i>La montagne … il habite est haute.</i>` },
      { title: "J'essaie « ou bien »", text: `<i>La montagne ou bien il habite est haute.</i> ✗ La phrase n'a plus de sens.<br><i>Un dieu ou bien un héros ?</i> ✓` },
      { title: "J'écris ou ou où", text: `« Ou bien » marche → <b>ou</b> : <i>un dieu ou un héros</i>.<br>« Ou bien » ne marche pas → <b>où</b> : <i>la montagne où il habite</i>.` },
      { title: 'Je relis', text: `Avec « où », je vérifie que je parle d'un lieu ou d'un moment.` },
    ],
  },
  '08': {
    retiens: {
      points: [
        `Devant <b>e, i, y</b>, le son [g] s'écrit <b>gu</b> : <i>une guitare, elle guette, longue</i>.`,
        `Devant <b>a, o, u</b>, ou devant une <b>consonne</b>, le son [g] s'écrit <b>g</b> : <i>gauche, une gomme, une figure, grand</i>.`,
        `Sans le u, devant e, i ou y, la lettre g se dit [j] : <i>la mythologie, un géant</i>.`,
      ],
      idea: `Je regarde la lettre qui suit. C'est e, i ou y ? J'ajoute un <b>u</b> pour garder le son [g].`,
      traps: [`Les verbes en -guer gardent leur u partout : <i>nous navi<b>gu</b>ons, il navi<b>gu</b>ait</i>.`, `Un nom ou un adjectif de la même famille peut perdre le u : <i>la navi<b>g</b>ation, un travail fati<b>g</b>ant</i>.`, `Dans <i>gigantesque</i>, le premier g se dit [j], le second se dit [g].`],
      viz: [{ t: 'html', html: fleche([['g + a, o, u, consonne', '[g] : gauche, gomme, grand'], ['gu + e, i, y', '[g] : guetter, guide'], ['g + e, i, y', '[j] : géant, magie']]) }],
    },
    procedure: [
      { title: 'Je dis le mot', text: `J'entends le son [g], comme dans « gomme ».<br><i>le vent …ide la femme</i>` },
      { title: 'Je regarde la lettre qui suit', text: `Après le son [g], il y a un <b>i</b>.` },
      { title: "J'écris g ou gu", text: `Devant e, i, y → <b>gu</b> : <i>il guide</i>. Devant a, o, u ou une consonne → <b>g</b> : <i>il regarde</i>.` },
      { title: 'Je relis à voix haute', text: `Je lis exactement ce que j'ai écrit. « Il gide » se lirait [jide] : je corrige.` },
    ],
  },
  '09': {
    retiens: {
      points: [
        `Devant <b>e, i, y</b>, la lettre <b>g</b> se dit [j] : <i>le danger, la région, la gymnastique</i>.`,
        `Devant <b>a, o, u</b>, j'écris <b>ge</b> pour garder le son [j] : <i>une vue plongeante, un villageois</i>.`,
        `Les verbes en <b>-ger</b> gardent un e devant a et o : <i>nous man<b>ge</b>ons, il proté<b>ge</b>ait</i>.`,
      ],
      idea: `J'entends [j] et la lettre qui suit est a, o ou u ? J'ajoute un <b>e</b>.`,
      traps: [`Pas de e en trop devant i : <i>nous man<b>gi</b>ons, sur<b>gi</b>r</i>.`, `Le son [j] s'écrit aussi avec un <b>j</b> : <i>un don<b>j</b>on, un <b>j</b>our</i>. Il faut apprendre ces mots.`, `Sans le e, le son change : « un pigon » se lirait [pigon].`],
      viz: [{ t: 'html', html: fleche([['g + e, i, y', '[j] : danger, région'], ['ge + a, o, u', '[j] : plongeante, donc un e'], ['g + a, o, u', '[g] : gauche, gomme']]) }],
    },
    procedure: [
      { title: 'Je dis le mot', text: `J'entends le son [j], comme dans « girafe ».<br><i>une vue plon…ante</i>` },
      { title: 'Je regarde la lettre qui suit', text: `Après le son [j], il y a un <b>a</b>.` },
      { title: "J'écris g ou ge", text: `Devant a, o, u → <b>ge</b> : <i>plongeante</i>. Devant e, i, y → <b>g</b> : <i>surgir</i>.` },
      { title: 'Je relis à voix haute', text: `« Plongante » se lirait avec le son [g] de « gant » : je corrige.` },
    ],
  },
  '10': {
    retiens: {
      points: [
        `<b>sont</b> est le verbe <b>être</b> avec ils ou elles. Je peux le remplacer par <b>étaient</b> : <i>les couleurs sont chaudes → étaient chaudes</i>.`,
        `<b>son</b> est un déterminant : il dit à qui c'est. Je peux le remplacer par <b>mon</b> : <i>son atelier → mon atelier</i>.`,
      ],
      idea: `J'essaie « étaient ». Ça marche → <b>sont</b>. J'essaie « mon ». Ça marche → <b>son</b>.`,
      traps: [`Devant une voyelle, on dit « son » même au féminin : <i><b>son</b> œuvre, <b>son</b> imagination</i>.`, `Les deux peuvent être dans la même phrase : <i>les murs de <b>son</b> atelier <b>sont</b> blancs</i>.`, `Il existe aussi le nom « un <b>son</b> », ce que l'on entend : <i>le son du violon</i>.`],
      viz: [{ t: 'html', html: fleche([['sont', 'étaient → verbe être'], ['son', 'mon → à qui est-ce ?']]) }],
    },
    procedure: [
      { title: 'Je lis toute la phrase', text: `<i>Les lignes de … tableau … noires.</i>` },
      { title: "J'essaie « étaient »", text: `<i>Les lignes … étaient noires.</i> ✓ C'est le verbe être : <b>sont</b>.` },
      { title: "J'essaie « mon »", text: `<i>Les lignes de mon tableau.</i> ✓ C'est le déterminant : <b>son</b>.` },
      { title: "J'écris et je relis", text: `<i>Les lignes de <b>son</b> tableau <b>sont</b> noires.</i>` },
    ],
  },
  '11': {
    retiens: {
      points: [
        `<b>ont</b> est le verbe <b>avoir</b> avec ils ou elles. Je peux le remplacer par <b>avaient</b> : <i>les musiciens ont chaud → avaient chaud</i>.`,
        `<b>on</b> est un pronom sujet. Je peux le remplacer par <b>il</b> : <i>on entend un piano → il entend un piano</i>.`,
      ],
      idea: `J'essaie « avaient ». Ça marche → <b>ont</b>. J'essaie « il ». Ça marche → <b>on</b>.`,
      traps: [`Avec « on », le verbe est toujours au singulier : <i>on chant<b>e</b></i>, même si on est plusieurs.`, `Les deux peuvent être dans la même phrase : <i>quand ils <b>ont</b> fini, <b>on</b> applaudit</i>.`, `Le sujet de « ont » peut être loin ou après : <i>combien <b>ont</b>-ils de disques ?</i>`],
      viz: [{ t: 'html', html: fleche([['ont', 'avaient → verbe avoir'], ['on', 'il → pronom sujet']]) }],
    },
    procedure: [
      { title: 'Je lis toute la phrase', text: `<i>Quand les musiciens … fini, … applaudit.</i>` },
      { title: "J'essaie « avaient »", text: `<i>Quand les musiciens avaient fini…</i> ✓ C'est le verbe avoir : <b>ont</b>.` },
      { title: "J'essaie « il »", text: `<i>… il applaudit.</i> ✓ C'est le pronom sujet : <b>on</b>.` },
      { title: "J'écris et je relis", text: `<i>Quand les musiciens <b>ont</b> fini, <b>on</b> applaudit.</i>` },
    ],
  },
  '12': {
    retiens: {
      points: [
        `Devant <b>e, i, y</b>, la lettre <b>c</b> se dit [s] : <i>une citadelle, le centre, un cygne</i>.`,
        `Devant <b>a, o, u</b>, j'ajoute une <b>cédille</b> pour garder le son [s] : <i>une façade, un garçon, un aperçu</i>.`,
        `Sans cédille, devant a, o, u, la lettre c se dit [k] : <i>un canal, une école</i>.`,
      ],
      idea: `J'entends [s] et la lettre qui suit est a, o ou u ? J'ajoute une <b>cédille</b>.`,
      traps: [`Jamais de cédille devant e, i ou y : <i>mer<b>ci</b>, per<b>cé</b></i>.`, `Les verbes en -cer et en -cevoir changent selon la lettre qui suit : <i>nous lan<b>ç</b>ons, vous lan<b>c</b>ez ; il re<b>ç</b>oit, nous re<b>c</b>evons</i>.`, `Le son [s] s'écrit aussi avec s ou ss : <i>un fossé, une personne</i>.`],
      viz: [{ t: 'html', html: fleche([['c + e, i, y', '[s] : citadelle, centre'], ['ç + a, o, u', '[s] : façade, garçon, conçu'], ['c + a, o, u', '[k] : canal, école']]) }],
    },
    procedure: [
      { title: 'Je dis le mot', text: `J'entends le son [s].<br><i>une fa…ade</i>` },
      { title: 'Je regarde la lettre qui suit', text: `Après le son [s], il y a un <b>a</b>.` },
      { title: "J'écris c ou ç", text: `Devant a, o, u → <b>ç</b> : <i>une façade</i>. Devant e, i, y → <b>c</b> : <i>une citadelle</i>.` },
      { title: 'Je relis à voix haute', text: `Je lis exactement ce que j'ai écrit. « Facade » se lirait [fakade] : je corrige.` },
    ],
  },
  '13': {
    retiens: {
      points: [
        `Les noms en <b>-eau</b> et en <b>-au</b> prennent un <b>${T('x')}</b> au pluriel : <i>un oiseau, des oiseau${T('x')} ; un joyau, des joyau${T('x')}</i>.`,
        `Les noms en <b>-al</b> font leur pluriel en <b>${T('aux')}</b> : <i>un animal, des anim${T('aux')}</i>.`,
        `Quelques noms en -al prennent un <b>s</b> : <i>des bals, des carnavals, des festivals, des récitals, des régals, des chacals</i>.`,
      ],
      idea: `Je pense au singulier : si j'entends « al », le pluriel s'écrit <b>-aux</b>, sans e.`,
      traps: [`Pas de e dans les pluriels en -al : <i>un cheval, des chev<b>aux</b></i>.`, `Travail et vitrail font aussi -aux : <i>des trav<b>aux</b>, des vitr<b>aux</b></i>.`, `Le nom « un landau » est une exception : <i>des landau<b>s</b></i>.`],
      viz: [{ t: 'html', html: fleche([['un oiseau', `des oiseau${T('x')}`], ['un joyau', `des joyau${T('x')}`], ['un animal', `des anim${T('aux')}`], ['un bal', `des bal${T('s')}`]]) }],
    },
    procedure: [
      { title: 'Je repère un nom au pluriel', text: `<i>des <b>chev…</b></i> : « des » annonce un pluriel.` },
      { title: 'Je cherche le singulier', text: `Je dis « un… » : <i>un cheval</i>. Il se termine par <b>-al</b>.` },
      { title: 'Je choisis la fin du mot', text: `-eau, -au → j'ajoute <b>x</b>. -al → <b>-aux</b>. Exceptions : bal, carnaval, festival… → <b>s</b>.` },
      { title: 'Je relis', text: `<i>des chev${T('aux')}</i> : pas de e, car le singulier n'a pas de « eau ».` },
    ],
  },
  '14': {
    retiens: {
      points: [
        `Les noms en <b>-eu</b> prennent un <b>${T('x')}</b> au pluriel : <i>un lieu, des lieu${T('x')}</i>. Exceptions : <i>des pneu${T('s')}, des bleu${T('s')}</i>.`,
        `Les noms en <b>-ou</b> prennent un <b>${T('s')}</b> : <i>un trou, des trou${T('s')}</i>.`,
        `Sept noms en -ou prennent un <b>${T('x')}</b> : <i>bijou, caillou, chou, genou, hibou, joujou, pou</i>.`,
      ],
      idea: `-eu → <b>x</b>. -ou → <b>s</b>, sauf les sept noms que j'apprends par cœur.`,
      traps: [`« Le ciel » a deux pluriels : <i>les cieux</i>, et <i>les ciels</i> d'un tableau.`, `« Un œil » fait <i>des yeux</i>.`, `Au singulier, pas de x : <i>un lieu, un caillou</i>.`],
      viz: [{ t: 'html', html: fleche([['un lieu', `des lieu${T('x')}`], ['un pneu', `des pneu${T('s')}`], ['un trou', `des trou${T('s')}`], ['un caillou', `des caillou${T('x')}`]]) }],
    },
    procedure: [
      { title: 'Je repère un nom au pluriel', text: `<i>des <b>caillou…</b></i> : « des » annonce un pluriel.` },
      { title: 'Je regarde la fin du singulier', text: `<i>un caillou</i> se termine par <b>-ou</b>.` },
      { title: 'Je choisis s ou x', text: `-eu → <b>x</b> (sauf pneu, bleu). -ou → <b>s</b>, sauf les sept noms en x. « Caillou » en fait partie : <i>des caillou${T('x')}</i>.` },
      { title: 'Je relis', text: `Je vérifie dans ma tête la liste : bijou, caillou, chou, genou, hibou, joujou, pou.` },
    ],
  },
  '15': {
    retiens: {
      points: [
        `Souvent, j'ajoute un <b>${T('e')}</b> au masculin : <i>un ami, une ami${T('e')}</i>. Parfois, je double la consonne : <i>un magicien, une magicie${T('nne')}</i>.`,
        `D'autres terminaisons changent : <i>sorcier → sorci${T('ère')}, prince → princ${T('esse')}, acteur → ac${T('trice')}, danseur → dans${T('euse')}</i>.`,
        `Parfois, le féminin est un mot différent : <i>un roi, une reine ; un homme, une femme</i>.`,
      ],
      idea: `Je dis « une… » dans ma tête : la fin que j'entends m'aide à écrire.`,
      traps: [`Un nom en -teur peut faire <b>-trice</b> (<i>séductrice</i>) ou <b>-teuse</b> (<i>chanteuse</i>).`, `Certains noms ne changent pas : <i>un élève, une élève</i>.`, `« Une victime » est toujours féminin, même pour un garçon.`],
      viz: [{ t: 'html', html: fleche([['un sorcier', `une sorci${T('ère')}`], ['un magicien', `une magicie${T('nne')}`], ['un prince', `une princ${T('esse')}`], ['un séducteur', `une séduc${T('trice')}`]]) }],
    },
    procedure: [
      { title: 'Je dis le nom au masculin', text: `<i>un sorcier</i>` },
      { title: 'Je dis « une… »', text: `<i>une sorcière</i> : j'entends « ère » à la fin.` },
      { title: 'Je choisis la terminaison', text: `-er → <b>-ère</b>. -ien, -ion → je double le n. -eur → <b>-euse</b> ou <b>-trice</b>. Sinon, j'ajoute <b>e</b>.` },
      { title: 'Je relis', text: `Je vérifie que le déterminant va avec le nom : <i><b>la</b> sorcière</i>.` },
    ],
  },
  '16': {
    retiens: {
      points: [
        `Le plus souvent, l'adjectif prend un <b>${T('s')}</b> au pluriel : <i>une allée géométrique, des allées géométrique${T('s')}</i>.`,
        `Les adjectifs en <b>-eau</b> prennent un <b>${T('x')}</b> ; au masculin, <b>-al</b> devient <b>${T('aux')}</b> : <i>de beau${T('x')} palais roy${T('aux')}</i>.`,
        `Un adjectif qui finit déjà par <b>s</b> ou <b>x</b> ne change pas : <i>un jardin français, des jardins français</i>.`,
      ],
      idea: `Je cherche le nom : s'il est au pluriel, l'adjectif aussi. Puis je regarde la <b>fin</b> de l'adjectif.`,
      traps: [`Au féminin, -ale prend simplement un s : <i>des fêtes roy<b>ales</b></i>.`, `« Bleu » prend un s : <i>des rubans bleu<b>s</b></i>.`, `Quelques adjectifs en -al prennent un s : <i>banals, fatals, natals, navals</i>.`],
      viz: [{ t: 'html', html: fleche([['taillé', `taillé${T('s')}`], ['beau', `beau${T('x')}`], ['royal', `roy${T('aux')}`], ['nombreux', 'nombreux (rien à ajouter)']]) }],
    },
    procedure: [
      { title: "Je repère l'adjectif", text: `<i>les appartements <b>royal…</b></i>` },
      { title: 'Je cherche le nom', text: `Qu'est-ce qui est royal ? <i>les appartements</i> : masculin <b>pluriel</b>.` },
      { title: "Je regarde la fin de l'adjectif", text: `<i>royal</i> se termine par <b>-al</b> : au masculin pluriel, <b>-aux</b>.` },
      { title: "J'écris et je relis", text: `<i>les appartements roy${T('aux')}</i>. Je relis tout le groupe : déterminant, nom, adjectif.` },
    ],
  },
  '17': {
    retiens: {
      points: [
        `Le plus souvent, j'ajoute un <b>${T('e')}</b> au masculin : <i>médiéval, médiéval${T('e')}</i>. Parfois, je double la consonne : <i>ancien, ancie${T('nne')}</i>.`,
        `D'autres terminaisons changent : <i>précieux → précieu${T('se')}, sportif → sporti${T('ve')}, dernier → derni${T('ère')}</i>.`,
        `Un adjectif qui finit déjà par <b>e</b> ne change pas : <i>un fond rouge, une robe rouge</i>.`,
      ],
      idea: `Je dis l'adjectif avec « une » : <i>une… précieuse</i>. La fin que j'entends m'aide à écrire.`,
      traps: [`Certains féminins sont à retenir : <i>blanc → blanche, long → longue, doux → douce, beau → belle, frais → fraîche</i>.`, `Pour trouver la fin du masculin, le féminin aide : <i>grise → gris</i>.`, `Au pluriel, j'ajoute encore un s : <i>de grandes tapisseries</i>.`],
      viz: [{ t: 'html', html: fleche([['médiéval', `médiéval${T('e')}`], ['précieux', `précieu${T('se')}`], ['dernier', `derni${T('ère')}`], ['ancien', `ancie${T('nne')}`]]) }],
    },
    procedure: [
      { title: "Je repère l'adjectif", text: `<i>une <b>précieu…</b> tapisserie</i>` },
      { title: 'Je cherche le nom', text: `Qu'est-ce qui est précieux ? <i>une tapisserie</i> : <b>féminin</b> singulier.` },
      { title: "Je dis l'adjectif au féminin", text: `<i>une… précieuse</i> : -eux devient <b>-euse</b>.` },
      { title: "J'écris et je relis", text: `<i>une précieu${T('se')} tapisserie</i>. Si le nom est au pluriel, j'ajoute un s.` },
    ],
  },
  '18': {
    retiens: {
      points: [
        `Beaucoup de mots finissent par une lettre qu'on n'entend pas : une <b>lettre muette</b> (<i>grand, blanc, petit, épais</i>).`,
        `Pour la trouver, je mets le mot au <b>féminin</b> : <i>épais → épaisse, bourgeois → bourgeoise</i>.`,
        `Ou je cherche un mot de la <b>même famille</b> : <i>un bond → bondir, un regard → regarder</i>.`,
      ],
      idea: `Je cherche un mot où l'on <b>entend</b> la lettre cachée.`,
      traps: [`Certains mots n'ont pas d'aide : je les apprends (<i>le corps, le temps, le prix, toujours, un foulard</i>).`, `Je n'ajoute pas de lettre à tout hasard : <i>un tabou, un numéro, un chapeau</i> n'ont pas de lettre muette.`, `Attention au faux ami : <i>bijoutier</i>, mais <i>un bijou</i>.`],
      viz: [{ t: 'html', html: fleche([['blan<b>c</b>', 'blancheur'], ['épai<b>s</b>', 'épaisse'], ['regar<b>d</b>', 'regarder'], ['cor<b>ps</b>', 'à retenir']]) }],
    },
    procedure: [
      { title: 'Je dis le mot', text: `<i>un nuage épai…</i> : je me demande s'il y a une lettre muette.` },
      { title: 'Je cherche le féminin', text: `<i>une fumée épai<b>ss</b>e</i> : j'entends le son [s].` },
      { title: 'Ou je cherche la famille', text: `<i>un regar… → regar<b>d</b>er</i> : j'entends le d.` },
      { title: "J'écris et je relis", text: `<i>épai<b>s</b>, regar<b>d</b></i>. Si rien ne m'aide, je cherche dans le dictionnaire et je retiens le mot.` },
    ],
  },
  '19': {
    retiens: {
      points: [
        `À la fin d'un <b>nom masculin</b>, j'écris <b>-ail, -eil, -euil, -ouil</b> : <i>le travail, le soleil, le seuil, le fenouil</i>.`,
        `À la fin d'un <b>nom féminin</b>, j'écris <b>-aille, -eille, -euille, -ouille</b> : <i>la taille, la merveille, la feuille, la grenouille</i>.`,
        `Après <b>c</b> ou <b>g</b>, « euil » s'écrit <b>ueil</b> : <i>un accueil, un cercueil, l'orgueil</i>.`,
      ],
      idea: `Je mets un déterminant devant : <b>le</b> → une seule l. <b>La</b> → lle.`,
      traps: [`Avec un verbe, c'est -lle : <i>le travail, mais il travai<b>lle</b></i>.`, `Les noms formés avec « feuille » gardent -euille : <i>un portefeuille, un millefeuille</i>.`, `« Il accueille » : ue, jamais eu, après le c.`],
      viz: [{ t: 'html', html: fleche([['le soleil', 'nom masculin → -eil'], ['la merveille', 'nom féminin → -eille'], ['il travaille', 'verbe → -aille'], ['un accueil', 'après c ou g → -ueil']]) }],
    },
    procedure: [
      { title: 'Je dis le mot et j’écoute la fin', text: `<i>le somm…</i> : j'entends « eil ».` },
      { title: 'Je cherche sa nature', text: `<i><b>le</b> sommeil</i> : c'est un nom <b>masculin</b>.` },
      { title: 'Je choisis la fin', text: `Nom masculin → <b>-eil</b>. Nom féminin ou verbe → <b>-eille</b>. Après c ou g → <b>ueil</b>.` },
      { title: "J'écris et je relis", text: `<i>le sommeil</i>, mais <i>il sommeille</i>.` },
    ],
  },
  '20': {
    retiens: {
      points: [
        `<b>se</b> est toujours devant un <b>verbe</b>. Je peux changer de personne et dire <b>je me…</b> : <i>il se cache → je me cache</i>.`,
        `<b>ce</b> est souvent devant un <b>nom</b>. Je peux le remplacer par <b>un</b> : <i>ce film → un film</i>.`,
        `<b>ce</b> se trouve aussi devant le verbe <b>être</b>, ou devant « que » et « qui » : <i>ce sont, ce que je dis</i>. Je peux dire « cela ».`,
      ],
      idea: `J'essaie « je me… ». Ça marche → <b>se</b>. Ça ne marche pas → <b>ce</b>.`,
      traps: [`Devant une voyelle : <i>il <b>s'</b>inspire (je m'inspire)</i>, mais <i><b>c'</b>est un film (cela est un film)</i>.`, `« Se » n'est jamais devant un nom : <i>se barbier</i> est impossible.`, `Un adjectif peut se glisser après « ce » : <i><b>ce</b> vieux film</i>.`],
      viz: [{ t: 'html', html: fleche([['se + verbe', 'je me… → il se cache'], ['ce + nom', 'un → ce film'], ['ce + être', 'cela → ce sont']]) }],
    },
    procedure: [
      { title: 'Je lis toute la phrase', text: `<i>… film … moque des tyrans.</i>` },
      { title: "J'essaie « je me… »", text: `<i>je me moque</i> ✓ C'est devant un verbe : <b>se</b>.` },
      { title: "J'essaie « un »", text: `<i>un film</i> ✓ C'est devant un nom : <b>ce</b>.` },
      { title: "J'écris et je relis", text: `<i><b>Ce</b> film <b>se</b> moque des tyrans.</i>` },
    ],
  },
  '21': {
    retiens: {
      points: [
        `<b>é</b> (accent aigu) se dit comme dans « café » : <i>l'écume, le volcan sacré, malgré</i>.`,
        `<b>è</b> (accent grave) se dit comme dans « mère ». La syllabe qui suit contient souvent un e muet : <i>la colère, une planète, derrière</i>.`,
        `<b>ê</b> (accent circonflexe) se dit presque comme è. J'apprends ces mots : <i>la tempête, la pêche, la tête, même</i>.`,
      ],
      idea: `J'écoute : « é » ou « è » ? Puis je regarde s'il y a un <b>e muet</b> juste après.`,
      traps: [`Un verbe peut changer d'accent : <i>s'élever → elle s'élève ; célébrer → il célèbre</i>.`, `Quelques mots en -ès : <i>un succès, un progrès, très, après</i>.`, `Un mot peut porter deux accents différents : <i>célèbre, un élève, l'intérêt</i>.`],
      viz: [{ t: 'html', html: fleche([['é', 'écume, sacré'], ['è', 'colère, planète'], ['ê', 'tempête, pêche (à retenir)']]) }],
    },
    procedure: [
      { title: 'Je découpe le mot en syllabes', text: `<i>pla – nè – te</i>` },
      { title: "J'écoute le son", text: `J'entends « è », comme dans « mère ».` },
      { title: 'Je regarde la syllabe qui suit', text: `<i>te</i> contient un <b>e muet</b> : j'écris <b>è</b>.` },
      { title: "J'écris et je relis", text: `<i>une planète</i>. Pour ê, je me rappelle la liste : tête, fête, forêt, tempête, pêche, fenêtre…` },
    ],
  },
  '22': {
    retiens: {
      points: [
        `Je ne mets <b>pas d'accent</b> sur e devant une <b>consonne double</b> ou devant un <b>x</b> : <i>terrible, un ennemi, un exploit</i>.`,
        `Je ne mets <b>pas d'accent</b> sur e devant deux consonnes qui se séparent : <i>un per-sonnage, un ob-jec-tif, il ac-cep-te</i>.`,
        `Je mets un <b>accent</b> quand le son « é » ou « è » <b>termine la syllabe</b> : <i>une lé-gende, une é-preuve, il re-lè-ve</i>.`,
      ],
      idea: `Je coupe le mot en syllabes : e à la fin de la syllabe → <b>accent</b>. Une consonne ferme la syllabe → <b>pas d'accent</b>.`,
      traps: [`Devant une consonne finale, pas d'accent non plus : <i>la mer, cruel, un chef</i>.`, `Attention, tr, br, gl, pl ne se séparent pas : <i>un mè-tre, une rè-gle, cé-lè-bre</i>.`, `Si le e se dit « e », il n'a pas d'accent : <i>relever, un cheval</i>.`],
      viz: [{ t: 'html', html: fleche([['te<b>rr</b>ible', 'consonne double → e'], ['e<b>x</b>ploit', 'devant x → e'], ['o<b>bj</b>e<b>ct</b>if', 'consonnes séparées → e'], ['l<b>é</b>gende', 'fin de syllabe → é']]) }],
    },
    procedure: [
      { title: 'Je découpe le mot en syllabes', text: `<i>lé – gende</i> ; <i>ter – rible</i>` },
      { title: 'Je regarde la fin de la syllabe', text: `<i>lé</i> finit par le son « é ». <i>ter</i> finit par une <b>consonne</b>.` },
      { title: 'Je décide', text: `Fin de syllabe → accent : <i>l<b>é</b>gende</i>. Syllabe fermée par une consonne → pas d'accent : <i>t<b>e</b>rrible</i>.` },
      { title: 'Je relis', text: `Je vérifie deux choses : jamais d'accent devant une consonne double, jamais d'accent devant x.` },
    ],
  },
  '23': {
    retiens: {
      points: [
        `<b>-er</b> est la fin de l'<b>infinitif</b>. Je peux le remplacer par <b>vendre</b> : <i>il aime dessiner → il aime vendre</i>.`,
        `<b>-é</b> est la fin du <b>participe passé</b>. Je peux le remplacer par <b>vendu</b> : <i>un tableau protégé → un tableau vendu</i>.`,
      ],
      idea: `Je remplace par « vendre » ou « vendu » et j'écoute : <b>vendre → -er</b>, <b>vendu → -é</b>.`,
      traps: [`Après à, de, pour, sans, le verbe est à l'infinitif : <i>pour dessiner, sans hésiter</i>.`, `Quand deux verbes se suivent, le second est à l'infinitif : <i>il veut observer</i>. Mais après avoir et être : <i>il a observé, il est protégé</i>.`, `Le participe passé peut s'accorder : <i>une toile protég<b>ée</b>, des carnets retrouv<b>és</b></i>.`],
      viz: [{ t: 'html', html: fleche([['il aime dessiner', 'vendre → -er'], ['il a dessiné', 'vendu → -é'], ['un tableau protégé', 'vendu → -é']]) }],
    },
    procedure: [
      { title: 'Je lis toute la phrase', text: `<i>Il apprend à sculpt… le marbre.</i>` },
      { title: "J'essaie « vendre » et « vendu »", text: `<i>Il apprend à vendre le marbre.</i> ✓<br><i>Il apprend à vendu le marbre.</i> ✗` },
      { title: "J'écris la bonne fin", text: `« Vendre » marche → infinitif : <i>sculpt<b>er</b></i>.` },
      { title: 'Je relis', text: `Si c'est « vendu », je cherche aussi avec quel nom le participe passé s'accorde.` },
    ],
  },
  '24': {
    retiens: {
      points: [
        `Avec l'auxiliaire <b>être</b>, le participe passé s'accorde avec le <b>sujet</b> : <i>la statue est composé${T('e')} de marbre</i>.`,
        `Employé <b>seul</b>, il s'accorde avec le <b>nom</b>, comme un adjectif : <i>les ailes déployé${T('es')}</i>.`,
        `Avec l'auxiliaire <b>avoir</b>, il ne s'accorde <b>pas</b> avec le sujet : <i>la déesse a déployé ses ailes</i>.`,
      ],
      idea: `Je cherche l'<b>auxiliaire</b> : être ou rien → j'accorde. Avoir → je n'accorde pas avec le sujet.`,
      traps: [`« A été » et « ont été » : c'est le verbe être, donc j'accorde : <i>les ailes ont été brisé<b>es</b></i>.`, `Le participe passé peut être au début : <i>Taillé<b>e</b> pour un monument, la statue…</i>`, `Une lettre finale muette se retrouve au féminin : <i>surpris → surprise, peint → peinte</i>.`],
      viz: [{ t: 'html', html: fleche([['être', `la statue est taillé${T('e')}`], ['seul', `les ailes déployé${T('es')}`], ['avoir', 'elle a déployé → pas d’accord avec elle']]) }],
    },
    procedure: [
      { title: 'Je repère le participe passé', text: `<i>Les ailes sont <b>déployé…</b></i>` },
      { title: "Je cherche l'auxiliaire", text: `« Sont » : c'est le verbe <b>être</b>. J'accorde avec le sujet.` },
      { title: 'Je cherche le sujet ou le nom', text: `Qui est-ce qui est déployé ? <i>les ailes</i> : féminin pluriel.` },
      { title: "J'accorde et je relis", text: `<i>Les ailes sont déployé${T('es')}</i>. Avec avoir : <i>elles ont déployé</i>, rien à ajouter.` },
    ],
  },
  '25': {
    retiens: {
      points: [
        `Le son « sion » s'écrit le plus souvent <b>-tion</b> : <i>une variation, une apparition, l'attention</i>.`,
        `Il peut s'écrire <b>-ssion</b>, souvent quand un mot de la famille a deux s : <i>une impression (impressionner), une passion</i>.`,
        `Il s'écrit aussi <b>-sion</b>, surtout après l, n ou r : <i>une version, une dimension</i>.`,
      ],
      idea: `Je cherche un mot de la <b>même famille</b> : inventer → invention ; impressionner → impression.`,
      traps: [`Après n ou r, on trouve aussi -tion : <i>une invention, une portion</i>.`, `Si j'entends « zion », j'écris un seul s : <i>la précision, une télévision</i>.`, `Ces noms sont presque tous féminins : <i>une mission, une exposition</i>.`],
      viz: [{ t: 'html', html: fleche([['-tion', 'variation, apparition'], ['-ssion', 'impression, passion, mission'], ['-sion', 'version ; son [z] : précision']]) }],
    },
    procedure: [
      { title: "Je dis le mot et j'écoute", text: `<i>une impre…</i> : j'entends le son « sion ».` },
      { title: 'Je cherche la famille', text: `<i>impre<b>ss</b>ionner</i> : il y a deux s.` },
      { title: 'Je choisis la fin', text: `Deux s dans la famille → <b>-ssion</b>. Un t dans la famille (<i>inven<b>t</b>er</i>) → <b>-tion</b>.` },
      { title: 'Je relis', text: `<i>une impression</i>. Si j'hésite, je cherche dans le dictionnaire et je retiens le mot.` },
    ],
  },
  '26': {
    retiens: {
      points: [
        `Le verbe s'accorde toujours avec son <b>sujet</b>, même quand le sujet est loin : <i><b>la force</b> des femmes inspire l'artiste</i>.`,
        `Plusieurs sujets réunis par « et » → verbe au <b>pluriel</b> : <i>le ventre et le corps tourne${T('nt')}</i>.`,
        `Avec <b>qui</b>, je cherche le mot que « qui » remplace : <i>des femmes qui danse${T('nt')} ; une femme qui résiste</i>.`,
      ],
      idea: `Je pose la question : « <b>Qui est-ce qui</b>… ? » La réponse est le sujet.`,
      traps: [`Le mot juste avant le verbe n'est pas toujours le sujet : <i>je <b>les</b> regarde, elle <b>nous</b> montre</i>.`, `Le sujet peut être après le verbe : <i>sur la place dansent <b>trois géantes</b></i>.`, `« On », « chacun », « tout le monde » : verbe au singulier, même si je pense à plusieurs personnes.`],
      viz: [{ t: 'html', html: fleche([['la couleur des robes', `attir${T('e')} → la couleur`], ['le ventre et le corps', `tourne${T('nt')} → deux sujets`], ['des femmes qui', `danse${T('nt')} → des femmes`], ['je les', `regard${T('e')} → je`]]) }],
    },
    procedure: [
      { title: 'Je repère le verbe', text: `<i>La couleur des robes <b>attir…</b> le regard.</i>` },
      { title: 'Je cherche le sujet', text: `Qui est-ce qui attire ? <b>La couleur</b> des robes.` },
      { title: "J'accorde le verbe", text: `« La couleur » : singulier → <i>attir${T('e')}</i>.` },
      { title: 'Je relis sans ce qui sépare', text: `<i>La couleur (des robes) attire.</i> ✓` },
    ],
  },
};
export const NOTIONS = deepTypo(SEMAINES.map((s) => ({ id: s.id, n: s.n, title: `${s.oeuvre} · ${s.regle}`, short: `${s.oeuvre} · ${s.regle}`, ready: s.pret && !!CONTENT[s.id], ...CONTENT[s.id] })));
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
