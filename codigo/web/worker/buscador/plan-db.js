// Tablas exclusivas de planes: no contienen texto de preguntas ni credenciales.
const listas = new WeakSet();
export const errorPlan = (status, code, message) => Object.assign(new Error(message), { status, code });
export const ahora = () => Date.now();
export async function tablasPlan(env) {
  if (!env.DB) throw errorPlan(503, 'planes_no_disponibles', 'El control de consumo no está disponible.');
  if (listas.has(env.DB)) return;
  await env.DB.batch([
    `CREATE TABLE IF NOT EXISTS buscador_plan_reservas (
      id TEXT PRIMARY KEY, owner TEXT NOT NULL, solicitud_id TEXT NOT NULL, periodo TEXT NOT NULL,
      dia TEXT NOT NULL, mes TEXT NOT NULL, estado TEXT NOT NULL DEFAULT 'reservada',
      cuota INTEGER NOT NULL DEFAULT 1, llamadas INTEGER NOT NULL DEFAULT 1,
      coste_microusd INTEGER NOT NULL, coste_estimado INTEGER NOT NULL, coste_saldo INTEGER, coste_confirmado INTEGER NOT NULL DEFAULT 0,
      input_tokens INTEGER NOT NULL DEFAULT 0, output_tokens INTEGER NOT NULL DEFAULT 0,
      cache_creation_input_tokens INTEGER NOT NULL DEFAULT 0, cache_read_input_tokens INTEGER NOT NULL DEFAULT 0,
      modelo TEXT NOT NULL, creado_el INTEGER NOT NULL, terminado_el INTEGER,
      UNIQUE(owner, solicitud_id))`,
    'CREATE INDEX IF NOT EXISTS buscador_plan_reservas_owner ON buscador_plan_reservas(owner, periodo)',
    'CREATE INDEX IF NOT EXISTS buscador_plan_reservas_mes ON buscador_plan_reservas(mes)',
    'CREATE INDEX IF NOT EXISTS buscador_plan_reservas_dia ON buscador_plan_reservas(dia)',
    `CREATE TABLE IF NOT EXISTS buscador_plan_clientes (
      owner TEXT PRIMARY KEY, stripe_customer TEXT UNIQUE NOT NULL, creado_el INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS buscador_plan_suscripciones (
      subscription TEXT PRIMARY KEY, owner TEXT NOT NULL, customer TEXT NOT NULL, estado TEXT NOT NULL,
      price TEXT, periodo_inicio INTEGER NOT NULL DEFAULT 0, periodo_fin INTEGER NOT NULL DEFAULT 0,
      pro_hasta INTEGER NOT NULL DEFAULT 0, cancelar_al_final INTEGER NOT NULL DEFAULT 0,
      actualizado_el INTEGER NOT NULL)`,
    'CREATE INDEX IF NOT EXISTS buscador_plan_sub_owner ON buscador_plan_suscripciones(owner)',
    `CREATE TABLE IF NOT EXISTS buscador_plan_checkout (
      owner TEXT PRIMARY KEY, session_id TEXT, url TEXT, estado TEXT NOT NULL, caduca INTEGER NOT NULL,
      clave TEXT NOT NULL, creado_el INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS buscador_plan_eventos (
      event_id TEXT PRIMARY KEY, tipo TEXT NOT NULL, estado TEXT NOT NULL, token TEXT NOT NULL,
      lease_hasta INTEGER NOT NULL, creado_el INTEGER NOT NULL, terminado_el INTEGER)`,
    `CREATE TABLE IF NOT EXISTS buscador_plan_locks (clave TEXT PRIMARY KEY, token TEXT NOT NULL, hasta INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS buscador_plan_acciones (clave TEXT PRIMARY KEY, n INTEGER NOT NULL)`,
  ].map(sql => env.DB.prepare(sql)));
  // Un Worker anterior puede seguir escribiendo durante el despliegue. Sus filas
  // conservan el coste histórico como saldo mediante COALESCE.
  const tieneSaldo = async () => (await env.DB.prepare('PRAGMA table_info(buscador_plan_reservas)').all()).results.some(c => c.name === 'coste_saldo');
  if (!await tieneSaldo()) {
    try { await env.DB.prepare('ALTER TABLE buscador_plan_reservas ADD COLUMN coste_saldo INTEGER').run(); }
    catch (e) { if (!await tieneSaldo()) throw e; }
  }
  listas.add(env.DB);
}
export function validarOwner(identity) {
  const owner = identity?.owner;
  if (typeof owner !== 'string' || !/^[ug]:[A-Za-z0-9_-]{8,100}$/.test(owner) ||
      (owner.startsWith('u:') && identity.usuario?.id !== owner.slice(2))) {
    throw errorPlan(401, 'sesion_necesaria', 'Abre una sesión del buscador para continuar.');
  }
  return owner;
}
export async function usuarioActivo(env, owner) {
  if (!owner.startsWith('u:')) return false;
  return Boolean(await env.DB.prepare('SELECT id FROM buscador_usuarios WHERE id = ?1 AND eliminando = 0').bind(owner.slice(2)).first());
}
// Cerrojado por propietario: serializa Checkout, conciliación y borrado. El token
// sirve de valla: un proceso que agotó su lease no puede escribir después de otro.
export async function tomarLock(env, clave, duracion = 60_000) {
  const token = crypto.randomUUID(), t = ahora();
  const r = await env.DB.prepare(`INSERT INTO buscador_plan_locks(clave,token,hasta) VALUES (?1,?2,?3)
    ON CONFLICT(clave) DO UPDATE SET token=excluded.token,hasta=excluded.hasta WHERE hasta < ?4 RETURNING token`)
    .bind(clave, token, t + duracion, t).first();
  if (!r) throw errorPlan(409, 'operacion_en_curso', 'Hay otra operación de tu plan en curso. Inténtalo en unos segundos.');
  return { clave, token };
}
export async function comprobarLock(env, lock) {
  if (!await env.DB.prepare('SELECT token FROM buscador_plan_locks WHERE clave=?1 AND token=?2 AND hasta>=?3').bind(lock.clave, lock.token, ahora()).first()) {
    throw errorPlan(503, 'operacion_caducada', 'La operación ha tardado demasiado. Vuelve a intentarlo.');
  }
}
export async function soltarLock(env, lock) {
  await env.DB.prepare('DELETE FROM buscador_plan_locks WHERE clave=?1 AND token=?2').bind(lock.clave, lock.token).run();
}
