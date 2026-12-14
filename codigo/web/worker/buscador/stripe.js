// API fijada a la documentación oficial comprobada el 7-12-2026.
// https://docs.stripe.com/api/checkout/sessions/create
// https://docs.stripe.com/events/set-up-events#signature-checking
import { leerAcotado, CuerpoGrande } from '../mcp/limites.js';
import { errorPlan } from './plan-db.js';
export const STRIPE_VERSION = '2026-11-18.endive';
export const idStripe = x => typeof x === 'string' ? x : x?.id;
export const pagosConfigurados = env => Boolean(env.BUSCADOR_PAGOS_ACTIVOS === '1' && /^(?:sk|rk)_(?:test|live)_[A-Za-z0-9]+$/.test(env.STRIPE_SECRET_KEY?.trim()??'') && /^whsec_[A-Za-z0-9]+$/.test(env.STRIPE_WEBHOOK_SECRET?.trim()??'') && /^price_[A-Za-z0-9]+$/.test(env.BUSCADOR_STRIPE_PRICE_ID ?? '') && env.DB);
export function exigirPagos(env) {
  if (!pagosConfigurados(env)) throw errorPlan(503, 'pagos_no_disponibles', 'Las suscripciones aún no están disponibles.');
}
export function modoStripe(env) { return !/^(?:sk|rk)_test_/.test(env.STRIPE_SECRET_KEY?.trim() ?? ''); }
export async function stripe(env, ruta, { method = 'GET', campos, idempotencia } = {}) {
  exigirPagos(env);
  if (!/^\/[a-z_]+(?:\/[A-Za-z0-9_]+)*$/.test(ruta)) throw errorPlan(500, 'ruta_stripe_invalida', 'No se ha podido preparar la operación.');
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const form = new URLSearchParams(campos ?? {});
    const url = `https://api.stripe.com/v1${ruta}${method === 'GET' && form.size ? `?${form}` : ''}`;
    const r = await fetch(url, { method, signal: controller.signal, headers: {
      authorization: `Bearer ${env.STRIPE_SECRET_KEY.trim()}`, 'Stripe-Version': STRIPE_VERSION,
      ...(method !== 'GET' ? { 'content-type': 'application/x-www-form-urlencoded' } : {}),
      ...(idempotencia ? { 'Idempotency-Key': idempotencia } : {}),
    }, ...(method !== 'GET' ? { body: form.toString() } : {}) });
    if (!r.ok) { await r.body?.cancel(); throw errorPlan(503, 'stripe_no_disponible', 'No se ha podido consultar el servicio de pagos. Inténtalo de nuevo.'); }
    const data = JSON.parse(new TextDecoder().decode(await leerAcotado(r, 512 * 1024)));
    if (typeof data.livemode === 'boolean' && data.livemode !== modoStripe(env)) throw errorPlan(503, 'stripe_modo_incorrecto', 'La configuración de pagos no es coherente.');
    return data;
  } catch (e) {
    if (Number.isInteger(e?.status) && e.status>=400 && e.status<=599) throw e;
    throw errorPlan(503, 'stripe_no_disponible', 'No se ha podido consultar el servicio de pagos. Inténtalo de nuevo.');
  } finally { clearTimeout(timer); }
}
export async function precioStripe(env) {
  const p = await stripe(env, `/prices/${env.BUSCADOR_STRIPE_PRICE_ID}`);
  const esperado = env.BUSCADOR_PRECIO_ESPERADO;
  if ((esperado && esperado !== `${p.unit_amount}:${p.currency}:${p.recurring?.interval}`) ||
      p.id !== env.BUSCADOR_STRIPE_PRICE_ID || p.livemode!==modoStripe(env) || p.active !== true || p.type !== 'recurring' ||
      !['month', 'year'].includes(p.recurring?.interval) || p.recurring?.interval_count !== 1 ||
      !Number.isSafeInteger(p.unit_amount) || p.unit_amount <= 0 || !/^[a-z]{3}$/.test(p.currency ?? '') ||
      p.billing_scheme !== 'per_unit' || p.recurring?.usage_type !== 'licensed') {
    throw errorPlan(503, 'precio_no_disponible', 'El precio de la suscripción todavía no está disponible.');
  }
  // Stripe expresa el importe en unidades menores. Estas monedas no tienen
  // decimales en cobros; ISK y UGX conservan dos posiciones en la API de Stripe.
  const sinDecimales = new Set(['bif','clp','djf','gnf','jpy','kmf','krw','mga','pyg','rwf','vnd','vuv','xaf','xof','xpf']);
  const divisor = sinDecimales.has(p.currency) ? 1 : 100;
  return { id: p.id, importe: p.unit_amount, moneda: p.currency, intervalo: p.recurring.interval, periodicidad: p.recurring.interval, intervalo_cantidad: 1,
    texto: new Intl.NumberFormat('es-ES', { style: 'currency', currency: p.currency }).format(p.unit_amount / divisor),
    impuestos: p.tax_behavior ?? 'unspecified' };
}
const preciosPublicos=new WeakMap();
export async function precioPublicoStripe(env) {
  exigirPagos(env);
  const clave=`${env.STRIPE_SECRET_KEY}:${env.BUSCADOR_STRIPE_PRICE_ID}:${env.BUSCADOR_PRECIO_ESPERADO}`,previo=preciosPublicos.get(env.DB);
  if(previo?.clave===clave && previo.hasta>Date.now()) return previo.promesa;
  // Solo la presentación puede reutilizar un precio verificado durante un
  // minuto. Checkout vuelve a consultarlo antes de crear cualquier sesión.
  const entrada={clave,hasta:Date.now()+60_000,promesa:null};
  entrada.promesa=precioStripe(env).catch(e=>{if(preciosPublicos.get(env.DB)===entrada)preciosPublicos.delete(env.DB);throw e;});
  preciosPublicos.set(env.DB,entrada);return entrada.promesa;
}
export function urlStripe(url, tipo) {
  try { const u = new URL(url); if (u.protocol === 'https:' && !u.username && !u.password && !u.port && u.hostname === (tipo === 'checkout' ? 'checkout.stripe.com' : 'billing.stripe.com')) return u.href; } catch { /* sin URL válida */ }
  throw errorPlan(503, 'enlace_pago_invalido', 'No se ha podido abrir el servicio de pagos.');
}
export async function verificarFirma(request, env) {
  exigirPagos(env);
  let bytes;
  try { bytes=await leerAcotado(request, 256 * 1024); }
  catch(e) { if(e instanceof CuerpoGrande) throw errorPlan(413,'evento_demasiado_grande','El evento supera el tamaño permitido.'); throw e; }
  const campos = (request.headers.get('stripe-signature') ?? '').split(',').map(p => p.trim().split('='));
  const ts = campos.filter(([k]) => k === 't'), firmas = campos.filter(([k, v]) => k === 'v1' && /^[a-f0-9]{64}$/i.test(v ?? '')).map(([,v]) => v);
  if (ts.length !== 1 || !/^\d{10,12}$/.test(ts[0][1] ?? '') || !firmas.length || firmas.length > 10 || Math.abs(Date.now()/1000 - Number(ts[0][1])) > 300) {
    throw errorPlan(400, 'firma_invalida', 'La firma del evento no es válida o ha caducado.');
  }
  const prefijo = new TextEncoder().encode(`${ts[0][1]}.`), firmado = new Uint8Array(prefijo.length + bytes.length);
  firmado.set(prefijo); firmado.set(bytes, prefijo.length);
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.STRIPE_WEBHOOK_SECRET.trim()), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  // WebCrypto verifica el MAC en la implementación criptográfica, sin comparación
  // de strings ni bucle que termine según el primer byte distinto.
  const validas = await Promise.all(firmas.map(f => crypto.subtle.verify('HMAC', key, Uint8Array.from(f.match(/../g), h => parseInt(h,16)), firmado)));
  if (!validas.some(Boolean)) throw errorPlan(400, 'firma_invalida', 'La firma del evento no es válida.');
  let e;
  try { e = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); } catch { throw errorPlan(400, 'evento_invalido', 'El evento no contiene JSON válido.'); }
  if (!/^evt_[A-Za-z0-9]+$/.test(e?.id ?? '') || typeof e.type !== 'string' || !e.data?.object || e.livemode !== modoStripe(env)) throw errorPlan(400, 'evento_invalido', 'El evento no corresponde a esta configuración de pagos.');
  return e;
}
