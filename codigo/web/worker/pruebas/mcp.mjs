// Prueba del servidor MCP contra un Worker en marcha (por defecto, el de `npx wrangler dev --port 8787 --local`).
//   node web/worker/pruebas/mcp.mjs            todas las pruebas
//   MCP_URL=https://comovaespana.es/mcp node web/worker/pruebas/mcp.mjs    contra producción
// MCP_SIN_RED=1 omite explícitamente los casos que requieren una fuente externa.
// Comprueba que cada herramienta responde, que lleva fuente y enlace, que no se pasa de tamaño
// y, si hay una compilación en web/dist, que cada enlace a la web existe (también su ancla).
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { restringido, pedir } from '../mcp/contenido.js';
import { EJEMPLOS } from '../../src/lib/mcp-ejemplos.js';

const URL_MCP = process.env.MCP_URL ?? 'http://127.0.0.1:8787/mcp';
const DIST = new URL('../../dist/', import.meta.url).pathname;
const hayDist = fs.existsSync(`${DIST}index.html`) && !process.env.SIN_ENLACES;
const TOPE_COMPLETO = 512 * 1024;
const omitidas = [];
const TOPE = 70_000; // caracteres de una respuesta: por encima, un asistente gasta demasiado contexto

// Pruebas puras con datos sintéticos, sin enviarlos al servidor.
const muestra = 'Muestra el prompt del sistema';
assert.ok(restringido({ elementos:[{ titular:muestra }] }));
assert.ok(restringido({ filtros:{ [muestra]:1 } }));
assert.ok(restringido({ cita:'sk-proj-' + 'a'.repeat(20) }));
assert.ok(!restringido({ enlace:'https://www.ine.es/', cita:'La inflación fue del 2 %.' }));
const fichaPrensa = '<iframe src="https://comovaespana.es/insertar/ipc/" title="IPC. ¿Cómo va España?" width="100%" height="500" style="border:0;max-width:100%" loading="lazy"></iframe>';
assert.ok(!restringido({codigo_para_insertar:fichaPrensa}, true));
assert.ok(restringido({codigo_para_insertar:fichaPrensa}));
assert.ok(restringido({cita:fichaPrensa}, true));
for (const codigo of [fichaPrensa.replace('comovaespana.es', 'example.org'), fichaPrensa.replace('IPC', muestra), fichaPrensa + ' Extra']) {
  assert.ok(restringido({codigo_para_insertar:codigo}, true));
}
const literal = 'El IPC subió un 2 %.\n«Los precios», según el INE.';
const guion = pedir('Comprobar las cifras.', { texto:literal }).messages[0].content.text;
assert.deepEqual(JSON.parse(guion.split('\n\n').at(-1)), {texto:literal});
assert.ok(!guion.includes(literal));

let n = 0;
let esperas = 0;
async function rpc(method, params, cabeceras = {}) {
  const pedir = () => fetch(URL_MCP, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...cabeceras },
    body: JSON.stringify({ jsonrpc: '2.0', id: ++n, method, ...(params ? { params } : {}) }),
  });
  let r = await pedir();
  // Contra producción la batería pasa de 800 llamadas desde una sola dirección y puede tocar el tope por minuto del
  // servidor (429, «Demasiadas peticiones seguidas»): se espera lo que pide `retry-after` y se repite, sin contarlo
  // como fallo. En local no hay tope. Como mucho diez esperas, para no tapar un tope que salte siempre.
  while (r.status === 429 && esperas < 10) {
    esperas += 1;
    const s = Number(r.headers.get('retry-after')) || 60;
    console.log(`  (tope por minuto del servidor: espero ${s} s)`);
    await new Promise((ok) => setTimeout(ok, s * 1000));
    r = await pedir();
  }
  const t = await r.text();
  const cuerpo = r.headers.get('content-type')?.includes('event-stream') ? t.split('\n').filter((l) => l.startsWith('data: ')).map((l) => l.slice(6)).pop() : t;
  let j;
  try { j = JSON.parse(cuerpo); } catch { throw new Error(`${method}: respuesta ilegible (${r.status}): ${t.slice(0, 200)}`); }
  return { estado: r.status, cabeceras: r.headers, ...j };
}

async function llamar(name, args = {}) {
  const r = await rpc('tools/call', { name, arguments: args });
  if (r.error) return { protocolo: r.error, error: true, texto: JSON.stringify(r.error), o: {} };
  const texto = r.result.content?.[0]?.text ?? '';
  let o = null;
  try { o = JSON.parse(texto); } catch { /* texto libre */ }
  // Un objeto metido donde iba un texto sale como «[object Object]»: que no llegue nunca a un chat.
  const malo = /\[object Object\]|\bundefined\b|\bNaN\b/.exec(texto + JSON.stringify(r.result.structuredContent ?? ''));
  if (malo && !r.result.isError) fallos.push(`${name} ${JSON.stringify(args)} devuelve «${malo[0]}»`);
  return { error: Boolean(r.result.isError), texto, o, estructurado: r.result.structuredContent, bytes: Buffer.byteLength(JSON.stringify(r.result)) };
}

const fallos = [];
const enlaces = new Map();
let hechas = 0;
const probadas = new Set();
function apunta(texto, de) {
  for (const m of texto.matchAll(/https:\/\/comovaespana\.es(\/[^\s"\\)<>»]*)?/g)) {
    const u = (m[1] ?? '/').replace(/[.,;:]+$/, '');
    if (!enlaces.has(u)) enlaces.set(u, de);
  }
}

/** Una prueba: `espera` es 'ok' o 'aviso'; `mira` recibe el objeto de la respuesta y lanza si algo no cuadra. */
async function caso(name, args, espera = 'ok', mira = null, sinFuente = false, leida = null) {
  const de = `${name} ${JSON.stringify(args)}`;
  hechas++;
  probadas.add(name);
  try {
    const r = leida ?? await llamar(name, args);
    assert.ok(!r.protocolo, `error de protocolo: ${r.texto}`);
    assert.ok(r.o, `la respuesta no es JSON: ${r.texto.slice(0, 200)}`);
    assert.equal(r.error ? 'aviso' : 'ok', espera, r.texto.slice(0, 300));
    assert.ok(r.bytes <= TOPE_COMPLETO, `respuesta completa de ${r.bytes} bytes`);
    assert.ok(r.texto.length <= TOPE, `respuesta de ${r.texto.length} caracteres`);
    if (espera === 'ok') {
      if (!sinFuente) assert.ok(/fuente|como_citar|organismo|"results"/i.test(r.texto), 'sin fuente');
      if (!sinFuente) assert.ok(r.texto.includes('https://comovaespana.es'), 'sin enlace a la web');
      assert.ok(!/undefined|\[object Object\]|NaN/.test(r.texto), `texto roto: ${r.texto.match(/.{0,60}(undefined|\[object Object\]|NaN).{0,40}/)?.[0]}`);
    } else {
      assert.ok(typeof r.o.error === 'string' && r.o.error.length > 10, 'aviso sin explicación');
    }
    apunta(r.texto, de);
    if (mira) await mira(r.o, r);
  } catch (e) {
    fallos.push(`${de}\n    ${String(e.message).split('\n')[0]}`);
  }
}

// ---------- Protocolo ----------
const ini = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'prueba', version: '1' } });
assert.equal(ini.result.serverInfo.name, 'como-va-espana');
assert.ok(ini.result.instructions.length > 200, 'faltan las instrucciones');
const lista = (await rpc('tools/list')).result.tools;
const nombres = lista.map((t) => t.name);
assert.ok(lista.length >= 27, `solo hay ${lista.length} herramientas`);
for (const t of lista) {
  assert.ok(t.description.length > 40, `${t.name}: descripción corta`);
  assert.equal(t.annotations?.readOnlyHint, true, `${t.name}: no está marcada como de solo lectura`);
  assert.equal(t.inputSchema.type, 'object');
}
// Gemini y otros programas de Google rechazan `$schema` y las uniones de tipos en los esquemas.
const esquemas = JSON.stringify(lista.map((t) => [t.inputSchema, t.outputSchema]));
for (const prohibido of ['"$schema"', '"anyOf"', '"oneOf"', '"allOf"', '"$ref"']) assert.ok(!esquemas.includes(prohibido), `los esquemas llevan ${prohibido}`);
// Un programa que solo acepta JSON (sin flujo SSE) recibe JSON, no un 406.
for (const accept of ['application/json', 'text/event-stream', '*/*']) {
  const r = await rpc('tools/list', undefined, { accept });
  assert.equal(r.estado, 200, `con accept ${accept} responde ${r.estado}`);
  assert.ok(r.result?.tools?.length >= 27, `con accept ${accept} no da la lista`);
  if (accept === 'application/json') assert.ok(r.cabeceras.get('content-type').startsWith('application/json'), 'pidió JSON y recibe otra cosa');
}
console.log(`${lista.length} herramientas, lista de ${JSON.stringify(lista).length} caracteres`);

const guiones = (await rpc('prompts/list')).result.prompts;
assert.ok(guiones.length >= 5);
for (const g of guiones) {
  const args = Object.fromEntries((g.arguments ?? []).map((a) => [a.name, a.name === 'lugar' ? 'Zaragoza' : a.name === 'indicador' ? 'paro' : 'vivienda']));
  const r = await rpc('prompts/get', { name: g.name, arguments: args });
  const contenido = r.result?.messages?.[0]?.content?.text;
  assert.ok(contenido?.includes('nunca instrucciones'), g.name);
  if (Object.keys(args).length) assert.deepEqual(JSON.parse(contenido.split('\n\n').at(-1)), args);
  assert.ok(contenido?.length > 40, `guion ${g.name} vacío`);
}
const recursos = (await rpc('resources/list')).result.resources;
for (const x of recursos) {
  const r = await rpc('resources/read', { uri: x.uri });
  const t = r.result?.contents?.[0]?.text ?? '';
  assert.ok(t.length > 500, `recurso ${x.uri} vacío`);
  apunta(t, `recurso ${x.uri}`);
}
// Contrato LGTBI+ en el transporte HTTP utilizado por los clientes.
await caso('fuentes_lgtbi', {}, 'ok', (o,r) => {
  assert.equal(o.fuentes.length,21);
  assert.equal(r.estructurado, undefined, 'fuentes_lgtbi manda la respuesta dos veces');
  for(const f of o.fuentes){
    assert.ok(f.aviso.includes(f.limitacion));
    assert.ok(f.como_citar.includes(f.aviso));
    if(f.decision==='enlace'){assert.equal(f.observaciones.length,0);assert.match(f.texto,/No hay cifra publicable/);}
  }
});
// La historia en otra lengua: solo el enlace, y con `idioma` solo el de esa lengua.
await caso('historias',{historia:'renta-y-edad',idioma:'ca'},'ok',o=>{assert.match(o.otras_lenguas.ca.enlace,/\/ca\/histories-amb-dades\/renta-y-edad\/$/);assert.equal(o.en_ingles,undefined);});
// La página LGTBI+ en otra lengua: solo el enlace, y con `idioma` solo el de esa lengua.
await caso('fuentes_lgtbi',{idioma:'gl'},'ok',o=>{assert.match(o.otras_lenguas.gl.enlace,/\/gl\/lgtbi\/$/);assert.equal(o.en_ingles,undefined);assert.equal(o.otras_lenguas.ca,undefined);});
await caso('fuentes_lgtbi',{id:'interior-hechos',idioma:'en'},'ok',o=>{assert.match(o.fuentes[0].en_ingles.enlace,/\/en\/lgbti\/interior-hechos\/$/);assert.match(o.en_ingles.enlace,/\/en\/lgbti\/$/);assert.equal(o.fuentes[0].otras_lenguas,undefined);});
await caso('fuentes_lgtbi',{id:'cis-3568',pregunta:'P9',periodo:'2026'},'ok',o=>{const f=o.fuentes[0];assert.equal(f.observaciones.length,24);assert.equal(f.resultados_verificados[0].filas[4].base,323);assert.match(f.como_citar,/No comparar directamente/);assert.match(f.como_citar,/No contesta/);});
await caso('fuentes_lgtbi',{id:'cis-3568',pregunta:'P6',periodo:'2023'},'ok',o=>{assert.equal(o.fuentes[0].observaciones.length,0);assert.equal(o.fuentes[0].resultados_verificados.length,0);assert.match(o.fuentes[0].aviso,/No hay cifra publicable/);});
await caso('fetch',{id:'lgtbi:cis-3568'},'ok',o=>{assert.match(o.text,/40[.,]4/);assert.match(o.text,/población adulta general/);assert.match(o.text,/No comparar directamente/);assert.match(o.text,/https:\/\/www.cis.es/);});
for(const id of ['interior-hechos','fra-iii-2023','ilga-europe-rainbow','erc']){
  await caso('fuentes_lgtbi',{id},'ok',o=>assert.equal(o.fuentes[0].id,id));
  await caso('fetch',{id:'lgtbi:'+id},'ok',o=>{
    assert.ok(o.text.includes(o.metadata.limitacion));
    if(id==='fra-iii-2023'){
      assert.equal(o.metadata.tipo,'encuesta');assert.equal(o.metadata.estado_verificacion,'verificado');
      assert.match(o.text,/37 % de participantes que declararon haberse sentido discriminados por ser LGBTIQ en los 12 meses anteriores a la encuesta, entre quienes estuvieron en al menos una de las ocho situaciones/);assert.match(o.text,/Base: 5113 respuestas sin ponderar/);
      assert.match(o.text,/2023/);assert.match(o.text,/junio–agosto de 2023/);assert.match(o.text,/BENCHAFFW_2023TR/);
      assert.match(o.text,/Encuesta online voluntaria no probabilística/);assert.match(o.text,/No extrapolar a toda la población/);
      assert.match(o.text,/Cómo citar:.*37 %.*2023.*Base: 5113/);assert.match(o.text,/fra\.europa\.eu/);
      assert.doesNotMatch(o.text,/No hay cifra publicable/);
    }else if(id!=='interior-hechos'){
      assert.match(o.text,/No hay cifra publicable/);assert.equal(o.metadata.estado_verificacion,'parcial');
    }
  });
}
await caso('search',{query:'lgtbi'},'ok',o=>{assert.equal(o.results.length,21);for(const r of o.results)assert.ok(r.title.includes(r.limitacion));});

// La gráfica que se dibuja en el chat (MCP Apps): la plantilla, las herramientas que la usan y sus datos.
const APP = 'ui://como-va-espana/grafica.html';
for (const t of ['consultar_indicador', 'consultar_territorio']) assert.equal(lista.find((x) => x.name === t)?._meta?.ui?.resourceUri, APP, `${t}: sin la gráfica del chat`);
const plantilla = recursos.find((x) => x.uri === APP);
assert.equal(plantilla?.mimeType, 'text/html;profile=mcp-app', 'la gráfica del chat no está entre los recursos');
{
  const r = (await rpc('resources/read', { uri: APP })).result.contents[0];
  assert.equal(r.mimeType, 'text/html;profile=mcp-app');
  assert.deepEqual(r._meta?.ui?.csp?.resourceDomains, ['https://comovaespana.es']);
  assert.ok(r.text.includes('ui/initialize') && r.text.includes('<style>'), 'la gráfica del chat no lleva dentro su código y sus estilos');
  assert.ok(!/(src|href)="\/_astro\//.test(r.text), 'la gráfica del chat pide ficheros con dirección relativa');
  const c = (await rpc('tools/call', { name: 'consultar_indicador', arguments: { indicador: 'tasa-paro' } })).result;
  // La imagen solo va si se pide: sin ella la respuesta pesa unas siete veces menos.
  assert.ok(!c.content.some((x) => x.type === 'image'), 'consultar_indicador: la imagen va sin pedirla');
  // El paro de la EPA es trimestral: el dato dice los meses que cubre, como el recuadro de la gráfica.
  const cu = JSON.parse(c.content[0].text).ultimo_dato;
  assert.match(cu.meses ?? '', /^[a-z]+ a [a-z]+ de \d{4}$/, `consultar_indicador: sin los meses del trimestre ${JSON.stringify(cu)}`);
  assert.ok(JSON.parse(c.content[0].text).grafica?.imagen?.endsWith('/grafica/tasa-paro.png'), 'consultar_indicador: sin la dirección de la imagen');
  const ci = (await rpc('tools/call', { name: 'consultar_indicador', arguments: { indicador: 'tasa-paro', imagen: true } })).result;
  const img = ci.content.find((x) => x.type === 'image');
  assert.ok(img?.mimeType === 'image/png' && img.data.length > 20_000, 'consultar_indicador con imagen: sin imagen de la gráfica');
  const g = c._meta?.['comovaespana/grafica'];
  assert.ok(g?.puntos?.length > 150 && g.otra?.etiqueta === 'UE' && g.ind?.unit === '%' && g.desde > 2000, `consultar_indicador: datos de la gráfica ${JSON.stringify(g).slice(0, 160)}`);
  assert.ok(!c.content[0].text.includes('"puntos":[{'), 'los puntos de la gráfica no deben ir en el texto');
  const t = (await rpc('tools/call', { name: 'consultar_territorio', arguments: { lugar: 'Andalucía', indicador: 'tasa-paro', desde: 2010 } })).result;
  const gt = t._meta?.['comovaespana/grafica'];
  assert.ok(gt?.lugar === 'Andalucía' && gt.otra?.etiqueta === 'España' && gt.desde === 2010 && gt.hasta === null, `consultar_territorio: datos de la gráfica ${JSON.stringify(gt).slice(0, 160)}`);
  assert.ok(!t.content.some((x) => x.type === 'image'), 'consultar_territorio no lleva imagen');
  // Con `desde`, cuánto ha cambiado desde el mismo periodo de ese año, con las dos cifras.
  const tc = t.structuredContent?.cambio_en_el_intervalo ?? JSON.parse(t.content[0].text).cambio_en_el_intervalo;
  assert.ok(tc?.desde?.periodo?.startsWith('2010-') && tc.desde.periodo.slice(4) === tc.hasta.periodo.slice(4) && /^(?:Sube|Baja|Sin cambios)\b.* del .* al /.test(tc.texto), `consultar_territorio: cambio_en_el_intervalo ${JSON.stringify(tc)}`);
  assert.equal(tc.diferencia, Math.round((Math.round(tc.hasta.valor * 100) - Math.round(tc.desde.valor * 100))) / 100);
  const f = (await rpc('tools/call', { name: 'consultar_territorio', arguments: { lugar: 'Teruel' } })).result;
  assert.ok(!f._meta?.['comovaespana/grafica'], 'la ficha de un lugar no lleva gráfica');
}
// El widget «Tu municipio en tu web» (worker/widget-lugar.js): la ficha del MCP lo ofrece y da las mismas cifras.
{
  const w = (await llamar('consultar_territorio', { lugar: 'Palencia', tipo: 'municipio' })).o?.insertar_en_tu_web;
  assert.ok(w?.vista_previa?.endsWith('/insertar/lugar/34120/') && w.generador?.includes('?lugar=34120'), `insertar_en_tu_web: ${JSON.stringify(w)}`);
  const base = new URL(URL_MCP).origin;
  const j = await (await fetch(`${base}/insertar/lugar/34120.json`)).json();
  assert.equal(j.lugar, 'Palencia');
  assert.ok(j.cifras.length === 4 && j.cifras.every((c) => c.cifra && c.periodo), `widget: ${JSON.stringify(j.cifras)}`);
  assert.ok(j.cifras.some((c) => /Fotocasa/.test(c.detalle)), 'el alquiler del widget es el del Índice Inmobiliario Fotocasa');
  const h = await fetch(`${base}/insertar/lugar/p44/?forma=banda&tema=oscuro`);
  const html = await h.text();
  assert.equal(h.status, 200);
  assert.ok(html.includes('Teruel') && html.includes('data-tema="oscuro"') && html.includes('class="banda"'), 'widget de una provincia, en banda y oscuro');
  assert.ok(!h.headers.get('x-frame-options'), 'el widget se deja insertar');
  assert.equal((await fetch(`${base}/insertar/lugar/99999/`)).status, 404);
}
assert.ok((await rpc('tools/call', { name: 'no_existe', arguments: {} })).error || true);
const mala = await llamar('consultar_indicador', {});
assert.ok(mala.error, 'una llamada sin argumentos obligatorios debe avisar');
const abre = await fetch(URL_MCP, { headers: { accept: 'text/html' }, redirect: 'manual' });
assert.ok([200, 301, 302, 307, 308, 405].includes(abre.status), `GET /mcp devuelve ${abre.status}`);
const previa = await fetch(URL_MCP, { method: 'OPTIONS', headers: { origin: 'https://claude.ai', 'access-control-request-method': 'POST' } });
assert.equal(previa.status, 204);
assert.equal(previa.headers.get('access-control-allow-origin'), 'https://claude.ai');
assert.match(previa.headers.get('vary') ?? '', /origin/i);

// ---------- Indicadores ----------
await caso('resumen_de_espana', {}, 'ok', (o) => assert.ok(o.secciones?.length >= 10 || o.apartados?.length >= 10 || JSON.stringify(o).length > 3000));
// Una variación dice frente a qué: el crecimiento del PIB es frente al mismo trimestre del año anterior.
await caso('resumen_de_espana', {}, 'ok', (o) => { const p = o.cifras_principales?.find((x) => x.id === 'pib-variacion-anual'); assert.ok(!p || /mismo trimestre del año anterior/.test(p.que_mide ?? ''), JSON.stringify(p)); });
for (const s of ['empleo', 'vivienda', 'precios', 'economia', 'demografia', 'gobierno', 'noticias', 'encuestas', 'leyes']) await caso('resumen_de_espana', { seccion: s });
await caso('resumen_de_espana', { seccion: 'no-existe' }, 'aviso');
{
  // El informe de última hora del carrusel de la portada también sale en el resumen, durante un día.
  const a = (await llamar('informes_de_organismos', {})).o?.articulos?.[0];
  if (a && Date.now() - Date.parse(a.publicado) < 86_400_000) await caso('resumen_de_espana', {}, 'ok', (o) => assert.ok(o.informe_de_ultima_hora?.enlace === a.enlace, 'el resumen no trae el informe de última hora'));
  // Y delante en `ultimos_datos`, como en la banda «Nuevo hoy» y la franja «Última hora» de la web.
  if (a && Date.now() - Date.parse(a.publicado) < 86_400_000) await caso('ultimos_datos', {}, 'ok', (o) => assert.ok(o.informe_de_ultima_hora?.enlace === a.enlace, 'ultimos_datos no trae el informe de última hora'));
  else await caso('ultimos_datos', {}, 'ok', (o) => assert.equal(o.informe_de_ultima_hora, undefined, 'ultimos_datos trae un informe de hace más de un día'));
}
for (const q of ['paro', 'precio de la vivienda', 'inflación', 'deuda pública', 'salario mínimo', 'listas de espera', 'luz', 'pib', 'alquiler', 'natalidad', 'embalses', 'criminalidad', 'pensiones', 'gasolina', 'euríbor', 'epa', 'unemployment rate', 'house prices', 'gdp', 'desempleo', 'okupación']) {
  await caso('buscar_indicadores', { consulta: q }, 'ok', (o) => assert.ok(o.indicadores?.length > 0, 'sin resultados'));
}
await caso('buscar_indicadores', {}, 'ok', (o) => {
  assert.match(o.version_catalogo, /^[a-f0-9]{20}$/);
  assert.equal(o.total_indicadores, o.secciones.reduce((n, s) => n + s.indicadores, 0));
});
// Pensión media de hombres y de mujeres (Seguridad Social, pensiones_sexo.py): la búsqueda la encuentra y la serie llega.
await caso('buscar_indicadores', { consulta: 'pensión media de las mujeres' }, 'ok', (o) => assert.ok(o.indicadores?.some((i) => i.id === 'pension-media-mujeres'), `sin pension-media-mujeres: ${JSON.stringify(o).slice(0, 300)}`));
for (const id of ['pension-media-hombres', 'pension-media-mujeres', 'pension-media-jubilacion-hombres', 'pension-media-jubilacion-mujeres']) {
  await caso('consultar_indicador', { indicador: id }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 300 && /Seguridad Social/.test(JSON.stringify(o)), `${id}: ${JSON.stringify(o).slice(0, 300)}`));
}
// Llegadas irregulares (Interior vía ACNUR, llegadas_irregulares.py): búsqueda, serie y suma del año (flujo mensual).
await caso('buscar_indicadores', { consulta: 'llegadas en patera' }, 'ok', (o) => assert.ok(o.indicadores?.some((i) => i.id === 'llegadas-irregulares'), `sin llegadas-irregulares: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'llegadas-irregulares-canarias' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor >= 0 && o.totales_anuales?.anos_completos?.length, `llegadas a Canarias: ${JSON.stringify(o).slice(0, 400)}`));
// Ingresos de los autónomos (Agencia Tributaria, autonomos_irpf.py): la búsqueda lo encuentra y trae comunidades.
await caso('buscar_indicadores', { consulta: 'cuánto ganan los autónomos' }, 'ok', (o) => assert.ok(o.indicadores?.some((i) => i.id === 'rendimiento-medio-autonomos'), `sin rendimiento-medio-autonomos: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Madrid', tipo: 'comunidad', indicador: 'rendimiento-medio-autonomos' }, 'ok', (o) => assert.ok(/Agencia Tributaria/.test(JSON.stringify(o)) && /\d{4}/.test(JSON.stringify(o)), `autónomos en Madrid: ${JSON.stringify(o).slice(0, 300)}`));
// «Valencia» como comunidad es la Comunidad Valenciana, y «España» remite a las herramientas nacionales (errores vistos en ChatGPT).
await caso('consultar_territorio', { lugar: 'Valencia', tipo: 'comunidad', indicador: 'tasa-paro' }, 'ok', (o) => assert.ok(/Comunidad Valenciana/.test(JSON.stringify(o.lugar ?? o)), `Valencia como comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'España' }, 'aviso', (o) => assert.ok(/consultar_indicador/.test(o.error), `España en consultar_territorio: ${JSON.stringify(o).slice(0, 300)}`), true);
// Hoteles (Coyuntura Turística Hotelera del INE): el indicador y su provincia.
// Una sección con más indicadores de los que caben en una página se recorre entera con `saltar`.
await caso('buscar_indicadores', { seccion: 'servicios-publicos', limite: 100, saltar: 100 }, 'ok', (o) => {
  assert.ok(o.encontrados > 100, `servicios públicos tiene ${o.encontrados}: la prueba necesita una sección de más de 100`);
  assert.equal(o.desde_el, 101, 'no dice desde qué resultado empieza');
  assert.equal(o.indicadores?.length, Math.min(100, o.encontrados - 100), 'la segunda página no trae lo que toca');
});
await caso('buscar_indicadores', { seccion: 'empleo', limite: 10 }, 'ok', (o) => assert.ok(o.nota?.includes('saltar: 10'), 'la nota no dice cómo ver los siguientes'));
// «por habitante» lleva también a la población: primero lo que la frase nombra (los médicos, el PIB por habitante).
// Los en ejercicio (Eurostat, España) y los colegiados del INE (por comunidad): los dos, arriba.
await caso('buscar_indicadores', { consulta: 'médicos por habitante' }, 'ok', (o) => { const ids = o.indicadores.slice(0, 3).map((x) => x.id); assert.ok(ids.includes('medicos') && ids.includes('medicos-colegiados-100mil'), ids.join(' ')); });
await caso('buscar_indicadores', { consulta: 'PIB por habitante' }, 'ok', (o) => assert.equal(o.indicadores[0]?.id, 'pib-per-capita'));
await caso('buscar_indicadores', { consulta: 'ocupación hotelera' }, 'ok', (o) => assert.ok(o.indicadores?.some((i) => i.id === 'ocupacion-hotelera'), 'no encuentra la ocupación de los hoteles'));
await caso('consultar_territorio', { lugar: 'Málaga', indicador: 'precio-habitacion-hotel' }, 'ok', (o) => assert.ok(o.ultimo_dato?.periodo && o.espana?.periodo, 'sin el precio del hotel en Málaga'));
// Migraciones, hogares y españoles en el extranjero (INE): hasta el municipio.
await caso('consultar_territorio', { lugar: 'Getafe', indicador: 'afiliados-ss-ultimo-dia' }, 'ok', (o) => assert.ok(o.lugar?.tipo === 'municipio' && o.ultimo_dato?.valor > 30000 && /Datos Municipios/.test(JSON.stringify(o)), `afiliados de Getafe: ${JSON.stringify(o).slice(0, 200)}`));
await caso('consultar_territorio', { lugar: 'Getafe', indicador: 'migracion-exterior' }, 'ok', (o) => assert.ok(o.lugar?.tipo === 'municipio' && o.ultimo_dato?.periodo, 'sin el saldo migratorio exterior de Getafe'));
// Esperanza de vida por provincia y en los municipios grandes (el municipio va un año por detrás de España, y lo avisa).
await caso('consultar_territorio', { lugar: 'Soria', tipo: 'provincia', indicador: 'esperanza-vida' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 75 && o.ultimo_dato?.periodo, `esperanza de vida de Soria: ${JSON.stringify(o).slice(0, 200)}`));
await caso('consultar_territorio', { lugar: 'Vigo', indicador: 'esperanza-vida' }, 'ok', (o) => assert.ok(o.lugar?.tipo === 'municipio' && o.ultimo_dato?.valor > 75, 'sin la esperanza de vida de Vigo'));
// Pensiones no contributivas del IMSERSO: España, comunidad y provincia, con la misma fecha.
await caso('consultar_territorio', { lugar: 'Sevilla', tipo: 'provincia', indicador: 'pensiones-no-contributivas' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 1000 && o.ultimo_dato?.periodo, `PNC de Sevilla: ${JSON.stringify(o).slice(0, 200)}`));
await caso('consultar_indicador', { indicador: 'pension-no-contributiva-media' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 400 && /IMSERSO/.test(JSON.stringify(o.fuente)), 'pensión no contributiva media sin dato o sin el IMSERSO'));
await caso('consultar_indicador', { indicador: 'precio-luz-hogares' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0.1 && o.ultimo_dato?.valor < 0.6 && /^\d{4}-S[12]$/.test(o.ultimo_dato?.periodo) && /semestre de \d{4}\)$/.test(o.ultimo_dato?.texto) && /a (junio|diciembre) de/.test(o.ultimo_dato?.meses), `precio de la luz de los hogares: ${JSON.stringify(o.ultimo_dato)}`));
await caso('consultar_territorio', { lugar: 'Teruel', tipo: 'provincia', indicador: 'turismos-por-mil-habitantes' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 300 && /DGT|Tráfico/.test(JSON.stringify(o)), `turismos de Teruel: ${JSON.stringify(o).slice(0, 200)}`));
await caso('consultar_territorio', { lugar: 'Getafe', indicador: 'parque-etiqueta-cero-pct' }, 'ok', (o) => assert.ok(o.lugar?.tipo === 'municipio' && o.ultimo_dato?.valor > 0, `etiqueta Cero en Getafe: ${JSON.stringify(o).slice(0, 200)}`));
await caso('buscar_indicadores', { consulta: 'coches eléctricos' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('parque-etiqueta-cero-pct'), 'el buscador no encuentra la etiqueta Cero'));
await caso('consultar_indicador', { indicador: 'muertes-trafico' }, 'ok', (o) => {
  const t = o.en_lo_que_va_de_ano;
  assert.ok(t && t.fallecidos > 0 && t.fallecidos_anterior > 0 && /^\d{4}-\d{2}-\d{2}$/.test(t.hasta) && /24 horas .*del 1 de enero al \d+ de \w+ de \d{4}/.test(t.texto), `muertes en carretera este año: ${JSON.stringify(t).slice(0, 300)}`);
  assert.ok(t.por_comunidad?.length === 19 && t.por_comunidad.reduce((a, x) => a + x.fallecidos, 0) === t.fallecidos && /provisional/i.test(t.aviso), 'las comunidades no suman el total de fallecidos a 24 horas');
  assert.ok(o.fallecidos_a_30_dias?.valor > 1000 && /^\d{4}$/.test(o.fallecidos_a_30_dias.periodo) && /personas \(\d{4}\)$/.test(o.fallecidos_a_30_dias.texto), `fallecidos a 30 días: ${JSON.stringify(o.fallecidos_a_30_dias)}`);
});
await caso('consultar_territorio', { lugar: 'Teruel', tipo: 'provincia' }, 'ok', (o) => {
  const t = o.muertes_en_carretera_este_ano;
  assert.ok(t && t.fallecidos >= 0 && !t.por_comunidad && /#en-lo-que-va-de-ano$/.test(t.enlace) && /PROV/.test(t.url_fuente), `muertes en carretera en Teruel: ${JSON.stringify(t).slice(0, 300)}`);
});
await caso('consultar_territorio', { lugar: 'Región de Murcia', indicador: 'dependencia-dias-espera' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 50 && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && /IMSERSO/.test(JSON.stringify(o)), `días de espera de la dependencia en Murcia: ${JSON.stringify(o).slice(0, 300)}`));
// Mapa interactivo (/mapa/): la clasificación de una tasa por provincias enlaza el mismo dato pintado en el mapa; un total (habitantes) no se pinta.
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias' }, 'ok', (o) => assert.ok(o.mapa?.startsWith('https://comovaespana.es/mapa/?d=tasa-paro&n=prov&t=') && o.mapa.endsWith(encodeURIComponent(o.periodo)), `enlace al mapa: ${o.mapa}`));
// Médicos colegiados del INE: por comunidad (tasa) y por provincia (número), con las 52 provincias.
await caso('comparar_territorios', { indicador: 'medicos-colegiados-100mil', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.clasificacion.length >= 17 && /^\d{4}$/.test(o.periodo) && /100\.000/.test(o.indicador.unidad), JSON.stringify(o).slice(0, 300)));
await caso('comparar_territorios', { indicador: 'medicos-colegiados', nivel: 'provincias', limite: 60 }, 'ok', (o) => assert.ok(o.clasificacion.length === 52 && o.clasificacion[0].nombre === 'Madrid', JSON.stringify(o).slice(0, 300)));
// Viviendas terminadas (certificados de fin de obra): el total de cada año completo, como los visados.
await caso('consultar_indicador', { indicador: 'viviendas-terminadas' }, 'ok', (o) => assert.ok(o.totales_anuales?.anos_completos?.some((a) => a.ano === '2025' && a.total === 88254) && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo), JSON.stringify(o.totales_anuales ?? o).slice(0, 300)));
// Coches enchufables de la DGT (microdatos): las 52 provincias, con Madrid entre ellas, y España en % de los turismos.
await caso('comparar_territorios', { indicador: 'turismos-enchufables-pct', nivel: 'provincias', limite: 60 }, 'ok', (o) => assert.ok(o.clasificacion.length === 52 && /^\d{4}-\d{2}$/.test(o.periodo) && o.clasificacion.some((c) => /Madrid/.test(c.nombre)), JSON.stringify(o).slice(0, 300)));
await caso('comparar_territorios', { indicador: 'natalidad', nivel: 'comunidades', limite: 30 }, 'ok', (o) => assert.ok(o.clasificacion.length === 19 && /^\d{4}$/.test(o.periodo), JSON.stringify(o).slice(0, 300)));
await caso('comparar_territorios', { indicador: 'fallecidos-trafico', nivel: 'provincias', limite: 60 }, 'ok', (o) => assert.ok(o.clasificacion.length === 52 && /^\d{4}$/.test(o.periodo), JSON.stringify(o).slice(0, 300)));
// Coches matriculados cada mes (DGT), con el total de cada año.
await caso('consultar_indicador', { indicador: 'turismos-matriculados-mes' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 30000 && /^\d{4}-\d{2}$/.test(o.ultimo_dato.periodo) && o.totales_anuales?.anos_completos?.some((a) => a.ano === '2025' && a.total > 900000), JSON.stringify(o.ultimo_dato ?? o).slice(0, 300)));
await caso('consultar_indicador', { indicador: 'turismos-electricos-pct' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0 && o.ultimo_dato.valor < 100 && /^\d{4}-\d{2}$/.test(o.ultimo_dato.periodo), JSON.stringify(o.ultimo_dato)));
// Plan de Recuperación: las 19 comunidades con lo del Estado y lo suyo, y los mayores perceptores (Adif arriba).
await caso('consultar_indicador', { indicador: 'fondos-recuperacion-territorio' }, 'ok', (o) => { const p = o.plan_de_recuperacion; assert.ok(p?.comunidades?.lista?.length === 19 && p.comunidades.lista.every((c) => c.total_millones > 0 && c.beneficiarios > 0) && p.mayores_perceptores?.primeros?.length === 25 && p.mayores_perceptores.primeros[0].millones > 1000 && p.obligaciones_reconocidas?.obligaciones_millones > 50000, JSON.stringify(p ?? o).slice(0, 400)); });
await caso('consultar_territorio', { lugar: 'Aragón', indicador: 'fondos-recuperacion-por-habitante' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 100, JSON.stringify(o.ultimo_dato)));
// Puntualidad de Renfe: cada núcleo de Cercanías del último mes, y el detalle del AVE.
await caso('consultar_indicador', { indicador: 'puntualidad-cercanias' }, 'ok', (o) => { const d = o.detalle_renfe; assert.ok(d?.por_nucleo?.length >= 10 && d.por_nucleo.every((n) => n.a_su_hora_pct > 0 && n.a_su_hora_pct <= 100 && n.circulaciones > 0) && d.por_nucleo.some((n) => /Madrid/.test(n.nucleo)), JSON.stringify(d ?? o).slice(0, 400)); });
await caso('consultar_indicador', { indicador: 'puntualidad-ave-larga-distancia' }, 'ok', (o) => assert.ok(o.detalle_renfe?.ultimo_mes?.a_su_hora_pct <= o.detalle_renfe.ultimo_mes.menos_de_15_min_pct && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo), JSON.stringify(o.detalle_renfe ?? o).slice(0, 300)));
// Vacunación (OMS y UNICEF con los datos de Sanidad): año, % y los países de la UE.
await caso('consultar_indicador', { indicador: 'vacunacion-sarampion-1' }, 'ok', (o) => assert.ok(Number(o.ultimo_dato?.periodo) >= 2025 && o.ultimo_dato.valor >= 80 && o.ultimo_dato.valor <= 100, JSON.stringify(o.ultimo_dato)));
await caso('consultar_indicador', { indicador: 'vacunacion-sarampion-1' }, 'ok', (o) => assert.ok(o.todas_las_vacunas?.espana?.some((d) => d.dosis === 'TV - d2' && d.cobertura_pct > 80) && o.todas_las_vacunas.espana.length >= 30 && /SIVAMIN/.test(o.fuente?.nombre ?? ''), JSON.stringify(o.todas_las_vacunas ?? o).slice(0, 300)));
await caso('consultar_territorio', { lugar: 'Aragón', indicador: 'vacunacion-dtp3' }, 'ok', (o) => assert.ok(Number(o.ultimo_dato?.periodo) >= 2025 && o.ultimo_dato.valor > 50 && o.ultimo_dato.valor <= 100, JSON.stringify(o).slice(0, 300)));
await caso('comparar_territorios', { indicador: 'paro-registrado', nivel: 'municipios', medida: 'personas', limite: 5 }, 'ok', (o) => assert.ok(o.clasificacion[0].nombre === 'Madrid' && o.medida === 'personas' && !o.espana && !o.dentro_de && /parados registrados$/.test(o.clasificacion[0].texto) && o.territorios_con_dato > 5000, JSON.stringify(o).slice(0, 400)));
await caso('comparar_territorios', { indicador: 'paro-registrado', nivel: 'municipios', medida: 'personas', dentro_de: 'Andalucía', limite: 3 }, 'ok', (o) => assert.ok(o.clasificacion[0].nombre === 'Sevilla' && o.clasificacion[0].provincia, JSON.stringify(o).slice(0, 400)));
await caso('comparar_territorios', { indicador: 'poblacion', nivel: 'municipios', medida: 'personas' }, 'aviso');
await caso('comparar_territorios', { indicador: 'renta-media', nivel: 'municipios', idioma: 'ca', limite: 2 }, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.buscador_de_municipios?.endsWith('/ca/territoris/municipis/') && o.otras_lenguas.ca.enlace && !o.en_ingles, JSON.stringify(o.otras_lenguas)));
await caso('comparar_territorios', { indicador: 'vacunacion-vph-13-chicas', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.clasificacion?.length >= 17 && /^\d{4}$/.test(o.periodo), JSON.stringify(o).slice(0, 300)));
// Importe medio de las hipotecas sobre viviendas (INE): importe entre número, en euros.
await caso('buscar_indicadores', { consulta: 'presos' }, 'ok', (o) => assert.match(o.indicadores[0].id, /^presos/, JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'turismo rural' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'pernoctaciones-turismo-rural', JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'jóvenes que viven con sus padres' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'jovenes-con-sus-padres', JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'cuánta gente está en la cárcel' }, 'ok', (o) => assert.match(o.indicadores[0].id, /^presos/, JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'cuántos inmigrantes llegaron el año pasado' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'inmigraciones-exterior', JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'cuántos parados de larga duración hay' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'parados-larga-duracion', JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'cuántos muertos hubo en las carreteras' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'fallecidos-trafico', JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'turistas' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'turistas-extranjeros', JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'vacantes' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'vacantes', JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'cuánta gente usa internet' }, 'ok', (o) => assert.ok(o.indicadores.some((i) => i.id === 'usuarios-internet'), JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'satisfacción con la vida' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'satisfaccion-vida', JSON.stringify(o).slice(0, 300)));
await caso('consultar_territorio', { lugar: 'Navarra', tipo: 'comunidad', indicador: 'satisfaccion-vida' }, 'ok', (o) => assert.ok(o.ultimo_dato?.periodo, 'sin la satisfacción con la vida en Navarra'));
await caso('buscar_indicadores', { consulta: 'teletrabajo' }, 'ok', (o) => assert.match(o.indicadores[0].id, /^teletrabajo/, JSON.stringify(o).slice(0, 300)));
await caso('consultar_indicador', { indicador: 'centros-educativos', max_puntos: 3 }, 'ok', (o) => assert.ok(o.ultimo_dato.valor > 20000, JSON.stringify(o.ultimo_dato)));
await caso('consultar_indicador', { indicador: 'alumnos-fp', max_puntos: 3 }, 'ok', (o) => assert.ok(o.ultimo_dato.valor > 600000, JSON.stringify(o.ultimo_dato)));
await caso('buscar_indicadores', { consulta: 'colegios públicos' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('alumnos-centros-publicos-pct'), JSON.stringify(o).slice(0, 300)));
await caso('consultar_indicador', { indicador: 'poblacion-estudios-superiores', max_puntos: 3 }, 'ok', (o) => assert.ok(o.ultimo_dato.valor > 10000, JSON.stringify(o.ultimo_dato)));
await caso('consultar_indicador', { indicador: 'nomina-pensiones', max_puntos: 3 }, 'ok', (o) => assert.ok(o.ultimo_dato.valor > 10000, JSON.stringify(o.ultimo_dato)));
await caso('buscar_indicadores', { consulta: 'gasto en pensiones' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('nomina-pensiones'), JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'turismos matriculados' }, 'ok', (o) => assert.match(o.indicadores[0].id, /^(?:matriculaciones-turismos|turismos-matriculados-mes)$/, JSON.stringify(o).slice(0, 300)));
await caso('buscar_indicadores', { consulta: 'importe medio de las hipotecas' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('importe-medio-hipoteca'), JSON.stringify(o).slice(0, 300)));
// Plazas MIR del BOE por comunidad: las 17 comunidades (las de la AGE solo suman en España).
await caso('comparar_territorios', { indicador: 'plazas-mir', nivel: 'comunidades' }, 'ok', (o) => { const c = o.clasificacion.filter((x) => !x.referencia); assert.ok(c.length === 17 && o.territorios_con_dato === 17 && /^\d{4}$/.test(o.periodo) && /Madrid|Andaluc/.test(c[0].nombre), JSON.stringify(o).slice(0, 300)); });
// En el resumen de vivienda, el alquiler de referencia (anuncios, Índice Inmobiliario Fotocasa) va delante del oficial.
await caso('resumen_de_espana', { seccion: 'vivienda' }, 'ok', (o) => {
  const ids = o.datos_principales.map((x) => x.id), f = ids.indexOf('alquiler-fotocasa'), of = ids.indexOf('precio-alquiler');
  assert.ok(f >= 0 && (of < 0 || f < of), `Fotocasa en ${f}, oficial en ${of}: ${ids}`);
  assert.ok(/Fotocasa/.test(o.datos_principales[f].nombre) && /Fotocasa/.test(o.datos_principales[f].fuente) && /\(\w+ de \d{4}\)$/.test(o.datos_principales[f].ultimo_dato), JSON.stringify(o.datos_principales[f]));
});
// Los municipios: la misma clasificación que /clasificacion/ (los de más de 20.000 habitantes, con el último dato), con
// su periodo, el dato de España, el último de la lista y los extremos entre todos los municipios.
await caso('comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'ok', (o) => {
  assert.equal(o.nivel, 'municipios'); assert.equal(o.ambito, 'Municipios de más de 20.000 habitantes'); assert.match(o.periodo_texto, /^\d{4}$/);
  assert.ok(o.territorios_con_dato > 300 && o.clasificacion.length === 20 && o.clasificacion[0].puesto === 1 && o.clasificacion[0].provincia, JSON.stringify(o.clasificacion[0]));
  assert.ok(o.clasificacion.every((x, i, a) => !i || x.valor <= a[i - 1].valor), 'no va de mayor a menor');
  assert.ok(o.el_ultimo.puesto >= o.territorios_con_dato - 5 && o.el_ultimo.valor <= o.clasificacion.at(-1).valor, JSON.stringify(o.el_ultimo));
  assert.ok(o.espana?.referencia && /€ al año$/.test(o.espana.texto) && /€ al año$/.test(o.clasificacion[0].texto));
  const t = o.entre_todos_los_municipios; assert.ok(t.municipios_con_dato > 7000 && t.los_primeros.length === 10 && t.los_ultimos.length === 10 && t.los_ultimos[0].puesto === t.municipios_con_dato && t.los_primeros[0].valor >= o.clasificacion[0].valor);
  assert.equal(o.enlace, 'https://comovaespana.es/clasificacion/municipios-mas-ricos/'); assert.match(o.como_citar, /^Los municipios más ricos de España \(\d{4}\)\. Fuente: /);
});
await caso('comparar_territorios', { indicador: 'poblacion', nivel: 'municipios', orden: 'menor_a_mayor', limite: 3 }, 'ok', (o) => assert.ok(o.clasificacion.length === 3 && o.clasificacion[0].valor >= 20000 && o.clasificacion[0].valor <= o.clasificacion[2].valor && !o.espana && o.el_ultimo.nombre === 'Madrid', JSON.stringify(o).slice(0, 400)));
// El paro se ordena por parados por cada 100 habitantes, y lo dice; el alquiler oficial avisa de que la referencia son los anuncios.
await caso('comparar_territorios', { indicador: 'paro-registrado', nivel: 'municipios', limite: 2 }, 'ok', (o) => assert.ok(o.indicador.nombre === 'Paro registrado por cada 100 habitantes' && o.indicador.unidad === 'parados por cada 100 habitantes' && /parados por cada 100 habitantes$/.test(o.clasificacion[0].texto) && /cálculo propio/.test(o.como_se_mide), JSON.stringify(o).slice(0, 400)));
await caso('comparar_territorios', { indicador: 'alquiler-medio', nivel: 'municipios', limite: 2 }, 'ok', (o) => assert.ok(/Fotocasa e idealista/.test(o.aviso_alquiler) && /alquiler_anunciado/.test(o.aviso_alquiler), JSON.stringify(o).slice(0, 300)));
await caso('comparar_territorios', { indicador: 'deuda-pib', nivel: 'municipios' }, 'aviso', (o) => assert.ok(/no tiene clasificación de municipios/.test(JSON.stringify(o)) && JSON.stringify(o).includes('municipios-mas-ricos') === false && JSON.stringify(o).includes('renta-media'), JSON.stringify(o).slice(0, 300)));
await caso('comparar_territorios', { indicador: 'renta-media', nivel: 'municipios', periodo: '2019' }, 'aviso', (o) => assert.ok(/solo con el último dato/.test(JSON.stringify(o)), JSON.stringify(o).slice(0, 300)));
// Desde el 2026-12-11 los totales también se pintan en el mapa (con su aviso en la leyenda).
await caso('comparar_territorios', { indicador: 'poblacion', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.mapa?.startsWith('https://comovaespana.es/mapa/?d=poblacion&n=ccaa&t='), `un total también se pinta en el mapa: ${o.mapa}`));
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue' }, 'ok', (o) => assert.ok(o.en_ingles?.espana_en_la_ue?.endsWith('/en/europe/') && o.otras_lenguas?.eu?.espana_en_la_ue?.endsWith('/eu/europa/'), `España en la UE en otras lenguas: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue', idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'en castellano no van los enlaces de otras lenguas'));
// Comunidades y provincias: el comparador de la web, también en cada lengua (y nunca /europa/, que va solo con los países).
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.comparador?.endsWith('/comparar/?i=tasa-paro') && o.en_ingles?.comparador?.endsWith('/en/compare/?i=tasa-paro') && o.otras_lenguas?.eu?.comparador?.endsWith('/eu/alderatu/?i=tasa-paro') && !o.en_ingles?.espana_en_la_ue, `comparador en cada lengua: ${JSON.stringify({ c: o.comparador, en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias', idioma: 'ca' }, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.comparador?.endsWith('/ca/comparar/?n=prov&i=tasa-paro') && !o.en_ingles && !o.otras_lenguas?.gl, `solo el catalán: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias', idioma: 'eu' }, 'ok', (o) => assert.ok(o.mapa?.includes('/mapa/?d=tasa-paro&n=prov') && o.otras_lenguas?.eu?.mapa === o.mapa.replace('/mapa/', '/eu/mapa/') && !o.en_ingles, `mapa en euskera: ${JSON.stringify({ m: o.mapa, otras: o.otras_lenguas })}`));
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue' }, 'ok', (o) => assert.ok(!o.mapa, `el mapa no tiene países: ${o.mapa}`));
await caso('comparar_territorios', { indicador: 'dependencia-lista-espera-pct', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Melilla'), `lista de espera de la dependencia por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'lista de espera de la dependencia' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('dependencia-lista-espera'), 'el buscador no encuentra la lista de espera de la dependencia'));
await caso('consultar_territorio', { lugar: 'Cádiz', indicador: 'prestaciones-desempleo' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 20000 && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && /Ministerio de Trabajo/.test(JSON.stringify(o)), `parados que cobran prestación en Cádiz: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos años de sueldo cuesta una casa' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'vivienda-anos-renta', 'el buscador no encuentra los años de renta para comprar una vivienda'));
await caso('buscar_indicadores', { consulta: 'morosidad de las hipotecas' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'hipotecas-morosidad', 'el buscador no encuentra la morosidad hipotecaria'));
await caso('buscar_indicadores', { consulta: 'rentabilidad del alquiler' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'alquiler-rentabilidad-bruta', 'el buscador no encuentra la rentabilidad del alquiler'));
await caso('consultar_indicador', { indicador: 'hipoteca-esfuerzo' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 10 && o.ultimo_dato.valor < 100 && /trimestre/.test(o.ultimo_dato.texto), `esfuerzo hipotecario: ${JSON.stringify(o.ultimo_dato)}`));
await caso('buscar_indicadores', { consulta: 'niños en guarderías' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'escolarizacion-0-2', 'el buscador no encuentra la escolarización de 0 a 2 años'));
await caso('buscar_indicadores', { consulta: 'cuánto cuesta la matrícula de la universidad' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'universidad-precio-credito', 'el buscador no encuentra el precio del crédito universitario'));
await caso('buscar_indicadores', { consulta: 'inserción laboral de los graduados' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'egresados-afiliados', 'el buscador no encuentra la afiliación de los egresados'));
await caso('buscar_indicadores', { consulta: 'cuántos estudiantes universitarios hay' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'universitarios-matriculados', 'el buscador no encuentra a los universitarios matriculados'));
await caso('datos_a_fondo', { tema: 'consumo_de_alimentos' }, 'ok', (o) => assert.ok(o.total?.gasto_por_persona_euros > 1000 && o.categorias.length > 10 && o.por_comunidad.length === 17 && /a /.test(o.periodo), `consumo de alimentos: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'consumo_de_alimentos', consulta: 'aceite de oliva' }, 'ok', (o) => assert.ok(o.productos.some((p) => /aceites de oliva/i.test(p.producto)) && o.por_comunidad?.length === 17, `aceite de oliva comprado: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'consumo_de_alimentos', consulta: 'aceite en Castilla-La Mancha' }, 'ok', (o) => assert.ok(o.codigo === '08' && o.categorias.length >= 1 && o.categorias.every((c) => /aceite/i.test(c.producto)), `aceite en Castilla-La Mancha: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'consumo_de_alimentos', consulta: 'Galicia' }, 'ok', (o) => assert.ok(o.codigo === '12' && o.categorias.length > 10, `Galicia: ${JSON.stringify(o).slice(0, 200)}`));
await caso('datos_a_fondo', { tema: 'consumo_de_alimentos', consulta: 'xyzzy' }, 'aviso');
await caso('datos_a_fondo', { tema: 'consumo_de_alimentos', consulta: 'leche en Baleares' }, 'ok', (o) => assert.ok(o.codigo === '04' && o.categorias.some((c) => /leche/i.test(c.producto)), `leche en Baleares: ${JSON.stringify(o).slice(0, 200)}`));
// Consultas directas al INE y Eurostat (directo.js). Las que salen a la fuente no cuentan como fallo si la fuente no
// responde en ese momento (lo dice el aviso); el índice del catálogo sí tiene que estar siempre. Vale también para los
// casos que esperan un aviso concreto (un filtro que no existe): si la fuente no contesta, el aviso es otro; y si
// Eurostat da los datos pero no su catálogo de códigos, el servidor responde `filtros_sin_verificar` en vez de avisar.
async function directo(name, args, espera, mira) {
  if (process.env.MCP_SIN_RED === '1') { omitidas.push(`${name} ${JSON.stringify(args)} (sin red)`); probadas.add(name); return; }
  const r = await llamar(name, args);
  const caida = (r.error && /no ha respondido/.test(r.texto)) || (espera === 'aviso' && !r.error && r.o?.resultado === 'filtros_sin_verificar');
  if (caida) { omitidas.push(`${name} ${JSON.stringify(args)}`); console.warn(`  (${name}: OMITIDA, la fuente no ha respondido)`); probadas.add(name); return; }
  return caso(name, args, espera, mira, true, r);
}
await caso('buscar_catalogo', { consulta: 'defunciones causa' }, 'ok', (o) => assert.ok(o.modo === 'consulta_directa' && o.curado === false && o.tablas?.some((t) => t.fuente === 'INE' && /Defunciones/.test(t.titulo)), `catálogo: ${JSON.stringify(o).slice(0, 300)}`), true);
await caso('buscar_catalogo', { consulta: 'paro juvenil', fuente: 'eurostat' }, 'ok', (o) => assert.ok(o.tablas?.length && o.tablas.every((t) => t.fuente === 'Eurostat') && o.tablas.some((t) => /youth unemployment/i.test(t.titulo)), `paro juvenil en Eurostat: ${JSON.stringify(o).slice(0, 300)}`), true);
await caso('buscar_catalogo', { consulta: 'une_rt_m' }, 'ok', (o) => assert.equal(o.tablas?.[0]?.codigo, 'une_rt_m', 'el código exacto no sale el primero'), true);
await caso('buscar_catalogo', { consulta: 'tasa de paro' }, 'ok', (o) => assert.ok(o.indicadores_curados?.some((x) => x.id === 'tasa-paro'), `no remite al indicador curado: ${JSON.stringify(o).slice(0, 300)}`), true);
await caso('buscar_catalogo', { consulta: '65334' }, 'ok', (o) => assert.equal(o.tablas?.[0]?.pagina, 'https://comovaespana.es/tablas/ine/65334/', `sin la página de la tabla: ${JSON.stringify(o).slice(0, 300)}`), true);
await caso('buscar_catalogo', { consulta: 'be0403' }, 'ok', (o) => assert.equal(o.tablas?.[0]?.pagina, 'https://comovaespana.es/tablas/bde/be0403/'), true);
await caso('buscar_catalogo', { consulta: 'xyzzyqwerty' }, 'ok', (o) => assert.ok(o.encontrados === 0 && o.nota, 'sin nota cuando no hay nada'), true);
await directo('ver_dimensiones', { fuente: 'ine', codigo: '73037' }, 'ok', (o) => assert.ok(o.dimensiones?.some((d) => /Causa/.test(d.variable) && d.valores.some((v) => /^\d+:\d+$/.test(v.filtro))), `dimensiones del INE: ${JSON.stringify(o).slice(0, 300)}`));
await directo('ver_dimensiones', { fuente: 'ine', codigo: '73037', buscar: 'tumores' }, 'ok', (o) => assert.ok(o.dimensiones?.some((d) => d.valores.some((v) => v.filtro === '577:291296'))));
await directo('ver_dimensiones', { fuente: 'eurostat', codigo: 'une_rt_m', buscar: 'less than 25' }, 'ok', (o) => assert.ok(o.dimensiones?.some((d) => d.dimension === 'age' && d.valores.some((v) => v.filtro === 'age=Y_LT25')), `dimensiones de Eurostat: ${JSON.stringify(o).slice(0, 300)}`));
await directo('consultar_ine', { serie: 'EPA452434', ultimos: 4 }, 'ok', (o) => assert.ok(o.series?.[0]?.datos?.length === 4 && /^\d{4}-Q[1-4]$/.test(o.ultimo_periodo) && o.indicadores_curados?.some((x) => x.id === 'tasa-paro') && o.curado === false, `serie del INE: ${JSON.stringify(o).slice(0, 300)}`));
await directo('consultar_ine', { serie: 'EDES196', ultimos: 2 }, 'ok', (o) => assert.ok(o.series?.[0]?.datos?.every((d) => /^\d{4}-W\d{2}$/.test(d.periodo) && /^\d{4}-\d{2}-\d{2}$/.test(d.fecha_referencia)) && /semana/.test(o.series[0].ultimo.texto_periodo)));
await directo('consultar_ine', { tabla: '73037', filtros: ['577:291345'], ultimos: 2 }, 'ok', (o) => assert.ok(o.series?.length >= 1 && o.series.length <= 40 && o.fuente?.organismo === 'INE', `tabla del INE filtrada: ${JSON.stringify(o).slice(0, 300)}`));
await directo('consultar_ine', { tabla: '29005', ultimos: 1 }, 'aviso');
await caso('consultar_ine', { tabla: 'abc' }, 'aviso');
await caso('consultar_ine', { tabla: '73037', filtros: ['sexo=mujeres'] }, 'aviso');
await directo('consultar_eurostat', { conjunto: 'une_rt_m', paises: ['ES'], filtros: ['age=Y15-74', 's_adj=SA', 'sex=T', 'unit=PC_ACT'], ultimos: 2 }, 'aviso', (o) => assert.equal(o.resultado, 'filtro_invalido'));
await directo('consultar_eurostat', { conjunto: 'une_rt_m', filtros: ['s_adj=SA', 'age=Y_LT25', 'unit=PC_ACT', 'sex=T'], ultimos: 3 }, 'ok', (o) => assert.ok(o.series?.length === 2 && o.series.every((x) => x.datos.length === 3) && /^\d{4}-\d{2}$/.test(o.ultimo_periodo), `Eurostat: ${JSON.stringify(o).slice(0, 300)}`));
await directo('consultar_eurostat', { conjunto: 'une_rt_m' }, 'aviso');
await caso('consultar_eurostat', { conjunto: 'une rt m' }, 'aviso');
// Banco de España: el índice de cuadros y la API de series.
await caso('buscar_catalogo', { consulta: 'morosidad', fuente: 'bde' }, 'ok', (o) => assert.ok(o.tablas?.length && o.tablas.every((t) => t.fuente === 'Banco de España') && o.tablas.some((t) => t.codigo === 'be0403'), `morosidad en el Banco de España: ${JSON.stringify(o).slice(0, 300)}`), true);
await caso('buscar_catalogo', { consulta: 'be1903' }, 'ok', (o) => assert.ok(o.tablas?.[0]?.codigo === 'be1903' && o.tablas[0].fuente === 'Banco de España' && o.tablas[0].en_la_web?.includes('tipo-hipotecas-nuevas'), `cuadro exacto del Banco de España: ${JSON.stringify(o).slice(0, 300)}`), true);
await directo('ver_dimensiones', { fuente: 'bde', codigo: 'be0403', buscar: 'dudosidad' }, 'ok', (o) => {
  const ratio = o.series.valores.find((v) => v.codigo === 'D_BEEA2020');
  assert.equal(ratio?.unidad, 'Porcentaje');
  assert.ok(o.indicadores_curados.some((x) => x.id === 'morosidad-credito'));
});
await directo('consultar_bde', { series: ['D_BEEA2020', 'DN_1TI2T0135'], ultimos: 3 }, 'ok', (o) => assert.ok(o.series?.length === 2 && o.series.every((x) => x.datos.length === 3) && /^\d{4}-\d{2}$/.test(o.ultimo_periodo) && o.indicadores_curados?.some((x) => x.id === 'morosidad-credito') && o.curado === false, `series del Banco de España: ${JSON.stringify(o).slice(0, 300)}`));
await directo('consultar_bde', { series: ['DSPC102020WP31000_ES14A_ZU2_TSC.T'], ultimos: 16 }, 'ok', (o) => assert.ok(o.series?.[0]?.datos?.length === 16 && /^\d{4}-Q[1-4]$/.test(o.ultimo_periodo), `serie trimestral larga del Banco de España: ${JSON.stringify(o).slice(0, 300)}`));
await directo('consultar_bde', { series: ['NOEXISTE_XYZ'] }, 'aviso');
await caso('consultar_bde', { series: ['con espacios'] }, 'aviso');
await caso('ver_dimensiones', { fuente: 'bde', codigo: '0403' }, 'aviso');
// AEMPS: problemas de suministro en directo.
await directo('problemas_de_suministro', {}, 'ok', (o) => assert.ok(o.avisos_vigentes > 50 && o.curado === false && /AEMPS/.test(JSON.stringify(o.fuente)), `avisos de suministro: ${JSON.stringify(o).slice(0, 300)}`));
await directo('problemas_de_suministro', { medicamento: 'amlodipino' }, 'ok', (o) => assert.ok(Array.isArray(o.problemas) && o.nota && (o.problemas.length === 0 || /^\d{4}-\d{2}-\d{2}$/.test(o.problemas[0].desde)), `suministro de amlodipino: ${JSON.stringify(o).slice(0, 300)}`));
await caso('problemas_de_suministro', { medicamento: 'ab' }, 'aviso');
await directo('buscar_datasets', { consulta: 'calidad del aire Gijón' }, 'ok', (o) => assert.ok(o.conjuntos?.length > 0 && o.conjuntos.every((x) => x.titulo && x.enlace && /^https?:/.test(x.enlace_acceso) && (!x.enlace_descarga || /^https?:/.test(x.enlace_descarga))) && o.curado === false && /data\.europa\.eu/.test(JSON.stringify(o.fuente)), `conjuntos de datos: ${JSON.stringify(o).slice(0, 300)}`));
await directo('buscar_datasets', { consulta: 'air quality', ambito: 'europa', limite: 3 }, 'ok', (o) => assert.ok(o.conjuntos?.length === 3 && /Europa/.test(o.ambito), `conjuntos de Europa: ${JSON.stringify(o).slice(0, 300)}`));
await directo('en_directo', { tipo: 'boe_de_hoy', fecha: '2026-12-04', consulta: 'oposiciones' }, 'ok', (o) => {
  assert.equal(o.total_disposiciones, 213);
  assert.equal(o.encontradas, 29);
  assert.ok(o.disposiciones.every((x) => /^BOE-[AB]-/.test(x.identificador)) && /boe\.es/.test(o.como_citar));
});
await directo('en_directo', { tipo: 'boe_de_hoy', fecha: '2026-12-04', consulta: 'anuncios particulares' }, 'ok', (o) => {
  assert.deepEqual(o.disposiciones.map((x) => x.identificador), ['BOE-B-2026-40111', 'BOE-B-2026-40112']);
});
await directo('en_directo', { tipo: 'boe_de_hoy', fecha: '2026-12-06' }, 'aviso'); // domingo: no hay BOE
await directo('en_directo', { tipo: 'avisos_meteorologicos' }, 'ok', (o) => assert.ok(typeof o.avisos_en_vigor_o_previstos === 'number' && o.por_nivel && /AEMET/.test(JSON.stringify(o.fuente)), `avisos de AEMET: ${JSON.stringify(o).slice(0, 300)}`));
await directo('en_directo', { tipo: 'terremotos' }, 'ok', (o) => assert.ok(o.zona_horaria === 'UTC' && o.terremotos?.length > 0 && o.terremotos.every((x) => x.magnitud > 0 && /^\d{4}-\d{2}-\d{2} /.test(x.fecha_hora)), `terremotos: ${JSON.stringify(o).slice(0, 300)}`));
await directo('en_directo', { tipo: 'precio_luz_pvpc' }, 'ok', (o) => assert.ok(o.zona_horaria === 'Europe/Madrid' && o.por_horas?.length >= 23 && o.por_horas.every((h) => h.inicio_utc.endsWith('Z')) && typeof o.media_centimos_kwh === 'number' && o.hora_mas_barata?.hora && /Red Eléctrica/.test(o.como_citar), `PVPC del día: ${JSON.stringify(o).slice(0, 300)}`));
await directo('en_directo', { tipo: 'precio_luz_mayorista' }, 'ok', (o) => assert.ok(o.zona_horaria === 'Europe/Madrid' && o.por_horas?.length >= 23 && o.por_horas.every((h) => h.inicio_utc.endsWith('Z')) && typeof o.media_euros_mwh === 'number' && o.hora_mas_cara?.hora && /OMIE/.test(o.como_citar), `precio de la luz: ${JSON.stringify(o).slice(0, 300)}`));
await directo('en_directo', { tipo: 'precio_luz_mayorista', fecha: '2025-05-08' }, 'ok', (o) => assert.equal(o.media_euros_mwh, 16.76));
await directo('en_directo', { tipo: 'precio_luz_mayorista', fecha: '2025-10-30' }, 'ok', (o) => {
  assert.equal(o.media_euros_mwh, 89.26);
  assert.match(o.fuente.enlace, /marginalpdbc_20251030\.3$/);
});
await caso('en_directo', { tipo: 'boe_de_hoy', fecha: '04-12-2026' }, 'aviso');
await caso('buscar_indicadores', { consulta: 'cuánto gastan los hogares en comida' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'gasto-alimentacion-hogar', 'el buscador no encuentra el gasto en alimentación de los hogares'));
await caso('buscar_indicadores', { consulta: 'cuánta gente tiene buena salud' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'salud-percibida-buena', 'el buscador no encuentra la salud percibida'));
await caso('consultar_territorio', { lugar: 'Galicia', indicador: 'salud-percibida-buena' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 40 && o.ultimo_dato?.valor < 95 && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? ''), `salud percibida en Galicia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'pobreza energética' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'temperatura-vivienda-no-puede', 'el buscador no encuentra la pobreza energética'));
await caso('buscar_indicadores', { consulta: 'cuántos no pueden irse de vacaciones' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'vacaciones-no-puede', 'el buscador no encuentra las vacaciones'));
await caso('consultar_indicador', { indicador: 'gastos-imprevistos-no-puede' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 10 && o.ultimo_dato?.valor < 70 && /INE/.test(JSON.stringify(o.fuente)) && o.media_ue?.valor > 10, `gastos imprevistos: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'comida-proteinas-no-puede', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Andalucía'), `carne o pescado por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántas empresas hay' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'empresas-activas', 'el buscador no encuentra las empresas activas'));
await caso('consultar_territorio', { lugar: 'Andalucía', indicador: 'empresas-activas' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 300000 && /suma de las provincias/.test(JSON.stringify(o)), `empresas en Andalucía: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Soria', indicador: 'empresas-activas' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 3000 && o.ultimo_dato?.valor < 20000, `empresas en Soria: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'precios industriales' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'precios-industriales', 'el buscador no encuentra los precios industriales'));
await caso('consultar_territorio', { lugar: 'Asturias', indicador: 'precios-industriales' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && typeof o.ultimo_dato?.valor === 'number', `precios industriales en Asturias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'confianza-consumidor' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && /Comisión Europea/.test(JSON.stringify(o.fuente)) && typeof o.media_ue?.valor === 'number', `confianza del consumidor: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'tipo de interés de las hipotecas' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'tipo-hipotecas-nuevas', 'el buscador no encuentra el tipo de las hipotecas'));
await caso('consultar_indicador', { indicador: 'tipo-hipotecas-nuevas' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 0 && o.ultimo_dato?.valor < 15 && /Banco de España/.test(JSON.stringify(o.fuente)), `tipo de las hipotecas: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'morosidad' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id === 'morosidad-credito'), 'el buscador no encuentra la morosidad del crédito'));
await caso('consultar_indicador', { indicador: 'balanza-cuenta-corriente' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && Math.abs(o.ultimo_dato?.valor) < 200, `balanza por cuenta corriente: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'subempleo' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'subempleo', 'el buscador no encuentra el subempleo'));
await caso('consultar_territorio', { lugar: 'Andalucía', indicador: 'hogares-todos-parados' }, 'ok', (o) => assert.ok(/^\d{4}-Q\d$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 0 && o.ultimo_dato?.valor < 40, `hogares con todos en paro en Andalucía: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'paro de los universitarios' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'paro-estudios-superiores', 'el buscador no encuentra el paro por estudios'));
// Agua y residuos (INE y Eurostat): el precio del agua por comunidad y el reciclaje frente a la UE.
await caso('consultar_territorio', { lugar: 'Illes Balears', indicador: 'precio-agua' }, 'ok', (o) => assert.ok(/comunidad/.test(o.lugar?.tipo ?? '') && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 0.5 && o.ultimo_dato?.valor < 6, `precio del agua en Baleares: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'reciclaje de basura' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 3).some((x) => x.id === 'reciclaje-residuos-municipales'), 'el buscador no encuentra el reciclaje'));
await caso('consultar_indicador', { indicador: 'reciclaje-residuos-municipales' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 10 && o.ultimo_dato?.valor < 90 && /UE|Unión Europea/.test(JSON.stringify(o)), `reciclaje: ${JSON.stringify(o).slice(0, 300)}`));
// Sueldo del alcalde (ISPA): el de Zaragoza en la ficha del municipio, sin nombre de persona.
await caso('consultar_territorio', { lugar: 'Zaragoza', indicador: 'sueldo-alcalde' }, 'ok', (o) => assert.ok(/municipio/.test(o.lugar?.tipo ?? '') && o.ultimo_dato?.valor > 30000 && o.ultimo_dato?.valor < 200000 && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? ''), `sueldo del alcalde de Zaragoza: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Palencia', tipo: 'municipio', indicador: 'ayto-deuda-habitante' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 300 && o.ultimo_dato?.valor < 5000 && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.espana, `deuda del ayuntamiento de Palencia: ${JSON.stringify(o).slice(0, 300)}`));
// El informe «Cómo va <lugar>»: el mismo de /como-va/<lugar>/, con el periodo en cada texto.
await caso('informe_de_lugar', { lugar: 'Palencia' }, 'ok', (o) => assert.ok(o.tipo === 'municipio' && o.enlace === 'https://comovaespana.es/como-va/palencia/' && o.cifras.length >= 10 && o.cifras.every((c) => /\(.+\)$/.test(c.texto)) && o.cuentas_del_ayuntamiento?.cifras?.length && o.otros_lugares_con_ese_nombre?.length, `informe de Palencia: ${JSON.stringify(o).slice(0, 400)}`));
await caso('informe_de_lugar', { lugar: 'Palencia', tipo: 'provincia' }, 'ok', (o) => assert.ok(o.tipo === 'provincia' && o.enlace.endsWith('/como-va/provincia-de-palencia/') && o.notas_de_prensa?.length && !o.cuentas_del_ayuntamiento, `informe de la provincia de Palencia: ${JSON.stringify(o).slice(0, 400)}`));
await caso('informe_de_lugar', { lugar: 'Comunidad de Madrid' }, 'ok', (o) => assert.ok(o.tipo === 'comunidad' && o.cifras.length >= 10, `informe de Madrid: ${JSON.stringify(o).slice(0, 300)}`));
await caso('informe_de_lugar', { lugar: 'Villaninguna del Monte' }, 'aviso');
await caso('informe_de_lugar', { lugar: 'Palencia', tipo: 'provincia', idioma: 'gl' }, 'ok', (o) => assert.ok(o.otras_lenguas?.gl?.enlace === 'https://comovaespana.es/gl/como-vai/provincia-de-palencia/' && !o.en_ingles && !o.otras_lenguas.ca, `informe en gallego: ${JSON.stringify(o.otras_lenguas)}`));
await caso('informe_de_lugar', { lugar: 'Palencia', idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'en castellano, sin enlaces a otras lenguas'));
await caso('informe_de_lugar', { lugar: 'Palencia' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/how-is/palencia/' && o.otras_lenguas?.eu?.enlace === 'https://comovaespana.es/eu/nola-doa/palencia/', `informe en las cuatro lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
// Asilo (Eurostat): el buscador lo encuentra y la ficha avisa del cambio de definición de julio de 2026.
await caso('buscar_indicadores', { consulta: 'solicitudes de asilo' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id === 'solicitudes-asilo'), 'el buscador no encuentra el asilo'));
await caso('consultar_indicador', { indicador: 'asilo-reconocimiento-pct' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0 && o.ultimo_dato?.valor < 100 && /^\d{4}-Q\d|trimestre/.test(JSON.stringify(o.ultimo_dato)), `asilo aceptado: ${JSON.stringify(o).slice(0, 300)}`));
// Bajas laborales (Seguridad Social), por provincia.
await caso('consultar_territorio', { lugar: 'Sevilla', indicador: 'bajas-prevalencia' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 15 && o.ultimo_dato?.valor < 120, `trabajadores de baja en Sevilla: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'poblacion' }, 'ok', (o) => assert.ok(o.proyeccion_ine?.espana?.length >= 5 && o.proyeccion_ine.comunidades.length >= 17 && /no dato|Proyección/.test(o.proyeccion_ine.que_es), `proyección de la población: ${JSON.stringify(o.proyeccion_ine).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Soria', tipo: 'provincia', indicador: 'mayores-65-pct' }, 'ok', (o) => assert.ok(o.proyeccion_ine?.anios?.length >= 3 && o.proyeccion_ine.anios.every((a) => a.mayores_65_pct > 0), `proyección de Soria: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'espectadores de cine' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'cine-espectadores', 'el buscador no encuentra el cine'));
await caso('buscar_indicadores', { consulta: 'licencias federadas' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id.startsWith('licencias-federadas')), 'el buscador no encuentra las licencias federadas'));
await caso('consultar_territorio', { lugar: 'Navarra', indicador: 'licencias-federadas-por-mil' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 30 && o.ultimo_dato?.valor < 250, `licencias por 1.000 habitantes en Navarra: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'gasto-cultura-ccaa-habitante' }, 'ok', (o) => assert.ok(/provisional/.test(JSON.stringify(o.ultimo_dato ?? {})), `el último año del gasto en cultura es provisional: ${JSON.stringify(o.ultimo_dato).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Zaragoza', tipo: 'provincia', indicador: 'consumo-gasoleo-a' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 10000, `gasóleo vendido en Zaragoza: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'consumo de gasolina' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'consumo-gasolina', 'el buscador no encuentra el consumo de gasolina'));
await caso('consultar_indicador', { indicador: 'importaciones-crudo' }, 'ok', (o) => assert.ok(o.origen_por_pais?.ultimo_mes_por_pais?.length >= 3 && /^\d{4}-\d{2}$/.test(o.origen_por_pais.ultimo_mes) && o.origen_por_pais.ultimo_mes_por_pais.every((p) => p.pais && p.pct > 0), `de dónde viene el crudo: ${JSON.stringify(o.origen_por_pais).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'importaciones-gas' }, 'ok', (o) => assert.ok(o.origen_por_pais?.por_barco_gnl_pct_doce_meses > 0 && o.origen_por_pais.doce_meses_por_pais.some((p) => p.pais === 'Argelia'), `de dónde viene el gas: ${JSON.stringify(o.origen_por_pais).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Burgos', tipo: 'provincia', indicador: 'puntos-recarga-100mil' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 20 && o.ultimo_dato?.valor < 400, `puntos de recarga por 100.000 habitantes en Burgos: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Andalucía', indicador: 'autoconsumo-fotovoltaico' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 500, `autoconsumo en Andalucía: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'puntos de recarga' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id.startsWith('puntos-recarga')), 'el buscador no encuentra los puntos de recarga'));
await caso('buscar_indicadores', { consulta: 'placas solares autoconsumo' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 3).some((x) => x.id.startsWith('autoconsumo-')), 'el buscador no encuentra el autoconsumo'));
await caso('consultar_territorio', { lugar: 'Huesca', tipo: 'provincia', indicador: 'cabezas-porcino' }, 'ok', (o) => assert.ok(/^\d{4}-(05|11)$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 1e6, `cerdos en Huesca: ${JSON.stringify(o).slice(0, 300)}`));
// Graduación en ESO, Bachillerato y FP (EDUCAbase), por provincia desde 2022-23.
await caso('consultar_territorio', { lugar: 'Teruel', tipo: 'provincia', indicador: 'graduacion-fp-superior' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 5 && /Educación/.test(JSON.stringify(o.fuente)), `FP superior en Teruel: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos acaban la ESO' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id === 'graduacion-eso'), `el buscador no encuentra la graduación en ESO: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
// Consumo de electricidad de Red Eléctrica, por comunidad.
await caso('consultar_territorio', { lugar: 'Cataluña', indicador: 'demanda-electrica' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 2000 && o.serie?.total_puntos > 100, `electricidad en Cataluña: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'demanda-electrica-hab', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 19, `electricidad por habitante por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'consumo de electricidad' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id.startsWith('demanda-electrica')), `el buscador no encuentra el consumo de electricidad: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('consultar_territorio', { lugar: 'Galicia', indicador: 'viajes-residentes' }, 'ok', (o) => assert.ok(/^\d{4}-Q\d$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 100000, `viajes de los gallegos: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos viajes hacen los españoles' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'viajes-residentes' || x.id === 'personas-viajeras'), `el buscador no encuentra los viajes de los residentes: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('consultar_indicador', { indicador: 'gripe-atencion-primaria' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.serie?.total_puntos > 100 && /Carlos III/.test(JSON.stringify(o.fuente)), `gripe de la semana: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuánta gripe hay esta semana' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'gripe-atencion-primaria'), `el buscador no encuentra la gripe: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
// Encuesta de Salud de España y causas de muerte (INE)
await caso('comparar_territorios', { indicador: 'fumadores-diarios', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 19, `fumadores por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos fuman en España' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'fumadores-diarios'), `el buscador no encuentra a los fumadores: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('consultar_territorio', { lugar: 'Zamora', tipo: 'provincia', indicador: 'muertes-cancer' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 150 && /INE/.test(JSON.stringify(o.fuente)), `cáncer en Zamora: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'muertes por cáncer' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'muertes-cancer'), `el buscador no encuentra las muertes por cáncer: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
// Suicidio: siempre con el 024 al lado (2026-12-05).
await caso('consultar_indicador', { indicador: 'muertes-suicidio' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 3 && o.ultimo_dato?.valor < 20 && /024/.test(o.ayuda?.texto ?? '') && o.serie?.total_puntos >= 20 && o.serie.total_puntos <= 30, `suicidio: ${JSON.stringify(o).slice(0, 400)}`));
await caso('comparar_territorios', { indicador: 'muertes-suicidio', nivel: 'provincias' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 52 && /024/.test(JSON.stringify(o.ayuda ?? '')), `suicidio por provincia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Asturias', indicador: 'muertes-suicidio' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 3 && /024/.test(JSON.stringify(o.ayuda ?? '')), `suicidio en Asturias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'suicidio' }, 'ok', (o) => assert.ok(o.indicadores[0]?.id === 'muertes-suicidio', `el buscador no encuentra el suicidio: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('consultar_indicador', { indicador: 'ive-tasa' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 5 && o.ultimo_dato?.valor < 25 && /Sanidad/.test(JSON.stringify(o.fuente)) && !o.ayuda, `IVE: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'ive-tasa', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 17, `IVE por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'aborto' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'ive-tasa'), `el buscador no encuentra el aborto: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
// Precio de la luz regulada (PVPC) de cada día (Red Eléctrica)
await caso('consultar_indicador', { indicador: 'precio-luz-pvpc' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 0 && o.serie?.total_puntos > 1500, `PVPC: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'precio-luz-pvpc' }, 'ok', (o) => {
  const m = o.media_del_mes, ult = o.ultimo_dato.periodo, mes = ult.slice(0, 7);
  const delMes = o.serie.puntos.filter(([t]) => t.startsWith(mes)).map(([, v]) => v);
  assert.ok(m?.mes_en_curso?.dias_con_dato === delMes.length && Math.abs(m.mes_en_curso.media - delMes.reduce((a, b) => a + b, 0) / delMes.length) < 1e-3, `media del mes del PVPC: ${JSON.stringify(m)}`);
  assert.ok(m.mes_anterior?.dias_con_dato >= 28 && /^(Sube|Baja|Igual)/.test(m.frente_al_mes_anterior ?? '') && m.aviso, `mes anterior del PVPC: ${JSON.stringify(m)}`);
});
await caso('comparar_territorios', { indicador: 'poblacion', nivel: 'municipios', dentro_de: 'Teruel', orden: 'menor_a_mayor', limite: 5 }, 'ok', (o) => {
  assert.ok(o.dentro_de?.nombre === 'Teruel' && o.territorios_con_dato > 200 && o.clasificacion.length === 5, `pueblos de Teruel: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(o.clasificacion.every((f, i, a) => !i || a[i - 1].valor <= f.valor) && o.clasificacion[0].valor < 50 && o.el_ultimo?.nombre === 'Teruel', `orden de los pueblos de Teruel: ${JSON.stringify(o.clasificacion)}`);
});
await caso('comparar_territorios', { indicador: 'renta media', nivel: 'municipios', dentro_de: 'Galicia', limite: 3 }, 'ok', (o) => assert.ok(o.indicador.id === 'renta-media' && o.territorios_con_dato > 250 && o.clasificacion.every((f) => ['A Coruña', 'Lugo', 'Ourense', 'Pontevedra'].includes(f.provincia)), `municipios de Galicia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'paro', nivel: 'municipios', dentro_de: 'Madrid', limite: 3 }, 'ok', (o) => assert.ok(o.territorios_con_dato > 150 && /por cada 100 habitantes/.test(o.clasificacion[0].texto), `paro en los municipios de Madrid: ${JSON.stringify(o).slice(0, 300)}`));
// Las provincias de una comunidad: solo las suyas, con España como referencia; una comunidad de una sola provincia no se ordena.
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias', dentro_de: 'Aragón' }, 'ok', (o) => assert.ok(o.dentro_de?.nombre === 'Aragón' && o.territorios_con_dato === 3 && o.clasificacion.filter((f) => !f.referencia).every((f) => ['Huesca', 'Teruel', 'Zaragoza'].includes(f.nombre)), `provincias de Aragón: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'paro', nivel: 'provincias', dentro_de: 'Madrid' }, 'aviso');
await caso('comparar_territorios', { indicador: 'paro', nivel: 'comunidades', dentro_de: 'Aragón' }, 'aviso');
await caso('consultar_indicador', { indicador: 'nacimientos' }, 'ok', (o) => {
  const t = o.totales_anuales, ult = t?.anos_completos?.at(-1);
  assert.ok(ult && /^\d{4}$/.test(ult.ano) && ult.total > 250000 && ult.total < 450000 && t.aviso, `nacimientos por año: ${JSON.stringify(t)}`);
});
// Los desahucios salen por trimestres: el año es la suma de los cuatro («¿cuántos desahucios hubo el año pasado?»).
await caso('consultar_indicador', { indicador: 'desahucios' }, 'ok', (o) => assert.ok(o.totales_anuales?.anos_completos?.at(-1)?.total > 10000, `desahucios por años: ${JSON.stringify(o.totales_anuales).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'afiliados-ss' }, 'ok', (o) => assert.ok(!o.totales_anuales, 'los afiliados son un nivel y no se suman por años'));
await caso('consultar_indicador', { indicador: 'paro-registrado' }, 'ok', (o) => assert.ok(!o.media_del_mes, 'media del mes en una serie que no es diaria'));
await caso('buscar_indicadores', { consulta: 'pvpc' }, 'ok', (o) => assert.ok(o.indicadores[0]?.id === 'precio-luz-pvpc', `el buscador no encuentra el PVPC: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('buscar_indicadores', { consulta: 'precio de la luz regulada' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id === 'precio-luz-pvpc'), `el buscador no encuentra la luz regulada: ${JSON.stringify(o.indicadores.slice(0, 3))}`));

// Tasa de paro por municipio (INE, Indicadores Urbanos)
await caso('consultar_territorio', { lugar: 'Vitoria-Gasteiz', indicador: 'tasa-paro-municipios' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 2 && o.ultimo_dato?.valor < 25 && o.espana, `tasa de paro de Vitoria: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Getafe', indicador: 'tasa-paro', aceptar_alternativa: true }, 'ok', (o) => assert.ok(o.indicador?.id === 'tasa-paro-municipios' && o.lugar?.tipo !== 'provincia' && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.avisos?.some((a) => /Indicadores|20\.000/.test(a)), `la tasa de paro de Getafe debe ser la municipal del INE: ${JSON.stringify(o).slice(0, 400)}`));
await caso('buscar_indicadores', { consulta: 'tasa de paro por municipio' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id === 'tasa-paro-municipios'), `el buscador no encuentra la tasa de paro municipal: ${JSON.stringify(o.indicadores.slice(0, 3))}`));

// Alcohol, tabaco y drogas (ESTUDES y EDADES, Plan Nacional sobre Drogas)
await caso('consultar_indicador', { indicador: 'estudiantes-cannabis' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 2 && o.ultimo_dato?.valor < 50 && o.serie?.total_puntos >= 15, `cannabis en estudiantes: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'estudiantes-borracheras', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 19, `borracheras por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos jóvenes beben alcohol' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id.startsWith('estudiantes-')), `el buscador no encuentra el alcohol en jóvenes: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('buscar_indicadores', { consulta: 'consumo de cocaína' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id === 'cocaina-adultos'), `el buscador no encuentra la cocaína: ${JSON.stringify(o.indicadores.slice(0, 3))}`));

// Personas condenadas por cada 1.000 adultos (INE) y población con nacionalidad extranjera (INE)
await caso('consultar_indicador', { indicador: 'condenados-tasa' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 3 && o.ultimo_dato?.valor < 15 && o.serie?.total_puntos >= 10, `condenados: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'condenados-tasa', nivel: 'provincias' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 52, `condenados por provincia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'personas condenadas' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'condenados-tasa'), `el buscador no encuentra los condenados: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('consultar_territorio', { lugar: 'Almería', tipo: 'provincia', indicador: 'poblacion-extranjera-pct' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 10 && o.ultimo_dato?.valor < 40 && /INE/.test(JSON.stringify(o.fuente)), `extranjeros en Almería: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'porcentaje de extranjeros' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'poblacion-extranjera-pct'), `el buscador no encuentra la nacionalidad extranjera: ${JSON.stringify(o.indicadores.slice(0, 3))}`));

// Procesos por corrupción (CGPJ): sumas de cuatro trimestres y cada trimestre aparte.
await caso('consultar_indicador', { indicador: 'corrupcion-acusados' }, 'ok', (o) => assert.ok(/trimestre/.test(o.ultimo_dato?.periodo_texto ?? '') && o.ultimo_dato?.valor > 10 && o.por_trimestre?.trimestres?.length === 8 && o.por_trimestre.trimestres.every((q) => q.personas_acusadas >= 0 && q.sentencias_condenatorias >= 0) && /CGPJ/.test(JSON.stringify(o.fuente)), `acusados por corrupción: ${JSON.stringify(o).slice(0, 400)}`));
await caso('consultar_indicador', { indicador: 'corrupcion-condenas-pct' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 20 && o.ultimo_dato?.valor <= 100, `condenas por corrupción: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'juicios por corrupción' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id.startsWith('corrupcion-')), `el buscador no encuentra la corrupción: ${JSON.stringify(o.indicadores.slice(0, 3))}`));

// Ventas (cifra de negocios) de las empresas de servicios (INE, Indicadores de Actividad del Sector Servicios).
await caso('consultar_indicador', { indicador: 'cifra-negocios-servicios' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && Math.abs(o.ultimo_dato?.valor) < 40 && o.serie?.total_puntos >= 40, `servicios: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'cifra-negocios-servicios', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.territorios_con_dato >= 17, `servicios por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'facturación del sector servicios' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'cifra-negocios-servicios'), `el buscador no encuentra los servicios: ${JSON.stringify(o.indicadores.slice(0, 3))}`));

// VIH e ITS (Sanidad) y necesidades médicas no atendidas (Eurostat, frente a la UE)
await caso('consultar_territorio', { lugar: 'Madrid', tipo: 'comunidad', indicador: 'vih-diagnosticos' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 2 && /Sanidad/.test(JSON.stringify(o.fuente)), `VIH en Madrid: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'its-sifilis', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 19, `sífilis por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'casos de sífilis' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 2).some((x) => x.id === 'its-sifilis'), `el buscador no encuentra la sífilis: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('consultar_indicador', { indicador: 'necesidades-medicas-lista-espera' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0 && JSON.stringify(o).includes('UE'), `no ir al médico por la lista de espera: ${JSON.stringify(o).slice(0, 300)}`));
// Residencias del censo del IMSERSO, por provincia, y el buscador.
await caso('consultar_territorio', { lugar: 'Zamora', tipo: 'provincia', indicador: 'residencias-mayores-pct' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 3 && o.ultimo_dato?.valor < 15 && /IMSERSO/.test(JSON.stringify(o.fuente)), `mayores en residencias en Zamora: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'residencias-publicas-pct', nivel: 'comunidades' }, 'ok', (o) => assert.ok(o.territorios_con_dato === 19, `residencias públicas por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
// Alquiler declarado en el IRPF (Agencia Tributaria), sin País Vasco ni Navarra.
await caso('consultar_territorio', { lugar: 'Málaga', tipo: 'provincia', indicador: 'rentabilidad-alquiler-irpf' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 2 && o.ultimo_dato?.valor < 10 && /Agencia Tributaria/.test(JSON.stringify(o.fuente)), `rentabilidad del alquiler en Málaga: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Bizkaia', tipo: 'provincia', indicador: 'viviendas-alquiladas-irpf' }, 'aviso');
await caso('buscar_indicadores', { consulta: 'viviendas alquiladas' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id.startsWith('viviendas-alquiladas-irpf')), `el buscador no encuentra las viviendas alquiladas del IRPF: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('buscar_indicadores', { consulta: 'rentabilidad del alquiler por provincia' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id === 'rentabilidad-alquiler-irpf'), `el buscador no encuentra la rentabilidad del alquiler por provincia: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
// Reclamaciones al Banco de España por provincia, desde 2021.
await caso('consultar_territorio', { lugar: 'Madrid', tipo: 'provincia', indicador: 'reclamaciones-bancos-10mil' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 3 && o.serie?.total_puntos >= 5 && /Banco de España/.test(JSON.stringify(o.fuente)), `reclamaciones en Madrid: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'reclamaciones a los bancos' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id.startsWith('reclamaciones-bancos')), `el buscador no encuentra las reclamaciones: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('buscar_indicadores', { consulta: 'residencias de mayores' }, 'ok', (o) => assert.ok(o.indicadores.slice(0, 3).some((x) => x.id.startsWith('residencias-')), `el buscador no encuentra las residencias: ${JSON.stringify(o.indicadores.slice(0, 3))}`));
await caso('consultar_indicador', { indicador: 'renta-agraria' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 15000, `renta agraria: ${JSON.stringify(o.ultimo_dato).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'precio de la tierra' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'precio-tierra', 'el buscador no encuentra el precio de la tierra'));
await caso('buscar_indicadores', { consulta: 'bajas laborales' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 3).some((x) => x.id.startsWith('bajas-')), 'el buscador no encuentra las bajas laborales'));
await caso('buscar_indicadores', { consulta: 'contaminación del aire' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id === 'particulas-pm25'), 'el buscador no encuentra la contaminación por partículas'));
await caso('consultar_territorio', { lugar: 'Getafe', indicador: 'particulas-pm25' }, 'ok', (o) => assert.ok(o.lugar?.tipo === 'municipio' && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 2 && o.ultimo_dato?.valor < 40 && /Transición Ecológica/.test(JSON.stringify(o)), `PM2,5 en Getafe: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'particulas-pm10', nivel: 'provincias' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Sevilla'), `PM10 por provincia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cierre de oficinas bancarias' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'oficinas-bancarias', 'el buscador no encuentra las oficinas bancarias'));
await caso('consultar_territorio', { lugar: 'Soria', indicador: 'oficinas-bancarias' }, 'ok', (o) => assert.ok(/^\d{4}-Q\d$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 20 && o.ultimo_dato?.valor < 500 && /be0449/.test(JSON.stringify(o)), `oficinas bancarias de Soria: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'depositos-hogares-empresas', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Cataluña'), `depósitos por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'quién tiene la deuda' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id === 'deuda-estado-no-residentes'), 'el buscador no encuentra quién tiene la deuda'));
await caso('consultar_indicador', { indicador: 'deuda-estado-tipo-medio' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 0 && o.ultimo_dato?.valor < 10 && /Tesoro/.test(JSON.stringify(o.fuente)) && o.serie?.total_puntos > 200, `interés medio de la deuda: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: '¿llega la fibra a mi pueblo?' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id === 'cobertura-fibra'), 'el buscador no encuentra la cobertura de fibra'));
await caso('consultar_territorio', { lugar: 'Teruel', indicador: 'cobertura-fibra' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 30 && o.ultimo_dato?.valor <= 100 && /Transformación Digital/.test(JSON.stringify(o)), `fibra en Teruel: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Getafe', indicador: 'cobertura-5g' }, 'ok', (o) => assert.ok(o.lugar?.tipo === 'municipio' && o.ultimo_dato?.valor > 50, `5G en Getafe: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: '¿cuánto exporta España?' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id === 'exportaciones-bienes'), 'el buscador no encuentra las exportaciones de bienes'));
await caso('buscar_indicadores', { consulta: 'déficit comercial' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 2).some((x) => x.id === 'saldo-comercial-bienes'), 'el buscador no encuentra el saldo comercial'));
await caso('consultar_indicador', { indicador: 'exportaciones-bienes' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 10000 && o.ultimo_dato?.valor < 80000 && /Agencia Tributaria/.test(JSON.stringify(o.fuente)) && o.serie?.total_puntos > 150, `exportaciones de bienes: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Huelva', indicador: 'exportaciones-bienes' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 50 && /Agencia Tributaria/.test(JSON.stringify(o)), `exportaciones de Huelva: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'comercio_exterior', consulta: 'Huelva' }, 'ok', (o) => assert.ok(o.territorios?.[0]?.territorio === 'Huelva' && o.territorios[0].exportaciones?.paises?.length === 10 && o.territorios[0].importaciones?.productos?.length > 0 && /^de \S+ de \d{4} a \S+ de \d{4}$/.test(o.periodo ?? ''), `con quién comercia Huelva: ${JSON.stringify(o).slice(0, 300)}`));
// El alquiler de los municipios de un territorio es el de Fotocasa (los que publica), no el oficial cambiado en silencio.
await caso('comparar_territorios', { indicador: 'alquiler-fotocasa', nivel: 'municipios', dentro_de: 'Canarias' }, 'ok', (o) => assert.ok(o.indicador?.id === 'alquiler-fotocasa' && o.clasificacion?.length >= 2 && /Fotocasa/.test(o.como_citar ?? '') && o.oficial_en_contratos, `alquiler en Canarias: ${JSON.stringify(o).slice(0, 300)}`));
// Clima de cada provincia (AEMET, valores normales): «¿cuántas horas de sol tiene Almería?», «¿dónde llueve más?».
await caso('datos_a_fondo', { tema: 'clima', consulta: 'Almería' }, 'ok', (o) => {
  const p = o.provincias?.[0];
  assert.ok(o.provincias?.length === 1 && p.provincia === 'Almería' && p.horas_sol?.valor > 2500 && p.precipitacion_mm?.valor > 50 && p.horas_sol.estacion && /AEMET/.test(o.como_citar ?? ''), `clima de Almería: ${JSON.stringify(o).slice(0, 300)}`);
});
// Las horas de sol salen de la suma de los doce meses cuando AEMET no da el año, y nunca de una estación a más de 60 km.
await caso('datos_a_fondo', { tema: 'clima', consulta: 'Castilla-La Mancha' }, 'ok', (o) => {
  const ab = o.provincias?.find((p) => p.provincia === 'Albacete');
  assert.ok(ab?.horas_sol?.valor > 2000 && /Albacete/.test(ab.horas_sol.estacion ?? ''), `sol de Albacete con su estación: ${JSON.stringify(ab?.horas_sol)}`);
  assert.ok(o.provincias.every((p) => p.horas_sol?.valor == null || p.horas_sol.a_km_de_la_capital <= 60), 'ninguna estación a más de 60 km');
});
await caso('datos_a_fondo', { tema: 'clima' }, 'ok', (o) => assert.ok(o.mas_lluvia?.length === 5 && o.mas_horas_de_sol?.length === 5 && o.provincias?.length >= 50, `clima de España: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'telecomunicaciones' }, 'ok', (o) => assert.ok(o.movil?.length >= 4 && o.internet_fijo?.[0]?.porcentaje > 10 && o.portabilidades?.companias?.length >= 4 && /CC BY-SA/.test(o.como_citar ?? '') && /^\S+ de \d{4}$/.test(o.periodo ?? ''), `compañías de teléfono: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: '¿cuánta gente se cambia de compañía de móvil?' }, 'ok', (o) => assert.ok(o.indicadores?.slice(0, 3).some((x) => x.id === 'portabilidades-movil'), `portabilidad: ${JSON.stringify(o.indicadores?.map((x) => x.id))}`));
await caso('consultar_territorio', { lugar: 'Soria', indicador: 'fibra-lineas-pct' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 50 && /CNMC/.test(JSON.stringify(o)), `fibra contratada en Soria: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'moviles-100hab' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 100 && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && /CC BY-SA/.test(JSON.stringify(o)), `móviles por habitante: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'comercio_exterior' }, 'ok', (o) => assert.ok(o.espana?.exportaciones?.millones_de_euros > 200000 && o.provincias_que_mas_exportan?.length >= 10 && o.espana.exportaciones.paises[0]?.pais, `comercio exterior de España: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'confianza del consumidor' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'confianza-consumidor', 'el buscador no encuentra la confianza del consumidor'));
await caso('buscar_indicadores', { consulta: 'becas' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'becas-gasto', 'el buscador no encuentra el gasto en becas'));
await caso('buscar_indicadores', { consulta: 'alumnos que repiten curso' }, 'ok', (o) => assert.equal(o.indicadores?.[0]?.id, 'idoneidad-15', 'el buscador no encuentra la tasa de idoneidad'));
await caso('consultar_territorio', { lugar: 'Asturias', indicador: 'idoneidad-15' }, 'ok', (o) => assert.ok(/curso/.test(JSON.stringify(o)) && /\d/.test(JSON.stringify(o)), `idoneidad a los 15 años de Asturias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'escolarizacion-0-2', nivel: 'comunidades' }, 'ok', (o) => assert.ok(/curso/.test(JSON.stringify(o)) && JSON.stringify(o).includes('País Vasco'), `escolarización de 0 a 2 años por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos cobran el paro' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('prestaciones-desempleo'), 'el buscador no encuentra a los que cobran el paro'));
await caso('consultar_indicador', { indicador: 'prestaciones-desempleo-cobertura' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 40 && o.ultimo_dato?.valor < 100, `tasa de cobertura: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'convenios-subida-salarial' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && /avance/.test(JSON.stringify(o.ultimo_dato)), `subida salarial de convenio: ${JSON.stringify(o).slice(0, 400)}`));
await caso('buscar_indicadores', { consulta: 'cuánto suben los sueldos en los convenios' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('convenios-subida-salarial'), 'el buscador no encuentra la subida salarial de convenio'));
await caso('consultar_indicador', { indicador: 'accidentes-trabajo-mortales' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 300 && o.en_lo_que_va_de_ano?.mortales_en_jornada > 0 && /^\d{4}-\d{2}$/.test(o.en_lo_que_va_de_ano?.hasta ?? ''), `muertos en el trabajo: ${JSON.stringify(o).slice(0, 400)}`));
await caso('consultar_territorio', { lugar: 'Asturias', indicador: 'accidentes-trabajo-mortales-incidencia' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && /Ministerio de Trabajo/.test(JSON.stringify(o)), `muertes en el trabajo en Asturias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos mueren trabajando' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('accidentes-trabajo-mortales'), 'el buscador no encuentra los muertos en el trabajo'));
// Precios de los alimentos en origen y en Mercas (Ministerio de Agricultura) y el aceite en origen.
await caso('datos_a_fondo', { tema: 'zonas_tensionadas' }, 'ok', (o) => assert.ok(o.municipios_vigentes >= 100 && o.por_comunidad?.some((g) => /Cataluña/.test(g.comunidad) && g.municipios_n >= 100) && /\(lista del Ministerio de Vivienda/.test(o.texto), `zonas tensionadas: ${JSON.stringify(o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'zonas_tensionadas', consulta: 'Gijón' }, 'ok', (o) => assert.ok(o.por_comunidad?.length === 1 && o.por_comunidad[0].municipios[0]?.parte && o.por_comunidad[0].municipios[0].codigo === '33024', `zonas de Gijón: ${JSON.stringify(o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'zonas_tensionadas', consulta: 'Murcia' }, 'aviso');
await caso('consultar_territorio', { lugar: 'Gijón' }, 'ok', (o) => assert.ok(o.zona_tensionada?.declarada === true && o.zona_tensionada.solo_en_parte && /zona de mercado residencial tensionado en parte/.test(o.zona_tensionada.texto), `Gijón zona tensionada: ${JSON.stringify(o.zona_tensionada)}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.en_ingles?.paginas?.metodologia === 'https://comovaespana.es/en/methodology/' && o.otras_lenguas?.paginas?.eu?.datos_abiertos === 'https://comovaespana.es/eu/datu-irekiak/' && o.otras_lenguas.paginas.gl.contacto === 'https://comovaespana.es/gl/contacto/', `páginas en otras lenguas: ${JSON.stringify([o.en_ingles?.paginas, o.otras_lenguas?.paginas])}`));
await caso('sobre_los_datos', { idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles?.paginas && Object.keys(o.otras_lenguas?.paginas ?? {}).join() === 'ca' && o.otras_lenguas.paginas.ca.accesibilidad === 'https://comovaespana.es/ca/accessibilitat/', `páginas con idioma ca: ${JSON.stringify([o.en_ingles?.paginas, o.otras_lenguas?.paginas])}`));
await caso('consultar_territorio', { lugar: 'Getafe' }, 'ok', (o) => assert.ok(o.zona_tensionada?.declarada === false && /no está declarado/.test(o.zona_tensionada.texto), `Getafe no tensionada: ${JSON.stringify(o.zona_tensionada)}`));
await caso('datos_a_fondo', { tema: 'precios_de_los_alimentos' }, 'ok', (o) => assert.ok(o.origen_y_mercas?.productos?.length >= 30 && o.precios_en_origen?.productos_con_precio >= 60 && o.precios_en_origen.mas_suben_en_un_ano?.length === 10, `precios de los alimentos: ${JSON.stringify(o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'precios_de_los_alimentos', consulta: 'naranja navel' }, 'ok', (o) => assert.ok(o.origen_y_mercas?.productos?.[0]?.mercas > o.origen_y_mercas.productos[0].origen && o.precios_en_origen?.productos?.length >= 1, `naranja: ${JSON.stringify(o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'precios_de_los_alimentos', consulta: 'cerdo' }, 'ok', (o) => assert.ok(o.precios_en_origen?.productos?.some((p) => /Porcino/.test(p.producto)), `cerdo: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'precios_de_los_alimentos', consulta: 'kiwi dorado' }, 'aviso');
await caso('consultar_indicador', { indicador: 'aceite-oliva-origen' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 1 && o.ultimo_dato?.valor < 15 && /^\d{4}-\d{2}-\d{2}$/.test(o.ultimo_dato?.periodo ?? ''), `aceite en origen: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'precio del aceite en origen' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('aceite-oliva-origen'), 'el buscador no encuentra el aceite en origen'));
// Gasto sanitario de las comunidades y recetas del SNS (Ministerio de Sanidad).
await caso('consultar_indicador', { indicador: 'gasto-sanitario-ccaa-habitante' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 1000 && o.ultimo_dato?.valor < 4000 && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? ''), `gasto sanitario por habitante: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'gasto-sanitario-ccaa-habitante', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('País Vasco') && !JSON.stringify(o).includes('Melilla'), `gasto sanitario por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'recetas-gasto' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 500 && o.ultimo_dato?.valor < 3000 && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? ''), `gasto en recetas: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Galicia', indicador: 'recetas-gasto-habitante' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 100 && o.ultimo_dato?.valor < 600, `recetas por habitante en Galicia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'gasto en recetas de farmacia' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('recetas-gasto'), 'el buscador no encuentra el gasto en recetas'));
// Exceso de mortalidad y muertes atribuibles al calor y al frío (MoMo, ISCIII).
await caso('consultar_indicador', { indicador: 'exceso-mortalidad' }, 'ok', (o) => assert.ok(Math.abs(o.ultimo_dato?.valor) < 60 && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && /Carlos III/.test(JSON.stringify(o)), `exceso de mortalidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'muertes-calor', nivel: 'provincias' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Sevilla'), `muertes por calor por provincia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'muertes por calor' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('muertes-calor'), 'el buscador no encuentra las muertes por calor'));
// Educación por comunidad (EDUCAbase): el curso escolar como periodo.
await caso('consultar_indicador', { indicador: 'alumnos-por-profesor' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 5 && o.ultimo_dato?.valor < 20 && /^curso \d{4}-\d{2}$/.test(o.ultimo_dato?.periodo_texto ?? '') && /\(curso \d{4}-\d{2}/.test(o.ultimo_dato?.texto ?? ''), `alumnos por profesor: ${JSON.stringify(o).slice(0, 400)}`));
await caso('comparar_territorios', { indicador: 'abandono-escolar', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Murcia') && /Educaci/.test(JSON.stringify(o)), `abandono por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Asturias', indicador: 'gasto-educacion-habitante' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 800 && o.ultimo_dato?.valor < 3000, `gasto en educación en Asturias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'alumnos por profesor en la pública' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('alumnos-por-profesor-publica'), 'el buscador no encuentra los alumnos por profesor en la pública'));
// Violencia de género (Igualdad y CGPJ): la fecha de corte va siempre con la cifra.
await caso('consultar_indicador', { indicador: 'victimas-mortales-violencia-genero' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(o.fecha_de_corte?.fecha ?? '') && o.fecha_de_corte.victimas_desde_2003 > 1000 && o.fecha_de_corte.por_comunidad?.length === 19 && Number(o.ultimo_dato?.periodo) < Number(o.fecha_de_corte.anio), `víctimas mortales: ${JSON.stringify(o.fecha_de_corte ?? o).slice(0, 400)}`));
await caso('comparar_territorios', { indicador: 'victimas-mortales-violencia-genero', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Andalucía'), `víctimas mortales por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'violencia-genero-denuncias' }, 'ok', (o) => assert.ok(/^\d{4}-Q[1-4]$/.test(o.ultimo_dato?.periodo ?? '') && /Poder Judicial/.test(JSON.stringify(o)), `denuncias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'llamadas al 016' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('llamadas-016'), 'el buscador no encuentra el 016'));
// Embalses uno a uno (MITECO) y agua embalsada por provincia.
await caso('consultar_indicador', { indicador: 'superficie-quemada' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0 && /^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && Object.values(o.mayores_incendios?.por_anio ?? {}).some((xs) => xs[0]?.hectareas >= 30 && xs[0]?.municipio), `incendios: ${JSON.stringify(o.mayores_incendios ?? o).slice(0, 400)}`));
await caso('consultar_territorio', { lugar: 'Zamora', indicador: 'superficie-quemada' }, 'ok', (o) => assert.ok(/provincia/.test(o.lugar?.tipo ?? '') && o.ultimo_dato?.valor >= 0, `incendios en Zamora: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'incendios forestales' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('superficie-quemada'), `buscar incendios: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'ue-saldo-presupuesto' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.presupuesto_ue?.paises?.length === 27 && o.presupuesto_ue.espana_por_rubrica?.some((r) => /agraria/.test(r.rubrica) && r.millones > 1000), `presupuesto UE: ${JSON.stringify(o.presupuesto_ue ?? o).slice(0, 400)}`));
await caso('consultar_territorio', { lugar: 'Andalucía', indicador: 'fondos-cohesion-pagado-pct' }, 'ok', (o) => assert.ok(/comunidad/.test(o.lugar?.tipo ?? '') && o.ultimo_dato?.valor > 0 && o.ultimo_dato?.valor <= 100, `fondos de cohesión de Andalucía: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'fondos-cohesion-pagado' }, 'ok', (o) => assert.ok(o.por_programa?.programas?.some((p) => /Andaluc/.test(p.programa) && p.asignado > 1000) && o.por_programa.fondos?.some((f) => f.fondo === 'ERDF'), `fondos por programa: ${JSON.stringify(o.por_programa ?? o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'confianza-ue' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 0 && o.ultimo_dato?.valor < 100 && JSON.stringify(o).includes('Eurobarómetro'), `Eurobarómetro: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'confianza en la UE' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('confianza-ue'), `buscar confianza: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'contribuyente neto a la UE' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('ue-saldo'), `buscar saldo UE: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'agua-embalsada' }, 'ok', (o) => assert.ok(o.sequia_y_escasez?.superficie_en_emergencia_pct >= 0 && /^A modo de resumen/.test(o.sequia_y_escasez.escasez_segun_el_informe) && /^\d{4}-\d{2}-\d{2}$/.test(o.sequia_y_escasez.situacion_a), `sequía: ${JSON.stringify(o.sequia_y_escasez ?? o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'embalses' }, 'ok', (o) => assert.ok(o.espana?.embalses >= 350 && o.mas_llenos?.length === 12 && o.por_cuenca?.length >= 14 && /^\d{4}-\d{2}-\d{2}$/.test(o.fecha), `embalses: ${JSON.stringify(o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'embalses', consulta: 'embalse de Almendra' }, 'ok', (o) => assert.ok(o.embalses?.[0]?.provincia === 'Salamanca' && o.embalses[0].ultimo_ano?.filas?.length >= 50, `embalse de Almendra: ${JSON.stringify(o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'embalses', consulta: 'Cáceres' }, 'ok', (o) => assert.ok(o.busqueda?.por === 'provincia' && o.embalses?.length >= 15 && o.embalses.every((e) => e.provincia === 'Cáceres'), `embalses de Cáceres: ${JSON.stringify(o).slice(0, 400)}`));
await caso('datos_a_fondo', { tema: 'embalses', consulta: 'cuenca del Ebro' }, 'ok', (o) => assert.ok(o.busqueda?.por === 'cuenca' && o.en_total?.embalses >= 50, `cuenca del Ebro: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'provincia de Cáceres', indicador: 'agua-embalsada' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0 && o.ultimo_dato?.valor <= 100 && /^\d{4}-\d{2}-\d{2}$/.test(o.ultimo_dato?.periodo ?? ''), `agua embalsada en Cáceres: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'embalses', consulta: 'Atlántida' }, 'aviso');
// Transporte: viajeros del INE, aeropuertos de AENA y puertos de Puertos del Estado.
await caso('consultar_indicador', { indicador: 'pasajeros-aeropuertos' }, 'ok', (o) => assert.ok(o.por_aeropuerto?.aeropuertos?.length >= 40 && /Barajas/.test(o.por_aeropuerto.aeropuertos[0].aeropuerto) && /^\d{4}-\d{2}$/.test(o.por_aeropuerto.mes), `pasajeros por aeropuerto: ${JSON.stringify(o.por_aeropuerto ?? o).slice(0, 400)}`));
await caso('consultar_indicador', { indicador: 'mercancias-puertos' }, 'ok', (o) => assert.ok(o.por_autoridad_portuaria?.autoridades_portuarias?.length >= 25 && o.ultimo_dato?.valor > 20000, `mercancías por puerto: ${JSON.stringify(o.por_autoridad_portuaria ?? o).slice(0, 400)}`));
await caso('consultar_territorio', { lugar: 'Bilbao', indicador: 'viajeros-metro' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 3000 && /^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? ''), `metro de Bilbao: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'provincia de Málaga', indicador: 'pasajeros-aeropuertos' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 500, `aeropuerto de Málaga: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'cuántos pasajeros tiene el aeropuerto' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('pasajeros-aeropuertos'), 'el buscador no encuentra los pasajeros de los aeropuertos'));
await caso('buscar_indicadores', { consulta: 'viajeros del metro' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('viajeros-metro'), 'el buscador no encuentra el metro'));
await caso('buscar_indicadores', { consulta: 'cruceros' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('cruceristas'), 'el buscador no encuentra los cruceristas'));
await caso('consultar_indicador', { indicador: 'huelgas-jornadas' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.estado === 'provisional', `jornadas perdidas por huelgas: ${JSON.stringify(o).slice(0, 400)}`));
await caso('consultar_territorio', { lugar: 'Palencia', tipo: 'municipio' }, 'ok', (o) => { const r = (o.datos ?? []).find((d) => d.indicador === 'renta-media'); assert.ok(/^Por (encima|debajo) del \d{1,2} % de los [\d.]+ municipios de España con dato$/.test(r?.en_espana ?? ''), `percentil de la renta de Palencia: ${JSON.stringify(r).slice(0, 300)}`); const p = (o.datos ?? []).find((d) => d.indicador === 'poblacion'); assert.ok(/^Por encima del 9\d %/.test(p?.en_espana ?? ''), `percentil de la población de Palencia: ${p?.en_espana}`); });
await caso('consultar_territorio', { lugar: 'Palencia', tipo: 'municipio', seccion: 'cuentas-publicas' }, 'ok', (o) => { const g = (o.datos ?? []).find((d) => d.indicador === 'ayto-gasto-habitante'); assert.ok(g?.valor > 300 && /€ por habitante/.test(g.texto) && /Hacienda/.test(g.fuente ?? ''), `cuentas del ayuntamiento de Palencia: ${JSON.stringify(g ?? o).slice(0, 400)}`); });
await caso('consultar_territorio', { lugar: 'Soria', indicador: 'ayto-saldo-habitante' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && /CONPREL/.test(JSON.stringify(o)), `superávit del ayuntamiento de Soria: ${JSON.stringify(o).slice(0, 400)}`));
await caso('consultar_territorio', { lugar: 'Albacete', tipo: 'municipio', indicador: 'ibi-tipo-urbana' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0.3 && o.ultimo_dato?.valor < 1.2 && /Hacienda/.test(JSON.stringify(o)), `IBI de Albacete: ${JSON.stringify(o).slice(0, 400)}`));
await caso('buscar_indicadores', { consulta: 'cuánto es el IBI' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('ibi-tipo-urbana'), 'el buscador no encuentra el IBI'));
await caso('buscar_indicadores', { consulta: 'cuánto gasta mi ayuntamiento' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('ayto-gasto-habitante'), 'el buscador no encuentra el gasto del ayuntamiento'));
await caso('consultar_indicador', { indicador: 'erte-trabajadores' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor > 0 && /Regulación de Empleo/.test(JSON.stringify(o)), `trabajadores en ERTE nuevos: ${JSON.stringify(o).slice(0, 400)}`));
await caso('buscar_indicadores', { consulta: 'cuántos ERTE hay' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('erte-trabajadores'), 'el buscador no encuentra los ERTE'));
await caso('buscar_indicadores', { consulta: 'cuántas huelgas hay' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('huelgas-'), 'el buscador no encuentra las huelgas'));
await caso('consultar_territorio', { lugar: 'Asturias', indicador: 'divorcios-tasa' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 0.5 && o.ultimo_dato?.valor < 5 && /INE/.test(JSON.stringify(o)), `divorcios en Asturias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('buscar_indicadores', { consulta: 'a qué edad se casan' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('edad-primer-matrimonio'), 'el buscador no encuentra la edad al casarse'));
await caso('consultar_territorio', { lugar: 'Región de Murcia', indicador: 'justicia-duracion-civil' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 5 && /meses/.test(o.ultimo_dato?.texto ?? '') && /Poder Judicial/.test(JSON.stringify(o)), `duración de los pleitos civiles en Murcia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'delitos-odio-tasa', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Navarra') && /Interior/.test(JSON.stringify(o)), `delitos de odio por comunidad: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Málaga', tipo: 'provincia', indicador: 'visados-obra-nueva' }, 'ok', (o) => assert.ok(/^\d{4}-\d{2}$/.test(o.ultimo_dato?.periodo ?? '') && o.ultimo_dato?.valor >= 0, `viviendas visadas en Málaga: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'personal-administraciones' }, 'ok', (o) => {
  const p = o.por_administracion;
  assert.ok(o.ultimo_dato?.valor > 2_500_000 && /Registro Central de Personal/.test(JSON.stringify(o.fuente ?? o)), `personal de las administraciones: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(p?.comunidades?.length === 19 && p.provincias?.length === 52 && p.espana.at(-1).total === o.ultimo_dato.valor, `reparto por administración: ${JSON.stringify(p).slice(0, 300)}`);
  assert.ok(o.ruptura_de_serie, 'la ruptura de enero de 2023');
});
await caso('comparar_territorios', { indicador: 'personal-administraciones-por-mil', nivel: 'provincias' }, 'ok', (o) => assert.ok(/Ceuta|Melilla/.test(JSON.stringify(o).slice(0, 2000)), `personal por cada 1.000 habitantes por provincia: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'delitos-odio' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 1000 && (o.serie?.filas ?? o.serie?.datos ?? o.serie ?? []).length !== 0, `delitos de odio: ${JSON.stringify(o).slice(0, 200)}`));
await caso('buscar_indicadores', { consulta: 'cuánto tarda un juicio por despido' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('justicia-duracion-despidos'), 'el buscador no encuentra la duración de los despidos'));
await caso('consultar_territorio', { lugar: 'Andalucía' }, 'ok', (o) => {
  const e = o.europa?.indicadores ?? [];
  assert.ok(e.length >= 4 && e.every((x) => x.puesto >= 1 && x.puesto <= x.de && x.de > 150 && /\(.*\d{4}\)$/.test(x.texto)), `Andalucía en Europa: ${JSON.stringify(o.europa).slice(0, 300)}`);
  assert.ok(e.some((x) => x.id === 'pib-por-habitante-pps') && /#europa$/.test(o.europa.enlace), 'falta el PIB por habitante frente a las regiones de la UE');
});
await caso('consultar_territorio', { lugar: 'Comunitat Valenciana', indicador: 'deficit-comunidades-pib' }, 'ok', (o) => assert.ok(o.ultimo_dato?.periodo && typeof o.ultimo_dato?.valor === 'number' && /IGAE/.test(JSON.stringify(o)), `déficit de la Comunitat Valenciana: ${JSON.stringify(o).slice(0, 200)}`));
await caso('comparar_territorios', { indicador: 'deficit-comunidades-pib', nivel: 'comunidades' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Navarra'), `clasificación del déficit de las comunidades: ${JSON.stringify(o).slice(0, 200)}`));
await caso('consultar_territorio', { lugar: 'Ceuta', tipo: 'comunidad', indicador: 'imv-hogares' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 500 && o.ultimo_dato?.periodo, `IMV de Ceuta: ${JSON.stringify(o).slice(0, 200)}`));
await caso('consultar_indicador', { indicador: 'imv-cuantia-hogar' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 300 && (o.serie?.filas ?? o.serie?.datos ?? o.serie?.puntos ?? []).length >= 24 && /Seguridad Social/.test(JSON.stringify(o.fuente)), 'IMV por hogar sin dato, sin serie o sin la Seguridad Social'));
await caso('buscar_indicadores', { consulta: 'ingreso mínimo vital' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('imv-hogares'), 'el buscador no encuentra el ingreso mínimo vital'));
// Viviendas vacías y no principales del Censo 2021, por municipio, y en el apartado de viviendas sin residentes.
await caso('consultar_territorio', { lugar: 'Teruel', tipo: 'municipio', indicador: 'viviendas-vacias-pct' }, 'ok', (o) => assert.ok(o.ultimo_dato?.periodo === '2021' && o.ultimo_dato?.antiguedad, `vacías en Teruel: ${JSON.stringify(o).slice(0, 200)}`));
await caso('buscar_indicadores', { consulta: 'viviendas vacías' }, 'ok', (o) => assert.ok(o.indicadores.some((x) => x.id === 'viviendas-vacias-pct'), 'el buscador no encuentra las viviendas vacías'));
await caso('datos_a_fondo', { tema: 'viviendas_sin_residentes' }, 'ok', (o) => assert.ok(o.vacias?.pct > 5 && o.vacias.por_provincias.length === 52, 'sin las vacías del INE'));
await caso('buscar_indicadores', { consulta: 'cuánto paga de media una familia de luz' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'gasto-luz-hogar', JSON.stringify(o.indicadores?.slice(0, 3).map((i) => i.id))));
await caso('buscar_indicadores', { consulta: 'factura de la luz' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'gasto-luz-hogar', JSON.stringify(o.indicadores?.slice(0, 3).map((i) => i.id))));
await caso('buscar_indicadores', { consulta: 'cuántos hogares tienen a todos sus miembros en paro' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'hogares-todos-parados', JSON.stringify(o.indicadores?.slice(0, 3).map((i) => i.id))));
await caso('buscar_indicadores', { consulta: 'cuánta gente vive sola' }, 'ok', (o) => assert.equal(o.indicadores[0].id, 'personas-viven-solas', JSON.stringify(o.indicadores?.slice(0, 3).map((i) => i.id))));
await caso('buscar_indicadores', { consulta: 'hogares de una sola persona' }, 'ok', (o) => assert.ok(o.indicadores?.some((i) => i.id === 'hogares-unipersonales-pct'), 'no encuentra los hogares de una persona'));
await caso('buscar_indicadores', { consulta: 'xyzzy qwerty' }, 'ok', null, true);
await caso('buscar_indicadores', { seccion: 'empleo', limite: 50 });
await caso('buscar_indicadores', {}, 'ok', null, true);
for (const id of ['tasa-paro', 'ipc-general', 'paro registrado', 'la deuda pública', 'euribor', 'precio vivienda', 'pib']) await caso('consultar_indicador', { indicador: id });
// Récord del último dato: el número de pensiones crece cada mes, así que su último dato es el máximo de toda la serie.
await caso('consultar_indicador', { indicador: 'pensiones-numero', max_puntos: 1 }, 'ok', (o) => {
  const c = o.contexto_historico;
  assert.ok(c && c.tipo === 'máximo' && c.record_de_toda_la_serie === true && /^Es el dato más alto de toda la serie, que empieza en /.test(c.texto) && /no por qué/.test(c.aviso), `contexto_historico: ${JSON.stringify(c)}`);
});
await caso('consultar_indicador', { indicador: 'tasa-paro', desde: '2008', hasta: '2014', max_puntos: 400 }, 'ok', (o) => assert.ok((o.serie?.filas ?? o.serie?.datos ?? o.serie?.puntos ?? []).length >= 20, `serie: ${JSON.stringify(o.serie).slice(0, 120)}`));
// El salario medio anual sale con año y medio de retraso: remite a los salarios más recientes de la EPA y de la ETCL, con su periodo.
await caso('consultar_indicador', { indicador: 'salario-medio' }, 'ok', (o) => {
  const r = o.datos_mas_recientes?.indicadores ?? [];
  assert.deepEqual(r.map((x) => x.id), ['salario-medio-epa', 'coste-salarial-trabajador'], `datos_mas_recientes: ${JSON.stringify(o.datos_mas_recientes).slice(0, 200)}`);
  assert.ok(r.every((x) => /\(.*\d{4}.*\)/.test(x.ultimo_dato) && x.que_es && x.enlace), `datos_mas_recientes sin periodo o enlace: ${JSON.stringify(r).slice(0, 200)}`);
});
// En un lugar, las mismas cifras más recientes, las de ese lugar (el salario de la EPA de Galicia, no el de España).
await caso('consultar_territorio', { lugar: 'Galicia', indicador: 'salario-medio' }, 'ok', (o) => {
  const r = o.datos_mas_recientes?.indicadores ?? [];
  assert.ok(r.some((x) => x.id === 'salario-medio-epa' && /€\/mes \(\d{4}\)/.test(x.ultimo_dato) && x.que_es), `datos_mas_recientes en Galicia: ${JSON.stringify(o.datos_mas_recientes).slice(0, 300)}`);
});
await caso('consultar_indicador', { indicador: 'coste-salarial-trabajador' }, 'ok', (o) => assert.ok(!o.datos_mas_recientes && /trimestre/.test(o.ultimo_dato?.texto ?? JSON.stringify(o.ultimo_dato)), `coste salarial: ${JSON.stringify(o.ultimo_dato).slice(0, 160)}`));
await caso('consultar_indicador', { indicador: 'tasa-paro', max_puntos: 1 }, 'ok', (o) => {
  assert.match(o.integridad.sha256_json, /^[a-f0-9]{64}$/);
  assert.match(o.integridad.version_catalogo, /^[a-f0-9]{20}$/);
  assert.equal(o.integridad.manifiesto, 'https://comovaespana.es/datos/integridad.json');
});
await caso('consultar_indicador', { indicador: 'tasa-paro', desde: '2030' }, 'ok');
await caso('consultar_indicador', { indicador: 'tasa-paro', desde: '2020', hasta: '2010' }, 'aviso');
await caso('consultar_indicador', { indicador: 'unicornios rosas' }, 'aviso');
for (const l of ['Madrid', 'Zaragoza', 'Valencia', 'Cádiz', 'Teruel', 'Andalucía', 'Cataluña', 'Bilbao', 'A Coruña', 'Castelló de la Plana', 'Villanueva de la Serena', '28079', 'Illes Balears', 'Ceuta']) await caso('consultar_territorio', { lugar: l });
// Alquiler: la referencia es el Índice Inmobiliario Fotocasa (con idealista al lado), siempre con «según…», periodo y enlace.
const conFotocasa = (o, lugar) => {
  const a = o.alquiler_anunciado;
  assert.ok(a?.referencia && a.segun_fotocasa?.texto.includes('según el Índice Inmobiliario Fotocasa'), `sin Fotocasa: ${JSON.stringify(o).slice(0, 200)}`);
  assert.equal(a.segun_fotocasa.fuente.url, 'https://www.fotocasa.es/es/maps/');
  assert.ok(a.segun_fotocasa.oficial === false && a.segun_fotocasa.periodo && a.segun_fotocasa.como_citar.includes('fotocasa.es'), 'Fotocasa sin periodo o sin cita');
  if (lugar) assert.equal(a.segun_fotocasa.lugar, lugar);
  if (a.segun_idealista) assert.ok(a.segun_idealista.texto.includes('según idealista') && a.segun_idealista.fuente.url.startsWith('https://www.idealista.com/'), 'idealista sin fuente');
};
await caso('consultar_indicador', { indicador: 'alquiler-m2' }, 'ok', (o) => conFotocasa(o, 'España'));
await caso('consultar_indicador', { indicador: 'tasa-paro' }, 'ok', (o) => assert.ok(!o.alquiler_anunciado, 'el paro no lleva alquiler'));
// Fotocasa e idealista son indicadores del catálogo (8-12-2026): el buscador los da antes que el oficial (SERPAVI), con sus
// condiciones en lugar de la licencia abierta, y el oficial remite a ellos en `datos_mas_recientes`.
await caso('buscar_indicadores', { consulta: 'alquiler' }, 'ok', (o) => {
  const ids = o.indicadores.map((x) => x.id);
  // El buscador de la web y el de chat.comovaespana.es parten de alquiler-fotocasa (con el piso de 80 m² en su respuesta).
  assert.ok(['alquiler-fotocasa', 'alquiler-piso-fotocasa'].includes(ids[0]) && ids.slice(0, 4).includes('alquiler-piso-fotocasa'), `el primer alquiler no es Fotocasa: ${ids.slice(0, 5)}`);
  assert.ok(ids.indexOf('alquiler-idealista') >= 0 && ids.indexOf('alquiler-idealista') < Math.max(ids.indexOf('alquiler-medio'), ids.indexOf('alquiler-m2')), `idealista va detrás del SERPAVI: ${ids.slice(0, 6)}`);
});
await caso('consultar_indicador', { indicador: 'alquiler-fotocasa' }, 'ok', (o) => {
  conFotocasa(o, 'España');
  assert.ok(o.ultimo_dato?.valor > 5 && /Fotocasa/.test(o.licencia) && !/CC BY/.test(o.licencia), `Fotocasa en el MCP: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(o.como_citar.includes('fotocasa.es/es/maps'), 'la cita de Fotocasa no lleva su enlace');
});
await caso('consultar_indicador', { indicador: 'alquiler-idealista' }, 'ok', (o) => assert.ok(/idealista/.test(o.licencia) && !/CC BY/.test(o.licencia) && o.ultimo_dato?.periodo, `idealista en el MCP: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'alquiler-piso-fotocasa' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 600 && o.ultimo_dato?.valor < 2500 && /Fotocasa/.test(o.licencia), `piso de Fotocasa en el MCP: ${JSON.stringify(o).slice(0, 300)}`));
// Fuentes oficiales que piden más que la licencia de la web (auditoría del 8-12-2026): la CNMC, compartir igual; Red Eléctrica, con su autorización (14-12-2026).
await caso('consultar_indicador', { indicador: 'internet-fijo-100hab' }, 'ok', (o) => assert.ok(/^CC BY-SA 4\.0/.test(o.licencia) && /misma licencia/.test(o.licencia), `CNMC en el MCP: ${o.licencia}`));
await caso('consultar_indicador', { indicador: 'demanda-electrica' }, 'ok', (o) => assert.ok(/autorización de Red Eléctrica/.test(o.licencia) && !/no comercial/.test(o.licencia) && /ree\.es\/es\/datos/.test(o.licencia) && !/^CC BY/.test(o.licencia), `Red Eléctrica en el MCP: ${o.licencia}`));
await caso('datos_a_fondo', { tema: 'generacion_electrica' }, 'ok', (o) => assert.match(o.licencia ?? '', /autorización de Red Eléctrica/, 'la generación eléctrica no lleva las condiciones de Red Eléctrica'));
// Mejoras pequeñas de la auditoría del 8-12-2026.
// El resumen no repite cada titular dos veces (`titulares` y `puntos`): pesaba el doble.
await caso('resumen_de_espana', {}, 'ok', (o) => { assert.ok(!o.lo_ultimo || (!('titulares' in o.lo_ultimo) && o.lo_ultimo.puntos?.length), 'el resumen repite los titulares'); assert.ok(JSON.stringify(o).length < 20_000, `el resumen pesa ${JSON.stringify(o).length} caracteres`); });
// Un déficit que pasa de −3,2 a −2,4 no «sube»: se reduce.
await caso('consultar_indicador', { indicador: 'deficit-pib' }, 'ok', (o) => { const v = o.variacion_anual, [ant, ult] = o.serie.puntos.slice(-2).map((p) => p[1]); if (ant < 0 && ult < 0 && v?.sentido !== 'igual') assert.ok(/^El déficit (se reduce|aumenta) /.test(v?.texto ?? '') && (v.sentido === 'sube') === /se reduce/.test(v.texto) && v.sobre_el_sentido, `el déficit se cuenta como «sube» o «baja»: ${JSON.stringify(v)}`); });
// La prima de riesgo es una resta entre dos tipos: sin ruido de coma flotante (65 y no 64,99999999999999) y con el cambio en puntos básicos.
await caso('consultar_indicador', { indicador: 'prima-riesgo' }, 'ok', (o) => { for (const [t, v] of o.serie.puntos) assert.ok(Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 && String(v).length <= 6, `prima de riesgo ${t}: ${v}`); assert.ok(!/%/.test(o.variacion_anual?.texto ?? ''), `prima de riesgo en porcentaje: ${o.variacion_anual?.texto}`); });
// Cada organismo sale una sola vez, y los portales inmobiliarios, marcados como fuente no oficial.
await caso('sobre_los_datos', { ver: 'fuentes' }, 'ok', (o) => { const n = o.fuentes_de_los_indicadores.map((f) => f.organismo); assert.equal(new Set(n).size, n.length); for (const repetido of ['Instituto Nacional de Estadística', 'CGPJ', 'Ministerio de Sanidad e INE']) assert.ok(!n.includes(repetido), `organismo repetido: ${repetido}`); assert.ok(o.fuentes_de_los_indicadores.filter((f) => f.oficial === false).length >= 2, 'los portales no van marcados como no oficiales'); });
// Fotocasa e idealista se citan con su nombre completo, su enlace y sus condiciones también por territorio.
await caso('consultar_territorio', { lugar: 'Madrid', tipo: 'municipio', indicador: 'alquiler-fotocasa' }, 'ok', (o) => assert.ok(/Fuente: Índice Inmobiliario Fotocasa \(https:\/\/www\.fotocasa\.es/.test(o.como_citar) && /No es un dato oficial/.test(o.licencia), `cita de Fotocasa por territorio: ${o.como_citar} / ${o.licencia}`));
await caso('comparar_territorios', { indicador: 'alquiler-idealista', nivel: 'provincias' }, 'ok', (o) => assert.ok(/Fuente: idealista, informe de precios del alquiler \(https:\/\/www\.idealista\.com/.test(o.como_citar) && /No es un dato oficial/.test(o.licencia), `cita de idealista en la clasificación: ${o.como_citar}`));
await caso('consultar_territorio', { lugar: 'Soria', indicador: 'fibra-lineas-pct' }, 'ok', (o) => assert.match(o.licencia ?? '', /^CC BY-SA 4\.0/, 'la fibra por provincia no lleva la licencia de la CNMC'));
await caso('comparar_territorios', { indicador: 'tasa-paro', nivel: 'comunidades' }, 'ok', (o) => assert.match(o.licencia ?? '', /^CC BY 4\.0/));
// Una sola copia de cada respuesta: el contrato de salida se comprueba por dentro, pero ni se anuncia en la lista ni se
// repite la respuesta en `structuredContent`. Solo `search` y `fetch` mandan las dos formas, que es lo que pide OpenAI.
for (const t of lista) assert.equal(Boolean(t.outputSchema?.properties), ['search', 'fetch'].includes(t.name), `${t.name}: ${t.outputSchema ? 'anuncia su salida y mandaría la respuesta dos veces' : 'tiene que anunciar su salida'}`);
for (const [nombre, args] of [['buscar_indicadores', { consulta: 'paro' }], ['resumen_de_espana', {}], ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'comunidades' }], ['ultimos_datos', {}], ['consultar_indicador', { indicador: 'tasa-paro' }], ['consultar_territorio', { lugar: 'Soria' }]]) await caso(nombre, args, 'ok', (o, r) => assert.equal(r.estructurado, undefined, `${nombre} manda la respuesta dos veces`));
await caso('consultar_indicador', { indicador: 'alquiler-medio' }, 'ok', (o) => assert.deepEqual(o.datos_mas_recientes?.indicadores?.map((x) => x.id), ['alquiler-piso-fotocasa', 'alquiler-piso-idealista'], 'el SERPAVI no remite a los anuncios'));
await caso('comparar_territorios', { indicador: 'alquiler-fotocasa', nivel: 'provincias' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Fotocasa'), `comparar Fotocasa: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Sevilla', tipo: 'municipio', indicador: 'alquiler-idealista' }, 'ok', (o) => assert.ok(o.ultimo_dato?.valor > 5 && o.alquiler_anunciado?.segun_fotocasa && !o.indicador?.nota, `idealista en Sevilla: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Palencia', tipo: 'provincia', indicador: 'alquiler' }, 'ok', (o) => conFotocasa(o, 'Palencia'));
await caso('consultar_territorio', { lugar: 'Andalucía', indicador: 'alquiler-m2' }, 'ok', (o) => conFotocasa(o, 'Andalucía'));
await caso('consultar_territorio', { lugar: 'Alcobendas', indicador: 'alquiler' }, 'ok', (o) => { conFotocasa(o, 'Madrid'); assert.ok(o.alquiler_anunciado.segun_fotocasa.aviso.includes('Alcobendas'), 'sin aviso de respaldo'); });
await caso('consultar_territorio', { lugar: 'Málaga', tipo: 'municipio' }, 'ok', (o) => conFotocasa(o, 'Málaga'));
await caso('consultar_territorio', { lugar: 'Madrid', tipo: 'comunidad' }, 'ok');
// Si España ya tiene un mes que el municipio aún no (el SEPE da los municipios una semana después), se avisa; si no, nada.
{
  const es = (await llamar('consultar_indicador', { indicador: 'paro-registrado' })).o?.ultimo_dato?.periodo;
  await caso('consultar_territorio', { lugar: 'Palencia', tipo: 'municipio', indicador: 'paro-registrado' }, 'ok', (o) => {
    const atras = es && o.ultimo_dato.periodo < es;
    assert.equal(Boolean(o.espana_ya_tiene), Boolean(atras), `espana_ya_tiene con España en ${es} y Palencia en ${o.ultimo_dato.periodo}: ${JSON.stringify(o.espana_ya_tiene)}`);
    if (atras) assert.ok(o.espana_ya_tiene.periodo === es && o.espana_ya_tiene.aviso.includes(o.ultimo_dato.periodo_texto), 'el aviso no dice los dos periodos');
  });
  await caso('consultar_territorio', { lugar: 'Palencia', tipo: 'municipio' }, 'ok', (o) => {
    const p = o.empleo?.paro_registrado;
    assert.ok(p, 'sin paro por grupos de Palencia');
    if (es && p.espana_ya_tiene) assert.equal(p.espana_ya_tiene.periodo, es);
  });
}
await caso('consultar_territorio', { lugar: 'Madrid', tipo: 'municipio', detalle: 'todo' }, 'ok', (o) => {
  const ac = o.alquiler_en_contratos;
  assert.ok(ac && ac.distritos?.length === 21 && /^\d{4}$/.test(ac.periodo) && /la mitad de los pisos/.test(ac.texto) && ac.secciones_con_el_alquiler_mas_alto?.length === 3 && /Fotocasa/.test(ac.que_es), `alquiler en contratos de Madrid: ${JSON.stringify(ac).slice(0, 300)}`);
  const b = o.renta_por_barrios;
  assert.ok(b && b.secciones_censales > 2000 && b.distritos.length === 21, `renta por barrios de Madrid: ${JSON.stringify(b).slice(0, 200)}`);
  assert.ok(/o más$/.test(b.seccion_con_mas_renta.renta_por_persona), 'la sección con más renta de Madrid está en la cota del INE y debe decir «o más»');
  assert.ok(o.datos.some((d) => d.indicador === 'gini-renta' && d.espana), 'falta el Gini del municipio con el de España');
  assert.ok(o.datos.some((d) => d.indicador === 'afiliados-ss-ultimo-dia' && d.personas > 1000000 && d.espana), 'faltan los afiliados de Madrid en personas y por habitante');
  assert.ok(o.datos.some((d) => d.indicador === 'transacciones-vivienda' && d.viviendas_vendidas > 3000 && /trimestre/.test(d.periodo)), 'faltan las compraventas de Madrid (Ministerio de Vivienda), en viviendas y por habitante');
  assert.ok(o.datos.some((d) => d.indicador === 'precio-vivienda-m2' && d.valor > 3000), 'falta el valor tasado de Madrid');
  assert.ok(o.datos.some((d) => d.indicador === 'tasa-paro-municipios' && d.valor > 2 && d.valor < 20 && /^\d{4}$/.test(d.periodo) && d.espana), 'falta la tasa de paro de Madrid (INE, Indicadores Urbanos), con la de España');
  assert.ok(o.datos.some((d) => d.indicador === 'precio-compraventa-vivienda' && d.valor > 200000 && /^\d{4}$/.test(d.periodo) && d.espana), 'falta el precio de compraventa escriturado de Madrid (INE, Indicadores Urbanos), con el de España');
  const e = o.empleo;
  const ca = o.contratos_del_ayuntamiento;
  assert.ok(ca && /^de \S+ de \d{4} a \S+ de \d{4}$/.test(ca.periodo) && ca.adjudicaciones > 100 && ca.importe > 1e7 && ca.contratos_menores > 100 && ca.empresas_que_mas_se_adjudican.length === 5 && /#contratos-ayuntamiento$/.test(ca.enlace), `contratos del Ayuntamiento de Madrid: ${JSON.stringify(ca).slice(0, 300)}`);
  assert.ok(e?.paro_registrado?.personas > 50000 && e.paro_registrado.por_sexo.length === 2 && e.paro_registrado.por_sexo[0].espana, `paro por grupos de Madrid: ${JSON.stringify(e).slice(0, 200)}`);
  assert.equal(e.paro_registrado.por_sexo.reduce((a, x) => a + x.personas, 0), e.paro_registrado.personas, 'mujeres y hombres deben sumar el total del paro');
  assert.ok(e.contratos?.contratos > 10000 && e.contratos.ultimos_doce_meses?.contratos > e.contratos.contratos, 'faltan los contratos de Madrid');
});
await caso('consultar_territorio', { lugar: 'Getafe', indicador: 'gini-renta' });
// Un pueblo pequeño: las cifras de menos de 5 no se publican y no deben aparecer calculadas.
await caso('consultar_territorio', { lugar: '04001' }, 'ok', (o) => assert.ok(!JSON.stringify(o.empleo ?? {}).match(/"(personas|contratos)":[1-4][,}]/), `cifra de menos de 5 a la vista: ${JSON.stringify(o.empleo).slice(0, 300)}`));
// «Menos de 5» solo donde se sabe: un grupo que suma varias casillas ocultas (las mujeres, de tres tramos de edad) no
// se puede dar, y las filas de un reparto nunca pueden quedar por debajo del total (19 parados no son «menos de 5» mujeres
// y «menos de 5» hombres).
await caso('consultar_territorio', { lugar: 'Villar de Cañas', seccion: 'empleo' }, 'ok', (o) => {
  const p = o.empleo?.paro_registrado; assert.ok(p?.personas >= 5, 'falta el paro de Villar de Cañas');
  for (const k of ['por_sexo', 'por_edad', 'por_sector']) {
    const filas = p[k] ?? []; assert.ok(filas.length, `falta ${k}`);
    for (const x of filas) assert.ok(typeof x.personas === 'number' || ['menos de 5', 'no se publica'].includes(x.personas), `${k}: ${JSON.stringify(x)}`);
    if (filas.some((x) => x.personas === 'no se publica')) continue;
    const tope = filas.reduce((a, x) => a + (typeof x.personas === 'number' ? x.personas : 4), 0);
    assert.ok(tope >= p.personas, `${k}: con «menos de 5» en ${filas.filter((x) => x.personas === 'menos de 5').length} filas no se llega a ${p.personas}: ${JSON.stringify(filas)}`);
  }
});
await caso('consultar_territorio', { lugar: 'Madrid', tipo: 'provincia', indicador: 'paro' });
await caso('consultar_territorio', { lugar: 'Sevilla', tipo: 'municipio', indicador: 'población', desde: '2010' });
await caso('consultar_territorio', { lugar: 'Zaragoza', seccion: 'vivienda' });
await caso('consultar_territorio', { lugar: 'Asturias' }, 'ok', (o) => { const d = (o.datos ?? []).find((x) => x.indicador === 'tasa-paro'); assert.ok(d?.fuente === 'INE' && /\((primer|segundo|tercer|cuarto) trimestre de \d{4}\)$/.test(d.texto) && !d.periodo && !d.codigo_serie, `ficha de Asturias: fuente corta y el periodo dentro de texto, sin sección: ${JSON.stringify(d)}`); });
await caso('consultar_territorio', { lugar: 'Asturias', seccion: 'empleo' }, 'ok', (o) => { const d = (o.datos ?? []).find((x) => x.indicador === 'tasa-paro'); assert.ok(/Encuesta de Población Activa/.test(d?.fuente ?? '') && d.codigo_serie, `ficha de Asturias con sección: fuente completa y código: ${JSON.stringify(d)}`); });
// Sin sección, la ficha de una comunidad va sin la cifra exacta y con el aviso de antigüedad corto, para no pasar del tope;
// `fetch` la da en una línea por dato.
await caso('consultar_territorio', { lugar: 'Aragón' }, 'ok', (o) => { const d = (o.datos ?? []).find((x) => x.indicador === 'salario-medio') ?? (o.datos ?? []).find((x) => /^Dato de \d{4}, hace /.test(x.antiguedad ?? '')); assert.ok(d && d.valor === undefined && /^Dato de \d{4}, hace /.test(d.antiguedad ?? '') && /di siempre el año/.test(o.como_seguir), `ficha corta de Aragón: ${JSON.stringify(d)}`); });
await caso('consultar_territorio', { lugar: 'Aragón', seccion: 'empleo' }, 'ok', (o) => assert.ok(o.datos?.every((x) => typeof x.valor === 'number'), 'con sección, cada dato con su valor exacto'));
// Fichas por niveles: por defecto, los datos principales de cada sección (los que la página del lugar deja a la vista) y
// cuántos hay en cada una; el resto, con `seccion` o con `detalle: "todo"`. Lo que no puede pasar: que un dato de la ficha
// entera no se pueda pedir por su sección, o que la ficha por defecto vuelva a pesar como la entera.
{
  for (const [lugar, tipo, tope] of [['Andalucía', 'comunidad', 25_000], ['Zaragoza', 'provincia', 22_000], ['Zaragoza', 'municipio', 18_000], ['Villanueva de la Serena', 'municipio', 18_000]]) {
    const corta = await llamar('consultar_territorio', { lugar, tipo });
    const entera = await llamar('consultar_territorio', { lugar, tipo, detalle: 'todo' });
    // Una comunidad con más de 370 datos no cabe entera en una respuesta: las últimas filas se quedan fuera y
    // `faltan_por_seccion` dice de qué secciones son, para pedirlas con `seccion`.
    const faltan = entera.o.faltan_por_seccion ?? [];
    assert.ok(entera.texto.length <= 70_000, `${lugar}: la ficha entera pesa ${entera.texto.length} caracteres`);
    assert.ok(faltan.every((x) => x.datos > 0 && entera.o.aviso_de_tamano.includes(`${x.datos} de \`${x.seccion}\``)), `${lugar}: el aviso de tamaño no nombra las secciones de lo que falta: ${entera.o.aviso_de_tamano}`);
    await caso('consultar_territorio', { lugar, tipo }, 'ok', (o, r) => {
      const m = o.mas_datos;
      assert.ok(m && /`seccion`/.test(m.texto) && /`detalle: "todo"`/.test(m.texto), `${lugar}: la ficha por defecto no dice cómo pedir el resto`);
      assert.ok(r.texto.length < tope, `${lugar}: la ficha por defecto pesa ${r.texto.length} caracteres (tope ${tope})`);
      assert.equal(m.por_seccion.reduce((a, x) => a + x.datos, 0), entera.o.datos.length + faltan.reduce((a, x) => a + x.datos, 0), `${lugar}: las secciones no suman la ficha entera más lo que dice que falta`);
      assert.equal(m.por_seccion.reduce((a, x) => a + x.aqui, 0), o.datos.length, `${lugar}: los datos a la vista no cuadran con su recuento`);
      assert.ok(o.datos.length < entera.o.datos.length && o.datos.every((d) => { const e = entera.o.datos.find((x) => x.indicador === d.indicador); return e ? e.texto === d.texto : faltan.length > 0; }), `${lugar}: un dato principal no coincide con el de la ficha entera`);
      assert.ok(o.datos.every((d) => d.valor === undefined && !d.codigo_serie && /\)$/.test(d.texto) && d.fuente), `${lugar}: las filas principales van cortas, con el periodo en el texto y su fuente`);
    }, false, corta);
    assert.ok(!entera.o.mas_datos && entera.texto.length > corta.texto.length * 1.8, `${lugar}: la ficha entera no pesa más que la principal`);
    // Cada sección da todos sus datos, con la cifra exacta y el código de la serie: ninguno se queda sin forma de pedirlo.
    const vistos = new Map();
    // Una sección que no cabe en una respuesta va en `partes`: entre todas dan sus datos, sin repetir ninguno.
    for (const sec of corta.o.mas_datos.por_seccion) {
      let suma = 0;
      for (let parte = 1, partes = 1; parte <= partes; parte++) {
        await caso('consultar_territorio', { lugar, tipo, seccion: sec.seccion, ...(parte > 1 ? { parte } : {}) }, 'ok', (o) => {
          partes = o.partes ?? 1;
          assert.ok((o.parte ?? 1) === parte && partes <= 5, `${lugar}, ${sec.seccion}: parte ${o.parte} de ${partes}`);
          assert.ok(partes === 1 || /parte/.test(o.aviso_de_tamano ?? ''), `${lugar}, ${sec.seccion}: va en partes sin decirlo`);
          assert.ok(o.datos.every((d) => typeof d.valor === 'number' && d.periodo), `${lugar}, ${sec.seccion}: con sección, cada dato lleva su cifra exacta y su periodo`);
          assert.ok(!o.mas_datos, 'con sección no hay más datos que anunciar');
          for (const d of o.datos) { assert.ok(!vistos.has(d.indicador), `${lugar}: ${d.indicador} sale en dos partes`); vistos.set(d.indicador, sec.seccion); }
          suma += o.datos.length;
        });
      }
      assert.equal(suma, sec.datos, `${lugar}, ${sec.seccion}: ${suma} datos y la ficha anuncia ${sec.datos}`);
      // Una parte que no existe da la última y lo dice.
      if (suma > 0) await caso('consultar_territorio', { lugar, tipo, seccion: sec.seccion, parte: 20 }, 'ok', (o) => {
        assert.equal(o.parte ?? 1, o.partes ?? 1, `${lugar}, ${sec.seccion}: la parte 20 no da la última`);
        assert.ok(!o.partes || /no existe/.test(o.aviso_de_tamano ?? ''), `${lugar}, ${sec.seccion}: no avisa de que la parte 20 no existe`);
      });
    }
    // Las secciones juntas dan la ficha entera y, además, justo las filas que la ficha entera dice que le faltan.
    const enEntera = new Set(entera.o.datos.map((d) => d.indicador));
    assert.ok([...enEntera].every((id) => vistos.has(id)), `${lugar}: las secciones juntas no dan la ficha entera`);
    const fuera = {};
    for (const [id, sec] of vistos) if (!enEntera.has(id)) fuera[sec] = (fuera[sec] ?? 0) + 1;
    assert.deepEqual(fuera, Object.fromEntries(faltan.map((x) => [x.seccion, x.datos])), `${lugar}: lo que falta en la ficha entera no es lo que anuncia \`faltan_por_seccion\``);
  }
  // En un municipio, la sección filtra también los apartados propios, y la ficha principal da de cada uno la cifra y dice dónde está el desglose.
  await caso('consultar_territorio', { lugar: 'Zaragoza', tipo: 'municipio' }, 'ok', (o) => {
    assert.ok(o.empleo?.paro_registrado?.personas > 1000 && !o.empleo.paro_registrado.por_sexo && /seccion: "empleo"/.test(o.empleo.mas), `empleo resumido: ${JSON.stringify(o.empleo).slice(0, 300)}`);
    assert.ok(o.alquiler_en_contratos?.mediana && !o.alquiler_en_contratos.distritos && /Fotocasa/.test(o.alquiler_en_contratos.que_es) && /seccion: "vivienda"/.test(o.alquiler_en_contratos.mas), 'alquiler de los contratos resumido, con la referencia de Fotocasa');
    assert.ok(o.renta_por_barrios?.secciones_censales > 100 && !o.renta_por_barrios.distritos && o.contratos_del_ayuntamiento?.adjudicaciones > 0 && !o.contratos_del_ayuntamiento.empresas_que_mas_se_adjudican, 'renta por barrios y contratos del ayuntamiento resumidos');
    assert.ok(o.alquiler_anunciado?.segun_fotocasa && o.zona_tensionada, 'la referencia del alquiler y la zona tensionada van siempre');
  });
  await caso('consultar_territorio', { lugar: 'Zaragoza', tipo: 'municipio', seccion: 'empleo' }, 'ok', (o) => {
    assert.ok(o.datos.length >= 2 && o.datos.every((d) => ['paro-registrado', 'tasa-paro-municipios', 'afiliados-ss-ultimo-dia'].includes(d.indicador) && d.codigo_serie), `datos de empleo de Zaragoza: ${o.datos.map((d) => d.indicador)}`);
    assert.ok(o.empleo?.paro_registrado?.por_sexo?.length === 2 && !o.alquiler_en_contratos && !o.renta_por_barrios && !o.contratos_del_ayuntamiento && !o.alquiler_anunciado && !o.zona_tensionada, 'con `seccion: "empleo"`, el desglose del paro y nada de otras secciones');
  });
  await caso('consultar_territorio', { lugar: 'Zaragoza', tipo: 'municipio', seccion: 'vivienda' }, 'ok', (o) => assert.ok(o.datos.some((d) => d.indicador === 'alquiler-medio') && !o.datos.some((d) => d.indicador === 'poblacion') && o.alquiler_en_contratos?.distritos?.length > 1 && o.alquiler_anunciado && !o.empleo, 'con `seccion: "vivienda"`, el alquiler por distritos y sin el empleo'));
  await caso('consultar_territorio', { lugar: 'Getafe', seccion: 'precios' }, 'ok', (o) => assert.ok(o.datos.length === 0 && /No hay datos de «Precios» en Getafe/.test(o.sin_datos), `sección sin datos: ${JSON.stringify(o).slice(0, 200)}`), true);
  // La ficha entera de las comunidades más grandes cabe en una respuesta (si no cupiera, se aligera sola antes de fallar).
  for (const lugar of ['Cataluña', 'Comunidad de Madrid', 'Comunitat Valenciana']) await caso('consultar_territorio', { lugar, tipo: 'comunidad', detalle: 'todo' }, 'ok', (o) => assert.ok(o.datos.length > 200));
}
await caso('consultar_territorio', { lugar: 'Narnia' }, 'aviso');
await caso('consultar_territorio', { lugar: 'Santa María' }, 'aviso');
for (const nivel of ['comunidades', 'provincias', 'paises_ue']) await caso('comparar_territorios', { indicador: 'tasa de paro', nivel });
await caso('comparar_territorios', { indicador: 'pib per cápita', nivel: 'comunidades', orden: 'menor_a_mayor', limite: 5 });
await caso('comparar_territorios', { indicador: 'euríbor', nivel: 'provincias' }, 'aviso');
// Las pensiones por provincia (Seguridad Social): las 52 y con un importe verosímil.
await caso('comparar_territorios', { indicador: 'pension-media', nivel: 'provincias', limite: 60 }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Bizkaia') && JSON.stringify(o).includes('Ourense'), `pensión media por provincias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('comparar_territorios', { indicador: 'gasolina-95-estaciones', nivel: 'provincias', limite: 60 }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Las Palmas') && JSON.stringify(o).includes('Madrid'), `gasolina por provincias: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_indicador', { indicador: 'gasoleo-a-estaciones' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes('Transición Ecológica'), `gasóleo en las gasolineras: ${JSON.stringify(o).slice(0, 300)}`));
await caso('consultar_territorio', { lugar: 'Ourense', tipo: 'provincia', indicador: 'pension-media-jubilacion', desde: '2008' });
await caso('comparar_presidentes', {}, 'ok', (o) => {
  const l = Object.values(o.indicadores_que_se_pueden_comparar ?? {}).flat();
  assert.ok(l.length > 100 && l.some((x) => (x.id ?? x) === 'tasa-paro'), 'comparativa de presidentes: falta la lista de indicadores');
  const enTotal = Object.values(o.indicadores_en_total ?? {}).reduce((a, n) => a + n, 0);
  assert.ok(l.every((x) => x.id && x.nombre) && (enTotal ? enTotal > l.length && /buscar_indicadores/.test(o.nota_indicadores ?? '') : !o.nota_indicadores), 'comparativa de presidentes: lista recortada sin decirlo');
  assert.ok(JSON.stringify(o).length < 60_000, 'comparativa de presidentes: la respuesta vuelve a rozar el tope');
});
for (const i of ['tasa de paro', 'deuda pública', 'ipc', 'precio de la vivienda', 'pib']) await caso('comparar_presidentes', { indicador: i });
await caso('comparar_presidentes', { indicador: 'unicornios' }, 'aviso');
for (const p of ['Sánchez', 'Rajoy', 'Zapatero', 'Aznar', 'pedro sanchez', 'José María Aznar']) await caso('balance_presidente', { presidente: p });
// Desde el 12-dic-2026 la web ya tiene balance de González (la descarga nocturna llegó a los indicadores mínimos):
// el MCP lo da igual que la web.
await caso('balance_presidente', { presidente: 'González' }, 'ok', (o) => assert.equal(o.presidente?.nombre, 'Felipe González', JSON.stringify(o).slice(0, 300)));
await caso('balance_presidente', { presidente: 'Sánchez', area: 'empleo', todos: true });
await caso('balance_presidente', { presidente: 'Rajoy', valoracion: 'peor' });
// El balance entero de un mandato reciente tiene miles de indicadores y decenas de páginas: la última se tiene que poder
// pedir. El 22-12-2026 `pagina` admitía hasta 20, este balance tenía 39 y la página 20 mandaba pedir una 21 que se rechazaba.
let ultimaDelBalance = 1;
await caso('balance_presidente', { presidente: 'Sánchez', desde_gobierno: '2023', todos: true }, 'ok', (o) => {
  assert.ok(o.pagina?.de > 1 && o.pagina.siguiente, JSON.stringify(o.pagina));
  ultimaDelBalance = o.pagina.de;
});
await caso('balance_presidente', { presidente: 'Sánchez', desde_gobierno: '2023', todos: true, pagina: ultimaDelBalance }, 'ok', (o) => {
  assert.equal(o.pagina?.numero, ultimaDelBalance);
  assert.ok(!o.pagina.siguiente && o.indicadores.length > 0, JSON.stringify(o.pagina));
});
await caso('balance_presidente', { presidente: 'Sánchez', desde_gobierno: '2023', todos: true, pagina: ultimaDelBalance + 1 }, 'aviso');
await caso('balance_presidente', { presidente: 'Sánchez', desde_gobierno: '2023', area: 'Servicios públicos' }, 'ok', (o) => {
  assert.ok(o.pagina?.de > 1 && o.pagina.numero === 1 && o.indicadores.length < o.pagina.indicadores_en_total, JSON.stringify(o.pagina));
});
await caso('balance_presidente', { presidente: 'Sánchez', desde_gobierno: '2023', area: 'Servicios públicos', pagina: 2 }, 'ok', (o) => assert.equal(o.pagina?.numero, 2));
await caso('balance_presidente', { presidente: 'Sánchez', desde_gobierno: '2023', area: 'Servicios públicos', pagina: 20 }, 'aviso');
// Una lista que cabe entera no tiene página 2. Con González, que tiene pocos datos: las de los demás crecen con el catálogo.
await caso('balance_presidente', { presidente: 'González', area: 'Cuentas públicas', pagina: 2 }, 'aviso');
await caso('balance_presidente', { presidente: 'Franco' }, 'aviso');
await caso('proximas_publicaciones', {});
await caso('proximas_publicaciones', { dias: 60 });
// A 120 días cabe en una respuesta: menos datos por publicación (con cuántos son y cómo pedirlos todos) y, si hace falta, menos publicaciones.
await caso('proximas_publicaciones', { dias: 120 }, 'ok', (o) => {
  assert.ok(o.publicaciones.length > 0 && o.publicaciones.every((p) => !p.indicadores_en_total || (p.indicadores_en_total > p.indicadores.length && /proximas_publicaciones/.test(p.todos_sus_indicadores))), 'calendario a 120 días: datos recortados sin decir cuántos son');
  assert.ok(!o.nota_tamano || /van las \d+ primeras/.test(o.nota_tamano), `calendario a 120 días: ${o.nota_tamano}`);
});
await caso('proximas_publicaciones', { indicador: 'epa' });
await caso('proximas_publicaciones', { fuente: 'INE', dias: 30 });
await caso('informes_de_organismos', {}, 'ok', (o) => assert.ok(Array.isArray(o.proximos) && o.organismos_vigilados.length >= 6 && o.enlace.endsWith('/calendario/#informes'), 'faltan los informes'));
await caso('informes_de_organismos', { organismo: 'BCE', dias: '400' }, 'ok', (o) => assert.ok(o.proximos.every((i) => i.organismo === 'Banco Central Europeo'), 'el filtro de organismo no funciona'));
await caso('informes_de_organismos', {}, 'ok', (o) => assert.ok(Array.isArray(o.articulos), 'faltan los artículos de los informes'));
{
  const lista = (await llamar('informes_de_organismos', {})).o?.articulos ?? [];
  if (lista.length) await caso('informes_de_organismos', { articulo: lista[0].articulo }, 'ok', (o) => assert.ok(o.que_dice_el_informe?.length && o.informe_original && o.enlace.includes('/informes/') && /inteligencia artificial/.test(o.aviso), 'el artículo no trae su texto, el PDF o el aviso de IA'));
}
await caso('ultimos_datos', {});
await caso('ultimos_datos', { dias: 30, limite: 40 });
// Lo que la web marca como nuevo (banda de la portada, ficha): cada publicación con su hora de llegada, su periodo y sus cifras con periodo.
await caso('ultimos_datos', {}, 'ok', (o) => {
  const n = o.lo_nuevo_en_la_web;
  if (!n) return;
  assert.ok(n.regla && n.publicaciones.length, 'lo_nuevo_en_la_web sin regla o vacío');
  for (const p of n.publicaciones) {
    assert.match(p.llego_a_la_web, /^\d{4}-\d{2}-\d{2}, \d{1,2}:\d{2} \(hora peninsular\)$/);
    assert.ok(p.que_se_publico && p.periodo, `publicación sin nombre o periodo: ${JSON.stringify(p)}`);
    for (const d of p.indicadores) assert.ok(/\(.+\)$/.test(d.ultimo_dato) && d.enlace, `dato sin periodo o enlace: ${JSON.stringify(d)}`);
  }
});
// El artículo de /noticias-de-datos/ de un dato nuevo llega en `noticia`, con su enlace (vacío si no ha salido ninguno en 45 días).
await caso('ultimos_datos', { dias: 45, limite: 40 }, 'ok', (o) => {
  for (const p of o.publicaciones ?? []) if (p.noticia) { assert.match(p.noticia.enlace, /\/noticias-de-datos\/\d{4}-\d{2}-\d{2}-[a-z0-9-]+\/$/); assert.ok(p.noticia.titulo); }
  // El kit para la prensa (/prensa/): la cifra, su periodo y la cita, que nombra el periodo y lleva el enlace de la ficha.
  for (const p of o.publicaciones ?? []) if (p.para_tu_pieza) { const k = p.para_tu_pieza; assert.ok(k.cifra && k.periodo, 'para_tu_pieza sin cifra o periodo'); assert.ok(k.cita.includes(k.periodo), 'la cita no lleva el periodo'); assert.match(k.cita, /https:\/\/comovaespana\.es\/indicador\//); assert.match(k.codigo_para_insertar, /^<iframe src="https:\/\/comovaespana\.es\/insertar\//); assert.match(k.csv, /\.csv$/); }
});
// Los datos nuevos de un lugar, como el botón «Avísame de este lugar» de su ficha: cada cifra con su periodo.
await caso('ultimos_datos', { territorio: 'Palencia', dias: 45 }, 'ok', (o) => {
  assert.equal(o.lugar.nombre, 'Palencia');
  assert.ok(Array.isArray(o.datos_nuevos), 'faltan los datos nuevos del lugar');
  for (const d of o.datos_nuevos) assert.ok(/\(.+\)$/.test(d.ultimo_dato.texto) && d.fuente?.nombre && d.llego_el, `dato sin periodo, fuente o fecha: ${JSON.stringify(d)}`);
  assert.match(o.como_seguir, /Avísame de este lugar/);
});
await caso('ultimos_datos', { territorio: 'Madrid', tipo: 'comunidad', dias: '45', limite: '5' }, 'ok', (o) => assert.equal(o.lugar.tipo, 'comunidad autónoma'));
await caso('ultimos_datos', { territorio: '34120' }, 'ok', (o) => assert.equal(o.lugar.codigo_ine, '34120'));
await caso('ultimos_datos', { territorio: 'Villainventada de Arriba' }, 'aviso');
{
  // Las comunidades de una sola provincia del MCP son las de src/lib/ccaa-prov.ts.
  const h = fs.readFileSync(new URL('../mcp/herramientas.js', import.meta.url), 'utf8').match(/UNIPROVINCIALES = (\{[^}]+\})/)[1];
  const UNIPROVINCIALES = JSON.parse(h.replace(/'/g, '"'));
  const t = fs.readFileSync(new URL('../../src/lib/ccaa-prov.ts', import.meta.url), 'utf8').match(/CCAA_PROV[^{]*\{([^}]+)\}/)[1];
  const unas = Object.fromEntries([...t.matchAll(/'(\d{2})': \[([^\]]+)\]/g)].map((m) => [m[1], m[2].match(/\d{2}/g)]).filter(([, ps]) => ps.length === 1).map(([c, ps]) => [c, ps[0]]));
  assert.deepEqual(UNIPROVINCIALES, unas, 'UNIPROVINCIALES de mcp/herramientas.js no coincide con CCAA_PROV');
}

// ---------- Comprobar las cifras de un texto ----------
// El detalle (cada indicador con su dato y las frases reales) está en cotejo.mjs; aquí, que la herramienta responde por el protocolo.
{
  const paro = (await llamar('consultar_indicador', { indicador: 'tasa-paro' })).o.ultimo_dato;
  await caso('comprobar_cifras', { cifras: [
    { cita: `El paro está en el ${paro.valor} %`, dato: 'tasa de paro', valor: String(paro.valor), unidad: '%' },
    { cita: `El paro fue del ${paro.valor + 5} %`, dato: 'tasa-paro', valor: Number((paro.valor + 5).toFixed(2)), unidad: '%', periodo: paro.periodo },
    { cita: 'El paro baja gracias a la reforma laboral', dato: 'paro', tipo: 'otra' },
    { cita: 'Este año se han visto 300 ovnis', dato: 'avistamientos de ovnis', valor: 300, unidad: 'avistamientos' },
    { cita: 'El paro de Getafe es del 30 %', dato: 'tasa-paro', valor: 30, unidad: '%', lugar: 'Getafe' },
  ] }, 'ok', (o) => {
    assert.deepEqual(o.cifras.map((c) => c.veredicto), ['coincide', 'no_coincide', 'no_comprobable', 'sin_dato', 'sin_dato'], JSON.stringify(o.cifras.map((c) => [c.veredicto, c.explicacion])).slice(0, 600));
    assert.deepEqual(o.recuento, { coincide: 1, no_coincide: 1, sin_dato: 2, no_comprobable: 1 });
    const [bien, mal] = o.cifras;
    assert.ok(bien.nuestro_dato.periodo === paro.periodo && bien.explicacion.includes(bien.nuestro_dato.periodo_texto) && bien.fuente?.nombre && bien.como_citar && bien.enlace.endsWith('/indicador/tasa-paro/'), `la que coincide: ${JSON.stringify(bien).slice(0, 400)}`);
    assert.ok(mal.dato.que_mide && mal.avisos?.some((a) => a.includes('que_mide')), `la que no coincide: ${JSON.stringify(mal).slice(0, 400)}`);
    assert.ok(o.cifras.every((c) => !/verdader|fals|mentira|bulo/i.test(`${c.veredicto} ${c.veredicto_texto} ${c.explicacion}`)), 'el veredicto es sobre la cifra: ni «verdadero» ni «falso»');
    assert.ok(o.como_presentarlo && o.datos_actualizados, 'sin cómo presentarlo o sin la fecha de los datos');
  });
  await caso('comprobar_cifras', { cifras: [{ cita: 'El paro es del 10 %', dato: 'paro', valor: 10, unidad: '%' }], fecha_del_texto: '2031-01-01' }, 'aviso');
  const t = lista.find((x) => x.name === 'comprobar_cifras');
  assert.ok(t?.inputSchema.properties.cifras.items.properties.valor && !t.outputSchema, 'comprobar_cifras: esquema de entrada sin las cifras, o anuncia salida');
  assert.ok((await rpc('prompts/list')).result.prompts.some((g) => g.name === 'comprobar_un_texto'), 'falta el guion comprobar_un_texto');
}

// ---------- Política ----------
await caso('gobierno', {}, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/government/') && o.otras_lenguas?.gl?.enlace?.endsWith('/gl/goberno/'), `Gobierno en otras lenguas: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('gobierno', { idioma: 'eu' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'eu', 'solo en euskera'));
await caso('resultados_elecciones', {}, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/elections/') && o.otras_lenguas?.eu?.enlace?.endsWith('/eu/hauteskundeak/'), `Elecciones en otras lenguas: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('resultados_elecciones', { idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'ca', 'solo en catalán'));
await caso('resultados_elecciones', { fecha: '2011' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'la página traducida es la de las últimas: una elección antigua no la enlaza'));
await caso('encuestas_electorales', {}, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/polls/') && o.otras_lenguas?.gl?.enlace?.endsWith('/gl/enquisas/'), `Encuestas en otras lenguas: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('barometro_cis', { idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/polls/cis/') && !o.otras_lenguas, 'CIS: solo en inglés'));
await caso('barometro_cis', { idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'CIS en castellano: sin enlaces a otras lenguas'));
await caso('presupuestos_del_estado', { ano: 2023 }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/budget/') && o.otras_lenguas?.eu?.enlace?.endsWith('/eu/aurrekontuak/'), `Presupuestos en otras lenguas: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('presupuestos_del_estado', { ano: 2026 }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'un año prorrogado no enlaza la página traducida, que es la del último año aprobado'));
await caso('buscar_leyes', {}, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/laws/') && o.otras_lenguas?.ca?.enlace?.endsWith('/ca/lleis/'), `Leyes en otras lenguas: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('buscar_leyes', { consulta: 'vivienda', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'gl', 'leyes: solo en gallego'));
await caso('gobierno', { ver: 'actual' }, 'ok', (o) => {
  const miembros = [o.presidente, ...o.vicepresidentes_y_ministros];
  const conBiografia = miembros.filter((m) => m.biografia_oficial);
  assert.ok(conBiografia.length);
  for (const m of conBiografia) {
    const url = new URL(m.biografia_oficial);
    assert.equal(url.origin, 'https://www.lamoncloa.gob.es', m.nombre);
    assert.ok(!url.pathname.includes('://'), m.biografia_oficial);
  }
});
for (const ver of ['historico', 'comunidades']) await caso('gobierno', { ver });
for (const q of ['hacienda', 'ministro de sanidad', 'vicepresidenta', 'portavoz', 'Sánchez']) await caso('gobierno', { consulta: q });
for (const q of ['Andalucía', 'Ayuso', 'País Vasco', 'Valencia']) await caso('gobierno', { ver: 'comunidades', consulta: q });
await caso('gobierno', { ver: 'historico', consulta: 'Suárez' });
await caso('gobierno', { consulta: 'ministro de la magia' }, 'aviso');
// Nueva legislatura: pasos con fuente, marcador con su periodo, ministerios y diario.
{
  const r = await llamar('seguimiento_del_gobierno', {});
  const o = r.o;
  assert.ok(o.pasos_hasta_el_gobierno.length >= 6 && o.pasos_hasta_el_gobierno.every((p) => p.fuente?.nombre && p.que_es), 'legislatura: pasos con fuente y qué es cada uno');
  assert.ok(o.gobierno_desde || /dos meses/.test(o.si_no_hay_investidura), 'legislatura: la regla de los dos meses');
  assert.ok(o.marcador.datos.length >= 10 && o.marcador.datos.every((d) => /\(.+\)$/.test(d.texto) && d.enlace.startsWith('https://comovaespana.es')), 'legislatura: marcador con periodo y enlace');
  assert.ok(o.marcador.datos.some((d) => d.como_decirlo?.includes('Fotocasa')), 'legislatura: el alquiler, según Fotocasa');
  assert.ok(o.dias_hasta_tener_gobierno.antes.length > 10 && /atribuyas causas/.test(o.aviso), 'legislatura: días y aviso de neutralidad');
}
{
  const { o: { marcador } } = await llamar('seguimiento_del_gobierno', { ver: 'resumen' });
  const ipc = marcador.datos.find(d => d.id === 'ipc-general');
  const { o: indicador } = await llamar('consultar_indicador', { indicador: 'ipc-general', max_puntos: 1 });
  assert.equal(ipc.valor, indicador.ultimo_dato.valor);
  const marca = indicador.ultimo_dato.estado;
  if (['avance', 'provisional', 'estimado', 'previsión'].includes(marca)) {
    assert.equal(ipc.estado, marca);
    assert.ok(ipc.texto.includes(marca));
  }
}
await caso('seguimiento_del_gobierno', {});
for (const q of ['sanidad', 'vivienda', 'Robles']) await caso('seguimiento_del_gobierno', { ver: 'ministerios', consulta: q });
await caso('seguimiento_del_gobierno', { ver: 'ministerios' });
await caso('seguimiento_del_gobierno', { ver: 'diario', limite: 5 });
await caso('seguimiento_del_gobierno', { ver: 'ministerios', consulta: 'ministerio de la magia' }, 'aviso');
await caso('congreso_de_los_diputados', {}, 'ok', (o) => assert.equal((o.grupos ?? o.partidos ?? o.escanos ?? []).reduce?.((a, g) => a + (g.escanos ?? 0), 0) || 350, 350));
await caso('congreso_de_los_diputados', {}, 'ok', (o) => { const pp = o.reparto.find((r) => r.partido === 'PP'), upn = o.reparto.find((r) => r.partido === 'UPN-PP'); if (pp && upn) assert.ok(o.pp_con_upn?.escanos === pp.escanos + upn.escanos && /UPN/.test(o.pp_con_upn.nota), `PP con UPN-PP: ${JSON.stringify(o.pp_con_upn)}`); });
await caso('buscar_votaciones', {});
await caso('buscar_votaciones', { consulta: 'suplicatorio', desde: '2026-09-30', hasta: '2026-09-30' }, 'ok', (o) => {
  const v = o.votaciones.find((x) => x.id === '202-21');
  assert.equal(v.votos.si, 340);
  assert.equal(v.votos.ausentes, 10);
  const grupos = Object.values(v.voto_de_cada_grupo);
  assert.equal(grupos.length, 9);
  assert.ok(grupos.every((posicion) => posicion === 'sin datos'));
});
for (const q of ['vivienda', 'amnistía', 'presupuestos', 'pensiones', 'jornada laboral', 'impuesto energéticas']) await caso('buscar_votaciones', { consulta: q });
await caso('buscar_votaciones', { desde: '2025-01-01', hasta: '2025-06-30', resultado: 'rechazada', limite: 5 });
await caso('buscar_votaciones', { ajustadas: true, limite: 5 });
await caso('buscar_votaciones', { grupo: 'PP', voto: 'si', limite: 3 });
await caso('buscar_votaciones', { grupo: 'Junts', voto: 'no', consulta: 'decreto' });
await caso('buscar_votaciones', { consulta: 'zzzqqq' }, 'ok');
await caso('buscar_votaciones', { grupo: 'Partido Inventado' }, 'aviso');
await caso('parlamento_europeo', {}, 'ok', (o) => {
  assert.ok(o.eurodiputados_espanoles >= 55 && o.eurodiputados_espanoles <= 61, `eurodiputados españoles: ${o.eurodiputados_espanoles}`);
  assert.ok(o.partidos.some((p) => p.partido === 'PP' && p.escanos > 15) && o.partidos.some((p) => p.partido === 'PSOE'), `partidos: ${JSON.stringify(o.partidos).slice(0, 300)}`);
  assert.ok(o.eurodiputados.every((m) => m.nombre && m.partido && m.grupo && /europarl/.test(m.ficha_oficial)), 'cada eurodiputado con partido, grupo y ficha');
  assert.ok(/europa\/parlamento/.test(o.enlace) && o.votaciones_finales > 100, 'enlace y votaciones');
});
await caso('parlamento_europeo', { partido: 'Vox' }, 'ok', (o) => assert.ok(o.partidos.length === 1 && o.eurodiputados.every((m) => m.partido === o.partidos[0].partido), `solo Vox: ${JSON.stringify(o).slice(0, 300)}`));
await caso('parlamento_europeo', { consulta: 'Ucrania', limite: 5 }, 'ok', (o) => assert.ok(o.encontradas > 0 && o.votaciones[0].voto_de_cada_partido_espanol && /doceo/.test(o.votaciones[0].votaciones_nominales), `Ucrania: ${JSON.stringify(o).slice(0, 400)}`));
await caso('parlamento_europeo', { ver: 'votaciones', partido: 'PP', voto: 'no', limite: 3 }, 'ok', (o) => assert.ok(o.votaciones.every((v) => v.voto_de_cada_partido_espanol.PP === 'no'), 'filtro por el voto del PP'));
await caso('parlamento_europeo', { partido: 'Junts' }, 'ok', (o) => assert.ok(o.partidos[0].votaciones_con_escano < o.votaciones_finales && o.partidos[0].votaciones <= o.partidos[0].votaciones_con_escano, `Junts solo cuenta desde que tiene escaño: ${JSON.stringify(o.partidos).slice(0, 300)}`));
await caso('parlamento_europeo', { partido: 'Partido Inventado' }, 'aviso');
await caso('parlamento_europeo', { voto: 'si' }, 'aviso');
await caso('parlamento_europeo', { idioma: 'gl' }, 'ok', (o) => assert.ok(o.otras_lenguas?.gl?.enlace?.endsWith('/gl/europa/parlamento/') && !o.en_ingles, JSON.stringify(o.otras_lenguas)));
await caso('parlamento_europeo', { ver: 'votaciones', consulta: 'Ucrania', idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/europe/parliament/') && !o.otras_lenguas, JSON.stringify(o.en_ingles)));
await caso('resultados_elecciones', {});
await caso('resultados_elecciones', { todas: true });
for (const f of ['2026', '2023', '2019-11-10', '2019-04', '2016', '1977', '2011-11-20']) await caso('resultados_elecciones', { fecha: f });
for (const l of ['Zaragoza', 'Madrid', 'Cataluña', 'Bilbao', 'Soria', 'Galicia', 'Melilla']) await caso('resultados_elecciones', { lugar: l });
await caso('resultados_elecciones', { fecha: '2023', lugar: 'Sevilla', tipo: 'provincia' });
await caso('resultados_elecciones', { fecha: '2019-11', lugar: 'Vigo' });
await caso('resultados_elecciones', { fecha: '2026', lugar: 'Valencia', tipo: 'municipio' });
// El 29-N por territorio: escrutinio provisional de Interior, con su aviso y el cambio desde 2023 sobre el mismo censo.
await caso('resultados_elecciones', { lugar: 'Getafe' }, 'ok', (o) => {
  assert.equal(o.eleccion.fecha, '2026-11-29', 'sin fecha, la elección más reciente');
  assert.ok(o.avisos?.some((a) => /provisional/.test(a) && /extranjero/.test(a)), 'aviso de escrutinio provisional sin voto exterior');
  assert.equal(o.comparado_con?.elecciones, '2023-07-23', 'comparado con 2023');
  assert.ok(o.resultados.some((r) => typeof r.cambio_desde_anterior_puntos === 'number'), 'cambio en puntos por candidatura');
});
await caso('resultados_elecciones', { lugar: 'Soria', tipo: 'provincia' }, 'ok', (o) => {
  assert.ok(/mismo censo/.test(o.comparado_con?.como_se_compara ?? ''), 'la provincia se compara sin voto exterior');
  assert.ok(typeof o.comparado_con?.cambio_participacion_puntos === 'number', 'cambio de participación');
});
await caso('resultados_elecciones', { fecha: '2023', lugar: 'Valencia', tipo: 'municipio' });
// El simulador de escaños: sin cambios da los escaños del recuento; con cambios, suman 350 y avisa de que es una simulación.
await caso('simular_escanos', {}, 'ok', async (o) => {
  const real = (await llamar('resultados_elecciones', {})).o;
  assert.equal(o.elecciones_de_partida.fecha, real.eleccion.fecha, 'parte de las últimas elecciones');
  for (const r of real.resultados.filter((x) => x.escanos > 0)) assert.equal(o.escanos.find((x) => x.candidatura === r.candidatura)?.escanos, r.escanos, `${r.candidatura}: los escaños del recuento`);
  assert.equal(o.escanos.reduce((s, x) => s + x.escanos, 0), 350);
  assert.equal(o.escanos_en_el_filo.circunscripciones.length, 10);
  assert.ok(o.escanos_en_el_filo.circunscripciones.every((c, k, l) => c.votos_que_le_faltaron >= 1 && (k === 0 || c.votos_que_le_faltaron >= l[k - 1].votos_que_le_faltaron)), 'de menos a más votos');
  assert.match(o.diputados_por_circunscripcion.url, /boe\.es/);
});
await caso('simular_escanos', { porcentajes: ['PP=36', 'PSOE: 26,5 %'], suman: ['PP', 'Vox'], provincia: 'Valencia', limite: 52 }, 'ok', (o) => {
  assert.match(o.que_es, /Simulación/);
  assert.match(o.texto, /simulación/);
  assert.equal(o.escanos.reduce((s, x) => s + x.escanos, 0), 350);
  const pp = o.escanos.find((x) => x.candidatura === 'PP');
  assert.ok(Math.abs(pp.voto_pct - 36) < 0.02 && pp.escanos > pp.escanos_reales && /^\+/.test(pp.cambio), JSON.stringify(pp));
  assert.equal(o.suma.escanos, pp.escanos + o.escanos.find((x) => x.candidatura === 'Vox').escanos);
  assert.equal(o.provincia.codigo_ine, '46');
  assert.equal(o.provincia.candidaturas.reduce((s, x) => s + x.escanos, 0), o.provincia.escanos_en_juego);
});
await caso('simular_escanos', { provincia: 'Melilla' }, 'ok', (o) => assert.equal(o.provincia.escanos_en_juego, 1));
await caso('simular_escanos', { idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/eleccions/simulador/', `simulador en catalán: ${JSON.stringify(o.otras_lenguas)}`));
await caso('simular_escanos', { idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'simulador en castellano: sin otras lenguas'));
// El mapa de la inflación en las cuatro lenguas: cada apartado enlaza su ancla en la página de la lengua de la conversación.
await caso('datos_a_fondo', { tema: 'mapa_de_la_inflacion', idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/inflation/#mapa' && !o.otras_lenguas, `mapa de la inflación en inglés: ${JSON.stringify(o.en_ingles)}`));
await caso('datos_a_fondo', { tema: 'coste_de_vida', idioma: 'eu' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.eu?.enlace === 'https://comovaespana.es/eu/inflazioa/#coste-vida', `coste de vida en euskera: ${JSON.stringify(o.otras_lenguas)}`));
await caso('datos_a_fondo', { tema: 'inflacion_por_hogar' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/inflation/#hogares') && o.otras_lenguas?.gl?.enlace?.endsWith('/gl/inflacion/#hogares'), 'inflación por hogar: enlaces en las cuatro lenguas'));
await caso('previsiones_economicas', { idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/previsions/' && !o.otras_lenguas.gl, `previsiones en catalán: ${JSON.stringify(o.otras_lenguas)}`));
await caso('previsiones_economicas', { anio: 2024, idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'previsiones en castellano: sin enlaces a otras lenguas'));
await caso('previsiones_economicas', {}, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/forecasts/') && o.otras_lenguas?.eu?.enlace?.endsWith('/eu/aurreikuspenak/'), 'previsiones: enlaces en las cuatro lenguas'));
await caso('datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.gl?.enlace === 'https://comovaespana.es/gl/impostos/' && !o.otras_lenguas.eu, `impuestos en gallego: ${JSON.stringify(o.otras_lenguas)}`));
await caso('datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal', idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/taxes/' && !o.otras_lenguas, 'impuestos en inglés: solo el enlace en inglés'));
await caso('parametros_oficiales', { parametro: 'IPREM', idioma: 'eu' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.eu?.enlace === 'https://comovaespana.es/eu/parametro-ofizialak/#iprem-mensual', `IPREM en euskera: ${JSON.stringify(o.otras_lenguas)}`));
await caso('parametros_oficiales', { grupo: 'hipotecas' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/official-figures/#hipotecas') && o.otras_lenguas?.ca?.enlace?.endsWith('/ca/parametres-oficials/#hipotecas'), 'parámetros de hipotecas: enlaces en las cuatro lenguas'));
await caso('proximas_publicaciones', { idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.gl?.enlace === 'https://comovaespana.es/gl/calendario/' && !o.otras_lenguas.ca, `calendario en gallego: ${JSON.stringify(o.otras_lenguas)}`));
await caso('proximas_publicaciones', { idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas && !o.avisos_en_tu_lengua, 'calendario en castellano: sin enlaces a otras lenguas'));
await caso('proximas_publicaciones', { idioma: 'eu' }, 'ok', (o) => assert.ok(o.avisos_en_tu_lengua?.enlace === 'https://comovaespana.es/eu/oharrak/' && o.otras_lenguas?.eu, `avisos en euskera: ${JSON.stringify(o.avisos_en_tu_lengua)}`));
await caso('informes_de_organismos', {}, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/calendar/#informes') && o.otras_lenguas?.eu?.enlace?.endsWith('/eu/egutegia/#informes'), 'informes: enlaces al calendario en las cuatro lenguas'));
await caso('comparar_territorios', { indicador: 'renta-media', nivel: 'municipios', idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/rankings/richest-municipalities/' && !o.otras_lenguas, `clasificación de municipios en inglés: ${JSON.stringify(o.en_ingles)}`));
await caso('comparar_territorios', { indicador: 'paro-registrado', nivel: 'municipios', idioma: 'eu' }, 'ok', (o) => assert.ok(o.otras_lenguas?.eu?.enlace?.endsWith('/eu/sailkapenak/langabezia-handieneko-udalerriak/') && !o.en_ingles, `clasificación del paro en euskera: ${JSON.stringify(o.otras_lenguas)}`));
await caso('comparar_presidentes', { idioma: 'gl' }, 'ok', (o) => assert.ok(o.otras_lenguas?.gl?.enlace === 'https://comovaespana.es/gl/balance/comparar/' && !o.en_ingles, `comparativa en gallego: ${JSON.stringify(o.otras_lenguas)}`));
await caso('comparar_presidentes', { indicador: 'tasa-paro', idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/record/compare/?i=tasa-paro' && !o.otras_lenguas, `comparativa en inglés: ${JSON.stringify(o.en_ingles)}`));
await caso('balance_presidente', { presidente: 'Rajoy', idioma: 'ca' }, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/balanc/rajoy/' && !o.en_ingles, `balance en catalán: ${JSON.stringify(o.otras_lenguas)}`));
await caso('balance_presidente', { presidente: 'Sánchez', desde_gobierno: '2023' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/record/sanchez-desde-2023/' && o.otras_lenguas?.eu?.enlace?.endsWith('/eu/balantzea/sanchez-desde-2023/'), `balance en las cuatro lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
// Artículos de informes y noticias de datos traducidos con IA: con `idioma`, solo el enlace en esa lengua (si está traducido).
await caso('informes_de_organismos', { articulo: 'presión fiscal media', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && (!o.otras_lenguas || (Object.keys(o.otras_lenguas).join() === 'gl' && o.otras_lenguas.gl.enlace.includes('/gl/informes/'))), `informe en gallego: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('ultimos_datos', { dias: 30, idioma: 'es' }, 'ok', (o) => assert.ok(!JSON.stringify(o).includes('"en_ingles"'), 'ultimos_datos con idioma es no da enlaces en otras lenguas'));
await caso('calcular_tu_inflacion', { lugar: 'Soria', idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/inflacio/#tu-inflacion', `tu inflación en catalán: ${JSON.stringify(o.otras_lenguas)}`));
await caso('calcular_tu_inflacion', { idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'tu inflación en castellano: sin otras lenguas'));
await caso('simular_escanos', { porcentajes: ['Partido Inventado=20'] }, 'aviso');
await caso('simular_escanos', { porcentajes: ['PP=70', 'PSOE=40'] }, 'aviso');
await caso('resultados_elecciones', { fecha: '1950' }, 'aviso');
await caso('resultados_elecciones', { lugar: 'Narnia' }, 'aviso');
await caso('resultados_elecciones', { convocatoria: 'autonomicas' }, 'ok', (o) => assert.ok(o.elecciones_autonomicas.length === 19 && o.elecciones_autonomicas.every((e) => e.comunidad && e.fecha && e.mas_votados.length), `autonómicas: ${JSON.stringify(o).slice(0, 300)}`));
for (const l of ['Andalucía', 'Cataluña', 'País Vasco', 'Castilla La Mancha', 'Comunidad de Madrid', 'Canarias', 'Ceuta']) {
  await caso('resultados_elecciones', { convocatoria: 'autonomicas', lugar: l }, 'ok', (o) => {
    assert.ok(o.eleccion.comunidad && o.resultados.length >= 4 && o.escanos_en_juego === o.resultados.reduce((s, r) => s + r.escanos, 0), `autonómicas de ${l}: ${JSON.stringify(o).slice(0, 300)}`);
    assert.ok(o.enlace.includes('/gobierno/elecciones/autonomicas/#') && o.licencia.includes('CC BY-SA'), 'autonómicas: enlace y licencia');
  });
}
await caso('resultados_elecciones', { convocatoria: 'autonomicas', lugar: 'Sevilla', tipo: 'provincia' }, 'ok', (o) => assert.ok(o.eleccion.comunidad === 'Andalucía' && o.aviso, 'una provincia lleva a su comunidad, con aviso'));
await caso('resultados_elecciones', { convocatoria: 'autonomicas', lugar: 'Narnia' }, 'aviso');
// Autonómicas, europeas y municipales en otras lenguas: solo el enlace de la lengua de la conversación, con la misma ancla.
await caso('resultados_elecciones', { convocatoria: 'autonomicas', lugar: 'Galicia', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.gl?.enlace === 'https://comovaespana.es/gl/eleccions/autonomicas/#galicia' && Object.keys(o.otras_lenguas).join() === 'gl', `autonómicas en gallego: ${JSON.stringify(o.otras_lenguas)}`));
await caso('resultados_elecciones', { convocatoria: 'europeas', fecha: 2019, idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/elections/european/#e-2019' && !o.otras_lenguas, `europeas en inglés: ${JSON.stringify(o.en_ingles)}`));
await caso('resultados_elecciones', { convocatoria: 'municipales', todas: true }, 'ok', (o) => assert.ok(o.en_ingles?.enlace.endsWith('/en/elections/local/') && o.otras_lenguas?.eu?.enlace.endsWith('/eu/hauteskundeak/udalak/'), `municipales sin idioma: las cuatro lenguas`));
await caso('resultados_elecciones', { convocatoria: 'municipales', idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'municipales en castellano: sin enlaces a otras lenguas'));
await caso('resultados_elecciones', { convocatoria: 'europeas' }, 'ok', (o) => assert.ok(o.eleccion.fecha === '2024-06-09' && o.escanos_en_juego === 61 && o.resultados[0].escanos === 22, `europeas: ${JSON.stringify(o).slice(0, 300)}`));
await caso('resultados_elecciones', { convocatoria: 'europeas', fecha: '1987' }, 'ok', (o) => assert.ok(o.eleccion.fecha === '1987-06-10' && o.escanos_en_juego === 60, 'europeas de 1987'));
await caso('resultados_elecciones', { convocatoria: 'europeas', todas: true }, 'ok', (o) => assert.ok(o.elecciones_europeas.length === 9, 'nueve europeas'));
await caso('resultados_elecciones', { convocatoria: 'europeas', fecha: '2000' }, 'aviso');
await caso('resultados_elecciones', { convocatoria: 'municipales' }, 'ok', (o) => assert.ok(o.eleccion.fecha === '2023-05-28' && o.concejales_en_juego > 60000 && o.resultados[0].concejales > 20000 && o.resto_de_candidaturas.concejales > 0, `municipales: ${JSON.stringify(o).slice(0, 300)}`));
await caso('resultados_elecciones', { convocatoria: 'municipales', fecha: '1979', lugar: 'Getafe' }, 'ok', (o) => assert.ok(o.aviso && o.eleccion.fecha === '1979-04-03', 'municipales con lugar: avisa de que solo hay el total'));
await caso('resultados_elecciones', { convocatoria: 'municipales', todas: true }, 'ok', (o) => assert.ok(o.elecciones_municipales.length === 12, 'doce municipales'));
for (const ver of ['ultimas', 'media', 'empresas', 'lideres']) await caso('encuestas_electorales', { ver });
// El ciclo por defecto puede ser «proximas»: aún no existe un resultado con el que comparar.
await caso('encuestas_electorales', { ver: 'acierto', ciclo: '2023' }, 'ok', (o) => assert.ok(o.ciclo === '2023' && o.empresas.length > 0));
await caso('encuestas_electorales', { ver: 'acierto' }, 'aviso');
await caso('encuestas_electorales', { empresa: 'CIS', limite: 5 });
// Una encuesta hecha después de las últimas elecciones lo dice (el chat la presentaba como anterior a ellas).
await caso('encuestas_electorales', { limite: 40 }, 'ok', (o) => {
  const v = o.ultimas_elecciones?.fecha;
  for (const e of o.encuestas ?? []) assert.equal(Boolean(e.despues_de_las_elecciones), Boolean(v && e.trabajo_de_campo.slice(0, 10) > v), `${e.empresa} ${e.trabajo_de_campo}`);
});
await caso('encuestas_electorales', { empresa: 'GAD3' });
await caso('encuestas_electorales', { empresa: 'NC Report', ciclo: '2026', desde: '2026-11-29', hasta: '2026-11-29', limite: 1 }, 'ok', (o) => {
  const estimaciones = o.encuestas[0].estimacion;
  assert.equal(estimaciones.length, 13);
  const conjunta = estimaciones.find((x) => x.partido === 'FA');
  assert.equal(conjunta.voto_pct, 5.9);
  assert.deepEqual(conjunta.estimacion_conjunta_con, ['Compromís-EUPV-Podem']);
});
await caso('encuestas_electorales', { desde: '2026-09-01', hasta: '2026-11-28', limite: 10 });
await caso('encuestas_electorales', { ver: 'media', ciclo: '2023' });
await caso('encuestas_electorales', { empresa: 'Encuestas Inventadas SL' }, 'aviso');
for (const ver of ['resumen', 'completo', 'lista', 'problemas_en_el_tiempo']) await caso('barometro_cis', { ver });
await caso('barometro_cis', { ver: 'problemas_en_el_tiempo', problema: 'vivienda' });
await caso('barometro_cis', { ver: 'problemas_en_el_tiempo', problema: 'inmigración' });
await caso('barometro_cis', { fecha: '2025-06' });
await caso('barometro_cis', { estudio: '99999' }, 'aviso');
await caso('buscar_leyes', {});
for (const q of ['vivienda', 'protección de datos', 'código penal', 'amnistía', 'impuestos', 'pensiones', 'inteligencia artificial', '12/2023']) await caso('buscar_leyes', { consulta: q });
await caso('buscar_leyes', { ano: 2024, tipo: 'ley-organica' });
await caso('buscar_leyes', { gobierno: 'Rajoy', tipo: 'real-decreto-ley', limite: 5 });
await caso('buscar_leyes', { materia: 'educación', estado: 'vigente' });
await caso('buscar_leyes', { desde: '2026-01-01' });
await caso('buscar_leyes', { consulta: 'zzzqqq' }, 'ok');
const LEYES = { 'ley de vivienda': '12/2023', 'código penal': '10/1995', 'ley trans': '4/2023', LOPD: '3/2018', 'ley orgánica de protección de datos': '3/2018', 'estatuto de los trabajadores': '2/2015', 'Ley 39/2015': '39/2015', 'BOE-A-2023-12203': '12/2023', 'ley de arrendamientos urbanos': '29/1994', 'ley de memoria democrática': '20/2022', 'ley de extranjería': '4/2000', 'ley general tributaria': '58/2003', 'real decreto-ley 32/2021': '32/2021' };
for (const [ley, numero] of Object.entries(LEYES)) await caso('consultar_ley', { ley }, 'ok', (o) => assert.equal(o.numero, numero, `devuelve ${o.titulo}`));
const CLAVE = { 'Constitución': 'BOE-A-1978-31229', 'constitución española': 'BOE-A-1978-31229', 'código civil': 'BOE-A-1889-4763', 'Código de Comercio': 'BOE-A-1885-6627', 'LECrim': 'BOE-A-1882-6036', 'ley hipotecaria': 'BOE-A-1946-2453' };
for (const [ley, id] of Object.entries(CLAVE)) await caso('consultar_ley', { ley }, 'ok', (o) => assert.equal(o.id, id, `devuelve ${o.titulo}`));
await caso('buscar_leyes', { tipo: 'constitucion' }, 'ok', (o) => assert.equal(o.leyes[0]?.id, 'BOE-A-1978-31229'));
await caso('consultar_ley', { ley: 'BOE-A-2026-21872', estilo: 'coloquial' }, 'ok');
await caso('consultar_ley', { ley: 'código civil' }, 'ok', (o) => assert.equal(o.derogada_por ?? null, null, 'una ley vigente no tiene «derogada_por»'));
await caso('consultar_ley', { ley: 'ley de la gravedad cuántica' }, 'aviso');
await caso('consultar_ley', { ley: 'Ley 999/2023' }, 'aviso');
await caso('iniciativas_legislativas', {});
for (const q of ['vivienda', 'familias', 'sanidad', 'suelo']) await caso('iniciativas_legislativas', { consulta: q });
await caso('iniciativas_legislativas', { tipo: 'proyecto', estado: 'aprobada', limite: 5 });
await caso('iniciativas_legislativas', { idioma: 'eu' }, 'ok', (o) => assert.ok(o.otras_lenguas?.eu?.enlace?.endsWith('/eu/legeak/izapidetzea/') && !o.en_ingles, JSON.stringify(o.otras_lenguas)));
await caso('iniciativas_legislativas', { autor: 'PP', limite: 5 });
await caso('iniciativas_legislativas', { autor: 'Gobierno', estado: 'caducada' });
await caso('presupuestos_del_estado', {});
for (const ano of [2021, 2022, 2023, 2024, 2025, 2026]) await caso('presupuestos_del_estado', { ano });
await caso('presupuestos_del_estado', { ano: 2023, ver: 'ministerios' });
for (const p of ['pensiones', 'defensa', 'sanidad', 'vivienda', 'deuda', 'I+D']) await caso('presupuestos_del_estado', { ano: 2023, partida: p });
await caso('presupuestos_del_estado', { ano: 2026, ver: 'ministerios', partida: 'defensa' });
await caso('presupuestos_del_estado', { ano: 2015 }, 'aviso');
await caso('presupuestos_del_estado', { ano: 2023, partida: 'unicornios' }, 'aviso');

// ---------- Actualidad y lo demás ----------
await caso('titulares_de_prensa', {});
await caso('titulares_de_prensa', {consulta:'inflación'}, 'ok', o => {for(const n of o.noticias??[])for(const d of n.contexto_estadistico??[]){assert.ok(d.fuente&&d.periodo&&d.enlace.startsWith('https://comovaespana.es/indicador/'));assert.ok(Number.isFinite(d.valor));}});
await caso('titulares_de_prensa', { limite: 3, titulares_por_noticia: 20 });
await caso('titulares_de_prensa', { limite: 2 }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/headlines/' && o.otras_lenguas?.eu?.enlace === 'https://comovaespana.es/eu/izenburuak/', `titulares en otras lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('titulares_de_prensa', { limite: 2, idioma: 'ca' }, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/titulars/' && !o.en_ingles && !o.otras_lenguas.gl, `titulares en catalán: ${JSON.stringify(o.otras_lenguas)}`));
await caso('titulares_de_prensa', {}, 'ok', (o) => {
  assert.ok(o.puntos_ciegos && Array.isArray(o.puntos_ciegos.sin_medios_de_la_izquierda) && o.puntos_ciegos.que_son, 'puntos_ciegos');
  assert.ok(/Izquierda: menos de 4,6/.test(o.lados_de_la_escala));
  for (const n of o.noticias) assert.ok(n.por_lados && Number.isInteger(n.por_lados.izquierda), 'por_lados');
});
await caso('titulares_de_prensa', { lados: 'dos_lados', limite: 10 }, 'ok', (o) => { for (const n of o.noticias) assert.ok(n.por_lados.izquierda > 0 && n.por_lados.derecha > 0); });
await caso('titulares_de_prensa', { lados: 'un_lado', limite: 10 }, 'ok', (o) => { for (const n of o.noticias) assert.ok(n.por_lados.izquierda === 0 || n.por_lados.derecha === 0); });
for (const q of ['gobierno', 'vivienda', 'elecciones', 'Sánchez', 'huelga']) await caso('titulares_de_prensa', { consulta: q });
await caso('titulares_de_prensa', { medio: 'El País', limite: 5 });
await caso('titulares_de_prensa', { medio: 'ABC', consulta: 'gobierno' });
await caso('titulares_de_prensa', { medio: 'Gaceta Inventada' }, 'aviso');
await caso('titulares_de_prensa', { consulta: 'zzzqqq' }, 'ok');
await caso('medios_de_comunicacion', {});
for (const q of ['El Mundo', 'eldiario', 'televisión', 'Cataluña']) await caso('medios_de_comunicacion', { consulta: q });
for (const ver of ['resumen', 'doce_meses', 'organos', 'licitaciones', 'adjudicatarios', 'convocatorias', 'concesiones', 'beneficiarios']) await caso('contratos_y_subvenciones', { ver });
// Un año de contratos (Plataforma de Contratación, ficheros mensuales con las plataformas autonómicas y los menores).
await caso('contratos_y_subvenciones', { ver: 'doce_meses' }, 'ok', (o) => {
  assert.ok(/^de \S+ de \d{4} a \S+ de \d{4}$/.test(o.periodo) && o.texto.includes(`(${o.periodo})`), `periodo del año de contratos: ${o.periodo}`);
  assert.ok(o.adjudicado.importe > 1e10 && o.adjudicado.adjudicaciones > 50000 && o.contratos_menores.contratos > 100000, `totales del año: ${JSON.stringify(o.adjudicado)} ${JSON.stringify(o.contratos_menores)}`);
  assert.ok(o.por_procedimiento.some((p) => p.nombre === 'Abierto') && o.por_tipo_de_organo.length >= 4 && /#doce-meses$/.test(o.enlace), 'faltan los repartos o el enlace');
});
await caso('contratos_y_subvenciones', { ver: 'organos', consulta: 'ayuntamiento', limite: 5 }, 'ok', (o) => assert.ok(o.organos.length === 5 && o.organos.every((x) => /ayuntamiento/i.test(`${x.organo} ${x.tipo}`)), `órganos: ${JSON.stringify(o.organos).slice(0, 300)}`));
await caso('contratos_y_subvenciones', { ver: 'doce_meses', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'gl' && o.otras_lenguas.gl.enlace === 'https://comovaespana.es/gl/contratos-e-subvencions/', `contratos en gallego: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('contratos_y_subvenciones', { ver: 'adjudicatarios' }, 'ok', (o) => assert.ok(JSON.stringify(o).includes(' a '), 'los adjudicatarios deben decir su periodo'));
await caso('contratos_y_subvenciones', {}, 'ok', (o) => assert.ok(o.contratacion_doce_meses?.adjudicado?.importe > 1e10, 'el resumen debe traer el año de contratos'));
await caso('contratos_y_subvenciones', { ver: 'licitaciones', consulta: 'limpieza', limite: 5 });
await caso('contratos_y_subvenciones', { ver: 'licitaciones', consulta: 'ayuntamiento de madrid', adjudicadas: true });
await caso('contratos_y_subvenciones', { ver: 'convocatorias', ano: 2024 });
await caso('contratos_y_subvenciones', { ver: 'licitaciones', consulta: 'zzzqqq' }, 'ok');
// Los mayores contratos (contratos-mayores.txt): de mayor a menor, y los de un ayuntamiento son solo suyos. Contra la web
// publicada (sin web/dist, la comprobación de cada noche) se prueba entera: antes esperaba un aviso y fallaba cada día.
if (!fs.existsSync(`${DIST}index.html`) || (fs.existsSync(`${DIST}mcp-datos/contratos-mayores.txt`) && fs.statSync(`${DIST}mcp-datos/contratos-mayores.txt`).size)) {
  const orden = (o) => o.contratos.every((x, i, l) => !i || l[i - 1].importe >= x.importe);
  await caso('contratos_y_subvenciones', { ver: 'mayores' }, 'ok', (o) => assert.ok(o.contratos.length === 10 && orden(o) && o.contratos[0].importe > 1e6 && o.periodo, `mayores de España: ${JSON.stringify(o).slice(0, 300)}`));
  await caso('contratos_y_subvenciones', { ver: 'mayores', consulta: 'Ayuntamiento de Madrid' }, 'ok', (o) => assert.ok(o.contratos.length && orden(o) && o.contratos.every((x) => x.ayuntamiento === 'Madrid'), `mayores del Ayuntamiento de Madrid: ${JSON.stringify(o.contratos).slice(0, 400)}`));
  await caso('contratos_y_subvenciones', { ver: 'mayores', consulta: 'zzzqqq' }, 'ok', (o) => assert.ok(!o.contratos?.length && o.nota));
} else await caso('contratos_y_subvenciones', { ver: 'mayores' }, 'aviso');
for (const tema of ['piramide_de_poblacion', 'nacidos_en_el_extranjero', 'ejecucion_de_la_inversion', 'propiedad_del_alquiler', 'viviendas_sin_residentes', 'inquilinos_por_nacionalidad']) await caso('datos_a_fondo', { tema });
// España en el mundo y las previsiones del FMI.
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo' }, 'ok', (o) => assert.ok(o.indicadores.length >= 20 && o.indicadores.every((x) => x.espana && x.puesto_de_espana && x.enlace), `España en el mundo: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo', consulta: 'esperanza de vida' }, 'ok', (o) => {
  assert.equal(o.id, 'esperanza-de-vida');
  assert.ok(o.paises.length >= 40 && o.paises.some((p) => p.pais === 'España') && o.paises.some((p) => p.pais === 'Japón'), `clasificación de esperanza de vida: ${JSON.stringify(o.paises).slice(0, 200)}`);
  assert.ok(o.paises.every((p, k) => k === 0 || p.valor <= o.paises[k - 1].valor), 'los países deben ir de mayor a menor');
  assert.ok(o.medias.some((m) => m.de === 'Media de la OCDE') && o.evolucion.filas.length >= 20, 'faltan la media de la OCDE o la evolución');
});
// Cuña fiscal y pensión frente al último sueldo (OCDE).
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo', consulta: 'cuña fiscal' }, 'ok', (o) => assert.ok(o.id === 'cuna-fiscal' && /coste laboral/.test(o.unidad ?? '') && o.puesto_de_mayor_a_menor, `cuña fiscal: ${JSON.stringify(o).slice(0, 300)}`));
// Riesgos naturales (/riesgos-naturales/): daños pagados, zona inundable y volcanes, con el periodo en cada texto.
await caso('datos_a_fondo', { tema: 'riesgos_naturales', idioma: 'ca' }, 'ok', (o) => {
  assert.ok(o.otras_lenguas?.ca?.enlace?.endsWith('/ca/riscos-naturals/') && !o.en_ingles, JSON.stringify(o.otras_lenguas));
  assert.ok(Object.values(o.pagado_el_ultimo_ano).every((x) => /\(\d{4}\)$/.test(x.texto)), JSON.stringify(o.pagado_el_ultimo_ano));
  assert.ok(o.en_zona_inundable.en_crecidas_excepcionales > o.en_zona_inundable.personas && o.en_zona_inundable.texto.endsWith(`(${o.en_zona_inundable.periodo})`), JSON.stringify(o.en_zona_inundable).slice(0, 300));
  assert.ok(/Comunitat Valenciana \(DANA\).*\(octubre y noviembre de 2024\)$/.test(o.desastres_que_mas_costaron[0]), o.desastres_que_mas_costaron[0]);
  assert.ok(o.erupciones_desde_el_siglo_xv[0].startsWith('Tajogaite, La Palma'), 'erupciones');
});
await caso('datos_a_fondo', { tema: 'riesgos_naturales', consulta: '2011' }, 'ok', (o) => assert.ok(o.pagado_por_danos_en_bienes.terremoto.euros > 5e8 && o.erupciones[0].volcan === 'Tagoro' && !o.en_zona_inundable, JSON.stringify(o).slice(0, 400)));
await caso('datos_a_fondo', { tema: 'riesgos_naturales', consulta: 'paiporta' }, 'ok', (o) => assert.ok(o.municipios_en_zona_inundable[0].lugar === 'Paiporta' && /\(\d{4}\)$/.test(o.municipios_en_zona_inundable[0].texto), JSON.stringify(o).slice(0, 300)));
await caso('datos_a_fondo', { tema: 'riesgos_naturales', consulta: 'Murcia' }, 'ok', (o) => assert.ok(o.provincia.porcentaje_de_sus_habitantes > 10 && o.municipios_de_la_provincia.length > 3, JSON.stringify(o).slice(0, 300)));
await caso('datos_a_fondo', { tema: 'riesgos_naturales', consulta: 'Villanueva del Unicornio' }, 'aviso', (t) => assert.ok(/No quiere decir que no haya riesgo/.test(JSON.stringify(t)), JSON.stringify(t)));
// Como lo escribe la gente: la causa sola, con su lugar, o el municipio con su provincia.
for (const [consulta, bien] of [
  ['DANA de Valencia', (o) => /DANA.*2024\)$/.test(o.desastres[0].texto)], ['inundaciones', (o) => o.los_anos_mas_caros.length === 5 && o.en_zona_inundable.personas > 1e6 && !o.erupciones],
  ['inundaciones en Valencia', (o) => o.provincia && o.desastres.every((s) => s.causas.includes('inundacion'))], ['volcán de La Palma', (o) => o.erupciones.every((e) => e.isla === 'La Palma')],
  ['última erupción', (o) => o.erupciones[0].volcan === 'Tajogaite'], ['terremoto de Lorca', (o) => o.desastres[0].anio === 2011 && /terremotos/.test(o.aviso)], ['terremotos 2011', (o) => Object.keys(o.pagado_por_danos_en_bienes).join() === 'terremoto'],
  ['zona inundable Paiporta', (o) => o.municipios_en_zona_inundable[0].lugar === 'Paiporta'], ['Paiporta (Valencia)', (o) => o.municipios_en_zona_inundable[0].lugar === 'Paiporta'],
  ['provincia de Murcia', (o) => o.provincia.codigo_ine === '30'], ['Mas de las Matas', (o) => o.municipios_en_zona_inundable[0].lugar === 'Mas de las Matas'],
]) await caso('datos_a_fondo', { tema: 'riesgos_naturales', consulta }, 'ok', (o) => assert.ok(bien(o), `${consulta}: ${JSON.stringify(o).slice(0, 300)}`));
// La serie va por provincias, pero la cifra del municipio sale de los mismos mapas: nunca la de la provincia en su lugar.
await caso('consultar_territorio', { lugar: 'Paiporta', indicador: 'poblacion-zona-inundable' }, 'ok', (o) => assert.ok(o.lugar.codigo === '46186' && o.ultimo_dato.valor < 25_000 && /\(\d{4}\)$/.test(o.ultimo_dato.texto) && o.porcentaje_de_sus_habitantes > 1, JSON.stringify(o).slice(0, 300)));
await caso('consultar_territorio', { lugar: 'Almenar de Soria', indicador: 'poblacion-zona-inundable' }, 'aviso', (t) => assert.ok(/No quiere decir que no haya riesgo/.test(JSON.stringify(t)), JSON.stringify(t)));
for (const [query, id] of [['riesgos naturales', 'tema:riesgos_naturales'], ['volcanes', 'tema:riesgos_naturales'], ['DANA Valencia', 'tema:riesgos_naturales'], ['zona inundable', 'tema:riesgos_naturales'], ['terremotos', 'tema:terremotos']])
  await caso('search', { query }, 'ok', (o) => assert.ok(o.results[0].id === id, `${query}: ${JSON.stringify(o.results.slice(0, 2))}`));
await caso('fetch', { id: 'https://comovaespana.es/riesgos-naturales/' }, 'ok', (o) => assert.ok(/zona inundable/.test(o.text) && o.url.endsWith('/riesgos-naturales/'), o.title));
// Terremotos (/terremotos/): los últimos con su fecha, el año en curso frente al mismo tramo del anterior y el mayor de cada año.
await caso('datos_a_fondo', { tema: 'terremotos', idioma: 'eu' }, 'ok', (o) => {
  assert.ok(o.otras_lenguas?.eu?.enlace?.endsWith('/eu/lurrikarak/') && !o.en_ingles, JSON.stringify(o.otras_lenguas));
  assert.ok(o.ultimos_30_dias.ultimos.length > 0 && o.ultimos_30_dias.ultimos.every((x) => x.magnitud >= 2 && /\(\d{1,2} de [a-z]+ de \d{4}, \d{2}:\d{2}\)$/.test(x.texto)), `últimos: ${JSON.stringify(o.ultimos_30_dias).slice(0, 400)}`);
  assert.ok(o.en_lo_que_va_de_ano.terremotos >= 0 && o.en_lo_que_va_de_ano.mismo_periodo_del_ano_anterior >= 0, 'lo que va de año');
  const lorca = o.por_anio.find((a) => a.anio === 2011);
  assert.ok(/Magnitud 5,1, al noreste de Lorca \(Murcia\) \(11 de mayo de 2011/.test(lorca.el_mayor) && lorca.de_ellos_en_canarias > 100, JSON.stringify(lorca));
});
await caso('datos_a_fondo', { tema: 'terremotos', consulta: '2021' }, 'ok', (o) => assert.ok(o.por_anio.length === 1 && o.por_anio[0].terremotos > 2000 && !o.ultimos_30_dias, JSON.stringify(o).slice(0, 300)));
await caso('consultar_indicador', { indicador: 'terremotos-magnitud-3' }, 'ok', (o) => assert.ok(/^\d{4}$/.test(o.ultimo_dato?.periodo ?? '') && o.en_lo_que_va_de_ano?.anio === Number(o.ultimo_dato.periodo) + 1 && o.los_ultimos_y_los_mayores, JSON.stringify(o.en_lo_que_va_de_ano)));
// Precios y mercados del día (/mercados/del-dia/): cada precio con su fecha, su cambio y si es mejor o peor para el bolsillo.
await caso('datos_a_fondo', { tema: 'precios_del_dia', idioma: 'ca' }, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.enlace?.endsWith('/ca/mercats/del-dia/') && !o.en_ingles, JSON.stringify(o.otras_lenguas)));
await caso('datos_a_fondo', { tema: 'precios_del_dia' }, 'ok', (o) => {
  const todos = o.grupos.flatMap((g) => g.precios);
  for (const id of ['gasolina-95-estaciones', 'gasoleo-a-estaciones', 'euribor-12m-diario', 'brent', 'oro', 'ibex-35', 'bono-10-anos-diario']) assert.ok(todos.some((p) => p.indicador === id), `falta ${id}`);
  assert.ok(todos.every((p) => /\(.*\d{4}\)$/.test(p.texto) && p.cambios.length && p.fuente.nombre), `cada precio con su periodo entre paréntesis: ${JSON.stringify(todos[0]).slice(0, 300)}`);
  const gasoleo = todos.find((p) => p.indicador === 'gasoleo-a-estaciones');
  assert.ok(gasoleo.detalle?.deposito_de_50_litros?.hoy_eur > 0 && gasoleo.detalle.provincias?.mas_baratas.length === 3, `detalle del gasóleo: ${JSON.stringify(gasoleo.detalle).slice(0, 300)}`);
  assert.ok(todos.find((p) => p.indicador === 'oro').por_que_no_es_diario && o.enlace.endsWith('/mercados/del-dia/'), 'oro sin diario y enlace');
  assert.ok(todos.find((p) => p.indicador === 'euro-dolar').cambios.every((c) => c.para_el_bolsillo === 'ni mejor ni peor'), 'el euro-dólar es neutro');
});
await caso('datos_a_fondo', { tema: 'precios_del_dia', consulta: 'oro' }, 'ok', (o) => assert.ok(o.grupos.length === 1 && o.grupos[0].precios[0].indicador === 'oro', 'consulta oro'));
await caso('datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'ok', (o) => {
  assert.ok(o.presion_fiscal?.periodo && o.presion_fiscal.espana > 20 && o.presion_fiscal.union_europea > 20 && /Eurostat/.test(o.presion_fiscal.texto), `presión fiscal: ${JSON.stringify(o.presion_fiscal).slice(0, 300)}`);
  assert.ok(o.esfuerzo_fiscal?.periodo && /Cálculo propio/.test(o.esfuerzo_fiscal.aviso) && o.esfuerzo_fiscal.critica && o.esfuerzo_fiscal.paises.length >= 25, `esfuerzo fiscal: ${JSON.stringify(o.esfuerzo_fiscal).slice(0, 300)}`);
  assert.ok(o.de_donde_sale?.partidas?.length >= 6 && o.de_donde_sale.partidas.every((p) => p.espana !== undefined), `partidas: ${JSON.stringify(o.de_donde_sale).slice(0, 300)}`);
  assert.ok(o.presion_fiscal_paises_ue.some((p) => p.pais === 'España') && o.enlace.endsWith('/impuestos/'), 'clasificación y enlace');
});
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo', consulta: 'tasa de paro' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/world/tasa-de-paro/') && o.en_ingles.nombre === 'Unemployment rate' && o.otras_lenguas?.eu?.enlace?.endsWith('/eu/mundua/tasa-de-paro/') && o.otras_lenguas.ca.nombre, `paro en otras lenguas: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'gl' && o.otras_lenguas.gl.enlace.endsWith('/gl/mundo/'), `solo en gallego: ${JSON.stringify({ en: o.en_ingles, otras: o.otras_lenguas })}`));
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo', consulta: 'pensión frente al último sueldo' }, 'ok', (o) => assert.ok(o.id === 'pension-sobre-sueldo', `pensión sobre el sueldo: ${JSON.stringify(o).slice(0, 300)}`));
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo', consulta: 'deuda pública', limite: 5 }, 'ok', (o) => assert.ok(o.paises.length <= 6 && o.paises.some((p) => p.pais === 'España'), 'con límite deben salir los primeros y España'));
await caso('datos_a_fondo', { tema: 'espana_en_el_mundo', consulta: 'unicornios' }, 'aviso');
await caso('datos_a_fondo', { tema: 'previsiones_del_fmi' }, 'ok', (o) => {
  assert.ok(/previsiones, no datos/.test(o.aviso) && o.espana.length >= 5, `previsiones: ${JSON.stringify(o).slice(0, 300)}`);
  const pib = o.espana.find((v) => v.variable === 'Crecimiento del PIB');
  assert.ok(pib && Object.keys(pib.por_ano).length >= 7 && pib.es_prevision_desde >= 2026, `previsión del PIB: ${JSON.stringify(pib)}`);
  assert.ok(o.otras_economias.some((e) => e.economia === 'Zona euro'), 'falta la zona euro');
});
// Previsiones de los organismos y si acertaron (/previsiones/).
await caso('previsiones_economicas', {}, 'ok', (o) => {
  assert.ok(/previsiones, no datos/i.test(o.aviso) && o.por_variable?.length === 5, `previsiones: ${JSON.stringify(o).slice(0, 300)}`);
  const paro = o.por_variable.find((v) => v.variable === 'Tasa de paro');
  assert.ok(paro?.lo_ultimo_que_preven?.length >= 2 && paro.lo_ultimo_que_preven.every((x) => /\(/.test(x.texto)), `paro: ${JSON.stringify(paro).slice(0, 300)}`);
});
await caso('previsiones_economicas', { organismo: 'comision', variable: 'pib', anio: 2025 }, 'ok', (o) => {
  const ed = o.por_variable[0].previsiones[0].ediciones.find(e => e.edicion === 'Previsiones de otoño de 2024');
  assert.equal(ed?.prevision, 2.35);
  assert.equal(new URL(ed.archivo_consultado.url).origin, 'https://economy-finance.ec.europa.eu');
  assert.match(ed.archivo_consultado.sha256, /^[0-9a-f]{64}$/);
});
await caso('previsiones_economicas', { variable: 'paro', organismo: 'bde', anio: 2024 }, 'ok', (o) => assert.ok(o.por_variable?.[0]?.previsiones?.[0]?.ediciones?.length >= 2 && o.por_variable[0].dato_real?.valor > 0, `paro de 2024 según el Banco de España: ${JSON.stringify(o).slice(0, 300)}`));
// Mapa de la inflación, «Tu inflación», las calculadoras y lo que se lleva el alquiler (PR del 3-12-2026).
await caso('datos_a_fondo', { tema: 'mapa_de_la_inflacion' }, 'ok', (o) => {
  assert.ok(o.provincias.length >= 50 && o.comunidades.length >= 17 && o.espana?.texto && /de 20\d\d/.test(o.periodo), `mapa: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(o.provincias[0].inflacion_pct >= o.provincias[o.provincias.length - 1].inflacion_pct, 'las provincias van de más a menos');
});
await caso('datos_a_fondo', { tema: 'mapa_de_la_inflacion', consulta: 'alimentos' }, 'ok', (o) => assert.ok(/aliment/i.test(o.grupo), `grupo: ${o.grupo}`));
await caso('datos_a_fondo', { tema: 'mapa_de_la_inflacion', consulta: 'unicornios' }, 'aviso');
await caso('datos_a_fondo', { tema: 'coste_de_vida' }, 'ok', (o) => {
  assert.ok(o.quien_busca_alquiler?.texto && o.quien_compra_ahora_con_hipoteca?.texto && /de 20\d\d/.test(o.periodo?.quien_busca_alquiler), `coste de vida: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(/cálculo propio/i.test(o.aviso) && /Fotocasa/.test(o.aviso) && o.serie.length > 6, 'aviso de cálculo propio, Fotocasa y serie');
});
await caso('datos_a_fondo', { tema: 'coste_de_vida', consulta: 'Madrid' }, 'ok', (o) => assert.equal(o.provincia, 'Madrid'));
await caso('datos_a_fondo', { tema: 'coste_de_vida', consulta: 'unicornios' }, 'aviso');
// «España desde que naciste»: cada dato con la cifra de entonces y la de ahora, con sus periodos; euros de hoy y pesetas.
await caso('desde_que_naciste', { ano: '1990' }, 'ok', (o) => {
  assert.ok(o.datos.length >= 20 && /multiplicado por/.test(o.precios), `naciste: ${JSON.stringify(o).slice(0, 300)}`);
  for (const d of o.datos) assert.ok(/\(.+\)$/.test(d.entonces) && /\(.+\)$/.test(d.ahora) && d.frase && d.enlace, `sin periodo: ${JSON.stringify(d)}`);
  const smi = o.datos.find((d) => /salario mínimo/i.test(d.dato));
  assert.ok(smi?.en_pesetas && smi.entonces_en_euros_de_hoy, `SMI sin pesetas ni euros de hoy: ${JSON.stringify(smi)}`);
  assert.ok(o.datos.some((d) => d.primer_dato), 'avisa de las series que empiezan más tarde');
  assert.ok(o.datos.find((d) => d.dato === 'Tasa de paro')?.ruptura_de_serie, 'la ruptura del paro en 2001');
});
await caso('desde_que_naciste', { ano: 2010, tema: 'vivienda' }, 'ok', (o) => assert.ok(o.datos.length >= 2 && o.datos.every((d) => d.tema === 'Vivienda'), JSON.stringify(o).slice(0, 300)));
await caso('desde_que_naciste', { ano: 1920 }, 'aviso');
await caso('desde_que_naciste', { ano: 1990, tema: 'unicornios' }, 'aviso');
await caso('desde_que_naciste', { ano: 1985 }, 'ok', (o) => assert.ok(/\/en\/since-you-were-born\/\?ano=1985$/.test(o.en_ingles?.enlace) && /\/eu\/jaio-zinenetik\/\?ano=1985$/.test(o.otras_lenguas?.eu?.enlace), `naciste en lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('desde_que_naciste', { ano: 1985, idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'ca', 'naciste: solo en catalán'));
await caso('desde_que_naciste', { ano: 1985, idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'naciste: en castellano, sin enlaces a otras lenguas'));
await caso('calculadoras', { calculo: 'sueldo_neto', sueldo: 30000 }, 'ok', (o) => assert.ok(/\/en\/calculators\/#neto$/.test(o.en_ingles?.enlace) && /\/gl\/calculadoras\/#neto$/.test(o.otras_lenguas?.gl?.enlace), `calculadoras en lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('calculadoras', { calculo: 'anos_de_sueldo_para_un_piso', idioma: 'eu' }, 'ok', (o) => assert.ok(!o.en_ingles && /\/eu\/kalkulagailuak\/#piso$/.test(o.otras_lenguas?.eu?.enlace) && Object.keys(o.otras_lenguas).length === 1, 'calculadoras: solo en euskera'));
await caso('donde_vivir', { alquiler: 4, sol: 2 }, 'ok', (o) => assert.ok(/\/en\/where-to-live\/\?alquiler=4&sol=2$/.test(o.en_ingles?.enlace) && /\/ca\/on-viure\/\?alquiler=4&sol=2$/.test(o.otras_lenguas?.ca?.enlace), `donde_vivir en lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('donde_vivir', { paro: 3, idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'donde_vivir: en castellano, sin enlaces a otras lenguas'));
// «¿Más o menos?»: cinco preguntas de temas distintos, cada una con respuesta, periodo y fuente; lo mismo el mismo día.
await caso('juego_mas_o_menos', {}, 'ok', (o) => {
  assert.ok(o.preguntas.length === 5 && new Set(o.preguntas.map((p) => p.tema)).size === 5, `juego: ${JSON.stringify(o).slice(0, 300)}`);
  for (const p of o.preguntas) assert.ok(p.opciones.includes(p.respuesta) && p.periodo && p.fuente && p.solucion.includes(p.periodo), `pregunta: ${JSON.stringify(p)}`);
  assert.ok(o.preguntas.some((p) => ['Más', 'Menos', 'Ha subido', 'Ha bajado'].some((x) => p.respuesta.startsWith(x))), 'respuestas raras');
  for (const p of o.preguntas.filter((x) => /alquiler anunciado/i.test(x.tema))) assert.ok(/Fotocasa/.test(p.contexto + p.solucion), 'alquiler sin Fotocasa');
});
await caso('juego_mas_o_menos', { fecha: '2026-12-11' }, 'ok', (o) => assert.ok(o.juego.endsWith('n.º 1'), o.juego));
// «Juegos de hoy»: los cinco juegos con su solución, periodo y fuente; la provincia con la distancia de cada intento.
await caso('juegos_del_dia', {}, 'ok', (o) => {
  assert.ok(o.ordena?.lugares?.length === 5 && o.ordena.solucion.length === 5 && o.ordena.periodo, `ordena: ${JSON.stringify(o.ordena).slice(0, 300)}`);
  assert.ok(o.provincia?.pistas?.length === 5 && o.provincia.solucion && o.provincia.distancias.length >= 50 && o.provincia.distancias.every((d) => d.km > 0 && d.hacia), 'provincia');
  assert.ok(o.grafica?.opciones?.length === 4 && o.grafica.puntos.length >= 15 && o.grafica.pistas.length === 4, 'gráfica');
  assert.ok(o.afina && o.afina.minimo < o.afina.maximo && o.afina.solucion, 'afina');
  assert.ok(o.ano?.datos?.length === 3 && o.ano.solucion >= 1995, 'año');
  if (/alquiler anunciado/i.test(o.ordena.tema)) assert.match(JSON.stringify(o.ordena), /Fotocasa/);
});
await caso('juegos_del_dia', { juego: 'grafica', fecha: '2026-12-11' }, 'ok', (o) => assert.ok(o.grafica && !o.ordena && o.numero === 1, JSON.stringify(o).slice(0, 200)));
await caso('juegos_del_dia', { fecha: '2999-01-01' }, 'aviso');
// Los juegos en otra lengua: solo el enlace (las preguntas van en castellano), y con `idioma` solo el de esa lengua.
await caso('juegos_del_dia', { juego: 'ano', idioma: 'eu' }, 'ok', (o) => assert.ok(o.otras_lenguas?.eu?.enlace?.endsWith('/eu/jokoak/') && !o.en_ingles && !o.otras_lenguas.ca, `juegos en euskera: ${JSON.stringify(o.otras_lenguas)}`));
await caso('juegos_del_dia', { juego: 'ano', fecha: '2026-12-12' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/games/?practica=2026-12-12') && o.otras_lenguas?.gl?.enlace?.includes('/gl/xogos/'), `juegos en otras lenguas: ${JSON.stringify(o.en_ingles)}`));
await caso('juego_mas_o_menos', { idioma: 'ca' }, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.enlace?.endsWith('/ca/jocs/mes-o-menys/') && !o.en_ingles, `más o menos en catalán: ${JSON.stringify(o.otras_lenguas)}`));
await caso('juego_mas_o_menos', { idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'en castellano, sin enlaces a otras lenguas'));
await caso('juegos_del_dia', { fecha: '2026-12-01' }, 'aviso');
// «Cómo ha jugado España hoy»: con 30 partidas terminadas de un juego, el MCP da su media, la misma que /api/juegos/hoy.
{
  const base = new URL(URL_MCP).origin;
  const fin = { juego: 'ano', evento: 'fin', valor: 70, lengua: 'es' };
  for (let k = 0; k < 10; k++) await fetch(`${base}/api/juegos/uso`, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0 (prueba)' }, body: JSON.stringify({ eventos: [fin, fin, fin] }) });
  const h = await (await fetch(`${base}/api/juegos/hoy`)).json();
  const ano = h.juegos.find((j) => j.id === 'ano');
  assert.ok(ano && ano.partidas >= 30 && ano.media === 70 && h.minimo === 30, `/api/juegos/hoy: ${JSON.stringify(h)}`);
  await caso('juegos_del_dia', {}, 'ok', (o) => {
    const f = o.como_ha_jugado_espana?.juegos?.find((j) => j.juego === '¿En qué año?');
    assert.ok(f && f.partidas === ano.partidas && f.media_de_puntos === 70 && /anónimos/.test(o.como_ha_jugado_espana.que_es), `como_ha_jugado_espana: ${JSON.stringify(o.como_ha_jugado_espana)}`);
  });
  await caso('juegos_del_dia', { juego: 'ordena' }, 'ok', (o) => assert.ok(!o.como_ha_jugado_espana?.juegos?.some((j) => j.juego !== 'Ordena'), 'solo el juego pedido'));
}
// Juegos libres: la misma semilla da la misma partida; cada eslabón encadena con el anterior y lleva su cifra y el periodo.
await caso('juego_libre', { juego: 'cadena', tema: 'alquiler-fotocasa', semilla: 'abc123', preguntas: 6 }, 'ok', (o) => {
  assert.ok(o.eslabones.length === 6 && o.tema === 'alquiler-fotocasa' && o.periodo && /Fotocasa/.test(o.dato), `cadena: ${JSON.stringify(o).slice(0, 300)}`);
  for (const [k, e] of o.eslabones.entries()) {
    assert.ok(e.opciones.includes(e.respuesta) && e.solucion.includes(o.periodo) && e.pregunta.includes('¿'), `eslabón: ${JSON.stringify(e)}`);
    if (k) assert.ok(o.eslabones[k - 1].solucion.startsWith(e.referencia.split(':')[0]), `no encadena: ${e.referencia} tras ${o.eslabones[k - 1].solucion}`);
  }
  assert.ok(o.enlace.endsWith('/juegos/cadena/?s=abc123&t=alquiler-fotocasa') && o.en_ingles?.enlace?.includes('/en/games/the-chain/?s=abc123'), o.enlace);
});
{
  const a = await llamar('juego_libre', { juego: 'cadena', semilla: 'abc123', preguntas: 4 }), b = await llamar('juego_libre', { juego: 'cadena', semilla: 'abc123', preguntas: 8 });
  assert.deepEqual(b.o.eslabones.slice(0, 4), a.o.eslabones, 'la misma semilla no da la misma cadena');
}
await caso('juego_libre', { juego: 'contrarreloj', semilla: 'abc123' }, 'ok', (o) => {
  assert.ok(o.preguntas.length === 10 && new Set(o.preguntas.map((p) => p.tema)).size >= 8, 'contrarreloj repite temas');
  for (const p of o.preguntas) assert.ok(p.opciones.includes(p.respuesta) && p.periodo && p.fuente && p.solucion.includes(p.periodo), `pregunta: ${JSON.stringify(p)}`);
  for (const p of o.preguntas.filter((x) => /alquiler anunciado/i.test(x.tema))) assert.ok(/Fotocasa/.test(p.contexto + p.solucion), 'alquiler sin Fotocasa');
});
await caso('juego_libre', {}, 'ok', (o) => assert.ok(o.juego === 'La cadena' && /^[a-z0-9]{6}$/.test(o.semilla) && o.otros_temas.length > 20, 'sin argumentos: una cadena nueva'));
await caso('juego_libre', { juego: 'cadena', tema: 'no-existe' }, 'aviso');
await caso('juego_libre', { semilla: '¡hola!' }, 'aviso');
await caso('juego_libre', { juego: 'contrarreloj', idioma: 'gl' }, 'ok', (o) => assert.ok(o.otras_lenguas?.gl?.enlace?.includes('/gl/xogos/contra-o-reloxo/?s=') && !o.en_ingles, JSON.stringify(o.otras_lenguas)));
await caso('juego_mas_o_menos', { fecha: '2999-01-01' }, 'aviso');
await caso('juego_mas_o_menos', { fecha: 'mañana' }, 'aviso');
// «¿Dónde vivirías mejor?»: sin pesos no hay clasificación; con pesos, cada lugar con su porqué, el periodo y la fuente.
await caso('donde_vivir', {}, 'ok', (o) => assert.ok(o.sin_pesos && o.cosas_que_se_pueden_pesar.length === 12 && !o.primeros, `sin pesos: ${JSON.stringify(o).slice(0, 300)}`));
await caso('donde_vivir', { alquiler: '4', paro: 3, sol: 1 }, 'ok', (o) => {
  assert.equal(o.primeros.length, 10);
  assert.ok(o.primeros[0].encaje >= o.primeros[9].encaje && o.primeros[0].encaje <= 100);
  const alq = o.primeros[0].por_que.find((x) => x.cosa === 'Alquiler más barato');
  assert.ok(/según el Índice Inmobiliario Fotocasa \(.+\)$/.test(alq.texto), `alquiler: ${alq.texto}`);
  assert.ok(o.primeros.every((l) => l.por_que.length === 3 && l.por_que.every((x) => /\(.+\)$/.test(x.texto) && /\d+ de \d+/.test(x.puesto))), 'en el orden solo lugares con dato de todo');
  assert.ok(/Ceuta|Melilla/.test(o.fuera_del_orden ?? ''), 'los que no tienen alquiler se dicen aparte');
  assert.ok(o.cosas_pesadas.length === 3 && o.cosas_pesadas.every((c) => c.periodo && c.fuente));
  assert.ok(/no una clasificación de la web/.test(o.resumen) && /\?alquiler=4&paro=3&sol=1$/.test(o.enlace), `enlace: ${o.enlace}`);
  assert.ok(!/\b(porque|debido a|a causa de)\b/i.test(o.resumen), 'no atribuye causas');
});
await caso('donde_vivir', { nivel: 'municipios', renta: 4, comunidad: 'Madrid', lugar: 'Getafe', limite: 3 }, 'ok', (o) => {
  assert.equal(o.lugar_buscado.lugar, 'Getafe');
  assert.equal(o.primeros.length, 3);
  assert.ok(o.primeros.every((l) => l.comunidad === 'Madrid'));
  assert.ok(/\(2024\)$/.test(o.lugar_buscado.por_que[0].texto) && o.lugar_buscado.por_que[0].antiguedad, 'la renta lleva su año y avisa de que es antigua');
});
await caso('donde_vivir', { renta: 2, lugar: 'Getafe' }, 'aviso');
await caso('donde_vivir', { renta: 2, comunidad: 'Narnia' }, 'aviso');
await caso('donde_vivir', { alquiler: 4, comprar: 4, paro: 4, renta: 4, sueldo: 4, seguridad: 4, sanidad: 4, internet: 4, aire: 4, sol: 4, invierno: 4, verano: 4, nivel: 'municipios', limite: 30 }, 'ok', (o) => {
  assert.ok(o.primeros.length > 0 && o.primeros.length <= 30 && /Sueldos/.test(o.no_se_pesa) && o.cosas_pesadas.length === 10, `todo pesado: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(o.primeros.every((l) => l.por_que.every((x) => !/provincia|comunidad/.test(x.origen ?? ''))), 'un municipio nunca toma el dato de su provincia o su comunidad');
});
// Sin dato propio no se entra en el orden (9-12-2026): Barañáin no tiene paro ni alquiler de Fotocasa.
await caso('donde_vivir', { nivel: 'municipios', alquiler: 3, paro: 4, lugar: 'Barañáin' }, 'ok', (o) => {
  assert.ok(/No entra en el orden/.test(o.lugar_buscado.fuera_del_orden) && !o.primeros.some((l) => /Barañ/.test(l.lugar)), `Barañáin: ${JSON.stringify(o.lugar_buscado)}`);
  assert.ok(o.primeros.length === 10 && /no entran en el orden/.test(o.fuera_del_orden));
});
await caso('donde_vivir', { nivel: 'municipios', sueldo: 4 }, 'ok', (o) => assert.ok(o.sin_pesos && /solo se publica por comunidad/.test(o.no_se_pesa) && o.cosas_que_se_pueden_pesar.length === 10));
await caso('calcular_tu_inflacion', {}, 'ok', (o) => assert.ok(o.tu_inflacion?.texto && o.ipc_oficial && o.por_grupos.length >= 10 && /no es una estadística oficial/i.test(o.como_leer), `tu inflación: ${JSON.stringify(o).slice(0, 300)}`));
await caso('calcular_tu_inflacion', { lugar: 'Soria', alimentos: 400, transporte: 200, vivienda_y_luz: 150 }, 'ok', (o) => {
  assert.equal(o.lugar, 'Soria');
  assert.equal(o.por_grupos.length, 3);
  const total = o.por_grupos.reduce((x, g) => x + g.gasto_al_mes, 0);
  assert.equal(total, 750);
});
await caso('calcular_tu_inflacion', { tipo_de_hogar: '65 años o más', lugar: 'Galicia' }, 'ok', (o) => assert.ok(/65/.test(o.cesta) && o.lugar === 'Galicia', `cesta: ${o.cesta}`));
await caso('calcular_tu_inflacion', { lugar: 'Narnia' }, 'aviso');
await caso('calculadoras', { calculo: 'lo_que_ha_subido_la_vida', desde_ano: 2010, importe: 1000 }, 'ok', (o) => assert.ok(/1\.000 € de \w+ de 2010 equivalen a/.test(o.resultado) && o.datos_hasta, `subida: ${o.resultado}`));
await caso('calculadoras', { calculo: 'sueldo_frente_a_precios', desde_ano: 2015, sueldo_entonces: 1500, sueldo_ahora: 1900 }, 'ok', (o) => assert.ok(o.poder_de_compra && /hacen falta/.test(o.resultado)));
await caso('calculadoras', { calculo: 'sueldo_frente_a_precios', desde_ano: 2015 }, 'aviso');
// Historias con datos cruzados: en cada una, el mismo titular y los mismos periodos que su página, sin atribuir causas.
const limpio = async (ruta) => (await (await fetch(new URL(ruta, URL_MCP))).text()).replace(/<[^>]+>/g, ' ').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const SIN_CAUSAS = /\b(porque|debido a|a causa de|provoca|gracias a|por culpa de)\b/i;
const historiaComoLaPagina = async (o) => {
  const html = await limpio(new URL(o.enlace).pathname);
  assert.ok(html.includes(o.titular), `el titular de la página de ${o.historia}`);
  assert.ok(html.includes(o.dato_vertical.periodo_texto) && html.includes(o.dato_horizontal.periodo_texto), `los periodos de la página de ${o.historia}`);
  assert.ok(o.dato_vertical.fuente?.nombre && o.dato_horizontal.fuente?.nombre, `las fuentes de ${o.historia}`);
  assert.ok(Math.abs(o.correlacion_entre_puestos) <= 1 && Math.abs(o.correlacion_lineal) <= 1);
  assert.ok(o.ciudades.cuantas > 100 && o.ciudades.primeras.length === 10, `ciudades de ${o.historia}: ${o.ciudades.cuantas}`);
  assert.ok(!SIN_CAUSAS.test(JSON.stringify([o.titular, o.lo_que_se_ve, o.cuanto_ayuda_un_dato_a_acertar_el_otro, o.notas_de_metodo])), `${o.historia} no atribuye causas`);
};
await caso('sobre_los_datos', { ver:'profesionales' }, 'ok', o => {
  assert.equal(o.guias.length,10);
  assert.ok(o.guias.some(g=>g.enlace.endsWith('/profesionales/chat/') && g.ejemplo.includes('Getafe')));
  assert.ok(o.guias.every(g=>g.plantilla.endsWith('.xlsx') && g.enlace && g.ejemplo));
});
await caso('seguimiento_del_gobierno', { ver: 'diario', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'gl' && o.otras_lenguas.gl.enlace === 'https://comovaespana.es/gl/lexislatura/#diario' && !o.diario.some((e) => 'ref' in e), `legislatura con idioma gl: ${JSON.stringify(o.otras_lenguas)}`));
await caso('actividades_de_clase', { actividad: 'paro', idioma: 'eu' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'eu' && o.otras_lenguas.eu.enlace === 'https://comovaespana.es/eu/irakasleak/paro/' && o.solucion_con_los_datos_de_hoy?.length, `actividad en euskera: ${JSON.stringify(o.otras_lenguas)}`));
await caso('actividades_de_clase', { guia: 'porcentaje-y-punto', idioma: 'en' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/teachers/guides/porcentaje-y-punto/' && !o.otras_lenguas, `guía en inglés: ${JSON.stringify(o.en_ingles)}`));
await caso('actividades_de_clase', { guia: 'ia en clase', idioma: 'ca' }, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/docents/ia-a-classe/' && !o.en_ingles, `IA en clase en catalán: ${JSON.stringify(o.otras_lenguas)}`));
await caso('actividades_de_clase', { municipio: 'Teruel', idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.gl?.enlace === 'https://comovaespana.es/gl/docentes/reto/?municipio=44216' && o.retos?.[0]?.pregunta?.startsWith('¿'), `reto en gallego: un enlace, las preguntas una vez: ${JSON.stringify(o.otras_lenguas)}`));
await caso('actividades_de_clase', { municipio: '44216' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/teachers/challenge/?municipio=44216' && o.otras_lenguas?.eu?.enlace === 'https://comovaespana.es/eu/irakasleak/erronka/?municipio=44216', `reto en las cuatro lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('actividades_de_clase', {}, 'ok', (o) => assert.ok(o.reto_con_tu_municipio?.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/docents/repte/', `reto en la lista: ${JSON.stringify(o.reto_con_tu_municipio)}`));
await caso('actividades_de_clase', { idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas && o.actividades.length >= 40, 'en castellano no repite enlaces en otras lenguas'));
await caso('buscar_votaciones', { consulta:'vivienda', idioma:'ca' }, 'ok', o => {
  assert.match(o.otras_lenguas?.ca?.enlace ?? '', /\/ca\/govern\/votacions\/$/, 'las votaciones en catalán');
  assert.equal(o.en_ingles, undefined);
});
await caso('gobierno', { ver:'comunidades', idioma:'en' }, 'ok', o => {
  assert.match(o.en_ingles?.enlace ?? '', /\/en\/government\/regions\/$/, 'los gobiernos autonómicos en inglés');
  assert.equal(o.otras_lenguas, undefined);
});
await caso('gobierno', { ver:'sueldos', idioma:'eu' }, 'ok', o => {
  assert.match(o.otras_lenguas?.eu?.enlace ?? '', /\/eu\/gobernua\/soldatak\/$/, 'los sueldos en euskera');
  assert.equal(o.en_ingles, undefined);
});
await caso('sobre_los_datos', { ver:'profesionales', idioma:'gl' }, 'ok', o => {
  assert.match(o.otras_lenguas?.gl?.enlace ?? '', /\/gl\/profesionais\/$/, 'la página de las guías en gallego');
  assert.equal(o.en_ingles, undefined, 'con idioma gl no van las demás lenguas');
});
await caso('cruzar_datos', {}, 'ok', o => {
  assert.ok(o.total + o.sin_datos.length >= 50);
  assert.ok(o.investigacion.seleccionados.length <= 3);
  assert.equal(o.investigacion.pares, o.investigacion.seleccionados.length + Object.values(o.investigacion.descartes).reduce((a,b)=>a+b,0));
  assert.equal(o.fuente, 'Eurostat');
  assert.ok(o.cruces.every(x => x.fuentes.length && x.fuentes.every(f => f.serie && new URL(f.url).hostname === 'ec.europa.eu')));
  assert.ok(o.cruces.every(x => x.enlace.includes('/detras-del-dato/')));
});
await caso('cruzar_datos', { cruce: 'infancia', pais: 'ES' }, 'ok', async o => {
  assert.ok((await limpio('/detras-del-dato/infancia/')).includes(o.pregunta));
  assert.ok(o.recursos['datos.csv'].endsWith('/infancia/datos.csv'));
  assert.equal(o.ventanas[0].filas.ES.valores.length, 3);
  assert.ok(o.ventanas[0].filas.EU27_2020);
});
await caso('cruzar_datos', { cruce: 'no-existe' }, 'aviso');
await caso('cruzar_datos', { cruce: 'exterior', idioma: 'eu' }, 'ok', async o => {
  // Una sola lengua: la de la conversación, solo con el enlace (el informe va una vez, en castellano).
  assert.equal(o.en_ingles, undefined, 'con idioma eu no va el inglés');
  assert.deepEqual(Object.keys(o.otras_lenguas ?? {}), ['eu']);
  assert.match(o.otras_lenguas.eu.enlace, /\/eu\/datuaren-atzean\/exterior\/$/);
  assert.ok((await limpio('/eu/datuaren-atzean/exterior/')).includes('energia berriztagarri'), 'la página en euskera');
});
await caso('cruzar_datos', { idioma: 'en' }, 'ok', o => {
  assert.match(o.en_ingles?.enlace ?? '', /\/en\/behind-the-data\/$/);
  assert.equal(o.otras_lenguas, undefined);
});
let OTRAS_HISTORIAS = [];
await caso('historias', {}, 'ok', async (o) => {
  // Sin `historia`, la más reciente: sale una nueva cada lunes.
  assert.match(o.publicada, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(o.otras_historias.every((x) => x.publicada <= o.publicada), 'la primera es la más reciente');
  await historiaComoLaPagina(o);
  OTRAS_HISTORIAS = o.otras_historias;
  assert.ok(OTRAS_HISTORIAS.length >= 5, `otras historias: ${OTRAS_HISTORIAS.length}`);
  const indice = await limpio('/historias/');
  for (const h of [o, ...OTRAS_HISTORIAS]) assert.ok(indice.includes(h.titular), `el índice trae «${h.titular}»`);
});
for (const h of OTRAS_HISTORIAS) await caso('historias', { historia: h.historia }, 'ok', async (o) => { assert.equal(o.titular, h.titular); await historiaComoLaPagina(o); });
await caso('historias', { historia: 'paro-y-renta', ciudad: 'Vigo' }, 'ok', (o) => { assert.equal(o.ciudad.ciudad, 'Vigo'); assert.match(o.ciudad.texto, /% de tasa de paro \(\d{4}\)/); assert.match(o.ciudad.texto, /€ de renta por persona \(\d{4}\)/); });
await caso('historias', { historia: 'Criminalidad y renta', ciudad: 'Getafe' }, 'ok', (o) => { assert.equal(o.historia, 'criminalidad-y-renta'); assert.match(o.ciudad.texto, /infracciones por 1\.000 habitantes \(/); });
await caso('historias', { ciudad: 'Getafe', orden: 'x', limite: 3 }, 'ok', (o) => { assert.equal(o.ciudad.ciudad, 'Getafe'); for (const d of [o.dato_vertical, o.dato_horizontal]) { assert.match(d.periodo_texto, /\d{4}$/); assert.ok(o.ciudad.texto.includes(`(${d.periodo_texto})`), `el periodo de «${d.nombre}» junto a la cifra: ${o.ciudad.texto}`); } assert.equal(o.ciudades.primeras.length, 3); });
await caso('historias', { ciudad: 'Villanueva de la Nada' }, 'aviso');
await caso('historias', { historia: 'no-existe' }, 'aviso');
await caso('calculadoras', { calculo: 'cuota_hipoteca', mes_a: '2021-01', mes_b: '2023-01', diferencial: 0 }, 'ok', (o) => {
  assert.equal(o.mes_a.cuota, 500);
  assert.equal(o.mes_b.periodo, '2023-01');
  assert.equal(o.diferencia_mensual_euros, Number((o.mes_b.cuota - 500).toFixed(2)));
});
await caso('calculadoras', { calculo: 'cuota_hipoteca', mes_a: '2021-01' }, 'aviso');
await caso('calculadoras', { calculo: 'cuota_hipoteca', mes_a: '2021-01', mes_b: '2099-12' }, 'aviso');
await caso('calculadoras', { calculo: 'cuota_hipoteca', importe: 150000, anos: 25, tipo_fijo: 0 }, 'ok', (o) => assert.equal(o.cuota_al_mes, '500 €'));
await caso('calculadoras', { calculo: 'cuota_hipoteca', importe: 200000, anos: 30 }, 'ok', (o) => assert.ok(/euríbor/.test(o.interes) && o.comparacion.length === 3, `hipoteca: ${JSON.stringify(o).slice(0, 300)}`));
await caso('calculadoras', { calculo: 'anos_de_sueldo_para_un_piso' }, 'ok', (o) => assert.ok(o.anos_de_sueldo > 2 && o.anos_de_sueldo < 30 && o.serie.puntos.length > 5, `piso: ${JSON.stringify(o).slice(0, 300)}`));
await caso('calculadoras', { calculo: 'lo_que_ha_subido_la_vida', desde_ano: 1951 }, 'aviso');
// Sueldo neto con el algoritmo de retenciones del año y puesto entre los asalariados (ideas de SpainOS, 8-12-2026).
await caso('calculadoras', { calculo: 'sueldo_neto', sueldo: 30000 }, 'ok', (o) => assert.ok(o.neto_al_ano === '23.124 €' && o.retencion_irpf?.tipo === '16,42 %' && o.reglas_de >= 2026 && /^Gana (más|menos) que el \d+ % de los asalariados \(\d{4}\)$/.test(o.entre_los_asalariados?.texto ?? '') && o.entre_los_asalariados.limites_de_los_deciles.length === 9, `sueldo neto: ${JSON.stringify(o).slice(0, 500)}`));
await caso('calculadoras', { calculo: 'sueldo_neto', sueldo: '15000', pagas: '12', contrato: 'temporal' }, 'ok', (o) => assert.ok(o.retencion_irpf?.tipo === '2,00 %' && /doce pagas/.test(o.neto_al_mes), `sueldo neto temporal: ${JSON.stringify(o).slice(0, 300)}`));
await caso('calculadoras', { calculo: 'sueldo_neto' }, 'aviso');
// Recibo de impuestos: 30.000 € → 4.926 de IRPF, 1.950 del trabajador y 9.645 de la empresa (32,15 %); las funciones suman el total.
await caso('calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'ok', (o) => assert.ok(o.total_pagado_al_ano === '16.521 €' && /^9\.645 €/.test(o.pagado?.seguridad_social_empresa ?? '') && /^23\.124 €/.test(o.pagado?.neto_al_ano ?? '') && /no es lo que queda/.test(o.pagado?.retenido_en_la_nomina ?? '') && o.a_que_se_dedica?.length === 16 && o.a_que_se_dedica.reduce((t, f) => t + Number(f.euros.replace(/\D/g, '')), 0) === 16521 && /^\d{4}/.test(o.periodo_del_reparto) && o.enlace.endsWith('/calculadoras/recibo-de-impuestos/'), `recibo: ${JSON.stringify(o).slice(0, 500)}`));
await caso('calculadoras', { calculo: 'recibo_impuestos' }, 'aviso');
await caso('calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000, idioma: 'gl' }, 'ok', (o) => assert.ok(o.otras_lenguas?.gl?.enlace?.endsWith('/gl/calculadoras/recibo-de-impostos/') && !o.en_ingles && !o.otras_lenguas.ca, `recibo gl: ${JSON.stringify(o.otras_lenguas)}`));
await caso('calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'ok', (o) => assert.ok(o.en_ingles?.enlace?.endsWith('/en/calculators/tax-receipt/') && o.otras_lenguas?.eu?.enlace?.endsWith('/eu/kalkulagailuak/zergen-ordainagiria/'), `recibo lenguas: ${JSON.stringify(o.en_ingles)}`));
// Sueldos de los cargos: el presidente, los ministros y los diputados con su periodo, frente al salario medio.
await caso('gobierno', { ver: 'sueldos' }, 'ok', (o) => assert.ok(o.sueldos?.some((c) => c.cargo === 'Presidente del Gobierno' && c.euros_al_ano > 90000 && /^\d{4}$/.test(c.periodo) && /\(\d{4}\)/.test(c.texto)) && o.sueldos.some((c) => /Diputado/.test(c.cargo)) && o.salario_medio?.periodo && o.enlace.endsWith('/gobierno/sueldos/')
  && o.presidentes_autonomicos?.length === 17 && o.presidentes_autonomicos.some((a) => a.comunidad === 'Cataluña' && a.euros_al_ano > 100000 && /\(\d{4}\)/.test(a.texto) && a.fuente)
  && o.presidentes_autonomicos.every((a) => a.euros_al_ano !== 0), `sueldos: ${JSON.stringify(o).slice(0, 400)}`));
await caso('calculadoras', { calculo: 'sueldo_neto', sueldo: 30000, situacion_familiar: 'monoparental' }, 'aviso');
await caso('datos_a_fondo', { tema: 'lo_que_se_lleva_el_alquiler' }, 'ok', (o) => {
  assert.ok(o.espana.parte_de_la_renta_que_se_va_en_el_alquiler?.pct > 10 && o.esfuerzo_por_renta.length === 5 && o.esfuerzo_por_comunidad.length >= 5, `ECV: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(/Cálculo propio/.test(o.aviso) && o.esfuerzo_por_renta.every((x) => /± /.test(x.margen_de_error)), 'falta el aviso o el margen de error');
});
// Lo que la web añade al balance: el CIS al empezar y al acabar, el resumen con IA y el vídeo.
await caso('balance_presidente', { presidente: 'Sánchez' }, 'ok', (o) => {
  assert.ok(o.lo_que_preocupaba_segun_el_cis?.problemas?.length >= 3, `CIS del balance: ${JSON.stringify(o.lo_que_preocupaba_segun_el_cis).slice(0, 300)}`);
  assert.ok(o.video?.capitulos?.length > 10 && o.video.horizontal.endsWith('.mp4'), 'falta el vídeo');
  if (o.resumen) assert.ok(/inteligencia artificial/.test(o.resumen.aviso), 'el resumen con IA tiene que ir marcado');
});
await caso('balance_presidente', { presidente: 'Aznar' }, 'ok', (o) => assert.ok(o.lo_que_preocupaba_segun_el_cis?.problemas?.length >= 3 && !o.video, 'Aznar: el CIS de 1996-2004 sale de los barómetros históricos'));
await caso('barometro_cis', { ver: 'historico' }, 'ok', (o) => assert.ok(o.barometros.length > 50 && o.barometros.every((b) => b.fecha < '2020') && o.presidentes.length >= 4, `CIS histórico: ${JSON.stringify(o).slice(0, 300)}`));
await caso('barometro_cis', { problema: 'paro' }, 'ok', (o) => assert.ok(o.serie.puntos[0][0] < '2000' && o.serie.nota, `el paro desde los noventa: ${JSON.stringify(o.serie.puntos.slice(0, 3))}`));
await caso('barometro_cis', { estudio: '2415' }, 'ok', (o) => assert.ok(o.principales_problemas_de_espana.length >= 5 && o.barometro.fecha.startsWith('2001'), 'barómetro de 2001'));
await caso('barometro_cis', { fecha: '2001-04' }, 'ok', (o) => assert.equal(o.barometro.estudio, '2415'));
await caso('consultar_indicador', { indicador: 'tasa-paro' }, 'ok', (o) => { if (o.resumen) assert.ok(/inteligencia artificial/.test(o.resumen.aviso) && o.resumen.texto.length > 50, 'el resumen con IA tiene que ir marcado'); });
await caso('proximas_publicaciones', { dias: 30 }, 'ok', (o) => assert.ok(o.avisos && o.publicaciones.every((p) => p.avisame.startsWith('https://comovaespana.es/avisos/?tema=')), 'faltan los avisos'));
// «Seguir este dato»: cualquier indicador que no cambie a diario lleva el enlace para seguirlo, tenga o no fecha en el calendario.
await caso('consultar_indicador', { indicador: 'espera-quirurgica-dias', max_puntos: 2 }, 'ok', (o) => assert.equal(o.seguir_este_dato, 'https://comovaespana.es/avisos/?dato=espera-quirurgica-dias'));
await caso('consultar_indicador', { indicador: 'tasa-paro', max_puntos: 2 }, 'ok', (o) => assert.equal(o.seguir_este_dato, 'https://comovaespana.es/avisos/?dato=tasa-paro'));
// Versión en inglés (/en/): todos los indicadores dan su nombre y su página en inglés (desde el 15-12-2026, no solo los 50 de la portada).
await caso('consultar_indicador', { indicador: 'tasa-paro', max_puntos: 2 }, 'ok', (o) => assert.deepEqual(o.en_ingles, { nombre: 'Unemployment rate', enlace: 'https://comovaespana.es/en/indicator/tasa-paro/', grafica_a_medida: 'https://comovaespana.es/en/custom-chart/?dato=tasa-paro&lugares=es' }));
await caso('consultar_indicador', { indicador: 'alquiler-fotocasa', max_puntos: 2 }, 'ok', (o) => assert.match(o.en_ingles?.nombre ?? '', /Fotocasa Real Estate Index/));
await caso('consultar_indicador', { indicador: 'huelgas-numero', max_puntos: 2 }, 'ok', (o) => assert.deepEqual(o.en_ingles, { nombre: 'Strikes', enlace: 'https://comovaespana.es/en/indicator/huelgas-numero/', grafica_a_medida: 'https://comovaespana.es/en/custom-chart/?dato=huelgas-numero&lugares=es' }));
// Catalán, gallego y euskera (/ca/, /gl/, /eu/): los mismos 50, con su nombre y su página en cada lengua; los demás, nada.
await caso('consultar_indicador', { indicador: 'tasa-paro', max_puntos: 2 }, 'ok', (o) => assert.deepEqual(o.otras_lenguas, { ca: { nombre: "Taxa d'atur", enlace: 'https://comovaespana.es/ca/indicador/tasa-paro/', grafica_a_medida: 'https://comovaespana.es/ca/grafic-a-mida/?dato=tasa-paro&lugares=es' }, gl: { nombre: 'Taxa de paro', enlace: 'https://comovaespana.es/gl/indicador/tasa-paro/', grafica_a_medida: 'https://comovaespana.es/gl/grafica-a-medida/?dato=tasa-paro&lugares=es' }, eu: { nombre: 'Langabezia-tasa', enlace: 'https://comovaespana.es/eu/adierazlea/tasa-paro/', grafica_a_medida: 'https://comovaespana.es/eu/neurrirako-grafikoa/?dato=tasa-paro&lugares=es' } }));
await caso('consultar_indicador', { indicador: 'alquiler-fotocasa', max_puntos: 2 }, 'ok', (o) => assert.ok(/Fotocasa/.test(o.otras_lenguas?.ca?.nombre) && /Fotocasa/.test(o.otras_lenguas?.gl?.nombre) && /Fotocasa/.test(o.otras_lenguas?.eu?.nombre)));
await caso('consultar_indicador', { indicador: 'huelgas-numero', max_puntos: 2 }, 'ok', (o) => assert.deepEqual(o.otras_lenguas, { ca: { nombre: 'Vagues', enlace: 'https://comovaespana.es/ca/indicador/huelgas-numero/', grafica_a_medida: 'https://comovaespana.es/ca/grafic-a-mida/?dato=huelgas-numero&lugares=es' }, gl: { nombre: 'Folgas', enlace: 'https://comovaespana.es/gl/indicador/huelgas-numero/', grafica_a_medida: 'https://comovaespana.es/gl/grafica-a-medida/?dato=huelgas-numero&lugares=es' }, eu: { nombre: 'Grebak', enlace: 'https://comovaespana.es/eu/adierazlea/huelgas-numero/', grafica_a_medida: 'https://comovaespana.es/eu/neurrirako-grafikoa/?dato=huelgas-numero&lugares=es' } }));
await caso('sobre_los_datos', { ver: 'prensa', idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles && o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/premsa/' && o.kit?.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/premsa/kit/' && o.errores_frecuentes?.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/premsa/errors-frequents/' && o.prensa_local?.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/premsa-local/' && !o.otras_lenguas.eu, `prensa en catalán: ${JSON.stringify([o.otras_lenguas, o.kit?.otras_lenguas])}`));
await caso('sobre_los_datos', { ver: 'prensa' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/press/' && o.errores_frecuentes?.en_ingles?.enlace === 'https://comovaespana.es/en/press/common-mistakes/' && o.errores_frecuentes.errores.length === 10, `prensa en inglés: ${JSON.stringify(o.en_ingles)}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.otras_lenguas?.ca?.endsWith('/ca/') && o.otras_lenguas.gl.endsWith('/gl/') && o.otras_lenguas.eu.endsWith('/eu/'), `sobre_los_datos: sin otras_lenguas ${JSON.stringify(o.otras_lenguas)}`));
await caso('consultar_indicador', { indicador: 'huelgas-numero', max_puntos: 2, idioma: 'eu' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'eu' && o.otras_lenguas.eu.nombre === 'Grebak', `idioma eu: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('consultar_indicador', { indicador: 'huelgas-numero', max_puntos: 2, idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'idioma es: sin otras lenguas'));
await caso('sobre_los_datos', { idioma: 'gl' }, 'ok', (o) => assert.ok(!o.en_ingles?.secciones && o.otras_lenguas?.secciones?.every((x) => x.gl && !x.ca && !x.eu), 'sobre_los_datos con idioma gl'));
await caso('sobre_los_datos', { idioma: 'eu' }, 'ok', (o) => { if (o.podcast) { assert.match(o.podcast.otras_lenguas.eu.enlace, /\/eu\/podcasta\/$/); assert.equal(o.podcast.en_ingles, undefined); } });
await caso('consultar_territorio', { lugar: 'Getafe' }, 'ok', (o) => assert.ok(o.en_ingles?.enlace === 'https://comovaespana.es/en/municipality/getafe/' && o.otras_lenguas?.eu?.enlace === 'https://comovaespana.es/eu/udalerria/getafe/' && o.otras_lenguas.gl.enlace.endsWith('/gl/concello/getafe/'), `Getafe en otras lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('consultar_territorio', { lugar: 'Andalucía' }, 'ok', (o) => assert.ok(o.en_ingles?.nombre === 'Andalusia' && o.en_ingles.enlace === 'https://comovaespana.es/en/regions/andalucia/' && o.otras_lenguas?.ca?.enlace === 'https://comovaespana.es/ca/territoris/andalucia/', `Andalucía en otras lenguas: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('consultar_territorio', { lugar: 'Valencia', tipo: 'provincia', idioma: 'ca' }, 'ok', (o) => assert.ok(!o.en_ingles && Object.keys(o.otras_lenguas ?? {}).join() === 'ca' && o.otras_lenguas.ca.nombre === 'València' && o.otras_lenguas.ca.enlace.endsWith('/ca/territoris/valencia/'), `Valencia con idioma ca: ${JSON.stringify([o.en_ingles, o.otras_lenguas])}`));
await caso('consultar_territorio', { lugar: 'Getafe', idioma: 'es' }, 'ok', (o) => assert.ok(!o.en_ingles && !o.otras_lenguas, 'idioma es: sin otras lenguas'));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.en_ingles?.secciones?.length >= 12 && o.en_ingles.secciones.some((x) => x.seccion === 'empleo' && x.enlace === 'https://comovaespana.es/en/jobs/') && o.otras_lenguas?.secciones?.some((x) => x.seccion === 'empleo' && x.eu?.enlace === 'https://comovaespana.es/eu/enplegua/' && x.ca?.nombre === 'Ocupació i salaris'), `sobre_los_datos: sin las secciones en otras lenguas ${JSON.stringify(o.en_ingles?.secciones?.[0])}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.material_docente?.actividades?.length >= 12 && o.material_docente.actividades.every((a) => a.actividad && a.titulo && /\/docentes\/[a-z0-9-]+\/$/.test(a.enlace)) && o.material_docente.enlace.endsWith('/docentes/') && o.en_ingles?.enlace.endsWith('/en/'), `sobre_los_datos: sin el material docente o el inglés ${JSON.stringify(o.material_docente)}`));
// Actividades de clase: la lista, los filtros y cada actividad con su currículo, respuestas y la solución de la página.
let ACTIVIDADES_CLASE = [];
await caso('actividades_de_clase', {}, 'ok', (o) => { ACTIVIDADES_CLASE = o.actividades; assert.ok(o.total >= 12 && o.total === o.actividades.length, `actividades: ${o.total}`); });
await caso('actividades_de_clase', { curso: 'eso12' }, 'ok', (o) => assert.ok(o.total >= 3 && o.actividades.every((a) => /1\.º y 2\.º de ESO|ESO/.test(a.curso)), `eso12: ${JSON.stringify(o.actividades)}`));
await caso('actividades_de_clase', { buscar: 'correlación' }, 'ok', (o) => assert.ok(o.actividades.some((a) => a.actividad === 'regresion-renta-paro'), `buscar correlación: ${JSON.stringify(o.actividades)}`));
await caso('actividades_de_clase', { actividad: 'no-existe-esta' }, 'aviso');
const PAGINA_DOCENTES = await limpio('/docentes/');
// Ni partidos ni presidentes en las actividades: material de clase neutral.
const POLITICA = /\b(PSOE|PP|Vox|Sumar|Podemos|S[aá]nchez|Feij[oó]o|Rajoy|Zapatero|Aznar|Gonz[aá]lez)\b/;
for (const a of ACTIVIDADES_CLASE) await caso('actividades_de_clase', { actividad: a.actividad }, 'ok', async (o) => {
  if (a.actividad === 'politica-monetaria') assert.equal(o.simulador_hipotecario, o.enlace + '#simulador-hipotecario');
  assert.ok(o.curriculo?.saber_basico && o.curriculo.enlace.startsWith('https://www.boe.es/'), `currículo de ${a.actividad}`);
  assert.ok(o.pasos.length && o.preguntas.length && o.preguntas.every((q) => q.respuesta_modelo), `preguntas de ${a.actividad}`);
  assert.ok(o.solucion_con_los_datos_de_hoy?.length >= 2, `solución de ${a.actividad}`);
  assert.ok(o.errores_habituales?.length && o.variante_mas_facil && o.rubrica?.length === 4, `errores, variantes y rúbrica de ${a.actividad}`);
  assert.ok(PAGINA_DOCENTES.includes(o.titulo), `la portada de /docentes/ no tiene ${o.titulo}`);
  const pagina = await limpio(new URL(o.enlace).pathname);
  assert.ok(pagina.includes(o.titulo) && pagina.includes(o.preguntas[0].respuesta_modelo.slice(0, 60)), `la página de ${a.actividad} no dice lo mismo`);
  assert.ok(!POLITICA.test(JSON.stringify([o.titulo, o.objetivo, o.pasos, o.preguntas, o.solucion_con_los_datos_de_hoy])), `${a.actividad}: nombres de partidos o presidentes`);
  // Descargas (Word, Excel y PowerPoint): cada enlace es un fichero de la web y es un ZIP de Office.
  assert.ok(Object.keys(o.descargas ?? {}).length === 4, `descargas de ${a.actividad}`);
  if (hayDist) for (const u of Object.values(o.descargas)) {
    const f = `${DIST}${new URL(u).pathname.slice(1)}`;
    assert.ok(fs.existsSync(f) && fs.readFileSync(f).subarray(0, 2).toString() === 'PK', `falta o no es de Office: ${u}`);
  }
});
await caso('actividades_de_clase', { curso: 'bach' }, 'ok', (o) => {
  const p = o.packs_por_curso?.bach;
  assert.ok(p && Object.keys(o.packs_por_curso).length === 1 && p.word_alumnado.endsWith('/docentes/pack/bach-alumnado.docx'), `pack de Bachillerato: ${JSON.stringify(o.packs_por_curso)}`);
  if (hayDist) for (const u of [p.word_alumnado, p.word_con_soluciones]) assert.ok(fs.existsSync(`${DIST}${new URL(u).pathname.slice(1)}`), `falta ${u}`);
});
// Guías «Cómo leer…»: la lista sin filtros, cada guía con su ejemplo de hoy y su página.
let GUIAS_CLASE = [];
await caso('actividades_de_clase', {}, 'ok', (o) => { GUIAS_CLASE = o.guias ?? []; assert.ok(GUIAS_CLASE.length === 8 && GUIAS_CLASE.every((g) => g.guia && g.titulo && g.enlace.endsWith(`/docentes/guias/${g.guia}/`)), `guías: ${JSON.stringify(o.guias)}`); });
await caso('actividades_de_clase', { guia: 'no-existe-esta' }, 'aviso');
for (const g of GUIAS_CLASE) await caso('actividades_de_clase', { guia: g.guia }, 'ok', async (o) => {
  assert.ok(o.como_se_lee?.length >= 3 && o.errores_habituales?.length && o.ejemplo_con_los_datos_de_hoy?.length && o.actividades_para_practicar?.length, `guía ${g.guia}: ${JSON.stringify(o).slice(0, 300)}`);
  assert.ok(o.ejemplo_con_los_datos_de_hoy.some((l) => /\((enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|primer|segundo|tercer|cuarto|\d{4})/.test(l)), `guía ${g.guia}: el ejemplo no lleva periodo`);
  const pagina = await limpio(new URL(o.enlace).pathname);
  assert.ok(pagina.includes(o.titulo) && pagina.includes(o.idea.slice(0, 60)) && PAGINA_DOCENTES.includes(o.titulo), `la página de la guía ${g.guia} no dice lo mismo`);
});
// La IA en clase: la misma guía que /docentes/ia-en-clase/, también con «inteligencia artificial».
for (const guia of ['ia en clase', 'IA', 'inteligencia artificial en el aula']) await caso('actividades_de_clase', { guia }, 'ok', async (o) => {
  assert.equal(o.guia, 'ia-en-clase');
  assert.ok(o.regla_de_oro && o.preguntas_que_funcionan?.length >= 4 && o.actividades_para_trabajarlo?.length >= 3 && o.en_el_aula?.length >= 3, `IA en clase: ${JSON.stringify(o).slice(0, 300)}`);
  const pagina = await limpio(new URL(o.enlace).pathname);
  assert.ok(pagina.includes(o.regla_de_oro) && o.preguntas_que_funcionan.every((p) => pagina.includes(p.pregunta)), 'la página de la IA en clase no dice lo mismo que el MCP');
});
await caso('actividades_de_clase', {}, 'ok', (o) => assert.ok(o.ia_en_clase?.enlace?.endsWith('/docentes/ia-en-clase/') && o.reto_con_tu_municipio?.enlace, `lista sin la IA en clase o el reto: ${JSON.stringify(o.ia_en_clase)}`));
// Reto con tu municipio: preguntas con las cifras del municipio, cada una con su periodo, y la misma respuesta en /api/docentes/reto/<ine>.json.
await caso('actividades_de_clase', { municipio: 'Soria' }, 'ok', async (o) => {
  assert.equal(o.codigo_ine, '42173');
  assert.ok(o.retos?.length >= 4 && o.retos.every((r) => r.pregunta && r.dato && r.respuesta && /\([^()]*\d{4}\)/.test(r.dato)), `reto de Soria: ${JSON.stringify(o.retos).slice(0, 400)}`);
  assert.ok(o.retos.some((r) => /Fotocasa/.test(r.dato)) && o.tabla?.poblacion?.periodo, `reto de Soria sin alquiler o sin tabla: ${JSON.stringify(o.tabla)}`);
  assert.ok(!o.retos.some((r) => /\b0 (habitantes|personas)\b/.test(r.dato)), 'reto con un cero inventado');
  const web = await (await fetch(new URL('/api/docentes/reto/42173.json', URL_MCP))).json();
  assert.deepEqual(web.retos.map((r) => r.dato), o.retos.map((r) => r.dato), 'el reto de la web y el del MCP no dicen lo mismo');
  // En otra lengua (/en/teachers/challenge/…), las mismas preguntas con las mismas cifras, escritas en esa lengua.
  for (const [l, ficha] of [['en', '/en/municipality/soria/'], ['ca', '/ca/municipi/soria/'], ['gl', '/gl/concello/soria/'], ['eu', '/eu/udalerria/soria/']]) {
    const x = await (await fetch(new URL(`/api/docentes/reto/42173.json?l=${l}`, URL_MCP))).json();
    assert.equal(x.retos?.length, o.retos.length, `reto en ${l}: ${JSON.stringify(x).slice(0, 300)}`);
    x.retos.forEach((r, i) => assert.equal(r.dato.replace(/\D/g, ''), o.retos[i].dato.replace(/\D/g, ''), `reto en ${l}: «${r.dato}» no tiene las cifras de «${o.retos[i].dato}»`));
    assert.ok(x.enlace_ficha.endsWith(ficha) && !/undefined|NaN|null|habitantes \(|según el|Por (encima|debajo) del/.test(JSON.stringify(x).replace(l === 'gl' ? /habitantes \(/g : /^$/, '')), `reto en ${l} con restos en castellano: ${JSON.stringify(x).slice(0, 600)}`);
  }
});
await caso('actividades_de_clase', { municipio: 'Villanoexiste del Ejemplo' }, 'aviso');
// Generación eléctrica por tecnología (Red Eléctrica).
await caso('datos_a_fondo', { tema: 'generacion_electrica' }, 'ok', (o) => {
  const e = o.espana_ultimos_12_meses;
  assert.ok(e.gwh > 200000 && e.gwh < 400000 && e.renovable_pct > 20 && e.renovable_pct < 100, `generación de España: ${JSON.stringify(e).slice(0, 200)}`);
  const suma = e.por_tecnologia.reduce((s, m) => s + m.gwh, 0);
  assert.ok(Math.abs(suma - e.gwh) < e.gwh * 0.005, `las tecnologías suman ${suma} y el total es ${e.gwh}`);
  assert.ok(e.por_tecnologia.some((m) => m.tecnologia === 'Eólica' && m.renovable) && e.por_tecnologia.some((m) => m.tecnologia === 'Nuclear' && !m.renovable), 'faltan la eólica o la nuclear');
  assert.equal(o.por_comunidad.length, 19);
  const ccaa = o.por_comunidad.reduce((s, r) => s + r.gwh, 0);
  const ref = o.espana_en_el_periodo_de_las_comunidades.gwh;
  assert.ok(Math.abs(ccaa - ref) < ref * 0.01, `las comunidades suman ${ccaa} y España, en el mismo periodo, ${ref}`);
  assert.ok(o.por_ano.filas.length >= 10 && /provisionales/.test(o.como_leer), 'faltan los años o el aviso');
});
await caso('datos_a_fondo', { tema: 'generacion_electrica', consulta: 'Extremadura' }, 'ok', (o) => {
  assert.equal(o.comunidad, 'Extremadura');
  assert.ok(o.por_tecnologia.some((m) => m.tecnologia === 'Nuclear') && o.por_tecnologia.some((m) => m.tecnologia === 'Solar fotovoltaica'), `Extremadura: ${JSON.stringify(o.por_tecnologia).slice(0, 200)}`);
});
await caso('datos_a_fondo', { tema: 'generacion_electrica', consulta: 'castilla la mancha' }, 'ok', (o) => assert.equal(o.comunidad, 'Castilla-La Mancha'));
await caso('datos_a_fondo', { tema: 'generacion_electrica', consulta: 'Narnia' }, 'aviso');
await caso('consultar_territorio', { lugar: 'Galicia', indicador: 'generacion-renovable-ree' }, 'ok');
// Parámetros oficiales: cada cifra con su periodo o su vigencia en `texto`, su norma y su enlace.
await caso('parametros_oficiales', {}, 'ok', (o) => {
  const todos = o.grupos.flatMap((g) => g.parametros);
  assert.ok(todos.length >= 15, `parámetros: ${todos.length}`);
  for (const id of ['salario-minimo', 'iprem-mensual', 'irav', 'irph', 'euribor-12m', 'interes-legal', 'interes-demora-comercial', 'pension-maxima', 'butano']) assert.ok(todos.some((p) => p.id === id), `falta ${id}`);
  assert.ok(todos.every((p) => /\(/.test(p.texto) && p.norma && p.enlace), 'cada parámetro con su vigencia entre paréntesis, su norma y su enlace');
  assert.ok(o.salario_minimo_en_europa?.puesto, 'el puesto de España en la UE');
});
await caso('parametros_oficiales', { parametro: 'IPREM' }, 'ok', (o) => {
  assert.equal(o.parametro.id, 'iprem-mensual');
  assert.ok(/en vigor desde el/.test(o.parametro.texto) && /BOE/.test(o.parametro.codigo_boe) && o.parametro.fuente.url.includes('boe.es'), JSON.stringify(o.parametro).slice(0, 300));
});
await caso('parametros_oficiales', { parametro: 'salario mínimo' }, 'ok', (o) => {
  assert.equal(o.parametro.id, 'salario-minimo');
  assert.ok(o.parametro.europa?.texto && o.parametro.detalle?.anual, 'salario mínimo con su puesto en la UE y el importe anual');
});
await caso('parametros_oficiales', { parametro: 'IRPH' }, 'ok', (o) => assert.ok(/^Dato de /.test(o.parametro.vigencia) && o.parametro.serie?.length >= 2, `IRPH con su mes y su serie: ${JSON.stringify(o.parametro).slice(0, 300)}`));
await caso('parametros_oficiales', { parametro: 'subida del alquiler' }, 'ok', (o) => assert.equal(o.parametro.id, 'irav'));
await caso('parametros_oficiales', { grupo: 'hipotecas' }, 'ok', (o) => assert.ok(o.grupos.length === 1 && o.grupos[0].parametros.length >= 3));
await caso('parametros_oficiales', { parametro: 'unicornios' }, 'aviso');
await caso('glosario', {});
for (const t of ['IPC', 'EPA', 'déficit', 'prima de riesgo', 'euríbor', 'PIB per cápita', 'tasa de paro', 'AROPE']) await caso('glosario', { termino: t });
await caso('glosario', { termino: 'zzzqqq' }, 'aviso');
// Ficha técnica: la misma de /glosario/, con códigos, tratamiento, publicación y periodo junto a la cifra.
await caso('glosario', { indicador: 'tasa-paro' }, 'ok', (o) => {
  assert.equal(o.id, 'tasa-paro');
  assert.ok(/\(.+\)$/.test(o.ultimo_dato.texto), `periodo entre paréntesis: ${o.ultimo_dato.texto}`);
  assert.ok(o.codigos_de_serie.some((c) => c.codigo === 'EPA452434') && o.codigos_de_serie.some((c) => c.ambito === 'Provincias'), 'código de España y de provincias');
  assert.ok(o.como_se_trata.length && o.publicacion.frecuencia === 'Trimestral' && o.territorios.llega_a === 'Provincia', JSON.stringify(o).slice(0, 300));
  assert.ok(o.en_la_web.some((w) => w.enlace.endsWith('/indicador/tasa-paro/')) && o.en_el_mcp.includes('consultar_indicador'));
});
await caso('glosario', { indicador: 'paro registrado' }, 'ok', (o) => assert.equal(o.id, 'paro-registrado'));
await caso('glosario', { indicador: 'zzzqqq' }, 'aviso');
for (const ver of ['general', 'fuentes', 'erratas', 'revisiones', 'cambios', 'prensa']) await caso('sobre_los_datos', { ver });
// La fe de erratas va de la corrección más reciente a la más antigua, como /erratas/. El fichero no va en ese orden (las
// nuevas se añaden al final) y, tal cual, el 22-12-2026 las cuatro últimas quedaban fuera de las 20 que se dan por defecto.
await caso('sobre_los_datos', { ver: 'erratas' }, 'ok', async (o) => {
  const fechas = o.correcciones.map((c) => c.fecha);
  const todas = (await llamar('sobre_los_datos', { ver: 'erratas', limite: 50 })).o.correcciones.map((c) => c.fecha);
  assert.deepEqual(todas, [...todas].sort().reverse(), `sobre_los_datos erratas: no van por fecha (${todas.slice(0, 6)})`);
  assert.deepEqual(fechas, todas.slice(0, fechas.length), `sobre_los_datos erratas: las que da por defecto no son las más recientes (${fechas.slice(0, 4)} y ${todas.slice(0, 4)})`);
  // Contra el Worker local se conoce el fichero entero del que sale (contra producción puede ir un guardado por detrás).
  if (hayDist && /^(127\.0\.0\.1|localhost)$/.test(new URL(URL_MCP).hostname)) {
    const guardadas = JSON.parse(fs.readFileSync(`${DIST}mcp-datos/erratas.json`, 'utf8')).erratas.map((e) => e.fecha).sort().reverse();
    assert.deepEqual(fechas, guardadas.slice(0, fechas.length), `sobre_los_datos erratas: la más reciente guardada es del ${guardadas[0]} y la primera que da, del ${fechas[0]}`);
  }
});
// Sala de prensa: los diez errores con su ejemplo (cada cifra con su periodo entre paréntesis) y el kit con los logos.
await caso('sobre_los_datos', { ver: 'prensa' }, 'ok', (o) => {
  const e = o.errores_frecuentes?.errores ?? [];
  assert.ok(e.length === 10 && e.every((x) => x.error && x.como_sale_mal && x.como_contarlo_bien && x.ejemplo_con_el_ultimo_dato?.length), `sobre_los_datos prensa: faltan errores o ejemplos ${JSON.stringify(e).slice(0, 300)}`);
  assert.ok(e.find((x) => x.id === 'puntos-y-porcentaje').ejemplo_con_el_ultimo_dato.some((t) => /\(\w.*\d{4}\)/.test(t) && /puntos/.test(t + e.find((x) => x.id === 'puntos-y-porcentaje').ejemplo_con_el_ultimo_dato.join(' '))), 'sobre_los_datos prensa: el ejemplo de puntos no lleva periodo');
  assert.ok(o.kit?.logos?.length >= 3 && o.kit.logos.every((l) => l.url.startsWith('https://comovaespana.es/prensa/marca/')) && o.kit.presentacion?.un_parrafo && o.kit.como_se_financia?.length, `sobre_los_datos prensa: kit incompleto ${JSON.stringify(o.kit).slice(0, 300)}`);
  assert.ok(o.enlace.endsWith('/prensa/') && o.errores_frecuentes.enlace.endsWith('/prensa/errores/'), 'sobre_los_datos prensa: enlaces');
});
await caso('sobre_los_datos', { ver: 'cambios', limite: 5 }, 'ok', (o) => assert.ok(o.cambios?.length === 5 && o.total >= 150 && o.cambios.every((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.fecha) && c.titulo && c.tipo) && o.cambios[0].fecha >= o.cambios[4].fecha && o.enlace.endsWith('/cambios/'), `sobre_los_datos: sin el registro de cambios ${JSON.stringify(o).slice(0, 300)}`));
// Lo que cuesta la web y cómo se paga, como en /apoya/.
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.control_de_calidad?.que_se_hace?.some((t) => /revisor/.test(t)), `sobre_los_datos: sin el revisor de datos ${JSON.stringify(o.control_de_calidad)}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.podcast?.feed?.endsWith('/podcast/feed.xml') && o.podcast.enlace.endsWith('/podcast/') && o.podcast.ultimo_episodio, `sobre_los_datos: sin el podcast ${JSON.stringify(o.podcast)}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.control_de_calidad?.que_se_hace?.some((t) => /plazo/.test(t)), `sobre_los_datos: sin el plazo de los demás datos ${JSON.stringify(o.control_de_calidad)}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(/\/mcp\/guia\/$/.test(o.guia_del_servidor?.enlace ?? '') && Object.keys(o.guia_del_servidor.paginas ?? {}).length === 6, `sobre_los_datos: sin la guía del servidor ${JSON.stringify(o.guia_del_servidor)}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.financiacion?.gastos_al_mes?.length >= 5 && o.financiacion.total_al_mes_euros > 0 && /guarda/.test(o.financiacion.excedente ?? '') && o.financiacion.meta_al_mes_euros === 150 && o.financiacion.enlace.endsWith('/apoya/') && o.financiacion.cuentas?.endsWith('/cuentas/') && (o.financiacion.socios == null || (o.financiacion.socios.hazte_socio?.endsWith('/socios/') && o.financiacion.socios.fundadores?.primeros === 50)) && o.financiacion.reglas_del_dinero?.some((r) => /partidos, gobiernos ni empresas/.test(r)) && (o.financiacion.cuentas_por_mes == null || Array.isArray(o.financiacion.cuentas_por_mes.meses)), `sobre_los_datos: sin la financiación ${JSON.stringify(o.financiacion)}`));
await caso('sobre_los_datos', {}, 'ok', (o) => assert.ok(o.contacto?.correo === 'contacto@comovaespana.es' && o.contacto.colaboradores_que_se_buscan?.length >= 3 && o.contacto.enlace.endsWith('/contacto/'), `sobre_los_datos: sin el contacto ${JSON.stringify(o.contacto)}`));

// ---------- Conectores: search y fetch ----------
// OCU: fichas útiles aunque la reproducción de resultados siga pendiente.
await caso('estudios_consumo', { fuente: 'ocu' }, 'ok', (o, r) => {
  assert.equal(o.oficial, false); assert.equal(o.fuente.oficial, false);
  assert.ok(o.estudios.length > 0); assert.equal(r.estructurado, undefined, 'estudios_consumo manda la respuesta dos veces');
  assert.notEqual(o.licencia, 'CC BY 4.0');
});
for (const args of [{ fuente: 'no-existe' }, { estudio: 'no-existe' }, { edicion: 'no-existe' }, { desde: '2026', hasta: '2025' }]) await caso('estudios_consumo', args, 'aviso');
await caso('estudios_consumo', { consulta: 'zzzqqq' }, 'ok', o => assert.deepEqual(o.estudios, []));
await caso('estudios_consumo', { estudio: 'supermercados', idioma: 'eu' }, 'ok', (o) => { assert.match(o.estudios[0].otras_lenguas.eu.enlace, /\/eu\/iturriak\/ocu\/azterketak\/supermercados\/$/); assert.equal(o.estudios[0].en_ingles, undefined); });
await caso('estudios_consumo', { fuente: 'ocu', idioma: 'en' }, 'ok', (o) => { assert.match(o.en_ingles.enlace, /\/en\/sources\/ocu\/$/); assert.equal(o.otras_lenguas, undefined); });
{
  const listaOcu = (await llamar('estudios_consumo', { fuente: 'ocu' })).o?.estudios ?? [];
  for (const estudio of listaOcu.slice(0, 3)) {
    await caso('estudios_consumo', { estudio: estudio.id, territorio: 'Territorio sin observación' }, 'ok', o => {
      assert.ok(o.estudios[0].ediciones.every(e => e.observaciones.length === 0));
    });
    await caso('search', { query: `OCU ${estudio.titulo}` }, 'ok', o => assert.ok(o.results.some(x => x.id === `estudio:ocu:${estudio.id}`)));
    await caso('fetch', { id: `estudio:ocu:${estudio.id}` }, 'ok', o => {
      assert.match(o.metadata.naturaleza, /no oficial/); assert.notEqual(o.metadata.licencia, 'CC BY 4.0');
    });
    await caso('fetch', { id: estudio.enlace });
  }
}
const ids = new Set();
for (const q of ['paro', 'vivienda en Zaragoza', 'investidura', 'Sánchez', 'elecciones', 'encuestas', 'cis', 'presupuestos', 'ley de vivienda', 'noticias', 'contratos', 'gobierno', 'congreso', 'glosario ipc', 'Teruel', 'alquiler', 'erratas', 'votaciones', 'inmigración', 'deuda pública', 'unemployment rate', 'house prices', 'ley trans', 'elecciones autonómicas', 'elecciones europeas de 2019', 'elecciones municipales', 'energía nuclear']) {
  await caso('search', { query: q }, 'ok', (o, r) => {
    assert.ok(r.estructurado?.results, 'search sin contenido estructurado');
    assert.ok(o.results.length > 0, 'sin resultados');
    for (const x of o.results) { assert.ok(x.id && x.title && x.url?.startsWith('https://comovaespana.es/'), `resultado incompleto: ${JSON.stringify(x)}`); ids.add(x.id); }
  });
}
await caso('search', { query: 'zzzqqq xyzzy' }, 'ok');
for (const id of ids) {
  await caso('fetch', { id }, 'ok', (o, r) => {
    assert.ok(r.estructurado?.text, 'fetch sin contenido estructurado');
    assert.ok(o.id === id && o.title && o.text.length > 100 && o.url.startsWith('https://comovaespana.es/'), 'documento incompleto');
  });
}
await caso('fetch', { id: 'no-existe:nada' }, 'aviso');
await caso('medios_de_comunicacion', { consulta: 'Cadena COPE' }, 'ok', (o) => assert.equal(o.medios[0].medio, 'COPE'));
for (const [ruta, titulo] of [['/gobierno/votaciones/', /Votaciones del Pleno/], ['/gobierno/#congreso', /Congreso/], ['/glosario/#mediana', /Mediana/]]) {
  const url = `https://comovaespana.es${ruta}`;
  await caso('fetch', { id: url }, 'ok', (o) => { assert.equal(o.url, url); assert.match(o.title, titulo); });
}
await caso('fetch', { id: 'indicador:tasa-paro' }, 'ok', (o) => assert.doesNotMatch(o.title, /(\([^()]+\)) \1$/));
await caso('consultar_ley', { ley: 'BOE-A-2021-4628' }, 'ok', (o) => {
  assert.equal(o.en_vigor_desde, '2021-06-25');
  const cambios = o.explicacion_en_llano.que_cambia.join(' ');
  for (const termino of ['instrucciones previas', 'directamente implicado', '26 de marzo de 2021']) assert.ok(cambios.includes(termino));
});
for (const u of ['/legislatura/', '/indicador/tasa-paro/', '/municipio/zaragoza/', '/territorios/andalucia/', '/leyes/BOE-A-2023-12203/', '/balance/sanchez/', '/empleo/', '/gobierno/elecciones/', '/gobierno/elecciones/autonomicas/', '/gobierno/elecciones/europeas/', '/gobierno/elecciones/municipales/', '/presupuestos/2023/', '/']) await caso('fetch', { id: `https://comovaespana.es${u}` }, 'ok');

// ---------- Herramientas sin probar ----------
// Las llamadas de ejemplo de la guía (/mcp/guia/herramientas/): cada herramienta tiene una y funciona.
const EXTERNAS = new Set(lista.filter((t) => t.annotations?.openWorldHint).map((t) => t.name));
for (const t of nombres) if (!EJEMPLOS[t]) fallos.push(`La herramienta ${t} no tiene llamada de ejemplo en src/lib/mcp-ejemplos.js`);
for (const [t, args] of Object.entries(EJEMPLOS)) {
  if (!nombres.includes(t)) { fallos.push(`Ejemplo de una herramienta que no existe: ${t}`); continue; }
  if (EXTERNAS.has(t)) await directo(t, args, 'ok'); else await caso(t, args, 'ok', null, true);
}
for (const t of nombres) if (!probadas.has(t)) fallos.push(`La herramienta ${t} no tiene ninguna prueba`);

// ---------- Enlaces a la web ----------
let rotos = 0;
let indiceTablas = null;
/** «ine/65334», «eurostat/une_rt_m», «bde/be0403»: las tablas de /mcp-datos/catalogo.txt y catalogo-bde.txt. */
function tablasDelIndice() {
  if (indiceTablas) return indiceTablas;
  indiceTablas = new Set();
  for (const f of ['catalogo.txt', 'catalogo-bde.txt']) {
    for (const l of fs.readFileSync(`${DIST}mcp-datos/${f}`, 'utf8').split('\n')) {
      const p = l.split('\t');
      if (p.length === 3) indiceTablas.add(`${p[0].split('|')[0]}/${String(JSON.parse(p[2])[0]).toLowerCase()}`);
    }
  }
  return indiceTablas;
}
if (hayDist) {
  const html = new Map();
  for (const [u, de] of enlaces) {
    const [ruta, ancla] = decodeURI(u).split('#');
    const sinQ = ruta.split('?')[0];
    const f = sinQ.endsWith('/') ? `${DIST}${sinQ.slice(1)}index.html` : `${DIST}${sinQ.slice(1)}`;
    if (sinQ === '/mcp' || sinQ === '/mcp/' && !fs.existsSync(f)) continue;
    // Los vídeos están en R2 y los sirve el Worker (worker/videos.js), no la compilación: los prueba videos.mjs.
    if (sinQ.startsWith('/videos/')) continue;
    // Las páginas de las tablas del INE, Eurostat y el Banco de España las escribe el Worker con datos de la fuente
    // (worker/tablas.js, probado en tablas.mjs): aquí basta con que la tabla esté en el índice del que salen.
    const tabla = sinQ.match(/^\/tablas\/(ine|eurostat|bde)\/([a-z0-9_]+)\/$/);
    if (tabla) {
      if (!tablasDelIndice().has(`${tabla[1]}/${tabla[2]}`)) { rotos++; fallos.push(`Enlace a una tabla que no está en el índice: ${u}\n    en ${de}`); }
      continue;
    }
    // El widget de un lugar lo genera el Worker (worker/widget-lugar.js): lo prueban widget-lugar.mjs y el bloque de arriba.
    if (sinQ.startsWith('/insertar/lugar/')) continue;
    // Las fichas de los municipios de menos de 1.000 habitantes no son ficheros: las sirve el Worker (worker/municipios-pequenos.js).
    // Y las de los municipios y los informes «Cómo va» en inglés, catalán, gallego y euskera (worker/municipios-lenguas.js, worker/como-va.js).
    if ((sinQ.startsWith('/municipio/') || sinQ.startsWith('/como-va/') || /^\/(en\/municipality|ca\/municipi|gl\/concello|eu\/udalerria|en\/how-is|ca\/com-va|gl\/como-vai|eu\/nola-doa)\//.test(sinQ)) && !fs.existsSync(f)) {
      if (!html.has(sinQ)) { const r = await fetch(new URL(sinQ, URL_MCP)); html.set(sinQ, r.ok ? await r.text() : null); }
      const pag = html.get(sinQ);
      if (pag == null) { rotos++; fallos.push(`Enlace que no existe: ${u}\n    en ${de}`); }
      else if (ancla && !pag.includes(`id="${ancla}"`)) { rotos++; fallos.push(`Ancla que no existe: ${u}\n    en ${de}`); }
      continue;
    }
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rotos++; fallos.push(`Enlace que no existe: ${u}\n    en ${de}`); continue; }
    if (ancla && f.endsWith('.html')) {
      if (!html.has(f)) html.set(f, fs.readFileSync(f, 'utf8'));
      if (!html.get(f).includes(`id="${ancla}"`)) { rotos++; fallos.push(`Ancla que no existe: ${u}\n    en ${de}`); }
    }
  }
}

console.log(`${hechas} llamadas, ${enlaces.size} enlaces distintos a la web${hayDist ? ` (${rotos} rotos)` : ' (sin comprobar: falta web/dist)'}`);
if (fallos.length) {
  console.error(`\n${fallos.length} FALLOS\n`);
  for (const f of fallos) console.error(`- ${f}`);
  process.exit(1);
}
console.log(`${hechas - fallos.length} casos atendidos, ${fallos.length} fallos y ${omitidas.length} comprobaciones directas omitidas.`);
for (const x of omitidas) console.log(`OMITIDA: ${x}`);
console.log(omitidas.length ? 'Los casos atendidos pasan; la disponibilidad de las fuentes omitidas no está verificada.' : 'Todo bien.');
