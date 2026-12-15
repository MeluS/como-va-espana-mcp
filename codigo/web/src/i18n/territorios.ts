// Comunidades, provincias y municipios en inglés, catalán, gallego y euskera (fase 3 de «traducir la web», 15-12-2026):
// direcciones, nombres que cambian en cada lengua, los datos de la ficha de municipio y los rótulos. Cada lista va en
// el orden [en, ca, gl, eu]. Traducción hecha a mano. Sin imports de node: lo lee también el Worker.
import type { Idioma } from './unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

/** Carpetas: /en/regions/<comunidad o provincia>/ y /en/municipality/<municipio>/. */
export const RUTA_TERRITORIOS: Cuatro = ['regions', 'territoris', 'territorios', 'lurraldeak'];
export const RUTA_MUNICIPIO: Cuatro = ['municipality', 'municipi', 'concello', 'udalerria'];
export const territorioHrefL = (l: Idioma, slug: string) => `/${l}/${RUTA_TERRITORIOS[K[l]]}/${slug}/`;
export const territoriosHrefL = (l: Idioma) => `/${l}/${RUTA_TERRITORIOS[K[l]]}/`;
/** `slug`: lo que va tras /municipio/ en la ficha en español (el mismo en todas las lenguas). */
export const municipioHrefL = (l: Idioma, slug: string) => `/${l}/${RUTA_MUNICIPIO[K[l]]}/${slug}/`;

/** Comunidades en inglés (las de catalán, gallego y euskera están en lenguas.ts). */
export const CCAA_EN: Record<string, string> = { '01': 'Andalusia', '02': 'Aragon', '03': 'Asturias', '04': 'Balearic Islands', '05': 'Canary Islands', '06': 'Cantabria', '07': 'Castile and León', '08': 'Castilla-La Mancha', '09': 'Catalonia', '10': 'Valencian Community', '11': 'Extremadura', '12': 'Galicia', '13': 'Madrid', '14': 'Murcia', '15': 'Navarre', '16': 'Basque Country', '17': 'La Rioja', '18': 'Ceuta', '19': 'Melilla' };

/** Provincias cuyo nombre cambia en alguna lengua; las demás se escriben igual que en castellano. */
export const PROV_L: Record<string, Cuatro> = {
  '01': ['Álava', 'Àlaba', 'Álava', 'Araba'],
  '03': ['Alicante', 'Alacant', 'Alacant', 'Alacant'],
  '07': ['Balearic Islands', 'Illes Balears', 'Illas Baleares', 'Balear Uharteak'],
  '12': ['Castellón', 'Castelló', 'Castelló', 'Castelló'],
  '15': ['A Coruña', 'la Corunya', 'A Coruña', 'A Coruña'],
  '20': ['Gipuzkoa', 'Guipúscoa', 'Guipúscoa', 'Gipuzkoa'],
  '22': ['Huesca', 'Osca', 'Huesca', 'Huesca'],
  '26': ['La Rioja', 'La Rioja', 'A Rioxa', 'Errioxa'],
  '28': ['Madrid', 'Madrid', 'Madrid', 'Madril'],
  '30': ['Murcia', 'Múrcia', 'Murcia', 'Murtzia'],
  '31': ['Navarre', 'Navarra', 'Navarra', 'Nafarroa'],
  '33': ['Asturias', 'Astúries', 'Asturias', 'Asturias'],
  '41': ['Seville', 'Sevilla', 'Sevilla', 'Sevilla'],
  '44': ['Teruel', 'Terol', 'Teruel', 'Teruel'],
  '46': ['Valencia', 'València', 'Valencia', 'Valentzia'],
  '48': ['Biscay', 'Biscaia', 'Biscaia', 'Bizkaia'],
  '50': ['Zaragoza', 'Saragossa', 'Zaragoza', 'Zaragoza'],
};
export const provinciaL = (l: Idioma, code: string, name: string) => PROV_L[code]?.[K[l]] ?? name;

/** Los datos de la ficha de municipio (METRICS de src/lib/municipios.ts, por su `k`): nombre, unidad detrás de la cifra y qué pasa si no hay dato. */
type MetricaL = { name: Cuatro; suffix: Cuatro; none: Cuatro; absU?: Cuatro };
const SIN_CUENTAS: Cuatro = ['No data: the council has not sent its latest accounts to the Ministry of Finance.', 'Sense dada: l\'ajuntament no ha enviat a Hisenda els comptes de l\'últim any.', 'Sen dato: o concello non mandou a Facenda as contas do último ano.', 'Daturik ez: udalak ez dizkio Ogasunari bidali azken urteko kontuak.'];
const SIN_EDAD: Cuatro = ['No age data.', 'Sense dada d\'edat.', 'Sen dato de idade.', 'Adinari buruzko daturik ez.'];
const SIN_RENTA: Cuatro = ['No income data.', 'Sense dada de renda.', 'Sen dato de renda.', 'Errentari buruzko daturik ez.'];
const SIN_100: Cuatro = ['No data: not published for municipalities with fewer than 100 inhabitants.', 'Sense dada: no es publica als municipis de menys de 100 habitants.', 'Sen dato: non se publica nos concellos de menos de 100 habitantes.', 'Daturik ez: ez da argitaratzen 100 biztanletik beherako udalerrietan.'];
const SIN_ALQ: Cuatro = ['No data: only published where enough rents are declared.', 'Sense dada: només es publica on hi ha prou lloguers declarats.', 'Sen dato: só se publica onde hai suficientes alugueres declarados.', 'Daturik ez: aitortutako alokairu nahikoa dagoen lekuetan bakarrik argitaratzen da.'];
const SIN_VASCO: Cuatro = ['No data: the Ministry of Finance does not collect it in the Basque Country or Navarre, which have their own taxes.', 'Sense dada: Hisenda no la recull al País Basc ni a Navarra, que tenen els seus propis impostos.', 'Sen dato: Facenda non o recolle no País Vasco nin en Navarra, que teñen os seus propios impostos.', 'Daturik ez: Ogasunak ez du jasotzen Euskadin ez Nafarroan, zerga propioak baitituzte.'];
const PCT_POB: Cuatro = ['% of the population', '% de la població', '% da poboación', 'biztanleriaren gainean'];
const PCT_VIV: Cuatro = ['% of dwellings', '% dels habitatges', '% das vivendas', 'etxebizitzen gainean'];
const EUR_HAB: Cuatro = ['€ per inhabitant', '€ per habitant', '€ por habitante', '€ biztanleko'];
const EUR_ANO: Cuatro = ['€ a year', '€ l\'any', '€ ao ano', '€ urtean'];
const POR_MIL: Cuatro = ['per 1,000 inhabitants', 'per 1.000 habitants', 'por 1.000 habitantes', '1.000 biztanleko'];
const ANOS: Cuatro = ['years', 'anys', 'anos', 'urte'];

export const METRICAS_L: Record<string, MetricaL> = {
  pob: { name: ['Population', 'Població', 'Poboación', 'Biztanleria'], suffix: ['inhabitants', 'habitants', 'habitantes', 'biztanle'], none: ['No population data.', 'Sense dada de població.', 'Sen dato de poboación.', 'Biztanleriari buruzko daturik ez.'] },
  edad: { name: ['Average age', 'Edat mitjana', 'Idade media', 'Batez besteko adina'], suffix: ANOS, none: SIN_EDAD },
  may65: { name: ['Population aged 65 or over', 'Població de 65 anys o més', 'Poboación de 65 anos ou máis', '65 urte edo gehiagoko biztanleria'], suffix: PCT_POB, none: SIN_EDAD },
  men16: { name: ['Population under 16', 'Població menor de 16 anys', 'Poboación menor de 16 anos', '16 urtetik beherako biztanleria'], suffix: PCT_POB, none: SIN_EDAD },
  extr: { name: ['Born abroad', 'Nascuts a l\'estranger', 'Nados no estranxeiro', 'Atzerrian jaiotakoak'], suffix: PCT_POB, none: ['No data on place of birth.', 'Sense dada de lloc de naixement.', 'Sen dato de lugar de nacemento.', 'Jaioterriari buruzko daturik ez.'] },
  migr: { name: ['Arrivals from abroad minus departures', 'Arribades de l\'estranger menys sortides', 'Chegadas do estranxeiro menos saídas', 'Atzerritik etorritakoak ken joandakoak'], suffix: POR_MIL, none: ['No migration data.', 'Sense dada de migracions.', 'Sen dato de migracións.', 'Migrazioei buruzko daturik ez.'] },
  pere: { name: ['Registered here but living abroad', 'Inscrits aquí que viuen a l\'estranger', 'Inscritos aquí que viven no estranxeiro', 'Hemen inskribatuta atzerrian bizi direnak'], suffix: POR_MIL, none: ['No data on Spaniards abroad.', 'Sense dada d\'espanyols a l\'estranger.', 'Sen dato de españois no estranxeiro.', 'Atzerriko espainiarrei buruzko daturik ez.'] },
  evida: { name: ['Life expectancy at birth', 'Esperança de vida en néixer', 'Esperanza de vida ao nacer', 'Jaiotzako bizi-itxaropena'], suffix: ANOS, none: ['No data: INE only calculates it for large municipalities.', 'Sense dada: l\'INE només la calcula per als municipis grans.', 'Sen dato: o INE só a calcula para os concellos grandes.', 'Daturik ez: INEk udalerri handietarako bakarrik kalkulatzen du.'] },
  paro: { name: ['Registered unemployment', 'Atur registrat', 'Paro rexistrado', 'Erregistratutako langabezia'], suffix: ['people', 'persones', 'persoas', 'pertsona'], none: ['No data for the latest month: in very small municipalities it is not published every month.', 'Sense dada de l\'últim mes: als municipis molt petits no es publica cada mes.', 'Sen dato do último mes: nos concellos moi pequenos non se publica todos os meses.', 'Azken hileko daturik ez: udalerri oso txikietan ez da hilero argitaratzen.'] },
  tparo: { name: ['Unemployment rate (INE annual estimate)', 'Taxa d\'atur (estimació anual de l\'INE)', 'Taxa de paro (estimación anual do INE)', 'Langabezia-tasa (INEren urteko estimazioa)'], suffix: ['% of the labour force', '% de la població activa', '% da poboación activa', 'biztanleria aktiboaren gainean'], none: ['No data: INE only estimates it for municipalities with more than 20,000 inhabitants (Urban Indicators).', 'Sense dada: l\'INE només l\'estima per als municipis de més de 20.000 habitants (Indicadors urbans).', 'Sen dato: o INE só a estima para os concellos de máis de 20.000 habitantes (Indicadores urbanos).', 'Daturik ez: INEk 20.000 biztanletik gorako udalerrietarako bakarrik estimatzen du (Hiri Adierazleak).'] },
  afi: { name: ['Social Security affiliates', 'Afiliats a la Seguretat Social', 'Afiliados á Seguridade Social', 'Gizarte Segurantzako afiliatuak'], suffix: ['per 100 inhabitants', 'per cada 100 habitants', 'por cada 100 habitantes', '100 biztanleko'], none: ['No data: if any scheme has fewer than five affiliates, Social Security does not give the exact figure for the municipality.', 'Sense dada: si algun règim té menys de cinc afiliats, la Seguretat Social no dona la xifra exacta del municipi.', 'Sen dato: se algún réxime ten menos de cinco afiliados, a Seguridade Social non dá a cifra exacta do concello.', 'Daturik ez: erregimenen batek bost afiliatu baino gutxiago baditu, Gizarte Segurantzak ez du udalerriaren zifra zehatza ematen.'] },
  renta: { name: ['Average income per person', 'Renda mitjana per persona', 'Renda media por persoa', 'Batez besteko errenta pertsonako'], suffix: EUR_ANO, none: SIN_RENTA },
  rentaHogar: { name: ['Average income per household', 'Renda mitjana per llar', 'Renda media por fogar', 'Batez besteko errenta etxeko'], suffix: EUR_ANO, none: SIN_RENTA },
  gini: { name: ['Income inequality (Gini)', 'Desigualtat de renda (Gini)', 'Desigualdade de renda (Gini)', 'Errenta-desberdintasuna (Gini)'], suffix: ['out of 100', 'sobre 100', 'sobre 100', '100etik'], none: SIN_100 },
  p8020: { name: ['High versus low incomes (P80/P20)', 'Rendes altes davant de baixes (P80/P20)', 'Rendas altas fronte a baixas (P80/P20)', 'Errenta altuak eta baxuak (P80/P20)'], suffix: ['times', 'vegades', 'veces', 'aldiz'], none: SIN_100 },
  alqMes: { name: ['Official monthly rent (contracts)', 'Lloguer oficial al mes (contractes)', 'Aluguer oficial ao mes (contratos)', 'Hileko alokairu ofiziala (kontratuak)'], suffix: ['€ a month', '€ al mes', '€ ao mes', '€ hilean'], none: SIN_ALQ },
  alqM2: { name: ['Official rent per square metre (contracts)', 'Lloguer oficial per metre quadrat (contractes)', 'Aluguer oficial por metro cadrado (contratos)', 'Metro koadroko alokairu ofiziala (kontratuak)'], suffix: ['€ a month', '€ al mes', '€ ao mes', '€ hilean'], none: SIN_ALQ },
  vtas: { name: ['Housing price (appraised value)', 'Preu de l\'habitatge (valor taxat)', 'Prezo da vivenda (valor taxado)', 'Etxebizitzaren prezioa (tasatutako balioa)'], suffix: ['€ per square metre', '€ el metre quadrat', '€ o metro cadrado', '€ metro koadroko'], none: ['No data: the Ministry of Housing only gives it for municipalities with more than 25,000 inhabitants and enough appraisals.', 'Sense dada: el Ministeri d\'Habitatge només el dona als municipis de més de 25.000 habitants amb prou taxacions.', 'Sen dato: o Ministerio de Vivenda só o dá nos concellos de máis de 25.000 habitantes con suficientes taxacións.', 'Daturik ez: Etxebizitza Ministerioak 25.000 biztanletik gorako eta tasazio nahikoa duten udalerrietan bakarrik ematen du.'] },
  escr: { name: ['Sale price of a home', 'Preu de compravenda d\'un habitatge', 'Prezo de compravenda dunha vivenda', 'Etxebizitza baten salerosketa-prezioa'], suffix: ['€ on average', '€ de mitjana', '€ de media', '€ batez beste'], none: ['No data: INE only gives it for municipalities with more than 20,000 inhabitants.', 'Sense dada: l\'INE només el dona per als municipis de més de 20.000 habitants.', 'Sen dato: o INE só o dá para os concellos de máis de 20.000 habitantes.', 'Daturik ez: INEk 20.000 biztanletik gorako udalerrietarako bakarrik ematen du.'] },
  compr: { name: ['Home sales', 'Compravendes d\'habitatge', 'Compravendas de vivenda', 'Etxebizitzen salerosketak'], suffix: ['per 1,000 inhabitants in the quarter', 'per 1.000 habitants al trimestre', 'por 1.000 habitantes no trimestre', '1.000 biztanleko hiruhilekoan'], none: ['No data on home sales.', 'Sense dada de compravendes.', 'Sen dato de compravendas.', 'Salerosketei buruzko daturik ez.'], absU: ['homes sold', 'habitatges venuts', 'vivendas vendidas', 'saldutako etxebizitza'] },
  crim: { name: ['Criminal offences', 'Infraccions penals', 'Infraccións penais', 'Arau-hauste penalak'], suffix: POR_MIL, none: ['No data: only published for municipalities with more than 20,000 inhabitants.', 'Sense dada: només es publica per als municipis de més de 20.000 habitants.', 'Sen dato: só se publica para os concellos de máis de 20.000 habitantes.', 'Daturik ez: 20.000 biztanletik gorako udalerrietarako bakarrik argitaratzen da.'] },
  tur: { name: ['Tourist dwellings', 'Habitatges turístics', 'Vivendas turísticas', 'Etxebizitza turistikoak'], suffix: PCT_VIV, none: ['No data on tourist dwellings.', 'Sense dada d\'habitatges turístics.', 'Sen dato de vivendas turísticas.', 'Etxebizitza turistikoei buruzko daturik ez.'] },
  ayGas: { name: ['Council spending', 'Despesa de l\'ajuntament', 'Gasto do concello', 'Udalaren gastua'], suffix: EUR_HAB, none: SIN_CUENTAS },
  ayImp: { name: ['Council taxes and fees', 'Impostos i taxes de l\'ajuntament', 'Impostos e taxas do concello', 'Udalaren zergak eta tasak'], suffix: EUR_HAB, none: SIN_CUENTAS },
  aySal: { name: ['Council surplus or deficit', 'Superàvit o dèficit de l\'ajuntament', 'Superávit ou déficit do concello', 'Udalaren superabita edo defizita'], suffix: EUR_HAB, none: SIN_CUENTAS },
  aySoc: { name: ['Council social spending', 'Despesa social de l\'ajuntament', 'Gasto social do concello', 'Udalaren gizarte-gastua'], suffix: EUR_HAB, none: SIN_CUENTAS },
  ayDeu: { name: ['Council debt', 'Deute de l\'ajuntament', 'Débeda do concello', 'Udalaren zorra'], suffix: EUR_HAB, none: ['No debt data: the Ministry of Finance does not give the council\'s debt in its latest report.', 'Sense dada de deute: Hisenda no dona el de l\'ajuntament en el seu últim informe.', 'Sen dato de débeda: Facenda non dá a do concello no seu último informe.', 'Zorrari buruzko daturik ez: Ogasunak ez du udalarena ematen bere azken txostenean.'] },
  alc: { name: ['Mayor\'s salary', 'Sou de l\'alcalde', 'Soldo do alcalde', 'Alkatearen soldata'], suffix: EUR_ANO, none: ['No data: the council has not sent its data to the Civil Service ministry.', 'Sense dada: l\'ajuntament no ha enviat les seves dades a Funció Pública.', 'Sen dato: o concello non mandou os seus datos a Función Pública.', 'Daturik ez: udalak ez dizkio bere datuak Funtzio Publikoari bidali.'] },
  ibi: { name: ['Urban property tax rate (IBI)', 'Tipus de l\'IBI urbà', 'Tipo do IBI urbano', 'Hiri-OHZaren tasa (IBI)'], suffix: ['%', '%', '%', '%'], none: SIN_VASCO },
  ivtm: { name: ['Vehicle tax (12 to 16 fiscal hp car)', 'Impost de circulació (cotxe de 12 a 16 CV)', 'Imposto de circulación (coche de 12 a 16 CV)', 'Zirkulazio-zerga (12-16 CVko autoa)'], suffix: EUR_ANO, none: SIN_VASCO },
  vac: { name: ['Empty dwellings (2021 Census)', 'Habitatges buits (Cens 2021)', 'Vivendas baleiras (Censo 2021)', 'Etxebizitza hutsak (2021eko Errolda)'], suffix: PCT_VIV, none: ['No data: INE only gives it for about 3,100 municipalities.', 'Sense dada: l\'INE només la dona per a uns 3.100 municipis.', 'Sen dato: o INE só o dá para uns 3.100 concellos.', 'Daturik ez: INEk 3.100 udalerri ingururentzat bakarrik ematen du.'] },
  nop: { name: ['Dwellings that are not a main residence (2021 Census)', 'Habitatges que no són residència habitual (Cens 2021)', 'Vivendas que non son residencia habitual (Censo 2021)', 'Ohiko bizileku ez diren etxebizitzak (2021eko Errolda)'], suffix: PCT_VIV, none: ['No Census data.', 'Sense dada del Cens.', 'Sen dato do Censo.', 'Erroldako daturik ez.'] },
};

/** Rótulos de las fichas de comunidad, provincia y municipio. */
export const UI_TERRITORIO: Record<Idioma, Record<string, string>> = {
  en: {
    personas: 'people', avance: 'preliminary', provisional: 'provisional', anos: 'years',
    colInd: 'Indicator', colValor: 'Latest figure', colPuesto: 'Rank', colEspana: 'Spain', tituloTerr: '{x}: unemployment, income, housing and more', mayores: 'Largest municipalities', provinciasDe: 'Provinces of {x}', todosMunis: 'All {n} municipalities', inicio: 'Home', tablaNota: 'Rank: position among the {nivel}, from highest to lowest value. Each name leads to the indicator page.',
    territorios: 'Regions', territoriosLead: 'Every autonomous region and province with all its data, its position among the others and the figure for Spain. Each municipality has its own page too.',
    comunidades: 'Autonomous regions', provincias: 'Provinces', comunidad: 'Autonomous region', ciudad: 'Autonomous city', provincia: 'Province', provinciaDe: 'Province of {x}', municipio: 'Municipality',
    datosDe: '{n} figures for {x}, each with its period, its position among the {nivel} and the figure for Spain.', nivelCcaa: 'regions', nivelProv: 'provinces',
    lo: 'At a glance', puesto: '{p} of {t}', espana: 'Spain', todos: 'All the data', municipios: 'Municipalities', municipiosLead: 'Every municipality in {x}, from largest to smallest. Each name leads to its page.',
    habitantes: 'inhabitants', leerEs: 'See this page in Spanish, with maps, charts and more', verFicha: 'Indicator',
    muniLead1: '{x} is a municipality in the province of {p} with {n} inhabitants ({t}).', muniPuesto: 'By population it ranks {pos} out of {total} in Spain.',
    muniIgual: 'It has the same population as in {t}.', muniGana: 'Since {t} it has gained {x} of its population.', muniPierde: 'Since {t} it has lost {x} of its population.',
    susDatos: 'Its data', sinPublicar: '{n} figures not published for {x}', vecinos: 'Its neighbours', colMuni: 'Municipality', colHab: 'Inhabitants', colRenta: 'Income per person',
    notaVec: 'Population for {a} and income for {b}.', puestoEs: 'Rank {p} of {t} in Spain', porHab: ' (unemployed per inhabitant)', porCien: '{x} per 100 inhabitants', igualAno: 'Same as a year ago', enAno: '{x} in a year', desde: '{x} since {t}',
    encima: 'Above {x} of the municipalities in Spain', debajo: 'Below {x} of the municipalities in Spain', oMas: ' or more', oMenos: ' or less',
    fuentes: 'Sources: INE (population register, income, Census), SEPE (registered unemployment), Social Security (affiliates), Ministry of Finance (council accounts and taxes), Ministry of the Interior, Ministry of Housing and Civil Service.',
    tituloMuni: '{x}: population, unemployment, income and housing', descMuni: '{x} ({p}): {n} inhabitants. Official data and its position among the municipalities of Spain.', masMunis: 'More municipalities in {x}',
  },
  ca: {
    personas: 'persones', avance: 'avançament', provisional: 'provisional', anos: 'anys',
    colInd: 'Indicador', colValor: 'Última dada', colPuesto: 'Lloc', colEspana: 'Espanya', tituloTerr: '{x}: atur, renda, habitatge i més dades', mayores: 'Municipis més grans', provinciasDe: 'Províncies de {x}', todosMunis: 'Els {n} municipis', inicio: 'Inici', tablaNota: 'Lloc: posició entre les {nivel}, de més a menys. Cada nom porta a la fitxa de l\'indicador.',
    territorios: 'Territoris', territoriosLead: 'Cada comunitat autònoma i cada província amb totes les seves dades, el lloc que ocupa entre les altres i la dada d\'Espanya. Cada municipi també té la seva fitxa.',
    comunidades: 'Comunitats autònomes', provincias: 'Províncies', comunidad: 'Comunitat autònoma', ciudad: 'Ciutat autònoma', provincia: 'Província', provinciaDe: 'Província de {x}', municipio: 'Municipi',
    datosDe: '{n} dades de {x}, cadascuna amb el seu període, el seu lloc entre les {nivel} i la dada d\'Espanya.', nivelCcaa: 'comunitats', nivelProv: 'províncies',
    lo: 'D\'un cop d\'ull', puesto: '{p} de {t}', espana: 'Espanya', todos: 'Totes les dades', municipios: 'Municipis', municipiosLead: 'Tots els municipis de {x}, de més gran a més petit. Cada nom porta a la seva fitxa.',
    habitantes: 'habitants', leerEs: 'Veure aquesta pàgina en castellà, amb mapes, gràfiques i més', verFicha: 'Indicador',
    muniLead1: '{x} és un municipi de la província de {p} amb {n} habitants ({t}).', muniPuesto: 'Per població ocupa el lloc {pos} de {total} a Espanya.',
    muniIgual: 'Té els mateixos habitants que el {t}.', muniGana: 'Des del {t} ha guanyat un {x} de població.', muniPierde: 'Des del {t} ha perdut un {x} de població.',
    susDatos: 'Les seves dades', sinPublicar: '{n} dades que no es publiquen per a {x}', vecinos: 'Els seus veïns', colMuni: 'Municipi', colHab: 'Habitants', colRenta: 'Renda per persona',
    notaVec: 'Població de {a} i renda de {b}.', puestoEs: 'Lloc {p} de {t} a Espanya', porHab: ' (aturats per habitant)', porCien: '{x} per cada 100 habitants', igualAno: 'Igual que fa un any', enAno: '{x} en un any', desde: '{x} des del {t}',
    encima: 'Per sobre del {x} dels municipis d\'Espanya', debajo: 'Per sota del {x} dels municipis d\'Espanya', oMas: ' o més', oMenos: ' o menys',
    fuentes: 'Fonts: INE (padró, renda, Cens), SEPE (atur registrat), Seguretat Social (afiliats), Hisenda (comptes i impostos municipals), Interior, Ministeri d\'Habitatge i Funció Pública.',
    tituloMuni: '{x}: població, atur, renda i habitatge', descMuni: '{x} ({p}): {n} habitants. Dades oficials i el seu lloc entre els municipis d\'Espanya.', masMunis: 'Més municipis de {x}',
  },
  gl: {
    personas: 'persoas', avance: 'avance', provisional: 'provisional', anos: 'anos',
    colInd: 'Indicador', colValor: 'Último dato', colPuesto: 'Posto', colEspana: 'España', tituloTerr: '{x}: paro, renda, vivenda e máis datos', mayores: 'Concellos máis grandes', provinciasDe: 'Provincias de {x}', todosMunis: 'Os {n} concellos', inicio: 'Inicio', tablaNota: 'Posto: posición entre as {nivel}, de maior a menor. Cada nome leva á ficha do indicador.',
    territorios: 'Territorios', territoriosLead: 'Cada comunidade autónoma e cada provincia con todos os seus datos, o posto que ocupa entre as demais e o dato de España. Cada concello tamén ten a súa ficha.',
    comunidades: 'Comunidades autónomas', provincias: 'Provincias', comunidad: 'Comunidade autónoma', ciudad: 'Cidade autónoma', provincia: 'Provincia', provinciaDe: 'Provincia de {x}', municipio: 'Concello',
    datosDe: '{n} datos de {x}, cada un co seu período, o seu posto entre as {nivel} e o dato de España.', nivelCcaa: 'comunidades', nivelProv: 'provincias',
    lo: 'Dunha ollada', puesto: '{p} de {t}', espana: 'España', todos: 'Todos os datos', municipios: 'Concellos', municipiosLead: 'Todos os concellos de {x}, de maior a menor. Cada nome leva á súa ficha.',
    habitantes: 'habitantes', leerEs: 'Ver esta páxina en castelán, con mapas, gráficas e máis', verFicha: 'Indicador',
    muniLead1: '{x} é un concello da provincia de {p} con {n} habitantes ({t}).', muniPuesto: 'Por poboación ocupa o posto {pos} de {total} en España.',
    muniIgual: 'Ten os mesmos habitantes que en {t}.', muniGana: 'Desde {t} gañou un {x} de poboación.', muniPierde: 'Desde {t} perdeu un {x} de poboación.',
    susDatos: 'Os seus datos', sinPublicar: '{n} datos que non se publican para {x}', vecinos: 'Os seus veciños', colMuni: 'Concello', colHab: 'Habitantes', colRenta: 'Renda por persoa',
    notaVec: 'Poboación de {a} e renda de {b}.', puestoEs: 'Posto {p} de {t} en España', porHab: ' (parados por habitante)', porCien: '{x} por cada 100 habitantes', igualAno: 'Igual que hai un ano', enAno: '{x} nun ano', desde: '{x} desde {t}',
    encima: 'Por riba do {x} dos concellos de España', debajo: 'Por baixo do {x} dos concellos de España', oMas: ' ou máis', oMenos: ' ou menos',
    fuentes: 'Fontes: INE (padrón, renda, Censo), SEPE (paro rexistrado), Seguridade Social (afiliados), Facenda (contas e impostos municipais), Interior, Ministerio de Vivenda e Función Pública.',
    tituloMuni: '{x}: poboación, paro, renda e vivenda', descMuni: '{x} ({p}): {n} habitantes. Datos oficiais e o seu posto entre os concellos de España.', masMunis: 'Máis concellos de {x}',
  },
  eu: {
    personas: 'pertsona', avance: 'aurrerapena', provisional: 'behin-behinekoa', anos: 'urte',
    colInd: 'Adierazlea', colValor: 'Azken datua', colPuesto: 'Postua', colEspana: 'Espainia', tituloTerr: '{x}: langabezia, errenta, etxebizitza eta gehiago', mayores: 'Udalerri handienak', provinciasDe: '{x}: probintziak', todosMunis: '{n} udalerriak', inicio: 'Hasiera', tablaNota: 'Postua: {nivel} arteko posizioa, handienetik txikienera. Izen bakoitzak adierazlearen fitxara darama.',
    territorios: 'Lurraldeak', territoriosLead: 'Autonomia-erkidego eta probintzia bakoitza bere datu guztiekin, besteen artean duen postuarekin eta Espainiako datuarekin. Udalerri bakoitzak ere badu bere fitxa.',
    comunidades: 'Autonomia-erkidegoak', provincias: 'Probintziak', comunidad: 'Autonomia-erkidegoa', ciudad: 'Hiri autonomoa', provincia: 'Probintzia', provinciaDe: '{x} probintzia', municipio: 'Udalerria',
    datosDe: '{x}: {n} datu, bakoitza bere aldiarekin, {nivel} artean duen postuarekin eta Espainiako datuarekin.', nivelCcaa: 'erkidegoen', nivelProv: 'probintzien',
    lo: 'Begirada batean', puesto: '{p}/{t}', espana: 'Espainia', todos: 'Datu guztiak', municipios: 'Udalerriak', municipiosLead: '{x}: udalerri guztiak, handienetik txikienera. Izen bakoitzak bere fitxara darama.',
    habitantes: 'biztanle', leerEs: 'Ikusi orri hau gaztelaniaz, mapa, grafiko eta gehiagorekin', verFicha: 'Adierazlea',
    muniLead1: '{x} {p} probintziako udalerria da, {n} biztanlerekin ({t}).', muniPuesto: 'Biztanleriaren arabera, {pos}. postuan dago Espainiako {total} udalerrien artean.',
    muniIgual: '{t}an bezainbeste biztanle ditu.', muniGana: '{t}tik, biztanleriaren {x} irabazi du.', muniPierde: '{t}tik, biztanleriaren {x} galdu du.',
    susDatos: 'Bere datuak', sinPublicar: '{x}: argitaratzen ez diren {n} datu', vecinos: 'Bere auzokideak', colMuni: 'Udalerria', colHab: 'Biztanleak', colRenta: 'Errenta pertsonako',
    notaVec: 'Biztanleria: {a}. Errenta: {b}.', puestoEs: '{p}. postua Espainiako {t}en artean', porHab: ' (langabeak biztanleko)', porCien: '{x} 100 biztanleko', igualAno: 'Duela urtebete bezala', enAno: '{x} urtebetean', desde: '{x} {t}tik',
    encima: 'Espainiako udalerrien {x} baino gorago', debajo: 'Espainiako udalerrien {x} baino beherago', oMas: ' edo gehiago', oMenos: ' edo gutxiago',
    fuentes: 'Iturriak: INE (errolda, errenta, Errolda orokorra), SEPE (erregistratutako langabezia), Gizarte Segurantza (afiliatuak), Ogasuna (udal-kontuak eta -zergak), Barne Ministerioa, Etxebizitza Ministerioa eta Funtzio Publikoa.',
    tituloMuni: '{x}: biztanleria, langabezia, errenta eta etxebizitza', descMuni: '{x} ({p}): {n} biztanle. Datu ofizialak eta Espainiako udalerrien artean duen postua.', masMunis: '{x}: udalerri gehiago',
  },
};
