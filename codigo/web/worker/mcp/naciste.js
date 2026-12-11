// «España desde que naciste» y el juego diario «¿Más o menos?» en el servidor MCP: lo mismo que las páginas
// /desde-que-naciste/ y /juego/, con los mismos datos (sus datos.json) y la misma cuenta (lib/naciste-calculo.ts y
// lib/juego-calculo.ts). Cada cifra con su periodo; sin causas.
import { z } from 'zod';
import { SITE } from '../../src/lib/reuse.ts';
import { desdeQueNaciste } from '../../src/lib/naciste-calculo.ts';
import { juegoDelDia, hoyEnEspana, numeroDe } from '../../src/lib/juego-calculo.ts';
import { cargar } from './datos.js';
import { Aviso, VIA, sinVacios } from './comun.js';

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
    enlace: `${SITE}/desde-que-naciste/?ano=${ano}`,
    como_citar: `«España desde que naciste», ${VIA} (${SITE}/desde-que-naciste/), con los datos de cada organismo y su periodo.`,
  });
}

async function juego(ctx, args) {
  const D = await cargar(ctx, '/juego/datos.json');
  if (!D?.duelos?.length) throw new Aviso('El juego «¿Más o menos?» no está disponible ahora mismo.');
  const hoy = hoyEnEspana();
  let fecha = hoy;
  if (args.fecha) {
    fecha = String(args.fecha).slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || Number.isNaN(Date.parse(fecha))) throw new Aviso('La fecha va como AAAA-MM-DD («2026-12-11»).');
    if (fecha > hoy) throw new Aviso('El juego de un día futuro no se puede ver antes de tiempo.');
    if (numeroDe(D, fecha) < 1) throw new Aviso(`El primer juego fue el ${D.inicio}.`);
  }
  const j = juegoDelDia(D, fecha);
  return sinVacios({
    juego: `¿Más o menos? n.º ${j.numero}`, fecha: j.fecha,
    como_jugar: 'Haz las preguntas de una en una: enseña `contexto` y `pregunta`, espera la respuesta de la persona (una de las dos `opciones`) y solo entonces di si acierta con `solucion`, su periodo y su fuente. No enseñes `respuesta` ni `solucion` antes. Al final, di cuántas ha acertado de cinco y enlaza la página para compartir el resultado.',
    aviso: fecha === hoy ? null : 'Es el juego de otro día: las cifras son las del último dato publicado hoy, y pueden ser más nuevas que las que vio quien jugó ese día.',
    preguntas: j.preguntas.map((p) => sinVacios({
      numero: p.numero, tema: p.tema, contexto: p.contexto, pregunta: p.pregunta, opciones: [p.opciones.mas, p.opciones.menos],
      respuesta: p.opciones[p.respuesta], solucion: p.solucion, periodo: p.periodo, fuente: p.fuente, nota: p.nota ?? null, enlace: p.enlace,
    })),
    enlace: `${SITE}/juego/`,
    como_citar: `«¿Más o menos?», el juego diario de ${VIA} (${SITE}/juego/), con los últimos datos de cada organismo.`,
  });
}

export const NACISTE = [{
  nombre: 'desde_que_naciste',
  titulo: 'España desde que naciste: cuánto ha cambiado todo desde un año',
  descripcion: 'Lo mismo que «España desde que naciste» de la web: cómo era España en un año (el de nacimiento de la persona, por ejemplo) frente al último dato publicado, en 27 datos de población, trabajo y dinero, vivienda, educación y salud y el país (habitantes, esperanza de vida, edad al casarse, paro, afiliados, salario mínimo, pensión media, precio de la vivienda, años de renta para comprar una casa, euríbor, abandono escolar, médicos, autovías, oficinas bancarias...). Cada dato trae la cifra de entonces y la de ahora con sus periodos, el cambio, una frase lista para leer, los euros de entonces en euros de hoy (IPC) y en pesetas si son de antes de 2002, y avisa si la serie empieza más tarde o cambió de definición. Úsalo para «nací en 1985, ¿cómo ha cambiado España?» o «¿cuánto valía el salario mínimo cuando nací en 1990?».',
  entrada: z.object({
    ano: z.coerce.number().int().min(1900).max(2100).describe('El año de partida («1990»).'),
    tema: z.string().max(40).optional().describe('Solo un tema: «Población», «Trabajo y dinero», «Vivienda», «Educación y salud» o «El país» (o una palabra del dato, como «paro»).'),
  }),
  hacer: naciste,
}, {
  nombre: 'juego_mas_o_menos',
  titulo: '¿Más o menos? El juego diario con datos reales',
  descripcion: 'El juego diario de la web: cinco preguntas al día, las mismas para todos, con el último dato publicado de cada tema. Unas comparan dos provincias («¿tiene Huelva más o menos paro que A Coruña?»), otras una cifra de España con una redonda («¿más o menos de 1.400 € de salario mínimo?») y otras si un dato ha subido o bajado en un año (más de cien temas). Trae la pregunta, la respuesta, la solución con su periodo y la fuente. Úsalo cuando la persona quiera jugar o un reto con datos: pregunta de una en una y no enseñes la respuesta antes de que conteste.',
  entrada: z.object({
    fecha: z.string().max(10).optional().describe('El día del juego, AAAA-MM-DD (por defecto, hoy en España). No vale un día futuro.'),
  }),
  hacer: juego,
}];
