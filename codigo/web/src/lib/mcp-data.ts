import { ambitoEspecial } from './ambito-indicador';
// Ficheros de apoyo del servidor MCP (worker/mcp/): lo que el servidor necesita ya calculado, con las mismas
// funciones que usan las páginas, para que un asistente reciba exactamente las cifras que enseña la web.
// Se publican en /mcp-datos/ y solo los lee el Worker: su forma puede cambiar sin aviso (la API estable es /datos/).
import { loadArticulosDatos } from './articulos-datos';
import { articuloDatoEnTodas } from './articulos-lengua';
import { kitMcp } from './kit-dato';
import { alquilerContratosDe, loadSerpaviDetalle, type FilaAlquiler, type ZonaAlquiler } from './alquiler-barrios';
import { loadCatalog, loadSeries, loadRegions, lastUpdate, placeName, PROVINCIAS, type Indicator } from './data';
import { estados, loadCalidad, loadContraste, loadFicheros, loadProduccion, ROTULO } from './estado';
import { loadRevisor } from './revisor';
import { SECTIONS } from './sections';
import { yearAgo, fmtNumber } from './format';
import { isVar, askIndex } from './ask-index';
import { namesOf, type Place } from './preguntas';
import { CCAA, CCAA_PROV, territoryHref } from './territories';
import { loadMunicipios } from './municipios-data';
import { muniHref, METRICS, valueOf, ladoEnEspana } from './municipios';
import { barriosDe, loadBarrios, type Zona } from './barrios';
import { loadTerritorial } from './avisos';
import { loadEmpleo, empleoMeta } from './empleo-data';
import type { EmpleoCrudo } from './empleo';
import { ranking, countryRanking, withSpain, isTotal } from './compare';
import { loadBalanceIndex, loadBalance, balancePresidents, indicatorOf, euValue, balValue, balChange, periodosBalance, howCompared, unitNote, euGap, shortName, fullName, yearsIn, BADGE } from './balance';
import { CONTEXTO, TABLA_MANDATOS, SELECCION, avisoDe } from './balance-contexto';
import { compareData, mandateCell } from './balance-compare';
import { loadCalendario, loadRecogidas } from './calendario';
import { gruposNovedad } from './novedades-web';
import { todayIso } from './reuse';
import { tipoDato, medidaDe } from './serie-origen';
import { loadHistorial, revisionesDe } from './historial';
import { RUPTURAS } from './rupturas';
import { contextoDe } from './contexto-historico';
import { readData } from './data';
import { cisDelMandato } from './balance-cis';
import { VIDEOS_BALANCE } from './balance-video';
import { capas as capasMapa } from './mapa';

/** Niveles con dato de un indicador, en un número: 1 comunidades, 2 provincias, 4 municipios, 8 media de la UE, 16 países de la UE. */
const levelsOf = (i: Indicator) => (i.has_ccaa ? 1 : 0) | (i.has_prov ? 2 : 0) | (i.has_muni ? 4 : 0) | (i.has_eu ? 8 : 0) | (i.has_paises ? 16 : 0);
/** Unidades en las que tiene sentido poner el dato de España al lado del de un territorio (tasas y medias, no totales). */
const COMPARABLE = /%|€|por |índice|años|‰|veces|puntos|alumnos|hijos|días|UE = 100/;

/** El índice: cada indicador con su ficha en corto, su último dato y el de un año antes. */
export function mcpIndex() {
  const cat = loadCatalog();
  const est = estados();
  const calidad = loadCalidad();
  const parejas = loadContraste()?.parejas ?? [];
  const prueba = loadProduccion();
  const ficheros = loadFicheros();
  const used = new Set(cat.map((i) => i.section));
  return {
    updated_at: lastUpdate() ?? null,
    // Resultado de los controles de cada noche (ver /estado/).
    calidad: {
      revision: calidad?.ultima_revision.fecha ?? null, retenidos: calidad?.retenidos_ahora.length ?? 0,
      contraste: [parejas.filter((p) => p.estado === 'coincide').length, parejas.filter((p) => p.estado !== 'sin-comprobar').length],
      no_coinciden: parejas.filter((p) => p.estado === 'difiere').map((p) => p.nombre),
      prueba: prueba ? [prueba.fecha, prueba.fallos.length] : null,
      no_al_dia: cat.filter((i) => est.get(i.id)?.estado !== 'al-dia').length,
      // Lo que el revisor de datos está reintentando ahora (ingest/scripts/reintentos.py), con desde cuándo falla.
      reintentando: loadRevisor().pendientes.filter((p) => !p.parado).map((p) => [p.nombre, p.desde]),
      // Los demás ficheros (Gobierno, leyes, encuestas…): cuántos se vigilan y los que van fuera de plazo, con su fecha.
      ficheros: [ficheros.length, ficheros.filter((f) => !f.al_dia).map((f) => [f.que, f.periodo ?? f.fecha])],
    },
    sections: SECTIONS.filter((s) => used.has(s.slug)).map((s) => [s.slug, s.name]),
    ind: ((enMapa) => cat.map((i) => {
      const s = loadSeries(i.id);
      const last = s.points[s.points.length - 1];
      const prev = yearAgo(s.points, i.id);
      return {
        id: i.id, n: i.name, s: i.section, u: i.unit, d: i.decimals ?? 1, f: i.frequency ?? null, ...(i.cadencia_publicacion ? { cadencia: i.cadencia_publicacion } : {}), ...(i.edicion_cohorte ? { edicion_cohorte: i.edicion_cohorte } : {}), src: i.source, su: s.source_url ?? i.source_url ?? null, desc: i.description ?? null, ...(i.ayuda ? { ay: i.ayuda } : {}),
        b: i.better ?? 'neutral', dl: i.delta ?? null, k: isVar(i.id) ? 'v' : 'n', m: i.moment === 'inicio' ? 1 : i.moment === 'curso' ? 2 : 0, lv: levelsOf(i), w: ambitoEspecial(i.id),
        // Si se puede pintar en el mapa interactivo (/mapa/): tiene dato por comunidad, provincia o municipio (también los totales).
        mp: enMapa.has(i.id) ? 1 : 0,
        // Dato de un portal (Fotocasa, idealista): sus condiciones de uso en lugar de la licencia abierta.
        ...(i.licencia_propia ? { lp: i.licencia_propia } : {}),
        // Fuente oficial con condiciones más estrictas que la licencia de la web (CNMC, Red Eléctrica).
        ...(i.licencia_fuente ? { lf: i.licencia_fuente } : {}),
        t0: s.points[0].t, np: s.points.length, last: [last.t, last.v], prev: prev ? [prev.t, prev.v] : null, up: s.updated_at ?? null,
        // Código de cada serie de origen (España y, si los hay, territorios), quién marca si un dato es provisional y cómo está el último.
        sc: i.series ?? [], sr: i.series_regions ?? null, se: i.series_eu ?? null, st: i.status_from ?? null, le: tipoDato(i, s, last.t, last.origen?.organismo),
        // Cómo está medida, si la serie se parte por un cambio de definición y las últimas revisiones de la fuente.
        // «Es el dato más alto desde…», como en la ficha.
        ch: contextoDe(i, s.points)?.texto ?? null,
        md: medidaDe(i, s), rp: RUPTURAS[i.id] ? { t: RUPTURAS[i.id].when, x: RUPTURAS[i.id].text } : null,
        hd: loadHistorial(i.id)?.desde ?? null, rv: revisionesDe(loadHistorial(i.id)).slice(0, 5).map((e) => ({ f: e.fecha, n: e.revisados!.length, ej: e.revisados!.slice(0, 4) })),
        // Solo cuando el dato no está al día: [estado, aviso para quien pregunta].
        e: est.get(i.id)?.estado !== 'al-dia' && est.get(i.id) ? [ROTULO[est.get(i.id)!.estado], est.get(i.id)!.aviso] : null,
      };
    }))(new Set(capasMapa().map((c) => c.i.id))),
  };
}

// --- Lugares ---------------------------------------------------------------------------------------------

export type McpPlace = [level: 'ccaa' | 'prov' | 'muni', code: string, name: string, href: string, parent: string, rank: number];
const provCcaa: Record<string, string> = {};
for (const [c, ps] of Object.entries(CCAA_PROV)) for (const p of ps) provCcaa[p] = c;
const shardOf = (key: string) => (/^[a-z]/.test(key) ? key[0] : '0');
export const PLACE_SHARDS = ['0', ...'abcdefghijklmnopqrstuvwxyz'];

let places: Map<string, Record<string, McpPlace[]>> | null = null;
/** Los nombres de lugar (los mismos que entiende el buscador de la web), repartidos por su primera letra. */
export function mcpPlaces(shard: string): Record<string, McpPlace[]> {
  if (!places) {
    places = new Map(PLACE_SHARDS.map((s) => [s, {}]));
    const short = (p: Place): McpPlace => [p.level as McpPlace[0], p.code, p.name, p.href, p.level === 'muni' ? PROVINCIAS[p.prov ?? ''] ?? '' : p.level === 'prov' ? CCAA[p.ccaa ?? ''] ?? '' : '', p.rank ?? -1];
    for (const [key, list] of namesOf(askIndex())) {
      const rows = list.filter((p) => p.level !== 'es').map(short);
      if (rows.length) places.get(shardOf(key))![key] = rows;
    }
  }
  return places.get(shard) ?? {};
}

/** Los municipios de una provincia con su último dato (las mismas columnas que su ficha) y la dirección de cada uno. */
export function mcpMunicipios(pv: string) {
  const { rows, meta } = loadMunicipios();
  const mine = rows.filter((r) => r[0].startsWith(pv));
  // La renta dentro de cada municipio: [secciones, la de menos renta, la de más, mediana, distritos].
  const b: Record<string, [number, Zona, Zona, number, Zona[]]> = {};
  for (const r of mine) { const x = barriosDe(r[0]); if (x) b[r[0]] = [x.secciones.length, x.min, x.max, x.mediana, x.distritos]; }
  // Lo que se pagó de alquiler en los contratos (SERPAVI): [fila del municipio, distritos, secciones más caras, más baratas, cuántas secciones].
  const sv: Record<string, [FilaAlquiler, ZonaAlquiler[], ZonaAlquiler[], ZonaAlquiler[], number]> = {};
  for (const r of mine) { const x = alquilerContratosDe('muni', r[0]); if (x) sv[r[0]] = [x.fila, x.distritos, x.caras, x.baratas, x.secciones.length]; }
  // Lo que adjudica el ayuntamiento en doce meses (Plataforma de Contratación).
  const pl = readData<any>('contratos/placsp.json');
  const ct: Record<string, any> = {};
  if (pl) for (const r of mine) { const x = pl.municipios?.[r[0]]; if (x) ct[r[0]] = x; }
  // Paro por sexo, edad y sector, y contratos: las cifras tal como vienen del SEPE; las calcula el servidor con src/lib/empleo.ts.
  const emp = loadEmpleo();
  const e: Record<string, EmpleoCrudo> = {};
  if (emp) for (const r of mine) { const x = emp.municipios[r[0]]; if (x) e[r[0]] = x; }
  // Por encima o por debajo de qué parte de los municipios de España queda cada dato (positivo, por encima; negativo, por debajo), y con cuántos se compara.
  const pe = mine.map((r) => METRICS.map((m) => { const v = valueOf(r, m); return v == null ? null : ladoEnEspana(rows, m, v).p; }));
  const pn = METRICS.map((m) => rows.filter((r) => valueOf(r, m) != null).length);
  return { pe, pn, prov: PROVINCIAS[pv] ?? '', t: meta.t, tr: meta.tr, st: meta.st ?? {}, es: meta.es, caps: meta.caps ?? {}, bt: loadBarrios()?.periodo ?? '', b, svt: loadSerpaviDetalle()?.periodo ?? '', sv, ctp: pl ? [pl.desde, pl.hasta] : null, ct, em: empleoMeta(), e, rows: mine, href: mine.map((r) => muniHref(r, meta)) };
}

/** La ficha en corto de cada comunidad o provincia: por indicador, [periodo, valor, periodo de un año antes, valor, España en ese periodo]. */
export function mcpTerritories(level: 'ccaa' | 'prov') {
  const regions: Record<string, { n: string; h: string; p: string; c: string; v: Record<string, [string, number, string | null, number | null, number | null, string?]> }> = {};
  const names = level === 'ccaa' ? CCAA : PROVINCIAS;
  // `c` es la comunidad de la provincia y `p` su nombre: sirven para dar el dato de la comunidad cuando no lo hay por provincia.
  for (const [code, name] of Object.entries(names)) regions[code] = { n: name, h: territoryHref(level, code) ?? '/territorios/', p: level === 'prov' ? CCAA[provCcaa[code]] ?? '' : '', c: level === 'prov' ? provCcaa[code] ?? '' : code, v: {} };
  const ids: string[] = [];
  for (const i of loadCatalog()) {
    if (!(level === 'ccaa' ? i.has_ccaa : i.has_prov)) continue;
    const es = COMPARABLE.test(i.unit) ? new Map(loadSeries(i.id).points.map((p) => [p.t, p.v])) : null;
    let any = false;
    for (const r of loadRegions(i.id, level)) {
      const reg = regions[r.code];
      if (!reg) continue;
      const last = r.points[r.points.length - 1];
      const prev = yearAgo(r.points);
      reg.v[i.id] = [last.t, last.v, prev?.t ?? null, prev?.v ?? null, es?.get(last.t) ?? null];
      if (last.s) reg.v[i.id][5] = last.s;
      any = true;
    }
    if (any) ids.push(i.id);
  }
  return { ids, regions };
}

/** Clasificación de un indicador en su último periodo: comunidades, provincias y países de la UE, como en su página. */
export function mcpRanking(i: Indicator) {
  const out: Record<string, unknown> = {};
  for (const level of ['ccaa', 'prov'] as const) {
    if (!(level === 'ccaa' ? i.has_ccaa : i.has_prov)) continue;
    const r = ranking(i.id, level);
    if (!r) continue;
    const rows = isTotal(i) ? r.rows : withSpain(r.rows, r.t, loadSeries(i.id).points);
    out[level] = { t: r.t, rows: rows.map((x) => [x.es ? 'ES' : x.code, x.name, x.v, ...(x.s ? [x.s] : [])]) };
  }
  if (i.has_paises) {
    const r = countryRanking(i);
    if (r) out.paises = { t: r.t, pos: r.pos, total: r.total, fromBest: r.fromBest, cohorte: r.cohorte, completa: r.completa, empates: r.empates, estimados: r.estimados, boletinAvance: r.boletinAvance,
      rows: r.rows.map(x => [x.code, x.name, x.v, ...(x.s ? [x.s] : [])]) };
  }
  return out;
}
export const rankingIds = () => loadCatalog().filter((i) => i.has_ccaa || i.has_prov || i.has_paises);

// --- Balance de mandato ----------------------------------------------------------------------------------

const AVISO_CONTEXTO = 'El contexto de cada mandato es muy diferente: cada presidente recibió un país distinto y le tocó un mundo distinto. Estos datos enseñan qué pasó, no por qué, y no sirven para decidir quién gobernó mejor.';

/** Los presidentes con balance, sus variantes (por Gobierno), lo que le tocó a cada uno y la tabla que compara los mandatos. */
export function mcpBalanceIndex() {
  const ix = loadBalanceIndex();
  const pres = balancePresidents().slice().reverse();
  return {
    updated_at: ix?.updated_at ?? null,
    aviso: AVISO_CONTEXTO,
    presidents: pres.map((p) => ({
      key: p.key, name: fullName(p.key), short: shortName(p.key), party: p.party, party_short: p.party_short, start: p.start, end: p.end, years: fmtNumber(yearsIn(p), 1),
      ctx: CONTEXTO[p.key]?.ctx ?? '', hitos: CONTEXTO[p.key]?.hitos ?? [],
      balances: p.balances.map((b) => ({ id: b.id, from: b.from, government: b.government ?? null, counts: b.counts })),
    })),
    excluded: (ix?.excluded ?? []).map((e) => ({ name: e.name, start: e.start, end: e.end, indicators: e.indicators })),
    min_indicators: ix?.min_indicators ?? null,
    table: TABLA_MANDATOS.map((row) => ({ id: row.id, label: row.label, cells: Object.fromEntries(pres.map((p) => [p.key, mandateCell(p.key, row)])) })),
  };
}

/** Un balance entero, con cada cifra escrita como en su página. */
export function mcpBalance(id: string) {
  const bal = loadBalance(id);
  if (!bal) return null;
  const today = todayIso();
  const areas = new Map(bal.areas.map((a) => [a.id, a.name]));
  const sel = new Set(SELECCION);
  const pres = (loadBalanceIndex()?.presidents ?? []).find((p) => p.balances.some((b) => b.id === id));
  const whole = !!pres && id === pres.key;
  const ia = whole ? readData<{ items: Record<string, { mejora: string; empeora: string; resto: string; generated_at?: string }> }>('ia/balance.json')?.items?.[id] ?? null : null;
  const video = whole ? VIDEOS_BALANCE[pres!.key] ?? null : null;
  return {
    // Lo que la página del balance enseña además de la tabla: el CIS al empezar y al acabar, el resumen con IA y el vídeo.
    cis: pres ? cisDelMandato(pres.key, pres.name, bal.from, bal.to ?? today) : null,
    ia: ia ? { mejora: ia.mejora, empeora: ia.empeora, resto: ia.resto, generado: ia.generated_at ?? null } : null,
    video: video ? { fecha: video.fecha, duracion: video.duracion, horizontal: video.horizontal.mp4, vertical: video.vertical.mp4, en_x: video.enX ?? null, capitulos: (video.capitulos ?? []).map((c) => [c.t, c.nm]) } : null,
    id, president: bal.president, from: bal.from, to: bal.to, government: bal.government ?? null, updated_at: bal.updated_at, counts: bal.counts, areas: bal.areas,
    rows: bal.rows.map((r) => {
      const i = indicatorOf(r.id);
      if (!i) return null;
      const tasa = r.kind === 'tasa';
      const ch = balChange(r, i);
      const gap = euGap(r, i);
      const eu = euValue(r, i) || null;
      return {
        id: r.id, n: i.name, ar: areas.get(r.area) ?? r.area, un: unitNote(i), src: i.source, k: r.kind, how: howCompared(r, i), periodos: periodosBalance(r, i), t0: r.t0, t1: r.t1,
        a: tasa ? null : balValue(r.v0!, i), b: tasa ? `${balValue(r.avg!, i)} al año` : balValue(r.v1!, i),
        ...(r.metodologia?.organismo === 'OCDE' ? { metodo_ocde: r.metodologia } : r.metodologia || r.eu?.metodologia || r.eu?.es?.metodologia ? { metodo_eurostat: {
          espana: r.metodologia, espana_periodo_comun: r.eu?.es?.metodologia, ue_periodo_comun: r.eu?.metodologia,
        } } : {}),
        ...(r.margenes_nivel ? { margenes_nivel: r.margenes_nivel } : {}),
        ch: ch.main, sub: ch.sub, v: r.verdict, vt: BADGE[r.verdict].replace(/^[▲▼=] /, ''), eu, gap: gap ? `${gap.verb} ${gap.text} España: ${gap.es}; UE: ${gap.eu} (${gap.period}).` : null,
        note: avisoDe(r, i, bal.from, bal.to, today), sel: sel.has(r.id) ? 1 : 0,
      };
    }).filter((x) => !!x),
  };
}
export const balanceIds = () => (loadBalanceIndex()?.presidents ?? []).flatMap((p) => p.balances.map((b) => b.id));

/** La comparativa entre presidentes sin los puntos de las gráficas: de dónde salió, dónde acabó y cuánto cambió con cada uno. */
export function mcpCompare() {
  const { pres, inds } = compareData();
  return {
    aviso: AVISO_CONTEXTO,
    pres: pres.map((p) => ({ key: p.key, label: p.label, years: p.years, ctx: p.ctx })),
    inds: inds.map((i) => ({ id: i.id, n: i.n, ar: i.ar, u: i.u, k: i.k, src: i.src, roll: i.roll, s: i.s.map((x) => ({ p: x.p, periodos: x.periodos, a: x.a, b: x.b, ch: x.ch, sub: x.sub })) })),
  };
}

// --- Calendario -------------------------------------------------------------------------------------------

/** Las publicaciones oficiales de las últimas semanas y las que vienen, y lo último que la web ha recogido al momento. */
export function mcpCalendar() {
  const cal = loadCalendario();
  const desde = Date.now() - 45 * 24 * 3600_000;
  return {
    updated_at: cal?.updated_at ?? null,
    calendarios: cal?.calendarios ?? [],
    publicaciones: (cal?.publicaciones ?? []).filter((p) => Date.parse(p.inicio) >= desde).sort((a, b) => a.inicio.localeCompare(b.inicio))
      .map((p) => ({ fuente: p.fuente, nombre: p.nombre, titulo: p.titulo, inicio: p.inicio, fecha: p.fecha, hora: p.hora, periodo: p.periodo_texto, ids: p.ids, top: p.destacados, prevista: p.prevista, auto: p.auto, nota: p.nota ?? null, url: p.url })),
    recogidas: loadRecogidas().map((r) => ({ nombre: r.nombre, fuente: r.fuente, periodo: r.periodo_texto, recogida: r.recogida, ids: r.ids, sin_cambios: !!r.sin_cambios })),
    // El artículo de /noticias-de-datos/ de cada dato nuevo (ingest/articulos/datos.py): `ultimos_datos` lo enlaza en cada publicación.
    articulos: loadArticulosDatos().filter((a) => Date.parse(a.publicado) >= desde).map((a) => ({ indicador: a.indicador, periodo: a.periodo_texto, titulo: a.titulo, slug: a.slug, publicado: a.publicado, kit: kitMcp(a), ...(articuloDatoEnTodas(a.slug) ? { traducido: true } : {}) })),
    // Las series por territorio con un periodo nuevo estos días (data/historial/territorios.json): `ultimos_datos` con `territorio`.
    // Lo que la web marca como nuevo (banda de la portada, etiqueta «Nuevo», ficha): lo llegado en los tres últimos días,
    // recogido a la hora o con la noche, agrupado como en la banda. `ultimos_datos` aplica la regla de las 24 horas.
    novedades: gruposNovedad().map((g) => ({ que: g.nombre, llego: g.llego, ids: g.novedades.map((n) => n.indicador), periodo: g.novedades[0]?.periodo_texto ?? g.periodo })),
    territorios: Object.entries(loadTerritorial()).filter(([, e]) => e.desde && Date.parse(e.desde) >= desde).map(([serie, e]) => ({ serie, ...e })),
  };
}

export { placeName };
