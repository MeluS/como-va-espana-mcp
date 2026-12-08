// Contexto histórico del último dato: «el más alto desde…», «el más bajo en un mes de noviembre desde…» o «máximo de la
// serie». Lo usan la ficha del indicador, los avisos, el boletín y el MCP (`contexto_historico`); los posts de X lo
// calculan igual en Python (ingest/ia/contexto_historico.py) y web/worker/pruebas/contexto.mjs comprueba que las dos
// versiones dan lo mismo con todas las series.
//
// Reglas:
// - Solo se compara con lo comparable: si la serie se parte por un cambio de definición (rupturas.ts), solo cuenta
//   desde la ruptura. Los años que se ponen por delante de la serie actual (`con-historia`) cuentan solo si no hay
//   una ruptura entre medias, que es lo que dice rupturas.ts.
// - Dos cifras que se escriben igual en la web (con los decimales del indicador) son iguales.
// - Solo se dice si es noticia: el periodo con el que se compara tiene que quedar a 2 años o más (3 en los anuales) y,
//   para «de toda la serie», la serie tiene que tener 5 años o más.
// - Si no hay récord en toda la serie y el indicador tiene estacionalidad (la mitad o más del cambio de un mes a otro
//   se explica por el mes del año), se compara con el mismo mes o trimestre de otros años, a 5 años o más.
// - Nunca dice por qué: solo qué puesto ocupa la cifra.
import { esEstimacionAlquiler, periodOf, tNum, type Point } from './format';
import { valueText, type Citable } from './reuse';
import { tieneMarcaMetodologica } from './metodologia-eurostat';
import { RUPTURAS, rupturaITF } from './rupturas';

export type ContextoHistorico = {
  /** «maximo» o «minimo». */
  tipo: 'maximo' | 'minimo';
  /** Contra qué se compara: toda la serie, o solo el mismo mes o trimestre de otros años. */
  ambito: 'serie' | 'mes' | 'trimestre';
  /** No hay ningún dato comparable igual o más extremo: es el récord de toda la serie comparable. */
  toda_la_serie: boolean;
  /** El último periodo con un dato igual o más extremo (o el primero de la serie comparable, si es récord). */
  desde: string;
  /** El dato de ese periodo, cuando lo hay. */
  referencia: Point | null;
  /** El dato de referencia es igual (como se escribe en la web) al de ahora. */
  iguala: boolean;
  /** Años entre ese periodo y el último dato. */
  anos: number;
  /** La serie comparable empieza en una ruptura (cambio de definición). */
  ruptura: string | null;
  /** Para una etiqueta: «Máximo desde marzo de 2008». */
  corto: string;
  /** Para un texto: «Es el dato más alto desde marzo de 2008, cuando fue del 10,4 %.» */
  texto: string;
};

export type IndicadorContexto = Citable & { frequency?: string };

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const TRIM = ['primer', 'segundo', 'tercer', 'cuarto'];
export const MIN_SERIE = 5;
export const MIN_ESTACIONAL = 5;
const minAnos = (f?: string) => (f === 'anual' ? 3 : 2);
const EPS = 1e-9;

/** Los puntos que se pueden comparar con el último: desde la ruptura de serie, si la hay. */
export function comparables(id: string, pts: Point[]): Point[] {
  const ok = pts.filter((p) => typeof p.v === 'number' && Number.isFinite(p.v));
  const r = RUPTURAS[id];
  return r ? ok.filter((p) => tNum(p.t) >= r.t - EPS) : ok;
}

/** El mes («11») o el trimestre («Q3») de un periodo mensual o trimestral. */
const subperiodo = (t: string) => t.slice(5);

/** Si la mitad o más del cambio de un periodo al siguiente se explica por el mes (o trimestre) del año, en los últimos diez años. */
export function estacional(pts: Point[], frecuencia?: string): boolean {
  if (frecuencia !== 'mensual' && frecuencia !== 'trimestral') return false;
  const paso = frecuencia === 'mensual' ? 1 / 12 : 1 / 4;
  const fin = tNum(pts[pts.length - 1].t);
  const tramo = pts.filter((p) => tNum(p.t) > fin - 10 - EPS);
  const grupos = new Map<string, number[]>();
  const todos: number[] = [];
  for (let k = 1; k < tramo.length; k++) {
    if (Math.abs(tNum(tramo[k].t) - tNum(tramo[k - 1].t) - paso) > 0.01) continue;
    const d = tramo[k].v - tramo[k - 1].v;
    const g = subperiodo(tramo[k].t);
    if (!grupos.has(g)) grupos.set(g, []);
    grupos.get(g)!.push(d);
    todos.push(d);
  }
  const n = frecuencia === 'mensual' ? 12 : 4;
  if (grupos.size < n || [...grupos.values()].some((g) => g.length < 3)) return false;
  const media = todos.reduce((a, b) => a + b, 0) / todos.length;
  const total = todos.reduce((a, d) => a + (d - media) ** 2, 0);
  if (total <= EPS) return false;
  let entre = 0;
  for (const g of grupos.values()) { const m = g.reduce((a, b) => a + b, 0) / g.length; entre += g.length * (m - media) ** 2; }
  return entre / total >= 0.5;
}

type Hallazgo = { tipo: 'maximo' | 'minimo'; toda: boolean; ref: Point | null; desde: string; anos: number; iguala: boolean };

/** Busca hacia atrás el último dato igual o más extremo que el último. */
function buscar(serie: Point[], tol: number, minGap: number, minSerie: number): Hallazgo | null {
  if (serie.length < 2) return null;
  const last = serie[serie.length - 1];
  const fin = tNum(last.t);
  const anteriores = serie.slice(0, -1);
  const mayores = anteriores.some(p => p.v > last.v + tol);
  const menores = anteriores.some(p => p.v < last.v - tol);
  if (!mayores && !menores) return null;
  const anosSerie = fin - tNum(serie[0].t);
  if ((!mayores || !menores) && anosSerie + EPS >= minSerie) {
    const ref = anteriores.filter(p => Math.abs(p.v - last.v) <= tol).at(-1) ?? null;
    return { tipo: mayores ? 'minimo' : 'maximo', toda: true, ref, desde: serie[0].t, anos: anosSerie, iguala: !!ref };
  }
  for (const tipo of ['maximo', 'minimo'] as const) {
    const alcanza = (v: number) => (tipo === 'maximo' ? v >= last.v - tol : v <= last.v + tol);
    // Los periodos seguidos con la misma cifra (el salario mínimo de todo un año, un tipo de interés que no se mueve)
    // son el mismo dato: se salta ese tramo y se compara con lo de antes.
    let k = serie.length - 2;
    while (k >= 0 && Math.abs(serie[k].v - last.v) <= tol) k--;
    let ref: Point | null = null;
    for (; k >= 0; k--) if (alcanza(serie[k].v)) { ref = serie[k]; break; }
    if (!ref) {
      const anos = fin - tNum(serie[0].t);
      if (anos + EPS >= minSerie) return { tipo, toda: true, ref: null, desde: serie[0].t, anos, iguala: false };
      continue;
    }
    const anos = fin - tNum(ref.t);
    if (anos + EPS >= minGap) return { tipo, toda: false, ref, desde: ref.t, anos, iguala: Math.abs(ref.v - last.v) <= tol };
  }
  return null;
}

/** El contexto histórico del último dato de la serie, o null si no es noticia. */
export function contextoHistorico(ind: IndicadorContexto, puntos: Point[]): ContextoHistorico | null {
  // Los meses de observación de las viviendas turísticas cambian en 2024.
  if (ind.id === 'viviendas-turisticas' || ind.id === 'viviendas-turisticas-pct') return null;
  const serie = comparables(ind.id, puntos);
  if (serie.length < 3 || serie.some(tieneMarcaMetodologica)) return null;
  const tol = 0.5 * 10 ** -(ind.decimals ?? 1) + EPS;
  const f = ind.frequency;
  let ambito: ContextoHistorico['ambito'] = 'serie';
  let h = buscar(serie, tol, minAnos(f), MIN_SERIE);
  if (!h && ind.moment !== 'inicio' && estacional(serie, f)) {
    const last = serie[serie.length - 1];
    const mismo = serie.filter((p) => subperiodo(p.t) === subperiodo(last.t));
    h = buscar(mismo, tol, MIN_ESTACIONAL, MIN_ESTACIONAL);
    ambito = f === 'mensual' ? 'mes' : 'trimestre';
  }
  if (!h) return null;
  const r = RUPTURAS[ind.id];
  const ruptura = r && h.toda && tNum(serie[0].t) >= r.t - EPS ? r.when : null;
  const alto = h.tipo === 'maximo';
  const palabra = alto ? 'Máximo' : 'Mínimo';
  const extremo = alto ? 'más alto' : 'más bajo';
  const last = serie[serie.length - 1];
  // En el mismo mes o trimestre basta con el año: «desde 2007».
  const per = (t: string) => (ambito === 'serie' ? periodOf(ind, t) : t.slice(0, 4));
  // «desde 2019», «desde marzo de 2024», «desde el primer trimestre de 2017», «desde el 1 de enero de 2002».
  const conEl = (t: string) => (/^\d/.test(per(t)) && per(t).length > 4 || /trimestre|semestre/.test(per(t)) ? `el ${per(t)}` : per(t));
  const empieza = (t: string) => (/^\d/.test(per(t)) && per(t).length > 4 ? `el ${per(t)}` : `en ${conEl(t)}`);
  const valor = (v: number) => valueText(ind, v).replace(/\.+$/, '');
  const de = ambito === 'mes' ? ` en un mes de ${MESES[Number(last.t.slice(5, 7)) - 1]}` : ambito === 'trimestre' ? ` en un ${TRIM[Number(last.t[6]) - 1]} trimestre` : '';
  let corto: string;
  let texto: string;
  if (h.toda && ruptura) {
    corto = `${palabra}${de} desde ${h.desde.slice(0, 4)} (con la definición actual)`;
    texto = `Es el dato ${extremo}${de} desde ${conEl(h.desde)}, cuando empieza la serie con la definición actual: los datos de antes no se comparan sin más.`;
    if (rupturaITF(ind.id)) {
      corto = `${palabra} desde ${h.desde} (tramo comparable)`;
      texto = `Es el dato ${extremo} desde ${h.desde}, inicio del tramo comparable según la OCDE.`;
    }
  } else if (h.toda) {
    corto = `${palabra}${de} de toda la serie (desde ${h.desde.slice(0, 4)})`;
    texto = `Es el dato ${extremo}${de} de toda la serie, que empieza ${empieza(h.desde)}.`;
  } else {
    corto = `${palabra}${de} desde ${conEl(h.desde)}`;
    texto = `Es el dato ${extremo}${de} desde ${conEl(h.desde)}, cuando ${h.iguala ? 'también' : ''} fue de ${valor(h.ref!.v)}.`.replace('cuando  fue', 'cuando fue');
  }
  if (h.toda && h.iguala && h.ref) {
    corto += ` · compartido con ${per(h.ref.t)}`;
    texto += ` En ${per(h.ref.t)} se registró la misma cifra.`;
  }
  return { tipo: h.tipo, ambito, toda_la_serie: h.toda, desde: h.desde, referencia: h.ref, iguala: h.iguala, anos: Math.round(h.anos * 10) / 10, ruptura, corto, texto };
}

/** El contexto con el último dato de la serie de un indicador del catálogo. */
export function contextoDe(ind: IndicadorContexto, puntos: Point[]): ContextoHistorico | null {
  if (esEstimacionAlquiler(ind.id)) return null;
  try { return contextoHistorico(ind, puntos); } catch { return null; }
}
