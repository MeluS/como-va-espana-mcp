// Diferencias identificadas entre documentos concretos. Los niveles de la serie
// y el resultado del cotejo ordinario no se recalculan aquí.
import { notasVivienda } from '../../src/lib/documentos-vivienda.ts';
import { VEREDICTOS } from '../../src/lib/cotejo.ts';

export function cotejarDocumento(fila, c, r, nacional) {
  if (!nacional || !fila.nuestro_dato) return fila;
  if (fila.dato.id === 'desahucios' && c.t === '2024-Q2' && c.tipo === 'nivel' && c.valor === 6960 &&
      (!c.dia || c.dia >= '2026-12-09') && ['coincide_otro_periodo', 'no_coincide'].includes(fila.veredicto)) {
    const nota = notasVivienda('desahucios').find(n => n.periodo === c.t);
    return { ...fila, nota_documental: nota, explicacion: fila.explicacion + ' ' + nota.texto,
      como_citar: nota.texto + ' ' + nota.documentos[1].url };
  }
  if (!['coincide', 'no_coincide'].includes(fila.veredicto)) return fila;
  const id = fila.dato.id;
  const periodo = fila.nuestro_dato.periodo;
  const nota = notasVivienda(id).find(n => n.periodo === periodo);
  if (!nota || (c.t && c.t !== periodo)) return fila;
  const ine = id === 'ejecuciones-hipotecarias';
  const tasa = c.tipo === 'variacion';
  const texto = [c.fuente_citada, c.cita].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const resumen = ine ? /nota (?:de prensa|del ine)|comunicado del ine|eh3t26/.test(texto) : /hoja (?:de )?resumen|resumen del (?:cgpj|informe)/.test(texto);
  const detalle = ine ? /eh1296|tabla 24468/.test(texto) : /(?:serie|series) (?:historica[s]? )?(?:del? |por )?tsj|hojas? de detalle|hoja provincias/.test(texto);
  if ((!ine && /solicitudes|servicios comunes|certificaciones de inicio/.test(texto)) ||
      (ine && /lanzamientos practicados|entrega de posesion|todas las fincas/.test(texto))) {
    return { ...fila, veredicto: 'no_comparable', veredicto_texto: VEREDICTOS.no_comparable,
      explicacion: 'La afirmación menciona otra medida. El INE cuenta certificaciones de inicio registradas. El CGPJ distingue los lanzamientos practicados de los encargos recibidos por los servicios comunes. No hay un enlace caso a caso entre las series.' };
  }
  if (c.dia && c.dia < (ine ? '2026-12-04' : '2026-12-09')) {
    if (!ine && resumen) return { ...fila, veredicto: 'no_comprobable', veredicto_texto: VEREDICTOS.no_comprobable, explicacion: 'Se conoce el cierre del informe del CGPJ, pero no se ha acreditado la disponibilidad de esta hoja en la fecha del texto.' };
    return fila;
  }

  const anotada = { ...fila, nota_documental: nota, explicacion: fila.explicacion + ' ' + nota.texto, como_citar: fila.como_citar + ' ' + nota.texto };
  if (!c.t || c.desdeIlegible || c.matiz !== 'exacta' || (resumen && detalle)) return anotada;
  // No cambiar el veredicto de estado, unidad, otro periodo de referencia ni otra operación.
  if ((fila.estado_citado && !(ine && resumen && fila.estado_citado === 'provisional' && fila.nuestro_dato.estado === 'provisional')) || (c.fuente_citada && !(ine ? /\bine\b|eh1296|eh3t26/ : /cgpj|consejo general del poder judicial/).test(c.fuente_citada.toLowerCase()))) return anotada;
  const anual = r.base?.t === (Number(periodo.slice(0, 4)) - 1) + periodo.slice(4) && r.modo === 'relativa' && c.u.familia === 'pct';
  let valor;
  let unidad;
  if (ine && tasa && anual) {
    valor = 15.8;
    unidad = '% interanual';
  } else if (id === 'desahucios-alquiler' && tasa && anual) {
    valor = -57.7;
    unidad = '% interanual (a un decimal)';
  } else if (id === 'desahucios-alquiler' && !tasa && c.u.escala === 1 && /^(lanzamientos?|desahucios?|unidades?)$/i.test(c.unidad)) {
    valor = 2244;
    unidad = 'lanzamientos derivados de la LAU';
  } else {
    return anotada;
  }
  const citado = c.sentido === 'baja' ? -Math.abs(c.valor) : c.valor;
  const coincideDocumento = citado === valor;
  if (detalle || (!resumen && !coincideDocumento)) return anotada;
  const documento = nota.documentos[0];
  const veredicto = resumen ? (coincideDocumento ? 'coincide' : 'no_coincide') : 'no_comparable';
  const explicacion = resumen ? `La cifra se cotejó con ${documento.nombre}.` : 'La cifra depende del documento citado. La serie y el resumen publicado por el organismo dan resultados distintos para este periodo.';
  const lectura = { valor, unidad, periodo, fuente: documento };
  return {
    ...anotada, veredicto, veredicto_texto: VEREDICTOS[veredicto], explicacion: explicacion + ' ' + nota.texto,
    cifra_del_documento: lectura, veredicto_con_la_serie: fila.veredicto,
    ...(resumen ? { fuente: documento, enlace: documento.url } : {}),
    como_citar: nota.texto + ' ' + nota.documentos.map(d => d.nombre + ': ' + d.url).join(' · '),
    avisos: ['Los niveles y el cambio calculado, cuando se incluyen, pertenecen al detalle de la serie.'],
  };
}
