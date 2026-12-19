import { POLITICA_DATOS, AVISO_CONTENIDO, pedir, restringido } from './contenido.js';
import { LGTBI } from './lgtbi.js';
import { INFORMES } from './informes.js';
// Servidor MCP de ¿Cómo va España?: deja que un asistente (Claude, ChatGPT, Cursor...) consulte los datos de la web
// y los cite. Es público, gratuito y sin clave, y solo lee: todo sale de los ficheros estáticos ya publicados, salvo
// las consultas directas al INE y Eurostat (directo.js), que piden a la fuente lo que la web no tiene preparado.
//
//   POST /mcp   el protocolo (Streamable HTTP, sin sesión). Sirve la revisión 2026-07-28 y las de 2025.
//   GET  /mcp   desde un navegador lleva a la página que explica cómo conectarlo (/mcp/).
//
// Uso agregado en mcp_uso y cuota temporal por huella en mcp_control. No se guarda el texto de las consultas.
import { McpServer, createMcpHandler } from '@modelcontextprotocol/server';
import { z } from 'zod';
import { SITE, SITE_NAME, LICENSE } from '../../src/lib/reuse.ts';
import { Aviso, GRAFICA, IMAGEN } from './comun.js';
import { cargarIndice } from './datos.js';
import { INDICADORES } from './herramientas.js';
import { COTEJO } from './cotejo.js';
import { POLITICA } from './politica.js';
import { ACTUALIDAD } from './actualidad.js';
import { CONECTORES } from './conectores.js';
import { DIRECTO } from './directo.js';
import { CONSUMO } from './consumo.js';
import { DONDE } from './donde.js';
import { NACISTE } from './naciste.js';
import { permitirMcp } from './control.js';
import { MAX_ENTRADA, MAX_RESPUESTA, MAX_TEXTO, PRESUPUESTO_MCP, leerAcotado, CuerpoGrande } from './limites.js';

export const VERSION = '1.0.0';
const LECTURA = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
// Las consultas directas (directo.js) salen a la API del INE o de Eurostat: el mundo de fuera, aunque solo lean.
const ABIERTA = { ...LECTURA, openWorldHint: true };
const HORA = 3600_000;

/** Todas las herramientas, en el orden en que se presentan: primero el resumen, luego los datos y al final los conectores. */
export const HERRAMIENTAS = [ACTUALIDAD[0], ...INDICADORES, ...INFORMES, ...COTEJO, ...POLITICA, ...ACTUALIDAD.slice(1), ...DONDE, ...NACISTE, ...CONSUMO, ...DIRECTO, ...CONECTORES, ...LGTBI];

export const INSTRUCCIONES = [
  POLITICA_DATOS,
  // Lo esencial cabe en el primer párrafo: algunos clientes solo leen los primeros 500 caracteres.
  `Datos de España reunidos por ${SITE_NAME} (${SITE}), sin opinión: indicadores oficiales con su serie, por municipio, provincia y comunidad y frente a la UE; Gobierno, Congreso, elecciones, encuestas, CIS, leyes, Presupuestos y prensa. También estudios de consumo de OCU, identificados como fuente no oficial. Di el periodo de cada cifra, cita su fuente y enlaza la página de \`enlace\`. No atribuyas causas.`,
  'Para tablas y series de OCU usa `estudios_consumo`: catálogo, ediciones, método, muestra y resultados autorizados para MCP. Cita «según OCU»; no son estadísticas oficiales. Una edición puede tener ficha y enlace sin tablas por permisos o validación. No conviertas esa ausencia en cero, no infieras representatividad nacional y no unas cestas o grupos_comparables diferentes. Las condiciones de las tablas OCU son propias de cada edición y canal: no les asignes CC BY 4.0. Los resúmenes propios de informes públicos OCU se consultan con `informes_de_organismos` y siguen el flujo editorial normal; no dependen del permiso de redistribución de tablas. Conserva su fuente no oficial y la marca real de IA.',
  `Qué hay: más de 680 indicadores de empleo, economía, precios, vivienda, cuentas públicas, demografía, desigualdad, servicios públicos, energía, cultura y deporte, con su serie histórica, el dato por comunidad autónoma, provincia y municipio y la comparación con la Unión Europea; el balance de mandato de cada presidente; el Gobierno, el Congreso y sus votaciones; los resultados electorales, las encuestas y el CIS; las leyes y los Presupuestos; los contratos y las subvenciones; y los titulares de prensa. Vienen del INE, Eurostat, el Banco de España, el BCE, la Seguridad Social, el SEPE, el BOE, el Congreso, La Moncloa, Interior, el CIS, los ministerios y otros organismos, y se actualizan cada día. La web está en español, inglés, catalán, gallego y euskera: las respuestas van en español y las herramientas que lo admiten aceptan \`idioma\` (es, en, ca, gl, eu) para añadir el enlace a la misma página en la lengua de la conversación. No hace falta clave.`,
  'Cómo usarlo. Para comparar indicadores y ver qué cambia frente a la UE, `cruzar_datos`. Para una pregunta general, `resumen_de_espana`. Para un dato: 1) `buscar_indicadores` encuentra el identificador (la consulta, en español y corta); 2) `consultar_indicador` da el dato y la serie de España, `consultar_territorio` el de un municipio, provincia o comunidad, `comparar_territorios` las clasificaciones y `comparar_presidentes` o `balance_presidente` los mandatos; 3) `proximas_publicaciones` y `ultimos_datos` dan el calendario de los datos (`ultimos_datos` con `territorio`, los datos nuevos de un lugar), e `informes_de_organismos` el de los informes del Banco de España, el BCE, la OCDE, el FMI y otros. Si el dato no está entre los indicadores, `buscar_catalogo` busca en todas las tablas del INE, Eurostat y el Banco de España, `ver_dimensiones` dice cómo se filtran (o qué series tiene un cuadro del Banco de España) y `consultar_ine`, `consultar_eurostat` y `consultar_bde` piden las cifras a la fuente en ese momento (y `problemas_de_suministro` dice si un medicamento escasea, según la AEMPS): son consultas directas sin revisar (`modo: "consulta_directa"`), así que dilo al citarlas y usa antes el indicador curado si la respuesta lo trae. Para la política: `gobierno`, `seguimiento_del_gobierno` (los pasos hasta el nuevo Gobierno y sus datos desde la toma de posesión), `congreso_de_los_diputados`, `buscar_votaciones`, `parlamento_europeo` (los eurodiputados españoles y qué vota cada partido en Estrasburgo), `resultados_elecciones`, `encuestas_electorales` y `barometro_cis`. Para las normas y el dinero público: `buscar_leyes`, `consultar_ley`, `iniciativas_legislativas`, `presupuestos_del_estado` y `contratos_y_subvenciones`. Para los apartados propios (población, alquiler, inflación por provincia y por hogar, electricidad, España en el mundo), `datos_a_fondo`, y para la inflación de una cesta propia, `calcular_tu_inflacion`. Para «¿dónde me conviene vivir?», `donde_vivir`: ordena provincias o municipios grandes con los pesos que dé la persona (alquiler, paro, renta, clima...); sin pesos no hay clasificación. Para «¿cómo ha cambiado España desde que nací?», `desde_que_naciste` con el año; para jugar con datos, `juego_mas_o_menos` (pregunta de una en una), `juegos_del_dia` (Ordena, La provincia misteriosa, La gráfica sin título, Afina y ¿En qué año?) y, para seguir jugando sin límite, `juego_libre` (La cadena y Contrarreloj). Para las cifras que fija una norma (salario mínimo, IPREM, IRAV, IRPH, euríbor oficial, interés legal y de demora, pensiones, butano), `parametros_oficiales`, con la norma y el enlace al BOE de cada una. Para comprobar las cifras de un texto (un artículo, un discurso, un PDF que hayas leído), `comprobar_cifras`: sacas tú las cifras, una por afirmación con su cita literal, y el servidor las coteja sin IA y da un veredicto por cifra con su periodo; el veredicto es sobre la cifra, nunca sobre quien la dice, y no hay «verdadero» ni «falso». Para la prensa, en herramientas aparte que no se mezclan con los datos: `titulares_de_prensa` y `medios_de_comunicacion`. `glosario` explica los términos y, con `indicador`, da la ficha técnica de un dato (códigos de serie, tratamiento, calendario y recogida); `sobre_los_datos`, el método y la licencia.',
  `Al responder con estos datos: en el alquiler la referencia es el Índice Inmobiliario Fotocasa, que llega en \`alquiler_anunciado\` (con idealista al lado): dilo siempre como «según el Índice Inmobiliario Fotocasa» o «según idealista», con su periodo y su enlace, porque son precios de anuncios y no datos oficiales, y menciona el oficial del SERPAVI como lo que se pagó en los contratos de hace unos dos años; di siempre el periodo o la fecha de cada cifra, junto a ella (el campo «texto» ya lo lleva entre paréntesis; en un dato trimestral o semestral, «meses» dice qué meses cubre, como «octubre a diciembre de 2025»), y si el dato trae «antiguedad» avisa de que es de ese año y no del actual; cita la fuente que acompaña a cada dato, conservando su naturaleza oficial o no oficial y enlaza la página de ${SITE_NAME} que viene en \`enlace\` (el campo \`como_citar\` trae la frase hecha); si hace falta comprobarlo, \`fuente.codigo_serie\` da el código exacto de la serie en el organismo y su dirección; avisa cuando \`ultimo_dato.estado\` diga que es provisional, avance o estimado; no atribuyas causas, porque los datos dicen qué pasó y no por qué; al comparar presidentes transmite el aviso de contexto; de la prensa solo hay titulares y enlaces, y la orientación de cada medio es la que mide el CIS, no una etiqueta propia; y avisa cuando un texto venga marcado como generado con inteligencia artificial. Las cifras de \`texto\` ya van redondeadas como en la web; las de \`valor\` son el número exacto.`,
].join('\n\n');

// El contexto de cada petición (para apuntar el uso sin retrasar la respuesta), por su objeto Request.
const peticiones = new WeakMap();
let entorno = null;

// --- Gráficas -----------------------------------------------------------------------------------------------

// MCP Apps: los programas de chat que lo admiten (Claude, ChatGPT, VS Code...) dibujan la gráfica dentro de la
// conversación con esta página (web/src/pages/mcp/app/grafica.astro). Los demás se quedan con el texto y la imagen.
const APP = 'ui://como-va-espana/grafica.html';
const APP_TIPO = 'text/html;profile=mcp-app';
// La página solo pide las fuentes a la web; no lee ni envía nada más.
const APP_UI = { csp: { resourceDomains: [SITE], connectDomains: [] }, prefersBorder: true };
const CON_GRAFICA = new Set(['consultar_indicador', 'consultar_territorio']);

let paginaApp = null;
async function leerApp() {
  if (paginaApp) return paginaApp;
  const r = await entorno.ASSETS.fetch(new Request(`${SITE}/mcp/app/grafica/`));
  if (r.status !== 200) throw new Error(`No se ha podido leer la gráfica (${r.status}).`);
  paginaApp = await r.text();
  return paginaApp;
}

/** La imagen de la gráfica en base64, o null si no está (no hace fallar la respuesta). */
async function imagenDe(ruta) {
  try {
    const r = await entorno.ASSETS.fetch(new Request(`${SITE}${ruta}`));
    if (r.status !== 200 || !(r.headers.get('content-type') ?? '').startsWith('image/png')) { await r.body?.cancel(); return null; }
    const b = await leerAcotado(r, 128 * 1024);
    let s = '';
    for (let k = 0; k < b.length; k += 0x8000) s += String.fromCharCode(...b.subarray(k, k + 0x8000));
    return btoa(s);
  } catch (e) {
    console.error('mcp imagen', e?.message);
    return null;
  }
}

// La respuesta va una sola vez, como texto. La copia estructurada (`structuredContent`) repetía cada respuesta entera y, en
// los programas que pasan las dos al modelo, ocupaba el doble. El contrato (`salida`) se sigue comprobando en cada llamada,
// pero solo se anuncia y se copia en las herramientas con `copia` (search y fetch: OpenAI pide las dos formas).
async function resultado(obj, conCopia, nombre) {
  const texto = JSON.stringify(obj);
  if (texto.length > MAX_TEXTO) throw new Aviso('La respuesta es demasiado extensa. Acota la consulta con fechas, sección o un límite menor.');
  // Un mismo control antes de generar el texto, la copia estructurada y la gráfica.
  if (restringido(obj, nombre === 'ultimos_datos') || restringido(obj?.[GRAFICA])) return fallo({ error: AVISO_CONTENIDO });
  const content = [{ type: 'text', text: texto }];
  if (obj?.[IMAGEN]) {
    const data = await imagenDe(obj[IMAGEN]);
    if (data) content.push({ type: 'image', data, mimeType: 'image/png' });
  }
  const r = { content, ...(conCopia ? { structuredContent: JSON.parse(texto) } : {}), ...(obj?.[GRAFICA] ? { _meta: { 'comovaespana/grafica': obj[GRAFICA] } } : {}) };
  if (new TextEncoder().encode(JSON.stringify(r)).byteLength > MAX_RESPUESTA) throw new Aviso('La respuesta completa supera el presupuesto de tamaño. Reduce max_puntos o desactiva imagen.');
  return r;
}
const fallo = (obj) => ({ isError: true, content: [{ type: 'text', text: JSON.stringify(restringido(obj) ? {error:AVISO_CONTENIDO} : obj) }] });

let activas = 0;
async function ejecutar(h, args, pet) {
  if (activas >= 16) return fallo({ error: 'Hay demasiadas consultas en curso. Inténtalo dentro de un momento.' });
  activas++;
  const ctx = { env: entorno, origen: SITE, ahora: Date.now() };
  apuntar(pet, h.nombre);
  try {
    const obj = await h.hacer(ctx, h.publico ? { ...h.publico, ...args } : args ?? {});
    if (ctx.presupuesto) obj.consulta_externa = {
      solicitada_el: new Date(ctx.ahora).toISOString(), subconsultas: ctx.presupuesto.n, bytes_leidos: ctx.presupuesto.bytes,
      cache_max_segundos: ctx.presupuesto.ttl,
      edad_copia: obj.fuente?.edad_cache_http_segundos != null
        ? `La fuente declaró una antigüedad de ${obj.fuente.edad_cache_http_segundos} segundos para esta respuesta.`
        : 'La fuente puede responder desde caché. Se desconoce la edad de la copia. El periodo de cada cifra indica cuándo se midió.',
    };
    // Una búsqueda que no encuentra nada suma en «(sin resultado) herramienta», sin el texto buscado (worker/busquedas.js).
    if (obj && (obj.encontrados === 0 || obj.encontradas === 0)) apuntar(pet, `${SIN_RESULTADO} ${h.nombre}`);
    if (h.salida) h.salida.parse(obj);
    return await resultado(obj, !!(h.salida && h.copia), h.nombre);
  } catch (e) {
    // Los errores suman en «(error) herramienta» (respuesta de aviso) o «(fallo) herramienta» (excepción), sin la consulta.
    apuntar(pet, `${e instanceof Aviso || e instanceof CuerpoGrande ? CON_ERROR : CON_FALLO} ${h.nombre}`);
    if (e instanceof Aviso) return fallo({ error: e.message, ...e.extra });
    if (e instanceof CuerpoGrande) return fallo({ error: 'Los datos solicitados superan el límite de lectura. Acota la consulta con filtros o fechas.' });
    console.error('mcp', h.nombre, e?.message);
    return fallo({ error: 'No se ha podido atender la consulta. Inténtalo de nuevo dentro de un momento.' });
  } finally { activas--; }
}

// --- Guiones y documentos ---------------------------------------------------------------------------------------

const CIERRE = 'Da el periodo de cada cifra, cita su fuente y enlaza la página de ¿Cómo va España? que viene con él. Distingue las estadísticas oficiales de los estudios de OCU y otras fuentes no oficiales. No des opiniones ni atribuyas causas.';

/** Guiones listos para usar: aparecen como órdenes o sugerencias en los programas que los enseñan. */
const GUIONES = [
  {
    nombre: 'como_va_espana', titulo: '¿Cómo va España?', descripcion: 'Un repaso de las cifras principales de España con su fuente.',
    hacer: () => pedir(`Usa \`resumen_de_espana\` y cuéntame cómo va España: el paro, el PIB, la inflación, la deuda, la vivienda y lo último que se ha publicado. ${CIERRE}`),
  },
  {
    nombre: 'radiografia_de_un_lugar', titulo: 'Radiografía de un lugar', descripcion: 'Los datos de un municipio, una provincia o una comunidad, comparados con España.',
    entrada: z.object({ lugar: z.string().trim().min(1).max(120).describe('Municipio, provincia o comunidad autónoma.') }),
    hacer: ({ lugar }) => pedir(`Usa \`consultar_territorio\` con el lugar indicado y hazme su radiografía: población, paro, renta, vivienda y lo demás que haya, comparado con el conjunto de España. Añade con \`resultados_elecciones\` qué se votó allí en las últimas elecciones generales con datos. ${CIERRE}`, { lugar }),
  },
  {
    nombre: 'comparar_presidentes', titulo: 'Comparar presidentes con contexto', descripcion: 'Cómo se movió un indicador con cada presidente, con las mismas reglas y el aviso de contexto.',
    entrada: z.object({ indicador: z.string().trim().max(120).optional().describe('El indicador: paro, deuda, vivienda... Vacío para la tabla resumen.') }),
    hacer: ({ indicador }) => pedir(`Usa \`comparar_presidentes\`${indicador ? ` para el indicador solicitado` : ''} y enséñame cómo quedó con cada presidente del Gobierno. Transmite el aviso de contexto que trae la respuesta y lo que le tocó a cada uno, y no digas quién gobernó mejor. ${CIERRE}`, { indicador }),
  },
  {
    nombre: 'explicar_un_dato', titulo: 'Explicar un dato', descripcion: 'Un indicador explicado: qué mide, cuánto vale, cómo ha cambiado y cómo queda frente a la UE.',
    entrada: z.object({ indicador: z.string().trim().min(1).max(120).describe('El indicador: «tasa de paro», «IPC», «deuda pública»...') }),
    hacer: ({ indicador }) => pedir(`Explícame el indicador solicitado: búscalo con \`buscar_indicadores\`, léelo con \`consultar_indicador\` y dime qué mide, cuánto vale ahora, cómo ha cambiado en un año y desde su máximo o mínimo, y cómo queda frente a la media de la UE si existe. Si aparece algún término técnico, acláralo con \`glosario\`. ${CIERRE}`, { indicador }),
  },
  {
    nombre: 'que_dice_la_prensa', titulo: '¿Qué dice la prensa?', descripcion: 'Cómo titula cada medio un asunto, con la orientación de cada uno según el CIS.',
    entrada: z.object({ asunto: z.string().trim().max(120).optional().describe('El asunto. Vacío para las noticias del día.') }),
    hacer: ({ asunto }) => pedir(`Usa \`titulares_de_prensa\`${asunto ? ` con el asunto indicado` : ''} y enséñame cómo titula cada medio${asunto ? ' ese asunto' : ' las noticias que cuentan más medios a la vez'}, ordenados por la orientación que les da el CIS y con el enlace a cada titular. No resumas las noticias ni valores a los medios: solo titulares, enlaces y la nota de orientación con su explicación.`, { asunto }),
  },
  {
    nombre: 'comprobar_un_texto', titulo: 'Comprobar las cifras de un texto', descripcion: 'Coteja las cifras de un artículo, un discurso o un informe con las series oficiales, una por una y con su periodo.',
    entrada: z.object({
      texto: z.string().trim().max(12000).optional().describe('El texto que hay que comprobar. Vacío si ya está en la conversación o en un archivo adjunto.'),
      fecha: z.string().trim().max(12).optional().describe('Cuándo se publicó o se dijo, AAAA-MM-DD.'),
    }),
    hacer: ({ texto, fecha }) => pedir([
      `Comprueba las cifras de ${texto ? 'este texto' : 'el texto que te he dado (el de la conversación o el archivo adjunto)'} con \`comprobar_cifras\`.`,
      '1) Léelo entero y saca cada afirmación que lleve una cifra sobre España, una comunidad, una provincia o un municipio: una fila por cifra, con la frase literal en `cita`. No resumas ni corrijas la frase.',
      '2) En cada fila pon qué mide (`dato`: «tasa de paro», «paro registrado», «IPC», «alquiler»; si el texto dice la estadística, búscala antes con `buscar_indicadores` y usa su identificador), el `valor` como número, la `unidad` tal como la da el texto, el `lugar` si no es España, y el `periodo` solo si el texto lo dice. Si la cifra es un cambio («sube un 12 % desde 2018»), `tipo: "variacion"` con `desde` y `sentido`. Si dice «más de», «casi» o «unos», ponlo en `matiz`. Si el texto nombra la estadística («según la EPA»), ponla en `fuente_citada`.',
      '3) Las causas, las opiniones, las previsiones, las promesas, los récords y los puestos en una clasificación van con `tipo: "otra"`: no se cotejan.',
      `4) Pasa \`fecha_del_texto\`${fecha ? ' con la fecha indicada' : ' si la sabes'}: un texto antiguo citaba el dato de entonces. No pongas en ningún campo quién lo dice ni de qué partido o medio es.`,
      '5) Enséñame el resultado en una tabla: la cita, el veredicto, nuestro dato con su periodo, la fuente y el enlace. No lo resumas en «verdadero» o «falso» ni pongas nota al texto: el veredicto es sobre cada cifra. «Sin dato» y «no comparable» no son errores del texto. Di también qué afirmaciones con cifras no has podido pasar y por qué.',
      CIERRE,
    ].join('\n'), { texto, fecha }),
  },
];

/** La guía de uso, también como documento para los programas que leen recursos. */
function guia() {
  return [
    `# ${SITE_NAME}: guía del servidor MCP`, '', INSTRUCCIONES, '', '## Herramientas', '',
    ...HERRAMIENTAS.map((h) => `- \`${h.nombre}\`: ${h.descripcion.split(' Úsalo para')[0].split(' / ')[0]}`), '',
    '## Licencia', '', `${LICENSE.name} (${LICENSE.url}) para la elaboración propia. Las fuentes de terceros conservan sus condiciones: en los estudios de OCU consulta los permisos por edición y canal; su contenido no adquiere automáticamente esa licencia. Cita la fuente original de cada dato y a ${SITE_NAME}.`, '',
    `Más: ${SITE}/mcp/ · ${SITE}/datos-abiertos/ · ${SITE}/metodologia/`,
  ].join('\n');
}

/**
 * El mismo esquema de zod, pero sin la cabecera `$schema` en el JSON Schema que se publica.
 * Gemini (y otros programas de Google) rechazan las herramientas que la traen; en MCP es opcional.
 */
function sinCabecera(esquema) {
  const std = esquema['~standard'];
  const limpio = (f) => (o) => { const { $schema, ...resto } = f(o); return resto; };
  return { '~standard': { ...std, jsonSchema: { input: limpio(std.jsonSchema.input), output: limpio(std.jsonSchema.output) } } };
}

function servidor(c) {
  const pet = peticiones.get(c.requestInfo) ?? null;
  const s = new McpServer(
    {
      name: 'como-va-espana', title: SITE_NAME, version: VERSION, websiteUrl: `${SITE}/mcp/`,
      description: 'Datos oficiales de España, con su fuente: más de 680 indicadores por municipio, provincia y comunidad y frente a la UE, balance de cada presidente, Gobierno, Congreso, elecciones, encuestas, CIS, leyes, Presupuestos y titulares de prensa.',
      icons: [{ src: `${SITE}/icon-192.png`, mimeType: 'image/png', sizes: ['192x192'] }, { src: `${SITE}/favicon.svg`, mimeType: 'image/svg+xml', sizes: ['any'] }],
    },
    {
      instructions: INSTRUCCIONES,
      // Las listas solo cambian con una publicación de la web.
      cacheHints: Object.fromEntries(['tools/list', 'prompts/list', 'resources/list', 'server/discover'].map((m) => [m, { ttlMs: HORA, cacheScope: 'public' }])),
    },
  );
  for (const h of HERRAMIENTAS) {
    const ui = CON_GRAFICA.has(h.nombre) ? { _meta: { ui: { resourceUri: APP }, 'ui/resourceUri': APP } } : {};
    s.registerTool(h.nombre, { title: h.titulo, description: h.descripcion, inputSchema: sinCabecera(h.entrada), ...(h.salida && h.copia ? { outputSchema: sinCabecera(h.salida) } : {}), annotations: { title: h.titulo, ...(h.abierta ? ABIERTA : LECTURA) }, ...ui }, (args) => ejecutar(h, args, pet));
  }
  for (const g of GUIONES) {
    if (g.entrada) s.registerPrompt(g.nombre, { title: g.titulo, description: g.descripcion, argsSchema: g.entrada }, (args) => g.hacer(args ?? {}));
    else s.registerPrompt(g.nombre, { title: g.titulo, description: g.descripcion }, () => g.hacer({}));
  }
  s.registerResource('guia', 'comovaespana://guia', { title: 'Guía de uso', description: 'Qué datos hay, qué herramienta sirve para cada cosa y cómo citar.', mimeType: 'text/markdown' }, (uri) => ({ contents: [{ uri: uri.href, mimeType: 'text/markdown', text: guia() }] }));
  s.registerResource('indicadores', 'comovaespana://indicadores', { title: 'Catálogo de indicadores', description: 'Todos los indicadores con su identificador, sección, unidad, frecuencia y fuente.', mimeType: 'application/json' }, async (uri) => {
    const ix = await cargarIndice({ env: entorno, origen: SITE });
    const lista = ix.lista.map((x) => ({ id: x.id, nombre: x.n, seccion: ix.secciones.get(x.s) ?? x.s, unidad: x.u, frecuencia: x.f, desde: x.t0, fuente: x.src, enlace: `${SITE}/indicador/${x.id}/` }));
    if (restringido(lista) || restringido(ix.actualizado)) throw new Error(AVISO_CONTENIDO);
    return { contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify({ actualizado: ix.actualizado, licencia: LICENSE.name, indicadores: lista }) }] };
  });
  s.registerResource('grafica', APP, { title: 'Gráfica de un indicador', description: 'La gráfica que se dibuja dentro del chat con la respuesta de `consultar_indicador` y `consultar_territorio`, con selector de años.', mimeType: APP_TIPO, _meta: { ui: APP_UI } }, async (uri) => ({
    contents: [{ uri: uri.href, mimeType: APP_TIPO, text: await leerApp(), _meta: { ui: APP_UI } }],
  }));
  return s;
}

const mcp = createMcpHandler(servidor, { maxRequestBodySize: MAX_ENTRADA, onerror: (e) => console.error('mcp', e?.message) });

// --- Uso ----------------------------------------------------------------------------------------------------

export const CONEXION = '(conexión)'; // no es una herramienta: cuenta los `initialize` (ver panel.js)
export const SIN_RESULTADO = '(sin resultado)'; // delante del nombre: búsquedas de esa herramienta que no encontraron nada
export const CON_ERROR = '(error)'; // delante del nombre: llamadas que devolvieron un aviso de error (lugar no encontrado, dato que no existe...)
export const CON_FALLO = '(fallo)'; // delante del nombre: llamadas que acabaron en una excepción del servidor
const CLIENTES = [[/claude/i, 'claude'], [/openai|chatgpt/i, 'chatgpt'], [/cursor/i, 'cursor'], [/vscode|copilot|visual studio/i, 'vscode'], [/gemini|google/i, 'google'], [/mistral|le ?chat/i, 'mistral'], [/inspector/i, 'inspector'], [/python|node|undici|curl|go-http|okhttp|axios/i, 'programa']];
const clienteDe = (ua) => CLIENTES.find(([re]) => re.test(ua ?? ''))?.[1] ?? 'otros';
let tabla = false;

/** Suma una llamada al contador del día. No guarda quién llama: ni dirección, ni consulta, ni respuesta. */
function apuntar(pet, herramienta) {
  if (!entorno?.DB || !pet) return;
  const dia = new Date().toISOString().slice(0, 10);
  const tarea = (async () => {
    if (!tabla) {
      await entorno.DB.prepare('CREATE TABLE IF NOT EXISTS mcp_uso (dia TEXT NOT NULL, herramienta TEXT NOT NULL, cliente TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, herramienta, cliente))').run();
      tabla = true;
    }
    await entorno.DB.prepare('INSERT INTO mcp_uso (dia, herramienta, cliente, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT(dia, herramienta, cliente) DO UPDATE SET n = n + 1').bind(dia, herramienta, pet.cliente).run();
  })().catch((e) => console.error('mcp uso', e?.message));
  pet.ctx?.waitUntil(tarea);
}

/** Cuenta cada `initialize` (un asistente que abre el servidor) como «(conexión)», con el programa que dice ser. */
function contarConexion(cuerpo, request, pet) {
  // Cuenta solo inicializaciones con la forma exigida por el protocolo, después de atender la petición.
  const ini = cuerpo;
  if (ini?.jsonrpc !== '2.0' || ini.method !== 'initialize' || !['string', 'number'].includes(typeof ini.id)) return;
  const p = ini.params;
  if (typeof p?.protocolVersion !== 'string' || !p.capabilities || typeof p.capabilities !== 'object' || Array.isArray(p.capabilities) || typeof p.clientInfo?.name !== 'string' || typeof p.clientInfo?.version !== 'string') return;
  const nombre = p.clientInfo.name.slice(0, 80);
  apuntar({ ...pet, cliente: clienteDe(`${nombre} ${request.headers.get('user-agent') ?? ''}`) }, CONEXION);
}

// --- Freno ---------------------------------------------------------------------------------------------------

// Un tope por dirección y minuto, en la memoria de cada proceso: frena a un programa desbocado sin guardar nada.
// Es alto a propósito: los asistentes en la nube (Claude, ChatGPT...) llegan todos desde unas pocas direcciones.
// Es un prefiltro local; control.js aplica después el presupuesto atómico compartido en D1.
const cuentas = new Map();
let ultimoMinuto = -1;
function cuentaLocal(ip, ahora) {
  if (!ip || ip === '127.0.0.1' || ip === '::1') return null;
  const min = Math.floor(ahora / 60_000);
  if (min !== ultimoMinuto) {
    for (const [k, c] of cuentas) if (c.min !== min) cuentas.delete(k);
    ultimoMinuto = min;
  }
  const c = cuentas.get(ip);
  if (c) return c;
  if (cuentas.size >= 5000) return { unidades: PRESUPUESTO_MCP.porMinuto };
  const nueva = { min, unidades: 0, rechazos: 0, externasAgotadas: false };
  cuentas.set(ip, nueva);
  return nueva;
}

// --- Entrada -------------------------------------------------------------------------------------------------

// Se admite a clientes sin Origin (escritorio y servidores). En navegador se comprueba
// el origen completo. MCP_ORIGENES permite añadir integraciones HTTPS sin cambiar el código.
const ORIGENES = new Set([SITE, 'https://chat.comovaespana.es', 'https://claude.ai', 'https://chatgpt.com', 'https://gemini.google.com']);
function permitido(origen, url, env) {
  if (origen === null || origen === url.origin && origen !== 'null' || ORIGENES.has(origen)) return true;
  try {
    const u = new URL(origen);
    return u.protocol === 'https:' && u.origin === origen && (env.MCP_ORIGENES ?? '').split(',').some(o => o.trim() === origen);
  } catch { return false; }
}
const CABECERAS_MCP = {
  'vary': 'Origin',
  'cache-control': 'no-store',
  'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, authorization, mcp-protocol-version, mcp-session-id, mcp-method, mcp-name, last-event-id',
  'access-control-expose-headers': 'mcp-session-id, mcp-protocol-version',
  'access-control-max-age': '86400',
};

/** Junta los mensajes de un flujo SSE (sin sesión: uno por petición) y los devuelve como JSON. */
async function sseAJson(r) {
  const mensajes = (await r.text()).split(/\r?\n\r?\n/).map((ev) => ev.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trimStart()).join('\n')).filter(Boolean);
  const headers = new Headers(r.headers);
  headers.set('content-type', 'application/json');
  headers.delete('content-length');
  if (!mensajes.length) return new Response(null, { status: 202, headers });
  const cuerpo = mensajes.length === 1 ? mensajes[0] : `[${mensajes.join(',')}]`;
  return new Response(cuerpo, { status: r.status, statusText: r.statusText, headers });
}

export { esRutaMcp } from '../rutas.js';

export async function rutasMcp(request, env, ctx, url) {
  // Una persona que abre la dirección en el navegador ve la página que explica cómo conectarlo.
  if (request.method === 'GET' || request.method === 'HEAD') {
    // Con la barra final es siempre la página (también para buscadores y vistas previas, que no piden HTML).
    const acepta = request.headers.get('accept') ?? '';
    const flujo = acepta.includes('text/event-stream');
    if (url.pathname === '/mcp/' && !flujo) return env.ASSETS.fetch(request);
    if (acepta.includes('text/html') && !flujo) return Response.redirect(new URL('/mcp/', url), 302);
  }
  const origen = request.headers.get('origin');
  if (!permitido(origen, url, env)) return new Response(null, { status: 403, headers: { vary: 'Origin', 'cache-control': 'no-store' } });
  const CORS = origen ? { ...CABECERAS_MCP, 'access-control-allow-origin': origen } : CABECERAS_MCP;
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  const ahora = Date.now();
  const cuenta = cuentaLocal(request.headers.get('cf-connecting-ip'), ahora);
  if (cuenta && (cuenta.unidades >= PRESUPUESTO_MCP.porMinuto || cuenta.rechazos >= PRESUPUESTO_MCP.porMinuto)) {
    return new Response(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Demasiadas peticiones seguidas. Espera un minuto.' } }), { status: 429, headers: { 'content-type': 'application/json', 'retry-after': '60', ...CORS } });
  }
  // Reservar una unidad mientras se lee el cuerpo, incluso para entradas que se descartan aquí.
  if (cuenta) cuenta.unidades++;
  let cuerpo = null;
  if (request.method === 'POST') {
    try {
      const bytes = await leerAcotado(request, MAX_ENTRADA);
      try { cuerpo = JSON.parse(new TextDecoder().decode(bytes)); } catch { /* el SDK explica el error JSON */ }
      request = new Request(request, { body: bytes });
    } catch (e) {
      if (!(e instanceof CuerpoGrande)) throw e;
      return new Response(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'El cuerpo supera el límite de 64 KiB.' } }), { status: 413, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS } });
    }
  }
  // Desde 2025-06-18 MCP utiliza un mensaje por petición. No delegar al modo
  // de compatibilidad del SDK una agrupación sin una reserva individual de cuota.
  if (Array.isArray(cuerpo)) {
    return Response.json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Envía un solo mensaje MCP por petición.' } }, { status: 400, headers: CORS });
  }
  const externa = cuerpo?.method === 'tools/call' && HERRAMIENTAS.some((h) => h.abierta && h.nombre === cuerpo.params?.name);
  const peso = externa ? PRESUPUESTO_MCP.costeExterna : 1;
  try {
    if ((externa && cuenta?.externasAgotadas) || !await permitirMcp(env, request, peso, ahora)) {
      if (cuenta) {
        cuenta.rechazos++;
        if (externa) {
          // Pueden quedar de una a cinco unidades que aún sirven para consultas sencillas.
          cuenta.unidades--;
          cuenta.externasAgotadas = true;
        } else {
          cuenta.unidades = PRESUPUESTO_MCP.porMinuto;
        }
      }
      return new Response(JSON.stringify({ jsonrpc: '2.0', id: cuerpo?.id ?? null, error: { code: -32000, message: 'El saldo de este minuto no alcanza para esta consulta. Espera al siguiente minuto.' } }), { status: 429, headers: { 'content-type': 'application/json', 'retry-after': '60', 'cache-control': 'no-store', ...CORS } });
    }
    if (cuenta) cuenta.unidades += peso - 1;
  } catch (e) {
    console.error('mcp control', e?.message);
    return new Response(JSON.stringify({ jsonrpc: '2.0', id: cuerpo?.id ?? null, error: { code: -32000, message: 'El control de capacidad no está disponible. Inténtalo dentro de un momento.' } }), { status: 503, headers: { 'content-type': 'application/json', 'retry-after': '60', 'cache-control': 'no-store', ...CORS } });
  }
  // Aplicar la cuota también a las peticiones rechazadas. Antes del SDK,
  // para que tampoco un error de validación devuelva fragmentos de la entrada.
  if (['tools/call', 'prompts/get', 'resources/read'].includes(cuerpo?.method) && restringido(cuerpo.params)) {
    const id = cuerpo.id;
    const valido = typeof id === 'number' || (typeof id === 'string' && !restringido(id));
    return Response.json({jsonrpc:'2.0', id:valido ? id : null, error:{code:-32602, message:AVISO_CONTENIDO}}, {headers:CORS});
  }
  entorno = env;
  const pet = { ctx, cliente: clienteDe(request.headers.get('user-agent')) };
  peticiones.set(request, pet);
  // La norma pide al programa que acepte JSON y flujo (SSE) a la vez, y el SDK responde 406 si falta uno.
  // Algunos programas mandan solo uno de los dos: se le pide al SDK con los dos y, si el
  // programa solo quería JSON, se le devuelve el mensaje en JSON.
  const acepta = request.headers.get('accept') ?? '';
  const soloJson = request.method === 'POST' && !acepta.includes('text/event-stream');
  if (request.method === 'POST' && !(acepta.includes('application/json') && acepta.includes('text/event-stream'))) {
    const h = new Headers(request.headers);
    h.set('accept', 'application/json, text/event-stream');
    request = new Request(request, { headers: h });
    peticiones.set(request, pet);
  }
  let r = await mcp.fetch(request);
  if (r.ok) contarConexion(cuerpo, request, pet);
  if (soloJson && (r.headers.get('content-type') ?? '').startsWith('text/event-stream')) r = await sseAJson(r);
  const headers = new Headers(r.headers);
  headers.delete('access-control-allow-origin');
  for (const [k, v] of Object.entries(CORS)) {
    if (k === 'vary') headers.append(k, v);
    else headers.set(k, v);
  }
  headers.set('cache-control', 'no-store');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers });
}
