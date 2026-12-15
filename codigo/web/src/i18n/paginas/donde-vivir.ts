// «¿Dónde vivirías mejor?» (/donde-vivir/) en inglés, catalán, gallego y euskera: dirección, rótulos, las doce cosas
// que se pueden pesar y las frases del resultado, que escribe el navegador (scripts/donde-vivir-lengua.ts) con los
// mismos datos y la misma cuenta que en castellano (/donde-vivir/datos.json, lib/donde-vivir.ts). Traducción a mano.
// El alquiler va siempre «según el Índice Inmobiliario Fotocasa» en cada lengua.
import type { Idioma } from '../unidades';

const RUTA: Record<Idioma, string> = { en: 'where-to-live', ca: 'on-viure', gl: 'onde-vivir', eu: 'non-bizi' };
export const dondeVivirHref = (l: Idioma) => `/${l}/${RUTA[l]}/`;
export const pieDondeVivir = (l: Idioma) => ({ href: dondeVivirHref(l), name: DONDE_UI[l].h1 });

/** Cada cosa que se puede pesar: [título, nombre corto, qué se mide, nota]. */
type Cosa = [string, string, string, string?];

export type TextosDonde = {
  niveles: string[];
  cosas: Record<string, Cosa>;
  unidades: Record<string, string>;
  irA: string; cosa1: string; cosaN: string; notaProv: string; notaMuni: string; datoDe: string; datoDeAntiguo: string;
  deComunidad: string; estacion: string; puesto: string;
  zona: string; provUna: string; provN: string; muniUno: string; muniN: string; conTodo: string; ordenadas: string; ordenados: string;
  conCosa1: string; conCosaN: string; encajeEscala: string; fueraUno: string; fueraN: string; ningunoProv: string; ningunoMuni: string;
  soloCom1: string; soloComN: string; y: string;
  fueraProv1: string; fueraProvN: string; fueraMuni1: string; fueraMuniN: string; fueraNota: string; sin: string;
  posicion: string; provinciaDe: string; encajeDe: string; porque: string; verMenos: string; verTodas: string; verTodos: string;
  copiado: string; copiar: string; error: string;
  csvPesos: string; csvFuente: string; csvPropio: string;
};

type Pagina = TextosDonde & {
  title: string; description: string; kicker: string; h1: string; lead: string; estas: string; portada: string; territorios: string;
  panel: string; paso1: string; queComparar: string; provincias: string; municipios: string; soloEn: string; todaEspana: string;
  paso2: string; soloComunidad: string; volver: string; paso3: string; vacio: string; ejemplo: string; csv: string; noscript: string;
  metodoH: string; metodo: string; metodo2: string; tCosa: string; tMide: string; tFuente: string; tProv: string; tMuni: string; noSePesa: string; muniFuente: string;
  datosDe: string; mcpDe: string; comoUsarlo: string; fotocasa: string;
  normal: string; normalTexto: string; soloProv: string; soloProvTexto: string; aemet: string;
};

export const DONDE_UI: Record<Idioma, Pagina> = {
  en: {
    title: 'Where would you live best? Compare provinces and towns by your priorities',
    description: 'Choose how much rent, unemployment, income, pay, crime, healthcare, fibre, air quality or climate matter to you, and rank Spain\'s 52 provinces and its {n} municipalities of more than {m} inhabitants with the latest official data.',
    kicker: 'Tool · Regions', h1: 'Where would you live best?',
    lead: 'Say how much each thing matters to you and the places rank themselves. The website does not say where life is better: there is no list until you choose, and it only ranks with what you choose, with the latest figure from each source and its period.',
    estas: 'You are here', portada: 'Home', territorios: 'Regions',
    panel: 'What matters to you', paso1: 'Where to look', queComparar: 'Which places to compare', provincias: 'Provinces', municipios: 'Large towns', soloEn: 'Only in', todaEspana: 'All of Spain',
    paso2: 'How much it matters', soloComunidad: 'Only published by region: it cannot be weighed between towns.', volver: 'Start again',
    paso3: 'Where it fits', vacio: '<b>Choose at least one thing</b> under “How much it matters” and the places that fit best will appear here, with the reason for each position.',
    ejemplo: 'For example: cheap rent “Most of all”, little unemployment “A lot” and more hours of sun “Somewhat”.', csv: 'CSV',
    noscript: 'This tool needs JavaScript. The data for each province and town is in {t}.',
    metodoH: 'How it is calculated',
    metodo: 'In each thing, each place gets from 0 (the last) to 100 (the first) according to its position among all places of the same level. The fit is the average of those positions, weighted with what you choose (Not at all 0, A little 1, Somewhat 2, A lot 3, Most of all 4). A place missing the figure for something you weigh is left out of the ranking and listed separately. A town never takes the figure of its province or region. It does not say why a place is where it is. “Most of all” counts four times as much as “A little”.',
    metodo2: 'Only like is compared with like: for each thing, the period most places have and the same measure are used. If a place is missing the figure for something you weigh, it is left out of the ranking and shown separately with what it lacks. A town never takes the figure of its province or region: rent is only that of the towns Fotocasa covers, and pay and waiting time for surgery, which are only published by region, are weighed only between provinces. Climate is that of the nearest main AEMET station, excluding mountain ones (for provinces, the one nearest the capital), if it is {km} km away or less; if none that close measures it, the place has no figure. Towns are those with {m} inhabitants or more according to the population register ({n}).',
    tCosa: 'Thing', tMide: 'What is measured', tFuente: 'Source', tProv: 'Provinces', tMuni: 'Towns', noSePesa: 'Not weighed', muniFuente: 'Towns:',
    datosDe: 'The data on this page, with the value, origin and position of each place:', mcpDe: 'The MCP server also gives them with the {t} tool', comoUsarlo: 'how to use it',
    fotocasa: 'Rent is from the Fotocasa Real Estate Index ({f}), with its permission.',
    normal: 'Normals {t}', normalTexto: 'climate normals {t}', soloProv: 'Provinces only', soloProvTexto: 'only by region', aemet: 'AEMET, climate normals',
    niveles: ['Not at all', 'A little', 'Somewhat', 'A lot', 'Most of all'],
    cosas: {
      alquiler: ['Cheaper rent', 'rent', 'advertised rent, € per m² a month, according to the Fotocasa Real Estate Index', 'What adverts ask, not an official figure. Fotocasa only covers some towns: the rest are left out of the ranking if you weigh rent.'],
      comprar: ['Cheaper homes to buy', 'buying', 'appraised value of open-market housing, € per m²', 'What appraisals say; the Ministry only gives it for towns of more than 25,000 inhabitants with enough appraisals.'],
      paro: ['Less unemployment', 'unemployment', 'unemployment rate, % of the labour force', 'For provinces, the quarterly Labour Force Survey; for towns, INE\'s annual estimate (Urban Indicators). They are not mixed.'],
      renta: ['Higher income per person', 'income', 'average net income per person, € a year'],
      sueldo: ['Higher pay', 'pay', 'average gross monthly pay in the main job, for the region', 'The Labour Force Survey only gives it by region: all provinces in a region have the same figure, and it cannot be weighed between towns.'],
      seguridad: ['Less crime', 'crime', 'known criminal offences in 12 months per 1,000 inhabitants'],
      sanidad: ['Shorter wait for surgery', 'wait', 'average days of waiting for non-urgent surgery, for the region', 'The Ministry of Health gives it by region: all provinces in a region have the same figure, and it cannot be weighed between towns.'],
      internet: ['More 1 Gbps fibre', 'fibre', '% of homes that can get 1 Gbps'],
      aire: ['Cleaner air', 'air', 'fine particles PM2.5, µg/m³ annual average', 'Average of the official stations in the place: towns without a station have no figure.'],
      sol: ['More hours of sun', 'sun', 'hours of sunshine a year'],
      invierno: ['Milder winters', 'winter', 'average minimum temperature in January, °C'],
      verano: ['Cooler summers', 'summer', 'average maximum temperature in July, °C'],
    },
    unidades: { alquiler: '€/m²', comprar: '€/m²', paro: '%', renta: '€', sueldo: '€/month', seguridad: 'per 1,000 inhab.', sanidad: 'days', internet: '%', aire: 'µg/m³', sol: 'hours', invierno: '°C', verano: '°C' },
    irA: 'See where it fits ({n})', cosa1: '1 thing', cosaN: '{n} things', notaProv: 'The 52 provinces.', notaMuni: 'The {n} towns of 20,000 inhabitants or more.',
    datoDe: 'Figure for {p}', datoDeAntiguo: 'Figure for {p}, the latest published by the source',
    deComunidad: 'regional figure', estacion: '{n} station', puesto: 'position {p} of {d}',
    zona: ' in {z}', provUna: 'The only province{z} with all figures', provN: 'The {n} provinces{z} with all figures', muniUno: 'The only large town{z} with all figures', muniN: 'The {n} large towns{z} with all figures',
    conTodo: '', ordenadas: 'ranked', ordenados: 'ranked', conCosa1: 'by the thing you have chosen', conCosaN: 'by the {n} things you have chosen', encajeEscala: 'The fit goes from 0 to 100.',
    fueraUno: '1 without some figure is not included (below).', fueraN: '{n} without some figure are not included (below).',
    ningunoProv: 'No place{z} has figures for everything you have chosen. Try removing something.', ningunoMuni: 'No town{z} has figures for everything you have chosen. Try removing something.',
    soloCom1: '{x} does not count between towns: there are only regional figures.', soloComN: '{x} do not count between towns: there are only regional figures.', y: ' and ',
    fueraProv1: '1 province without some figure: it is not in the ranking', fueraProvN: '{n} provinces without some figure: they are not in the ranking',
    fueraMuni1: '1 town without some figure: it is not in the ranking', fueraMuniN: '{n} towns without some figure: they are not in the ranking',
    fueraNota: 'They lack the figure for something you have weighed. It is not filled in with the province\'s or with the average: comparing them with the rest would not be fair.', sin: 'no {x}',
    posicion: '{n}.', provinciaDe: 'province of {p}', encajeDe: 'fit out of 100', porque: 'Why it is here', verMenos: 'See fewer', verTodas: 'See all {n}', verTodos: 'See all {n}',
    copiado: 'Link copied', copiar: 'Copy link', error: 'The data could not be loaded. Try reloading the page.',
    csvPesos: 'Weights', csvFuente: 'Source: How is Spain doing? ({u}), with data from each body.', csvPropio: 'own',
  },
  ca: {
    title: 'On viuries millor? Compara províncies i municipis amb les teves prioritats',
    description: 'Tria quant t\'importa el lloguer, l\'atur, la renda, el sou, els delictes, la sanitat, la fibra, l\'aire o el clima, i ordena les 52 províncies i els {n} municipis de més de {m} habitants amb les últimes dades oficials.',
    kicker: 'Eina · Territoris', h1: 'On viuries millor?',
    lead: 'Digues quant t\'importa cada cosa i els llocs s\'ordenen sols. El web no diu on es viu millor: no hi ha llista fins que tries, i només ordena amb el que tries tu, amb l\'última dada de cada font i el seu període.',
    estas: 'Ets aquí', portada: 'Portada', territorios: 'Territoris',
    panel: 'El que t\'importa', paso1: 'On buscar', queComparar: 'Quins llocs comparar', provincias: 'Províncies', municipios: 'Municipis grans', soloEn: 'Només a', todaEspana: 'Tot Espanya',
    paso2: 'Quant t\'importa', soloComunidad: 'Només es publica per comunitat: entre municipis no es pot pesar.', volver: 'Torna a començar',
    paso3: 'On encaixa', vacio: '<b>Tria almenys una cosa</b> a «Quant t\'importa» i aquí sortiran els llocs que hi encaixen més, amb el perquè de cada lloc.',
    ejemplo: 'Per exemple: lloguer barat «El que més», poc atur «Molt» i més hores de sol «Una mica».', csv: 'CSV',
    noscript: 'Aquesta eina necessita JavaScript. Les dades de cada província i municipi són a {t}.',
    metodoH: 'Com es calcula',
    metodo: 'En cada cosa, cada lloc rep de 0 (l\'últim) a 100 (el primer) segons el seu lloc entre tots els del mateix nivell. L\'encaix és la mitjana d\'aquests llocs ponderada amb el que tries (Gens 0, Poc 1, Una mica 2, Molt 3, El que més 4). Un lloc a qui falta la dada d\'alguna cosa que es pesa no entra en l\'ordre: es diu a part. Un municipi mai no pren la dada de la seva província o comunitat. No diu per què un lloc és on és. «El que més» compta quatre vegades el que «Poc».',
    metodo2: 'Només es compara el que és comparable: en cada cosa val el període que té la majoria dels llocs i la mateixa mesura. Si a un lloc li falta la dada d\'alguna cosa que peses, no entra en l\'ordre: surt a part, amb el que li falta. Un municipi mai no pren la dada de la seva província o comunitat: el lloguer és només el dels municipis que dona Fotocasa, i el sou i l\'espera per operar-se, que només es publiquen per comunitat, es pesen només entre províncies. El clima és el de l\'estació principal de l\'AEMET més propera, sense les de muntanya (a les províncies, la més propera a la capital), si és a {km} km o menys; si no n\'hi ha cap de tan a prop que el mesuri, el lloc no té aquesta dada. Els municipis són els de {m} habitants o més segons el padró ({n}).',
    tCosa: 'Cosa', tMide: 'Què es mesura', tFuente: 'Font', tProv: 'Províncies', tMuni: 'Municipis', noSePesa: 'No es pesa', muniFuente: 'Municipis:',
    datosDe: 'Les dades d\'aquesta pàgina, amb el valor, l\'origen i el lloc de cada lloc:', mcpDe: 'També les dona el servidor MCP amb l\'eina {t}', comoUsarlo: 'com fer-lo servir',
    fotocasa: 'El lloguer és el de l\'Índex Immobiliari Fotocasa ({f}), amb el seu permís.',
    normal: 'Normal {t}', normalTexto: 'valors normals {t}', soloProv: 'Només províncies', soloProvTexto: 'només per comunitat', aemet: 'AEMET, valors climatològics normals',
    niveles: ['Gens', 'Poc', 'Una mica', 'Molt', 'El que més'],
    cosas: {
      alquiler: ['Lloguer més barat', 'lloguer', 'lloguer anunciat, € per m² al mes, segons l\'Índex Immobiliari Fotocasa', 'El que demanen els anuncis, no una dada oficial. Fotocasa només dona alguns municipis: els altres no entren en l\'ordre si peses el lloguer.'],
      comprar: ['Habitatge més barat per comprar', 'compra', 'valor taxat de l\'habitatge lliure, € per m²', 'El que diuen les taxacions; el Ministeri només el dona als municipis de més de 25.000 habitants amb prou taxacions.'],
      paro: ['Menys atur', 'atur', 'taxa d\'atur, % de la població activa', 'A les províncies, l\'EPA del trimestre; als municipis, l\'estimació anual de l\'INE (Indicadors Urbans). No es barregen.'],
      renta: ['Més renda per persona', 'renda', 'renda neta mitjana per persona, € l\'any'],
      sueldo: ['Sous més alts', 'sou', 'salari mitjà brut al mes de la feina principal, de la comunitat', 'L\'EPA només el dona per comunitat: totes les províncies d\'una comunitat tenen el mateix, i entre municipis no es pot pesar.'],
      seguridad: ['Menys delictes', 'delictes', 'infraccions penals conegudes en 12 mesos per 1.000 habitants'],
      sanidad: ['Menys espera per operar-se', 'espera', 'dies d\'espera mitjana per a una operació no urgent, de la comunitat', 'Sanitat el dona per comunitat: totes les províncies d\'una comunitat tenen el mateix, i entre municipis no es pot pesar.'],
      internet: ['Més fibra d\'1 Gbps', 'fibra', '% de llars que poden contractar 1 Gbps'],
      aire: ['Aire més net', 'aire', 'partícules fines PM2,5, µg/m³ de mitjana l\'any', 'Mitjana de les estacions oficials del lloc: els municipis sense estació no tenen dada.'],
      sol: ['Més hores de sol', 'sol', 'hores de sol l\'any'],
      invierno: ['Hiverns més suaus', 'hivern', 'temperatura mínima mitjana de gener, °C'],
      verano: ['Estius més frescos', 'estiu', 'temperatura màxima mitjana de juliol, °C'],
    },
    unidades: { alquiler: '€/m²', comprar: '€/m²', paro: '%', renta: '€', sueldo: '€/mes', seguridad: 'per 1.000 hab.', sanidad: 'dies', internet: '%', aire: 'µg/m³', sol: 'hores', invierno: '°C', verano: '°C' },
    irA: 'Veure on encaixa ({n})', cosa1: '1 cosa', cosaN: '{n} coses', notaProv: 'Les 52 províncies.', notaMuni: 'Els {n} municipis de 20.000 habitants o més.',
    datoDe: 'Dada de {p}', datoDeAntiguo: 'Dada de {p}, l\'última publicada per la font',
    deComunidad: 'dada de la comunitat', estacion: 'estació de {n}', puesto: 'lloc {p} de {d}',
    zona: ' de {z}', provUna: 'L\'única província{z} amb dades de tot', provN: 'Les {n} províncies{z} amb dades de tot', muniUno: 'L\'únic municipi gran{z} amb dades de tot', muniN: 'Els {n} municipis grans{z} amb dades de tot',
    conTodo: '', ordenadas: 'ordenades', ordenados: 'ordenats', conCosa1: 'amb la cosa que has triat', conCosaN: 'amb les {n} coses que has triat', encajeEscala: 'L\'encaix va de 0 a 100.',
    fueraUno: '1 sense alguna dada no hi entra (a sota).', fueraN: '{n} sense alguna dada no hi entren (a sota).',
    ningunoProv: 'Cap lloc{z} no té dades de tot el que has triat. Prova de treure alguna cosa.', ningunoMuni: 'Cap municipi{z} no té dades de tot el que has triat. Prova de treure alguna cosa.',
    soloCom1: '{x} no compta entre municipis: només hi ha dada per comunitat.', soloComN: '{x} no compten entre municipis: només hi ha dada per comunitat.', y: ' i ',
    fueraProv1: '1 província sense alguna dada: no entra en l\'ordre', fueraProvN: '{n} províncies sense alguna dada: no entren en l\'ordre',
    fueraMuni1: '1 municipi sense alguna dada: no entra en l\'ordre', fueraMuniN: '{n} municipis sense alguna dada: no entren en l\'ordre',
    fueraNota: 'Els falta la dada d\'alguna cosa que has pesat. No s\'omple amb la de la província ni amb la mitjana: comparar-los amb els altres no seria just.', sin: 'sense {x}',
    posicion: 'Lloc {n}', provinciaDe: 'província de {p}', encajeDe: 'encaix sobre 100', porque: 'Per què surt aquí', verMenos: 'Veure\'n menys', verTodas: 'Veure les {n}', verTodos: 'Veure els {n}',
    copiado: 'Enllaç copiat', copiar: 'Copia l\'enllaç', error: 'No s\'han pogut carregar les dades. Prova de tornar a carregar la pàgina.',
    csvPesos: 'Pesos', csvFuente: 'Font: Com va Espanya? ({u}), amb les dades de cada organisme.', csvPropio: 'propi',
  },
  gl: {
    title: 'Onde vivirías mellor? Compara provincias e concellos coas túas prioridades',
    description: 'Escolle canto che importa o aluguer, o paro, a renda, o soldo, os delitos, a sanidade, a fibra, o aire ou o clima, e ordena as 52 provincias e os {n} concellos de máis de {m} habitantes cos últimos datos oficiais.',
    kicker: 'Ferramenta · Territorios', h1: 'Onde vivirías mellor?',
    lead: 'Di canto che importa cada cousa e os lugares ordénanse sós. A web non di onde se vive mellor: non hai lista ata que escolles, e só ordena co que escolles ti, co último dato de cada fonte e o seu período.',
    estas: 'Estás aquí', portada: 'Portada', territorios: 'Territorios',
    panel: 'O que che importa', paso1: 'Onde buscar', queComparar: 'Que lugares comparar', provincias: 'Provincias', municipios: 'Concellos grandes', soloEn: 'Só en', todaEspana: 'Toda España',
    paso2: 'Canto che importa', soloComunidad: 'Só se publica por comunidade: entre concellos non se pode pesar.', volver: 'Volver empezar',
    paso3: 'Onde encaixa', vacio: '<b>Escolle polo menos unha cousa</b> en «Canto che importa» e aquí sairán os lugares que máis encaixan, co porqué de cada posto.',
    ejemplo: 'Por exemplo: aluguer barato «O que máis», pouco paro «Moito» e máis horas de sol «Algo».', csv: 'CSV',
    noscript: 'Esta ferramenta necesita JavaScript. Os datos de cada provincia e concello están en {t}.',
    metodoH: 'Como se calcula',
    metodo: 'En cada cousa, cada lugar recibe de 0 (o último) a 100 (o primeiro) segundo o seu posto entre todos os do mesmo nivel. O encaixe é a media deses postos ponderada co que escolles (Nada 0, Pouco 1, Algo 2, Moito 3, O que máis 4). Un lugar ao que lle falta o dato de algo que se pesa non entra na orde: dise á parte. Un concello nunca toma o dato da súa provincia ou comunidade. Non di por que un lugar está onde está. «O que máis» conta catro veces o que «Pouco».',
    metodo2: 'Só se compara o comparable: en cada cousa vale o período que ten a maioría dos lugares e a mesma medida. Se a un lugar lle falta o dato de algo que pesas, non entra na orde: sae á parte, co que lle falta. Un concello nunca toma o dato da súa provincia ou comunidade: o aluguer é só o dos concellos que dá Fotocasa, e o soldo e a espera para operarse, que só se publican por comunidade, pésanse só entre provincias. O clima é o da estación principal da AEMET máis próxima, sen as de montaña (nas provincias, a máis próxima á capital), se está a {km} km ou menos; se non hai ningunha tan preto que o mida, o lugar non ten ese dato. Os concellos son os de {m} habitantes ou máis segundo o padrón ({n}).',
    tCosa: 'Cousa', tMide: 'Que se mide', tFuente: 'Fonte', tProv: 'Provincias', tMuni: 'Concellos', noSePesa: 'Non se pesa', muniFuente: 'Concellos:',
    datosDe: 'Os datos desta páxina, co valor, a orixe e o posto de cada lugar:', mcpDe: 'Tamén os dá o servidor MCP coa ferramenta {t}', comoUsarlo: 'como usalo',
    fotocasa: 'O aluguer é o do Índice Inmobiliario Fotocasa ({f}), co seu permiso.',
    normal: 'Normal {t}', normalTexto: 'valores normais {t}', soloProv: 'Só provincias', soloProvTexto: 'só por comunidade', aemet: 'AEMET, valores climatolóxicos normais',
    niveles: ['Nada', 'Pouco', 'Algo', 'Moito', 'O que máis'],
    cosas: {
      alquiler: ['Aluguer máis barato', 'aluguer', 'aluguer anunciado, € por m² ao mes, segundo o Índice Inmobiliario Fotocasa', 'O que piden os anuncios, non un dato oficial. Fotocasa só dá algúns concellos: os demais non entran na orde se pesas o aluguer.'],
      comprar: ['Vivenda máis barata para mercar', 'compra', 'valor taxado da vivenda libre, € por m²', 'O que din as taxacións; o Ministerio só o dá nos concellos de máis de 25.000 habitantes con abondas taxacións.'],
      paro: ['Menos paro', 'paro', 'taxa de paro, % da poboación activa', 'Nas provincias, a EPA do trimestre; nos concellos, a estimación anual do INE (Indicadores Urbanos). Non se mesturan.'],
      renta: ['Máis renda por persoa', 'renda', 'renda neta media por persoa, € ao ano'],
      sueldo: ['Soldos máis altos', 'soldo', 'salario medio bruto ao mes do emprego principal, da comunidade', 'A EPA só o dá por comunidade: todas as provincias dunha comunidade teñen o mesmo, e entre concellos non se pode pesar.'],
      seguridad: ['Menos delitos', 'delitos', 'infraccións penais coñecidas en 12 meses por 1.000 habitantes'],
      sanidad: ['Menos espera para operarse', 'espera', 'días de espera media para unha operación non urxente, da comunidade', 'Sanidade dáo por comunidade: todas as provincias dunha comunidade teñen o mesmo, e entre concellos non se pode pesar.'],
      internet: ['Máis fibra de 1 Gbps', 'fibra', '% de fogares que poden contratar 1 Gbps'],
      aire: ['Aire máis limpo', 'aire', 'partículas finas PM2,5, µg/m³ de media ao ano', 'Media das estacións oficiais do lugar: os concellos sen estación non teñen dato.'],
      sol: ['Máis horas de sol', 'sol', 'horas de sol ao ano'],
      invierno: ['Invernos máis suaves', 'inverno', 'temperatura mínima media de xaneiro, °C'],
      verano: ['Veráns máis frescos', 'verán', 'temperatura máxima media de xullo, °C'],
    },
    unidades: { alquiler: '€/m²', comprar: '€/m²', paro: '%', renta: '€', sueldo: '€/mes', seguridad: 'por 1.000 hab.', sanidad: 'días', internet: '%', aire: 'µg/m³', sol: 'horas', invierno: '°C', verano: '°C' },
    irA: 'Ver onde encaixa ({n})', cosa1: '1 cousa', cosaN: '{n} cousas', notaProv: 'As 52 provincias.', notaMuni: 'Os {n} concellos de 20.000 habitantes ou máis.',
    datoDe: 'Dato de {p}', datoDeAntiguo: 'Dato de {p}, o último publicado pola fonte',
    deComunidad: 'dato da comunidade', estacion: 'estación de {n}', puesto: 'posto {p} de {d}',
    zona: ' de {z}', provUna: 'A única provincia{z} con datos de todo', provN: 'As {n} provincias{z} con datos de todo', muniUno: 'O único concello grande{z} con datos de todo', muniN: 'Os {n} concellos grandes{z} con datos de todo',
    conTodo: '', ordenadas: 'ordenadas', ordenados: 'ordenados', conCosa1: 'coa cousa que escolliches', conCosaN: 'coas {n} cousas que escolliches', encajeEscala: 'O encaixe vai de 0 a 100.',
    fueraUno: '1 sen algún dato non entra (abaixo).', fueraN: '{n} sen algún dato non entran (abaixo).',
    ningunoProv: 'Ningún lugar{z} ten datos de todo o que escolliches. Proba a quitar algunha cousa.', ningunoMuni: 'Ningún concello{z} ten datos de todo o que escolliches. Proba a quitar algunha cousa.',
    soloCom1: '{x} non conta entre concellos: só hai dato por comunidade.', soloComN: '{x} non contan entre concellos: só hai dato por comunidade.', y: ' e ',
    fueraProv1: '1 provincia sen algún dato: non entra na orde', fueraProvN: '{n} provincias sen algún dato: non entran na orde',
    fueraMuni1: '1 concello sen algún dato: non entra na orde', fueraMuniN: '{n} concellos sen algún dato: non entran na orde',
    fueraNota: 'Fáltalles o dato de algo que pesaches. Non se enche co da provincia nin coa media: comparalos cos demais non sería xusto.', sin: 'sen {x}',
    posicion: '{n}.º', provinciaDe: 'provincia de {p}', encajeDe: 'encaixe sobre 100', porque: 'Por que sae aquí', verMenos: 'Ver menos', verTodas: 'Ver as {n}', verTodos: 'Ver os {n}',
    copiado: 'Ligazón copiada', copiar: 'Copiar ligazón', error: 'Non se puideron cargar os datos. Proba a recargar a páxina.',
    csvPesos: 'Pesos', csvFuente: 'Fonte: Como vai España? ({u}), cos datos de cada organismo.', csvPropio: 'propio',
  },
  eu: {
    title: 'Non biziko zinateke hobeto? Alderatu probintziak eta udalerriak zure lehentasunekin',
    description: 'Aukeratu zenbat axola zaizun alokairua, langabezia, errenta, soldata, delituak, osasuna, zuntza, airea edo klima, eta ordenatu 52 probintziak eta {m} biztanletik gorako {n} udalerriak azken datu ofizialekin.',
    kicker: 'Tresna · Lurraldeak', h1: 'Non biziko zinateke hobeto?',
    lead: 'Esan zenbat axola zaizun gauza bakoitza eta lekuak berez ordenatzen dira. Webguneak ez du esaten non bizi den hobeto: ez dago zerrendarik aukeratu arte, eta zuk aukeratzen duzunarekin baino ez du ordenatzen, iturri bakoitzaren azken datuarekin eta bere aldiarekin.',
    estas: 'Hemen zaude', portada: 'Hasiera', territorios: 'Lurraldeak',
    panel: 'Axola zaizuna', paso1: 'Non bilatu', queComparar: 'Zein leku alderatu', provincias: 'Probintziak', municipios: 'Udalerri handiak', soloEn: 'Hemen bakarrik', todaEspana: 'Espainia osoa',
    paso2: 'Zenbat axola zaizun', soloComunidad: 'Erkidegoka baino ez da argitaratzen: udalerrien artean ezin da haztatu.', volver: 'Hasi berriro',
    paso3: 'Non egokitzen den', vacio: '<b>Aukeratu gutxienez gauza bat</b> «Zenbat axola zaizun» atalean, eta hemen agertuko dira hobekien egokitzen diren lekuak, toki bakoitzaren zergatiarekin.',
    ejemplo: 'Adibidez: alokairu merkea «Gehien», langabezia gutxi «Asko» eta eguzki-ordu gehiago «Zertxobait».', csv: 'CSV',
    noscript: 'Tresna honek JavaScript behar du. Probintzia eta udalerri bakoitzaren datuak hemen daude: {t}.',
    metodoH: 'Nola kalkulatzen den',
    metodo: 'Gauza bakoitzean, leku bakoitzak 0 (azkena) eta 100 (lehena) arteko balioa jasotzen du, maila bereko leku guztien artean duen tokiaren arabera. Egokitzapena toki horien batez bestekoa da, zuk aukeratzen duzunarekin haztatuta (Ezer ez 0, Gutxi 1, Zertxobait 2, Asko 3, Gehien 4). Haztatzen den zerbaiten datua falta zaion lekua ez da ordenan sartzen: aparte esaten da. Udalerri batek ez du inoiz bere probintziaren edo erkidegoaren datua hartzen. Ez du esaten zergatik dagoen leku bat dagoen tokian. «Gehien»-ek «Gutxi»-k baino lau aldiz gehiago balio du.',
    metodo2: 'Alderagarria dena baino ez da alderatzen: gauza bakoitzean, leku gehienek duten aldia eta neurri bera hartzen dira. Haztatzen duzun zerbaiten datua falta bazaio leku bati, ez da ordenan sartzen: aparte ateratzen da, falta zaionarekin. Udalerri batek ez du inoiz bere probintziaren edo erkidegoaren datua hartzen: alokairua Fotocasak ematen dituen udalerriena baino ez da, eta soldata eta ebakuntzarako itxaronaldia, erkidegoka baino argitaratzen ez direnak, probintzien artean baino ez dira haztatzen. Klima AEMETen estazio nagusi hurbilenarena da, mendikoak kanpo (probintzietan, hiriburutik hurbilena), {km} km edo gutxiagora badago; hain hurbil hori neurtzen duen estaziorik ez badago, lekuak ez du datu hori. Udalerriak erroldaren arabera {m} biztanle edo gehiago dituztenak dira ({n}).',
    tCosa: 'Gauza', tMide: 'Zer neurtzen den', tFuente: 'Iturria', tProv: 'Probintziak', tMuni: 'Udalerriak', noSePesa: 'Ez da haztatzen', muniFuente: 'Udalerriak:',
    datosDe: 'Orri honetako datuak, leku bakoitzaren balioarekin, jatorriarekin eta tokiarekin:', mcpDe: 'MCP zerbitzariak ere ematen ditu, {t} tresnarekin', comoUsarlo: 'nola erabili',
    fotocasa: 'Alokairua Fotocasa Higiezinen Indizearen arabera da ({f}), haren baimenarekin.',
    normal: '{t} normala', normalTexto: '{t} balio normalak', soloProv: 'Probintziak soilik', soloProvTexto: 'erkidegoka soilik', aemet: 'AEMET, balio klimatologiko normalak',
    niveles: ['Ezer ez', 'Gutxi', 'Zertxobait', 'Asko', 'Gehien'],
    cosas: {
      alquiler: ['Alokairu merkeagoa', 'alokairua', 'iragarritako alokairua, € m²-ko hilean, Fotocasa Higiezinen Indizearen arabera', 'Iragarkiek eskatzen dutena, ez datu ofiziala. Fotocasak udalerri batzuk baino ez ditu ematen: gainerakoak ez dira ordenan sartzen alokairua haztatzen baduzu.'],
      comprar: ['Erosteko etxebizitza merkeagoa', 'erosketa', 'etxebizitza libreen tasazio-balioa, € m²-ko', 'Tasazioek diotena; Ministerioak 25.000 biztanletik gorako eta tasazio nahikoa duten udalerrietan baino ez du ematen.'],
      paro: ['Langabezia gutxiago', 'langabezia', 'langabezia-tasa, biztanleria aktiboaren %', 'Probintzietan, hiruhilekoko BJA; udalerrietan, INEren urteko estimazioa (Hiri Adierazleak). Ez dira nahasten.'],
      renta: ['Pertsonako errenta handiagoa', 'errenta', 'pertsonako batez besteko errenta garbia, € urtean'],
      sueldo: ['Soldata altuagoak', 'soldata', 'lan nagusiko hileko batez besteko soldata gordina, erkidegoarena', 'BJAk erkidegoka baino ez du ematen: erkidego bateko probintzia guztiek berdina dute, eta udalerrien artean ezin da haztatu.'],
      seguridad: ['Delitu gutxiago', 'delituak', '12 hilabetean ezagututako arau-hauste penalak 1.000 biztanleko'],
      sanidad: ['Ebakuntzarako itxaronaldi laburragoa', 'itxaronaldia', 'premiazkoa ez den ebakuntza baterako batez besteko itxaron-egunak, erkidegoarenak', 'Osasun Ministerioak erkidegoka ematen du: erkidego bateko probintzia guztiek berdina dute, eta udalerrien artean ezin da haztatu.'],
      internet: ['1 Gbps-ko zuntz gehiago', 'zuntza', '1 Gbps kontrata dezaketen etxeen %'],
      aire: ['Aire garbiagoa', 'airea', 'PM2,5 partikula finak, µg/m³, urteko batez bestekoa', 'Lekuko estazio ofizialen batez bestekoa: estaziorik gabeko udalerriek ez dute daturik.'],
      sol: ['Eguzki-ordu gehiago', 'eguzkia', 'urteko eguzki-orduak'],
      invierno: ['Negu epelagoak', 'negua', 'urtarrileko batez besteko tenperatura minimoa, °C'],
      verano: ['Uda freskoagoak', 'uda', 'uztaileko batez besteko tenperatura maximoa, °C'],
    },
    unidades: { alquiler: '€/m²', comprar: '€/m²', paro: '%', renta: '€', sueldo: '€/hilean', seguridad: '1.000 biz.', sanidad: 'egun', internet: '%', aire: 'µg/m³', sol: 'ordu', invierno: '°C', verano: '°C' },
    irA: 'Ikusi non egokitzen den ({n})', cosa1: 'gauza 1', cosaN: '{n} gauza', notaProv: '52 probintziak.', notaMuni: '20.000 biztanle edo gehiagoko {n} udalerriak.',
    datoDe: 'Datua: {p}', datoDeAntiguo: 'Datua: {p} (iturriak argitaratutako azkena)',
    deComunidad: 'erkidegoaren datua', estacion: 'estazioa: {n}', puesto: '{d} artean, {p}. tokia',
    zona: ' ({z})', provUna: 'Datu guztiak dituen probintzia bakarra{z}', provN: 'Datu guztiak dituzten {n} probintziak{z}', muniUno: 'Datu guztiak dituen udalerri handi bakarra{z}', muniN: 'Datu guztiak dituzten {n} udalerri handiak{z}',
    conTodo: '', ordenadas: 'ordenatuta', ordenados: 'ordenatuta', conCosa1: 'aukeratu duzun gauzarekin', conCosaN: 'aukeratu dituzun {n} gauzekin', encajeEscala: 'Egokitzapena 0 eta 100 artekoa da.',
    fueraUno: 'Daturen bat falta zaion 1 ez da sartzen (behean).', fueraN: 'Daturen bat falta zaien {n} ez dira sartzen (behean).',
    ningunoProv: 'Ez dago aukeratu duzun guztiaren datuak dituen lekurik{z}. Saiatu zerbait kentzen.', ningunoMuni: 'Ez dago aukeratu duzun guztiaren datuak dituen udalerririk{z}. Saiatu zerbait kentzen.',
    soloCom1: 'Udalerrien artean ez da kontuan hartzen: {x} (erkidegoko datua baino ez dago).', soloComN: 'Udalerrien artean ez dira kontuan hartzen: {x} (erkidegoko datua baino ez dago).', y: ' eta ',
    fueraProv1: 'Daturen bat falta zaion probintzia 1: ez da ordenan sartzen', fueraProvN: 'Daturen bat falta zaien {n} probintzia: ez dira ordenan sartzen',
    fueraMuni1: 'Daturen bat falta zaion udalerri 1: ez da ordenan sartzen', fueraMuniN: 'Daturen bat falta zaien {n} udalerri: ez dira ordenan sartzen',
    fueraNota: 'Haztatu duzun zerbaiten datua falta zaie. Ez da betetzen probintziarenarekin ezta batez bestekoarekin ere: besteekin alderatzea ez litzateke bidezkoa.', sin: 'gabe: {x}',
    posicion: '{n}.', provinciaDe: 'probintzia: {p}', encajeDe: 'egokitzapena, 100etik', porque: 'Zergatik dagoen hemen', verMenos: 'Ikusi gutxiago', verTodas: 'Ikusi guztiak ({n})', verTodos: 'Ikusi guztiak ({n})',
    copiado: 'Esteka kopiatuta', copiar: 'Kopiatu esteka', error: 'Ezin izan dira datuak kargatu. Saiatu orria berriro kargatzen.',
    csvPesos: 'Pisuak', csvFuente: 'Iturria: Nola dabil Espainia? ({u}), erakunde bakoitzaren datuekin.', csvPropio: 'berea',
  },
};

/** Lo que necesita el navegador, sin los rótulos fijos de la página. */
export function textosDonde(l: Idioma): TextosDonde {
  const { title, description, kicker, h1, lead, estas, portada, territorios, panel, paso1, queComparar, provincias, municipios, soloEn, todaEspana, paso2, soloComunidad, volver, paso3, vacio, ejemplo, csv, noscript, metodoH, metodo, metodo2, tCosa, tMide, tFuente, tProv, tMuni, noSePesa, muniFuente, datosDe, mcpDe, comoUsarlo, fotocasa, normal, normalTexto, soloProv, soloProvTexto, aemet, ...T } = DONDE_UI[l];
  return T;
}
