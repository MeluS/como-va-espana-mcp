// Avisos de datos: cada lector elige qué publicaciones del calendario quiere que se le avisen (por correo, en el
// navegador, por RSS o en su calendario). Un «tema» es un tipo de publicación del calendario («Paro registrado»,
// «IPC», «EPA»…), con una clave fija sacada de su nombre. Lo que llega a la web se publica en /avisos/novedades.json
// y el Worker (worker/alertas.js) lo reparte a quien lo pidió.
import { loadCatalog, loadRegions, loadSeries, readData } from './data';
import { contextoDe } from './contexto-historico';
import { territories, CCAA_PROV, territoryHref } from './territories';
import { loadMunicipios } from './municipios-data';
import { muniHref, hasPage } from './municipios';
import { fmtValue, computeDelta, periodOf } from './format';
import { SECTIONS } from './sections';
import { loadCalendario, loadRecogidas, datoPublicado, type Publicacion } from './calendario';

/** «Encuesta de Población Activa (EPA)» -> «encuesta-de-poblacion-activa-epa». El Worker no la recalcula: la lee de aquí. */
export const claveTema = (nombre: string) =>
  nombre.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export type Tema = { clave: string; nombre: string; fuente: string; seccion: string; seccionNombre: string; indicador: string; indicadores: string[]; proxima: Publicacion | null };

/** Los temas a los que se puede apuntar uno: cada tipo de publicación del calendario, con la próxima fecha. */
export function loadTemas(): Tema[] {
  const cat = new Map(loadCatalog().map((i) => [i.id, i]));
  const ahora = Date.now();
  const temas = new Map<string, Tema>();
  for (const p of loadCalendario()?.publicaciones ?? []) {
    const clave = claveTema(p.nombre);
    const ind = p.destacados[0] ?? p.ids[0];
    const seccion = cat.get(ind)?.section ?? 'economia';
    let t = temas.get(clave);
    if (!t) temas.set(clave, (t = { clave, nombre: p.nombre, fuente: p.fuente, seccion, seccionNombre: SECTIONS.find((s) => s.slug === seccion)?.name ?? seccion, indicador: ind, indicadores: [], proxima: null }));
    for (const i of p.ids) if (!t.indicadores.includes(i)) t.indicadores.push(i);
    if (Date.parse(p.inicio) > ahora && (!t.proxima || p.inicio < t.proxima.inicio)) t.proxima = p;
  }
  const orden = new Map(SECTIONS.map((s, k) => [s.slug, k]));
  return [...temas.values()].sort((a, b) => (orden.get(a.seccion) ?? 99) - (orden.get(b.seccion) ?? 99) || a.nombre.localeCompare(b.nombre, 'es'));
}

export type Novedad = {
  uid: string;
  tema: string;
  nombre: string;
  fuente: string;
  periodo: string;
  periodo_texto: string | null;
  /** La cifra del indicador principal, ya redondeada como en la web, y su cambio en un año. */
  indicador: string;
  indicador_nombre: string;
  valor: string;
  cambio: string | null;
  tono: 'good' | 'bad' | 'neutral' | null;
  /** «Mínimo en un tercer trimestre desde 2007» y la frase entera, si el dato es un récord en su serie (contexto-historico.ts). */
  record: string | null;
  record_texto: string | null;
  enlace: string;
  /** Cuándo estaba prevista y cuándo la tuvo la web. */
  prevista: string;
  recogida: string;
  /** La publicación solo confirma una cifra que ya estaba (el IPC definitivo tras el adelantado). */
  sin_cambios?: boolean;
};

const SITIO = 'https://comovaespana.es';

/** El récord del dato de ese periodo, con la serie hasta él (si después ha salido otro, el récord es el de entonces). */
function recordDe(ind: ReturnType<typeof loadCatalog>[number], periodo: string): { record: string | null; record_texto: string | null } {
  const pts = loadSeries(ind.id).points;
  const k = pts.findIndex((x) => x.t === periodo);
  const c = k >= 0 ? contextoDe(ind, pts.slice(0, k + 1)) : null;
  return { record: c?.corto ?? null, record_texto: c?.texto ?? null };
}

/**
 * Las publicaciones que han llegado a la web en los últimos `dias`: las recogidas al momento (ultimas.json) y las que
 * llegan con la descarga de la noche, en cuanto la serie trae el periodo y se descargó después de la hora de publicación.
 */
export function loadNovedades(dias = 7): Novedad[] {
  const cat = new Map(loadCatalog().map((i) => [i.id, i]));
  const desde = Date.now() - dias * 86400e3;
  const out: Novedad[] = [];
  const vistas = new Set<string>();
  const anadir = (p: { uid: string; nombre: string; fuente: string; periodo: string | null; periodo_texto: string | null; ids: string[]; destacados: string[]; sin_cambios?: boolean }, prevista: string, recogida: string) => {
    const id = p.destacados[0] ?? p.ids[0];
    const ind = cat.get(id);
    const d = datoPublicado(id, p.periodo);
    if (!ind || !d || !p.periodo || vistas.has(p.uid)) return;
    vistas.add(p.uid);
    out.push({
      uid: p.uid, tema: claveTema(p.nombre), nombre: p.nombre, fuente: p.fuente, periodo: p.periodo, periodo_texto: p.periodo_texto,
      indicador: id, indicador_nombre: ind.name, valor: d.valor, cambio: d.delta?.text ?? null, tono: d.delta?.tone ?? null,
      ...recordDe(ind, p.periodo),
      enlace: `${SITIO}${d.href}`, prevista, recogida, ...(p.sin_cambios ? { sin_cambios: true } : {}),
    });
  };
  for (const r of loadRecogidas()) if (Date.parse(r.recogida) > desde) anadir(r, r.prevista, r.recogida);
  for (const p of loadCalendario()?.publicaciones ?? []) {
    if (p.auto || Date.parse(p.inicio) < desde || Date.parse(p.inicio) > Date.now()) continue;
    const d = datoPublicado(p.destacados[0] ?? p.ids[0], p.periodo);
    if (d && Date.parse(d.descargado) > Date.parse(p.inicio)) anadir(p, p.inicio, d.descargado);
  }
  return out.sort((a, b) => b.recogida.localeCompare(a.recogida));
}

// ---------- Avisos de un lugar («Avísame de este lugar», en la ficha de cada municipio, provincia y comunidad) ----------
// Quien sigue un lugar recibe cada dato nuevo de ese lugar, sea de la serie que sea: paro registrado, población, renta,
// alquiler, criminalidad… El periodo nuevo de cada serie por territorio lo apunta cada noche (y con cada dato nuevo)
// ingest/scripts/historial.py en data/historial/territorios.json; la web publica en /avisos/lugares-novedades.json lo
// que ha llegado estos días con la cifra de cada lugar, y el Worker lo reparte como un tema más («lugar-muni-34120»).

export type NivelLugar = 'ccaa' | 'prov' | 'muni';
/** Como mucho, cuántos lugares sigue una dirección o un navegador. */
export const MAX_LUGARES = 10;
export const claveLugar = (nivel: NivelLugar, code: string) => `lugar-${nivel}-${code}`;

export type Lugar = { clave: string; nivel: NivelLugar; code: string; nombre: string; tipo: string; enlace: string; /** Una comunidad de una sola provincia sigue también los datos de esa provincia. */ tambien?: string };

/** Los lugares que se pueden seguir: los que tienen ficha (comunidades, provincias y municipios de 1.000 habitantes o más). */
export function loadLugares(): Lugar[] {
  const out: Lugar[] = [];
  for (const t of territories()) {
    const uni = t.level === 'ccaa' && CCAA_PROV[t.code]?.length === 1;
    out.push({ clave: claveLugar(t.level, t.code), nivel: t.level, code: t.code, nombre: t.name, tipo: t.kind, enlace: territoryHref(t.level, t.code) ?? '/territorios/', ...(uni ? { tambien: claveLugar('prov', CCAA_PROV[t.code][0]) } : {}) });
  }
  const { rows, meta } = loadMunicipios();
  for (const r of rows.filter(hasPage)) out.push({ clave: claveLugar('muni', r[0]), nivel: 'muni', code: r[0], nombre: r[1], tipo: `Municipio${meta.prov[r[0].slice(0, 2)] ? ` (${meta.prov[r[0].slice(0, 2)][0]})` : ''}`, enlace: muniHref(r, meta) });
  return out;
}

export type NovedadLugar = {
  uid: string;
  indicador: string;
  indicador_nombre: string;
  fuente: string;
  nivel: NivelLugar;
  periodo: string;
  periodo_texto: string;
  /** Cuándo llegó el periodo a la web. */
  recogida: string;
  /** La cifra de cada lugar, ya redondeada como en la web, con su cambio en un año y si es a mejor o a peor. */
  valores: Record<string, [string, string | null, 'good' | 'bad' | 'neutral' | null]>;
};

type Territorial = Record<string, { periodo: string; desde: string | null; anterior?: string }>;
export const loadTerritorial = (): Territorial => readData<Territorial>('historial/territorios.json') ?? {};

/** Los periodos nuevos de las series por territorio de los últimos `dias`, con la cifra de cada lugar que tiene ficha. */
export function loadNovedadesLugar(dias = 3): NovedadLugar[] {
  const cat = new Map(loadCatalog().map((i) => [i.id, i]));
  const desde = Date.now() - dias * 86400e3;
  const conFicha = new Set(loadLugares().map((l) => `${l.nivel}-${l.code}`));
  const out: NovedadLugar[] = [];
  for (const [clave, e] of Object.entries(loadTerritorial())) {
    if (!e.desde || Date.parse(e.desde) < desde) continue;
    const [id, nivel] = clave.split('.') as [string, NivelLugar];
    const i = cat.get(id);
    // Las series que cambian cada día o cada semana (los carburantes por provincia) no se avisan: quien sigue un
    // lugar recibía un correo diario con el precio del gasóleo. El dato sigue en la ficha del lugar y en el MCP.
    if (!i || ['diaria', 'semanal'].includes(i.frequency ?? '')) continue;
    const unidad = i.unit.startsWith('%') ? '%' : i.unit.startsWith('índice') ? '' : i.unit;
    const valores: NovedadLugar['valores'] = {};
    for (const r of loadRegions(id, nivel)) {
      const k = r.points.findIndex((p) => p.t === e.periodo);
      if (k < 0 || !conFicha.has(`${nivel}-${r.code}`)) continue;
      const d = computeDelta(r.points.slice(0, k + 1), i);
      valores[r.code] = [fmtValue(r.points[k].v, unidad, i.decimals ?? 1, false), d?.text ?? null, d?.tone ?? null];
    }
    if (!Object.keys(valores).length) continue;
    out.push({ uid: `${clave}:${e.periodo}`, indicador: id, indicador_nombre: i.name, fuente: i.source, nivel, periodo: e.periodo, periodo_texto: periodOf(i, e.periodo), recogida: e.desde, valores });
  }
  return out.sort((a, b) => b.recogida.localeCompare(a.recogida));
}
