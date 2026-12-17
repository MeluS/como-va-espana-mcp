// Informes de los organismos (Banco de España, BCE, AIReF, CNMC, FMI, OCDE, Comisión Europea, Funcas): las fechas
// anunciadas (ingest/informes/calendario.py) y los que la web ha visto salir (ingest/informes/borrador.py).
import { readData, listData, loadCatalog, loadSeries } from './data';
import { periodOf, periodLabel, fmtValue, computeDelta, tNum, cap } from './format';
import { ocuPublicData, type OcuPublicEdition } from './ocu';
import { tipoDato } from './serie-origen';
import { informeEnTodas } from './articulos-lengua';

export type Organismo = { clave: string; nombre: string; nombre_largo?: string; web: string; calendario?: string; vigilancia: string[]; sin_vigilancia?: string };
export type InformePrevisto = {
  uid: string; organismo: string; organismo_nombre: string; nombre: string;
  /** AAAA-MM-DD, o AAAA-MM si solo se sabe el mes (`aproximada`). */
  fecha: string; fecha_texto: string; hora?: string; inicio?: string; aproximada?: boolean; url: string; ids: string[];
};
export type InformeVisto = {
  id: string; organismo: string; organismo_nombre: string; titulo: string; url: string; detectado: string;
  /** borrador: hay post preparado; sin_post: no trataba de España o no traía cifras; sin_leer: no se pudo leer. */
  estado: 'borrador' | 'sin_post' | 'sin_leer'; indicadores?: string[]; motivo?: string;
  /** Página del artículo (/informes/<slug>/) y su titular, cuando lo hay. */
  articulo?: string; titular?: string;
};
export type DatoArticulo = {
  id: string; nombre: string; etiqueta: string; valor: string; periodo: string; periodo_texto: string; periodo_corto: string;
  fuente: string; fuente_larga: string; unidad: string; hace_un_ano?: HaceUnAno | string | null; record?: string | null; contexto?: string | null;
};
/** Visualización propia de cifras seleccionadas y verificadas en publicaciones públicas. */
export type GraficaInforme = {
  id: string; titulo: string; descripcion: string; tipo: 'barras'; unidad: '%';
  periodo_texto: string; fuente: string; fuente_url: string; nota?: string;
  puntos: { periodo: string; valor: number; fuente_url: string; localizador: string }[];
};
export type ComparacionInforme = {
  id: string; titulo: string; descripcion: string; unidad: '%'; nota: string;
  serie_informe: { nombre: string; fuente: string; oficial: false };
  indicadores: { id: string; nombre: string; fuente: string; fuente_url: string; enlace: string }[];
  filas: { periodo: string; periodo_oficial: string; valor_informe: number; fuente_informe_url: string;
    valores: { id: string; valor: number | null; estado: string }[] }[];
};
/** Series del catálogo relacionadas con el informe, separadas de sus cifras y previsiones. */
export type ContextoIndicadorInforme = {
  id: string; nombre: string; unidad: string; decimales: number; frecuencia: string; moment?: string;
  fuente: string; fuente_url: string; enlace: string; relacion?: string; nota: string;
  ultimo: { periodo: string; periodo_texto: string; valor: number; estado: string };
  puntos: { periodo: string; valor: number; estado: string }[];
};
/** Artículo de un informe (ingest/informes/borrador.py): lo escribe una IA y cada cifra se comprueba contra el informe. */
export type Articulo = {
  slug: string; id: string; organismo: string; organismo_nombre: string; organismo_con_articulo: string; titulo_informe: string;
  url: string; fuentes: string[]; publicado: string; titulo: string; entradilla: string; claves: string[];
  secciones: { titulo: string; parrafos: string[] }[]; que_viene: string; citas: string[]; datos: DatoArticulo[]; ia: boolean;
  tipo?: 'articulo' | 'ficha_estudio';
  estudio_consumo?: OcuPublicEdition & { enlace: string };
  revision_editorial?: { estado: 'verificado'; acceso: 'publico'; revisado_el: string; fuente_url: string };
  estudio_ocu?: { id: string; edicion: string };
  periodo_informe?: string; periodo_informe_texto?: string; publicado_fuente?: string;
  graficas_editoriales?: GraficaInforme[];
  /** Configuración interna; los valores se resuelven desde las series vigiladas en cada build. */
  cruce_indicadores?: { grafica_id: string; mes: string; ids: string[]; titulo: string; descripcion: string; nota: string; nombre_informe: string };
  comparaciones_editoriales?: ComparacionInforme[];
  /** Selección editorial interna: sólo IDs que también hayan pasado la revisión de `datos`. */
  contexto_indicadores?: { ids: string[]; relaciones?: { id: string; texto: string }[] };
  contexto_indicadores_oficiales?: ContextoIndicadorInforme[];
};

export function loadInformes() {
  const cal = readData<{ updated_at: string; organismos: Organismo[]; informes: InformePrevisto[] }>('informes/calendario.json');
  const vistos = readData<{ informes: InformeVisto[] }>('informes/recientes.json')?.informes ?? [];
  const organismos = [...(cal?.organismos ?? [])];
  if (ocuPublicData('web').estudios.length && !organismos.some((o) => o.clave === 'ocu')) organismos.push({
    clave: 'ocu', nombre: 'OCU', nombre_largo: 'Organización de Consumidores y Usuarios', web: 'https://www.ocu.org',
    vigilancia: ['https://www.ocu.org/organizacion/prensa/publicaciones'],
  });
  return { updated_at: cal?.updated_at ?? null, organismos, previstos: cal?.informes ?? [], vistos };
}

const palabras = (x: string) => new Set(x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9/]+/).filter((w) => w.length > 3));

/**
 * El informe anunciado que ya ha salido: la web lo ha visto (mismo organismo, ese día o después y con casi el mismo
 * nombre). Así no sigue en «próximos» la tarde del día en que se publicó.
 */
export function yaVisto(i: InformePrevisto, vistos: InformeVisto[]) {
  if (i.aproximada) return undefined;
  const p = [...palabras(i.nombre)];
  return vistos.find((v) => v.organismo === i.organismo && v.detectado.slice(0, 10) >= i.fecha && p.length > 0
    && p.filter((w) => palabras(v.titulo).has(w)).length * 2 >= p.length);
}

/** Los que tocan desde hoy (los de solo mes, desde ese mes), sin los que ya han salido. */
export function proximosInformes(hoy: string, dias = 200) {
  const hasta = new Date(Date.parse(`${hoy}T12:00:00Z`) + dias * 86_400_000).toISOString().slice(0, 10);
  const { previstos, vistos } = loadInformes();
  return previstos.filter((i) => i.fecha >= hoy.slice(0, i.fecha.length) && i.fecha <= hasta.slice(0, i.fecha.length) && !yaVisto(i, vistos));
}

/** Para el servidor MCP y el reloj de la web (worker/informes.js). */
export function mcpInformes(canal: 'web' | 'mcp' = 'mcp') {
  const { updated_at, organismos, previstos, vistos } = loadInformes();
  return {
    updated_at, organismos,
    // `visto`: ya ha salido (yaVisto), y el MCP no lo da como próximo.
    informes: previstos.map((i) => { const v = yaVisto(i, vistos); return v ? { ...i, visto: v.detectado, visto_articulo: v.articulo } : i; }),
    vistos: vistos.filter((v) => v.estado === 'borrador').slice(0, 40),
    // `traducido`: el artículo está en inglés, catalán, gallego y euskera (el MCP da su enlace en `en_ingles`/`otras_lenguas`).
    articulos: loadArticulos(canal).map((a) => (informeEnTodas(a.slug) ? { ...a, traducido: true } : a)),
  };
}

/**
 * Línea roja (CLAUDE.md): «Lo que dicen los datos oficiales» se guardó al escribir el artículo. Si la fuente ha
 * publicado después un periodo más reciente, se enseña ese, con su cambio en un año, y no el que había ese día.
 */
function alDia(d: DatoArticulo): DatoArticulo {
  const ind = loadCatalog().find((i) => i.id === d.id);
  const pts = ind ? loadSeries(ind.id).points : [];
  const last = pts[pts.length - 1];
  if (!ind || !last || !d.periodo || tNum(last.t) < tNum(d.periodo)) return d;
  const delta = computeDelta(pts, ind);
  return {
    ...d, valor: fmtValue(last.v, ind.unit, ind.decimals ?? 1, false), periodo: last.t, periodo_texto: periodOf(ind, last.t),
    periodo_corto: periodLabel(last.t, true), hace_un_ano: null, record: null, contexto: delta?.text ? cap(delta.text.replace(/^[▲▼]\s*/, '')) : null,
  };
}

/** Años que enseña la gráfica de contexto de un informe cuando la serie es diaria o semanal. */
const ANOS_CONTEXTO = 5;
const NOTA_RESUMEN = {
  '': '',
  mensual: ` La gráfica abarca los últimos ${ANOS_CONTEXTO} años con el último dato de cada mes; la ficha del indicador tiene todos.`,
  escalones: ` La gráfica abarca los últimos ${ANOS_CONTEXTO} años con el día anterior y el día de cada cambio; la ficha del indicador tiene todos.`,
} as const;
/**
 * Periodo de la gráfica de contexto. Con 60 puntos, una serie mensual enseña cinco años, pero una diaria solo dos
 * meses (el tipo del BCE salía como una raya plana). En diarias y semanales se toman los últimos cinco años con el
 * último dato real de cada mes; si la serie va a escalones (tipos oficiales), el día antes y el día de cada cambio,
 * para que el salto se vea donde ocurrió. Nunca se inventa ni se promedia un valor.
 */
export function ventanaContexto<P extends { periodo: string; valor: number }>(puntos: P[]): { puntos: P[]; resumen: keyof typeof NOTA_RESUMEN } {
  const ultimo = puntos[puntos.length - 1];
  if (!ultimo || ultimo.periodo.length !== 10) return { puntos: puntos.slice(-60), resumen: '' };
  const desde = `${Number(ultimo.periodo.slice(0, 4)) - ANOS_CONTEXTO}${ultimo.periodo.slice(4)}`;
  const tramo = puntos.filter((p) => p.periodo.length === 10 && p.periodo > desde);
  if (tramo.length <= 60) return { puntos: tramo, resumen: '' };
  const escalones = tramo.filter((p, k) => k > 0 && p.valor !== tramo[k - 1].valor).length <= 40;
  const elegidos = tramo.filter((p, k) => {
    const sig = tramo[k + 1];
    if (k === 0 || !sig) return true;
    // A escalones, el eje es temporal: basta con los extremos de cada tramo (y la respuesta del MCP pesa menos).
    if (escalones) return p.valor !== tramo[k - 1].valor || p.valor !== sig.valor;
    return sig.periodo.slice(0, 7) !== p.periodo.slice(0, 7);
  });
  return { puntos: elegidos, resumen: escalones ? 'escalones' : 'mensual' };
}

/** Contexto actualizado en cada compilación: sin interpolar, mezclar escalas ni convertir previsiones en observaciones. */
export function contextoOficialInforme(a: Articulo): ContextoIndicadorInforme[] {
  if (a.tipo === 'ficha_estudio') return [];
  const aprobados = new Set((a.datos ?? []).map((d) => d.id));
  const seleccion = Array.isArray(a.contexto_indicadores?.ids) ? a.contexto_indicadores.ids : [...aprobados];
  const catalogo = loadCatalog();
  const periodoValido = (t: unknown): t is string => {
    if (typeof t !== 'string' || !/^\d{4}(?:-(?:Q[1-4]|S[12]|(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?))?$/.test(t)) return false;
    return t.length !== 10 || new Date(`${t}T00:00:00Z`).toISOString().slice(0, 10) === t;
  };
  return [...new Set(seleccion)].filter((id) => aprobados.has(id)).flatMap((id) => {
    const i = catalogo.find((item) => item.id === id);
    if (!i?.source_url || i.sin_difusion) return [];
    try { if (!['https:', 'http:'].includes(new URL(i.source_url).protocol)) return []; } catch { return []; }
    const serie = loadSeries(id);
    const puntos = serie.points.filter((p) => periodoValido(p.t) && Number.isFinite(p.v))
      .map((p) => ({ periodo: p.t, valor: p.v, estado: serie.estado?.[p.t] ?? p.s ?? tipoDato(i, serie, p.t) ?? 'sin indicar' }))
      .filter((p) => p.estado !== 'previsión').sort((a, b) => tNum(a.periodo) - tNum(b.periodo));
    // Un periodo duplicado no se resuelve eligiendo arbitrariamente una de sus cifras.
    if (puntos.length < 2 || new Set(puntos.map((p) => p.periodo)).size !== puntos.length) return [];
    const { puntos: visibles, resumen } = ventanaContexto(puntos);
    const ultimo = visibles[visibles.length - 1];
    const relaciones = a.contexto_indicadores?.relaciones;
    const relacion = Array.isArray(relaciones) ? relaciones.find((r) => r?.id === id && typeof r.texto === 'string')?.texto.trim() : '';
    return [{
      id, nombre: i.name, unidad: i.unit, decimales: i.decimals ?? 1, frecuencia: i.frequency ?? '',
      ...(i.moment ? { moment: i.moment } : {}), fuente: i.source, fuente_url: i.source_url,
      enlace: `/indicador/${id}/`, ...(relacion ? { relacion } : {}),
      nota: `Serie de contexto actualizada con la fuente. Puede incluir datos posteriores a la publicación del informe. Sus magnitudes y periodos deben leerse por separado de las cifras y previsiones del informe.${NOTA_RESUMEN[resumen]}`,
      ultimo: { ...ultimo, periodo_texto: periodOf(i, ultimo.periodo) }, puntos: visibles,
    }];
  });
}

/** Fichas por edición, hechas con el mismo selector y los mismos permisos que la página del estudio. */
export function articulosOcu(canal: 'web' | 'mcp' = 'web'): Articulo[] {
  return ocuPublicData(canal).estudios.flatMap((s) => s.ediciones_detalle
    .filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.publicado_el ?? ''))
    .map((e): Articulo => ({
      slug: `ocu-${e.id}`, id: `estudio:ocu:${e.id}`, organismo: 'ocu', organismo_nombre: 'OCU', organismo_con_articulo: 'la OCU',
      titulo_informe: e.titulo, url: e.url, fuentes: [e.url], publicado: e.publicado_el!, titulo: e.titulo,
      entradilla: s.resumen, claves: [], tipo: 'ficha_estudio', ia: false,
      secciones: [
        { titulo: 'Qué estudia', parrafos: [s.resumen] },
        { titulo: 'Método y alcance', parrafos: [e.metodologia.descripcion, ...e.metodologia.limitaciones].filter(Boolean) },
      ],
      que_viene: '', citas: [], datos: [], estudio_consumo: { ...e, enlace: `/fuentes/ocu/estudios/${s.id}/` },
    })));
}

const articulosCache = new Map<string, Articulo[]>();
/** Conserva sólo la serie editorial revisada, con atribución por punto; nunca tablas internas. */
function graficasEditorialesOcu(a: Articulo): GraficaInforme[] {
  const fuentePublica = (url: unknown): url is string => {
    if (typeof url !== 'string' || !a.fuentes?.includes(url)) return false;
    try { const u = new URL(url); return u.protocol === 'https:' && ['ocu.org', 'www.ocu.org'].includes(u.hostname); }
    catch { return false; }
  };
  const texto = (s: unknown): s is string => typeof s === 'string' && s.trim().length > 0;
  return (Array.isArray(a.graficas_editoriales) ? a.graficas_editoriales : []).flatMap((g) => {
    if (!g || g.tipo !== 'barras' || g.unidad !== '%' || ![g.id, g.titulo, g.descripcion, g.periodo_texto, g.fuente].every(texto)
      || !fuentePublica(g.fuente_url) || !Array.isArray(g.puntos) || g.puntos.length < 2 || g.puntos.length > 12) return [];
    if (!g.puntos.every((p, i) => p && typeof p.periodo === 'string' && /^\d{4}$/.test(p.periodo) && Number.isFinite(p.valor)
      && fuentePublica(p.fuente_url) && texto(p.localizador) && (!i || p.periodo > g.puntos[i - 1].periodo))) return [];
    return [{
      id: g.id, titulo: g.titulo, descripcion: g.descripcion, tipo: 'barras' as const, unidad: '%' as const,
      periodo_texto: g.periodo_texto, fuente: g.fuente, fuente_url: g.fuente_url,
      ...(texto(g.nota) ? { nota: g.nota } : {}),
      puntos: g.puntos.map((p) => ({ periodo: p.periodo, valor: p.valor, fuente_url: p.fuente_url, localizador: p.localizador })),
    }];
  });
}
/** Cruce por mes exacto: un dato ausente se conserva como null, nunca se sustituye por otro mes. */
function comparacionesEditoriales(a: Articulo, graficas: GraficaInforme[]): ComparacionInforme[] {
  const c = a.cruce_indicadores;
  const grafica = graficas.find((g) => g.id === c?.grafica_id);
  if (!c || !grafica || !/^(0[1-9]|1[0-2])$/.test(c.mes) || !Array.isArray(c.ids)
    || !c.ids.length || c.ids.length > 3 || new Set(c.ids).size !== c.ids.length
    || ![c.titulo, c.descripcion, c.nota, c.nombre_informe].every((v) => typeof v === 'string' && v.trim())) return [];
  const catalogo = loadCatalog();
  const indicadores = c.ids.map((id) => catalogo.find((i) => i.id === id));
  if (indicadores.some((i) => !i || !i.source_url || i.unit !== '%' || i.frequency !== 'mensual')) return [];
  const series = c.ids.map((id) => loadSeries(id));
  return [{
    id: `${grafica.id}-indicadores`, titulo: c.titulo, descripcion: c.descripcion, unidad: '%', nota: c.nota,
    serie_informe: { nombre: c.nombre_informe, fuente: grafica.fuente, oficial: false },
    indicadores: indicadores.map((i) => ({ id: i!.id, nombre: i!.name, fuente: i!.source,
      fuente_url: i!.source_url!, enlace: `/indicador/${i!.id}/` })),
    filas: grafica.puntos.map((p) => {
      const periodo = `${p.periodo}-${c.mes}`;
      return { periodo: p.periodo, periodo_oficial: periodo, valor_informe: p.valor, fuente_informe_url: p.fuente_url,
        valores: series.map((s, j) => {
          const punto = s.points.find((v) => v.t === periodo && Number.isFinite(v.v));
          return { id: c.ids[j], valor: punto?.v ?? null,
            estado: punto ? s.estado?.[periodo] ?? 'definitivo' : 'sin dato para este mes' };
        }) };
    }),
  }];
}
/** Un resumen propio de una publicación pública no concede derechos sobre las tablas del estudio. */
function articuloEditorialOcu(a: Articulo): Articulo | null {
  const r = a.revision_editorial;
  if (a.tipo !== 'articulo' || r?.estado !== 'verificado' || r.acceso !== 'publico' || r.fuente_url !== a.url) return null;
  try {
    const source = new URL(a.url);
    if (source.protocol !== 'https:' || !['ocu.org', 'www.ocu.org'].includes(source.hostname)) return null;
  } catch { return null; }
  // Lista explícita: las tablas y pruebas internas no se incluyen en informes.json.
  const ids = new Set(loadCatalog().map((i) => i.id));
  const graficas = graficasEditorialesOcu(a);
  return {
    slug: a.slug, id: a.id, organismo: 'ocu', organismo_nombre: 'OCU', organismo_con_articulo: 'la OCU',
    titulo_informe: a.titulo_informe, url: a.url, fuentes: a.fuentes, publicado: a.publicado,
    titulo: a.titulo, entradilla: a.entradilla, claves: a.claves, secciones: a.secciones,
    que_viene: a.que_viene, citas: [], datos: (a.datos ?? []).filter((d) => ids.has(d.id)), ia: a.ia, tipo: 'articulo',
    revision_editorial: { estado: r.estado, acceso: r.acceso, revisado_el: r.revisado_el, fuente_url: r.fuente_url },
    ...(a.estudio_ocu ? { estudio_ocu: { id: a.estudio_ocu.id, edicion: a.estudio_ocu.edicion } } : {}),
    ...(a.periodo_informe ? { periodo_informe: a.periodo_informe, periodo_informe_texto: a.periodo_informe_texto } : {}),
    ...(a.publicado_fuente ? { publicado_fuente: a.publicado_fuente } : {}),
    ...(a.graficas_editoriales ? { graficas_editoriales: graficas } : {}),
    ...(a.cruce_indicadores ? { comparaciones_editoriales: comparacionesEditoriales(a, graficas) } : {}),
  };
}
/** Todos los artículos, el más reciente primero. */
export function loadArticulos(canal: 'web' | 'mcp' = 'web'): Articulo[] {
  if (articulosCache.has(canal)) return articulosCache.get(canal)!;
  const guardados = listData('informes/articulos')
    .map((s) => readData<Articulo>(`informes/articulos/${s}.json`))
    .map((a) => {
      if (!a) return null;
      const publico = a.organismo === 'ocu' ? articuloEditorialOcu(a) : a;
      if (!publico) return null;
      // Configuración y evidencias de selección se quedan dentro del repositorio.
      const { contexto_indicadores, revision_indicadores, contexto_indicadores_oficiales, ...contenido } = publico as Articulo & { revision_indicadores?: unknown };
      const contexto = contextoOficialInforme({ ...contenido, contexto_indicadores: a.contexto_indicadores });
      return { ...contenido, ...(contexto.length ? { contexto_indicadores_oficiales: contexto } : {}) };
    })
    .filter((a): a is Articulo => !!a)
    .map((a) => ({ ...a, datos: (a.datos ?? []).map(alDia) }));
  const cubiertas = new Set(guardados.filter((a) => a.organismo === 'ocu').map((a) => a.estudio_ocu?.edicion).filter(Boolean));
  const articulos = guardados
    .concat(articulosOcu(canal).filter((a) => !cubiertas.has(a.estudio_consumo?.id)))
    .sort((a, b) => b.publicado.localeCompare(a.publicado));
  articulosCache.set(canal, articulos);
  return articulos;
}

/** «del Banco de España», «de la OCDE», «de Funcas», a partir de «El Banco de España», «La OCDE», «Funcas». */
export function deOrganismo(a: { organismo_con_articulo: string }) {
  const t = a.organismo_con_articulo.replace(/^(El|La|Los|Las) /, (m) => m.toLowerCase());
  return `de ${t}`.replace(/^de el /, 'del ');
}

export type HaceUnAno = { periodo?: string; valor?: string; cambio_hasta_el_ultimo?: string };

/** Frase corta bajo la cifra: el récord o la comparación con hace un año. Nunca un objeto. */
export function contextoDato(d: DatoArticulo): string | null {
  if (typeof d.contexto === 'string' && d.contexto) return d.contexto;
  if (typeof d.record === 'string' && d.record) return d.record.charAt(0).toUpperCase() + d.record.slice(1);
  const h = d.hace_un_ano;
  if (typeof h === 'string') return h || null;
  if (h && h.valor) return `${h.cambio_hasta_el_ultimo ? h.cambio_hasta_el_ultimo.charAt(0).toUpperCase() + h.cambio_hasta_el_ultimo.slice(1) + ' que hace un año' : 'Hace un año'} (${h.periodo}: ${h.valor})`;
  return null;
}

