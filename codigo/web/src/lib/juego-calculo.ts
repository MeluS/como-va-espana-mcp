// «¿Más o menos?», el juego diario: elige las cinco preguntas de un día, las mismas para todos, sin acceso a ficheros,
// para que la página (en el navegador) y el servidor MCP (`juego_mas_o_menos`) den las mismas. Las cifras salen de
// /juego/datos.json (lib/juego.ts), que se rehace con cada dato nuevo: siempre el último dato publicado, con su periodo.
import { periodOf, fmtNumber } from './format';
import { hueco, cifraT, redondaT, perT, lugarT, type TrJuegos } from './juegos-tr';
// Los juegos comparan el dato con la precisión de cada serie. Redondear
// a millones o quitar los decimales de «personas por hogar» oculta diferencias.
export function cifraJuego(v: number, unidad: string, dec: number) {
  const u = unidad === '€/mes' ? '€ al mes' : unidad;
  return [fmtNumber(v, dec), u].filter(Boolean).join(' ');
}

export type JuegoLugar = { c: string; n: string; v: number };
export type JuegoDuelo = {
  id: string; nombre: string; pregunta: string; unidad: string; decimales: number; moment?: string;
  nivel: 'provincia' | 'comunidad'; t: string; lugares: JuegoLugar[];
  /** Lo que va tras la cifra: «, según el Índice Inmobiliario Fotocasa». */
  sufijo?: string;
  fuente: string; enlace: string; nota?: string;
};
export type JuegoUmbral = {
  id: string; nombre: string; unidad: string; decimales: number; moment?: string;
  ultimo: { t: string; v: number }; antes: { t: string; v: number } | null;
  /** El mismo periodo un año antes, para «¿ha subido o bajado?». */
  /** El dato del mismo periodo 1, 5 y 10 años antes, los que haya. */
  hace?: { anos: number; t: string; v: number }[];
  sufijo?: string;
  fuente: string; enlace: string; nota?: string;
};
export type JuegoDatos = { inicio: string; generado: string; duelos: JuegoDuelo[]; umbrales: JuegoUmbral[] };

export type JuegoPregunta = {
  numero: number; tipo: 'duelo' | 'umbral' | 'tendencia'; tema: string;
  contexto: string; pregunta: string;
  opciones: { mas: string; menos: string };
  respuesta: 'mas' | 'menos';
  solucion: string;
  periodo: string; t: string; moment?: string; fuente: string; enlace: string; nota?: string;
  /** Duelo: el lugar que se enseña y el que se adivina. */
  conocido?: { lugar: string; valor: number; texto: string };
  oculto?: { lugar: string; valor: number; texto: string };
  /** Umbral: la cifra de referencia y la de verdad. */
  umbral?: { valor: number; texto: string };
  dato?: { valor: number; texto: string };
};

/** Número aleatorio repetible a partir de una cadena (la fecha): mulberry32 sobre un hash FNV. */
export function azar(semilla: string) {
  let h = 2166136261;
  for (let k = 0; k < semilla.length; k++) { h ^= semilla.charCodeAt(k); h = Math.imul(h, 16777619); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Primer día de los juegos diarios: el n.º 1. */
export const INICIO_JUEGOS = '2026-12-11';

const DIA = 86400000;
/** Número del juego de una fecha (AAAA-MM-DD): el primero es el n.º 1. */
/** Cierra con punto sin duplicarlo («hab.» no lleva otro). */
const fin = (t: string) => (t.endsWith('.') ? t : t + '.');
/** «en 2024», pero «a 1 de octubre de 2025». */
const enPer = (per: string) => (/^\d{1,2} de /.test(per) ? `a ${per}` : `en ${per}`);

export const numeroDe = (D: Pick<JuegoDatos, 'inicio'>, fecha: string) => Math.round((Date.parse(`${fecha}T12:00:00Z`) - Date.parse(`${D.inicio}T12:00:00Z`)) / DIA) + 1;

/** Fecha de hoy en España peninsular (el juego cambia a medianoche de Madrid). */
export function hoyEnEspana(ahora: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(ahora);
}

/** Una cifra redonda cerca de v, para preguntar «¿más o menos de…?» sin que la respuesta esté en el filo. */
function redondo(v: number, r: () => number): number {
  const lejos = 0.08 + r() * 0.17; // entre un 8 % y un 25 % de distancia
  const objetivo = v * (r() < 0.5 ? 1 - lejos : 1 + lejos);
  const mag = 10 ** Math.floor(Math.log10(Math.abs(objetivo)));
  const pasos = [1, 2, 2.5, 5, 10];
  for (const p of pasos) {
    const paso = (mag * p) / 10;
    const c = Math.round(objetivo / paso) * paso;
    if (Math.abs(c - v) / Math.abs(v) >= 0.05) return Math.round(c * 1e6) / 1e6;
  }
  return Math.round(objetivo);
}

function duelo(d: JuegoDuelo, r: () => number, numero: number, T?: TrJuegos): JuegoPregunta | null {
  const xs = d.lugares;
  // La diferencia tiene que ser clara dentro de lo que varía el dato: en la esperanza de vida (81 a 86 años) un año ya es mucho.
  const vs = xs.map((x) => x.v), rango = Math.max(...vs) - Math.min(...vs);
  for (let intento = 0; intento < 60; intento++) {
    const a = xs[Math.floor(r() * xs.length)];
    const b = xs[Math.floor(r() * xs.length)];
    if (a === b) continue;
    const dif = Math.abs(a.v - b.v) / Math.max(Math.abs(a.v), Math.abs(b.v));
    if (dif < 0.06 && Math.abs(a.v - b.v) < rango * 0.2) continue;
    if (cifraJuego(a.v, d.unidad, d.decimales) === cifraJuego(b.v, d.unidad, d.decimales)) continue;
    const per = periodOf({ moment: d.moment }, d.t);
    const ta = cifraJuego(a.v, d.unidad, d.decimales), tb = cifraJuego(b.v, d.unidad, d.decimales);
    const respuesta = b.v > a.v ? 'mas' : 'menos';
    if (T) {
      // Las mismas preguntas, dichas en la lengua.
      const D = T.X.datos[`d:${d.id}`], C = T.C;
      const nombre = D?.n ?? d.nombre, an = lugarT(T, d.nivel, a.c, a.n), bn = lugarT(T, d.nivel, b.c, b.n), s = D ? D.s ?? '' : d.sufijo ?? '';
      const pl = perT(T, d.moment, d.t), la = cifraT(T, D, a.v, d.decimales), lb = cifraT(T, D, b.v, d.decimales);
      return {
        numero, tipo: 'duelo', tema: nombre,
        contexto: hueco(C.contextoDuelo, { nombre, lugar: an, cifra: `${la}${s}`, per: pl }),
        pregunta: (D?.p ?? d.pregunta).replace('{b}', bn).replace('{a}', an),
        opciones: { mas: C.mas, menos: C.menos }, respuesta,
        solucion: hueco(C.solucionDuelo, { r: respuesta === 'mas' ? C.mas : C.menos, b: bn, tb: lb, ta: la, a: an, s, per: pl }),
        periodo: pl, t: d.t, ...(d.moment ? { moment: d.moment } : {}), fuente: D?.f ?? d.fuente, enlace: D?.e ?? d.enlace, ...(d.nota ? { nota: D?.no ?? d.nota } : {}),
        conocido: { lugar: an, valor: a.v, texto: la }, oculto: { lugar: bn, valor: b.v, texto: lb },
      };
    }
    return {
      numero, tipo: 'duelo', tema: d.nombre,
      contexto: `${d.nombre} en ${a.n}: ${ta}${d.sufijo ?? ''} (${per}).`,
      pregunta: d.pregunta.replace('{b}', b.n).replace('{a}', a.n),
      opciones: { mas: 'Más', menos: 'Menos' }, respuesta,
      solucion: `${respuesta === 'mas' ? 'Más' : 'Menos'}: ${b.n}, ${tb}, frente a ${ta} en ${a.n}${d.sufijo ?? ''} (${per}).`,
      periodo: per, t: d.t, ...(d.moment ? { moment: d.moment } : {}), fuente: d.fuente, enlace: d.enlace, ...(d.nota ? { nota: d.nota } : {}),
      conocido: { lugar: a.n, valor: a.v, texto: ta }, oculto: { lugar: b.n, valor: b.v, texto: tb },
    };
  }
  return null;
}

function umbral(u: JuegoUmbral, r: () => number, numero: number, T?: TrJuegos): JuegoPregunta | null {
  const per = periodOf({ moment: u.moment }, u.ultimo.t);
  const c = Number(redondo(u.ultimo.v, r).toFixed(u.decimales));
  if (u.unidad.startsWith('%') && !u.unidad.includes('PIB') && c > 100) return null;
  const tc = cifraJuego(c, u.unidad, u.decimales).replace(/,0+(?=\D|$)/, ''), tv = cifraJuego(u.ultimo.v, u.unidad, u.decimales);
  if (cifraJuego(c, u.unidad, u.decimales) === tv) return null;
  const respuesta = u.ultimo.v > c ? 'mas' : 'menos';
  if (T) {
    const D = T.X.datos[`u:${u.id}`], C = T.C;
    const nombre = D?.n ?? u.nombre, s = D ? D.s ?? '' : u.sufijo ?? '', pl = perT(T, u.moment, u.ultimo.t);
    const lc = redondaT(T, D, c, u.decimales), lv = cifraT(T, D, u.ultimo.v, u.decimales);
    return {
      numero, tipo: 'umbral', tema: nombre,
      contexto: u.antes ? hueco(C.contextoAntes, { nombre, per: perT(T, u.moment, u.antes.t), cifra: `${cifraT(T, D, u.antes.v, u.decimales)}${s}` })
        : u.nombre.includes('España') ? fin(nombre) : hueco(C.enEspana, { nombre }),
      pregunta: hueco(C.preguntaUmbral, { per: pl, c: lc }),
      opciones: { mas: hueco(C.masDe, { c: lc }), menos: hueco(C.menosDe, { c: lc }) }, respuesta,
      solucion: hueco(C.solucionUmbral, { r: respuesta === 'mas' ? C.mas : C.menos, cifra: `${lv}${s}`, per: pl }),
      periodo: pl, t: u.ultimo.t, ...(u.moment ? { moment: u.moment } : {}), fuente: D?.f ?? u.fuente, enlace: D?.e ?? u.enlace, ...(u.nota ? { nota: D?.no ?? u.nota } : {}),
      umbral: { valor: c, texto: lc }, dato: { valor: u.ultimo.v, texto: lv },
    };
  }
  const contexto = u.antes ? fin(`${u.nombre} ${enPer(periodOf({ moment: u.moment }, u.antes.t))}: ${cifraJuego(u.antes.v, u.unidad, u.decimales)}${u.sufijo ?? ''}`) : fin(u.nombre.includes('España') ? u.nombre : `${u.nombre} en España`);
  return {
    numero, tipo: 'umbral', tema: u.nombre,
    contexto, pregunta: `¿Y en el último dato (${per}): más o menos de ${tc}?`,
    opciones: { mas: `Más de ${tc}`, menos: `Menos de ${tc}` }, respuesta,
    solucion: `${respuesta === 'mas' ? 'Más' : 'Menos'}: ${tv}${u.sufijo ?? ''} (${per}).`,
    periodo: per, t: u.ultimo.t, ...(u.moment ? { moment: u.moment } : {}), fuente: u.fuente, enlace: u.enlace, ...(u.nota ? { nota: u.nota } : {}),
    umbral: { valor: c, texto: tc }, dato: { valor: u.ultimo.v, texto: tv },
  };
}

const EN_ANOS: Record<number, string> = { 1: 'en un año', 5: 'en cinco años', 10: 'en diez años' };
const HACE: Record<number, string> = { 1: 'un año antes', 5: 'cinco años antes', 10: 'diez años antes' };

/** «¿Ha subido o bajado en uno, cinco o diez años?»: solo si el cambio es claro, para no preguntar por un redondeo. */
function tendencia(u: JuegoUmbral, r: () => number, numero: number, T?: TrJuegos): JuegoPregunta | null {
  const hs = (u.hace ?? []).filter((h) => h.v > 0 && Math.abs(u.ultimo.v - h.v) / h.v >= (h.anos === 1 ? 0.01 : 0.03)
    && cifraJuego(u.ultimo.v, u.unidad, u.decimales) !== cifraJuego(h.v, u.unidad, u.decimales));
  if (!hs.length) return null;
  const h = hs[Math.floor(r() * hs.length)];
  const per = periodOf({ moment: u.moment }, u.ultimo.t), perH = periodOf({ moment: u.moment }, h.t);
  const tv = cifraJuego(u.ultimo.v, u.unidad, u.decimales), th = cifraJuego(h.v, u.unidad, u.decimales);
  const respuesta = u.ultimo.v > h.v ? 'mas' : 'menos';
  if (T) {
    const D = T.X.datos[`u:${u.id}`], C = T.C, k = h.anos === 1 ? 0 : h.anos === 5 ? 1 : 2;
    const nombre = D?.n ?? u.nombre, s = D ? D.s ?? '' : u.sufijo ?? '', pl = perT(T, u.moment, u.ultimo.t);
    const lv = cifraT(T, D, u.ultimo.v, u.decimales), lh = cifraT(T, D, h.v, u.decimales);
    return {
      numero, tipo: 'tendencia', tema: nombre,
      contexto: hueco(C.contextoAntes, { nombre, per: perT(T, u.moment, h.t), cifra: `${lh}${s}` }),
      pregunta: hueco(C.preguntaTendencia, { plazo: C.enAnos[k], per: pl }),
      opciones: { mas: C.subido, menos: C.bajado }, respuesta,
      solucion: hueco(C.solucionTendencia, { r: respuesta === 'mas' ? C.subido : C.bajado, cifra: `${lv}${s}`, per: pl, antes: lh, hace: C.antes[k] }),
      periodo: pl, t: u.ultimo.t, ...(u.moment ? { moment: u.moment } : {}), fuente: D?.f ?? u.fuente, enlace: D?.e ?? u.enlace, ...(u.nota ? { nota: D?.no ?? u.nota } : {}),
      umbral: { valor: h.v, texto: lh }, dato: { valor: u.ultimo.v, texto: lv },
    };
  }
  return {
    numero, tipo: 'tendencia', tema: u.nombre,
    contexto: fin(`${u.nombre} ${enPer(perH)}: ${th}${u.sufijo ?? ''}`),
    pregunta: `¿Ha subido o ha bajado ${EN_ANOS[h.anos]}, hasta ${per}?`,
    opciones: { mas: 'Ha subido', menos: 'Ha bajado' }, respuesta,
    solucion: `${respuesta === 'mas' ? 'Ha subido' : 'Ha bajado'}: ${tv}${u.sufijo ?? ''} (${per}), frente a ${th} ${HACE[h.anos]}.`,
    periodo: per, t: u.ultimo.t, ...(u.moment ? { moment: u.moment } : {}), fuente: u.fuente, enlace: u.enlace, ...(u.nota ? { nota: u.nota } : {}),
    umbral: { valor: h.v, texto: th }, dato: { valor: u.ultimo.v, texto: tv },
  };
}

/**
 * Una pregunta suelta para los juegos libres (lib/juegos-libres.ts): la misma para la misma semilla y el mismo número.
 * El tema sale de una baraja fija de la semilla, así que no se repite hasta haber pasado por todos.
 */
export function preguntaLibre(D: JuegoDatos, semilla: string, k: number, T?: TrJuegos): JuegoPregunta | null {
  const mezcla = azar(`libre:${semilla}`);
  const cartas: { tipo: 'duelo' | 'umbral' | 'tendencia'; x: JuegoDuelo | JuegoUmbral }[] = [
    ...D.duelos.map((x) => ({ tipo: 'duelo' as const, x })), ...D.umbrales.map((x) => ({ tipo: 'umbral' as const, x })), ...D.umbrales.map((x) => ({ tipo: 'tendencia' as const, x })),
  ];
  for (let i = cartas.length - 1; i > 0; i--) { const j = Math.floor(mezcla() * (i + 1)); [cartas[i], cartas[j]] = [cartas[j], cartas[i]]; }
  const r = azar(`libre:${semilla}:${k}`);
  for (let salto = 0; salto < cartas.length; salto++) {
    const c = cartas[(k + salto * 7) % cartas.length];
    const p = c.tipo === 'duelo' ? duelo(c.x as JuegoDuelo, r, k + 1, T) : c.tipo === 'umbral' ? umbral(c.x as JuegoUmbral, r, k + 1, T) : tendencia(c.x as JuegoUmbral, r, k + 1, T);
    if (p) return p;
  }
  return null;
}

/**
 * Las cinco preguntas de un día: dos duelos, una contra una cifra, una de «¿ha subido o bajado?» y otra de cualquier
 * tipo, de cinco temas distintos, en orden repetible. Los temas van en una rueda fija que avanza cada día, para que
 * no se repitan hasta haber pasado por todos; lo que cambia al azar del día es el lugar, la cifra y el plazo.
 */
export function juegoDelDia(D: JuegoDatos, fecha: string, T?: TrJuegos) {
  const numero = numeroDe(D, fecha);
  const r = azar(`mas-o-menos:${fecha}`);
  const baraja = <T>(xs: T[], rr: () => number) => { const a = [...xs]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(rr() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  const rueda = <T extends { id: string }>(xs: T[], sal: string, paso: number, desfase = 0) => {
    const a = baraja([...xs].sort((x, y) => x.id.localeCompare(y.id)), azar(`rueda:${sal}`));
    const k = a.length ? ((((numero - 1) * paso + Math.floor(a.length * desfase)) % a.length) + a.length) % a.length : 0;
    return [...a.slice(k), ...a.slice(0, k)];
  };
  const temas = new Set<string>();
  const preguntas: JuegoPregunta[] = [];
  const otro = (['duelo', 'umbral', 'tendencia'] as const)[Math.floor(r() * 3)];
  const plan: ('duelo' | 'umbral' | 'tendencia')[] = baraja(['duelo', 'duelo', 'umbral', 'tendencia', otro], r);
  // Un tema es el dato, sea de provincias, de comunidades o de España: no se repite en el mismo día.
  const tema = (id: string) => id.replace(/\.ccaa$/, '');
  const ruedas = { duelo: rueda(D.duelos, 'duelos', 3), umbral: rueda(D.umbrales, 'umbrales', 3), tendencia: rueda(D.umbrales, 'umbrales', 3, 0.5) };
  // Las cifras de España y las de «¿ha subido?» usan la misma rueda, media vuelta separadas: un tema no sale dos días seguidos.
  for (const tipo of plan) {
    const n = preguntas.length + 1;
    for (const x of ruedas[tipo] as (JuegoDuelo | JuegoUmbral)[]) {
      if (temas.has(tema(x.id))) continue;
      const p = tipo === 'duelo' ? duelo(x as JuegoDuelo, r, n, T) : tipo === 'umbral' ? umbral(x as JuegoUmbral, r, n, T) : tendencia(x as JuegoUmbral, r, n, T);
      if (p) { temas.add(tema(x.id)); preguntas.push(p); break; }
    }
  }
  return { numero, fecha, preguntas };
}


/** Texto para compartir el resultado: «¿Más o menos? n.º 3 · 4/5» y una fila de cuadros. */
export function textoCompartir(numero: number, aciertos: boolean[], url: string, T?: Pick<TrJuegos, 'C'>): string {
  if (T) return `${hueco(T.C.compartirMasMenos, { n: numero, a: aciertos.filter(Boolean).length, t: aciertos.length })}\n${aciertos.map((a) => (a ? '🟩' : '🟥')).join('')}\n${url}`;
  return `¿Más o menos? n.º ${numero} · ${aciertos.filter(Boolean).length}/${aciertos.length}\n${aciertos.map((a) => (a ? '🟩' : '🟥')).join('')}\n${url}`;
}
