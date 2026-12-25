import { fuentesLgtbi } from './lgtbi.js';
// `search` y `fetch`: las dos herramientas con el nombre y la forma que piden ChatGPT y otros conectores de
// investigación. Buscan en todo lo que ofrece el servidor y devuelven cada documento como texto con su dirección.
import { z } from 'zod';
import { norm, placeKey } from '../../src/lib/preguntas.ts';
import { periodOf, cap } from '../../src/lib/format.ts';
import { SITE, SITE_NAME, LICENSE, indicatorUrl, valueText } from '../../src/lib/reuse.ts';
import { cargar, cargarIndice, cargarLineas } from './datos.js';
import { Aviso, abs, terminos, registroDe, buscarLineas } from './comun.js';
import { buscar, lugaresDe, tipoDe, consultarIndicador, consultarTerritorio, compararPresidentes, balancePresidente } from './herramientas.js';
import { POLITICA, mejoresLeyes, leyPorApodo } from './politica.js';
import { ACTUALIDAD } from './actualidad.js';
import { estudiosConsumo, buscarEstudiosConsumo, LICENCIA_CONSUMO } from './consumo.js';

const herramienta = (nombre) => [...POLITICA, ...ACTUALIDAD].find((h) => h.nombre === nombre).hacer;

/** Un objeto como texto corrido, para los clientes que solo leen texto. */
const PRIMERA = { que: 'qué', quien: 'quién', como: 'cómo', cuando: 'cuándo', cuanto: 'cuánto', donde: 'dónde' };
// Los nombres de los campos van sin tildes ni eñes; en el texto que lee una persona se escriben bien.
const TILDES = {
  abstencion: 'abstención', ademas: 'además', adjudicacion: 'adjudicación', administracion: 'administración', ambito: 'ámbito', anio: 'año', ano: 'año', anos: 'años',
  area: 'área', areas: 'áreas', asi: 'así', atribucion: 'atribución', autonomicas: 'autonómicas', autonomicos: 'autonómicos', barometro: 'barómetro', barometros: 'barómetros',
  biografia: 'biografía', boe: 'BOE', boletin: 'boletín', cis: 'CIS', clasificacion: 'clasificación', codigo: 'código', comision: 'comisión', csv: 'CSV',
  decaida: 'decaída', descripcion: 'descripción', dias: 'días', economica: 'económica', eleccion: 'elección', eli: 'ELI', escanos: 'escaños', espana: 'España',
  estimacion: 'estimación', ine: 'INE', json: 'JSON', legislacion: 'legislación', lider: 'líder', lideres: 'líderes', limite: 'límite', limites: 'límites', llego: 'llegó',
  mas: 'más', maximo: 'máximo', mayoria: 'mayoría', mcp: 'MCP', metodo: 'método', metodologia: 'metodología', minimo: 'mínimo', numero: 'número', organicas: 'orgánicas',
  organo: 'órgano', orientacion: 'orientación', paginas: 'páginas', pais: 'país', participacion: 'participación', pct: 'porcentaje', piramide: 'pirámide', poblacion: 'población',
  politicas: 'políticas', proximas: 'próximas', publica: 'pública', publico: 'público', region: 'región', seccion: 'sección', segun: 'según',
  situacion: 'situación', tambien: 'también', termino: 'término', terminos: 'términos', titulo: 'título', toco: 'tocó', tramitacion: 'tramitación', tramite: 'trámite',
  ue: 'UE', ultima: 'última', ultimas: 'últimas', ultimo: 'último', ultimos: 'últimos', url: 'dirección', validos: 'válidos', valoracion: 'valoración', variacion: 'variación',
  votacion: 'votación',
};

function aTexto(v, sangria = '') {
  if (v === null || v === undefined) return '';
  if (typeof v !== 'object') return String(v);
  if (Array.isArray(v)) {
    if (v.length && v.every((x) => Array.isArray(x))) return v.map((x) => `${sangria}${x.map((c) => (c === null ? '' : c)).join(': ')}`).join('\n');
    return v.map((x) => (x !== null && typeof x === 'object' ? `${sangria}- ${aTexto(x, `${sangria}  `).trimStart()}` : `${sangria}- ${x}`)).join('\n');
  }
  return Object.entries(v).map(([k, x]) => {
    const nombre = cap(k.split('_').map((w, i) => (i ? TILDES[w] : PRIMERA[w] ?? TILDES[w]) ?? w).join(' '));
    if (x === null || x === undefined) return null;
    return typeof x === 'object' ? `${sangria}${nombre}:\n${aTexto(x, `${sangria}  `)}` : `${sangria}${nombre}: ${x}`;
  }).filter(Boolean).join('\n');
}

/** Los apartados que no son indicadores, con las palabras que llevan a cada uno. */
const APARTADOS = [
  [/ (ocu|estudios de consumo|organizacion de consumidores) /, 'consumo:ocu', 'Estudios de consumo de OCU: fuentes y métodos', '/fuentes/ocu/'],
  [/ (votaciones|votacion del pleno) /, 'votaciones', 'Votaciones del Pleno del Congreso', '/gobierno/votaciones/'],
  [/ (legislatura|investidura|en funciones|nuevo gobierno|formar gobierno|formacion del gobierno|toma de posesion|constitucion de las cortes) /, 'legislatura', 'Nueva legislatura: los pasos hasta el Gobierno y sus datos desde la toma de posesión', '/legislatura/'],
  [/ (gobierno|ministr[oa]s?|ministerios?|vicepresident[ea]s?|consejo de ministros) /, 'gobierno', 'Gobierno de España: presidente, vicepresidentes y ministros', '/gobierno/'],
  [/ (comunidades autonomas|gobiernos? autonomicos?|presidentes? autonomicos?) /, 'gobierno:comunidades', 'Quién gobierna cada comunidad autónoma', '/gobierno/comunidades/'],
  [/ (congreso|diputados|escanos|grupos parlamentarios?) /, 'congreso', 'Congreso de los Diputados: escaños y votaciones por grupo', '/gobierno/#congreso'],
  [/ (elecciones|electoral(es)?|resultados? electoral(es)?|escrutinio|participacion) /, 'elecciones', 'Resultados de las elecciones generales', '/gobierno/elecciones/'],
  [/ (autonomicas|elecciones (andaluzas|catalanas|vascas|gallegas|madrilenas|valencianas|regionales)|parlamentos? autonomicos?) /, 'elecciones-autonomicas', 'Elecciones autonómicas: las últimas de cada comunidad', '/gobierno/elecciones/autonomicas/'],
  [/ (elecciones europeas|europeas de|parlamento europeo|eurodiputados?) /, 'elecciones-europeas', 'Elecciones europeas en España desde 1987', '/gobierno/elecciones/europeas/'],
  [/ (elecciones municipales|municipales de|elecciones locales|concejales) /, 'elecciones-municipales', 'Elecciones municipales desde 1979: la suma de España', '/gobierno/elecciones/municipales/'],
  [/ (encuestas?|sondeos?|intencion de voto|estimacion de voto) /, 'encuestas', 'Encuestas electorales: las últimas y la media', '/encuestas/'],
  [/ (cis|barometros?|principal(es)? problemas?|preocupa(n|ciones)?) /, 'cis', 'Barómetro del CIS: problemas, situación económica y valoración de líderes', '/encuestas/cis/'],
  [/ (presupuestos?|pge|gasto publico|partidas?) /, 'presupuestos', 'Presupuestos Generales del Estado, por políticas de gasto', '/presupuestos/'],
  [/ (titulares?|noticias?|prensa|periodicos?|medios) /, 'noticias', 'Titulares de prensa: la misma noticia en cada medio', '/noticias/'],
  [/ (contratos?|licitacion(es)?|subvencion(es)?|adjudica(cion|ciones|tarios?)|ayudas publicas) /, 'contratos', 'Contratos públicos y subvenciones', '/contratos-subvenciones/'],
  [/ (leyes en tramitacion|proyectos? de ley|proposicion(es)? de ley|tramitacion) /, 'tramitacion', 'Leyes en tramitación en el Congreso', '/leyes/tramitacion/'],
  [/ (piramide|edades|envejecimiento) /, 'tema:piramide_de_poblacion', 'Pirámide de población de España por edad y sexo', '/demografia/'],
  [/ (nacidos en el extranjero|inmigrantes|pais de nacimiento) /, 'tema:nacidos_en_el_extranjero', 'Nacidos en el extranjero por país de nacimiento', '/demografia/'],
  [/ (caseros?|propietarios?|grandes tenedores|fondos buitre|arrendadores?) /, 'tema:propiedad_del_alquiler', '¿De quién son las viviendas en alquiler?', '/vivienda/#propiedad'],
  [/ (viviendas? vacias?|sin residentes) /, 'tema:viviendas_sin_residentes', 'Viviendas sin residentes por provincia', '/vivienda/#propiedad'],
  [/ (ejecucion|inversion ejecutada|carreteras|ferrocarril) /, 'tema:ejecucion_de_la_inversion', 'Cuánto de la inversión presupuestada se ejecuta', '/infraestructuras/'],
  [/ (previsiones?|pronosticos?|fmi|fondo monetario) /, 'tema:previsiones_del_fmi', 'Previsiones del FMI para España', '/mundo/#previsiones'],
  [/ (ocde|g20|en el mundo|banco mundial|otros paises|estados unidos|eeuu) /, 'tema:espana_en_el_mundo', 'España frente a la OCDE y el G20', '/mundo/'],
  [/ (mix electrico|generacion electrica|produccion electrica|electricidad|nuclear(es)?|eolica|fotovoltaica|ciclos? combinados?|centrales) /, 'tema:generacion_electrica', 'Con qué se produce la electricidad en España y en cada comunidad', '/energia-clima/#generacion'],
  [/ (coste (de )?(la )?vida( real)?|ipc real|inflacion real|ipc (con|que incluya) (la )?vivienda|inflacion (de los )?inquilinos|inflacion (de quien|del que) (compra|alquila)) /, 'tema:coste_de_vida', 'El coste de vida real según cómo se paga la casa (cálculo propio con Fotocasa e INE)', '/inflacion/#coste-vida'],
  [/ (inflacion (de|por|segun) (cada )?(tipo de )?hogar(es)?|ipc (personal|de cada hogar)|mi inflacion|tu inflacion|inflacion (de los )?(pobres|ricos|jubilados)) /, 'tema:inflacion_por_hogar', 'La inflación de cada tipo de hogar (cálculo propio con el IPC y la EPF del INE)', '/inflacion/#hogares'],
  [/ (riesgos? naturales|desastres?( naturales)?|catastrofes?( naturales)?|inundacion(es)?|zonas? inundables?|danas?|gota fria|riadas?|volcan(es)?|erupcion(es)?|tajogaite|timanfaya|teneguia|temporal(es)? de viento|borrascas?|consorcio de compensacion( de seguros)?) /, 'tema:riesgos_naturales', 'Riesgos naturales: inundaciones, zona inundable por municipio, volcanes y temporales', '/riesgos-naturales/'],
  [/ (terremotos?|seismos?|sismos?|actividad sismica) /, 'tema:terremotos', 'Terremotos en España: los últimos, cuántos hay cada año y el mayor', '/terremotos/'],
  [/ (metodologia|licencia|erratas|fiabilidad|quien hace) /, 'sobre', `Cómo se hace ${SITE_NAME}: reglas, fuentes y licencia`, '/metodologia/'],
];

async function search(ctx, args) {
  const q = String(args.query ?? '').trim();
  const results = [];
  if (!q) return { results };
  const add = (id, title, url) => { if (!results.some((r) => r.id === id)) results.push({ id, title, url: abs(url) }); };
  const nq = ` ${placeKey(q)} `;
  const tema = /\b(?:lgtbi\w*|lgbti?\w*|sexilio|rainbow|sai|felgtbi\w*|orientacion sexual|delitos? de odio|victimizaciones|tgeu|ilga|williams|acnudh|equal rights|fra|cis|eurobarometro|ocde|igualdad)\b/.test(nq);
  const delito = /\b(?:hechos|odio|victimizaciones|incidentes)\b/.test(nq);
  const nivelExplicito = nq.match(/\b(municipio|provincia|comunidad)(?:s|es)?\b/);
  const periodoLgtbi = nq.match(/\b(20\d{2})\b/)?.[1];
  const pideLgtbi = /\b(?:lgtbi\w*|lgbti?\w*|orientacion sexual|identidad de genero)\b/.test(nq);
  if (pideLgtbi && delito && nivelExplicito) {
    // Solo hechos penales de las comunidades contrastadas; nunca sustituir una ausencia por España.
    const tipo = nivelExplicito[1];
    const nivel = { municipio: 'muni', provincia: 'prov', comunidad: 'ccaa' }[tipo];
    const nombre = nq.replace(/\b20\d{2}\b/g, '').trim().split(/\ben\s+/).pop().replace(/\b(?:el |la )?(?:municipio|provincia|comunidad)(?: autonoma)?(?: de)?\b/g, '').trim();
    const lugar = await lugaresDe(ctx, nombre, tipo).catch(() => null);
    const f = nivel === 'ccaa' && !/victimizaciones/.test(nq)
      ? (await fuentesLgtbi(ctx, { id: 'interior-hechos', periodo: periodoLgtbi }).catch(() => ({ fuentes: [] }))).fuentes[0] : null;
    for (const l of lugar?.lista ?? []) if (l.nivel === nivel || (nivel === 'prov' && l.nivel === 'ccaa')) {
      const fila = f?.territorios?.filas.find(r => r.codigo === l.codigo);
      if (fila?.estado === 'verificado' && fila.valor !== null) {
        results.push({ id: 'lgtbi:interior-hechos', title: `${l.nombre}: ${fila.valor} hechos conocidos de calificación penal (${f.territorios.periodo}), orientación sexual e identidad de género. ${f.aviso}`,
          url: f.enlace, tipo: f.tipo, estado_verificacion: fila.estado, alcance: l.nombre,
          limitacion: f.limitacion, periodo: f.territorios.periodo, unidad: f.territorios.unidad, como_citar: f.como_citar });
      } else {
        results.push({ id: `lugar:${l.nivel}:${l.codigo}`, title: `${l.nombre}: sin cifra de Interior publicable para este ámbito en el catálogo LGTBI+. ${fila?.estado === 'en revisión' ? 'Dato en revisión. ' : ''}No hay cifra publicable. Ver ficha del lugar.`,
          url: abs(l.href), tipo: 'solo referencia', estado_verificacion: fila?.estado ?? 'sin cobertura validada', alcance: l.nombre,
          limitacion: 'No hay cifra publicable para este ámbito; no se sustituye por el total nacional.' });
      }
    }
    return { results };
  }
  let fichas = [];
  if (tema) {
    // El catálogo temático es opcional para search. La herramienta especializada conserva sus propios errores.
    try {
      const { fuentes } = await fuentesLgtbi(ctx, { consulta: periodoLgtbi ? q.replace(/\b20\d{2}\b/g, '') : q, periodo: periodoLgtbi });
      fichas = fuentes.map(f => ({ id: 'lgtbi:' + f.id, title: f.nombre + '. ' + (periodoLgtbi ? f.texto + '. ' : '') + f.aviso, url: f.enlace,
        tipo: f.tipo, estado_verificacion: f.estado_verificacion, alcance: f.ambito, limitacion: f.limitacion, ...(periodoLgtbi ? {periodo:periodoLgtbi,como_citar:f.como_citar} : {}) }));
    } catch { /* La búsqueda general usa sus propios archivos. */ }
    if (fichas.length && /^(?:fuentes? )?(?:lgtbi\w*|lgbti?\w*|rainbow map)$/.test(nq.trim())) return { results: fichas };
  }
  const ix = await cargarIndice(ctx);
  const B = await cargar(ctx, '/mcp-datos/balance/index.json');
  for (const p of B?.presidents ?? []) if (nq.includes(` ${norm(p.short)} `)) add(`balance:${p.key}`, `Balance de mandato de ${p.name}: cómo estaba España al empezar y al acabar`, `/balance/${p.key}/`);
  if (/ (president\w*|mandatos?|legislaturas?) /.test(nq) || results.length > 1) add('balance:comparar', 'Comparativa entre presidentes (Aznar, Zapatero, Rajoy y Sánchez) con los mismos indicadores', '/balance/comparar/');
  for (const [re, id, titulo, url] of APARTADOS) if (re.test(nq)) add(id, titulo, url);
  for (const s of await buscarEstudiosConsumo(ctx, q)) add(s.id, s.title, s.url);
  if (/ (ocu|informes?|estudios?|solvencia|supermercados?|navidad) /.test(nq)) {
    const I = await cargar(ctx, ctx.canalConsumo === 'web' ? '/mcp-datos/informes-web.json' : '/mcp-datos/informes.json');
    const ws = terminos(q).filter((w) => !['informe', 'estudio'].includes(w));
    for (const a of (I?.articulos ?? []).filter((a) => ws.every((w) => norm(`${a.titulo} ${a.organismo_nombre} ${a.titulo_informe}`).includes(w))).slice(0, 3)) {
      add(`informe:${a.slug}`, `${a.titulo} · ${a.organismo_nombre}`, `/informes/${a.slug}/`);
    }
  }
  // Una ley: por su número o por palabras, si la consulta habla de leyes.
  if (/ (ley(es)?|decretos?|decreto ley|norma(s|tiva)?|boe) /.test(nq) || /\d+\/(19|20)\d\d/.test(q)) {
    const L = await cargarLineas(ctx, '/mcp-datos/leyes.txt');
    const ws = terminos(q).filter((w) => !/^(ley|decreto|norma|boe|real|organica)/.test(w));
    if (L && ws.length) {
      const apodo = leyPorApodo(L, q);
      const ordenadas = mejoresLeyes(buscarLineas(L, { palabras: ws }).lineas, q);
      const enTitulo = ordenadas.filter((l) => {
        const titulo = ' ' + norm(registroDe(l)[1]).replace(/[^a-z0-9ñ]+/g, ' ');
        return ws.every((w) => titulo.includes(' ' + w));
      });
      const leyes = (enTitulo.length ? enTitulo : ordenadas).filter((l) => l !== apodo);
      for (const l of [...(apodo ? [apodo] : []), ...leyes].slice(0, 4)) { const v = registroDe(l); add(`ley:${v[0]}`, v[1], `/leyes/${v[0]}/`); }
    }
    add('leyes', 'Leyes de España: cuántas aprueba cada Gobierno y las últimas publicadas', '/leyes/');
  }
  const leyEncontrada = results.some((x) => x.id.startsWith('ley:'));
  const r = buscar(ix, leyEncontrada ? terminos(q).filter((w) => !/^(ley|decreto|norma|boe|real|organica)/.test(w)).join(' ') : q);
  // Un lugar: el nombre entero o lo que va detrás de «en».
  const cola = placeKey(q).match(/ en (.+)$/)?.[1];
  for (const nombre of [q, cola].filter(Boolean)) {
    const l = await lugaresDe(ctx, nombre).catch(() => null);
    if (!l) continue;
    for (const c of l.lista.slice(0, 2)) add(`lugar:${c.nivel}:${c.codigo}`, `${c.nombre} (${tipoDe(c)}${c.nivel === 'muni' ? ` de ${c.padre}` : ''}): sus datos`, c.href);
    break;
  }
  if (!leyEncontrada || r.exacto) for (const x of (r.exacto ? r.lista : r.lista.slice(0, 4)).slice(0, 8)) add(`indicador:${x.id}`, `${x.n}: ${valueText(x.ind, x.last[1])} (${periodOf(x.ind, x.last[0])}). Fuente: ${x.src}`, indicatorUrl(x.id));
  const G = await cargar(ctx, '/mcp-datos/glosario.json');
  for (const t of G?.terminos ?? []) if (nq.includes(` ${placeKey(t.termino.split(' (')[0])} `) || nq.trim() === t.id.replace(/-/g, ' ')) add(`glosario:${t.id}`, `Qué significa «${t.termino}»`, `/glosario/#${t.id}`);
  if (!results.length && !fichas.length) add('resumen', `${SITE_NAME}: las cifras principales de España y las secciones`, '/');
  return { results: [...results.slice(0, 14), ...fichas] };
}

/** El identificador que corresponde a una dirección de la web, para quien pasa a `fetch` la `url` de un resultado. */
async function idDeDireccion(ctx, raw) {
  let ruta;
  try { const u = new URL(raw); if (u.origin !== SITE) throw new Error(); ruta = decodeURIComponent(u.pathname); } catch { throw new Aviso('La dirección debe ser una página de ¿Cómo va España?.'); }
  const [a, b, c] = ruta.split('/').filter(Boolean);
  const ancla = new URL(raw).hash;
  if (a === 'gobierno' || ancla) {
    const apartados = APARTADOS.filter(([, , , url]) => url === ruta.replace(/\/?$/, '/') + ancla);
    if (apartados.length === 1) return apartados[0][1];
  }
  if (a === 'glosario' && ancla) return `glosario:${decodeURIComponent(ancla.slice(1))}`;
  if (a === 'municipio' || a === 'territorios') {
    const rutas = await cargar(ctx, '/mcp-datos/rutas-lugares.json');
    const u = new URL(raw);
    const clave = `${ruta.replace(/\/$/, '')}/${u.search}`;
    if (rutas?.[clave]) return rutas[clave];
    // Compatibilidad con la copia anterior durante la primera publicación del índice de rutas.
  }
  if (a === 'lgtbi' && b) return 'lgtbi:' + b;
  if (!a) return 'resumen';
  if (a === 'informes' && b) return `informe:${b}`;
  if (a === 'fuentes' && b === 'ocu') {
    const partes = ruta.split('/').filter(Boolean);
    if (partes.length === 2) return 'consumo:ocu';
    if (c === 'estudios' && partes.length === 4) return `estudio:ocu:${partes[3]}`;
    throw new Aviso('No se reconoce esa página de OCU. Usa la dirección o el id de un resultado de search.');
  }
  if (a === 'indicador' && b) return `indicador:${b}`;
  if (a === 'leyes') return !b ? 'leyes' : b === 'tramitacion' ? 'tramitacion' : `ley:${b}`;
  if (a === 'legislatura') return 'legislatura';
  if (a === 'gobierno') {
    const pagina = APARTADOS.find(([, , , url]) => url === ruta.replace(/\/?$/, '/'));
    if (pagina) return pagina[1];
    throw new Aviso('No se reconoce esa página de Gobierno. Usa la dirección o el id de un resultado de search.');
  }
  if (a === 'encuestas') return b === 'cis' ? 'cis' : 'encuestas';
  if (a === 'presupuestos') return /^\d{4}$/.test(b ?? '') ? `presupuestos:${b}` : 'presupuestos';
  if (a === 'balance') return b ? `balance:${b}` : 'balance:comparar';
  if (a === 'municipio' && b) {
    const { lista } = await lugaresDe(ctx, b.replace(/-/g, ' '), 'municipio');
    const l = lista.find((l) => l.nivel === 'muni' && l.href === `${ruta.replace(/\/$/, '')}/`);
    if (!l) throw new Aviso('No existe una ficha municipal con esa dirección. Usa el id de search.');
    return `lugar:muni:${l.codigo}`;
  }
  if (a === 'territorios' && b) {
    for (const nivel of ['ccaa', 'prov']) {
      const T = await cargar(ctx, `/mcp-datos/territorios/${nivel}.json`);
      const encontrado = Object.entries(T?.regions ?? {}).find(([, r]) => r.h === `${ruta.replace(/\/$/, '')}/`);
      if (encontrado) return `lugar:${nivel}:${encontrado[0]}`;
    }
    throw new Aviso('No existe una ficha territorial con esa dirección. Usa el id de search.');
  }
  const fijo = { 'riesgos-naturales': 'tema:riesgos_naturales', terremotos: 'tema:terremotos', noticias: 'noticias', 'contratos-subvenciones': 'contratos', glosario: 'glosario', metodologia: 'sobre', 'datos-abiertos': 'sobre', erratas: 'sobre' }[a];
  return fijo ?? `seccion:${a}`;
}

// Lo que cabe del texto de un lugar en fetch, con margen frente a MAX_TEXTO (limites.js) para el resto del documento.
const FETCH_LUGAR_MAX = 50_000;

async function fetchDoc(ctx, args) {
  const dado = String(args.id ?? '').trim();
  const id = (/^https?:\/\//.test(dado) ? await idDeDireccion(ctx, dado) : null) ?? dado;
  const [tipo, ...resto] = id.split(':');
  const cola = resto.join(':');
  let datos;
  let title;
  if (tipo === 'lgtbi') {
    const {fuentes}=await fuentesLgtbi(ctx,{id:cola});
    const f=fuentes[0];if(!f) throw new Aviso('Fuente LGTBI+ desconocida');
    return {id,title:f.nombre,text:aTexto(f),url:f.enlace,metadata:{tipo:f.tipo,estado_verificacion:f.estado_verificacion,alcance:f.ambito,limitacion:f.limitacion,version:f.version,licencia:f.licencia}};
  }
  if (tipo === 'informe') {
    datos = await herramienta('informes_de_organismos')(ctx, { articulo: cola });
    title = datos.titulo;
  } else if (tipo === 'consumo' && cola === 'ocu') {
    datos = await estudiosConsumo(ctx, { fuente: 'ocu' });
    title = 'Estudios de consumo de OCU: catálogo y método';
  } else if (tipo === 'estudio' && resto[0] === 'ocu' && resto.length === 2) {
    datos = await estudiosConsumo(ctx, { fuente: 'ocu', estudio: resto[1] });
    title = `${datos.estudios[0].titulo} · OCU (fuente no oficial)`;
  } else if (tipo === 'balance' && cola === 'comparar') {
    datos = await compararPresidentes(ctx, {});
    title = 'Comparativa entre presidentes del Gobierno de España';
  } else if (tipo === 'balance') {
    datos = await balancePresidente(ctx, { presidente: cola });
    title = `Balance de mandato de ${datos.presidente.nombre}`;
  } else if (tipo === 'lugar') {
    const codigo = resto[1] ?? '';
    if (resto[0] === 'muni') datos = await consultarTerritorio(ctx, { lugar: codigo });
    else if (resto[0] === 'nombre') datos = await consultarTerritorio(ctx, { lugar: codigo.replace(/-/g, ' '), ...(dado.includes('/municipio/') ? { tipo: 'municipio' } : {}) });
    else {
      const T = await cargar(ctx, `/mcp-datos/territorios/${resto[0] === 'prov' ? 'prov' : 'ccaa'}.json`);
      const reg = T?.regions[codigo];
      if (!reg) throw new Aviso(`No existe el documento «${dado}».`);
      datos = await consultarTerritorio(ctx, { lugar: reg.n, tipo: resto[0] === 'prov' ? 'provincia' : 'comunidad' });
    }
    title = `${datos.lugar.nombre} (${datos.lugar.tipo}): sus datos`;
    // Una comunidad o una provincia tienen más de 200 datos: una línea por dato, para que el texto no se haga largo.
    // Si aun así no cabe (más de 300 datos en una comunidad), se quita por orden el dato de hace un año, el nombre largo de
    // la fuente (queda el organismo), la cifra de España, la fuente y el nombre del dato (queda su id); si ni así cabe, se
    // dejan fuera las últimas filas y se dice cuántas. Todo sigue completo en consultar_territorio con `seccion`.
    if (datos.datos?.length > 40) {
      const filas = datos.datos;
      const QUITA = ['el dato de hace un año', 'el nombre completo de la fuente (queda el organismo)', 'la cifra de España', 'la fuente', 'el nombre del dato (queda su id)'];
      const linea = (d, n) => [
        n < 5 ? `${d.nombre} (${d.indicador}): ${d.texto}` : `${d.indicador}: ${d.texto}`,
        d.antiguedad, n < 1 && d.hace_un_anio ? `hace un año, ${d.hace_un_anio}` : null, n < 3 && d.espana ? `España, ${d.espana}` : null,
        n < 4 && d.fuente ? `fuente: ${n < 2 ? d.fuente : String(d.fuente).split(/[,(]/)[0].trim()}` : null,
      ].filter(Boolean).join('; ');
      let n = 0;
      while (n < QUITA.length && filas.reduce((t, d) => t + linea(d, n).length + 6, 0) > FETCH_LUGAR_MAX) n++;
      let lineas = filas.map((d) => linea(d, n));
      let total = 0;
      const caben = lineas.findIndex((l) => (total += l.length + 6) > FETCH_LUGAR_MAX);
      const fuera = caben < 0 ? 0 : lineas.length - caben;
      if (fuera) lineas = lineas.slice(0, caben);
      const aviso = [n ? `las filas van sin ${QUITA.slice(0, n).join(', ni ')}` : null, fuera ? `faltan los últimos ${fuera} datos de ${filas.length}` : null].filter(Boolean).join(' y ');
      datos = { ...datos, datos: lineas, ...(aviso ? { aviso_de_tamano: `Para que quepa en una respuesta, ${aviso}. consultar_territorio con \`seccion\` lo da todo.` } : {}) };
    }
  } else if (tipo === 'ley') {
    datos = await herramienta('consultar_ley')(ctx, { ley: cola });
    title = datos.titulo;
  } else if (tipo === 'leyes') {
    datos = await herramienta('buscar_leyes')(ctx, {});
    title = 'Leyes de España: cuántas aprueba cada Gobierno y las últimas publicadas';
  } else if (tipo === 'gobierno') {
    datos = await herramienta('gobierno')(ctx, { ver: cola === 'comunidades' ? 'comunidades' : cola === 'historico' ? 'historico' : 'actual' });
    title = cola === 'comunidades' ? 'Gobiernos de las comunidades autónomas' : cola === 'historico' ? 'Gobiernos de España desde 1977' : 'Composición del Gobierno de España';
  } else if (tipo === 'legislatura') {
    datos = await herramienta('seguimiento_del_gobierno')(ctx, {});
    title = 'Nueva legislatura y seguimiento del Gobierno';
  } else if (tipo === 'congreso') {
    datos = await herramienta('congreso_de_los_diputados')(ctx, {});
    title = 'Congreso de los Diputados: escaños y votaciones por grupo';
  } else if (tipo === 'votaciones') {
    datos = await herramienta('buscar_votaciones')(ctx, {});
    title = 'Votaciones del Pleno del Congreso';
  } else if (tipo === 'elecciones') {
    datos = await herramienta('resultados_elecciones')(ctx, cola ? { fecha: cola } : {});
    title = `Elecciones generales del ${datos.eleccion.fecha_texto}`;
  } else if (tipo === 'elecciones-autonomicas' || tipo === 'elecciones-europeas' || tipo === 'elecciones-municipales') {
    const convocatoria = tipo.slice('elecciones-'.length);
    datos = await herramienta('resultados_elecciones')(ctx, { convocatoria, ...(convocatoria !== 'autonomicas' && cola ? { fecha: cola } : {}) });
    title = convocatoria === 'autonomicas' ? 'Elecciones autonómicas: las últimas de cada comunidad' : `${convocatoria === 'europeas' ? 'Elecciones europeas' : 'Elecciones municipales'} del ${datos.eleccion.fecha_texto}`;
  } else if (tipo === 'encuestas') {
    datos = await herramienta('encuestas_electorales')(ctx, {});
    title = 'Encuestas electorales: las últimas y la media';
  } else if (tipo === 'cis') {
    datos = await herramienta('barometro_cis')(ctx, cola ? { estudio: cola } : {});
    title = `${datos.barometro.titulo} del CIS`;
  } else if (tipo === 'presupuestos') {
    datos = await herramienta('presupuestos_del_estado')(ctx, cola ? { ano: Number(cola) } : {});
    title = `Presupuestos Generales del Estado de ${datos.ano}`;
  } else if (tipo === 'noticias') {
    datos = await herramienta('titulares_de_prensa')(ctx, {});
    title = 'Titulares de prensa: la misma noticia en cada medio';
  } else if (tipo === 'contratos') {
    datos = await herramienta('contratos_y_subvenciones')(ctx, {});
    title = 'Contratos públicos y subvenciones';
  } else if (tipo === 'tramitacion') {
    datos = await herramienta('iniciativas_legislativas')(ctx, {});
    title = 'Leyes en tramitación en el Congreso';
  } else if (tipo === 'tema') {
    datos = await herramienta('datos_a_fondo')(ctx, { tema: cola });
    title = APARTADOS.find((a) => a[1] === id)?.[2] ?? cap(cola.replace(/_/g, ' '));
  } else if (tipo === 'glosario') {
    datos = await herramienta('glosario')(ctx, { termino: cola.replace(/-/g, ' ') });
    const definicion = datos.definiciones?.find((t) => t.enlace.endsWith(`#${cola}`));
    if (definicion) datos = { ...datos, enlace: definicion.enlace, fuente: { nombre: `Glosario de ${SITE_NAME}`, url: definicion.enlace } };
    title = `Glosario: ${datos.definiciones?.[0]?.termino ?? cola}`;
  } else if (tipo === 'sobre') {
    datos = await herramienta('sobre_los_datos')(ctx, {});
    title = `Cómo se hace ${SITE_NAME}`;
  } else if (tipo === 'resumen' || tipo === 'seccion') {
    datos = await herramienta('resumen_de_espana')(ctx, cola ? { seccion: cola } : {});
    title = cola ? `${datos.seccion} en España` : `${SITE_NAME}: las cifras principales de España`;
  } else if (tipo === 'indicador' || (!resto.length && tipo)) {
    datos = await consultarIndicador(ctx, { indicador: (cola || tipo).replace(/^indicador\//, ''), max_puntos: 40 });
    title = `${datos.indicador.nombre}: ${datos.ultimo_dato.texto}`;
  } else throw new Aviso(`No existe el documento «${dado}». Usa un \`id\` devuelto por \`search\`.`);
  const { enlace, fuente, como_citar: cita, ...cuerpo } = datos;
  return {
    id: dado, title, text: `${title}\n\n${aTexto(cuerpo)}${cita ? `\n\nCómo citar: ${cita}` : ''}`, url: !enlace || enlace === SITE ? `${SITE}/` : enlace,
    metadata: { sitio: SITE_NAME, ...(fuente?.nombre ? { fuente_original: fuente.nombre } : {}), ...(fuente?.url ? { fuente_url: fuente.url } : {}), ...(fuente?.codigo_serie?.length ? { codigo_serie: fuente.codigo_serie.map((c) => `${c.codigo} (${c.organismo})`).join('; ') } : {}), ...(fuente?.oficial === false ? { naturaleza: datos.tipo === 'articulo' ? 'Resumen propio de informe; fuente no oficial' : 'Estudio de consumo; fuente no oficial', licencia: datos.tipo === 'articulo' && typeof datos.licencia === 'string' ? datos.licencia : LICENCIA_CONSUMO } : { licencia: LICENSE.name }) },
  };
}

export const CONECTORES = [
  {
    nombre: 'search',
    titulo: 'Search Spain data (¿Cómo va España?)',
    descripcion: 'Busca en todo lo que ofrece ¿Cómo va España? y devuelve una lista de documentos con su título y su dirección: indicadores, municipios, provincias y comunidades, balances de mandato, leyes, Gobierno, elecciones, encuestas, CIS, Presupuestos, noticias y glosario. Es la herramienta genérica para conectores de investigación; después se lee cada documento con `fetch`. La consulta va en español. / Generic search over Spain\'s official statistics, laws, government, elections and polls (query in Spanish); read each result with `fetch`.',
    entrada: z.object({ query: z.string().trim().max(200).describe('Qué se busca, en español: «paro», «alquiler en Málaga», «balance de Rajoy», «ley de vivienda», «encuestas».') }),
    // OpenAI pide el resultado como `structuredContent` y, además, como texto: estas dos herramientas mandan las dos formas.
    salida: z.object({ results: z.array(z.object({ id: z.string(), title: z.string(), url: z.string() })) }),
    copia: true,
    hacer: search,
  },
  {
    nombre: 'fetch',
    titulo: 'Fetch a document (¿Cómo va España?)',
    descripcion: 'Devuelve el documento completo de un resultado de `search`: los datos, su fuente y la dirección de su página para citarla. Los estudios de OCU se identifican como no oficiales y conservan sus condiciones de uso. / Returns the full document for a `search` result id.',
    entrada: z.object({ id: z.string().trim().min(1).max(160).describe('El `id` de un resultado de `search`, por ejemplo «indicador:tasa-paro» o «ley:BOE-A-2023-12203». También vale la dirección de una página de la web.') }),
    salida: z.object({ id: z.string(), title: z.string(), text: z.string(), url: z.string(), metadata: z.record(z.string(), z.string()).optional() }),
    copia: true,
    hacer: fetchDoc,
  },
];
