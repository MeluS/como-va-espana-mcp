// /impuestos/ (presión fiscal y esfuerzo fiscal) en castellano, inglés, catalán, gallego y euskera. La página es un solo
// componente para las cinco lenguas (src/components/impuestos/PaginaImpuestos.astro) y estos son sus textos. Las
// partidas van por su indicador y los textos del fichero de datos (data/impuestos/esfuerzo-fiscal.json), por su texto
// en castellano: scripts/traducciones.test.mjs falla si llega uno sin traducir. El vídeo y el último informe se quedan
// en castellano. Traducción hecha a mano. Sin imports de node.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_IMPUESTOS: Cuatro = ['taxes', 'impostos', 'impostos', 'zergak'];
export const impuestosHref = (l: Idioma | 'es') => (l === 'es' ? '/impuestos/' : `/${l}/${RUTA_IMPUESTOS[K[l]]}/`);

/** Las partidas de «De dónde sale lo recaudado», por su indicador («otros»: lo que falta hasta el total). */
export const PARTIDA_L: Record<string, Cuatro> = {
  'presion-fiscal-cotizaciones': ['Social contributions', 'Cotitzacions socials', 'Cotizacións sociais', 'Gizarte-kotizazioak'],
  'cotizaciones-empresas-pib': ['paid by employers', 'de les empreses', 'das empresas', 'enpresenak'],
  'cotizaciones-trabajadores-pib': ['paid by employees', 'dels treballadors', 'dos traballadores', 'langileenak'],
  'impuestos-renta-personas-pib': ['Personal income tax (IRPF)', 'Impostos sobre la renda de les persones (IRPF)', 'Impostos sobre a renda das persoas (IRPF)', 'Pertsona fisikoen errentaren gaineko zergak (PFEZ)'],
  'iva-pib': ['VAT', 'IVA', 'IVE', 'BEZ'],
  'impuesto-sociedades-pib': ['Tax on company profits (corporation tax)', 'Impost sobre els beneficis de les empreses (societats)', 'Imposto sobre os beneficios das empresas (sociedades)', 'Enpresen mozkinen gaineko zerga (sozietateena)'],
  otros: ['Other taxes (excise duties, property, transfers and more)', 'Altres impostos (especials, sobre la propietat, transmissions i més)', 'Outros impostos (especiais, sobre a propiedade, transmisións e máis)', 'Beste zerga batzuk (bereziak, jabetzaren gainekoak, eskualdaketak eta gehiago)'],
};
export const partidaL = (l: Idioma, id: string | null, es: string) => PARTIDA_L[id ?? 'otros']?.[K[l]] ?? es;

/** Los textos del fichero de datos y los nombres de los organismos del último informe, por su texto en castellano. */
export const TEXTOS_IMP: Record<string, Cuatro> = {
  'Al dividir entre la renta, el índice sube a los países con menos renta aunque recauden menos, y baja a los de más renta aunque recauden más. Por eso hay economistas que lo consideran engañoso para comparar países.': [
    'Because it divides by income, the index rises for countries with lower incomes even if they collect less, and falls for those with higher incomes even if they collect more. That is why some economists consider it misleading for comparing countries.',
    'En dividir entre la renda, l\'índex puja als països amb menys renda encara que recaptin menys, i baixa als de més renda encara que recaptin més. Per això hi ha economistes que el consideren enganyós per comparar països.',
    'Ao dividir entre a renda, o índice sobe aos países con menos renda aínda que recaden menos, e baixa aos de máis renda aínda que recaden máis. Por iso hai economistas que o consideran enganoso para comparar países.',
    'Errentarekin zatitzen denez, indizea igo egiten da errenta txikiagoko herrialdeetan, gutxiago bildu arren, eta jaitsi egiten da errenta handiagokoetan, gehiago bildu arren. Horregatik, ekonomialari batzuen ustez engainagarria da herrialdeak alderatzeko.',
  ],
  'Eurostat, presión fiscal (gov_10a_taxag)': ['Eurostat, tax burden (gov_10a_taxag)', 'Eurostat, pressió fiscal (gov_10a_taxag)', 'Eurostat, presión fiscal (gov_10a_taxag)', 'Eurostat, zerga-presioa (gov_10a_taxag)'],
  'Eurostat, PIB por habitante en paridad de poder de compra (tec00114)': ['Eurostat, GDP per capita in purchasing power standards (tec00114)', 'Eurostat, PIB per habitant en paritat de poder de compra (tec00114)', 'Eurostat, PIB por habitante en paridade de poder de compra (tec00114)', 'Eurostat, biztanleko BPG erosahalmenaren parekotasunean (tec00114)'],
  'Presión fiscal y esfuerzo fiscal, explicados': ['Tax burden and tax effort, explained', 'Pressió fiscal i esforç fiscal, explicats', 'Presión fiscal e esforzo fiscal, explicados', 'Zerga-presioa eta zerga-ahalegina, azalduta'],
  'OCDE': ['OECD', 'OCDE', 'OCDE', 'ELGA'],
  'FMI': ['IMF', 'FMI', 'FMI', 'NDF'],
  'Comisión Europea': ['European Commission', 'Comissió Europea', 'Comisión Europea', 'Europako Batzordea'],
  'Banco de España': ['Banco de España', 'Banc d\'Espanya', 'Banco de España', 'Espainiako Bankua'],
};
export const textoImp = (l: Idioma, es: string): string | null => TEXTOS_IMP[es]?.[K[l]] ?? null;

export type TextosImp = {
  title: string; desc: string; descOcde: string; cuentas: string; impuestos: string; h1: string; lead: string;
  pSerie: string; pPaises: string; pDonde: string; pEsf: string; pVideo: string; pInf: string;
  kPresion: string; delPib: string; ueT: string; diffMas: string; diffMenos: string; maximo: string; eurostat: string;
  kOcde: string; ocdeT: string; kEsf: string; ue100: string; esfT: string;
  serieH: string; serieAria: string; serieSrc: string; fuente: string; fichaCompleta: string;
  paisesH: string; paisesNota: string; esfNota: string; pctPib: string; eurostatUe: string; calculoPropio: string;
  dondeH: string; thPartida: string; espana: string; ue: string; dondeSrc: string;
  cunaH: string; cunaK: string; cunaP: string; mediaOcde: string; puesto: string; cunaPaises: string; recibo: string;
  recK: string; milM: string; ult12: string; recT: string;
  esfH: string; esfP: string; esfStrong: string; fK1: string; fK2: string; fK3: string; criticas: string; mismos: string; bgde: string;
  esfSerieH: string; esfAria: string; esfSrc: string; fichaCsv: string;
  kVideo: string; videoAria: string; descargar: string; voz: string; enCastellano: string; cifrasA: string; cifrasTit: string; diario: string;
  kInf: string; leer: string; enWeb: string;
  masH: string; mas1: string; mas2: string; mas3: string; mas4: string; glosario: string; mcpT: string; tema: string; ccaa: string;
};

export const IMPUESTOS_UI: Record<Idioma | 'es', TextosImp> = {
  es: {
    title: 'Impuestos: presión fiscal y esfuerzo fiscal',
    desc: 'La presión fiscal de España fue del {es} del PIB en {anio} (UE: {ue}, Eurostat){ocde}. Y el esfuerzo fiscal, explicado con sus críticas.',
    descOcde: '; con el método de la OCDE, {o} frente al {m} de media ({a})',
    cuentas: 'Cuentas públicas', impuestos: 'Impuestos', h1: 'Cuánto se recauda en impuestos en España',
    lead: 'La presión fiscal mide lo que se paga en impuestos y cotizaciones sociales frente al tamaño de la economía. El esfuerzo fiscal la pone en relación con la renta de cada país. Aquí están las dos, con su fuente y su año, y frente a la Unión Europea y la OCDE.',
    pSerie: 'La serie', pPaises: 'Los 27 países', pDonde: 'De dónde sale', pEsf: 'El esfuerzo fiscal', pVideo: 'Vídeo', pInf: 'Último informe',
    kPresion: 'Presión fiscal', delPib: 'del PIB', ueT: 'UE: {v}', diffMas: ' ({d} puntos más)', diffMenos: ' ({d} puntos menos)', maximo: ' La más alta de la serie de España, que empieza en {d}.', eurostat: 'Eurostat.',
    kOcde: 'Según la OCDE', ocdeT: 'Media de la OCDE: {m}. Puesto {p} de {t}. Estadísticas tributarias (Revenue Statistics).',
    kEsf: 'Esfuerzo fiscal · cálculo propio', ue100: 'UE = 100', esfT: 'Presión fiscal entre PIB por habitante. Puesto {p} de {t}. No es una estadística oficial.',
    serieH: 'Presión fiscal, {d}-{a}', serieAria: 'Presión fiscal de España y de la UE de {d} a {a}. Último dato: {es} del PIB en España y {ue} en la UE.',
    serieSrc: 'Impuestos y cotizaciones sociales que recaudan las administraciones (y las instituciones de la UE), en porcentaje del PIB.', fuente: 'Fuente:', fichaCompleta: 'Ficha completa, CSV y JSON',
    paisesH: 'Los 27 países de la UE, con las dos medidas',
    paisesNota: 'España queda en el puesto {p} de {t} en presión fiscal{esf}, por razones distintas: el esfuerzo sube a los países con menos renta y baja a los de más.',
    esfNota: ' y en el {p} de {t} en esfuerzo fiscal', pctPib: '% del PIB', eurostatUe: 'Eurostat. UE en conjunto: {v}.', calculoPropio: 'Cálculo propio con datos de Eurostat.',
    dondeH: 'De dónde sale lo recaudado', thPartida: 'Partida', espana: 'España', ue: 'UE',
    dondeSrc: 'Las cotizaciones de empresas y trabajadores no suman el total: el resto son de autónomos, de quien no trabaja (paro) y las imputadas. «Otros impuestos» es lo que falta hasta la presión fiscal.',
    cunaH: 'Lo que se lleva el fisco de un sueldo', cunaK: 'Cuña fiscal',
    cunaP: 'IRPF y cotizaciones (del trabajador y de la empresa), descontadas las prestaciones, sobre lo que le cuesta a la empresa un soltero sin hijos con el salario medio.',
    mediaOcde: 'Media de la OCDE', puesto: 'Puesto {p} de {t}.', cunaPaises: 'Los {t} países', recibo: 'Calcula tu recibo de impuestos',
    recK: 'Recaudación de la Agencia Tributaria', milM: 'mil millones €', ult12: 'Últimos 12 meses',
    recT: 'Todos los impuestos que gestiona, también la parte que se cede a comunidades y ayuntamientos. Sin cotizaciones ni haciendas forales.',
    esfH: 'El esfuerzo fiscal, explicado',
    esfP: 'Divide la presión fiscal entre el PIB por habitante en paridad de poder de compra, los dos frente a la media de la UE. Lo usan algunos economistas para decir cuánto «cuesta» pagar los impuestos según la renta de cada país.',
    esfStrong: 'Ningún organismo lo publica: lo calculamos con datos de Eurostat.',
    fK1: 'Presión fiscal, España entre UE', fK2: 'PIB por habitante (UE = 100)', fK3: 'Esfuerzo fiscal', criticas: 'Sus críticas.', mismos: 'Con los mismos datos de',
    bgde: '{bg} ({bgp} del PIB) sale con {bge} y {de} ({dep}), con {dee}.',
    esfSerieH: 'El esfuerzo fiscal de España desde {d}', esfAria: 'Esfuerzo fiscal de España, UE = 100, de {d} a {a}. Último dato: {v}.',
    esfSrc: 'Empieza en {d}, primer año del PIB por habitante en paridad de poder de compra que usa la web (Eurostat, tec00114).', fichaCsv: 'Ficha, CSV y JSON',
    kVideo: 'En vídeo · {d}', videoAria: 'Vídeo: {t}', descargar: 'Descargar el vídeo', voz: 'Locución con voz sintética.', enCastellano: '', cifrasA: 'Cifras a {f}', cifrasTit: 'El vídeo recoge los datos publicados hasta el {f}', diario: 'Las de esta página se actualizan cada día.',
    kInf: 'Último informe · {o} · {f}', leer: 'Leer el artículo', enWeb: 'El informe en la web de la {o}',
    masH: 'Más sobre impuestos', mas1: 'Tu recibo de impuestos: lo que pagas y a qué se dedica', mas2: 'Cuentas públicas: deuda, déficit, ingresos y gasto',
    mas3: 'Recaudación por IRPF, IVA, sociedades e impuestos especiales', mas4: 'Impuestos de tu ayuntamiento (IBI, circulación, obras)', glosario: 'Glosario', mcpT: 'También en el servidor MCP', tema: 'tema',
    ccaa: 'Por comunidades autónomas no hay una cifra oficial de presión fiscal: la recaudación se anota donde se ingresa, no donde vive quien paga.',
  },
  en: {
    title: 'Taxes: tax burden and tax effort',
    desc: 'Spain\'s tax burden was {es} of GDP in {anio} (EU: {ue}, Eurostat){ocde}. And tax effort, explained along with its criticisms.',
    descOcde: '; using the OECD method, {o} against an average of {m} ({a})',
    cuentas: 'Public finances', impuestos: 'Taxes', h1: 'How much Spain collects in taxes',
    lead: 'The tax burden measures what is paid in taxes and social contributions compared with the size of the economy. Tax effort relates it to each country\'s income. Here are both, with their source and year, and compared with the European Union and the OECD.',
    pSerie: 'The series', pPaises: 'The 27 countries', pDonde: 'Where it comes from', pEsf: 'Tax effort', pVideo: 'Video', pInf: 'Latest report',
    kPresion: 'Tax burden', delPib: 'of GDP', ueT: 'EU: {v}', diffMas: ' ({d} points more)', diffMenos: ' ({d} points less)', maximo: ' The highest in Spain\'s series, which starts in {d}.', eurostat: 'Eurostat.',
    kOcde: 'According to the OECD', ocdeT: 'OECD average: {m}. Ranked {p} of {t}. Revenue Statistics.',
    kEsf: 'Tax effort · our own calculation', ue100: 'EU = 100', esfT: 'Tax burden divided by GDP per capita. Ranked {p} of {t}. Not an official statistic.',
    serieH: 'Tax burden, {d}-{a}', serieAria: 'Tax burden in Spain and the EU from {d} to {a}. Latest figure: {es} of GDP in Spain and {ue} in the EU.',
    serieSrc: 'Taxes and social contributions collected by government (and the EU institutions), as a percentage of GDP.', fuente: 'Source:', fichaCompleta: 'Full indicator page, CSV and JSON',
    paisesH: 'The 27 EU countries, on both measures',
    paisesNota: 'Spain ranks {p} of {t} on tax burden{esf}, for different reasons: tax effort pushes up countries with lower incomes and pushes down those with higher ones.',
    esfNota: ' and {p} of {t} on tax effort', pctPib: '% of GDP', eurostatUe: 'Eurostat. EU as a whole: {v}.', calculoPropio: 'Our own calculation with Eurostat data.',
    dondeH: 'Where the revenue comes from', thPartida: 'Item', espana: 'Spain', ue: 'EU',
    dondeSrc: 'Contributions from employers and employees do not add up to the total: the rest come from the self-employed, from people out of work (unemployment benefits) and imputed contributions. “Other taxes” is what is left to reach the tax burden.',
    cunaH: 'How much of a salary goes to the taxman', cunaK: 'Tax wedge',
    cunaP: 'Income tax and contributions (employee and employer), minus benefits, as a share of what a single person with no children on the average wage costs the employer.',
    mediaOcde: 'OECD average', puesto: 'Ranked {p} of {t}.', cunaPaises: 'All {t} countries', recibo: 'Work out your tax receipt',
    recK: 'Tax Agency revenue', milM: 'billion €', ult12: 'Last 12 months',
    recT: 'All the taxes it manages, including the share passed on to regions and town councils. Excludes social contributions and the Basque and Navarrese tax authorities.',
    esfH: 'Tax effort, explained',
    esfP: 'It divides the tax burden by GDP per capita in purchasing power standards, both relative to the EU average. Some economists use it to say how much paying taxes “costs” given each country\'s income.',
    esfStrong: 'No organisation publishes it: we calculate it with Eurostat data.',
    fK1: 'Tax burden, Spain over EU', fK2: 'GDP per capita (EU = 100)', fK3: 'Tax effort', criticas: 'The criticisms.', mismos: 'With the same data for',
    bgde: '{bg} ({bgp} of GDP) scores {bge} and {de} ({dep}) scores {dee}.',
    esfSerieH: 'Spain\'s tax effort since {d}', esfAria: 'Spain\'s tax effort, EU = 100, from {d} to {a}. Latest figure: {v}.',
    esfSrc: 'It starts in {d}, the first year of the GDP per capita in purchasing power standards used on this website (Eurostat, tec00114).', fichaCsv: 'Indicator page, CSV and JSON',
    kVideo: 'On video · {d}', videoAria: 'Video: {t}', descargar: 'Download the video', voz: 'Synthetic voice-over.', enCastellano: 'The video is in Spanish.', cifrasA: 'Figures as of {f}', cifrasTit: 'The video uses the data published up to {f}', diario: 'The figures on this page are updated every day.',
    kInf: 'Latest report · {o} · {f}', leer: 'Read the article (in Spanish)', enWeb: 'The report on the {o} website',
    masH: 'More on taxes', mas1: 'Your tax receipt: what you pay and what it goes on (in Spanish)', mas2: 'Public finances: debt, deficit, revenue and spending',
    mas3: 'Revenue from income tax, VAT, corporation tax and excise duties', mas4: 'Your town council\'s taxes (property tax, vehicle tax, building works)', glosario: 'Glossary', mcpT: 'Also on the MCP server', tema: 'topic',
    ccaa: 'There is no official tax burden figure for each region: revenue is recorded where it is collected, not where the taxpayer lives.',
  },
  ca: {
    title: 'Impostos: pressió fiscal i esforç fiscal',
    desc: 'La pressió fiscal d\'Espanya va ser del {es} del PIB el {anio} (UE: {ue}, Eurostat){ocde}. I l\'esforç fiscal, explicat amb les seves crítiques.',
    descOcde: '; amb el mètode de l\'OCDE, {o} davant del {m} de mitjana ({a})',
    cuentas: 'Comptes públics', impuestos: 'Impostos', h1: 'Quant es recapta en impostos a Espanya',
    lead: 'La pressió fiscal mesura el que es paga en impostos i cotitzacions socials davant la mida de l\'economia. L\'esforç fiscal la posa en relació amb la renda de cada país. Aquí hi ha les dues, amb la font i l\'any, i davant la Unió Europea i l\'OCDE.',
    pSerie: 'La sèrie', pPaises: 'Els 27 països', pDonde: 'D\'on surt', pEsf: 'L\'esforç fiscal', pVideo: 'Vídeo', pInf: 'Últim informe',
    kPresion: 'Pressió fiscal', delPib: 'del PIB', ueT: 'UE: {v}', diffMas: ' ({d} punts més)', diffMenos: ' ({d} punts menys)', maximo: ' La més alta de la sèrie d\'Espanya, que comença el {d}.', eurostat: 'Eurostat.',
    kOcde: 'Segons l\'OCDE', ocdeT: 'Mitjana de l\'OCDE: {m}. Posició {p} de {t}. Estadístiques tributàries (Revenue Statistics).',
    kEsf: 'Esforç fiscal · càlcul propi', ue100: 'UE = 100', esfT: 'Pressió fiscal entre PIB per habitant. Posició {p} de {t}. No és una estadística oficial.',
    serieH: 'Pressió fiscal, {d}-{a}', serieAria: 'Pressió fiscal d\'Espanya i de la UE del {d} al {a}. Última dada: {es} del PIB a Espanya i {ue} a la UE.',
    serieSrc: 'Impostos i cotitzacions socials que recapten les administracions (i les institucions de la UE), en percentatge del PIB.', fuente: 'Font:', fichaCompleta: 'Fitxa completa, CSV i JSON',
    paisesH: 'Els 27 països de la UE, amb les dues mesures',
    paisesNota: 'Espanya queda en la posició {p} de {t} en pressió fiscal{esf}, per raons diferents: l\'esforç puja als països amb menys renda i baixa als de més.',
    esfNota: ' i en la {p} de {t} en esforç fiscal', pctPib: '% del PIB', eurostatUe: 'Eurostat. UE en conjunt: {v}.', calculoPropio: 'Càlcul propi amb dades d\'Eurostat.',
    dondeH: 'D\'on surt el que es recapta', thPartida: 'Partida', espana: 'Espanya', ue: 'UE',
    dondeSrc: 'Les cotitzacions d\'empreses i treballadors no sumen el total: la resta són d\'autònoms, de qui no treballa (atur) i les imputades. «Altres impostos» és el que falta fins a la pressió fiscal.',
    cunaH: 'El que s\'endú el fisc d\'un sou', cunaK: 'Falca fiscal',
    cunaP: 'IRPF i cotitzacions (del treballador i de l\'empresa), descomptades les prestacions, sobre el que li costa a l\'empresa un solter sense fills amb el salari mitjà.',
    mediaOcde: 'Mitjana de l\'OCDE', puesto: 'Posició {p} de {t}.', cunaPaises: 'Els {t} països', recibo: 'Calcula el teu rebut d\'impostos',
    recK: 'Recaptació de l\'Agència Tributària', milM: 'milers de milions €', ult12: 'Últims 12 mesos',
    recT: 'Tots els impostos que gestiona, també la part que se cedeix a comunitats i ajuntaments. Sense cotitzacions ni hisendes forals.',
    esfH: 'L\'esforç fiscal, explicat',
    esfP: 'Divideix la pressió fiscal entre el PIB per habitant en paritat de poder de compra, tots dos davant la mitjana de la UE. L\'utilitzen alguns economistes per dir quant «costa» pagar els impostos segons la renda de cada país.',
    esfStrong: 'Cap organisme no el publica: el calculem amb dades d\'Eurostat.',
    fK1: 'Pressió fiscal, Espanya entre UE', fK2: 'PIB per habitant (UE = 100)', fK3: 'Esforç fiscal', criticas: 'Les seves crítiques.', mismos: 'Amb les mateixes dades del',
    bgde: '{bg} ({bgp} del PIB) surt amb {bge} i {de} ({dep}), amb {dee}.',
    esfSerieH: 'L\'esforç fiscal d\'Espanya des del {d}', esfAria: 'Esforç fiscal d\'Espanya, UE = 100, del {d} al {a}. Última dada: {v}.',
    esfSrc: 'Comença el {d}, primer any del PIB per habitant en paritat de poder de compra que fa servir el web (Eurostat, tec00114).', fichaCsv: 'Fitxa, CSV i JSON',
    kVideo: 'En vídeo · {d}', videoAria: 'Vídeo: {t}', descargar: 'Descarregar el vídeo', voz: 'Locució amb veu sintètica.', enCastellano: 'El vídeo és en castellà.', cifrasA: 'Xifres a {f}', cifrasTit: 'El vídeo recull les dades publicades fins al {f}', diario: 'Les d\'aquesta pàgina s\'actualitzen cada dia.',
    kInf: 'Últim informe · {o} · {f}', leer: 'Llegir l\'article (en castellà)', enWeb: 'L\'informe al web de l\'organisme ({o})',
    masH: 'Més sobre impostos', mas1: 'El teu rebut d\'impostos: el que pagues i a què es dedica (en castellà)', mas2: 'Comptes públics: deute, dèficit, ingressos i despesa',
    mas3: 'Recaptació per IRPF, IVA, societats i impostos especials', mas4: 'Impostos del teu ajuntament (IBI, circulació, obres)', glosario: 'Glossari', mcpT: 'També al servidor MCP', tema: 'tema',
    ccaa: 'Per comunitats autònomes no hi ha una xifra oficial de pressió fiscal: la recaptació s\'anota on s\'ingressa, no on viu qui paga.',
  },
  gl: {
    title: 'Impostos: presión fiscal e esforzo fiscal',
    desc: 'A presión fiscal de España foi do {es} do PIB en {anio} (UE: {ue}, Eurostat){ocde}. E o esforzo fiscal, explicado coas súas críticas.',
    descOcde: '; co método da OCDE, {o} fronte ao {m} de media ({a})',
    cuentas: 'Contas públicas', impuestos: 'Impostos', h1: 'Canto se recada en impostos en España',
    lead: 'A presión fiscal mide o que se paga en impostos e cotizacións sociais fronte ao tamaño da economía. O esforzo fiscal ponna en relación coa renda de cada país. Aquí están as dúas, coa súa fonte e o seu ano, e fronte á Unión Europea e á OCDE.',
    pSerie: 'A serie', pPaises: 'Os 27 países', pDonde: 'De onde sae', pEsf: 'O esforzo fiscal', pVideo: 'Vídeo', pInf: 'Último informe',
    kPresion: 'Presión fiscal', delPib: 'do PIB', ueT: 'UE: {v}', diffMas: ' ({d} puntos máis)', diffMenos: ' ({d} puntos menos)', maximo: ' A máis alta da serie de España, que comeza en {d}.', eurostat: 'Eurostat.',
    kOcde: 'Segundo a OCDE', ocdeT: 'Media da OCDE: {m}. Posto {p} de {t}. Estatísticas tributarias (Revenue Statistics).',
    kEsf: 'Esforzo fiscal · cálculo propio', ue100: 'UE = 100', esfT: 'Presión fiscal entre PIB por habitante. Posto {p} de {t}. Non é unha estatística oficial.',
    serieH: 'Presión fiscal, {d}-{a}', serieAria: 'Presión fiscal de España e da UE de {d} a {a}. Último dato: {es} do PIB en España e {ue} na UE.',
    serieSrc: 'Impostos e cotizacións sociais que recadan as administracións (e as institucións da UE), en porcentaxe do PIB.', fuente: 'Fonte:', fichaCompleta: 'Ficha completa, CSV e JSON',
    paisesH: 'Os 27 países da UE, coas dúas medidas',
    paisesNota: 'España queda no posto {p} de {t} en presión fiscal{esf}, por razóns distintas: o esforzo sobe aos países con menos renda e baixa aos de máis.',
    esfNota: ' e no {p} de {t} en esforzo fiscal', pctPib: '% do PIB', eurostatUe: 'Eurostat. UE no seu conxunto: {v}.', calculoPropio: 'Cálculo propio con datos de Eurostat.',
    dondeH: 'De onde sae o recadado', thPartida: 'Partida', espana: 'España', ue: 'UE',
    dondeSrc: 'As cotizacións de empresas e traballadores non suman o total: o resto son de autónomos, de quen non traballa (paro) e as imputadas. «Outros impostos» é o que falta ata a presión fiscal.',
    cunaH: 'O que leva o fisco dun soldo', cunaK: 'Cuña fiscal',
    cunaP: 'IRPF e cotizacións (do traballador e da empresa), descontadas as prestacións, sobre o que lle custa á empresa un solteiro sen fillos co salario medio.',
    mediaOcde: 'Media da OCDE', puesto: 'Posto {p} de {t}.', cunaPaises: 'Os {t} países', recibo: 'Calcula o teu recibo de impostos',
    recK: 'Recadación da Axencia Tributaria', milM: 'miles de millóns €', ult12: 'Últimos 12 meses',
    recT: 'Todos os impostos que xestiona, tamén a parte que se cede a comunidades e concellos. Sen cotizacións nin facendas forais.',
    esfH: 'O esforzo fiscal, explicado',
    esfP: 'Divide a presión fiscal entre o PIB por habitante en paridade de poder de compra, os dous fronte á media da UE. Úsano algúns economistas para dicir canto «custa» pagar os impostos segundo a renda de cada país.',
    esfStrong: 'Ningún organismo o publica: calculámolo con datos de Eurostat.',
    fK1: 'Presión fiscal, España entre UE', fK2: 'PIB por habitante (UE = 100)', fK3: 'Esforzo fiscal', criticas: 'As súas críticas.', mismos: 'Cos mesmos datos de',
    bgde: '{bg} ({bgp} do PIB) sae con {bge} e {de} ({dep}), con {dee}.',
    esfSerieH: 'O esforzo fiscal de España dende {d}', esfAria: 'Esforzo fiscal de España, UE = 100, de {d} a {a}. Último dato: {v}.',
    esfSrc: 'Comeza en {d}, primeiro ano do PIB por habitante en paridade de poder de compra que usa a web (Eurostat, tec00114).', fichaCsv: 'Ficha, CSV e JSON',
    kVideo: 'En vídeo · {d}', videoAria: 'Vídeo: {t}', descargar: 'Descargar o vídeo', voz: 'Locución con voz sintética.', enCastellano: 'O vídeo está en castelán.', cifrasA: 'Cifras a {f}', cifrasTit: 'O vídeo recolle os datos publicados ata o {f}', diario: 'As desta páxina actualízanse cada día.',
    kInf: 'Último informe · {o} · {f}', leer: 'Ler o artigo (en castelán)', enWeb: 'O informe na web do organismo ({o})',
    masH: 'Máis sobre impostos', mas1: 'O teu recibo de impostos: o que pagas e a que se dedica (en castelán)', mas2: 'Contas públicas: débeda, déficit, ingresos e gasto',
    mas3: 'Recadación por IRPF, IVE, sociedades e impostos especiais', mas4: 'Impostos do teu concello (IBI, circulación, obras)', glosario: 'Glosario', mcpT: 'Tamén no servidor MCP', tema: 'tema',
    ccaa: 'Por comunidades autónomas non hai unha cifra oficial de presión fiscal: a recadación anótase onde se ingresa, non onde vive quen paga.',
  },
  eu: {
    title: 'Zergak: zerga-presioa eta zerga-ahalegina',
    desc: 'Espainiako zerga-presioa: BPGaren {es} (urtea: {anio}; EB: {ue}, Eurostat){ocde}. Eta zerga-ahalegina, bere kritikekin azalduta.',
    descOcde: '; ELGAren metodoarekin, {o}, batez bestekoa {m} izanik ({a})',
    cuentas: 'Kontu publikoak', impuestos: 'Zergak', h1: 'Zenbat biltzen den zergetan Espainian',
    lead: 'Zerga-presioak neurtzen du zenbat ordaintzen den zergetan eta gizarte-kotizazioetan, ekonomiaren tamainarekin alderatuta. Zerga-ahaleginak herrialde bakoitzaren errentarekin lotzen du. Hemen daude biak, iturria eta urtea adierazita, eta Europar Batasunarekin eta ELGArekin alderatuta.',
    pSerie: 'Seriea', pPaises: '27 herrialdeak', pDonde: 'Nondik dator', pEsf: 'Zerga-ahalegina', pVideo: 'Bideoa', pInf: 'Azken txostena',
    kPresion: 'Zerga-presioa', delPib: 'BPGaren gainean', ueT: 'EB: {v}', diffMas: ' ({d} puntu gehiago)', diffMenos: ' ({d} puntu gutxiago)', maximo: ' Espainiako serieko altuena; seriea urte honetan hasten da: {d}.', eurostat: 'Eurostat.',
    kOcde: 'ELGAren arabera', ocdeT: 'ELGAren batez bestekoa: {m}. {p}. postua (guztira {t}). Zerga-estatistikak (Revenue Statistics).',
    kEsf: 'Zerga-ahalegina · kalkulu propioa', ue100: 'EB = 100', esfT: 'Zerga-presioa zati biztanleko BPG. {p}. postua (guztira {t}). Ez da estatistika ofiziala.',
    serieH: 'Zerga-presioa, {d}-{a}', serieAria: 'Espainiako eta EBko zerga-presioa, {d}-{a}. Azken datua: BPGaren {es} Espainian eta {ue} EBn.',
    serieSrc: 'Administrazioek (eta EBko erakundeek) biltzen dituzten zergak eta gizarte-kotizazioak, BPGaren ehunekotan.', fuente: 'Iturria:', fichaCompleta: 'Fitxa osoa, CSV eta JSON',
    paisesH: 'EBko 27 herrialdeak, bi neurriekin',
    paisesNota: 'Espainia {p}. postuan dago zerga-presioan ({t} herrialde){esf}, arrazoi desberdinengatik: ahaleginak gora egiten du errenta txikiagoko herrialdeetan eta behera handiagokoetan.',
    esfNota: ' eta {p}. postuan zerga-ahaleginean ({t} herrialde)', pctPib: 'BPGaren gainean', eurostatUe: 'Eurostat. EB osoa: {v}.', calculoPropio: 'Kalkulu propioa, Eurostaten datuekin.',
    dondeH: 'Nondik datorren bildutakoa', thPartida: 'Kontzeptua', espana: 'Espainia', ue: 'EB',
    dondeSrc: 'Enpresen eta langileen kotizazioek ez dute guztizkoa osatzen: gainerakoa autonomoena, lanik ez dutenena (langabezia) eta egoztutakoena da. «Beste zerga batzuk» zerga-presiora iristeko falta dena da.',
    cunaH: 'Ogasunak soldata batetik eramaten duena', cunaK: 'Zerga-ziria',
    cunaP: 'PFEZ eta kotizazioak (langilearenak eta enpresarenak), prestazioak kenduta, batez besteko soldata duen seme-alabarik gabeko ezkongabe batek enpresari kostatzen dionaren gainean.',
    mediaOcde: 'ELGAren batez bestekoa', puesto: '{p}. postua (guztira {t}).', cunaPaises: '{t} herrialdeak', recibo: 'Kalkulatu zure zerga-ordainagiria',
    recK: 'Zerga Agentziaren bilketa', milM: 'mila milioi €', ult12: 'Azken 12 hilabeteak',
    recT: 'Kudeatzen dituen zerga guztiak, erkidegoei eta udalei lagatzen zaien zatia barne. Kotizaziorik eta foru-ogasunik gabe.',
    esfH: 'Zerga-ahalegina, azalduta',
    esfP: 'Zerga-presioa zatitzen du biztanleko BPGarekin erosahalmenaren parekotasunean, biak EBko batez bestekoarekin alderatuta. Ekonomialari batzuek erabiltzen dute herrialde bakoitzaren errentaren arabera zergak ordaintzeak zenbat «kostatzen» duen esateko.',
    esfStrong: 'Ez du inongo erakundek argitaratzen: guk kalkulatzen dugu Eurostaten datuekin.',
    fK1: 'Zerga-presioa, Espainia zati EB', fK2: 'Biztanleko BPG (EB = 100)', fK3: 'Zerga-ahalegina', criticas: 'Kritikak.', mismos: 'Urte bereko datuekin:',
    bgde: '{bg}: {bge} ({bgp} BPGaren gainean); {de}: {dee} ({dep}).',
    esfSerieH: 'Espainiako zerga-ahalegina (lehen urtea: {d})', esfAria: 'Espainiako zerga-ahalegina, EB = 100, {d}-{a}. Azken datua: {v}.',
    esfSrc: 'Seriea urte honetan hasten da: {d}, webguneak erabiltzen duen biztanleko BPGaren (erosahalmenaren parekotasunean) lehen urtea (Eurostat, tec00114).', fichaCsv: 'Fitxa, CSV eta JSON',
    kVideo: 'Bideoan · {d}', videoAria: 'Bideoa: {t}', descargar: 'Deskargatu bideoa', voz: 'Ahots sintetikoko esataria.', enCastellano: 'Bideoa gaztelaniaz dago.', cifrasA: 'Datuak: {f}', cifrasTit: 'Bideoak data honetara arte argitaratutako datuak jasotzen ditu: {f}', diario: 'Orri honetakoak egunero eguneratzen dira.',
    kInf: 'Azken txostena · {o} · {f}', leer: 'Irakurri artikulua (gaztelaniaz)', enWeb: 'Txostena erakundearen webgunean ({o})',
    masH: 'Zergei buruz gehiago', mas1: 'Zure zerga-ordainagiria: zer ordaintzen duzun eta zertarako den (gaztelaniaz)', mas2: 'Kontu publikoak: zorra, defizita, diru-sarrerak eta gastua',
    mas3: 'PFEZ, BEZ, sozietateen zerga eta zerga berezien bidezko bilketa', mas4: 'Zure udalaren zergak (OHZ, zirkulazioa, obrak)', glosario: 'Glosarioa', mcpT: 'MCP zerbitzarian ere bai', tema: 'gaia',
    ccaa: 'Autonomia-erkidegoka ez dago zerga-presioaren zifra ofizialik: bilketa diru-sarrera egiten den lekuan erregistratzen da, ez ordaintzen duena bizi den lekuan.',
  },
};
