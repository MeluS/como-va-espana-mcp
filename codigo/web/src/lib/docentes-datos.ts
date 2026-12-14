// Las cifras de las soluciones de /docentes/, calculadas al compilar con las mismas series que las fichas. Las usan la
// página (con la etiqueta de periodo de la web) y el MCP (`/mcp-datos/docentes.json`), así que las dos dan lo mismo.
// Reglas: cada cifra lleva su periodo y su fuente; solo se compara el mismo periodo (España y la UE, el salario y la
// inflación, la renta y el paro); los decimales son los de la fuente; si falta un dato, la línea no sale (nunca un cero).
import { loadCatalog, loadSeries, loadEu, loadRegions, readData, type Indicator } from './data';
import { ranking } from './compare';
import { fmtNumber, yearAgo, periodOf, datoAntiguo, type Point } from './format';
import { CCAA, CCAA_PROV } from './ccaa-prov';
import { ACTIVIDADES, RUBRICA, type Actividad } from './docentes';
import { GUIAS, type Guia } from './docentes-guias';
import { compararHipoteca, EJEMPLO_HIPOTECA } from './hipoteca';
import { sueldoNeto, COTIZACION } from './nomina';
import { historias, fmtCorrelacion } from './historias';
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
const enPeriodo = (id: string, t: string) => { const p = periodOf(ind(id), t); return /^(primer|segundo|tercer|cuarto)/.test(p) ? `En el ${p}` : `En ${p}`; };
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
  if (u === 'UE = 100') return ' (UE = 100)';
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
  embalses() {
    const pts = serie('agua-embalsada'), u = pts.at(-1)!;
    // La misma semana del año anterior: el dato más cercano a 365 días antes.
    const objetivo = Date.parse(u.t) - 365 * 86_400_000;
    const prev = pts.reduce((a, b) => (Math.abs(Date.parse(b.t) - objetivo) < Math.abs(Date.parse(a.t) - objetivo) ? b : a));
    const max = pts.reduce((a, b) => (b.v > a.v ? b : a)), min = pts.reduce((a, b) => (b.v < a.v ? b : a));
    const d = u.v - prev.v;
    const out: Linea[] = [linea('agua-embalsada', 'Agua embalsada en España: ', u.v, `, según el Boletín Hidrológico.`)];
    out.push({ antes: `La misma semana del año anterior (${periodOf(ind('agua-embalsada'), prev.t)}): ${n('agua-embalsada', prev.v)} %. ${d >= 0 ? 'Sube' : 'Baja'} ${f1(Math.abs(d))} puntos.` });
    out.push({ antes: `Máximo de la serie: ${n('agua-embalsada', max.v)} % (${periodOf(ind('agua-embalsada'), max.t)}); mínimo: ${n('agua-embalsada', min.v)} % (${periodOf(ind('agua-embalsada'), min.t)}).` });
    const c = ultimo('agua-embalsada-consumo'), h = ultimo('agua-embalsada-hidroelectrica');
    if (c.t === h.t) out.push({ antes: `Según su uso, la misma semana: para consumo y riego ${n('agua-embalsada-consumo', c.v)} %, para electricidad ${n('agua-embalsada-hidroelectrica', h.v)} %`, t: c.t, id: 'agua-embalsada-consumo', despues: '.', fuente: fuente('agua-embalsada-consumo') });
    return out;
  },
  ninis() {
    const out: Linea[] = [];
    for (const [id, que] of [['ninis', 'Jóvenes de 15 a 29 años que ni estudian ni trabajan'], ['abandono-escolar', 'Abandono escolar temprano']] as const) {
      const u = ultimo(id), ue = conUe(id), pts = serie(id);
      const max = pts.reduce((a, b) => (b.v > a.v ? b : a)), min = pts.reduce((a, b) => (b.v < a.v ? b : a));
      out.push(linea(id, `${que}: `, u.v, `.${ue ? ` ${enPeriodo(id, ue.t)}, España ${n(id, ue.es)} % y la UE ${nEu(id, ue.eu)} %, según Eurostat.` : ''} Máximo ${n(id, max.v)} % (${max.t}) y mínimo ${n(id, min.v)} % (${min.t}), desde ${pts[0].t}.`));
    }
    return out;
  },
  'detectives-de-cifras'() {
    const tp = ultimo('tasa-paro'), pr = ultimo('paro-registrado');
    return [
      linea('tasa-paro', 'Tasa de paro (EPA, INE): ', tp.v, '. Es un porcentaje de la población activa y sale de una encuesta trimestral.'),
      linea('paro-registrado', 'Paro registrado (SEPE): ', pr.v, '. Es un número de personas apuntadas en las oficinas de empleo y se publica cada mes.', pr.t, `${f0(pr.v)} personas`),
      { antes: 'Las dos cifras no se pueden comparar entre sí: miden cosas distintas, con unidades y periodos distintos. Un titular bien escrito dice cuál usa, de cuándo es y quién la publica.' },
    ];
  },
  'flujo-circular'() {
    const ids = ['consumo-hogares-pib', 'consumo-publico-pib', 'inversion-pib', 'exportaciones-pib', 'importaciones-pib'] as const;
    // El último año que tienen las cinco partidas.
    const t = ids.map((id) => ultimo(id).t).sort()[0];
    const v = Object.fromEntries(ids.map((id) => [id, serie(id).find((p) => p.t === t)?.v])) as Record<string, number | undefined>;
    if (ids.some((id) => v[id] == null)) return [{ antes: 'Falta alguna partida del mismo año: la cuenta se hace con las fichas de cada una.' }];
    const suma = v['consumo-hogares-pib']! + v['consumo-publico-pib']! + v['inversion-pib']! + v['exportaciones-pib']! - v['importaciones-pib']!;
    const out: Linea[] = [
      { antes: 'Peso en el PIB', t, id: 'consumo-hogares-pib', despues: `, según el INE: consumo de los hogares ${n('consumo-hogares-pib', v['consumo-hogares-pib']!)} %, consumo público ${n('consumo-publico-pib', v['consumo-publico-pib']!)} %, inversión ${n('inversion-pib', v['inversion-pib']!)} %, exportaciones ${n('exportaciones-pib', v['exportaciones-pib']!)} % e importaciones ${n('importaciones-pib', v['importaciones-pib']!)} %.`, fuente: fuente('consumo-hogares-pib') },
      { antes: 'Consumo + consumo público + inversión + exportaciones − importaciones = ', cifra: `${f1(suma)} %`, despues: ` del PIB${Math.abs(suma - 100) < 0.05 ? '.' : ': la diferencia con 100 se debe al redondeo de cada partida y a partidas pequeñas que van aparte.'}` },
    ];
    const pib = ultimo('pib-euros');
    out.push(linea('pib-euros', `${ind('pib-euros').name}: `, pib.v, '. Con él, cada porcentaje se puede pasar a euros.'));
    return out;
  },
  prestamo() {
    const tc = serie('tipo-credito-consumo'), u = tc.at(-1)!, prev = enT('tipo-credito-consumo', u.t)?.prev;
    const cuota = (tipo: number, capital = 6000, meses = 36) => { const i = tipo / 100 / 12; return (capital * i) / (1 - (1 + i) ** -meses); };
    const c = cuota(u.v);
    const out: Linea[] = [
      linea('tipo-credito-consumo', 'Tipo de interés medio del crédito al consumo: ', u.v, ', según el Banco de España.'),
      { antes: 'Préstamo de 6.000 € a 3 años: cuota de ', cifra: `${fmtNumber(c, 2)} € al mes`, despues: `. Se devuelven ${f0(c * 36)} € en total, ${f0(c * 36 - 6000)} € de intereses.` },
    ];
    if (prev) { const c0 = cuota(prev.v); out.push({ antes: `Con el tipo de un año antes (${n('tipo-credito-consumo', prev.v)} %, ${periodOf(ind('tipo-credito-consumo'), prev.t)}), la cuota era de ${fmtNumber(c0, 2)} € al mes: ${fmtNumber(Math.abs(c - c0), 2)} € ${c >= c0 ? 'más' : 'menos'} cada mes.` }); }
    out.push(linea('euribor-12m', 'Euríbor a 12 meses: ', ultimo('euribor-12m').v, '.'));
    out.push(linea('tipo-bce', 'Tipo de interés del BCE (facilidad de depósito): ', ultimo('tipo-bce').v, '.'));
    return out;
  },
  'ods-espana-ue'() {
    const out: Linea[] = [{ antes: 'Cada fila compara España y la UE en el último año que tienen los dos, según Eurostat.' }];
    const ODS: Record<string, string> = { renovables: 'ODS 7', 'reciclaje-residuos-municipales': 'ODS 12', 'riesgo-pobreza': 'ODS 1', 'abandono-escolar': 'ODS 4', ninis: 'ODS 8', 'esperanza-vida': 'ODS 3', 'gasto-id-pib': 'ODS 9', 'brecha-salarial': 'ODS 5' };
    for (const [id, ods] of Object.entries(ODS)) {
      const ue = conUe(id);
      if (!ue) continue;
      const i = ind(id), mejor = i.better === 'up' ? (ue.es >= ue.eu ? 'mejor' : 'peor') : i.better === 'down' ? (ue.es <= ue.eu ? 'mejor' : 'peor') : null;
      out.push({ antes: `${ods} · ${i.name}`, t: ue.t, id, despues: `: España ${n(id, ue.es)}${unidad(id)}, UE ${nEu(id, ue.eu)}${unidad(id)}${mejor ? ` (España, ${mejor} que la media)` : ''}.`, fuente: fuente(id) });
    }
    return out;
  },
  'brecha-genero'() {
    const b = ultimo('brecha-salarial'), ue = conUe('brecha-salarial'), pts = serie('brecha-salarial');
    const out: Linea[] = [linea('brecha-salarial', 'Brecha salarial por hora, sin ajustar: ', b.v, `.${ue ? ` ${enPeriodo('brecha-salarial', ue.t)}, España ${n('brecha-salarial', ue.es)} % y la UE ${nEu('brecha-salarial', ue.eu)} %, según Eurostat.` : ''} En ${pts[0].t} era del ${n('brecha-salarial', pts[0].v)} %.`)];
    const m = ultimo('tasa-paro-mujeres'), t = serie('tasa-paro').find((p) => p.t === m.t);
    if (t) out.push({ antes: `Tasa de paro de las mujeres ${n('tasa-paro-mujeres', m.v)} % y de toda la población ${n('tasa-paro', t.v)} %`, t: m.t, id: 'tasa-paro-mujeres', despues: `: ${f1(Math.abs(m.v - t.v))} puntos de diferencia, según la EPA del INE.`, fuente: fuente('tasa-paro-mujeres') });
    return out;
  },
  exportaciones() {
    const pts = serie('exportaciones-bienes'), u = pts.at(-1)!, prev = enT('exportaciones-bienes', u.t);
    const out: Linea[] = [linea('exportaciones-bienes', 'Exportaciones de bienes de España: ', u.v, `${prev?.pct != null ? `, un ${f1(Math.abs(prev.pct))} % ${prev.pct >= 0 ? 'más' : 'menos'} que el mismo mes del año anterior` : ''}, según la Agencia Tributaria.`)];
    const prov = ranking('exportaciones-bienes', 'prov');
    if (prov?.rows.length) {
      const rows = [...prov.rows].sort((a, b) => b.v - a.v), total = rows.reduce((s, r) => s + r.v, 0);
      out.push({ antes: 'Por provincias', t: prov.t, id: 'exportaciones-bienes', despues: `: la que más exporta, ${rows[0].name} (${n('exportaciones-bienes', rows[0].v)} millones €, el ${f0((rows[0].v / total) * 100)} % del total); la segunda, ${rows[1].name} (${n('exportaciones-bienes', rows[1].v)} millones €).`, fuente: fuente('exportaciones-bienes') });
      out.push({ antes: `Cuenta para cada provincia: sus exportaciones ÷ ${n('exportaciones-bienes', total)} millones € (la suma de las provincias ese mismo mes) × 100.` });
    }
    return out;
  },
  'tipos-desempleo'() {
    const out: Linea[] = [linea('tasa-paro', 'Tasa de paro: ', ultimo('tasa-paro').v, ', según la EPA del INE.')];
    const juv = ultimo('tasa-paro-juvenil'), ueJ = conUe('tasa-paro-juvenil');
    out.push(linea('tasa-paro-juvenil', 'Paro de los menores de 25: ', juv.v, `.${ueJ ? ` ${enPeriodo('tasa-paro-juvenil', ueJ.t)}, España ${n('tasa-paro-juvenil', ueJ.es)} % y la UE ${nEu('tasa-paro-juvenil', ueJ.eu)} %, según Eurostat.` : ''}`));
    const ld = ultimo('paro-larga-duracion'), ueL = conUe('paro-larga-duracion');
    out.push(linea('paro-larga-duracion', 'Paro de larga duración (más de un año buscando), en % de la población activa: ', ld.v, `.${ueL ? ` ${enPeriodo('paro-larga-duracion', ueL.t)}, España ${n('paro-larga-duracion', ueL.es)} % y la UE ${nEu('paro-larga-duracion', ueL.eu)} %, según Eurostat.` : ''}`));
    out.push(linea('subempleo', 'Ocupados que querrían trabajar más horas (subempleo): ', ultimo('subempleo').v, '. No cuentan como parados.'));
    return out;
  },
  pensiones() {
    const af = serie('afiliados-ss'), pn = serie('pensiones-numero');
    const t = [af.at(-1)!.t, pn.at(-1)!.t].sort()[0];
    const a = af.find((p) => p.t === t), p = pn.find((x) => x.t === t);
    const out: Linea[] = [];
    if (a && p) {
      out.push({ antes: `Afiliados a la Seguridad Social ${f0(a.v)} y pensiones contributivas ${f0(p.v)}`, t, id: 'afiliados-ss', despues: '.', fuente: 'Seguridad Social' });
      out.push({ antes: 'Afiliados por cada pensión: ', cifra: fmtNumber(a.v / p.v, 2), t, id: 'afiliados-ss', despues: ` (${f0(a.v)} ÷ ${f0(p.v)}).` });
      const t10 = `${Number(t.slice(0, 4)) - 10}${t.slice(4)}`, a0 = af.find((x) => x.t === t10), p0 = pn.find((x) => x.t === t10);
      if (a0 && p0) out.push({ antes: `Diez años antes (${periodOf(ind('afiliados-ss'), t10)}): ${fmtNumber(a0.v / p0.v, 2)} afiliados por pensión.` });
    }
    const g = conUe('gasto-pensiones-pib');
    if (g) out.push({ antes: `Gasto en pensiones (prestaciones monetarias, ESSPROS)`, t: g.t, id: 'gasto-pensiones-pib', despues: `: España ${n('gasto-pensiones-pib', g.es)} % del PIB y la UE ${nEu('gasto-pensiones-pib', g.eu)} %, según Eurostat.`, fuente: fuente('gasto-pensiones-pib') });
    const pr = readData<{ base: string; espana: { mayores_65_pct: Record<string, number> } }>('demografia/proyecciones.json');
    if (pr) {
      const anos = Object.keys(pr.espana.mayores_65_pct).sort(), a0 = anos[0], a25 = String(Number(a0) + 25);
      const v0 = pr.espana.mayores_65_pct[a0], v25 = pr.espana.mayores_65_pct[a25];
      if (v0 != null && v25 != null) out.push({ antes: `Proyección del INE (no es un dato): los mayores de 65 pasarían del ${f1(v0)} % de la población en ${a0} al ${f1(v25)} % en ${a25}, si se cumplen sus hipótesis.`, fuente: 'INE, Proyecciones de Población' });
    }
    return out;
  },
  'positiva-normativa'() {
    const tp = ultimo('tasa-paro'), ipc = ultimo('ipc-general'), dd = ultimo('deuda-pib'), smi = ultimo('salario-minimo');
    const smiPrev = enT('salario-minimo', smi.t);
    return [
      { antes: 'Frases para clasificar (P = positiva, N = normativa) y comprobación de las positivas con el último dato:' },
      { antes: `1. P · «La tasa de paro está por encima del 10 %». Con el último dato, ${tp.v > 10 ? 'cierta' : 'falsa'}: `, cifra: `${n('tasa-paro', tp.v)} %`, t: tp.t, id: 'tasa-paro', despues: '.', fuente: fuente('tasa-paro') },
      { antes: '2. N · «El paro es el mayor problema de la economía».' },
      { antes: `3. P · «Los precios suben más de un 3 % al año». Con el último dato, ${ipc.v > 3 ? 'cierta' : 'falsa'}: `, cifra: `${n('ipc-general', ipc.v)} %`, t: ipc.t, id: 'ipc-general', despues: '.', fuente: fuente('ipc-general') },
      { antes: '4. N · «Habría que bajar los impuestos para que suba el consumo».' },
      { antes: `5. P · «La deuda pública supera el 100 % del PIB». Con el último dato, ${dd.v > 100 ? 'cierta' : 'falsa'}: `, cifra: `${n('deuda-pib', dd.v)} % del PIB`, t: dd.t, id: 'deuda-pib', despues: '.', fuente: fuente('deuda-pib') },
      { antes: '6. N · «La deuda es demasiado alta».' },
      { antes: `7. P · «El salario mínimo ha subido en el último año». Con el último dato, ${smiPrev?.pct != null && smiPrev.pct > 0 ? 'cierta' : 'falsa'}: `, cifra: `${f0(smi.v)} € al mes en 14 pagas`, t: smi.t, id: 'salario-minimo', despues: smiPrev?.pct != null ? `, un ${f1(Math.abs(smiPrev.pct))} % ${smiPrev.pct >= 0 ? 'más' : 'menos'} que un año antes.` : '.', fuente: fuente('salario-minimo') },
      { antes: '8. N · «El salario mínimo debería ser más alto».' },
    ];
  },
  'politica-monetaria'() {
    const out: Linea[] = [
      linea('tipo-bce', 'Tipo del BCE (facilidad de depósito): ', ultimo('tipo-bce').v, '.'),
      linea('euribor-12m', 'Euríbor a 12 meses: ', ultimo('euribor-12m').v, ', media del mes.'),
      linea('tipo-hipotecas-nuevas', 'Tipo de interés de las hipotecas nuevas: ', ultimo('tipo-hipotecas-nuevas').v, ', según el Banco de España.'),
    ];
    const ue = conUe('ipc-general');
    if (ue) out.push({ antes: `Inflación ${enPeriodo('ipc-general', ue.t).toLowerCase()}: España ${n('ipc-general', ue.es)} % y la UE ${nEu('ipc-general', ue.eu)} % (índice armonizado), frente al objetivo del 2 % del BCE.`, fuente: 'INE y Eurostat' });
    const eu = serie('euribor-12m'), u = eu.at(-1)!, p = yearAgo(eu);
    if (p) {
      const { a, b, diferencia } = compararHipoteca(EJEMPLO_HIPOTECA, p, u);
      const mes = (x: typeof a) => `${periodOf(ind('euribor-12m'), x.periodo)} (euríbor del ${fmtNumber(x.euribor, 3)} %, tipo del ${fmtNumber(x.tipo, 3)} %), ${fmtNumber(x.cuota, 2)} €`;
      out.push({
        antes: `Hipoteca de 150.000 € a 25 años con euríbor + 1 punto. En ${mes(a)} al mes. En ${mes(b)} al mes. `,
        cifra: diferencia === 0 ? 'La cuota se mantiene.' : `Se pagan ${fmtNumber(Math.abs(diferencia), 2)} € ${diferencia > 0 ? 'más' : 'menos'} al mes.`,
        fuente: fuente('euribor-12m'),
      });
    }
    return out;
  },
  'crear-empresa'() {
    const c = serie('sociedades-creadas'), u = c.at(-1)!, prev = enT('sociedades-creadas', u.t);
    const d = serie('sociedades-disueltas').find((p) => p.t === u.t);
    const out: Linea[] = [linea('sociedades-creadas', 'Sociedades mercantiles creadas: ', u.v, `${prev?.pct != null ? `, un ${f1(Math.abs(prev.pct))} % ${prev.pct >= 0 ? 'más' : 'menos'} que el mismo mes del año anterior` : ''}, según el INE.`, u.t, `${f0(u.v)} sociedades`)];
    if (d) out.push({ antes: `Disueltas el mismo mes: ${f0(d.v)}. Saldo: `, cifra: `${u.v - d.v >= 0 ? '+' : '−'}${f0(Math.abs(u.v - d.v))} sociedades`, t: u.t, id: 'sociedades-creadas', despues: '.' });
    const cc = ranking('sociedades-creadas', 'ccaa');
    if (cc?.rows.length) { const rows = [...cc.rows].sort((a, b) => b.v - a.v).slice(0, 3); out.push({ antes: 'Comunidades con más sociedades creadas', t: cc.t, id: 'sociedades-creadas', despues: `: ${rows.map((r) => `${r.name} (${f0(r.v)})`).join(', ')}.`, fuente: fuente('sociedades-creadas') }); }
    return out;
  },
  'espana-en-el-mundo'() {
    const out: Linea[] = [{ antes: 'Puesto de España entre los países de la UE con dato ese año (1 = el valor más alto), según Eurostat:' }];
    for (const id of ['pib-per-capita-ue100', 'tasa-paro', 'esperanza-vida', 'abandono-escolar', 'renovables', 'riesgo-pobreza']) {
      const paises = loadRegions(id, 'paises');
      if (!paises.length) continue;
      // El último año con dato de España, y solo los países que lo tienen ese mismo año.
      const es = paises.find((p) => p.code === 'ES')?.points.at(-1);
      if (!es) continue;
      const fila = paises.flatMap((p) => { const v = p.points.find((x) => x.t === es.t)?.v; return v == null ? [] : [{ name: p.name, v }]; }).sort((a, b) => b.v - a.v);
      const puesto = fila.findIndex((f) => f.name === paises.find((p) => p.code === 'ES')!.name) + 1;
      out.push({ antes: `${ind(id).name}`, t: es.t, id, despues: `: España ${n(id, es.v)}${unidad(id)}, puesto ${puesto} de ${fila.length}. Más alto, ${fila[0].name} (${n(id, fila[0].v)}); más bajo, ${fila.at(-1)!.name} (${n(id, fila.at(-1)!.v)}).`, fuente: 'Eurostat' });
    }
    return out;
  },
  'reto-demografico'() {
    const out: Linea[] = [];
    for (const [id, que] of [['natalidad', 'Natalidad'], ['fecundidad', 'Fecundidad']] as const) {
      const u = ultimo(id), ue = conUe(id);
      out.push(linea(id, `${que}: `, u.v, `.${ue ? ` ${enPeriodo(id, ue.t)}, España ${n(id, ue.es)} y la UE ${nEu(id, ue.eu)}, según Eurostat.` : ''}`, u.t, `${n(id, u.v)}${id === 'natalidad' ? ' nacimientos por 1.000 habitantes' : ' hijos por mujer'}`));
    }
    out.push(linea('edad-media', 'Edad media: ', ultimo('edad-media').v, '.'));
    out.push(linea('mayores-65-pct', 'Mayores de 65 años: ', ultimo('mayores-65-pct').v, '.'));
    const pr = readData<{ edicion: string; espana: { mayores_65_pct: Record<string, number>; edad_media: Record<string, number> } }>('demografia/proyecciones.json');
    if (pr) {
      const anos = Object.keys(pr.espana.mayores_65_pct).sort(), a25 = String(Number(anos[0]) + 25);
      if (pr.espana.mayores_65_pct[a25] != null) out.push({ antes: `Proyección del INE ${pr.edicion} (no es un dato): en ${a25}, los mayores de 65 serían el ${f1(pr.espana.mayores_65_pct[a25])} % y la edad media ${f1(pr.espana.edad_media[a25])} años, si se cumplen sus hipótesis.`, fuente: 'INE, Proyecciones de Población' });
    }
    return out;
  },
  'transicion-energetica'() {
    const out: Linea[] = [
      linea('generacion-renovable-ree', 'Electricidad renovable sobre la generación: ', ultimo('generacion-renovable-ree').v, ', según Red Eléctrica.'),
      linea('renovables', 'Energía renovable sobre todo el consumo final de energía: ', ultimo('renovables').v, ', según Eurostat.'),
    ];
    const e = ultimo('electricidad-eolica'), s = ultimo('electricidad-solar');
    if (e.t === s.t) out.push({ antes: `Eólica ${n('electricidad-eolica', e.v)} % y solar ${n('electricidad-solar', s.v)} % de la generación`, t: e.t, id: 'electricidad-eolica', despues: '.', fuente: fuente('electricidad-eolica') });
    const cc = ranking('generacion-renovable-ree', 'ccaa');
    if (cc?.rows.length) { const rows = [...cc.rows].filter((r) => r.v > 0).sort((a, b) => b.v - a.v); out.push({ antes: 'Por comunidades (sin las que no tienen producción renovable)', t: cc.t, id: 'generacion-renovable-ree', despues: `: más renovable, ${rows.slice(0, 3).map((r) => `${r.name} (${n('generacion-renovable-ree', r.v)} %)`).join(', ')}; menos, ${rows.slice(-3).map((r) => `${r.name} (${n('generacion-renovable-ree', r.v)} %)`).join(', ')}.`, fuente: fuente('generacion-renovable-ree') }); }
    return out;
  },
  'desequilibrios-territoriales'() {
    const out: Linea[] = [];
    const cc = ranking('pib-per-capita-territorios', 'ccaa');
    if (cc?.rows.length) {
      const rows = [...cc.rows].sort((a, b) => b.v - a.v), es = serie('pib-per-capita-territorios').find((p) => p.t === cc.t);
      out.push({ antes: 'PIB por habitante', t: cc.t, id: 'pib-per-capita-territorios', despues: `: el más alto, ${rows[0].name} (${f0(rows[0].v)} €); el más bajo, ${rows.at(-1)!.name} (${f0(rows.at(-1)!.v)} €). El primero es ${fmtNumber(rows[0].v / rows.at(-1)!.v, 1)} veces el último.${es ? ` España, ${f0(es.v)} €.` : ''}`, fuente: fuente('pib-per-capita-territorios') });
    }
    const pv = ranking('renta-media', 'prov');
    if (pv?.rows.length) { const rows = [...pv.rows].sort((a, b) => b.v - a.v); out.push({ antes: 'Renta media por persona de las provincias', t: pv.t, id: 'renta-media', despues: `: la más alta, ${rows[0].name} (${f0(rows[0].v)} €); la más baja, ${rows.at(-1)!.name} (${f0(rows.at(-1)!.v)} €).`, fuente: fuente('renta-media') }); }
    return out;
  },
  'correlacion-causalidad'() {
    return historias().map((h) => ({ antes: `${h.tema}: correlación entre puestos `, cifra: fmtCorrelacion(h.r), despues: ` en ${h.puntos.length} ciudades (${h.fuentes}). ${h.titular.replace(/\.?$/, '.')}`, fuente: h.fuentes }));
  },
  'muestras-epa'() {
    const pts = serie('tasa-paro'), u = pts.at(-1)!, a = pts.at(-2)!, d = u.v - a.v;
    return [
      { antes: `Tasa de paro (EPA): ${n('tasa-paro', a.v)} % (${periodOf(ind('tasa-paro'), a.t)}) y `, cifra: `${n('tasa-paro', u.v)} %`, t: u.t, id: 'tasa-paro', despues: `: ${d >= 0 ? 'sube' : 'baja'} ${fmtNumber(Math.abs(d), 2)} puntos. Hay que mirar el error de muestreo que publica el INE antes de hablar de un cambio real.`, fuente: fuente('tasa-paro') },
      linea('paro-registrado', 'Paro registrado: ', ultimo('paro-registrado').v, '. Es un registro: no tiene error de muestreo, pero cuenta a quien se apunta, no a todos los que buscan empleo.', ultimo('paro-registrado').t, `${f0(ultimo('paro-registrado').v)} personas`),
      { antes: 'Simulación con 10 % de parados: con muestras de 20, la mayoría dará entre el 0 % y el 25 %; con muestras de 200, casi todas entre el 6 % y el 14 %. Cuanto mayor es la muestra, menos varía.' },
    ];
  },
  'empleo-sector'() {
    const SECT = [['ocupados-servicios', 'Servicios'], ['ocupados-industria', 'Industria'], ['ocupados-construccion', 'Construcción'], ['ocupados-agricultura', 'Agricultura']] as const;
    const t = ultimo('ocupados-servicios').t;
    const filas = SECT.flatMap(([id, nom]) => { const e = enT(id, t); return e ? [{ id, nom, v: e.p.v, pct: e.pct }] : []; });
    const total = filas.reduce((s, f) => s + f.v, 0);
    const out: Linea[] = [{ antes: 'Ocupados por sector', t, id: 'ocupados-servicios', despues: `: ${filas.map((f) => `${f.nom} ${n(f.id, f.v)} miles (${f0((f.v / total) * 100)} %)`).join('; ')}. Total, ${n('ocupados-servicios', total)} miles, según la EPA del INE.`, fuente: fuente('ocupados-servicios') }];
    out.push({ antes: `Frente al mismo trimestre del año anterior: ${filas.filter((f) => f.pct != null).map((f) => `${f.nom} ${f.pct! >= 0 ? '+' : '−'}${f1(Math.abs(f.pct!))} %`).join('; ')}.` });
    out.push(linea('temporalidad', 'Asalariados con contrato temporal: ', ultimo('temporalidad').v, ', según Eurostat (con los datos de la EPA).'));
    return out;
  },
  'cuanto-se-cobra'() {
    const smi = ultimo('salario-minimo'), sm = ultimo('salario-medio');
    const out: Linea[] = [
      { antes: 'Salario mínimo: ', cifra: `${f0(smi.v)} € al mes en 14 pagas`, t: smi.t, id: 'salario-minimo', despues: ` = ${f0(smi.v * 14)} € al año.`, fuente: fuente('salario-minimo') },
      { antes: 'Salario medio bruto anual: ', cifra: `${f0(sm.v)} €`, t: sm.t, id: 'salario-medio', despues: `, según la Encuesta Anual de Estructura Salarial del INE.`, fuente: fuente('salario-medio') },
    ];
    // El salario mínimo del mismo año que el salario medio, para comparar lo comparable.
    const smiAno = serie('salario-minimo').filter((p) => p.t.startsWith(sm.t)).at(-1);
    if (smiAno) out.push({ antes: `En ${sm.t}, el salario medio era ${fmtNumber(sm.v / (smiAno.v * 14), 1)} veces el salario mínimo anual de ese año (${f0(smiAno.v * 14)} €).` });
    const cc = ranking('salario-medio', 'ccaa');
    if (cc?.rows.length) { const rows = [...cc.rows].sort((a, b) => b.v - a.v); out.push({ antes: 'Por comunidades', t: cc.t, id: 'salario-medio', despues: `: el más alto, ${rows[0].name} (${f0(rows[0].v)} €); el más bajo, ${rows.at(-1)!.name} (${f0(rows.at(-1)!.v)} €).`, fuente: fuente('salario-medio') }); }
    return out;
  },
  'leer-nomina'() {
    const smi = ultimo('salario-minimo'), base = (smi.v * 14) / 12;
    const C = COTIZACION, tipo = C.comunes + C.desempleo.indefinido + C.formacion + C.mei;
    const neto = sueldoNeto({ bruto: smi.v * 14, pagas: 14 }), temp = sueldoNeto({ bruto: smi.v * 14, pagas: 12, temporal: true });
    return [
      { antes: 'Salario mínimo: ', cifra: `${f0(smi.v)} € al mes en 14 pagas`, t: smi.t, id: 'salario-minimo', despues: `. Base de cotización con las pagas extra prorrateadas: ${f0(smi.v * 14)} ÷ 12 = ${fmtNumber(base, 2)} € al mes.`, fuente: fuente('salario-minimo') },
      { antes: `Cotización del trabajador (contrato indefinido): contingencias comunes ${fmtNumber(C.comunes, 2)} % + desempleo ${fmtNumber(C.desempleo.indefinido, 2)} % + formación ${fmtNumber(C.formacion, 2)} % + equidad intergeneracional ${fmtNumber(C.mei, 2)} % = ${fmtNumber(tipo, 2)} %. Al mes: ${fmtNumber((base * tipo) / 100, 2)} €.`, fuente: 'Seguridad Social, bases y tipos del año' },
      { antes: `Con la calculadora «Tu sueldo neto» (soltero, sin hijos): retención del IRPF del ${fmtNumber(neto.retencion.tipo, 2)} %. Neto `, cifra: `${f0(neto.mes)} € al mes`, despues: `${neto.extra != null ? ` y ${f0(neto.extra)} € en cada paga extra` : ''}; ${f0(neto.neto)} € netos al año.` },
      { antes: `Contrato temporal en 12 pagas: ${f0(temp.mes)} € netos al mes y ${f0(temp.neto)} € al año. El neto del año cambia poco: solo sube algo la cotización por desempleo (${fmtNumber(C.desempleo.temporal, 2)} %).` },
    ];
  },
  'titulados-trabajo'() {
    const u = ultimo('egresados-afiliados'), curso = `${u.t}-${Number(u.t) + 1}`, obs = Number(u.t) + 5;
    const out: Linea[] = [{ antes: `Titulados de grado del curso ${curso} afiliados a la Seguridad Social en marzo de ${obs}, cuatro años después: `, cifra: `${n('egresados-afiliados', u.v)} %`, despues: ', según el Ministerio de Ciencia, Innovación y Universidades. Es la última promoción publicada.', fuente: fuente('egresados-afiliados') }];
    const cc = ranking('egresados-afiliados', 'ccaa');
    if (cc?.rows.length) { const rows = [...cc.rows].sort((a, b) => b.v - a.v); out.push({ antes: `Por comunidades (misma promoción): la más alta, ${rows[0].name} (${n('egresados-afiliados', rows[0].v)} %); la más baja, ${rows.at(-1)!.name} (${n('egresados-afiliados', rows.at(-1)!.v)} %). Diferencia: ${f1(rows[0].v - rows.at(-1)!.v)} puntos.`, fuente: fuente('egresados-afiliados') }); }
    return out;
  },
  'factura-luz'() {
    const pv = ultimo('precio-luz-pvpc'), may = serie('precio-electricidad').find((p) => p.t === pv.t);
    const kwh = pv.v / 1000, eur = (x: number) => fmtNumber(x, x < 0.1 ? 3 : 2);
    const out: Linea[] = [{ antes: 'Precio medio del PVPC (término de energía): ', cifra: `${fmtNumber(pv.v, 2)} €/MWh`, t: pv.t, id: 'precio-luz-pvpc', despues: ` = ${fmtNumber(kwh, 4)} €/kWh, según Red Eléctrica.`, fuente: fuente('precio-luz-pvpc') }];
    if (may) out.push({ antes: 'Mercado mayorista el mismo día: ', cifra: `${fmtNumber(may.v, 2)} €/MWh`, t: may.t, id: 'precio-electricidad', despues: ` = ${fmtNumber(may.v / 1000, 4)} €/kWh, según OMIE. El PVPC suma peajes, cargos y otros costes.`, fuente: fuente('precio-electricidad') });
    out.push({ antes: `Con el PVPC de ese día: una lavadora (1 kWh) ${eur(kwh)} €, una hora de horno (2 kWh) ${eur(2 * kwh)} €, cargar un móvil (0,015 kWh) ${fmtNumber(0.015 * kwh, 4)} €. Sin potencia, impuestos ni IVA.` });
    return out;
  },
  'acierta-la-ia'() {
    const smi = ultimo('salario-minimo'), pob = ultimo('poblacion');
    return [
      { antes: 'Las cifras para comprobar las respuestas de la IA:' },
      linea('tasa-paro', 'Tasa de paro: ', ultimo('tasa-paro').v, ', según la EPA del INE.'),
      linea('ipc-general', 'Inflación: ', ultimo('ipc-general').v, ', según el INE.'),
      { antes: 'Salario mínimo: ', cifra: `${f0(smi.v)} € al mes en 14 pagas`, t: smi.t, id: 'salario-minimo', despues: '.', fuente: fuente('salario-minimo') },
      { antes: 'Población: ', cifra: `${f0(pob.v)} habitantes`, t: pob.t, id: 'poblacion', despues: `, según el INE.`, fuente: fuente('poblacion') },
      { antes: 'Si la IA da otra cifra, mirad primero si es de otro periodo: es lo más habitual.' },
    ];
  },
  'graficos-tramposos'() {
    const pts = serie('tasa-paro').slice(-8), vs = pts.map((p) => p.v);
    const max = pts.reduce((a, b) => (b.v > a.v ? b : a)), min = pts.reduce((a, b) => (b.v < a.v ? b : a));
    const corte = Math.floor((min.v - 0.5) * 2) / 2, ratio0 = max.v / min.v, ratioC = (max.v - corte) / (min.v - corte);
    return [
      { antes: 'Tasa de paro de los últimos ocho trimestres, en %: ', cifra: vs.map((v) => n('tasa-paro', v)).join(' · '), t: pts.at(-1)!.t, id: 'tasa-paro', despues: `; el primero es el ${periodOf(ind('tasa-paro'), pts[0].t)}.`, fuente: fuente('tasa-paro') },
      { antes: `Máximo ${n('tasa-paro', max.v)} % (${periodOf(ind('tasa-paro'), max.t)}) y mínimo ${n('tasa-paro', min.v)} % (${periodOf(ind('tasa-paro'), min.t)}): ${fmtNumber(max.v - min.v, 1)} puntos, un ${f1(((max.v - min.v) / min.v) * 100)} % más.` },
      { antes: `Con el eje desde 0, la barra más alta mide ${fmtNumber(ratio0, 2)} veces la más baja. Con el eje desde ${fmtNumber(corte, 1)}, parece ${fmtNumber(ratioC, 1)} veces más alta. Factor de mentira: ${fmtNumber((ratioC - 1) / (ratio0 - 1), 1)}.` },
    ];
  },
  'comprobar-noticia'() {
    const pr = ultimo('paro-registrado'), e = enT('paro-registrado', pr.t), prev = serie('paro-registrado').at(-2)!;
    const out: Linea[] = [{ antes: 'Paro registrado (personas apuntadas en las oficinas de empleo): ', cifra: `${f0(pr.v)} personas`, t: pr.t, id: 'paro-registrado', despues: `, ${pr.v - prev.v >= 0 ? 'sube' : 'baja'} ${f0(Math.abs(pr.v - prev.v))} en un mes${e?.pct != null ? ` y ${e.pct >= 0 ? 'sube' : 'baja'} un ${f1(Math.abs(e.pct))} % en un año` : ''}, según el SEPE.`, fuente: fuente('paro-registrado') }];
    out.push(linea('tasa-paro', 'Tasa de paro de la EPA (encuesta trimestral del INE): ', ultimo('tasa-paro').v, '. Es otro dato: una noticia de «el paro» puede referirse a cualquiera de los dos.'));
    out.push(linea('ipc-general', 'Inflación: ', ultimo('ipc-general').v, ', según el INE. Una noticia del mes anterior dará otra cifra: mirad siempre el periodo.'));
    return out;
  },
  'de-donde-sale-un-dato'() {
    const i = ind('ipc-general'), s = i.series?.[0];
    return [
      linea('ipc-general', 'Inflación: ', ultimo('ipc-general').v, `. Fuente: ${i.source}.`),
      { antes: `Origen: ${s ? `${s.org}, serie ${s.code}` : i.source}. Tabla del organismo: ${i.source_url ?? 'en la ficha del indicador'}.`, fuente: i.source },
      linea('tasa-paro', 'Tasa de paro: ', ultimo('tasa-paro').v, `. Fuente: ${ind('tasa-paro').source}${ind('tasa-paro').series?.[0] ? `, serie ${ind('tasa-paro').series![0].code}` : ''}.`),
    ];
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
const HOY: Record<string, string> = { 'regresion-renta-paro': 'tasa-paro', 'dispersion-paro': 'tasa-paro', 'elegir-grafico': 'ipc-general', porcentajes: 'ipc-general', 'primer-presupuesto': 'salario-minimo', 'cuanto-se-cobra': 'salario-minimo' };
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

// --- Guías «Cómo leer…» --------------------------------------------------------------------------------------------
const EJEMPLOS: Record<string, () => Linea[]> = {
  'grafica-de-lineas'() {
    const pts = serie('tasa-paro'), u = pts.at(-1)!;
    const max = pts.reduce((a, b) => (b.v > a.v ? b : a)), min = pts.reduce((a, b) => (b.v < a.v ? b : a));
    return [
      linea('tasa-paro', 'Último punto: tasa de paro del ', u.v, ', según la EPA del INE.'),
      { antes: `Punto más alto de la serie: ${n('tasa-paro', max.v)} % (${periodOf(ind('tasa-paro'), max.t)}); el más bajo: ${n('tasa-paro', min.v)} % (${periodOf(ind('tasa-paro'), min.t)}). La serie empieza en el ${periodOf(ind('tasa-paro'), pts[0].t)}.` },
    ];
  },
  'mapa-de-colores'() {
    const prov = ranking('tasa-paro', 'prov');
    if (!prov?.rows.length) return [];
    const rows = [...prov.rows].sort((a, b) => b.v - a.v), es = serie('tasa-paro').find((p) => p.t === prov.t);
    return [{ antes: 'Tasa de paro por provincias', t: prov.t, id: 'tasa-paro', despues: `: la más alta, ${rows[0].name} (${n('tasa-paro', rows[0].v)} %); la más baja, ${rows.at(-1)!.name} (${n('tasa-paro', rows.at(-1)!.v)} %).${es ? ` España, ${n('tasa-paro', es.v)} %: ${rows.filter((r) => r.v > es.v).length} provincias y ciudades autónomas quedan por encima.` : ''}`, fuente: fuente('tasa-paro') }];
  },
  'porcentaje-y-punto'() {
    const u = ultimo('tasa-paro'), e = enT('tasa-paro', u.t);
    if (!e?.prev) return [linea('tasa-paro', 'Tasa de paro: ', u.v, '.')];
    const d = u.v - e.prev.v;
    return [
      { antes: `Tasa de paro: ${n('tasa-paro', e.prev.v)} % (${periodOf(ind('tasa-paro'), e.prev.t)}) y `, cifra: `${n('tasa-paro', u.v)} %`, t: u.t, id: 'tasa-paro', despues: '.', fuente: fuente('tasa-paro') },
      { antes: `Diferencia: ${d >= 0 ? 'sube' : 'baja'} ${fmtNumber(Math.abs(d), 2)} puntos. En %: ${fmtNumber(Math.abs(d), 2)} ÷ ${n('tasa-paro', e.prev.v)} × 100 = ${f1(Math.abs(e.pct!))} % ${d >= 0 ? 'más' : 'menos'}.` },
    ];
  },
  'tasa-interanual'() {
    const pts = serie('paro-registrado'), u = pts.at(-1)!, m = pts.at(-2)!, e = enT('paro-registrado', u.t);
    const out: Linea[] = [{ antes: 'Paro registrado: ', cifra: `${f0(u.v)} personas`, t: u.t, id: 'paro-registrado', despues: ', según el SEPE.', fuente: fuente('paro-registrado') }];
    out.push({ antes: `Frente al mes anterior (${periodOf(ind('paro-registrado'), m.t)}): ${u.v >= m.v ? '+' : '−'}${f0(Math.abs(u.v - m.v))} personas, un ${f1(Math.abs(((u.v - m.v) / m.v) * 100))} % ${u.v >= m.v ? 'más' : 'menos'} (variación mensual).` });
    if (e?.prev && e.pct != null) out.push({ antes: `Frente al mismo mes del año anterior (${periodOf(ind('paro-registrado'), e.prev.t)}): ${u.v >= e.prev.v ? '+' : '−'}${f0(Math.abs(u.v - e.prev.v))} personas, un ${f1(Math.abs(e.pct))} % ${e.pct >= 0 ? 'más' : 'menos'} (variación interanual).` });
    return out;
  },
  'porcentaje-del-pib'() {
    const u = ultimo('deuda-pib'), ue = conUe('deuda-pib');
    return [linea('deuda-pib', 'Deuda pública: ', u.v, `, según el Banco de España: lo que se debe equivale al ${f0(u.v)} % de lo que produce el país en un año.${ue ? ` ${enPeriodo('deuda-pib', ue.t)}, España ${n('deuda-pib', ue.es)} % y la UE ${nEu('deuda-pib', ue.eu)} %, según Eurostat.` : ''}`)];
  },
  'encuesta-y-margen'() {
    const u = ultimo('tasa-paro'), p = u.v / 100, m = (k: number) => 1.96 * Math.sqrt((p * (1 - p)) / k) * 100;
    return [
      linea('tasa-paro', 'Tasa de paro (EPA, una encuesta a unos 65.000 hogares cada trimestre): ', u.v, '.'),
      { antes: `Cuenta de clase (muestreo aleatorio simple, al 95 %): con esa tasa, una encuesta a 1.000 personas activas tendría un margen de ±${f1(m(1000))} puntos; a 10.000, de ±${f1(m(10000))}. La EPA tiene márgenes mucho más pequeños para España; el INE los publica con cada edición.` },
    ];
  },
  'indice-base-100'() {
    const id = 'pib-per-capita-ue100', u = ultimo(id), d = u.v - 100;
    return [linea(id, 'PIB por habitante en paridad de poder de compra: ', u.v, `, según Eurostat: España está un ${f0(Math.abs(d))} % ${d >= 0 ? 'por encima' : 'por debajo'} de la media de la UE (que vale 100).`, u.t, `${n(id, u.v)}, con la UE = 100`)];
  },
  'periodo-junto-a-la-cifra'() {
    const pts = serie('ipc-general').slice(-3);
    return [
      { antes: `La inflación de los últimos tres meses publicados: ${pts.map((p) => `${n('ipc-general', p.v)} % (${periodOf(ind('ipc-general'), p.t)})`).join(', ')}. Sin el periodo, no se sabe cuál de ellas es «la inflación».`, fuente: fuente('ipc-general') },
      linea('ipc-general', 'Bien citada: la inflación es del ', ultimo('ipc-general').v, ', según el INE.'),
    ];
  },
};

/** El ejemplo de una guía con los datos de hoy. */
export function ejemploGuia(g: Guia): Linea[] {
  const f = EJEMPLOS[g.id];
  if (!f) throw new Error(`/docentes/: la guía ${g.id} no tiene ejemplo`);
  return f();
}

/** Lo que da el MCP de cada guía. */
export function guiasMcp() {
  return GUIAS.map((g) => ({ id: g.id, titulo: g.titulo, idea: g.idea, como_se_lee: g.pasos, errores_habituales: g.errores, ejemplo_con_los_datos_de_hoy: ejemploGuia(g).map(textoLinea), actividades: g.actividades }));
}

/** Las piezas de cálculo que comparte la guía de errores de /prensa/errores/ (`prensa-errores.ts`). */
export { serie, ultimo, n, nEu, f0, f1, unidad, linea, conUe, enT, enPeriodo, fuente };
