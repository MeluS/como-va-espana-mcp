// Páginas sueltas de la web (metodología, datos abiertos, contacto…) en inglés, catalán, gallego y euskera (fase 4 de
// «traducir la web», 15-12-2026): su carpeta en cada lengua, en el orden [en, ca, gl, eu]. Sin imports de node.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTAS_PAGINA: Record<string, Cuatro> = {
  'metodologia': ['methodology', 'metodologia', 'metodoloxia', 'metodologia'],
  'datos-abiertos': ['open-data', 'dades-obertes', 'datos-abertos', 'datu-irekiak'],
  'contacto': ['contact', 'contacte', 'contacto', 'harremanetan'],
  'accesibilidad': ['accessibility', 'accessibilitat', 'accesibilidade', 'irisgarritasuna'],
  'glosario': ['glossary', 'glossari', 'glosario', 'glosarioa'],
  'condiciones': ['terms', 'condicions', 'condicions', 'baldintzak'],
  'privacidad': ['privacy', 'privadesa', 'privacidade', 'pribatutasuna'],
  'erratas': ['corrections', 'fe-derrades', 'fe-de-erratas', 'zuzenketak'],
  'profesionales': ['professionals', 'professionals', 'profesionais', 'profesionalak'],
  'novedades': ['latest', 'novetats', 'novidades', 'berritasunak'],
  'cambios': ['changelog', 'registre-de-canvis', 'rexistro-de-cambios', 'aldaketen-erregistroa'],
  'apoya': ['support', 'dona-suport', 'apoia', 'lagundu'],
  'cuentas': ['accounts', 'comptes', 'contas', 'kontuak'],
  'socios': ['members', 'socis', 'socios', 'bazkideak'],
};
export const paginaHref = (l: Idioma, slug: string) => (RUTAS_PAGINA[slug] ? `/${l}/${RUTAS_PAGINA[slug][K[l]]}/` : null);
export const hrefsPagina = (slug: string) => ({ ca: paginaHref('ca', slug)!, gl: paginaHref('gl', slug)!, eu: paginaHref('eu', slug)! });

// Rótulo de cada página en el pie de las webs en otras lenguas, en el orden de RUTAS_PAGINA.
export const PIE_PAGINAS: Record<string, Cuatro> = {
  'metodologia': ['Methodology and sources', 'Metodologia i fonts', 'Metodoloxía e fontes', 'Metodologia eta iturriak'],
  'datos-abiertos': ['Open data and API (CSV, JSON)', 'Dades obertes i API (CSV, JSON)', 'Datos abertos e API (CSV, JSON)', 'Datu irekiak eta APIa (CSV, JSON)'],
  'contacto': ['Contact and get involved', 'Contacte i col·labora', 'Contacto e colabora', 'Harremanetan jarri eta lagundu'],
  'accesibilidad': ['Accessibility', 'Accessibilitat', 'Accesibilidade', 'Irisgarritasuna'],
  'glosario': ['Glossary', 'Glossari', 'Glosario', 'Glosarioa'],
  'condiciones': ['Terms of use', 'Condicions d\'ús', 'Condicións de uso', 'Erabilera-baldintzak'],
  'privacidad': ['Privacy', 'Privadesa', 'Privacidade', 'Pribatutasuna'],
  'erratas': ['Corrections', 'Fe d\'errades', 'Fe de erratas', 'Akatsen zuzenketak'],
  'profesionales': ['For professionals', 'Per a professionals', 'Para profesionais', 'Profesionalentzat'],
  'novedades': ['Latest figures', 'Últimes dades', 'Últimos datos', 'Azken datuak'],
  'cambios': ['Change log', 'Registre de canvis', 'Rexistro de cambios', 'Aldaketen erregistroa'],
  'apoya': ['Support this site', 'Dona suport a la web', 'Apoia esta web', 'Lagundu webguneari'],
  'cuentas': ['The site\'s accounts', 'Els comptes de la web', 'As contas da web', 'Webgunearen kontuak'],
  'socios': ['Become a member', 'Fes-te soci', 'Faite socio', 'Egin zaitez bazkide'],
};
export const piePaginas = (l: Idioma) => Object.keys(RUTAS_PAGINA).map((slug) => ({ href: paginaHref(l, slug)!, name: PIE_PAGINAS[slug][K[l]] }));
