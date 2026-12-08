// Cada comunidad entre las regiones NUTS 2 de la Unión Europea (Eurostat). Lo escribe ingest/scripts/regiones_ue.py en
// data/europa/regiones-ue.json. Lo comparten la ficha de cada comunidad y el MCP (`consultar_territorio`, campo
// `europa`), así que no lee ficheros: solo calcula el puesto y lo pone en palabras.
import { fmtNumber, periodLabel } from './format';

/** [código NUTS, nombre, país, valor], de la mejor posición a la peor. */
export type RegionUe = [string, string, string, number];
export type IndicadorUe = {
  id: string; nombre: string; unidad: string; decimales: number; mejor: 'up' | 'down'; periodo: string; que_es: string;
  indicador_web: string; conjunto: string; url: string; regiones: RegionUe[];
};
export type RegionesUe = { updated_at: string; fuente: string; nota: string; nuts_ccaa: Record<string, string>; indicadores: IndicadorUe[] };

export type EuropaFila = {
  id: string; nombre: string; periodo: string; valor: number; texto: string; puesto: number; de: number; orden: string;
  /** La región con la mejor cifra y la de la peor. */
  primera: string; ultima: string;
  /** Las regiones justo por delante y por detrás. */
  vecinas: string[];
  /** Puesto entre las 19 comunidades y ciudades autónomas. */
  en_espana: string; que_es: string; indicador_web: string; url: string;
};

const cifra = (x: IndicadorUe, v: number) => `${fmtNumber(v, x.decimales)}${x.unidad.startsWith('%') ? ' %' : ` ${x.unidad}`}`;
const quien = (x: IndicadorUe, r: RegionUe) => `${r[1]} (${r[2]}, ${cifra(x, r[3])})`;

/** Las cifras de una comunidad (código INE) frente a las demás regiones de la UE. */
export function europaDe(d: RegionesUe | null | undefined, ccaa: string): EuropaFila[] {
  if (!d) return [];
  const nuts = Object.entries(d.nuts_ccaa).find(([, c]) => c === ccaa)?.[0];
  if (!nuts) return [];
  const out: EuropaFila[] = [];
  for (const x of d.indicadores) {
    const k = x.regiones.findIndex((r) => r[0] === nuts);
    if (k < 0) continue;
    const r = x.regiones[k];
    // Con empates, el mismo puesto para todas las que tienen la misma cifra.
    const puesto = x.regiones.findIndex((o) => o[3] === r[3]) + 1;
    const es = x.regiones.filter((o) => o[0].startsWith('ES'));
    const puestoEs = es.findIndex((o) => o[3] === r[3]) + 1;
    out.push({
      id: x.id, nombre: x.nombre, periodo: periodLabel(x.periodo), valor: r[3], texto: `${cifra(x, r[3])} (${periodLabel(x.periodo)})`,
      puesto, de: x.regiones.length,
      orden: x.mejor === 'up' ? 'de la cifra más alta a la más baja' : 'de la cifra más baja a la más alta',
      primera: quien(x, x.regiones[0]), ultima: quien(x, x.regiones[x.regiones.length - 1]),
      vecinas: [x.regiones[k - 1], x.regiones[k + 1]].filter((o): o is RegionUe => !!o).map((o) => quien(x, o)),
      en_espana: `${puestoEs}.ª de las ${es.length} comunidades y ciudades autónomas con dato`,
      que_es: x.que_es, indicador_web: x.indicador_web, url: x.url,
    });
  }
  return out;
}
