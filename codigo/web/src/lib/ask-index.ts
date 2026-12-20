// Lo que necesita el buscador para entender una pregunta: los indicadores en corto y los nombres de lugar.
// Lo usan /preguntas.json (el buscador de la web) y los ficheros de apoyo del servidor MCP (lib/mcp-data.ts).
import { loadCatalog, HIDDEN, PROVINCIAS } from './data';
import { CCAA, territoryHref, territories } from './territories';
import { loadMunicipios } from './municipios-data';
import { hasPage, slugOf } from './municipios';
import { countryList } from './compare';
import { balancePresidents, shortName } from './balance';
import { fuenteDelLugar } from './serie-origen';
import { slugProvincia, slugComunidad, CCAA_SIN_INFORME } from './informe-slugs';
import { CCAA_PROV } from './territories';
import { RANKINGS, rankingHref } from './clasificaciones';
import type { AskIndex, AskInd } from './preguntas';

// Indicadores que ya son una variación anual: su valor dice cuánto sube o baja, no hay que comparar dos fechas.
const VAR = new Set(['precio-vivienda', 'precio-alquiler', 'pib-variacion-anual', 'comercio-minorista', 'pib-consumo-hogares', 'pib-consumo-publico', 'pib-inversion', 'pib-exportaciones', 'pib-importaciones', 'productividad-hora-variacion', 'produccion-industrial', 'pib-crecimiento-territorios']);
export const isVar = (id: string) => VAR.has(id) || id.startsWith('vab-') || id.startsWith('empleo-contabilidad-') || id.startsWith('horas-contabilidad-') || id.startsWith('produccion-industrial-') || id.startsWith('precios-industriales-') || id.startsWith('precios-exportacion-') || id.startsWith('precios-importacion-') || id.startsWith('produccion-construccion-') || id.startsWith('precios-servicios-') || id.startsWith('ventas-comercio-') || id.startsWith('ventas-servicios-') || id.startsWith('cifra-negocios-industria-') || id === 'empleo-comercio-minorista' || id.startsWith('asalariados-contabilidad-') || id.startsWith('pib-demanda-') || id.startsWith('pib-consumo-') || id.startsWith('pib-formacion-') || id.startsWith('pib-inversion-') || id.startsWith('pib-exportaciones-') || id.startsWith('pib-importaciones-') || id.startsWith('pib-gasto-') || id.startsWith('remuneracion-contabilidad-') || id.startsWith('sueldos-contabilidad-') || id.startsWith('cotizaciones-contabilidad-') || id.startsWith('excedente-contabilidad-') || id.startsWith('impuestos-contabilidad-') || id.startsWith('productividad-contabilidad-') || id === 'coste-laboral-unitario' || id.endsWith('-variacion') && (id.startsWith('renta-') || id.startsWith('ahorro-') || id.startsWith('valor-anadido-empresas') || id.startsWith('excedente-empresas')) || id.startsWith('ipc-') || id.startsWith('cesta-') || id.startsWith('precio-trabajo-');

let cache: AskIndex | null = null;
export function askIndex(): AskIndex {
  if (cache) return cache;
  const cat = loadCatalog();
  const ind: AskIndex['ind'] = {};
  const fuentesTerritoriales: NonNullable<AskIndex['fuentesTerritoriales']> = {};
  const cortesTerritoriales: NonNullable<AskIndex['cortesTerritoriales']> = {};
  for (const i of cat) {
    const row: AskInd = [i.name, i.unit, i.decimals ?? 1, (i.has_ccaa ? 1 : 0) | (i.has_prov ? 2 : 0) | (i.has_muni ? 4 : 0), isVar(i.id) ? 'v' : 'n', i.delta ?? (i.unit.startsWith('%') ? 'pp' : 'pct'), i.source, i.better ?? 'neutral'];
    if (i.moment) row.push(i.moment === 'curso' ? 2 : 1);
    ind[i.id] = row;
    for (const nivel of ['ccaa', 'prov', 'muni'] as const) {
      const ref = i.series_regions?.[nivel];
      const fuente = fuenteDelLugar(i, nivel);
      if (ref?.latest_scope) (cortesTerritoriales[i.id] ??= {})[nivel] = ref.latest_scope;
      if (fuente !== i.source) (fuentesTerritoriales[i.id] ??= {})[nivel] = fuente;
    }
  }
  const provCcaa = new Map(territories().filter((t) => t.level === 'ccaa').flatMap((t) => t.provs.map((p) => [p, t.code] as const)));
  const mu = loadMunicipios();
  return (cache = {
    ind, fuentesTerritoriales, cortesTerritoriales,
    ccaa: Object.entries(CCAA).map(([code, name]) => [code, name, territoryHref('ccaa', code)!]),
    prov: Object.entries(PROVINCIAS).map(([code, name]) => [code, name, territoryHref('prov', code)!, provCcaa.get(code) ?? '']),
    muni: mu.rows.slice().sort((a, b) => (b[2] ?? 0) - (a[2] ?? 0)).map((r) => [r[0], r[1], !hasPage(r) ? 0 : mu.meta.dup.includes(slugOf(r[1])) ? 2 : 1]),
    seriesPaises: cat.filter(i => i.has_paises).map(i => i.id),
    pais: countryList(cat).map((c) => [c.name, c.href]),
    pres: HIDDEN.has('balance') ? [] : balancePresidents().map((p) => [shortName(p.key), `/balance/${p.key}/`, `¿Qué España ${p.end ? 'dejó' : 'deja'} ${shortName(p.key)}?`]),
    // Informe «Cómo va <lugar>» de cada comunidad y provincia (el de un municipio va en la dirección de su ficha).
    // Las provincias que son toda su comunidad tienen el informe de la comunidad.
    rk: Object.fromEntries(RANKINGS.map((r) => [r.m.id, [rankingHref(r), r.h1]])),
    cv: Object.fromEntries([
      ...Object.keys(CCAA).filter((c) => !CCAA_SIN_INFORME.has(c)).map((c) => [`c${c}`, slugComunidad(c)]),
      ...Object.entries(CCAA_PROV).flatMap(([c, provs]) => provs.map((pv) => [`p${pv}`, provs.length > 1 ? slugProvincia(pv) : slugComunidad(c)])),
    ]),
  });
}
