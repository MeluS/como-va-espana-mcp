// Cada conexión comparte este saldo entre los procesos del Worker durante el mismo minuto.
export const PRESUPUESTO_MCP = Object.freeze({ porMinuto: 450, costeExterna: 6 });

// Límites por operación.
export const MAX_ENTRADA = 64 * 1024;
export const MAX_RESPUESTA = 512 * 1024;
export const MAX_TEXTO = 70_000;
export const MAX_SUBCONSULTAS = 12;
export const MAX_BYTES_EXTERNOS = 6 * 1024 * 1024;
export const MAX_TIEMPO = 12_000;
export class CuerpoGrande extends Error {}

/** Lee por bloques y cancela antes de acumular más de max bytes, también sin Content-Length. */
export async function leerAcotado(r, max, consumir = () => {}) {
  if (Number(r.headers.get('content-length')) > max) { await r.body?.cancel(); throw new CuerpoGrande(); }
  if (!r.body) return new Uint8Array();
  const lector = r.body.getReader();
  const trozos = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await lector.read();
      if (done) break;
      total += value.byteLength;
      if (total > max) throw new CuerpoGrande();
      consumir(value.byteLength);
      trozos.push(value);
    }
  } catch (e) { await lector.cancel().catch(() => {}); throw e; }
  finally { lector.releaseLock(); }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const t of trozos) { bytes.set(t, offset); offset += t.byteLength; }
  return bytes;
}

/** LRU con coste estimado de memoria explícito; no pretende medir el heap de V8. */
export class CacheBytes {
  constructor(maxBytes, maxEntradas = 48) { this.maxBytes = maxBytes; this.maxEntradas = maxEntradas; this.bytes = 0; this.entradas = new Map(); }
  get(clave) {
    const e = this.entradas.get(clave);
    if (!e) return undefined;
    this.entradas.delete(clave); this.entradas.set(clave, e);
    return e.valor;
  }
  set(clave, valor, bytes) {
    const anterior = this.entradas.get(clave);
    if (anterior) { this.bytes -= anterior.bytes; this.entradas.delete(clave); }
    if (bytes > this.maxBytes) return;
    while (this.entradas.size && (this.bytes + bytes > this.maxBytes || this.entradas.size >= this.maxEntradas)) {
      const [k, e] = this.entradas.entries().next().value;
      this.entradas.delete(k); this.bytes -= e.bytes;
    }
    this.entradas.set(clave, { valor, bytes }); this.bytes += bytes;
  }
}
