// Lo que se pagó de alquiler en los contratos (SERPAVI, Ministerio de Vivienda): percentiles de cada comunidad, provincia
// y municipio, y de cada distrito y sección censal (`data/vivienda/serpavi-detalle.json`, de ingest/scripts/serpavi.py).
// Lo usan la ficha del municipio y el servidor MCP. No es la referencia del alquiler de la web (el Índice Inmobiliario
// Fotocasa): es lo que se pagó en los contratos de ese año.
import { readData } from './data';

/** [viviendas alquiladas (pisos), percentil 25, mediana, percentil 75, mediana €/m², mediana unifamiliar]. */
export type FilaAlquiler = [number | null, number | null, number, number | null, number | null, number | null];
/** El mismo dato de un distrito (código de 2 cifras) o de una sección (distrito y sección, 5 cifras). */
export type ZonaAlquiler = [string, ...FilaAlquiler];
export type SerpaviDetalle = {
  updated_at: string; periodo: string; fuente: string; fuente_url: string; que_es: string; columnas: string[];
  territorios: Record<'ccaa' | 'prov' | 'muni', Record<string, FilaAlquiler>>;
  municipios: Record<string, { d: ZonaAlquiler[]; s: ZonaAlquiler[] }>;
};

let cache: SerpaviDetalle | null | undefined;
export function loadSerpaviDetalle(): SerpaviDetalle | null {
  if (cache === undefined) cache = readData<SerpaviDetalle>('vivienda/serpavi-detalle.json') ?? null;
  return cache;
}

export type AlquilerContratos = {
  periodo: string; fila: FilaAlquiler; distritos: ZonaAlquiler[]; secciones: ZonaAlquiler[];
  /** Secciones de más y de menos alquiler (mediana), tres de cada extremo, si hay más de seis. */
  caras: ZonaAlquiler[]; baratas: ZonaAlquiler[];
};

/** Lo de un territorio («muni», «prov» o «ccaa», por su código del INE), o nada si el SERPAVI no lo da. */
export function alquilerContratosDe(nivel: 'ccaa' | 'prov' | 'muni', code: string): AlquilerContratos | null {
  const f = loadSerpaviDetalle();
  const fila = f?.territorios[nivel]?.[code];
  if (!f || !fila) return null;
  const z = nivel === 'muni' ? f.municipios[code] : undefined;
  const porMediana = (a: ZonaAlquiler, b: ZonaAlquiler) => b[3] - a[3];
  const secciones = z ? [...z.s].sort(porMediana) : [];
  return {
    periodo: f.periodo, fila, distritos: z ? [...z.d].sort(porMediana) : [], secciones,
    caras: secciones.length > 6 ? secciones.slice(0, 3) : [], baratas: secciones.length > 6 ? secciones.slice(-3).reverse() : [],
  };
}
