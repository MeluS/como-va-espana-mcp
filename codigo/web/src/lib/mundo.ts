// España frente a los países de la OCDE y del G20 (Banco Mundial, OCDE y FMI) y las previsiones del FMI.
// Funciones puras sobre los dos ficheros de data/mundo, que escribe ingest/scripts/mundo.py: las usan las páginas
// de /mundo/, las descargas y el servidor MCP.

export type SerieM = [number, number][];
export type IndM = {
  k: string; name: string; unit: string; decimals: number; better: 'up' | 'down' | 'neutral'; tema: string;
  source: string; source_url: string; codigo: string; nota?: string; media_ocde?: string;
  series: Record<string, SerieM>;
};
export type Comparativa = { updated_at: string; nota: string; paises: Record<string, string>; ocde: string[]; grupos: Record<string, string>; indicadores: IndM[] };

export type VarP = { k: string; name: string; unit: string; decimals: number; codigo: string; source_url: string; previsiones_desde: number; indicador?: string; series: Record<string, SerieM> };
export type Previsiones = { updated_at: string; fuente: string; fuente_url: string; edicion: string; publicado: string; previsiones_desde: number; nota: string; zonas: Record<string, string>; variables: VarP[] };

/** Un país en la clasificación: `year` es el año de su dato cuando no es el de España. */
export type FilaM = { code: string; name: string; v: number; year: number; es: boolean };
/** Una media de referencia. `propia`: media simple de los países de la OCDE con dato, calculada aquí. */
export type RefM = { k: string; name: string; v: number; year: number; propia?: number };
export type RankM = {
  ind: IndM; year: number; rows: FilaM[]; es: FilaM;
  /** Puesto de España de mayor a menor y contando desde el mejor (si el indicador tiene un sentido claro). */
  pos: number; fromBest: number | null; total: number;
  refs: RefM[];
};

/** Los temas, en el orden en que se enseñan. */
export const TEMAS_MUNDO: [string, string][] = [
  ['economia', 'Economía'], ['empleo', 'Empleo'], ['precios', 'Precios'], ['cuentas-publicas', 'Cuentas públicas'],
  ['sociedad', 'Población y sociedad'], ['servicios-publicos', 'Sanidad, educación e investigación'], ['energia-clima', 'Energía y clima'],
];

/** El indicador de la web que mide lo mismo con la fuente española o europea. */
export const EN_LA_WEB: Record<string, string> = {
  'pib-por-habitante': 'pib-per-capita', 'crecimiento-pib': 'pib-variacion-anual', 'salario-medio': 'salario-medio', exportaciones: 'exportaciones-pib',
  inflacion: 'ipc-general', 'tasa-de-paro': 'tasa-paro', 'paro-juvenil': 'tasa-paro-juvenil', 'deuda-publica': 'deuda-pib', 'saldo-publico': 'deficit-pib',
  'ingresos-por-impuestos': 'presion-fiscal', 'esperanza-de-vida': 'esperanza-vida', fecundidad: 'fecundidad', 'mayores-de-65': 'mayores-65-pct', gini: 'gini',
  homicidios: 'homicidios', 'gasto-educacion': 'gasto-educacion-pib', 'energia-renovable': 'renovables',
};

/** Cuántos años atrás se admite el dato de un país cuando no tiene el del año de España. */
const VENTANA = 3;
const ultimoHasta = (s: SerieM | undefined, tope: number): [number, number] | null => {
  if (!s) return null;
  for (let k = s.length - 1; k >= 0; k--) if (s[k][0] <= tope) return s[k][0] >= tope - VENTANA ? s[k] : null;
  return null;
};

/**
 * La clasificación de un indicador en el último año con dato de España. Cada país entra con su dato de ese año o,
 * si no lo tiene, con el más reciente de los tres años anteriores.
 */
export function rankingMundo(c: Comparativa, ind: IndM): RankM | null {
  const esp = ind.series.ESP;
  if (!esp?.length) return null;
  const year = esp[esp.length - 1][0];
  const rows: FilaM[] = [];
  for (const [code, name] of Object.entries(c.paises)) {
    const p = ultimoHasta(ind.series[code], year);
    if (p) rows.push({ code, name, v: p[1], year: p[0], es: code === 'ESP' });
  }
  rows.sort((a, b) => b.v - a.v || a.name.localeCompare(b.name, 'es'));
  const at = rows.findIndex((r) => r.es);
  if (at < 0) return null;
  const pos = at + 1;
  const fromBest = ind.better === 'neutral' ? null : ind.better === 'up' ? pos : rows.length - pos + 1;
  const refs: RefM[] = [];
  for (const [k, name] of Object.entries(c.grupos)) {
    const p = ultimoHasta(ind.series[k], year);
    if (p) refs.push({ k, name, v: p[1], year: p[0], ...(k === 'OCDE' && ind.media_ocde ? { propia: c.ocde.filter((x) => ind.series[x]?.some((q) => q[0] === p[0])).length } : {}) });
  }
  // Si el organismo no da una media de la OCDE reciente, la media simple de sus países con dato en esta clasificación.
  if (!refs.some((r) => r.k === 'OCDE')) {
    const de = rows.filter((r) => c.ocde.includes(r.code));
    if (de.length >= 30) refs.unshift({ k: 'OCDE', name: c.grupos.OCDE, v: de.reduce((a, r) => a + r.v, 0) / de.length, year, propia: de.length });
  }
  const orden = ['OCDE', 'UE', 'AVANZADAS', 'MUNDO'];
  refs.sort((a, b) => orden.indexOf(a.k) - orden.indexOf(b.k));
  return { ind, year, rows, es: rows[at], pos, fromBest, total: rows.length, refs };
}

/** «el 4.º más alto de 46» o, si el indicador tiene sentido claro, «el 4.º mejor dato de 46». */
export function puestoTexto(r: RankM): string {
  if (r.fromBest !== null) {
    if (r.fromBest === 1) return `el mejor dato de los ${r.total} países`;
    if (r.fromBest === r.total) return `el peor dato de los ${r.total} países`;
    return r.fromBest <= r.total / 2 ? `el ${r.fromBest}.º mejor dato de ${r.total} países` : `el ${r.total - r.fromBest + 1}.º peor dato de ${r.total} países`;
  }
  if (r.pos === 1) return `el valor más alto de los ${r.total} países`;
  if (r.pos === r.total) return `el valor más bajo de los ${r.total} países`;
  return r.pos <= r.total / 2 ? `el ${r.pos}.º valor más alto de ${r.total} países` : `el ${r.total - r.pos + 1}.º más bajo de ${r.total} países`;
}

/** La serie de un país o de una media como puntos anuales, para las gráficas. */
export const puntosDe = (s: SerieM | undefined): { t: string; v: number }[] => (s ?? []).map(([y, v]) => ({ t: String(y), v }));

/** La unidad en corto para poner detrás de una cifra: «%», «años», «$»... */
export function unidadCorta(unit: string): string {
  if (unit.startsWith('%')) return '%';
  if (unit.startsWith('dólares')) return '$';
  if (unit === 'de 0 a 100') return '';
  return unit;
}

const num = (v: number, d: number) => new Intl.NumberFormat('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' } as Intl.NumberFormatOptions).format(Math.abs(v) < 0.5 / 10 ** d ? 0 : v);

/** Una cifra con su unidad en corto: «10,4 %», «59.868 $», «83,9 años». */
export function valorM(v: number, ind: { unit: string; decimals: number }): string {
  const u = unidadCorta(ind.unit);
  const n = num(v, ind.decimals);
  return !u || u.startsWith('por ') ? n : `${n} ${u === 'toneladas' ? 't' : u}`;
}
