// Historias con datos cruzados: dos datos de la web, uno frente al otro, en las ciudades de más de 50.000 habitantes.
// Solo se cuenta lo que se ve: el titular sale de la correlación y nunca dice por qué pasa. Se recalcula en cada
// compilación con el último dato de cada serie. La usan la página (/historias/…) y el MCP (`historias`).
import { loadCatalog } from './data';
import { loadMunicipios, muniLink } from './municipios-data';
import { fmtNumber } from './format';
import { correlacion, correlacionPuestos, tramo, titularDe, mediana } from './historias-calculo';

export { correlacion, correlacionPuestos, tramo, titularDe };

export const CIUDAD_MIN = 50000;
/** La correlación con dos decimales y el signo menos de imprenta, como en «de −1 a 1». */
export const fmtCorrelacion = (v: number) => fmtNumber(v, 2).replace('-', '−');
// Los textos de cada dato, para que el titular y las frases salgan bien escritos con cualquier pareja:
//   corto «la renta» · g: género de `corto` (por defecto femenino) · mas/menos: cómo se llama a las ciudades de un lado y
//   de otro («de más renta») · de: en «la mediana de …» · con: lo que sigue a la cifra («de renta por persona») ·
//   laMas/laMenos: «La de más renta por persona es…» y «la de menos» · su: «acertar su renta» · eje: rótulo del eje ·
//   nota: una aclaración de método, nunca una causa.
type Eje = { id: string; k: string; col: number; corto: string; g?: 'm'; unidad: string; dec: number; mas: string; menos: string; de: string; con: string; laMas: string; laMenos: string; su: string; eje: string; nota?: string };
type Def = { id: string; desde: string; tema: string; x: Eje; y: Eje };

const EDAD: Eje = { id: 'edad-media', k: 'edad', col: 12, corto: 'la edad media', unidad: 'años', dec: 1, mas: 'de más edad', menos: 'más jóvenes', de: 'edad', con: 'de edad media', laMas: 'La de más edad media', laMenos: 'la más joven', su: 'su edad media', eje: 'Edad media, en años' };
const RENTA = { id: 'renta-media', k: 'renta', col: 6, corto: 'la renta', unidad: '€', dec: 0, de: 'renta', con: 'de renta por persona', laMas: 'La de más renta por persona', laMenos: 'la de menos', su: 'su renta', eje: 'Renta por persona, en €', nota: 'La renta es la media por persona del municipio, que no dice cómo se reparte dentro de él.' };
// En horizontal, «en las de más renta»; en vertical, «más jóvenes con más renta».
const RENTA_X: Eje = { ...RENTA, mas: 'de más renta', menos: 'de menos renta' };
const RENTA_Y: Eje = { ...RENTA, mas: 'con más renta', menos: 'con menos renta' };
const PARO = { id: 'tasa-paro-municipios', k: 'tparo', col: 38, corto: 'la tasa de paro', unidad: '%', dec: 1, de: 'paro', con: 'de tasa de paro', laMas: 'La de más paro', laMenos: 'la de menos', su: 'su tasa de paro', eje: 'Tasa de paro, en %', nota: 'La tasa de paro es la estimación anual del INE para los municipios grandes (Indicadores Urbanos), no el paro registrado de cada mes.' };
const PARO_X: Eje = { ...PARO, mas: 'de más paro', menos: 'de menos paro' };
const PARO_Y: Eje = { ...PARO, mas: 'con más paro', menos: 'con menos paro' };
const EVIDA_Y: Eje = { id: 'esperanza-vida', k: 'evida', col: 22, corto: 'la esperanza de vida', unidad: 'años', dec: 1, mas: 'donde se vive más años', menos: 'donde se vive menos años', de: 'esperanza de vida', con: 'de esperanza de vida', laMas: 'La de mayor esperanza de vida', laMenos: 'la de menor', su: 'su esperanza de vida', eje: 'Esperanza de vida al nacer, en años' };
const VTAS = { id: 'precio-vivienda-m2', k: 'vtas', col: 33, corto: 'el precio de la vivienda', g: 'm' as const, unidad: '€/m²', dec: 0, de: 'precio de la vivienda', con: 'de valor tasado', laMas: 'La de vivienda más cara', laMenos: 'la de vivienda más barata', su: 'su precio de la vivienda', eje: 'Precio de la vivienda, en € por metro cuadrado', nota: 'El precio de la vivienda es el valor tasado medio de la vivienda libre por metro cuadrado, que el Ministerio de Vivienda solo da en los municipios de más de 25.000 habitantes.' };
const VTAS_X: Eje = { ...VTAS, mas: 'de vivienda más cara', menos: 'de vivienda más barata' };
const VTAS_Y: Eje = { ...VTAS, mas: 'con la vivienda más cara', menos: 'con la vivienda más barata' };
const GINI_Y: Eje = { id: 'gini-renta', k: 'gini', col: 16, corto: 'la desigualdad de renta', unidad: 'sobre 100', dec: 1, mas: 'más desiguales', menos: 'menos desiguales', de: 'desigualdad', con: 'en el índice de Gini', laMas: 'La más desigual', laMenos: 'la menos desigual', su: 'su desigualdad', eje: 'Desigualdad de renta (índice de Gini, de 0 a 100)', nota: 'El índice de Gini va de 0, si todos tuvieran la misma renta, a 100, si una sola persona la tuviera toda.' };
const TUR_X: Eje = { id: 'viviendas-turisticas-pct', k: 'tur', col: 11, corto: 'el peso de los pisos turísticos', g: 'm', unidad: '%', dec: 1, mas: 'de más pisos turísticos', menos: 'de menos pisos turísticos', de: 'pisos turísticos', con: 'de viviendas turísticas', laMas: 'La de más pisos turísticos', laMenos: 'la de menos', su: 'su proporción de pisos turísticos', eje: 'Viviendas turísticas, en % de las viviendas', nota: 'Las viviendas turísticas son las que se anuncian en las grandes plataformas, sobre el total de viviendas del Censo de 2021 (estadística experimental del INE).' };
const CONPREL = 'Las cuentas del ayuntamiento son las liquidadas del año (Ministerio de Hacienda), divididas entre los habitantes empadronados.';

// Las historias, cada una con el día (lunes) desde el que se publica: una nueva cada semana. Hasta ese día no sale en la
// web, el MCP ni los posts (`desde` se compara con la fecha de la compilación, que se hace cada noche). Para añadir más,
// otra entrada al final con el lunes siguiente; la prueba avisa cuando quedan menos de dos semanas.
const DEFS: Def[] = [
  { id: 'renta-y-edad', desde: '2026-12-10', tema: 'Renta y edad', x: EDAD, y: RENTA_Y },
  { id: 'paro-y-renta', desde: '2026-12-10', tema: 'Paro y renta', x: RENTA_X, y: PARO_Y },
  { id: 'esperanza-de-vida-y-renta', desde: '2026-12-10', tema: 'Esperanza de vida y renta', x: RENTA_X, y: EVIDA_Y },
  { id: 'vivienda-y-renta', desde: '2026-12-10', tema: 'Precio de la vivienda y renta', x: RENTA_X, y: VTAS_Y },
  { id: 'desigualdad-y-renta', desde: '2026-12-10', tema: 'Desigualdad y renta', x: RENTA_X, y: GINI_Y },
  {
    id: 'criminalidad-y-renta', desde: '2026-12-10', tema: 'Criminalidad y renta', x: RENTA_X,
    y: { id: 'criminalidad-tasa', k: 'crim', col: 10, corto: 'la criminalidad', unidad: 'infracciones por 1.000 habitantes', dec: 1, mas: 'con más infracciones penales', menos: 'con menos infracciones penales', de: 'criminalidad', con: '', laMas: 'La de más infracciones penales por habitante', laMenos: 'la de menos', su: 'su tasa de criminalidad', eje: 'Infracciones penales por 1.000 habitantes', nota: 'Las infracciones penales son las conocidas por la policía en los últimos doce meses; se cuentan donde ocurren y se dividen entre los habitantes empadronados.' },
  },
  // Una por semana desde aquí.
  { id: 'esperanza-de-vida-y-paro', desde: '2026-12-14', tema: 'Esperanza de vida y paro', x: PARO_X, y: EVIDA_Y },
  {
    id: 'impuestos-municipales-y-renta', desde: '2026-12-21', tema: 'Impuestos municipales y renta', x: RENTA_X,
    y: { id: 'ayto-impuestos-habitante', k: 'ayImp', col: 28, corto: 'la recaudación municipal por habitante', unidad: '€', dec: 0, mas: 'que más recaudan por habitante', menos: 'que menos recaudan por habitante', de: 'impuestos municipales', con: 'de impuestos y tasas por habitante', laMas: 'La que más recauda por habitante', laMenos: 'la que menos', su: 'lo que recauda su ayuntamiento', eje: 'Impuestos y tasas del ayuntamiento por habitante, en €', nota: `${CONPREL} Parte de esos impuestos los pagan empresas y propietarios que no viven allí.` },
  },
  { id: 'pisos-turisticos-y-vivienda', desde: '2026-12-28', tema: 'Pisos turísticos y precio de la vivienda', x: TUR_X, y: VTAS_Y },
  {
    id: 'gasto-social-y-edad', desde: '2027-01-04', tema: 'Gasto social del ayuntamiento y edad', x: EDAD,
    y: { id: 'ayto-gasto-social-habitante', k: 'aySoc', col: 30, corto: 'el gasto social del ayuntamiento', g: 'm', unidad: '€', dec: 0, mas: 'con más gasto social', menos: 'con menos gasto social', de: 'gasto social', con: 'de gasto social por habitante', laMas: 'La de más gasto social por habitante', laMenos: 'la de menos', su: 'el gasto social de su ayuntamiento', eje: 'Gasto social del ayuntamiento por habitante, en €', nota: `${CONPREL} Es solo el gasto social del ayuntamiento: el de la comunidad autónoma, que es la mayor parte, no está.` },
  },
  {
    id: 'ibi-y-vivienda', desde: '2027-01-11', tema: 'Tipo del IBI y precio de la vivienda', x: VTAS_X,
    y: { id: 'ibi-tipo-urbana', k: 'ibi', col: 31, corto: 'el tipo del IBI', g: 'm', unidad: '%', dec: 2, mas: 'con el IBI más alto', menos: 'con el IBI más bajo', de: 'tipo del IBI', con: 'de tipo del IBI', laMas: 'La de tipo del IBI más alto', laMenos: 'la de tipo más bajo', su: 'su tipo del IBI', eje: 'Tipo del IBI urbano, en % del valor catastral', nota: 'El tipo del IBI es el porcentaje del valor catastral que fija cada ayuntamiento; el recibo de cada casa depende también de ese valor.' },
  },
  {
    id: 'deuda-municipal-y-renta', desde: '2027-01-18', tema: 'Deuda del ayuntamiento y renta', x: RENTA_X,
    y: { id: 'ayto-deuda-habitante', k: 'ayDeu', col: 39, corto: 'la deuda del ayuntamiento por habitante', unidad: '€', dec: 0, mas: 'con más deuda municipal', menos: 'con menos deuda municipal', de: 'deuda municipal', con: 'de deuda del ayuntamiento por habitante', laMas: 'La de más deuda municipal por habitante', laMenos: 'la de menos', su: 'la deuda de su ayuntamiento', eje: 'Deuda del ayuntamiento por habitante, en €', nota: 'La deuda es la viva a 31 de diciembre que publica el Ministerio de Hacienda, dividida entre los habitantes empadronados.' },
  },
  {
    id: 'viviendas-vacias-y-precio', desde: '2027-01-25', tema: 'Viviendas vacías y precio de la vivienda', x: VTAS_X,
    y: { id: 'viviendas-vacias-pct', k: 'vac', col: 23, corto: 'el peso de las viviendas vacías', g: 'm', unidad: '%', dec: 1, mas: 'con más viviendas vacías', menos: 'con menos viviendas vacías', de: 'viviendas vacías', con: 'de viviendas vacías', laMas: 'La de más viviendas vacías', laMenos: 'la de menos', su: 'su proporción de viviendas vacías', eje: 'Viviendas vacías, en % de las viviendas', nota: 'Las viviendas vacías son las del Censo de 2021 sin consumo de luz o con uno tan bajo que se considera que no vive nadie; es el último censo que ha publicado el INE.' },
  },
  {
    id: 'gasto-municipal-y-paro', desde: '2027-02-01', tema: 'Gasto del ayuntamiento y paro', x: PARO_X,
    y: { id: 'ayto-gasto-habitante', k: 'ayGas', col: 27, corto: 'el gasto del ayuntamiento por habitante', g: 'm', unidad: '€', dec: 0, mas: 'con más gasto municipal', menos: 'con menos gasto municipal', de: 'gasto municipal', con: 'de gasto del ayuntamiento por habitante', laMas: 'La de más gasto municipal por habitante', laMenos: 'la de menos', su: 'el gasto de su ayuntamiento', eje: 'Gasto del ayuntamiento por habitante, en €', nota: CONPREL },
  },
  { id: 'desigualdad-y-pisos-turisticos', desde: '2027-02-08', tema: 'Desigualdad y pisos turísticos', x: TUR_X, y: GINI_Y },
  { id: 'esperanza-de-vida-y-edad', desde: '2027-02-15', tema: 'Esperanza de vida y edad', x: EDAD, y: EVIDA_Y },
];

/** El día de hoy para el calendario (AAAA-MM-DD); HISTORIAS_HOY lo cambia para ver cómo quedará más adelante. */
export const hoyHistorias = () => process.env.HISTORIAS_HOY || new Date().toISOString().slice(0, 10);
/** Las historias programadas, publicadas o no, sin cálculos: para la prueba y el registro de cambios. */
export const CALENDARIO = DEFS.map((d) => ({ id: d.id, tema: d.tema, desde: d.desde }));
/** Días que lleva publicada una historia, para marcarla como nueva (la de esta semana). */
const diasDesde = (f: string) => Math.round((Date.parse(hoyHistorias()) - Date.parse(f)) / 86400000);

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
  // La fuente es la de la serie por municipios, que no siempre es la de la serie de España (la esperanza de vida).
  const fuente = (id: string) => {
    const i = ind(id) as any; const mu = i.series_regions?.muni as { org: string; code: string; url: string } | undefined;
    return { fuente: mu && !String(i.source).startsWith(mu.org) ? `${mu.org}, ${mu.code.split(' (')[0]}` : i.source as string, fuenteUrl: (mu?.url ?? i.source_url) as string };
  };
  const eje = (e: Eje) => ({ ...e, nombre: ind(e.id).name, ...fuente(e.id), t: meta.tr?.[e.k] ?? '', periodo: meta.t[e.k] ?? '', es: meta.es[e.k] ?? null });
  const x = eje(d.x); const y = eje(d.y);
  const fx = (v: number) => `${fmtNumber(v, d.x.dec)} ${d.x.unidad}`; const fy = (v: number) => `${fmtNumber(v, d.y.dec)} ${d.y.unidad}`;
  const n = puntos.length;
  return {
    id: d.id, tema: d.tema, publicada: d.desde, nueva: diasDesde(d.desde) < 7 && d.desde > '2026-12-10', href: `/historias/${d.id}/`, x, y, puntos, sinDato, r, lineal, tramo: tramo(r), medianaX: mx, medianaY: my, cuadrantes, extremos: ex,
    titular: titularDe(d, r),
    entradilla: `Cada punto es una de las ${n} ciudades de más de ${fmtNumber(CIUDAD_MIN, 0)} habitantes con los dos datos. Las hay ${d.x.menos} ${d.y.mas} y ${d.x.mas} ${d.y.menos}, y al revés. Que dos datos vayan juntos, o que no vayan, no dice que uno cause el otro.`,
    hechos: [
      `De las ${n} ciudades, ${cuadrantes.menosX_masY} están por debajo de la mediana de ${d.x.de} (${fx(mx)}) y por encima de la de ${d.y.de} (${fy(my)}); ${cuadrantes.masX_masY}, por encima de las dos; ${cuadrantes.menosX_menosY}, por debajo de las dos; y ${cuadrantes.masX_menosY}, por encima en ${d.x.de} y por debajo en ${d.y.de}.`,
      `${d.y.laMas} es ${ex.maxY.nombre} (${fy(ex.maxY.y)}, con ${fx(ex.maxY.x)} ${d.x.con}) y ${d.y.laMenos}, ${ex.minY.nombre} (${fy(ex.minY.y)}, ${fx(ex.minY.x)}).`,
      `${d.x.laMas} es ${ex.maxX.nombre} (${fx(ex.maxX.x)}, ${fy(ex.maxX.y)}) y ${d.x.laMenos}, ${ex.minX.nombre} (${fx(ex.minX.x)}, ${fy(ex.minX.y)}).`,
    ],
    medida: `Si se ordenan las ciudades por cada dato, la correlación entre los dos puestos es ${fmtCorrelacion(r)}, en una escala de −1 a 1 donde 0 es ninguna relación. Con las cifras tal cual es ${fmtCorrelacion(lineal)}${Math.abs(lineal - r) >= 0.1 ? ': unas pocas ciudades con cifras muy alejadas del resto pesan mucho en esa cuenta' : ''}.`,
    // Para la página: cómo de bien se acierta un dato sabiendo el otro, y las aclaraciones de método de cada dato.
    ayuda: `Saber ${d.x.corto} de una ciudad ${tramo(r) === 'apenas' ? 'no ayuda casi nada a' : tramo(r) === 'algo' ? 'ayuda poco a' : 'ayuda a'} acertar ${d.y.su}.`,
    notas: [...new Set([d.y.nota, d.x.nota].filter(Boolean))] as string[],
    // «INE (2025) e INE (2024)», o una sola vez si los dos datos salen de la misma publicación y son del mismo periodo.
    fuentes: y.fuente === x.fuente && y.periodo === x.periodo ? `${y.fuente} (${y.periodo}), los dos datos` : `${y.fuente} (${y.periodo}) ${/^h?i/i.test(x.fuente) ? 'e' : 'y'} ${x.fuente} (${x.periodo})`,
  };
}

let cache: Historia[] | null = null;
// Las publicadas, de la más reciente a la más antigua: la primera es la de esta semana (y la que da el MCP sin `historia`).
export function historias(): Historia[] {
  return (cache ??= DEFS.filter((d) => d.desde <= hoyHistorias()).map((d, i) => [d, i] as const).sort(([a, i], [b, j]) => b.desde.localeCompare(a.desde) || i - j).map(([d]) => construir(d)));
}
export const historia = (id: string) => historias().find((h) => h.id === id) ?? null;
