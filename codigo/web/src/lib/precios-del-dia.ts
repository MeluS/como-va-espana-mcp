// Página /mercados/del-dia/ «Precios y mercados del día» (pedida el 2026-12-11; diseño A del lienzo: fichas con
// minigráfica y, al tocar una, su gráfica y su detalle) y el apartado `precios_del_dia` de `datos_a_fondo` en el MCP.
// Las dos leen de aquí para dar las mismas cifras con el mismo periodo.
//
// Colores: la flecha dice si sube o baja; el tono, si es bueno o malo para el bolsillo o los ahorros, con el `better`
// de cada indicador (la misma regla que la portada). El euro-dólar, el oro y el tipo del BCE son neutros.
import { loadCatalog, loadSeries, loadEu, loadRegions, placeName, type Indicator } from './data';
import { fmtNumber, periodLabel, type Point } from './format';
import { cuota, EJEMPLO_HIPOTECA } from './hipoteca';
import { contextoDe } from './contexto-historico';

export { cuota };
export const PRECIOS_DIA_URL = '/mercados/del-dia/';

type Grupo = { titulo: string; ids: string[] };
export const GRUPOS: Grupo[] = [
  { titulo: 'En el surtidor y en casa', ids: ['gasolina-95-estaciones', 'gasoleo-a-estaciones', 'precio-luz-pvpc', 'precio-electricidad'] },
  { titulo: 'Dinero e hipoteca', ids: ['euribor-12m-diario', 'tipo-bce', 'bono-10-anos-diario', 'euro-dolar'] },
  { titulo: 'Materias primas y bolsa', ids: ['brent', 'oro', 'ibex-35'] },
];

/** Nombre corto de la ficha y nota de la fuente cuando la serie no es de cada día. */
const CORTO: Record<string, { n: string; nota?: string }> = {
  'gasolina-95-estaciones': { n: 'Gasolina 95' },
  'gasoleo-a-estaciones': { n: 'Gasóleo A' },
  'precio-luz-pvpc': { n: 'Luz regulada (PVPC)', nota: 'media del día' },
  'precio-electricidad': { n: 'Luz en el mercado mayorista', nota: 'media del día' },
  'euribor-12m-diario': { n: 'Euríbor a 12 meses' },
  'tipo-bce': { n: 'Tipo del BCE (depósito)' },
  'bono-10-anos-diario': { n: 'Bono español a 10 años' },
  'euro-dolar': { n: 'Euro-dólar' },
  brent: { n: 'Petróleo Brent' },
  oro: { n: 'Oro', nota: 'media mensual' },
  'ibex-35': { n: 'IBEX 35', nota: 'cierre mensual' },
};

/** Por qué una serie no es de cada día: va en la ficha y en el MCP. */
export const SIN_DIARIO: Record<string, string> = {
  oro: 'El precio de cada día (LBMA, Londres) es de pago; el Banco Mundial publica gratis la media de cada mes.',
  'ibex-35': 'BME, que calcula el índice, no publica los cierres de cada día en abierto; sí el de cada mes, unos días después.',
  'gasolina-95-estaciones': 'Un dato por día en los dos últimos meses; antes, el del día 1 de cada mes.',
  'gasoleo-a-estaciones': 'Un dato por día en los dos últimos meses; antes, el del día 1 de cada mes.',
};

/** Precios que no son de España: la gráfica no los etiqueta como «España». */
export const INTERNACIONAL = new Set(['brent', 'oro', 'euro-dolar', 'tipo-bce', 'euribor-12m-diario']);

/** `n`, `modo` y `dec`: la cifra del cambio sin signo y cómo se lee (céntimos, puntos o %), para escribirla en otra lengua. */
export type Cambio = { etiqueta: string; desde: string; texto: string; dir: 'up' | 'down' | 'flat'; tono: 'good' | 'bad' | 'neutral'; n: number; modo: 'cent' | 'pp' | 'pct'; dec: number };
export type Ficha = {
  id: string; nombre: string; nombre_largo: string; nota: string | null; unidad: string; decimales: number; diaria: boolean;
  fuente: string; url: string | null; better: string;
  ultimo: Point; valor: string;
  dia: Cambio | null; anio: Cambio | null; cambios: Cambio[];
  rango: { min: Point; max: Point; pos: number } | null;
  record: string | null;
  serie: Point[]; mini: Point[];
};

const DIA = 864e5;
const fecha = (t: string) => Date.parse(t.length === 7 ? `${t}-15` : t.length === 4 ? `${t}-07-01` : t);

/** El último dato que no es posterior a `dias` días antes del último (o el primero, si la serie no llega). */
export function haceDias(pts: Point[], dias: number): Point | null {
  const tope = fecha(pts[pts.length - 1].t) - dias * DIA;
  let r: Point | null = null;
  for (const p of pts) { if (fecha(p.t) <= tope) r = p; else break; }
  return r;
}

/** Cambio entre dos datos con la unidad que se entiende: céntimos en €/litro, puntos en tipos, % en el resto. */
export function cambio(ind: Pick<Indicator, 'unit' | 'decimals' | 'better' | 'delta'>, a: Point, b: Point, etiqueta: string): Cambio {
  const d = b.v - a.v;
  let texto: string; let cero: boolean; let n: number; let modo: Cambio['modo']; let dec = 1;
  if (ind.unit === '€/litro') {
    const c = d * 100; cero = Math.abs(c) < 0.05; texto = `${fmtNumber(Math.abs(c), 1)} cént.`; n = Math.abs(c); modo = 'cent';
  } else if ((ind.delta ?? (ind.unit === '%' ? 'pp' : 'pct')) === 'pp') {
    dec = Math.min(ind.decimals ?? 2, 2); cero = Math.abs(d) < 0.5 * 10 ** -dec; texto = `${fmtNumber(Math.abs(d), dec)} puntos`; n = Math.abs(d); modo = 'pp';
  } else {
    const p = a.v ? (d / Math.abs(a.v)) * 100 : 0; cero = Math.abs(p) < 0.05; texto = `${fmtNumber(Math.abs(p), 1)} %`; n = Math.abs(p); modo = 'pct';
  }
  const dir = cero ? 'flat' : d > 0 ? 'up' : 'down';
  const b2 = ind.better ?? 'neutral';
  const tono = dir === 'flat' || b2 === 'neutral' ? 'neutral' : dir === b2 ? 'good' : 'bad';
  return { etiqueta, desde: a.t, texto: dir === 'flat' ? 'sin cambio' : `${dir === 'up' ? '+' : '−'}${texto}`, dir, tono, n, modo, dec };
}

function ficha(ind: Indicator): Ficha | null {
  const pts = loadSeries(ind.id).points;
  if (pts.length < 3) return null;
  const ultimo = pts[pts.length - 1];
  const diaria = ultimo.t.length === 10;
  const dec = ind.decimals ?? 2;
  const anio = haceDias(pts, 365);
  const cambios: Cambio[] = [];
  const dia = cambio(ind, pts[pts.length - 2], ultimo, diaria ? 'Último día' : 'Último mes');
  cambios.push(dia);
  for (const [etq, dias] of (diaria ? [['Una semana', 7], ['Un mes', 30], ['Un año', 365]] : [['Tres meses', 89], ['Un año', 365]]) as [string, number][]) {
    const ref = haceDias(pts, dias);
    if (ref && ref.t !== ultimo.t) cambios.push(cambio(ind, ref, ultimo, etq));
  }
  const ano = pts.filter((p) => fecha(ultimo.t) - fecha(p.t) <= 366 * DIA);
  let rango: Ficha['rango'] = null;
  if (ano.length >= 3) {
    const min = ano.reduce((a, b) => (b.v < a.v ? b : a)), max = ano.reduce((a, b) => (b.v > a.v ? b : a));
    rango = { min, max, pos: max.v === min.v ? 50 : Math.round(((ultimo.v - min.v) / (max.v - min.v)) * 1000) / 10 };
  }
  const ctx = contextoDe(ind, pts);
  // Gráfica: cinco años de una serie diaria (el resto, en su ficha) o desde 2000 la mensual.
  const corte = diaria ? fecha(ultimo.t) - 5 * 366 * DIA : Date.parse('2000-01-01');
  const serie = pts.filter((p) => fecha(p.t) >= corte);
  const mini = pts.filter((p) => fecha(ultimo.t) - fecha(p.t) <= (diaria ? 92 : 731) * DIA);
  return {
    id: ind.id, nombre: CORTO[ind.id]?.n ?? ind.name, nombre_largo: ind.name, nota: CORTO[ind.id]?.nota ?? null,
    unidad: ind.unit, decimales: dec, diaria, fuente: ind.source, url: ind.source_url ?? null, better: ind.better ?? 'neutral',
    ultimo, valor: fmtNumber(ultimo.v, dec), dia, anio: anio && anio.t !== ultimo.t ? cambio(ind, anio, ultimo, 'Un año') : null,
    cambios, rango, record: ctx?.corto ?? null, serie, mini,
  };
}

/** Lo que pesa el crudo en cada litro: el Brent en euros por litro (un barril son 158,987 litros). */
const LITROS_BARRIL = 158.987;

function extrasCarburante(f: Ficha, id: string, semanal: string) {
  const ano = haceDias(f.serie, 365);
  const prov = loadRegions(id, 'prov').map((r) => ({ nombre: placeName(r.name), p: r.points[r.points.length - 1] }))
    .filter((r) => r.p && r.p.t === f.ultimo.t).sort((a, b) => a.p.v - b.p.v);
  const es = loadSeries(semanal).points.at(-1), ue = loadEu(semanal).at(-1);
  const brent = loadSeries('brent').points.at(-1), usd = loadSeries('euro-dolar').points;
  const cambioBrent = brent ? usd.filter((p) => p.t <= brent.t).at(-1) : undefined;
  return {
    deposito: { litros: 50, hoy: Math.round(f.ultimo.v * 50 * 100) / 100, t: f.ultimo.t, hace_un_ano: ano ? Math.round(ano.v * 50 * 100) / 100 : null, t_ano: ano?.t ?? null },
    provincias: prov.length >= 10 ? { t: f.ultimo.t, baratas: prov.slice(0, 3).map((r) => ({ nombre: r.nombre, v: r.p.v })), caras: prov.slice(-3).reverse().map((r) => ({ nombre: r.nombre, v: r.p.v })), total: prov.length } : null,
    ue: es && ue ? { espana: es.v, t_espana: es.t, ue: ue.v, t_ue: ue.t, fuente: 'Comisión Europea, Boletín Petrolero (precios semanales con impuestos)', indicador: semanal } : null,
    crudo: brent && cambioBrent ? { euros_litro: Math.round((brent.v / cambioBrent.v / LITROS_BARRIL) * 1000) / 1000, brent: brent.v, t_brent: brent.t, cambio: cambioBrent.v, t_cambio: cambioBrent.t } : null,
  };
}

function extrasEuribor(f: Ficha) {
  const mes = f.ultimo.t.slice(0, 7);
  const delMes = f.serie.filter((p) => p.t.startsWith(mes));
  const oficial = loadSeries('euribor-12m').points.at(-1);
  const ano = haceDias(f.serie, 365);
  const ej = EJEMPLO_HIPOTECA;
  return {
    mes: { mes, dias: delMes.length, media: Math.round((delMes.reduce((s, p) => s + p.v, 0) / delMes.length) * 1000) / 1000, hasta: f.ultimo.t },
    oficial: oficial ? { t: oficial.t, v: oficial.v } : null,
    hipoteca: ano ? { ...ej, hoy: Math.round(cuota(ej.capital, ej.anos, f.ultimo.v + ej.diferencial)), hace_un_ano: Math.round(cuota(ej.capital, ej.anos, ano.v + ej.diferencial)), t_ano: ano.t } : null,
  };
}

export type PreciosDelDia = {
  grupos: { titulo: string; fichas: Ficha[] }[];
  extras: Record<string, any>;
};

let cache: PreciosDelDia | null = null;
export function preciosDelDia(): PreciosDelDia {
  if (cache) return cache;
  const cat = new Map(loadCatalog().map((i) => [i.id, i]));
  const grupos = GRUPOS.map((g) => ({ titulo: g.titulo, fichas: g.ids.map((id) => cat.get(id)).filter((i): i is Indicator => !!i).map(ficha).filter((f): f is Ficha => !!f) }));
  const todas = new Map(grupos.flatMap((g) => g.fichas).map((f) => [f.id, f]));
  const extras: Record<string, any> = {};
  const g95 = todas.get('gasolina-95-estaciones'), ga = todas.get('gasoleo-a-estaciones'), eur = todas.get('euribor-12m-diario');
  if (g95) extras[g95.id] = extrasCarburante(g95, g95.id, 'gasolina-95');
  if (ga) extras[ga.id] = extrasCarburante(ga, ga.id, 'gasoleo-a');
  if (eur) extras[eur.id] = extrasEuribor(eur);
  cache = { grupos, extras };
  return cache;
}

export const fichaTexto = (f: Ficha) => `${f.valor} ${f.unidad} (${periodLabel(f.ultimo.t)})`;
