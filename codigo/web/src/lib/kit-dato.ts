// Kit «Para tu pieza» de un dato nuevo (plan de prensa, alcance B, 2026-12-10): lo que una redacción necesita el día que
// sale un dato. Lo pintan components/KitDato.astro (en /prensa/ y en cada artículo de /noticias-de-datos/) y lo da el MCP
// en `ultimos_datos` (`para_tu_pieza`, vía /mcp-datos/calendario.json), para que la cifra y la cita sean las mismas.
// Todo sale del artículo (lo que se publicó ese día) y de la serie: la cita usa la observación del periodo del artículo.
import type { ArticuloDato } from './articulos-datos';
import { masReciente } from './articulos-datos';
import { loadCatalog, loadSeries } from './data';
import { citeText, embedCode, SITE } from './reuse';
import { fechaPeninsular, horaPeninsular } from './calendario';
import { fmtValue, periodOf, fmtDate } from './format';

export type KitDato = {
  cifra: string;
  periodo: string;
  periodo_texto: string;
  estado: string | null;
  cambios: { frente_a: string; texto: string; valor_entonces: string }[];
  record: string | null;
  comunidades: { periodo_texto: string; cuantas: number; mas_alta: { nombre: string; valor: string }; mas_baja: { nombre: string; valor: string } } | null;
  cita: string;
  insertar: string;
  descargas: { imagen: string; csv: string; comunidades_csv: string | null };
  articulo: string;
  ficha: string;
  publicado_dia: string;
  publicado_hora: string;
  siguiente: string | null;
  mas_reciente: { texto: string; enlace: string } | null;
  aviso: string | null;
};

// Confusiones que más se repiten al contar estos datos (guía de errores frecuentes del plan de prensa).
const AVISOS: Record<string, string> = {
  'paro-registrado': 'No es la tasa de paro de la EPA (INE), que es una encuesta: no se comparan ni se restan.',
  'tasa-paro': 'No es el paro registrado del SEPE, que cuenta a quien se apunta en las oficinas de empleo.',
  'ipc-general': 'Es una variación en un año: lo que cambia de un mes a otro se dice en puntos, no en %.',
};

export function kitDato(a: ArticuloDato): KitDato {
  const ind = loadCatalog().find((i) => i.id === a.indicador)!;
  const serie = loadSeries(a.indicador);
  const punto = serie.points.find((p) => p.t === a.periodo) ?? { t: a.periodo, v: a.cifras.ultimo.v };
  const estado = serie.estado?.[a.periodo] ?? null;
  const exacto = (v: number) => fmtValue(v, a.unidad, a.decimales, false);
  const c = a.cifras;
  const cambios = [c.anterior, c.hace_un_ano].filter((x): x is NonNullable<typeof x> => !!x?.cambio_hasta_el_dato)
    .map((x) => ({ frente_a: `Frente a ${periodOf(ind, x.t)}`, texto: x.cambio_hasta_el_dato!, valor_entonces: exacto(x.v) }));
  const t = a.territorios;
  let comunidades: KitDato['comunidades'] = null;
  if (t && t.filas.length > 1) {
    const orden = [...t.filas].sort((x, y) => y.v - x.v);
    const alta = orden[0], baja = orden.at(-1)!;
    comunidades = { periodo_texto: t.periodo_texto, cuantas: t.cuantas, mas_alta: { nombre: alta.nombre, valor: exacto(alta.v) }, mas_baja: { nombre: baja.nombre, valor: exacto(baja.v) } };
  }
  const nuevo = masReciente(a);
  const fichaUrl = `${SITE}/indicador/${a.indicador}/`;
  const p = a.proximo;
  return {
    cifra: exacto(c.ultimo.v),
    periodo: a.periodo,
    periodo_texto: periodOf(ind, a.periodo),
    estado: estado && !['definitivo', 'sin indicar'].includes(estado) ? `Dato ${estado}` : null,
    cambios,
    record: a.record,
    comunidades,
    cita: citeText(ind, { ...punto, status: estado }),
    insertar: embedCode(ind),
    descargas: { imagen: `${SITE}/grafica/${a.indicador}.png`, csv: `${SITE}/datos/${a.indicador}.csv`, comunidades_csv: ind.has_ccaa ? `${SITE}/datos/${a.indicador}.ccaa.csv` : null },
    articulo: `${SITE}/noticias-de-datos/${a.slug}/`,
    ficha: fichaUrl,
    publicado_dia: fechaPeninsular(new Date(a.publicado)),
    publicado_hora: horaPeninsular(a.publicado),
    siguiente: p ? `Siguiente dato${p.periodo_texto ? ` (${p.periodo_texto})` : ''}: ${fmtDate(p.fecha)}${p.hora ? `, a las ${p.hora}` : ''}` : null,
    mas_reciente: nuevo ? { texto: `${exacto(nuevo.v)} (${periodOf(ind, nuevo.t)})`, enlace: nuevo.slug ? `${SITE}/noticias-de-datos/${nuevo.slug}/` : fichaUrl } : null,
    aviso: AVISOS[a.indicador] ?? null,
  };
}

/** El último dato grande que sigue al día: el artículo más reciente cuya serie no tiene aún un periodo posterior. */
export function ultimoKit<T extends ArticuloDato>(lista: T[]): T | null {
  return lista.find((a) => !masReciente(a)) ?? lista[0] ?? null;
}

/** El kit tal como lo da el MCP (`para_tu_pieza` en `ultimos_datos`): los mismos textos que la caja de la web. */
export function kitMcp(a: ArticuloDato) {
  const k = kitDato(a);
  return {
    cifra: k.cifra, periodo: k.periodo_texto, ...(k.estado ? { estado: k.estado } : {}),
    cambios: k.cambios.map((c) => `${c.frente_a}: ${c.texto} (${c.valor_entonces})`),
    ...(k.record ? { record: k.record } : {}),
    ...(k.comunidades ? { comunidades: { periodo: k.comunidades.periodo_texto, mas_alta: `${k.comunidades.mas_alta.nombre}, ${k.comunidades.mas_alta.valor}`, mas_baja: `${k.comunidades.mas_baja.nombre}, ${k.comunidades.mas_baja.valor}` } } : {}),
    cita: k.cita, codigo_para_insertar: k.insertar,
    imagen: k.descargas.imagen, csv: k.descargas.csv, ...(k.descargas.comunidades_csv ? { csv_comunidades: k.descargas.comunidades_csv } : {}),
    ...(k.siguiente ? { siguiente: k.siguiente } : {}), ...(k.aviso ? { ojo: k.aviso } : {}),
    ...(k.mas_reciente ? { hay_un_dato_mas_reciente: k.mas_reciente.texto } : {}),
  };
}
