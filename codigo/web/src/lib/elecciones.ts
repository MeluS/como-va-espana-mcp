// Resultados de las elecciones generales por municipio, provincia y comunidad. Solo se usa al construir la web.
import { readData } from './data';
import { CCAA_PROV } from './territories';

type Level = 'muni' | 'prov' | 'ccaa';
type Row = [string, number, number, number, number[]];
type File = { election: string; source: string; source_url: string; via?: string; via_url?: string; parties: string[]; party_names: string[]; rows: Row[]; total?: Row };
export type ElectionInfo = {
  date: string; status: string; files: Partial<Record<Level, string>>; census: number; voters: number; valid: number; turnout_pct: number;
  /** Escrutinio provisional: porcentaje de mesas escrutadas y hora del último dato (UTC). */
  count_pct?: number; count_time?: string;
  /** Sin el voto de los residentes en el extranjero (escrutinio de la noche electoral). */
  no_abroad?: boolean;
};
export const isProvisional = (e: ElectionInfo | null | undefined) => e?.status === 'provisional';

/** «Escrutinio provisional del 99,99 %, 30 de noviembre a las 3:12» (hora peninsular). */
export function countLabel(e: ElectionInfo): string {
  if (!isProvisional(e)) return '';
  const pct = e.count_pct != null ? ` (${String(e.count_pct).replace('.', ',')} % escrutado)` : '';
  if (!e.count_time) return `Escrutinio provisional${pct}`;
  const t = new Date(e.count_time);
  const dia = t.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' });
  const hora = t.toLocaleTimeString('es-ES', { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Madrid' });
  return `Escrutinio provisional del ${dia} a las ${hora}${pct}`;
}

const index = () => readData<{ source: string; source_url: string; note?: string; elections: ElectionInfo[] }>('elecciones/index.json');
/** Las elecciones con resultados por territorio, de la más reciente a la más antigua. */
export function elections(): ElectionInfo[] {
  return (index()?.elections ?? []).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
}

const cache = new Map<string, { file: File; by: Map<string, Row> } | null>();
function load(e: ElectionInfo, level: Level) {
  const key = `${e.date}.${level}`;
  if (!cache.has(key)) {
    const file = e.files[level] ? readData<File>(e.files[level]) : null;
    cache.set(key, file ? { file, by: new Map(file.rows.map((r) => [r[0], r])) } : null);
  }
  return cache.get(key)!;
}

export type PartyResult = { code: string; name: string; votes: number; pct: number; es: number | null };
export type Result = {
  date: string;
  census: number; voters: number; valid: number;
  /** Participación en este territorio y en toda España, en %. */
  turnout: number; turnoutEs: number;
  /** Candidaturas con votos, de más a menos. «Otros» va la última. */
  parties: PartyResult[];
  blank: number; nulls: number;
  source: string; sourceUrl: string; via?: string; viaUrl?: string;
};

/** El resultado de una elección en un territorio, o null si no hay dato de ese código. */
export function resultOf(e: ElectionInfo, level: Level, code: string): Result | null {
  const d = load(e, level);
  // '00' con nivel de comunidad: el total de España.
  const row = level === 'ccaa' && code === '00' ? d?.file.total : d?.by.get(code);
  if (!d || !row || !row[3]) return null;
  const [, census, voters, valid, votes] = row;
  const total = load(e, 'ccaa')?.file.total;
  const esPct = (k: number) => (total && total[3] ? (total[4][k] / total[3]) * 100 : null);
  const all = d.file.parties.map((code, k) => ({ code, name: d.file.party_names[k] ?? code, votes: votes[k] ?? 0, pct: ((votes[k] ?? 0) / valid) * 100, es: esPct(k) }));
  const rest = all.filter((p) => p.code === 'Otros' && p.votes > 0);
  const parties = [...all.filter((p) => p.code !== 'Otros' && p.votes > 0).sort((a, b) => b.votes - a.votes), ...rest];
  return {
    date: e.date, census, voters, valid,
    turnout: census ? (voters / census) * 100 : 0, turnoutEs: e.turnout_pct,
    parties, blank: Math.max(0, valid - votes.reduce((s, v) => s + v, 0)), nulls: Math.max(0, voters - valid),
    source: d.file.source, sourceUrl: d.file.source_url, via: d.file.via, viaUrl: d.file.via_url,
  };
}

export const electionsNote = () => index()?.note ?? '';

/**
 * El resultado de la elección anterior en el mismo territorio, comparable con `e`. Si `e` es un escrutinio
 * provisional sin el voto exterior, el de la anterior se rehace sumando sus municipios (que tampoco lo llevan):
 * así la participación y los porcentajes se comparan sobre el mismo censo.
 */
export function comparableOf(prev: ElectionInfo | undefined, e: ElectionInfo | undefined, level: Level, code: string): Result | null {
  if (!prev) return null;
  if (!e?.no_abroad || prev.no_abroad || level === 'muni' || !prev.files.muni) return resultOf(prev, level, code);
  const d = load(prev, 'muni');
  if (!d) return null;
  const provs = code === '00' ? null : level === 'prov' ? [code] : CCAA_PROV[code] ?? [];
  const rows = d.file.rows.filter((r) => !provs || provs.includes(r[0].slice(0, 2)));
  if (!rows.length) return null;
  const sum = (k: 1 | 2 | 3) => rows.reduce((s, r) => s + r[k], 0);
  const votes = d.file.parties.map((_, k) => rows.reduce((s, r) => s + (r[4][k] ?? 0), 0));
  const [census, voters, valid] = [sum(1), sum(2), sum(3)];
  const all = d.file.parties.map((c, k) => ({ code: c, name: d.file.party_names[k] ?? c, votes: votes[k], pct: (votes[k] / valid) * 100, es: null }));
  const parties = [...all.filter((p) => p.code !== 'Otros' && p.votes > 0).sort((a, b) => b.votes - a.votes), ...all.filter((p) => p.code === 'Otros' && p.votes > 0)];
  return {
    date: prev.date, census, voters, valid, turnout: (voters / census) * 100, turnoutEs: prev.turnout_pct, parties,
    blank: Math.max(0, valid - votes.reduce((s, v) => s + v, 0)), nulls: Math.max(0, voters - valid),
    source: d.file.source, sourceUrl: d.file.source_url, via: d.file.via, viaUrl: d.file.via_url,
  };
}

/** La participación de España en la elección anterior, comparable con `e` (sin voto exterior si `e` no lo lleva). */
export function comparableTurnout(prev: ElectionInfo | undefined, e: ElectionInfo | undefined): number | null {
  if (!prev) return null;
  if (!e?.no_abroad || prev.no_abroad || !prev.files.muni) return prev.turnout_pct;
  return comparableOf(prev, e, 'ccaa', '00')?.turnout ?? prev.turnout_pct;
}

// --- Todas las elecciones generales desde 1977, a nivel nacional ---

export type HistResult = { party: string; name: string; family: string; votes: number; pct: number; seats: number };
export type HistElection = {
  date: string; legislature: string; status?: string; census: number; voters: number; turnout_pct: number; turnout_note?: string;
  total_seats: number; majority: number; winner: string; results: HistResult[];
};
export type History = { source: string; source_url: string; license?: string; attribution?: string; elections: HistElection[]; families: { family: string; name: string; elections: number; labels: string[] }[] };

/** El histórico, de la elección más antigua a la más reciente. */
export function history(): History | null {
  const h = readData<History>('elecciones/historico.json');
  if (!h?.elections?.length) return null;
  return { ...h, elections: h.elections.slice().sort((a, b) => (a.date < b.date ? -1 : 1)) };
}
