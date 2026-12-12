import { esMediaNominalPension, medidaPension } from './pensiones-nominales.ts';
// Código de cada serie en su fuente oficial y estado del dato (provisional, avance, definitivo...) tal como lo marca la fuente.
// Lo escribe ingest/ en el catálogo (`series`, `series_regions`, `status_from`) y en cada serie (`estado`).
import { limiteBde } from '../../../ingest/src/sources/balanza-edicion.ts';
import type { Indicator, Series } from './data';

import { esEstimacionAlquiler } from './format.ts';

export function fuentesCalendarioCensal(id: string) {
  if (id !== 'viviendas-vacias-pct' && id !== 'viviendas-no-principales-pct') return undefined;
  return [
    { nombre: 'Periodicidad del Censo de Viviendas', url: 'https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736176992&idp=1254735576757&menu=faq' },
    { nombre: 'Calendario de difusión del INE para 2027', url: 'https://www.ine.es/dynt3/Calendario/es/calenHTML.htm?q=2027' },
  ];
}

export type SeriesRef = { org: string; code: string; role?: string; latest_scope?: string; url?: string };
export type TipoDato = 'provisional' | 'avance' | 'estimado' | 'previsión' | 'definitivo' | 'sin marca de provisional';

export const TIPO_ROTULO: Record<TipoDato, string> = {
  'sin marca de provisional': 'Sin marca de provisional',
  provisional: 'Provisional', avance: 'Avance', estimado: 'Estimado', 'previsión': 'Previsión', definitivo: 'Definitivo',
};

/** Le da prioridad al organismo y a la tabla del territorio. El nombre del catálogo es el nacional.
 * En las tablas del INE se conserva el nombre de la encuesta cuando el catálogo la atribuye solo al INE. */
export function nombreFuenteTerritorial(nacional: string, ref?: SeriesRef): string {
  if (!ref) return nacional;
  if (ref.org === 'INE' && ref.code.startsWith('tabla ') && nacional.startsWith('INE, ') && !nacional.includes(';')) return nacional;
  return ref.org;
}

export function fuenteDelLugar(i: Indicator, level: 'ccaa' | 'prov' | 'muni'): string {
  return nombreFuenteTerritorial(i.source, i.series_regions?.[level]);
}

/** Qué quiere decir cada estado, para quien lee la ficha o pregunta a un asistente. */
export const TIPO_EXPLICA: Record<TipoDato, string> = {
  'sin marca de provisional': 'Eurostat no asigna la marca de provisional a esta observación',
  provisional: 'la fuente lo publica como provisional: puede cambiar cuando lo revise',
  avance: 'es un avance que la fuente adelanta antes del dato completo: puede cambiar',
  estimado: 'la fuente lo da como estimación',
  'previsión': 'la fuente lo da como previsión, no como dato observado',
  definitivo: 'la fuente no lo marca como provisional',
};

/**
 * Estado de un periodo según la fuente. `null` cuando la fuente no lo indica (no se puede saber si es definitivo).
 * Sin marca, un dato del INE es definitivo (el INE marca todos); en Eurostat y el BCE, sin marca de provisional.
 */
export function tipoDato(i: Indicator, s: Pick<Series, 'estado'>, t: string, organismo?: string): TipoDato | null {
  const e = s.estado?.[t];
  if (e) return e;
  if (i.id === 'saldo-exterior' && i.status_from === 'Eurostat' && (!organismo || organismo === 'Eurostat')) return 'sin marca de provisional';
  return i.status_from && (!organismo || organismo === i.status_from) ? 'definitivo' : null;
}

/** «EPA452434 (INE)»: el código y su organismo, en una línea. */
export const codigoTexto = (r: SeriesRef) => `${r.code} (${r.org}${r.role ? `, ${r.role}` : ''})`;

/** Las series de origen del dato de España con su código (sin las piezas que no son una serie de la fuente). */
export const seriesDe = (i: Indicator): SeriesRef[] => i.series ?? [];

const DE: Record<string, string> = { INE: 'el INE', Eurostat: 'Eurostat', BCE: 'el BCE', IGAE: 'la IGAE' };

/** Una frase sobre el estado de un dato: «Provisional según Eurostat: puede cambiar cuando lo revise.» */
export function tipoFrase(i: Indicator, tipo: TipoDato | null, organismo?: string): string {
  // Las series que escribe un script propio (`static`) no tienen `status_from`, pero pueden marcar sus periodos
  // provisionales o de avance cuando la fuente lo dice (convenios colectivos): entonces se cuenta.
  if (i.id === 'balanza-cuenta-corriente' && !tipo) return limiteBde;
  if (tipo === 'sin marca de provisional') return 'Eurostat no marca esta observación como provisional.';
  if (!tipo || (!organismo && !i.status_from && tipo === 'definitivo')) return 'La fuente no indica si es provisional o definitivo.';
  const org = organismo ?? i.status_from;
  const quien = org ? (DE[org] ?? org) : 'la fuente';
  if (tipo === 'definitivo') return org === 'INE' ? 'Definitivo, según el INE.' : `Sin marca de provisional en ${quien}.`;
  const CORTO: Record<TipoDato, string> = {
    provisional: 'puede cambiar cuando lo revise', avance: 'se adelanta antes del dato completo y puede cambiar', estimado: 'es una estimación',
    'previsión': 'no es un dato observado', definitivo: '', 'sin marca de provisional': '',
  };
  return `${TIPO_ROTULO[tipo]} según ${quien}: ${CORTO[tipo]}.`;
}

/**
 * Las series de origen que se enseñan junto a un dato: las de España o las de un nivel territorial.
 * `short`: solo códigos breves (sin descripciones largas ni las piezas de años anteriores), para fichas pequeñas.
 */
export function refsDe(i: Indicator, level?: 'ccaa' | 'prov' | 'muni', short = false): SeriesRef[] {
  const all = level ? (i.series_regions?.[level] ? [i.series_regions[level]!] : []) : (i.series ?? []);
  const real = all.filter((r) => !r.code.startsWith('años anteriores') && !r.code.startsWith('periodos más recientes') && !r.code.startsWith('elaborada con'));
  // En corto, sin los filtros entre paréntesis («tabla 65349»): el detalle está en la ficha del indicador.
  return short ? real.map((r) => ({ ...r, code: r.code.replace(/ \(.*\)$/, '') })).filter((r) => r.code.length <= 40) : real;
}

/** El estado del último dato si no es definitivo («provisional», «avance»…), o null. */
export function marcaUltimo(i: Indicator, s: Pick<Series, 'estado' | 'points'>): Exclude<TipoDato, 'definitivo'> | null {
  const last = s.points[s.points.length - 1];
  const t = last ? tipoDato(i, s, last.t, last.origen?.organismo) : null;
  return t && t !== 'definitivo' && t !== 'sin marca de provisional' ? t : null;
}

/** Cómo está medida la serie, según su nombre en la fuente y los filtros de su código. Solo lo que se puede afirmar. */
export type Medida = { nombre_en_la_fuente?: string; ajuste_estacional?: string; precios?: string; base?: string };

export function medidaDe(i: Indicator, s: Pick<Series, 'source_name'>): Medida {
  const nombre = s.source_name;
  const txt = `${nombre ?? ''} ${(i.series ?? []).map((r) => r.code).join(' ')}`;
  const out: Medida = {};
  if (nombre) out.nombre_en_la_fuente = nombre;
  // Ajuste estacional: el código de Eurostat (s_adj) o lo que dice el nombre del INE, el BdE o el BCE.
  const codigos = (i.series ?? []).flatMap(r => Array.from(r.code.matchAll(/\bs_adj=(\w+)/gi), m => m[1].toUpperCase()));
  const ajustes: Record<string,string> = { NSA: 'Sin desestacionalizar (datos brutos)', SA: 'Desestacionalizada', CA: 'Corregida de calendario', SCA: 'Corregida de efectos estacionales y de calendario' };
  if (codigos.length) {
    if (new Set(codigos).size === 1 && ajustes[codigos[0]]) out.ajuste_estacional = ajustes[codigos[0]];
  } else if (/unadjusted|neither seasonally|not seasonally adjusted|sin (?:ajuste estacional|desestacionalizar)|no (?:desestacionalizad|ajustad[oa]s? (?:estacionalmente|de estacionalidad))|no corregid[oa]s? de efectos estacionales/i.test(txt)) out.ajuste_estacional = ajustes.NSA;
  else if (/seasonally and calendar adjusted|corregid[oa]s? de efectos estacionales y (de )?calendario|\bCVEC\b|ajustad[oa]s? de estacionalidad y calendario/i.test(txt)) out.ajuste_estacional = ajustes.SCA;
  else if (/seasonally adjusted|desestacionalizad|corregid[oa]s? de efectos estacionales/i.test(txt)) out.ajuste_estacional = ajustes.SA;
  else if (/calendar adjusted|corregid[oa]s? de (efectos de )?calendario/i.test(txt)) out.ajuste_estacional = ajustes.CA;
  else if (/datos? brutos?|\bdato base\b|\boriginal(es)?\b/i.test(txt)) out.ajuste_estacional = ajustes.NSA;
  // Precios: volumen encadenado o precios constantes (descuenta la inflación) frente a precios corrientes.
  if (/unit=CLV|chain linked volume|vol[uú]men(es)? encadenad|precios constantes/i.test(txt)) out.precios = 'Volumen encadenado: descuenta la subida de los precios';
  else if (esMediaNominalPension(i.id)) out.precios = medidaPension;
  else if (/unit=CP_|current prices|precios corrientes/i.test(txt)) out.precios = 'Precios corrientes: no descuenta la subida de los precios';
  const base = /\b(?:base|año base)\s+(\d{4})\b/i.exec(txt)?.[1] ?? /unit=I(\d{2})\b/.exec(txt)?.[1]?.replace(/^/, '20') ?? /\b(\d{4})\s*=\s*100\b/.exec(txt)?.[1];
  if (base && !esEstimacionAlquiler(i.id)) out.base = `${base} = 100`;
  return out;
}

/** En la comparación internacional, España puede usar una fuente distinta a la ficha nacional. */
export function fuenteEuropea(id: string, nacional: string, refs?: SeriesRef[] | null): string {
  if (['vacunacion-sarampion-1', 'vacunacion-sarampion-2', 'vacunacion-dtp3', 'vacunacion-vph'].includes(id))
    return 'OMS y UNICEF, estimaciones de cobertura de vacunación (WUENIC)';
  return [...new Set(refs?.map(r => r.org))].join(' y ') || nacional;
}
