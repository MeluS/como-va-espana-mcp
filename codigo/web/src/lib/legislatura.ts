// Nueva legislatura y seguimiento del Gobierno (/legislatura/ y la herramienta `seguimiento_del_gobierno` del MCP).
// Pedido el 3-12-2026: «la página donde haremos el seguimiento con datos de todo su gobierno».
//
// - Los pasos hasta tener Gobierno salen de data/gobierno/legislatura.json (ingest/politica/legislatura.py, que lee
//   el BOE cada noche y cada mañana).
// - El marcador toma como punto de partida el último dato publicado de un periodo que acaba antes del día en que el
//   presidente toma posesión, y lo compara con el último publicado. Mientras no hay Gobierno, el punto de partida es
//   el último dato. No se atribuyen causas: los datos de un área no dependen solo de su ministerio.
// - Los datos de cada ministerio se eligen por el nombre del ministerio, para que sirvan aunque el nuevo Gobierno
//   cambie la estructura (un ministerio «de Hacienda y Función Pública» suma las dos áreas).
import { readData, loadCatalog, loadSeries, loadGobierno, loadLeyes, loadCongreso, type Indicator } from './data';
import { loadHistorial } from './historial';
import { loadFotocasa, fcSerie, FC_NAME } from './fotocasa';
import { finPeriodo, fmtNumber, periodLabel, shortValue, type Point } from './format';

export const RUTA = '/legislatura/';
export const ALQUILER = 'alquiler-fotocasa';

/** El marcador: los mismos doce datos para todo el mandato. */
export const MARCADOR = ['tasa-paro', 'afiliados-ss', 'paro-registrado', 'ipc-general', 'pib-variacion-anual', 'deuda-pib',
  'deficit-pib', 'salario-minimo', 'pension-media', ALQUILER, 'precio-vivienda-m2', 'euribor-12m'];

/** Datos de cada área, por palabras del nombre del ministerio. */
export const AREAS: { clave: string; busca: RegExp; nombre: string; datos: string[] }[] = [
  { clave: 'presidencia-gobierno', busca: /^Presidencia del Gobierno$/, nombre: 'Presidencia del Gobierno', datos: ['tasa-paro', 'pib-variacion-anual'] },
  { clave: 'economia', busca: /Econom[ií]a(?! Social)|Comercio|Empresa/, nombre: 'Economía', datos: ['pib-variacion-anual', 'euribor-12m', 'pib-exportaciones'] },
  { clave: 'trabajo', busca: /Trabajo/, nombre: 'Trabajo', datos: ['afiliados-ss', 'paro-registrado', 'salario-minimo'] },
  { clave: 'transicion', busca: /Transición Ecológica|Medio Ambiente|Energía|Reto Demográfico/, nombre: 'Transición ecológica', datos: ['generacion-renovable-ree', 'emisiones-gei'] },
  { clave: 'exteriores', busca: /Exteriores/, nombre: 'Exteriores', datos: [] },
  { clave: 'justicia', busca: /Justicia/, nombre: 'Justicia', datos: ['justicia-asuntos-pendientes'] },
  { clave: 'defensa', busca: /Defensa/, nombre: 'Defensa', datos: ['gasto-defensa-pib'] },
  { clave: 'hacienda', busca: /Hacienda/, nombre: 'Hacienda', datos: ['deuda-pib', 'deficit-pib', 'recaudacion-total'] },
  { clave: 'interior', busca: /Interior/, nombre: 'Interior', datos: ['criminalidad-tasa'] },
  { clave: 'transportes', busca: /Transportes|Movilidad|Fomento/, nombre: 'Transportes', datos: ['inversion-transporte-pib'] },
  { clave: 'educacion', busca: /Educación|Formación Profesional/, nombre: 'Educación', datos: ['abandono-escolar'] },
  { clave: 'industria', busca: /Industria/, nombre: 'Industria', datos: ['produccion-industrial'] },
  { clave: 'turismo', busca: /Turismo/, nombre: 'Turismo', datos: ['turistas-internacionales', 'gasto-turistico', 'pernoctaciones-hoteleras'] },
  { clave: 'agricultura', busca: /Agricultura|Pesca|Alimentación/, nombre: 'Agricultura', datos: ['ipc-grupo-alimentos', 'ocupados-agricultura'] },
  { clave: 'territorial', busca: /Política Territorial|Memoria Democrática/, nombre: 'Política territorial', datos: [] },
  { clave: 'vivienda', busca: /Vivienda/, nombre: 'Vivienda', datos: [ALQUILER, 'compraventas-vivienda'] },
  { clave: 'cultura', busca: /Cultura/, nombre: 'Cultura', datos: ['ipc-grupo-ocio'] },
  { clave: 'sanidad', busca: /Sanidad/, nombre: 'Sanidad', datos: ['espera-quirurgica-dias', 'espera-consultas-dias'] },
  { clave: 'derechos-sociales', busca: /Derechos Sociales|Consumo|Agenda 2030/, nombre: 'Derechos sociales', datos: ['riesgo-pobreza', 'gini'] },
  { clave: 'ciencia', busca: /Ciencia|Universidades|Innovación/, nombre: 'Ciencia', datos: ['gasto-id-pib'] },
  { clave: 'igualdad', busca: /Igualdad/, nombre: 'Igualdad', datos: [] },
  { clave: 'seguridad-social', busca: /Seguridad Social|Inclusión|Migraciones/, nombre: 'Seguridad Social', datos: ['pension-media', 'pensiones-numero'] },
  { clave: 'funcion-publica', busca: /Función Pública|Transformación Digital/, nombre: 'Función pública', datos: ['empleados-publicos'] },
  { clave: 'infancia', busca: /Juventud|Infancia/, nombre: 'Infancia', datos: ['pobreza-infantil'] },
];

const SIN_DATOS = 'Sin estadística oficial periódica de su área: se siguen sus normas en el BOE.';
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export type Paso = { id: string; nombre: string; fecha?: string; hora?: string; previsto?: boolean; estado: 'hecho' | 'ahora' | 'pendiente'; fuente: string; url?: string; candidato?: string; resultado?: string; quien?: string };
export type Leg = {
  updated_at: string; legislatura: string; elecciones: string; convocatoria: { boe: string; titulo: string; url: string };
  en_funciones_desde: string | null; inicio_gobierno: string | null; paso_actual: string | null; pasos: Paso[];
  espera: { elecciones: string; fecha_elecciones: string; toma_de_posesion: string; dias: number; nota?: string }[];
  espera_fuente: string; boe_leido_hasta: string | null; boe: { id: string; fecha: string; tipo: string; titulo: string; url: string }[];
  fuente: string; fuente_url: string;
};
export type Dato = {
  id: string; nombre: string; unidad: string; decimales: number; fuente: string; fuente_url?: string; enlace: string;
  estado?: string; estado_partida?: string;
  partida: Point; ultimo: Point; valor: string; valor_partida: string;
  /** Cambio desde el punto de partida, solo si hay un dato posterior a la toma de posesión. */
  cambio: { v: number; texto: string } | null;
  fotocasa?: boolean;
};
/** `ref` dice de dónde sale cada entrada, para rehacerla en otra lengua (las páginas en inglés, catalán, gallego y euskera); el MCP no la da. */
export type RefEntrada = { paso?: string; elecciones?: true; boe?: string; norma?: string; dato?: string; t?: string; v?: number };
export type Entrada = { fecha: string; tipo: 'Elecciones' | 'Gobierno' | 'Ley' | 'Dato' | 'Congreso'; titulo: string; texto?: string; fuente: string; url?: string; ref?: RefEntrada };

/** Qué es cada paso, en una frase (la página y el MCP). */
export const EXPLICA: Record<string, string> = {
  elecciones: 'Se eligen los 350 diputados del Congreso y los senadores.',
  'en-funciones': 'El Gobierno cesa y sigue en funciones: solo despacha asuntos ordinarios y no puede presentar proyectos de ley ni Presupuestos (Ley 50/1997, del Gobierno, artículo 21).',
  resultados: 'La Junta Electoral Central publica en el BOE el resultado oficial y el reparto definitivo de escaños; hasta entonces vale el escrutinio provisional. En 2023 tardó 40 días.',
  constitucion: 'Toman posesión los diputados y senadores y cada cámara elige su Mesa y su presidencia.',
  consultas: 'El Rey recibe a los representantes de los grupos con escaños y, a través de la presidencia del Congreso, propone un candidato (Constitución, artículo 99.1).',
  investidura: 'El candidato necesita mayoría absoluta en la primera votación (176 síes) o, 48 horas después, más síes que noes (Constitución, artículo 99.3).',
  presidente: 'El Rey nombra al presidente por real decreto y este toma posesión. Aquí empieza a contar el marcador.',
  ministros: 'El presidente propone a los ministros, el Rey los nombra y se reúne el primer Consejo de Ministros.',
};
export const REGLA_DOS_MESES = 'Si pasan dos meses desde la primera votación de investidura sin que ningún candidato obtenga la confianza del Congreso, el Rey disuelve las Cortes y se repiten las elecciones (Constitución, artículo 99.5).';
export const NOMBRE_CORTO: Record<string, string> = { elecciones: 'Elecciones', 'en-funciones': 'En funciones', resultados: 'Resultados definitivos', constitucion: 'Cortes', consultas: 'Consultas del Rey', investidura: 'Investidura', presidente: 'Presidente', ministros: 'Ministros' };

export const loadLegislatura = () => readData<Leg>('gobierno/legislatura.json');

const dias = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const hoyIso = () => new Date().toISOString().slice(0, 10);
export const fechaCorta = (iso: string) => `${Number(iso.slice(8, 10))} ${MES[Number(iso.slice(5, 7)) - 1].slice(0, 3)}`;
export const fechaLarga = (iso: string) => `${Number(iso.slice(8, 10))} de ${MES[Number(iso.slice(5, 7)) - 1]} de ${iso.slice(0, 4)}`;

/** El último punto de un periodo que acaba antes de `fecha` (o el último, si no hay fecha). */
function antesDe(points: Point[], fecha: string | null): Point | null {
  if (!fecha) return points[points.length - 1] ?? null;
  const lim = Date.parse(fecha);
  let r: Point | null = null;
  for (const p of points) if (finPeriodo(p.t).getTime() < lim) r = p;
  return r;
}

function cambioDe(a: Point, b: Point, unidad: string, dec: number): { v: number; texto: string } {
  const pp = unidad.startsWith('%');
  const d = pp ? b.v - a.v : a.v ? ((b.v - a.v) / Math.abs(a.v)) * 100 : 0;
  const s = d > 0 ? '+' : d < 0 ? '−' : '';
  const n = fmtNumber(Math.abs(d), pp ? Math.min(dec, 2) : 1);
  return { v: d, texto: pp ? `${s}${n} ${Math.abs(d) === 1 ? 'punto' : 'puntos'}` : `${s}${n} %` };
}

let cat: Map<string, Indicator> | null = null;
const catalogo = () => (cat ??= new Map(loadCatalog().map((i) => [i.id, i])));

/** Un dato con su punto de partida (`inicio` = toma de posesión) y el último publicado. */
export function dato(id: string, inicio: string | null): Dato | null {
  if (id === ALQUILER) {
    const pts = fcSerie('es');
    const last = pts[pts.length - 1];
    if (!last) return null;
    const p0 = antesDe(pts, inicio) ?? last;
    const fmt = (v: number) => `${fmtNumber(v, 2)} €/m²`;
    return {
      id, nombre: `Alquiler anunciado, según el ${FC_NAME}`, unidad: '€/m² al mes', decimales: 2, fuente: FC_NAME, fuente_url: loadFotocasa().url,
      enlace: '/vivienda/#anuncios', partida: p0, ultimo: last, valor: fmt(last.v), valor_partida: fmt(p0.v),
      cambio: inicio && last.t !== p0.t ? cambioDe(p0, last, '€', 2) : null, fotocasa: true,
    };
  }
  const i = catalogo().get(id);
  if (!i) return null;
  const serie = loadSeries(id);
  const pts = serie.points;
  const last = pts[pts.length - 1];
  if (!last) return null;
  const p0 = antesDe(pts, inicio) ?? last;
  const dec = i.decimals ?? 1;
  return {
    id, nombre: i.name, unidad: i.unit, decimales: dec, fuente: i.source, fuente_url: i.source_url, enlace: `/indicador/${id}/`,
    estado: serie.estado?.[last.t] ?? last.s, estado_partida: serie.estado?.[p0.t] ?? p0.s,
    partida: p0, ultimo: last, valor: shortValue(last.v, i.unit, dec), valor_partida: shortValue(p0.v, i.unit, dec),
    cambio: inicio && last.t !== p0.t ? cambioDe(p0, last, i.unit, dec) : null,
  };
}

/** Los ministerios del Gobierno (el actual, en funciones o no), con sus datos. */
export function ministerios(inicio: string | null) {
  const g = loadGobierno();
  if (!g) return [];
  const pres = g.president;
  // `oficial` (el nombre entero) y `vacante` sirven para las páginas en otras lenguas.
  const filas: { orden: number; ministerio: string; oficial: string | null; slug: string | null; quien: string | null; partido: string | null; cargo: string | null; nota?: string; vacante?: { desde: string; despacha: string | null } }[] = [
    { orden: -1, ministerio: 'Presidencia del Gobierno', oficial: null, slug: null, quien: pres?.name ?? null, partido: pres?.party_short ?? null, cargo: pres?.role ?? null },
    ...(g.members ?? []).filter((m: any) => m.ministry).map((m: any) => ({ orden: m.order, ministerio: m.ministry.replace(/^Ministerio (de la |del |de |para la |para el )/, ''), oficial: m.ministry, slug: m.ministry_slug, quien: m.name, partido: m.party_short, cargo: m.role })),
    ...(g.vacancies ?? []).map((v: any, k: number) => {
      const quien = (g.members ?? []).find((m: any) => m.slug === v.covered_by);
      return { orden: 900 + k, ministerio: v.ministry.replace(/^Ministerio (de la |del |de |para la |para el )/, ''), oficial: v.ministry, slug: v.ministry_slug, quien: null, partido: null, cargo: null, nota: `Sin titular desde el ${fechaLarga(v.since)}. ${quien ? `Lo despacha ${quien.name}.` : ''}`.trim(), vacante: { desde: v.since, despacha: quien?.name ?? null } };
    }),
  ];
  return filas.sort((a, b) => a.orden - b.orden).map((f) => {
    const areas = AREAS.filter((a) => a.busca.test(f.ministerio));
    const ids = [...new Set(areas.flatMap((a) => a.datos))].slice(0, 3);
    const datos = ids.map((id) => dato(id, inicio)).filter((d): d is Dato => !!d);
    return { ...f, areas: areas.map((a) => a.clave), datos, sin_datos: datos.length ? null : SIN_DATOS, en_funciones: !!g.acting };
  });
}

/** Normas con rango de ley publicadas desde `desde` (las del nuevo Gobierno cuentan desde su toma de posesión). */
function normasDesde(desde: string) {
  return ((loadLeyes()?.laws ?? []) as any[]).filter((l) => (l.published ?? l.date) >= desde)
    .sort((a, b) => (b.published ?? b.date).localeCompare(a.published ?? a.date));
}

const TIPO_NORMA: Record<string, string> = { ley: 'Ley', 'ley-organica': 'Ley orgánica', 'real-decreto-ley': 'Real decreto-ley', 'real-decreto-legislativo': 'Real decreto legislativo' };

/** Todo lo que se cuenta en la página y en el MCP. `hoy` en ISO (por defecto, el día de la compilación). */
export function seguimiento(hoy = hoyIso()) {
  const L = loadLegislatura();
  if (!L) return null;
  const g = loadGobierno();
  const c = loadCongreso();
  const inicio = L.inicio_gobierno;
  const funciones = !inicio && g?.acting ? { desde: L.en_funciones_desde ?? L.elecciones, dias: dias(L.en_funciones_desde ?? L.elecciones, hoy) + 1 } : null;
  const esperaHoy = dias(L.elecciones, inicio ?? hoy);
  const marcador = MARCADOR.map((id) => dato(id, inicio)).filter((d): d is Dato => !!d);
  const normas = inicio ? normasDesde(inicio) : [];
  const cambios = inicio ? L.boe.filter((b) => b.fecha > inicio && (b.tipo === 'ministro' || b.tipo === 'cese-ministro')) : [];
  const contadores = {
    desde: inicio,
    leyes: normas.filter((n) => n.kind === 'ley' || n.kind === 'ley-organica').length,
    decretos_ley: normas.filter((n) => n.kind === 'real-decreto-ley').length,
    cambios_en_el_gobierno: cambios.length,
  };
  // El diario: los pasos, lo que publica el BOE del Gobierno, las normas y los datos nuevos desde las elecciones.
  const diario: Entrada[] = [];
  for (const p of L.pasos) {
    if (p.estado !== 'hecho' || !p.fecha) continue;
    if (p.id === 'elecciones' && c?.election_date === L.elecciones) {
      const top = (c.seats ?? []).slice(0, 3).map((s: any) => `${s.party} ${s.seats}`).join(', ');
      diario.push({ fecha: p.fecha, tipo: 'Elecciones', titulo: `Elecciones generales: ${top}`, texto: `Participación del ${fmtNumber(c.turnout_pct, 2)} %. Mayoría absoluta: ${c.majority} escaños. Resultado ${c.status === 'provisional' ? 'provisional' : 'definitivo'}.`, fuente: c.source, url: c.source_url, ref: { elecciones: true } });
    } else if (p.id === 'en-funciones') {
      diario.push({ fecha: p.fecha, tipo: 'Gobierno', titulo: 'El Gobierno pasa a estar en funciones', texto: 'Tras las elecciones, el Gobierno cesa y sigue en funciones hasta que tome posesión el nuevo. Solo despacha asuntos ordinarios y no puede presentar proyectos de ley ni Presupuestos (Ley 50/1997, del Gobierno, artículo 21).', fuente: p.fuente, url: p.url, ref: { paso: p.id } });
    } else if (p.id !== 'elecciones') {
      diario.push({ fecha: p.fecha, tipo: p.id === 'constitucion' || p.id === 'investidura' ? 'Congreso' : 'Gobierno', titulo: p.nombre, texto: [p.candidato, p.resultado].filter(Boolean).join('. ') || undefined, fuente: p.fuente, url: p.url, ref: { paso: p.id } });
    }
  }
  for (const b of L.boe) {
    if (b.fecha < L.elecciones || b.tipo === 'resultados' || b.tipo === 'presidente') continue;
    diario.push({ fecha: b.fecha, tipo: 'Gobierno', titulo: b.titulo.replace(/^Real Decreto [\d/]+, de [^,]+, por el que se /, '').replace(/^\w/, (x) => x.toUpperCase()).replace(/\.$/, ''), fuente: `BOE, ${b.titulo.split(',')[0]}`, url: b.url, ref: { boe: b.tipo } });
  }
  for (const n of normasDesde(L.elecciones)) {
    diario.push({ fecha: n.published ?? n.date, tipo: 'Ley', titulo: n.title, texto: `${TIPO_NORMA[n.kind] ?? 'Norma'} publicada en el BOE.`, fuente: 'BOE', url: n.url, ref: { norma: n.kind } });
  }
  const ids = new Set([...MARCADOR, ...AREAS.flatMap((a) => a.datos)]);
  for (const id of ids) {
    if (id === ALQUILER) continue;
    const i = catalogo().get(id);
    const h = i ? loadHistorial(id) : null;
    for (const e of h?.eventos ?? []) {
      if (e.fecha.slice(0, 10) < L.elecciones || e.origen === 'web' || !e.nuevos?.length) continue;
      const [t, v] = ([...e.nuevos] as [string, number][]).sort((x, y) => x[0].localeCompare(y[0])).pop()!;
      diario.push({ fecha: e.fecha.slice(0, 10), tipo: 'Dato', titulo: `${i!.name}: ${shortValue(v, i!.unit, i!.decimals ?? 1)} (${periodLabel(t)})`, fuente: i!.source, url: `/indicador/${id}/`, ref: { dato: id, t, v } });
    }
  }
  diario.sort((a, b) => b.fecha.localeCompare(a.fecha) || a.tipo.localeCompare(b.tipo));
  return {
    L, inicio, funciones, esperaHoy, marcador, contadores, normas, cambios, diario,
    ministerios: ministerios(inicio),
    congreso: c,
    proximo: L.pasos.find((p) => p.estado === 'ahora') ?? null,
    siguiente: L.pasos.find((p) => p.estado === 'pendiente' && p.fecha) ?? null,
  };
}

/**
 * Línea de tiempo de los pasos (variante A del lienzo, elegida el 3-12-2026): lo que tiene fecha, a su
 * distancia en días desde las elecciones; lo que no, al final en discontinuo. Posiciones en % del ancho. `corto` da el
 * rótulo de cada paso (en la lengua de la página).
 */
export function lineaTiempo(S: NonNullable<ReturnType<typeof seguimiento>>, corto: (p: Paso) => string) {
  const L = S.L;
  const DIA = 86400000;
  const diaDe = (iso: string) => Math.round((Date.parse(iso) - Date.parse(L.elecciones)) / DIA);
  const hoyD = diaDe(hoyIso());
  const sinFecha = L.pasos.filter((p) => p.estado === 'pendiente' && !p.fecha);
  const finFechas = sinFecha.length ? 60 : 96;
  const ultimo = Math.max(hoyD, ...L.pasos.filter((p) => p.fecha).map((p) => diaDe(p.fecha!)));
  const escala = Math.max(ultimo + 2, 10);
  const xDia = (d: number) => 1 + (Math.min(d, escala) / escala) * (finFechas - 1);
  let k = 0;
  const nodos = L.pasos.map((p) => {
    const x = p.estado === 'ahora' ? xDia(hoyD) : p.fecha ? xDia(diaDe(p.fecha)) : (sinFecha.length === 1 ? 82 : 68 + (k++ * 30) / Math.max(sinFecha.length - 1, 1));
    return { ...p, corto: corto(p), x };
  });
  // Separación mínima entre los pasos con rótulo (los que faltan), para que no se monten.
  const rot = nodos.filter((n) => n.estado !== 'hecho');
  for (let i = 1; i < rot.length; i++) rot[i].x = Math.max(rot[i].x, rot[i - 1].x + 11);
  if (rot.length && rot[rot.length - 1].x > 90) { rot[rot.length - 1].x = 90; for (let i = rot.length - 2; i >= 0; i--) rot[i].x = Math.min(rot[i].x, rot[i + 1].x - 11); }
  const xHoy = S.inicio ? 100 : (nodos.find((n) => n.estado === 'ahora')?.x ?? xDia(hoyD));
  const conFecha = nodos.filter((n) => n.fecha || n.estado === 'ahora');
  const xFinFechas = Math.max(...conFecha.map((n) => n.x));
  const siguiente = nodos.find((n) => n.estado === 'pendiente' && n.fecha) ?? null;
  const ahora = nodos.find((n) => n.estado === 'ahora') ?? nodos.find((n) => n.estado === 'pendiente') ?? null;
  const fuentes = [...new Map(L.pasos.filter((p) => p.url).map((p) => [p.url, p])).values()].map((p) => ({ nombre: p.fuente.split(',').slice(0, 2).join(','), url: p.url! }));
  return { nodos, xHoy, xFinFechas, hayPorFijar: sinFecha.length > 0, siguiente, ahora, fuentes, hechos: nodos.filter((n) => n.estado === 'hecho') };
}
