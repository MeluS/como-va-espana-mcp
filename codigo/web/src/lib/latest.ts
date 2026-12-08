// Los indicadores ordenados por lo reciente que es su último dato.
import { loadCatalog, loadSeries, type Indicator } from './data';
import { tNum, computeDelta, type Point, type Delta } from './format';

export type Latest = { i: Indicator; last: Point; end: number; delta: Delta | null };

/** Fin del periodo del último dato: un dato anual de 2025 «termina» al acabar 2025. */
function periodEnd(t: string): number {
  const x = tNum(t);
  if (t.length === 4) return x + 1;
  if (t[5] === 'Q') return x + 0.25;
  if (t[5] === 'S') return x + 0.5;
  if (t.length === 7) return x + 1 / 12;
  return x + 1 / 372;
}

export function latest(): Latest[] {
  return loadCatalog().map((i) => {
    const pts = loadSeries(i.id).points;
    const last = pts[pts.length - 1];
    return { i, last, end: periodEnd(last.t), delta: computeDelta(pts, i) };
  }).sort((a, b) => b.end - a.end || a.i.name.localeCompare(b.i.name, 'es'));
}
