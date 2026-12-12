/** Titulares de un solo indicador sobre una instantánea verificable, sin modelo ni sustituciones. */
import { createHash } from 'node:crypto';

export const EDITORIAL_VERSION = 3;
export const SAFE_HEADLINE = 'España en datos: indicadores, fuentes y fechas';
const DAY = 86_400_000, NEWS_DAYS = 7;
/** Lo mismo que dura «Nuevo» en la banda «Lo último publicado» y en la ficha (lib/datos-hoy.ts). */
export const ULTIMO_DATO_MS = DAY;
type Cadence = 'diaria' | 'semanal' | 'mensual' | 'trimestral' | 'anual';
type Source = { name: string; url: string };
export type EditorialPoint = { t: string; v: number; marca_eurostat?: string; status?: string; estado?: string; s?: string; published_at?: string };
export type EditorialIndicator = {
  id: string; name?: string; section?: string; unit: string; frequency: string; decimals?: number;
  moment?: string; source?: string; source_url?: string; description?: string; sin_difusion?: boolean;
  forecast?: boolean; series?: { org?: string; url?: string; code?: string; role?: string }[];
};
export type EditorialSeries = {
  id?: string; points: EditorialPoint[]; updated_at?: string; published_at?: string;
  estado?: Record<string, string>; forecast?: boolean; source?: string; source_url?: string;
};
export type EditorialEvent = { fecha: string; origen?: string; nuevos?: [string, number][]; revisados?: [string, number, number][] };
export type EditorialSeen = { t: string; visto: string | null; v?: number; revisado?: string | null; anterior?: number };
export type EditorialInputs = {
  catalog: EditorialIndicator[]; series: Record<string, EditorialSeries | null>;
  history?: Record<string, { eventos?: EditorialEvent[] } | null>;
  seen?: Record<string, EditorialSeen>;
  advances?: Record<string, (EditorialSeries & { decretos?: { desde: string; hasta: string; euros_mes: number; publicado: string; url: string; norma: string }[] }) | null>;
  releases?: { ids?: string[]; periodo?: string; published_at?: string; publicada?: string; recogida?: string; sin_cambios?: boolean }[];
  quality?: { frescura?: any; calidad?: any; contraste?: any; produccion?: any };
};
export type PortadaHeadline = {
  id: string; title: string; summary: string; period: string; period_label: string;
  source: Source; status: string | null; published_at: string | null; observed_at: string | null;
  retrieved_at: string | null; valid_until: string; evidence: any; reason: string;
};
export type PortadaSummary = {
  editorial_version: number; method: 'plantillas'; updated_at: string; since: null;
  headline: string | null; headlines: PortadaHeadline[];
  /** El último dato llegado a la web en las últimas 24 horas, que va siempre el primero (decisión del 11-12-2026). */
  ultimo: { id: string; llego: string } | null;
  points: { id: string; kind: 'indicador'; text: string; valid_until: string }[];
};
type Template = { unit: string; frequency: Cadence; priority: number; maxAge: number; decimals: number;
  family?: string; scope?: string; note: string; title: (value: string, when: string) => string };
// Cambiar la unidad o la frecuencia de una serie obliga a revisar su plantilla.
// maxAge limita el desfase del periodo; la noticia además caduca a los siete días de su evento.
export const TEMPLATES: Readonly<Record<string, Template>> = {
  'tasa-paro': { unit: '%', frequency: 'trimestral', priority: 100, maxAge: 140, decimals: 2,
    title: (v, p) => `La tasa de paro fue del ${v} % ${p}`, note: 'La EPA mide la proporción de personas sin empleo entre quienes trabajan o buscan trabajo.' },
  'afiliados-ss': { unit: 'personas', frequency: 'mensual', priority: 100, maxAge: 50, decimals: 0,
    title: (v, p) => `La afiliación media a la Seguridad Social fue de ${v} personas ${p}`, note: 'Es la media de afiliación diaria del mes, no la cifra del último día.' },
  'paro-registrado': { unit: 'personas', frequency: 'mensual', priority: 95, maxAge: 50, decimals: 0,
    title: (v, p) => `El paro registrado fue de ${v} personas ${p}`, note: 'Cuenta a las personas inscritas como paradas en las oficinas públicas de empleo; no es la tasa de paro de la EPA.' },
  'pib-variacion-anual': { unit: '%', frequency: 'trimestral', priority: 100, maxAge: 140, decimals: 1,
    title: (v, p) => `La variación interanual del PIB fue del ${v} % ${p}`, note: 'La tasa compara el PIB con el mismo trimestre del año anterior; no es la variación trimestral.' },
  'ipc-general': { unit: '%', frequency: 'mensual', priority: 100, maxAge: 50, decimals: 1, family: 'inflacion',
    title: (v, p) => `La inflación fue del ${v} % ${p}`, note: 'El IPC mide la variación de los precios respecto al mismo mes del año anterior. Una tasa positiva menor no significa que los precios hayan bajado.' },
  'ipc-subyacente': { unit: '%', frequency: 'mensual', priority: 78, maxAge: 50, decimals: 1, family: 'inflacion',
    title: (v, p) => `La inflación subyacente fue del ${v} % ${p}`, note: 'Es la variación anual de los precios sin alimentos no elaborados ni productos energéticos.' },
  'precio-vivienda': { unit: '%', frequency: 'trimestral', priority: 94, maxAge: 140, decimals: 1,
    title: (v, p) => `La variación interanual del precio de la vivienda fue del ${v} % ${p}`, note: 'El índice del INE mide el precio de compra de vivienda nueva y usada; no mide el alquiler ni el precio de los anuncios.' },
  'hipotecas-vivienda': { unit: 'hipotecas', frequency: 'mensual', priority: 78, maxAge: 100, decimals: 0,
    title: (v, p) => `Se registraron ${v} hipotecas sobre viviendas ${p}`, note: 'Cuenta hipotecas inscritas en el Registro de la Propiedad; no mide el importe de una cuota.' },
  'euribor-12m': { unit: '%', frequency: 'mensual', priority: 85, maxAge: 50, decimals: 3, family: 'euribor', scope: 'zona del euro; media mensual',
    title: (v, p) => `La media mensual del euríbor a 12 meses fue del ${v} % ${p}`, note: 'Es una referencia para hipotecas variables. No determina por sí sola la cuota de cada préstamo.' },
  'euribor-12m-diario': { unit: '%', frequency: 'diaria', priority: 40, maxAge: 5, decimals: 3, family: 'euribor', scope: 'zona del euro; dato diario',
    title: (v, p) => `El euríbor a 12 meses se situó en el ${v} % ${p}`, note: 'Es una observación diaria, no la media mensual que se emplea como referencia en muchas hipotecas.' },
  'precio-electricidad': { unit: '€/MWh', frequency: 'diaria', priority: 45, maxAge: 2, decimals: 2, scope: 'mercado diario peninsular; zona española de OMIE',
    title: (v, p) => `El precio mayorista de la electricidad fue de ${v} €/MWh ${p}`, note: 'Es la media diaria del mercado diario peninsular, zona española de OMIE. No es el precio de la factura doméstica, que incluye otros componentes.' },
  // La gasolina de cada día, de la fuente original (el Ministerio, cada estación): va antes que el boletín semanal de la
  // Comisión Europea, que solo sale en portada si el Ministerio deja de dar datos más de dos días (la misma familia).
  'gasolina-95-estaciones': { unit: '€/litro', frequency: 'diaria', priority: 66, maxAge: 2, decimals: 3, family: 'gasolina', scope: 'España; media simple de las estaciones de servicio',
    title: (v, p) => `La gasolina 95 costaba de media ${v} €/litro ${p}`, note: 'Es la media simple de los precios con impuestos que las gasolineras comunican al Ministerio para la Transición Ecológica.' },
  'gasolina-95': { unit: '€/litro', frequency: 'semanal', priority: 65, maxAge: 14, decimals: 3, family: 'gasolina',
    title: (v, p) => `La gasolina 95 costaba de media ${v} €/litro ${p}`, note: 'Es el precio de venta al público con impuestos observado el lunes, según el boletín semanal de la Comisión Europea.' },
  'agua-embalsada': { unit: '% de la capacidad', frequency: 'semanal', priority: 65, maxAge: 14, decimals: 1,
    title: (v, p) => `Los embalses estaban al ${v} % de su capacidad ${p}`, note: 'Es una medición semanal de las reservas de los embalses españoles.' },
  'autonomos': { unit: 'personas', frequency: 'mensual', priority: 72, maxAge: 50, decimals: 0,
    title: (v, p) => `Había ${v} autónomos afiliados a la Seguridad Social ${p}`, note: 'Es la afiliación al régimen de autónomos al final del mes; no es una media mensual.' },
  'salario-minimo': { unit: '€/mes', frequency: 'mensual', priority: 90, maxAge: 50, decimals: 2,
    title: (v, p) => `El salario mínimo era de ${v} €/mes en 14 pagas ${p}`, note: 'Es la cuantía mensual vigente del salario mínimo interprofesional, en 14 pagas.' },
  'convenios-subida-salarial': { unit: '%', frequency: 'anual', priority: 80, maxAge: 550, decimals: 2,
    title: (v, p) => `La subida salarial pactada en convenio fue del ${v} % ${p}`, note: 'El avance recoge los convenios registrados hasta el último mes disponible, antes de las revisiones por garantía salarial. No abarca todos los salarios.' },
  'poblacion': { unit: 'personas', frequency: 'trimestral', priority: 80, maxAge: 140, decimals: 0,
    title: (v, p) => `En España residían ${v} personas ${p}`, note: 'Es una estimación de la población residente al inicio del trimestre.' },
  'hogares': { unit: 'hogares', frequency: 'trimestral', priority: 65, maxAge: 140, decimals: 0,
    title: (v, p) => `España tenía ${v} hogares ${p}`, note: 'Cuenta grupos de personas que viven en la misma vivienda familiar al inicio del trimestre.' },
  'deuda-pib': { unit: '% del PIB', frequency: 'trimestral', priority: 85, maxAge: 200, decimals: 1,
    title: (v, p) => `La deuda pública equivalía al ${v} % del PIB ${p}`, note: 'Es la deuda del conjunto de las administraciones públicas según el Protocolo de Déficit Excesivo.' },
  'tasa-paro-juvenil': { unit: '%', frequency: 'trimestral', priority: 72, maxAge: 140, decimals: 2,
    title: (v, p) => `La tasa de paro entre menores de 25 años fue del ${v} % ${p}`, note: 'El porcentaje se refiere a los menores de 25 años activos, no a todos los jóvenes.' },
};

function isoDate(raw: unknown): string | null {
  if (typeof raw !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)?$/.test(raw)) return null;
  const date = new Date(raw);
  // Una fecha sin hora sigue siendo una fecha: no inventamos una observación a medianoche.
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === raw.slice(0, 10)
    ? raw.length === 10 ? raw : date.toISOString() : null;
}
function millis(raw: string): number { return new Date(raw).getTime(); }
function periodBounds(t: string): [number, number] | null {
  const m = /^(\d{4})(?:-(Q[1-4]|S[12]|(?:0[1-9]|1[0-2]))(?:-([0-3]\d))?)?$/.exec(t);
  if (!m) return null;
  const year = +m[1], part = m[2], day = m[3];
  if (day && (!part || /^[QS]/.test(part))) return null;
  const month = !part ? 0 : part[0] === 'Q' ? (+part[1] - 1) * 3 : part[0] === 'S' ? (+part[1] - 1) * 6 : +part - 1;
  const start = Date.UTC(year, month, day ? +day : 1);
  if (year < 1900 || new Date(start).getUTCMonth() !== month || (day && new Date(start).getUTCDate() !== +day)) return null;
  const end = day ? start + DAY : Date.UTC(year + (!part ? 1 : 0), month + (!part ? 0 : part[0] === 'Q' ? 3 : part[0] === 'S' ? 6 : 1), 1);
  return [start, end];
}
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export function editorialPeriod(t: string, moment?: string): string {
  const b = periodBounds(t);
  if (!b) return '';
  const year = t.slice(0, 4), month = new Date(b[0]).getUTCMonth();
  if (t.length === 10 || moment === 'inicio') return `${new Date(b[0]).getUTCDate()} de ${MONTHS[month]} de ${year}`;
  if (t.includes('-Q')) return `${['primer', 'segundo', 'tercer', 'cuarto'][+t[6] - 1]} trimestre de ${year}`;
  if (t.includes('-S')) return `${t[6] === '1' ? 'primer' : 'segundo'} semestre de ${year}`;
  return t.length === 7 ? `${MONTHS[month]} de ${year}` : year;
}
function when(t: string, moment?: string): string {
  return `${t.length === 10 || moment === 'inicio' ? 'el' : t.length === 4 || /^\d{4}-\d{2}$/.test(t) ? 'en' : 'en el'} ${editorialPeriod(t, moment)}`;
}
function number(value: number, decimals: number): string {
  return new Intl.NumberFormat('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: true }).format(value).replace(/^-/, '−');
}
function statusOf(series: EditorialSeries, point: EditorialPoint): string | null {
  const raw = point.s ?? point.status ?? point.estado ?? series.estado?.[point.t];
  if (raw) return raw.toLowerCase();
  const flags = point.marca_eurostat ?? '';
  return /f/i.test(flags) ? 'previsión' : /p/i.test(flags) ? 'provisional' : /e/i.test(flags) ? 'estimación' : null;
}
function sourceOf(input: EditorialInputs, ind: EditorialIndicator, point: EditorialPoint): Source | null {
  const advance = input.advances?.[ind.id];
  const same = advance?.points?.some(p => p.t === point.t && p.v === point.v);
  const decree = same && advance?.decretos?.find(d => point.t >= d.desde && point.t <= d.hasta && point.v === d.euros_mes);
  const series = input.series[ind.id];
  const source = decree ? { name: `BOE, ${decree.norma}`, url: decree.url } : same && advance?.source && advance.source_url
    ? { name: advance.source, url: advance.source_url } : series?.source && series.source_url
      ? { name: series.source, url: series.source_url } : { name: ind.source ?? '', url: ind.source_url ?? '' };
  try { return source.name.trim() && ['http:', 'https:'].includes(new URL(source.url).protocol) ? source : null; } catch { return null; }
}
function hasQualityIssue(input: EditorialInputs, id: string): boolean {
  const q = input.quality;
  if (!q) return false;
  const matches = (x: any): boolean => typeof x === 'string' ? x === id || x === `${id}.json` || x === `series/${id}.json`
    : !!x && (x.id === id || matches(x.fichero));
  if ((q.calidad?.retenidos_ahora ?? []).some(matches)) return true;
  if ((q.calidad?.llamativos ?? []).some((x: any) => matches(x) && !x.aceptado && x.fecha === q.calidad?.ultima_revision?.fecha)) return true;
  if ((q.frescura?.casos ?? []).some((x: any) => matches(x) && x.estado !== 'al_dia')) return true;
  if ((q.contraste?.parejas ?? []).some((x: any) => matches(x) && !['coincide', 'sin_solape'].includes(x.estado))) return true;
  return (q.produccion?.fallos ?? []).some(matches);
}
function recentEvent(input: EditorialInputs, ind: EditorialIndicator, point: EditorialPoint, now: number) {
  const matches: { at: string; kind: 'nuevo' | 'revision'; origin: string; previous?: number }[] = [];
  for (const e of input.history?.[ind.id]?.eventos ?? []) {
    const at = isoDate(e.fecha);
    if (!at || millis(at) > now) continue;
    for (const p of e.nuevos ?? []) if (p[0] === point.t && p[1] === point.v) matches.push({ at, kind: 'nuevo', origin: e.origen ?? 'desconocido' });
    for (const p of e.revisados ?? []) if (p[0] === point.t && p[2] === point.v && p[1] !== p[2]) matches.push({ at, kind: 'revision', origin: e.origen ?? 'desconocido', previous: p[1] });
  }
  const seen = input.seen?.[ind.id];
  const revisedAt = isoDate(seen?.revisado);
  if (seen?.t === point.t && seen.v === point.v && typeof seen.anterior === 'number' && Number.isFinite(seen.anterior)
    && seen.anterior !== point.v && revisedAt && millis(revisedAt) <= now)
    matches.push({ at: revisedAt, kind: 'revision', origin: 'web', previous: seen.anterior });
  const revision = matches.filter(e => e.kind === 'revision').sort((a, b) => b.at.localeCompare(a.at))[0];
  const first = matches.filter(e => e.kind === 'nuevo').sort((a, b) => a.at.localeCompare(b.at))[0];
  const seenAt = seen?.t === point.t && (seen.v === undefined || seen.v === point.v) ? isoDate(seen.visto) : null;
  const observations = [first?.at, seenAt, ...((input.releases ?? []).filter(r => !r.sin_cambios && r.periodo === point.t && r.ids?.includes(ind.id)).map(r => isoDate(r.recogida)))]
    .filter((x): x is string => !!x && millis(x) <= now).sort();
  const firstObserved = observations[0] ?? null;
  const observed = revision?.at ?? firstObserved;
  const published = [isoDate(point.published_at), isoDate(input.series[ind.id]?.published_at),
    ...(input.releases ?? []).filter(r => r.periodo === point.t && r.ids?.includes(ind.id)).map(r => isoDate(r.published_at ?? r.publicada))]
    .filter((x): x is string => !!x && millis(x) <= now).sort()[0] ?? null;
  const at = revision?.at ?? published ?? observed;
  return { at, observed, firstObserved, published, revision, kind: revision ? 'revision' : first?.origin === 'fuente' ? 'nuevo-fuente' : published ? 'publicacion' : 'observacion' };
}

/** Solo se construye si hay novedad, periodo reciente y evidencia íntegra. */
function candidate(input: EditorialInputs, ind: EditorialIndicator, now: Date): PortadaHeadline | null {
  const template = TEMPLATES[ind.id], series = input.series[ind.id], time = now.getTime();
  if (!template || !series || ind.sin_difusion || ind.forecast || series.forecast || hasQualityIssue(input, ind.id)) return null;
  if (ind.unit !== template.unit || ind.frequency !== template.frequency || !Array.isArray(series.points) || series.points.length < 2) return null;
  const points = series.points;
  // No se omite un último punto inválido para rescatar silenciosamente un dato anterior.
  if (points.some((p, i) => !p || typeof p.v !== 'number' || !Number.isFinite(p.v) || !periodBounds(p.t) || (i > 0 && p.t <= points[i - 1].t))) return null;
  const current = points[points.length - 1], previous = points[points.length - 2], bounds = periodBounds(current.t)!;
  const pattern = { diaria: /^\d{4}-\d{2}-\d{2}$/, semanal: /^\d{4}-\d{2}-\d{2}$/, mensual: /^\d{4}-\d{2}$/, trimestral: /^\d{4}-Q[1-4]$/, anual: /^\d{4}$/ }[template.frequency];
  if (!pattern.test(current.t) || bounds[0] > time || time >= bounds[1] + template.maxAge * DAY) return null;
  const status = statusOf(series, current);
  if (status && !['avance', 'provisional', 'definitivo', 'estimación', 'estimado'].includes(status)) return null;
  if (['poblacion', 'hogares'].includes(ind.id) && ind.moment !== 'inicio') return null;
  // Un periodo abierto no es una cifra de un periodo terminado. Excepciones revisadas:
  // cuantía vigente del SMI, foto inicial de población y avances explícitos del IPC/convenios.
  const allowedOpen = ind.moment === 'inicio' || ind.id === 'salario-minimo'
    || (['ipc-general', 'ipc-subyacente', 'convenios-subida-salarial'].includes(ind.id) && status === 'avance');
  if (!['diaria', 'semanal'].includes(template.frequency) && bounds[1] > time && !allowedOpen) return null;
  if (/[bd]/i.test(current.marca_eurostat ?? '')) return null;
  // El año en curso de convenios es acumulativo: nunca se presenta como año cerrado.
  if (ind.id === 'convenios-subida-salarial' && +current.t === now.getUTCFullYear() && status !== 'avance') return null;
  const source = sourceOf(input, ind, current);
  if (!source) return null;
  const event = recentEvent(input, ind, current, time);
  if (!event.at || time >= millis(event.at) + NEWS_DAYS * DAY) return null;
  const visibleRevision = event.revision && number(event.revision.previous!, template.decimals) !== number(current.v, template.decimals);
  if (!visibleRevision && number(current.v, template.decimals) === number(previous.v, template.decimals)) return null;
  if (event.revision && !visibleRevision) return null;
  const retrieved = isoDate(series.updated_at);
  if (retrieved && millis(retrieved) > time) return null;
  const expectedYear = `${+current.t.slice(0, 4) - 1}${current.t.slice(4)}`;
  // Sin aniversario exacto (días hábiles, semanas o bisiestos), nivel fechado sin comparación anual.
  // Los avances anuales de convenios no tienen aquí el mismo mes de corte documentado en ambos años.
  let comparator = ind.id === 'convenios-subida-salarial' ? null : points.find(p => p.t === expectedYear) ?? null;
  if (points.some(p => p.t >= expectedYear && /[bd]/i.test(p.marca_eurostat ?? ''))) return null;
  if (comparator && statusOf(series, comparator) && !['avance', 'provisional', 'definitivo', 'estimación', 'estimado'].includes(statusOf(series, comparator)!)) comparator = null;
  const comparatorSource = comparator ? sourceOf(input, ind, comparator) : null;
  // La tarjeta muestra una fuente principal. Sin la misma procedencia, no atribuye ambos valores a ese enlace.
  if (!comparatorSource || comparatorSource.url !== source.url || comparatorSource.name !== source.name) comparator = null;
  const label = editorialPeriod(current.t, ind.moment);
  const qualifier = status && status !== 'definitivo' ? ` (${status})` : '';
  const title = template.title(number(current.v, template.decimals), when(current.t, ind.moment)) + qualifier;
  const context = comparator ? `${when(comparator.t, ind.moment).replace(/^./, c => c.toUpperCase())}, el dato era ${template.unit.startsWith('%') ? 'del' : 'de'} ${number(comparator.v, template.decimals)} ${template.unit}${statusOf(series, comparator) && statusOf(series, comparator) !== 'definitivo' ? ` (${statusOf(series, comparator)})` : ''}. ` : '';
  const revisionText = visibleRevision ? `${event.revision!.origin === 'fuente' ? 'La fuente ha revisado' : 'Se ha corregido'} el valor del mismo periodo: antes figuraba ${number(event.revision!.previous!, template.decimals)} ${template.unit}. ` : '';
  const note = ind.id === 'convenios-subida-salarial' && status !== 'avance'
    ? 'Recoge los convenios con efectos económicos en ese año, antes de las revisiones por garantía salarial. No abarca todos los salarios.' : template.note;
  const summary = revisionText + context + note;
  const evidence = {
    editorial_version: EDITORIAL_VERSION, template: ind.id, section: ind.section ?? '', frequency: ind.frequency,
    unit: ind.unit, decimals: template.decimals, moment: ind.moment ?? null, scope: template.scope ?? 'España; serie nacional',
    current: { ...current, status, source },
    comparator: comparator ? { ...comparator, status: statusOf(series, comparator), source: comparatorSource, method: 'mismo-periodo-exacto-ano-anterior' } : null,
    previous: { ...previous, status: statusOf(series, previous) },
    event: { type: event.kind, at: event.at, first_observed_at: event.firstObserved, revision: event.revision ?? null },
    sources: ind.series ?? [], quality: 'sin-incidencias-explicitas',
  };
  const fingerprint = createHash('sha256').update(JSON.stringify(evidence)).digest('hex');
  return {
    id: ind.id, title, summary, period: current.t, period_label: label, source, status,
    published_at: event.published, observed_at: event.observed, retrieved_at: retrieved,
    valid_until: new Date(Math.min(millis(event.at) + NEWS_DAYS * DAY, bounds[1] + template.maxAge * DAY)).toISOString(),
    evidence: { ...evidence, fingerprint },
    reason: visibleRevision ? 'Revisión documentada del valor del mismo periodo.' : event.kind === 'nuevo-fuente'
      ? 'Nuevo periodo observado en la fuente; cambia respecto al registro anterior.'
      : event.published ? 'Publicación documentada de un dato con cambio respecto al registro anterior.'
      : 'Dato incorporado recientemente; la fecha de publicación de la fuente no consta.',
  };
}

/** Parte un titular en [antes, cifra, después] para destacar la cifra (con su % o € si lo lleva).
 *  Usa la plantilla del indicador, no una búsqueda de números: así «gasolina 95» o el año no se confunden con el dato.
 *  Devuelve null si el texto no casa con la plantilla; quien lo pinta deja entonces el titular sin destacar. */
export function headlineParts(id: string, title: string): [string, string, string] | null {
  const template = TEMPLATES[id];
  if (!template) {
    // Titular neutro del último dato («Empresas creadas: 10.855 sociedades en octubre de 2026»).
    const m = /^(.+?: )(−?\d[\d.]*(?:,\d+)?(?:\s?[%€]\S*)?)(.*)$/.exec(title);
    return m ? [m[1], m[2], m[3]] : null;
  }
  const [before, rest] = template.title('\u0001', '\u0002').split('\u0001');
  const after = rest?.split('\u0002')[0];
  if (!after || before.includes('\u0002') || !title.startsWith(before)) return null;
  const end = title.indexOf(after, before.length);
  if (end <= before.length) return null;
  const cut = end + (/^\s?[%€]\S*/.exec(title.slice(end))?.[0].length ?? 0);
  return [title.slice(0, before.length), title.slice(before.length, cut), title.slice(cut)];
}

/** Llegadas a la web en las últimas 24 horas, la más reciente primero: las del calendario (`releases`, con sus
 *  destacados delante) y las que trae el historial de la serie desde la fuente a cualquier hora (la noche, sueltos).
 *  Los datos diarios y semanales cambian siempre y no cuentan como «último dato», igual que en los avisos. */
function arrivals(input: EditorialInputs, now: number): { id: string; t: string; v?: number; at: string }[] {
  const out: { id: string; t: string; v?: number; at: string; order: number }[] = [];
  const fresh = (at: string | null): at is string => !!at && millis(at) <= now && now - millis(at) < ULTIMO_DATO_MS;
  for (const r of input.releases ?? []) {
    const at = isoDate(r.recogida);
    if (r.sin_cambios || !r.periodo || !fresh(at)) continue;
    const ids = [...new Set([...((r as any).destacados ?? []), ...(r.ids ?? [])])];
    ids.forEach((id, k) => out.push({ id, t: r.periodo!, at, order: k }));
  }
  for (const [id, h] of Object.entries(input.history ?? {})) for (const e of h?.eventos ?? []) {
    const at = isoDate(e.fecha);
    if (e.origen !== 'fuente' || !fresh(at)) continue;
    for (const [t, v] of e.nuevos ?? []) out.push({ id, t, v, at, order: 1000 });
  }
  return out.sort((a, b) => b.at.localeCompare(a.at) || a.order - b.order || a.id.localeCompare(b.id));
}

/** Titular neutro del último dato llegado cuando su indicador no tiene plantilla propia: nombre, cifra, unidad y periodo,
 *  con el dato anterior y la definición del catálogo. Mismas comprobaciones de integridad que `candidate`, salvo la de
 *  «cambia respecto al anterior»: un periodo nuevo es noticia aunque repita cifra. */
function genericLatest(input: EditorialInputs, ind: EditorialIndicator, arrival: { t: string; v?: number; at: string }, now: Date): PortadaHeadline | null {
  const series = input.series[ind.id], time = now.getTime();
  if (!series || !ind.name || ind.sin_difusion || ind.forecast || series.forecast || hasQualityIssue(input, ind.id)) return null;
  if (['diaria', 'semanal'].includes(ind.frequency) || !Array.isArray(series.points) || !series.points.length) return null;
  const points = series.points;
  if (points.some((p, i) => !p || typeof p.v !== 'number' || !Number.isFinite(p.v) || !periodBounds(p.t) || (i > 0 && p.t <= points[i - 1].t))) return null;
  const current = points[points.length - 1], previous = points.length > 1 ? points[points.length - 2] : null;
  // Solo si lo llegado es justo el último punto de la serie: nunca un dato viejo con fecha de hoy.
  if (current.t !== arrival.t || (arrival.v !== undefined && arrival.v !== current.v)) return null;
  const bounds = periodBounds(current.t)!;
  const edad = TEMPLATES[ind.id]?.maxAge ?? ({ mensual: 100, trimestral: 200, anual: 550 } as Record<string, number>)[ind.frequency];
  if (!edad || bounds[0] > time || time >= bounds[1] + edad * DAY) return null;
  const status = statusOf(series, current);
  if (status && !['avance', 'provisional', 'definitivo', 'estimación', 'estimado'].includes(status)) return null;
  if (/[bd]/i.test(current.marca_eurostat ?? '')) return null;
  const source = sourceOf(input, ind, current);
  if (!source) return null;
  const retrieved = isoDate(series.updated_at);
  if (retrieved && millis(retrieved) > time) return null;
  const decimals = Number.isInteger(ind.decimals) && ind.decimals! >= 0 && ind.decimals! <= 4 ? ind.decimals! : 1;
  const unit = ind.unit ? ` ${ind.unit}` : '';
  const qualifier = status && status !== 'definitivo' ? ` (${status})` : '';
  const title = `${ind.name}: ${number(current.v, decimals)}${unit} ${when(current.t, ind.moment)}${qualifier}`;
  const prevStatus = previous ? statusOf(series, previous) : null;
  const context = previous && !/[bd]/i.test(previous.marca_eurostat ?? '')
    ? `El dato anterior (${editorialPeriod(previous.t, ind.moment)}${prevStatus && prevStatus !== 'definitivo' ? `, ${prevStatus}` : ''}) era ${ind.unit?.startsWith('%') ? 'del' : 'de'} ${number(previous.v, decimals)}${unit}. ` : '';
  const definition = (ind.description ?? '').split(/(?<=\.)\s/)[0]?.trim() ?? '';
  const summary = (context + definition).trim();
  const evidence = {
    editorial_version: EDITORIAL_VERSION, template: 'ultimo-dato', section: ind.section ?? '', frequency: ind.frequency,
    unit: ind.unit, decimals, moment: ind.moment ?? null, scope: 'España; serie nacional',
    current: { ...current, status, source }, comparator: null,
    previous: previous ? { ...previous, status: prevStatus } : null,
    event: { type: 'llegada', at: arrival.at, first_observed_at: arrival.at, revision: null },
    sources: ind.series ?? [], quality: 'sin-incidencias-explicitas',
  };
  const fingerprint = createHash('sha256').update(JSON.stringify(evidence)).digest('hex');
  return {
    id: ind.id, title, summary, period: current.t, period_label: editorialPeriod(current.t, ind.moment), source, status,
    published_at: null, observed_at: arrival.at, retrieved_at: retrieved,
    valid_until: new Date(Math.min(millis(arrival.at) + ULTIMO_DATO_MS, bounds[1] + edad * DAY)).toISOString(),
    evidence: { ...evidence, fingerprint },
    reason: 'Último dato llegado a la web en las últimas 24 horas.',
  };
}

/** El último dato llegado (24 h) con su titular: el de su plantilla si lo tiene y vale; si no, el neutro. */
function latestHeadline(input: EditorialInputs, unique: EditorialIndicator[], now: Date): { headline: PortadaHeadline; llego: string } | null {
  const byId = new Map(unique.map(ind => [ind.id, ind]));
  for (const a of arrivals(input, now.getTime())) {
    const ind = byId.get(a.id);
    if (!ind || ['diaria', 'semanal'].includes(ind.frequency)) continue;
    const templated = TEMPLATES[ind.id] ? candidate(input, ind, now) : null;
    const headline = templated && templated.period === a.t ? templated : genericLatest(input, ind, a, now);
    if (headline) return { headline, llego: a.at };
  }
  return null;
}

export function generatePortada(input: EditorialInputs, now = new Date()): PortadaSummary {
  if (!Number.isFinite(now.getTime())) throw new Error('Fecha editorial inválida');
  const counts = new Map<string, number>();
  for (const ind of input.catalog) counts.set(ind.id, (counts.get(ind.id) ?? 0) + 1);
  // Un ID duplicado puede describir dos unidades/fuentes: se excluye por ambiguo.
  const unique = input.catalog.filter(ind => counts.get(ind.id) === 1);
  const candidates = unique.map(ind => candidate(input, ind, now)).filter((h): h is PortadaHeadline => h !== null);
  const score = (h: PortadaHeadline) => TEMPLATES[h.id].priority + (h.evidence.event.type === 'observacion' ? 0 : 20);
  candidates.sort((a, b) => score(b) - score(a) || b.evidence.event.at.localeCompare(a.evidence.event.at) || a.id.localeCompare(b.id));
  const headlines: PortadaHeadline[] = [], sections = new Map<string, number>(), families = new Set<string>();
  let daily = 0;
  const take = (h: PortadaHeadline) => {
    const t = TEMPLATES[h.id], section = h.evidence.section;
    headlines.push(h); sections.set(section, (sections.get(section) ?? 0) + 1);
    if (t?.family) families.add(t.family);
    if (t?.frequency === 'diaria') daily++;
  };
  // El último dato llegado sale siempre, y el primero (decisión del 11-12-2026: «salir ahí sí o sí»).
  const latest = latestHeadline(input, unique, now);
  if (latest) take(latest.headline);
  for (const h of candidates) {
    const t = TEMPLATES[h.id], section = h.evidence.section;
    if (headlines.length >= 6) break;
    if (h.id === latest?.headline.id) continue;
    if ((sections.get(section) ?? 0) >= 2 || (t.family && families.has(t.family)) || (t.frequency === 'diaria' && daily >= 3)) continue;
    take(h);
  }
  return { editorial_version: EDITORIAL_VERSION, method: 'plantillas', updated_at: now.toISOString(), since: null,
    headline: headlines[0]?.title ?? null, headlines, ultimo: latest ? { id: latest.headline.id, llego: latest.llego } : null,
    points: headlines.map(h => ({ id: h.id, kind: 'indicador', text: `${h.title}. ${h.summary}`, valid_until: h.valid_until })) };
}

/** Contrasta todo el contrato con el texto canónico, no solo una bolsa de cifras. */
export function validateHeadline(headline: unknown, input: EditorialInputs, now = new Date()): boolean {
  if (!headline || typeof headline !== 'object' || !('id' in headline)) return false;
  const matches = input.catalog.filter(i => i.id === (headline as PortadaHeadline).id);
  const ind = matches.length === 1 ? matches[0] : null;
  if (!ind) return false;
  const same = (h: PortadaHeadline | null | undefined) => !!h && JSON.stringify(headline) === JSON.stringify(h);
  if (same(candidate(input, ind, now))) return true;
  const latest = latestHeadline(input, [ind], now);
  return latest?.headline.id === ind.id && same(latest.headline);
}
