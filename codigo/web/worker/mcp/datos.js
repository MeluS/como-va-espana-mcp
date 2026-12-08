// Lectura de los ficheros de la web desde el servidor MCP. Todo sale de los ficheros estáticos ya publicados
// (/datos/, /mcp-datos/, /preguntas/). Las únicas consultas a una fuente externa son las directas de directo.js.

// Los ficheros ya leídos se guardan mientras viva el proceso: cada publicación de la web arranca procesos nuevos,
// así que nunca quedan datos viejos. Se guarda el resultado, no la petición en curso (una promesa no se puede
// compartir entre dos visitas en Workers).
import { CacheBytes, leerAcotado } from './limites.js';
// Un presupuesto compartido para JSON y listas; cuatro bytes por byte de JSON aproximan objetos y claves.
const cache = new CacheBytes(16 * 1024 * 1024);
const MAX_ARCHIVO = 8 * 1024 * 1024;

/** Un fichero JSON de la web, o null si no existe. */
export async function cargar(ctx, ruta) {
  const guardado = cache.get(ruta);
  if (guardado !== undefined) return guardado;
  const r = await ctx.env.ASSETS.fetch(new Request(new URL(ruta, ctx.origen)));
  if (r.status !== 200 || !(r.headers.get('content-type') ?? '').includes('json')) { await r.body?.cancel(); return null; }
  const b = await leerAcotado(r, MAX_ARCHIVO);
  const v = JSON.parse(new TextDecoder().decode(b));
  cache.set(ruta, v, b.byteLength * 4);
  return v;
}

/** Un fichero de texto, o null. No se guarda. */
export async function cargarTexto(ctx, ruta, tipo = 'text/plain') {
  const r = await ctx.env.ASSETS.fetch(new Request(new URL(ruta, ctx.origen)));
  if (r.status !== 200 || !(r.headers.get('content-type') ?? '').includes(tipo)) { await r.body?.cancel(); return null; }
  return new TextDecoder().decode(await leerAcotado(r, MAX_ARCHIVO));
}

/** Una lista en líneas (votaciones, leyes, encuestas, titulares...), ya partida. Se guarda dentro del presupuesto compartido de memoria. */
export async function cargarLineas(ctx, ruta) {
  const guardado = cache.get(ruta);
  if (guardado !== undefined) return guardado;
  const t = await cargarTexto(ctx, ruta);
  if (t === null) return null;
  const L = t ? t.split('\n') : [];
  cache.set(ruta, L, t.length * 2 + L.length * 32);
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
  indice = { actualizado: raw.updated_at, calidad: raw.calidad ?? null, secciones: new Map(raw.sections), lista: raw.ind, porId, ask: { ind: ask, ccaa: [], prov: [], muni: [], pais: [], pres: [] } };
  return indice;
}
