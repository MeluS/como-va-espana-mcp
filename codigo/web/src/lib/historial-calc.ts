// Cálculo puro del historial de publicación (sin leer ficheros): lo usan la web y el servidor MCP.
import type { Point } from './format';

export type Evento = { fecha: string; origen?: 'fuente' | 'web'; motivo?: string; nuevos?: [string, number][]; revisados?: [string, number, number][]; quitados?: [string, number][] };
export type Historial = { id?: string; desde: string; ediciones_estado?: { fecha: string; marcas: Record<string, string> }[]; eventos: Evento[] };

/**
 * La serie tal como estaba al acabar el día `fecha` (AAAA-MM-DD): se deshacen, del más reciente al más antiguo,
 * los eventos posteriores. null si el historial empieza después de esa fecha.
 */
export function serieEnFecha(points: Point[], h: Historial, fecha: string): Point[] | null {
  if (fecha < h.desde) return null;
  const m = new Map(points.map((p) => [p.t, p.v]));
  for (const e of [...h.eventos].reverse()) {
    if (e.fecha.slice(0, 10) <= fecha) break;
    for (const [t] of e.nuevos ?? []) m.delete(t);
    for (const [t, antes] of e.revisados ?? []) m.set(t, antes);
    for (const [t, v] of e.quitados ?? []) m.set(t, v);
  }
  return [...m].map(([t, v]) => ({ t, v })).sort((a, b) => (a.t < b.t ? -1 : 1));
}

