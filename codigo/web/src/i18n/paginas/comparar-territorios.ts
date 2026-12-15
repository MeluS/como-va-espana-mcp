// Comparador de comunidades y provincias (/comparar/) en inglés, catalán, gallego y euskera (fase 4 de «traducir la
// web», 15-12-2026). El mismo script que en castellano (src/scripts/compare.ts), con estos textos en data-t. Sin imports
// de node: lo usa también el servidor MCP para sus enlaces.
import type { Idioma } from '../unidades';
import type { TextosComparar } from '../../scripts/compare-textos';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_COMPARAR: Cuatro = ['compare', 'comparar', 'comparar', 'alderatu'];
export const compararTerritoriosHref = (l: Idioma | 'es') => (l === 'es' ? '/comparar/' : `/${l}/${RUTA_COMPARAR[K[l]]}/`);

export type TextosPaginaComparar = {
  title: string; description: string; kicker: string; h1: [string, string]; lead: string; territorios: string; ccaa: string; prov: string; limite: string;
  indicador: string; toda: string; diez: string; todos: string; todosNota: string; filtrar: string; filtrarPh: string; caption: string; alquiler: string; noscript: string; script: TextosComparar;
};

export const COMPARAR_TERRITORIOS_UI: Record<Idioma, TextosPaginaComparar> = {
  en: {
    title: 'Compare regions and provinces', description: 'Compare up to four Spanish regions or provinces with each other and with Spain as a whole: unemployment, wages, GDP per head, income, house prices and rents, with official data.',
    kicker: 'Regions · Comparison tool', h1: ['Compare', 'regions'], lead: 'Choose up to four regions or provinces and see how each indicator has evolved in them, with the figure for Spain as a reference.',
    territorios: '1. Regions', ccaa: 'Regions', prov: 'Provinces', limite: 'Four are already chosen. Remove one to add another.', indicador: '2. Indicator', toda: 'Whole series', diez: '10 years',
    todos: 'All the indicators, side by side', todosNota: 'The latest figure published for each one. Click an indicator to see how it has evolved, or a region to open its page.', filtrar: 'Filter indicators', filtrarPh: 'Filter: rent, unemployment, income…',
    caption: 'Latest figure for each indicator in Spain and in the chosen regions', alquiler: 'Some statistics do not cover every region: the Ministry of Housing rent data do not include the Basque Country or Navarre.', noscript: 'The comparison tool needs JavaScript. The table with every region is on the {x} page.',
    script: { quitar: 'Remove {x}', anadirProv: 'Add a province', recorrer: 'Go through the data', recorrerAria: 'Go through the periods of the comparison', elige: 'Choose at least one region.', tabla: 'The values are in the table below.', noCarga: 'The data could not be loaded. Try again.', espana: 'Spain', fuente: 'Source: {x}.', total: ' As it is a total, Spain is not drawn: it does not fit on the same scale.', sinDatosDe: ' No data for {x}.', indicador: ['indicator', 'indicators'], ninguno: 'No indicator with that name', sinDato: 'No data', sinDatoPeriodo: 'No data for this period', indicadorCol: 'Indicator', vacio: 'No data in the selected period.' },
  },
  ca: {
    title: 'Comparar comunitats i províncies', description: 'Compara fins a quatre comunitats autònomes o províncies entre si i amb el conjunt d\'Espanya: atur, salaris, PIB per habitant, renda, preu de l\'habitatge i lloguer, amb dades oficials.',
    kicker: 'Territoris · Comparador', h1: ['Compara', 'territoris'], lead: 'Tria fins a quatre comunitats o províncies i mira com ha evolucionat cada indicador en cadascuna, amb la dada d\'Espanya com a referència.',
    territorios: '1. Territoris', ccaa: 'Comunitats', prov: 'Províncies', limite: 'Ja n\'hi ha quatre de triats. Treu-ne un per afegir-ne un altre.', indicador: '2. Indicador', toda: 'Tota la sèrie', diez: '10 anys',
    todos: 'Tots els indicadors, l\'un al costat de l\'altre', todosNota: 'L\'última dada publicada de cadascun. Prem un indicador per veure\'n l\'evolució, o un territori per obrir-ne la fitxa.', filtrar: 'Filtrar indicadors', filtrarPh: 'Filtra: lloguer, atur, renda…',
    caption: 'Última dada de cada indicador a Espanya i als territoris triats', alquiler: 'Algunes estadístiques no cobreixen totes les comunitats: les dades de lloguer del Ministeri d\'Habitatge no inclouen el País Basc ni Navarra.', noscript: 'El comparador necessita JavaScript. La taula amb totes les comunitats és a {x}.',
    script: { quitar: 'Treure {x}', anadirProv: 'Afegir una província', recorrer: 'Recórrer les dades', recorrerAria: 'Recórrer els períodes del comparador', elige: 'Tria almenys un territori.', tabla: 'Els valors són a la taula de sota.', noCarga: 'No s\'han pogut carregar les dades. Torna-ho a provar.', espana: 'Espanya', fuente: 'Font: {x}.', total: ' Com que és un total, no es dibuixa Espanya: no cap a la mateixa escala.', sinDatosDe: ' Sense dades de {x}.', indicador: ['indicador', 'indicadors'], ninguno: 'Cap indicador amb aquest nom', sinDato: 'Sense dada', sinDatoPeriodo: 'Sense dada per a aquest període', indicadorCol: 'Indicador', vacio: 'Sense dades en el període triat.' },
  },
  gl: {
    title: 'Comparar comunidades e provincias', description: 'Compara ata catro comunidades autónomas ou provincias entre si e co conxunto de España: paro, salarios, PIB por habitante, renda, prezo da vivenda e alugueiro, con datos oficiais.',
    kicker: 'Territorios · Comparador', h1: ['Compara', 'territorios'], lead: 'Escolle ata catro comunidades ou provincias e mira como evolucionou cada indicador nelas, co dato de España como referencia.',
    territorios: '1. Territorios', ccaa: 'Comunidades', prov: 'Provincias', limite: 'Xa hai catro escollidos. Quita un para engadir outro.', indicador: '2. Indicador', toda: 'Toda a serie', diez: '10 anos',
    todos: 'Todos os indicadores, lado a lado', todosNota: 'O último dato publicado de cada un. Preme nun indicador para ver a súa evolución, ou nun territorio para abrir a súa ficha.', filtrar: 'Filtrar indicadores', filtrarPh: 'Filtra: alugueiro, paro, renda…',
    caption: 'Último dato de cada indicador en España e nos territorios escollidos', alquiler: 'Algunhas estatísticas non cobren todas as comunidades: os datos de alugueiro do Ministerio de Vivenda non inclúen o País Vasco nin Navarra.', noscript: 'O comparador necesita JavaScript. A táboa con todas as comunidades está en {x}.',
    script: { quitar: 'Quitar {x}', anadirProv: 'Engadir unha provincia', recorrer: 'Percorrer os datos', recorrerAria: 'Percorrer os períodos do comparador', elige: 'Escolle polo menos un territorio.', tabla: 'Os valores están na táboa de abaixo.', noCarga: 'Non se puideron cargar os datos. Volve intentalo.', espana: 'España', fuente: 'Fonte: {x}.', total: ' Ao ser un total, non se debuxa España: non cabe na mesma escala.', sinDatosDe: ' Sen datos de {x}.', indicador: ['indicador', 'indicadores'], ninguno: 'Ningún indicador con ese nome', sinDato: 'Sen dato', sinDatoPeriodo: 'Sen dato para este período', indicadorCol: 'Indicador', vacio: 'Sen datos no período escollido.' },
  },
  eu: {
    title: 'Erkidegoak eta probintziak alderatu', description: 'Alderatu gehienez lau autonomia-erkidego edo probintzia elkarren artean eta Espainia osoarekin: langabezia, soldatak, biztanleko BPGa, errenta, etxebizitzaren prezioa eta alokairua, datu ofizialekin.',
    kicker: 'Lurraldeak · Alderagailua', h1: ['Alderatu', 'lurraldeak'], lead: 'Aukeratu gehienez lau erkidego edo probintzia eta begiratu adierazle bakoitzak nola egin duen bilakaera haietan, Espainiako datua erreferentziatzat hartuta.',
    territorios: '1. Lurraldeak', ccaa: 'Erkidegoak', prov: 'Probintziak', limite: 'Dagoeneko lau aukeratuta daude. Kendu bat beste bat gehitzeko.', indicador: '2. Adierazlea', toda: 'Serie osoa', diez: '10 urte',
    todos: 'Adierazle guztiak, alboz albo', todosNota: 'Bakoitzaren argitaratutako azken datua. Sakatu adierazle bat haren bilakaera ikusteko, edo lurralde bat haren fitxa irekitzeko.', filtrar: 'Iragazi adierazleak', filtrarPh: 'Iragazi: alokairua, langabezia, errenta…',
    caption: 'Adierazle bakoitzaren azken datua Espainian eta aukeratutako lurraldeetan', alquiler: 'Estatistika batzuek ez dituzte erkidego guztiak hartzen: Etxebizitza Ministerioaren alokairu-datuek ez dituzte Euskadi eta Nafarroa barne hartzen.', noscript: 'Alderagailuak JavaScript behar du. Erkidego guztiekin taula hemen dago: {x}.',
    script: { quitar: 'Kendu: {x}', anadirProv: 'Gehitu probintzia bat', recorrer: 'Datuak arakatu', recorrerAria: 'Alderagailuaren aldiak arakatu', elige: 'Aukeratu lurralde bat gutxienez.', tabla: 'Balioak beheko taulan daude.', noCarga: 'Ezin izan dira datuak kargatu. Saiatu berriro.', espana: 'Espainia', fuente: 'Iturria: {x}.', total: ' Guztizko bat denez, ez da Espainia marrazten: ez da eskala berean sartzen.', sinDatosDe: ' Daturik ez: {x}.', indicador: ['adierazle', 'adierazle'], ninguno: 'Ez dago izen hori duen adierazlerik', sinDato: 'Daturik ez', sinDatoPeriodo: 'Daturik ez aldi honetarako', indicadorCol: 'Adierazlea', vacio: 'Daturik ez aukeratutako aldian.' },
  },
};
