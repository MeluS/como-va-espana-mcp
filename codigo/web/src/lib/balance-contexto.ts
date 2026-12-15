import { AVISO_CAMBIO_ECV, fmtDate } from './format';
import { notaMetodo } from './balance';
// Balance de mandato: lo que no sale de un cálculo y está escrito a mano, igual de escueto para todos los presidentes.
// Son hechos con fecha, no valoraciones. Si se añade un presidente, lleva las mismas piezas.
import type { Row } from './balance';
import type { Indicator } from './data';

/** Indicadores que se enseñan sin desplegar la tabla entera. La lista es la misma para todos los presidentes. */
export const SELECCION = [
  'tasa-paro', 'afiliados-ss-ultimo-dia', 'temporalidad', 'salario-medio', 'salario-minimo',
  'pib-variacion-anual', 'productividad-hora',
  'ipc-general',
  'precio-vivienda-m2', 'alquiler-indice', 'edad-emancipacion', 'desahucios',
  'deuda-pib', 'deuda-publica-euros', 'deficit-pib', 'presion-fiscal',
  'euribor-12m', 'prima-riesgo',
  'riesgo-pobreza', 'pobreza-infantil', 'gini',
  'justicia-asuntos-pendientes', 'medicos', 'abandono-escolar', 'criminalidad-tasa',
  'electricidad-renovables', 'emisiones-gei',
  'pib-per-capita-ue100',
];

/** Indicadores que se pueden elegir en la gráfica «En el tiempo». */
export const GRAFICAS = ['tasa-paro', 'afiliados-ss-ultimo-dia', 'pib-variacion-anual', 'ipc-general', 'deuda-pib', 'deficit-pib', 'salario-minimo', 'precio-vivienda-m2', 'prima-riesgo', 'riesgo-pobreza'];
/** Indicadores de la gráfica que pone a los presidentes en la misma línea de salida. */
export const ALINEADAS = ['afiliados-ss-ultimo-dia', 'tasa-paro', 'deuda-pib', 'ibex-35'];
/** Indicadores de la tabla frente a la UE (los que tienen media europea y un «mejor» claro). */
export const FRENTE_UE = ['tasa-paro', 'tasa-paro-juvenil', 'tasa-empleo', 'temporalidad', 'abandono-escolar', 'riesgo-pobreza', 'pobreza-infantil', 'gini', 'deuda-pib', 'deficit-pib', 'pib-per-capita-ue100', 'productividad-hora', 'electricidad-renovables', 'renovables', 'gasto-id-pib', 'esperanza-vida'];

/** Filas de la tabla que compara los mandatos. `how` dice qué se enseña de cada indicador. */
export const TABLA_MANDATOS: { id: string; label: string; how: 'ab' | 'cambio' | 'media' | 'real' }[] = [
  { id: 'tasa-paro', label: 'Tasa de paro', how: 'ab' },
  { id: 'afiliados-ss-ultimo-dia', label: 'Afiliados a la Seguridad Social', how: 'cambio' },
  { id: 'pib-variacion-anual', label: 'Crecimiento medio del PIB', how: 'media' },
  { id: 'ipc-general', label: 'Inflación media', how: 'media' },
  { id: 'deuda-pib', label: 'Deuda pública, % del PIB', how: 'ab' },
  { id: 'deficit-pib', label: 'Déficit público, % del PIB', how: 'ab' },
  { id: 'salario-minimo', label: 'Salario mínimo, descontando precios', how: 'real' },
  { id: 'pension-media', label: 'Pensión media, descontando precios', how: 'real' },
  { id: 'precio-vivienda-m2', label: 'Precio de la vivienda, descontando precios', how: 'real' },
  { id: 'prima-riesgo', label: 'Prima de riesgo, puntos básicos', how: 'ab' },
];

export type Contexto = {
  /** Lo que le tocó: los grandes sucesos de esos años, sin adjetivos. */
  ctx: string;
  /** Fechas del mandato. */
  hitos: [string, string][];
  /** Retrato oficial: fichero dentro de data/ y crédito. */
  foto: string;
  credito: string;
};

const MONCLOA = 'La Moncloa (Ministerio de la Presidencia)';
export const CONTEXTO: Record<string, Contexto> = {
  sanchez: {
    ctx: 'Pandemia, crisis de precios y guerra de Ucrania',
    hitos: [
      ['Jun 2018', 'Moción de censura: Pedro Sánchez sustituye a Mariano Rajoy'],
      ['Abr y nov 2019', 'Dos elecciones generales en siete meses'],
      ['Ene 2020', 'Primer Gobierno de coalición de la democracia'],
      ['Mar 2020', 'Pandemia y estado de alarma'],
      ['2021', 'Empiezan a llegar los fondos europeos de recuperación'],
      ['Feb 2022', 'Rusia invade Ucrania; la inflación llega al 10,8 % en julio'],
      ['2022 – 2023', 'El BCE sube los tipos de interés del −0,5 % al 4 %'],
      ['Jul 2023', 'Elecciones generales; investidura en noviembre'],
      ['Nov 2026', 'Elecciones generales; el Gobierno queda en funciones'],
    ],
    foto: 'gobierno/fotos/pedro-sanchez-perez-castejon.png', credito: MONCLOA,
  },
  rajoy: {
    ctx: 'Crisis del euro, rescate bancario y recuperación',
    hitos: [
      ['Dic 2011', 'Toma posesión tras las elecciones del 20 de noviembre'],
      ['Feb 2012', 'Reforma laboral'],
      ['Jun 2012', 'España pide ayuda europea para sanear la banca'],
      ['Jul 2012', 'La prima de riesgo supera los 600 puntos; el BCE anuncia que hará «lo que haga falta» por el euro'],
      ['Sep 2012', 'El IVA general sube del 18 % al 21 %'],
      ['Jun 2014', 'Abdica Juan Carlos I y es proclamado Felipe VI'],
      ['Dic 2015 y jun 2016', 'Dos elecciones generales y diez meses de Gobierno en funciones'],
      ['Oct 2017', 'Referéndum del 1 de octubre en Cataluña y aplicación del artículo 155'],
      ['Jun 2018', 'El Congreso aprueba la moción de censura'],
    ],
    foto: 'balance/fotos/mariano-rajoy-brey.jpg', credito: MONCLOA,
  },
  zapatero: {
    ctx: 'Burbuja inmobiliaria y crisis financiera de 2008',
    hitos: [
      ['Abr 2004', 'Toma posesión tras las elecciones del 14 de marzo, tres días después de los atentados del 11-M'],
      ['May 2004', 'Vuelven las tropas españolas de Irak'],
      ['Jul 2005', 'Ley del matrimonio entre personas del mismo sexo'],
      ['Dic 2006', 'Ley de dependencia'],
      ['Mar 2008', 'Elecciones generales'],
      ['Sep 2008', 'Quiebra de Lehman Brothers y crisis financiera mundial'],
      ['May 2010', 'Plan de ajuste: baja el sueldo de los empleados públicos y se congelan las pensiones'],
      ['Sep 2011', 'Reforma del artículo 135 de la Constitución sobre el déficit'],
      ['Oct 2011', 'ETA anuncia el cese definitivo de la violencia'],
    ],
    foto: 'balance/fotos/jose-luis-rodriguez-zapatero.jpg', credito: MONCLOA,
  },
  aznar: {
    ctx: 'Entrada en el euro y años de expansión',
    hitos: [
      ['May 1996', 'Toma posesión tras las elecciones del 3 de marzo'],
      ['May 1998', 'España entra en el grupo de países que estrenan el euro'],
      ['Ene 1999', 'Nace el euro; los tipos de interés los fija desde entonces el BCE'],
      ['Mar 2000', 'Elecciones generales: mayoría absoluta'],
      ['Dic 2001', 'Fin del servicio militar obligatorio'],
      ['Ene 2002', 'Empiezan a circular las monedas y los billetes de euro'],
      ['Jun 2002', 'Huelga general'],
      ['Nov 2002', 'Naufragio del petrolero Prestige'],
      ['Mar 2003', 'Guerra de Irak'],
      ['Mar 2004', 'Atentados del 11 de marzo en Madrid y, tres días después, elecciones generales'],
    ],
    foto: 'balance/fotos/jose-maria-aznar-lopez.jpg', credito: MONCLOA,
  },
};

/** Sucesos que movieron los datos en toda Europa: se marcan en las gráficas de todos los presidentes. */
export const SUCESOS: { t: number; label: string }[] = [
  { t: 1999.0, label: 'Nace el euro' },
  { t: 2008.71, label: 'Crisis financiera' },
  { t: 2012.45, label: 'Rescate bancario' },
  { t: 2020.2, label: 'Pandemia' },
  { t: 2022.15, label: 'Guerra de Ucrania y crisis de precios' },
];

// Avisos de lectura por indicador. `ids` admite el identificador entero o un prefijo acabado en «*».
// `from` y `to` limitan el aviso a los balances cuyo periodo toca esas fechas.
export type Aviso = { ids: string[]; text: string; from?: string; to?: string };
export const AVISOS: Aviso[] = [
  { ids: ['temporalidad', 'contratos-indefinidos', 'contratos-indefinidos-pct', 'contratos-temporales', 'contratos-firmados'], from: '2021-12-30', text: 'La reforma laboral de 2022 limitó los contratos temporales: parte del cambio viene de la propia norma.' },
  { ids: ['salario-minimo'], text: 'Lo fija el Gobierno por decreto.' },
  { ids: ['inversion-ferrocarril-real', 'inversion-carreteras-real', 'inversion-ferrocarril-habitante', 'inversion-carreteras-habitante', 'inversion-ferrocarril-km', 'inversion-ferrocarril-km-av', 'inversion-carreteras-km', 'red-alta-velocidad', 'red-ferroviaria', 'red-autovias'], text: 'Las obras tardan años: parte de lo que se invierte o se abre en un mandato se decidió en mandatos anteriores.' },
  { ids: ['pension-media', 'pension-media-jubilacion'], text: 'Depende de la subida anual que fija la ley y de que las pensiones nuevas son más altas que las que se dan de baja.' },
  { ids: ['euribor-12m', 'tipo-bce'], from: '1999-01-01', text: 'Depende de los tipos de interés del BCE, no del Gobierno.' },
  { ids: ['bono-10-anos', 'letras-12-meses'], from: '1999-01-01', text: 'Sigue a los tipos de interés del BCE y a la confianza de los mercados.' },
  { ids: ['prima-riesgo'], text: 'Es la distancia con el bono alemán: depende de España, pero también de Alemania y del BCE.' },
  { ids: ['ibex-35'], text: 'Depende de los resultados de las empresas y de los mercados internacionales.' },
  { ids: ['brent', 'euro-dolar'], text: 'Es un precio internacional: no depende de España.' },
  { ids: ['gasolina-95', 'gasoleo-a'], text: 'Depende sobre todo del precio internacional del petróleo; los impuestos son una parte del precio.' },
  { ids: ['precio-electricidad'], text: 'Es el precio mayorista: depende sobre todo del gas y del peso de las renovables.' },
  { ids: ['agua-embalsada*'], text: 'Depende sobre todo de la lluvia.' },
  { ids: ['medicos', 'enfermeras', 'camas-hospital', 'espera-*', 'gasto-sanidad-pib'], from: '2002-01-01', text: 'Desde 2002 la sanidad la gestionan las comunidades autónomas.' },
  { ids: ['abandono-escolar', 'pisa-*', 'alumnos-por-profesor-*', 'gasto-educacion-pib', 'becas-gasto', 'escolarizacion-0-2', 'idoneidad-15'], from: '2000-01-01', text: 'La educación la gestionan las comunidades autónomas, con leyes básicas del Estado.' },
  { ids: ['justicia-*'], text: 'La justicia depende del Estado, del Consejo General del Poder Judicial y de las comunidades.' },
  { ids: ['criminalidad-tasa', 'criminalidad-infracciones', 'criminalidad-sexual', 'criminalidad-drogas', 'criminalidad-ciber'], text: 'Son los hechos conocidos por la policía: cambian con los delitos y también con cuánto se denuncia o se persigue.' },
  { ids: ['desahucios*'], from: '2020-03-31', text: 'Desde 2020 hay medidas que suspenden los desahucios de hogares vulnerables.' },
  { ids: ['concursos-*', 'quiebras-empresas'], from: '2022-09-26', text: 'La reforma concursal de 2022 facilitó que particulares y pequeñas empresas se declaren en concurso: parte de la subida viene de la norma.' },
  { ids: ['deuda-seguridad-social-*'], from: '2017-01-01', text: 'Son sobre todo préstamos del Estado a la Seguridad Social para pagar las pensiones.' },
  { ids: ['deuda-comunidades-*'], text: 'Es deuda de las comunidades autónomas, no del Gobierno central.' },
  { ids: ['deuda-ayuntamientos-*'], text: 'Es deuda de los ayuntamientos, no del Gobierno central.' },
  { ids: ['deuda-publica-euros', 'deuda-estado-euros', 'deuda-publica-por-habitante'], text: 'En euros casi siempre sube; lo habitual es medirla sobre el tamaño de la economía.' },
  { ids: ['precio-vivienda-m2'], text: 'Que suba perjudica a quien quiere comprar y favorece a quien ya tiene casa: por eso no se valora.' },
  { ids: ['presion-fiscal', 'ingresos-publicos-pib', 'gasto-publico-pib'], text: 'Recaudar o gastar más no es mejor ni peor por sí mismo: depende de lo que cada cual prefiera.' },
  { ids: ['defunciones'], text: 'Con una población más envejecida hay más fallecimientos aunque la esperanza de vida suba.' },
  { ids: ['pib-per-capita-ue100', 'productividad-hora'], text: 'La media de la UE vale siempre 100.' },
];

function matches(a: Aviso, id: string): boolean {
  return a.ids.some((p) => (p.endsWith('*') ? id.startsWith(p.slice(0, -1)) : p === id));
}

/** El aviso de lectura de una fila: el escrito a mano, si lo hay y toca ese periodo, más lo que sale del propio dato. */
export function avisoDe(r: Row, i: Indicator, from: string, to: string | null, today: string): string {
  const out: string[] = [];
  const end = to ?? today;
  if (r.margenes_nivel) {
    const margenes = Object.entries(r.margenes_nivel).map(([t, v]) => `${t}: ± ${v.toLocaleString('es-ES')} puntos`);
    out.push(`Márgenes estimados al 95 % (${margenes.join(', ')}). ${AVISO_CAMBIO_ECV}`);
  }
  if (r.break) out.push(r.break.note);
  if (i.id === 'empresas-activas' && !r.break && r.t0 + '-01-01' < from)
    out.push(`El punto inicial corresponde al 1 de enero de ${r.t0}, anterior al inicio del mandato (${fmtDate(from)}).`);
  const metodos = [...new Set([notaMetodo(r.metodologia, 'España'), notaMetodo(r.eu?.es?.metodologia, 'España'), notaMetodo(r.eu?.metodologia, 'la UE')].filter(Boolean))];
  if (metodos.length) out.push(metodos.join(' '));
  if (i.id === 'egresados-afiliados') out.push('Las fechas son las de observación de la afiliación en marzo, cuatro años después de graduarse, no las del curso de graduación.');
  const a = AVISOS.find((x) => matches(x, r.id) && (!x.from || x.from < end) && (!x.to || x.to > from));
  if (a) out.push(a.text);
  else if (r.kind === 'tasa') out.push('Es una tasa de variación: se resume con su media, no con dos fechas.');
  else if (r.why === 'neutral') out.push('Subir o bajar no es mejor ni peor por sí mismo.');
  if (r.rank && r.kind === 'nivel' && (r.rank.r1 === 1 || r.rank.r1 === r.rank.n)) {
    const verb = to ? 'Era al acabar' : 'Es ahora';
    out.push(`${verb} el valor más ${r.rank.r1 === 1 ? 'alto' : 'bajo'} de los ${r.rank.n} países de la UE con dato.`);
  }
  if (!to && Number(r.t1.slice(0, 4)) < Number(today.slice(0, 4)) - 1) out.push(`El último dato publicado es de ${r.t1.slice(0, 4)}.`);
  return out.slice(0, 2).join(' ');
}
