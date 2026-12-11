// «España desde que naciste»: la cuenta, sin acceso a ficheros, para que la hagan igual la página (en el navegador) y
// el servidor MCP (`desde_que_naciste`). Los datos salen de /desde-que-naciste/datos.json (lib/naciste.ts).
// Reglas: cada cifra va con su periodo; si la serie empieza después del año pedido se usa su primer dato y se dice;
// los euros de antes se pasan a euros de hoy con el IPC; nunca se rellena un año que la fuente no tiene.
import { fmtNumber, periodOf, datoAntiguo, etiquetaPeriodo } from './format';

export type NacPunto = { t: string; v: number };
export type NacIndicador = {
  id: string; nombre: string; grupo: string; unidad: string; decimales: number; moment?: string;
  /** Plantillas de la frase: «{v}» es la cifra. */
  antes: string; ahora: string;
  better: 'up' | 'down' | 'neutral'; delta: 'pct' | 'pp';
  /** La cifra va en euros corrientes y se pasa a euros de hoy con el IPC. */
  euros?: boolean;
  /** La plantilla ya dice la unidad: en la frase va el número solo. */
  frase_sin_unidad?: boolean;
  fuente: string; enlace: string;
  /** Un punto por año: el último que la fuente da de ese año. */
  anual: Record<string, NacPunto>;
  ultimo: NacPunto & { estado?: string };
  ruptura?: { ano: number; texto: string };
};
export type NacDatos = {
  generado: string;
  desde: number; hasta: number;
  ipc: { factores: Record<string, number>; mes: string; ultimo: string; fuente: string };
  grupos: string[];
  indicadores: NacIndicador[];
};

export type NacFila = {
  id: string; nombre: string; grupo: string;
  antes: { periodo: string; etiqueta: string; t: string; valor: number; cifra: string; texto: string; primer_dato?: string; pesetas?: string };
  ahora: { periodo: string; etiqueta: string; t: string; valor: number; cifra: string; texto: string; antiguedad?: string; estado?: string };
  antes_en_euros_de_hoy?: { valor: number; texto: string; nota: string };
  cambio: { texto: string; tono: 'bien' | 'mal' | 'neutro' };
  frase: string;
  ruptura?: string;
  fuente: string; enlace: string;
};

const PESETAS = 166.386;

/** «38,9 millones», «12.587.743», «1.221 €», «16,1 %», «76,9 años». */
export function cifra(v: number, unidad: string, dec: number): string {
  const abs = Math.abs(v);
  if (/^(personas|pensiones|contratos|oficinas|turismos|viviendas)/.test(unidad)) {
    if (abs >= 1e6) return fmtNumber(v / 1e6, 1) === '1,0' ? '1 millón' : `${fmtNumber(v / 1e6, 1)} millones`;
    return fmtNumber(v, 0);
  }
  if (unidad.startsWith('€')) {
    const d = abs >= 1000 ? 0 : abs >= 100 && Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2;
    return `${fmtNumber(v, d)} ${unidad}`.replace(' €/mes', ' € al mes');
  }
  if (unidad === '%' || unidad.startsWith('% ')) return `${fmtNumber(v, Math.min(dec, 1))} %`;
  if (unidad === 'hijos') return fmtNumber(v, 2);
  if (unidad === 'km') return `${fmtNumber(v, 0)} km`;
  return `${fmtNumber(v, Math.min(dec, 1))}${unidad ? ` ${unidad}` : ''}`;
}

function cambioTexto(i: NacIndicador, a: number, b: number, factor: number | null): NacFila['cambio'] {
  const ref = i.euros && factor ? a * factor : a;
  let texto: string;
  if (i.delta === 'pp') {
    const d = b - a;
    texto = Math.abs(d) < 0.05 ? 'igual' : `${d > 0 ? '+' : '−'}${fmtNumber(Math.abs(d), 1)} puntos`;
  } else {
    const r = b / ref;
    texto = r >= 1.995 ? `×${fmtNumber(r, r >= 10 ? 0 : 1)}` : `${r >= 1 ? '+' : '−'}${fmtNumber(Math.abs(r - 1) * 100, 0)} %`;
    if (i.euros && factor) texto += ' descontando la inflación';
  }
  const sube = b > ref;
  const tono = i.better === 'neutral' || Math.abs(b - ref) / Math.max(Math.abs(ref), 1e-9) < 0.005 ? 'neutro' : (sube === (i.better === 'up') ? 'bien' : 'mal');
  return { texto, tono };
}

/** «Erais 38,9 millones de habitantes. Hoy sois 49,9 millones.» */
function frase(i: NacIndicador, antes: number, primerAno: string | null): string {
  const f = (v: number) => (i.frase_sin_unidad ? fmtNumber(v, Math.min(i.decimales, 1)) : cifra(v, i.unidad, i.decimales));
  const a = i.antes.replace('{v}', f(antes)).replace(/(millones|millón) (?!de )/, '$1 de ');
  const b = i.ahora.replace('{v}', f(i.ultimo.v));
  return `${primerAno ? `En ${primerAno}, primer año con dato: ${a.charAt(0).toLowerCase()}${a.slice(1)}` : a} ${b}`;
}

/** El año más antiguo con dato de la serie a partir de `ano`, o el primero que tenga si empieza después. */
function puntoDe(i: NacIndicador, ano: number): { p: NacPunto; primero: boolean } | null {
  const anos = Object.keys(i.anual).map(Number).sort((x, y) => x - y);
  if (!anos.length) return null;
  if (i.anual[String(ano)]) return { p: i.anual[String(ano)], primero: false };
  const despues = anos.find((y) => y > ano);
  if (despues === undefined) return null;
  return { p: i.anual[String(despues)], primero: true };
}

/** Lo que ha cambiado España desde `ano`, dato a dato. */
export function desdeQueNaciste(D: NacDatos, ano: number, hoy: Date = new Date()) {
  const filas: NacFila[] = [];
  for (const i of D.indicadores) {
    const r = puntoDe(i, ano);
    if (!r) continue;
    const { p, primero } = r;
    // Si la serie empieza después y ese primer dato es del mismo año que el último, no hay nada que comparar.
    if (p.t.slice(0, 4) >= i.ultimo.t.slice(0, 4)) continue;
    const anoP = p.t.slice(0, 4);
    const factor = i.euros ? D.ipc.factores[anoP] ?? null : null;
    const antes = cifra(p.v, i.unidad, i.decimales);
    const ahora = cifra(i.ultimo.v, i.unidad, i.decimales);
    const perA = periodOf({ moment: i.moment }, p.t);
    const perB = periodOf({ moment: i.moment }, i.ultimo.t);
    const fila: NacFila = {
      id: i.id, nombre: i.nombre, grupo: i.grupo,
      antes: { periodo: perA, etiqueta: periodOf({ moment: i.moment }, p.t, true), t: p.t, valor: p.v, cifra: antes, texto: `${antes} (${perA})`,
        ...(primero ? { primer_dato: `La serie empieza en ${anoP}: es su primer dato.` } : {}),
        ...(i.euros && Number(anoP) < 2002 ? { pesetas: `${fmtNumber(Math.round(p.v * PESETAS), 0)} pesetas` } : {}) },
      ahora: { periodo: perB, etiqueta: etiquetaPeriodo({ moment: i.moment }, i.ultimo.t, hoy), t: i.ultimo.t, valor: i.ultimo.v, cifra: ahora, texto: `${ahora} (${perB})`,
        ...(datoAntiguo(i.ultimo.t, hoy) ? { antiguedad: `Dato de ${perB}: es el último que ha publicado la fuente.` } : {}),
        ...(i.ultimo.estado ? { estado: i.ultimo.estado } : {}) },
      cambio: cambioTexto(i, p.v, i.ultimo.v, factor),
      frase: frase(i, p.v, primero ? anoP : null),
      fuente: i.fuente, enlace: i.enlace,
    };
    if (factor && factor > 1.001) {
      const hoyV = p.v * factor;
      fila.antes_en_euros_de_hoy = { valor: Math.round(hoyV * 100) / 100, texto: cifra(hoyV, i.unidad, i.decimales), nota: `Con la subida de precios (IPC) de ${D.ipc.mes} de ${anoP} a ${D.ipc.mes} de ${D.ipc.ultimo.slice(0, 4)}: ×${fmtNumber(factor, 2)}.` };
    }
    if (i.ruptura && Number(anoP) < i.ruptura.ano) fila.ruptura = i.ruptura.texto;
    filas.push(fila);
  }
  const ultimoAno = Number(D.ipc.ultimo.slice(0, 4));
  const factorIpc = D.ipc.factores[String(ano)] ?? null;
  return {
    ano, edad: hoy.getFullYear() - ano,
    precios: factorIpc ? { factor: factorIpc, texto: `Los precios se han multiplicado por ${fmtNumber(factorIpc, 2)} desde ${D.ipc.mes} de ${ano} hasta ${D.ipc.mes} de ${ultimoAno} (IPC del INE): lo que costaba 100 € cuesta hoy ${fmtNumber(100 * factorIpc, 0)} €.` } : null,
    filas,
  };
}

/** Años que se pueden pedir: desde el primero con algún dato hasta el año anterior al último. */
export const anosValidos = (D: NacDatos) => ({ desde: D.desde, hasta: D.hasta });
