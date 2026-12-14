// «La semana en datos»: el número del boletín semanal, hecho con los mismos datos que la web.
// Los puntos de arriba comparten las plantillas verificables de la portada; la lista de datos sale de las series.
// La página /boletin/ lo enseña y /boletin/ultimo.json lo entrega al Worker, que lo envía los lunes (worker/boletin.js).
import { enlaceChat } from './acceso-chat';
import { loadCatalog, loadLeyes, loadIaSemana, readData } from './data';
import { instanteCompilacion } from './instante';
import { latest } from './latest';
import { SECTIONS } from './sections';
import { cap, fmtDate, fmtNumber, fmtValue, keepUnits, periodOf } from './format';
import { loadSeries } from './data';
import { contextoDe } from './contexto-historico';
import { datoPublicado, loadCalendario, loadRecogidas } from './calendario';
import { loadHistorial } from './historial';
import { TEMPLATES, headlineParts, type PortadaHeadline } from './titular';
import { loadEpisodios, minutos } from './podcast';
// Las piezas del correo las comparten el boletín, los avisos y las confirmaciones.
import { MAIL, F, SERIF, chip, recordTag, tone as tonePiece, kicker, h2Fila, cifraGrande, boton, esqueleto, reenvio, reenvioTexto } from '../../worker/plantilla-correo.js';

export const SITE = 'https://comovaespana.es';
const MAX_DATOS = 10;
const MAX_LEYES = 5;
const MAX_AGENDA = 6;

type Tone = 'good' | 'bad' | 'neutral';
export type IssuePoint = {
  id: string; text: string; href: string; more: string; source: { name: string; url: string }; valid_until: string;
  /** La cifra sola, como en el titular: «22.613.129», «11,9 %», «216,93 €/MWh». */
  num: string;
  /** Qué mide, en minúscula, para leerlo debajo de la cifra. */
  what: string;
  period: string;
  /** El cambio respecto al mismo periodo de hace un año, si hay una comparación válida. */
  change: string | null;
  tone: Tone;
  record: string | null;
  /** La cautela del dato (qué mide y qué no). */
  note: string;
};
/** Una publicación oficial de los próximos siete días. */
export type IssueAgenda = { day: string; time: string; name: string; sub: string };
export type IssueRow = { name: string; href: string; section: string; period: string; value: string; delta: string; tone: Tone; source: string; /** «Mínimo en un tercer trimestre desde 2007», si es un récord. */ record: string | null };
export type IssueLaw = { title: string; href: string; date: string };
export type Issue = {
  /** Día de generación de esta edición (AAAA-MM-DD); cada dato conserva su propio periodo. */
  generated: string;
  valid_until: string;
  since: string;
  range: string;
  headline: string | null;
  /** Asunto corto, con dos o tres cifras, y la línea que la bandeja enseña a su lado. */
  subject: string;
  preheader: string;
  /** El primero es «La cifra de la semana»; los demás, «También esta semana». */
  points: IssuePoint[];
  /** Los demás datos publicados en la semana (los de `points` no se repiten). */
  rows: IssueRow[];
  /** Datos nuevos de la semana que no caben en la lista. */
  more: number;
  laws: IssueLaw[];
  agenda: IssueAgenda[];
  /** Publicaciones de esos siete días que no caben en la agenda. */
  agendaMore: number;
  /** La media de la luz de los últimos siete días completos frente a la misma semana de hace un año. */
  luz: IssueLuz | null;
  /** Semana sin nada que contar: no se envía. */
  empty: boolean;
  /** El episodio del podcast grabado con este número, si ya está publicado. */
  podcast: { href: string; duracion: string } | null;
};
export type IssueLuz = { value: string; what: string; period: string; change: string | null; tone: Tone; note: string; href: string; source: { name: string; url: string } };

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** «Del 1 al 8 de diciembre de 2026»: el mes y el año solo se repiten cuando cambian. */
export function issueRange(since: string, generated: string): string {
  const [a, b] = [fmtDate(since), fmtDate(generated)];
  if (since.slice(0, 7) === generated.slice(0, 7)) return `Del ${Number(since.slice(8, 10))} al ${b}`;
  return `Del ${since.slice(0, 4) === generated.slice(0, 4) ? a.replace(/ de \d{4}$/, '') : a} al ${b}`;
}

/** La cifra de una fila. Los millones van con dos decimales: «19,95 M hogares», no «20,0 M». */
export function rowValue(v: number, unit: string, decimals = 1): string {
  const u = unit.startsWith('%') ? '%' : unit.startsWith('índice') ? '' : unit;
  if (Math.abs(v) >= 1e6 && Math.abs(v) < 1e9) return `${fmtNumber(v / 1e6, 2)} M${u === '%' ? ' %' : u ? ` ${u}` : ''}`;
  return fmtValue(v, u, Math.abs(v) >= 1000 ? 0 : decimals);
}

/** Fuentes que no son un organismo público: van siempre señaladas (alquiler anunciado en los portales). */
const PRIVADA = /^(idealista|índice inmobiliario fotocasa|fotocasa)\b/i;

export type Publicado = { /** Cuándo llegó a la web. */ at: string; /** 0: dato principal de una publicación del calendario; 1: otro dato de esa publicación; 2: periodo nuevo visto en la descarga de la fuente. */ rank: 0 | 1 | 2 };

/**
 * Qué indicadores han recibido su último periodo de la fuente desde `since`, con prueba de ello. No vale que la web
 * los haya visto por primera vez (un indicador recién añadido no es un dato nuevo): tiene que constar una publicación
 * del calendario oficial recogida en esos días, o un periodo nuevo apuntado por la descarga de la fuente en el
 * historial de la serie (data/historial, eventos de origen «fuente»).
 */
export function publishedSince(since: string, now: Date, items: { id: string; t: string; frequency?: string; prev?: number; v: number }[]): Map<string, Publicado> {
  const out = new Map<string, Publicado>();
  const last = new Map(items.map((x) => [x.id, x]));
  const put = (id: string, t: string | null, at: string, rank: 0 | 1 | 2) => {
    const x = last.get(id);
    if (!x || x.t !== t || at < since || Date.parse(at) > now.getTime()) return;
    const old = out.get(id);
    if (!old || rank < old.rank) out.set(id, { at, rank });
  };
  for (const r of loadRecogidas()) if (!r.sin_cambios) for (const id of r.ids) put(id, r.periodo, r.recogida, r.destacados.includes(id) ? 0 : 1);
  // Las publicaciones que no se recogen al momento llegan con la descarga de la noche.
  for (const p of loadCalendario()?.publicaciones ?? []) {
    if (p.auto || !p.periodo || p.inicio < since || Date.parse(p.inicio) > now.getTime()) continue;
    for (const id of p.ids) {
      const d = datoPublicado(id, p.periodo);
      if (d && Date.parse(d.descargado) > Date.parse(p.inicio)) put(id, p.periodo, p.inicio, p.destacados.includes(id) ? 0 : 1);
    }
  }
  for (const x of items) {
    if (out.has(x.id)) continue;
    // Una cuantía que solo se arrastra al mes siguiente (el salario mínimo) no es una publicación.
    if (x.prev !== undefined && x.prev === x.v) continue;
    const e = (loadHistorial(x.id)?.eventos ?? []).filter((e) => e.origen === 'fuente' && e.nuevos?.some((p) => p[0] === x.t)).at(-1);
    if (e) put(x.id, x.t, e.fecha, 2);
  }
  return out;
}

/**
 * Cómo se escribe cada titular en corto. `what` va debajo de la cifra («22.613.129 / afiliados de media a la Seguridad
 * Social») y `subject` es su trozo del asunto. `rate` marca las que ya son una variación anual: de esas no se dice
 * «sube 1 punto», solo cuánto era un año antes. Toda plantilla de titular.ts tiene que estar aquí (lo exige la prueba).
 */
const sign = (v: number, dec: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${fmtNumber(Math.abs(v), dec)}`;
const compact = (v: number, dec: number) => (Math.abs(v) >= 1e6 ? `${fmtNumber(v / 1e6, 2)} M de` : fmtNumber(v, dec));
export const SHORT: Readonly<Record<string, { what: string; subject: (v: number, dec: number) => string; rate?: boolean }>> = {
  'tasa-paro': { what: 'tasa de paro', subject: (v, d) => `paro en el ${fmtNumber(v, d)} %` },
  'afiliados-ss': { what: 'afiliados de media a la Seguridad Social', subject: (v, d) => `${compact(v, d)} afiliados` },
  'paro-registrado': { what: 'parados registrados', subject: (v, d) => `${compact(v, d)} parados` },
  'pib-variacion-anual': { what: 'variación del PIB en un año', subject: (v, d) => `PIB ${sign(v, d)} %`, rate: true },
  'ipc-general': { what: 'inflación anual (IPC)', subject: (v, d) => `inflación del ${fmtNumber(v, d)} %`, rate: true },
  'ipc-subyacente': { what: 'inflación subyacente anual', subject: (v, d) => `inflación subyacente del ${fmtNumber(v, d)} %`, rate: true },
  'precio-vivienda': { what: 'variación del precio de la vivienda en un año', subject: (v, d) => `precio de la vivienda ${sign(v, d)} %`, rate: true },
  'hipotecas-vivienda': { what: 'hipotecas sobre viviendas', subject: (v, d) => `${compact(v, d)} hipotecas` },
  'euribor-12m': { what: 'euríbor a 12 meses, media del mes', subject: (v, d) => `euríbor en el ${fmtNumber(v, d)} %` },
  'euribor-12m-diario': { what: 'euríbor a 12 meses', subject: (v, d) => `euríbor en el ${fmtNumber(v, d)} %` },
  'precio-electricidad': { what: 'precio mayorista de la electricidad', subject: (v, d) => `electricidad a ${fmtNumber(v, d)} €/MWh` },
  'gasolina-95': { what: 'precio medio de la gasolina 95', subject: (v, d) => `gasolina a ${fmtNumber(v, d)} €/litro` },
  'gasolina-95-estaciones': { what: 'precio medio de la gasolina 95 en las gasolineras', subject: (v, d) => `gasolina a ${fmtNumber(v, d)} €/litro` },
  'agua-embalsada': { what: 'de su capacidad, el agua de los embalses', subject: (v, d) => `embalses al ${fmtNumber(v, d)} %` },
  'autonomos': { what: 'autónomos afiliados a la Seguridad Social', subject: (v, d) => `${compact(v, d)} autónomos` },
  'salario-minimo': { what: 'salario mínimo, en 14 pagas', subject: (v, d) => `salario mínimo de ${fmtNumber(v, d)} €` },
  'convenios-subida-salarial': { what: 'subida salarial pactada en convenio', subject: (v, d) => `convenios ${sign(v, d)} %`, rate: true },
  'poblacion': { what: 'personas residentes en España', subject: (v, d) => `${compact(v, d)} habitantes` },
  'hogares': { what: 'hogares en España', subject: (v, d) => `${compact(v, d)} hogares` },
  'deuda-pib': { what: 'del PIB, la deuda pública', subject: (v, d) => `deuda en el ${fmtNumber(v, d)} % del PIB` },
  'tasa-paro-juvenil': { what: 'tasa de paro de los menores de 25 años', subject: (v, d) => `paro juvenil en el ${fmtNumber(v, d)} %` },
};

/** «▲ 787.896 más que hace un año (+3,6 %)». Solo con la comparación que el propio titular ha dado por válida. */
export function pointChange(h: Pick<PortadaHeadline, 'id' | 'evidence'>, better: string | undefined): { text: string; tone: Tone } | null {
  const e = h.evidence, c = e?.comparator;
  if (!c || !Number.isFinite(c.v) || !Number.isFinite(e.current?.v)) return null;
  const dec: number = e.decimals ?? 1, unit: string = e.unit ?? '';
  const pct = unit.startsWith('%');
  // Una tasa de variación o el precio de un solo día: se dice cuánto era, sin flecha ni color.
  if (SHORT[h.id]?.rate || e.frequency === 'diaria') return { text: `Un año antes, ${fmtNumber(c.v, dec)}${pct ? ' %' : unit.startsWith('€') ? ` ${unit}` : ''}`, tone: 'neutral' };
  const diff = e.current.v - c.v;
  if (Math.abs(diff) < 0.5 * 10 ** -dec) return { text: 'Igual que hace un año', tone: 'neutral' };
  const up = diff > 0, arrow = up ? '▲' : '▼', word = up ? 'más' : 'menos';
  const tone: Tone = !better || better === 'neutral' ? 'neutral' : (up ? 'up' : 'down') === better ? 'good' : 'bad';
  if (pct) { const d = fmtNumber(Math.abs(diff), Math.min(dec, 2)); return { text: `${arrow} ${d} ${d === '1' ? 'punto' : 'puntos'} ${word} que hace un año`, tone }; }
  const rel = c.v !== 0 ? ` (${sign((diff / Math.abs(c.v)) * 100, 1)} %)` : '';
  return { text: `${arrow} ${fmtNumber(Math.abs(diff), dec)}${unit.startsWith('€') ? ` ${unit}` : ''} ${word} que hace un año${rel}`, tone };
}

/** Asunto del correo: dos o tres cifras y nada más, para que quepa en la bandeja de un móvil. */
export function subjectOf(points: { id: string; v: number; dec: number }[], fallback: string): string {
  const parts = points.map((p) => SHORT[p.id]?.subject(p.v, p.dec)).filter((x): x is string => !!x).slice(0, 3);
  const join = (a: string[]) => cap(a.length > 1 ? `${a.slice(0, -1).join(', ')} y ${a.at(-1)}` : a[0]);
  while (parts.length > 1 && join(parts).length > 72) parts.pop();
  return parts.length ? join(parts) : fallback;
}

/** «Visitantes internacionales» → «visitantes internacionales»; «IPC» e «IBEX 35» se quedan como están. */
const lower = (s: string) => (/^\p{Lu}\p{Ll}/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

/**
 * La media de una serie diaria en los siete días que acaban en `end`, y la de los mismos días de la semana de hace un
 * año (364 días antes, para comparar lunes con lunes: la luz baja los fines de semana). Si falta algún día, null:
 * una media con huecos no es la de la semana.
 */
export function mediaSemanal(points: { t: string; v: number }[], end: string): { start: string; end: string; media: number; anterior: number | null } | null {
  const by = new Map(points.map((p) => [p.t, p.v]));
  const dias = Array.from({ length: 7 }, (_, k) => addDays(end, k - 6));
  const media = (ds: string[]) => (ds.every((d) => Number.isFinite(by.get(d))) ? ds.reduce((a, d) => a + by.get(d)!, 0) / ds.length : null);
  const m = media(dias);
  if (m == null) return null;
  return { start: dias[0], end, media: m, anterior: media(dias.map((d) => addDays(d, -364))) };
}

/** La fila de la luz del boletín: el PVPC (lo que paga por la energía quien tiene la tarifa regulada) y el mayorista. */
function issueLuz(generated: string, byId: Map<string, any>): IssueLuz | null {
  const pvpc = byId.get('precio-luz-pvpc'), omie = byId.get('precio-electricidad');
  if (!pvpc) return null;
  // Los siete días completos que acaban la víspera del número: el del día puede no estar entero.
  const end = addDays(generated, -1);
  const w = mediaSemanal(loadSeries('precio-luz-pvpc').points, end);
  if (!w) return null;
  const pct = w.anterior ? (w.media / w.anterior - 1) * 100 : null;
  const anoAntes = addDays(w.start, -364).slice(0, 4);
  const sube = pct != null && pct > 0.05, baja = pct != null && pct < -0.05;
  const change = pct == null ? null : `${sube ? '▲ Sube' : baja ? '▼ Baja' : 'Igual que'} ${sube || baja ? `un ${fmtNumber(Math.abs(pct), 1)} % frente a` : ''} la misma semana de ${anoAntes}`.replace('  ', ' ');
  const wo = omie ? mediaSemanal(loadSeries('precio-electricidad').points, end) : null;
  const pctO = wo?.anterior ? (wo.media / wo.anterior - 1) * 100 : null;
  const mayorista = wo ? ` En el mercado mayorista (OMIE), ${fmtNumber(wo.media, 2)} €/MWh de media${pctO != null ? `, un ${fmtNumber(Math.abs(pctO), 1)} % ${pctO >= 0 ? 'más' : 'menos'} que hace un año` : ''}.` : '';
  return {
    value: `${fmtNumber(w.media, 2)} €/MWh`,
    what: 'Precio medio de la luz regulada (PVPC), término de energía',
    period: `Media ${issueRange(w.start, w.end).replace(/^Del/, 'del')}`,
    change,
    tone: sube ? 'bad' : baja ? 'good' : 'neutral',
    note: `Media de los siete días del término de energía del PVPC 2.0TD en la península, con peajes y cargos y sin impuestos; la factura depende también de la potencia y de a qué horas se consume.${mayorista}`,
    href: '/indicador/precio-luz-pvpc/',
    source: { name: omie ? 'Red Eléctrica (PVPC) y OMIE' : 'Red Eléctrica', url: pvpc.source_url },
  };
}

export function buildIssue(): Issue {
  const now = instanteCompilacion(); // el mismo instante que la portada y el MCP
  const generated = now.toISOString().slice(0, 10);
  const since = addDays(generated, -7);
  const catalog = loadCatalog();
  const byId = new Map(catalog.map((i) => [i.id, i]));
  const secName = new Map(SECTIONS.map((s) => [s.slug, s.name]));
  const laws: any[] = loadLeyes()?.laws ?? [];
  // Se recalculan con las series actuales; no se reutiliza el antiguo texto de IA.
  const week = loadIaSemana();
  const headlines = (week?.headlines ?? []).filter((h) => Date.parse(h.valid_until) > now.getTime() && byId.has(h.id) && !byId.get(h.id)!.sin_difusion);
  const points: IssuePoint[] = headlines.map((h) => {
    const i = byId.get(h.id)!, tpl = TEMPLATES[h.id];
    const change = pointChange(h, i.better);
    const cmp = h.evidence?.comparator;
    // Con el cambio ya escrito al lado, la nota es solo la cautela. Si hay una revisión o un dato de comparación
    // provisional, se deja el resumen entero, que es donde lo dice.
    const soloNota = change && tpl && h.summary.endsWith(tpl.note) && !h.evidence?.event?.revision && (!cmp?.status || cmp.status === 'definitivo');
    return {
      id: h.id, text: keepUnits(`${h.title}. ${h.summary}`), href: `/indicador/${h.id}/`, more: 'Ver el dato', source: h.source, valid_until: h.valid_until,
      num: keepUnits(headlineParts(h.id, h.title)?.[1] ?? rowValue(h.evidence.current.v, i.unit, i.decimals ?? 1)),
      what: (SHORT[h.id]?.what ?? lower(i.name)) + (h.status && h.status !== 'definitivo' ? ` (${h.status})` : ''),
      period: cap(h.period_label), change: change?.text ?? null, tone: change?.tone ?? 'neutral',
      record: contextoDe(i, loadSeries(i.id).points)?.corto ?? null,
      note: keepUnits(soloNota ? tpl.note : h.summary),
    };
  });
  const hasWeek = headlines.length > 0;
  const inPoints = new Set(points.map((p) => p.id));

  // Datos que la fuente ha publicado en los últimos siete días, con prueba (calendario oficial o historial de la serie).
  // Los diarios y semanales cambian siempre y no entran en la lista; los que ya van arriba, con su cifra, no se repiten.
  const candidates = latest().filter((x) => !['diaria', 'semanal'].includes(x.i.frequency ?? '') && !x.i.sin_difusion);
  const published = publishedSince(since, now, candidates.map((x) => ({ id: x.i.id, t: x.last.t, frequency: x.i.frequency, v: x.last.v, prev: loadSeries(x.i.id).points.at(-2)?.v })));
  const all = candidates.filter((x) => published.has(x.i.id) && !inPoints.has(x.i.id));
  // Primero el dato principal de cada publicación del calendario, después el resto; dentro de cada grupo, lo más reciente.
  all.sort((a, b) => {
    const [pa, pb] = [published.get(a.i.id)!, published.get(b.i.id)!];
    return pa.rank - pb.rank || pb.at.localeCompare(pa.at) || a.i.name.localeCompare(b.i.name, 'es');
  });
  // Como mucho tres por sección, para que una tanda de precios no ocupe toda la lista.
  const perSection = new Map<string, number>();
  const picked = all.filter((x) => {
    const n = perSection.get(x.i.section) ?? 0;
    perSection.set(x.i.section, n + 1);
    return n < 3;
  }).slice(0, MAX_DATOS);
  const rows = picked.map((x) => {
    const source = x.i.source.split(',')[0].split('(')[0].trim();
    return {
      name: x.i.name,
      href: `/indicador/${x.i.id}/`,
      section: secName.get(x.i.section) ?? '',
      period: cap(periodOf(x.i, x.last.t)),
      value: rowValue(x.last.v, x.i.unit, x.i.decimals ?? 1),
      delta: x.delta?.text ?? '',
      tone: x.delta?.tone ?? 'neutral',
      source: PRIVADA.test(x.i.source) ? `${source} (fuente privada, no oficial)` : source,
      record: contextoDe(x.i, loadSeries(x.i.id).points)?.corto ?? null,
    };
  });

  const newLaws = laws
    .filter((l) => (l.published ?? l.date ?? '') >= since)
    .sort((a, b) => (b.published ?? b.date).localeCompare(a.published ?? a.date))
    .slice(0, MAX_LEYES)
    .map((l) => ({ title: l.title, href: `/leyes/${l.id}/`, date: fmtDate(l.published ?? l.date) }));

  // Lo que el calendario oficial anuncia para los siete días siguientes, en hora peninsular.
  const hasta = now.getTime() + 7 * 86400e3;
  const proximas = (loadCalendario()?.publicaciones ?? [])
    .filter((p) => Date.parse(p.inicio) > now.getTime() && Date.parse(p.inicio) <= hasta)
    .sort((a, b) => a.inicio.localeCompare(b.inicio) || a.nombre.localeCompare(b.nombre, 'es'));
  const agenda = proximas.slice(0, MAX_AGENDA).map((p) => ({
    day: `${DIAS[new Date(`${p.fecha}T12:00:00Z`).getUTCDay()]} ${Number(p.fecha.slice(8, 10))}`,
    time: p.hora.replace(/^0/, ''),
    name: p.nombre,
    sub: [p.fuente, p.periodo_texto, p.prevista ? 'fecha prevista' : ''].filter(Boolean).join(' · '),
  }));

  const fallback = `La semana en datos · ${fmtDate(generated)}`;
  const otros = rows.slice(0, 2).map((r) => lower(r.name.split(',')[0]));
  const cola = agenda.length ? 'lo que se publica en los próximos días' : '';
  const extra = [...otros, cola].filter(Boolean);
  return {
    generated,
    // El número vale cuatro días, como exige el Worker. Antes caducaba con el primero de sus titulares, y un titular
    // que cumplía siete días el lunes a las 07:00 UTC anulaba el número entero de esa semana.
    valid_until: new Date(now.getTime() + 4 * 86400e3).toISOString(),
    since,
    range: issueRange(since, generated),
    headline: headlines[0]?.title ?? null,
    subject: subjectOf(headlines.map((h) => ({ id: h.id, v: h.evidence.current.v, dec: h.evidence.decimals ?? 1 })), fallback),
    preheader: `${issueRange(since, generated)}.${extra.length ? ` Además: ${extra.length > 1 ? `${extra.slice(0, -1).join(', ')} y ${extra.at(-1)}` : extra[0]}.` : ''}`,
    points: hasWeek ? points : [],
    rows,
    more: all.length - rows.length,
    laws: newLaws,
    agenda,
    agendaMore: proximas.length - agenda.length,
    luz: issueLuz(generated, byId),
    podcast: podcastDe(generated),
    empty: !hasWeek && rows.length === 0 && newLaws.length === 0,
  };
}

function podcastDe(generated: string): Issue['podcast'] {
  const ep = loadEpisodios().find((e) => e.boletin === generated);
  return ep ? { href: `/podcast/${ep.fecha}/`, duracion: minutos(ep.duracion) } : null;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (href: string) => `${SITE}${href}`;

export function issueSubject(n: Issue): string {
  return n.subject || `La semana en datos · ${fmtDate(n.generated)}`;
}

// ---------- El correo, con el diseño «Institucional» de la web: serifa en los títulos, la cifra aparte ----------
const tone = (t: string, k: Tone, px = 13): string => tonePiece(t, k, px);
export { MAIL };

/**
 * El correo en HTML. Va con tablas y estilos escritos en cada etiqueta porque los programas de correo no entienden
 * otra cosa. Sin imágenes propias y con los enlaces directos a la web (el servicio de envío, Brevo, añade su píxel y reescribe los enlaces). `{{BAJA}}` lo cambia el
 * Worker por el enlace de baja de cada persona, y `TUYO` (un comentario HTML, que no se ve si se queda) por los datos
 * que sigue quien eligió recibir sus avisos «solo los lunes» (worker/lo-tuyo.js).
 */
export const TUYO = '<!--TUYO-->';
export const TUYO_TEXTO = '{{TUYO}}';
const PIE_BOLETIN = 'Recibes «La semana en datos» porque te apuntaste en comovaespana.es y confirmaste la dirección. Sale los lunes y no lleva publicidad. El servicio de envío registra si lo abres y qué enlaces pulsas; la web no usa esos datos.';
function preguntaSemanal(n: Issue) {
  const tema = n.points[0]?.what || n.rows[0]?.name;
  return tema ? `¿Cómo ha cambiado el indicador «${tema}» en España en el último año? Indica los periodos y la fuente.`
    : '¿Cómo ha cambiado la tasa de paro en España en el último año?';
}

export function issueHtml(n: Issue): string {
  const small = (html: string, pad = '8px 0 0') => `<tr><td class="d-mut" style="padding:${pad};${F};font-size:12px;line-height:1.5;color:${MAIL.muted}">${html}</td></tr>`;
  const src = (p: { source: { name: string; url: string } }) => `Fuente: <a class="d-mut" href="${esc(p.source.url)}" style="color:${MAIL.muted}">${esc(p.source.name)}</a>`;
  const parts: string[] = [];
  const [lead, ...others] = n.points;
  if (lead) {
    // La cifra de la semana: el filete amarillo encima (una celda pintada, que es lo que todos los programas respetan)
    // y el periodo al lado, tan visible como ella.
    parts.push(`<tr><td class="d-rule" style="padding:26px 0 24px;border-bottom:1px solid ${MAIL.rule}">
${kicker('La cifra de la semana')}
<div style="margin-top:14px">${cifraGrande(lead.num, lead.period)}</div>
<div class="d-ink" style="${SERIF};font-size:21px;line-height:1.3;font-weight:600;color:${MAIL.ink};margin-top:12px">${esc(cap(lead.what))}</div>
${lead.change ? `<div style="margin-top:6px">${tone(lead.change, lead.tone, 14)}</div>` : ''}
${lead.record ? `<div style="margin-top:8px">${recordTag(lead.record)}</div>` : ''}
<div class="d-mut" style="${F};font-size:12.5px;line-height:1.55;color:${MAIL.muted};margin-top:10px">${esc(lead.note)} ${src(lead)}</div>
<div style="margin-top:12px"><a class="d-ink" href="${abs(lead.href)}" style="${F};font-size:14px;font-weight:bold;color:${MAIL.ink}">Ver el dato y su serie →</a></div>
</td></tr>`);
  }
  if (others.length) {
    parts.push(h2Fila('También esta semana'));
    parts.push(...others.map((p) => `<tr><td class="d-rule" style="padding:16px 0;border-bottom:1px solid ${MAIL.rule}">
${cifraGrande(p.num, p.period, { protagonista: false, px: 26 })}
<div style="${F};font-size:15px;line-height:1.4;margin-top:6px"><a class="d-ink" href="${abs(p.href)}" style="color:${MAIL.ink}">${esc(cap(p.what))}</a></div>
${p.change ? `<div style="margin-top:4px">${tone(p.change, p.tone)}</div>` : ''}
${p.record ? `<div style="margin-top:6px">${recordTag(p.record)}</div>` : ''}
<div class="d-mut" style="${F};font-size:12px;line-height:1.5;color:${MAIL.muted};margin-top:6px">${esc(p.note)} ${src(p)}</div>
</td></tr>`));
  }
  if (n.points.length) parts.push(small('Selección automática mediante reglas y plantillas, con el periodo y la fuente de cada dato. La fecha de recogida no acredita que la fuente lo haya publicado ese día.', '10px 0 0'));
  if (n.luz) {
    const l = n.luz;
    parts.push(h2Fila('La luz esta semana'));
    parts.push(`<tr><td class="d-rule" style="padding:16px 0;border-bottom:1px solid ${MAIL.rule}">
${cifraGrande(l.value, l.period, { protagonista: false, px: 26 })}
<div style="${F};font-size:15px;line-height:1.4;margin-top:6px"><a class="d-ink" href="${abs(l.href)}" style="color:${MAIL.ink}">${esc(l.what)}</a></div>
${l.change ? `<div style="margin-top:4px">${tone(l.change, l.tone)}</div>` : ''}
<div class="d-mut" style="${F};font-size:12px;line-height:1.5;color:${MAIL.muted};margin-top:6px">${esc(l.note)} ${src(l)}</div>
</td></tr>`);
  }
  if (n.rows.length) {
    parts.push(h2Fila('Publicado esta semana'));
    // La cifra no lleva «nowrap» en toda la celda: en un móvil empujaba la tabla fuera de la pantalla y dejaba el nombre
    // en una columna de 80 px. Solo el número queda en una línea; la unidad y el cambio pueden partirse.
    parts.push(`<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;table-layout:fixed">${n.rows.map((r) => {
      const [num, ...unit] = r.value.split(' ');
      // «13,80 M», «11,9 %» y «1.388 €» no se parten entre líneas.
      let m = unit[0] === 'M' ? ` ${unit.shift()}` : '';
      if (unit[0] === '%' || unit[0]?.startsWith('€')) m += ` ${unit.shift()}`;
      return `<tr>
<td class="d-ink d-rule" width="62%" style="padding:11px 12px 11px 0;border-bottom:1px solid ${MAIL.rule};${F};font-size:15px;line-height:1.35;color:${MAIL.ink};vertical-align:top;word-wrap:break-word"><a class="d-ink" href="${abs(r.href)}" style="color:${MAIL.ink};font-weight:bold">${esc(r.name)}</a><br><span class="d-mut" style="font-size:12px;line-height:1.4;color:${MAIL.muted}">${chip(r.period)} · ${esc(r.source)}</span>${r.record ? `<br><span style="display:inline-block;margin-top:5px">${recordTag(r.record)}</span>` : ''}</td>
<td class="d-ink d-rule" width="38%" align="right" style="padding:11px 0;border-bottom:1px solid ${MAIL.rule};${F};font-size:15px;line-height:1.35;color:${MAIL.ink};vertical-align:top;word-wrap:break-word"><b class="d-num" style="color:${MAIL.ink}"><span style="white-space:nowrap">${esc(num + m)}</span>${unit.length ? ` ${esc(unit.join(' ').replace(/ €$/, ' €'))}` : ''}</b>${r.delta ? `<br>${tone(r.delta.replace(' en un año', ''), r.tone, 12)}` : ''}</td>
</tr>`;
    }).join('')}</table></td></tr>`);
    parts.push(small(`Son los datos que cada fuente ha publicado en los últimos siete días. El cambio es respecto al mismo periodo de hace un año.${n.more > 0 ? ` Esta semana ${n.more === 1 ? 'se ha publicado 1 dato más' : `se han publicado ${n.more} datos más`}.` : ''} <a class="d-mut" href="${abs('/novedades/')}" style="color:${MAIL.muted}">Ver todo lo último publicado</a>`));
  }
  if (n.laws.length) {
    parts.push(h2Fila('Leyes nuevas'));
    parts.push(...n.laws.map((l) => `<tr><td class="d-ink d-rule" style="padding:11px 0;border-bottom:1px solid ${MAIL.rule};${F};font-size:15px;line-height:1.4;color:${MAIL.ink}"><a class="d-ink" href="${abs(l.href)}" style="color:${MAIL.ink}">${esc(l.title)}</a><br><span class="d-mut" style="font-size:12px;color:${MAIL.muted}">Publicada en el BOE el ${esc(l.date)}</span></td></tr>`));
  }
  if (n.agenda.length) {
    parts.push(`<tr><td style="padding:30px 0 0"><table class="d-soft" role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${MAIL.soft}" style="background:${MAIL.soft}"><tr><td style="padding:18px 16px">
${kicker('Calendario')}
<div class="d-ink" style="${SERIF};font-size:21px;line-height:1.25;font-weight:600;color:${MAIL.ink};margin:4px 0 8px">Los próximos siete días</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${MAIL.ink}" class="d-bar">${n.agenda.map((a) => `<tr>
<td class="d-ink d-rule" width="104" style="width:104px;padding:9px 10px 9px 0;border-bottom:1px solid ${MAIL.rule};${F};font-size:12.5px;line-height:1.5;font-weight:bold;color:${MAIL.ink};vertical-align:top"><span style="white-space:nowrap">${esc(a.day)} · ${esc(a.time)}</span></td>
<td class="d-ink d-rule" style="padding:9px 0;border-bottom:1px solid ${MAIL.rule};${F};font-size:14px;line-height:1.4;color:${MAIL.ink};vertical-align:top"><b>${esc(a.name)}</b> <span class="d-mut" style="font-size:12px;color:${MAIL.muted}">${esc(a.sub)}</span></td>
</tr>`).join('')}</table>
<div class="d-mut" style="margin-top:12px;${F};font-size:13px;line-height:1.5;color:${MAIL.muted}"><a class="d-ink" href="${abs('/avisos/')}" style="color:${MAIL.ink};font-weight:bold">Avísame en cuanto salgan</a> · Hora peninsular${n.agendaMore > 0 ? ` · <a class="d-mut" href="${abs('/calendario/')}" style="color:${MAIL.muted}">${n.agendaMore === 1 ? 'Y 1 publicación más' : `Y ${n.agendaMore} publicaciones más`}</a>` : ` · <a class="d-mut" href="${abs('/calendario/')}" style="color:${MAIL.muted}">Calendario completo</a>`}</div>
</td></tr></table></td></tr>`);
  }
  const pie = (href: string, t: string, fuerte = false) => `<a class="${fuerte ? 'd-ink' : 'd-mut'}" href="${href}" style="color:${fuerte ? MAIL.ink : MAIL.muted}${fuerte ? ';font-weight:bold' : ''}">${t}</a>`;
  // El episodio del podcast de este número, en una línea: los correos no reproducen audio.
  const audio = n.podcast ? `<tr><td class="d-rule" style="padding:14px 0;border-bottom:1px solid ${MAIL.rule};${F};font-size:14px;line-height:1.5;color:${MAIL.ink}"><a class="d-ink" href="${abs(n.podcast.href)}" style="color:${MAIL.ink};font-weight:bold">&#9654;&nbsp;Escúchalo en ${esc(n.podcast.duracion)} minutos</a> <span class="d-mut" style="color:${MAIL.muted}">· voces sintéticas, mismas cifras</span></td></tr>` : '';
  const pregunta = preguntaSemanal(n);
  const filas = `${TUYO}
${audio}
${lead ? '' : `<tr><td class="d-ink" style="${SERIF};font-size:28px;line-height:1.2;font-weight:600;color:${MAIL.ink};padding-top:24px">Datos oficiales, con su fuente y periodo</td></tr>`}
${parts.join('\n')}
<tr><td class="d-ink" style="padding-top:24px;${F};font-size:16px;line-height:1.5;color:${MAIL.ink}">${kicker('Pregunta de la semana')}<a class="d-ink" style="color:${MAIL.ink};font-weight:bold" href="${esc(enlaceChat(pregunta))}">${esc(pregunta)}</a>${small('Ábrela en el chat y edítala antes de enviar.')}</td></tr>
<tr><td style="padding:28px 0 0">${boton(`${SITE}/`, 'Ver todos los datos en la web')}</td></tr>
<tr><td>${reenvio(SITE, 'boletin')}</td></tr>`;
  return esqueleto({
    asunto: issueSubject(n), vista: n.preheader, titulo: 'La semana en datos', linea: n.range, filas,
    pie: `${PIE_BOLETIN}<br><br>${pie('{{BAJA}}', 'Darme de baja', true)} · ${pie(abs('/avisos/'), 'Avisos de datos')} · ${pie(abs('/boletin/correo.html'), 'Verlo en la web')} · ${pie(abs('/boletin/numeros/'), 'Números anteriores')} · ${pie(abs('/metodologia/'), 'Cómo se hace')} · ${pie(abs('/erratas/'), 'Fe de erratas')} · ${pie(abs('/privacidad/#boletin'), 'Privacidad')} · ${pie(abs('/apoya/'), 'Apoyar la web')}`,
  });
}

/** El mismo correo en texto sin formato, para quien lo lee así. */
export function issueText(n: Issue): string {
  const out: string[] = ['¿CÓMO VA ESPAÑA? · La semana en datos', n.range, '', TUYO_TEXTO];
  if (n.podcast) out.push(`Escúchalo en ${n.podcast.duracion} minutos (voces sintéticas, mismas cifras): ${abs(n.podcast.href)}`, '');
  const punto = (p: IssuePoint) => [`- ${p.text}`, ...(p.change ? [`  ${p.change}`] : []), ...(p.record ? [`  ${p.record}`] : []), `  Fuente: ${p.source.name} · ${p.source.url}`, `  ${abs(p.href)}`];
  const [lead, ...others] = n.points;
  if (lead) out.push('LA CIFRA DE LA SEMANA', '', ...punto(lead), '');
  else out.push('Datos oficiales, con su fuente y periodo', '');
  if (others.length) { out.push('TAMBIÉN ESTA SEMANA', ''); for (const p of others) out.push(...punto(p)); out.push(''); }
  if (n.points.length) out.push('Selección automática mediante reglas y plantillas, con el periodo y la fuente de cada dato. La fecha de recogida no acredita que la fuente lo haya publicado ese día.', '');
  if (n.luz) out.push('LA LUZ ESTA SEMANA', '', `- ${n.luz.what}: ${n.luz.value} (${n.luz.period.toLowerCase()})`, ...(n.luz.change ? [`  ${n.luz.change}`] : []), `  ${n.luz.note}`, `  Fuente: ${n.luz.source.name} · ${n.luz.source.url}`, `  ${abs(n.luz.href)}`, '');
  if (n.rows.length) {
    out.push('PUBLICADO ESTA SEMANA', '');
    for (const r of n.rows) out.push(`- ${r.name}: ${r.value} (${r.period[0].toLowerCase()}${r.period.slice(1)})${r.delta ? `. ${r.delta}` : ''}${r.record ? `. ${r.record}` : ''}`, `  ${abs(r.href)}`);
    out.push('', `Todo lo último publicado: ${abs('/novedades/')}`, '');
  }
  if (n.laws.length) {
    out.push('LEYES NUEVAS', '');
    for (const l of n.laws) out.push(`- ${l.title} (BOE, ${l.date})`, `  ${abs(l.href)}`);
    out.push('');
  }
  if (n.agenda.length) {
    out.push('LOS PRÓXIMOS SIETE DÍAS (hora peninsular)', '');
    for (const a of n.agenda) out.push(`- ${a.day}, ${a.time} · ${a.name} (${a.sub})`);
    out.push('', `Calendario completo: ${abs('/calendario/')}`, `Avisos en cuanto salgan: ${abs('/avisos/')}`, '');
  }
  const pregunta = preguntaSemanal(n);
  out.push('PREGUNTA DE LA SEMANA', pregunta, 'Ábrela en el chat y edítala antes de enviar.', enlaceChat(pregunta), '');
  out.push(reenvioTexto(SITE, 'boletin'), '');
  out.push('--', '¿Ves un error o echas algo en falta? Responde a este correo: lo lee una persona.', 'Recibes «La semana en datos» porque te apuntaste en comovaespana.es y confirmaste la dirección. Sale los lunes y no lleva publicidad. El servicio de envío registra si lo abres y qué enlaces pulsas; la web no usa esos datos.', 'Darte de baja: {{BAJA}}');
  return out.join('\n');
}
