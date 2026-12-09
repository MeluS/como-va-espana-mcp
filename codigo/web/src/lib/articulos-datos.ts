// Artículos con fecha de cada dato nuevo (/noticias-de-datos/). Los escribe ingest/articulos/datos.py a partir del post
// «Dato nuevo» y no cambian: son lo que se publicó ese día. Lo único que se calcula al compilar es si la serie trae ya
// un periodo posterior, para avisar arriba con el dato más reciente (línea roja de CLAUDE.md).
import { listData, readData, loadSeries, loadCatalog } from './data';

export interface CifraArticulo { t: string; periodo: string; v: number; valor: string; cambio_hasta_el_dato?: string }
export interface FilaTerritorio { nombre: string; codigo?: string; v: number; antes: number; d: number; cambio: string | null; valor: string }
export interface ArticuloDato {
  slug: string; tipo: 'dato_nuevo'; indicador: string; nombre: string; seccion: string; unidad: string; decimales: number;
  periodo: string; periodo_texto: string; publicado: string; prevista: string | null; fuente: string; fuente_larga: string;
  url_fuente?: string | null; titulo: string; entradilla: string | null; contexto: string | null; contexto_generado: string | null;
  cifras: { ultimo: CifraArticulo; anterior: CifraArticulo; hace_un_ano?: CifraArticulo; hace_cinco_anos?: CifraArticulo };
  record: string | null;
  territorios: { periodo: string; periodo_texto: string; anterior: string; anterior_texto: string; modo: 'pp' | 'pct'; cuantas: number; suben: number; bajan: number; filas: FilaTerritorio[] } | null;
  proximo: { fecha: string; hora?: string; periodo?: string; periodo_texto?: string } | null;
  serie: { t: string; v: number }[];
}
export interface MasReciente { t: string; v: number; slug?: string }

let cache: ArticuloDato[] | null = null;

/** Todos los artículos, el más reciente primero. Solo los de indicadores que siguen en el catálogo. */
export function loadArticulosDatos(): ArticuloDato[] {
  if (cache) return cache;
  const ids = new Set(loadCatalog().map((i) => i.id));
  cache = listData('articulos-datos')
    .map((s) => readData<ArticuloDato>(`articulos-datos/${s}.json`))
    .filter((a): a is ArticuloDato => !!a && ids.has(a.indicador))
    .sort((a, b) => b.publicado.localeCompare(a.publicado) || a.slug.localeCompare(b.slug));
  return cache;
}

/** El último dato de la serie si es posterior al del artículo, con el artículo que lo cuenta si lo hay. */
export function masReciente(a: ArticuloDato): MasReciente | null {
  const ult = loadSeries(a.indicador).points.at(-1);
  if (!ult || ult.t <= a.periodo) return null;
  const otro = loadArticulosDatos().find((x) => x.indicador === a.indicador && x.periodo === ult.t);
  return { t: ult.t, v: ult.v, ...(otro ? { slug: otro.slug } : {}) };
}

/** Los artículos de las últimas `horas` horas antes de `ahora`: lo que pide el mapa de Google Noticias (48 h). */
export function recientes(horas = 48, ahora = Date.now()): ArticuloDato[] {
  return loadArticulosDatos().filter((a) => ahora - Date.parse(a.publicado) <= horas * 3600e3);
}
