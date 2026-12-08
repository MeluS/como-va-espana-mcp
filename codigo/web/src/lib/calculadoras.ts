// Las cuentas de /calculadoras/ ya preparadas: los factores de la inflación, el euríbor, el metro cuadrado y el
// salario medio. Las usan la página (que hace la cuenta en el navegador) y el servidor MCP (/mcp-datos/calculadoras.json),
// para que las dos den lo mismo.
import { loadCatalog, loadSeries } from './data';
import { marcaUltimo } from './serie-origen';
import { readData } from './data';
import { EJERCICIO, type Deciles } from './nomina';

export function datosCalculadoras() {
  const cat = loadCatalog();
  const get = (id: string) => cat.find((i) => i.id === id);
  const pts = (id: string) => (get(id) ? loadSeries(id).points : []);

  // Inflación: con la variación anual de cada mes se encadenan los años, siempre en el mismo mes.
  const ipcInd = get('ipc-general');
  const ipcSerie = ipcInd ? loadSeries(ipcInd.id) : null;
  const ipc = ipcSerie?.points ?? [];
  const ipcEstado = ipcSerie && ipcInd ? marcaUltimo(ipcInd, ipcSerie) : null;
  const ipcLast = ipc[ipc.length - 1];
  const month = ipcLast?.t.slice(5, 7);
  const sameMonth = ipc.filter((p) => p.t.slice(5, 7) === month);
  // factor[año] = por cuánto se han multiplicado los precios desde ese mes de ese año hasta el último dato.
  const factors: Record<string, number> = {};
  let acc = 1;
  for (let k = sameMonth.length - 1; k >= 1; k--) {
    if (Number(sameMonth[k].t.slice(0, 4)) - Number(sameMonth[k - 1].t.slice(0, 4)) !== 1) break;
    acc *= 1 + sameMonth[k].v / 100;
    factors[sameMonth[k - 1].t.slice(0, 4)] = Math.round(acc * 100000) / 100000;
  }
  const years = Object.keys(factors).sort();
  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const monthName = month ? MONTHS[Number(month) - 1] : '';
  const lastYear = ipcLast?.t.slice(0, 4);
  const defYear = years.includes(String(Number(lastYear) - 10)) ? String(Number(lastYear) - 10) : years[0];

  // Hipoteca: el euríbor de ahora, el de hace un año y los extremos desde 2000.
  const eur = pts('euribor-12m');
  const eurLast = eur[eur.length - 1];
  const eurPrev = eur.find((p) => p.t === `${Number(eurLast?.t.slice(0, 4)) - 1}${eurLast?.t.slice(4)}`) ?? null;
  const since = eur.filter((p) => p.t >= '2000-01');
  const eurMax = since.reduce((m, p) => (p.v > m.v ? p : m), since[0]);
  const eurMin = since.reduce((m, p) => (p.v < m.v ? p : m), since[0]);

  // Años de sueldo: precio del metro cuadrado y salario medio de cada año.
  const m2 = pts('precio-vivienda-m2');
  const m2Last = m2[m2.length - 1];
  const sal = pts('salario-medio');
  const salLast = sal[sal.length - 1];
  const SURFACE = 90;
  const m2Year = (y: string) => { const q = m2.filter((p) => p.t.startsWith(y)); return q.length ? q.reduce((s, p) => s + p.v, 0) / q.length : null; };
  const ratio = sal.map((p) => { const v = m2Year(p.t); return v ? { t: p.t, v: Math.round(((v * SURFACE) / p.v) * 100) / 100 } : null; }).filter((p): p is { t: string; v: number } => !!p);
  const ratioLast = ratio[ratio.length - 1];
  const ratioMax = ratio.reduce((m, p) => (p.v > m.v ? p : m), ratio[0]);
  const ratioMin = ratio.reduce((m, p) => (p.v < m.v ? p : m), ratio[0]);
  // Sueldo neto: los deciles de salarios del INE (EPA) que guarda cada noche ingest/scripts/nomina.py.
  const nominaDatos = readData<{ deciles: Deciles & { fuente: string; fuente_url: string; que_es: string } | null }>('trabajo/nomina.json');
  const deciles = nominaDatos?.deciles ?? null;
  const cfg = {
    nomina: { ejercicio: EJERCICIO, deciles },
    factors, month: monthName, last: ipcLast?.t ?? '', ipcEstado,
    euribor: eurLast?.v ?? 0, euriborPrev: eurPrev?.v ?? null, euriborMax: eurMax?.v ?? null, euriborMin: eurMin?.v ?? null,
    m2: m2Last?.v ?? 0, salary: salLast?.v ?? 0,
  };
  return { ipc, ipcLast, factors, years, monthName, lastYear, defYear, eur, eurLast, eurPrev, eurMax, eurMin, m2, m2Last, sal, salLast, SURFACE, ratio, ratioLast, ratioMax, ratioMin, deciles, cfg };
}
