// Calendario de publicaciones oficiales (ingest/scripts/calendario.py) y lo último que la web ha recogido
// al momento (ingest/scripts/dato_nuevo.py).
import { readData, loadCatalog, loadSeries } from './data';
import { fmtValue, computeDelta, type Delta } from './format';

export type Publicacion = {
  uid: string;
  fuente: string;
  nombre: string;
  titulo: string;
  /** Hora de publicación, en UTC. */
  inicio: string;
  /** Día y hora en la península. */
  fecha: string;
  hora: string;
  periodo: string | null;
  periodo_texto: string | null;
  ids: string[];
  destacados: string[];
  /** La web la recoge al momento; si no, esa noche o cuando llegue al intermediario. */
  auto: boolean;
  reintentos?: number[];
  /** Fecha calculada con una regla, no tomada de un calendario oficial. */
  prevista: boolean;
  nota?: string;
  /** Etiqueta propia en lugar de «Al momento» (por ejemplo, «El mismo día»). */
  cuando?: string;
  url: string;
};
export type Recogida = { uid: string; fuente: string; nombre: string; periodo: string; periodo_texto: string | null; prevista: string; recogida: string; ids: string[]; destacados: string[]; sin_cambios?: boolean };
type Fichero = { updated_at: string; calendarios: { fuente: string; nombre: string; url: string }[]; publicaciones: Publicacion[] };

export function loadCalendario(): Fichero | null {
  const c = readData<Fichero>('calendario/calendario.json');
  if (!c) return null;
  // Solo los indicadores que la web enseña.
  const conocidos = new Set(loadCatalog().map((i) => i.id));
  return { ...c, publicaciones: c.publicaciones.map((p) => ({ ...p, ids: p.ids.filter((i) => conocidos.has(i)), destacados: p.destacados.filter((i) => conocidos.has(i)) })).filter((p) => p.ids.length) };
}

export function loadRecogidas(): Recogida[] {
  return readData<{ publicaciones: Recogida[] }>('calendario/ultimas.json')?.publicaciones ?? [];
}

/** «09:04» en la hora peninsular. */
export function horaPeninsular(iso: string): string {
  return new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' }).format(new Date(iso));
}

/** Fecha (AAAA-MM-DD) en la península de un instante. */
export function fechaPeninsular(d: Date): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' }).format(d);
}

export type DatoPublicado = { valor: string; delta: Delta | null; href: string; descargado: string };

/** El dato de un periodo, si la web ya lo tiene: la cifra, su cambio en un año y el enlace a la ficha, que lo marca al llegar. */
export function datoPublicado(id: string | undefined, periodo: string | null): DatoPublicado | null {
  const i = id ? loadCatalog().find((x) => x.id === id) : undefined;
  if (!i || !periodo) return null;
  const serie = loadSeries(i.id);
  const k = serie.points.findIndex((p) => p.t === periodo);
  if (k < 0) return null;
  const unidad = i.unit.startsWith('%') ? '%' : i.unit.startsWith('índice') ? '' : i.unit;
  return { valor: fmtValue(serie.points[k].v, unidad, i.decimals ?? 1, false), delta: computeDelta(serie.points.slice(0, k + 1), i), href: `/indicador/${i.id}/#dato-${periodo}`, descargado: serie.updated_at ?? '' };
}
