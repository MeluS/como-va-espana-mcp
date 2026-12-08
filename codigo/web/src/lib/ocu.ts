// Estudios de consumo de OCU. Los originales nunca salen directamente de data/ocu:
// web, MCP y cualquier futura exportación pasan por publicOcuEdition para su canal.
import { readData } from './data';

export type OcuCanal = 'web' | 'mcp' | 'descarga' | 'social';
export interface OcuSource { id: 'ocu'; nombre: string; url: string; oficial: false; condiciones_url: string }
export interface OcuStudy {
  id: string; titulo: string; tema: string; resumen: string; url: string; ruta: string;
  frecuencia: string; ediciones: string[]; ultima_edicion: string | null;
  relacionados: string[]; acceso: 'publico' | 'restringido'; palabras_clave: string[];
}
export interface OcuCatalog { version: 1; updated_at: string; fuente: OcuSource; estudios: OcuStudy[] }
export interface OcuObservation {
  id: string; metrica: string; etiqueta: string; valor: number; unidad: string; periodo: string;
  entidad?: string; territorio?: string; subgrupo?: string; denominador?: string; cesta?: string;
  fuente_url: string; localizador: string; grupo_comparable: string;
}
export interface OcuGraph {
  id: string; titulo: string; tipo: 'linea' | 'barras' | 'divergente'; metrica: string; unidad: string;
  nota?: string; grupo_comparable?: string;
}
export interface OcuEdition {
  id: string; estudio: string; titulo: string; url: string; publicado_el: string; periodo: string; periodo_texto: string;
  trabajo_campo: { desde: string | null; hasta: string | null }; muestra: { tipo: string; n: number }[];
  metodologia: { descripcion: string; url: string; limitaciones: string[]; version: string };
  derechos: { estado: 'pendiente' | 'autorizado'; evidencia_url: string | null; canales: Record<OcuCanal, boolean> };
  validacion: { estado: 'validado' | 'pendiente' | 'inconsistente'; motivos: string[]; revisado_el: string | null };
  observaciones: OcuObservation[]; graficas: OcuGraph[];
  revision?: { numero: number; huella: string; detectada_el: string };
}
export interface OcuPublicEdition extends OcuEdition {
  canal: OcuCanal; datos_disponibles: boolean; motivos_sin_datos: string[]; enlace: string;
}
export interface OcuPublicStudy extends OcuStudy { ediciones_detalle: OcuPublicEdition[] }
export interface OcuPublicData extends Omit<OcuCatalog, 'estudios'> { estudios: OcuPublicStudy[] }

const SOURCE: OcuSource = {
  id: 'ocu', nombre: 'Organización de Consumidores y Usuarios (OCU)', url: 'https://www.ocu.org/', oficial: false,
  condiciones_url: 'https://www.ocu.org/organizacion/general/condiciones-generales',
};
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const text = (value: unknown) => typeof value === 'string' ? value : '';
const strings = (value: unknown): string[] => Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
const url = (value: unknown): string => {
  try { const u = new URL(text(value)); return /^https?:$/.test(u.protocol) ? u.href : ''; } catch { return ''; }
};
export const ocuStudyPath = (id: string) => `/fuentes/ocu/estudios/${id}/`;
export const ocuBasketLabel = (basket: string) => /^cesta-ocu-anual-\d{4}$/.test(basket)
  ? `Cesta OCU anual · ${basket.slice(-4)}` : basket || 'Resultados generales';

export function loadOcuCatalog(): OcuCatalog {
  const c = readData<OcuCatalog>('ocu/catalogo.json');
  return {
    version: 1, updated_at: text(c?.updated_at), fuente: { ...SOURCE, nombre: text(c?.fuente?.nombre) || SOURCE.nombre },
    estudios: (Array.isArray(c?.estudios) ? c.estudios : []).filter((s) => ID.test(s.id)).map((s) => ({
      id: s.id, titulo: text(s.titulo), tema: text(s.tema), resumen: text(s.resumen), url: url(s.url),
      ruta: typeof s.ruta === 'string' && /^\/(?!\/)/.test(s.ruta) ? s.ruta : ocuStudyPath(s.id),
      frecuencia: text(s.frecuencia), ediciones: strings(s.ediciones).filter((id) => ID.test(id)),
      ultima_edicion: typeof s.ultima_edicion === 'string' && ID.test(s.ultima_edicion) ? s.ultima_edicion : null,
      relacionados: strings(s.relacionados).filter((id) => ID.test(id)), acceso: s.acceso === 'restringido' ? 'restringido' : 'publico',
      palabras_clave: strings(s.palabras_clave),
    })),
  };
}

/** Solo para ingestión y vistas que a continuación apliquen publicOcuEdition. */
export function loadOcuEdition(id: string): OcuEdition | null {
  if (!ID.test(id)) return null;
  const edition = readData<OcuEdition>(`ocu/ediciones/${id}.json`);
  return edition?.id === id ? edition : null;
}

/** Lista blanca y permisos estrictos: ningún campo extra de los candidatos se publica. */
export function publicOcuEdition(edition: OcuEdition, canal: OcuCanal): OcuPublicEdition {
  const motivos: string[] = [];
  const validated = edition.validacion?.estado === 'validado';
  const authorized = edition.derechos?.estado === 'autorizado';
  const evidence = url(edition.derechos?.evidencia_url);
  const channelAllowed = edition.derechos?.canales?.[canal] === true;
  if (!validated) motivos.push(edition.validacion?.estado === 'inconsistente' ? 'Los resultados necesitan aclaraciones de la fuente.' : 'Los resultados están pendientes de revisión.');
  if (!authorized || !evidence || !channelAllowed) motivos.push('La redistribución de tablas y series de esta edición en este canal está pendiente de autorización documentada.');
  const allowed = validated && authorized && !!evidence && channelAllowed;
  const observations: OcuObservation[] = allowed && Array.isArray(edition.observaciones) ? edition.observaciones
    .filter((o) => Number.isFinite(o.valor) && !!text(o.id) && !!text(o.metrica) && !!text(o.unidad)
      && !!text(o.periodo) && !!text(o.grupo_comparable) && !!url(o.fuente_url) && !!text(o.localizador).trim())
    .map((o) => ({
      id: text(o.id), metrica: text(o.metrica), etiqueta: text(o.etiqueta), valor: o.valor, unidad: text(o.unidad), periodo: text(o.periodo),
      ...(o.entidad ? { entidad: text(o.entidad) } : {}), ...(o.territorio ? { territorio: text(o.territorio) } : {}),
      ...(o.subgrupo ? { subgrupo: text(o.subgrupo) } : {}), ...(o.denominador ? { denominador: text(o.denominador) } : {}),
      ...(o.cesta ? { cesta: text(o.cesta) } : {}), fuente_url: url(o.fuente_url), localizador: text(o.localizador), grupo_comparable: text(o.grupo_comparable),
    })) : [];
  if (allowed && !observations.length) motivos.push('Esta edición no tiene resultados numéricos disponibles.');
  const graphs = observations.length && Array.isArray(edition.graficas) ? edition.graficas
    .filter((g) => ['linea', 'barras', 'divergente'].includes(g.tipo) && observations.some((o) => o.metrica === g.metrica && o.unidad === g.unidad && (!g.grupo_comparable || o.grupo_comparable === g.grupo_comparable)))
    .map((g) => ({ id: text(g.id), titulo: text(g.titulo), tipo: g.tipo, metrica: text(g.metrica), unidad: text(g.unidad),
      ...(g.nota ? { nota: text(g.nota) } : {}), ...(g.grupo_comparable ? { grupo_comparable: text(g.grupo_comparable) } : {}) })) : [];
  return {
    id: text(edition.id), estudio: text(edition.estudio), titulo: text(edition.titulo), url: url(edition.url),
    publicado_el: text(edition.publicado_el), periodo: text(edition.periodo), periodo_texto: text(edition.periodo_texto),
    trabajo_campo: { desde: text(edition.trabajo_campo?.desde) || null, hasta: text(edition.trabajo_campo?.hasta) || null },
    muestra: (Array.isArray(edition.muestra) ? edition.muestra : []).filter((m) => Number.isFinite(m.n) && m.n > 0).map((m) => ({ tipo: text(m.tipo), n: m.n })),
    metodologia: { descripcion: text(edition.metodologia?.descripcion), url: url(edition.metodologia?.url), limitaciones: strings(edition.metodologia?.limitaciones), version: text(edition.metodologia?.version) },
    derechos: { estado: authorized ? 'autorizado' : 'pendiente', evidencia_url: url(evidence) || null,
      canales: { web: edition.derechos?.canales?.web === true, mcp: edition.derechos?.canales?.mcp === true, descarga: edition.derechos?.canales?.descarga === true, social: edition.derechos?.canales?.social === true } },
    validacion: { estado: validated ? 'validado' : edition.validacion?.estado === 'inconsistente' ? 'inconsistente' : 'pendiente',
      // Los motivos internos pueden contener valores aún no publicables. Se exponen solo estados generales.
      motivos: validated ? [] : motivos.filter((m) => !m.includes('autorización')), revisado_el: text(edition.validacion?.revisado_el) || null },
    observaciones: observations, graficas: graphs, canal, datos_disponibles: observations.length > 0,
    motivos_sin_datos: motivos, enlace: `${ocuStudyPath(text(edition.estudio))}#edicion-${text(edition.id)}`,
  };
}

/** Única entrada pública compartida por las páginas y los ficheros del MCP. */
export function ocuPublicData(canal: OcuCanal): OcuPublicData {
  const catalog = loadOcuCatalog();
  return { ...catalog, estudios: catalog.estudios.map((study) => ({ ...study,
    ediciones_detalle: study.ediciones.map(loadOcuEdition).filter((ed): ed is OcuEdition => !!ed && ed.estudio === study.id)
      .map((ed) => publicOcuEdition(ed, canal)).sort((a, b) => b.publicado_el.localeCompare(a.publicado_el) || b.periodo.localeCompare(a.periodo)),
  })) };
}

/** Agrupación compartida y comprobable: nunca mezcla cesta, unidad, base o periodo de barras. */
export function ocuResultGroups(raw: OcuEdition | OcuPublicEdition, canal: OcuCanal = 'web') {
  const edition = publicOcuEdition(raw, canal);
  const baskets = [...new Set(edition.observaciones.map((o) => o.cesta || ''))];
  return baskets.map((basket) => {
    const observations = edition.observaciones.filter((o) => (o.cesta || '') === basket);
    const metrics = new Map<string, OcuObservation>();
    for (const o of observations.filter((o) => !o.entidad && !o.territorio && !o.subgrupo)) {
      const key = `${o.metrica}|${o.unidad}|${o.grupo_comparable}|${o.denominador || ''}`;
      if (!metrics.has(key) || metrics.get(key)!.periodo < o.periodo) metrics.set(key, o);
    }
    const charts = edition.graficas.flatMap((graph) => {
      const comparable = new Map<string, OcuObservation[]>();
      for (const o of observations.filter((o) => o.metrica === graph.metrica && o.unidad === graph.unidad && (!graph.grupo_comparable || o.grupo_comparable === graph.grupo_comparable))) {
        const key = JSON.stringify([o.grupo_comparable, o.denominador || '', o.subgrupo || '', graph.tipo === 'linea' ? [o.entidad || '', o.territorio || ''] : o.periodo]);
        if (!comparable.has(key)) comparable.set(key, []);
        comparable.get(key)!.push(o);
      }
      return [...comparable.values()].map((values) => ({ graph, observations: values,
        label: [...new Set([basket ? ocuBasketLabel(basket) : '', values[0].subgrupo, values[0].denominador, graph.tipo === 'linea' ? values[0].entidad || values[0].territorio : ''].filter(Boolean))].join(' · '),
      }));
    });
    return { basket, observations, cards: [...metrics.values()].slice(0, 4), charts };
  });
}

/** Permite una línea solo con periodos consecutivos válidos de la misma frecuencia. */
export function ocuConsecutivePeriods(periods: string[]): boolean {
  const periodIndex = (s: string): number => {
    if (/^\d{4}$/.test(s)) return Number(s);
    if (/^\d{4}-(0[1-9]|1[0-2])$/.test(s)) return Number(s.slice(0, 4)) * 12 + Number(s.slice(5, 7));
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
      const date = new Date(`${s}T00:00:00Z`);
      return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === s ? date.valueOf() / 86400000 : NaN;
    }
    return NaN;
  };
  return periods.length > 1 && periods.every((period, k) => Number.isFinite(periodIndex(period))
    && (!k || period.length === periods[k - 1].length && periodIndex(period) - periodIndex(periods[k - 1]) === 1));
}
