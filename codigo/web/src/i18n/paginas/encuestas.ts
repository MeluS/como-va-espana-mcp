// /encuestas/ (las encuestas electorales) y /encuestas/cis/ (los barómetros del CIS) en inglés, catalán, gallego y
// euskera. Los nombres de partidos, empresas, medios y personas no se traducen. Los problemas del CIS van por su clave:
// si el CIS estrena uno que no está aquí, la página lo enseña en castellano (con lang="es") hasta que se traduzca.
// En euskera las frases no pegan sufijos a una marca.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_ENCUESTAS: Cuatro = ['polls', 'enquestes', 'enquisas', 'inkestak'];
export const encuestasHref = (l: Idioma) => `/${l}/${RUTA_ENCUESTAS[K[l]]}/`;
export const cisHref = (l: Idioma) => `${encuestasHref(l)}cis/`;
export const PIE_ENCUESTAS: Cuatro = ['Election polls', 'Enquestes electorals', 'Enquisas electorais', 'Hauteskunde-inkestak'];
export const PIE_CIS: Cuatro = ['What worries Spaniards (CIS)', 'Què preocupa els espanyols (CIS)', 'Que lles preocupa aos españois (CIS)', 'Zer kezkatzen ditu espainiarrak (CIS)'];
export const pieEncuestas = (l: Idioma) => ({ href: encuestasHref(l), name: PIE_ENCUESTAS[K[l]] });
export const pieCis = (l: Idioma) => ({ href: cisHref(l), name: PIE_CIS[K[l]] });

/** Tipo de encuesta que no es de una empresa privada. */
export const TIPO_ENCUESTA: Record<string, Cuatro> = {
  cis: ['CIS', 'CIS', 'CIS', 'CIS'],
  cis_alternativa: ['Recalculation with CIS data', 'Recàlcul amb dades del CIS', 'Recálculo con datos do CIS', 'CISen datuekin birkalkulatua'],
  partido: ['Party poll', 'Enquesta d\'un partit', 'Enquisa dun partido', 'Alderdi baten inkesta'],
};
export const tipoEncuesta = (l: Idioma, k: string) => TIPO_ENCUESTA[k]?.[K[l]];

export type TextoEncuestas = {
  title: string; description: string; portada: string; encuestas: string; sinDatos: string;
  kicker: string; h1Pre: string; h1Post: string; lead: string;
  pResultado: string; pEvolucion: string; pAcierto: string; pLideres: string; pCis: string; pTodas: string;
  errMedio: string; puntos: string; errNota: string; errPrevNota: string; ganador: string; de: string; ganadorNota: string; ciclo: string; cicloNota: string;
  resKicker: string; resH: string; resLead: string; leyRes: string; leyMedia: string; metodo: string; partic: string; turnDef: string; turnProv: string;
  nota2026: string; provW: string; recuento: string; fuente: string; fuenteWiki: string;
  escano: string; escanos: string; igual: string; mas: string; menos: string; punto: string; urnas: string; media: string;
  evoH: string; evoNota: string; enUrnas: string; ultimaMedia: string; desde: string; ariaTrend: string; fuenteEvo: string;
  accH: string; accNota: string; eleccionesDe: string; caption: string; thEmpresa: string; thBarras: string; thError: string; thError4: string; thEsc: string; thGanador: string; thDias: string;
  sinEsc: string; si: string; no: string; para: string; tras: string; sinClas: string; accFuente: string;
  lidH: string; lidNota: string; nota010: string; prefiere: string; thEncuesta: string;
  cisKicker: string; cisH: string; cisLead: string; cisBtn: string; cisFuente: string;
  todasH: string; todasNota: string; todasBtn: string; entrevistas: string; esc: string; hipotesis: string; ultimos5: string; publicacion: string; licencia: string; ambito: string; paginas: string;
  leerEs: string; estas: string;
};

export const ENCUESTAS_UI: Record<Idioma, TextoEncuestas> = {
  en: {
    title: 'Election polls in Spain: poll average and accuracy', description: 'What the election polls in Spain said and what happened: {n} polls from {e} companies, their average, how accurate each one was and the leaders\' ratings.',
    portada: 'Home', encuestas: 'Polls', sinDatos: 'This section has no data yet.',
    kicker: 'Polls · {n} polls from {e} companies', h1Pre: 'The poll average gave the {p}', h1Post: '. It got {res}',
    lead: 'What the polls said before the general election of {fecha}, what came out of the ballot boxes and which company got closest.',
    pResultado: 'Polls and result', pEvolucion: 'How they moved', pAcierto: 'Who got closest', pLideres: 'Leaders', pCis: 'What worries people (CIS)', pTodas: 'All polls',
    errMedio: 'Average error in {anio}', puntos: 'points', errNota: 'For the four most-voted parties, private companies', errPrevNota: 'Same calculation, previous election', ganador: 'Got the winner right', de: 'out of {n}', ganadorNota: 'Last poll from each private company', ciclo: 'Polls in this cycle', cicloNota: 'From {a} to {b}',
    resKicker: 'Election of {fecha}', resH: 'What the polls said and what happened', resLead: 'The poll average on {fecha}, with {n} polls, compared with each list\'s share of the vote.', leyRes: 'Result', leyMedia: 'Poll average',
    metodo: 'Simple, unweighted average of the latest poll from each private company with fieldwork ending in the 30 days before each date. Only parties with figures from at least 3 companies. The CIS is not included.',
    partic: 'Turnout: {pct}.', turnDef: 'Turnout over the whole electoral register, including residents abroad. The figure the Ministry of the Interior gives on election night only counts residents in Spain and is higher.', turnProv: 'Provisional turnout of residents in Spain, according to the Ministry of the Interior. The election-night count excludes the vote from abroad (CERA).',
    nota2026: 'The result is the one from the {prov}count. Lists are grouped as in the poll tables: here the PP includes the UPN-PP coalition in Navarre (2 seats and 0.4 points).', provW: 'provisional election-night ', recuento: 'The count by list is on the Government page.',
    fuente: 'Source: {s}.', fuenteWiki: 'English Wikipedia (general election polling tables), which links each poll to its original publication',
    escano: 'seat', escanos: 'seats', igual: 'Same as the poll average', mas: '{d} {pt} more than in the polls', menos: '{d} {pt} less than in the polls', punto: 'point', urnas: 'Ballot', media: 'Average',
    evoH: 'How the polls moved', evoNota: 'The weekly poll average for each list between the {a} and {b} elections. The grey line is the final result. Each chart has its own scale, and new lists start when at least three companies give a figure for them.',
    enUrnas: 'at the ballot box', ultimaMedia: 'in the latest average', desde: 'with data since {fecha}', ariaTrend: 'Poll average for {p} between {a} and {b}: from {v0} to {v1}. Election result: {r}.', fuenteEvo: 'Source: {s}. {m}',
    accH: 'Which company got closest', accNota: 'The latest poll from each company in the 30 days before the election, compared with the result. The error is the average difference, in points, between its estimate and the real vote of the four most-voted parties. Lower is closer.',
    eleccionesDe: 'Election of {anio}', caption: 'Accuracy of each company in the election of {fecha}', thEmpresa: 'Company', thBarras: 'Error, as bars', thError: 'Error', thError4: ' for the big four', thEsc: 'Seat error', thGanador: 'Winner', thDias: 'Days before',
    sinEsc: 'No seats', si: 'Yes', no: 'No', para: 'for {x}', tras: ' (made when it could no longer be published)', sinClas: 'Not ranked because they did not give a percentage for the top four ({p}): {l}.',
    accFuente: 'Source: {s}. Own calculation from those tables and the official result. Polls made many days before have a harder time getting close: the number of days left is shown. From five days before the vote, the law does not allow polls to be published in Spain.',
    lidH: 'The leaders, according to the polls', lidNota: 'Average rating of each leader on a scale from 0 to 10 in each poll, and who respondents prefer as prime minister (percentage). The latest poll from each company is shown. Each one asks about different leaders: an empty cell means it did not ask about that person.',
    nota010: 'Average rating from 0 to 10', prefiere: 'Who they prefer as prime minister', thEncuesta: 'Poll',
    cisKicker: 'CIS barometer · {fecha}', cisH: 'What worries Spaniards', cisLead: 'The main problems of the country according to the Centre for Sociological Research (CIS), the economic situation, the ratings of leaders and ministers and confidence in the prime minister.', cisBtn: 'See the CIS barometers', cisFuente: 'Percentage citing each problem among Spain\'s three main problems. Source: CIS.',
    todasH: 'All polls', todasNota: 'The {n} most recent of {t}. The search engine with all of them is on the page in Spanish.', todasBtn: 'Search all the polls (in Spanish)', entrevistas: '{n} interviews', esc: 'seats', hipotesis: 'Scenario {n}', ultimos5: 'Made in the last five days, when polls can no longer be published', publicacion: 'See the publication',
    licencia: 'Poll data compiled by Wikipedia editors (CC BY-SA 4.0). Each poll links to the publication of the outlet or institute that made it. Licence', ambito: 'Nationwide polls on a general election to the Congress. The percentages are each company\'s vote estimate; «seats» are the seats it calculates.', paginas: 'Source pages',
    leerEs: 'Read this page in Spanish', estas: 'You are in',
  },
  ca: {
    title: 'Enquestes electorals a Espanya: mitjana de sondeigs i encert', description: 'Què deien les enquestes electorals a Espanya i què va passar: {n} sondeigs de {e} empreses, la seva mitjana, l\'encert de cadascuna i la valoració dels líders.',
    portada: 'Inici', encuestas: 'Enquestes', sinDatos: 'Aquesta secció encara no té dades.',
    kicker: 'Enquestes · {n} sondeigs de {e} empreses', h1Pre: 'La mitjana de les enquestes donava al {p} un', h1Post: '. Va treure un {res}',
    lead: 'El que deien els sondeigs abans de les eleccions generals del {fecha}, el que va sortir de les urnes i quina empresa s\'hi va acostar més.',
    pResultado: 'Enquestes i resultat', pEvolucion: 'Com es van moure', pAcierto: 'Qui s\'hi va acostar més', pLideres: 'Líders', pCis: 'Què preocupa (CIS)', pTodas: 'Totes les enquestes',
    errMedio: 'Error mitjà el {anio}', puntos: 'punts', errNota: 'En els quatre partits més votats, empreses privades', errPrevNota: 'Mateix càlcul, eleccions anteriors', ganador: 'Van encertar el guanyador', de: 'de {n}', ganadorNota: 'Última enquesta de cada empresa privada', ciclo: 'Enquestes d\'aquest cicle', cicloNota: 'Del {a} al {b}',
    resKicker: 'Eleccions del {fecha}', resH: 'El que deien les enquestes i el que va passar', resLead: 'La mitjana de les enquestes a {fecha}, amb {n} sondeigs, davant del percentatge de vot de cada candidatura.', leyRes: 'Resultat', leyMedia: 'Mitjana d\'enquestes',
    metodo: 'Mitjana simple, sense ponderar, de l\'última enquesta de cada empresa privada amb treball de camp acabat en els 30 dies anteriors a cada data. Només partits amb dada d\'almenys 3 empreses. No inclou el CIS.',
    partic: 'Participació: {pct}.', turnDef: 'Participació sobre el cens total, inclosos els residents a l\'estranger. La dada que dona Interior la nit electoral només compta els residents a Espanya i és més alta.', turnProv: 'Participació provisional dels residents a Espanya segons Interior. L\'escrutini de la nit electoral exclou el vot exterior (CERA).',
    nota2026: 'El resultat és el de l\'escrutini{prov}. Les candidatures van agrupades com a les taules d\'enquestes: aquí el PP inclou la coalició UPN-PP de Navarra (2 escons i 0,4 punts).', provW: ' provisional de la nit electoral, sense el vot exterior', recuento: 'El recompte per candidatura és a la pàgina del Govern.',
    fuente: 'Font: {s}.', fuenteWiki: 'Viquipèdia en anglès (taules de sondeigs de les eleccions generals), que enllaça cada enquesta amb la seva publicació original',
    escano: 'escó', escanos: 'escons', igual: 'Igual que la mitjana d\'enquestes', mas: '{d} {pt} més que a les enquestes', menos: '{d} {pt} menys que a les enquestes', punto: 'punt', urnas: 'Urnes', media: 'Mitjana',
    evoH: 'Com es van moure les enquestes', evoNota: 'La mitjana setmanal de les enquestes de cada candidatura entre les eleccions del {a} i les del {b}. La línia grisa és el resultat final. Cada gràfic té la seva escala, i les candidatures noves comencen quan almenys tres empreses en donen dada.',
    enUrnas: 'a les urnes', ultimaMedia: 'a l\'última mitjana', desde: 'amb dades des del {fecha}', ariaTrend: 'Mitjana de les enquestes de {p} entre {a} i {b}: de {v0} a {v1}. Resultat a les eleccions: {r}.', fuenteEvo: 'Font: {s}. {m}',
    accH: 'Quina empresa s\'hi va acostar més', accNota: 'L\'última enquesta de cada empresa en els 30 dies anteriors a les eleccions, comparada amb el resultat. L\'error és la diferència mitjana, en punts, entre la seva estimació i el vot real dels quatre partits més votats. Menys és més a prop.',
    eleccionesDe: 'Eleccions del {anio}', caption: 'Encert de cada empresa a les eleccions del {fecha}', thEmpresa: 'Empresa', thBarras: 'Error, en barres', thError: 'Error', thError4: ' en els quatre grans', thEsc: 'Error en escons', thGanador: 'Guanyador', thDias: 'Dies abans',
    sinEsc: 'Sense escons', si: 'Sí', no: 'No', para: 'per a {x}', tras: ' (feta quan ja no es podia publicar)', sinClas: 'Sense classificar per no donar percentatge dels quatre primers ({p}): {l}.',
    accFuente: 'Font: {s}. Càlcul propi a partir d\'aquestes taules i del resultat oficial. Les enquestes fetes molts dies abans ho tenen més difícil per acostar-s\'hi: s\'indica quants dies faltaven. Des de cinc dies abans de votar, la llei no permet publicar sondeigs a Espanya.',
    lidH: 'Els líders, segons les enquestes', lidNota: 'Valoració mitjana de cada líder en una escala de 0 a 10 segons cada enquesta, i a qui prefereixen els enquestats com a president del Govern (percentatge). Es mostra l\'última enquesta de cada empresa. Cadascuna pregunta per líders diferents: una casella buida vol dir que no va preguntar per aquella persona.',
    nota010: 'Nota mitjana de 0 a 10', prefiere: 'A qui prefereixen com a president', thEncuesta: 'Enquesta',
    cisKicker: 'Baròmetre del CIS · {fecha}', cisH: 'Què preocupa els espanyols', cisLead: 'Els principals problemes del país segons el Centre d\'Investigacions Sociològiques (CIS), la situació econòmica, la nota de líders i ministres i la confiança en el president.', cisBtn: 'Veure els baròmetres del CIS', cisFuente: 'Percentatge que cita cada problema entre els tres principals d\'Espanya. Font: CIS.',
    todasH: 'Totes les enquestes', todasNota: 'Les {n} més recents de {t}. El cercador amb totes és a la pàgina en castellà.', todasBtn: 'Cercar entre totes les enquestes (en castellà)', entrevistas: '{n} entrevistes', esc: 'escons', hipotesis: 'Hipòtesi {n}', ultimos5: 'Feta en els últims cinc dies, quan ja no es poden publicar sondeigs', publicacion: 'Veure la publicació',
    licencia: 'Dades d\'enquestes recopilades pels editors de la Viquipèdia (CC BY-SA 4.0). Cada enquesta enllaça amb la publicació del mitjà o institut que la va fer. Llicència', ambito: 'Enquestes d\'àmbit estatal sobre unes eleccions generals al Congrés. Els percentatges són l\'estimació de vot que publica cada empresa; «escons» són els escons que calcula.', paginas: 'Pàgines d\'origen',
    leerEs: 'Llegir aquesta pàgina en castellà', estas: 'Ets a',
  },
  gl: {
    title: 'Enquisas electorais en España: media de sondaxes e acerto', description: 'Que dicían as enquisas electorais en España e que pasou: {n} sondaxes de {e} empresas, a súa media, o acerto de cada unha e a valoración dos líderes.',
    portada: 'Inicio', encuestas: 'Enquisas', sinDatos: 'Esta sección aínda non ten datos.',
    kicker: 'Enquisas · {n} sondaxes de {e} empresas', h1Pre: 'A media das enquisas dáballe ao {p} un', h1Post: '. Sacou un {res}',
    lead: 'O que dicían as sondaxes antes das eleccións xerais do {fecha}, o que saíu das urnas e que empresa se achegou máis.',
    pResultado: 'Enquisas e resultado', pEvolucion: 'Como se moveron', pAcierto: 'Quen se achegou máis', pLideres: 'Líderes', pCis: 'Que preocupa (CIS)', pTodas: 'Todas as enquisas',
    errMedio: 'Erro medio en {anio}', puntos: 'puntos', errNota: 'Nos catro partidos máis votados, empresas privadas', errPrevNota: 'Mesma conta, eleccións anteriores', ganador: 'Acertaron o gañador', de: 'de {n}', ganadorNota: 'Última enquisa de cada empresa privada', ciclo: 'Enquisas deste ciclo', cicloNota: 'Do {a} ao {b}',
    resKicker: 'Eleccións do {fecha}', resH: 'O que dicían as enquisas e o que pasou', resLead: 'A media das enquisas a {fecha}, con {n} sondaxes, fronte á porcentaxe de voto de cada candidatura.', leyRes: 'Resultado', leyMedia: 'Media de enquisas',
    metodo: 'Media simple, sen ponderar, da última enquisa de cada empresa privada con traballo de campo rematado nos 30 días anteriores a cada data. Só partidos con dato de polo menos 3 empresas. Non inclúe o CIS.',
    partic: 'Participación: {pct}.', turnDef: 'Participación sobre o censo total, incluídos os residentes no estranxeiro. O dato que dá Interior a noite electoral só conta os residentes en España e é máis alto.', turnProv: 'Participación provisional dos residentes en España segundo Interior. O escrutinio da noite electoral exclúe o voto exterior (CERA).',
    nota2026: 'O resultado é o do escrutinio{prov}. As candidaturas van agrupadas como nas táboas de enquisas: aquí o PP inclúe a coalición UPN-PP de Navarra (2 escanos e 0,4 puntos).', provW: ' provisional da noite electoral, sen o voto exterior', recuento: 'O reconto por candidatura está na páxina do Goberno.',
    fuente: 'Fonte: {s}.', fuenteWiki: 'Wikipedia en inglés (táboas de sondaxes das eleccións xerais), que ligazona cada enquisa coa súa publicación orixinal',
    escano: 'escano', escanos: 'escanos', igual: 'Igual que a media de enquisas', mas: '{d} {pt} máis que nas enquisas', menos: '{d} {pt} menos que nas enquisas', punto: 'punto', urnas: 'Urnas', media: 'Media',
    evoH: 'Como se moveron as enquisas', evoNota: 'A media semanal das enquisas de cada candidatura entre as eleccións de {a} e as de {b}. A liña gris é o resultado final. Cada gráfico ten a súa escala, e as candidaturas novas comezan cando polo menos tres empresas dan dato delas.',
    enUrnas: 'nas urnas', ultimaMedia: 'na última media', desde: 'con datos desde o {fecha}', ariaTrend: 'Media das enquisas de {p} entre {a} e {b}: de {v0} a {v1}. Resultado nas eleccións: {r}.', fuenteEvo: 'Fonte: {s}. {m}',
    accH: 'Que empresa se achegou máis', accNota: 'A última enquisa de cada empresa nos 30 días anteriores ás eleccións, comparada co resultado. O erro é a diferenza media, en puntos, entre a súa estimación e o voto real dos catro partidos máis votados. Menos é máis preto.',
    eleccionesDe: 'Eleccións de {anio}', caption: 'Acerto de cada empresa nas eleccións do {fecha}', thEmpresa: 'Empresa', thBarras: 'Erro, en barras', thError: 'Erro', thError4: ' nos catro grandes', thEsc: 'Erro en escanos', thGanador: 'Gañador', thDias: 'Días antes',
    sinEsc: 'Sen escanos', si: 'Si', no: 'Non', para: 'para {x}', tras: ' (feita cando xa non se podía publicar)', sinClas: 'Sen clasificar por non dar porcentaxe dos catro primeiros ({p}): {l}.',
    accFuente: 'Fonte: {s}. Cálculo propio a partir desas táboas e do resultado oficial. As enquisas feitas moitos días antes téñeno máis difícil para achegarse: indícase cantos días faltaban. Desde cinco días antes de votar, a lei non permite publicar sondaxes en España.',
    lidH: 'Os líderes, segundo as enquisas', lidNota: 'Valoración media de cada líder nunha escala de 0 a 10 segundo cada enquisa, e a quen prefiren os enquisados como presidente do Goberno (porcentaxe). Móstrase a última enquisa de cada empresa. Cada unha pregunta por líderes distintos: unha casa baleira significa que non preguntou por esa persoa.',
    nota010: 'Nota media de 0 a 10', prefiere: 'A quen prefiren como presidente', thEncuesta: 'Enquisa',
    cisKicker: 'Barómetro do CIS · {fecha}', cisH: 'Que lles preocupa aos españois', cisLead: 'Os principais problemas do país segundo o Centro de Investigacións Sociolóxicas (CIS), a situación económica, a nota de líderes e ministros e a confianza no presidente.', cisBtn: 'Ver os barómetros do CIS', cisFuente: 'Porcentaxe que cita cada problema entre os tres principais de España. Fonte: CIS.',
    todasH: 'Todas as enquisas', todasNota: 'As {n} máis recentes de {t}. O buscador con todas está na páxina en castelán.', todasBtn: 'Buscar entre todas as enquisas (en castelán)', entrevistas: '{n} entrevistas', esc: 'escanos', hipotesis: 'Hipótese {n}', ultimos5: 'Feita nos últimos cinco días, cando xa non se poden publicar sondaxes', publicacion: 'Ver a publicación',
    licencia: 'Datos de enquisas recompilados polos editores da Wikipedia (CC BY-SA 4.0). Cada enquisa ligazona á publicación do medio ou instituto que a fixo. Licenza', ambito: 'Enquisas de ámbito estatal sobre unhas eleccións xerais ao Congreso. As porcentaxes son a estimación de voto que publica cada empresa; «escanos» son os escanos que calcula.', paginas: 'Páxinas de orixe',
    leerEs: 'Ler esta páxina en castelán', estas: 'Estás en',
  },
  eu: {
    title: 'Hauteskunde-inkestak Espainian: inkesten batezbestekoa eta asmatzea', description: 'Zer zioten Espainiako hauteskunde-inkestek eta zer gertatu zen: {n} inkesta, {e} enpresarenak; haien batezbestekoa, bakoitzaren asmatzea eta buruzagien balorazioa.',
    portada: 'Hasiera', encuestas: 'Inkestak', sinDatos: 'Atal honek ez du daturik oraindik.',
    kicker: 'Inkestak · {n} inkesta, {e} enpresa', h1Pre: 'Inkesten batezbestekoa: {p},', h1Post: '. Emaitza: {res}',
    lead: 'Zer zioten inkestek hauteskunde orokorren aurretik ({fecha}), zer atera zen hautetontzietatik eta zein enpresa hurbildu zen gehien.',
    pResultado: 'Inkestak eta emaitza', pEvolucion: 'Nola mugitu ziren', pAcierto: 'Nor hurbildu zen gehien', pLideres: 'Buruzagiak', pCis: 'Zer kezkatzen du (CIS)', pTodas: 'Inkesta guztiak',
    errMedio: 'Batez besteko errorea ({anio})', puntos: 'puntu', errNota: 'Lau alderdi bozkatuenetan, enpresa pribatuak', errPrevNota: 'Kontu bera, aurreko hauteskundeak', ganador: 'Irabazlea asmatu zuten', de: 'guztira {n}', ganadorNota: 'Enpresa pribatu bakoitzaren azken inkesta', ciclo: 'Ziklo honetako inkestak', cicloNota: '{a} – {b}',
    resKicker: 'Hauteskundeak: {fecha}', resH: 'Zer zioten inkestek eta zer gertatu zen', resLead: 'Inkesten batezbestekoa ({fecha}; {n} inkesta), hautagaitza bakoitzaren boto-ehunekoaren aldean.', leyRes: 'Emaitza', leyMedia: 'Inkesten batezbestekoa',
    metodo: 'Batezbesteko soila, haztatu gabea: enpresa pribatu bakoitzaren azken inkesta, landa-lana data bakoitzaren aurreko 30 egunetan amaitu bazen. Gutxienez 3 enpresak datua ematen dieten alderdiak bakarrik. Ez du CIS barne hartzen.',
    partic: 'Parte-hartzea: {pct}.', turnDef: 'Parte-hartzea errolda osoaren gainean, atzerrian bizi direnak barne. Barne Ministerioak hauteskunde-gauean ematen duen datuak Espainian bizi direnak bakarrik zenbatzen ditu, eta handiagoa da.', turnProv: 'Espainian bizi direnen behin-behineko parte-hartzea, Barne Ministerioaren arabera. Hauteskunde-gaueko zenbaketak ez du atzerriko botoa (CERA) barne hartzen.',
    nota2026: 'Emaitza zenbaketarena da{prov}. Hautagaitzak inkesten tauletan bezala multzokatuta daude: hemen PPk Nafarroako UPN-PP koalizioa barne hartzen du (2 eserleku eta 0,4 puntu).', provW: ' (hauteskunde-gauekoa, behin-behinekoa, atzerriko botorik gabe)', recuento: 'Hautagaitzakako zenbaketa Gobernuaren orrian dago.',
    fuente: 'Iturria: {s}.', fuenteWiki: 'Wikipedia ingelesez (hauteskunde orokorretako inkesta-taulak), inkesta bakoitza jatorrizko argitalpenarekin lotzen duena',
    escano: 'eserleku', escanos: 'eserleku', igual: 'Inkesten batezbestekoaren berdina', mas: '{d} {pt} gehiago inkestetan baino', menos: '{d} {pt} gutxiago inkestetan baino', punto: 'puntu', urnas: 'Hautetontziak', media: 'Batezbestekoa',
    evoH: 'Nola mugitu ziren inkestak', evoNota: 'Hautagaitza bakoitzaren inkesten asteko batezbestekoa, hauteskunde hauen artean: {a} eta {b}. Lerro grisa azken emaitza da. Grafiko bakoitzak bere eskala du, eta hautagaitza berriak gutxienez hiru enpresak datua ematen dietenean hasten dira.',
    enUrnas: 'hautetontzietan', ultimaMedia: 'azken batezbestekoan', desde: 'datuak data honetatik: {fecha}', ariaTrend: 'Inkesten batezbestekoa, {p}: {a} eta {b} bitartean, {v0} izatetik {v1} izatera. Hauteskundeetako emaitza: {r}.', fuenteEvo: 'Iturria: {s}. {m}',
    accH: 'Zein enpresa hurbildu zen gehien', accNota: 'Enpresa bakoitzaren azken inkesta hauteskundeen aurreko 30 egunetan, emaitzarekin alderatuta. Errorea batez besteko aldea da, puntutan, haren estimazioaren eta lau alderdi bozkatuenen benetako botoaren artean. Gutxiago, hurbilago.',
    eleccionesDe: 'Hauteskundeak: {anio}', caption: 'Enpresa bakoitzaren asmatzea hauteskunde hauetan: {fecha}', thEmpresa: 'Enpresa', thBarras: 'Errorea, barretan', thError: 'Errorea', thError4: ' lau handietan', thEsc: 'Errorea eserlekuetan', thGanador: 'Irabazlea', thDias: 'Egun lehenago',
    sinEsc: 'Eserlekurik gabe', si: 'Bai', no: 'Ez', para: 'enkargatzailea: {x}', tras: ' (jada argitaratu ezin zenean egina)', sinClas: 'Sailkatu gabe, lehen lauen ehunekoa ez emateagatik ({p}): {l}.',
    accFuente: 'Iturria: {s}. Kalkulu propioa, taula horietatik eta emaitza ofizialetik abiatuta. Egun asko lehenago egindako inkestei zailagoa zaie hurbiltzea: zenbat egun falta ziren adierazten da. Bozkatu baino bost egun lehenagotik, legeak ez du uzten Espainian inkestarik argitaratzen.',
    lidH: 'Buruzagiak, inkesten arabera', lidNota: 'Buruzagi bakoitzaren batez besteko balorazioa, 0tik 10erako eskalan, inkesta bakoitzaren arabera, eta inkestatuek nor nahiago duten Gobernuko presidente (ehunekoa). Enpresa bakoitzaren azken inkesta erakusten da. Bakoitzak buruzagi desberdinei buruz galdetzen du: gelaxka hutsak esan nahi du ez zuela pertsona horri buruz galdetu.',
    nota010: 'Batez besteko nota, 0tik 10era', prefiere: 'Nor nahiago duten presidente', thEncuesta: 'Inkesta',
    cisKicker: 'CISen barometroa · {fecha}', cisH: 'Zer kezkatzen ditu espainiarrak', cisLead: 'Herrialdearen arazo nagusiak Ikerketa Soziologikoen Zentroaren (CIS) arabera, egoera ekonomikoa, buruzagien eta ministroen nota eta presidentearenganako konfiantza.', cisBtn: 'Ikusi CISen barometroak', cisFuente: 'Arazo bakoitza Espainiako hiru arazo nagusien artean aipatzen dutenen ehunekoa. Iturria: CIS.',
    todasH: 'Inkesta guztiak', todasNota: 'Berrienak: {n}, guztira {t}. Guztiak dituen bilatzailea gaztelaniazko orrian dago.', todasBtn: 'Bilatu inkesta guztien artean (gaztelaniaz)', entrevistas: '{n} elkarrizketa', esc: 'eserleku', hipotesis: '{n}. hipotesia', ultimos5: 'Azken bost egunetan egina, inkestak jada argitaratu ezin direnean', publicacion: 'Ikusi argitalpena',
    licencia: 'Wikipediako editoreek bildutako inkesta-datuak (CC BY-SA 4.0). Inkesta bakoitza egin zuen hedabide edo institutuaren argitalpenarekin lotzen da. Lizentzia', ambito: 'Estatu osoko inkestak, Kongresurako hauteskunde orokorrei buruzkoak. Ehunekoak enpresa bakoitzak argitaratzen duen boto-estimazioa dira; «eserleku» kalkulatzen dituen eserlekuak dira.', paginas: 'Jatorrizko orriak',
    leerEs: 'Irakurri orri hau gaztelaniaz', estas: 'Hemen zaude',
  },
};

/** Los problemas del CIS por su clave, en corto (como `cisName` en castellano). */
export const PROBLEMAS_CIS: Record<string, Cuatro> = {
  paro: ['Unemployment', 'L\'atur', 'O paro', 'Langabezia'],
  vivienda: ['Housing', 'L\'habitatge', 'A vivenda', 'Etxebizitza'],
  economia: ['Economic problems', 'Els problemes econòmics', 'Os problemas económicos', 'Arazo ekonomikoak'],
  'la-corrupcion-y-el-fraude': ['Corruption and fraud', 'La corrupció i el frau', 'A corrupción e a fraude', 'Ustelkeria eta iruzurra'],
  'los-problemas-politicos-en-general': ['Political problems in general', 'Els problemes polítics en general', 'Os problemas políticos en xeral', 'Arazo politikoak, oro har'],
  inmigracion: ['Immigration', 'La immigració', 'A inmigración', 'Immigrazioa'],
  sanidad: ['Health care', 'La sanitat', 'A sanidade', 'Osasun-sistema'],
  'los-problemas-relacionados-con-la-calidad-del-empleo': ['Job quality', 'La qualitat de l\'ocupació', 'A calidade do emprego', 'Enpleguaren kalitatea'],
  'el-mal-comportamiento-de-los-as-politicos-as': ['Politicians\' bad behaviour', 'El mal comportament dels polítics', 'O mal comportamento dos políticos', 'Politikarien jokabide txarra'],
  'el-gobierno-y-partidos-o-politicos-as-concretos-as': ['The Government and specific parties or politicians', 'El Govern i partits o polítics concrets', 'O Goberno e partidos ou políticos concretos', 'Gobernua eta alderdi edo politikari jakin batzuk'],
  desigualdades: ['Inequality, including gender inequality, class differences and poverty', 'Les desigualtats, incloses les de gènere, les diferències de classe i la pobresa', 'As desigualdades, incluída a de xénero, as diferenzas de clase e a pobreza', 'Desberdintasunak, genero-desberdintasuna, klase-aldeak eta pobrezia barne'],
  'la-educacion': ['Education', 'L\'educació', 'A educación', 'Hezkuntza'],
  'la-falta-de-acuerdos-unidad-y-capacidad-de-colaboracion-situ': ['Lack of agreement, unity and cooperation; political instability', 'La manca d\'acords, unitat i col·laboració; la inestabilitat política', 'A falta de acordos, unidade e colaboración; a inestabilidade política', 'Akordio, batasun eta lankidetza falta; ezegonkortasun politikoa'],
  'el-medio-ambiente': ['The environment', 'El medi ambient', 'O medio ambiente', 'Ingurumena'],
  'lo-que-hacen-los-partidos-politicos': ['What political parties do', 'El que fan els partits polítics', 'O que fan os partidos políticos', 'Alderdi politikoek egiten dutena'],
  'los-problemas-de-indole-social': ['Social problems', 'Els problemes de caràcter social', 'Os problemas de índole social', 'Arazo sozialak'],
  'el-cambio-climatico': ['Climate change', 'El canvi climàtic', 'O cambio climático', 'Klima-aldaketa'],
  juventud: ['Problems affecting young people', 'Els problemes dels joves', 'Os problemas da mocidade', 'Gazteen arazoak'],
  'las-pensiones': ['Pensions', 'Les pensions', 'As pensións', 'Pentsioak'],
  'la-independencia-de-cataluna': ['Catalan independence', 'La independència de Catalunya', 'A independencia de Cataluña', 'Kataluniaren independentzia'],
  'poca-conciencia-ciudadana': ['Lack of civic awareness', 'Poca consciència ciutadana', 'Pouca conciencia cidadá', 'Herritar-kontzientzia eskasa'],
  'los-extremismos': ['Extremism', 'Els extremismes', 'Os extremismos', 'Muturrekeriak'],
  'la-crisis-de-valores': ['The crisis of values', 'La crisi de valors', 'A crise de valores', 'Balioen krisia'],
  'tarifas-energeticas': ['Rising energy prices', 'La pujada de les tarifes energètiques', 'A suba das tarifas enerxéticas', 'Energia-tarifen igoera'],
  'la-inseguridad-ciudadana': ['Crime and public safety', 'La inseguretat ciutadana', 'A inseguridade cidadá', 'Herritarren segurtasunik eza'],
  'la-violencia-de-genero': ['Gender-based violence', 'La violència de gènere', 'A violencia de xénero', 'Genero-indarkeria'],
  'los-problemas-relacionados-con-el-agua-la-sequia': ['Water problems and drought', 'Els problemes de l\'aigua, la sequera', 'Os problemas da auga, a seca', 'Uraren arazoak, lehortea'],
  'el-funcionamiento-de-los-servicios-publicos': ['How public services work', 'El funcionament dels serveis públics', 'O funcionamento dos servizos públicos', 'Zerbitzu publikoen funtzionamendua'],
  'papel-de-los-medios-de-comunicacion-y-redes-desinformacion-m': ['The role of the media and social networks: disinformation, manipulation, hoaxes', 'El paper dels mitjans i les xarxes: desinformació, manipulació, rumors falsos', 'O papel dos medios e as redes: desinformación, manipulación, bulos', 'Hedabideen eta sareen papera: desinformazioa, manipulazioa, iruzur-zurrumurruak'],
  'crisis-con-marruecos-fronteras-de-ceuta-y-melilla': ['Crisis with Morocco; the Ceuta and Melilla borders', 'Crisi amb el Marroc; fronteres de Ceuta i Melilla', 'Crise con Marrocos; fronteiras de Ceuta e Melilla', 'Marokorekiko krisia; Ceutako eta Melillako mugak'],
  'la-subida-de-los-impuestos': ['Tax rises', 'La pujada dels impostos', 'A suba dos impostos', 'Zergen igoera'],
  'aumento-de-la-crispacion-social-revueltas-sociales': ['Growing social tension and unrest', 'L\'augment de la crispació social, revoltes socials', 'O aumento da crispación social, revoltas sociais', 'Tentsio sozialaren gorakada, matxinada sozialak'],
  'el-funcionamiento-de-la-democracia': ['How democracy works', 'El funcionament de la democràcia', 'O funcionamento da democracia', 'Demokraziaren funtzionamendua'],
  'catastrofes-naturales-crisis-de-la-dana': ['Natural disasters: the DANA floods', 'Catàstrofes naturals: la crisi de la dana', 'Catástrofes naturais: a crise da dana', 'Hondamendi naturalak: DANAren krisia'],
  'la-administracion-de-justicia': ['The justice system', 'L\'Administració de justícia', 'A Administración de xustiza', 'Justizia-administrazioa'],
  'los-estatutos-de-autonomia': ['The statutes of autonomy', 'Els estatuts d\'autonomia', 'Os estatutos de autonomía', 'Autonomia-estatutuak'],
  'el-modelo-productivo-espanol-la-falta-de-inversion-en-indust': ['Spain\'s production model; lack of investment in industry and R&D', 'El model productiu espanyol; la manca d\'inversió en indústria i R+D', 'O modelo produtivo español; a falta de investimento en industria e I+D', 'Espainiako ekoizpen-eredua; industrian eta I+Gn inbertsio falta'],
  'politica-exterior-y-relaciones-internacionales-papel-de-espa': ['Foreign policy and Spain\'s role in the world', 'La política exterior i el paper d\'Espanya al món', 'A política exterior e o papel de España no mundo', 'Kanpo-politika eta Espainiaren papera munduan'],
  'los-nacionalismos': ['Nationalisms', 'Els nacionalismes', 'Os nacionalismos', 'Nazionalismoak'],
  'las-infraestructuras': ['Infrastructure', 'Les infraestructures', 'As infraestruturas', 'Azpiegiturak'],
  'la-ocupacion-de-viviendas': ['Squatting', 'L\'ocupació d\'habitatges', 'A ocupación de vivendas', 'Etxebizitzen okupazioa'],
  'los-problemas-de-la-agricultura-ganaderia-y-pesca': ['Problems in farming, livestock and fishing', 'Els problemes de l\'agricultura, la ramaderia i la pesca', 'Os problemas da agricultura, a gandaría e a pesca', 'Nekazaritzaren, abeltzaintzaren eta arrantzaren arazoak'],
  'las-guerras-en-general': ['Wars in general', 'Les guerres en general', 'As guerras en xeral', 'Gerrak, oro har'],
  'las-incertidumbres-ante-el-futuro-la-inseguridad-y-el-miedo-': ['Uncertainty and fear about the future', 'La incertesa i la por davant del futur', 'A incerteza e o medo ante o futuro', 'Etorkizunaren aurreko ziurgabetasuna eta beldurra'],
  'los-incendios': ['Wildfires', 'Els incendis', 'Os incendios', 'Suteak'],
  'el-racismo': ['Racism', 'El racisme', 'O racismo', 'Arrazakeria'],
  'la-falta-de-confianza-en-los-las-politicos-as-y-las-instituc': ['Lack of trust in politicians and institutions', 'La manca de confiança en els polítics i les institucions', 'A falta de confianza nos políticos e nas institucións', 'Politikariekiko eta erakundeekiko konfiantza falta'],
  'los-problemas-relacionados-con-la-mujer': ['Problems affecting women', 'Els problemes de les dones', 'Os problemas das mulleres', 'Emakumeen arazoak'],
  'los-problemas-relacionados-con-los-as-autonomos-as': ['Problems of the self-employed', 'Els problemes dels autònoms', 'Os problemas dos autónomos', 'Autonomoen arazoak'],
  'problemas-psicologicos': ['Psychological problems', 'Els problemes psicològics', 'Os problemas psicolóxicos', 'Arazo psikologikoak'],
  'la-falta-de-servicios-publicos-los-recortes': ['Lack of public services; cuts', 'La manca de serveis públics; les retallades', 'A falta de servizos públicos; os recortes', 'Zerbitzu publikoen falta; murrizketak'],
  'la-monarquia': ['The monarchy', 'La monarquia', 'A monarquía', 'Monarkia'],
  'los-problemas-derivados-del-turismo-masificacion': ['Problems caused by tourism; overcrowding', 'Els problemes del turisme; la massificació', 'Os problemas do turismo; a masificación', 'Turismoak eragindako arazoak; masifikazioa'],
  'las-drogas': ['Drugs', 'Les drogues', 'As drogas', 'Drogak'],
  'la-espana-vaciada-la-despoblacion': ['Rural depopulation', 'L\'Espanya buidada, la despoblació', 'A España baleirada, o despoboamento', 'Espainia hustua, despopulazioa'],
  'las-preocupaciones-y-situaciones-personales': ['Personal worries and situations', 'Les preocupacions i situacions personals', 'As preocupacións e situacións persoais', 'Kezka eta egoera pertsonalak'],
  'preocupacion-sobre-la-salud-propia-de-familiares-y-o-allegad': ['Worry about one\'s own health or that of family and friends', 'La preocupació per la salut pròpia o de familiars i amics', 'A preocupación pola saúde propia ou de familiares e amigos', 'Norberaren, senideen edo lagunen osasunaren kezka'],
};
/** El problema en la lengua pedida, o null si falta (entonces se enseña en castellano con lang="es"). */
export const problemaCis = (l: Idioma, key: string): string | null => PROBLEMAS_CIS[key]?.[K[l]] ?? null;

export type TextoCis = {
  title: string; description: string; sinDatos: string; portada: string; encuestas: string; cis: string;
  kicker: string; h1Pre: string; h1Post: string; lead: string;
  pProblemas: string; pPersonal: string; pEconomia: string; pLideres: string; pMinistros: string; pConfianza: string; primero: string;
  probH: string; probNota: string; fuenteEst: string;
  evoH: string; evoNota: string; ahora: string; maximo: string; ariaProb: string; fuenteEvo: string;
  dosK: string; dosH: string; dosNota: string; leyEs: string; leyMi: string; mismo: string; masPais: string; masPropio: string; espana: string; ami: string; fuenteBar: string;
  ecoH: string; ecoNota: string; ecoEs: string; ecoMia: string; buena: string; mala: string; leyBuena: string; leyMala: string; ariaEco: string; niveles: [string, string, string, string, string]; ecoFuente: string;
  lidH: string; lidLead: string; lidFuente: string; conoce: string; y: string;
  lidEvoH: string; lidEvoNota: string; enFecha: string; ariaLid: string; lidEvoFuente: string;
  minH: string; minNota: string; minCaption: string; thMin: string; thBarras: string; thNota: string; thConoce: string; minFuente: string; verGobierno: string;
  confH: string; confNota: string; presidente: string; oposicion: string; niveles2: [string, string, string, string]; muchaBastante: string; ariaConf: string; siguenCargo: string; despues: string; confFuente: string;
  estudiosH: string; estudiosNota: string; catalogo: string; verLista: string; estudio: string; entrevistas: string; verEncuestas: string; atribucion: string;
  leerEs: string; estas: string; enCastellano: string;
};

export const CIS_UI: Record<Idioma, TextoCis> = {
  en: {
    title: 'What worries Spaniards: the CIS barometers', description: 'The CIS barometers since {desde}: the main problems, the economic situation, the ratings of leaders and ministers and confidence in the prime minister and the leader of the opposition.', sinDatos: 'This page has no data yet.',
    portada: 'Home', encuestas: 'Polls', cis: 'CIS barometers',
    kicker: 'CIS barometer · {mes} · {n} interviews', h1Pre: '{p} is a problem for', h1Post: '',
    lead: 'What people answer when the Centre for Sociological Research (CIS) asks them what Spain\'s three main problems are, and how that has changed since {desde}.',
    pProblemas: 'What worries people', pPersonal: 'The country and each person', pEconomia: 'The economy', pLideres: 'Leaders', pMinistros: 'Ministers', pConfianza: 'Confidence', primero: 'The first problem for {pct}',
    probH: 'Spain\'s main problems', probNota: 'Open answer: each person names up to three. The bar is the percentage that cites each problem among the three; next to it, those who name it first.', fuenteEst: 'Source: CIS, {t} (study {n}).',
    evoH: 'How the worries have changed', evoNota: 'The six problems cited most in the latest study. Each chart shows the barometers with a figure for that problem since {desde}.', ahora: 'now', maximo: 'highest of the {n} studies with data: {pct} in {mes}', ariaProb: 'Percentage citing «{p}» as a problem between {a} and {b}: from {v0} to {v1}.', fuenteEvo: 'Source: CIS, monthly barometers. The previews the CIS published with unclassified answers are not included.',
    dosK: 'Two different questions', dosH: 'What worries people about the country and what affects each of them', dosNota: 'The CIS first asks about Spain\'s problems and then about the ones that affect the respondent personally the most. They do not always match.', leyEs: 'Problem for Spain', leyMi: 'Affects me', mismo: 'The same in both questions', masPais: '{d} points more as a problem for the country', masPropio: '{d} points more as a personal problem', espana: 'Spain', ami: 'Me', fuenteBar: 'Source: CIS, {t}.',
    ecoH: 'How people see the economy', ecoNota: 'In {mes}, {a} say Spain\'s economy is good or very good, and {b} say the same about their own.', ecoEs: 'Spain\'s economy', ecoMia: 'Their personal economy', buena: 'good or very good', mala: '{pct} bad or very bad', leyBuena: 'Good or very good', leyMala: 'Bad or very bad', ariaEco: '{t}: percentage who see it as good or very good and percentage who see it as bad or very bad, from {a} to {b}.', niveles: ['Very good', 'Good', 'Fair', 'Bad', 'Very bad'], ecoFuente: 'Source: CIS, {t} and earlier. The rest up to 100 do not know or do not answer.',
    lidH: 'The leaders\' ratings', lidLead: 'Average rating from 1 to 10 given by those who say they know them. The CIS does not ask about them every month.', lidFuente: 'Source: CIS, {t}. The bar goes up to 10.', conoce: 'only {pct} know {p}', y: ' and ',
    lidEvoH: 'How each leader\'s rating has changed', lidEvoNota: 'Only the leaders the CIS has asked about at least twelve times. Each chart has its own scale.', enFecha: 'in {mes}', ariaLid: 'Average rating of {p} in the CIS barometers between {a} and {b}: from {v0} to {v1}.', lidEvoFuente: 'Source: CIS, barometers with leader ratings.',
    minH: 'The ministers\' ratings', minNota: 'Average rating from 1 to 10 among those who know each minister, and how many people say they know them. The CIS asks every three months, and the Government may have changed since then.', minCaption: 'Average rating and how well known each minister is', thMin: 'Minister', thBarras: 'Rating, as bars', thNota: 'Rating', thConoce: 'Know them', minFuente: 'Source: CIS, {t}.', verGobierno: 'See the Government',
    confH: 'How much confidence they inspire', confNota: 'The confidence people say they have in the prime minister and in the leader of the opposition, in {mes}.', presidente: 'prime minister', oposicion: 'leader of the opposition', niveles2: ['A lot', 'Quite a lot', 'Little', 'None'], muchaBastante: 'A lot or quite a lot of confidence', ariaConf: 'Percentage with a lot or quite a lot of confidence in the prime minister and in the leader of the opposition, from {a} to {b}.', siguenCargo: 'The lines follow the post, not the person. Prime minister: {p}. Leader of the opposition: {o}.', despues: ', then ', confFuente: 'Source: CIS, {t} and earlier.',
    estudiosH: 'The {n} studies included on this page', estudiosNota: 'To look up other months or questionnaires, visit the', catalogo: 'official CIS catalogue', verLista: 'See the list of studies, from {a} to {b}', estudio: 'study {n}', entrevistas: '{n} interviews', verEncuestas: 'See the election polls',
    atribucion: 'Data from the barometers of the Centre for Sociological Research (CIS), collected and summarised by ¿Cómo va España?.',
    leerEs: 'Read this page in Spanish', estas: 'You are in', enCastellano: '(in Spanish)',
  },
  ca: {
    title: 'Què preocupa els espanyols: els baròmetres del CIS', description: 'Els baròmetres del CIS des de {desde}: els principals problemes, la situació econòmica, la nota de líders i ministres i la confiança en el president i en el líder de l\'oposició.', sinDatos: 'Aquesta pàgina encara no té dades.',
    portada: 'Inici', encuestas: 'Enquestes', cis: 'Baròmetres del CIS',
    kicker: 'Baròmetre del CIS · {mes} · {n} entrevistes', h1Pre: '{p}: un problema per al', h1Post: '',
    lead: 'El que respon la gent quan el Centre d\'Investigacions Sociològiques (CIS) li pregunta quins són els tres principals problemes d\'Espanya, i com ha canviat des de {desde}.',
    pProblemas: 'Què preocupa', pPersonal: 'El país i cadascú', pEconomia: 'L\'economia', pLideres: 'Líders', pMinistros: 'Ministres', pConfianza: 'Confiança', primero: 'El primer per al {pct}',
    probH: 'Els principals problemes d\'Espanya', probNota: 'Resposta lliure: cada persona en diu fins a tres. La barra és el percentatge que cita cada problema entre els tres; al costat, els qui el diuen en primer lloc.', fuenteEst: 'Font: CIS, {t} (estudi {n}).',
    evoH: 'Com han canviat les preocupacions', evoNota: 'Els sis problemes més citats en l\'últim estudi. Cada gràfic mostra els baròmetres amb dada per a aquell problema des de {desde}.', ahora: 'ara', maximo: 'màxim dels {n} estudis amb dada: {pct} el {mes}', ariaProb: 'Percentatge que cita «{p}» com a problema entre {a} i {b}: de {v0} a {v1}.', fuenteEvo: 'Font: CIS, baròmetres mensuals. No s\'inclouen els avanços que el CIS va publicar amb respostes sense classificar.',
    dosK: 'Dues preguntes diferents', dosH: 'El que preocupa del país i el que afecta cadascú', dosNota: 'El CIS pregunta primer pels problemes d\'Espanya i després pels que més afecten personalment qui respon. No sempre coincideixen.', leyEs: 'Problema d\'Espanya', leyMi: 'M\'afecta a mi', mismo: 'El mateix en les dues preguntes', masPais: '{d} punts més com a problema del país', masPropio: '{d} punts més com a problema propi', espana: 'Espanya', ami: 'A mi', fuenteBar: 'Font: CIS, {t}.',
    ecoH: 'Com es veu l\'economia', ecoNota: 'El {mes}, el {a} diu que l\'economia d\'Espanya va bé o molt bé, i el {b} diu el mateix de la seva.', ecoEs: 'L\'economia d\'Espanya', ecoMia: 'La seva economia personal', buena: 'bona o molt bona', mala: '{pct} dolenta o molt dolenta', leyBuena: 'Bona o molt bona', leyMala: 'Dolenta o molt dolenta', ariaEco: '{t}: percentatge que la veu bona o molt bona i percentatge que la veu dolenta o molt dolenta, de {a} a {b}.', niveles: ['Molt bona', 'Bona', 'Regular', 'Dolenta', 'Molt dolenta'], ecoFuente: 'Font: CIS, {t} i anteriors. La resta fins a 100 no sap o no contesta.',
    lidH: 'La nota dels líders', lidLead: 'Nota mitjana d\'1 a 10 que els posa qui diu que els coneix. El CIS no pregunta per ells cada mes.', lidFuente: 'Font: CIS, {t}. La barra arriba fins a 10.', conoce: '{p} només el coneix el {pct}', y: ' i ',
    lidEvoH: 'Com ha canviat la nota de cada líder', lidEvoNota: 'Només els líders pels quals el CIS ha preguntat almenys dotze vegades. Cada gràfic té la seva escala.', enFecha: '{mes}', ariaLid: 'Nota mitjana de {p} als baròmetres del CIS entre {a} i {b}: de {v0} a {v1}.', lidEvoFuente: 'Font: CIS, baròmetres amb valoració de líders.',
    minH: 'La nota dels ministres', minNota: 'Nota mitjana d\'1 a 10 entre els qui coneixen cada ministre, i quanta gent diu que el coneix. El CIS ho pregunta cada tres mesos, i el Govern pot haver canviat des d\'aleshores.', minCaption: 'Nota mitjana i grau de coneixement de cada ministre', thMin: 'Ministre', thBarras: 'Nota, en barres', thNota: 'Nota', thConoce: 'El coneix', minFuente: 'Font: CIS, {t}.', verGobierno: 'Veure el Govern',
    confH: 'Quanta confiança inspiren', confNota: 'La confiança que diuen tenir en el president del Govern i en el líder de l\'oposició, el {mes}.', presidente: 'president del Govern', oposicion: 'líder de l\'oposició', niveles2: ['Molta', 'Bastant', 'Poca', 'Gens'], muchaBastante: 'Molta o bastant confiança', ariaConf: 'Percentatge amb molta o bastant confiança en el president del Govern i en el líder de l\'oposició, de {a} a {b}.', siguenCargo: 'Les línies segueixen el càrrec, no la persona. President: {p}. Líder de l\'oposició: {o}.', despues: ', després ', confFuente: 'Font: CIS, {t} i anteriors.',
    estudiosH: 'Els {n} estudis incorporats a aquesta pàgina', estudiosNota: 'Per consultar altres mesos o qüestionaris, visita el', catalogo: 'catàleg oficial del CIS', verLista: 'Veure la llista d\'estudis, del {a} al {b}', estudio: 'estudi {n}', entrevistas: '{n} entrevistes', verEncuestas: 'Veure les enquestes electorals',
    atribucion: 'Dades dels baròmetres del Centre d\'Investigacions Sociològiques (CIS), recollides i resumides per ¿Cómo va España?.',
    leerEs: 'Llegir aquesta pàgina en castellà', estas: 'Ets a', enCastellano: '(en castellà)',
  },
  gl: {
    title: 'Que lles preocupa aos españois: os barómetros do CIS', description: 'Os barómetros do CIS desde {desde}: os principais problemas, a situación económica, a nota de líderes e ministros e a confianza no presidente e no líder da oposición.', sinDatos: 'Esta páxina aínda non ten datos.',
    portada: 'Inicio', encuestas: 'Enquisas', cis: 'Barómetros do CIS',
    kicker: 'Barómetro do CIS · {mes} · {n} entrevistas', h1Pre: '{p}: un problema para o', h1Post: '',
    lead: 'O que responde a xente cando o Centro de Investigacións Sociolóxicas (CIS) lle pregunta cales son os tres principais problemas de España, e como cambiou desde {desde}.',
    pProblemas: 'Que preocupa', pPersonal: 'O país e cada un', pEconomia: 'A economía', pLideres: 'Líderes', pMinistros: 'Ministros', pConfianza: 'Confianza', primero: 'O primeiro para o {pct}',
    probH: 'Os principais problemas de España', probNota: 'Resposta libre: cada persoa di ata tres. A barra é a porcentaxe que cita cada problema entre os tres; ao lado, quen o di en primeiro lugar.', fuenteEst: 'Fonte: CIS, {t} (estudo {n}).',
    evoH: 'Como cambiaron as preocupacións', evoNota: 'Os seis problemas máis citados no último estudo. Cada gráfico mostra os barómetros con dato para ese problema desde {desde}.', ahora: 'agora', maximo: 'máximo dos {n} estudos con dato: {pct} en {mes}', ariaProb: 'Porcentaxe que cita «{p}» como problema entre {a} e {b}: de {v0} a {v1}.', fuenteEvo: 'Fonte: CIS, barómetros mensuais. Non se inclúen os avances que o CIS publicou con respostas sen clasificar.',
    dosK: 'Dúas preguntas distintas', dosH: 'O que preocupa do país e o que lle afecta a cada un', dosNota: 'O CIS pregunta primeiro polos problemas de España e despois polos que máis lle afectan persoalmente a quen responde. Non sempre coinciden.', leyEs: 'Problema de España', leyMi: 'Aféctame a min', mismo: 'O mesmo nas dúas preguntas', masPais: '{d} puntos máis como problema do país', masPropio: '{d} puntos máis como problema propio', espana: 'España', ami: 'A min', fuenteBar: 'Fonte: CIS, {t}.',
    ecoH: 'Como se ve a economía', ecoNota: 'En {mes}, o {a} di que a economía de España vai ben ou moi ben, e o {b} di o mesmo da súa.', ecoEs: 'A economía de España', ecoMia: 'A súa economía persoal', buena: 'boa ou moi boa', mala: '{pct} mala ou moi mala', leyBuena: 'Boa ou moi boa', leyMala: 'Mala ou moi mala', ariaEco: '{t}: porcentaxe que a ve boa ou moi boa e porcentaxe que a ve mala ou moi mala, de {a} a {b}.', niveles: ['Moi boa', 'Boa', 'Regular', 'Mala', 'Moi mala'], ecoFuente: 'Fonte: CIS, {t} e anteriores. O resto ata 100 non sabe ou non contesta.',
    lidH: 'A nota dos líderes', lidLead: 'Nota media de 1 a 10 que lles pon quen di coñecelos. O CIS non pregunta por eles todos os meses.', lidFuente: 'Fonte: CIS, {t}. A barra chega ata 10.', conoce: 'a {p} só o coñece o {pct}', y: ' e ',
    lidEvoH: 'Como cambiou a nota de cada líder', lidEvoNota: 'Só os líderes polos que o CIS preguntou polo menos doce veces. Cada gráfico ten a súa escala.', enFecha: 'en {mes}', ariaLid: 'Nota media de {p} nos barómetros do CIS entre {a} e {b}: de {v0} a {v1}.', lidEvoFuente: 'Fonte: CIS, barómetros con valoración de líderes.',
    minH: 'A nota dos ministros', minNota: 'Nota media de 1 a 10 entre quen coñece cada ministro, e canta xente di coñecelo. O CIS pregúntao cada tres meses, e o Goberno pode ter cambiado desde entón.', minCaption: 'Nota media e grao de coñecemento de cada ministro', thMin: 'Ministro', thBarras: 'Nota, en barras', thNota: 'Nota', thConoce: 'Coñéceo', minFuente: 'Fonte: CIS, {t}.', verGobierno: 'Ver o Goberno',
    confH: 'Canta confianza inspiran', confNota: 'A confianza que din ter no presidente do Goberno e no líder da oposición, en {mes}.', presidente: 'presidente do Goberno', oposicion: 'líder da oposición', niveles2: ['Moita', 'Bastante', 'Pouca', 'Ningunha'], muchaBastante: 'Moita ou bastante confianza', ariaConf: 'Porcentaxe con moita ou bastante confianza no presidente do Goberno e no líder da oposición, de {a} a {b}.', siguenCargo: 'As liñas seguen o cargo, non a persoa. Presidente: {p}. Líder da oposición: {o}.', despues: ', despois ', confFuente: 'Fonte: CIS, {t} e anteriores.',
    estudiosH: 'Os {n} estudos incorporados a esta páxina', estudiosNota: 'Para consultar outros meses ou cuestionarios, visita o', catalogo: 'catálogo oficial do CIS', verLista: 'Ver a lista de estudos, do {a} ao {b}', estudio: 'estudo {n}', entrevistas: '{n} entrevistas', verEncuestas: 'Ver as enquisas electorais',
    atribucion: 'Datos dos barómetros do Centro de Investigacións Sociolóxicas (CIS), recollidos e resumidos por ¿Cómo va España?.',
    leerEs: 'Ler esta páxina en castelán', estas: 'Estás en', enCastellano: '(en castelán)',
  },
  eu: {
    title: 'Zer kezkatzen ditu espainiarrak: CISen barometroak', description: 'CISen barometroak, data honetatik: {desde}. Arazo nagusiak, egoera ekonomikoa, buruzagien eta ministroen nota eta presidentearenganako eta oposizioko buruzagiarenganako konfiantza.', sinDatos: 'Orri honek ez du daturik oraindik.',
    portada: 'Hasiera', encuestas: 'Inkestak', cis: 'CISen barometroak',
    kicker: 'CISen barometroa · {mes} · {n} elkarrizketa', h1Pre: '{p}: arazoa da', h1Post: ' herritarrentzat',
    lead: 'Zer erantzuten duen jendeak Ikerketa Soziologikoen Zentroak (CIS) Espainiako hiru arazo nagusiak zein diren galdetzen dionean, eta nola aldatu den hasieratik ({desde}).',
    pProblemas: 'Zer kezkatzen du', pPersonal: 'Herrialdea eta bakoitza', pEconomia: 'Ekonomia', pLideres: 'Buruzagiak', pMinistros: 'Ministroak', pConfianza: 'Konfiantza', primero: 'Lehena: {pct}',
    probH: 'Espainiako arazo nagusiak', probNota: 'Erantzun librea: pertsona bakoitzak hiru arte esaten ditu. Barra arazo bakoitza hiruren artean aipatzen dutenen ehunekoa da; ondoan, lehen tokian esaten dutenak.', fuenteEst: 'Iturria: CIS, {t} ({n}. azterketa).',
    evoH: 'Nola aldatu diren kezkak', evoNota: 'Azken azterketan gehien aipatutako sei arazoak. Grafiko bakoitzak arazo horretarako datua duten barometroak erakusten ditu, data honetatik: {desde}.', ahora: 'orain', maximo: 'datua duten {n} azterketetako handiena: {pct} ({mes})', ariaProb: '«{p}» arazotzat aipatzen dutenen ehunekoa, {a} eta {b} bitartean: {v0} izatetik {v1} izatera.', fuenteEvo: 'Iturria: CIS, hileko barometroak. Ez dira sartzen CISek sailkatu gabeko erantzunekin argitaratutako aurrerapenak.',
    dosK: 'Bi galdera desberdin', dosH: 'Herrialdeaz kezkatzen duena eta bakoitzari eragiten diona', dosNota: 'CISek lehenik Espainiako arazoez galdetzen du, eta gero erantzuleari pertsonalki gehien eragiten dioten arazoez. Ez datoz beti bat.', leyEs: 'Espainiako arazoa', leyMi: 'Niri eragiten dit', mismo: 'Berdin bi galderetan', masPais: '{d} puntu gehiago herrialdeko arazo gisa', masPropio: '{d} puntu gehiago arazo propio gisa', espana: 'Espainia', ami: 'Niri', fuenteBar: 'Iturria: CIS, {t}.',
    ecoH: 'Nola ikusten den ekonomia', ecoNota: 'Data honetan ({mes}), Espainiako ekonomia ondo edo oso ondo doala dio {a} batek, eta berea ere bai {b} batek.', ecoEs: 'Espainiako ekonomia', ecoMia: 'Bere ekonomia pertsonala', buena: 'ona edo oso ona', mala: '{pct} txarra edo oso txarra', leyBuena: 'Ona edo oso ona', leyMala: 'Txarra edo oso txarra', ariaEco: '{t}: ona edo oso ona eta txarra edo oso txarra ikusten dutenen ehunekoa, {a} eta {b} bitartean.', niveles: ['Oso ona', 'Ona', 'Erdipurdikoa', 'Txarra', 'Oso txarra'], ecoFuente: 'Iturria: CIS, {t} eta aurrekoak. 100era arteko gainerakoek ez dakite edo ez dute erantzuten.',
    lidH: 'Buruzagien nota', lidLead: 'Ezagutzen dituztela dioenek jartzen dieten batez besteko nota, 1etik 10era. CISek ez du hilero haiei buruz galdetzen.', lidFuente: 'Iturria: CIS, {t}. Barra 10era arte iristen da.', conoce: '{p}: {pct} batek bakarrik ezagutzen du', y: '; ',
    lidEvoH: 'Nola aldatu den buruzagi bakoitzaren nota', lidEvoNota: 'CISek gutxienez hamabi aldiz galdetu dien buruzagiak bakarrik. Grafiko bakoitzak bere eskala du.', enFecha: '{mes}', ariaLid: 'Batez besteko nota, {p}, CISen barometroetan, {a} eta {b} bitartean: {v0} izatetik {v1} izatera.', lidEvoFuente: 'Iturria: CIS, buruzagien balorazioa duten barometroak.',
    minH: 'Ministroen nota', minNota: 'Batez besteko nota, 1etik 10era, ministro bakoitza ezagutzen dutenen artean, eta zenbat jendek dioen ezagutzen duela. CISek hiru hilean behin galdetzen du, eta Gobernua aldatu egin daiteke ordutik.', minCaption: 'Ministro bakoitzaren batez besteko nota eta ezagutza-maila', thMin: 'Ministroa', thBarras: 'Nota, barretan', thNota: 'Nota', thConoce: 'Ezagutzen dute', minFuente: 'Iturria: CIS, {t}.', verGobierno: 'Ikusi Gobernua',
    confH: 'Zenbateko konfiantza ematen duten', confNota: 'Gobernuko presidentearengan eta oposizioko buruzagiarengan dutela dioten konfiantza ({mes}).', presidente: 'Gobernuko presidentea', oposicion: 'oposizioko buruzagia', niveles2: ['Asko', 'Nahiko', 'Gutxi', 'Batere ez'], muchaBastante: 'Konfiantza asko edo nahiko', ariaConf: 'Gobernuko presidentearengan eta oposizioko buruzagiarengan konfiantza asko edo nahiko dutenen ehunekoa, {a} eta {b} bitartean.', siguenCargo: 'Lerroek kargua jarraitzen dute, ez pertsona. Presidentea: {p}. Oposizioko buruzagia: {o}.', despues: ', gero ', confFuente: 'Iturria: CIS, {t} eta aurrekoak.',
    estudiosH: 'Orri honetan sartutako azterketak: {n}', estudiosNota: 'Beste hilabete edo galdetegi batzuk kontsultatzeko, bisitatu', catalogo: 'CISen katalogo ofiziala', verLista: 'Ikusi azterketen zerrenda ({a} – {b})', estudio: '{n}. azterketa', entrevistas: '{n} elkarrizketa', verEncuestas: 'Ikusi hauteskunde-inkestak',
    atribucion: 'Ikerketa Soziologikoen Zentroaren (CIS) barometroetako datuak, ¿Cómo va España? webguneak bildu eta laburtuak.',
    leerEs: 'Irakurri orri hau gaztelaniaz', estas: 'Hemen zaude', enCastellano: '(gaztelaniaz)',
  },
};
