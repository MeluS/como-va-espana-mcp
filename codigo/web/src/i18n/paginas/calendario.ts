// /calendario/ (cuándo sale cada dato oficial y cuándo llega a la web) en castellano, inglés, catalán, gallego y euskera.
// La página es un solo componente para las cinco lenguas (src/components/calendario/PaginaCalendario.astro) y estos son
// sus textos. Los nombres de las publicaciones, las fuentes y los organismos van por su texto en castellano:
// scripts/traducciones.test.mjs falla si llega uno sin traducir. Los títulos de los informes de los organismos se quedan
// en castellano. Traducción hecha a mano. Sin imports de node.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_CALENDARIO: Cuatro = ['calendar', 'calendari', 'calendario', 'egutegia'];
export const calendarioHref = (l: Idioma | 'es') => (l === 'es' ? '/calendario/' : `/${l}/${RUTA_CALENDARIO[K[l]]}/`);

/** Nombres de las publicaciones, fuentes, organismos y notas del calendario, por su texto en castellano. */
export const TEXTOS_CAL: Record<string, Cuatro> = {
  'Coste laboral anual': ['Annual labour cost', 'Cost laboral anual', 'Custo laboral anual', 'Urteko lan-kostua'],
  'Coste laboral por hora': ['Labour cost per hour', 'Cost laboral per hora', 'Custo laboral por hora', 'Orduko lan-kostua'],
  'Divorcios y separaciones': ['Divorces and separations', 'Divorcis i separacions', 'Divorcios e separacións', 'Dibortzioak eta banantzeak'],
  'Empresas con asalariados que nacen y desaparecen': ['Employer firms that are born and disappear', 'Empreses amb assalariats que neixen i desapareixen', 'Empresas con asalariados que nacen e desaparecen', 'Sortzen eta desagertzen diren soldatapekodun enpresak'],
  'Existencias del comercio': ['Trade inventories', 'Existències del comerç', 'Existencias do comercio', 'Merkataritzako izakinak'],
  'Flujos entre el empleo y el paro': ['Flows between employment and unemployment', 'Fluxos entre l\'ocupació i l\'atur', 'Fluxos entre o emprego e o paro', 'Enpleguaren eta langabeziaren arteko fluxuak'],
  'Matrimonios, partos y muertes fetales': ['Marriages, childbirths and foetal deaths', 'Matrimonis, parts i morts fetals', 'Matrimonios, partos e mortes fetais', 'Ezkontzak, erditzeak eta fetu-heriotzak'],
  'Menores condenados': ['Convicted minors', 'Menors condemnats', 'Menores condenados', 'Kondenatutako adingabeak'],
  'Precio del trabajo': ['Price of labour', 'Preu del treball', 'Prezo do traballo', 'Lanaren prezioa'],
  'Precios de los servicios a empresas': ['Business services prices', 'Preus dels serveis a empreses', 'Prezos dos servizos a empresas', 'Enpresentzako zerbitzuen prezioak'],
  'Transporte en tren': ['Rail transport', 'Transport en tren', 'Transporte en tren', 'Trenezko garraioa'],
  'Ventas de las empresas': ['Business sales', 'Vendes de les empreses', 'Vendas das empresas', 'Enpresen salmentak'],
  'Violencia doméstica y de género (registro)': ['Domestic and gender violence (register)', 'Violència domèstica i de gènere (registre)', 'Violencia doméstica e de xénero (rexistro)', 'Etxeko eta genero-indarkeria (erregistroa)'],
  'Índice de Garantía de Competitividad': ['Competitiveness Guarantee Index', 'Índex de garantia de competitivitat', 'Índice de garantía de competitividade', 'Lehiakortasuna Bermatzeko Indizea'],
  'Índice para actualizar los alquileres (IRAV)': ['Index for updating rents (IRAV)', 'Índex per actualitzar els lloguers (IRAV)', 'Índice para actualizar os alugueiros (IRAV)', 'Alokairuak eguneratzeko indizea (IRAV)'],
  'Afiliación a la Seguridad Social': ['Social Security registrations', 'Afiliació a la Seguretat Social', 'Afiliación á Seguridade Social', 'Gizarte Segurantzako afiliazioa'],
  'Ahorro de los hogares y cuentas de las empresas': ['Household saving and company accounts', 'Estalvi de les llars i comptes de les empreses', 'Aforro dos fogares e contas das empresas', 'Etxeen aurrezkia eta enpresen kontuak'],
  'Apartamentos, campings y casas rurales': ['Apartments, campsites and rural houses', 'Apartaments, càmpings i cases rurals', 'Apartamentos, campings e casas rurais', 'Apartamentuak, kanpinak eta landetxeak'],
  'Comercio minorista': ['Retail trade', 'Comerç minorista', 'Comercio polo miúdo', 'Txikizkako merkataritza'],
  'Compraventas de viviendas': ['Home sales', 'Compravendes d\'habitatges', 'Compravendas de vivendas', 'Etxebizitzen salerosketak'],
  'Confianza empresarial': ['Business confidence', 'Confiança empresarial', 'Confianza empresarial', 'Enpresen konfiantza'],
  'Coste laboral y salarios del trimestre': ['Labour costs and wages for the quarter', 'Cost laboral i salaris del trimestre', 'Custo laboral e salarios do trimestre', 'Hiruhilekoko lan-kostua eta soldatak'],
  'Defunciones': ['Deaths', 'Defuncions', 'Defuncións', 'Heriotzak'],
  'Deuda pública': ['Public debt', 'Deute públic', 'Débeda pública', 'Zor publikoa'],
  'Ejecuciones hipotecarias': ['Mortgage foreclosures', 'Execucions hipotecàries', 'Execucións hipotecarias', 'Hipoteka-betearazpenak'],
  'Encuesta de Población Activa (EPA)': ['Labour Force Survey (EPA)', 'Enquesta de Població Activa (EPA)', 'Enquisa de Poboación Activa (EPA)', 'Biztanleria Aktiboaren Inkesta (EPA)'],
  'Gasto de los turistas (EGATUR)': ['Tourist spending (EGATUR)', 'Despesa dels turistes (EGATUR)', 'Gasto dos turistas (EGATUR)', 'Turisten gastua (EGATUR)'],
  'Hipotecas': ['Mortgages', 'Hipoteques', 'Hipotecas', 'Hipotekak'],
  'Hoteles (viajeros, noches, ocupación y precio)': ['Hotels (guests, nights, occupancy and price)', 'Hotels (viatgers, nits, ocupació i preu)', 'Hoteis (viaxeiros, noites, ocupación e prezo)', 'Hotelak (bidaiariak, gauak, okupazioa eta prezioa)'],
  'IPC': ['CPI', 'IPC', 'IPC', 'KPI'],
  'IPC armonizado (IPCA)': ['Harmonised CPI (HICP)', 'IPC harmonitzat (IPCH)', 'IPC harmonizado (IPCH)', 'KPI harmonizatua (KPIH)'],
  'IPC, dato adelantado': ['CPI, flash estimate', 'IPC, dada avançada', 'IPC, dato adiantado', 'KPI, aurrerapena'],
  'Nacimientos': ['Births', 'Naixements', 'Nacementos', 'Jaiotzak'],
  'PIB': ['GDP', 'PIB', 'PIB', 'BPG'],
  'PIB por comunidades y provincias': ['GDP by region and province', 'PIB per comunitats i províncies', 'PIB por comunidades e provincias', 'BPG erkidego eta probintzien arabera'],
  'Paro registrado': ['Registered unemployment', 'Atur registrat', 'Paro rexistrado', 'Erregistratutako langabezia'],
  'Población': ['Population', 'Població', 'Poboación', 'Biztanleria'],
  'Precio de la vivienda': ['House prices', 'Preu de l\'habitatge', 'Prezo da vivenda', 'Etxebizitzaren prezioa'],
  'Producción de la construcción': ['Construction output', 'Producció de la construcció', 'Produción da construción', 'Eraikuntzaren ekoizpena'],
  'Producción industrial': ['Industrial production', 'Producció industrial', 'Produción industrial', 'Industria-ekoizpena'],
  'Sociedades mercantiles': ['Companies created and dissolved', 'Societats mercantils', 'Sociedades mercantís', 'Merkataritza-sozietateak'],
  'Turistas internacionales (FRONTUR)': ['International tourists (FRONTUR)', 'Turistes internacionals (FRONTUR)', 'Turistas internacionais (FRONTUR)', 'Nazioarteko turistak (FRONTUR)'],
  'Turistas internacionales y su gasto': ['International tourists and their spending', 'Turistes internacionals i la seva despesa', 'Turistas internacionais e o seu gasto', 'Nazioarteko turistak eta haien gastua'],
  'Ventas de las empresas de servicios': ['Service sector turnover', 'Vendes de les empreses de serveis', 'Vendas das empresas de servizos', 'Zerbitzu-enpresen salmentak'],
  'Morosidad del crédito': ['Non-performing loans', 'Morositat del crèdit', 'Morosidade do crédito', 'Kredituen berankortasuna'],
  'Balanza de pagos': ['Balance of payments', 'Balança de pagaments', 'Balanza de pagamentos', 'Ordainketa-balantza'],
  'Ventas de la industria': ['Industrial sales', 'Vendes de la indústria', 'Vendas da industria', 'Industriaren salmentak'],
  // Fuentes y organismos
  'INE': ['INE', 'INE', 'INE', 'INE'],
  'Banco de España': ['Banco de España', 'Banc d\'Espanya', 'Banco de España', 'Espainiako Bankua'],
  'SEPE': ['SEPE', 'SEPE', 'SEPE', 'SEPE'],
  'Seguridad Social': ['Social Security', 'Seguretat Social', 'Seguridade Social', 'Gizarte Segurantza'],
  'AIReF': ['AIReF', 'AIReF', 'AIReF', 'AIReF'],
  'Banco Central Europeo': ['European Central Bank', 'Banc Central Europeu', 'Banco Central Europeo', 'Europako Banku Zentrala'],
  'BCE': ['ECB', 'BCE', 'BCE', 'EBZ'],
  'CNMC': ['CNMC', 'CNMC', 'CNMC', 'CNMC'],
  'Comisión Europea': ['European Commission', 'Comissió Europea', 'Comisión Europea', 'Europako Batzordea'],
  'FMI': ['IMF', 'FMI', 'FMI', 'NDF'],
  'Funcas': ['Funcas', 'Funcas', 'Funcas', 'Funcas'],
  'OCDE': ['OECD', 'OCDE', 'OCDE', 'ELGA'],
  'OCU': ['OCU', 'OCU', 'OCU', 'OCU'],
  'Instituto Nacional de Estadística': ['National Statistics Institute (INE)', 'Institut Nacional d\'Estadística (INE)', 'Instituto Nacional de Estatística (INE)', 'Estatistika Institutu Nazionala (INE)'],
  'Servicio Público de Empleo Estatal, datos de avance': ['State Public Employment Service (SEPE), preliminary data', 'Servei Públic d\'Ocupació Estatal, dades d\'avanç', 'Servizo Público de Emprego Estatal, datos de avance', 'Estatuko Enplegu Zerbitzu Publikoa, aurrerapen-datuak'],
  'Seguridad Social, estadísticas de afiliación': ['Social Security, registration statistics', 'Seguretat Social, estadístiques d\'afiliació', 'Seguridade Social, estatísticas de afiliación', 'Gizarte Segurantza, afiliazio-estatistikak'],
  // Notas y avisos
  'El mismo día': ['Same day', 'El mateix dia', 'O mesmo día', 'Egun berean'],
  'El SEPE cuelga sus tablas unas horas después de la nota de prensa; la web lo recoge en cuanto están.': ['SEPE posts its tables a few hours after the press release; the website picks them up as soon as they are there.', 'El SEPE penja les taules unes hores després de la nota de premsa; el web les recull tan bon punt hi són.', 'O SEPE colga as súas táboas unhas horas despois da nota de prensa; a web recólleas en canto están.', 'SEPEk prentsa-oharra eman eta ordu batzuetara argitaratzen ditu bere taulak; webguneak berehala jasotzen ditu.'],
};
export const textoCal = (l: Idioma, es: string): string | null => TEXTOS_CAL[es]?.[K[l]] ?? null;

export const DIAS_SEMANA: Record<Idioma | 'es', string[]> = {
  es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ca: ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'],
  gl: ['domingo', 'luns', 'martes', 'mércores', 'xoves', 'venres', 'sábado'],
  eu: ['igandea', 'astelehena', 'asteartea', 'asteazkena', 'osteguna', 'ostirala', 'larunbata'],
};

export type TextosCal = {
  title: string; desc: string; rss: string; kicker: string; h1: string; h1Hl: string; lead: string; avisame: string; anadir: string; descargar: string; enCastellano: string;
  ultimoH: string; datosDe: string; verDato: string; publicadoA: string; menosMinuto: string; minutos: string; horas: string;
  sinPub: string; prevista: string; mueve: string; yMas: string; avisameSalga: string; ahora: string; yaWeb: string; yaWebTit: string;
  cuandoTit: string; autoTit: string; nocheTit: string; alMomento: string; esaNoche: string;
  infH: string; infP: string; infArticulos: string; publicadoEl: string; porConfirmar: string;
  comoH: string; como1: string; como2: string; calInformes: string; revisado: string; ultimoDato: string; hoy: string; manana: string;
};

export const CALENDARIO_UI: Record<Idioma | 'es', TextosCal> = {
  es: {
    title: 'Calendario de datos oficiales', desc: 'Qué día y a qué hora publican el INE, el SEPE, la Seguridad Social y el Banco de España el paro, el IPC, la EPA, la vivienda o la deuda, y cuándo llega cada dato a la web.',
    rss: '¿Cómo va España? · Datos nuevos', kicker: 'Calendario · {n} publicaciones en los próximos meses', h1: 'Cuándo sale ', h1Hl: 'cada dato',
    lead: 'El día y la hora a los que las fuentes oficiales publican los datos que sigue esta web. La mayoría se recogen solos a los pocos minutos de salir; el resto, esa misma noche.',
    avisame: 'Avísame cuando salga un dato', anadir: 'Añadir a mi calendario', descargar: 'Descargar el fichero (.ics)', enCastellano: '',
    ultimoH: 'Lo último que ha llegado', datosDe: ' · datos de {p}', verDato: 'Ver el dato', publicadoA: 'Publicado a las {a}, en la web a las {b} ({t} después)',
    menosMinuto: 'menos de un minuto', minutos: '{n} minutos', horas: '{n} horas',
    sinPub: 'Ahora mismo no hay publicaciones anunciadas.', prevista: '. Fecha prevista: segundo día hábil del mes', mueve: 'Mueve {n} indicadores:', yMas: ' y {n} más',
    avisameSalga: 'Avísame cuando salga', ahora: 'Ahora mismo: {v}. Esta publicación puede revisarlo.', yaWeb: 'Ya en la web', yaWebTit: 'El dato ya está en la web',
    cuandoTit: 'La web lo recoge sola en cuanto la fuente cuelga sus tablas', autoTit: 'La web lo recoge sola en cuanto la fuente lo publica', nocheTit: 'La web lo recoge en la descarga de esa noche o cuando llegue a su fuente',
    alMomento: 'Al momento', esaNoche: 'Esa noche',
    infH: 'Informes de los organismos',
    infP: 'Lo que han anunciado el Banco de España, el BCE, la OCDE, el FMI, la Comisión Europea y Funcas. Las salas de prensa de estos organismos, la AIReF y la CNMC se miran cada cinco minutos: lo que dicen sus informes es suyo, y aquí se pone al lado de los datos oficiales.',
    infArticulos: 'Los artículos de cada informe', publicadoEl: '{o} · publicado el {f}, visto a las {h}', porConfirmar: '{f} (por confirmar)',
    comoH: 'Cómo se hace este calendario',
    como1: 'Las fechas salen de los calendarios que publican las propias fuentes y se repasan cada noche, por si alguna cambia. Las horas son las de la península. {a} de las {n} publicaciones se recogen <b>al momento</b>: a su hora, la web pregunta a la fuente cada pocos minutos hasta que el dato aparece y se actualiza sola. Las marcadas como <b>esa noche</b> llegan por un intermediario (por ejemplo, Eurostat para el PIB) y entran en la descarga nocturna.',
    como2: 'El paro registrado y la afiliación a la Seguridad Social no tienen un calendario que se pueda leer con un programa: se publican el segundo día hábil de cada mes a las 9:00 y esa es la fecha que se calcula aquí. El SEPE cuelga sus tablas unas horas después de la nota de prensa, así que el paro registrado llega a la web hacia el mediodía.',
    calInformes: '{o}, calendario de informes', revisado: 'Calendario revisado el {f}.', ultimoDato: 'Ver el último dato de cada indicador', hoy: 'Hoy', manana: 'Mañana',
  },
  en: {
    title: 'Official data calendar', desc: 'The day and time when the INE, SEPE, Social Security and the Banco de España publish unemployment, CPI, the Labour Force Survey, housing or debt figures, and when each one reaches this website.',
    rss: 'How is Spain doing? · New data (in Spanish)', kicker: 'Calendar · {n} releases in the coming months', h1: 'When ', h1Hl: 'each figure comes out',
    lead: 'The day and time at which official sources publish the data this website follows. Most are picked up automatically within minutes of release; the rest, that same night.',
    avisame: 'Alert me when a figure comes out (in Spanish)', anadir: 'Add to my calendar', descargar: 'Download the file (.ics)', enCastellano: 'The calendar file is in Spanish.',
    ultimoH: 'The latest to arrive', datosDe: ' · data for {p}', verDato: 'See the figure', publicadoA: 'Published at {a}, on the website at {b} ({t} later)',
    menosMinuto: 'less than a minute', minutos: '{n} minutes', horas: '{n} hours',
    sinPub: 'There are no releases announced right now.', prevista: '. Expected date: second working day of the month', mueve: 'Updates {n} indicators:', yMas: ' and {n} more',
    avisameSalga: 'Alert me when it comes out (in Spanish)', ahora: 'Right now: {v}. This release may revise it.', yaWeb: 'Already on the website', yaWebTit: 'The figure is already on the website',
    cuandoTit: 'The website picks it up automatically as soon as the source posts its tables', autoTit: 'The website picks it up automatically as soon as the source publishes it', nocheTit: 'The website picks it up in that night\'s download or when it reaches its source',
    alMomento: 'Straight away', esaNoche: 'That night',
    infH: 'Reports from the organisations',
    infP: 'What the Banco de España, the ECB, the OECD, the IMF, the European Commission and Funcas have announced. The press rooms of these organisations, AIReF and the CNMC are checked every five minutes: what their reports say is theirs, and here it is set next to the official data.',
    infArticulos: 'The articles on each report (in Spanish)', publicadoEl: '{o} · published on {f}, seen at {h}', porConfirmar: '{f} (to be confirmed)',
    comoH: 'How this calendar is made',
    como1: 'The dates come from the calendars the sources themselves publish and are checked every night in case any change. Times are Spanish mainland times. {a} of the {n} releases are picked up <b>straight away</b>: at the set time, the website asks the source every few minutes until the figure appears and then updates itself. Those marked <b>that night</b> come through an intermediary (for example, Eurostat for GDP) and go into the nightly download.',
    como2: 'Registered unemployment and Social Security registrations have no calendar that a program can read: they are published on the second working day of each month at 9:00, and that is the date calculated here. SEPE posts its tables a few hours after the press release, so registered unemployment reaches the website around midday.',
    calInformes: '{o}, report calendar', revisado: 'Calendar checked on {f}.', ultimoDato: 'See the latest figure for each indicator (in Spanish)', hoy: 'Today', manana: 'Tomorrow',
  },
  ca: {
    title: 'Calendari de dades oficials', desc: 'Quin dia i a quina hora publiquen l\'INE, el SEPE, la Seguretat Social i el Banc d\'Espanya l\'atur, l\'IPC, l\'EPA, l\'habitatge o el deute, i quan arriba cada dada al web.',
    rss: 'Com va Espanya? · Dades noves (en castellà)', kicker: 'Calendari · {n} publicacions els propers mesos', h1: 'Quan surt ', h1Hl: 'cada dada',
    lead: 'El dia i l\'hora a què les fonts oficials publiquen les dades que segueix aquest web. La majoria es recullen soles pocs minuts després de sortir; la resta, aquella mateixa nit.',
    avisame: 'Avisa\'m quan surti una dada (en castellà)', anadir: 'Afegir al meu calendari', descargar: 'Descarregar el fitxer (.ics)', enCastellano: 'El fitxer del calendari és en castellà.',
    ultimoH: 'L\'últim que ha arribat', datosDe: ' · dades {dp}', verDato: 'Veure la dada', publicadoA: 'Publicat a les {a}, al web a les {b} ({t} després)',
    menosMinuto: 'menys d\'un minut', minutos: '{n} minuts', horas: '{n} hores',
    sinPub: 'Ara mateix no hi ha publicacions anunciades.', prevista: '. Data prevista: segon dia hàbil del mes', mueve: 'Mou {n} indicadors:', yMas: ' i {n} més',
    avisameSalga: 'Avisa\'m quan surti (en castellà)', ahora: 'Ara mateix: {v}. Aquesta publicació la pot revisar.', yaWeb: 'Ja al web', yaWebTit: 'La dada ja és al web',
    cuandoTit: 'El web la recull sola tan bon punt la font penja les taules', autoTit: 'El web la recull sola tan bon punt la font la publica', nocheTit: 'El web la recull a la descàrrega d\'aquella nit o quan arribi a la seva font',
    alMomento: 'Al moment', esaNoche: 'Aquella nit',
    infH: 'Informes dels organismes',
    infP: 'El que han anunciat el Banc d\'Espanya, el BCE, l\'OCDE, l\'FMI, la Comissió Europea i Funcas. Les sales de premsa d\'aquests organismes, l\'AIReF i la CNMC es miren cada cinc minuts: el que diuen els seus informes és seu, i aquí es posa al costat de les dades oficials.',
    infArticulos: 'Els articles de cada informe (en castellà)', publicadoEl: '{o} · publicat el {f}, vist a les {h}', porConfirmar: '{f} (per confirmar)',
    comoH: 'Com es fa aquest calendari',
    como1: 'Les dates surten dels calendaris que publiquen les mateixes fonts i es repassen cada nit, per si en canvia alguna. Les hores són les de la península. {a} de les {n} publicacions es recullen <b>al moment</b>: a la seva hora, el web pregunta a la font cada pocs minuts fins que la dada apareix i s\'actualitza sol. Les marcades com a <b>aquella nit</b> arriben per un intermediari (per exemple, Eurostat per al PIB) i entren a la descàrrega nocturna.',
    como2: 'L\'atur registrat i l\'afiliació a la Seguretat Social no tenen un calendari que es pugui llegir amb un programa: es publiquen el segon dia hàbil de cada mes a les 9.00 i aquesta és la data que es calcula aquí. El SEPE penja les taules unes hores després de la nota de premsa, així que l\'atur registrat arriba al web cap al migdia.',
    calInformes: '{o}, calendari d\'informes', revisado: 'Calendari revisat el {f}.', ultimoDato: 'Veure l\'última dada de cada indicador (en castellà)', hoy: 'Avui', manana: 'Demà',
  },
  gl: {
    title: 'Calendario de datos oficiais', desc: 'Que día e a que hora publican o INE, o SEPE, a Seguridade Social e o Banco de España o paro, o IPC, a EPA, a vivenda ou a débeda, e cando chega cada dato á web.',
    rss: 'Como vai España? · Datos novos (en castelán)', kicker: 'Calendario · {n} publicacións nos próximos meses', h1: 'Cando sae ', h1Hl: 'cada dato',
    lead: 'O día e a hora aos que as fontes oficiais publican os datos que segue esta web. A maioría recóllense sós poucos minutos despois de saír; o resto, esa mesma noite.',
    avisame: 'Avísame cando saia un dato (en castelán)', anadir: 'Engadir ao meu calendario', descargar: 'Descargar o ficheiro (.ics)', enCastellano: 'O ficheiro do calendario está en castelán.',
    ultimoH: 'O último que chegou', datosDe: ' · datos de {p}', verDato: 'Ver o dato', publicadoA: 'Publicado ás {a}, na web ás {b} ({t} despois)',
    menosMinuto: 'menos dun minuto', minutos: '{n} minutos', horas: '{n} horas',
    sinPub: 'Agora mesmo non hai publicacións anunciadas.', prevista: '. Data prevista: segundo día hábil do mes', mueve: 'Move {n} indicadores:', yMas: ' e {n} máis',
    avisameSalga: 'Avísame cando saia (en castelán)', ahora: 'Agora mesmo: {v}. Esta publicación pode revisalo.', yaWeb: 'Xa na web', yaWebTit: 'O dato xa está na web',
    cuandoTit: 'A web recólleo soa en canto a fonte colga as súas táboas', autoTit: 'A web recólleo soa en canto a fonte o publica', nocheTit: 'A web recólleo na descarga desa noite ou cando chegue á súa fonte',
    alMomento: 'Ao momento', esaNoche: 'Esa noite',
    infH: 'Informes dos organismos',
    infP: 'O que anunciaron o Banco de España, o BCE, a OCDE, o FMI, a Comisión Europea e Funcas. As salas de prensa destes organismos, a AIReF e a CNMC mírense cada cinco minutos: o que din os seus informes é seu, e aquí ponse ao lado dos datos oficiais.',
    infArticulos: 'Os artigos de cada informe (en castelán)', publicadoEl: '{o} · publicado o {f}, visto ás {h}', porConfirmar: '{f} (por confirmar)',
    comoH: 'Como se fai este calendario',
    como1: 'As datas saen dos calendarios que publican as propias fontes e repásanse cada noite, por se algunha cambia. As horas son as da península. {a} das {n} publicacións recóllense <b>ao momento</b>: á súa hora, a web pregunta á fonte cada poucos minutos ata que o dato aparece e actualízase soa. As marcadas como <b>esa noite</b> chegan por un intermediario (por exemplo, Eurostat para o PIB) e entran na descarga nocturna.',
    como2: 'O paro rexistrado e a afiliación á Seguridade Social non teñen un calendario que se poida ler cun programa: publícanse o segundo día hábil de cada mes ás 9:00 e esa é a data que se calcula aquí. O SEPE colga as súas táboas unhas horas despois da nota de prensa, así que o paro rexistrado chega á web cara ao mediodía.',
    calInformes: '{o}, calendario de informes', revisado: 'Calendario revisado o {f}.', ultimoDato: 'Ver o último dato de cada indicador (en castelán)', hoy: 'Hoxe', manana: 'Mañá',
  },
  eu: {
    title: 'Datu ofizialen egutegia', desc: 'Zein egunetan eta zein ordutan argitaratzen dituzten INEk, SEPEk, Gizarte Segurantzak eta Espainiako Bankuak langabezia, KPIa, EPA, etxebizitza edo zorra, eta datu bakoitza noiz iristen den webgunera.',
    rss: 'Nola dabil Espainia? · Datu berriak (gaztelaniaz)', kicker: 'Egutegia · {n} argitalpen datozen hilabeteetan', h1: 'Noiz ateratzen den ', h1Hl: 'datu bakoitza',
    lead: 'Iturri ofizialek webgune honek jarraitzen dituen datuak argitaratzen dituzten eguna eta ordua. Gehienak bakarrik jasotzen dira, atera eta minutu gutxira; gainerakoak, gau horretan bertan.',
    avisame: 'Abisatu datu bat ateratzen denean (gaztelaniaz)', anadir: 'Gehitu nire egutegira', descargar: 'Deskargatu fitxategia (.ics)', enCastellano: 'Egutegiaren fitxategia gaztelaniaz dago.',
    ultimoH: 'Iritsi den azkena', datosDe: ' · datuak: {p}', verDato: 'Ikusi datua', publicadoA: 'Argitaratua: {a}; webgunean: {b} ({t} geroago)',
    menosMinuto: 'minutu bat baino gutxiago', minutos: '{n} minutu', horas: '{n} ordu',
    sinPub: 'Oraintxe ez dago iragarritako argitalpenik.', prevista: '. Aurreikusitako data: hilabeteko bigarren egun balioduna', mueve: '{n} adierazletan eragiten du:', yMas: ' eta beste {n}',
    avisameSalga: 'Abisatu ateratzen denean (gaztelaniaz)', ahora: 'Oraintxe: {v}. Argitalpen honek berrikus dezake.', yaWeb: 'Webgunean dago', yaWebTit: 'Datua webgunean dago dagoeneko',
    cuandoTit: 'Webguneak bakarrik jasotzen du, iturriak taulak argitaratu bezain laster', autoTit: 'Webguneak bakarrik jasotzen du, iturriak argitaratu bezain laster', nocheTit: 'Webguneak gau horretako deskargan jasotzen du, edo bere iturrira iristen denean',
    alMomento: 'Berehala', esaNoche: 'Gau horretan',
    infH: 'Erakundeen txostenak',
    infP: 'Espainiako Bankuak, EBZk, ELGAk, NDFk, Europako Batzordeak eta Funcasek iragarri dutena. Erakunde horien, AIReFen eta CNMCren prentsa-aretoak bost minuturo begiratzen dira: haien txostenek esaten dutena haiena da, eta hemen datu ofizialen ondoan jartzen da.',
    infArticulos: 'Txosten bakoitzaren artikuluak (gaztelaniaz)', publicadoEl: '{o} · argitaratua: {f}; ikusia: {h}', porConfirmar: '{f} (berresteko)',
    comoH: 'Nola egiten den egutegi hau',
    como1: 'Datak iturriek berek argitaratzen dituzten egutegietatik ateratzen dira, eta gauero berrikusten dira, aldaketaren bat badago ere. Orduak penintsulakoak dira. {n} argitalpenetatik {a} <b>berehala</b> jasotzen dira: bere orduan, webguneak minutu gutxiro galdetzen dio iturriari datua agertu arte, eta bakarrik eguneratzen da. <b>Gau horretan</b> markatutakoak bitartekari baten bidez iristen dira (adibidez, Eurostat BPGrako) eta gaueko deskargan sartzen dira.',
    como2: 'Erregistratutako langabeziak eta Gizarte Segurantzako afiliazioak ez dute programa batek irakur dezakeen egutegirik: hilabete bakoitzeko bigarren egun baliodunean argitaratzen dira, 9:00etan, eta hori da hemen kalkulatzen den data. SEPEk prentsa-oharra eman eta ordu batzuetara argitaratzen ditu bere taulak; beraz, erregistratutako langabezia eguerdi aldera iristen da webgunera.',
    calInformes: '{o}, txostenen egutegia', revisado: 'Egutegia berrikusia: {f}.', ultimoDato: 'Ikusi adierazle bakoitzaren azken datua (gaztelaniaz)', hoy: 'Gaur', manana: 'Bihar',
  },
};
