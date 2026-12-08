// Índice Inmobiliario Fotocasa: el precio medio del alquiler anunciado. Es la referencia de la web para el alquiler
// (decisión de Daniel, 3-12-2026). El dato oficial del SERPAVI, que llega con unos dos años de retraso, se menciona
// al lado. Se reproduce con permiso por escrito de Fotocasa (3-12-2026): solo en la web, siempre con la fuente, el
// periodo y el enlace a Fotocasa Maps. No va a /datos/ ni al servidor MCP.
import { readData } from './data';
import { loadMunicipios } from './municipios-data';
import { CCAA_PROV } from './territories';

export type FcMuni = { t: string; v: number; ya: number | null; n: string; cap: 1 | 0 };
export const FC_NAME = 'Índice Inmobiliario Fotocasa';

const key = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// «Palma de Mallorca», «Donostia - San Sebastián», «Alicante / alacant», «Madrid capital»: cada trozo por separado.
const parts = (s: string) => s.replace(/ capital$/i, '').split(/\s*[/-]\s*|\s+-\s+/).map(key).filter((x) => x.length > 2);

let cache: { fc: any; meses: any[]; url: string; muni: Record<string, FcMuni> } | null = null;
export function loadFotocasa() {
  if (cache) return cache;
  const fc = readData<any>('vivienda/alquiler-anuncio-fotocasa.json');
  const meses: any[] = fc?.meses ?? [];
  // Municipios que trae la nota del último mes con detalle (capitales y listas de los más caros, baratos...),
  // con su código del INE: el que tiene ese nombre en esa provincia.
  const det = [...meses].reverse().find((m) => m.capitales?.length);
  const byProv = new Map<string, { code: string; keys: string[] }[]>();
  for (const r of loadMunicipios().rows) {
    const pv = r[0].slice(0, 2);
    if (!byProv.has(pv)) byProv.set(pv, []);
    byProv.get(pv)!.push({ code: r[0], keys: [key(r[1]), ...parts(r[1])] });
  }
  const muni: Record<string, FcMuni> = {};
  for (const lista of ['capitales', 'municipios_mas_caros', 'municipios_mas_baratos', 'municipios_mas_suben', 'municipios_menos_suben']) {
    for (const r of det?.[lista] ?? []) {
      if (r.v == null || !r.prov) continue;
      const want = [key(r.nombre.replace(/ capital$/i, '')), ...parts(r.nombre)];
      const cands = byProv.get(r.prov) ?? [];
      const hit = cands.find((c) => c.keys[0] === want[0]) ?? cands.find((c) => want.some((w) => c.keys.includes(w)))
        ?? cands.find((c) => want.some((w) => c.keys[0].startsWith(`${w} `)))
        // «Palma de Mallorca» es el municipio «Palma»: solo para las capitales, que son una por provincia.
        ?? (lista === 'capitales' ? cands.find((c) => c.keys[0].length > 3 && want[0].startsWith(`${c.keys[0]} `)) : undefined);
      if (!hit || muni[hit.code]) continue;
      muni[hit.code] = { t: det.t, v: r.v, ya: r.interanual ?? null, n: r.nombre.replace(/ capital$/i, ''), cap: lista === 'capitales' ? 1 : 0 };
    }
  }
  return (cache = { fc, meses, url: fc?.fuente_url ?? 'https://www.fotocasa.es/es/maps/', muni });
}

/** Una comunidad de una sola provincia (Madrid, Asturias...) da lo mismo que su provincia: si a la tabla de
 * comunidades de un mes le falta (porque se descartó), vale la de provincias. */
export function fcValor(m: any, level: 'es' | 'ccaa' | 'prov', code = ''): number | undefined {
  if (level === 'es') return m.v;
  const v = m[level]?.[code];
  if (v != null || level !== 'ccaa') return v;
  const pv = CCAA_PROV[code];
  return pv?.length === 1 ? m.prov?.[pv[0]] : undefined;
}

/** Serie de un territorio: España (sin código), una comunidad o una provincia. */
export function fcSerie(level: 'es' | 'ccaa' | 'prov', code = ''): { t: string; v: number }[] {
  const { meses } = loadFotocasa();
  return meses.map((m) => ({ t: m.t, v: fcValor(m, level, code) })).filter((p): p is { t: string; v: number } => typeof p.v === 'number');
}

/** Variación interanual que publica Fotocasa en su nota del último mes con tablas, en %. */
export function fcInteranual(level: 'ccaa' | 'prov', code: string): number | null {
  const { meses } = loadFotocasa();
  const m = [...meses].reverse().find((x) => x[`${level}_var`]?.[code]?.interanual != null);
  return m ? m[`${level}_var`][code].interanual : null;
}
