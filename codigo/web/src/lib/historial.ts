// Historial de publicación de cada indicador (data/historial/<id>.json, lo escribe ingest/scripts/historial.py):
// qué periodos llegaron y qué cifras cambió la fuente, y cuándo. Sirve para ver cómo estaba un dato un día concreto.
import fs from 'node:fs';
import path from 'node:path';
import { serieEnFecha } from './historial-calc';
export { serieEnFecha };

import type { Historial } from './historial-calc';
export type { Evento, Historial } from './historial-calc';

const DATA_DIR = path.resolve(process.env.DATA_DIR ?? '../data');

export function loadHistorial(id: string): Historial | null {
  const p = path.join(DATA_DIR, 'historial', `${id}.json`);
  return fs.existsSync(p) ? (JSON.parse(fs.readFileSync(p, 'utf8')) as Historial) : null;
}

/** Las revisiones de la fuente (no los cambios de método de la propia web), de la más reciente a la más antigua. */
export const revisionesDe = (h: Historial | null) => (h?.eventos ?? []).filter((e) => e.revisados?.length && e.origen !== 'web').reverse();
