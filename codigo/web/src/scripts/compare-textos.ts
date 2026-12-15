// Textos del comparador de territorios (src/scripts/compare.ts), sin código de página: los importa también la versión
// en otras lenguas (src/i18n/paginas/comparar-territorios.ts).
/** Textos del comparador: en castellano por defecto; la página en otra lengua los manda en data-t (src/i18n/paginas/comparar.ts). */
export type TextosComparar = {
  quitar: string; anadirProv: string; recorrer: string; recorrerAria: string; elige: string; tabla: string; noCarga: string; espana: string;
  fuente: string; total: string; sinDatosDe: string; indicador: [string, string]; ninguno: string; sinDato: string; sinDatoPeriodo: string; indicadorCol: string; vacio: string;
};
export const ES: TextosComparar = {
  quitar: 'Quitar {x}', anadirProv: 'Añadir una provincia', recorrer: 'Recorrer datos', recorrerAria: 'Recorrer los periodos del comparador', elige: 'Elige al menos un territorio.',
  tabla: 'Los valores están en la tabla de abajo.', noCarga: 'No se han podido cargar los datos. Vuelve a intentarlo.', espana: 'España', fuente: 'Fuente: {x}.',
  total: ' Al ser un total, no se dibuja España: no cabe en la misma escala.', sinDatosDe: ' Sin datos de {x}.', indicador: ['indicador', 'indicadores'],
  ninguno: 'Ningún indicador con ese nombre', sinDato: 'Sin dato', sinDatoPeriodo: 'Sin dato para este periodo', indicadorCol: 'Indicador', vacio: 'Sin datos en el periodo seleccionado.',
};

