// Izquierda, centro y derecha en las noticias. Lo usan la página de noticias (src/lib/noticias-html.ts) y los ficheros
// del MCP (src/lib/mcp-apartados.ts), para que los dos canales cuenten igual.
//
// Los lados son los tramos de la escala del CIS por audiencia: menos de 4,6 es izquierda, de 4,6 a 6,4 centro y más
// de 6,4 derecha (los mismos cortes que `leaning` en ingest/noticias/medios.py). No hay colores de partido: el lado
// es la posición del medio en la escala que le da su propia audiencia, no una valoración de la web.

export type Lado = 'izquierda' | 'centro' | 'derecha';
export const LADOS: Lado[] = ['izquierda', 'centro', 'derecha'];
export const CORTE_IZQUIERDA = 4.6;
export const CORTE_DERECHA = 6.4;

export function ladoDe(score: unknown): Lado | null {
  if (typeof score !== 'number' || !Number.isFinite(score)) return null;
  return score < CORTE_IZQUIERDA ? 'izquierda' : score > CORTE_DERECHA ? 'derecha' : 'centro';
}

export interface Recuento { izquierda: number; centro: number; derecha: number; sin_dato: number }

/** Cuántos medios de la lista hay en cada lado. */
export function mediosPorLado(outlets: any[]): Recuento {
  const r: Recuento = { izquierda: 0, centro: 0, derecha: 0, sin_dato: 0 };
  for (const o of outlets) r[ladoDe(o?.leaning_score) ?? 'sin_dato']++;
  return r;
}

/** Los medios distintos que cuentan una noticia (también las cabeceras que repiten el mismo titular). */
export function mediosDeHistoria(story: any): string[] {
  return [...new Set<string>((story?.items ?? []).flatMap((it: any) => [it.outlet, ...(it.also_in ?? [])]))];
}

/** Cuántos de los medios que cuentan una noticia están en cada lado. */
export function ladosDeHistoria(story: any, byId: Map<string, any>): Recuento {
  return mediosPorLado(mediosDeHistoria(story).map((id) => byId.get(id) ?? {}));
}

/** «dos» si la cuentan medios de la izquierda y de la derecha; «uno» si, con tres medios con nota o más, falta uno de los dos. */
export function cobertura(r: Recuento): 'dos' | 'uno' | '' {
  if (r.izquierda > 0 && r.derecha > 0) return 'dos';
  return r.izquierda + r.centro + r.derecha >= 3 && (r.izquierda === 0 || r.derecha === 0) ? 'uno' : '';
}

// --- Puntos ciegos -------------------------------------------------------------------------------------------------

const VACIAS = new Set(`a al algo ante antes asi aun aunque bajo bien cada casi como con contra cual cuando de del desde donde dos
durante el ella ellas ellos en entre era es esa ese eso esta este esto fue ha han hasta hay hoy la las le les lo los mas me mientras muy
ni no nos o otra otro para pero poco por porque que quien se sea segun ser si sin sobre solo son su sus tambien tanto tiene tienen
toda todo tras un una uno unos unas y ya ano anos dia dias hace hacer puede pueden sera tras dice asegura afirma pide tres ultima hora
directo video fotos noticias nuevo nueva primer primera vez despues tiene tras sobre segun`.split(/\s+/));
const norma = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const raices = (titulo: string): Set<string> =>
  new Set((norma(titulo).match(/[a-z0-9ñ]+/g) ?? []).filter((w) => w.length > 3 && !VACIAS.has(w)).map((w) => (/^\d+$/.test(w) ? w : w.slice(0, 6))));

export interface PuntoCiego {
  id: string; title: string; topic: string; last_seen: string;
  /** El lado del que no hay ningún medio. */
  falta: 'izquierda' | 'derecha';
  medios: string[]; nacionales: number; lados: Recuento;
  /** Qué parte de los medios del otro lado la cuentan: ordena la lista corrigiendo por cuántos medios sigue la web en cada lado. */
  peso: number;
}

export const PUNTOS_CIEGOS = {
  horas: 48, minNacionales: 3, porLado: 3, margenHoras: 12,
  explicacion: 'Noticias de las últimas 48 horas que cuentan tres medios nacionales o más y ningún medio de un lado (izquierda: menos de 4,6 en la escala del CIS; derecha: más de 6,4). Antes de marcarla se comprueba que ningún titular de ese lado, publicado entre 12 horas antes y 12 horas después, comparta dos o más de las palabras que repiten sus titulares. Se ordenan por la parte de los medios del otro lado que la cuentan, porque la web sigue más medios a la derecha que a la izquierda. Puede ser un fallo de agrupación, no un silencio.',
};

/**
 * Noticias que no cuenta ningún medio de un lado. `titulares` son todos los titulares recogidos (data/noticias/titulares.json):
 * con ellos se descartan las que sí cuenta ese lado aunque el agrupador no haya juntado su titular.
 */
export function puntosCiegos(stories: any[], titulares: any[], outlets: any[], ahora = Date.now()): { izquierda: PuntoCiego[]; derecha: PuntoCiego[] } {
  const byId = new Map<string, any>(outlets.map((o) => [o.id, o]));
  const total = mediosPorLado(outlets);
  const recientes = Math.max(...stories.map((s) => Date.parse(s.last_seen)).filter(Number.isFinite), 0);
  const desde = Math.min(ahora, recientes || ahora) - PUNTOS_CIEGOS.horas * 3600_000;
  const delLado = (lado: Lado) => titulares.filter((t) => ladoDe(byId.get(t.outlet)?.leaning_score) === lado)
    .map((t) => ({ hora: Date.parse(t.published_at), raices: raices(String(t.title ?? '')) }));
  const otros = { izquierda: delLado('izquierda'), derecha: delLado('derecha') };
  const out: { izquierda: PuntoCiego[]; derecha: PuntoCiego[] } = { izquierda: [], derecha: [] };
  for (const s of stories) {
    if (!(Date.parse(s.last_seen) >= desde)) continue;
    const ids = mediosDeHistoria(s);
    const conNota = ids.map((id) => byId.get(id)).filter((o) => ladoDe(o?.leaning_score));
    const nacionales = conNota.filter((o) => o.scope === 'nacional').length;
    if (nacionales < PUNTOS_CIEGOS.minNacionales) continue;
    const lados = mediosPorLado(conNota);
    for (const falta of ['izquierda', 'derecha'] as const) {
      if (lados[falta] > 0) continue;
      const otro = falta === 'izquierda' ? 'derecha' : 'izquierda';
      // Palabras que repiten al menos la mitad de sus titulares: lo que identifica el hecho.
      const cuenta = new Map<string, number>();
      for (const it of s.items) for (const r of raices(it.title)) cuenta.set(r, (cuenta.get(r) ?? 0) + 1);
      const claves = new Set([...cuenta].filter(([, n]) => n >= Math.max(2, s.items.length / 2)).map(([r]) => r));
      const ini = Date.parse(s.first_seen) - PUNTOS_CIEGOS.margenHoras * 3600_000;
      const fin = Date.parse(s.last_seen) + PUNTOS_CIEGOS.margenHoras * 3600_000;
      const contada = claves.size < 2 || otros[falta].some((t) => t.hora >= ini && t.hora <= fin && [...claves].filter((r) => t.raices.has(r)).length >= 2);
      if (contada) continue;
      out[falta].push({
        id: s.id, title: s.title, topic: s.topic, last_seen: s.last_seen, falta,
        medios: conNota.slice().sort((a, b) => a.leaning_score - b.leaning_score).map((o) => o.name), nacionales, lados,
        peso: total[otro] ? lados[otro] / total[otro] : 0,
      });
    }
  }
  for (const k of ['izquierda', 'derecha'] as const) out[k].sort((a, b) => b.peso - a.peso || b.nacionales - a.nacionales || (a.last_seen < b.last_seen ? 1 : -1));
  return out;
}
