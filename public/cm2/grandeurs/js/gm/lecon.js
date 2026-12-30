import { esc } from './texte.js';

/** Bloc de leçon propre aux Grandeurs : un prix décomposé en euros et centimes. */
export const blocLecon = (x) => (x.decomp ? `<div class="decomp"><p class="dnb"><span class="de">${esc(x.decomp[0])}</span><span class="dv">,</span><span class="dc">${esc(x.decomp[1])}</span>&nbsp;€</p><p class="dlab"><span class="de">${esc(x.decomp[0])} euros</span><span class="dc">${esc(x.decomp[1])} centimes</span></p></div>` : null);
