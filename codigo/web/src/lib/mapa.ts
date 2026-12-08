// Mapa interactivo (/mapa/): qué indicadores se pueden pintar y en qué niveles. Lo usan las páginas del mapa al construirse.
import { loadCatalog, loadRegions, HIDDEN } from './data';
import { isTotal } from './compare';

export type Nivel = 'ccaa' | 'prov' | 'muni';
export const NIVELES: Nivel[] = ['ccaa', 'prov', 'muni'];
/** Periodos de municipio que se llevan al mapa: los últimos, para que el fichero no pese varios megas. */
export const MUNI_PERIODOS = 12;

/** Indicadores que se pueden pintar: los que tienen dato por territorio y no son totales (la población o los parados
 *  de cada sitio dependen de su tamaño, y un mapa de totales solo enseña dónde vive más gente). */
export function capas() {
  return loadCatalog()
    .filter((i) => !HIDDEN.has(i.id) && !isTotal(i))
    .map((i) => ({ i, niveles: NIVELES.filter((l) => (i as Record<string, unknown>)[`has_${l}`] && loadRegions(i.id, l).length > 0) }))
    .filter((x) => x.niveles.length > 0);
}

/** Unidad corta para escribir la cifra: «%», «€», «años»... (los índices van sin unidad). */
export const unidadCorta = (unit: string) => (unit.startsWith('%') ? '%' : unit.startsWith('índice') ? '' : unit);
