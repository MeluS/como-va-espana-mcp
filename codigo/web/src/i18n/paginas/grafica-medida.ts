// «Gráfica a medida» (/grafica-a-medida/ y su versión para insertar) en inglés, catalán, gallego y euskera (fase 4 de
// «traducir la web», 15-12-2026). El mismo script que en castellano (src/scripts/grafica-medida.ts), con los textos de
// `script` en data-t. Sin imports de node: lo usa también el servidor MCP para sus enlaces.
import type { Idioma } from '../unidades';
import type { TextosGrafica } from '../../scripts/grafica-medida-textos';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_GRAFICA: Cuatro = ['custom-chart', 'grafic-a-mida', 'grafica-a-medida', 'neurrirako-grafikoa'];
export const RUTA_INSERTAR: Cuatro = ['embed', 'insereix', 'inserir', 'txertatu'];
export const graficaMedidaHref = (l: Idioma | 'es') => (l === 'es' ? '/grafica-a-medida/' : `/${l}/${RUTA_GRAFICA[K[l]]}/`);
export const graficaInsertarHref = (l: Idioma | 'es') => (l === 'es' ? '/grafica-a-medida/insertar/' : `${graficaMedidaHref(l)}${RUTA_INSERTAR[K[l]]}/`);

type Script = Omit<TextosGrafica, 'ruta' | 'rutaInsertar'>;
export type TextosPaginaGrafica = {
  title: string; description: string; kicker: string; h1: string; lead: string; dato: string; lugares: string; anadir: string; limite: string;
  desde: string; hasta: string; cinco: string; diez: string; todo: string; imagen: string; csv: string; insertar: string; enlace: string;
  codigo: string; copiarCodigo: string; nota: string; noscript: string; todos: string; embedTitle: string; script: Script;
};

export const GRAFICA_MEDIDA_UI: Record<Idioma, TextosPaginaGrafica> = {
  en: {
    title: 'Custom chart: choose the indicator, the places and the years', description: 'Make your own chart with Spain\'s official data: choose the indicator, compare regions, provinces, Spain and the EU average, pick the years and download the image, the CSV or the code to embed it.',
    kicker: 'Tools · Custom chart', h1: 'Make your chart', lead: 'Choose the indicator, the places and the years. The chart can be downloaded as an image or as a CSV, or embedded in another website, always with its source and its latest published figure.',
    dato: 'Indicator', lugares: 'Places in the chart', anadir: 'Add a place', limite: 'Up to four regions or provinces fit at once, as well as Spain and the EU. Remove one to add another.',
    desde: 'From', hasta: 'To', cinco: '5 years', diez: '10 years', todo: 'All', imagen: 'Download image', csv: 'CSV', insertar: 'Embed', enlace: 'Copy the link',
    codigo: 'Copy this code and paste it into your website. The chart updates itself with each new figure.', copiarCodigo: 'Copy the code',
    nota: 'The page address keeps your choices: whoever opens it sees the same chart, with the latest published figure. Each place shows its own latest period, which may not be the same for all of them.',
    noscript: 'The custom chart needs JavaScript. Every indicator has its own chart and downloads on its page: see {x}.', todos: 'all the indicators', embedTitle: 'Custom chart',
    script: {
      sitio: 'How is Spain doing?', espana: 'Spain', mediaUe: 'EU average', laMediaUe: 'the EU average', provincia: '{x} (province)', y: ' and ', quitar: 'Remove {x}',
      grupoBase: 'Spain and Europe', grupoCcaa: 'Regions', grupoProv: 'Provinces', lugar: '+ Place', sinTerritorios: 'This indicator is not broken down by region', lleno: 'There are already four regions',
      elige: 'Choose at least one place with data.', noCarga: 'The data could not be loaded. Try again.', titulo: '{n}, in {x}', fuente: 'Source: {x}.',
      escala: ' Spain is a total: it is not on the same scale as each region.', sinDatosDe: ' No data for {x} for this indicator.', graficaDe: 'Chart by {x}',
      sinDatoPeriodo: 'no data for this period', periodo: 'Period', via: 'Via', preparando: 'Preparing the image…', descargada: 'Image downloaded.',
      noImagen: 'The image could not be made. Try again.', noCopiar: 'It could not be copied: select it and copy it by hand.',
      enlaceCopiado: 'Link copied.', codigoCopiado: 'Code copied.', vacio: 'No data in the selected period.',
    },
  },
  ca: {
    title: 'Gràfic a mida: tria la dada, els llocs i els anys', description: 'Fes el teu propi gràfic amb les dades oficials d\'Espanya: tria l\'indicador, compara comunitats, províncies, Espanya i la mitjana de la UE, tria els anys i descarrega la imatge, el CSV o el codi per inserir-lo.',
    kicker: 'Eines · Gràfic a mida', h1: 'Fes el teu gràfic', lead: 'Tria la dada, els llocs i els anys. El gràfic es pot descarregar com a imatge o en CSV, o inserir en un altre web, sempre amb la seva font i la seva última dada publicada.',
    dato: 'Dada', lugares: 'Llocs del gràfic', anadir: 'Afegir un lloc', limite: 'Hi caben quatre comunitats o províncies alhora, a més d\'Espanya i la UE. Treu-ne una per afegir-ne una altra.',
    desde: 'Des de', hasta: 'Fins a', cinco: '5 anys', diez: '10 anys', todo: 'Tot', imagen: 'Descarregar la imatge', csv: 'CSV', insertar: 'Inserir', enlace: 'Copiar l\'enllaç',
    codigo: 'Copia aquest codi i enganxa\'l al teu web. El gràfic s\'actualitza sol amb cada dada nova.', copiarCodigo: 'Copiar el codi',
    nota: 'L\'adreça de la pàgina guarda el que has triat: qui l\'obre veu el mateix gràfic, amb l\'última dada publicada. Cada lloc porta el seu últim període, que pot no ser el mateix en tots.',
    noscript: 'El gràfic a mida necessita JavaScript. Cada dada té el seu gràfic i les seves descàrregues a la seva fitxa: mira {x}.', todos: 'tots els indicadors', embedTitle: 'Gràfic a mida',
    script: {
      sitio: 'Com va Espanya?', espana: 'Espanya', mediaUe: 'Mitjana de la UE', laMediaUe: 'la mitjana de la UE', provincia: '{x} (província)', y: ' i ', quitar: 'Treure {x}',
      grupoBase: 'Espanya i Europa', grupoCcaa: 'Comunitats autònomes', grupoProv: 'Províncies', lugar: '+ Lloc', sinTerritorios: 'Aquesta dada no és per territoris', lleno: 'Ja hi ha quatre territoris',
      elige: 'Tria almenys un lloc amb dades.', noCarga: 'No s\'han pogut carregar les dades. Torna-ho a provar.', titulo: '{n}, a {x}', fuente: 'Font: {x}.',
      escala: ' Espanya és un total: no és a la mateixa escala que cada territori.', sinDatosDe: ' Sense dades de {x} per a aquesta dada.', graficaDe: 'Gràfic de {x}',
      sinDatoPeriodo: 'sense dada per a aquest període', periodo: 'Període', via: 'Via', preparando: 'Preparant la imatge…', descargada: 'Imatge descarregada.',
      noImagen: 'No s\'ha pogut fer la imatge. Torna-ho a provar.', noCopiar: 'No s\'ha pogut copiar: selecciona-ho i copia-ho a mà.',
      enlaceCopiado: 'Enllaç copiat.', codigoCopiado: 'Codi copiat.', vacio: 'Sense dades en el període triat.',
    },
  },
  gl: {
    title: 'Gráfica á medida: escolle o dato, os lugares e os anos', description: 'Fai a túa propia gráfica cos datos oficiais de España: escolle o indicador, compara comunidades, provincias, España e a media da UE, escolle os anos e descarga a imaxe, o CSV ou o código para inserila.',
    kicker: 'Ferramentas · Gráfica á medida', h1: 'Fai a túa gráfica', lead: 'Escolle o dato, os lugares e os anos. A gráfica pódese descargar como imaxe ou en CSV, ou inserir noutra web, sempre coa súa fonte e o seu último dato publicado.',
    dato: 'Dato', lugares: 'Lugares da gráfica', anadir: 'Engadir un lugar', limite: 'Caben catro comunidades ou provincias á vez, ademais de España e a UE. Quita unha para engadir outra.',
    desde: 'Desde', hasta: 'Ata', cinco: '5 anos', diez: '10 anos', todo: 'Todo', imagen: 'Descargar a imaxe', csv: 'CSV', insertar: 'Inserir', enlace: 'Copiar a ligazón',
    codigo: 'Copia este código e pégao na túa web. A gráfica actualízase soa con cada dato novo.', copiarCodigo: 'Copiar o código',
    nota: 'O enderezo da páxina garda o escollido: quen a abre ve a mesma gráfica, co último dato publicado. Cada lugar leva o seu último período, que pode non ser o mesmo en todos.',
    noscript: 'A gráfica á medida necesita JavaScript. Cada dato ten a súa gráfica e as súas descargas na súa ficha: mira {x}.', todos: 'todos os indicadores', embedTitle: 'Gráfica á medida',
    script: {
      sitio: 'Como vai España?', espana: 'España', mediaUe: 'Media da UE', laMediaUe: 'a media da UE', provincia: '{x} (provincia)', y: ' e ', quitar: 'Quitar {x}',
      grupoBase: 'España e Europa', grupoCcaa: 'Comunidades autónomas', grupoProv: 'Provincias', lugar: '+ Lugar', sinTerritorios: 'Este dato non está por territorios', lleno: 'Xa hai catro territorios',
      elige: 'Escolle polo menos un lugar con datos.', noCarga: 'Non se puideron cargar os datos. Volve intentalo.', titulo: '{n}, en {x}', fuente: 'Fonte: {x}.',
      escala: ' España é un total: non está na mesma escala que cada territorio.', sinDatosDe: ' Sen datos de {x} para este dato.', graficaDe: 'Gráfica de {x}',
      sinDatoPeriodo: 'sen dato para este período', periodo: 'Período', via: 'Vía', preparando: 'Preparando a imaxe…', descargada: 'Imaxe descargada.',
      noImagen: 'Non se puido facer a imaxe. Volve intentalo.', noCopiar: 'Non se puido copiar: selecciónao e cópiao a man.',
      enlaceCopiado: 'Ligazón copiada.', codigoCopiado: 'Código copiado.', vacio: 'Sen datos no período escollido.',
    },
  },
  eu: {
    title: 'Neurrirako grafikoa: aukeratu datua, tokiak eta urteak', description: 'Egin zure grafikoa Espainiako datu ofizialekin: aukeratu adierazlea, alderatu erkidegoak, probintziak, Espainia eta EBko batez bestekoa, aukeratu urteak eta deskargatu irudia, CSVa edo txertatzeko kodea.',
    kicker: 'Tresnak · Neurrirako grafikoa', h1: 'Egin zure grafikoa', lead: 'Aukeratu datua, tokiak eta urteak. Grafikoa irudi gisa edo CSVan deskarga daiteke, edo beste webgune batean txertatu, beti bere iturriarekin eta argitaratutako azken datuarekin.',
    dato: 'Datua', lugares: 'Grafikoaren tokiak', anadir: 'Gehitu toki bat', limite: 'Lau erkidego edo probintzia sartzen dira aldi berean, Espainiaz eta EBz gain. Kendu bat beste bat gehitzeko.',
    desde: 'Noiztik', hasta: 'Noiz arte', cinco: '5 urte', diez: '10 urte', todo: 'Dena', imagen: 'Deskargatu irudia', csv: 'CSV', insertar: 'Txertatu', enlace: 'Kopiatu esteka',
    codigo: 'Kopiatu kode hau eta itsatsi zure webgunean. Grafikoa bere kabuz eguneratzen da datu berri bakoitzarekin.', copiarCodigo: 'Kopiatu kodea',
    nota: 'Orriaren helbideak gordetzen du aukeratutakoa: irekitzen duenak grafiko bera ikusten du, argitaratutako azken datuarekin. Toki bakoitzak bere azken aldia du, eta agian ez da guztietan bera.',
    noscript: 'Neurrirako grafikoak JavaScript behar du. Datu bakoitzak bere grafikoa eta deskargak ditu bere fitxan: ikusi {x}.', todos: 'adierazle guztiak', embedTitle: 'Neurrirako grafikoa',
    script: {
      sitio: 'Nola dabil Espainia?', espana: 'Espainia', mediaUe: 'EBko batez bestekoa', laMediaUe: 'EBko batez bestekoa', provincia: '{x} (probintzia)', y: ' eta ', quitar: 'Kendu: {x}',
      grupoBase: 'Espainia eta Europa', grupoCcaa: 'Autonomia-erkidegoak', grupoProv: 'Probintziak', lugar: '+ Tokia', sinTerritorios: 'Datu hau ez dago lurraldeka', lleno: 'Dagoeneko lau lurralde daude',
      elige: 'Aukeratu datuak dituen toki bat gutxienez.', noCarga: 'Ezin izan dira datuak kargatu. Saiatu berriro.', titulo: '{n}: {x}', fuente: 'Iturria: {x}.',
      escala: ' Espainia guztizko bat da: ez dago lurralde bakoitzaren eskala berean.', sinDatosDe: ' Daturik ez datu honetarako: {x}.', graficaDe: 'Grafikoa: {x}',
      sinDatoPeriodo: 'daturik ez aldi honetarako', periodo: 'Aldia', via: 'Bidea:', preparando: 'Irudia prestatzen…', descargada: 'Irudia deskargatuta.',
      noImagen: 'Ezin izan da irudia egin. Saiatu berriro.', noCopiar: 'Ezin izan da kopiatu: hautatu eta kopiatu eskuz.',
      enlaceCopiado: 'Esteka kopiatuta.', codigoCopiado: 'Kodea kopiatuta.', vacio: 'Daturik ez aukeratutako aldian.',
    },
  },
};
