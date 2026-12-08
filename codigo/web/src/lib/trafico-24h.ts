// Fallecidos en carretera en lo que va de año, del cuadro diario a 24 horas de la DGT (vías interurbanas, provisional).
// Lo escribe ingest/scripts/dgt_24h.py en data/trafico/fallecidos-24h.json. Lo comparten la ficha de `muertes-trafico`,
// la de cada comunidad y provincia y el MCP, así que no lee ficheros: solo pone las cifras en palabras.
import { fmtNumber, periodLabel } from './format';

/** [año anterior, este año], en el mismo periodo del 1 de enero a `hasta`. */
type Par = [number, number];
export type Cifras24h = { siniestros: Par; fallecidos: Par; heridos: Par };
export type Trafico24h = {
  updated_at: string; hasta: string; anio: number; anterior: number; fuente: string; url: string; url_provincias: string;
  que_es: string; aviso: string; espana: Cifras24h;
  ccaa: Record<string, Cifras24h & { nombre: string }>; prov: Record<string, Cifras24h & { nombre: string }>;
};

export type Trafico24hFila = {
  hasta: string; periodo: string; fallecidos: number; fallecidos_anterior: number; siniestros: number; siniestros_anterior: number;
  heridos_hospitalizados: number; heridos_hospitalizados_anterior: number; diferencia: number; texto: string;
};

/** «63 menos que», «11 más que», «los mismos que». */
function frente(a: number, b: number): string {
  const d = b - a;
  return d === 0 ? 'los mismos que' : `${fmtNumber(Math.abs(d), 0)} ${d < 0 ? 'menos' : 'más'} que`;
}

/** Las cifras de España (sin nivel), de una comunidad o de una provincia, en palabras. */
export function trafico24hDe(d: Trafico24h | null | undefined, nivel?: 'ccaa' | 'prov', codigo?: string): Trafico24hFila | null {
  if (!d) return null;
  const x = nivel ? d[nivel]?.[codigo ?? ''] : d.espana;
  if (!x) return null;
  const periodo = `del 1 de enero al ${periodLabel(d.hasta)}`;
  const [f0, f1] = x.fallecidos;
  return {
    hasta: d.hasta, periodo,
    fallecidos: f1, fallecidos_anterior: f0, siniestros: x.siniestros[1], siniestros_anterior: x.siniestros[0],
    heridos_hospitalizados: x.heridos[1], heridos_hospitalizados_anterior: x.heridos[0], diferencia: f1 - f0,
    texto: `${fmtNumber(f1, 0)} ${f1 === 1 ? 'fallecido' : 'fallecidos'} en vías interurbanas a 24 horas ${periodo}, ${frente(f0, f1)} en el mismo periodo de ${d.anterior} (${fmtNumber(f0, 0)}); datos provisionales de la DGT`,
  };
}
