/** Medias mensuales de pensiones contributivas en vigor. Los recuentos de personas son otras series. */
export function esMediaNominalPension(id: string): boolean {
  return /^pension-media(?:-jubilacion)?(?:-(?:hombres|mujeres))?$/.test(id);
}

export const medidaPension = 'Importe por pensión en euros corrientes. La variación es nominal.';
export const referenciaPension = 'Pensiones en vigor a día 1 del mes.';
export const estadisticaPensiones = 'https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/est23/est24';
