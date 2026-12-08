// Lectura de los ficheros de data/mundo al construir la web.
import { readData } from './data';
import { rankingMundo, type Comparativa, type Previsiones, type RankM } from './mundo';

let comp: Comparativa | null | undefined;
export function loadMundo(): Comparativa | null {
  if (comp === undefined) comp = readData<Comparativa>('mundo/comparativa.json') ?? null;
  return comp;
}

let prev: Previsiones | null | undefined;
export function loadPrevisiones(): Previsiones | null {
  if (prev === undefined) prev = readData<Previsiones>('mundo/previsiones-fmi.json') ?? null;
  return prev;
}

let ranks: RankM[] | undefined;
/** La clasificación de cada indicador, en el orden del fichero. */
export function rankingsMundo(): RankM[] {
  if (!ranks) {
    const c = loadMundo();
    ranks = c ? (c.indicadores.map((i) => rankingMundo(c, i)).filter((r) => !!r) as RankM[]) : [];
  }
  return ranks;
}
