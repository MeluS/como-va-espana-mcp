// Estudios de consumo: el Worker solo lee la copia pública saneada al construir
// la web. Nunca descarga OCU ni incorpora sus cifras al catálogo oficial.
import { z } from 'zod';
import { SITE } from '../../src/lib/reuse.ts';
import { norm } from '../../src/lib/preguntas.ts';
import { datoAntiguo } from '../../src/lib/format.ts';
import { cargar } from './datos.js';
import { Aviso, texto, limite, terminos, enLenguas } from './comun.js';
import { IDIOMA_CONVERSACION } from './herramientas.js';
import { ocuHref } from '../../src/i18n/paginas/ocu.ts';
import { SALIDA_ESTUDIOS_CONSUMO } from './contratos.js';

const NATURALEZA = 'Estudios y encuestas de consumo de OCU; no son estadísticas oficiales. Su alcance es el de la muestra y el método de cada edición.';
export const LICENCIA_CONSUMO = 'Datos y documentos de OCU sujetos a sus condiciones y a los permisos de cada edición y canal. No se les asigna la licencia CC BY 4.0 de la web.';
const rutaEstudio = (id) => `${SITE}/fuentes/ocu/estudios/${encodeURIComponent(id)}/`;
const coincide = (valor, consulta) => !consulta || norm(String(valor ?? '')) === norm(consulta);
const palabrasEstudio = (s) => norm([s.id, s.titulo, s.tema, s.resumen, ...(s.palabras_clave ?? []), 'OCU Organización de Consumidores y Usuarios'].join(' '));
const encuentra = (s, consulta) => terminos(consulta).every((p) => palabrasEstudio(s).includes(p));
const enPeriodo = (periodo, desde, hasta) => typeof periodo === 'string' && (!desde || periodo >= desde) && (!hasta || periodo <= `${hasta}\uffff`);

// Defensa adicional ante un activo obsoleto o mal formado. La autorización se
// verifica también al construir /mcp-datos/ocu.json mediante ocuPublicData('mcp').
const permitido = (e, canal) => e.datos_disponibles === true && e.canal === canal
  && e.derechos?.estado === 'autorizado' && /^https?:\/\//.test(e.derechos?.evidencia_url ?? '')
  && e.derechos?.canales?.[canal] === true && e.validacion?.estado === 'validado';

/** El mismo selector sirve a la herramienta, search/fetch y las pruebas sin red. */
export function consultarEstudiosConsumo(D, args = {}, canal = 'mcp') {
  if (!D || !Array.isArray(D.estudios)) throw new Aviso('No se ha podido leer el catálogo de estudios de consumo.');
  if (args.fuente && !['ocu', norm(D.fuente?.nombre ?? '')].includes(norm(args.fuente))) throw new Aviso(`No hay una fuente de estudios de consumo «${args.fuente}».`, { fuentes: ['OCU'] });
  if (args.desde && args.hasta && args.desde > `${args.hasta}\uffff`) throw new Aviso('El inicio del periodo debe ser anterior o igual a su final.');
  let estudios = D.estudios;
  if (args.estudio) {
    const exacto = estudios.find((s) => s.id === args.estudio || norm(s.titulo) === norm(args.estudio));
    estudios = exacto ? [exacto] : estudios.filter((s) => encuentra(s, args.estudio));
    if (!estudios.length) throw new Aviso(`No hay ningún estudio «${args.estudio}».`, { estudios: D.estudios.map((s) => ({ id: s.id, titulo: s.titulo })) });
  }
  if (args.edicion) {
    estudios = estudios.filter((s) => (s.ediciones_detalle ?? []).some((e) => e.id === args.edicion));
    if (!estudios.length) throw new Aviso(`No hay una edición «${args.edicion}» entre los estudios seleccionados.`);
  }
  if (args.consulta) estudios = estudios.filter((s) => encuentra(s, args.consulta));
  const detalle = Boolean(args.estudio || args.edicion || args.territorio || args.entidad || args.desde || args.hasta);
  const max = args.limite ?? 24;
  let restantes = max;
  const fuente = { ...D.fuente, id: 'ocu', oficial: false };
  const salida = estudios.slice(0, detalle ? 20 : max).map((s) => {
    let ediciones = (s.ediciones_detalle ?? []).filter((e) => !args.edicion || e.id === args.edicion);
    if (args.desde || args.hasta) ediciones = ediciones.filter((e) => enPeriodo(e.periodo, args.desde, args.hasta)
      || (permitido(e, canal) && (e.observaciones ?? []).some((o) => enPeriodo(o.periodo, args.desde, args.hasta))));
    const completas = ediciones.map((e) => {
      const puede = permitido(e, canal);
      const observaciones = puede ? (e.observaciones ?? []).filter((o) => Number.isFinite(o.valor)
        && coincide(o.territorio, args.territorio) && coincide(o.entidad, args.entidad)
        && enPeriodo(o.periodo, args.desde, args.hasta)) : [];
      const elegidas = detalle ? observaciones.slice(0, restantes) : [];
      restantes -= elegidas.length;
      const motivos = [...(e.motivos_sin_datos ?? [])];
      if (!puede && !motivos.length) motivos.push('La edición no tiene autorización, evidencia y validación completas para publicar cifras en este canal.');
      if (puede && !observaciones.length) motivos.push(args.territorio ? 'Sin dato publicado para ese territorio con estos filtros; no se sustituye por otra zona.' : 'No hay observaciones publicadas que cumplan estos filtros.');
      return {
        id: e.id, titulo: e.titulo, publicado_el: e.publicado_el, periodo: e.periodo, periodo_texto: e.periodo_texto,
        ...(e.periodo && datoAntiguo(e.periodo) ? { antiguedad: `Estudio de ${e.periodo_texto || e.periodo}: no corresponde al periodo actual. Conserva su fecha al citarlo.` } : {}),
        trabajo_campo: e.trabajo_campo, muestra: e.muestra, metodologia: e.metodologia,
        derechos: e.derechos, validacion: e.validacion, datos_disponibles: puede && observaciones.length > 0,
        motivos_sin_datos: motivos, observaciones_encontradas: observaciones.length,
        ...(detalle ? { observaciones: elegidas.map((o) => ({ ...o, texto: `${o.valor} ${o.unidad} (${o.periodo})` })), observaciones_omitidas: observaciones.length - elegidas.length } : {}),
        fuente_url: e.url, enlace: `${rutaEstudio(s.id)}#edicion-${encodeURIComponent(e.id)}`,
        como_citar: `${e.titulo || s.titulo}. Según OCU; periodo observado: ${e.periodo_texto || e.periodo || 'no indicado'}. Método y muestra de esta edición: ${e.url}.`,
      };
    });
    return {
      id: s.id, titulo: s.titulo, tema: s.tema, resumen: s.resumen, frecuencia: s.frecuencia,
      ultima_edicion: s.ultima_edicion, acceso: s.acceso, relacionados: s.relacionados,
      fuente_url: s.url, enlace: rutaEstudio(s.id), ...enLenguas(args.idioma, (l) => ocuHref(l, s.id)), ediciones: completas,
      datos_disponibles: completas.some((e) => e.datos_disponibles),
    };
  });
  return {
    naturaleza: NATURALEZA, oficial: false, fuente, actualizado: D.updated_at,
    estudios_encontrados: estudios.length, estudios: salida,
    ...(args.territorio || args.entidad ? { alcance: 'Los filtros solo seleccionan observaciones explícitas. Una muestra de una ciudad, entidad o sus usuarios no representa otros territorios ni al conjunto de la población.' } : {}),
    ...(!salida.length ? { nota: 'No hay estudios que coincidan con esa búsqueda.' } : {}),
    aviso: 'Conserva el periodo, la muestra, la cesta, la unidad y el método de cada edición. No unas ediciones con distinto grupo_comparable ni deduzcas representatividad o causas. Una ficha sin cifras no significa que el valor sea cero.',
    licencia: LICENCIA_CONSUMO, enlace: salida.length === 1 && args.estudio ? salida[0].enlace : `${SITE}/fuentes/ocu/`,
    ...(salida.length === 1 && args.estudio ? {} : enLenguas(args.idioma, (l) => ocuHref(l))),
    como_citar: 'Estudios de consumo según OCU, con el periodo y la metodología de cada edición. Fuente no oficial; las condiciones de reutilización se indican por edición y canal.',
    como_seguir: 'Con estudio o edicion se consultan los resultados permitidos. territorio y entidad solo devuelven observaciones explícitas; desde y hasta filtran el periodo observado, no la fecha de publicación.',
  };
}

export async function estudiosConsumo(ctx, args = {}) {
  const canal = ctx.canalConsumo === 'web' ? 'web' : 'mcp';
  return consultarEstudiosConsumo(await cargar(ctx, canal === 'web' ? '/mcp-datos/ocu-web.json' : '/mcp-datos/ocu.json'), args, canal);
}

export async function buscarEstudiosConsumo(ctx, consulta) {
  const D = await cargar(ctx, ctx.canalConsumo === 'web' ? '/mcp-datos/ocu-web.json' : '/mcp-datos/ocu.json');
  if (!D) return [];
  return (D.estudios ?? []).filter((s) => encuentra(s, consulta)).slice(0, 8)
    .map((s) => ({ id: `estudio:ocu:${s.id}`, title: `${s.titulo} · OCU (estudio de consumo, fuente no oficial)`, url: rutaEstudio(s.id) }));
}

const periodo = () => z.string().trim().regex(/^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/).optional();
export const CONSUMO = [{
  nombre: 'estudios_consumo', titulo: 'Estudios de consumo de OCU',
  descripcion: 'Catálogo y resultados publicados de los estudios de consumo de OCU: supermercados, cesta de la compra, solvencia familiar, alimentos navideños y satisfacción. Son estudios y encuestas de una organización de consumidores, no estadísticas oficiales. Sin estudio devuelve las fichas; con estudio o edicion, observaciones con periodo, unidad, muestra, método y fuente. Las ediciones sin autorización y validación para este canal conservan la ficha y el enlace, sin cifras. No supone representatividad nacional, no completa territorios sin muestra ni une cestas o métodos diferentes. Úsalo para «datos de OCU», «supermercados baratos» o «solvencia familiar». `en_ingles` y `otras_lenguas` enlazan la ficha de cada estudio en inglés, catalán, gallego y euskera (las tablas de OCU, en castellano).',
  entrada: z.object({
    fuente: texto(100).optional().describe('La fuente: OCU. Sin ella, todas las fuentes incorporadas.'),
    estudio: texto(150).optional().describe('Identificador o título de un estudio del catálogo.'),
    edicion: texto(150).optional().describe('Identificador exacto de una edición del estudio.'),
    consulta: texto(200).optional().describe('Palabras para buscar en el título, tema o descripción: supermercados, cesta de la compra, solvencia familiar.'),
    territorio: texto(100).optional().describe('Solo observaciones explícitas de ese territorio; no se aproxima con la provincia o España.'),
    entidad: texto(100).optional().describe('Cadena, operador o entidad que figura en la observación.'),
    desde: periodo().describe('Inicio del periodo observado: AAAA, AAAA-MM o AAAA-MM-DD.'),
    hasta: periodo().describe('Final inclusivo del periodo observado, con el mismo formato.'),
    limite: limite(100, 24),
    idioma: IDIOMA_CONVERSACION,
  }),
  salida: SALIDA_ESTUDIOS_CONSUMO,
  hacer: estudiosConsumo,
}];
