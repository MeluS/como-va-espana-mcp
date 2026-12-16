// Titulares de prensa («La misma noticia, contada por cada lado», /noticias/) en inglés, catalán, gallego y euskera:
// /en/headlines/, /ca/titulars/, /gl/titulares/ y /eu/izenburuak/ (+ /<página>/<n>/). Los titulares son los de cada medio,
// en castellano (lang="es"): no se traducen. Las partes que cambian cada hora las escribe src/lib/noticias-html.ts en cada
// lengua y la tarea horaria las sube al Worker como las de castellano. Textos de los datos de los medios (método del CIS,
// comunidades) por su texto en castellano: si llega uno nuevo, sale en castellano marcado y la prueba falla. Sin imports de node.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_TITULARES: Cuatro = ['headlines', 'titulars', 'titulares', 'izenburuak'];
export const RUTA_PAGINA_TITULARES: Cuatro = ['page', 'pagina', 'paxina', 'orria'];
/** /noticias/ en la lengua, o su página n. */
export const titularesHref = (l: Idioma | 'es', n = 1) => (l === 'es'
  ? (n === 1 ? '/noticias/' : `/noticias/pagina/${n}/`)
  : `/${l}/${RUTA_TITULARES[K[l]]}/${n === 1 ? '' : `${RUTA_PAGINA_TITULARES[K[l]]}/${n}/`}`);
/** De /en/headlines/ o /en/headlines/page/3/ (u otra lengua), la lengua y la página; null si no es una de ellas. */
export function rutaTitulares(p: string): { l: Idioma; n: number } | null {
  const m = /^\/(en|ca|gl|eu)\/([a-z]+)\/(?:([a-z]+)\/(\d{1,3})\/)?$/.exec(p);
  if (!m) return null;
  const l = m[1] as Idioma;
  if (RUTA_TITULARES[K[l]] !== m[2]) return null;
  if (m[3] && RUTA_PAGINA_TITULARES[K[l]] !== m[3]) return null;
  return { l, n: m[4] ? Number(m[4]) : 1 };
}

export const TEMAS_NOTICIAS_L: Record<string, Cuatro> = {
  politica: ['Politics', 'Política', 'Política', 'Politika'],
  economia: ['Economy', 'Economia', 'Economía', 'Ekonomia'],
  justicia: ['Justice', 'Justícia', 'Xustiza', 'Justizia'],
  internacional: ['International', 'Internacional', 'Internacional', 'Nazioartea'],
  actualidad: ['Current affairs', 'Actualitat', 'Actualidade', 'Gaurkotasuna'],
  sociedad: ['Society', 'Societat', 'Sociedade', 'Gizartea'],
  deportes: ['Sport', 'Esports', 'Deportes', 'Kirolak'],
  cultura: ['Culture', 'Cultura', 'Cultura', 'Kultura'],
};
export const TIPOS_MEDIO_L: Record<string, Cuatro> = {
  prensa: ['Press', 'Premsa', 'Prensa', 'Prentsa'],
  television: ['Television', 'Televisió', 'Televisión', 'Telebista'],
  radio: ['Radio', 'Ràdio', 'Radio', 'Irratia'],
};
/** Comunidad de cada medio regional, por su nombre en castellano en data/noticias/medios.json. */
export const REGIONES_MEDIOS_L: Record<string, Cuatro> = {
  'Andalucía': ['Andalusia', 'Andalusia', 'Andalucía', 'Andaluzia'],
  'Aragón': ['Aragon', 'Aragó', 'Aragón', 'Aragoi'],
  'Asturias': ['Asturias', 'Astúries', 'Asturias', 'Asturias'],
  'Canarias': ['Canary Islands', 'Canàries', 'Canarias', 'Kanariak'],
  'Cantabria': ['Cantabria', 'Cantàbria', 'Cantabria', 'Kantabria'],
  'Castilla y León': ['Castile and León', 'Castella i Lleó', 'Castela e León', 'Gaztela eta Leon'],
  'Castilla-La Mancha': ['Castilla-La Mancha', 'Castella-la Manxa', 'Castela-A Mancha', 'Gaztela-Mantxa'],
  'Cataluña': ['Catalonia', 'Catalunya', 'Cataluña', 'Katalunia'],
  'Ceuta': ['Ceuta', 'Ceuta', 'Ceuta', 'Ceuta'],
  'Comunidad de Madrid': ['Madrid', 'Comunitat de Madrid', 'Comunidade de Madrid', 'Madrilgo Erkidegoa'],
  'Comunitat Valenciana': ['Valencian Community', 'Comunitat Valenciana', 'Comunidade Valenciana', 'Valentziako Erkidegoa'],
  'Extremadura': ['Extremadura', 'Extremadura', 'Estremadura', 'Extremadura'],
  'Galicia': ['Galicia', 'Galícia', 'Galicia', 'Galizia'],
  'Illes Balears': ['Balearic Islands', 'Illes Balears', 'Illas Baleares', 'Balear Uharteak'],
  'La Rioja': ['La Rioja', 'La Rioja', 'A Rioxa', 'Errioxa'],
  'Melilla': ['Melilla', 'Melilla', 'Melilla', 'Melilla'],
  'Navarra': ['Navarre', 'Navarra', 'Navarra', 'Nafarroa'],
  'País Vasco': ['Basque Country', 'País Basc', 'País Vasco', 'Euskadi'],
  'Región de Murcia': ['Murcia', 'Regió de Múrcia', 'Rexión de Murcia', 'Murtziako Eskualdea'],
};
/** El método del CIS de data/noticias/medios.json (fuente, notas y tramos), por su texto en castellano. */
export const METODO_MEDIOS_L: Record<string, Cuatro> = {
  'CIS, estudio n.º 3511 (mayo-junio de 2025)': ['CIS, study no. 3511 (May-June 2025)', 'CIS, estudi núm. 3511 (maig-juny de 2025)', 'CIS, estudo n.º 3511 (maio-xuño de 2025)', 'CIS, 3511. azterlana (2025eko maiatza-ekaina)'],
  'El CIS pregunta por TVE1; esa media se aplica a las noticias de RTVE.': ['The CIS asks about TVE1; that average is applied to RTVE news.', 'El CIS pregunta per TVE1; aquesta mitjana s\'aplica a les notícies de RTVE.', 'O CIS pregunta por TVE1; esa media aplícase ás noticias de RTVE.', 'CISek TVE1i buruz galdetzen du; batez besteko hori RTVEren albisteei aplikatzen zaie.'],
  'Con menos de 100 respuestas la media es orientativa: puede moverse unas décimas con otra muestra.': ['With fewer than 100 answers the average is a rough guide: it may move a few tenths with another sample.', 'Amb menys de 100 respostes la mitjana és orientativa: es pot moure unes dècimes amb una altra mostra.', 'Con menos de 100 respostas a media é orientativa: pode moverse unhas décimas con outra mostra.', '100 erantzun baino gutxiagorekin batez bestekoa gutxi gorabeherakoa da: hamarren batzuk mugi daiteke beste lagin batekin.'],
  'Los medios sin dato suficiente del CIS aparecen sin orientación.': ['Outlets without enough CIS data appear without a position.', 'Els mitjans sense prou dades del CIS apareixen sense orientació.', 'Os medios sen dato suficiente do CIS aparecen sen orientación.', 'CISen datu nahikorik ez duten hedabideak orientaziorik gabe agertzen dira.'],
  'Público, Telecinco y Cuatro tienen dato del CIS (2,65, 5,97 y 5,39 según su audiencia) pero no ofrecen un RSS que funcione; se añadirán cuando lo tengan.': ['Público, Telecinco and Cuatro have CIS data (2.65, 5.97 and 5.39 according to their audience) but do not offer a working RSS feed; they will be added when they do.', 'Público, Telecinco i Cuatro tenen dada del CIS (2,65, 5,97 i 5,39 segons la seva audiència) però no ofereixen un RSS que funcioni; s\'afegiran quan en tinguin.', 'Público, Telecinco e Cuatro teñen dato do CIS (2,65, 5,97 e 5,39 segundo a súa audiencia) pero non ofrecen un RSS que funcione; engadiranse cando o teñan.', 'Público, Telecinco eta Cuatro hedabideek CISen datua dute (2,65, 5,97 eta 5,39 beren audientziaren arabera), baina ez dute RSS erabilgarririk; dutenean gehituko dira.'],
  'No hay medios solo en catalán, euskera o gallego: la agrupación compara palabras en castellano.': ['There are no outlets only in Catalan, Basque or Galician: the grouping compares words in Spanish.', 'No hi ha mitjans només en català, basc o gallec: l\'agrupació compara paraules en castellà.', 'Non hai medios só en catalán, éuscaro ou galego: a agrupación compara palabras en castelán.', 'Ez dago katalanez, euskaraz edo galegoz soilik dagoen hedabiderik: taldekatzeak gaztelaniazko hitzak alderatzen ditu.'],
  'La escala de 1 a 10 se divide en cinco tramos iguales: izquierda (1 a 2,8), centro-izquierda (2,8 a 4,6), centro (4,6 a 6,4), centro-derecha (6,4 a 8,2) y derecha (8,2 a 10).': ['The 1-to-10 scale is divided into five equal bands: left (1 to 2.8), centre-left (2.8 to 4.6), centre (4.6 to 6.4), centre-right (6.4 to 8.2) and right (8.2 to 10).', 'L\'escala d\'1 a 10 es divideix en cinc trams iguals: esquerra (1 a 2,8), centreesquerra (2,8 a 4,6), centre (4,6 a 6,4), centredreta (6,4 a 8,2) i dreta (8,2 a 10).', 'A escala de 1 a 10 divídese en cinco tramos iguais: esquerda (1 a 2,8), centro-esquerda (2,8 a 4,6), centro (4,6 a 6,4), centro-dereita (6,4 a 8,2) e dereita (8,2 a 10).', '1etik 10erako eskala bost tarte berdinetan banatzen da: ezkerra (1etik 2,8ra), zentro-ezkerra (2,8tik 4,6ra), zentroa (4,6tik 6,4ra), zentro-eskuina (6,4tik 8,2ra) eta eskuina (8,2tik 10era).'],
};
export const textoMedios = (l: Idioma, es: string): string | null => METODO_MEDIOS_L[es]?.[K[l]] ?? null;

type Lados<T> = { izquierda: T; centro: T; derecha: T };
/** Lo que escriben las partes de cada hora (src/lib/noticias-html.ts). */
export type TextosPartes = {
  kicker: string; todas: string; dos: string; uno: string; buscarSr: string; buscarPh: string;
  leyenda: Lados<string>; leyendaFila: string; tramos: Lados<string>; sinDatoCis: string;
  nombreLado: Lados<string>; enLado: Lados<string>; sinDatoN: string; ariaBarra: string; ninguno: string; y: string;
  cabecera: [string, string]; lcMas: string; lcNada: string; mismoTitular: string; sinDato: string;
  cabeza: string; soloUnLado: string; itemsHead: [string, string, string, string]; verTitulares: string; avisarError: string;
  verMas: string; paginasAria: string; pagina: string;
  ciegosH: string; ciegosNota: string; sinMedios: { izquierda: string; derecha: string }; ninguna: string; fallo: string; comoSeCalcula: string;
  ultimosH: string; ultimosLead: string; posTitle: string; sinDatoCisCorto: string;
  ctxAria: string; ctxH: string; ctxP: string; ctxEspana: string; ctxFuente: string;
};
/** Lo que escribe la página (src/components/NewsPage.astro), y su script en `js`. */
export type TextosNoticias = {
  title: string; titleN: string; description: string; descriptionN: string; h1: string; lead: string; enCastellano: string;
  mapaSummary: string; mapaH: string; reglaAria: string; medio: string; mapaNota: string; verMedios: string;
  asideH: string; asideNota1: string; asideNota2: string; audien: [string, string]; pobl: [string, string]; regionales: string;
  fuente: string; verEstudio: string; respuestas: string; reglaIzq: string; reglaDer: string; reglaMedio: string;
  partes: TextosPartes;
  js: { verN: string; cargando: string; mostradas: string; ninguna: string; fallo: string; reintentar: string; ocultar: string; verLos: string; soloNac: string; tambienReg: string };
};

export const NOTICIAS_UI: Record<Idioma, TextosNoticias> = {
  en: {
    title: 'Headlines: the same story, told by each side', titleN: 'Headlines: page {n}',
    description: 'The same story told by each outlet: headline, link and position according to its audience (CIS).', descriptionN: ' Page {n} of {t}.',
    h1: 'The same story, told by each side',
    lead: 'Each story splits its headlines into three columns according to where its own audience places the outlet (CIS, study 3511). Only original headlines and their link: no summaries and no opinion of ours.',
    enCastellano: 'The headlines are those of each outlet, in Spanish.',
    mapaSummary: 'Where their audience places the outlets', mapaH: 'Which outlet is on each side', reglaAria: 'National outlets from left to right according to the CIS: {lista}', medio: 'Outlet',
    mapaNota: 'Each dot is a national outlet, placed where its own audience (the people who have it as their main newspaper, channel or station) places it on average, on a scale from 1, furthest left, to 10, furthest right. It is what those people answer to the CIS, not an assessment of ours.',
    verMedios: 'See all the outlets and the method',
    asideH: 'Where its audience places each outlet',
    asideNota1: 'Average given to each outlet by the people who have it as their main newspaper, channel or station, on a scale from 1, furthest left, to 10, furthest right. It is a perception, not an analysis of what it publishes, and it is the same measure for all outlets.',
    asideNota2: 'The hollow dot is the average of <b>the whole population</b>, which the CIS only asks for a list of outlets and which is also answered by people who do not follow them: that is why it pulls the less known ones towards the centre. With fewer than {few} answers the average is a rough guide. «No data» means the CIS does not offer a reliable average and we do not assign one.',
    audien: ['Audien.', 'Average given by its audience'], pobl: ['Popul.', 'Average given by the whole population'], regionales: 'See also the {n} regional outlets',
    fuente: 'Source: {src}, {n} interviews; our own calculation with its microdata. {nota}', verEstudio: 'See the CIS study', respuestas: '{n} answers',
    reglaIzq: '1 · Further left', reglaDer: 'Further right · 10', reglaMedio: '5.5',
    partes: {
      kicker: 'Headlines · {n} outlets · Updated on {f}', todas: 'All ({n})', dos: 'Told by both sides ({n})', uno: 'Only by one side ({n})',
      buscarSr: 'Search for a story or an outlet', buscarPh: 'Search for a story or an outlet',
      leyenda: { izquierda: 'Further left', centro: 'Centre', derecha: 'Further right' }, leyendaFila: '{lado} ({tramo}) · {n} outlets',
      tramos: { izquierda: '1 to 4.6', centro: '4.6 to 6.4', derecha: '6.4 to 10' }, sinDatoCis: 'No CIS data · {n}',
      nombreLado: { izquierda: 'Left', centro: 'Centre', derecha: 'Right' }, enLado: { izquierda: '{n} on the left', centro: '{n} in the centre', derecha: '{n} on the right' },
      sinDatoN: '{n} without data', ariaBarra: 'Outlets telling it: {lista}', ninguno: 'none', y: ' and ',
      cabecera: [' · and {n} more masthead', ' · and {n} more mastheads'], lcMas: '{n} more in the full list',
      lcNada: 'None of the {n} outlets on this side has a headline grouped with this story. It may be a grouping error.',
      mismoTitular: ' · Same headline in {lista}', sinDato: 'No data',
      cabeza: '{n} outlets · since {f}', soloUnLado: 'Only one side',
      itemsHead: ['Outlet', 'Position', 'Headline, from left to right', 'Headlines from left to right, with the average its audience gives each outlet (CIS, 1 to 10)'],
      verTitulares: 'See the {n} headlines', avisarError: 'Report a grouping error',
      verMas: 'See more stories', paginasAria: 'Pages of headlines', pagina: 'Page {n}',
      ciegosH: 'Blind spots',
      ciegosNota: 'Stories told by {min} national outlets or more and no outlet from one side, also checked against the loose headlines from that side. Sorted by the share of outlets on the other side that tell it: the website follows {d} outlets on the right and {i} on the left.',
      sinMedios: { izquierda: 'No outlets from the left', derecha: 'No outlets from the right' }, ninguna: 'None in the last {h} hours.',
      fallo: 'It may be a grouping error, not a silence.', comoSeCalcula: 'How it is calculated',
      ultimosH: 'Latest headlines',
      ultimosLead: 'The {n} most recent from all outlets, grouped or not. Each one links to its outlet. The little line with the dot shows where its audience places that outlet: further left or further right.',
      posTitle: 'Its audience places it at {x} (CIS, from 1 to 10)', sinDatoCisCorto: 'No CIS data',
      ctxAria: 'Data related to the subject', ctxH: 'The subject, in data', ctxP: 'National context. These figures do not verify what the headline says.', ctxEspana: 'Spain · See series and chart', ctxFuente: 'Source:',
    },
    js: {
      verN: 'See {n} more stories ({r} left)', cargando: 'Loading stories…', mostradas: '{w} stories shown out of {m}.', ninguna: 'No story matches those filters.',
      fallo: 'Not all the stories could be loaded. You can open their links or ', reintentar: 'Try again', ocultar: 'Hide the list', verLos: 'See the {n} headlines',
      soloNac: 'See only the national outlets', tambienReg: 'See also the {n} regional outlets',
    },
  },
  ca: {
    title: 'Titulars: la mateixa notícia, explicada per cada costat', titleN: 'Titulars: pàgina {n}',
    description: 'La mateixa notícia explicada per cada mitjà: titular, enllaç i orientació segons la seva audiència (CIS).', descriptionN: ' Pàgina {n} de {t}.',
    h1: 'La mateixa notícia, explicada per cada costat',
    lead: 'Cada notícia reparteix els seus titulars en tres columnes segons on situa el mitjà la seva pròpia audiència (CIS, estudi 3511). Només titulars originals i el seu enllaç: ni resums ni opinió nostra.',
    enCastellano: 'Els titulars són els de cada mitjà, en castellà.',
    mapaSummary: 'On situa els mitjans la seva audiència', mapaH: 'Quin mitjà és a cada costat', reglaAria: 'Mitjans nacionals d\'esquerra a dreta segons el CIS: {lista}', medio: 'Mitjà',
    mapaNota: 'Cada punt és un mitjà nacional, col·locat on el situa de mitjana la seva pròpia audiència (qui el té com el seu diari, cadena o emissora principal) en una escala d\'1, el més a l\'esquerra, a 10, el més a la dreta. És el que respon aquesta gent al CIS, no una valoració nostra.',
    verMedios: 'Mira tots els mitjans i el mètode',
    asideH: 'On situa cada mitjà la seva audiència',
    asideNota1: 'Mitjana que dona a cada mitjà la gent que el té com el seu diari, cadena o emissora principal, en una escala d\'1, el més a l\'esquerra, a 10, el més a la dreta. És una percepció, no una anàlisi del que publica, i és la mateixa mesura per a tots els mitjans.',
    asideNota2: 'El punt buit és la mitjana de <b>tota la població</b>, que el CIS només pregunta per a una llista de mitjans i que respon també qui no els segueix: per això acosta al centre els menys coneguts. Amb menys de {few} respostes la mitjana és orientativa. «Sense dada» vol dir que el CIS no ofereix una mitjana fiable i no n\'hi assignem cap.',
    audien: ['Audièn.', 'Mitjana que li dona la seva audiència'], pobl: ['Pobl.', 'Mitjana que li dona tota la població'], regionales: 'Mira també els {n} mitjans regionals',
    fuente: 'Font: {src}, {n} entrevistes; càlcul propi amb els seus microdades. {nota}', verEstudio: 'Mira l\'estudi del CIS', respuestas: '{n} respostes',
    reglaIzq: '1 · Més a l\'esquerra', reglaDer: 'Més a la dreta · 10', reglaMedio: '5,5',
    partes: {
      kicker: 'Titulars · {n} mitjans · Actualitzat el {f}', todas: 'Totes ({n})', dos: 'Explicades pels dos costats ({n})', uno: 'Només per un costat ({n})',
      buscarSr: 'Cerca una notícia o un mitjà', buscarPh: 'Cerca una notícia o un mitjà',
      leyenda: { izquierda: 'Més a l\'esquerra', centro: 'Centre', derecha: 'Més a la dreta' }, leyendaFila: '{lado} ({tramo}) · {n} mitjans',
      tramos: { izquierda: '1 a 4,6', centro: '4,6 a 6,4', derecha: '6,4 a 10' }, sinDatoCis: 'Sense dada del CIS · {n}',
      nombreLado: { izquierda: 'Esquerra', centro: 'Centre', derecha: 'Dreta' }, enLado: { izquierda: '{n} a l\'esquerra', centro: '{n} al centre', derecha: '{n} a la dreta' },
      sinDatoN: '{n} sense dada', ariaBarra: 'Mitjans que l\'expliquen: {lista}', ninguno: 'cap', y: ' i ',
      cabecera: [' · i {n} capçalera més', ' · i {n} capçaleres més'], lcMas: '{n} més a la llista completa',
      lcNada: 'Cap dels {n} mitjans d\'aquest costat té un titular agrupat amb aquesta notícia. Pot ser un error d\'agrupació.',
      mismoTitular: ' · Mateix titular a {lista}', sinDato: 'Sense dada',
      cabeza: '{n} mitjans · des del {f}', soloUnLado: 'Només un costat',
      itemsHead: ['Mitjà', 'Orientació', 'Titular, d\'esquerra a dreta', 'Titulars d\'esquerra a dreta, amb la mitjana que dona a cada mitjà la seva audiència (CIS, 1 a 10)'],
      verTitulares: 'Mira els {n} titulars', avisarError: 'Avisa d\'un error en l\'agrupació',
      verMas: 'Mira més notícies', paginasAria: 'Pàgines de titulars', pagina: 'Pàgina {n}',
      ciegosH: 'Punts cecs',
      ciegosNota: 'Notícies que expliquen {min} mitjans nacionals o més i cap mitjà d\'un costat, comprovat també en els titulars solts d\'aquest costat. Ordenades per la part dels mitjans de l\'altre costat que l\'expliquen: el web segueix {d} mitjans a la dreta i {i} a l\'esquerra.',
      sinMedios: { izquierda: 'Sense mitjans de l\'esquerra', derecha: 'Sense mitjans de la dreta' }, ninguna: 'Cap en les últimes {h} hores.',
      fallo: 'Pot ser un error d\'agrupació, no un silenci.', comoSeCalcula: 'Com es calcula',
      ultimosH: 'Últims titulars',
      ultimosLead: 'Els {n} més recents de tots els mitjans, agrupats o no. Cadascun enllaça al seu mitjà. La ratlla amb el punt diu on situa aquest mitjà la seva audiència: més a l\'esquerra o més a la dreta.',
      posTitle: 'La seva audiència el situa en {x} (CIS, d\'1 a 10)', sinDatoCisCorto: 'Sense dada del CIS',
      ctxAria: 'Dades relacionades amb l\'assumpte', ctxH: 'L\'assumpte, en dades', ctxP: 'Context nacional. Aquestes xifres no verifiquen el que afirma el titular.', ctxEspana: 'Espanya · Mira la sèrie i el gràfic', ctxFuente: 'Font:',
    },
    js: {
      verN: 'Mira {n} notícies més (en queden {r})', cargando: 'Carregant notícies…', mostradas: '{w} notícies mostrades de {m}.', ninguna: 'Cap notícia no coincideix amb aquests filtres.',
      fallo: 'No s\'han pogut carregar totes les notícies. Pots obrir els seus enllaços o ', reintentar: 'Torna-ho a provar', ocultar: 'Amaga la llista', verLos: 'Mira els {n} titulars',
      soloNac: 'Mira només els mitjans nacionals', tambienReg: 'Mira també els {n} mitjans regionals',
    },
  },
  gl: {
    title: 'Titulares: a mesma noticia, contada por cada lado', titleN: 'Titulares: páxina {n}',
    description: 'A mesma noticia contada por cada medio: titular, ligazón e orientación segundo a súa audiencia (CIS).', descriptionN: ' Páxina {n} de {t}.',
    h1: 'A mesma noticia, contada por cada lado',
    lead: 'Cada noticia reparte os seus titulares en tres columnas segundo onde sitúa o medio a súa propia audiencia (CIS, estudo 3511). Só titulares orixinais e a súa ligazón: nin resumos nin opinión nosa.',
    enCastellano: 'Os titulares son os de cada medio, en castelán.',
    mapaSummary: 'Onde sitúa os medios a súa audiencia', mapaH: 'Que medio está en cada lado', reglaAria: 'Medios nacionais de esquerda a dereita segundo o CIS: {lista}', medio: 'Medio',
    mapaNota: 'Cada punto é un medio nacional, colocado onde o sitúa de media a súa propia audiencia (quen o ten como o seu xornal, cadea ou emisora principal) nunha escala de 1, o máis á esquerda, a 10, o máis á dereita. É o que responde esa xente ao CIS, non unha valoración nosa.',
    verMedios: 'Ver todos os medios e o método',
    asideH: 'Onde sitúa cada medio a súa audiencia',
    asideNota1: 'Media que lle dá a cada medio a xente que o ten como o seu xornal, cadea ou emisora principal, nunha escala de 1, o máis á esquerda, a 10, o máis á dereita. É unha percepción, non unha análise do que publica, e é a mesma medida para todos os medios.',
    asideNota2: 'O punto oco é a media de <b>toda a poboación</b>, que o CIS só pregunta para unha lista de medios e que responde tamén quen non os segue: por iso achega ao centro os menos coñecidos. Con menos de {few} respostas a media é orientativa. «Sen dato» significa que o CIS non ofrece unha media fiable e non lle asignamos ningunha.',
    audien: ['Audien.', 'Media que lle dá a súa audiencia'], pobl: ['Pobo.', 'Media que lle dá toda a poboación'], regionales: 'Ver tamén os {n} medios rexionais',
    fuente: 'Fonte: {src}, {n} entrevistas; cálculo propio cos seus microdatos. {nota}', verEstudio: 'Ver o estudo do CIS', respuestas: '{n} respostas',
    reglaIzq: '1 · Máis á esquerda', reglaDer: 'Máis á dereita · 10', reglaMedio: '5,5',
    partes: {
      kicker: 'Titulares · {n} medios · Actualizado o {f}', todas: 'Todas ({n})', dos: 'Contadas polos dous lados ({n})', uno: 'Só por un lado ({n})',
      buscarSr: 'Busca unha noticia ou un medio', buscarPh: 'Busca unha noticia ou un medio',
      leyenda: { izquierda: 'Máis á esquerda', centro: 'Centro', derecha: 'Máis á dereita' }, leyendaFila: '{lado} ({tramo}) · {n} medios',
      tramos: { izquierda: '1 a 4,6', centro: '4,6 a 6,4', derecha: '6,4 a 10' }, sinDatoCis: 'Sen dato do CIS · {n}',
      nombreLado: { izquierda: 'Esquerda', centro: 'Centro', derecha: 'Dereita' }, enLado: { izquierda: '{n} á esquerda', centro: '{n} no centro', derecha: '{n} á dereita' },
      sinDatoN: '{n} sen dato', ariaBarra: 'Medios que a contan: {lista}', ninguno: 'ningún', y: ' e ',
      cabecera: [' · e {n} cabeceira máis', ' · e {n} cabeceiras máis'], lcMas: '{n} máis na lista completa',
      lcNada: 'Ningún dos {n} medios deste lado ten un titular agrupado con esta noticia. Pode ser un erro de agrupación.',
      mismoTitular: ' · Mesmo titular en {lista}', sinDato: 'Sen dato',
      cabeza: '{n} medios · desde o {f}', soloUnLado: 'Só un lado',
      itemsHead: ['Medio', 'Orientación', 'Titular, de esquerda a dereita', 'Titulares de esquerda a dereita, coa media que lle dá a cada medio a súa audiencia (CIS, 1 a 10)'],
      verTitulares: 'Ver os {n} titulares', avisarError: 'Avisar dun erro na agrupación',
      verMas: 'Ver máis noticias', paginasAria: 'Páxinas de titulares', pagina: 'Páxina {n}',
      ciegosH: 'Puntos cegos',
      ciegosNota: 'Noticias que contan {min} medios nacionais ou máis e ningún medio dun lado, comprobado tamén nos titulares soltos dese lado. Ordenadas pola parte dos medios do outro lado que a contan: a web segue {d} medios á dereita e {i} á esquerda.',
      sinMedios: { izquierda: 'Sen medios da esquerda', derecha: 'Sen medios da dereita' }, ninguna: 'Ningunha nas últimas {h} horas.',
      fallo: 'Pode ser un erro de agrupación, non un silencio.', comoSeCalcula: 'Como se calcula',
      ultimosH: 'Últimos titulares',
      ultimosLead: 'Os {n} máis recentes de todos os medios, agrupados ou non. Cada un liga ao seu medio. A raiña co punto di onde sitúa a ese medio a súa audiencia: máis á esquerda ou máis á dereita.',
      posTitle: 'A súa audiencia sitúao en {x} (CIS, de 1 a 10)', sinDatoCisCorto: 'Sen dato do CIS',
      ctxAria: 'Datos relacionados co asunto', ctxH: 'O asunto, en datos', ctxP: 'Contexto nacional. Estas cifras non verifican o que afirma o titular.', ctxEspana: 'España · Ver serie e gráfica', ctxFuente: 'Fonte:',
    },
    js: {
      verN: 'Ver {n} noticias máis (quedan {r})', cargando: 'Cargando noticias…', mostradas: '{w} noticias amosadas de {m}.', ninguna: 'Ningunha noticia coincide con eses filtros.',
      fallo: 'Non se puideron cargar todas as noticias. Podes abrir as súas ligazóns ou ', reintentar: 'Tentar de novo', ocultar: 'Agochar a lista', verLos: 'Ver os {n} titulares',
      soloNac: 'Ver só os medios nacionais', tambienReg: 'Ver tamén os {n} medios rexionais',
    },
  },
  eu: {
    title: 'Izenburuak: albiste bera, alde bakoitzak kontatuta', titleN: 'Izenburuak: {n}. orria',
    description: 'Albiste bera hedabide bakoitzak kontatuta: izenburua, esteka eta orientazioa bere audientziaren arabera (CIS).', descriptionN: ' {n}. orria ({t} guztira).',
    h1: 'Albiste bera, alde bakoitzak kontatuta',
    lead: 'Albiste bakoitzak bere izenburuak hiru zutabetan banatzen ditu, hedabidea bere audientziak non kokatzen duen kontuan hartuta (CIS, 3511. azterlana). Jatorrizko izenburuak eta haien esteka soilik: ez laburpenik, ez gure iritzirik.',
    enCastellano: 'Izenburuak hedabide bakoitzarenak dira, gaztelaniaz.',
    mapaSummary: 'Non kokatzen dituen hedabideak beren audientziak', mapaH: 'Zein hedabide dagoen alde bakoitzean', reglaAria: 'Estatuko hedabideak ezkerretik eskuinera CISen arabera: {lista}', medio: 'Hedabidea',
    mapaNota: 'Puntu bakoitza estatuko hedabide bat da, bere audientziak (bere egunkari, kate edo irrati nagusitzat duenak) batez beste kokatzen duen tokian jarrita, 1etik (ezkerrerago) 10era (eskuinerago) bitarteko eskalan. Jende horrek CISi erantzuten diona da, ez gure balorazio bat.',
    verMedios: 'Ikusi hedabide guztiak eta metodoa',
    asideH: 'Non kokatzen duen hedabide bakoitza bere audientziak',
    asideNota1: 'Hedabide bakoitzari bere egunkari, kate edo irrati nagusitzat duen jendeak ematen dion batez bestekoa, 1etik (ezkerrerago) 10era (eskuinerago) bitarteko eskalan. Pertzepzio bat da, ez argitaratzen duenaren azterketa, eta neurri bera da hedabide guztientzat.',
    asideNota2: 'Puntu hutsa <b>biztanleria osoaren</b> batez bestekoa da; CISek hedabide-zerrenda baterako bakarrik galdetzen du, eta jarraitzen ez dituenak ere erantzuten du: horregatik hurbiltzen ditu zentrora ezagunenak ez direnak. {few} erantzun baino gutxiagorekin batez bestekoa gutxi gorabeherakoa da. «Daturik ez» esan nahi du CISek ez duela batez besteko fidagarririk ematen eta guk ez diogula bat esleitzen.',
    audien: ['Audien.', 'Bere audientziak ematen dion batez bestekoa'], pobl: ['Bizt.', 'Biztanleria osoak ematen dion batez bestekoa'], regionales: 'Ikusi eskualdeko {n} hedabideak ere',
    fuente: 'Iturria: {src}, {n} elkarrizketa; geuk kalkulatua haren mikrodatuekin. {nota}', verEstudio: 'Ikusi CISen azterlana', respuestas: '{n} erantzun',
    reglaIzq: '1 · Ezkerrerago', reglaDer: 'Eskuinerago · 10', reglaMedio: '5,5',
    partes: {
      kicker: 'Izenburuak · {n} hedabide · Eguneratua: {f}', todas: 'Guztiak ({n})', dos: 'Bi aldeek kontatuak ({n})', uno: 'Alde batek bakarrik ({n})',
      buscarSr: 'Bilatu albiste bat edo hedabide bat', buscarPh: 'Bilatu albiste bat edo hedabide bat',
      leyenda: { izquierda: 'Ezkerrerago', centro: 'Zentroa', derecha: 'Eskuinerago' }, leyendaFila: '{lado} ({tramo}) · {n} hedabide',
      tramos: { izquierda: '1–4,6', centro: '4,6–6,4', derecha: '6,4–10' }, sinDatoCis: 'CISen daturik ez · {n}',
      nombreLado: { izquierda: 'Ezkerra', centro: 'Zentroa', derecha: 'Eskuina' }, enLado: { izquierda: 'ezkerrean: {n}', centro: 'zentroan: {n}', derecha: 'eskuinean: {n}' },
      sinDatoN: 'daturik gabe: {n}', ariaBarra: 'Kontatzen duten hedabideak: {lista}', ninguno: 'bat ere ez', y: ' eta ',
      cabecera: [' · eta beste goiburu {n}', ' · eta beste {n} goiburu'], lcMas: 'Beste {n} zerrenda osoan',
      lcNada: 'Alde honetako {n} hedabideetatik batek ere ez du albiste honekin taldekatutako izenbururik. Taldekatze-akats bat izan daiteke.',
      mismoTitular: ' · Izenburu bera: {lista}', sinDato: 'Daturik ez',
      cabeza: '{n} hedabide · noiztik: {f}', soloUnLado: 'Alde bakarra',
      itemsHead: ['Hedabidea', 'Orientazioa', 'Izenburua, ezkerretik eskuinera', 'Izenburuak ezkerretik eskuinera, hedabide bakoitzari bere audientziak ematen dion batez bestekoarekin (CIS, 1etik 10era)'],
      verTitulares: 'Ikusi {n} izenburuak', avisarError: 'Taldekatze-akats baten berri eman',
      verMas: 'Ikusi albiste gehiago', paginasAria: 'Izenburuen orriak', pagina: '{n}. orria',
      ciegosH: 'Puntu itsuak',
      ciegosNota: 'Estatuko {min} hedabidek edo gehiagok kontatzen dituzten albisteak, alde bateko hedabiderik gabe; alde horretako izenburu solteetan ere egiaztatua. Kontatzen duten beste aldeko hedabideen zatiaren arabera ordenatuak: webguneak {d} hedabide jarraitzen ditu eskuinean eta {i} ezkerrean.',
      sinMedios: { izquierda: 'Ezkerreko hedabiderik gabe', derecha: 'Eskuineko hedabiderik gabe' }, ninguna: 'Bat ere ez azken {h} orduetan.',
      fallo: 'Taldekatze-akats bat izan daiteke, ez isiltasun bat.', comoSeCalcula: 'Nola kalkulatzen den',
      ultimosH: 'Azken izenburuak',
      ultimosLead: 'Hedabide guztien {n} berrienak, taldekatuak edo ez. Bakoitzak bere hedabidera estekatzen du. Puntudun marrak esaten du hedabide hori bere audientziak non kokatzen duen: ezkerrerago edo eskuinerago.',
      posTitle: 'Bere audientziak hemen kokatzen du: {x} (CIS, 1etik 10era)', sinDatoCisCorto: 'CISen daturik ez',
      ctxAria: 'Gaiarekin lotutako datuak', ctxH: 'Gaia, datuetan', ctxP: 'Estatuko testuingurua. Zifra hauek ez dute egiaztatzen izenburuak dioena.', ctxEspana: 'Espainia · Ikusi seriea eta grafikoa', ctxFuente: 'Iturria:',
    },
    js: {
      verN: 'Ikusi beste {n} albiste ({r} geratzen dira)', cargando: 'Albisteak kargatzen…', mostradas: '{w} albiste erakutsita, {m} guztira.', ninguna: 'Ez dago iragazki horiekin bat datorren albisterik.',
      fallo: 'Ezin izan dira albiste guztiak kargatu. Haien estekak ireki ditzakezu edo ', reintentar: 'Saiatu berriro', ocultar: 'Ezkutatu zerrenda', verLos: 'Ikusi {n} izenburuak',
      soloNac: 'Ikusi estatuko hedabideak bakarrik', tambienReg: 'Ikusi eskualdeko {n} hedabideak ere',
    },
  },
};

const MES_CORTO: Record<Idioma, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ca: ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.'],
  gl: ['xan.', 'feb.', 'mar.', 'abr.', 'maio', 'xuño', 'xul.', 'ago.', 'set.', 'out.', 'nov.', 'dec.'],
  eu: ['urt.', 'ots.', 'mar.', 'api.', 'mai.', 'eka.', 'uzt.', 'abu.', 'ira.', 'urr.', 'aza.', 'abe.'],
};
/** Día, mes y hora peninsular, como fmtDateTime en castellano: «15 Dec, 05:58». */
export function fechaHoraNoticiaL(l: Idioma, iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  const p = Object.fromEntries(new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Madrid' })
    .formatToParts(dt).map((x) => [x.type, x.value]));
  const mes = MES_CORTO[l][Number(p.month) - 1];
  return l === 'eu' ? `${mes} ${p.day}, ${p.hour}:${p.minute}` : `${p.day} ${mes}, ${p.hour}:${p.minute}`;
}
