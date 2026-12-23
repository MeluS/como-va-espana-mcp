const UA = "comovaespana-ingest/0.1 (+https://xn--comovaespaa-beb.es)";
const MAX_ESPERA = 120_000;

// `fetch` manda «accept-language: *» si no se le dice otra cosa, y desde diciembre de 2026 el servicio SDMX de la OCDE
// contesta a eso con un error 500 (con «en», o sin la cabecera, da el dato).
// La Seguridad Social elige el idioma de sus páginas por esa cabecera, y su caché devuelve a ratos la versión en inglés,
// con otros enlaces, a quien no lo pide. A las demás fuentes no se les cambia nada.
const IDIOMA: Record<string, string> = { "sdmx.oecd.org": "en", "www.seg-social.es": "es" };
export function cabeceras(url: string): Record<string, string> {
  const base = { "user-agent": UA, accept: "application/json, text/csv;q=0.9, */*;q=0.5" };
  const idioma = IDIOMA[new URL(url).hostname];
  return idioma ? { ...base, "accept-language": idioma } : base;
}

function esperaIndicada(valor: string | null): number {
  if (!valor) return 0;
  if (/^\d+$/.test(valor)) return Number(valor) * 1000;
  const fecha = Date.parse(valor);
  return Number.isFinite(fecha) ? Math.max(0, fecha - Date.now()) : 0;
}

export class ErrorHttp extends Error {
  readonly estado: number;
  readonly aplazado: boolean;

  constructor(estado: number, url: string, aplazado: boolean) {
    super(`HTTP ${estado} en ${url}`);
    this.estado = estado;
    this.aplazado = aplazado;
  }
}

// La conexión y la lectura comparten un máximo de peticiones. El INE puede
// pedir una sola lectura del JSON sin perder los reintentos de conexión.
async function descargar<T>(url: string, tries: number, leer: (r: Response) => Promise<T>, lecturas = tries): Promise<T> {
  let pendientes = lecturas;
  for (let i = 0; ; i++) {
    let espera = 1500 * 2 ** i;
    try {
      const res = await fetch(url, {
        headers: cabeceras(url),
        signal: AbortSignal.timeout(300_000),
      });
      if (res.ok) {
        pendientes--;
        return await leer(res);
      }
      await res.body?.cancel().catch(() => {});
      const minimo = esperaIndicada(res.headers.get("retry-after"));
      espera = Math.max(espera, minimo);
      throw new ErrorHttp(res.status, url, minimo > 0);
    } catch (e) {
      // Una espera larga queda para el siguiente ciclo, sin adelantarla.
      if (i + 1 >= tries || pendientes <= 0 || espera > MAX_ESPERA) throw e;
      if (e instanceof ErrorHttp && e.estado < 500 && e.estado !== 429 && e.estado !== 408) throw e;
    }
    await new Promise((r) => setTimeout(r, espera));
  }
}

export function get(url: string, tries = 4): Promise<Response> {
  return descargar(url, tries, async (r) => r);
}

export function getJson<T = any>(url: string, tries = 3): Promise<T> {
  // Algunas respuestas grandes llegan cortadas. Repetir la lectura sin
  // multiplicar los cuatro intentos de red por el número de lecturas.
  return descargar(url, 4, (r) => r.json() as Promise<T>, tries);
}

export async function getText(url: string, encoding = "utf-8"): Promise<string> {
  const buf = await (await get(url)).arrayBuffer();
  return new TextDecoder(encoding).decode(buf);
}
