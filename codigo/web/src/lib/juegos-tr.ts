// Lo que necesitan lib/juego-calculo.ts y lib/juegos-calculo.ts para escribir los juegos en inglés, catalán, gallego o
// euskera, sin más dependencias (lo usa también el navegador). Los juegos se eligen siempre con los datos en castellano,
// así que salen los mismos en las cinco lenguas: solo cambian los textos. `T.C` son las plantillas de la lengua
// (CALC_JUEGOS de i18n/paginas/juegos.ts, que la página manda en data-t) y `T.X`, los nombres, fuentes, enlaces y
// unidades de los datos y los lugares (/juegos/textos-<lengua>.json, lib/juegos-lengua.ts).
import { numeroL } from './cifras-lengua';
import { periodoLengua } from './periodos-lengua';
import type { Idioma } from '../i18n/unidades';
import type { CalcJuegos } from '../i18n/paginas/juegos';

/** Un dato en la lengua: nombre, fuente, enlace, unidad, la cifra como «{n} %» y, si los hay, coletilla, nota, pregunta y tema. */
export type TrDato = { n: string; f: string; e: string; u: string; c: string; s?: string; no?: string; p?: string; g?: string };
export type TextosJuegos = {
  l: Idioma;
  /** Por «d:<id>» (duelos), «u:<id>» (cifras de España) y «g:<id>» (series largas). */
  datos: Record<string, TrDato>;
  /** Por «p:<código>» (provincias) y «c:<código>» (comunidades). */
  lugares: Record<string, string>;
  /** Las comunidades por su clave de lib/ccaa-prov.ts. */
  ccaa: Record<string, string>;
  /** La ficha de cada provincia en la lengua, con el dominio. */
  fichas: Record<string, string>;
};
export type TrJuegos = { l: Idioma; C: CalcJuegos; X: TextosJuegos };

/** Rellena los {huecos} de una plantilla y quita el punto doble de «hab..». */
export const hueco = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m)).replace(/\.\.$/, '.');
export const cifraT = (T: TrJuegos, d: TrDato | undefined, v: number, dec: number) => (d?.c ?? '{n}').replace('{n}', numeroL(T.l, v, dec));
/** Una cifra redonda sin los decimales a cero («1,400» y no «1,400.00»). */
export const redondaT = (T: TrJuegos, d: TrDato | undefined, v: number, dec: number) =>
  (d?.c ?? '{n}').replace('{n}', numeroL(T.l, v, dec).replace(T.l === 'en' ? /\.0+$/ : /,0+$/, ''));
export const perT = (T: TrJuegos, moment: string | undefined, t: string) => periodoLengua(T.l, t, moment);
export const lugarT = (T: TrJuegos, nivel: string, c: string, n: string) => T.X.lugares[`${nivel === 'comunidad' ? 'c' : 'p'}:${c}`] ?? n;
/** El puesto de la provincia: «3rd» en inglés, «3a» en catalán, «3.ª» en gallego, «3.» en euskera. */
export function ordinalJuego(l: Idioma, n: number): string {
  if (l === 'en') { const r = n % 100; return `${n}${r >= 11 && r <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`; }
  return l === 'ca' ? `${n}a` : l === 'gl' ? `${n}.ª` : `${n}.`;
}
/** Para ordenar nombres de lugares en la lengua. */
export const localeT = (l: Idioma) => (l === 'en' ? 'en-GB' : l);
