// Mapa interactivo (/mapa/): qué indicadores se pueden pintar y en qué niveles. Lo usan las páginas del mapa al construirse.
import { loadCatalog, loadRegions, HIDDEN, type Indicator } from './data';
import { isTotal } from './compare';

export type Nivel = 'ccaa' | 'prov' | 'muni';
export const NIVELES: Nivel[] = ['ccaa', 'prov', 'muni'];
/** Periodos de municipio que se llevan al mapa: los últimos, para que el fichero no pese varios megas. */
export const MUNI_PERIODOS = 12;

/** Unidades que cuentan cosas (personas, asuntos, plazas...): el valor de cada sitio depende sobre todo de su tamaño. */
const CUENTAS = new Set(['miles de personas', 'asuntos', 'cabezas', 'prestaciones', 'millones de euros', 'millones €', 'miles de millones €',
  'miles de pasajeros', 'miles de viajeros', 'pensiones', 'plazas', 'concursos', 'lanzamientos', 'hogares', 'toneladas', 'miles de toneladas',
  'GWh', 'MW', 'hechos', 'procedimientos', 'beneficiarios', 'estudiantes', 'reclamaciones', 'oficinas', 'hectáreas', 'médicos',
  'enfermeras y enfermeros', 'pacientes', 'mujeres', 'millones de envases', 'centros', 'infracciones en 12 meses', 'turismos en 12 meses',
  'pernoctaciones', 'viajes', 'empresas', 'demandas', 'títulos', 'licencias', 'estaciones base']);

/** Si el dato es un total (habitantes, parados, plazas...): se pinta, pero el mapa avisa de que los sitios grandes salen
 *  más oscuros por ser grandes, y en el desplegable va marcado como total. */
export const esTotalMapa = (i: Indicator) => isTotal(i) || CUENTAS.has(i.unit);

/** Indicadores que se pueden pintar: todos los que tienen dato por comunidad, provincia o municipio (desde el
 *  2026-12-11, también los totales, con su aviso, para que el mapa tenga todo lo que tiene la web). */
export function capas() {
  return loadCatalog()
    .filter((i) => !HIDDEN.has(i.id))
    .map((i) => ({ i, niveles: NIVELES.filter((l) => (i as Record<string, unknown>)[`has_${l}`] && loadRegions(i.id, l).length > 0) }))
    .filter((x) => x.niveles.length > 0);
}

/** Unidad corta para escribir la cifra: «%», «€», «años»... (los índices van sin unidad). */
export const unidadCorta = (unit: string) => (unit.startsWith('%') ? '%' : unit.startsWith('índice') ? '' : unit);
