import { execFileSync } from 'node:child_process';
import path from 'node:path';

type Valor = { inicio: number; fin: number; cambio: number };
type Ventana = {
  desde: number; hasta: number; faltan: string[]; lectura?: string; hallazgo?: string;
  filas: Record<string, { valores: Valor[]; avisos: string[] }>;
};
type Edicion = { conclusion: string; explicacion: string; matiz: string; fecha: string; periodo: string; avisos: string[] };
export type Cruce = Edicion & {
  archivado?: boolean;
  descubrimiento?: {
    regla: 'trayectorias'|'posiciones'; criterio: string; paises_completos: number;
    etiquetas: string[]; definiciones: string[];
    serie: { ano: number; ES: number[]; EU27_2020: number[] }[];
  };
  tipo: string; ediciones: number;
  id: string; href: string; tema: string; pregunta: string; titular: string; periodo: string;
  hasta: number; comparacion: string; reciente: string; unidad: string; unidad_cambio: string;
  operacion: string; formula: string; limite: string; senales: string[]; avisos: string[];
  fuentes: { nombre: string; id: string; unidad: string; serie: string; url: string; }[];
  ventanas: Ventana[];
};
type Informe = { historial: Record<string, Edicion[]>; fichas: Cruce[]; destacada: string | null; metodo: string; paises: Record<string, string>;
  investigacion: { indicadores: number; pares: number; seleccionados: string[]; descartes: Record<string,number> };
  sin_datos: {id: string; pregunta: string}[] };
let cache: Informe;
export function cruces(): Informe {
  return cache ??= JSON.parse(execFileSync('python3', [path.resolve('../ingest/scripts/agente_cruces.py')],
    {encoding:'utf8', maxBuffer: 8 * 1024 * 1024}));
}
export const destacado = () => cruces().fichas.find(f => f.id === cruces().destacada);
export const formato = (x: number, signo=false) => x.toLocaleString('es-ES', {
  maximumFractionDigits: 3, signDisplay: signo ? 'exceptZero' : 'auto',
});
