// Balance de mandato: lectura de data/balance/ (lo calcula ingest/scripts/balance.py) y cómo se escribe cada cifra.
// Aquí no se calcula ningún veredicto: solo se da formato a lo que ya viene calculado, igual para todos los presidentes.
import { readData, loadCatalog, loadSeries, type Indicator } from './data';
import { fmtNumber, tNum, finPeriodo, periodLabel, type Point, signOf, periodOf } from './format';
import { dirce, desdeMetodoAEAT, esComercioAEAT } from './rupturas';
import { niceTicks } from './chart';

export type Verdict = 'mejor' | 'peor' | 'igual' | 'sin-valorar';
export type Counts = { mejor: number; peor: number; igual: number; 'sin-valorar': number; total: number; valorados: number };
export type Metodologia = { organismo?: 'OCDE'; rupturas?: string[]; definicion_distinta?: string[] };
export type Row = {
  id: string; area: string; kind: 'nivel' | 'tasa'; t0: string; t1: string; verdict: Verdict; why?: 'tasa' | 'neutral' | 'ruptura' | 'incertidumbre-cambio'; margenes_nivel?: Record<string, number>;
  v0?: number; v1?: number; d?: number; pct?: number | null; media?: boolean; real_pct?: number; precios_pct?: number; typical?: number;
  avg?: number; n?: number; desde?: string;
  min: [string, number]; max: [string, number]; last: [string, number];
  metodologia?: Metodologia;
  eu?: { metodologia?: Metodologia; t0: string; t1: string; desde?: string; v0?: number; v1?: number; avg?: number; n?: number; media?: boolean; es: { metodologia?: Metodologia; t0: string; t1: string; v0?: number; v1?: number; avg?: number; n?: number }; periods?: string[]; periods0?: string[]; periods1?: string[] };
  rank?: { n: number; r0: number; r1: number };
  break?: { date: string; note: string };
};
export type Area = { id: string; name: string; mejor: number; peor: number; igual: number; 'sin-valorar': number };
export type Balance = { updated_at: string; president: string; from: string; to: string | null; government?: string; counts: Counts; areas: Area[]; rows: Row[] };
export type Variant = { id: string; from: string; government?: string; counts: Counts };
export type President = {
  key: string; name: string; party: string; party_short: string; start: string; end: string | null; days: number;
  governments: { id: string; start: string; end: string | null; legislatura?: string; how?: string; coalition?: string[] }[];
  balances: Variant[];
};
export type BalanceIndex = { updated_at: string; min_indicators: number; presidents: President[]; excluded: { key: string; name: string; start: string; end: string | null; indicators: number }[] };

let indexCache: BalanceIndex | null | undefined;
export function loadBalanceIndex(): BalanceIndex | null {
  if (indexCache === undefined) indexCache = readData<BalanceIndex>('balance/index.json');
  return indexCache;
}
const balCache = new Map<string, Balance | null>();
export function loadBalance(id: string): Balance | null {
  if (!balCache.has(id)) balCache.set(id, readData<Balance>(`balance/${id}.json`));
  return balCache.get(id)!;
}
/** Los presidentes con balance, del más reciente al más antiguo. */
export function balancePresidents(): President[] {
  return (loadBalanceIndex()?.presidents ?? []).slice().reverse();
}
let catMap: Map<string, Indicator> | null = null;
export function indicatorOf(id: string): Indicator | undefined {
  catMap ??= new Map(loadCatalog().map((i) => [i.id, i]));
  return catMap.get(id);
}

// --- Cómo se escribe cada cifra -------------------------------------------------------------------

const MINUS = '−';
const n = (v: number, d: number) => fmtNumber(v, d).replace(/^-/, MINUS);
const sign = (v: number, d = 1) => signOf(v, d);
const COUNT = new Set(['personas', 'hipotecas', 'viviendas', 'sociedades', 'pensiones', 'asuntos', 'contratos', 'concursos', 'demandas', 'lanzamientos', 'procedimientos', 'pacientes', 'GWh']);
const WORD = new Set(['años', 'hijos', 'días', 'alumnos', 'veces']);
const EURO: Record<string, string> = { '€': '€', '€/mes': '€', '€/m²': '€/m²', '€/m² al mes': '€/m²', '€/litro': '€', '€/MWh': '€/MWh' };
const isPct = (u: string) => u.startsWith('%');
/** Unidades en las que el cambio se da como diferencia y no en tanto por ciento. */
const ABS = new Set(['años', 'hijos', 'días', 'alumnos', 'veces', 'UE = 100', 'puntos básicos']);
const absMode = (i: Indicator) => ABS.has(i.unit) || i.id === 'gini' || i.id === 'gini-riqueza';

/** Un valor del balance con su unidad corta. Las unidades largas («por 100.000 habitantes») se dicen aparte, con `unitNote`. */
export function balValue(v0: number, i: Indicator): string {
  let v = v0;
  let u = i.unit;
  const d = i.decimals ?? 1;
  if (u.startsWith('miles de ') && !u.includes('€')) { v *= 1000; u = u.slice(9); }
  if (u === 'miles de millones €') return Math.abs(v) >= 1000 ? `${n(v / 1000, 2)} billones €` : `${n(v, Math.abs(v) < 100 ? 1 : 0)} mil M€`;
  if (u === 'millones €') return `${n(v, 0)} M€`;
  if (Math.abs(v) >= 1e6) return `${n(v / 1e6, 2)} M${u in EURO ? ' €' : ''}`;
  // Los tipos de interés y los porcentajes pequeños van con dos decimales; las tasas de paro, con uno, como en el resto de la página.
  if (isPct(u)) return `${n(v, Math.abs(v) < 10 && d >= 2 && !i.id.startsWith('tasa-paro') ? 2 : Math.min(d, 1))} %`;
  if (COUNT.has(u) || / en 12 meses$/.test(u)) return n(v, 0);
  if (u in EURO) return `${n(v, Math.abs(v) >= 1000 ? 0 : Math.min(d, 2))} ${EURO[u]}`;
  if (WORD.has(u)) return `${n(v, d)} ${u}`;
  if (u === '$/barril') return `${n(v, 1)} $`;
  if (u === '‰') return `${n(v, d)} ‰`;
  if (u === 'puntos básicos') return n(v, 0);
  return n(v, Math.abs(v) >= 1000 ? 0 : d);
}

/** La unidad, cuando no va junto a la cifra. */
export function unitNote(i: Indicator): string {
  const u = i.unit;
  if (u === '%' || u in EURO || WORD.has(u) || u === 'miles de millones €' || u === 'millones €' || u === '‰' || u === '$/barril') {
    return u === '€/mes' ? 'Al mes' : u === '€/m² al mes' ? 'Al mes' : u === '€/litro' ? 'Por litro' : u === '$/barril' ? 'Por barril' : '';
  }
  if (u.startsWith('miles de ')) return capFirst(u.slice(9));
  if (COUNT.has(u)) return '';
  return capFirst(u);
}
const capFirst = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

export function notaMetodo(m: Metodologia | undefined, ambito: string): string {
  if (!m) return '';
  const partes = [];
  if (m.rupturas?.length) partes.push(`ruptura de serie en ${m.rupturas.join(', ')}`);
  if (m.definicion_distinta?.length) partes.push(`definición distinta en ${m.definicion_distinta.join(', ')}`);
  return `${m.organismo ?? 'Eurostat'} marca ${partes.join(' y ')} para ${ambito}.${m.definicion_distinta?.length ? ' La comparación depende de que las definiciones sean equivalentes.' : ''}`;
}

export type Change = { main: string; sub: string; flat: boolean };

/** El cambio entre los dos extremos: en puntos si es un porcentaje, en tanto por ciento si no, y también descontando precios si son euros. */
export function balChange(r: Row, i: Indicator): Change {
  if (r.metodologia?.rupturas?.length) return { main: 'Sin comparación', sub: notaMetodo(r.metodologia, 'España'), flat: false };
  if (r.break && r.d == null) return { main: i.id === dirce.indicador ? 'No comparable' : 'Sin comparación', sub: r.break.note, flat: false };
  if (r.kind === 'tasa') {
    return { main: `Entre ${balValue(r.min[1], i)} y ${balValue(r.max[1], i)}`, sub: `Mínimo en ${periodShort(r.min[0])} y máximo en ${periodShort(r.max[0])}`, flat: false };
  }
  const d = r.d ?? 0;
  const dec = i.decimals ?? 1;
  let main: string;
  let flat = false;
  if (isPct(i.unit)) {
    const dd = Math.abs(d) < 1 && dec >= 2 ? 2 : 1;
    // Si las dos cifras se enseñan con los mismos decimales que el cambio, el cambio es la resta de lo que se ve:
    // «22,7 % → 11,4 %» dice −11,3 puntos, no −11,4 (la resta sin redondear), para que nadie vea una cuenta mal hecha.
    const visto = (v: number) => (Math.abs(v) < 10 && dec >= 2 && !i.id.startsWith('tasa-paro') ? 2 : Math.min(dec, 1));
    const vista = (v: number) => Number(fmtNumber(v, dd).replace(/\./g, '').replace(',', '.').replace(/^[−-]/, '-'));
    const dv = r.v0 !== undefined && r.v1 !== undefined && visto(r.v0) === dd && visto(r.v1) === dd ? Number((vista(r.v1) - vista(r.v0)).toFixed(dd)) : d;
    flat = Math.abs(dv) < 0.5 * 10 ** -dd;
    main = `${sign(dv, dd)}${n(Math.abs(dv), dd)} ${n(Math.abs(dv), dd) === '1,0' ? 'punto' : 'puntos'}`;
  } else if (absMode(i) || r.pct === null || r.pct === undefined) {
    const dd = i.unit === 'puntos básicos' ? 0 : Math.max(dec, 1);
    // Los puntos básicos se enseñan sin decimales: el cambio es la resta de lo que se ve («104 → 48» es −56).
    const dv = i.unit === 'puntos básicos' && r.v0 !== undefined && r.v1 !== undefined ? Math.round(r.v1) - Math.round(r.v0) : d;
    flat = Math.abs(dv) < 0.5 * 10 ** -dd;
    const word = WORD.has(i.unit) ? i.unit : i.unit === 'puntos básicos' ? 'puntos básicos' : 'puntos';
    main = `${sign(dv, dd)}${n(Math.abs(dv), dd)} ${word}`;
  } else {
    flat = Math.abs(r.pct) < 0.05;
    main = `${sign(r.pct)}${n(Math.abs(r.pct), 1)} %`;
  }
  if (flat) main = 'Sin cambio';
  let sub = notaMetodo(r.metodologia, 'España');
  if (typeof r.real_pct === 'number') sub = `${Math.abs(r.real_pct) < 0.05 ? 'Sin cambio' : `${sign(r.real_pct)}${n(Math.abs(r.real_pct), 1)} %`} descontando precios`;
  else if ((i.unit === 'personas' || i.unit === 'miles de personas') && !flat) {
    const k = i.unit === 'personas' ? d : d * 1000;
    sub = Math.abs(k) >= 1e6 ? `${n(Math.abs(k) / 1e6, 2)} millones ${k > 0 ? 'más' : 'menos'}` : `${n(Math.abs(k), 0)} ${k > 0 ? 'más' : 'menos'}`;
  }
  return { main, sub, flat };
}

const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
/** Periodo en corto: «2025», «T3 2026», «jul 2022». */
export function periodShort(t: string): string {
  return periodLabel(t, true);
}
/** Fecha en corto: «2 jun 2018». */
export function dayShort(iso: string): string {
  return `${Number(iso.slice(8, 10))} ${MES[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
}
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const monthYear = (iso: string) => `${MESES[Number(iso.slice(5, 7)) - 1]} de ${iso.slice(0, 4)}`;

/** Con qué se compara: la media de doce meses o el dato de cada extremo. */
export function howCompared(r: Row, i: Indicator): string {
  if (i.id === dirce.indicador && r.break) return `${periodOf(i, r.t0, true)} y ${periodOf(i, r.t1, true)} · no comparable`;
  if (r.kind === 'tasa') return 'Media del mandato';
  if (r.media) return i.frequency === 'trimestral' ? 'Media de 4 trimestres' : i.frequency === 'semestral' ? 'Media de 2 semestres' : 'Media de 12 meses';
  return `${periodOf(i, r.t0, true)} → ${periodOf(i, r.t1, true)}`;
}

/** Fechas y cobertura propias de la comparación: pueden acabar antes que la serie española. */
export function euPeriod(r: Row, i?: Indicator): string {
  const e = r.eu;
  if (!e) return '';
  const rango = `${periodOf(i, e.desde ?? e.t0, true)} → ${periodOf(i, e.t1, true)}`;
  return e.media ? `Medias de doce meses hasta ${rango}` : e.avg !== undefined ? `${rango} · ${e.n} periodos comunes` : rango;
}

/** Cifras europeas con sus fechas, también para CSV y MCP. */
export function euValue(r: Row, i: Indicator): string {
  if (!r.eu) return '';
  const e = r.eu;
  const valor = r.kind === 'tasa' ? `${balValue(e.avg!, i)} al año` : `${balValue(e.v0!, i)} → ${balValue(e.v1!, i)}`;
  return `${valor} (${euPeriod(r, i)})`;
}

export const BADGE: Record<Verdict, string> = { mejor: '▲ Mejor', peor: '▼ Peor', igual: '= Sin cambio apreciable', 'sin-valorar': 'Sin valorar' };
export const TONE: Record<Verdict, string> = { mejor: 'tone-good', peor: 'tone-bad', igual: 'tone-neutral', 'sin-valorar': 'tone-none' };

// --- España frente a la media de la UE ---------------------------------------------------------------

export type Gap = { period: string; es: string; eu: string; verb: string; text: string; p0: number; p1: number; rel: boolean; neutral: boolean };

/**
 * Distancia con la media de la UE al empezar y ahora. `p0` y `p1` van de −1 a 1 y sitúan a España respecto a la UE:
 * a la derecha, mejor que la media (o por encima, si el indicador no tiene un «mejor» claro).
 */
export function euGap(r: Row, i: Indicator): Gap | null {
  if (r.eu?.metodologia || r.eu?.es?.metodologia) return null;
  if (r.kind !== 'nivel' || !r.eu || r.eu.v0 === undefined || r.eu.v1 === undefined || r.eu.es?.v0 === undefined || r.eu.es?.v1 === undefined || r.eu.es.t0 !== r.eu.t0 || r.eu.es.t1 !== r.eu.t1) return null;
  const es = r.eu.es;
  const pp = isPct(i.unit) || absMode(i);
  // En porcentajes la distancia va en puntos; en lo demás, en tanto por ciento de la media europea.
  const dist = (es: number, eu: number) => (pp ? es - eu : eu ? ((es - eu) / Math.abs(eu)) * 100 : 0);
  const g0 = dist(es.v0!, r.eu.v0);
  const g1 = dist(es.v1!, r.eu.v1);
  const neutral = i.better !== 'up' && i.better !== 'down';
  const dir = i.better === 'down' ? -1 : 1;
  const a0 = g0 * dir;
  const a1 = g1 * dir;
  const tol = pp ? Math.max(0.5 * (r.typical ?? 0), 0.15) : 1.5;
  const small = (x: number) => Math.abs(x) < (pp ? 0.05 : 0.5);
  let verb: string;
  if (Math.abs(a1 - a0) < tol) verb = small(a0) && small(a1) ? 'Igual que la media.' : 'Casi igual.';
  else if (Math.sign(a0) !== Math.sign(a1) && !small(a0) && !small(a1)) verb = 'Cruza la media.';
  else if (neutral) verb = Math.abs(g1) < Math.abs(g0) ? 'Se acerca.' : 'Se aleja.';
  else if (a1 < 0) verb = a1 > a0 ? 'Se acerca.' : 'Se aleja.';
  else verb = a1 > a0 ? 'Amplía la ventaja.' : 'Reduce la ventaja.';
  const dd = pp ? 1 : 0;
  const unit = pp ? (n(Math.abs(g1), dd) === '1,0' ? 'punto' : 'puntos') : '%';
  const side = (g: number) => (small(g) ? 'en la media' : g > 0 ? 'por encima' : 'por debajo');
  const num = (g: number) => n(Math.abs(g), dd);
  let text: string;
  if (small(g0) && small(g1)) text = 'Está en la media.';
  else if (small(g0)) text = `De estar en la media a ${num(g1)} ${unit} ${side(g1)}.`;
  else if (small(g1)) text = `De ${num(g0)} ${unit} ${side(g0)} a estar en la media.`;
  else if (side(g0) === side(g1)) text = `De ${num(g0)} a ${num(g1)} ${unit} ${side(g1)}.`;
  else text = `De ${num(g0)} ${unit} ${side(g0)} a ${num(g1)} ${side(g1)}.`;
  const top = Math.max(Math.abs(a0), Math.abs(a1)) || 1;
  const same = balValue(r.eu.v0, i) === balValue(r.eu.v1, i);
  return {
    period: euPeriod(r, i),
    es: `${balValue(es.v0!, i).replace(/ (%|€|años)$/, '')} → ${balValue(es.v1!, i)}`,
    eu: same ? balValue(r.eu.v1, i) : `${balValue(r.eu.v0, i).replace(/ (%|€|años)$/, '')} → ${balValue(r.eu.v1, i)}`,
    verb, text, p0: (neutral ? g0 : a0) / top, p1: (neutral ? g1 : a1) / top, rel: !pp, neutral,
  };
}

// --- Recorrido y gráficas -----------------------------------------------------------------------------

/** La serie SIIU conserva la cohorte; el balance sitúa su medición en marzo de N+5. */
export function balancePoints(i: Indicator): Point[] {
  const pts = loadSeries(i.id).points;
  return i.id === 'egresados-afiliados' ? pts.map((p) => ({ ...p, t: `${Number(p.t) + 5}-03` })) : pts;
}

/** Intervalos nacionales que entran en las cifras del balance, con el mismo corte de 364 días que la ingesta. */
export function periodosBalance(r: Row, i: Indicator) {
  if (r.kind === 'tasa') return { media: { desde: r.desde, hasta: r.t1, observaciones: r.n } };
  const pts = r.media ? balancePoints(i) : [];
  function extremo(t: string) {
    if (!r.media) return { desde: t, hasta: t, observaciones: 1 };
    const fin = pts.findIndex((p) => p.t === t);
    const corte = finPeriodo(t).getTime() - 364 * 86400000;
    let inicio = fin;
    while (inicio > 0 && finPeriodo(pts[inicio - 1].t).getTime() > corte) inicio--;
    return { desde: pts[inicio]?.t ?? t, hasta: t, observaciones: fin < 0 ? 0 : fin - inicio + 1 };
  }
  return { al_empezar: extremo(r.t0), al_acabar: extremo(r.t1) };
}

/** Serie con la que se dibuja un indicador en el balance: la media de doce meses si es así como se compara. */
export function balSeries(r: Row, i: Indicator): Point[] {
  const pts = balancePoints(i);
  if (r.kind === 'tasa' || !r.media) return pts;
  return rolling(pts, i.id);
}
/** Media de los doce meses que acaban en cada periodo. Los primeros meses, sin un año entero detrás, se dejan fuera. */
export function rolling(pts: Point[], id: string): Point[] {
  const out: Point[] = [];
  let a = 0;
  let sum = 0;
  const comercio = esComercioAEAT(id);
  const x = pts.map((p) => tNum(p.t));
  for (let b = 0; b < pts.length; b++) {
    sum += pts[b].v;
    while (x[a] <= x[b] - 1 + 1e-6) { sum -= pts[a].v; a++; }
    if (comercio && pts[a].t < desdeMetodoAEAT && pts[b].t >= desdeMetodoAEAT) continue;
    if (x[b] - x[0] >= 0.7) out.push({ t: pts[b].t, v: sum / (b - a + 1) });
  }
  return out;
}

export type Spark = { d: string; x0: number | null; w: number; h: number };
/** Minigráfico del recorrido: desde año y medio antes del inicio hasta el último dato, con una raya en el inicio del mandato. */
export function balSpark(r: Row, i: Indicator, from: string, w = 112, h = 28): Spark | null {
  const a = tNum(from) - 1.5;
  const b = tNum(r.t1) + 0.001;
  let pts = balSeries(r, i).filter((p) => { const x = tNum(p.t); return x >= a && x <= b; });
  if (pts.length < 3) return null;
  const stride = Math.ceil(pts.length / 48);
  if (stride > 1) pts = pts.filter((_, k) => (pts.length - 1 - k) % stride === 0);
  const xs = pts.map((p) => tNum(p.t));
  const lo = Math.min(...pts.map((p) => p.v));
  const hi = Math.max(...pts.map((p) => p.v));
  const x0 = xs[0];
  const x1 = xs[xs.length - 1];
  const X = (x: number) => 2 + ((x - x0) / (x1 - x0 || 1)) * (w - 4);
  const Y = (v: number) => 2 + ((hi - v) / (hi - lo || 1)) * (h - 4);
  const start = tNum(from);
  const fechaCorte = i.id === dirce.indicador ? dirce.periodo : esComercioAEAT(i.id) ? desdeMetodoAEAT : null;
  const corte = fechaCorte ? pts.findIndex(p => p.t >= fechaCorte) : -1;
  return { d: pts.map((p, k) => `${k && k !== corte ? 'L' : 'M'}${X(xs[k]).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' '), x0: start > x0 && start < x1 ? X(start) : null, w, h };
}

export type Aligned = { key: string; label: string; party: string; end: string; pts: { x: number; y: number }[] };
/** Clase del color del partido para el nombre de cada presidente (las líneas siguen en gris; 2026-12-03). */
export const partyClass = (party: string) => `pt-${party.toLowerCase().replace(/[^a-z]/g, '')}`;
/**
 * El mismo indicador para varios presidentes, contado desde su toma de posesión: años en el cargo en horizontal
 * y, en vertical, 100 el día que empieza (o la diferencia en puntos, si el indicador es un porcentaje).
 */
export function aligned(id: string, pres: President[]): { series: Aligned[]; pp: boolean } | null {
  const i = indicatorOf(id);
  if (!i) return null;
  const pp = isPct(i.unit);
  const base = balancePoints(i);
  const pts = i.frequency === 'anual' ? base : rolling(base, i.id);
  const out: Aligned[] = [];
  for (const p of pres) {
    const row = loadBalance(p.key)?.rows.find((r) => r.id === id);
    if (!row || row.kind !== 'nivel' || row.v0 === undefined || (id === dirce.indicador && row.break)) continue;
    const a = tNum(row.t0);
    const b = tNum(row.t1);
    const start = tNum(p.start);
    const inside = pts.filter((q) => { const x = tNum(q.t); return x >= a - 1e-6 && x <= b + 1e-6; });
    if (inside.length < 3) continue;
    const v0 = inside[0].v;
    let xy = inside.map((q, k) => ({ x: k === 0 ? 0 : Math.max(0, tNum(q.t) - start), y: pp ? q.v - v0 : (q.v / v0) * 100 }));
    const stride = Math.ceil(xy.length / 60);
    if (stride > 1) xy = xy.filter((_, k) => k === 0 || (xy.length - 1 - k) % stride === 0);
    const last = xy[xy.length - 1].y;
    const end = pp ? `${sign(last)}${n(Math.abs(last), 1)} puntos` : `${sign(last - 100)}${n(Math.abs(last - 100), 1)} %`;
    out.push({ key: p.key, label: shortName(p.key), party: p.party_short, end, pts: xy });
  }
  return out.length >= 2 ? { series: out, pp } : null;
}

const SHORT: Record<string, string> = { suarez: 'Suárez', 'calvo-sotelo': 'Calvo-Sotelo', gonzalez: 'González', aznar: 'Aznar', zapatero: 'Zapatero', rajoy: 'Rajoy', sanchez: 'Sánchez' };
const FULL: Record<string, string> = { suarez: 'Adolfo Suárez', 'calvo-sotelo': 'Leopoldo Calvo-Sotelo', gonzalez: 'Felipe González', aznar: 'José María Aznar', zapatero: 'José Luis Rodríguez Zapatero', rajoy: 'Mariano Rajoy', sanchez: 'Pedro Sánchez' };
export const shortName = (key: string) => SHORT[key] ?? key;
export const fullName = (key: string) => FULL[key] ?? key;
/** Años en el cargo, con un decimal. */
export const yearsIn = (p: President) => p.days / 365.25;

// --- Gráfica de mandatos alineados ---------------------------------------------------------------------


const DASH = ['', '7 4', '2 4', '10 3 2 3'];
/** Dibuja los mandatos alineados. El presidente de la página va en trazo fuerte; los demás, en grises con distinto trazo. Las líneas no llevan color de partido; el nombre al final de cada una, sí. */
export function alignedSvg(data: { series: Aligned[]; pp: boolean }, current: string, width: number, aria: string, rot?: { inicio: string; anos: (y: number) => string; fmt: (v: number, d: number) => string }): string {
  const wide = width >= 620;
  const height = wide ? 380 : 300;
  const all = data.series.flatMap((s) => s.pts);
  const xMax = Math.max(...all.map((p) => p.x), 1);
  let lo = Math.min(...all.map((p) => p.y));
  let hi = Math.max(...all.map((p) => p.y));
  const span = hi - lo || 1;
  lo -= span * 0.06;
  hi += span * 0.06;
  const ticks = niceTicks(lo, hi, 4);
  lo = ticks[0];
  hi = ticks[ticks.length - 1];
  const fmt = (v: number) => `${data.pp && v > 0 ? '+' : ''}${(rot ? rot.fmt(v, 0) : fmtNumber(v, 0)).replace(/^-/, MINUS)}`;
  const left = Math.max(...ticks.map((v) => fmt(v).length)) * 6.7 + 12;
  // En ancho, nombre y cambio al final de cada línea; en el móvil, solo el nombre.
  const labels = data.series.map((s) => (wide ? `${s.label} ${s.end}` : s.label));
  const right = width - (Math.max(...labels.map((l) => l.length)) * (wide ? 7.2 : 6.9) + (wide ? 18 : 14));
  const top = 12;
  const bottom = height - 28;
  const X = (x: number) => left + (x / xMax) * (right - left);
  const Y = (v: number) => top + ((hi - v) / (hi - lo)) * (bottom - top);
  const zero = data.pp ? 0 : 100;
  let s = `<svg class="chart bal-aligned" role="img" aria-label="${aria.replace(/"/g, '&quot;')}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;
  for (const v of ticks) {
    s += `<line class="${v === zero ? 'zero' : 'grid'}" x1="${left}" x2="${right.toFixed(1)}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/>`;
    s += `<text x="${(left - 8).toFixed(1)}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${fmt(v)}</text>`;
  }
  const step = xMax / 2 > (wide ? 5 : 3) ? 2 : 1;
  for (let y = 0; y <= xMax + 1e-6; y += step) {
    // Sin rótulo si quedaría pegado a «Inicio».
    if (y > 0 && X(y) - X(0) < (wide ? 72 : 125)) continue;
    const label = y === 0 ? (rot?.inicio ?? 'Inicio') : rot ? rot.anos(y) : `${y} ${y === 1 ? 'año' : 'años'}`;
    s += `<text x="${X(y).toFixed(1)}" y="${height - 8}" text-anchor="${y === 0 ? 'start' : 'middle'}">${label}</text>`;
  }
  // El presidente de la página se pinta el último para que quede encima.
  const order = data.series.map((x, k) => ({ x, k })).sort((a, b) => Number(a.x.key === current) - Number(b.x.key === current));
  let other = 0;
  const style = new Map<number, string>();
  for (const { x, k } of order) {
    const me = x.key === current;
    const dash = me ? '' : DASH[(other++ % (DASH.length - 1)) + 1];
    style.set(k, dash);
    const d = x.pts.map((p, j) => `${j ? 'L' : 'M'}${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}`).join('');
    s += `<path class="${me ? 'al-me' : 'al-other'}" d="${d}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
    const l = x.pts[x.pts.length - 1];
    s += `<circle class="${me ? 'al-dot-me' : 'al-dot'}" cx="${X(l.x).toFixed(1)}" cy="${Y(l.y).toFixed(1)}" r="${me ? 4.5 : 3.5}"/>`;
  }
  {
    const tags = data.series.map((x, k) => ({ k, y: Y(x.pts[x.pts.length - 1].y), x: X(x.pts[x.pts.length - 1].x) })).sort((a, b) => a.y - b.y);
    const gap = wide ? 17 : 15;
    for (let j = 1; j < tags.length; j++) if (tags[j].y - tags[j - 1].y < gap) tags[j].y = tags[j - 1].y + gap;
    for (const t of tags) {
      const x = data.series[t.k];
      const rest = wide ? ` ${x.end}` : '';
      s += `<text class="${x.key === current ? 'al-tag-me' : 'al-tag'}" x="${(t.x + 8).toFixed(1)}" y="${(t.y + 4).toFixed(1)}"><tspan class="${partyClass(x.party)}">${x.label}</tspan>${rest}</text>`;
    }
  }
  s += '</svg>';
  return s;
}
/** El trazo con el que se dibuja a cada presidente en la gráfica alineada, para la leyenda. */
export function alignedDash(keys: string[], current: string): Record<string, string> {
  const out: Record<string, string> = {};
  let other = 0;
  for (const k of keys.filter((x) => x !== current)) out[k] = DASH[(other++ % (DASH.length - 1)) + 1];
  out[current] = '';
  return out;
}
