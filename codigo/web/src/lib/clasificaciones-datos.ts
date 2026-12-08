// Las clasificaciones de municipios (/clasificacion/) en ficheros, para el servidor MCP y el buscador: la misma
// lista y las mismas cifras que la página, con el mismo orden (de mayor a menor; a igual cifra, por nombre).
import { fmtNumber } from './format';
import { valueOf, capText, type MuniRow } from './municipios';
import { loadMunicipios } from './municipios-data';
import { RANKINGS } from './clasificaciones';

/** Como en la página: la tabla completa es la de los municipios de más de 20.000 habitantes. */
export const GRANDES_DESDE = 20000;
const EXTREMOS = 25;

/** Qué clasificaciones hay: el identificador del indicador y el título de su página. */
export const clasificacionesMunicipios = () => Object.fromEntries(RANKINGS.map((rk) => [rk.m.id, rk.h1]));

export function clasificacionMunicipios(id: string) {
  const rk = RANKINGS.find((r) => r.m.id === id);
  if (!rk) return null;
  const { m } = rk;
  const { rows, meta } = loadMunicipios();
  // El paro se ordena por parados por cada 100 habitantes (cálculo propio), no por el número de parados.
  const esParo = m.k === 'paro';
  const dec = esParo ? 1 : m.dec;
  const texto = (v: number) => `${fmtNumber(v, dec)}${esParo ? ' parados por cada 100 habitantes' : m.suffix}${esParo ? '' : capText(meta, m.id, v)}`;
  const provOf = (r: MuniRow) => meta.prov[r[0].slice(0, 2)]?.[0] ?? '';
  const todos = rows.map((r) => ({ r, v: valueOf(r, m) })).filter((x): x is { r: MuniRow; v: number } => x.v != null).sort((a, b) => b.v - a.v || a.r[1].localeCompare(b.r[1], 'es'));
  const fila = (x: { r: MuniRow; v: number }) => [x.r[0], x.r[1], provOf(x.r), x.v, texto(x.v)];
  const es = esParo ? meta.es.paro : meta.es[m.k];
  return {
    id: m.id, slug: rk.slug, titulo: rk.h1, nombre: esParo ? 'Paro registrado por cada 100 habitantes' : m.name, ...(esParo ? { unidad: 'parados por cada 100 habitantes' } : {}), que: rk.what, ...(rk.note ? { nota: rk.note } : {}),
    t: meta.tr?.[m.k] ?? '', periodo: meta.t[m.k] ?? '', ...(meta.st?.[m.k] ? { estado: meta.st[m.k] } : {}),
    ...(es != null && m.k !== 'pob' ? { es, es_texto: texto(es) } : {}),
    umbral: GRANDES_DESDE, total: todos.length,
    grandes: todos.filter((x) => (x.r[2] ?? 0) >= GRANDES_DESDE).map(fila),
    primeros: todos.slice(0, EXTREMOS).map(fila), ultimos: todos.slice(-EXTREMOS).reverse().map(fila),
  };
}
