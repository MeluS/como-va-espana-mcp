// Accidentes de trabajo en lo que va de año, del avance mensual del Ministerio de Trabajo (provisional). Lo escribe
// ingest/scripts/accidentes_trabajo.py en data/trabajo/accidentes-avance.json. Lo comparten la ficha de
// `accidentes-trabajo-mortales` y el MCP, así que no lee ficheros: solo pone las cifras en palabras.
import { fmtNumber, periodLabel } from './format';

/** [año anterior, este año], en el mismo periodo del 1 de enero al último día de `hasta`. */
type Par = [number, number];
export type AccidentesAvance = {
  updated_at: string; hasta: string; anio: number; anterior: number; fuente: string; url: string; que_es: string; aviso: string;
  jornada: Par; in_itinere: Par; mortales_jornada: Par; mortales: Par;
};

export type AccidentesAvanceFila = {
  hasta: string; periodo: string; mortales_en_jornada: number; mortales_en_jornada_anterior: number;
  mortales_total: number; mortales_total_anterior: number; accidentes_en_jornada: number; accidentes_en_jornada_anterior: number;
  diferencia_mortales: number; texto: string;
};

function frente(a: number, b: number): string {
  const d = b - a;
  return d === 0 ? 'los mismos que' : `${fmtNumber(Math.abs(d), 0)} ${d < 0 ? 'menos' : 'más'} que`;
}

export function accidentesAvanceDe(d: AccidentesAvance | null | undefined): AccidentesAvanceFila | null {
  if (!d) return null;
  const periodo = `de enero a ${periodLabel(d.hasta)}`;
  const [m0, m1] = d.mortales_jornada;
  return {
    hasta: d.hasta, periodo,
    mortales_en_jornada: m1, mortales_en_jornada_anterior: m0, mortales_total: d.mortales[1], mortales_total_anterior: d.mortales[0],
    accidentes_en_jornada: d.jornada[1], accidentes_en_jornada_anterior: d.jornada[0], diferencia_mortales: m1 - m0,
    texto: `${fmtNumber(m1, 0)} ${m1 === 1 ? 'muerto' : 'muertos'} en accidente de trabajo durante la jornada ${periodo}, ${frente(m0, m1)} en el mismo periodo de ${d.anterior} (${fmtNumber(m0, 0)}); ${fmtNumber(d.mortales[1], 0)} contando los del camino al trabajo. Avance provisional del Ministerio de Trabajo`,
  };
}
