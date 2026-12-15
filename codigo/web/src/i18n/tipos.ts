/** Nombre y explicación de un indicador en una lengua. */
export type Par = [nombre: string, explicacion: string];
/** Un indicador en las cuatro lenguas. */
export interface Fila { en: Par; ca: Par; gl: Par; eu: Par }
