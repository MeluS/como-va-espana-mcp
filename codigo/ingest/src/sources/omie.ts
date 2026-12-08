// OMIE (operador del mercado ibérico de electricidad): precio horario del mercado diario.
// Publica un ZIP por año cerrado y un fichero por día para los años recientes.
import { get, getText } from "../http.ts";
import { unzip } from "../zip.ts";
import type { Point } from "../types.ts";

const LIST =
  "https://www.omie.es/es/file-access-list?parents%5B0%5D=/&parents%5B1%5D=Mercado%20Diario&parents%5B2%5D=1.%20Precios&dir=Precios%20horarios%20del%20mercado%20diario%20en%20Espa%C3%B1a&realdir=marginalpdbc";
const file = (name: string) => `https://www.omie.es/es/file-download?parents%5B0%5D=marginalpdbc&filename=${name}`;

const horaMadrid = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", hourCycle: "h23" });
const HORA = 3_600_000;

function medianocheMadrid(utc: number): number {
  return utc - Number(horaMadrid.format(utc)) * HORA;
}

/** Un fichero marginalpdbc por día de entrega: año, mes, día, periodo, precio de Portugal y precio de España. */
export function mediaDiariaOmie(fecha: string, texto: string): Point {
  const utc = Date.parse(`${fecha}T00:00:00Z`);
  const horas = (medianocheMadrid(utc + 24 * HORA) - medianocheMadrid(utc)) / HORA;
  const esperados = horas * (fecha >= "2025-10-01" ? 4 : 1);
  let centimos = 0;
  let periodos = 0;
  for (const linea of texto.split(/\r?\n/)) {
    const c = linea.split(";");
    if (!/^\d{4}$/.test(c[0])) continue;
    const dia = `${c[0]}-${c[1].padStart(2, "0")}-${c[2].padStart(2, "0")}`;
    if (dia !== fecha || Number(c[3]) !== ++periodos || !/^-?\d+(?:\.\d{1,2})?$/.test(c[5])) {
      throw new Error(`OMIE: periodo o precio español incoherente en ${fecha}`);
    }
    centimos += Math.round(Number(c[5]) * 100);
  }
  if (periodos !== esperados) throw new Error(`OMIE: ${fecha} contiene ${periodos} de ${esperados} periodos`);
  return { t: fecha, v: centimos / (100 * periodos) };
}

/** El ZIP puede conservar más de una versión de un mismo día. Solo cuenta la última. */
function ultimaVersion(nombres: string[]) {
  const dias = new Map<string, { nombre: string; version: number }>();
  for (const nombre of nombres) {
    const m = /(?:^|\/)marginalpdbc_(\d{4})(\d{2})(\d{2})\.(\d+)$/.exec(nombre);
    if (!m) continue;
    const fecha = `${m[1]}-${m[2]}-${m[3]}`;
    const version = Number(m[4]);
    if (version > (dias.get(fecha)?.version ?? 0)) dias.set(fecha, { nombre, version });
  }
  return dias;
}

/** Precio medio diario de la zona española del mercado peninsular (€/MWh), con la precisión del fichero de mercado. */
export async function omie(prev: Point[]): Promise<Point[]> {
  const html = await getText(LIST);
  const names = [...new Set([...html.matchAll(/filename=(marginalpdbc_\d{4}(?:\d{4}\.\d+|\.zip))/g)].map((m) => m[1]))];
  if (!names.length) throw new Error("OMIE: la lista de ficheros viene vacía");
  const precios = new Map(prev.map((p) => [p.t, p]));
  const last = prev.at(-1)?.t ?? "";

  for (const z of names.filter((n) => n.endsWith(".zip"))) {
    if (last >= `${z.slice(13, 17)}-12-31`) continue;
    const buf = Buffer.from(await (await get(file(z))).arrayBuffer());
    const miembros = new Map(unzip(buf).map((f) => [f.name, f.data]));
    for (const [fecha, { nombre }] of ultimaVersion([...miembros.keys()])) {
      precios.set(fecha, mediaDiariaOmie(fecha, miembros.get(nombre)!.toString("latin1")));
    }
  }
  const queue = [...ultimaVersion(names)].filter(([fecha, info]) => !precios.has(fecha) || info.version > 1);
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let entrada; (entrada = queue.shift()); ) {
      const [fecha, { nombre }] = entrada;
      precios.set(fecha, mediaDiariaOmie(fecha, await getText(file(nombre), "latin1")));
    }
  }));
  return [...precios.values()].sort((a, b) => a.t.localeCompare(b.t));
}
