// Las cifras de las soluciones de /docentes/, calculadas al compilar con las mismas series que las fichas. Las usan la
// página (con la etiqueta de periodo de la web) y el MCP (`/mcp-datos/docentes.json`), así que las dos dan lo mismo.
// Reglas: cada cifra lleva su periodo y su fuente; solo se compara el mismo periodo (España y la UE, el salario y la
// inflación, la renta y el paro); los decimales son los de la fuente; si falta un dato, la línea no sale (nunca un cero).
import { loadCatalog, loadSeries, loadEu, loadRegions, readData, type Indicator } from './data';
import { ranking } from './compare';
import { fmtNumber, yearAgo, periodOf, datoAntiguo, type Point } from './format';
import { CCAA, CCAA_PROV } from './ccaa-prov';
import { ACTIVIDADES, RUBRICA, type Actividad } from './docentes';
import { sueldoNeto } from './nomina';
import type { Parametros } from './parametros';

/** Una línea de la solución: «antes» + cifra en negrita + periodo + «después». `id` es el indicador del periodo. */
export type Linea = { antes: string; cifra?: string; t?: string; id?: string; despues?: string; fuente?: string };

const catalogo = () => new Map(loadCatalog().map((i) => [i.id, i]));
let cat: Map<string, Indicator> | null = null;
export const ind = (id: string) => {
  cat ??= catalogo();
  const i = cat.get(id);
  if (!i) throw new Error(`/docentes/: falta el indicador ${id} en el catálogo`);
  return i;
};
const serie = (id: string) => loadSeries(id).points;
const ultimo = (id: string) => serie(id).at(-1)!;
const n = (id: string, v: number) => fmtNumber(v, ind(id).decimals ?? 1);
/** Decimales con los que publica la fuente una serie: los que traen sus últimos valores, sin pasar de los de la ficha. */
const decimalesDe = (pts: Point[], tope: number) => Math.min(tope, Math.max(0, ...pts.slice(-8).map((p) => (String(p.v).split('.')[1] ?? '').length)));
const nEu = (id: string, v: number) => fmtNumber(v, decimalesDe(loadEu(id), ind(id).decimals ?? 1));
const f1 = (v: number) => fmtNumber(v, 1);
const f0 = (v: number) => fmtNumber(v, 0);
/** «En 2025» o «En el segundo trimestre de 2026». */
const enPeriodo = (id: string, t: string) => { const p = periodOf(ind(id), t); return /^\d/.test(p) ? `En ${p}` : `En el ${p}`; };
/** España y la UE en el último periodo que tienen las dos. */
function conUe(id: string) {
  const pts = serie(id), eu = loadEu(id);
  const t = eu.filter((e) => pts.some((p) => p.t === e.t)).at(-1)?.t;
  return t ? { t, es: pts.find((p) => p.t === t)!.v, eu: eu.find((e) => e.t === t)!.v } : null;
}
/** El dato de un periodo y su variación en un año (mismo mes o trimestre del año anterior). */
function enT(id: string, t: string) {
  const pts = serie(id);
  const p = pts.find((x) => x.t === t);
  if (!p) return null;
  const prev = yearAgo(pts.filter((x) => x.t <= t), id);
  return { p, prev, pct: prev && prev.v ? ((p.v - prev.v) / Math.abs(prev.v)) * 100 : null };
}
const sube = (v: number) => (v >= 0 ? 'sube' : 'baja');
const gana = (v: number) => (v >= 0 ? 'gana' : 'pierde');
const media = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const mediana = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const desv = (xs: number[]) => { const m = media(xs); return Math.sqrt(media(xs.map((x) => (x - m) ** 2))); };
const fuente = (id: string) => ind(id).source;
const linea = (id: string, antes: string, v: number, despues = '', t = ultimo(id).t, cifra = `${n(id, v)}${unidad(id)}`): Linea => ({ antes, cifra, t, id, despues, fuente: fuente(id) });
function unidad(id: string) {
  const u = ind(id).unit;
  if (u === '%') return ' %';
  if (u === '% del PIB') return ' % del PIB';
  if (u === '€/mes') return ' € al mes';
  if (u === '€') return ' €';
  if (u === 'años') return ' años';
  return u && u !== 'personas' && u !== 'índice' ? ` ${u}` : '';
}

// --- Cada actividad -----------------------------------------------------------------------------------------------
const CALCULOS: Record<string, () => Linea[]> = {
  precios() {
    const ipc = serie('ipc-general'), smi = serie('salario-minimo'), pen = serie('pension-media');
    // Todo en el mismo mes, el último que tienen las tres series.
    const t = [ipc.at(-1)!.t, smi.at(-1)!.t, pen.at(-1)!.t].sort()[0];
    const ipcMes = ipc.find((p) => p.t === t)!;
    const real = (pct: number | null) => (pct == null ? null : ((1 + pct / 100) / (1 + ipcMes.v / 100) - 1) * 100);
    const out: Linea[] = [linea('ipc-general', 'Inflación: ', ipcMes.v, ', según el INE.', t)];
    if (t !== ipc.at(-1)!.t) out.push({ antes: `Es el último mes con dato de las tres series. La inflación de ${periodOf(ind('ipc-general'), ipc.at(-1)!.t)} ya está publicada: ${n('ipc-general', ipc.at(-1)!.v)} %.` });
    const s = enT('salario-minimo', t), p = enT('pension-media', t);
    if (s?.pct != null) { const r = real(s.pct)!; out.push({ antes: 'Salario mínimo: ', cifra: `${f0(s.p.v)} € al mes en 14 pagas`, t, id: 'salario-minimo', despues: `, ${sube(s.pct)} un ${f1(Math.abs(s.pct))} % en un año. En términos reales, ${gana(r)} un ${f1(Math.abs(r))} % de poder de compra.`, fuente: fuente('salario-minimo') }); }
    if (p?.pct != null) out.push({ antes: 'Pensión media: ', cifra: `${f0(p.p.v)} € al mes`, t, id: 'pension-media', despues: `, ${sube(p.pct)} un ${f1(Math.abs(p.pct))} % en un año, según la Seguridad Social. Es la media de todas las pensiones: sube también porque las nuevas son más altas que las que se dan de baja, así que no es lo que gana cada pensionista.`, fuente: fuente('pension-media') });
    // La revalorización que fija la norma, solo si entró en vigor en los doce meses que mide la inflación de ese mes.
    const reval = readData<Parametros>('parametros/parametros.json')?.parametros.find((x) => x.id === 'revalorizacion-pensiones');
    const haceUnAno = `${Number(t.slice(0, 4)) - 1}${t.slice(4)}`;
    if (reval && reval.desde.slice(0, 7) > haceUnAno && reval.desde.slice(0, 7) <= t) {
      const r = real(reval.valor)!;
      out.push({ antes: `Lo que subió cada pensión contributiva: un ${fmtNumber(reval.valor, 1)} % desde el ${Number(reval.desde.slice(8, 10))} de enero de ${reval.desde.slice(0, 4)} (${reval.norma}). Frente a la inflación de ${periodOf(ind('ipc-general'), t)}, ${gana(r)} un ${f1(Math.abs(r))} % de poder de compra.`, fuente: 'BOE' });
    }
    out.push({ antes: 'La comparación es orientativa: la inflación de un mes no es la media del año, y la cuantía puede haber cambiado en otro mes.' });
    return out;
  },
  paro() {
    const pts = serie('tasa-paro'), ue = conUe('tasa-paro');
    const max = pts.reduce((a, b) => (b.v > a.v ? b : a)), min = pts.reduce((a, b) => (b.v < a.v ? b : a));
    const out: Linea[] = [linea('tasa-paro', 'Tasa de paro en España: ', pts.at(-1)!.v, ', según la EPA del INE.')];
    if (ue) out.push({ antes: `España y la UE en el mismo trimestre (${periodOf(ind('tasa-paro'), ue.t)}, el último con dato de Eurostat): España ${n('tasa-paro', ue.es)} %, UE ${nEu('tasa-paro', ue.eu)} %.`, fuente: 'INE y Eurostat' });
    out.push(linea('tasa-paro-juvenil', 'Paro de los menores de 25: ', ultimo('tasa-paro-juvenil').v, '.'));
    out.push({ antes: `Máximo de la serie: ${n('tasa-paro', max.v)} % (${periodOf(ind('tasa-paro'), max.t)}); mínimo: ${n('tasa-paro', min.v)} % (${periodOf(ind('tasa-paro'), min.t)}).` });
    const prov = ranking('tasa-paro', 'prov');
    if (prov?.rows.length) {
      const rows = [...prov.rows].sort((a, b) => b.v - a.v);
      out.push({ antes: 'Provincias y ciudades autónomas', t: prov.t, id: 'tasa-paro', despues: `: la tasa más alta, ${rows[0].name} (${n('tasa-paro', rows[0].v)} %); la más baja, ${rows.at(-1)!.name} (${n('tasa-paro', rows.at(-1)!.v)} %). Son ${rows.length} en total.`, fuente: fuente('tasa-paro') });
    }
    return out;
  },
  estado() {
    const deuda = ultimo('deuda-pib'), def = ultimo('deficit-pib'), ing = ultimo('ingresos-publicos-pib'), gas = ultimo('gasto-publico-pib'), pre = ultimo('presion-fiscal');
    const ueD = conUe('deuda-pib'), ueP = conUe('presion-fiscal');
    const out: Linea[] = [linea('deuda-pib', 'Deuda pública: ', deuda.v, `, según el Banco de España.${ueD ? ` ${enPeriodo('deuda-pib', ueD.t)}, España ${n('deuda-pib', ueD.es)} % y la UE ${nEu('deuda-pib', ueD.eu)} %, según Eurostat.` : ''}`)];
    out.push(linea('deficit-pib', `${def.v < 0 ? 'Déficit' : 'Superávit'}: `, Math.abs(def.v), '.'));
    if (gas.t === ing.t) {
      const dif = f1(gas.v - ing.v);
      out.push({ antes: `Ingresos ${n('ingresos-publicos-pib', ing.v)} % y gasto ${n('gasto-publico-pib', gas.v)} % del PIB`, t: gas.t, id: 'gasto-publico-pib', despues: `: la diferencia es de ${dif} puntos${gas.t !== def.t ? '.' : dif === f1(-def.v) ? ', igual que el déficit publicado.' : `, y el déficit publicado, de ${f1(-def.v)}: la diferencia se debe al redondeo de cada cifra.`}`, fuente: fuente('gasto-publico-pib') });
    }
    out.push(linea('presion-fiscal', 'Presión fiscal: ', pre.v, `.${ueP ? ` ${enPeriodo('presion-fiscal', ueP.t)}, España ${n('presion-fiscal', ueP.es)} % y la UE ${nEu('presion-fiscal', ueP.eu)} %, según Eurostat.` : ''}`));
    if (pre.t === ing.t) out.push({ antes: 'Impuestos y cotizaciones son el ', cifra: `${f0((pre.v / ing.v) * 100)} % de los ingresos públicos`, t: pre.t, id: 'presion-fiscal', despues: ` (${n('presion-fiscal', pre.v)} ÷ ${n('ingresos-publicos-pib', ing.v)}).` });
    return out;
  },
  'tu-municipio'() {
    // Un ejemplo resuelto con un municipio fijo, para que el docente vea cómo queda; cada alumno usa el suyo.
    const CODIGO = '42173';
    const muni = (id: string) => loadRegions(id, 'muni').find((r) => r.code === CODIGO);
    const nombre = muni('poblacion')?.name ?? 'Soria';
    const out: Linea[] = [{ antes: `Ejemplo resuelto con ${nombre}, frente a España. Cada cifra con su periodo: no todas son del mismo año.` }];
    const par = (id: string, que: string) => {
      const m = muni(id)?.points.at(-1);
      if (!m) return;
      // España en el mismo periodo que el municipio; si no lo hay, se dice solo el del municipio.
      const es = serie(id).find((p) => p.t === m.t);
      out.push({ antes: `${que}: ${nombre} `, cifra: `${n(id, m.v)}${unidad(id)}`, t: m.t, id, despues: es ? `; España, ${n(id, es.v)}${unidad(id)} en el mismo periodo.` : '.', fuente: fuente(id) });
    };
    par('poblacion', 'Habitantes');
    par('edad-media', 'Edad media');
    par('mayores-65-pct', 'Mayores de 65 años');
    par('renta-media', 'Renta media por persona');
    par('paro-registrado', 'Paro registrado');
    return out;
  },
  despoblacion() {
    const regs = loadRegions('poblacion', 'muni');
    const t = regs.reduce((a, r) => (r.points.at(-1)!.t > a ? r.points.at(-1)!.t : a), '');
    const t0 = String(Number(t) - 10);
    const pares = regs.flatMap((r) => { const a = r.points.find((p) => p.t === t0), b = r.points.find((p) => p.t === t); return a && b ? [{ a: a.v, b: b.v }] : []; });
    const pierden = pares.filter((x) => x.b < x.a).length;
    const pequenos = regs.filter((r) => r.points.at(-1)!.t === t && r.points.at(-1)!.v < 1000).length;
    const conDato = regs.filter((r) => r.points.at(-1)!.t === t).length;
    const total0 = pares.reduce((s, x) => s + x.a, 0), total = pares.reduce((s, x) => s + x.b, 0);
    return [
      { antes: `De ${t0} a ${t}, `, cifra: `${f0(pierden)} de ${f0(pares.length)} municipios`, t, id: 'poblacion', despues: ` con dato en los dos años pierden habitantes (el ${f0((pierden / pares.length) * 100)} %), según el padrón del INE.`, fuente: 'INE, padrón municipal' },
      { antes: `En esos mismos municipios, la población total ${total >= total0 ? 'crece' : 'baja'} un ${f1(Math.abs((total / total0 - 1) * 100))} %: los que crecen son más grandes que los que pierden.` },
      { antes: `Municipios con menos de 1.000 habitantes: `, cifra: `${f0(pequenos)} de ${f0(conDato)}`, t, id: 'poblacion', despues: ` (el ${f0((pequenos / conDato) * 100)} %).`, fuente: 'INE, padrón municipal' },
    ];
  },
  'alquiler-media-mediana'() {
    const id = 'alquiler-piso-fotocasa';
    const r = ranking(id, 'prov');
    if (!r?.rows.length) return [];
    const vs = r.rows.map((x) => x.v), sin2 = [...vs].sort((a, b) => b - a).slice(2);
    const top = [...r.rows].sort((a, b) => b.v - a.v);
    return [
      { antes: `Alquiler de un piso de 80 m² en ${vs.length} provincias, según el Índice Inmobiliario Fotocasa`, t: r.t, id, despues: '.', fuente: fuente(id) },
      { antes: 'Media: ', cifra: `${f0(media(vs))} € al mes`, despues: `; mediana: ${f0(mediana(vs))} € al mes.` },
      { antes: `La más cara, ${top[0].name} (${f0(top[0].v)} €); la más barata, ${top.at(-1)!.name} (${f0(top.at(-1)!.v)} €).` },
      { antes: `Sin las dos más caras, la media baja a ${f0(media(sin2))} € y la mediana a ${f0(mediana(sin2))} €: la media cambia más.` },
    ];
  },
  'elegir-grafico'() {
    const ipc = ultimo('ipc-general');
    const ccaa = ranking('tasa-paro', 'ccaa');
    const pob = ranking('poblacion', 'prov');
    const out: Linea[] = [linea('ipc-general', 'Inflación del último mes: ', ipc.v, ' (para el gráfico de líneas, toda la serie mensual).')];
    if (ccaa?.rows.length) { const rows = [...ccaa.rows].sort((a, b) => b.v - a.v); out.push({ antes: `Tasa de paro por comunidad`, t: ccaa.t, id: 'tasa-paro', despues: `: de ${rows[0].name} (${n('tasa-paro', rows[0].v)} %) a ${rows.at(-1)!.name} (${n('tasa-paro', rows.at(-1)!.v)} %). ${rows.length} barras ordenadas.`, fuente: fuente('tasa-paro') }); }
    if (pob?.rows.length) { const rows = [...pob.rows].sort((a, b) => b.v - a.v); out.push({ antes: `Población por provincia`, t: pob.t, id: 'poblacion', despues: `: la más poblada, ${rows[0].name} (${f0(rows[0].v)}); la menos, ${rows.at(-1)!.name} (${f0(rows.at(-1)!.v)}). Para ver dónde está, un mapa.`, fuente: fuente('poblacion') }); }
    return out;
  },
  porcentajes() {
    const out: Linea[] = [{ antes: 'Paso 1: 100 × 1,10 = 110 €; 110 × 0,90 = ', cifra: '99 €', despues: '. Queda un 1 % por debajo del precio inicial.' }];
    const ipc = enT('ipc-general', ultimo('ipc-general').t);
    if (ipc?.prev) {
      const pts = ipc.p.v - ipc.prev.v;
      out.push({ antes: `Inflación: ${n('ipc-general', ipc.prev.v)} % (${periodOf(ind('ipc-general'), ipc.prev.t)}) y `, cifra: `${n('ipc-general', ipc.p.v)} %`, t: ipc.p.t, id: 'ipc-general', despues: `. ${pts >= 0 ? 'Sube' : 'Baja'} ${f1(Math.abs(pts))} puntos, un ${f0(Math.abs(pts / ipc.prev.v) * 100)} % frente a la inflación de hace un año: no es lo mismo puntos que porcentaje.`, fuente: fuente('ipc-general') });
    }
    const paro = enT('tasa-paro', ultimo('tasa-paro').t);
    if (paro?.prev) {
      const pts = paro.p.v - paro.prev.v;
      out.push({ antes: `Tasa de paro: ${n('tasa-paro', paro.prev.v)} % (${periodOf(ind('tasa-paro'), paro.prev.t)}) y `, cifra: `${n('tasa-paro', paro.p.v)} %`, t: paro.p.t, id: 'tasa-paro', despues: `. ${pts >= 0 ? 'Sube' : 'Baja'} ${fmtNumber(Math.abs(pts), 2)} puntos, un ${f1(Math.abs(pts / paro.prev.v) * 100)} % frente a la tasa de hace un año.`, fuente: fuente('tasa-paro') });
    }
    return out;
  },
  'dispersion-paro'() {
    const r = ranking('tasa-paro', 'prov');
    if (!r) return [];
    const v = new Map(r.rows.map((x) => [x.code, x.v]));
    const grupos = Object.entries(CCAA_PROV).flatMap(([c, provs]) => {
      const xs = provs.map((p) => v.get(p)).filter((x): x is number => x != null);
      return xs.length >= 2 && xs.length === provs.length ? [{ c, nombre: CCAA[c], n: xs.length, m: media(xs), rango: Math.max(...xs) - Math.min(...xs), sd: desv(xs) }] : [];
    }).sort((a, b) => a.sd - b.sd);
    if (!grupos.length) return [];
    const d = (x: typeof grupos[number]) => `${x.nombre} (${x.n} provincias): media ${f1(x.m)} %, rango ${f1(x.rango)} puntos, desviación típica ${f1(x.sd)} puntos`;
    return [
      { antes: `Tasa de paro de las provincias`, t: r.t, id: 'tasa-paro', despues: `, según la EPA del INE. Comunidades con más de una provincia: ${grupos.length}.`, fuente: fuente('tasa-paro') },
      { antes: 'Menos dispersión: ', cifra: grupos[0].nombre, despues: `. ${d(grupos[0])}.` },
      { antes: 'Más dispersión: ', cifra: grupos.at(-1)!.nombre, despues: `. ${d(grupos.at(-1)!)}.` },
      { antes: 'Las de una sola provincia (Asturias, Cantabria, La Rioja, Madrid, Murcia, Navarra) y Ceuta y Melilla no tienen dispersión que medir.' },
    ];
  },
  'regresion-renta-paro'() {
    const renta = loadRegions('renta-media', 'prov'), paro = loadRegions('tasa-paro', 'prov');
    const ano = renta.reduce((a, r) => (r.points.at(-1)!.t > a ? r.points.at(-1)!.t : a), '');
    // El paro del mismo año que la renta: la media de sus cuatro trimestres, solo si están los cuatro.
    const puntos = renta.flatMap((r) => {
      const x = r.points.find((p) => p.t === ano)?.v;
      const qs = paro.find((p) => p.code === r.code)?.points.filter((p) => p.t.startsWith(`${ano}-Q`)) ?? [];
      return x != null && qs.length === 4 ? [{ nombre: r.name, x: x / 1000, y: media(qs.map((q) => q.v)) }] : [];
    });
    if (puntos.length < 10) return [];
    const mx = media(puntos.map((p) => p.x)), my = media(puntos.map((p) => p.y));
    const sxy = puntos.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0), sxx = puntos.reduce((s, p) => s + (p.x - mx) ** 2, 0), syy = puntos.reduce((s, p) => s + (p.y - my) ** 2, 0);
    const b = sxy / sxx, a = my - b * mx, rr = sxy / Math.sqrt(sxx * syy);
    const lejos = [...puntos].sort((p, q) => Math.abs(q.y - (a + b * q.x)) - Math.abs(p.y - (a + b * p.x))).slice(0, 2);
    return [
      { antes: `${puntos.length} provincias con los dos datos del mismo año, `, cifra: ano, despues: `: renta media por persona (INE, Atlas de distribución de renta) y la media de los cuatro trimestres de la tasa de paro (EPA).`, fuente: 'INE' },
      { antes: 'Coeficiente de correlación: ', cifra: fmtNumber(rr, 2).replace('-', '−'), despues: `. ${rr < -0.5 ? 'Relación negativa clara' : rr < 0 ? 'Relación negativa débil' : 'Relación positiva'}.` },
      { antes: 'Recta de regresión: ', cifra: `paro = ${fmtNumber(a, 1)} ${b < 0 ? '−' : '+'} ${fmtNumber(Math.abs(b), 2)} × renta`, despues: ' (renta en miles de euros). Por cada 1.000 € más de renta media, la recta da ' + `${fmtNumber(Math.abs(b), 2)} puntos ${b < 0 ? 'menos' : 'más'} de paro.` },
      { antes: `Más alejadas de la recta: ${lejos.map((p) => `${p.nombre} (renta ${fmtNumber(p.x * 1000, 0)} €, paro ${f1(p.y)} %)`).join(' y ')}.` },
      { antes: 'La correlación describe cómo se mueven juntas las dos variables. No dice que una cause la otra.' },
    ];
  },
  'primer-presupuesto'() {
    const smi = ultimo('salario-minimo'), alq = ultimo('alquiler-piso-fotocasa');
    const neto = sueldoNeto({ bruto: smi.v * 14, pagas: 14 });
    const out: Linea[] = [
      { antes: 'Salario mínimo: ', cifra: `${f0(smi.v)} € brutos al mes en 14 pagas`, t: smi.t, id: 'salario-minimo', despues: ` (${f0(smi.v * 14)} € al año).`, fuente: fuente('salario-minimo') },
      { antes: 'Neto al mes, según la calculadora «Tu sueldo neto» (soltero, sin hijos): ', cifra: `${f0(neto.mes)} €`, despues: `${neto.extra != null ? `, y ${f0(neto.extra)} € en cada paga extra` : ''}.` },
      { antes: 'Alquiler de un piso de 80 m² en España, según el Índice Inmobiliario Fotocasa: ', cifra: `${f0(alq.v)} € al mes`, t: alq.t, id: 'alquiler-piso-fotocasa', despues: '.', fuente: fuente('alquiler-piso-fotocasa') },
      { antes: `Solo: el alquiler se lleva el ${f0((alq.v / neto.mes) * 100)} % del neto de un mes normal. Compartido entre dos: el ${f0((alq.v / 2 / neto.mes) * 100)} %.` },
    ];
    return out;
  },
  desigualdad() {
    const out: Linea[] = [];
    for (const [id, nombre] of [['gini', 'Índice de Gini'], ['renta-s80-s20', 'Ratio 80/20']] as const) {
      const u = conUe(id), pts = serie(id);
      out.push(linea(id, `${nombre} de España: `, pts.at(-1)!.v, u ? `. ${enPeriodo(id, u.t)}, España ${n(id, u.es)} y la UE ${nEu(id, u.eu)}, según Eurostat.` : '.'));
      const max = pts.reduce((a, b) => (b.v > a.v ? b : a)), min = pts.reduce((a, b) => (b.v < a.v ? b : a));
      out.push({ antes: `${nombre}: máximo ${n(id, max.v)} (${periodOf(ind(id), max.t)}) y mínimo ${n(id, min.v)} (${periodOf(ind(id), min.t)}), desde ${periodOf(ind(id), pts[0].t)}.` });
    }
    return out;
  },
};

/** Las líneas de la solución de una actividad, con los datos de hoy. */
export function solucion(a: Actividad): Linea[] {
  const f = CALCULOS[a.id];
  if (!f) throw new Error(`/docentes/: la actividad ${a.id} no tiene cálculo de la solución`);
  return f();
}

/** El texto de una línea para el MCP: la cifra con su periodo entre paréntesis, como en el resto del MCP. */
export function textoLinea(l: Linea): string {
  const per = l.t && l.id ? ` (${periodOf(ind(l.id), l.t)})` : '';
  return `${l.antes}${l.cifra ?? ''}${per}${l.despues ?? ''}`.replace(/\s+/g, ' ').trim();
}

/** El indicador que resume cada actividad en la portada (por defecto, el primero de `indicadores`). */
const HOY: Record<string, string> = { 'regresion-renta-paro': 'tasa-paro', 'dispersion-paro': 'tasa-paro', 'elegir-grafico': 'ipc-general', porcentajes: 'ipc-general', 'primer-presupuesto': 'salario-minimo' };
/** «El dato de hoy» de la portada: el último dato de España del indicador principal de la actividad, con su periodo. */
export function datoDeHoy(a: Actividad): Linea & { nombre: string } {
  const id = HOY[a.id] ?? a.indicadores[0];
  const u = ultimo(id);
  const l = linea(id, '', u.v);
  if (Number.isInteger(u.v)) l.cifra = `${f0(u.v)}${unidad(id)}`;
  return { ...l, nombre: ind(id).name, despues: id.includes('fotocasa') ? 'según el Índice Inmobiliario Fotocasa' : '' };
}

/** Lo que da el MCP de cada actividad: el texto, la solución con sus periodos y si algún dato tiene más de un año. */
export function docentesMcp() {
  return ACTIVIDADES.map((a) => {
    const ls = solucion(a);
    const antiguos = ls.filter((l) => l.t && datoAntiguo(l.t)).map((l) => periodOf(ind(l.id!), l.t!));
    return {
      id: a.id, num: a.num, grupo: a.grupo, titulo: a.titulo, tema: a.tema, nivel: a.nivel, materia: a.materia, minutos: a.minutos, objetivo: a.objetivo,
      curriculo: { saber_basico: a.saber.texto, norma: a.saber.norma, enlace: a.saber.url },
      pasos: a.pasos.map((p) => `${p.texto} (${p.minutos} min)`),
      preguntas: a.preguntas.map((q) => ({ pregunta: q.pregunta, respuesta_modelo: q.respuesta })),
      solucion: ls.map(textoLinea),
      ...(antiguos.length ? { antiguedad: `Algún dato de la solución tiene más de un año: ${[...new Set(antiguos)].join(', ')}. Es el último que ha publicado la fuente.` } : {}),
      indicadores: a.indicadores,
      errores_habituales: a.errores, variante_mas_facil: a.facil, variante_mas_dificil: a.dificil,
      rubrica: RUBRICA.map((r) => ({ criterio: r.criterio, inicial: r.niveles[0], en_proceso: r.niveles[1], logrado: r.niveles[2], excelente: r.niveles[3] })),
    };
  });
}
