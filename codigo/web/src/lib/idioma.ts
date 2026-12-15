// Lo común de las cuatro lenguas de la web que no son el castellano (inglés, catalán, gallego y euskera), para las
// páginas que se escriben una sola vez para todas (las secciones, fase 2 de «traducir la web», 15-12-2026): nombre de
// cada indicador, su ficha, la cifra con su unidad, el periodo y el cambio en un año. El inglés tiene sus funciones en
// en.ts y las otras tres en lenguas.ts; aquí se elige la que toca.
import { EN, enHref, numEn, valueEn, periodEn, periodTagEn, deltaEn, unitEn } from './en';
import { DEFS, fichaHref, num, valor, corto, etiqueta, delta, ccaaNombre, type Lengua } from './lenguas';
import type { Point } from './format';
import type { Idioma } from '../i18n/unidades';
import { fuenteTraducida } from '../i18n/fuentes';

export type { Idioma };
export const IDIOMAS_WEB: Idioma[] = ['en', 'ca', 'gl', 'eu'];

type Ind = { id: string; unit: string; decimals?: number; better?: string; delta?: string; moment?: string };

export const nombreInd = (l: Idioma, id: string) => (l === 'en' ? EN[id]?.name : DEFS[l].ind[id]?.name);
export const explicacionInd = (l: Idioma, id: string) => (l === 'en' ? EN[id]?.about : DEFS[l].ind[id]?.about);
export const fuenteInd = (l: Idioma, i: { id: string; source: string }) => (l === 'en' ? EN[i.id]?.source : DEFS[l].ind[i.id]?.source) ?? fuenteTraducida(IDIOMAS_WEB.indexOf(l) as 0 | 1 | 2 | 3, i.source);
export const fichaDe = (l: Idioma, id: string) => (l === 'en' ? enHref(id) : fichaHref(l, id));
export const portadaDe = (l: Idioma) => `/${l}/`;
export const numL = (l: Idioma, v: number, dec = 1) => (l === 'en' ? numEn(v, dec) : num(v, dec));
const esPct = (unit: string) => unit === '%' || unit.startsWith('% ');
/** La cifra con su unidad en una línea. */
export const valorL = (l: Idioma, i: Ind, v: number, dec = i.decimals ?? 1) => (l === 'en' ? valueEn(v, unitEn(i.id, i.unit), dec) : valor(l, v, i.unit, dec));
/** Solo el número, con el signo del tanto por ciento si lo lleva. */
export const cortoL = (l: Idioma, unit: string, v: number, dec = 1) => (l === 'en' ? (esPct(unit) ? `${numEn(v, dec)}%` : numEn(v, dec)) : corto(l, v, unit, dec));
/** Un porcentaje suelto: «3.2%», «3,2 %», «% 3,2». */
export const pctL = (l: Idioma, v: number, dec = 1) => (l === 'en' ? `${numEn(v, dec)}%` : l === 'eu' ? `% ${num(v, dec)}` : `${num(v, dec)} %`);
export const periodoL = (l: Idioma, t: string, moment?: string) => (l === 'en' ? periodEn(t, moment) : DEFS[l].periodo(t, moment));
export const etiquetaL = (l: Idioma, t: string, moment?: string) => (l === 'en' ? periodTagEn(t, moment) : etiqueta(l, t, moment));
export const deltaL = (l: Idioma, pts: Point[], i: Ind) => (l === 'en' ? deltaEn(pts, i) : delta(l, pts, i));
/** El nombre de una comunidad: en inglés, el de la fuente (como en las fichas en inglés). */
export const ccaaL = (l: Idioma, code: string | undefined, name: string) => (l === 'en' ? name : ccaaNombre(l as Lengua, code, name));
/** Rótulos de la gráfica de líneas: España, la UE, el formato de número y el signo del tanto por ciento. */
export const rotulosGrafica = (l: Idioma) => (l === 'en' ? { es: 'Spain', ue: 'EU', fmt: numEn, pctDelante: false } : { es: DEFS[l].t.espana, ue: DEFS[l].t.ue, fmt: num, pctDelante: DEFS[l].pctDelante });
