import {resultadosEncuesta,observacionesResultado} from './resultados-lgtbi.js';
export const etiquetas = {'serie oficial':'Registro oficial',encuesta:'Encuesta',estudio:'Estudio',directorio:'Directorio','índice externo':'Índice externo','referencia jurídica':'Referencia jurídica','solo referencia':'Solo referencia'};
export function ficha(f, version, ahora = new Date()) {
  const publicable = f.decision === 'datos' && f.estado_verificacion === 'verificado' && f.reutilizacion_verificada === true && f.licencia && f.condiciones_url && f.localizador && f.poblacion_denominador;
  const resultados_verificados=resultadosEncuesta(f,publicable);
  const resultados_disponibles=resultados_verificados.map(b=>({id:b.id,titulo:b.titulo,periodo:b.periodo}));
  const a=f.agregado_verificado;
  const agregadoValido=publicable && f.tipo==='encuesta' && a?.estado_verificacion==='verificado' && a.url && a.hash_csv && a.cuestionario_url && a.tecnico_url && a.ponderacion && a.denominador && a.filtros && a.consultado_el && Number.isInteger(a.base_sin_ponderar) && a.base_sin_ponderar>=50 && a.pregunta && Number.isFinite(a.valor) && a.valor>=0 && a.valor<=100 && f.observaciones.length===1 && f.observaciones[0].valor===a.valor && f.observaciones[0].periodo===a.periodo;
  const actuales = publicable ? (f.tipo==='serie oficial' ? f.observaciones.filter(o => o.periodo === '2025') : agregadoValido ? f.observaciones : []) : [];
  const agregado_verificado=agregadoValido ? a : null;
  const h = publicable ? f.historico : null;
  const historicoValido = h && h.estado_verificacion === 'verificado' && h.hash_actual === f.hash_origen &&
    h.ambito === f.ambito && h.calificacion === 'INFRACC. PENALES' && h.hash_csv && h.url && h.metodo && h.cobertura && h.limitacion && h.consultado_el &&
    h.filas?.length > 0 && new Set(h.filas.map(p=>p.periodo)).size === h.filas.length &&
    h.filas.every(p=> /^(2021|2022|2023|2024)$/.test(p.periodo) && p.unidad === h.unidad &&
      p.unidad === actuales[0]?.unidad && [p.valor,p.penales,p.administrativas_resto,p.total].every(v=>Number.isInteger(v) && v>=0) &&
      p.valor === p.penales && p.penales+p.administrativas_resto === p.total && p.fuente_url === h.url && p.tabla === h.tabla && p.localizador && p.informe_url && p.informe_localizador && p.edicion && p.consultado_el) ? h : null;
  const diasHistorico = h ? Math.max(0, Math.floor((+ahora-Date.parse(h.consultado_el))/86400000)) : 0;
  const historico = historicoValido ? {...h,antiguedad_revision_dias:diasHistorico,revision_pendiente:diasHistorico>h.cadencia_dias} : null;
  const revision_historica = publicable && !historico && (!!h || f.revision_historica === true);
  const observaciones = [...actuales, ...(historico?.filas ?? []).map(p=>({periodo:p.periodo,valor:p.valor,unidad:p.unidad}))].sort((a,b)=>b.periodo.localeCompare(a.periodo));
  const avisoHistorico = historico ? ' ' + h.limitacion + (historico.revision_pendiente ? ' Comprobación del archivo histórico atrasada; consulta su fecha.' : '') + (h.estado_suministro === 'fallo' ? ' Archivo histórico no disponible; se conserva el último corte válido.' : h.estado_suministro === 'revision' ? ' El archivo histórico ha cambiado y requiere revisión; se conserva el último corte válido.' : '') : revision_historica ? ' Histórico pendiente de revisión; no hay cifra histórica publicable.' : '';
  const citaHistorico = historico ? ` Histórico: tabla ${h.tabla}, ${h.ambito}, ${h.calificacion}; archivo ${h.url}. ${h.metodo} ` + h.filas.map(p=>`${p.periodo}: ${p.valor} ${p.unidad} penales; ${p.administrativas_resto} administrativas/resto; ${p.total} total.`).join(' ') + ' Contrastes: ' + [...new Set(h.filas.map(p=>`${p.informe_localizador} (${p.informe_url})`))].join('; ') + ` Corte actual: ${h.informe_actual_localizador} (${h.informe_actual_url}). ${h.cobertura}` : '';
  const d = publicable ? f.desglose_calificacion : null;
  const o = observaciones.find(o => o.periodo === d?.periodo);
  const desglose_calificacion = d && o && d.ambito === f.ambito && d.unidad === o.unidad &&
    [d.penales,d.administrativas_resto,d.total].every(v => Number.isInteger(v) && v >= 0) &&
    d.penales === o.valor && d.penales + d.administrativas_resto === d.total && d.localizador && d.limitacion ? d : null;
  const citaDesglose = desglose_calificacion ? ` Desglose ${d.ambito} (${d.periodo}), ${d.unidad}: ${d.penales} penales + ${d.administrativas_resto} administrativas/resto de incidentes = ${d.total} total. Localizador: ${d.localizador}. ${d.limitacion}` : '';
  const m = publicable ? f.territorios : null;
  const territorios = m && f.id === 'interior-hechos' && m.hash_csv === f.hash_origen && m.periodo === '2025' && m.unidad === 'hechos conocidos' && m.calificacion === 'INFRACC. PENALES' && m.informe_url && m.informe_localizador && m.contrastado_el && m.localizador && m.cobertura && m.limitacion && observaciones.some(o=>o.periodo===m.periodo && o.unidad===m.unidad) &&
    m.filas?.length === 19 && new Set(m.filas.map(r=>r.codigo)).size === 19 &&
    m.filas.every(r=> /^(0[1-9]|1[0-9])$/.test(r.codigo) && (r.codigo === '09' ? r.valor === null && r.estado === 'en revisión' : Number.isInteger(r.valor) && r.valor >= 0 && r.estado === 'verificado')) ? m : null;
  const revision_territorial = publicable && !territorios && (!!m || f.revision_territorial === true);
  const limiteTerritorial = territorios ? ' ' + m.limitacion : revision_territorial ? ' Mapa pendiente de revisión: el corte territorial ya no coincide con los archivos contrastados. No hay cifra territorial publicable.' : '';
  const citaTerritorial = territorios ? ` Mapa de hechos penales (${m.periodo}): ${m.filas.map(r=>r.nombre + ': ' + (r.valor === null ? 'dato en revisión' : r.valor + ' ' + m.unidad)).join('; ')}. ${m.localizador}. Contraste: ${m.informe_localizador} (${m.informe_url}). ${m.cobertura} ${m.limitacion}` : '';
  const etiqueta = /no probabilístic/.test(f.metodo) ? 'Encuesta no probabilística' : etiquetas[f.tipo];
  const limiteHistorico = avisoHistorico && !f.limitacion.includes(avisoHistorico.trim()) ? avisoHistorico : '';
  const limitacion = f.limitacion + limiteHistorico + (limiteTerritorial && !f.limitacion.includes(limiteTerritorial.trim()) ? limiteTerritorial : '');
  const aviso = etiqueta + '. ' + (f.estado_suministro === 'fallo' ? 'Fuente no disponible: se conserva la última edición válida. ' : '') + (f.estado_suministro === 'revision' ? 'Nueva edición pendiente de revisión; se conserva la última edición válida. ' : '') + limitacion + (!observaciones.length && !resultados_verificados.length ? ' No hay cifra publicable en esta ficha.' : '');
  const enlace = 'https://comovaespana.es/lgtbi/' + f.id + '/';
  const antiguedad_revision_dias = Math.max(0, Math.floor((+ahora - Date.parse(f.consultado_el))/86400000));
  return {...f, version, etiqueta, agregado_verificado, resultados_verificados, resultados_disponibles, observaciones, historico, revision_historica, desglose_calificacion, territorios, revision_territorial, limitacion, revisiones: publicable ? (f.revisiones ?? []) : [], aviso, enlace, antiguedad_revision_dias,
    revision_pendiente: antiguedad_revision_dias > f.cadencia_dias,
    texto: observaciones.map(o => o.valor + ' ' + o.unidad + ' (' + o.periodo + ')').join('; ') || (resultados_verificados.length ? `${resultados_verificados.length} bloques de resultados verificados; consulta una pregunta o su tabla.` : 'No hay cifra publicable'),
    como_citar: f.nombre + '. ' + actuales.map(o => o.valor + ' ' + o.unidad + ' (' + o.periodo + ').').join(' ') + ' Localizador: ' + f.localizador + '. Fuente: ' + f.editor + ' (' + f.url + '). ' + aviso + (agregado_verificado ? ` Base: ${a.base_sin_ponderar} respuestas sin ponderar. ${f.metodo} ${a.denominador} ${a.ponderacion}. Agregado: ${a.url}.` : '') + citaDesglose + citaTerritorial + citaHistorico};
}
export function seleccionar(doc, {consulta='',tipo,estado,id,periodo,pregunta}={}) {
  const palabras = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const consultaTokens = palabras(consulta).filter(w => !['lgtbi','lgbti','lgbt','fuentes','de','del','la','el','en','y'].includes(w));
  return doc.fuentes.filter(f => {
    if ((id && f.id !== id) || (tipo && f.tipo !== tipo) || (estado && f.estado_verificacion !== estado)) return false;
    const tokens = new Set(palabras([f.id, f.nombre, f.editor, f.tipo, f.ambito, f.edicion, f.estudio_matriz, f.localizador, f.metodo, f.poblacion_denominador, f.limitacion, f.licencia, f.alcance, ...(f.resultados_verificados ?? []).flatMap(b=>[b.id,b.titulo,b.periodo]), ...(f.observaciones ?? []).map(p=>p.periodo), ...(f.historico?.filas ?? []).map(p=>p.periodo), ...(f.territorios?.filas ?? []).map(r=>r.nombre)].join(' ')));
    return consultaTokens.every(w => tokens.has(w));
  }).map(f => ficha(f,doc.version)).map(f => {
    if (pregunta || (periodo && f.resultados_verificados.length)) {
      const bloques=f.resultados_verificados.filter(b=>(!periodo || b.periodo===periodo) && (!pregunta || b.id.toLowerCase()===pregunta.toLowerCase()));
      const observaciones= pregunta ? bloques.flatMap(observacionesResultado) : [];
      const aviso=f.aviso+(bloques.length ? ' Cada pregunta tiene su base; no sumar ni mezclar porcentajes.' : ' No hay cifra publicable para la pregunta o periodo solicitado; no se sustituye por otro ni por cero.');
      const texto=bloques.length ? bloques.map(b=>`${b.id}: ${b.titulo} (${b.periodo}). ${b.limitacion}`).join(' ') : 'No hay cifra publicable';
      return {...f,resultados_verificados:bloques,resultados_disponibles:bloques.map(b=>({id:b.id,titulo:b.titulo,periodo:b.periodo})),observaciones,agregado_verificado:null,historico:null,territorios:null,desglose_calificacion:null,revisiones:[],periodo_solicitado:periodo,pregunta_solicitada:pregunta,texto,aviso,como_citar:bloques.map(b=>b.como_citar).join(' ')+' '+aviso};
    }
    if (!periodo) return f;
    const observaciones = f.observaciones.filter(p=>p.periodo === periodo);
    const filas = f.historico?.filas.filter(p=>p.periodo === periodo) ?? [];
    const aviso = f.aviso + (observaciones.length && f.agregado_verificado ? ` Base: ${f.agregado_verificado.base_sin_ponderar} respuestas sin ponderar. ${f.metodo} ${f.agregado_verificado.denominador}` : '') + (!observaciones.length ? ` No hay cifra publicable para ${periodo}; no se sustituye por otro año ni por cero.` : '');
    const texto = observaciones.map(p=>`${p.valor} ${p.unidad} (${p.periodo})${f.tipo==='serie oficial' ? ', calificación penal' : ''}`).join('; ') || 'No hay cifra publicable';
    const origen = filas.length ? filas.map(p=>`${p.localizador}. ${p.edicion}. ${p.fuente_url}. Contraste: ${p.informe_localizador} (${p.informe_url}).`).join(' ') : `${f.localizador}. ${f.url}`;
    return {...f, observaciones, agregado_verificado:observaciones.length ? f.agregado_verificado : null, historico:filas.length ? {...f.historico,filas} : null, revisiones:[],
      desglose_calificacion:f.desglose_calificacion?.periodo === periodo ? f.desglose_calificacion : null,
      territorios:f.territorios?.periodo === periodo ? f.territorios : null,
      periodo_solicitado:periodo, aviso,texto,como_citar:`${f.nombre}. ${texto}. ${origen}. ${aviso}`};
  });
}
