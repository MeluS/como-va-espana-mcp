import { ambitoIndicador } from './ambito-indicador';
// Cómo se cuenta cada sección de datos: la cifra que da el titular, las gráficas que la acompañan
// y en qué bloques se agrupan sus tarjetas. Los titulares solo dicen el dato, sin valorarlo.
import { fmtNumber } from './format';

export type Ctx = { v: number; prev: number | null; period: string };
export type ChartSpec = { a: string; b?: string; title?: string; aLabel?: string; bLabel?: string; note?: string; govs?: boolean };
/**
 * Lista de barras con varios indicadores de la misma familia: los que empiezan por `prefix` o los de `ids`.
 * `ref` añade uno de referencia resaltado; `second` enseña debajo de cada nombre el valor de otro indicador
 * (la misma deuda en % del PIB); `shareOf` enseña el peso sobre un total y añade la fila del resto;
 * `regionsOf` saca las filas de un reparto del indicador que no son comunidades (las cuencas de los embalses).
 */
export type BarsSpec = { title: string; note: string; prefix?: string; ids?: string[]; ref?: string; refName?: string; names?: Record<string, string>; signed?: boolean; second?: Record<string, string>; shareOf?: string; restName?: string; regionsOf?: string; level?: string };
export type SectionPage = { main: string; headline: (c: Ctx) => [string, string, string]; charts?: ChartSpec[]; groups?: { title: string; ids: string[] }[]; bars?: BarsSpec[]; rank?: { id: string; title: string; lead?: string }; tool?: { href: string; label: string } };

const n = fmtNumber;
/** «, 0,27 puntos menos que hace un año», o nada si no hay dato de hace un año. */
const points = (c: Ctx, dec: number, more = 'más', less = 'menos', tail = 'que hace un año') => {
  if (c.prev === null) return '';
  const d = c.v - c.prev;
  if (Math.abs(d) < 0.5 * 10 ** -dec) return ', igual que hace un año';
  return `, ${n(Math.abs(d), dec)} ${Math.abs(d) === 1 ? 'punto' : 'puntos'} ${d > 0 ? more : less} ${tail}`;
};
const pct = (c: Ctx) => {
  if (c.prev === null || c.prev === 0) return '';
  const d = ((c.v - c.prev) / Math.abs(c.prev)) * 100;
  if (Math.abs(d) < 0.05) return ', lo mismo que un año antes';
  return `, un ${n(Math.abs(d), 1)} % ${d > 0 ? 'más' : 'menos'} que un año antes`;
};

// Cada titular va en tres trozos: antes de la cifra, la cifra (que se resalta) y después.
export const SECTION_PAGES: Record<string, SectionPage> = {
  empleo: {
    main: 'tasa-paro',
    headline: (c) => ['El paro está en el ', `${n(c.v, 2)} %`, points(c, 2)],
    charts: [{ a: 'afiliados-ss' }, { a: 'contratos-indefinidos-pct' }, { a: 'salario-medio' }],
    groups: [
      { title: 'Paro', ids: ['tasa-paro', 'tasa-paro-juvenil', 'paro-registrado', 'paro-larga-duracion', 'parados-larga-duracion', 'paro-registrado-larga-duracion', 'paro-registrado-larga-duracion-pct', 'paro-registrado-mas-dos-anos', 'hogares-todos-parados', 'tasa-paro-municipios'] },
      { title: 'El paro registrado, por sexo, edad y sector', ids: ['paro-registrado-mujeres', 'paro-registrado-hombres', 'paro-registrado-menores-25', 'paro-registrado-25-44', 'paro-registrado-mayores-45', 'paro-registrado-servicios', 'paro-registrado-industria', 'paro-registrado-construccion', 'paro-registrado-agricultura', 'paro-registrado-sin-empleo-anterior'] },
      { title: 'El paro registrado, por nivel de estudios', ids: ['paro-registrado-estudios-primarios', 'paro-registrado-estudios-secundarios', 'paro-registrado-estudios-superiores', 'paro-registrado-universitarios', 'paro-registrado-fp'] },
      { title: 'Demandantes de empleo', ids: ['demandantes-empleo', 'demandantes-empleo-no-ocupados', 'demandantes-empleo-ocupados', 'demandantes-disponibilidad-limitada', 'demandantes-otros-no-ocupados'] },
      { title: 'El paro según los estudios', ids: ['paro-estudios-basicos', 'paro-estudios-superiores'] },
      { title: 'El paro según la nacionalidad', ids: ['tasa-paro-espanoles', 'tasa-paro-extranjeros', 'paro-registrado-extranjeros', 'demandantes-empleo-extranjeros'] },
      { title: 'Activos, parados e inactivos', ids: ['tasa-actividad', 'activos', 'parados-epa', 'inactivos', 'parados-que-encuentran-empleo', 'ocupados-que-pierden-empleo'] },
      { title: 'Jornada', ids: ['tiempo-parcial-pct', 'parcial-involuntario-pct', 'horas-efectivas-mes'] },
      { title: 'Trabajo', ids: ['ocupados', 'afiliados-ss', 'afiliados-ss-ultimo-dia', 'afiliados-mujeres', 'afiliados-extranjeros', 'afiliados-empleados-hogar', 'afiliados-agrario', 'afiliados-agrario-inactivos', 'tasa-empleo', 'empleados-publicos', 'personal-administraciones', 'personal-administraciones-por-mil', 'temporalidad', 'temporalidad-sector-privado', 'temporalidad-sector-publico', 'afiliados-temporales-pct', 'afiliados-temporales', 'subempleo', 'teletrabajo-pct', 'teletrabajo-habitual-pct', 'ninis', 'vacantes', 'horas-semanales-trabajo', 'vida-laboral-duracion', 'sobrecualificacion'] },
      { title: 'Ocupados por actividad (EPA)', ids: ['ocupados-epa-industrias-extractivas', 'ocupados-epa-industria-manufacturera', 'ocupados-epa-energia', 'ocupados-epa-agua-residuos', 'ocupados-epa-comercio', 'ocupados-epa-transporte', 'ocupados-epa-hosteleria', 'ocupados-epa-informacion-comunicaciones', 'ocupados-epa-financieras', 'ocupados-epa-inmobiliarias', 'ocupados-epa-profesionales', 'ocupados-epa-administrativas', 'ocupados-epa-administracion-publica', 'ocupados-epa-educacion', 'ocupados-epa-sanidad-servicios-sociales', 'ocupados-epa-actividades-artisticas', 'ocupados-epa-otros-servicios', 'ocupados-epa-hogares'] },
      { title: 'Ocupados por ocupación', ids: ['ocupados-ocupacion-directores', 'ocupados-ocupacion-profesionales-cientificos', 'ocupados-ocupacion-tecnicos-apoyo', 'ocupados-ocupacion-empleados-oficina', 'ocupados-ocupacion-servicios-vendedores', 'ocupados-ocupacion-agricolas-cualificados', 'ocupados-ocupacion-artesanos-cualificados', 'ocupados-ocupacion-operadores-maquinaria', 'ocupados-ocupacion-elementales', 'ocupados-ocupacion-militares', 'ocupados-ocupacion-profesionales-salud', 'ocupados-ocupacion-profesores', 'ocupados-ocupacion-profesionales-tic', 'ocupados-ocupacion-tecnicos-tic', 'ocupados-ocupacion-cuidados-personas', 'ocupados-ocupacion-conductores', 'ocupados-ocupacion-empleados-domesticos'] },
      { title: 'Ocupados por situación profesional', ids: ['ocupados-cuenta-propia', 'ocupados-empleadores', 'ocupados-autonomos-sin-asalariados', 'ocupados-cooperativistas', 'ocupados-ayuda-familiar', 'ocupados-asalariados', 'ocupados-asalariados-privado'] },
      { title: 'Empleo por ramas de actividad', ids: ['empleo-contabilidad-nacional', 'empleo-contabilidad-tiempo-completo', 'empleo-contabilidad-agricultura', 'empleo-contabilidad-industria', 'empleo-contabilidad-industria-manufacturera', 'empleo-contabilidad-construccion', 'empleo-contabilidad-servicios', 'empleo-contabilidad-comercio-transporte-hosteleria', 'empleo-contabilidad-informacion-comunicaciones', 'empleo-contabilidad-financieras', 'empleo-contabilidad-inmobiliarias', 'empleo-contabilidad-profesionales', 'empleo-contabilidad-administracion-publica', 'empleo-contabilidad-actividades-artisticas'] },
      { title: 'Horas trabajadas por ramas', ids: ['horas-contabilidad-nacional', 'horas-contabilidad-agricultura', 'horas-contabilidad-industria', 'horas-contabilidad-industria-manufacturera', 'horas-contabilidad-construccion', 'horas-contabilidad-servicios', 'horas-contabilidad-comercio-transporte-hosteleria', 'horas-contabilidad-informacion-comunicaciones', 'horas-contabilidad-financieras', 'horas-contabilidad-inmobiliarias', 'horas-contabilidad-profesionales', 'horas-contabilidad-administracion-publica', 'horas-contabilidad-actividades-artisticas'] },
      { title: 'Asalariados por ramas', ids: ['asalariados-contabilidad-nacional', 'asalariados-contabilidad-agricultura', 'asalariados-contabilidad-industria', 'asalariados-contabilidad-industria-manufacturera', 'asalariados-contabilidad-construccion', 'asalariados-contabilidad-servicios', 'asalariados-contabilidad-comercio-transporte-hosteleria', 'asalariados-contabilidad-informacion-comunicaciones', 'asalariados-contabilidad-financieras', 'asalariados-contabilidad-inmobiliarias', 'asalariados-contabilidad-profesionales', 'asalariados-contabilidad-administracion-publica', 'asalariados-contabilidad-actividades-artisticas'] },
      { title: 'Afiliación por sector, contrato y edad', ids: ['afiliados-agricultura', 'afiliados-industria', 'afiliados-construccion', 'afiliados-servicios', 'afiliados-asalariados', 'afiliados-ss-desestacionalizado', 'afiliados-empleo-publico', 'afiliados-empleo-publico-estatal', 'afiliados-empleo-publico-autonomico', 'afiliados-empleo-publico-local', 'afiliados-empleo-publico-administracion', 'afiliados-empleo-publico-educacion', 'afiliados-empleo-publico-sanidad', 'afiliados-empleo-publico-servicios-sociales', 'afiliados-indefinidos', 'afiliados-fijos-discontinuos', 'afiliados-tiempo-parcial', 'afiliados-menores-30', 'afiliados-mayores-55'] },
      { title: 'Afiliados por actividad', ids: ['afiliados-industrias-extractivas', 'afiliados-industria-manufacturera', 'afiliados-energia', 'afiliados-agua-residuos', 'afiliados-comercio', 'afiliados-transporte', 'afiliados-hosteleria', 'afiliados-informacion-comunicaciones', 'afiliados-financieras', 'afiliados-inmobiliarias', 'afiliados-profesionales', 'afiliados-administrativas', 'afiliados-administracion-publica', 'afiliados-educacion', 'afiliados-sanidad-servicios-sociales', 'afiliados-actividades-artisticas', 'afiliados-otros-servicios'] },
      { title: 'Temporalidad por actividad', ids: ['afiliados-temporales-pct-agricultura', 'afiliados-temporales-pct-industria', 'afiliados-temporales-pct-construccion', 'afiliados-temporales-pct-comercio', 'afiliados-temporales-pct-transporte', 'afiliados-temporales-pct-hosteleria', 'afiliados-temporales-pct-informacion-comunicaciones', 'afiliados-temporales-pct-financieras', 'afiliados-temporales-pct-inmobiliarias', 'afiliados-temporales-pct-profesionales', 'afiliados-temporales-pct-administrativas', 'afiliados-temporales-pct-administracion-publica', 'afiliados-temporales-pct-educacion', 'afiliados-temporales-pct-sanidad-servicios-sociales', 'afiliados-temporales-pct-actividades-artisticas', 'afiliados-temporales-pct-otros-servicios'] },
      { title: 'Trabajadores extranjeros', ids: ['afiliados-extranjeros', 'afiliados-extranjeros-ue', 'afiliados-extranjeros-no-ue', 'afiliadas-extranjeras', 'autonomos-extranjeros', 'afiliados-extranjeros-hogar', 'afiliados-extranjeros-agrario', 'afiliados-nacionalidad-marruecos', 'afiliados-nacionalidad-colombia', 'afiliados-nacionalidad-rumania', 'afiliados-nacionalidad-venezuela', 'afiliados-nacionalidad-italia', 'afiliados-nacionalidad-peru', 'afiliados-nacionalidad-china', 'afiliados-nacionalidad-honduras', 'afiliados-nacionalidad-ucrania', 'afiliados-nacionalidad-ecuador'] },
      { title: 'Extranjeros por actividad', ids: ['afiliados-extranjeros-industria', 'afiliados-extranjeros-construccion', 'afiliados-extranjeros-comercio', 'afiliados-extranjeros-transporte', 'afiliados-extranjeros-hosteleria', 'afiliados-extranjeros-informacion-comunicaciones', 'afiliados-extranjeros-profesionales', 'afiliados-extranjeros-administrativas', 'afiliados-extranjeros-educacion', 'afiliados-extranjeros-sanidad-servicios-sociales', 'afiliados-extranjeros-actividades-artisticas', 'afiliados-extranjeros-otros-servicios'] },
      { title: 'Bajas de afiliación por causa', ids: ['bajas-afiliacion', 'bajas-afiliacion-dimision', 'bajas-afiliacion-despido', 'bajas-afiliacion-fin-contrato', 'bajas-afiliacion-periodo-prueba', 'bajas-afiliacion-fijos-discontinuos', 'bajas-afiliacion-jubilacion'] },
      { title: 'Contratos y despidos', ids: ['contratos-firmados', 'contratos-indefinidos', 'contratos-temporales', 'contratos-indefinidos-pct', 'demandas-despido', 'despidos-colectivos', 'erte-trabajadores', 'afiliados-erte', 'afiliados-erte-etop', 'afiliados-erte-fuerza-mayor', 'afiliados-erte-mecanismo-red', 'afiliados-erte-reduccion-jornada'] },
      { title: 'Días cotizados', ids: ['dias-cotizados-it-pct', 'dias-cotizados-erte-pct', 'dias-cotizados-otras-prestaciones-pct', 'dias-cotizados-temporales-pct', 'dias-cotizados-fijos-discontinuos-pct', 'dias-cotizados-tiempo-parcial-pct'] },
      { title: 'Contratos por modalidad y jornada', ids: ['contratos-fijos-discontinuos', 'contratos-conversiones-indefinido', 'contratos-jornada-completa', 'contratos-jornada-parcial', 'contratos-circunstancias-produccion', 'contratos-sustitucion', 'contratos-formativos'] },
      { title: 'Oficinas de empleo: altas, bajas, puestos y colocaciones', ids: ['altas-demandas-empleo', 'bajas-demandas-empleo', 'puestos-trabajo-ofrecidos', 'colocaciones'] },
      { title: 'Salarios', ids: ['salario-medio', 'salario-mediano', 'salario-percentil-10', 'salario-percentil-90', 'salario-medio-epa', 'base-cotizacion-media', 'base-cotizacion-media-hogar', 'base-cotizacion-media-autonomos', 'coste-salarial-trabajador', 'coste-laboral-trabajador', 'coste-laboral-anual', 'coste-laboral-hora', 'coste-laboral-hora-euros', 'coste-salarial-jornada-completa', 'coste-salarial-jornada-parcial', 'cotizaciones-empresa-trabajador', 'coste-despido-trabajador', 'indemnizacion-trabajador-despedido', 'coste-hora-extra', 'pago-empresa-dia-baja', 'precio-trabajo', 'salario-minimo', 'convenios-subida-salarial', 'convenios-jornada'] },
      { title: 'Coste laboral por actividad', ids: ['coste-laboral-trabajador-industria', 'coste-laboral-trabajador-construccion', 'coste-laboral-trabajador-servicios', 'coste-laboral-trabajador-industrias-extractivas', 'coste-laboral-trabajador-industria-manufacturera', 'coste-laboral-trabajador-energia', 'coste-laboral-trabajador-agua-residuos', 'coste-laboral-trabajador-comercio', 'coste-laboral-trabajador-transporte', 'coste-laboral-trabajador-hosteleria', 'coste-laboral-trabajador-informacion-comunicaciones', 'coste-laboral-trabajador-financieras', 'coste-laboral-trabajador-inmobiliarias', 'coste-laboral-trabajador-profesionales', 'coste-laboral-trabajador-administrativas', 'coste-laboral-trabajador-administracion-publica', 'coste-laboral-trabajador-educacion', 'coste-laboral-trabajador-sanidad-servicios-sociales', 'coste-laboral-trabajador-actividades-artisticas', 'coste-laboral-trabajador-otros-servicios'] },
      { title: 'Vacantes por actividad', ids: ['vacantes-industria', 'vacantes-construccion', 'vacantes-servicios', 'vacantes-industria-manufacturera', 'vacantes-agua-residuos', 'vacantes-comercio', 'vacantes-transporte', 'vacantes-hosteleria', 'vacantes-informacion-comunicaciones', 'vacantes-financieras', 'vacantes-profesionales', 'vacantes-administrativas', 'vacantes-administracion-publica', 'vacantes-educacion', 'vacantes-sanidad-servicios-sociales', 'vacantes-actividades-artisticas', 'vacantes-otros-servicios'] },
      { title: 'Coste por hora por actividad', ids: ['coste-laboral-hora-industria', 'coste-laboral-hora-construccion', 'coste-laboral-hora-servicios', 'coste-laboral-hora-industrias-extractivas', 'coste-laboral-hora-industria-manufacturera', 'coste-laboral-hora-energia', 'coste-laboral-hora-agua-residuos', 'coste-laboral-hora-comercio', 'coste-laboral-hora-transporte', 'coste-laboral-hora-hosteleria', 'coste-laboral-hora-informacion-comunicaciones', 'coste-laboral-hora-financieras', 'coste-laboral-hora-inmobiliarias', 'coste-laboral-hora-profesionales', 'coste-laboral-hora-administrativas', 'coste-laboral-hora-administracion-publica', 'coste-laboral-hora-educacion', 'coste-laboral-hora-sanidad-servicios-sociales', 'coste-laboral-hora-actividades-artisticas', 'coste-laboral-hora-otros-servicios'] },
      { title: 'Horas al mes por actividad', ids: ['horas-efectivas-mes-industria', 'horas-efectivas-mes-construccion', 'horas-efectivas-mes-servicios', 'horas-efectivas-mes-industrias-extractivas', 'horas-efectivas-mes-industria-manufacturera', 'horas-efectivas-mes-energia', 'horas-efectivas-mes-agua-residuos', 'horas-efectivas-mes-comercio', 'horas-efectivas-mes-transporte', 'horas-efectivas-mes-hosteleria', 'horas-efectivas-mes-informacion-comunicaciones', 'horas-efectivas-mes-financieras', 'horas-efectivas-mes-inmobiliarias', 'horas-efectivas-mes-profesionales', 'horas-efectivas-mes-administrativas', 'horas-efectivas-mes-administracion-publica', 'horas-efectivas-mes-educacion', 'horas-efectivas-mes-sanidad-servicios-sociales', 'horas-efectivas-mes-actividades-artisticas', 'horas-efectivas-mes-otros-servicios'] },
      { title: 'Bases de cotización por contrato, grupo y actividad', ids: ['base-cotizacion-media-indefinidos-completo', 'base-cotizacion-media-indefinidos-parcial', 'base-cotizacion-media-temporales-completo', 'base-cotizacion-media-temporales-parcial', 'base-cotizacion-media-ingenieros-licenciados', 'base-cotizacion-media-ingenieros-tecnicos', 'base-cotizacion-media-jefes-administrativos-taller', 'base-cotizacion-media-administrativos-auxiliares', 'base-cotizacion-media-oficiales-peones', 'base-cotizacion-media-agricultura', 'base-cotizacion-media-industrias-extractivas', 'base-cotizacion-media-industria-manufacturera', 'base-cotizacion-media-energia', 'base-cotizacion-media-agua-residuos', 'base-cotizacion-media-construccion', 'base-cotizacion-media-comercio', 'base-cotizacion-media-transporte', 'base-cotizacion-media-hosteleria', 'base-cotizacion-media-financieras', 'base-cotizacion-media-inmobiliarias', 'base-cotizacion-media-profesionales', 'base-cotizacion-media-administrativas', 'base-cotizacion-media-administracion-publica', 'base-cotizacion-media-educacion', 'base-cotizacion-media-sanidad-servicios-sociales', 'base-cotizacion-media-actividades-artisticas', 'base-cotizacion-media-extranjeros', 'base-cotizacion-media-autonomos-extranjeros'] },
      { title: 'Cultura, deporte y economía social', ids: ['empleo-cultural-pct', 'empleo-deporte-pct', 'economia-social-empleo-pct'] },
      { title: 'Personas con discapacidad', ids: ['discapacidad-tasa-actividad', 'discapacidad-tasa-empleo', 'discapacidad-tasa-paro', 'sin-discapacidad-tasa-paro', 'discapacidad-salario-medio', 'discapacidad-salario-ratio'] },
      { title: 'Huelgas', ids: ['huelgas-jornadas', 'huelgas-participantes', 'huelgas-numero'] },
      { title: 'Bajas por enfermedad o accidente', ids: ['bajas-incidencia', 'bajas-prevalencia', 'bajas-duracion'] },
      { title: 'Fondo de Garantía Salarial', ids: ['fogasa-importe', 'fogasa-salarios', 'fogasa-indemnizaciones', 'fogasa-trabajadores', 'fogasa-expedientes'] },
      { title: 'Accidentes de trabajo', ids: ['accidentes-trabajo-mortales', 'accidentes-trabajo-mortales-incidencia', 'accidentes-trabajo-incidencia'] },
      { title: 'Quién cobra el paro', ids: ['prestaciones-desempleo', 'prestaciones-desempleo-contributiva', 'prestaciones-desempleo-cobertura'] },
    ],
    bars: [
      {
        title: 'El paro, según quién',
        note: 'Tasa de paro por sexo y por edad, frente a la del conjunto.',
        ids: ['tasa-paro-hombres', 'tasa-paro-mujeres', 'tasa-paro-juvenil', 'tasa-paro-25-54', 'tasa-paro-mayores-55'],
        names: { 'tasa-paro-hombres': 'Hombres', 'tasa-paro-mujeres': 'Mujeres', 'tasa-paro-juvenil': 'Menores de 25 años', 'tasa-paro-25-54': 'De 25 a 54 años', 'tasa-paro-mayores-55': 'Mayores de 55 años' },
        ref: 'tasa-paro', refName: 'Total',
      },
      {
        title: 'En qué trabaja la gente',
        note: 'Personas con empleo en cada sector y su peso en el total.',
        ids: ['ocupados-servicios', 'ocupados-industria', 'ocupados-construccion', 'ocupados-agricultura'],
        names: { 'ocupados-servicios': 'Servicios', 'ocupados-industria': 'Industria', 'ocupados-construccion': 'Construcción', 'ocupados-agricultura': 'Agricultura' },
        shareOf: 'ocupados',
      },
    ],
  },
  economia: {
    main: 'pib-variacion-anual',
    headline: (c) => [c.v >= 0 ? 'La economía crece un ' : 'La economía cae un ', `${n(Math.abs(c.v), 1)} %`, ' en un año'],
    charts: [{ a: 'pib-per-capita' }, { a: 'produccion-industrial' }, { a: 'productividad-hora' }, { a: 'saldo-exterior' }],
    groups: [
      { title: 'Crecimiento', ids: ['pib-variacion-anual', 'pib-euros', 'pib-per-capita', 'produccion-industrial', 'economia-social-vab-pct'] },
      { title: 'En qué invierte el país', ids: ['inversion-total-euros', 'inversion-vivienda', 'inversion-otras-construcciones', 'inversion-material-transporte', 'inversion-equipos-tic', 'inversion-otra-maquinaria', 'inversion-propiedad-intelectual', 'inversion-investigacion-desarrollo', 'inversion-software', 'stock-capital-neto', 'stock-capital-viviendas', 'consumo-capital-fijo'] },
      { title: 'La renta y el ahorro del país', ids: ['renta-nacional-variacion', 'renta-disponible-nacional-variacion', 'ahorro-nacional-variacion', 'capacidad-financiacion-espana'] },
      { title: 'El PIB por el lado del gasto', ids: ['pib-demanda-nacional', 'pib-consumo-final', 'pib-consumo-hogares-duraderos', 'pib-consumo-hogares-semiduraderos', 'pib-consumo-hogares-no-duraderos', 'pib-consumo-hogares-servicios', 'pib-consumo-isflsh', 'pib-consumo-publico-individual', 'pib-consumo-publico-colectivo', 'pib-consumo-individual-efectivo', 'pib-formacion-capital', 'pib-inversion-construccion', 'pib-inversion-vivienda', 'pib-inversion-otras-construcciones', 'pib-inversion-maquinaria', 'pib-inversion-material-transporte', 'pib-inversion-otra-maquinaria', 'pib-inversion-recursos-biologicos', 'pib-inversion-propiedad-intelectual', 'pib-exportaciones-bienes', 'pib-exportaciones-servicios', 'pib-gasto-no-residentes', 'pib-importaciones-bienes', 'pib-importaciones-servicios', 'pib-gasto-residentes-fuera'] },
      { title: 'Las rentas que genera el PIB', ids: ['remuneracion-contabilidad-nacional', 'sueldos-contabilidad-nacional', 'cotizaciones-contabilidad-nacional', 'excedente-contabilidad-nacional', 'impuestos-contabilidad-nacional'] },
      { title: 'Remuneración de los asalariados por ramas', ids: ['remuneracion-contabilidad-agricultura', 'remuneracion-contabilidad-industria', 'remuneracion-contabilidad-industria-manufacturera', 'remuneracion-contabilidad-construccion', 'remuneracion-contabilidad-servicios', 'remuneracion-contabilidad-comercio-transporte-hosteleria', 'remuneracion-contabilidad-informacion-comunicaciones', 'remuneracion-contabilidad-financieras', 'remuneracion-contabilidad-inmobiliarias', 'remuneracion-contabilidad-profesionales', 'remuneracion-contabilidad-administracion-publica', 'remuneracion-contabilidad-actividades-artisticas'] },
      { title: 'Productividad y coste laboral cada trimestre', ids: ['productividad-contabilidad-puesto', 'productividad-contabilidad-hora', 'remuneracion-contabilidad-por-asalariado', 'coste-laboral-unitario'] },
      { title: 'El PIB por ramas de actividad', ids: ['vab-agricultura', 'vab-industria', 'vab-industria-manufacturera', 'vab-construccion', 'vab-servicios', 'vab-comercio-transporte-hosteleria', 'vab-informacion-comunicaciones', 'vab-financieras', 'vab-inmobiliarias', 'vab-profesionales', 'vab-administracion-publica', 'vab-actividades-artisticas'] },
      { title: 'Las cuentas de cada comunidad', ids: ['pib-territorios', 'pib-crecimiento-territorios', 'renta-disponible-hogares-habitante', 'inversion-territorios', 'remuneracion-asalariados-territorios', 'ocupados-contabilidad-regional', 'horas-trabajadas-territorios'] },
      { title: 'Peso de cada rama en el PIB', ids: ['peso-pib-agricultura', 'peso-pib-industria', 'peso-pib-industria-manufacturera', 'peso-pib-construccion', 'peso-pib-comercio-transporte-hosteleria', 'peso-pib-informacion-comunicaciones', 'peso-pib-financieras', 'peso-pib-inmobiliarias', 'peso-pib-profesionales', 'peso-pib-administracion-publica', 'peso-pib-actividades-artisticas'] },
      { title: 'Industria y construcción, mes a mes', ids: ['cifra-negocios-industria', 'produccion-construccion', 'consumo-cemento', 'confianza-empresarial'] },
      { title: 'La confianza de los empresarios', ids: ['confianza-empresarial-industria', 'confianza-empresarial-construccion', 'confianza-empresarial-comercio', 'confianza-empresarial-transporte-hosteleria', 'confianza-empresarial-resto-servicios', 'confianza-empresarial-micro', 'confianza-empresarial-pequenas', 'confianza-empresarial-medianas', 'confianza-empresarial-grandes', 'confianza-empresarial-muy-grandes', 'confianza-empresarial-trimestre-pasado', 'confianza-empresarial-expectativas'] },
      { title: 'Lo que esperan los empresarios: empleo y precios', ids: ['expectativas-empleo-empresas', 'expectativas-empleo-empresas-industria', 'expectativas-empleo-empresas-construccion', 'expectativas-empleo-empresas-comercio', 'expectativas-empleo-empresas-transporte-hosteleria', 'expectativas-empleo-empresas-resto-servicios', 'expectativas-precios-empresas', 'expectativas-precios-empresas-industria', 'expectativas-precios-empresas-construccion', 'expectativas-precios-empresas-comercio', 'expectativas-precios-empresas-transporte-hosteleria', 'expectativas-precios-empresas-resto-servicios'] },
      { title: 'La industria por tipo de bien', ids: ['produccion-industrial-consumo', 'produccion-industrial-consumo-duradero', 'produccion-industrial-consumo-no-duradero', 'produccion-industrial-equipo', 'produccion-industrial-intermedios', 'produccion-industrial-energia', 'produccion-industrial-manufacturera', 'produccion-industrial-extractivas', 'produccion-industrial-electricidad-gas', 'produccion-industrial-agua-residuos', 'cifra-negocios-industria-consumo', 'cifra-negocios-industria-consumo-duradero', 'cifra-negocios-industria-consumo-no-duradero', 'cifra-negocios-industria-equipo', 'cifra-negocios-industria-intermedios', 'cifra-negocios-industria-energia', 'cifra-negocios-industria-manufacturera', 'cifra-negocios-industria-extractivas'] },
      { title: 'La producción de cada industria', ids: ['produccion-industrial-otras-extractivas', 'produccion-industrial-alimentacion', 'produccion-industrial-bebidas', 'produccion-industrial-textil', 'produccion-industrial-confeccion', 'produccion-industrial-cuero-calzado', 'produccion-industrial-madera', 'produccion-industrial-papel', 'produccion-industrial-artes-graficas', 'produccion-industrial-refino', 'produccion-industrial-quimica', 'produccion-industrial-farmaceutica', 'produccion-industrial-caucho-plasticos', 'produccion-industrial-minerales-no-metalicos', 'produccion-industrial-metalurgia', 'produccion-industrial-productos-metalicos', 'produccion-industrial-informatica-electronica', 'produccion-industrial-material-electrico', 'produccion-industrial-maquinaria', 'produccion-industrial-vehiculos', 'produccion-industrial-otro-transporte', 'produccion-industrial-muebles', 'produccion-industrial-otras-manufactureras', 'produccion-industrial-reparacion-maquinaria', 'produccion-industrial-agua', 'produccion-industrial-territorios'] },
      { title: 'Las ventas de cada industria', ids: ['cifra-negocios-industria-otras-extractivas', 'cifra-negocios-industria-alimentacion', 'cifra-negocios-industria-bebidas', 'cifra-negocios-industria-tabaco', 'cifra-negocios-industria-textil', 'cifra-negocios-industria-confeccion', 'cifra-negocios-industria-cuero-calzado', 'cifra-negocios-industria-madera', 'cifra-negocios-industria-papel', 'cifra-negocios-industria-artes-graficas', 'cifra-negocios-industria-refino', 'cifra-negocios-industria-quimica', 'cifra-negocios-industria-farmaceutica', 'cifra-negocios-industria-caucho-plasticos', 'cifra-negocios-industria-minerales-no-metalicos', 'cifra-negocios-industria-metalurgia', 'cifra-negocios-industria-productos-metalicos', 'cifra-negocios-industria-informatica-electronica', 'cifra-negocios-industria-material-electrico', 'cifra-negocios-industria-maquinaria', 'cifra-negocios-industria-vehiculos', 'cifra-negocios-industria-otro-transporte', 'cifra-negocios-industria-muebles', 'cifra-negocios-industria-otras-manufactureras', 'cifra-negocios-industria-reparacion-maquinaria'] },
      { title: 'Propiedad industrial', ids: ['oepm-patentes', 'oepm-modelos-utilidad', 'oepm-marcas', 'oepm-nombres-comerciales'] },
      { title: 'Productividad e innovación', ids: ['productividad-hora', 'productividad-hora-variacion', 'gasto-id-pib', 'investigadores', 'patentes-europeas', 'empresas-innovadoras-pct', 'empresas-ia-pct', 'empresas-venden-internet-pct'] },
      { title: 'Alta tecnología y biotecnología', ids: ['ocupados-alta-tecnologia', 'ocupados-alta-tecnologia-pct', 'empresas-alta-tecnologia', 'cifra-negocios-alta-tecnologia', 'exportaciones-alta-tecnologia', 'tasa-cobertura-alta-tecnologia', 'gasto-id-biotecnologia', 'personal-id-biotecnologia', 'investigadores-biotecnologia'] },
      { title: 'Digitalización de las empresas', ids: ['empresas-ia-pct', 'empresas-especialistas-tic-pct', 'empresas-web-pct', 'empresas-medios-sociales-pct', 'empresas-teletrabajo-pct', 'dias-teletrabajo-semana', 'empresas-cloud-pct', 'empresas-analitica-datos-pct', 'empresas-erp-pct', 'empresas-crm-pct', 'empresas-software-libre-pct', 'empresas-fibra-1gb-pct', 'personal-dispositivo-movil-pct', 'empresas-mujeres-especialistas-tic-pct', 'gasto-ia-empresas', 'gasto-seguridad-tic-empresas'] },
      { title: 'Digitalización de las microempresas', ids: ['microempresas-internet-pct', 'microempresas-especialistas-tic-pct', 'microempresas-web-pct', 'microempresas-medios-sociales-pct', 'microempresas-cloud-pct', 'microempresas-conexion-fija-pct', 'microempresas-banda-ancha-movil-pct', 'microempresas-ia-pct'] },
      { title: 'Comercio electrónico de las empresas', ids: ['empresas-venden-internet-pct', 'ventas-comercio-electronico-pct', 'ventas-comercio-electronico-empresas', 'empresas-compran-internet-pct'] },
      { title: 'El sector TIC', ids: ['ocupados-sector-tic', 'empresas-sector-tic', 'cifra-negocios-sector-tic', 'valor-anadido-sector-tic', 'gasto-id-sector-tic', 'personal-id-sector-tic', 'investigadores-sector-tic', 'empresas-id-sector-tic'] },
      { title: 'Salarios, producción y comercio exterior del sector TIC', ids: ['coste-salarial-hora-sector-tic', 'coste-salarial-mes-sector-tic', 'produccion-bienes-tic', 'exportaciones-bienes-tic', 'importaciones-bienes-tic', 'saldo-comercial-bienes-tic'] },
      { title: 'Con el exterior', ids: ['balanza-cuenta-corriente', 'saldo-exterior', 'inversion-extranjera-directa', 'posicion-inversion-internacional-pib', 'deuda-externa-pib', 'contenido-importado-exportaciones', 'competitividad-precios-zona-euro', 'competitividad-precios-desarrollados'] },
      { title: 'Lo que se vende y se compra fuera', ids: ['exportaciones-bienes', 'importaciones-bienes', 'saldo-comercial-bienes', 'cobertura-comercial'] },
    ],
    bars: [
      {
        title: 'Qué crece y qué no',
        note: 'Cambio en un año de cada parte de la economía, frente al del PIB.',
        ids: ['pib-consumo-hogares', 'pib-consumo-publico', 'pib-inversion', 'pib-exportaciones', 'pib-importaciones'],
        names: { 'pib-consumo-hogares': 'Consumo de los hogares', 'pib-consumo-publico': 'Consumo público', 'pib-inversion': 'Inversión', 'pib-exportaciones': 'Exportaciones', 'pib-importaciones': 'Importaciones' },
        signed: true, ref: 'pib-variacion-anual', refName: 'PIB',
      },
      {
        title: 'En qué se va el PIB',
        note: 'Peso de cada parte en el PIB. Las cuatro primeras suman más de 100 porque hay que restar las importaciones, que se producen fuera.',
        ids: ['consumo-hogares-pib', 'consumo-publico-pib', 'inversion-pib', 'exportaciones-pib', 'importaciones-pib'],
        names: { 'consumo-hogares-pib': 'Consumo de los hogares', 'consumo-publico-pib': 'Consumo público', 'inversion-pib': 'Inversión', 'exportaciones-pib': 'Exportaciones', 'importaciones-pib': 'Importaciones (restan)' },
      },
    ],
  },
  'empresas-hogares': {
    main: 'sociedades-creadas',
    headline: (c) => [`En ${c.period} se crearon `, n(c.v, 0), ` empresas${pct(c)}`],
    charts: [{ a: 'turistas-internacionales' }, { a: 'ahorro-hogares' }],
    groups: [
      { title: 'Empresas', ids: ['empresas-activas', 'sociedades-creadas', 'sociedades-disueltas', 'autonomos', 'empresas-inscritas-ss', 'altas-empresas-empleadoras', 'bajas-empresas-empleadoras', 'natalidad-empresarial', 'mortalidad-empresarial', 'empresas-activas-demografia', 'nacimientos-empresas', 'muertes-empresas', 'supervivencia-empresas-1-ano', 'supervivencia-empresas-3-anos', 'supervivencia-empresas-5-anos', 'cifra-negocios-empresas', 'facturacion-industria', 'facturacion-comercio', 'facturacion-servicios', 'rendimiento-medio-autonomos', 'margen-empresas', 'rentabilidad-empresas', 'inversion-empresas'] },
      { title: 'Empresas por actividad', ids: ['cuentas-cotizacion-agricultura', 'cuentas-cotizacion-industria', 'cuentas-cotizacion-construccion', 'cuentas-cotizacion-comercio', 'cuentas-cotizacion-transporte', 'cuentas-cotizacion-hosteleria', 'cuentas-cotizacion-informacion-comunicaciones', 'cuentas-cotizacion-financieras', 'cuentas-cotizacion-inmobiliarias', 'cuentas-cotizacion-profesionales', 'cuentas-cotizacion-administrativas', 'cuentas-cotizacion-administracion-publica', 'cuentas-cotizacion-educacion', 'cuentas-cotizacion-sanidad-servicios-sociales', 'cuentas-cotizacion-actividades-artisticas', 'cuentas-cotizacion-otros-servicios', 'cuentas-cotizacion-hogares'] },
      { title: 'El capital de las sociedades', ids: ['capital-sociedades-creadas', 'sociedades-amplian-capital', 'capital-ampliaciones', 'sociedades-reducen-capital', 'capital-reducciones'] },
      { title: 'Empresas creadas menos disueltas, por actividad', ids: ['saldo-sociedades-agricultura', 'saldo-sociedades-industria-energia', 'saldo-sociedades-construccion', 'saldo-sociedades-comercio', 'saldo-sociedades-transporte', 'saldo-sociedades-hosteleria', 'saldo-sociedades-informacion-comunicaciones', 'saldo-sociedades-inmobiliarias-financieras', 'saldo-sociedades-profesionales', 'saldo-sociedades-administrativas', 'saldo-sociedades-resto-servicios'] },
      { title: 'Confianza', ids: ['confianza-consumidor', 'sentimiento-economico'] },
      { title: 'Quiebras y deudas sin pagar', ids: ['quiebras-empresas', 'concursos-acreedores', 'concursos-empresas', 'concursos-personas', 'monitorios'] },
      { title: 'Las cuentas de las empresas', ids: ['margen-empresas', 'inversion-empresas', 'valor-anadido-empresas-variacion', 'excedente-empresas-variacion'] },
      { title: 'Hogares y consumo', ids: ['ahorro-hogares', 'deuda-hogares', 'renta-disponible-hogares-variacion', 'ahorro-bruto-hogares-variacion', 'gasto-medio-hogar', 'gasto-medio-persona', 'comercio-minorista', 'cifra-negocios-servicios', 'produccion-servicios', 'existencias-comercio'] },
      { title: 'Las ventas de las tiendas', ids: ['ventas-comercio-alimentacion', 'ventas-comercio-no-alimentacion', 'ventas-comercio-equipo-personal', 'ventas-comercio-equipo-hogar', 'ventas-comercio-salud', 'ventas-comercio-estaciones-servicio', 'ventas-comercio-internet', 'ventas-comercio-grandes-superficies', 'ventas-comercio-grandes-cadenas', 'ventas-comercio-pequenas-cadenas', 'ventas-comercio-unilocalizadas', 'empleo-comercio-minorista'] },
      { title: 'Las ventas de los servicios', ids: ['ventas-servicios-comercio', 'ventas-servicios-vehiculos', 'ventas-servicios-comercio-mayor', 'ventas-servicios-transporte', 'ventas-servicios-transporte-terrestre', 'ventas-servicios-transporte-aereo', 'ventas-servicios-hosteleria', 'ventas-servicios-alojamiento', 'ventas-servicios-restauracion', 'ventas-servicios-informacion-comunicaciones', 'ventas-servicios-telecomunicaciones', 'ventas-servicios-informatica', 'ventas-servicios-profesionales', 'ventas-servicios-administrativas'] },
      { title: 'Coches y vehículos', ids: ['matriculaciones-turismos', 'turismos-matriculados-mes', 'matriculaciones-electrificados', 'turismos-por-mil-habitantes', 'parque-etiqueta-cero-pct', 'turismos-15-anos-pct'] },
      { title: 'Turismo', ids: ['turistas-extranjeros', 'turistas-internacionales', 'turismo-pib-pct', 'empleo-turistico', 'gasto-turistico', 'gasto-tarjeta-visitantes-extranjeros', 'gasto-turista-medio', 'gasto-turista-diario', 'estancia-media-turistas', 'pernoctaciones-turismo-rural', 'pernoctaciones-apartamentos', 'pernoctaciones-campings', 'pernoctaciones-albergues', 'pernoctaciones-plataformas', 'precios-apartamentos-turisticos', 'precios-campings', 'precios-turismo-rural'] },
      { title: 'Hoteles', ids: ['pernoctaciones-hoteleras', 'viajeros-hoteles', 'ocupacion-hotelera', 'estancia-media-hoteles', 'precio-habitacion-hotel', 'precios-hoteleros'] },
      { title: 'Los viajes de los que viven en España', ids: ['viajes-residentes', 'personas-viajeras', 'turistas-otra-provincia', 'noches-turismo-otra-provincia', 'noches-por-viaje-otra-provincia', 'turistas-al-extranjero', 'noches-turismo-extranjero', 'noches-por-viaje-extranjero'] },
      { title: 'El campo: agricultura y ganadería', ids: ['renta-agraria', 'precio-tierra', 'cabezas-porcino', 'cabezas-bovino', 'cabezas-ovino', 'cabezas-caprino'] },
      { title: 'Juego en línea', ids: ['dgoj-importe', 'dgoj-margen', 'dgoj-activas', 'dgoj-nuevas', 'dgoj-depositos', 'dgoj-retiradas', 'dgoj-marketing'] },
      { title: 'Seguro agrario', ids: ['enesa-polizas', 'enesa-superficie', 'enesa-capital', 'enesa-indemnizaciones'] },
      { title: 'Bibliotecas', ids: ['bibliotecas-censo', 'bibliotecas-visitas', 'bibliotecas-prestamos'] },
      { title: 'Cultura y deporte', ids: ['cine-espectadores', 'cine-cuota-espanola', 'cine-estrenos', 'cine-recaudacion', 'cine-media', 'libros-editados', 'museos-visitantes', 'gasto-cultura-ccaa-habitante', 'licencias-federadas', 'licencias-federadas-por-mil', 'licencias-mujeres'] },
    ],
  },
  precios: {
    tool: { href: '/inflacion/', label: 'El mapa de la inflación y la calculadora de tu propia inflación' },
    main: 'ipc-general',
    headline: (c) => [c.v >= 0 ? 'Los precios suben un ' : 'Los precios bajan un ', `${n(Math.abs(c.v), 1)} %`, ' en un año'],
    charts: [
      { a: 'ipc-general', b: 'ipc-subyacente', title: 'La inflación general y la subyacente', aLabel: 'General', bLabel: 'Subyacente', note: 'La subyacente deja fuera los alimentos frescos y la energía, que son los precios que más oscilan, y enseña la tendencia de fondo.' },
      { a: 'gasolina-95', title: 'Gasolina 95: España frente a la UE' },
    ],
    groups: [
      { title: 'La inflación', ids: ['ipc-general', 'ipc-subyacente', 'ipc-energia', 'ipc-servicios', 'precios-industriales'] },
      { title: 'Precios industriales por tipo de bien', ids: ['precios-industriales-consumo', 'precios-industriales-consumo-duradero', 'precios-industriales-consumo-no-duradero', 'precios-industriales-equipo', 'precios-industriales-intermedios', 'precios-industriales-energia', 'precios-industriales-sin-energia'] },
      { title: 'Precios de cada industria', ids: ['precios-industriales-otras-extractivas', 'precios-industriales-alimentacion', 'precios-industriales-bebidas', 'precios-industriales-tabaco', 'precios-industriales-textil', 'precios-industriales-confeccion', 'precios-industriales-cuero-calzado', 'precios-industriales-madera', 'precios-industriales-papel', 'precios-industriales-artes-graficas', 'precios-industriales-refino', 'precios-industriales-quimica', 'precios-industriales-farmaceutica', 'precios-industriales-caucho-plasticos', 'precios-industriales-minerales-no-metalicos', 'precios-industriales-metalurgia', 'precios-industriales-productos-metalicos', 'precios-industriales-informatica-electronica', 'precios-industriales-material-electrico', 'precios-industriales-maquinaria', 'precios-industriales-vehiculos', 'precios-industriales-otro-transporte', 'precios-industriales-muebles', 'precios-industriales-otras-manufactureras', 'precios-industriales-reparacion-maquinaria', 'precios-industriales-electricidad-gas', 'precios-industriales-agua'] },
      { title: 'Precios de cada servicio a empresas', ids: ['precios-servicios-transporte', 'precios-servicios-transporte-terrestre', 'precios-servicios-transporte-maritimo', 'precios-servicios-transporte-maritimo-pasajeros', 'precios-servicios-transporte-maritimo-mercancias', 'precios-servicios-transporte-aereo', 'precios-servicios-almacenamiento', 'precios-servicios-deposito', 'precios-servicios-manipulacion-mercancias', 'precios-servicios-correos', 'precios-servicios-hosteleria', 'precios-servicios-alojamiento', 'precios-servicios-restauracion', 'precios-servicios-informacion-comunicaciones', 'precios-servicios-edicion', 'precios-servicios-cine-video-musica', 'precios-servicios-radio-television', 'precios-servicios-telecomunicaciones', 'precios-servicios-telecomunicaciones-empresas', 'precios-servicios-telecomunicaciones-hogares', 'precios-servicios-informatica', 'precios-servicios-servicios-informacion', 'precios-servicios-inmobiliarias', 'precios-servicios-profesionales', 'precios-servicios-juridicas-contabilidad', 'precios-servicios-consultoria', 'precios-servicios-arquitectura-ingenieria', 'precios-servicios-publicidad', 'precios-servicios-estudios-mercado', 'precios-servicios-administrativas', 'precios-servicios-alquiler', 'precios-servicios-empleo', 'precios-servicios-agencias-viajes', 'precios-servicios-seguridad', 'precios-servicios-limpieza', 'precios-servicios-oficina'] },
      { title: 'Inflación armonizada y precios del comercio exterior', ids: ['ipca-general', 'precios-exportacion', 'precios-importacion'] },
      { title: 'El IPC por subgrupos', ids: ['ipc-subgrupo-alimentos', 'ipc-subgrupo-bebidas-no-alcoholicas', 'ipc-subgrupo-bebidas-alcoholicas', 'ipc-subgrupo-tabaco', 'ipc-subgrupo-vestido', 'ipc-subgrupo-calzado', 'ipc-subgrupo-alquiler-vivienda', 'ipc-subgrupo-mantenimiento-vivienda', 'ipc-subgrupo-agua-servicios-vivienda', 'ipc-subgrupo-electricidad-gas', 'ipc-subgrupo-muebles', 'ipc-subgrupo-textiles-hogar', 'ipc-subgrupo-electrodomesticos', 'ipc-subgrupo-menaje', 'ipc-subgrupo-herramientas', 'ipc-subgrupo-mantenimiento-hogar', 'ipc-subgrupo-medicamentos', 'ipc-subgrupo-consultas-medicas', 'ipc-subgrupo-hospitales', 'ipc-subgrupo-compra-vehiculos', 'ipc-subgrupo-uso-vehiculos', 'ipc-subgrupo-transporte-pasajeros', 'ipc-subgrupo-equipos-comunicacion', 'ipc-subgrupo-servicios-comunicacion', 'ipc-subgrupo-articulos-ocio', 'ipc-subgrupo-jardineria-mascotas', 'ipc-subgrupo-servicios-ocio', 'ipc-subgrupo-servicios-culturales', 'ipc-subgrupo-prensa-libros', 'ipc-subgrupo-paquetes-turisticos', 'ipc-subgrupo-educacion-infantil-primaria', 'ipc-subgrupo-educacion-secundaria', 'ipc-subgrupo-educacion-superior', 'ipc-subgrupo-educacion-no-reglada', 'ipc-subgrupo-restaurantes', 'ipc-subgrupo-alojamiento', 'ipc-subgrupo-seguros', 'ipc-subgrupo-servicios-financieros', 'ipc-subgrupo-cuidado-personal', 'ipc-subgrupo-efectos-personales', 'ipc-subgrupo-proteccion-social', 'ipc-subgrupo-otros-servicios'] },
      { title: 'Otros índices de precios', ids: ['precios-servicios-empresas', 'indice-garantia-competitividad'] },
      { title: 'Materiales de obra pública', ids: ['precio-material-cemento', 'precio-material-acero', 'precio-material-energia', 'precio-material-ligantes', 'precio-material-aridos-rocas', 'precio-material-ceramica', 'precio-material-madera', 'precio-material-aluminio', 'precio-material-cobre', 'precio-material-vidrio', 'precio-material-plasticos', 'precio-material-quimicos', 'precio-material-materiales-electronicos', 'precio-material-focos-luminarias', 'precio-material-explosivos'] },
      { title: 'Del campo a la mesa', ids: ['aceite-oliva-origen'] },
      { title: 'Carburantes', ids: ['gasolina-95-estaciones', 'gasoleo-a-estaciones'] },
      // El Boletín petrolero de la UE va por detrás de las gasolineras (Ministerio): solo para comparar con Europa.
      { title: 'Carburantes: para comparar con la UE', ids: ['gasolina-95', 'gasoleo-a'] },
    ],
    bars: [
      { title: 'Qué sube y qué baja', note: 'Cambio de los precios en un año en cada uno de los trece grupos de gasto del IPC, de mayor a menor.', prefix: 'ipc-grupo-', signed: true, ref: 'ipc-general', refName: 'Inflación general' },
      { title: 'La cesta de básicos', note: 'Cambio en un año del precio de catorce cosas que casi todos los hogares pagan, según el IPC.', prefix: 'cesta-', signed: true, ref: 'ipc-general', refName: 'Inflación general' },
    ],
  },
  'cuentas-publicas': {
    tool: { href: '/impuestos/', label: 'Impuestos: presión fiscal y esfuerzo fiscal, frente a la UE y la OCDE' },
    main: 'deuda-pib',
    headline: (c) => ['La deuda pública equivale al ', `${n(c.v, 1)} %`, ` del PIB${points(c, 1)}`],
    charts: [
      { a: 'gasto-publico-pib', b: 'ingresos-publicos-pib', title: 'Lo que gastan y lo que ingresan las administraciones', aLabel: 'Gasto', bLabel: 'Ingresos', note: 'En porcentaje del PIB. La distancia entre las dos líneas es el déficit o el superávit de cada año.' },
      { a: 'deficit-pib' },
    ],
    groups: [
      { title: 'Deuda y déficit', ids: ['deuda-pib', 'deuda-publica-euros', 'deuda-publica-por-habitante', 'deficit-pib', 'deficit-trimestral-pib', 'deficit-estado-mes-pib', 'deficit-estado-mes', 'deficit-comunidades-pib', 'deuda-publica-exterior', 'intereses-deuda-pib'] },
      { title: 'Lo que cuesta la deuda del Estado y quién la tiene', ids: ['deuda-estado-tipo-medio', 'deuda-estado-coste-emisiones', 'deuda-estado-vida-media', 'deuda-estado-no-residentes', 'deuda-estado-banco-espana'] },
      { title: 'Ingresos', ids: ['ingresos-publicos-pib', 'presion-fiscal', 'esfuerzo-fiscal', 'recaudacion-total', 'irpf-medio-declarante'] },
      { title: 'De dónde sale la presión fiscal', ids: ['presion-fiscal-cotizaciones', 'cotizaciones-empresas-pib', 'cotizaciones-trabajadores-pib', 'impuestos-renta-personas-pib', 'iva-pib', 'impuesto-sociedades-pib'] },
      { title: 'Gasto', ids: ['gasto-publico-pib', 'gasto-pensiones-proteccion-pib', 'gasto-pensiones-pib', 'gasto-defensa-pib', 'gasto-discapacidad-pib', 'aod-rnb-pct', 'aod-euros'] },
      { title: 'España y el presupuesto de la UE', ids: ['ue-saldo-presupuesto', 'ue-saldo-con-ngeu', 'ue-gasto-espana', 'ue-ngeu-espana', 'ue-aportacion-espana'] },
      { title: 'Fondos de cohesión 2021-2027', ids: ['fondos-cohesion-pagado-pct', 'fondos-cohesion-pagado'] },
      { title: 'Cuentas de los ayuntamientos', ids: ['sueldo-alcalde', 'ayto-gasto-habitante', 'ayto-ingresos-habitante', 'ayto-saldo-habitante', 'ayto-impuestos-habitante', 'ayto-personal-habitante', 'ayto-inversion-habitante', 'ayto-gasto-social-habitante', 'ayto-deuda-habitante'] },
      { title: 'Contratos públicos', ids: ['contratos-adjudicados-importe', 'contratos-menores-importe', 'contratos-una-oferta-pct', 'contratos-sin-publicidad-pct'] },
      { title: 'Impuestos de los ayuntamientos', ids: ['ibi-tipo-urbana', 'ivtm-turismo', 'icio-tipo'] },
      { title: 'Pensiones', ids: ['pensiones-numero', 'pensiones-jubilacion', 'pension-media', 'nomina-pensiones', 'pension-media-jubilacion', 'pension-media-mujeres', 'pension-media-hombres', 'pension-media-jubilacion-mujeres', 'pension-media-jubilacion-hombres', 'pensiones-viudedad', 'pension-media-viudedad', 'pensiones-incapacidad-permanente', 'pension-media-incapacidad-permanente', 'pensiones-orfandad', 'pension-media-orfandad', 'pensiones-no-contributivas', 'pension-no-contributiva-media', 'fondo-reserva-seguridad-social', 'fondo-reserva-dotaciones-mei'] },
    ],
    bars: [
      {
        title: 'De quién es la deuda',
        note: 'Lo que debe cada administración. Las cuatro suman más que el total porque una parte es deuda de unas administraciones con otras.',
        ids: ['deuda-estado-euros', 'deuda-comunidades-euros', 'deuda-seguridad-social-euros', 'deuda-ayuntamientos-euros'],
        names: { 'deuda-estado-euros': 'Estado y sus organismos', 'deuda-comunidades-euros': 'Comunidades autónomas', 'deuda-seguridad-social-euros': 'Seguridad Social', 'deuda-ayuntamientos-euros': 'Ayuntamientos y diputaciones' },
        second: { 'deuda-estado-euros': 'deuda-estado-pib', 'deuda-comunidades-euros': 'deuda-comunidades-pib', 'deuda-seguridad-social-euros': 'deuda-seguridad-social-pib', 'deuda-ayuntamientos-euros': 'deuda-ayuntamientos-pib' },
      },
      {
        title: 'Qué impuestos recaudan más',
        note: 'Lo que ha ingresado la Agencia Tributaria por cada impuesto en los últimos doce meses, y su peso en el total.',
        ids: ['recaudacion-irpf', 'recaudacion-iva', 'recaudacion-sociedades', 'recaudacion-especiales'],
        names: { 'recaudacion-irpf': 'IRPF', 'recaudacion-iva': 'IVA', 'recaudacion-sociedades': 'Impuesto de sociedades', 'recaudacion-especiales': 'Impuestos especiales' },
        shareOf: 'recaudacion-total', restName: 'Otros impuestos y tasas',
      },
    ],
    rank: { id: 'deuda-comunidades-pib', title: 'La deuda de cada comunidad autónoma', lead: 'En porcentaje del PIB de cada comunidad.' },
  },
  mercados: {
    tool: { href: '/calculadoras/#hipoteca', label: 'Calcula la cuota de una hipoteca con el euríbor de hoy' },
    main: 'euribor-12m',
    headline: (c) => ['El euríbor está en el ', `${n(c.v, 3)} %`, points(c, 2, 'por encima', 'por debajo', 'de hace un año')],
    charts: [{ a: 'ibex-35' }, { a: 'prima-riesgo' }],
    groups: [
      { title: 'Tipos de interés', ids: ['euribor-12m', 'euribor-12m-diario', 'tipo-bce'] },
      { title: 'Lo que cobran y pagan los bancos', ids: ['tipo-hipotecas-nuevas', 'tipo-credito-consumo', 'tipo-credito-empresas', 'tipo-depositos-plazo', 'morosidad-credito'] },
      { title: 'Crédito y depósitos de hogares y empresas', ids: ['credito-hogares-saldo', 'credito-empresas-saldo', 'depositos-hogares-saldo', 'depositos-empresas-saldo'] },
      { title: 'Los bancos en cada territorio', ids: ['credito-hogares-empresas', 'depositos-hogares-empresas', 'oficinas-bancarias'] },
      { title: 'Reclamaciones de los clientes', ids: ['reclamaciones-bancos-10mil', 'reclamaciones-bancos'] },
      { title: 'Deuda del Estado', ids: ['prima-riesgo', 'bono-10-anos', 'bono-10-anos-diario', 'letras-12-meses'] },
      { title: 'Banco de España y emisiones de deuda', ids: ['banco-espana-balance', 'renta-fija-saldo-vivo'] },
      { title: 'Bolsa, divisa, petróleo y oro', ids: ['ibex-35', 'capitalizacion-bolsa', 'euro-dolar', 'brent', 'oro'] },
    ],
  },
  demografia: {
    main: 'poblacion',
    headline: (c) => ['En España viven ', `${n(c.v / 1e6, 1)} millones`, ` de personas${c.prev === null ? '' : `, ${n(Math.abs(c.v - c.prev), 0)} ${c.v >= c.prev ? 'más' : 'menos'} que hace un año`}`],
    charts: [
      { a: 'nacimientos', b: 'defunciones', title: 'Nacimientos y defunciones', aLabel: 'Nacimientos', bLabel: 'Defunciones', note: 'Cuando mueren más personas de las que nacen, la población solo crece si llega gente de fuera.' },
      { a: 'saldo-migratorio' },
      { a: 'esperanza-vida' },
      { a: 'fecundidad' },
    ],
    groups: [
      { title: 'Cuántos somos', ids: ['poblacion', 'poblacion-nacionalidad-espanola', 'poblacion-nacionalidad-extranjera', 'poblacion-nacida-extranjero', 'poblacion-extranjera-pct', 'nacidos-extranjero'] },
      { title: 'Quién llega y quién se va', ids: ['saldo-migratorio', 'migracion-exterior', 'espanoles-extranjero'] },
      { title: 'Llegadas irregulares', ids: ['llegadas-irregulares', 'llegadas-irregulares-canarias'] },
      { title: 'Asilo', ids: ['solicitudes-asilo', 'solicitudes-asilo-100mil', 'asilo-reconocimiento-pct'] },
      { title: 'Hogares', ids: ['hogares', 'tamano-hogar', 'hogares-unipersonales-pct', 'personas-viven-solas', 'familias-numerosas'] },
      { title: 'Nacer y morir', ids: ['nacimientos', 'defunciones', 'natalidad', 'fecundidad', 'edad-media-maternidad', 'edad-primer-hijo', 'nacidos-madre-no-casada-pct', 'ive-tasa', 'partos', 'muertes-fetales-tardias', 'esperanza-vida', 'esperanza-vida-hombres', 'esperanza-vida-mujeres'] },
      { title: 'Vida y muerte por habitante', ids: ['tasa-mortalidad', 'mortalidad-infantil', 'saldo-vegetativo', 'esperanza-vida-65'] },
      { title: 'Edad de la población', ids: ['tasa-dependencia', 'edad-media', 'indice-envejecimiento', 'poblacion-65-mas', 'mayores-65-pct', 'menores-16-pct'] },
      { title: 'Nacionalidad', ids: ['nacidos-madre-extranjera-pct', 'nacionalidades-concedidas', 'inmigraciones-exterior', 'emigrantes-espanoles'] },
      { title: 'De qué se muere', ids: ['muertes-cancer', 'muertes-circulatorio', 'muertes-respiratorio', 'muertes-suicidio'] },
      { title: 'Exceso de mortalidad, calor y frío', ids: ['exceso-mortalidad', 'muertes-calor', 'muertes-frio'] },
      { title: 'Bodas y divorcios', ids: ['nupcialidad', 'edad-primer-matrimonio', 'divorcios-tasa', 'matrimonios', 'divorcios', 'separaciones'] },
    ],
  },
  desigualdad: {
    main: 'riesgo-pobreza',
    headline: (c) => ['El ', `${n(c.v, 1)} %`, ' de la población está en riesgo de pobreza o exclusión'],
    charts: [
      { a: 'gini' },
      { a: 'llegar-fin-de-mes' },
      { a: 'riqueza-10-mas-rico', b: 'riqueza-50-mas-pobre', title: 'La riqueza del 10 % más rico y la de la mitad más pobre', aLabel: '10 % más rico', bLabel: 'Mitad más pobre', note: 'Parte de toda la riqueza de los hogares (casas, ahorros e inversiones, menos deudas) que tiene cada grupo.' },
    ],
    groups: [
      { title: 'Pobreza', ids: ['riesgo-pobreza', 'riesgo-pobreza-monetaria', 'carencia-material-severa', 'baja-intensidad-trabajo', 'pobreza-infantil', 'pobreza-mayores', 'trabajadores-pobres', 'llegar-fin-de-mes', 'personas-sin-hogar-alojadas', 'pobreza-exclusion-discapacidad'] },
      { title: 'Lo que no se pueden permitir', ids: ['gastos-imprevistos-no-puede', 'vacaciones-no-puede', 'temperatura-vivienda-no-puede', 'comida-proteinas-no-puede'] },
      { title: 'Ingreso mínimo vital', ids: ['imv-hogares', 'imv-beneficiarios', 'imv-cuantia-hogar'] },
      { title: 'Reparto de la renta', ids: ['gini', 'renta-s80-s20', 'brecha-salarial', 'base-cotizacion-media-mujeres', 'base-cotizacion-media-hombres', 'brecha-empleo-genero'] },
      { title: 'Reparto de la riqueza', ids: ['riqueza-10-mas-rico', 'riqueza-50-mas-pobre', 'gini-riqueza', 'riqueza-mediana-hogar'] },
      { title: 'Ahorros de los hogares', ids: ['riqueza-financiera-hogares', 'riqueza-financiera-neta-hogares', 'riqueza-neta-hogares', 'riqueza-inmobiliaria-hogares', 'fondos-inversion-patrimonio', 'fondos-inversion-suscripciones-netas', 'fondos-pensiones-activos', 'seguros-activos'] },
      { title: 'Bienestar', ids: ['satisfaccion-vida', 'confianza-en-los-demas'] },
    ],
  },
  'servicios-publicos': {
    main: 'espera-quirurgica-dias',
    headline: (c) => ['Para operarse en la sanidad pública se esperan ', `${n(c.v, 0)} días`, ' de media'],
    charts: [{ a: 'abandono-escolar' }, { a: 'justicia-asuntos-pendientes' }, { a: 'criminalidad-tasa' }, { a: 'muertes-trafico' }],
    groups: [
      { title: 'Sanidad', ids: ['gasto-sanidad-pib', 'espera-quirurgica-dias', 'espera-quirurgica-pacientes', 'espera-consultas-dias', 'espera-consultas-tasa', 'necesidades-medicas-no-atendidas', 'necesidades-medicas-lista-espera', 'medicos', 'medicos-colegiados-100mil', 'medicos-colegiados', 'enfermeras', 'enfermeras-colegiadas-100mil', 'enfermeras-colegiadas', 'plazas-mir', 'plazas-eir', 'camas-hospital', 'altas-hospitalarias', 'altas-hospitalarias-100mil', 'estancia-media-hospital', 'salud-percibida-buena', 'anos-vida-saludable', 'mortalidad-evitable', 'mortalidad-tratable'] },
      { title: 'Salud y hábitos', ids: ['obesidad-adultos', 'fumadores-diarios', 'sedentarismo-ocio', 'depresion'] },
      { title: 'Alcohol, tabaco y drogas', ids: ['estudiantes-alcohol', 'estudiantes-borracheras', 'estudiantes-tabaco', 'estudiantes-cannabis', 'cannabis-adultos', 'cocaina-adultos', 'hipnosedantes-adultos'] },
      { title: 'Gripe, COVID-19 y virus respiratorios, cada semana', ids: ['ira-atencion-primaria', 'gripe-atencion-primaria', 'covid-atencion-primaria', 'irag-hospital'] },
      { title: 'VIH e infecciones de transmisión sexual', ids: ['vih-diagnosticos', 'its-gonorrea', 'its-sifilis'] },
      { title: 'Donación y trasplante de órganos', ids: ['donantes-organos-pmp', 'donantes-organos', 'trasplantes-organos'] },
      { title: 'Eutanasia', ids: ['eutanasias', 'eutanasias-pct-defunciones'] },
      { title: 'Suministro de medicamentos', ids: ['aemps-suministro', 'aemps-impacto-mayor'] },
      { title: 'Gasto sanitario y recetas', ids: ['gasto-sanitario-ccaa-habitante', 'gasto-sanitario-ccaa-pib', 'recetas-gasto-habitante', 'recetas-gasto', 'recetas-envases', 'recetas-gasto-envase'] },
      { title: 'Dependencia', ids: ['dependencia-lista-espera', 'dependencia-lista-espera-pct', 'dependencia-dias-espera', 'dependencia-con-derecho', 'dependencia-con-prestacion', 'dependencia-teleasistencia', 'dependencia-ayuda-domicilio', 'dependencia-residencial', 'dependencia-cuidados-familiares', 'cuidadores-no-profesionales', 'cuidadoras-no-profesionales-mujeres-pct'] },
      { title: 'Servicios sociales de los ayuntamientos', ids: ['servicios-sociales-cobertura-poblacion', 'servicios-sociales-gasto', 'servicios-sociales-gasto-prestaciones-pct', 'servicios-sociales-personal', 'servicios-sociales-centros'] },
      { title: 'Residencias', ids: ['residencias-mayores-pct', 'residencias-plazas', 'residencias-centros', 'residencias-ocupacion', 'residencias-publicas-pct'] },
      { title: 'Educación', ids: ['gasto-educacion-pib', 'gasto-educacion-habitante', 'becas-gasto', 'alumnos-no-universitarios', 'alumnos-centros-publicos-pct', 'alumnos-fp', 'centros-educativos', 'centros-educativos-publicos', 'escolarizacion-0-2', 'idoneidad-15', 'graduacion-eso', 'graduacion-bachillerato', 'graduacion-fp-medio', 'graduacion-fp-superior', 'universitarios-matriculados', 'universidad-precio-credito', 'egresados-afiliados', 'abandono-escolar', 'estudios-superiores-25-34', 'formacion-adultos', 'poblacion-estudios-superiores', 'pisa-matematicas', 'pisa-lectura', 'pisa-ciencias'] },
      { title: 'Gasto por alumno', ids: ['gasto-por-alumno', 'gasto-por-universitario'] },
      { title: 'Profesorado', ids: ['profesores-no-universitarios', 'profesoras-pct'] },
      { title: 'Alumnos por profesor', ids: ['alumnos-por-profesor', 'alumnos-por-profesor-publica', 'alumnos-por-profesor-privada', 'alumnos-por-profesor-primaria', 'alumnos-por-profesor-eso'] },
      { title: 'Justicia', ids: ['justicia-asuntos-pendientes', 'justicia-asuntos-ingresados', 'justicia-asuntos-resueltos', 'justicia-pendencia', 'justicia-congestion', 'justicia-resolucion', 'justicia-litigiosidad', 'condenados-tasa', 'menores-condenados', 'presos', 'presos-100mil'] },
      { title: 'Corrupción en los tribunales', ids: ['corrupcion-acusados', 'corrupcion-sentencias', 'corrupcion-condenas-pct'] },
      { title: 'Cuánto tarda la justicia', ids: ['justicia-duracion-civil', 'justicia-duracion-instruccion', 'justicia-duracion-penal', 'justicia-duracion-contencioso', 'justicia-duracion-social', 'justicia-duracion-despidos'] },
      { title: 'Seguridad', ids: ['criminalidad-tasa', 'criminalidad-infracciones', 'criminalidad-homicidios', 'delitos-odio', 'delitos-odio-tasa', 'muertes-trafico', 'fallecidos-trafico', 'siniestros-trafico-victimas', 'heridos-hospitalizados-trafico', 'fallecidos-accidentes-tren'] },
      { title: 'Reclamaciones de telecomunicaciones', ids: ['oaut-recibidas', 'oaut-resueltas'] },
      { title: 'Seguridad alimentaria', ids: ['aesan-expedientes', 'aesan-alertas', 'aesan-rechazos'] },
      { title: 'Ciberseguridad', ids: ['incibe-incidentes', 'incibe-fraude', 'incibe-phishing', 'incibe-ransomware', 'incibe-sistemas-vulnerables', 'incibe-consultas-017', 'aepd-notificaciones'] },
      // Eurostat va años por detrás de Interior: solo para comparar con la UE.
      { title: 'Seguridad: para comparar con la UE', ids: ['homicidios'] },
      { title: 'Violencia contra las mujeres', ids: ['victimas-mortales-violencia-genero', 'huerfanos-violencia-genero', 'violencia-genero-denuncias', 'violencia-genero-victimas', 'violencia-genero-ordenes-proteccion', 'violencia-genero-victimas-protegidas', 'llamadas-016', 'atenpro-usuarias', 'dispositivos-alejamiento', 'viogen-casos-activos'] },
    ],
    bars: [
      {
        title: 'Dónde se acumulan los asuntos',
        note: 'Asuntos pendientes en los juzgados al acabar el año, por tipo de justicia, y su peso en el total.',
        ids: ['justicia-pendientes-civil', 'justicia-pendientes-penal', 'justicia-pendientes-social', 'justicia-pendientes-contencioso'],
        names: { 'justicia-pendientes-civil': 'Civil', 'justicia-pendientes-penal': 'Penal', 'justicia-pendientes-social': 'Social (laboral)', 'justicia-pendientes-contencioso': 'Contencioso-administrativa' },
        shareOf: 'justicia-asuntos-pendientes',
      },
      {
        title: 'Qué delitos se registran más',
        note: 'Casos conocidos por la policía en los últimos doce meses, por cada 100.000 habitantes.',
        ids: ['criminalidad-hurtos', 'criminalidad-ciber', 'criminalidad-robos-domicilios', 'criminalidad-robos-violencia', 'criminalidad-vehiculos', 'criminalidad-drogas', 'criminalidad-sexual', 'criminalidad-violaciones', 'criminalidad-homicidios'],
      },
    ],
  },
  infraestructuras: {
    main: 'inversion-publica-pib',
    headline: (c) => ['La inversión pública equivale al ', `${n(c.v, 1)} %`, ` del PIB${points(c, 1)}`],
    charts: [
      { a: 'inversion-ferrocarril-real', b: 'inversion-carreteras-real', title: 'Lo que se invierte en ferrocarril y en carreteras, descontando la inflación', aLabel: 'Ferrocarril', bLabel: 'Carreteras', govs: true, note: 'Millones de euros a precios constantes de 2015, para que la subida de precios no distorsione la comparación entre años. Obra nueva, ampliación y renovación de la red, de todas las administraciones y de entidades públicas como Adif, sin el mantenimiento ordinario.' },
      { a: 'inversion-ferrocarril-km-av', title: 'Inversión en ferrocarril por cada kilómetro de alta velocidad' },
      { a: 'red-alta-velocidad' },
      { a: 'inversion-transportes-ejecutada-real' },
      { a: 'inversion-transporte-pib' },
      { a: 'inversion-transportes-ejecucion' },
    ],
    groups: [
      { title: 'Cuánto se invierte', ids: ['inversion-publica-pib', 'inversion-transporte-pib', 'gasto-transporte-pib', 'inversion-ferrocarril-real', 'inversion-carreteras-real', 'inversion-ferrocarril-habitante', 'inversion-carreteras-habitante', 'inversion-ferrocarril', 'inversion-carreteras', 'licitacion-publica', 'adjudicaciones-obras-transportes'] },
      { title: 'La red y lo invertido por kilómetro', ids: ['red-alta-velocidad', 'red-ferroviaria', 'red-autovias', 'inversion-ferrocarril-km', 'inversion-ferrocarril-km-av', 'inversion-carreteras-km'] },
      { title: 'Viajeros del transporte público', ids: ['viajeros-transporte-urbano', 'viajeros-metro', 'viajeros-autobus-urbano', 'viajeros-cercanias', 'viajeros-alta-velocidad', 'viajeros-tren', 'viajeros-tren-cuota', 'viajeros-transporte-colectivo-cuota', 'viajeros-transporte-total', 'viajeros-autobus-interurbano', 'viajeros-tren-media-distancia', 'viajeros-tren-larga-distancia', 'viajeros-avion-interior', 'viajeros-barco-cabotaje', 'viajeros-transporte-especial-discrecional'] },
      { title: 'Tráfico en las autopistas de peaje', ids: ['trafico-autopistas-peaje', 'trafico-autopistas-peaje-pesados'] },
      { title: 'Aeropuertos y puertos', ids: ['pasajeros-aeropuertos', 'operaciones-aeropuertos', 'mercancias-aeropuertos', 'pasajeros-puertos', 'cruceristas', 'mercancias-puertos', 'mercancias-carretera', 'mercancias-tren', 'mercancias-tren-cuota'] },
      { title: 'Internet: fibra, 1 Gbps y 5G', ids: ['cobertura-fibra', 'cobertura-1gbps', 'cobertura-5g'] },
      { title: 'Internet y móvil contratados', ids: ['usuarios-internet', 'compras-internet-pct', 'administracion-electronica-pct', 'competencias-digitales-basicas', 'internet-fijo-100hab', 'fibra-lineas-pct', 'moviles-100hab', 'portabilidades-movil', 'antenas-5g'] },
      { title: 'Presupuesto y ejecución', ids: ['inversion-transportes-presupuesto', 'inversion-transportes-ejecutada', 'inversion-transportes-ejecutada-real', 'inversion-transportes-ejecucion', 'inversion-estado-ejecucion'] },
    ],
    tool: { href: '#ejecucion', label: 'Ver lo presupuestado y lo ejecutado, año a año' },
  },
  'energia-clima': {
    main: 'renovables',
    headline: (c) => ['El ', `${n(c.v, 1)} %`, ' de la energía que se consume es renovable'],
    charts: [{ a: 'electricidad-renovables', title: 'Electricidad renovable: España frente a la UE' }, { a: 'precio-electricidad', title: 'Precio de la electricidad · ' + ambitoIndicador('precio-electricidad'), aLabel: ambitoIndicador('precio-electricidad') }, { a: 'agua-embalsada' }, { a: 'emisiones-gei' }],
    groups: [
      { title: 'Energía y clima', ids: ['renovables', 'dependencia-energetica', 'consumo-energia-final', 'consumo-energia-final-hab', 'emisiones-gei', 'emisiones-gei-trimestre', 'intensidad-energetica', 'gasto-energia-industria', 'temperatura-media-anual', 'temperatura-media-mes', 'temperatura-anomalia', 'precipitacion-anual', 'precipitacion-media-mes', 'superficie-ecologica-pct', 'espacios-protegidos-pct', 'cosecha-cereales', 'capturas-pesca'] },
      { title: 'Calidad del aire', ids: ['particulas-pm25', 'particulas-pm10'] },
      { title: 'Electricidad', ids: ['demanda-electrica', 'demanda-electrica-hab', 'generacion-electrica-ree', 'generacion-renovable-ree', 'precio-electricidad', 'precio-luz-pvpc', 'electricidad-fosiles', 'emisiones-co2-electricidad', 'factor-emision-electricidad'] },
      { title: 'Lo que pagan los hogares por la energía', ids: ['precio-luz-hogares', 'gasto-luz-hogar', 'precio-gas-hogares', 'precio-gas-mibgas'] },
      // Eurostat llega un mes después que Red Eléctrica: sus cifras de España quedan para comparar con la UE.
      { title: 'Electricidad: para comparar con la UE', ids: ['electricidad-generada', 'electricidad-renovables'] },
      { title: 'Agua embalsada', ids: ['agua-embalsada', 'agua-embalsada-consumo', 'agua-embalsada-hidroelectrica'] },
      { title: 'El agua del grifo: consumo y precio', ids: ['consumo-agua-hogares', 'precio-agua', 'explotacion-agua'] },
      { title: 'Basura y reciclaje', ids: ['residuos-municipales-hab', 'reciclaje-residuos-municipales', 'residuos-mezclados-hab', 'residuos-generados-habitante'] },
      { title: 'Economía y medio ambiente', ids: ['impuestos-ambientales', 'gasto-proteccion-ambiental-pib', 'inversion-ambiental-industria', 'economia-ambiental-pib', 'economia-ambiental-empleo-pct', 'consumo-materiales-habitante', 'productividad-materiales', 'tasa-circularidad'] },
      { title: 'Daños por inundaciones', ids: ['ccs-inundaciones-expedientes', 'ccs-inundaciones-indemnizaciones'] },
      { title: 'Incendios forestales', ids: ['superficie-quemada'] },
      { title: 'Bosques y daños del clima', ids: ['cortas-madera', 'perdidas-clima', 'perdidas-clima-habitante'] },
      { title: 'Gasolina y gasóleo que se venden', ids: ['consumo-gasolina', 'consumo-gasoleo-a'] },
      { title: 'Gas natural y petróleo: cuánto se consume y de dónde viene', ids: ['consumo-gas-natural', 'consumo-gas-generacion', 'importaciones-gas', 'importaciones-crudo'] },
      { title: 'Coche eléctrico: puntos de recarga', ids: ['puntos-recarga', 'puntos-recarga-rapida', 'puntos-recarga-100mil'] },
      { title: 'Autoconsumo con placas solares', ids: ['autoconsumo-fotovoltaico', 'autoconsumo-fotovoltaico-hab', 'autoconsumo-fotovoltaico-energia'] },
    ],
    bars: [
      {
        title: 'Con qué se genera la electricidad',
        note: 'Peso de cada tecnología en la electricidad generada en el mes. No suman 100 porque faltan otras fuentes menores.',
        ids: ['electricidad-solar', 'electricidad-gas', 'electricidad-nuclear', 'electricidad-eolica', 'electricidad-hidraulica', 'electricidad-carbon'],
        names: { 'electricidad-solar': 'Solar', 'electricidad-gas': 'Gas natural', 'electricidad-nuclear': 'Nuclear', 'electricidad-eolica': 'Eólica', 'electricidad-hidraulica': 'Hidráulica', 'electricidad-carbon': 'Carbón' },
      },
      { title: 'El agua de los embalses, por cuencas', note: 'Agua embalsada en cada cuenca hidrográfica, en porcentaje de su capacidad.', regionsOf: 'agua-embalsada', level: 'cuencas', ref: 'agua-embalsada', refName: 'España' },
    ],
    tool: { href: '#generacion', label: 'Ver con qué se produce la electricidad en cada comunidad' },
  },
};
