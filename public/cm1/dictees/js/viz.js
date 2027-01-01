// Visuels des leçons : phrase encadrée ou petit tableau.
import { esc } from './lib.js';
export const phraseViz = ({ html, caption = '' }) => `<figure class="sentence-viz">${html}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
export const renderViz = (v) => (v.t === 'phrase' ? phraseViz(v) : v.t === 'html' ? v.html : '');
export const renderVizList = (list) => (list || []).map((v) => `<div class="viz">${renderViz(v)}</div>`).join('');
