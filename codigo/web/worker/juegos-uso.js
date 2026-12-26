// Cuánta gente juega a los juegos de /juegos/ y cómo le va (pedido el 18-12-2026 para el panel).
// Un contador por día, juego, lengua, evento y valor. No se guarda la dirección IP, ni la sesión, ni la cuenta, ni
// ningún identificador del aparato: lo que cuenta «una persona» lo decide el propio navegador (la primera partida del
// día en ese aparato manda «jugador»). Se borra a los 400 días.
//   abre      se abre un juego de hoy que aún no se ha terminado (una vez por aparato, día y juego)
//   fin       se termina el juego de hoy; valor = puntos (0 a 100)
//   practica  se termina una partida de práctica de un día anterior; valor = puntos
//   jugador   primera partida del día en ese aparato; valor = días de racha (30 = 30 o más)
//   nuevo     primera partida de siempre en ese aparato
//   libre     se termina una partida de un juego libre («Juega cuanto quieras»); valor = aciertos (0 a 100)
//   reto      se abre un enlace de reto de un juego libre
// «Cómo ha jugado España hoy» (GET /api/juegos/hoy): la media y el reparto de puntos de las partidas de hoy de cada juego
// diario, solo de los juegos con MINIMO_HOY partidas o más ese día. Son los mismos recuentos, sin nada de quien juega.
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const DIA = 86400_000;
export const CONSERVA_DIAS = 400;
export const JUEGOS_USO = ['mas-o-menos', 'ordena', 'provincia', 'grafica', 'afina', 'ano'];
/** Los juegos libres: solo admiten «libre» y «reto», y los diarios no los admiten. */
export const LIBRES_USO = ['cadena', 'contrarreloj', 'mapa'];
const EVENTOS_LIBRES = ['libre', 'reto'];
export const LENGUAS_USO = ['es', 'en', 'ca', 'gl', 'eu'];
export const EVENTOS_USO = ['abre', 'fin', 'practica', 'jugador', 'nuevo'];
const CON_PUNTOS = new Set(['fin', 'practica', 'libre']);
const RACHA_MAX = 30;
// Tope de apuntes al día, para que nadie llene la tabla a base de peticiones.
const TOPE_DIA = 200_000;
const ROBOT = /bot|crawl|spider|slurp|preview|monitor|headless|lighthouse/i;
const listas = new WeakSet();
/** Partidas terminadas de un juego en el día a partir de las cuales se enseña «Cómo ha jugado España hoy». */
export const MINIMO_HOY = 30;
const FECHA_ES = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' });
/** El día de España (AAAA-MM-DD) de un instante: los juegos cambian a medianoche de la península, no a la de UTC. */
export const diaEspana = (t = Date.now()) => FECHA_ES.format(new Date(t));

async function tabla(env) {
  if (listas.has(env.DB)) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS juegos_uso (dia TEXT NOT NULL, juego TEXT NOT NULL, lengua TEXT NOT NULL, evento TEXT NOT NULL, valor INTEGER NOT NULL DEFAULT 0, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, juego, lengua, evento, valor))').run();
  listas.add(env.DB);
}

/** El valor que se guarda, o null si no vale: puntos de 0 a 100, racha de 1 a 30 y 0 para lo demás. */
function valorDe(evento, valor) {
  const v = Number(valor);
  if (CON_PUNTOS.has(evento)) return Number.isInteger(v) && v >= 0 && v <= 100 ? v : null;
  if (evento === 'jugador') return Number.isInteger(v) && v >= 1 ? Math.min(v, RACHA_MAX) : null;
  return 0;
}

/** Suma un evento. Devuelve si se ha contado; nunca lanza. */
export async function apuntarJuego(env, { juego, lengua = 'es', evento, valor = 0 } = {}, t = Date.now()) {
  const vale = JUEGOS_USO.includes(juego) ? EVENTOS_USO.includes(evento) : LIBRES_USO.includes(juego) && EVENTOS_LIBRES.includes(evento);
  if (!env?.DB || !vale || !LENGUAS_USO.includes(lengua)) return false;
  const v = valorDe(evento, valor);
  if (v == null) return false;
  try {
    await tabla(env);
    const d = diaEspana(t);
    const hoy = await env.DB.prepare('SELECT SUM(n) AS n FROM juegos_uso WHERE dia = ?1').bind(d).first();
    if ((hoy?.n ?? 0) >= TOPE_DIA) return false;
    await env.DB.prepare('INSERT INTO juegos_uso (dia, juego, lengua, evento, valor, n) VALUES (?1, ?2, ?3, ?4, ?5, 1) ON CONFLICT(dia, juego, lengua, evento, valor) DO UPDATE SET n = n + 1')
      .bind(d, juego, lengua, evento, v).run();
    return true;
  } catch { return false; }
}

const vacio = () => ({ abre: 0, fin: 0, practica: 0, jugador: 0, nuevo: 0, puntos: 0, plenos: 0, ceros: 0, reparto: [0, 0, 0, 0, 0], finPrevio: 0 });
/** Tramo de puntos: 0 = pleno (100), 1 = 80-99, 2 = 40-79, 3 = 1-39, 4 = cero. */
export const tramo = (p) => (p >= 100 ? 0 : p >= 80 ? 1 : p >= 40 ? 2 : p >= 1 ? 3 : 4);

/** Resumen de los últimos `dias` días para el panel (y los `dias` anteriores para comparar). */
export async function resumenJuegos(env, dias = 30, t = Date.now()) {
  await tabla(env);
  const dDe = (n) => diaEspana(t - n * DIA);
  const desde = dDe(dias - 1), desdePrevio = dDe(2 * dias - 1);
  const filas = (await env.DB.prepare('SELECT dia, juego, lengua, evento, valor, SUM(n) AS n FROM juegos_uso WHERE dia >= ?1 GROUP BY dia, juego, lengua, evento, valor').bind(desdePrevio).all()).results ?? [];
  const total = vacio(), previo = vacio();
  const porJuego = Object.fromEntries(JUEGOS_USO.map((j) => [j, vacio()]));
  const porLengua = Object.fromEntries(LENGUAS_USO.map((l) => [l, { jugador: 0, fin: 0 }]));
  const libres = Object.fromEntries(LIBRES_USO.map((j) => [j, { partidas: 0, previo: 0, suma: 0, mejor: 0, retos: 0 }]));
  const rachas = Array(RACHA_MAX + 1).fill(0);
  const lista = Array.from({ length: dias }, (_, i) => dDe(dias - 1 - i));
  const porDia = new Map(lista.map((d) => [d, { dia: d, jugadores: 0, partidas: 0, abiertas: 0, nuevos: 0 }]));
  for (const f of filas) {
    const enPeriodo = f.dia >= desde;
    // Los juegos libres van aparte: no cuentan como partidas del día ni como jugadores.
    if (libres[f.juego]) {
      const x = libres[f.juego];
      if (!enPeriodo) { if (f.evento === 'libre') x.previo += f.n; }
      else if (f.evento === 'libre') { x.partidas += f.n; x.suma += f.valor * f.n; x.mejor = Math.max(x.mejor, f.valor); }
      else if (f.evento === 'reto') x.retos += f.n;
      continue;
    }
    if (!enPeriodo) {
      previo[f.evento] = (previo[f.evento] ?? 0) + f.n;
      if (f.evento === 'fin') { previo.puntos += f.valor * f.n; if (porJuego[f.juego]) porJuego[f.juego].finPrevio += f.n; }
      continue;
    }
    const j = porJuego[f.juego];
    total[f.evento] = (total[f.evento] ?? 0) + f.n;
    if (j) j[f.evento] += f.n;
    if (f.evento === 'fin') {
      total.puntos += f.valor * f.n;
      if (j) { j.puntos += f.valor * f.n; j.reparto[tramo(f.valor)] += f.n; if (f.valor >= 100) j.plenos += f.n; if (f.valor === 0) j.ceros += f.n; }
    }
    if (porLengua[f.lengua] && (f.evento === 'jugador' || f.evento === 'fin')) porLengua[f.lengua][f.evento] += f.n;
    if (f.evento === 'jugador') rachas[f.valor] += f.n;
    const pd = porDia.get(f.dia);
    if (pd) {
      if (f.evento === 'jugador') pd.jugadores += f.n;
      else if (f.evento === 'fin') pd.partidas += f.n;
      else if (f.evento === 'abre') pd.abiertas += f.n;
      else if (f.evento === 'nuevo') pd.nuevos += f.n;
    }
  }
  return {
    total, previo,
    juegos: JUEGOS_USO.map((id) => ({ id, ...porJuego[id] })),
    libres: LIBRES_USO.map((id) => ({ id, ...libres[id] })),
    lenguas: LENGUAS_USO.map((l) => ({ lengua: l, ...porLengua[l] })),
    rachas: rachas.map((n, d) => ({ dias: d, n })).filter((x) => x.n),
    serie: [...porDia.values()],
  };
}

/** «Cómo ha jugado España hoy»: por cada juego diario con MINIMO_HOY partidas terminadas hoy o más, cuántas, la media
 *  de puntos y cuántas acabaron con cada puntuación. Los que no llegan no salen. */
export async function juegosHoy(env, t = Date.now()) {
  const dia = diaEspana(t);
  if (!env?.DB) return { dia, minimo: MINIMO_HOY, juegos: [] };
  await tabla(env);
  const filas = (await env.DB.prepare("SELECT juego, valor, SUM(n) AS n FROM juegos_uso WHERE dia = ?1 AND evento = 'fin' GROUP BY juego, valor").bind(dia).all()).results ?? [];
  const por = new Map(JUEGOS_USO.map((j) => [j, { partidas: 0, suma: 0, puntos: [] }]));
  for (const f of filas) {
    const x = por.get(f.juego);
    if (!x) continue;
    x.partidas += f.n; x.suma += f.valor * f.n; x.puntos.push([f.valor, f.n]);
  }
  const juegos = JUEGOS_USO.filter((id) => por.get(id).partidas >= MINIMO_HOY).map((id) => {
    const x = por.get(id);
    return { id, partidas: x.partidas, media: Math.round(x.suma / x.partidas), puntos: x.puntos.sort((a, b) => a[0] - b[0]) };
  });
  return { dia, minimo: MINIMO_HOY, juegos };
}

/** GET /api/juegos/hoy: lo pide la portada de los juegos. Dos minutos de caché: es un recuento, no hace falta al segundo. */
export async function rutaJuegosHoy(request, env) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return json({ ok: false }, 405);
  let datos;
  try { datos = await juegosHoy(env); } catch { datos = { dia: diaEspana(), minimo: MINIMO_HOY, juegos: [] }; }
  return new Response(JSON.stringify(datos), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=120' } });
}

/** Borra lo de más de 400 días (lo llama el reloj del Worker). */
export async function borrarJuegosViejos(env, t = Date.now()) {
  if (!env?.DB) return;
  await tabla(env);
  await env.DB.prepare('DELETE FROM juegos_uso WHERE dia < ?1').bind(new Date(t - CONSERVA_DIAS * DIA).toISOString().slice(0, 10)).run();
}

/** POST /api/juegos/uso {juego, lengua, evento, valor} o {eventos: [...]} (hasta 3): lo manda scripts/juegos-comun.ts. */
export async function rutaJuegosUso(request, env) {
  if (request.method !== 'POST') return json({ ok: false }, 405);
  const origen = request.headers.get('origin');
  if (origen && origen !== new URL(request.url).origin) return json({ ok: false }, 400);
  if (ROBOT.test(request.headers.get('user-agent') ?? '')) return json({ ok: true, contados: 0 });
  let b;
  try { b = await request.json(); } catch { return json({ ok: false }, 400); }
  const eventos = (Array.isArray(b?.eventos) ? b.eventos : [b]).slice(0, 3);
  let contados = 0;
  for (const e of eventos) if (e && typeof e === 'object' && (await apuntarJuego(env, e))) contados++;
  return json({ ok: true, contados });
}
