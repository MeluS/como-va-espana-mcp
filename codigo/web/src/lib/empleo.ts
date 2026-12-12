// Paro por sexo, edad y sector, y contratos, en un municipio (SEPE). Funciones puras: las usan la ficha del
// municipio (al construirla) y el servidor MCP. El fichero lo escribe ingest/scripts/empleo_municipios.py.

/** Cifras de un municipio tal como vienen: -1 es «menos de 5» (el SEPE no publica la cifra), -2 es una suma incompleta. */
export type EmpleoCrudo = { p?: number[]; pa?: number[]; c?: number[]; ca?: number[]; c12?: [number, number | null]; c12a?: [number, number | null] };
export type EmpleoMeta = {
  paro: { periodo: string; anterior: string; espana?: Record<string, number> };
  contratos: { periodo: string; anterior: string };
};

/**
 * Una fila de un reparto. Con `v` vacío, `menos5` dice si se sabe al menos que son menos de 5 (la casilla que el SEPE
 * oculta) o si no se puede saber (la fila suma varias casillas y alguna está oculta: «mujeres» son tres tramos de edad).
 * `es` es el porcentaje de España.
 */
export type Fila = { k: string; name: string; v: number | null; pct: number | null; menos5?: boolean; es?: number | null };
/** Lo que se escribe en una fila sin cifra. */
export const sinCifra = (x: Pick<Fila, 'menos5'>) => (x.menos5 ? 'menos de 5' : 'no se publica');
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
/** Con casillas ocultas (cada una, de 1 a 4), ¿se sabe al menos que la suma queda por debajo de 5? */
const seguroMenos5 = (v: (number | undefined)[]) => {
  if (v.includes(-2)) return false;
  const ocultas = v.filter((x) => !ok(x)).length;
  return ocultas > 0 && (v.filter(ok) as number[]).reduce((a, b) => a + b, 0) + 4 * ocultas < 5;
};
const pct = (v: number | null, total: number) => (v == null || !total ? null : (v / total) * 100);
/**
 * Las filas de un reparto que suma `total`; cada una es la suma de sus casillas. Si solo falta una fila, se calcula
 * restando; si sale menos de 5 se deja vacía, porque es justo la cifra que el SEPE no publica.
 */
function filas(total: number, defs: [string, string][], casillas: (number | undefined)[][], es?: (number | null | undefined)[]): Fila[] {
  const valores = casillas.map((c) => suma(...c));
  const resto = !casillas.some(c => c.includes(-2)) && valores.filter((x) => x == null).length === 1 ? total - valores.reduce<number>((a, x) => a + (x ?? 0), 0) : null;
  return valores.map((x, i) => {
    const v = x ?? (resto != null && resto >= 5 ? resto : null);
    return {
      k: defs[i][0], name: defs[i][1], v, pct: pct(v, total),
      ...(v == null ? { menos5: resto != null ? resto < 5 : seguroMenos5(casillas[i]) } : {}),
      ...(es ? { es: es[i] ?? null } : {}),
    };
  });
}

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
        { k: 'sexo', name: 'Por sexo', rows: filas(t, SEXO, [[p[4], p[5], p[6]], [p[1], p[2], p[3]]], [ep('mujeres'), ep('hombres')]) },
        { k: 'edad', name: 'Por edad', rows: filas(t, EDAD, [[p[1], p[4]], [p[2], p[5]], [p[3], p[6]]], [ep('menores_25'), null, null]) },
        { k: 'sector', name: 'Por sector del último empleo', rows: filas(t, SECTOR_PARO, [[p[10]], [p[8]], [p[9]], [p[7]], [p[11]]], [ep('servicios'), ep('industria'), ep('construccion'), ep('agricultura'), ep('sin_empleo_anterior')]) },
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
        { k: 'tipo', name: 'Por tipo de contrato', rows: [
          { k: 'indefinidos', name: 'Indefinidos', v: indef, pct: pct(indef, t), ...(indef == null ? { menos5: temporales != null } : {}) },
          { k: 'temporales', name: 'Temporales', v: temporales, pct: pct(temporales, t), ...(temporales == null ? { menos5: seguroMenos5([c[2], c[5]]) } : {}) },
        ] },
        { k: 'sexo', name: 'Por sexo', rows: filas(t, SEXO, [[c[4], c[5], c[6]], [c[1], c[2], c[3]]]) },
        { k: 'sector', name: 'Por sector', rows: filas(t, SECTOR_CONTR, [[c[10]], [c[8]], [c[9]], [c[7]]]) },
      ],
      doce: x.c12 ?? null, doceAntes: x.c12a ?? null,
    };
  }
  return paro || contratos ? { paro, contratos } : null;
}
