// Socios con cuota fija, solo personas (E2; página propia /socios/, opción A del lienzo, elegida el 11-12-2026).
//
//   GET  /api/socios        cuántos socios hay, la meta (los socios que llegan a los 150 € al mes) y los nombres que
//                           han querido salir: {"socios":7,"meta":48,"cuota":{"mes":3,"ano":30},"nombres":["Laura G."],…}
//   POST /api/socios/alta   cuerpo {"plan":"mes"|"ano","persona":true}: crea la sesión de Stripe Checkout y da {"url"}
//
// La cuota es la misma para todos (3 € al mes o 30 € al año) y no da nada a cambio que cierre un dato o decida qué se
// publica (REGLAS_DINERO en src/lib/apoyo.ts): solo el nombre en la lista, si se quiere, y las cuentas a la vista.
// Solo personas: la página pide marcar «Pago a título personal» y aquí se exige `persona: true`; Checkout no pide NIF ni
// hace factura a empresas. Si llega el pago de una empresa, se devuelve a mano.
//
// Los pagos llegan por el mismo aviso de Stripe que el apoyo (/api/apoyo/stripe, worker/apoyo-stripe.js): el dinero se
// apunta en apoyo_bmc como una cuota más (cuenta en la barra del mes y en /cuentas/) y el socio, en la tabla `socios`:
// id de la suscripción, plan, nombre para la lista («Laura G.», o nada) y fechas. Nunca el correo ni la tarjeta.
// Un socio cuenta mientras su último pago cubra hoy (35 días la cuota mensual, 370 la anual): no hace falta escuchar las
// bajas, porque una baja deja de pagar.
import { estadoStripe, modoPruebas, stripeCheckout } from './apoyo-stripe.js';
import { CUOTA_SOCIO, META_MES, sociosParaPagar } from '../src/lib/apoyo.ts';

export const CUOTAS = CUOTA_SOCIO;
const DIAS = { mes: 35, ano: 370 };
const SITIO = 'https://comovaespana.es';
const json = (obj, status = 200, cache = 'no-store') =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache } });

/** Campos de Checkout para la cuota de socio (exportada para la prueba). */
export function camposSocio(plan, fundador = false) {
  const mes = plan === 'mes';
  return {
    mode: 'subscription',
    locale: 'es',
    success_url: `${SITIO}/socios/?gracias=1`,
    cancel_url: `${SITIO}/socios/`,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'eur',
    'line_items[0][price_data][unit_amount]': String(CUOTAS[plan] * 100),
    'line_items[0][price_data][recurring][interval]': mes ? 'month' : 'year',
    'line_items[0][price_data][product_data][name]': `Cuota de socio de ¿Cómo va España? (${mes ? 'mensual' : 'anual'})`,
    'metadata[origen]': 'socio',
    'metadata[persona]': 'si',
    'subscription_data[metadata][origen]': 'socio',
    'subscription_data[metadata][plan]': plan,
    'subscription_data[metadata][fundador_publico]': fundador ? 'si' : 'no',
    // El nombre para la lista, opcional; se guarda solo como «Nombre I.».
    'custom_fields[0][key]': 'nombre',
    'custom_fields[0][type]': 'text',
    'custom_fields[0][optional]': 'true',
    'custom_fields[0][label][type]': 'custom',
    'custom_fields[0][label][custom]': 'Nombre para la lista de socios (opcional)',
    'custom_fields[0][text][maximum_length]': '40',
    // Igual que el apoyo: no es una venta con impuestos de Stripe como vendedor (ver apoyo-stripe.js).
    'managed_payments[enabled]': 'false',
  };
}

/** «laura garcía pérez» -> «Laura G.»; solo letras, para que la lista no lleve enlaces ni cosas raras. */
export function nombrePublico(texto) {
  // Fuera antes lo que parezca un enlace o un correo (con punto, barra o arroba).
  const p = String(texto ?? '').normalize('NFC').split(/\s+/).filter((x) => !/[./@:]/.test(x)).join(' ').replace(/[^\p{L}\s'-]/gu, ' ').split(/\s+/).filter((x) => x && /\p{L}/u.test(x));
  if (!p.length) return null;
  const may = (s) => s.charAt(0).toLocaleUpperCase('es') + s.slice(1).toLocaleLowerCase('es');
  const nombre = may(p[0].slice(0, 20));
  return p[1] ? `${nombre} ${p[1].charAt(0).toLocaleUpperCase('es')}.` : nombre;
}

/** De un evento de Stripe a lo que hay que apuntar del socio, o null si no es de un socio. */
export function leerSocio(e) {
  const o = e?.data?.object ?? {};
  const prueba = e?.livemode !== true;
  if (e?.type === 'checkout.session.completed' && o.mode === 'subscription' && o.metadata?.origen === 'socio' && o.subscription) {
    const campo = (o.custom_fields ?? []).find((c) => c?.key === 'nombre');
    return { id: String(o.subscription), alta: true, nombre: nombrePublico(campo?.text?.value), prueba, el: new Date((Number(o.created) || Date.now() / 1000) * 1000).toISOString() };
  }
  if (e?.type === 'invoice.paid') {
    const sd = o.parent?.subscription_details ?? o.subscription_details ?? {};
    const meta = sd.metadata ?? {};
    const sub = sd.subscription ?? o.subscription;
    if (meta.origen === 'socio' && sub && Number(o.amount_paid) > 0) {
      return { id: String(sub), publico: meta.fundador_publico === 'si', plan: meta.plan === 'ano' ? 'ano' : 'mes', prueba, el: new Date((Number(o.status_transitions?.paid_at ?? o.created) || Date.now() / 1000) * 1000).toISOString() };
    }
  }
  return null;
}

async function tabla(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS socios (id TEXT PRIMARY KEY, plan TEXT, nombre TEXT, prueba INTEGER NOT NULL DEFAULT 0, alta_el TEXT, ultimo_pago_el TEXT, oculto INTEGER NOT NULL DEFAULT 0)').run();
}

// Una fila por suscripción real con cuota cobrada. La numeración se conserva tras una baja.
// El nombre se sigue leyendo de socios para respetar ocultaciones, incluso tras el alta.
async function tablasCampana(env) {
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS socios_primer_pago (numero INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE NOT NULL, el TEXT NOT NULL, plan TEXT NOT NULL, publico INTEGER NOT NULL)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS socios_uso (dia TEXT PRIMARY KEY, inicios INTEGER NOT NULL DEFAULT 0, vistas INTEGER NOT NULL DEFAULT 0)'),
  ]);
}

export async function captacionSocios(env, inicio) {
  if (!env.DB) return null;
  await tablasCampana(env);
  const altas = await env.DB.prepare("SELECT COUNT(*) AS n, COUNT(CASE WHEN plan = 'ano' THEN 1 END) AS anuales FROM socios_primer_pago WHERE el >= ?1").bind(inicio).first();
  const pagos = await env.DB.prepare("SELECT COALESCE(SUM(inicios), 0) AS n, COALESCE(SUM(vistas), 0) AS vistas FROM socios_uso WHERE dia >= ?1").bind(inicio).first();
  return { vistas: pagos.vistas, inicios: pagos.n, altas: altas.n, anuales: altas.anuales, mensual: (altas.n - altas.anuales) * CUOTAS.mes + altas.anuales * CUOTAS.ano / 12 };
}

/** Lo llama el aviso de Stripe (apoyo-stripe.js) con cada evento ya firmado y del modo correcto. */
export async function apuntarSocio(env, e) {
  const s = leerSocio(e);
  if (!s || !env.DB) return false;
  await tabla(env);
  if (s.alta) {
    await env.DB.prepare('INSERT INTO socios (id, nombre, prueba, alta_el) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(id) DO UPDATE SET nombre = excluded.nombre, alta_el = COALESCE(socios.alta_el, excluded.alta_el)')
      .bind(s.id, s.nombre, s.prueba ? 1 : 0, s.el).run();
  } else {
    await tablasCampana(env);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO socios (id, plan, prueba, alta_el, ultimo_pago_el) VALUES (?1, ?2, ?3, ?4, ?4) ON CONFLICT(id) DO UPDATE SET plan = excluded.plan, ultimo_pago_el = MAX(COALESCE(socios.ultimo_pago_el, ''), excluded.ultimo_pago_el)")
        .bind(s.id, s.plan, s.prueba ? 1 : 0, s.el),
      ...(s.prueba ? [] : [env.DB.prepare(`INSERT INTO socios_primer_pago (id, el, plan, publico) VALUES (?1, ?2, ?3, ?4)
        ON CONFLICT(id) DO UPDATE SET el = MIN(el, excluded.el)`).bind(s.id, s.el, s.plan, Number(s.publico))]),
    ]);
  }
  return true;
}

/** Los socios de hoy: los que tienen un pago que aún cubre (sin los de pruebas). */
export async function sociosActivos(env, ahora = Date.now()) {
  if (!env.DB) return { socios: 0, nombres: [] };
  await tabla(env);
  const desde = (dias) => new Date(ahora - dias * 864e5).toISOString();
  const { results } = await env.DB.prepare(`SELECT nombre, oculto FROM socios WHERE prueba = 0 AND ((plan = 'mes' AND ultimo_pago_el >= ?1) OR (plan = 'ano' AND ultimo_pago_el >= ?2)) ORDER BY alta_el`)
    .bind(desde(DIAS.mes), desde(DIAS.ano)).all();
  const filas = results ?? [];
  return { socios: filas.length, nombres: filas.filter((f) => f.nombre && !f.oculto).map((f) => f.nombre) };
}

/** Cuántos socios hay y cuántos hacen falta para la meta de cada mes (META_MES, 150 €) con la cuota mensual. */
export async function resumenSocios(env) {
  const { socios, nombres } = await sociosActivos(env).catch(() => ({ socios: 0, nombres: [] }));
  const meta = sociosParaPagar(META_MES);
  let fundadores = null;
  if (env.DB) {
    await tablasCampana(env);
    const { results } = await env.DB.prepare(`SELECT CASE WHEN p.publico = 1 AND s.oculto = 0 THEN s.nombre END AS nombre
      FROM socios_primer_pago p JOIN socios s ON p.id = s.id WHERE s.prueba = 0 ORDER BY p.numero LIMIT ?1`).bind(meta).all();
    fundadores = { total: results.length, nombres: results.map(f => f.nombre).filter(Boolean) };
  }
  return { socios, meta, meta_euros: META_MES, cuota: CUOTAS, nombres, fundadores, stripe: estadoStripe(env), demo: env.ENTORNO === 'dev' };
}

async function alta(request, env) {
  if (!estadoStripe(env)) return json({ ok: false, error: 'El pago con tarjeta aún no está disponible.' }, 503);
  const o = request.headers.get('origin');
  if (o && o !== new URL(request.url).origin && o !== SITIO) return json({ ok: false, error: 'La petición tiene que salir de la propia página.' }, 400);
  let c = {};
  try { c = (await request.json()) ?? {}; } catch { /* vacío */ }
  const plan = c.plan === 'mes' || c.plan === 'ano' ? c.plan : null;
  if (!plan) return json({ ok: false, error: 'Elige la cuota: 3 € al mes o 30 € al año.' }, 400);
  if (c.persona !== true) return json({ ok: false, error: 'Ser socio es solo para personas: marca que pagas a título personal.' }, 400);
  const s = await stripeCheckout(env, camposSocio(plan, c.fundador === true));
  let url = null;
  try { const u = new URL(s?.url ?? ''); if (u.protocol === 'https:' && u.hostname === 'checkout.stripe.com') url = u.href; } catch { /* sin URL */ }
  if (!url || s.livemode !== !modoPruebas(env)) return json({ ok: false, error: 'No se ha podido abrir el pago. Inténtalo de nuevo.' }, 503);
  if (env.DB && s.livemode) {
    try {
      await tablasCampana(env);
      await env.DB.prepare('INSERT INTO socios_uso (dia, inicios) VALUES (?1, 1) ON CONFLICT(dia) DO UPDATE SET inicios = inicios + 1')
        .bind(new Date().toISOString().slice(0, 10)).run();
    } catch { console.warn('No se pudo contar el inicio de la cuota'); }
  }
  return json({ ok: true, url });
}

export async function rutasSocios(request, env, url) {
  // Solo cuenta la página de alta abierta, no el contador de portada ni la vuelta de Stripe.
  if (url.pathname === '/api/socios/vista' && request.method === 'POST') {
    if (url.origin !== SITIO || request.headers.get('origin') !== SITIO || url.search || request.body) return new Response(null, { status: 400 });
    if (env.DB && request.headers.get('DNT') !== '1' && request.headers.get('Sec-GPC') !== '1') {
      await tablasCampana(env);
      await env.DB.prepare('INSERT INTO socios_uso (dia, vistas) VALUES (?1, 1) ON CONFLICT(dia) DO UPDATE SET vistas = vistas + 1')
        .bind(new Date().toISOString().slice(0, 10)).run();
    }
    return new Response(null, { status: 204 });
  }
  if (url.pathname === '/api/socios' && request.method === 'GET') return json(await resumenSocios(env), 200, 'public, max-age=300');
  if (url.pathname === '/api/socios/alta' && request.method === 'POST') return alta(request, env);
  return null;
}
