// Paro por sexo, edad y sector, y contratos, en un municipio (SEPE). Funciones puras: las usan la ficha del
// municipio (al construirla) y el servidor MCP. El fichero lo escribe ingest/scripts/empleo_municipios.py.

/** Cifras de un municipio tal como vienen: -1 es «menos de 5» (el SEPE no publica la cifra). */
export type EmpleoCrudo = { p?: number[]; pa?: number[]; c?: number[]; ca?: number[]; c12?: [number, number | null]; c12a?: [number, number | null] };
export type EmpleoMeta = {
  paro: { periodo: string; anterior: string; espana?: Record<string, number> };
  contratos: { periodo: string; anterior: string };
};

/** Una fila de un reparto: `v` vacío es «menos de 5» o que no se puede saber; `es` es el porcentaje de España. */
export type Fila = { k: string; name: string; v: number | null; pct: number | null; es?: number | null };
export type Reparto = { k: string; name: string; rows: Fila[] };
export type EmpleoMuni = {
  paro: { total: number; antes: number | null; repartos: Reparto[] } | null;
  contratos: {
    total: number; antes: number | null;
    /** Indefinidos (iniciales y convertidos) del mes: número y porcentaje. */
    indef: number | null; indefPct: number | null;
    repartos: Reparto[];
    /** Últimos doce meses y los doce anteriores: [contratos, indefinidos]. */
    doce: [number, number | null] | null; doceAntes: [number, number | null] | null;
  } | null;
};

const ok = (v: number | undefined | null): v is number => v != null && v >= 0;
/** Suma de celdas; vacío si alguna está oculta. */
const suma = (...v: (number | undefined)[]) => (v.every(ok) ? (v as number[]).reduce((a, b) => a + b, 0) : null);
/**
 * Si de un reparto que suma `total` solo falta una parte, se calcula restando. Si sale menos de 5 se deja vacía:
 * es justo la cifra que el SEPE no publica.
 */
function completa(total: number, partes: (number | null)[]): (number | null)[] {
  const faltan = partes.filter((x) => x == null).length;
  if (faltan !== 1) return partes;
  const resto = total - partes.reduce<number>((a, x) => a + (x ?? 0), 0);
  return partes.map((x) => x ?? (resto >= 5 ? resto : null));
}
const pct = (v: number | null, total: number) => (v == null || !total ? null : (v / total) * 100);
const filas = (total: number, defs: [string, string][], valores: (number | null)[], es?: (number | null | undefined)[]): Fila[] =>
  completa(total, valores).map((v, i) => ({ k: defs[i][0], name: defs[i][1], v, pct: pct(v, total), ...(es ? { es: es[i] ?? null } : {}) }));

const SEXO: [string, string][] = [['mujeres', 'Mujeres'], ['hombres', 'Hombres']];
const EDAD: [string, string][] = [['menos_25', 'Menores de 25 años'], ['25_44', 'De 25 a 44 años'], ['45_mas', 'De 45 años o más']];
const SECTOR_PARO: [string, string][] = [['servicios', 'Servicios'], ['industria', 'Industria'], ['construccion', 'Construcción'], ['agricultura', 'Agricultura'], ['sin_empleo_anterior', 'Sin empleo anterior']];
const SECTOR_CONTR: [string, string][] = SECTOR_PARO.slice(0, 4);

export function empleoDe(x: EmpleoCrudo | undefined, meta: EmpleoMeta): EmpleoMuni | null {
  if (!x) return null;
  let paro: EmpleoMuni['paro'] = null;
  const p = x.p;
  if (p && ok(p[0]) && p[0] >= 5) {
    const t = p[0];
    const e = meta.paro.espana;
    const ep = (k: string) => (e && e.total ? ((e[k] ?? NaN) / e.total) * 100 : null);
    paro = {
      total: t, antes: x.pa && ok(x.pa[0]) ? x.pa[0] : null,
      repartos: [
        { k: 'sexo', name: 'Por sexo', rows: filas(t, SEXO, [suma(p[4], p[5], p[6]), suma(p[1], p[2], p[3])], [ep('mujeres'), ep('hombres')]) },
        { k: 'edad', name: 'Por edad', rows: filas(t, EDAD, [suma(p[1], p[4]), suma(p[2], p[5]), suma(p[3], p[6])], [ep('menores_25'), null, null]) },
        { k: 'sector', name: 'Por sector del último empleo', rows: filas(t, SECTOR_PARO, [suma(p[10]), suma(p[8]), suma(p[9]), suma(p[7]), suma(p[11])], [ep('servicios'), ep('industria'), ep('construccion'), ep('agricultura'), ep('sin_empleo_anterior')]) },
      ],
    };
  }
  let contratos: EmpleoMuni['contratos'] = null;
  const c = x.c;
  if (c && ok(c[0]) && c[0] >= 5) {
    const t = c[0];
    const temporales = suma(c[2], c[5]);
    const indef = temporales == null || t - temporales < 5 ? null : t - temporales;
    contratos = {
      total: t, antes: x.ca && ok(x.ca[0]) ? x.ca[0] : null,
      indef, indefPct: pct(indef, t),
      repartos: [
        { k: 'tipo', name: 'Por tipo de contrato', rows: filas(t, [['indefinidos', 'Indefinidos'], ['temporales', 'Temporales']], [indef, temporales]) },
        { k: 'sexo', name: 'Por sexo', rows: filas(t, SEXO, [suma(c[4], c[5], c[6]), suma(c[1], c[2], c[3])]) },
        { k: 'sector', name: 'Por sector', rows: filas(t, SECTOR_CONTR, [suma(c[10]), suma(c[8]), suma(c[9]), suma(c[7])]) },
      ],
      doce: x.c12 ?? null, doceAntes: x.c12a ?? null,
    };
  }
  return paro || contratos ? { paro, contratos } : null;
}
