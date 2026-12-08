import pilotos from "./entregas-conjuntas.json" with { type: "json" };
import type { Point, Region } from "./types.ts";

// Series completas del INE: España y las 17 comunidades. El catálogo incluye también
// series legítimamente discontinuas, que no heredan estas reglas.
const plazos: Readonly<Record<string, number>> = pilotos;
export const pilotoIntegridad = (id: string) => Object.hasOwn(plazos, id);

// El monitor compara fechas de calendario UTC. En la web, el día siguiente
// al cierre del periodo lleva cero días completos transcurridos.
export function retrasoEntrega(id: string, diasCompletos: number): boolean | undefined {
  return pilotoIntegridad(id) ? diasCompletos + 1 > plazos[id] : undefined;
}

function siguiente(id: string, t: string): string {
  if (id === "consumo-agua-hogares") {
    if (!/^\d{4}$/.test(t) || (+t > 2014 && +t % 2 !== 0)) throw new Error(id + ": periodo inesperado " + t);
    return String(+t + (+t < 2014 ? 1 : 2));
  }
  if (!/^\d{4}-Q[1-4]$/.test(t)) throw new Error(id + ": se esperaba un trimestre en " + t);
  const anio = Number(t.slice(0,4)), trimestre = Number(t.at(-1));
  return trimestre === 4 ? (anio+1)+"-Q1" : anio+"-Q"+(trimestre+1);
}

/** Los controles habituales ya validan orden, duplicados por periodo y finitud.
 * Aquí comprobamos el calendario dentro del tramo y las claves de la entrega completa. */
export function comprobarCobertura(id: string, nacional: Point[], regiones: Region[], anterior: Point[]) {
  const tiempos = nacional.map(p => p.t);
  const presentes = new Set(tiempos);
  for (const p of anterior) {
    if (!presentes.has(p.t)) throw new Error(id + ": falta el periodo nacional ya publicado " + p.t);
  }
  for (let n=0; n<tiempos.length; n++) {
    const proximo = siguiente(id, tiempos[n]);
    if (n+1 < tiempos.length && tiempos[n+1] !== proximo)
      throw new Error(id + ": se esperaba " + proximo + " después de " + tiempos[n] + ", recibido " + tiempos[n+1]);
  }
  const codigos = new Set(regiones.map(r => r.code));
  for (let n=1; n<=17; n++) {
    const codigo = String(n).padStart(2,"0");
    if (!codigos.has(codigo)) throw new Error(id + ": falta la comunidad " + codigo);
  }
  if (regiones.length !== 17) throw new Error(id + ": ha cambiado la cobertura territorial de la tabla");
  for (const r of regiones) {
    const fechas = new Set(r.points.map(p => p.t));
    for (const t of tiempos) if (!fechas.has(t)) throw new Error(id + ": falta " + r.code + "/" + t);
    if (fechas.size !== tiempos.length) throw new Error(id + ": periodos distintos en la comunidad " + r.code);
  }
}
