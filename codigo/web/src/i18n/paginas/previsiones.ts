// /previsiones/ (lo que prevén el FMI, la Comisión Europea, la OCDE y el Banco de España) y /previsiones/aciertos/ en
// castellano, inglés, catalán, gallego y euskera. Las dos páginas son un componente cada una para las cinco lenguas
// (src/components/previsiones/) y estos son sus textos. Los que vienen del fichero de datos (nombres de las variables,
// de los organismos, notas y fuentes) se traducen por su texto en castellano (TEXTOS_PV) y los nombres de las ediciones,
// por su forma (edicionL): scripts/traducciones.test.mjs falla si llega uno nuevo sin traducir. Traducción hecha a mano.
// Sin imports de node.
import type { Idioma } from '../unidades';
import { MONTHS, CA_MES, GL_MES, EU_MES, urteaEu, deCa } from '../../lib/periodos-lengua';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_PREVISIONES: Cuatro = ['forecasts', 'previsions', 'previsions', 'aurreikuspenak'];
export const RUTA_ACIERTOS: Cuatro = ['track-record', 'encerts', 'acertos', 'asmatu-zuten'];
export const previsionesHref = (l: Idioma | 'es') => (l === 'es' ? '/previsiones/' : `/${l}/${RUTA_PREVISIONES[K[l]]}/`);
export const aciertosHref = (l: Idioma | 'es') => (l === 'es' ? '/previsiones/aciertos/' : `/${l}/${RUTA_PREVISIONES[K[l]]}/${RUTA_ACIERTOS[K[l]]}/`);

/** Los textos del fichero de datos (data/previsiones/previsiones.json), por su texto en castellano. */
export const TEXTOS_PV: Record<string, Cuatro> = {
  // Variables
  'Crecimiento del PIB': ['GDP growth', 'Creixement del PIB', 'Crecemento do PIB', 'BPGaren hazkundea'],
  'Inflación': ['Inflation', 'Inflació', 'Inflación', 'Inflazioa'],
  'Tasa de paro': ['Unemployment rate', 'Taxa d\'atur', 'Taxa de paro', 'Langabezia-tasa'],
  'Saldo de las cuentas públicas': ['Public finances balance', 'Saldo dels comptes públics', 'Saldo das contas públicas', 'Kontu publikoen saldoa'],
  'Deuda pública': ['Public debt', 'Deute públic', 'Débeda pública', 'Zor publikoa'],
  '%': ['%', '%', '%', '%'],
  '% de la población activa': ['% of the labour force', '% de la població activa', '% da poboación activa', 'biztanleria aktiboaren gainean'],
  '% del PIB': ['% of GDP', '% del PIB', '% do PIB', 'BPGaren gainean'],
  'Variación del PIB en volumen en el conjunto del año.': ['Change in GDP in volume terms over the whole year.', 'Variació del PIB en volum en el conjunt de l\'any.', 'Variación do PIB en volume no conxunto do ano.', 'BPGaren bolumen-aldakuntza urte osoan.'],
  'Variación de la media anual de los precios de consumo armonizados (IPCA), la que prevén los organismos. Puede diferir unas décimas del IPC.': ['Change in the annual average of harmonised consumer prices (HICP), the measure the organisations forecast. It may differ from the CPI by a few tenths.', 'Variació de la mitjana anual dels preus de consum harmonitzats (IPCH), la que preveuen els organismes. Pot diferir unes dècimes de l\'IPC.', 'Variación da media anual dos prezos de consumo harmonizados (IPCH), a que prevén os organismos. Pode diferir unhas décimas do IPC.', 'Kontsumo-prezio harmonizatuen urteko batez bestekoaren aldakuntza (KPIH), erakundeek aurreikusten dutena. KPItik hamarren batzuk alde egin dezake.'],
  'Media de los cuatro trimestres del año.': ['Average of the four quarters of the year.', 'Mitjana dels quatre trimestres de l\'any.', 'Media dos catro trimestres do ano.', 'Urteko lau hiruhilekoen batez bestekoa.'],
  'Ingresos menos gastos del conjunto de las administraciones: en negativo es déficit.': ['Revenue minus spending of all levels of government: a negative figure is a deficit.', 'Ingressos menys despeses del conjunt de les administracions: en negatiu és dèficit.', 'Ingresos menos gastos do conxunto das administracións: en negativo é déficit.', 'Administrazio guztien diru-sarrerak ken gastuak: negatiboa bada, defizita da.'],
  'Deuda a final de año.': ['Debt at the end of the year.', 'Deute a final d\'any.', 'Débeda a final de ano.', 'Zorra urte amaieran.'],
  // Organismos
  'FMI': ['IMF', 'FMI', 'FMI', 'NDF'],
  'Fondo Monetario Internacional': ['International Monetary Fund', 'Fons Monetari Internacional', 'Fondo Monetario Internacional', 'Nazioarteko Diru Funtsa'],
  'Perspectivas de la economía mundial': ['World Economic Outlook', 'Perspectives de l\'economia mundial', 'Perspectivas da economía mundial', 'Munduko ekonomiaren ikuspegiak'],
  'abril y octubre': ['April and October', 'abril i octubre', 'abril e outubro', 'apirilean eta urrian'],
  'Comisión Europea': ['European Commission', 'Comissió Europea', 'Comisión Europea', 'Europako Batzordea'],
  'Previsiones económicas': ['Economic forecasts', 'Previsions econòmiques', 'Previsións económicas', 'Aurreikuspen ekonomikoak'],
  'mayo y noviembre': ['May and November', 'maig i novembre', 'maio e novembro', 'maiatzean eta azaroan'],
  'OCDE': ['OECD', 'OCDE', 'OCDE', 'ELGA'],
  'Organización para la Cooperación y el Desarrollo Económicos': ['Organisation for Economic Co-operation and Development', 'Organització per a la Cooperació i el Desenvolupament Econòmics', 'Organización para a Cooperación e o Desenvolvemento Económicos', 'Ekonomia Lankidetza eta Garapenerako Antolakundea'],
  'Perspectivas económicas (Economic Outlook)': ['Economic Outlook', 'Perspectives econòmiques (Economic Outlook)', 'Perspectivas económicas (Economic Outlook)', 'Ikuspegi ekonomikoak (Economic Outlook)'],
  'junio y diciembre': ['June and December', 'juny i desembre', 'xuño e decembro', 'ekainean eta abenduan'],
  'Banco de España': ['Banco de España', 'Banc d\'Espanya', 'Banco de España', 'Espainiako Bankua'],
  'Proyecciones macroeconómicas': ['Macroeconomic projections', 'Projeccions macroeconòmiques', 'Proxeccións macroeconómicas', 'Proiekzio makroekonomikoak'],
  'junio y diciembre (las del Eurosistema); también en marzo y septiembre, que no están aquí': ['June and December (the Eurosystem ones); also in March and September, which are not included here', 'juny i desembre (les de l\'Eurosistema); també al març i al setembre, que no són aquí', 'xuño e decembro (as do Eurosistema); tamén en marzo e setembro, que non están aquí', 'ekainean eta abenduan (Eurosistemarenak); martxoan eta irailean ere bai, baina horiek ez daude hemen'],
  'Las de junio y diciembre, que el Banco de España elabora para el ejercicio conjunto del Eurosistema y que el BCE publica en su base de proyecciones (MPD). Las de marzo y septiembre no tienen descarga abierta.': [
    'The June and December ones, which the Banco de España prepares for the joint Eurosystem exercise and the ECB publishes in its projections database (MPD). The March and September ones cannot be downloaded openly.',
    'Les de juny i desembre, que el Banc d\'Espanya elabora per a l\'exercici conjunt de l\'Eurosistema i que el BCE publica a la seva base de projeccions (MPD). Les de març i setembre no tenen descàrrega oberta.',
    'As de xuño e decembro, que o Banco de España elabora para o exercicio conxunto do Eurosistema e que o BCE publica na súa base de proxeccións (MPD). As de marzo e setembro non teñen descarga aberta.',
    'Ekainekoak eta abendukoak: Espainiako Bankuak Eurosistemaren ariketa bateraturako egiten ditu, eta EBZk bere proiekzioen datu-basean (MPD) argitaratzen ditu. Martxokoek eta irailekoek ez dute deskarga irekirik.',
  ],
  // El dato real
  'INE, Contabilidad Nacional Trimestral': ['INE, Quarterly National Accounts', 'INE, Comptabilitat Nacional Trimestral', 'INE, Contabilidade Nacional Trimestral', 'INE, Hiruhileko Kontabilitate Nazionala'],
  'INE, Índice de Precios de Consumo Armonizado': ['INE, Harmonised Index of Consumer Prices', 'INE, Índex de Preus de Consum Harmonitzat', 'INE, Índice de Prezos de Consumo Harmonizado', 'INE, Kontsumo Prezioen Indize Harmonizatua'],
  'INE, Encuesta de Población Activa': ['INE, Labour Force Survey', 'INE, Enquesta de Població Activa', 'INE, Enquisa de Poboación Activa', 'INE, Biztanleria Aktiboaren Inkesta'],
  'Eurostat (notificación del Protocolo de Déficit Excesivo); el último año, IGAE': ['Eurostat (excessive deficit procedure notification); for the latest year, IGAE', 'Eurostat (notificació del Protocol de Dèficit Excessiu); l\'últim any, IGAE', 'Eurostat (notificación do Protocolo de Déficit Excesivo); o último ano, IGAE', 'Eurostat (Gehiegizko Defizitaren Prozeduraren jakinarazpena); azken urtea, IGAE'],
  'Banco de España, deuda según el Protocolo de Déficit Excesivo': ['Banco de España, debt under the excessive deficit procedure', 'Banc d\'Espanya, deute segons el Protocol de Dèficit Excessiu', 'Banco de España, débeda segundo o Protocolo de Déficit Excesivo', 'Espainiako Bankua, zorra Gehiegizko Defizitaren Prozeduraren arabera'],
  'Las previsiones no son datos: cada organismo las cambia en cada edición. Se guardan tal como salieron y, cuando se conoce el dato real, se pone al lado la diferencia en puntos (previsión menos dato real). Los organismos usan sus propias definiciones y pueden no coincidir al decimal con el INE.': [
    'Forecasts are not data: each organisation changes them in every edition. They are kept exactly as they came out and, once the actual figure is known, the difference in points (forecast minus actual figure) is shown next to them. The organisations use their own definitions, which may not match the INE to the decimal.',
    'Les previsions no són dades: cada organisme les canvia a cada edició. Es guarden tal com van sortir i, quan es coneix la dada real, s\'hi posa al costat la diferència en punts (previsió menys dada real). Els organismes fan servir les seves pròpies definicions i poden no coincidir al decimal amb l\'INE.',
    'As previsións non son datos: cada organismo cámbiaas en cada edición. Gárdanse tal como saíron e, cando se coñece o dato real, ponse ao lado a diferenza en puntos (previsión menos dato real). Os organismos usan as súas propias definicións e poden non coincidir ao decimal co INE.',
    'Aurreikuspenak ez dira datuak: erakunde bakoitzak edizio bakoitzean aldatzen ditu. Atera ziren bezala gordetzen dira eta, benetako datua ezagutzen denean, ondoan jartzen da puntuetako aldea (aurreikuspena ken benetako datua). Erakundeek beren definizioak erabiltzen dituzte, eta baliteke hamartarretan INErekin bat ez etortzea.',
  ],
};
/** Un texto del fichero de datos en la lengua; null si no está traducido (la página lo deja en castellano). */
export const textoPv = (l: Idioma, es: string): string | null => TEXTOS_PV[es]?.[K[l]] ?? null;

const ESTACION: Record<string, Cuatro> = { invierno: ['Winter', 'hivern', 'inverno', 'negu'], primavera: ['Spring', 'primavera', 'primavera', 'udaberri'], verano: ['Summer', 'estiu', 'verán', 'uda'], 'otoño': ['Autumn', 'tardor', 'outono', 'udazken'] };
const MES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
/** «ekaina» → «ekaineko», «urria» → «urriko», «uda» → «udako». */
const genEu = (base: string) => `${base}${/[aeiou]$/.test(base) ? 'ko' : 'eko'}`;
const mesL = (l: Idioma, m: number, y: string) => (l === 'en' ? `${MONTHS[m]} ${y}` : l === 'ca' ? `${CA_MES[m]} de ${y}` : l === 'gl' ? `${GL_MES[m]} de ${y}` : `${urteaEu(y)} ${EU_MES[m]}`);

/** El nombre de una edición en la lengua y su forma corta (la del «desde…»); null si no tiene una forma conocida. */
export function edicionL(l: Idioma, nombre: string): { nombre: string; corto: string } | null {
  let m = nombre.match(/^Previsiones de (invierno|primavera|verano|otoño) de (\d{4})$/);
  if (m) {
    const e = ESTACION[m[1]][K[l]], y = m[2];
    if (l === 'en') return { nombre: `${e} ${y} forecast`, corto: `${e.toLowerCase()} ${y}` };
    if (l === 'ca') { const v = e === 'hivern' || e === 'estiu'; return { nombre: `Previsions ${v ? 'd\'' : 'de '}${e} de ${y}`, corto: `${v ? 'l\'' : 'la '}${e} de ${y}` }; }
    if (l === 'gl') return { nombre: `Previsións de ${e} de ${y}`, corto: `o ${e} de ${y}` };
    return { nombre: `${urteaEu(y)} ${genEu(e)} aurreikuspenak`, corto: `${urteaEu(y)} ${e === 'uda' ? 'uda' : `${e}a`}` };
  }
  m = nombre.match(/^Proyecciones de (\p{L}+) de (\d{4})$/u);
  if (m && MES_ES.includes(m[1])) {
    const i = MES_ES.indexOf(m[1]), y = m[2];
    const c = mesL(l, i, y);
    if (l === 'en') return { nombre: `${c} projections`, corto: c };
    if (l === 'ca') return { nombre: `Projeccions ${deCa(CA_MES[i])} de ${y}`, corto: c };
    if (l === 'gl') return { nombre: `Proxeccións de ${c}`, corto: c };
    return { nombre: `${urteaEu(y)} ${genEu(EU_MES[i].replace(/a$/, ''))} proiekzioak`, corto: c };
  }
  m = nombre.match(/^Perspectivas de la economía mundial, (\p{L}+) de (\d{4})$/u);
  if (m && MES_ES.includes(m[1])) {
    const c = mesL(l, MES_ES.indexOf(m[1]), m[2]);
    return { nombre: `${TEXTOS_PV['Perspectivas de la economía mundial'][K[l]]}, ${c}`, corto: c };
  }
  m = nombre.match(/^Economic Outlook (\d+), (\p{L}+) de (\d{4})$/u);
  if (m && MES_ES.includes(m[2])) {
    const c = mesL(l, MES_ES.indexOf(m[2]), m[3]);
    return { nombre: `Economic Outlook ${m[1]}, ${c}`, corto: c };
  }
  return null;
}

export type TextosPv = {
  title: string; desc: string; economia: string; previsiones: string; kicker: string; h1: string; lead: string; pillsAria: string; tablaAria: string;
  thOrg: string; thCambio: string; sinCambios: string; cambio: string; trayH: string; trayNota: string; raya: string; sinReal: string;
  acK: string; acP: string; puntos: string; acNota: string; acTodos: string; acNota2: string; verAnio: string; datoReal: string; ficha: string;
  fuentesH: string; fuenteLi: string; web: string; notaFin: string; recogido: string; csv: string; mcp: string; svgDato: string; svgAria: string; svgReal: string;
  title2: string; desc2: string; crumb2: string; h1b: string; lead2: string; nota2: string; ahora: string; hor1T: string; hor1Q: string; hor0T: string; hor0Q: string;
  desvio: string; unAnio: string; variosAnios: string; thAnio: string; thPaso: string; edicionDe: string; aria2: string; fin2: string; csv2: string; p: string;
};

export const PREVISIONES_UI: Record<Idioma | 'es', TextosPv> = {
  es: {
    title: 'Previsiones para la economía española en {a} y {b}: FMI, Comisión, OCDE y Banco de España',
    desc: 'Lo que prevén el FMI, la Comisión Europea, la OCDE y el Banco de España para el PIB, la inflación, el paro, el déficit y la deuda de España en {a} y {b}, cómo han cambiado sus previsiones y cuánto se desviaron otros años.',
    economia: 'Economía', previsiones: 'Previsiones', kicker: 'Previsiones · no son datos', h1: '¿Qué esperan los organismos para la economía?',
    lead: 'Lo último que prevé cada organismo para España, cuándo lo publicó y cómo ha cambiado desde su edición anterior. Cuando sale una previsión nueva, aparece aquí esa misma noche.',
    pillsAria: 'Qué previsión ver', tablaAria: 'Previsiones de {vmin}', thOrg: 'Organismo · última edición', thCambio: 'Cambio para {a}',
    sinCambios: 'Sin cambios desde {c}', cambio: '{s} puntos desde {c}', trayH: 'Cómo ha ido cambiando lo previsto para {a}',
    trayNota: 'Cada punto es una edición, en el mes en que se publicó.', raya: 'La raya es el dato real.', sinReal: 'El dato real de {a} aún no se conoce.',
    acK: '¿Acertaron otros años?', acP: 'A un año vista, la previsión se desvió de media del dato real:', puntos: '{n} puntos',
    acNota: 'En {n} años, de {d} a {h}', acTodos: ', los que tienen todos', acNota2: '. Es la última previsión publicada el año anterior frente al dato que se conoce hoy.',
    verAnio: 'Ver año a año →', datoReal: 'Dato real: {f}.', ficha: 'Ficha del dato', fuentesH: 'De dónde salen',
    fuenteLi: '{informe}, {frec}. Última edición: {ult} ({n} ediciones guardadas, desde {desde}).', web: 'Web del organismo',
    notaFin: 'Nada de esto entra en las series ni en las gráficas de datos de la web, ni en el balance de mandato.',
    recogido: 'Recogido cada noche; última comprobación: {f}.', csv: 'Todas las previsiones guardadas (CSV)', mcp: 'También en el servidor MCP, herramienta',
    svgDato: 'Dato {v}', svgAria: 'Cómo ha cambiado lo previsto para {a}.', svgReal: 'Dato real: {v}',
    title2: '¿Acertaron las previsiones económicas? FMI, Comisión, OCDE y Banco de España frente al dato',
    desc2: 'Año a año, lo que previeron el FMI, la Comisión Europea, la OCDE y el Banco de España para el PIB, la inflación, el paro, el déficit y la deuda de España, junto a lo que pasó.',
    crumb2: '¿Acertaron?', h1b: '¿Acertaron las previsiones?',
    lead2: 'Lo que previó cada organismo para España, junto a lo que pasó después. Debajo de cada previsión, la diferencia en puntos con el dato real que se conoce hoy.',
    nota2: 'El dato real es el que publica hoy la fuente original, que puede haberlo revisado desde la primera vez que lo dio. Los organismos no siempre miden igual que el INE (el FMI y la OCDE usan sus propias definiciones de deuda, por ejemplo), y por eso una parte de la diferencia puede venir de la definición.',
    ahora: 'Lo que prevén ahora →', hor1T: 'Un año antes', hor1Q: 'La última previsión que publicó cada organismo el año anterior (en otoño o diciembre).',
    hor0T: 'El mismo año', hor0Q: 'La primera previsión de cada organismo en ese año, incluidas las ediciones de invierno de la Comisión Europea.',
    desvio: 'desvío medio, {x}', unAnio: '1 año ({d})', variosAnios: '{n} años ({d}-{h})', thAnio: 'Año', thPaso: 'Lo que pasó', edicionDe: 'Edición de {m}',
    aria2: '{v}: previsión {tmin} y dato real',
    fin2: 'El signo dice hacia dónde fue la previsión: «+0,5» es que se previó medio punto más de lo que fue. Los años sin dato de un organismo son los que no están en sus descargas abiertas (el FMI, desde octubre de 2025; la OCDE, desde noviembre de 2023).',
    csv2: 'Todas las previsiones guardadas, con el dato real y la diferencia (CSV)', p: 'p.',
  },
  en: {
    title: 'Forecasts for the Spanish economy in {a} and {b}: IMF, Commission, OECD and Banco de España',
    desc: 'What the IMF, the European Commission, the OECD and the Banco de España forecast for Spain\'s GDP, inflation, unemployment, deficit and debt in {a} and {b}, how their forecasts have changed and how far off they were in other years.',
    economia: 'Economy', previsiones: 'Forecasts', kicker: 'Forecasts · not data', h1: 'What do the organisations expect for the economy?',
    lead: 'The latest forecast from each organisation for Spain, when it was published and how it has changed since the previous edition. When a new forecast comes out, it appears here that same night.',
    pillsAria: 'Which forecast to show', tablaAria: 'Forecasts: {v}', thOrg: 'Organisation · latest edition', thCambio: 'Change for {a}',
    sinCambios: 'No change since {c}', cambio: '{s} points since {c}', trayH: 'How the forecast for {a} has changed',
    trayNota: 'Each dot is an edition, in the month it was published.', raya: 'The dashed line is the actual figure.', sinReal: 'The actual figure for {a} is not known yet.',
    acK: 'Were they right in other years?', acP: 'One year ahead, the forecast was off from the actual figure by an average of:', puntos: '{n} points',
    acNota: 'Over {n} years, from {d} to {h}', acTodos: ', those that all of them have', acNota2: '. It is the last forecast published the year before compared with the figure known today.',
    verAnio: 'See year by year →', datoReal: 'Actual figure: {f}.', ficha: 'Indicator page', fuentesH: 'Where they come from',
    fuenteLi: '{informe}, {frec}. Latest edition: {ult} ({n} editions kept, since {desde}).', web: 'Organisation\'s website',
    notaFin: 'None of this goes into the data series or charts on this website, nor into the record of each term in office.',
    recogido: 'Collected every night; last checked: {f}.', csv: 'All the forecasts kept (CSV, in Spanish)', mcp: 'Also on the MCP server, tool',
    svgDato: 'Actual {v}', svgAria: 'How the forecast for {a} has changed.', svgReal: 'Actual figure: {v}',
    title2: 'Were the economic forecasts right? IMF, Commission, OECD and Banco de España against the data',
    desc2: 'Year by year, what the IMF, the European Commission, the OECD and the Banco de España forecast for Spain\'s GDP, inflation, unemployment, deficit and debt, next to what actually happened.',
    crumb2: 'Were they right?', h1b: 'Were the forecasts right?',
    lead2: 'What each organisation forecast for Spain, next to what happened afterwards. Below each forecast, the difference in points from the actual figure known today.',
    nota2: 'The actual figure is the one the original source publishes today, which may have revised it since it first came out. The organisations do not always measure in the same way as the INE (the IMF and the OECD use their own definitions of debt, for example), so part of the difference may come from the definition.',
    ahora: 'What they forecast now →', hor1T: 'One year before', hor1Q: 'The last forecast each organisation published the year before (in autumn or December).',
    hor0T: 'The same year', hor0Q: 'Each organisation\'s first forecast that year, including the European Commission\'s winter editions.',
    desvio: 'average error, {x}', unAnio: '1 year ({d})', variosAnios: '{n} years ({d}-{h})', thAnio: 'Year', thPaso: 'What happened', edicionDe: '{m} edition',
    aria2: '{v}: forecast {tmin} and actual figure',
    fin2: 'The sign shows which way the forecast went: “+0.5” means half a point more was forecast than actually happened. The years with no figure from an organisation are those not in its open downloads (the IMF, from October 2025; the OECD, from November 2023).',
    csv2: 'All the forecasts kept, with the actual figure and the difference (CSV, in Spanish)', p: 'pts',
  },
  ca: {
    title: 'Previsions per a l\'economia espanyola el {a} i el {b}: FMI, Comissió, OCDE i Banc d\'Espanya',
    desc: 'El que preveuen l\'FMI, la Comissió Europea, l\'OCDE i el Banc d\'Espanya per al PIB, la inflació, l\'atur, el dèficit i el deute d\'Espanya el {a} i el {b}, com han canviat les seves previsions i quant es van desviar altres anys.',
    economia: 'Economia', previsiones: 'Previsions', kicker: 'Previsions · no són dades', h1: 'Què esperen els organismes per a l\'economia?',
    lead: 'L\'última previsió de cada organisme per a Espanya, quan la va publicar i com ha canviat des de l\'edició anterior. Quan surt una previsió nova, apareix aquí aquella mateixa nit.',
    pillsAria: 'Quina previsió veure', tablaAria: 'Previsions: {v}', thOrg: 'Organisme · última edició', thCambio: 'Canvi per al {a}',
    sinCambios: 'Sense canvis des {dc}', cambio: '{s} punts des {dc}', trayH: 'Com ha anat canviant el que es preveu per al {a}',
    trayNota: 'Cada punt és una edició, el mes en què es va publicar.', raya: 'La ratlla és la dada real.', sinReal: 'La dada real del {a} encara no es coneix.',
    acK: 'Van encertar altres anys?', acP: 'Amb un any d\'antelació, la previsió es va desviar de mitjana de la dada real:', puntos: '{n} punts',
    acNota: 'En {n} anys, del {d} al {h}', acTodos: ', els que tenen tots', acNota2: '. És l\'última previsió publicada l\'any anterior davant la dada que es coneix avui.',
    verAnio: 'Veure any a any →', datoReal: 'Dada real: {f}.', ficha: 'Fitxa de la dada', fuentesH: 'D\'on surten',
    fuenteLi: '{informe}, {frec}. Última edició: {ult} ({n} edicions guardades, des {ddesde}).', web: 'Web de l\'organisme',
    notaFin: 'Res d\'això entra a les sèries ni a les gràfiques de dades del web, ni al balanç de mandat.',
    recogido: 'Recollit cada nit; última comprovació: {f}.', csv: 'Totes les previsions guardades (CSV, en castellà)', mcp: 'També al servidor MCP, eina',
    svgDato: 'Dada {v}', svgAria: 'Com ha canviat el que es preveu per al {a}.', svgReal: 'Dada real: {v}',
    title2: 'Van encertar les previsions econòmiques? FMI, Comissió, OCDE i Banc d\'Espanya davant la dada',
    desc2: 'Any a any, el que van preveure l\'FMI, la Comissió Europea, l\'OCDE i el Banc d\'Espanya per al PIB, la inflació, l\'atur, el dèficit i el deute d\'Espanya, al costat del que va passar.',
    crumb2: 'Van encertar?', h1b: 'Van encertar les previsions?',
    lead2: 'El que va preveure cada organisme per a Espanya, al costat del que va passar després. Sota cada previsió, la diferència en punts amb la dada real que es coneix avui.',
    nota2: 'La dada real és la que publica avui la font original, que pot haver-la revisat des de la primera vegada que la va donar. Els organismes no sempre mesuren igual que l\'INE (l\'FMI i l\'OCDE fan servir les seves pròpies definicions de deute, per exemple), i per això una part de la diferència pot venir de la definició.',
    ahora: 'El que preveuen ara →', hor1T: 'Un any abans', hor1Q: 'L\'última previsió que va publicar cada organisme l\'any anterior (a la tardor o al desembre).',
    hor0T: 'El mateix any', hor0Q: 'La primera previsió de cada organisme aquell any, incloses les edicions d\'hivern de la Comissió Europea.',
    desvio: 'desviació mitjana, {x}', unAnio: '1 any ({d})', variosAnios: '{n} anys ({d}-{h})', thAnio: 'Any', thPaso: 'El que va passar', edicionDe: 'Edició {dm}',
    aria2: '{v}: previsió {tmin} i dada real',
    fin2: 'El signe diu cap a on va anar la previsió: «+0,5» vol dir que es va preveure mig punt més del que va ser. Els anys sense dada d\'un organisme són els que no són a les seves descàrregues obertes (l\'FMI, des d\'octubre de 2025; l\'OCDE, des de novembre de 2023).',
    csv2: 'Totes les previsions guardades, amb la dada real i la diferència (CSV, en castellà)', p: 'p.',
  },
  gl: {
    title: 'Previsións para a economía española en {a} e {b}: FMI, Comisión, OCDE e Banco de España',
    desc: 'O que prevén o FMI, a Comisión Europea, a OCDE e o Banco de España para o PIB, a inflación, o paro, o déficit e a débeda de España en {a} e {b}, como cambiaron as súas previsións e canto se desviaron outros anos.',
    economia: 'Economía', previsiones: 'Previsións', kicker: 'Previsións · non son datos', h1: 'Que esperan os organismos para a economía?',
    lead: 'O último que prevé cada organismo para España, cando o publicou e como cambiou dende a súa edición anterior. Cando sae unha previsión nova, aparece aquí esa mesma noite.',
    pillsAria: 'Que previsión ver', tablaAria: 'Previsións: {v}', thOrg: 'Organismo · última edición', thCambio: 'Cambio para {a}',
    sinCambios: 'Sen cambios dende {c}', cambio: '{s} puntos dende {c}', trayH: 'Como foi cambiando o previsto para {a}',
    trayNota: 'Cada punto é unha edición, no mes en que se publicou.', raya: 'A raia é o dato real.', sinReal: 'O dato real de {a} aínda non se coñece.',
    acK: 'Acertaron outros anos?', acP: 'Cun ano de antelación, a previsión desviouse de media do dato real:', puntos: '{n} puntos',
    acNota: 'En {n} anos, de {d} a {h}', acTodos: ', os que teñen todos', acNota2: '. É a última previsión publicada o ano anterior fronte ao dato que se coñece hoxe.',
    verAnio: 'Ver ano a ano →', datoReal: 'Dato real: {f}.', ficha: 'Ficha do dato', fuentesH: 'De onde saen',
    fuenteLi: '{informe}, {frec}. Última edición: {ult} ({n} edicións gardadas, dende {desde}).', web: 'Web do organismo',
    notaFin: 'Nada disto entra nas series nin nas gráficas de datos da web, nin no balance de mandato.',
    recogido: 'Recollido cada noite; última comprobación: {f}.', csv: 'Todas as previsións gardadas (CSV, en castelán)', mcp: 'Tamén no servidor MCP, ferramenta',
    svgDato: 'Dato {v}', svgAria: 'Como cambiou o previsto para {a}.', svgReal: 'Dato real: {v}',
    title2: 'Acertaron as previsións económicas? FMI, Comisión, OCDE e Banco de España fronte ao dato',
    desc2: 'Ano a ano, o que previron o FMI, a Comisión Europea, a OCDE e o Banco de España para o PIB, a inflación, o paro, o déficit e a débeda de España, xunto ao que pasou.',
    crumb2: 'Acertaron?', h1b: 'Acertaron as previsións?',
    lead2: 'O que previu cada organismo para España, xunto ao que pasou despois. Debaixo de cada previsión, a diferenza en puntos co dato real que se coñece hoxe.',
    nota2: 'O dato real é o que publica hoxe a fonte orixinal, que pode habelo revisado dende a primeira vez que o deu. Os organismos non sempre miden igual que o INE (o FMI e a OCDE usan as súas propias definicións de débeda, por exemplo), e por iso unha parte da diferenza pode vir da definición.',
    ahora: 'O que prevén agora →', hor1T: 'Un ano antes', hor1Q: 'A última previsión que publicou cada organismo o ano anterior (no outono ou en decembro).',
    hor0T: 'O mesmo ano', hor0Q: 'A primeira previsión de cada organismo nese ano, incluídas as edicións de inverno da Comisión Europea.',
    desvio: 'desvío medio, {x}', unAnio: '1 ano ({d})', variosAnios: '{n} anos ({d}-{h})', thAnio: 'Ano', thPaso: 'O que pasou', edicionDe: 'Edición de {m}',
    aria2: '{v}: previsión {tmin} e dato real',
    fin2: 'O signo di cara a onde foi a previsión: «+0,5» é que se previu medio punto máis do que foi. Os anos sen dato dun organismo son os que non están nas súas descargas abertas (o FMI, dende outubro de 2025; a OCDE, dende novembro de 2023).',
    csv2: 'Todas as previsións gardadas, co dato real e a diferenza (CSV, en castelán)', p: 'p.',
  },
  eu: {
    title: 'Espainiako ekonomiarako aurreikuspenak, {a} eta {b}: NDF, Batzordea, ELGA eta Espainiako Bankua',
    desc: 'NDFk, Europako Batzordeak, ELGAk eta Espainiako Bankuak zer aurreikusten duten Espainiako BPG, inflazio, langabezia, defizit eta zorrerako ({a} eta {b}), nola aldatu diren haien aurreikuspenak eta zenbat okertu ziren beste urte batzuetan.',
    economia: 'Ekonomia', previsiones: 'Aurreikuspenak', kicker: 'Aurreikuspenak · ez dira datuak', h1: 'Zer espero dute erakundeek ekonomiarako?',
    lead: 'Erakunde bakoitzak Espainiarako aurreikusten duen azkena, noiz argitaratu zuen eta nola aldatu den aurreko ediziotik. Aurreikuspen berri bat ateratzen denean, gau horretan bertan agertzen da hemen.',
    pillsAria: 'Zein aurreikuspen ikusi', tablaAria: 'Aurreikuspenak: {v}', thOrg: 'Erakundea · azken edizioa', thCambio: 'Aldaketa ({a})',
    sinCambios: 'Aldaketarik ez aurreko ediziotik ({c})', cambio: '{s} puntu aurreko ediziotik ({c})', trayH: 'Nola aldatu den aurreikuspena. Urtea: {a}',
    trayNota: 'Puntu bakoitza edizio bat da, argitaratu zen hilabetean.', raya: 'Marra etena benetako datua da.', sinReal: 'Oraindik ez da ezagutzen benetako datua. Urtea: {a}.',
    acK: 'Asmatu zuten beste urteetan?', acP: 'Urtebete lehenago egindako aurreikuspenaren batez besteko desbideratzea, benetako datuarekiko:', puntos: '{n} puntu',
    acNota: '{n} urtetan, {d}-{h}', acTodos: ', guztiek dituztenak', acNota2: '. Aurreko urtean argitaratutako azken aurreikuspena da, gaur ezagutzen den datuarekin alderatuta.',
    verAnio: 'Ikusi urtez urte →', datoReal: 'Benetako datua: {f}.', ficha: 'Datuaren fitxa', fuentesH: 'Nondik datozen',
    fuenteLi: '{informe}, {frec}. Azken edizioa: {ult} ({n} edizio gordeta; lehena: {desde}).', web: 'Erakundearen webgunea',
    notaFin: 'Hau guztia ez da sartzen webguneko datu-serieetan ezta grafikoetan ere, ezta agintaldien balantzean ere.',
    recogido: 'Gauero jasoa; azken egiaztapena: {f}.', csv: 'Gordetako aurreikuspen guztiak (CSV, gaztelaniaz)', mcp: 'MCP zerbitzarian ere bai, tresna hau:',
    svgDato: 'Datua {v}', svgAria: 'Nola aldatu den aurreikuspena. Urtea: {a}.', svgReal: 'Benetako datua: {v}',
    title2: 'Asmatu zuten aurreikuspen ekonomikoek? NDF, Batzordea, ELGA eta Espainiako Bankua datuaren aurrean',
    desc2: 'Urtez urte, NDFk, Europako Batzordeak, ELGAk eta Espainiako Bankuak Espainiako BPG, inflazio, langabezia, defizit eta zorrerako aurreikusi zutena, gertatu zenarekin batera.',
    crumb2: 'Asmatu zuten?', h1b: 'Asmatu zuten aurreikuspenek?',
    lead2: 'Erakunde bakoitzak Espainiarako aurreikusi zuena, gero gertatu zenarekin batera. Aurreikuspen bakoitzaren azpian, gaur ezagutzen den benetako datuarekiko aldea, puntutan.',
    nota2: 'Benetako datua jatorrizko iturriak gaur argitaratzen duena da, eta baliteke lehen aldiz eman zuenetik berrikusi izana. Erakundeek ez dute beti INEk bezala neurtzen (NDFk eta ELGAk zorraren beren definizioak erabiltzen dituzte, adibidez), eta horregatik aldearen zati bat definiziotik etor daiteke.',
    ahora: 'Orain aurreikusten dutena →', hor1T: 'Urtebete lehenago', hor1Q: 'Erakunde bakoitzak aurreko urtean argitaratu zuen azken aurreikuspena (udazkenean edo abenduan).',
    hor0T: 'Urte berean', hor0Q: 'Erakunde bakoitzaren lehen aurreikuspena urte horretan, Europako Batzordearen neguko edizioak barne.',
    desvio: 'batez besteko desbideratzea, {x}', unAnio: 'urte 1 ({d})', variosAnios: '{n} urte ({d}-{h})', thAnio: 'Urtea', thPaso: 'Gertatu zena', edicionDe: 'Edizioa: {m}',
    aria2: '{v}: aurreikuspena ({tmin}) eta benetako datua',
    fin2: 'Zeinuak adierazten du nora jo zuen aurreikuspenak: «+0,5» esan nahi du gertatu zena baino puntu erdi gehiago aurreikusi zela. Erakunde batek daturik ez duen urteak bere deskarga irekietan ez daudenak dira (NDF, 2025eko urritik aurrera; ELGA, 2023ko azarotik aurrera).',
    csv2: 'Gordetako aurreikuspen guztiak, benetako datuarekin eta aldearekin (CSV, gaztelaniaz)', p: 'p.',
  },
};
