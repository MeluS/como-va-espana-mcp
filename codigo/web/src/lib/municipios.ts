// Ficha de un municipio: columnas, textos y plantilla. Lo usan la página (al construirla) y el buscador (en el navegador).

import { signOf } from './format';

/** Un municipio en corto: [código INE, nombre, población, población diez años antes, paro, paro un año antes, renta por persona, renta por hogar, alquiler al mes, alquiler por m², criminalidad, viviendas turísticas, edad media, % de 65 años o más, % de menores de 16, % de nacidos en el extranjero, índice de Gini, relación P80/P20, saldo con el extranjero por 1.000 habitantes, el mismo saldo en personas, españoles en el extranjero inscritos aquí por 1.000 habitantes, los mismos en personas, esperanza de vida al nacer, % de viviendas vacías, % de viviendas que no son residencia habitual, afiliados a la Seguridad Social por cada 100 habitantes, los mismos afiliados, y de las cuentas del ayuntamiento por habitante: gasto, impuestos y tasas, superávit o déficit y gasto social, tipo del IBI urbano y cuota del impuesto de circulación de un turismo de 12 a 16 CV, valor tasado por m², compraventas por 1.000 habitantes y en viviendas, precio medio de compraventa de una vivienda escriturado ante notario y lo que cobró el alcalde en el año, la tasa de paro del INE y la deuda del ayuntamiento por habitante a 31 de diciembre]. */
export type MuniRow = [string, string, ...(number | null)[]];
/** Número de columnas de una fila. */
export const MUNI_COLS = 40;

export type MuniMeta = {
  /** Periodo de cada dato, ya escrito: «octubre de 2026». */
  t: Record<string, string>;
  /** Periodo de cada dato tal como viene en la serie («2024», «2026-10»), para la etiqueta del año. */
  tr?: Record<string, string>;
  /** Estado del último periodo, si la fuente lo da como provisional o avance («avance»). */
  st?: Record<string, string>;
  /** El dato de España para comparar. */
  es: Record<string, number | null>;
  /** Provincia de cada código: nombre y dirección de su ficha. */
  prov: Record<string, [string, string | null]>;
  /** Nombres (ya en forma de dirección) que se repiten en más de una provincia: su ficha lleva la provincia detrás. */
  dup: string[];
  /** Cotas del INE por indicador: no publica valores por debajo de la primera ni por encima de la segunda. */
  caps?: Record<string, [number | null, number | null]>;
};

/** `abs`: columna con la cifra en personas (o en lo que diga `absU`) cuando la de `col` es por habitante (se enseña al lado). */
export type Metric = { k: string; col: number; name: string; suffix: string; u?: string; dec: number; id: string; none: string; abs?: number; absU?: string };
export const METRICS: Metric[] = [
  { k: 'pob', col: 2, name: 'Población', suffix: ' habitantes', dec: 0, id: 'poblacion', none: 'Sin dato de población.' },
  { k: 'edad', col: 12, name: 'Edad media', suffix: ' años', u: ' años', dec: 1, id: 'edad-media', none: 'Sin dato de edad.' },
  { k: 'may65', col: 13, name: 'Población de 65 años o más', suffix: ' % de la población', u: ' %', dec: 1, id: 'mayores-65-pct', none: 'Sin dato de edad.' },
  { k: 'men16', col: 14, name: 'Población menor de 16 años', suffix: ' % de la población', u: ' %', dec: 1, id: 'menores-16-pct', none: 'Sin dato de edad.' },
  { k: 'extr', col: 15, name: 'Nacidos en el extranjero', suffix: ' % de la población', u: ' %', dec: 1, id: 'poblacion-nacida-extranjero', none: 'Sin dato de lugar de nacimiento.' },
  { k: 'migr', col: 18, abs: 19, name: 'Llegadas del extranjero menos salidas', suffix: ' por 1.000 habitantes', dec: 1, id: 'migracion-exterior', none: 'Sin dato de migraciones.' },
  { k: 'pere', col: 20, abs: 21, name: 'Inscritos aquí que viven en el extranjero', suffix: ' por 1.000 habitantes', dec: 1, id: 'espanoles-extranjero', none: 'Sin dato de españoles en el extranjero.' },
  { k: 'evida', col: 22, name: 'Esperanza de vida al nacer', suffix: ' años', u: ' años', dec: 1, id: 'esperanza-vida', none: 'Sin dato: el INE solo la calcula para los municipios grandes.' },
  { k: 'paro', col: 4, name: 'Paro registrado', suffix: ' personas', dec: 0, id: 'paro-registrado', none: 'Sin dato del último mes: en los municipios muy pequeños no se publica todos los meses.' },
  { k: 'tparo', col: 38, name: 'Tasa de paro (estimación anual del INE)', suffix: ' % de la población activa', u: ' %', dec: 1, id: 'tasa-paro-municipios', none: 'Sin dato: el INE solo la estima para los municipios de más de 20.000 habitantes (Indicadores Urbanos).' },
  { k: 'afi', col: 25, abs: 26, name: 'Afiliados a la Seguridad Social', suffix: ' por cada 100 habitantes', dec: 1, id: 'afiliados-ss-ultimo-dia', none: 'Sin dato: si algún régimen tiene menos de cinco afiliados, la Seguridad Social no da la cifra exacta del municipio.' },
  { k: 'renta', col: 6, name: 'Renta media por persona', suffix: ' € al año', u: ' €', dec: 0, id: 'renta-media', none: 'Sin dato de renta.' },
  { k: 'rentaHogar', col: 7, name: 'Renta media por hogar', suffix: ' € al año', u: ' €', dec: 0, id: 'renta-hogar', none: 'Sin dato de renta.' },
  { k: 'gini', col: 16, name: 'Desigualdad de renta (Gini)', suffix: ' sobre 100', u: '', dec: 1, id: 'gini-renta', none: 'Sin dato: no se publica en los municipios de menos de 100 habitantes.' },
  { k: 'p8020', col: 17, name: 'Rentas altas frente a bajas (P80/P20)', suffix: ' veces', u: '', dec: 1, id: 'renta-p80-p20', none: 'Sin dato: no se publica en los municipios de menos de 100 habitantes.' },
  { k: 'alqMes', col: 8, name: 'Alquiler oficial al mes (contratos)', suffix: ' € al mes', u: ' €', dec: 0, id: 'alquiler-medio', none: 'Sin dato: solo se publica donde hay suficientes alquileres declarados.' },
  { k: 'alqM2', col: 9, name: 'Alquiler oficial por metro cuadrado (contratos)', suffix: ' € al mes', u: ' €', dec: 2, id: 'alquiler-m2', none: 'Sin dato: solo se publica donde hay suficientes alquileres declarados.' },
  { k: 'vtas', col: 33, name: 'Precio de la vivienda (valor tasado)', suffix: ' € el metro cuadrado', u: ' €', dec: 0, id: 'precio-vivienda-m2', none: 'Sin dato: el Ministerio de Vivienda solo lo da en los municipios de más de 25.000 habitantes con suficientes tasaciones.' },
  { k: 'escr', col: 36, name: 'Precio de compraventa de una vivienda', suffix: ' € de media', u: ' €', dec: 0, id: 'precio-compraventa-vivienda', none: 'Sin dato: el INE solo lo da para los municipios de más de 20.000 habitantes.' },
  { k: 'compr', col: 34, abs: 35, absU: 'viviendas vendidas', name: 'Compraventas de vivienda', suffix: ' por 1.000 habitantes en el trimestre', dec: 1, id: 'transacciones-vivienda', none: 'Sin dato de compraventas.' },
  { k: 'crim', col: 10, name: 'Infracciones penales', suffix: ' por 1.000 habitantes', dec: 1, id: 'criminalidad-tasa', none: 'Sin dato: solo se publica para municipios de más de 20.000 habitantes.' },
  { k: 'tur', col: 11, name: 'Viviendas turísticas', suffix: ' % de las viviendas', u: ' %', dec: 2, id: 'viviendas-turisticas-pct', none: 'Sin dato de viviendas turísticas.' },
  { k: 'ayGas', col: 27, name: 'Gasto del ayuntamiento', suffix: ' € por habitante', u: ' €', dec: 0, id: 'ayto-gasto-habitante', none: 'Sin dato: el ayuntamiento no ha mandado a Hacienda las cuentas del último año.' },
  { k: 'ayImp', col: 28, name: 'Impuestos y tasas del ayuntamiento', suffix: ' € por habitante', u: ' €', dec: 0, id: 'ayto-impuestos-habitante', none: 'Sin dato: el ayuntamiento no ha mandado a Hacienda las cuentas del último año.' },
  { k: 'aySal', col: 29, name: 'Superávit o déficit del ayuntamiento', suffix: ' € por habitante', u: ' €', dec: 0, id: 'ayto-saldo-habitante', none: 'Sin dato: el ayuntamiento no ha mandado a Hacienda las cuentas del último año.' },
  { k: 'aySoc', col: 30, name: 'Gasto social del ayuntamiento', suffix: ' € por habitante', u: ' €', dec: 0, id: 'ayto-gasto-social-habitante', none: 'Sin dato: el ayuntamiento no ha mandado a Hacienda las cuentas del último año.' },
  { k: 'ayDeu', col: 39, name: 'Deuda del ayuntamiento', suffix: ' € por habitante', u: ' €', dec: 0, id: 'ayto-deuda-habitante', none: 'Sin dato de deuda: Hacienda no da la del ayuntamiento en su último informe.' },
  { k: 'alc', col: 37, name: 'Sueldo del alcalde', suffix: ' € al año', u: ' €', dec: 0, id: 'sueldo-alcalde', none: 'Sin dato: el ayuntamiento no ha mandado sus datos a Función Pública.' },
  { k: 'ibi', col: 31, name: 'Tipo del IBI urbano', suffix: ' %', u: ' %', dec: 3, id: 'ibi-tipo-urbana', none: 'Sin dato: Hacienda no lo recoge en el País Vasco ni en Navarra, que tienen sus propios impuestos.' },
  { k: 'ivtm', col: 32, name: 'Impuesto de circulación (coche de 12 a 16 CV)', suffix: ' € al año', u: ' €', dec: 2, id: 'ivtm-turismo', none: 'Sin dato: Hacienda no lo recoge en el País Vasco ni en Navarra, que tienen sus propios impuestos.' },
  { k: 'vac', col: 23, name: 'Viviendas vacías (Censo 2021)', suffix: ' % de las viviendas', u: ' %', dec: 1, id: 'viviendas-vacias-pct', none: 'Sin dato: el INE solo lo da para unos 3.100 municipios.' },
  { k: 'nop', col: 24, name: 'Viviendas que no son residencia habitual (Censo 2021)', suffix: ' % de las viviendas', u: ' %', dec: 1, id: 'viviendas-no-principales-pct', none: 'Sin dato del Censo.' },
];

/** « o más» o « o menos» cuando la cifra es una de las cotas con las que el INE tapa los valores extremos. */
export function capText(meta: Pick<MuniMeta, 'caps'>, id: string, v: number | null): string {
  const c = meta.caps?.[id];
  if (!c || v == null) return '';
  return c[1] != null && v >= c[1] ? ' o más' : c[0] != null && v <= c[0] ? ' o menos' : '';
}

export const slugOf = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** Los municipios desde este número de habitantes (el 97 % de la población) tienen ficha compilada, con su evolución.
 *  Los más pequeños (unos 5.000) también tienen ficha en /municipio/<nombre>/, pero la sirve el Worker a partir de
 *  /municipio/pequenos/ (9-12-2026): así no suman ficheros ni minutos a cada publicación. */
export const MUNI_PAGE_MIN = 1000;
/** Ficha compilada por Astro (src/pages/municipio/[slug]/). */
export const fichaEstatica = (r: MuniRow) => (r[2] ?? 0) >= MUNI_PAGE_MIN;
/** Todos los municipios tienen ficha: compilada (fichaEstatica) o servida por el Worker (worker/municipios-pequenos.js). */
export const hasPage = (r: MuniRow) => !!r[1];
/** Dirección de la ficha de un municipio: /municipio/getafe/, o /municipio/mieres-asturias/ si el nombre se repite. */
export function muniHref(r: MuniRow, meta: Pick<MuniMeta, 'prov' | 'dup'>): string {
  const base = slugOf(r[1]);
  return `/municipio/${meta.dup.includes(base) ? `${base}-${slugOf(meta.prov[r[0].slice(0, 2)]?.[0] ?? r[0])}` : base}/`;
}

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const n = (v: number, d = 0) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' } as Intl.NumberFormatOptions);

/** Parados por cada 100 habitantes: la forma de comparar el paro registrado entre municipios de distinto tamaño. */
export const paroRate = (r: MuniRow) => (r[4] != null && r[2] ? (r[4] / r[2]) * 100 : null);
export const valueOf = (r: MuniRow, m: Metric) => (m.k === 'paro' ? paroRate(r) : (r[m.col] as number | null));

const sorted = new Map<string, number[]>();
/** Puesto de mayor a menor entre los municipios con dato, y cuántos son. */
export function rankOf(rows: MuniRow[], m: Metric, v: number): { pos: number; total: number } {
  let list = sorted.get(m.k);
  if (!list) { list = rows.map((r) => valueOf(r, m)).filter((x): x is number => x != null).sort((a, b) => b - a); sorted.set(m.k, list); }
  let lo = 0; let hi = list.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (list[mid] > v) lo = mid + 1; else hi = mid; }
  return { pos: lo + 1, total: list.length };
}

/** Por encima o por debajo de qué parte de los municipios con dato queda un valor: el porcentaje del lado mayor, en positivo si es «por encima» y en negativo si es «por debajo». Se redondea hacia abajo para no exagerar. */
export function ladoEnEspana(rows: MuniRow[], m: Metric, v: number): { p: number; total: number } {
  const { pos, total } = rankOf(rows, m, v);
  const list = sorted.get(m.k)!;
  let lo = pos - 1; let hi = list.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (list[mid] >= v) lo = mid + 1; else hi = mid; }
  return { p: lado(list.length - lo, pos - 1, total), total };
}
/** El lado mayor a partir de cuántos tienen menos y cuántos más. */
export function lado(menos: number, mas: number, total: number): number {
  if (total < 2) return 0;
  const a = Math.floor((menos / total) * 100); const b = Math.floor((mas / total) * 100);
  return a >= b ? a : -b;
}
/** «Por encima del 67 % de los municipios de España», o «por debajo» si es el lado mayor. Vacío si no hay con qué comparar. */
export function ladoTexto(p: number, de = 'los municipios de España'): string {
  if (!p) return '';
  return `${p > 0 ? 'Por encima' : 'Por debajo'} del ${Math.abs(p)} % de ${de}`;
}

const signed = (v: number, d: number) => `${signOf(v, d)}${n(Math.abs(v), d)}`;

export function muniHtml(r: MuniRow, rows: MuniRow[], meta: MuniMeta): string {
  const prov = meta.prov[r[0].slice(0, 2)];
  const blocks = METRICS.map((m) => {
    const raw = r[m.col] as number | null;
    if (raw == null) return `<div class="mu-m is-none"><span class="mu-name">${m.name}</span><span class="note">${m.none}</span></div>`;
    const cmp = valueOf(r, m)!;
    const { pos, total } = rankOf(rows, m, cmp);
    const share = total > 1 ? ((total - pos) / (total - 1)) * 100 : 100;
    const frase = ladoTexto(ladoEnEspana(rows, m, cmp).p);
    const extra: string[] = [];
    if (m.k === 'pob' && r[3]) { const d = (raw / r[3] - 1) * 100; extra.push(`${signed(d, 1)} % desde ${meta.t.pob10}`); }
    if (m.abs != null && r[m.abs] != null) extra.push(`${n(r[m.abs] as number)} ${m.absU ?? 'personas'}`);
    if (m.k === 'paro') {
      if (r[5] != null) { const d = raw - r[5]; extra.push(d === 0 ? 'Igual que hace un año' : `<span class="${d < 0 ? 'tone-good' : 'tone-bad'}">${signed(d, 0)} en un año</span>`); }
      extra.push(`${n(cmp, 1)} por cada 100 habitantes${meta.es.paro != null ? ` (España: ${n(meta.es.paro, 1)})` : ''}`);
    } else if (meta.es[m.k] != null) extra.push(`España: ${n(meta.es[m.k]!, m.dec)}${m.u ?? ''}`);
    return `<div class="mu-m"><span class="mu-name">${m.name}</span>`
      + `<span class="mu-val">${n(raw, m.dec)}<small>${m.suffix}${capText(meta, m.id, raw)}</small></span>`
      + `<span class="note">${[meta.t[m.k], ...extra].join(' · ')}</span>`
      + (frase ? `<span class="mu-lado">${frase}${m.k === 'paro' ? ', en parados por habitante' : ''}</span>` : '')
      + `<span class="mu-pos" aria-hidden="true"><i style="width:${share.toFixed(1)}%"></i></span>`
      + `<span class="note mu-rank">Puesto ${n(pos)} de ${n(total)}${m.k === 'paro' ? ' en parados por habitante' : ''}</span></div>`;
  }).join('');
  return `<article class="mu" data-code="${r[0]}"><header><div><h3 class="h3">${esc(r[1])}</h3><span class="note">${prov ? `Provincia de ${esc(prov[0])}` : ''}</span></div>`
    + `<button type="button" class="mu-x" data-remove="${r[0]}" aria-label="Quitar ${esc(r[1])}">Quitar</button></header>${blocks}`
    + `<p class="mu-links">${[hasPage(r) ? `<a href="${muniHref(r, meta)}"><b>Ver la ficha de ${esc(r[1])}</b></a>` : '', prov?.[1] ? `<a href="${prov[1]}">Ver ${esc(prov[0])}</a>` : ''].filter(Boolean).join(' · ')}</p></article>`;
}

export function optionHtml(r: MuniRow, meta: MuniMeta): string {
  const prov = meta.prov[r[0].slice(0, 2)];
  return `<button type="button" class="mu-opt" data-pick="${r[0]}"><b>${esc(r[1])}</b><span class="note">${prov ? esc(prov[0]) : ''}${r[2] != null ? ` · ${n(r[2])} habitantes` : ''}</span></button>`;
}
