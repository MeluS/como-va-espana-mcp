/** La compilación y la ingesta leen las mismas series; nunca confían en un titular guardado. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { generatePortada, TEMPLATES } from './titular.ts';
import type { EditorialInputs, EditorialSeries, EditorialSeen, PortadaSummary } from './titular.ts';

export function readEditorialJson<T>(file: string, fallback: T): T {
  try { return JSON.parse(readFileSync(file, 'utf8')) as T; }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return fallback;
    throw error; // Un fichero roto no se convierte en evidencia válida por omisión.
  }
}

export function readPortadaInputs(dataDir: string): EditorialInputs {
  const raw = readEditorialJson<any>(join(dataDir, 'catalog.json'), []);
  const catalog = Array.isArray(raw) ? raw : raw.indicators ?? [];
  const series: EditorialInputs['series'] = {}, history: EditorialInputs['history'] = {}, advances: EditorialInputs['advances'] = {};
  for (const id of Object.keys(TEMPLATES)) {
    series[id] = readEditorialJson(join(dataDir, 'series', `${id}.json`), null);
    history[id] = readEditorialJson(join(dataDir, 'historial', `${id}.json`), null);
    advances[id] = readEditorialJson(join(dataDir, 'adelantos', `${id}.json`), null);
  }
  return {
    catalog, series, history, advances,
    seen: readEditorialJson<any>(join(dataDir, 'ia', 'estado.json'), {}).indicadores ?? {},
    releases: readEditorialJson<any>(join(dataDir, 'calendario', 'ultimas.json'), {}).publicaciones ?? [],
    quality: Object.fromEntries(['frescura', 'calidad', 'contraste', 'produccion'].map(name =>
      [name, readEditorialJson(join(dataDir, 'calidad', `${name}.json`), null)])),
  };
}

export function loadPortada(dataDir: string, now = new Date()): PortadaSummary {
  try { return generatePortada(readPortadaInputs(dataDir), now); }
  catch { return generatePortada({ catalog: [], series: {} }, now); }
}

/** Conserva la primera observación y registra el valor para reconocer revisiones posteriores.
 * La carga inicial sin historial no atribuye a hoy la publicación de todo el catálogo.
 */
export function nextObservedState(dataDir: string, now = new Date()): { indicadores: Record<string, EditorialSeen> } {
  const raw = readEditorialJson<any>(join(dataDir, 'catalog.json'), []);
  const catalog = Array.isArray(raw) ? raw : raw.indicators ?? [];
  const previous = readEditorialJson<any>(join(dataDir, 'ia', 'estado.json'), { indicadores: {} });
  const records = { ...previous.indicadores } as Record<string, EditorialSeen>;
  for (const ind of catalog) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(ind.id)) continue;
    const series = readEditorialJson<EditorialSeries | null>(join(dataDir, 'series', `${ind.id}.json`), null);
    const latest = series?.points?.at(-1);
    if (!latest || !Number.isFinite(latest.v) || typeof latest.t !== 'string') continue;
    const old = records[ind.id];
    if (!old) {
      // Un indicador que la web añade hoy no es un dato que la fuente publique hoy: entra sin fecha de observación.
      records[ind.id] = { t: latest.t, v: latest.v, visto: null };
    } else if (old.t !== latest.t) {
      records[ind.id] = { t: latest.t, v: latest.v, visto: now.toISOString() };
    } else {
      records[ind.id] = { ...old, v: latest.v };
      // El historial de fuente conserva antes/después; esto solo registra cuándo lo observó el lector.
      if (typeof old.v === 'number' && old.v !== latest.v) {
        records[ind.id].revisado = now.toISOString();
        records[ind.id].anterior = old.v;
      }
    }
  }
  return { ...previous, indicadores: records };
}
