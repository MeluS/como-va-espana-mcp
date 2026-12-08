// Datos de /inflacion/: el IPC de cada grupo en cada provincia y comunidad (INE), la cesta de cada tipo de
// hogar (EPF) y la inflación calculada para cada uno (ingest/scripts/inflacion_hogares.py).
import { loadCatalog, loadRegions, loadSeries, readData, placeName } from './data';

export const GRUPOS: { id: string; cod: string; short: string }[] = [
  { id: 'ipc-general', cod: '00', short: 'General' },
  { id: 'ipc-grupo-alimentos', cod: '01', short: 'Alimentos' },
  { id: 'ipc-grupo-vivienda', cod: '04', short: 'Vivienda y luz' },
  { id: 'ipc-grupo-transporte', cod: '07', short: 'Transporte' },
  { id: 'ipc-grupo-restaurantes', cod: '11', short: 'Bares y hoteles' },
  { id: 'ipc-grupo-alcohol-tabaco', cod: '02', short: 'Alcohol y tabaco' },
  { id: 'ipc-grupo-vestido', cod: '03', short: 'Ropa y calzado' },
  { id: 'ipc-grupo-hogar', cod: '05', short: 'Muebles y hogar' },
  { id: 'ipc-grupo-sanidad', cod: '06', short: 'Sanidad' },
  { id: 'ipc-grupo-comunicaciones', cod: '08', short: 'Teléfono e internet' },
  { id: 'ipc-grupo-ocio', cod: '09', short: 'Ocio y cultura' },
  { id: 'ipc-grupo-ensenanza', cod: '10', short: 'Enseñanza' },
  { id: 'ipc-grupo-seguros', cod: '12', short: 'Seguros y bancos' },
  { id: 'ipc-grupo-cuidado-personal', cod: '13', short: 'Cuidado personal' },
];

export const MESES_MAPA = 13;

type Level = 'ccaa' | 'prov';
export type MapaGrupo = { id: string; cod: string; short: string; name: string; es: Record<string, number>; ccaa: Record<string, Record<string, number>>; prov: Record<string, Record<string, number>> };
export type Mapa = { months: string[]; last: string; names: Record<Level, Record<string, string>>; groups: MapaGrupo[] };

let mapaCache: Mapa | null = null;
/** Último mes publicado en todas las provincias y los doce anteriores, para cada grupo. */
export function loadMapa(): Mapa | null {
  if (mapaCache) return mapaCache;
  const cat = loadCatalog();
  const names: Record<Level, Record<string, string>> = { ccaa: {}, prov: {} };
  const groups: MapaGrupo[] = [];
  let last = '';
  for (const g of GRUPOS) {
    const i = cat.find((x) => x.id === g.id);
    if (!i?.has_prov || !i.has_ccaa) continue;
    const lv = (l: Level) => {
      const out: Record<string, Record<string, number>> = {};
      for (const r of loadRegions(g.id, l)) {
        names[l][r.code] = placeName(r.name);
        for (const p of r.points) (out[p.t] ??= {})[r.code] = p.v;
      }
      return out;
    };
    const ccaa = lv('ccaa');
    const prov = lv('prov');
    const es = Object.fromEntries(loadSeries(g.id).points.map((p) => [p.t, p.v]));
    groups.push({ id: g.id, cod: g.cod, short: g.short, name: i.name.replace(/^IPC: /, ''), es, ccaa, prov });
    // El mes del mapa: el último con todas las provincias en el índice general.
    if (g.id === 'ipc-general') last = Object.keys(prov).filter((t) => Object.keys(prov[t]).length >= 50).sort().pop() ?? '';
  }
  if (!last || !groups.length) return null;
  const all = Object.keys(groups[0].prov).filter((t) => t <= last).sort();
  const months = all.slice(-MESES_MAPA);
  for (const g of groups) {
    const keep = <T,>(o: Record<string, T>) => Object.fromEntries(months.filter((t) => t in o).map((t) => [t, o[t]]));
    g.ccaa = keep(g.ccaa);
    g.prov = keep(g.prov);
    g.es = keep(g.es);
  }
  return (mapaCache = { months, last, names, groups });
}

export type Cesta = { key: string; name: string; cat: string; muestra: number; hogares: number; gasto_mes: number; pesos: Record<string, number> };
export type Cestas = { year: number; source: string; source_url: string; file_url: string; cats: { key: string; name: string }[]; groups: Cesta[] };
export type Hogares = { updated_at: string; last: string; cestas_year: number; source: string; source_url: string; epf_url: string; sin_subgrupo: string[]; oficial: { t: string; v: number }[]; rows: { key: string; name: string; cat: string; points: { t: string; v: number }[] }[] };

export const loadCestas = (): Cestas | null => readData<Cestas>('inflacion/cestas.json');
export const loadHogares = (): Hogares | null => readData<Hogares>('inflacion/hogares.json');

/** Gasto medio al mes de una cesta en cada uno de los 13 grupos, en euros. */
export function gastoPorGrupo(c: Cesta): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [s, w] of Object.entries(c.pesos)) out[s.slice(0, 2)] = (out[s.slice(0, 2)] ?? 0) + w * c.gasto_mes;
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Math.round(v)]));
}

/** Coste de vida según la vivienda (ingest/scripts/coste_vida.py): cálculo propio, va siempre marcado. */
export type CVFila = { t: string; ipc: number | null; alquiler: number | null; cuota: number | null; inquilino: number | null; comprador: number | null; propietario: number | null; cuota_eur: number | null; ipc_estado?: string };
export type CVProv = { name: string; inquilino: { ipc: number | null; alquiler: number | null; alquiler_m2: number | null; v: number | null }; comprador: { ipc: number | null; cuota: number | null; cuota_eur: number | null; v: number | null; hipotecas: number; pocas: boolean } };
export type CosteVida = {
  updated_at: string; epf_year: number; pesos: { inquilino: number; comprador: number }; cuota_base: number; gasto_hipoteca_mes: number; ventana_hipotecas: number;
  fuentes: { ipc: { name: string; url: string }; alquiler: { name: string; url: string }; hipotecas: { name: string; url: string; tipo_url: string; plazo_url: string }; epf: { name: string; url: string } };
  ultimo: { inquilino: string; comprador: string; hipotecas: string }; tipo: { t: string; v: number; antes: number | null }; plazo: { t: string; v: number };
  es: CVFila[]; prov: Record<string, CVProv>;
  idealista: { t: string; alquiler: number | null; url: string; fuente_url: string; inquilino: number | null; ipc: number | null; ipc_estado?: string | null; prov: Record<string, { alquiler: number | null; inquilino: number | null }> };
};
export const loadCosteVida = (): CosteVida | null => readData<CosteVida>('inflacion/coste-vida.json');
