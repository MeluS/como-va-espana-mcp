// Los círculos del mapa de /terremotos/ y lo que se dice de ellos: igual al compilar que en el navegador.
import type { Idioma } from '../i18n/unidades';
import { punto, radio, vista, type Terremoto } from './terremotos-ign';

export interface Circulo { x: number; y: number; r: number; hoy: boolean; titulo: string }
/** Los que caben en el mapa, los grandes debajo para que no tapen a los pequeños. `leido`: la hora de la lista. */
export function circulos(lista: Terremoto[], leido: string, l: Idioma | 'es'): Circulo[] {
  const fin = Date.parse(leido);
  return [...lista].sort((a, b) => (b.mag ?? 0) - (a.mag ?? 0)).flatMap((x) => {
    const p = punto(x.lon, x.lat);
    if (!p) return [];
    const v = vista(x, l);
    return [{ x: Math.round(p[0] * 10) / 10, y: Math.round(p[1] * 10) / 10, r: radio(x.mag ?? 2), hoy: fin - Date.parse(x.t) <= 864e5, titulo: `${v.magnitud} · ${v.lugar} · ${v.fecha}, ${v.hora}` }];
  });
}
export const fueraDelMapa = (lista: Terremoto[]) => lista.filter((x) => !punto(x.lon, x.lat)).length;
/** El de más magnitud; si empatan, el último. */
export const elMayor = (lista: Terremoto[]): Terremoto | null => lista.reduce<Terremoto | null>((a, x) => (!a || (x.mag ?? 0) > (a.mag ?? 0) ? x : a), null);
