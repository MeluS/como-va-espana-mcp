// «Juegos de hoy» (/juegos/): los juegos diarios con datos reales, además de «¿Más o menos?». Cada función elige el juego
// de una fecha, el mismo para todo el mundo, sin acceso a ficheros, para que la web (en el navegador) y el servidor MCP
// (`juegos_del_dia`) den lo mismo. Las cifras salen de /juego/datos.json (lib/juego.ts: el último dato de cada provincia
// y de España) y de /juegos/datos.json (lib/juegos.ts: series largas de España y el centro de cada provincia).
import { periodOf } from './format';
import { cifra } from './naciste-calculo';
import { azar, numeroDe, type JuegoDatos, type JuegoDuelo, type JuegoUmbral } from './juego-calculo';
import { CCAA, CCAA_PROV } from './ccaa-prov';

export type GraficaSerie = {
  id: string; nombre: string; unidad: string; decimales: number; grupo: string; fuente: string; enlace: string; moment?: string;
  /** Un dato que casi todo el mundo reconoce (lo usa «¿En qué año?»). */
  conocida?: boolean;
  /** Un punto por año: el último periodo publicado de cada año (el del año en curso, si lo hay, es el último dato). */
  puntos: { t: string; v: number }[];
};
export type JuegosDatos = { inicio: string; generado: string; graficas: GraficaSerie[]; centros: Record<string, [number, number]>; fichas: Record<string, string> };

export const JUEGOS = [
  { id: 'mas-o-menos', nombre: '¿Más o menos?', que: 'Dos lugares o una cifra: elige más o menos.', min: '1 min', enlace: '/juego/' },
  { id: 'ordena', nombre: 'Ordena', que: 'Pon cinco provincias de más a menos.', min: '1 min', enlace: '/juegos/ordena/' },
  { id: 'provincia', nombre: 'La provincia misteriosa', que: 'Adivínala con pistas de datos.', min: '2 min', enlace: '/juegos/provincia/' },
  { id: 'grafica', nombre: 'La gráfica sin título', que: '¿Qué dato dibuja esta línea?', min: '1 min', enlace: '/juegos/grafica/' },
  { id: 'afina', nombre: 'Afina', que: 'Acierta la cifra con un deslizador.', min: '30 s', enlace: '/juegos/afina/' },
  { id: 'ano', nombre: '¿En qué año?', que: 'Tres datos de un mismo año. ¿Cuál es?', min: '30 s', enlace: '/juegos/ano/' },
] as const;
export type JuegoId = (typeof JUEGOS)[number]['id'];

const baraja = <T>(xs: T[], r: () => number) => { const a = [...xs]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
/** Rueda fija de temas que avanza un paso al día: no se repite un tema hasta haber pasado por todos. */
function rueda<T extends { id: string }>(xs: T[], sal: string, numero: number, paso = 1): T[] {
  if (!xs.length) return [];
  // Cada vuelta entera a la rueda, otro orden: así no se aprende la secuencia.
  const n = Math.max(0, (numero - 1) * paso), vuelta = Math.floor(n / xs.length);
  const a = baraja([...xs].sort((x, y) => x.id.localeCompare(y.id)), azar(`rueda:${sal}:${vuelta}`));
  const k = n % a.length;
  return [...a.slice(k), ...a.slice(0, k)];
}
const fin = (t: string) => (t.endsWith('.') ? t : `${t}.`);
const texto = (v: number, d: { unidad: string; decimales: number; sufijo?: string }) => cifra(v, d.unidad, d.decimales);
const ano = (t: string) => t.slice(0, 4);

// ───────────────────────── Ordena ─────────────────────────

export type OrdenaLugar = { c: string; n: string; v: number; texto: string };
export type OrdenaJuego = {
  numero: number; fecha: string; tema: string; pregunta: string; periodo: string; t: string; moment?: string;
  fuente: string; enlace: string; nota?: string; sufijo?: string;
  /** En el orden en que se enseñan (revuelto). */
  lugares: OrdenaLugar[];
  /** De más a menos. */
  solucion: OrdenaLugar[];
};

function cincoLugares(d: JuegoDuelo, r: () => number): OrdenaLugar[] | null {
  const xs = [...d.lugares].sort((a, b) => b.v - a.v);
  if (xs.length < 10) return null;
  const rango = xs[0].v - xs[xs.length - 1].v;
  for (let intento = 0; intento < 40; intento++) {
    // Uno de cada quinta parte de la clasificación, para que haya de todo.
    const sel = [0, 1, 2, 3, 4].map((k) => { const a = Math.floor((k * xs.length) / 5), b = Math.floor(((k + 1) * xs.length) / 5); return xs[a + Math.floor(r() * (b - a))]; });
    const ok = sel.every((x, i) => i === 0 || (Math.abs(sel[i - 1].v - x.v) >= rango * 0.05 && texto(sel[i - 1].v, d) !== texto(x.v, d)));
    if (ok) return sel.map((x) => ({ c: x.c, n: x.n, v: x.v, texto: texto(x.v, d) }));
  }
  return null;
}

export function ordenaDelDia(J: JuegoDatos, fecha: string): OrdenaJuego | null {
  const numero = numeroDe(J, fecha);
  const r = azar(`ordena:${fecha}`);
  // Un tema es el dato, de provincias o de comunidades (al azar): así no sale el mismo dos días seguidos.
  const temas = [...new Set(J.duelos.map((d) => d.id.replace(/\.ccaa$/, '')))].map((id) => ({ id }));
  for (const t of rueda(temas, 'ordena', numero, 2)) {
    const niveles = baraja(J.duelos.filter((d) => d.id.replace(/\.ccaa$/, '') === t.id), r);
    let d = niveles[0], sol = d ? cincoLugares(d, r) : null;
    if (!sol && niveles[1]) { d = niveles[1]; sol = cincoLugares(d, r); }
    if (!sol) continue;
    let ver = baraja(sol, r);
    if (ver.every((x, i) => x === sol[i]) || ver.every((x, i) => x === sol[sol.length - 1 - i])) ver = [ver[1], ver[0], ...ver.slice(2)];
    return {
      numero, fecha, tema: d.nombre, pregunta: `${d.nombre}: ordena de más a menos.`, periodo: periodOf({ moment: d.moment }, d.t), t: d.t,
      ...(d.moment ? { moment: d.moment } : {}), fuente: d.fuente, enlace: d.enlace, ...(d.nota ? { nota: d.nota } : {}), ...(d.sufijo ? { sufijo: d.sufijo } : {}),
      lugares: ver, solucion: sol,
    };
  }
  return null;
}

/** Cuántos lugares están en su sitio. */
export const ordenaAciertos = (G: OrdenaJuego, orden: string[]) => orden.map((c, i) => G.solucion[i]?.c === c);

// ───────────────────────── La provincia misteriosa ─────────────────────────

/** Datos que sirven de pista: dicen algo de la provincia sin depender de su tamaño (salvo la población, que es la pista más clara). */
const PISTAS = ['edad-media', 'tasa-paro', 'renta-media', 'alquiler-fotocasa', 'esperanza-vida', 'precio-vivienda-m2', 'mayores-65-pct', 'poblacion-extranjera-pct', 'turismos-por-mil-habitantes', 'ocupacion-hotelera', 'pension-media', 'viviendas-turisticas-pct', 'criminalidad-tasa', 'poblacion'];
export const INTENTOS_PROVINCIA = 6;

export type ProvinciaPista = { tema: string; texto: string; periodo: string; t: string; moment?: string; puesto: string; fuente: string; enlace: string };
export type ProvinciaJuego = {
  numero: number; fecha: string; provincia: { c: string; n: string }; comunidad: string; enlace: string;
  /** Cinco pistas de datos, de la que menos dice a la que más, y la última: la comunidad. */
  pistas: ProvinciaPista[]; pista_final: string; intentos: number;
  provincias: { c: string; n: string }[];
};

const ccaaDe = (c: string) => { const k = Object.keys(CCAA_PROV).find((x) => CCAA_PROV[x].includes(c)); return k ? { k, n: CCAA[k] } : null; };
const ordinal = (n: number) => `${n}.ª`;

export function provinciaDelDia(J: JuegoDatos, X: JuegosDatos, fecha: string): ProvinciaJuego | null {
  const numero = numeroDe(J, fecha);
  const r = azar(`provincia:${fecha}`);
  const duelos = J.duelos.filter((d) => d.nivel === 'provincia' && PISTAS.includes(d.id));
  const nombres = new Map<string, string>();
  for (const d of duelos) for (const l of d.lugares) nombres.set(l.c, l.n);
  const provincias = [...nombres].map(([c, n]) => ({ id: c, c, n })).filter((p) => X.centros[p.c]);
  for (const p of rueda(provincias, 'provincia', numero)) {
    const cc = ccaaDe(p.c);
    if (!cc) continue;
    const posibles = duelos.flatMap((d) => {
      const xs = [...d.lugares].sort((a, b) => b.v - a.v);
      const i = xs.findIndex((x) => x.c === p.c);
      if (i < 0) return [];
      const arriba = i + 1, abajo = xs.length - i;
      // Lo extremo que es: 0 = en mitad de la tabla, 1 = la primera o la última.
      const extremo = Math.abs(i / (xs.length - 1) - 0.5) * 2;
      const puesto = arriba <= abajo ? (arriba === 1 ? `la más alta de ${xs.length}` : `la ${ordinal(arriba)} más alta de ${xs.length}`) : (abajo === 1 ? `la más baja de ${xs.length}` : `la ${ordinal(abajo)} más baja de ${xs.length}`);
      return [{ d, v: xs[i].v, puesto, extremo: d.id === 'poblacion' ? 2 : extremo }];
    });
    if (posibles.length < 5) continue;
    // Las pistas que más dicen (donde la provincia destaca), en orden de menos a más claras.
    const cinco = baraja([...posibles].sort((a, b) => b.extremo - a.extremo).slice(0, 8), r).slice(0, 5).sort((a, b) => a.extremo - b.extremo);
    const una = CCAA_PROV[cc.k].length === 1;
    return {
      numero, fecha, provincia: { c: p.c, n: p.n }, comunidad: cc.n, enlace: `https://comovaespana.es${X.fichas[p.c] ?? '/territorios/'}`,
      pistas: cinco.map(({ d, v, puesto }) => ({
        tema: d.nombre, texto: `${texto(v, d)}${d.sufijo ?? ''}`, periodo: periodOf({ moment: d.moment }, d.t), t: d.t, ...(d.moment ? { moment: d.moment } : {}),
        puesto: `${puesto === '' ? '' : `Es ${puesto}`}`, fuente: d.fuente, enlace: d.enlace,
      })),
      pista_final: una ? `Es una comunidad autónoma de una sola provincia: ${cc.n}.` : `Está en ${cc.n}.`,
      intentos: INTENTOS_PROVINCIA,
      provincias: [...nombres].map(([c, n]) => ({ c, n })).sort((a, b) => a.n.localeCompare(b.n, 'es')),
    };
  }
  return null;
}

/** Distancia en km entre dos puntos [lon, lat]. */
export function distanciaKm(a: [number, number], b: [number, number]): number {
  const rad = Math.PI / 180, dLat = (b[1] - a[1]) * rad, dLon = (b[0] - a[0]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
}
/** Hacia dónde queda b desde a: grados (0 = norte, en el sentido del reloj) y el nombre del rumbo. */
export function rumbo(a: [number, number], b: [number, number]): { grados: number; hacia: string } {
  const rad = Math.PI / 180;
  const y = Math.sin((b[0] - a[0]) * rad) * Math.cos(b[1] * rad);
  const x = Math.cos(a[1] * rad) * Math.sin(b[1] * rad) - Math.sin(a[1] * rad) * Math.cos(b[1] * rad) * Math.cos((b[0] - a[0]) * rad);
  const g = (Math.atan2(y, x) / rad + 360) % 360;
  const N = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'];
  return { grados: Math.round(g), hacia: N[Math.round(g / 45) % 8] };
}

/** Lo que se dice tras un intento: acierto o la distancia y el rumbo. */
export function provinciaIntento(G: ProvinciaJuego, X: JuegosDatos, c: string) {
  const n = G.provincias.find((p) => p.c === c)?.n ?? c;
  if (c === G.provincia.c) return { c, n, acierto: true, km: 0, grados: 0, hacia: '', texto: `¡Es ${n}!` };
  const a = X.centros[c], b = X.centros[G.provincia.c];
  if (!a || !b) return { c, n, acierto: false, km: null, grados: 0, hacia: '', texto: `No es ${n}.` };
  const km = distanciaKm(a, b), rb = rumbo(a, b);
  return { c, n, acierto: false, km, grados: rb.grados, hacia: rb.hacia, texto: `No es ${n}: está a ${km.toLocaleString('es-ES')} km, hacia el ${rb.hacia}.` };
}

// ───────────────────────── La gráfica sin título ─────────────────────────

export type GraficaJuego = {
  numero: number; fecha: string; serie: { id: string; nombre: string; unidad: string; decimales: number; moment?: string; fuente: string; enlace: string };
  puntos: { t: string; v: number }[]; opciones: { id: string; nombre: string }[];
  /** Se destapan una a una con cada fallo. */
  pistas: string[]; solucion: string; ultimo: { t: string; v: number; texto: string; periodo: string };
};

const VACIAS = new Set(['para', 'desde', 'sobre', 'entre', 'total', 'media', 'medio', 'anual', 'espana', 'hogares', 'personas']);
/** Dos nombres de dato se parecen si comparten una palabra con significado (por su raíz de cinco letras). */
export function parecidos(a: string, b: string): boolean {
  const raices = (t: string) => new Set(t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-zñ0-9]+/)
    .filter((w) => w.length >= 4 && !VACIAS.has(w)).map((w) => w.slice(0, 5)));
  const A = raices(a);
  return [...raices(b)].some((w) => A.has(w));
}

export function graficaDelDia(X: JuegosDatos, fecha: string): GraficaJuego | null {
  const numero = numeroDe(X, fecha);
  const r = azar(`grafica:${fecha}`);
  const [s] = rueda(X.graficas, 'grafica', numero);
  if (!s) return null;
  // Tres más de otros temas, para que no se pueda acertar solo por el grupo.
  const otras = baraja(X.graficas.filter((g) => g.id !== s.id), r);
  const elegidas: GraficaSerie[] = [];
  // Y que no se parezcan en el nombre a la buena ni entre sí («Precio del gas» frente a «Precios de la energía»).
  const libre = (g: GraficaSerie) => !parecidos(g.nombre, s.nombre) && !elegidas.some((e) => parecidos(g.nombre, e.nombre));
  for (const g of otras) { if (elegidas.length === 3) break; if (g.grupo !== s.grupo && !elegidas.some((e) => e.grupo === g.grupo) && libre(g)) elegidas.push(g); }
  for (const g of otras) { if (elegidas.length === 3) break; if (!elegidas.includes(g) && libre(g)) elegidas.push(g); }
  for (const g of otras) { if (elegidas.length === 3) break; if (!elegidas.includes(g)) elegidas.push(g); }
  const max = s.puntos.reduce((a, b) => (b.v > a.v ? b : a));
  const u = s.puntos.at(-1)!;
  const per = periodOf({ moment: s.moment }, u.t);
  const unidad = s.unidad.startsWith('%') ? 'en porcentaje' : s.unidad.startsWith('€') ? 'en euros' : /^(por|UE)/.test(s.unidad) ? s.unidad.replace(/^UE = 100$/, 'como índice, con la UE = 100') : s.unidad ? `en ${s.unidad}` : 'como índice';
  return {
    numero, fecha, serie: { id: s.id, nombre: s.nombre, unidad: s.unidad, decimales: s.decimales, ...(s.moment ? { moment: s.moment } : {}), fuente: s.fuente, enlace: s.enlace },
    puntos: s.puntos, opciones: baraja([s, ...elegidas], r).map((g) => ({ id: g.id, nombre: g.nombre })),
    pistas: [
      `Va de ${ano(s.puntos[0].t)} a ${ano(u.t)}, un punto por año.`,
      fin(`Se mide ${unidad}`),
      fin(`Su valor más alto fue en ${ano(max.t)}: ${cifra(max.v, s.unidad, s.decimales)}`),
      `Es un dato de ${s.grupo}.`,
    ],
    solucion: fin(`${s.nombre}: ${cifra(u.v, s.unidad, s.decimales)} en el último dato (${per}), según ${s.fuente.split(/[;(]/)[0].trim()}`),
    ultimo: { t: u.t, v: u.v, texto: cifra(u.v, s.unidad, s.decimales), periodo: per },
  };
}

// ───────────────────────── Afina ─────────────────────────

export type AfinaJuego = {
  numero: number; fecha: string; tema: string; pregunta: string; pista: string | null;
  min: number; max: number; paso: number; inicio: number; unidad: string; decimales: number;
  valor: number; texto: string; periodo: string; t: string; moment?: string; fuente: string; enlace: string; nota?: string;
};

const redondoPaso = (x: number) => { const m = 10 ** Math.floor(Math.log10(x)); for (const k of [1, 2, 2.5, 5, 10]) if (k * m >= x) return k * m; return 10 * m; };

export function afinaDelDia(J: JuegoDatos, fecha: string, X?: JuegosDatos): AfinaJuego | null {
  const numero = numeroDe(J, fecha);
  const r = azar(`afina:${fecha}`);
  // Un día un dato de España y otro el de una provincia o comunidad: decenas de temas y cientos de lugares.
  // Y otro, el de un año pasado de un dato conocido («¿cuánto era el paro en 2013?»).
  type Opcion = { id: string; u?: JuegoUmbral; d?: JuegoDuelo; g?: GraficaSerie };
  const pool: Opcion[] = [...J.umbrales.map((u) => ({ id: `es:${u.id}`, u })), ...J.duelos.map((d) => ({ id: `lu:${d.id}`, d })),
    ...(X?.graficas ?? []).filter((g) => g.conocida && g.puntos.length >= 10).map((g) => ({ id: `hi:${g.id}`, g }))];
  for (const o of rueda(pool, 'afina', numero)) {
    let tema: string, v: number, t: string, moment: string | undefined, unidad: string, dec: number, sufijo: string, pista: string | null, fuente: string, enlace: string, nota: string | undefined, donde: string;
    // Ancho del deslizador: lo que varía el dato (entre lugares, o en veinte años), para que no sea ni regalado ni imposible.
    let ancho: number;
    let pregunta = '';
    if (o.g) {
      const g = o.g; const pts = g.puntos.slice(0, -1);
      const p = pts[Math.floor(r() * pts.length)];
      if (!p) continue;
      tema = g.nombre; v = p.v; t = p.t; moment = g.moment; unidad = g.unidad; dec = g.decimales; sufijo = ''; fuente = g.fuente; enlace = g.enlace; nota = undefined; donde = 'en España';
      const u = g.puntos.at(-1)!;
      pista = fin(`Hoy (${periodOf({ moment: g.moment }, u.t)}) es ${cifra(u.v, g.unidad, g.decimales)}`);
      const vs = g.puntos.map((x) => x.v);
      ancho = Math.max((Math.max(...vs) - Math.min(...vs)) * 1.3, Math.abs(v) * 0.1);
      pregunta = `${tema} en España en ${periodOf({ moment: g.moment }, p.t).replace(/^diciembre de |^cuarto trimestre de /, '')}: ¿cuánto era?`;
    } else if (o.u) {
      const u = o.u; tema = u.nombre; v = u.ultimo.v; t = u.ultimo.t; moment = u.moment; unidad = u.unidad; dec = u.decimales; sufijo = u.sufijo ?? ''; fuente = u.fuente; enlace = u.enlace; nota = u.nota; donde = 'en España';
      pista = u.antes ? fin(`En ${periodOf({ moment: u.moment }, u.antes.t)} era ${cifra(u.antes.v, u.unidad, u.decimales)}${sufijo}`) : null;
      ancho = Math.min(Math.abs(v) * 1.5, Math.max(Math.abs(v) * 0.2, u.antes ? Math.abs(v - u.antes.v) * 3 : Math.abs(v)));
    } else {
      const d = o.d!; const xs = [...d.lugares].sort((a, b) => b.v - a.v);
      if (xs.length < 10) continue;
      const l = xs[Math.floor(r() * xs.length)];
      const med = xs[Math.floor(xs.length / 2)];
      tema = d.nombre; v = l.v; t = d.t; moment = d.moment; unidad = d.unidad; dec = d.decimales; sufijo = d.sufijo ?? ''; fuente = d.fuente; enlace = d.enlace; nota = d.nota; donde = `en ${l.n}`;
      const otro = med.c === l.c ? xs[0] : med;
      pista = fin(`En ${otro.n}, ${cifra(otro.v, d.unidad, d.decimales)}${sufijo}`);
      ancho = Math.max((xs[0].v - xs[xs.length - 1].v) * 1.6, Math.abs(v) * 0.05);
    }
    if (!(v > 0) || !(ancho > 0)) continue;
    // El dato cae en cualquier punto entre un 25 % y un 75 % del recorrido.
    const paso = redondoPaso(ancho / 120);
    const dp = Math.max(0, -Math.floor(Math.log10(paso)) + 1);
    const red = (x: number) => Math.round(x * 10 ** dp) / 10 ** dp;
    const min = red(Math.max(0, Math.floor((v - ancho * (0.25 + r() * 0.5)) / paso) * paso));
    const max = red(Math.ceil((min + ancho) / paso) * paso);
    if (!(max > v && min < v)) continue;
    const per = periodOf({ moment }, t);
    return {
      numero, fecha, tema, pregunta: pregunta || `${tema} ${donde}: ¿cuánto es en el último dato (${per})?`, pista,
      min, max, paso, inicio: red(Math.round((min + max) / 2 / paso) * paso), unidad, decimales: dec,
      valor: v, texto: `${cifra(v, unidad, dec)}${sufijo}`, periodo: per, t, ...(moment ? { moment } : {}), fuente, enlace, ...(nota ? { nota } : {}),
    };
  }
  return null;
}

/** Puntos de 0 a 100: a cero si te desvías una cuarta parte del recorrido del deslizador. */
export const afinaPuntos = (G: Pick<AfinaJuego, 'valor' | 'min' | 'max'>, x: number) => Math.max(0, Math.round(100 - (Math.abs(x - G.valor) / (G.max - G.min)) * 400));

// ───────────────────────── ¿En qué año? ─────────────────────────

export type AnoJuego = {
  numero: number; fecha: string; ano: number; desde: number; hasta: number;
  datos: { id: string; tema: string; texto: string; periodo: string; enlace: string; fuente: string }[];
};

export function anoDelDia(X: JuegosDatos, fecha: string): AnoJuego | null {
  const numero = numeroDe(X, fecha);
  const r = azar(`ano:${fecha}`);
  const todos = X.graficas.filter((g) => g.conocida).flatMap((g) => g.puntos.map((p) => Number(ano(p.t))));
  const hasta = Math.max(...todos) - 1, desde = Math.max(1995, Math.min(...todos));
  const anos = Array.from({ length: hasta - desde + 1 }, (_, k) => ({ id: String(desde + k) }));
  for (const a of rueda(anos, 'ano', numero, 7)) {
    const y = Number(a.id);
    // Solo años cerrados: el dato de ese año tiene que ser el de su último periodo.
    const con = baraja(X.graficas.filter((g) => g.conocida).filter((g) => { const p = g.puntos.find((q) => ano(q.t) === a.id); return p && g.puntos.some((q) => Number(ano(q.t)) > y); }), r);
    const tres: GraficaSerie[] = [];
    for (const g of con) { if (tres.length === 3) break; if (!tres.some((e) => e.grupo === g.grupo)) tres.push(g); }
    if (tres.length < 3) continue;
    return {
      numero, fecha, ano: y, desde, hasta,
      datos: tres.map((g) => { const p = g.puntos.find((q) => ano(q.t) === a.id)!; return { id: g.id, tema: g.nombre, texto: cifra(p.v, g.unidad, g.decimales), periodo: periodOf({ moment: g.moment }, p.t), enlace: g.enlace, fuente: g.fuente }; }),
    };
  }
  return null;
}

/** Puntos de 0 a 100: 15 menos por cada año de diferencia. */
export const anoPuntos = (G: Pick<AnoJuego, 'ano'>, y: number) => Math.max(0, 100 - Math.abs(y - G.ano) * 15);

// ───────────────────────── Resultado del día ─────────────────────────

export type Cuadro = 'ok' | 'ko' | 'medio';
/** Texto para compartir todos los juegos de un día. */
export function textoJuegos(numero: number, filas: { nombre: string; cuadros: Cuadro[] }[], url: string): string {
  const c = { ok: '🟩', ko: '🟥', medio: '🟨' };
  return [`¿Cómo va España? · Juegos n.º ${numero}`, ...filas.map((f) => `${f.nombre} ${f.cuadros.map((x) => c[x]).join('')}`), url].join('\n');
}
/** Cinco cuadros para un juego de puntos (Afina, ¿En qué año?): uno por cada 20 puntos. */
export const cuadrosPuntos = (p: number): Cuadro[] => [0, 1, 2, 3, 4].map((k) => (p >= (k + 1) * 20 ? 'ok' : p > k * 20 ? 'medio' : 'ko'));

export type { JuegoUmbral };
