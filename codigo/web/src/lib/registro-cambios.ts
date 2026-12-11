// Registro de cambios de la web (/cambios/): lo que se ha ido añadiendo, con su fecha y en lenguaje para el público.
// Sale de data/registro-cambios/: `historico.json` (reconstruido el 2026-12-10 desde los PR publicados) y un fichero
// por cada PR que trae algo nuevo (`<rama-o-tema>.json`, con `entradas`), para que dos PR a la vez no choquen.
// La comprobación de cada PR está en web/scripts/registro-cambios.mjs; las reglas, en CLAUDE.md.
import fs from 'node:fs';
import path from 'node:path';
import { CALENDARIO, hoyHistorias } from './historias';

export type TipoCambio = 'seccion' | 'datos' | 'herramienta' | 'mcp' | 'chat' | 'diseno' | 'mejora' | 'difusion';
export type Cambio = { fecha: string; tipo: TipoCambio; titulo: string; texto?: string; enlace?: string };

/** Nombre de cada tipo (en la etiqueta) y de su filtro. El orden es el de los filtros. */
export const TIPOS: Record<TipoCambio, { nombre: string; filtro: string }> = {
  seccion: { nombre: 'Sección nueva', filtro: 'Secciones' },
  datos: { nombre: 'Datos nuevos', filtro: 'Datos' },
  herramienta: { nombre: 'Herramienta', filtro: 'Herramientas' },
  mcp: { nombre: 'MCP', filtro: 'MCP' },
  chat: { nombre: 'Chat', filtro: 'Chat' },
  diseno: { nombre: 'Diseño', filtro: 'Diseño' },
  mejora: { nombre: 'Mejora', filtro: 'Mejoras' },
  difusion: { nombre: 'Avisos y redes', filtro: 'Avisos y redes' },
};

const DIR = path.join(path.resolve(process.env.DATA_DIR ?? '../data'), 'registro-cambios');
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

let cache: Cambio[] | null = null;

/** Todos los cambios, del más reciente al más antiguo. Un fichero mal escrito rompe la compilación con su motivo. */
export function loadCambios(): Cambio[] {
  if (cache) return cache;
  const ficheros = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort() : [];
  // Los ficheros de cada PR van antes que el histórico: dentro de un mismo día, lo último que se añadió, arriba.
  ficheros.sort((a, b) => Number(a === 'historico.json') - Number(b === 'historico.json'));
  const todos: (Cambio & { orden: number })[] = [];
  for (const f of ficheros) {
    const d = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    for (const e of d.entradas ?? []) {
      const fallo = !FECHA.test(e.fecha ?? '') ? 'fecha' : !(e.tipo in TIPOS) ? 'tipo' : !e.titulo?.trim() ? 'titulo' : e.enlace && !/^(\/|https:\/\/)/.test(e.enlace) ? 'enlace' : null;
      if (fallo) throw new Error(`registro-cambios/${f}: entrada «${e.titulo ?? '?'}» con ${fallo} no válido.`);
      todos.push({ fecha: e.fecha, tipo: e.tipo, titulo: e.titulo.trim(), ...(e.texto ? { texto: e.texto.trim() } : {}), ...(e.enlace ? { enlace: e.enlace } : {}), orden: todos.length });
    }
  }
  // Las historias con datos que salen solas cada lunes (src/lib/historias.ts) se apuntan el día que se publican.
  for (const h of CALENDARIO.filter((x) => x.desde > '2026-12-10' && x.desde <= hoyHistorias())) {
    todos.push({ fecha: h.desde, tipo: 'datos', titulo: `Historia con datos de la semana: ${h.tema[0].toLowerCase()}${h.tema.slice(1)}`, texto: 'Dos datos, uno frente al otro, en las ciudades de más de 50.000 habitantes, con una gráfica para buscar la tuya.', enlace: `/historias/${h.id}/`, orden: todos.length });
  }
  todos.sort((a, b) => b.fecha.localeCompare(a.fecha) || a.orden - b.orden);
  cache = todos.map(({ orden, ...c }) => c);
  return cache;
}

/** Los cambios agrupados por día, del más reciente al más antiguo. */
export function cambiosPorDia(lista = loadCambios()): { fecha: string; cambios: Cambio[] }[] {
  const dias: { fecha: string; cambios: Cambio[] }[] = [];
  for (const c of lista) {
    if (dias.at(-1)?.fecha !== c.fecha) dias.push({ fecha: c.fecha, cambios: [] });
    dias.at(-1)!.cambios.push(c);
  }
  return dias;
}
