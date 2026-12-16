import { esMediaNominalPension } from './pensiones-nominales.ts';
// Funciones puras, compartidas por el servidor (build) y el navegador.
import dirce from '../../../ingest/ruptura-dirce.json' with { type: 'json' };
import type { ComparacionInterior } from './balance-interior';
export type Point = { edicion_bde?: string; comparacion_interior?: ComparacionInterior; t: string; v: number; calculo?: { numerador: number; denominador: number; escala: number; periodo_denominador?: string }; origen?: import('../../../ingest/src/types').OrigenObservacion; obs_status_ocde?: 'B'; marca_eurostat?: string; s?: 'provisional' | 'avance' | 'estimado' | 'previsión' };

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const TRIM = ['primer', 'segundo', 'tercer', 'cuarto'];

/** Convierte un periodo en un número de año con decimales, para situarlo en el eje. */
export function tNum(t: string): number {
  const y = Number(t.slice(0, 4));
  if (t.length === 4) return y;
  if (t[5] === 'Q') return y + (Number(t[6]) - 1) / 4;
  if (t[5] === 'S') return y + (Number(t[6]) - 1) / 2;
  const m = Number(t.slice(5, 7));
  if (t.length === 7) return y + (m - 1) / 12;
  const d = Number(t.slice(8, 10));
  return y + (m - 1) / 12 + (d - 1) / 372;
}

export function periodLabel(t: string, short = false): string {
  const y = t.slice(0, 4);
  if (t.length === 4) return y;
  if (t[5] === 'Q') return short ? `T${t[6]} ${y}` : `${TRIM[Number(t[6]) - 1]} trimestre de ${y}`;
  if (t[5] === 'S') return short ? `S${t[6]} ${y}` : `${t[6] === '1' ? 'primer' : 'segundo'} semestre de ${y}`;
  const mes = MESES[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${mes.slice(0, 3)} ${y}` : `${mes} de ${y}`;
  const d = Number(t.slice(8, 10));
  return short ? `${d} ${mes.slice(0, 3)} ${y}` : `${d} de ${mes} de ${y}`;
}

/**
 * Periodo de un dato tal como hay que leerlo. La población de un trimestre es la de su primer día:
 * se escribe «1 de octubre de 2026», no «cuarto trimestre de 2026».
 */
export function periodOf(i: { moment?: string } | null | undefined, t: string, short = false): string {
  if (i?.moment === 'curso' && t.length === 4) { const yy = String((Number(t) + 1) % 100).padStart(2, '0'); return short ? `${t}-${yy}` : `curso ${t}-${yy}`; }
  if (i?.moment === 'inicio' && t.length === 4) return periodLabel(`${t}-01-01`, short);
  if (i?.moment === 'inicio' && t[5] === 'Q') return periodLabel(`${t.slice(0, 4)}-${String((Number(t[6]) - 1) * 3 + 1).padStart(2, '0')}-01`, short);
  return periodLabel(t, short);
}

/**
 * Meses que cubre un dato trimestral o semestral: «octubre a diciembre de 2025» para el cuarto trimestre de 2025.
 * Para un dato mensual, diario o anual no hace falta (el periodo ya dice el mes o el año), y tampoco si el dato es
 * el de un día concreto (`moment: 'inicio'`, que ya se escribe «1 de octubre de 2025»).
 */
export function mesesDe(i: { moment?: string } | null | undefined, t: string): string | null {
  if (i?.moment === 'inicio' || t.length !== 7 || (t[5] !== 'Q' && t[5] !== 'S')) return null;
  const n = Number(t[6]);
  const [a, b] = t[5] === 'Q' ? [(n - 1) * 3, n * 3 - 1] : [(n - 1) * 6, n * 6 - 1];
  if (!(a >= 0 && b <= 11)) return null;
  return `${MESES[a]} a ${MESES[b]} de ${t.slice(0, 4)}`;
}

/** Último día del periodo de un dato («2024» acaba el 31 de diciembre de 2024). */
export function finPeriodo(t: string): Date {
  const y = Number(t.slice(0, 4));
  if (t.length === 4) return new Date(Date.UTC(y, 11, 31));
  if (t[5] === 'Q') return new Date(Date.UTC(y, Number(t[6]) * 3, 0));
  if (t[5] === 'S') return new Date(Date.UTC(y, Number(t[6]) * 6, 0));
  const m = Number(t.slice(5, 7));
  if (t.length === 7) return new Date(Date.UTC(y, m, 0));
  return new Date(Date.UTC(y, m - 1, Number(t.slice(8, 10))));
}

/** Días completos desde el primer día posterior al periodo, incluidos los semestres. */
export function diasTrasPeriodo(t: string, hoy: Date = new Date()): number {
  return Math.floor((hoy.getTime() - finPeriodo(t).getTime()) / 86400000) - 1;
}

/** Meses enteros entre el final del periodo del dato y hoy. */
export function mesesDesde(t: string, hoy: Date = new Date()): number {
  return Math.max(0, Math.floor((hoy.getTime() - finPeriodo(t).getTime()) / (30.44 * 86400000)));
}

/** Un dato es «antiguo» si su periodo acabó hace más de un año: entonces el año se marca en amarillo. */
export function datoAntiguo(t: string, hoy: Date = new Date()): boolean {
  return mesesDesde(t, hoy) >= 12;
}

/** «hace más de 2 años», «hace 14 meses»: cuánto hace que acabó el periodo del dato. */
export function haceCuanto(t: string, hoy: Date = new Date()): string {
  const m = mesesDesde(t, hoy);
  if (m < 1) return 'este mes';
  if (m < 18) return m === 1 ? 'hace un mes' : `hace ${m} meses`;
  const a = Math.floor(m / 12);
  return m % 12 >= 6 ? `hace casi ${a + 1} años` : `hace ${a === 1 ? 'más de un año' : `más de ${a} años`}`;
}

/**
 * Etiqueta corta del periodo para ponerla junto a la cifra, tan visible como ella: «2024», «oct 2026».
 * Si el dato es antiguo dice «Dato de 2024», para que nadie lo tome por el de este año.
 */
export function etiquetaPeriodo(i: { moment?: string } | null | undefined, t: string, hoy: Date = new Date()): string {
  const p = cap(periodOf(i, t, true));
  return datoAntiguo(t, hoy) ? `Dato de ${periodOf(i, t, true)}` : p;
}

/** «Dato de 2024», «Dato de octubre de 2026», «Dato del curso 2024-25». */
export const datoDe = (periodo: string): string => `Dato ${periodo.startsWith('curso ') ? 'del' : 'de'} ${periodo}`;

/** Signo de un cambio, mirando el valor ya redondeado: lo que se queda en cero no lleva signo. */
export function signOf(v: number, decimals = 1): '+' | '−' | '' {
  if (Math.abs(v) < 0.5 / 10 ** decimals) return '';
  return v > 0 ? '+' : '−';
}

// Las fichas municipales repiten los mismos formatos cientos de miles de veces.
// Reutilizar el formateador, nunca el valor de una cifra.
const formatos = new Map<number, Intl.NumberFormat>();
export function cifraAgrupada(v: number, decimals = 0): string {
  let formato = formatos.get(decimals);
  if (!formato) {
    formato = new Intl.NumberFormat('es-ES', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: 'always',
    } as Intl.NumberFormatOptions);
    if (Number.isInteger(decimals)) formatos.set(decimals, formato);
  }
  return formato.format(v);
}

export function fmtNumber(v: number, decimals = 1): string {
  // Un valor que se redondea a cero sale como «0,0», no como «−0,0».
  return cifraAgrupada(Math.abs(v) < 0.5 / 10 ** decimals ? 0 : v, decimals);
}

/** Valor con su unidad. Los números de millones se abrevian: 49,3 M. */
export function fmtValue(v: number, unit: string, decimals = 1, compact = true): string {
  if (compact && Math.abs(v) >= 1e6) {
    const u = unit === '%' ? ' %' : unit ? ` ${unit}` : '';
    return `${fmtNumber(v / 1e6, Math.abs(v) >= 1e8 ? 0 : 1)} M${u}`;
  }
  const n = fmtNumber(v, decimals);
  if (!unit) return n;
  return `${n} ${unit}`;
}

export const esVut = (id: string) => id === 'viviendas-turisticas' || id === 'viviendas-turisticas-pct';

/** Mismo mes observado y misma base censal cuando se comparan porcentajes. */
export function observacionesVut(id: string, puntos: Point[]): Point[] {
  const ultimo = puntos.at(-1)?.t;
  if (!ultimo) return [];
  return puntos.filter(p => p.t.slice(5) === ultimo.slice(5) &&
    (id !== 'viviendas-turisticas-pct' || ultimo < '2023-08' || p.t >= '2023-08'));
}

/** El punto de hace un año respecto al último, o null si no hay. */
export function yearAgo(points: Point[], id?: string): Point | null {
  if (points.length < 2) return null;
  const last = points[points.length - 1];
  const targetYear = Number(last.t.slice(0, 4)) - 1;
  let target = `${targetYear}${last.t.slice(4)}`;
  // OMIE cotiza todos los días. Un hueco (o un 29 de febrero sin aniversario) no tiene sustituto.
  if (id === dirce.indicador && target < dirce.periodo && last.t >= dirce.periodo) return null;
  if (id === 'viviendas-turisticas-pct' && target < '2023-08' && last.t >= '2023-08') return null;
  if (id === 'precio-electricidad' || id === 'precio-luz-pvpc' || last.t.length !== 10) return points.find((p) => p.t === target) ?? null;
  // El aniversario del 29 de febrero es el último día de febrero del año anterior.
  if (target.endsWith('-02-29')) target = `${targetYear}-02-28`;
  // Festivos, fines de semana y series semanales: el día más cercano en una semana.
  // Los puntos están ordenados: a igualdad de distancia se conserva el anterior.
  const day = Date.parse(target);
  const aWeek = 7 * 86400000;
  const from = new Date(day - aWeek).toISOString().slice(0, 10);
  let nearest: Point | null = null;
  let distance = Infinity;
  for (const p of points) {
    if (p.t < from || p.t.length !== 10) continue;
    if (p.t === target) return p;
    const diff = Math.abs(Date.parse(p.t) - day);
    if (diff <= aWeek && diff < distance) { nearest = p; distance = diff; }
    if (p.t > target) break;
  }
  return nearest;
}

const ECV_ALQUILER = new Set(['alquiler-esfuerzo', 'alquiler-sobrecarga', 'alquiler-riesgo-pobreza', 'alquiler-retrasos']);
export const esEstimacionAlquiler = (id?: string) => !!id && ECV_ALQUILER.has(id);
export const AVISO_CAMBIO_ECV = 'Cada año tiene su propio margen de error. Falta una estimación de la incertidumbre del cambio entre los dos años.';

export type Delta = { text: string; dir: 'up' | 'down' | 'flat'; tone: 'good' | 'bad' | 'neutral'; ref: string };

export function computeDelta(
  points: Point[],
  opts: { id?: string; unit: string; decimals?: number; better?: string; delta?: string },
): Delta | null {
  const prev = yearAgo(points, opts.id);
  if (!prev) return null;
  const last = points[points.length - 1];
  const mode = opts.delta ?? (opts.unit === '%' ? 'pp' : 'pct');
  const dec = opts.decimals ?? 1;
  let diff: number;
  let text: string;
  if (mode === 'pp') {
    diff = last.v - prev.v;
    const abs = fmtNumber(Math.abs(diff), Math.min(dec, 2));
    // En grados, la diferencia va en grados («1,2 °C»), no en puntos.
    text = opts.unit === '°C' ? `${abs} °C` : `${abs} ${Math.abs(diff) === 1 ? 'punto' : 'puntos'}`;
    if (Math.abs(diff) < 0.5 * 10 ** -dec) diff = 0;
  } else {
    if (prev.v === 0) return null;
    diff = ((last.v - prev.v) / Math.abs(prev.v)) * 100;
    text = `${fmtNumber(Math.abs(diff), 1)} %`;
    if (Math.abs(diff) < 0.05) diff = 0;
  }
  const dir = diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat';
  if (esEstimacionAlquiler(opts.id)) {
    const diferencia = dir === 'flat' ? '0 puntos' : `${dir === 'up' ? '+' : '−'}${text}`;
    return { text: `Cambio estimado en un año: ${diferencia} (sin margen del cambio)`, dir, tone: 'neutral', ref: periodLabel(prev.t, true) };
  }
  if (opts.id?.startsWith('fondos-cohesion-pagado')) {
    const diferencia = dir === 'flat' ? 'Sin cambios' : `${dir === 'up' ? '+' : '−'}${text}`;
    return { text: `${diferencia} respecto al acumulado al cierre de ${prev.t}`, dir, tone: 'neutral', ref: prev.t };
  }
  if (opts.id && esMediaNominalPension(opts.id)) {
    const cambio = dir === 'flat' ? 'Sin cambios' : `${dir === 'up' ? 'Sube' : 'Baja'} ${text}`;
    return { text: `${cambio} en términos nominales en un año`, dir, tone: 'neutral', ref: periodLabel(prev.t, true) };
  }
  const better = opts.better ?? 'neutral';
  const tone = dir === 'flat' || better === 'neutral' ? 'neutral' : dir === better ? 'good' : 'bad';
  // El déficit se guarda en negativo: «sube 0,8 puntos» de −3,2 a −2,4 se lee al revés de lo que pasa.
  if (opts.id?.startsWith('deficit-') && last.v < 0 && prev.v < 0 && dir !== 'flat')
    return { text: `El déficit ${dir === 'up' ? 'se reduce' : 'aumenta'} ${text} en un año`, dir, tone, ref: periodLabel(prev.t, true) };
  const word = dir === 'up' ? 'Sube' : dir === 'down' ? 'Baja' : 'Sin cambios';
  const arrow = dir === 'up' ? '▲ ' : dir === 'down' ? '▼ ' : '';
  return {
    text: (dir === 'flat' ? 'Sin cambios en un año' : `${arrow}${word} ${text} en un año`) +
      (opts.id?.startsWith('criminalidad-') ? ' entre cierres publicados (doce meses)' : ''),
    dir,
    tone,
    ref: periodLabel(prev.t, true),
  };
}

/** Número y unidad por separado, para poder dar menos peso a la unidad. */
export function splitValue(v: number, unit: string, decimals = 1): { num: string; unit: string } {
  // «Miles de personas» se enseña en personas: 22.852,6 miles son 22,9 M.
  if (unit === 'miles de toneladas de CO₂ equivalente' && Math.abs(v) >= 1000)
    return { num: fmtNumber(v / 1000, 1), unit: 'millones de toneladas de CO₂ equivalente' };
  if (unit.startsWith('miles de ') && !unit.includes('€')) return splitValue(v * 1000, unit.slice(9), 0);
  if (Math.abs(v) >= 1e6) return { num: fmtNumber(v / 1e6, Math.abs(v) >= 1e8 ? 0 : 1), unit: unit === '€' ? 'M€' : 'M' };
  const count = ['personas', 'hipotecas', 'viviendas', 'sociedades', 'pacientes', 'pensiones', 'asuntos', 'contratos'].includes(unit) || / en 12 meses$/.test(unit);
  const SHORT: Record<string, string> = { 'puntos básicos': 'pb', '€/m² al mes': '€/m²', 'dólares por euro': '$', 'toneladas por habitante': 't/hab.', 'UE = 100': '', 'miles de millones €': 'mil M€', 'millones €': 'M€' };
  // Las unidades que son una frase («casos por 100.000 habitantes») no van junto a la cifra: se dicen aparte.
  const phrase = unit.startsWith('índice') || unit.startsWith('por ') || (unit.includes(' por ') && !(unit in SHORT));
  const u = phrase || count ? '' : unit in SHORT ? SHORT[unit] : unit;
  return { num: fmtNumber(v, Math.abs(v) >= 1000 ? 0 : decimals), unit: u };
}

/** Valor corto para columnas estrechas: las unidades largas («por 1.000 habitantes») se quitan y van aparte. */
export function shortValue(v: number, unit: string, decimals = 1): string {
  const x = splitValue(v, unit.startsWith('%') ? '%' : unit, decimals);
  return x.unit ? `${x.num} ${x.unit}` : x.num;
}

/** Fecha larga: 30 de noviembre de 2026. */
export function fmtDate(iso: string | null | undefined, short = false): string {
  if (!iso) return '';
  const y = Number(iso.slice(0, 4));
  const m = Number(iso.slice(5, 7));
  const d = Number(iso.slice(8, 10));
  if (!y || !m || !d) return iso;
  return short ? `${d} ${MESES[m - 1].slice(0, 3)} ${y}` : `${d} de ${MESES[m - 1]} de ${y}`;
}

/** Hora y fecha en la hora peninsular, para las noticias. */
export function fmtDateTime(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' }).format(dt);
}

/** Millones de euros con separador de miles: 485.986. */
export function fmtMillions(eur: number): string {
  return fmtNumber(eur / 1e6, 0);
}

export function cap(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

/** Que una cifra no se separe de su unidad al final de la línea: «23,33 %», «29.540 €», «2,09 puntos». */
export function keepUnits(s: string): string {
  return s.replace(/(\d) (?=(%|€|\$|puntos?|millones|días|años|veces|hijos)(?![\p{L}]))/gu, '$1\u00a0');
}
