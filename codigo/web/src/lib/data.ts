import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { conBalance, type Ediciones } from './balance-interior';
import type { Point } from './format';
import { SECTIONS } from './sections';
import { loadPortada } from './titulares-data';
import { instanteCompilacion } from './instante';
import type { PortadaSummary } from './titular';

const DATA_DIR = path.resolve(process.env.DATA_DIR ?? '../data');
/** Verdadero cuando la web se genera con datos de prueba: se muestra un aviso. */
export const IS_DEMO = DATA_DIR.includes('fixtures');

/** Secciones con página propia que todavía no tienen datos: no se enlazan. */
export const HIDDEN = new Set<string>([
  ...(fs.existsSync(path.join(DATA_DIR, 'encuestas/encuestas.json')) ? [] : ['encuestas']),
  ...(fs.existsSync(path.join(DATA_DIR, 'balance/index.json')) ? [] : ['balance']),
]);

export type Indicator = {
  id: string;
  section: string;
  name: string;
  unit: string;
  decimals?: number;
  frequency?: string;
  cadencia_publicacion?: string;
  edicion_cohorte?: { periodo: string; publicada: string; url: string };
  /** El dato del trimestre es el de su primer día. */
  moment?: 'inicio' | 'curso';
  source: string;
  source_url?: string;
  better?: 'up' | 'down' | 'neutral';
  delta?: 'pp' | 'pct';
  description?: string;
  /** Teléfono o recurso de ayuda que va junto a la cifra (el 024 en el suicidio). */
  ayuda?: string;
  /** Dato delicado: fuera de la portada, el boletín y los posts automáticos. */
  sin_difusion?: true;
  /** Dato de un portal privado (Fotocasa, idealista): se reproduce con su permiso, sin licencia abierta. Son sus condiciones. */
  licencia_propia?: string;
  /** Fuente oficial con condiciones más estrictas que la CC BY 4.0 de la web (CNMC, Red Eléctrica): van en su lugar. */
  licencia_fuente?: { nombre: string; url: string; condiciones: string };
  has_eu?: boolean;
  has_ccaa?: boolean;
  has_prov?: boolean;
  has_muni?: boolean;
  has_paises?: boolean;
  has_cuencas?: boolean;
  /** Código de cada serie de origen del dato de España (ver lib/serie-origen.ts). */
  series?: import('./serie-origen').SeriesRef[];
  series_eu?: import('./serie-origen').SeriesRef[];
  series_regions?: Partial<Record<'ccaa' | 'prov' | 'muni', import('./serie-origen').SeriesRef>>;
  /** Quién marca cada dato como provisional o definitivo; null si la fuente no lo dice. */
  status_from?: 'INE' | 'Eurostat' | 'BCE' | null;
};
/** `estado`: los periodos que la fuente marca como provisionales, avance, estimados o previsión. */
export type Series = { revisiones?: { t: string; anterior: number; valor: number; fuente_anterior: string; fuente: string }[]; id: string; updated_at?: string; source_name?: string; points: Point[]; source_url?: string; estado?: Record<string, 'provisional' | 'avance' | 'estimado' | 'previsión' | 'definitivo'>; /** Margen de error al 95 % de cada periodo, en las unidades del dato (series que salen de una encuesta con cálculo propio). */ margen?: Record<string, number> };
export type Region = { code: string; name: string; points: Point[] };

// Una copia por proceso y por compilación. Solo ficheros de lectura que aparecen en muchas fichas.
const datosFijos = process.env.CVE_DATOS_ESTATICOS === '1' || process.env.CVE_WEB_PARALELA === '1';
const lecturasRepetidas = new Map<string, unknown>([
  'contratos/placsp.json', 'vivienda/zonas-tensionadas.json', 'vivienda/ecv-alquiler.json',
  'noticias/titulares.json', 'noticias/medios.json', 'calendario/calendario.json', 'calendario/ultimas.json',
].map(f => [f, undefined]));

function readJson<T>(file: string): T | null {
  const compartir = datosFijos && lecturasRepetidas.has(file);
  if (compartir && lecturasRepetidas.get(file) !== undefined) return lecturasRepetidas.get(file) as T;
  const p = path.join(DATA_DIR, file);
  if (!fs.existsSync(p)) return null;
  const valor = JSON.parse(fs.readFileSync(p, 'utf8')) as T;
  if (compartir) lecturasRepetidas.set(file, valor);
  return valor;
}

function clean(points: Point[] | undefined): Point[] {
  return (points ?? []).filter((p) => p && typeof p.v === 'number' && Number.isFinite(p.v));
}

let catalogCache: Indicator[] | null = null;

/** Indicadores del catálogo que tienen serie con datos. */
export function loadCatalog(): Indicator[] {
  if (catalogCache) return catalogCache;
  const raw = readJson<Indicator[] | { indicators: Indicator[] }>('catalog.json');
  const list = Array.isArray(raw) ? raw : (raw?.indicators ?? []);
  const known = new Set(SECTIONS.map((s) => s.slug));
  catalogCache = list.filter((i) => known.has(i.section) && loadSeries(i.id).points.length > 0);
  return catalogCache;
}

let balances: Ediciones | undefined;
function puntosConEdicion(id: string, codigo: string, pts: Point[]) {
  if (id !== 'criminalidad-infracciones' && id !== 'criminalidad-tasa') return pts;
  balances ??= readJson<Ediciones>('justicia/balances-criminalidad.json') ?? {};
  return conBalance(pts, balances, codigo, id === 'criminalidad-tasa');
}

// Solo durante la generación estática. Cada hilo lee una vez sus series.
// No conservar ficheros ausentes ni reutilizar resultados entre compilaciones.
const seriesLeidas = datosFijos ? new Map<string, Series>() : null;
function leerSerie(archivo: string) {
  const guardada = seriesLeidas?.get(archivo);
  if (guardada) return guardada;
  const serie = readJson<Series>(archivo);
  if (serie) seriesLeidas?.set(archivo, serie);
  return serie;
}
export function loadSeries(id: string): Series {
  const s = leerSerie(`series/${id}.json`);
  const points = puntosConEdicion(id,'00',clean(s?.points));
  const estado = id === 'criminalidad-infracciones'
    ? { ...s?.estado, ...Object.fromEntries(points.filter(p => p.s).map(p => [p.t,p.s!])) } : s?.estado;
  return { id, ...(s?.revisiones ? { revisiones: s.revisiones } : {}), updated_at: s?.updated_at, ...(s?.source_name ? { source_name: s.source_name } : {}), ...(s?.source_url ? { source_url: s.source_url } : {}), points, ...(estado ? { estado } : {}), ...(s?.margen ? { margen: s.margen } : {}) };
}

export function loadEu(id: string): Point[] {
  const serie = leerSerie(`series/${id}.eu.json`);
  const puntos = clean(serie?.points);
  if (id !== 'gasto-pensiones-pib') return puntos;
  return puntos.map(p => {
    const estado = serie?.estado?.[p.t];
    return estado && estado !== 'definitivo' ? { ...p, s: estado } : p;
  });
}

const regionCache = new Map<string, Region[]>();

/** Series por territorio. Se guardan en memoria: los ficheros de municipios pesan varios megas y se leen desde muchas páginas. */
export function loadRegions(id: string, level: 'ccaa' | 'prov' | 'muni' | 'cuencas' | 'paises' = 'ccaa'): Region[] {
  const key = `${id}.${level}`;
  const hit = regionCache.get(key);
  if (hit) return hit;
  const r = readJson<{ regions?: Region[]; countries?: Region[] }>(`series/${key}.json`);
  const out = (r?.regions ?? r?.countries ?? []).map((x) => ({ ...x, points: level === "ccaa" ? puntosConEdicion(id,x.code,clean(x.points)) : clean(x.points) })).filter((x) => x.points.length > 0);
  regionCache.set(key, out);
  return out;
}

/** Fecha de la última descarga entre todas las series, para el pie de página. */
let lastUpdateCache: string | null | undefined;
export function lastUpdate(): string | null {
  if (lastUpdateCache !== undefined) return lastUpdateCache;
  let max: string | null = null;
  for (const i of loadCatalog()) {
    const u = loadSeries(i.id).updated_at;
    if (u && (!max || u > max)) max = u;
  }
  return (lastUpdateCache = max);
}

/** Nombre corto y natural de una comunidad o provincia: "Rioja, La" pasa a "La Rioja". */
export function placeName(name: string): string {
  name = name.trim();
  const fixed: Record<string, string> = {
    'Asturias, Principado de': 'Asturias', 'Balears, Illes': 'Baleares', 'Madrid, Comunidad de': 'Madrid', 'Murcia, Región de': 'Murcia',
    'Navarra, Comunidad Foral de': 'Navarra', 'Comunitat Valenciana': 'Comunidad Valenciana', 'Castilla - La Mancha': 'Castilla-La Mancha',
    'Principado de Asturias': 'Asturias', 'Comunidad de Madrid': 'Madrid', 'Illes Balears': 'Baleares', 'Región de Murcia': 'Murcia', 'Comunidad Foral de Navarra': 'Navarra',
    'Alacant/Alicante': 'Alicante', 'Castelló de la Plana/Castellón de la Plana': 'Castellón de la Plana',
    'Valencia/València': 'Valencia', 'Alicante/Alacant': 'Alicante', 'Castellón/Castelló': 'Castellón', 'Araba/Álava': 'Álava',
  };
  if (fixed[name]) return fixed[name];
  const m = name.match(/^(.*), (El|La|Los|Las|A|O|Les|Els|L'|l'|la|el|les|els|las|los)$/);
  if (m) { const art = m[2][0].toUpperCase() + m[2].slice(1); return art.endsWith("'") ? art + m[1] : `${art} ${m[1]}`; }
  return name;
}

/** Provincia a partir de los dos primeros dígitos del código INE de un municipio. */
export const PROVINCIAS: Record<string, string> = {
  '01': 'Álava', '02': 'Albacete', '03': 'Alicante', '04': 'Almería', '05': 'Ávila', '06': 'Badajoz', '07': 'Baleares', '08': 'Barcelona', '09': 'Burgos', '10': 'Cáceres',
  '11': 'Cádiz', '12': 'Castellón', '13': 'Ciudad Real', '14': 'Córdoba', '15': 'A Coruña', '16': 'Cuenca', '17': 'Girona', '18': 'Granada', '19': 'Guadalajara', '20': 'Gipuzkoa',
  '21': 'Huelva', '22': 'Huesca', '23': 'Jaén', '24': 'León', '25': 'Lleida', '26': 'La Rioja', '27': 'Lugo', '28': 'Madrid', '29': 'Málaga', '30': 'Murcia',
  '31': 'Navarra', '32': 'Ourense', '33': 'Asturias', '34': 'Palencia', '35': 'Las Palmas', '36': 'Pontevedra', '37': 'Salamanca', '38': 'Santa Cruz de Tenerife', '39': 'Cantabria', '40': 'Segovia',
  '41': 'Sevilla', '42': 'Soria', '43': 'Tarragona', '44': 'Teruel', '45': 'Toledo', '46': 'Valencia', '47': 'Valladolid', '48': 'Bizkaia', '49': 'Zamora', '50': 'Zaragoza', '51': 'Ceuta', '52': 'Melilla',
};

// Contenido que no es una serie. Los tipos son deliberadamente abiertos: cada página lee lo que necesita.
/* eslint-disable @typescript-eslint/no-explicit-any */
export const loadGobierno = () => readJson<any>('gobierno/gobierno.json');
export const loadHistorico = () => readJson<any>('gobierno/historico.json');

/** Ejecución de las inversiones del Estado (IGAE), en miles de euros. La escribe ingest/scripts/infraestructuras.py. */
export type InfraPar = { credito: number; comprometido?: number; obligaciones: number; pagos?: number; ministerio?: string };
export type InfraPrograma = { credito: number; obligaciones: number; caps: Record<string, [number, number]> };
export type InfraAno = { ano: number; mes: number; url: string; provisional: boolean; cap6: { estado: InfraPar; transportes: InfraPar }; programas?: Record<string, InfraPrograma>; misma_fecha_ano_anterior?: { estado: InfraPar; transportes: InfraPar } };
export type InfraEjecucion = { updated_at: string; source: string; source_url: string; unit: string; anos: InfraAno[]; en_curso: InfraAno | null };
export const loadInfraEjecucion = () => readJson<InfraEjecucion>('infraestructuras/ejecucion.json');
let congresoCache: any;
/** El Congreso. Con el escrutinio provisional, la participación sale de Interior (la fuente original, el mismo
 * fichero que /gobierno/elecciones/), no de la página que recoge el reparto de escaños, que puede ir atrasada. */
export function loadCongreso() {
  if (congresoCache !== undefined) return congresoCache;
  const c = readJson<any>('gobierno/congreso.json');
  if (c?.status === 'provisional' && c.election_date) {
    const corte = readJson<any>(`elecciones/${c.election_date}.ccaa.json`);
    const t = corte?.total;
    if (corte?.status === 'provisional' && Array.isArray(t) && t[1] > 0) {
      c.turnout_pct = Math.round((t[2] / t[1]) * 10000) / 100;
      c.turnout_source_url = corte.source_url;
    }
  }
  return (congresoCache = c ?? null);
}
let votacionesCache: any;
/** Votaciones del Pleno del Congreso (fichero grande: se lee una vez). */
export const loadVotaciones = () => (votacionesCache ??= readJson<any>('gobierno/votaciones.json'));
let parlamentoEuropeoCache: any;
/** Eurodiputados españoles y votaciones finales del Pleno del Parlamento Europeo (ingest/scripts/parlamento_europeo.py). */
export const loadParlamentoEuropeo = () => (parlamentoEuropeoCache ??= readJson<any>('europa/parlamento-europeo.json'));
/** Reparto del gasto público del último año por funciones (IGAE), para «Tu recibo de impuestos» (cofog_igae.py). */
export const loadGastoFunciones = () => readJson<any>('impuestos/gasto-funciones.json');
/** Sueldos de los cargos públicos del Estado y de las Cortes (sueldos_cargos.py). */
export const loadSueldosCargos = () => readJson<any>('gobierno/sueldos-cargos.json');
export const loadGobiernosCcaa = () => readJson<any>('gobierno/ccaa.json');
let tramitacionCache: any;
export const loadTramitacion = () => (tramitacionCache ??= readJson<any>('leyes/tramitacion.json'));
let leyesCache: any;
/** Las leyes se leen desde más de mil páginas: se guardan en memoria. */
export const loadLeyes = () => (leyesCache ??= readJson<any>('leyes/leyes.json'));
/** Recuento de todas las normas con rango de ley publicadas en el BOE (índice ELI), por año y por gobierno.
 * `leyes.json` solo trae las que el BOE consolida, que para contar se quedan cortas en los años antiguos. */
export type NormCount = { total: number; 'ley-organica': number; ley: number; 'real-decreto-ley': number; 'real-decreto-legislativo': number };
export type Normas = { updated_at: string; source: string; source_url: string; scope: string; count: number; by_year: (NormCount & { year: number })[]; by_government: Record<string, NormCount> };
export const loadNormas = () => readJson<Normas>('leyes/normas.json');
export const loadPresupuestosIndex = () => readJson<any>('presupuestos/index.json');
export const loadPresupuesto = (year: number | string) => readJson<any>(`presupuestos/${year}.json`);
export const loadMedios = () => readJson<any>('noticias/medios.json');
let historias: ReturnType<typeof readJson<any>>;
export function loadHistorias() {
  if (historias) return historias;
  const captura = readJson<any>('noticias/historias.json');
  // Las capturas anteriores al cambio se interpretan con el mismo agrupador que
  // la próxima ingesta. El build solo lee los titulares y conserva su fecha.
  historias = captura && (captura.grouping_version ?? 0) < 5 ? JSON.parse(execFileSync('python3', [
    path.resolve('../ingest/noticias/recoger.py'), '--data', DATA_DIR, '--solo-lectura',
  ], { encoding:'utf8', maxBuffer:16 * 1024 * 1024 })) : captura;
  return historias;
}
// /noticias/ no publica todas las historias (pasaban de mil y la página pesaba más de 4 MB):
// solo las 150 que cuentan más medios y, de cada tema, al menos sus 20 primeras. El MCP enlaza
// con ancla solo a estas, para que ningún enlace apunte a una noticia que no está en la página.
const MAX_STORIES = 150, PER_TOPIC = 20;
export function storiesOnPage(): any[] {
  const all: any[] = (loadHistorias()?.stories ?? []).slice().sort((a: any, b: any) => b.outlets - a.outlets || (a.last_seen < b.last_seen ? 1 : -1));
  const keep = new Set(all.slice(0, MAX_STORIES));
  const perTopic = new Map<string, number>();
  for (const st of all) { const n = perTopic.get(st.topic) ?? 0; if (n < PER_TOPIC) { keep.add(st); perTopic.set(st.topic, n + 1); } }
  return all.filter((st) => keep.has(st));
}
export const loadTitulares = () => readJson<any>('noticias/titulares.json');
export const loadSubvenciones = () => readJson<any>('subvenciones/subvenciones.json');
export const loadContratos = () => readJson<any>('contratos/contratos.json');

/** Lee un fichero de data/ tal cual (para piezas propias de una sección). */
export const readData = readJson;
/** Los ficheros .json de una carpeta de data/ (sin la extensión), en orden alfabético. */
export function listData(dir: string): string[] {
  const p = path.join(DATA_DIR, dir);
  return fs.existsSync(p) ? fs.readdirSync(p).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort() : [];
}

export function dataFile(rel: string): string {
  return path.join(DATA_DIR, rel);
}

// Textos generados con IA cada noche (ingest/ia). Si el fichero no existe, la web no enseña nada.
export type IaText = { text: string; generated_at?: string; model?: string };
/** `summary`, `changes` y `affects`, la versión normal (llana y neutra); `casual`, la coloquial, que la web enseña con el botón «Más fácil». */
export type IaLawText = { summary: string; changes: string[]; affects: string[] };
export type IaLaw = IaLawText & { casual?: IaLawText; partial?: boolean; generated_at?: string };
/** Nombre conservado para los consumidores del antiguo resumen semanal con IA. */
export type IaWeek = PortadaSummary;
let iaInd: Record<string, IaText> | null = null;
let iaLaws: Record<string, IaLaw> | null = null;
export function loadIaIndicadores(): Record<string, IaText> {
  return (iaInd ??= readJson<{ items: Record<string, IaText> }>('ia/indicadores.json')?.items ?? {});
}
/** Solo las leyes con explicación: las que fallaron al generarse no tienen `summary`, y las que no pasan el cotejo no cuentan. */
export function loadIaLeyes(): Record<string, IaLaw> {
  if (iaLaws) return iaLaws;
  const all = readJson<{ items: Record<string, IaLaw> }>('ia/leyes.json')?.items ?? {};
  // Las que el cotejo con el texto del BOE dejó con fallos sin resolver no se enseñan (ingest/ia/cotejo_leyes.py).
  const fuera = new Set(readJson<{ sin_resolver?: string[] }>('ia/leyes-cotejo.json')?.sin_resolver ?? []);
  iaLaws = Object.fromEntries(Object.entries(all).filter(([id, v]) => !!v.summary && Array.isArray(v.changes) && !fuera.has(id)));
  return iaLaws;
}
let iaSec: Record<string, IaText> | null = null;
/** «En pocas palabras» de cada sección (ingest/ia/secciones.py). */
export function loadIaSecciones(): Record<string, IaText> {
  if (iaSec) return iaSec;
  type Resumen = IaText & { base?: Record<string, [string, number, string | null][]> };
  const textos = readJson<{ items: Record<string, Resumen> }>('ia/secciones.json')?.items ?? {};
  iaSec = Object.fromEntries(Object.entries(textos).filter(([, r]) => {
    const fuentes = Object.entries(r.base ?? {});
    return fuentes.length > 0 && fuentes.every(([id, referencias]) => {
      const s = loadSeries(id);
      return s.points.at(-1)?.t === referencias[0]?.[0] && referencias.every(([t, v, estado]) =>
        s.points.some(p => p.t === t && p.v === v) && (s.estado?.[t] ?? null) === estado);
    });
  }));
  for (const resumen of Object.values(iaSec) as Resumen[]) {
    const estados = Object.values(resumen.base ?? {}).map(ref => ref[0]?.[2]);
    if (estados.includes('provisional') && !/provisional/i.test(resumen.text))
      resumen.text += ' Algunos datos de esta sección son provisionales.';
    if (estados.includes('estimado') && !/estimad|estimaci/i.test(resumen.text))
      resumen.text += ' Algunas cifras de esta sección son estimaciones.';
  }
  return iaSec;
}
let iaSemana: IaWeek | null = null;
/** Recalcula con los hechos actuales: un texto guardado no sustituye los datos ni las reglas editoriales.
 * Portada, boletín y MCP reciben la misma selección, calculada en el mismo instante (lib/instante.ts). */
export function loadIaSemana(): IaWeek {
  return (iaSemana ??= loadPortada(DATA_DIR, instanteCompilacion()));
}
/** Hay textos con IA publicados: el proceso tiene clave y funciona. Sin eso no se ofrece pedir explicaciones. */
export const iaActiva = () => Object.keys(loadIaIndicadores()).length > 0 || Object.keys(loadIaLeyes()).length > 0;
/** Las fichas de ley más consultadas, según el contador de la web (copia de cada noche). */
export const loadIaDemanda = () => readJson<{ updated_at: string; viewed: { id: string; views: number }[] }>('ia/demanda.json');
