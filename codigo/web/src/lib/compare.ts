// Comparaciones entre España y la UE, y clasificaciones por territorio.
import type { Indicator, Region } from './data';
import { loadSeries, loadEu, loadRegions, readData, placeName } from './data';
import { fmtNumber, tNum, type Point } from './format';
import { clasificarPaises } from './ranking-paises';
import { slugOf } from './municipios';

export type EuPair = { indicator: Indicator; es: Point; eu: Point; samePeriod: boolean; diffText: string; tone: 'good' | 'bad' | 'neutral' };

const ediciones = new Map<string,string | undefined>();
function edicion(fichero: string) {
  if (!ediciones.has(fichero)) ediciones.set(fichero, readData<{updated_at?: string}>('series/' + fichero + '.json')?.updated_at);
  return ediciones.get(fichero);
}

/** Serie española utilizable para calcular una brecha con la definición europea. */
export function espanaComparable(i: Indicator): Point[] | null {
  const ref = i.series_eu?.[0];
  if (!ref) return null;
  const captura = edicion(i.id + '.eu');
  if (!captura || captura !== edicion(['ipc-general', 'precio-vivienda'].includes(i.id) ? i.id + '.paises' : i.id)) return null;
  if (ref.org === 'Eurostat' && ((i.id === 'precio-vivienda' && ref.code.startsWith('prc_hpi_q ')) || (i.id === 'ipc-general' && ref.code.startsWith('prc_hicp_minr '))))
    return loadRegions(i.id, 'paises').find(r => r.code === 'ES')?.points ?? [];
  const es = i.series?.[0];
  if (es?.org === 'Eurostat' && es.org === ref.org &&
      es.code.includes('geo=ES)') && es.code.replace('geo=ES)', 'geo=EU27_2020)') === ref.code)
    return loadSeries(i.id).points;
  return null;
}

/** Último periodo en el que hay dato de España y de la UE. Si no coinciden, el último de cada una. */
export function euPair(i: Indicator): EuPair | null {
  const comparable = espanaComparable(i);
  const es = comparable ?? loadSeries(i.id).points;
  const eu = loadEu(i.id);
  if (!es.length || !eu.length) return null;
  const byT = new Map(es.map((p) => [p.t, p]));
  let a = es[es.length - 1];
  let b = eu[eu.length - 1];
  let same = a.t === b.t;
  if (!same) {
    for (let k = eu.length - 1; k >= 0; k--) {
      const m = byT.get(eu[k].t);
      if (m) { a = m; b = eu[k]; same = true; break; }
    }
  }
  if (!comparable || !same) return { indicator: i, es: a, eu: b, samePeriod: same,
    diffText: 'España: ' + (comparable ? 'Eurostat' : i.source) + ' · UE: ' + (i.series_eu?.[0]?.org ?? 'serie europea'), tone: 'neutral' };
  const pp = (i.delta ?? (i.unit.startsWith('%') ? 'pp' : 'pct')) === 'pp' || i.unit.startsWith('%');
  const d = a.v - b.v;
  if (!pp && b.v === 0 && d !== 0) return {indicator:i, es:a, eu:b, samePeriod:same, diffText:'Eurostat · Base europea igual a cero', tone:'neutral'};
  const abs = pp ? `${fmtNumber(Math.abs(d), i.decimals ?? 1)} ${Math.abs(d) === 1 ? 'punto' : 'puntos'}` : `${fmtNumber(Math.abs((d / Math.abs(b.v || 1)) * 100), 1)} %`;
  const flat = Math.abs(d) < 0.5 * 10 ** -(i.decimals ?? 1);
  const dir = d > 0 ? 'up' : 'down';
  const tone = flat || !i.better || i.better === 'neutral' ? 'neutral' : dir === i.better ? 'good' : 'bad';
  return { indicator: i, es: a, eu: b, samePeriod: same, diffText: 'Eurostat · ' + (flat ? 'Igual que la UE' : `${abs} ${d > 0 ? 'más' : 'menos'} que la UE`), tone };
}

export type RankRow = Point & { name: string; code: string; es?: boolean };

/** Último dato de cada territorio, de mayor a menor. Solo los que tienen el periodo más reciente. */
export function ranking(id: string, level: 'ccaa' | 'prov' | 'muni' = 'ccaa', regions?: Region[]): { rows: RankRow[]; t: string } | null {
  const regs = regions ?? loadRegions(id, level);
  if (!regs.length) return null;
  const ultimos = regs.flatMap(r => {
    const p = r.points.at(-1);
    return p ? [{ name: placeName(r.name), code: r.code, ...p }] : [];
  });
  const lastT = ultimos.reduce((t, p) => p.t > t ? p.t : t, '');
  const rows = ultimos.filter(p => p.t === lastT && Number.isFinite(p.v)).sort((a, b) => b.v - a.v);
  return rows.length ? { rows, t: lastT } : null;
}

export function countryRanking(i: Indicator, periodo?: string) {
  return clasificarPaises(i, loadRegions(i.id, 'paises'), periodo);
}

/** Inserta la fila de España en su sitio dentro de una clasificación (solo para tasas y medias, no para totales). */
export function withSpain(rows: RankRow[], t: string, es: Point[]): RankRow[] {
  const p = es.find((x) => x.t === t);
  if (!p) return rows;
  const out = rows.slice();
  const at = out.findIndex((r) => r.v < p.v);
  out.splice(at < 0 ? out.length : at, 0, { name: 'España', code: 'ES', v: p.v, t, es: true });
  return out;
}

/** Los totales (personas, hipotecas, viviendas...) se suman entre territorios: España no es comparable como una fila más. */
/** Sumas (el dato de España es el de todos los territorios juntos): no se pone España en la lista de territorios. */
const SUMAS = new Set(['exportaciones-bienes', 'importaciones-bienes', 'saldo-comercial-bienes', 'antenas-5g']);
/** Medias que van en «personas» y no se suman: el tamaño medio del hogar (personas por hogar). */
const NO_SUMAS = new Set(['tamano-hogar']);
export function isTotal(i: Indicator): boolean {
  if (NO_SUMAS.has(i.id)) return false;
  return ['personas', 'hipotecas', 'viviendas', 'sociedades'].includes(i.unit) || SUMAS.has(i.id);
}

// --- España frente a cada país de la UE ---

const paisesCache = new Map<string, Region[]>();
const paisesOf = (id: string): Region[] => {
  let r = paisesCache.get(id);
  if (!r) paisesCache.set(id, (r = loadRegions(id, 'paises')));
  return r;
};

export type Country = { code: string; name: string; slug: string; href: string };
let countriesCache: Country[] | null = null;

/** Los países de la UE con algún dato, sin España, por orden alfabético. */
export function countryList(catalog: Indicator[]): Country[] {
  if (countriesCache) return countriesCache;
  const names = new Map<string, string>();
  for (const i of catalog) if (i.has_paises) for (const r of paisesOf(i.id)) if (r.code !== 'ES') names.set(r.code, r.name);
  countriesCache = [...names]
    .map(([code, name]) => ({ code, name, slug: slugOf(name), href: `/europa/${slugOf(name)}/` }))
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
  return countriesCache;
}

export type CountryPair = {
  indicator: Indicator;
  t: string;
  es: number;
  other: number;
  estadoEs?: Point['s'];
  estadoOtro?: Point['s'];
  /** Para España: mejor, peor o sin sentido claro (o empate). */
  tone: 'good' | 'bad' | 'neutral';
  flat: boolean;
  /** Decimales con los que se pinta: los del indicador, o menos si el dato no los trae. */
  dec: number;
  diffShort: string;
  diffText: string;
  /** Puesto de cada uno entre los países con dato en ese periodo, contando desde el mejor. Solo con sentido claro. */
  posEs: number | null;
  posOther: number | null;
  total: number;
  esPoints: Point[];
  otherPoints: Point[];
};

/** Un dato de hace más de estos años no se compara: uno de los dos países ha dejado de publicarlo. */
const MAX_LAG = 3;

/**
 * España y otro país en el último periodo en el que los dos tienen dato, con la misma fuente para ambos.
 * El dato de España es el de la tabla de países (Eurostat casi siempre), no el de la fuente nacional.
 */
export function countryPair(i: Indicator, code: string, name: string): CountryPair | null {
  const regs = paisesOf(i.id);
  const es = regs.find((r) => r.code === 'ES');
  const ot = regs.find((r) => r.code === code);
  if (!es || !ot) return null;
  const byT = new Map(ot.points.map((p) => [p.t, p]));
  let t: string | null = null;
  for (let k = es.points.length - 1; k >= 0; k--) if (byT.has(es.points[k].t)) { t = es.points[k].t; break; }
  if (!t || tNum(es.points[es.points.length - 1].t) - tNum(t) > MAX_LAG) return null;
  const puntoEs = es.points.find((p) => p.t === t)!;
  const puntoOtro = byT.get(t)!;
  const a = puntoEs.v;
  const b = puntoOtro.v;
  const pp = (i.delta ?? (i.unit.startsWith('%') ? 'pp' : 'pct')) === 'pp' || i.unit.startsWith('%');
  const d = a - b;
  // Eurostat suele dar un decimal menos que la fuente nacional: no se pintan ceros que no están en el dato.
  const places = (v: number) => (String(v).split('.')[1] ?? '').length;
  const dec = Math.min(i.decimals ?? 1, Math.max(places(a), places(b)));
  const abs = pp ? `${fmtNumber(Math.abs(d), dec)} ${fmtNumber(Math.abs(d), dec) === '1' ? 'punto' : 'puntos'}` : `${fmtNumber(Math.abs((d / Math.abs(b || 1)) * 100), 1)} %`;
  const flat = Math.abs(d) < 0.5 * 10 ** -dec;
  const clear = !!i.better && i.better !== 'neutral';
  const tone = flat || !clear ? 'neutral' : (d > 0 ? 'up' : 'down') === i.better ? 'good' : 'bad';
  const vals = regs.map((r) => r.points.find((p) => p.t === t)?.v).filter((v): v is number => v !== undefined);
  const pos = (v: number) => (!clear ? null : 1 + vals.filter((x) => (i.better === 'up' ? x > v : x < v)).length);
  return {
    indicator: i, t, es: a, other: b, estadoEs: puntoEs.s, estadoOtro: puntoOtro.s, tone, flat,
    dec,
    diffShort: flat ? 'Igual' : `${abs} ${d > 0 ? 'más' : 'menos'}`,
    diffText: flat ? `Igual que ${name}` : `${abs} ${d > 0 ? 'más' : 'menos'} que ${name}`,
    posEs: pos(a), posOther: pos(b), total: vals.length,
    esPoints: es.points, otherPoints: ot.points,
  };
}

/** Última observación que publican las dos series para el mismo periodo. */
export function ultimoPeriodoComun(a: { t: string; v: number }[], b: { t: string; v: number }[]) {
  const porPeriodo = new Map(b.map(p => [p.t, p.v]));
  for (let i = a.length - 1; i >= 0; i--) {
    const otro = porPeriodo.get(a[i].t);
    if (otro !== undefined) return { t: a[i].t, primero: a[i].v, segundo: otro };
  }
  return null;
}
