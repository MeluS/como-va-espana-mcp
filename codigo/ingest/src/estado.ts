import type { Point, Status } from "./types.ts";

/** De menos a más preliminar: un dato calculado con otro provisional es provisional. */
const PESO: Record<Status, number> = { estimado: 1, provisional: 2, avance: 3, "previsión": 4 };
export const peor = (...ss: (Status | undefined)[]): Status | undefined =>
  ss.reduce<Status | undefined>((a, b) => (!b ? a : !a || PESO[b] > PESO[a] ? b : a), undefined);
export const conEstado = (p: Point, s: Status | undefined): Point => (s ? { ...p, s } : p);
