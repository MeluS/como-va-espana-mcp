/** Un único instante por compilación para todo lo que decide qué titulares están vigentes.
 *
 * Auditoría del 8-12-2026: una compilación generó el JSON del MCP a las 23:55:51 UTC y la portada a las
 * 00:00:02; dos titulares caducaron entre un paso y otro y las dos superficies no contaban lo mismo. Cada
 * consumidor (portada, boletín, MCP) leía su propio reloj. Ahora todos leen este, que se fija una sola vez
 * (astro.config.mjs lo deja en el entorno al arrancar, así que vale también si la compilación reparte el
 * trabajo en varios procesos). La vigencia real, a la hora de la consulta, la siguen aplicando el navegador
 * (src/scripts/titulares.ts) y el MCP (worker/mcp/titulares-portada.js).
 *
 * `CVE_INSTANTE_COMPILACION` admite una fecha ISO para reproducir una compilación de otro momento en las pruebas.
 */
export const CLAVE_INSTANTE = 'CVE_INSTANTE_COMPILACION';

export function instanteCompilacion(): Date {
  let raw = process.env[CLAVE_INSTANTE];
  if (!raw) raw = process.env[CLAVE_INSTANTE] = new Date().toISOString();
  const d = new Date(raw);
  if (!Number.isFinite(d.getTime())) throw new Error(`${CLAVE_INSTANTE} no es una fecha: ${raw}`);
  return d;
}
