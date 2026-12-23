// Los terremotos de los últimos 30 días, leídos del catálogo del IGN en el momento (GET /api/terremotos). Los usan la página
// /terremotos/, que al compilarse lleva los de la noche, y el MCP (`datos_a_fondo`, tema `terremotos`). El IGN completa su
// catálogo en menos de una hora; aquí la respuesta se guarda cinco minutos, y un fallo, uno, para no insistirle.
import { DIAS, IGN_DESCARGA, MAGNITUD, formularioUltimos, leerCsv } from '../src/lib/terremotos-ign.ts';

const CLAVE = 'https://cache.terremotos.invalid/ultimos.json';
const UA = 'Mozilla/5.0 (compatible; comovaespana.es; +https://comovaespana.es)';
const MAX = 2_000_000;

async function deCache() {
  try { return await (await globalThis.caches?.default?.match(CLAVE))?.json() ?? null; } catch { return null; }
}
async function aCache(d, segundos) {
  try {
    await globalThis.caches?.default?.put(CLAVE, new Response(JSON.stringify(d), { headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${segundos}` } }));
  } catch { /* sin copia: la próxima vez se vuelve a pedir */ }
}

/** { leido, dias, magnitud_minima, lista } o null si el IGN no contesta o contesta algo que no es su catálogo. */
export async function ultimosTerremotos({ ahora = new Date(), pedir = fetch, plazo = 12_000 } = {}) {
  const guardado = await deCache();
  if (guardado) return guardado.lista ? guardado : null;
  try {
    const { body, tipo } = formularioUltimos(ahora);
    const r = await pedir(IGN_DESCARGA, { method: 'POST', body, headers: { 'user-agent': UA, 'content-type': tipo }, signal: AbortSignal.timeout(plazo) });
    if (!r.ok) throw new Error(`el IGN contesta ${r.status}`);
    const texto = await r.text();
    if (texto.length > MAX) throw new Error('respuesta del IGN demasiado grande');
    const lista = leerCsv(texto);
    // Ningún terremoto de magnitud 2 en 30 días no ha pasado nunca: es un fallo de su consulta.
    if (!lista.length) throw new Error('el IGN no ha dado ningún terremoto');
    const d = { leido: `${ahora.toISOString().slice(0, 19)}Z`, dias: DIAS, magnitud_minima: MAGNITUD, lista };
    await aCache(d, 300);
    return d;
  } catch (e) {
    console.error('terremotos', e?.message);
    await aCache({ fallo: true }, 60);
    return null;
  }
}

export async function rutaTerremotos() {
  const d = await ultimosTerremotos();
  return new Response(JSON.stringify(d ?? { ok: false }), {
    status: d ? 200 : 503,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': d ? 'public, max-age=120' : 'no-store' },
  });
}
