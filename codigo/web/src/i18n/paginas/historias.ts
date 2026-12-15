// «Historias con datos» en inglés, catalán, gallego y euskera: rutas, los textos de cada dato (por el id de su indicador),
// los temas (por el id de la historia) y las frases de la página. Las cuentas son las de lib/historias.ts.
// Una historia o un dato nuevo sin traducir hace fallar la prueba de traducciones (también las que aún no se publican).
import type { Idioma } from '../unidades';

export const RUTA_HISTORIAS: Record<Idioma, string> = { en: 'data-stories', ca: 'histories-amb-dades', gl: 'historias-con-datos', eu: 'datu-istorioak' };
export const historiasHref = (l: Idioma, id?: string) => `/${l}/${RUTA_HISTORIAS[l]}/${id ? `${id}/` : ''}`;

/**
 * Lo que dice cada dato en la lengua. corto: sujeto del titular («la renta», «income»); g: su género en catalán y gallego;
 * mas: las ciudades del lado alto cuando el dato va en horizontal («de más renta», «with higher income», «errenta
 * handiagoko [hirietan]»); de: nombre corto para «la mediana de…»; laMas/laMenos: la ciudad de cada extremo; eje: rótulo
 * del eje; nota: aclaración de método, nunca una causa.
 */
export type EjeL = { corto: string; g?: 'm' | 'f'; mas?: string; de: string; laMas: string; laMenos: string; eje: string; nota?: string };

const CONPREL: Record<Idioma, string> = {
  en: 'Council accounts are the year’s settled accounts (Ministry of Finance), divided by the number of registered residents.',
  ca: "Els comptes de l'ajuntament són els liquidats de l'any (Ministeri d'Hisenda), dividits entre els habitants empadronats.",
  gl: 'As contas do concello son as liquidadas do ano (Ministerio de Facenda), divididas entre os habitantes empadroados.',
  eu: 'Udalaren kontuak urteko likidatutakoak dira (Ogasun Ministerioa), erroldatutako biztanleen artean zatituta.',
};

export const EJES_HISTORIAS: Record<string, Record<Idioma, EjeL>> = {
  'edad-media': {
    en: { corto: 'average age', mas: 'with an older population', de: 'average age', laMas: 'The city with the oldest population', laMenos: 'the youngest', eje: 'Average age, in years' },
    ca: { corto: "l'edat mitjana", g: 'f', mas: 'de més edat', de: 'edat', laMas: 'La de més edat mitjana', laMenos: 'la més jove', eje: 'Edat mitjana, en anys' },
    gl: { corto: 'a idade media', g: 'f', mas: 'de máis idade', de: 'idade', laMas: 'A de máis idade media', laMenos: 'a máis nova', eje: 'Idade media, en anos' },
    eu: { corto: 'batez besteko adina', mas: 'adin handiagoko', de: 'adina', laMas: 'Batez besteko adin handiena duen hiria', laMenos: 'Gazteena', eje: 'Batez besteko adina, urtetan' },
  },
  'renta-media': {
    en: { corto: 'income', mas: 'with higher income', de: 'income', laMas: 'The city with the highest income per person', laMenos: 'the lowest', eje: 'Income per person, in €', nota: 'Income is the average per person in the municipality, which says nothing about how it is shared out within it.' },
    ca: { corto: 'la renda', g: 'f', mas: 'de més renda', de: 'renda', laMas: 'La de més renda per persona', laMenos: 'la de menys', eje: 'Renda per persona, en €', nota: "La renda és la mitjana per persona del municipi, que no diu com es reparteix dins d'aquest." },
    gl: { corto: 'a renda', g: 'f', mas: 'de máis renda', de: 'renda', laMas: 'A de máis renda por persoa', laMenos: 'a de menos', eje: 'Renda por persoa, en €', nota: 'A renda é a media por persoa do concello, que non di como se reparte dentro del.' },
    eu: { corto: 'errenta', mas: 'errenta handiagoko', de: 'errenta', laMas: 'Biztanleko errenta handiena duen hiria', laMenos: 'Txikiena duena', eje: 'Biztanleko errenta, eurotan', nota: 'Errenta udalerriko biztanleko batez bestekoa da, eta ez du esaten nola banatzen den udalerriaren barruan.' },
  },
  'tasa-paro-municipios': {
    en: { corto: 'the unemployment rate', mas: 'with more unemployment', de: 'unemployment', laMas: 'The city with the most unemployment', laMenos: 'the least', eje: 'Unemployment rate, in %', nota: 'The unemployment rate is the INE’s annual estimate for large municipalities (Urban Indicators), not monthly registered unemployment.' },
    ca: { corto: "la taxa d'atur", g: 'f', mas: "de més atur", de: 'atur', laMas: "La de més atur", laMenos: 'la de menys', eje: "Taxa d'atur, en %", nota: "La taxa d'atur és l'estimació anual de l'INE per als municipis grans (Indicadors Urbans), no l'atur registrat de cada mes." },
    gl: { corto: 'a taxa de paro', g: 'f', mas: 'de máis paro', de: 'paro', laMas: 'A de máis paro', laMenos: 'a de menos', eje: 'Taxa de paro, en %', nota: 'A taxa de paro é a estimación anual do INE para os concellos grandes (Indicadores Urbanos), non o paro rexistrado de cada mes.' },
    eu: { corto: 'langabezia-tasa', mas: 'langabezia handiagoko', de: 'langabezia', laMas: 'Langabezia handiena duen hiria', laMenos: 'Txikiena duena', eje: 'Langabezia-tasa, ehunekotan', nota: 'Langabezia-tasa INEk udalerri handietarako egiten duen urteko estimazioa da (Hiri Adierazleak), ez hilero erregistratutako langabezia.' },
  },
  'esperanza-vida': {
    en: { corto: 'life expectancy', de: 'life expectancy', laMas: 'The city with the longest life expectancy', laMenos: 'the shortest', eje: 'Life expectancy at birth, in years' },
    ca: { corto: "l'esperança de vida", g: 'f', de: 'esperança de vida', laMas: "La de més esperança de vida", laMenos: 'la de menys', eje: "Esperança de vida en néixer, en anys" },
    gl: { corto: 'a esperanza de vida', g: 'f', de: 'esperanza de vida', laMas: 'A de maior esperanza de vida', laMenos: 'a de menor', eje: 'Esperanza de vida ao nacer, en anos' },
    eu: { corto: 'bizi-itxaropena', de: 'bizi-itxaropena', laMas: 'Bizi-itxaropen luzeena duen hiria', laMenos: 'Laburrena duena', eje: 'Jaiotzean bizi-itxaropena, urtetan' },
  },
  'precio-vivienda-m2': {
    en: { corto: 'the price of housing', mas: 'with more expensive housing', de: 'house price', laMas: 'The city with the most expensive housing', laMenos: 'the cheapest', eje: 'Price of housing, in € per square metre', nota: 'The price of housing is the average appraised value of open-market housing per square metre, which the Ministry of Housing only gives for municipalities of more than 25,000 inhabitants.' },
    ca: { corto: "el preu de l'habitatge", g: 'm', mas: "d'habitatge més car", de: "preu de l'habitatge", laMas: "La d'habitatge més car", laMenos: "la d'habitatge més barat", eje: "Preu de l'habitatge, en € per metre quadrat", nota: "El preu de l'habitatge és el valor taxat mitjà de l'habitatge lliure per metre quadrat, que el Ministeri d'Habitatge només dona en els municipis de més de 25.000 habitants." },
    gl: { corto: 'o prezo da vivenda', g: 'm', mas: 'de vivenda máis cara', de: 'prezo da vivenda', laMas: 'A de vivenda máis cara', laMenos: 'a de vivenda máis barata', eje: 'Prezo da vivenda, en € por metro cadrado', nota: 'O prezo da vivenda é o valor taxado medio da vivenda libre por metro cadrado, que o Ministerio de Vivenda só dá nos concellos de máis de 25.000 habitantes.' },
    eu: { corto: 'etxebizitzaren prezioa', mas: 'etxebizitza garestiagoko', de: 'etxebizitzaren prezioa', laMas: 'Etxebizitza garestiena duen hiria', laMenos: 'Merkeena duena', eje: 'Etxebizitzaren prezioa, euro metro koadroko', nota: 'Etxebizitzaren prezioa etxebizitza libreko metro koadroko batez besteko tasazio-balioa da; Etxebizitza Ministerioak 25.000 biztanletik gorako udalerrietan bakarrik ematen du.' },
  },
  'gini-renta': {
    en: { corto: 'income inequality', de: 'inequality', laMas: 'The most unequal city', laMenos: 'the least unequal', eje: 'Income inequality (Gini index, from 0 to 100)', nota: 'The Gini index goes from 0, if everyone had the same income, to 100, if a single person had all of it.' },
    ca: { corto: 'la desigualtat de renda', g: 'f', de: 'desigualtat', laMas: 'La més desigual', laMenos: 'la menys desigual', eje: "Desigualtat de renda (índex de Gini, de 0 a 100)", nota: "L'índex de Gini va de 0, si tothom tingués la mateixa renda, a 100, si una sola persona la tingués tota." },
    gl: { corto: 'a desigualdade de renda', g: 'f', de: 'desigualdade', laMas: 'A máis desigual', laMenos: 'a menos desigual', eje: 'Desigualdade de renda (índice de Gini, de 0 a 100)', nota: 'O índice de Gini vai de 0, se todos tivesen a mesma renda, a 100, se unha soa persoa a tivese toda.' },
    eu: { corto: 'errenta-desberdintasuna', de: 'desberdintasuna', laMas: 'Desberdinena den hiria', laMenos: 'Desberdintasun txikiena duena', eje: 'Errenta-desberdintasuna (Gini indizea, 0-100)', nota: 'Gini indizea 0 da denek errenta bera balute, eta 100 pertsona bakar batek errenta osoa balu.' },
  },
  'viviendas-turisticas-pct': {
    en: { corto: 'the share of tourist flats', mas: 'with more tourist flats', de: 'tourist flats', laMas: 'The city with the most tourist flats', laMenos: 'the fewest', eje: 'Tourist flats, as % of homes', nota: 'Tourist flats are those advertised on the large platforms, out of all homes in the 2021 Census (INE experimental statistics).' },
    ca: { corto: 'el pes dels pisos turístics', g: 'm', mas: 'de més pisos turístics', de: 'pisos turístics', laMas: 'La de més pisos turístics', laMenos: 'la de menys', eje: 'Habitatges turístics, en % dels habitatges', nota: "Els habitatges turístics són els que s'anuncien a les grans plataformes, sobre el total d'habitatges del Cens del 2021 (estadística experimental de l'INE)." },
    gl: { corto: 'o peso dos pisos turísticos', g: 'm', mas: 'de máis pisos turísticos', de: 'pisos turísticos', laMas: 'A de máis pisos turísticos', laMenos: 'a de menos', eje: 'Vivendas turísticas, en % das vivendas', nota: 'As vivendas turísticas son as que se anuncian nas grandes plataformas, sobre o total de vivendas do Censo de 2021 (estatística experimental do INE).' },
    eu: { corto: 'etxebizitza turistikoen pisua', mas: 'etxebizitza turistiko gehiagoko', de: 'etxebizitza turistikoak', laMas: 'Etxebizitza turistiko gehien dituen hiria', laMenos: 'Gutxien dituena', eje: 'Etxebizitza turistikoak, etxebizitzen ehunekotan', nota: 'Etxebizitza turistikoak plataforma handietan iragartzen direnak dira, 2021eko Erroldako etxebizitza guztien gainean (INEren estatistika esperimentala).' },
  },
  'criminalidad-tasa': {
    en: { corto: 'crime', de: 'crime', laMas: 'The city with the most criminal offences per resident', laMenos: 'the fewest', eje: 'Criminal offences per 1,000 inhabitants', nota: 'Criminal offences are those known to the police in the last twelve months; they are counted where they happen and divided by the number of registered residents.' },
    ca: { corto: 'la criminalitat', g: 'f', de: 'criminalitat', laMas: 'La de més infraccions penals per habitant', laMenos: 'la de menys', eje: 'Infraccions penals per cada 1.000 habitants', nota: "Les infraccions penals són les conegudes per la policia en els últims dotze mesos; es compten on passen i es divideixen entre els habitants empadronats." },
    gl: { corto: 'a criminalidade', g: 'f', de: 'criminalidade', laMas: 'A de máis infraccións penais por habitante', laMenos: 'a de menos', eje: 'Infraccións penais por cada 1.000 habitantes', nota: 'As infraccións penais son as coñecidas pola policía nos últimos doce meses; cóntanse onde ocorren e divídense entre os habitantes empadroados.' },
    eu: { corto: 'kriminalitatea', de: 'kriminalitatea', laMas: 'Biztanleko arau-hauste penal gehien dituen hiria', laMenos: 'Gutxien dituena', eje: 'Arau-hauste penalak 1.000 biztanleko', nota: 'Arau-hauste penalak poliziak azken hamabi hilabeteetan ezagututakoak dira; gertatzen diren lekuan zenbatzen dira eta erroldatutako biztanleen artean zatitzen dira.' },
  },
  'ayto-impuestos-habitante': {
    en: { corto: 'council tax revenue per resident', de: 'council taxes', laMas: 'The city that collects the most per resident', laMenos: 'the one that collects the least', eje: 'Council taxes and fees per resident, in €', nota: CONPREL.en },
    ca: { corto: 'la recaptació municipal per habitant', g: 'f', de: 'impostos municipals', laMas: 'La que més recapta per habitant', laMenos: 'la que menys', eje: "Impostos i taxes de l'ajuntament per habitant, en €", nota: CONPREL.ca },
    gl: { corto: 'a recadación municipal por habitante', g: 'f', de: 'impostos municipais', laMas: 'A que máis recada por habitante', laMenos: 'a que menos', eje: 'Impostos e taxas do concello por habitante, en €', nota: CONPREL.gl },
    eu: { corto: 'udalaren biztanleko bilketa', de: 'udal-zergak', laMas: 'Biztanleko gehien biltzen duen hiria', laMenos: 'Gutxien biltzen duena', eje: 'Udalaren zergak eta tasak biztanleko, eurotan', nota: CONPREL.eu },
  },
  'ayto-gasto-social-habitante': {
    en: { corto: 'council social spending', de: 'social spending', laMas: 'The city with the most social spending per resident', laMenos: 'the least', eje: 'Council social spending per resident, in €', nota: CONPREL.en },
    ca: { corto: "la despesa social de l'ajuntament", g: 'f', de: 'despesa social', laMas: 'La de més despesa social per habitant', laMenos: 'la de menys', eje: "Despesa social de l'ajuntament per habitant, en €", nota: CONPREL.ca },
    gl: { corto: 'o gasto social do concello', g: 'm', de: 'gasto social', laMas: 'A de máis gasto social por habitante', laMenos: 'a de menos', eje: 'Gasto social do concello por habitante, en €', nota: CONPREL.gl },
    eu: { corto: 'udalaren gizarte-gastua', de: 'gizarte-gastua', laMas: 'Biztanleko gizarte-gastu handiena duen hiria', laMenos: 'Txikiena duena', eje: 'Udalaren gizarte-gastua biztanleko, eurotan', nota: CONPREL.eu },
  },
  'ibi-tipo-urbana': {
    en: { corto: 'the IBI property tax rate', de: 'IBI rate', laMas: 'The city with the highest IBI rate', laMenos: 'the lowest', eje: 'Urban IBI rate, as % of the cadastral value', nota: 'The IBI rate is the percentage of the cadastral value set by each council; the bill for each home also depends on that value.' },
    ca: { corto: "el tipus de l'IBI", g: 'm', de: "tipus de l'IBI", laMas: "La de tipus de l'IBI més alt", laMenos: 'la de tipus més baix', eje: "Tipus de l'IBI urbà, en % del valor cadastral", nota: "El tipus de l'IBI és el percentatge del valor cadastral que fixa cada ajuntament; el rebut de cada casa depèn també d'aquest valor." },
    gl: { corto: 'o tipo do IBI', g: 'm', de: 'tipo do IBI', laMas: 'A de tipo do IBI máis alto', laMenos: 'a de tipo máis baixo', eje: 'Tipo do IBI urbano, en % do valor catastral', nota: 'O tipo do IBI é a porcentaxe do valor catastral que fixa cada concello; o recibo de cada casa depende tamén dese valor.' },
    eu: { corto: 'OHZren tasa', de: 'OHZren tasa', laMas: 'OHZren tasa altuena duen hiria', laMenos: 'Baxuena duena', eje: 'Hiri-lurreko OHZren tasa, katastro-balioaren ehunekotan', nota: 'OHZren tasa udal bakoitzak finkatzen duen katastro-balioaren ehunekoa da; etxe bakoitzaren ordainagiria balio horren araberakoa ere bada.' },
  },
  'ayto-deuda-habitante': {
    en: { corto: 'council debt per resident', de: 'council debt', laMas: 'The city with the most council debt per resident', laMenos: 'the least', eje: 'Council debt per resident, in €', nota: 'Debt is the outstanding debt at 31 December published by the Ministry of Finance, divided by the number of registered residents.' },
    ca: { corto: "el deute de l'ajuntament per habitant", g: 'm', de: 'deute municipal', laMas: 'La de més deute municipal per habitant', laMenos: 'la de menys', eje: "Deute de l'ajuntament per habitant, en €", nota: "El deute és el viu a 31 de desembre que publica el Ministeri d'Hisenda, dividit entre els habitants empadronats." },
    gl: { corto: 'a débeda do concello por habitante', g: 'f', de: 'débeda municipal', laMas: 'A de máis débeda municipal por habitante', laMenos: 'a de menos', eje: 'Débeda do concello por habitante, en €', nota: 'A débeda é a viva a 31 de decembro que publica o Ministerio de Facenda, dividida entre os habitantes empadroados.' },
    eu: { corto: 'udalaren biztanleko zorra', de: 'udal-zorra', laMas: 'Biztanleko udal-zor handiena duen hiria', laMenos: 'Txikiena duena', eje: 'Udalaren zorra biztanleko, eurotan', nota: 'Zorra Ogasun Ministerioak argitaratzen duen abenduaren 31ko zor bizia da, erroldatutako biztanleen artean zatituta.' },
  },
  'viviendas-vacias-pct': {
    en: { corto: 'the share of empty homes', de: 'empty homes', laMas: 'The city with the most empty homes', laMenos: 'the fewest', eje: 'Empty homes, as % of homes', nota: 'Empty homes are those in the 2021 Census with no electricity use, or use so low that nobody is considered to live there; it is the latest census published by the INE.' },
    ca: { corto: 'el pes dels habitatges buits', g: 'm', de: 'habitatges buits', laMas: 'La de més habitatges buits', laMenos: 'la de menys', eje: 'Habitatges buits, en % dels habitatges', nota: "Els habitatges buits són els del Cens del 2021 sense consum de llum o amb un consum tan baix que es considera que no hi viu ningú; és l'últim cens que ha publicat l'INE." },
    gl: { corto: 'o peso das vivendas baleiras', g: 'm', de: 'vivendas baleiras', laMas: 'A de máis vivendas baleiras', laMenos: 'a de menos', eje: 'Vivendas baleiras, en % das vivendas', nota: 'As vivendas baleiras son as do Censo de 2021 sen consumo de luz ou cun consumo tan baixo que se considera que non vive ninguén; é o último censo que publicou o INE.' },
    eu: { corto: 'etxebizitza hutsen pisua', de: 'etxebizitza hutsak', laMas: 'Etxebizitza huts gehien dituen hiria', laMenos: 'Gutxien dituena', eje: 'Etxebizitza hutsak, etxebizitzen ehunekotan', nota: 'Etxebizitza hutsak 2021eko Erroldan argi-kontsumorik ez dutenak dira, edo hain kontsumo txikia dutenak ezen inor ez dela bizi jotzen baita; INEk argitaratu duen azken errolda da.' },
  },
  'ayto-gasto-habitante': {
    en: { corto: 'council spending per resident', de: 'council spending', laMas: 'The city with the most council spending per resident', laMenos: 'the least', eje: 'Council spending per resident, in €', nota: CONPREL.en },
    ca: { corto: "la despesa de l'ajuntament per habitant", g: 'f', de: 'despesa municipal', laMas: 'La de més despesa municipal per habitant', laMenos: 'la de menys', eje: "Despesa de l'ajuntament per habitant, en €", nota: CONPREL.ca },
    gl: { corto: 'o gasto do concello por habitante', g: 'm', de: 'gasto municipal', laMas: 'A de máis gasto municipal por habitante', laMenos: 'a de menos', eje: 'Gasto do concello por habitante, en €', nota: CONPREL.gl },
    eu: { corto: 'udalaren biztanleko gastua', de: 'udal-gastua', laMas: 'Biztanleko udal-gastu handiena duen hiria', laMenos: 'Txikiena duena', eje: 'Udalaren gastua biztanleko, eurotan', nota: CONPREL.eu },
  },
};

/** El tema de cada historia, por su id. */
export const TEMAS_HISTORIAS: Record<string, Record<Idioma, string>> = {
  'renta-y-edad': { en: 'Income and age', ca: 'Renda i edat', gl: 'Renda e idade', eu: 'Errenta eta adina' },
  'paro-y-renta': { en: 'Unemployment and income', ca: 'Atur i renda', gl: 'Paro e renda', eu: 'Langabezia eta errenta' },
  'esperanza-de-vida-y-renta': { en: 'Life expectancy and income', ca: 'Esperança de vida i renda', gl: 'Esperanza de vida e renda', eu: 'Bizi-itxaropena eta errenta' },
  'vivienda-y-renta': { en: 'House prices and income', ca: "Preu de l'habitatge i renda", gl: 'Prezo da vivenda e renda', eu: 'Etxebizitzaren prezioa eta errenta' },
  'desigualdad-y-renta': { en: 'Inequality and income', ca: 'Desigualtat i renda', gl: 'Desigualdade e renda', eu: 'Desberdintasuna eta errenta' },
  'criminalidad-y-renta': { en: 'Crime and income', ca: 'Criminalitat i renda', gl: 'Criminalidade e renda', eu: 'Kriminalitatea eta errenta' },
  'esperanza-de-vida-y-paro': { en: 'Life expectancy and unemployment', ca: "Esperança de vida i atur", gl: 'Esperanza de vida e paro', eu: 'Bizi-itxaropena eta langabezia' },
  'impuestos-municipales-y-renta': { en: 'Council taxes and income', ca: 'Impostos municipals i renda', gl: 'Impostos municipais e renda', eu: 'Udal-zergak eta errenta' },
  'pisos-turisticos-y-vivienda': { en: 'Tourist flats and house prices', ca: "Pisos turístics i preu de l'habitatge", gl: 'Pisos turísticos e prezo da vivenda', eu: 'Etxebizitza turistikoak eta etxebizitzaren prezioa' },
  'gasto-social-y-edad': { en: 'Council social spending and age', ca: "Despesa social de l'ajuntament i edat", gl: 'Gasto social do concello e idade', eu: 'Udalaren gizarte-gastua eta adina' },
  'ibi-y-vivienda': { en: 'IBI rate and house prices', ca: "Tipus de l'IBI i preu de l'habitatge", gl: 'Tipo do IBI e prezo da vivenda', eu: 'OHZren tasa eta etxebizitzaren prezioa' },
  'deuda-municipal-y-renta': { en: 'Council debt and income', ca: "Deute de l'ajuntament i renda", gl: 'Débeda do concello e renda', eu: 'Udal-zorra eta errenta' },
  'viviendas-vacias-y-precio': { en: 'Empty homes and house prices', ca: "Habitatges buits i preu de l'habitatge", gl: 'Vivendas baleiras e prezo da vivenda', eu: 'Etxebizitza hutsak eta etxebizitzaren prezioa' },
  'gasto-municipal-y-paro': { en: 'Council spending and unemployment', ca: "Despesa de l'ajuntament i atur", gl: 'Gasto do concello e paro', eu: 'Udal-gastua eta langabezia' },
  'desigualdad-y-pisos-turisticos': { en: 'Inequality and tourist flats', ca: 'Desigualtat i pisos turístics', gl: 'Desigualdade e pisos turísticos', eu: 'Desberdintasuna eta etxebizitza turistikoak' },
  'esperanza-de-vida-y-edad': { en: 'Life expectancy and age', ca: "Esperança de vida i edat", gl: 'Esperanza de vida e idade', eu: 'Bizi-itxaropena eta adina' },
};

/** Las unidades de los datos, con la cifra ya escrita en {n}. */
export const UNIDADES_HISTORIAS: Record<string, Record<Idioma, string>> = {
  'años': { en: '{n} years', ca: '{n} anys', gl: '{n} anos', eu: '{n} urte' },
  'sobre 100': { en: '{n} out of 100', ca: '{n} sobre 100', gl: '{n} sobre 100', eu: '{n} (0-100)' },
  'infracciones por 1.000 habitantes': { en: '{n} offences per 1,000 inhabitants', ca: '{n} infraccions per cada 1.000 habitants', gl: '{n} infraccións por cada 1.000 habitantes', eu: '{n} arau-hauste 1.000 biztanleko' },
};

export interface TextosHistorias {
  titulo: string; desc: string; portada: string; territorios: string; estasEn: string; kicker: string; h1: string; lead: string; nueva: string;
  linea: string; notaIndice: string;
  apenas: string; algo: string; bastante: string; alta: string; baja: string; altaM: string; bajaM: string; juntas: string; juntos: string;
  entradilla: string; hechos0: string; hechos1: string; hechos2: string; medida: string; medidaExtra: string;
  ayudaApenas: string; ayudaAlgo: string; ayudaBastante: string; fuentesUna: string; fuentesDos: string;
  semana: string; dosDatos: string; tituloPagina: string; descPagina: string; frente: string; capNota: string; svgAria: string;
  buscaLabel: string; placeholder: string; inicial: string; fuente: string; ver: string; loQueSeVe: string; sinPorque: string;
  periodos: string; noMismo: string; sinDato: string; rehace: string; verTabla: string; ciudad: string; habitantes: string; comparar: string; mas: string;
  puesto: string; noCiudad: string; correlacionPuestos: string;
}

export const HISTORIAS_UI: Record<Idioma, TextosHistorias> = {
  en: {
    titulo: 'Data stories: two figures, side by side, in large cities', desc: '{n} data stories that set two figures against each other in cities of more than {m} inhabitants (income, age, unemployment, life expectancy, housing, council accounts…), a new one every Monday, without attributing causes.',
    portada: 'Home', territorios: 'Regions', estasEn: 'You are here', kicker: 'Two figures, side by side', h1: 'Data stories',
    lead: 'Each story sets two official figures against each other in cities of more than {m} inhabitants, with a scatter chart where you can look up your own. A new one comes out every Monday. We tell what can be seen. That two figures go together, or not, does not mean one causes the other.',
    nueva: 'New this week', linea: 'in {n} cities. Rank correlation: {r}.',
    notaIndice: 'Correlation goes from −1 to 1, and 0 means no relationship. The headlines are rewritten automatically when new data arrive and only change if the relationship moves to another band.',
    apenas: 'In large cities, {y} and {x} barely go together', algo: 'In large cities, {y} tends to be somewhat {lado} in those {xmas}, with many exceptions', bastante: 'In large cities, {y} is {lado} in those {xmas}',
    alta: 'higher', baja: 'lower', altaM: 'higher', bajaM: 'lower', juntas: '', juntos: '',
    entradilla: 'Each dot is one of the {n} cities of more than {m} inhabitants with both figures. Some are high on both, some low on both, and some high on one and low on the other. That two figures go together, or not, does not mean one causes the other.',
    hechos0: 'Of the {n} cities, {a} are below the median {xde} ({mx}) and above the median {yde} ({my}); {b}, above both; {c}, below both; and {d}, above on {xde} and below on {yde}.',
    hechos1: '{laMas} is {A} ({fA}; {xde}: {gA}) and {laMenos}, {B} ({fB}; {gB}).',
    hechos2: '{laMas} is {A} ({fA}, {gA}) and {laMenos}, {B} ({fB}, {gB}).',
    medida: 'If the cities are ranked by each figure, the correlation between the two rankings is {r}, on a scale from −1 to 1 where 0 means no relationship. With the raw figures it is {lineal}{extra}.', medidaExtra: ': a few cities with figures far from the rest weigh heavily in that calculation',
    ayudaApenas: 'In a given city, knowing one figure barely helps to guess the other.', ayudaAlgo: 'In a given city, knowing one figure helps a little to guess the other.', ayudaBastante: 'In a given city, knowing one figure helps to guess the other.',
    fuentesUna: '{f} ({p}), both figures', fuentesDos: '{fy} ({py}) and {fx} ({px})',
    semana: 'Story for the week of {f}', dosDatos: 'Two figures, side by side', tituloPagina: '{t} · Data stories', descPagina: '{t}: {y} ({py}) against {x} ({px}) in the {n} cities of more than {m} inhabitants.',
    frente: 'against', capNota: 'Cities of more than {m} inhabitants. The dashed lines are the median of each figure.', svgAria: 'Scatter chart: {y} on the vertical axis and {x} on the horizontal axis, one dot per city. {medida}',
    buscaLabel: 'Find your city', placeholder: 'Getafe, Vigo, Elche…', inicial: 'Hover over a dot or type a city to see its two figures.', fuente: 'Source: ', ver: 'See: {t}', loQueSeVe: 'What can be seen', sinPorque: 'Without saying why',
    periodos: '{y}: {py}. {x}: {px}. These are the latest published figures for each', noMismo: ', and they are not from the same period', sinDato: 'Without one of the two figures: {c}.', rehace: 'This page is rebuilt automatically when new data are published.',
    verTabla: 'See the {n} cities in a table', ciudad: 'City', habitantes: 'Inhabitants', comparar: 'Compare two municipalities, figure by figure', mas: 'More data stories',
    puesto: 'rank {k} of {n}, from highest', noCiudad: 'There is no city of more than {m} inhabitants with that name. Smaller municipalities are in the municipality comparison tool.', correlacionPuestos: 'Rank correlation',
  },
  ca: {
    titulo: 'Històries amb dades: dues xifres, una davant de l’altra, a les ciutats grans', desc: "{n} històries amb dades creuades de les ciutats de més de {m} habitants (renda, edat, atur, esperança de vida, habitatge, comptes dels ajuntaments…), una de nova cada dilluns, sense atribuir causes.",
    portada: 'Portada', territorios: 'Territoris', estasEn: 'Ets a', kicker: "Dues dades, una davant de l'altra", h1: 'Històries amb dades',
    lead: "Cada història posa dues dades oficials, una davant de l'altra, a les ciutats de més de {m} habitants, amb un gràfic de punts per buscar la teva. Cada dilluns en surt una de nova. S'explica el que es veu. Que dues dades vagin juntes, o que no hi vagin, no vol dir que una causi l'altra.",
    nueva: 'Nova aquesta setmana', linea: 'en {n} ciutats. Correlació entre posicions: {r}.',
    notaIndice: "La correlació va de −1 a 1 i 0 és cap relació. Els titulars es refan sols quan arriba una dada nova i només canvien si la relació canvia de tram.",
    apenas: 'A les ciutats grans, {y} i {x} gairebé no van {juntas}', algo: 'A les ciutats grans, {y} tendeix a ser una mica més {lado} a les {xmas}, amb moltes excepcions', bastante: 'A les ciutats grans, {y} és més {lado} a les {xmas}',
    alta: 'alta', baja: 'baixa', altaM: 'alt', bajaM: 'baix', juntas: 'juntes', juntos: 'junts',
    entradilla: "Cada punt és una de les {n} ciutats de més de {m} habitants amb les dues dades. N'hi ha d'altes en totes dues, de baixes en totes dues, i d'altes en una i baixes en l'altra. Que dues dades vagin juntes, o que no hi vagin, no vol dir que una causi l'altra.",
    hechos0: 'De les {n} ciutats, {a} estan per sota de la mediana {dxde} ({mx}) i per sobre de la {dyde} ({my}); {b}, per sobre de totes dues; {c}, per sota de totes dues; i {d}, per sobre en {xde} i per sota en {yde}.',
    hechos1: '{laMas} és {A} ({fA}; {xde}: {gA}) i {laMenos}, {B} ({fB}; {gB}).',
    hechos2: '{laMas} és {A} ({fA}, {gA}) i {laMenos}, {B} ({fB}, {gB}).',
    medida: "Si s'ordenen les ciutats per cada dada, la correlació entre les dues posicions és {r}, en una escala de −1 a 1 on 0 és cap relació. Amb les xifres tal com són és {lineal}{extra}.", medidaExtra: ': unes poques ciutats amb xifres molt allunyades de la resta pesen molt en aquest càlcul',
    ayudaApenas: "En una ciutat, saber una dada gairebé no ajuda a encertar l'altra.", ayudaAlgo: "En una ciutat, saber una dada ajuda poc a encertar l'altra.", ayudaBastante: "En una ciutat, saber una dada ajuda a encertar l'altra.",
    fuentesUna: '{f} ({p}), totes dues dades', fuentesDos: '{fy} ({py}) i {fx} ({px})',
    semana: 'Història de la setmana del {f}', dosDatos: "Dues dades, una davant de l'altra", tituloPagina: '{t} · Històries amb dades', descPagina: '{t}: {y} ({py}) davant de {x} ({px}) a les {n} ciutats de més de {m} habitants.',
    frente: 'davant de', capNota: 'Ciutats de més de {m} habitants. Les ratlles discontínues són la mediana de cada dada.', svgAria: 'Gràfic de punts: {y} en vertical i {x} en horitzontal, un punt per ciutat. {medida}',
    buscaLabel: 'Busca la teva ciutat', placeholder: 'Getafe, Vigo, Elx…', inicial: 'Passa per un punt o escriu una ciutat per veure les seves dues dades.', fuente: 'Font: ', ver: 'Veure: {t}', loQueSeVe: 'El que es veu', sinPorque: 'Sense dir per què',
    periodos: "{y}: {py}. {x}: {px}. Són les últimes dades publicades de cadascuna", noMismo: ', i no són del mateix període', sinDato: 'Sense alguna de les dues dades: {c}.', rehace: 'Aquesta pàgina es refà sola quan es publica una dada nova.',
    verTabla: 'Veure les {n} ciutats en una taula', ciudad: 'Ciutat', habitantes: 'Habitants', comparar: 'Comparar dos municipis, dada a dada', mas: 'Més històries amb dades',
    puesto: 'posició {k} de {n}, de més a menys', noCiudad: "No hi ha cap ciutat de més de {m} habitants que es digui així. Els municipis més petits són al comparador de municipis.", correlacionPuestos: 'Correlació entre posicions',
  },
  gl: {
    titulo: 'Historias con datos: dúas cifras, unha fronte á outra, nas cidades grandes', desc: '{n} historias con datos cruzados das cidades de máis de {m} habitantes (renda, idade, paro, esperanza de vida, vivenda, contas dos concellos…), unha nova cada luns, sen atribuír causas.',
    portada: 'Portada', territorios: 'Territorios', estasEn: 'Estás en', kicker: 'Dous datos, un fronte ao outro', h1: 'Historias con datos',
    lead: 'Cada historia pon dous datos oficiais, un fronte ao outro, nas cidades de máis de {m} habitantes, cunha gráfica de puntos para buscar a túa. Cada luns sae unha nova. Cóntase o que se ve. Que dous datos vaian xuntos, ou que non vaian, non di que un cause o outro.',
    nueva: 'Nova esta semana', linea: 'en {n} cidades. Correlación entre postos: {r}.',
    notaIndice: 'A correlación vai de −1 a 1 e 0 é ningunha relación. Os titulares refanse sós cando chega un dato novo e só cambian se a relación cambia de tramo.',
    apenas: 'Nas cidades grandes, {y} e {x} apenas van {juntas}', algo: 'Nas cidades grandes, {y} tende a ser algo máis {lado} nas {xmas}, con moitas excepcións', bastante: 'Nas cidades grandes, {y} é máis {lado} nas {xmas}',
    alta: 'alta', baja: 'baixa', altaM: 'alto', bajaM: 'baixo', juntas: 'xuntas', juntos: 'xuntos',
    entradilla: 'Cada punto é unha das {n} cidades de máis de {m} habitantes cos dous datos. Hainas altas nos dous, baixas nos dous, e altas nun e baixas no outro. Que dous datos vaian xuntos, ou que non vaian, non di que un cause o outro.',
    hechos0: 'Das {n} cidades, {a} están por debaixo da mediana de {xde} ({mx}) e por riba da de {yde} ({my}); {b}, por riba das dúas; {c}, por debaixo das dúas; e {d}, por riba en {xde} e por debaixo en {yde}.',
    hechos1: '{laMas} é {A} ({fA}; {xde}: {gA}) e {laMenos}, {B} ({fB}; {gB}).',
    hechos2: '{laMas} é {A} ({fA}, {gA}) e {laMenos}, {B} ({fB}, {gB}).',
    medida: 'Se se ordenan as cidades por cada dato, a correlación entre os dous postos é {r}, nunha escala de −1 a 1 onde 0 é ningunha relación. Coas cifras tal cal é {lineal}{extra}.', medidaExtra: ': unhas poucas cidades con cifras moi afastadas do resto pesan moito nesa conta',
    ayudaApenas: 'Nunha cidade, saber un dato apenas axuda a acertar o outro.', ayudaAlgo: 'Nunha cidade, saber un dato axuda pouco a acertar o outro.', ayudaBastante: 'Nunha cidade, saber un dato axuda a acertar o outro.',
    fuentesUna: '{f} ({p}), os dous datos', fuentesDos: '{fy} ({py}) e {fx} ({px})',
    semana: 'Historia da semana do {f}', dosDatos: 'Dous datos, un fronte ao outro', tituloPagina: '{t} · Historias con datos', descPagina: '{t}: {y} ({py}) fronte a {x} ({px}) nas {n} cidades de máis de {m} habitantes.',
    frente: 'fronte a', capNota: 'Cidades de máis de {m} habitantes. As raias descontinuas son a mediana de cada dato.', svgAria: 'Gráfica de puntos: {y} en vertical e {x} en horizontal, un punto por cidade. {medida}',
    buscaLabel: 'Busca a túa cidade', placeholder: 'Getafe, Vigo, Elxe…', inicial: 'Pasa por un punto ou escribe unha cidade para ver os seus dous datos.', fuente: 'Fonte: ', ver: 'Ver: {t}', loQueSeVe: 'O que se ve', sinPorque: 'Sen dicir por que',
    periodos: '{y}: {py}. {x}: {px}. Son os últimos datos publicados de cada un', noMismo: ', e non son do mesmo período', sinDato: 'Sen algún dos dous datos: {c}.', rehace: 'Esta páxina refaise soa cando se publica un dato novo.',
    verTabla: 'Ver as {n} cidades nunha táboa', ciudad: 'Cidade', habitantes: 'Habitantes', comparar: 'Comparar dous concellos, dato a dato', mas: 'Máis historias con datos',
    puesto: 'posto {k} de {n}, de maior a menor', noCiudad: 'Non hai ningunha cidade de máis de {m} habitantes que se chame así. Os concellos máis pequenos están no comparador de concellos.', correlacionPuestos: 'Correlación entre postos',
  },
  eu: {
    titulo: 'Datu-istorioak: bi zifra, bata bestearen aurrean, hiri handietan', desc: 'Datu gurutzatuekin egindako istorioak ({n}), {m} biztanletik gorako hirietakoak (errenta, adina, langabezia, bizi-itxaropena, etxebizitza, udalen kontuak…); astelehen bakoitzean berri bat, kausarik egotzi gabe.',
    portada: 'Azala', territorios: 'Lurraldeak', estasEn: 'Hemen zaude', kicker: 'Bi datu, bata bestearen aurrean', h1: 'Datu-istorioak',
    lead: 'Istorio bakoitzak bi datu ofizial jartzen ditu, bata bestearen aurrean, {m} biztanletik gorako hirietan, eta puntu-grafiko bat zurea bilatzeko. Astelehen bakoitzean berri bat ateratzen da. Ikusten dena kontatzen da. Bi datu elkarrekin joateak, edo ez joateak, ez du esan nahi batak bestea eragiten duenik.',
    nueva: 'Berria aste honetan', linea: '{n} hiritan. Postuen arteko korrelazioa: {r}.',
    notaIndice: 'Korrelazioa −1etik 1era doa, eta 0 da inolako harremanik eza. Izenburuak berez berridazten dira datu berri bat iristen denean, eta harremana beste tarte batera pasatzen bada bakarrik aldatzen dira.',
    apenas: 'Hiri handietan, {y} eta {x} ia ez doaz elkarrekin', algo: 'Hiri handietan, {y} apur bat {lado} izan ohi da {xmas} hirietan, salbuespen askorekin', bastante: 'Hiri handietan, {y} {lado} da {xmas} hirietan',
    alta: 'altuagoa', baja: 'baxuagoa', altaM: 'altuagoa', bajaM: 'baxuagoa', juntas: '', juntos: '',
    entradilla: 'Puntu bakoitza bi datuak dituzten {m} biztanletik gorako hirietako bat da (guztira, {n}). Batzuk altuak dira bietan, beste batzuk baxuak bietan, eta beste batzuk altuak batean eta baxuak bestean. Bi datu elkarrekin joateak, edo ez joateak, ez du esan nahi batak bestea eragiten duenik.',
    hechos0: 'Hiri guztietatik ({n}), {a} medianaren azpitik daude lehen datuan ({xde}, {mx}) eta gainetik bigarrenean ({yde}, {my}); {b}, bi medianen gainetik; {c}, bien azpitik; eta {d}, gainetik lehenengoan ({xde}) eta azpitik bigarrenean ({yde}).',
    hechos1: '{laMas}: {A} ({fA}; {xde}: {gA}). {laMenos}: {B} ({fB}; {gB}).',
    hechos2: '{laMas}: {A} ({fA}, {gA}). {laMenos}: {B} ({fB}, {gB}).',
    medida: 'Hiriak datu bakoitzaren arabera ordenatzen badira, bi postuen arteko korrelazioa {r} da, −1etik 1erako eskalan, non 0 baita inolako harremanik eza. Zifrak dauden bezala hartuta, {lineal}{extra}.', medidaExtra: ': gainerakoetatik oso urrun dauden zifrak dituzten hiri gutxi batzuek asko pisatzen dute kontu horretan',
    ayudaApenas: 'Hiri batean, datu bat jakiteak ia ez du laguntzen bestea asmatzen.', ayudaAlgo: 'Hiri batean, datu bat jakiteak apur bat laguntzen du bestea asmatzen.', ayudaBastante: 'Hiri batean, datu bat jakiteak laguntzen du bestea asmatzen.',
    fuentesUna: '{f} ({p}), bi datuak', fuentesDos: '{fy} ({py}) eta {fx} ({px})',
    semana: 'Asteko istorioa: {f}', dosDatos: 'Bi datu, bata bestearen aurrean', tituloPagina: '{t} · Datu-istorioak', descPagina: '{t}: {y} ({py}) eta {x} ({px}), {m} biztanletik gorako hirietan ({n}).',
    frente: 'eta', capNota: '{m} biztanletik gorako hiriak. Marra etenak datu bakoitzaren mediana dira.', svgAria: 'Puntu-grafikoa: {y} bertikalean eta {x} horizontalean, puntu bat hiri bakoitzeko. {medida}',
    buscaLabel: 'Bilatu zure hiria', placeholder: 'Getafe, Vigo, Elx…', inicial: 'Pasatu puntu baten gainetik edo idatzi hiri bat haren bi datuak ikusteko.', fuente: 'Iturria: ', ver: 'Ikusi: {t}', loQueSeVe: 'Ikusten dena', sinPorque: 'Zergatia esan gabe',
    periodos: '{y}: {py}. {x}: {px}. Bakoitzaren azken datu argitaratuak dira', noMismo: ', eta ez dira aldi berekoak', sinDato: 'Bi datuetako bat falta dutenak: {c}.', rehace: 'Orri hau berez berregiten da datu berri bat argitaratzen denean.',
    verTabla: 'Ikusi hiri guztiak taula batean ({n})', ciudad: 'Hiria', habitantes: 'Biztanleak', comparar: 'Bi udalerri alderatu, datuz datu', mas: 'Datu-istorio gehiago',
    puesto: '{k}. postua {n} hiriren artean, handienetik hasita', noCiudad: 'Ez dago izen hori duen {m} biztanletik gorako hiririk. Udalerri txikiagoak udalerrien alderatzailean daude.', correlacionPuestos: 'Postuen arteko korrelazioa',
  },
};
