// Los datos de una ficha de territorio, repartidos en temas: así una comunidad con cientos de indicadores
// se lee por partes (lo esencial arriba, un índice, cada tema plegado con sus datos principales).
// Un indicador de una sección que no está aquí cae en «Otros datos»: nunca se queda fuera de la ficha.

export type Tema = { k: string; name: string; sections: string[]; ids?: string[]; lead: string[] };

export const TEMAS: Tema[] = [
  { k: 'empleo', name: 'Empleo', sections: ['empleo'], lead: ['tasa-paro', 'paro-registrado', 'afiliados-ss', 'afiliados-ss-ultimo-dia', 'salario-medio', 'tasa-paro-juvenil'] },
  { k: 'precios', name: 'Precios', sections: ['precios'], lead: ['ipc-general', 'ipc-grupo-alimentos', 'gasolina-95-estaciones', 'ipc-grupo-vivienda'] },
  { k: 'vivienda', name: 'Vivienda', sections: ['vivienda'], lead: ['precio-vivienda', 'alquiler-piso-fotocasa', 'alquiler-piso-idealista', 'alquiler-fotocasa', 'alquiler-idealista', 'compraventas-vivienda', 'hipotecas-vivienda', 'viviendas-turisticas-pct'] },
  { k: 'renta', name: 'Renta y producción', sections: ['territorios', 'economia'], lead: ['pib-per-capita-territorios', 'renta-media', 'renta-hogar'] },
  { k: 'desigualdad', name: 'Desigualdad y pobreza', sections: ['desigualdad'], ids: ['gini-renta', 'renta-p80-p20'], lead: ['riesgo-pobreza', 'gini', 'gini-renta', 'imv-hogares'] },
  { k: 'empresas', name: 'Empresas y hogares', sections: ['empresas-hogares'], lead: ['sociedades-creadas', 'concursos-acreedores', 'comercio-minorista', 'pernoctaciones-hoteleras'] },
  { k: 'poblacion', name: 'Población', sections: ['demografia'], lead: ['poblacion', 'esperanza-vida', 'nacimientos', 'mayores-65-pct', 'edad-media'] },
  { k: 'servicios', name: 'Servicios públicos', sections: ['servicios-publicos'], lead: ['espera-quirurgica-dias', 'dependencia-lista-espera', 'justicia-congestion', 'criminalidad-tasa'] },
  { k: 'cuentas', name: 'Cuentas públicas y pensiones', sections: ['cuentas-publicas'], lead: ['pension-media', 'deuda-comunidades-pib', 'ayto-gasto-habitante', 'ibi-tipo-urbana'] },
  { k: 'transporte', name: 'Transporte', sections: ['infraestructuras'], lead: [] },
  { k: 'energia', name: 'Energía y agua', sections: ['energia-clima'], lead: [] },
];
const OTROS: Tema = { k: 'otros', name: 'Otros datos', sections: [], lead: [] };

/** Los datos que van arriba, en «Lo esencial», por este orden (los que tenga el territorio). El alquiler no: su referencia es Fotocasa, que ya va encima.
 * En el tema Vivienda el alquiler que se ve es el de Fotocasa e idealista; el oficial (SERPAVI) queda plegado, como mención
 * (8-12-2026; lo comprueba web/scripts/alquiler-referencia.test.mjs). */
export const ESENCIALES = ['tasa-paro', 'ipc-general', 'pib-per-capita-territorios', 'renta-media', 'precio-vivienda', 'poblacion', 'espera-quirurgica-dias', 'pension-media', 'afiliados-ss', 'esperanza-vida', 'criminalidad-tasa'];

/** Cuántos datos se ven de cada tema antes de pulsar «Ver los N datos». Un tema con uno más se enseña entero. */
export const A_LA_VISTA = 4;

/** Los apartados de un tema, para el índice y para ordenar lo que se despliega. */
export function subtema(id: string, section: string): string {
  if (section === 'empleo') {
    if (id.startsWith('tasa-paro') || id.startsWith('paro-')) return 'Paro';
    if (/^(afiliados|salario|coste)/.test(id)) return 'Afiliación y salarios';
    if (id.startsWith('prestaciones')) return 'Prestaciones';
    if (id.startsWith('accidentes')) return 'Accidentes de trabajo';
    return 'Despidos y otros';
  }
  if (section === 'precios') return id.startsWith('ipc-grupo') ? 'IPC por grupos' : /gasol|gasoleo/.test(id) ? 'Carburantes' : 'IPC general';
  if (section === 'vivienda') return id.includes('alquiler') ? 'Alquiler' : /^(desahucio|ocupacion|usurp)/.test(id) ? 'Desahucios y ocupación' : /^viviendas-/.test(id) ? 'Parque de viviendas' : 'Compra e hipotecas';
  if (section === 'servicios-publicos') return id.startsWith('espera') ? 'Sanidad' : id.startsWith('dependencia') ? 'Dependencia' : id.startsWith('justicia') ? 'Justicia' : /^(educ|abandono|alumn)/.test(id) ? 'Educación' : 'Seguridad';
  if (section === 'cuentas-publicas') return id.startsWith('pension') ? 'Pensiones' : id.includes('comunidades') ? 'La comunidad' : 'Ayuntamientos e impuestos locales';
  if (section === 'empresas-hogares') return /^(sociedades|concursos|monitorios)/.test(id) ? 'Empresas' : /hotel|pernoct|viajeros/.test(id) ? 'Turismo' : /^(turismos|parque)/.test(id) ? 'Coches' : 'Consumo';
  if (section === 'demografia') return /hogar/.test(id) ? 'Hogares' : /(nacim|defunc|maternidad|nupcial|matrimonio|divorc)/.test(id) ? 'Nacimientos, bodas y muertes' : /(migr|extranj)/.test(id) ? 'Migración' : 'Población y edad';
  return '';
}

export type Grupo<T> = { k: string; name: string; items: T[]; vista: T[]; resto: { sub: string; items: T[] }[]; subs: { sub: string; n: number }[] };

/** Reparte los datos en temas, en el orden de TEMAS: primero los principales de cada uno y después el resto por apartados. */
export function agrupar<T>(items: T[], idOf: (x: T) => string, sectionOf: (x: T) => string): Grupo<T>[] {
  // Resolver cada indicador una vez, con precedencia del identificador sobre la sección.
  const grupos = new Map<Tema, T[]>();
  for (const x of items) {
    const id = idOf(x), seccion = sectionOf(x);
    const t = TEMAS.find(t => t.ids?.includes(id)) ?? TEMAS.find(t => t.sections.includes(seccion)) ?? OTROS;
    if (!grupos.has(t)) grupos.set(t, []);
    grupos.get(t)!.push(x);
  }
  const out: Grupo<T>[] = [];
  for (const t of [...TEMAS, OTROS]) {
    const mine = grupos.get(t);
    if (!mine) continue;
    const apartados = new Map<string, T[]>();
    for (const x of mine) {
      const s = subtema(idOf(x), sectionOf(x));
      if (!apartados.has(s)) apartados.set(s, []);
      apartados.get(s)!.push(x);
    }
    const subs = Array.from(apartados, ([sub, xs]) => ({ sub, n: xs.length }));
    if (mine.length <= A_LA_VISTA + 1) { out.push({ k: t.k, name: t.name, items: mine, vista: mine, resto: [], subs }); continue; }
    const lead = t.lead.map((id) => mine.find((x) => idOf(x) === id)).filter((x): x is T => !!x);
    const vista = [...lead, ...mine.filter((x) => !lead.includes(x))].slice(0, A_LA_VISTA);
    const resto = Array.from(apartados, ([s, xs]) => ({ sub: subs.length > 1 ? s : '', items: xs.filter((x) => !vista.includes(x)) })).filter((g) => g.items.length);
    out.push({ k: t.k, name: t.name, items: mine, vista, resto, subs });
  }
  return out;
}

/** El texto en que busca el buscador de la ficha: sin tildes y en minúsculas. */
export const paraBuscar = (...partes: string[]) => partes.join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
