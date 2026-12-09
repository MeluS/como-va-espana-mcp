// «Tu sueldo neto»: lo que queda de un sueldo bruto después de la cotización a la Seguridad Social y de la retención
// del IRPF, y en qué decil de salarios cae. Lo usan la página /calculadoras/ (en el navegador) y el servidor MCP,
// para que den lo mismo.
//
// La retención sigue el algoritmo de la Agencia Tributaria del ejercicio (documento «Algoritmo de cálculo del tipo de
// retención a cuenta del IRPF para los rendimientos del trabajo personal», 2026, versión del 10 de septiembre), en el
// caso general: un asalariado en activo, sin discapacidad, sin ascendientes a cargo, sin pensiones compensatorias ni
// anualidades, sin hipoteca anterior a 2013 y que no vive en Ceuta, Melilla o La Palma. No sirve para el País Vasco y
// Navarra, que tienen sus propias tablas. `ingest/scripts/nomina.py` avisa cuando la Agencia publica otro algoritmo.

/** Ejercicio de las reglas que aplica este fichero. Lo lee `ingest/scripts/nomina.py`: no cambiar el formato de la línea. */
export const EJERCICIO = 2026;

/** Cotización a cargo del trabajador en el Régimen General, en % de la base (Orden PJC/297/2026 y Real Decreto-ley 3/2026). */
export const COTIZACION = {
  comunes: 4.7,
  desempleo: { indefinido: 1.55, temporal: 1.6 },
  formacion: 0.1,
  /** Mecanismo de equidad intergeneracional: 0,15 % en 2026; sube cada año hasta 2029. */
  mei: 0.15,
  /** Base máxima al mes. La página y el MCP usan la del registro de parámetros oficiales si la hay. */
  baseMaxima: 5101.2,
  /** Cuota de solidaridad sobre lo que pasa de la base máxima: [hasta qué múltiplo de la base, % del trabajador]. */
  solidaridad: [[1.1, 0.19], [1.5, 0.21], [Infinity, 0.24]] as [number, number][],
};

/** Cotización a cargo de la empresa en el Régimen General, en % de la misma base (Orden PJC/297/2026). La usa «Tu recibo de impuestos». */
export const COTIZACION_EMPRESA = {
  comunes: 23.6,
  desempleo: { indefinido: 5.5, temporal: 6.7 },
  fogasa: 0.2,
  formacion: 0.6,
  /** Mecanismo de equidad intergeneracional: 0,75 % en 2026 (de un total de 0,90). */
  mei: 0.75,
  /** Accidentes de trabajo y enfermedades profesionales: depende de la actividad (tarifa de primas de la disposición adicional 4.ª
   *  de la Ley 42/2006). Se toma la de oficinas y despachos (código «a»: 0,80 de incapacidad temporal y 0,70 de muerte e incapacidad). */
  accidentes: 1.5,
  /** Cuota de solidaridad de la empresa sobre lo que pasa de la base máxima: [hasta qué múltiplo, %]. */
  solidaridad: [[1.1, 0.96], [1.5, 1.04], [Infinity, 1.22]] as [number, number][],
};

/** Escala de retención (tabla 2 del algoritmo): [base hasta, cuota acumulada, tipo del tramo en %]. */
const ESCALA: [number, number, number][] = [
  [0, 0, 19], [12450, 2365.5, 24], [20200, 4225.5, 30], [35200, 8725.5, 37], [60000, 17901.5, 45], [300000, 125901.5, 47],
];
/** Límites excluyentes de la obligación de retener (tabla 1, artículo 81 del Reglamento del IRPF): por situación y 0, 1 o 2 o más hijos. */
const EXENTOS: Record<1 | 2 | 3, (number | null)[]> = { 1: [null, 17644, 18694], 2: [17197, 18130, 19262], 3: [15876, 16342, 16867] };
const MIN_HIJO = [2400, 2700, 4000, 4500];

export type Situacion = 'general' | 'conyuge-sin-ingresos' | 'monoparental';
export interface EntradaNomina {
  /** Sueldo bruto al año, en euros. */
  bruto: number;
  /** 12 o 14 pagas. */
  pagas?: number;
  situacion?: Situacion;
  /** Hijos menores de 25 años a cargo. */
  hijos?: number;
  /** De ellos, los menores de 3 años. */
  menores3?: number;
  /** Contrato de menos de un año: retención mínima del 2 % y otro tipo de desempleo. */
  temporal?: boolean;
  baseMaxima?: number;
}

const r2 = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;
const escala = (base: number) => { let t = ESCALA[0]; for (const x of ESCALA) if (base > x[0]) t = x; return t[1] + (base - t[0]) * (t[2] / 100); };

/** Cotización del trabajador en el año: la ordinaria sobre la base (el sueldo de cada mes con las pagas prorrateadas, hasta la máxima) y la de solidaridad sobre el exceso. */
export function cotizacion(bruto: number, temporal = false, baseMaxima = COTIZACION.baseMaxima) {
  const alMes = bruto / 12;
  const base = Math.min(alMes, baseMaxima);
  const tipo = COTIZACION.comunes + (temporal ? COTIZACION.desempleo.temporal : COTIZACION.desempleo.indefinido) + COTIZACION.formacion + COTIZACION.mei;
  let solidaridad = 0; let desde = baseMaxima;
  for (const [hasta, pct] of COTIZACION.solidaridad) {
    const tope = baseMaxima * hasta;
    if (alMes > desde) solidaridad += (Math.min(alMes, tope) - desde) * (pct / 100);
    desde = tope;
  }
  const ordinaria = r2(base * 12 * (tipo / 100)); const extra = r2(solidaridad * 12);
  return { tipo: r2(tipo), base: r2(base), ordinaria, solidaridad: extra, total: r2(ordinaria + extra) };
}

/** Tipo e importe de la retención del IRPF, con los pasos del algoritmo de la Agencia Tributaria. */
export function retencion(e: EntradaNomina, cotizaciones: number) {
  const retrib = Math.max(0, e.bruto);
  const sit: 1 | 2 | 3 = e.situacion === 'monoparental' ? 1 : e.situacion === 'conyuge-sin-ingresos' ? 2 : 3;
  const hijos = Math.max(0, Math.min(16, Math.floor(e.hijos ?? 0)));
  const menores3 = Math.max(0, Math.min(hijos, Math.floor(e.menores3 ?? 0)));
  // Los hijos cuentan por entero solo si el contribuyente es el único con quien conviven; si no, por mitades.
  const entero = sit === 1 ? 1 : 0.5;
  const otros = Math.max(0, Math.min(2000, retrib - cotizaciones));
  const rnt = Math.max(0, retrib - cotizaciones);
  const red20 = r2(rnt <= 14852 ? 7302 : rnt <= 17673.52 ? 7302 - 1.75 * (rnt - 14852) : rnt < 19747.5 ? 2364.34 - 1.14 * (rnt - 17673.52) : 0);
  const reducido = Math.max(0, rnt - otros - red20);
  const base = Math.max(0, reducido - (hijos > 2 ? 600 : 0));
  let minimo = 5550;
  for (let i = 0; i < hijos; i++) minimo += MIN_HIJO[Math.min(i, 3)] * entero;
  minimo += 2800 * entero * menores3;
  const limite = EXENTOS[sit][Math.min(hijos, 2)];
  const exento = limite != null && retrib <= limite;
  let cuota = 0;
  if (!exento) {
    cuota = Math.max(0, escala(base) - escala(minimo));
    // Límite del 43 % de lo que pasa del mínimo exento (artículo 85.3 del Reglamento), para los sueldos de hasta 35.200 €.
    if (retrib <= 35200 && limite != null) cuota = Math.min(cuota, (retrib - limite) * 0.43);
  }
  let tipo = retrib > 0 ? Math.floor((cuota / retrib) * 10000 + 1e-9) / 100 : 0;
  const minimoTemporal = !!e.temporal && tipo < 2;
  if (minimoTemporal) tipo = 2;
  return { tipo, importe: r2((retrib * tipo) / 100), exento: exento && !minimoTemporal, minimoTemporal, base: r2(base), minimo: r2(minimo), reduccion: red20, limite };
}

/** Lo que paga la empresa a la Seguridad Social por el sueldo: la misma base que la del trabajador, con sus tipos. */
export function cotizacionEmpresa(bruto: number, temporal = false, baseMaxima = COTIZACION.baseMaxima) {
  const E = COTIZACION_EMPRESA;
  const alMes = bruto / 12;
  const base = Math.min(alMes, baseMaxima);
  const tipo = E.comunes + (temporal ? E.desempleo.temporal : E.desempleo.indefinido) + E.fogasa + E.formacion + E.mei + E.accidentes;
  let solidaridad = 0; let desde = baseMaxima;
  for (const [hasta, pct] of E.solidaridad) {
    const tope = baseMaxima * hasta;
    if (alMes > desde) solidaridad += (Math.min(alMes, tope) - desde) * (pct / 100);
    desde = tope;
  }
  const ordinaria = r2(base * 12 * (tipo / 100)); const extra = r2(solidaridad * 12);
  return { tipo: r2(tipo), base: r2(base), ordinaria, solidaridad: extra, total: r2(ordinaria + extra) };
}

/** La nómina del año: cotización, retención y lo que queda. */
export function sueldoNeto(e: EntradaNomina) {
  const bruto = Math.max(0, e.bruto);
  const pagas = e.pagas === 12 ? 12 : 14;
  const ss = cotizacion(bruto, !!e.temporal, e.baseMaxima);
  const ret = retencion({ ...e, bruto }, ss.total);
  const neto = r2(bruto - ss.total - ret.importe);
  // La cotización se descuenta en las doce mensualidades; la retención, en cada paga.
  const paga = bruto / pagas;
  const mes = r2(paga - ss.total / 12 - (paga * ret.tipo) / 100);
  const extra = pagas === 14 ? r2(paga - (paga * ret.tipo) / 100) : null;
  const pct = (v: number) => (bruto > 0 ? Math.round((v / bruto) * 1000) / 10 : 0);
  return {
    bruto, pagas, neto, mes, extra, cotizacion: ss, retencion: ret,
    reparto: { neto: pct(neto), irpf: pct(ret.importe), cotizacion: pct(ss.total) },
  };
}

export interface Deciles { periodo: string; limites: number[]; medias: number[] }
/** En qué decil de los salarios brutos mensuales cae un sueldo y qué parte de los asalariados gana menos. Dentro de cada decil se reparte en línea recta entre sus dos límites; en el primero y el último, que no tienen límite por un lado, solo se da el decil. */
export function puestoSalario(brutoAlMes: number, d: Deciles) {
  const L = d.limites;
  let decil = 1;
  for (let k = 0; k < L.length; k++) if (brutoAlMes >= L[k]) decil = k + 2;
  let masQue: number;
  if (decil === 1) masQue = 0;
  else if (decil === 10) masQue = 90;
  else masQue = Math.floor(10 * (decil - 1) + (10 * (brutoAlMes - L[decil - 2])) / (L[decil - 1] - L[decil - 2]));
  return { decil, masQue };
}

/** La frase del puesto: el lado mayor, como en las fichas de municipio. */
export function frasePuesto(p: { decil: number; masQue: number }): string {
  if (p.decil === 10) return 'Estás en el 10 % de los asalariados que más ganan';
  if (p.decil === 1) return 'Estás en el 10 % de los asalariados que menos ganan';
  return p.masQue >= 50 ? `Ganas más que el ${p.masQue} % de los asalariados` : `Ganas menos que el ${100 - p.masQue} % de los asalariados`;
}
