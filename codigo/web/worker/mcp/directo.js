// Consultas directas al INE, a Eurostat y al Banco de España: para lo que la web no tiene preparado. `buscar_catalogo`
// busca en el índice de todas sus tablas (lo hace cada noche ingest/scripts/catalogo_fuentes.py), `ver_dimensiones`
// dice cómo se filtra una tabla (o qué series tiene un cuadro del Banco de España) y `consultar_ine`,
// `consultar_eurostat` y `consultar_bde` piden las cifras a la fuente en ese momento.
//
// Son las únicas herramientas que salen del servidor. Por eso van acotadas (pocas series y periodos, tiempo y tamaño
// máximos), se guardan una hora en la caché de Cloudflare y su respuesta lo dice claro: `modo: "consulta_directa"` y
// `curado: false`, porque ¿Cómo va España? no ha revisado esas cifras. Cuando la web tiene el mismo dato ya preparado,
// la respuesta remite a él (`indicadores_curados`).
import { z } from 'zod';
import { leerAcotado, CuerpoGrande, MAX_SUBCONSULTAS, MAX_BYTES_EXTERNOS, MAX_TIEMPO } from './limites.js';
import { norm } from '../../src/lib/preguntas.ts';
import { periodLabel, finPeriodo, datoAntiguo, haceCuanto, datoDe } from '../../src/lib/format.ts';
import { SITE_NAME } from '../../src/lib/reuse.ts';
import { cargar, cargarLineas, cargarIndice } from './datos.js';
import { Aviso, terminos, registroDe, metaDe, buscarLineas, sinVacios } from './comun.js';
import { hrefTabla } from '../../src/lib/tablas-fuentes.ts';
import { AVISO_TERCEROS, terceroSospechoso } from './contenido.js';

const UA = 'Mozilla/5.0 (compatible; comovaespana-mcp/1.0; +https://comovaespana.es/mcp/)';
const SITIO_WEB = 'https://comovaespana.es';
const TEMPUS = 'https://servicios.ine.es/wstempus/js/ES';
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data';
const BDE_API = 'https://app.bde.es/bierest/resources/srdatosapp/listaSeries?idioma=es';
const BDE_CSV = 'https://www.bde.es/webbe/es/estadisticas/compartido/datos/csv';
const MAX_SERIES_BDE = 10;
const CIMA = 'https://cima.aemps.es/cima/rest';
const AEMPS_SUMINISTRO = 'https://www.aemps.gob.es/profesional-sanitario/problemas-de-suministro-de-medicamentos/';
const ESPERA = 9000;
const MAX_BYTES = 1_500_000;
const MAX_SERIES = 40;
const MAX_VALORES = 40;
const MODO = { modo: 'consulta_directa', curado: false };
const AVISO = `Cifras obtenidas de la fuente oficial, que puede responder desde caché (consulta_externa indica su plazo máximo), sin la revisión de ${SITE_NAME}: comprueba que la tabla es la que se busca, di siempre su periodo y cita al organismo.`;

const Grande = CuerpoGrande;
function presupuesto(ctx) {
  return (ctx.presupuesto ??= { n: 0, bytes: 0, ttl: 0, fin: Date.now() + MAX_TIEMPO });
}
function consumir(ctx, bytes) {
  const p = presupuesto(ctx);
  p.bytes += bytes;
  if (p.bytes > MAX_BYTES_EXTERNOS) throw new Aviso('La consulta supera el presupuesto de bytes externos. Acota la tabla o el periodo.', MODO);
}
async function fuente(ctx, url, opciones) {
  const p = presupuesto(ctx);
  const quedan = p.fin - Date.now();
  if (++p.n > MAX_SUBCONSULTAS || quedan <= 0) throw new Aviso('La consulta supera el presupuesto de subconsultas o tiempo. Acota la tabla o el periodo.', MODO);
  p.ttl = Math.max(p.ttl, opciones.cf?.cacheTtl ?? 0);
  return fetch(url, { ...opciones, signal: AbortSignal.timeout(Math.max(1, Math.min(ESPERA, quedan))) });
}

/** Pide una dirección a la fuente con tiempo y tamaño máximos. Devuelve { estado, texto }. */
async function pedir(ctx, url, { ttl = 3600, max = MAX_BYTES, quien = 'La fuente', accept = 'application/json' } = {}) {
  let r;
  try {
    const cache = ttl > 0 ? { cf: { cacheTtl: ttl, cacheEverything: true } } : { cache: 'no-store' };
    r = await fuente(ctx, url, { headers: { 'user-agent': UA, accept }, ...cache });
  } catch (e) {
    throw new Aviso(`${quien} no ha respondido a tiempo. Inténtalo dentro de un momento o acota más la consulta.`, { ...MODO, url });
  }
  let bytes;
  try {
    bytes = await leerAcotado(r, max, (n) => consumir(ctx, n));
  } catch (e) {
    // Si la conexión se corta a mitad de la respuesta, es la fuente la que no ha respondido.
    if (e instanceof Aviso || e instanceof CuerpoGrande) throw e;
    throw new Aviso(`${quien} no ha respondido a tiempo. Inténtalo dentro de un momento o acota más la consulta.`, { ...MODO, url });
  }
  return { estado: r.status, texto: new TextDecoder().decode(bytes), cabeceras: r.headers };
}

const comoJson = (t) => { try { return JSON.parse(t); } catch { return null; } };

let curados = null;
async function cargarCurados(ctx) {
  return (curados ??= (await cargar(ctx, '/mcp-datos/catalogo-meta.json')) ?? { ine_tablas: {}, ine_series: {}, eurostat: {}, ine_operaciones: {}, eurostat_temas: [] });
}

/** Los indicadores de la web que ya dan ese dato, en corto, para remitir a ellos. */
async function remitir(ctx, ids) {
  if (!ids?.length) return null;
  const ix = await cargarIndice(ctx);
  return ids.map((id) => ix.porId.get(id)).filter(Boolean).slice(0, 5).map((x) => ({ id: x.id, nombre: x.n, como_seguir: `consultar_indicador({ indicador: "${x.id}" })` }));
}

const NORMAL = /^\d{4}(-[QS][1-4]|-\d{2}(-\d{2})?)?$/;
const SEMANA = /^(\d{4})-W(\d{2})$/;
/** «tercer trimestre de 2026», o el periodo tal cual si no tiene una forma conocida. */
function etiqueta(p) {
  const semana = SEMANA.exec(p);
  if (semana) return `semana ${Number(semana[2])} de ${semana[1]}`;
  return NORMAL.test(p) ? periodLabel(p) : p;
}

function diaFinal(p) {
  const semana = SEMANA.exec(p);
  if (!semana) return NORMAL.test(p) ? finPeriodo(p).getTime() : NaN;
  // La semana 1 del año ISO contiene el 4 de enero. El domingo cierra cada semana.
  const cuatroEnero = new Date(Date.UTC(Number(semana[1]), 0, 4));
  return cuatroEnero.getTime() + ((Number(semana[2]) - 1) * 7 + (7 - cuatroEnero.getUTCDay()) % 7) * 864e5;
}

function masReciente(a, b) {
  if (!a || !b) return a || b;
  const diferencia = diaFinal(b) - diaFinal(a);
  if (Number.isFinite(diferencia) && diferencia !== 0) return diferencia > 0 ? b : a;
  return a > b ? a : b;
}

const CURADO = 'La web ya tiene preparados y revisados estos indicadores con datos de esta misma tabla: si alguno es lo que se busca, usa antes `consultar_indicador`, que trae la serie limpia, su fuente y su enlace para citar.';

/** Si el último periodo es viejo para su frecuencia, el aviso: puede que la fuente lo haya sustituido por otra tabla. */
function vejez(periodo, ahora) {
  if (SEMANA.test(periodo)) {
    const fin = diaFinal(periodo);
    if (ahora - fin < 31 * 864e5) return null;
    return `El último dato corresponde a la ${etiqueta(periodo)}. Han pasado más de cuatro semanas desde que acabó.`;
  }
  if (!periodo || !NORMAL.test(periodo)) return null;
  const hoy = new Date(ahora);
  const viejo = /^\d{4}-\d{2}$/.test(periodo) ? meses(periodo, hoy) > 4 : /-[QS]\d$/.test(periodo) ? meses(periodo, hoy) > 9 : datoAntiguo(periodo, hoy) && meses(periodo, hoy) > 30;
  if (!viejo && !datoAntiguo(periodo, hoy)) return null;
  const base = `${datoDe(etiqueta(periodo))}: el último periodo de esta tabla acabó ${haceCuanto(periodo, hoy)}. Di siempre el periodo junto a la cifra.`;
  return viejo ? `${base} Es más antiguo de lo normal para su frecuencia: puede que el organismo haya dejado de actualizar esta tabla y publique el dato en otra (cambio de base, nueva encuesta). Búscala con \`buscar_catalogo\`.` : base;
}
function meses(p, hoy) {
  const y = Number(p.slice(0, 4));
  const m = p.length === 4 ? 12 : p[5] === 'Q' ? Number(p[6]) * 3 : p[5] === 'S' ? Number(p[6]) * 6 : Number(p.slice(5, 7));
  return (hoy.getUTCFullYear() - y) * 12 + (hoy.getUTCMonth() + 1 - m);
}

// --- Buscar en el catálogo -----------------------------------------------------------------------------------

// Eurostat solo titula en inglés: las palabras más corrientes de una consulta en español, en inglés.
const INGLES = {
  paro: 'unemployment', desempleo: 'unemployment', empleo: 'employment', ocupados: 'employment', salario: 'wages earnings', salarios: 'wages earnings', sueldo: 'earnings',
  vivienda: 'housing dwellings', viviendas: 'dwellings housing', alquiler: 'rent', precio: 'price prices', precios: 'prices', inflacion: 'inflation hicp', ipc: 'hicp consumer prices',
  poblacion: 'population', nacimientos: 'births', natalidad: 'fertility births', defunciones: 'deaths', muertes: 'deaths', mortalidad: 'mortality deaths', esperanza: 'life expectancy',
  migracion: 'migration', inmigracion: 'immigration', emigracion: 'emigration', extranjeros: 'foreign citizens', pobreza: 'poverty', riesgo: 'risk', desigualdad: 'inequality gini',
  renta: 'income', ingresos: 'income', hogares: 'households', deuda: 'debt', deficit: 'deficit', gasto: 'expenditure', publico: 'government', impuestos: 'taxes tax', pib: 'gdp',
  produccion: 'production', industria: 'industry industrial', comercio: 'trade', exportaciones: 'exports', importaciones: 'imports', turismo: 'tourism', turistas: 'tourism tourists',
  energia: 'energy', electricidad: 'electricity', gas: 'gas', renovables: 'renewable', emisiones: 'emissions', residuos: 'waste', agua: 'water', educacion: 'education', estudiantes: 'students pupils',
  abandono: 'early leavers', universidad: 'tertiary', sanidad: 'health', salud: 'health', hospitales: 'hospital', medicos: 'physicians doctors', delitos: 'crime offences', crimen: 'crime',
  transporte: 'transport', carreteras: 'road', accidentes: 'accidents', coches: 'cars vehicles', jovenes: 'young youth', juvenil: 'youth young', mujeres: 'women females', hombres: 'men males',
  edad: 'age', sexo: 'sex', region: 'regions nuts', regiones: 'regions nuts', empresas: 'enterprises', investigacion: 'research r&d', internet: 'internet', digital: 'digital ict',
  agricultura: 'agriculture', pensiones: 'pensions', proteccion: 'protection', social: 'social', trabajo: 'labour work', horas: 'hours', temporal: 'temporary', parcial: 'part-time',
  formacion: 'training', idiomas: 'languages', cultura: 'culture', deporte: 'sport', asilo: 'asylum', refugiados: 'asylum', hipotecas: 'mortgage', tipos: 'interest rates', interes: 'interest',
};

// Las palabras de la calle que el Banco de España escribe de otra forma.
const BDE_PALABRAS = { morosidad: 'dudosos', morosos: 'dudosos', impagos: 'dudosos', impagados: 'dudosos', hipoteca: 'vivienda', hipotecas: 'vivienda', balanza: 'bp', paro: 'parados', desempleo: 'parados', prestamos: 'creditos', inflacion: 'ipc' };
const enBde = (consulta) => terminos(norm(consulta).split(/\s+/).map((w) => BDE_PALABRAS[w] ?? w).join(' '));

/** Las palabras de la consulta en inglés, para Eurostat (las que no están en la lista se quedan como están). */
const enIngles = (consulta) => terminos(norm(consulta).split(/\s+/).map((w) => (INGLES[w] ?? w).split(' ')[0]).join(' '));
const limpio = (s) => ` ${norm(s).replace(/[^a-z0-9ñ/.-]+/g, ' ')}`;
/** Cuántas palabras de la consulta están en el título (no solo en la operación o el tema). */
const enTitulo = (titulo, ws) => { const t = limpio(titulo); return ws.filter((w) => t.includes(` ${w}`)).length; };

async function buscarCatalogo(ctx, args) {
  const fuente = args.fuente ?? 'todas';
  const conIne = fuente === 'todas' || fuente === 'ine' || fuente === 'eurostat';
  const L = conIne ? await cargarLineas(ctx, '/mcp-datos/catalogo.txt') : [];
  const LB = fuente === 'todas' || fuente === 'bde' ? await cargarLineas(ctx, '/mcp-datos/catalogo-bde.txt') : [];
  if (!L?.length && !LB?.length) throw new Aviso('El catálogo de tablas no está disponible ahora mismo.');
  const limite = args.limite ?? 12;
  const q = args.consulta.trim();
  // Un código exacto (una tabla del INE, un conjunto de Eurostat o un cuadro del Banco de España) va directo.
  const cod = JSON.stringify(/^\d+$/.test(q) ? q : q.toLowerCase()).slice(0, -1);
  const porCodigo = (lineas) => (/^[A-Za-z0-9_]{2,40}$/.test(q) ? (lineas ?? []).find((l) => l.slice(l.lastIndexOf('\t') + 1).startsWith(`[${cod}"`)) : undefined);
  const exacta = porCodigo(L) ?? porCodigo(LB);
  const filas = [];
  const vistos = new Set();
  const poner = (lineas, ws, ex) => {
    for (const l of lineas.slice(0, 600)) {
      if (vistos.has(l)) continue;
      vistos.add(l);
      const r = registroDe(l);
      filas.push({ org: metaDe(l)[0], r, ex, puntos: (l === exacta ? 100 : 0) + enTitulo(r[1], ws) * 2 + (r[5]?.length ? 1 : 0) });
    }
  };
  if (exacta) poner([exacta], [], true);
  let exacto = Boolean(exacta);
  const buscar = (lineas, ws, org) => {
    if (!lineas?.length) return;
    const r = buscarLineas(lineas, { palabras: ws, filtro: org ? (m) => m[0] === org : null });
    exacto ||= r.exacto && r.lineas.length > 0;
    poner(r.lineas, ws, r.exacto);
  };
  if (fuente === 'todas' || fuente === 'ine') buscar(L, terminos(q), 'ine');
  if (fuente === 'todas' || fuente === 'eurostat') buscar(L, enIngles(q), 'eurostat');
  if (fuente === 'todas' || fuente === 'bde') buscar(LB, enBde(q), null);
  // Primero las tablas vigentes (las cerradas, de bases antiguas, al final), luego las que tienen las palabras en el
  // título y, a igualdad, las más nuevas del INE (su número es más alto).
  filas.sort((a, b) => a.r[4] - b.r[4] || b.ex - a.ex || b.puntos - a.puntos || (a.org === 'ine' && b.org === 'ine' ? Number(b.r[0]) - Number(a.r[0]) : 0));
  const ix = await cargarIndice(ctx);
  // El indicador que se llama como la consulta va primero: una tabla con muchos desgloses no lo deja fuera de los seis.
  const llano = (s) => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const candidatas = [...new Set(filas.filter((f) => f.ex).slice(0, 40).flatMap(({ r }) => r[5] ?? []))].map((id) => ix.porId.get(id)).filter(Boolean);
  const curadas = [...candidatas.filter((x) => llano(x.n) === llano(q)), ...candidatas.filter((x) => llano(x.n) !== llano(q))].slice(0, 6);
  const meta = await cargarCurados(ctx);
  const PER = { M: 'mensual', Q: 'trimestral', S: 'semestral', A: 'anual', W: 'semanal', D: 'diaria' };
  const res = filas.slice(0, limite).map(({ org, r }) => {
    if (org === 'bde') {
      const [codigo, titulo, n, per, cerrado, cur, ejemplos] = r;
      return sinVacios({
        fuente: 'Banco de España', codigo, titulo, pagina: `${SITIO_WEB}${hrefTabla('bde', codigo)}`, series: n, ejemplos: ejemplos?.length ? ejemplos : null, periodicidad: PER[per] ?? null,
        cerrada: cerrado ? 'Cuadro sin datos recientes: el Banco de España ya no lo actualiza. Busca el vigente.' : null,
        en_la_web: cur?.length ? cur : null,
        como_seguir: `ver_dimensiones({ fuente: "bde", codigo: "${codigo}" }) para ver sus series y después consultar_bde({ series: ["<código de la serie>"] })`,
      });
    }
    const [codigo, titulo, grupo, per, cerrada, cur] = r;
    return sinVacios({
      fuente: org === 'ine' ? 'INE' : 'Eurostat',
      codigo,
      titulo,
      pagina: `${SITIO_WEB}${hrefTabla(org, codigo)}`,
      [org === 'ine' ? 'operacion' : 'tema']: org === 'ine' ? meta.ine_operaciones?.[grupo] ?? grupo : meta.eurostat_temas?.[grupo] ?? null,
      periodicidad: PER[per] ?? null,
      cerrada: cerrada ? 'Tabla cerrada: el INE ya no la actualiza (suele ser una base antigua). Busca la vigente.' : null,
      en_la_web: cur?.length ? cur : null,
      como_seguir: org === 'ine' ? `ver_dimensiones({ fuente: "ine", codigo: "${codigo}" }) y después consultar_ine({ tabla: "${codigo}", filtros: [...] })` : `ver_dimensiones({ fuente: "eurostat", codigo: "${codigo}" }) y después consultar_eurostat({ conjunto: "${codigo}", filtros: [...] })`,
    });
  });
  const out = {
    consulta: q, ...MODO, encontrados: filas.length,
    ...(curadas.length ? { indicadores_curados: curadas.map((x) => ({ id: x.id, nombre: x.n })), nota_curados: CURADO } : {}),
    tablas: res,
  };
  if (!filas.length) out.nota = 'Nada coincide. Prueba con menos palabras o con otras («paro» en vez de «desempleados de larga duración»); para Eurostat también sirve buscar en inglés. Antes de esto, `buscar_indicadores` busca entre los indicadores ya preparados de la web.';
  else if (!exacto) out.nota = 'Ninguna tabla tiene todas las palabras: estas son las más parecidas.';
  else if (filas.length > limite) out.nota = `Hay ${filas.length}: se muestran ${limite}. Afina la consulta o sube \`limite\`.`;
  out.aviso = 'Cada tabla tiene su página en la web (`pagina`), con las mismas cifras leídas en directo. Los títulos de Eurostat están en inglés. Las tablas del INE, de Eurostat y del Banco de España no las ha revisado la web: antes de consultarlas, mira si hay un indicador curado.';
  return out;
}

// --- INE -----------------------------------------------------------------------------------------------------

const PERIODO_INE = (d, anyo) => {
  const p = String(d.T3_Periodo ?? '');
  const semana = /^SM(\d{1,2})$/.exec(p);
  if (semana && Number(semana[1]) >= 1 && Number(semana[1]) <= 53) return `${anyo}-W${semana[1].padStart(2, '0')}`;
  if (/^M\d\d$/.test(p)) return `${anyo}-${p.slice(1)}`;
  if (/^T[1-4]$/.test(p)) return `${anyo}-Q${p[1]}`;
  if (/^S[12]$/.test(p)) return `${anyo}-S${p[1]}`;
  if (p === 'A') return String(anyo);
  return String(d.Fecha ?? '').slice(0, 10) || String(anyo);
};

async function ine(ruta, ctx, ttl) {
  try {
    const { estado, texto } = await pedir(ctx, `${TEMPUS}/${ruta}`, { ttl, quien: 'El INE' });
    const j = comoJson(texto);
    if (estado >= 500) throw new Aviso('El INE no ha respondido a tiempo (su servicio de datos da error ahora mismo). Inténtalo dentro de un momento.', { ...MODO, estado });
    if (estado !== 200 || j === null) throw new Aviso(`El INE no ha dado datos para esa consulta${texto && texto.length < 200 ? ` («${texto.trim()}»)` : ''}. Comprueba el código con \`buscar_catalogo\`.`, { ...MODO });
    if (j && !Array.isArray(j) && j.status) throw new Aviso(`El INE responde: «${j.status}». Comprueba el código y los filtros con \`ver_dimensiones\`.`, { ...MODO });
    return j;
  } catch (e) {
    if (e instanceof Grande) throw new Aviso(`La consulta devuelve demasiados datos. Añade filtros (\`filtros\`) para quedarte con lo que buscas: \`ver_dimensiones\` dice cuáles hay.`, { ...MODO, necesita_filtro: true });
    throw e;
  }
}

const filtrosIne = (filtros = []) => filtros.map((f) => {
  const m = String(f).trim().match(/^(\d+)\s*[:=]\s*(\d+)$/);
  if (!m) throw new Aviso(`El filtro «${f}» no vale: tiene que ser «variable:valor» con los números que da \`ver_dimensiones\` (por ejemplo «18:451»).`, { ...MODO });
  return `&tv=${m[1]}:${m[2]}`;
}).join('');

async function consultarIne(ctx, args) {
  if (!args.tabla === !args.serie) throw new Aviso('Pasa `tabla` (el número de la tabla del INE) o `serie` (su código, como «EPA452434»), uno de los dos.', { ...MODO });
  const n = args.ultimos ?? 12;
  const cur = await cargarCurados(ctx);
  let series, enlace, curadosIds;
  if (args.serie) {
    const cod = String(args.serie).trim().toUpperCase();
    if (!/^[A-Z]{2,}\d+$/.test(cod)) throw new Aviso(`«${args.serie}» no parece un código de serie del INE (como «EPA452434» o «IPC290750»).`, { ...MODO });
    series = [await ine(`DATOS_SERIE/${cod}?nult=${n}&tip=AM`, ctx)];
    enlace = `https://www.ine.es/consul/serie.do?s=${cod}`;
    curadosIds = cur.ine_series?.[cod];
  } else {
    const t = String(args.tabla).trim();
    if (!/^\d{1,7}$/.test(t)) throw new Aviso(`«${args.tabla}» no es un número de tabla del INE. Búscalo con \`buscar_catalogo\`.`, { ...MODO });
    series = await ine(`DATOS_TABLA/${t}?nult=${n}&tip=AM${filtrosIne(args.filtros)}`, ctx);
    enlace = `https://www.ine.es/jaxiT3/Tabla.htm?t=${t}`;
    curadosIds = cur.ine_tablas?.[t];
  }
  if (!Array.isArray(series)) series = [series];
  series = series.filter((s) => s && s.COD);
  if (!series.length) throw new Aviso('El INE no tiene datos con esos filtros. Mira los valores posibles con `ver_dimensiones`.', { ...MODO });
  const total = series.length;
  if (total > MAX_SERIES) {
    throw new Aviso(`Esa tabla tiene ${total} series con los filtros dados: son demasiadas. Añade filtros para quedarte con las que buscas (como mucho ${MAX_SERIES}).`, { ...MODO, necesita_filtro: true, como_seguir: `ver_dimensiones({ fuente: "ine", codigo: "${args.tabla}" })` });
  }
  let ultimo = '';
  const out = series.map((s) => {
    const datos = (s.Data ?? []).map((d) => ({ periodo: PERIODO_INE(d, d.Anyo), ...(/^SM\d+$/.test(d.T3_Periodo) && d.Fecha ? { fecha_referencia: String(d.Fecha).slice(0, 10) } : {}), valor: d.Valor ?? null, estado: d.T3_TipoDato && d.T3_TipoDato !== 'Definitivo' ? d.T3_TipoDato.toLowerCase() : undefined, secreto: d.Secreto || undefined }))
      .sort((a, b) => (a.periodo < b.periodo ? -1 : 1));
    const u = datos.at(-1)?.periodo ?? '';
    ultimo = masReciente(ultimo, u);
    return sinVacios({
      codigo: s.COD, nombre: String(s.Nombre ?? '').replace(/\.\s*$/, '').trim(), unidad: s.T3_Unidad?.trim() || null, escala: s.T3_Escala?.trim() || null,
      variables: (s.MetaData ?? []).map((m) => `${m.T3_Variable}: ${m.Nombre}`),
      ultimo: datos.length ? sinVacios({ periodo: u, texto_periodo: etiqueta(u), valor: datos.at(-1).valor, estado: datos.at(-1).estado }) : null,
      datos,
    });
  });
  const curadosRem = await remitir(ctx, curadosIds);
  return sinVacios({
    ...MODO, aviso: AVISO,
    ...(curadosRem ? { indicadores_curados: curadosRem, nota_curados: CURADO } : {}),
    fuente: { organismo: 'INE', ...(args.tabla ? { tabla: String(args.tabla) } : { serie: series[0].COD }), enlace, api: 'API Tempus del INE (servicios.ine.es/wstempus)' },
    ultimo_periodo: ultimo || null, antiguedad: vejez(ultimo, ctx.ahora),
    series: out,
    como_citar: `Fuente: INE${args.tabla ? `, tabla ${args.tabla}` : `, serie ${series[0].COD}`} (${enlace}). Consultado el ${new Date(ctx.ahora).toISOString().slice(0, 10)}.`,
  });
}

// --- Eurostat ------------------------------------------------------------------------------------------------

async function eurostat(conjunto, params, ctx) {
  const url = `${EUROSTAT}/${conjunto}?format=JSON&lang=EN${params}`;
  try {
    const { estado, texto } = await pedir(ctx, url, { quien: 'Eurostat' });
    const j = comoJson(texto);
    if (estado === 200 && j?.value && Array.isArray(j.id) && j.id.includes('time') && Array.isArray(j.size) && j.id.every(id => j.dimension?.[id]?.category?.index)) return j;
    const msg = j?.error?.[0]?.label ?? j?.error?.label ?? (texto.length < 300 ? texto.trim() : '');
    return { error: estado, msg };
  } catch (e) {
    if (e instanceof Grande) throw new Aviso('La consulta a Eurostat devuelve demasiados datos. Añade filtros (`filtros`) con `ver_dimensiones`.', { ...MODO, necesita_filtro: true });
    throw e;
  }
}

/** Las dimensiones de una respuesta JSON-stat, con sus categorías en orden. */
function dimensiones(j) {
  return j.id.map((id, k) => {
    const d = j.dimension[id];
    const idx = d.category.index;
    const codigos = Array.isArray(idx) ? idx : Object.keys(idx).sort((a, b) => idx[a] - idx[b]);
    return { id, nombre: d.label ?? id, tamano: j.size[k], codigos, etiquetas: d.category.label ?? {} };
  });
}

const PERIODO_EUROSTAT = (t) => {
  let m;
  if ((m = t.match(/^(\d{4})-?Q([1-4])$/))) return `${m[1]}-Q${m[2]}`;
  if ((m = t.match(/^(\d{4})-?S([12])$/))) return `${m[1]}-S${m[2]}`;
  if ((m = t.match(/^(\d{4})-?M?(\d{2})$/))) return `${m[1]}-${m[2]}`;
  return t;
};

const filtrosEurostat = (filtros = []) => filtros.map((f) => {
  const m = String(f).trim().match(/^([A-Za-z0-9_]+)\s*=\s*([A-Za-z0-9_.\-]+)$/);
  if (!m) throw new Aviso(`El filtro «${f}» no vale: tiene que ser «dimensión=código», como «unit=PC_ACT» o «sex=T». \`ver_dimensiones\` da los posibles.`, { ...MODO });
  return [m[1].toLowerCase(), m[2]];
});

// JSON-stat omite los códigos sin observaciones, incluso si son válidos. Solo la
// restricción de contenido de la tabla permite descartar un código con certeza.
async function filtrosInvalidos(ctx, conjunto, faltan) {
  const url = `https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/contentconstraint/ESTAT/${conjunto.toUpperCase()}/latest`;
  const { estado, texto } = await pedir(ctx, url, { quien: 'Eurostat', ttl: 86400, accept: 'application/xml' });
  if (estado !== 200) return null;
  const regiones = [...texto.matchAll(/<s:CubeRegion include="true">([\s\S]*?)<\/s:CubeRegion>/g)];
  if (regiones.length !== 1 || (texto.match(/<s:CubeRegion\b/g) ?? []).length !== 1) return null; // No inferir un catálogo de una unión o una exclusión.
  const categorias = new Map();
  for (const [, dimension, bloque] of regiones[0][1].matchAll(/<c:KeyValue id="([^"]+)">([\s\S]*?)<\/c:KeyValue>/g)) {
    const valores = [...bloque.matchAll(/<c:Value>([^<]+)<\/c:Value>/g)].map(m => m[1]);
    if (valores.length) categorias.set(dimension, new Set(valores));
  }
  if (faltan.some(([d]) => !categorias.has(d))) return null;
  return faltan.filter(([d, v]) => !categorias.get(d).has(v)).map(([d, v]) => `${d}=${v}`);
}

// Eurostat abre el periodo nuevo en cuanto un país lo publica: para los demás llega vacío durante días. Se piden unos
// periodos de más y se devuelven los `ultimos` que traen algún dato de lo pedido.
const MARGEN_PERIODOS = 3;

async function consultarEurostat(ctx, args) {
  const conjunto = String(args.conjunto).trim().toLowerCase();
  if (!/^[a-z0-9_]{3,40}$/.test(conjunto)) throw new Aviso(`«${args.conjunto}» no parece un código de Eurostat (como «une_rt_m»). Búscalo con \`buscar_catalogo\`.`, { ...MODO });
  const f = filtrosEurostat(args.filtros);
  const paises = (args.paises?.length ? args.paises : f.some(([d]) => d === 'geo') ? [] : ['ES', 'EU27_2020']).map((p) => String(p).trim().toUpperCase());
  for (const p of paises) if (!/^[A-Z0-9_]{2,12}$/.test(p)) throw new Aviso(`«${p}» no es un código de país o región de Eurostat (ES, EU27_2020, ES30...).`, { ...MODO });
  const n = args.ultimos ?? 12;
  const params = [...f, ...paises.map((p) => ['geo', p])].map(([k, v]) => `&${k}=${encodeURIComponent(v)}`).join('') + `&lastTimePeriod=${n + MARGEN_PERIODOS}`;
  let j;
  try { j = await eurostat(conjunto, params, ctx); }
  catch (e) {
    if (e instanceof Aviso && !e.extra.necesita_filtro) e.extra = { ...e.extra, resultado: 'fallo_fuente' };
    throw e;
  }
  if (j.error) {
    throw new Aviso(`Eurostat no da datos para esa consulta${j.msg ? ` («${j.msg}»)` : ''}. Comprueba el código del conjunto y los filtros con \`ver_dimensiones\`.`, { ...MODO, estado: j.error, resultado: j.error === 400 ? 'consulta_invalida' : j.error === 404 ? 'conjunto_no_disponible' : 'fallo_fuente' });
  }
  const dims = dimensiones(j);
  const desconocidas = f.filter(([d]) => !j.id.includes(d)).map(([d, v]) => `${d}=${v}`);
  if (desconocidas.length) throw new Aviso('El conjunto no contiene las dimensiones solicitadas.', {
    ...MODO, resultado: 'filtro_invalido', filtros_invalidos: desconocidas,
  });
  const tiempo = dims.find((d) => d.id === 'time');
  const otras = dims.filter((d) => d.id !== 'time');
  const nSeries = otras.reduce((a, d) => a * d.tamano, 1);
  const pedidas = new Set([...f.map(([d]) => d), ...(paises.length ? ['geo'] : [])]);
  if (nSeries > MAX_SERIES) {
    throw new Aviso(`Con esos filtros salen ${nSeries} series: son demasiadas (como mucho ${MAX_SERIES}). Fija un valor en las dimensiones que tienen varios.`, {
      ...MODO, necesita_filtro: true,
      dimensiones_con_varios_valores: otras.filter((d) => d.tamano > 1 && !pedidas.has(d.id)).map((d) => ({ dimension: d.id, nombre: d.nombre, valores: d.tamano, ejemplos: d.codigos.slice(0, 8).map((c) => `${d.id}=${c} (${d.etiquetas[c] ?? c})`) })),
    });
  }
  // El índice de cada valor recorre las dimensiones en orden, la última la más rápida.
  const pasos = [];
  let p = 1;
  for (let k = dims.length - 1; k >= 0; k -= 1) { pasos[k] = p; p *= dims[k].tamano; }
  const series = new Map();
  const vals = j.value ?? {};
  const est = j.status ?? {};
  const tk = dims.indexOf(tiempo);
  for (const [clave, v] of Object.entries(vals)) {
    if (v == null) continue;
    const i = Number(clave);
    const coord = dims.map((d, k) => Math.floor(i / pasos[k]) % d.tamano);
    const id = otras.map((d) => d.codigos[coord[dims.indexOf(d)]]).join('.');
    if (!series.has(id)) series.set(id, { coord, datos: [] });
    const t = tiempo.codigos[coord[tk]];
    series.get(id).datos.push({ periodo: PERIODO_EUROSTAT(t), valor: v, ...(est[clave] ? { marca: est[clave] } : {}) });
  }
  const conDato = [...new Set([...series.values()].flatMap((s) => s.datos.map((d) => d.periodo)))].sort();
  const desde = conDato.at(-n) ?? '';
  let ultimo = '';
  const out = [...series.entries()].map(([id, s]) => {
    s.datos = s.datos.filter((d) => d.periodo >= desde).sort((a, b) => (a.periodo < b.periodo ? -1 : 1));
    const u = s.datos.at(-1)?.periodo ?? '';
    ultimo = masReciente(ultimo, u);
    return {
      clave: id,
      dimensiones: Object.fromEntries(otras.map((d) => { const c = d.codigos[s.coord[dims.indexOf(d)]]; return [d.id, `${c} (${d.etiquetas[c] ?? c})`]; })),
      ultimo: s.datos.length ? { ...s.datos.at(-1), texto_periodo: etiqueta(u) } : null,
      datos: s.datos,
    };
  });
  const faltan = [...f, ...paises.map(p => ['geo', p])].filter(([d, v]) => {
    const k = dims.findIndex(dim => dim.id === d);
    return k >= 0 && ![...series.values()].some(s => dims[k].codigos[s.coord[k]] === v);
  });
  const ausentes = faltan.filter(([d, v]) => !dims.find(dim => dim.id === d).codigos.includes(v));
  let invalidos = [];
  if (ausentes.length) {
    try { invalidos = await filtrosInvalidos(ctx, conjunto, ausentes); }
    catch (e) { if (!(e instanceof Aviso || e instanceof Grande)) throw e; invalidos = null; }
  }
  if (!out.length && invalidos?.length) throw new Aviso(`Eurostat: filtros no admitidos en ${conjunto}: ${invalidos.join(', ')}. Consulta ver_dimensiones.`, {
    ...MODO, resultado: 'filtro_invalido', filtros_invalidos: invalidos,
  });
  const resultado = out.length ? (faltan.length || out.length < nSeries ? 'parcial' : 'completo') : (invalidos === null ? 'filtros_sin_verificar' : 'sin_observaciones');
  const cur = await cargarCurados(ctx);
  const curadosRem = await remitir(ctx, cur.eurostat?.[conjunto]);
  return sinVacios({
    ...MODO, aviso: AVISO, resultado,
    filtros_sin_observaciones: faltan.map(([d, v]) => `${d}=${v}`),
    filtros_invalidos: invalidos,
    ...(invalidos === null ? { aviso_filtros: 'No se pudieron verificar los códigos ausentes en el catálogo de la tabla.' } : {}),
    ...(curadosRem ? { indicadores_curados: curadosRem, nota_curados: CURADO } : {}),
    fuente: { organismo: 'Eurostat', conjunto, titulo: j.label ?? null, actualizado: j.updated ?? null, enlace: `https://ec.europa.eu/eurostat/databrowser/view/${conjunto}/default/table?lang=en`, api: 'API de difusión de Eurostat (JSON-stat)' },
    marcas: marcasUsadas(est),
    ultimo_periodo: ultimo || null, antiguedad: vejez(ultimo, ctx.ahora),
    series: out,
    nota: out.length ? 'Las etiquetas de Eurostat solo están en inglés.' : 'Eurostat devuelve cero observaciones con esos países, filtros y periodos. Consulta `ver_dimensiones` para comprobar los códigos disponibles.',
    como_citar: `Fuente: Eurostat, ${conjunto} (https://ec.europa.eu/eurostat/databrowser/view/${conjunto}/default/table). Consultado el ${new Date(ctx.ahora).toISOString().slice(0, 10)}.`,
  });
}

const MARCAS = { p: 'provisional', e: 'estimado', b: 'ruptura de serie', u: 'poco fiable', c: 'confidencial', d: 'definición distinta', f: 'previsión', s: 'estimación de Eurostat', n: 'no significativo', z: 'no aplicable' };
/** Qué quiere decir cada marca que aparece en los datos («p»: provisional). */
const marcasUsadas = (est) => { const u = [...new Set(Object.values(est).join('').split(''))].filter((c) => /[a-z]/.test(c)); return u.length ? Object.fromEntries(u.map((c) => [c, MARCAS[c] ?? c])) : null; };

// --- Banco de España -------------------------------------------------------------------------------------------

/** Las primeras líneas del CSV de un cuadro (los códigos, las descripciones y las unidades de sus series), sin bajar los datos. */
async function cabeceraBde(cuadro, ctx) {
  let r;
  try {
    r = await fuente(ctx, `${BDE_CSV}/${cuadro}.csv`, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(ESPERA), cf: { cacheTtl: 86400, cacheEverything: true } });
  } catch {
    throw new Aviso('El Banco de España no ha respondido a tiempo. Inténtalo dentro de un momento.', { ...MODO });
  }
  if (r.status !== 200 || !r.body) throw new Aviso(`El Banco de España no tiene el cuadro «${cuadro}». Búscalo con \`buscar_catalogo\` (fuente «bde»).`, { ...MODO });
  const lector = r.body.getReader();
  let texto = '';
  let total = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    total += value.byteLength;
    try { consumir(ctx, value.byteLength); if (total > MAX_BYTES) throw new Grande(); }
    catch (e) { await lector.cancel(); throw e; }
    // El CSV va en latin-1: cada byte es un carácter.
    for (let i = 0; i < value.length; i += 8192) texto += String.fromCharCode(...value.subarray(i, i + 8192));
    if ((texto.match(/\n/g)?.length ?? 0) >= 7) { await lector.cancel(); break; }
  }
  const filas = texto.split(/\r?\n/).slice(0, 7).map(csvFila);
  const fila = (ini) => filas.find((f) => norm(f[0] ?? '').startsWith(ini)) ?? [];
  const cods = fila('codigo de la serie');
  const descs = fila('descripcion de la serie');
  const unis = fila('descripcion de las unidades');
  const frecs = fila('frecuencia');
  return cods.slice(1).map((c, i) => {
    const codigo = c.trim();
    const unidad = (unis[i + 1] ?? '').trim() || null;
    // El cuadro 4.3 (a0403.pdf, columna 12) y listaSeries definen esta ratio en porcentaje.
    // El CSV dice «Euros». Las demás columnas conservan la unidad y escala del propio cuadro.
    return {
      codigo, nombre: (descs[i + 1] ?? '').trim(),
      unidad: codigo === 'D_BEEA2020' && norm(unidad ?? '') === 'euros' ? 'Porcentaje' : unidad,
      frecuencia: (frecs[i + 1] ?? '').trim().toLowerCase() || null,
    };
  }).filter((x) => x.codigo);
}

/** Una línea de CSV con campos entre comillas. */
export function csvFila(l) {
  const out = [];
  let cur = '';
  let dentro = false;
  for (let i = 0; i < l.length; i++) {
    const ch = l[i];
    if (dentro) {
      if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') dentro = false; else cur += ch;
    } else if (ch === '"') dentro = true;
    else if (ch === ',') { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur);
  return out;
}

/** «2026-09-01T08:15:00Z» de una serie mensual es «2026-09»; trimestral, «2026-Q3»; anual, «2026». */
function periodoBde(fecha, frec) {
  const d = new Date(Date.parse(fecha) + 12 * 3600e3).toISOString().slice(0, 10);
  if (frec === 'M') return d.slice(0, 7);
  if (frec === 'Q') return `${d.slice(0, 4)}-Q${Math.ceil(Number(d.slice(5, 7)) / 3)}`;
  if (frec === 'S') return `${d.slice(0, 4)}-S${Number(d.slice(5, 7)) > 6 ? 2 : 1}`;
  if (frec === 'A') return d.slice(0, 4);
  return d;
}

async function bdeSeries(codigos, rango, ctx) {
  const url = `${BDE_API}&series=${codigos.map(encodeURIComponent).join(',')}${rango ? `&rango=${rango}` : ''}`;
  try {
    const { estado, texto } = await pedir(ctx, url, { quien: 'El Banco de España' });
    const j = comoJson(texto);
    if (estado === 200 && Array.isArray(j)) return j;
    const msg = j?.errMsgDebug ?? j?.errMsgUsr ?? '';
    throw new Aviso(`El Banco de España no da datos para esa consulta${msg ? ` («${msg}»)` : ''}. Comprueba los códigos con \`ver_dimensiones\` (fuente «bde»).`, { ...MODO });
  } catch (e) {
    if (e instanceof Grande) throw new Aviso('La consulta devuelve demasiados datos: pide menos series o menos periodos.', { ...MODO });
    throw e;
  }
}

async function consultarBde(ctx, args) {
  const codigos = [...new Set((args.series ?? []).map((c) => String(c).trim()).filter(Boolean))];
  if (!codigos.length) throw new Aviso('Pasa en `series` el código de una o varias series del Banco de España (como «D_BEEA2020»). Los da `ver_dimensiones` con el cuadro de `buscar_catalogo`.', { ...MODO });
  if (codigos.length > MAX_SERIES_BDE) throw new Aviso(`Como mucho ${MAX_SERIES_BDE} series a la vez.`, { ...MODO });
  const malo = codigos.find((c) => !/^[A-Za-z0-9_.#%$-]{3,90}$/.test(c));
  if (malo) throw new Aviso(`«${malo}» no parece un código de serie del Banco de España (como «D_BEEA2020» o «DN_1TI2T0135»).`, { ...MODO });
  const n = args.ultimos ?? 12;
  let lista = await bdeSeries(codigos, null, ctx);
  // Sin rango, la API da 30 meses de las mensuales y trimestrales, 5 años de las anuales y 3 meses de las diarias: si se
  // piden más periodos, esas series se vuelven a pedir con un rango mayor.
  const faltan = lista.filter((s) => (s.valores?.length ?? 0) < n && s.fechaInicio && s.fechas?.length && Date.parse(s.fechaInicio) < Date.parse(s.fechas.at(-1)));
  if (faltan.length) {
    const otras = await Promise.all(faltan.map((s) => bdeSeries([s.serie], s.codFrecuencia === 'D' ? '12M' : 'MAX', ctx).then((x) => x[0]).catch(() => s)));
    lista = lista.map((s) => otras.find((o) => o?.serie === s.serie) ?? s);
  }
  const cur = await cargarCurados(ctx);
  let ultimo = '';
  const series = lista.map((s) => {
    const datos = (s.fechas ?? []).map((f, i) => ({ periodo: periodoBde(f, s.codFrecuencia), valor: s.valores?.[i] ?? null }))
      .filter((d) => d.valor !== null).sort((a, b) => (a.periodo < b.periodo ? -1 : 1)).slice(-n);
    const u = datos.at(-1)?.periodo ?? '';
    ultimo = masReciente(ultimo, u);
    const info = Object.fromEntries((s.informacion ?? []).map((x) => [x.titulo, x.descripcion]));
    return sinVacios({
      codigo: s.serie, nombre: s.descripcionCorta || s.descripcion, descripcion: info['Descripción'] ?? s.descripcion ?? null,
      unidad: info.Unidades ?? s.simbolo ?? null, frecuencia: { D: 'diaria', M: 'mensual', Q: 'trimestral', S: 'semestral', A: 'anual' }[s.codFrecuencia] ?? null,
      desde: s.fechaInicio ? periodoBde(s.fechaInicio, s.codFrecuencia) : null,
      ultimo: datos.length ? { periodo: u, texto_periodo: etiqueta(u), valor: datos.at(-1).valor } : null,
      datos,
    });
  });
  const curadosRem = await remitir(ctx, [...new Set(codigos.flatMap((c) => cur.bde_series?.[c] ?? []))]);
  return sinVacios({
    ...MODO, aviso: AVISO,
    ...(curadosRem ? { indicadores_curados: curadosRem, nota_curados: CURADO } : {}),
    fuente: { organismo: 'Banco de España', series: codigos, api: 'API de series temporales del Banco de España (app.bde.es/bierest)', enlace: 'https://www.bde.es/webbe/es/estadisticas/recursos/api-estadisticas-bde.html' },
    ultimo_periodo: ultimo || null, antiguedad: vejez(ultimo, ctx.ahora),
    series,
    como_citar: `Fuente: Banco de España, serie${codigos.length > 1 ? 's' : ''} ${codigos.join(', ')}. Consultado el ${new Date(ctx.ahora).toISOString().slice(0, 10)}.`,
  });
}

// --- AEMPS: problemas de suministro de medicamentos ------------------------------------------------------------

/** Día (en España) de una fecha de CIMA en milisegundos. */
const diaCima = (ms) => (Number.isFinite(ms) ? new Date(ms + 12 * 3600e3).toISOString().slice(0, 10) : null);

async function cima(ruta, ctx) {
  const { estado, texto } = await pedir(ctx, `${CIMA}/${ruta}`, { ttl: 3600, quien: 'La AEMPS' });
  const j = comoJson(texto);
  if (estado !== 200 || !j) throw new Aviso('La AEMPS no ha dado datos ahora mismo. Inténtalo dentro de un momento.', { ...MODO });
  return j;
}

async function problemasSuministro(ctx, args) {
  const q = (args.medicamento ?? '').trim();
  const hoy = new Date(ctx.ahora).toISOString().slice(0, 10);
  const base = { ...MODO, fuente: { organismo: 'Agencia Española de Medicamentos y Productos Sanitarios (AEMPS)', api: 'CIMA, centro de información de medicamentos (cima.aemps.es)', enlace: AEMPS_SUMINISTRO } };
  if (!q) {
    const j = await cima('psuministro?pagina=1&tamanioPagina=1', ctx);
    return sinVacios({
      ...base, consultado_el: hoy, avisos_vigentes: j.totalFilas ?? null,
      nota: 'Número de avisos de problemas de suministro vigentes en CIMA hoy (cada aviso es una presentación concreta: dosis y envase; una misma presentación puede tener más de un aviso). Pasa `medicamento` para ver los de un medicamento.',
      como_citar: `Fuente: AEMPS, CIMA (problemas de suministro), consultado el ${hoy}.`,
    });
  }
  if (q.length < 3) throw new Aviso('Escribe al menos tres letras del nombre del medicamento («ibuprofeno», «Ozempic»).', { ...MODO });
  const filas = [];
  let totalOrigen = null;
  let paginas = 0;
  let procesados = 0;
  let incompleto = false;
  for (let pagina = 1; pagina <= 3; pagina++) {
    const j = await cima(`psuministro?nombre=${encodeURIComponent(q)}&pagina=${pagina}&tamanioPagina=100`, ctx);
    paginas++;
    if (j.totalFilas != null && Number.isFinite(Number(j.totalFilas))) totalOrigen = Number(j.totalFilas);
    const parte = j.resultados ?? [];
    procesados += parte.length;
    filas.push(...parte.filter((r) => r.activo !== false));
    incompleto = totalOrigen === null ? parte.length === 100 : procesados < totalOrigen;
    if (!incompleto || !parte.length) break;
  }
  const vistos = new Set();
  const lista = [];
  for (const r of filas) {
    const k = `${r.cn}|${r.fini}`;
    if (vistos.has(k)) continue;
    vistos.add(k);
    lista.push(sinVacios({ presentacion: r.nombre, codigo_nacional: r.cn, desde: diaCima(r.fini), hasta_prevision: diaCima(r.ffin), observaciones: r.observ || null }));
  }
  lista.sort((a, b) => (a.desde < b.desde ? 1 : -1));
  return sinVacios({
    ...base, consulta: q, consultado_el: hoy, encontrados: lista.length, problemas: lista.slice(0, 40),
    alcance: { total_registros_origen: totalOrigen, registros_procesados: procesados, paginas, max_paginas: 3, encontrados_en_paginas_leidas: lista.length, paginas_pendientes: incompleto, truncado: incompleto || lista.length > 40 },
    nota: lista.length
      ? `${incompleto ? 'La búsqueda tiene más páginas: los resultados y su orden son parciales. ' : ''}${lista.length > 40 ? `En las páginas leídas hay ${lista.length}: se muestran los 40 más recientes de ese subconjunto. ` : ''}Son las presentaciones con un problema de suministro vigente según la AEMPS; «hasta_prevision» es la fecha en que la AEMPS prevé que se resuelva, no una fecha segura. Las «observaciones» dicen si hay alternativas.`
      : incompleto ? 'No se encontraron avisos vigentes en las páginas leídas; quedan páginas sin consultar. Acota el nombre del medicamento.' : `La AEMPS no tiene ahora ningún problema de suministro vigente de un medicamento cuyo nombre contenga «${q}». Busca por el nombre comercial o por el del principio activo tal como aparece en el envase.`,
    como_citar: `Fuente: AEMPS, CIMA (problemas de suministro), consultado el ${hoy}.`,
  });
}

// --- Conjuntos de datos de los portales (datos.gob.es y data.europa.eu) -------------------------------------------

const DATA_EUROPA = 'https://data.europa.eu/api/hub/search/search';
const lengua = (x) => (x && typeof x === 'object' ? x.es ?? x.en ?? Object.values(x)[0] ?? null : x ?? null);
const corto = (s, n) => (s && s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const urlDeCatalogo = (urls) => urls.find((url) => {
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) return false;
  try { return Boolean(new URL(url).hostname); } catch { return false; }
}) ?? null;

async function buscarDatasets(ctx, args) {
  const q = args.consulta.trim();
  const ambito = args.ambito ?? 'espana';
  const lim = Math.min(args.limite ?? 10, 20);
  const hoy = new Date(ctx.ahora);
  const params = new URLSearchParams({ q, filter: 'dataset', limit: String(lim) });
  if (ambito === 'espana') params.set('facets', JSON.stringify({ country: ['es'] }));
  const url = `${DATA_EUROPA}?${params}`;
  let r;
  try {
    r = await pedir(ctx, url, { ttl: 0, quien: 'El portal europeo de datos' });
  } catch (e) {
    if (e instanceof Grande) throw new Aviso('La respuesta del portal europeo de datos es demasiado grande: pide menos resultados.', { ...MODO });
    throw e;
  }
  const j = comoJson(r.texto)?.result;
  if (r.estado !== 200 || !j) throw new Aviso('El portal europeo de datos no ha respondido bien ahora mismo. Inténtalo dentro de un momento.', { ...MODO, url });
  // Las fichas las escribe cada editor: una con órdenes para el asistente se retira sola.
  const conjuntos = (j.results ?? []).map((d) => {
    const mod = (d.modified ?? d.issued ?? '').slice(0, 10) || null;
    const dias = mod ? Math.floor((hoy - Date.parse(mod)) / 864e5) : null;
    const distribuciones = d.distributions ?? [];
    const formatos = [...new Set(distribuciones.map((x) => x.format?.id ?? x.format?.label).filter(Boolean))].slice(0, 8);
    const descarga = urlDeCatalogo(distribuciones.flatMap((x) => lista(x.download_url)));
    const acceso = urlDeCatalogo(distribuciones.flatMap((x) => lista(x.access_url)));
    const ficha = urlDeCatalogo(lista(d.landing_page));
    const enlace = d.id ? `https://data.europa.eu/data/datasets/${encodeURIComponent(d.id)}?locale=es` : null;
    return sinVacios({
      titulo: lengua(d.title), descripcion: corto(lengua(d.description), 300),
      organismo: d.publisher?.name ?? null, catalogo: lengua(d.catalog?.title) ?? d.catalog?.id ?? null, pais: d.country?.label ?? null,
      modificado: mod, ...(dias != null && dias > 400 ? { antiguedad: `sin cambios desde hace ${Math.floor(dias / 365)} año${dias >= 730 ? 's' : ''}: puede no estar al día` } : {}),
      formatos: formatos.length ? formatos : null, alto_valor: d.is_hvd ? 'conjunto de alto valor según la Comisión Europea' : null,
      enlace, enlace_original: ficha ?? enlace ?? acceso ?? descarga,
      enlace_acceso: acceso ?? descarga ?? ficha ?? enlace, enlace_descarga: descarga,
    });
  }).filter((x) => !terceroSospechoso(x));
  const fechaHttp = Date.parse(r.cabeceras.get('date') ?? '');
  const edadHttp = r.cabeceras.get('age');
  return sinVacios({
    ...MODO, consulta: q, ambito: ambito === 'espana' ? 'España (datos.gob.es y los portales de España recogidos en data.europa.eu)' : 'Toda Europa (data.europa.eu)',
    encontrados: Number.isSafeInteger(j.count) && j.count >= 0 ? j.count : null, mostrados: conjuntos.length, conjuntos, texto_de_terceros: AVISO_TERCEROS,
    nota: conjuntos.length
      ? 'El catálogo ordena los conjuntos por parecido con la consulta. `enlace_original` lleva a la ficha del editor o, si este no la declara, a la ficha del catálogo en `enlace`. `enlace_acceso` lleva al servicio o a la ficha de acceso. `enlace_descarga` es la dirección de descarga declarada por el editor, que puede exigir autorización.'
      : `No hay ningún conjunto que encaje con «${q}». Prueba con otras palabras o con \`ambito: "europa"\`.`,
    fuente: sinVacios({ organismo: 'Oficina de Publicaciones de la Unión Europea, portal data.europa.eu (recoge el catálogo de datos.gob.es)', api: DATA_EUROPA, consulta: url,
      fecha_respuesta_http: Number.isFinite(fechaHttp) ? new Date(fechaHttp).toISOString() : null,
      edad_cache_http_segundos: edadHttp !== null && /^\d+$/.test(edadHttp) ? Number(edadHttp) : null,
    }),
    sobre_el_recuento: 'El total corresponde a la respuesta recibida del portal europeo. El portal puede servir copias de horas distintas. Los campos HTTP de la fuente, cuando están disponibles, describen esa respuesta.',
    consultado_el: hoy.toISOString().slice(0, 10),
  });
}

// --- En directo: BOE de hoy, avisos de AEMET, terremotos del IGN y precio mayorista de la luz ---------------------

const BOE_SUMARIO = 'https://www.boe.es/datosabiertos/api/boe/sumario';
const AEMET_AVISOS = 'https://www.aemet.es/documentos_d/eltiempo/prediccion/avisos/rss/CAP_AFAE_wah_RSS.xml';
const IGN_TERREMOTOS = 'https://www.ign.es/ign/RssTools/sismologia.xml';
const OMIE = 'https://www.omie.es/es/file-download?parents=marginalpdbc&filename=marginalpdbc_';
const OMIE_INDICE = 'https://www.omie.es/es/file-access-list?parents%5B0%5D=/&parents%5B1%5D=Mercado%20Diario&parents%5B2%5D=1.%20Precios&dir=Precios%20horarios%20del%20mercado%20diario%20en%20Espa%C3%B1a&realdir=marginalpdbc';
const REE_PRECIOS = 'https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real';
const diaMadrid = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));
const relojMadrid = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', hourCycle: 'h23' });
const horaMadrid = (ms) => Number(relojMadrid.format(ms));
const masDias = (dia, n) => new Date(Date.parse(`${dia}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const HORA = 3600e3;
function medianocheMadrid(dia) {
  const utc = Date.parse(`${dia}T00:00:00Z`);
  return utc - horaMadrid(utc) * HORA;
}
const horasDelDia = (dia) => (medianocheMadrid(masDias(dia, 1)) - medianocheMadrid(dia)) / HORA;
const deXml = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&').trim();
const etiquetaXml = (item, tag) => { const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)); return m ? deXml(m[1]) : null; };
const itemsRss = (xml) => [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
const casa = (texto, ws) => { const t = ` ${terminos(texto).join(' ')}`; return ws.every((w) => t.includes(` ${w}`)); };
const lista = (x) => (Array.isArray(x) ? x : x ? [x] : []);

async function boeDelDia(ctx, args, dia) {
  const fecha = args.fecha ?? dia;
  const url = `${BOE_SUMARIO}/${fecha.replace(/-/g, '')}`;
  const { estado, texto } = await pedir(ctx, url, { ttl: 900, quien: 'El BOE' });
  if (estado === 404) throw new Aviso(`No hay BOE del ${fecha} (el BOE no sale los domingos, o todavía no ha salido el de ese día: se publica hacia las 7:30).`, { ...MODO });
  const j = comoJson(texto);
  const diarios = j?.data?.sumario?.diario;
  if (estado !== 200 || !diarios) throw new Aviso('El BOE no ha dado el sumario ahora mismo. Inténtalo dentro de un momento.', { ...MODO, url });
  const todos = [];
  for (const d of lista(diarios)) for (const sec of lista(d.seccion)) for (const dep of lista(sec.departamento)) {
    // El JSON del BOE envuelve en «texto» los items de algunos departamentos sin epígrafe.
    for (const contenido of [dep, ...lista(dep.texto)]) {
      const grupos = [{ item: contenido.item }, ...lista(contenido.epigrafe)];
      for (const grupo of grupos) for (const it of lista(grupo.item)) {
        todos.push(sinVacios({ seccion: sec.nombre, departamento: dep.nombre, epigrafe: grupo.nombre, titulo: it.titulo, identificador: it.identificador, enlace: it.url_html ?? it.url_pdf?.texto ?? null }));
      }
    }
  }
  const ws = terminos(args.consulta ?? '');
  const elegidos = ws.length ? todos.filter((x) => casa(`${x.titulo} ${x.departamento} ${x.epigrafe ?? ''} ${x.seccion}`, ws)) : todos.filter((x) => /^I\./.test(x.seccion));
  const lim = Math.min(args.limite ?? 25, 60);
  const porSeccion = Object.entries(todos.reduce((a, x) => ({ ...a, [x.seccion]: (a[x.seccion] ?? 0) + 1 }), {})).map(([seccion, disposiciones]) => ({ seccion, disposiciones }));
  return sinVacios({
    ...MODO, tipo: 'boe_de_hoy', fecha, total_disposiciones: todos.length, por_seccion: porSeccion,
    ...(ws.length ? { consulta: args.consulta, encontradas: elegidos.length } : { mostradas: 'las de la sección I (disposiciones generales: leyes, reales decretos, órdenes)' }),
    disposiciones: elegidos.slice(0, lim),
    nota: ws.length && !elegidos.length ? `Ninguna disposición del BOE del ${fecha} contiene «${args.consulta}». Prueba con otra palabra o sin \`consulta\`.` : 'Con `consulta` se busca en los títulos, departamentos y secciones de todo el sumario («oposiciones», «Hacienda», «subvenciones»). La sección II.B son oposiciones y concursos; la III, otras disposiciones; la V, anuncios.',
    fuente: { organismo: 'Agencia Estatal Boletín Oficial del Estado', api: 'API de datos abiertos del BOE (sumario)', enlace: `https://www.boe.es/boe/dias/${fecha.replace(/-/g, '/')}/` },
    como_citar: `BOE del ${fecha}. Fuente: Boletín Oficial del Estado (https://www.boe.es/boe/dias/${fecha.replace(/-/g, '/')}/).`,
  });
}

async function avisosAemet(ctx, args, dia) {
  const { estado, texto } = await pedir(ctx, AEMET_AVISOS, { ttl: 600, quien: 'AEMET' });
  if (estado !== 200 || !texto.includes('<rss')) throw new Aviso('AEMET no ha dado los avisos ahora mismo. Inténtalo dentro de un momento.', { ...MODO });
  const todos = itemsRss(texto).map((it) => {
    const t = etiquetaXml(it, 'title') ?? '';
    const m = t.match(/^Aviso\. Nivel (\w+)\. ([^.]+)\. (.+)$/);
    return sinVacios({ nivel: m?.[1] ?? null, fenomeno: m?.[2] ?? null, zona: m?.[3] ?? t, detalle: etiquetaXml(it, 'description'), enlace: etiquetaXml(it, 'link') });
  });
  const ws = terminos(args.consulta ?? '');
  const elegidos = ws.length ? todos.filter((x) => casa(`${x.zona} ${x.fenomeno ?? ''} ${x.nivel ?? ''}`, ws)) : todos;
  const orden = { rojo: 0, naranja: 1, amarillo: 2 };
  elegidos.sort((a, b) => (orden[a.nivel] ?? 3) - (orden[b.nivel] ?? 3));
  const porNivel = Object.fromEntries(['rojo', 'naranja', 'amarillo'].map((n) => [n, todos.filter((x) => x.nivel === n).length]));
  return sinVacios({
    ...MODO, tipo: 'avisos_meteorologicos', consultado_el: dia, avisos_en_vigor_o_previstos: todos.length, por_nivel: porNivel,
    ...(ws.length ? { consulta: args.consulta, encontrados: elegidos.length } : {}),
    avisos: elegidos.slice(0, Math.min(args.limite ?? 30, 60)),
    nota: elegidos.length ? 'Avisos del Plan Meteoalerta de AEMET en vigor o previstos para los próximos días, por zona de aviso (cada provincia tiene varias). El detalle dice el fenómeno, el nivel y desde y hasta cuándo. Con `consulta` se filtra por provincia, zona o fenómeno («Valencia», «nieve», «rojo»).' : `AEMET no tiene ahora ningún aviso${ws.length ? ` que encaje con «${args.consulta}»` : ''}.`,
    fuente: { organismo: 'Agencia Estatal de Meteorología (AEMET)', api: 'RSS de avisos de fenómenos meteorológicos adversos (CAP)', enlace: 'https://www.aemet.es/es/eltiempo/prediccion/avisos' },
    como_citar: `Avisos meteorológicos consultados el ${dia}. Fuente: AEMET (https://www.aemet.es/es/eltiempo/prediccion/avisos).`,
  });
}

async function terremotosIgn(ctx, args, dia) {
  const { estado, texto } = await pedir(ctx, IGN_TERREMOTOS, { ttl: 300, quien: 'El IGN' });
  if (estado !== 200 || !texto.includes('<rss')) throw new Aviso('El IGN no ha dado los terremotos ahora mismo. Inténtalo dentro de un momento.', { ...MODO });
  const todos = itemsRss(texto).map((it) => {
    const d = etiquetaXml(it, 'description') ?? '';
    const m = d.match(/magnitud ([\d.]+) en (.+?) en la fecha (\d{2})\/(\d{2})\/(\d{4}) (\d{1,2}:\d{2}:\d{2})/);
    return sinVacios({
      fecha_hora: m ? `${m[5]}-${m[4]}-${m[3]} ${m[6].padStart(8, '0')}` : null, magnitud: m ? Number(m[1]) : null, zona: m?.[2] ?? null,
      latitud: Number(etiquetaXml(it, 'geo:lat')) || null, longitud: Number(etiquetaXml(it, 'geo:long')) || null, enlace: etiquetaXml(it, 'link'),
    });
  }).filter((x) => x.magnitud != null);
  const ws = terminos(args.consulta ?? '');
  const elegidos = ws.length ? todos.filter((x) => casa(x.zona ?? '', ws)) : todos;
  const mayor = todos.reduce((a, x) => (!a || x.magnitud > a.magnitud ? x : a), null);
  return sinVacios({
    ...MODO, tipo: 'terremotos', consultado_el: dia, zona_horaria: 'UTC', terremotos_en_la_lista: todos.length, el_mayor: mayor,
    ...(ws.length ? { consulta: args.consulta, encontrados: elegidos.length } : {}),
    terremotos: elegidos.slice(0, Math.min(args.limite ?? 25, 60)),
    nota: 'El IGN publica en su canal los últimos terremotos sentidos o de magnitud destacable de España, Portugal, el norte de Marruecos y el Atlántico cercano. `fecha_hora` es la hora de origen en UTC. Con `consulta` se filtra por zona («Granada», «Alborán»). Todos los de magnitud 2 o más de los últimos 30 días, cuántos hay cada año y el mayor de cada uno: `datos_a_fondo` con `tema: "terremotos"`.',
    fuente: { organismo: 'Instituto Geográfico Nacional (IGN)', api: 'GeoRSS de sismología', enlace: 'https://www.ign.es/web/ign/portal/sis-catalogo-terremotos' },
    como_citar: `Terremotos recientes, consultados el ${dia}. Fuente: Instituto Geográfico Nacional (https://www.ign.es/web/ign/portal/sis-catalogo-terremotos).`,
  });
}

async function precioLuz(ctx, args, dia) {
  // Por defecto, el de mañana si ya está (OMIE lo da hacia las 13:00), y si no el de hoy.
  const descargar = async (codigo, version) => {
    const url = `${OMIE}${codigo}.${version}`;
    const { estado, texto } = await pedir(ctx, url, { ttl: 1800, quien: 'OMIE' });
    return estado === 200 && /^MARGINALPDBC/.test(texto.trim()) ? { texto, url } : null;
  };
  const pedirDia = async (f) => {
    const codigo = f.replace(/-/g, '');
    const primera = await descargar(codigo, 1);
    if (primera || f > masDias(dia, 1)) return primera;
    // OMIE retira el fichero anterior al publicar una revisión. El índice identifica la versión vigente.
    const indice = await pedir(ctx, OMIE_INDICE, { ttl: 1800, quien: 'OMIE' });
    if (indice.estado !== 200) return null;
    const patron = new RegExp(`filename=marginalpdbc_${codigo}\\.(\\d+)`, 'g');
    let version = 1;
    for (const m of indice.texto.matchAll(patron)) version = Math.max(version, Number(m[1]));
    return version > 1 ? descargar(codigo, version) : null;
  };
  let fecha = args.fecha ?? (horaMadrid(ctx.ahora) >= 13 ? masDias(dia, 1) : dia);
  let fichero = await pedirDia(fecha);
  if (!fichero && !args.fecha && fecha !== dia) { fecha = dia; fichero = await pedirDia(fecha); }
  if (!fichero) throw new Aviso(`No se ha podido obtener el fichero horario de OMIE del ${fecha}. El del día siguiente suele publicarse hacia las 13:00.`, { ...MODO });
  // MARGINALPDBC: año, mes, día, periodo, precio de Portugal, precio de España.
  const filas = fichero.texto.trim().split(/\r?\n/).slice(1).map((l) => l.split(';')).filter((c) => /^\d{4}$/.test(c[0]));
  const inicio = medianocheMadrid(fecha);
  const numeroHoras = horasDelDia(fecha);
  const porHora = filas.length === numeroHoras ? 1 : 4;
  if (filas.length !== numeroHoras * porHora || filas.some((c, i) =>
    Number(c[3]) !== i + 1 || !/^-?\d+(\.\d{1,2})?$/.test(c[5]) ||
    `${c[0]}-${c[1].padStart(2, '0')}-${c[2].padStart(2, '0')}` !== fecha)) {
    throw new Aviso(`El fichero de OMIE no trae todos los periodos con precio para el ${fecha}.`, { ...MODO });
  }
  const centimos = filas.map((c) => Math.round(Number(c[5]) * 100));
  const promedio = (vs) => {
    const suma = vs.reduce((a, b) => a + b, 0);
    return Math.sign(suma) * Math.round(Math.abs(suma) / vs.length) / 100;
  };
  const horas = [];
  for (let h = 0; h < numeroHoras; h++) {
    const instante = inicio + h * HORA;
    horas.push({ hora: `${relojMadrid.format(instante)}:00`, inicio_utc: new Date(instante).toISOString(), euros_mwh: promedio(centimos.slice(h * porHora, (h + 1) * porHora)) });
  }
  const media = promedio(centimos);
  const max = horas.reduce((a, x) => (x.euros_mwh > a.euros_mwh ? x : a));
  const min = horas.reduce((a, x) => (x.euros_mwh < a.euros_mwh ? x : a));
  return sinVacios({
    ...MODO, tipo: 'precio_luz_mayorista', fecha, zona_horaria: 'Europe/Madrid', media_euros_mwh: media, media_centimos_kwh: Math.round(media * 10) / 100,
    texto: `${String(media).replace('.', ',')} €/MWh de media en el mercado mayorista (${fecha})`,
    hora_mas_cara: max, hora_mas_barata: min, por_horas: horas,
    nota: `Precio del mercado diario de OMIE en la zona española (${porHora > 1 ? 'media de los cuatro cuartos de hora de cada hora' : 'por horas'}). Es el precio mayorista de la energía, no el de la factura: el PVPC y las tarifas libres suman peajes, cargos, impuestos y otros costes. El dato medio por meses está en \`consultar_indicador\` con «precio-electricidad»; lo que paga un hogar con todo incluido, con «precio-luz-hogares».`,
    fuente: { organismo: 'OMIE, operador del mercado ibérico de electricidad', api: 'Fichero marginalpdbc del mercado diario', enlace: fichero.url },
    como_citar: `Precio del mercado eléctrico diario del ${fecha}. Fuente: OMIE (${fichero.url}).`,
  });
}

async function precioPvpc(ctx, args, dia) {
  // Por defecto, el de mañana si ya está (Red Eléctrica lo da hacia las 20:30), y si no el de hoy.
  const pedirDia = async (f) => {
    const { estado, texto } = await pedir(ctx, `${REE_PRECIOS}?start_date=${f}T00:00&end_date=${f}T23:59&time_trunc=hour`, { ttl: 1800, quien: 'Red Eléctrica' });
    if (estado !== 200) return null;
    const serie = (comoJson(texto)?.included ?? []).find((x) => x.type === 'PVPC');
    const vs = (serie?.attributes?.values ?? []).filter((v) => typeof v.value === 'number' && v.datetime?.startsWith(f));
    const inicio = medianocheMadrid(f);
    return vs.length === horasDelDia(f) && vs.every((v, i) => Date.parse(v.datetime) === inicio + i * HORA) ? vs : null;
  };
  let fecha = args.fecha ?? (horaMadrid(ctx.ahora) >= 21 ? masDias(dia, 1) : dia);
  let vs = await pedirDia(fecha);
  if (!vs && !args.fecha && fecha !== dia) { fecha = dia; vs = await pedirDia(fecha); }
  if (!vs) throw new Aviso(`Red Eléctrica no tiene todavía el PVPC del ${fecha} (el del día siguiente sale hacia las 20:30) o no ha respondido.`, { ...MODO });
  const horas = vs.map((v) => ({ hora: v.datetime.slice(11, 16), inicio_utc: new Date(v.datetime).toISOString(), euros_mwh: Math.round(v.value * 100) / 100, centimos_kwh: Math.round(v.value * 10) / 100 }));
  // REData publica precios horarios decimales. Sumar en unidades enteras de la
  // precisión recibida evita acumular error binario antes de dividir por las horas reales.
  const precios = vs.map(v => v.value);
  const decimales = precios.map(v => {
    const [mantisa, exponente] = String(v).toLowerCase().split('e');
    return Math.max(0, (mantisa.split('.')[1]?.length ?? 0) - Number(exponente ?? 0));
  });
  const escala = 10 ** Math.max(...decimales);
  const enteros = precios.map(v => Math.round(v * escala));
  const enterosSeguros = enteros.every(Number.isSafeInteger) && Number.isSafeInteger(escala * precios.length)
    && Number.isSafeInteger(enteros.reduce((a, v) => a + Math.abs(v), 0));
  const unidades = enteros.reduce((a, v) => a + v, 0);
  const suma = enterosSeguros ? unidades / escala : precios.reduce((a, v) => a + v, 0);
  const cociente = enterosSeguros ? unidades / (escala * precios.length) : suma / precios.length;
  // Campos de presentación del contrato original.
  const media = Math.round(precios.reduce((a, v) => a + v, 0) / precios.length * 100) / 100;
  const max = horas.reduce((a, x) => (x.euros_mwh > a.euros_mwh ? x : a));
  const min = horas.reduce((a, x) => (x.euros_mwh < a.euros_mwh ? x : a));
  return sinVacios({
    ...MODO, tipo: 'precio_luz_pvpc', fecha, zona_horaria: 'Europe/Madrid',
    media_euros_mwh_sin_redondear: cociente, calculo: { numerador: suma, denominador: precios.length, escala: 1 },
    media_euros_mwh: media, media_centimos_kwh: Math.round(media * 10) / 100,
    texto: `${String(Math.round(media * 10) / 100).replace('.', ',')} céntimos por kWh de media en la tarifa regulada peninsular, PVPC (${fecha})`,
    hora_mas_cara: max, hora_mas_barata: min, por_horas: horas,
    nota: 'Término de energía del precio voluntario para el pequeño consumidor (PVPC, tarifa 2.0TD peninsular), hora a hora, con los peajes y cargos que lleva dentro y sin impuestos ni término de potencia. Pueden acogerse las personas físicas y las microempresas con suministro a tensión de hasta 1 kV y potencia contratada de hasta 10 kW en cada periodo horario. Un contrato de 10 kW en todos los periodos cumple el límite de potencia. Superarlo en uno solo lo deja fuera. La media de cada día desde 2021 está en `consultar_indicador` con «precio-luz-pvpc»; el precio mayorista, con `tipo` «precio_luz_mayorista».',
    fuente: { organismo: 'Red Eléctrica', api: 'REData, precios de mercados en tiempo real (serie PVPC)', enlace: 'https://www.ree.es/es/datos/mercados/precios-mercados-tiempo-real' },
    como_citar: `Media peninsular del término de energía del PVPC del ${fecha}. Fuente: Red Eléctrica (https://www.ree.es/es/datos/mercados/precios-mercados-tiempo-real).`,
  });
}

async function enDirecto(ctx, args) {
  const dia = diaMadrid(ctx.ahora);
  if (args.fecha && !/^\d{4}-\d{2}-\d{2}$/.test(args.fecha)) throw new Aviso('La fecha va como AAAA-MM-DD («2026-12-04»).', { ...MODO });
  if (args.tipo === 'boe_de_hoy') {
    if (args.fecha) return boeDelDia(ctx, args, dia);
    // Sin fecha, «el BOE de hoy» de madrugada (sale hacia las 7:30) o en domingo es el último publicado, y se dice.
    for (let atras = 0; ; atras++) {
      try {
        const r = await boeDelDia(ctx, args, masDias(dia, -atras));
        return atras ? { ...r, aviso: `Todavía no hay BOE del ${dia} (sale hacia las 7:30 y no se publica los domingos): se da el último, del ${r.fecha}.` } : r;
      } catch (e) { if (!(e instanceof Aviso) || !/^No hay BOE del /.test(e.message) || atras >= 3) throw e; }
    }
  }
  if (args.tipo === 'avisos_meteorologicos') return avisosAemet(ctx, args, dia);
  if (args.tipo === 'terremotos') return terremotosIgn(ctx, args, dia);
  if (args.tipo === 'precio_luz_pvpc') return precioPvpc(ctx, args, dia);
  return precioLuz(ctx, args, dia);
}

// --- Dimensiones ---------------------------------------------------------------------------------------------

function recortar(valores, buscar) {
  const total = valores.length;
  let lista = valores;
  if (buscar) {
    const palabras = (s) => terminos(s.replace(/[./-]+/g, ' '));
    const ws = palabras(buscar);
    const literal = norm(buscar).trim();
    lista = valores.filter((v) => {
      if ([v.codigo, v.filtro, v.nombre].some((s) => s && norm(String(s)) === literal)) return true;
      if (!ws.length || /^[\w.-]+[:=][\w.-]+$/.test(literal)) return false;
      const texto = palabras(`${v.nombre} ${v.codigo ?? ''} ${v.filtro ?? ''}`);
      return ws.every((w) => texto.some((palabra) => palabra.startsWith(w)));
    });
  }
  const nota = lista.length > MAX_VALORES ? `Hay ${lista.length}${buscar ? ' que coinciden' : ''}: se muestran ${MAX_VALORES}. Usa \`buscar\` para encontrar uno («Madrid», «mujeres»).` : null;
  return { total, valores: lista.slice(0, MAX_VALORES), ...(nota ? { nota } : {}) };
}

async function verDimensiones(ctx, args) {
  const codigo = String(args.codigo).trim();
  if (args.fuente === 'bde') {
    const cuadro = codigo.toLowerCase().replace(/\.csv$/, '');
    if (!/^be[0-9a-z]{3,5}$/.test(cuadro)) throw new Aviso(`«${codigo}» no es un cuadro del Banco de España (como «be0403»). Búscalo con \`buscar_catalogo\` (fuente «bde»).`, { ...MODO });
    const series = await cabeceraBde(cuadro, ctx);
    if (!series.length) throw new Aviso(`El cuadro «${cuadro}» no trae series.`, { ...MODO });
    const LB = await cargarLineas(ctx, '/mcp-datos/catalogo-bde.txt');
    const l = LB?.find((x) => x.slice(x.lastIndexOf('\t') + 1).startsWith(`["${cuadro}"`));
    const cur = await cargarCurados(ctx);
    const curadosRem = await remitir(ctx, cur.bde?.[cuadro]);
    return sinVacios({
      ...MODO, fuente: 'Banco de España', cuadro, titulo: l ? registroDe(l)[1] : null, enlace: `${BDE_CSV}/${cuadro}.csv`,
      ...(curadosRem ? { indicadores_curados: curadosRem, nota_curados: CURADO } : {}),
      series: recortar(series, args.buscar),
      como_seguir: 'consultar_bde({ series: ["<código>", ...] }) con los `codigo` de las series que se quieran (hasta 10).',
    });
  }
  if (args.fuente === 'ine') {
    if (!/^\d{1,7}$/.test(codigo)) throw new Aviso(`«${codigo}» no es un número de tabla del INE.`, { ...MODO });
    const grupos = await ine(`GRUPOS_TABLA/${codigo}`, ctx, 86400);
    if (!Array.isArray(grupos) || !grupos.length) throw new Aviso('El INE no da las variables de esa tabla. Prueba `consultar_ine` con `ultimos: 1` y sin filtros, si es pequeña.', { ...MODO });
    const dims = await Promise.all(grupos.slice(0, 8).map(async (g) => {
      const vs = await ine(`VALORES_GRUPOSTABLA/${codigo}/${g.Id}`, ctx, 86400);
      const valores = (Array.isArray(vs) ? vs : []).map((v) => sinVacios({ filtro: `${v.FK_Variable}:${v.Id}`, nombre: String(v.Nombre ?? '').trim(), codigo: v.Codigo || null }));
      return { variable: g.Nombre, ...recortar(valores, args.buscar) };
    }));
    const cur = await cargarCurados(ctx);
    const curadosRem = await remitir(ctx, cur.ine_tablas?.[codigo]);
    return sinVacios({
      ...MODO, fuente: 'INE', tabla: codigo, enlace: `https://www.ine.es/jaxiT3/Tabla.htm?t=${codigo}`,
      ...(curadosRem ? { indicadores_curados: curadosRem, nota_curados: CURADO } : {}),
      dimensiones: dims,
      como_seguir: `consultar_ine({ tabla: "${codigo}", filtros: ["<filtro>", ...] }) con un \`filtro\` por cada variable de la que quieras un solo valor.`,
    });
  }
  const conjunto = codigo.toLowerCase();
  if (!/^[a-z0-9_]{3,40}$/.test(conjunto)) throw new Aviso(`«${codigo}» no parece un código de Eurostat.`, { ...MODO });
  let j = await eurostat(conjunto, '&geo=ES&lastTimePeriod=1', ctx);
  const geo = j.dimension?.geo?.category?.index;
  const limitadoAEspana = Array.isArray(geo) ? geo.includes('ES') : geo?.ES != null;
  if (j.error || (geo && !limitadoAEspana)) j = await eurostat(conjunto, '&lastTimePeriod=1', ctx);
  if (j.error) throw new Aviso(`Eurostat no reconoce el conjunto «${conjunto}»${j.msg ? ` («${j.msg}»)` : ''}. Búscalo con \`buscar_catalogo\`.`, { ...MODO });
  const dims = dimensiones(j).filter((d) => d.id !== 'time').map((d) => ({
    dimension: d.id, nombre: d.nombre,
    ...recortar(d.codigos.map((c) => ({ filtro: `${d.id}=${c}`, nombre: d.etiquetas[c] ?? c, codigo: c })), args.buscar),
  }));
  const cur = await cargarCurados(ctx);
  const curadosRem = await remitir(ctx, cur.eurostat?.[conjunto]);
  return sinVacios({
    ...MODO, fuente: 'Eurostat', conjunto, titulo: j.label ?? null, actualizado: j.updated ?? null,
    ...(curadosRem ? { indicadores_curados: curadosRem, nota_curados: CURADO } : {}),
    dimensiones: dims,
    nota: limitadoAEspana ? 'Los valores corresponden al último periodo y las etiquetas están en inglés. La muestra de `geo` se ha limitado a España (ES). El catálogo de Eurostat detalla el resto de territorios disponibles en este conjunto.' : 'Los valores corresponden al último periodo disponible en Eurostat. Las etiquetas están en inglés.',
    como_seguir: `consultar_eurostat({ conjunto: "${conjunto}", filtros: ["<filtro>", ...] }) con un \`filtro\` por cada dimensión de la que quieras un solo valor.`,
  });
}

// --- Herramientas ----------------------------------------------------------------------------------------------

const ULTIMOS = z.coerce.number().int().min(1).max(24).optional().describe('Cuántos periodos, los más recientes (12 por defecto, 24 como mucho).');
const DIRECTA = 'Consulta directa a la fuente, sin revisar por ¿Cómo va España? (`modo: "consulta_directa"`): si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.';

export const DIRECTO = [
  {
    nombre: 'buscar_catalogo',
    titulo: 'Buscar en todas las tablas del INE, Eurostat y el Banco de España',
    // Busca en los catálogos estáticos que ya contiene la web.
    descripcion: `Busca entre las unas 7.000 tablas del INE, 7.600 conjuntos de Eurostat y 500 cuadros del Banco de España (14.000 series del Boletín Estadístico: tipos de interés, crédito, balanza de pagos, deuda...), también los que ¿Cómo va España? no tiene preparados (el índice se rehace cada noche). Devuelve el código de cada tabla, su título, su operación o tema, la dirección de su página en la web (\`pagina\`, con las cifras leídas en directo) y si ya hay un indicador curado de la web con ese dato. Úsalo cuando \`buscar_indicadores\` no encuentre lo que se busca: «defunciones por causa», «turistas por país de residencia», «encuesta de presupuestos familiares», «créditos dudosos», «youth unemployment». Después, \`ver_dimensiones\` y \`consultar_ine\`, \`consultar_eurostat\` o \`consultar_bde\`. Los títulos de Eurostat están en inglés; la consulta puede ir en español (se traducen las palabras corrientes) o en inglés.`,
    entrada: z.object({
      consulta: z.string().trim().min(1).max(160).describe('Qué se busca, con pocas palabras: «defunciones causa», «hipotecas», «gasto en I+D», o el código de una tabla (50913, une_rt_m, be0403).'),
      fuente: z.enum(['todas', 'ine', 'eurostat', 'bde']).optional().describe('Solo una fuente: «ine», «eurostat» o «bde» (Banco de España); «todas» por defecto.'),
      limite: z.coerce.number().int().min(1).max(40).optional().describe('Cuántas tablas como mucho (12 por defecto).'),
    }),
    hacer: buscarCatalogo,
  },
  {
    nombre: 'ver_dimensiones',
    titulo: 'Variables de una tabla del INE o de Eurostat, o series de un cuadro del Banco de España',
    abierta: true,
    descripcion: `Dice cómo se filtra una tabla del INE o un conjunto de Eurostat antes de consultarlo: sus variables (sexo, edad, comunidad, unidad...) y los valores de cada una con el \`filtro\` listo para \`consultar_ine\` («18:451») o \`consultar_eurostat\` («unit=PC_ACT»). Con un cuadro del Banco de España (fuente «bde»), da sus series con el código para \`consultar_bde\`, su descripción y su unidad. Con \`buscar\` encuentra un valor en las listas largas (los 8.000 municipios, por ejemplo). ${DIRECTA}`,
    entrada: z.object({
      fuente: z.enum(['ine', 'eurostat', 'bde']).describe('«ine», «eurostat» o «bde» (Banco de España).'),
      codigo: z.string().trim().min(1).max(40).describe('El número de la tabla del INE (50913), el código del conjunto de Eurostat (une_rt_m) o el cuadro del Banco de España (be0403), como lo da `buscar_catalogo`.'),
      buscar: z.string().trim().max(80).optional().describe('Solo los valores que contienen estas palabras: «Madrid», «mujeres», «Spain».'),
    }),
    hacer: verDimensiones,
  },
  {
    nombre: 'consultar_ine',
    titulo: 'Consultar en directo una tabla o serie del INE',
    abierta: true,
    descripcion: `Pide al INE, en ese momento, las cifras de cualquier tabla (por su número) o serie (por su código, como «EPA452434»), con sus últimos periodos (hasta 24). En una tabla grande hay que filtrar con los \`filtro\` de \`ver_dimensiones\`: si salen más de 40 series, responde \`necesita_filtro\`. Cada serie trae su nombre, su unidad, sus variables y sus datos con el periodo y si el dato es provisional. Si la tabla lleva tiempo sin actualizarse, \`antiguedad\` lo avisa. ${DIRECTA}`,
    entrada: z.object({
      tabla: z.string().trim().max(10).optional().describe('El número de la tabla del INE (como «65334»), de `buscar_catalogo`.'),
      serie: z.string().trim().max(20).optional().describe('O el código de una serie del INE (como «EPA452434»).'),
      filtros: z.array(z.string().trim().max(30)).max(8).optional().describe('Filtros «variable:valor» de `ver_dimensiones`, uno por variable: ["18:451", "349:16473"].'),
      ultimos: ULTIMOS,
    }),
    hacer: consultarIne,
  },
  {
    nombre: 'consultar_eurostat',
    titulo: 'Consultar en directo un conjunto de Eurostat',
    abierta: true,
    descripcion: `Pide a Eurostat, en ese momento, las cifras de cualquier conjunto de datos (por su código, como «une_rt_m»), por defecto de España y la media de la UE (\`paises\` cambia los países o regiones). Hay que fijar con \`filtros\` las dimensiones que tienen varios valores (\`ver_dimensiones\` las da): si salen más de 40 series, responde \`necesita_filtro\` con las dimensiones que faltan. Cada dato trae su periodo y su marca (provisional, estimado, ruptura de serie). Las etiquetas están en inglés. ${DIRECTA}`,
    entrada: z.object({
      conjunto: z.string().trim().min(3).max(40).describe('El código del conjunto de Eurostat (une_rt_m, prc_hicp_manr, nama_10_gdp), de `buscar_catalogo`.'),
      filtros: z.array(z.string().trim().max(60)).max(10).optional().describe('Filtros «dimensión=código» de `ver_dimensiones`: ["unit=PC_ACT", "sex=T", "age=TOTAL", "s_adj=SA"].'),
      paises: z.array(z.string().trim().max(12)).max(10).optional().describe('Países o regiones (códigos de Eurostat): ["ES", "EU27_2020"] por defecto; también "DE", "FR", "ES30" (Madrid)...'),
      ultimos: ULTIMOS,
    }),
    hacer: consultarEurostat,
  },
  {
    nombre: 'consultar_bde',
    titulo: 'Consultar en directo series del Banco de España',
    abierta: true,
    descripcion: `Pide al Banco de España, en ese momento, las cifras de hasta 10 series de su Boletín Estadístico por su código (como «D_BEEA2020», la ratio de créditos dudosos), con sus últimos periodos (hasta 24): tipos de interés de préstamos y depósitos, crédito y morosidad, balanza de pagos, deuda de las administraciones, cuentas financieras... Los códigos salen de \`ver_dimensiones\` (fuente «bde») con el cuadro que da \`buscar_catalogo\`. Cada serie trae su nombre, su unidad, su frecuencia y sus datos con el periodo. ${DIRECTA}`,
    entrada: z.object({
      series: z.array(z.string().trim().min(3).max(90)).min(1).max(MAX_SERIES_BDE).describe('Códigos de serie del Banco de España: ["D_BEEA2020", "DN_1TI2T0135"].'),
      ultimos: ULTIMOS,
    }),
    hacer: consultarBde,
  },
  {
    nombre: 'buscar_datasets',
    titulo: 'Buscar conjuntos de datos abiertos en datos.gob.es y data.europa.eu',
    abierta: true,
    descripcion: `Busca en los catálogos de datos abiertos de España (datos.gob.es, con los portales de ministerios, comunidades y ayuntamientos) y de Europa (data.europa.eu): qué conjuntos hay sobre un tema, quién los publica, cuándo se modificaron por última vez, en qué formatos y dónde descargarlos. Sirve para lo que no es una tabla del INE, Eurostat o el Banco de España: «calidad del aire Gijón», «aparcamientos Madrid», «contratos menores ayuntamiento», «presupuestos Diputación de Valencia». Da fichas de catálogo, no cifras. ${DIRECTA}`,
    entrada: z.object({
      consulta: z.string().trim().min(2).max(160).describe('Qué se busca, con pocas palabras y el lugar si importa: «calidad del aire Gijón», «bicicletas Barcelona».'),
      ambito: z.enum(['espana', 'europa']).optional().describe('«espana» (por defecto): solo los catálogos de España; «europa»: todos los de data.europa.eu.'),
      limite: z.coerce.number().int().min(1).max(20).optional().describe('Cuántos conjuntos como mucho (10 por defecto).'),
    }),
    hacer: buscarDatasets,
  },
  {
    nombre: 'en_directo',
    titulo: 'En directo: BOE de hoy, avisos meteorológicos, terremotos y precio de la luz (mayorista y regulado)',
    abierta: true,
    descripcion: `Lo que cambia cada día, leído en ese momento de la fuente oficial: \`boe_de_hoy\` (el sumario del BOE de hoy o de una \`fecha\`, con las disposiciones generales o, con \`consulta\`, las que traten de algo: «oposiciones», «Hacienda»), \`avisos_meteorologicos\` (los avisos de AEMET en vigor o previstos, por zona y nivel; con \`consulta\`, los de una provincia o un fenómeno: «Valencia», «nieve»), \`terremotos\` (los últimos que da el IGN, con su magnitud y su zona) \`precio_luz_mayorista\` (el precio del mercado diario de OMIE hora a hora, de mañana si ya está o de hoy; es el mayorista, no la factura) y \`precio_luz_pvpc\` (la tarifa regulada de los hogares, PVPC, hora a hora, con la hora más barata y la más cara: «¿a qué hora es más barata la luz hoy?»; la de mañana sale hacia las 20:30). ${DIRECTA}`,
    entrada: z.object({
      tipo: z.enum(['boe_de_hoy', 'avisos_meteorologicos', 'terremotos', 'precio_luz_mayorista', 'precio_luz_pvpc']).describe('Qué consultar.'),
      consulta: z.string().trim().max(80).optional().describe('Filtro de texto: en el BOE, palabras del título o el departamento («oposiciones»); en los avisos, provincia, zona o fenómeno («Asturias», «viento»); en los terremotos, la zona («Granada»).'),
      fecha: z.string().trim().max(10).optional().describe('AAAA-MM-DD, para el BOE o el precio de la luz de otro día. Por defecto, hoy (y la luz de mañana si ya está).'),
      limite: z.coerce.number().int().min(1).max(60).optional().describe('Cuántas filas como mucho.'),
    }),
    hacer: enDirecto,
  },
  {
    nombre: 'problemas_de_suministro',
    titulo: 'Medicamentos con problemas de suministro (AEMPS)',
    abierta: true,
    descripcion: `Dice, en ese momento, si un medicamento tiene un problema de suministro vigente según la Agencia Española de Medicamentos (AEMPS): cada presentación afectada (dosis y envase) con su código nacional, desde cuándo, cuándo prevé la AEMPS que se resuelva y si hay alternativas. Sin \`medicamento\`, cuántos avisos hay vigentes hoy. Ejemplos: «ibuprofeno», «Ozempic», «amoxicilina». ${DIRECTA}`,
    entrada: z.object({
      medicamento: z.string().trim().max(80).optional().describe('Nombre comercial o principio activo, como aparece en el envase («amoxicilina», «Ozempic»). Vacío: el total de avisos vigentes.'),
    }),
    hacer: problemasSuministro,
  },
];

// Las páginas automáticas de /tablas/ (worker/tablas.js) leen de las fuentes con estas mismas funciones y límites.
export { ine as ineDirecto, eurostat as eurostatDirecto, dimensiones as dimensionesEurostat, cabeceraBde, consultarIne, consultarEurostat, consultarBde, buscarCatalogo, cargarCurados, etiqueta as etiquetaPeriodo };
