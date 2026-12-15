// Sala de prensa (/prensa/, /prensa/kit/, /prensa/errores/) y «Prensa local» (/prensa-local/) en inglés, catalán,
// gallego y euskera (fase 4 de «traducir la web», 15-12-2026). Los ejemplos con el último dato de la guía de errores los
// escribe lib/prensa-errores-lengua.ts con las plantillas de aquí. Sin imports de node.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_PRENSA: Cuatro = ['press', 'premsa', 'prensa', 'prentsa'];
export const RUTA_ERRORES: Cuatro = ['common-mistakes', 'errors-frequents', 'erros-frecuentes', 'ohiko-akatsak'];
export const RUTA_PRENSA_LOCAL: Cuatro = ['local-press', 'premsa-local', 'prensa-local', 'tokiko-prentsa'];
export const prensaHref = (l: Idioma, sub?: 'kit' | 'errores') => `/${l}/${RUTA_PRENSA[K[l]]}/${sub === 'kit' ? 'kit/' : sub === 'errores' ? `${RUTA_ERRORES[K[l]]}/` : ''}`;
export const prensaLocalHref = (l: Idioma) => `/${l}/${RUTA_PRENSA_LOCAL[K[l]]}/`;

/** Estado de un dato (series[].estado) en cada lengua. */
export const ESTADOS_L: Record<string, Cuatro> = {
  provisional: ['provisional', 'provisional', 'provisional', 'behin-behinekoa'],
  avance: ['a flash estimate', 'un avanç', 'un avance', 'aurrerapen bat'],
  estimado: ['estimated', 'estimat', 'estimado', 'zenbatetsia'],
  definitivo: ['final', 'definitiu', 'definitivo', 'behin betikoa'],
};
export const estadoL = (l: Idioma, s: string) => ESTADOS_L[s]?.[K[l]] ?? s;

// --- /prensa/ -----------------------------------------------------------------------------------------------------
export type Herramienta = { t: string; d: string; l: string; href: string };
export type TextosPrensa = {
  title: string; description: string; kicker: string; h1: string; lead: string; agenda: string; hora: string; vacio: string;
  avisame: string; anadir: string; viernes: string; calendario: string; ultimo: string; paraTuPieza: string; publicado: string;
  fuenteOrig: string; cita: string; copiar: string; imagen: string; articulo: string; frente: [string, string]; otros: string; todas: string;
  usar: string; herramientas: Herramienta[]; condiciones: string; condTexto: string; contacto: string; contTexto: string; marca: string; marcaTexto: string;
  kitPill: string; pie: string; datoDe: string; estimada: string; hoy: string; manana: string; enCastellano: string; fuente: string; via: string;
};

export const PRENSA_UI: Record<Idioma, TextosPrensa> = {
  en: {
    title: 'Press: official data, ready for your story', description: 'For journalists and fact-checkers: which official figure comes out each day and at what time, the latest figure with its citation, chart and CSV, and the figure for your province. Free and with no sign-up.',
    kicker: 'Press · For journalists and fact-checkers', h1: 'Official data, ready for your story on the day it comes out',
    lead: 'The release diary with times, each figure with its citation and chart, and the figure for your province. Free, with no sign-up and with the official source. The site collects each figure within minutes of the agency publishing it.',
    agenda: 'Coming out in the next few days', hora: 'Peninsular Spain time', vacio: 'The calendar has no releases in the next few days.', avisame: 'Alert me', anadir: 'Add to my calendar',
    viernes: 'The diary every Friday by email (in Spanish)', calendario: 'Full calendar', ultimo: 'Latest big figure', paraTuPieza: 'For your story', publicado: 'published on {fecha} at {hora}',
    fuenteOrig: 'Source publication', cita: 'Ready-made citation', copiar: 'Copy the citation', imagen: 'PNG image', articulo: 'Full article', frente: ['Previous period', 'A year earlier'],
    otros: 'Other recent figures', todas: 'All data news',
    usar: 'What you can use',
    herramientas: [
      { t: 'The figure for your area', d: 'Profiles of every region, province and municipality, and notes for the local press that write themselves with each new figure.', href: '/prensa-local/', l: 'Local press' },
      { t: 'Embed or download a chart', d: 'Every chart as an iframe, as an image or custom-made, with its period and its source. It updates itself.', href: '/grafica-a-medida/', l: 'Custom chart' },
      { t: 'Check a figure', d: 'Paste a text or a PDF into the chat (with a free account) and it tells you which figures match the official source.', href: 'https://chat.comovaespana.es/', l: 'Open the chat' },
      { t: 'Raw data', d: '{n} indicators in CSV and JSON, with no sign-up, with the licence and citation of each one.', href: '/datos-abiertos/', l: 'Open data and API' },
      { t: 'Reports by official bodies', d: 'What the Banco de España, the OECD, the IMF or AIReF publish, summarised on the day it comes out, with the official data alongside.', href: '/informes/', l: 'Reports' },
      { t: 'Before you publish', d: 'Ten common mistakes when reporting a figure (points and percentages, falling inflation, different periods…), with examples using the latest figure.', href: '/prensa/errores/', l: 'See the guide' },
      { t: 'Logos and how to introduce us', d: 'The logo in PNG and SVG, two texts to introduce the site in your story, how the data is made and how the site is funded.', href: '/prensa/kit/', l: 'Press kit' },
      { t: 'For your AI assistant', d: 'Connect Claude, ChatGPT or Gemini to this data: it answers with the figure, its period, its source and the link.', href: '/mcp/', l: 'MCP server' },
    ],
    condiciones: 'Terms', condTexto: 'Free, also for media outlets with advertising or paywalls. Licence {lic}: cite the body that publishes the figure and ¿Cómo va España?. Figures are not altered; if you do your own calculation with them, say so. For rents, the reference is the Fotocasa Real Estate Index and it is cited as such.',
    contacto: 'Press contact', contTexto: '{correo}. {respuesta} If you spot a mistake, see the {erratas}.', marca: 'How to name us',
    marcaTexto: 'It is written “¿Cómo va España?” (How is Spain doing?) and the address is comovaespana.es. No opinion: only official data, with the same rule for every government ({como}, {fin}).',
    kitPill: 'Press kit: logos and texts', pie: 'Do you teach? The classroom activities with data are in {docentes}. And for a local outlet, the {notas} and the {informe}.',
    datoDe: 'figure for {p}', estimada: 'estimated date', hoy: 'Today', manana: 'Tomorrow', enCastellano: '(in Spanish)', fuente: 'Source', via: 'via',
  },
  ca: {
    title: 'Premsa: les dades oficials, a punt per a la teva peça', description: 'Per a periodistes i verificadors: quina dada oficial surt cada dia i a quina hora, l\'última dada amb la cita, el gràfic i el CSV, i la xifra de la teva província. Gratis i sense registre.',
    kicker: 'Premsa · Per a periodistes i verificadors', h1: 'Les dades oficials, a punt per a la teva peça el dia que surten',
    lead: 'L\'agenda amb l\'hora, la dada amb la cita i el gràfic, i la xifra de la teva província. Gratis, sense registre i amb la font oficial. La web recull cada dada pocs minuts després que la publiqui l\'organisme.',
    agenda: 'El que surt aquests dies', hora: 'Hora peninsular', vacio: 'El calendari no té publicacions els propers dies.', avisame: 'Avisa\'m', anadir: 'Afegeix a la meva agenda',
    viernes: 'L\'agenda, cada divendres per correu (en castellà)', calendario: 'Calendari complet', ultimo: 'Última dada important', paraTuPieza: 'Per a la teva peça', publicado: 'publicat el {fecha} a les {hora}',
    fuenteOrig: 'Publicació de la font', cita: 'Cita a punt', copiar: 'Copia la cita', imagen: 'Imatge PNG', articulo: 'Article complet', frente: ['Període anterior', 'Un any abans'],
    otros: 'Altres dades recents', todas: 'Totes les notícies de dades',
    usar: 'El que pots fer servir',
    herramientas: [
      { t: 'La dada de la teva zona', d: 'Fitxes de cada comunitat, província i municipi, i notes per a la premsa local que s\'escriuen soles amb cada dada.', href: '/prensa-local/', l: 'Premsa local' },
      { t: 'Inserir o baixar un gràfic', d: 'Cada gràfic en iframe, en imatge o a mida, amb el període i la font. S\'actualitza sol.', href: '/grafica-a-medida/', l: 'Gràfic a mida' },
      { t: 'Comprovar una xifra', d: 'Enganxa un text o un PDF al xat (amb compte gratuït) i et diu quines xifres quadren amb la font oficial.', href: 'https://chat.comovaespana.es/', l: 'Obre el xat' },
      { t: 'Dades en brut', d: '{n} indicadors en CSV i JSON, sense registre, amb la llicència i la cita de cadascun.', href: '/datos-abiertos/', l: 'Dades obertes i API' },
      { t: 'Informes d\'organismes', d: 'El que publiquen el Banc d\'Espanya, l\'OCDE, l\'FMI o l\'AIReF, resumit el dia que surt, amb les dades oficials al costat.', href: '/informes/', l: 'Informes' },
      { t: 'Abans de publicar', d: 'Deu errors freqüents en explicar una dada (punts i percentatge, inflació que baixa, períodes diferents…), amb exemples amb l\'última dada.', href: '/prensa/errores/', l: 'Mira la guia' },
      { t: 'Logos i com presentar-nos', d: 'El logo en PNG i SVG, dos textos per presentar la web a la teva peça, com es fan les dades i com es finança.', href: '/prensa/kit/', l: 'Kit de premsa' },
      { t: 'Per al teu assistent d\'IA', d: 'Connecta Claude, ChatGPT o Gemini a aquestes dades: respon amb la xifra, el període, la font i l\'enllaç.', href: '/mcp/', l: 'Servidor MCP' },
    ],
    condiciones: 'Condicions', condTexto: 'Gratis, també per a mitjans amb publicitat o de pagament. Llicència {lic}: se cita l\'organisme que publica la dada i ¿Cómo va España?. Les xifres no es canvien; si hi fas un càlcul propi, s\'ha de dir. En lloguer, la referència és l\'Índex Immobiliari Fotocasa i així es cita.',
    contacto: 'Contacte de premsa', contTexto: '{correo}. {respuesta} Si veus un error, a la {erratas}.', marca: 'Com anomenar-nos',
    marcaTexto: 'S\'escriu «¿Cómo va España?» i l\'adreça és comovaespana.es. Sense opinió: només dades oficials, amb la mateixa regla per a tots els governs ({como}, {fin}).',
    kitPill: 'Kit de premsa: logos i textos', pie: 'Fas classe? Les activitats amb dades per a l\'aula són a {docentes}. I per a un mitjà local, les {notas} i l\'{informe}.',
    datoDe: 'dada de {p}', estimada: 'data estimada', hoy: 'Avui', manana: 'Demà', enCastellano: '(en castellà)', fuente: 'Font', via: 'via',
  },
  gl: {
    title: 'Prensa: os datos oficiais, listos para a túa peza', description: 'Para xornalistas e verificadores: que dato oficial sae cada día e a que hora, o último dato coa súa cita, a súa gráfica e o seu CSV, e a cifra da túa provincia. De balde e sen rexistro.',
    kicker: 'Prensa · Para xornalistas e verificadores', h1: 'Os datos oficiais, listos para a túa peza o día que saen',
    lead: 'A axenda coa hora, o dato coa súa cita e a súa gráfica, e a cifra da túa provincia. De balde, sen rexistro e coa fonte oficial. A web recolle cada dato poucos minutos despois de que o publique o organismo.',
    agenda: 'O que sae estes días', hora: 'Hora peninsular', vacio: 'O calendario non ten publicacións nos próximos días.', avisame: 'Avísame', anadir: 'Engadir á miña axenda',
    viernes: 'A axenda, cada venres por correo (en castelán)', calendario: 'Calendario completo', ultimo: 'Último dato importante', paraTuPieza: 'Para a túa peza', publicado: 'publicado o {fecha} ás {hora}',
    fuenteOrig: 'Publicación da fonte', cita: 'Cita lista', copiar: 'Copiar a cita', imagen: 'Imaxe PNG', articulo: 'Artigo completo', frente: ['Período anterior', 'Un ano antes'],
    otros: 'Outros datos recentes', todas: 'Todas as noticias de datos',
    usar: 'O que podes usar',
    herramientas: [
      { t: 'O dato da túa zona', d: 'Fichas de cada comunidade, provincia e concello, e notas para a prensa local que se escriben soas con cada dato.', href: '/prensa-local/', l: 'Prensa local' },
      { t: 'Inserir ou descargar unha gráfica', d: 'Cada gráfica en iframe, en imaxe ou á medida, co seu período e a súa fonte. Actualízase soa.', href: '/grafica-a-medida/', l: 'Gráfica á medida' },
      { t: 'Comprobar unha cifra', d: 'Pega un texto ou un PDF no chat (con conta gratuíta) e dirache que cifras cadran coa fonte oficial.', href: 'https://chat.comovaespana.es/', l: 'Abrir o chat' },
      { t: 'Datos en bruto', d: '{n} indicadores en CSV e JSON, sen rexistro, coa licenza e a cita de cada un.', href: '/datos-abiertos/', l: 'Datos abertos e API' },
      { t: 'Informes de organismos', d: 'O que publican o Banco de España, a OCDE, o FMI ou a AIReF, resumido o día que sae, cos datos oficiais ao lado.', href: '/informes/', l: 'Informes' },
      { t: 'Antes de publicar', d: 'Dez erros frecuentes ao contar un dato (puntos e porcentaxe, inflación que baixa, períodos distintos…), con exemplos co último dato.', href: '/prensa/errores/', l: 'Ver a guía' },
      { t: 'Logos e como presentarnos', d: 'O logo en PNG e SVG, dous textos para presentar a web na túa peza, como se fan os datos e como se financia.', href: '/prensa/kit/', l: 'Kit de prensa' },
      { t: 'Para o teu asistente de IA', d: 'Conecta Claude, ChatGPT ou Gemini a estes datos: responde coa cifra, o seu período, a súa fonte e a ligazón.', href: '/mcp/', l: 'Servidor MCP' },
    ],
    condiciones: 'Condicións', condTexto: 'De balde, tamén para medios con publicidade ou de pagamento. Licenza {lic}: cítase o organismo que publica o dato e ¿Cómo va España?. As cifras non se cambian; se fas un cálculo propio con elas, dise. En alugamento, a referencia é o Índice Inmobiliario Fotocasa e así se cita.',
    contacto: 'Contacto de prensa', contTexto: '{correo}. {respuesta} Se ves un erro, na {erratas}.', marca: 'Como nomearnos',
    marcaTexto: 'Escríbese «¿Cómo va España?» e o enderezo é comovaespana.es. Sen opinión: só datos oficiais, coa mesma regra para todos os gobernos ({como}, {fin}).',
    kitPill: 'Kit de prensa: logos e textos', pie: 'Dás clase? As actividades con datos para a aula están en {docentes}. E para un medio local, as {notas} e o {informe}.',
    datoDe: 'dato de {p}', estimada: 'data estimada', hoy: 'Hoxe', manana: 'Mañá', enCastellano: '(en castelán)', fuente: 'Fonte', via: 'vía',
  },
  eu: {
    title: 'Prentsa: datu ofizialak, zure piezarako prest', description: 'Kazetari eta egiaztatzaileentzat: zer datu ofizial ateratzen den egunero eta zer ordutan, azken datua bere aipamenarekin, grafikoarekin eta CSVarekin, eta zure probintziako zifra. Doan eta erregistrorik gabe.',
    kicker: 'Prentsa · Kazetari eta egiaztatzaileentzat', h1: 'Datu ofizialak, zure piezarako prest ateratzen diren egunean',
    lead: 'Agenda orduarekin, datua bere aipamenarekin eta grafikoarekin, eta zure probintziako zifra. Doan, erregistrorik gabe eta iturri ofizialarekin. Webguneak datu bakoitza jasotzen du erakundeak argitaratu eta minutu gutxira.',
    agenda: 'Egun hauetan ateratzen dena', hora: 'Penintsulako ordua', vacio: 'Egutegiak ez du argitalpenik hurrengo egunetan.', avisame: 'Abisatu', anadir: 'Gehitu nire agendara',
    viernes: 'Agenda, ostiralero posta elektronikoz (gaztelaniaz)', calendario: 'Egutegi osoa', ultimo: 'Azken datu garrantzitsua', paraTuPieza: 'Zure piezarako', publicado: 'argitaratua: {fecha}, {hora}',
    fuenteOrig: 'Iturriaren argitalpena', cita: 'Aipamena prest', copiar: 'Kopiatu aipamena', imagen: 'PNG irudia', articulo: 'Artikulu osoa', frente: ['Aurreko aldia', 'Urtebete lehenago'],
    otros: 'Beste datu berri batzuk', todas: 'Datu-berri guztiak',
    usar: 'Erabil dezakezuna',
    herramientas: [
      { t: 'Zure eremuko datua', d: 'Autonomia-erkidego, probintzia eta udalerri bakoitzaren fitxak, eta datu bakoitzarekin bakarrik idazten diren tokiko prentsarako oharrak.', href: '/prensa-local/', l: 'Tokiko prentsa' },
      { t: 'Grafiko bat txertatu edo deskargatu', d: 'Grafiko bakoitza iframe gisa, irudi gisa edo neurrira, bere aldiarekin eta iturriarekin. Bakarrik eguneratzen da.', href: '/grafica-a-medida/', l: 'Neurrirako grafikoa' },
      { t: 'Zifra bat egiaztatu', d: 'Itsatsi testu bat edo PDF bat txatean (doako kontuarekin) eta esango dizu zer zifra datozen bat iturri ofizialarekin.', href: 'https://chat.comovaespana.es/', l: 'Ireki txata' },
      { t: 'Datu gordinak', d: '{n} adierazle CSV eta JSON formatuan, erregistrorik gabe, bakoitzaren lizentziarekin eta aipamenarekin.', href: '/datos-abiertos/', l: 'Datu irekiak eta APIa' },
      { t: 'Erakundeen txostenak', d: 'Espainiako Bankuak, ELGAk, NDFak edo AIReFek argitaratzen dutena, ateratzen den egunean laburtua, datu ofizialak ondoan dituela.', href: '/informes/', l: 'Txostenak' },
      { t: 'Argitaratu aurretik', d: 'Datu bat kontatzean ohikoak diren hamar akats (puntuak eta ehunekoa, jaisten den inflazioa, aldi desberdinak…), azken datuarekin egindako adibideekin.', href: '/prensa/errores/', l: 'Ikusi gida' },
      { t: 'Logoak eta nola aurkeztu gu', d: 'Logoa PNG eta SVG formatuan, webgunea zure piezan aurkezteko bi testu, datuak nola egiten diren eta nola finantzatzen den.', href: '/prensa/kit/', l: 'Prentsa-kita' },
      { t: 'Zure AA laguntzailearentzat', d: 'Konektatu Claude, ChatGPT edo Gemini datu hauetara: zifrarekin, aldiarekin, iturriarekin eta estekarekin erantzuten du.', href: '/mcp/', l: 'MCP zerbitzaria' },
    ],
    condiciones: 'Baldintzak', condTexto: 'Doan, baita publizitatea duten edo ordainpekoak diren hedabideentzat ere. {lic} lizentzia: datua argitaratzen duen erakundea eta ¿Cómo va España? aipatzen dira. Zifrak ez dira aldatzen; haiekin kalkulu propio bat egiten baduzu, esan egin behar da. Alokairuan, erreferentzia Fotocasa Higiezinen Indizea da, eta horrela aipatzen da.',
    contacto: 'Prentsarako harremana', contTexto: '{correo}. {respuesta} Akats bat ikusten baduzu: {erratas}.', marca: 'Nola izendatu gu',
    marcaTexto: '«¿Cómo va España?» idazten da, eta helbidea comovaespana.es da. Iritzirik gabe: datu ofizialak bakarrik, gobernu guztientzat arau berarekin ({como}, {fin}).',
    kitPill: 'Prentsa-kita: logoak eta testuak', pie: 'Eskolak ematen dituzu? Ikasgelarako datuekin egindako jarduerak hemen daude: {docentes}. Eta tokiko hedabide batentzat: {notas} eta {informe}.',
    datoDe: 'datua: {p}', estimada: 'data zenbatetsia', hoy: 'Gaur', manana: 'Bihar', enCastellano: '(gaztelaniaz)', fuente: 'Iturria', via: 'bidez:',
  },
};

/** Los enlaces del pie de /prensa/, que el texto pone en {como}, {fin}, {erratas}, {docentes}, {notas} e {informe}. */
export const PRENSA_ENLACES: Record<Idioma, { como: string; fin: string; erratas: string; docentes: string; notas: string; informe: string }> = {
  en: { como: 'how it is made', fin: 'how it is funded', erratas: 'corrections page', docentes: 'For teachers', notas: 'notes for each province', informe: 'report for each municipality (in Spanish)' },
  ca: { como: 'com es fa', fin: 'com es finança', erratas: 'fe d\'errades', docentes: 'Per a docents', notas: 'notes de cada província', informe: 'informe de cada municipi (en castellà)' },
  gl: { como: 'como se fai', fin: 'como se financia', erratas: 'fe de erratas', docentes: 'Para docentes', notas: 'notas de cada provincia', informe: 'informe de cada concello (en castelán)' },
  eu: { como: 'nola egiten den', fin: 'nola finantzatzen den', erratas: 'akatsen zuzenketak', docentes: 'Irakasleentzat', notas: 'probintzia bakoitzeko oharrak', informe: 'udalerri bakoitzeko txostena (gaztelaniaz)' },
};

// --- /prensa/kit/ -------------------------------------------------------------------------------------------------
export type TextosKit = {
  title: string; description: string; kicker: string; h1: string; lead: string; logo: string; comoSeEscribe: string; normas: string[];
  alt: [string, string]; marca: [string, string][]; presentar: string; unaFrase: string; unParrafo: string; frase: string; parrafo: string; copiar: string;
  comoSeHace: string; hace: string[]; enlacesHace: [string, string, string, string]; financia: string; dinero: [string, string][]; cuentas: string;
  uso: string; usoTexto: string; prensa: string; antes: string;
};

export const KIT_UI: Record<Idioma, TextosKit> = {
  en: {
    title: 'Press kit: logos and how to introduce the site', description: 'Logos in PNG and SVG, how the name is written, texts to introduce ¿Cómo va España? in a story, how the data is made and how the site is funded.',
    kicker: 'Press · Kit', h1: 'Press kit', lead: 'What you need to name and introduce the site in a story: the logo, two texts ready to copy, how the data is made and where the money comes from.',
    logo: 'Logo and name', comoSeEscribe: '¿Cómo va España? (with the Spanish question marks and the accent; in English, “How is Spain doing?”). The address: comovaespana.es.',
    normas: ['Do not change its colours or proportions.', 'Leave a clear margin around it of at least half the height of the symbol.', 'On dark backgrounds, use the dark version.'],
    alt: ['¿Cómo va España? logo on a light background', '¿Cómo va España? logo on a dark background'],
    marca: [['Horizontal logo, light background', 'PNG, 1312 × 280'], ['Horizontal logo, dark background', 'PNG, 1312 × 280'], ['Symbol', 'SVG'], ['Symbol', 'PNG, 1024 × 1024, transparent background']],
    presentar: 'To introduce the site', unaFrase: 'In one sentence', unParrafo: 'In one paragraph',
    frase: '¿Cómo va España? (comovaespana.es) is a free website that brings together Spain\'s official data, with its source and date, without opinion.',
    parrafo: '¿Cómo va España? (comovaespana.es) brings together more than {n} official indicators from the INE, Eurostat, the Banco de España, government ministries and other bodies, with their historical series and the figure for each region, province and municipality. It collects each figure within minutes of the source publishing it, marks its period and links to the original. It applies the same rule whoever is in government, corrects its mistakes in public and does not accept money from parties, governments or companies, nor advertising.',
    copiar: 'Copy',
    comoSeHace: 'How the data is made',
    hace: ['Only data from official sources (and, when they are not official, it says so), taken from whoever publishes them first.', 'Every figure comes with its period and its source, and links to the original with the code of its series.', 'Data is collected automatically: figures with a release time, within minutes; the rest, every night.', 'The same rule for every government. The site does not attribute causes to the data.', 'Mistakes are corrected in public, in the corrections page, and the revisions made by the sources are recorded.'],
    enlacesHace: ['Methodology', 'Neutrality', 'Corrections', 'Change log (in Spanish)'],
    financia: 'How it is funded',
    dinero: [['Yes', 'voluntary contributions from readers, membership fees (individuals only) and the fee of those who pay for Pro in the chat, at the same price for everyone.'], ['Never', 'money from parties, governments or companies, nor advertising.'], ['Whoever pays', 'does not decide which data come out or how they are told, and knows nothing about the readers.']],
    cuentas: 'What comes in and what it costs, month by month, is in {cuentas} (in Spanish).',
    uso: 'Use and contact', usoTexto: 'Data and charts under the {lic} licence: free, also for media outlets with advertising or paywalls, citing the body that publishes the figure and ¿Cómo va España?. For rents, the reference is the Fotocasa Real Estate Index and it is cited as such.',
    prensa: 'Press', antes: 'Before you publish: {errores}.',
  },
  ca: {
    title: 'Kit de premsa: logos i com presentar la web', description: 'Logos en PNG i SVG, com s\'escriu el nom, textos per presentar ¿Cómo va España? en una peça, com es fan les dades i com es finança la web.',
    kicker: 'Premsa · Kit', h1: 'Kit de premsa', lead: 'El que necessites per anomenar i presentar la web en una peça: el logo, dos textos a punt per copiar, com es fan les dades i d\'on surten els diners.',
    logo: 'Logo i nom', comoSeEscribe: '¿Cómo va España? (amb els signes d\'interrogació i l\'accent). L\'adreça: comovaespana.es.',
    normas: ['No en canviïs els colors ni les proporcions.', 'Deixa-hi al voltant un marge lliure de, com a mínim, la meitat de l\'alçada del símbol.', 'Sobre fons foscos, fes servir la versió fosca.'],
    alt: ['Logo de ¿Cómo va España? sobre fons clar', 'Logo de ¿Cómo va España? sobre fons fosc'],
    marca: [['Logo horitzontal, fons clar', 'PNG, 1312 × 280'], ['Logo horitzontal, fons fosc', 'PNG, 1312 × 280'], ['Símbol', 'SVG'], ['Símbol', 'PNG, 1024 × 1024, fons transparent']],
    presentar: 'Per presentar la web', unaFrase: 'En una frase', unParrafo: 'En un paràgraf',
    frase: '¿Cómo va España? (comovaespana.es) és una web gratuïta que reuneix les dades oficials d\'Espanya, amb la font i la data, sense opinió.',
    parrafo: '¿Cómo va España? (comovaespana.es) reuneix més de {n} indicadors oficials de l\'INE, Eurostat, el Banc d\'Espanya, els ministeris i altres organismes, amb la sèrie històrica i la dada de cada comunitat, província i municipi. Recull cada dada pocs minuts després que la font la publiqui, en marca el període i enllaça a l\'original. Aplica la mateixa regla governi qui governi, corregeix els errors a la vista i no accepta diners de partits, governs ni empreses, ni publicitat.',
    copiar: 'Copia',
    comoSeHace: 'Com es fan les dades',
    hace: ['Només dades de fonts oficials (i, quan no ho són, es diu), preses de qui les publica primer.', 'Cada xifra va amb el període i la font, i enllaça a l\'original amb el codi de la sèrie.', 'Les dades es recullen soles: les que tenen hora, pocs minuts després; les altres, cada nit.', 'La mateixa regla per a tots els governs. La web no atribueix causes a les dades.', 'Els errors es corregeixen a la vista, a la fe d\'errades, i es registren les revisions que fan les fonts.'],
    enlacesHace: ['Metodologia', 'Neutralitat', 'Fe d\'errades', 'Registre de canvis (en castellà)'],
    financia: 'Com es finança',
    dinero: [['Sí', 'aportacions voluntàries dels lectors, la quota dels socis (només persones) i la de qui paga el Pro del xat, al mateix preu per a tothom.'], ['Mai', 'diners de partits, governs ni empreses, ni publicitat.'], ['Pagui qui pagui', 'no decideix quines dades surten ni com s\'expliquen, i no sap res dels lectors.']],
    cuentas: 'El que entra i el que costa, mes a mes, és a {cuentas} (en castellà).',
    uso: 'Ús i contacte', usoTexto: 'Dades i gràfics amb llicència {lic}: gratis, també per a mitjans amb publicitat o de pagament, citant l\'organisme que publica la dada i ¿Cómo va España?. En lloguer, la referència és l\'Índex Immobiliari Fotocasa i així es cita.',
    prensa: 'Premsa', antes: 'Abans de publicar: {errores}.',
  },
  gl: {
    title: 'Kit de prensa: logos e como presentar a web', description: 'Logos en PNG e SVG, como se escribe o nome, textos para presentar ¿Cómo va España? nunha peza, como se fan os datos e como se financia a web.',
    kicker: 'Prensa · Kit', h1: 'Kit de prensa', lead: 'O que necesitas para nomear e presentar a web nunha peza: o logo, dous textos listos para copiar, como se fan os datos e de onde sae o diñeiro.',
    logo: 'Logo e nome', comoSeEscribe: '¿Cómo va España? (cos signos de interrogación e o til). O enderezo: comovaespana.es.',
    normas: ['Non cambies as súas cores nin as súas proporcións.', 'Deixa arredor unha marxe libre de, polo menos, a metade da altura do símbolo.', 'Sobre fondos escuros, usa a versión escura.'],
    alt: ['Logo de ¿Cómo va España? sobre fondo claro', 'Logo de ¿Cómo va España? sobre fondo escuro'],
    marca: [['Logo horizontal, fondo claro', 'PNG, 1312 × 280'], ['Logo horizontal, fondo escuro', 'PNG, 1312 × 280'], ['Símbolo', 'SVG'], ['Símbolo', 'PNG, 1024 × 1024, fondo transparente']],
    presentar: 'Para presentar a web', unaFrase: 'Nunha frase', unParrafo: 'Nun parágrafo',
    frase: '¿Cómo va España? (comovaespana.es) é unha web gratuíta que reúne os datos oficiais de España, coa súa fonte e a súa data, sen opinión.',
    parrafo: '¿Cómo va España? (comovaespana.es) reúne máis de {n} indicadores oficiais do INE, Eurostat, o Banco de España, os ministerios e outros organismos, coa súa serie histórica e o dato de cada comunidade, provincia e concello. Recolle cada dato poucos minutos despois de que a fonte o publique, marca o seu período e liga co orixinal. Aplica a mesma regra goberne quen goberne, corrixe os seus erros á vista e non acepta diñeiro de partidos, gobernos nin empresas, nin publicidade.',
    copiar: 'Copiar',
    comoSeHace: 'Como se fan os datos',
    hace: ['Só datos de fontes oficiais (e, cando non o son, dise), tomados de quen os publica primeiro.', 'Cada cifra vai co seu período e a súa fonte, e liga co orixinal co código da súa serie.', 'Os datos recóllense sós: os que teñen hora, poucos minutos despois; os demais, cada noite.', 'A mesma regra para todos os gobernos. A web non atribúe causas aos datos.', 'Os erros corríxense á vista, na fe de erratas, e rexístranse as revisións que fan as fontes.'],
    enlacesHace: ['Metodoloxía', 'Neutralidade', 'Fe de erratas', 'Rexistro de cambios (en castelán)'],
    financia: 'Como se financia',
    dinero: [['Si', 'achegas voluntarias dos lectores, a cota dos socios (só persoas) e a de quen paga o Pro do chat, ao mesmo prezo para todos.'], ['Nunca', 'diñeiro de partidos, gobernos nin empresas, nin publicidade.'], ['Pague quen pague', 'non decide que datos saen nin como se contan, e non sabe nada dos lectores.']],
    cuentas: 'O que entra e o que custa, mes a mes, está en {cuentas} (en castelán).',
    uso: 'Uso e contacto', usoTexto: 'Datos e gráficas con licenza {lic}: de balde, tamén para medios con publicidade ou de pagamento, citando o organismo que publica o dato e ¿Cómo va España?. En alugamento, a referencia é o Índice Inmobiliario Fotocasa e así se cita.',
    prensa: 'Prensa', antes: 'Antes de publicar: {errores}.',
  },
  eu: {
    title: 'Prentsa-kita: logoak eta webgunea nola aurkeztu', description: 'Logoak PNG eta SVG formatuan, izena nola idazten den, ¿Cómo va España? pieza batean aurkezteko testuak, datuak nola egiten diren eta webgunea nola finantzatzen den.',
    kicker: 'Prentsa · Kita', h1: 'Prentsa-kita', lead: 'Webgunea pieza batean izendatu eta aurkezteko behar duzuna: logoa, kopiatzeko prest dauden bi testu, datuak nola egiten diren eta dirua nondik datorren.',
    logo: 'Logoa eta izena', comoSeEscribe: '¿Cómo va España? (galdera-ikurrekin eta azentuarekin). Helbidea: comovaespana.es.',
    normas: ['Ez aldatu haren koloreak edo proportzioak.', 'Utzi inguruan marjina libre bat, gutxienez ikurraren altueraren erdia.', 'Hondo ilunen gainean, erabili bertsio iluna.'],
    alt: ['¿Cómo va España? logoa hondo argiaren gainean', '¿Cómo va España? logoa hondo ilunaren gainean'],
    marca: [['Logo horizontala, hondo argia', 'PNG, 1312 × 280'], ['Logo horizontala, hondo iluna', 'PNG, 1312 × 280'], ['Ikurra', 'SVG'], ['Ikurra', 'PNG, 1024 × 1024, hondo gardena']],
    presentar: 'Webgunea aurkezteko', unaFrase: 'Esaldi batean', unParrafo: 'Paragrafo batean',
    frase: '¿Cómo va España? (comovaespana.es) doako webgune bat da, Espainiako datu ofizialak biltzen dituena, iturriarekin eta datarekin, iritzirik gabe.',
    parrafo: '¿Cómo va España? (comovaespana.es) webguneak {n} adierazle ofizial baino gehiago biltzen ditu (INE, Eurostat, Espainiako Bankua, ministerioak eta beste erakunde batzuk), serie historikoarekin eta autonomia-erkidego, probintzia eta udalerri bakoitzeko datuarekin. Datu bakoitza iturriak argitaratu eta minutu gutxira jasotzen du, haren aldia markatzen du eta jatorrizkora estekatzen du. Arau bera aplikatzen du, edonor dagoela gobernuan, akatsak agerian zuzentzen ditu eta ez du alderdien, gobernuen edo enpresen dirurik onartzen, ezta publizitaterik ere.',
    copiar: 'Kopiatu',
    comoSeHace: 'Datuak nola egiten diren',
    hace: ['Iturri ofizialetako datuak bakarrik (eta ofizialak ez direnean, esan egiten da), lehenengo argitaratzen dituenarengandik hartuak.', 'Zifra bakoitzak bere aldia eta iturria ditu, eta jatorrizkora estekatzen du bere seriearen kodearekin.', 'Datuak bakarrik jasotzen dira: ordua dutenak, minutu gutxira; besteak, gauero.', 'Arau bera gobernu guztientzat. Webguneak ez die kausarik egozten datuei.', 'Akatsak agerian zuzentzen dira, akatsen zuzenketen orrian, eta iturriek egiten dituzten berrikuspenak erregistratzen dira.'],
    enlacesHace: ['Metodologia', 'Neutraltasuna', 'Akatsen zuzenketak', 'Aldaketen erregistroa (gaztelaniaz)'],
    financia: 'Nola finantzatzen den',
    dinero: [['Bai', 'irakurleen borondatezko ekarpenak, bazkideen kuota (pertsonak bakarrik) eta txataren Pro ordaintzen dutenena, prezio berean guztientzat.'], ['Inoiz ez', 'alderdien, gobernuen edo enpresen dirua, ezta publizitatea ere.'], ['Edonork ordaindu', 'ez du erabakitzen zer datu ateratzen diren edo nola kontatzen diren, eta ez daki ezer irakurleei buruz.']],
    cuentas: 'Sartzen dena eta kostatzen dena, hilez hil, hemen dago: {cuentas} (gaztelaniaz).',
    uso: 'Erabilera eta harremana', usoTexto: 'Datuak eta grafikoak {lic} lizentziarekin: doan, baita publizitatea duten edo ordainpekoak diren hedabideentzat ere, datua argitaratzen duen erakundea eta ¿Cómo va España? aipatuta. Alokairuan, erreferentzia Fotocasa Higiezinen Indizea da, eta horrela aipatzen da.',
    prensa: 'Prentsa', antes: 'Argitaratu aurretik: {errores}.',
  },
};
export const CUENTAS_L: Record<Idioma, string> = { en: 'the accounts', ca: 'els comptes', gl: 'as contas', eu: 'kontuak' };
export const ERRORES_ENLACE_L: Record<Idioma, string> = { en: 'ten common mistakes when reporting a figure', ca: 'deu errors freqüents en explicar una dada', gl: 'dez erros frecuentes ao contar un dato', eu: 'datu bat kontatzean ohikoak diren hamar akats' };

// --- /prensa/errores/ ---------------------------------------------------------------------------------------------
export type TextoError = { titulo: string; mal: string; bien: string; porque: string };
/** Los diez errores, por su id en lib/prensa-errores.ts (la prueba de traducciones falla si falta uno). */
export const ERRORES_L: Record<string, Record<Idioma, TextoError>> = {
  'cifra-sin-periodo': {
    en: { titulo: 'Giving the figure without its period', mal: '“Unemployment is at 10%.”', bien: '“The unemployment rate was 10% in the third quarter, according to the INE\'s Labour Force Survey (EPA)”, with the year if it is not the current one.', porque: 'Every month or quarter there is a different figure and many are revised. Without the period, readers do not know which one it is or whether it is still the latest.' },
    ca: { titulo: 'Donar la xifra sense el període', mal: '«L\'atur és del 10 %».', bien: '«La taxa d\'atur va ser del 10 % el tercer trimestre, segons l\'EPA de l\'INE», amb l\'any si no és l\'actual.', porque: 'Cada mes o trimestre hi ha una xifra diferent i moltes es revisen. Sense el període, qui llegeix no sap quina és ni si continua sent l\'última.' },
    gl: { titulo: 'Dar a cifra sen o seu período', mal: '«O paro está no 10 %».', bien: '«A taxa de paro foi do 10 % no terceiro trimestre, segundo a EPA do INE», co ano se non é o actual.', porque: 'Cada mes ou trimestre hai unha cifra distinta e moitas revísanse. Sen o período, quen le non sabe cal é nin se segue a ser a última.' },
    eu: { titulo: 'Zifra bere aldirik gabe ematea', mal: '«Langabezia % 10ean dago».', bien: '«Langabezia-tasa % 10ekoa izan zen hirugarren hiruhilekoan, INEren BAIren arabera», urtearekin, aurtengoa ez bada.', porque: 'Hilabete edo hiruhileko bakoitzean zifra desberdin bat dago, eta asko berrikusten dira. Aldirik gabe, irakurleak ez daki zein den ezta azkena den oraindik ere.' },
  },
  'puntos-y-porcentaje': {
    en: { titulo: 'Confusing points with percentages', mal: '“Unemployment rises by 0.5%” when the rate goes from 10% to 10.5%.', bien: '“The unemployment rate rises by half a point” (or “by 5%”, which is a different calculation).', porque: 'If the figure is already a percentage, the difference is given in points. The change in % is calculated on the starting value and gives a very different figure.' },
    ca: { titulo: 'Confondre punts amb percentatge', mal: '«L\'atur puja un 0,5 %» quan la taxa passa del 10 % al 10,5 %.', bien: '«La taxa d\'atur puja mig punt» (o «un 5 % més», que és un altre compte).', porque: 'Si la dada ja és un percentatge, la resta es dona en punts. El canvi en % es calcula sobre el valor de partida i dona una xifra molt diferent.' },
    gl: { titulo: 'Confundir puntos con porcentaxe', mal: '«O paro sobe un 0,5 %» cando a taxa pasa do 10 % ao 10,5 %.', bien: '«A taxa de paro sobe medio punto» (ou «un 5 % máis», que é outra conta).', porque: 'Se o dato xa é unha porcentaxe, a resta dáse en puntos. O cambio en % calcúlase sobre o valor de partida e dá unha cifra moi distinta.' },
    eu: { titulo: 'Puntuak eta ehunekoa nahastea', mal: '«Langabezia % 0,5 igo da», tasa % 10etik % 10,5era igarotzen denean.', bien: '«Langabezia-tasa puntu erdi igo da» (edo «% 5 gehiago», beste kontu bat dena).', porque: 'Datua dagoeneko ehuneko bat bada, kenketa puntutan ematen da. Ehunekozko aldaketa abiapuntuko balioaren gainean kalkulatzen da, eta oso zifra desberdina ematen du.' },
  },
  'inflacion-baja': {
    en: { titulo: 'Reading “inflation falls” as “prices fall”', mal: '“Prices are falling” because inflation goes from 3% to 2.5%.', bien: '“Prices are rising more slowly: 2.5% in a year, compared with 3% the month before.”', porque: 'As long as inflation is positive, prices keep rising. A fall only says they are rising less than before.' },
    ca: { titulo: 'Llegir «baixa la inflació» com «baixen els preus»', mal: '«Els preus baixen» perquè la inflació passa del 3 % al 2,5 %.', bien: '«Els preus pugen més a poc a poc: un 2,5 % en un any, davant del 3 % del mes anterior».', porque: 'Mentre la inflació sigui positiva, els preus continuen pujant. Que baixi només diu que pugen menys que abans.' },
    gl: { titulo: 'Ler «baixa a inflación» como «baixan os prezos»', mal: '«Os prezos baixan» porque a inflación pasa do 3 % ao 2,5 %.', bien: '«Os prezos soben máis amodo: un 2,5 % nun ano, fronte ao 3 % do mes anterior».', porque: 'Mentres a inflación sexa positiva, os prezos seguen a subir. Que baixe só di que soben menos ca antes.' },
    eu: { titulo: '«Inflazioa jaisten da» «prezioak jaisten dira» bezala irakurtzea', mal: '«Prezioak jaisten ari dira», inflazioa % 3tik % 2,5era igarotzen delako.', bien: '«Prezioak motelago igotzen ari dira: % 2,5 urtebetean, aurreko hilabeteko % 3aren aldean».', porque: 'Inflazioa positiboa den bitartean, prezioak igotzen jarraitzen dute. Jaisteak lehen baino gutxiago igotzen direla baino ez du esaten.' },
  },
  'mensual-e-interanual': {
    en: { titulo: 'Mixing the monthly change with the year-on-year change', mal: '“Unemployment falls by 4,000 people, 7% less” (the first figure is for the last month and the second, for the last year).', bien: 'One sentence per comparison: compared with the previous month and compared with the same month a year earlier, each with its own figure.', porque: 'Registered unemployment and Social Security enrolment are very seasonal (summer, Christmas). Against the previous month the season weighs heavily; against the same month a year earlier, it does not.' },
    ca: { titulo: 'Barrejar el canvi mensual amb l\'interanual', mal: '«L\'atur baixa en 4.000 persones, un 7 % menys» (la primera xifra és de l\'últim mes i la segona, de l\'últim any).', bien: 'Una frase per comparació: davant del mes anterior i davant del mateix mes de l\'any anterior, cadascuna amb la seva xifra.', porque: 'L\'atur registrat i l\'afiliació tenen molta estacionalitat (estiu, Nadal). Davant del mes anterior hi pesa l\'estació; davant del mateix mes de l\'any anterior, no.' },
    gl: { titulo: 'Mesturar o cambio mensual co interanual', mal: '«O paro baixa en 4.000 persoas, un 7 % menos» (a primeira cifra é do último mes e a segunda, do último ano).', bien: 'Unha frase por comparación: fronte ao mes anterior e fronte ao mesmo mes do ano anterior, cada unha coa súa cifra.', porque: 'O paro rexistrado e a afiliación teñen moita estacionalidade (verán, Nadal). Fronte ao mes anterior pesa a estación; fronte ao mesmo mes do ano anterior, non.' },
    eu: { titulo: 'Hileko aldaketa eta urte arteko aldaketa nahastea', mal: '«Langabezia 4.000 pertsonatan jaitsi da, % 7 gutxiago» (lehen zifra azken hilabetekoa da, eta bigarrena, azken urtekoa).', bien: 'Esaldi bat konparazio bakoitzeko: aurreko hilabetearekin eta aurreko urteko hilabete berarekin alderatuta, bakoitza bere zifrarekin.', porque: 'Erregistratutako langabeziak eta afiliazioak urtaro-aldaketa handia dute (uda, Gabonak). Aurreko hilabetearekin alderatuta urtaroak eragin handia du; aurreko urteko hilabete berarekin, ez.' },
  },
  'epa-y-paro-registrado': {
    en: { titulo: 'Taking registered unemployment for the unemployment rate', mal: 'Putting the SEPE\'s registered unemployed and the EPA unemployment rate in one sentence as if they were the same count.', bien: 'Registered unemployment (SEPE, every month) counts registrations at job centres; the unemployment rate (the INE\'s Labour Force Survey, EPA, every quarter) comes from a survey. They are cited separately.', porque: 'They are two different measures, with different methods and calendars. Mixing them gives figures that match neither source.' },
    ca: { titulo: 'Prendre l\'atur registrat per la taxa d\'atur', mal: 'Sumar en una frase els aturats del SEPE i la taxa d\'atur de l\'EPA com si fossin el mateix compte.', bien: 'L\'atur registrat (SEPE, cada mes) compta inscripcions a les oficines d\'ocupació; la taxa d\'atur (EPA de l\'INE, cada trimestre) surt d\'una enquesta. Se citen per separat.', porque: 'Són dues mesures diferents, amb mètodes i calendaris diferents. Barrejar-les dona xifres que no quadren amb cap font.' },
    gl: { titulo: 'Tomar o paro rexistrado pola taxa de paro', mal: 'Sumar nunha frase os parados do SEPE e a taxa de paro da EPA coma se fosen a mesma conta.', bien: 'O paro rexistrado (SEPE, cada mes) conta inscricións nas oficinas de emprego; a taxa de paro (EPA do INE, cada trimestre) sae dunha enquisa. Cítanse por separado.', porque: 'Son dúas medidas distintas, con métodos e calendarios distintos. Mesturalas dá cifras que non cadran con ningunha fonte.' },
    eu: { titulo: 'Erregistratutako langabezia langabezia-tasatzat hartzea', mal: 'SEPEren langabetuak eta BAIren langabezia-tasa esaldi berean jartzea, kontu bera balira bezala.', bien: 'Erregistratutako langabeziak (SEPE, hilero) enplegu-bulegoetako izen-emateak zenbatzen ditu; langabezia-tasa (INEren BAI, hiruhilekoan behin) inkesta batetik dator. Bereiz aipatzen dira.', porque: 'Bi neurri desberdin dira, metodo eta egutegi desberdinekin. Nahasteak ez dator bat inongo iturrirekin.' },
  },
  'periodos-distintos': {
    en: { titulo: 'Comparing different periods', mal: 'Putting Spain\'s unemployment rate for the last quarter next to the EU\'s for the previous quarter, because each is the latest.', bien: 'Compare the same period for both, even if it is not Spain\'s latest.', porque: 'Each source publishes at its own pace: Eurostat is usually a quarter behind the INE. A quarter\'s difference can change the comparison.' },
    ca: { titulo: 'Comparar períodes diferents', mal: 'Posar la taxa d\'atur d\'Espanya de l\'últim trimestre al costat de la de la UE del trimestre anterior, perquè és l\'última de cadascuna.', bien: 'Comparar el mateix període per a totes dues, encara que no sigui l\'últim d\'Espanya.', porque: 'Cada font publica al seu ritme: Eurostat sol anar un trimestre per darrere de l\'INE. Un trimestre de diferència pot canviar la comparació.' },
    gl: { titulo: 'Comparar períodos distintos', mal: 'Pór a taxa de paro de España do último trimestre xunto á da UE do trimestre anterior, porque é a última de cada unha.', bien: 'Comparar o mesmo período para as dúas, aínda que non sexa o último de España.', porque: 'Cada fonte publica ao seu ritmo: Eurostat adoita ir un trimestre por detrás do INE. Un trimestre de diferenza pode cambiar a comparación.' },
    eu: { titulo: 'Aldi desberdinak alderatzea', mal: 'Espainiako azken hiruhilekoko langabezia-tasa EBren aurreko hiruhilekokoaren ondoan jartzea, bakoitzaren azkena delako.', bien: 'Aldi bera alderatzea bientzat, Espainiako azkena ez bada ere.', porque: 'Iturri bakoitzak bere erritmoan argitaratzen du: Eurostat INEren hiruhileko bat atzetik ibili ohi da. Hiruhileko bateko aldeak konparazioa alda dezake.' },
  },
  'record-en-euros': {
    en: { titulo: 'Calling “record” a figure in euros that only grows with the economy', mal: '“Public debt hits a record”, and nothing else.', bien: 'Give the figure in euros and also relative to the size of the economy (% of GDP) or per inhabitant, and say which one is the record.', porque: 'Figures in current euros grow with prices and with the economy: they are almost always a “record”. The ratio says whether they weigh more or less than before.' },
    ca: { titulo: 'Dir «rècord» a una xifra en euros que només creix amb l\'economia', mal: '«El deute públic marca un rècord» i res més.', bien: 'Donar la xifra en euros i també en relació amb la mida de l\'economia (% del PIB) o per habitant, i dir quin és el rècord.', porque: 'Les xifres en euros corrents creixen amb els preus i amb l\'economia: gairebé sempre són «rècord». La proporció diu si pesen més o menys que abans.' },
    gl: { titulo: 'Chamar «récord» a unha cifra en euros que só medra coa economía', mal: '«A débeda pública marca un récord» sen máis.', bien: 'Dar a cifra en euros e tamén en relación co tamaño da economía (% do PIB) ou por habitante, e dicir cal é o récord.', porque: 'As cifras en euros correntes medran cos prezos e coa economía: case sempre son «récord». A proporción di se pesan máis ou menos ca antes.' },
    eu: { titulo: 'Ekonomiarekin batera bakarrik hazten den euro-zifra bati «errekorra» deitzea', mal: '«Zor publikoak errekorra hautsi du», besterik gabe.', bien: 'Zifra eurotan ematea eta ekonomiaren tamainarekin alderatuta ere (BPGaren %) edo biztanleko, eta zein den errekorra esatea.', porque: 'Euro korronteetako zifrak prezioekin eta ekonomiarekin hazten dira: ia beti dira «errekorra». Proportzioak esaten du lehen baino gehiago edo gutxiago pisatzen duten.' },
  },
  'media-que-esconde': {
    en: { titulo: 'Reading an average as what happens to each person', mal: '“Pensions rise by 4%” because the average pension rises by 4%.', bien: '“The average pension rises by 4%.” And separately, how much pensions are uprated by law.', porque: 'An average also changes because of who is in it: new pensions tend to be higher than those that end (a composition effect). And the average hides differences, such as the one between men and women.' },
    ca: { titulo: 'Llegir una mitjana com el que li passa a cadascú', mal: '«Les pensions pugen un 4 %» perquè la pensió mitjana puja un 4 %.', bien: '«La pensió mitjana puja un 4 %». I a part, quant es revaloren les pensions per llei.', porque: 'Una mitjana canvia també perquè canvia qui hi entra: les pensions noves solen ser més altes que les que es donen de baixa (efecte composició). I la mitjana amaga diferències, com la d\'homes i dones.' },
    gl: { titulo: 'Ler unha media como o que lle pasa a cada un', mal: '«As pensións soben un 4 %» porque a pensión media sobe un 4 %.', bien: '«A pensión media sobe un 4 %». E á parte, canto se revalorizan as pensións por lei.', porque: 'Unha media cambia tamén porque cambia quen entra nela: as pensións novas adoitan ser máis altas cás que se dan de baixa (efecto composición). E a media agocha diferenzas, como a de homes e mulleres.' },
    eu: { titulo: 'Batezbesteko bat bakoitzari gertatzen zaiona bezala irakurtzea', mal: '«Pentsioak % 4 igo dira», batez besteko pentsioa % 4 igo delako.', bien: '«Batez besteko pentsioa % 4 igo da». Eta aparte, legez zenbat errebalorizatzen diren pentsioak.', porque: 'Batezbesteko bat aldatu egiten da bertan nor sartzen den aldatzen delako ere: pentsio berriak bajan ematen direnak baino altuagoak izan ohi dira (konposizio-efektua). Eta batezbestekoak aldeak ezkutatzen ditu, gizonen eta emakumeen artekoa, adibidez.' },
  },
  'provisional-como-definitivo': {
    en: { titulo: 'Giving a provisional figure as final', mal: '“The economy grew by 2.5%”, without saying it is a flash estimate that will be revised.', bien: '“According to the INE\'s flash estimate, the economy grew…”. And if the source revises it, the change is reported.', porque: 'Many figures first come out as flash estimates or provisional and are corrected months or years later. The site marks the status of each figure and keeps a record of the sources\' revisions.' },
    ca: { titulo: 'Donar una dada provisional com a definitiva', mal: '«L\'economia va créixer un 2,5 %», sense dir que és un avanç que es revisarà.', bien: '«Segons l\'avanç de l\'INE, l\'economia va créixer…». I si la font el revisa, s\'explica el canvi.', porque: 'Moltes dades surten primer com a avanç o provisionals i es corregeixen mesos o anys després. La web marca l\'estat de cada dada i porta un registre de les revisions de les fonts.' },
    gl: { titulo: 'Dar un dato provisional como definitivo', mal: '«A economía medrou un 2,5 %», sen dicir que é un avance que se revisará.', bien: '«Segundo o avance do INE, a economía medrou…». E se a fonte o revisa, cóntase o cambio.', porque: 'Moitos datos saen primeiro como avance ou provisionais e corríxense meses ou anos despois. A web marca o estado de cada dato e leva un rexistro das revisións das fontes.' },
    eu: { titulo: 'Behin-behineko datu bat behin betikotzat ematea', mal: '«Ekonomia % 2,5 hazi zen», berrikusiko den aurrerapen bat dela esan gabe.', bien: '«INEren aurrerapenaren arabera, ekonomia hazi zen…». Eta iturriak berrikusten badu, aldaketa kontatzen da.', porque: 'Datu asko aurrerapen edo behin-behineko gisa ateratzen dira lehenik, eta hilabete edo urte batzuk geroago zuzentzen dira. Webguneak datu bakoitzaren egoera markatzen du eta iturrien berrikuspenen erregistroa darama.' },
  },
  'causa-por-coincidencia': {
    en: { titulo: 'Giving a cause because two things coincide in time', mal: '“Unemployment falls thanks to the measure approved in January.”', bien: 'Report what the figure says and, if causes are discussed, cite whoever studies them (the agency, a study) and say it is their analysis.', porque: 'A figure says what has happened, not why. Almost always many things play a part at once, including those outside Spain, and the same figure can rise or fall for different reasons.' },
    ca: { titulo: 'Donar una causa perquè dues coses coincideixen en el temps', mal: '«L\'atur baixa gràcies a la mesura aprovada al gener».', bien: 'Explicar el que diu la dada i, si es parla de causes, citar qui les estudia (l\'organisme, un estudi) i dir que és la seva anàlisi.', porque: 'Una dada diu què ha passat, no per què. Gairebé sempre hi influeixen moltes coses alhora, també les de fora d\'Espanya, i la mateixa dada pot pujar o baixar per motius diferents.' },
    gl: { titulo: 'Dar unha causa porque dúas cousas coinciden no tempo', mal: '«O paro baixa grazas á medida aprobada en xaneiro».', bien: 'Contar o que di o dato e, se se fala de causas, citar a quen as estuda (o organismo, un estudo) e dicir que é a súa análise.', porque: 'Un dato di que pasou, non por que. Case sempre inflúen moitas cousas á vez, tamén as de fóra de España, e o mesmo dato pode subir ou baixar por motivos distintos.' },
    eu: { titulo: 'Kausa bat ematea bi gauza denboran bat datozelako', mal: '«Langabezia jaitsi da urtarrilean onartutako neurriari esker».', bien: 'Datuak esaten duena kontatzea eta, kausez hitz egiten bada, haiek aztertzen dituena aipatzea (erakundea, azterlan bat) eta haren analisia dela esatea.', porque: 'Datu batek zer gertatu den esaten du, ez zergatik. Ia beti gauza askok eragiten dute aldi berean, baita Espainiatik kanpokoek ere, eta datu bera arrazoi desberdinengatik igo edo jaitsi daiteke.' },
  },
};

export type TextosErrores = {
  title: string; description: string; kicker: string; h1: string; lead: string; indice: string; asiNo: string; asiSi: string; conDato: string; fuente: string;
  despacio: string; pie: string; sala: string; erratas: string; chat: string; licencia: string;
  /** Plantillas de los ejemplos con el último dato (lib/prensa-errores-lengua.ts). */
  ej: {
    tres: string; bien: [string, string]; dos: [string, string]; calc: [string, string]; verbo: [string, string]; infl: [string, string];
    pos: [string, string]; neg: string; reg: [string, string, string]; mes: string; ano: string; personas: string; tasa: [string, string];
    ultEs: [string, string]; ultUe: string; mismo: string; deuda: [string, string, string]; record: string; pib: string;
    pension: [string, string]; cambioAno: string; hm: string; crec: [string, string]; marca: string; prov: string; causa: [string, string]; causaUe: string;
  };
};

export const ERRORES_UI: Record<Idioma, TextosErrores> = {
  en: {
    title: 'Ten common mistakes when reporting a figure', description: 'Points and percentages, falling inflation, registered unemployment and the EPA, different periods, records in euros, averages, flash estimates and causes: how to avoid the ten most common mistakes, with examples using the latest official figure.',
    kicker: 'Press · Guide', h1: 'Ten common mistakes when reporting a figure', lead: 'The ones most often repeated in headlines, stories and social media, how to report it properly and an example with the latest figure published by the official source. The examples rebuild themselves every time a new figure comes out.',
    indice: 'The ten mistakes', asiNo: 'Not like this', asiSi: 'Like this', conDato: 'With the latest figure', fuente: 'Source', despacio: 'To explain it slowly:',
    pie: 'Have you seen another mistake that keeps coming up, or one of ours? Write to us from the {sala} or in the {erratas}. To check the figures in a text, the {chat} checks them against the source.',
    sala: 'press room', erratas: 'corrections page', chat: 'chat', licencia: 'CC BY 4.0 licence: you can reproduce this guide citing ¿Cómo va España? (comovaespana.es/en/press/common-mistakes/).',
    ej: {
      tres: 'The last three EPA unemployment rates: {lista}. All three are “the unemployment rate”.', bien: ['Reported properly: the unemployment rate was ', ', according to the INE\'s Labour Force Survey (EPA).'],
      dos: ['Unemployment rate: {a} ({pa}) and ', '.'], calc: ['It {verbo} by {d} points; in % terms, by {pct}.', 'Saying it “{verbo} by {d}%” is a mistake.'], verbo: ['rises', 'falls'],
      infl: ['Inflation: {a} ({pa}) and ', ', according to the INE.'], pos: ['At {u}, what cost {cien} a year ago now costs about {c}: prices are rising more slowly, but they are rising.', 'At {u}, what cost {cien} a year ago now costs about {c}: prices are still rising.'],
      neg: 'At {u}, prices are below those of a year ago: here they do fall.', reg: ['Registered unemployment: ', ' people', ', according to the SEPE.'],
      mes: 'Compared with the previous month ({p}): {d} people ({pct}).', ano: 'Compared with the same month a year earlier ({p}): {d} people ({pct}).', personas: ' registered at job centres, according to the SEPE.',
      tasa: ['Unemployment rate: ', ' of the labour force, according to the INE\'s EPA survey.'], ultEs: ['Latest figure for Spain: ', ', according to the INE.'],
      ultUe: 'The latest EU figure is for {p}: {v}, according to Eurostat. They are not compared with each other.', mismo: 'Same period ({p}): Spain {es}, according to the INE, and the EU {eu}, according to Eurostat.',
      deuda: ['Public debt: ', ' billion euros', ', according to the Banco de España{record}.'], record: ': the highest figure in the series in euros',
      pib: 'As % of GDP: {v} ({p}). The series high as % of GDP was {max} ({pmax}).', pension: ['Average pension: ', ', according to the Social Security{cambio}.'],
      cambioAno: ': {pct} compared with a year earlier ({p})', hm: 'In the same month, the average for men is {h} and for women, {m}: the average of all is nobody\'s pension in particular.',
      crec: ['GDP growth: ', ', according to the INE{marca}.'], marca: ', which marks it as {estado}', prov: 'The INE marks {n} quarters as not final, from {p0} to {p1}: all of them can be revised.',
      causa: ['The unemployment rate went from {a} ({pa}) to ', ', according to the INE\'s EPA. The figure does not say why.'],
      causaUe: 'Other things change at the same time: the EU unemployment rate went from {a} ({pa}) to {b} ({pb}), according to Eurostat. Neither figure says why.',
    },
  },
  ca: {
    title: 'Deu errors freqüents en explicar una dada', description: 'Punts i percentatges, inflació que baixa, atur registrat i EPA, períodes diferents, rècords en euros, mitjanes, avanços i causes: com evitar els deu errors més freqüents, amb exemples amb l\'última dada oficial.',
    kicker: 'Premsa · Guia', h1: 'Deu errors freqüents en explicar una dada', lead: 'Els que més es repeteixen en titulars, peces i xarxes, com explicar-ho bé i un exemple amb l\'última dada publicada per la font oficial. Els exemples es refan sols cada vegada que surt una dada nova.',
    indice: 'Els deu errors', asiNo: 'Així no', asiSi: 'Així sí', conDato: 'Amb l\'última dada', fuente: 'Font', despacio: 'Per explicar-ho a poc a poc:',
    pie: 'Has vist un altre error que es repeteix, o un de nostre? Escriu-nos des de la {sala} o a la {erratas}. Per comprovar les xifres d\'un text, el {chat} les contrasta amb la font.',
    sala: 'sala de premsa', erratas: 'fe d\'errades', chat: 'xat', licencia: 'Llicència CC BY 4.0: pots reproduir aquesta guia citant ¿Cómo va España? (comovaespana.es/ca/premsa/errors-frequents/).',
    ej: {
      tres: 'Les tres últimes taxes d\'atur de l\'EPA: {lista}. Totes tres són «la taxa d\'atur».', bien: ['Ben explicada: la taxa d\'atur va ser del ', ', segons l\'EPA de l\'INE.'],
      dos: ['Taxa d\'atur: {a} ({pa}) i ', '.'], calc: ['{Verbo} {d} punts; en %, un {pct}.', 'Dir que «{verbo} un {d} %» és un error.'], verbo: ['puja', 'baixa'],
      infl: ['Inflació: {a} ({pa}) i ', ', segons l\'INE.'], pos: ['Amb un {u}, el que costava {cien} fa un any ara costa uns {c}: els preus pugen més a poc a poc, però pugen.', 'Amb un {u}, el que costava {cien} fa un any ara costa uns {c}: els preus continuen pujant.'],
      neg: 'Amb un {u}, els preus són per sota dels de fa un any: aquí sí que baixen.', reg: ['Atur registrat: ', ' persones', ', segons el SEPE.'],
      mes: 'Davant del mes anterior ({p}): {d} persones ({pct}).', ano: 'Davant del mateix mes de l\'any anterior ({p}): {d} persones ({pct}).', personas: ' inscrites a les oficines d\'ocupació, segons el SEPE.',
      tasa: ['Taxa d\'atur: ', ' de la població activa, segons l\'enquesta EPA de l\'INE.'], ultEs: ['Última dada d\'Espanya: ', ', segons l\'INE.'],
      ultUe: 'L\'última de la UE ({p}) és {v}, segons Eurostat. No es comparen entre si.', mismo: 'Mateix període ({p}): Espanya {es}, segons l\'INE, i la UE {eu}, segons Eurostat.',
      deuda: ['Deute públic: ', ' milers de milions d\'euros', ', segons el Banc d\'Espanya{record}.'], record: ': la xifra més alta de la sèrie en euros',
      pib: 'En % del PIB: {v} ({p}). El màxim de la sèrie en % del PIB va ser {max} ({pmax}).', pension: ['Pensió mitjana: ', ', segons la Seguretat Social{cambio}.'],
      cambioAno: ': {pct} respecte a un any abans ({p})', hm: 'El mateix mes, la dels homes és de {h} i la de les dones, de {m}: la mitjana de totes no és la pensió de ningú en concret.',
      crec: ['Creixement del PIB: ', ', segons l\'INE{marca}.'], marca: ', que la marca com a {estado}', prov: 'L\'INE marca com a no definitius {n} trimestres, del {p0} al {p1}: tots es poden revisar.',
      causa: ['La taxa d\'atur va passar del {a} ({pa}) al ', ', segons l\'EPA de l\'INE. La dada no diu per què.'],
      causaUe: 'Alhora canvien altres coses: la taxa d\'atur de la UE va passar del {a} ({pa}) al {b} ({pb}), segons Eurostat. Cap de les dues dades no diu per què.',
    },
  },
  gl: {
    title: 'Dez erros frecuentes ao contar un dato', description: 'Puntos e porcentaxes, inflación que baixa, paro rexistrado e EPA, períodos distintos, récords en euros, medias, avances e causas: como evitar os dez erros máis frecuentes, con exemplos co último dato oficial.',
    kicker: 'Prensa · Guía', h1: 'Dez erros frecuentes ao contar un dato', lead: 'Os que máis se repiten en titulares, pezas e redes, como contalo ben e un exemplo co último dato publicado pola fonte oficial. Os exemplos refanse sós cada vez que sae un dato novo.',
    indice: 'Os dez erros', asiNo: 'Así non', asiSi: 'Así si', conDato: 'Co último dato', fuente: 'Fonte', despacio: 'Para explicalo amodo:',
    pie: 'Viches outro erro que se repite, ou un noso? Escríbenos desde a {sala} ou na {erratas}. Para comprobar as cifras dun texto, o {chat} cótexaas coa fonte.',
    sala: 'sala de prensa', erratas: 'fe de erratas', chat: 'chat', licencia: 'Licenza CC BY 4.0: podes reproducir esta guía citando ¿Cómo va España? (comovaespana.es/gl/prensa/erros-frecuentes/).',
    ej: {
      tres: 'As tres últimas taxas de paro da EPA: {lista}. As tres son «a taxa de paro».', bien: ['Ben contada: a taxa de paro foi do ', ', segundo a EPA do INE.'],
      dos: ['Taxa de paro: {a} ({pa}) e ', '.'], calc: ['{Verbo} {d} puntos; en %, un {pct}.', 'Dicir que «{verbo} un {d} %» é un erro.'], verbo: ['sobe', 'baixa'],
      infl: ['Inflación: {a} ({pa}) e ', ', segundo o INE.'], pos: ['Cun {u}, o que custaba {cien} hai un ano custa agora uns {c}: os prezos soben máis amodo, pero soben.', 'Cun {u}, o que custaba {cien} hai un ano custa agora uns {c}: os prezos seguen a subir.'],
      neg: 'Cun {u}, os prezos están por debaixo dos de hai un ano: aquí si baixan.', reg: ['Paro rexistrado: ', ' persoas', ', segundo o SEPE.'],
      mes: 'Fronte ao mes anterior ({p}): {d} persoas ({pct}).', ano: 'Fronte ao mesmo mes do ano anterior ({p}): {d} persoas ({pct}).', personas: ' inscritas nas oficinas de emprego, segundo o SEPE.',
      tasa: ['Taxa de paro: ', ' da poboación activa, segundo a enquisa EPA do INE.'], ultEs: ['Último dato de España: ', ', segundo o INE.'],
      ultUe: 'O último da UE ({p}) é {v}, segundo Eurostat. Non se comparan entre si.', mismo: 'Mesmo período ({p}): España {es}, segundo o INE, e a UE {eu}, segundo Eurostat.',
      deuda: ['Débeda pública: ', ' miles de millóns de euros', ', segundo o Banco de España{record}.'], record: ': a cifra máis alta da serie en euros',
      pib: 'En % do PIB: {v} ({p}). O máximo da serie en % do PIB foi {max} ({pmax}).', pension: ['Pensión media: ', ', segundo a Seguridade Social{cambio}.'],
      cambioAno: ': {pct} respecto dun ano antes ({p})', hm: 'No mesmo mes, a dos homes é de {h} e a das mulleres, de {m}: a media de todas non é a pensión de ninguén en concreto.',
      crec: ['Crecemento do PIB: ', ', segundo o INE{marca}.'], marca: ', que o marca como {estado}', prov: 'O INE marca como non definitivos {n} trimestres, do {p0} ao {p1}: todos se poden revisar.',
      causa: ['A taxa de paro pasou do {a} ({pa}) ao ', ', segundo a EPA do INE. O dato non di por que.'],
      causaUe: 'Á vez cambian outras cousas: a taxa de paro da UE pasou do {a} ({pa}) ao {b} ({pb}), segundo Eurostat. Ningún dos dous datos di por que.',
    },
  },
  eu: {
    title: 'Datu bat kontatzean ohikoak diren hamar akats', description: 'Puntuak eta ehunekoak, jaisten den inflazioa, erregistratutako langabezia eta BAI, aldi desberdinak, eurotako errekorrak, batezbestekoak, aurrerapenak eta kausak: nola saihestu hamar akats ohikoenak, azken datu ofizialarekin egindako adibideekin.',
    kicker: 'Prentsa · Gida', h1: 'Datu bat kontatzean ohikoak diren hamar akats', lead: 'Tituluetan, pieza eta sareetan gehien errepikatzen direnak, nola kontatu ondo eta iturri ofizialak argitaratutako azken datuarekin egindako adibide bat. Adibideak bakarrik berregiten dira datu berri bat ateratzen den bakoitzean.',
    indice: 'Hamar akatsak', asiNo: 'Horrela ez', asiSi: 'Horrela bai', conDato: 'Azken datuarekin', fuente: 'Iturria', despacio: 'Poliki azaltzeko:',
    pie: 'Errepikatzen den beste akats bat ikusi duzu, edo gurea den bat? Idatzi iezaguzu hemendik: {sala}, edo {erratas}. Testu bateko zifrak egiaztatzeko, {chat} iturriarekin alderatzen ditu.',
    sala: 'prentsa-gela', erratas: 'akatsen zuzenketak', chat: 'txatak', licencia: 'CC BY 4.0 lizentzia: gida hau erreproduzi dezakezu ¿Cómo va España? aipatuta (comovaespana.es/eu/prentsa/ohiko-akatsak/).',
    ej: {
      tres: 'BAIren azken hiru langabezia-tasak: {lista}. Hirurak dira «langabezia-tasa».', bien: ['Ondo kontatuta: langabezia-tasa hau izan zen: ', ', INEren BAIren arabera.'],
      dos: ['Langabezia-tasa: {a} ({pa}) eta ', '.'], calc: ['{d} puntu {verbo} da; ehunekotan, {pct}.', '«% {d} {verbo} da» esatea akats bat da.'], verbo: ['igo', 'jaitsi'],
      infl: ['Inflazioa: {a} ({pa}) eta ', ', INEren arabera.'], pos: ['Inflazioa {u} izanik, duela urtebete {cien} balio zuena orain {c} inguru balio du: prezioak motelago igotzen ari dira, baina igotzen ari dira.', 'Inflazioa {u} izanik, duela urtebete {cien} balio zuena orain {c} inguru balio du: prezioak igotzen jarraitzen dute.'],
      neg: 'Inflazioa {u} izanik, prezioak duela urtebetekoen azpitik daude: hemen bai, jaisten dira.', reg: ['Erregistratutako langabezia: ', ' pertsona', ', SEPEren arabera.'],
      mes: 'Aurreko hilabetearekin alderatuta ({p}): {d} pertsona ({pct}).', ano: 'Aurreko urteko hilabete berarekin alderatuta ({p}): {d} pertsona ({pct}).', personas: ' enplegu-bulegoetan izena emanda, SEPEren arabera.',
      tasa: ['Langabezia-tasa: ', ' biztanleria aktiboaren gainean, INEren BAI inkestaren arabera.'], ultEs: ['Espainiako azken datua: ', ', INEren arabera.'],
      ultUe: 'EBren azkena aldi honetakoa da: {p}. Balioa: {v}, Eurostaten arabera. Ez dira elkarren artean alderatzen.', mismo: 'Aldi bera ({p}): Espainia {es}, INEren arabera, eta EB {eu}, Eurostaten arabera.',
      deuda: ['Zor publikoa: ', ' mila milioi euro', ', Espainiako Bankuaren arabera{record}.'], record: ': seriearen zifrarik altuena eurotan',
      pib: 'BPGaren ehunekotan: {v} ({p}). Seriearen maximoa BPGaren ehunekotan: {max} ({pmax}).', pension: ['Batez besteko pentsioa: ', ', Gizarte Segurantzaren arabera{cambio}.'],
      cambioAno: '. Urtebete lehenagorekin alderatuta ({p}): {pct}', hm: 'Hilabete berean, gizonena {h} da eta emakumeena, {m}: guztien batezbestekoa ez da inoren pentsioa zehazki.',
      crec: ['BPGaren hazkundea: ', ', INEren arabera{marca}.'], marca: '. INEk honela markatzen du: {estado}', prov: 'INEk {n} hiruhileko markatzen ditu behin betikoak ez bezala, {p0} eta {p1} bitartean: guztiak berrikus daitezke.',
      causa: ['Langabezia-tasa {a} izatetik ({pa}) hau izatera igaro zen: ', ', INEren BAIren arabera. Datuak ez du esaten zergatik.'],
      causaUe: 'Aldi berean beste gauza batzuk aldatzen dira: EBko langabezia-tasa {a} izatetik ({pa}) {b} izatera igaro zen ({pb}), Eurostaten arabera. Bi datuetako batek ere ez du esaten zergatik.',
    },
  },
};

// --- /prensa-local/ -----------------------------------------------------------------------------------------------
export type TextosPrensaLocal = {
  title: string; description: string; migas: string; kicker: string; h1: string; lead: string; pasos: [string, string][]; avisoH: string; aviso: string;
  asiH: string; notaPrensa: string; verTodas: string; provinciasH: string; nota: [string, string]; tambienH: string; tambien: string[]; pie: string; enCastellano: string;
};

export const PRENSA_LOCAL_UI: Record<Idioma, TextosPrensaLocal> = {
  en: {
    title: 'Local press: your province\'s data, on the day it comes out', description: 'Notes ready to publish with the official figures for each province and region: unemployment, Social Security enrolment, inflation and rents, with the change over a year, the ranking and the citation. Free to use citing the source.',
    migas: 'Local press', kicker: 'For local newsrooms', h1: 'Your province\'s data, on the day it comes out',
    lead: 'Every province and every region has its report with notes ready to publish: the figure, the change over a year, the position among the 52 provinces and the most populated municipalities. They write themselves with the latest figure from each source, without opinion or causes.',
    pasos: [['Choose your province', 'They are all listed below. The notes are in the “For the press” section of its report (in Spanish).'], ['The figure arrives', 'Registered unemployment (SEPE), Social Security enrolment, inflation (INE) and rents according to the Fotocasa Real Estate Index. The note changes on the same day the source publishes.'], ['Use it as you wish', 'Text, table and the ready-made citation, with a button to copy it. No sign-up or payment: just the citation “according to ¿Cómo va España? with data from…” and the link.']],
    avisoH: 'Get an alert with each new figure', aviso: 'From your province\'s page, the <b>“Alert me about this place”</b> button sends an email every time a new figure comes out, with the figure and its period. It is free and you can unsubscribe with one click. If you would rather get the notes already written by email, write to us at {correo} with the name of the outlet and the province.',
    asiH: 'What a note looks like', notaPrensa: 'note for the press', verTodas: 'See all the notes for {lugar}', provinciasH: 'Your province or your region', nota: ['note', 'notes'],
    tambienH: 'What else you can use', tambien: ['<a href="/como-va/" hreflang="es">The report for each municipality</a> (in Spanish), with its twelve key figures and the town council\'s accounts, to print or save as PDF.', 'Charts for each indicator to embed on your website with an iframe (in {prensa}).', '{calendario}, with the time of each release.', '{prensa}: how to cite us, the data diary and the logo.'],
    pie: '¿Cómo va España? charges nothing for this and asks for nothing in return. Rent figures are cited “according to the Fotocasa Real Estate Index”.', enCastellano: 'The example note and the reports are written in Spanish.',
  },
  ca: {
    title: 'Premsa local: les dades de la teva província, el dia que surten', description: 'Notes a punt per publicar amb les xifres oficials de cada província i comunitat: atur, afiliació, inflació i lloguer, amb el canvi en un any, la posició i la cita. Ús lliure citant la font.',
    migas: 'Premsa local', kicker: 'Per a redaccions locals', h1: 'Les dades de la teva província, el dia que surten',
    lead: 'Cada província i cada comunitat té el seu informe amb notes a punt per publicar: la xifra, el canvi en un any, la posició entre les 52 províncies i els municipis més poblats. S\'escriuen soles amb l\'última dada de cada font, sense opinió ni causes.',
    pasos: [['Tria la teva província', 'A baix hi són totes. Les notes van a l\'apartat «Para la prensa» del seu informe (en castellà).'], ['Arriba la dada', 'Atur registrat (SEPE), afiliació (Seguretat Social), inflació (INE) i lloguer segons l\'Índex Immobiliari Fotocasa. La nota canvia el mateix dia que publica la font.'], ['Fes-la servir com vulguis', 'Text, taula i la cita ja escrita, amb un botó per copiar-la. Sense registre ni pagament: només la cita «segons ¿Cómo va España? amb dades de…» i l\'enllaç.']],
    avisoH: 'Rebre un avís amb cada dada nova', aviso: 'Des de la fitxa de la teva província, el botó <b>«Avísame de este lugar»</b> envia un correu cada vegada que surt una dada nova, amb la xifra i el període. És gratis i et dones de baixa amb un clic. Si prefereixes que les notes t\'arribin ja escrites per correu, escriu-nos a {correo} amb el nom del mitjà i la província.',
    asiH: 'Així és una nota', notaPrensa: 'nota per a la premsa', verTodas: 'Mira totes les notes de {lugar}', provinciasH: 'La teva província o la teva comunitat', nota: ['nota', 'notes'],
    tambienH: 'El que també pots fer servir', tambien: ['<a href="/como-va/" hreflang="es">L\'informe de cada municipi</a> (en castellà), amb les seves dotze xifres clau i els comptes de l\'ajuntament, per imprimir o desar en PDF.', 'Gràfics de cada indicador per inserir a la teva web amb un iframe (a {prensa}).', '{calendario}, amb l\'hora de cada publicació.', '{prensa}: com citar-nos, l\'agenda de dades i el logo.'],
    pie: '¿Cómo va España? no cobra per això ni demana res a canvi. Les xifres de lloguer se citen «segons l\'Índex Immobiliari Fotocasa».', enCastellano: 'La nota d\'exemple i els informes estan escrits en castellà.',
  },
  gl: {
    title: 'Prensa local: os datos da túa provincia, o día que saen', description: 'Notas listas para publicar coas cifras oficiais de cada provincia e comunidade: paro, afiliación, inflación e alugamento, co cambio nun ano, o posto e a cita. Uso libre citando a fonte.',
    migas: 'Prensa local', kicker: 'Para redaccións locais', h1: 'Os datos da túa provincia, o día que saen',
    lead: 'Cada provincia e cada comunidade ten o seu informe con notas listas para publicar: a cifra, o cambio nun ano, o posto entre as 52 provincias e os concellos máis poboados. Escríbense soas co último dato de cada fonte, sen opinión nin causas.',
    pasos: [['Escolle a túa provincia', 'Abaixo están todas. As notas van no apartado «Para la prensa» do seu informe (en castelán).'], ['Chega o dato', 'Paro rexistrado (SEPE), afiliación (Seguridade Social), inflación (INE) e alugamento segundo o Índice Inmobiliario Fotocasa. A nota cambia o mesmo día que publica a fonte.'], ['Úsao como queiras', 'Texto, táboa e a cita xa escrita, cun botón para copiala. Sen rexistro nin pagamento: só a cita «segundo ¿Cómo va España? con datos de…» e a ligazón.']],
    avisoH: 'Recibir un aviso con cada dato novo', aviso: 'Desde a ficha da túa provincia, o botón <b>«Avísame de este lugar»</b> manda un correo cada vez que sae un dato novo, coa cifra e o seu período. É de balde e dáste de baixa cun clic. Se prefires que as notas che cheguen xa escritas por correo, escríbenos a {correo} co nome do medio e a provincia.',
    asiH: 'Así é unha nota', notaPrensa: 'nota para a prensa', verTodas: 'Ver todas as notas de {lugar}', provinciasH: 'A túa provincia ou a túa comunidade', nota: ['nota', 'notas'],
    tambienH: 'O que tamén podes usar', tambien: ['<a href="/como-va/" hreflang="es">O informe de cada concello</a> (en castelán), coas súas doce cifras clave e as contas do concello, para imprimir ou gardar en PDF.', 'Gráficas de cada indicador para inserir na túa web cun iframe (en {prensa}).', '{calendario}, coa hora de cada publicación.', '{prensa}: como citarnos, a axenda de datos e o logo.'],
    pie: '¿Cómo va España? non cobra por isto nin pide nada a cambio. As cifras de alugamento cítanse «segundo o Índice Inmobiliario Fotocasa».', enCastellano: 'A nota de exemplo e os informes están escritos en castelán.',
  },
  eu: {
    title: 'Tokiko prentsa: zure probintziako datuak, ateratzen diren egunean', description: 'Argitaratzeko prest dauden oharrak, probintzia eta erkidego bakoitzeko zifra ofizialekin: langabezia, afiliazioa, inflazioa eta alokairua, urtebeteko aldaketarekin, postuarekin eta aipamenarekin. Erabilera librea, iturria aipatuta.',
    migas: 'Tokiko prentsa', kicker: 'Tokiko erredakzioentzat', h1: 'Zure probintziako datuak, ateratzen diren egunean',
    lead: 'Probintzia eta erkidego bakoitzak bere txostena du, argitaratzeko prest dauden oharrekin: zifra, urtebeteko aldaketa, 52 probintzien arteko postua eta udalerri jendetsuenak. Iturri bakoitzaren azken datuarekin idazten dira bakarrik, iritzirik eta kausarik gabe.',
    pasos: [['Aukeratu zure probintzia', 'Behean daude guztiak. Oharrak txostenaren «Para la prensa» atalean daude (gaztelaniaz).'], ['Datua iristen da', 'Erregistratutako langabezia (SEPE), afiliazioa (Gizarte Segurantza), inflazioa (INE) eta alokairua Fotocasa Higiezinen Indizearen arabera. Oharra iturriak argitaratzen duen egun berean aldatzen da.'], ['Erabili nahi duzun bezala', 'Testua, taula eta aipamena idatzita, kopiatzeko botoi batekin. Erregistrorik eta ordainketarik gabe: aipamena bakarrik, «¿Cómo va España?-ren arabera, … datuekin», eta esteka.']],
    avisoH: 'Datu berri bakoitzarekin abisu bat jaso', aviso: 'Zure probintziaren fitxatik, <b>«Avísame de este lugar»</b> botoiak mezu elektroniko bat bidaltzen du datu berri bat ateratzen den bakoitzean, zifrarekin eta aldiarekin. Doan da, eta klik batekin eman dezakezu baja. Oharrak idatzita jaso nahi badituzu posta elektronikoz, idatzi iezaguzu helbide honetara: {correo}, hedabidearen eta probintziaren izenarekin.',
    asiH: 'Horrelakoa da ohar bat', notaPrensa: 'prentsarako oharra', verTodas: 'Ikusi oharrak: {lugar}', provinciasH: 'Zure probintzia edo zure erkidegoa', nota: ['ohar', 'ohar'],
    tambienH: 'Erabil dezakezun beste hau ere', tambien: ['<a href="/como-va/" hreflang="es">Udalerri bakoitzeko txostena</a> (gaztelaniaz), bere hamabi zifra nagusiekin eta udalaren kontuekin, inprimatzeko edo PDFan gordetzeko.', 'Adierazle bakoitzaren grafikoak zure webgunean iframe batekin txertatzeko (hemen: {prensa}).', '{calendario}, argitalpen bakoitzaren orduarekin.', '{prensa}: nola aipatu gu, datuen agenda eta logoa.'],
    pie: '¿Cómo va España?-k ez du ezer kobratzen honengatik, ezta ezer eskatzen trukean ere. Alokairuaren zifrak «Fotocasa Higiezinen Indizearen arabera» aipatzen dira.', enCastellano: 'Adibideko oharra eta txostenak gaztelaniaz idatzita daude.',
  },
};
export const PRENSA_LOCAL_ENLACES: Record<Idioma, { prensa: string; calendario: string }> = {
  en: { prensa: 'Press', calendario: 'The calendar of upcoming figures' },
  ca: { prensa: 'Premsa', calendario: 'El calendari de les properes dades' },
  gl: { prensa: 'Prensa', calendario: 'O calendario dos próximos datos' },
  eu: { prensa: 'Prentsa', calendario: 'Hurrengo datuen egutegia' },
};
export const LEER_ES: Record<Idioma, string> = { en: 'Read this page in Spanish', ca: 'Llegir aquesta pàgina en castellà', gl: 'Ler esta páxina en castelán', eu: 'Irakurri orri hau gaztelaniaz' };
