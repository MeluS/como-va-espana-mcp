// «¿Dónde vivirías mejor?» (/donde-vivir/): el lector da peso a cada cosa y los lugares se ordenan con eso.
// La web no dice dónde se vive mejor: no hay pesos por defecto ni lista hasta que el lector elige (// 9-12-2026, propuesta B del lienzo con los controles de la A).
//
// Método. En cada cosa, cada lugar recibe de 0 (el último) a 100 (el primero) según su puesto entre todos los del mismo
// nivel (las 52 provincias, o los municipios de 20.000 habitantes o más); los empates reparten el puesto. El encaje es la
// media de esos puestos pesada con lo que elige el lector (0 a 4). Solo se compara lo comparable: un lugar al que le
// falta el dato de algo que se pesa no entra en el orden (se lista aparte); en cada cosa vale el periodo que tiene la
// mayoría y la misma medida; un municipio nunca toma el dato de su provincia o su comunidad, así que el sueldo y la
// espera para operarse (que solo existen por comunidad) se pesan solo entre provincias. El clima es el de la estación
// principal de AEMET más cercana (sin las de montaña), con su nombre, si está a 60 km o menos (`CLIMA_MAX_KM`).
//
// Lo usan la página y el servidor MCP (herramienta `donde_vivir`), los dos desde /donde-vivir/datos.json.
import fs from 'node:fs';
import path from 'node:path';
import { loadCatalog, loadRegions, placeName, readData, PROVINCIAS } from './data';
import { periodOf, datoAntiguo, etiquetaPeriodo } from './format';
import { CCAA, CCAA_PROV } from './ccaa-prov';
import { territoryHref } from './territories';
import { loadMunicipios } from './municipios-data';
import { muniHref } from './municipios';

export const MUNI_MIN = 20000;
export const NIVELES = ['Nada', 'Poco', 'Algo', 'Mucho', 'Lo que más'] as const;
const MONTANA = 1500; // metros: Navacerrada e Izaña no representan a ningún municipio grande
// Una estación más lejos que esto no da el clima de un lugar: sin ella, el lugar no tiene ese dato (35 de las 85 estaciones
// no miden las horas de sol, y la más cercana podía estar a 234 km, como Tortosa para Girona).
export const CLIMA_MAX_KM = 60;

export type Nivel = 'prov' | 'muni';
type Origen = 'muni' | 'prov' | 'ccaa' | string; // string: indicativo de la estación de AEMET
export type Criterio = {
  k: string; t: string; corto: string; medida: string; unidad: string; u: string; d: number; dir: 1 | -1;
  id: string | null; fuente: string; enlace: string; nota?: string;
  /** Niveles en los que se puede pesar (el sueldo y la espera, que son de la comunidad, solo en provincias). */
  niveles: Nivel[];
  /** Por nivel: periodo (código), etiqueta («Oct. 2026», «Dato de 2024») y si es antiguo. */
  periodo: Record<Nivel, { t: string; etiqueta: string; texto: string; antiguo: boolean; fuente: string; enlace: string }>;
};
export type Lugar = { c: string; n: string; pv?: string; ccaa: string; href: string | null; pob?: number; v: (number | null)[]; o: (Origen | null)[]; p: (number | null)[] };
export type DondeDatos = {
  generado: string; metodo: string; niveles: typeof NIVELES; criterios: Criterio[];
  estaciones: Record<string, { n: string; periodo: string; enlace: string }>;
  lugares: Record<Nivel, Lugar[]>;
};

type Def = { k: string; u: string; t: string; corto: string; medida: string; dir: 1 | -1; ids?: Partial<Record<'prov' | 'muni' | 'ccaa', string>>; clima?: 'horas_sol' | 'minima_enero' | 'maxima_julio'; d?: number; nota?: string; solo_prov?: boolean };
const DEFS: Def[] = [
  { k: 'alquiler', u: '€/m²', t: 'Alquiler más barato', corto: 'Alquiler', medida: 'alquiler anunciado, € por m² al mes, según el Índice Inmobiliario Fotocasa', dir: -1, ids: { prov: 'alquiler-fotocasa', muni: 'alquiler-fotocasa' },
    nota: 'Lo que piden los anuncios, no un dato oficial. Fotocasa solo da algunos municipios: los demás no entran en el orden si pesas el alquiler.' },
  { k: 'comprar', u: '€/m²', t: 'Vivienda más barata para comprar', corto: 'Comprar', medida: 'valor tasado de la vivienda libre, € por m²', dir: -1, ids: { prov: 'precio-vivienda-m2', muni: 'precio-vivienda-m2' },
    nota: 'Lo que dicen las tasaciones; el Ministerio solo lo da en los municipios de más de 25.000 habitantes con suficientes tasaciones.' },
  { k: 'paro', u: '%', t: 'Menos paro', corto: 'Paro', medida: 'tasa de paro, % de la población activa', dir: -1, ids: { prov: 'tasa-paro', muni: 'tasa-paro-municipios' },
    nota: 'En las provincias, la EPA del trimestre; en los municipios, la estimación anual del INE (Indicadores Urbanos). No se mezclan.' },
  { k: 'renta', u: '€', t: 'Más renta por persona', corto: 'Renta', medida: 'renta neta media por persona, € al año', dir: 1, ids: { prov: 'renta-media', muni: 'renta-media' } },
  { k: 'sueldo', u: '€/mes', t: 'Sueldos más altos', corto: 'Sueldo', medida: 'salario medio bruto al mes del empleo principal, de la comunidad', dir: 1, ids: { ccaa: 'salario-medio-epa' }, solo_prov: true,
    nota: 'La EPA solo lo da por comunidad: todas las provincias de una comunidad tienen el mismo, y entre municipios no se puede pesar.' },
  { k: 'seguridad', u: 'por 1.000 hab.', t: 'Menos delitos', corto: 'Delitos', medida: 'infracciones penales conocidas en 12 meses por 1.000 habitantes', dir: -1, ids: { prov: 'criminalidad-tasa', muni: 'criminalidad-tasa' } },
  { k: 'sanidad', u: 'días', t: 'Menos espera para operarse', corto: 'Espera', medida: 'días de espera media para una operación no urgente, de la comunidad', dir: -1, ids: { ccaa: 'espera-quirurgica-dias' }, solo_prov: true,
    nota: 'Sanidad lo da por comunidad: todas las provincias de una comunidad tienen el mismo, y entre municipios no se puede pesar.' },
  { k: 'internet', u: '%', t: 'Más fibra de 1 Gbps', corto: 'Fibra', medida: '% de hogares que pueden contratar 1 Gbps', dir: 1, ids: { prov: 'cobertura-1gbps', muni: 'cobertura-1gbps' } },
  { k: 'aire', u: 'µg/m³', t: 'Aire más limpio', corto: 'Aire', medida: 'partículas finas PM2,5, µg/m³ de media al año', dir: -1, ids: { prov: 'particulas-pm25', muni: 'particulas-pm25' },
    nota: 'Media de las estaciones oficiales del lugar: los municipios sin estación no tienen dato.' },
  { k: 'sol', u: 'horas', t: 'Más horas de sol', corto: 'Sol', medida: 'horas de sol al año', dir: 1, clima: 'horas_sol', d: 0 },
  { k: 'invierno', u: '°C', t: 'Inviernos más suaves', corto: 'Invierno', medida: 'temperatura mínima media de enero, °C', dir: 1, clima: 'minima_enero', d: 1 },
  { k: 'verano', u: '°C', t: 'Veranos más frescos', corto: 'Verano', medida: 'temperatura máxima media de julio, °C', dir: -1, clima: 'maxima_julio', d: 1 },
];
export const CLAVES = DEFS.map((d) => d.k);

const PROV_CCAA: Record<string, string> = Object.fromEntries(Object.entries(CCAA_PROV).flatMap(([c, ps]) => ps.map((p) => [p, c])));
// Capital de cada provincia (código del INE), para el clima de la provincia.
const CAPITAL: Record<string, string> = {
  '01': '01059', '02': '02003', '03': '03014', '04': '04013', '05': '05019', '06': '06015', '07': '07040', '08': '08019', '09': '09059', '10': '10037',
  '11': '11012', '12': '12040', '13': '13034', '14': '14021', '15': '15030', '16': '16078', '17': '17079', '18': '18087', '19': '19130', '20': '20069',
  '21': '21041', '22': '22125', '23': '23050', '24': '24089', '25': '25120', '26': '26089', '27': '27028', '28': '28079', '29': '29067', '30': '30030',
  '31': '31201', '32': '32054', '33': '33044', '34': '34120', '35': '35016', '36': '36038', '37': '37274', '38': '38038', '39': '39075', '40': '40194',
  '41': '41091', '42': '42173', '43': '43148', '44': '44216', '45': '45168', '46': '46250', '47': '47186', '48': '48020', '49': '49275', '50': '50297',
  '51': '51001', '52': '52001',
};

/** El último dato de cada lugar, solo de los que están en el periodo de la mayoría. */
function ultimos(id: string, nivel: 'ccaa' | 'prov' | 'muni'): { t: string; v: Map<string, number> } | null {
  const regs = loadRegions(id, nivel);
  if (!regs.length) return null;
  const n = new Map<string, number>();
  for (const r of regs) { const t = r.points[r.points.length - 1].t; n.set(t, (n.get(t) ?? 0) + 1); }
  const t = [...n].sort((a, b) => b[1] - a[1] || (b[0] > a[0] ? 1 : -1))[0][0];
  return { t, v: new Map(regs.filter((r) => r.points[r.points.length - 1].t === t).map((r) => [r.code, r.points[r.points.length - 1].v])) };
}

/** Centro aproximado de cada municipio (media de los vértices de su contorno), de los contornos del mapa. */
function centros(): Map<string, [number, number]> {
  const dir = path.resolve(process.cwd(), 'public/mapa/geo/m');
  const out = new Map<string, [number, number]>();
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) {
    const g = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const ft of g.features) {
      const polys = ft.geometry.type === 'MultiPolygon' ? ft.geometry.coordinates : [ft.geometry.coordinates];
      let la = 0; let lo = 0; let k = 0;
      for (const poly of polys) for (const [x, y] of poly[0]) { lo += x; la += y; k++; }
      if (k) out.set(ft.properties.c, [la / k, lo / k]);
    }
  }
  return out;
}

const rad = (x: number) => (x * Math.PI) / 180;
function km(a: [number, number], b: [number, number]) {
  const h = Math.sin(rad(b[0] - a[0]) / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(rad(b[1] - a[1]) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Puesto de 0 a 100 de cada lugar en una cosa (100 el mejor); los empates reparten el puesto. */
export function puestos(vals: (number | null)[], dir: 1 | -1): (number | null)[] {
  const xs = vals.map((v, i) => ({ v, i })).filter((x): x is { v: number; i: number } => x.v != null).sort((a, b) => a.v * dir - b.v * dir);
  const out: (number | null)[] = vals.map(() => null);
  const n = xs.length;
  let j = 0;
  while (j < n) {
    let k = j;
    while (k + 1 < n && xs[k + 1].v === xs[j].v) k++;
    const p = n > 1 ? Math.round((((j + k) / 2) / (n - 1)) * 1000) / 10 : 100;
    for (let m = j; m <= k; m++) out[xs[m].i] = p;
    j = k + 1;
  }
  return out;
}

let cache: DondeDatos | null = null;
export function dondeDatos(): DondeDatos {
  if (cache) return cache;
  const cat = new Map(loadCatalog().map((i) => [i.id, i]));
  const clima = readData<any>('medio-ambiente/clima-normales.json');
  const est = (clima?.estaciones ?? []).filter((s: any) => (s.altitud ?? 0) < MONTANA);
  const cen = centros();
  const { rows, meta } = loadMunicipios();
  const poblacion = ultimos('poblacion', 'muni');
  const munis = rows.filter((r) => (poblacion?.v.get(r[0]) ?? 0) >= MUNI_MIN);
  const cercana = (codigo: string, campo: string) => {
    const c = cen.get(codigo);
    if (!c) return null;
    let mejor: any = null; let dist = Infinity;
    for (const s of est) { if (s[campo] == null) continue; const d = km(c, [s.lat, s.lon]); if (d < dist) { dist = d; mejor = s; } }
    return dist <= CLIMA_MAX_KM ? mejor : null;
  };
  const lugares: Record<Nivel, Lugar[]> = {
    prov: Object.keys(PROVINCIAS).sort().map((c) => ({ c, n: placeName(PROVINCIAS[c]), ccaa: PROV_CCAA[c], href: territoryHref('prov', c) ?? null, v: [], o: [], p: [] })),
    muni: munis.map((r) => ({ c: r[0], n: placeName(r[1]), pv: placeName(PROVINCIAS[r[0].slice(0, 2)] ?? ''), ccaa: PROV_CCAA[r[0].slice(0, 2)], href: muniHref(r, meta), pob: poblacion?.v.get(r[0]), v: [], o: [], p: [] })),
  };
  const estaciones: DondeDatos['estaciones'] = {};
  const criterios: Criterio[] = [];
  for (const def of DEFS) {
    const periodo = {} as Criterio['periodo'];
    let fuente = ''; let enlace = ''; let unidad = ''; let d = def.d ?? 1; let id: string | null = null;
    for (const nivel of ['prov', 'muni'] as Nivel[]) {
      let t = '';
      if (def.clima) {
        t = clima?.periodo ?? '';
        fuente = 'AEMET, valores climatológicos normales'; enlace = clima?.fuente_url ?? 'https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos';
        unidad = def.clima === 'horas_sol' ? 'horas' : '°C';
        for (const l of lugares[nivel]) {
          const s = cercana(nivel === 'prov' ? CAPITAL[l.c] : l.c, def.clima);
          if (s) estaciones[s.id] = { n: s.nombre, periodo: s.periodo, enlace: s.enlace };
          l.v.push(s ? s[def.clima] : null); l.o.push(s ? s.id : null);
        }
        periodo[nivel] = { t, etiqueta: `Normal ${t}`, texto: `valores normales ${t}`, antiguo: false, fuente, enlace };
        continue;
      }
      const propio = def.ids?.[nivel] ? ultimos(def.ids[nivel]!, nivel) : null;
      // Solo las provincias toman el dato de su comunidad (en las cosas que solo existen por comunidad).
      const comunidad = def.ids?.ccaa && nivel === 'prov' ? ultimos(def.ids.ccaa, 'ccaa') : null;
      id = def.ids?.[nivel] ?? def.ids?.ccaa ?? null;
      const ind = id ? cat.get(id) : undefined;
      if (ind) { fuente = ind.source; enlace = (ind as any).source_url ?? ''; unidad = ind.unit; d = ind.decimals ?? d; }
      t = propio?.t ?? comunidad?.t ?? '';
      if (def.solo_prov && nivel === 'muni') {
        for (const l of lugares[nivel]) { l.v.push(null); l.o.push(null); }
        periodo[nivel] = { t: '', etiqueta: 'Solo provincias', texto: 'solo por comunidad', antiguo: false, fuente, enlace };
        continue;
      }
      for (const l of lugares[nivel]) {
        let v: number | null = null; let o: Origen | null = null;
        if (propio?.v.has(l.c)) { v = propio.v.get(l.c)!; o = nivel; }
        else if (comunidad?.v.has(l.ccaa)) { v = comunidad.v.get(l.ccaa)!; o = 'ccaa'; }
        l.v.push(v); l.o.push(o);
      }
      const i = id ? cat.get(id) : null;
      periodo[nivel] = { t, etiqueta: etiquetaPeriodo(i as any, t), texto: periodOf(i as any, t), antiguo: datoAntiguo(t), fuente, enlace };
    }
    criterios.push({ k: def.k, u: def.u, t: def.t, corto: def.corto, medida: def.medida, unidad, d, dir: def.dir, id: def.clima ? null : (def.ids?.prov ?? def.ids?.ccaa ?? null), fuente: periodo.prov.fuente, enlace: periodo.prov.enlace, nota: def.nota, niveles: def.solo_prov ? ['prov'] : ['prov', 'muni'], periodo });
  }
  for (const nivel of ['prov', 'muni'] as Nivel[]) {
    criterios.forEach((c, k) => {
      const p = puestos(lugares[nivel].map((l) => l.v[k]), c.dir);
      lugares[nivel].forEach((l, j) => { l.p[k] = p[j]; });
    });
  }
  return (cache = {
    generado: new Date().toISOString(),
    metodo: 'En cada cosa, cada lugar recibe de 0 (el último) a 100 (el primero) según su puesto entre todos los del mismo nivel. El encaje es la media de esos puestos pesada con lo que eliges (Nada 0, Poco 1, Algo 2, Mucho 3, Lo que más 4). Un lugar al que le falta el dato de algo que se pesa no entra en el orden: se dice aparte. Un municipio nunca toma el dato de su provincia o su comunidad. No dice por qué un lugar está donde está.',
    niveles: NIVELES, criterios, estaciones, lugares,
  });
}

/** Encaje de cada lugar con unos pesos (0 a 4 por clave). Lo mismo que hacen la página y el MCP: solo entran en el
 * orden los lugares con dato en todo lo que se pesa; los demás van en `fuera` con lo que les falta. */
export function encaje(datos: DondeDatos, nivel: Nivel, pesos: Record<string, number>) {
  const ks = datos.criterios.map((c, i) => ({ i, w: c.niveles.includes(nivel) ? Math.max(0, Math.min(4, Math.round(pesos[c.k] ?? 0))) : 0 })).filter((x) => x.w > 0);
  const orden: { l: Lugar; s: number }[] = []; const fuera: { l: Lugar; faltan: number[] }[] = [];
  for (const l of datos.lugares[nivel]) {
    const faltan = ks.filter(({ i }) => l.p[i] == null).map(({ i }) => i);
    if (faltan.length) { fuera.push({ l, faltan }); continue; }
    let s = 0; let sw = 0;
    for (const { i, w } of ks) { s += w * l.p[i]!; sw += w; }
    if (sw) orden.push({ l, s: Math.round(s / sw) });
  }
  orden.sort((a, b) => b.s - a.s || a.l.n.localeCompare(b.l.n, 'es'));
  fuera.sort((a, b) => a.l.n.localeCompare(b.l.n, 'es'));
  return { orden, fuera };
}

export const CCAA_NOMBRE = CCAA;

/**
 * Clima de cada provincia para el MCP (`datos_a_fondo`, tema `clima`): los valores normales de la estación de AEMET
 * más cercana a la capital (sin las de montaña), cada dato de la estación más cercana que lo mide, como en
 * «¿Dónde se vive mejor para ti?». Pedido al ver en el chat «¿Cuántas horas de sol tiene Almería?» sin respuesta.
 */
export function climaProvincias() {
  const clima = readData<any>('medio-ambiente/clima-normales.json');
  const est = (clima?.estaciones ?? []).filter((s: any) => (s.altitud ?? 0) < MONTANA);
  const cen = centros();
  const CAMPOS = ['horas_sol', 'precipitacion_mm', 'dias_lluvia', 'temperatura_media', 'minima_enero', 'maxima_julio'] as const;
  const provincias = Object.keys(PROVINCIAS).sort().map((c) => {
    const centro = cen.get(CAPITAL[c]);
    const fila: Record<string, unknown> = { codigo: c, provincia: placeName(PROVINCIAS[c]), comunidad: CCAA[PROV_CCAA[c]] ?? null };
    const usadas: Record<string, { estacion: string; periodo: string; enlace: string }> = {};
    for (const campo of CAMPOS) {
      let mejor: any = null; let dist = Infinity;
      if (centro) for (const s of est) { if (s[campo] == null) continue; const d = km(centro, [s.lat, s.lon]); if (d < dist) { dist = d; mejor = s; } }
      if (dist > CLIMA_MAX_KM) mejor = null;
      fila[campo] = mejor ? mejor[campo] : null;
      if (mejor) { usadas[campo] = { estacion: mejor.nombre, periodo: mejor.periodo, enlace: mejor.enlace }; fila[`${campo}_km`] = Math.round(dist); }
    }
    fila.estaciones = usadas;
    return fila;
  });
  return { fuente: clima?.fuente ?? 'AEMET, valores climatológicos normales', fuente_url: clima?.fuente_url ?? null, periodo: clima?.periodo ?? null, comprobado: clima?.comprobado ?? null, provincias };
}
