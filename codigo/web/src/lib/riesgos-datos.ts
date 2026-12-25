// Los datos de los riesgos naturales que leen la página, su buscador de municipios y el MCP (/mcp-datos/).
import { loadRegions, placeName, PROVINCIAS, readData } from './data';
import type { DatosDanos, DatosZonas } from './riesgos-naturales';

type Fichero = { fuente: string; url: string; actualizada: string; total: { '100': number; '500': number }; municipios: Record<string, [number, number, number]> };

export function danosNaturales(): DatosDanos {
  const D = readData<DatosDanos>('medio-ambiente/riesgos-naturales.json');
  if (!D) throw new Error('Falta data/medio-ambiente/riesgos-naturales.json (ingest/scripts/estadisticas_publicas.py)');
  return D;
}

let zonas: DatosZonas | null = null;
export function zonasInundables(): DatosZonas {
  if (zonas) return zonas;
  const D = readData<Fichero>('medio-ambiente/zonas-inundables.json');
  if (!D) throw new Error('Falta data/medio-ambiente/zonas-inundables.json (ingest/scripts/zonas_inundables.py)');
  const anio = D.actualizada.slice(0, 4);
  const nombres = new Map(loadRegions('poblacion', 'muni').map((r) => [r.code, placeName(r.name)]));
  const quinientos = new Map(loadRegions('poblacion-zona-inundable-500', 'prov').map((r) => [r.code, r.points.at(-1)!.v]));
  // Los habitantes de la provincia, del mismo año que el mapa. Si ese año no está, sin porcentaje: nunca 0 %.
  const poblacion = new Map(loadRegions('poblacion', 'prov').map((r) => [r.code, r.points.filter((p) => p.t.startsWith(anio)).at(-1)?.v ?? 0]));
  zonas = {
    fuente: D.fuente, url: D.url, actualizada: D.actualizada, total: D.total,
    provincias: loadRegions('poblacion-zona-inundable', 'prov').map((r) => {
      const n100 = r.points.at(-1)!.v, hab = poblacion.get(r.code) ?? 0;
      return { c: r.code, nombre: PROVINCIAS[r.code] ?? placeName(r.name), n100, n500: quinientos.get(r.code) ?? 0, hab, pct: hab ? (100 * n100) / hab : null };
    }).sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1)),
    municipios: Object.entries(D.municipios).map(([c, [n100, n500, hab]]) => ({ c, nombre: nombres.get(c) ?? c, provincia: PROVINCIAS[c.slice(0, 2)] ?? '', n100, n500, hab }))
      .sort((a, b) => b.n100 - a.n100 || b.n500 - a.n500),
  };
  return zonas;
}
