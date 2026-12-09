// Operaciones del catálogo del INE sin indicador equivalente entre las series preparadas.
import { norm } from '../../src/lib/preguntas.ts';

export function operacionExterna(...textos) {
  const icla = /\bicla\b|\bcostes? laboral(?:es)? armonizados?\b/;
  if (!textos.some((s) => s && icla.test(norm(s)))) return null;
  return {
    nombre: 'Índice de Coste Laboral Armonizado (ICLA)',
    nota: 'El ICLA mide la evolución del coste laboral por hora trabajada. La ETCL ofrece el importe salarial por trabajador y mes. El verificador no tiene una serie preparada para el ICLA.',
    enlace: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736053992&menu=resultados&idp=1254735976596',
    catalogo: { herramienta: 'buscar_catalogo', argumentos: { fuente: 'ine', consulta: 'Índice de Coste Laboral Armonizado' } },
    tablas: { corregida: 'https://www.ine.es/jaxiT3/Tabla.htm?t=79667', original: 'https://www.ine.es/jaxiT3/Tabla.htm?t=79666' },
  };
}
