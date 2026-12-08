// La encuesta de lectores de los balances de mandato (/balance/<presidente>/): un contador por opción.
//
//   POST /api/encuesta/<presidente>   cuerpo {"opcion": "buena"}: suma un voto y devuelve el resultado
//   GET  /api/encuesta/<presidente>   el resultado: {"total": 12, "counts": {"buena": 3, …}}
//
// Un voto por navegador: la página recuerda en el propio navegador (localStorage) que ya se ha votado.
// Para que borrar ese recuerdo no sirva para votar sin límite, aquí se cuenta cuántos votos llegan al día
// desde cada conexión. No se guarda la dirección IP: se guarda su huella SHA-256 calculada con una clave
// secreta y la fecha, que cambia cada día y se borra a los dos días. Con la huella no se puede saber
// quién votó ni qué votó: los votos van a un contador aparte, sin relación con ella.

const OPCIONES = ['muy-buena', 'buena', 'regular', 'mala', 'muy-mala', 'ns'];
const ID = /^[a-z]{3,20}(-[a-z]{3,20})?$/;
const ROBOT = /bot|crawl|spider|slurp|preview|monitor|headless|lighthouse/i;
const MAX_AL_DIA = 10; // por conexión y encuesta: en una casa, una oficina o una red móvil hay varias personas detrás de la misma dirección

const json = (obj, status = 200, cache = 'no-store') =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache } });

let lista = false;
export async function tablas(env) {
  if (lista) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS encuesta_votos (encuesta TEXT NOT NULL, opcion TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (encuesta, opcion))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS encuesta_control (dia TEXT NOT NULL, encuesta TEXT NOT NULL, huella TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, encuesta, huella))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (clave TEXT PRIMARY KEY, valor TEXT)'),
  ]);
  lista = true;
}

let sal = null;
async function clave(env) {
  if (sal) return sal;
  const nueva = [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const [, fila] = await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO meta (clave, valor) VALUES ('encuesta:sal', ?1)").bind(nueva),
    env.DB.prepare("SELECT valor FROM meta WHERE clave = 'encuesta:sal'"),
  ]);
  sal = fila.results[0].valor;
  return sal;
}

export async function huella(env, request, encuesta, dia) {
  const ip = request.headers.get('cf-connecting-ip') ?? 'sin-direccion';
  const datos = new TextEncoder().encode(`${await clave(env)}|${dia}|${encuesta}|${ip}`);
  const hash = await crypto.subtle.digest('SHA-256', datos);
  return [...new Uint8Array(hash)].slice(0, 16).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Solo hay encuesta en el balance del mandato entero de un presidente que tenga página en la web.
async function existe(env, request, id) {
  if (!ID.test(id) || id.includes('desde')) return false;
  const r = await env.ASSETS.fetch(new Request(new URL(`/balance/${id}/`, request.url)));
  await r.body?.cancel();
  return r.status === 200;
}

async function resultado(env, id) {
  const { results } = await env.DB.prepare('SELECT opcion, n FROM encuesta_votos WHERE encuesta = ?1').bind(id).all();
  const counts = Object.fromEntries(OPCIONES.map((o) => [o, 0]));
  for (const r of results) if (r.opcion in counts) counts[r.opcion] = r.n;
  return { total: Object.values(counts).reduce((a, b) => a + b, 0), counts };
}

function deLaWeb(request) {
  const origen = request.headers.get('origin');
  return !origen || origen === new URL(request.url).origin;
}

/** Cuenta una petición más de esta conexión para `nombre` y dice si sigue dentro del máximo diario. Lo usan el boletín y los avisos de error. */
export async function dentroDelLimite(env, request, nombre, max) {
  await tablas(env);
  const dia = new Date().toISOString().slice(0, 10);
  const caduca = new Date(Date.now() - 2 * 86400e3).toISOString().slice(0, 10);
  const h = await huella(env, request, nombre, dia);
  const [control] = await env.DB.batch([
    env.DB.prepare('INSERT INTO encuesta_control (dia, encuesta, huella, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT(dia, encuesta, huella) DO UPDATE SET n = n + 1 RETURNING n').bind(dia, nombre, h),
    env.DB.prepare('DELETE FROM encuesta_control WHERE dia < ?1').bind(caduca),
  ]);
  return (control.results[0]?.n ?? 1) <= max;
}

export async function rutasEncuesta(request, env, url) {
  const id = url.pathname.slice('/api/encuesta/'.length).replace(/\/$/, '');
  if (request.method !== 'GET' && request.method !== 'POST') return json({ ok: false }, 405);
  if (!(await existe(env, request, id))) return json({ ok: false }, 404);
  await tablas(env);
  if (request.method === 'GET') return json(await resultado(env, id), 200, 'public, max-age=30');

  if (!deLaWeb(request) || ROBOT.test(request.headers.get('user-agent') ?? '')) return json({ ok: false, error: 'El voto tiene que salir de la propia página.' }, 400);
  let opcion = '';
  try { opcion = String((await request.json())?.opcion ?? ''); } catch { /* cuerpo vacío o mal formado */ }
  if (!OPCIONES.includes(opcion)) return json({ ok: false, error: 'Esa opción no existe.' }, 400);

  const dia = new Date().toISOString().slice(0, 10);
  const caduca = new Date(Date.now() - 2 * 86400e3).toISOString().slice(0, 10);
  const h = await huella(env, request, id, dia);
  const [control] = await env.DB.batch([
    env.DB.prepare('INSERT INTO encuesta_control (dia, encuesta, huella, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT(dia, encuesta, huella) DO UPDATE SET n = n + 1 RETURNING n').bind(dia, id, h),
    env.DB.prepare('DELETE FROM encuesta_control WHERE dia < ?1').bind(caduca),
  ]);
  if ((control.results[0]?.n ?? 1) > MAX_AL_DIA) return json({ ok: false, error: 'Desde esta conexión ya se ha votado varias veces hoy. Prueba mañana.' }, 429);
  await env.DB.prepare('INSERT INTO encuesta_votos (encuesta, opcion, n) VALUES (?1, ?2, 1) ON CONFLICT(encuesta, opcion) DO UPDATE SET n = n + 1').bind(id, opcion).run();
  return json({ ok: true, ...(await resultado(env, id)) });
}
