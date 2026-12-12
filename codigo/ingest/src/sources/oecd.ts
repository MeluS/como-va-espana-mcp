// Foro Internacional del Transporte de la OCDE: inversión en infraestructuras de transporte.
import { getText } from "../http.ts";
import { conEstado } from "../estado.ts";
import type { Point } from "../types.ts";

const URL = "https://sdmx.oecd.org/public/rest/data/OECD.ITF,DSD_INFRINV@DF_INFRINV,1.0/ESP.A.INV.EUR.RAIL+ROAD.V+Q?startPeriod=1995&format=csvfile";
// El servicio responde con error 500 a dos peticiones a la vez: se pide todo en una y se reparte.
let todo: Promise<Map<string, Point[]>> | undefined;

async function descargar(): Promise<Map<string, Point[]>> {
  // Además falla a rachas: se insiste con calma antes de darlo por caído.
  let csv = "";
  for (let i = 0; ; i++) {
    try { csv = await getText(i % 2 ? URL.replace("RAIL+ROAD", "") : URL); break; } catch (e) { if (i >= 3) throw e; await new Promise((r) => setTimeout(r, 20_000)); }
  }
  return leerInversionOCDE(csv);
}

export function leerInversionOCDE(csv: string): Map<string, Point[]> {
  const rows = csv.trim().split(/\r?\n/).map((l) => l.split(","));
  const head = rows[0];
  const col = (n: string) => { const i = head.indexOf(n); if (i < 0) throw new Error(`OCDE: falta la columna ${n}`); return i; };
  const [mode, price, t, v, mult] = [col("TRANSPORT_MODE"), col("PRICE_BASE"), col("TIME_PERIOD"), col("OBS_VALUE"), col("UNIT_MULT")];
  const status = col("OBS_STATUS");
  const secondary = head.indexOf("OBS_STATUS2");
  const out = new Map<string, Point[]>();
  for (const r of rows.slice(1)) {
    if (!/^\d{4}$/.test(r[t]) || !/^-?\d+(\.\d+)?$/.test(r[v])) continue;
    const key = `${r[mode]}.${r[price]}`;
    if (!out.has(key)) out.set(key, []);
    const point: Point = { t: r[t], v: (Number(r[v]) * 10 ** Number(r[mult] || 0)) / 1e6 };
    if (r[status] === "B" || r[secondary] === "B") point.obs_status_ocde = "B";
    const provisional = r[status] === "P" || r[secondary] === "P";
    out.get(key)!.push(conEstado(point, provisional ? "provisional" : undefined));
  }
  return out;
}

/**
 * Inversión anual de España en un modo de transporte (RAIL, ROAD, AIR, MAR), en millones de euros:
 * corrientes o, con `real`, a precios constantes de 2015 (el cálculo es de la OCDE).
 * Es lo que cada país comunica al Foro: obra nueva, ampliación, renovación y grandes reparaciones, sin el mantenimiento.
 */
export async function oecdInfra(mode: string, real = false): Promise<Point[]> {
  todo ??= descargar();
  const out = (await todo).get(`${mode}.${real ? "Q" : "V"}`) ?? [];
  if (out.length < 20) throw new Error(`OCDE ${mode}: solo ${out.length} años`);
  return out.sort((a, b) => (a.t < b.t ? -1 : 1));
}
