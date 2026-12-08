import type { OrigenObservacion } from '../../../ingest/src/types';

export const camposProcedencia = {
  tipo: 'Tipo de dato',
  referencia: 'Referencia estadística',
  codigo: 'Tabla de origen',
  codigo_numerador: 'Serie del numerador',
  codigo_denominador: 'Serie del denominador',
  denominador: 'Población de referencia',
  publicacion_oficial: 'Publicación oficial',
  url_publicacion: 'Anuncio oficial',
  url_archivo: 'Archivo de datos original',
  captura_utc: 'Captura de la fuente (UTC)',
  sha256: 'SHA-256 del archivo',
} as const;

export const clavesProcedencia = Object.keys(camposProcedencia) as (keyof typeof camposProcedencia)[];

export function fechasParaCita(o?: Partial<OrigenObservacion>): string {
  if (!o?.referencia) return '';
  const publicacion = o.publicacion_oficial ? ' Publicación oficial del '+o.publicacion_oficial+'.' : '';
  return ' Referencia estadística '+o.referencia+'.'+publicacion;
}
