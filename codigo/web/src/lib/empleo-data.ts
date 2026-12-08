// Lee data/empleo/municipios.json (solo al construir la web).
import { readData } from './data';
import { empleoDe, type EmpleoCrudo, type EmpleoMeta, type EmpleoMuni } from './empleo';

type Fichero = EmpleoMeta & { updated_at: string; fuente: string; fuente_url: string; paro: EmpleoMeta['paro'] & { columnas: string[] }; contratos: EmpleoMeta['contratos'] & { columnas: string[] }; municipios: Record<string, EmpleoCrudo> };

let cache: Fichero | null | undefined;
export function loadEmpleo(): Fichero | null {
  if (cache === undefined) cache = readData<Fichero>('empleo/municipios.json') ?? null;
  return cache;
}
export const empleoMeta = (): EmpleoMeta | null => { const f = loadEmpleo(); return f ? { paro: { periodo: f.paro.periodo, anterior: f.paro.anterior, espana: f.paro.espana }, contratos: { periodo: f.contratos.periodo, anterior: f.contratos.anterior } } : null; };
export function empleoMuni(code: string): EmpleoMuni | null {
  const f = loadEmpleo();
  return f ? empleoDe(f.municipios[code], f) : null;
}
