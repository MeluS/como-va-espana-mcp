import { fmtNumber, periodLabel, type Point } from './format.ts';
import type { clasificarPaises } from './ranking-paises';

type Clasificacion = ReturnType<typeof clasificarPaises>;
const pct = (v: number) => fmtNumber(v, 1) + ' %';

/** La fecha de calendario no cambia la edición. Solo un punto o una marca de la fuente la cambia. */
export function resumenIPC(ultimo: Point, fase: string | null, tabla: Clasificacion, exacta: Clasificacion, serieUE: Point[]) {
  const mes = periodLabel(ultimo.t);
  const frases = [`IPC nacional (INE), ${mes}: ${pct(ultimo.v)}${fase ? ' (' + fase + ')' : ''}.`];
  const es = tabla?.rows.find(p => p.es);
  if (tabla?.completa && es) {
    const ue = serieUE.find(p => p.t === tabla.t);
    const empate = tabla.empates.length ? ', empatada con ' + tabla.empates.join(', ') : '';
    const estados = tabla.estimados ? `, ${tabla.estimados} estimados` : '';
    frases.push(`IPCA de Eurostat, ${periodLabel(tabla.t)}, con datos de los 27 países${estados}: España ${pct(es.v)}${ue ? ' y UE ' + pct(ue.v) : ''}. España ocupa el puesto ${tabla.pos} de 27 de mayor a menor${empate}.`);
  }
  if (!exacta?.completa) {
    if (exacta) frases.push(`En ${mes}, ${exacta.boletinAvance ? 'el avance de Eurostat recoge' : 'Eurostat recoge'} IPCA de ${exacta.total} países (${exacta.cohorte})${exacta.estimados ? ', ' + exacta.estimados + ' estimados' : ''}.`);
    frases.push(`Sin clasificación completa de la UE27 para ${mes}.`);
  }
  return frases.join(' ');
}
