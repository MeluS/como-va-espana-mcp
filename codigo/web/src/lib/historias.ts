// Historias con datos cruzados: dos datos de la web, uno frente al otro, en las ciudades de más de 50.000 habitantes.
// Solo se cuenta lo que se ve: el titular sale de la correlación y nunca dice por qué pasa. Se recalcula en cada
// compilación con el último dato de cada serie. La usan la página (/historias/…) y el MCP (`historias`).
import { loadCatalog } from './data';
import { loadMunicipios, muniLink } from './municipios-data';
import { fmtNumber } from './format';
import { correlacion, correlacionPuestos, tramo, titularDe, mediana } from './historias-calculo';

export { correlacion, correlacionPuestos, tramo, titularDe };

export const CIUDAD_MIN = 50000;
type Eje = { id: string; k: string; col: number; corto: string; unidad: string; dec: number; mas: string; menos: string };
type Def = { id: string; tema: string; x: Eje; y: Eje };

const DEFS: Def[] = [
  {
    id: 'renta-y-edad', tema: 'Renta y edad',
    x: { id: 'edad-media', k: 'edad', col: 12, corto: 'la edad media', unidad: 'años', dec: 1, mas: 'de más edad', menos: 'más jóvenes' },
    y: { id: 'renta-media', k: 'renta', col: 6, corto: 'la renta', unidad: '€', dec: 0, mas: 'con más renta', menos: 'con menos renta' },
  },
];

export type PuntoHistoria = { codigo: string; nombre: string; href: string | null; x: number; y: number; pob: number };
export type Historia = ReturnType<typeof construir>;

function construir(d: Def) {
  const { rows, meta } = loadMunicipios();
  const cat = loadCatalog();
  const ind = (id: string) => cat.find((i) => i.id === id)!;
  const puntos: PuntoHistoria[] = rows
    .filter((r) => (r[2] ?? 0) >= CIUDAD_MIN && r[d.x.col] != null && r[d.y.col] != null)
    .map((r) => ({ codigo: r[0], nombre: r[1], href: muniLink(r[0]) ?? null, x: r[d.x.col] as number, y: r[d.y.col] as number, pob: r[2] as number }))
    .sort((a, b) => b.pob - a.pob);
  const sinDato = rows.filter((r) => (r[2] ?? 0) >= CIUDAD_MIN && (r[d.x.col] == null || r[d.y.col] == null)).map((r) => r[1]);
  // El titular sale de la correlación entre puestos, que no se deja llevar por unas pocas ciudades de cifras muy altas.
  const r = correlacionPuestos(puntos);
  const lineal = correlacion(puntos);
  const mx = mediana(puntos.map((p) => p.x)); const my = mediana(puntos.map((p) => p.y));
  const cuenta = (fx: (v: number) => boolean, fy: (v: number) => boolean) => puntos.filter((p) => fx(p.x) && fy(p.y)).length;
  const cuadrantes = {
    menosX_masY: cuenta((v) => v < mx, (v) => v >= my), masX_masY: cuenta((v) => v >= mx, (v) => v >= my),
    menosX_menosY: cuenta((v) => v < mx, (v) => v < my), masX_menosY: cuenta((v) => v >= mx, (v) => v < my),
  };
  const por = (f: (p: PuntoHistoria) => number) => puntos.slice().sort((a, b) => f(b) - f(a));
  const ex = { maxX: por((p) => p.x)[0], minX: por((p) => -p.x)[0], maxY: por((p) => p.y)[0], minY: por((p) => -p.y)[0] };
  const eje = (e: Eje) => ({ ...e, nombre: ind(e.id).name, fuente: ind(e.id).source, fuenteUrl: ind(e.id).source_url, t: meta.tr?.[e.k] ?? '', periodo: meta.t[e.k] ?? '', es: meta.es[e.k] ?? null });
  const x = eje(d.x); const y = eje(d.y);
  const fx = (v: number) => `${fmtNumber(v, d.x.dec)} ${d.x.unidad}`; const fy = (v: number) => `${fmtNumber(v, d.y.dec)} ${d.y.unidad}`;
  const n = puntos.length;
  return {
    id: d.id, tema: d.tema, href: `/historias/${d.id}/`, x, y, puntos, sinDato, r, lineal, tramo: tramo(r), medianaX: mx, medianaY: my, cuadrantes, extremos: ex,
    titular: titularDe(d, r),
    entradilla: `Cada punto es una de las ${n} ciudades de más de ${fmtNumber(CIUDAD_MIN, 0)} habitantes con los dos datos. Las hay ${d.x.menos} ${d.y.mas} y ${d.x.mas} ${d.y.menos}, y al revés. Que dos datos vayan juntos, o que no vayan, no dice que uno cause el otro.`,
    hechos: [
      `De las ${n} ciudades, ${cuadrantes.menosX_masY} están por debajo de la mediana de edad (${fx(mx)}) y por encima de la de renta (${fy(my)}); ${cuadrantes.masX_masY}, por encima de las dos; ${cuadrantes.menosX_menosY}, por debajo de las dos; y ${cuadrantes.masX_menosY}, por encima en edad y por debajo en renta.`,
      `La de más renta por persona es ${ex.maxY.nombre} (${fy(ex.maxY.y)}, con ${fx(ex.maxY.x)} de edad media) y la de menos, ${ex.minY.nombre} (${fy(ex.minY.y)}, ${fx(ex.minY.x)}).`,
      `La de más edad media es ${ex.maxX.nombre} (${fx(ex.maxX.x)}, ${fy(ex.maxX.y)}) y la más joven, ${ex.minX.nombre} (${fx(ex.minX.x)}, ${fy(ex.minX.y)}).`,
    ],
    medida: `Si se ordenan las ciudades por cada dato, la correlación entre los dos puestos es ${fmtNumber(r, 2)}, en una escala de −1 a 1 donde 0 es ninguna relación. Con las cifras tal cual es ${fmtNumber(lineal, 2)}: unas pocas ciudades con una renta muy alta pesan mucho en esa cuenta.`,
  };
}

let cache: Historia[] | null = null;
export function historias(): Historia[] { return (cache ??= DEFS.map(construir)); }
export const historia = (id: string) => historias().find((h) => h.id === id) ?? null;
