// Textos de la gráfica a medida (src/scripts/grafica-medida.ts), sin código de página: los importa también la versión en
// otras lenguas (src/i18n/paginas/grafica-medida.ts), que los manda en data-t.
export type TextosGrafica = {
  /** Dirección de la página y de la versión para insertar, en esta lengua. */
  ruta: string; rutaInsertar: string; sitio: string;
  espana: string; mediaUe: string; laMediaUe: string; provincia: string; y: string; quitar: string;
  grupoBase: string; grupoCcaa: string; grupoProv: string; lugar: string; sinTerritorios: string; lleno: string;
  elige: string; noCarga: string; titulo: string; fuente: string; escala: string; sinDatosDe: string; graficaDe: string;
  sinDatoPeriodo: string; periodo: string; via: string; preparando: string; descargada: string; noImagen: string; noCopiar: string;
  enlaceCopiado: string; codigoCopiado: string; vacio: string;
};
export const ES: TextosGrafica = {
  ruta: '/grafica-a-medida/', rutaInsertar: '/grafica-a-medida/insertar/', sitio: '¿Cómo va España?',
  espana: 'España', mediaUe: 'Media de la UE', laMediaUe: 'la media de la UE', provincia: '{x} (provincia)', y: ' y ', quitar: 'Quitar {x}',
  grupoBase: 'España y Europa', grupoCcaa: 'Comunidades autónomas', grupoProv: 'Provincias', lugar: '+ Lugar', sinTerritorios: 'Este dato no está por territorios', lleno: 'Ya hay cuatro territorios',
  elige: 'Elige al menos un lugar con datos.', noCarga: 'No se han podido cargar los datos. Vuelve a intentarlo.', titulo: '{n}, en {x}', fuente: 'Fuente: {x}.',
  escala: ' España es un total: no está en la misma escala que cada territorio.', sinDatosDe: ' Sin datos de {x} para este dato.', graficaDe: 'Gráfica de {x}',
  sinDatoPeriodo: 'sin dato para este periodo', periodo: 'Periodo', via: 'Vía', preparando: 'Preparando la imagen…', descargada: 'Imagen descargada.',
  noImagen: 'No se ha podido hacer la imagen. Vuelve a intentarlo.', noCopiar: 'No se ha podido copiar: selecciónalo y cópialo a mano.',
  enlaceCopiado: 'Enlace copiado.', codigoCopiado: 'Código copiado.', vacio: 'Sin datos en el periodo seleccionado.',
};
