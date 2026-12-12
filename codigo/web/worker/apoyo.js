// Aportaciones de Buy Me a Coffee para la barra «Este mes» de /apoya/ y el MCP (sobre_los_datos.financiacion).
//
//   POST /api/apoyo/bmc   aviso (webhook) de Buy Me a Coffee: se comprueba la firma con el secreto BMC_WEBHOOK_SECRET
//   GET  /api/apoyo/mes   lo aportado este mes: {"configurado":true,"mes":"2026-12","euros":12,"aportaciones":3,"desde":"…"}
//
// La API de Buy Me a Coffee ya no se mantiene (2026): solo quedan los webhooks. De cada aviso se guarda el importe,
// la moneda, el tipo de evento y la fecha. Nunca el nombre, el correo ni el mensaje de quien aporta.

import { estadoStripe, faltaStripe } from './apoyo-stripe.js';

const json = (obj, status = 200, cache = 'no-store') =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache } });

// Eventos que suman dinero (una aportación suelta, una cuota que empieza o se renueva) y los que lo devuelven.
// Las cuotas cuentan como «cuota.pagada» (ver leerAviso), no por su started ni su updated.
const SUMA = /^cuota\.pagada$|^(?!recurring_donation|membership)[a-z_]+\.(created|purchased)$/i;
const RESTA = /^(?!recurring_donation|membership)[a-z_]+\.refunded$/i;

let lista = false;
async function tablas(env) {
  if (lista) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS apoyo_bmc (id TEXT PRIMARY KEY, tipo TEXT NOT NULL, importe REAL NOT NULL, moneda TEXT NOT NULL, el TEXT NOT NULL, recibido_el TEXT NOT NULL, claves TEXT)').run();
  await env.DB.batch([env.DB.prepare('CREATE INDEX IF NOT EXISTS apoyo_bmc_moneda_fecha ON apoyo_bmc(moneda, el)'), env.DB.prepare('CREATE INDEX IF NOT EXISTS apoyo_bmc_recibidos ON apoyo_bmc(recibido_el)')]);
  lista = true;
}

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
async function firmaValida(secreto, cuerpo, firma) {
  if (!secreto || !firma) return false;
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const esperada = hex(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(cuerpo)));
  const dada = firma.trim().replace(/^sha256=/i, '').toLowerCase();
  if (dada.length !== esperada.length) return false;
  let d = 0;
  for (let i = 0; i < dada.length; i++) d |= dada.charCodeAt(i) ^ esperada.charCodeAt(i);
  return d === 0;
}

/**
 * Importe, moneda, id y fecha de un aviso. Así llegan (vistos en la vista previa de Buy Me a Coffee, 4-12-2026):
 * {"type":"donation.created","live_mode":true,"event_id":1,"created":…,"data":{"id":58,"amount":5,"currency":"EUR","created_at":…}}
 * y las cuotas mensuales como recurring_donation.started/updated/cancelled, con status, canceled y current_period_start.
 */
export function leerAviso(o) {
  const d = o?.data ?? o?.response ?? o ?? {};
  const num = (x) => (x == null || x === '' ? null : Number(x));
  const fechaDe = (f) => {
    const x = typeof f === 'number' || /^\d{9,11}$/.test(String(f ?? '')) ? new Date(Number(f) * 1000) : new Date(f ?? Date.now());
    return (Number.isNaN(x.getTime()) ? new Date() : x).toISOString();
  };
  const importe = num(d.amount) ?? num(d.total_amount) ?? num(d.support_amount) ?? (num(d.coffee_price) != null && num(d.coffee_count ?? d.support_coffees) != null ? num(d.coffee_price) * num(d.coffee_count ?? d.support_coffees) : null);
  let tipo = String(o?.type ?? o?.event ?? d.type ?? 'desconocido');
  // event_id es el mismo en los reintentos de un aviso.
  let id = String(o?.event_id ?? d.id ?? d.support_id ?? d.transaction_id ?? o?.id ?? '');
  let el = fechaDe(d.created_at ?? d.support_created_on ?? d.updated_at ?? o?.created ?? o?.created_at);
  // Una cuota (mensual o de miembro) activa cuenta una vez por periodo: «started» y cada «updated» del mismo periodo
  // son el mismo pago, y un periodo nuevo es una renovación. Una cuota cancelada o en pausa no suma.
  const cuota = /recurring_donation|membership/.test(`${d.object ?? ''} ${tipo}`);
  const activa = String(d.status ?? '') === 'active' && String(d.canceled ?? 'false') !== 'true' && String(d.paused ?? 'false') !== 'true';
  if (cuota && activa && d.current_period_start != null) {
    tipo = 'cuota.pagada';
    id = `cuota:${d.id}:${d.current_period_start}`;
    el = fechaDe(d.current_period_start);
  }
  // Los avisos de prueba (live_mode: false) se apuntan, pero no cuentan.
  if (o?.live_mode === false || String(o?.live_mode) === 'false') { tipo = `prueba:${tipo}`; id = `prueba:${id}:${o?.created ?? Date.now()}`; }
  const moneda = String(d.currency ?? d.support_currency ?? 'EUR').toUpperCase();
  return { id, tipo, importe: Number.isFinite(importe) ? importe : null, moneda, el, claves: Object.keys(d).sort().join(',') };
}

const mesMadrid = (fecha = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit' }).format(fecha);

// Offset de Madrid en la medianoche local del primer día del mes (no hay cambio horario esa noche).
function inicioMesUTC(mes, avance = 0) {
  const [y, m] = mes.split('-').map(Number);
  const base = Date.UTC(y, m - 1 + avance, 1);
  const hora = Number(new Intl.DateTimeFormat('es', { timeZone: 'Europe/Madrid', hour: '2-digit', hourCycle: 'h23' }).format(base));
  return new Date(base - hora * 3600000).toISOString();
}

function acumular(m, fila) {
  if (RESTA.test(fila.tipo)) { m.euros -= fila.abs_importe; m.devueltas += fila.n; }
  else if (SUMA.test(fila.tipo)) { m.euros += fila.importe; m.aportaciones += fila.n; }
}

const totales = 'tipo, SUM(importe) AS importe, SUM(ABS(importe)) AS abs_importe, COUNT(*) AS n';
const redondear = (n) => Math.round(n * 100) / 100;
export async function aportacionesDelMes(env) {
  if (!env.DB) return { configurado: false };
  await tablas(env);
  const mes = mesMadrid();
  const filas = await env.DB.prepare(`SELECT ${totales} FROM apoyo_bmc WHERE moneda='EUR' AND el >= ?1 AND el < ?2 GROUP BY tipo`)
    .bind(inicioMesUTC(mes), inicioMesUTC(mes, 1)).all();
  const desde = (await env.DB.prepare("SELECT recibido_el AS d FROM apoyo_bmc WHERE tipo NOT LIKE 'prueba:%' ORDER BY recibido_el LIMIT 1").first())?.d ?? null;
  const m = { euros: 0, aportaciones: 0, devueltas: 0 };
  for (const f of filas.results ?? []) acumular(m, f);
  // Lo que cuesta el mes (150 €, como /cuentas/) y, para el panel, lo real (fijos + IA del chat gastada).
  // Import dinámico: cuentas.js importa este fichero.
  let cuesta = null;
  try { const { cuentas } = await import('./cuentas.js'); const c = (await cuentas(env)).meses.find((x) => x.mes === mes); if (c) cuesta = { total: c.cuesta.total, real: c.cuesta.real, ia_del_chat: c.cuesta.ia_del_chat }; } catch { /* sin D1 */ }
  return { configurado: !!env.BMC_WEBHOOK_SECRET, mes, euros: redondear(m.euros), aportaciones: m.aportaciones, desde, cuesta, stripe: estadoStripe(env), stripe_falta: estadoStripe(env) ? null : (faltaStripe(env) ?? 'permiso_para_la_clave_real') };
}

/** En el único día UTC que puede cruzar de mes en Madrid se conserva la hora para clasificar correctamente. */
export async function aportacionesPorMes(env) {
  if (!env.DB) return [];
  await tablas(env);
  const sql = `SELECT ${totales}, MIN(el) AS muestra FROM apoyo_bmc WHERE moneda = 'EUR'
    GROUP BY tipo, CASE WHEN strftime('%m',el,'+1 day') <> substr(el,6,2)
                        THEN substr(el,1,13) ELSE substr(el,1,7) END`;
  const { results } = await env.DB.prepare(sql).all();
  const meses = new Map();
  for (const f of results ?? []) {
    if (!SUMA.test(f.tipo) && !RESTA.test(f.tipo)) continue;
    const mes = mesMadrid(new Date(f.muestra));
    const m = meses.get(mes) ?? { mes, euros: 0, aportaciones: 0, devueltas: 0 };
    acumular(m, f);
    meses.set(mes, m);
  }
  return [...meses.values()].sort((a, b) => b.mes.localeCompare(a.mes)).map((m) => ({ ...m, euros: redondear(m.euros) }));
}

export async function rutasApoyo(request, env, url) {
  if (url.pathname === '/api/apoyo/mes' && request.method === 'GET') return json(await aportacionesDelMes(env), 200, 'public, max-age=300');
  if (url.pathname !== '/api/apoyo/bmc' || request.method !== 'POST') return null;
  if (!env.BMC_WEBHOOK_SECRET) return json({ ok: false, error: 'sin configurar' }, 503);
  const cuerpo = await request.text();
  const firma = request.headers.get('x-signature-sha256') ?? request.headers.get('x-bmc-signature');
  if (!(await firmaValida(env.BMC_WEBHOOK_SECRET, cuerpo, firma))) return json({ ok: false, error: 'firma' }, 401);
  let o;
  try { o = JSON.parse(cuerpo); } catch { return json({ ok: false, error: 'json' }, 400); }
  const a = leerAviso(o);
  await tablas(env);
  // Sin importe (un aviso de prueba, una baja) se apunta igual, a 0, para ver qué tipos llegan.
  await env.DB.prepare('INSERT OR IGNORE INTO apoyo_bmc (id, tipo, importe, moneda, el, recibido_el, claves) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)')
    .bind(a.id || `${a.tipo}:${Date.now()}`, a.tipo, a.importe ?? 0, a.moneda, a.el, new Date().toISOString(), a.claves).run();
  return json({ ok: true });
}
