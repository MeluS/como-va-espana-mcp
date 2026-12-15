// Los estudios de OCU (/fuentes/ocu/, sus fichas y las páginas de supermercados, Navidad y solvencia) en inglés,
// catalán, gallego y euskera. Los textos del catálogo y de las ediciones van en ocu-datos.ts, por su texto en castellano.
import type { Idioma } from '../../lib/idioma';
import { seccionHref } from '../paginas-seccion';

const I = (l: Idioma) => ['en', 'ca', 'gl', 'eu'].indexOf(l);
const RUTA_OCU: Record<Idioma, string> = { en: 'sources/ocu', ca: 'fonts/ocu', gl: 'fontes/ocu', eu: 'iturriak/ocu' };
const RUTA_ESTUDIOS: Record<Idioma, string> = { en: 'studies', ca: 'estudis', gl: 'estudos', eu: 'azterketak' };
/** /fuentes/ocu/ y /fuentes/ocu/estudios/<id>/ en la lengua. */
export const ocuHref = (l: Idioma, estudio?: string) => `/${l}/${RUTA_OCU[l]}/${estudio ? `${RUTA_ESTUDIOS[l]}/${estudio}/` : ''}`;

/** Las tres páginas de tema, con su sección y su dirección en cada lengua. */
export const TEMAS_OCU = {
  supermercados: { seccion: 'precios', es: '/precios/supermercados/', ruta: ['supermarkets', 'supermercats', 'supermercados', 'supermerkatuak'], estudios: ['supermercados', 'observatorio-precios'],
    titulo: 'La compra en el supermercado', lead: 'Qué estudia OCU sobre el coste de la cesta y las diferencias entre supermercados.',
    nota: 'El estudio anual y el observatorio mensual usan cestas y muestras distintas. Cada uno se consulta con su propia edición y metodología; ninguno sustituye al IPC.' },
  navidad: { seccion: 'precios', es: '/precios/navidad/', ruta: ['christmas', 'nadal', 'nadal', 'gabonak'], estudios: ['navidad'],
    titulo: 'Los precios de los alimentos de Navidad', lead: 'Las recogidas de precios de OCU durante la campaña navideña y lo que mide cada una.',
    nota: 'Las comparaciones conservan la unidad de cada producto y la fase de la campaña. Una toma de noviembre no se compara como si fuera el precio de los días previos a Navidad.' },
  solvencia: { seccion: 'empresas-hogares', es: '/empresas-hogares/solvencia/', ruta: ['solvency', 'solvencia', 'solvencia', 'kaudimena'], estudios: ['solvencia-familiar'],
    titulo: 'La solvencia económica de los hogares', lead: 'Cómo estudia OCU la capacidad de las familias para afrontar sus gastos y ahorrar.',
    nota: 'El índice se expresa en puntos de su propia escala. Los porcentajes de dificultades se refieren a los hogares o subgrupos que indica la encuesta; no son intercambiables.' },
} as const;
export type TemaOcu = keyof typeof TEMAS_OCU;
export const temaOcuHref = (l: Idioma, tema: TemaOcu) => `${seccionHref(l, TEMAS_OCU[tema].seccion)}${TEMAS_OCU[tema].ruta[I(l)]}/`;

export interface TextosOcu {
  titulo: string; desc: string; kicker: string; h1a: string; h1hl: string; lead: string; nota: string;
  pills: [string, string, string, string]; estudiosH: string; estudiosNota: string; conResultados: string; fichaEnlace: string;
  ultima: string; restringidoCorto: string; verFicha: string; vacio: string; vacioEnlace: string;
  metodoH: string; metodo1: string; metodo2: string; accesoH: string; acceso: string; webOcu: string; condiciones: string; revisado: string;
  enCastellano: string;
  migas: string; descEstudio: string; kickerFicha: string; noOficial: string; verApartado: string;
  kickerPanel: string; edicionesH: string; restringido: string; fichaEdiciones: string; edicionLabel: string;
  posterior: string; posteriorB: string; periodoEstudiado: string; publicadoPor: string; fechaPendiente: string; estudioOriginal: string;
  resultadosEs: string; originalH: string; originalP: string; leerOcu: string; nuestroResumen: string; descargar: string; condicionesOcu: string;
  sinEdicionH: string; sinEdicion: string; abrirOriginal: string; relacionadosH: string; relacionadosNota: string;
  mostrando: string; laEdicion: string; noDisponibleH: string; noDisponible: string;
  comoSeHizo: string; publicadoOcu: string; trabajoCampo: string; muestra: string; edicionMetodo: string;
  noEspecificado: string; fechaNoConfirmada: string; campoNo: string; hasta: string; muestraNo: string;
  tenerEnCuenta: string; disponibilidadH: string; disponibilidad: string; fuente: string; fuenteEnlace: string; fuenteNota: string;
  kickerTema: string; notaTema: string; notaTemaEnlace: string; descTema: string;
}

export const OCU_UI: Record<Idioma, TextosOcu> = {
  en: {
    titulo: 'OCU studies and data', desc: 'Consumer studies and surveys by OCU: supermarkets, household solvency, Christmas prices and services, with their method and a link to the original.',
    kicker: 'The source and its studies', h1a: 'What ', h1hl: 'the OCU studies', lead: 'The cost of the weekly shop, households’ ability to meet their expenses and the experience with the services they use.',
    nota: 'The Organización de Consumidores y Usuarios (OCU) is a Spanish consumer organisation. Its studies and surveys are not official statistics. Each edition has its own sample, period and method.',
    pills: ['Supermarkets', 'Household solvency', 'Christmas food', 'OCU reports'], estudiosH: 'The studies, one by one', estudiosNota: 'Each sheet says whether it offers results or the link to the original publication.',
    conResultados: 'Results available', fichaEnlace: 'Sheet and link', ultima: 'Period of the latest edition found:', restringidoCorto: ' · Restricted access to the original', verFicha: 'See the sheet and editions',
    vacio: 'The catalogue is waiting for its first edition. You can read the studies on', vacioEnlace: 'the OCU website',
    metodoH: 'How to read these studies',
    metodo1: 'An observed price, an opinion collected in a survey and a solvency index answer different questions. We show collection and publication dates separately, and we keep the definition of each basket and percentage.',
    metodo2: 'Results are compared within the same edition and method. A city in the study does not represent its whole province. A historical edition keeps its date: it does not necessarily describe the current situation.',
    accesoH: 'Access and use', acceso: 'We publish our own summaries of public reports, credited and linked to OCU. Full tables and series need review and documented authorisation before they can be redistributed. OCU’s original content keeps its own terms.',
    webOcu: 'OCU website', condiciones: 'OCU terms of use', revisado: 'Last review of the catalogue: {d}.',
    enCastellano: 'OCU’s results tables, when they can be shown, are in Spanish, as the source publishes them.',
    migas: 'OCU studies', descEstudio: '{r} Editions, period, sample and method of the OCU study.', kickerFicha: 'Source sheet · OCU',
    noOficial: 'A study by a consumer organisation. It is not an official statistic.', verApartado: 'See the related page',
    kickerPanel: 'Consumer study · OCU', edicionesH: 'Editions of the study', restringido: ' · The original detail may require access to OCU.', fichaEdiciones: 'Sheet and editions of the study',
    edicionLabel: 'Edition of the study', posterior: 'There is a later edition with a sheet and a link to the original:', posteriorB: 'The available results are for',
    periodoEstudiado: 'Period studied', publicadoPor: 'Published by OCU: {d}.', fechaPendiente: 'date to be confirmed', estudioOriginal: 'Original study',
    resultadosEs: 'See the results (in Spanish)', originalH: 'Read the results in the original study', originalP: 'On this page you can see the period, the method and the links of this edition.',
    leerOcu: 'Read the study on the OCU website', nuestroResumen: 'Our summary: {t}', descargar: 'Download the authorised results:', condicionesOcu: 'OCU’s terms of use apply.',
    sinEdicionH: 'Read the study on the OCU website', sinEdicion: 'There is no documented edition in this sheet yet.', abrirOriginal: 'Open the original study',
    relacionadosH: 'Related official data', relacionadosNota: 'They have their own definition and reference period.',
    mostrando: 'Showing {x}.', laEdicion: 'the selected edition', noDisponibleH: 'The study is not available yet', noDisponible: 'See the OCU studies we have documented.',
    comoSeHizo: 'How the study was done', publicadoOcu: 'Published by OCU', trabajoCampo: 'Fieldwork', muestra: 'Sample', edicionMetodo: 'Edition of the method',
    noEspecificado: 'Not specified by the source', fechaNoConfirmada: 'Date not confirmed', campoNo: 'Dates not specified in the sheet', hasta: 'to', muestraNo: 'No verified sample size in this sheet',
    tenerEnCuenta: 'What to bear in mind', disponibilidadH: 'Availability of the results',
    disponibilidad: 'The original study keeps its own access and use terms. OCU’s data are not included in this website’s open licence.',
    fuente: 'Source:', fuenteEnlace: 'OCU · method and original study', fuenteNota: 'It is a consumer study, not an official statistic.',
    kickerTema: 'Consumer studies · OCU', notaTema: 'OCU is a consumer organisation. Its studies and surveys are not official statistics.', notaTemaEnlace: 'About the source and the studies available',
    descTema: '{lead} OCU studies, with their period, method and a link to the original.',
  },
  ca: {
    titulo: "Estudis i dades de l'OCU", desc: "Els estudis de consum i les enquestes de l'OCU: supermercats, solvència familiar, preus de Nadal i serveis, amb el mètode i l'enllaç original.",
    kicker: 'La font i els seus estudis', h1a: 'Què ens expliquen ', h1hl: "els estudis de l'OCU", lead: 'El cost de la compra, la capacitat de les llars per afrontar les despeses i l’experiència amb els serveis que fan servir.',
    nota: "L'Organización de Consumidores y Usuarios (OCU) és una organització de consumidors. Els seus estudis i enquestes no són estadístiques oficials. Cada edició té la seva mostra, el seu període i el seu mètode.",
    pills: ['Supermercats', 'Solvència familiar', 'Aliments de Nadal', "Informes de l'OCU"], estudiosH: 'Els estudis, un per un', estudiosNota: "Cada fitxa indica si ofereix resultats o l'enllaç a la publicació original.",
    conResultados: 'Resultats disponibles', fichaEnlace: 'Fitxa i enllaç', ultima: "Període de l'última edició localitzada:", restringidoCorto: ' · Accés original restringit', verFicha: 'Veure la fitxa i les edicions',
    vacio: 'El catàleg està pendent de la primera edició. Pots consultar els estudis a', vacioEnlace: "la web de l'OCU",
    metodoH: 'Com llegir aquests estudis',
    metodo1: "Un preu observat, una opinió recollida en una enquesta i un índex de solvència responen preguntes diferents. Mostrem les dates de recollida i de publicació per separat, i conservem la definició de cada cistella i de cada percentatge.",
    metodo2: "Els resultats es comparen dins de la mateixa edició i el mateix mètode. Una ciutat estudiada no representa tota la seva província. Una edició històrica conserva la seva data: no descriu necessàriament la situació actual.",
    accesoH: 'Accés i ús', acceso: "Publiquem resums propis d'informes públics, amb atribució i enllaç a l'OCU. Les taules i les sèries completes requereixen revisió i autorització documentada per redistribuir-les. Els continguts originals de l'OCU conserven les seves pròpies condicions.",
    webOcu: "Web de l'OCU", condiciones: "Condicions d'ús de l'OCU", revisado: 'Última revisió del catàleg: {d}.',
    enCastellano: "Les taules de resultats de l'OCU, quan es poden mostrar, són en castellà, tal com les publica la font.",
    migas: "Estudis de l'OCU", descEstudio: "{r} Edicions, període, mostra i metodologia de l'estudi de l'OCU.", kickerFicha: 'Fitxa de la font · OCU',
    noOficial: "Estudi d'una organització de consumidors. No és una estadística oficial.", verApartado: "Veure l'apartat relacionat",
    kickerPanel: 'Estudi de consum · OCU', edicionesH: "Edicions de l'estudi", restringido: " · El detall original pot requerir accés a l'OCU.", fichaEdiciones: "Fitxa i edicions de l'estudi",
    edicionLabel: "Edició de l'estudi", posterior: "Hi ha una edició posterior amb fitxa i enllaç a l'original:", posteriorB: 'Els resultats disponibles corresponen a',
    periodoEstudiado: 'Període estudiat', publicadoPor: "Publicat per l'OCU: {d}.", fechaPendiente: 'data pendent de confirmar', estudioOriginal: 'Estudi original',
    resultadosEs: 'Veure els resultats (en castellà)', originalH: "Consulta els resultats a l'estudi original", originalP: "En aquesta pàgina pots consultar el període, la metodologia i els enllaços d'aquesta edició.",
    leerOcu: "Llegir l'estudi a l'OCU", nuestroResumen: 'El nostre resum: {t}', descargar: 'Descarregar els resultats autoritzats:', condicionesOcu: "S'apliquen les condicions d'ús de l'OCU.",
    sinEdicionH: "Consulta l'estudi a l'OCU", sinEdicion: 'Encara no hi ha cap edició documentada en aquesta fitxa.', abrirOriginal: "Obrir l'estudi original",
    relacionadosH: 'Dades oficials relacionades', relacionadosNota: 'Tenen la seva pròpia definició i període de referència.',
    mostrando: "Es mostra {x}.", laEdicion: "l'edició seleccionada", noDisponibleH: "L'estudi encara no està disponible", noDisponible: "Consulta els estudis de l'OCU que tenim documentats.",
    comoSeHizo: "Com es va fer l'estudi", publicadoOcu: "Publicat per l'OCU", trabajoCampo: 'Treball de camp', muestra: 'Mostra', edicionMetodo: 'Edició del mètode',
    noEspecificado: 'No especificat per la font', fechaNoConfirmada: 'Data no confirmada', campoNo: 'Dates no especificades a la fitxa', hasta: 'a', muestraNo: 'Sense mida de mostra verificada en aquesta fitxa',
    tenerEnCuenta: 'Què cal tenir en compte', disponibilidadH: 'Disponibilitat dels resultats',
    disponibilidad: "L'estudi original conserva les seves condicions d'accés i d'ús. Les dades de l'OCU no s'inclouen en la llicència oberta d'aquesta web.",
    fuente: 'Font:', fuenteEnlace: 'OCU · metodologia i estudi original', fuenteNota: 'És un estudi de consum, no una estadística oficial.',
    kickerTema: 'Estudis de consum · OCU', notaTema: "L'OCU és una organització de consumidors. Els seus estudis i enquestes no són estadístiques oficials.", notaTemaEnlace: 'Coneix la font i els estudis disponibles',
    descTema: "{lead} Estudis de l'OCU, amb el període, el mètode i l'enllaç original.",
  },
  gl: {
    titulo: 'Estudos e datos da OCU', desc: 'Os estudos de consumo e as enquisas da OCU: supermercados, solvencia familiar, prezos de Nadal e servizos, co seu método e a ligazón orixinal.',
    kicker: 'A fonte e os seus estudos', h1a: 'Que nos contan ', h1hl: 'os estudos da OCU', lead: 'O custo da compra, a capacidade dos fogares para afrontar os seus gastos e a experiencia cos servizos que usan.',
    nota: 'A Organización de Consumidores y Usuarios (OCU) é unha organización de consumidores. Os seus estudos e enquisas non son estatísticas oficiais. Cada edición ten a súa mostra, período e método.',
    pills: ['Supermercados', 'Solvencia familiar', 'Alimentos de Nadal', 'Informes da OCU'], estudiosH: 'Os estudos, un a un', estudiosNota: 'Cada ficha indica se ofrece resultados ou a ligazón á publicación orixinal.',
    conResultados: 'Resultados dispoñibles', fichaEnlace: 'Ficha e ligazón', ultima: 'Período da última edición localizada:', restringidoCorto: ' · Acceso orixinal restrinxido', verFicha: 'Ver ficha e edicións',
    vacio: 'O catálogo está pendente da súa primeira edición. Podes consultar os estudos en', vacioEnlace: 'a web da OCU',
    metodoH: 'Como ler estes estudos',
    metodo1: 'Un prezo observado, unha opinión recollida nunha enquisa e un índice de solvencia responden preguntas diferentes. Mostramos as datas de recollida e de publicación por separado, e conservamos a definición de cada cesta e porcentaxe.',
    metodo2: 'Os resultados compáranse dentro da mesma edición e método. Unha cidade estudada non representa o conxunto da súa provincia. Unha edición histórica conserva a súa data: non describe necesariamente a situación actual.',
    accesoH: 'Acceso e uso', acceso: 'Publicamos resumos propios de informes públicos, con atribución e ligazón á OCU. As táboas e series completas requiren revisión e autorización documentada para a súa redistribución. Os contidos orixinais da OCU conservan as súas propias condicións.',
    webOcu: 'Web da OCU', condiciones: 'Condicións de uso da OCU', revisado: 'Última revisión do catálogo: {d}.',
    enCastellano: 'As táboas de resultados da OCU, cando se poden mostrar, están en castelán, tal como as publica a fonte.',
    migas: 'Estudos da OCU', descEstudio: '{r} Edicións, período, mostra e metodoloxía do estudo da OCU.', kickerFicha: 'Ficha da fonte · OCU',
    noOficial: 'Estudo dunha organización de consumidores. Non é unha estatística oficial.', verApartado: 'Ver o apartado relacionado',
    kickerPanel: 'Estudo de consumo · OCU', edicionesH: 'Edicións do estudo', restringido: ' · O detalle orixinal pode requirir acceso á OCU.', fichaEdiciones: 'Ficha e edicións do estudo',
    edicionLabel: 'Edición do estudo', posterior: 'Hai unha edición posterior con ficha e ligazón ao orixinal:', posteriorB: 'Os resultados dispoñibles corresponden a',
    periodoEstudiado: 'Período estudado', publicadoPor: 'Publicado pola OCU: {d}.', fechaPendiente: 'data pendente de confirmar', estudioOriginal: 'Estudo orixinal',
    resultadosEs: 'Ver os resultados (en castelán)', originalH: 'Consulta os resultados no estudo orixinal', originalP: 'Nesta páxina podes consultar o período, a metodoloxía e as ligazóns desta edición.',
    leerOcu: 'Ler o estudo na OCU', nuestroResumen: 'O noso resumo: {t}', descargar: 'Descargar os resultados autorizados:', condicionesOcu: 'Aplícanse as condicións de uso da OCU.',
    sinEdicionH: 'Consulta o estudo na OCU', sinEdicion: 'Aínda non hai ningunha edición documentada nesta ficha.', abrirOriginal: 'Abrir o estudo orixinal',
    relacionadosH: 'Datos oficiais relacionados', relacionadosNota: 'Teñen a súa propia definición e período de referencia.',
    mostrando: 'Móstrase {x}.', laEdicion: 'a edición seleccionada', noDisponibleH: 'O estudo aínda non está dispoñible', noDisponible: 'Consulta os estudos da OCU que temos documentados.',
    comoSeHizo: 'Como se fixo o estudo', publicadoOcu: 'Publicado pola OCU', trabajoCampo: 'Traballo de campo', muestra: 'Mostra', edicionMetodo: 'Edición do método',
    noEspecificado: 'Non especificado pola fonte', fechaNoConfirmada: 'Data non confirmada', campoNo: 'Datas non especificadas na ficha', hasta: 'a', muestraNo: 'Sen tamaño de mostra verificado nesta ficha',
    tenerEnCuenta: 'Que hai que ter en conta', disponibilidadH: 'Dispoñibilidade dos resultados',
    disponibilidad: 'O estudo orixinal conserva as súas condicións de acceso e uso. Os datos da OCU non se inclúen na licenza aberta desta web.',
    fuente: 'Fonte:', fuenteEnlace: 'OCU · metodoloxía e estudo orixinal', fuenteNota: 'É un estudo de consumo, non unha estatística oficial.',
    kickerTema: 'Estudos de consumo · OCU', notaTema: 'A OCU é unha organización de consumidores. Os seus estudos e enquisas non son estatísticas oficiais.', notaTemaEnlace: 'Coñece a fonte e os estudos dispoñibles',
    descTema: '{lead} Estudos da OCU, co seu período, método e ligazón orixinal.',
  },
  eu: {
    titulo: 'OCUren azterketak eta datuak', desc: 'OCUren kontsumo-azterketak eta inkestak: supermerkatuak, familien kaudimena, Gabonetako prezioak eta zerbitzuak, metodoarekin eta jatorrizko estekarekin.',
    kicker: 'Iturria eta bere azterketak', h1a: 'Zer kontatzen digute ', h1hl: 'OCUren azterketek', lead: 'Erosketaren kostua, etxeek gastuei aurre egiteko duten gaitasuna eta erabiltzen dituzten zerbitzuekin duten esperientzia.',
    nota: 'Organización de Consumidores y Usuarios (OCU) kontsumitzaileen erakunde bat da. Haren azterketak eta inkestak ez dira estatistika ofizialak. Edizio bakoitzak bere lagina, aldia eta metodoa ditu.',
    pills: ['Supermerkatuak', 'Familien kaudimena', 'Gabonetako elikagaiak', 'OCUren txostenak'], estudiosH: 'Azterketak, banan-banan', estudiosNota: 'Fitxa bakoitzak adierazten du emaitzak dituen edo jatorrizko argitalpenerako esteka.',
    conResultados: 'Emaitzak eskuragarri', fichaEnlace: 'Fitxa eta esteka', ultima: 'Aurkitutako azken edizioaren aldia:', restringidoCorto: ' · Jatorrizkorako sarbide mugatua', verFicha: 'Ikusi fitxa eta edizioak',
    vacio: 'Katalogoa lehen edizioaren zain dago. Azterketak hemen kontsulta ditzakezu:', vacioEnlace: 'OCUren webgunea',
    metodoH: 'Nola irakurri azterketa hauek',
    metodo1: 'Behatutako prezio batek, inkesta batean jasotako iritzi batek eta kaudimen-indize batek galdera desberdinei erantzuten diete. Bilketa- eta argitalpen-datak bereizita erakusten ditugu, eta saski eta ehuneko bakoitzaren definizioa gordetzen dugu.',
    metodo2: 'Emaitzak edizio eta metodo beraren barruan alderatzen dira. Aztertutako hiri batek ez du bere probintzia osoa ordezkatzen. Edizio historiko batek bere data gordetzen du: ez du nahitaez gaur egungo egoera deskribatzen.',
    accesoH: 'Sarbidea eta erabilera', acceso: 'Txosten publikoen laburpen propioak argitaratzen ditugu, OCU aipatuta eta estekatuta. Taula eta serie osoak berriz banatzeko, berrikuspena eta baimen dokumentatua behar dira. OCUren jatorrizko edukiek beren baldintzak gordetzen dituzte.',
    webOcu: 'OCUren webgunea', condiciones: 'OCUren erabilera-baldintzak', revisado: 'Katalogoaren azken berrikuspena: {d}.',
    enCastellano: 'OCUren emaitza-taulak, erakuts daitezkeenean, gaztelaniaz daude, iturriak argitaratzen dituen bezala.',
    migas: 'OCUren azterketak', descEstudio: '{r} OCUren azterketaren edizioak, aldia, lagina eta metodologia.', kickerFicha: 'Iturriaren fitxa · OCU',
    noOficial: 'Kontsumitzaileen erakunde baten azterketa. Ez da estatistika ofiziala.', verApartado: 'Ikusi lotutako atala',
    kickerPanel: 'Kontsumo-azterketa · OCU', edicionesH: 'Azterketaren edizioak', restringido: ' · Jatorrizko xehetasunak OCUrako sarbidea eska dezake.', fichaEdiciones: 'Azterketaren fitxa eta edizioak',
    edicionLabel: 'Azterketaren edizioa', posterior: 'Geroagoko edizio bat dago, fitxarekin eta jatorrizkorako estekarekin:', posteriorB: 'Eskuragarri dauden emaitzak edizio honi dagozkio:',
    periodoEstudiado: 'Aztertutako aldia', publicadoPor: 'OCUk argitaratua: {d}.', fechaPendiente: 'data berresteke', estudioOriginal: 'Jatorrizko azterketa',
    resultadosEs: 'Ikusi emaitzak (gaztelaniaz)', originalH: 'Kontsultatu emaitzak jatorrizko azterketan', originalP: 'Orri honetan edizio honen aldia, metodologia eta estekak kontsulta ditzakezu.',
    leerOcu: 'Irakurri azterketa OCUren webgunean', nuestroResumen: 'Gure laburpena: {t}', descargar: 'Deskargatu baimendutako emaitzak:', condicionesOcu: 'OCUren erabilera-baldintzak aplikatzen dira.',
    sinEdicionH: 'Kontsultatu azterketa OCUren webgunean', sinEdicion: 'Oraindik ez dago edizio dokumentaturik fitxa honetan.', abrirOriginal: 'Ireki jatorrizko azterketa',
    relacionadosH: 'Lotutako datu ofizialak', relacionadosNota: 'Bakoitzak bere definizioa eta erreferentzia-aldia ditu.',
    mostrando: 'Erakusten: {x}.', laEdicion: 'hautatutako edizioa', noDisponibleH: 'Azterketa ez dago oraindik eskuragarri', noDisponible: 'Kontsultatu dokumentatuta ditugun OCUren azterketak.',
    comoSeHizo: 'Nola egin zen azterketa', publicadoOcu: 'OCUk argitaratua', trabajoCampo: 'Landa-lana', muestra: 'Lagina', edicionMetodo: 'Metodoaren edizioa',
    noEspecificado: 'Iturriak ez du zehaztu', fechaNoConfirmada: 'Data berretsi gabe', campoNo: 'Datak ez daude fitxan zehaztuta', hasta: '–', muestraNo: 'Ez dago lagin-tamaina egiaztaturik fitxa honetan',
    tenerEnCuenta: 'Kontuan hartu beharrekoak', disponibilidadH: 'Emaitzen eskuragarritasuna',
    disponibilidad: 'Jatorrizko azterketak bere sarbide- eta erabilera-baldintzak gordetzen ditu. OCUren datuak ez daude webgune honen lizentzia irekian.',
    fuente: 'Iturria:', fuenteEnlace: 'OCU · metodologia eta jatorrizko azterketa', fuenteNota: 'Kontsumo-azterketa bat da, ez estatistika ofiziala.',
    kickerTema: 'Kontsumo-azterketak · OCU', notaTema: 'OCU kontsumitzaileen erakunde bat da. Haren azterketak eta inkestak ez dira estatistika ofizialak.', notaTemaEnlace: 'Ezagutu iturria eta eskuragarri dauden azterketak',
    descTema: '{lead} OCUren azterketak, aldiarekin, metodoarekin eta jatorrizko estekarekin.',
  },
};
