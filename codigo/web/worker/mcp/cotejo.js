import { esMediaNominalPension, medidaPension, referenciaPension, estadisticaPensiones } from '../../src/lib/pensiones-nominales.ts';
// `comprobar_cifras`: el asistente lee un texto (un artículo, un discurso, un PDF), saca sus cifras y las manda aquí;
// el servidor las coteja con las series publicadas y devuelve un veredicto por cifra. Aquí no hay IA: el cálculo es el de
// src/lib/cotejo.ts, el mismo que usará el chat.
//
// Reglas del proyecto (8 de diciembre de 2026):
//  - El veredicto es sobre la cifra, nunca sobre quien la dice: no hay campo de autor, partido ni medio.
//  - Ocho veredictos y ninguno es «verdadero» o «falso». Sin nota global ni sello.
//  - «No coincide» exige certeza: si la serie, el lugar o el periodo admiten otra lectura, es «no comparable».
//  - Lo que no tenemos es «sin dato», no un error. Y toda cifra nuestra va con su periodo.
import { coberturaEcv } from '../../src/lib/medidas-ecv.ts';
import { cotejarDocumento } from './cotejo-vivienda.js';
import { operacionExterna } from './operaciones.js';
import { z } from 'zod';
import { cargar, cargarIndice } from './datos.js';
import { Aviso, texto, abs, VIA, fechaLarga } from './comun.js';
import { buscar, lugaresDe, tipoDe, dato, periodo, variacionAnual, fuenteDe, fuenteCita, nivelesDe } from './herramientas.js';
import { unidadDe, compatibles, media, cotejarNivel, cotejarVariacion, VEREDICTOS } from '../../src/lib/cotejo.ts';
import { RUPTURAS } from '../../src/lib/rupturas.ts';
import { serieEnFecha } from '../../src/lib/historial-calc.ts';
import { norm, placeKey, puntosMunicipales, diaValido } from '../../src/lib/preguntas.ts';
import { periodOf, periodLabel, fmtNumber } from '../../src/lib/format.ts';
import { SITE, SITE_NAME, indicatorUrl, valueText, todayIso } from '../../src/lib/reuse.ts';
import { METRICS } from '../../src/lib/municipios.ts';

export const MAX_CIFRAS = 20;
// Ficheros distintos que una llamada puede leer: con veinte cifras de veinte series, cada una con su historial, caben.
const MAX_LECTURAS = 70;
const MAX_HERMANAS = 3;
const GUIA = `${SITE}/mcp/guia/herramientas/#comprobar_cifras`;

// --- Lo que dice el texto ------------------------------------------------------------------------------------

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const ORDINAL = { primer: 1, primero: 1, '1': 1, '1o': 1, '1er': 1, i: 1, segundo: 2, '2': 2, '2o': 2, ii: 2, tercer: 3, tercero: 3, '3': 3, '3o': 3, '3er': 3, iii: 3, cuarto: 4, '4': 4, '4o': 4, iv: 4 };

/** El periodo que dice el texto: «2026», «2026-T3», «tercer trimestre de 2026», «agosto de 2026», «2026-08»... */
export function periodoDe(s) {
  const raw = String(s ?? '').trim();
  if (!raw) return { t: null };
  try { const t = periodo(raw); if (t) return { t }; } catch { return { t: null, ilegible: raw }; }
  const k = norm(raw).replace(/[º°ª.]/g, 'o').replace(/[^a-z0-9]+/g, ' ').trim();
  let m;
  if ((m = k.match(/^(?:(?:mes|el mes) de )?([a-z]+)(?: de| del)? ((?:19|20)\d\d)$/))) {
    const i = MESES.findIndex((mes) => mes === m[1] || (m[1].length >= 3 && mes.startsWith(m[1])) || (m[1] === 'setiembre' && mes === 'septiembre'));
    if (i >= 0) return { t: `${m[2]}-${String(i + 1).padStart(2, '0')}` };
  }
  if ((m = k.match(/^(\d{1,2}) de ([a-z]+)(?: de| del)? ((?:19|20)\d\d)$/))) {
    const i = MESES.indexOf(m[2]);
    const dia = `${m[3]}-${String(i + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    if (i >= 0 && diaValido(dia)) return { t: dia };
  }
  if ((m = k.match(/^([a-z0-9]+) (trimestre|semestre)(?: de| del)? ((?:19|20)\d\d)$/)) && ORDINAL[m[1]]) {
    const n = ORDINAL[m[1]];
    if (m[2] === 'trimestre') return { t: `${m[3]}-Q${n}` };
    if (n <= 2) return { t: `${m[3]}-S${n}` };
  }
  if ((m = k.match(/^(?:t|q)([1-4]) ((?:19|20)\d\d)$/)) || (m = k.match(/^([1-4])(?:t|q) ((?:19|20)\d\d)$/))) return { t: `${m[2]}-Q${m[1]}` };
  if ((m = k.match(/^((?:19|20)\d\d) ?s([12])$/))) return { t: `${m[1]}-S${m[2]}` };
  if ((m = k.match(/^s([12]) ((?:19|20)\d\d)$/))) return { t: `${m[2]}-S${m[1]}` };
  if ((m = k.match(/^(?:ano|el ano|en) ((?:19|20)\d\d)$/))) return { t: m[1] };
  return { t: null, ilegible: raw };
}

/** `desde`: un periodo, o una forma de decir respecto a qué («hace un año», «mes anterior»). */
function desdeDe(s) {
  const raw = String(s ?? '').trim();
  if (!raw) return {};
  const k = norm(raw);
  if (/interanual|un ano|ano anterior|ano pasado|ultimo ano|12 meses|doce meses|mismo (mes|trimestre|periodo)/.test(k)) return { respecto: 'un_anio' };
  if (/(mes|trimestre|periodo|semestre|semana|dia) (anterior|pasado|previo)|intermensual|intertrimestral/.test(k)) return { respecto: 'periodo_anterior' };
  const p = periodoDe(raw);
  return p.t ? { desde: p.t } : { ilegible: raw };
}

const ESPANA = /^(espana|en espana|el pais|todo el pais|nacional|total nacional|conjunto de espana|el conjunto de espana|estado|estado espanol|pais)$/;
const UE = /^(ue|la ue|union europea|la union europea|media de la ue|media ue|media europea|la media europea|ue 27|ue27|europa|eu)$/;

/** La fecha del texto, como día. Un mes vale por su último día. */
function fechaDe(s, hoy) {
  const raw = String(s ?? '').trim();
  if (!raw) return null;
  let dia = raw;
  const m = raw.match(/^((?:19|20)\d\d)-(\d{1,2})$/);
  if (m) dia = `${m[1]}-${m[2].padStart(2, '0')}-${String(new Date(Date.UTC(Number(m[1]), Number(m[2]), 0)).getUTCDate()).padStart(2, '0')}`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dia) || !diaValido(dia)) throw new Aviso('`fecha_del_texto` va como AAAA-MM-DD (o AAAA-MM), por ejemplo 2026-10-28.');
  if (dia.slice(0, 7) > hoy.slice(0, 7)) throw new Aviso('`fecha_del_texto` no puede ser una fecha futura.');
  return dia > hoy ? hoy : dia;
}

const decimalesDe = (v) => { const s = String(Math.abs(v)); return s.includes('e') ? 2 : s.includes('.') ? Math.min(6, s.length - s.indexOf('.') - 1) : 0; };
/** La cifra tal como la da el texto: «10,5 %», «2,4 millones de personas». */
const cifraDe = (c) => `${fmtNumber(c.valor, decimalesDe(c.valor))}${c.unidad ? ` ${c.unidad}` : ''}`;

// --- La fuente que cita el texto -------------------------------------------------------------------------------

const SIGLAS = {
  epa: 'encuesta de poblacion activa', sepe: 'sepe', ine: 'ine', bde: 'banco de espana', bce: 'bce', ipc: 'precios de consumo', cis: 'cis',
  eurostat: 'eurostat', fotocasa: 'fotocasa', idealista: 'idealista', ocde: 'ocde', fmi: 'fmi', igae: 'igae', aeat: 'agencia tributaria', hacienda: 'hacienda',
  inss: 'seguridad social', dgt: 'dgt', cgpj: 'poder judicial', ree: 'red electrica', omie: 'omie', cnmc: 'cnmc', airef: 'airef', tasacion: 'tasacion', notarios: 'notari',
};
/** Si la fuente que dice el texto («según la EPA», «SEPE») es la de la serie. null: el texto no dice fuente. */
function mismaFuente(x, citada) {
  const c = norm(String(citada ?? '')).replace(/[^a-z0-9ñ]+/g, ' ').trim();
  if (!c) return null;
  const serie = ` ${norm(`${x.src} ${x.n} ${(x.sc ?? []).map((r) => r.org).join(' ')}`).replace(/[^a-z0-9ñ]+/g, ' ')} `;
  const claves = c.split(' ').filter((w) => w.length >= 3 && !/^(del|los|las|segun|datos|instituto|nacional|ministerio|encuesta|estadistica|informe|oficial|oficiales)$/.test(w));
  if (!claves.length) return null;
  return claves.some((w) => serie.includes(` ${SIGLAS[w] ?? w}`) || serie.includes(` ${w} `));
}

// --- Las series --------------------------------------------------------------------------------------------------

const BIT = { ccaa: 1, prov: 2, muni: 4 };
const NOMBRE_NIVEL = { ccaa: 'comunidad autónoma', prov: 'provincia', muni: 'municipio' };

class SinSaldo extends Error {}
/** Lee un fichero una sola vez por llamada y lleva la cuenta de cuántos van. */
async function leer(ctx, ruta) {
  ctx.leidos ??= new Map();
  if (ctx.leidos.has(ruta)) return ctx.leidos.get(ruta);
  if (ctx.leidos.size >= MAX_LECTURAS) throw new SinSaldo();
  const v = await cargar(ctx, ruta);
  ctx.leidos.set(ruta, v);
  return v;
}

/** La unidad de una serie. Un importe anual en euros («Salario medio», en €) admite que el texto diga «al año», pero no «al mes». */
function unidadSerie(x) {
  const u = unidadDe(x.u);
  if (u.familia === 'eur' && !u.por.length && x.f === 'anual') u.por = ['ano'];
  return u;
}

/**
 * Los puntos de un indicador en una lectura de lugar: España, la media de la UE, una comunidad, una provincia o un municipio.
 * `historia`: también el historial de publicación (solo existe para la serie de España).
 */
async function serieDe(ctx, x, donde, dia, historia) {
  let puntos = null;
  let estados = {};
  if (donde.nivel === 'es' || donde.nivel === 'ue') {
    const d = await leer(ctx, `/datos/${x.id}.json`);
    puntos = donde.nivel === 'ue' ? d?.eu : d?.points;
    if (donde.nivel === 'es') {
      estados = d?.status ?? {};
      if (puntos?.length && d.last_status && d.last_status !== 'definitivo') {
        estados = { [puntos.at(-1).t]: d.last_status, ...estados };
      }
    }
  } else if (donde.nivel === 'muni') {
    const f = await leer(ctx, `/preguntas/${x.id}/${donde.codigo.slice(0, 2)}.json`);
    puntos = f?.municipios ? puntosMunicipales(f, donde.codigo) : null;
  } else {
    const d = await leer(ctx, `/datos/${x.id}.${donde.nivel}.json`);
    puntos = d?.regions?.find((g) => g.code === donde.codigo)?.points ?? null;
  }
  if (!puntos?.length) return null;
  const serie = { puntos, unidad: unidadSerie(x), decimales: x.d ?? 1, ruptura: RUPTURAS[x.id]?.t ?? null, estados };
  if (historia && donde.nivel === 'es') {
    const h = await leer(ctx, `/datos/historial/${x.id}.json`);
    if (h?.events) {
      // Solo las revisiones de la fuente: los cambios de la web (una serie más larga, una corrección nuestra) no lo son.
      serie.revisiones = h.events.filter((e) => e.origen !== 'web').flatMap((e) => (e.revisados ?? []).map(([t, antes, ahora]) => ({ fecha: e.fecha.slice(0, 10), t, antes, ahora })));
      serie.inicioHistorial = h.since;
      if (dia) serie.estadosEnFecha = h.status_editions?.filter((e) => e.fecha.slice(0, 10) <= dia).at(-1)?.marcas;
      if (dia) serie.enFecha = serieEnFecha(puntos, { desde: h.since, eventos: h.events }, dia);
    }
  }
  return serie;
}

// --- Qué serie es ---------------------------------------------------------------------------------------------------

/** Si una cifra en esa unidad se puede cotejar con la serie: como nivel, la misma medida; como cambio, también en % o en puntos. */
function casa(c, x) {
  const us = unidadSerie(x);
  if (c.tipo !== 'variacion' || x.k === 'v') return compatibles(c.u, us);
  if (c.u.familia === 'pct') return true;
  // «Sube 12 puntos»: puntos porcentuales de una tasa, o puntos de un índice o de una cifra en puntos (la prima de riesgo, en puntos básicos).
  if (c.u.familia === 'puntos') return us.familia === 'pct' || us.familia === 'puntos' || us.familia === 'num';
  return compatibles(c.u, us);
}

/** Las series que puede querer decir el texto: la principal, si es seguro que es esa, y las hermanas con las que se puede confundir. */
function seriesDe(ix, c) {
  const raw = c.dato.trim();
  const id = raw.toLowerCase().replace(/^.*\/(?:indicador|insertar|datos)\//, '').replace(/[/?#.].*$/, '');
  const slug = norm(raw).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Un identificador escrito tal cual. Una palabra suelta que además es un identificador («ocupados») solo vale si la unidad casa.
  const directo = ix.porId.get(id) ?? (/^[a-z0-9-]+$/.test(raw.toLowerCase()) ? ix.porId.get(slug) : null);
  if (directo && (raw.includes('-') || casa(c, directo))) return { principal: directo, cierta: true, hermanas: [], alias: [], parecidas: [] };
  const r = buscar(ix, raw);
  const claras = r.lista.slice(0, r.claros ?? 0);
  if (!claras.length) return { principal: null, parecidas: r.lista.slice(0, 5) };
  const exacta = claras.find((x) => norm(x.n) === norm(raw));
  let orden = exacta ? [exacta, ...claras.filter((x) => x !== exacta)] : claras;
  // Si el texto dice la fuente, primero las series de esa fuente.
  const conFuente = c.fuente_citada ? orden.filter((x) => mismaFuente(x, c.fuente_citada)) : [];
  if (conFuente.length) orden = [...conFuente, ...orden.filter((x) => !conFuente.includes(x))];
  const validas = orden.filter((x) => casa(c, x));
  const principal = validas[0] ?? orden[0];
  const fuente = c.fuente_citada ? mismaFuente(principal, c.fuente_citada) : null;
  // Es seguro que es esa: la nombran por su nombre; o es la primera que la web entiende por esa frase y la frase es parte de su
  // nombre («paro» y «Tasa de paro», pero no «turistas» y «Visitantes internacionales»); o es la única de la fuente que cita.
  // De la misma fuente no cuentan las series con un apellido que el texto no dice («Parados de larga duración» frente a «parados»).
  const dichas = new Set([...raices(c.dato), ...raices(c.cita ?? '')]);
  const deLaFuente = conFuente.filter((x) => casa(c, x) && (x === principal || raices(x.n).every((w) => dichas.has(w))));
  const cierta = fuente !== false && validas.length > 0 && (principal === exacta || (r.alias > 0 && principal === claras[0] && r.nombrados.has(principal)) || (fuente === true && deLaFuente.length === 1));
  return { principal, cierta, otraFuente: fuente === false, hermanas: validas.filter((x) => x !== principal).slice(0, 30), alias: claras.slice(0, r.alias), parecidas: [] };
}

// Palabras que no distinguen una serie de otra.
const VACIAS = new Set(['tasa', 'numero', 'total', 'media', 'medio', 'indice', 'porcentaje', 'precio', 'anual', 'mensual', 'espana', 'sobre', 'para', 'cada', 'segun', 'entre', 'desde', 'hasta', 'personas', 'datos', 'variacion', 'ultimos', 'meses', 'anos']);
const raices = (t) => norm(t).split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !VACIAS.has(w)).map((w) => w.slice(0, 6));
/**
 * La palabra de la cita que es propia de una serie hermana y no de la principal ni de lo que dice `dato`: «el paro
 * juvenil es del 30 %» con `dato: "paro"` habla de «Paro juvenil», no de «Tasa de paro». Con eso la serie no es segura.
 */
function matizDeOtra(c, principal, hermanas) {
  const propias = new Set([...raices(principal.n), ...raices(c.dato)]);
  const cita = new Set(raices(c.cita));
  for (const h of hermanas) {
    const palabra = norm(h.n).split(/[^a-z0-9]+/).find((w) => w.length >= 4 && !VACIAS.has(w) && !propias.has(w.slice(0, 6)) && cita.has(w.slice(0, 6)));
    if (palabra) return { serie: h, palabra };
  }
  return null;
}

// --- Frases ---------------------------------------------------------------------------------------------------------

const vt = (x, v) => valueText(x.ind, v);
const pt = (x, t) => periodOf(x.ind, t);
const conPeriodo = (x, p) => `${vt(x, p.v)} (${pt(x, p.t)})`;
/** «del tercer trimestre de 2025», «de noviembre de 2026», «del 3 de diciembre de 2026», «de 2025». */
const deP = (x, t) => { const s = pt(x, t); return `${/^(primer|segundo|tercer|cuarto|curso|\d{1,2} de )/.test(s) ? 'del' : 'de'} ${s}`; };
const elP = (t) => { const s = periodLabel(t); return /^(primer|segundo|tercer|cuarto|\d{1,2} de )/.test(s) ? `el ${s}` : s; };
const signo = (v) => (v > 0 ? '+' : v < 0 ? '−' : '');
/** Una diferencia entre dos valores de la serie: entre porcentajes son puntos, no «%». */
function difTexto(x, dif) {
  const a = Math.abs(dif);
  return unidadDe(x.u).familia === 'pct' ? `${fmtNumber(a, x.d ?? 1)} puntos` : vt(x, a);
}
function cambioTexto(x, r) {
  const c = r.calculado;
  if (r.modo === 'relativa') return `${signo(c)}${fmtNumber(Math.abs(c), Math.abs(c) < 10 ? 2 : 1)} %`;
  return `${signo(c)}${difTexto(x, c)}`;
}
const AJUSTE = {
  redondeo: ' El texto la da redondeada.',
  redondeo_amplio: ' El texto la redondea mucho: conviene dar la cifra completa.',
  truncado: ' El texto la da en redondo y por lo bajo.',
  aproximado: ' El texto da una cifra aproximada.',
};
const REFERENCIA = { un_anio: 'un año antes', periodo_anterior: 'el periodo anterior', desde: 'el periodo que cita' };

/** Lo que cuenta el veredicto, en una frase con el periodo de cada cifra. */
function explicar(x, c, r, lugar) {
  const de = `«${x.n}»${lugar ? ` en ${lugar}` : ''}`;
  const P = r.punto;
  const L = r.ultimo;
  const ult = L && P && L.t !== P.t ? ` El último dato publicado es ${conPeriodo(x, L)}.` : '';
  const suyo = cifraDe(c);
  if (r.base && r.calculado !== undefined) {
    const tramo = `de ${conPeriodo(x, r.base)} a ${conPeriodo(x, P)} hay ${cambioTexto(x, r)}`;
    if (r.veredicto === 'coincide') return `${de}: ${tramo}, que es lo que dice el texto (${suyo}).${ult}`;
    if (r.veredicto === 'coincide_dato_superado') return `${de}: ${tramo}, que es lo que dice el texto (${suyo}), pero ya hay un dato posterior.${ult}`;
    if (r.veredicto === 'no_coincide') return `${de}: ${tramo}, y el texto dice ${suyo}.${ult}`;
  }
  switch (r.veredicto) {
    case 'coincide': {
      const como = r.motivo === 'dentro_del_periodo' ? ` El texto cita ${elP(c.t)} y la serie es ${x.f}: es el dato ${deP(x, P.t)}.`
        : r.motivo === 'periodo_mas_amplio' ? ` El texto cita ${elP(c.t)} y la serie es ${x.f}: es el dato del periodo que lo contiene.` : '';
      if (c.t) return `${de}: el dato ${deP(x, P.t)} es ${vt(x, P.v)}.${AJUSTE[r.ajuste] ?? ''}${como}${ult}`;
      const cual = 'el último dato publicado';
      const matiz = c.matiz === 'mas_de' && r.ajuste !== 'exacto' && r.diferencia > 0 ? ` El texto dice «más de ${suyo}».` : c.matiz === 'menos_de' && r.ajuste !== 'exacto' && r.diferencia < 0 ? ` El texto dice «menos de ${suyo}».` : AJUSTE[r.ajuste] ?? '';
      return `${de}: ${cual} es ${conPeriodo(x, P)}.${matiz}${como}${ult}`;
    }
    case 'coincide_dato_superado': {
      if (r.motivo === 'un_anio_antes') return `${de}: la cifra del texto es la de un año antes, ${conPeriodo(x, P)}.${ult}`;
      const entonces = r.vigente_entonces === true ? ` Era el último publicado el ${fechaLarga(c.dia)}.` : r.vigente_entonces === 'probable' ? ` Por la fecha del texto (${fechaLarga(c.dia)}), pudo ser el último publicado entonces.` : '';
      return `${de}: la cifra del texto es la ${deP(x, P.t)} (${vt(x, P.v)}), que ya no es el último dato.${entonces}${ult}`;
    }
    case 'coincide_otro_periodo':
      if (r.motivo === 'periodo_no_publicado') return `${de}: la fuente aún no ha publicado ${elP(c.t)}. La cifra del texto es la del último dato, ${conPeriodo(x, P)}.`;
      return `${de}: la cifra del texto no es la ${deP(x, r.citado.t)} (${vt(x, r.citado.v)}), sino la ${deP(x, P.t)} (${vt(x, P.v)}).${ult}`;
    case 'coincide_cifra_revisada': {
      const rev = r.revision;
      return `${de}: la cifra del texto es la que la fuente publicó primero para ${elP(rev.t)} (${vt(x, rev.antes)}). Después la revisó${rev.fecha ? ` (el ${fechaLarga(rev.fecha)})` : ''}: ahora es ${vt(x, rev.ahora)}.${L && L.t !== rev.t ? ` El último dato publicado es ${conPeriodo(x, L)}.` : ''}`;
    }
    case 'no_coincide': {
      if (c.t) return `${de}: el dato ${deP(x, P.t)} es ${vt(x, P.v)} y el texto dice ${suyo}. La diferencia es de ${difTexto(x, r.diferencia)}.${ult}`;
      const cual = c.dia && P.t !== L.t ? 'el último dato que había en la fecha del texto' : 'el último dato publicado';
      return `${de}: ${cual} es ${conPeriodo(x, P)} y el texto dice ${suyo}. La diferencia es de ${difTexto(x, r.diferencia)}. Tampoco es la cifra de los periodos inmediatamente anteriores ni la de un año antes.${ult}`;
    }
    case 'no_comparable':
      if (r.motivo === 'unidad') return `${de} se mide en «${x.u}» y el texto da la cifra en «${c.unidad || 'sin unidad'}»: no son la misma medida.${L ? ` El último dato publicado es ${conPeriodo(x, L)}.` : ''}`;
      if (r.motivo === 'frecuencia') return `${de} es una serie ${x.f} y el texto cita ${elP(c.t)}: la cifra puede ser una media o un total de ese periodo, que aquí no se calcula. El dato ${deP(x, P.t)} es ${vt(x, P.v)}.`;
      if (r.motivo === 'otra_magnitud') return `${de}: ${c.t ? `el dato ${deP(x, P.t)}` : 'el último dato publicado'} es ${c.t ? vt(x, P.v) : conPeriodo(x, P)} y el texto dice ${suyo}. La cifra del texto queda muy lejos de cualquier valor de la serie (de ${conPeriodo(x, r.rango[0])} a ${conPeriodo(x, r.rango[1])}): lo más probable es que mida otra cosa, como otro ámbito o el total de varios periodos.`;
      if (r.motivo === 'ruptura') return `${de}: entre ${pt(x, r.base.t)} y ${pt(x, P.t)} la serie cambió de definición (${RUPTURAS[x.id]?.when ?? 'ruptura de serie'}), así que el cambio entre esos dos periodos no se puede calcular sin más.`;
      if (r.motivo === 'ya_es_variacion') return `${de} ya es una variación anual: no da el cambio acumulado desde ${elP(c.desde)}. El último dato publicado es ${conPeriodo(x, L)}.`;
      if (r.motivo === 'sin_referencia') {
        const lecturas = (r.otras_lecturas ?? []).map((l) => `respecto a ${REFERENCIA[l.referencia]} (${pt(x, l.base.t)}), ${cambioTexto(x, l)}`).join('; ');
        return `${de}: el texto no dice respecto a cuándo cambia. Con el último dato, ${conPeriodo(x, P)}: ${lecturas}. Ninguna de las dos lecturas da ${suyo}; pasa \`desde\` si el texto lo dice.`;
      }
      return `${de}: no se puede comparar.`;
    case 'sin_dato':
      if (r.motivo === 'periodo_no_publicado') return `${de}: la fuente aún no ha publicado ${elP(c.t)}. El último dato es ${conPeriodo(x, L)}.`;
      if (r.motivo === 'antes_de_la_serie') return `${de}: la serie empieza en ${pt(x, x.t0 ?? L.t)}, después de lo que cita el texto.`;
      if (r.motivo === 'base_sin_dato') return `${de}: no hay dato del periodo de partida que cita el texto. El último dato publicado es ${conPeriodo(x, L)}.`;
      return `${de}: no hay dato de ${c.t ? elP(c.t) : 'ese periodo'}.${L ? ` El último dato publicado es ${conPeriodo(x, L)}.` : ''}`;
    default:
      return `${de}.`;
  }
}

// --- El cotejo de una cifra --------------------------------------------------------------------------------------

const COINCIDE = new Set(['coincide', 'coincide_dato_superado', 'coincide_cifra_revisada']);
/** Una hermana cuenta si la cifra es su dato del momento: el último, el del periodo citado o el que había en la fecha del texto. */
const esLaSuya = (r) => r.veredicto === 'coincide' || (r.veredicto === 'coincide_dato_superado' && r.vigente_entonces !== false);

/** Sin leer ficheros: si la cifra puede ser el último dato de la serie o el de un año antes, que van en el índice. */
function quizas(x, c) {
  const puntos = [...(x.prev ? [{ t: x.prev[0], v: x.prev[1] }] : []), { t: x.last[0], v: x.last[1] }];
  const serie = { puntos, unidad: unidadSerie(x), decimales: x.d ?? 1 };
  const af = { valor: c.valor, unidad: c.u, periodo: c.t, matiz: c.matiz };
  const r = c.tipo === 'variacion' || (x.k === 'v' && c.sentido)
    ? cotejarVariacion({ ...af, desde: c.desde ?? null, respecto: c.respecto ?? null, sentido: c.sentido ?? null }, serie, { fechaTexto: c.dia, yaEsVariacion: x.k === 'v' })
    : cotejarNivel(af, serie, { fechaTexto: c.dia });
  return COINCIDE.has(r.veredicto);
}

// Una serie que ya es una variación anual y sale cada mes o cada trimestre (la inflación, el crecimiento del PIB): los textos
// dan también el cambio sobre el mes o el trimestre anterior («el PIB creció un 0,6 %»), que aquí no se publica. Si la frase
// habla de un cambio y no dice que sea en un año, no es seguro que se pueda comparar con la serie.
const PLAZO_CORTO = /intermensual|intertrimestral|\bmensual|\btrimestral|(mes|trimestre) (anterior|pasado|previo)|en un (mes|trimestre)\b/;
const PLAZO_ANUAL = /interanual|\banual|en un ano|ultimo ano|hace un ano|ano anterior|12 meses|doce meses|mismo (mes|trimestre|periodo)/;
const VERBO_DE_CAMBIO = /\b(crec(e|en|io|ieron|ia|imiento)|sub(e|en|io|ieron|ia|ida|ir|iendo)|baj(a|an|o|aron|aba|ada|ar|ando)|aument(a|an|o|aron|aba|ar|ando)|cay(o|eron)|caen?|caida|descen(dio|dieron|so|der)|descien(de|den)|repunt(a|an|o|aron|e)|avan(za|zan|zo|zaron|ce)|retroced(e|en|io|ieron)|increment(a|an|o|aron)|alza|encarec[a-z]+|abarat[a-z]+)\b/;
function plazoTexto(x, c, r, plazo) {
  const u = x.f === 'mensual' ? 'mes' : 'trimestre';
  const L = r.ultimo ?? r.punto;
  const dato = L ? ` El último dato publicado es ${conPeriodo(x, L)}.` : '';
  const suyo = cifraDe({ ...c, valor: Math.abs(c.valor) });
  return plazo === 'corto'
    ? `«${x.n}» mide el cambio sobre el mismo ${u} de un año antes, y el texto da el cambio sobre el ${u} anterior (${suyo}), que aquí no se publica: no se pueden comparar.${dato}`
    : `«${x.n}» mide el cambio sobre el mismo ${u} de un año antes.${dato} El texto dice ${suyo} y no dice respecto a cuándo: si habla del cambio sobre el ${u} anterior, no se puede comparar con este dato. Si el texto dice «interanual» o «en un año», pásalo en \`desde\`.`;
}
/** `corto`: la frase da el cambio sobre el periodo anterior. `sin_decir`: habla de un cambio y no dice respecto a cuándo. */
function plazoDudoso(x, c) {
  if (x.k !== 'v' || (x.f !== 'mensual' && x.f !== 'trimestral')) return null;
  const frase = norm(`${c.cita ?? ''} ${c.dato ?? ''}`);
  if (c.respecto === 'periodo_anterior' || PLAZO_CORTO.test(frase)) return 'corto';
  if (c.respecto === 'un_anio' || PLAZO_ANUAL.test(frase)) return null;
  // «Sube al 3 %» o «baja hasta el 3 %» dicen dónde queda la tasa, no cuánto cambia.
  if (/\b(al|hasta el|hasta un|a un)\s+-?\d/.test(frase)) return null;
  return c.tipo === 'variacion' || c.sentido || VERBO_DE_CAMBIO.test(norm(c.cita ?? '')) ? 'sin_decir' : null;
}

/** Coteja la cifra con una serie en una lectura de lugar. Devuelve null si la serie no tiene datos ahí. */
async function cotejar(ctx, x, c, donde, historia) {
  const serie = await serieDe(ctx, x, donde, c.dia, historia || c.retro);
  if (!serie) return null;
  if (c.retro) {
    serie.actual = serie.puntos.at(-1);
    if (!serie.enFecha?.length) {
      return { x, donde, serie, r: { veredicto: 'no_comprobable', motivo: 'sin_edicion' } };
    }
    // Las búsquedas de periodos, variaciones y revisiones deben operar sobre la misma edición.
    serie.puntos = serie.enFecha;
    serie.revisiones = [];
    serie.estados = serie.estadosEnFecha ?? {};
  }
  let valor = c.valor;
  // «Un déficit del 2,8 %» es un saldo de −2,8 %: la serie guarda el saldo con su signo.
  const deficit = /deficit/.test(norm(c.dato)) && valor > 0 && serie.puntos[serie.puntos.length - 1].v < 0;
  if (deficit) valor = -valor;
  // «El 1 de octubre de 2026» es el periodo de la serie que se escribe así (la población, a principio de trimestre).
  const mismo = c.t && !serie.puntos.some((p) => p.t === c.t) ? serie.puntos.find((p) => periodOf(x.ind, p.t) === periodLabel(c.t)) : null;
  const af = { valor, unidad: c.u, periodo: mismo ? mismo.t : c.t, matiz: deficit && c.matiz === 'mas_de' ? 'menos_de' : deficit && c.matiz === 'menos_de' ? 'mas_de' : c.matiz };
  const op = { fechaTexto: c.dia };
  const variacion = c.tipo === 'variacion' || (x.k === 'v' && c.sentido);
  const r = variacion
    ? cotejarVariacion({ ...af, desde: c.desde ?? null, respecto: c.respecto ?? null, sentido: c.sentido ?? null }, serie, { ...op, yaEsVariacion: x.k === 'v' })
    : cotejarNivel(af, serie, op);
  // Una cifra a años luz de cualquier valor de la serie no la contradice: mide otra cosa (otro ámbito, el total de varios periodos).
  if (r.veredicto === 'no_coincide' && !r.base && compatibles(c.u, serie.unidad)) {
    const enSerie = Math.abs(valor * c.u.escala / serie.unidad.escala);
    const todos = serie.puntos.map((p) => Math.abs(p.v));
    const max = Math.max(...todos);
    const min = Math.min(...todos);
    if (enSerie > 3 * max || (min > 0 && enSerie < min / 3)) return { r: { ...r, veredicto: 'no_comparable', motivo: 'otra_magnitud', rango: [serie.puntos.reduce((a, p) => (p.v < a.v ? p : a)), serie.puntos.reduce((a, p) => (p.v > a.v ? p : a))] }, serie, x, donde, deficit };
  }
  return { r, serie, x, donde, deficit };
}

/** La cifra de España en la comparación europea (Eurostat, definición armonizada), que no siempre es la de la serie nacional. */
async function enEuropa(ctx, x, c) {
  if (!(x.lv & 16) || c.tipo === 'variacion') return null;
  const p = (await leer(ctx, `/mcp-datos/clasificacion/${x.id}.json`))?.paises;
  const es = p?.rows?.find((f) => f[0] === 'ES');
  if (!es || typeof es[2] !== 'number') return null;
  const r = cotejarNivel({ valor: c.valor, unidad: c.u, periodo: c.t, matiz: c.matiz }, { puntos: [{ t: p.t, v: es[2] }], unidad: unidadSerie(x), decimales: x.d ?? 1 }, { fechaTexto: c.dia });
  return r.veredicto === 'coincide' ? { t: p.t, v: es[2] } : null;
}

/** Con historial: se pide solo si puede cambiar el veredicto (una cifra revisada, o saber qué había publicado ese día). */
async function cotejarConHistoria(ctx, x, c, donde) {
  if (c.retro) return cotejar(ctx, x, c, donde, true);
  let k = await cotejar(ctx, x, c, donde, false);
  if (!k || donde.nivel !== 'es') return k;
  const dudoso = k.r.veredicto === 'no_coincide' || k.r.veredicto === 'coincide_dato_superado' || k.r.veredicto === 'coincide_otro_periodo';
  if (dudoso || (c.dia && !c.t && k.r.veredicto === 'coincide')) k = await cotejar(ctx, x, c, donde, true);
  return k;
}

const lugarTexto = (d) => (d.nivel === 'es' ? null : d.nivel === 'ue' ? 'la media de la UE' : d.nivel === 'prov' ? `la provincia de ${d.nombre}` : d.nivel === 'ccaa' ? d.nombre : `${d.nombre} (municipio${d.padre && placeKey(d.padre) !== placeKey(d.nombre) ? ` de ${d.padre}` : ''})`);
function enlaceDe(x, d) {
  if (d.nivel === 'es' || d.nivel === 'ue') return indicatorUrl(x.id);
  const pagina = abs(d.href);
  if (d.nivel === 'muni') return METRICS.some((m) => m.id === x.id) && pagina.includes('/municipio/') ? `${pagina}#dato-${x.id}` : pagina;
  return `${pagina}#dato-${x.id}`;
}
const enCorto = (x) => ({ id: x.id, nombre: x.n, ultimo_dato: `${vt(x, x.last[1])} (${pt(x, x.last[0])})`, fuente: x.src });

/** Los lugares que puede querer decir el texto. */
async function lecturasDe(ctx, c) {
  const k = placeKey(c.lugar ?? '');
  if (!k || ESPANA.test(k)) return { lista: [{ nivel: 'es' }], cierto: true };
  if (UE.test(k)) return { lista: [{ nivel: 'ue' }], cierto: true };
  // El buscador de lugares lee uno o dos ficheros que no pasan por `leer`: se cuentan aparte.
  ctx.lugares ??= new Set();
  if (!ctx.lugares.has(k) && (ctx.leidos?.size ?? 0) + ctx.lugares.size * 2 >= MAX_LECTURAS) throw new SinSaldo();
  ctx.lugares.add(k);
  const tipo = { municipio: 'municipio', provincia: 'provincia', comunidad: 'comunidad' }[c.tipo_lugar] ?? undefined;
  const { lista, nota } = await lugaresDe(ctx, c.lugar, tipo, null);
  let propios = lista;
  if (tipo) {
    const nivel = { municipio: 'muni', provincia: 'prov', comunidad: 'ccaa' }[tipo];
    // Madrid, Murcia o Asturias: la provincia es la comunidad.
    propios = lista.filter((l) => l.nivel === nivel || (nivel === 'prov' && l.nivel === 'ccaa' && !lista.some((o) => o.nivel === 'prov')));
    if (!propios.length) return { lista: [], otros: lista, nota };
  }
  // Varios municipios con el mismo nombre: el más poblado va primero, pero no es seguro que sea ese.
  return { lista: propios, cierto: propios.length === 1, nota };
}

// Solo expresiones que califican el dato. «La economía avanza» no describe una edición.
const ESTADOS_CITA = ['avance', 'provisional', 'estimado', 'previsión', 'definitivo'];
function estadoLiteral(cita) {
  const frase = norm(cita);
  if (/\b(no|sin|aun|todavia|pendiente)\b/.test(frase)) return null;
  const marcas = [
    [/\b(?:dato|resultado|cifra|tasa|ipc|inflacion|estimacion) (?:es |fue )?definitiv[oa]\b/, 'definitivo'],
    [/\b(?:el|un|segun el) avance (?:de|del)\b|\b(?:dato|cifra) (?:de avance|adelantad[oa])\b/, 'avance'],
    [/\b(?:dato|resultado|cifra|tasa|ipc|inflacion) (?:es |fue )?provisional\b/, 'provisional'],
    [/\b(?:dato|cifra|tasa) estimad[oa]\b/, 'estimado'],
    [/\b(?:la|una) prevision (?:de|del)\b/, 'previsión'],
  ].filter(([patron]) => patron.test(frase));
  return marcas.length === 1 ? marcas[0][1] : null;
}

// La referencia de estas seis series es mensual y corresponde a las pensiones en vigor el día 1.
// Una noticia puede publicarse otro día. Solo se interpreta la fecha que califica la observación.
function referenciaMediaPension(c) {
  const frase = norm(c.cita);
  const medida = norm([c.dato, c.unidad, c.cita].join(' '))
    .replace(/\b(?:sin deflactar|no deflactad[oa]s?|no (?:en )?euros constantes)\b/g, '')
    .replace(/\b(?:sin (?:ajustar|corregir|descontar)|no (?:ajustad[oa]s?|corregid[oa]s?)) (?:por |la |el )*(?:inflacion|ipc)\b/g, '');
  if (/\b(?:euros?|precios?) (?:constantes|reales)\b|\ben terminos reales\b|\bdeflactad[oa]s?\b|\b(?:ajustad[oa]s?|corregid[oa]s?) (?:por |a |al |la |el )*(?:inflacion|ipc)\b/.test(medida)) {
    return { aviso: 'Esta media se publica en euros corrientes. Una media en euros constantes requiere un índice de precios y un periodo base.' };
  }
  if (/\b(?:al|a) (?:cierre|fin|final|ultimo dia) (?:del mes|de mes|de (?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre))\b/.test(frase)) {
    return { aviso: referenciaPension + ' El cierre del mes es otro corte.' };
  }
  const dias = [];
  if (/^\d{4}-\d\d-\d\d$/.test(c.t ?? '')) dias.push(c.t);
  for (const m of frase.matchAll(/\b(?:a|al|el) (?:dia )?(?:(\d{4}-\d\d-\d\d)|(\d{1,2}) de ([a-z]+)(?: de (\d{4}))?|(\d{1,2})\/(\d{1,2})\/(\d{4}))\b/g)) {
    if (/\b(?:publicad[oa]|fechad[oa]|escrit[oa]|publico|publicacion|nota|informe|articulo)\s*$/.test(frase.slice(0, m.index))) continue;
    if (/^,?\s+(?:se (?:publico|difundio)|aparecio|se dio a conocer)\b/.test(frase.slice(m.index + m[0].length))) continue;
    if (m[5]) {
      dias.push([m[7], m[6].padStart(2,'0'), m[5].padStart(2,'0')].join('-'));
      continue;
    }
    const mes = MESES.indexOf(m[3]) + 1;
    if (!m[1] && !mes) continue;
    dias.push(m[1] ?? [m[4] ?? c.t?.slice(0,4) ?? '', String(mes).padStart(2,'0'), m[2].padStart(2,'0')].join('-'));
  }
  const mesSolicitado = c.t?.slice(0,7);
  for (const dia of dias) {
    if (!dia.endsWith('-01') || (mesSolicitado && mesSolicitado !== dia.slice(0,7))) {
      return { aviso: referenciaPension + ' La fecha citada y el periodo de la observación deben corresponder al mismo dato.' };
    }
  }
  return { periodo: dias.find(dia => /^\d{4}-/.test(dia))?.slice(0,7) };
}

async function comprobarUna(ctx, ix, c, n) {
  const fila = { n, cita: c.cita };
  const sale = (veredicto, explicacion, mas = {}) => ({ ...fila, veredicto, veredicto_texto: VEREDICTOS[veredicto], explicacion, ...mas });
  const avisos = [];

  // 1. Qué serie.
  const operacion = operacionExterna(c.dato, c.fuente_citada, c.cita);
  if (operacion) return sale('no_comparable', operacion.nota, {
    operacion, dato: { nombre: operacion.nombre }, fuente: { nombre: 'INE' }, enlace: operacion.enlace,
  });
  const s = seriesDe(ix, c);
  if (s.principal && esMediaNominalPension(s.principal.id)) {
    const ref = referenciaMediaPension(c);
    if (ref.aviso) return sale('no_comparable', ref.aviso, {
      dato: enCorto(s.principal), fuente: { nombre: 'Seguridad Social (INSS)' }, enlace: estadisticaPensiones,
    });
    if (ref.periodo && !c.periodoIlegible) c = { ...c, t: ref.periodo };
  }
  const ecv = coberturaEcv(c.dato, c.cita, s.principal?.id, c.t);
  if (ecv) return sale('no_comparable', ecv.nota, {
    operacion:ecv, dato:{nombre:ecv.nombre}, fuente:{nombre:ecv.organismo}, enlace:ecv.enlace,
  });
  const sinCifra = c.valor === undefined || c.valor === null || !Number.isFinite(c.valor);
  if (c.tipo === 'otra' || sinCifra) {
    const relacionado = s.principal ? { dato_relacionado: { ...enCorto(s.principal), enlace: indicatorUrl(s.principal.id) } } : {};
    const motivo = c.tipo === 'otra'
      ? 'Una causa, una opinión, una previsión, una promesa, un récord o un puesto en una clasificación no se cotejan con una cifra de la serie.'
      : 'La afirmación no trae una cifra que cotejar.';
    return sale('no_comprobable', `${motivo}${s.principal ? ` El dato relacionado va en \`dato_relacionado\`, con su periodo.` : ''}`, {
      ...relacionado,
      como_seguir: 'Para un récord («el más bajo desde 2008»), `consultar_indicador` trae `contexto_historico`; para un puesto («la comunidad con más paro»), `comparar_territorios`. Las causas no se atribuyen.',
    });
  }
  if (!s.principal) {
    return sale('sin_dato', `No hay ninguna serie que se llame «${c.dato}». Que falte no dice nada de la cifra.`, {
      ...(s.parecidas.length ? { parecidos: s.parecidas.map(enCorto) } : {}),
      como_seguir: 'Busca el identificador con `buscar_indicadores` y pásalo en `dato`. Si no está entre los indicadores, `buscar_catalogo` busca en todo el INE, Eurostat y el Banco de España.',
    });
  }
  if (c.periodoIlegible) {
    return sale('no_comparable', `No se entiende el periodo «${c.periodoIlegible}»: sin saber de cuándo habla el texto no se puede cotejar.`, {
      dato: { id: s.principal.id, nombre: s.principal.n }, como_seguir: 'Pasa `periodo` como 2026, 2026-T3, 2026-08 o 2026-08-15, o déjalo vacío si el texto no lo dice.',
    });
  }
  if (c.desdeIlegible) avisos.push(`No se entiende \`desde\` («${c.desdeIlegible}»): se ha cotejado como si el texto no dijera respecto a cuándo.`);

  // 2. Qué lugar.
  let lugares;
  try { lugares = await lecturasDe(ctx, c); } catch (e) {
    if (!(e instanceof Aviso)) throw e;
    const parecidos = e.extra?.parecidos;
    return sale(parecidos?.length ? 'no_comparable' : 'sin_dato', parecidos?.length
      ? `No se sabe qué lugar es «${c.lugar}»: hay varios parecidos y no se puede cotejar sin saber cuál.`
      : `No hay datos de un lugar llamado «${c.lugar}»: las series son de España, sus comunidades, provincias y municipios y la media de la UE.`,
    { dato: { id: s.principal.id, nombre: s.principal.n }, ...(parecidos?.length ? { parecidos } : {}), ...(e.extra?.fuente_externa ? { fuente_externa: e.extra.fuente_externa } : {}) });
  }
  if (!lugares.lista.length) {
    return sale('no_comparable', `No hay ${c.tipo_lugar === 'comunidad' ? 'ninguna comunidad autónoma' : c.tipo_lugar === 'provincia' ? 'ninguna provincia' : 'ningún municipio'} que se llame «${c.lugar}».`, {
      dato: { id: s.principal.id, nombre: s.principal.n }, parecidos: lugares.otros.slice(0, 4).map((l) => ({ nombre: l.nombre, tipo: tipoDe(l) })),
    });
  }
  if (lugares.nota) avisos.push(lugares.nota);
  const disponible = (x, d) => (d.nivel === 'es' ? true : d.nivel === 'ue' ? !!(x.lv & 8) : !!(x.lv & BIT[d.nivel]));

  // 3. La serie principal, en cada lugar que puede ser.
  const x = s.principal;
  const pruebas = [];
  for (const d of lugares.lista.filter((l) => disponible(x, l)).slice(0, 3)) {
    const k = await cotejarConHistoria(ctx, x, c, d);
    if (k) pruebas.push(k);
  }
  if (!pruebas.length) {
    // La serie no llega a ese lugar. No se da el de la provincia por el del municipio: es otro dato.
    const d = lugares.lista[0];
    const hermana = [];
    for (const h of s.hermanas.filter((y) => lugares.lista.some((l) => disponible(y, l))).slice(0, MAX_HERMANAS)) {
      for (const l of lugares.lista.filter((o) => disponible(h, o)).slice(0, 2)) {
        const k = await cotejar(ctx, h, c, l, false);
        if (k) hermana.push(k);
      }
    }
    const buena = hermana.find((k) => esLaSuya(k.r));
    const niveles = nivelesDe(x).filter((nv) => nv !== 'paises_ue');
    return sale(buena ? 'no_comparable' : 'sin_dato', d.nivel === 'ue'
      ? `«${x.n}» no tiene la media de la UE. El dato de España es ${vt(x, x.last[1])} (${pt(x, x.last[0])}).`
      : `«${x.n}» no se publica para ${lugarTexto(d)}${niveles.length ? `: existe para España y por ${niveles.join(', ').replace('media_ue', 'la media de la UE')}` : ': solo existe para el conjunto de España'}. No se sustituye por el dato de otro nivel.${buena ? ` La cifra del texto sí coincide con «${buena.x.n}» en ${lugarTexto(buena.donde)}: ${conPeriodo(buena.x, buena.r.punto)}. Si el texto habla de ese dato, pásalo en \`dato\` («${buena.x.id}»).` : ''}`,
    { dato: { id: x.id, nombre: x.n, unidad: x.u }, ...(buena ? { otras_series: [{ id: buena.x.id, nombre: buena.x.n, lugar: lugarTexto(buena.donde), dato: conPeriodo(buena.x, buena.r.punto), veredicto_con_esa_serie: VEREDICTOS[buena.r.veredicto] }] } : {}), ...(avisos.length ? { avisos } : {}), enlace: indicatorUrl(x.id) });
  }
  // La lectura que coincide, si la hay; si no, la primera (el lugar más pequeño con ese nombre que tiene el dato).
  const elegida = pruebas.find((k) => k.r.veredicto === 'coincide') ?? pruebas.find((k) => COINCIDE.has(k.r.veredicto)) ?? pruebas.find((k) => k.r.veredicto === 'coincide_otro_periodo') ?? pruebas[0];
  let { r } = elegida;
  const d = elegida.donde;
  const lugar = lugarTexto(d);
  const lugarCierto = lugares.cierto || !!c.tipo_lugar;
  const actual = elegida.serie.actual;
  const corte = actual ? { fecha_de_corte: c.dia, dato_actual: dato(x, actual.t, actual.v) } : {};
  if (r.motivo === 'sin_edicion') {
    const inicio = elegida.serie.inicioHistorial;
    return sale('no_comprobable', `No hay una edición archivada de esta serie y ámbito para el ${fechaLarga(c.dia)}.${inicio ? ` El historial empieza el ${fechaLarga(inicio)}.` : ''} El dato actual se ofrece por separado.`, {
      ...corte, motivo: r.motivo, ...(inicio ? { historial_desde: inicio } : {}),
      dato: { id: x.id, nombre: x.n, lugar: lugar ?? x.w ?? 'España' }, enlace: enlaceDe(x, d),
    });
  }
  let explicacion = explicar(x, c, r, lugar);
  let veredicto = r.veredicto;
  const otras = [];
  const matiz = s.hermanas?.length ? matizDeOtra(c, x, s.hermanas) : null;
  const plazo = plazoDudoso(x, c);

  // 4. Si no coincide, puede que el texto hable de otra serie con un nombre parecido. Un «no coincide» exige que no.
  const flojo = veredicto === 'no_coincide' || veredicto === 'coincide_otro_periodo' || (veredicto === 'coincide_dato_superado' && r.vigente_entonces === false)
    || (veredicto === 'no_comparable' && (r.motivo === 'unidad' || r.motivo === 'sin_referencia' || r.motivo === 'frecuencia')) || (veredicto === 'sin_dato' && r.motivo !== 'periodo_no_publicado');
  if (flojo) {
    // De España, la criba se hace con el índice (último dato y el de un año antes) y solo se leen las que pueden ser.
    // Las que la frase nombra igual («inflación»: la general y la subyacente) cuentan siempre. Las demás son subgrupos (el paro
    // juvenil, el de las mujeres) y solo cuentan si la cifra es precisa: un «12 %» en redondo coincide con alguno por casualidad.
    const nacional = d.nivel === 'es';
    const precisa = media(c.valor) <= 0.01 * Math.abs(c.valor);
    const candidatas = s.hermanas.filter((h) => s.alias.includes(h) || precisa || h === matiz?.serie);
    if (matiz) candidatas.sort((a, b) => (b === matiz.serie) - (a === matiz.serie));
    const posibles = (nacional ? candidatas.filter((h) => quizas(h, c)) : candidatas).slice(0, MAX_HERMANAS);
    for (const h of posibles) {
      for (const l of lugares.lista.filter((o) => disponible(h, o)).slice(0, 2)) {
        const k = await cotejar(ctx, h, c, l, false);
        if (k && (s.alias.includes(h) ? esLaSuya(k.r) : k.r.veredicto === 'coincide')) { otras.push({ alias: s.alias.includes(h), id: h.id, nombre: h.n, ...(lugarTexto(l) ? { lugar: lugarTexto(l) } : {}), dato: conPeriodo(h, k.r.punto), veredicto_con_esa_serie: VEREDICTOS[k.r.veredicto], fuente: h.src, enlace: enlaceDe(h, l) }); break; }
      }
    }
  }
  // La cifra de España que da Eurostat en la comparación europea: es un dato publicado de este mismo indicador.
  let europeo = null;
  if (flojo && !c.retro && d.nivel === 'es' && !otras.length && (europeo = await enEuropa(ctx, x, c))) {
    veredicto = 'coincide';
    r = { ...r, veredicto, punto: europeo, motivo: 'eurostat' };
    const nacional = elegida.serie.puntos.find((p) => p.t === europeo.t);
    explicacion = `«${x.n}»: es la cifra de España en la comparación europea de Eurostat, ${conPeriodo(x, europeo)}, que usa la misma definición en todos los países.${nacional && nacional.v !== europeo.v ? ` La serie nacional (${x.src}) da ${vt(x, nacional.v)} para ese periodo.` : ''}${r.ultimo && r.ultimo.t !== europeo.t ? ` El último dato nacional publicado es ${conPeriodo(x, r.ultimo)}.` : ''}`;
  }
  const eraNoCoincide = veredicto === 'no_coincide';
  if (eraNoCoincide || (veredicto === 'sin_dato' && otras.length) || (veredicto === 'no_comparable' && otras.length)) {
    if (otras.length) {
      veredicto = 'no_comparable';
      explicacion = `${explicacion} Pero la cifra del texto sí es la de ${otras.map((o) => `«${o.nombre}»${o.lugar ? ` en ${o.lugar}` : ''}: ${o.dato}`).join('; y la de ')}. Si el texto habla de ese dato, vuelve a llamar con su identificador en \`dato\`.`;
    } else if (eraNoCoincide && plazo) {
      veredicto = 'no_comparable';
      explicacion = plazoTexto(x, c, r, plazo);
    } else if (eraNoCoincide && matiz) {
      veredicto = 'no_comparable';
      explicacion = `${explicacion} No es seguro que el texto hable de esta serie: la frase dice «${matiz.palabra}», que es propio de «${matiz.serie.n}». Si habla de ese dato, pasa su identificador («${matiz.serie.id}») en \`dato\`.`;
    } else if (eraNoCoincide && !s.cierta) {
      veredicto = 'no_comparable';
      explicacion = `${explicacion} No es seguro que el texto hable de esta serie${s.otraFuente ? `: cita otra fuente («${c.fuente_citada}») y esta es de ${x.src}` : s.hermanas.length ? `: «${c.dato}» puede ser también ${s.hermanas.map((h) => `«${h.n}»`).join(', ')}` : ''}. Para un veredicto firme, pasa en \`dato\` el identificador exacto.`;
    } else if (eraNoCoincide && d.nivel === 'ue') {
      // De la UE solo se guarda la media de la UE-27 de Eurostat, que llega más tarde que el dato de España: el texto
      // puede hablar de la zona del euro o de un avance posterior. Con eso no se da un «no coincide».
      veredicto = 'no_comparable';
      explicacion = `${explicacion} De la UE aquí solo se guarda la media de la UE-27 que publica Eurostat, que llega más tarde que el dato de España: el texto puede hablar de la zona del euro o de un avance posterior. Para esa cifra, consulta la fuente con \`consultar_eurostat\`.`;
    } else if (eraNoCoincide && !lugarCierto && lugares.lista.length > 1) {
      veredicto = 'no_comparable';
      const cuales = lugares.lista.slice(0, 3).map((l) => `${l.nombre} (${tipoDe(l)})`).join(', ');
      explicacion = `${explicacion} «${c.lugar}» puede ser ${cuales}: para un veredicto firme, di cuál en \`tipo_lugar\`.`;
    }
  } else {
    // Con otro veredicto, solo se avisa de las que la frase nombra igual («inflación» es la general y la subyacente).
    const iguales = otras.filter((o) => o.alias);
    otras.length = 0;
    otras.push(...iguales);
    if (otras.length) avisos.push(`La cifra también es la de ${otras.map((o) => `«${o.nombre}»: ${o.dato}`).join('; ')}.`);
  }
  if (plazo === 'corto' && veredicto !== 'no_comparable' && veredicto !== 'sin_dato') {
    veredicto = 'no_comparable';
    explicacion = plazoTexto(x, c, r, plazo);
    otras.length = 0;
  }
  for (const o of otras) delete o.alias;
  if (COINCIDE.has(veredicto) && !lugarCierto && lugares.lista.length > 1) avisos.push(`«${c.lugar}» se ha entendido como ${d.nivel === 'muni' ? lugarTexto(d) : `${d.nombre} (${tipoDe(d)})`}.`);
  if (elegida.deficit) avisos.push('La serie guarda el saldo con su signo: un déficit es un saldo negativo.');
  if (x.lp) avisos.push(`No es una estadística oficial: son precios de anuncios, ${x.src}. Cítalo así.`);
  if (c.tipo === 'variacion' && x.k === 'v' && !c.desde) avisos.push('Este indicador ya es una variación anual: se ha cotejado la cifra del texto con su valor.');
  if (!c.t && !c.dia && veredicto !== 'coincide') avisos.push('Sin `fecha_del_texto` se ha cotejado como si el texto fuera de hoy. Si es anterior, pásala: citaría el dato de entonces.');
  if (s.hermanas.length && veredicto === 'coincide' && !s.cierta) avisos.push(`«${c.dato}» se ha entendido como «${x.n}».`);

  if (c.retro) {
    explicacion = r.motivo === 'periodo_no_publicado'
      ? `En la serie no consta un dato para ${elP(c.t)} en la edición del ${fechaLarga(c.dia)}. El último dato de esa edición es ${conPeriodo(x, r.ultimo)}.`
      : `Edición archivada al ${fechaLarga(c.dia)}. ${explicacion}`;
  }
  // 5. La fila.
  const P = r.punto ?? r.ultimo;
  const L = r.ultimo;
  // El estado pertenece al mismo punto, ámbito y edición que el valor.
  const estado = P && (P.s ?? (europeo ? null : elegida.serie.estados[P.t]));
  const nuestro = P ? { ...dato(x, P.t, P.v), ...(estado ? { estado } : {}) } : null;
  const literal = estadoLiteral(c.cita);
  const citado = c.estado_citado ?? literal;
  const numerico = veredicto;
  if (P && estado) explicacion += ` Estado de la observación: ${estado}.`;
  if (citado && (numerico === 'coincide' || numerico === 'coincide_dato_superado')) {
    if (literal && c.estado_citado && literal !== c.estado_citado) {
      veredicto = 'no_comprobable';
      explicacion += ' El estado indicado en la consulta contradice la cita literal.';
    } else if (!estado) {
      veredicto = 'no_comprobable';
      explicacion += ` El valor coincide, pero en esta edición no consta el estado «${citado}» que se pide verificar.`;
    } else if (estado !== citado) {
      veredicto = 'no_coincide';
      explicacion += ` La cifra coincide, pero el texto la presenta como «${citado}».`;
    }
  }
  const anual = veredicto === 'coincide' && !r.base && x.k !== 'v' && P && L && P.t === L.t ? variacionAnual(x, elegida.serie.puntos) : null;
  const fuente = fuenteDe(x, d.nivel === 'es' || d.nivel === 'ue' ? undefined : d.nivel);
  if (d.nivel === 'ue' || europeo) { fuente.nombre = x.se?.[0]?.org ?? 'Eurostat'; delete fuente.codigo_serie; delete fuente.url; }
  const enlace = europeo ? `${indicatorUrl(x.id)}#paises` : enlaceDe(x, d);
  if (veredicto === 'no_coincide') avisos.push('Antes de dar este veredicto, comprueba con `dato.que_mide` que el texto habla de esto mismo y no de otra estadística, otro ámbito o un total de varios periodos.');
  return cotejarDocumento({
    ...fila, ...corte, ...(citado ? { estado_citado: citado, veredicto_numerico: numerico } : {}), veredicto, veredicto_texto: VEREDICTOS[veredicto], explicacion,
    dato: { id: x.id, nombre: x.n, unidad: x.u, frecuencia: x.f, lugar: lugar ?? x.w ?? 'España', ...(veredicto === 'no_coincide' || veredicto === 'no_comparable' ? { que_mide: (x.desc ?? '').slice(0, 240) } : {}) },
    ...(nuestro ? { nuestro_dato: nuestro } : {}),
    ...(r.base ? { desde: dato(x, r.base.t, r.base.v), ...(r.calculado !== undefined ? { cambio_calculado: cambioTexto(x, r) } : {}) } : {}),
    ...(L && P && L.t !== P.t ? { ultimo_dato: dato(x, L.t, L.v) } : {}),
    ...(anual?.texto ? { en_un_anio: anual.texto } : {}),
    ...(otras.length ? { otras_series: otras } : {}),
    ...(avisos.length ? { avisos } : {}),
    fuente, enlace,
    ...(P ? { como_citar: `${x.n}${lugar ? ` en ${lugar}` : ''}: ${conPeriodo(x, P)}${estado ? ` (${estado})` : ''}. ${esMediaNominalPension(x.id) ? medidaPension + ' ' + referenciaPension + ' ' : ''}Fuente: ${fuenteCita(x, fuente.nombre)}, ${VIA} (${enlace}).` } : {}),
  }, c, r, d.nivel === 'es');
}

// --- La herramienta ----------------------------------------------------------------------------------------------------

async function comprobarCifras(ctx, args) {
  const ix = await cargarIndice(ctx);
  const hoy = todayIso(new Date(ctx.ahora));
  const dia = fechaDe(args.fecha_del_texto, hoy);
  const lista = args.cifras ?? [];
  if (!lista.length) throw new Aviso('Falta `cifras`: la lista de cifras del texto, una por afirmación.');
  const filas = [];
  const pendientes = [];
  for (let k = 0; k < lista.length; k++) {
    const a = lista[k];
    const p = periodoDe(a.periodo);
    const desde = desdeDe(a.desde);
    const c = {
      cita: a.cita, dato: a.dato, valor: a.valor, unidad: (a.unidad ?? '').trim(), u: unidadDe(a.unidad), lugar: a.lugar, tipo_lugar: a.tipo_lugar,
      tipo: a.tipo ?? 'nivel', t: p.t, periodoIlegible: p.ilegible ?? null, desde: desde.desde ?? null, respecto: desde.respecto ?? null, desdeIlegible: desde.ilegible ?? null,
      estado_citado: a.estado_citado, sentido: a.sentido ?? null, matiz: a.matiz ?? 'exacta', fuente_citada: a.fuente_citada ?? null, dia, retro: !!dia && dia < hoy,
    };
    try {
      filas.push(await comprobarUna(ctx, ix, c, k + 1));
    } catch (e) {
      if (!(e instanceof SinSaldo)) throw e;
      pendientes.push(k + 1);
    }
  }
  const recuento = {};
  for (const f of filas) recuento[f.veredicto] = (recuento[f.veredicto] ?? 0) + 1;
  return {
    que_es: 'Cotejo de las cifras de un texto con las series publicadas. Cada veredicto es sobre una cifra y lleva el periodo del dato con el que se ha comparado: no dice si el texto o quien lo firma aciertan o mienten.',
    ...(dia ? { fecha_del_texto: dia } : {}), comprobado_el: hoy, datos_actualizados: ix.actualizado,
    cifras: filas,
    recuento: Object.fromEntries(Object.keys(VEREDICTOS).filter((v) => recuento[v]).map((v) => [v, recuento[v]])),
    ...(pendientes.length ? { sin_comprobar: { cifras: pendientes, motivo: 'Demasiadas series distintas para una sola llamada. Vuelve a llamar solo con estas.' } } : {}),
    como_presentarlo: 'Una fila por cifra: la cita, el veredicto, nuestro dato con su periodo, la fuente y el enlace. No lo resumas en «verdadero» o «falso» ni pongas nota al texto. «Sin dato» y «no comparable» no son errores del texto: dilo así. «Coincide con un dato ya superado» quiere decir que la cifra fue cierta y ya hay otra más reciente: da las dos con su periodo. No atribuyas causas ni intención. El servidor no ha leído el texto: solo ha cotejado las cifras que le has pasado, así que revisa que cada una diga lo que dice el original.',
    fuente: `Series oficiales reunidas por ${SITE_NAME}; la fuente de cada cifra va en su fila.`,
    enlace: GUIA,
    como_citar: `Cotejo con las series publicadas en ${SITE_NAME} (${SITE}) el ${fechaLarga(hoy)}. La fuente original de cada dato va en su fila.`,
  };
}

const CIFRA = z.object({
  cita: texto(300).describe('La frase del texto, literal, donde aparece la cifra.'),
  dato: texto(120).describe('Qué mide la cifra: el identificador de un indicador («tasa-paro») o su nombre corriente en español («tasa de paro», «paro registrado», «IPC», «alquiler»). Si el texto dice de qué estadística habla, usa el identificador exacto que da `buscar_indicadores`.'),
  valor: z.coerce.number().optional().describe('La cifra, como número con punto decimal y sin unidad: 10.5, 2.4, 1250. Un descenso se da en positivo con `sentido: "baja"`. Vacío solo con `tipo: "otra"`.'),
  unidad: z.string().trim().max(60).optional().describe('La unidad tal como la da el texto: «%», «puntos», «personas», «millones de personas», «euros», «euros al mes», «€/m² al mes», «miles de millones de euros».'),
  periodo: z.coerce.string().trim().max(40).optional().describe('El periodo del que habla el texto, solo si lo dice: 2026, 2026-T3, 2026-08 o 2026-08-15 (también «agosto de 2026» o «tercer trimestre de 2026»). Vacío si no lo dice: se coteja con el último dato que había en `fecha_del_texto`.'),
  lugar: z.string().trim().max(120).optional().describe('El lugar, si no es el conjunto de España: un municipio, una provincia, una comunidad autónoma o «UE» para la media europea.'),
  tipo_lugar: z.enum(['municipio', 'provincia', 'comunidad']).optional().describe('Qué es el lugar, cuando el nombre vale para varios (Madrid, Valencia, Murcia).'),
  tipo: z.enum(['nivel', 'variacion', 'otra']).optional().describe('`nivel` (por defecto): cuánto vale («el paro es del 10,5 %»). `variacion`: cuánto cambia («sube un 12 % desde 2018», «30.000 parados menos que hace un año»). `otra`: una causa, una opinión, una previsión, una promesa, un récord o un puesto en una clasificación, que no se cotejan.'),
  desde: z.coerce.string().trim().max(40).optional().describe('Solo con `tipo: "variacion"`: respecto a cuándo cambia, si el texto lo dice. Un periodo («2018», «2025-T3») o «hace un año» o «periodo anterior».'),
  sentido: z.enum(['sube', 'baja']).optional().describe('Solo con `tipo: "variacion"`: si el texto dice que sube o que baja.'),
  matiz: z.enum(['exacta', 'mas_de', 'menos_de', 'aproximada']).optional().describe('Cómo da la cifra el texto: `exacta` (por defecto), `mas_de` («más de 2,4 millones»), `menos_de` o `aproximada` («unos», «casi», «cerca de»).'),
  estado_citado: z.enum(ESTADOS_CITA).optional().describe('Estado que el texto atribuye expresamente a la observación. Si no se declara ni consta con claridad en la cita, solo se coteja la cifra. La ausencia de marca no acredita un dato definitivo.'),
  fuente_citada: z.string().trim().max(80).optional().describe('La estadística u organismo que cita el texto para esa cifra, si lo dice: «EPA», «SEPE», «Eurostat», «Fotocasa». Nunca quien pronuncia o firma el texto.'),
});

export const COTEJO = [
  {
    nombre: 'comprobar_cifras',
    titulo: 'Comprobar las cifras de un texto',
    descripcion: `Coteja las cifras de un texto (un artículo, un discurso, un informe, un PDF que hayas leído) con las series oficiales publicadas en ${SITE_NAME}. Tú lees el texto y sacas sus cifras, una por afirmación y con su cita literal; el servidor las compara, sin IA, y devuelve un veredicto por cifra, siempre con el periodo y la fuente del dato: «coincide», «coincide con un dato ya superado», «coincide con otro periodo», «coincide con una cifra que la fuente revisó después», «no coincide», «no comparable», «sin dato» o «no comprobable». Hasta ${MAX_CIFRAS} cifras por llamada. Pasa \`fecha_del_texto\` siempre que la sepas: un texto de hace meses citaba el dato de entonces. El veredicto es sobre cada cifra, no sobre el texto ni sobre quien lo dice: no hay «verdadero» ni «falso», ni nota global. Para una sola cifra suelta también vale \`consultar_indicador\`. Úsalo para: «comprueba las cifras de este artículo», «¿son correctos los datos de este discurso?», «¿es verdad que el paro está en el 10,5 %?».`,
    entrada: z.object({
      cifras: z.array(CIFRA).min(1).max(MAX_CIFRAS).describe('Las cifras del texto, una por afirmación. No pongas quién lo dice.'),
      fecha_del_texto: z.coerce.string().trim().max(12).optional().describe('Cuándo se publicó o se dijo el texto, AAAA-MM-DD. Sirve para saber qué dato era el último entonces.'),
    }),
    hacer: comprobarCifras,
  },
];

export { comprobarCifras };
