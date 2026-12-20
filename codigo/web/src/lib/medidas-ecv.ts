// Conceptos que se confunden con los indicadores preparados de la ECV.
// Una tabla externa orienta la consulta; su existencia no verifica una cifra.
const tabla = (codigo: string) => 'https://ec.europa.eu/eurostat/databrowser/view/' + codigo + '/default/table';
const fuentes = {
  monetaria: { nombre:'Riesgo de pobreza monetaria', enlace:tabla('ilc_li02'), nota:'La pobreza monetaria se mide por la renta equivalente. El umbral habitual es el 60 % de la mediana nacional. Selecciona en Eurostat el umbral, la edad, el territorio y el año de encuesta solicitados.' },
  severa: { nombre:'Carencia material y social severa', enlace:tabla('ilc_mdsd11'), nota:'La carencia material y social severa exige al menos siete de trece carencias. La alimentación y los gastos imprevistos son conceptos individuales y sus porcentajes miden otra cosa.' },
  empleo: { nombre:'Personas en hogares con muy baja intensidad en el empleo', enlace:tabla('ilc_lvhl11n'), nota:'La intensidad laboral del hogar es un componente de AROPE. La tabla de Eurostat especifica las edades y el universo de referencia.' },
  mixta: { nombre:'Medidas distintas de la ECV', enlace:tabla('ilc_peps01n'), nota:'La frase menciona varias medidas. Identifica la que corresponde a la cifra antes de cotejarla.' },
  arope: { nombre:'Riesgo de pobreza o exclusión social (AROPE)', enlace:tabla('ilc_peps01n'), nota:'AROPE cuenta una sola vez a quien cumple al menos una de las tres condiciones. Los componentes se solapan. En la ECV española, los ingresos se refieren al año anterior al de la encuesta.' },
};
type Concepto = keyof typeof fuentes;
type Medida = { concepto: Concepto; edad?: 'total'|'menores'|'adultos'|'mayores'|'otra'; umbral?: number; alquiler: boolean; grupo?: string };
// Grupos con ficha propia (ECV del INE, desde el 20-12-2026): riesgo-pobreza-<grupo> (pobreza monetaria, umbral del 60 %)
// y arope-<grupo>. El orden importa: «fuera de la UE» antes que «de la UE»; «sin hijos» antes que «con hijos».
const GRUPOS: [string, RegExp][] = [
  ['hombres', /\b(?:hombres|varones)\b/], ['mujeres', /\bmujeres\b/], ['menores-16', /\bmenores de (?:los )?16\b/],
  ['16-29', /\b(?:de|entre) 16 (?:a|y) 29\b/], ['30-44', /\b(?:de|entre) 30 (?:a|y) 44\b/], ['45-64', /\b(?:de|entre) 45 (?:a|y) 64\b/],
  ['18-64', /\b(?:de|entre) 18 (?:a|y) 64\b/],
  ['estudios-primaria', /\bestudios primarios\b/], ['estudios-secundaria-1', /\b(?:la )?eso\b|\bprimera etapa de (?:la )?secundaria\b/],
  ['estudios-secundaria-2', /\bbachillerato\b|\bfp de grado medio\b/], ['estudios-superior', /\bestudios (?:superiores|universitarios)\b/],
  ['parados', /\b(?:parados|desempleados)\b/], ['otros-inactivos', /\binactivos que no son jubilados\b/], ['jubilados', /\bjubilados\b/],
  ['espanoles', /\bespanoles\b/], ['extranjeros-no-ue', /\bextranjeros de fuera de la (?:ue|union europea)\b|\bno comunitarios\b/],
  ['extranjeros-ue', /\bextranjeros de la (?:ue|union europea)\b|\bcomunitarios\b/],
  ['hogar-unipersonal', /\bviven solos\b|\bhogares unipersonales\b/], ['hogar-pareja-sin-ninos', /\bparejas sin hijos\b/],
  ['hogar-otros-sin-ninos', /\botros hogares sin ninos\b/], ['hogar-monoparental', /\bmonoparentales?\b/],
  ['hogar-pareja-con-ninos', /\bparejas con hijos\b/], ['hogar-otros-con-ninos', /\botros hogares con ninos\b/],
];
const GRUPOS_AROPE = new Set(['hombres', 'mujeres', 'menores-16', '16-29', '30-44', '45-64', '18-64']);
function grupoDe(m: Medida): string | null {
  if (!m.grupo || m.alquiler || (m.umbral && m.umbral !== 60)) return null;
  if (m.concepto === 'monetaria' && m.grupo !== '18-64') return 'riesgo-pobreza-' + m.grupo;
  if (m.concepto === 'arope' && GRUPOS_AROPE.has(m.grupo)) return 'arope-' + m.grupo;
  return null;
}
const aropePorEdad = { total:'riesgo-pobreza', menores:'pobreza-infantil', mayores:'pobreza-mayores' };
// Los tres componentes del AROPE tienen ficha propia desde el 17-12-2026, para toda la población y con el umbral del 60 %
// (la baja intensidad en el empleo, en su universo de 0 a 64 años). Otra edad, otro umbral o solo inquilinos: no.
const componentes = { monetaria:'riesgo-pobreza-monetaria', severa:'carencia-material-severa', empleo:'baja-intensidad-trabajo' };
function componenteDe(m: Medida): string | null {
  if (m.concepto !== 'monetaria' && m.concepto !== 'severa' && m.concepto !== 'empleo') return null;
  if (m.alquiler || (m.umbral && m.umbral !== 60)) return null;
  if (m.concepto === 'empleo' ? m.edad : m.edad && m.edad !== 'total') return null;
  return componentes[m.concepto];
}
const normalizar = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const arope = /\barope\b|\bpobreza (?:o|y) exclusion(?: social)?\b/;
const monetaria = /\bpobreza (?:estrictamente )?monetaria\b|\briesgo de pobreza\b.{0,45}\bsin (?:contar|incluir) (?:la )?exclusion/;
const umbralRenta = /\b(?:umbral(?: del?)?|(?:por )?debajo (?:del?|de un)|inferior(?:es)? (?:al?|a un)|menos del?)\s*(\d{1,2})\s*(?:%|por ciento)\s*(?:de (?:la )?)?mediana\b|\b(\d{1,2})\s*(?:%|por ciento)\s*de la mediana (?:de (?:la )?)?(?:renta|ingresos)\b/;
const severa = /\b(?:carencia|privacion) material y social severa\b/;
const empleo = /\b(?:muy )?baja intensidad (?:laboral|(?:en |de )(?:el )?(?:empleo|trabajo))\b/;

function leer(texto: string): Medida | null {
  const frase = normalizar(texto);
  // «AROPE, que incluye la pobreza monetaria» y «pobreza monetaria, componente de AROPE»
  // conservan el sujeto. Una frase que compara dos magnitudes exige una afirmación por cifra.
  const sujeto = frase.split(/,?\s+(?:que (?:incluye|comprende|engloba)|(?:uno de los )?componentes? (?:de|del) (?:la tasa )?arope|a diferencia de)\b|\(\s*componente (?:de|del) (?:la tasa )?arope\b/)[0];
  const umbral = /\b(?:renta|ingresos|pobreza)\b/.test(sujeto) ? umbralRenta.exec(sujeto) : null;
  let concepto: Concepto;
  const menciones = [Boolean(monetaria.test(sujeto) || umbral), severa.test(sujeto), empleo.test(sujeto), arope.test(sujeto)];
  if (menciones.filter(Boolean).length > 1) concepto='mixta';
  else if (monetaria.test(sujeto) || umbral) concepto='monetaria';
  else if (severa.test(sujeto)) concepto='severa';
  else if (empleo.test(sujeto)) concepto='empleo';
  else if (arope.test(sujeto)) concepto='arope';
  else return null;
  const limite = /\bmenores de (?:los )?(\d+)\b/.exec(sujeto);
  const tramo = /\b(?:de|entre) \d+ (?:a|y) \d+ anos\b/.test(sujeto);
  const edad = tramo || (limite && Number(limite[1]) !== 18) ? 'otra' : /\b(?:menores de (?:los )?18(?: anos)?|menores de edad|infantil)\b/.test(sujeto) ? 'menores'
    : /\b(?:adult[oa]s|(?:personas )?de 18 anos (?:o mas|en adelante))\b/.test(sujeto) ? 'adultos'
    : /\b(?:65 anos o mas|mayores de 65 anos)\b/.test(sujeto) ? 'mayores' : /\b(?:toda la poblacion|poblacion total|todas las edades)\b/.test(sujeto) ? 'total' : undefined;
  const grupo = GRUPOS.find(([, r]) => r.test(sujeto))?.[0];
  return {concepto, edad, alquiler:/\b(?:inquilinos|alquiler)\b/.test(sujeto), ...(grupo ? {grupo} : {}), ...(umbral ? {umbral:Number(umbral[1] ?? umbral[2])} : {})};
}

// Solo se selecciona una ficha local si están expresos tanto la definición como el universo.
export function indicadorEcv(consulta: string) {
  const medida = leer(consulta);
  if (!medida) return null;
  const grupo = grupoDe(medida);
  if (grupo) return grupo;
  if (medida.concepto === 'arope' && medida.edad !== 'adultos' && medida.edad !== 'otra') return aropePorEdad[medida.edad ?? 'total'];
  if (medida.concepto === 'monetaria' && !medida.edad && medida.alquiler && /precio de mercado/i.test(consulta) && (!medida.umbral || medida.umbral === 60)) return 'alquiler-riesgo-pobreza';
  return componenteDe(medida);
}

export function coberturaEcv(consulta: string, cita = '', id = '', periodo?: string) {
  // El dato pedido por su identificador (arope-16-29, riesgo-pobreza-parados) ya dice su medida y su grupo.
  const porId=/^(?:arope|riesgo-pobreza)-(.+)$/.exec(consulta);
  if (!leer(cita) && porId && id===consulta && GRUPOS.some(([g]) => g===porId[1])) return null;
  const literal=leer(cita), pedida=leer(consulta);
  const medida=literal ?? pedida;
  if (!medida) {
    if (cita && Object.values(aropePorEdad).includes(id) && /\b(?:riesgo de pobreza|pobreza infantil)\b/.test(normalizar(cita))) {
      return { nombre:'Riesgo de pobreza', organismo:'Eurostat', enlace:fuentes.monetaria.enlace,
        nota:'La cita no distingue pobreza monetaria de riesgo de pobreza o exclusión social (AROPE). Especifica qué medida atribuye el texto.', alternativa:fuentes.arope.enlace };
    }
    return null;
  }
  const grupo=grupoDe(medida);
  if (grupo && (!id || id===grupo)) return null;
  const fuente=fuentes[medida.concepto];
  const externa=(motivo: string) => ({
    ...fuente, organismo:'Eurostat', nota:motivo+' '+fuente.nota,
    ...(medida.concepto==='monetaria' ? { seleccion: { ...(medida.edad && medida.edad!=='otra' ? {age: {total:'TOTAL', menores:'Y_LT18', adultos:'Y_GE18', mayores:'Y_GE65'}[medida.edad]} : {}),
      ...(!medida.umbral || medida.umbral===60 ? {rskpovth:'B_60', statinfo:'MED_EI'} : {umbral_solicitado_pct:medida.umbral}), unit:'PC' } } : {}),
  });
  if (medida.concepto==='mixta') return externa('Se necesita una afirmación por cifra.');
  const encuesta=/\b(?:ecv|encuesta de condiciones de vida)(?: (?:de|del ano))? (20\d\d)\b/.exec(normalizar(cita));
  if (encuesta && periodo && periodo !== encuesta[1]) return externa('El periodo indicado difiere del año de encuesta que cita el texto.');
  if (literal && pedida && (literal.concepto!==pedida.concepto || literal.edad && pedida.edad && literal.edad!==pedida.edad))
    return externa('La medida o el grupo de edad de la cita difieren de los indicados en la consulta. Separa las afirmaciones para cotejarlas.');
  const edad=literal?.edad ?? pedida?.edad;
  if (medida.concepto==='arope') {
    const esperado=edad==='adultos' || edad==='otra' ? null : aropePorEdad[edad ?? 'total'];
    if (!esperado || (id && edad && id!==esperado)) return externa('La serie seleccionada no cubre el grupo de edad solicitado.');
    if (id && !Object.values(aropePorEdad).includes(id)) return externa('La serie seleccionada mide otra cosa.');
    return null;
  }
  if (medida.concepto==='monetaria' && !edad && (!medida.umbral || medida.umbral===60) &&
      medida.alquiler && id==='alquiler-riesgo-pobreza' && (/precio de mercado/i.test(cita+' '+consulta) || consulta==='alquiler-riesgo-pobreza')) return null;
  const propio = componenteDe({ ...medida, edad });
  if (propio) return !id || id === propio ? null : externa('La serie seleccionada mide otra cosa.');
  return externa('El catálogo preparado no contiene una serie para esta definición y este universo.');
}
