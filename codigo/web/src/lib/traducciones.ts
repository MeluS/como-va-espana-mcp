// Los indicadores del catálogo en inglés, catalán, gallego y euskera (fase 1 de «traducir la web», 15-12-2026): nombre
// y explicación de cada uno (src/i18n/indicadores/<sección>.ts), su unidad (src/i18n/unidades.ts) y el nombre de su
// sección (src/i18n/secciones.ts). Las cifras, los periodos, las fuentes y sus códigos no se traducen: son los de la
// ficha en español. Lo leen la web (/en/, /ca/, /gl/, /eu/) y el MCP (`en_ingles` y `otras_lenguas`). Traducción
// hecha a mano, sin IA en la compilación ni en la web.
import type { Fila } from '../i18n/tipos';
import { SECCIONES } from '../i18n/secciones';
import { IDIOMAS, unidadEn, type Idioma } from '../i18n/unidades';
import cuentasPublicas from '../i18n/indicadores/cuentas-publicas';
import demografia from '../i18n/indicadores/demografia';
import desigualdad from '../i18n/indicadores/desigualdad';
import economia from '../i18n/indicadores/economia';
import empleo from '../i18n/indicadores/empleo';
import empresasHogares from '../i18n/indicadores/empresas-hogares';
import energiaClima from '../i18n/indicadores/energia-clima';
import europa from '../i18n/indicadores/europa';
import infraestructuras from '../i18n/indicadores/infraestructuras';
import mercados from '../i18n/indicadores/mercados';
import precios from '../i18n/indicadores/precios';
import serviciosPublicos from '../i18n/indicadores/servicios-publicos';
import territorios from '../i18n/indicadores/territorios';
import vivienda from '../i18n/indicadores/vivienda';

export { IDIOMAS, unidadEn, type Idioma };

export const TRAD: Record<string, Fila> = {
  ...cuentasPublicas, ...demografia, ...desigualdad, ...economia, ...empleo, ...empresasHogares, ...energiaClima,
  ...europa, ...infraestructuras, ...mercados, ...precios, ...serviciosPublicos, ...territorios, ...vivienda,
};

/** Nombre de una sección del catálogo en otra lengua. */
export const seccionEn = (l: Idioma, slug: string) => SECCIONES[slug]?.[IDIOMAS.indexOf(l)] ?? slug;
/** Orden de las secciones en las portadas de cada lengua. */
export const ORDEN_SECCIONES = Object.keys(SECCIONES);
