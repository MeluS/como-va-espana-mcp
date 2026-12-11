// Cotejo de una cifra que alguien ha escrito con una serie publicada. Cálculo puro: no lee ficheros ni usa IA.
// Lo usa el servidor MCP (`comprobar_cifras`, worker/mcp/cotejo.js) y lo usará el chat, para que el veredicto
// sea el mismo en todos los canales.
//
// Reglas del proyecto (8 de diciembre de 2026):
//  - El veredicto habla de la cifra, nunca de quien la dice, y lleva siempre el periodo.
//  - «No coincide» exige certeza: con el dato, el lugar o el periodo dudosos, se queda en «no comparable».
//  - La ausencia no es cero: lo que no tenemos es «sin dato», no un error.
//  - Una cifra coincide si, redondeada a los decimales que usa el texto, es la nuestra redondeada igual.
import { tNum } from './format.ts';

export type Punto = { t: string; v: number };
export type Familia = 'pct' | 'puntos' | 'eur' | 'usd' | 'num';
/** `tiempo`: la unidad es una duración («días», «años», «horas/año»), que no es lo mismo que contar personas o cosas. */
export type Unidad = { familia: Familia; escala: number; por: string[]; tiempo?: string };
export type Veredicto =
  | 'coincide' | 'coincide_dato_superado' | 'coincide_otro_periodo' | 'coincide_cifra_revisada'
  | 'no_coincide' | 'no_comparable' | 'sin_dato' | 'no_comprobable';
/** Una revisión de la fuente: el día, el periodo, lo que decía antes y lo que dice ahora. */
export type Revision = { fecha: string; t: string; antes: number; ahora: number };
export type Ajuste = 'exacto' | 'redondeo' | 'redondeo_amplio' | 'truncado' | 'aproximado';
/** Cómo da la cifra el texto: tal cual, como suelo («más de»), como techo («menos de») o a ojo («unos», «casi», «cerca de»). */
export type Matiz = 'exacta' | 'mas_de' | 'menos_de' | 'aproximada';

export const VEREDICTOS: Record<Veredicto, string> = {
  coincide: 'Coincide',
  coincide_dato_superado: 'Coincide con un dato ya superado',
  coincide_otro_periodo: 'Coincide con otro periodo',
  coincide_cifra_revisada: 'Coincide con una cifra que la fuente revisó después',
  no_coincide: 'No coincide',
  no_comparable: 'No comparable',
  sin_dato: 'Sin dato',
  no_comprobable: 'No comprobable',
};

// --- Unidades ----------------------------------------------------------------------------------------------

const llano = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const DENOMINADOR: [RegExp, string][] = [
  [/^(m2|m²|metro|metros)$/, 'm2'], [/^(m3|m³)$/, 'm3'], [/^(mes|meses)$/, 'mes'], [/^(ano|anos)$/, 'ano'], [/^(dia|dias)$/, 'dia'],
  [/^(hab|habitante|habitantes|persona|personas|capita)$/, 'hab'], [/^(trabajador|trabajadores)$/, 'trab'], [/^(litro|litros|l)$/, 'litro'],
  [/^(km|kilometro|kilometros)$/, 'km'], [/^(noche|noches)$/, 'noche'], [/^(hectarea|hectareas|ha)$/, 'ha'], [/^(kg|kilo|kilos)$/, 'kg'],
  [/^(mwh|megavatio|megavatios)$/, 'mwh'], [/^(kwh|kilovatio|kilovatios)$/, 'kwh'], [/^(barril|barriles)$/, 'barril'], [/^(mil|millar)$/, '1000hab'],
];
const denominador = (w: string) => DENOMINADOR.find(([re]) => re.test(w))?.[1] ?? w;

/** Lo que mide una unidad escrita a mano («%», «millones de personas», «€/m² al mes», «por 100.000 hab.»). */
export function unidadDe(texto: string | null | undefined): Unidad {
  const s = llano(String(texto ?? '')).replace(/‰/g, ' por mil ').replace(/\s+/g, ' ').trim();
  // La escala es la de delante del denominador: «miles de euros por km» son miles; «por mil habitantes», no.
  const cabeza = s.split(/\/|\bpor\b|\bal\b|\ba la\b|\bcada\b/)[0];
  let escala = 1;
  if (/\bbillon(es)?\b/.test(cabeza)) escala = 1e12;
  else if (/\bmiles de millones\b|\bmil millones\b/.test(cabeza)) escala = 1e9;
  else if (/\bmillon(es)?\b/.test(cabeza)) escala = 1e6;
  else if (/\bmiles\b|\bmil\b/.test(cabeza)) escala = 1e3;
  const familia: Familia = /%|\bpor ciento\b|\bporcentaje\b/.test(s) ? 'pct'
    : /\bpuntos?\b|\bpp\b|\bp\.p\./.test(s) && !/\bbasicos?\b/.test(s) ? 'puntos'
    : /\$|\bdolar(es)?\b|\busd\b/.test(cabeza) ? 'usd'
    : /€|\beuros?\b|\beur\b/.test(s) ? 'eur' : 'num';
  // Lo que va detrás de «/», «por», «al» o «cada»: el denominador («por 100.000 hab.» no es «por 1.000 hab.»).
  const por = new Set<string>();
  for (const m of s.matchAll(/(?:\/|\bpor\b|\bal\b|\ba la\b|\bcada\b)\s*(?:cada\s+)?(\d[\d.]*)?\s*([a-z0-9²³]+)/g)) {
    if (m[2] === 'ciento' || /^(de|del|la|el|los|las)$/.test(m[2])) continue;
    const d = denominador(m[2]);
    por.add(m[1] && d !== '1000hab' ? `${m[1].replace(/\./g, '')}${d}` : d);
  }
  // «kg por habitante y año».
  if (por.size) for (const m of s.matchAll(/\by (dia|mes|ano)\b/g)) por.add(m[1]);
  if (/\bmensual(es)?\b/.test(s)) por.add('mes');
  if (/\banual(es)?\b/.test(s)) por.add('ano');
  if (/\bper capita\b/.test(s)) por.add('hab');
  // «124 días» no es «897.000 pacientes»: una duración solo se compara con la misma duración.
  const tiempo = familia === 'num' ? /^(?:de )?(dia|mes|ano|hora|semana|minuto)(?:s|es)?\b/.exec(cabeza.replace(/\b(billon(es)?|miles de millones|mil millones|millon(es)?|miles|mil)\b/g, '').trim())?.[1] : undefined;
  return { familia, escala, por: [...por].sort(), ...(tiempo ? { tiempo } : {}) };
}

/** Si dos unidades miden lo mismo. El texto puede callar el denominador («620 €» por «620 €/mes»), pero no contradecirlo. */
export function compatibles(texto: Unidad, serie: Unidad): boolean {
  // Un índice se da en «puntos» o sin unidad («el IBEX está en 17.000»): para un nivel es lo mismo.
  const llana = (f: Familia) => (f === 'puntos' ? 'num' : f);
  if (llana(texto.familia) !== llana(serie.familia)) return false;
  if (texto.tiempo && texto.tiempo !== serie.tiempo) return false;
  if (!texto.por.length) return true;
  if (!serie.por.length) return false;
  return texto.por.every((d) => serie.por.includes(d));
}

// --- Precisión y comparación ---------------------------------------------------------------------------------

/** Media unidad de la última cifra escrita: 10,2 → 0,05; 2.400.000 → 50.000 (los ceros finales de un número grande son redondeo). */
export function media(valor: number): number {
  const a = Math.abs(valor);
  if (!Number.isFinite(a)) return 0;
  const s = a.toString();
  if (/e/i.test(s)) return a * 5e-3;
  const dec = s.includes('.') ? s.length - s.indexOf('.') - 1 : 0;
  if (dec > 0) return 0.5 * 10 ** -dec;
  const ceros = a >= 1000 ? s.length - s.replace(/0+$/, '').length : 0;
  return 0.5 * 10 ** ceros;
}

export type Comparacion = { coincide: boolean; ajuste: Ajuste | null; diferencia: number; relativa: number | null };

/**
 * Compara la cifra del texto con la nuestra, las dos en la unidad de la serie.
 * `h` es la media unidad de la cifra del texto y `hSerie` la de la serie tal como se publica.
 * `truncable`: una cifra grande dicha en redondo («49 millones» por 49,9) también vale si es la nuestra sin los decimales.
 */
export function comparar(deTexto: number, nuestra: number, h: number, hSerie: number, matiz: Matiz = 'exacta', holgura = 1, truncable = false): Comparacion {
  const dif = nuestra - deTexto;
  // «Unos 300 €», «casi 3 millones»: además del redondeo, se admite un 5 % de la cifra.
  const hTexto = matiz === 'aproximada' ? Math.max(h, 0.05 * Math.abs(deTexto)) : h;
  const tol = Math.max(hTexto * holgura, hSerie) * (1 + 1e-9) + 1e-12;
  const rel = deTexto !== 0 ? Math.abs(dif) / Math.abs(deTexto) : null;
  let ok = Math.abs(dif) <= tol;
  // «Más de 2,4 millones» vale con cualquier cifra por encima; «menos de», por debajo.
  if (!ok && matiz === 'mas_de') ok = dif > 0;
  if (!ok && matiz === 'menos_de') ok = dif < 0;
  let truncado = false;
  if (!ok && truncable && matiz === 'exacta' && deTexto !== 0 && Math.sign(nuestra) === Math.sign(deTexto) && Math.abs(nuestra) > Math.abs(deTexto) && Math.abs(dif) < 2 * h * (1 - 1e-9)) ok = truncado = true;
  if (!ok) return { coincide: false, ajuste: null, diferencia: dif, relativa: rel };
  const exacto = Math.abs(dif) <= hSerie * (1 + 1e-9) + 1e-12;
  const amplio = matiz === 'exacta' && rel !== null && rel > 0.05;
  const dentro = Math.abs(dif) <= Math.max(h * holgura, hSerie) * (1 + 1e-9) + 1e-12;
  if (truncado) return { coincide: true, ajuste: 'truncado', diferencia: dif, relativa: rel };
  return { coincide: true, ajuste: exacto ? 'exacto' : matiz === 'aproximada' && !dentro ? 'aproximado' : amplio ? 'redondeo_amplio' : 'redondeo', diferencia: dif, relativa: rel };
}

// --- Periodos ------------------------------------------------------------------------------------------------

/** Cuánto dura un periodo, en años. */
export function duracion(t: string): number {
  if (t.length === 4) return 1;
  if (t[5] === 'Q') return 0.25;
  if (t[5] === 'S') return 0.5;
  if (t.length === 7) return 1 / 12;
  return 1 / 372;
}
const EPS = 1e-6;
const inicio = (t: string) => tNum(t);
const fin = (t: string) => tNum(t) + duracion(t);
/** Si el periodo `dentro` cae entero en `fuera` («2026-Q3» en «2026»; «2026-08» en «2026-Q3»). */
export const contiene = (fuera: string, dentro: string) => inicio(dentro) >= inicio(fuera) - EPS && fin(dentro) <= fin(fuera) + EPS;
/** Un día (AAAA-MM-DD) como año con decimales. */
export const diaNum = (dia: string) => tNum(dia.slice(0, 10));
/** El mismo periodo, `anios` años antes («2026-Q3» → «2025-Q3»). */
export const haceAnios = (t: string, anios: number) => `${Number(t.slice(0, 4)) - anios}${t.slice(4)}`;
/**
 * El punto del mismo periodo `anios` años antes. En las series con fecha (semanales, diarias con huecos) el día
 * no se repite de un año a otro: vale el más cercano a menos de una semana, como hace la web en «hace un año».
 */
export function unAnioAntes(pts: Punto[], t: string, anios = 1): Punto | null {
  const objetivo = haceAnios(t, anios);
  const igual = pts.find((p) => p.t === objetivo);
  if (igual || t.length !== 10) return igual ?? null;
  const dia = Date.parse(objetivo.endsWith('-02-29') ? `${objetivo.slice(0, 4)}-02-28` : objetivo);
  const semana = 7 * 86400000;
  let cerca: Punto | null = null;
  let distancia = Infinity;
  for (const p of pts) {
    if (p.t.length !== 10) continue;
    const d = Math.abs(Date.parse(p.t) - dia);
    if (d <= semana && d < distancia) { cerca = p; distancia = d; }
  }
  return cerca;
}

// --- Cotejo de un nivel ---------------------------------------------------------------------------------------

export type Serie = {
  puntos: Punto[];
  unidad: Unidad;
  /** Decimales con los que se publica la serie. */
  decimales: number;
  /** Revisiones de la fuente a cifras ya publicadas, si hay historial. */
  revisiones?: Revision[];
  /** La serie tal como estaba publicada en la fecha del texto, si el historial llega hasta ese día. */
  enFecha?: Punto[] | null;
  /** Año (con decimales) en que cambia la definición de la serie. */
  ruptura?: number | null;
};
export type Afirmacion = {
  valor: number;
  unidad: Unidad;
  /** Periodo que dice el texto, ya normalizado («2026», «2026-Q3», «2026-08»), o null si no lo dice. */
  periodo: string | null;
  matiz?: Matiz;
};
export type Opciones = { fechaTexto?: string | null };
export type Resultado = {
  veredicto: Veredicto;
  /** Por qué, en una clave que el servidor convierte en frase. */
  motivo?: string;
  /** El punto de la serie con el que se ha comparado. */
  punto?: Punto;
  /** El punto del periodo que cita el texto, cuando la cifra coincide con otro. */
  citado?: Punto;
  ultimo?: Punto;
  ajuste?: Ajuste | null;
  /** Nuestra cifra menos la del texto, en la unidad de la serie. */
  diferencia?: number;
  relativa?: number | null;
  /** Si el dato con el que coincide era el último publicado en la fecha del texto. */
  vigente_entonces?: boolean | 'probable';
  revision?: Revision;
  /** En una variación: desde qué punto, cómo se ha calculado y cuánto da. */
  base?: Punto;
  modo?: 'relativa' | 'diferencia' | 'absoluta';
  calculado?: number;
  referencia?: 'un_anio' | 'periodo_anterior' | 'desde';
  otras_lecturas?: { referencia: string; base: Punto; calculado: number; modo: string }[];
};

// Un texto cita el último dato, alguno de los inmediatamente anteriores (el último no siempre estaba publicado) o el de un
// año antes. Más atrás, que una cifra redonda coincida con algún periodo es casualidad: no se busca.
const VENTANA_PUNTOS = 4;

/** La cifra del texto, en la unidad de la serie. */
const aSerie = (valor: number, texto: Unidad, serie: Unidad) => valor * texto.escala / serie.escala;

function comparador(af: Afirmacion, serie: Serie, holgura = 1) {
  const deTexto = aSerie(af.valor, af.unidad, serie.unidad);
  const h = media(af.valor) * af.unidad.escala / serie.unidad.escala;
  const hSerie = 0.5 * 10 ** -serie.decimales;
  // «49 millones», «2.400.000»: una cifra grande en redondo suele ir truncada.
  const truncable = af.unidad.escala > 1 || (Number.isInteger(af.valor) && Math.abs(af.valor) >= 1000 && af.valor % 10 === 0);
  return (v: number) => comparar(deTexto, v, h, hSerie, af.matiz ?? 'exacta', holgura, truncable);
}

/** Un periodo vecino del citado cuya cifra cumple: los dos de antes, los dos de después o el mismo de un año antes o después. */
function vecino(pts: Punto[], t: string, cumple: (p: Punto) => boolean, excluidos: Set<string>): Punto | null {
  const c = inicio(t);
  const i = pts.findIndex((p) => inicio(p.t) >= c - EPS);
  const k = i < 0 ? pts.length : i;
  const cerca = [pts[k - 1], pts[k + 1], pts[k], pts[k - 2], pts[k + 2], unAnioAntes(pts, t), unAnioAntes(pts, t, -1)];
  return cerca.find((p): p is Punto => !!p && !excluidos.has(p.t) && cumple(p)) ?? null;
}

const revisada = (serie: Serie, t: string, cmp: (v: number) => Comparacion) =>
  [...(serie.revisiones ?? [])].reverse().find((r) => r.t === t && cmp(r.antes).coincide) ?? null;

/**
 * Coteja una cifra («el paro está en el 10,2 %») con la serie. No decide si la serie es la que el texto quería
 * decir: eso lo hace quien llama, que rebaja un «no coincide» a «no comparable» cuando hay más de una lectura.
 */
export function cotejarNivel(af: Afirmacion, serie: Serie, op: Opciones = {}): Resultado {
  const pts = serie.puntos;
  if (!pts.length) return { veredicto: 'sin_dato', motivo: 'serie_vacia' };
  if (!compatibles(af.unidad, serie.unidad)) return { veredicto: 'no_comparable', motivo: 'unidad', ultimo: pts[pts.length - 1] };
  const cmp = comparador(af, serie);
  const L = pts[pts.length - 1];
  const conAjuste = (r: Resultado, p: Punto): Resultado => { const c = cmp(p.v); return { ...r, ajuste: c.ajuste, diferencia: c.diferencia, relativa: c.relativa }; };

  if (af.periodo) {
    const t = af.periodo;
    const exacto = pts.find((p) => p.t === t) ?? null;
    // El texto y la serie no van al mismo ritmo: los puntos de dentro del periodo citado, o el que lo contiene.
    const dentro = exacto ? [] : pts.filter((p) => contiene(t, p.t));
    const fuera = exacto || dentro.length ? null : pts.find((p) => contiene(p.t, t)) ?? null;
    const propios = exacto ? [exacto] : dentro.length ? dentro : fuera ? [fuera] : [];
    if (!propios.length) {
      if (inicio(t) >= fin(L.t) - EPS) {
        // Cita un periodo que la fuente aún no ha publicado: si la cifra es la del último, es de otro periodo.
        if (cmp(L.v).coincide) return conAjuste({ veredicto: 'coincide_otro_periodo', motivo: 'periodo_no_publicado', punto: L, ultimo: L }, L);
        return { veredicto: 'sin_dato', motivo: 'periodo_no_publicado', ultimo: L };
      }
      if (fin(t) <= inicio(pts[0].t) + EPS) return { veredicto: 'sin_dato', motivo: 'antes_de_la_serie', ultimo: L };
      return { veredicto: 'sin_dato', motivo: 'periodo_sin_dato', ultimo: L };
    }
    // Un año frente a una serie mensual: vale el último dato del año (una población, una deuda). Otro mes de ese año solo
    // si la cifra es precisa: «13 millones en 2025» coincide con algún mes por casualidad y suele ser un total.
    const precisa = dentro.length <= 1 || media(af.valor) <= 0.01 * Math.abs(af.valor);
    const bien = [...propios].reverse().find((p, k) => (k === 0 || precisa) && cmp(p.v).coincide);
    if (bien) return conAjuste({ veredicto: 'coincide', motivo: exacto ? undefined : dentro.length ? 'dentro_del_periodo' : 'periodo_mas_amplio', punto: bien, ultimo: L }, bien);
    for (const p of propios) {
      const rev = revisada(serie, p.t, cmp);
      if (rev) return { veredicto: 'coincide_cifra_revisada', punto: p, revision: rev, ultimo: L };
    }
    const otro = vecino(pts, t, (p) => cmp(p.v).coincide, new Set(propios.map((p) => p.t)));
    const citado = propios[propios.length - 1];
    if (otro) return conAjuste({ veredicto: 'coincide_otro_periodo', punto: otro, citado, ultimo: L }, otro);
    // Un año frente a una serie trimestral o mensual: puede ser una media o un acumulado, que no calculamos.
    if (!exacto) return { veredicto: 'no_comparable', motivo: 'frecuencia', punto: citado, ultimo: L };
    return conAjuste({ veredicto: 'no_coincide', punto: exacto, ultimo: L }, exacto);
  }

  // Sin periodo: el texto habla del dato de su momento. Con su fecha, no puede citar lo que empezó después.
  const corte = op.fechaTexto ? diaNum(op.fechaTexto) : Infinity;
  const elegibles = pts.filter((p) => inicio(p.t) <= corte + EPS);
  if (!elegibles.length) return { veredicto: 'sin_dato', motivo: 'antes_de_la_serie', ultimo: L };
  const Lt = elegibles[elegibles.length - 1];
  // Lo que estaba publicado de verdad ese día, cuando el historial llega hasta entonces (con las cifras de entonces).
  const entonces = serie.enFecha?.length ? serie.enFecha[serie.enFecha.length - 1] : null;
  if (entonces && cmp(entonces.v).coincide) {
    const hoy = pts.find((p) => p.t === entonces.t);
    if (entonces.t === L.t && hoy && cmp(hoy.v).coincide) return conAjuste({ veredicto: 'coincide', punto: L, ultimo: L }, L);
    if (hoy && !cmp(hoy.v).coincide) {
      const rev = revisada(serie, entonces.t, cmp);
      return { veredicto: 'coincide_cifra_revisada', punto: hoy, ultimo: L, vigente_entonces: true, ...(rev ? { revision: rev } : { revision: { fecha: '', t: entonces.t, antes: entonces.v, ahora: hoy.v } }) };
    }
    return conAjuste({ veredicto: 'coincide_dato_superado', punto: hoy ?? entonces, ultimo: L, vigente_entonces: true }, (hoy ?? entonces));
  }
  if (cmp(Lt.v).coincide) {
    if (Lt.t === L.t) return conAjuste({ veredicto: 'coincide', punto: L, ultimo: L }, L);
    return conAjuste({ veredicto: 'coincide_dato_superado', punto: Lt, ultimo: L, vigente_entonces: entonces ? false : 'probable' }, Lt);
  }
  const ventana = elegibles.slice(-VENTANA_PUNTOS);
  for (let k = ventana.length - 2; k >= 0; k--) {
    const p = ventana[k];
    if (!cmp(p.v).coincide) continue;
    // Sin historial no se sabe qué día salió cada dato: los dos anteriores al último elegible pudieron ser el vigente.
    const vigente = entonces ? false : op.fechaTexto && k >= ventana.length - 3 ? 'probable' : false;
    return conAjuste({ veredicto: 'coincide_dato_superado', punto: p, ultimo: L, vigente_entonces: vigente }, p);
  }
  // El mismo periodo de un año antes: es la cifra con la que se compara el último dato, y se confunde con él.
  for (const q of ventana.slice(-2).reverse()) {
    const p = unAnioAntes(pts, q.t);
    if (p && !ventana.includes(p) && cmp(p.v).coincide) return conAjuste({ veredicto: 'coincide_dato_superado', motivo: 'un_anio_antes', punto: p, ultimo: L, vigente_entonces: false }, p);
  }
  for (const p of ventana.slice(-3).reverse()) {
    const rev = revisada(serie, p.t, cmp);
    if (rev) return { veredicto: 'coincide_cifra_revisada', punto: p, revision: rev, ultimo: L };
  }
  return conAjuste({ veredicto: 'no_coincide', punto: Lt, ultimo: L, motivo: op.fechaTexto ? undefined : 'sin_fecha' }, Lt);
}

// --- Cotejo de una variación -----------------------------------------------------------------------------------

export type Variacion = Afirmacion & {
  /** Desde cuándo dice el texto que cambia («2018», «2025-Q3»), o null si no lo dice. */
  desde: string | null;
  /** Si el texto dice que sube o que baja. Sin él se compara solo el tamaño del cambio. */
  sentido?: 'sube' | 'baja' | null;
  /** Cuando el texto dice respecto a qué sin dar el periodo: «en un año», «respecto al mes anterior». */
  respecto?: 'un_anio' | 'periodo_anterior' | null;
};

/** El punto de la serie que corresponde a un periodo citado: el mismo, el que lo contiene o, si es un año frente a una
 * serie más fina, el mismo tramo del año que `como` («desde 2018» frente al tercer trimestre de 2026 es el tercero de 2018). */
function puntoDe(pts: Punto[], t: string, como?: string): Punto | null {
  const exacto = pts.find((p) => p.t === t);
  if (exacto) return exacto;
  if (t.length === 4 && como && como.length > 4) {
    const igual = pts.find((p) => p.t === `${t}${como.slice(4)}`);
    if (igual) return igual;
  }
  return pts.find((p) => contiene(p.t, t)) ?? null;
}

/**
 * Coteja un cambio («ha subido un 12 % desde 2018», «30.000 parados menos que hace un año») calculándolo con la serie.
 * `yaEsVariacion`: el indicador ya es una variación anual (el IPC, el crecimiento del PIB) y su valor es el cambio.
 */
export function cotejarVariacion(af: Variacion, serie: Serie, op: Opciones & { yaEsVariacion?: boolean } = {}): Resultado {
  const pts = serie.puntos;
  if (!pts.length) return { veredicto: 'sin_dato', motivo: 'serie_vacia' };
  const L = pts[pts.length - 1];
  if (op.yaEsVariacion) {
    if (af.desde) return { veredicto: 'no_comparable', motivo: 'ya_es_variacion', ultimo: L };
    const valor = af.sentido === 'baja' ? -Math.abs(af.valor) : af.valor;
    return cotejarNivel({ ...af, valor }, serie, op);
  }
  const tf = af.unidad.familia, sf = serie.unidad.familia;
  // En % se compara el cambio relativo (y, entre porcentajes, también la diferencia: «sube un 2 %» por «2 puntos» es corriente).
  // En puntos, la diferencia: entre porcentajes o, en un índice o una prima («12 puntos más»), en la unidad de la serie.
  const modos: ('relativa' | 'diferencia' | 'absoluta')[] =
    tf === 'pct' ? (sf === 'pct' || sf === 'puntos' ? ['relativa', 'diferencia'] : ['relativa'])
      : tf === 'puntos' ? (sf === 'pct' ? ['diferencia'] : sf === 'puntos' || sf === 'num' ? ['absoluta'] : [])
        : compatibles(af.unidad, serie.unidad) ? ['absoluta'] : [];
  if (!modos.length) return { veredicto: 'no_comparable', motivo: 'unidad', ultimo: L };
  const corte = op.fechaTexto ? diaNum(op.fechaTexto) : Infinity;
  const elegibles = pts.filter((p) => inicio(p.t) <= corte + EPS);
  if (!elegibles.length) return { veredicto: 'sin_dato', motivo: 'antes_de_la_serie', ultimo: L };
  // Los finales posibles: el periodo citado, o el último elegible y, por si el texto es de antes, el anterior.
  let finales: Punto[];
  // Un mes o un año frente a una serie diaria (o mensual): el cambio puede ser entre medias o totales, que no se calculan.
  let agregado = false;
  if (af.periodo) {
    const exacto = puntoDe(pts, af.periodo);
    const f = exacto ?? [...pts].reverse().find((p) => contiene(af.periodo!, p.t)) ?? null;
    agregado = !exacto && !!f;
    if (!f) return { veredicto: 'sin_dato', motivo: inicio(af.periodo) >= fin(L.t) - EPS ? 'periodo_no_publicado' : 'periodo_sin_dato', ultimo: L };
    finales = [f];
  } else finales = elegibles.slice(-2).reverse();

  const h = media(af.valor);
  const hSerie = 0.5 * 10 ** -serie.decimales;
  const firmado = af.sentido === 'baja' ? -Math.abs(af.valor) : af.sentido === 'sube' ? Math.abs(af.valor) : af.valor;
  const conSigno = af.sentido != null || af.valor < 0;
  const calcula = (E: Punto, B: Punto, modo: 'relativa' | 'diferencia' | 'absoluta') =>
    modo === 'relativa' ? (B.v === 0 ? NaN : (E.v - B.v) / Math.abs(B.v) * 100) : E.v - B.v;
  const prueba = (E: Punto, B: Punto, modo: 'relativa' | 'diferencia' | 'absoluta') => {
    const c = calcula(E, B, modo);
    if (!Number.isFinite(c)) return null;
    // Un cambio se calcula con cifras ya redondeadas: se admite una unidad entera de la última cifra del texto.
    const enSerie = modo === 'absoluta';
    const objetivo = enSerie ? firmado * af.unidad.escala / serie.unidad.escala : firmado;
    const hh = enSerie ? h * af.unidad.escala / serie.unidad.escala : h;
    const hs = modo === 'relativa' ? 0 : hSerie;
    const r = conSigno ? comparar(objetivo, c, hh, hs, af.matiz ?? 'exacta', 2) : comparar(Math.abs(objetivo), Math.abs(c), hh, hs, af.matiz ?? 'exacta', 2);
    return { c, r };
  };
  const rota = (B: Punto, E: Punto) => serie.ruptura != null && inicio(B.t) < serie.ruptura - EPS && inicio(E.t) >= serie.ruptura - EPS;

  let primera: Resultado | null = null;
  const lecturas: NonNullable<Resultado['otras_lecturas']> = [];
  for (let k = 0; k < finales.length; k++) {
    const E = finales[k];
    const bases: [Punto | null, 'un_anio' | 'periodo_anterior' | 'desde'][] = af.desde
      ? [[puntoDe(pts, af.desde, E.t), 'desde']]
      : ([[unAnioAntes(pts, E.t), 'un_anio'], [pts[pts.indexOf(E) - 1] ?? null, 'periodo_anterior']] as [Punto | null, 'un_anio' | 'periodo_anterior'][])
        .filter(([, r]) => !af.respecto || r === af.respecto);
    for (const [B, referencia] of bases) {
      if (!B || B.t === E.t) continue;
      if (rota(B, E)) { primera ??= { veredicto: 'no_comparable', motivo: 'ruptura', punto: E, base: B, ultimo: L }; continue; }
      for (const modo of modos) {
        const p = prueba(E, B, modo);
        if (!p) continue;
        if (k === 0 && !lecturas.some((l) => l.referencia === referencia && l.modo === modo)) lecturas.push({ referencia, base: B, calculado: p.c, modo });
        if (p.r.coincide) {
          const veredicto: Veredicto = E.t === L.t || af.periodo ? 'coincide' : 'coincide_dato_superado';
          return { veredicto, punto: E, base: B, modo, calculado: p.c, referencia, ajuste: p.r.ajuste, ultimo: L, ...(veredicto === 'coincide_dato_superado' ? { vigente_entonces: op.fechaTexto && k === 0 ? 'probable' as const : false } : {}) };
        }
        primera ??= { veredicto: 'no_coincide', punto: E, base: B, modo, calculado: p.c, referencia, diferencia: p.r.diferencia, ultimo: L };
      }
    }
  }
  if (!primera) return { veredicto: 'sin_dato', motivo: 'base_sin_dato', ultimo: L };
  if (primera.veredicto === 'no_comparable') return primera;
  if (agregado) return { veredicto: 'no_comparable', motivo: 'frecuencia', punto: primera.punto, ultimo: L, otras_lecturas: lecturas };
  // Sin «desde», el texto no dice respecto a cuándo: ninguna de las lecturas naturales cuadra, pero puede haber otra.
  if (!af.desde && !af.respecto) return { veredicto: 'no_comparable', motivo: 'sin_referencia', punto: primera.punto, ultimo: L, otras_lecturas: lecturas };
  return { ...primera, otras_lecturas: lecturas.slice(1) };
}
