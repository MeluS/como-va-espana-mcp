// Textos del mapa interactivo (src/scripts/mapa-app.ts), sin código de página: los importa también la versión en otras
// lenguas (src/i18n/paginas/mapa.ts), que los manda en data-t junto con los nombres de comunidades y provincias.
import type { LegendLab } from '../lib/choro';

type Niv<T> = { ccaa: T; prov: T; muni: T };
export type TextosMapa = {
  /** Listas que pide el mapa: la de datos, la de fichas y la de lugares, en esta lengua. */
  urlDatos: string; urlFichas: string; urlLugares: string;
  noEstilos: string; noMapa: string; nivel: Niv<[string, string]>; quienes: Niv<string>; lugar: Niv<string>;
  oMas: string; oMenos: string; enPct: string; enU: string; ultimoPublicado: string; fuente: string; verVivienda: string; viviendaHref: string;
  sinDato: string; masAlto: string; masBajo: string; punto: [string, string]; difMas: string; difMenos: string; igual: string; noPublica: string;
  verFicha: string; noPorNivel: string; total: string; ningunDato: string; buscaEntre: string; dosLetras: string; ningunLugar: string;
  notaLugar: string; suProv: string; suCcaa: string; reproducir: string; parar: string; imgPie: string; imgSub: string; imgEs: string; atrib: string;
  /** Solo en otra lengua: los nombres de comunidades y provincias y los rótulos de la leyenda. */
  nombres?: { ccaa: Record<string, string>; prov: Record<string, string> }; lab?: LegendLab;
};
export const ES: TextosMapa = {
  urlDatos: '/mapa/indicadores.json', urlFichas: '/mapa/fichas.json', urlLugares: '/mapa/lugares.json',
  noEstilos: 'No se han cargado los estilos del mapa. Recarga la página.', noMapa: 'No se ha podido cargar el mapa',
  nivel: { ccaa: ['Comunidad', 'comunidades'], prov: ['Provincia', 'provincias'], muni: ['Municipio', 'municipios'] },
  quienes: { ccaa: 'las comunidades', prov: 'las provincias', muni: 'los municipios con dato' },
  lugar: { ccaa: 'comunidad', prov: 'provincia', muni: 'municipio' },
  oMas: ' o más', oMenos: ' o menos', enPct: 'En %', enU: 'En {u}', ultimoPublicado: ', el último publicado por la fuente ({x})', fuente: 'Fuente: {f}. {p}.',
  verVivienda: 'verlo en Vivienda', viviendaHref: '/vivienda/', sinDato: 'Sin dato', masAlto: 'Más alto que el {p} de {q}.', masBajo: 'Más bajo que el {p} de {q}.',
  punto: ['punto', 'puntos'], difMas: '{x} más que España ({v}).', difMenos: '{x} menos que España ({v}).', igual: 'Igual que España ({v}).',
  noPublica: 'La fuente no publica este dato para este territorio en este periodo.', verFicha: 'Ver la ficha de {n}', noPorNivel: '«{n}» no se publica por {x}',
  total: 'Total · ', ningunDato: 'Ningún dato con esas palabras.', buscaEntre: 'Busca entre {n} datos', dosLetras: 'Escribe al menos dos letras: «Teruel», «Vigo», «Andalucía»…',
  ningunLugar: 'Ningún lugar con ese nombre.', notaLugar: '«{n}» no se publica por {l}: se ve {s}, {x}.', suProv: 'su provincia', suCcaa: 'su comunidad',
  reproducir: 'Reproducir los periodos uno tras otro', parar: 'Parar',
  imgPie: 'Fuente: {f}. Mapa: © OpenFreeMap, © colaboradores de OpenStreetMap. Contornos: IGN (CC BY 4.0).', imgSub: '{p} · por {x}', imgEs: ' · España: {v}',
  atrib: 'Contornos: IGN (CC BY 4.0)',
};
