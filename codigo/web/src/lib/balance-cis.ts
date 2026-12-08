import { HIDDEN } from './data';
import { loadCis, loadCisHistorico, cisName } from './encuestas';

/** Lo que preocupaba según el CIS al empezar y al acabar un periodo, con las mismas reglas que la página del balance. */
export function cisDelMandato(presKey: string, presName: string, start: string, end: string) {
  if (HIDDEN.has('encuestas')) return null;
  const cis = loadCis();
  const hist = loadCisHistorico();
  const enSerie = new Set((cis?.barometers ?? []).map((b: any) => b.study));
  const dentro: any[] = [...(cis?.barometers ?? []), ...(hist?.barometers ?? []).filter((b: any) => !enSerie.has(b.study))]
    .filter((b: any) => b.fieldwork_start >= start && b.fieldwork_end <= end)
    .sort((a: any, b: any) => a.date.localeCompare(b.date));
  const baros = dentro.filter((b) => b.problems?.length && !b.problems_incomplete);
  const A = baros[0];
  const Z = baros[baros.length - 1];
  const notas = dentro.flatMap((b) => {
    const persona = b.president?.key === presKey ? b.president : b.leaders?.find((p: any) => presName === p.name || presName.startsWith(p.name + ' '));
    return typeof persona?.score === 'number' ? [{ date: b.date, score: persona.score as number, name: persona.name as string }] : [];
  });
  const ultima = notas.at(-1);
  const lider = ultima ? { name: ultima.name, ratings: notas.length, first_date: notas[0].date, last_date: ultima.date, last_score: ultima.score,
    min_score: Math.min(...notas.map((p) => p.score)), max_score: Math.max(...notas.map((p) => p.score)) } : null;
  if (!A || !Z || A === Z) return lider ? { lider, primero: null, ultimo: null, filas: [], solo_en_uno: [] } : null;
  const a = new Map<string, any>(A.problems.map((p: any) => [p.key, p]));
  const z = new Map<string, any>(Z.problems.map((p: any) => [p.key, p]));
  const top = (list: any[]) => list.slice().sort((x: any, y: any) => y.pct - x.pct).map((p: any) => p.key).filter((k: string) => a.has(k) && z.has(k)).slice(0, 4);
  const filas = [...new Set<string>([...top(A.problems), ...top(Z.problems)])]
    .map((k) => ({ problema: cisName(z.get(k)!), al_empezar_pct: a.get(k)!.pct as number, al_acabar_pct: z.get(k)!.pct as number }))
    .sort((x, y) => Math.max(y.al_empezar_pct, y.al_acabar_pct) - Math.max(x.al_empezar_pct, x.al_acabar_pct)).slice(0, 6);
  const fuera = [[A, Z], [Z, A]].flatMap(([x, y]) => x.problems.slice().sort((p: any, q: any) => q.pct - p.pct).slice(0, 4).filter((p: any) => !y.problems.some((q: any) => q.key === p.key)).map((p: any) => ({ problema: cisName(p), pct: p.pct, fecha: x.date })));
  const baro = (b: any) => ({
    estudio: String(b.study ?? b.id), fecha: b.date, titulo: b.title, url: b.url,
    entrevistas_desde: b.fieldwork_start, entrevistas_hasta: b.fieldwork_end,
    ...(b.fieldwork_url ? { ficha_tecnica: b.fieldwork_url } : {}),
  });
  return { primero: baro(A), ultimo: baro(Z), filas, solo_en_uno: fuera, lider: lider ?? null };
}
