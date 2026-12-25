// `seo`: título para los buscadores (lo que la gente escribe y lo que va a encontrar). Sin él, se usa `name`.
export type Section = { slug: string; name: string; lead: string; seo?: string };

export const SECTIONS: Section[] = [
  { slug: 'empleo', name: 'Empleo', lead: 'Cuánta gente trabaja, cuánta busca trabajo y cuánto se cobra.', seo: 'Empleo en España: paro, afiliados y salarios, último dato' },
  { slug: 'economia', name: 'Economía', lead: 'Cuánto produce el país y cómo evoluciona frente a Europa.', seo: 'Economía de España: PIB, crecimiento y comparación con la UE' },
  { slug: 'empresas-hogares', name: 'Empresas y hogares', lead: 'La economía de cerca: las empresas, lo que ahorran y gastan los hogares y el turismo.', seo: 'Empresas y hogares en España: ahorro, consumo y turismo' },
  { slug: 'precios', name: 'Precios', lead: 'Lo que cuesta vivir: la inflación, qué sube y qué baja, la cesta de básicos y los carburantes.', seo: 'Precios en España: IPC, inflación, cesta de la compra y carburantes' },
  { slug: 'vivienda', name: 'Vivienda', lead: 'Comprar, alquilar y construir: precios por zona, hipotecas y leyes.' },
  { slug: 'cuentas-publicas', name: 'Cuentas públicas', lead: 'Lo que el Estado ingresa, gasta y debe.', seo: 'Cuentas públicas de España: déficit, deuda y gasto público' },
  { slug: 'presupuestos', name: 'Presupuestos', lead: 'Los Presupuestos Generales del Estado, partida a partida.' },
  { slug: 'contratos-subvenciones', name: 'Contratos y subvenciones', lead: 'A quién subvenciona y qué sale a concurso en el sector público.' },
  { slug: 'infraestructuras', name: 'Infraestructuras', lead: 'Cuánto se invierte en carreteras y ferrocarril, cuánto se acaba ejecutando y cuánta gente usa el transporte público, los aeropuertos y los puertos.', seo: 'Infraestructuras en España: inversión, ejecución y transporte' },
  { slug: 'gobierno', name: 'Gobierno y política', lead: 'Quién gobierna, con qué apoyos y cómo se compara con gobiernos anteriores.' },
  { slug: 'balance', name: 'Balance de mandato', lead: 'Qué España deja cada presidente: el antes y el después de su mandato, con las mismas reglas para todos.' },
  { slug: 'leyes', name: 'Leyes', lead: 'Las leyes que se aprueban, se modifican y se derogan.' },
  { slug: 'encuestas', name: 'Encuestas', lead: 'Lo que dicen los sondeos electorales, lo que acaba pasando y qué empresa se acerca más.' },
  { slug: 'noticias', name: 'Noticias', lead: 'La misma noticia, contada por cada medio: titular, enlace y orientación del medio.' },
  { slug: 'mercados', name: 'Bolsa y mercados', lead: 'El IBEX 35, la deuda del Estado y el euro.', seo: 'Bolsa y mercados: IBEX 35, prima de riesgo y euro' },
  { slug: 'demografia', name: 'Demografía', lead: 'Cuántos somos, cuántos nacen, cuántos llegan y cuánto vivimos.', seo: 'Demografía de España: población, natalidad, migración y edad' },
  { slug: 'desigualdad', name: 'Desigualdad y bienestar', lead: 'Pobreza, renta y reparto de la riqueza.', seo: 'Desigualdad en España: pobreza, renta y reparto de la riqueza' },
  { slug: 'servicios-publicos', name: 'Servicios públicos', lead: 'Sanidad, educación, justicia y seguridad.', seo: 'Servicios públicos en España: sanidad, educación, justicia y seguridad' },
  { slug: 'energia-clima', name: 'Energía y clima', lead: 'Con qué se produce la electricidad y lo que cuesta, el agua de los embalses y la del grifo, la basura y el reciclaje, las emisiones y la dependencia del exterior.', seo: 'Energía y clima en España: luz, embalses, emisiones y reciclaje' },
  { slug: 'territorios', name: 'Territorios', lead: 'La ficha de cada comunidad autónoma y cada provincia.' },
  { slug: 'europa', name: 'España en Europa', lead: 'La posición de España en la Unión Europea.' },
  { slug: 'mundo', name: 'España en el mundo', lead: 'España frente a la OCDE y el G20, y lo que prevé el FMI.' },
];

/** Enlaces del menú con página propia que no forman parte del catálogo de indicadores. */
export const MENU_EXTRA: Section[] = [
  { slug: 'lgtbi', name: 'LGTBI+', lead: 'Fuentes, datos y recursos LGTBI+, con su método y límites.' },
  { slug: 'impuestos', name: 'Impuestos', lead: 'Presión y esfuerzo fiscal: cuánto se paga en España, frente a la UE y la OCDE.' },
];

/** Las familias del menú: cada sección va en una, y el especial del balance va aparte, el primero. */
export const FAMILIES: { name: string; slugs: string[] }[] = [
  { name: 'Economía', slugs: ['economia', 'empleo', 'empresas-hogares', 'precios', 'vivienda', 'mercados'] },
  { name: 'Dinero público', slugs: ['cuentas-publicas', 'impuestos', 'presupuestos', 'contratos-subvenciones', 'infraestructuras'] },
  { name: 'Política', slugs: ['gobierno', 'leyes', 'encuestas', 'noticias'] },
  { name: 'Sociedad', slugs: ['demografia', 'desigualdad', 'lgtbi', 'servicios-publicos', 'energia-clima'] },
  { name: 'Territorios, Europa y mundo', slugs: ['territorios', 'europa', 'mundo'] },
];

/** La frase de cada familia en el menú. */
export const FAMILY_LEAD: Record<string, string> = {
  'Economía': 'El trabajo, los ingresos y lo que cuesta vivir.',
  'Dinero público': 'De dónde viene el dinero público y en qué se emplea.',
  'Política': 'Quién decide, qué se aprueba y cómo se cuenta.',
  'Sociedad': 'La población, el bienestar y los servicios que compartimos.',
  'Territorios, Europa y mundo': 'Los datos de tu territorio y la comparación con otros países.',
};
/** Las tres familias del menú que no son secciones, con su frase. */
export const MENU_FAMILIAS_EXTRA = {
  herramientas: { name: 'Herramientas', lead: 'Pregunta, compara y calcula con los datos.' },
  paraTi: { name: 'Para ti', lead: 'Para curiosear, jugar y seguir lo tuyo.' },
  recursos: { name: 'Recursos', lead: 'Sigue las publicaciones, usa los datos en tu trabajo y mira cómo se hace la web.' },
};

/** Reparte las secciones visibles en sus familias. Una sección sin familia rompe la compilación: no puede quedarse fuera del menú. */
export function families(sections: Section[], featured: string): { name: string; sections: Section[] }[] {
  const out = FAMILIES.map((f) => ({ name: f.name, sections: f.slugs.map((slug) => sections.find((s) => s.slug === slug)).filter((s): s is Section => !!s) })).filter((f) => f.sections.length > 0);
  const placed = new Set(FAMILIES.flatMap((f) => f.slugs));
  const lost = sections.filter((s) => s.slug !== featured && !placed.has(s.slug));
  if (lost.length) throw new Error(`Secciones sin familia en el menú: ${lost.map((s) => s.slug).join(', ')}`);
  return out;
}

/** Las cifras de la portada, en orden. */
export const PORTADA = [
  'tasa-paro', 'pib-variacion-anual', 'ipc-general', 'deuda-pib',
  'deficit-pib', 'precio-vivienda', 'euribor-12m', 'ibex-35',
  'prima-riesgo', 'poblacion', 'afiliados-ss', 'salario-medio',
];

/** Secciones con página propia, que no son una simple lista de indicadores. */
export const SPECIAL = new Set(['noticias', 'gobierno', 'balance', 'leyes', 'encuestas', 'presupuestos', 'contratos-subvenciones', 'europa', 'mundo', 'territorios']);

/** Los apartados más buscados de cada sección, como enlaces directos bajo su nombre en el menú. Solo destinos estables (ids fijos o páginas). */
export const SUBAPARTADOS: Record<string, { href: string; name: string }[]> = {
  economia: [{ href: '/previsiones/', name: 'Previsiones y si acertaron' }],
  impuestos: [{ href: '/calculadoras/recibo-de-impuestos/', name: 'Tu recibo de impuestos' }],
  empleo: [{ href: '/indicador/tasa-paro/', name: 'Paro' }, { href: '/indicador/afiliados-ss/', name: 'Afiliados' }, { href: '/indicador/salario-medio/', name: 'Salarios' }],
  precios: [{ href: '/inflacion/#mapa', name: 'El mapa de la inflación' }, { href: '/inflacion/#tu-inflacion', name: 'Tu inflación' }, { href: '/mercados/del-dia/', name: 'Precios del día' }, { href: '/indicador/gasolina-95-estaciones/', name: 'Gasolina' }, { href: '/precios/supermercados/', name: 'Supermercados · OCU' }, { href: '/precios/navidad/', name: 'Alimentos de Navidad' }],
  mercados: [{ href: '/mercados/del-dia/', name: 'Precios y mercados del día' }],
  'energia-clima': [{ href: '/riesgos-naturales/', name: 'Riesgos naturales' }, { href: '/terremotos/', name: 'Terremotos' }],
  'empresas-hogares': [{ href: '/empresas-hogares/solvencia/', name: 'Solvencia familiar · OCU' }],
  desigualdad: [{ href: '/empresas-hogares/solvencia/', name: 'Solvencia familiar · OCU' }],
  vivienda: [{ href: '/vivienda/#esfuerzo', name: 'Lo que se lleva el alquiler' }, { href: '/vivienda/#anuncios', name: 'Alquiler anunciado' }, { href: '/vivienda/#compra', name: 'Comprar' }, { href: '/vivienda/#desahucios', name: 'Desahucios' }],
  gobierno: [{ href: '/legislatura/', name: 'Nueva legislatura' }, { href: '/gobierno/elecciones/', name: 'Elecciones' }, { href: '/gobierno/votaciones/', name: 'Votaciones del Congreso' }, { href: '/gobierno/comunidades/', name: 'Gobiernos autonómicos' }, { href: '/gobierno/sueldos/', name: 'Sueldos de cargos públicos' }],
  leyes: [{ href: '/leyes/tramitacion/', name: 'Qué pasó con las propuestas' }],
  encuestas: [{ href: '/encuestas/cis/', name: 'El CIS' }],
  territorios: [{ href: '/territorios/municipios/', name: 'Busca tu municipio' }, { href: '/como-va/', name: 'Cómo va tu municipio' }, { href: '/clasificacion/', name: 'Clasificaciones' }],
  'servicios-publicos': [{ href: '/indicador/vacunacion-sarampion-1/', name: 'Vacunación' }, { href: '/indicador/medicos-colegiados-100mil/', name: 'Médicos' }, { href: '/indicador/plazas-mir/', name: 'Plazas MIR' }],
  europa: [{ href: '/europa/parlamento/', name: 'El Parlamento Europeo' }],
};

/** Las herramientas: van como familia propia en el menú (escritorio y móvil). Lo que ya tiene sitio en una sección
 * (mapa de la inflación, clasificaciones, resultados electorales) no se repite aquí (menú B, 2026-12-11). */
export const HERRAMIENTAS = [
  { href: '/buscar/', name: 'Preguntar por un dato', lead: 'Escribe la pregunta («paro en Sevilla», «¿ha subido el alquiler en Málaga?») y sale la cifra con su fuente.' },
  { href: '/mapa/', name: 'Mapa de España', lead: 'Cualquier dato por comunidad, provincia o municipio, en un mapa de calles que se mueve, se acerca y recorre los años.' },
  { href: '/donde-vivir/', name: '¿Dónde vivirías mejor?', lead: 'Di cuánto te importan el alquiler, el paro, la renta, la sanidad o el clima, y se ordenan provincias y municipios.' },
  { href: '/comparar/', name: 'Comparar comunidades y provincias', lead: 'Cualquier indicador, territorio frente a territorio.' },
  { href: '/grafica-a-medida/', name: 'Gráfica a medida', lead: 'Elige el dato, los lugares y los años, y descarga la imagen, el CSV o el código para insertarla.' },
  { href: '/calculadoras/', name: 'Calculadoras', lead: 'Tu sueldo neto, tu recibo de impuestos, la cuota de la hipoteca y cuánto ha subido la vida desde un año.' },
  { href: '/parametros/', name: 'Parámetros oficiales', lead: 'IPREM, salario mínimo, IRAV, IRPH, interés legal, pensiones y butano, con su norma.' },
];

export const DETRAS_DEL_DATO = { href: '/detras-del-dato/', name: 'Detrás del dato', lead: 'Informes que comparan España con Europa.' };

/** «Para ti» (menú B, 2026-12-11): lo de curiosear, jugar y seguir lo tuyo. Los juegos van en su portada, /juegos/. */
export const PARA_TI = [
  { href: '/lo-tuyo/', name: 'Lo tuyo', lead: 'Tu lugar y los datos que sigues, en una página y sin cuenta.' },
  { href: '/desde-que-naciste/', name: 'España desde que naciste', lead: 'Pon tu año y mira cuánto ha cambiado todo desde entonces.' },
  { href: '/juegos/', name: 'Juegos de hoy', lead: 'Seis juegos diarios con datos de España: ¿más o menos?, ordena, la provincia misteriosa y más.' },
  DETRAS_DEL_DATO,
  { href: '/historias/', name: 'Historias con datos', lead: 'Una cada lunes: dos cifras, una frente a la otra.' },
  { href: '/podcast/', name: 'Podcast «La semana en datos»', lead: 'Lo que ha cambiado en la semana, en unos minutos, para escuchar.' },
];

/** «Recursos», en tres grupos: seguir los datos, usarlos en el trabajo y saber cómo se hace la web. */
export const RECURSOS_GRUPOS: { name: string; items: { href: string; name: string; lead: string }[] }[] = [
  { name: 'Sigue los datos', items: [
    { href: '/novedades/', name: 'Lo último publicado', lead: 'Los datos que han cambiado en los últimos días.' },
    { href: '/calendario/', name: 'Calendario de publicaciones', lead: 'Qué dato oficial sale cada día y a qué hora.' },
    { href: '/avisos/', name: 'Avisos de datos', lead: 'Te avisamos de los temas, datos o lugares que sigues.' },
    { href: '/boletin/', name: 'Boletín semanal', lead: 'Lo que ha cambiado en la semana, cada lunes en tu correo.' },
    { href: '/noticias-de-datos/', name: 'Noticias de datos', lead: 'Cada dato importante, contado el día que sale.' },
    { href: '/informes/', name: 'Informes de los organismos', lead: 'Lo que publican el Banco de España, la AIReF, el FMI o la OCDE.' },
  ] },
  { name: 'Para tu trabajo', items: [
    { href: '/profesionales/', name: 'Para profesionales', lead: 'Guías, plantillas e informes para tu trabajo.' },
    { href: '/prensa/', name: 'Prensa', lead: 'El último dato con su cita y su gráfica, y cómo usarlos gratis.' },
    { href: '/prensa-local/', name: 'Prensa local', lead: 'Los datos de tu provincia, el día que salen.' },
    { href: '/docentes/', name: 'Docentes', lead: 'Actividades de clase con datos reales, listas para imprimir.' },
    { href: '/datos-abiertos/', name: 'Datos abiertos y API', lead: 'Todos los datos en CSV y JSON, con su licencia.' },
    { href: '/tablas/', name: 'Todas las tablas de las fuentes', lead: 'Las 15.000 tablas del INE, Eurostat y el Banco de España, en directo.' },
    { href: '/mcp/', name: 'Para asistentes de IA (MCP)', lead: 'Conecta Claude, ChatGPT o Gemini a estos datos.' },
  ] },
  { name: 'Sobre la web', items: [
    { href: '/glosario/', name: 'Glosario y catálogo de datos', lead: 'Cada dato con su fuente, su código, cómo se trata y cuándo sale.' },
    { href: '/metodologia/', name: 'Cómo se hace esta web', lead: 'Fuentes, método y las mismas reglas para todos.' },
    { href: '/cambios/', name: 'Registro de cambios', lead: 'Todo lo que se añade, con su fecha.' },
    { href: '/erratas/', name: 'Fe de erratas', lead: 'Los errores corregidos y cómo avisar de uno.' },
    { href: '/socios/', name: 'Hazte socio', lead: '3 € al mes, la misma cuota para todos.' },
    { href: '/contacto/', name: 'Contacto y colabora', lead: 'Prensa, propuestas o colaborar.' },
  ] },
];

/** La frase de Docentes en el menú lleva el número de actividades. */
export const LEAD_DOCENTES = '{n} actividades de clase con datos reales para ESO, Bachillerato y FP, listas para imprimir.';

/** «Sobre los datos», en el pie de todas las páginas. */
export const PIE_DATOS: { href: string; name: string }[] = [
  { href: '/buscar/', name: 'Preguntar por un dato' },
  { href: '/donde-vivir/', name: '¿Dónde vivirías mejor?' },
  { href: '/comparar/', name: 'Comparar comunidades y provincias' },
  { href: '/calculadoras/', name: 'Calculadoras' },
  { href: '/parametros/', name: 'Parámetros oficiales (IPREM, IRPH…)' },
  { href: '/inflacion/', name: 'El mapa de la inflación' },
  { href: '/metodologia/', name: 'Metodología y fuentes' },
  { href: '/metodologia/#neutralidad', name: 'Las mismas reglas para todos' },
  { href: '/erratas/', name: 'Fe de erratas' },
  { href: '/cambios/', name: 'Registro de cambios' },
  { href: '/estado/', name: 'Estado de los datos' },
  { href: '/glosario/', name: 'Glosario' },
  { href: '/metodologia/#noticias', name: 'Cómo se clasifican los medios' },
  { href: '/privacidad/', name: 'Privacidad y cookies' },
  { href: '/condiciones/', name: 'Condiciones de uso' },
  { href: '/accesibilidad/', name: 'Accesibilidad' },
  { href: '/apoya/', name: 'Apoya esta web' },
  { href: '/cuentas/', name: 'Las cuentas de la web' },
  { href: '/contacto/', name: 'Contacto y colabora' },
  { href: '/docentes/', name: 'Para docentes: actividades con datos' },
];

/**
 * Indicadores que repiten un dato de España que la fuente original publica antes (norma 2 de CLAUDE.md): se quedan
 * para comparar con la UE y su ficha remite a la del organismo original, que es la cifra principal de la web.
 */
export const ORIGINAL_DE: Record<string, string> = {
  'electricidad-renovables': 'generacion-renovable-ree',
  'electricidad-generada': 'generacion-electrica-ree',
  homicidios: 'criminalidad-homicidios',
  'gasolina-95': 'gasolina-95-estaciones',
  'gasoleo-a': 'gasoleo-a-estaciones',
};
