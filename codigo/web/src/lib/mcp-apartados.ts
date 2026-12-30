// Los ficheros que lee el servidor MCP para todo lo que no son indicadores: Gobierno, Congreso, elecciones,
// encuestas, leyes, Presupuestos, noticias, contratos, glosario... Solo se usa al construir la web (lee data/).
//
// No calcula nada nuevo: recorta y ordena lo que ya enseñan las páginas, para que el Worker lea ficheros pequeños.
// Las listas largas (votaciones, leyes, encuestas, titulares) van en texto, un registro por línea:
//   filtros separados por «|»  <tab>  texto para buscar, sin acentos  <tab>  el registro en JSON
// Así el Worker busca con operaciones de texto y solo interpreta los pocos registros que devuelve.
import { loadCambios, TIPOS } from './registro-cambios';
import { eleccionesO, puestos, totalPuestos, type TipoO } from './elecciones-otras';
import {
  loadCatalog, loadGobierno, loadHistorico, loadCongreso, loadVotaciones, loadGobiernosCcaa, loadTramitacion, loadLeyes, loadNormas,
  loadPresupuestosIndex, loadPresupuesto, loadMedios, loadHistorias, storiesOnPage, loadTitulares, loadSubvenciones, loadContratos, loadInfraEjecucion,
  loadIaLeyes, loadIaSecciones, loadIaSemana, loadSeries, readData, loadSueldosCargos, PROVINCIAS, HIDDEN,
} from './data';
import { newsContext } from './news-context';
import { norm } from './preguntas';
import { resumenDeFicha, resumenDeSeccion } from './resumen-serie';
import { loadEncuestas, loadCis, loadCisHistorico } from './encuestas';
import { loadMapa, loadCestas, gastoPorGrupo } from './inflacion';
import { loadCalendario } from './calendario';
import { datosCalculadoras } from './calculadoras';
import {guias, rutaGuia} from './profesionales';
import { cruces } from './cruces';
import { historias, CIUDAD_MIN } from './historias';
import { docentesMcp, guiasMcp } from './docentes-datos';
import { IA_EN_CLASE } from './docentes-ia';
import { prensaMcp } from './prensa-kit';
import { CORTE_IZQUIERDA, CORTE_DERECHA, mediosPorLado, ladosDeHistoria, cobertura, puntosCiegos, PUNTOS_CIEGOS } from './news-lados';
import { awardText, isEntity } from './contratos';
import { topicList } from './leyes';
import { authorShort } from './tramitacion';
import { TERMS } from './glosario';
import { fichasTecnicas } from './ficha-tecnica';
import { SECTIONS, PORTADA, SPECIAL } from './sections';
import { SECTION_PAGES } from './section-pages';
import { danosNaturales, zonasInundables } from './riesgos-datos';
import { loadMundo, loadPrevisiones, rankingsMundo } from './mundo-data';
import { EN_LA_WEB, valorM, puestoTexto } from './mundo';
import { datosImpuestos } from './impuestos';
import { preciosDelDia, SIN_DIARIO } from './precios-del-dia';
import { CCAA } from './territories';
import { elections as eleccionesGen, comparableOf, type Result as ResultadoGen } from './elecciones';
import { seguimiento, EXPLICA, REGLA_DOS_MESES, type Dato } from './legislatura';
import { periodLabel, datoAntiguo, haceCuanto } from './format';
import type { Parametros } from './parametros';
import { ocuPublicData } from './ocu';
import { climaProvincias } from './donde-vivir';

type Linea = { meta: (string | number | null)[]; busca: string; reg: unknown };
const limpio = (s: string) => norm(s).replace(/[^a-z0-9ñ/.-]+/g, ' ').trim();
const lineas = (rows: Linea[]) => rows.map((r) => `${r.meta.map((m) => String(m ?? '').replace(/[|\t\n]/g, ' ')).join('|')}\t${limpio(r.busca)}\t${JSON.stringify(r.reg)}`).join('\n');
const json = (v: unknown) => JSON.stringify(v);

// --- Gobierno, comunidades y Congreso -----------------------------------------------------------------------

function gobierno() {
  const g = loadGobierno();
  const persona = (m: any) => m && ({
    nombre: m.name, cargo: m.role, ministerio: m.ministry ?? null, vicepresidencia: m.vice_presidency ?? null, portavoz: !!m.spokesperson,
    partido: m.party_short ?? null, partido_nombre: m.party ?? null, en_el_cargo_desde: m.since ?? null, en_el_gobierno_desde: m.in_government_since ?? null,
    en_funciones: !!m.acting, biografia: m.source_url ?? null,
  });
  return {
    updated_at: g?.updated_at ?? null,
    gobierno: g ? {
      legislatura: g.legislatura, id: g.government_id, en_funciones: !!g.acting, en_funciones_desde: g.acting_since ?? null, motivo: g.acting_reason ?? null,
      presidente: persona(g.president), miembros: (g.members ?? []).map(persona),
      vacantes: (g.vacancies ?? []).map((v: any) => ({ ministerio: v.ministry, desde: v.since, lo_asume: (g.members ?? []).find((m: any) => m.slug === v.covered_by)?.name ?? null, nota: v.note ?? null })),
      partidos: (g.parties ?? []).map((p: any) => ({ partido: p.short, nombre: p.name, escanos: p.seats, en_el_gobierno: !!p.in_government })),
      cambios: (g.reshuffles ?? []).map((r: any) => ({ fecha: r.date, que_paso: r.summary })),
      fuente: g.source, fuente_url: g.source_url, atribucion: g.attribution ?? null,
    } : null,
    historico: { fuente: loadHistorico()?.source ?? null, fuente_url: loadHistorico()?.source_url ?? null, gobiernos: loadHistorico()?.governments ?? [] },
    ccaa: loadGobiernosCcaa() ?? null,
    congreso: loadCongreso() ?? null,
    // /gobierno/sueldos/: los mismos cargos, el salario medio y la media de los alcaldes que enseña la página.
    sueldos: (() => {
      const S = loadSueldosCargos();
      if (!S) return null;
      const sal = loadSeries('salario-medio').points.at(-1);
      const alc = loadSeries('sueldo-alcalde').points.at(-1);
      return { ...S, salario_medio: sal ? { periodo: sal.t, euros: sal.v } : null, alcalde_media: alc ? { periodo: alc.t, euros: alc.v } : null };
    })(),
  };
}

function votacionesResumen() {
  const d = loadVotaciones();
  if (!d) return null;
  const { votes: _votes, ...resto } = d;
  return resto;
}

function votacionesLineas() {
  const d = loadVotaciones();
  const grupos: string[] = (d?.groups ?? []).map((g: any) => g.code);
  const tipos: string[] = (d?.types ?? []).map((t: any) => t.type);
  return lineas((d?.votes ?? []).map((v: any) => {
    const pos = grupos.map((g) => v.positions?.[g] ?? 'U').join('');
    return {
      meta: [v.date, tipos.indexOf(v.type), v.approved ? 1 : 0, pos],
      busca: `${v.title} ${v.part ?? ''} ${v.type} ${v.file ?? ''}`,
      reg: [v.id, v.date, tipos.indexOf(v.type), v.title, v.part ?? null, v.yes, v.no, v.abstain, v.absent ?? 0, v.approved ? 1 : 0, v.margin ?? null, pos, v.url ?? null, v.file ?? null],
    };
  }));
}

// --- Elecciones generales -------------------------------------------------------------------------------------

type FilaVoto = [string, number, number, number, number[]];
const eleccionesIndex = () => readData<any>('elecciones/index.json');

function elecciones() {
  const h = readData<any>('elecciones/historico.json');
  const ix = eleccionesIndex();
  const niveles = new Map<string, string[]>((ix?.elections ?? []).map((e: any) => [e.date, Object.keys(e.files ?? {})]));
  return {
    updated_at: h?.updated_at ?? null, camara: h?.chamber ?? 'Congreso de los Diputados',
    fuente: h?.source ?? null, fuente_url: h?.source_url ?? null, licencia: h?.license ?? null, atribucion: h?.attribution ?? null,
    fuente_territorios: ix?.source ?? null, fuente_territorios_url: ix?.source_url ?? null, nota_territorios: ix?.note ?? null,
    elecciones: (h?.elections ?? []).map((e: any) => ({
      fecha: e.date, legislatura: e.legislature, estado: e.status ?? 'definitivo', censo: e.census, votantes: e.voters, participacion: e.turnout_pct, nota_participacion: e.turnout_note ?? null, corte_noche: e.no_abroad ? e.count_time : null,
      // Los escaños que cambiaron en el escrutinio general, con el voto exterior: los del Congreso de hoy.
      escanos_con_voto_exterior: (() => { const c = loadCongreso(); return e.status === 'provisional' && c?.election_date === e.date && c.escanos_noche ? Object.fromEntries(c.seats.filter((s: any) => s.party in c.escanos_noche).map((s: any) => [s.party, s.seats])) : null; })(),
      // Con el escrutinio provisional, la participación de los residentes en España según Interior (la que da la noche electoral).
      residentes: e.status === 'provisional' ? (() => { const t = readData<any>(`elecciones/${e.date}.ccaa.json`); return t?.total?.[1] ? { censo: t.total[1], votantes: t.total[2], participacion: Math.round((t.total[2] / t.total[1]) * 10000) / 100, fuente: t.source, fuente_url: t.source_url } : null; })() : null,
      validos: e.valid ?? null, blancos: e.blank ?? null, blancos_pct: e.blank_pct ?? null, nulos: e.invalid ?? null, escanos: e.total_seats, mayoria: e.majority, ganador: e.winner,
      resultados: (e.results ?? []).map((r: any) => [r.party, r.name, r.votes, r.pct, r.seats]),
      otros: e.others ?? null, fuente_url: e.source_url ?? null, territorios: niveles.get(e.date) ?? [],
    })),
  };
}

/** Autonómicas (las últimas de cada comunidad), europeas y municipales: un solo fichero con las tres. */
function eleccionesOtras() {
  const uno = (tipo: TipoO) => {
    const f = eleccionesO(tipo);
    if (!f) return null;
    return {
      updated_at: f.updated_at, fuente: f.source, licencia: f.license, atribucion: f.attribution, nota: f.notes,
      elecciones: f.elections.map((e) => ({
        ccaa: e.ccaa ?? null, comunidad: e.name ?? null, camara: e.chamber ?? null, fecha: e.date, censo: e.census, votantes: e.voters, participacion: e.turnout_pct,
        validos: e.valid, blancos: e.blank, blancos_pct: e.blank_pct, nulos: e.invalid, puestos: totalPuestos(e), mayoria: e.majority ?? null, ganador: e.winner,
        resultados: e.results.map((r) => [r.party, r.name ?? r.party, r.votes, r.pct, puestos(r), r.change ?? null, r.new ? 1 : 0]),
        otros: { votos: e.others.votes, candidaturas: e.others.lists, pct: e.others.pct, puestos: puestos(e.others) }, nota: e.note ?? null, fuente_url: e.source_url,
        ...(e.proclamation_url ? { proclamacion: e.proclamation_url } : {}),
        ...(e.subsequent_allocation ? { ampliacion_posterior: { fecha: e.subsequent_allocation.date, escanos_adicionales: e.subsequent_allocation.additional_seats, total_tras_la_ampliacion: e.subsequent_allocation.total_seats, acuerdo_de_la_junta_electoral: e.subsequent_allocation.url } } : {}),
      })),
    };
  };
  return { autonomicas: uno('autonomicas'), europeas: uno('europeas'), municipales: uno('municipales') };
}

/** Las fechas con resultados por comunidad y provincia, y las que además los tienen por municipio. */
export function fechasElecciones(): { fecha: string; muni: boolean }[] {
  return (eleccionesIndex()?.elections ?? []).filter((e: any) => e.files?.ccaa || e.files?.prov).map((e: any) => ({ fecha: e.date, muni: !!e.files?.muni }));
}

function eleccionTerritorios(fecha: string) {
  const e = (eleccionesIndex()?.elections ?? []).find((x: any) => x.date === fecha);
  const c = e?.files?.ccaa ? readData<any>(e.files.ccaa) : null;
  const p = e?.files?.prov ? readData<any>(e.files.prov) : null;
  const base = c ?? p;
  if (!base) return null;
  // Las dos tablas tienen que llevar las candidaturas en el mismo orden para compartir cabecera.
  if (c && p && json(c.parties) !== json(p.parties)) throw new Error(`Elecciones ${fecha}: las candidaturas por comunidad y por provincia no coinciden.`);
  return {
    fecha, fuente: base.source, fuente_url: base.source_url, via: base.via ?? null, via_url: base.via_url ?? null,
    ...estadoEleccion(e),
    candidaturas: base.parties, nombres: base.party_names, total: c?.total ?? null, ccaa: c?.rows ?? [], prov: p?.rows ?? [],
    anterior: anteriorComparable(fecha),
  };
}

/** Escrutinio provisional o definitivo, con el porcentaje escrutado y la hora, y si falta el voto exterior. */
function estadoEleccion(e: any) {
  return {
    estado: e?.status ?? 'definitivo', escrutado_pct: e?.count_pct ?? null, hora_escrutinio: e?.count_time ?? null,
    sin_voto_exterior: e?.no_abroad ? true : null,
    // La de España sobre el mismo censo que las filas (sin voto exterior en el escrutinio provisional).
    participacion_espana: e?.turnout_pct ?? null,
  };
}

/**
 * La elección general anterior por comunidad y provincia, sobre el mismo censo que esta (sin voto exterior si esta es
 * el escrutinio provisional), para comparar en `resultados_elecciones`. Filas como las de esta, con sus candidaturas.
 */
function anteriorComparable(fecha: string) {
  const lista = eleccionesGen();
  const i = lista.findIndex((x) => x.date === fecha);
  const e = lista[i];
  const prev = lista.slice(i + 1).find((x) => x.files.prov || x.files.ccaa);
  if (!e || !prev) return null;
  const cands = new Set<string>();
  const filas = (nivel: 'ccaa' | 'prov', codigos: string[]) => codigos
    .map((code) => [code, comparableOf(prev, e, nivel, code)] as const)
    .filter((x): x is readonly [string, ResultadoGen] => !!x[1])
    .map(([code, r]) => { r.parties.forEach((p) => cands.add(p.code)); return { code, r }; });
  const ccaa = filas('ccaa', Object.keys(CCAA));
  const prov = filas('prov', Object.keys(PROVINCIAS));
  const total = comparableOf(prev, e, 'ccaa', '00');
  total?.parties.forEach((p) => cands.add(p.code));
  const orden = [...cands];
  const fila = (code: string, r: ResultadoGen) => [code, r.census, r.voters, r.valid, orden.map((c) => r.parties.find((p) => p.code === c)?.votes ?? 0)];
  return {
    fecha: prev.date, sin_voto_exterior: e.no_abroad && !prev.no_abroad && !!prev.files.muni ? true : null,
    candidaturas: orden, total: total ? fila('00', total) : null,
    ccaa: ccaa.map((x) => fila(x.code, x.r)), prov: prov.map((x) => fila(x.code, x.r)),
  };
}

function eleccionMunicipios(fecha: string, pv: string) {
  const e = (eleccionesIndex()?.elections ?? []).find((x: any) => x.date === fecha);
  const m = e?.files?.muni ? readData<any>(e.files.muni) : null;
  if (!m) return null;
  const filas: FilaVoto[] = (m.rows as FilaVoto[]).filter((r) => r[0].startsWith(pv));
  // Solo las columnas de las candidaturas con algún voto en la provincia.
  const con = m.parties.map((_: string, k: number) => k).filter((k: number) => filas.some((r) => (r[4][k] ?? 0) > 0));
  return {
    fecha, pv, fuente: m.source, fuente_url: m.source_url, via: m.via ?? null, via_url: m.via_url ?? null, ...estadoEleccion(e),
    candidaturas: con.map((k: number) => m.parties[k]), nombres: con.map((k: number) => m.party_names[k]),
    filas: filas.map((r) => [r[0], r[1], r[2], r[3], con.map((k: number) => r[4][k] ?? 0)]),
  };
}

// --- Encuestas y CIS --------------------------------------------------------------------------------------------

/** Deja como mucho `max` puntos, repartidos y con el primero y el último. */
function repartir<T>(pts: T[], max: number): T[] {
  if (pts.length <= max) return pts;
  const out: T[] = [];
  const paso = (pts.length - 1) / (max - 1);
  for (let k = 0; k < max; k++) out.push(pts[Math.round(k * paso)]);
  return out;
}

function encuestas() {
  const d = loadEncuestas();
  if (!d) return null;
  return {
    updated_at: d.updated_at, fuente: d.source, fuente_url: d.source_url, paginas: d.source_pages ?? [], licencia: d.license, licencia_url: d.license_url ?? null, atribucion: d.attribution, alcance: d.scope, notas: d.notes ?? [],
    partidos: (d.parties ?? []).map((p: any) => [p.id, p.short ?? p.id, p.name]),
    ultimas_elecciones: d.last_election ?? null,
    ciclos: (d.cycles ?? []).map((c: any) => ({
      id: c.id, elecciones: c.election_date, elecciones_anteriores: c.previous_election_date, encuestas: c.polls, primera: c.first_poll, ultima: c.last_poll,
      resultado: c.election ?? null, metodo_media: c.average?.method ?? null,
      media: repartir(c.average?.series ?? [], 80),
      acierto: (c.accuracy ?? []).map((a: any) => ({
        empresa: a.pollster, id: a.pollster_id, medio: a.commissioned_by ?? null, tipo: a.kind, fin_campo: a.fieldwork_end, dias_antes: a.days_before, tras_veda: !!a.after_ban, url: a.url ?? null,
        error_medio_pct: a.mean_abs_error_pct, error_cuatro_grandes_pct: a.main_abs_error_pct, error_medio_escanos: a.mean_abs_error_seats ?? null,
        escanos_en_horquilla: a.seats_in_range ?? null, partidos_con_escanos: a.seats_parties ?? null, acerto_ganador: a.winner_right ?? null,
        partidos: (a.errors ?? []).map((e: any) => [e.party, e.pct, e.actual_pct, e.diff_pct, e.seats_min, e.seats_max, e.actual_seats, ...(e.joint_with?.length ? [e.joint_with] : [])]),
      })),
    })),
    empresas: (d.pollsters ?? []).map((p: any) => ({ id: p.id, nombre: p.name, tipo: p.kind, encuestas: p.polls, primera: p.first, ultima: p.last, medios: p.media ?? [] })),
    lideres: { nota: d.leaders?.note ?? null, valoraciones: (d.leaders?.ratings ?? []).slice(0, 12), presidente_preferido: (d.leaders?.preferred_pm ?? []).slice(0, 12) },
  };
}

function encuestasLineas() {
  const d = loadEncuestas();
  const polls: any[] = (d?.polls ?? []).slice().sort((a: any, b: any) => (a.fieldwork_end < b.fieldwork_end ? 1 : a.fieldwork_end > b.fieldwork_end ? -1 : 0));
  return lineas(polls.map((p) => ({
    meta: [p.fieldwork_end, p.pollster_id, p.cycle, p.kind, p.variant && p.variant !== 1 ? 0 : 1],
    busca: `${p.pollster} ${p.commissioned_by ?? ''} ${p.pollster_id}`,
    reg: [p.id, p.cycle, p.pollster, p.commissioned_by ?? null, p.fieldwork_start ?? null, p.fieldwork_end, p.published ?? null, p.sample ?? null, p.kind, p.after_ban ? 1 : 0, p.variant ?? null, p.url ?? null, p.turnout_pct ?? null,
      (p.estimates ?? []).filter((e: any) => e.pct != null || e.seats_min != null).sort((a: any, b: any) => (b.pct ?? -1) - (a.pct ?? -1) || (b.seats_max ?? 0) - (a.seats_max ?? 0)).map((e: any) => [e.party, e.pct ?? null, e.seats_min ?? null, e.seats_max ?? null, ...(e.joint_with?.length ? [e.joint_with] : [])])],
  })));
}

function cis() {
  const c = loadCis();
  if (!c) return null;
  const bs: any[] = c.barometers ?? [];
  // Las series van alineadas con `barometros`, del más reciente al más antiguo.
  const serie = (f: (b: any) => number | null | undefined) => bs.map((b) => f(b) ?? null);
  const partidos = [...new Set(bs.flatMap((b) => (b.vote_estimate ?? []).map((v: any) => v.party as string)))];
  return {
    updated_at: c.updated_at, fuente: c.source, fuente_url: c.source_url, atribucion: c.attribution, notas: c.notes ?? [],
    barometros: bs.map((b) => ({ id: String(b.id), titulo: b.title, fecha: b.date, publicado: b.published ?? null, url: b.url, muestra: b.sample ?? null, campo: [b.fieldwork_start ?? null, b.fieldwork_end ?? null], lideres: !!b.leaders, ministros: !!b.ministers, voto: !!b.vote_estimate })),
    problemas: c.problems_index ?? [], lideres: c.leaders_index ?? [], ministros: c.ministers_index ?? [],
    // Los barómetros de 1996 a 2019 (encuestas/cis-historico.json), los mismos que usa el balance de cada presidente:
    // problemas y nota del presidente de entonces. Van del más reciente al más antiguo, como `barometros`.
    historico: (() => {
      const h = loadCisHistorico();
      if (!h) return null;
      const ya = new Set(bs.map((b) => String(b.study ?? b.id)));
      return {
        fuente: h.source, fuente_url: h.source_url, atribucion: h.attribution, notas: h.notes ?? [],
        presidentes: (h.presidents_index ?? []).map((p: any) => ({ clave: p.key, nombre: p.name, notas: p.ratings, primera: p.first_date, ultima: p.last_date, minima: p.min_score, maxima: p.max_score, ultima_nota: p.last_score })),
        barometros: (h.barometers ?? []).filter((b: any) => !ya.has(String(b.study ?? b.id))).sort((a: any, b: any) => (a.date < b.date ? 1 : -1)).map((b: any) => ({
          id: String(b.study ?? b.id), titulo: b.title, fecha: b.date, url: b.url, incompleto: !!b.problems_incomplete,
          ...(b.fieldwork_start && b.fieldwork_end ? { campo: [b.fieldwork_start, b.fieldwork_end] } : {}),
          ...(b.fieldwork_url ? { ficha_tecnica: b.fieldwork_url } : {}),
          problemas: (b.problems ?? []).slice().sort((x: any, y: any) => y.pct - x.pct).map((p: any) => [p.key, p.name, p.pct]),
          presidente: b.president ? { clave: b.president.key, nombre: b.president.name, nota: b.president.score ?? null } : null,
        })),
      };
    })(),
    series: {
      problemas: Object.fromEntries((c.problems_index ?? []).map((p: any) => [p.key, serie((b) => b.problems_incomplete ? null : (b.problems ?? []).find((x: any) => x.key === p.key)?.pct)])),
      situacion: {
        economia_buena: serie((b) => b.situation?.economy_good_pct), economia_mala: serie((b) => b.situation?.economy_bad_pct),
        personal_buena: serie((b) => b.situation?.personal_good_pct), personal_mala: serie((b) => b.situation?.personal_bad_pct),
      },
      voto: Object.fromEntries(partidos.map((p) => [p, serie((b) => (b.vote_estimate ?? []).find((v: any) => v.party === p)?.pct)])),
    },
  };
}

export const idsCis = (): string[] => (loadCis()?.barometers ?? []).map((b: any) => String(b.id));
const barometro = (id: string) => (loadCis()?.barometers ?? []).find((b: any) => String(b.id) === id) ?? null;

// --- Leyes ------------------------------------------------------------------------------------------------------

function leyes() {
  const d = loadLeyes();
  const n = loadNormas();
  if (!d) return null;
  return {
    updated_at: d.updated_at, fuente: d.source, fuente_url: d.source_url, alcance: d.scope, total: d.count,
    por_gobierno: d.by_government ?? {}, materias: topicList(d).slice(0, 150),
    normas: n ? { fuente: n.source, fuente_url: n.source_url, alcance: n.scope, total: n.count, por_ano: n.by_year, por_gobierno: n.by_government } : null,
    explicadas: Object.keys(loadIaLeyes()),
  };
}

function leyesLineas() {
  const laws: any[] = (loadLeyes()?.laws ?? []).slice().sort((a: any, b: any) => (a.date < b.date ? 1 : -1));
  return lineas(laws.map((l) => ({
    meta: [l.date, l.kind, l.status, l.government_id ?? '', l.id],
    busca: `${l.title} ${(l.topics ?? []).join(' ')}`,
    reg: [l.id, l.title, l.kind, l.number ?? null, l.date, l.status, l.government_id ?? null, l.repealed_on ?? null],
  })));
}

export const anosLeyes = (): string[] => [...new Set<string>((loadLeyes()?.laws ?? []).map((l: any) => String(l.date).slice(0, 4)))].sort();

function leyesDelAno(ano: string) {
  const ia = loadIaLeyes();
  const out: Record<string, unknown> = {};
  for (const l of loadLeyes()?.laws ?? []) {
    if (String(l.date).slice(0, 4) !== ano) continue;
    const x = ia[l.id];
    out[l.id] = {
      titulo: l.title, tipo: l.kind, numero: l.number ?? null, fecha: l.date, publicada: l.published ?? null, en_vigor_desde: l.in_force_since ?? null,
      estado: l.status, derogada_el: l.repealed_on ?? null, derogada_por: l.status !== 'vigente' ? (l.repealed_by ?? null) : null, deroga: l.repeals ?? [], deroga_en_parte: l.repeals_partially ?? [], modifica: l.modifies ?? [],
      materias: l.topics ?? [], gobierno: l.government_id ?? null, boe: l.url, eli: l.eli ?? null,
      ...(x ? { explicacion: { resumen: x.summary, que_cambia: x.changes ?? [], a_quien_afecta: x.affects ?? [], parcial: !!x.partial,
        ...(x.casual ? { coloquial: { resumen: x.casual.summary, que_cambia: x.casual.changes ?? [], a_quien_afecta: x.casual.affects ?? [] } } : {}) } } : {}),
    };
  }
  return out;
}

function tramitacion() {
  const d = loadTramitacion();
  if (!d) return null;
  const { initiatives: _i, ...resto } = d;
  return resto;
}

function tramitacionLineas() {
  const rows: any[] = (loadTramitacion()?.initiatives ?? []).slice().sort((a: any, b: any) => (a.presented < b.presented ? 1 : a.presented > b.presented ? -1 : 0));
  return lineas(rows.map((i) => ({
    meta: [i.presented, i.kind, i.status],
    busca: `${i.title} ${i.author ?? ''} ${i.id}`,
    reg: [i.id, i.kind, i.title, authorShort(i), i.presented, i.status, i.result ?? null, i.closed ?? null, i.procedure ?? null, i.committee ?? null, i.last_stage ?? null, i.url ?? null, i.bocg_url ?? null, i.conclusion_stage_start ?? null, i.approved ?? null, i.approval_url ?? null],
  })));
}

// --- Presupuestos -----------------------------------------------------------------------------------------------

export const anosPresupuestos = (): string[] => (loadPresupuestosIndex()?.years ?? []).map((y: any) => String(y.year));

function presupuesto(ano: string) {
  const p = loadPresupuesto(ano);
  if (!p) return null;
  const y = (loadPresupuestosIndex()?.years ?? []).find((x: any) => String(x.year) === ano) ?? {};
  // Árbol en corto: [código, nombre, importe, hijos].
  const nodo = (n: any): unknown => [n.code ?? null, n.name, n.amount, (n.children ?? []).map(nodo)];
  return {
    ano: p.year, estado: p.status, ley: p.law ?? y.law ?? null, prorroga_de: p.extended_from ?? null, alcance: p.scope, incluye_seguridad_social: !!p.includes_social_security,
    fuente: p.source, fuente_url: p.source_url, total: p.total,
    total_sin_seguridad_social: p.total_without_social_security ?? y.total_without_social_security ?? (p.includes_social_security ? null : p.total),
    politicas: (p.by_policy?.children ?? []).map(nodo), ministerios: (p.by_ministry?.children ?? []).map(nodo),
  };
}

// --- Noticias ---------------------------------------------------------------------------------------------------

const HORAS_TITULARES = 30;
const MAX_TITULARES = 3500;

function noticias() {
  const m = loadMedios();
  const h = loadHistorias();
  if (!m) return null;
  const ids: string[] = (m.outlets ?? []).map((o: any) => o.id);
  const stories: any[] = (h?.stories ?? []).slice().sort((a: any, b: any) => b.outlets - a.outlets || (a.last_seen < b.last_seen ? 1 : -1));
  return {
    updated_at: h?.updated_at ?? m.updated_at, metodo: m.method,
    medios: (m.outlets ?? []).map((o: any) => ({
      id: o.id, nombre: o.name, web: o.url, tipo: o.kind, ambito: o.scope, region: o.region_name ?? null,
      orientacion: typeof o.leaning_score === 'number' ? o.leaning_score : null, tramo: o.leaning ?? null, base: o.leaning_basis ?? null, respuestas: o.leaning_n ?? null,
      orientacion_poblacion: typeof o.population_score === 'number' ? o.population_score : null, fuente: o.leaning_source ?? null,
    })),
    historias: stories.map((s) => [s.id, s.title, s.topic, s.outlets, s.first_seen, s.last_seen, [...new Set<number>(s.items.map((it: any) => ids.indexOf(it.outlet)))].filter((k) => k >= 0)]),
    // Lo mismo que el lateral «Puntos ciegos» de /noticias/ (src/lib/news-lados.ts).
    lados: { cortes: [CORTE_IZQUIERDA, CORTE_DERECHA], medios_por_lado: mediosPorLado(m.outlets ?? []) },
    puntos_ciegos: (() => {
      const pc = puntosCiegos(h?.stories ?? [], loadTitulares()?.items ?? [], m.outlets ?? []);
      // Solo las que publica /noticias/ llevan ancla (igual que el lateral de la página): `en_pagina`.
      const enPagina = new Set(storiesOnPage().map((s: any) => s.id));
      const fila = (p: any) => ({ id: p.id, noticia: p.title, tema: p.topic, ultima_vez: p.last_seen, medios: p.medios, por_lados: p.lados, en_pagina: enPagina.has(p.id) });
      return { explicacion: PUNTOS_CIEGOS.explicacion, sin_medios_de_la_izquierda: pc.izquierda.slice(0, 10).map(fila), sin_medios_de_la_derecha: pc.derecha.slice(0, 10).map(fila) };
    })(),
  };
}

function historiasLineas() {
  const ids: string[] = (loadMedios()?.outlets ?? []).map((o: any) => o.id);
  const enPagina = new Set(storiesOnPage().map((s: any) => s.id));
  const byId = new Map<string, any>((loadMedios()?.outlets ?? []).map((o: any) => [o.id, o]));
  return lineas((loadHistorias()?.stories ?? []).map((s: any) => ({
    meta: [s.id, s.topic, s.outlets, cobertura(ladosDeHistoria(s, byId))],
    busca: `${s.title} ${s.items.map((it: any) => it.title).join(' ')}`,
    reg: [s.id, s.title, s.topic, s.first_seen, s.last_seen, s.items.map((it: any) => [ids.indexOf(it.outlet), it.title, it.url, it.published_at, (it.also_in ?? []).map((o: string) => ids.indexOf(o)).filter((k: number) => k >= 0)]), enPagina.has(s.id) ? 1 : 0, newsContext(s.items.map((it:any)=>it.title)), ladosDeHistoria(s, byId)],
  })));
}

function titularesLineas() {
  const ids: string[] = (loadMedios()?.outlets ?? []).map((o: any) => o.id);
  const all: any[] = (loadTitulares()?.items ?? []).slice().sort((a: any, b: any) => (a.published_at < b.published_at ? 1 : -1));
  const tope = all.length ? Date.parse(all[0].published_at) - HORAS_TITULARES * 3600_000 : 0;
  return lineas(all.filter((it) => Date.parse(it.published_at) >= tope && ids.includes(it.outlet)).slice(0, MAX_TITULARES).map((it) => ({
    meta: [it.outlet, it.published_at],
    busca: it.title,
    reg: [ids.indexOf(it.outlet), it.title, it.url, it.published_at],
  })));
}

// --- Contratos y subvenciones ----------------------------------------------------------------------------------

function contratos() {
  const c = loadContratos();
  const s = loadSubvenciones();
  // Doce meses de adjudicaciones (contratacion_placsp.py), sin los municipios, que van en la ficha de cada uno.
  const p = readData<any>('contratos/placsp.json');
  return {
    contratacion: p ? (({ municipios, ...resto }) => resto)(p) : null,
    // De qué meses es la lista de mayores contratos (contratos-mayores.txt): se completa mes a mes hacia atrás.
    mayores: ((m) => (m ? { desde: m.desde, hasta: m.hasta, meses: m.meses } : null))(readData<any>('contratos/placsp-mayores.json')),
    contratos: c ? {
      updated_at: c.updated_at, fuente: c.source, fuente_url: c.source_url, licitaciones: (c.tenders ?? []).length, adjudicado: c.awarded ?? null,
      // Solo empresas y entidades: de una persona no se publica el nombre.
      adjudicatarios: (c.top_winners ?? []).filter((w: any) => isEntity(w.id)).map((w: any) => ({ nombre: w.name, importe: w.amount, adjudicaciones: w.awards })),
    } : null,
    subvenciones: s ? {
      updated_at: s.updated_at, fuente: s.source, fuente_url: s.source_url, aviso_legal: s.legal_url ?? null,
      convocatorias_por_ano: s.calls_by_year ?? [],
      convocatorias: (s.recent_calls ?? []).map((x: any) => ({ titulo: x.title, fecha: x.date, nivel: x.level, organo: x.body, url: x.url })),
      mayores_concesiones: (s.largest_grants ?? []).map((x: any) => ({ fecha: x.date, beneficiario: x.beneficiary, importe: x.amount, convocatoria: x.call, nivel: x.level, organo: x.body, url: x.url })),
      mayores_beneficiarios: (s.top_beneficiaries ?? []).map((y: any) => ({ ano: y.year, lista: (y.items ?? []).slice(0, 30).map((b: any) => [b.name, b.amount]) })),
    } : null,
  };
}

function licitacionesLineas() {
  return lineas((loadContratos()?.tenders ?? []).map((t: any) => {
    const ganadores = (t.awards ?? []).filter((a: any) => isEntity(a.winner_id) && a.winner).map((a: any) => a.winner);
    return {
      meta: [t.status, String(t.updated).slice(0, 10), t.awards?.length ? 1 : 0],
      busca: `${t.title} ${t.body} ${ganadores.join(' ')}`,
      reg: [t.id, t.title, t.body, t.amount ?? null, t.status_label ?? t.status, t.updated, t.url, awardText(t), t.awarded_amount ?? null, (t.awards ?? []).reduce((n: number, a: any) => Math.max(n, a.offers ?? 0), 0) || null],
    };
  }));
}

/** Los mayores contratos de los doce últimos meses (contratacion_placsp.py): una línea por contrato, de mayor a menor importe,
 * con los de España, los de cada ayuntamiento y los de los órganos que más adjudican, sin repetir. En `meta`, el código del
 * municipio (para filtrar por ayuntamiento) y si es de los 50 mayores de España. */
function mayoresContratosLineas() {
  const d = readData<any>('contratos/placsp-mayores.json');
  if (!d) return '';
  const vistos = new Map<string, [any, boolean]>();
  const poner = (x: any, espana = false) => {
    const k = `${x.organo}|${x.url || x.objeto}|${x.importe}`;
    const ya = vistos.get(k);
    if (ya) ya[1] ||= espana; else vistos.set(k, [x, espana]);
  };
  for (const x of d.espana ?? []) poner(x, true);
  for (const l of Object.values<any[]>(d.municipios ?? {})) for (const x of l) poner(x);
  for (const o of d.organos ?? []) for (const x of o.contratos) poner(x);
  const filas = [...vistos.values()].sort((a, b) => b[0].importe - a[0].importe);
  return lineas(filas.map(([x, espana]) => ({
    meta: [x.municipio ?? '', espana ? 1 : 0],
    busca: `${x.objeto} ${x.organo} ${x.empresas} ${x.nombre_municipio ? `ayuntamiento de ${x.nombre_municipio}` : ''}`,
    reg: [x.importe, x.objeto, x.organo, x.empresas, x.fecha, x.url, x.nombre_municipio ?? null, x.menor ? 1 : 0],
  })));
}

// --- Apartados con datos propios: demografía, ejecución de la inversión y alquiler ---------------------------

/** España frente a la OCDE y el G20: cada indicador con su clasificación ya hecha y las cifras ya escritas. */
function mundo() {
  const c = loadMundo();
  if (!c) return null;
  return {
    updated_at: c.updated_at, nota: c.nota, paises: Object.keys(c.paises).length,
    indicadores: rankingsMundo().map((r) => {
      const i = r.ind;
      return {
        k: i.k, n: i.name, u: i.unit, d: i.decimals, b: i.better, tema: i.tema, src: i.source, url: i.source_url, nota: i.nota ?? null, web: EN_LA_WEB[i.k] ?? null,
        y: r.year, es: r.es.v, est: valorM(r.es.v, i), pos: r.pos, total: r.total, puesto: puestoTexto(r),
        refs: r.refs.map((x) => ({ k: x.k, n: x.k === 'OCDE' ? 'Media de la OCDE' : x.name, v: x.v, t: valorM(x.v, i), y: x.year, propia: x.propia ?? null })),
        rows: r.rows.map((x) => [x.name, x.v, valorM(x.v, i), x.year]),
        serie: i.series.ESP, ocde: i.series.OCDE ?? null,
      };
    }),
  };
}

function temas() {
  const al = readData<any>('vivienda/propiedad-alquiler.json');
  const gen = readData<any>('energia/generacion.json');
  return {
    demografia: readData<any>('demografia/demografia.json') ?? null,
    ejecucion: loadInfraEjecucion() ?? null,
    mundo: mundo(),
    impuestos: datosImpuestos(),
    // Precios y mercados del día (/mercados/del-dia/): lo mismo que la página, sin las series (están en cada indicador).
    precios_dia: (() => {
      const P = preciosDelDia();
      return { grupos: P.grupos.map((g) => ({ titulo: g.titulo, fichas: g.fichas.map(({ serie, mini, ...f }) => f) })), extras: P.extras, sin_diario: SIN_DIARIO };
    })(),
    previsiones: loadPrevisiones(),
    inflacion: (() => {
      const h = readData<any>('inflacion/hogares.json');
      const c = readData<any>('inflacion/cestas.json');
      if (!h) return null;
      const muestra = Object.fromEntries((c?.groups ?? []).map((g: any) => [g.key, { muestra: g.muestra, hogares: g.hogares, gasto_mes: g.gasto_mes }]));
      return { ...h, cats: c?.cats ?? [], muestra, epf_year: c?.year ?? h.cestas_year };
    })(),
    costeVida: readData<any>('inflacion/coste-vida.json') ?? null,
    inflacion_mapa: inflacionMapa(),
    // Lo que se lleva el alquiler: cruces propios con los microdatos de la Encuesta de Condiciones de Vida (último año).
    ecv: (() => {
      const e = readData<any>('vivienda/ecv-alquiler.json');
      if (!e) return null;
      const { anos, ...resto } = e;
      return { ...resto, datos: anos[e.ultimo], anos: Object.keys(anos), ccaa: CCAA };
    })(),
    generacion: gen ? { ...gen, regions: (gen.regions ?? []).map((r: any) => ({ ...r, corto: CCAA[r.code] ?? r.name })) } : null,
    censoViviendas: readData<any>('vivienda/censo-viviendas.json') ?? null,
    alquiler: al ? { ...al, censo2021: al.censo2021 ? { ...al.censo2021, provincias: (al.censo2021.provincias ?? []).map((p: any) => ({ ...p, name: PROVINCIAS[p.code] ?? p.code })) } : null } : null,
  };
}

/** El mapa de la inflación (/inflacion/) y lo que necesita «Tu inflación»: la subida de cada grupo del IPC en cada
 * provincia y comunidad el último mes con todas las provincias, las cestas de cada tipo de hogar y el adelanto del INE. */
function inflacionMapa() {
  const mapa = loadMapa();
  if (!mapa) return null;
  const t = mapa.last;
  const tasas = (level: 'ccaa' | 'prov') => {
    const out: Record<string, Record<string, number>> = {};
    for (const g of mapa.groups) for (const [c, v] of Object.entries(g[level][t] ?? {})) (out[c] ??= {})[g.cod] = v;
    return out;
  };
  // El adelanto del INE (solo para toda España) cuando es de un mes posterior al del mapa, como en la página.
  const serie = loadSeries('ipc-general');
  const ultimo = serie.points[serie.points.length - 1];
  const adelanto = ultimo && ultimo.t > t ? { t: ultimo.t, v: ultimo.v, estado: serie.estado?.[ultimo.t] ?? null } : null;
  const pubs = adelanto ? (loadCalendario()?.publicaciones ?? []).filter((p) => p.periodo === adelanto.t && p.ids.includes('ipc-general')) : [];
  const cestas = loadCestas();
  return {
    t, grupos: mapa.groups.map((g) => ({ id: g.id, cod: g.cod, corto: g.short, nombre: g.name })),
    es: Object.fromEntries(mapa.groups.filter((g) => t in g.es).map((g) => [g.cod, g.es[t]])),
    ccaa: tasas('ccaa'), prov: tasas('prov'), nombres: mapa.names,
    adelanto: adelanto ? { ...adelanto, publicado: pubs.find((p) => /adelant/i.test(p.nombre))?.inicio ?? null, definitivo: pubs.find((p) => !/adelant/i.test(p.nombre))?.inicio ?? null } : null,
    cestas: (cestas?.groups ?? []).map((c) => ({ clave: c.key, nombre: c.name, cat: c.cat, gasto: gastoPorGrupo(c) })), epf: cestas?.year ?? null,
  };
}

/** Los textos con IA de cada ficha de indicador (los mismos que enseña la web, marcados como tales). */
function iaIndicadores() {
  return Object.fromEntries(loadCatalog().map(i => [i.id, resumenDeFicha(i)]));
}

// --- Panorama, glosario y erratas ------------------------------------------------------------------------------

function panorama() {
  const cat = loadCatalog().filter((i) => !HIDDEN.has(i.id));
  const ids = new Set(cat.map((i) => i.id));
  const ia = loadIaSecciones();
  const semana = loadIaSemana();
  const principales = (slug: string): string[] => {
    const sp = SECTION_PAGES[slug];
    const lista = sp ? [sp.main, ...(sp.groups ?? []).flatMap((g) => g.ids.slice(0, 2))] : cat.filter((i) => i.section === slug).map((i) => i.id);
    return [...new Set(lista)].filter((id) => ids.has(id)).slice(0, 6);
  };
  return {
    portada: PORTADA.filter((id) => ids.has(id)),
    semana: semana?.headlines.length ? { ...semana, titular: semana.headline, desde: null, puntos: semana.points.map((p) => ({ texto: p.text, id: p.id, tipo: p.kind, valido_hasta: p.valid_until })) } : null,
    secciones: SECTIONS.map((s) => ({ id: s.slug, nombre: s.name, de_que_va: s.lead, especial: SPECIAL.has(s.slug), resumen: ia[s.slug]?.text ?? (SPECIAL.has(s.slug) ? null : resumenDeSeccion(cat.filter((i) => i.section === s.slug))), resumen_automatico: !ia[s.slug], principales: SPECIAL.has(s.slug) ? [] : principales(s.slug) })),
  };
}


function glosario() {
  return { terminos: TERMS.map((t) => ({ id: t.slug, termino: t.term, texto: t.text, ver: t.see ?? null, pagina: t.page ?? null })) };
}

function erratas() {
  const e = readData<any>('erratas/erratas.json');
  const r = readData<any>('erratas/revisiones.json');
  return { erratas: e?.entradas ?? [], revisiones: { actualizado: r?.actualizado ?? null, explicacion: r?.explicacion ?? null, entradas: r?.entradas ?? [] } };
}

// --- La lista de ficheros ---------------------------------------------------------------------------------------

// --- Nueva legislatura y seguimiento del Gobierno (/legislatura/) ------------------------------------------

function legislatura() {
  const S = seguimiento();
  if (!S) return null;
  const d = (x: Dato) => ({
    id: x.id, nombre: x.nombre, texto: `${x.valor} (${periodLabel(x.ultimo.t)}${x.estado ? ', ' + x.estado : ''})`, ...(x.estado ? { estado: x.estado } : {}), valor: x.ultimo.v, unidad: x.unidad, periodo: x.ultimo.t,
    ...(datoAntiguo(x.ultimo.t) ? { antiguedad: `Dato de ${periodLabel(x.ultimo.t)}: es el último que ha publicado la fuente, ${haceCuanto(x.ultimo.t)}.` } : {}),
    punto_de_partida: S.inicio ? { texto: `${x.valor_partida} (${periodLabel(x.partida.t)}${x.estado_partida ? ', ' + x.estado_partida : ''})`, ...(x.estado_partida ? { estado: x.estado_partida } : {}), valor: x.partida.v, periodo: x.partida.t } : null,
    cambio_desde_la_toma_de_posesion: x.cambio?.texto ?? null,
    fuente: x.fuente, fuente_url: x.fuente_url ?? null, enlace: x.enlace,
    ...(x.fotocasa ? { como_decirlo: 'Según el Índice Inmobiliario Fotocasa: precio de los anuncios, no dato oficial.' } : {}),
  });
  return {
    updated_at: S.L.updated_at, legislatura: S.L.legislatura, elecciones: S.L.elecciones, convocatoria: S.L.convocatoria,
    inicio_gobierno: S.inicio, en_funciones_desde: S.funciones?.desde ?? null, paso_actual: S.proximo?.id ?? null,
    pasos: S.L.pasos.map((p) => ({ ...p, que_es: EXPLICA[p.id] ?? null })), regla_dos_meses: REGLA_DOS_MESES, espera: S.L.espera, espera_fuente: S.L.espera_fuente, boe_leido_hasta: S.L.boe_leido_hasta,
    marcador: S.marcador.map(d), contadores: S.contadores,
    normas: S.normas.slice(0, 40).map((n: any) => ({ titulo: n.title, tipo: n.kind, publicada: n.published ?? n.date, boe: n.url })),
    ministerios: S.ministerios.map((m) => ({ ministerio: m.ministerio, titular: m.quien, partido: m.partido, cargo: m.cargo, en_funciones: m.en_funciones, nota: m.nota ?? null, sin_datos: m.sin_datos, datos: m.datos.map(d) })),
    diario: S.diario.slice(0, 60).map(({ ref, ...e }) => e),
  };
}

/** Cada fichero de /mcp-datos/ que no es de indicadores, con la función que lo escribe. */
// --- Parámetros oficiales ---------------------------------------------------------------------------------------

/** Lo que enseña /parametros/, sin el estado interno de la lectura del BOE salvo los tipos de cada mes (la serie). */
function parametros() {
  const d = readData<Parametros>('parametros/parametros.json');
  if (!d) return { parametros: [] };
  const tipos = d.boe?.tipos ?? {};
  const meses = Object.keys(tipos).sort().slice(-24);
  return {
    updated_at: d.updated_at, nota: d.nota, boe_leido_hasta: d.boe?.leido_hasta ?? null, europa_smi: d.europa_smi,
    parametros: d.parametros,
    tipos_por_mes: Object.fromEntries(['irph', 'euribor_12m', 'irs_5', 'zona_euro'].map((k) => [k.replace('_', '-'), meses.filter((m) => tipos[m][k]).map((m) => [m, tipos[m][k].valor])])),
  };
}

// --- Catálogo del INE y Eurostat (consultas directas) ------------------------------------------------------

/**
 * Qué indicadores de la web salen de cada tabla del INE, serie del INE o conjunto de Eurostat, para que las
 * consultas directas remitan al dato ya revisado cuando existe. Sale de las direcciones de las fuentes del catálogo.
 */
function curadosPorFuente() {
  const out = { ine_tablas: {} as Record<string, string[]>, ine_series: {} as Record<string, string[]>, eurostat: {} as Record<string, string[]>, bde: {} as Record<string, string[]>, bde_series: {} as Record<string, string[]> };
  const pon = (m: Record<string, string[]>, k: string, id: string) => { if (!(m[k] ??= []).includes(id)) m[k].push(id); };
  for (const i of loadCatalog().filter((x) => !HIDDEN.has(x.id))) {
    const urls = [i.source_url ?? '', ...((i as any).series ?? []).map((s: any) => s.url ?? '')];
    for (const sr of (i as any).series ?? []) if (sr.org === 'Banco de España' && sr.code) pon(out.bde_series, String(sr.code).split(' ')[0], i.id);
    for (const u of urls) {
      const t = u.match(/ine\.es\/jaxiT3\/Tabla\.htm\?t=(\d+)/) ?? u.match(/DATOS_TABLA\/(\d+)/);
      if (t) pon(out.ine_tablas, t[1], i.id);
      const s = u.match(/DATOS_SERIE\/([A-Z0-9]+)/);
      if (s) pon(out.ine_series, s[1], i.id);
      const e = u.match(/eurostat\/api\/dissemination\/statistics\/1\.0\/data\/([a-z0-9_]+)/i);
      if (e) pon(out.eurostat, e[1].toLowerCase(), i.id);
      const b = u.match(/bde\.es\/webbe\/es\/estadisticas\/compartido\/datos\/csv\/(be[0-9a-z]+)\.csv/i);
      if (b) pon(out.bde, b[1].toLowerCase(), i.id);
    }
  }
  return out;
}

/**
 * Las tablas del INE y los conjuntos de Eurostat en líneas, para `buscar_catalogo` (data/catalogo-fuentes/). Para que
 * el fichero pese poco, el nombre de la operación o del tema va una sola vez en catalogo-meta.json.
 */
function catalogoLineas() {
  const c = readData<any>('catalogo-fuentes/catalogo.json');
  if (!c) return '';
  const cur = curadosPorFuente();
  const ops: Record<string, string> = c.ine_operaciones ?? {};
  const filas: Linea[] = [];
  for (const [id, nombre, op, per, cerrada] of c.ine ?? []) {
    filas.push({ meta: ['ine', per, cerrada ? 1 : 0], busca: `${nombre} ${ops[op] ?? ''} ${op} ${id}`, reg: [String(id), nombre, op, per, cerrada ? 1 : 0, ...(cur.ine_tablas[id] ? [cur.ine_tablas[id]] : [])] });
  }
  for (const [cod, titulo, tema] of c.eurostat ?? []) {
    filas.push({ meta: ['eurostat', '', 0], busca: `${titulo} ${c.eurostat_temas?.[tema] ?? ''} ${cod}`, reg: [cod, titulo, tema, '', 0, ...(cur.eurostat[cod] ? [cur.eurostat[cod]] : [])] });
  }
  return lineas(filas);
}

/** Los cuadros del Boletín Estadístico del Banco de España en líneas, aparte para no cargar más el de INE y Eurostat. */
function catalogoBdeLineas() {
  const c = readData<any>('catalogo-fuentes/catalogo.json');
  if (!c?.bde) return '';
  const cur = curadosPorFuente();
  return lineas((c.bde as any[]).map(([cuadro, titulo, per, cerrado, n, palabras, ejemplos]) => ({
    meta: ['bde', per, cerrado ? 1 : 0],
    busca: `${cuadro} ${palabras}`,
    reg: [cuadro, titulo, n, per, cerrado ? 1 : 0, cur.bde[cuadro] ?? [], ejemplos],
  })));
}

function catalogoMeta() {
  const c = readData<any>('catalogo-fuentes/catalogo.json');
  return { ...curadosPorFuente(), ine_operaciones: c?.ine_operaciones ?? {}, eurostat_temas: c?.eurostat_temas ?? [], actualizado: readData<any>('catalogo-fuentes/estado.json')?.comprobado ?? null };
}

export function ficherosMcp(): Map<string, () => string> {
  const f = new Map<string, () => string>();
  f.set('gobierno.json', () => json(gobierno()));
  f.set('legislatura.json', () => json(legislatura()));
  f.set('votaciones.json', () => json(votacionesResumen()));
  f.set('votaciones.txt', votacionesLineas);
  f.set('elecciones.json', () => json(elecciones()));
  f.set('elecciones-otras.json', () => json(eleccionesOtras()));
  for (const e of fechasElecciones()) {
    f.set(`elecciones/${e.fecha}.json`, () => json(eleccionTerritorios(e.fecha)));
    if (e.muni) for (const pv of Object.keys(PROVINCIAS)) f.set(`elecciones/${e.fecha}-${pv}.json`, () => json(eleccionMunicipios(e.fecha, pv)));
  }
  f.set('encuestas.json', () => json(encuestas()));
  f.set('encuestas.txt', encuestasLineas);
  f.set('cis.json', () => json(cis()));
  for (const id of idsCis()) f.set(`cis/${id}.json`, () => json(barometro(id)));
  f.set('leyes.json', () => json(leyes()));
  f.set('leyes.txt', leyesLineas);
  for (const a of anosLeyes()) f.set(`leyes/${a}.json`, () => json(leyesDelAno(a)));
  f.set('tramitacion.json', () => json(tramitacion()));
  f.set('tramitacion.txt', tramitacionLineas);
  f.set('presupuestos.json', () => json(loadPresupuestosIndex() ?? { years: [] }));
  for (const a of anosPresupuestos()) f.set(`presupuestos/${a}.json`, () => json(presupuesto(a)));
  f.set('noticias.json', () => json(noticias()));
  f.set('historias.txt', historiasLineas);
  f.set('titulares.txt', titularesLineas);
  f.set('contratos.json', () => json(contratos()));
  f.set('licitaciones.txt', licitacionesLineas);
  f.set('contratos-mayores.txt', mayoresContratosLineas);
  f.set('temas.json', () => json(temas()));
  f.set('ia-indicadores.json', () => json(iaIndicadores()));
  f.set('calculadoras.json', () => {
    const d = datosCalculadoras();
    return json({ ...d.cfg, t: { ipc: d.ipcLast?.t ?? null, euribor: d.eurLast?.t ?? null, m2: d.m2Last?.t ?? null, salario: d.salLast?.t ?? null, euribor_hace_un_ano: d.eurPrev?.t ?? null, euribor_max: d.eurMax?.t ?? null, euribor_min: d.eurMin?.t ?? null }, superficie: d.SURFACE, por_defecto: d.defYear, piso_en_anos: d.ratio.map((p) => [p.t, p.v]), recibo: readData('impuestos/gasto-funciones.json') });
  });
  // Actividades de clase de /docentes/: el texto y la solución con las cifras de hoy, las mismas que la página.
  f.set('docentes.json', () => json({ actividades: docentesMcp(), guias: guiasMcp(), ia_en_clase: IA_EN_CLASE }));
  // Sala de prensa: la guía de los diez errores (con el último dato) y el kit sobre la web, los mismos que /prensa/errores/ y /prensa/kit/.
  f.set('prensa.json', () => json(prensaMcp()));
  // Historias con datos cruzados (/historias/…): lo mismo que enseña la página, con los puntos como [código, nombre, enlace, x, y, habitantes].
  f.set('profesionales.json', () => json({guias:guias.map(g=>({
    perfil:g.perfil,tarea:g.titulo,ejemplo:g.consulta,precaucion:g.cuidado,
    enlace:'https://comovaespana.es'+rutaGuia(g.id),plantilla:'https://comovaespana.es/profesionales/'+g.id+'.xlsx',
  }))}));
  f.set('cruces.json', () => json(cruces()));
  f.set('historias.json', () => json({
    minimo_habitantes: CIUDAD_MIN,
    historias: historias().map((h) => ({
      id: h.id, tema: h.tema, publicada: h.publicada, href: h.href, titular: h.titular, entradilla: h.entradilla, hechos: h.hechos, medida: h.medida, ayuda: h.ayuda, notas: h.notas, fuentes: h.fuentes, r: Math.round(h.r * 1000) / 1000, lineal: Math.round(h.lineal * 1000) / 1000, tramo: h.tramo,
      x: { id: h.x.id, nombre: h.x.nombre, unidad: h.x.unidad, con: h.x.con, dec: h.x.dec, t: h.x.t, periodo: h.x.periodo, fuente: h.x.fuente, fuente_url: h.x.fuenteUrl, mediana: h.medianaX },
      y: { id: h.y.id, nombre: h.y.nombre, unidad: h.y.unidad, con: h.y.con, dec: h.y.dec, t: h.y.t, periodo: h.y.periodo, fuente: h.y.fuente, fuente_url: h.y.fuenteUrl, mediana: h.medianaY },
      sin_dato: h.sinDato, puntos: h.puntos.map((p) => [p.codigo, p.nombre, p.href, p.x, p.y, p.pob]),
    })),
  }));
  f.set('panorama.json', () => json(panorama()));
  f.set('glosario.json', () => json(glosario()));
  // Ficha técnica de cada indicador (fuente y códigos, tratamiento, publicación y recogida, territorios, web y MCP), por
  // sección: la misma que enseña /glosario/ y que da `glosario` con `indicador`.
  for (const sec of new Set(fichasTecnicas().map((x) => x.seccion.slug))) f.set(`fichas-tecnicas/${sec}.json`, () => json(fichasTecnicas().filter((x) => x.seccion.slug === sec)));
  f.set('parametros.json', () => json(parametros()));
  f.set('previsiones.json', () => json(readData('previsiones/previsiones.json')));
  f.set('trafico-24h.json', () => json(readData('trafico/fallecidos-24h.json')));
  f.set('accidentes-avance.json', () => json(readData('trabajo/accidentes-avance.json')));
  f.set('precios-origen.json', () => json(readData('alimentos/precios-origen.json')));
  f.set('origen-mercas.json', () => json(readData('alimentos/origen-mercas.json')));
  f.set('consumo-hogares.json', () => json(readData('alimentos/consumo-hogares.json')));
  f.set('clima-provincias.json', () => json(climaProvincias()));
  f.set('catalogo.txt', catalogoLineas);
  f.set('ocu.json', () => json(ocuPublicData('mcp')));
  f.set('ocu-web.json', () => json(ocuPublicData('web')));
  f.set('catalogo-meta.json', () => json(catalogoMeta()));
  f.set('catalogo-bde.txt', catalogoBdeLineas);
  f.set('sequia.json', () => json(readData('agua/sequia.json')));
  f.set('incendios-mayores.json', () => json(readData('medio-ambiente/incendios-effis/mayores.json')));
  f.set('riesgos-naturales.json', () => json({ danos: danosNaturales(), zonas: zonasInundables() }));
  f.set('terremotos.json', () => json(readData('medio-ambiente/terremotos.json')));
  f.set('importaciones-origen.json', () => json(readData('energia/importaciones-origen.json')));
  f.set('presupuesto-ue.json', () => json(readData('europa/presupuesto-ue.json')));
  f.set('corrupcion-trimestres.json', () => json(readData('justicia/corrupcion-trimestres.json')));
  f.set('fondos-cohesion.json', () => json(readData('europa/fondos-cohesion.json')));
  f.set('victimas-mortales.json', () => json(readData('igualdad/victimas-mortales.json')));
  f.set('zonas-tensionadas.json', () => json(readData('vivienda/zonas-tensionadas.json')));
  f.set('embalses.json', () => json(readData('agua/embalses.json')));
  f.set('comercio-socios.json', () => json(readData('comercio/socios.json')));
  f.set('telecom-operadores.json', () => json(readData('telecom/operadores.json')));
  f.set('proyecciones.json', () => json(readData('demografia/proyecciones.json')));
  f.set('aeropuertos.json', () => json(readData('transporte/aeropuertos.json')));
  f.set('puertos.json', () => json(readData('transporte/puertos.json')));
  f.set('fondos-recuperacion.json', () => json(readData('europa/fondos-recuperacion.json')));
  f.set('puntualidad-renfe.json', () => json(readData('transporte/puntualidad-renfe.json')));
  f.set('vacunacion-sivamin.json', () => json(readData('salud/vacunacion-sivamin.json')));
  // Sin `ediciones`, que es la copia de cada boletín que guarda el script para no volver a bajarlo.
  f.set('personal-administraciones.json', () => { const p = readData<any>('empleo/personal-administraciones.json'); if (p) delete p.ediciones; return json(p); });
  f.set('parlamento-europeo.json', () => json(readData('europa/parlamento-europeo.json')));
  f.set('regiones-ue.json', () => json(readData('europa/regiones-ue.json') ?? { nuts_ccaa: {}, indicadores: [] }));
  f.set('erratas.json', () => json(erratas()));
  f.set('cambios-web.json', () => json({ cambios: loadCambios().map((c) => ({ ...c, tipo_texto: TIPOS[c.tipo].nombre })) }));
  return f;
}
