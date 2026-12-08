// La renta dentro de cada municipio: sus distritos y secciones censales (INE, Atlas de Distribución de Renta).
// Lo usan la ficha del municipio, la descarga /datos/renta-barrios.csv y el servidor MCP.
import { readData } from './data';

/** [código, renta por persona, renta por hogar, Gini, P80/P20]. El código es el distrito (2 cifras) o el distrito y la sección (5). */
export type Zona = [string, number, number | null, number | null, number | null];
type Fichero = {
  updated_at: string; periodo: string; fuente: string; fuente_url: string;
  cotas: Record<string, [number | null, number | null]>;
  municipios: Record<string, { d: Zona[]; s: Zona[] }>;
};

let cache: Fichero | null | undefined;
export function loadBarrios(): Fichero | null {
  if (cache === undefined) cache = readData<Fichero>('renta/barrios.json') ?? null;
  return cache;
}

/** «05-023»: distrito y sección, como los escribe el INE. */
export const nombreSeccion = (c: string) => `${c.slice(0, 2)}-${c.slice(2)}`;

export type Tramo = { desde: number; hasta: number; n: number };
export type Barrios = {
  periodo: string;
  distritos: Zona[];
  secciones: Zona[];
  /** Secciones de menos a más renta por persona. */
  min: Zona; max: Zona; mediana: number;
  /** Cuántas secciones hay en cada tramo de renta por persona (solo si hay bastantes secciones). */
  tramos: Tramo[];
};

const ANCHOS = [500, 1000, 2000, 2500, 5000, 10000];

/** Los distritos y secciones de un municipio, o nada si solo tiene una sección con dato. */
export function barriosDe(code: string): Barrios | null {
  const f = loadBarrios();
  const m = f?.municipios[code];
  if (!f || !m || m.s.length < 2) return null;
  const orden = [...m.s].sort((a, b) => a[1] - b[1]);
  const mid = orden.length >> 1;
  const mediana = orden.length % 2 ? orden[mid][1] : Math.round((orden[mid - 1][1] + orden[mid][1]) / 2);
  const min = orden[0]; const max = orden[orden.length - 1];
  const tramos: Tramo[] = [];
  if (orden.length >= 12 && max[1] > min[1]) {
    const ancho = ANCHOS.find((a) => Math.floor(max[1] / a) - Math.floor(min[1] / a) + 1 <= 18) ?? 10000;
    const k0 = Math.floor(min[1] / ancho); const k1 = Math.floor(max[1] / ancho);
    for (let k = k0; k <= k1; k++) tramos.push({ desde: k * ancho, hasta: (k + 1) * ancho, n: 0 });
    for (const s of orden) tramos[Math.floor(s[1] / ancho) - k0].n++;
  }
  return { periodo: f.periodo, distritos: m.d, secciones: m.s, min, max, mediana, tramos };
}
