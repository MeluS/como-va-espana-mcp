// Junta en una sola tabla el último dato de cada municipio. Solo se usa al construir la web.
import fs from 'node:fs';
import path from 'node:path';
import { loadRegions, loadSeries, placeName, PROVINCIAS, type Region } from './data';
import { periodLabel } from './format';
import { loadBarrios } from './barrios';
import { territoryHref } from './territories';
import { slugOf, muniHref, hasPage, valueOf, MUNI_COLS, type MuniMeta, type MuniRow, type Metric } from './municipios';
import type { Point } from './format';

let cache: { rows: MuniRow[]; meta: MuniMeta } | null = null;

export function loadMunicipios(): { rows: MuniRow[]; meta: MuniMeta } {
  if (cache) return cache;
  const rows = new Map<string, MuniRow>();
  const row = (r: Region) => {
    if (!rows.has(r.code)) rows.set(r.code, [r.code, placeName(r.name), ...Array<number | null>(MUNI_COLS - 2).fill(null)]);
    return rows.get(r.code)!;
  };
  const t: Record<string, string> = {};
  const tr: Record<string, string> = {};
  const es: Record<string, number | null> = {};
  const st: Record<string, string> = {};
  // El último periodo es el que tiene la mayoría: los municipios que se quedaron en uno anterior van sin dato.
  const lastOf = (regs: Region[]) => { const c = new Map<string, number>(); for (const r of regs) { const p = r.points[r.points.length - 1].t; c.set(p, (c.get(p) ?? 0) + 1); } return [...c.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? ''; };
  const put = (id: string, k: string, col: number, prev?: { col: number; t: (last: string) => string; k: string }) => {
    const regs = loadRegions(id, 'muni');
    if (!regs.length) return;
    const last = lastOf(regs);
    t[k] = periodLabel(last);
    tr[k] = last;
    // El dato municipal de un año es el censo a 1 de enero: si la serie nacional va por trimestres, le corresponde el primero.
    const serie = loadSeries(id);
    const national = serie.points;
    if (serie.estado?.[last]) st[k] = serie.estado[last];
    es[k] = (national.find((p) => p.t === last) ?? national.find((p) => p.t === `${last}-Q1`))?.v ?? null;
    const before = prev?.t(last);
    if (prev && before) t[prev.k] = periodLabel(before);
    for (const r of regs) {
      const p = r.points[r.points.length - 1];
      if (p.t !== last) continue;
      const x = row(r);
      (x[col] as number | null) = p.v;
      if (prev && before) (x[prev.col] as number | null) = r.points.find((q) => q.t === before)?.v ?? null;
    }
  };
  put('poblacion', 'pob', 2, { col: 3, k: 'pob10', t: (l) => String(Number(l) - 10) });
  put('paro-registrado', 'paro', 4, { col: 5, k: 'paroPrev', t: (l) => `${Number(l.slice(0, 4)) - 1}${l.slice(4)}` });
  put('renta-media', 'renta', 6);
  put('renta-hogar', 'rentaHogar', 7);
  put('gini-renta', 'gini', 16);
  put('renta-p80-p20', 'p8020', 17);
  put('alquiler-medio', 'alqMes', 8);
  put('alquiler-m2', 'alqM2', 9);
  // Valor tasado de la vivienda libre (Ministerio de Vivienda), municipios de más de 25.000 habitantes, por trimestre.
  put('precio-vivienda-m2', 'vtas', 33);
  // Precio medio escriturado ante notario en el año (INE, Indicadores Urbanos), municipios de más de 20.000 habitantes.
  put('precio-compraventa-vivienda', 'escr', 36);
  put('sueldo-alcalde', 'alc', 37);
  // Tasa de paro estimada por el INE (Indicadores Urbanos), municipios de más de 20.000 habitantes, una al año.
  put('tasa-paro-municipios', 'tparo', 38);
  // Compraventas del trimestre (Ministerio de Vivienda, notarios): en viviendas (columna 35) y por 1.000 habitantes (34).
  put('transacciones-vivienda', 'compr', 35);
  put('criminalidad-tasa', 'crim', 10);
  put('viviendas-turisticas-pct', 'tur', 11);
  put('edad-media', 'edad', 12);
  put('mayores-65-pct', 'may65', 13);
  put('menores-16-pct', 'men16', 14);
  put('poblacion-nacida-extranjero', 'extr', 15);
  // Saldo con el extranjero y españoles en el extranjero: en personas (columna `abs`) y por 1.000 habitantes, para comparar.
  put('migracion-exterior', 'migr', 19);
  put('espanoles-extranjero', 'pere', 21);
  put('esperanza-vida', 'evida', 22);
  put('viviendas-vacias-pct', 'vac', 23);
  put('viviendas-no-principales-pct', 'nop', 24);
  // Cuentas del ayuntamiento (CONPREL), ya por habitante.
  put('ayto-gasto-habitante', 'ayGas', 27);
  put('ayto-impuestos-habitante', 'ayImp', 28);
  put('ayto-saldo-habitante', 'aySal', 29);
  put('ayto-gasto-social-habitante', 'aySoc', 30);
  // Deuda viva a 31 de diciembre (Hacienda), por habitante.
  put('ayto-deuda-habitante', 'ayDeu', 39);
  // Tipos de los impuestos municipales (Hacienda).
  put('ibi-tipo-urbana', 'ibi', 31);
  put('ivtm-turismo', 'ivtm', 32);
  // Afiliados el último día del mes: en personas (columna 26) y por cada 100 habitantes (25), para comparar.
  put('afiliados-ss-ultimo-dia', 'afi', 26);
  const list = [...rows.values()].filter((r) => r[2] != null).sort((a, b) => a[1].localeCompare(b[1], 'es'));
  // España en parados por cada 100 habitantes, con la suma de los mismos municipios para que sea comparable.
  let paro = 0; let pob = 0;
  for (const r of list) if (r[4] != null && r[2]) { paro += r[4]; pob += r[2]; }
  es.pob = null;
  es.paro = pob ? Math.round((paro / pob) * 1000) / 10 : null;
  for (const [k, col, abs] of [['migr', 18, 19], ['pere', 20, 21], ['compr', 34, 35]] as const) {
    let suma = 0; let gente = 0;
    for (const r of list) if (r[abs] != null && r[2]) { (r[col] as number | null) = Math.round(((r[abs] as number) / r[2]) * 10000) / 10; suma += r[abs] as number; gente += r[2]; }
    es[k] = gente ? Math.round((suma / gente) * 10000) / 10 : null;
  }
  {
    let suma = 0; let gente = 0;
    for (const r of list) if (r[26] != null && r[2]) { (r[25] as number | null) = Math.round(((r[26] as number) / r[2]) * 1000) / 10; suma += r[26] as number; gente += r[2]; }
    es.afi = gente ? Math.round((suma / gente) * 1000) / 10 : null;
  }
  const prov: MuniMeta['prov'] = {};
  for (const [code, name] of Object.entries(PROVINCIAS)) prov[code] = [name, territoryHref('prov', code) ?? null];
  const seen = new Map<string, number>();
  for (const r of list) { const k = slugOf(r[1]); seen.set(k, (seen.get(k) ?? 0) + 1); }
  const dup = [...seen].filter(([, c]) => c > 1).map(([k]) => k).sort();
  // Si dos municipios acabaran con la misma dirección, la web no se construye: mejor saberlo aquí que publicar una ficha encima de otra.
  const hrefs = new Set<string>();
  for (const r of list) { const h = muniHref(r, { prov, dup }); if (hrefs.has(h)) throw new Error(`Dos municipios con la misma dirección: ${h}`); hrefs.add(h); }
  return (cache = { rows: list, meta: { t, tr, st, es, prov, dup, caps: loadBarrios()?.cotas ?? {} } });
}

const pointsCache = new Map<string, Map<string, Point[]>>();
/** La serie completa de un indicador en un municipio. */
export function muniPoints(id: string, code: string): Point[] {
  let m = pointsCache.get(id);
  if (!m) { m = new Map(loadRegions(id, 'muni').map((r) => [r.code, r.points])); pointsCache.set(id, m); }
  return m.get(code) ?? [];
}

let links: Map<string, string> | null = null;
/** Dirección de la ficha de un municipio a partir de su código INE, si tiene ficha. */
export function muniLink(code: string): string | undefined {
  if (!links) { const { rows, meta } = loadMunicipios(); links = new Map(rows.filter(hasPage).map((r) => [r[0], muniHref(r, meta)])); }
  return links.get(code);
}

const mapCache = new Map<string, { file: string; w: number; h: number; credit: string } | null>();
/** El mapa de municipios de una provincia (public/mapas/municipios), con su tamaño para reservar el hueco. */
export function provMap(pv: string): { file: string; w: number; h: number; credit: string } | null {
  if (mapCache.has(pv)) return mapCache.get(pv)!;
  const f = path.join(process.cwd(), 'public/mapas/municipios', `p${pv}.json`);
  let out: { file: string; w: number; h: number; credit: string } | null = null;
  if (fs.existsSync(f)) { const m = JSON.parse(fs.readFileSync(f, 'utf8')) as { w: number; h: number; credit?: string; shapes: unknown[] }; if (m.shapes.length > 1) out = { file: `/mapas/municipios/p${pv}.json`, w: m.w, h: m.h, credit: m.credit ?? '' }; }
  mapCache.set(pv, out);
  return out;
}

const esCache = new Map<string, Point[]>();
/** La serie de España de un indicador, leída una sola vez (se usa en miles de fichas). */
export function esPoints(id: string): Point[] {
  let p = esCache.get(id);
  if (!p) { p = loadSeries(id).points; esCache.set(id, p); }
  return p;
}

const provSorted = new Map<string, number[]>();
/** Puesto de mayor a menor entre los municipios de su provincia con dato. */
export function rankInProv(r: MuniRow, m: Metric): { pos: number; total: number } | null {
  const v = valueOf(r, m);
  if (v == null) return null;
  const pv = r[0].slice(0, 2);
  const key = `${pv}:${m.k}`;
  let list = provSorted.get(key);
  if (!list) { list = loadMunicipios().rows.filter((x) => x[0].startsWith(pv)).map((x) => valueOf(x, m)).filter((x): x is number => x != null).sort((a, b) => b - a); provSorted.set(key, list); }
  return { pos: list.filter((x) => x > v).length + 1, total: list.length };
}

const byProv = new Map<string, MuniRow[]>();
/** Los municipios de una provincia, del más al menos poblado. */
export function muniOfProv(pv: string): MuniRow[] {
  if (!byProv.size) {
    for (const r of loadMunicipios().rows) { const k = r[0].slice(0, 2); if (!byProv.has(k)) byProv.set(k, []); byProv.get(k)!.push(r); }
    for (const l of byProv.values()) l.sort((a, b) => (b[2] ?? 0) - (a[2] ?? 0));
  }
  return byProv.get(pv) ?? [];
}

let vecinosCache: Map<string, string[]> | null = null;
let vecinosFilas: Map<string, MuniRow> | null = null;
/** Los municipios que lindan con este, sacados de los mapas de cada provincia (comparten algún vértice de la frontera).
 *  Si no linda con ninguno de su provincia (una isla), los más cercanos por el centro del mapa. Del más al menos poblado. */
export function vecinos(code: string, max = 8): MuniRow[] {
  if (!vecinosCache) {
    vecinosCache = new Map();
    const dir = path.join(process.cwd(), 'public/mapas/municipios');
    for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => /^p\d\d\.json$/.test(x)) : []) {
      const m = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as { shapes: { c: string; d: string }[] };
      const byPoint = new Map<string, Set<string>>();
      const centro = new Map<string, [number, number]>();
      for (const s of m.shapes) {
        const ps = [...s.d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)];
        let x = 0; let y = 0;
        for (const p of ps) {
          const k = `${p[1]},${p[2]}`;
          if (!byPoint.has(k)) byPoint.set(k, new Set());
          byPoint.get(k)!.add(s.c);
          x += Number(p[1]); y += Number(p[2]);
        }
        if (ps.length) centro.set(s.c, [x / ps.length, y / ps.length]);
      }
      const nb = new Map<string, Set<string>>();
      for (const cs of byPoint.values()) if (cs.size > 1) for (const a of cs) { if (!nb.has(a)) nb.set(a, new Set()); for (const b of cs) if (b !== a) nb.get(a)!.add(b); }
      for (const [c, [x, y]] of centro) {
        let list = [...(nb.get(c) ?? [])];
        if (!list.length) list = [...centro].filter(([o]) => o !== c).map(([o, [ox, oy]]) => ({ o, d: (ox - x) ** 2 + (oy - y) ** 2 })).sort((a, b) => a.d - b.d).slice(0, 5).map((z) => z.o);
        vecinosCache.set(c, list);
      }
    }
  }
  const rows = (vecinosFilas ??= new Map(loadMunicipios().rows.map((r) => [r[0], r])));
  return (vecinosCache.get(code) ?? []).map((c) => rows.get(c)).filter((r): r is MuniRow => !!r).sort((a, b) => (b[2] ?? 0) - (a[2] ?? 0)).slice(0, max);
}
