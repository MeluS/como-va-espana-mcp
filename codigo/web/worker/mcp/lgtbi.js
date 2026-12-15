import {z} from 'zod';
import {cargar} from './datos.js';
import {seleccionar} from '../../src/lib/lgtbi.js';
import {enLenguas} from './comun.js';
import {IDIOMA_CONVERSACION} from './herramientas.js';
import {lgtbiHref} from '../../src/i18n/paginas/lgtbi.ts';
export async function fuentesLgtbi(ctx,args={}) {
 const doc=await cargar(ctx,'/datos/lgtbi.json');
 if(!doc) throw new Error('Catálogo LGTBI+ no disponible; no se puede ofrecer una cifra.');
 const completas=seleccionar(doc,args);
 const campos=['id','nombre','tipo','etiqueta','editor','url','enlace','ambito','alcance','edicion','estado_verificacion','estado_dato','estado_suministro','revision_pendiente','consultado_el','actualizacion_fuente','publicacion','cadencia_dias','automatizacion','configuracion_observada_el','decision','limitacion','aviso','texto','como_citar','observaciones','version','licencia','condiciones_url','metodo','poblacion_denominador','localizador','periodo_solicitado','pregunta_solicitada','resultados_disponibles'];
 // La misma página en inglés, catalán, gallego y euskera: solo el enlace (con `idioma`, solo esa lengua). Las cifras van una vez.
 const fuentes=args.id ? completas.map(f=>({...f,...enLenguas(args.idioma,l=>lgtbiHref(l,f.id))})) : completas.map(f=>({...Object.fromEntries(campos.filter(k=>k in f).map(k=>[k,f[k]])),detalle_id:f.id,detalle_url:f.enlace,descarga_url:ctx.origen+'/datos/lgtbi.json'}));
 return {version:doc.version,fuentes,...enLenguas(args.idioma,l=>lgtbiHref(l)),aviso:'Respeta el tipo, alcance y limitación de cada ficha. Una referencia no es un indicador. El catálogo es un resumen; pide id para el detalle completo con tablas y procedencia.'};
}
export const LGTBI=[{nombre:'fuentes_lgtbi',titulo:'Fuentes y datos LGTBI+',descripcion:'Busca registros oficiales, encuestas, estudios, índices y directorios LGTBI+. Sin id devuelve fichas breves; con id, detalle completo y procedencia; pregunta permite elegir un bloque del CIS (P4, P6–P11, P10a, P10b). Conserva base, método, verificación, alcance, límites y cita; las referencias sin base suficiente no ofrecen cifras. `en_ingles` y `otras_lenguas` enlazan la página LGTBI+ (y, con id, la ficha) en inglés, catalán, gallego y euskera.',entrada:z.object({consulta:z.string().max(200).optional(),tipo:z.string().max(40).optional(),estado:z.enum(['verificado','parcial']).optional(),id:z.string().max(100).optional(),pregunta:z.string().max(40).optional().describe('Código del bloque de encuesta, por ejemplo P9 del CIS 3568. Conserva su base y todas las categorías.'),periodo:z.string().regex(/^20\d{2}$/).optional(),idioma:IDIOMA_CONVERSACION}),salida:z.object({version:z.string(),aviso:z.string(),fuentes:z.array(z.object({id:z.string(),tipo:z.string(),estado_verificacion:z.string(),alcance:z.string(),limitacion:z.string(),aviso:z.string(),como_citar:z.string(),observaciones:z.array(z.object({periodo:z.string(),valor:z.number(),unidad:z.string()}).passthrough())}).passthrough())}).passthrough(),hacer:fuentesLgtbi}];
