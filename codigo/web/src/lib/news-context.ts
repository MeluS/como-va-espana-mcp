import { loadCatalog, loadSeries } from './data';
import { marcaUltimo } from './serie-origen';
import { fmtValue, periodOf } from './format';
// Solo vínculos concretos presentes en ambos titulares. Nunca afirma que el dato
// confirme o desmienta la noticia; indica ámbito nacional y periodo propio.
const rules: [RegExp,string][] = [
  [/\b(alquiler|alquileres|arrendamiento)\b/i,'alquiler-esfuerzo'],
  [/\b(ipc|inflación|inflacion|precios de consumo)\b/i,'ipc-general'],
  [/\b(tasa de paro|paro registrado|desempleo|paro (sube|baja|cae|aumenta|desciende))\b/i,'tasa-paro'],
  [/\b(euríbor|euribor)\b/i,'euribor-12m'],
  [/\b(pib|producto interior bruto)\b/i,'pib-variacion-anual'],
  [/\b(precio de la vivienda|precios de la vivienda)\b/i,'precio-vivienda'],
];
export function newsContext(titles: string[]) {
  const catalog=loadCatalog();
  return rules.filter(([pattern])=>titles.length>=2&&titles.every(t=>pattern.test(t))).flatMap(([,id])=>{
    const indicator=catalog.find(i=>i.id===id&&!i.sin_difusion); if(!indicator)return [];
    const series=loadSeries(id); const point=series.points.at(-1); if(!point)return [];
    return [{id,estado:marcaUltimo(indicator,series),nombre:indicator.name,valor:point.v,unidad:indicator.unit,texto:fmtValue(point.v,indicator.unit,indicator.decimals),periodo:periodOf(indicator,point.t),fecha:point.t,fuente:indicator.source,fuente_url:indicator.source_url,enlace:`/indicador/${id}/`,ambito:'España',nota:'Contexto estadístico nacional; no verifica el titular.'}];
  }).slice(0,2);
}
