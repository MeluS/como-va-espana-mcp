import { tablas, huella } from '../encuesta.js';
import { PRESUPUESTO_MCP } from './limites.js';

let lista = false;
let limpieza = -1;

/** Presupuesto atómico compartido entre procesos. Solo persiste una huella diaria con ámbito propio. */
export async function permitirMcp(env, request, peso = 1, ahora = Date.now()) {
  const ip = request.headers.get('cf-connecting-ip');
  if (!ip || ip === '127.0.0.1' || ip === '::1') return true;
  if (!env.DB) throw new Error('Falta el contador compartido MCP.');
  await tablas(env);
  if (!lista) {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS mcp_control (minuto INTEGER NOT NULL, huella TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (minuto, huella))').run();
    lista = true;
  }
  const minuto = Math.floor(ahora / 60_000);
  const dia = new Date(ahora).toISOString().slice(0, 10);
  const h = await huella(env, request, 'mcp', dia);
  // Una consulta denegada deja disponibles las unidades que aún caben en la ventana.
  const r = await env.DB.prepare(`INSERT INTO mcp_control (minuto, huella, n) VALUES (?1, ?2, ?3)
    ON CONFLICT(minuto, huella) DO UPDATE SET n = n + excluded.n
    WHERE n + excluded.n <= ?4 RETURNING n`).bind(minuto, h, peso, PRESUPUESTO_MCP.porMinuto).first();
  if (limpieza !== minuto) {
    await env.DB.prepare('DELETE FROM mcp_control WHERE minuto < ?1').bind(minuto).run();
    limpieza = minuto;
  }
  return r != null;
}
