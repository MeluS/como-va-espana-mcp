import comercio from '../../../ingest/comercio-aeat.json' with { type: 'json' };
import itf from '../../../ingest/ruptura-itf.json' with { type: 'json' };

import dirce from '../../../ingest/ruptura-dirce.json' with { type: 'json' };
export { dirce };

/** Observaciones de empresas con la misma definición que la última disponible. */
export function tramoDirce<T extends { t: string }>(id: string, pts: T[]): T[] {
  if (id !== dirce.indicador || !pts.length || pts[pts.length - 1].t < dirce.periodo) return pts;
  return pts.filter(p => p.t >= dirce.periodo);
}

export const rupturaITF = (id: string) => itf.indicadores.includes(id) ? itf : null;

export const esComercioAEAT = (id: string) => comercio.indicadores.includes(id);
export const desdeMetodoAEAT = comercio.desde;
export const notaMetodoAEAT = comercio.nota;

/** Cambios de definición que parten una serie: se marcan en la gráfica del indicador y se explican debajo. */
export const RUPTURAS: Record<string, { t: number; when: string; text: string }> = {
  [dirce.indicador]: { t: Number(dirce.periodo), when: dirce.referencia, text: dirce.nota },
  ...Object.fromEntries(comercio.indicadores.map(id => [id, {
    t: Number(comercio.desde.slice(0, 4)), when: 'Enero de 2024', text: comercio.nota,
  }])),
  ...Object.fromEntries(itf.indicadores.map(id => [id, { t: Number(itf.periodo), when: itf.periodo, text: itf.nota }])),
  'viviendas-turisticas-pct': { t: 2023 + 7 / 12, when: 'Agosto de 2023', text: 'Desde agosto de 2023 el denominador utiliza el Censo de 2021. El porcentaje anterior pertenece a otro tramo metodológico.' },
  ...Object.fromEntries(['altas-hospitalarias', 'altas-hospitalarias-100mil', 'estancia-media-hospital'].map(id => [id, {
    t: 2016, when: '2016', text: 'Desde 2016 el INE aplica una metodología nueva en la Encuesta de Morbilidad Hospitalaria y clasifica los diagnósticos con la CIE-10 (hasta 2015, con la CIE-9). El INE publica por separado la metodología de «2016 y posteriores» y la de «2015 y anteriores».',
  }])),
  ...Object.fromEntries(['trafico-autopistas-peaje', 'trafico-autopistas-peaje-pesados'].map(id => [id, { t: 2021, when: 'Septiembre de 2021', text: 'La red estatal de peaje se ha reducido al terminar varias concesiones: la AP-1 en diciembre de 2018, la AP-7 entre Tarragona y Alicante y la AP-4 en enero de 2020, y la AP-7 y la AP-2 en Cataluña y Aragón en septiembre de 2021. De 2.550 kilómetros en 2017 ha pasado a unos 1.400, así que la intensidad media de antes y de después no es de los mismos tramos.' }])),
  ...Object.fromEntries(['paro-registrado-agricultura', 'paro-registrado-industria', 'paro-registrado-construccion', 'paro-registrado-servicios', 'paro-registrado-sin-empleo-anterior'].map(id => [id, { t: 2008, when: 'Enero de 2008', text: 'Desde enero de 2008 el paro registrado se reparte por sectores con la clasificación de actividades CNAE-2009 (los meses de 2008 los estimó el SEPE); hasta diciembre de 2007, con la CNAE-93. Las cifras por sector de antes y de después no son del todo comparables.' }])),
  ...Object.fromEntries(['ocupados-sector-tic', 'empresas-sector-tic', 'cifra-negocios-sector-tic', 'valor-anadido-sector-tic', 'gasto-id-sector-tic', 'personal-id-sector-tic', 'investigadores-sector-tic', 'empresas-id-sector-tic'].map(id => [id, { t: 2022, when: '2022', text: 'Desde 2022 el INE cuenta «empresas estadísticas», que pueden agrupar varias sociedades de un mismo grupo, en lugar de unidades legales; con la definición nueva, 2021 sale entre un 1 % y un 5 % por debajo. Antes, en 2008, cambió la clasificación de actividades (CNAE-2009).' }])),
  ...Object.fromEntries(['empresas-activas-demografia', 'nacimientos-empresas', 'muertes-empresas', 'supervivencia-empresas-1-ano', 'supervivencia-empresas-3-anos', 'supervivencia-empresas-5-anos'].map(id => [id, { t: 2021, when: '2021', text: 'Desde 2021 la estadística aplica el reglamento europeo de estadísticas de empresas (EBS), con cambios de método: según el INE, los datos no son estrictamente comparables con los anteriores. Los de 2018 a 2020 tampoco lo son del todo con los de antes, por la adaptación al concepto europeo de empresa.' }])),
  ...Object.fromEntries(['base-cotizacion-media-agricultura', 'base-cotizacion-media-industrias-extractivas', 'base-cotizacion-media-industria-manufacturera', 'base-cotizacion-media-energia', 'base-cotizacion-media-agua-residuos', 'base-cotizacion-media-construccion', 'base-cotizacion-media-comercio', 'base-cotizacion-media-transporte', 'base-cotizacion-media-hosteleria', 'base-cotizacion-media-financieras', 'base-cotizacion-media-inmobiliarias', 'base-cotizacion-media-profesionales', 'base-cotizacion-media-administrativas', 'base-cotizacion-media-administracion-publica', 'base-cotizacion-media-educacion', 'base-cotizacion-media-sanidad-servicios-sociales', 'base-cotizacion-media-actividades-artisticas'].map(id => [id, { t: 2026, when: 'Enero de 2026', text: 'Desde enero de 2026 la Seguridad Social reparte las bases de cotización por actividad con la CNAE-2025; hasta diciembre de 2025 lo hacía con la CNAE-2009. Algunas actividades cambian de sección y el salto de ese mes no es del todo comparable.' }])),
  ...Object.fromEntries(['afiliados-agricultura', 'afiliados-industria', 'afiliados-construccion', 'afiliados-servicios', 'afiliados-industrias-extractivas', 'afiliados-industria-manufacturera', 'afiliados-energia', 'afiliados-agua-residuos', 'afiliados-comercio', 'afiliados-transporte', 'afiliados-hosteleria', 'afiliados-informacion-comunicaciones', 'afiliados-financieras', 'afiliados-inmobiliarias', 'afiliados-profesionales', 'afiliados-administrativas', 'afiliados-administracion-publica', 'afiliados-educacion', 'afiliados-sanidad-servicios-sociales', 'afiliados-actividades-artisticas', 'afiliados-otros-servicios', 'afiliados-extranjeros-industria', 'afiliados-extranjeros-construccion', 'afiliados-extranjeros-comercio', 'afiliados-extranjeros-transporte', 'afiliados-extranjeros-hosteleria', 'afiliados-extranjeros-informacion-comunicaciones', 'afiliados-extranjeros-profesionales', 'afiliados-extranjeros-administrativas', 'afiliados-extranjeros-educacion', 'afiliados-extranjeros-sanidad-servicios-sociales', 'afiliados-extranjeros-actividades-artisticas', 'afiliados-extranjeros-otros-servicios', 'afiliados-temporales-pct-agricultura', 'afiliados-temporales-pct-industria', 'afiliados-temporales-pct-construccion', 'afiliados-temporales-pct-comercio', 'afiliados-temporales-pct-transporte', 'afiliados-temporales-pct-hosteleria', 'afiliados-temporales-pct-informacion-comunicaciones', 'afiliados-temporales-pct-financieras', 'afiliados-temporales-pct-inmobiliarias', 'afiliados-temporales-pct-profesionales', 'afiliados-temporales-pct-administrativas', 'afiliados-temporales-pct-administracion-publica', 'afiliados-temporales-pct-educacion', 'afiliados-temporales-pct-sanidad-servicios-sociales', 'afiliados-temporales-pct-actividades-artisticas', 'afiliados-temporales-pct-otros-servicios', 'cuentas-cotizacion-agricultura', 'cuentas-cotizacion-industria', 'cuentas-cotizacion-construccion', 'cuentas-cotizacion-comercio', 'cuentas-cotizacion-transporte', 'cuentas-cotizacion-hosteleria', 'cuentas-cotizacion-informacion-comunicaciones', 'cuentas-cotizacion-financieras', 'cuentas-cotizacion-inmobiliarias', 'cuentas-cotizacion-profesionales', 'cuentas-cotizacion-administrativas', 'cuentas-cotizacion-administracion-publica', 'cuentas-cotizacion-educacion', 'cuentas-cotizacion-sanidad-servicios-sociales', 'cuentas-cotizacion-actividades-artisticas', 'cuentas-cotizacion-otros-servicios', 'cuentas-cotizacion-hogares', 'afiliados-empleo-publico-administracion', 'afiliados-empleo-publico-educacion', 'afiliados-empleo-publico-sanidad', 'afiliados-empleo-publico-servicios-sociales'].map(id => [id, { t: 2026, when: 'Enero de 2026', text: 'Desde enero de 2026 la Seguridad Social reparte los afiliados por sectores con la CNAE-2025; hasta diciembre de 2025 lo hacía con la CNAE-2009. Algunas actividades cambian de sector y el salto de ese mes no es del todo comparable.' }])),
  'empresas-web-pct': { t: 2024, when: '2024', text: 'Hasta 2023 el INE preguntaba por las empresas con «conexión a internet y página web»; desde 2024 pregunta solo por la página web. Las dos etapas no son comparables del todo.' },
  'empresas-cloud-pct': { t: 2025, when: '2025', text: 'Desde 2025 el INE pregunta por los servicios de computación en la nube «de pago»; la redacción ya había cambiado en 2023, y en 2022 no se preguntó. Las etapas no son comparables del todo.' },
  ...Object.fromEntries(['empresas-alta-tecnologia', 'cifra-negocios-alta-tecnologia'].map(id => [id, { t: 2021, when: '2021', text: 'Desde 2021 el INE cuenta «empresas estadísticas», que pueden agrupar varias sociedades de un mismo grupo, en lugar de unidades legales. Las cifras anteriores no son comparables del todo.' }])),
  ...Object.fromEntries(['aod-rnb-pct', 'aod-euros'].map(id => [id, { t: 2018, when: '2018', text: 'Hasta 2017 la OCDE medía la ayuda por sus desembolsos netos; desde 2018 la mide por el «equivalente de donación», que de un préstamo solo cuenta la parte regalada. Las dos etapas no son comparables del todo.' }])),
  'egresados-afiliados': { t: 2014, when: 'Curso 2014-15', text: 'Desde esta cohorte se observa el alta en cualquier día de marzo. Hasta la cohorte 2013-14 solo se observaba el 23 de marzo.' },
  'tasa-paro': {
    t: 2001,
    when: 'Primer trimestre de 2001',
    text: 'Empieza a aplicarse una definición de parado más estricta (Reglamento 1897/2000 de la CE). El INE avisa de que los datos de antes y de después no son directamente comparables: parte del escalón de ese trimestre es del cambio de definición. Los datos de 1976 a 2001 son las series de ese periodo que publica el INE; desde 2002, la EPA actual.',
  },
  'personal-administraciones': {
    t: 2023,
    when: 'Enero de 2023',
    text: 'El Registro Central de Personal empezó a contar organismos que antes faltaban y actualizó el personal de las universidades. Por eso de julio de 2022 a enero de 2023 la cifra sube unas 240.000 personas, cuando lo normal es que cambie unas decenas de miles en un semestre: casi todo el salto es del cambio. En agosto de 2026 el ministerio revisó además las ediciones de julio de 2023 a enero de 2026.',
  },
  'personal-administraciones-por-mil': {
    t: 2023,
    when: 'Enero de 2023',
    text: 'El Registro Central de Personal empezó a contar organismos que antes faltaban y actualizó el personal de las universidades. Por eso de julio de 2022 a enero de 2023 la cifra sube más de cuatro puntos: casi todo el salto es del cambio, no de nuevas contrataciones.',
  },
  'solicitudes-asilo': {
    t: 2026.5,
    when: 'Julio de 2026',
    text: 'Con el Pacto de Migración y Asilo de la UE, en vigor desde el 12 de junio de 2026, se cuentan las solicitudes registradas y no las formalizadas. Eurostat avisa de que junio de 2026 está incompleto en España (solo recoge las solicitudes hasta el día 12) y de que las cifras de antes y de después no son comparables.',
  },
};
