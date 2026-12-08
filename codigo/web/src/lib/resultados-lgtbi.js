// Tablas de encuesta: cada bloque conserva su propia pregunta, base y unidad.
export function resultadosEncuesta(f, publicable) {
  const e=f.evidencia_encuesta;
  const hash=s=>typeof s==='string' && /^[a-f0-9]{64}$/.test(s);
  const fecha=s=>typeof s==='string' && /^20\d{2}-\d{2}-\d{2}$/.test(s);
  if(!publicable || f.tipo!=='encuesta' || !e?.url || !e.cuestionario_url || !e.tecnico_url || !e.ponderacion || !e.transformacion || !fecha(e.consultado_el) || !['hash_origen','hash_cuestionario','hash_tecnico','hash_csv'].every(k=>hash(e[k]))) return [];
  const bloques=f.resultados_verificados ?? [];
  if(!Array.isArray(bloques) || new Set(bloques.map(x=>x.id)).size!==bloques.length) return [];
  return bloques.filter(b=>b.estado_verificacion==='verificado' && b.id && b.titulo && b.pregunta && b.localizador && b.cuestionario_localizador && b.referencia_temporal && b.denominador && b.limitacion && b.explicacion && /^20\d{2}$/.test(b.periodo) && fecha(b.consultado_el) && Number.isInteger(b.pagina_pdf) && b.pagina_pdf>0 &&
    ((b.unidad==='%' && b.escala_maxima===100) || (b.unidad==='puntos de 0 a 10' && b.escala_maxima===10)) &&
    Array.isArray(b.columnas) && b.columnas.length>0 && new Set(b.columnas).size===b.columnas.length && b.columnas.every(c=>typeof c==='string' && c.length>0) && Number.isInteger(b.columna_grafica) && b.columna_grafica>=0 && b.columna_grafica<b.columnas.length &&
    Array.isArray(b.filas) && b.filas.length>0 && new Set(b.filas.map(x=>x.id)).size===b.filas.length && b.filas.every(x=>x.id && x.nombre && Number.isInteger(x.base) && x.base>=50 && Array.isArray(x.valores) && x.valores.length===b.columnas.length && x.valores.some(v=>v!==null) && x.valores.every(v=>v===null || (typeof v==='number' && Number.isFinite(v) && v>=0 && v<=b.escala_maxima))))
    .map(b=>({...b,fuente_url:e.url,como_citar:`${f.editor}. ${f.nombre}. ${b.localizador}. Campo: ${f.edicion}. ${b.pregunta} Unidad: ${b.unidad}. ${b.referencia_temporal}. Base: ${b.denominador} N por fila: ${b.filas.map(x=>x.nombre+': '+x.base).join('; ')}. ${e.ponderacion} ${b.limitacion} ${f.limitacion} Fuente: ${e.url}. ${f.licencia}`}));
}
export function observacionesResultado(b) {
  return b.filas.flatMap(row=>row.valores.flatMap((valor,i)=>valor===null ? [] : [{periodo:b.periodo,valor,unidad:b.unidad,pregunta:b.id,fila:row.nombre,categoria:b.columnas[i],base:row.base}]));
}
export function csvResultados(fuentes) {
  const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
  const rows=[['fuente_id','pregunta','fila','categoria','valor','unidad','base_n','periodo','referencia_temporal','denominador','limitacion','fuente_url','localizador','como_citar']];
  for(const f of fuentes) for(const b of f.resultados_verificados??[]) for(const row of b.filas) row.valores.forEach((v,i)=>rows.push([f.id,b.id,row.nombre,b.columnas[i],v,b.unidad,row.base,b.periodo,b.referencia_temporal,b.denominador,b.limitacion+' '+f.limitacion,b.fuente_url,b.localizador,b.como_citar]));
  return '\ufeff'+rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
}
