// Las traducciones con IA de los artículos que la web escribe sola (ingest/ia/traducir.py → data/traducciones/):
// cada artículo de dato nuevo, cada artículo de informe y los tres párrafos «En resumen» de cada balance.
// Un texto sin traducción (o que no pasó la comprobación de cifras) se queda sin entrada y la página usa el castellano.
import { readData } from './data';
import type { Idioma } from './idioma';
import { ocuPublicData } from './ocu';
import { informeOcuL } from './ocu-lengua';

type Traduccion = { hash: string; generated_at: string; model: string } & Partial<Record<Idioma, Record<string, string>>>;
const cache = new Map<string, Traduccion | null>();
const leer = (ruta: string) => {
  if (!cache.has(ruta)) cache.set(ruta, readData<Traduccion>(ruta));
  return cache.get(ruta)!;
};

/** Los textos de un artículo de dato nuevo en esa lengua (titulo, entradilla, contexto, record), o null. */
export function articuloDatoL(l: Idioma, slug: string): Record<string, string> | null {
  const t = leer(`traducciones/articulos-datos/${slug}.json`)?.[l];
  return t?.titulo ? t : null;
}

/** Los textos de un artículo de informe en esa lengua, por su ruta («claves.0», «secciones.1.parrafos.2»…), o null. */
export function informeL(l: Idioma, slug: string): Record<string, string> | null {
  // Las fichas de estudio de OCU («ocu-<edición>») no las escribe la IA: salen del catálogo, traducido a mano.
  const ocu = slug.startsWith('ocu-') ? informeOcuL(l, ocuPublicData('web').estudios, slug) : null;
  if (ocu) return ocu;
  const t = leer(`traducciones/informes/${slug}.json`)?.[l];
  return t?.titulo ? t : null;
}

const LENGUAS: Idioma[] = ['en', 'ca', 'gl', 'eu'];
/** Si el artículo de dato nuevo está traducido a las cuatro lenguas (para el hreflang y los enlaces del MCP). */
export const articuloDatoEnTodas = (slug: string) => LENGUAS.every((l) => articuloDatoL(l, slug));
/** Si el artículo de informe está traducido a las cuatro lenguas. */
export const informeEnTodas = (slug: string) => LENGUAS.every((l) => informeL(l, slug));

/** «En resumen» de un balance en esa lengua: los tres párrafos y la fecha, o null. */
export function resumenBalanceL(l: Idioma, clave: string): { mejora: string; empeora: string; resto: string; generated_at: string } | null {
  const x = leer(`traducciones/balance/${clave}.json`);
  const t = x?.[l];
  return t?.mejora && t.empeora && t.resto ? { mejora: t.mejora, empeora: t.empeora, resto: t.resto, generated_at: x!.generated_at } : null;
}
