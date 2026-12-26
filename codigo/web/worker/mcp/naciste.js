// «España desde que naciste» y el juego diario «¿Más o menos?» en el servidor MCP: lo mismo que las páginas
// /desde-que-naciste/ y /juego/, con los mismos datos (sus datos.json) y la misma cuenta (lib/naciste-calculo.ts y
// lib/juego-calculo.ts). Cada cifra con su periodo; sin causas.
import { z } from 'zod';
import { SITE } from '../../src/lib/reuse.ts';
import { desdeQueNaciste } from '../../src/lib/naciste-calculo.ts';
import { juegoDelDia, hoyEnEspana, numeroDe } from '../../src/lib/juego-calculo.ts';
import { ordenaDelDia, provinciaDelDia, provinciaIntento, graficaDelDia, afinaDelDia, anoDelDia, JUEGOS } from '../../src/lib/juegos-calculo.ts';
import { cargar } from './datos.js';
import { Aviso, VIA, sinVacios, enLenguas } from './comun.js';
import { IDIOMA_CONVERSACION } from './herramientas.js';
import { nacisteHref } from '../../src/i18n/paginas/naciste.ts';
import { juegosHref } from '../../src/i18n/paginas/juegos.ts';
import { cadena, temasCadena, contrarreloj, semillaNueva, semillaValida, VIDAS, SEGUNDOS } from '../../src/lib/juegos-libres.ts';
import { libreHref } from '../../src/i18n/paginas/juegos-libres.ts';
import { juegosHoy } from '../juegos-uso.js';

async function naciste(ctx, args) {
  const D = await cargar(ctx, '/desde-que-naciste/datos.json');
  if (!D?.indicadores?.length) throw new Aviso('Los datos de «España desde que naciste» no están disponibles ahora mismo.');
  const ano = Math.round(Number(args.ano));
  if (!(ano >= D.desde && ano <= D.hasta)) throw new Aviso(`El año tiene que estar entre ${D.desde} y ${D.hasta}.`);
  const r = desdeQueNaciste(D, ano);
  const grupo = args.tema ? String(args.tema).toLowerCase() : '';
  const filas = grupo ? r.filas.filter((f) => f.grupo.toLowerCase().includes(grupo) || f.nombre.toLowerCase().includes(grupo)) : r.filas;
  if (!filas.length) throw new Aviso(`No hay datos del tema «${args.tema}». Temas: ${D.grupos.join(', ')}.`);
  return sinVacios({
    ano, temas: D.grupos,
    precios: r.precios?.texto ?? null,
    datos: filas.map((f) => sinVacios({
      dato: f.nombre, tema: f.grupo,
      entonces: f.antes.texto, primer_dato: f.antes.primer_dato ?? null, en_pesetas: f.antes.pesetas ?? null,
      entonces_en_euros_de_hoy: f.antes_en_euros_de_hoy ? `${f.antes_en_euros_de_hoy.texto}. ${f.antes_en_euros_de_hoy.nota}` : null,
      ahora: f.ahora.texto, antiguedad: f.ahora.antiguedad ?? null, estado: f.ahora.estado ?? null,
      cambio: f.cambio.texto, frase: f.frase, ruptura_de_serie: f.ruptura ?? null,
      fuente: f.fuente, enlace: f.enlace,
    })),
    metodo: 'Para cada dato, el último que dio la fuente en el año pedido (diciembre o el cuarto trimestre si es mensual o trimestral) frente al último publicado. Si la serie empieza después, se usa su primer año y se dice. Los euros de entonces se pasan a euros de hoy con el IPC del INE, del mismo mes. No hay causas: los datos dicen qué cambió, no por qué.',
    enlace: `${SITE}/desde-que-naciste/?ano=${ano}`, ...enLenguas(args.idioma, nacisteHref, `?ano=${ano}`),
    como_citar: `«España desde que naciste», ${VIA} (${SITE}/desde-que-naciste/), con los datos de cada organismo y su periodo.`,
  });
}

async function juego(ctx, args) {
  const D = await cargar(ctx, '/juego/datos.json');
  if (!D?.duelos?.length) throw new Aviso('El juego «¿Más o menos?» no está disponible ahora mismo.');
  const hoy = hoyEnEspana();
  const fecha = fechaJuego(args, D.inicio);
  const j = juegoDelDia(D, fecha);
  return sinVacios({
    juego: `¿Más o menos? n.º ${j.numero}`, fecha: j.fecha,
    como_jugar: 'Haz las preguntas de una en una: enseña `contexto` y `pregunta`, espera la respuesta de la persona (una de las dos `opciones`) y solo entonces di si acierta con `solucion`, su periodo y su fuente. No enseñes `respuesta` ni `solucion` antes. Cada acierto vale 20 puntos. Al final, di cuántas ha acertado de cinco y enlaza el juego.',
    aviso: fecha === hoy ? null : 'Es el juego de otro día: las cifras son las del último dato publicado hoy, y pueden ser más nuevas que las que vio quien jugó ese día.',
    preguntas: j.preguntas.map((p) => sinVacios({
      numero: p.numero, tema: p.tema, contexto: p.contexto, pregunta: p.pregunta, opciones: [p.opciones.mas, p.opciones.menos],
      respuesta: p.opciones[p.respuesta], solucion: p.solucion, periodo: p.periodo, fuente: p.fuente, nota: p.nota ?? null, enlace: p.enlace,
    })),
    enlace: `${SITE}/juego/${fecha === hoy ? '' : `?practica=${fecha}`}`, ...enLenguas(args.idioma, (l) => juegosHref(l, 'mas-o-menos'), fecha === hoy ? '' : `?practica=${fecha}`),
    como_citar: `«¿Más o menos?», el juego diario de ${VIA} (${SITE}/juego/), con los últimos datos de cada organismo.`,
  });
}

function fechaJuego(args, inicio) {
  const hoy = hoyEnEspana();
  if (!args.fecha) return hoy;
  const fecha = String(args.fecha).slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || Number.isNaN(Date.parse(fecha)) || !new Date(fecha).toISOString().startsWith(fecha)) throw new Aviso('La fecha va como AAAA-MM-DD («2026-12-11»).');
  if (fecha > hoy) throw new Aviso('El juego de un día futuro no se puede ver antes de tiempo.');
  if (numeroDe({ inicio }, fecha) < 1) throw new Aviso(`El primer juego fue el ${inicio}.`);
  return fecha;
}

const fuenteCorta = (f) => String(f).split(/[;(]/)[0].trim();

async function juegos(ctx, args) {
  const [J, X] = await Promise.all([cargar(ctx, '/juego/datos.json'), cargar(ctx, '/juegos/datos.json')]);
  if (!J?.duelos?.length || !X?.graficas?.length) throw new Aviso('Los juegos de hoy no están disponibles ahora mismo.');
  const fecha = fechaJuego(args, X.inicio);
  const cual = args.juego ?? 'todos';
  const out = { fecha, numero: numeroDe(X, fecha) };
  const quiere = (id) => cual === 'todos' || cual === id;
  if (quiere('ordena')) {
    const G = ordenaDelDia(J, fecha);
    if (G) out.ordena = sinVacios({ juego: 'Ordena', como_jugar: 'Enseña los cinco lugares en este orden y pide que los ordene de más a menos. Cada posición acertada vale 20 puntos. Después da la solución con las cifras.', tema: G.tema, pregunta: G.pregunta, lugares: G.lugares.map((l) => l.n), solucion: G.solucion.map((l) => `${l.n}: ${l.texto}`), periodo: G.periodo, fuente: fuenteCorta(G.fuente), nota: G.nota ?? null, enlace: G.enlace });
  }
  if (quiere('provincia')) {
    const G = provinciaDelDia(J, X, fecha);
    if (G) out.provincia = {
      juego: 'La provincia misteriosa',
      como_jugar: `Da la primera pista y pide una provincia. Si falla, di a cuántos kilómetros está y hacia dónde (de \`distancias\`) y da la pista siguiente; la última es \`pista_final\`. Hay ${G.intentos} intentos. Empieza con 100 puntos y resta 15 por fallo. Si agota los intentos sin acertar, son 0 puntos. No digas la solución antes.`,
      pistas: G.pistas.map((p) => `${p.tema}: ${p.texto} (${p.periodo}). ${p.puesto}.`), pista_final: G.pista_final, intentos: G.intentos,
      solucion: G.provincia.n, enlace: G.enlace,
      distancias: G.provincias.filter((p) => p.c !== G.provincia.c).map((p) => { const r = provinciaIntento(G, X, p.c); return { provincia: p.n, km: r.km, hacia: r.hacia }; }),
    };
  }
  if (quiere('grafica')) {
    const G = graficaDelDia(X, fecha);
    if (G) out.grafica = { juego: 'La gráfica sin título', como_jugar: 'Describe o dibuja la línea con los años y da las cuatro opciones. Tras el primer fallo, da la unidad y la escala. Tras el segundo, el máximo. Se ganan 100, 65 o 30 puntos según el intento. Con tres fallos da la solución y 0 puntos.', puntos: G.puntos.map((p) => [p.t.slice(0, 4), p.v]), opciones: G.opciones.map((o) => o.nombre), pistas: G.pistas, solucion: G.solucion, enlace: G.serie.enlace };
  }
  if (quiere('afina')) {
    const G = afinaDelDia(J, fecha, X);
    if (G) out.afina = sinVacios({ juego: 'Afina', como_jugar: 'Haz la pregunta y pide una cifra entre el mínimo y el máximo. Después da el dato y los puntos: 100 menos 400 por cada parte del recorrido que se desvíe (cero si se aleja una cuarta parte).', pregunta: G.pregunta, unidad: G.unidad, paso: G.paso, pista: G.pista, minimo: G.min, maximo: G.max, solucion: G.texto, periodo: G.periodo, fuente: fuenteCorta(G.fuente), nota: G.nota ?? null, enlace: G.enlace });
  }
  if (quiere('ano')) {
    const G = anoDelDia(X, fecha);
    if (G) out.ano = { juego: '¿En qué año?', como_jugar: `Da los tres datos y pide un año entre ${G.desde} y ${G.hasta}. Si acierta, 100 puntos; 15 menos por cada año de diferencia.`, datos: G.datos.map((d) => `${d.tema}: ${d.texto}`), solucion: G.ano, detalle: G.datos.map((d) => `${d.tema}: ${d.texto} (${d.periodo}, ${fuenteCorta(d.fuente)})`) };
  }
  if (cual === 'todos' || cual === 'mas_o_menos') out.mas_o_menos = 'Las cinco preguntas de «¿Más o menos?» se piden con la herramienta `juego_mas_o_menos`.';
  // «Cómo ha jugado España hoy»: lo mismo que enseña la portada de los juegos, solo de los juegos con partidas suficientes.
  if (fecha === hoyEnEspana() && ctx.env?.DB) {
    const H = await juegosHoy(ctx.env, ctx.ahora).catch(() => null);
    const filas = (H?.juegos ?? []).filter((j) => cual === 'todos' || j.id === cual).map((j) => ({ juego: JUEGOS.find((x) => x.id === j.id)?.nombre ?? j.id, partidas: j.partidas, media_de_puntos: j.media }));
    if (filas.length) out.como_ha_jugado_espana = { que_es: `Media de puntos (de 0 a 100) de las partidas terminadas hoy en la web. Son recuentos anónimos y solo salen los juegos con ${H.minimo} partidas o más.`, juegos: filas };
  }
  out.enlace = `${SITE}/juegos/${fecha === hoyEnEspana() ? '' : `?practica=${fecha}`}`;
  Object.assign(out, enLenguas(args.idioma, (l) => juegosHref(l), fecha === hoyEnEspana() ? '' : `?practica=${fecha}`));
  out.aviso = fecha === hoyEnEspana() ? null : 'Es el juego de otro día: las cifras son las del último dato publicado hoy.';
  out.como_citar = `«Juegos de hoy», ${VIA} (${SITE}/juegos/), con los últimos datos de cada organismo.`;
  return sinVacios(out);
}

// Juegos libres («Juega cuanto quieras»): partidas que salen de una semilla, las mismas que da la web con ese enlace.
async function juegoLibre(ctx, args) {
  const D = await cargar(ctx, '/juego/datos.json');
  if (!D?.duelos?.length) throw new Aviso('Los juegos libres no están disponibles ahora mismo.');
  const cual = args.juego === 'contrarreloj' ? 'contrarreloj' : 'cadena';
  if (args.semilla != null && !semillaValida(String(args.semilla).toLowerCase())) throw new Aviso('La semilla son de 4 a 12 letras minúsculas o cifras, las de `?s=` en el enlace de un reto. Sin semilla sale una partida nueva.');
  const semilla = args.semilla != null ? String(args.semilla).toLowerCase() : semillaNueva();
  const n = Math.min(30, Math.max(3, Math.round(Number(args.preguntas ?? 10)) || 10));
  if (cual === 'cadena') {
    const temas = temasCadena(D);
    if (args.tema && !temas.some((t) => t.id === args.tema)) throw new Aviso(`No hay cadena del tema «${args.tema}». Temas: ${temas.map((t) => t.id).join(', ')}.`);
    const G = cadena(D, semilla, args.tema || undefined);
    if (!G) throw new Aviso('Faltan datos para «La cadena» ahora mismo.');
    const sufijo = `?s=${semilla}&t=${encodeURIComponent(G.tema)}`;
    return sinVacios({
      juego: 'La cadena', semilla, tema: G.tema, dato: `${G.nombre}${G.sufijo ?? ''}`, periodo: G.periodo, fuente: G.fuente, nota: G.nota ?? null,
      como_jugar: `Es una cadena de comparaciones del mismo dato entre lugares. Da la cifra del primer lugar (\`referencia\`) y pregunta por el siguiente; espera la respuesta (una de las dos \`opciones\`) y solo entonces di si acierta con \`solucion\`, que lleva la cifra. El lugar recién descubierto es la referencia de la pregunta siguiente. La partida acaba al tercer fallo (${VIDAS} vidas) y el resultado es el número de aciertos. No enseñes \`respuesta\` ni \`solucion\` antes de que conteste. Si se acaban los eslabones, pide más con la misma \`semilla\` y \`preguntas\` más alto: salen los mismos y los siguientes.`,
      eslabones: Array.from({ length: n }, (_, k) => G.eslabon(k)).map((e) => ({
        numero: e.numero, referencia: `${e.a.n}: ${e.a.texto}`, pregunta: e.pregunta, opciones: [G.opciones.mas, G.opciones.menos], respuesta: G.opciones[e.respuesta], solucion: `${e.solucion} (${G.periodo})`,
      })),
      otros_temas: temas.map((t) => t.id),
      enlace: `${SITE}/juegos/cadena/${sufijo}`, ...enLenguas(args.idioma, (l) => libreHref(l, 'cadena'), sufijo),
      como_citar: `«La cadena», ${VIA} (${SITE}/juegos/cadena/), con el último dato de ${G.fuente} (${G.periodo}).`,
    });
  }
  const preguntas = Array.from({ length: n }, (_, k) => contrarreloj(D, semilla, k)).filter(Boolean);
  if (!preguntas.length) throw new Aviso('Faltan datos para «Contrarreloj» ahora mismo.');
  return sinVacios({
    juego: 'Contrarreloj', semilla,
    como_jugar: `En la web son ${SEGUNDOS} segundos de preguntas seguidas; aquí, sin reloj, haz las preguntas de una en una y lo más deprisa que la persona quiera: enseña \`contexto\` y \`pregunta\`, espera una de las dos \`opciones\` y solo entonces di si acierta con \`solucion\`, su periodo y su fuente. No enseñes \`respuesta\` ni \`solucion\` antes. El resultado es el número de aciertos. Con la misma \`semilla\` salen las mismas preguntas que en el enlace.`,
    preguntas: preguntas.map((p, k) => sinVacios({
      numero: k + 1, tema: p.tema, contexto: p.contexto, pregunta: p.pregunta, opciones: [p.opciones.mas, p.opciones.menos],
      respuesta: p.opciones[p.respuesta], solucion: p.solucion, periodo: p.periodo, fuente: p.fuente, nota: p.nota ?? null, enlace: p.enlace,
    })),
    enlace: `${SITE}/juegos/contrarreloj/?s=${semilla}`, ...enLenguas(args.idioma, (l) => libreHref(l, 'contrarreloj'), `?s=${semilla}`),
    como_citar: `«Contrarreloj», ${VIA} (${SITE}/juegos/contrarreloj/), con los últimos datos de cada organismo.`,
  });
}

export const NACISTE = [{
  nombre: 'desde_que_naciste',
  titulo: 'España desde que naciste: cuánto ha cambiado todo desde un año',
  descripcion: 'Lo mismo que «España desde que naciste» de la web: cómo era España en un año (el de nacimiento de la persona, por ejemplo) frente al último dato publicado, en 27 datos de población, trabajo y dinero, vivienda, educación y salud y el país (habitantes, esperanza de vida, edad al casarse, paro, afiliados, salario mínimo, pensión media, precio de la vivienda, años de renta para comprar una casa, euríbor, abandono escolar, médicos, autovías, oficinas bancarias...). Cada dato trae la cifra de entonces y la de ahora con sus periodos, el cambio, una frase lista para leer, los euros de entonces en euros de hoy (IPC) y en pesetas si son de antes de 2002, y avisa si la serie empieza más tarde o cambió de definición. `en_ingles` y `otras_lenguas` enlazan la misma página en inglés, catalán, gallego y euskera. Úsalo para «nací en 1985, ¿cómo ha cambiado España?» o «¿cuánto valía el salario mínimo cuando nací en 1990?».',
  entrada: z.object({
    ano: z.coerce.number().int().min(1900).max(2100).describe('El año de partida («1990»).'),
    tema: z.string().max(40).optional().describe('Solo un tema: «Población», «Trabajo y dinero», «Vivienda», «Educación y salud» o «El país» (o una palabra del dato, como «paro»).'),
    idioma: IDIOMA_CONVERSACION,
  }),
  hacer: naciste,
}, {
  nombre: 'juego_mas_o_menos',
  titulo: '¿Más o menos? El juego diario con datos reales',
  descripcion: 'El juego diario de la web: cinco preguntas al día, las mismas para todos, con el último dato publicado de cada tema. Unas comparan dos provincias («¿tiene Huelva más o menos paro que A Coruña?»), otras una cifra de España con una redonda («¿más o menos de 1.400 € de salario mínimo?») y otras si un dato ha subido o bajado en un año (más de cien temas). Trae la pregunta, la respuesta, la solución con su periodo y la fuente. Úsalo cuando la persona quiera jugar o un reto con datos: pregunta de una en una y no enseñes la respuesta antes de que conteste. `en_ingles` y `otras_lenguas` enlazan el juego en inglés, catalán, gallego y euskera (las preguntas de aquí van en castellano).',
  entrada: z.object({
    fecha: z.string().max(10).optional().describe('Día del juego, AAAA-MM-DD. Por defecto, hoy en España. Elige un día anterior para practicar. No vale un día futuro.'),
    idioma: IDIOMA_CONVERSACION,
  }),
  hacer: juego,
}, {
  nombre: 'juegos_del_dia',
  titulo: 'Juegos de hoy: Ordena, La provincia misteriosa, La gráfica sin título, Afina y ¿En qué año?',
  descripcion: 'Los juegos diarios de la web (/juegos/), los mismos para todos y con el último dato publicado: «Ordena» (cinco provincias o comunidades de más a menos en un dato), «La provincia misteriosa» (adivinarla con pistas de datos, con la distancia y el rumbo de cada intento), «La gráfica sin título» (qué dato de España dibuja una serie de al menos quince años, entre cuatro), «Afina» (acertar una cifra) y «¿En qué año?» (tres datos de un mismo año). Trae cada juego con su solución, periodo y fuente. Úsalo cuando la persona quiera jugar: juega por turnos y no enseñes la solución antes de que conteste. Para las preguntas de «¿Más o menos?», `juego_mas_o_menos`. `en_ingles` y `otras_lenguas` enlazan los juegos en inglés, catalán, gallego y euskera. Si hoy ya hay partidas suficientes, `como_ha_jugado_espana` da la media de puntos de cada juego (recuentos anónimos).',
  entrada: z.object({
    juego: z.enum(['todos', 'ordena', 'provincia', 'grafica', 'afina', 'ano']).optional().describe('Un juego («ordena», «provincia», «grafica», «afina», «ano») o «todos» (por defecto).'),
    fecha: z.string().max(10).optional().describe('Día del juego, AAAA-MM-DD. Por defecto, hoy en España. Elige un día anterior para practicar. No vale un día futuro.'),
    idioma: IDIOMA_CONVERSACION,
  }),
  hacer: juegos,
}, {
  nombre: 'juego_libre',
  titulo: 'Juegos para repetir: La cadena y Contrarreloj',
  descripcion: 'Los juegos de un jugador de la web que se repiten todas las veces que se quiera («Juega cuanto quieras», /juegos/), con el último dato publicado. «La cadena»: una serie de comparaciones del mismo dato entre provincias o comunidades («¿es el alquiler en Burgos más o menos caro que en Palencia?»), donde cada lugar descubierto es la referencia del siguiente, con tres vidas; se puede elegir el tema (alquiler según el Índice Inmobiliario Fotocasa, paro, renta, pensiones, esperanza de vida y unos cincuenta más). «Contrarreloj»: preguntas seguidas de más o menos sobre provincias y sobre España. Cada partida sale de una `semilla`: sin ella, una partida nueva cada vez; con la de un enlace de reto de la web (`?s=`), la misma partida que jugó quien reta. Trae cada pregunta con su respuesta, la solución con sus cifras, el periodo y la fuente. Úsalo cuando la persona quiera jugar más de una vez o seguir jugando tras los juegos del día: pregunta de una en una y no enseñes la respuesta antes de que conteste. Para los juegos de hoy, iguales para todos, `juego_mas_o_menos` y `juegos_del_dia`. «El mapa mudo» solo se juega en la web, tocando el mapa. `en_ingles` y `otras_lenguas` enlazan el juego en inglés, catalán, gallego y euskera (las preguntas de aquí van en castellano).',
  entrada: z.object({
    juego: z.enum(['cadena', 'contrarreloj']).optional().describe('«cadena» (por defecto) o «contrarreloj».'),
    tema: z.string().max(60).optional().describe('Solo en «cadena»: el identificador del dato («alquiler-fotocasa», «tasa-paro», «renta-media», «pension-media», «esperanza-vida.ccaa»...). Sin él, lo elige la semilla. La respuesta trae la lista en `otros_temas`.'),
    semilla: z.string().max(12).optional().describe('La partida: de 4 a 12 letras minúsculas o cifras (la de `?s=` en un enlace de reto). Sin ella, una partida nueva.'),
    preguntas: z.coerce.number().int().min(3).max(30).optional().describe('Cuántas preguntas o eslabones traer (10 por defecto, 30 como mucho).'),
    idioma: IDIOMA_CONVERSACION,
  }),
  hacer: juegoLibre,
}];
