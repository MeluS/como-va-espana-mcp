import { esMediaNominalPension, medidaPension, referenciaPension } from './pensiones-nominales.ts';
import { componentesBde } from '../../../ingest/src/sources/balanza-edicion.ts';
import { notasVivienda } from './documentos-vivienda.ts';
import { fechasParaCita } from './procedencia.ts';
import type { OrigenObservacion } from '../../../ingest/src/types';
// Citar, enlazar e insertar un dato. Funciones puras: las usan las páginas (build) y el navegador.
import { ambitoEspecial } from './ambito-indicador';
import { esComercioAEAT, desdeMetodoAEAT } from './rupturas';
import { fmtValue, periodOf, fmtDate } from './format';

export const SITE = 'https://comovaespana.es';
export const SITE_NAME = '¿Cómo va España?';
/** Licencia de lo que elabora la web (tablas, gráficas y textos). Los datos originales siguen las condiciones de cada fuente. */
export const LICENSE = { name: 'CC BY 4.0', long: 'Creative Commons Atribución 4.0 Internacional', url: 'https://creativecommons.org/licenses/by/4.0/deed.es' };

export type Citable = { id: string; name: string; unit: string; decimals?: number; moment?: string; source: string; source_url?: string; licencia_propia?: string };

/** Condiciones de uso de un indicador: las del portal que lo cede, las de una fuente oficial más estricta que la web
 * (CNMC, Red Eléctrica) o, si no hay otras, la licencia general. Es lo que dicen la ficha, el CSV, el JSON y el MCP. */
export function licenciaDe(i: { licencia_propia?: string; licencia_fuente?: { nombre: string; url: string; condiciones: string } }): string {
  if (i.licencia_propia) return i.licencia_propia;
  if (i.licencia_fuente) return `${i.licencia_fuente.nombre} (${i.licencia_fuente.url}). ${i.licencia_fuente.condiciones}`;
  return LICENSE.name;
}
export function notaEurostat(marca?: string): string {
  return [marca?.includes('b') && 'ruptura de serie', marca?.includes('d') && 'definición distinta']
    .filter(Boolean).join(' y ');
}
export type Last = { edicion_bde?: string; origen?: Pick<OrigenObservacion,"nombre"> & Partial<OrigenObservacion>; edicionHistorica?: boolean; marca_eurostat?: string; t: string; v: number; status?: string | null };

export const indicatorUrl = (id: string) => `${SITE}/indicador/${id}/`;
export const embedUrl = (id: string) => `${SITE}/insertar/${id}/`;
// Los porcentajes mantienen su denominador: «% del PIB» y «% de la renta» no son intercambiables.
export const unitShort = (unit: string) => (unit.startsWith('índice') ? '' : unit);

/** «10,45 %» o «21.839.592 personas», con todas sus cifras. */
export function valueText(i: Citable, v: number): string {
  return fmtValue(v, unitShort(i.unit), i.decimals ?? 1, false);
}

/** Fecha de hoy en ISO (año-mes-día), en la hora peninsular. */
export function todayIso(now = new Date()): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' }).format(now);
}

/** Cita corta para un texto, una noticia o una diapositiva. */
export function shareText(i: Citable, last: Last): string {
  const marca = last.status && !['definitivo', 'sin indicar'].includes(last.status) ? `Dato ${last.status}. ` : '';
  const metodo = !last.edicionHistorica && esComercioAEAT(i.id) ? `Comercio declarado con ${last.t >= desdeMetodoAEAT ? 'nueva metodología' : 'metodología histórica'}. ` : '';
  const nota = notaEurostat(last.marca_eurostat);
  const ambito = ambitoEspecial(i.id);
  const pension = esMediaNominalPension(i.id) ? medidaPension + ' ' + referenciaPension + ' ' : '';
  return `${i.name}: ${valueText(i, last.v)} (${periodOf(i, last.t)}). ${ambito ? ambito + '. ' : ''}${pension}${marca}${metodo}${nota ? `Eurostat: ${nota}. ` : ''}Fuente: ${last.origen?.nombre ?? i.source}${i.licencia_propia && i.source_url ? ` (${i.source_url})` : ''}`;
}

export function citeText(i: Citable, last: Last): string {
  const nota = !last.edicionHistorica && notasVivienda(i.id).find(n => n.periodo === last.t);
  return `${shareText(i, last)}, vía ${SITE_NAME} (${indicatorUrl(i.id)}).` + (last.edicionHistorica ? '' : fechasParaCita(last.origen)) + (nota ? ' ' + nota.texto : '') + (!last.edicionHistorica && last.edicion_bde ? ' ' + (componentesBde(last.t,last.edicion_bde)?.texto ?? '') : '');
}

/** Cita en formato APA (7.ª edición) de un conjunto de datos que cambia con el tiempo. */
export function citeApa(i: Citable, isoDate: string): string {
  return `${SITE_NAME} (${isoDate.slice(0, 4)}). ${i.name} [Conjunto de datos]. Elaborado con datos de ${i.source}. Recuperado el ${fmtDate(isoDate)}, de ${indicatorUrl(i.id)}`;
}

export type EmbedOpts = { from?: string; dark?: boolean; view?: 'grafica' | 'cifra'; eu?: boolean };

export function embedSrc(id: string, o: EmbedOpts = {}): string {
  const q = new URLSearchParams();
  if (o.from) q.set('desde', o.from);
  if (o.dark) q.set('tema', 'oscuro');
  if (o.view === 'cifra') q.set('vista', 'cifra');
  if (o.eu === false) q.set('ue', 'no');
  const s = q.toString();
  return embedUrl(id) + (s ? `?${s}` : '');
}

/** Código para pegar la gráfica (o solo la cifra) en otra web. */
export function embedCode(i: Pick<Citable, 'id' | 'name'>, o: EmbedOpts = {}): string {
  const h = o.view === 'cifra' ? 260 : 500;
  const title = `${i.name}. ${SITE_NAME}`.replace(/"/g, '&quot;');
  return `<iframe src="${embedSrc(i.id, o)}" title="${title}" width="100%" height="${h}" style="border:0;max-width:100%" loading="lazy"></iframe>`;
}
