// Encuestas electorales (solo al construir la web: lee data/encuestas/encuestas.json).
import { readData } from './data';
import type { PollRow, Est } from './encuestas-lista';

let cache: any;
export const loadEncuestas = () => (cache ??= readData<any>('encuestas/encuestas.json'));

/** Nombre corto de cada partido por su identificador. */
export function partyNames(d: any): Map<string, string> {
  return new Map((d?.parties ?? []).map((p: any) => [p.id, p.short ?? p.id]));
}

export function compactPolls(): { parties: string[]; rows: PollRow[] } {
  const d = loadEncuestas();
  const ids: string[] = (d?.parties ?? []).map((p: any) => p.id);
  const names = partyNames(d);
  const rows: PollRow[] = (d?.polls ?? [])
    .slice()
    .sort((a: any, b: any) => (a.fieldwork_end < b.fieldwork_end ? 1 : a.fieldwork_end > b.fieldwork_end ? -1 : 0))
    .map((p: any) => {
      const ests: Est[] = (p.estimates ?? [])
        .filter((e: any) => ids.includes(e.party) && (e.pct !== null || e.seats_min !== null))
        .sort((a: any, b: any) => (b.pct ?? -1) - (a.pct ?? -1) || (b.seats_max ?? 0) - (a.seats_max ?? 0))
        .map((e: any) => [ids.indexOf(e.party), e.pct ?? null, e.seats_min ?? null, e.seats_max ?? null]);
      return [p.id, p.cycle, p.pollster, p.commissioned_by ?? null, p.fieldwork_start ?? null, p.fieldwork_end, p.sample ?? null, p.kind, p.after_ban ? 1 : 0, p.variant ?? null, p.url ?? null, ests];
    });
  return { parties: ids.map((i) => names.get(i) ?? i), rows };
}

let cisCache: any;
/** Barómetros del CIS: problemas, situación económica, líderes, ministros y confianza. */
export const loadCis = () => (cisCache ??= readData<any>('encuestas/cis.json'));
let cisHistCache: any;
/** Barómetros del CIS de 1996 a 2019 (problemas y nota del presidente), para el balance de cada mandato. */
export const loadCisHistorico = () => (cisHistCache ??= readData<any>('encuestas/cis-historico.json'));

// Nombres de los problemas del CIS, en corto.
const CIS_SHORT: Record<string, string> = {
  economia: 'Los problemas económicos',
  'los-problemas-relacionados-con-la-calidad-del-empleo': 'La calidad del empleo',
  'los-problemas-politicos-en-general': 'Los problemas políticos en general',
  'el-gobierno-y-partidos-o-politicos-as-concretos-as': 'El Gobierno y partidos o políticos concretos',
};
export const cisName = (p: { key: string; name: string }) => CIS_SHORT[p.key] ?? String(p.name).split('. ')[0].replace(/\/as\b/g, '').replace(/\/a\b/g, '');
