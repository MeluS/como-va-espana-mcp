import { operacionExterna } from './operaciones.js';
import { citaBalance } from '../../src/lib/balance-interior.ts';
import { clasificarPaises } from '../../src/lib/ranking-paises.ts';
import { csvFila } from './directo.js';
import { componentesBde, cuadroBde } from '../../../ingest/src/sources/balanza-edicion.ts';
import { notasVivienda } from '../../src/lib/documentos-vivienda.ts';
import { avisoEurostat } from '../../src/lib/metodologia-eurostat.ts';
// Las herramientas del servidor MCP: qué puede preguntar un asistente y qué recibe.
// Cada respuesta lleva la fuente oficial del dato, el enlace a su página en la web y una frase lista para citar.
// Las cifras se escriben con las mismas funciones que usan las páginas (src/lib/), así que coinciden con la web.
import { z } from 'zod';
import { SALIDA_INDICADOR, SALIDA_TERRITORIO, SALIDA_BUSCAR, SALIDA_COMPARAR, SALIDA_ULTIMOS } from './contratos.js';
import { MAX_TEXTO } from './limites.js';
import { diaValido, pideIsla, islaConParoIstac, visorParoIstac, parse, norm, placeKey, puntosMunicipales, enlaceObservacion } from '../../src/lib/preguntas.ts';
import { periodOf, periodLabel, computeDelta, esVut, observacionesVut, fmtNumber, tNum, signOf, datoAntiguo, haceCuanto, mesesDe, datoDe } from '../../src/lib/format.ts';
import { notaEurostat, SITE, SITE_NAME, LICENSE, indicatorUrl, citeText, valueText } from '../../src/lib/reuse.ts';
import { europaDe } from '../../src/lib/regiones-ue.ts';
import { trafico24hDe } from '../../src/lib/trafico-24h.ts';
import { accidentesAvanceDe } from '../../src/lib/accidentes-avance.ts';
import { sequiaDe } from '../../src/lib/embalses.ts';
import { terremotosEsteAno } from './terremotos.js';
import { inundableDeMunicipio } from './riesgos.js';
import { aeropuertosDe, puertosDe, AEROPUERTOS_IDS, PUERTOS_IDS } from '../../src/lib/transporte-detalle.ts';
const UE_PRESUPUESTO_IDS = ['ue-saldo-presupuesto', 'ue-saldo-con-ngeu', 'ue-gasto-espana', 'ue-ngeu-espana', 'ue-aportacion-espana'];
import { METRICS, valueOf, capText, ladoTexto } from '../../src/lib/municipios.ts';
import { CCAA_PROV } from '../../src/lib/ccaa-prov.ts';
import { SUMA_ANUAL } from '../../src/lib/suma-anual.ts';
import { empleoDe, sinCifra } from '../../src/lib/empleo.ts';
import { cargar, cargarIndice, cargarTexto } from './datos.js';
import { ALQUILER, ANUNCIOS, alquilerAnunciado } from './alquiler.js';
import { Aviso, abs, VIA, palabras, texto, fechaLarga, sinVacios, GRAFICA, IMAGEN, enLenguas } from './comun.js';
import { calendarioHref } from '../../src/i18n/paginas/calendario.ts';
import { avisosHref } from '../../src/i18n/paginas/avisos.ts';
import { clasificacionHref } from '../../src/i18n/paginas/clasificaciones.ts';
import { balanceHref, compararHref } from '../../src/i18n/balance/formato.ts';
import { noticiasDatosHref } from '../../src/i18n/paginas/articulos.ts';
import { dirce, tramoDirce, esComercioAEAT, desdeMetodoAEAT } from '../../src/lib/rupturas.ts';
import { thin } from '../../src/lib/chart.ts';
import { MAS_RECIENTE } from '../../src/lib/mas-reciente.ts';
import { fuentesCalendarioCensal, fuenteEuropea, tipoDato, tipoFrase, codigoTexto, nombreFuenteTerritorial } from '../../src/lib/serie-origen.ts';
import { serieEnFecha } from '../../src/lib/historial-calc.ts';
import { contextoDe } from '../../src/lib/contexto-historico.ts';
import { EN, enHref } from '../../src/lib/en.ts';
import { LENGUAS, DEFS, fichaHref } from '../../src/lib/lenguas.ts';
import { CCAA_EN, provinciaL, territorioHrefL, municipioHrefL } from '../../src/i18n/territorios.ts';
import { europaHref } from '../../src/i18n/paginas/europa.ts';
import { compararTerritoriosHref } from '../../src/i18n/paginas/comparar-territorios.ts';
import { graficaMedidaHref } from '../../src/i18n/paginas/grafica-medida.ts';
import { mapaHref } from '../../src/i18n/paginas/mapa.ts';
import { municipiosHref } from '../../src/i18n/paginas/municipios.ts';
import { zonaDeMunicipio } from '../../src/lib/zonas-tensionadas.ts';
import { agrupar, ESENCIALES } from '../../src/lib/temas.ts';

// Indicador equivalente que sí se publica por municipio (`consultar_territorio`).
const EN_MUNICIPIOS = { 'tasa-paro': 'tasa-paro-municipios' };
const NIVELES = [[1, 'comunidades'], [2, 'provincias'], [4, 'municipios'], [8, 'media_ue'], [16, 'paises_ue']];
const nivelesDe = (x) => NIVELES.filter(([bit]) => x.lv & bit).map(([, n]) => n);

// --- Cifras y periodos ------------------------------------------------------------------------------------

// El periodo va dentro de `texto` («450 € (2024)») para que nadie dé la cifra sin su año. Si el dato acabó hace más de un
// año, `antiguedad` lo dice con palabras: es el último publicado, pero no es de este año.
const antiguedad = (ind, t) => ind?.edicion_cohorte?.periodo === t ? `Cohorte ${periodOf(ind, t)}, observada en marzo de ${Number(t) + 5}. Edición oficial del ${periodLabel(ind.edicion_cohorte.publicada)}.` : (datoAntiguo(t) ? `${datoDe(periodOf(ind, t))}: es el último que ha publicado la fuente, ${haceCuanto(t)}. Di siempre el año junto a la cifra.` : null);
const conAnio = (txt, ind, t) => `${txt} (${periodOf(ind, t)})`;
// `meses`: los meses que cubre un dato trimestral o semestral («octubre a diciembre de 2025»), como en el recuadro de la gráfica.
const dato = (x, t, v) => { const m = mesesDe(x.ind, t); return { periodo: t, periodo_texto: periodOf(x.ind, t), ...(m ? { meses: m } : {}), valor: v, texto: conAnio(valueText(x.ind, v), x.ind, t) }; };
/** El último dato publicado, con el aviso de antigüedad si acabó hace más de un año. */
const ultimo = (x, t, v) => { const a = antiguedad(x.ind, t); return { ...dato(x, t, v), ...(a ? { antiguedad: a } : {}) }; };

/** Si España ya tiene un periodo más reciente que el de este lugar, lo dice: el desglose por territorio suele salir
 * después (el paro por municipio, una semana después que el de España) y no se debe dar como el dato del mes. */
function espanaYaTiene(x, t, lugar, corte) {
  const es = x?.last?.[0];
  if (!es || !t || es <= t || es.replace(/\d/g, '9') !== t.replace(/\d/g, '9')) return null;
  return {
    periodo: es, periodo_texto: periodOf(x.ind, es),
    aviso: corte ? `${corte} en ${lugar}: ${periodOf(x.ind, t)}. La serie nacional llega a ${periodOf(x.ind, es)}.` : `El dato de ${lugar} es de ${periodOf(x.ind, t)}: la fuente aún no ha publicado el de ${periodOf(x.ind, es)} para este nivel, aunque el de España sí (el desglose por territorio sale más tarde). Di el periodo de cada cifra y no lo presentes como el dato de ${periodOf(x.ind, es)}.`,
  };
}

/** Cómo ha cambiado en un año, con las mismas palabras que la ficha del indicador. */
function variacionAnual(x, puntos) {
  if (x.k === 'v') return { texto: 'Este indicador ya es una variación anual: el propio valor dice cuánto sube o baja en un año.' };
  const c = computeDelta(puntos, x.ind);
  if (!c) return null;
  const sentido = c.dir === 'up' ? 'sube' : c.dir === 'down' ? 'baja' : 'igual';
  // El déficit se guarda en negativo: el valor sube cuando el déficit se reduce, y hay que decirlo para que no se lea al revés.
  const aclara = c.text.startsWith('El déficit') ? { sobre_el_sentido: 'El saldo va en negativo: «sube» quiere decir que se acerca a cero, es decir, que hay menos déficit.' } : {};
  return { texto: c.text.replace(/^[▲▼] /, ''), comparado_con: c.ref, sentido, ...aclara };
}

/** Suma de cada año completo de un flujo mensual o trimestral (los tres últimos) y lo que va del año en curso frente al mismo tramo del anterior. */
function totalesAnuales(x, pts) {
  const last = pts.at(-1);
  if (!last || !/^\d{4}-(?:\d{2}|Q[1-4])$/.test(last.t)) return null;
  const trimestral = /Q/.test(last.t), n = trimestral ? 4 : 12, partes = trimestral ? 'los cuatro trimestres' : 'los doce meses';
  const porAno = new Map();
  for (const p of pts) if (Number.isFinite(p.v) && /^\d{4}-/.test(p.t)) { const a = p.t.slice(0, 4); (porAno.get(a) ?? porAno.set(a, []).get(a)).push(p); }
  const completos = [...porAno].filter(([, ps]) => ps.length === n).map(([a, ps]) => [a, ps.reduce((s, p) => s + p.v, 0)]).slice(-3);
  if (!completos.length) return null;
  const cambio = (a, b) => { if (!b) return null; const c = (a / b - 1) * 100; return `${Math.abs(c) < 0.05 ? 'Igual' : c > 0 ? 'Sube' : 'Baja'} ${fmtNumber(Math.abs(c), 1)} %`; };
  const anos = completos.map(([a, v], i) => sinVacios({ ano: a, total: Math.round(v * 100) / 100, texto: `${valueText(x.ind, v)} en ${a}`, frente_al_ano_anterior: i ? cambio(v, completos[i - 1][1]) : null }));
  const actual = last.t.slice(0, 4), deEste = porAno.get(actual) ?? [];
  let en_curso = null;
  if (deEste.length && deEste.length < n) {
    const hasta = deEste.at(-1).t.slice(5), suma = deEste.reduce((s, p) => s + p.v, 0);
    const previo = (porAno.get(String(Number(actual) - 1)) ?? []).filter((p) => p.t.slice(5) <= hasta);
    const sumaPrevia = previo.length === deEste.length ? previo.reduce((s, p) => s + p.v, 0) : null;
    en_curso = sinVacios({ ano: actual, hasta: periodOf(x.ind, deEste.at(-1).t), periodos: deEste.length, total: Math.round(suma * 100) / 100, texto: `${valueText(x.ind, suma)} en lo que va de ${actual} (hasta ${periodOf(x.ind, deEste.at(-1).t)})`, mismo_tramo_del_ano_anterior: sumaPrevia != null ? valueText(x.ind, sumaPrevia) : null, frente_al_mismo_tramo: cambio(suma, sumaPrevia) });
  }
  return sinVacios({ anos_completos: anos, en_curso, aviso: `Cada año es la suma de ${partes} que publica la fuente (cálculo de ${SITE_NAME}); su cifra anual definitiva puede diferir algo.` });
}

/** Media del mes en curso (hasta el último día publicado) frente al mes anterior completo y a los mismos días de hace un año. */
function mediasDelMes(x, pts) {
  const last = pts.at(-1);
  if (!last || !/^\d{4}-\d{2}-\d{2}$/.test(last.t)) return null;
  const mes = last.t.slice(0, 7);
  const dia = last.t.slice(8);
  const [a, m] = mes.split('-').map(Number);
  const antes = m === 1 ? `${a - 1}-12` : `${a}-${String(m - 1).padStart(2, '0')}`;
  const haceUnAno = `${a - 1}-${mes.slice(5)}`;
  const media = (f) => { const xs = pts.filter((p) => f(p.t) && Number.isFinite(p.v)); return xs.length ? { dias: xs.length, valor: xs.reduce((s, p) => s + p.v, 0) / xs.length, desde: xs[0].t, hasta: xs.at(-1).t } : null; };
  const actual = media((t) => t.startsWith(mes));
  if (!actual) return null;
  const anterior = media((t) => t.startsWith(antes));
  const igual = media((t) => t.startsWith(haceUnAno) && t.slice(8) <= dia);
  const mesTexto = (k) => periodOf({ frequency: 'mensual' }, k);
  const bloque = (r, periodo) => ({ periodo, dias_con_dato: r.dias, media: Number(r.valor.toFixed(4)), texto: `${valueText(x.ind, r.valor)} de media (${periodo})` });
  const cambio = (r) => { if (!r || !r.valor) return null; const c = (actual.valor / r.valor - 1) * 100; return `${Math.abs(c) < 0.05 ? 'Igual' : c > 0 ? 'Sube' : 'Baja'} ${fmtNumber(Math.abs(c), 1)} %`; };
  const enCurso = Number(dia) === 1 ? `1 de ${mesTexto(mes)}` : `del 1 al ${Number(dia)} de ${mesTexto(mes)}`;
  return sinVacios({
    mes_en_curso: bloque(actual, enCurso),
    mes_anterior: anterior ? bloque(anterior, mesTexto(antes)) : null,
    frente_al_mes_anterior: cambio(anterior),
    mismos_dias_hace_un_anio: igual ? bloque(igual, Number(dia) === 1 ? `1 de ${mesTexto(haceUnAno)}` : `del 1 al ${Number(dia)} de ${mesTexto(haceUnAno)}`) : null,
    frente_a_hace_un_anio: cambio(igual),
    aviso: `Media simple de los datos diarios publicados (cálculo de ${SITE_NAME}); el mes en curso aún no está completo.`,
  });
}

/** «2018», «2018-S2», «2018-T3», «2018-Q3», «2018-03» o «2018-03-15» como periodo de la web, o null. */
function periodo(s) {
  const t = String(s ?? '').trim().toUpperCase();
  let m;
  if (/^(19|20)\d\d$/.test(t)) return t;
  if ((m = t.match(/^((?:19|20)\d\d)-?S([12])$/))) return `${m[1]}-S${m[2]}`;
  if ((m = t.match(/^([12])S-?((?:19|20)\d\d)$/))) return `${m[2]}-S${m[1]}`;
  if ((m = t.match(/^((?:19|20)\d\d)-?[QT]([1-4])$/))) return `${m[1]}-Q${m[2]}`;
  if ((m = t.match(/^([1-4])[QT]-?((?:19|20)\d\d)$/))) return `${m[2]}-Q${m[1]}`;
  if ((m = t.match(/^((?:19|20)\d\d)-(\d{1,2})$/)) && Number(m[2]) >= 1 && Number(m[2]) <= 12) return `${m[1]}-${m[2].padStart(2, '0')}`;
  if ((m = t.match(/^((?:19|20)\d\d)-(\d{1,2})-(\d{1,2})$/))) {
    const dia = `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    if (!diaValido(dia)) throw new Aviso(`La fecha ${dia} no existe en el calendario.`);
    return dia;
  }
  return null;
}
/** Fin de un periodo, para que «hasta 2020» incluya todo 2020. */
function finDe(t) {
  const x = tNum(t);
  if (t.length === 4) return x + 1 - 1e-6;
  if (t[5] === 'Q') return x + 0.25 - 1e-6;
  if (t[5] === 'S') return x + 0.5 - 1e-6;
  if (t.length === 7) return x + 1 / 12 - 1e-6;
  return x + 1e-6;
}
function rango(args) {
  const out = { a: -Infinity, b: Infinity };
  for (const k of ['desde', 'hasta']) {
    if (args[k] === undefined || args[k] === null || args[k] === '') continue;
    const t = periodo(args[k]);
    if (!t) throw new Aviso(`No se entiende «${args[k]}» en \`${k}\`. Usa un año (2018), un semestre (2018-S2), un trimestre (2018-T3), un mes (2018-03) o un día (2018-03-15).`);
    if (k === 'desde') { out.a = tNum(t) - 1e-6; out.desde = t; } else { out.b = finDe(t); out.hasta = t; }
  }
  // El margen de out.a puede igualar el fin del semestre anterior. Valida el inicio exacto.
  if (out.desde && tNum(out.desde) > out.b) throw new Aviso('`desde` es posterior a `hasta`.');
  return out;
}
/** Deja como mucho `max` puntos, repartidos y con el primero y el último. */
function reducir(pts, max) {
  if (pts.length <= max) return pts;
  if (max === 1) return [pts[pts.length - 1]];
  const out = [];
  const paso = (pts.length - 1) / (max - 1);
  for (let k = 0; k < max; k++) out.push(pts[Math.round(k * paso)]);
  return out;
}

const conFechas = (args) => [args.desde, args.hasta].some((v) => v !== undefined && v !== null && v !== '');

/**
 * Los datos de la gráfica que se dibuja en el chat: toda la serie (aligerada si es diaria) y, para empezar,
 * el tramo pedido o los últimos quince años, con el selector de años para ver el resto.
 */
function graficaDe(x, quien, lugar, puntos, otra, serie, enlace, fuente = x.src) {
  if (x.id === dirce.indicador && !serie.pedido) {
    puntos = tramoDirce(x.id, puntos);
    if (otra) otra = { ...otra, puntos: otra.puntos.filter(p => p.t >= puntos[0].t) };
  }
  const p = serie.puntos;
  const y0 = Math.floor(tNum(puntos[0].t) + 1e-6);
  const y1 = Math.floor(tNum(puntos[puntos.length - 1].t) + 1e-6);
  // Sin fechas pedidas, los últimos quince años; con fechas, el tramo pedido.
  const conRango = serie.pedido;
  const a = conRango ? (p.length ? Math.floor(tNum(p[0][0]) + 1e-6) : null) : y1 - 15;
  const b = conRango && p.length ? Math.floor(tNum(p[p.length - 1][0]) + 1e-6) : null;
  return {
    ...(x.id === 'precio-electricidad' ? { variacion: computeDelta(puntos, x.ind) } : {}),
    ind: x.ind, quien, ...(lugar ? { lugar } : {}), puntos: thin(puntos), ...(otra?.puntos.length ? { otra: { etiqueta: otra.etiqueta, puntos: thin(otra.puntos) } } : {}),
    desde: a !== null && a > y0 ? a : null, hasta: b !== null && b < y1 ? b + 0.9999 : null, enlace, fuente,
  };
}

/** La serie dentro del rango pedido. Sin rango, los puntos más recientes; con rango, repartidos si no caben. */
function metodologia(p) {
  if (p?.edicion_bde) return { edicion_bde: p.edicion_bde, componentes_bde: componentesBde(p.t ?? p.periodo, p.edicion_bde) };
  if (p?.obs_status_ocde === 'B') return { obs_status_ocde: 'B', nota_metodologica: 'La OCDE señala una ruptura de serie en esta observación.' };
  return p?.marca_eurostat ? { marca_eurostat:p.marca_eurostat, nota_metodologica:notaEurostat(p.marca_eurostat) } : {};
}

/** Con `desde`: cuánto ha cambiado el dato desde el mismo periodo del primer año pedido (el mismo semestre, trimestre o mes
 * que el último) hasta el último del tramo, con las dos cifras. Así se dice «baja 6,92 puntos desde 2019» sin restar. */
function cambioEnIntervalo(x, puntos, args) {
  if (args?.desde == null || x.k === 'v') return null;
  const r = rango(args);
  const dentro = puntos.filter((p) => { const t = tNum(p.t); return t >= r.a && t <= r.b && Number.isFinite(p.v); });
  if (dentro.length < 2) return null;
  const fin = dentro.at(-1), suf = fin.t.slice(4);
  const ini = dentro.find((p) => p.t.slice(4) === suf && p.t < fin.t) ?? dentro[0];
  if (ini === fin) return null;
  if (x.id === dirce.indicador && ini.t < dirce.periodo && fin.t >= dirce.periodo) {
    return { desde: dato(x, ini.t, ini.v), hasta: dato(x, fin.t, fin.v), comparable: false,
      texto: dirce.nota, fuente: dirce.fuente };
  }
  const dec = x.ind.decimals ?? 1, pp = (x.ind.delta ?? (x.ind.unit === '%' ? 'pp' : 'pct')) === 'pp';
  const k = 10 ** Math.min(dec, 2);
  const dif = pp ? (Math.round(fin.v * k) - Math.round(ini.v * k)) / k : fin.v - ini.v;
  const pc = !pp && ini.v ? ((fin.v - ini.v) / Math.abs(ini.v)) * 100 : null;
  const verbo = dif > 0 ? 'Sube' : dif < 0 ? 'Baja' : 'Sin cambios';
  // «Del tercer trimestre de 2019 al…», «del 1 de enero de 2019 al…»; «de noviembre de 2019 a…», «de 2019 a…».
  const a = periodOf(x.ind, ini.t), conArticulo = /^(?:\d+ de |primer|segundo|tercer|cuarto)/.test(a);
  const cuanto = pp ? `${fmtNumber(Math.abs(dif), Math.min(dec, 2))} ${x.ind.unit === '°C' ? '°C' : Math.abs(dif) === 1 ? 'punto' : 'puntos'}` : `${valueText(x.ind, Math.abs(dif))}${pc !== null ? ` (${fmtNumber(Math.abs(pc), 1)} %)` : ''}`;
  return {
    desde: dato(x, ini.t, ini.v), hasta: dato(x, fin.t, fin.v),
    diferencia: Math.round(dif * 100) / 100, ...(pc !== null ? { diferencia_pct: Math.round(pc * 10) / 10 } : {}),
    texto: `${verbo}${dif ? ` ${cuanto}` : ''} ${conArticulo ? 'del' : 'de'} ${a} (${valueText(x.ind, ini.v)}) ${conArticulo ? 'al' : 'a'} ${periodOf(x.ind, fin.t)} (${valueText(x.ind, fin.v)})`,
  };
}

function serieDe(puntos, args, max, extra) {
  const r = rango(args);
  const dentro = puntos.filter((p) => { const x = tNum(p.t); return x >= r.a && x <= r.b; });
  const conRango = r.desde !== undefined || r.hasta !== undefined;
  const elegidos = conRango ? reducir(dentro, max) : dentro.slice(-max);
  const out = {
    columnas: ['periodo', 'valor', ...(extra ? [extra.nombre] : [])],
    puntos: elegidos.map((p) => (extra ? [p.t, p.v, extra.mapa.get(p.t) ?? null] : [p.t, p.v])),
    puntos_en_el_rango: dentro.length,
  };
  const fuentes = elegidos.filter(p => p.origen?.tipo);
  if (fuentes.length) out.procedencia_por_periodo = Object.fromEntries(fuentes.map(p => [p.t, p.origen]));
  const calculos = elegidos.filter(p => p.calculo);
  if (calculos.length) out.calculo_por_periodo = Object.fromEntries(calculos.map(p => [p.t, p.calculo]));
  const rupturas = dentro.filter(p => p.obs_status_ocde === 'B');
  if (rupturas.length) out.obs_status_ocde_por_periodo = Object.fromEntries(rupturas.map(p => [p.t, p.obs_status_ocde]));
  const marcas = elegidos.filter(p => p.marca_eurostat).map(p => [p.t, p.marca_eurostat]);
  if (marcas.length) out.marca_eurostat_por_periodo = Object.fromEntries(marcas);
  if (conRango) {
    const ultimo = dentro.at(-1);
    out.ultimo_del_intervalo = ultimo ? { periodo: ultimo.t, valor: ultimo.v, ...(ultimo.comparacion_interior ? {comparacion_interior: ultimo.comparacion_interior} : {}), ...(ultimo.calculo ? {calculo: ultimo.calculo} : {}), ...(ultimo.origen ? { origen: ultimo.origen } : {}), ...metodologia(ultimo) } : null;
    out.alcance = 'El intervalo se aplica a los puntos de esta serie. El campo general ultimo_dato corresponde a la última observación de la edición consultada.';
  }
  if (elegidos.length < dentro.length) {
    out.nota = conRango
      ? `La serie tiene ${dentro.length} puntos en ese rango: se dan ${elegidos.length} repartidos${elegidos.length === 1 ? ` (solo el último)` : `, con el primero y el último`}. Sube \`max_puntos\` o acota las fechas para verlos todos.`
      : `Se dan los ${elegidos.length} puntos más recientes de ${dentro.length}. Usa \`desde\` y \`hasta\` para ver otro tramo.`;
  }
  if (conRango && !dentro.length && puntos.length) out.nota = `No hay datos en ese rango: la serie va de ${puntos[0].t} a ${puntos[puntos.length - 1].t}.`;
  return out;
}

/** El récord del último dato, como en la ficha: solo dice qué puesto ocupa en la serie, nunca por qué. */
function contextoHistorico(x, c) {
  const con = c.ambito === 'serie' ? 'toda la serie comparable' : c.ambito === 'mes' ? 'el mismo mes de otros años' : 'el mismo trimestre de otros años';
  return {
    texto: c.texto, corto: c.corto, tipo: c.tipo === 'maximo' ? 'máximo' : 'mínimo', comparado_con: con,
    ...(c.toda_la_serie ? { record_de_toda_la_serie: true, serie_desde: c.desde, serie_desde_texto: periodOf(x.ind, c.desde) } : { desde: dato(x, c.referencia.t, c.referencia.v), anos: c.anos }),
    ...(c.ruptura ? { ruptura_de_serie: `Solo se compara desde el ${c.ruptura.toLowerCase()}, cuando empieza el tramo comparable.` } : {}),
    aviso: 'Dice qué puesto ocupa el dato en la serie, no por qué. Dilo con su periodo y sin atribuir causas.',
  };
}

function extremos(x, puntos) {
  const vut = esVut(x.id);
  if (vut) {
    puntos = observacionesVut(x.id, puntos);
    if (puntos.length < 2) return {};
  }
  let lo = puntos[0];
  let hi = puntos[0];
  for (const p of puntos) { if (p.v < lo.v) lo = p; if (p.v > hi.v) hi = p; }
  return { maximo: dato(x, hi.t, hi.v), minimo: dato(x, lo.t, lo.v),
    ...(vut ? { periodo_de_extremos: { desde: puntos[0].t, hasta: puntos.at(-1).t, motivo: 'Observaciones del mismo mes y tramo comparable.' } } : {}) };
}

const serieOrigen = (r) => ({ organismo: r.org, codigo: r.code, ...(r.role ? { parte: r.role } : {}), ...(r.url ? { url: r.url } : {}) });
/**
 * La fuente oficial con el código exacto de la serie de origen, para comprobar el dato en el organismo.
 * `nivel` (ccaa, prov, muni) da la serie de los territorios en vez de la de España.
 */
const fuenteDe = (x, nivel) => {
  const ref = x.sr?.[nivel];
  const series = nivel ? (ref ? [ref] : []) : (x.sc ?? []);
  const url = ref ? ref.url : x.su;
  return { nombre: nombreFuenteTerritorial(x.src, ref), ...(ref?.latest_scope ? { alcance_del_ultimo: ref.latest_scope } : {}), ...(url ? { url } : {}), ...(series.length ? { codigo_serie: series.map(serieOrigen) } : {}) };
};
/** Las fuentes con condiciones propias (portales inmobiliarios) se citan con su nombre completo y su enlace, igual en todas las herramientas. */
const fuenteCita = (x, nombre) => (x.lp ? `${x.src}${x.su ? ` (${x.su})` : ''}` : nombre);
/** Las condiciones de uso del dato: las de la fuente si las tiene propias y, si no, la licencia general de la web. */
const licenciaDato = (x) => (x.lp ? `No es un dato oficial ni tiene licencia abierta. ${x.lp}` : x.lf ? `${x.lf.nombre} (${x.lf.url}). ${x.lf.condiciones}` : `${LICENSE.name}: se puede usar citando la fuente original y a ${SITE_NAME}.`);
/** «, provisional» detrás del periodo cuando la fuente marca así el último dato. */
const marca = (x) => (x.le && x.le !== 'definitivo' ? `, ${x.le}` : '');
// Recurso de ayuda que va siempre junto a un dato delicado (el 024 en el suicidio), como en la web.
const ayudaDe = (x) => (x.ay ? { ayuda: { texto: x.ay, como_usarlo: 'Dilo siempre junto a la cifra, con el teléfono, como hace la web.' } } : {});
const fichaDe = (x, ix) => ({ id: x.id, nombre: x.n, ...(x.desc ? { descripcion: x.desc } : {}), unidad: x.u, decimales: x.d, ...(x.ind.moment ? { momento: x.ind.moment } : {}), frecuencia: x.f, ...(x.cadencia ? { cadencia_publicacion: x.cadencia } : {}), ...(x.edicion_cohorte ? { edicion_cohorte: x.edicion_cohorte } : {}), calendario_censal: fuentesCalendarioCensal(x.id), seccion: ix.secciones.get(x.s) ?? x.s, ambito: x.w ?? 'España' });

// --- Buscar indicadores -----------------------------------------------------------------------------------


// Los asistentes a veces buscan en inglés o con siglas que no salen en el nombre del indicador.
// Solo palabras que no existen en español, para no torcer una consulta bien escrita.
const EN_ESPANOL = {
  unemployment: 'paro', unemployed: 'paro', jobless: 'paro', employment: 'empleo', jobs: 'empleo', housing: 'vivienda', house: 'vivienda', houses: 'vivienda', home: 'vivienda', homes: 'vivienda',
  rent: 'alquiler', rents: 'alquiler', rental: 'alquiler', debt: 'deuda', gdp: 'pib', wage: 'salario', wages: 'salario', salary: 'salario', salaries: 'salario', income: 'renta',
  population: 'poblacion', inflation: 'ipc', cpi: 'ipc', prices: 'precios', price: 'precio', pensions: 'pensiones', pension: 'pension', taxes: 'impuestos', tax: 'impuestos',
  poverty: 'pobreza', crime: 'criminalidad', electricity: 'electricidad', power: 'electricidad', immigration: 'inmigrantes', immigrants: 'inmigrantes', migration: 'migratorio',
  births: 'nacimientos', birth: 'natalidad', deaths: 'defunciones', mortgage: 'hipotecas', mortgages: 'hipotecas', interest: 'interes', exports: 'exportaciones', imports: 'importaciones',
  tourism: 'turistas', tourists: 'turistas', health: 'sanidad', healthcare: 'sanidad', education: 'educacion', growth: 'pib', spending: 'gasto', budget: 'presupuesto',
  minimum: 'minimo', life: 'vida', expectancy: 'esperanza', youth: 'juvenil', women: 'mujeres', men: 'hombres', inequality: 'desigualdad', evictions: 'desahucios',
  waiting: 'espera', fuel: 'gasolina', petrol: 'gasolina', water: 'agua', reservoirs: 'embalses', drought: 'sequia', energy: 'energia', renewables: 'renovables', emissions: 'emisiones',
  deficit: 'deficit', companies: 'empresas', self: 'autonomos', workers: 'ocupados', fertility: 'fecundidad', savings: 'ahorro', productivity: 'productividad',
  epa: 'encuesta poblacion activa', and: '', of: '', the: '', in: '', rate: '', spain: '', spanish: '', public: 'publica', average: 'medio',
};
const traducir = (q) => q.split(/\s+/).map((w) => { const k = norm(w).replace(/[^a-z]/g, ''); return k in EN_ESPANOL ? EN_ESPANOL[k] : w; }).filter(Boolean).join(' ');

function buscar(ix, consulta) {
  const original = String(consulta ?? '').trim();
  const q = traducir(original) || original;
  if (!q) return { lista: ix.lista.slice(), paginas: [] };
  const p = parse(q, ix.ask);
  if (p.medidaEcv) return { lista:[], paginas:[], exacto:false, alias:0, claros:0, nombrados:new Set(), operacion:p.medidaEcv };
  const ws = palabras(q);
  const porNombre = [];
  const porTexto = [];
  const parcial = [];
  for (const x of ix.lista) {
    x.pn ??= palabras(`${x.n} ${x.id.replace(/-/g, ' ')}`);
    x.pt ??= ` ${norm(`${x.n} ${x.id} ${x.desc ?? ''} ${ix.secciones.get(x.s) ?? ''} ${x.src}`).replace(/[^a-z0-9ñ]+/g, ' ')}`;
    if (!ws.length) continue;
    const enNombre = (w) => x.pn.some((n) => n === w || (w.length >= 4 && n.startsWith(w)));
    if (ws.every(enNombre)) porNombre.push(x);
    else if (ws.every((w) => x.pt.includes(` ${w}`))) porTexto.push(x);
    else { const n = ws.filter((w) => enNombre(w) || x.pt.includes(` ${w}`)).length; if (n) parcial.push([n, x]); }
  }
  porNombre.sort((a, b) => a.pn.length - b.pn.length);
  const vistos = new Set();
  const lista = [];
  const add = (x) => { if (x && !vistos.has(x.id)) { vistos.add(x.id); lista.push(x); } };
  // Los que nombra la frase por alias, primero los que tienen en su nombre más palabras de la consulta: en «médicos por
  // habitante», «habitante» también lleva a la población, pero lo que se busca son los médicos.
  // «por habitante» o «por cada 1.000 habitantes» es la unidad, no la población: esa solo si se nombra.
  const porHabitante = /\bpor\s+(?:cada\s+)?(?:[\d.]+\s+|mil\s+|cien\s+mil\s+)?hab(?:itantes?|\.)?\b/i.test(norm(q)) && !/\bpoblacion\b/.test(norm(q));
  const enSuNombre = (x) => ws.filter((w) => x.pn?.some((n) => n === w || (w.length >= 4 && n.startsWith(w)))).length;
  p.ids.filter((id) => !(porHabitante && id === 'poblacion')).map((id, i) => [ix.porId.get(id), i]).filter(([x]) => x)
    .sort((a, b) => enSuNombre(b[0]) - enSuNombre(a[0]) || a[1] - b[1]).forEach(([x]) => add(x));
  const alias = lista.length;
  porNombre.forEach(add);
  // Hasta aquí, los que la frase nombra (por alias o por su nombre); los demás solo la traen en su descripción.
  const claros = lista.length;
  porTexto.sort((a, b) => enSuNombre(b) - enSuNombre(a) || a.pn.length - b.pn.length).forEach(add);
  // Si ninguna ficha tiene todas las palabras, las que tienen más.
  if (!lista.length) parcial.sort((a, b) => b[0] - a[0]).forEach(([, x]) => add(x));
  return { lista, paginas: p.links.map((l) => ({ titulo: l.t, enlace: abs(l.u) })), exacto: p.ids.length > 0 || porNombre.length > 0, alias, claros, nombrados: new Set(porNombre) };
}

/** Un indicador en una línea: su último dato y el cambio en un año. */
function datoCorto(x) {
  const v = variacionAnual(x, x.prev ? [{ t: x.prev[0], v: x.prev[1] }, { t: x.last[0], v: x.last[1] }] : []);
  // Una variación («2,7 %» del PIB) sin decir frente a qué se leía como «respecto al trimestre anterior»: va qué mide.
  const queMide = x.k === 'v' && x.desc ? x.desc.split(/(?<=\.)\s/)[0] : null;
  return { id: x.id, nombre: x.n, ultimo_dato: `${valueText(x.ind, x.last[1])} (${periodOf(x.ind, x.last[0])}${marca(x)})`, ...(x.k === 'v' ? { unidad: x.u, ...(queMide ? { que_mide: queMide } : {}) } : v ? { en_un_anio: v.texto } : {}), ...(x.ch ? { contexto_historico: x.ch } : {}), fuente: x.src, enlace: indicatorUrl(x.id) };
}

const enCorto = (x, ix) => ({
  id: x.id, nombre: x.n, seccion: ix.secciones.get(x.s) ?? x.s, ultimo_dato: `${valueText(x.ind, x.last[1])} (${periodOf(x.ind, x.last[0])}${marca(x)})`,
  unidad: x.u, frecuencia: x.f, desde: x.t0, fuente: x.src, tambien_por: nivelesDe(x), enlace: indicatorUrl(x.id),
});

/** Fotocasa o idealista no publican ese lugar: lo dice y deja el dato más cercano de los portales, en `alquiler_anunciado`. */
function sinDatoPropio(out, x, nombre) {
  const fc = out.alquiler_anunciado.segun_fotocasa;
  return { ...out, avisos: [...(out.avisos ?? []), `«${x.n}» no se publica para ${nombre}: los portales solo dan comunidades, provincias, capitales y los municipios de sus listas del mes. \`alquiler_anunciado\` trae el dato más cercano que publican, y dice de dónde es.`], enlace: fc.enlace, como_citar: fc.como_citar };
}

async function buscarIndicadores(ctx, args) {
  const ix = await cargarIndice(ctx);
  let seccion = null;
  if (args.seccion) {
    const s = norm(args.seccion).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    seccion = [...ix.secciones].find(([slug, nombre]) => slug === s || norm(nombre) === norm(args.seccion))?.[0] ?? null;
    if (!seccion) throw new Aviso(`No hay ninguna sección «${args.seccion}».`, { secciones: [...ix.secciones].map(([id, nombre]) => ({ id, nombre })) });
  }
  const cuenta = (slug) => ix.lista.filter((x) => x.s === slug).length;
  if (!args.consulta && !seccion) {
    return {
      version_catalogo: ix.version_catalogo, total_indicadores: ix.lista.length,
      fuente: { nombre: 'Catálogo de indicadores de ¿Cómo va España?', url: `${SITE}/datos/indicadores.json` },
      secciones: [...ix.secciones].map(([id, nombre]) => ({ id, nombre, indicadores: cuenta(id) })),
      como_seguir: 'Pasa `consulta` con lo que buscas en español («paro», «alquiler», «deuda pública») o `seccion` para ver todos los indicadores de una sección.',
      datos_actualizados: ix.actualizado, enlace: `${SITE}/datos-abiertos/`,
    };
  }
  const operacion = operacionExterna(args.consulta);
  if (operacion) return { consulta: args.consulta, encontrados: 0, indicadores: [], nota: operacion.nota, operacion, como_seguir: 'Consulta las tablas del INE con buscar_catalogo.' };
  const r = buscar(ix, args.consulta);
  const ecv = r.operacion;
  if (ecv) return { consulta:args.consulta, encontrados:0, indicadores:[], operacion:ecv, nota:ecv.nota, como_seguir:'Consulta la tabla de Eurostat y selecciona la población, el territorio y el periodo.' };
  const todos = seccion ? r.lista.filter((x) => x.s === seccion) : r.lista;
  const limite = args.limite ?? (args.consulta ? 10 : 60);
  const saltar = args.saltar ?? 0;
  const pagina = todos.slice(saltar, saltar + limite);
  const out = { version_catalogo: ix.version_catalogo, consulta: args.consulta ?? null, ...(seccion ? { seccion: ix.secciones.get(seccion) } : {}), encontrados: todos.length, ...(saltar ? { desde_el: saltar + 1 } : {}), indicadores: pagina.map((x) => enCorto(x, ix)) };
  if (todos.length > saltar + limite) out.nota = `Hay ${todos.length}: se muestran del ${saltar + 1} al ${saltar + pagina.length}. Pasa \`saltar: ${saltar + limite}\` para ver los siguientes, sube \`limite\` o afina la consulta.`;
  else if (saltar && !pagina.length) out.nota = `Hay ${todos.length}: con \`saltar: ${saltar}\` no queda ninguno.`;
  if (!todos.length) out.nota = 'Ningún indicador coincide. Prueba con otra palabra en español, más corta («paro», «vivienda», «pensiones»), o llama sin `consulta` para ver las secciones.';
  else if (args.consulta && !r.exacto) out.nota = 'Ningún indicador tiene todas las palabras de la consulta: estos son los más parecidos.';
  if (r.paginas.length) out.paginas_relacionadas = r.paginas;
  out.como_seguir = 'Con el `id` de un indicador: `consultar_indicador` (serie de España), `consultar_territorio` (una comunidad, provincia o municipio), `comparar_territorios` (clasificación) o `comparar_presidentes`.';
  return out;
}

/** El indicador que nombra el asistente: su identificador, la dirección de su página o su nombre. */
async function indicadorDe(ctx, texto) {
  const ix = await cargarIndice(ctx);
  const raw = String(texto ?? '').trim();
  if (!raw) throw new Aviso('Falta `indicador`. Búscalo antes con `buscar_indicadores`.');
  const id = raw.toLowerCase().replace(/^.*\/(?:indicador|insertar|datos)\//, '').replace(/[/?#.].*$/, '');
  const slug = norm(raw).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const directo = ix.porId.get(id) ?? ix.porId.get(slug);
  if (directo) return { ix, x: directo };
  const r = buscar(ix, raw);
  if (r.operacion) throw new Aviso(r.operacion.nota, { operacion:r.operacion, enlace:r.operacion.enlace });
  if (!r.lista.length || !r.exacto) {
    throw new Aviso(`No hay ningún indicador «${raw}».`, { parecidos: r.lista.slice(0, 6).map((x) => ({ id: x.id, nombre: x.n })), como_seguir: 'Usa `buscar_indicadores` para encontrar el identificador.' });
  }
  const x = r.lista[0];
  const otros = r.lista.slice(1, 5).map((o) => ({ id: o.id, nombre: o.n }));
  return { ix, x, entendido: norm(x.n) === norm(raw) ? null : { texto: `«${raw}» se ha entendido como el indicador «${x.n}» (${x.id}).`, ...(otros.length ? { otros_parecidos: otros } : {}) } };
}

// --- Un indicador ---------------------------------------------------------------------------------------

/** Lo que cambió después del día pedido, en una frase: periodos nuevos, revisiones de la fuente y cambios de la web. */
function despuesDe(cambios) {
  const suma = (f, k) => cambios.filter(f).reduce((a, e) => a + (e[k]?.length ?? 0), 0);
  const nuevos = suma(() => true, 'nuevos');
  const fuente = suma((e) => e.origen !== 'web', 'revisados');
  const web = cambios.filter((e) => e.origen === 'web');
  const partes = [];
  if (nuevos) partes.push(nuevos === 1 ? 'llegó un periodo nuevo' : `llegaron ${nuevos} periodos nuevos`);
  if (fuente) partes.push(fuente === 1 ? 'la fuente cambió una cifra ya publicada' : `la fuente cambió ${fuente} cifras ya publicadas`);
  if (web.length) partes.push(`la web cambió la serie (${[...new Set(web.map((e) => e.motivo).filter(Boolean))].join('; ')})`);
  const frase = partes.length > 1 ? `${partes.slice(0, -1).join('; ')}; y ${partes[partes.length - 1]}` : partes[0];
  return partes.length ? `Después de ese día ${frase}.` : 'Desde ese día no ha cambiado ninguna cifra.';
}

/** Muertes en carretera en lo que va de año (DGT, a 24 horas): de España (con cada comunidad) o de un lugar. */
async function trafico24h(ctx, l) {
  const d = await cargar(ctx, '/mcp-datos/trafico-24h.json');
  const f = trafico24hDe(d, l?.nivel, l?.codigo);
  if (!f) return null;
  const por = l ? {} : { por_comunidad: Object.entries(d.ccaa).map(([c, x]) => ({ codigo: c, nombre: x.nombre, fallecidos: x.fallecidos[1], fallecidos_anterior: x.fallecidos[0] })).sort((a, b) => b.fallecidos - a.fallecidos) };
  return { ...f, que_es: d.que_es, aviso: d.aviso, fuente: d.fuente, url_fuente: l?.nivel === 'prov' ? d.url_provincias : d.url, ...por, enlace: l ? `${abs(l.href)}#en-lo-que-va-de-ano` : `${SITE}/indicador/muertes-trafico/#en-lo-que-va-de-ano` };
}

const PROYECCION_IDS = ['poblacion', 'mayores-65-pct', 'edad-media'];
/** Los años de una proyección que se dan: de cinco en cinco los primeros 15 y de diez en diez después, y el último. */
function hitosProyeccion(p, base) {
  const anios = Object.keys(p.poblacion).map(Number).sort((a, b) => a - b);
  const fin = anios[anios.length - 1];
  return anios.filter((a) => a === fin || (a - base <= 15 ? (a - base) % 5 === 0 : (a - base - 15) % 10 === 0))
    .map((a) => sinVacios({ anio: a, poblacion: p.poblacion[a], mayores_65_pct: p.mayores_65_pct?.[a], edad_media: p.edad_media?.[a] }));
}
function cambioProyeccion(c, base) {
  const fin = Math.max(...Object.keys(c.poblacion).map(Number));
  const p0 = c.poblacion[base], p1 = c.poblacion[fin];
  return sinVacios({ [`poblacion_${base}`]: p0, [`poblacion_${fin}`]: p1, cambio_pct: p0 ? Math.round((p1 / p0 - 1) * 1000) / 10 : null, [`mayores_65_pct_${fin}`]: c.mayores_65_pct?.[fin], [`edad_media_${fin}`]: c.edad_media?.[fin] });
}

// ultimo_dato mantiene su contrato global. La cita de una petición acotada sigue el tramo pedido.
function citarIntervalo(out, x, estados, organismo, corte) {
  if (!Object.hasOwn(out.serie, 'ultimo_del_intervalo')) return out;
  const p = out.serie.ultimo_del_intervalo;
  out.dato_del_intervalo = null;
  if (!p) {
    out.como_citar = `Sin observaciones de «${x.n}» en el intervalo solicitado.`;
    return out;
  }
  const estado = tipoDato({ id: x.id, status_from: organismo }, { estado: estados }, p.periodo, p.origen?.organismo) ?? 'sin indicar';
  out.dato_del_intervalo = { ...dato(x, p.periodo, p.valor), ...(p.comparacion_interior ? {comparacion_interior:p.comparacion_interior} : {}), ...(p.calculo ? {calculo: p.calculo} : {}), ...metodologia(p), unidad: x.u, fuente: p.origen ?? out.fuente, ...(corte ? {} : { estado }) };
  out.como_citar = citeText(x.ind, { t: p.periodo, v: p.valor, edicion_bde:p.edicion_bde, origen:p.origen, marca_eurostat:p.marca_eurostat, edicionHistorica: !!corte });
  if (!corte && p.comparacion_interior) out.como_citar += ' ' + citaBalance(p.comparacion_interior);
  if (p.obs_status_ocde === 'B') out.como_citar += ' La OCDE marca una ruptura de serie en esta observación.';
  if (corte) out.como_citar += ` Valores reconstruidos al cierre de ${corte}; unidad y fuente de la edición actual.`;
  else if (!['sin indicar', 'definitivo'].includes(estado)) out.como_citar += ` Estado: ${estado}.`;
  return out;
}

// El índice de avisos es estático durante toda la vida de esta publicación.
let indicadoresConAvisos;
/** Lengua de la conversación: con ella, el nombre y la página del indicador van solo en esa lengua. */
export const IDIOMA_CONVERSACION = z.enum(['es', 'en', 'ca', 'gl', 'eu']).optional().describe('Lengua en la que habla la persona (`es`, `en`, `ca`, `gl` o `eu`). Con ella, el nombre y la página en otra lengua (`en_ingles`, `otras_lenguas`) van solo en esa lengua, o no van si es `es`; sin ella, van las cuatro.');

async function consultarIndicador(ctx, args) {
  const { ix, x, entendido } = await indicadorDe(ctx, args.indicador);
  const d = await cargar(ctx, `/datos/${x.id}.json`);
  if (!d?.points?.length) throw new Aviso(`No se ha podido leer la serie de «${x.n}».`);
  let pts = d.points;
  // Con `publicado_el`, la serie tal como estaba ese día: se deshacen los periodos nuevos y las revisiones posteriores.
  let comoEstaba = null;
  if (args.publicado_el) {
    const dia = String(args.publicado_el).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia) || !Number.isFinite(Date.parse(dia)) || new Date(dia).toISOString().slice(0, 10) !== dia) throw new Aviso('`publicado_el` va como AAAA-MM-DD, por ejemplo 2026-12-02.');
    if (dia > new Date(ctx.ahora).toISOString().slice(0, 10)) throw new Aviso('`publicado_el` no puede ser una fecha futura.');
    const h = await cargar(ctx, `/datos/historial/${x.id}.json`);
    if (!h) throw new Aviso(`No hay historial de publicación de «${x.n}».`);
    const antes = serieEnFecha(pts, { desde: h.since, eventos: h.events }, dia);
    if (!antes) throw new Aviso(`El historial de «${x.n}» empieza el ${h.since}: no se puede saber cómo estaba antes.`, { historial: `${SITE}/datos/historial/${x.id}.json` });
    const cambios = h.events.filter((e) => e.fecha.slice(0, 10) > dia);
    comoEstaba = {
      dia, historial: `${SITE}/datos/historial/${x.id}.json`,
      despues: cambios.length ? despuesDe(cambios) : 'Desde ese día no ha cambiado nada.',
    };
    pts = antes;
    if (!pts.length) throw new Aviso(`«${x.n}» no tenía datos publicados el ${dia}.`);
  }
  const last = pts[pts.length - 1];
  if (comoEstaba) {
    const alcance = `Valores de ${x.w ?? 'España'} reconstruidos al cierre del ${comoEstaba.dia}. El nombre, la unidad, la definición y la procedencia son los de la edición actual (${ix.actualizado}); el historial no conserva sus versiones anteriores. No se reconstruyen UE, estados, márgenes de error ni imágenes de aquel día.`;
    const serie = serieDe(pts, args, args.max_puntos ?? 60);
    serie.total_puntos = pts.length;
    const enlace = indicatorUrl(x.id);
    return citarIntervalo({
      indicador: { ...fichaDe(x, ix), metadatos: 'edición actual', metadatos_actualizados_el: ix.actualizado },
      ultimo_dato: dato(x, last.t, last.v), primer_dato: dato(x, pts[0].t, pts[0].v), serie,
      como_estaba_el_dia: { ...comoEstaba, alcance },
      fuente: { ...fuenteDe(x), alcance: 'Procedencia de la edición actual; no acredita el organismo ni los códigos que figuraban en la fecha del corte.' },
      enlace, como_citar: `${x.n}: ${valueText(x.ind, last.v)} (${periodOf(x.ind, last.t)}), según el historial de ${SITE_NAME} al cierre del ${comoEstaba.dia} (${enlace}). La unidad y la procedencia publicadas corresponden a la edición actual: ${x.src}.`,
      licencia: x.lp ?? (x.lf ? `${x.lf.nombre}. ${x.lf.condiciones}` : LICENSE.name), ...ayudaDe(x),
      [GRAFICA]: { ...graficaDe(x, x.w ?? 'España', null, pts, null, { puntos: serie.puntos, pedido: conFechas(args) }, enlace), publicado_el: comoEstaba.dia, fuente: `${x.src} (procedencia actual; corte de valores: ${comoEstaba.dia})` },
    }, x, null, null, comoEstaba.dia);
  }
  const ue = Array.isArray(d.eu) && d.eu.length ? d.eu : null;
  const max = args.max_puntos ?? 60;
  // Alquiler: primero el Índice Inmobiliario Fotocasa (la referencia) e idealista; el dato oficial va después.
  const anunciado = (ALQUILER.has(x.id) || ANUNCIOS.has(x.id)) && !args.publicado_el ? await alquilerAnunciado(ctx, 'es') : null;
  const out = {
    ...(anunciado ? { alquiler_anunciado: anunciado } : {}),
    indicador: fichaDe(x, ix),
    ...(entendido ? { aviso: entendido } : {}),
    // Provisional, avance, estimado o definitivo, según lo marque la fuente; «sin indicar» si la fuente no lo dice.
    ultimo_dato: { ...ultimo(x, last.t, last.v), ...(last.comparacion_interior ? {comparacion_interior:last.comparacion_interior} : {}), ...(last.calculo ? {calculo: last.calculo} : {}), ...metodologia(last), ...(last.origen ? { fuente: last.origen } : {}), estado: d.last_status ?? 'sin indicar', sobre_el_estado: tipoFrase({ id: x.id, status_from: d.status_from ?? null }, d.last_status ?? null, last.origen?.organismo) },
    ...ayudaDe(x),
    // Solo aparece cuando el dato no está al día: retenido por el control de calidad, pendiente de recoger o antiguo.
    ...(x.e ? { estado_del_dato: { estado: x.e[0], aviso: x.e[1], mas: `${SITE}/estado/` } } : {}),
  };
  // «Seguir este dato» de la ficha: aviso de la web cuando salga un periodo nuevo (los datos diarios y semanales no se siguen).
  if (!indicadoresConAvisos) {
    const filas = (await cargar(ctx, '/avisos/indice.json'))?.datos;
    if (filas) indicadoresConAvisos = new Set(filas.map((f) => f[0]));
  }
  if (indicadoresConAvisos?.has(x.id)) out.seguir_este_dato = `${SITE}/avisos/?dato=${x.id}`;
  // Todos los indicadores tienen ficha en inglés (/en/): su nombre en inglés y su página, para quien pregunta en inglés.
  // Con `idioma`, solo la lengua de la conversación (en castellano, ninguna): el dato va una sola vez, y esto es su nombre y su página.
  const idioma = args.idioma;
  // Con serie que dibujar, también la gráfica a medida en esa lengua (la misma que `grafica.a_medida`).
  const aMedida = (l) => (pts.length > 1 ? { grafica_a_medida: `${SITE}${graficaMedidaHref(l)}?dato=${x.id}&lugares=es` } : {});
  if (EN[x.id] && (!idioma || idioma === 'en')) out.en_ingles = { nombre: EN[x.id].name, enlace: `${SITE}${enHref(x.id)}`, ...aMedida('en') };
  // Lo mismo en catalán, gallego y euskera (/ca/, /gl/, /eu/): su nombre y su página en cada lengua.
  const otras = LENGUAS.filter((l) => !idioma || idioma === l);
  if (DEFS.ca.ind[x.id] && otras.length) out.otras_lenguas = Object.fromEntries(otras.map((l) => [l, { nombre: DEFS[l].ind[x.id].name, enlace: `${SITE}${fichaHref(l, x.id)}`, ...aMedida(l) }]));
  // La fuente sale con mucho retraso y el organismo da cifras más recientes en otra estadística (como la ficha de la web).
  const mr = MAS_RECIENTE[x.id];
  const recientes = mr ? mr.ids.map(({ id, que_es }) => { const y = ix.porId.get(id); return y ? { ...datoCorto(y), que_es } : null; }).filter(Boolean) : [];
  if (recientes.length) out.datos_mas_recientes = { nota: mr.nota, indicadores: recientes };
  // Muertes en carretera: lo que va de año, del cuadro diario a 24 horas de la DGT (la serie es la cifra a 30 días).
  if (x.id === 'muertes-trafico' && !args.publicado_el) {
    const t = await trafico24h(ctx, null);
    if (t) out.en_lo_que_va_de_ano = t;
    // El número de fallecidos del último año cerrado (balance de la DGT), del que sale la tasa de ese año.
    const fp = [...pts].reverse().find((p) => p.fallecidos > 0);
    if (fp) out.fallecidos_a_30_dias = { periodo: fp.t, valor: fp.fallecidos, texto: `${fmtNumber(fp.fallecidos, 0)} personas (${fp.t})`, que_es: 'Personas fallecidas en accidentes de tráfico en los 30 días siguientes, en vías urbanas e interurbanas, según el balance anual de la DGT: es el número del que sale la tasa de ese año.', fuente: 'DGT, balance anual de siniestralidad' };
  }
  // Accidentes de trabajo: lo que va de año, del avance mensual (la serie son los años completos con datos definitivos).
  if (x.id.startsWith('accidentes-trabajo') && !args.publicado_el) {
    const d = await cargar(ctx, '/mcp-datos/accidentes-avance.json');
    const f = accidentesAvanceDe(d);
    if (f) out.en_lo_que_va_de_ano = { ...f, accidentes_in_itinere: d.in_itinere[1], accidentes_in_itinere_anterior: d.in_itinere[0], que_es: d.que_es, aviso: d.aviso, fuente: d.fuente, url_fuente: d.url, enlace: `${SITE}/indicador/accidentes-trabajo-mortales/#en-lo-que-va-de-ano` };
  }
  // Víctimas mortales de violencia de género: la fecha de corte de la ficha, que hay que decir siempre.
  if ((x.id === 'victimas-mortales-violencia-genero' || x.id === 'huerfanos-violencia-genero') && !args.publicado_el) {
    const v = await cargar(ctx, '/mcp-datos/victimas-mortales.json');
    if (v) out.fecha_de_corte = { fecha: v.fecha, anio: v.anio, victimas_en_el_anio: v.victimas, victimas_desde_2003: v.desde_2003, con_denuncia_previa: v.con_denuncia_previa, huerfanos_menores: v.huerfanos_menores, por_comunidad: v.por_comunidad?.map((c) => ({ comunidad: c.name, victimas: c.victimas })), anio_anterior_completo: v.anio_anterior, que_es: v.que_es, aviso: 'La serie trae solo los años cerrados; esto es lo que va del año en curso. Di siempre la fecha de corte: la cifra cambia con cada caso confirmado, y no compares lo que va de año con un año entero como si fuera una subida o una bajada.', fuente: v.fuente, url_fuente: v.url, enlace: `${SITE}/indicador/victimas-mortales-violencia-genero/#fecha-de-corte` };
  }
  if (x.id === 'aceite-oliva-origen') out.mas_alimentos = 'El precio en origen de cien productos agrarios y, en una treintena de alimentos frescos, el de origen frente al de los mercados mayoristas: `datos_a_fondo` con `tema: "precios_de_los_alimentos"`. Lo que sube el aceite en la tienda: «cesta-aceite-oliva».';
  // Agua embalsada: la sequía y la escasez del informe mensual del ministerio, y dónde ver cada embalse.
  if (x.id === 'agua-embalsada' && !args.publicado_el) {
    const sq = sequiaDe(await cargar(ctx, '/mcp-datos/sequia.json'));
    if (sq) out.sequia_y_escasez = { ...sq, enlace: `${SITE}/indicador/agua-embalsada/#sequia` };
    out.cada_embalse = 'Cada uno de los embalses, con su provincia y su cuenca: `datos_a_fondo` con `tema: "embalses"`.';
  }
  // Incendios: los mayores del año en curso y del anterior, del EFFIS.
  if (x.id === 'superficie-quemada' && !args.publicado_el) {
    const m = await cargar(ctx, '/mcp-datos/incendios-mayores.json');
    if (m?.anios) out.mayores_incendios = { actualizado: m.updated_at?.slice(0, 10), que_es: `Los incendios forestales de ${m.minimo_ha} ha o más que más han quemado cada año, con el municipio donde empezaron (un incendio grande suele pasar a otros) y la parte de lo quemado en la Red Natura 2000. Medidos por satélite: no es la estadística oficial del Ministerio para la Transición Ecológica.`, por_anio: m.anios, fuente: m.fuente, enlace: `${SITE}/indicador/superficie-quemada/#mayores-incendios` };
  }
  // Terremotos: lo que va de año (la serie son los años completos) y dónde están los últimos y el mayor de cada año.
  if (x.id === 'terremotos-magnitud-3' && !args.publicado_el) {
    const d = await cargar(ctx, '/mcp-datos/terremotos.json');
    if (d?.en_curso) out.en_lo_que_va_de_ano = { ...terremotosEsteAno(d), aviso: 'La serie trae solo años completos: no compares lo que va de año con un año entero.', fuente: d.fuente, url_fuente: d.url, enlace: `${SITE}/terremotos/` };
    out.los_ultimos_y_los_mayores = 'Los de los últimos 30 días, el mayor de cada año y los históricos: `datos_a_fondo` con `tema: "terremotos"`.';
  }
  // Gas y crudo: de qué países vienen, el último mes y los últimos doce (CORES).
  if (['importaciones-gas', 'importaciones-crudo', 'consumo-gas-natural'].includes(x.id) && !args.publicado_el) {
    const f = await cargar(ctx, '/mcp-datos/importaciones-origen.json');
    const o = f?.[x.id === 'importaciones-crudo' ? 'crudo' : 'gas'];
    if (o) out.origen_por_pais = { que_es: f.que_es, unidad: o.unidad, ultimo_mes: o.ultimo_mes, total_ultimo_mes: o.total_ultimo_mes, ultimo_mes_por_pais: o.ultimo_mes_por_pais, doce_meses: o.doce_meses, total_doce_meses: o.total_doce_meses, doce_meses_por_pais: o.doce_meses_por_pais, ...(o.gnl_pct_doce_meses != null ? { por_barco_gnl_pct_doce_meses: o.gnl_pct_doce_meses } : {}), aviso: 'Es el país de origen que declaran los importadores; Francia o Portugal pueden ser solo el paso de gas de otros países. Di siempre el mes o los meses.', fuente: f.fuente, url_fuente: f.url, enlace: `${SITE}/indicador/${x.id}/#origen` };
  }
  // Presupuesto de la UE: en qué gasta la UE en España (por rúbrica) y el saldo de los 27 el último año.
  if (UE_PRESUPUESTO_IDS.includes(x.id) && !args.publicado_el) {
    const p = await cargar(ctx, '/mcp-datos/presupuesto-ue.json');
    const es = p?.paises?.find((c) => c.code === 'ES');
    if (es) out.presupuesto_ue = { anio: p.anio, que_es: p.que_es, espana: { gasto_millones: es.gasto, next_generation_eu_millones: es.ngeu ?? null, aportacion_millones: es.aportacion, saldo_millones: es.saldo, saldo_pct_rnb: es.saldo_pct_rnb, saldo_con_ngeu_pct_rnb: es.saldo_con_ngeu_pct_rnb ?? null }, espana_por_rubrica: p.espana_por_rubrica, paises: p.paises.map((c) => ({ pais: c.name, saldo_pct_rnb: c.saldo_pct_rnb, saldo_con_ngeu_pct_rnb: c.saldo_con_ngeu_pct_rnb ?? null, gasto_millones: c.gasto, aportacion_millones: c.aportacion })), fuente: p.fuente, url_fuente: p.url, enlace: `${SITE}/indicador/${x.id}/#por-rubrica` };
  }
  // Corrupción (CGPJ): los indicadores suman cuatro trimestres; aquí va cada trimestre por separado, de los dos últimos años.
  if (x.id.startsWith('corrupcion-') && !args.publicado_el) {
    const c = await cargar(ctx, '/mcp-datos/corrupcion-trimestres.json');
    const ts = Object.entries(c?.trimestres ?? {}).slice(-8);
    if (ts.length) out.por_trimestre = {
      que_es: 'Cada trimestre por separado (los indicadores suman los cuatro últimos), en el Tribunal Supremo, la Audiencia Nacional y los juzgados de las comunidades autónomas. Las personas cuentan en el trimestre en que se abre juicio oral contra ellas o se dicta su procesamiento.',
      trimestres: ts.map(([t, d]) => ({ periodo: periodOf(x.ind, t), personas_acusadas: d.personas, personas_juridicas_acusadas: d.personas_juridicas, procedimientos: d.procedimientos, sentencias_condenatorias: d.condenatorias, sentencias_absolutorias: d.absolutorias, sentencias_por_otras_causas: d.otras })),
      fuente: 'CGPJ, Repositorio de datos sobre procesos por corrupción', url_fuente: c.fuente,
    };
  }
  // Fondos de cohesión: cada fondo y cada programa 2021-2027 con lo asignado y lo pagado.
  if (x.id.startsWith('fondos-cohesion-') && !args.publicado_el) {
    const fc = await cargar(ctx, '/mcp-datos/fondos-cohesion.json');
    if (fc?.programas) out.por_programa = { actualizado: fc.updated_at?.slice(0, 10), recogido_el: fc.updated_at, que_es: fc.que_es, unidad: 'millones de euros', fondos: fc.fondos, programas: fc.programas, fuente: fc.fuente, url_fuente: fc.url, enlace: `${SITE}/indicador/${x.id}/#por-programa` };
  }
  // Plan de Recuperación: cada comunidad (lo del Estado y lo suyo, beneficiarios), lo que el Estado ya ha reconocido y los mayores perceptores.
  if (x.id.startsWith('fondos-recuperacion-') && !args.publicado_el) {
    const f = await cargar(ctx, '/mcp-datos/fondos-recuperacion.json');
    if (f?.comunidades) {
      const mes = (d) => periodOf({ frequency: 'mensual' }, d.slice(0, 7));
      out.plan_de_recuperacion = {
        que_es: 'Fondos del Plan de Recuperación (Next Generation EU) en licitaciones y subvenciones resueltas, acumulados desde 2021, según la herramienta ELISA del Gobierno: lo que convoca el Estado se reparte por el lugar de ejecución o la sede del beneficiario. ELISA avisa de que no mide la ejecución presupuestaria. Las obligaciones reconocidas son el gasto del Estado que ya debe pagarse (Hacienda).',
        comunidades: { fecha: f.comunidades.fecha, periodo_texto: `a ${Number(f.comunidades.fecha.slice(8))} de ${mes(f.comunidades.fecha)}`, unidad: 'millones de euros',
          lista: Object.entries(f.comunidades.regiones).map(([cod, d]) => ({ codigo: cod, comunidad: d.nombre, total_millones: d.total, del_estado_millones: d.estado, de_la_comunidad_millones: d.comunidad, beneficiarios: d.beneficiarios })).sort((a, b) => b.total_millones - a.total_millones),
          url_fuente: f.comunidades.url },
        ...(f.ejecucion ? { obligaciones_reconocidas: { periodo_texto: mes(f.ejecucion.fecha), credito_millones: f.ejecucion.credito, obligaciones_millones: f.ejecucion.obligaciones, url_fuente: f.ejecucion.url } } : {}),
        ...(f.perceptores ? { mayores_perceptores: { fecha: f.perceptores.fecha, que_es: 'Los 100 mayores perceptores finales de fondos del Mecanismo de Recuperación (artículo 25 bis de su Reglamento): administraciones y empresas, sin IVA.', total_millones: Math.round(f.perceptores.lista.reduce((s, p) => s + p.importe, 0)), primeros: f.perceptores.lista.slice(0, 25).map((p) => ({ nombre: p.nombre, nif: p.nif, millones: p.importe, componente_principal: p.componentes?.[0]?.nombre ?? null })), lista_completa: 'Los 25 primeros; los 100, en el Excel de url_fuente', url_fuente: f.perceptores.url } } : {}),
        fuente: f.fuente, enlace: `${SITE}/indicador/${x.id}/#plan-de-recuperacion`,
      };
    }
  }
  // Puntualidad de Renfe: el detalle del último mes (y cada núcleo de Cercanías).
  if (x.id.startsWith('puntualidad-') && !args.publicado_el) {
    const r = await cargar(ctx, '/mcp-datos/puntualidad-renfe.json');
    const clave = { 'puntualidad-cercanias': 'cercanias', 'puntualidad-media-distancia': 'media-distancia', 'puntualidad-ave-larga-distancia': 'ave-larga-distancia' }[x.id];
    const s = r?.servicios?.[clave];
    if (s) {
      const fila = (t, c) => ({ periodo: t, periodo_texto: periodOf({ frequency: 'mensual' }, t), a_su_hora_pct: c.p5, menos_de_15_min_pct: c.p15, menos_de_30_min_pct: c.p30, menos_de_60_min_pct: c.p60, circulaciones: c.circulaciones, retraso_medio_min: c.retraso });
      const ultimo = (porMes) => { const t = Object.keys(porMes).sort().at(-1); return fila(t, porMes[t]); };
      out.detalle_renfe = {
        que_es: r.metodo, servicio: s.nombre,
        ...(clave === 'cercanias' ? { por_nucleo: Object.entries(s.nucleos).map(([n, porMes]) => ({ nucleo: n, ...ultimo(porMes) })).sort((a, b) => b.a_su_hora_pct - a.a_su_hora_pct) } : { ultimo_mes: ultimo(s.nucleos.total) }),
        fuente: r.fuente, url_fuente: s.url, enlace: `${SITE}/indicador/${x.id}/`,
      };
    }
  }
  // Coberturas de vacunación (SIVAMIN): todas las vacunas y dosis del último año, en España y, con `consultar_territorio`, cada comunidad.
  if (x.id.startsWith('vacunacion-') && !args.publicado_el) {
    const v = await cargar(ctx, '/mcp-datos/vacunacion-sivamin.json');
    if (v?.espana?.[v.anio]) {
      const anterior = v.espana[String(Number(v.anio) - 1)] ?? {};
      out.todas_las_vacunas = {
        que_es: 'Cobertura medida de cada vacuna y dosis del calendario (% de la población a la que le toca), según el Ministerio de Sanidad. Las de un año son provisionales hasta finales del siguiente y suelen subir al consolidarse.',
        periodo: v.anio, estado: v.provisional ? 'provisional' : 'definitivo',
        espana: v.dosis.filter((d) => v.espana[v.anio][d.codigo] != null).map((d) => ({ vacuna: d.vacuna, dosis: d.codigo, cobertura_pct: v.espana[v.anio][d.codigo], ...(anterior[d.codigo] != null ? { anio_anterior_pct: anterior[d.codigo] } : {}) })),
        por_comunidad: 'Con consultar_territorio (una comunidad) o comparar_territorios salen la triple vírica, la DTP3 y el VPH de cada comunidad.',
        fuente: v.fuente, url_fuente: v.url,
      };
    }
  }
  // Proyecciones del INE: cuántos seremos, qué parte tendrá 65 años o más y la edad media (España y cada comunidad).
  if (PROYECCION_IDS.includes(x.id) && !args.publicado_el) {
    const p = await cargar(ctx, '/mcp-datos/proyecciones.json');
    if (p?.espana) {
      const base = Number(p.base.slice(0, 4));
      out.proyeccion_ine = {
        edicion: p.edicion, que_es: p.que_es, espana: hitosProyeccion(p.espana, base),
        comunidades: p.comunidades.map((c) => ({ nombre: c.name, ...cambioProyeccion(c, base) })),
        como_seguir: '`consultar_territorio` con este indicador y una comunidad o provincia da su proyección año a año.',
        fuente: p.fuente, fuente_url: p.fuente_url, enlace: `${SITE}/indicador/${x.id}/#proyeccion`,
      };
    }
  }
  // Aeropuertos y puertos: el último mes de cada aeropuerto (AENA) y de cada autoridad portuaria (Puertos del Estado).
  if (AEROPUERTOS_IDS.includes(x.id) && !args.publicado_el) {
    const a = aeropuertosDe(await cargar(ctx, '/mcp-datos/aeropuertos.json'));
    if (a) out.por_aeropuerto = { ...a, enlace: `${SITE}/indicador/${x.id}/#por-instalacion` };
  }
  if (PUERTOS_IDS.includes(x.id) && !args.publicado_el) {
    const p = puertosDe(await cargar(ctx, '/mcp-datos/puertos.json'), x.id);
    if (p) out.por_autoridad_portuaria = { ...p, enlace: `${SITE}/indicador/${x.id}/#por-instalacion` };
  }
  // Personal de las administraciones (Registro Central de Personal): el reparto entre el Estado, las comunidades y la administración local.
  if (x.id.startsWith('personal-administraciones') && !args.publicado_el) {
    const p = await cargar(ctx, '/mcp-datos/personal-administraciones.json');
    if (p?.espana) {
      const fila = (r) => ({ estado: r.estado, comunidad_autonoma: r.autonomica, administracion_local: r.local, total: r.total });
      out.por_administracion = {
        periodo: periodOf({ frequency: 'mensual' }, p.ultimo), que_es: p.nota,
        espana: p.espana.map((r) => ({ periodo: periodOf({ frequency: 'mensual' }, r.t), ...fila(r), en_el_extranjero: r.extranjero })),
        comunidades: p.ccaa.map((r) => ({ comunidad: r.name, ...fila(r) })),
        provincias: p.prov.map((r) => ({ provincia: r.name, ...fila(r) })),
        aviso: 'Es un registro administrativo y no incluye las empresas públicas: no es la misma cifra que los asalariados del sector público de la EPA («empleados-publicos»). En cada comunidad y provincia cuenta quien trabaja allí, de cualquier administración.',
        fuente: p.fuente, url_fuente: p.fuente_url, enlace: `${SITE}/indicador/personal-administraciones/#por-administracion`,
      };
    }
  }
  // Series de cálculo propio con microdatos de una encuesta: margen de error al 95 % del último dato.
  const margen = d.margin_95?.[last.t];
  if (margen != null) {
    out.ultimo_dato.margen_de_error = {
      mas_menos: margen,
      texto: `± ${valueText(x.ind, margen).replace(/\s%$/, ' puntos')}`,
      aviso: `Sale de una encuesta: con un 95 % de confianza, la cifra real está entre ${valueText(x.ind, last.v - margen)} y ${valueText(x.ind, last.v + margen)}. Dilo al dar la cifra.`,
    };
  }
  if (comoEstaba) {
    // El estado (provisional, avance) es el de hoy: el de aquel día no se guarda.
    delete out.ultimo_dato.estado; delete out.ultimo_dato.sobre_el_estado;
    out.como_estaba_el_dia = comoEstaba;
  }
  // Cómo está medida la serie, si la parte un cambio de definición y qué cifras ya publicadas ha cambiado la fuente.
  if (x.md && Object.keys(x.md).length) out.medida = x.md;
  if (x.rp) out.ruptura_de_serie = { desde: x.rp.t, explicacion: x.rp.x, aviso: 'Los datos de antes y de después no se comparan sin más.' };
  if (x.hd) {
    out.revisiones_de_la_fuente = {
      ...(x.rv?.length ? { ultimas: x.rv.map((r) => ({ fecha: r.f.slice(0, 10), cifras_cambiadas: r.n, ejemplos: r.ej.map(([t, a, b]) => `${periodOf(x.ind, t)}: de ${valueText(x.ind, a)} a ${valueText(x.ind, b)}`) })) } : { ultimas: [], nota: `La fuente no ha cambiado ninguna cifra ya publicada desde el ${x.hd}.` }),
      historial: `${SITE}/datos/historial/${x.id}.json`,
      como_ver_un_dia: 'Pasa `publicado_el` (AAAA-MM-DD) para ver la serie tal como estaba ese día.',
    };
  }
  const avisoMetodo = avisoEurostat(pts, ue ?? []);
  if (avisoMetodo) out.aviso_metodologico = avisoMetodo;
  const v = !avisoMetodo && variacionAnual(x, pts);
  if (v) out.variacion_anual = v;
  // Series diarias: «¿cuánto ha subido este mes?» pide la media del mes, que la serie no trae hecha.
  const mm = !avisoMetodo && x.f === 'diaria' && x.k !== 'v' && mediasDelMes(x, pts);
  if (mm) out.media_del_mes = mm;
  // «¿Cuántos nacimientos hubo el año pasado?»: un flujo mensual o trimestral se suma por años (solo años completos).
  const ta = !avisoMetodo && SUMA_ANUAL.has(x.id) && totalesAnuales(x, pts);
  if (ta) out.totales_anuales = ta;
  // «Es el dato más bajo en un tercer trimestre desde 2007»: qué puesto ocupa el último dato en la serie comparable.
  const ch = contextoDe(x.ind, pts);
  if (ch) out.contexto_historico = contextoHistorico(x, ch);
  // El texto con IA de la ficha (el mismo que enseña la web), solo con la serie de hoy.
  if (!args.publicado_el && !conFechas(args)) {
    const ia = (await cargar(ctx, '/mcp-datos/ia-indicadores.json'))?.[x.id];
    if (ia?.texto) out.resumen = { texto: ia.texto, aviso: ia.aviso || (ia.automatico ? 'Resumen calculado directamente con las observaciones de la serie.' : `Texto de ${SITE_NAME}, generado con inteligencia artificial solo a partir de los datos de esta ficha y comprobado cifra a cifra por un programa. No explica causas.`), ...(ia.generado ? { generado_el: ia.generado.slice(0, 10) } : {}) };
  }
  const comparables = esComercioAEAT(x.id) && pts.at(-1).t >= desdeMetodoAEAT ? pts.filter(p => p.t >= desdeMetodoAEAT) : tramoDirce(x.id, pts);
  const inicioITF = pts.find(p => p.obs_status_ocde === 'B');
  if (!avisoMetodo) {
    Object.assign(out, extremos(x, inicioITF ? pts.filter(p => p.t >= inicioITF.t) : comparables));
    if (inicioITF) out.periodo_de_extremos = { desde: inicioITF.t, hasta: last.t, motivo: 'Tramo comparable desde la ruptura señalada por la OCDE.' };
  }
  if (x.id === dirce.indicador) out.periodo_de_extremos = { desde: comparables[0].t, hasta: comparables.at(-1).t, motivo: dirce.nota };
  if (esComercioAEAT(x.id)) out.extremos_desde = comparables[0].t;
  out.primer_dato = dato(x, pts[0].t, pts[0].v);
  if (ue) {
    const u = ue[ue.length - 1];
    out.media_ue = { ...dato(x, u.t, u.v), ...metodologia(u), ...(u.s ? {estado: u.s} : {}), ...(x.id === 'gasto-pensiones-pib' ? {ambito:'UE27', medida:'Gasto conjunto en pensiones ESSPROS sobre PIB conjunto'} : {}), fuente: fuenteEuropea(x.id, x.src, x.se), ...(x.id === 'ipc-general' ? {medida:'IPCA, variación interanual', ambito:'UE27'} : {}), ...(x.se?.length ? { codigo_serie: x.se.map(serieOrigen) } : {}) };
  }
  out.serie = serieDe(pts, args, max, ue ? { nombre: 'media_ue', mapa: new Map(ue.map((p) => [p.t, p.v])) } : null);
  const cambio = cambioEnIntervalo(x, pts, args);
  if (cambio) out.cambio_en_el_intervalo = cambio;
  if (ue) {
    const visibles = new Set(out.serie.puntos.map(([t]) => t));
    const marcas = ue.filter(p => p.marca_eurostat && visibles.has(p.t));
    if (marcas.length) out.serie.marca_eurostat_ue_por_periodo = Object.fromEntries(marcas.map(p => [p.t, p.marca_eurostat]));
  }
  out.serie.total_puntos = pts.length;
  // Los periodos de la serie que la fuente marca como provisionales, avance o estimados; los demás son definitivos (o la fuente no lo dice).
  const marcados = Object.fromEntries(out.serie.puntos.map((p) => [p[0], d.status?.[p[0]]]).filter(([, e]) => e));
  if (Object.keys(marcados).length) out.serie.estado_por_periodo = marcados;
  out.mejor_si = x.b === 'up' ? 'sube' : x.b === 'down' ? 'baja' : 'ni una cosa ni otra (indicador neutral)';
  const otros = nivelesDe(x).filter((n) => n !== 'media_ue');
  if (otros.length) out.tambien_por = otros;
  out.fuente = fuenteDe(x);
  if (x.id === 'balanza-cuenta-corriente') out.fuente.cuadro_mensual = cuadroBde;
  out.enlace = indicatorUrl(x.id);
  out.descargas = { csv: `${SITE}/datos/${x.id}.csv`, json: `${SITE}/datos/${x.id}.json` };
  if (ix.sha256_json?.[x.id]) out.integridad = {
    version_catalogo: ix.version_catalogo, sha256_json: ix.sha256_json[x.id],
    manifiesto: `${SITE}/datos/integridad.json`,
  };
  if (d.files?.eu_csv) out.descargas.csv_ue = d.files.eu_csv;
  if (d.files?.cuencas_csv) Object.assign(out.descargas, { csv_cuencas: d.files.cuencas_csv, json_cuencas: d.files.cuencas_json });
  out.como_citar = citeText(x.ind, { ...last, status: x.id === 'saldo-exterior' ? d.last_status : d.status?.[last.t] });
  if (last.comparacion_interior) out.como_citar += ' ' + citaBalance(last.comparacion_interior);
  out.licencia = licenciaDato(x);
  // La imagen de la gráfica (toda la serie) y los datos de la gráfica que se puede mover dentro del chat.
  // La web genera el PNG solo si hay al menos dos observaciones en la serie completa.
  const imagen = pts.length > 1 ? `/grafica/${x.id}.png` : null;
  out.grafica = { ...(imagen ? { imagen: SITE + imagen } : {}), insertable: `${SITE}/insertar/${x.id}/`, ...(imagen ? { a_medida: `${SITE}/grafica-a-medida/?dato=${x.id}&lugares=es` } : {}) };
  const quien = x.w ?? 'España';
  out[GRAFICA] = graficaDe(x, quien, null, pts, ue ? { etiqueta: 'UE', puntos: ue } : null, { puntos: out.serie.puntos, pedido: conFechas(args) }, out.enlace);
  // La imagen en PNG pesa unos 30 KB en la respuesta: solo va dentro de la respuesta si se pide con `imagen`.
  if (args.imagen && imagen) out[IMAGEN] = imagen;
  const resultado = citarIntervalo(out, x, d.status, d.status_from);
  const periodoCitado = conFechas(args) ? resultado.dato_del_intervalo?.periodo : last.t;
  const nota = notasVivienda(x.id).find(n => n.periodo === periodoCitado);
  if (nota) resultado.nota_documental = nota;
  return resultado;
}

// --- Lugares ----------------------------------------------------------------------------------------------

const TIPO = { muni: 'municipio', prov: 'provincia', ccaa: 'comunidad autónoma' };
const tipoDe = (l) => (l.nivel === 'ccaa' && Number(l.codigo) >= 18 ? 'ciudad autónoma' : TIPO[l.nivel]);
const ORDEN = { muni: 0, prov: 1, ccaa: 2 };
const lugarDe = ([nivel, codigo, nombre, href, padre, puesto]) => ({ nivel, codigo, nombre, href, padre, puesto });
const enListaDe = (l) => ({ nombre: l.nombre, tipo: tipoDe(l), ...(l.nivel === 'muni' ? { provincia: l.padre, codigo_ine: l.codigo } : {}) });

/** Los lugares que se llaman así, del más pequeño al más grande (y los municipios, del más poblado al menos). */
/** Distancia de edición entre dos textos, sin pasar de `tope` (devuelve tope + 1 si es mayor). */
function distancia(a, b, tope) {
  if (Math.abs(a.length - b.length) > tope) return tope + 1;
  let fila = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const nueva = [i];
    let min = i;
    for (let j = 1; j <= b.length; j++) {
      nueva[j] = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (nueva[j] < min) min = nueva[j];
    }
    if (min > tope) return tope + 1;
    fila = nueva;
  }
  return fila[b.length];
}

async function lugaresDe(ctx, texto, tipo, indicador) {
  const raw = String(texto ?? '').trim();
  if (tipo === 'isla' || (!tipo && pideIsla(raw))) {
    const paro = /^(tasa[- ](?:de )?paro|paro)$/.test(norm(String(indicador ?? '').trim()));
    const referencia = paro && islaConParoIstac(raw, tipo === 'isla');
    throw new Aviso('La serie territorial no ofrece datos para la isla solicitada. ' +
      (referencia ? 'Consulta la tasa de paro insular en el visor oficial del ISTAC.' : 'Puedes consultar su provincia por separado.'), {
      lugar_solicitado:raw, ambito_solicitado:'isla',
      ...(referencia ? {fuente_externa:{nombre:'ISTAC · tasa de paro por isla',url:visorParoIstac}} : {}),
    });
  }
  if (!raw) throw new Aviso('Falta `lugar`: el nombre de un municipio, una provincia o una comunidad autónoma.');
  if (/^(espana|spain|conjunto de espana|total nacional|nacional)$/.test(norm(raw))) {
    throw new Aviso('Esta herramienta da municipios, provincias y comunidades. Para el conjunto de España usa `consultar_indicador` (un dato y su serie) o `resumen_de_espana` (los principales).', { lugar_solicitado: raw });
  }
  if (/^\d{5}$/.test(raw)) {
    const f = await cargar(ctx, `/mcp-datos/municipios/${raw.slice(0, 2)}.json`);
    const k = f?.rows.findIndex((r) => r[0] === raw) ?? -1;
    if (k < 0) throw new Aviso(`No hay ningún municipio con el código INE ${raw}.`);
    return { lista: [{ nivel: 'muni', codigo: raw, nombre: f.rows[k][1], href: f.href[k], padre: f.prov, puesto: -1 }] };
  }
  let pista = tipo ? (tipo === 'municipio' ? 'muni' : tipo === 'provincia' ? 'prov' : 'ccaa') : null;
  // «Mieres (Asturias)» o «Mieres, Asturias»: lo de detrás es la provincia.
  let provincia = null;
  let nombre = raw;
  const par = raw.match(/^(.+?)\s*[(,]\s*([^()]+?)\s*\)?$/);
  const buscarClave = async (clave) => {
    if (!clave) return null;
    const f = await cargar(ctx, `/mcp-datos/lugares/${/^[a-z]/.test(clave) ? clave[0] : '0'}.json`);
    return { lista: f?.[clave] ?? null, fichero: f ?? {} };
  };
  let clave = placeKey(nombre);
  let r = await buscarClave(clave);
  if (!r?.lista && par) {
    nombre = par[1]; provincia = placeKey(par[2]);
    clave = placeKey(nombre);
    r = await buscarClave(clave);
  }
  if (!r?.lista) {
    // «provincia de Málaga», «ciudad de Valencia», «Sevilla capital».
    const m = clave.match(/^(provincia|municipio|ciudad|ayuntamiento|comunidad autonoma|comunidad|region|ciudad autonoma|isla) (?:de la |de las |de los |del |de )?(.+)$/);
    const cola = clave.match(/^(.+) (capital|ciudad|municipio|provincia)$/);
    const sin = m ? m[2] : cola ? cola[1] : null;
    if (sin) {
      const palabra = m ? m[1] : cola[2];
      pista ??= /provincia/.test(palabra) ? 'prov' : /comunidad|region/.test(palabra) ? 'ccaa' : palabra === 'isla' ? null : 'muni';
      clave = sin;
      r = await buscarClave(clave);
    }
  }
  let casi = null;
  if (!r?.lista && clave.length >= 6) {
    // Una letra de más o de menos («Castelló de la Plana» por «Castellón de la Plana»): vale si solo hay un nombre así de cerca
    // y ningún otro empieza por lo escrito («Santa María» no es «Santa Marta»: es el principio de muchos pueblos).
    const claves = Object.keys(r?.fichero ?? {});
    const tope = clave.length >= 10 ? 2 : 1;
    const cerca = claves.some((k) => k.startsWith(clave)) ? [] : claves.filter((k) => distancia(k, clave, tope) <= tope);
    if (cerca.length === 1) { casi = r.fichero[cerca[0]][0][2]; r = { lista: r.fichero[cerca[0]], fichero: r.fichero }; }
  }
  if (!r?.lista) {
    const cerca = Object.keys(r?.fichero ?? {}).filter((k) => k.startsWith(clave) || (clave.length >= 4 && k.includes(clave))).slice(0, 8);
    const parecidos = cerca.flatMap((k) => r.fichero[k].slice(0, 2).map(lugarDe)).slice(0, 8).map(enListaDe);
    throw new Aviso(`No se ha encontrado ningún municipio, provincia o comunidad autónoma que se llame «${raw}».`, parecidos.length ? { parecidos } : { como_seguir: 'Escribe el nombre oficial del lugar, sin más palabras, o su código INE de cinco cifras si es un municipio.' });
  }
  let lista = r.lista.map(lugarDe);
  if (provincia) { const f = lista.filter((l) => l.nivel === 'muni' && placeKey(l.padre) === provincia); if (f.length) lista = f; }
  lista.sort((a, b) => ORDEN[a.nivel] - ORDEN[b.nivel] || (a.puesto < 0 ? 1e9 : a.puesto) - (b.puesto < 0 ? 1e9 : b.puesto));
  let nota = casi ? `No hay ningún lugar que se llame exactamente «${raw}»: se ha entendido «${casi}».` : null;
  if (pista) {
    // Madrid, Murcia o Asturias no tienen ficha de provincia: la provincia es la comunidad.
    const quiere = pista === 'prov' ? ['prov', 'ccaa'] : [pista];
    const f = lista.filter((l) => quiere.includes(l.nivel));
    if (f.length) lista = [...f, ...lista.filter((l) => !f.includes(l))];
    else nota = `${nota ? `${nota} ` : ''}No hay ${pista === 'muni' ? 'ningún municipio' : pista === 'prov' ? 'ninguna provincia' : 'ninguna comunidad autónoma'} que se llame así: se da ${lista[0].nivel === 'muni' ? 'el municipio' : lista[0].nivel === 'prov' ? 'la provincia' : 'la comunidad autónoma'}.`;
  }
  return { lista, nota };
}

const cabeceraLugar = (l) => ({ nombre: l.nombre, tipo: tipoDe(l), codigo: l.codigo, nivel: l.nivel, ...(l.nivel === 'muni' ? { provincia: l.padre, codigo_ine: l.codigo } : l.nivel === 'prov' && l.padre ? { comunidad: l.padre } : {}), enlace: abs(l.href) });
const otrosLugares = (lista, elegido) => {
  const otros = lista.filter((l) => l !== elegido).slice(0, 6).map(enListaDe);
  return otros.length ? { tambien_se_llama_asi: otros, como_elegir_otro: 'Pasa `tipo` (municipio, provincia o comunidad) o, para un municipio, su código INE en `lugar`.' } : {};
};

const n = (v, d = 0) => fmtNumber(v, d);
const signo = (v, d) => `${signOf(v, d)}${n(Math.abs(v), d)}`;

/**
 * La ficha por niveles. Sin `seccion` ni `detalle: "todo"`, van los datos que la página del lugar enseña sin desplegar nada:
 * «Lo esencial» (comunidades y provincias) y los que cada tema deja a la vista (`agrupar` de lib/temas.ts, lo mismo que pinta
 * la web). `mas_datos` dice cuántos hay en cada sección para pedirlos con `seccion`. Una comunidad tiene más de 280 datos:
 * dárselos todos a quien pregunta por el paro de Andalucía gastaba 67 KB en cada respuesta.
 */
function aLaVista(ix, l, datos, conEsenciales) {
  const seccionDe = (f) => ix.porId.get(f.indicador)?.s ?? 'demografia';
  const esenciales = conEsenciales ? ESENCIALES.map((id) => datos.find((f) => f.indicador === id)).filter(Boolean).slice(0, 8) : [];
  const vista = new Set([...esenciales, ...agrupar(datos, (f) => f.indicador, seccionDe).flatMap((g) => g.vista)]);
  if (vista.size === datos.length) return { datos };
  const por = new Map();
  for (const f of datos) { const c = por.get(seccionDe(f)) ?? por.set(seccionDe(f), { datos: 0, aqui: 0 }).get(seccionDe(f)); c.datos++; if (vista.has(f)) c.aqui++; }
  return {
    datos: datos.filter((f) => vista.has(f)),
    mas_datos: {
      texto: `Aquí van ${vista.size} de los ${datos.length} datos de ${l.nombre}: los principales de cada sección, los que su página enseña a la vista. Los demás se piden con \`seccion\` (todos los de una sección, con la cifra exacta, la fuente completa y el código de cada serie), con \`indicador\` (uno, con su evolución) o con \`detalle: "todo"\` (la ficha entera).`,
      por_seccion: [...por].map(([id, c]) => ({ seccion: id, nombre: ix.secciones.get(id) ?? id, ...c })),
    },
  };
}

/** La ficha de un municipio: los mismos datos que su página, y la renta de sus distritos y secciones censales. */
async function fichaMunicipio(ctx, ix, l, seccion, detalle) {
  const f = await cargar(ctx, `/mcp-datos/municipios/${l.codigo.slice(0, 2)}.json`);
  const r = f?.rows.find((x) => x[0] === l.codigo);
  // Los municipios de menos de 1.000 habitantes tienen una ficha corta (worker/municipios-pequenos.js) sin los apartados
  // de barrios, contratos ni empleo: sus enlaces van a la ficha, sin ancla.
  const fichaCompleta = l.href.includes('/municipio/') && (r?.[2] ?? 0) >= 1000;
  if (!r) throw new Aviso(`No hay datos del municipio ${l.nombre}.`);
  const datos = [];
  const sin = [];
  const fi = f.rows.indexOf(r);
  // Con `detalle: "principales"` y sin sección, filas cortas (sin la cifra suelta, el puesto en la provincia ni el código de
  // la serie, que van con `seccion`, `indicador` o `detalle: "todo"`) y solo los datos que la página deja a la vista.
  const corta = !seccion && detalle === 'principales';
  const seccionDe = (id) => ix.porId.get(id)?.s ?? 'demografia';
  for (const [mi, m] of METRICS.entries()) {
    const v = r[m.col];
    const x = ix.porId.get(m.id);
    if (seccion && seccionDe(m.id) !== seccion) continue;
    if (v == null) { sin.push(`${m.name}: ${m.none}`); continue; }
    const tope = capText(f, m.id, v);
    const tr = f.tr?.[m.k];
    const fila = { indicador: m.id, nombre: m.name, ...(corta ? {} : { valor: v }), texto: `${n(v, m.dec)}${m.suffix}${tope} (${f.t[m.k]})`, ...(corta ? {} : { periodo: f.t[m.k] }) };
    if (tr && antiguedad(null, tr)) fila.antiguedad = corta ? `${datoDe(f.t[m.k])}, ${haceCuanto(tr)}` : antiguedad(null, tr);
    if (f.st?.[m.k]) fila.estado = `${f.st[m.k]}: la fuente aún puede cambiarlo`;
    if (tope) fila.aviso = `El INE no publica los valores extremos de este dato: la cifra real es igual o ${tope === ' o más' ? 'mayor' : 'menor'}.`;
    if (m.abs != null && r[m.abs] != null) fila[(m.absU ?? 'personas').replace(/ /g, '_')] = r[m.abs];
    if (m.k === 'pob' && r[3]) fila.cambio = `${signo((v / r[3] - 1) * 100, 1)} % desde ${f.t.pob10}`;
    if (m.k === 'paro') {
      if (r[5] != null) fila.cambio = v === r[5] ? 'Igual que hace un año' : `${signo(v - r[5], 0)} personas en un año`;
      const tasa = valueOf(r, m);
      if (tasa != null) fila.por_cada_100_habitantes = `${n(tasa, 1)}${f.es.paro != null ? ` (España: ${n(f.es.paro, 1)})` : ''}`;
    } else if (f.es[m.k] != null) fila.espana = `${n(f.es[m.k], m.dec)}${m.u ?? ''}`;
    // Puesto entre los municipios de su provincia con dato, de mayor a menor.
    const cmp = valueOf(r, m);
    const lista = f.rows.map((o) => valueOf(o, m)).filter((o) => o != null);
    if (!corta && cmp != null && lista.length > 1) fila.puesto_en_la_provincia = `${lista.filter((o) => o > cmp).length + 1} de ${lista.length}, de mayor a menor`;
    // Frente a todos los municipios de España con dato: el lado mayor, como en la ficha de la web.
    const lado = f.pe?.[fi]?.[mi];
    if (lado) fila.en_espana = `${ladoTexto(lado, `los ${n(f.pn[mi])} municipios de España con dato`)}${m.k === 'paro' ? ', en parados por habitante' : ''}`;
    if (x) fila.fuente = corta ? x.sr?.muni?.org ?? x.src : nombreFuenteTerritorial(x.src, x.sr?.muni);
    if (!corta && x?.sr?.muni) fila.codigo_serie = codigoTexto(x.sr.muni);
    datos.push(fila);
  }
  // Los apartados propios del municipio salen con su sección: el empleo en «empleo», la renta por barrios con la renta, el
  // alquiler de los contratos en «vivienda» y los contratos del ayuntamiento en «cuentas-publicas».
  const con = (s) => !seccion || seccion === s;
  const b = con(seccionDe('renta-media')) ? f.b?.[l.codigo] : null;
  let barrios = null;
  if (b) {
    const eur = (v, id) => (v == null ? null : `${n(v)} €${capText(f, id, v)}`);
    const seccion = (z) => ({ seccion: `${z[0].slice(0, 2)}-${z[0].slice(2)}`, renta_por_persona: eur(z[1], 'renta-media') });
    barrios = {
      que_es: 'Renta neta media por persona y año en los distritos y las secciones censales del municipio (zonas de unos 1.300 habitantes de media). El INE los identifica por número, sin nombre de barrio, y no publica los valores extremos: donde pone «o más» u «o menos», la cifra real pasa de ese tope.',
      periodo: f.bt,
      secciones_censales: b[0],
      seccion_con_mas_renta: seccion(b[2]),
      seccion_con_menos_renta: seccion(b[1]),
      la_mitad_de_las_secciones_queda_por_debajo_de: `${n(b[3])} €`,
      ...(b[4].length ? { distritos: [...b[4]].sort((x, y) => y[1] - x[1]).map((z) => ({ distrito: z[0], renta_por_persona: eur(z[1], 'renta-media'), renta_por_hogar: eur(z[2], 'renta-hogar'), ...(z[3] != null ? { gini: `${n(z[3], 1)}${capText(f, 'gini-renta', z[3])}` } : {}) })) } : {}),
      fuente: 'INE, Atlas de Distribución de Renta de los Hogares',
      descarga_csv: `${SITE}/datos/renta-barrios.csv`,
      ...(fichaCompleta ? { enlace: `${abs(l.href)}#renta-por-barrios` } : {}),
    };
  }
  // Lo que se pagó de alquiler en los contratos (SERPAVI): reparto, distritos y secciones de los extremos.
  const sv = con('vivienda') ? f.sv?.[l.codigo] : null;
  let alquilerContratos = null;
  if (sv) {
    const [fila, dis, caras, baratas, nsec] = sv;
    const e = (v) => (v == null ? null : `${n(v)} € al mes`);
    const zona = (z) => sinVacios({ [z[0].length === 2 ? 'distrito' : 'seccion']: z[0].length === 2 ? z[0] : `${z[0].slice(0, 2)}-${z[0].slice(2)}`, la_mitad_paga_menos_de: e(z[3]), percentil_25: e(z[2]), percentil_75: e(z[4]), euros_m2: z[5], pisos_alquilados: z[1] });
    alquilerContratos = sinVacios({
      que_es: `Lo que se pagó de alquiler al mes en los contratos de vivienda de ${f.svt} declarados a Hacienda (SERPAVI, Ministerio de Vivienda): la mediana y los percentiles 25 y 75 de los pisos. Es el dato oficial de los contratos de hace unos dos años; la referencia del precio de hoy es \`alquiler_anunciado\` (Índice Inmobiliario Fotocasa).`,
      periodo: f.svt,
      texto: `En ${f.svt}, la mitad de los pisos alquilados en ${l.nombre} pagaba menos de ${n(fila[2])} € al mes${fila[1] != null && fila[3] != null ? `; uno de cada cuatro, menos de ${n(fila[1])} €, y uno de cada cuatro, más de ${n(fila[3])} €` : ''} (contratos de ${f.svt}, SERPAVI)`,
      pisos_alquilados: fila[0], percentil_25: e(fila[1]), mediana: e(fila[2]), percentil_75: e(fila[3]), euros_m2: fila[4], unifamiliares_mediana: e(fila[5]),
      distritos: dis.length > 1 ? dis.map(zona) : null,
      secciones_censales: nsec > 1 ? nsec : null,
      secciones_con_el_alquiler_mas_alto: caras.length ? caras.map(zona) : null,
      secciones_con_el_alquiler_mas_bajo: baratas.length ? baratas.map(zona) : null,
      fuente: 'Ministerio de Vivienda y Agenda Urbana, Sistema Estatal de Índices de Alquiler de Vivienda (SERPAVI)',
      ...(fichaCompleta ? { enlace: `${abs(l.href)}#alquiler-por-barrios` } : {}),
    });
  }
  // Lo que adjudica el ayuntamiento en doce meses (Plataforma de Contratación).
  const ct = con('cuentas-publicas') ? f.ct?.[l.codigo] : null;
  let contratosAyto = null;
  if (ct && f.ctp) {
    const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const mes = (t) => `${MES[Number(t.slice(5, 7)) - 1]} de ${t.slice(0, 4)}`;
    const periodo = `de ${mes(f.ctp[0])} a ${mes(f.ctp[1])}`;
    const e = (v) => `${n(v)} €`;
    contratosAyto = sinVacios({
      periodo,
      texto: `El Ayuntamiento de ${l.nombre} adjudicó ${n(ct.adjudicaciones)} contratos por ${e(ct.importe)} sin IVA y ${n(ct.menores)} contratos menores por ${e(ct.importe_menores)} (${periodo})`,
      adjudicaciones: ct.adjudicaciones, importe: ct.importe, contratos_menores: ct.menores, importe_menores: ct.importe_menores,
      con_una_sola_oferta: ct.con_ofertas ? `${n(ct.una_oferta)} de ${n(ct.con_ofertas)} (${n((100 * ct.una_oferta) / ct.con_ofertas, 1)} %)` : null,
      empresas_que_mas_se_adjudican: ct.empresas.map((w) => ({ empresa: w.nombre, adjudicaciones: w.adjudicaciones, importe: w.importe })),
      que_es: 'Lo que adjudica el propio ayuntamiento (sin sus organismos autónomos ni empresas municipales) en la Plataforma de Contratación del Sector Público o en la plataforma autonómica que se agrega a ella, contando cada adjudicación una vez. Importes sin IVA. Solo se nombra a empresas y entidades.',
      fuente: 'Ministerio de Hacienda, Plataforma de Contratación del Sector Público (datos abiertos)',
      ...(fichaCompleta ? { enlace: `${abs(l.href)}#contratos-ayuntamiento` } : {}),
    });
  }
  // Paro por sexo, edad y sector, y contratos del mes (SEPE).
  const emp = f.em && con('empleo') ? empleoDe(f.e?.[l.codigo], f.em) : null;
  let empleo = null;
  if (emp) {
    const reparto = (g, unidad) => g.rows.map((x) => ({ grupo: x.name, [unidad]: x.v ?? sinCifra(x), ...(x.pct != null ? { porcentaje: `${n(x.pct, 1)} %` } : {}), ...(x.es != null ? { espana: `${n(x.es, 1)} %` } : {}) }));
    const doce = (d) => ({ contratos: d[0], ...(d[1] != null ? { indefinidos: `${n((d[1] / d[0]) * 100, 1)} %` } : {}) });
    empleo = {
      ...(emp.paro ? { paro_registrado: {
        periodo: periodLabel(f.em.paro.periodo), personas: emp.paro.total, ...(emp.paro.antes != null ? { un_anio_antes: emp.paro.antes } : {}),
        ...((ya) => (ya ? { espana_ya_tiene: ya } : {}))(espanaYaTiene(ix.porId.get('paro-registrado'), f.em.paro.periodo, l.nombre)),
        ...Object.fromEntries(emp.paro.repartos.map((g) => [`por_${g.k}`, reparto(g, 'personas')])),
      } } : {}),
      ...(emp.contratos ? { contratos: {
        periodo: periodLabel(f.em.contratos.periodo), contratos: emp.contratos.total, ...(emp.contratos.antes != null ? { un_anio_antes: emp.contratos.antes } : {}),
        ...((ya) => (ya ? { espana_ya_tiene: ya } : {}))(espanaYaTiene(ix.porId.get('contratos-firmados'), f.em.contratos.periodo, l.nombre)),
        ...Object.fromEntries(emp.contratos.repartos.map((g) => [`por_${g.k}`, reparto(g, 'contratos')])),
        ...(emp.contratos.doce ? { ultimos_doce_meses: doce(emp.contratos.doce) } : {}),
        ...(emp.contratos.doceAntes ? { doce_meses_anteriores: doce(emp.contratos.doceAntes) } : {}),
      } } : {}),
      nota: 'El sector del paro es el del último trabajo. Los contratos indefinidos incluyen los temporales convertidos en indefinidos. El SEPE no publica las cifras de menos de 5 personas o contratos; si eso oculta una parte de un grupo (un tramo de edad de las mujeres, por ejemplo), el total del grupo tampoco se puede dar y se dice «no se publica». El porcentaje de España es el del mismo mes.',
      fuente: 'SEPE, paro registrado y contratos por municipios',
      descarga_csv: `${SITE}/datos/empleo-municipios.csv`,
      ...(fichaCompleta ? { enlace: `${abs(l.href)}#empleo` } : {}),
    };
  }
  if (corta) {
    // De cada apartado, la cifra principal; el desglose (por sexo, edad y sector, por distritos y secciones, las empresas)
    // se pide con su sección.
    const sinClaves = (o, claves, mas) => ({ ...Object.fromEntries(Object.entries(o).filter(([k]) => !claves.includes(k) && !k.startsWith('por_'))), mas });
    if (empleo) {
      for (const k of ['paro_registrado', 'contratos']) if (empleo[k]) empleo[k] = sinVacios(sinClaves(empleo[k], [], null));
      empleo = sinClaves(empleo, ['nota', 'descarga_csv'], 'Con `seccion: "empleo"`, el paro y los contratos por sexo, edad y sector.');
    }
    if (barrios) barrios = sinClaves(barrios, ['que_es', 'distritos', 'descarga_csv'], `Con \`seccion: "${seccionDe('renta-media')}"\`, la renta de cada distrito.`);
    if (alquilerContratos) alquilerContratos = sinClaves(alquilerContratos, ['distritos', 'secciones_con_el_alquiler_mas_alto', 'secciones_con_el_alquiler_mas_bajo'], 'Con `seccion: "vivienda"`, el alquiler de cada distrito y las secciones censales de los extremos.');
    if (contratosAyto) contratosAyto = sinClaves(contratosAyto, ['que_es', 'empresas_que_mas_se_adjudican'], 'Con `seccion: "cuentas-publicas"`, las empresas que más se adjudican.');
  }
  return { ...(corta ? aLaVista(ix, l, datos, false) : { datos }), ...(empleo ? { empleo } : {}), ...(barrios ? { renta_por_barrios: barrios } : {}), ...(alquilerContratos ? { alquiler_en_contratos: alquilerContratos } : {}), ...(contratosAyto ? { contratos_del_ayuntamiento: contratosAyto } : {}), ...(sin.length ? { sin_dato: sin } : {}) };
}

/** La ficha de una comunidad o provincia: el último dato de cada indicador que se publica a ese nivel. */
async function fichaTerritorio(ctx, ix, l, seccion, detalle) {
  const T = await cargar(ctx, `/mcp-datos/territorios/${l.nivel}.json`);
  const reg = T?.regions[l.codigo];
  if (!reg) throw new Aviso(`No hay datos de ${l.nombre}.`);
  const datos = [];
  for (const id of T.ids) {
    const x = ix.porId.get(id);
    const c = reg.v[id];
    if (!x || !c || (seccion && x.s !== seccion)) continue;
    const [t, v, tp, vp, es, estado] = c;
    // Sin sección, sin `valor` (la cifra exacta), sin `periodo` (ya va entre paréntesis al final de `texto`) y con el
    // aviso de antigüedad corto: la regla de decir el año va una vez en `como_seguir`. Con sección, la fila completa.
    const fila = { indicador: id, nombre: x.n, ...(seccion ? { valor: v, unidad: x.u, periodo_codigo: t } : {}), texto: conAnio(valueText(x.ind, v), x.ind, t), ...(seccion ? { periodo: periodOf(x.ind, t) } : {}), ...(x.ay ? { ayuda: x.ay } : {}) };
    if (x.sr?.[l.nivel]?.latest_scope) fila.alcance_del_ultimo = x.sr[l.nivel].latest_scope;
    if (estado) fila.estado = estado;
    if (antiguedad(x.ind, t)) fila.antiguedad = seccion || x.edicion_cohorte?.periodo === t ? antiguedad(x.ind, t) : `${datoDe(periodOf(x.ind, t))}, ${haceCuanto(t)}`;
    if (tp != null && x.k !== 'v') fila.hace_un_anio = valueText(x.ind, vp);
    if (es != null) fila.espana = valueText(x.ind, es);
    // Sin sección, la ficha lleva todos los indicadores del lugar (más de 200 en una comunidad): de la fuente, solo el
    // organismo que da el dato de este lugar; la fuente completa y el código de la serie, cuando se pide una sección (o un
    // indicador), para que la respuesta no pase de lo que un asistente puede leer.
    if (seccion) {
      fila.fuente = nombreFuenteTerritorial(x.src, x.sr?.[l.nivel]);
      if (x.sr?.[l.nivel]) fila.codigo_serie = codigoTexto(x.sr[l.nivel]);
    } else fila.fuente = x.sr?.[l.nivel]?.org ?? x.src;
    datos.push(fila);
  }
  return !seccion && detalle === 'principales' ? aLaVista(ix, l, datos, true) : { datos };
}

/** El recuadro insertable de un lugar: cuatro cifras con su periodo, que se actualizan solas (worker/widget-lugar.js). */
function widgetDe(l) {
  const id = l.nivel === 'muni' ? l.codigo : `${l.nivel === 'prov' ? 'p' : 'c'}${l.codigo}`;
  return {
    que_es: `Un recuadro con cuatro cifras de ${l.nombre} (población, paro registrado, alquiler de un piso de 80 m² según el Índice Inmobiliario Fotocasa y renta media), cada una con su periodo, para pegar en otra web (la de un ayuntamiento, una asociación o un blog). Se actualiza solo y enlaza a la ficha. Hay dos formas: ficha (columna lateral) y banda (ancho completo), en claro u oscuro.`,
    vista_previa: `${SITE}/insertar/lugar/${id}/`,
    vista_previa_banda: `${SITE}/insertar/lugar/${id}/?forma=banda`,
    codigo_para_pegar: `${SITE}/insertar/lugar/${id}.json`,
    generador: `${SITE}/insertar/municipio/?lugar=${id}`,
  };
}

const COMPARABLE = /%|€|por |índice|años|‰|veces|puntos|alumnos|hijos|días|UE = 100/;
// Caracteres de la respuesta a partir de los cuales la ficha entera de un lugar se aligera (la respuesta admite 70.000).
const FICHA_ENTERA_MAX = 68_000;

/** La ficha del lugar en inglés, catalán, gallego y euskera (/en/regions/, /en/municipality/…): su nombre y su página.
 *  Con `idioma`, solo la de la lengua de la conversación (en castellano, ninguna). Los datos van una sola vez. */
function lugarEnLenguas(l, idioma) {
  const m = l.href?.match(/^\/(territorios|municipio)\/([a-z0-9-]+)\/$/);
  if (!m || idioma === 'es' || !['ccaa', 'prov', 'muni'].includes(l.nivel)) return {};
  const muni = m[1] === 'municipio';
  const nombre = (x) => (muni ? l.nombre : l.nivel === 'ccaa' ? (x === 'en' ? CCAA_EN[l.codigo] : DEFS[x].ccaa[l.codigo]) ?? l.nombre : provinciaL(x, l.codigo, l.nombre));
  const de = (x) => ({ nombre: nombre(x), enlace: `${SITE}${muni ? municipioHrefL(x, m[2]) : territorioHrefL(x, m[2])}` });
  const out = {};
  if (!idioma || idioma === 'en') out.en_ingles = de('en');
  const otras = LENGUAS.filter((x) => !idioma || idioma === x);
  if (otras.length) out.otras_lenguas = Object.fromEntries(otras.map((x) => [x, de(x)]));
  return out;
}

async function consultarTerritorio(ctx, args) {
  if (!args.indicador && conFechas(args)) rango(args);
  const { lista: candidatos, nota } = await lugaresDe(ctx, args.lugar, args.tipo, args.indicador);
  let lista = candidatos;
  if (args.tipo) {
    const nivel = { municipio: 'muni', provincia: 'prov', comunidad: 'ccaa' }[args.tipo];
    lista = candidatos.filter(l => l.nivel === nivel);
    // Las comunidades uniprovinciales comparten página con su provincia.
    if (!lista.length && nivel === 'prov') {
      const comunidad = candidatos.find(l => l.nivel === 'ccaa');
      if (comunidad) {
        const provincias = await cargar(ctx, '/mcp-datos/territorios/prov.json');
        const propias = Object.entries(provincias?.regions ?? {}).filter(([, p]) => p.c === comunidad.codigo);
        if (propias.length === 1) {
          const [codigo, p] = propias[0];
          lista = [{ nivel, codigo, nombre: p.n, href: p.h, padre: comunidad.nombre }];
        }
      }
    }
    // «Valencia» como comunidad es la Comunidad Valenciana: la de su provincia, si el nombre es de una provincia.
    if (!lista.length && nivel === 'ccaa') {
      const prov = candidatos.find(l => l.nivel === 'prov');
      if (prov) {
        const [provincias, comunidades] = await Promise.all([cargar(ctx, '/mcp-datos/territorios/prov.json'), cargar(ctx, '/mcp-datos/territorios/ccaa.json')]);
        const codigo = provincias?.regions?.[prov.codigo]?.c;
        const c = codigo && comunidades?.regions?.[codigo];
        if (c) lista = [{ nivel, codigo, nombre: c.n, href: c.h, padre: '' }];
      }
    }
    if (!lista.length) throw new Aviso(`No se encontró «${args.lugar}» como ${args.tipo}.`, { parecidos: candidatos.map(enListaDe) });
  }
  const ix = await cargarIndice(ctx);
  if (!args.indicador) {
    const l = lista[0];
    let seccion = null;
    if (args.seccion) {
      const s = norm(args.seccion).replace(/[^a-z0-9]+/g, '-');
      seccion = [...ix.secciones].find(([slug, nombre]) => slug === s || norm(nombre) === norm(args.seccion))?.[0] ?? null;
      if (!seccion) throw new Aviso(`No hay ninguna sección «${args.seccion}».`, { secciones: [...ix.secciones].map(([id, nombre]) => ({ id, nombre })) });
    }
    const ficha = l.nivel === 'muni' ? await fichaMunicipio(ctx, ix, l, seccion, args.detalle) : await fichaTerritorio(ctx, ix, l, seccion, args.detalle);
    const anunciado = !seccion || seccion === 'vivienda' ? await alquilerAnunciado(ctx, l.nivel, l.codigo, l.nombre, l.href) : null;
    // Una comunidad, frente a las regiones de la UE (Eurostat, NUTS 2).
    const europa = l.nivel === 'ccaa' && !seccion ? europaDe(await cargar(ctx, '/mcp-datos/regiones-ue.json'), l.codigo) : [];
    // Muertes en carretera en lo que va de año, de la comunidad o la provincia (DGT, a 24 horas).
    const trafico = (l.nivel === 'ccaa' || l.nivel === 'prov') && (!seccion || seccion === 'servicios-publicos') ? await trafico24h(ctx, l) : null;
    // Un municipio: si es zona de mercado residencial tensionado (Ministerio de Vivienda, Ley 12/2023).
    const zona = l.nivel === 'muni' && (!seccion || seccion === 'vivienda') ? zonaDeMunicipio(await cargar(ctx, '/mcp-datos/zonas-tensionadas.json'), l.codigo, l.nombre) : null;
    const out = {
      lugar: cabeceraLugar(l), ...(nota ? { aviso: nota } : {}), ...(anunciado ? { alquiler_anunciado: anunciado } : {}), ...ficha,
      ...(europa.length ? { europa: { que_es: 'Esta comunidad entre las regiones NUTS 2 de los 27 países de la Unión Europea, con la misma definición en todas (Eurostat). Para el dato de España por comunidad, el del INE en `datos`, que puede ser más reciente.', fuente: 'Eurostat, estadísticas regionales', indicadores: europa.map(({ indicador_web: _w, ...e }) => e), enlace: `${abs(l.href)}#europa` } } : {}),
      ...(trafico ? { muertes_en_carretera_este_ano: trafico } : {}),
      ...(zona ? { zona_tensionada: { ...zona, enlace: zona.declarada ? `${abs(l.href)}#zona-tensionada` : `${SITE}/vivienda/#zonas-tensionadas` } } : {}),
      ...(seccion && !ficha.datos.length && Object.keys(ficha).length === 1 && !anunciado && !trafico && !zona ? { sin_datos: `No hay datos de «${ix.secciones.get(seccion)}» en ${l.nombre}. Sin \`seccion\`, la ficha dice qué secciones tienen datos de este lugar.` } : {}),
      ...otrosLugares(lista, l),
      // El widget «Tu municipio en tu web» (worker/widget-lugar.js): las mismas cifras, para pegar en otra web.
      ...(!seccion ? { insertar_en_tu_web: widgetDe(l) } : {}),
      ...lugarEnLenguas(l, args.idioma),
      como_seguir: seccion || (l.nivel === 'muni' && args.detalle !== 'principales') ? 'Pasa también `indicador` para ver la evolución de un dato en este lugar.' : 'Cada `texto` lleva su periodo entre paréntesis al final. En `fuente` va el organismo que da cada dato de este lugar. Si un dato trae `antiguedad`, es el último que ha publicado la fuente: di siempre el año junto a la cifra. Pasa también `indicador` para ver la evolución de un dato en este lugar, o `seccion` para ver solo una sección con la cifra exacta (`valor`), la fuente completa y el código de cada serie.',
      enlace: abs(l.href),
      como_citar: `Datos de ${l.nombre} según las fuentes oficiales indicadas en cada dato, ${VIA} (${abs(l.href)}).`,
    };
    // La ficha entera de una comunidad roza lo que cabe en una respuesta (MAX_TEXTO). Si la respuesta entera pasa de
    // FICHA_ENTERA_MAX, las filas se aligeran por pasos hasta que quepa: sin el dato de hace un año, sin lo que se repite
    // en `texto` (unidad y periodo) ni el código de la serie, con solo el organismo de la fuente, sin la cifra sin
    // redondear y, en último caso, sin la cifra de España al lado. Todo sigue saliendo completo con `seccion` o con
    // `indicador`, y `aviso_de_tamano` dice lo que falta (con `faltan_por_seccion` si se han tenido que dejar filas fuera).
    if (args.detalle === 'todo' && !seccion && JSON.stringify(out).length > FICHA_ENTERA_MAX) {
      const pasos = [
        ['`hace_un_anio`', ({ hace_un_anio: _h, ...f }) => f],
        ['el código de la serie y la unidad y el periodo sueltos (siguen en `texto`)', ({ codigo_serie: _c, periodo_codigo: _p, periodo: _q, unidad: _u, ...f }) => f],
        ['el nombre completo de la fuente (queda el organismo)', (f) => (f.fuente ? { ...f, fuente: String(f.fuente).split(/[,(]/)[0].trim() } : f)],
        ['la cifra sin redondear (`valor`)', ({ valor: _v, ...f }) => f],
        ['la cifra de España (`espana`)', ({ espana: _e, ...f }) => f],
      ];
      const quitados = [];
      for (const [que, quitar] of pasos) {
        if (JSON.stringify(out).length + 400 <= FICHA_ENTERA_MAX) break;
        out.datos = out.datos.map(quitar);
        quitados.push(que);
      }
      // Si ni así cabe (una comunidad pasa de 370 datos), se dejan fuera las últimas filas y se dice de qué secciones
      // son y cuántas hay en cada una, para pedirlas con `seccion`: ningún dato se queda sin forma de llegar a él.
      const faltan = new Map();
      const avisar = () => {
        const fuera = [...faltan.values()].reduce((a, b) => a + b, 0);
        const donde = [...faltan].map(([id, k]) => `${k} de \`${id}\``).join(', ');
        if (fuera) out.faltan_por_seccion = [...faltan].map(([id, k]) => ({ seccion: id, nombre: ix.secciones.get(id) ?? id, datos: k }));
        out.aviso_de_tamano = `Para que la ficha entera quepa en una respuesta, las filas van sin ${quitados.join('; ')}${fuera ? `, y faltan ${fuera} datos (${donde}): pídelos con esas \`seccion\`, que los dan todos` : ''}. Con \`seccion\` cada dato sale completo.`;
      };
      avisar();
      while (JSON.stringify(out).length > FICHA_ENTERA_MAX && out.datos.length) {
        const s = ix.porId.get(out.datos.pop().indicador)?.s ?? 'demografia';
        faltan.set(s, (faltan.get(s) ?? 0) + 1);
        avisar();
      }
    }
    // Una sección entera de una comunidad (empleo pasa de 140 datos) no siempre cabe en una respuesta. Con `seccion` cada
    // dato conserva su cifra exacta, unidad, periodo, fuente completa, la cifra de España y el código de la serie; si no
    // cabe, primero se recorta la descripción larga del código y se quita el dato de hace un año y, si aun así no cabe, la
    // sección se parte en `partes` que se piden con `parte`. Ningún dato se queda sin forma de llegar a él.
    if (seccion) {
      const corto = (c) => (typeof c === 'string' && c.length > 60 ? c.replace(/^(\S+ \S+) \(.*?(?: \(([^()]+)\))?$/, (_, a, org) => (org ? `${a} (${org})` : a)) : c);
      const quitados = [];
      if (JSON.stringify(out).length > FICHA_ENTERA_MAX) {
        out.datos = out.datos.map(({ hace_un_anio: _h, ...f }) => (f.codigo_serie ? { ...f, codigo_serie: corto(f.codigo_serie) } : f));
        quitados.push('la descripción larga del código de la serie (queda el número de serie o tabla)', '`hace_un_anio`');
      }
      const sin = quitados.length ? ` Las filas van sin ${quitados.join(' ni ')}.` : '';
      if (JSON.stringify(out).length + 400 > FICHA_ENTERA_MAX) {
        const filas = out.datos;
        out.datos = [];
        const base = JSON.stringify(out).length + 700 + sin.length;
        const trozos = [[]];
        let peso = base;
        for (const f of filas) {
          const p = JSON.stringify(f).length + 1;
          if (trozos.at(-1).length && peso + p > FICHA_ENTERA_MAX) { trozos.push([]); peso = base; }
          trozos.at(-1).push(f);
          peso += p;
        }
        const pedida = Math.max(1, Math.trunc(Number(args.parte) || 1));
        const k = Math.min(pedida, trozos.length);
        out.datos = trozos[k - 1];
        out.parte = k;
        out.partes = trozos.length;
        out.aviso_de_tamano = `La sección tiene ${filas.length} datos y va en ${trozos.length} partes para caber en una respuesta: esta es la parte ${k} (${out.datos.length} datos)${k < trozos.length ? `; la siguiente se pide con \`parte: ${k + 1}\`` : ''}.${pedida > trozos.length ? ` Se pidió la parte ${pedida}, que no existe: va la última.` : ''}${sin}`;
      } else if (sin) out.aviso_de_tamano = sin.trim();
    }
    return out;
  }

  let { x, entendido } = await indicadorDe(ctx, args.indicador);
  const bit = { ccaa: 1, prov: 2, muni: 4 };
  // El lugar más pequeño de ese nombre que tenga el dato; si ninguno lo tiene, el primero y se sube de nivel.
  let l = lista.find((c) => x.lv & bit[c.nivel]) ?? lista[0];
  const avisos = [nota, entendido?.texto].filter(Boolean);
  // La estimación municipal tiene otra definición. Los nombres requieren aceptación explícita.
  const mu = lista.find((c) => c.nivel === 'muni');
  if (mu && !(x.lv & bit[l.nivel]) && EN_MUNICIPIOS[x.id]) {
    const alt = EN_MUNICIPIOS[x.id];
    if ((await cargar(ctx, `/preguntas/${alt}.json`))?.v?.[mu.codigo]) {
      const y = (await indicadorDe(ctx, alt)).x;
      if (args.aceptar_alternativa === false || (args.aceptar_alternativa !== true && !/^\d{5}$/.test(String(args.lugar).trim()))) {
        throw new Aviso(`«${x.n}» no se publica por municipio. Hay una serie municipal con otra definición.`, {
          lugar: cabeceraLugar(mu), indicador_solicitado: x.id,
          alternativa: { id: y.id, nombre: y.n, frecuencia: y.f, fuente: fuenteDe(y, 'muni') },
          como_seguir: 'Pide el indicador alternativo por su id o pasa aceptar_alternativa: true.',
        });
      }
      avisos.push(`«${x.n}» no se publica por municipio; este es «${y.n}», la estimación anual del INE para los municipios de más de 20.000 habitantes.`);
      x = y; l = mu;
    }
  }
  let nivel = l.nivel;
  let codigo = l.codigo;
  let donde = cabeceraLugar(l);
  // La gente en zona inundable de un municipio está en la página de riesgos naturales, sumada de los mismos mapas.
  const deZona = nivel === 'muni' ? { 'poblacion-zona-inundable': 'n100', 'poblacion-zona-inundable-500': 'n500' }[x.id] : null;
  if (deZona) {
    const z = await inundableDeMunicipio(ctx, codigo);
    const enlace = `${SITE}/riesgos-naturales/#zona-inundable`;
    if (!z) throw new Aviso(`${l.nombre} no sale en los mapas de zona inundable, que solo cubren los tramos de río estudiados. No quiere decir que no haya riesgo.`, { lugar: donde, enlace });
    const fuente = fuenteDe(x, 'prov');
    return sinVacios({
      lugar: donde, indicador: { id: x.id, nombre: x.n, unidad: x.u }, ultimo_dato: ultimo(x, z.periodo, z[deZona]),
      porcentaje_de_sus_habitantes: deZona === 'n100' && z.pct !== null ? Math.round(z.pct * 10) / 10 : null,
      nota: 'Suma propia de los mapas del Ministerio, solo de los ríos y los tramos estudiados: un sitio que no sale no está a salvo. No hay serie por años.',
      avisos, fuente, enlace, enlace_indicador: indicatorUrl(x.id),
      como_citar: `${x.n} en ${l.nombre}: ${valueText(x.ind, z[deZona])} (${z.periodo}). Fuente: ${fuenteCita(x, fuente.nombre)}, ${VIA} (${enlace}).`, licencia: licenciaDato(x),
      ...otrosLugares(lista, l),
    });
  }
  if (!(x.lv & bit[nivel])) {
    if (args.tipo) throw new Aviso(`«${x.n}» no está disponible para ${args.tipo} «${l.nombre}».`, {
      lugar: donde, este_indicador_existe_por: nivelesDe(x), como_seguir: 'Consulta la ficha del lugar sin indicador para ver sus series disponibles.',
    });
    const P = await cargar(ctx, '/mcp-datos/territorios/prov.json');
    const pv = nivel === 'muni' ? l.codigo.slice(0, 2) : nivel === 'prov' ? l.codigo : null;
    const prov = pv ? P?.regions[pv] : null;
    if (nivel === 'muni' && x.lv & 2 && prov) {
      nivel = 'prov'; codigo = pv;
      donde = { nombre: prov.n, tipo: 'provincia', enlace: abs(prov.h) };
      avisos.push(`«${x.n}» no se publica por municipio: es el dato de la provincia de ${prov.n}.`);
    } else if (nivel !== 'ccaa' && x.lv & 1 && prov?.c) {
      nivel = 'ccaa'; codigo = prov.c;
      const C = await cargar(ctx, '/mcp-datos/territorios/ccaa.json');
      const com = C?.regions[codigo];
      donde = { nombre: com?.n ?? prov.p, tipo: 'comunidad autónoma', enlace: abs(com?.h ?? '/territorios/') };
      avisos.push(`«${x.n}» no se publica por ${l.nivel === 'muni' ? 'municipio ni por provincia' : 'provincia'}: es el dato de ${donde.nombre}.`);
    } else {
      if (x.w) throw new Aviso(`El ámbito de «${x.n}» es ${x.w}. No hay una observación propia para ${l.nombre}.`);
      throw new Aviso(`«${x.n}» solo se publica para el conjunto de España, no para ${l.nombre}.`, { como_seguir: 'Usa `consultar_indicador` para el dato de España, o `consultar_territorio` sin `indicador` para ver qué datos hay de este lugar.', ...(nivelesDe(x).length ? { este_indicador_existe_por: nivelesDe(x) } : {}) });
    }
  }
  const anunciado = ALQUILER.has(x.id) || ANUNCIOS.has(x.id) ? await alquilerAnunciado(ctx, l.nivel, l.codigo, l.nombre, l.href) : null;
  const out = { lugar: donde, ...(anunciado ? { alquiler_anunciado: anunciado } : {}), indicador: { id: x.id, nombre: x.n, unidad: x.u, frecuencia: x.f, ...(anunciado && ALQUILER.has(x.id) ? { nota: 'Este es el dato oficial: lo que se pagó en los contratos. La referencia es `alquiler_anunciado`.' } : {}) }, ...(avisos.length ? { avisos } : {}) };
  const comparable = COMPARABLE.test(x.u);
  let last;
  if (nivel === 'muni') {
    const P = await cargar(ctx, `/preguntas/${x.id}.json`);
    const r = P?.v[codigo];
    // Los portales solo publican las capitales: del resto se da el de su provincia (o comunidad) en `alquiler_anunciado`.
    if (!r && anunciado && ANUNCIOS.has(x.id)) return sinDatoPropio(out, x, l.nombre);
    if (!r) throw new Aviso(`No hay dato de «${x.n}» en ${l.nombre}.`, { como_seguir: 'Llama a `consultar_territorio` sin `indicador` para ver qué datos hay de este municipio.' });
    const [marca, marcaPrevia, marcaPrimera] = P.estados?.[codigo] ?? [];
    last = { t: P.p[r[0]], v: r[1], s: marca };
    out.ultimo_dato = ultimo(x, last.t, last.v);
    if (last.comparacion_interior) out.ultimo_dato.comparacion_interior = last.comparacion_interior;
    if (last.calculo) out.ultimo_dato.calculo = last.calculo;
    const prev = r[2] >= 0 ? { t: P.p[r[2]], v: r[3] } : null;
    if (prev) { out.hace_un_anio = dato(x, prev.t, prev.v); const v = variacionAnual(x, [prev, last]); if (v && x.k !== 'v') out.variacion_anual = v; }
    const first = { t: P.p[r[4]], v: r[5] };
    if (first.t !== last.t && first.t !== prev?.t) out.primer_dato = dato(x, first.t, first.v);
    if (marca) out.ultimo_dato.estado = marca;
    if (marcaPrevia && out.hace_un_anio) out.hace_un_anio.estado = marcaPrevia;
    if (marcaPrimera && out.primer_dato) out.primer_dato.estado = marcaPrimera;
    if (comparable) {
      const es = (await cargar(ctx, `/datos/${x.id}.json`))?.points.find((p) => p.t === last.t);
      if (es) out.espana = dato(x, es.t, es.v);
    }
    out.nota = 'De los municipios se da el último dato, el de un año antes y el primero de la serie. La serie completa de todos los municipios está en el CSV.';
    if (conFechas(args)) {
      const fichero = await cargar(ctx, `/preguntas/${x.id}/${codigo.slice(0, 2)}.json`);
      if (!fichero?.municipios) throw new Aviso('No se pudo leer el histórico municipal solicitado.');
      const pts = puntosMunicipales(fichero, codigo);
      out.serie = serieDe(pts, args, args.max_puntos ?? 40);
      out.serie.total_puntos = pts.length;
      const visibles = new Set(out.serie.puntos.map(([t]) => t));
      const marcas = pts.filter(p => p.s && visibles.has(p.t));
      if (marcas.length) out.serie.estado_por_periodo = Object.fromEntries(marcas.map(p => [p.t, p.s]));
      out.nota = 'El histórico municipal se ha filtrado al intervalo solicitado. La serie completa está en el CSV.';
    }
    out.descargas = { json_municipios: `${SITE}/datos/${x.id}.muni.json`, csv_municipios: `${SITE}/datos/${x.id}.muni.csv` };
  } else {
    const D = await cargar(ctx, `/datos/${x.id}.${nivel}.json`);
    if (D?.metodologia) out.metodologia = D.metodologia;
    const reg = D?.regions.find((g) => g.code === codigo);
    if (!reg?.points?.length && anunciado && ANUNCIOS.has(x.id)) return sinDatoPropio(out, x, donde.nombre);
    if (!reg?.points?.length) throw new Aviso(`No hay dato de «${x.n}» en ${donde.nombre}.`);
    if (D.estado_del_dato) out.estado_del_dato = D.estado_del_dato;
    const pts = reg.points;
    last = pts[pts.length - 1];
    out.ultimo_dato = ultimo(x, last.t, last.v);
    if (last.comparacion_interior) out.ultimo_dato.comparacion_interior = last.comparacion_interior;
    if (last.calculo) out.ultimo_dato.calculo = last.calculo;
    const v = variacionAnual(x, pts);
    if (v) out.variacion_anual = v;
    const es = comparable ? new Map((D.es ?? []).map((p) => [p.t, p.v])) : null;
    if (es?.has(last.t)) out.espana = dato(x, last.t, es.get(last.t));
    // Puesto entre los territorios con dato en ese periodo, de mayor a menor.
    const mismos = D.regions.map((g) => g.points[g.points.length - 1]).filter((p) => p && p.t === last.t);
    if (mismos.length > 1) out.puesto = `${mismos.filter((p) => p.v > last.v).length + 1} de ${mismos.length} ${nivel === 'ccaa' ? 'comunidades y ciudades autónomas' : 'provincias'}, de mayor a menor`;
    const tramo = tramoDirce(x.id, pts);
    Object.assign(out, extremos(x, tramo));
    if (x.id === dirce.indicador) {
      out.ruptura_de_serie = { desde: dirce.referencia, explicacion: dirce.nota, fuente: dirce.fuente };
      out.periodo_de_extremos = { desde: tramo[0].t, hasta: last.t, motivo: dirce.nota };
    }
    out.serie = serieDe(pts, args, args.max_puntos ?? 40, es?.size ? { nombre: 'espana', mapa: es } : null);
    out.serie.total_puntos = pts.length;
    const cambio = cambioEnIntervalo(x, pts, args);
    if (cambio) out.cambio_en_el_intervalo = cambio;
    const periodos = new Set(out.serie.puntos.map(([t]) => t));
    const marcas = pts.filter(p => p.s && periodos.has(p.t));
    if (marcas.length) out.serie.estado_por_periodo = Object.fromEntries(marcas.map(p => [p.t, p.s]));
    if (last.s) out.ultimo_dato.estado = last.s;
    out.descargas = { json: `${SITE}/datos/${x.id}.${nivel}.json`, csv: `${SITE}/datos/${x.id}.${nivel}.csv` };
    out[GRAFICA] = graficaDe(x, donde.nombre, donde.tipo === 'provincia' ? `la provincia de ${donde.nombre}` : donde.nombre, pts, es?.size ? { etiqueta: 'España', puntos: D.es } : null, { puntos: out.serie.puntos, pedido: conFechas(args) }, `${donde.enlace}#dato-${x.id}`, nombreFuenteTerritorial(x.src, x.sr?.[nivel]));
  }
  const corte = x.sr?.[nivel]?.latest_scope;
  if (corte) out.ultimo_dato.alcance = corte;
  const yaTiene = espanaYaTiene(x, last.t, donde.nombre, corte);
  if (yaTiene) out.espana_ya_tiene = yaTiene;
  Object.assign(out, otrosLugares(lista, l));
  out.fuente = fuenteDe(x, nivel);
  if (PROYECCION_IDS.includes(x.id) && (nivel === 'ccaa' || nivel === 'prov')) {
    const p = await cargar(ctx, '/mcp-datos/proyecciones.json');
    const c = (nivel === 'ccaa' ? p?.comunidades : p?.provincias)?.find((g) => g.code === codigo);
    if (c) out.proyeccion_ine = { edicion: p.edicion, que_es: p.que_es, anios: hitosProyeccion(c, Number(p.base.slice(0, 4))), fuente: p.fuente, fuente_url: p.fuente_url };
  }
  const ancla = nivel === 'muni' ? (METRICS.some((m) => m.id === x.id) && donde.enlace.includes('/municipio/') ? `${donde.enlace}#dato-${x.id}` : donde.enlace) : `${donde.enlace}#dato-${x.id}`;
  out.enlace = ancla;
  out.enlace_indicador = indicatorUrl(x.id);
  out.como_citar = `${x.n} en ${donde.nombre}: ${valueText(x.ind, last.v)} (${periodOf(x.ind, last.t)}). ${last.s ? `Estado: ${last.s}. ` : ''}Fuente: ${fuenteCita(x, out.fuente.nombre)}, ${VIA} (${ancla}).`;
  out.licencia = licenciaDato(x);
  if (last.comparacion_interior) out.como_citar += ' ' + citaBalance(last.comparacion_interior);
  if (out.serie && Object.hasOwn(out.serie, 'ultimo_del_intervalo')) {
    const p = out.serie.ultimo_del_intervalo;
    out.dato_del_intervalo = null;
    if (p) {
      const enlace = SITE + enlaceObservacion(x.id,nivel,codigo,p.periodo);
      const estado = out.serie.estado_por_periodo?.[p.periodo];
      out.dato_del_intervalo = { ...dato(x,p.periodo,p.valor), ...(p.comparacion_interior ? {comparacion_interior:p.comparacion_interior} : {}), ...(p.calculo ? {calculo: p.calculo} : {}), unidad:x.u, fuente:out.fuente, enlace, ...(estado ? {estado} : {}) };
      out.como_citar = `${x.n} en ${donde.nombre}: ${valueText(x.ind,p.valor)} (${periodOf(x.ind,p.periodo)}). ${estado ? 'Estado: ' + estado + '. ' : ''}Fuente: ${fuenteCita(x, out.fuente.nombre)}, ${VIA} (${enlace}).`;
      if (p.comparacion_interior) out.como_citar += ' ' + citaBalance(p.comparacion_interior);
    } else {
      out.como_citar = `Sin observaciones de «${x.n}» en ${donde.nombre} en el intervalo solicitado.`;
    }
  }
  Object.assign(out, ayudaDe(x));
  // Como en consultar_indicador: la fuente sale con mucho retraso y el organismo da cifras más recientes en otra
  // estadística (el salario de 2024 frente al de la EPA de 2025). Se dan las del mismo lugar, sin sustituir la serie.
  const mr = nivel !== 'muni' ? MAS_RECIENTE[x.id] : null;
  if (mr) {
    const recientes = (await Promise.all(mr.ids.map(async ({ id, que_es }) => {
      const y = ix.porId.get(id);
      const p = y ? (await cargar(ctx, `/datos/${id}.${nivel}.json`))?.regions?.find((g) => g.code === codigo)?.points?.at(-1) : null;
      return p ? { id, nombre: y.n, ultimo_dato: dato(y, p.t, p.v).texto, que_es } : null;
    }))).filter(Boolean);
    if (recientes.length) out.datos_mas_recientes = { nota: mr.nota, indicadores: recientes };
  }
  if (corte && (!conFechas(args) || out.dato_del_intervalo?.periodo === last.t))
    out.como_citar += ` ${corte}.`;
  return out;
}

// --- Clasificaciones ------------------------------------------------------------------------------------

const NIVEL_CLAS = { comunidades: 'ccaa', provincias: 'prov', paises_ue: 'paises' };

/**
 * Los municipios: la misma clasificación que la página /clasificacion/ de la web. La lista es la de los municipios de más
 * de 20.000 habitantes; entre todos mandan los pueblos pequeños, y de esos se dan aparte los primeros y los últimos.
 */
/** Todos los municipios de una provincia o comunidad, también los pequeños, ordenados por un dato de su ficha. */
async function municipiosDentroDe(ctx, args) {
  let { ix, x, entendido } = await indicadorDe(ctx, args.indicador);
  // El alquiler de referencia es el de los portales (decisión): dentro de un territorio se ordenan los
  // municipios que publica Fotocasa, no se cambia en silencio al dato oficial de los contratos.
  if (PORTAL_MUNI.has(x.id)) return portalDentroDe(ctx, args, x);
  let m = METRICS.find((o) => o.id === x.id);
  if (!m) {
    const otra = buscar(ix, args.indicador).lista.slice(0, 8).find((o) => METRICS.some((mm) => mm.id === o.id));
    if (otra) { x = otra; m = METRICS.find((o) => o.id === x.id); entendido = { texto: `«${args.indicador}» se ha entendido como el indicador «${x.n}» (${x.id}), que es el que está en las fichas de los municipios.` }; }
  }
  if (!m) throw new Aviso(`«${x.n}» no está en las fichas de los municipios, así que no se puede ordenar dentro de un territorio.`, { indicadores_de_municipio: METRICS.map((o) => ({ indicador: o.id, nombre: o.name })) });
  const personas = args.medida === 'personas';
  if (personas && m.k !== 'paro') throw new Aviso('`medida: "personas"` solo sirve con el paro registrado («paro-registrado»): ordena por el número de parados en vez de por cada 100 habitantes.');
  let l;
  if (args.dentro_de) {
    const { lista } = await lugaresDe(ctx, args.dentro_de, null);
    l = lista.find((o) => o.nivel === 'prov') ?? lista.find((o) => o.nivel === 'ccaa');
    if (!l) throw new Aviso(`«${args.dentro_de}» no es una provincia ni una comunidad autónoma.`, { como_seguir: 'Pasa en `dentro_de` el nombre de una provincia («Teruel») o de una comunidad («Aragón»).' });
  } else {
    l = { nivel: 'es', codigo: 'es', nombre: 'España', href: '/clasificacion/' };
  }
  const provincias = l.nivel === 'es' ? Object.values(CCAA_PROV).flat() : l.nivel === 'prov' ? [l.codigo] : CCAA_PROV[l.codigo] ?? [];
  const ficheros = (await Promise.all(provincias.map((c) => cargar(ctx, `/mcp-datos/municipios/${c}.json`)))).filter(Boolean);
  if (!ficheros.length) throw new Aviso(`No se han podido leer los municipios de ${l.nombre}.`);
  const f0 = ficheros[0];
  const valor = (r) => (personas ? r[m.col] : valueOf(r, m));
  const filas = ficheros.flatMap((f) => f.rows.map((r) => [r[0], r[1], f.prov, valor(r), capText(f, m.id, valor(r) ?? 0)])).filter((r) => r[3] != null);
  if (!filas.length) throw new Aviso(`Ningún municipio de ${l.nombre} tiene dato de «${m.name}».`);
  const asc = args.orden === 'menor_a_mayor';
  filas.sort((a, b) => (asc ? a[3] - b[3] : b[3] - a[3]) || a[1].localeCompare(b[1], 'es'));
  const esParo = m.k === 'paro' && !personas;
  const textoDe = (v, tope) => personas ? `${n(v, 0)} parados registrados` : esParo ? `${n(v, 1)} parados registrados por cada 100 habitantes` : `${n(v, m.dec)}${m.suffix}${tope ?? ''}`;
  let puesto = 0, contados = 0, anterior;
  const todas = filas.map(([codigo, nombre, provincia, valor, tope]) => {
    contados++; if (valor !== anterior) puesto = contados; anterior = valor;
    return { puesto, nombre, ...(provincias.length > 1 ? { provincia } : {}), codigo_ine: codigo, valor: Number(valor.toFixed(4)), texto: textoDe(valor, tope) };
  });
  const clasificacion = todas.slice(0, args.limite ?? 20);
  const fuente = fuenteDe(x, 'muni');
  const enlace = abs(l.href);
  const periodo = f0.t?.[m.k] ?? '';
  const es = personas ? null : esParo ? f0.es?.paro : f0.es?.[m.k];
  return {
    indicador: { id: x.id, nombre: m.name, unidad: personas ? 'parados registrados (personas)' : esParo ? 'parados registrados por cada 100 habitantes' : x.u }, ...(entendido ? { aviso: entendido } : {}),
    nivel: 'municipios', ...(l.nivel === 'es' ? {} : { dentro_de: { nombre: l.nombre, tipo: tipoDe(l) } }), ambito: l.nivel === 'es' ? 'Todos los municipios de España con dato, también los más pequeños' : `Todos los municipios de ${l.nombre} con dato, también los más pequeños`,
    ...(personas ? { medida: 'personas', como_se_mide: 'Número de parados registrados en el SEPE en el municipio, sin dividir por su población: los municipios grandes salen arriba por tamaño. Para comparar municipios de distinto tamaño, sin `medida` (parados por cada 100 habitantes).' } : {}),
    periodo: f0.tr?.[m.k] ?? periodo, periodo_texto: periodo, ...(f0.st?.[m.k] ? { estado: f0.st[m.k] } : {}), orden: asc ? 'de menor a mayor' : 'de mayor a menor',
    territorios_con_dato: todas.length, clasificacion,
    ...(clasificacion.length < todas.length ? { el_ultimo: todas.at(-1), nota: `Se muestran ${clasificacion.length} de los ${todas.length} municipios con dato. Con \`limite\` se piden hasta 60.` } : {}),
    ...(es != null ? { espana: { referencia: true, nombre: 'España', valor: es, texto: textoDe(es) } } : {}),
    ...(esParo ? { como_se_mide: 'Parados registrados en el SEPE por cada 100 habitantes del padrón: no es la tasa de paro de la EPA.' } : {}),
    aviso_pueblos: 'En los pueblos muy pequeños unas pocas personas mueven mucho la cifra.',
    fuente, mejor_si: x.b === 'up' ? 'sube' : x.b === 'down' ? 'baja' : 'ni una cosa ni otra (indicador neutral)',
    enlace, como_citar: `${m.name}, municipios de ${l.nombre} (${periodo}). Fuente: ${fuenteCita(x, fuente.nombre)}, ${VIA} (${enlace}).`, licencia: licenciaDato(x),
  };
}

const PORTAL_MUNI = new Set(['alquiler-fotocasa', 'alquiler-piso-fotocasa']);
/** Los municipios de una provincia o comunidad que publica el Índice Inmobiliario Fotocasa (capitales y algunos más). */
async function portalDentroDe(ctx, args, x) {
  const l = args.dentro_de ? await (async () => { const { lista } = await lugaresDe(ctx, args.dentro_de, null); return lista.find((o) => o.nivel === 'prov') ?? lista.find((o) => o.nivel === 'ccaa'); })() : { nivel: 'es', nombre: 'España' };
  if (!l) throw new Aviso(`«${args.dentro_de}» no es una provincia ni una comunidad autónoma.`, { como_seguir: 'Pasa en `dentro_de` el nombre de una provincia («Teruel») o de una comunidad («Aragón»).' });
  const provincias = new Set(l.nivel === 'es' ? Object.values(CCAA_PROV).flat() : l.nivel === 'prov' ? [l.codigo] : CCAA_PROV[l.codigo] ?? []);
  const csv = await cargarTexto(ctx, `/datos/${x.id}.muni.csv`, 'text/csv');
  if (!csv) throw new Aviso(`No se han podido leer los municipios de «${x.n}».`);
  const ultimo = new Map();
  for (const linea of csv.split('\n')) {
    const c = linea.trim().match(/^(\d{5}),("(?:[^"]|"")*"|[^,]*),([^,]+),([-\d.]+)$/);
    if (!c || !provincias.has(c[1].slice(0, 2))) continue;
    const previo = ultimo.get(c[1]);
    if (!previo || c[3] > previo.t) ultimo.set(c[1], { codigo: c[1], nombre: c[2].replace(/^"|"$/g, '').replace(/""/g, '"'), t: c[3], v: Number(c[4]) });
  }
  const todos = [...ultimo.values()];
  if (!todos.length) throw new Aviso(`El Índice Inmobiliario Fotocasa no publica municipios de ${l.nombre}.`, { como_seguir: 'El dato de la provincia o la comunidad sale en `consultar_territorio`; el oficial de los contratos de todos los municipios, en `comparar_territorios` con «alquiler-medio».' });
  const t = todos.map((o) => o.t).sort().at(-1);
  const asc = args.orden === 'menor_a_mayor';
  const conT = todos.filter((o) => o.t === t).sort((a, b) => (asc ? a.v - b.v : b.v - a.v) || a.nombre.localeCompare(b.nombre, 'es'));
  const antes = todos.filter((o) => o.t !== t);
  const clasificacion = conT.slice(0, args.limite ?? 20).map((o, i) => ({ puesto: i + 1, nombre: o.nombre, codigo_ine: o.codigo, valor: o.v, texto: valueText(x.ind, o.v) }));
  const fuente = fuenteDe(x, 'muni');
  const enlace = indicatorUrl(x.id);
  return {
    indicador: { id: x.id, nombre: x.n, unidad: x.u },
    nivel: 'municipios', ...(l.nivel === 'es' ? {} : { dentro_de: { nombre: l.nombre, tipo: tipoDe(l) } }),
    ambito: `Los municipios de ${l.nombre} que publica el Índice Inmobiliario Fotocasa (las capitales y algunos más), no todos`,
    periodo: t, periodo_texto: periodOf(x.ind, t), orden: asc ? 'de menor a mayor' : 'de mayor a menor',
    territorios_con_dato: conT.length, clasificacion,
    ...(antes.length ? { con_un_dato_anterior: antes.map((o) => ({ nombre: o.nombre, texto: `${valueText(x.ind, o.v)} (${periodOf(x.ind, o.t)})` })) } : {}),
    aviso: 'Es lo que piden los anuncios, según el Índice Inmobiliario Fotocasa: no es un dato oficial ni lo que se firma en los contratos. Fotocasa no publica todos los municipios.',
    oficial_en_contratos: 'El dato oficial de los contratos (SERPAVI), con todos los municipios pero con unos dos años de retraso: `comparar_territorios` con «alquiler-medio». Solo se menciona; la referencia es Fotocasa.',
    fuente, enlace,
    como_citar: `${x.n}, municipios de ${l.nombre} (${periodOf(x.ind, t)}), según el Índice Inmobiliario Fotocasa, ${VIA} (${enlace}).`, licencia: licenciaDato(x),
  };
}

async function compararMunicipios(ctx, args) {
  // «¿Qué municipio tiene más parados?»: el número de parados registrados (no por habitante) se ordena con las fichas
  // de todos los municipios, en España o dentro de un territorio.
  if (args.dentro_de || args.medida === 'personas') return municipiosDentroDe(ctx, args);
  if (PORTAL_MUNI.has(String(args.indicador).trim().toLowerCase())) return portalDentroDe(ctx, args, (await indicadorDe(ctx, args.indicador)).x);
  const I = await cargar(ctx, '/mcp-datos/clasificacion-municipios/indice.json');
  if (!I?.ids) throw new Aviso('No se han podido leer las clasificaciones de municipios.');
  let { ix, x, entendido } = await indicadorDe(ctx, args.indicador);
  if (!I.ids[x.id] && !ix.porId.has(String(args.indicador).trim().toLowerCase())) {
    const otra = buscar(ix, args.indicador).lista.slice(0, 8).find((o) => I.ids[o.id]);
    if (otra) { x = otra; entendido = { texto: `«${args.indicador}» se ha entendido como el indicador «${x.n}» (${x.id}), que es el que tiene clasificación de municipios.` }; }
  }
  const disponibles = { clasificaciones_de_municipios: Object.entries(I.ids).map(([id, titulo]) => ({ indicador: id, titulo })) };
  const C = I.ids[x.id] ? await cargar(ctx, `/mcp-datos/clasificacion-municipios/${x.id}.json`) : null;
  if (!C?.grandes?.length) throw new Aviso(`«${x.n}» no tiene clasificación de municipios.`, disponibles);
  if (args.periodo && args.periodo !== C.t) throw new Aviso(`La clasificación de municipios se da solo con el último dato (${C.periodo}). Para otro año, \`consultar_territorio\` con \`indicador\` da la serie de cada municipio.`);
  const asc = args.orden === 'menor_a_mayor';
  const puestos = (lista) => { let puesto = 0, contados = 0, anterior; return lista.map(([, nombre, provincia, valor, texto]) => { contados++; if (valor !== anterior) puesto = contados; anterior = valor; return { puesto, nombre, ...(provincia && provincia !== nombre ? { provincia } : {}), valor, texto }; }); };
  const todas = puestos(asc ? C.grandes.slice().reverse() : C.grandes);
  const clasificacion = todas.slice(0, args.limite ?? 20);
  const alquiler = x.id === 'alquiler-medio' || x.id === 'alquiler-m2';
  const enlace = `${SITE}/clasificacion/${C.slug}/`;
  const fuente = fuenteDe(x, 'muni');
  return {
    indicador: { id: x.id, nombre: C.nombre, unidad: C.unidad ?? x.u }, ...(entendido ? { aviso: entendido } : {}),
    nivel: 'municipios', ambito: `Municipios de más de ${n(C.umbral)} habitantes`, que_se_ordena: C.que,
    periodo: C.t, periodo_texto: C.periodo, ...(C.estado ? { estado: C.estado } : {}), orden: asc ? 'de menor a mayor' : 'de mayor a menor',
    territorios_con_dato: todas.length, clasificacion,
    // El último de la lista entera, para decir los dos extremos sin pedirla completa.
    ...(clasificacion.length < todas.length ? { el_ultimo: todas.at(-1) } : {}),
    ...(clasificacion.length < todas.length ? { nota: `Se muestran ${clasificacion.length} de los ${todas.length} municipios de más de ${n(C.umbral)} habitantes con dato. Con \`limite\` se piden hasta 60; la lista entera está en \`enlace\`.` } : {}),
    ...(C.es != null ? { espana: { referencia: true, nombre: 'España', valor: C.es, texto: C.es_texto } } : {}),
    entre_todos_los_municipios: {
      municipios_con_dato: C.total, los_primeros: puestos(C.primeros.slice(0, 10)), los_ultimos: puestos(C.ultimos.slice(0, 10)).map(({ puesto, ...f }) => ({ puesto: C.total - puesto + 1, ...f })),
      nota: 'Entre todos los municipios con dato, los extremos suelen ser pueblos muy pequeños, donde unas pocas personas mueven mucho la cifra. `los_ultimos` va del último hacia arriba.',
    },
    ...(C.nota ? { como_se_mide: C.nota } : {}),
    ...(alquiler ? { aviso_alquiler: 'Es el alquiler de los contratos declarados a Hacienda (dato oficial, SERPAVI), que sale con unos dos años de retraso. La referencia del precio de hoy es el de los anuncios (Índice Inmobiliario Fotocasa e idealista): `consultar_territorio` lo da en `alquiler_anunciado`, y la página de `enlace` pone primero esa lista.' } : {}),
    fuente, mejor_si: x.b === 'up' ? 'sube' : x.b === 'down' ? 'baja' : 'ni una cosa ni otra (indicador neutral)',
    // En otras lenguas, la clasificación y el buscador de municipios («Busca tu municipio») en esa lengua.
    enlace, ...conBuscador(enLenguas(args.idioma, (l) => clasificacionHref(l, C.slug))), como_citar: `${C.titulo} (${C.periodo}). Fuente: ${fuenteCita(x, fuente.nombre)}, ${VIA} (${enlace}).`, licencia: licenciaDato(x),
  };
}

function conBuscador(o) {
  if (o.en_ingles) o.en_ingles.buscador_de_municipios = `${SITE}${municipiosHref('en')}`;
  for (const [l, v] of Object.entries(o.otras_lenguas ?? {})) v.buscador_de_municipios = `${SITE}${municipiosHref(l)}`;
  return o;
}

async function compararTerritorios(ctx, args) {
  if (args.nivel === 'municipios') return compararMunicipios(ctx, args);
  if (args.medida === 'personas') throw new Aviso('`medida: "personas"` solo se usa con `nivel: "municipios"` y el paro registrado.');
  // Las provincias de una comunidad: la misma clasificación de provincias, solo con las suyas.
  let dentro = null;
  if (args.dentro_de) {
    if (args.nivel !== 'provincias') throw new Aviso('`dentro_de` solo se usa con `nivel: "municipios"` (los municipios de una provincia o comunidad) o con `nivel: "provincias"` (las provincias de una comunidad).');
    const l = (await lugaresDe(ctx, args.dentro_de, 'comunidad')).lista.find((o) => o.nivel === 'ccaa');
    if (!l) throw new Aviso(`«${args.dentro_de}» no es una comunidad autónoma.`, { como_seguir: 'Con `nivel: "provincias"`, pasa en `dentro_de` el nombre de una comunidad («Andalucía»).' });
    const provs = CCAA_PROV[l.codigo] ?? [];
    if (provs.length < 2) throw new Aviso(`${l.nombre} tiene una sola provincia: no hay provincias que ordenar dentro de ella.`, { como_seguir: 'Para sus municipios, usa `nivel: "municipios"` con el mismo `dentro_de`.' });
    dentro = { l, provs: new Set(provs) };
  }
  let { ix, x, entendido } = await indicadorDe(ctx, args.indicador);
  // «PIB por habitante» tiene una ficha frente a la UE y otra por comunidades: se elige la que tiene el nivel pedido.
  const bit = NIVELES.find(([, nombre]) => nombre === args.nivel)?.[0] ?? 0;
  if (!(x.lv & bit) && !ix.porId.has(String(args.indicador).trim().toLowerCase())) {
    const otra = buscar(ix, args.indicador).lista.slice(0, 8).find((o) => o.lv & bit);
    if (otra) { x = otra; entendido = { texto: `«${args.indicador}» se ha entendido como el indicador «${x.n}» (${x.id}), que es el que tiene datos por ${args.nivel.replace('_', ' de la ').replace('ue', 'UE')}.` }; }
  }
  const C = (x.lv & 19) ? await cargar(ctx, `/mcp-datos/clasificacion/${x.id}.json`) : null;
  const hay = Object.entries(NIVEL_CLAS).filter(([, k]) => C?.[k]).map(([nombre]) => nombre);
  const k = NIVEL_CLAS[args.nivel];
  if (!C?.[k]) {
    throw new Aviso(`«${x.n}» no tiene datos por ${args.nivel.replace('_', ' de la ').replace('ue', 'UE')}.`, hay.length ? { niveles_con_dato: hay } : { como_seguir: 'Este indicador solo se publica para el conjunto de España: usa `consultar_indicador`.' });
  }
  let c = C[k];
  if (args.periodo && args.periodo !== c.t) {
    if (k === 'paises') {
      const csv = await cargarTexto(ctx, `/datos/${x.id}.paises.csv`, 'text/csv');
      if (!csv) throw new Aviso('No se pudo leer la descarga europea.');
      const [, cabecera, ...lineas] = csv.trimEnd().split(/\r?\n/);
      const estado = csvFila(cabecera).indexOf('estado');
      const regiones = [];
      for (const linea of lineas) {
        const fila = csvFila(linea);
        const [code, name, t, valor] = fila;
        if (t === args.periodo && valor !== '' && Number.isFinite(Number(valor)))
          regiones.push({ code, name, points: [{t, v: Number(valor), s: fila[estado]}] });
      }
      const r = clasificarPaises(x.ind, regiones, args.periodo);
      c = r && { ...r, rows: r.rows.map(p => [p.code, p.name, p.v, p.s]) };
    } else {
      const serie = await cargar(ctx, `/datos/${x.id}.${k}.json`);
      if (!serie) throw new Aviso('No se pudo leer la descarga territorial.');
      const rows = [...serie.regions, ...(c.rows.some(f => f[0] === 'ES') ? [{code:'ES', name:'España', points:serie.es}] : [])].flatMap(r => {
        const p = r.points.find(p => p.t === args.periodo);
        return p ? [[r.code, r.name, p.v, p.s]] : [];
      }).sort((a,b) => b[2] - a[2]);
      c = rows.length ? { t:args.periodo, rows } : null;
    }
    if (!c) throw new Aviso(`Sin observaciones para ${args.nivel} en el periodo exacto ${args.periodo}.`);
  }
  const asc = args.orden === 'menor_a_mayor';
  const filas = (asc ? c.rows.slice().reverse() : c.rows).filter(([codigo]) => !dentro || codigo === 'ES' || dentro.provs.has(codigo));
  const esRef = k !== 'paises';
  let puesto = 0, contados = 0, anterior;
  const todas = filas.map(([codigo, nombre, v, estado]) => {
    const ref = esRef && codigo === 'ES';
    if (!ref) {
      contados++;
      if (v !== anterior) puesto = contados;
      anterior = v;
    }
    return { ...(ref ? { referencia: true } : { puesto }), nombre, valor: v, texto: valueText(x.ind, v), ...(estado ? { estado } : {}), ...(k === 'paises' && codigo === 'ES' ? { es_espana: true } : {}) };
  });
  const territorios = todas.filter((f) => !f.referencia);
  const clasificacion = args.limite ? territorios.slice(0, args.limite) : todas;
  const out = {
    indicador: { id: x.id, nombre: x.n, unidad: x.u }, ...(entendido ? { aviso: entendido } : {}),
    nivel: args.nivel, periodo: c.t, periodo_texto: periodOf(x.ind, c.t), orden: asc ? 'de menor a mayor' : 'de mayor a menor',
    territorios_con_dato: territorios.length, clasificacion,
    ...(dentro ? { dentro_de: { nombre: dentro.l.nombre, tipo: 'comunidad autónoma' }, ambito: `Provincias de ${dentro.l.nombre}` } : {}),
  };
  if (clasificacion.length < territorios.length) out.nota = `Se muestran ${clasificacion.length} de ${territorios.length} territorios con dato.`;
  const esp = todas.find((f) => f.referencia || f.es_espana);
  if (esp && !clasificacion.includes(esp)) out.espana = esp;
  if (k === 'paises') {
    out.cobertura = { grupo:c.cohorte, paises_con_dato:c.total, ue27_completa:c.completa };
    if (x.id === 'ipc-general') {
      out.medida = 'IPCA, variación interanual';
      out.cobertura.estimaciones = c.estimados;
      out.fase_publicacion = c.boletinAvance ? 'avance de Eurostat' : c.completa ? 'tabla de los 27 países' : 'tabla parcial';
      if (c.boletinAvance) out.boletin = c.boletinAvance;
    }
    if (esp) out.puesto_de_espana = `${esp.puesto} de ${c.total}, ${out.orden}${c.empates?.length ? ', empatada con ' + c.empates.join(', ') : ''} (${c.cohorte})`;
    const eu = x.se?.find((r) => r.org === 'Eurostat');
    out.fuente = { nombre: fuenteEuropea(x.id, x.src, x.se), ...(eu ? { codigo_serie: [{ organismo: 'Eurostat', codigo: eu.code.replace(/,? ?geo=EU27_2020/, '').replace(' ()', ''), nota: 'Cada país es el mismo conjunto con su código en `geo`.' }] } : {}), nota: 'España se compara con el mismo criterio que los demás países. El dato puede diferir del de `consultar_indicador`.' };
  } else {
    if (todas.some((f) => f.referencia)) out.nota_espana = 'El dato marcado como `referencia` es el conjunto de España. Solo los territorios cuentan en los puestos y en el total.';
    out.fuente = fuenteDe(x, k);
  }
  out.mejor_si = x.b === 'up' ? 'sube' : x.b === 'down' ? 'baja' : 'ni una cosa ni otra (indicador neutral)';
  out.enlace = `${indicatorUrl(x.id)}#${k === 'ccaa' ? 'comunidades' : k === 'prov' ? 'provincias' : 'paises'}`;
  out.descargas = { json: `${SITE}/datos/${x.id}.${k}.json`, csv: `${SITE}/datos/${x.id}.${k}.csv` };
  // El mismo dato pintado en el mapa interactivo de la web, en ese periodo (solo comunidades y provincias).
  if (k !== 'paises' && x.mp) out.mapa = `${SITE}/mapa/?d=${encodeURIComponent(x.id)}&n=${k}&t=${encodeURIComponent(c.t)}`;
  out.como_citar = `${x.n} por ${k === 'ccaa' ? 'comunidades autónomas' : k === 'prov' ? 'provincias' : 'países de la UE'} (${periodOf(x.ind, c.t)}). Fuente: ${fuenteCita(x, out.fuente.nombre)}, ${VIA} (${indicatorUrl(x.id)}).`;
  out.licencia = licenciaDato(x);
  Object.assign(out, ayudaDe(x));
  // España frente a la UE y a cada país (/europa/) en inglés, catalán, gallego y euskera: solo el enlace, y con
  // `idioma`, solo el de la lengua de la conversación.
  if (k === 'paises' && args.idioma !== 'es') {
    const de = (l) => ({ espana_en_la_ue: `${SITE}${europaHref(l)}` });
    if (!args.idioma || args.idioma === 'en') out.en_ingles = de('en');
    const otras = LENGUAS.filter((l) => !args.idioma || args.idioma === l);
    if (otras.length) out.otras_lenguas = Object.fromEntries(otras.map((l) => [l, de(l)]));
  }
  // El comparador de comunidades y provincias de la web (/comparar/), con este indicador elegido; en inglés, catalán,
  // gallego y euskera solo el enlace, y con `idioma`, solo el de la lengua de la conversación.
  if (k !== 'paises') {
    const q = `?${k === 'prov' ? 'n=prov&' : ''}i=${encodeURIComponent(x.id)}`;
    out.comparador = `${SITE}/comparar/${q}`;
    if (args.idioma !== 'es') {
      // Y el mapa interactivo en esa lengua, con el mismo dato, nivel y periodo.
      const de = (l) => ({ comparador: `${SITE}${compararTerritoriosHref(l)}${q}`, ...(out.mapa ? { mapa: out.mapa.replace(`${SITE}/mapa/`, `${SITE}${mapaHref(l)}`) } : {}) });
      if (!args.idioma || args.idioma === 'en') out.en_ingles = de('en');
      const otras = LENGUAS.filter((l) => !args.idioma || args.idioma === l);
      if (otras.length) out.otras_lenguas = Object.fromEntries(otras.map((l) => [l, de(l)]));
    }
  }
  if (k === 'paises') out.como_citar = `${out.medida ?? x.n}, ${c.cohorte}, ${out.periodo_texto}${out.fase_publicacion ? ', ' + out.fase_publicacion : ''} (${c.total} países con dato${c.estimados ? ', ' + c.estimados + ' estimados' : ''}). Fuente: ${out.fuente.nombre}, ${VIA} (${out.enlace}).`;
  return out;
}

// --- Presidentes ------------------------------------------------------------------------------------------

const METODO = `${SITE}/metodologia/#balance`;
const REGLAS = 'Mismas reglas para todos: un periodo es de quien gobierna en su punto medio; el punto de partida es el último dato del antecesor; se comparan medias de 12 meses; las tasas de variación se resumen con su media y no se valoran; los euros se dan también descontando precios; «sin cambio apreciable» si se mueve menos de la mitad de lo habitual en un año.';

async function presidenteDe(ctx, texto) {
  const B = await cargar(ctx, '/mcp-datos/balance/index.json');
  if (!B) throw new Aviso('No se ha podido leer el balance de mandato.');
  const q = norm(String(texto ?? '')).replace(/[^a-z ]+/g, ' ').trim();
  const p = q ? B.presidents.find((c) => c.key === q.replace(/ /g, '-') || norm(c.short) === q || norm(c.name) === q)
    ?? B.presidents.find((c) => q.split(' ').includes(norm(c.short)) || norm(c.name).includes(q)) : null;
  if (!p) {
    const nom = (e) => norm(e.name).replace(/[^a-z ]+/g, ' ');
    const fuera = q.length > 3 ? (B.excluded.find((e) => nom(e).split(' ').slice(-2, -1)[0] === q) ?? B.excluded.find((e) => nom(e).includes(q))) : null;
    throw new Aviso(fuera ? `No hay balance de ${fuera.name}: de sus años solo hay ${fuera.indicators} indicadores con dato y hacen falta al menos ${B.min_indicators}.` : `No hay balance de «${texto}».`, { presidentes_con_balance: B.presidents.map((c) => c.name) });
  }
  return { B, p };
}


async function compararPresidentes(ctx, args) {
  const [C, B] = await Promise.all([cargar(ctx, '/mcp-datos/comparar.json'), cargar(ctx, '/mcp-datos/balance/index.json')]);
  if (!C || !B) throw new Aviso('No se ha podido leer la comparativa entre presidentes.');
  const pres = new Map(B.presidents.map((p) => [p.key, p]));
  const quien = (key) => { const p = pres.get(key); return { presidente: p.name, partido: p.party_short, mandato: `${fechaLarga(p.start)} – ${p.end ? fechaLarga(p.end) : 'hoy'}`, anos_en_el_cargo: p.years, lo_que_le_toco: p.ctx }; };
  const aviso = C.aviso;
  if (!args.indicador) {
    const porArea = {};
    for (const i of C.inds) (porArea[i.ar] ??= []).push({ id: i.id, nombre: i.n });
    // Con más de dos mil datos comparables, la lista entera no cabe en una respuesta: van los primeros de cada área y cuántos son.
    const POR_AREA = 25;
    const enTotal = Object.fromEntries(Object.entries(porArea).map(([a, l]) => [a, l.length]));
    const recortada = Object.values(enTotal).some((n) => n > POR_AREA);
    for (const a of Object.keys(porArea)) porArea[a] = porArea[a].slice(0, POR_AREA);
    return {
      aviso_de_contexto: aviso,
      presidentes: B.presidents.map((p) => quien(p.key)),
      tabla_de_mandatos: B.table.map((row) => ({ dato: row.label, indicador: row.id, ...Object.fromEntries(B.presidents.map((p) => [p.short, row.cells[p.key]])) })),
      como_leer_la_tabla: 'En «A → B», A es el valor al empezar el mandato y B al acabar (o ahora). Los porcentajes sueltos son el cambio en el mandato; «al año», la media anual.',
      indicadores_que_se_pueden_comparar: porArea,
      ...(recortada ? { indicadores_en_total: enTotal, nota_indicadores: `Son ${C.inds.length}; aquí van los ${POR_AREA} primeros de cada área. Los demás se encuentran con \`buscar_indicadores\` (por \`consulta\` o por \`seccion\`) y se comparan igual, con su \`id\` en \`indicador\`.` } : {}),
      como_seguir: 'Pasa `indicador` para ver uno de ellos con cada presidente. `balance_presidente` da el balance entero de uno.',
      reglas: REGLAS, metodo: METODO, enlace: `${SITE}/balance/comparar/`, ...enLenguas(args.idioma, compararHref),
      como_citar: `Comparativa de mandatos con datos oficiales, ${VIA} (${SITE}/balance/comparar/). ${aviso}`,
    };
  }
  const { x, entendido } = await indicadorDe(ctx, args.indicador);
  const i = C.inds.find((c) => c.id === x.id);
  if (!i) {
    throw new Aviso(`«${x.n}» no se puede comparar entre presidentes: hace falta que al menos dos mandatos tengan serie.`, { como_seguir: 'Llama a `comparar_presidentes` sin `indicador` para ver la lista de los que sí se pueden comparar.' });
  }
  const tasa = i.k === 'tasa';
  const enlace = `${SITE}/balance/comparar/?i=${x.id}`;
  return {
    aviso_de_contexto: aviso,
    indicador: { id: x.id, nombre: x.n, unidad: x.u, area: i.ar }, ...(entendido ? { aviso: entendido } : {}),
    ...(x.rp ? { ruptura_de_serie: { desde: x.rp.t, explicacion: x.rp.x, aviso: 'Los mandatos de antes y de después de ese cambio no se comparan sin más.' } } : {}),
    como_se_compara: tasa ? 'Es una tasa de variación: de cada mandato se da su media y entre qué valores se movió, no dos fechas.' : i.roll ? 'Valor al empezar y al acabar cada mandato, con medias de 12 meses.' : 'Valor al empezar y al acabar cada mandato.',
    mandatos: i.s.map((s) => ({ ...quien(s.p), periodos_nacionales: s.periodos, ...(tasa ? { media: s.b.replace(' de media en el mandato', ''), recorrido: s.ch, ...(s.sub ? { detalle: s.sub } : {}) } : { al_empezar: s.a, al_acabar: s.b, cambio: s.ch, ...(s.sub ? { detalle: s.sub } : {}) }) })),
    sin_serie: B.presidents.filter((p) => !i.s.some((s) => s.p === p.key)).map((p) => p.name),
    mejor_si: x.b === 'up' ? 'sube' : x.b === 'down' ? 'baja' : 'ni una cosa ni otra (indicador neutral)',
    reglas: REGLAS, metodo: METODO, fuente: fuenteDe(x), enlace, ...enLenguas(args.idioma, compararHref, `?i=${x.id}`),
    como_citar: `${x.n} en cada mandato. Fuente: ${x.src}; cálculo de ${SITE_NAME} (${enlace}). ${aviso}`,
  };
}

const VEREDICTO = { mejor: 'mejor', peor: 'peor', igual: 'sin cambio apreciable', 'sin-valorar': 'sin valorar' };
const recuento = (c) => ({ mejoran: c.mejor, empeoran: c.peor, sin_cambio_apreciable: c.igual, sin_valorar: c['sin-valorar'], ...(c.total !== undefined ? { total: c.total } : {}) });

/** Lo que preocupaba según el CIS al empezar y al acabar el mandato, como en la página del balance. */
function cisBalance(c, quien) {
  const mes = (d) => fechaLarga(d).replace(/^\d+ de /, '');
  return sinVacios({
    que_mide: 'Porcentaje de personas que citan cada problema entre los tres principales de España (respuesta espontánea). Solo los que el CIS recoge con la misma categoría en los dos barómetros.',
    cobertura: 'Los extremos son el primer y el último estudio del catálogo con la pregunta completa y todas las entrevistas dentro del periodo. El histórico tiene meses sin ficha.',
    ...(c.primero ? { primer_barometro: { ...c.primero, fecha: mes(c.primero.fecha) }, ultimo_barometro: { ...c.ultimo, fecha: mes(c.ultimo.fecha) } } : {}),
    problemas: (c.filas ?? []).map((f) => ({ problema: f.problema, al_empezar: `${n(f.al_empezar_pct, 1)} %`, al_acabar: `${n(f.al_acabar_pct, 1)} %` })),
    solo_en_uno_de_los_dos: (c.solo_en_uno ?? []).map((f) => `${f.problema}: ${n(f.pct, 1)} % en ${mes(f.fecha)}`),
    ...(c.lider ? { nota_del_presidente: sinVacios({ quien: c.lider.name ?? quien, valoraciones: c.lider.ratings ?? null, primera: c.lider.first_date ?? null, ultima: c.lider.last_date ?? null, ultima_nota: c.lider.last_score ?? null, minima: c.lider.min_score ?? null, maxima: c.lider.max_score ?? null, escala: 'Nota media que le dan quienes lo conocen (de 0 a 10 hasta 2018 y de 1 a 10 después).' }) } : {}),
    fuente: 'Centro de Investigaciones Sociológicas (CIS), barómetros',
    como_seguir: '`barometro_cis` con `problema` da la evolución de un problema; con `ver: "historico"`, los barómetros de 1996 a 2019.',
  });
}

// Los periodos de un indicador ya están en `como_se_compara` cuando son dos observaciones sueltas («2017 → 2025»):
// entonces no se repiten (un área entera pasaba del tope de respuesta). Si son medias o cursos, van siempre.
const periodosDichos = (r) => {
  const p = r.periodos;
  return !!p?.al_empezar && !!p.al_acabar && Object.keys(p).length === 2 && [p.al_empezar, p.al_acabar].every((v) => v.observaciones === 1 && v.desde === v.hasta)
    && r.how === `${p.al_empezar.desde} → ${p.al_acabar.desde}`;
};

/** Parte una lista que no cabría en una respuesta (`MAX_TEXTO`) en páginas de unos 45.000 caracteres. */
function paginarFilas(items, cabe = 58_000, porPagina = 45_000) {
  if (JSON.stringify(items).length <= cabe) return [items];
  const paginas = [];
  let actual = [];
  let peso = 0;
  for (const it of items) {
    const n = JSON.stringify(it).length + 1;
    if (actual.length && peso + n > porPagina) { paginas.push(actual); actual = []; peso = 0; }
    actual.push(it);
    peso += n;
  }
  if (actual.length) paginas.push(actual);
  return paginas;
}

async function balancePresidente(ctx, args) {
  const { B, p } = await presidenteDe(ctx, args.presidente);
  let variante = p.balances[0];
  if (args.desde_gobierno) {
    const y = String(args.desde_gobierno).slice(0, 4);
    variante = p.balances.find((b) => b.from.startsWith(y)) ?? null;
    if (!variante) throw new Aviso(`No hay balance de ${p.short} contado desde ${y}.`, { balances_disponibles: p.balances.map((b) => ({ desde: b.from, que_es: b.government ? 'desde ese Gobierno' : 'mandato entero' })) });
  }
  const bal = await cargar(ctx, `/mcp-datos/balance/${variante.id}.json`);
  if (!bal) throw new Aviso(`No se ha podido leer el balance de ${p.short}.`);
  let filas = bal.rows;
  let filtro = 'los indicadores principales (la misma selección para todos los presidentes)';
  const areas = bal.areas.map((a) => a.name);
  if (args.area) {
    const q = norm(args.area);
    const area = bal.areas.find((a) => a.id === q.replace(/[^a-z0-9]+/g, '-') || norm(a.name) === q) ?? bal.areas.find((a) => norm(a.name).includes(q));
    if (!area) throw new Aviso(`No hay ningún área «${args.area}» en el balance.`, { areas });
    filas = filas.filter((r) => r.ar === area.name);
    filtro = `todos los indicadores de ${area.name}`;
  } else if (!args.todos && !args.valoracion) filas = filas.filter((r) => r.sel);
  else filtro = 'todos los indicadores';
  if (args.valoracion) {
    const v = { mejor: 'mejor', peor: 'peor', sin_cambio: 'igual', sin_valorar: 'sin-valorar' }[args.valoracion];
    filas = filas.filter((r) => r.v === v);
    filtro += `, solo los valorados como «${VEREDICTO[v]}»`;
  }
  const enlace = `${SITE}/balance/${variante.id}/`;
  const hasta = bal.to ?? 'hoy';
  let indicadores = filas.map((r) => ({
      indicador: r.id, nombre: r.n, area: r.ar, ...(r.un ? { unidad: r.un } : {}),
      ...(r.k === 'tasa' ? { media_del_mandato: r.b, recorrido: r.ch } : { al_empezar: r.a, al_acabar: r.b, cambio: r.ch }),
      ...(r.sub ? { detalle: r.sub } : {}), como_se_compara: r.how, ...(periodosDichos(r) ? {} : { periodos_nacionales: r.periodos }), valoracion: VEREDICTO[r.v],
      ...(r.eu ? { media_ue: r.eu } : {}), ...(r.gap ? { frente_a_la_ue: r.gap } : {}), ...(r.metodo_ocde ? { metodologia_ocde: r.metodo_ocde } : {}), ...(r.metodo_eurostat ? { metodologia_eurostat: r.metodo_eurostat } : {}), ...(r.margenes_nivel ? { margenes_nivel: r.margenes_nivel } : {}), ...(r.note ? { nota: r.note } : {}), fuente: r.src,
    }));
  // Un área entera puede pasar de 150 indicadores: si la lista no cabe en una respuesta, va por páginas.
  const paginas = paginarFilas(indicadores);
  let pagina;
  if (paginas.length > 1) {
    const numero = args.pagina ?? 1;
    if (numero > paginas.length) throw new Aviso(`La lista tiene ${paginas.length} páginas.`, { paginas: paginas.length });
    pagina = { numero, de: paginas.length, indicadores_en_total: indicadores.length,
      ...(numero < paginas.length ? { siguiente: `Repite la consulta con \`pagina: ${numero + 1}\`.` } : {}) };
    indicadores = paginas[numero - 1];
  } else if ((args.pagina ?? 1) > 1) throw new Aviso('La lista cabe en una sola página.', { paginas: 1 });
  return {
    aviso_de_contexto: B.aviso,
    presidente: { nombre: p.name, partido: p.party, mandato: `${fechaLarga(p.start)} – ${p.end ? fechaLarga(p.end) : 'hoy'}`, anos_en_el_cargo: p.years, lo_que_le_toco: p.ctx },
    periodo_analizado: { desde: bal.from, hasta, ...(variante.government ? { nota: 'Contado desde uno de sus gobiernos, no desde el principio del mandato.' } : {}) },
    recuento: recuento(bal.counts),
    como_leer_el_recuento: 'Cada indicador se compara al empezar y al acabar. «Mejor» o «peor» según lo que la web considera mejor para ese indicador (que baje el paro, que suba el empleo); las tasas de variación y los indicadores neutrales no se valoran.',
    por_area: bal.areas.map((a) => ({ area: a.name, ...recuento(a) })),
    se_muestran: filtro,
    ...(pagina ? { pagina } : {}),
    indicadores,
    ...(bal.cis ? { lo_que_preocupaba_segun_el_cis: cisBalance(bal.cis, p.short) } : {}),
    ...(bal.ia ? { resumen: { lo_que_mejora: bal.ia.mejora, lo_que_empeora: bal.ia.empeora, el_resto: bal.ia.resto, aviso: `Texto de ${SITE_NAME}, generado con inteligencia artificial solo a partir de las cifras de este balance y comprobado cifra a cifra por un programa. No valora ni explica causas.`, ...(bal.ia.generado ? { generado_el: bal.ia.generado.slice(0, 10) } : {}) } } : {}),
    ...(bal.video ? { video: { que_es: `El balance de ${p.short} contado en ${bal.video.duracion}, con las cifras publicadas hasta el ${fechaLarga(bal.video.fecha)}: las de hoy pueden ser más recientes.`, horizontal: abs(bal.video.horizontal), vertical: abs(bal.video.vertical), ...(bal.video.en_x ? { en_x: bal.video.en_x } : {}), capitulos: bal.video.capitulos.map(([t, nm]) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')} ${nm}`), enlace: `${enlace}#video` } } : {}),
    ...(p.balances.length > 1 ? { otros_balances: p.balances.filter((b) => b.id !== variante.id).map((b) => ({ desde: b.from, que_es: b.government ? 'contado desde ese Gobierno' : 'mandato entero', ...(b.government ? { como_pedirlo: `desde_gobierno: ${b.from.slice(0, 4)}` } : {}) })) } : {}),
    areas,
    como_seguir: 'Pasa `area` para ver todos los indicadores de un área, `valoracion` para quedarte con los que mejoran o empeoran, o `todos: true` para la lista entera.',
    reglas: REGLAS, metodo: METODO, enlace, ...enLenguas(args.idioma, (l) => balanceHref(l, variante.id)), descargas: { csv: `${SITE}/balance/${variante.id}.csv` },
    como_citar: `Balance de mandato de ${p.name} (${bal.from.slice(0, 4)} – ${bal.to ? bal.to.slice(0, 4) : 'hoy'}), con datos oficiales y las mismas reglas para todos los presidentes, ${VIA} (${enlace}).`,
  };
}

// --- Calendario -------------------------------------------------------------------------------------------

const DIA = 24 * 3600_000;
const nombresDe = (ix, ids) => ids.map((id) => ix.porId.get(id)).filter(Boolean).map((x) => ({ id: x.id, nombre: x.n }));

/** La clave de un tema de avisos, igual que `claveTema` de src/lib/avisos.ts (que no se importa: lee ficheros). */
const claveTema = (nombre) => nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

const MAX_DATOS_PUBLICACION = 12;
async function proximasPublicaciones(ctx, args) {
  const [K, ix] = await Promise.all([cargar(ctx, '/mcp-datos/calendario.json'), cargarIndice(ctx)]);
  if (!K) throw new Aviso('No se ha podido leer el calendario de publicaciones.');
  const dias = args.dias ?? 14;
  const ahora = ctx.ahora;
  let lista = K.publicaciones.filter((p) => { const t = Date.parse(p.inicio); return t >= ahora && t <= ahora + dias * DIA; });
  let filtro = null;
  if (args.indicador) {
    const futuras = K.publicaciones.filter((p) => Date.parse(p.inicio) >= ahora);
    try {
      const { x } = await indicadorDe(ctx, args.indicador);
      filtro = { id: x.id, nombre: x.n };
      lista = futuras.filter((p) => p.ids.includes(x.id)).slice(0, 6);
    } catch (e) {
      // Si no es un indicador, puede ser el nombre de la publicación: «EPA», «contabilidad nacional».
      const ws = palabras(args.indicador);
      const porNombre = ws.length ? futuras.filter((p) => { const t = ` ${norm(p.nombre).replace(/[^a-z0-9ñ]+/g, ' ')}`; return ws.every((w) => t.includes(` ${w}`)); }) : [];
      if (!porNombre.length) throw e;
      filtro = { nombre: args.indicador };
      lista = porNombre.slice(0, 6);
    }
  }
  if (args.fuente) { const q = norm(args.fuente); lista = lista.filter((p) => norm(p.fuente).includes(q) || norm(p.nombre).includes(q)); }
  // Sin filtro, una publicación grande (EPA, PIB, IPC) da sus primeros datos y cuántos son (con `indicador` y su nombre salen
  // todos). Si aun así no cabe en una respuesta, menos datos por publicación y, al final, menos publicaciones.
  const publicacion = (p, cap) => ({
    fecha: p.fecha, hora: p.hora, que_se_publica: p.nombre, ...(p.periodo ? { periodo: p.periodo } : {}), organismo: p.fuente,
    indicadores: nombresDe(ix, filtro ? p.ids : p.ids.slice(0, cap)),
    ...(!filtro && p.ids.length > cap ? { indicadores_en_total: p.ids.length, todos_sus_indicadores: `proximas_publicaciones({ indicador: ${JSON.stringify(p.nombre)} })` } : {}),
    ...(p.prevista ? { fecha_estimada: true } : {}),
    la_web_lo_recoge: p.auto ? 'a los pocos minutos de publicarse' : 'esa misma noche', ...(p.nota ? { nota: p.nota } : {}), calendario_oficial: p.url,
    avisame: `${SITE}/avisos/?tema=${claveTema(p.nombre)}`,
  });
  const out = {
    ...(filtro ? { [filtro.id ? 'indicador' : 'publicacion']: filtro, se_muestran: 'las próximas publicaciones, sin límite de días' } : { desde_hoy_hasta: `${dias} días` }),
    publicaciones: [],
    avisos: `Cualquiera puede pedir que se le avise cuando salga una publicación (por correo, en el navegador, por RSS o en su calendario) en ${SITE}/avisos/; el enlace \`avisame\` de cada una lleva directo a la suya. Allí también se puede seguir un tema entero (empleo, vivienda, sanidad…) o cualquier dato suelto, tenga o no fecha en el calendario (\`seguir_este_dato\` en \`consultar_indicador\`), y elegir si llega al momento, en un resumen diario o con el boletín de los lunes.`,
    hora: 'Hora peninsular española.',
    calendarios_oficiales: K.calendarios.map((c) => ({ organismo: c.nombre, url: c.url })),
    enlace: `${SITE}/calendario/`, ...enLenguas(args.idioma, calendarioHref),
    // La página de avisos en la lengua de la conversación (los avisos se envían en castellano). Sus enlaces aceptan ?tema= como `avisame`.
    ...(['en', 'ca', 'gl', 'eu'].includes(args.idioma) ? { avisos_en_tu_lengua: { enlace: `${SITE}${avisosHref(args.idioma)}`, nota: 'La página está en esa lengua; los correos, notificaciones, calendarios y RSS de los avisos llegan en castellano.' } } : {}),
    como_citar: `Calendario de publicaciones de los organismos oficiales, ${VIA} (${SITE}/calendario/).`,
  };
  const cabe = () => JSON.stringify(out).length < MAX_TEXTO - 6000;
  for (const cap of filtro ? [Infinity] : [MAX_DATOS_PUBLICACION, 4, 0]) {
    out.publicaciones = lista.map((p) => publicacion(p, cap));
    if (cabe()) break;
  }
  if (!cabe()) {
    while (out.publicaciones.length > 1 && !cabe()) out.publicaciones.pop();
    out.nota_tamano = `Hay ${lista.length} publicaciones en ese plazo y van las ${out.publicaciones.length} primeras para caber en una respuesta: pide menos días o filtra por \`fuente\`.`;
  }
  if (!lista.length) out.nota = filtro ? 'No hay ninguna publicación próxima de este indicador en el calendario: no todos los organismos publican sus fechas con antelación.' : `No hay ninguna publicación prevista en ${dias} días con ese filtro. Prueba con más días.`;
  if (lista.some((p) => p.prevista)) out.nota_fechas_estimadas = 'Las marcadas con `fecha_estimada` no salen de un calendario oficial: se calculan con la regla habitual de ese organismo.';
  return out;
}

// Comunidades de una sola provincia: sus datos por provincia son también suyos (como CCAA_PROV en src/lib/ccaa-prov.ts,
// que no se puede importar aquí porque lee ficheros; la prueba mcp.mjs comprueba que coinciden).
export const UNIPROVINCIALES = { '03': '33', '04': '07', '06': '39', '13': '28', '14': '30', '15': '31', '17': '26', '18': '51', '19': '52' };

/** Los datos nuevos de un lugar: cada serie por territorio que ha traído un periodo nuevo, con la cifra de ese lugar. */
async function ultimosDeUnLugar(ctx, args, K, ix) {
  const { lista, nota } = await lugaresDe(ctx, args.territorio, args.tipo);
  const l = lista[0];
  const dias = args.dias ?? 7;
  const limite = args.limite ?? 15;
  const niveles = [[l.nivel, l.codigo], ...(l.nivel === 'ccaa' && UNIPROVINCIALES[l.codigo] ? [['prov', UNIPROVINCIALES[l.codigo]]] : [])];
  const recientes = (K.territorios ?? []).filter((e) => e.desde && Date.parse(e.desde) >= ctx.ahora - dias * DIA).sort((a, b) => b.desde.localeCompare(a.desde));
  const vistos = new Set();
  const datos = [];
  for (const e of recientes) {
    const [id, nivel] = e.serie.split('.');
    const par = niveles.find(([n]) => n === nivel);
    const x = ix.porId.get(id);
    if (!par || !x || vistos.has(id)) continue;
    let v = null;
    let antes = null;
    if (nivel === 'muni') {
      const P = await cargar(ctx, `/preguntas/${id}.json`);
      const r = P?.v[par[1]];
      if (r && P.p[r[0]] === e.periodo) { v = r[1]; if (r[2] >= 0) antes = { t: P.p[r[2]], v: r[3] }; }
    } else {
      const D = await cargar(ctx, `/datos/${id}.${nivel}.json`);
      const pts = D?.regions.find((g) => g.code === par[1])?.points ?? [];
      const k = pts.findIndex((p) => p.t === e.periodo);
      if (k >= 0) { v = pts[k].v; antes = { t: e.periodo, v, pts: pts.slice(0, k + 1) }; }
    }
    if (v == null) continue;
    vistos.add(id);
    const va = antes?.pts ? variacionAnual(x, antes.pts) : antes ? variacionAnual(x, [antes, { t: e.periodo, v }]) : null;
    datos.push({
      llego_el: e.desde.slice(0, 10), indicador: { id: x.id, nombre: x.n }, ultimo_dato: ultimo(x, e.periodo, v),
      ...(va && x.k !== 'v' ? { variacion_anual: va } : {}), ...(e.anterior ? { periodo_anterior: periodOf(x.ind, e.anterior) } : {}),
      fuente: fuenteDe(x, nivel), enlace: abs(l.href),
    });
    if (datos.length >= limite) break;
  }
  return {
    lugar: cabeceraLugar(l), ...(nota ? { aviso: nota } : {}), ultimos_dias: dias, datos_nuevos: datos,
    ...(datos.length ? {} : { nota: `No ha llegado ningún dato nuevo de ${l.nombre} en los últimos ${dias} días. Prueba con más días, o usa \`consultar_territorio\` para ver todos sus datos.` }),
    ...Object.fromEntries(Object.entries(otrosLugares(lista, l)).map(([k, v]) => [k, typeof v === 'string' ? v.replace('`lugar`', '`territorio`') : v])),
    como_seguir: `Para recibir cada dato nuevo de ${l.nombre} por correo o en el navegador, el botón «Avísame de este lugar» de su ficha (${abs(l.href)}).`,
    enlace: abs(l.href),
    como_citar: `Datos de ${l.nombre} según las fuentes oficiales indicadas en cada dato, ${VIA} (${abs(l.href)}).`,
  };
}

const diaMadrid = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' });
const horaMadrid = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: 'numeric', minute: '2-digit', hour12: false });

/**
 * Lo que la web marca como nuevo, con la misma regla que la banda de la portada (11-12-2026): lo
 * llegado en las últimas 24 horas, recogido a la hora de su publicación o con la descarga de la noche; si no hay nada,
 * lo del último día con publicaciones de los tres últimos días. `novedades` viene de /mcp-datos/calendario.json.
 */
export function loNuevoEnLaWeb(novedades, ahora, datoDe) {
  const edad = (g) => Math.max(0, ahora - Date.parse(g.llego));
  const validas = (novedades ?? []).filter((g) => Number.isFinite(Date.parse(g.llego)));
  let lista = validas.filter((g) => edad(g) < DIA);
  let dia = null;
  if (!lista.length) {
    dia = validas.filter((g) => edad(g) < 3 * DIA).map((g) => diaMadrid.format(new Date(g.llego))).sort().at(-1) ?? null;
    lista = dia ? validas.filter((g) => edad(g) < 3 * DIA && diaMadrid.format(new Date(g.llego)) === dia) : [];
  }
  if (!lista.length) return null;
  return {
    regla: 'Lo mismo que la banda de la portada de la web: lo que ha llegado a la web en las últimas 24 horas, recogido a la hora de su publicación o con la descarga de la noche, sin series diarias ni semanales. Si en 24 horas no ha llegado nada, lo del último día con publicaciones (`dia`).',
    ...(dia ? { dia, nota: 'En las últimas 24 horas no ha llegado ningún dato nuevo: esto es lo último que llegó.' } : {}),
    publicaciones: lista.map((g) => ({
      que_se_publico: g.que, periodo: g.periodo,
      llego_a_la_web: `${diaMadrid.format(new Date(g.llego))}, ${horaMadrid.format(new Date(g.llego))} (hora peninsular)`,
      indicadores: g.ids.slice(0, 4).map(datoDe).filter(Boolean),
      ...(g.ids.length > 4 ? { otros_indicadores: g.ids.slice(4, 16) } : {}),
    })),
  };
}

async function ultimosDatos(ctx, args) {
  const [K, ix] = await Promise.all([cargar(ctx, '/mcp-datos/calendario.json'), cargarIndice(ctx)]);
  if (!K) throw new Aviso('No se ha podido leer el calendario de publicaciones.');
  if (args.territorio) return ultimosDeUnLugar(ctx, args, K, ix);
  const dias = args.dias ?? 7;
  const ahora = ctx.ahora;
  const limite = args.limite ?? 15;
  const pasadas = K.publicaciones.filter((p) => { const t = Date.parse(p.inicio); return t < ahora && t >= ahora - dias * DIA; }).reverse();
  const datoDe = (id) => { const x = ix.porId.get(id); return x ? datoCorto(x) : null; };
  // La noticia de la web sobre ese dato (/noticias-de-datos/), si la hay: mismo indicador y mismo periodo.
  const noticiaDe = (p) => {
    const a = (K.articulos ?? []).find((x) => p.ids.includes(x.indicador) && x.periodo === p.periodo);
    return a ? { noticia: { titulo: a.titulo, enlace: `${SITE}/noticias-de-datos/${a.slug}/`, publicada: a.publicado, ...(a.traducido ? enLenguas(args.idioma, (l) => noticiasDatosHref(l, a.slug)) : {}) }, ...(a.kit ? { para_tu_pieza: a.kit } : {}) } : {};
  };
  // Como la banda «Nuevo hoy» y la franja «Última hora» de la web: un informe de un organismo de las últimas 24 horas va delante.
  const I = await cargar(ctx, ctx.canalConsumo === 'web' ? '/mcp-datos/informes-web.json' : '/mcp-datos/informes.json').catch(() => null);
  const art = I?.articulos?.find((a) => a.tipo !== 'ficha_estudio' && Date.parse(a.publicado) <= ahora);
  const informe = art && ahora - Date.parse(art.publicado) < DIA ? {
    titulo: art.titulo, organismo: art.organismo_nombre, publicado: art.publicado, entradilla: art.entradilla,
    enlace: `${SITE}/informes/${art.slug}/`,
    como_seguir: `\`informes_de_organismos\` con \`articulo: "${art.slug}"\` da el texto entero, sus gráficas y las series oficiales de contexto.`,
    nota: 'Resumen propio del informe de su organismo; sus conclusiones no son estadísticas oficiales de la web.',
  } : null;
  const loNuevo = loNuevoEnLaWeb(K.novedades, ahora, datoDe);
  return {
    ultimos_dias: dias,
    ...(informe ? { informe_de_ultima_hora: informe } : {}),
    ...(loNuevo ? { lo_nuevo_en_la_web: loNuevo } : {}),
    publicaciones: pasadas.slice(0, limite).map((p) => ({
      fecha: p.fecha, hora: p.hora, que_se_publico: p.nombre, ...(p.periodo ? { periodo: p.periodo } : {}), organismo: p.fuente,
      indicadores: (p.top?.length ? p.top : p.ids).slice(0, 4).map(datoDe).filter(Boolean),
      ...noticiaDe(p),
      ...(p.ids.length > (p.top?.length ? p.top.length : 4) ? { otros_indicadores: p.ids.filter((id) => !(p.top?.length ? p.top : p.ids.slice(0, 4)).includes(id)).slice(0, 12) } : {}),
    })),
    ...(pasadas.length > limite ? { nota: `Hubo ${pasadas.length} publicaciones: se muestran las ${limite} más recientes.` } : {}),
    ...(pasadas.length ? {} : { nota: `El calendario no recoge ninguna publicación en los últimos ${dias} días. Prueba con más días.` }),
    aviso: 'El dato de cada indicador es el último que tiene la web. Si una publicación es de hace unos minutos, puede no estar recogida todavía: compara el periodo del dato con el de la publicación.',
    datos_actualizados: ix.actualizado, hora: 'Hora peninsular española.', enlace: `${SITE}/novedades/`,
    como_citar: `Últimos datos oficiales publicados, ${VIA} (${SITE}/novedades/).`,
  };
}

// --- La lista ---------------------------------------------------------------------------------------------

const fecha = z.coerce.string().trim().max(12).optional();
const INDICADOR = 'Identificador del indicador (por ejemplo «tasa-paro»), tal como lo devuelve `buscar_indicadores`. También vale su nombre.';

export const INDICADORES = [
  {
    nombre: 'buscar_indicadores',
    titulo: 'Buscar indicadores de España',
    descripcion: 'Busca entre los indicadores oficiales de España que reúne ¿Cómo va España? (paro, afiliación, salarios, PIB, inflación, precio de la vivienda y del alquiler, deuda y déficit, pensiones, población, pobreza, sanidad, educación, criminalidad, energía...). Devuelve el identificador de cada indicador, su último dato, su fuente oficial y a qué niveles existe (comunidades, provincias, municipios, UE). Es el primer paso: los demás usan ese identificador. La consulta va en español y con pocas palabras («paro juvenil», «alquiler», «deuda pública»). Sin argumentos, lista las secciones.',
    entrada: z.object({
      consulta: texto().optional().describe('Qué se busca, en español: «paro», «precio de la vivienda», «pensiones». Opcional si se pasa `seccion`.'),
      seccion: texto(60).optional().describe('Solo los indicadores de una sección: empleo, economia, empresas-hogares, precios, vivienda, cuentas-publicas, infraestructuras, mercados, demografia, desigualdad, servicios-publicos, energia-clima, territorios, europa.'),
      limite: z.coerce.number().int().min(1).max(100).optional().describe('Cuántos resultados como mucho (10 por defecto; 60 con solo `seccion`).'),
      saltar: z.coerce.number().int().min(0).max(1000).optional().describe('Cuántos resultados saltar, para ver los siguientes cuando hay más que `limite` (0 por defecto): con `limite: 100`, `saltar: 100` da del 101 en adelante.'),
    }),
    salida: SALIDA_BUSCAR,
    hacer: buscarIndicadores,
  },
  {
    nombre: 'consultar_indicador',
    titulo: 'Serie y último dato de un indicador',
    descripcion: 'Da un indicador para el conjunto de España: el último dato con su periodo, el cambio en un año, si es un récord (`contexto_historico`), el máximo y el mínimo, la serie histórica (con la media de la UE cuando existe), la fuente oficial con el código exacto de la serie de origen, si el dato es provisional o definitivo, cómo está medida la serie, sus rupturas y revisiones, el enlace a su página y una frase lista para citar. Según el indicador, trae además su desglose o su avance: `datos_mas_recientes` (otra estadística del organismo con cifras más nuevas), lo que va de año (tráfico, accidentes de trabajo, violencia de género), la proyección del INE (población), el reparto por administración, por aeropuerto o puerto, por país de origen (crudo y gas) o por programa (fondos europeos) y los mayores incendios. Una proyección o un avance se dicen como tales. Si el dato trae `ayuda` (como el suicidio, con el teléfono 024), dila siempre junto a la cifra. La gráfica va como dirección en `grafica.imagen`; el PNG, solo con `imagen: true`. Úsalo para «¿cuál es la tasa de paro?», «¿cómo ha evolucionado la deuda desde 2008?», «¿cuál es el salario medio?», «¿cuántos pasajeros tiene el aeropuerto de Barajas?» o «¿cuántas hectáreas se han quemado este año?».',
    // La descripción completa queda para la guía de la web (/mcp/guia/). La que lee el asistente va resumida: la lista de
    // herramientas se manda entera al empezar cada conversación.
    guia: 'Da un indicador para el conjunto de España: su último dato, cuánto ha cambiado en un año, si es un récord (`contexto_historico`: «el más bajo en un tercer trimestre desde 2007», «máximo de toda la serie», solo con datos comparables y sin causas), el máximo y el mínimo de la serie, la serie histórica (con la media de la UE al lado cuando existe), la fuente oficial con el código exacto de la serie de origen (serie del INE, conjunto y filtros de Eurostat, serie del Banco de España o del BCE) para comprobarlo, si el dato es provisional, avance o definitivo cuando la fuente lo marca, cómo está medida la serie (ajuste estacional, precios, base), si la parte un cambio de definición, las cifras ya publicadas que la fuente ha revisado, el enlace a su página y una frase lista para citar. Si la fuente sale con mucho retraso y el organismo ya da cifras más recientes en otra estadística, `datos_mas_recientes` las trae con su periodo (el salario medio anual de 2024 remite al salario de la EPA de 2025 y al coste salarial del último trimestre). En `muertes-trafico` (la cifra oficial a 30 días, que tarda año y medio), `fallecidos_a_30_dias` da el número de muertos del último año cerrado (balance de la DGT) y `en_lo_que_va_de_ano` los fallecidos de este año hasta ayer, a 24 horas, frente al mismo periodo del anterior y por comunidad (DGT, provisional); en los `accidentes-trabajo-*`, los accidentes y muertos en el trabajo de este año hasta el último mes publicado, frente al mismo periodo del anterior (avance del Ministerio de Trabajo, provisional). En `victimas-mortales-violencia-genero` y `huerfanos-violencia-genero` la serie trae los años cerrados y `fecha_de_corte`, lo que va del año en curso y por comunidad, con la fecha de la última actualización de la Delegación del Gobierno contra la Violencia de Género. En `agua-embalsada`, `sequia_y_escasez` da la parte del territorio con escasez de agua en emergencia y en alerta y los párrafos del informe mensual de sequía del ministerio. En `poblacion`, `mayores-65-pct` y `edad-media`, `proyeccion_ine` da la proyección del INE (cuántos habitantes habría, qué parte con 65 años o más y su edad media, en España hasta dentro de 50 años y en cada comunidad a 15): es una proyección, no un dato, y así hay que decirlo; con `consultar_territorio` sale la de una comunidad o provincia. En `personal-administraciones` y `personal-administraciones-por-mil` (Registro Central de Personal, a 1 de enero y a 1 de julio), `por_administracion` da cuántos trabajan para el Estado, las comunidades autónomas y la administración local, en España (con su serie) y en cada comunidad y provincia. En `fondos-cohesion-pagado` y `fondos-cohesion-pagado-pct`, `por_programa` da lo asignado y lo pagado de cada fondo europeo 2021-2027 (FEDER, FSE+, FEADER…) y de cada programa, regional o nacional. En `superficie-quemada` (hectáreas quemadas al año por satélite, el año en curso como avance), `mayores_incendios` da los mayores incendios del año y del anterior con su municipio, fecha y hectáreas. En `importaciones-crudo`, `importaciones-gas` y `consumo-gas-natural`, `origen_por_pais` dice de qué países vienen el petróleo y el gas, el último mes y en los últimos doce. En los indicadores del presupuesto de la UE (`ue-saldo-presupuesto`, `ue-gasto-espana`…), `presupuesto_ue` da en qué gasta la UE en España por rúbrica (política agraria, cohesión…) y el saldo de los 27 países el último año. En `pasajeros-aeropuertos`, `por_aeropuerto` da los pasajeros del último mes en cada uno de los aeropuertos de AENA, de mayor a menor y con su variación en un año; en `mercancias-puertos`, `pasajeros-puertos` y `cruceristas`, `por_autoridad_portuaria` da lo mismo para cada autoridad portuaria (Puertos del Estado). En los `fondos-recuperacion-*` (Plan de Recuperación), `plan_de_recuperacion` da cada comunidad con lo convocado por el Estado y por ella y sus beneficiarios (ELISA), las obligaciones reconocidas por el Estado y los 25 mayores perceptores de los fondos. En `puntualidad-cercanias`, `puntualidad-media-distancia` y `puntualidad-ave-larga-distancia` (Renfe), `detalle_renfe` da el último mes con los trenes a su hora (menos de 5 minutos) y a menos de 15, 30 y 60, las circulaciones y el retraso medio; en Cercanías, de cada núcleo (`por_nucleo`). En los `vacunacion-*`, `todas_las_vacunas` da la cobertura de cada vacuna y dosis del calendario en España el último año (Ministerio de Sanidad, SIVAMIN), y la triple vírica, la DTP3 y el VPH a los 13 años tienen cada comunidad con `consultar_territorio` y `comparar_territorios`. Los turismos eléctricos y enchufables (`turismos-enchufables-pct`, `turismos-electricos-pct`, `turismos-enchufables-matriculados`) tienen comunidad y provincia con `consultar_territorio` y `comparar_territorios`. Si la serie tiene al menos dos observaciones, la dirección de la imagen va en `grafica.imagen`; la imagen en sí (un PNG de unos 30 KB) solo se adjunta con `imagen: true`. En los programas que admiten MCP Apps la gráfica se dibuja igualmente dentro del chat. Si el dato trae `ayuda` (como el suicidio, con el teléfono 024), dila siempre junto a la cifra. Úsalo para «¿cuál es la tasa de paro?», «¿cómo ha evolucionado la deuda desde 2008?» o «¿cuánto ha subido el alquiler?», «¿cuál es el salario medio?» o «¿cuántos pasajeros tiene el aeropuerto de Barajas?» o «¿cuántos funcionarios hay en Extremadura?» o «¿cuántas hectáreas se han quemado este año?» o «¿es España contribuyente neto a la UE?». Trae también `seguir_este_dato`: el enlace de la web para recibir aviso (por correo o en el navegador) cuando salga un periodo nuevo; lo tienen todos los indicadores menos los diarios y semanales. Cada indicador tiene también ficha en inglés, catalán, gallego y euskera: `en_ingles` da su nombre en inglés y esa página (enlázala cuando la pregunta llegue en inglés) y `otras_lenguas` su nombre y su página en catalán (`ca`), gallego (`gl`) y euskera (`eu`) (enlázala cuando la pregunta llegue en una de esas lenguas), y las dos traen la gráfica a medida en esa lengua (`grafica_a_medida`). Con `idioma`, solo va la lengua de la conversación.',
    entrada: z.object({
      indicador: texto().describe(INDICADOR),
      desde: fecha.describe('Primer periodo de la serie: un año (2008), un semestre (2008-S2), un trimestre (2008-T1), un mes (2008-01) o un día (2008-01-15). Con `desde`, `cambio_en_el_intervalo` dice cuánto ha cambiado desde el mismo periodo de ese año, con las dos cifras.'),
      hasta: fecha.describe('Último periodo de la serie, con el mismo formato que `desde`. Un semestre incluye hasta junio (S1) o diciembre (S2). Con cualquiera de los dos límites, cita dato_del_intervalo y como_citar. ultimo_dato conserva el último de toda la edición.'),
      max_puntos: z.coerce.number().int().min(1).max(500).optional().describe('Cuántos puntos de la serie como mucho (60 por defecto). Sin fechas se dan los más recientes; con fechas, repartidos por el rango.'),
      publicado_el: texto(10).optional().describe('Un día (AAAA-MM-DD) para ver la serie tal como estaba publicada ese día, antes de las revisiones posteriores de la fuente. Reconstruye los valores españoles; omite UE, estados e imágenes no historizados y etiqueta los metadatos como actuales. Sirve para comprobar una cita antigua.'),
      idioma: IDIOMA_CONVERSACION,
      imagen: z.boolean().optional().describe('`true` para adjuntar la imagen PNG de la gráfica (unos 30 KB) dentro de la respuesta. Por defecto no va: la respuesta queda en unos 13 KB y la dirección de la imagen sigue en `grafica.imagen`.'),
    }),
    salida: SALIDA_INDICADOR,
    hacer: consultarIndicador,
  },
  {
    nombre: 'consultar_territorio',
    titulo: 'Datos de un municipio, provincia o comunidad',
    descripcion: 'Da los datos de un lugar de España: un municipio (los 8.100 que hay), una provincia o una comunidad autónoma. Sin `indicador`, devuelve su ficha con el dato de España al lado: por defecto, los datos principales de cada sección (población, paro, renta, vivienda, precios, cuentas públicas, servicios...) y, en `mas_datos`, cuántos más hay en cada una; con `seccion`, todos los de esa sección con su desglose, y con `detalle: "todo"`, la ficha entera. Van siempre el alquiler de referencia (`alquiler_anunciado`, Índice Inmobiliario Fotocasa) y, según el lugar: en los municipios, `en_espana` (su posición entre todos los municipios), el paro y los contratos del mes, la renta por barrios, `alquiler_en_contratos` (SERPAVI; por distritos, con `seccion: "vivienda"`), las cuentas y los contratos del ayuntamiento y `zona_tensionada`; en todos, `insertar_en_tu_web` (el recuadro con sus cifras para pegar en otra web); en las comunidades, `europa` (su puesto entre las regiones de la UE); en comunidades y provincias, `muertes_en_carretera_este_ano` (DGT, provisional). Con `indicador`, devuelve ese dato en ese lugar con su evolución; si el lugar no lo tiene, puede ofrecer el de su provincia o comunidad con un aviso, y una serie municipal con otra definición requiere `aceptar_alternativa`. Úsalo para «¿cuánto paro hay en Málaga?», «datos de Getafe», «¿cuánto gasta el ayuntamiento de Soria por habitante?», «alquiler en Baleares desde 2015», «¿es Gijón zona tensionada?» o «¿qué puesto tiene Andalucía entre las regiones europeas?».',
    // La descripción completa queda para la guía de la web (/mcp/guia/). La que lee el asistente va resumida: la lista de
    // herramientas se manda entera al empezar cada conversación.
    guia: 'Da los datos de un lugar de España: un municipio (los 8.100 que hay), una provincia o una comunidad autónoma. Sin `indicador`, devuelve su ficha: población, paro, renta, desigualdad, alquiler, criminalidad y el resto de datos que se publican de ese lugar, con el de España al lado; en los municipios, cada dato trae `en_espana` («Por encima del 67 % de los 8.052 municipios de España con dato», el lado mayor y redondeado hacia abajo) y `puesto_en_la_provincia`, y también las cuentas del ayuntamiento por habitante (gasto, impuestos y tasas, superávit o déficit, gasto social), el tipo del IBI y el impuesto de circulación, el paro por sexo, edad y sector, los contratos del mes, la renta de sus distritos y secciones censales, `contratos_del_ayuntamiento` (lo que adjudicó en los doce últimos meses, los contratos menores y las empresas que más se adjudican), `alquiler_en_contratos` (lo que se pagó de alquiler en los contratos declarados a Hacienda, SERPAVI: cuánto paga la mitad, uno de cada cuatro por abajo y por arriba, y por distritos y secciones; la referencia del precio de hoy sigue siendo `alquiler_anunciado`) y `zona_tensionada`: si es zona de mercado residencial tensionado de la Ley de Vivienda, desde cuándo, hasta cuándo y si es solo una parte (Ministerio de Vivienda); en las comunidades, `europa`: su puesto entre las regiones de la UE en PIB por habitante, paro, pobreza, esperanza de vida y abandono escolar. En comunidades y provincias, `muertes_en_carretera_este_ano`: los fallecidos en lo que va de año frente al mismo periodo del anterior (DGT, a 24 horas, provisional). La ficha va por niveles: por defecto, los datos principales de cada sección (los que la página del lugar enseña a la vista) y, en `mas_datos`, cuántos hay en cada una; con `seccion`, todos los de una sección con su desglose (en los municipios, el paro por sexo, edad y sector con `empleo`, el alquiler por distritos con `vivienda`, la renta de cada distrito con `territorios` y las empresas que más se adjudican con `cuentas-publicas`); con `detalle: "todo"`, la ficha entera. Con `indicador`, devuelve ese dato en ese lugar con su evolución; si pides un tipo de territorio explícito, respeta ese ámbito. Por nombre, una serie municipal con otra definición requiere aceptar_alternativa. Sin tipo explícito, puede ofrecer el dato de la provincia o comunidad con un aviso. Úsalo para «¿cuánto paro hay en Málaga?», «datos de Getafe», «¿cuánto gasta el ayuntamiento de Soria por habitante?», «alquiler en Baleares desde 2015», «¿es Gijón zona tensionada?», «¿cuánto se pagaba de alquiler en cada distrito de Valladolid?» o «¿qué puesto tiene Andalucía entre las regiones europeas?». En la ficha, `en_ingles` y `otras_lenguas` dan el nombre y la página del lugar en inglés, catalán, gallego y euskera (con `idioma`, solo la de esa lengua).',
    entrada: z.object({
      lugar: texto(120).describe('Nombre del municipio, la provincia o la comunidad autónoma («Getafe», «Málaga», «Castilla y León»), o el código INE de cinco cifras de un municipio.'),
      aceptar_alternativa: z.boolean().optional().describe('Acepta una serie municipal con otra definición si la pedida no existe. Por compatibilidad, un código INE de cinco cifras la acepta por defecto; false exige la serie exacta.'),
      tipo: z.enum(['municipio', 'provincia', 'comunidad', 'isla']).optional().describe('Para elegir cuando el nombre vale para varios (Málaga es municipio y provincia; Madrid, municipio y comunidad). Sin él se elige el más pequeño que tenga el dato.'),
      indicador: texto().optional().describe(`${INDICADOR} Opcional: sin él se devuelve la ficha del lugar.`),
      seccion: texto(60).optional().describe('En la ficha, solo los datos de una sección (empleo, vivienda, demografia...), todos y con la cifra exacta, la fuente completa y el código de cada serie (`codigo_serie`). Las secciones de cada lugar, en `mas_datos.por_seccion`.'),
      parte: z.coerce.number().int().min(1).max(20).optional().describe('Con `seccion`: si la sección no cabe en una respuesta, va en `partes` y esta es la que se pide (1 por defecto).'),
      detalle: z.enum(['principales', 'todo']).optional().describe('En la ficha: `principales` (por defecto), los datos principales de cada sección; `todo`, la ficha entera (más de 300 datos en una comunidad, con las filas abreviadas; si no caben todos, `faltan_por_seccion` dice cuáles pedir con `seccion`).'),
      desde: fecha.describe('Con `indicador`: primer periodo de la serie (2015, 2015-S2, 2015-T1, 2015-01). `cambio_en_el_intervalo` dice cuánto ha cambiado desde el mismo periodo de ese año, con las dos cifras.'),
      hasta: fecha.describe('Con indicador: último periodo de la serie, incluidos semestres (2015-S1 o 2015-S2). Con un intervalo, cita dato_del_intervalo y como_citar. ultimo_dato conserva el último de toda la edición.'),
      max_puntos: z.coerce.number().int().min(1).max(500).optional().describe('Con `indicador`: cuántos puntos de la serie como mucho (40 por defecto).'),
      idioma: IDIOMA_CONVERSACION,
    }),
    salida: SALIDA_TERRITORIO,
    // Lo que se aplica solo a quien llama por MCP: el buscador y `fetch` siguen leyendo la ficha entera.
    publico: { detalle: 'principales' },
    hacer: consultarTerritorio,
  },
  {
    nombre: 'comparar_territorios',
    titulo: 'Clasificación por comunidades, provincias, municipios o países de la UE',
    descripcion: 'Ordena las comunidades autónomas, las provincias, los municipios o los 27 países de la UE según un indicador, con su último dato. Con comunidades o provincias, `mapa` enlaza ese mismo dato pintado en el mapa interactivo de la web, para que el usuario lo vea y se mueva por él. Con `municipios`, la lista es la de los de más de 20.000 habitantes (población, renta, paro, vivienda, criminalidad, cuentas del ayuntamiento y otras 25 cifras) y `entre_todos_los_municipios` da los primeros y los últimos de los 8.100. Con `dentro_de`, los municipios de una provincia o comunidad, también los pequeños. Con `medida: "personas"` y el paro registrado, el número de parados de cada municipio. Úsalo para «¿qué comunidad tiene más paro?», «provincias con la vivienda más cara», «municipios más ricos», «pueblo de Teruel con menos habitantes» o «¿qué puesto ocupa España en la UE en deuda pública?». En comunidades y provincias trae `comparador` y `mapa` (el comparador y el mapa interactivo de la web con ese dato), y en `en_ingles` y `otras_lenguas` los mismos en inglés, catalán, gallego y euskera (con `idioma`, solo esa lengua).',
    entrada: z.object({
      indicador: texto().describe(INDICADOR),
      periodo: texto(10).optional().describe('Corte exacto de la clasificación, por ejemplo 2026-11, 2025-Q2 o 2024. Si falta, se indica sin sustituir el periodo.'),
      nivel: z.enum(['comunidades', 'provincias', 'municipios', 'paises_ue']).describe('Qué se compara: comunidades autónomas, provincias, municipios (los de más de 20.000 habitantes, con el último dato) o países de la Unión Europea.'),
      orden: z.enum(['mayor_a_menor', 'menor_a_mayor']).optional().describe('De mayor a menor por defecto.'),
      limite: z.coerce.number().int().min(1).max(60).optional().describe('Cuántos territorios mostrar como máximo (todos por defecto; 20 en los municipios). Al poner un límite, la referencia nacional se da aparte.'),
      medida: z.enum(['por_habitante', 'personas']).optional().describe('Solo con «paro-registrado» y `municipios`: `personas` ordena por el número de parados (para «¿qué municipio tiene más parados?»), en toda España o con `dentro_de`. Por defecto, parados por cada 100 habitantes.'),
    dentro_de: texto(80).optional().describe('Con `municipios`: solo los de esa provincia o comunidad autónoma, todos, también los pequeños. Para «¿qué pueblo de Teruel tiene menos habitantes?» o «municipio más rico de Galicia». Con `provincias`: solo las de esa comunidad, para «¿qué provincia andaluza tiene más paro?».'),
      idioma: IDIOMA_CONVERSACION,
    }),
    salida: SALIDA_COMPARAR,
    hacer: compararTerritorios,
  },
  {
    nombre: 'comparar_presidentes',
    titulo: 'Comparar los mandatos de los presidentes',
    descripcion: 'Compara cómo se movió un indicador con cada presidente del Gobierno (Aznar, Zapatero, Rajoy y Sánchez): el valor al empezar el mandato, al acabar y el cambio, con las mismas reglas para todos. Sin `indicador`, devuelve la tabla resumen de los mandatos (paro, afiliación, PIB, inflación, deuda, déficit, salario mínimo, pensiones, vivienda y prima de riesgo) y la lista de indicadores que se pueden comparar. La respuesta incluye un aviso de contexto: cada presidente recibió un país distinto y le tocó un mundo distinto.',
    entrada: z.object({ indicador: texto().optional().describe(`${INDICADOR} Opcional: sin él se devuelve la tabla resumen.`), idioma: IDIOMA_CONVERSACION }),
    hacer: compararPresidentes,
  },
  {
    nombre: 'balance_presidente',
    titulo: 'Balance de mandato de un presidente',
    descripcion: 'El balance de mandato de un presidente del Gobierno (Aznar, Zapatero, Rajoy o Sánchez): cómo estaba cada indicador al empezar y cómo al acabar (o ahora), cuántos mejoran y cuántos empeoran por áreas, y la comparación con la media de la UE. Es un cálculo con datos oficiales y reglas públicas, las mismas para todos; no es una opinión. Por defecto devuelve los indicadores principales.',
    entrada: z.object({
      presidente: texto(80).describe('Apellido o nombre del presidente: Sánchez, Rajoy, Zapatero o Aznar.'),
      area: texto(60).optional().describe('Todos los indicadores de un área: Empleo, Economía, Precios, Vivienda, Cuentas públicas...'),
      valoracion: z.enum(['mejor', 'peor', 'sin_cambio', 'sin_valorar']).optional().describe('Solo los indicadores con esa valoración.'),
      todos: z.boolean().optional().describe('Todos los indicadores del balance (miles en los mandatos recientes, en decenas de páginas) en vez de los principales.'),
      desde_gobierno: z.coerce.string().trim().max(10).optional().describe('Año en que empezó uno de sus gobiernos (por ejemplo 2020 o 2023 para Sánchez), para contar el balance desde ahí y no desde el principio.'),
      pagina: z.coerce.number().int().min(1).max(500).optional().describe('Si la respuesta trae `pagina` (una lista larga, como un área entera), el número de página que se quiere (1 por defecto).'),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: balancePresidente,
  },
  {
    nombre: 'proximas_publicaciones',
    titulo: 'Calendario: próximos datos oficiales',
    descripcion: 'Qué datos oficiales se publican en los próximos días y a qué hora: paro registrado, afiliación, IPC, EPA, PIB, hipotecas, deuda... según los calendarios del INE, el Banco de España, el SEPE y la Seguridad Social. Úsalo para «¿cuándo sale el dato del paro?» o «¿qué se publica esta semana?».',
    entrada: z.object({
      dias: z.coerce.number().int().min(1).max(120).optional().describe('Cuántos días hacia delante (14 por defecto).'),
      indicador: texto().optional().describe('Solo las próximas publicaciones de un indicador (identificador o nombre).'),
      fuente: texto(60).optional().describe('Solo un organismo: INE, Banco de España, SEPE o Seguridad Social.'),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: proximasPublicaciones,
  },
  {
    nombre: 'ultimos_datos',
    titulo: 'Últimos datos publicados',
    descripcion: 'Qué datos oficiales se han publicado en los últimos días y cómo han quedado los indicadores afectados (si en las últimas 24 horas ha salido un informe de un organismo, como la OCDE o el Banco de España, va delante en `informe_de_ultima_hora`, como en la franja «Última hora» de la web); en `lo_nuevo_en_la_web`, lo que la web marca como nuevo (lo llegado en las últimas 24 horas, también con la descarga de la noche, con su hora de llegada); los grandes (paro, afiliación, IPC, EPA, PIB, vivienda…) traen en `noticia` el artículo de la web de ese día, con su titular y su enlace, y en `para_tu_pieza` el kit para la prensa: la cifra con su periodo, los cambios, las comunidades más alta y más baja, la cita lista, el código para insertar la gráfica, la imagen y el CSV (lo mismo que /prensa/). Con `territorio`, los datos nuevos de ese municipio, provincia o comunidad (paro registrado, población, renta, alquiler, criminalidad...), cada uno con la cifra de ese lugar, su periodo y cuándo llegó: lo mismo que avisa el botón «Avísame de este lugar» de su ficha. Úsalo para «¿qué datos han salido esta semana?», «¿cuál es el último dato de inflación publicado?» o «¿qué datos nuevos hay de Palencia?».',
    entrada: z.object({
      dias: z.coerce.number().int().min(1).max(45).optional().describe('Cuántos días hacia atrás (7 por defecto).'),
      limite: z.coerce.number().int().min(1).max(40).optional().describe('Cuántas publicaciones (o datos del lugar) como mucho (15 por defecto).'),
      territorio: texto(120).optional().describe('Solo los datos nuevos de un lugar: nombre del municipio, la provincia o la comunidad autónoma («Palencia», «Getafe», «Castilla y León»), o el código INE de cinco cifras de un municipio.'),
      tipo: z.enum(['municipio', 'provincia', 'comunidad', 'isla']).optional().describe('Con `territorio`, para elegir cuando el nombre vale para varios (Palencia es municipio y provincia). Sin él, el más pequeño.'),
      idioma: IDIOMA_CONVERSACION,
    }),
    salida: SALIDA_ULTIMOS,
    hacer: ultimosDatos,
  },
];

export { ultimo as ultimoDato };
export { buscar, indicadorDe, enCorto, datoCorto, lugaresDe, tipoDe, cabeceraLugar, otrosLugares, consultarIndicador, consultarTerritorio, compararPresidentes, balancePresidente, dato, periodo, variacionAnual, fuenteDe, fuenteCita, nivelesDe };
