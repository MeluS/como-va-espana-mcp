// Juegos libres de /juegos/ («Juega cuanto quieras»): partidas de un jugador que se repiten todas las veces que se
// quiera. Plan del 19 de diciembre de 2026, primera tanda: «La cadena», «Contrarreloj» y «El mapa mudo».
// Cada partida sale de una semilla (y no de la fecha, como los juegos diarios): la misma semilla da la misma partida, y
// así se puede retar a alguien con un enlace. Sin acceso a ficheros, para que la web (en el navegador) y el servidor
// MCP (`juego_libre`) den lo mismo. Las cifras son las de /juego/datos.json: el último dato publicado, con su periodo.
import { periodOf } from './format';
import { azar, cifraJuego, preguntaLibre, type JuegoDatos, type JuegoDuelo, type JuegoPregunta } from './juego-calculo';
import { CCAA_PROV } from './ccaa-prov';
import { cifraT, perT, lugarT, type TrJuegos } from './juegos-tr';

export const LIBRES = [
  { id: 'cadena', nombre: 'La cadena', que: 'Encadena aciertos: tienes tres vidas.', enlace: '/juegos/cadena/' },
  { id: 'contrarreloj', nombre: 'Contrarreloj', que: 'Todas las preguntas que puedas en 60 segundos.', enlace: '/juegos/contrarreloj/' },
  { id: 'mapa', nombre: 'El mapa mudo', que: 'Toca el lugar en el mapa.', enlace: '/juegos/mapa/' },
] as const;
export type LibreId = (typeof LIBRES)[number]['id'];
export const VIDAS = 3;
export const SEGUNDOS = 60;
export const RONDAS_MAPA = 10;

/** Una semilla nueva: seis letras y cifras. La mezcla la pone quien llama (el navegador). */
export function semillaNueva(r: () => number = Math.random): string {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  return Array.from({ length: 6 }, () => abc[Math.floor(r() * abc.length)]).join('');
}
export const semillaValida = (s: unknown): s is string => typeof s === 'string' && /^[a-z0-9]{4,12}$/.test(s);

// ───────────────────────── La cadena ─────────────────────────

export type CadenaLugar = { c: string; n: string; v: number; texto: string };
export type Eslabon = {
  numero: number; a: CadenaLugar; b: CadenaLugar; pregunta: string; respuesta: 'mas' | 'menos';
  /** «Burgos: 11,41 €/m² al mes, frente a 10,58 en Palencia.» */
  solucion: string;
};
export type CadenaJuego = {
  semilla: string; tema: string; nombre: string; unidad: string; periodo: string; t: string; moment?: string; nivel: JuegoDuelo['nivel'];
  fuente: string; enlace: string; sufijo?: string; nota?: string; opciones: { mas: string; menos: string };
  /** El eslabón número k (desde 0): siempre el mismo para la misma semilla. */
  eslabon: (k: number) => Eslabon;
};

/** Los temas de «La cadena»: los datos por provincias o comunidades con lugares de sobra. */
export const temasCadena = (J: JuegoDatos, T?: TrJuegos) => J.duelos.filter((d) => d.lugares.length >= 15)
  .map((d) => ({ id: d.id, nombre: T?.X.datos[`d:${d.id}`]?.n ?? d.nombre, nivel: d.nivel }));

export function cadena(J: JuegoDatos, semilla: string, tema?: string, T?: TrJuegos): CadenaJuego | null {
  const temas = J.duelos.filter((d) => d.lugares.length >= 15);
  if (!temas.length) return null;
  const d = temas.find((x) => x.id === tema) ?? temas[Math.floor(azar(`cadena:tema:${semilla}`)() * temas.length)];
  const D = T?.X.datos[`d:${d.id}`];
  const texto = (v: number) => (T ? cifraT(T, D, v, d.decimales) : cifraJuego(v, d.unidad, d.decimales));
  const lugar = (x: { c: string; n: string; v: number }): CadenaLugar => ({ c: x.c, n: T ? lugarT(T, d.nivel, x.c, x.n) : x.n, v: x.v, texto: texto(x.v) });
  // La lista de lugares de la partida se va alargando según se pide: cada uno, distinto de los ocho anteriores y con
  // una cifra que no se escribe igual que la del anterior.
  const r = azar(`cadena:${semilla}:${d.id}`);
  const orden = [d.lugares[Math.floor(r() * d.lugares.length)]];
  const hasta = (n: number) => {
    while (orden.length <= n) {
      const ult = orden[orden.length - 1], recientes = new Set(orden.slice(-8).map((x) => x.c));
      let sig = ult;
      for (let intento = 0; intento < 200; intento++) {
        const x = d.lugares[Math.floor(r() * d.lugares.length)];
        if (!recientes.has(x.c) && texto(x.v) !== texto(ult.v)) { sig = x; break; }
      }
      if (sig === ult) sig = d.lugares.find((x) => x.v !== ult.v) ?? ult;
      orden.push(sig);
    }
  };
  const per = T ? perT(T, d.moment, d.t) : periodOf({ moment: d.moment }, d.t);
  const sufijo = D ? D.s ?? '' : d.sufijo ?? '';
  return {
    semilla, tema: d.id, nombre: D?.n ?? d.nombre, unidad: D?.u ?? d.unidad, periodo: per, t: d.t, ...(d.moment ? { moment: d.moment } : {}), nivel: d.nivel,
    fuente: D?.f ?? d.fuente, enlace: D?.e ?? d.enlace, ...(sufijo ? { sufijo } : {}), ...(d.nota ? { nota: D?.no ?? d.nota } : {}),
    opciones: T ? { mas: T.C.mas, menos: T.C.menos } : { mas: 'Más', menos: 'Menos' },
    eslabon(k) {
      hasta(k + 1);
      const a = lugar(orden[k]), b = lugar(orden[k + 1]);
      return {
        numero: k + 1, a, b, pregunta: (D?.p ?? d.pregunta).replace('{b}', b.n).replace('{a}', a.n), respuesta: b.v > a.v ? 'mas' : 'menos',
        solucion: `${b.n}: ${b.texto} · ${a.n}: ${a.texto}`,
      };
    },
  };
}

// ───────────────────────── Contrarreloj ─────────────────────────

/** La pregunta número k (desde 0) de una partida contrarreloj: las de «¿Más o menos?», sin fin. */
export const contrarreloj = (J: JuegoDatos, semilla: string, k: number, T?: TrJuegos): JuegoPregunta | null => preguntaLibre(J, `reloj:${semilla}`, k, T);

// ───────────────────────── El mapa mudo ─────────────────────────

export const MODOS_MAPA = ['provincias', 'comunidades', 'ciudades'] as const;
export type ModoMapa = (typeof MODOS_MAPA)[number];
/** Ciudades conocidas que no son capital de provincia, con la provincia en la que están. */
export const CIUDADES: [string, string][] = [
  ['Mérida', '06'], ['Santiago de Compostela', '15'], ['Vigo', '36'], ['Gijón', '33'], ['Cartagena', '30'], ['Jerez de la Frontera', '11'], ['Elche', '03'], ['Marbella', '29'],
  ['Algeciras', '11'], ['Talavera de la Reina', '45'], ['Ponferrada', '24'], ['Reus', '43'], ['Lorca', '30'], ['Benidorm', '03'], ['Avilés', '33'], ['Ferrol', '15'],
  ['Manresa', '08'], ['Irun', '20'], ['Barakaldo', '48'], ['Tudela', '31'], ['Calatayud', '50'], ['Alcañiz', '44'], ['Plasencia', '10'], ['Linares', '23'],
  ['Motril', '18'], ['Ronda', '29'], ['Aranda de Duero', '09'], ['Miranda de Ebro', '09'], ['Medina del Campo', '47'], ['Puertollano', '13'], ['Hellín', '02'], ['Antequera', '29'],
  ['Úbeda', '23'], ['Dénia', '03'], ['Gandia', '46'], ['Sagunto', '46'], ['Figueres', '17'], ['Tortosa', '43'], ['Ibiza', '07'], ['Arrecife', '35'],
  ['San Cristóbal de La Laguna', '38'], ['Torrelavega', '39'], ['Calahorra', '26'], ['Béjar', '37'], ['Astorga', '24'], ['Benavente', '49'], ['Lucena', '14'], ['Don Benito', '06'],
  ['Villarreal', '12'], ['Sabadell', '08'], ['Getafe', '28'], ['Alcalá de Henares', '28'], ['Mahón', '07'], ['Ciudad Rodrigo', '37'], ['Jaca', '22'], ['Monforte de Lemos', '27'],
];
const PROVINCIAS_MAPA = Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(2, '0'));
export const COMUNIDAD_DE: Record<string, string> = Object.fromEntries(Object.entries(CCAA_PROV).flatMap(([cc, ps]) => ps.map((p) => [p, cc])));

export type RondaMapa = {
  numero: number;
  /** Código de la provincia (o de la comunidad, en «comunidades») que hay que tocar. */
  c: string;
  /** Lo que se pregunta: el nombre de la provincia, de la comunidad o de la ciudad. */
  n: string;
  /** El nombre de la provincia o la comunidad correcta, para decirlo al fallar. */
  donde: string;
};
/** Las diez rondas de una partida: lugares distintos, los mismos para la misma semilla y el mismo modo. */
export function mapaMudo(J: JuegoDatos, semilla: string, modo: ModoMapa = 'provincias', T?: TrJuegos): RondaMapa[] {
  const r = azar(`mapa:${modo}:${semilla}`);
  const provs = new Map((J.duelos.find((d) => d.id === 'poblacion') ?? J.duelos.find((d) => d.nivel === 'provincia'))?.lugares.map((x) => [x.c, x.n] as const) ?? []);
  const ccaa = new Map(J.duelos.find((d) => d.nivel === 'comunidad')?.lugares.map((x) => [x.c, x.n] as const) ?? []);
  const prov = (c: string) => (T ? lugarT(T, 'provincia', c, provs.get(c) ?? c) : provs.get(c) ?? c);
  const lista: { c: string; n: string; donde: string }[] = modo === 'comunidades'
    ? Object.keys(CCAA_PROV).filter((c) => c < '18' && ccaa.has(c)).map((c) => { const n = T ? lugarT(T, 'comunidad', c, ccaa.get(c)!) : ccaa.get(c)!; return { c, n, donde: n }; })
    : modo === 'ciudades'
      ? CIUDADES.filter(([, c]) => provs.has(c)).map(([n, c]) => ({ c, n, donde: prov(c) }))
      : PROVINCIAS_MAPA.filter((c) => provs.has(c)).map((c) => ({ c, n: prov(c), donde: prov(c) }));
  const a = [...lista];
  for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
  return a.slice(0, RONDAS_MAPA).map((x, i) => ({ numero: i + 1, ...x }));
}
/** ¿Vale tocar la provincia `prov` en esta ronda? En «comunidades» vale cualquiera de sus provincias. */
export const mapaAcierto = (modo: ModoMapa, ronda: Pick<RondaMapa, 'c'>, prov: string) => (modo === 'comunidades' ? COMUNIDAD_DE[prov] === ronda.c : prov === ronda.c);
