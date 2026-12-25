import { coberturaEcv, indicadorEcv } from './medidas-ecv.ts';
import type { Point } from './format';

// Entiende una pregunta escrita con palabras corrientes («¿ha subido el alquiler en Málaga?») y la convierte en
// un dato (indicador) y un lugar. Sin inteligencia artificial: una lista de temas con sus sinónimos y los nombres
// de comunidades, provincias y municipios. Funciones puras: las usan el buscador (navegador) y las pruebas.

/** Indicador en corto: [nombre, unidad, decimales, niveles (1 comunidades, 2 provincias, 4 municipios), tipo (v: ya es una variación anual), cambio, fuente, qué es mejor, momento]. */
/** Filas por código INE, alineadas con los periodos del indicador en la provincia. */
export type HistoricoMunicipal = {
  periodos: string[];
  municipios: Record<string, (number | [number, NonNullable<Point['s']>] | null)[]>;
};

export type AskInd = [name: string, unit: string, dec: number, levels: number, kind: 'n' | 'v', delta: 'pp' | 'pct', source: string, better: 'up' | 'down' | 'neutral', moment?: 1 | 2];
export type AskIndex = {
  ind: Record<string, AskInd>;
  fuentesTerritoriales?: Record<string, Partial<Record<'ccaa' | 'prov' | 'muni', string>>>;
  cortesTerritoriales?: Record<string, Partial<Record<'ccaa' | 'prov' | 'muni', string>>>;
  /** Comunidades: [código, nombre, dirección de su ficha]. */
  ccaa: [string, string, string][];
  /** Provincias: [código, nombre, dirección de su ficha, código de su comunidad]. */
  prov: [string, string, string, string][];
  /** Municipios, del más al menos poblado: [código INE, nombre, 0 sin ficha | 1 con ficha | 2 con ficha y la provincia en la dirección]. */
  muni: [string, string, 0 | 1 | 2][];
  /** Países de la UE con página de comparación: [nombre, dirección]. */
  pais: [string, string][];
  seriesPaises?: string[];
  /** Presidentes con balance: [nombre corto, dirección, título]. */
  pres: [string, string, string][];
  /** Informe «Cómo va <lugar>» de comunidades (`c<código>`) y provincias (`p<código>`): la parte final de /como-va/<…>/. */
  cv?: Record<string, string>;
  /** Clasificaciones de municipios por indicador: [dirección, título]. */
  rk?: Record<string, [string, string]>;
};

export type Level = 'es' | 'ccaa' | 'prov' | 'muni';
export type Place = { level: Level; code: string; name: string; href: string; kind: string; prov?: string; ccaa?: string; /** Puesto por población entre los municipios. */ rank?: number };
export type Parsed = {
  /** Indicadores del tema, por orden de preferencia. Vacío si la pregunta no nombra ningún dato. */
  ids: string[];
  place: Place | null;
  /** El mismo nombre en otros niveles (Málaga es municipio y provincia). */
  also: Place[];
  /** Año solicitado o año de referencia si se pregunta «desde». */
  year: number | null;
  periodo?: { prefijo: string; desde: boolean; otro?: string };
  avisoConsulta?: string;
  medidaEcv?: NonNullable<ReturnType<typeof coberturaEcv>>;
  /** La pregunta lleva entero el nombre de este indicador; `resto` son las demás palabras, sin las fechas. */
  nombre?: { id: string; resto: string };
  enlaceParoInsular?: boolean;
  serpavi?: boolean;
  nivelPedido?: Level;
  /** Otras páginas que responden: un país, el balance de un presidente. */
  links: { t: string; u: string; k: string }[];
  /** Palabras de la pregunta que no se han entendido («ley» en «ley de vivienda»). */
  unknown: string[];
};

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const tokens = (s: string) => norm(s).replace(/[^a-z0-9ñ]+/g, ' ').trim().split(' ').filter(Boolean);
/** Un nombre de lugar tal como se guarda en la lista de nombres: «A Coruña» es «a coruna». */
export const placeKey = (s: string) => tokens(s).join(' ');
/** Raíz aproximada de una palabra, para que «alquileres» y «alquiler» o «parados» y «parado» cuenten igual. */
export function stem(w: string): string {
  if (w.length > 4 && w.endsWith('s') && !/[iu]s$/.test(w)) w = w.slice(0, -1);
  if (w.length > 4 && w.endsWith('e')) w = w.slice(0, -1);
  return w;
}

const STOP = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'en', 'y', 'a', 'al', 'por', 'para', 'un', 'una', 'lo', 'le', 'se', 'que', 'con', 'o', 'e', 'su', 'sus', 'mi', 'es']);
// Palabras de la pregunta que no nombran ni un dato ni un lugar.
const FILLER = new Set(('cuanto cuanta cuantos cuantas cual cuales como que donde cuando quien por porque ha han he hemos habia hay hubo habra hubieron es son esta estan estaba va van fue sido ser estar sigue siguen '
  + 'subido subida sube suben subir subiendo bajado bajada baja bajan bajar bajando aumentado aumenta aumentan aumento crecido crece crecen caido cae caen reducido reduce cambiado cambia cambio '
  + 'evolucion evoluciona evolucionado dato datos cifra cifras numero mucho poco mas menos ahora hoy actual actualmente ultimo ultima ultimos ano anos mes meses desde hasta hace tiene tienen tener espanol espanola espanoles espanolas crece crecen '
  + 'cuesta cuestan vale valen costar caro cara barato alto alta bajo medio media nivel total situacion verdad cierto si no ya muy tan sobre entre respecto frente contra durante antes despues '
  + 'vive viven vivir gente personas persona ciudad pueblo municipio provincia comunidad autonoma region zona pais nacional mi me nos tu '
  + 'hacen hizo hicieron hecho hacer realiza realizan realizo realizaron realizado realizados habido tuvo tuvieron pasado pasada '
  + 'recibe reciben vinieron vienen vino llegaron crearon crean creadas creados matricularon matriculan firmaron firman firmadas firmados').split(' '));
const PREP = new Set(['en', 'de', 'del', 'para', 'a']);
// Palabras que pueden ir con un nombre de lugar cuando se busca el lugar mismo, no un dato suyo.
const SOLO_LUGAR = new Set('como va van esta que tal informe resumen ficha datos dato balance municipio pueblo ciudad provincia comunidad ayuntamiento cifras clave compara comparar vs versus frente'.split(' '));
const INFORME = /(^| )(como va|como van|como esta|que tal|informe|resumen|balance|ficha)( |$)/;
const SUPERLATIVO = /(^| )(mas|menos|mayor|mayores|menor|menores|peor|peores|mejor|mejores|ranking|clasificacion|top|primeros|ultimos|lista)( |$)/;
// Palabras de medida que no cambian de qué dato se habla.
const GENERICAS = new Set(['precio', 'precios', 'tasa', 'tasas', 'cantidad', 'porcentaje', 'indice', 'coste', 'costes', 'valor', 'importe']);
// Municipios cuyo nombre es también una palabra corriente: solo cuentan como lugar detrás de «en» («paro en Camas»).
const AMBIG = new Set(('alameda alamo aldea antigua ares barrios blanca camas campana campos carlota carolina casar casares consell dolores frontera fortuna grado guarda herrera ingenio '
  + 'molinos mora muela mula muro muros nava navas oliva paso pino pinto pizarra posadas rambla rosal rosario rota salas selva silla solana toro union vera real viso valle sierra '
  + 'puerto villa casas torre torres pozo monte campo rio vega luz pinos olivos encinas robledo carpio espinar escorial estrada').split(' '));

type Topic = { k: string[]; ids: string[]; weak?: boolean };
/** Temas: cómo lo dice la gente y a qué indicadores lleva, del más general al más concreto. */
const TOPICS: Topic[] = [
  // Ampliación del 17-12-2026 (30 indicadores de empleo, salarios, vivienda, población, turismo, hogares y pobreza).
  { k: ['temporalidad sector privado', 'temporalidad en el sector privado', 'temporalidad del sector privado', 'empleo temporal en el sector privado', 'temporales en el sector privado', 'temporalidad privada', 'temporalidad en la empresa privada'], ids: ['temporalidad-sector-privado'] },
  { k: ['temporalidad sector publico', 'temporalidad en el sector publico', 'temporalidad del sector publico', 'empleo temporal en el sector publico', 'temporales en el sector publico', 'temporalidad publica', 'interinos', 'temporalidad en la administracion', 'temporalidad en las administraciones'], ids: ['temporalidad-sector-publico'] },
  { k: ['vida laboral', 'duracion de la vida laboral', 'anos de vida laboral', 'cuantos anos se trabaja', 'cuantos anos trabajamos', 'anos trabajando'], ids: ['vida-laboral-duracion'] },
  { k: ['horas semanales', 'horas a la semana', 'horas de trabajo a la semana', 'horas de trabajo semanales', 'jornada semanal', 'horas trabajadas a la semana', 'cuantas horas se trabaja a la semana', 'horas se trabajan a la semana', 'horas se trabaja a la semana'], ids: ['horas-semanales-trabajo'] },
  { k: ['sobrecualificacion', 'sobrecualificados', 'sobrecualificado', 'titulados sobrecualificados', 'universitarios sobrecualificados', 'sobrecualificacion laboral', 'trabajan por debajo de su titulacion'], ids: ['sobrecualificacion'] },
  { k: ['formacion de adultos', 'formacion permanente', 'aprendizaje permanente', 'adultos que estudian', 'adultos que se forman', 'adultos que siguen formandose', 'aprendizaje a lo largo de la vida', 'formacion continua', 'adultos en formacion'], ids: ['formacion-adultos'] },
  { k: ['salario mediano', 'sueldo mediano', 'mediana salarial', 'mediana del salario', 'mediana de los salarios', 'salario mediana'], ids: ['salario-mediano'] },
  { k: ['percentil 10 salarial', 'salario percentil 10', 'percentil 10 de los salarios', 'salarios mas bajos', 'sueldos mas bajos', 'ganan los que menos ganan', 'cobran los que menos cobran', '10 % que menos gana'], ids: ['salario-percentil-10'] },
  { k: ['percentil 90 salarial', 'salario percentil 90', 'percentil 90 de los salarios', 'salarios mas altos', 'sueldos mas altos', 'ganan los que mas ganan', 'cobran los que mas cobran', '10 % que mas gana'], ids: ['salario-percentil-90'] },
  { k: ['precio de la vivienda nueva', 'precio vivienda nueva', 'vivienda nueva', 'obra nueva', 'precio de la obra nueva', 'pisos nuevos'], ids: ['precio-vivienda-nueva', 'compraventas-vivienda-nueva'] },
  { k: ['precio de la vivienda de segunda mano', 'precio vivienda segunda mano', 'vivienda de segunda mano', 'vivienda usada', 'precio de la vivienda usada', 'pisos de segunda mano'], ids: ['precio-vivienda-segunda-mano', 'compraventas-vivienda-usada'] },
  { k: ['compraventas de vivienda nueva', 'compraventas vivienda nueva', 'compraventas de viviendas nuevas', 'ventas de vivienda nueva', 'viviendas nuevas vendidas', 'se venden viviendas nuevas', 'ventas de obra nueva', 'viviendas nuevas se venden', 'viviendas nuevas se vendieron'], ids: ['compraventas-vivienda-nueva'] },
  { k: ['compraventas de vivienda de segunda mano', 'compraventas vivienda segunda mano', 'compraventas de vivienda usada', 'compraventas de viviendas de segunda mano', 'ventas de vivienda usada', 'ventas de vivienda de segunda mano', 'viviendas usadas vendidas', 'viviendas de segunda mano se venden', 'viviendas de segunda mano se vendieron'], ids: ['compraventas-vivienda-usada'] },
  { k: ['herencias', 'herencia', 'viviendas heredadas', 'herencias de viviendas', 'casas heredadas', 'pisos heredados', 'viviendas se heredan', 'viviendas se heredaron'], ids: ['herencias-viviendas'] },
  { k: ['donaciones de viviendas', 'viviendas donadas', 'donaciones de pisos', 'donacion de vivienda', 'donaciones de vivienda', 'casas donadas', 'viviendas se donan', 'viviendas se donaron'], ids: ['donaciones-viviendas'] },
  { k: ['hacinamiento', 'hacinados', 'viviendas hacinadas', 'falta de espacio en la vivienda', 'casas con falta de espacio', 'sobreocupacion de la vivienda'], ids: ['hacinamiento'] },
  { k: ['esperanza de vida de los hombres', 'esperanza vida hombres', 'esperanza de vida hombres', 'esperanza de vida masculina', 'cuanto viven los hombres', 'esperanza de vida de un hombre', 'esperanza de vida en hombres'], ids: ['esperanza-vida-hombres'] },
  { k: ['esperanza de vida de las mujeres', 'esperanza vida mujeres', 'esperanza de vida mujeres', 'esperanza de vida femenina', 'cuanto viven las mujeres', 'esperanza de vida de una mujer', 'esperanza de vida en mujeres'], ids: ['esperanza-vida-mujeres'] },
  { k: ['madre no casada', 'madres no casadas', 'nacidos de madre no casada', 'hijos fuera del matrimonio', 'nacimientos fuera del matrimonio', 'nacidos fuera del matrimonio', 'nacen fuera del matrimonio'], ids: ['nacidos-madre-no-casada-pct'] },
  { k: ['edad primer hijo', 'edad al primer hijo', 'edad al tener el primer hijo', 'madre primeriza', 'madres primerizas', 'edad del primer hijo', 'a que edad se tiene el primer hijo', 'primer hijo'], ids: ['edad-primer-hijo', 'edad-media-maternidad'] },
  { k: ['gasto diario por turista', 'gasto diario de los turistas', 'gasto medio diario por turista', 'gasto medio diario de los turistas', 'gasta al dia un turista', 'gastan al dia los turistas', 'gasto turistico diario'], ids: ['gasto-turista-diario'] },
  { k: ['duracion del viaje de los turistas', 'duracion media del viaje de los turistas', 'estancia media de los turistas', 'cuantos dias se quedan los turistas', 'dias se quedan los turistas', 'duracion media de los viajes de los turistas'], ids: ['estancia-media-turistas'] },
  { k: ['estancia media en hoteles', 'estancia media en los hoteles', 'estancia media hotelera', 'estancia media hoteles', 'noches por viajero en hoteles', 'noches se quedan en los hoteles'], ids: ['estancia-media-hoteles'] },
  { k: ['gasto medio por hogar', 'gasto de los hogares', 'gasto medio de los hogares', 'cuanto gasta un hogar', 'cuanto gasta una familia', 'gasto de las familias', 'presupuestos familiares', 'gasto anual de un hogar', 'gasta una familia al ano', 'gasta un hogar al ano'], ids: ['gasto-medio-hogar', 'gasto-medio-persona'] },
  { k: ['gasto medio por persona', 'gasto de los hogares por persona', 'cuanto gasta una persona', 'gasto anual por persona', 'gasta cada persona al ano'], ids: ['gasto-medio-persona'] },
  { k: ['pobreza monetaria', 'pobreza relativa', 'umbral de pobreza', 'bajo el umbral de pobreza', 'por debajo del umbral de pobreza', 'pobreza de ingresos', 'riesgo de pobreza monetaria', 'tasa de riesgo de pobreza monetaria'], ids: ['riesgo-pobreza-monetaria'] },
  { k: ['carencia material', 'carencia material severa', 'carencia material y social severa', 'privacion material', 'privacion material severa', 'carencia severa'], ids: ['carencia-material-severa'] },
  { k: ['baja intensidad en el trabajo', 'baja intensidad laboral', 'baja intensidad de empleo', 'hogares con baja intensidad', 'hogares con muy poco empleo', 'hogares con poco empleo', 'hogares sin apenas empleo'], ids: ['baja-intensidad-trabajo'] },
  { k: ['trabajadores pobres', 'pobreza laboral', 'trabajadores en riesgo de pobreza', 'ocupados en riesgo de pobreza', 'pobres con trabajo', 'pobreza de los trabajadores', 'trabajan y son pobres', 'trabajadores en pobreza'], ids: ['trabajadores-pobres'] },
  { k: ['competencias digitales', 'habilidades digitales', 'competencias digitales basicas', 'habilidades digitales basicas', 'capacidades digitales', 'alfabetizacion digital'], ids: ['competencias-digitales-basicas'] },
  { k: ['juego online', 'juego en linea', 'apuestas online', 'apuestas en linea', 'dgoj'], ids: ['dgoj-importe', 'dgoj-margen', 'dgoj-activas', 'dgoj-nuevas', 'dgoj-depositos', 'dgoj-retiradas', 'dgoj-marketing'], weak: true },
  { k: ['importe jugado', 'dinero se apuesta online', 'dinero se aposto online', 'se aposto en linea', 'dinero se juega online'], ids: ['dgoj-importe'] },
  { k: ['margen bruto del juego', 'ggr'], ids: ['dgoj-margen'] },
  { k: ['cuentas activas de juego', 'cuentas de juego activas'], ids: ['dgoj-activas'] },
  { k: ['cuentas nuevas de juego', 'nuevas cuentas de juego'], ids: ['dgoj-nuevas'] },
  { k: ['depositos en cuentas de juego', 'depositos de juego'], ids: ['dgoj-depositos'] },
  { k: ['retiradas de cuentas de juego', 'retiradas de juego'], ids: ['dgoj-retiradas'] },
  { k: ['marketing de juego', 'marketing del juego online'], ids: ['dgoj-marketing'] },
  { k: ['oaut', 'reclamaciones de telecomunicaciones', 'quejas de telecomunicaciones', 'oficina de telecomunicaciones', 'autoridades de telecomunicaciones'], ids: ['oaut-recibidas', 'oaut-resueltas'] },
  { k: ['seguro agrario', 'seguros agrarios', 'enesa', 'agroseguro'], ids: ['enesa-polizas', 'enesa-superficie', 'enesa-capital', 'enesa-indemnizaciones'], weak: true },
  { k: ['polizas agrarias', 'polizas de seguro agrario'], ids: ['enesa-polizas'] },
  { k: ['superficie con seguro agrario', 'hectareas aseguradas'], ids: ['enesa-superficie'] },
  { k: ['capital asegurado agrario', 'capital del seguro agrario'], ids: ['enesa-capital'] },
  { k: ['agricultores por los siniestros asegurados', 'indemnizaciones agrarias', 'indemnizaciones del seguro agrario'], ids: ['enesa-indemnizaciones'] },
  { k: ['aesan', 'sciri', 'red de alerta alimentaria'], ids: ['aesan-expedientes', 'aesan-alertas', 'aesan-rechazos'], weak: true },
  { k: ['alertas alimentarias', 'alertas del sciri'], ids: ['aesan-alertas'] },
  { k: ['rechazos alimentarios', 'rechazos de alimentos en frontera'], ids: ['aesan-rechazos'] },
  { k: ['bibliotecas', 'bibliotecas censadas'], ids: ['bibliotecas-censo', 'bibliotecas-visitas', 'bibliotecas-prestamos'] },
  { k: ['visitas a bibliotecas', 'visitas en sala a bibliotecas'], ids: ['bibliotecas-visitas'] },
  { k: ['prestamos de libros impresos', 'libros impresos prestaron', 'libros se prestan en las bibliotecas', 'prestamos domiciliarios de libros impresos'], ids: ['bibliotecas-prestamos'] },
  { k: ['estrenos de cine', 'peliculas estrenadas', 'peliculas se estrenaron'], ids: ['cine-estrenos'] },
  { k: ['recaudacion de cine', 'recaudacion de los cines', 'taquilla de cine', 'taquilla', 'recaudan los cines espanoles', 'recaudan los cines', 'recaudaron los cines', 'recaudo el cine'], ids: ['cine-recaudacion'] },
  { k: ['recaudacion media por espectador', 'recaudacion por espectador de cine'], ids: ['cine-media'] },
  { k: ['licencias deportivas femeninas', 'licencias federadas femeninas', 'licencias federadas de mujeres', 'licencias deportivas federadas femeninas'], ids: ['licencias-mujeres'] },
  { k: ['fogasa', 'fondo de garantia salarial'], ids: ['fogasa-importe', 'fogasa-salarios', 'fogasa-indemnizaciones', 'fogasa-trabajadores', 'fogasa-expedientes'] },
  { k: ['patentes nacionales', 'patente nacional', 'patentes oepm', 'solicitudes de patentes nacionales'], ids: ['oepm-patentes'] },
  { k: ['modelos de utilidad', 'modelo de utilidad'], ids: ['oepm-modelos-utilidad'] },
  { k: ['marcas nacionales', 'marca nacional', 'solicitudes de marcas', 'marcas oepm'], ids: ['oepm-marcas'] },
  { k: ['nombres comerciales', 'nombre comercial'], ids: ['oepm-nombres-comerciales'] },
  { k: ['oepm', 'propiedad industrial'], ids: ['oepm-patentes', 'oepm-modelos-utilidad', 'oepm-marcas', 'oepm-nombres-comerciales'], weak: true },
  { k: ['indemnizaciones por inundaciones', 'indemnizacion por inundacion', 'consorcio de compensacion de seguros', 'ccs', 'pago el consorcio por inundaciones', 'consorcio por inundaciones'], ids: ['ccs-inundaciones-indemnizaciones', 'ccs-inundaciones-expedientes'] },
  { k: ['inundaciones', 'inundacion', 'expedientes por inundaciones'], ids: ['ccs-inundaciones-expedientes', 'ccs-inundaciones-indemnizaciones'] },
  { k: ['aepd', 'agencia espanola de proteccion de datos', 'brecha de datos', 'brechas de datos personales', 'notificaciones de brechas'], ids: ['aepd-notificaciones'] },
  { k: ['suministro de impacto mayor', 'impacto mayor aemps'], ids: ['aemps-impacto-mayor'] },
  { k: ['aemps', 'problemas de suministro', 'suministro de medicamentos', 'desabastecimiento de medicamentos'], ids: ['aemps-suministro', 'aemps-impacto-mayor'] },
  { k: ['alquiler', 'alquilar', 'precio alquiler', 'renta alquiler', 'alquiler piso', 'alquiler vivienda', 'arrendamiento'], ids: ['alquiler-fotocasa', 'alquiler-idealista', 'alquiler-piso-fotocasa', 'alquiler-piso-idealista', 'alquiler-medio', 'alquiler-m2', 'precio-alquiler', 'alquiler-indice'] },
  { k: ['alquiler metro cuadrado', 'alquiler m2', 'alquiler metro', 'metro cuadrado alquiler'], ids: ['alquiler-fotocasa', 'alquiler-idealista', 'alquiler-m2', 'alquiler-medio'] },
  { k: ['tasa de paro', 'paro EPA'], ids: ['tasa-paro'] },
  { k: ['paro', 'parado', 'desempleo', 'desempleado', 'sin trabajo'], ids: ['tasa-paro', 'paro-registrado'] },
  { k: ['paro registrado', 'parados registrados', 'desempleados registrados', 'personas inscritas en el sepe', 'apuntado paro', 'lista paro', 'sepe'], ids: ['paro-registrado'] },
  { k: ['tasa de paro municipal', 'tasa de paro por municipio', 'tasa de paro de mi ciudad', 'tasa de paro de la ciudad', 'paro por ciudades', 'paro en las ciudades'], ids: ['tasa-paro-municipios'] },
  { k: ['paro registrado mujeres', 'paradas registradas', 'mujeres apuntadas al paro', 'mujeres en el paro registrado'], ids: ['paro-registrado-mujeres', 'paro-registrado-hombres'] },
  { k: ['paro registrado hombres', 'hombres apuntados al paro', 'hombres en el paro registrado'], ids: ['paro-registrado-hombres', 'paro-registrado-mujeres'] },
  { k: ['paro registrado jovenes', 'paro registrado menores de 25', 'jovenes apuntados al paro', 'parados registrados menores de 25'], ids: ['paro-registrado-menores-25'] },
  { k: ['paro por sectores', 'paro registrado por sectores', 'parados por sector'], ids: ['paro-registrado-servicios', 'paro-registrado-industria', 'paro-registrado-construccion', 'paro-registrado-agricultura', 'paro-registrado-sin-empleo-anterior'] },
  { k: ['paro en la construccion', 'parados de la construccion', 'paro construccion'], ids: ['paro-registrado-construccion'] },
  { k: ['paro en la industria', 'parados de la industria', 'paro industria'], ids: ['paro-registrado-industria'] },
  { k: ['paro en los servicios', 'parados de los servicios', 'paro servicios'], ids: ['paro-registrado-servicios'] },
  { k: ['paro en la agricultura', 'paro en el campo', 'parados del campo', 'paro agricultura'], ids: ['paro-registrado-agricultura'] },
  { k: ['parados sin empleo anterior', 'parados que nunca han trabajado', 'sin empleo anterior'], ids: ['paro-registrado-sin-empleo-anterior'] },
  { k: ['paro registrado de extranjeros', 'parados extranjeros registrados', 'extranjeros en el paro registrado', 'parados registrados extranjeros', 'extranjeros apuntados al paro'], ids: ['paro-registrado-extranjeros', 'demandantes-empleo-extranjeros'] },
  { k: ['demandantes de empleo extranjeros', 'extranjeros demandantes de empleo', 'extranjeros inscritos en el sepe'], ids: ['demandantes-empleo-extranjeros', 'paro-registrado-extranjeros'] },
  { k: ['paro registrado de 25 a 44 anos', 'parados de 25 a 44 anos', 'parados registrados de 25 a 44'], ids: ['paro-registrado-25-44'] },
  { k: ['paro registrado de mayores de 45', 'parados mayores de 45 anos', 'parados de mas de 45 anos', 'paro registrado de 45 anos o mas', 'parados mayores de 45'], ids: ['paro-registrado-mayores-45'] },
  { k: ['parados que llevan mas de dos anos', 'parados registrados mas de dos anos', 'paro registrado de mas de dos anos', 'parados de muy larga duracion'], ids: ['paro-registrado-mas-dos-anos', 'paro-registrado-larga-duracion'] },
  { k: ['paro registrado por nivel de estudios', 'parados por nivel de estudios', 'paro registrado segun estudios', 'parados segun estudios'], ids: ['paro-registrado-estudios-primarios', 'paro-registrado-estudios-secundarios', 'paro-registrado-estudios-superiores'] },
  { k: ['parados con estudios primarios', 'parados sin estudios', 'paro registrado sin estudios', 'paro registrado con estudios primarios'], ids: ['paro-registrado-estudios-primarios'] },
  { k: ['parados con estudios secundarios', 'paro registrado con estudios secundarios', 'parados con la eso'], ids: ['paro-registrado-estudios-secundarios'] },
  { k: ['parados con estudios superiores', 'paro registrado con estudios superiores'], ids: ['paro-registrado-estudios-superiores', 'paro-registrado-universitarios'] },
  { k: ['parados universitarios', 'universitarios en paro', 'paro registrado de universitarios', 'titulados universitarios en paro', 'parados con carrera'], ids: ['paro-registrado-universitarios'] },
  { k: ['parados con formacion profesional', 'parados con fp', 'paro registrado con formacion profesional', 'titulados de fp en paro'], ids: ['paro-registrado-fp'] },
  { k: ['parados registrados de larga duracion', 'paro registrado de larga duracion', 'parados que llevan mas de un ano apuntados', 'parados registrados mas de un ano'], ids: ['paro-registrado-larga-duracion', 'paro-registrado-larga-duracion-pct'] },
  { k: ['demandantes de empleo', 'demandantes inscritos', 'inscritos en el sepe', 'apuntados al sepe', 'inscritos en las oficinas de empleo'], ids: ['demandantes-empleo', 'demandantes-empleo-no-ocupados', 'demandantes-empleo-ocupados'] },
  { k: ['demandantes de empleo no ocupados', 'demandantes no ocupados', 'denos'], ids: ['demandantes-empleo-no-ocupados', 'demandantes-otros-no-ocupados'] },
  { k: ['demandantes de empleo ocupados', 'demandantes ocupados', 'demandantes con relacion laboral', 'fijos discontinuos inactivos', 'fijos discontinuos sin actividad'], ids: ['demandantes-empleo-ocupados'] },
  { k: ['demandantes con disponibilidad limitada', 'disponibilidad limitada'], ids: ['demandantes-disponibilidad-limitada'] },
  { k: ['otros demandantes no ocupados', 'otros no ocupados'], ids: ['demandantes-otros-no-ocupados'] },
  { k: ['contratos fijos discontinuos', 'fijos discontinuos', 'fijo discontinuo'], ids: ['contratos-fijos-discontinuos', 'demandantes-empleo-ocupados'] },
  { k: ['contratos a jornada completa', 'contratos a tiempo completo', 'contratos jornada completa'], ids: ['contratos-jornada-completa', 'contratos-jornada-parcial'] },
  { k: ['contratos a jornada parcial', 'contratos a tiempo parcial', 'contratos jornada parcial'], ids: ['contratos-jornada-parcial', 'contratos-jornada-completa'] },
  { k: ['conversiones a indefinido', 'conversiones en indefinidos', 'temporales convertidos en indefinidos', 'contratos convertidos en indefinidos'], ids: ['contratos-conversiones-indefinido'] },
  { k: ['contratos por circunstancias de la produccion', 'circunstancias de la produccion', 'contratos eventuales'], ids: ['contratos-circunstancias-produccion'] },
  { k: ['contratos de sustitucion', 'contratos de interinidad', 'contrato de sustitucion'], ids: ['contratos-sustitucion'] },
  { k: ['contratos formativos', 'contratos de formacion', 'contratos en practicas', 'formacion en alternancia'], ids: ['contratos-formativos'] },
  { k: ['altas de demandas de empleo', 'altas de demandantes', 'nuevas demandas de empleo', 'inscripciones en el paro'], ids: ['altas-demandas-empleo', 'bajas-demandas-empleo'] },
  { k: ['bajas de demandas de empleo', 'bajas de demandantes'], ids: ['bajas-demandas-empleo', 'altas-demandas-empleo'] },
  { k: ['puestos de trabajo ofrecidos', 'puestos ofrecidos', 'ofertas de empleo del sepe', 'ofertas gestionadas por el sepe'], ids: ['puestos-trabajo-ofrecidos'] },
  { k: ['colocaciones', 'colocaciones registradas'], ids: ['colocaciones', 'puestos-trabajo-ofrecidos'] },
  { k: ['paro juvenil', 'paro joven', 'desempleo juvenil', 'desempleo joven', 'joven paro', 'joven parado', 'tasa paro juvenil', 'tasa paro joven', 'paro menor 25'], ids: ['tasa-paro-juvenil'] },
  { k: ['paro mujer', 'paro femenino', 'mujer paro', 'tasa paro mujer', 'tasa paro femenino'], ids: ['tasa-paro-mujeres'] },
  { k: ['paro hombre', 'paro masculino', 'tasa paro hombre'], ids: ['tasa-paro-hombres'] },
  { k: ['paro larga duracion', 'tasa de paro de larga duracion'], ids: ['paro-larga-duracion', 'parados-larga-duracion'] },
  { k: ['parados larga duracion', 'cuantos parados larga duracion', 'parados de larga duracion', 'desempleados larga duracion', 'llevan mas de un ano en paro', 'llevan mas de un ano buscando trabajo'], ids: ['parados-larga-duracion', 'paro-larga-duracion'] },
  { k: ['afiliados extranjeros', 'extranjeros afiliados', 'afiliacion de extranjeros', 'trabajadores extranjeros', 'extranjeros trabajando', 'extranjeros que trabajan', 'extranjeros que cotizan', 'extranjeros en la seguridad social', 'inmigrantes afiliados', 'inmigrantes que trabajan', 'inmigrantes que cotizan', 'cuantos extranjeros trabajan', 'cuantos inmigrantes trabajan'], ids: ['afiliados-extranjeros', 'tasa-paro-extranjeros'] },
  { k: ['afiliados en la agricultura', 'afiliacion en la agricultura'], ids: ['afiliados-agricultura', 'afiliados-agrario'] },
  { k: ['afiliados en la industria', 'afiliacion en la industria'], ids: ['afiliados-industria'] },
  { k: ['afiliados en la construccion', 'afiliacion en la construccion'], ids: ['afiliados-construccion'] },
  { k: ['afiliados en los servicios', 'afiliados en servicios', 'afiliacion en los servicios'], ids: ['afiliados-servicios'] },
  { k: ['afiliados por sectores', 'afiliados por sector', 'afiliacion por sectores'], ids: ['afiliados-servicios', 'afiliados-industria', 'afiliados-construccion', 'afiliados-agricultura'] },
  { k: ['afiliados asalariados', 'asalariados afiliados', 'afiliados por cuenta ajena'], ids: ['afiliados-asalariados', 'autonomos'] },
  { k: ['afiliados desestacionalizados', 'afiliacion desestacionalizada', 'afiliados sin estacionalidad', 'afiliados a la seguridad social desestacionalizados'], ids: ['afiliados-ss-desestacionalizado', 'afiliados-ss'] },
  { k: ['afiliados en el empleo publico', 'empleo publico afiliado', 'afiliados del sector publico', 'empleo publico segun la seguridad social'], ids: ['afiliados-empleo-publico', 'afiliados-empleo-publico-autonomico', 'afiliados-empleo-publico-local', 'afiliados-empleo-publico-estatal'] },
  { k: ['empleo publico estatal', 'afiliados de la administracion del estado'], ids: ['afiliados-empleo-publico-estatal'] },
  { k: ['empleo publico autonomico', 'empleados de las comunidades autonomas'], ids: ['afiliados-empleo-publico-autonomico'] },
  { k: ['empleo publico local', 'empleados de los ayuntamientos', 'empleados municipales'], ids: ['afiliados-empleo-publico-local'] },
  { k: ['afiliados con contrato indefinido', 'afiliados indefinidos', 'trabajadores indefinidos'], ids: ['afiliados-indefinidos', 'afiliados-temporales'] },
  { k: ['afiliados fijos discontinuos', 'afiliados con contrato fijo discontinuo', 'fijos discontinuos afiliados', 'cuantos fijos discontinuos hay', 'trabajadores fijos discontinuos'], ids: ['afiliados-fijos-discontinuos', 'contratos-fijos-discontinuos'] },
  { k: ['afiliados a tiempo parcial', 'afiliados con contrato a tiempo parcial', 'afiliados con jornada parcial'], ids: ['afiliados-tiempo-parcial'] },
  { k: ['afiliados menores de 30', 'afiliados jovenes', 'jovenes afiliados', 'afiliacion de jovenes'], ids: ['afiliados-menores-30'] },
  { k: ['afiliados mayores de 55', 'afiliados de 55 anos o mas', 'afiliados de mas de 55', 'afiliados senior'], ids: ['afiliados-mayores-55'] },
  { k: ['cuentas de cotizacion', 'empresas inscritas en la seguridad social', 'empresas inscritas', 'codigos de cuenta de cotizacion'], ids: ['empresas-inscritas-ss', 'altas-empresas-empleadoras'] },
  { k: ['afiliados de la union europea', 'afiliados extranjeros de la union europea', 'afiliados comunitarios', 'trabajadores comunitarios'], ids: ['afiliados-extranjeros-ue', 'afiliados-extranjeros-no-ue'] },
  { k: ['afiliados extracomunitarios', 'afiliados de fuera de la union europea', 'afiliados extranjeros no comunitarios', 'trabajadores extracomunitarios'], ids: ['afiliados-extranjeros-no-ue', 'afiliados-extranjeros-ue'] },
  { k: ['mujeres extranjeras afiliadas', 'afiliadas extranjeras', 'trabajadoras extranjeras'], ids: ['afiliadas-extranjeras', 'afiliados-extranjeros'] },
  { k: ['autonomos extranjeros', 'extranjeros autonomos', 'autonomos inmigrantes'], ids: ['autonomos-extranjeros', 'autonomos'] },
  { k: ['empleadas de hogar extranjeras', 'empleados de hogar extranjeros', 'extranjeras en el servicio domestico'], ids: ['afiliados-extranjeros-hogar', 'afiliados-empleados-hogar'] },
  { k: ['extranjeros en el campo', 'temporeros extranjeros', 'asalariados del campo extranjeros'], ids: ['afiliados-extranjeros-agrario', 'afiliados-agrario'] },
  { k: ['afiliados por nacionalidad', 'afiliados extranjeros por nacionalidad', 'afiliados por pais', 'trabajadores extranjeros por nacionalidad'], ids: ['afiliados-nacionalidad-marruecos', 'afiliados-nacionalidad-colombia', 'afiliados-nacionalidad-rumania', 'afiliados-nacionalidad-venezuela', 'afiliados-nacionalidad-italia'] },
  { k: ['afiliados marroquies', 'trabajadores marroquies', 'marroquies afiliados', 'marroquies que trabajan', 'cuantos marroquies trabajan'], ids: ['afiliados-nacionalidad-marruecos'] },
  { k: ['afiliados colombianos', 'trabajadores colombianos', 'colombianos afiliados', 'colombianos que trabajan', 'cuantos colombianos trabajan'], ids: ['afiliados-nacionalidad-colombia'] },
  { k: ['afiliados rumanos', 'trabajadores rumanos', 'rumanos afiliados', 'rumanos que trabajan', 'cuantos rumanos trabajan'], ids: ['afiliados-nacionalidad-rumania'] },
  { k: ['afiliados venezolanos', 'trabajadores venezolanos', 'venezolanos afiliados', 'venezolanos que trabajan', 'cuantos venezolanos trabajan'], ids: ['afiliados-nacionalidad-venezuela'] },
  { k: ['afiliados italianos', 'trabajadores italianos', 'italianos afiliados', 'italianos que trabajan', 'cuantos italianos trabajan'], ids: ['afiliados-nacionalidad-italia'] },
  { k: ['afiliados peruanos', 'trabajadores peruanos', 'peruanos afiliados', 'peruanos que trabajan', 'cuantos peruanos trabajan'], ids: ['afiliados-nacionalidad-peru'] },
  { k: ['afiliados chinos', 'trabajadores chinos', 'chinos afiliados', 'chinos que trabajan', 'cuantos chinos trabajan'], ids: ['afiliados-nacionalidad-china'] },
  { k: ['afiliados hondurenos', 'trabajadores hondurenos', 'hondurenos afiliados', 'hondurenos que trabajan', 'cuantos hondurenos trabajan'], ids: ['afiliados-nacionalidad-honduras'] },
  { k: ['afiliados ucranianos', 'trabajadores ucranianos', 'ucranianos afiliados', 'ucranianos que trabajan', 'cuantos ucranianos trabajan'], ids: ['afiliados-nacionalidad-ucrania'] },
  { k: ['afiliados ecuatorianos', 'trabajadores ecuatorianos', 'ecuatorianos afiliados', 'ecuatorianos que trabajan', 'cuantos ecuatorianos trabajan'], ids: ['afiliados-nacionalidad-ecuador'] },
  { k: ['bajas de afiliacion', 'bajas en la seguridad social', 'bajas de la seguridad social', 'cuantas bajas hay en la seguridad social'], ids: ['bajas-afiliacion', 'bajas-afiliacion-fin-contrato', 'bajas-afiliacion-despido', 'bajas-afiliacion-dimision'] },
  { k: ['bajas por dimision', 'dimisiones', 'cuanta gente dimite', 'bajas voluntarias', 'gente que deja su trabajo', 'renuncias al trabajo'], ids: ['bajas-afiliacion-dimision'] },
  { k: ['bajas por despido', 'despidos en la seguridad social', 'cuantos despidos hay', 'numero de despidos', 'despidos al dia'], ids: ['bajas-afiliacion-despido', 'demandas-despido'] },
  { k: ['bajas por fin de contrato', 'fin de contrato temporal', 'contratos temporales que terminan'], ids: ['bajas-afiliacion-fin-contrato'] },
  { k: ['periodo de prueba', 'bajas en periodo de prueba', 'no superar el periodo de prueba', 'despidos en periodo de prueba'], ids: ['bajas-afiliacion-periodo-prueba'] },
  { k: ['fijos discontinuos inactivos', 'fijos discontinuos en inactividad', 'bajas de fijos discontinuos', 'fijos discontinuos que no trabajan'], ids: ['bajas-afiliacion-fijos-discontinuos', 'afiliados-fijos-discontinuos'] },
  { k: ['bajas por jubilacion', 'bajas por paso a pensionista', 'cuantos se jubilan al dia'], ids: ['bajas-afiliacion-jubilacion'] },
  { k: ['mujeres afiliadas', 'afiliadas', 'afiliacion femenina', 'afiliacion de mujeres', 'mujeres en la seguridad social', 'mujeres que cotizan', 'cuantas mujeres cotizan'], ids: ['afiliados-mujeres', 'afiliados-ss'] },
  { k: ['empleadas de hogar', 'empleados de hogar', 'empleadas del hogar', 'empleados del hogar', 'servicio domestico', 'trabajadoras del hogar', 'empleo domestico', 'empleo de hogar', 'empleadas domesticas'], ids: ['afiliados-empleados-hogar'] },
  { k: ['sistema especial agrario', 'afiliados agrario', 'afiliados al agrario', 'afiliados del campo', 'trabajadores del campo', 'jornaleros', 'asalariados del campo', 'regimen agrario'], ids: ['afiliados-agrario'] },
  { k: ['afiliados temporales', 'afiliados con contrato temporal', 'trabajadores temporales', 'temporalidad seguridad social', 'temporalidad de la afiliacion', 'temporalidad segun la seguridad social', 'temporalidad de los afiliados'], ids: ['afiliados-temporales-pct', 'afiliados-temporales', 'temporalidad'] },
  { k: ['cuidadores no profesionales', 'cuidadoras no profesionales', 'cuidadores familiares', 'cuidadoras familiares', 'convenio especial de cuidadores', 'cuidadores de dependientes', 'cuidadores que cotizan'], ids: ['cuidadores-no-profesionales', 'dependencia-cuidados-familiares'] },
  { k: ['cuidadoras mujeres', 'cuantas cuidadoras son mujeres', 'mujeres cuidadoras', 'brecha de genero en los cuidados'], ids: ['cuidadoras-no-profesionales-mujeres-pct', 'cuidadores-no-profesionales'] },
  { k: ['agrario inactivos', 'jornaleros sin actividad', 'periodos de inactividad agrario', 'inactividad del campo'], ids: ['afiliados-agrario-inactivos', 'afiliados-agrario'] },
  { k: ['empleo publico en sanidad', 'sanitarios publicos afiliados', 'trabajadores de la sanidad publica'], ids: ['afiliados-empleo-publico-sanidad'] },
  { k: ['empleo publico en educacion', 'profesores de la publica afiliados', 'trabajadores de la educacion publica'], ids: ['afiliados-empleo-publico-educacion'] },
  { k: ['empleo publico en servicios sociales', 'trabajadores de residencias publicas', 'servicios sociales publicos empleo'], ids: ['afiliados-empleo-publico-servicios-sociales'] },
  { k: ['empleo publico en la administracion general', 'funcionarios de la administracion general afiliados', 'empleo publico en defensa'], ids: ['afiliados-empleo-publico-administracion'] },
  { k: ['trabajadores en erte', 'afiliados en erte', 'personas en erte', 'gente en erte', 'cuantos trabajadores hay en erte', 'cuanta gente hay en erte', 'cuantas personas hay en erte', 'estan en erte'], ids: ['afiliados-erte', 'erte-trabajadores'] },
  { k: ['dias cotizados', 'dias de cotizacion', 'dias cotizados a la seguridad social'], ids: ['dias-cotizados-it-pct', 'dias-cotizados-temporales-pct', 'dias-cotizados-tiempo-parcial-pct', 'dias-cotizados-erte-pct'] },
  { k: ['dias de baja medica', 'dias de baja por enfermedad', 'dias en incapacidad temporal', 'dias cotizados de baja', 'porcentaje de dias de baja'], ids: ['dias-cotizados-it-pct', 'bajas-prevalencia'] },
  { k: ['temporalidad por dias', 'dias cotizados con contrato temporal', 'dias trabajados con contrato temporal'], ids: ['dias-cotizados-temporales-pct'] },
  { k: ['erte por tipo', 'tipos de erte', 'erte por causas economicas', 'erte etop', 'erte por fuerza mayor', 'erte del mecanismo red', 'mecanismo red', 'erte con reduccion de jornada'], ids: ['afiliados-erte-etop', 'afiliados-erte-fuerza-mayor', 'afiliados-erte-mecanismo-red', 'afiliados-erte-reduccion-jornada', 'afiliados-erte'] },
  { k: ['erte por comunidad', 'erte por comunidades', 'trabajadores en erte por comunidad'], ids: ['afiliados-erte'] },
  { k: ['base de cotizacion de las mujeres', 'base de cotizacion mujeres', 'base de cotizacion de los hombres', 'base de cotizacion hombres', 'base de cotizacion por sexo', 'bases de cotizacion por sexo', 'brecha de cotizacion', 'brecha en la base de cotizacion'], ids: ['base-cotizacion-media-mujeres', 'base-cotizacion-media-hombres', 'brecha-salarial'] },
  { k: ['base de cotizacion', 'base media de cotizacion', 'bases de cotizacion', 'base de cotizacion media', 'bases medias de cotizacion', 'cuanto se cotiza de media'], ids: ['base-cotizacion-media', 'base-cotizacion-media-mujeres', 'base-cotizacion-media-hombres'] },
  { k: ['afiliado', 'afiliacion', 'seguridad social', 'empleo', 'trabajador', 'trabajo', 'gente trabajando', 'cotizante'], ids: ['afiliados-ss', 'ocupados', 'tasa-empleo'] },
  { k: ['ocupado', 'persona empleo'], ids: ['ocupados', 'afiliados-ss'] },
  { k: ['tasa empleo'], ids: ['tasa-empleo'] },
  { k: ['salario', 'sueldo', 'nomina', 'salario medio', 'sueldo medio', 'se cobra', 'se gana', 'cobra de media', 'cobran de media', 'gana de media', 'ganan de media', 'cobra un trabajador', 'cobra un espanol'], ids: ['salario-medio', 'salario-medio-epa', 'coste-salarial-trabajador'] },
  { k: ['coste salarial', 'salario trimestral', 'sueldo trimestral'], ids: ['coste-salarial-trabajador'] },
  { k: ['coste de una hora extra', 'cuanto cuesta una hora extra', 'precio de la hora extra', 'coste de las horas extra', 'cuanto se paga la hora extra'], ids: ['coste-hora-extra'] },
  { k: ['indemnizacion media por despido', 'indemnizacion por despido', 'cuanto cobra un despedido', 'indemnizacion media de un despido'], ids: ['indemnizacion-trabajador-despedido', 'coste-despido-trabajador'] },
  { k: ['coste por hora en la hosteleria', 'coste laboral por hora en la hosteleria', 'cuanto cuesta una hora de trabajo en hosteleria'], ids: ['coste-laboral-hora-hosteleria'] },
  { k: ['cuantas horas se trabaja en la construccion', 'horas al mes en la construccion'], ids: ['horas-efectivas-mes-construccion'] },
  { k: ['horas trabajadas en la hosteleria', 'cuantas horas se trabaja en la hosteleria'], ids: ['horas-efectivas-mes-hosteleria'] },
  { k: ['coste laboral en la hosteleria', 'cuanto cuesta un trabajador en hosteleria', 'coste de un trabajador en hosteleria'], ids: ['coste-laboral-trabajador-hosteleria'] },
  { k: ['coste laboral en la industria', 'cuanto cuesta un trabajador en la industria'], ids: ['coste-laboral-trabajador-industria'] },
  { k: ['coste laboral en la construccion', 'cuanto cuesta un trabajador en la construccion'], ids: ['coste-laboral-trabajador-construccion'] },
  { k: ['cotizaciones de la empresa por trabajador', 'cuanto paga la empresa a la seguridad social por trabajador', 'cotizaciones empresariales por trabajador'], ids: ['cotizaciones-empresa-trabajador'] },
  { k: ['coste laboral por hora trabajada en euros', 'cuanto cuesta una hora de trabajo', 'euros por hora trabajada'], ids: ['coste-laboral-hora-euros', 'coste-laboral-hora'] },
  { k: ['coste laboral', 'cuanto cuesta un trabajador', 'coste por trabajador', 'coste de un trabajador para la empresa'], ids: ['coste-laboral-trabajador', 'coste-salarial-trabajador'] },
  { k: ['horas trabajadas', 'horas efectivas', 'cuantas horas se trabaja', 'cuantas horas trabajamos', 'horas trabajadas al mes', 'horas se trabajan', 'cuantas horas se trabajan', 'horas se trabaja'], ids: ['horas-efectivas-mes'] },
  { k: ['tasa de actividad', 'poblacion activa', 'personas activas', 'cuantos activos'], ids: ['tasa-actividad', 'activos'] },
  { k: ['poblacion inactiva', 'inactivos', 'cuantos inactivos'], ids: ['inactivos'] },
  { k: ['numero de parados', 'cuantos parados hay', 'cuantos parados', 'parados epa', 'parados segun la epa'], ids: ['parados-epa', 'paro-registrado'] },
  { k: ['tiempo parcial', 'jornada parcial', 'media jornada', 'trabajo a tiempo parcial', 'trabaja a tiempo parcial', 'trabajan a tiempo parcial'], ids: ['tiempo-parcial-pct', 'parcial-involuntario-pct'] },
  { k: ['parcial no deseado', 'parcialidad involuntaria', 'parcial involuntario', 'no encuentran jornada completa'], ids: ['parcial-involuntario-pct'] },
  { k: ['paro de los extranjeros', 'paro extranjeros', 'paro de inmigrantes', 'paro inmigrantes', 'paro por nacionalidad'], ids: ['tasa-paro-extranjeros', 'tasa-paro-espanoles'] },
  { k: ['paro de los espanoles', 'paro espanoles', 'paro de espanoles', 'paro entre los espanoles'], ids: ['tasa-paro-espanoles'] },
  { k: ['discapacidad', 'discapacitados', 'personas con discapacidad', 'paro discapacidad', 'empleo discapacidad', 'trabajo discapacidad', 'minusvalia', 'diversidad funcional'], ids: ['discapacidad-tasa-paro', 'discapacidad-tasa-empleo', 'discapacidad-tasa-actividad', 'sin-discapacidad-tasa-paro'] },
  { k: ['salario discapacidad', 'sueldo discapacidad', 'brecha salarial discapacidad', 'cobran personas con discapacidad'], ids: ['discapacidad-salario-medio', 'discapacidad-salario-ratio'] },
  { k: ['salario epa', 'salario mensual', 'sueldo mensual', 'sueldo al mes', 'salario al mes', 'cobra al mes', 'se cobra al mes', 'gana al mes', 'se gana al mes', 'cobran al mes', 'ganan al mes', 'al mes de media', 'cada mes de media'], ids: ['salario-medio-epa'] },
  { k: ['salario minimo', 'sueldo minimo', 'smi'], ids: ['salario-minimo'] },
  { k: ['cuanto hay que ganar para estar en el 1 %', 'cuanto gana el 1 % que mas cobra', 'sueldo del 1 % que mas cobra', 'salario del 1 % que mas gana'], ids: ['salario-completo-1-mejor-pagado-hacienda', 'salario-completo-10-mejor-pagado-hacienda'] },
  { k: ['cuanto hay que ganar para estar en el 10 %', 'cuanto gana el 10 % que mas cobra', 'sueldo del 10 % que mas cobra'], ids: ['salario-completo-10-mejor-pagado-hacienda', 'salario-completo-1-mejor-pagado-hacienda'] },
  { k: ['cuanto gana el 10 % que menos cobra', 'sueldo del 10 % que menos cobra'], ids: ['salario-completo-10-peor-pagado-hacienda'] },
  { k: ['salario mediano segun hacienda', 'salario mediano a ano completo'], ids: ['salario-mediano-completo-hacienda'] },
  { k: ['mas de cinco veces el salario minimo', 'cuantos cobran mas de cinco veces el salario minimo'], ids: ['asalariados-mas-5-smi-pct'] },
  { k: ['salario en la banca', 'sueldo en los bancos', 'cuanto se cobra en un banco', 'salario medio en los bancos y seguros'], ids: ['salario-medio-hacienda-finanzas'] },
  { k: ['salario medio segun hacienda', 'salario medio de hacienda', 'salario medio agencia tributaria', 'salario declarado a hacienda', 'cuantos asalariados hay segun hacienda'], ids: ['salario-medio-hacienda', 'asalariados-hacienda'] },
  { k: ['cobran menos del salario minimo', 'cuantos cobran menos del salario minimo', 'menos del salario minimo al ano', 'asalariados por debajo del salario minimo', 'cobran menos del smi'], ids: ['asalariados-menos-smi-pct'] },
  { k: ['salario a ano completo', 'salario medio a ano completo', 'salario medio estimado', 'salario si trabajara todo el ano'], ids: ['salario-anual-completo-hacienda'] },
  { k: ['salario de los extranjeros', 'sueldo de los extranjeros', 'cuanto cobran los extranjeros', 'cuanto ganan los inmigrantes'], ids: ['salario-medio-hacienda-extranjeros', 'salario-medio-hacienda-espanoles'] },
  { k: ['pension media segun hacienda', 'pension media anual cobrada', 'cuantos pensionistas hay segun hacienda'], ids: ['pension-media-hacienda', 'pensionistas-hacienda'] },
  { k: ['cuantas personas cobraron el paro en el ano', 'cuanto se cobra de paro al ano', 'prestacion media de desempleo al ano'], ids: ['desempleados-prestacion-hacienda', 'prestacion-desempleo-media-hacienda'] },
  { k: ['renta', 'renta media', 'ingreso', 'renta persona', 'renta habitante', 'rico', 'riqueza'], ids: ['renta-media', 'renta-hogar'] },
  { k: ['renta hogar', 'ingreso hogar', 'renta familia'], ids: ['renta-hogar', 'renta-media'] },
  { k: ['poblacion', 'habitante', 'vecino', 'censo', 'padron', 'cuanta gente', 'gente vive'], ids: ['poblacion'] },
  { k: ['vivienda', 'piso', 'casa', 'precio vivienda', 'precio piso', 'precio casa', 'comprar casa', 'comprar piso', 'comprar vivienda', 'inmobiliario'], ids: ['precio-vivienda', 'precio-vivienda-m2', 'precio-compraventa-vivienda'] },
  { k: ['precio escriturado', 'precio de compraventa', 'cuanto cuesta una casa', 'cuanto cuesta un piso', 'precio notarial', 'notarios vivienda', 'escrituras vivienda'], ids: ['precio-compraventa-vivienda', 'precio-compraventa-vivienda-m2'] },
  { k: ['precio metro cuadrado', 'metro cuadrado', 'precio m2', 'vivienda metro cuadrado'], ids: ['precio-vivienda-m2', 'alquiler-fotocasa', 'alquiler-idealista'] },
  { k: ['compraventa', 'venta vivienda', 'venta piso', 'venta casa', 'se vende', 'casas vendieron', 'vendieron casas', 'viviendas vendieron', 'vendieron viviendas', 'pisos vendieron', 'vendieron pisos', 'casas venden', 'viviendas venden', 'pisos venden'], ids: ['compraventas-vivienda', 'transacciones-vivienda'] },
  { k: ['transaccion inmobiliaria', 'transacciones vivienda', 'notario', 'notaria', 'viviendas vendidas'], ids: ['transacciones-vivienda', 'compraventas-vivienda'] },
  { k: ['hipoteca', 'hipoteca firmada'], ids: ['hipotecas-vivienda', 'euribor-12m'] },
  { k: ['importe medio hipoteca', 'importe hipoteca', 'cuanto se presta hipoteca', 'cuanto se pide de hipoteca', 'cuanto cuesta una hipoteca', 'hipoteca media', 'media hipoteca', 'cuanto cuesta media hipoteca', 'cuesta media hipoteca', 'capital prestado hipoteca', 'prestamo medio vivienda'], ids: ['importe-medio-hipoteca', 'tipo-hipotecas-nuevas'] },
  { k: ['anos de sueldo', 'anos de renta', 'anos de salario', 'anos sueldo vivienda', 'anos sueldo casa', 'anos sueldo piso', 'accesibilidad vivienda', 'vivienda asequible', 'precio vivienda renta', 'precio vivienda sueldo', 'precio vivienda salario', 'poder comprar casa', 'poder comprar vivienda'], ids: ['vivienda-anos-renta', 'hipoteca-esfuerzo'] },
  { k: ['esfuerzo hipoteca', 'esfuerzo compra', 'esfuerzo comprar', 'cuota hipoteca renta', 'renta hipoteca', 'sueldo hipoteca', 'cuanto se va hipoteca', 'esfuerzo financiero'], ids: ['hipoteca-esfuerzo', 'vivienda-anos-renta'] },
  { k: ['pisos vendidos con perdidas', 'viviendas vendidas con perdidas', 'casas vendidas con perdidas', 'vender piso con perdidas', 'cuantos pisos se venden con perdidas', 'cuantas viviendas se venden con perdidas'], ids: ['pisos-vendidos-con-perdidas-pct', 'revalorizacion-piso-vendido-particulares'] },
  { k: ['revalorizacion de la vivienda', 'revalorizacion de los pisos', 'cuanto se gana al vender un piso', 'cuanto se gana al vender una casa', 'ganancia al vender un piso'], ids: ['revalorizacion-piso-vendido-particulares', 'precio-venta-piso-particulares', 'precio-compra-piso-vendido-particulares'] },
  { k: ['viviendas que venden los particulares', 'pisos que venden los particulares', 'ventas de pisos entre particulares'], ids: ['pisos-vendidos-particulares', 'precio-venta-piso-particulares'] },
  { k: ['rentabilidad del alquiler por provincia', 'rentabilidad alquiler irpf', 'viviendas alquiladas', 'pisos alquilados', 'alquiler en la renta', 'alquiler declarado', 'caseros'], ids: ['rentabilidad-alquiler-irpf', 'viviendas-alquiladas-irpf-pct', 'viviendas-alquiladas-irpf'] },
  { k: ['reclamaciones a los bancos', 'reclamaciones bancarias', 'quejas bancos', 'reclamar al banco', 'reclamaciones banco de espana'], ids: ['reclamaciones-bancos-10mil', 'reclamaciones-bancos'] },
  { k: ['morosidad', 'morosidad hipoteca', 'impago hipoteca', 'hipoteca impagada', 'hipoteca sin pagar', 'dudosidad'], ids: ['hipotecas-morosidad'] },
  { k: ['rentabilidad alquiler', 'rentabilidad vivienda', 'rentabilidad piso', 'rendimiento alquiler', 'rentable alquilar', 'invertir vivienda', 'invertir piso', 'inversion vivienda'], ids: ['alquiler-rentabilidad-bruta'] },
  { k: ['euribor'], ids: ['euribor-12m', 'euribor-12m-diario'] },
  { k: ['irph', 'indice de referencia de prestamos hipotecarios'], ids: ['irph', 'irph-zona-euro'] },
  { k: ['euribor a tres meses', 'euribor 3 meses'], ids: ['euribor-3m'] },
  { k: ['euribor a seis meses', 'euribor 6 meses'], ids: ['euribor-6m'] },
  { k: ['ropa nueva', 'comprar ropa nueva', 'permitirse ropa nueva', 'no pueden permitirse ropa nueva', 'no pueden comprar ropa nueva', 'sustituir la ropa', 'cambiar la ropa estropeada'], ids: ['ropa-nueva-no-puede'] },
  { k: ['dos pares de zapatos', 'comprar zapatos', 'permitirse zapatos', 'no pueden comprar zapatos'], ids: ['zapatos-no-puede'] },
  { k: ['obra nueva', 'vivienda nueva', 'construccion vivienda', 'se construye', 'se construyen', 'viviendas construidas'], ids: ['viviendas-terminadas', 'visados-obra-nueva'] },
  { k: ['viviendas terminadas', 'se terminaron', 'fin de obra', 'viviendas acabadas'], ids: ['viviendas-terminadas'] },
  { k: ['vivienda protegida', 'viviendas protegidas', 'vpo', 'vivienda de proteccion oficial', 'viviendas de proteccion oficial', 'viviendas protegidas terminadas', 'calificaciones definitivas'], ids: ['viviendas-protegidas-terminadas', 'viviendas-protegidas-iniciadas'] },
  { k: ['viviendas protegidas iniciadas', 'vivienda protegida iniciada', 'calificaciones provisionales', 'vpo iniciadas'], ids: ['viviendas-protegidas-iniciadas'] },
  { k: ['vivienda protegida en alquiler', 'viviendas protegidas para alquiler', 'viviendas protegidas en alquiler', 'vivienda protegida de alquiler', 'vpo en alquiler', 'vpo de alquiler'], ids: ['viviendas-protegidas-terminadas-alquiler'] },
  { k: ['vivienda protegida de promotor publico', 'viviendas protegidas de promotor publico', 'vivienda protegida publica', 'promotor publico', 'promocion publica de vivienda'], ids: ['viviendas-protegidas-terminadas-promotor-publico'] },
  { k: ['rehabilitacion protegida', 'rehabilitacion de viviendas', 'viviendas rehabilitadas', 'rehabilitacion de vivienda'], ids: ['rehabilitacion-protegida-viviendas'] },
  { k: ['viviendas libres iniciadas', 'viviendas iniciadas', 'vivienda libre iniciada', 'viviendas empezadas', 'viviendas que se empiezan a construir'], ids: ['viviendas-libres-iniciadas', 'viviendas-protegidas-iniciadas'] },
  { k: ['viviendas libres terminadas', 'vivienda libre terminada'], ids: ['viviendas-libres-terminadas'] },
  { k: ['parque de viviendas', 'parque de vivienda', 'cuantas viviendas hay', 'numero de viviendas', 'total de viviendas', 'parque residencial'], ids: ['parque-viviendas', 'viviendas-principales'] },
  { k: ['viviendas principales', 'vivienda principal', 'residencia habitual'], ids: ['viviendas-principales'] },
  { k: ['precio del suelo', 'precio suelo', 'suelo urbano', 'precio del suelo urbano', 'metro cuadrado de suelo'], ids: ['precio-suelo-urbano', 'transacciones-suelo'] },
  { k: ['compraventas de suelo', 'compraventa de suelo', 'transacciones de suelo', 'ventas de suelo', 'venta de suelo'], ids: ['transacciones-suelo'] },
  { k: ['valor del suelo vendido', 'valor de las transacciones de suelo', 'valor del suelo urbano vendido'], ids: ['valor-transacciones-suelo'] },
  { k: ['superficie de suelo vendida', 'superficie de las transacciones de suelo', 'superficie de suelo urbano vendida', 'suelo vendido'], ids: ['superficie-transacciones-suelo'] },
  { k: ['precio de la vivienda protegida', 'precio vivienda protegida', 'precio de la vpo', 'precio vpo', 'valor tasado de la vivienda protegida'], ids: ['precio-vivienda-protegida-m2'] },
  { k: ['desahucio', 'lanzamiento'], ids: ['desahucios', 'desahucios-alquiler', 'desahucios-hipoteca'] },
  { k: ['okupa', 'okupacion', 'ocupacion ilegal', 'usurpacion', 'ocupacion vivienda', 'casa okupada'], ids: ['usurpaciones', 'ocupacion-ilegal-juicios'] },
  { k: ['piso turistico', 'vivienda turistica', 'apartamento turistico', 'airbnb', 'alquiler turistico', 'vivienda uso turistico'], ids: ['viviendas-turisticas-pct', 'viviendas-turisticas'] },
  { k: ['emancipacion', 'irse casa', 'emancipar', 'independizar', 'independizarse'], ids: ['edad-emancipacion', 'jovenes-con-sus-padres'] },
  { k: ['viven con sus padres', 'viven con los padres', 'en casa de sus padres', 'en casa de los padres', 'jovenes con sus padres'], ids: ['jovenes-con-sus-padres', 'edad-emancipacion'] },
  { k: ['inflacion', 'ipc', 'coste vida', 'precio', 'la vida', 'carestia'], ids: ['ipc-general', 'ipc-subyacente'], weak: true },
  { k: ['inflacion subyacente', 'ipc subyacente', 'subyacente'], ids: ['ipc-subyacente'] },
  { k: ['inflacion de los alimentos frescos', 'precio de los alimentos frescos', 'alimentos frescos', 'alimentos sin elaborar', 'alimentos no elaborados'], ids: ['ipc-alimentos-sin-elaborar'] },
  { k: ['alimentos elaborados', 'inflacion de los alimentos elaborados'], ids: ['ipc-alimentos-elaborados'] },
  { k: ['ipc a impuestos constantes', 'inflacion a impuestos constantes', 'inflacion sin impuestos', 'ipc sin impuestos', 'impuestos constantes'], ids: ['ipc-impuestos-constantes'] },
  { k: ['inflacion sin alimentos ni energia', 'subyacente del bce', 'inflacion sin energia ni alimentos'], ids: ['ipc-sin-alimentos-energia'] },
  { k: ['inflacion de los carburantes', 'ipc de los carburantes', 'ipc carburantes'], ids: ['ipc-carburantes'] },
  { k: ['bienes industriales', 'inflacion de los bienes'], ids: ['ipc-bienes-industriales', 'ipc-bienes-industriales-sin-energia'] },
  { k: ['alimento', 'comida', 'supermercado', 'cesta compra', 'compra', 'alimentacion'], ids: ['ipc-grupo-alimentos'] },
  { k: ['gasto en comida', 'gasto en alimentacion', 'gastan en comida', 'gastan los hogares en comida', 'gasto en el supermercado', 'gasto en la compra', 'consumo de alimentos', 'consumo alimentario', 'panel de consumo', 'que comen los espanoles', 'cuanto se come', 'cuanto aceite se consume'], ids: ['gasto-alimentacion-hogar', 'ipc-grupo-alimentos'] },
  { k: ['sector servicios', 'facturacion servicios', 'ventas servicios', 'cifra de negocios', 'facturacion empresas'], ids: ['cifra-negocios-servicios', 'comercio-minorista'] },
  { k: ['luz', 'electricidad', 'precio luz'], ids: ['cesta-electricidad', 'precio-electricidad', 'precio-luz-pvpc'] },
  { k: ['factura luz', 'recibo luz', 'factura de la luz', 'recibo de la luz', 'factura electrica', 'cuanto se paga de luz', 'cuanto se paga de luz al mes'], ids: ['gasto-luz-hogar', 'precio-luz-hogares', 'cesta-electricidad'] },
  { k: ['omie', 'electricidad omie', 'precio electricidad omie', 'precio luz omie', 'electricidad mayorista', 'mercado mayorista de electricidad', 'precio mayorista de la luz'], ids: ['precio-electricidad'] },
  { k: ['pvpc', 'luz regulada', 'tarifa regulada', 'precio regulado', 'precio de la luz hoy', 'precio luz hoy', 'luz manana', 'precio de la luz manana'], ids: ['precio-luz-pvpc'] },
  { k: ['gasolina', 'carburante', 'combustible'], ids: ['gasolina-95-estaciones', 'gasolina-95', 'cesta-gasolina'] },
  { k: ['diesel', 'gasoil', 'gasoleo'], ids: ['gasoleo-a-estaciones', 'gasoleo-a'] },
  { k: ['aceite', 'aceite oliva'], ids: ['cesta-aceite-oliva', 'aceite-oliva-origen'] },
  { k: ['aceite en origen', 'precio en origen', 'precios en origen', 'cobra el agricultor', 'agricultor', 'almazara', 'del campo a la mesa', 'mercas'], ids: ['aceite-oliva-origen'] },
  { k: ['huevo'], ids: ['cesta-huevos'] },
  { k: ['leche'], ids: ['cesta-leche'] },
  { k: ['pan'], ids: ['cesta-pan'] },
  { k: ['carne'], ids: ['cesta-carne'] },
  { k: ['pescado'], ids: ['cesta-pescado'] },
  { k: ['fruta'], ids: ['cesta-fruta'] },
  { k: ['patata'], ids: ['cesta-patatas'] },
  { k: ['cafe'], ids: ['cesta-cafe'] },
  { k: ['gas', 'gas natural', 'calefaccion'], ids: ['cesta-gas'] },
  { k: ['restaurante', 'bar', 'comer fuera', 'hosteleria'], ids: ['cesta-restaurantes'] },
  { k: ['petroleo', 'brent', 'barril'], ids: ['brent'] },
  { k: ['precio del oro', 'onza de oro', 'cotizacion del oro', 'cuanto vale el oro'], ids: ['oro'] },
  { k: ['bono a 10 anos hoy', 'rentabilidad del bono hoy', 'bono diario'], ids: ['bono-10-anos-diario'] },
  { k: ['debe cada espanol', 'deuda por espanol', 'deuda por habitante', 'deuda por persona', 'tocamos de deuda'], ids: ['deuda-publica-por-habitante', 'deuda-pib'] },
  { k: ['deuda', 'deuda publica', 'debe espana', 'deuda estado'], ids: ['deuda-pib', 'deuda-publica-euros', 'deuda-comunidades-pib'] },
  { k: ['fibra', 'fibra optica', 'llega la fibra', 'banda ancha', 'cobertura de internet', 'internet en mi pueblo', 'ftth', 'internet rapido', '1 gbps', 'gigabit'], ids: ['cobertura-fibra', 'cobertura-1gbps'] },
  { k: ['5g', 'cobertura 5g', 'cobertura movil'], ids: ['cobertura-5g', 'antenas-5g'] },
  { k: ['antenas 5g', 'antenas de movil', 'estaciones base', 'antenas de telefonia'], ids: ['antenas-5g', 'cobertura-5g'] },
  { k: ['gente usa internet', 'gente que usa internet', 'personas usan internet', 'usan internet', 'usa internet', 'usuarios de internet', 'uso de internet', 'internautas', 'navegan por internet', 'conectados a internet'], ids: ['usuarios-internet', 'internet-fijo-100hab'] },
  { k: ['lineas de internet', 'internet contratado', 'conexiones a internet', 'internet en casa', 'lineas de banda ancha', 'banda ancha contratada'], ids: ['internet-fijo-100hab', 'fibra-lineas-pct'] },
  { k: ['fibra contratada', 'lineas de fibra', 'cuantos tienen fibra', 'adsl'], ids: ['fibra-lineas-pct', 'cobertura-fibra'] },
  { k: ['lineas de movil', 'moviles por habitante', 'cuantos moviles', 'telefonia movil', 'lineas moviles'], ids: ['moviles-100hab'] },
  { k: ['portabilidad', 'portabilidades', 'cambiar de compania', 'cambia de compania', 'cambian de compania', 'compania de movil', 'cambia de compania de movil', 'cambian de compania de movil', 'cambiar de compania de movil', 'cambiarse de compania de movil', 'cambio de compania de movil', 'cambiar de operador', 'cambiarse de operador', 'cambio de compania de movil', 'operadores de movil', 'cuota de mercado movil', 'companias telefonicas', 'operadoras', 'movistar', 'vodafone', 'orange'], ids: ['portabilidades-movil', 'moviles-100hab'] },
  { k: ['cuanto cuesta la deuda', 'coste de la deuda', 'tipo medio de la deuda', 'interes de la deuda', 'coste de financiacion del estado'], ids: ['deuda-estado-tipo-medio', 'deuda-estado-coste-emisiones'] },
  { k: ['vida media de la deuda', 'vencimiento de la deuda'], ids: ['deuda-estado-vida-media'] },
  { k: ['quien tiene la deuda', 'quien compra la deuda', 'tenedores de la deuda', 'deuda en manos de extranjeros', 'no residentes', 'deuda del banco de espana', 'compras del bce'], ids: ['deuda-estado-no-residentes', 'deuda-estado-banco-espana'] },
  { k: ['deuda habitante', 'deuda persona', 'deuda cada espanol'], ids: ['deuda-publica-por-habitante'] },
  { k: ['deuda comunidad', 'deuda autonomica', 'deuda autonomia'], ids: ['deuda-comunidades-pib', 'deuda-comunidades-euros'] },
  { k: ['deuda ayuntamiento', 'deuda municipal'], ids: ['deuda-ayuntamientos-euros', 'ayto-deuda-habitante'] },
  { k: ['deficit', 'deficit publico'], ids: ['deficit-pib'] },
  { k: ['pib', 'economia', 'crecimiento', 'crecimiento economico', 'crece economia', 'recesion'], ids: ['pib-variacion-anual', 'pib-per-capita-territorios'] },
  { k: ['pib per capita', 'pib habitante', 'pib persona', 'riqueza habitante'], ids: ['pib-per-capita', 'pib-per-capita-territorios'] },
  { k: ['pension', 'pension media', 'pensionista'], ids: ['pension-media', 'pensiones-numero'] },
  { k: ['jubilacion', 'jubilado', 'pension jubilacion'], ids: ['pension-media-jubilacion', 'pensiones-jubilacion'] },
  { k: ['pension media de viudedad', 'pension media viudedad', 'cuanto se cobra de viudedad', 'cuanto cobra una viuda', 'cuanto cobran las viudas', 'cuantia de la pension de viudedad', 'importe de la pension de viudedad'], ids: ['pension-media-viudedad', 'pensiones-viudedad'] },
  { k: ['viudedad', 'pension de viudedad', 'pensiones de viudedad', 'pension viudedad', 'pensiones viudedad', 'viudas', 'viudos', 'cuantas pensiones de viudedad hay'], ids: ['pensiones-viudedad', 'pension-media-viudedad'] },
  { k: ['pension media de incapacidad permanente', 'pension media incapacidad permanente', 'pension media de incapacidad', 'pension media de invalidez', 'cuanto se cobra de incapacidad permanente', 'cuanto se cobra por incapacidad permanente', 'cuantia de la incapacidad permanente'], ids: ['pension-media-incapacidad-permanente', 'pensiones-incapacidad-permanente'] },
  { k: ['incapacidad permanente', 'pension de incapacidad permanente', 'pensiones de incapacidad permanente', 'pension de incapacidad', 'pensiones de incapacidad', 'pension de invalidez', 'pensiones de invalidez', 'invalidez', 'cuantas pensiones de incapacidad permanente hay'], ids: ['pensiones-incapacidad-permanente', 'pension-media-incapacidad-permanente'] },
  { k: ['pension media de orfandad', 'pension media orfandad', 'cuanto se cobra de orfandad', 'cuantia de la pension de orfandad'], ids: ['pension-media-orfandad', 'pensiones-orfandad'] },
  { k: ['orfandad', 'pension de orfandad', 'pensiones de orfandad', 'pension orfandad', 'cuantas pensiones de orfandad hay'], ids: ['pensiones-orfandad', 'pension-media-orfandad'] },
  { k: ['pension mujeres', 'pension media mujeres', 'pension hombres', 'pension media hombres', 'pension por sexo', 'brecha pensiones', 'brecha de genero pensiones', 'pensiones mujeres hombres', 'cobran las mujeres pension'], ids: ['pension-media-mujeres', 'pension-media-hombres', 'pension-media-jubilacion-mujeres', 'pension-media-jubilacion-hombres'] },
  { k: ['fondo de reserva', 'hucha de las pensiones', 'hucha de pensiones', 'fondo de reserva de la seguridad social', 'cuanto hay en la hucha'], ids: ['fondo-reserva-seguridad-social', 'fondo-reserva-dotaciones-mei'] },
  { k: ['mecanismo de equidad intergeneracional', 'recaudacion del mei', 'dotaciones del mei', 'cuanto recauda el mei'], ids: ['fondo-reserva-dotaciones-mei', 'fondo-reserva-seguridad-social'] },
  { k: ['gasto pension'], ids: ['gasto-pensiones-pib', 'nomina-pensiones'] },
  { k: ['nomina pension', 'nomina de las pensiones', 'al mes en pensiones', 'gasta al mes en pensiones', 'pensiones cada mes', 'cuanto se gasta en pensiones', 'cuanto cuestan las pensiones', 'dinero en pensiones', 'gasto en pensiones al mes', 'pago de pensiones', 'gasto pension en euros'], ids: ['nomina-pensiones', 'gasto-pensiones-pib'] },
  { k: ['impuesto', 'recaudacion', 'recauda hacienda', 'recauda'], ids: ['recaudacion-total', 'presion-fiscal'] },
  { k: ['iva'], ids: ['recaudacion-iva'] },
  { k: ['impuesto de no residentes', 'irnr', 'impuesto sobre la renta de no residentes'], ids: ['recaudacion-irnr'] },
  { k: ['impuesto sobre hidrocarburos', 'impuesto de hidrocarburos', 'impuesto sobre los carburantes', 'recaudacion de los carburantes', 'impuestos de la gasolina'], ids: ['recaudacion-hidrocarburos', 'impuestos-gasolina-litro'] },
  { k: ['consumo de cerveza', 'cuanta cerveza se bebe', 'cuanta cerveza se bebe en espana', 'litros de cerveza'], ids: ['cerveza-consumo'] },
  { k: ['consumo de alcohol', 'cuanto alcohol se bebe en espana', 'consumo de ginebra', 'consumo de whisky', 'consumo de licores'], ids: ['bebidas-espirituosas-consumo', 'cerveza-consumo'] },
  { k: ['cajetillas de tabaco', 'cajetillas vendidas', 'cuanto tabaco se vende', 'ventas de tabaco', 'consumo de tabaco', 'tabaco que se vende'], ids: ['cigarrillos-cajetillas', 'tabaco-liar-consumo'] },
  { k: ['precio del tabaco', 'precio de una cajetilla', 'precio de la cajetilla de tabaco', 'cuanto cuesta una cajetilla', 'cuanto cuesta el tabaco', 'cuanto cuesta un paquete de tabaco'], ids: ['precio-cajetilla-tabaco', 'impuestos-cajetilla-tabaco-pct'] },
  { k: ['impuestos por litro de gasolina', 'cuantos impuestos lleva la gasolina', 'cuanto de la gasolina son impuestos', 'cuantos impuestos se pagan por la gasolina'], ids: ['impuestos-gasolina-pct', 'impuestos-gasolina-litro'] },
  { k: ['cuantos impuestos lleva el gasoleo', 'cuantos impuestos lleva el diesel', 'impuestos del gasoleo', 'impuestos del diesel'], ids: ['impuestos-gasoleo-pct', 'impuestos-gasoleo-litro'] },
  { k: ['precio medio de un coche nuevo', 'precio de un coche nuevo', 'cuanto cuesta un coche nuevo', 'cuanto cuesta un coche', 'precio medio de los coches'], ids: ['precio-coche-nuevo-sin-impuestos'] },
  { k: ['impuesto de matriculacion'], ids: ['impuesto-matriculacion-medio-pct', 'coches-sin-impuesto-matriculacion-pct'] },
  { k: ['subida del sueldo de quienes siguen trabajando', 'cuanto sube el sueldo de quien sigue trabajando', 'cuanto sube el sueldo de los que siguen', 'subida del salario de quienes siguen trabajando'], ids: ['subida-sueldo-siguen-trabajando'] },
  { k: ['cuantos asalariados cambian de comunidad', 'asalariados que cambian de comunidad', 'cuantos trabajadores cambian de comunidad', 'movilidad laboral', 'movilidad geografica'], ids: ['llegan-asalariados-otra-comunidad', 'asalariados-cambian-comunidad-pct', 'asalariados-cambian-provincia-pct'] },
  { k: ['asalariados que cambian de provincia', 'cuantos trabajadores cambian de provincia'], ids: ['asalariados-cambian-provincia-pct'] },
  { k: ['cuantos empiezan a cobrar un salario', 'personas que empiezan a cobrar un salario', 'nuevos asalariados'], ids: ['nuevos-asalariados-hacienda', 'nuevos-asalariados-hacienda-pct'] },
  { k: ['cuantos dejan de ser asalariados', 'asalariados que dejan de serlo'], ids: ['dejan-ser-asalariados-pct'] },
  { k: ['impuesto del tabaco', 'impuesto sobre el tabaco', 'recaudacion del tabaco', 'cuanto recauda el tabaco'], ids: ['recaudacion-tabaco'] },
  { k: ['impuesto del alcohol', 'impuesto sobre el alcohol', 'impuesto sobre la cerveza'], ids: ['recaudacion-alcohol', 'recaudacion-cerveza'] },
  { k: ['impuesto sobre la electricidad', 'impuesto de la electricidad', 'impuesto electrico'], ids: ['recaudacion-electricidad'] },
  { k: ['impuesto sobre los envases de plastico', 'impuesto al plastico', 'impuesto de los envases'], ids: ['recaudacion-envases-plastico'] },
  { k: ['impuesto sobre las primas de seguros', 'impuesto de los seguros'], ids: ['recaudacion-primas-seguros'] },
  { k: ['recaudacion por aranceles', 'cuanto se recauda en aranceles', 'recaudacion de aranceles', 'impuesto sobre el trafico exterior', 'derechos de aduana'], ids: ['recaudacion-trafico-exterior'] },
  { k: ['tasa tobin', 'impuesto sobre las transacciones financieras'], ids: ['recaudacion-transacciones-financieras'] },
  { k: ['tasa google', 'cuanto recauda la tasa google', 'recaudacion de la tasa google', 'impuesto sobre los servicios digitales', 'impuesto digital'], ids: ['recaudacion-servicios-digitales'] },
  { k: ['impuesto sobre el juego', 'impuesto del juego', 'impuesto sobre las apuestas'], ids: ['recaudacion-juego'] },
  { k: ['impuestos medioambientales del estado', 'impuesto sobre la produccion de electricidad', 'impuesto sobre la generacion electrica'], ids: ['recaudacion-medioambientales'] },
  { k: ['irpf'], ids: ['recaudacion-irpf'] },
  { k: ['irpf medio', 'irpf de media', 'cuanto se paga de irpf', 'cuanto se paga de renta', 'cuanto pagamos de irpf', 'irpf por declarante', 'irpf por declaracion', 'cuota media del irpf', 'irpf cada declarante', 'paga de irpf cada declarante', 'irpf por cada declarante'], ids: ['irpf-medio-declarante', 'recaudacion-irpf'] },
  { k: ['incendios', 'incendios forestales', 'hectareas quemadas', 'superficie quemada', 'cuanto se ha quemado', 'fuegos forestales'], ids: ['superficie-quemada'] },
  { k: ['zona inundable', 'zonas inundables', 'gente en zona inundable', 'viven en zona inundable', 'vive en zona inundable', 'vivo en zona inundable', 'cuanta gente vive en zona inundable', 'poblacion en zona inundable', 'riesgo de inundacion'], ids: ['poblacion-zona-inundable', 'poblacion-zona-inundable-500'] },
  { k: ['indemnizaciones por terremotos', 'danos por terremotos', 'expedientes por terremotos', 'consorcio por terremotos', 'pago el consorcio por terremotos'], ids: ['ccs-terremotos-indemnizaciones', 'ccs-terremotos-expedientes'] },
  { k: ['indemnizaciones por temporales', 'danos por temporales', 'expedientes por temporales', 'temporales de viento', 'consorcio por temporales', 'pago el consorcio por temporales'], ids: ['ccs-temporales-indemnizaciones', 'ccs-temporales-expedientes'] },
  { k: ['terremotos', 'terremoto', 'seismos', 'seismo', 'sismos', 'cuantos terremotos', 'actividad sismica', 'temblores'], ids: ['terremotos-magnitud-3'] },
  { k: ['fondos de recuperacion', 'fondos next generation', 'plan de recuperacion', 'prtr', 'mrr', 'mecanismo de recuperacion', 'fondos ngeu'], ids: ['fondos-recuperacion-territorio', 'fondos-recuperacion-por-habitante', 'fondos-recuperacion-obligaciones', 'fondos-recuperacion-beneficiarios'] },
  { k: ['electricos matriculados', 'enchufables', 'hibridos enchufables', 'vehiculo electrico', 'venta coches electricos'], ids: ['turismos-enchufables-pct', 'turismos-electricos-pct', 'turismos-enchufables-matriculados'] },
  { k: ['puntualidad', 'retrasos tren', 'trenes puntuales', 'retraso cercanias', 'retrasos cercanias', 'rodalies', 'puntualidad renfe', 'puntualidad ave', 'trenes con retraso'], ids: ['puntualidad-cercanias', 'puntualidad-ave-larga-distancia', 'puntualidad-media-distancia'] },
  { k: ['vacuna de la gripe', 'vacunacion de la gripe', 'vacunados de la gripe', 'vacuna gripe', 'vacunacion gripe', 'gripe mayores', 'gripe en mayores de 65', 'mayores vacunados de la gripe', 'se vacunan de la gripe', 'vacunan de la gripe', 'mayores se vacunan de la gripe', 'se vacuna de la gripe'], ids: ['vacunacion-gripe-65'] },
  { k: ['vacunacion', 'vacunas', 'vacuna sarampion', 'cobertura vacunal', 'vacunados', 'triple virica', 'papiloma', 'vph'], ids: ['vacunacion-sarampion-1', 'vacunacion-sarampion-2', 'vacunacion-dtp3', 'vacunacion-vph-13-chicas', 'vacunacion-vph'] },
  { k: ['fondos de cohesion', 'fondos feder', 'fondo social europeo', 'fondos europeos 2021-2027', 'fondos europeos de mi comunidad', 'ejecucion de fondos europeos', 'feder'], ids: ['fondos-cohesion-pagado-pct', 'fondos-cohesion-pagado'] },
  { k: ['eurobarometro', 'confianza en la ue', 'confianza en europa', 'confianza en el gobierno', 'confianza en el parlamento', 'satisfaccion con la democracia', 'imagen de la ue', 'que opinan los espanoles de europa'], ids: ['confianza-ue', 'confianza-gobierno', 'confianza-parlamento', 'imagen-ue-positiva', 'satisfaccion-democracia', 'rumbo-pais-correcto'] },
  { k: ['dinero que espana recibe de la ue', 'dinero que recibe espana de la ue', 'ingresos de la ue en la balanza de pagos'], ids: ['balanza-ingresos-ue', 'balanza-flujos-ue'] },
  { k: ['dinero que espana paga a la ue', 'dinero que paga espana a la ue', 'pagos a la ue en la balanza de pagos'], ids: ['balanza-pagos-ue', 'balanza-flujos-ue'] },
  { k: ['saldo del dinero que va y viene de la ue', 'flujos con la ue en la balanza de pagos'], ids: ['balanza-flujos-ue', 'balanza-ingresos-ue', 'balanza-pagos-ue'] },
  { k: ['cuantos bancos hay', 'numero de bancos', 'numero de entidades de credito', 'cuantas entidades de credito hay'], ids: ['numero-entidades-credito', 'numero-bancos-espanoles', 'numero-sucursales-bancos-extranjeros', 'numero-entidades-deposito'] },
  { k: ['cuantas camas de uci hay', 'camas de uci', 'camas de cuidados intensivos', 'plazas de uci'], ids: ['camas-uci-100mil'] },
  { k: ['cuantos psiquiatras hay', 'psiquiatras', 'numero de psiquiatras'], ids: ['psiquiatras-100mil'] },
  { k: ['cuantos pediatras hay', 'pediatras', 'numero de pediatras'], ids: ['pediatras-100mil'] },
  { k: ['cuantos medicos de familia hay', 'medicos de familia', 'medicos de cabecera'], ids: ['medicos-familia-100mil'] },
  { k: ['cuantos policias hay', 'numero de policias', 'policias por habitante'], ids: ['policias-100mil'] },
  { k: ['cuantos jueces hay', 'numero de jueces', 'jueces por habitante'], ids: ['jueces-100mil'] },
  { k: ['tarjetas revolving', 'interes de las tarjetas', 'tipo de interes de las tarjetas', 'tae de las tarjetas'], ids: ['tipo-tarjetas-credito'] },
  { k: ['presupuesto de la ue', 'contribuyente neto', 'cuanto aporta espana a la ue', 'cuanto recibe espana de la ue', 'saldo con la ue', 'fondos europeos', 'dinero de europa', 'next generation'], ids: ['ue-saldo-presupuesto', 'ue-saldo-con-ngeu', 'ue-gasto-espana', 'ue-ngeu-espana', 'ue-aportacion-espana'] },
  { k: ['sueldo del alcalde', 'sueldo alcalde', 'cuanto cobra el alcalde', 'cuanto gana el alcalde', 'salario del alcalde', 'sueldo de los alcaldes', 'alcaldes que mas cobran'], ids: ['sueldo-alcalde'] },
  { k: ['proyeccion de poblacion', 'proyecciones de poblacion', 'cuantos seremos', 'poblacion en 2050', 'poblacion futura', 'cuantos habitantes habra'], ids: ['poblacion', 'mayores-65-pct'] },
  { k: ['cine', 'espectadores de cine', 'ir al cine', 'entradas de cine', 'salas de cine'], ids: ['cine-espectadores', 'cine-cuota-espanola'] },
  { k: ['cine espanol', 'peliculas espanolas', 'cuota del cine espanol'], ids: ['cine-cuota-espanola', 'cine-espectadores'] },
  { k: ['libros', 'libros publicados', 'libros editados', 'isbn', 'editoriales', 'titulos publicados'], ids: ['libros-editados'] },
  { k: ['museos', 'visitantes de museos', 'visitas a museos'], ids: ['museos-visitantes'] },
  { k: ['gasto en cultura', 'gasto cultural', 'presupuesto de cultura', 'dinero para cultura'], ids: ['gasto-cultura-ccaa-habitante'] },
  { k: ['licencias federadas', 'federados', 'deporte federado', 'deportistas federados', 'federaciones deportivas', 'licencias deportivas'], ids: ['licencias-federadas', 'licencias-federadas-por-mil'] },
  { k: ['gasoleo agricola', 'gasoleo b', 'gasoil agricola'], ids: ['consumo-gasoleo-agricola'] },
  { k: ['gasoleo de calefaccion', 'gasoleo c', 'gasoil de calefaccion', 'consumo de gasoleo de calefaccion'], ids: ['consumo-gasoleo-calefaccion'] },
  { k: ['queroseno', 'combustible de aviacion', 'combustible de aviones', 'keroseno'], ids: ['consumo-queroseno-aviacion'] },
  { k: ['butano', 'bombonas de butano', 'propano', 'gases licuados del petroleo', 'glp'], ids: ['consumo-glp-envasado', 'consumo-glp'] },
  { k: ['fueloleo', 'fuel oil', 'combustible de barcos'], ids: ['consumo-fueloleos'] },
  { k: ['consumo de petroleo', 'productos petroliferos', 'cuanto petroleo consume espana'], ids: ['consumo-productos-petroliferos'] },
  { k: ['reservas de petroleo', 'reservas estrategicas de petroleo', 'existencias de petroleo'], ids: ['existencias-petroleo'] },
  { k: ['consumo de gasolina', 'consumo de gasoleo', 'consumo de carburantes', 'consumo de combustible', 'litros de gasolina', 'cuanta gasolina se vende', 'venta de carburantes', 'diesel vendido'], ids: ['consumo-gasolina', 'consumo-gasoleo-a'] },
  { k: ['renta agraria', 'cuanto ganan los agricultores', 'ingresos del campo', 'renta del campo', 'beneficio agrario'], ids: ['renta-agraria'] },
  { k: ['precio de la tierra', 'precio de la hectarea', 'cuanto vale una hectarea', 'precio del suelo rustico', 'tierra agricola', 'tierras de cultivo'], ids: ['precio-tierra'] },
  { k: ['cerdos', 'porcino', 'granjas de cerdos', 'cabaña porcina', 'cuantos cerdos hay'], ids: ['cabezas-porcino'] },
  { k: ['vacas', 'vacuno', 'bovino', 'cabaña ganadera', 'ganado', 'ganaderia', 'cuantas vacas hay'], ids: ['cabezas-bovino', 'cabezas-porcino', 'cabezas-ovino', 'cabezas-caprino'] },
  { k: ['ovejas', 'ovino', 'pastoreo'], ids: ['cabezas-ovino', 'cabezas-caprino'] },
  { k: ['cabras', 'caprino'], ids: ['cabezas-caprino', 'cabezas-ovino'] },
  { k: ['cuota de renovables', 'renovables sobre el consumo de energia', 'renovables en el consumo final'], ids: ['renovables'] },
  { k: ['numero de viviendas turisticas', 'cuantas viviendas turisticas', 'cuantos pisos turisticos'], ids: ['viviendas-turisticas', 'viviendas-turisticas-pct'] },
  { k: ['numero de huelgas', 'huelgas convocadas', 'cuantas huelgas'], ids: ['huelgas-numero', 'huelgas-jornadas', 'huelgas-participantes'] },
  { k: ['numero de residencias', 'cuantas residencias', 'centros residenciales'], ids: ['residencias-centros', 'residencias-plazas'] },
  { k: ['puntos de recarga', 'cargadores', 'electrolineras', 'recargar el coche', 'cargar el coche electrico', 'donde cargar el coche', 'recarga rapida', 'puntos de carga'], ids: ['puntos-recarga', 'puntos-recarga-100mil', 'puntos-recarga-rapida'] },
  { k: ['autoconsumo', 'placas solares', 'paneles solares', 'autoconsumo solar', 'placas en el tejado', 'autoconsumo fotovoltaico'], ids: ['autoconsumo-fotovoltaico', 'autoconsumo-fotovoltaico-hab', 'autoconsumo-fotovoltaico-energia'] },
  { k: ['consumo de electricidad', 'consumo electrico', 'demanda electrica', 'demanda de electricidad', 'cuanta electricidad se consume', 'electricidad por habitante'], ids: ['demanda-electrica', 'demanda-electrica-hab'] },
  { k: ['consumo de gas', 'consumo de gas natural', 'cuanto gas se consume', 'gas para generar electricidad', 'ciclos combinados'], ids: ['consumo-gas-natural', 'consumo-gas-generacion'] },
  { k: ['importaciones de gas', 'de donde viene el gas', 'gas de argelia', 'gas ruso', 'gas de estados unidos', 'gnl', 'gas natural licuado'], ids: ['importaciones-gas', 'consumo-gas-natural'] },
  { k: ['importaciones de petroleo', 'importaciones de crudo', 'de donde viene el petroleo', 'petroleo crudo', 'crudo importado', 'quien vende petroleo a espana'], ids: ['importaciones-crudo'] },
  { k: ['baja laboral', 'bajas laborales', 'baja medica', 'bajas medicas', 'incapacidad temporal', 'absentismo', 'de baja', 'bajas por enfermedad'], ids: ['bajas-prevalencia', 'bajas-incidencia', 'bajas-duracion'] },
  { k: ['presion fiscal', 'carga fiscal', 'carga tributaria'], ids: ['presion-fiscal', 'esfuerzo-fiscal'] },
  { k: ['esfuerzo fiscal', 'indice de frank'], ids: ['esfuerzo-fiscal', 'presion-fiscal'] },
  { k: ['cotizaciones sociales', 'cotizaciones', 'seguridad social que paga la empresa', 'cotizaciones de la empresa', 'cotizaciones de los trabajadores'], ids: ['presion-fiscal-cotizaciones', 'cotizaciones-empresas-pib', 'cotizaciones-trabajadores-pib'] },
  { k: ['iva sobre el pib', 'iva pib'], ids: ['iva-pib', 'recaudacion-iva'] },
  { k: ['irpf sobre el pib', 'impuestos sobre la renta', 'impuesto sobre la renta'], ids: ['impuestos-renta-personas-pib', 'recaudacion-irpf'] },
  { k: ['impuesto de sociedades sobre el pib', 'impuesto sobre beneficios'], ids: ['impuesto-sociedades-pib', 'recaudacion-sociedades'] },
  { k: ['gasto publico'], ids: ['gasto-publico-pib'] },
  { k: ['gasto defensa', 'defensa', 'gasto militar'], ids: ['gasto-defensa-pib'] },
  { k: ['ayuda al desarrollo', 'ayuda oficial al desarrollo', 'aod', 'cooperacion al desarrollo', 'cooperacion internacional', 'ayuda exterior', '0,7', '0 7'], ids: ['aod-rnb-pct', 'aod-euros'] },
  { k: ['salud percibida', 'buena salud', 'estado de salud', 'como se siente la gente de salud', 'salud de la poblacion', 'cuanta gente tiene buena salud'], ids: ['salud-percibida-buena'] },
  { k: ['gasto sanidad', 'gasto sanitario'], ids: ['gasto-sanidad-pib', 'gasto-sanitario-ccaa-habitante'] },
  { k: ['gasto sanitario por habitante', 'gasto sanitario por comunidad', 'gasto en sanidad por habitante', 'cuanto gasta en sanidad', 'cuanto se gasta en sanidad'], ids: ['gasto-sanitario-ccaa-habitante', 'gasto-sanitario-ccaa-pib'] },
  { k: ['recetas', 'receta medica', 'medicamentos', 'gasto farmaceutico', 'gasto en farmacia', 'farmacia', 'envases de medicamentos'], ids: ['recetas-gasto', 'recetas-gasto-habitante', 'recetas-envases', 'recetas-gasto-envase'] },
  { k: ['gasto educacion', 'gasto educativo'], ids: ['gasto-educacion-pib'] },
  { k: ['criminalidad', 'delincuencia', 'delito', 'crimen', 'inseguridad', 'seguridad', 'infraccion penal'], ids: ['criminalidad-tasa', 'criminalidad-infracciones'] },
  { k: ['robo', 'atraco', 'robo violencia'], ids: ['criminalidad-robos-violencia', 'criminalidad-robos-domicilios'] },
  { k: ['robo casa', 'robo vivienda', 'robo domicilio', 'robo piso'], ids: ['criminalidad-robos-domicilios'] },
  { k: ['robo coche', 'robo vehiculo'], ids: ['criminalidad-vehiculos'] },
  { k: ['hurto', 'carterista'], ids: ['criminalidad-hurtos'] },
  { k: ['homicidio', 'asesinato'], ids: ['criminalidad-homicidios', 'homicidios'] },
  { k: ['violacion', 'agresion sexual'], ids: ['criminalidad-violaciones', 'criminalidad-sexual'] },
  { k: ['delito sexual'], ids: ['criminalidad-sexual'] },
  { k: ['droga', 'trafico droga', 'narcotrafico'], ids: ['criminalidad-drogas'] },
  { k: ['corrupcion', 'casos de corrupcion', 'juicios por corrupcion', 'condenas por corrupcion', 'corruptos', 'cohecho', 'malversacion', 'prevaricacion', 'trafico de influencias'], ids: ['corrupcion-acusados', 'corrupcion-sentencias', 'corrupcion-condenas-pct'] },
  { k: ['condenados', 'condenas', 'personas condenadas', 'sentencias condenatorias', 'penados', 'registro de penados'], ids: ['condenados-tasa'] },
  { k: ['ciberataque', 'incidente de ciberseguridad'], ids: ['incibe-incidentes'] },
  { k: ['fraude online', 'fraude por internet'], ids: ['incibe-fraude'] },
  { k: ['phishing'], ids: ['incibe-phishing'] },
  { k: ['ransomware', 'secuestro digital'], ids: ['incibe-ransomware'] },
  { k: ['sistema vulnerable'], ids: ['incibe-sistemas-vulnerables'] },
  { k: ['017', 'consultas al 017', 'linea 017', 'linea de ayuda 017'], ids: ['incibe-consultas-017'] },
  // En un empate, el indicador concreto («phishing», «017»…) va antes que el organismo.
  { k: ['incibe', 'ciberseguridad'], ids: ['incibe-incidentes', 'incibe-fraude', 'incibe-phishing', 'incibe-ransomware', 'incibe-sistemas-vulnerables', 'incibe-consultas-017'] },
  { k: ['ciberdelincuencia', 'estafa', 'ciberdelito', 'estafa internet'], ids: ['criminalidad-ciber'] },
  { k: ['turista', 'turismo'], ids: ['turistas-extranjeros', 'turistas-internacionales', 'gasto-turistico', 'pernoctaciones-hoteleras'] },
  { k: ['visitante', 'visitantes internacionales', 'excursionistas'], ids: ['turistas-internacionales', 'turistas-extranjeros', 'gasto-turistico'] },
  { k: ['viajes de los espanoles', 'cuantos viajes', 'viajan los espanoles', 'personas que viajan', 'irse de vacaciones', 'viajes de los residentes', 'turismo de residentes'], ids: ['viajes-residentes', 'personas-viajeras'] },
  { k: ['hotel', 'pernoctacion', 'ocupacion hotelera', 'noche hotel'], ids: ['pernoctaciones-hoteleras', 'ocupacion-hotelera', 'viajeros-hoteles'] },
  { k: ['precio hotel', 'habitacion hotel', 'cuanto cuesta hotel', 'tarifa hotel'], ids: ['precio-habitacion-hotel', 'precios-hoteleros'] },
  { k: ['inmigrante', 'inmigracion', 'extranjero', 'nacido extranjero', 'migrante', 'migracion'], ids: ['poblacion-nacida-extranjero', 'nacidos-extranjero', 'poblacion-extranjera-pct', 'saldo-migratorio', 'migracion-exterior'] },
  { k: ['nacionalidad extranjera', 'extranjeros', 'poblacion extranjera', 'porcentaje de extranjeros', 'extranjeros por provincia'], ids: ['poblacion-extranjera-pct', 'poblacion-nacionalidad-extranjera', 'poblacion-nacida-extranjero'] },
  { k: ['cuantos extranjeros', 'cuantos extranjeros hay', 'numero de extranjeros', 'cuantos extranjeros viven', 'personas con nacionalidad extranjera', 'extranjeros viven en espana'], ids: ['poblacion-nacionalidad-extranjera', 'poblacion-extranjera-pct'] },
  { k: ['cuantos espanoles hay', 'cuantos espanoles somos', 'numero de espanoles', 'personas con nacionalidad espanola', 'poblacion con nacionalidad espanola', 'poblacion espanola', 'tienen nacionalidad espanola'], ids: ['poblacion-nacionalidad-espanola', 'poblacion'] },
  { k: ['pateras', 'patera', 'cayucos', 'cayuco', 'llegadas en patera', 'llegadas irregulares', 'inmigracion irregular', 'inmigrantes irregulares', 'migrantes llegados', 'llegada de migrantes', 'llegadas a canarias', 'ruta canaria'], ids: ['llegadas-irregulares', 'llegadas-irregulares-canarias'] },
  { k: ['asilo', 'refugiado', 'refugiados', 'proteccion internacional', 'solicitantes de asilo', 'peticiones de asilo', 'solicitudes de asilo'], ids: ['solicitudes-asilo', 'asilo-reconocimiento-pct', 'solicitudes-asilo-100mil'] },
  { k: ['inmigrantes llegaron', 'inmigrantes llegan', 'cuantos inmigrantes llegan', 'cuantos inmigrantes vienen', 'inmigrantes vinieron', 'inmigrantes vienen', 'llegadas de inmigrantes', 'llegan a vivir a espana', 'vienen a vivir a espana', 'inmigraciones', 'llegadas desde el extranjero', 'llegadas del extranjero', 'llegadas extranjero', 'llegan mas inmigrantes', 'recibe mas inmigrantes', 'reciben mas inmigrantes', 'llegan del extranjero mas'], ids: ['inmigraciones-exterior', 'migracion-exterior', 'llegadas-irregulares'] },
  { k: ['llegan del extranjero', 'saldo migratorio', 'cuantos llegan', 'cuantos se van', 'emigracion', 'emigrante'], ids: ['migracion-exterior', 'saldo-migratorio', 'espanoles-extranjero'] },
  { k: ['espanol en el extranjero', 'espanoles fuera', 'espanoles extranjero', 'pere', 'espanoles residentes extranjero'], ids: ['espanoles-extranjero'] },
  { k: ['hogar', 'hogares', 'cuantos hogares', 'familia', 'personas por hogar', 'tamano hogar'], ids: ['hogares', 'tamano-hogar', 'hogares-unipersonales-pct'], weak: true },
  { k: ['familias numerosas', 'familia numerosa', 'cuantas familias numerosas', 'titulos de familia numerosa'], ids: ['familias-numerosas'] },
  { k: ['vive solo', 'viven solos', 'hogar unipersonal', 'una persona hogar', 'soledad'], ids: ['hogares-unipersonales-pct', 'personas-viven-solas'] },
  { k: ['cuanta gente vive sola', 'cuantas personas viven solas', 'cuantos viven solos', 'personas viven solas', 'gente vive sola', 'personas que viven solas'], ids: ['personas-viven-solas', 'hogares-unipersonales-pct'] },
  { k: ['bodas', 'matrimonios', 'cuanta gente se casa', 'edad para casarse', 'a que edad se casan'], ids: ['nupcialidad', 'matrimonios', 'divorcios-tasa', 'edad-primer-matrimonio'] },
  { k: ['divorcios', 'divorcio', 'se divorcian'], ids: ['divorcios-tasa', 'divorcios', 'nupcialidad'] },
  { k: ['edad madre', 'edad maternidad', 'a que edad se tienen hijos'], ids: ['edad-media-maternidad', 'fecundidad'] },
  { k: ['nacimiento', 'nace', 'nacen', 'nacieron', 'bebe', 'nino nace', 'ninos nacen', 'ninos nacieron', 'bebes nacieron'], ids: ['nacimientos', 'natalidad'] },
  { k: ['natalidad'], ids: ['natalidad', 'nacimientos'] },
  { k: ['aborto', 'abortos', 'interrupcion voluntaria del embarazo', 'interrupciones voluntarias del embarazo', 'interrupcion del embarazo', 'ive'], ids: ['ive-tasa'] },
  { k: ['hijo mujer', 'fecundidad', 'hijo'], ids: ['fecundidad'] },
  { k: ['defuncion', 'muerte', 'fallecido', 'fallecimiento', 'muere', 'mueren', 'murieron', 'murio', 'fallecieron', 'mortalidad'], ids: ['defunciones'] },
  { k: ['muertes por alzheimer', 'mueren de alzheimer', 'alzheimer', 'parkinson'], ids: ['muertes-nervioso', 'muertes-mentales'] },
  { k: ['muertes por demencia', 'mueren de demencia', 'demencia'], ids: ['muertes-mentales', 'muertes-nervioso'] },
  { k: ['muertes por diabetes', 'mueren de diabetes'], ids: ['muertes-endocrinas'] },
  { k: ['muertes por accidentes', 'mueren en accidentes', 'muertes por causas externas', 'muertes violentas'], ids: ['muertes-causas-externas', 'muertes-trafico'] },
  { k: ['muertes por cancer', 'mueren de cancer', 'murieron de cancer', 'murieron por cancer', 'cancer', 'tumores', 'causas de muerte', 'de que se muere'], ids: ['muertes-cancer', 'muertes-circulatorio', 'muertes-respiratorio'] },
  { k: ['suicidio', 'suicidios', 'suicidas', 'muertes por suicidio', 'tasa de suicidio', 'se suicidan', 'conducta suicida'], ids: ['muertes-suicidio'] },
  { k: ['infarto', 'ictus', 'enfermedades del corazon', 'enfermedades cardiovasculares', 'muertes por el corazon'], ids: ['muertes-circulatorio'] },
  { k: ['neumonia', 'epoc', 'enfermedades respiratorias'], ids: ['muertes-respiratorio'] },
  { k: ['exceso de mortalidad', 'exceso de muertes', 'sobremortalidad', 'momo', 'mueren mas de lo normal'], ids: ['exceso-mortalidad'] },
  { k: ['muertes por calor', 'muertos por calor', 'ola de calor', 'calor mata', 'mortalidad por calor', 'golpe de calor'], ids: ['muertes-calor'] },
  { k: ['muertes por frio', 'muertos por frio', 'ola de frio', 'mortalidad por frio'], ids: ['muertes-frio'] },
  { k: ['esperanza vida'], ids: ['esperanza-vida'] },
  { k: ['intereses de la deuda publica', 'intereses de la deuda', 'gasto en intereses', 'pago de intereses', 'cuanto pagamos de intereses', 'carga de intereses'], ids: ['intereses-deuda-pib', 'deuda-pib'] },
  { k: ['posicion de inversion internacional', 'posicion inversora', 'cuanto debe espana al exterior', 'deuda con el exterior'], ids: ['posicion-inversion-internacional-pib', 'deuda-externa-pib'] },
  { k: ['deuda externa', 'deuda exterior'], ids: ['deuda-externa-pib', 'posicion-inversion-internacional-pib'] },
  { k: ['inversion extranjera', 'inversion extranjera directa', 'inversion de fuera', 'capital extranjero'], ids: ['inversion-extranjera-directa'] },
  { k: ['agricultura ecologica', 'cultivo ecologico', 'produccion ecologica', 'superficie ecologica'], ids: ['superficie-ecologica-pct'] },
  { k: ['espacios protegidos', 'territorio protegido', 'red natura', 'natura 2000', 'espacios naturales protegidos'], ids: ['espacios-protegidos-pct'] },
  { k: ['pesca', 'capturas de pesca', 'pescado capturado', 'cuanto se pesca'], ids: ['capturas-pesca'] },
  { k: ['cosecha de cereales', 'cosecha', 'cereales'], ids: ['cosecha-cereales'] },
  { k: ['cosecha de trigo', 'trigo', 'cuanto trigo', 'produccion de trigo'], ids: ['cosecha-trigo'] },
  { k: ['cosecha de cebada', 'cebada'], ids: ['cosecha-cebada'] },
  { k: ['cosecha de maiz', 'produccion de maiz'], ids: ['cosecha-maiz'] },
  { k: ['cosecha de arroz', 'produccion de arroz'], ids: ['cosecha-arroz'] },
  { k: ['cosecha de patatas', 'produccion de patatas'], ids: ['cosecha-patatas'] },
  { k: ['remolacha', 'remolacha azucarera'], ids: ['cosecha-remolacha'] },
  { k: ['girasol', 'pipas de girasol', 'cosecha de girasol'], ids: ['cosecha-girasol'] },
  { k: ['cosecha de aceitunas', 'cosecha de aceituna', 'aceitunas', 'cosecha de aceite', 'cosecha de olivas'], ids: ['cosecha-aceitunas'] },
  { k: ['vendimia', 'cosecha de uva', 'uva cosechada'], ids: ['cosecha-uva'] },
  { k: ['cosecha de naranjas', 'naranjas', 'citricos', 'cosecha de citricos'], ids: ['cosecha-citricos'] },
  { k: ['cosecha de tomates', 'cosecha de tomate', 'produccion de tomate'], ids: ['cosecha-tomates'] },
  { k: ['cosecha de fruta', 'produccion de fruta'], ids: ['cosecha-fruta'] },
  { k: ['produccion de carne', 'carne de cerdo producida', 'produccion de carne de cerdo', 'produccion porcina', 'mataderos'], ids: ['carne-porcino', 'carne-aves', 'carne-bovino'] },
  { k: ['produccion de carne de vacuno', 'produccion de ternera'], ids: ['carne-bovino'] },
  { k: ['produccion de carne de cordero', 'produccion de cordero'], ids: ['carne-ovino'] },
  { k: ['produccion de pollo', 'produccion de carne de pollo'], ids: ['carne-aves'] },
  { k: ['produccion de leche', 'leche recogida', 'cuanta leche se produce'], ids: ['leche-recogida'] },
  { k: ['acuicultura', 'piscifactorias', 'pescado de granja'], ids: ['acuicultura'] },
  { k: ['pescado desembarcado', 'desembarques de pescado', 'pescado que llega a puerto'], ids: ['desembarques-pesca'] },
  { k: ['barcos de pesca', 'flota pesquera', 'cuantos barcos de pesca hay'], ids: ['flota-pesquera', 'flota-pesquera-potencia'] },
  { k: ['fertilizantes', 'abonos', 'abonos nitrogenados', 'uso de fertilizantes'], ids: ['fertilizantes-nitrogeno', 'fertilizantes-fosforo'] },
  { k: ['consumo de energia', 'energia consumida', 'consumo energetico'], ids: ['consumo-energia-final', 'consumo-energia-final-hab'] },
  { k: ['energia por habitante', 'energia por persona', 'consumo de energia por habitante'], ids: ['consumo-energia-final-hab', 'consumo-energia-final'] },
  { k: ['cuanta energia consume', 'cuanta energia se consume', 'energia consume espana', 'consumo total de energia'], ids: ['consumo-energia-final', 'consumo-energia-final-hab'] },
  { k: ['gasto por alumno', 'cuanto cuesta un alumno', 'gasto educativo por alumno', 'inversion por alumno'], ids: ['gasto-por-alumno', 'gasto-por-universitario'] },
  { k: ['gasto por universitario', 'cuanto cuesta un universitario', 'gasto por estudiante universitario'], ids: ['gasto-por-universitario'] },
  { k: ['alta tecnologia', 'sectores de alta tecnologia', 'empleo en alta tecnologia', 'ocupados en alta tecnologia', 'sector tecnologico', 'empleo tecnologico'], ids: ['ocupados-alta-tecnologia', 'ocupados-alta-tecnologia-pct', 'empresas-alta-tecnologia', 'cifra-negocios-alta-tecnologia'] },
  { k: ['empresas de alta tecnologia', 'empresas tecnologicas', 'facturacion de la alta tecnologia'], ids: ['empresas-alta-tecnologia', 'cifra-negocios-alta-tecnologia', 'ocupados-alta-tecnologia'] },
  { k: ['exportaciones de alta tecnologia', 'exportaciones tecnologicas', 'productos de alta tecnologia', 'comercio de alta tecnologia', 'tasa de cobertura de alta tecnologia'], ids: ['exportaciones-alta-tecnologia', 'tasa-cobertura-alta-tecnologia'] },
  { k: ['biotecnologia', 'i d en biotecnologia', 'gasto en biotecnologia', 'investigadores en biotecnologia', 'sector biotecnologico'], ids: ['gasto-id-biotecnologia', 'personal-id-biotecnologia', 'investigadores-biotecnologia'] },
  { k: ['sector tic', 'sector de las tic', 'tecnologias de la informacion', 'empleo en el sector tic', 'ocupados en el sector tic', 'sector informatico', 'sector digital', 'empleo en informatica', 'telecomunicaciones e informatica'], ids: ['ocupados-sector-tic', 'empresas-sector-tic', 'cifra-negocios-sector-tic', 'valor-anadido-sector-tic'] },
  { k: ['empresas tic', 'empresas del sector tic', 'empresas de informatica', 'facturacion del sector tic', 'cifra de negocios del sector tic', 'valor anadido del sector tic'], ids: ['empresas-sector-tic', 'cifra-negocios-sector-tic', 'valor-anadido-sector-tic', 'ocupados-sector-tic'] },
  { k: ['salarios del sector tic', 'sueldos del sector tic', 'cuanto se cobra en el sector tic', 'sueldo de un informatico', 'salario en informatica', 'coste salarial del sector tic'], ids: ['coste-salarial-mes-sector-tic', 'coste-salarial-hora-sector-tic'] },
  { k: ['produccion de bienes tic', 'fabricacion de electronica', 'produccion de electronica', 'industria electronica'], ids: ['produccion-bienes-tic'] },
  { k: ['comercio exterior de bienes tic', 'exportaciones de bienes tic', 'importaciones de bienes tic', 'exportaciones de electronica', 'importaciones de electronica', 'saldo comercial tic', 'deficit comercial tic'], ids: ['saldo-comercial-bienes-tic', 'exportaciones-bienes-tic', 'importaciones-bienes-tic'] },
  { k: ['i d del sector tic', 'i d en el sector tic', 'investigacion en el sector tic', 'gasto en i d del sector tic', 'investigadores del sector tic'], ids: ['gasto-id-sector-tic', 'personal-id-sector-tic', 'investigadores-sector-tic', 'empresas-id-sector-tic'] },
  { k: ['especialistas tic', 'especialistas en tic', 'empresas con informaticos', 'empresas con especialistas tic', 'empresas que emplean informaticos'], ids: ['empresas-especialistas-tic-pct'] },
  { k: ['microempresas', 'digitalizacion de las microempresas', 'microempresas digitalizadas', 'tic en las microempresas', 'empresas de menos de 10 empleados', 'microempresas con internet'], ids: ['microempresas-internet-pct', 'microempresas-web-pct', 'microempresas-cloud-pct', 'microempresas-ia-pct'] },
  { k: ['microempresas con especialistas en tic', 'microempresas con informaticos', 'especialistas tic en las microempresas'], ids: ['microempresas-especialistas-tic-pct', 'microempresas-internet-pct'] },
  { k: ['microempresas con fibra', 'microempresas con conexion fija', 'microempresas con internet movil', 'microempresas con banda ancha movil', 'conexion a internet de las microempresas'], ids: ['microempresas-conexion-fija-pct', 'microempresas-banda-ancha-movil-pct', 'microempresas-internet-pct'] },
  { k: ['microempresas con pagina web', 'microempresas con web', 'microempresas en redes sociales'], ids: ['microempresas-web-pct', 'microempresas-medios-sociales-pct'] },
  { k: ['microempresas con inteligencia artificial', 'microempresas que usan inteligencia artificial', 'microempresas que usan ia', 'ia en las microempresas', 'microempresas en la nube'], ids: ['microempresas-ia-pct', 'microempresas-cloud-pct'] },
  { k: ['empresas con pagina web', 'empresas con web', 'empresas que tienen pagina web', 'empresas con sitio web'], ids: ['empresas-web-pct', 'empresas-medios-sociales-pct'] },
  { k: ['empresas en redes sociales', 'empresas que usan redes sociales', 'empresas con redes sociales', 'redes sociales en las empresas', 'medios sociales en las empresas'], ids: ['empresas-medios-sociales-pct', 'empresas-web-pct'] },
  { k: ['empresas que permiten teletrabajar', 'empresas que permiten el teletrabajo', 'empresas con teletrabajo', 'teletrabajo en las empresas'], ids: ['empresas-teletrabajo-pct'] },
  { k: ['empresas en la nube', 'empresas que usan la nube', 'cloud computing', 'computacion en la nube', 'servicios en la nube', 'empresas con cloud'], ids: ['empresas-cloud-pct'] },
  { k: ['empresas que analizan datos', 'analitica de datos', 'analisis de datos en las empresas', 'big data en las empresas', 'empresas que usan big data'], ids: ['empresas-analitica-datos-pct'] },
  { k: ['empresas con erp', 'empresas que usan erp', 'erp', 'programa de gestion integral', 'programas de gestion de las empresas'], ids: ['empresas-erp-pct', 'empresas-crm-pct'] },
  { k: ['empresas con crm', 'empresas que usan crm', 'crm', 'programa de gestion de clientes'], ids: ['empresas-crm-pct', 'empresas-erp-pct'] },
  { k: ['software libre', 'codigo abierto', 'software de codigo abierto', 'empresas que usan software libre', 'open source'], ids: ['empresas-software-libre-pct'] },
  { k: ['empresas con internet de 1 gb', 'velocidad de internet de las empresas', 'internet de las empresas', 'empresas con fibra'], ids: ['empresas-fibra-1gb-pct'] },
  { k: ['movil de empresa', 'dispositivo movil de empresa', 'portatil de empresa', 'personal con movil de empresa', 'empleados con movil de empresa'], ids: ['personal-dispositivo-movil-pct'] },
  { k: ['dias de teletrabajo', 'dias de teletrabajo por semana', 'cuantos dias se teletrabaja', 'dias teletrabajando'], ids: ['dias-teletrabajo-semana', 'empresas-teletrabajo-pct'] },
  { k: ['mujeres especialistas tic', 'mujeres informaticas', 'empresas con mujeres informaticas', 'mujeres en las tic', 'mujeres en tecnologia'], ids: ['empresas-mujeres-especialistas-tic-pct'] },
  { k: ['redes sociales', 'usan redes sociales', 'usa redes sociales', 'uso de redes sociales', 'gente en redes sociales'], ids: ['redes-sociales-pct', 'mensajeria-instantanea-pct'] },
  { k: ['ia generativa', 'inteligencia artificial generativa', 'personas que usan inteligencia artificial', 'gente que usa inteligencia artificial'], ids: ['ia-generativa-pct', 'ia-generativa-trabajo-pct'] },
  { k: ['revpar', 'revpar de los hoteles', 'revpar hotelero', 'ingresos por habitacion', 'ingresos por habitacion disponible', 'ingresos de los hoteles por habitacion'], ids: ['ingresos-habitacion-hotel'] },
  { k: ['mujeres en el congreso', 'mujeres en el parlamento', 'diputadas', 'mujeres diputadas', 'mujeres en las cortes', 'mujeres en el senado'], ids: ['mujeres-parlamento-pct', 'mujeres-gobierno-pct'] },
  { k: ['gasto en inteligencia artificial', 'gasto en ia', 'gasto de las empresas en inteligencia artificial', 'cuanto gastan las empresas en ia', 'inversion en inteligencia artificial'], ids: ['gasto-ia-empresas', 'empresas-ia-pct'] },
  { k: ['digitalizacion de las empresas', 'digitalizacion empresarial', 'empresas digitalizadas', 'tic en las empresas'], ids: ['empresas-ia-pct', 'empresas-cloud-pct', 'empresas-especialistas-tic-pct', 'empresas-web-pct', 'empresas-venden-internet-pct'] },
  { k: ['i d de las empresas', 'gasto en i d de las empresas', 'investigacion de las empresas', 'investigacion en las empresas'], ids: ['gasto-id-empresas-pib', 'investigadores-empresas'] },
  { k: ['i d de las universidades', 'investigacion en las universidades', 'investigadores universitarios', 'investigadores en la universidad'], ids: ['gasto-id-universidades-pib', 'investigadores-universidades'] },
  { k: ['quien paga la i d', 'quien financia la i d', 'quien financia la investigacion', 'quien paga la investigacion', 'financiacion de la i d', 'financiacion de la investigacion'], ids: ['financiacion-id-empresas-pct', 'financiacion-id-administracion-pct', 'financiacion-id-extranjero-pct'] },
  { k: ['investigacion basica', 'investigacion aplicada', 'desarrollo experimental'], ids: ['investigacion-basica-pct', 'investigacion-aplicada-pct', 'desarrollo-experimental-pct'] },
  { k: ['presupuesto publico de i d', 'presupuesto publico de investigacion', 'presupuesto del estado para investigacion', 'cuanto gasta el estado en investigacion', 'cuanto invierte el gobierno en investigacion', 'gbard'], ids: ['presupuesto-id-publico', 'presupuesto-id-publico-pib'] },
  { k: ['investigacion militar', 'i d de defensa', 'investigacion en defensa'], ids: ['presupuesto-id-defensa-pct'] },
  { k: ['investigacion espacial', 'i d espacial'], ids: ['presupuesto-id-espacio-pct'] },
  { k: ['investigacion sanitaria', 'investigacion en salud', 'investigacion medica'], ids: ['presupuesto-id-salud-pct'] },
  { k: ['cuanto venden las empresas', 'cuanto facturan las empresas', 'facturacion de las empresas espanolas', 'ventas de las empresas segun hacienda'], ids: ['ventas-empresas-hacienda', 'ventas-empresas-hacienda-real-variacion'] },
  { k: ['ventas de la hosteleria segun hacienda', 'cuanto venden las empresas de hosteleria', 'ventas de las empresas de hosteleria'], ids: ['ventas-empresas-hacienda-hosteleria'] },
  { k: ['ventas de las empresas de la construccion', 'cuanto venden las constructoras', 'ventas de las constructoras'], ids: ['ventas-empresas-hacienda-construccion'] },
  { k: ['trabajadores de las empresas segun hacienda', 'cuantos trabajadores tienen las empresas'], ids: ['trabajadores-empresas-hacienda'] },
  { k: ['salario medio de la hosteleria segun hacienda', 'salario en las empresas de hosteleria', 'salario de las empresas de hosteleria'], ids: ['salario-empresas-hacienda-hosteleria'] },
  { k: ['salario medio en las empresas segun hacienda', 'salario medio del trimestre'], ids: ['salario-empresas-hacienda'] },
  { k: ['margen de las empresas sobre sus ventas', 'margen sobre ventas', 'margenes empresariales', 'margen empresarial', 'observatorio de margenes', 'cuanto ganan las empresas por cada 100 euros'], ids: ['margen-contable-empresas', 'margen-iva-empresas'] },
  { k: ['margen de los supermercados', 'margenes de los supermercados', 'beneficio de los supermercados', 'beneficios de los supermercados', 'margen del supermercado', 'margenes del supermercado', 'beneficio del supermercado', 'beneficios del supermercado'], ids: ['margen-contable-supermercados'] },
  { k: ['margen de las gasolineras', 'margenes de las gasolineras', 'beneficio de las gasolineras', 'beneficios de las gasolineras', 'margen de las petroleras en las gasolineras', 'margenes de las petroleras en las gasolineras', 'beneficio de las petroleras en las gasolineras', 'beneficios de las petroleras en las gasolineras'], ids: ['margen-contable-gasolineras'] },
  { k: ['margen de las electricas', 'margenes de las electricas', 'beneficio de las electricas', 'beneficios de las electricas', 'margen de las companias electricas', 'margenes de las companias electricas', 'beneficio de las companias electricas', 'beneficios de las companias electricas', 'margen de las energeticas', 'margenes de las energeticas', 'beneficio de las energeticas', 'beneficios de las energeticas'], ids: ['margen-contable-electricidad-gas'] },
  { k: ['margen de la hosteleria', 'margenes de la hosteleria', 'beneficio de la hosteleria', 'beneficios de la hosteleria', 'margen de los bares y restaurantes', 'margenes de los bares y restaurantes', 'beneficio de los bares y restaurantes', 'beneficios de los bares y restaurantes', 'margen de los hoteles', 'margenes de los hoteles', 'beneficio de los hoteles', 'beneficios de los hoteles'], ids: ['margen-contable-hosteleria'] },
  { k: ['margen de las constructoras', 'margenes de las constructoras', 'beneficio de las constructoras', 'beneficios de las constructoras', 'margen del construccion', 'margenes del construccion', 'beneficio del construccion', 'beneficios del construccion'], ids: ['margen-contable-construccion'] },
  { k: ['margen de las aerolineas', 'margenes de las aerolineas', 'beneficio de las aerolineas', 'beneficios de las aerolineas'], ids: ['margen-contable-aerolineas'] },
  { k: ['margen de las inmobiliarias', 'margenes de las inmobiliarias', 'beneficio de las inmobiliarias', 'beneficios de las inmobiliarias'], ids: ['margen-contable-inmobiliarias'] },
  { k: ['margen de las farmaceuticas', 'margenes de las farmaceuticas', 'beneficio de las farmaceuticas', 'beneficios de las farmaceuticas', 'margen de los laboratorios farmaceuticos', 'margenes de los laboratorios farmaceuticos', 'beneficio de los laboratorios farmaceuticos', 'beneficios de los laboratorios farmaceuticos'], ids: ['margen-contable-farmacia'] },
  { k: ['margen de los fabricantes de alimentos', 'margenes de los fabricantes de alimentos', 'beneficio de los fabricantes de alimentos', 'beneficios de los fabricantes de alimentos', 'margen de la industria alimentaria', 'margenes de la industria alimentaria', 'beneficio de la industria alimentaria', 'beneficios de la industria alimentaria'], ids: ['margen-contable-alimentacion'] },
  { k: ['margen de los telecos', 'margenes de los telecos', 'beneficio de los telecos', 'beneficios de los telecos', 'margen de las empresas de telecomunicaciones', 'margenes de las empresas de telecomunicaciones', 'beneficio de las empresas de telecomunicaciones', 'beneficios de las empresas de telecomunicaciones', 'margen de las operadoras de telefonia', 'margenes de las operadoras de telefonia', 'beneficio de las operadoras de telefonia', 'beneficios de las operadoras de telefonia'], ids: ['margen-contable-telecomunicaciones'] },
  { k: ['margen de las refinerias', 'margenes de las refinerias', 'beneficio de las refinerias', 'beneficios de las refinerias', 'margen de las petroleras', 'margenes de las petroleras', 'beneficio de las petroleras', 'beneficios de las petroleras'], ids: ['margen-contable-refino'] },
  { k: ['margen de las ett', 'margenes de las ett', 'beneficio de las ett', 'beneficios de las ett', 'margen de las empresas de trabajo temporal', 'margenes de las empresas de trabajo temporal', 'beneficio de las empresas de trabajo temporal', 'beneficios de las empresas de trabajo temporal'], ids: ['margen-contable-ett'] },
  { k: ['impuesto de patrimonio', 'impuesto sobre el patrimonio', 'impuesto del patrimonio', 'impuesto a los ricos', 'recaudacion del impuesto de patrimonio', 'cuanto se recauda por el impuesto de patrimonio'], ids: ['impuesto-patrimonio-importe', 'pagan-impuesto-patrimonio', 'impuesto-patrimonio-medio'] },
  { k: ['cuantos ricos hay', 'cuantos ricos hay en espana', 'cuantos millonarios hay', 'cuantos millonarios hay en espana', 'grandes fortunas', 'grandes patrimonios', 'numero de ricos', 'numero de millonarios'], ids: ['declarantes-patrimonio', 'declarantes-patrimonio-mas-6-millones', 'declarantes-patrimonio-mas-30-millones'] },
  { k: ['cuantos pagan el impuesto de patrimonio', 'cuanta gente paga el impuesto de patrimonio', 'quien paga el impuesto de patrimonio'], ids: ['pagan-impuesto-patrimonio', 'declarantes-patrimonio'] },
  { k: ['en que invierten los ricos', 'en que tienen el dinero los ricos', 'donde tienen el dinero los ricos', 'patrimonio de los ricos'], ids: ['patrimonio-declarado-empresas-no-cotizadas-pct', 'patrimonio-declarado-inmuebles-pct', 'patrimonio-declarado-fondos-pct'] },
  { k: ['criptomonedas', 'criptomonedas declaradas', 'bitcoin declarado', 'criptomonedas declaradas a hacienda'], ids: ['patrimonio-declarado-criptomonedas', 'declarantes-patrimonio-criptomonedas'] },
  { k: ['empresas con beneficios', 'empresas que ganan dinero', 'empresas en perdidas', 'cuantas empresas tienen beneficios', 'cuantas empresas ganan dinero', 'cuantas empresas tienen perdidas'], ids: ['sociedades-con-beneficios-pct', 'perdidas-declaradas-sociedades'] },
  { k: ['cuanto pagan las empresas de impuestos', 'impuestos que pagan las empresas', 'tipo efectivo del impuesto de sociedades', 'tipo efectivo de sociedades', 'tipo efectivo de las empresas'], ids: ['impuesto-sociedades-sobre-beneficio-pct', 'impuesto-sociedades-importe', 'recaudacion-sociedades'] },
  { k: ['beneficios de los bancos y aseguradoras', 'beneficio total de las empresas', 'beneficios totales de las empresas'], ids: ['beneficio-declarado-sociedades', 'beneficio-declarado-sociedades-finanzas'] },
  { k: ['declaraciones de la renta', 'cuantas declaraciones de la renta', 'cuantos hacen la declaracion de la renta', 'cuanta gente hace la declaracion de la renta'], ids: ['declaraciones-renta', 'declaraciones-renta-a-pagar-pct', 'declaraciones-renta-a-devolver-pct'] },
  { k: ['cuantos no pagan irpf', 'cuanta gente no paga irpf', 'quien no paga irpf'], ids: ['declaraciones-renta-sin-impuesto-pct'] },
  { k: ['devolucion de la renta', 'devoluciones de la renta', 'cuanto devuelve hacienda', 'devolucion media de la renta'], ids: ['media-renta-a-devolver', 'importe-renta-a-devolver', 'declaraciones-renta-a-devolver-pct'] },
  { k: ['cuantos tienen plan de pensiones', 'cuanta gente tiene plan de pensiones', 'aportacion media a planes de pensiones', 'aportaciones a planes de pensiones'], ids: ['declarantes-planes-pensiones', 'aportacion-media-plan-pensiones', 'aportaciones-planes-pensiones-renta'] },
  { k: ['cuantos caseros hay', 'cuantos caseros hay en espana', 'caseros particulares', 'cuanto ganan los caseros'], ids: ['declarantes-alquileres-renta', 'ingreso-medio-alquileres-renta', 'ingresos-alquileres-renta'] },
  { k: ['afiliados a sindicatos', 'cuantos afiliados tienen los sindicatos', 'cuota sindical', 'cuotas sindicales', 'cuanta gente paga un sindicato'], ids: ['declarantes-cuota-sindical', 'cuota-sindical-media', 'cuotas-sindicales-renta'] },
  { k: ['deduccion por maternidad'], ids: ['declarantes-deduccion-maternidad', 'deduccion-maternidad-importe'] },
  { k: ['deduccion por familia numerosa', 'deduccion familia numerosa'], ids: ['declarantes-deduccion-familia-numerosa', 'deduccion-familia-numerosa-importe'] },
  { k: ['pension de alimentos', 'pension de alimentos a los hijos', 'pension alimenticia'], ids: ['pension-alimentos-media-hijos', 'declarantes-pension-alimentos-hijos'] },
  { k: ['cuantos declaran iva', 'cuantos declaran el iva', 'declarantes de iva', 'declarantes del iva'], ids: ['declarantes-iva', 'declarantes-iva-empresas', 'declarantes-iva-profesionales'] },
  { k: ['autonomos en modulos', 'cuantos autonomos hay en modulos', 'autonomos por modulos', 'regimen de modulos'], ids: ['declarantes-iva-modulos'] },
  { k: ['recargo de equivalencia'], ids: ['recargo-equivalencia-iva'] },
  { k: ['devoluciones de iva', 'devolucion de iva', 'iva devuelto', 'devolucion del iva'], ids: ['iva-devuelto'] },
  { k: ['iva reducido', 'ventas con iva reducido'], ids: ['ventas-iva-reducido-pct', 'ventas-iva-superreducido-pct', 'ventas-iva-general-pct'] },
  { k: ['iva superreducido', 'ventas con iva superreducido'], ids: ['ventas-iva-superreducido-pct', 'ventas-iva-reducido-pct'] },
  { k: ['beneficios de las grandes empresas', 'cuentas de las grandes empresas', 'resultados de las empresas este trimestre'], ids: ['beneficio-ordinario-grandes-empresas-variacion', 'resultado-bruto-grandes-empresas-variacion', 'valor-anadido-grandes-empresas-variacion'] },
  { k: ['investigadores', 'cuantos investigadores', 'cientificos', 'personal investigador'], ids: ['investigadores', 'gasto-id-pib'] },
  { k: ['patentes', 'solicitudes de patente', 'patentes europeas'], ids: ['patentes-europeas'] },
  { k: ['anos de vida saludable', 'anos con buena salud', 'esperanza de vida saludable', 'esperanza de vida en buena salud'], ids: ['anos-vida-saludable', 'esperanza-vida'] },
  { k: ['muertes evitables', 'mortalidad evitable', 'muertes prevenibles'], ids: ['mortalidad-evitable', 'mortalidad-tratable'] },
  { k: ['mortalidad tratable', 'muertes tratables'], ids: ['mortalidad-tratable', 'mortalidad-evitable'] },
  { k: ['compras por internet', 'compran por internet', 'comprar por internet', 'compras online', 'comercio electronico', 'compra por internet', 'gente compra por internet', 'compra online'], ids: ['compras-internet-pct'] },
  { k: ['personas sin hogar', 'sin hogar', 'sinhogar', 'sin techo', 'personas sin techo', 'indigentes', 'gente que duerme en la calle', 'albergues', 'cuantas personas sin hogar hay'], ids: ['personas-sin-hogar-alojadas'] },
  { k: ['empresas innovadoras', 'innovacion en las empresas', 'empresas que innovan', 'cuantas empresas innovan', 'innovacion empresarial'], ids: ['empresas-innovadoras-pct'] },
  { k: ['empresas que usan inteligencia artificial', 'inteligencia artificial en las empresas', 'empresas usan inteligencia artificial', 'empresas que usan ia', 'empresas usan ia', 'uso de la ia en las empresas', 'ia en las empresas', 'empresas con ia'], ids: ['empresas-ia-pct'] },
  { k: ['empresas que venden por internet', 'empresas venden por internet', 'empresas que venden online', 'ventas por internet de las empresas', 'comercio electronico de las empresas', 'empresas con comercio electronico'], ids: ['empresas-venden-internet-pct'] },
  { k: ['ventas por comercio electronico', 'cuanto venden las empresas por internet', 'facturacion por comercio electronico', 'ventas online de las empresas', 'importe del comercio electronico'], ids: ['ventas-comercio-electronico-empresas', 'ventas-comercio-electronico-pct'] },
  { k: ['empresas que compran por internet', 'empresas compran por internet', 'compras por internet de las empresas', 'empresas que compran online'], ids: ['empresas-compran-internet-pct'] },
  { k: ['gasto en ciberseguridad', 'gasto en seguridad informatica', 'gasto de las empresas en ciberseguridad', 'cuanto gastan las empresas en ciberseguridad', 'seguridad informatica de las empresas'], ids: ['gasto-seguridad-tic-empresas'] },
  { k: ['ipca', 'inflacion armonizada', 'ipc armonizado', 'inflacion europea de espana'], ids: ['ipca-general', 'ipc-general'] },
  { k: ['precios de importacion', 'precios de las importaciones', 'precios del comercio exterior'], ids: ['precios-importacion', 'precios-exportacion'] },
  { k: ['precios de exportacion', 'precios de las exportaciones'], ids: ['precios-exportacion'] },
  { k: ['cifra de negocios de la industria', 'ventas de la industria', 'facturacion de la industria', 'facturacion industrial'], ids: ['cifra-negocios-industria'] },
  { k: ['produccion de la construccion', 'actividad de la construccion', 'como va la construccion'], ids: ['produccion-construccion', 'viviendas-terminadas'] },
  { k: ['confianza empresarial', 'confianza de los empresarios', 'confianza de las empresas', 'optimismo empresarial'], ids: ['confianza-empresarial'] },
  { k: ['esperanza de vida a los 65', 'esperanza de vida a los 65 anos', 'esperanza de vida con 65', 'cuanto vive uno que cumple 65', 'anos de vida a los 65'], ids: ['esperanza-vida-65'] },
  { k: ['mortalidad infantil', 'mueren bebes', 'muertes de bebes', 'bebes que mueren', 'ninos que mueren antes de un ano'], ids: ['mortalidad-infantil'] },
  { k: ['tasa de mortalidad', 'tasa bruta de mortalidad', 'muertes por cada mil habitantes', 'muertes por mil habitantes'], ids: ['tasa-mortalidad', 'defunciones'] },
  { k: ['saldo vegetativo', 'crecimiento vegetativo', 'mas muertes que nacimientos', 'nacen menos de los que mueren', 'mueren mas de los que nacen'], ids: ['saldo-vegetativo', 'nacimientos', 'defunciones'] },
  { k: ['tasa de dependencia', 'dependencia demografica', 'ratio de dependencia'], ids: ['tasa-dependencia'] },
  { k: ['madre extranjera', 'madres extranjeras', 'nacidos de madre extranjera', 'bebes de madre extranjera', 'hijos de madres extranjeras', 'nacen de madre extranjera', 'nacen de madres extranjeras', 'ninos nacen de madre extranjera'], ids: ['nacidos-madre-extranjera-pct'] },
  { k: ['nacionalidad espanola', 'nacionalizaciones', 'nacionalidades concedidas', 'obtienen la nacionalidad', 'se nacionalizan', 'cuantos se nacionalizan', 'nacionalidades se conceden', 'cuantas nacionalidades', 'se conceden nacionalidades'], ids: ['nacionalidades-concedidas'] },
  // Nacionalidad concedida por país o zona de origen (tanda 71): la clave más larga gana a «obtienen la nacionalidad».
  { k: ['sudamericanos obtienen la nacionalidad', 'sudamericanos que obtienen la nacionalidad', 'nacionalidad espanola a sudamericanos', 'nacionalidad concedida a sudamericanos', 'nacionalidades concedidas a sudamericanos', 'sudamericanos nacionalizados', 'sudamericanos se nacionalizan'], ids: ['nacionalidades-sudamericanos'] },
  { k: ['centroamericanos obtienen la nacionalidad', 'centroamericanos que obtienen la nacionalidad', 'nacionalidad espanola a centroamericanos', 'nacionalidad concedida a centroamericanos', 'nacionalidades concedidas a centroamericanos', 'centroamericanos nacionalizados', 'centroamericanos se nacionalizan'], ids: ['nacionalidades-centroamericanos'] },
  { k: ['africanos obtienen la nacionalidad', 'africanos que obtienen la nacionalidad', 'nacionalidad espanola a africanos', 'nacionalidad concedida a africanos', 'nacionalidades concedidas a africanos', 'africanos nacionalizados', 'africanos se nacionalizan'], ids: ['nacionalidades-africanos'] },
  { k: ['asiaticos obtienen la nacionalidad', 'asiaticos que obtienen la nacionalidad', 'nacionalidad espanola a asiaticos', 'nacionalidad concedida a asiaticos', 'nacionalidades concedidas a asiaticos', 'asiaticos nacionalizados', 'asiaticos se nacionalizan'], ids: ['nacionalidades-asiaticos'] },
  { k: ['europeos obtienen la nacionalidad', 'europeos que obtienen la nacionalidad', 'nacionalidad espanola a europeos', 'nacionalidad concedida a europeos', 'nacionalidades concedidas a europeos', 'europeos nacionalizados', 'europeos se nacionalizan'], ids: ['nacionalidades-europeos-ue'] },
  { k: ['marroquies obtienen la nacionalidad', 'marroquies que obtienen la nacionalidad', 'nacionalidad espanola a marroquies', 'nacionalidad concedida a marroquies', 'nacionalidades concedidas a marroquies', 'marroquies nacionalizados', 'marroquies se nacionalizan'], ids: ['nacionalidades-marroquies'] },
  { k: ['colombianos obtienen la nacionalidad', 'colombianos que obtienen la nacionalidad', 'nacionalidad espanola a colombianos', 'nacionalidad concedida a colombianos', 'nacionalidades concedidas a colombianos', 'colombianos nacionalizados', 'colombianos se nacionalizan'], ids: ['nacionalidades-colombianos'] },
  { k: ['venezolanos obtienen la nacionalidad', 'venezolanos que obtienen la nacionalidad', 'nacionalidad espanola a venezolanos', 'nacionalidad concedida a venezolanos', 'nacionalidades concedidas a venezolanos', 'venezolanos nacionalizados', 'venezolanos se nacionalizan'], ids: ['nacionalidades-venezolanos'] },
  { k: ['hondurenos obtienen la nacionalidad', 'hondurenos que obtienen la nacionalidad', 'nacionalidad espanola a hondurenos', 'nacionalidad concedida a hondurenos', 'nacionalidades concedidas a hondurenos', 'hondurenos nacionalizados', 'hondurenos se nacionalizan'], ids: ['nacionalidades-hondurenos'] },
  { k: ['peruanos obtienen la nacionalidad', 'peruanos que obtienen la nacionalidad', 'nacionalidad espanola a peruanos', 'nacionalidad concedida a peruanos', 'nacionalidades concedidas a peruanos', 'peruanos nacionalizados', 'peruanos se nacionalizan'], ids: ['nacionalidades-peruanos'] },
  { k: ['cubanos obtienen la nacionalidad', 'cubanos que obtienen la nacionalidad', 'nacionalidad espanola a cubanos', 'nacionalidad concedida a cubanos', 'nacionalidades concedidas a cubanos', 'cubanos nacionalizados', 'cubanos se nacionalizan'], ids: ['nacionalidades-cubanos'] },
  { k: ['ecuatorianos obtienen la nacionalidad', 'ecuatorianos que obtienen la nacionalidad', 'nacionalidad espanola a ecuatorianos', 'nacionalidad concedida a ecuatorianos', 'nacionalidades concedidas a ecuatorianos', 'ecuatorianos nacionalizados', 'ecuatorianos se nacionalizan'], ids: ['nacionalidades-ecuatorianos'] },
  { k: ['argentinos obtienen la nacionalidad', 'argentinos que obtienen la nacionalidad', 'nacionalidad espanola a argentinos', 'nacionalidad concedida a argentinos', 'nacionalidades concedidas a argentinos', 'argentinos nacionalizados', 'argentinos se nacionalizan'], ids: ['nacionalidades-argentinos'] },
  { k: ['dominicanos obtienen la nacionalidad', 'dominicanos que obtienen la nacionalidad', 'nacionalidad espanola a dominicanos', 'nacionalidad concedida a dominicanos', 'nacionalidades concedidas a dominicanos', 'dominicanos nacionalizados', 'dominicanos se nacionalizan'], ids: ['nacionalidades-dominicanos'] },
  { k: ['bolivianos obtienen la nacionalidad', 'bolivianos que obtienen la nacionalidad', 'nacionalidad espanola a bolivianos', 'nacionalidad concedida a bolivianos', 'nacionalidades concedidas a bolivianos', 'bolivianos nacionalizados', 'bolivianos se nacionalizan'], ids: ['nacionalidades-bolivianos'] },
  { k: ['rumanos obtienen la nacionalidad', 'rumanos que obtienen la nacionalidad', 'nacionalidad espanola a rumanos', 'nacionalidad concedida a rumanos', 'nacionalidades concedidas a rumanos', 'rumanos nacionalizados', 'rumanos se nacionalizan'], ids: ['nacionalidades-rumanos'] },
  { k: ['pakistanies obtienen la nacionalidad', 'pakistanies que obtienen la nacionalidad', 'nacionalidad espanola a pakistanies', 'nacionalidad concedida a pakistanies', 'nacionalidades concedidas a pakistanies', 'pakistanies nacionalizados', 'pakistanies se nacionalizan'], ids: ['nacionalidades-pakistanies'] },
  { k: ['espanoles que emigran', 'espanoles que se van', 'emigrantes espanoles', 'fuga de cerebros', 'espanoles que se van al extranjero'], ids: ['emigrantes-espanoles', 'espanoles-extranjero'] },
  { k: ['pensiones no contributivas', 'pension no contributiva media', 'pnc'], ids: ['pensiones-no-contributivas', 'pension-no-contributiva-media'] },
  { k: ['deficit del estado', 'deficit mensual', 'deficit del estado este ano', 'deficit en lo que va de ano', 'saldo del estado', 'ejecucion presupuestaria del estado', 'deficit del estado en porcentaje del pib', 'deficit del estado sobre el pib'], ids: ['deficit-estado-mes-pib', 'deficit-estado-mes', 'deficit-pib'] },
  { k: ['mibgas', 'precio del gas mayorista', 'gas en el mercado mayorista', 'precio mayorista del gas', 'mercado del gas', 'precio del gas natural hoy'], ids: ['precio-gas-mibgas', 'precio-gas-hogares'] },
  { k: ['cuanto paga una familia de luz', 'cuanto paga de media una familia de luz', 'gasto en luz', 'gasto en electricidad', 'cuanto gasta un hogar en luz', 'cuanto gasta una familia en luz', 'gasto hogar electricidad', 'factura media de la luz'], ids: ['gasto-luz-hogar', 'precio-luz-hogares'] },
  { k: ['precio de la luz para los hogares', 'cuanto paga un hogar por la luz', 'luz en europa', 'kwh'], ids: ['precio-luz-hogares', 'precio-gas-hogares'] },
  { k: ['precio del gas', 'factura del gas', 'cuanto cuesta el gas'], ids: ['precio-gas-hogares', 'precio-gas-mibgas'] },
  { k: ['coches por habitante', 'cuantos coches hay', 'parque de vehiculos', 'motorizacion', 'coches viejos', 'antiguedad de los coches'], ids: ['turismos-por-mil-habitantes', 'parque-etiqueta-cero-pct', 'turismos-15-anos-pct'] },
  { k: ['deficit de las comunidades', 'deficit autonomico', 'deficit de mi comunidad', 'que comunidad tiene mas deficit'], ids: ['deficit-comunidades-pib'] },
  { k: ['ingreso minimo vital', 'imv', 'cuantos cobran el ingreso minimo vital', 'cuanto se cobra del ingreso minimo vital'], ids: ['imv-hogares', 'imv-beneficiarios', 'imv-cuantia-hogar'] },
  { k: ['viviendas vacias', 'pisos vacios', 'casas vacias', 'vivienda vacia'], ids: ['viviendas-vacias-pct'] },
  { k: ['segundas residencias', 'segunda residencia', 'viviendas no principales', 'vivienda no principal', 'viviendas sin residentes'], ids: ['viviendas-no-principales-pct'] },
  { k: ['edad media'], ids: ['edad-media', 'mayores-65-pct'] },
  { k: ['envejecimiento', 'envejecida', 'envejecido', 'indice de envejecimiento', 'mas viejos', 'mas mayores'], ids: ['indice-envejecimiento', 'edad-media', 'mayores-65-pct'] },
  { k: ['cuantos mayores', 'cuantas personas mayores', 'cuantos mayores 65', 'cuantas personas mayores 65', 'cuantas personas 65', 'cuantos ancianos', 'numero mayores', 'numero personas mayores', 'personas 65 o mas', 'personas 65 mas'], ids: ['poblacion-65-mas', 'mayores-65-pct'] },
  { k: ['mayor 65', 'persona mayor', 'anciano', 'tercera edad'], ids: ['mayores-65-pct', 'poblacion-65-mas'] },
  { k: ['nino', 'menor 16', 'joven'], ids: ['menores-16-pct'], weak: true },
  { k: ['pobreza', 'pobre', 'exclusion social', 'arope', 'riesgo de pobreza'], ids: ['riesgo-pobreza'] },
  { k: ['pobreza infantil'], ids: ['pobreza-infantil'] },
  { k: ['desigualdad', 'gini'], ids: ['gini', 'renta-s80-s20', 'gini-renta'] },
  { k: ['desigualdad renta', 'gini municipal', 'gini municipio', 'p80 p20', 'p80'], ids: ['gini-renta', 'renta-p80-p20'] },
  { k: ['llegar fin mes', 'fin mes'], ids: ['llegar-fin-de-mes'] },
  { k: ['vacaciones', 'irse de vacaciones', 'permitirse vacaciones', 'no puede ir de vacaciones'], ids: ['vacaciones-no-puede'] },
  { k: ['gasto imprevisto', 'gastos imprevistos', 'imprevisto', 'colchon', 'ahorros para imprevistos'], ids: ['gastos-imprevistos-no-puede'] },
  // Temperatura de AEMET (16-12-2026: «¿cuál es la temperatura media de España este año?» se quedó sin respuesta).
  { k: ['lluvia del mes', 'lluvia de este mes', 'lluvia este mes', 'lluvia este ano', 'lluvia de este ano', 'lluvia en lo que va de ano', 'lluvia cada mes', 'lluvia por meses', 'lluvia mensual', 'precipitacion del mes', 'precipitaciones del mes', 'precipitacion mensual', 'precipitaciones este ano', 'cuanto ha llovido este mes', 'cuanto ha llovido este ano', 'cuanto ha llovido', 'cuanto llovio el mes pasado', 'mes mas lluvioso', 'mes mas seco'], ids: ['precipitacion-media-mes', 'precipitacion-anual', 'agua-embalsada'] },
  { k: ['lluvia', 'lluvias', 'lluvia del ano', 'lluvia anual', 'precipitacion', 'precipitaciones', 'precipitacion anual', 'precipitacion media', 'precipitaciones anuales', 'cuanto llueve', 'cuanto llueve en espana', 'cuanto llovio', 'litros por metro cuadrado', 'ano mas lluvioso', 'ano mas seco', 'llueve menos', 'llueve mas'], ids: ['precipitacion-anual', 'precipitacion-media-mes', 'agua-embalsada'] },
  { k: ['temperatura media del mes', 'temperatura del mes', 'temperatura de este mes', 'temperatura este ano', 'temperatura media este ano', 'temperatura de este ano', 'temperatura media de espana este ano', 'temperatura de espana este ano', 'temperatura en lo que va de ano', 'temperatura cada mes', 'temperatura por meses', 'temperatura mensual', 'mes mas calido', 'mes mas caluroso'], ids: ['temperatura-media-mes', 'temperatura-media-anual', 'temperatura-anomalia'] },
  { k: ['temperatura media', 'temperatura', 'temperaturas', 'temperatura media anual', 'temperatura del ano', 'grados de media', 'ano mas calido', 'ano mas caluroso', 'calentamiento global', 'hace mas calor', 'anomalia termica', 'anomalia de temperatura', 'anomalia de la temperatura'], ids: ['temperatura-media-anual', 'temperatura-anomalia', 'temperatura-media-mes'] },
  { k: ['pobreza energetica', 'calefaccion', 'temperatura adecuada', 'pasar frio en casa', 'calentar la casa'], ids: ['temperatura-vivienda-no-puede'] },
  { k: ['comer carne', 'comer pescado', 'carne o pescado', 'comer proteinas', 'pasar hambre', 'carencia material', 'privacion material'], ids: ['comida-proteinas-no-puede', 'gastos-imprevistos-no-puede'] },
  { k: ['lista espera', 'listas espera', 'listas de espera', 'lista de espera', 'operacion', 'operarse', 'espera quirurgica', 'espera operarse'], ids: ['espera-quirurgica-dias', 'espera-quirurgica-pacientes'] },
  { k: ['especialista', 'espera especialista', 'espera consulta'], ids: ['espera-consultas-dias'] },
  { k: ['obesidad', 'obesos', 'sobrepeso'], ids: ['obesidad-adultos'] },
  { k: ['fumadores', 'fuman', 'tabaco', 'fumar'], ids: ['fumadores-diarios', 'estudiantes-tabaco'] },
  { k: ['drogas', 'consumo de drogas', 'cannabis', 'porros', 'marihuana', 'hachis', 'cocaina', 'estudes', 'edades'], ids: ['estudiantes-cannabis', 'cannabis-adultos', 'cocaina-adultos'] },
  { k: ['alcohol', 'beber', 'borracheras', 'botellon', 'jovenes beben', 'adolescentes alcohol', 'menores alcohol'], ids: ['estudiantes-alcohol', 'estudiantes-borracheras'] },
  { k: ['tranquilizantes', 'somniferos', 'hipnosedantes', 'pastillas para dormir', 'ansioliticos', 'benzodiacepinas'], ids: ['hipnosedantes-adultos'] },
  { k: ['sedentarismo', 'sedentarios', 'hacen deporte', 'ejercicio fisico'], ids: ['sedentarismo-ocio'] },
  { k: ['depresion', 'salud mental', 'deprimidos'], ids: ['depresion'] },
  { k: ['trasplantes', 'trasplante de organos', 'trasplantes de organos', 'cuantos trasplantes', 'organizacion nacional de trasplantes'], ids: ['trasplantes-organos', 'donantes-organos-pmp'] },
  { k: ['cuantos donantes', 'cuantos donantes de organos', 'numero de donantes'], ids: ['donantes-organos', 'donantes-organos-pmp'] },
  { k: ['donantes de organos', 'donacion de organos', 'donantes', 'donar organos', 'tasa de donantes'], ids: ['donantes-organos-pmp', 'donantes-organos', 'trasplantes-organos'] },
  { k: ['eutanasia', 'eutanasias', 'ayuda para morir', 'muerte digna', 'muerte asistida', 'cuantas eutanasias', 'prestacion de ayuda para morir'], ids: ['eutanasias', 'eutanasias-pct-defunciones'] },
  { k: ['eutanasias en porcentaje', 'porcentaje de eutanasias', 'eutanasias en porcentaje de las muertes', 'eutanasias sobre las muertes', 'eutanasias sobre las defunciones'], ids: ['eutanasias-pct-defunciones'] },
  { k: ['gripe', 'cuanta gripe hay', 'epidemia de gripe', 'sindrome gripal'], ids: ['gripe-atencion-primaria', 'ira-atencion-primaria'] },
  { k: ['covid', 'coronavirus', 'casos de covid'], ids: ['covid-atencion-primaria', 'irag-hospital'] },
  { k: ['infecciones respiratorias', 'virus respiratorios', 'catarros', 'resfriados', 'vrs', 'bronquiolitis'], ids: ['ira-atencion-primaria', 'irag-hospital', 'gripe-atencion-primaria'] },
  { k: ['vih', 'sida', 'diagnosticos de vih', 'infeccion por vih'], ids: ['vih-diagnosticos'] },
  { k: ['gonorrea', 'gonococo', 'infeccion gonococica'], ids: ['its-gonorrea'] },
  { k: ['sifilis'], ids: ['its-sifilis'] },
  { k: ['enfermedades de transmision sexual', 'infecciones de transmision sexual', 'its', 'ets'], ids: ['its-gonorrea', 'its-sifilis', 'vih-diagnosticos'] },
  { k: ['no pudieron ir al medico', 'necesidades medicas no atendidas', 'necesidad medica no cubierta', 'no ir al medico por la lista de espera', 'no ir al medico por dinero'], ids: ['necesidades-medicas-no-atendidas', 'necesidades-medicas-lista-espera'] },
  { k: ['medico', 'medicos', 'medicos por habitante', 'medicos por cada 100000 habitantes'], ids: ['medicos', 'medicos-colegiados-100mil'] },
  { k: ['medicos colegiados', 'medicos por comunidad', 'medicos por provincia', 'colegiados'], ids: ['medicos-colegiados-100mil', 'medicos-colegiados'] },
  { k: ['mir', 'plazas mir', 'medico interno residente', 'medicos residentes', 'formacion sanitaria especializada', 'especialidad medica'], ids: ['plazas-mir', 'plazas-eir'] },
  { k: ['eir', 'plazas eir', 'enfermera residente', 'matronas'], ids: ['plazas-eir'] },
  { k: ['cama hospital', 'cama'], ids: ['camas-hospital'] },
  { k: ['altas hospitalarias', 'altas de hospital', 'altas en hospitales', 'ingresos hospitalarios', 'ingresos en hospitales', 'ingresos en el hospital', 'hospitalizaciones', 'morbilidad hospitalaria', 'cuanta gente ingresa en el hospital', 'cuantas personas ingresan en el hospital'], ids: ['altas-hospitalarias', 'altas-hospitalarias-100mil', 'estancia-media-hospital'] },
  { k: ['estancia media en el hospital', 'estancia media hospital', 'estancia media hospitalaria', 'estancia hospitalaria', 'estancia en el hospital', 'dias ingresado', 'dias de ingreso', 'dias en el hospital', 'cuantos dias se pasa en el hospital'], ids: ['estancia-media-hospital', 'altas-hospitalarias'] },
  { k: ['enfermera', 'enfermero'], ids: ['enfermeras', 'enfermeras-colegiadas-100mil'] },
  { k: ['enfermeras colegiadas', 'enfermeras por comunidad', 'enfermeras por provincia'], ids: ['enfermeras-colegiadas-100mil', 'enfermeras-colegiadas'] },
  { k: ['abandono escolar', 'fracaso escolar'], ids: ['abandono-escolar'] },
  { k: ['violencia de genero', 'violencia machista', 'asesinadas', 'mujeres asesinadas', 'feminicidios', 'feminicidio', 'victimas mortales de violencia de genero'], ids: ['victimas-mortales-violencia-genero', 'violencia-genero-denuncias'] },
  { k: ['denuncias por violencia de genero', 'denuncias violencia machista', 'ordenes de proteccion'], ids: ['violencia-genero-denuncias', 'violencia-genero-ordenes-proteccion'] },
  { k: ['016', 'llamadas al 016'], ids: ['llamadas-016'] },
  { k: ['pulseras', 'pulseras antimaltrato', 'pulseras de alejamiento', 'dispositivos de alejamiento'], ids: ['dispositivos-alejamiento'] },
  { k: ['viogen', 'atenpro', 'huerfanos violencia de genero'], ids: ['viogen-casos-activos', 'atenpro-usuarias', 'huerfanos-violencia-genero'] },
  { k: ['alumnos por profesor', 'alumnos por aula', 'ratio de alumnos', 'ratio profesor'], ids: ['alumnos-por-profesor', 'alumnos-por-profesor-publica', 'alumnos-por-profesor-privada'] },
  { k: ['profesores', 'docentes', 'maestros', 'profesorado', 'cuantos profesores hay', 'numero de profesores', 'cuantos maestros hay'], ids: ['profesores-no-universitarios'] },
  { k: ['profesoras', 'mujeres profesoras', 'profesoras mujeres', 'mujeres en el profesorado', 'maestras'], ids: ['profesoras-pct', 'profesores-no-universitarios'] },
  { k: ['gasto en educacion por habitante', 'gasto educativo', 'cuanto gasta en educacion'], ids: ['gasto-educacion-habitante', 'gasto-educacion-pib'] },
  { k: ['guarderia', 'guarderias', 'escuela infantil', 'escuelas infantiles', 'escoleta', 'primer ciclo de infantil', 'educacion infantil', '0 a 2 anos', 'de 0 a 3', 'escolarizacion', 'escolarizados', 'bebes escolarizados'], ids: ['escolarizacion-0-2'] },
  { k: ['graduados en la eso', 'acaban la eso', 'titulan en la eso', 'tasa de graduacion', 'graduacion en bachillerato', 'acaban bachillerato', 'titulados de fp', 'graduados en fp', 'formacion profesional', 'fp de grado medio', 'fp de grado superior'], ids: ['graduacion-eso', 'graduacion-bachillerato', 'graduacion-fp-medio', 'graduacion-fp-superior'] },
  { k: ['presos', 'prision', 'prisiones', 'carcel', 'carceles', 'reclusos', 'poblacion reclusa', 'cuantos presos', 'encarcelados', 'esta en la carcel', 'estan en la carcel', 'en prision', 'cuanta gente en la carcel', 'gente esta en la carcel', 'personas estan en la carcel', 'gente hay en la carcel', 'cuanta gente presa', 'cuantos hay en la carcel'], ids: ['presos', 'presos-100mil'] },
  { k: ['satisfaccion con la vida', 'satisfechos con su vida', 'satisfechos con la vida', 'son felices', 'felicidad', 'feliz', 'mas felices', 'bienestar'], ids: ['satisfaccion-vida', 'confianza-en-los-demas'] },
  { k: ['confianza en los demas', 'confia en los demas', 'gente confia en los demas', 'confian en los demas', 'confianza en la gente', 'confiar en la gente', 'confianza interpersonal'], ids: ['confianza-en-los-demas', 'satisfaccion-vida'] },
  { k: ['apartamentos turisticos', 'noches en apartamentos', 'pernoctaciones en apartamentos', 'pernoctaciones en apartamentos turisticos'], ids: ['pernoctaciones-apartamentos'] },
  { k: ['campings', 'camping', 'noches en campings', 'acampada', 'pernoctaciones en campings', 'pernoctaciones en camping'], ids: ['pernoctaciones-campings'] },
  { k: ['turismo rural', 'casas rurales', 'casa rural', 'alojamientos rurales', 'alojamiento rural', 'agroturismo'], ids: ['pernoctaciones-turismo-rural'] },
  { k: ['vacantes en la hosteleria', 'vacantes en hosteleria', 'puestos sin cubrir en la hosteleria', 'faltan camareros'], ids: ['vacantes-hosteleria'] },
  { k: ['vacantes en la construccion', 'vacantes en construccion', 'faltan albaniles'], ids: ['vacantes-construccion'] },
  { k: ['vacantes en la industria', 'vacantes en industria'], ids: ['vacantes-industria'] },
  { k: ['vacantes en la administracion publica', 'vacantes en la administracion'], ids: ['vacantes-administracion-publica'] },
  { k: ['vacantes en la sanidad', 'vacantes en sanidad'], ids: ['vacantes-sanidad-servicios-sociales'] },
  { k: ['vacantes', 'vacantes de empleo', 'vacantes de trabajo', 'puestos de trabajo vacantes', 'empleos sin cubrir', 'puestos vacantes', 'puestos sin cubrir', 'falta de trabajadores', 'faltan trabajadores', 'no encuentran trabajadores', 'falta de mano de obra'], ids: ['vacantes'] },
  { k: ['teletrabajo', 'cuanta gente teletrabaja', 'gente que teletrabaja', 'gente teletrabaja', 'teletrabaja', 'teletrabajan', 'trabajo desde casa', 'trabajan desde casa', 'trabajar en remoto', 'remoto', 'home office'], ids: ['teletrabajo-pct', 'teletrabajo-habitual-pct'] },
  { k: ['alumnos de fp', 'estudiantes de fp', 'alumnos de formacion profesional', 'matriculados en fp', 'cuantos estudian fp', 'estudian formacion profesional', 'alumnos fp', 'estudiantes hay en fp', 'alumnos hay en fp', 'estudiantes en fp', 'estudian fp', 'hay en fp', 'fp'], ids: ['alumnos-fp', 'graduacion-fp-medio', 'graduacion-fp-superior'] },
  { k: ['alumnos', 'estudiantes', 'escolares', 'alumnado', 'cuantos alumnos hay', 'ninos en el colegio'], ids: ['alumnos-no-universitarios', 'alumnos-centros-publicos-pct', 'alumnos-fp'], weak: true },
  { k: ['colegio publico', 'colegios publicos', 'centros publicos', 'institutos publicos'], ids: ['centros-educativos-publicos', 'alumnos-centros-publicos-pct', 'centros-educativos'] },
  { k: ['escuela publica', 'ensenanza publica', 'concertada', 'colegios concertados', 'colegio privado', 'colegios privados', 'escuela privada', 'publica o privada', 'publica y privada'], ids: ['alumnos-centros-publicos-pct', 'centros-educativos-publicos', 'alumnos-no-universitarios', 'alumnos-por-profesor-publica', 'alumnos-por-profesor-privada'] },
  { k: ['colegios', 'cuantos colegios', 'numero de colegios', 'institutos', 'centros educativos', 'centros escolares', 'escuelas', 'cuantas escuelas'], ids: ['centros-educativos', 'centros-educativos-publicos'] },
  { k: ['cuantos colegios publicos', 'numero de colegios publicos', 'cuantas escuelas publicas', 'cuantos institutos publicos'], ids: ['centros-educativos-publicos', 'centros-educativos'] },
  { k: ['repetir curso', 'repetidores', 'repeticion de curso', 'repiten curso', 'tasa de idoneidad', 'idoneidad', 'curso que les toca', 'alumnos que repiten'], ids: ['idoneidad-15'] },
  { k: ['universitarios', 'estudiantes universitarios', 'alumnos universitarios', 'matriculados en la universidad', 'cuantos universitarios', 'estudiantes de grado', 'estudiantes de master', 'doctorandos'], ids: ['universitarios-matriculados', 'universidad-precio-credito'] },
  { k: ['insercion laboral', 'salidas profesionales', 'graduados con trabajo', 'egresados', 'trabajo al acabar la carrera', 'empleabilidad', 'encuentran trabajo los graduados', 'universitarios con trabajo'], ids: ['egresados-afiliados', 'estudios-superiores-25-34'] },
  { k: ['precio del credito', 'credito universitario', 'matricula universitaria', 'precio de la matricula', 'cuanto cuesta la universidad', 'precio universidad', 'tasas universitarias', 'cuanto cuesta un grado', 'precio de la carrera'], ids: ['universidad-precio-credito'] },
  { k: ['beca', 'becas', 'ayudas al estudio', 'becarios', 'gasto en becas', 'beca universitaria'], ids: ['becas-gasto'] },
  { k: ['estudios superiores', 'titulados', 'graduados universitarios', 'educacion superior', 'jovenes con carrera', 'tienen carrera', 'con carrera universitaria', 'titulo universitario', 'tienen estudios universitarios', 'licenciados'], ids: ['estudios-superiores-25-34', 'poblacion-estudios-superiores'] },
  { k: ['cuantos tienen carrera', 'gente tiene carrera', 'gente con carrera', 'gente tiene estudios superiores', 'cuantas personas tienen carrera', 'cuantos espanoles tienen carrera', 'personas con estudios superiores', 'personas con carrera', 'cuantos titulados hay', 'poblacion con estudios superiores', 'numero de titulados'], ids: ['poblacion-estudios-superiores', 'estudios-superiores-25-34'] },
  { k: ['pisa'], ids: ['pisa-matematicas', 'pisa-lectura', 'pisa-ciencias'] },
  { k: ['juzgado', 'justicia', 'asunto pendiente', 'atasco judicial'], ids: ['justicia-asuntos-pendientes', 'justicia-congestion'] },
  { k: ['prestacion por desempleo', 'prestaciones por desempleo', 'cobran el paro', 'cuantos cobran el paro', 'cobrar el paro', 'cobra el paro', 'cuanta gente cobra el paro', 'gente que cobra el paro', 'cobrando el paro', 'subsidio de desempleo', 'tasa de cobertura', 'cobertura del paro', 'paro contributivo'], ids: ['prestaciones-desempleo', 'prestaciones-desempleo-cobertura', 'prestaciones-desempleo-contributiva'] },
  { k: ['metro', 'viajeros del metro', 'autobus urbano', 'autobuses urbanos', 'transporte publico', 'transporte urbano', 'cercanias', 'alta velocidad', 'ave', 'cuanta gente usa el metro'], ids: ['viajeros-metro', 'viajeros-autobus-urbano', 'viajeros-transporte-urbano', 'viajeros-cercanias', 'viajeros-alta-velocidad', 'viajeros-transporte-total'] },
  { k: ['aeropuerto', 'aeropuertos', 'pasajeros de avion', 'barajas', 'el prat', 'aena'], ids: ['pasajeros-aeropuertos', 'operaciones-aeropuertos', 'mercancias-aeropuertos', 'pasajeros-puertos', 'cruceristas', 'mercancias-puertos'] },
  { k: ['vuelos', 'cuantos vuelos', 'operaciones aeropuertos', 'aterrizajes y despegues', 'trafico aereo'], ids: ['operaciones-aeropuertos', 'pasajeros-aeropuertos'] },
  { k: ['cemento', 'consumo de cemento', 'consumo aparente de cemento'], ids: ['consumo-cemento'] },
  { k: ['licitacion', 'licitacion publica', 'licitacion de obra publica', 'obra publica licitada', 'concursos de obra publica'], ids: ['licitacion-publica'] },
  { k: ['obras adjudicadas', 'adjudicaciones de obras', 'adjudicaciones del ministerio de transportes', 'obra publica adjudicada', 'obras adjudicadas por transportes'], ids: ['adjudicaciones-obras-transportes'] },
  { k: ['autopistas de peaje', 'autopista de peaje', 'trafico en autopistas', 'trafico en las autopistas', 'trafico de autopistas', 'intensidad media diaria'], ids: ['trafico-autopistas-peaje', 'trafico-autopistas-peaje-pesados'] },
  { k: ['vehiculos pesados en autopistas', 'camiones en autopistas', 'trafico de pesados', 'trafico de camiones', 'pesados en autopistas de peaje'], ids: ['trafico-autopistas-peaje-pesados'] },
  { k: ['viajeros del transporte publico', 'total de viajeros', 'viajeros en transporte publico', 'cuanta gente usa el transporte publico'], ids: ['viajeros-transporte-total', 'viajeros-transporte-urbano'] },
  { k: ['autobus interurbano', 'autobuses interurbanos', 'viajeros de autobus interurbano', 'autocar de linea', 'autobus de linea'], ids: ['viajeros-autobus-interurbano'] },
  { k: ['media distancia', 'tren de media distancia', 'trenes regionales', 'tren regional', 'viajeros de media distancia'], ids: ['viajeros-tren-media-distancia'] },
  { k: ['larga distancia', 'tren de larga distancia', 'trenes de larga distancia', 'viajeros de larga distancia'], ids: ['viajeros-tren-larga-distancia', 'viajeros-alta-velocidad'] },
  { k: ['vuelos interiores', 'vuelos nacionales', 'viajeros de avion', 'pasajeros de vuelos nacionales', 'vuelos domesticos', 'avion en vuelos interiores'], ids: ['viajeros-avion-interior'] },
  { k: ['viajeros de barco', 'pasajeros de barco', 'cabotaje', 'barco entre islas', 'viajeros en ferry', 'pasajeros de ferry'], ids: ['viajeros-barco-cabotaje', 'pasajeros-puertos'] },
  { k: ['transporte escolar', 'transporte discrecional', 'autocares discrecionales', 'transporte especial y discrecional', 'transporte de trabajadores'], ids: ['viajeros-transporte-especial-discrecional'] },
  { k: ['mercancias por carretera', 'transporte de mercancias por carretera', 'camiones', 'transporte por carretera', 'toneladas por carretera'], ids: ['mercancias-carretera'] },
  { k: ['carga aerea', 'mercancias aeropuertos', 'mercancias de los aeropuertos', 'mercancia por avion', 'mercancias por avion', 'carga de los aeropuertos'], ids: ['mercancias-aeropuertos', 'mercancias-puertos'] },
  { k: ['puerto', 'puertos', 'trafico portuario', 'pasajeros de barco'], ids: ['pasajeros-puertos', 'mercancias-puertos', 'cruceristas'] },
  { k: ['cruceros', 'cruceristas'], ids: ['cruceristas', 'pasajeros-puertos'] },
  { k: ['ibi', 'impuesto de bienes inmuebles', 'contribucion urbana', 'tipo del ibi', 'impuesto de circulacion', 'impuesto de vehiculos', 'ivtm', 'sello del coche', 'icio', 'impuesto de obras', 'impuesto de construcciones'], ids: ['ibi-tipo-urbana', 'ivtm-turismo', 'icio-tipo'] },
  { k: ['deuda del ayuntamiento', 'cuanto debe mi ayuntamiento', 'cuanto debe el ayuntamiento', 'deuda de los ayuntamientos', 'ayuntamientos que mas deben', 'deuda viva'], ids: ['ayto-deuda-habitante'] },
  { k: ['ayuntamiento', 'cuentas del ayuntamiento', 'cuanto gasta mi ayuntamiento', 'gasto municipal', 'presupuesto municipal', 'presupuesto del ayuntamiento', 'deficit del ayuntamiento', 'superavit del ayuntamiento', 'impuestos municipales', 'gasto social municipal', 'inversion municipal'], ids: ['ayto-gasto-habitante', 'ayto-ingresos-habitante', 'ayto-saldo-habitante', 'ayto-impuestos-habitante', 'ayto-inversion-habitante', 'ayto-gasto-social-habitante', 'ayto-personal-habitante'] },
  { k: ['erte', 'ertes', 'expediente de regulacion', 'regulacion de empleo', 'regulacion temporal de empleo', 'despido colectivo', 'despidos colectivos'], ids: ['erte-trabajadores', 'despidos-colectivos'] },
  { k: ['huelga', 'huelgas', 'jornadas perdidas por huelga', 'jornadas no trabajadas', 'conflictividad laboral', 'cuantas huelgas hay', 'huelguistas'], ids: ['huelgas-jornadas', 'huelgas-participantes', 'huelgas-numero'] },
  { k: ['accidentes de trabajo', 'accidente laboral', 'accidentes laborales', 'siniestralidad laboral', 'muertos en el trabajo', 'mueren trabajando', 'muertes en el trabajo', 'accidentes mortales en el trabajo'], ids: ['accidentes-trabajo-mortales', 'accidentes-trabajo-mortales-incidencia', 'accidentes-trabajo-incidencia'] },
  { k: ['convenio', 'convenios colectivos', 'subida salarial', 'subida de sueldos', 'cuanto suben los sueldos', 'cuanto suben los salarios', 'salario pactado', 'jornada laboral', 'horas de trabajo al año', 'jornada pactada'], ids: ['convenios-subida-salarial', 'convenios-jornada', 'coste-salarial-trabajador'] },
  { k: ['residencias', 'residencia de mayores', 'residencias de ancianos', 'plazas de residencia', 'residencias publicas', 'geriatricos', 'residencias de la tercera edad'], ids: ['residencias-mayores-pct', 'residencias-plazas', 'residencias-publicas-pct', 'residencias-ocupacion'] },
  { k: ['servicios sociales', 'servicios sociales municipales', 'servicios sociales de los ayuntamientos', 'servicios sociales de atencion primaria', 'plan concertado', 'gasto en servicios sociales'], ids: ['servicios-sociales-gasto', 'servicios-sociales-personal', 'servicios-sociales-centros', 'servicios-sociales-cobertura-poblacion'] },
  { k: ['trabajadores sociales', 'trabajadoras sociales', 'personal de servicios sociales', 'cuantos trabajan en servicios sociales'], ids: ['servicios-sociales-personal', 'servicios-sociales-gasto'] },
  { k: ['centros de servicios sociales', 'cuantos centros de servicios sociales'], ids: ['servicios-sociales-centros', 'servicios-sociales-cobertura-poblacion'] },
  { k: ['dependencia', 'ley de dependencia', 'lista de espera de la dependencia', 'limbo de la dependencia', 'cuanto tarda la dependencia', 'ayuda a domicilio', 'teleasistencia', 'cuidador familiar'], ids: ['dependencia-lista-espera', 'dependencia-dias-espera', 'dependencia-con-prestacion', 'dependencia-ayuda-domicilio'] },
  { k: ['delitos de odio', 'delito de odio', 'racismo', 'xenofobia', 'homofobia', 'agresiones racistas'], ids: ['delitos-odio', 'delitos-odio-tasa'] },
  { k: ['cuanto tarda la justicia', 'cuanto tarda un juicio', 'duracion de los juicios', 'lentitud de la justicia', 'cuanto dura un pleito', 'juicio por despido'], ids: ['justicia-duracion-civil', 'justicia-duracion-social', 'justicia-duracion-despidos', 'justicia-duracion-penal'] },
  { k: ['embalse', 'pantano', 'agua embalsada', 'sequia', 'reserva agua', 'agua'], ids: ['agua-embalsada'] },
  { k: ['electricidad renovable', 'electricidad es renovable', 'electricidad viene de renovables', 'luz renovable', 'electricidad limpia'], ids: ['generacion-renovable-ree', 'electricidad-renovables'] },
  { k: ['renovable', 'energia renovable', 'energia limpia'], ids: ['generacion-renovable-ree', 'renovables', 'electricidad-renovables'] },
  { k: ['solar', 'fotovoltaica'], ids: ['electricidad-solar'] },
  { k: ['eolica'], ids: ['electricidad-eolica'] },
  { k: ['nuclear'], ids: ['electricidad-nuclear'] },
  { k: ['co2 de la electricidad', 'emisiones de la electricidad', 'emisiones electricas', 'factor de emision', 'co2 por kwh', 'cuanto contamina la luz'], ids: ['factor-emision-electricidad', 'emisiones-co2-electricidad'] },
  { k: ['emisiones de co2 de la electricidad', 'toneladas de co2 de la electricidad', 'co2 que emite la generacion electrica', 'emisiones de la generacion electrica'], ids: ['emisiones-co2-electricidad'] },
  { k: ['derechos de emision', 'derechos de emision de co2', 'subasta de derechos de emision', 'subastas de co2', 'ingresos por derechos de emision'], ids: ['derechos-emision-co2-ingresos'] },
  { k: ['emisiones de dioxido de carbono', 'cuanto co2 emite', 'toneladas de co2'], ids: ['emisiones-co2'] },
  { k: ['emisiones de metano', 'metano'], ids: ['emisiones-metano', 'emisiones-metano-agricultura'] },
  { k: ['oxido nitroso', 'emisiones de n2o'], ids: ['emisiones-oxido-nitroso'] },
  { k: ['gases fluorados', 'emisiones de hfc'], ids: ['emisiones-gases-fluorados'] },
  { k: ['oxidos de nitrogeno', 'emisiones de nox', 'emisiones de dioxido de nitrogeno', 'nox'], ids: ['emisiones-nox', 'emisiones-nox-transporte'] },
  { k: ['oxidos de azufre', 'emisiones de azufre', 'emisiones de sox', 'dioxido de azufre'], ids: ['emisiones-sox'] },
  { k: ['emisiones de amoniaco'], ids: ['emisiones-amoniaco'] },
  { k: ['emisiones de particulas', 'emisiones de pm2,5', 'emisiones de pm25', 'emisiones de pm10'], ids: ['emisiones-pm25', 'emisiones-pm10'] },
  { k: ['compuestos organicos volatiles', 'covnm', 'monoxido de carbono'], ids: ['emisiones-covnm', 'emisiones-co'] },
  { k: ['emision', 'co2', 'gas efecto invernadero', 'gases de efecto invernadero', 'emisiones trimestrales'], ids: ['emisiones-gei', 'emisiones-gei-trimestre'] },
  { k: ['consumo de agua', 'litros de agua', 'cuanta agua gasta', 'gasto de agua', 'agua por persona', 'agua del grifo'], ids: ['consumo-agua-hogares', 'precio-agua'] },
  { k: ['precio del agua', 'tarifa del agua', 'factura del agua', 'recibo del agua', 'cuanto cuesta el agua', 'metro cubico de agua'], ids: ['precio-agua', 'consumo-agua-hogares'] },
  { k: ['residuos', 'basura', 'reciclaje', 'reciclar', 'recicla', 'residuos urbanos', 'contenedor', 'separar la basura', 'vertedero'], ids: ['reciclaje-residuos-municipales', 'residuos-municipales-hab', 'residuos-mezclados-hab'] },
  { k: ['calidad del aire', 'contaminacion del aire', 'contaminacion atmosferica', 'particulas', 'pm2,5', 'pm2.5', 'pm25', 'pm10', 'polucion', 'aire contaminado'], ids: ['particulas-pm25', 'particulas-pm10'] },
  { k: ['empresa', 'empresa creada', 'nueva empresa', 'sociedad creada', 'creacion de empresas'], ids: ['sociedades-creadas', 'sociedades-disueltas'] },
  { k: ['precios industriales de los bienes de consumo duradero', 'precios industriales de bienes de consumo duradero'], ids: ['precios-industriales-consumo-duradero'] },
  { k: ['precios industriales de los bienes de consumo no duradero', 'precios industriales de bienes de consumo no duradero'], ids: ['precios-industriales-consumo-no-duradero'] },
  { k: ['precios industriales de los bienes de consumo', 'precios industriales de bienes de consumo'], ids: ['precios-industriales-consumo'] },
  { k: ['precios industriales de los bienes de equipo', 'precios industriales de bienes de equipo'], ids: ['precios-industriales-equipo'] },
  { k: ['precios industriales de los bienes intermedios', 'precios industriales de bienes intermedios', 'precios de los bienes intermedios'], ids: ['precios-industriales-intermedios'] },
  { k: ['precios industriales de la energia', 'precios de la energia en fabrica'], ids: ['precios-industriales-energia'] },
  { k: ['precios industriales sin energia', 'precios industriales sin la energia'], ids: ['precios-industriales-sin-energia'] },
  { k: ['precios del transporte de mercancias', 'precio del transporte por carretera', 'tarifas del transporte por carretera'], ids: ['precios-servicios-transporte-terrestre'] },
  { k: ['precios de las empresas de trabajo temporal', 'precios de las ett', 'tarifas de las ett'], ids: ['precios-servicios-empleo'] },
  { k: ['precio de los seguros', 'suben los seguros', 'ipc de los seguros', 'cuanto suben los seguros'], ids: ['ipc-subgrupo-seguros', 'ipc-grupo-seguros'] },
  { k: ['ipc de la universidad', 'cuanto sube la universidad'], ids: ['ipc-subgrupo-educacion-superior'] },
  { k: ['precio de los coches', 'precio de los coches nuevos', 'suben los coches', 'ipc de los coches'], ids: ['ipc-subgrupo-compra-vehiculos'] },
  { k: ['precio del tabaco', 'sube el tabaco', 'ipc del tabaco'], ids: ['ipc-subgrupo-tabaco'] },
  { k: ['precios de la publicidad', 'tarifas de publicidad', 'precio de los anuncios'], ids: ['precios-servicios-publicidad'] },
  { k: ['precio de la electricidad para la industria', 'precios industriales de la electricidad', 'precios industriales de electricidad y gas'], ids: ['precios-industriales-electricidad-gas'] },
  { k: ['precios de la industria alimentaria', 'precios industriales de la alimentacion', 'precios de los alimentos en fabrica'], ids: ['precios-industriales-alimentacion'] },
  { k: ['ventas de la industria del automovil', 'facturacion de la industria del automovil', 'ventas de los fabricantes de coches'], ids: ['cifra-negocios-industria-vehiculos'] },
  { k: ['produccion de coches', 'produccion de automoviles', 'fabricacion de coches', 'produccion de vehiculos', 'produccion de la industria del automovil'], ids: ['produccion-industrial-vehiculos'] },
  { k: ['produccion de la industria alimentaria', 'produccion de alimentos', 'industria de la alimentacion'], ids: ['produccion-industrial-alimentacion'] },
  { k: ['produccion de la industria quimica', 'produccion quimica', 'industria quimica'], ids: ['produccion-industrial-quimica'] },
  { k: ['produccion de la industria farmaceutica', 'produccion de medicamentos', 'industria farmaceutica'], ids: ['produccion-industrial-farmaceutica'] },
  { k: ['produccion industrial regional', 'produccion industrial por territorio', 'produccion industrial de cada comunidad'], ids: ['produccion-industrial-territorios'] },
  { k: ['produccion de bienes de consumo duradero', 'produccion industrial de bienes de consumo duradero'], ids: ['produccion-industrial-consumo-duradero'] },
  { k: ['produccion de bienes de consumo no duradero', 'produccion industrial de bienes de consumo no duradero'], ids: ['produccion-industrial-consumo-no-duradero'] },
  { k: ['produccion de bienes de consumo', 'produccion industrial de bienes de consumo'], ids: ['produccion-industrial-consumo'] },
  { k: ['produccion de bienes de equipo', 'produccion industrial de bienes de equipo'], ids: ['produccion-industrial-equipo'] },
  { k: ['produccion de bienes intermedios', 'produccion industrial de bienes intermedios'], ids: ['produccion-industrial-intermedios'] },
  { k: ['produccion industrial de energia', 'produccion de energia de la industria'], ids: ['produccion-industrial-energia'] },
  { k: ['produccion de la industria manufacturera', 'produccion manufacturera', 'produccion industrial de la industria manufacturera'], ids: ['produccion-industrial-manufacturera'] },
  { k: ['ventas de la hosteleria', 'facturacion de la hosteleria', 'facturacion de bares y restaurantes', 'ventas de bares y restaurantes'], ids: ['ventas-servicios-hosteleria', 'ventas-servicios-restauracion'] },
  { k: ['facturacion de los hoteles', 'ventas de los hoteles'], ids: ['ventas-servicios-alojamiento'] },
  { k: ['facturacion del transporte', 'ventas del transporte'], ids: ['ventas-servicios-transporte'] },
  { k: ['facturacion de las telecomunicaciones', 'ventas de las telecomunicaciones'], ids: ['ventas-servicios-telecomunicaciones'] },
  { k: ['facturacion del comercio al por mayor', 'ventas del comercio al por mayor', 'ventas mayoristas'], ids: ['ventas-servicios-comercio-mayor'] },
  { k: ['ventas de la industria de bienes de equipo', 'facturacion de la industria de bienes de equipo'], ids: ['cifra-negocios-industria-equipo'] },
  { k: ['ventas de la industria manufacturera', 'facturacion de la industria manufacturera'], ids: ['cifra-negocios-industria-manufacturera'] },
  { k: ['precios industriales', 'ipri', 'precios de la industria', 'precios de fabrica', 'precios de produccion', 'precios mayoristas'], ids: ['precios-industriales'] },
  { k: ['confianza del consumidor', 'confianza consumidor', 'optimismo', 'pesimismo', 'confianza de los consumidores'], ids: ['confianza-consumidor', 'sentimiento-economico'] },
  { k: ['sentimiento economico', 'clima economico'], ids: ['sentimiento-economico', 'confianza-consumidor'] },
  { k: ['tipo de las hipotecas', 'interes de las hipotecas', 'tipo hipotecario', 'interes hipoteca', 'a que tipo se dan las hipotecas', 'tipo medio hipotecas'], ids: ['tipo-hipotecas-nuevas', 'euribor-12m'] },
  { k: ['credito al consumo', 'prestamo personal', 'prestamos personales', 'interes prestamo', 'tipo credito consumo'], ids: ['tipo-credito-consumo'] },
  { k: ['prestamos a empresas', 'credito a empresas', 'financiacion empresas', 'interes prestamos empresas'], ids: ['tipo-credito-empresas'] },
  { k: ['depositos', 'deposito a plazo', 'plazo fijo', 'cuanto pagan los bancos', 'rentabilidad depositos', 'interes depositos'], ids: ['tipo-depositos-plazo'] },
  { k: ['morosidad', 'creditos dudosos', 'credito dudoso', 'impagos bancos', 'morosidad bancaria', 'tasa de morosidad'], ids: ['morosidad-credito', 'hipotecas-morosidad'] },
  { k: ['oficinas bancarias', 'sucursales bancarias', 'cierre de oficinas', 'cierre de sucursales', 'bancos en los pueblos', 'exclusion financiera', 'cuantas oficinas'], ids: ['oficinas-bancarias'] },
  { k: ['credito bancario', 'credito a empresas', 'prestamos de los bancos', 'deuda con los bancos', 'credito por provincia', 'cuanto prestan los bancos'], ids: ['credito-hogares-empresas'] },
  { k: ['depositos bancarios', 'ahorro en los bancos', 'dinero en los bancos', 'depositos por provincia', 'cuanto dinero hay en los bancos'], ids: ['depositos-hogares-empresas'] },
  { k: ['balanza de pagos', 'cuenta corriente', 'balanza por cuenta corriente', 'superavit exterior', 'deficit exterior', 'saldo exterior'], ids: ['balanza-cuenta-corriente', 'saldo-exterior'] },
  { k: ['subempleo', 'subempleados', 'quieren trabajar mas horas', 'trabajar mas horas', 'jornada parcial no deseada'], ids: ['subempleo'] },
  { k: ['trabajan los sabados', 'trabajar los sabados', 'trabajo en sabado', 'trabajo los sabados'], ids: ['trabajo-sabados-pct', 'trabajo-domingos-pct'] },
  { k: ['trabajan los domingos', 'trabajar los domingos', 'trabajo en domingo', 'trabajo los domingos', 'trabajo en fin de semana', 'trabajan los fines de semana', 'trabajar los fines de semana'], ids: ['trabajo-domingos-pct', 'trabajo-sabados-pct'] },
  { k: ['trabajo nocturno', 'trabajan de noche', 'trabajar de noche', 'turno de noche'], ids: ['trabajo-noche-pct', 'asalariados-turnos-pct'] },
  { k: ['trabajo a turnos', 'trabajan a turnos', 'trabajo por turnos', 'turnos rotativos'], ids: ['asalariados-turnos-pct', 'trabajo-noche-pct'] },
  { k: ['hogares con todos trabajando', 'hogares con todos ocupados', 'hogares donde todos trabajan', 'familias donde todos trabajan'], ids: ['hogares-todos-ocupados', 'hogares-todos-parados'] },
  { k: ['cuanto gasta un hogar en alimentacion', 'gasto de los hogares en comida', 'gasto en comida de las familias', 'cuanto gastan las familias en comida'], ids: ['gasto-hogar-alimentacion', 'gasto-hogar-alimentacion-pct'] },
  { k: ['en que gastan los hogares', 'en que gastan las familias', 'reparto del gasto de los hogares'], ids: ['gasto-medio-hogar', 'gasto-hogar-vivienda-suministros', 'gasto-hogar-alimentacion', 'gasto-hogar-transporte'] },
  { k: ['hogares con todos en paro', 'hogares con todos los activos en paro', 'hogares sin trabajo', 'familias en paro', 'hogares en paro', 'todos en paro', 'todos sus miembros en paro', 'todos miembros en paro', 'hogares todos miembros paro', 'todos sus miembros parados', 'hogares todos parados', 'todos parados', 'hogares donde todos estan en paro'], ids: ['hogares-todos-parados'] },
  { k: ['paro por estudios', 'paro segun estudios', 'paro universitarios', 'paro con carrera', 'paro titulados', 'paro estudios superiores'], ids: ['paro-estudios-superiores', 'paro-estudios-basicos'] },
  { k: ['paro sin estudios', 'paro con la eso', 'paro estudios basicos'], ids: ['paro-estudios-basicos', 'paro-estudios-superiores'] },
  { k: ['cuantas empresas hay', 'empresas activas', 'numero de empresas', 'empresas que hay', 'tejido empresarial', 'dirce'], ids: ['empresas-activas'] },
  { k: ['cuanto gana un autonomo', 'cuanto ganan los autonomos', 'ingresos de los autonomos', 'ingresos autonomos', 'rendimiento autonomos', 'rendimiento medio autonomos', 'sueldo autonomo', 'beneficio autonomos', 'renta de los autonomos'], ids: ['rendimiento-medio-autonomos'] },
  { k: ['autonomo'], ids: ['autonomos'] },
  { k: ['quiebra', 'concurso acreedor', 'empresa cierra'], ids: ['concursos-acreedores', 'concursos-empresas'] },
  { k: ['despido', 'demanda despido'], ids: ['demandas-despido'] },
  { k: ['contratos publicos', 'contratacion publica', 'licitaciones', 'adjudicaciones', 'contratos de la administracion', 'importe adjudicado'], ids: ['contratos-adjudicados-importe', 'contratos-una-oferta-pct', 'contratos-menores-importe'] },
  { k: ['contratos menores', 'contrato menor', 'contratos a dedo', 'adjudicacion directa'], ids: ['contratos-menores-importe', 'contratos-sin-publicidad-pct'] },
  { k: ['una sola oferta', 'oferta unica', 'competencia en los contratos', 'un solo licitador'], ids: ['contratos-una-oferta-pct'] },
  { k: ['negociado sin publicidad', 'sin publicidad', 'procedimiento negociado'], ids: ['contratos-sin-publicidad-pct'] },
  { k: ['temporalidad', 'contrato temporal', 'empleo temporal'], ids: ['temporalidad', 'contratos-temporales'] },
  { k: ['contrato indefinido', 'indefinido'], ids: ['contratos-indefinidos-pct', 'contratos-indefinidos'] },
  { k: ['funcionario', 'funcionarios', 'empleado publico', 'empleados publicos', 'empleo publico', 'personal de la administracion', 'trabajadores publicos', 'registro central de personal'], ids: ['empleados-publicos', 'personal-administraciones', 'personal-administraciones-por-mil'] },
  // EPA (tanda 74): asalariados públicos por administración y ocupados por nacionalidad.
  { k: ['asalariados de los ayuntamientos', 'asalariados de la administracion local', 'asalariados publicos locales'], ids: ['asalariados-publico-local'] },
  { k: ['asalariados de la administracion central', 'asalariados publicos del estado'], ids: ['asalariados-publico-central'] },
  { k: ['asalariados de las comunidades autonomas', 'asalariados publicos autonomicos'], ids: ['asalariados-publico-autonomica'] },
  { k: ['asalariados de las empresas publicas', 'trabajadores de empresas publicas'], ids: ['asalariados-publico-empresas-publicas'] },
  { k: ['ocupados extranjeros', 'extranjeros ocupados', 'extranjeros con empleo', 'extranjeros que tienen empleo'], ids: ['ocupados-extranjeros'] },
  { k: ['ocupados espanoles', 'espanoles ocupados', 'espanoles con empleo'], ids: ['ocupados-espanoles'] },
  { k: ['nini'], ids: ['ninis'] },
  { k: ['brecha salarial'], ids: ['brecha-salarial'] },
  { k: ['brecha de empleo', 'brecha empleo', 'brecha de genero en el empleo', 'brecha laboral', 'brecha laboral de genero', 'brecha de empleo de genero', 'diferencia de empleo entre hombres y mujeres'], ids: ['brecha-empleo-genero'] },
  { k: ['base de cotizacion de los autonomos', 'base de cotizacion autonomos', 'base media de los autonomos', 'cuanto cotizan los autonomos'], ids: ['base-cotizacion-media-autonomos'] },
  { k: ['base de cotizacion de las empleadas de hogar', 'base de cotizacion empleados de hogar', 'base de cotizacion del hogar', 'cuanto cotizan las empleadas de hogar'], ids: ['base-cotizacion-media-hogar'] },
  { k: ['base de cotizacion por contrato', 'base de cotizacion por tipo de contrato', 'sueldo de los temporales y los indefinidos'], ids: ['base-cotizacion-media-indefinidos-completo', 'base-cotizacion-media-temporales-completo', 'base-cotizacion-media-indefinidos-parcial', 'base-cotizacion-media-temporales-parcial'] },
  { k: ['base de cotizacion de los temporales', 'cuanto cotizan los temporales', 'base de cotizacion contrato temporal'], ids: ['base-cotizacion-media-temporales-completo', 'base-cotizacion-media-temporales-parcial'] },
  { k: ['base de cotizacion de los indefinidos', 'cuanto cotizan los indefinidos', 'base de cotizacion contrato indefinido'], ids: ['base-cotizacion-media-indefinidos-completo', 'base-cotizacion-media-indefinidos-parcial'] },
  { k: ['base de cotizacion a tiempo parcial', 'cuanto cotizan los que trabajan a tiempo parcial', 'base de cotizacion jornada parcial'], ids: ['base-cotizacion-media-indefinidos-parcial', 'base-cotizacion-media-temporales-parcial'] },
  { k: ['base de cotizacion por grupo de cotizacion', 'grupos de cotizacion', 'base de cotizacion por categoria profesional', 'cuanto cotizan los ingenieros', 'base de cotizacion de los licenciados', 'cuanto cotizan los peones'], ids: ['base-cotizacion-media-ingenieros-licenciados', 'base-cotizacion-media-ingenieros-tecnicos', 'base-cotizacion-media-jefes-administrativos-taller', 'base-cotizacion-media-administrativos-auxiliares', 'base-cotizacion-media-oficiales-peones'] },
  { k: ['empresas por sector', 'empresas por actividad', 'cuentas de cotizacion por actividad', 'cuantas empresas hay por sector'], ids: ['cuentas-cotizacion-hosteleria', 'cuentas-cotizacion-comercio', 'cuentas-cotizacion-construccion', 'empresas-inscritas-ss'] },
  { k: ['empresas de hosteleria', 'cuantos bares hay', 'empresas de bares y restaurantes'], ids: ['cuentas-cotizacion-hosteleria'] },
  { k: ['empresas de construccion', 'cuantas constructoras hay'], ids: ['cuentas-cotizacion-construccion'] },
  { k: ['temporalidad por sector', 'temporalidad por actividad', 'en que sector hay mas temporalidad', 'contratos temporales por sector'], ids: ['afiliados-temporales-pct-sanidad-servicios-sociales', 'afiliados-temporales-pct-educacion', 'afiliados-temporales-pct-hosteleria', 'afiliados-temporales-pct'] },
  { k: ['temporalidad en la sanidad', 'interinos en la sanidad', 'contratos temporales en la sanidad'], ids: ['afiliados-temporales-pct-sanidad-servicios-sociales'] },
  { k: ['temporalidad en la educacion', 'interinos en la educacion', 'profesores temporales'], ids: ['afiliados-temporales-pct-educacion'] },
  { k: ['temporalidad en la hosteleria', 'camareros temporales'], ids: ['afiliados-temporales-pct-hosteleria'] },
  { k: ['temporalidad en la construccion', 'obreros temporales'], ids: ['afiliados-temporales-pct-construccion'] },
  { k: ['temporalidad en la administracion publica', 'interinos de la administracion'], ids: ['afiliados-temporales-pct-administracion-publica'] },
  { k: ['extranjeros por sector', 'en que trabajan los extranjeros', 'inmigrantes por sector', 'extranjeros por actividad'], ids: ['afiliados-extranjeros-hosteleria', 'afiliados-extranjeros-construccion', 'afiliados-extranjeros-agrario', 'afiliados-extranjeros'] },
  { k: ['extranjeros en la hosteleria', 'inmigrantes en la hosteleria', 'camareros extranjeros'], ids: ['afiliados-extranjeros-hosteleria'] },
  { k: ['extranjeros en la construccion', 'inmigrantes en la construccion', 'albaniles extranjeros'], ids: ['afiliados-extranjeros-construccion'] },
  { k: ['extranjeros en la sanidad', 'sanitarios extranjeros', 'cuidadores extranjeros en residencias'], ids: ['afiliados-extranjeros-sanidad-servicios-sociales'] },
  { k: ['pib por sectores', 'pib por ramas', 'pib por el lado de la oferta', 'valor anadido por sectores', 'valor anadido por ramas', 'que sectores tiran de la economia', 'que sector crece mas', 'sectores que mas crecen'], ids: ['vab-servicios', 'vab-industria', 'vab-construccion', 'vab-agricultura', 'pib-variacion-anual'] },
  { k: ['valor anadido de la industria', 'pib de la industria', 'produccion de la industria trimestral'], ids: ['vab-industria', 'vab-industria-manufacturera'] },
  { k: ['valor anadido de la construccion', 'pib de la construccion'], ids: ['vab-construccion'] },
  { k: ['valor anadido de la agricultura', 'pib del campo', 'pib agrario', 'pib de la agricultura'], ids: ['vab-agricultura'] },
  { k: ['valor anadido de los servicios', 'pib de los servicios'], ids: ['vab-servicios', 'vab-comercio-transporte-hosteleria'] },
  { k: ['empleo contabilidad nacional', 'empleo segun la contabilidad nacional', 'crecimiento del empleo', 'cuanto crece el empleo', 'empleo por ramas', 'empleo por sectores contabilidad nacional'], ids: ['empleo-contabilidad-nacional', 'empleo-contabilidad-servicios', 'empleo-contabilidad-industria', 'empleo-contabilidad-construccion'] },
  { k: ['pib por comunidades', 'pib de cada comunidad', 'pib por provincias', 'pib de mi comunidad', 'cuanto produce cada comunidad'], ids: ['pib-territorios', 'pib-crecimiento-territorios', 'pib-per-capita-territorios'] },
  { k: ['crecimiento por comunidades', 'que comunidad crece mas', 'pib regional', 'crecimiento regional'], ids: ['pib-crecimiento-territorios', 'pib-variacion-anual'] },
  { k: ['renta disponible', 'renta disponible de los hogares', 'renta disponible por habitante', 'renta disponible bruta'], ids: ['renta-disponible-hogares-habitante', 'renta-hogar'] },
  { k: ['inversion por comunidades', 'inversion en cada comunidad', 'formacion bruta de capital por comunidad'], ids: ['inversion-territorios'] },
  { k: ['peso de la industria', 'cuanto pesa la industria', 'industria en el pib', 'estructura productiva', 'peso de cada sector en el pib', 'de que vive cada comunidad'], ids: ['peso-pib-industria', 'peso-pib-industria-manufacturera', 'peso-pib-construccion', 'peso-pib-agricultura', 'peso-pib-comercio-transporte-hosteleria'] },
  { k: ['peso del turismo y la hosteleria en el pib', 'peso de la hosteleria', 'peso del comercio'], ids: ['peso-pib-comercio-transporte-hosteleria'] },
  { k: ['peso de la agricultura', 'cuanto pesa el campo', 'agricultura en el pib'], ids: ['peso-pib-agricultura'] },
  { k: ['horas trabajadas en la construccion'], ids: ['horas-contabilidad-construccion', 'horas-efectivas-mes-construccion'] },
  { k: ['horas trabajadas en la industria'], ids: ['horas-contabilidad-industria', 'horas-efectivas-mes-industria'] },
  { k: ['horas trabajadas en los servicios'], ids: ['horas-contabilidad-servicios', 'horas-efectivas-mes-servicios'] },
  { k: ['ocupados por ocupacion', 'empleo por ocupacion', 'en que trabajan los espanoles', 'profesiones con mas empleo'], ids: ['ocupados-ocupacion-servicios-vendedores', 'ocupados-ocupacion-profesionales-cientificos', 'ocupados-ocupacion-elementales', 'ocupados-ocupacion-tecnicos-apoyo'] },
  { k: ['ocupados por situacion profesional', 'cuantos empleadores hay', 'trabajadores por cuenta propia epa'], ids: ['ocupados-cuenta-propia', 'ocupados-empleadores', 'ocupados-autonomos-sin-asalariados', 'ocupados-asalariados'] },
  { k: ['ocupados por rama de actividad epa', 'ocupados por actividad epa', 'empleo por actividad epa'], ids: ['ocupados-epa-comercio', 'ocupados-epa-hosteleria', 'ocupados-epa-sanidad-servicios-sociales', 'ocupados-epa-educacion'] },
  { k: ['confianza empresarial por sector', 'confianza de los empresarios por sector', 'confianza empresarial por tamano', 'confianza de las pymes'], ids: ['confianza-empresarial-industria', 'confianza-empresarial-construccion', 'confianza-empresarial-comercio', 'confianza-empresarial-micro'] },
  { k: ['expectativas de empleo de las empresas', 'empresas que piensan contratar', 'previsiones de contratacion de las empresas'], ids: ['expectativas-empleo-empresas', 'expectativas-empleo-empresas-industria', 'expectativas-empleo-empresas-construccion', 'expectativas-empleo-empresas-comercio'] },
  { k: ['expectativas de precios de las empresas', 'empresas que piensan subir precios', 'previsiones de precios de las empresas'], ids: ['expectativas-precios-empresas', 'expectativas-precios-empresas-industria', 'expectativas-precios-empresas-comercio', 'expectativas-precios-empresas-transporte-hosteleria'] },
  { k: ['ampliaciones de capital', 'ampliacion de capital', 'capital suscrito', 'reducciones de capital'], ids: ['capital-sociedades-creadas', 'sociedades-amplian-capital', 'capital-ampliaciones', 'sociedades-reducen-capital'] },
  { k: ['saldo neto de sociedades', 'empresas creadas menos disueltas', 'saldo de empresas por actividad'], ids: ['saldo-sociedades-construccion', 'saldo-sociedades-comercio', 'saldo-sociedades-hosteleria', 'saldo-sociedades-inmobiliarias-financieras'] },
  { k: ['tasa de paro por edad', 'paro por edades', 'paro por tramos de edad'], ids: ['tasa-paro-16-19', 'tasa-paro-20-24', 'tasa-paro-25-29', 'tasa-paro-55-59'] },
  { k: ['tasa de actividad por edad', 'tasa de actividad por sexo', 'tasa de actividad de las mujeres'], ids: ['tasa-actividad-mujeres', 'tasa-actividad-hombres', 'tasa-actividad-20-24', 'tasa-actividad-60-64'] },
  { k: ['tiempo buscando empleo', 'cuanto tiempo llevan los parados buscando', 'parados por tiempo de busqueda'], ids: ['parados-busqueda-mas-2-anos', 'parados-busqueda-1-2-anos', 'parados-busqueda-6-12-meses', 'parados-busqueda-menos-1-mes'] },
  { k: ['parados por sector epa', 'de que sector vienen los parados'], ids: ['parados-sector-servicios', 'parados-sector-industria', 'parados-sector-construccion', 'parados-sin-empleo-reciente'] },
  { k: ['cambio de banco de la hipoteca', 'subrogacion de hipoteca', 'novacion de hipoteca', 'hipotecas renegociadas'], ids: ['hipotecas-cambio-banco', 'hipotecas-novaciones', 'hipotecas-subrogacion-deudor', 'hipotecas-cambios'] },
  { k: ['hipotecas canceladas', 'hipotecas pagadas', 'cancelacion de hipotecas'], ids: ['hipotecas-canceladas-vivienda', 'hipotecas-canceladas'] },
  { k: ['plazo de las hipotecas', 'anos de hipoteca', 'plazo medio hipoteca'], ids: ['plazo-hipotecas-vivienda', 'plazo-hipotecas-fincas'] },
  { k: ['interes medio de las hipotecas inscritas', 'interes hipotecas registros'], ids: ['interes-hipotecas-vivienda', 'interes-hipotecas-vivienda-fijo', 'interes-hipotecas-vivienda-variable', 'tipo-hipotecas-nuevas'] },
  { k: ['vivienda protegida vendida', 'compraventas de vivienda protegida', 'venta de vpo'], ids: ['compraventas-vivienda-protegida', 'compraventas-vivienda-libre'] },
  { k: ['fincas transmitidas', 'solares vendidos', 'fincas rusticas vendidas', 'locales vendidos'], ids: ['fincas-transmitidas', 'fincas-rusticas-transmitidas', 'solares-transmitidos', 'otras-urbanas-transmitidas'] },
  { k: ['turistas extranjeros en hoteles', 'extranjeros en hoteles', 'turistas nacionales en hoteles', 'espanoles en hoteles'], ids: ['pernoctaciones-hoteleras-extranjeros', 'pernoctaciones-hoteleras-residentes', 'viajeros-hoteles-extranjeros', 'viajeros-hoteles-residentes'] },
  { k: ['empleados en hoteles', 'trabajadores de hoteles', 'empleo en hoteles', 'hoteles abiertos', 'plazas hoteleras'], ids: ['personal-hoteles', 'hoteles-abiertos', 'plazas-hoteleras', 'ocupacion-hotelera-plazas'] },
  { k: ['hoteles de cinco estrellas', 'hoteles de lujo', 'pernoctaciones por categoria'], ids: ['pernoctaciones-hoteles-cinco-estrellas', 'pernoctaciones-hoteles-cuatro-estrellas', 'pernoctaciones-hoteles-tres-estrellas', 'pernoctaciones-hoteles-hostales-dos-tres'] },
  { k: ['turistas britanicos', 'turistas alemanes', 'turistas franceses', 'turistas por pais', 'de donde vienen los turistas'], ids: ['pernoctaciones-hoteles-reino-unido', 'pernoctaciones-hoteles-alemania', 'pernoctaciones-hoteles-francia', 'pernoctaciones-hoteles-estados-unidos', 'turistas-alemanes', 'turistas-franceses'] },
  { k: ['ocupacion de los campings', 'ocupacion de casas rurales', 'ocupacion de apartamentos turisticos', 'viajeros en campings'], ids: ['ocupacion-campings', 'ocupacion-turismo-rural', 'ocupacion-apartamentos', 'viajeros-campings'] },
  { k: ['precios de exportacion por tipo de bien', 'precios de exportacion de la energia', 'precios de importacion de la energia', 'precios de importacion por tipo de bien'], ids: ['precios-importacion-energia', 'precios-exportacion-energia', 'precios-importacion-consumo', 'precios-exportacion-consumo'] },
  { k: ['obra civil', 'produccion de la obra civil', 'construccion de edificios', 'produccion de edificios'], ids: ['produccion-construccion-ingenieria-civil', 'produccion-construccion-edificios', 'produccion-construccion-especializada', 'produccion-construccion'] },
  { k: ['precio del petroleo importado', 'precios de importacion del petroleo', 'precio del crudo importado'], ids: ['precios-importacion-petroleo-gas'] },
  { k: ['precios de exportacion de los coches', 'precio de los coches que exportamos'], ids: ['precios-exportacion-vehiculos'] },
  { k: ['cuanto gastan las empresas en formacion', 'gasto en formacion por trabajador'], ids: ['coste-laboral-anual-formacion'] },
  { k: ['coste laboral sin convenio', 'trabajadores sin convenio colectivo'], ids: ['coste-laboral-anual-sin-convenio'] },
  { k: ['cuantos turistas britanicos vienen', 'turistas ingleses', 'turistas britanicos que llegan'], ids: ['turistas-britanicos'] },
  { k: ['cuanto gastan los turistas britanicos', 'gasto de los turistas ingleses'], ids: ['gasto-turistas-britanicos'] },
  { k: ['turistas que llegan en avion', 'turistas por aeropuerto'], ids: ['turistas-avion'] },
  { k: ['turistas en pisos turisticos', 'turistas en viviendas de alquiler'], ids: ['turistas-vivienda-alquiler'] },
  { k: ['cuanto cobra un directivo', 'sueldo de los directivos', 'salario de los directores y gerentes'], ids: ['salario-epa-ocupacion-directivos'] },
  { k: ['sueldo de los jovenes', 'cuanto cobran los jovenes', 'salario de los jovenes'], ids: ['salario-epa-edad-16-24'] },
  { k: ['sueldo con contrato temporal', 'cuanto cobra un temporal'], ids: ['salario-epa-contrato-temporal'] },
  { k: ['sueldo en la hosteleria', 'cuanto se cobra en hosteleria', 'salario en hosteleria'], ids: ['salario-anual-hosteleria'] },
  { k: ['cuantos cobran el salario minimo', 'trabajadores que cobran el smi', 'asalariados que ganan el salario minimo'], ids: ['asalariados-smi-hasta-1'] },
  { k: ['desigualdad salarial', 'gini de los salarios'], ids: ['gini-salarios'] },
  { k: ['precio del trabajo en la hosteleria', 'subida de sueldos en la hosteleria'], ids: ['precio-trabajo-hosteleria'] },
  { k: ['precio del trabajo de las mujeres', 'precio del trabajo mujeres'], ids: ['precio-trabajo-mujeres'] },
  { k: ['tasa de empleo de los extranjeros', 'cuantos extranjeros trabajan'], ids: ['tasa-empleo-extranjeros'] },
  { k: ['tasa de actividad de los extranjeros'], ids: ['tasa-actividad-extranjeros'] },
  { k: ['deficit trimestral', 'deficit de cada trimestre', 'deficit publico trimestral', 'saldo publico trimestral'], ids: ['deficit-trimestral-pib', 'deficit-pib'] },
  { k: ['renta nacional', 'renta nacional bruta', 'renta disponible nacional'], ids: ['renta-nacional-variacion', 'renta-disponible-nacional-variacion'] },
  { k: ['capacidad de financiacion', 'necesidad de financiacion', 'capacidad de financiacion de espana'], ids: ['capacidad-financiacion-espana', 'deficit-trimestral-pib'] },
  { k: ['crece la renta de los hogares', 'renta disponible de los hogares cada trimestre'], ids: ['renta-disponible-hogares-variacion', 'renta-disponible-hogares-habitante', 'ahorro-hogares'] },
  { k: ['demanda nacional', 'demanda interna', 'crece la demanda nacional'], ids: ['pib-demanda-nacional', 'pib-consumo-final', 'pib-formacion-capital'] },
  { k: ['consumo de bienes duraderos', 'compras de bienes duraderos', 'consumo de los hogares por tipo de bien', 'consumo de los hogares en servicios'], ids: ['pib-consumo-hogares-duraderos', 'pib-consumo-hogares-semiduraderos', 'pib-consumo-hogares-no-duraderos', 'pib-consumo-hogares-servicios'] },
  { k: ['remuneracion por asalariado', 'remuneracion media por asalariado', 'sueldo medio contabilidad nacional'], ids: ['remuneracion-contabilidad-por-asalariado', 'coste-laboral-unitario'] },
  { k: ['coste laboral unitario', 'costes laborales unitarios', 'clu de espana'], ids: ['coste-laboral-unitario', 'remuneracion-contabilidad-por-asalariado', 'productividad-contabilidad-hora'] },
  { k: ['excedente bruto de explotacion', 'excedente empresarial', 'beneficios de las empresas en el pib'], ids: ['excedente-contabilidad-nacional', 'remuneracion-contabilidad-nacional'] },
  { k: ['remuneracion de los asalariados por sector', 'remuneracion de los asalariados por ramas', 'masa salarial por sector'], ids: ['remuneracion-contabilidad-nacional', 'remuneracion-contabilidad-servicios', 'remuneracion-contabilidad-industria', 'remuneracion-contabilidad-construccion'] },
  { k: ['inversion en maquinaria', 'inversion en bienes de equipo'], ids: ['pib-inversion-maquinaria', 'pib-inversion-material-transporte', 'pib-inversion-otra-maquinaria'] },
  { k: ['horas trabajadas por sector', 'horas trabajadas por ramas', 'horas trabajadas contabilidad nacional', 'crecen las horas trabajadas', 'variacion de las horas trabajadas'], ids: ['horas-contabilidad-nacional', 'horas-contabilidad-servicios', 'horas-contabilidad-industria', 'horas-contabilidad-construccion'] },
  { k: ['asalariados por sector', 'asalariados por ramas', 'asalariados contabilidad nacional', 'crecen los asalariados', 'empleo por cuenta ajena'], ids: ['asalariados-contabilidad-nacional', 'asalariados-contabilidad-servicios', 'asalariados-contabilidad-industria', 'afiliados-asalariados'] },
  { k: ['empleo equivalente a tiempo completo', 'puestos equivalentes a tiempo completo', 'empleo a tiempo completo equivalente'], ids: ['empleo-contabilidad-tiempo-completo', 'empleo-contabilidad-nacional'] },
  { k: ['ventas de los supermercados', 'ventas de alimentacion', 'ventas de las tiendas de ropa', 'ventas de las gasolineras', 'ventas por internet', 'ventas de las grandes superficies', 'ventas del pequeno comercio', 'comercio de barrio', 'ventas de las farmacias'], ids: ['ventas-comercio-alimentacion', 'ventas-comercio-equipo-personal', 'ventas-comercio-estaciones-servicio', 'ventas-comercio-internet', 'ventas-comercio-grandes-superficies', 'ventas-comercio-unilocalizadas', 'ventas-comercio-salud'] },
  { k: ['empleo del comercio minorista', 'empleo en el comercio minorista', 'ocupados en el comercio minorista'], ids: ['empleo-comercio-minorista', 'afiliados-comercio'] },
  { k: ['horas trabajadas por comunidad', 'horas trabajadas al ano'], ids: ['horas-trabajadas-territorios'] },
  { k: ['turismo interior', 'turismo nacional', 'turistas espanoles por provincias', 'turistas de otras provincias', 'cuantos turistas espanoles', 'turismo con moviles', 'turistas medidos con el movil'], ids: ['turistas-otra-provincia', 'noches-turismo-otra-provincia', 'noches-por-viaje-otra-provincia'] },
  { k: ['viajan a francia', 'viajes a francia', 'turistas espanoles en francia', 'espanoles que van a francia'], ids: ['turistas-a-francia'] },
  { k: ['viajan a portugal', 'viajes a portugal', 'turistas espanoles en portugal', 'espanoles que van a portugal'], ids: ['turistas-a-portugal'] },
  { k: ['viajan a italia', 'viajes a italia', 'turistas espanoles en italia', 'espanoles que van a italia'], ids: ['turistas-a-italia'] },
  { k: ['viajan a reino unido', 'viajes a reino unido', 'turistas espanoles en reino unido', 'espanoles que van a reino unido'], ids: ['turistas-a-reino-unido'] },
  { k: ['viajan a alemania', 'viajes a alemania', 'turistas espanoles en alemania', 'espanoles que van a alemania'], ids: ['turistas-a-alemania'] },
  { k: ['viajan a marruecos', 'viajes a marruecos', 'turistas espanoles en marruecos', 'espanoles que van a marruecos'], ids: ['turistas-a-marruecos'] },
  { k: ['viajan a andorra', 'viajes a andorra', 'turistas espanoles en andorra', 'espanoles que van a andorra'], ids: ['turistas-a-andorra'] },
  { k: ['viajan a paises bajos', 'viajes a paises bajos', 'turistas espanoles en paises bajos', 'espanoles que van a paises bajos'], ids: ['turistas-a-paises-bajos'] },
  { k: ['viajan a belgica', 'viajes a belgica', 'turistas espanoles en belgica', 'espanoles que van a belgica'], ids: ['turistas-a-belgica'] },
  { k: ['viajan a estados unidos', 'viajes a estados unidos', 'turistas espanoles en estados unidos', 'espanoles que van a estados unidos'], ids: ['turistas-a-estados-unidos'] },
  { k: ['viajan a gibraltar', 'viajes a gibraltar', 'turistas espanoles en gibraltar', 'espanoles que van a gibraltar'], ids: ['turistas-a-gibraltar'] },
  { k: ['espanoles que viajan al extranjero', 'turistas al extranjero', 'viajes al extranjero', 'turismo emisor'], ids: ['turistas-al-extranjero', 'noches-turismo-extranjero', 'noches-por-viaje-extranjero'] },
  { k: ['precio de los materiales de construccion', 'materiales de construccion', 'precio del cemento', 'precio del acero', 'revision de precios de obras', 'indices de revision de precios'], ids: ['precio-material-cemento', 'precio-material-acero', 'precio-material-energia', 'precio-material-ligantes'] },
  { k: ['en que se invierte', 'inversion por tipo de activo', 'inversion en maquinaria', 'inversion en vivienda', 'inversion en construccion', 'formacion bruta de capital fijo por activos'], ids: ['inversion-total-euros', 'inversion-vivienda', 'inversion-otras-construcciones', 'inversion-otra-maquinaria', 'inversion-propiedad-intelectual'] },
  { k: ['stock de capital', 'capital acumulado', 'stock de capital fijo', 'desgaste del capital', 'consumo de capital fijo', 'amortizaciones de la economia'], ids: ['stock-capital-neto', 'consumo-capital-fijo', 'stock-capital-viviendas'] },
  { k: ['gasto de los turistas por comunidad', 'gasto turistico por comunidad', 'cuanto gastan los turistas en mi comunidad', 'gasto con tarjeta de los turistas'], ids: ['gasto-tarjeta-visitantes-extranjeros', 'gasto-turistico'] },
  { k: ['afiliados por sector', 'afiliados por actividad', 'empleo por actividad', 'en que sector trabaja mas gente', 'trabajadores por sector de actividad'], ids: ['afiliados-comercio', 'afiliados-hosteleria', 'afiliados-sanidad-servicios-sociales', 'afiliados-educacion'] },
  { k: ['afiliados en la hosteleria', 'empleo en la hosteleria', 'cuantos camareros hay', 'trabajadores de la hosteleria'], ids: ['afiliados-hosteleria'] },
  { k: ['afiliados en el comercio', 'empleo en el comercio', 'trabajadores del comercio', 'dependientes'], ids: ['afiliados-comercio'] },
  { k: ['afiliados en la sanidad', 'empleo en la sanidad', 'cuantos trabajan en la sanidad', 'trabajadores sanitarios afiliados'], ids: ['afiliados-sanidad-servicios-sociales'] },
  { k: ['afiliados en la educacion', 'empleo en la educacion', 'cuantos trabajan en la educacion'], ids: ['afiliados-educacion'] },
  { k: ['afiliados en la informatica', 'empleo en la informatica', 'empleo tecnologico', 'trabajadores de telecomunicaciones'], ids: ['afiliados-informacion-comunicaciones'] },
  { k: ['afiliados en la industria manufacturera', 'empleo en las fabricas', 'empleo industrial'], ids: ['afiliados-industria-manufacturera', 'afiliados-industria'] },
  { k: ['base de cotizacion por sector', 'base de cotizacion por actividad', 'base de cotizacion por sectores', 'en que sector se cotiza mas', 'sueldos por sector segun la seguridad social'], ids: ['base-cotizacion-media-energia', 'base-cotizacion-media-financieras', 'base-cotizacion-media-industria-manufacturera', 'base-cotizacion-media-construccion', 'base-cotizacion-media-comercio', 'base-cotizacion-media-hosteleria'] },
  { k: ['base de cotizacion en la hosteleria', 'cuanto cotizan los camareros', 'base de cotizacion hosteleria'], ids: ['base-cotizacion-media-hosteleria'] },
  { k: ['base de cotizacion en la construccion', 'base de cotizacion construccion'], ids: ['base-cotizacion-media-construccion'] },
  { k: ['base de cotizacion en la banca', 'base de cotizacion en las finanzas', 'base de cotizacion financieras'], ids: ['base-cotizacion-media-financieras'] },
  { k: ['base de cotizacion de los extranjeros', 'cuanto cotizan los extranjeros', 'base de cotizacion de los inmigrantes', 'cuanto cotizan los inmigrantes'], ids: ['base-cotizacion-media-extranjeros', 'base-cotizacion-media-autonomos-extranjeros'] },
  { k: ['base de cotizacion por comunidad', 'base de cotizacion por comunidades', 'base media de cotizacion por comunidad autonoma'], ids: ['base-cotizacion-media', 'base-cotizacion-media-autonomos'] },
  { k: ['pobreza discapacidad', 'pobreza y discapacidad', 'pobreza de las personas con discapacidad', 'discapacidad y exclusion', 'discapacidad en riesgo de pobreza'], ids: ['pobreza-exclusion-discapacidad'] },
  { k: ['gasto en discapacidad', 'gasto discapacidad', 'prestaciones por discapacidad', 'gasto en invalidez'], ids: ['gasto-discapacidad-pib'] },
  // Sin esta clave, «gasto en prestaciones sociales» acaba en el dato por habitante en vez del peso en el PIB.
  { k: ['gasto en prestaciones sociales', 'gasto en las prestaciones sociales'], ids: ['gasto-proteccion-social-pib', 'gasto-proteccion-social-habitante'] },
  { k: ['cortas de madera', 'madera cortada', 'madera que se corta', 'tala de arboles', 'produccion de madera'], ids: ['cortas-madera'] },
  { k: ['perdidas por el clima', 'perdidas economicas por el clima', 'danos del cambio climatico', 'coste de los desastres naturales', 'desastres naturales', 'coste de las inundaciones', 'perdidas por fenomenos climaticos', 'danos climaticos'], ids: ['perdidas-clima', 'perdidas-clima-habitante'] },
  { k: ['economia circular', 'tasa de circularidad', 'circularidad', 'materiales reciclados', 'materiales que se reutilizan'], ids: ['tasa-circularidad'] },
  { k: ['explotacion del agua', 'indice de explotacion del agua', 'estres hidrico', 'escasez de agua', 'wei', 'presion sobre el agua', 'cuanta agua se consume'], ids: ['explotacion-agua'] },
  { k: ['ibex', 'bolsa'], ids: ['ibex-35'] },
  { k: ['prima riesgo'], ids: ['prima-riesgo'] },
  { k: ['tipo interes', 'bce', 'tipo bce'], ids: ['tipo-bce', 'euribor-12m'] },
  { k: ['dolar', 'euro dolar', 'cambio euro'], ids: ['euro-dolar'] },
  { k: ['cuantos marroquies viven en espana', 'cuantos marroquies hay en espana', 'marroquies que viven en espana', 'residentes marroquies'], ids: ['residentes-nacionalidad-marroqui'] },
  { k: ['cuantos colombianos viven en espana', 'cuantos colombianos hay en espana', 'colombianos que viven en espana', 'residentes colombianos'], ids: ['residentes-nacionalidad-colombiana'] },
  { k: ['cuantos rumanos viven en espana', 'cuantos rumanos hay en espana', 'rumanos que viven en espana', 'residentes rumanos'], ids: ['residentes-nacionalidad-rumana'] },
  { k: ['cuantos venezolanos viven en espana', 'cuantos venezolanos hay en espana', 'venezolanos que viven en espana', 'residentes venezolanos'], ids: ['residentes-nacionalidad-venezolana'] },
  { k: ['cuantos italianos viven en espana', 'cuantos italianos hay en espana', 'italianos que viven en espana', 'residentes italianos'], ids: ['residentes-nacionalidad-italiana'] },
  { k: ['cuantos peruanos viven en espana', 'cuantos peruanos hay en espana', 'peruanos que viven en espana', 'residentes peruanos'], ids: ['residentes-nacionalidad-peruana'] },
  { k: ['cuantos britanicos viven en espana', 'cuantos britanicos hay en espana', 'britanicos que viven en espana', 'residentes britanicos'], ids: ['residentes-nacionalidad-britanica'] },
  { k: ['cuantos chinos viven en espana', 'cuantos chinos hay en espana', 'chinos que viven en espana', 'residentes chinos'], ids: ['residentes-nacionalidad-china'] },
  { k: ['cuantos ucranianos viven en espana', 'cuantos ucranianos hay en espana', 'ucranianos que viven en espana', 'residentes ucranianos'], ids: ['residentes-nacionalidad-ucraniana'] },
  { k: ['cuantos hondurenos viven en espana', 'cuantos hondurenos hay en espana', 'hondurenos que viven en espana', 'residentes hondurenos'], ids: ['residentes-nacionalidad-hondurena'] },
  { k: ['cuantos argentinos viven en espana', 'cuantos argentinos hay en espana', 'argentinos que viven en espana', 'residentes argentinos'], ids: ['residentes-nacionalidad-argentina'] },
  { k: ['cuantos alemanes viven en espana', 'cuantos alemanes hay en espana', 'alemanes que viven en espana', 'residentes alemanes'], ids: ['residentes-nacionalidad-alemana'] },
  { k: ['cuantos ecuatorianos viven en espana', 'cuantos ecuatorianos hay en espana', 'ecuatorianos que viven en espana', 'residentes ecuatorianos'], ids: ['residentes-nacionalidad-ecuatoriana'] },
  { k: ['cuantos franceses viven en espana', 'cuantos franceses hay en espana', 'franceses que viven en espana', 'residentes franceses'], ids: ['residentes-nacionalidad-francesa'] },
  { k: ['cuantos paraguayos viven en espana', 'cuantos paraguayos hay en espana', 'paraguayos que viven en espana', 'residentes paraguayos'], ids: ['residentes-nacionalidad-paraguaya'] },
  { k: ['cuantos pakistanies viven en espana', 'cuantos pakistanies hay en espana', 'pakistanies que viven en espana', 'residentes pakistanies'], ids: ['residentes-nacionalidad-pakistani'] },
  { k: ['cuantos portugueses viven en espana', 'cuantos portugueses hay en espana', 'portugueses que viven en espana', 'residentes portugueses'], ids: ['residentes-nacionalidad-portuguesa'] },
  { k: ['cuantos senegaleses viven en espana', 'cuantos senegaleses hay en espana', 'senegaleses que viven en espana', 'residentes senegaleses'], ids: ['residentes-nacionalidad-senegalesa'] },
  { k: ['cuantos rusos viven en espana', 'cuantos rusos hay en espana', 'rusos que viven en espana', 'residentes rusos'], ids: ['residentes-nacionalidad-rusa'] },
  { k: ['cuantos brasilenos viven en espana', 'cuantos brasilenos hay en espana', 'brasilenos que viven en espana', 'residentes brasilenos'], ids: ['residentes-nacionalidad-brasilena'] },
  { k: ['cuantos argelinos viven en espana', 'cuantos argelinos hay en espana', 'argelinos que viven en espana', 'residentes argelinos'], ids: ['residentes-nacionalidad-argelina'] },
  { k: ['cuantos bulgaros viven en espana', 'cuantos bulgaros hay en espana', 'bulgaros que viven en espana', 'residentes bulgaros'], ids: ['residentes-nacionalidad-bulgara'] },
  { k: ['cuantos cubanos viven en espana', 'cuantos cubanos hay en espana', 'cubanos que viven en espana', 'residentes cubanos'], ids: ['residentes-nacionalidad-cubana'] },
  { k: ['cuantos indios viven en espana', 'cuantos indios hay en espana', 'indios que viven en espana', 'residentes indios'], ids: ['residentes-nacionalidad-india'] },
  { k: ['libra', 'libra esterlina', 'euro libra', 'cambio euro libra', 'libras por euro', 'cuantas libras vale un euro', 'cuantas libras da un euro'], ids: ['euro-libra'] },
  { k: ['exportaciones de servicios de informatica', 'servicios informaticos que vende espana', 'exportaciones de software'], ids: ['exportaciones-servicios-informatica-telecom'] },
  { k: ['deficit energetico', 'saldo energetico', 'factura energetica', 'deficit comercial energetico', 'saldo comercial de la energia'], ids: ['saldo-comercial-energia', 'importaciones-energia'] },
  { k: ['franco suizo', 'euro franco suizo'], ids: ['euro-franco-suizo'] },
  { k: ['yen', 'euro yen', 'yenes', 'yenes por euro', 'cuantos yenes vale un euro', 'cuantos yenes da un euro'], ids: ['euro-yen'] },
  { k: ['yuan', 'euro yuan', 'renminbi'], ids: ['euro-yuan'] },
  { k: ['peso mexicano', 'euro peso mexicano'], ids: ['euro-peso-mexicano'] },
  { k: ['real brasileno', 'reales brasilenos'], ids: ['euro-real-brasileno'] },
  { k: ['coche', 'matriculacion', 'venta coche'], ids: ['matriculaciones-turismos', 'turismos-matriculados-mes'] },
  { k: ['coches vendidos', 'se vendieron coches', 'coches se vendieron', 'coches matriculados el mes', 'matriculaciones del mes', 'matriculaciones de noviembre', 'matriculaciones de octubre', 'coches al mes', 'ventas de coches'], ids: ['turismos-matriculados-mes', 'matriculaciones-turismos'] },
  // «Turismos» son coches, no turismo: sin esto, «turismos matriculados» se iba a los visitantes extranjeros.
  { k: ['turismos matriculados', 'matriculaciones de turismos', 'turismos vendidos', 'venta de turismos', 'turismos nuevos', 'matriculacion de turismos'], ids: ['matriculaciones-turismos', 'turismos-matriculados-mes'] },
  { k: ['coches electricos', 'cuantos coches electricos hay', 'etiqueta cero'], ids: ['parque-etiqueta-cero-pct', 'turismos-enchufables-pct', 'matriculaciones-electrificados', 'turismos-electricos-pct'] },
  { k: ['coche electrico', 'electrico', 'hibrido'], ids: ['turismos-enchufables-pct', 'matriculaciones-electrificados'] },
  { k: ['accidente trafico', 'muerte carretera', 'muerto carretera', 'murieron carretera', 'mueren carretera', 'murieron trafico', 'mueren trafico', 'accidente'], ids: ['muertes-trafico', 'fallecidos-trafico', 'siniestros-trafico-victimas', 'heridos-hospitalizados-trafico'] },
  { k: ['cuantos muertos carretera', 'cuantos murieron carretera', 'cuantas personas murieron carretera', 'cuantos fallecidos trafico', 'fallecidos carretera', 'fallecidos trafico', 'numero de muertos carretera', 'muertos en carretera', 'muertos trafico', 'carretera', 'carreteras'], ids: ['fallecidos-trafico', 'muertes-trafico'] },
  { k: ['heridos trafico', 'heridos en carretera', 'heridos hospitalizados', 'heridos graves', 'heridos en accidentes de trafico'], ids: ['heridos-hospitalizados-trafico', 'muertes-trafico'] },
  { k: ['accidentes de trafico', 'cuantos accidentes de trafico', 'siniestros de trafico', 'siniestros con victimas', 'accidentes con victimas', 'victimas de accidentes de trafico', 'victimas de trafico', 'victimas en carretera', 'victimas de accidentes'], ids: ['siniestros-trafico-victimas', 'heridos-hospitalizados-trafico', 'muertes-trafico'] },
  { k: ['ave', 'alta velocidad'], ids: ['red-alta-velocidad'] },
  { k: ['autovia', 'autopista'], ids: ['red-autovias'] },
  { k: ['ahorro'], ids: ['ahorro-hogares'] },
  { k: ['riqueza financiera', 'ahorros de los hogares', 'ahorros de las familias', 'activos financieros', 'patrimonio financiero', 'cuanto dinero tienen las familias', 'cuanto dinero tienen los hogares'], ids: ['riqueza-financiera-hogares', 'riqueza-financiera-neta-hogares'] },
  { k: ['riqueza financiera neta', 'patrimonio financiero neto', 'ahorros menos deudas'], ids: ['riqueza-financiera-neta-hogares'] },
  { k: ['productividad'], ids: ['productividad-hora'] },
  { k: ['exportacion', 'exportaciones', 'cuanto exporta', 'ventas al extranjero', 'exportaciones de mercancias'], ids: ['exportaciones-bienes', 'exportaciones-pib'] },
  { k: ['importacion', 'importaciones', 'cuanto importa', 'compras al extranjero', 'importaciones de mercancias'], ids: ['importaciones-bienes'] },
  { k: ['deficit comercial', 'balanza comercial', 'saldo comercial', 'superavit comercial'], ids: ['saldo-comercial-bienes', 'cobertura-comercial'] },
  { k: ['tasa de cobertura', 'cobertura comercial'], ids: ['cobertura-comercial'] },
  { k: ['exportaciones sobre el pib', 'exportaciones pib', 'peso de las exportaciones'], ids: ['exportaciones-pib'] },
  { k: ['importaciones sobre el pib', 'importaciones pib', 'peso de las importaciones'], ids: ['importaciones-pib'] },
  { k: ['comercio exterior', 'con quien comercia', 'a quien vende', 'a que paises exporta', 'socios comerciales'], ids: ['exportaciones-bienes', 'importaciones-bienes'] },
  { k: ['i d', 'investigacion', 'ciencia', 'innovacion', 'inversion en i d', 'gasto en i d'], ids: ['gasto-id-pib'] },
  // Tanda «todas las familias» (17-12-2026): operaciones del INE que no tenían ningún dato.
  { k: ['cuantos matrimonios', 'cuantas bodas', 'numero de matrimonios', 'numero de bodas', 'matrimonios celebrados', 'bodas celebradas', 'cuantas parejas se casan', 'matrimonios al ano', 'bodas al ano'], ids: ['matrimonios', 'nupcialidad'] },
  { k: ['cuantos divorcios', 'numero de divorcios', 'divorcios al ano', 'cuantas parejas se divorcian'], ids: ['divorcios', 'divorcios-tasa'] },
  { k: ['separaciones matrimoniales', 'separacion matrimonial', 'separaciones legales', 'cuantas separaciones', 'parejas que se separan', 'matrimonios que se separan'], ids: ['separaciones', 'divorcios'] },
  { k: ['partos', 'parto', 'cuantos partos', 'dar a luz', 'mujeres que dan a luz'], ids: ['partos', 'nacimientos'] },
  { k: ['muertes fetales', 'muerte fetal', 'muertes fetales tardias', 'mortalidad fetal', 'nacidos muertos', 'mortinatos', 'bebes que nacen muertos'], ids: ['muertes-fetales-tardias'] },
  { k: ['menores condenados', 'menores infractores', 'delincuencia juvenil', 'menores delincuentes', 'condenas a menores', 'delitos de menores', 'delitos cometidos por menores', 'menores que delinquen'], ids: ['menores-condenados'] },
  { k: ['mujeres con orden de proteccion', 'victimas con orden de proteccion', 'mujeres protegidas por violencia de genero', 'mujeres con medidas cautelares', 'victimas de violencia de genero con proteccion'], ids: ['violencia-genero-victimas-protegidas', 'violencia-genero-ordenes-proteccion'] },
  { k: ['noches en albergues', 'pernoctaciones en albergues', 'albergues turisticos', 'albergues juveniles', 'viajeros en albergues', 'ocupacion en albergues'], ids: ['pernoctaciones-albergues'] },
  { k: ['precios hoteleros', 'indice de precios hoteleros', 'subida de los hoteles', 'cuanto han subido los hoteles', 'inflacion hotelera'], ids: ['precios-hoteleros', 'precio-habitacion-hotel'] },
  { k: ['precios de apartamentos turisticos', 'precio apartamento turistico', 'indice de precios de apartamentos turisticos', 'cuanto han subido los apartamentos turisticos'], ids: ['precios-apartamentos-turisticos'] },
  { k: ['precio camping', 'precios de los campings', 'indice de precios de campings', 'cuanto han subido los campings'], ids: ['precios-campings'] },
  { k: ['precio turismo rural', 'precio casa rural', 'precios de las casas rurales', 'precio alojamiento rural', 'indice de precios de turismo rural', 'cuanto han subido las casas rurales'], ids: ['precios-turismo-rural'] },
  { k: ['ventas de las empresas', 'cifra de negocios empresarial', 'cifra de negocios de las empresas', 'facturacion de las empresas', 'facturacion empresarial', 'cuanto venden las empresas'], ids: ['cifra-negocios-empresas', 'cifra-negocios-industria', 'cifra-negocios-servicios'] },
  { k: ['existencias', 'existencias del comercio', 'stocks', 'stock del comercio', 'inventarios de las empresas', 'mercancia almacenada'], ids: ['existencias-comercio'] },
  { k: ['empresas que nacen', 'nacimientos de empresas', 'altas de empresas', 'empresas nuevas con asalariados', 'demografia de empresas', 'demografia empresarial'], ids: ['altas-empresas-empleadoras', 'bajas-empresas-empleadoras', 'sociedades-creadas', 'nacimientos-empresas'] },
  { k: ['empresas que desaparecen', 'bajas de empresas', 'muertes de empresas', 'empresas que dejan de tener asalariados', 'empresas que mueren'], ids: ['bajas-empresas-empleadoras', 'altas-empresas-empleadoras', 'sociedades-disueltas', 'muertes-empresas'] },
  { k: ['coste laboral anual', 'coste anual por trabajador', 'coste anual de un trabajador', 'encuesta anual de coste laboral', 'cuanto cuesta un trabajador al ano'], ids: ['coste-laboral-anual', 'coste-laboral-trabajador'] },
  { k: ['precio del trabajo', 'indice de precios del trabajo', 'ipt'], ids: ['precio-trabajo'] },
  { k: ['coste laboral por hora', 'coste por hora trabajada', 'coste de la hora de trabajo', 'coste laboral armonizado', 'indice de coste laboral armonizado', 'icla'], ids: ['coste-laboral-hora', 'coste-laboral-trabajador'] },
  { k: ['parados que encuentran trabajo', 'parados que encuentran empleo', 'salen del paro', 'salidas del paro', 'del paro al empleo', 'flujos de la poblacion activa', 'flujos del mercado laboral'], ids: ['parados-que-encuentran-empleo', 'ocupados-que-pierden-empleo'] },
  { k: ['ocupados que pasan al paro', 'pierden el empleo', 'pierden su empleo', 'pierden el trabajo', 'pierden su trabajo', 'del empleo al paro', 'entradas al paro', 'entran en el paro'], ids: ['ocupados-que-pierden-empleo', 'parados-que-encuentran-empleo'] },
  { k: ['indice de referencia de arrendamientos', 'historico del irav', 'evolucion del irav', 'serie del irav', 'indice de referencia de arrendamientos de vivienda', 'indice para actualizar el alquiler', 'actualizacion anual del alquiler', 'limite a la subida del alquiler'], ids: ['irav'] },
  { k: ['indice de garantia de competitividad', 'indice de garantia de la competitividad', 'garantia de competitividad', 'igc'], ids: ['indice-garantia-competitividad'] },
  { k: ['precios de los servicios a empresas', 'precios del sector servicios', 'indice de precios del sector servicios', 'precios de servicios a empresas'], ids: ['precios-servicios-empresas'] },
  { k: ['viajeros en tren', 'viajeros de tren', 'pasajeros de tren', 'pasajeros en tren', 'viajan en tren', 'viaja en tren', 'tren', 'trenes', 'viajeros de ferrocarril', 'transporte ferroviario', 'transporte ferroviario de viajeros'], ids: ['viajeros-tren', 'viajeros-cercanias', 'viajeros-alta-velocidad'] },
  { k: ['mercancias en tren', 'mercancias por tren', 'mercancias por ferrocarril', 'transporte ferroviario de mercancias', 'trenes de mercancias', 'toneladas en tren'], ids: ['mercancias-tren', 'mercancias-carretera'] },
  // Tanda 2 de «todas las familias» (17-12-2026): operaciones del INE y temas de Eurostat que no tenían ningún dato.
  { k: ['produccion de los servicios', 'produccion del sector servicios', 'indice de produccion del sector servicios', 'indice de produccion de servicios', 'actividad de los servicios', 'ipss'], ids: ['produccion-servicios', 'cifra-negocios-servicios'] },
  { k: ['noches en airbnb', 'pernoctaciones en airbnb', 'noches en pisos turisticos', 'pernoctaciones en pisos turisticos', 'pernoctaciones en viviendas turisticas', 'noches en viviendas turisticas', 'alojamientos de plataformas digitales', 'pernoctaciones en plataformas digitales', 'noches en plataformas digitales', 'alojamientos de corta estancia', 'noches en booking', 'noches se pasan en pisos turisticos', 'noches se pasan en viviendas turisticas', 'noches se pasan en airbnb'], ids: ['pernoctaciones-plataformas', 'viviendas-turisticas'] },
  { k: ['economia social', 'peso de la economia social', 'cuanto pesa la economia social', 'pesa la economia social', 'aporta la economia social', 'cooperativas', 'cuenta satelite de la economia social', 'tercer sector'], ids: ['economia-social-vab-pct', 'economia-social-empleo-pct'] },
  { k: ['empleo en la economia social', 'trabajadores de la economia social', 'empleo en cooperativas', 'cuanta gente trabaja en cooperativas'], ids: ['economia-social-empleo-pct', 'economia-social-vab-pct'] },
  { k: ['contenido importado de las exportaciones', 'contenido importado', 'valor anadido extranjero', 'comercio en valor anadido', 'comercio internacional de valor anadido', 'cadenas globales de valor', 'cadenas de valor'], ids: ['contenido-importado-exportaciones'] },
  { k: ['administracion electronica', 'administracion digital', 'tramites por internet', 'tramites en linea', 'tramites con la administracion por internet', 'gobierno electronico', 'sede electronica', 'usa la administracion electronica', 'usan la administracion electronica', 'cuanta gente usa la administracion electronica', 'uso de la administracion electronica'], ids: ['administracion-electronica-pct'] },
  { k: ['empleo cultural', 'empleo en la cultura', 'trabajadores de la cultura', 'cuanta gente trabaja en la cultura', 'sector cultural'], ids: ['empleo-cultural-pct'] },
  { k: ['empleo en el deporte', 'empleo deportivo', 'trabajadores del deporte', 'cuanta gente trabaja en el deporte', 'sector deportivo'], ids: ['empleo-deporte-pct'] },
  { k: ['cuota del tren en mercancias', 'cuota ferroviaria de mercancias', 'porcentaje de mercancias en tren', 'porcentaje de mercancias por ferrocarril', 'reparto modal de mercancias', 'reparto modal de las mercancias', 'cuota modal del ferrocarril'], ids: ['mercancias-tren-cuota', 'mercancias-tren'] },
  { k: ['reparto modal', 'reparto modal de viajeros', 'transporte colectivo', 'cuota del transporte colectivo', 'cuota del transporte publico', 'porcentaje de viajes en transporte publico', 'coche frente a transporte publico', 'viajes en coche'], ids: ['viajeros-transporte-colectivo-cuota', 'viajeros-tren-cuota'] },
  { k: ['cuota del tren', 'cuota del tren en viajeros', 'porcentaje de viajes en tren', 'cuota ferroviaria de viajeros', 'tren frente al coche'], ids: ['viajeros-tren-cuota', 'viajeros-transporte-colectivo-cuota'] },
  { k: ['empresas nacidas', 'empresas nacidas en el ano', 'empresas nacidas al ano', 'cuantas empresas nacen al ano', 'nacimientos de empresas por comunidad', 'demografia armonizada de empresas'], ids: ['nacimientos-empresas', 'muertes-empresas', 'empresas-activas-demografia', 'natalidad-empresarial'] },
  { k: ['empresas con actividad en el ano', 'empresas con actividad', 'stock de empresas'], ids: ['empresas-activas-demografia', 'nacimientos-empresas', 'muertes-empresas'] },
  { k: ['empresas muertas', 'empresas muertas en el ano', 'empresas muertas al ano', 'cuantas empresas mueren al ano', 'muertes de empresas por comunidad'], ids: ['muertes-empresas', 'nacimientos-empresas', 'mortalidad-empresarial'] },
  { k: ['supervivencia de empresas', 'supervivencia empresarial', 'cuantas empresas sobreviven', 'empresas que sobreviven', 'empresas que siguen activas', 'tasa de supervivencia de empresas'], ids: ['supervivencia-empresas-5-anos', 'supervivencia-empresas-3-anos', 'supervivencia-empresas-1-ano'] },
  { k: ['natalidad empresarial', 'tasa de natalidad empresarial', 'tasa de natalidad de empresas', 'tasa de creacion de empresas', 'empresas nuevas por cada 100'], ids: ['natalidad-empresarial', 'mortalidad-empresarial'] },
  { k: ['mortalidad empresarial', 'tasa de mortalidad empresarial', 'tasa de mortalidad de empresas', 'tasa de cierre de empresas', 'empresas que cierran', 'cierres de empresas'], ids: ['mortalidad-empresarial', 'natalidad-empresarial'] },
  { k: ['accidentes de tren', 'accidentes ferroviarios', 'muertos en accidentes de tren', 'muertos en accidentes ferroviarios', 'fallecidos en accidentes de tren', 'fallecidos en accidentes ferroviarios', 'seguridad ferroviaria', 'atropellos de tren', 'muertos en las vias'], ids: ['fallecidos-accidentes-tren'] },
  // Tanda 3 de «todas las familias» (17-12-2026): capítulos del Boletín Estadístico del Banco de España sin ningún dato.
  { k: ['credito a los hogares', 'credito a hogares', 'credito a las familias', 'prestamos a los hogares', 'prestamos a las familias', 'cuanto deben las familias a los bancos', 'cuanto deben los hogares a los bancos', 'saldo de credito a hogares'], ids: ['credito-hogares-saldo', 'deuda-hogares'] },
  { k: ['saldo de credito a empresas', 'cuanto deben las empresas a los bancos', 'credito de los bancos a las empresas', 'credito bancario a empresas', 'volumen de credito a empresas'], ids: ['credito-empresas-saldo', 'tipo-credito-empresas'] },
  { k: ['depositos de los hogares', 'depositos de las familias', 'cuanto dinero tienen las familias en el banco', 'cuanto dinero hay en los bancos', 'dinero en cuentas bancarias', 'ahorro en depositos', 'depositos bancarios de los hogares'], ids: ['depositos-hogares-saldo', 'depositos-empresas-saldo'] },
  { k: ['depositos de las empresas', 'depositos bancarios de las empresas', 'liquidez de las empresas', 'cuanto dinero tienen las empresas en el banco'], ids: ['depositos-empresas-saldo', 'depositos-hogares-saldo'] },
  { k: ['balance del banco de espana', 'activo del banco de espana', 'activos del banco de espana', 'tamano del balance del banco de espana', 'cuanto tiene el banco de espana'], ids: ['banco-espana-balance', 'deuda-estado-banco-espana'] },
  { k: ['capitalizacion bursatil', 'capitalizacion de la bolsa', 'valor de la bolsa', 'valor en bolsa', 'cuanto vale la bolsa', 'cuanto valen las empresas cotizadas', 'valor de las empresas cotizadas'], ids: ['capitalizacion-bolsa', 'ibex-35'] },
  { k: ['renta fija', 'saldo vivo de renta fija', 'deuda en circulacion', 'bonos en circulacion', 'emisiones de valores', 'emisiones de deuda', 'valores de deuda', 'deuda corporativa'], ids: ['renta-fija-saldo-vivo'] },
  { k: ['competitividad', 'competitividad de espana', 'indice de competitividad', 'competitividad con la zona euro', 'indice de competitividad con la zona euro', 'competitividad precio', 'competitividad exterior', 'tipo de cambio efectivo real'], ids: ['competitividad-precios-zona-euro', 'competitividad-precios-desarrollados'] },
  { k: ['competitividad con los paises desarrollados', 'indice de competitividad con los paises desarrollados', 'competitividad con el resto del mundo', 'competitividad con paises desarrollados'], ids: ['competitividad-precios-desarrollados', 'competitividad-precios-zona-euro'] },
  { k: ['rentabilidad de las empresas', 'rentabilidad empresarial', 'rentabilidad del activo', 'central de balances', 'cuanto ganan las empresas', 'beneficios de las empresas', 'beneficios empresariales'], ids: ['rentabilidad-empresas', 'margen-empresas'] },
  { k: ['riqueza neta de los hogares', 'riqueza de los hogares', 'riqueza de las familias', 'patrimonio de los hogares', 'patrimonio de las familias', 'patrimonio neto de los hogares', 'riqueza total de los hogares', 'cuanto tienen las familias'], ids: ['riqueza-neta-hogares', 'riqueza-financiera-hogares'] },
  { k: ['riqueza inmobiliaria', 'riqueza inmobiliaria de los hogares', 'valor de las viviendas', 'cuanto valen las viviendas', 'cuanto valen todas las casas', 'patrimonio inmobiliario'], ids: ['riqueza-inmobiliaria-hogares'] },
  { k: ['fondos de inversion', 'fondo de inversion', 'patrimonio de los fondos', 'patrimonio de los fondos de inversion', 'cuanto dinero hay en fondos de inversion', 'dinero en fondos de inversion', 'dinero en fondos'], ids: ['fondos-inversion-patrimonio', 'fondos-inversion-suscripciones-netas'] },
  { k: ['suscripciones netas', 'suscripciones de fondos', 'suscripciones netas de fondos de inversion', 'entradas en fondos de inversion', 'entra en los fondos de inversion', 'reembolsos de fondos'], ids: ['fondos-inversion-suscripciones-netas', 'fondos-inversion-patrimonio'] },
  { k: ['aseguradoras', 'aseguradora', 'empresas de seguros', 'companias de seguros', 'sector asegurador', 'activos de las aseguradoras'], ids: ['seguros-activos'] },
  { k: ['fondos de pensiones', 'fondo de pensiones', 'planes de pensiones', 'plan de pensiones', 'planes de pensiones privados', 'dinero en planes de pensiones', 'cuanto dinero hay en planes de pensiones'], ids: ['fondos-pensiones-activos'] },
  { k: ['tasaciones', 'tasaciones de viviendas', 'viviendas tasadas', 'tasaciones hipotecarias', 'cuantas tasaciones', 'sociedades de tasacion', 'numero de tasaciones'], ids: ['tasaciones-viviendas'] },
  // Tanda 4 de «todas las familias»: estructura de empresas, cuentas medioambientales, energía de la industria y turismo.
  { k: ['facturacion anual de la industria', 'cuanto factura la industria', 'factura la industria', 'facturacion total de la industria', 'cifra de negocios anual de la industria'], ids: ['facturacion-industria'] },
  { k: ['facturacion anual del comercio', 'facturacion del comercio', 'cuanto factura el comercio', 'factura el comercio', 'cifra de negocios del comercio'], ids: ['facturacion-comercio'] },
  { k: ['facturacion anual de los servicios', 'facturacion de los servicios', 'cuanto facturan los servicios', 'facturan los servicios', 'cifra de negocios anual de los servicios'], ids: ['facturacion-servicios'] },
  { k: ['impuestos ambientales', 'impuestos verdes', 'fiscalidad ambiental', 'fiscalidad verde', 'impuestos medioambientales', 'recauda con impuestos ambientales', 'recauda con impuestos verdes'], ids: ['impuestos-ambientales'] },
  { k: ['consumo de materiales', 'materiales consumidos', 'consumo nacional de materiales', 'flujos de materiales', 'materiales por habitante', 'cuantos materiales consume'], ids: ['consumo-materiales-habitante', 'productividad-materiales'] },
  { k: ['productividad de los materiales', 'productividad de materiales', 'productividad de los recursos', 'riqueza por tonelada de material'], ids: ['productividad-materiales', 'consumo-materiales-habitante'] },
  { k: ['gasto en proteccion ambiental', 'gasto en proteccion del medio ambiente', 'gasto en proteger el medio ambiente', 'gasto en medio ambiente', 'gasto medioambiental', 'cuanto se gasta en medio ambiente', 'gasta en medio ambiente', 'gasta en proteger el medio ambiente'], ids: ['gasto-proteccion-ambiental-pib', 'inversion-ambiental-industria'] },
  { k: ['economia ambiental', 'economia verde', 'peso de la economia verde', 'peso de la economia ambiental', 'pesa la economia verde', 'bienes y servicios ambientales', 'sector ambiental'], ids: ['economia-ambiental-pib', 'economia-ambiental-empleo-pct'] },
  { k: ['empleo verde', 'empleos verdes', 'empleo en la economia verde', 'empleo en la economia ambiental', 'empleo ambiental', 'cuanta gente trabaja en la economia verde', 'trabaja en la economia verde'], ids: ['economia-ambiental-empleo-pct', 'economia-ambiental-pib'] },
  { k: ['residuos generados', 'residuos de toda la economia', 'residuos de la economia', 'residuos totales', 'generacion de residuos', 'cuantos residuos se generan', 'residuos se generan', 'residuos de la construccion y la industria'], ids: ['residuos-generados-habitante', 'residuos-municipales-hab'] },
  { k: ['intensidad energetica', 'energia necesaria para producir', 'energia por unidad de pib', 'energia por euro de pib', 'eficiencia energetica de la economia'], ids: ['intensidad-energetica'] },
  { k: ['inversion ambiental de la industria', 'inversion de la industria en medio ambiente', 'inversion de la industria en proteger el medio ambiente', 'inversion en proteccion ambiental', 'inversion medioambiental', 'invierte la industria en medio ambiente'], ids: ['inversion-ambiental-industria', 'gasto-proteccion-ambiental-pib'] },
  { k: ['gasto de la industria en energia', 'gasto energetico de la industria', 'consumos energeticos', 'consumos energeticos de la industria', 'factura energetica de la industria', 'gasta la industria en energia', 'paga la industria por la energia'], ids: ['gasto-energia-industria'] },
  { k: ['peso del turismo', 'turismo en el pib', 'pib turistico', 'pib del turismo', 'aportacion del turismo', 'pesa el turismo', 'aporta el turismo', 'turismo sobre el pib', 'cuenta satelite del turismo'], ids: ['turismo-pib-pct', 'empleo-turistico'] },
  { k: ['empleo turistico', 'empleo del turismo', 'empleo en el turismo', 'cuanta gente trabaja en el turismo', 'cuantas personas trabajan en el turismo', 'trabaja en el turismo', 'trabajan en el turismo', 'trabajadores del turismo', 'puestos de trabajo del turismo'], ids: ['empleo-turistico', 'turismo-pib-pct'] },
];

/** Páginas que no son un dato: se enlazan cuando la pregunta las nombra. */
// Frases de un tema que nombran un dato que no es el primero de su lista: ese va delante. Sin esto, «cercanías» daba los
// viajeros del metro y «turistas alemanes», las noches de hotel de los británicos (revisión del 23-12-2026).
export const PRINCIPAL = new Map<string, string>(Object.entries({
  'afiliados-erte-fuerza-mayor': ['erte por fuerza mayor'],
  'afiliados-erte-mecanismo-red': ['erte del mecanismo red', 'mecanismo red'],
  'afiliados-erte-reduccion-jornada': ['erte con reduccion de jornada'],
  'base-cotizacion-media-hombres': ['base de cotizacion de los hombres', 'base de cotizacion hombres'],
  'discapacidad-tasa-empleo': ['empleo discapacidad'],
  'asalariados-hacienda': ['cuantos asalariados hay segun hacienda'],
  'prestacion-desempleo-media-hacienda': ['prestacion media de desempleo al ano'],
  'cobertura-1gbps': ['1 gbps'],
  'deuda-estado-banco-espana': ['deuda del banco de espana'],
  'pension-media-hombres': ['pension hombres'],
  'impuestos-gasolina-litro': ['impuestos por litro de gasolina', 'cuantos impuestos se pagan por la gasolina', 'impuestos de la gasolina'],
  'recaudacion-cerveza': ['impuesto sobre la cerveza'],
  'turismos-electricos-pct': ['venta coches electricos', 'electricos matriculados'],
  'puntualidad-ave-larga-distancia': ['puntualidad ave'],
  'vacunacion-vph-13-chicas': ['papiloma'],
  'imagen-ue-positiva': ['imagen de la ue'],
  'ue-aportacion-espana': ['cuanto aporta espana a la ue'],
  'ue-ngeu-espana': ['next generation'],
  'consumo-glp': ['gases licuados del petroleo', 'glp'],
  'puntos-recarga-rapida': ['recarga rapida'],
  'demanda-electrica-hab': ['electricidad por habitante'],
  'consumo-gas-generacion': ['gas para generar electricidad', 'ciclos combinados'],
  'cotizaciones-empresas-pib': ['cotizaciones de la empresa', 'seguridad social que paga la empresa'],
  'cotizaciones-trabajadores-pib': ['cotizaciones de los trabajadores'],
  'recetas-envases': ['envases de medicamentos'],
  'corrupcion-condenas-pct': ['condenas por corrupcion'],
  'personas-viajeras': ['personas que viajan'],
  'ocupacion-hotelera': ['ocupacion hotelera'],
  'llegadas-irregulares-canarias': ['llegadas a canarias', 'ruta canaria'],
  'matrimonios': ['matrimonios'],
  'edad-primer-matrimonio': ['edad para casarse', 'a que edad se casan'],
  'deuda-externa-pib': ['cuanto debe espana al exterior', 'deuda con el exterior'],
  'tasa-cobertura-alta-tecnologia': ['tasa de cobertura de alta tecnologia'],
  'exportaciones-bienes-tic': ['exportaciones de electronica'],
  'importaciones-bienes-tic': ['importaciones de electronica'],
  'microempresas-banda-ancha-movil-pct': ['microempresas con banda ancha movil'],
  'microempresas-medios-sociales-pct': ['microempresas en redes sociales'],
  'microempresas-cloud-pct': ['microempresas en la nube'],
  'investigadores-universidades': ['investigadores universitarios'],
  'investigacion-aplicada-pct': ['investigacion aplicada'],
  'desarrollo-experimental-pct': ['desarrollo experimental'],
  'aportacion-media-plan-pensiones': ['aportacion media a planes de pensiones'],
  'ingreso-medio-alquileres-renta': ['cuanto ganan los caseros'],
  'turismos-15-anos-pct': ['coches viejos', 'antiguedad de los coches'],
  'renta-p80-p20': ['p80 p20', 'p80'],
  'temperatura-anomalia': ['anomalia termica', 'anomalia de temperatura'],
  'cocaina-adultos': ['cocaina'],
  'necesidades-medicas-lista-espera': ['no ir al medico por la lista de espera'],
  'violencia-genero-ordenes-proteccion': ['ordenes de proteccion'],
  'atenpro-usuarias': ['atenpro'],
  'huerfanos-violencia-genero': ['huerfanos violencia de genero'],
  'graduacion-bachillerato': ['graduacion en bachillerato', 'acaban bachillerato'],
  'graduacion-fp-medio': ['titulados de fp', 'graduados en fp', 'fp de grado medio'],
  'graduacion-fp-superior': ['fp de grado superior'],
  'prestaciones-desempleo-cobertura': ['tasa de cobertura', 'cobertura del paro'],
  'viajeros-autobus-urbano': ['autobus urbano', 'autobuses urbanos'],
  'viajeros-transporte-total': ['transporte publico'],
  'viajeros-transporte-urbano': ['transporte urbano'],
  'viajeros-cercanias': ['cercanias'],
  'viajeros-alta-velocidad': ['alta velocidad', 'ave'],
  'ivtm-turismo': ['impuesto de circulacion', 'impuesto de vehiculos', 'ivtm', 'sello del coche'],
  'icio-tipo': ['icio', 'impuesto de obras', 'impuesto de construcciones'],
  'ayto-saldo-habitante': ['deficit del ayuntamiento', 'superavit del ayuntamiento'],
  'ayto-impuestos-habitante': ['impuestos municipales'],
  'despidos-colectivos': ['despido colectivo', 'despidos colectivos'],
  'convenios-jornada': ['jornada laboral', 'jornada pactada'],
  'dependencia-ayuda-domicilio': ['ayuda a domicilio'],
  'justicia-duracion-despidos': ['juicio por despido'],
  'emisiones-pm10': ['emisiones de pm10'],
  'emisiones-co': ['monoxido de carbono'],
  'emisiones-gei-trimestre': ['emisiones trimestrales'],
  'particulas-pm10': ['pm10'],
  'ventas-servicios-restauracion': ['facturacion de bares y restaurantes', 'ventas de bares y restaurantes'],
  'saldo-exterior': ['saldo exterior', 'superavit exterior', 'deficit exterior'],
  'hipotecas-novaciones': ['hipotecas renegociadas'],
  'solares-transmitidos': ['solares vendidos'],
  'fincas-rusticas-transmitidas': ['fincas rusticas vendidas'],
  'otras-urbanas-transmitidas': ['locales vendidos'],
  'turistas-alemanes': ['turistas alemanes'],
  'turistas-franceses': ['turistas franceses'],
  'precios-exportacion-energia': ['precios de exportacion de la energia'],
  'produccion-construccion-edificios': ['construccion de edificios', 'produccion de edificios'],
  'renta-disponible-nacional-variacion': ['renta disponible nacional'],
  'pib-consumo-hogares-servicios': ['consumo de los hogares en servicios'],
  'ventas-comercio-equipo-personal': ['ventas de las tiendas de ropa'],
  'ventas-comercio-estaciones-servicio': ['ventas de las gasolineras'],
  'ventas-comercio-internet': ['ventas por internet'],
  'ventas-comercio-unilocalizadas': ['ventas del pequeno comercio', 'comercio de barrio'],
  'ventas-comercio-salud': ['ventas de las farmacias'],
  'precio-material-acero': ['precio del acero'],
  'muertes-empresas': ['muertes de empresas'],
  'base-cotizacion-media-oficiales-peones': ['cuanto cotizan los peones'],
} as Record<string, string[]>).flatMap(([id, frases]) => frases.map((k): [string, string] => [k, id])));

// Frases corrientes que no llegaban a un indicador que sí está (revisión del 23-12-2026). Cada una lleva la medida entera:
// una palabra suelta («banca», «ropa») cambiaría lo que responden otras preguntas.
const GENTILICIOS: [plural: string, residentes: string | null, nacionalidad?: string, afiliados?: string][] = [
  ['marroquies', 'marroqui', 'marroquies', 'marruecos'], ['colombianos', 'colombiana', 'colombianos', 'colombia'], ['rumanos', 'rumana', 'rumanos', 'rumania'],
  ['venezolanos', 'venezolana', 'venezolanos', 'venezuela'], ['italianos', 'italiana', undefined, 'italia'], ['peruanos', 'peruana', 'peruanos', 'peru'],
  ['britanicos', 'britanica'], ['chinos', 'china', undefined, 'china'], ['ucranianos', 'ucraniana', undefined, 'ucrania'], ['hondurenos', 'hondurena', 'hondurenos', 'honduras'],
  ['argentinos', 'argentina', 'argentinos'], ['alemanes', 'alemana'], ['ecuatorianos', 'ecuatoriana', 'ecuatorianos', 'ecuador'], ['franceses', 'francesa'],
  ['paraguayos', 'paraguaya'], ['pakistanies', 'pakistani', 'pakistanies'], ['portugueses', 'portuguesa'], ['senegaleses', 'senegalesa'], ['rusos', 'rusa'],
  ['brasilenos', 'brasilena'], ['argelinos', 'argelina'], ['bulgaros', 'bulgara'], ['cubanos', 'cubana', 'cubanos'], ['indios', 'india'],
  ['africanos', 'africa'], ['sudamericanos', 'sudamerica', 'sudamericanos'], ['asiaticos', 'asia', 'asiaticos'], ['centroamericanos', 'centroamerica-caribe'],
  ['dominicanos', null, 'dominicanos'], ['bolivianos', null, 'bolivianos'],
];
const DE_LA_CALLE: Topic[] = [
  ...GENTILICIOS.flatMap(([g, residentes, nacionalidad, afiliados]): Topic[] => [
    ...(residentes ? [{ k: [`${g} en espana`, `${g} viven`, `${g} viven en espana`, `${g} hay`, `${g} hay en espana`], ids: [`residentes-nacionalidad-${residentes}`] }] : []),
    ...(nacionalidad ? [{ k: [`${g} han conseguido la nacionalidad`, `${g} han obtenido la nacionalidad`, `${g} con nacionalidad espanola`], ids: [`nacionalidades-${nacionalidad}`] }] : []),
    ...(afiliados ? [{ k: [`${g} afiliados a la seguridad social`, `${g} cotizando`, `${g} trabajan en espana`], ids: [`afiliados-nacionalidad-${afiliados}`] }] : []),
  ]),
  ...([['alemania', 'a', 'de'], ['francia', 'a', 'de'], ['italia', 'a', 'de'], ['reino unido', 'al', 'del'], ['estados unidos', 'a', 'de'], ['china', 'a', 'de'], ['japon', 'a', 'de']] as const).flatMap(([pais, a, de]): Topic[] => [
    { k: ['exporta', 'exportan', 'exportamos', 'vende', 'vendemos'].map((v) => `${v} ${a} ${pais}`), ids: [`exportaciones-${pais.replace(' ', '-')}`] },
    { k: ['importa', 'importan', 'importamos', 'compra', 'compramos'].map((v) => `${v} ${de} ${pais}`), ids: [`importaciones-${pais.replace(' ', '-')}`] },
  ]),
  // Sueldo de un oficio: el grupo de ocupación o de actividad del INE que lo recoge, con su nombre puesto en la respuesta.
  ...([[['camarero', 'camareros'], 'salario-anual-hosteleria'], [['peon', 'peones'], 'salario-anual-ocupacion-peones'],
    [['albanil', 'albaniles'], 'salario-anual-ocupacion-cualificados-construccion'], [['camionero', 'camioneros', 'conductor', 'conductores'], 'salario-anual-ocupacion-conductores'],
    [['directivo', 'directivos', 'gerente', 'gerentes'], 'salario-anual-ocupacion-directivos'], [['dependiente', 'dependientes'], 'salario-anual-ocupacion-restauracion-comercio']] as [string[], string][]).map(([oficios, id]): Topic => (
    { k: oficios.flatMap((o) => ['gana un', 'ganan los', 'cobra un', 'cobran los', 'sueldo de un', 'sueldo de los', 'salario de un', 'salario de los'].map((v) => `${v} ${o}`)), ids: [id] })),
  ...([['industria', ['la industria']], ['energia', ['energia']], ['comercio', ['comercio', 'el comercio']], ['transporte', ['transporte', 'transportes']], ['hosteleria', ['hosteleria', 'la hosteleria']], ['inmobiliarias', ['inmobiliarias']]] as [string, string[]][]).map(([id, xs]): Topic => (
    { k: xs.flatMap((x) => [`cuantas empresas de ${x}`, `cuantas empresas hay de ${x}`, `cuantas empresas hay en ${x}`, `numero de empresas de ${x}`]), ids: [`empresas-${id}`] })),
  ...(['15-44', '45-64', '65-79'].map((t): Topic => {
    const [a, b] = t.split('-');
    return { k: ['muertes', 'muertos', 'defunciones', 'fallecidos'].flatMap((w) => [`${w} entre ${a} y ${b} anos`, `${w} de ${a} a ${b} anos`]), ids: [`defunciones-${t}`] };
  })),
  { k: ['cuanta gente fuma', 'gente que fuma', 'cuantas personas fuman', 'personas que fuman', 'cuantos espanoles fuman', 'fuma'], ids: ['fumadores-diarios', 'estudiantes-tabaco'] },
  { k: ['cuanta gente toma cocaina', 'cuanta gente consume cocaina', 'gente que consume cocaina', 'consumo de cocaina', 'cuantas personas consumen cocaina'], ids: ['cocaina-adultos'] },
  { k: ['cuanta gente toma cannabis', 'cuanta gente fuma cannabis', 'cuanta gente fuma porros', 'cuanta gente consume cannabis'], ids: ['cannabis-adultos', 'estudiantes-cannabis'] },
  { k: ['gana la gente de 26 a 35 anos', 'cobra la gente de 26 a 35 anos', 'sueldo de 26 a 35 anos', 'salario de 26 a 35 anos'], ids: ['salario-medio-hacienda-26-35'] },
  { k: ['sueldo medio en la banca', 'salario medio en la banca', 'sueldo en la banca', 'salario en la banca', 'sueldo de los banqueros', 'cobra un empleado de banca'], ids: ['salario-anual-financieras'] },
  { k: ['ganan las mujeres en la agricultura', 'cobran las mujeres en la agricultura', 'ganan las mujeres en el campo', 'cobran las mujeres en el campo'], ids: ['salario-medio-hacienda-agricultura-mujeres'] },
  { k: ['empleados publicos en sanidad', 'empleados publicos hay en sanidad', 'empleados publicos hay en la sanidad', 'empleados publicos de la sanidad'], ids: ['afiliados-empleo-publico-sanidad'] },
  { k: ['empleados publicos en educacion', 'empleados publicos hay en educacion', 'empleados publicos hay en la educacion', 'empleados publicos de la educacion'], ids: ['afiliados-empleo-publico-educacion'] },
  { k: ['llevan mas de 2 anos buscando trabajo', 'llevan mas de dos anos buscando trabajo', 'llevan mas de 2 anos en paro', 'llevan mas de dos anos en paro', 'parados llevan mas de 2 anos buscando trabajo', 'parados llevan mas de dos anos buscando trabajo'], ids: ['parados-busqueda-mas-2-anos'] },
  { k: ['paro de los jovenes de 25 a 29 anos', 'jovenes de 25 a 29 anos en paro', 'paro entre los jovenes de 25 a 29 anos'], ids: ['tasa-paro-25-29'] },
  { k: ['trabajan a tiempo parcial porque no encuentran otra cosa', 'tiempo parcial porque no encuentran otra cosa', 'tiempo parcial porque no encuentran jornada completa', 'tiempo parcial porque no encuentran trabajo a jornada completa'], ids: ['parcial-involuntario-pct'] },
  { k: ['emisiones de la agricultura', 'emisiones de la ganaderia', 'emisiones del campo', 'contamina la agricultura', 'contamina la ganaderia', 'contamina el campo'], ids: ['emisiones-gei-agricultura'] },
  { k: ['emisiones de la industria', 'contamina la industria'], ids: ['emisiones-gei-industria'] },
  { k: ['puntualidad de los trenes de media distancia', 'puntualidad media distancia'], ids: ['puntualidad-media-distancia'] },
  { k: ['plaguicidas', 'rios contaminados con plaguicidas', 'plaguicidas en los rios', 'pesticidas en los rios'], ids: ['plaguicidas-rios-pct'] },
  { k: ['turistas se alojan en pisos de alquiler', 'turistas en pisos de alquiler', 'turistas se alojan en viviendas de alquiler'], ids: ['turistas-vivienda-alquiler'] },
  { k: ['turistas se alojan en hoteles', 'turistas que van a hoteles'], ids: ['turistas-alojados-hoteles'] },
  { k: ['turistas de estados unidos', 'turistas americanos', 'turistas norteamericanos'], ids: ['turistas-estadounidenses'] },
  { k: ['turistas holandeses'], ids: ['turistas-neerlandeses'] },
  ...['italianos', 'nordicos', 'belgas', 'irlandeses', 'portugueses', 'suizos'].map((g): Topic => ({ k: [`turistas ${g}`], ids: [`turistas-${g}`] })),
  { k: ['gastan los turistas en comida', 'gastan los turistas en comer', 'gasto de los turistas en comida'], ids: ['gasto-turistas-comida'] },
  { k: ['cuanto dinero tienen los hogares en el banco', 'cuanto dinero tienen los espanoles en el banco', 'cuanto dinero tiene la gente en el banco', 'dinero tienen los hogares en el banco', 'dinero tienen los espanoles en el banco', 'dinero tiene la gente en el banco'], ids: ['depositos-hogares-saldo', 'ahorro-hogares-depositos'] },
  { k: ['interes paga espana por su deuda', 'interes paga el estado por su deuda', 'interes paga espana por la deuda', 'interes pagamos por la deuda'], ids: ['deuda-estado-tipo-medio', 'intereses-deuda-pib'] },
  { k: ['lleva hacienda por litro de gasoleo', 'lleva hacienda por litro de diesel', 'impuestos del gasoleo', 'impuestos del diesel', 'impuestos por litro de gasoleo', 'impuestos por litro de diesel'], ids: ['impuestos-gasoleo-litro'] },
  { k: ['lleva hacienda por litro de gasolina'], ids: ['impuestos-gasolina-litro', 'impuestos-gasolina-pct'] },
  { k: ['tienen mas de 30 millones'], ids: ['declarantes-patrimonio-mas-30-millones', 'declarantes-patrimonio'] },
  { k: ['anos se firman las hipotecas', 'anos son las hipotecas', 'anos se piden las hipotecas', 'duracion de las hipotecas', 'plazo de las hipotecas'], ids: ['plazo-hipotecas-vivienda'] },
  { k: ['edad se casan los espanoles', 'edad se casa la gente'], ids: ['edad-primer-matrimonio'] },
  { k: ['empresas que tienen beneficios', 'empresas tienen beneficios', 'empresas que dan beneficios'], ids: ['sociedades-con-beneficios-pct', 'perdidas-declaradas-sociedades'] },
  { k: ['precio de los alimentos', 'precios de los alimentos', 'precio de la comida', 'precios de la comida', 'precio de la alimentacion'], ids: ['ipc-grupo-alimentos', 'ipc-alimentos-elaborados', 'ipc-alimentos-sin-elaborar'] },
  { k: ['subido la ropa', 'sube la ropa', 'precio de la ropa', 'precios de la ropa', 'inflacion de la ropa'], ids: ['ipc-subgrupo-vestido', 'ipc-grupo-vestido'] },
  { k: ['subido los hospitales', 'precio de los hospitales', 'inflacion de los hospitales'], ids: ['ipc-subgrupo-hospitales'] },
  { k: ['gastan las familias en internet y movil', 'gastan los hogares en internet y movil', 'gasto en internet y movil', 'gasto en telefono e internet', 'gastan las familias en telefono e internet'], ids: ['gasto-hogar-comunicaciones'] },
  { k: ['resultados de pisa', 'informe pisa', 'nota en pisa'], ids: ['pisa-matematicas', 'pisa-lectura', 'pisa-ciencias'] },
  { k: ['extranjeros tienen permiso de residencia', 'permisos de residencia hay', 'extranjeros con permiso de residencia'], ids: ['permisos-residencia-vigentes', 'permisos-residencia-nuevos'] },
  { k: ['fondos europeos de recuperacion'], ids: ['fondos-recuperacion-territorio', 'fondos-recuperacion-por-habitante', 'fondos-recuperacion-obligaciones'] },
  { k: ['llegadas de inmigrantes en patera', 'inmigrantes en patera', 'inmigrantes llegan en patera'], ids: ['llegadas-irregulares', 'llegadas-irregulares-canarias'] },
  { k: ['mujeres atendidas por atenpro'], ids: ['atenpro-usuarias'] },
];

const PAGES: { k: string[]; t: string; u: string }[] = [
  { k: ['quien gobierna', 'gobierna', 'gobierno autonomico', 'presidente autonomico', 'presidenta'], t: 'Quién gobierna en cada comunidad', u: '/gobierno/comunidades/' },
  { k: ['ministros', 'ministro', 'ministra', 'consejo de ministros', 'gobierno'], t: 'El Gobierno y sus ministros', u: '/gobierno/' },
  { k: ['riesgos naturales', 'desastres naturales', 'catastrofes naturales', 'volcan de la palma', 'volcanes de la palma', 'erupcion de la palma', 'volcanes activos', 'volcan activo', 'volcanes', 'volcan', 'erupciones', 'erupcion', 'zona inundable', 'zonas inundables', 'inundaciones', 'inundacion', 'dana', 'gota fria', 'riadas', 'temporales'], t: 'Riesgos naturales: inundaciones, volcanes y temporales', u: '/riesgos-naturales/' },
  { k: ['terremotos', 'terremoto', 'seismos', 'seismo', 'ultimos terremotos', 'terremotos hoy', 'terremoto hoy', 'mapa de terremotos', 'sismos', 'temblor', 'temblores', 'mayor terremoto', 'terremotos en españa'], t: 'Terremotos en España: los últimos, por año y el mayor de cada uno', u: '/terremotos/' },
  { k: ['precios del dia', 'precios de hoy', 'mercados del dia', 'mercados hoy', 'cotizaciones de hoy'], t: 'Precios y mercados del día', u: '/mercados/del-dia/' },
  { k: ['renta y edad', 'ciudades mas ricas y mas jovenes', 'ciudades envejecidas y renta'], t: 'Renta y edad media en las ciudades grandes, una frente a otra', u: '/historias/renta-y-edad/' },
  { k: ['paro y renta', 'renta y paro', 'ciudades ricas y paro', 'ciudades pobres y paro'], t: 'Paro y renta en las ciudades grandes, uno frente a otra', u: '/historias/paro-y-renta/' },
  { k: ['esperanza de vida y renta', 'renta y esperanza de vida', 'ciudades ricas viven mas'], t: 'Esperanza de vida y renta en las ciudades grandes, una frente a otra', u: '/historias/esperanza-de-vida-y-renta/' },
  { k: ['precio de la vivienda y renta', 'vivienda y renta', 'renta y vivienda', 'renta y precio de la vivienda'], t: 'Precio de la vivienda y renta en las ciudades grandes, uno frente a otra', u: '/historias/vivienda-y-renta/' },
  { k: ['desigualdad y renta', 'renta y desigualdad', 'ciudades ricas y desiguales'], t: 'Desigualdad y renta en las ciudades grandes, una frente a otra', u: '/historias/desigualdad-y-renta/' },
  { k: ['criminalidad y renta', 'renta y criminalidad', 'delincuencia y renta', 'renta y delincuencia', 'delitos y renta'], t: 'Criminalidad y renta en las ciudades grandes, una frente a otra', u: '/historias/criminalidad-y-renta/' },
  { k: ['detrás del dato', 'detras del dato', 'cruces de datos', 'España frente a Europa', 'cruzar datos'], t: 'Detrás del dato · Comparaciones con la UE', u: '/detras-del-dato/' },
  { k: ['historias con datos', 'datos cruzados', 'historias'], t: 'Historias con datos: dos cifras, una frente a la otra', u: '/historias/' },
  { k: ['simulador de escanos', 'simular escanos', 'ley d hondt', 'dhondt', 'reparto de escanos', 'ultimo escano'], t: 'Simulador de escaños del Congreso', u: '/gobierno/elecciones/simulador/' },
  { k: ['elecciones autonomicas', 'elecciones andaluzas', 'elecciones catalanas', 'elecciones vascas', 'elecciones gallegas', 'elecciones regionales', 'parlamento autonomico'], t: 'Elecciones autonómicas: resultados en cada comunidad', u: '/gobierno/elecciones/autonomicas/' },
  { k: ['elecciones municipales', 'concejales', 'elecciones locales'], t: 'Elecciones municipales desde 1979', u: '/gobierno/elecciones/municipales/' },
  { k: ['elecciones europeas', 'parlamento europeo', 'eurodiputados'], t: 'Elecciones europeas en España desde 1987', u: '/gobierno/elecciones/europeas/' },
  { k: ['nuevo gobierno', 'legislatura', 'investidura', 'en funciones', 'formar gobierno', 'toma de posesion', 'constitucion de las cortes'], t: 'Nueva legislatura: los pasos hasta el Gobierno y sus datos', u: '/legislatura/' },
  { k: ['resultados electorales', 'elecciones generales', 'elecciones', 'quien gano', 'votos', 'voto'], t: 'Elecciones generales por territorio', u: '/gobierno/elecciones/' },
  { k: ['encuestas', 'encuesta', 'sondeos', 'sondeo', 'intencion de voto', 'cis'], t: 'Encuestas electorales', u: '/encuestas/' },
  { k: ['presion fiscal', 'esfuerzo fiscal', 'indice de frank', 'cuantos impuestos se pagan', 'se pagan muchos impuestos', 'impuestos en espana', 'carga fiscal', 'carga tributaria', 'recaudacion fiscal', 'impuestos frente a europa', 'impuestos ocde', 'cuna fiscal', 'cotizaciones sociales', 'de donde salen los impuestos'], t: 'Impuestos: presión fiscal y esfuerzo fiscal', u: '/impuestos/' },
  { k: ['recibo de impuestos', 'a donde van mis impuestos', 'a donde van los impuestos', 'en que se gastan mis impuestos', 'en que se gastan los impuestos', 'cuanto pago de impuestos', 'mis impuestos', 'cotizacion de la empresa', 'coste de un trabajador'], t: 'Tu recibo de impuestos: lo que pagas y a qué se dedica', u: '/calculadoras/recibo-de-impuestos/' },
  { k: ['sueldo del presidente', 'cuanto cobra el presidente', 'sueldo de los ministros', 'cuanto cobra un ministro', 'sueldo de un diputado', 'cuanto cobra un diputado', 'sueldos de los politicos', 'sueldo de los politicos', 'sueldos publicos', 'sueldos de cargos publicos', 'sueldo de un secretario de estado', 'sueldo de los presidentes autonomicos', 'cuanto cobra el presidente autonomico', 'sueldo del presidente de la comunidad', 'sueldo del lehendakari'], t: 'Sueldos de los cargos públicos', u: '/gobierno/sueldos/' },
  { k: ['presupuestos generales', 'presupuestos', 'presupuesto', 'pge'], t: 'Presupuestos Generales del Estado', u: '/presupuestos/' },
  { k: ['votaciones', 'votacion', 'congreso'], t: 'Votaciones del Congreso', u: '/gobierno/votaciones/' },
  { k: ['noticias', 'periodicos', 'medios'], t: 'Noticias, por medios', u: '/noticias/' },
  { k: ['mapa de la inflacion', 'inflacion por provincias', 'ipc por provincias', 'mi inflacion', 'tu inflacion', 'ipc personal', 'inflacion por hogar', 'inflacion de cada hogar', 'inflacion de los hogares', 'cuanto me suben los precios'], t: 'El mapa de la inflación y tu propia inflación', u: '/inflacion/' },
  { k: ['coste de vida', 'coste de vida real', 'inflacion real', 'ipc real', 'ipc real con vivienda', 'inflacion del alquiler', 'ipc con alquiler', 'inflacion inquilinos', 'inflacion hipoteca', 'cuota hipoteca media'], t: 'El coste de vida real según cómo pagas tu casa', u: '/inflacion/#coste-vida' },
  { k: ['todas las tablas', 'tablas del ine', 'tablas de eurostat', 'tablas del banco de espana', 'tablas de las fuentes', 'boletin estadistico', 'catalogo de tablas', 'buscar una tabla'], t: 'Todas las tablas del INE, Eurostat y el Banco de España', u: '/tablas/' },
  { k: ['iprem', 'irph', 'irav', 'interes legal', 'interes legal del dinero', 'interes de demora', 'parametros oficiales', 'pension maxima', 'pension no contributiva', 'ingreso minimo vital', 'base maxima de cotizacion', 'precio del butano', 'bombona de butano', 'tarifa de ultimo recurso', 'tur del gas', 'cuanto puede subir el alquiler', 'tope del alquiler', 'subida del alquiler este ano'], t: 'Parámetros oficiales: IPREM, IRAV, IRPH, interés legal y más', u: '/parametros/' },
  { k: ['hipoteca', 'calculadora', 'calcular'], t: 'Calculadoras: inflación, hipoteca y piso', u: '/calculadoras/' },
  { k: ['previsiones del fmi', 'prevision del fmi', 'previsiones', 'prevision', 'pronostico', 'fondo monetario internacional', 'fmi'], t: 'Previsiones para la economía española: FMI, Comisión, OCDE y Banco de España', u: '/previsiones/' },
  { k: ['paises de la ocde', 'la ocde', 'ocde', 'g20', 'en el mundo', 'banco mundial', 'estados unidos', 'eeuu', 'reino unido', 'japon', 'china'], t: 'España en el mundo: frente a la OCDE y el G20', u: '/mundo/' },
];

const keyOf = (phrase: string) => tokens(phrase).filter((w) => !STOP.has(w)).map(stem);
let compiled: { key: string[]; t: Topic; n: number }[] | null = null;
const topics = () => (compiled ??= [...TOPICS, ...DE_LA_CALLE].flatMap((t, n) => t.k.map((k) => {
  const id = PRINCIPAL.get(k);
  return { key: keyOf(k), t: id && t.ids.includes(id) ? { ...t, ids: [id, ...t.ids.filter((x) => x !== id)] } : t, n };
})).filter((x) => x.key.length > 0));

// En el alquiler la referencia son los portales: el nombre del dato oficial no cambia ese orden. Tampoco en
// «energía renovable» y «viviendas turísticas», que son también la forma corriente de preguntar por el tema:
// se da antes la electricidad renovable del mes (Red Eléctrica, la fuente original, que va dos meses por delante de
// Eurostat) y el porcentaje de viviendas.
// «Precio de los hoteles» pregunta por lo que cuesta la habitación, no por cuánto ha cambiado el índice de precios.
const SIN_NOMBRE_ENTERO = new Set(['precio-alquiler', 'alquiler-medio', 'alquiler-m2', 'alquiler-indice', 'renovables', 'viviendas-turisticas', 'precios-hoteleros']);
// Estos solo valen por su nombre si la pregunta es el nombre y nada más («Electricidad renovables», la de Eurostat).
const SOLO_NOMBRE_EXACTO = new Set(['electricidad-renovables']);
// Palabras del nombre de un dato que acotan a quién se mide: si la pregunta no las lleva, ese dato no vale por su nombre.
const SOLO_SI_SE_NOMBRA = ['discapacidad'].map((w) => stem(w));
const nombresCache = new WeakMap<AskIndex, { id: string; name: string[] }[]>();
/** El indicador cuyo nombre completo (dos palabras o más, sin «de», «la»…) aparece seguido en la pregunta; el más largo. */
function nombreEntero(ix: AskIndex, seq: string[]): { id: string; from: number; len: number } | null {
  let lista = nombresCache.get(ix);
  if (!lista) {
    lista = Object.entries(ix.ind).filter(([id]) => !SIN_NOMBRE_ENTERO.has(id))
      .map(([id, i]) => ({ id, name: tokens(i[0].replace(/\b[12]\d{3}\b/g, ' ')).filter((w) => !STOP.has(w)).map(stem) })).filter((x) => x.name.length >= 2);
    nombresCache.set(ix, lista);
  }
  let mejor: { id: string; from: number; len: number } | null = null;
  for (const { id, name } of lista) {
    if (name.length > seq.length || (mejor && name.length <= mejor.len)) continue;
    if (SOLO_NOMBRE_EXACTO.has(id) && name.length !== seq.length) continue;
    for (let s = 0; s + name.length <= seq.length; s++) {
      if (name.every((w, j) => seq[s + j] === w)) { mejor = { id, from: s, len: name.length }; break; }
    }
  }
  return mejor;
}

const aniosCache = new WeakMap<AskIndex, RegExp[]>();
/** Los años que forman parte del nombre de un indicador, con la palabra que llevan delante («umbral de 2008»). */
function aniosDeNombre(ix: AskIndex): RegExp[] {
  let lista = aniosCache.get(ix);
  if (!lista) {
    const frases = Object.values(ix.ind).flatMap((i) => [...norm(i[0]).matchAll(/([a-z]+(?: de)?) ([12]\d{3}(?:-[12]\d{3})?)(?![\d-])/g)].map((m) => `${m[1]}|${m[2]}`));
    lista = [...new Set(frases)].map((f) => { const [antes, anio] = f.split('|'); return new RegExp(`\\b(${antes}) ${anio}(?![\\d-])`, 'g'); });
    aniosCache.set(ix, lista);
  }
  return lista;
}

const ARTICLE = /^(el|la|los|las|a|o|l|els|les|es|sa|ses|as|os) /;
type Names = Map<string, Place[]>;
const namesCache = new WeakMap<AskIndex, Names>();
/** Nombres de lugar, ya normalizados, con todos los lugares que se llaman así. */
export function namesOf(ix: AskIndex): Names {
  let m = namesCache.get(ix);
  if (m) return m;
  m = new Map();
  const add = (name: string, p: Place) => {
    for (const part of name.split('/')) {
      const k = tokens(part).join(' ');
      if (!k) continue;
      for (const alias of [k, k.replace(ARTICLE, '')]) {
        if (alias.length < 3 && alias !== k) continue;
        const list = m!.get(alias);
        if (!list) m!.set(alias, [p]);
        else if (!list.includes(p)) list.push(p);
      }
    }
  };
  add('España', { level: 'es', code: '', name: 'España', href: '/', kind: 'España' });
  const EXTRA: Record<string, string[]> = { '04': ['Islas Baleares', 'Illes Balears'], '05': ['Islas Canarias'], '09': ['Catalunya'], '10': ['Comunitat Valenciana', 'País Valenciano'], '12': ['Galiza'], '13': ['Comunidad de Madrid'], '14': ['Región de Murcia'], '16': ['Euskadi'], '03': ['Principado de Asturias'], '15': ['Comunidad Foral de Navarra'], '08': ['Castilla La Mancha'] };
  for (const [code, name, href] of ix.ccaa) {
    const p: Place = { level: 'ccaa', code, name, href, kind: Number(code) >= 18 ? 'ciudad autónoma' : 'comunidad autónoma', ccaa: code };
    add(name, p);
    for (const x of EXTRA[code] ?? []) add(x, p);
  }
  const PROV_EXTRA: Record<string, string[]> = { '01': ['Araba'], '15': ['La Coruña'], '17': ['Gerona'], '20': ['Guipúzcoa'], '25': ['Lérida'], '32': ['Orense'], '48': ['Vizcaya'], '38': ['Tenerife'], '07': ['Illes Balears'], '03': ['Alacant'], '12': ['Castelló'], '46': ['València'] };
  // El INE también publica estas cuatro provincias con el nombre bilingüe completo (tabla 65349).
  const oficialBilingue: Record<string, string> = {
    '01': 'Araba/Álava', '03': 'Alicante/Alacant', '12': 'Castellón/Castelló', '46': 'Valencia/València',
  };
  const provName = new Map(ix.prov.map((p) => [p[0], p[1]]));
  for (const [code, name, href, ccaa] of ix.prov) {
    // Las provincias que son toda su comunidad (Madrid, Murcia...) ya están como comunidad.
    if (ix.ccaa.some((c) => c[2] === href)) continue;
    const p: Place = { level: 'prov', code, name, href, kind: 'provincia', prov: code, ccaa };
    add(name, p);
    for (const x of PROV_EXTRA[code] ?? []) add(x, p);
    if (oficialBilingue[code]) add(placeKey(oficialBilingue[code]), p);
  }
  const provCcaa = new Map(ix.prov.map((p) => [p[0], p[3]]));
  const slug = (x: string) => norm(x).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const MUNI_EXTRA: Record<string, string[]> = { '15030': ['La Coruña'], '17079': ['Gerona'], '25120': ['Lérida'], '32054': ['Orense'], '20069': ['San Sebastián', 'Donostia'], '01059': ['Vitoria', 'Gasteiz'], '31201': ['Pamplona', 'Iruña'], '07040': ['Palma de Mallorca'], '35016': ['Las Palmas'], '12040': ['Castellón'], '03065': ['Elche'], '08101': ['Hospitalet'], '38023': ['La Laguna'], '38038': ['Santa Cruz'], '11020': ['Jerez'], '07026': ['Ibiza'], '07032': ['Mahón'], '07015': ['Ciudadela'], '07046': ['San Antonio Abad'] };
  let rank = 0;
  for (const [code, name, flag] of ix.muni) {
    const pv = code.slice(0, 2);
    const href = flag === 0 ? `/territorios/municipios/?m=${code}` : `/municipio/${slug(name)}${flag === 2 ? `-${slug(provName.get(pv) ?? code)}` : ''}/`;
    const p: Place = { level: 'muni', code, name, href, kind: `municipio de ${provName.get(pv) ?? ''}`, prov: pv, ccaa: provCcaa.get(pv), rank };
    add(name, p);
    for (const x of MUNI_EXTRA[code] ?? []) add(x, p);
    // Las ciudades grandes también por su nombre corto: «Pozuelo» (de Alarcón), «Jerez» (de la Frontera).
    if (rank++ <= 300) for (const part of name.split('/')) { const cut = part.split(/ de(?: |l )/i)[0]; if (cut !== part && cut.length > 4) add(cut, p); }
  }
  namesCache.set(ix, m);
  return m;
}

/** ¿Tiene el indicador datos en ese nivel? */
export function hasLevel(ix: AskIndex, id: string, level: Level): boolean {
  const i = ix.ind[id];
  if (!i) return false;
  return level === 'es' ? true : !!(i[3] & (level === 'ccaa' ? 1 : level === 'prov' ? 2 : 4));
}

/** Comparación de ida y vuelta: Date normaliza, por ejemplo, el 31 de febrero. */
export function diaValido(iso: string): boolean {
  const d = new Date(iso + 'T00:00:00Z');
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}

/** «Isla Cristina» y «Isla Mayor» son municipios. La petición explícita usa «isla de». */
export function pideIsla(q: string): boolean {
  const texto = norm(q);
  if (/\b(?:municipio|provincia)\s+(?:de\s+)?(?:la\s+)?isla\b/.test(texto)) return false;
  return /\bisla\s+(?:de|del)\s+\S/.test(texto)
    || /\bisla\s+(?:tenerife|gran canaria|lanzarote|fuerteventura|la palma|la gomera|el hierro|la graciosa|mallorca|menorca|ibiza|formentera)\b/.test(texto)
    || /\b(?:tenerife|gran canaria|lanzarote|fuerteventura|la palma|la gomera|el hierro|la graciosa|mallorca|menorca|ibiza|formentera)\s*\(isla\)/.test(texto);
}

// Cobertura insular de E30308B_000002: ES709, ES705, ES708, ES704, ES707, ES706 y ES703.
export const visorParoIstac = 'https://www3.gobiernodecanarias.org/istac/statistical-visualizer/visualizer/data.html?agencyId=ISTAC&resourceId=E30308B_000002&resourceType=dataset&version=~latest';
export function islaConParoIstac(texto: string, tipoIsla = false): boolean {
  const isla = '(?:tenerife|gran canaria|lanzarote|fuerteventura|la palma|la gomera|el hierro)';
  const lugar = norm(texto).trim();
  const finNombre = '(?=$|[,.?!;:]|\\s+(?:[0-9]|[tq][1-4]\\b|en\\b|desde\\b|hasta\\b|entre\\b|hoy\\b))';
  return new RegExp('\\bisla\\s+(?:de\\s+)?' + isla + finNombre + '|\\b' + isla + '\\s*\\(isla\\)').test(lugar)
    || (tipoIsla && new RegExp('^' + isla + '$').test(lugar));
}

const DEUDA_MUNICIPAL = 'ayto-deuda-habitante';
const DEUDA_GENERAL = new Set(['deuda-pib', 'deuda-publica-por-habitante']);

export function parse(q: string, ix: AskIndex): Parsed {
  const consulta = norm(q);
  const meses = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
  const nombreMes = meses.map(m => m + '|' + m.slice(0, 3)).join('|');
  const mesAnio = new RegExp('\\b(' + nombreMes + ')[.\\s-]+(?:de\\s+)?([12]\\d{3})\\b', 'g');
  const diaMesAnio = new RegExp('\\b(\\d{1,2})\\s+de\\s+(' + nombreMes + ')\\s+de\\s+([12]\\d{3})\\b', 'g');
  const ordinales = ['primer','segundo','tercer','cuarto'];
  const normalizada = consulta
    .replace(/\bpor favor\b/g, ' ')
    .replace(/^\W*(?:(?:me |nos )?(?:puedes|podrias|puede|podria) (?:decir|indicar|mostrar)(?:me|nos)?|(?:me gustaria|quiero|quisiera) saber|dime|indicame|muestrame)\b/, ' ')
    .replace(/\binstituto nacional de ciberseguridad\b/g, 'incibe')
    .replace(/\b(?:a lo largo de(?:l)?|durante todo el) ano\b/g, 'durante el ano')
    .replace(/\bsegun (?:los )?datos oficiales\b/g, ' ')
    // La gente la llama de las dos formas, y los nombres de los datos dicen «según Hacienda».
    .replace(/\bsegun la agencia tributaria\b/g, 'segun hacienda')
    // «El año pasado» es el último año entero; «que / con el año pasado» compara y se deja.
    .replace(/\b(?:del|el) ultimo trimestre\b/g, ' ')
    .replace(/\b(?:del|el) mes pasado\b/g, () => {
      const hoy = new Date();
      return new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() - 1, 1)).toISOString().slice(0,7);
    })
    .replace(/\b(\d{1,2})\/(\d{1,2})\/([12]\d{3})\b/g, (_, d, m, y) => y + '-' + m.padStart(2,'0') + '-' + d.padStart(2,'0'))
    .replace(/\b(\d{1,2})\/([12]\d{3})\b/g, (_, m, y) => y + '-' + m.padStart(2,'0'))
    .replace(/\b([12]\d{3})\/(\d{1,2})\b/g, (_, y, m) => y + '-' + m.padStart(2,'0'))
    .replace(/\b(primer|segundo) semestre\s+(?:de\s+)?([12]\d{3})\b/g, (_, s, y) => y + (s === 'primer' ? '-S1' : '-S2'))
    .replace(/\b([12]\d{3})[-\s]*s\s*(\d)\b/g, '$1-S$2')
    .replace(/\bs\s*(\d)[-\s]*(?:de\s+)?([12]\d{3})\b/g, '$2-S$1')
    .replace(/\b(\d)[º.ª]*\s*(?:semestre|s)[-\s]*(?:de\s+)?([12]\d{3})\b/g, '$2-S$1')
    .replace(/(?<!\b(?:que|con) )\b(?:el|del) ano pasado\b/g, ' ' + (new Date().getFullYear() - 1) + ' ')
    // «¿Cuántos muertos hubo en las carreteras?»: el verbo en medio separa las dos palabras del tema.
    .replace(/\b(muertos|fallecidos|heridos)\s+(?:hubo|hay|ha habido|han habido)\s+(?=(?:en\s+)?(?:las?\s+|el\s+)?(?:carreteras?|trafico)\b)/g, '$1 ')
    .replace(diaMesAnio, (_, d, m, y) => y + '-' + String(meses.findIndex(mes => mes.startsWith(m)) + 1).padStart(2, '0') + '-' + d.padStart(2, '0'))
    .replace(/\b([12]\d{3})-(\d{1,2})-(\d{1,2})\b/g, (_, y, m, d) => y + '-' + m.padStart(2,'0') + '-' + d.padStart(2,'0'))
    .replace(/\b(primer|segundo|tercer|cuarto) trimestre\s+(?:de\s+)?([12]\d{3})\b/g,
      (_, ordinal, anio) => anio + '-Q' + (ordinales.indexOf(ordinal) + 1))
    .replace(/\b([12]\d{3})[-\s]*([1-4])[º.ª]*\s*[tq]\b/g, '$1-Q$2')
    .replace(/\b([12]\d{3})[-\s]*[tq]\s*(\d)\b/g, '$1-Q$2')
    .replace(/\b[tq]\s*(\d)[-\s]*(?:de\s+)?([12]\d{3})\b/g, '$2-Q$1')
    .replace(/\b(\d)[º.ª]*\s*(?:trimestre|t|q)[-\s]*(?:de\s+)?([12]\d{3})\b/g, '$2-Q$1')
    .replace(mesAnio, (_, mes, anio) => anio + '-' + String(meses.findIndex(m => m.startsWith(mes)) + 1).padStart(2, '0'));
  // «Riesgo de pobreza con el umbral de 2008», «Fondos de cohesión 2021-2027»: ese año es parte del nombre, no el periodo pedido.
  const sinNombres = aniosDeNombre(ix).reduce((t, re) => t.replace(re, '$1 '), normalizada);
  const fechas: string[] = [];
  const sinFechas = sinNombres.replace(/\b[12]\d{3}(?:-[QS]\d|-\d{2}(?:-\d{2})?)?\b/g, fecha => {
    fechas.push(fecha);
    return ' ';
  });
  const serpavi = /\bserpavi\b/.test(consulta) || /\balquiler\b/.test(consulta) && /\b(?:oficial|pagado)\b/.test(consulta);
  const all = tokens(sinFechas);
  const used = all.map(() => false);
  const out: Parsed = { ids: [], place: null, also: [], year: null, links: [], unknown: [], serpavi };
  const imposible = fechas.find(t => (t.length === 10 && !diaValido(t))
    || /^\d{4}-S[03-9]$/.test(t) || (/^\d{4}-\d{2}$/.test(t) && !diaValido(t + '-01')));
  if (imposible) out.avisoConsulta = 'La fecha ' + imposible + ' no existe en el calendario.';
  else if (pideIsla(consulta)) out.avisoConsulta = 'La serie territorial no ofrece datos para la isla solicitada. Puedes consultar su provincia por separado.';
  if (fechas.length) {
    out.year = Number(fechas[0].slice(0, 4));
    out.periodo = { prefijo: fechas[0], desde: /\bdesde\b/.test(consulta), otro: fechas[1] };
  }

  // Tema: la frase más larga de la lista que aparece en la pregunta (sin contar «de», «la»...).
  const content = all.map((w, k) => ({ w: stem(w), k })).filter((x) => !STOP.has(all[x.k]) && !used[x.k]);
  // «Puerto Real», «Puerto de la Cruz», «Arroyo de la Luz»: una palabra corriente que es parte del nombre entero de
  // un lugar no es el tema de la pregunta (los puertos, la luz).
  const enNombre = new Set<number>();
  const nombres = namesOf(ix);
  for (let len = Math.min(7, all.length); len >= 2; len--) {
    for (let s = 0; s + len <= all.length; s++) {
      if (nombres.has(all.slice(s, s + len).join(' '))) for (let k = s; k < s + len; k++) if (AMBIG.has(all[k])) enNombre.add(k);
    }
  }
  let best: { len: number; weak: boolean; n: number; at: number[]; t: Topic } | null = null;
  for (const c of topics()) {
    const len = c.key.length;
    for (let s = 0; s + len <= content.length; s++) {
      if (!c.key.every((w, j) => content[s + j].w === w)) continue;
      if (len === 1 && enNombre.has(content[s].k)) continue;
      const cand = { len, weak: !!c.t.weak, n: c.n, at: content.slice(s, s + len).map((x) => x.k), t: c.t };
      if (!best || cand.len > best.len || (cand.len === best.len && best.weak && !cand.weak)) best = cand;
      break;
    }
  }
  // Nombre completo: si la pregunta lleva entero el nombre de un indicador («confianza en el Gobierno»,
  // «trabajadores de baja»), ese dato va antes que el primero del tema. Solo nombres de dos palabras o más,
  // y nunca en el alquiler, donde mandan los portales (se dice de quién es cada cifra).
  const entero = nombreEntero(ix, content.map((x) => x.w));
  if (entero && entero.len >= (best?.len ?? 0)) {
    const delTema = best && best.t.ids.includes(entero.id);
    const ids = delTema ? [entero.id, ...best!.t.ids.filter((id) => id !== entero.id)] : [entero.id];
    best = { len: entero.len, weak: false, n: best?.n ?? 0, at: content.slice(entero.from, entero.from + entero.len).map((x) => x.k), t: { k: [ix.ind[entero.id][0]], ids } };
    const desde = best.at[0], hasta = best.at[best.at.length - 1];
    out.nombre = { id: entero.id, resto: all.filter((_, k) => k < desde || k > hasta).join(' ') };
  }
  if (best) {
    out.ids = best.t.ids.filter((id) => ix.ind[id]);
    for (const k of best.at) used[k] = true;
    // El verbo puede separar la medida del organismo («salarios que pagó FOGASA»).
    const texto = all.join(' ');
    // El verbo y el organismo pueden separar la medida del tema.
    const tema = out.ids[0] ?? '';
    // «¿Cuánta temporalidad hay en el sector público?»: el verbo separa el dato del sector.
    if (tema === 'temporalidad') {
      const sector = /\bsector publico\b|\badministracion(?:es)? publicas?\b/.test(texto) ? 'publico' : /\bsector privado\b|\bempresas? privadas?\b/.test(texto) ? 'privado' : null;
      if (sector && ix.ind['temporalidad-sector-' + sector]) {
        out.ids = ['temporalidad-sector-' + sector];
        all.forEach((w, k) => { if (/^(?:sector|publico|privado|administracion|administraciones|publicas?|empresas?|privadas?)$/.test(w)) used[k] = true; });
      }
    }
    if (tema.startsWith('dgoj-')) {
      const medidas = [
        ['activas', 'activas'], ['nuevas', 'nuevas'], ['margen', 'margen'], ['marketing', 'marketing'],
        ['depositos', 'depositos'], ['retiradas', 'retiradas'], ['ingresaron', 'depositos'], ['retiraron', 'retiradas'],
        ['ingreso', 'depositos'], ['retiro', 'retiradas'],
      ].filter(([palabra]) => all.includes(palabra));
      if (medidas.length === 1) out.ids = ['dgoj-' + medidas[0][1]];
    }
    if (tema.startsWith('enesa-')) {
      if (all.includes('capital')) out.ids = ['enesa-capital'];
      else if (/\b(superficie|hectareas)\b/.test(texto)) out.ids = ['enesa-superficie'];
      else if (/\b(indemnizaciones|indemnizo|abono|pago)\b/.test(texto)) out.ids = ['enesa-indemnizaciones'];
    }
    if (tema.startsWith('oaut-') && /\b(resueltas|resolvio|resolvieron)\b/.test(texto)) out.ids = ['oaut-resueltas'];
    if (tema.startsWith('aesan-')) {
      if (all.includes('rechazos')) out.ids = ['aesan-rechazos'];
      else if (all.includes('alertas')) out.ids = ['aesan-alertas'];
    }
    if (tema.startsWith('bibliotecas-')) {
      if (all.includes('visitas')) out.ids = ['bibliotecas-visitas'];
      else if (all.includes('impresos') && /\b(prestaron|prestamos)\b/.test(texto)) out.ids = ['bibliotecas-prestamos'];
    }
    if (tema.startsWith('licencias-') && /\b(femeninas|mujeres)\b/.test(texto)) out.ids = ['licencias-mujeres'];
    if (all.includes('oepm') && !/\beuropeas?\b/.test(texto)) {
      if (all.includes('marcas')) out.ids = ['oepm-marcas'];
      else if (all.includes('patentes')) out.ids = ['oepm-patentes'];
    }
    if (/\bfogasa\b|\bfondo de garantia salarial\b/.test(texto)) {
      const medidas = ['expedientes', 'trabajadores', 'salarios', 'indemnizaciones'].filter(m => all.includes(m));
      if (all.includes('personas') && !medidas.length) medidas.push('trabajadores');
      if (medidas.length === 1 && ix.ind['fogasa-' + medidas[0]]) out.ids = ['fogasa-' + medidas[0]];
    }
    if (out.ids[0]?.startsWith('ccs-')) {
      const causa = /\b(terremotos?|seismos?)\b/.test(texto) ? 'terremotos' : /\b(temporal|temporales|viento|tornados?)\b/.test(texto) ? 'temporales' : 'inundaciones';
      if (/\b(indemnizaciones|indemnizacion|indemnizo|pago|pagado|paga|importe|euros)\b/.test(texto)) out.ids = [`ccs-${causa}-indemnizaciones`];
      else if (all.includes('expedientes')) out.ids = [`ccs-${causa}-expedientes`];
    }
    if (out.ids[0]?.startsWith('aemps-') && texto.includes('impacto mayor')) out.ids = ['aemps-impacto-mayor'];
    out.ids = out.ids.filter(id => ix.ind[id]);
    // «¿Ha subido…?» se contesta mejor con el indicador que ya mide la subida; «¿cuánto cuesta…?», con el que da el precio.
    const text = all.join(' ');
    const first = /(^| )(subi|sube|baja|baj[oó]|bajad|aument|crec|caid|cae|encarec|abarat|dispar|increment)/.test(text) ? 'v' : /(^| )(cuesta|cuestan|vale|valen|precio|precios|coste)( |$)/.test(text) ? 'n' : null;
    if (first) out.ids = [...out.ids.filter((id) => ix.ind[id][4] === first), ...out.ids.filter((id) => ix.ind[id][4] !== first)];
  }

  // Países, la Unión Europea y presidentes: llevan a su página (y sus palabras ya no pueden ser un municipio: «La Unión»).
  const consume = (phrase: string): boolean => {
    const want = tokens(phrase);
    if (!want.length) return false;
    for (let s = 0; s + want.length <= all.length; s++) {
      if (want.every((w, j) => !used[s + j] && all[s + j] === w)) { for (let j = 0; j < want.length; j++) used[s + j] = true; return true; }
    }
    return false;
  };
  if (['la union europea', 'union europea', 'eurozona', 'zona euro', 'europa', 'la ue', 'ue'].some(consume)) out.links.push({ t: 'España en Europa', u: '/europa/', k: 'Sección' });
  for (const [name, href] of ix.pais) if (consume(name)) out.links.push({ t: `España frente a ${name}`, u: href, k: 'Europa' });
  for (const [name, href, title] of ix.pres) if (consume(name)) out.links.push({ t: title, u: href, k: 'Balance de mandato' });
  for (const pg of PAGES) if (pg.k.some(consume)) out.links.push({ t: pg.t, u: pg.u, k: 'Página' });

  // Lugar: el nombre más largo entre las palabras que quedan.
  const names = namesOf(ix);
  let found: { places: Place[]; from: number; len: number } | null = null;
  for (let len = Math.min(7, all.length); len >= 1 && !found; len--) {
    for (let s = 0; s + len <= all.length; s++) {
      if (used.slice(s, s + len).some(Boolean)) continue;
      if (len === 1 && (STOP.has(all[s]) || FILLER.has(all[s]))) continue;
      const places = names.get(all.slice(s, s + len).join(' '));
      if (!places) continue;
      // Una sola palabra que solo es un pueblo pequeño («Viver») cuenta si va detrás de «en» o «de»; si además es
      // una palabra corriente («Camas», «Oliva»), solo detrás de «en» (o de «de» si es una ciudad grande: «población de Pinto»).
      const big = places.filter((p) => p.level !== 'muni' || (p.rank ?? 0) < 1500);
      const prep = s > 0 && PREP.has(all[s - 1]);
      // La pregunta es solo el nombre («Abejar», «cómo va Abejar», «informe de Abejar»): vale cualquier pueblo, por pequeño que sea.
      const solo = all.every((w, k) => (k >= s && k < s + len) || STOP.has(w) || SOLO_LUGAR.has(w));
      const ok = len > 1 || solo ? places : AMBIG.has(all[s]) ? (s > 0 && all[s - 1] === 'en' ? places : places.filter((p) => p.level !== 'muni' || (prep && (p.rank ?? 999) < 300))) : prep ? places : big;
      if (!ok.length) continue;
      found = { places: ok, from: s, len };
      break;
    }
  }
  if (found) {
    for (let k = found.from; k < found.from + found.len; k++) used[k] = true;
    const before = all.slice(Math.max(0, found.from - 3), found.from).join(' ');
    const nivel = before + ' ' + (all[found.from + found.len] ?? '');
    const want: Level | null = /provincia/.test(nivel) ? 'prov' : /comunidad|region/.test(nivel) ? 'ccaa' : /municipio|ciudad|pueblo|ayuntamiento/.test(nivel) ? 'muni' : null;
    const order: Level[] = ['es', 'muni', 'prov', 'ccaa'];
    const first = new Map<Level, Place>();
    for (const p of found.places) if (!first.has(p.level)) first.set(p.level, p);
    // Una provincia uniprovincial comparte ficha con la comunidad, pero conserva su propia serie.
    if (want === 'prov' && !first.has('prov') && first.has('ccaa')) {
      const row = ix.prov.find((p) => p[2] === first.get('ccaa')?.href);
      if (row) {
        const [code, name, href, ccaa] = row;
        first.set('prov', { level: 'prov', code, name, href, kind: 'provincia', prov: code, ccaa });
      }
    }
    const list = order.map((l) => first.get(l)).filter((p): p is Place => !!p);
    // Si el nombre vale para varios niveles se elige el que se ha dicho («provincia de Málaga»); si no, el más
    // pequeño que tenga el dato pedido: la ciudad antes que la provincia.
    const id = out.ids[0];
    const pick = (want && list.find((p) => p.level === want)) || (id && list.find((p) => out.ids.some((x) => hasLevel(ix, x, p.level)))) || list[0];
    if (want) out.nivelPedido = want;
    out.place = pick;
    out.also = list.filter((p) => p !== pick);
    // «Deuda en Santa Olalla del Cala»: la de su ayuntamiento, no la de su comunidad. Solo si el nombre es de un municipio:
    // «deuda de Madrid» sigue siendo la de la comunidad.
    if (pick.level === 'muni' && DEUDA_GENERAL.has(out.ids[0]) && hasLevel(ix, DEUDA_MUNICIPAL, 'muni')) out.ids = [DEUDA_MUNICIPAL, ...out.ids.filter((x) => x !== DEUDA_MUNICIPAL)];
  }

  // Por nombre: un indicador cuyo nombre tenga todas las palabras. Se usa si no hay tema de la lista, o si lo hay
  // pero sobran palabras («hipotecas a tipo fijo» es más que «hipotecas»).
  const byName = (words: string[]) => (words.length ? Object.entries(ix.ind)
    .map(([id, i]) => ({ id, name: tokens(i[0]).filter((w) => !STOP.has(w)).map(stem) }))
    // Todas las palabras tienen que estar en el nombre y cubrir al menos la mitad de él: «presupuesto» solo no es
    // «Inversiones del Ministerio de Transportes: presupuesto».
    .filter((x) => words.every((w) => x.name.some((n) => n === w || (w.length >= 4 && n.startsWith(w)))) && words.length * 2 >= x.name.length)
    // Un dato de un grupo de población solo sale si se nombra el grupo: «tasa de actividad» no es la de las personas con discapacidad.
    .filter((x) => SOLO_SI_SE_NOMBRA.every((g) => !x.name.includes(g) || words.includes(g)))
    .sort((a, b) => a.name.length - b.name.length)
    .slice(0, 4).map((h) => h.id) : []);
  const left = all.filter((w, k) => !used[k] && !STOP.has(w) && !FILLER.has(w));
  if (left.length || !out.ids.length) {
    const hits = byName([...(best ? best.at.map((k) => all[k]) : []), ...left].map(stem));
    if (hits.length && !/^(?:fogasa|ccs|aepd|aemps|oepm)-/.test(out.ids[0])) out.ids = [...hits, ...out.ids.filter((id) => !hits.includes(id))];
    // Con un tema ya reconocido no cuentan como «sin entender» ni las palabras genéricas de medida
    // («precio de la gasolina», «tasa de pobreza») ni otro nombre del mismo tema («emisiones de CO2»).
    else if (best) {
      const delTema = new Set(best.t.k.flatMap((k) => tokens(k)).map(stem));
      const id = out.ids[0];
      // «Según el INE» solo sobra si coincide con la fuente de la serie.
      const nivel = out.place?.level;
      const fuente = (nivel && nivel !== 'es' && ix.fuentesTerritoriales?.[id]?.[nivel]) || ix.ind[id]?.[6];
      const sigla = fuente?.match(/^[A-Z]{3,}\b/)?.[0].toLowerCase();
      const cita = sigla && all.includes(sigla);
      out.unknown = left.filter((w) => {
        if (delTema.has(stem(w))) return false;
        if (id === 'oepm-patentes' && w === 'patentes' || id === 'oepm-marcas' && w === 'marcas') return false;
        if (cita && (w === sigla || w === 'segun' || w === 'registro')) return false;
        // «Registraron» no cambia la medida. «Registrado» sí distingue el paro registrado de la tasa.
        if (/^(?:registraron|contabilizaron|contabilizo|disponibles?)$/.test(w)) return false;
        if (id?.startsWith('dgoj-')) {
          if (/^(?:dgoj|juego|online|linea|operadores)$/.test(w) || w === id.slice(5)) return false;
          if (id === 'dgoj-activas' || id === 'dgoj-nuevas') return !/^(cuentas|estuvieron|abrieron)$/.test(w);
          if (id === 'dgoj-depositos') return !/^(?:dinero|euros|importe|cuentas|ingreso|ingresaron)$/.test(w);
          if (id === 'dgoj-retiradas') return !/^(?:dinero|euros|importe|cuentas|retiro|retiraron)$/.test(w);
          return !/^(?:dinero|euros|importe|apuesta|aposto|apostaron|jugo|jugado|juega)$/.test(w);
        }
        if (id?.startsWith('oaut-')) return !/^(?:oaut|oficina|telecomunicaciones|reclamaciones|usuario|atencion)$/.test(w)
          && !(id === 'oaut-resueltas' ? /^(resolvio|resolvieron|resueltas)$/ : /^(recibio|recibidas|recibieron|reciben)$/).test(w);
        if (id?.startsWith('enesa-')) return !/^(?:agrario|seguro|enesa|agroseguro|seguros|agrarios|euros|asegurado|aseguradas|contrataron|contratadas)$/.test(w)
          && w !== id.slice(6) && !(id === 'enesa-indemnizaciones' && /^(?:pago|abono|indemnizo|cobran)$/.test(w));
        if (id?.startsWith('aesan-')) return !/^(?:aesan|sciri|red|alimentaria|alimentarias|registrado|gestiono|gestionaron|tramito|frontera)$/.test(w) && w !== id.slice(6);
        if (id?.startsWith('bibliotecas-')) return !/^(?:bibliotecas|censo|censadas|espanolas|recibieron)$/.test(w)
          && !(id === 'bibliotecas-visitas' && w === 'visitas')
          && !(id === 'bibliotecas-prestamos' && /^(?:libros|impresos|prestaron|domicilio|domiciliarios)$/.test(w));
        if (id === 'licencias-mujeres') return !/^(?:mujeres|licencias|deportivas|federadas|femeninas|tuvieron)$/.test(w);
        if (id === 'cine-estrenos') return !/^(?:peliculas|estrenaron|cines|salas|cine)$/.test(w);
        if (id === 'cine-recaudacion') return !/^(?:recaudaron|recaudo|ingresos|cines|salas|cine|euros|dinero)$/.test(w);
        if (id?.startsWith('fogasa-')) return !/^(?:fogasa|pago|pagado|pagados|abonados|abono|abonado|euros|dinero|importe|recibieron|cobraron|pagos|tramito|fondo|garantia|salarial)$/.test(w) && w !== id.slice(7);
        if (id?.startsWith('oepm-')) return !/^(?:solicitudes|solicitaron|recibio|pidieron|presentaron|ante|oepm)$/.test(w);
        if (id?.startsWith('ccs-')) return !/^(?:expedientes|indemnizo|pago|pagado|paga|indemnizaciones|importe|euros|consorcio|ccs|inundaciones|inundacion|terremotos?|temporal|temporales|viento|tramito|bienes|danos)$/.test(w);
        if (id === 'aepd-notificaciones') return !/^(?:aepd|recibio|notificaciones|brechas|personales|notificaron)$/.test(w);
        if (id?.startsWith('aemps-')) return !/^(?:presentaciones|medicamentos|suministro|problemas|impacto|mayor|aemps|comerciales)$/.test(w);
        if (!id?.startsWith('incibe-')) return !GENERICAS.has(w);
        // En INCIBE se cuentan consultas, sistemas o incidentes. No mezclar sus verbos ni sus unidades.
        if (cita && w === 'balance') return false;
        if (/^(?:cantidad|fueron|registro|registrados?)$/.test(w)) return false;
        if (id === 'incibe-consultas-017') return !/^(?:consultas?|telefono|servicio|ciberseguridad|ayuda|linea|atendio|atendieron|atendid[ao]s?|recibio|recibieron|recibidas?)$/.test(w);
        if (id === 'incibe-sistemas-vulnerables') return !/^(?:detecto|detectaron|detectados?)$/.test(w);
        return !/^(?:incidentes?|casos?|gestiono|gestionaron|gestionados?)$/.test(w);
      });
    }
    else out.unknown = left;
  }
  // «Vino» es relleno como verbo («¿cuánta gente vino?»), pero «exportaciones de vino» pide un producto.
  if (out.ids.length && /\bde(?:l)? vino\b/.test(consulta) && !norm(ix.ind[out.ids[0]][0]).includes('vino')) out.unknown.push('vino');
  // Palabras que en otras preguntas son de relleno cambian aquí la unidad solicitada.
  const medida = out.ids[0] ?? '';
  if (/^(?:dgoj-|licencias-mujeres|bibliotecas-|aesan-)/.test(medida) &&
      all.some(w => /^(?:personas?|jugadores?|usuari[oa]s?|deportistas?)$/.test(w))) out.unknown.push('personas');
  if (medida.startsWith('dgoj-') && !['dgoj-activas', 'dgoj-nuevas'].includes(medida) &&
      all.some(w => /^(?:cuantas|cuantos|numero)$/.test(w)) && !all.includes('euros')) out.unknown.push('recuento');
  if (medida === 'cine-espectadores' && all.some(w => /^(?:precio|cuesta|cuestan|costaba)$/.test(w))) out.unknown.push('precio');
  // Un expediente no equivale a una inundación. Una notificación puede ser una modificación de otra.
  if (out.ids[0]?.startsWith('ccs-') && all.includes('cuantas') && all.includes('inundaciones')) out.unknown.push('inundaciones');
  if (out.ids[0] === 'aepd-notificaciones' && all.includes('cuantas') && all.includes('brechas') && !all.includes('notificaciones')) out.unknown.push('brechas');
  if (out.ids[0]?.startsWith('aemps-') && all.includes('medicamentos') && all.includes('cuantos') && !all.includes('presentaciones')) out.unknown.push('medicamentos');
  if (serpavi) {
    out.ids = [/(?:m[²2]\b|m²|metro cuadrado)/.test(consulta) ? 'alquiler-m2' : 'alquiler-medio'];
    out.unknown = out.unknown.filter(w => !/^(?:serpavi|segun|oficial|pagado|pagada|mediana|metro|metros|cuadrado|cuadrados|m2|m)$/.test(w));
  }
  if (!out.avisoConsulta) {
    const propia = indicadorEcv(q);
    if (propia && ix.ind[propia]) {
      out.ids = [propia];
      if (propia === 'pobreza-infantil') out.unknown = out.unknown.filter(w => !['menores','infantil','18','edad','anos'].includes(w));
      if (propia === 'pobreza-mayores') out.unknown = out.unknown.filter(w => !['mayores','65','anos'].includes(w));
    }
    const medida = coberturaEcv(q, '', out.ids[0]);
    if (medida) {
      out.medidaEcv = medida;
      out.avisoConsulta = medida.nota;
      out.ids = [];
    }
  }
  if (!imposible && out.avisoConsulta && out.ids[0] === 'tasa-paro' && islaConParoIstac(q)) out.enlaceParoInsular = true;
  return out;
}

/** Páginas de la web que se piden con estas frases. Solo para el buscador de la web (extrasWeb): no cambian lo que
 *  `parse` entiende, que comparten el chat y el MCP. */
const PAGINAS_WEB: { k: string[]; t: string; u: string; delante?: boolean }[] = [
  // Lo que se busca por su nombre y no es una serie: va delante aunque haya una cifra (la de la provincia, la del último año).
  { k: ['zona inundable', 'zonas inundables', 'riesgo de inundacion'], t: 'Gente en zona inundable, municipio a municipio', u: '/riesgos-naturales/#zona-inundable', delante: true },
  { k: ['inundaciones', 'inundacion', 'dana', 'gota fria', 'riadas', 'consorcio de compensacion de seguros'], t: 'Inundaciones: los años y los desastres que más costaron', u: '/riesgos-naturales/#inundaciones', delante: true },
  { k: ['volcanes', 'volcan', 'erupcion', 'erupciones', 'tajogaite', 'timanfaya', 'teneguia', 'tagoro', 'chinyero', 'cumbre vieja'], t: 'Las erupciones de Canarias', u: '/riesgos-naturales/#volcanes', delante: true },
  { k: ['temporales de viento', 'temporal de viento', 'temporales de lluvia', 'tornados', 'tornado', 'borrasca', 'borrascas'], t: 'Los temporales que más costaron', u: '/riesgos-naturales/#desastres', delante: true },
  { k: ['ultimo terremoto', 'ultimos terremotos', 'terremotos hoy', 'terremoto hoy', 'terremoto de', 'terremotos recientes', 'mayor terremoto'], t: 'Terremotos en España: los últimos y el mayor de cada año', u: '/terremotos/', delante: true },
  // «impuestos» ya lo toman los datos de recaudación: la calculadora va delante por la frase entera.
  { k: ['a donde van mis impuestos', 'a donde van los impuestos', 'en que se gastan mis impuestos', 'en que se gastan los impuestos', 'recibo de impuestos'], t: 'Tu recibo de impuestos: lo que pagas y a qué se dedica', u: '/calculadoras/recibo-de-impuestos/' },
  { k: ['acertaron las previsiones', 'aciertos de las previsiones', 'fallaron las previsiones', 'errores de las previsiones'], t: '¿Acertaron las previsiones?', u: '/previsiones/aciertos/' },
  { k: ['donde vivir', 'donde se vive mejor', 'donde vivirias mejor', 'donde viviria mejor', 'mejor sitio para vivir', 'mejor lugar para vivir', 'mejor ciudad para vivir', 'donde mudarme', 'a donde mudarme', 'calidad de vida'], t: '¿Dónde vivirías mejor?', u: '/donde-vivir/' },
  // Vistas en «Sin resultados» del panel (24-12-2026). La web no dice quién lo hizo mejor: lleva a las cifras de cada mandato.
  { k: ['que partido gestiona mejor', 'que partido gobierna mejor', 'quien gestiona mejor', 'que presidente gestiono mejor', 'mejor presidente', 'peor presidente', 'que gobierno gestiono mejor'], t: 'Comparar presidentes: los mismos datos en cada mandato', u: '/balance/comparar/' },
  { k: ['cada cuanto se actualiza', 'cada cuanto se actualizan', 'cuando se actualiza', 'cuando se actualizan'], t: 'Calendario de datos oficiales', u: '/calendario/' },
  { k: ['se actualiza la web', 'se actualizan los datos', 'se actualiza solo', 'esta actualizado', 'estan actualizados'], t: 'Estado de los datos: cada dato, vigilado', u: '/estado/' },
  { k: ['mapa interactivo', 'mapa de espana', 'en el mapa', 'mapa'], t: 'Mapa de España con datos oficiales', u: '/mapa/' },
  { k: ['sueldo del alcalde', 'cuanto cobra el alcalde', 'sueldo de los alcaldes', 'cuanto cobran los alcaldes', 'sueldo alcalde'], t: 'Sueldo del alcalde de cada municipio', u: '/gobierno/sueldos/#alcalde' },
  { k: ['grafica a medida', 'hacer una grafica', 'crear una grafica', 'mi propia grafica', 'hacer un grafico', 'crear un grafico'], t: 'Gráfica a medida: elige el dato, los lugares y los años', u: '/grafica-a-medida/' },
  { k: ['cuentas de la web', 'quien paga la web', 'quien financia la web', 'cuanto cuesta la web', 'financiacion de la web'], t: 'Las cuentas de la web: de dónde sale cada euro', u: '/cuentas/' },
  { k: ['prensa local', 'notas de prensa', 'periodistas locales'], t: 'Prensa local: los datos de tu provincia, el día que salen', u: '/prensa-local/' },
  { k: ['docentes', 'profesores', 'para clase', 'actividades de clase', 'ejercicios de economia'], t: 'Para docentes: actividades de Economía con datos reales', u: '/docentes/' },
  { k: ['insertar en mi web', 'poner en mi web', 'widget', 'incrustar'], t: 'Pon los datos de tu municipio en tu web', u: '/insertar/municipio/' },
  { k: ['servidor mcp', 'mcp', 'chatgpt', 'claude', 'gemini', 'asistente de ia', 'inteligencia artificial'], t: 'Servidor MCP: los datos en tu asistente de IA', u: '/mcp/' },
  { k: ['descargar datos', 'datos abiertos', 'descargar csv', 'en csv', 'api'], t: 'Datos abiertos: descarga todo en CSV y JSON', u: '/datos-abiertos/' },
  { k: ['in english', 'english', 'en ingles'], t: 'How is Spain doing? (in English)', u: '/en/' },
  { k: ['en catala', 'en catalan', 'catala', 'en valencia'], t: 'Com va Espanya? (en català)', u: '/ca/' },
  { k: ['en galego', 'en gallego', 'galego'], t: 'Como vai España? (en galego)', u: '/gl/' },
  { k: ['euskaraz', 'en euskera', 'euskara', 'en vasco'], t: 'Nola dabil Espainia? (euskaraz)', u: '/eu/' },
  { k: ['boletin', 'newsletter', 'suscribirme', 'suscribirse'], t: 'Boletín semanal por correo', u: '/boletin/' },
  { k: ['avisame', 'alertas', 'avisos', 'notificaciones'], t: 'Avisos: te escribimos cuando sale un dato', u: '/avisos/' },
  { k: ['erratas', 'fe de erratas', 'correcciones'], t: 'Fe de erratas', u: '/erratas/' },
  { k: ['estado de los datos', 'control de calidad', 'datos atrasados'], t: 'Estado de los datos: cada dato, vigilado', u: '/estado/' },
  { k: ['informes de organismos', 'que dice el banco de espana', 'informe del banco de espana', 'informe de la ocde', 'informe del fmi'], t: 'Informes de organismos: lo que dicen y nuestros datos', u: '/informes/' },
  { k: ['eurodiputados', 'que votan en europa', 'parlamento europeo', 'eurocamara'], t: 'Parlamento Europeo: qué votan los partidos españoles', u: '/europa/parlamento/' },
  { k: ['supermercado mas barato', 'supermercados', 'supermercado'], t: 'La compra en el supermercado (OCU)', u: '/precios/supermercados/' },
  { k: ['precios de navidad', 'cesta de navidad', 'navidad'], t: 'Los precios de los alimentos de Navidad (OCU)', u: '/precios/navidad/' },
  { k: ['llegar a fin de mes', 'solvencia de los hogares', 'solvencia'], t: 'La solvencia económica de los hogares (OCU)', u: '/empresas-hogares/solvencia/' },
  { k: ['ranking', 'clasificacion', 'clasificaciones'], t: 'Clasificaciones de municipios: los primeros y los últimos', u: '/clasificacion/' },
  { k: ['informe de mi municipio', 'informe de mi pueblo', 'como va mi pueblo', 'como va mi municipio', 'como va mi ciudad'], t: 'Cómo va tu municipio: el informe de cada lugar', u: '/como-va/' },
  { k: ['apoyar la web', 'donar', 'donacion', 'apoyar'], t: 'Apoya esta web', u: '/apoya/' },
  { k: ['instalar la app', 'app', 'aplicacion'], t: 'Instalar la web como app en el móvil', u: '/app/' },
];

/** Lo que el buscador de la web añade a lo que entiende `parse`: las páginas que la pregunta nombra, el informe
 *  «Cómo va <lugar>» y, en «¿dónde hay más paro?», la clasificación de municipios y el mapa. `delante` va antes que los
 *  resultados por nombre; `detras`, con las páginas de al lado. */
export function extrasWeb(q: string, p: Parsed, ix: AskIndex): { delante: { t: string; u: string; k: string; delante?: boolean }[]; detras: { t: string; u: string; k: string }[] } {
  const all = tokens(q);
  const texto = ` ${all.join(' ')} `;
  const delante: { t: string; u: string; k: string; delante?: boolean }[] = [];
  const detras: { t: string; u: string; k: string }[] = [];
  for (const pg of PAGINAS_WEB) if (pg.k.some((k) => texto.includes(` ${tokens(k).join(' ')} `))) delante.push({ t: pg.t, u: pg.u, k: 'Página', ...(pg.delante ? { delante: true } : {}) });
  // «¿Se actualiza?» a secas pregunta por la web; con algo detrás («se actualiza el alquiler»), por ese dato.
  if (/^ (?:se actualizan?|actualizado) $/.test(texto)) delante.push({ t: 'Estado de los datos: cada dato, vigilado', u: '/estado/', k: 'Página' });
  const inf = informeDe(p.place, ix);
  if (inf) (INFORME.test(all.join(' ')) || !p.ids.length ? delante : detras).push(inf);
  if (p.ids.length && SUPERLATIVO.test(all.join(' ')) && (!p.place || p.place.level === 'es')) {
    const rk = /(^| )(provincias?|comunidad(es)?|regione?s?|paises)( |$)/.test(all.join(' ')) ? null : p.ids.map((id) => ix.rk?.[id]).find(Boolean);
    if (rk) delante.push({ t: rk[1], u: rk[0], k: 'Clasificación' });
    const conMapa = p.ids.find((id) => (ix.ind[id][3] & 3) !== 0);
    if (conMapa) {
      const t = all.join(' '), bits = ix.ind[conMapa][3];
      const n: Level = /(^| )(comunidad|comunidades|region|regiones)( |$)/.test(t) && (bits & 1) ? 'ccaa'
        : /(^| )(municipio|municipios|pueblo|pueblos|ciudad|ciudades)( |$)/.test(t) && (bits & 4) ? 'muni' : (bits & 2) ? 'prov' : 'ccaa';
      delante.push({ t: `Mapa: ${ix.ind[conMapa][0]} por ${n === 'prov' ? 'provincias' : n === 'muni' ? 'municipios' : 'comunidades'}`, u: `/mapa/?${new URLSearchParams({ d: conMapa, n })}`, k: 'Mapa' });
    }
  }
  return { delante, detras };
}

/** Distancia de edición con tope: ¿están a `max` letras o menos? */
function distancia(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let anterior: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let fila = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      // Dos letras contiguas intercambiadas, como «Barcleona».
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) cur[j] = Math.min(cur[j], anterior[j-2] + 1);
      fila = Math.min(fila, cur[j]);
    }
    if (fila > max) return max + 1;
    anterior = prev;
    prev = cur;
  }
  return prev[b.length];
}
const vocabCache = new WeakMap<AskIndex, Map<number, string[]>>();
/** Las palabras que el buscador entiende (temas, páginas, indicadores y lugares), por longitud. */
function vocabulario(ix: AskIndex): Map<number, string[]> {
  let v = vocabCache.get(ix);
  if (v) return v;
  const todas = new Set<string>();
  const meter = (frase: string) => { for (const w of tokens(frase)) if (w.length >= 4 && !STOP.has(w) && !FILLER.has(w)) todas.add(w); };
  for (const t of [...TOPICS, ...DE_LA_CALLE]) t.k.forEach(meter);
  for (const pg of [...PAGES, ...PAGINAS_WEB]) pg.k.forEach(meter);
  for (const i of Object.values(ix.ind)) meter(i[0]);
  for (const k of namesOf(ix).keys()) meter(k);
  v = new Map();
  for (const w of todas) { const l = v.get(w.length); if (l) l.push(w); else v.set(w.length, [w]); }
  vocabCache.set(ix, v);
  return v;
}
/** La pregunta con cada palabra desconocida de cinco letras o más cambiada por la más parecida, o null si no cambia nada. */
export function corregir(q: string, ix: AskIndex): string | null {
  const v = vocabulario(ix);
  const conocida = (w: string) => v.get(w.length)?.includes(w);
  const lugares = namesOf(ix);
  const prioridad = (c: string) => lugares.get(c)?.some(p => p.level !== 'muni' || (p.rank ?? Infinity) < 100) ? 1 : 0;
  let cambio = false;
  // Mantener los separadores de las fechas al corregir una palabra.
  const out = norm(q).replace(/[a-z0-9]+/g, (w) => {
    if (w.length < 5 || /\d/.test(w) || STOP.has(w) || FILLER.has(w) || conocida(w)) return w;
    if (w === 'inflaccion') { cambio = true; return 'inflacion'; }
    const max = w.length >= 9 ? 2 : 1;
    let mejor = '', d = max + 1, empate = false;
    for (let l = w.length - max; l <= w.length + max; l++) for (const c of v.get(l) ?? []) {
      if (c[0] !== w[0]) continue;
      const x = distancia(w, c, max);
      if (x > max) continue;
      if (x < d || (x === d && prioridad(c) > prioridad(mejor))) { d = x; mejor = c; empate = false; }
      else if (x === d && prioridad(c) === prioridad(mejor)) empate = true;
    }
    if (!mejor || empate) return w;
    cambio = true;
    return mejor;
  });
  return cambio ? out : null;
}

/** El informe «Cómo va <lugar>» de un municipio, provincia o comunidad, o null si no lo tiene. */
export function informeDe(p: Place | null, ix: AskIndex): { t: string; u: string; k: string } | null {
  if (!p || p.level === 'es') return null;
  const slug = p.level === 'muni' ? p.href.match(/^\/municipio\/([a-z0-9-]+)\/$/)?.[1] : ix.cv?.[`${p.level === 'ccaa' ? 'c' : 'p'}${p.code}`];
  return slug ? { t: `Cómo va ${p.name}: el informe con sus cifras clave`, u: `/como-va/${slug}/`, k: 'Informe de lugar' } : null;
}

/** El indicador del tema que mejor responde en ese lugar, y en qué nivel hay que mirarlo. */
export function target(p: Parsed, ix: AskIndex): { id: string; level: Level; code: string; fallback: boolean } | null {
  if (!p.ids.length) return null;
  // Con palabras sin entender y sin lugar («ley de vivienda») es más probable que se busque una página que un dato.
  // En las series con distintos recuentos, mencionar España tampoco justifica dar el total si se pide un desglose desconocido.
  if (p.unknown.length && (!p.place || /^(?:incibe|fogasa|ccs|oepm|aemps|aepd|enesa|oaut|aesan|bibliotecas|dgoj|cine|licencias)-/.test(p.ids[0]))) return null;
  const place = p.place;
  if (!place || place.level === 'es') return { id: p.ids[0], level: 'es', code: '', fallback: false };
  const direct = p.ids.find((id) => hasLevel(ix, id, place.level));
  if (direct) return { id: direct, level: place.level, code: place.code, fallback: false };
  // No hay dato a ese nivel: el de su provincia o, si tampoco, el de su comunidad.
  if (place.level === 'muni' && place.prov) { const id = p.ids.find((x) => hasLevel(ix, x, 'prov')); if (id) return { id, level: 'prov', code: place.prov, fallback: true }; }
  if (place.level !== 'ccaa' && place.ccaa) { const id = p.ids.find((x) => hasLevel(ix, x, 'ccaa')); if (id) return { id, level: 'ccaa', code: place.ccaa, fallback: true }; }
  return { id: p.ids[0], level: 'es', code: '', fallback: true };
}

export function enlaceObservacion(id: string, nivel: string, codigo: string, periodo: string) {
  const params = new URLSearchParams({ serie: id, nivel, codigo, periodo });
  return '/buscar/?' + params.toString();
}

export function puntosMunicipales(d: HistoricoMunicipal, codigo: string): Point[] {
  return (d.municipios[codigo] ?? []).flatMap((valor, i) => {
    if (valor === null) return [];
    const t = d.periodos[i];
    return [Array.isArray(valor) ? { t, v: valor[0], s: valor[1] } : { t, v: valor }];
  });
}
