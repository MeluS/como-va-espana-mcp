import { avisoEurostat } from './metodologia-eurostat';
import { notaMetodoAEAT } from './rupturas';
// Geometría y dibujo de las gráficas de líneas. Lo usan el servidor (al generar la web)
// y el navegador (para ajustar la gráfica al ancho real y responder al cursor).
import { tNum, fmtNumber, fmtValue, periodOf, type Point } from './format';
import { flagOf, flagSvg, FLAG_H, type FlagKind } from './flags';
import { valorG, cortoG, periodoG, lenguaEje, txG, type FmtGrafica } from './grafica-lengua';

export type LineData = { es: Point[]; eu?: Point[] };
export type LineOpts = {
  /** Primera observación de una nueva definición; interrumpe el trazo entre los dos segmentos. */
  corte?: string;
  unit: string;
  decimals: number;
  /** «inicio» si el dato de un trimestre es el de su primer día (la población). */
  moment?: string;
  /** Año desde el que se dibuja. */
  from?: number | null;
  /** Hasta cuándo se dibuja (año con decimales); sin valor, hasta el último dato. */
  to?: number | null;
  showEu?: boolean;
  height?: number;
  esLabel?: string;
  euLabel?: string;
  aria?: string;
  titulo?: string;
  /** Descripción del rango dibujado, activada solo por el histórico LGTBI+. */
  ariaSerieVisible?: string;
  /** Etapas de gobierno para la franja superior y la lectura con el cursor. */
  govs?: Gov[];
  /** «auto» dibuja la franja solo si en el periodo hubo más de un presidente; «always», siempre. */
  govBand?: 'auto' | 'always';
  /** Periodo que se resalta con un fondo suave (años con decimales; sin fin, hasta el último dato). */
  mark?: { a: number; b: number | null };
  /** Sucesos que se señalan con una raya y su número; la lista con los nombres va fuera de la gráfica. */
  events?: { t: number; label: string }[];
  /** Ficha del indicador (gráfica A del lienzo, elegida el 4-12-2026): área amarilla bajo España,
   * máximo y mínimo del periodo señalados y la última cifra en un recuadro. */
  realce?: boolean;
  /** Portada (versión C del lienzo, 9-12-2026): sombrea la distancia entre España y la UE en los periodos que
   * tienen las dos y pone una raya en el último periodo común si España ya tiene uno más reciente. */
  comun?: boolean;
  /** Cifras y meses en otra lengua (el comparador en inglés, catalán, gallego o euskera). Sin él, en castellano. */
  lengua?: LenguaGrafica;
  /** La gráfica de líneas en inglés, catalán, gallego o euskera (lib/grafica-lengua.ts). Sin él, en castellano. */
  fmt?: FmtGrafica;
};
/** Cómo escribir las cifras y los meses en otra lengua: número con decimales, «%» delante o detrás y meses cortos. */
export type LenguaGrafica = { num: (v: number, dec: number) => string; pct: (n: string) => string; mes: string[]; vacio: string };
/** Una etapa de gobierno: apellido del presidente, siglas de su partido, años de inicio y fin (con decimales) y el color del partido, si se conoce. */
export type Gov = { n: string; p: string; a: number; b: number | null; c?: string };

/** Blanco o tinta, lo que mejor se lea sobre un color. */
function inkOn(color: string): string {
  const n = parseInt(color.slice(1), 16);
  const lin = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.057 ? '#fff' : '#111314';
}

export function govAt(govs: Gov[] | undefined, t: number): Gov | null {
  if (!govs) return null;
  for (const g of govs) if (t >= g.a - 1e-6 && t < (g.b ?? Infinity)) return g;
  return null;
}

const BAND = 22;

/** Franja con quién presidía el Gobierno: un tramo por etapa, con su nombre si cabe, y una raya en cada cambio. */
function govBand(govs: Gov[], t0: number, t1: number, X: (t: number) => number, top: number, bottom: number): string {
  let s = '';
  govs.forEach((g, k) => {
    const x0 = X(Math.max(g.a, t0));
    const x1 = X(Math.min(g.b ?? Infinity, t1));
    const w = x1 - x0;
    if (w <= 0) return;
    // Cada tramo va del color de su partido; sin color conocido, en dos grises alternos.
    s += `<rect class="gov gov-${k % 2 ? 'b' : 'a'}"${g.c ? ` style="fill:${g.c}"` : ''} x="${x0.toFixed(1)}" y="${top - BAND}" width="${Math.max(0.5, w - (g.c ? 1 : 0)).toFixed(1)}" height="16"/>`;
    if (g.a > t0 + 1e-6) s += `<line class="gov-line" x1="${x0.toFixed(1)}" x2="${x0.toFixed(1)}" y1="${top - BAND}" y2="${bottom}"/>`;
    const label = [`${g.n} · ${g.p}`, g.n, g.p].find((l) => l.length * 6.1 + 8 <= w);
    if (label) s += `<text class="gov-name"${g.c ? ` style="fill:${inkOn(g.c)}"` : ''} x="${(x0 + w / 2).toFixed(1)}" y="${top - BAND + 11.5}" text-anchor="middle">${esc(label)}</text>`;
  });
  return s;
}
export type LineMeta = { left: number; right: number; top: number; bottom: number; t0: number; t1: number; lo: number; hi: number; width: number; height: number };

export function niceStep(span: number, count: number): number {
  const raw = span / Math.max(1, count);
  const pow = 10 ** Math.floor(Math.log10(raw));
  const n = raw / pow;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * pow;
}

export function niceTicks(lo: number, hi: number, count = 4): number[] {
  if (!(hi > lo)) { hi = lo + 1; }
  const step = niceStep(hi - lo, count);
  const start = Math.floor(lo / step + 1e-9) * step;
  const end = Math.ceil(hi / step - 1e-9) * step;
  const out: number[] = [];
  for (let v = start; v <= end + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : Number(v.toPrecision(12)));
  return out;
}

function tickLabel(v: number, step: number, unit: string, lengua?: LenguaGrafica): string {
  const abs = Math.abs(v);
  const num = lengua?.num ?? fmtNumber;
  if (abs >= 1e6 || step >= 1e6) return `${num(v / 1e6, step < 1e6 ? 1 : 0)} M`;
  // Los decimales que hacen falta para que dos marcas no se lean igual (paso 0,25 → dos decimales; 2,5 → uno).
  const mag = Math.floor(Math.log10(step) + 1e-9);
  const half = Math.abs(step / 10 ** mag - 2.5) < 1e-6 ? 1 : 0;
  const dec = Math.min(3, Math.max(0, -mag + half));
  if (lengua) return unit.startsWith('%') ? lengua.pct(num(v, dec)) : num(v, dec);
  return fmtNumber(v, dec) + (unit.startsWith('%') ? ' %' : '');
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// La cifra y el periodo en la lengua de la gráfica: sin `fmt`, exactamente lo de siempre (fmtValue y periodOf).
const valT = (o: { fmt?: FmtGrafica }, v: number, unit: string, dec = 1, compact = true) => (o.fmt ? valorG(o.fmt, v, unit, dec, compact) : fmtValue(v, unit, dec, compact));
export const perT = (o: { fmt?: FmtGrafica; moment?: string }, t: string, short = false) => (o.fmt ? periodoG(o.fmt, t, o.moment, short) : periodOf(o, t, short));
/** La bandera de una serie por su rótulo; en otra lengua, «Spain», «Espanya»… también la llevan. */
export function flagOfT(o: { fmt?: FmtGrafica }, label: string): FlagKind | null {
  if (o.fmt && label === txG(o.fmt, 'España')) return 'es';
  if (o.fmt && label === txG(o.fmt, 'UE')) return 'eu';
  return flagOf(label);
}

function yearStep(span: number, room: number): number {
  for (const s of [1, 2, 5, 10, 20, 25, 50]) if (span / s <= room) return s;
  return 100;
}

const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** Marcas del eje de tiempo: años en las series largas y meses cuando se miran dos años o menos. */
function timeTicks(t0: number, t1: number, room: number, yearly = false, mes = MES): { t: number; label: string }[] {
  const out: { t: number; label: string }[] = [];
  // Con datos anuales no se rotulan meses aunque el periodo sea corto.
  if (t1 - t0 > 2.5 || yearly) {
    const ys = yearStep(t1 - t0, room);
    for (let y = Math.ceil(t0 / ys - 1e-9) * ys; y <= t1 + 1e-9; y += ys) out.push({ t: y, label: String(y) });
    return out;
  }
  const months = (t1 - t0) * 12;
  const step = [1, 2, 3, 6].find((x) => months / x <= room) ?? 12;
  for (let m = Math.ceil((t0 * 12 - 1e-6) / step) * step; m / 12 <= t1 + 1e-9; m += step) {
    const y = Math.floor(m / 12 + 1e-9);
    const mo = Math.round(m - y * 12);
    out.push({ t: m / 12, label: mo === 0 ? String(y) : out.length === 0 ? `${mes[mo]} ${y}` : mes[mo] });
  }
  return out;
}

export function inRange(points: Point[], from: number, to = Infinity): Point[] {
  return points.filter((p) => { const x = tNum(p.t); return x >= from - 1e-6 && x <= to + 1e-6; });
}

/** Aligera las series diarias largas: el último año completo, lo anterior un dato por semana. */
export function thin(points: Point[], max = 1500): Point[] {
  if (points.length <= max || points[0].t.length < 10) return points;
  return weekly(points, tNum(points[points.length - 1].t) - 1);
}

/** Un punto por semana (el último de cada una) hasta `cut`; desde ahí, todos. */
function weekly(points: Point[], cut = Infinity): Point[] {
  const out: Point[] = [];
  let week = '';
  for (const p of points) {
    if (tNum(p.t) >= cut) { out.push(p); continue; }
    const w = String(Math.floor((Date.parse(`${p.t}T00:00:00Z`) / 864e5 + 3) / 7));
    if (w !== week) { week = w; out.push(p); } else out[out.length - 1] = p;
  }
  return out;
}

/** En vistas de varios años una serie diaria se dibuja por semanas, para que el trazo sea igual de denso en todo el eje. */
function even(points: Point[]): Point[] {
  if (points.length < 3 || points[0].t.length < 10) return points;
  return tNum(points[points.length - 1].t) - tNum(points[0].t) > 2.5 ? weekly(points) : points;
}

/** Observaciones que dibuja el motor. La tabla y la lectura usan la misma selección, sin rellenar huecos. */
export function lineView(data: LineData, opts: Pick<LineOpts, 'from' | 'to' | 'showEu'>): LineData {
  const es = inRange(data.es, opts.from ?? -Infinity, opts.to ?? Infinity);
  if (!es.length) return { es: [], eu: [] };
  return {
    es: even(es),
    eu: opts.showEu === false ? [] : even(inRange(data.eu ?? [], tNum(es[0].t), tNum(es.at(-1)!.t))),
  };
}

/** La referencia cercana conserva su propio periodo: nunca se presenta como si coincidiera con el principal. */
export function pointNear(points: Point[], t: string, tolerance = .6): Point | undefined {
  const exact = points.find(p => p.t === t);
  if (exact) return exact;
  const nearest = points.reduce<Point | undefined>((a, p) => !a || Math.abs(tNum(p.t) - tNum(t)) < Math.abs(tNum(a.t) - tNum(t)) ? p : a, undefined);
  return nearest && Math.abs(tNum(nearest.t) - tNum(t)) < tolerance ? nearest : undefined;
}

export function pointText(point: Point, opts: Pick<LineOpts, 'unit' | 'decimals' | 'moment' | 'fmt'>): string {
  const f = opts.fmt;
  const marks = [f ? '' : point.s, point.marca_eurostat?.includes('b') ? txG(f, 'ruptura de serie') : '', point.marca_eurostat?.includes('d') ? txG(f, 'definición distinta') : ''].filter(Boolean);
  return `${valT(opts, point.v, opts.unit, opts.decimals, false)} (${perT(opts, point.t)}${marks.length ? `; ${marks.join(', ')}` : ''})`;
}

/** Tabla del dibujo: unión de fechas exactas, sin atribuir una observación al periodo de otra serie. */
export function lineRows(view: LineData) {
  const es = new Map(view.es.map(p => [p.t, p]));
  const eu = new Map((view.eu ?? []).map(p => [p.t, p]));
  return [...new Set([...es.keys(), ...eu.keys()])].sort((a, b) => tNum(a) - tNum(b)).map(t => ({ t, es: es.get(t), eu: eu.get(t) }));
}

export function lineCsv(view: LineData, opts: Pick<LineOpts, 'unit' | 'esLabel' | 'euLabel' | 'fmt'>, includeEu: boolean): string {
  const f = opts.fmt;
  const labels = [opts.esLabel ?? 'España', ...(includeEu ? [opts.euLabel ?? 'UE'] : [])];
  const cell = (s: string | number) => `"${String(s).replace(/"/g, '""')}"`;
  const header = [txG(f, 'Periodo'), ...labels.flatMap(label => [`${label} (${f?.u || opts.unit})`, `${label}${txG(f, ': estado')}`, `${label}${txG(f, ': marca Eurostat')}`])];
  const rows = lineRows(view).map(row => [row.t, ...[row.es, ...(includeEu ? [row.eu] : [])].flatMap(p => [p?.v ?? '', p?.s ?? '', p?.marca_eurostat ?? ''])]);
  return '\ufeff' + [header, ...rows].map(row => row.map(cell).join(',')).join('\r\n');
}

/** Escala común de barras: el signo determina el lado del cero, también cuando todos los valores son negativos. */
export function barScale(values: number[], maximum?: number) {
  const finite = values.filter(Number.isFinite);
  const negative = finite.some(v => v < 0);
  const positive = finite.some(v => v > 0);
  const bound = maximum != null && Number.isFinite(maximum) && maximum > 0 ? Math.max(maximum, ...finite.map(Math.abs)) : null;
  const min = negative ? bound ? -bound : Math.min(...finite) : 0;
  const max = positive ? bound ?? Math.max(...finite) : negative ? 0 : bound ?? 1;
  const span = max - min || 1;
  return { min, max, zero: -min / span * 100, bars: values.map(v => ({ start: (Math.min(0, v) - min) / span * 100, width: Math.abs(v) / span * 100 })) };
}

/** Dibuja una serie de España y, si la hay, la de la UE. Devuelve el SVG y las medidas para el cursor. */
function sinPuntos(opts: LineOpts, width: number) {
  const height = opts.height ?? 240;
  const mensaje = opts.lengua?.vacio ?? (opts.fmt ? lenguaEje(opts.fmt).vacio : 'Sin datos en el periodo seleccionado.');
  return {svg: `<svg class="chart" role="img" aria-label="${esc(mensaje)}" viewBox="0 0 ${width} ${height}"><text x="12" y="36">${mensaje}</text></svg>`,
    meta: {left:0,right:width,top:0,bottom:height,width,height,t0:opts.from ?? 0,t1:opts.to ?? 1,lo:0,hi:1}};
}

function descripcionVisible(nombre: string, puntos: Point[], opts: LineOpts, union = false) {
  if (opts.fmt) return descripcionVisibleL(nombre, puntos, opts, opts.fmt);
  const punto = (p: Point) => `${periodOf(opts,p.t)}: ${fmtValue(p.v,opts.unit,opts.decimals)}`;
  const ruptura = opts.events?.find(e => (e.label === notaMetodoAEAT || (opts.corte && e.t === tNum(opts.corte))) && tNum(puntos[0].t) < e.t && e.t <= tNum(puntos[puntos.length-1].t));
  if (ruptura) return `${nombre}. Periodo visible de ${punto(puntos[0])} a ${punto(puntos[puntos.length-1])}. ${ruptura.label}`;
  const min = puntos.reduce((a,b) => a.v <= b.v ? a : b);
  const max = puntos.reduce((a,b) => a.v >= b.v ? a : b);
  if (puntos.length === 1) return `${nombre}. Único dato: ${punto(puntos[0])}.`;
  const corte = puntos.find(p => p.obs_status_ocde === 'B');
  if (corte && puntos[0].t < corte.t) {
    return `${nombre}. Periodo visible de ${punto(puntos[0])} a ${punto(puntos[puntos.length-1])}. La OCDE marca una ruptura en ${corte.t}.`;
  }
  const aviso = union ? avisoEurostat([], puntos) : avisoEurostat(puntos);
  return `${nombre}. Periodo visible de ${punto(puntos[0])} a ${punto(puntos[puntos.length-1])}. ${aviso || `Mínimo: ${punto(min)}. Máximo: ${punto(max)}.`}`;
}
/** La misma descripción en otra lengua (sin los avisos de método, que solo están en castellano). */
function descripcionVisibleL(nombre: string, puntos: Point[], opts: LineOpts, f: FmtGrafica) {
  const punto = (p: Point) => `${perT(opts, p.t)}: ${valT(opts, p.v, opts.unit, opts.decimals)}`;
  if (puntos.length === 1) return `${nombre}. ${txG(f, 'Único dato: {a}.', { a: punto(puntos[0]) })}`;
  const visible = txG(f, 'Periodo visible de {a} a {b}.', { a: punto(puntos[0]), b: punto(puntos[puntos.length - 1]) });
  const corte = puntos.find(p => p.obs_status_ocde === 'B');
  if (corte && puntos[0].t < corte.t) return `${nombre}. ${visible} ${txG(f, 'La OCDE marca una ruptura en {a}.', { a: corte.t })}`;
  const min = puntos.reduce((a,b) => a.v <= b.v ? a : b);
  const max = puntos.reduce((a,b) => a.v >= b.v ? a : b);
  return `${nombre}. ${visible} ${txG(f, 'Mínimo: {a}. Máximo: {b}.', { a: punto(min), b: punto(max) })}`;
}

export function renderLine(data: LineData, opts: LineOpts, width = 720): { svg: string; meta: LineMeta } {
  const view = lineView(data, opts);
  const es = view.es;
  if (!es.length) return sinPuntos(opts, width);
  // El muestreo semanal no desplaza los extremos temporales del rango original.
  const raw = inRange(data.es, opts.from ?? -Infinity, opts.to ?? Infinity);
  const t0 = tNum(raw[0].t);
  const t1raw = tNum(raw[raw.length - 1].t);
  const t1 = t1raw > t0 ? t1raw : t0 + 1 / 366;
  const eu = view.eu ?? [];

  const wide = width >= 520;
  const govs = (opts.govs ?? []).filter((g) => (g.b ?? Infinity) > t0 + 1e-6 && g.a < t1 - 1e-6);
  const band = govs.length >= (opts.govBand === 'always' ? 1 : 2) ? BAND : 0;
  const height = (opts.height ?? Math.round(Math.max(220, Math.min(400, width * 0.5)))) + band;
  const all = es.concat(eu).map((p) => p.v);
  let lo = Math.min(...all);
  let hi = Math.max(...all);
  const span = hi - lo || Math.abs(hi) || 1;
  if (lo >= 0 && lo < span * 0.6) lo = 0;
  else lo -= span * 0.06;
  hi += span * 0.06;
  const ticks = niceTicks(lo, hi, height < 260 ? 3 : 4);
  const step = ticks.length > 1 ? ticks[1] - ticks[0] : 1;
  lo = ticks[0];
  hi = ticks[ticks.length - 1];

  const eje = opts.fmt ? lenguaEje(opts.fmt) : undefined;
  const labels = ticks.map((v) => tickLabel(v, step, opts.unit, eje));
  const left = Math.max(...labels.map((l) => l.length)) * 6.7 + 10;
  const last = es[es.length - 1];
  const fin = (v: number) => (opts.fmt ? cortoG(opts.fmt, v, opts.unit, opts.decimals) : fmtValue(v, opts.unit.startsWith('%') ? '%' : '', opts.decimals));
  const esEnd = `${opts.esLabel ?? 'España'} ${fin(last.v)}`;
  const euLast = eu[eu.length - 1];
  const euEnd = euLast ? `${opts.euLabel ?? 'UE'} ${fin(euLast.v)}` : '';
  // Banderita junto al final de cada línea: con el rótulo en pantallas anchas y sola, pegada al punto, en las estrechas
  // (ahí solo cuando hay dos líneas que distinguir).
  const esFlag = flagOfT(opts, opts.esLabel ?? 'España');
  const euFlag = euLast ? flagOfT(opts, opts.euLabel ?? 'UE') : null;
  const flags = !!(esFlag || euFlag) && (wide || !!euLast);
  const rightPad = wide ? Math.max(esEnd.length, euEnd.length) * 7.3 + 16 + (flags ? 21 : 0) : flags ? 34 : 10;
  const top = 12 + band;
  const bottom = height - 26;
  const right = width - rightPad;
  const X = (t: number) => left + ((t - t0) / (t1 - t0)) * (right - left);
  const Y = (v: number) => top + ((hi - v) / (hi - lo)) * (bottom - top);
  const path = (pts: Point[]) => pts.map((p, i) => {
    const inicio = i === 0 || (opts.corte && pts[i - 1].t < opts.corte && p.t >= opts.corte);
    return `${inicio ? 'M' : 'L'}${X(tNum(p.t)).toFixed(1)} ${Y(p.v).toFixed(1)}`;
  }).join('');

  const aria = opts.ariaSerieVisible ? `${opts.ariaSerieVisible}. Periodo visible: ${es[0].t}–${es[es.length-1].t}. ${es.map(p=>`${p.t}: ${fmtValue(p.v,opts.unit,opts.decimals)}`).join('; ')}. La tabla siguiente contiene la serie completa.` : opts.from != null || opts.to != null || (opts.showEu === false && data.eu?.length)
    ? [opts.titulo, descripcionVisible(opts.esLabel ?? 'España', es, opts), ...(eu.length ? [descripcionVisible(opts.euLabel ?? 'UE', eu, opts, true)] : [])].filter(Boolean).join(' ')
    : opts.aria;
  let s = `<svg class="chart" role="img" aria-label="${esc(aria ?? '')}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;
  if (opts.mark) {
    const ma = Math.max(opts.mark.a, t0);
    const mb = Math.min(opts.mark.b ?? t1, t1);
    if (mb > ma) s += `<rect class="mark" x="${X(ma).toFixed(1)}" y="${top}" width="${(X(mb) - X(ma)).toFixed(1)}" height="${(bottom - top).toFixed(1)}"/>`;
  }
  ticks.forEach((v, i) => {
    const y = Y(v).toFixed(1);
    s += `<line class="${v === 0 && lo < 0 ? 'zero' : 'grid'}" x1="${left}" x2="${right.toFixed(1)}" y1="${y}" y2="${y}"/>`;
    s += `<text x="${(left - 8).toFixed(1)}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${labels[i]}</text>`;
  });
  for (const tk of timeTicks(t0, t1, Math.max(2, Math.floor((right - left) / 64)), data.es[0]?.t.length === 4, eje?.mes)) {
    const x = X(tk.t);
    s += `<text x="${x.toFixed(1)}" y="${height - 6}" text-anchor="${x - left < 16 ? 'start' : right - x < 16 ? 'end' : 'middle'}">${tk.label}</text>`;
  }
  if (band) s += govBand(govs, t0, t1, X, top, bottom);
  (opts.events ?? []).forEach((e, k) => {
    if (e.t <= t0 || e.t >= t1) return;
    const x = X(e.t).toFixed(1);
    s += `<line class="event-line" x1="${x}" x2="${x}" y1="${top + 14}" y2="${bottom}"/><circle class="event-dot" cx="${x}" cy="${top + 8}" r="7"/><text class="event-n" x="${x}" y="${top + 11.5}" text-anchor="middle">${k + 1}</text>`;
  });
  if (opts.realce && es.length > 1) {
    // El área llega hasta el cero si está dentro de la escala; si no, hasta el suelo de la gráfica.
    const base = Y(lo < 0 && hi > 0 ? 0 : lo).toFixed(1);
    s += `<path class="area-es" d="${path(es)}L${X(tNum(last.t)).toFixed(1)} ${base}L${X(tNum(es[0].t)).toFixed(1)} ${base}Z"/>`;
  }
  if (opts.comun && eu.length > 1) {
    const esPorT = new Map(es.map((p) => [p.t, p.v]));
    const comunes = eu.filter((p) => esPorT.has(p.t));
    if (comunes.length > 1) {
      const arriba = comunes.map((p, i) => `${i ? 'L' : 'M'}${X(tNum(p.t)).toFixed(1)} ${Y(esPorT.get(p.t)!).toFixed(1)}`).join('');
      const abajo = comunes.slice().reverse().map((p) => `L${X(tNum(p.t)).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('');
      s += `<path class="gap-esue" d="${arriba}${abajo}Z"/>`;
      const ultimo = comunes[comunes.length - 1];
      if (ultimo.t !== last.t) {
        const x = X(tNum(ultimo.t)).toFixed(1);
        s += `<line class="comun-line" x1="${x}" x2="${x}" y1="${top}" y2="${bottom}"/>`;
      }
    }
  }
  if (eu.length > 1) s += `<path class="line-eu" stroke-dasharray="6 4" d="${path(eu)}"/>`;
  s += `<path class="line-es" d="${path(es)}"/>`;
  if (opts.realce && wide && es.length > 2) {
    const u = opts.unit.startsWith('%') ? '%' : '';
    const pick = (f: (a: Point, b: Point) => boolean) => es.reduce((a, p) => (f(p, a) ? p : a), es[0]);
    const notas = [{ p: pick((a, b) => a.v > b.v), n: 'Máximo', up: true }, { p: pick((a, b) => a.v < b.v), n: 'Mínimo', up: false }];
    for (const { p, n, up } of notas) {
      if (p === last || (n === 'Mínimo' && p.v === notas[0].p.v)) continue;
      const x = X(tNum(p.t));
      const y = Y(p.v);
      const ty = Math.min(bottom - 6, Math.max(top + 14, up ? y - 12 : y + 22));
      const anchor = x - left < 140 ? 'start' : right - x < 140 ? 'end' : 'middle';
      s += `<circle class="note-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>`;
      s += `<text class="note-es" x="${x.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}">${esc(`${txG(opts.fmt, n)}: ${valT(opts, p.v, u, opts.decimals)} · ${perT(opts, p.t, true)}`)}</text>`;
    }
  }
  const ex = X(tNum(last.t));
  // Altura de cada rótulo (o banderita): la de su punto, separadas si se pisan.
  let ey = Y(last.v);
  let uy = euLast ? Y(euLast.v) : 0;
  const gap = wide ? 16 : 13;
  if (euLast && Math.abs(ey - uy) < gap) { const mid = (ey + uy) / 2; const up = ey <= uy; ey = mid + (up ? -gap / 2 : gap / 2); uy = mid + (up ? gap / 2 : -gap / 2); }
  const tx = right + 10 + (wide && flags ? 21 : 0);
  if (euLast) {
    s += `<circle class="dot-eu" cx="${X(tNum(euLast.t)).toFixed(1)}" cy="${Y(euLast.v).toFixed(1)}" r="3.5"/>`;
    if (flags && euFlag) s += flagSvg(euFlag, right + 10, uy - FLAG_H / 2);
    if (wide) s += `<text class="end-eu" x="${tx.toFixed(1)}" y="${(uy + 4).toFixed(1)}">${esc(euEnd)}</text>`;
  }
  s += `<circle class="dot-es" cx="${ex.toFixed(1)}" cy="${Y(last.v).toFixed(1)}" r="4.5"/>`;
  if (flags && esFlag) s += flagSvg(esFlag, right + 10, ey - FLAG_H / 2);
  if (wide && opts.realce) s += `<rect class="end-es-box" x="${(tx - 5).toFixed(1)}" y="${(ey - 11).toFixed(1)}" width="${(esEnd.length * 7.6 + 10).toFixed(1)}" height="22"/>`;
  if (wide) s += `<text class="end-es${opts.realce ? ' on-box' : ''}" x="${tx.toFixed(1)}" y="${(ey + 4).toFixed(1)}">${esc(esEnd)}</text>`;
  s += '</svg>';
  return { svg: s, meta: { left, right, top, bottom, t0, t1, lo, hi, width, height } };
}

export type MultiSeries = { label: string; color: string; points: Point[]; main?: boolean; dash?: string; flag?: FlagKind | null };

/** Varias series en la misma gráfica (el comparador). Cada una con su color y su rótulo al final. */
export function renderMulti(series: MultiSeries[], opts: LineOpts, width = 720): { svg: string; meta: LineMeta } {
  const live = series.filter((x) => x.points.length > 0);
  const starts = live.map((x) => tNum(x.points[0].t));
  const ends = live.map((x) => tNum(x.points[x.points.length - 1].t));
  const t0 = Math.max(opts.from ?? -Infinity, Math.min(...starts));
  const t1raw = Math.min(opts.to ?? Infinity, Math.max(...ends));
  const t1 = t1raw > t0 ? t1raw : t0 + 1 / 366;
  const cut = live.map((x) => ({ ...x, points: inRange(x.points, t0, t1raw) })).filter((x) => x.points.length > 0);
  if (!cut.length) return sinPuntos(opts, width);
  const wide = width >= 560;
  const height = opts.height ?? Math.round(Math.max(240, Math.min(440, width * 0.5)));
  const all = cut.flatMap((x) => x.points.map((p) => p.v));
  let lo = Math.min(...all);
  let hi = Math.max(...all);
  const span = hi - lo || Math.abs(hi) || 1;
  if (lo >= 0 && lo < span * 0.6) lo = 0;
  else lo -= span * 0.06;
  hi += span * 0.06;
  const ticks = niceTicks(lo, hi, height < 260 ? 3 : 4);
  const step = ticks.length > 1 ? ticks[1] - ticks[0] : 1;
  lo = ticks[0];
  hi = ticks[ticks.length - 1];
  const labels = ticks.map((v) => tickLabel(v, step, opts.unit, opts.lengua));
  // En otra lengua el «%» va pegado («40%»): se deja un poco más de margen para que no se corte.
  const left = Math.max(...labels.map((l) => l.length)) * 6.7 + 10 + (opts.lengua ? 8 : 0);
  const u = opts.unit.startsWith('%') ? '%' : '';
  const fin = (v: number) => (opts.lengua ? (u ? opts.lengua.pct(opts.lengua.num(v, opts.decimals)) : opts.lengua.num(v, opts.decimals)) : fmtValue(v, u, opts.decimals));
  const endText = cut.map((x) => `${x.label} ${fin(x.points[x.points.length - 1].v)}`);
  // En otra lengua el rótulo no es «España» ni «Media de la UE»: la serie trae su bandera.
  const flagged = cut.map((x) => (x.flag !== undefined ? x.flag : flagOf(x.label)));
  const anyFlag = flagged.some(Boolean);
  const rightPad = wide ? Math.max(...endText.map((x) => x.length)) * 7.3 + 16 + (anyFlag ? 21 : 0) : 10;
  const top = 12;
  const bottom = height - 26;
  const right = width - rightPad;
  const X = (t: number) => left + ((t - t0) / (t1 - t0)) * (right - left);
  const Y = (v: number) => top + ((hi - v) / (hi - lo)) * (bottom - top);
  const path = (pts: Point[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${X(tNum(p.t)).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('');

  const aria = opts.from != null || opts.to != null ? [opts.titulo, ...cut.map(x => descripcionVisible(x.label,x.points,opts))].filter(Boolean).join(' ') : opts.aria;
  let s = `<svg class="chart" role="img" aria-label="${esc(aria ?? '')}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;
  ticks.forEach((v, i) => {
    const y = Y(v).toFixed(1);
    s += `<line class="${v === 0 && lo < 0 ? 'zero' : 'grid'}" x1="${left}" x2="${right.toFixed(1)}" y1="${y}" y2="${y}"/>`;
    s += `<text x="${(left - 8).toFixed(1)}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${labels[i]}</text>`;
  });
  for (const tk of timeTicks(t0, t1, Math.max(2, Math.floor((right - left) / 64)), false, opts.lengua?.mes)) {
    const x = X(tk.t);
    s += `<text x="${x.toFixed(1)}" y="${height - 6}" text-anchor="${x - left < 16 ? 'start' : right - x < 16 ? 'end' : 'middle'}">${tk.label}</text>`;
  }
  // La serie principal (España) se pinta la última para que quede encima.
  const order = cut.map((x, k) => ({ x, k })).sort((a, b) => Number(!!a.x.main) - Number(!!b.x.main));
  for (const { x } of order) {
    s += `<path d="${path(x.points)}" fill="none" stroke="${x.color}"${x.dash ? ` stroke-dasharray="${esc(x.dash)}"` : ''} stroke-width="${x.main ? 2.5 : 2}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const l = x.points[x.points.length - 1];
    s += `<circle cx="${X(tNum(l.t)).toFixed(1)}" cy="${Y(l.v).toFixed(1)}" r="4" fill="${x.color}" style="stroke:var(--paper)" stroke-width="2"/>`;
  }
  if (wide) {
    // Rótulos al final de cada línea, separados para que no se pisen.
    const tags = cut.map((x, k) => ({ k, y: Y(x.points[x.points.length - 1].v) })).sort((a, b) => a.y - b.y);
    for (let j = 1; j < tags.length; j++) if (tags[j].y - tags[j - 1].y < 16) tags[j].y = tags[j - 1].y + 16;
    const over = tags.length ? tags[tags.length - 1].y - (bottom + 4) : 0;
    if (over > 0) { for (const t of tags) t.y -= over; for (let j = tags.length - 2; j >= 0; j--) if (tags[j + 1].y - tags[j].y < 16) tags[j].y = tags[j + 1].y - 16; }
    for (const t of tags) {
      const x = cut[t.k];
      const f = flagged[t.k];
      if (f) s += flagSvg(f, right + 10, t.y - FLAG_H / 2);
      s += `<text x="${(right + 10 + (anyFlag ? 21 : 0)).toFixed(1)}" y="${(t.y + 4).toFixed(1)}" style="font-family:var(--text);font-size:13px;font-weight:${x.main ? 600 : 500};fill:var(--ink)">${esc(endText[t.k])}</text>`;
    }
  }
  s += '</svg>';
  return { svg: s, meta: { left, right, top, bottom, t0, t1, lo, hi, width, height } };
}

/** Minigráfico de la rejilla de cifras: los últimos años, con el último punto marcado. */
export function spark(points: Point[], years = 10, w = 112, h = 36, pad = 4): { d: string; x: number; y: number } | null {
  if (points.length < 2) return null;
  const end = tNum(points[points.length - 1].t);
  let pts = points.filter((p) => tNum(p.t) >= end - years);
  if (pts.length < 4) pts = points.slice(-Math.min(points.length, 12));
  const stride = Math.ceil(pts.length / 80);
  if (stride > 1) pts = pts.filter((_, i) => (pts.length - 1 - i) % stride === 0);
  const vs = pts.map((p) => p.v);
  const lo = Math.min(...vs);
  const hi = Math.max(...vs);
  const n = pts.length - 1;
  const X = (i: number) => pad + (i / n) * (w - pad * 2);
  const Y = (v: number) => pad + ((hi - v) / (hi - lo || 1)) * (h - pad * 2);
  return { d: vs.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(''), x: X(n), y: Y(vs[n]) };
}
