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
];

/** Las familias del menú: cada sección va en una, y el especial del balance va aparte, el primero. */
export const FAMILIES: { name: string; slugs: string[] }[] = [
  { name: 'Economía', slugs: ['economia', 'empleo', 'empresas-hogares', 'precios', 'vivienda', 'mercados'] },
  { name: 'Dinero público', slugs: ['cuentas-publicas', 'presupuestos', 'contratos-subvenciones', 'infraestructuras'] },
  { name: 'Política', slugs: ['gobierno', 'leyes', 'encuestas', 'noticias'] },
  { name: 'Sociedad', slugs: ['demografia', 'desigualdad', 'lgtbi', 'servicios-publicos', 'energia-clima'] },
  { name: 'Territorios, Europa y mundo', slugs: ['territorios', 'europa', 'mundo'] },
];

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
  empleo: [{ href: '/indicador/tasa-paro/', name: 'Paro' }, { href: '/indicador/afiliados-ss/', name: 'Afiliados' }, { href: '/indicador/salario-medio/', name: 'Salarios' }],
  precios: [{ href: '/inflacion/#mapa', name: 'El mapa de la inflación' }, { href: '/inflacion/#tu-inflacion', name: 'Tu inflación' }, { href: '/indicador/gasolina-95-estaciones/', name: 'Gasolina' }, { href: '/precios/supermercados/', name: 'Supermercados · OCU' }, { href: '/precios/navidad/', name: 'Alimentos de Navidad' }],
  'empresas-hogares': [{ href: '/empresas-hogares/solvencia/', name: 'Solvencia familiar · OCU' }],
  desigualdad: [{ href: '/empresas-hogares/solvencia/', name: 'Solvencia familiar · OCU' }],
  vivienda: [{ href: '/vivienda/#esfuerzo', name: 'Lo que se lleva el alquiler' }, { href: '/vivienda/#anuncios', name: 'Alquiler anunciado' }, { href: '/vivienda/#compra', name: 'Comprar' }, { href: '/vivienda/#desahucios', name: 'Desahucios' }],
  gobierno: [{ href: '/legislatura/', name: 'Nueva legislatura' }, { href: '/gobierno/elecciones/', name: 'Elecciones' }, { href: '/gobierno/votaciones/', name: 'Votaciones del Congreso' }, { href: '/gobierno/comunidades/', name: 'Gobiernos autonómicos' }],
  leyes: [{ href: '/leyes/tramitacion/', name: 'Qué pasó con las propuestas' }],
  encuestas: [{ href: '/encuestas/cis/', name: 'El CIS' }],
  territorios: [{ href: '/territorios/municipios/', name: 'Busca tu municipio' }, { href: '/clasificacion/', name: 'Clasificaciones' }],
};

/** Las herramientas: van como familia propia en el menú (escritorio y móvil). */
export const HERRAMIENTAS = [
  { href: '/buscar/', name: 'Preguntar por un dato', lead: 'Escribe la pregunta («paro en Sevilla», «¿ha subido el alquiler en Málaga?») y sale la cifra con su fuente.' },
  { href: '/mapa/', name: 'Mapa de España', lead: 'Cualquier dato por comunidad, provincia o municipio, en un mapa de calles que se mueve, se acerca y recorre los años.' },
  { href: '/donde-vivir/', name: '¿Dónde se vive mejor para ti?', lead: 'Di cuánto te importan el alquiler, el paro, la renta, la sanidad o el clima, y se ordenan provincias y municipios.' },
  { href: '/comparar/', name: 'Comparar comunidades y provincias', lead: 'Cualquier indicador, territorio frente a territorio.' },
  { href: '/grafica-a-medida/', name: 'Gráfica a medida', lead: 'Elige el dato, los lugares y los años, y descarga la imagen, el CSV o el código para insertarla.' },
  { href: '/inflacion/', name: 'El mapa de la inflación', lead: 'La subida de precios en cada provincia, la tuya y la de cada tipo de hogar.' },
  { href: '/calculadoras/', name: 'Calculadoras', lead: 'Cuánto ha subido la vida desde un año, la cuota de la hipoteca y los años de sueldo de un piso.' },
  { href: '/parametros/', name: 'Parámetros oficiales', lead: 'IPREM, salario mínimo, IRAV, IRPH, interés legal, pensiones y butano, con su norma.' },
  { href: '/clasificacion/', name: 'Clasificaciones de municipios', lead: 'Los municipios con más paro, más renta, el alquiler más caro y más.' },
  { href: '/gobierno/elecciones/', name: 'Resultados electorales', lead: 'Generales, autonómicas, municipales y europeas, por territorio.' },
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
