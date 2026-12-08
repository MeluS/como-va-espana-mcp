const UA = "comovaespana-ingest/0.1 (+https://xn--comovaespaa-beb.es)";

/** fetch con reintentos y espera exponencial. */
export async function get(url: string, tries = 4): Promise<Response> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": UA, accept: "application/json, text/csv;q=0.9, */*;q=0.5" },
        signal: AbortSignal.timeout(300_000),
      });
      if (res.ok) return res;
      if (res.status < 500 && res.status !== 429) {
        throw new Error(`HTTP ${res.status} en ${url}`);
      }
      last = new Error(`HTTP ${res.status} en ${url}`);
    } catch (e) {
      last = e;
      if (e instanceof Error && /HTTP 4\d\d/.test(e.message) && !/HTTP 429/.test(e.message)) throw e;
    }
    await new Promise((r) => setTimeout(r, 1500 * 2 ** i));
  }
  throw last;
}

export async function getJson<T = any>(url: string, tries = 3): Promise<T> {
  // Algunas respuestas grandes llegan cortadas: se reintenta si el JSON no es válido.
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      return (await (await get(url)).json()) as T;
    } catch (e) {
      last = e;
      if (i < tries - 1) await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
    }
  }
  throw last;
}

export async function getText(url: string, encoding = "utf-8"): Promise<string> {
  const buf = await (await get(url)).arrayBuffer();
  return new TextDecoder(encoding).decode(buf);
}
