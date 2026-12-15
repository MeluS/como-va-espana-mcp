// Los estudios de OCU en inglés, catalán, gallego y euskera: textos del catálogo y de cada edición por su texto en
// castellano (i18n/paginas/ocu-datos.ts). Lo que no tenga traducción sale en castellano con lang="es".
import { OCU_TEXTOS } from '../i18n/paginas/ocu-datos';
import { periodoLengua } from './periodos-lengua';
import { numeroL } from './cifras-lengua';
import type { Idioma } from './idioma';
import type { OcuPublicEdition, OcuStudy } from './ocu';

const I = (l: Idioma) => ['en', 'ca', 'gl', 'eu'].indexOf(l);
export type TextoOcu = { t: string; es: boolean };
/** Un texto del catálogo o de una edición en la lengua; `es` si se queda en castellano. */
export const tOcu = (l: Idioma, s: string): TextoOcu => {
  const x = OCU_TEXTOS[s]?.[I(l)];
  return x ? { t: x, es: false } : { t: s, es: !!s };
};
const FECHA = /^\d{4}(-\d{2}(-\d{2})?)?$/;
/** El periodo de una edición: una fecha se escribe en la lengua; un texto, por su traducción. */
export const periodoOcu = (l: Idioma, ed: Pick<OcuPublicEdition, 'periodo' | 'periodo_texto'>): TextoOcu => {
  const s = ed.periodo_texto || ed.periodo;
  return FECHA.test(s) ? { t: periodoLengua(l, s), es: false } : tOcu(l, s);
};
export const fechaOcu = (l: Idioma, s: string) => (/^\d{4}-\d{2}-\d{2}$/.test(s) ? periodoLengua(l, s) : s);
export const muestraOcu = (l: Idioma, m: { n: number; tipo: string }) => `${numeroL(l, m.n)} ${tOcu(l, m.tipo).t}`;

/** Todos los textos de OCU que deben estar traducidos (para la prueba). */
export function textosOcu(estudios: (OcuStudy & { ediciones_detalle: OcuPublicEdition[] })[]): string[] {
  const out = new Set<string>();
  for (const s of estudios) {
    for (const x of [s.titulo, s.tema, s.resumen, s.frecuencia]) if (x) out.add(x);
    for (const e of s.ediciones_detalle) {
      for (const x of [e.titulo, e.metodologia.descripcion, ...e.metodologia.limitaciones, ...e.motivos_sin_datos, ...e.muestra.map((m) => m.tipo)]) if (x) out.add(x);
      const p = e.periodo_texto || e.periodo;
      if (p && !FECHA.test(p)) out.add(p);
    }
  }
  return [...out];
}

/** Ficha de una edición de OCU como artículo de informe en la lengua (las rutas que lee InformeLengua), o null. */
export function informeOcuL(l: Idioma, estudios: (OcuStudy & { ediciones_detalle: OcuPublicEdition[] })[], slug: string): Record<string, string> | null {
  if (!slug.startsWith('ocu-')) return null;
  const id = slug.slice(4);
  const s = estudios.find((x) => x.ediciones_detalle.some((e) => e.id === id));
  const e = s?.ediciones_detalle.find((x) => x.id === id);
  if (!s || !e) return null;
  const textos = [e.titulo, s.resumen, e.metodologia.descripcion, ...e.metodologia.limitaciones].filter(Boolean);
  if (textos.some((x) => tOcu(l, x).es)) return null;
  const T = { en: ['What it studies', 'Method and scope'], ca: ['Què estudia', 'Mètode i abast'], gl: ['Que estuda', 'Método e alcance'], eu: ['Zer aztertzen duen', 'Metodoa eta irismena'] }[l];
  const metodo = [e.metodologia.descripcion, ...e.metodologia.limitaciones].filter(Boolean);
  return {
    titulo: tOcu(l, e.titulo).t, entradilla: tOcu(l, s.resumen).t,
    'secciones.0.titulo': T[0], 'secciones.0.parrafos.0': tOcu(l, s.resumen).t,
    'secciones.1.titulo': T[1], ...Object.fromEntries(metodo.map((x, k) => [`secciones.1.parrafos.${k}`, tOcu(l, x).t])),
  };
}
