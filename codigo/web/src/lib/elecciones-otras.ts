// Elecciones autonómicas (las últimas de cada comunidad), europeas (desde 1987) y municipales (desde 1979):
// los tres ficheros que escribe ingest/politica/elecciones_otras.py. Solo se usa al construir la web.
import { readData } from './data';

export type TipoO = 'autonomicas' | 'europeas' | 'municipales';
export type ResO = { party: string; name?: string; family?: string; votes: number; pct: number; seats?: number; councillors?: number; change?: number; new?: boolean };
export type ElecO = {
  date: string; census: number; voters: number; turnout_pct: number; valid: number; blank: number; blank_pct: number; invalid: number;
  total_seats?: number; total_councillors?: number; majority?: number; winner: string; results: ResO[];
  others: { votes: number; lists: number; pct: number; seats?: number; councillors?: number };
  note?: string; source_url: string; sources: { title: string; url: string }[];
  proclamation_url?: string;
  subsequent_allocation?: { date: string; additional_seats: Record<string, number>; total_seats: number; url: string };
  /** Solo en las autonómicas: código de la comunidad, nombre y cámara que se elige. */
  ccaa?: string; name?: string; chamber?: string;
};
export type FicheroO = { updated_at: string; source: string; license: string; attribution: string; notes: string; elections: ElecO[] };

const cache = new Map<TipoO, FicheroO | null>();
/** El fichero de un tipo de elección, con las elecciones de la más reciente a la más antigua. */
export function eleccionesO(tipo: TipoO): FicheroO | null {
  if (!cache.has(tipo)) {
    const f = readData<FicheroO>(`elecciones/${tipo}.json`);
    cache.set(tipo, f?.elections?.length ? { ...f, elections: f.elections.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (a.ccaa ?? '').localeCompare(b.ccaa ?? ''))) } : null);
  }
  return cache.get(tipo)!;
}

/** Las últimas autonómicas de una comunidad o ciudad autónoma. */
export const autonomicaDe = (ccaa: string): ElecO | null => eleccionesO('autonomicas')?.elections.find((e) => e.ccaa === ccaa) ?? null;

/** Escaños o concejales de una candidatura, según el tipo de elección. */
export const puestos = (r: { seats?: number; councillors?: number }): number => r.seats ?? r.councillors ?? 0;
export const totalPuestos = (e: ElecO): number => e.total_seats ?? e.total_councillors ?? 0;

export const TEXTO_O: Record<TipoO, { nombre: string; que: string; uno: string; href: string }> = {
  autonomicas: { nombre: 'Elecciones autonómicas', que: 'escaños', uno: 'escaño', href: '/gobierno/elecciones/autonomicas/' },
  europeas: { nombre: 'Elecciones europeas', que: 'escaños', uno: 'escaño', href: '/gobierno/elecciones/europeas/' },
  municipales: { nombre: 'Elecciones municipales', que: 'concejales', uno: 'concejal', href: '/gobierno/elecciones/municipales/' },
};

/** Filas de la descarga en CSV de un tipo de elección. */
export function filasCsv(tipo: TipoO): string[] {
  const f = eleccionesO(tipo);
  if (!f) return [];
  const q = (s: string) => (/[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const que = tipo === 'municipales' ? 'concejales' : 'escanos';
  const lines = [`${tipo === 'autonomicas' ? 'comunidad,' : ''}fecha,censo,votantes,participacion_pct,candidatura,nombre,votos,voto_pct,${que},cambio_${que},fuente`];
  for (const e of f.elections) {
    const pre = `${tipo === 'autonomicas' ? `${q(e.name ?? '')},` : ''}${e.date},${e.census},${e.voters},${e.turnout_pct}`;
    for (const r of e.results) lines.push(`${pre},${q(r.party)},${q(r.name ?? r.party)},${r.votes},${r.pct},${puestos(r)},${r.change ?? ''},${e.source_url}`);
    if (e.others.votes) lines.push(`${pre},Otras,${q(tipo === 'municipales' ? 'El resto de candidaturas' : `Otras ${e.others.lists} candidaturas`)},${e.others.votes},${e.others.pct},${puestos(e.others)},,${e.source_url}`);
    lines.push(`${pre},En blanco,Votos en blanco,${e.blank},${e.blank_pct},,,${e.source_url}`);
  }
  return lines;
}
