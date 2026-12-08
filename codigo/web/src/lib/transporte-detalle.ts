// Detalle del último mes por aeropuerto (AENA) y por autoridad portuaria (Puertos del Estado). Lo escriben
// ingest/scripts/aeropuertos_aena.py y puertos.py en data/transporte/. Lo comparten las fichas de los indicadores y el
// MCP, así que no lee ficheros: solo ordena las filas y pone las cifras en palabras.
import { fmtNumber, periodLabel } from './format';

export type Aeropuertos = {
  updated_at: string; mes: string; estado?: string; fuente: string; url: string;
  aeropuertos: { aeropuerto: string; provincia: string; codigo_provincia: string; pasajeros: number; variacion_anual_pct?: number | null; serie?: { t: string; v: number }[] }[];
};
export type Puertos = {
  updated_at: string; mes: string; fuente: string; url: string;
  autoridades_portuarias: { autoridad_portuaria: string; provincia: string; codigo_provincia: string; mercancias_toneladas: number; pasajeros?: number; cruceristas?: number; mercancias_variacion_anual_pct?: number }[];
};

export const AEROPUERTOS_IDS = ['pasajeros-aeropuertos'];
export const PUERTOS_IDS = ['mercancias-puertos', 'pasajeros-puertos', 'cruceristas'];

/** Campo de cada indicador de puertos en el fichero de detalle. */
export const CAMPO_PUERTO: Record<string, 'mercancias_toneladas' | 'pasajeros' | 'cruceristas'> = {
  'mercancias-puertos': 'mercancias_toneladas', 'pasajeros-puertos': 'pasajeros', cruceristas: 'cruceristas',
};

const n = (v: number) => fmtNumber(v, 0);

/** Nombre del aeropuerto como en los carteles: AENA lo da en mayúsculas. */
export function nombreAeropuerto(s: string): string {
  const menor = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y']);
  return s.toLowerCase()
    .replace(/[\p{L}]+/gu, (w, i, todo: string) => (/\p{L} $/u.test(todo.slice(Math.max(0, i - 2), i)) && menor.has(w) ? w : w[0].toUpperCase() + w.slice(1)))
    .replace(/\bFgl\b/, 'F.G.L.')
    .replace(/\s*\/\s*helipuerto/i, ' (helipuerto)');
}

export function aeropuertosDe(d: Aeropuertos | null | undefined, provincia?: string) {
  if (!d) return null;
  const filas = d.aeropuertos.filter((a) => !provincia || a.codigo_provincia === provincia);
  if (!filas.length) return null;
  const periodo = periodLabel(d.mes);
  return {
    mes: d.mes, periodo, estado: d.estado ?? 'definitivo',
    aeropuertos: filas.map((a, i) => ({
      puesto: i + 1, aeropuerto: nombreAeropuerto(a.aeropuerto), provincia: a.provincia, codigo_provincia: a.codigo_provincia,
      pasajeros: a.pasajeros, variacion_anual_pct: a.variacion_anual_pct ?? null,
      texto: `${nombreAeropuerto(a.aeropuerto)}: ${n(a.pasajeros)} pasajeros en ${periodo}${a.variacion_anual_pct != null ? ` (${a.variacion_anual_pct >= 0 ? '+' : ''}${fmtNumber(a.variacion_anual_pct, 1)} % en un año)` : ''}`,
    })),
    fuente: d.fuente, url_fuente: d.url,
  };
}

export function puertosDe(d: Puertos | null | undefined, id: string, provincia?: string) {
  const campo = CAMPO_PUERTO[id];
  if (!d || !campo) return null;
  const filas = d.autoridades_portuarias.filter((a) => (a[campo] ?? 0) > 0 && (!provincia || a.codigo_provincia === provincia))
    .sort((a, b) => (b[campo] ?? 0) - (a[campo] ?? 0));
  if (!filas.length) return null;
  const periodo = periodLabel(d.mes);
  const unidad = campo === 'mercancias_toneladas' ? 'toneladas de mercancías' : campo === 'pasajeros' ? 'pasajeros' : 'cruceristas';
  return {
    mes: d.mes, periodo,
    autoridades_portuarias: filas.map((a, i) => ({
      puesto: i + 1, autoridad_portuaria: a.autoridad_portuaria, provincia: a.provincia, codigo_provincia: a.codigo_provincia,
      valor: a[campo] as number, unidad,
      ...(campo === 'mercancias_toneladas' && a.mercancias_variacion_anual_pct != null ? { variacion_anual_pct: a.mercancias_variacion_anual_pct } : {}),
      texto: `${a.autoridad_portuaria}: ${n(a[campo] as number)} ${unidad} en ${periodo}`,
    })),
    fuente: d.fuente, url_fuente: d.url,
  };
}
