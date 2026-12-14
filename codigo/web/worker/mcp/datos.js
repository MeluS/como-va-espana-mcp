// Lectura de los ficheros de la web desde el servidor MCP. Todo sale de los ficheros estáticos ya publicados
// (/datos/, /mcp-datos/, /preguntas/). Las únicas consultas a una fuente externa son las directas de directo.js.

// Los ficheros ya leídos se guardan mientras viva el proceso: cada publicación de la web arranca procesos nuevos,
// así que nunca quedan datos viejos. Se guarda el resultado, no la petición en curso (una promesa no se puede
// compartir entre dos visitas en Workers).
import { CacheBytes, leerAcotado } from './limites.js';
import { MCP_NOTICIAS, noticiasMcp } from '../noticias.js';
// Un presupuesto compartido para JSON y listas; cuatro bytes por byte de JSON aproximan objetos y claves.
const cache = new CacheBytes(16 * 1024 * 1024);
const MAX_ARCHIVO = 8 * 1024 * 1024;

/** Un fichero JSON de la web, o null si no existe. */
export async function cargar(ctx, ruta) {
  const viva = await noticiasVivas(ctx, ruta);
  const clave = viva ? `${ruta}@${viva.version}` : ruta;
  const guardado = cache.get(clave);
  if (guardado !== undefined) return guardado;
  if (viva) {
    const v = JSON.parse(viva.texto);
    cache.set(clave, v, viva.texto.length * 4);
    return v;
  }
  const r = await ctx.env.ASSETS.fetch(new Request(new URL(ruta, ctx.origen)));
  if (r.status !== 200 || !(r.headers.get('content-type') ?? '').includes('json')) { await r.body?.cancel(); return null; }
  const b = await leerAcotado(r, MAX_ARCHIVO);
  const v = JSON.parse(new TextDecoder().decode(b));
  cache.set(ruta, v, b.byteLength * 4);
  return v;
}

/** Un fichero de texto, o null. No se guarda. */
export async function cargarTexto(ctx, ruta, tipo = 'text/plain') {
  const viva = await noticiasVivas(ctx, ruta);
  if (viva) return viva.texto;
  const r = await ctx.env.ASSETS.fetch(new Request(new URL(ruta, ctx.origen)));
  if (r.status !== 200 || !(r.headers.get('content-type') ?? '').includes(tipo)) { await r.body?.cancel(); return null; }
  // El índice nacional y municipal de contratos ya supera 8 MiB. Solo este recurso estático
  // propio admite hasta 12 MiB. Se mantiene la lectura acotada incluso sin Content-Length.
  const limite = ruta === '/mcp-datos/contratos-mayores.txt' ? 12 * 1024 * 1024 : MAX_ARCHIVO;
  return new TextDecoder().decode(await leerAcotado(r, limite));
}

// Las noticias se ponen al día cada hora sin recompilar la web (worker/noticias.js): sus tres ficheros se leen de R2
// si allí hay unos al menos tan nuevos como los compilados, igual que las páginas de /noticias/ y la portada.
let alCompilado;
async function noticiasVivas(ctx, ruta) {
  if (!MCP_NOTICIAS.has(ruta) || !ctx.env?.VIDEOS) return null;
  if (alCompilado === undefined) {
    try {
      const r = await ctx.env.ASSETS.fetch(new Request(new URL('/mcp-datos/noticias.json', ctx.origen)));
      alCompilado = r.status === 200 ? (await r.json())?.updated_at ?? '' : '';
    } catch { alCompilado = ''; }
  }
  return noticiasMcp(ctx.env, ruta, alCompilado);
}

/** Una lista en líneas (votaciones, leyes, encuestas, titulares...), ya partida. Se guarda dentro del presupuesto compartido de memoria. */
export async function cargarLineas(ctx, ruta) {
  const viva = await noticiasVivas(ctx, ruta);
  const clave = viva ? `${ruta}@${viva.version}` : ruta;
  const guardado = cache.get(clave);
  if (guardado !== undefined) return guardado;
  const t = viva ? viva.texto : await cargarTexto(ctx, ruta);
  if (t === null) return null;
  const L = t ? t.split('\n') : [];
  cache.set(clave, L, t.length * 2 + L.length * 32);
  return L;
}

let indice = null;
/** El índice de indicadores, con lo que se deriva de él calculado una sola vez. */
export async function cargarIndice(ctx) {
  if (indice) return indice;
  const raw = await cargar(ctx, '/mcp-datos/indice.json');
  if (!raw) throw new Error('No se ha podido leer el índice de indicadores.');
  const porId = new Map();
  const ask = {};
  for (const x of raw.ind) {
    // La misma forma que usan las páginas de la web para dar formato a un dato.
    x.ind = { id: x.id, name: x.n, unit: x.u, decimals: x.d, frequency: x.f, edicion_cohorte: x.edicion_cohorte, moment: x.m === 2 ? 'curso' : x.m ? 'inicio' : undefined, source: x.src, source_url: x.su ?? undefined, better: x.b, delta: x.dl ?? undefined, licencia_propia: x.lp ?? undefined };
    porId.set(x.id, x);
    ask[x.id] = [x.n, x.u, x.d, x.lv & 7, x.k, x.dl ?? (x.u.startsWith('%') ? 'pp' : 'pct'), x.src, x.b];
  }
  indice = { sha256_json: raw.sha256_json, version_catalogo: raw.version_catalogo, actualizado: raw.updated_at, calidad: raw.calidad ?? null, secciones: new Map(raw.sections), lista: raw.ind, porId, ask: { ind: ask, ccaa: [], prov: [], muni: [], pais: [], pres: [] } };
  return indice;
}
