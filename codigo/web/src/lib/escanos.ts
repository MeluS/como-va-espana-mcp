// Reparto de escaños del Congreso con la ley D'Hondt, provincia a provincia, y el simulador que lo usa
// (/gobierno/elecciones/simulador/ y la herramienta `simular_escanos` del MCP, para que den lo mismo).
//
// Las reglas son las de la Ley Orgánica 5/1985 (artículo 163): en cada circunscripción no cuentan las candidaturas con
// menos del 3 % de los votos válidos (los votos a candidaturas más los votos en blanco); los votos de cada una se
// dividen entre 1, 2, 3… y los escaños van a los cocientes más altos.

/** Diputados que elige cada circunscripción (código INE de la provincia), del anexo del real decreto de convocatoria. */
export const ESCANOS: Record<string, { norma: string; url: string; reparto: Record<string, number> }> = {
  '2026-11-29': {
    norma: 'Real Decreto 806/2026, de 5 de octubre',
    url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20742',
    reparto: {
      '01': 4, '02': 4, '03': 12, '04': 6, '05': 3, '06': 5, '07': 8, '08': 32, '09': 4, '10': 4, '11': 8, '12': 5, '13': 5, '14': 6, '15': 8, '16': 3, '17': 6,
      '18': 7, '19': 3, '20': 6, '21': 5, '22': 3, '23': 5, '24': 4, '25': 4, '26': 4, '27': 4, '28': 38, '29': 11, '30': 10, '31': 5, '32': 4, '33': 7, '34': 3,
      '35': 8, '36': 7, '37': 4, '38': 7, '39': 5, '40': 3, '41': 12, '42': 2, '43': 6, '44': 3, '45': 6, '46': 16, '47': 5, '48': 8, '49': 3, '50': 7, '51': 1, '52': 1,
    },
  },
};
export const MAYORIA = 176;
export const BARRERA = 0.03;

/** Una provincia del fichero de resultados: [código, censo, votantes, válidos, votos de cada candidatura]. */
export type FilaProv = [string, number, number, number, number[]];
export interface Filo {
  /** Quién se llevó el último escaño de la provincia. */
  gana: number;
  /** Quién se quedó más cerca de quitárselo, o -1 si nadie más pasa la barrera. */
  pierde: number;
  /** Votos más que habría necesitado, con los demás igual. */
  faltan: number;
}
export interface RepartoProv { codigo: string; escanos: number; porPartido: number[]; filo: Filo | null }

/**
 * Reparte los escaños de una provincia. `votos` va en el orden de `partidos`; `sinEscano` marca las columnas que no
 * son una candidatura (la suma «Otros»). `validos` incluye los votos en blanco.
 */
export function repartirProvincia(votos: number[], validos: number, escanos: number, sinEscano: boolean[] = []): { porPartido: number[]; filo: Filo | null } {
  const { porPartido, ultimo } = asignar(votos, validos, escanos, sinEscano);
  if (ultimo < 0) return { porPartido, filo: null };
  // A quién le faltó menos para quitarle el último escaño a quien se lo llevó.
  const cociente = votos[ultimo] / porPartido[ultimo];
  let pierde = -1; let faltan = Infinity;
  for (let i = 0; i < votos.length; i++) {
    if (i === ultimo || sinEscano[i] || !(votos[i] > 0) || votos[i] < BARRERA * validos) continue;
    // Con estos votos más le basta seguro; con menos también puede bastar (un empate de cocientes lo gana quien tiene
    // más votos, y sus votos nuevos suben el listón del 3 % a las demás), así que se busca el mínimo repartiendo de nuevo.
    let hi = Math.max(1, Math.floor(cociente * (porPartido[i] + 1) - votos[i]) + 1);
    if (hi - 1 >= faltan) continue;
    let lo = 1;
    while (lo < hi) {
      const m = Math.floor((lo + hi) / 2);
      const con = votos.slice(); con[i] += m;
      if (asignar(con, validos + m, escanos, sinEscano).porPartido[i] > porPartido[i]) hi = m; else lo = m + 1;
    }
    if (hi < faltan) { faltan = hi; pierde = i; }
  }
  return { porPartido, filo: { gana: ultimo, pierde, faltan: pierde < 0 ? 0 : faltan } };
}

function asignar(votos: number[], validos: number, escanos: number, sinEscano: boolean[]): { porPartido: number[]; ultimo: number } {
  const porPartido = votos.map(() => 0);
  const pasan = votos.map((v, i) => !sinEscano[i] && v > 0 && v >= BARRERA * validos);
  let ultimo = -1;
  for (let k = 0; k < escanos; k++) {
    let mejor = -1; let q = -1;
    for (let i = 0; i < votos.length; i++) {
      if (!pasan[i]) continue;
      const c = votos[i] / (porPartido[i] + 1);
      // A igual cociente, la candidatura con más votos (artículo 163.1.d).
      if (c > q || (c === q && mejor >= 0 && votos[i] > votos[mejor])) { q = c; mejor = i; }
    }
    if (mejor < 0) break;
    porPartido[mejor]++; ultimo = mejor;
  }
  return { porPartido, ultimo };
}

/** Porcentaje de cada candidatura sobre el voto válido de España (el que publica Interior). */
export function porcentajes(filas: FilaProv[]): number[] {
  const validos = filas.reduce((s, r) => s + r[3], 0);
  const n = filas[0]?.[4].length ?? 0;
  return Array.from({ length: n }, (_, i) => (filas.reduce((s, r) => s + r[4][i], 0) / validos) * 100);
}

/**
 * Los votos de cada provincia si cada candidatura sacara en España el porcentaje de `objetivo` (en % del voto válido),
 * repartiendo el cambio en proporción a lo que sacó en cada provincia. El voto válido de España no cambia: lo que no
 * se llevan las candidaturas de `objetivo` (el voto en blanco y las columnas sin objetivo) se encoge o se estira para cuadrar.
 */
export function conPorcentajes(filas: FilaProv[], objetivo: (number | null)[]): FilaProv[] {
  const base = porcentajes(filas);
  const fijado = objetivo.reduce<number>((s, v) => s + (v ?? 0), 0);
  const antes = objetivo.reduce<number>((s, v, i) => s + (v == null ? 0 : base[i]), 0);
  // El resto (blanco y candidaturas sin objetivo) pasa de (100 − antes) a (100 − fijado).
  const fResto = 100 - antes > 0 ? Math.max(0, 100 - fijado) / (100 - antes) : 1;
  return filas.map(([codigo, censo, votantes, validos, votos]) => {
    const blanco = validos - votos.reduce((s, v) => s + v, 0);
    const nuevos = votos.map((v, i) => Math.round(objetivo[i] == null ? v * fResto : base[i] > 0 ? v * ((objetivo[i] as number) / base[i]) : 0));
    return [codigo, censo, votantes, nuevos.reduce((s, v) => s + v, 0) + Math.round(blanco * fResto), nuevos] as FilaProv;
  });
}

/** El reparto de toda España: por provincia y el total de cada candidatura. */
export function repartir(filas: FilaProv[], reparto: Record<string, number>, sinEscano: boolean[] = []): { provincias: RepartoProv[]; total: number[] } {
  const total = (filas[0]?.[4] ?? []).map(() => 0);
  const provincias = filas.map(([codigo, , , validos, votos]) => {
    const escanos = reparto[codigo] ?? 0;
    const r = repartirProvincia(votos, validos, escanos, sinEscano);
    r.porPartido.forEach((s, i) => { total[i] += s; });
    return { codigo, escanos, ...r };
  });
  return { provincias, total };
}

/**
 * Fija el porcentaje de unas candidaturas (`fijos`, con `null` en las que no se tocan) y reparte la diferencia entre
 * las demás en proporción a lo que tienen, para que la suma no cambie. Si lo fijado pasa de la suma, las demás quedan a cero.
 */
export function fijarPorcentajes(actual: number[], fijos: (number | null | undefined)[]): number[] {
  const suma = actual.reduce((s, v) => s + v, 0);
  const fijado = fijos.reduce<number>((s, v) => s + Math.max(0, v ?? 0), 0);
  const libres = actual.reduce((s, v, k) => s + (fijos[k] == null ? v : 0), 0);
  if (libres <= 0) return actual.map((x, k) => (fijos[k] == null ? x : Math.max(0, fijos[k] as number)));
  const f = Math.max(0, suma - fijado) / libres;
  return actual.map((x, k) => (fijos[k] == null ? x * f : Math.max(0, fijos[k] as number)));
}

/** Mueve el porcentaje de una candidatura y reparte la diferencia entre las demás en proporción a lo que tienen, para que la suma no cambie. */
export function moverPorcentaje(actual: number[], i: number, nuevo: number): number[] {
  const suma = actual.reduce((s, v) => s + v, 0);
  if (suma - actual[i] <= 0) return actual.slice();
  return fijarPorcentajes(actual, actual.map((_, k) => (k === i ? Math.max(0, Math.min(suma, nuevo)) : null)));
}

/** Porcentaje mínimo del voto válido de España para que una candidatura sin escaño tenga regla en el simulador. */
export const CON_REGLA = 1;
/** Las candidaturas que se pueden mover en el simulador: las que sacaron escaño o al menos un 1 % del voto de España. */
export function conRegla(filas: FilaProv[], reparto: Record<string, number>, sinEscano: boolean[] = []): number[] {
  const { total } = repartir(filas, reparto, sinEscano);
  const pct = porcentajes(filas);
  return total.map((_, i) => i).filter((i) => !sinEscano[i] && (total[i] > 0 || pct[i] >= CON_REGLA));
}

/**
 * La simulación completa: con el porcentaje pedido para unas candidaturas (`pedidos`, por columna), las demás con regla
 * se ajustan en proporción y se reparte de nuevo cada provincia. Es lo que hacen la página y el MCP.
 */
export function simular(filas: FilaProv[], reparto: Record<string, number>, sinEscano: boolean[], pedidos: (number | null | undefined)[]) {
  const base = porcentajes(filas);
  const reglas = conRegla(filas, reparto, sinEscano);
  const nuevos = fijarPorcentajes(reglas.map((i) => base[i]), reglas.map((i) => pedidos[i]));
  const objetivo: (number | null)[] = base.map(() => null);
  reglas.forEach((i, k) => { objetivo[i] = nuevos[k]; });
  const cambia = reglas.some((i) => pedidos[i] != null && Math.abs((pedidos[i] as number) - base[i]) > 1e-9);
  const votos = cambia ? conPorcentajes(filas, objetivo) : filas;
  return { reglas, base, votos, pct: porcentajes(votos), real: repartir(filas, reparto, sinEscano), ...repartir(votos, reparto, sinEscano) };
}
