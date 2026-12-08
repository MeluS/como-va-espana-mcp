// Banderas pequeñas de España y de la Unión Europea, para que en gráficas, leyendas y
// lecturas se vea de un vistazo a quién corresponde cada línea, barra o punto.
// A este tamaño la de España va sin escudo y las doce estrellas de la UE son puntos.

export type FlagKind = 'es' | 'eu';

export const FLAG_W = 16;
export const FLAG_H = 11;

/** La bandera que corresponde a un rótulo: solo «España» y los nombres de la media europea. */
export function flagOf(label: string | null | undefined): FlagKind | null {
  const l = (label ?? '').trim().toLowerCase();
  if (l === 'españa') return 'es';
  if (l === 'ue' || l === 'ue-27' || l === 'unión europea' || l === 'media de la ue') return 'eu';
  return null;
}

const n = (v: number) => String(Math.round(v * 100) / 100);

/** El dibujo de la bandera en una caja de 16 × 11. */
export function flagArt(kind: FlagKind): string {
  if (kind === 'es') return '<rect width="16" height="11" fill="#AA151B"/><rect y="2.75" width="16" height="5.5" fill="#F1BF00"/>';
  let s = '<rect width="16" height="11" fill="#003399"/>';
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    s += `<circle cx="${n(8 + 3.55 * Math.sin(a))}" cy="${n(5.5 - 3.55 * Math.cos(a))}" r="0.72" fill="#FFCC00"/>`;
  }
  return s;
}

/** La bandera dentro de un SVG, con la esquina superior izquierda en (x, y) y un filo fino para que no se pierda sobre el fondo. */
export function flagSvg(kind: FlagKind, x: number, y: number, h = FLAG_H): string {
  const k = h / FLAG_H;
  return `<g class="flag-g" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${k === 1 ? '' : ` scale(${n(k)})`}">${flagArt(kind)}<rect x="0.25" y="0.25" width="15.5" height="10.5" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="0.5"/></g>`;
}

/** La bandera como elemento de texto (el dibujo lo pone la hoja de estilos). Es un adorno: el nombre va siempre al lado. */
export function flagHtml(kind: FlagKind | null): string {
  return kind ? `<i class="flag flag-${kind}" aria-hidden="true"></i>` : '';
}

/** El dibujo como dirección `data:` para la hoja de estilos. */
export function flagUri(kind: FlagKind): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 11">${flagArt(kind)}</svg>`;
  return `data:image/svg+xml,${svg.replace(/"/g, "'").replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}`;
}
