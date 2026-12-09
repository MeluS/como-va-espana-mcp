// «Tu recibo de impuestos»: lo que se paga por un sueldo (la retención del IRPF y la cotización a la Seguridad Social del
// trabajador y de la empresa) y en qué se gasta cada euro, repartido como el gasto de todas las administraciones públicas
// del último año de la IGAE (`data/impuestos/gasto-funciones.json`, de `ingest/scripts/cofog_igae.py`). Lo usan la página
// /calculadoras/recibo-de-impuestos/ (en el navegador) y el servidor MCP, para que den lo mismo.
import { sueldoNeto, cotizacionEmpresa } from './nomina.ts';
import type { EntradaNomina } from './nomina.ts';

export interface Funcion { id: string; nombre: string; cofog: string[]; millones: number; pct: number }
export interface Reparto { periodo: string; estado: string; fuente: string; source_url: string; actualizado_fuente: string | null; total_millones: number; funciones: Funcion[] }

const r2 = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;

/** El recibo de un sueldo bruto anual: lo pagado y su reparto por funciones, que suma exactamente el total. */
export function reciboImpuestos(e: EntradaNomina, reparto: Reparto) {
  const nomina = sueldoNeto(e);
  const empresa = cotizacionEmpresa(nomina.bruto, !!e.temporal, e.baseMaxima);
  const irpf = nomina.retencion.importe;
  const trabajador = nomina.cotizacion.total;
  const total = r2(irpf + trabajador + empresa.total);
  const coste = r2(nomina.bruto + empresa.total);
  // Euros enteros por función que suman el total redondeado (los restos, a las que más perdieron al redondear).
  const entero = Math.round(total);
  const exactos = reparto.funciones.map((f) => (entero * f.millones) / reparto.total_millones);
  const euros = exactos.map(Math.floor);
  let falta = entero - euros.reduce((a, b) => a + b, 0);
  exactos.map((x, i) => [x - Math.floor(x), i] as const).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (falta > 0) { euros[i]++; falta--; } });
  const pct = (v: number, de: number) => (de > 0 ? Math.round((v / de) * 1000) / 10 : 0);
  return {
    bruto: nomina.bruto, neto: nomina.neto, coste, total,
    irpf: { importe: irpf, tipo: nomina.retencion.tipo, exento: nomina.retencion.exento },
    cotizacion: { trabajador, empresa: empresa.total, tipoTrabajador: nomina.cotizacion.tipo, tipoEmpresa: empresa.tipo },
    /** Lo que ve el trabajador en su nómina (IRPF y su cotización) y lo que paga aparte la empresa. */
    enNomina: r2(irpf + trabajador),
    pctCoste: pct(total, coste),
    partes: { irpf: pct(irpf, total), trabajador: pct(trabajador, total), empresa: pct(empresa.total, total) },
    funciones: reparto.funciones.map((f, i) => ({ id: f.id, nombre: f.nombre, euros: euros[i], pct: f.pct })),
  };
}
