// Mapa interactivo (/mapa/) en inglés, catalán, gallego y euskera (fase 4 de «traducir la web», 15-12-2026). La página
// y el script (src/scripts/mapa-app.ts) son los mismos en las cinco lenguas: `MAPA_UI` tiene los textos de la página
// (también los de castellano) y `script` los que el script lee de data-t. Sin imports de node: lo usa también el MCP.
import type { Idioma } from '../unidades';
import type { TextosMapa } from '../../scripts/mapa-textos';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_MAPA: Cuatro = ['map', 'mapa', 'mapa', 'mapa'];
export const mapaHref = (l: Idioma | 'es') => (l === 'es' ? '/mapa/' : `/${l}/${RUTA_MAPA[K[l]]}/`);
/** Las listas del mapa en esta lengua (src/pages/mapa/*-[l].json.ts). */
export const mapaJson = (l: Idioma | 'es', que: 'indicadores' | 'fichas' | 'lugares') => (l === 'es' ? `/mapa/${que}.json` : `/mapa/${que}-${l}.json`);

type ScriptL = Omit<TextosMapa, 'urlDatos' | 'urlFichas' | 'urlLugares' | 'nombres' | 'viviendaHref'>;
export type TextosPaginaMapa = {
  title: string; description: string; h1: string; regionAria: string; cargando: string; cambiar: string; listaAria: string; buscaDato: string; buscaPh: string;
  datosAria: string; nivelAria: string; niveles: { ccaa: [string, string]; prov: [string, string]; muni: [string, string] }; lugarAria: string; lugarLabel: string; buscaMuni: string; lugarCorto: string;
  lugarListaAria: string; lugarPh: string; lugaresAria: string; zonaAria: string; pen: string; can: string; cerrar: string; verFicha: string; sinFicha: string;
  leyendaAria: string; sinDato: string; pista: string; reproducir: string; periodo: string; tabla: string; csv: string; imagen: string;
  comoLeer: string; p1: string; p2: string; credito: string; script?: ScriptL;
};

/** Avisos junto a la leyenda (alquiler declarado, portales y totales), en cada lengua: el castellano está en src/pages/mapa/indicadores.json.ts. */
export type AvisosMapa = { alquiler: { a: string; at: string }; portal: Record<string, { a: string; at: string }>; total: { a: string; at: string } };

export const AVISOS_MAPA: Record<Idioma, AvisosMapa> = {
  en: {
    alquiler: { a: 'This is what was paid in the rental contracts declared to the Tax Agency, about two years ago, not the price asked today. The rent used on this website is the advertised one', at: 'see the Fotocasa one' },
    portal: {
      'alquiler-piso-fotocasa': { a: 'Not official data: it is the average asking price in listings for an 80 m² flat (the € per m² × 80, as Fotocasa does), the website\'s reference for rent. Source: Fotocasa Real Estate Index', at: 'fotocasa.es/es/maps' },
      'alquiler-piso-idealista': { a: 'Not official data: it is the average asking price in idealista listings for an 80 m² flat (its € per m² × 80). Source: idealista', at: 'see its report' },
      'alquiler-fotocasa': { a: 'Not official data: it is the average asking price in listings, the website\'s reference for rent. Source: Fotocasa Real Estate Index', at: 'fotocasa.es/es/maps' },
      'alquiler-idealista': { a: 'Not official data: it is the average asking price in idealista listings, with its own method. Source: idealista', at: 'see its report' },
    },
    total: { a: 'This is a total, not a rate: places with more people come out darker because they are bigger', at: 'see the indicator page' },
  },
  ca: {
    alquiler: { a: 'És el que es va pagar en els contractes de lloguer declarats a Hisenda, de fa uns dos anys, no el preu que es demana avui. El lloguer del web és el dels anuncis', at: 'veure el de Fotocasa' },
    portal: {
      'alquiler-piso-fotocasa': { a: 'No és una dada oficial: és el que demanen de mitjana els anuncis per un pis de 80 m² (els € per m² × 80, com fa Fotocasa), la referència del web per al lloguer. Font: Índex Immobiliari Fotocasa', at: 'fotocasa.es/es/maps' },
      'alquiler-piso-idealista': { a: 'No és una dada oficial: és el que demanen de mitjana els anuncis d\'idealista per un pis de 80 m² (els seus € per m² × 80). Font: idealista', at: 'veure el seu informe' },
      'alquiler-fotocasa': { a: 'No és una dada oficial: és el preu mitjà que demanen els anuncis, la referència del web per al lloguer. Font: Índex Immobiliari Fotocasa', at: 'fotocasa.es/es/maps' },
      'alquiler-idealista': { a: 'No és una dada oficial: és el preu mitjà que demanen els anuncis d\'idealista, amb el seu propi mètode. Font: idealista', at: 'veure el seu informe' },
    },
    total: { a: 'És un total, no una taxa: els territoris amb més habitants surten més foscos per ser més grans', at: 'veure la fitxa' },
  },
  gl: {
    alquiler: { a: 'É o que se pagou nos contratos de alugueiro declarados a Facenda, de hai uns dous anos, non o prezo que se pide hoxe. O alugueiro da web é o dos anuncios', at: 'ver o de Fotocasa' },
    portal: {
      'alquiler-piso-fotocasa': { a: 'Non é un dato oficial: é o que piden de media os anuncios por un piso de 80 m² (os € por m² × 80, como fai Fotocasa), a referencia da web para o alugueiro. Fonte: Índice Inmobiliario Fotocasa', at: 'fotocasa.es/es/maps' },
      'alquiler-piso-idealista': { a: 'Non é un dato oficial: é o que piden de media os anuncios de idealista por un piso de 80 m² (os seus € por m² × 80). Fonte: idealista', at: 'ver o seu informe' },
      'alquiler-fotocasa': { a: 'Non é un dato oficial: é o prezo medio que piden os anuncios, a referencia da web para o alugueiro. Fonte: Índice Inmobiliario Fotocasa', at: 'fotocasa.es/es/maps' },
      'alquiler-idealista': { a: 'Non é un dato oficial: é o prezo medio que piden os anuncios de idealista, co seu propio método. Fonte: idealista', at: 'ver o seu informe' },
    },
    total: { a: 'É un total, non unha taxa: os territorios con máis habitantes saen máis escuros por seren máis grandes', at: 'ver a ficha' },
  },
  eu: {
    alquiler: { a: 'Ogasunari aitortutako alokairu-kontratuetan ordaindu zena da, duela bi urte inguru, ez gaur eskatzen den prezioa. Webguneko alokairua iragarkiena da', at: 'ikusi Fotocasarena' },
    portal: {
      'alquiler-piso-fotocasa': { a: 'Ez da datu ofiziala: 80 m²-ko pisu batengatik iragarkiek batez beste eskatzen dutena da (m²-ko €-ak × 80, Fotocasak egiten duen bezala), webgunearen erreferentzia alokairurako. Iturria: Fotocasa Higiezinen Indizea', at: 'fotocasa.es/es/maps' },
      'alquiler-piso-idealista': { a: 'Ez da datu ofiziala: 80 m²-ko pisu batengatik idealistako iragarkiek batez beste eskatzen dutena da (haren m²-ko €-ak × 80). Iturria: idealista', at: 'ikusi haren txostena' },
      'alquiler-fotocasa': { a: 'Ez da datu ofiziala: iragarkiek eskatzen duten batez besteko prezioa da, webgunearen erreferentzia alokairurako. Iturria: Fotocasa Higiezinen Indizea', at: 'fotocasa.es/es/maps' },
      'alquiler-idealista': { a: 'Ez da datu ofiziala: idealistako iragarkiek eskatzen duten batez besteko prezioa da, bere metodoarekin. Iturria: idealista', at: 'ikusi haren txostena' },
    },
    total: { a: 'Guztizko bat da, ez tasa bat: biztanle gehiago dituzten lurraldeak ilunago ateratzen dira handiagoak direlako', at: 'ikusi fitxa' },
  },
};

const OSM = '<a href="https://openfreemap.org/">OpenFreeMap</a>, © <a href="https://www.openstreetmap.org/copyright">';

export const MAPA_UI: Record<Idioma | 'es', TextosPaginaMapa> = {
  es: {
    title: 'Mapa de España con datos oficiales', description: 'Mapa interactivo de España: elige uno de los {n} indicadores (paro, renta, alquiler, edad, precios...) y mira cómo cambia por comunidad, provincia y municipio, año a año, sobre el mapa de calles.',
    h1: 'Mapa de España con datos oficiales', regionAria: 'Mapa de España. Arrastra para moverte y acerca con la rueda o con dos dedos.', cargando: 'Cargando…', cambiar: 'Cambiar',
    listaAria: 'Elegir el dato del mapa', buscaDato: 'Busca un dato', buscaPh: 'Busca entre {n} datos: renta, alquiler, edad…', datosAria: 'Datos', nivelAria: 'Nivel',
    niveles: { ccaa: ['Comunidades', 'CC. AA.'], prov: ['Provincias', 'Prov.'], muni: ['Municipios', 'Mun.'] },
    lugarAria: 'Buscar un municipio, una provincia o una comunidad', lugarLabel: 'Busca un municipio, una provincia o una comunidad', buscaMuni: 'Busca tu municipio', lugarCorto: 'Lugar', lugarListaAria: 'Buscar un lugar en el mapa',
    lugarPh: 'Municipio, provincia o comunidad', lugaresAria: 'Lugares', zonaAria: 'Zona', pen: 'Península', can: 'Canarias', cerrar: 'Cerrar la ficha', verFicha: 'Ver la ficha',
    sinFicha: 'Sin ficha propia: solo la tienen los municipios de 1.000 habitantes o más.', leyendaAria: 'Leyenda', sinDato: 'Sin dato',
    pista: 'Acércate para ver los municipios: se cargan por provincias.', reproducir: 'Reproducir los periodos uno tras otro', periodo: 'Periodo', tabla: 'Ver en tabla', csv: 'CSV', imagen: 'Guardar imagen',
    comoLeer: 'Cómo leer el mapa',
    p1: 'Cada territorio se tiñe según su valor: cuanto más oscuro, más alto. Los cortes reparten los territorios en cinco grupos con el mismo número de ellos, y la leyenda marca el valor de España. Hay {n} datos que se pueden pintar, todos los que la web tiene por comunidad, provincia o municipio, ordenados por temas; {m} llegan a municipio. Los totales (habitantes, parados, viviendas…) también se pintan, con un aviso: en ellos los sitios con más gente salen más oscuros por ser más grandes, así que para comparar conviene buscar la tasa o el dato por habitante, si lo hay.',
    p2: 'El periodo va siempre al lado de la cifra. Si el último dato publicado es de hace más de un año, la etiqueta sale en amarillo. En los municipios se llevan los últimos {k} periodos publicados; la serie completa está en la ficha de cada indicador.',
    credito: `Contornos: Instituto Geográfico Nacional (CC BY 4.0). Mapa de fondo: ${OSM}colaboradores de OpenStreetMap</a>. Datos: la fuente oficial de cada indicador, que se indica en la leyenda.`,
  },
  en: {
    title: 'Map of Spain with official data', description: 'Interactive map of Spain: choose one of the {n} indicators (unemployment, income, rent, age, prices…) and see how it changes by region, province and municipality, year by year, on a street map.',
    h1: 'Map of Spain with official data', regionAria: 'Map of Spain. Drag to move and zoom with the wheel or with two fingers.', cargando: 'Loading…', cambiar: 'Change',
    listaAria: 'Choose the map indicator', buscaDato: 'Search for an indicator', buscaPh: 'Search {n} indicators: income, rent, age…', datosAria: 'Indicators', nivelAria: 'Level',
    niveles: { ccaa: ['Regions', 'Reg.'], prov: ['Provinces', 'Prov.'], muni: ['Municipalities', 'Mun.'] },
    lugarAria: 'Search for a municipality, a province or a region', lugarLabel: 'Search for a municipality, a province or a region', buscaMuni: 'Find your municipality', lugarCorto: 'Place', lugarListaAria: 'Search for a place on the map',
    lugarPh: 'Municipality, province or region', lugaresAria: 'Places', zonaAria: 'Area', pen: 'Mainland', can: 'Canary Islands', cerrar: 'Close the card', verFicha: 'See the page',
    sinFicha: 'No page of its own: only municipalities with 1,000 inhabitants or more have one.', leyendaAria: 'Legend', sinDato: 'No data',
    pista: 'Zoom in to see the municipalities: they load province by province.', reproducir: 'Play the periods one after another', periodo: 'Period', tabla: 'See as a table', csv: 'CSV', imagen: 'Save image',
    comoLeer: 'How to read the map',
    p1: 'Each area is shaded according to its value: the darker, the higher. The breaks split the areas into five groups with the same number in each, and the legend marks the value for Spain. There are {n} indicators that can be mapped, all those the website has by region, province or municipality, sorted by topic; {m} go down to municipality level. Totals (inhabitants, unemployed people, homes…) are mapped too, with a warning: places with more people come out darker because they are bigger, so to compare it is better to look for the rate or the per-inhabitant figure, if there is one.',
    p2: 'The period always goes next to the figure. If the latest published figure is more than a year old, the label is shown in yellow. For municipalities the map keeps the last {k} published periods; the full series is on each indicator\'s page.',
    credito: `Boundaries: National Geographic Institute (CC BY 4.0). Base map: ${OSM}OpenStreetMap contributors</a>. Data: the official source of each indicator, given in the legend.`,
    script: {
      noEstilos: 'The map styles have not loaded. Reload the page.', noMapa: 'The map could not be loaded',
      nivel: { ccaa: ['Region', 'region'], prov: ['Province', 'province'], muni: ['Municipality', 'municipality'] },
      quienes: { ccaa: 'regions', prov: 'provinces', muni: 'municipalities with data' }, lugar: { ccaa: 'region', prov: 'province', muni: 'municipality' },
      oMas: ' or more', oMenos: ' or less', enPct: 'In %', enU: 'In {u}', ultimoPublicado: '', fuente: 'Source: {f}. {p}.', verVivienda: 'see it in Housing', sinDato: 'No data',
      masAlto: 'Higher than {p} of {q}.', masBajo: 'Lower than {p} of {q}.', punto: ['point', 'points'], difMas: '{x} more than Spain ({v}).', difMenos: '{x} less than Spain ({v}).', igual: 'The same as Spain ({v}).',
      noPublica: 'The source does not publish this figure for this area in this period.', verFicha: 'See the page for {n}', noPorNivel: '“{n}” is not published by {x}', total: 'Total · ',
      ningunDato: 'No indicator with those words.', buscaEntre: 'Search {n} indicators', dosLetras: 'Type at least two letters: “Teruel”, “Vigo”, “Andalusia”…', ningunLugar: 'No place with that name.',
      notaLugar: '“{n}” is not published by {l}: you see {s}, {x}.', suProv: 'its province', suCcaa: 'its region', reproducir: 'Play the periods one after another', parar: 'Stop',
      imgPie: 'Source: {f}. Map: © OpenFreeMap, © OpenStreetMap contributors. Boundaries: IGN (CC BY 4.0).', imgSub: '{p} · by {x}', imgEs: ' · Spain: {v}', atrib: 'Boundaries: IGN (CC BY 4.0)',
      lab: { min: 'Lowest', max: 'Highest', espana: 'Spain', menos: '{n} below {a}', mas: '{n} at {a} or more', entre: '{n} from {a} to {b}' },
    },
  },
  ca: {
    title: 'Mapa d\'Espanya amb dades oficials', description: 'Mapa interactiu d\'Espanya: tria un dels {n} indicadors (atur, renda, lloguer, edat, preus…) i mira com canvia per comunitat, província i municipi, any rere any, sobre el mapa de carrers.',
    h1: 'Mapa d\'Espanya amb dades oficials', regionAria: 'Mapa d\'Espanya. Arrossega per moure\'t i apropa\'t amb la roda o amb dos dits.', cargando: 'Carregant…', cambiar: 'Canviar',
    listaAria: 'Triar la dada del mapa', buscaDato: 'Cerca una dada', buscaPh: 'Cerca entre {n} dades: renda, lloguer, edat…', datosAria: 'Dades', nivelAria: 'Nivell',
    niveles: { ccaa: ['Comunitats', 'CA'], prov: ['Províncies', 'Prov.'], muni: ['Municipis', 'Mun.'] },
    lugarAria: 'Cercar un municipi, una província o una comunitat', lugarLabel: 'Cerca un municipi, una província o una comunitat', buscaMuni: 'Cerca el teu municipi', lugarCorto: 'Lloc', lugarListaAria: 'Cercar un lloc al mapa',
    lugarPh: 'Municipi, província o comunitat', lugaresAria: 'Llocs', zonaAria: 'Zona', pen: 'Península', can: 'Canàries', cerrar: 'Tancar la fitxa', verFicha: 'Veure la fitxa',
    sinFicha: 'Sense fitxa pròpia: només la tenen els municipis de 1.000 habitants o més.', leyendaAria: 'Llegenda', sinDato: 'Sense dada',
    pista: 'Apropa\'t per veure els municipis: es carreguen per províncies.', reproducir: 'Reproduir els períodes l\'un rere l\'altre', periodo: 'Període', tabla: 'Veure en taula', csv: 'CSV', imagen: 'Desar la imatge',
    comoLeer: 'Com es llegeix el mapa',
    p1: 'Cada territori es tenyeix segons el seu valor: com més fosc, més alt. Els talls reparteixen els territoris en cinc grups amb el mateix nombre de territoris, i la llegenda marca el valor d\'Espanya. Hi ha {n} dades que es poden pintar, totes les que el web té per comunitat, província o municipi, ordenades per temes; {m} arriben a municipi. Els totals (habitants, aturats, habitatges…) també es pinten, amb un avís: els llocs amb més gent hi surten més foscos per ser més grans, així que per comparar convé buscar la taxa o la dada per habitant, si n\'hi ha.',
    p2: 'El període va sempre al costat de la xifra. Si l\'última dada publicada és de fa més d\'un any, l\'etiqueta surt en groc. Als municipis es mostren els últims {k} períodes publicats; la sèrie completa és a la fitxa de cada indicador.',
    credito: `Contorns: Institut Geogràfic Nacional (CC BY 4.0). Mapa de fons: ${OSM}col·laboradors d'OpenStreetMap</a>. Dades: la font oficial de cada indicador, que s'indica a la llegenda.`,
    script: {
      noEstilos: 'No s\'han carregat els estils del mapa. Torna a carregar la pàgina.', noMapa: 'No s\'ha pogut carregar el mapa',
      nivel: { ccaa: ['Comunitat', 'comunitats'], prov: ['Província', 'províncies'], muni: ['Municipi', 'municipis'] },
      quienes: { ccaa: 'les comunitats', prov: 'les províncies', muni: 'els municipis amb dada' }, lugar: { ccaa: 'comunitat', prov: 'província', muni: 'municipi' },
      oMas: ' o més', oMenos: ' o menys', enPct: 'En %', enU: 'En {u}', ultimoPublicado: '', fuente: 'Font: {f}. {p}.', verVivienda: 'veure-ho a Habitatge', sinDato: 'Sense dada',
      masAlto: 'Més alt que el {p} de {q}.', masBajo: 'Més baix que el {p} de {q}.', punto: ['punt', 'punts'], difMas: '{x} més que Espanya ({v}).', difMenos: '{x} menys que Espanya ({v}).', igual: 'Igual que Espanya ({v}).',
      noPublica: 'La font no publica aquesta dada per a aquest territori en aquest període.', verFicha: 'Veure la fitxa: {n}', noPorNivel: '«{n}» no es publica per {x}', total: 'Total · ',
      ningunDato: 'Cap dada amb aquestes paraules.', buscaEntre: 'Cerca entre {n} dades', dosLetras: 'Escriu almenys dues lletres: «Terol», «Vigo», «Andalusia»…', ningunLugar: 'Cap lloc amb aquest nom.',
      notaLugar: '«{n}» no es publica per {l}: es veu {s}, {x}.', suProv: 'la seva província', suCcaa: 'la seva comunitat', reproducir: 'Reproduir els períodes l\'un rere l\'altre', parar: 'Aturar',
      imgPie: 'Font: {f}. Mapa: © OpenFreeMap, © col·laboradors d\'OpenStreetMap. Contorns: IGN (CC BY 4.0).', imgSub: '{p} · per {x}', imgEs: ' · Espanya: {v}', atrib: 'Contorns: IGN (CC BY 4.0)',
      lab: { min: 'Mínim', max: 'Màxim', espana: 'Espanya', menos: '{n} amb menys de {a}', mas: '{n} amb {a} o més', entre: '{n} de {a} a {b}' },
    },
  },
  gl: {
    title: 'Mapa de España con datos oficiais', description: 'Mapa interactivo de España: escolle un dos {n} indicadores (paro, renda, alugueiro, idade, prezos…) e mira como cambia por comunidade, provincia e concello, ano a ano, sobre o mapa de rúas.',
    h1: 'Mapa de España con datos oficiais', regionAria: 'Mapa de España. Arrastra para moverte e achégate coa roda ou con dous dedos.', cargando: 'Cargando…', cambiar: 'Cambiar',
    listaAria: 'Escoller o dato do mapa', buscaDato: 'Busca un dato', buscaPh: 'Busca entre {n} datos: renda, alugueiro, idade…', datosAria: 'Datos', nivelAria: 'Nivel',
    niveles: { ccaa: ['Comunidades', 'CC. AA.'], prov: ['Provincias', 'Prov.'], muni: ['Concellos', 'Conc.'] },
    lugarAria: 'Buscar un concello, unha provincia ou unha comunidade', lugarLabel: 'Busca un concello, unha provincia ou unha comunidade', buscaMuni: 'Busca o teu concello', lugarCorto: 'Lugar', lugarListaAria: 'Buscar un lugar no mapa',
    lugarPh: 'Concello, provincia ou comunidade', lugaresAria: 'Lugares', zonaAria: 'Zona', pen: 'Península', can: 'Canarias', cerrar: 'Pechar a ficha', verFicha: 'Ver a ficha',
    sinFicha: 'Sen ficha propia: só a teñen os concellos de 1.000 habitantes ou máis.', leyendaAria: 'Lenda', sinDato: 'Sen dato',
    pista: 'Achégate para ver os concellos: cárganse por provincias.', reproducir: 'Reproducir os períodos un tras outro', periodo: 'Período', tabla: 'Ver en táboa', csv: 'CSV', imagen: 'Gardar a imaxe',
    comoLeer: 'Como ler o mapa',
    p1: 'Cada territorio tínguese segundo o seu valor: canto máis escuro, máis alto. Os cortes reparten os territorios en cinco grupos co mesmo número deles, e a lenda marca o valor de España. Hai {n} datos que se poden pintar, todos os que a web ten por comunidade, provincia ou concello, ordenados por temas; {m} chegan a concello. Os totais (habitantes, parados, vivendas…) tamén se pintan, cun aviso: neles os sitios con máis xente saen máis escuros por seren máis grandes, así que para comparar convén buscar a taxa ou o dato por habitante, se o hai.',
    p2: 'O período vai sempre ao lado da cifra. Se o último dato publicado é de hai máis dun ano, a etiqueta sae en amarelo. Nos concellos lévanse os últimos {k} períodos publicados; a serie completa está na ficha de cada indicador.',
    credito: `Contornos: Instituto Xeográfico Nacional (CC BY 4.0). Mapa de fondo: ${OSM}colaboradores de OpenStreetMap</a>. Datos: a fonte oficial de cada indicador, que se indica na lenda.`,
    script: {
      noEstilos: 'Non se cargaron os estilos do mapa. Recarga a páxina.', noMapa: 'Non se puido cargar o mapa',
      nivel: { ccaa: ['Comunidade', 'comunidades'], prov: ['Provincia', 'provincias'], muni: ['Concello', 'concellos'] },
      quienes: { ccaa: 'as comunidades', prov: 'as provincias', muni: 'os concellos con dato' }, lugar: { ccaa: 'comunidade', prov: 'provincia', muni: 'concello' },
      oMas: ' ou máis', oMenos: ' ou menos', enPct: 'En %', enU: 'En {u}', ultimoPublicado: '', fuente: 'Fonte: {f}. {p}.', verVivienda: 'velo en Vivenda', sinDato: 'Sen dato',
      masAlto: 'Máis alto que o {p} d{q}.', masBajo: 'Máis baixo que o {p} d{q}.', punto: ['punto', 'puntos'], difMas: '{x} máis que España ({v}).', difMenos: '{x} menos que España ({v}).', igual: 'Igual que España ({v}).',
      noPublica: 'A fonte non publica este dato para este territorio neste período.', verFicha: 'Ver a ficha de {n}', noPorNivel: '«{n}» non se publica por {x}', total: 'Total · ',
      ningunDato: 'Ningún dato con esas palabras.', buscaEntre: 'Busca entre {n} datos', dosLetras: 'Escribe polo menos dúas letras: «Teruel», «Vigo», «Andalucía»…', ningunLugar: 'Ningún lugar con ese nome.',
      notaLugar: '«{n}» non se publica por {l}: vese {s}, {x}.', suProv: 'a súa provincia', suCcaa: 'a súa comunidade', reproducir: 'Reproducir os períodos un tras outro', parar: 'Parar',
      imgPie: 'Fonte: {f}. Mapa: © OpenFreeMap, © colaboradores de OpenStreetMap. Contornos: IGN (CC BY 4.0).', imgSub: '{p} · por {x}', imgEs: ' · España: {v}', atrib: 'Contornos: IGN (CC BY 4.0)',
      lab: { min: 'Mínimo', max: 'Máximo', espana: 'España', menos: '{n} con menos de {a}', mas: '{n} con {a} ou máis', entre: '{n} de {a} a {b}' },
    },
  },
  eu: {
    title: 'Espainiako mapa datu ofizialekin', description: 'Espainiako mapa interaktiboa: aukeratu {n} adierazleetako bat (langabezia, errenta, alokairua, adina, prezioak…) eta ikusi nola aldatzen den erkidegoka, probintziaka eta udalerrika, urtez urte, kaleen mapan.',
    h1: 'Espainiako mapa datu ofizialekin', regionAria: 'Espainiako mapa. Arrastatu mugitzeko eta hurbildu gurpilarekin edo bi hatzekin.', cargando: 'Kargatzen…', cambiar: 'Aldatu',
    listaAria: 'Aukeratu mapako datua', buscaDato: 'Bilatu datu bat', buscaPh: 'Bilatu {n} datuen artean: errenta, alokairua, adina…', datosAria: 'Datuak', nivelAria: 'Maila',
    niveles: { ccaa: ['Erkidegoak', 'Erk.'], prov: ['Probintziak', 'Prob.'], muni: ['Udalerriak', 'Udal.'] },
    lugarAria: 'Bilatu udalerri, probintzia edo erkidego bat', lugarLabel: 'Bilatu udalerri, probintzia edo erkidego bat', buscaMuni: 'Bilatu zure udalerria', lugarCorto: 'Tokia', lugarListaAria: 'Bilatu toki bat mapan',
    lugarPh: 'Udalerria, probintzia edo erkidegoa', lugaresAria: 'Tokiak', zonaAria: 'Eremua', pen: 'Penintsula', can: 'Kanariak', cerrar: 'Itxi fitxa', verFicha: 'Ikusi fitxa',
    sinFicha: 'Ez du fitxa propiorik: 1.000 biztanle edo gehiagoko udalerriek bakarrik dute.', leyendaAria: 'Legenda', sinDato: 'Daturik ez',
    pista: 'Hurbildu udalerriak ikusteko: probintziaka kargatzen dira.', reproducir: 'Erreproduzitu aldiak bata bestearen atzetik', periodo: 'Aldia', tabla: 'Ikusi taulan', csv: 'CSV', imagen: 'Gorde irudia',
    comoLeer: 'Nola irakurri mapa',
    p1: 'Lurralde bakoitza bere balioaren arabera margotzen da: zenbat eta ilunago, orduan eta handiagoa. Mozketek lurraldeak bost taldetan banatzen dituzte, talde bakoitzean kopuru bera dutela, eta legendak Espainiako balioa markatzen du. {n} datu margotu daitezke, webguneak erkidego, probintzia edo udalerrika dituen guztiak, gaika ordenatuta; horietatik {m} udalerrira iristen dira. Guztizkoak (biztanleak, langabeak, etxebizitzak…) ere margotzen dira, ohar batekin: jende gehiago duten lekuak ilunago ateratzen dira handiagoak direlako; beraz, alderatzeko komeni da tasa edo biztanleko datua bilatzea, baldin badago.',
    p2: 'Aldia beti doa zifraren ondoan. Argitaratutako azken datuak urtebete baino gehiago badu, etiketa horiz ateratzen da. Udalerrietan argitaratutako azken {k} aldiak daude; serie osoa adierazle bakoitzaren fitxan dago.',
    credito: `Ingeradak: Institutu Geografiko Nazionala (CC BY 4.0). Oinarri-mapa: ${OSM}OpenStreetMap-eko laguntzaileak</a>. Datuak: adierazle bakoitzaren iturri ofiziala, legendan adierazita.`,
    script: {
      noEstilos: 'Ez dira mapako estiloak kargatu. Kargatu berriro orria.', noMapa: 'Ezin izan da mapa kargatu',
      nivel: { ccaa: ['Erkidegoa', 'erkidegoka'], prov: ['Probintzia', 'probintziaka'], muni: ['Udalerria', 'udalerrika'] },
      quienes: { ccaa: 'erkidegoen', prov: 'probintzien', muni: 'datua duten udalerrien' }, lugar: { ccaa: 'erkidegoka', prov: 'probintziaka', muni: 'udalerrika' },
      oMas: ' edo gehiago', oMenos: ' edo gutxiago', enPct: 'Unitatea: %', enU: 'Unitatea: {u}', ultimoPublicado: '', fuente: 'Iturria: {f}. {p}.', verVivienda: 'ikusi Etxebizitzan', sinDato: 'Daturik ez',
      masAlto: '{q} {p} baino handiagoa.', masBajo: '{q} {p} baino txikiagoa.', punto: ['puntu', 'puntu'], difMas: 'Espainian baino {x} gehiago ({v}).', difMenos: 'Espainian baino {x} gutxiago ({v}).', igual: 'Espainiako bera ({v}).',
      noPublica: 'Iturriak ez du datu hau argitaratzen lurralde honetarako aldi honetan.', verFicha: 'Ikusi fitxa: {n}', noPorNivel: '«{n}» ez da argitaratzen {x}', total: 'Guztizkoa · ',
      ningunDato: 'Ez dago hitz horiek dituen daturik.', buscaEntre: 'Bilatu {n} datuen artean', dosLetras: 'Idatzi bi letra gutxienez: «Teruel», «Vigo», «Andaluzia»…', ningunLugar: 'Ez dago izen hori duen tokirik.',
      notaLugar: '«{n}» ez da argitaratzen {l}: {s} ikusten da, {x}.', suProv: 'bere probintzia', suCcaa: 'bere erkidegoa', reproducir: 'Erreproduzitu aldiak bata bestearen atzetik', parar: 'Gelditu',
      imgPie: 'Iturria: {f}. Mapa: © OpenFreeMap, © OpenStreetMap-eko laguntzaileak. Ingeradak: IGN (CC BY 4.0).', imgSub: '{p} · {x}', imgEs: ' · Espainia: {v}', atrib: 'Ingeradak: IGN (CC BY 4.0)',
      lab: { min: 'Txikiena', max: 'Handiena', espana: 'Espainia', menos: '{n}: {a} baino gutxiago', mas: '{n}: {a} edo gehiago', entre: '{n}: {a}-{b}' },
    },
  },
};
