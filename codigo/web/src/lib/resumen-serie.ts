import { dirce, tramoDirce, rupturaITF, esComercioAEAT, desdeMetodoAEAT, notaMetodoAEAT } from './rupturas';
import { resumenIPC } from './resumen-ipc';
import { countryRanking } from './compare';
import { tipoDato } from './serie-origen';
import { loadEu, loadIaIndicadores, loadSeries, type Indicator } from './data';
import { AVISO_CAMBIO_ECV, esEstimacionAlquiler, periodOf, yearAgo } from './format';
import { valueText } from './reuse';
import { avisoEurostat } from './metodologia-eurostat';
import { marcaUltimo } from './serie-origen';

/** Texto reproducible de la ficha cuando no hay un resumen editorial vigente. */
function textoCalculado(i: Indicator, serie: ReturnType<typeof loadSeries>, aviso: string): string {
  const ultimo = serie.points.at(-1);
  if (!ultimo) return '';
  const estado = marcaUltimo(i, serie);
  if (i.id === dirce.indicador) {
    const anterior = yearAgo(tramoDirce(i.id, serie.points), i.id);
    const referencia = anterior ? ` El 1 de enero de ${anterior.t} había ${valueText(i, anterior.v)}.` : '';
    return `El 1 de enero de ${ultimo.t} había ${valueText(i, ultimo.v)}.${referencia} ${dirce.nota}`;
  }
  if (i.id === 'ipc-general') {
    const r = countryRanking(i);
    const exacta = r?.t === ultimo.t ? r : countryRanking(i, ultimo.t);
    return resumenIPC(ultimo, tipoDato(i, serie, ultimo.t), r, exacta, loadEu(i.id));
  }
  if (i.id === 'gasto-pensiones-pib') {
    const ue = loadEu(i.id).find(p => p.t === ultimo.t);
    return `En ${ultimo.t}, el gasto en pensiones ESSPROS de España fue del ${valueText(i, ultimo.v)}.` +
      (ue ? ` En el agregado de la UE fue del ${valueText(i, ue.v)}${ue.s ? ` (dato ${ue.s})` : ''}.` : '');
  }
  const anterior = yearAgo(serie.points, i.id);
  if (i.id === 'desahucios-alquiler') {
    return `En ${periodOf(i, ultimo.t)} se practicaron ${valueText(i, ultimo.v)} derivados de la LAU según el detalle del CGPJ.` +
      (anterior ? ` En el mismo trimestre de un año antes fueron ${valueText(i, anterior.v)}.` : '');
  }
  if (i.id.startsWith('incibe-')) {
    const valor = valueText(i, ultimo.v);
    const accion = {
      'incibe-incidentes': `gestionó ${valor} de ciberseguridad`,
      'incibe-fraude': `gestionó ${valor} de fraude online`,
      'incibe-phishing': `gestionó ${valor} de phishing`,
      'incibe-ransomware': `gestionó ${valor} de ransomware`,
      'incibe-sistemas-vulnerables': `detectó ${valor} vulnerables`,
      'incibe-consultas-017': `atendió ${valor} a través del 017`,
    } as Record<string, string>;
    if (accion[i.id]) return `En ${ultimo.t}, INCIBE ${accion[i.id]}.` +
      (anterior ? ` En ${anterior.t} fueron ${valueText(i, anterior.v)}.` : '');
  }
  const hoy = `${i.name} registró ${valueText(i, ultimo.v)} (${periodOf(i, ultimo.t)}${estado ? `, ${estado}` : ''}).`;
  if (i.id.startsWith('fondos-cohesion-pagado')) {
    const recogida = serie.updated_at?.slice(0, 16).replace('T', ' ');
    return hoy + (recogida ? ` Recogida de la fuente: ${recogida} UTC.` : '') +
      (anterior ? ` El acumulado al cierre de ${anterior.t} fue de ${valueText(i, anterior.v)}.` : '');
  }
  if (esEstimacionAlquiler(i.id)) {
    const margen = serie.margen?.[ultimo.t];
    return `${hoy}${margen != null ? ` Margen estimado al 95 %: ± ${margen.toLocaleString('es-ES')} puntos.` : ''} ${AVISO_CAMBIO_ECV}`;
  }
  if (aviso) return `${hoy} ${aviso}`;
  if (esComercioAEAT(i.id)) {
    const referencia = anterior && anterior.t >= desdeMetodoAEAT ? ` La referencia del año anterior fue de ${valueText(i, anterior.v)} (${periodOf(i, anterior.t)}).` : '';
    return hoy + referencia + ' ' + notaMetodoAEAT;
  }
  return anterior ? `${hoy} La referencia del año anterior fue de ${valueText(i, anterior.v)} (${periodOf(i, anterior.t)}).` : hoy;
}

export function resumenDeSerie(i: Indicator): string {
  const serie = loadSeries(i.id);
  return textoCalculado(i, serie, rupturaITF(i.id)?.nota ?? avisoEurostat(serie.points, loadEu(i.id)));
}

/** Web y MCP seleccionan el mismo texto incluso si queda prosa antigua en la caché editorial. */
export function resumenDeFicha(i: Indicator, serie = loadSeries(i.id), ue = loadEu(i.id)) {
  const aviso = rupturaITF(i.id)?.nota ?? avisoEurostat(serie.points, ue);
  const ia = i.id !== dirce.indicador && !i.id.startsWith('fondos-cohesion-pagado') && !i.id.startsWith('viviendas-turisticas') && i.id !== 'precio-luz-pvpc' && i.id !== 'autonomos' && i.id !== 'ipc-general' && i.id !== 'gasto-pensiones-pib' && i.id !== 'desahucios-alquiler' && !aviso && !esEstimacionAlquiler(i.id) && loadIaIndicadores()[i.id];
  if (ia) return { texto: ia.text, generado: ia.generated_at, automatico: false, aviso };
  return { texto: textoCalculado(i, serie, aviso), automatico: true, aviso };
}

export function resumenDeSeccion(lista: Indicator[]): string {
  return lista.filter((i) => i.id !== 'euribor-12m-diario').slice(0, 2).map(resumenDeSerie).filter(Boolean).join(' ');
}
