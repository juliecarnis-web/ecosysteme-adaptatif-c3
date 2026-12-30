// Un exercice avec des figures : affichage, exemple guidé pas à pas, correction, réponse de l'élève et vérification.
// Exercice : { consigne, figs: [figures ou représentations], texte: [lignes], champs, etapes, indice, source, trace }
//   etapes : [{ titre, vues: [[ligne de texte ou figure, …], …], fin }] — l'exemple guidé montre les vues une à une ; la correction montre « fin » ou la dernière vue.
//   trace : exercice à faire sur le cahier ; l'élève compare avec la réponse juste et dit « réussi » ou « à revoir » (auto-évalué).

/** L'appli donne sa typographie (texte.js), son dessin (fig), ses types de réponses (CHAMPS) ; courts : réponses assez courtes pour être mises en grille. */
export function creerExo({ md, esc, typo, curs, imgSrc, fig, CHAMPS, courts }) {
  const bloc = (x) => (typeof x === 'string' ? `<p>${md(x)}</p>` : x.rep ? `<p class="rep-fin">${md(x.rep)}</p>` : x.figs ? `<div class="figs">${x.figs.map((f) => (f.nom ? `<figure class="fnom">${fig(f.S)}<figcaption>${md(f.nom)}</figcaption></figure>` : fig(f))).join('')}</div>` : x.tableau ? `<div class="tn-wrap"><table class="tcah"><thead><tr>${x.tableau.tete.map((t) => `<th scope="col">${md(t)}</th>`).join('')}</tr></thead><tbody>${x.tableau.lignes.map((l) => `<tr>${l.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : x.prog ? `<ol class="sol prog-c">${x.prog.map((t) => `<li>${md(t)}</li>`).join('')}</ol>` : x.calc ? `<div class="calc">${x.calc.map((t) => `<p>${md(t)}</p>`).join('')}</div>` : fig(x));
  const blocs = (L) => L.map(bloc).join('');
  const consigneHtml = (P) => `<p class="ex-instr cons">${curs(md(P.consigne))}</p>`;
  const enonceHtml = (P) => `${consigneHtml(P)}${P.figs?.length || P.texte ? `<div class="exo-sup">${P.texte && P.texte.every((t) => /^(– |\d+\. )/.test(t)) ? `<div class="exo-prog">${P.texte.map((t) => `<p class="exo-t">${md(t)}</p>`).join('')}</div>` : (P.texte || []).map((t) => `<p class="exo-t">${md(t)}</p>`).join('')}${P.figs?.length > 1 ? bloc({ figs: P.figs }) : (P.figs || []).map(fig).join('')}</div>` : ''}`;
  const correctionHtml = (P) => `<ol class="corr">${P.etapes.map((e, k) => `<li class="cstep"><span class="cnum">${k + 1}</span><h3>${curs(typo(esc(e.titre)))}</h3>${blocs(e.fin || e.vues[e.vues.length - 1])}</li>`).join('')}</ol>`;
  function framesOf(P) {
    const F = [];
    P.etapes.forEach((e, k) => e.vues.forEach((v, i) => {
      const dia = e.diapo && i === e.vues.length - 1 ? `<details class="diapo"><summary>Voir la diapositive</summary><img src="${imgSrc(`diapo-${e.diapo}.jpg`)}" alt="Diapositive : ${esc(e.titre)}" loading="lazy"></details>` : '';
      F.push({ k, html: `<div class="fstep"><span class="cnum">${k + 1}</span><h2>${curs(typo(esc(e.titre)))}</h2></div>${blocs(v)}${dia}` });
    }));
    return F;
  }
  const champsHtml = (P) => `<div class="chs${P.champs.filter((c) => courts.includes(c.type)).length > 1 ? ' grille' : ''}">${P.champs.map((c) => `${CHAMPS[c.type].html(c)}<b class="cmsg" id="m-${c.id}"></b>${CHAMPS[c.type].fin}`).join('')}</div>`;
  function monterChamps(root, P) { for (const c of P.champs) CHAMPS[c.type].monter?.(root, c); return () => Object.fromEntries(P.champs.map((c) => [c.id, CHAMPS[c.type].lire(root, c)])); }
  /** Vérifie un champ. { ok, code, msg } */
  const verifierChamp = (P, c, val) => CHAMPS[c.type].verifier(P, c, val);
  /** La réponse de l'élève et la réponse attendue, l'une sous l'autre. */
  const compareHtml = (c, val) => `<span class="cmp"><span><i>Ta réponse :</i> ${CHAMPS[c.type].dit(c, val)}</span><span><i>Réponse attendue :</i> ${CHAMPS[c.type].texte(c)}</span></span>`;
  return { bloc, blocs, consigneHtml, enonceHtml, correctionHtml, framesOf, champsHtml, monterChamps, verifierChamp, compareHtml };
}
