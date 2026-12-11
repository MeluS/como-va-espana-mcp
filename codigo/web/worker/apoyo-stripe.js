// Aportaciones por Stripe: cada mes o una sola vez (9-12-2026, «Más visible y Stripe ya»).
//
//   POST /api/apoyo/pago     cuerpo {"importe": 5, "cada": "mes" | "una"}: crea la sesión de Stripe Checkout y da {"url"}
//   POST /api/apoyo/stripe   aviso (webhook) de Stripe, firmado con APOYO_STRIPE_WEBHOOK_SECRET
//
// Se enciende con la variable APOYO_STRIPE = "1" y los secretos STRIPE_SECRET_KEY (la misma cuenta «Cómo va España»
// que el Pro del chat) y APOYO_STRIPE_WEBHOOK_SECRET (un aviso propio en Stripe, aparte del del chat, que solo
// escucha checkout.session.completed, invoice.paid y charge.refunded). Con una clave de pruebas (sk_test_) todo
// funciona, pero los pagos se apuntan como «prueba:» y no cuentan en la barra del mes.
//
// Se guarda lo mismo que con Buy Me a Coffee (tabla apoyo_bmc): importe, moneda, tipo y fecha. Nunca el nombre,
// el correo ni la tarjeta de quien aporta: eso se queda en Stripe.
//
// API comprobada con la documentación oficial (misma versión que worker/buscador/stripe.js):
// https://docs.stripe.com/api/checkout/sessions/create · https://docs.stripe.com/webhooks#verify-official-libraries
import { STRIPE_VERSION } from './buscador/stripe.js';
import { apuntarSocio } from './socios.js';

export const IMPORTES = [3, 5, 10, 20];
export const IMPORTE_MAX = 500;
const SITIO = 'https://comovaespana.es';
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const clave = (env) => env.STRIPE_SECRET_KEY?.trim() ?? '';
export const modoPruebas = (env) => /^(?:sk|rk)_test_/.test(clave(env));
/** Qué falta para encender el pago, sin enseñar ningún valor: null si no falta nada. */
export function faltaStripe(env) {
  if (env.APOYO_STRIPE !== '1') return 'apagado';
  if (!/^(?:sk|rk)_(?:test|live)_\S+$/.test(clave(env))) return clave(env) ? 'clave_con_otro_formato' : 'sin_clave';
  const w = env.APOYO_STRIPE_WEBHOOK_SECRET?.trim() ?? '';
  if (!/^whsec_\S+$/.test(w)) return w ? 'secreto_del_aviso_con_otro_formato' : 'sin_secreto_del_aviso';
  return null;
}
/** «real», «pruebas» o false: lo lee /apoya/ para enseñar o no el pago por Stripe. */
export function estadoStripe(env) {
  if (faltaStripe(env)) return false;
  // Con la clave real hace falta además APOYO_STRIPE_REAL = "1" (tras el visto bueno fiscal).
  if (modoPruebas(env)) return 'pruebas';
  return env.APOYO_STRIPE_REAL === '1' ? 'real' : false;
}

/** Importe en euros enteros entre 1 y IMPORTE_MAX; null si no vale. */
export function importeValido(x) {
  const n = Number(x);
  return Number.isInteger(n) && n >= 1 && n <= IMPORTE_MAX ? n : null;
}

/** Campos de Checkout para un importe y una frecuencia (exportada para la prueba). */
export function camposCheckout(importe, cada) {
  const mes = cada === 'mes';
  const nombre = mes ? 'Apoyo mensual a ¿Cómo va España?' : 'Aportación a ¿Cómo va España?';
  const f = {
    mode: mes ? 'subscription' : 'payment',
    locale: 'es',
    success_url: `${SITIO}/apoya/?gracias=1`,
    cancel_url: `${SITIO}/apoya/`,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'eur',
    'line_items[0][price_data][unit_amount]': String(importe * 100),
    'line_items[0][price_data][product_data][name]': nombre,
    'metadata[origen]': 'apoyo',
    // La cuenta tiene «Managed Payments» (Stripe como vendedor, con impuestos) por defecto. Una aportación sin nada a
    // cambio no es una venta: se apaga en cada sesión (si no, Stripe da 400 por falta de tax_code del producto).
    'managed_payments[enabled]': 'false',
  };
  if (mes) {
    f['line_items[0][price_data][recurring][interval]'] = 'month';
    f['subscription_data[metadata][origen]'] = 'apoyo';
  } else {
    f.submit_type = 'donate';
    f['payment_intent_data[metadata][origen]'] = 'apoyo';
  }
  return f;
}

async function stripe(env, ruta, campos, idempotencia) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 12_000);
  try {
    const r = await fetch(`https://api.stripe.com/v1${ruta}`, { method: 'POST', signal: ctl.signal, body: new URLSearchParams(campos).toString(), headers: {
      authorization: `Bearer ${clave(env)}`, 'Stripe-Version': STRIPE_VERSION, 'content-type': 'application/x-www-form-urlencoded', 'Idempotency-Key': idempotencia,
    } });
    if (!r.ok) { await r.body?.cancel(); return null; }
    return await r.json();
  } catch { return null; } finally { clearTimeout(t); }
}

/** Crea una sesión de Checkout con la clave del apoyo (también la usan los socios, worker/socios.js). */
export const stripeCheckout = (env, campos) => stripe(env, '/checkout/sessions', campos, crypto.randomUUID());

function deLaWeb(request) {
  const o = request.headers.get('origin');
  return !o || o === new URL(request.url).origin || o === SITIO;
}

async function crearPago(request, env) {
  if (!estadoStripe(env)) return json({ ok: false, error: 'El pago con tarjeta aún no está disponible.' }, 503);
  if (!deLaWeb(request)) return json({ ok: false, error: 'La petición tiene que salir de la propia página.' }, 400);
  let c = {};
  try { c = (await request.json()) ?? {}; } catch { /* vacío */ }
  const importe = importeValido(c.importe), cada = c.cada === 'mes' ? 'mes' : c.cada === 'una' ? 'una' : null;
  if (!importe || !cada) return json({ ok: false, error: `Elige una cantidad entre 1 y ${IMPORTE_MAX} € y si es cada mes o una vez.` }, 400);
  const s = await stripeCheckout(env, camposCheckout(importe, cada));
  let url = null;
  try { const u = new URL(s?.url ?? ''); if (u.protocol === 'https:' && u.hostname === 'checkout.stripe.com') url = u.href; } catch { /* sin URL */ }
  if (!url || s.livemode !== !modoPruebas(env)) return json({ ok: false, error: 'No se ha podido abrir el pago. Inténtalo de nuevo.' }, 503);
  return json({ ok: true, url });
}

/** Firma de Stripe: cabecera «t=…,v1=…», HMAC-SHA256 de «t.cuerpo», con 5 minutos de margen. */
export async function firmaStripe(secreto, cuerpo, cabecera, ahora = Date.now()) {
  const partes = (cabecera ?? '').split(',').map((p) => p.trim().split('='));
  const t = partes.find(([k]) => k === 't')?.[1];
  const v1 = partes.filter(([k, v]) => k === 'v1' && /^[a-f0-9]{64}$/i.test(v ?? '')).map(([, v]) => v);
  if (!/^\d{10,12}$/.test(t ?? '') || !v1.length || v1.length > 10 || Math.abs(ahora / 1000 - Number(t)) > 300) return false;
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  const dato = new TextEncoder().encode(`${t}.${cuerpo}`);
  const ok = await Promise.all(v1.map((f) => crypto.subtle.verify('HMAC', k, Uint8Array.from(f.match(/../g), (h) => parseInt(h, 16)), dato)));
  return ok.some(Boolean);
}

const fecha = (s) => new Date((Number(s) || Date.now() / 1000) * 1000).toISOString();
const euros = (c) => (Number.isFinite(Number(c)) ? Number(c) / 100 : null);

/** De un evento de Stripe a una fila de apoyo_bmc, o null si no es del apoyo (por ejemplo, el Pro del chat). */
export function leerEvento(e) {
  const o = e?.data?.object ?? {};
  let fila = null;
  if (e?.type === 'checkout.session.completed' && o.mode === 'payment' && o.payment_status === 'paid' && o.metadata?.origen === 'apoyo') {
    fila = { id: `stripe:${o.id}`, tipo: 'stripe_pago.created', importe: euros(o.amount_total), moneda: o.currency, el: fecha(o.created) };
  } else if (e?.type === 'invoice.paid') {
    // Desde 2025 la suscripción y sus metadatos van en invoice.parent.subscription_details.
    const meta = o.parent?.subscription_details?.metadata ?? o.subscription_details?.metadata ?? {};
    // La cuota de socio (worker/socios.js) es dinero que entra igual que una cuota de apoyo.
    if ((meta.origen === 'apoyo' || meta.origen === 'socio') && Number(o.amount_paid) > 0) fila = { id: `stripe:${o.id}`, tipo: 'cuota.pagada', importe: euros(o.amount_paid), moneda: o.currency, el: fecha(o.status_transitions?.paid_at ?? o.created) };
  } else if (e?.type === 'charge.refunded' && o.metadata?.origen === 'apoyo') {
    // amount_refunded es lo devuelto en total: en una segunda devolución parcial solo cuenta lo nuevo.
    const antes = Number(e.data?.previous_attributes?.amount_refunded) || 0, ahora = Number(o.amount_refunded) || 0;
    if (ahora > antes) fila = { id: `stripe:${o.id}:devuelto:${ahora}`, tipo: 'stripe_pago.refunded', importe: -euros(ahora - antes), moneda: o.currency, el: fecha(e.created ?? o.created) };
  }
  if (!fila || fila.importe == null) return null;
  fila.moneda = String(fila.moneda ?? 'eur').toUpperCase();
  if (e.livemode !== true) { fila.tipo = `prueba:${fila.tipo}`; fila.id = `prueba:${fila.id}`; }
  return fila;
}

async function aviso(request, env) {
  if (!estadoStripe(env)) return json({ ok: false, error: 'sin configurar' }, 503);
  const cuerpo = await request.text();
  if (cuerpo.length > 256 * 1024) return json({ ok: false, error: 'grande' }, 413);
  if (!(await firmaStripe(env.APOYO_STRIPE_WEBHOOK_SECRET.trim(), cuerpo, request.headers.get('stripe-signature')))) return json({ ok: false, error: 'firma' }, 400);
  let e;
  try { e = JSON.parse(cuerpo); } catch { return json({ ok: false, error: 'json' }, 400); }
  // Un evento del otro modo (pruebas frente a real) no es de esta configuración.
  if (e?.livemode !== !modoPruebas(env)) return json({ ok: false, error: 'modo' }, 400);
  // El alta y los pagos de los socios se apuntan aparte (tabla `socios`); su dinero, además, como cualquier cuota.
  const socio = await apuntarSocio(env, e);
  const f = leerEvento(e);
  if (!f) return json({ ok: true, ...(socio ? { socio: true } : { ignorado: true }) });
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS apoyo_bmc (id TEXT PRIMARY KEY, tipo TEXT NOT NULL, importe REAL NOT NULL, moneda TEXT NOT NULL, el TEXT NOT NULL, recibido_el TEXT NOT NULL, claves TEXT)').run();
  await env.DB.prepare('INSERT OR IGNORE INTO apoyo_bmc (id, tipo, importe, moneda, el, recibido_el, claves) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)')
    .bind(f.id, f.tipo, f.importe, f.moneda, f.el, new Date().toISOString(), `stripe:${e.type}`).run();
  return json({ ok: true });
}

export async function rutasApoyoStripe(request, env, url) {
  if (request.method !== 'POST') return null;
  if (url.pathname === '/api/apoyo/pago') return crearPago(request, env);
  if (url.pathname === '/api/apoyo/stripe') return aviso(request, env);
  return null;
}
