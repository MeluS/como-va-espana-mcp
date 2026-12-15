// /mundo/ (España frente a la OCDE y el G20, y las previsiones del FMI) en inglés, catalán, gallego y euskera: nombre,
// unidad y nota de cada comparación de data/mundo/comparativa.json, los temas, las variables de las previsiones y las
// fuentes, en el orden [en, ca, gl, eu]. La prueba traducciones.test.mjs falla si llega una comparación sin traducir.
import type { Idioma } from './unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_MUNDO: Cuatro = ['world', 'mon', 'mundo', 'mundua'];
export const mundoHref = (l: Idioma, k?: string) => `/${l}/${RUTA_MUNDO[K[l]]}/${k ? `${k}/` : ''}`;
/** El nombre de la página en el pie de cada lengua. */
export const PIE_MUNDO: Cuatro = ['Spain in the world', 'Espanya al món', 'España no mundo', 'Espainia munduan'];
export const pieMundo = (l: Idioma) => ({ href: mundoHref(l), name: PIE_MUNDO[K[l]] });

export const TEMAS_MUNDO_L: Record<string, Cuatro> = {
  'economia': ['Economy', 'Economia', 'Economía', 'Ekonomia'],
  'empleo': ['Jobs', 'Ocupació', 'Emprego', 'Enplegua'],
  'precios': ['Prices', 'Preus', 'Prezos', 'Prezioak'],
  'cuentas-publicas': ['Public finances', 'Comptes públics', 'Contas públicas', 'Kontu publikoak'],
  'sociedad': ['Population and society', 'Població i societat', 'Poboación e sociedade', 'Biztanleria eta gizartea'],
  'servicios-publicos': ['Health, education and research', 'Sanitat, educació i recerca', 'Sanidade, educación e investigación', 'Osasuna, hezkuntza eta ikerketa'],
  'energia-clima': ['Energy and climate', 'Energia i clima', 'Enerxía e clima', 'Energia eta klima'],
};

/** Unidad de cada comparación, tal como la escribe data/mundo, en las cuatro lenguas. */
export const UNIDADES_MUNDO: Record<string, Cuatro> = {
  '%': ['%', '%', '%', '%'],
  'dólares internacionales': ['international dollars', 'dòlars internacionals', 'dólares internacionais', 'nazioarteko dolarrak'],
  'dólares internacionales de 2021': ['2021 international dollars', 'dòlars internacionals de 2021', 'dólares internacionais de 2021', '2021eko nazioarteko dolarrak'],
  'dólares en paridad de poder de compra': ['dollars at purchasing power parity', 'dòlars en paritat de poder de compra', 'dólares en paridade de poder de compra', 'dolarrak erosahalmen-parekotasunean'],
  '% del PIB': ['% of GDP', '% del PIB', '% do PIB', 'BPGaren gainean'],
  '% de la población activa': ['% of the labour force', '% de la població activa', '% da poboación activa', 'biztanleria aktiboaren gainean'],
  '% de los activos de esa edad': ['% of the labour force of that age', '% dels actius d\'aquesta edat', '% dos activos desa idade', 'adin horretako aktiboen gainean'],
  '% de las mujeres de 15 años o más': ['% of women aged 15 or over', '% de les dones de 15 anys o més', '% das mulleres de 15 anos ou máis', '15 urteko edo gehiagoko emakumeen gainean'],
  'horas': ['hours', 'hores', 'horas', 'ordu'],
  '% del coste laboral': ['% of labour cost', '% del cost laboral', '% do custo laboral', 'lan-kostuaren gainean'],
  '% del sueldo neto': ['% of net pay', '% del sou net', '% do soldo neto', 'soldata garbiaren gainean'],
  'años': ['years', 'anys', 'anos', 'urte'],
  'hijos': ['children', 'fills', 'fillos', 'seme-alaba'],
  '% de la población': ['% of the population', '% de la població', '% da poboación', 'biztanleriaren gainean'],
  'de 0 a 100': ['from 0 to 100', 'de 0 a 100', 'de 0 a 100', '0tik 100era'],
  'por 100.000 habitantes': ['per 100,000 inhabitants', 'per 100.000 habitants', 'por 100.000 habitantes', '100.000 biztanleko'],
  'toneladas': ['tonnes', 'tones', 'toneladas', 'tona'],
  '% del consumo final de energía': ['% of final energy consumption', '% del consum final d\'energia', '% do consumo final de enerxía', 'azken energia-kontsumoaren gainean'],
};

/** Nombre y nota de cada comparación: [nombre, nota] en cada lengua. */
export const COMPARACIONES: Record<string, [Cuatro, Cuatro?]> = {
  'pib-por-habitante': [
    ['GDP per inhabitant at purchasing power parity', 'PIB per habitant en paritat de poder de compra', 'PIB por habitante en paridade de poder de compra', 'Biztanleko BPG erosahalmen-parekotasunean'],
    ['In current international dollars: it discounts the difference in prices between countries, so it compares what can be bought and not the exchange rate.', 'En dòlars internacionals corrents: descompta la diferència de preus entre països, de manera que compara el que es pot comprar i no el canvi de la moneda.', 'En dólares internacionais correntes: desconta a diferenza de prezos entre países, así que compara o que se pode mercar e non o cambio da moeda.', 'Uneko nazioarteko dolarretan: herrialdeen arteko prezio-aldea kentzen du; beraz, eros daitekeena alderatzen du, ez moneta-truke tasa.'],
  ],
  'crecimiento-pib': [
    ['GDP growth', 'Creixement del PIB', 'Crecemento do PIB', 'BPGaren hazkundea'],
    ['Annual change in GDP after inflation.', 'Variació anual del PIB descomptada la inflació.', 'Variación anual do PIB descontada a inflación.', 'BPGaren urteko aldakuntza, inflazioa kenduta.'],
  ],
  'pib-por-ocupado': [
    ['GDP per person employed', 'PIB per persona ocupada', 'PIB por persoa ocupada', 'Landun bakoitzeko BPG'],
    ['What each person in work produces on average, at purchasing power parity and 2021 prices. It is a measure of productivity.', 'El que produeix de mitjana cada persona amb feina, en paritat de poder de compra i a preus de 2021. És una mesura de la productivitat.', 'O que produce de media cada persoa con emprego, en paridade de poder de compra e a prezos de 2021. É unha medida da produtividade.', 'Enplegua duen pertsona bakoitzak batez beste ekoizten duena, erosahalmen-parekotasunean eta 2021eko prezioetan. Produktibitatearen neurri bat da.'],
  ],
  'salario-medio': [
    ['Average annual wage', 'Salari mitjà anual', 'Salario medio anual', 'Urteko batez besteko soldata'],
    ['Average gross annual wage of a full-time employee, at constant prices and purchasing power parity. OECD countries only.', 'Salari brut mitjà d\'un assalariat a temps complet en un any, a preus constants i en paritat de poder de compra. Només països de l\'OCDE.', 'Salario bruto medio dun asalariado a tempo completo nun ano, a prezos constantes e en paridade de poder de compra. Só países da OCDE.', 'Lanaldi osoko soldatapeko baten urteko batez besteko soldata gordina, prezio konstanteetan eta erosahalmen-parekotasunean. ELGAko herrialdeak bakarrik.'],
  ],
  'exportaciones': [['Exports of goods and services', 'Exportacions de béns i serveis', 'Exportacións de bens e servizos', 'Ondasun eta zerbitzuen esportazioak']],
  'inflacion': [
    ['Inflation', 'Inflació', 'Inflación', 'Inflazioa'],
    ['Average annual change in consumer prices.', 'Variació mitjana anual dels preus de consum.', 'Variación media anual dos prezos de consumo.', 'Kontsumo-prezioen urteko batez besteko aldakuntza.'],
  ],
  'tasa-de-paro': [
    ['Unemployment rate', 'Taxa d\'atur', 'Taxa de paro', 'Langabezia-tasa'],
    ['Harmonised estimate by the International Labour Organization, with the same definition for every country.', 'Estimació harmonitzada de l\'Organització Internacional del Treball, amb la mateixa definició per a tots els països.', 'Estimación harmonizada da Organización Internacional do Traballo, coa mesma definición para todos os países.', 'Lanaren Nazioarteko Erakundearen estimazio harmonizatua, herrialde guztientzat definizio berarekin.'],
  ],
  'paro-juvenil': [
    ['Unemployment among young people aged 15 to 24', 'Atur dels joves de 15 a 24 anys', 'Paro da mocidade de 15 a 24 anos', '15 eta 24 urte bitarteko gazteen langabezia'],
    ['Harmonised estimate by the International Labour Organization.', 'Estimació harmonitzada de l\'Organització Internacional del Treball.', 'Estimación harmonizada da Organización Internacional do Traballo.', 'Lanaren Nazioarteko Erakundearen estimazio harmonizatua.'],
  ],
  'actividad-femenina': [
    ['Women in the labour force', 'Dones actives', 'Mulleres activas', 'Emakume aktiboak'],
    ['Women who work or are looking for work. Harmonised estimate by the International Labour Organization.', 'Dones que treballen o busquen feina. Estimació harmonitzada de l\'Organització Internacional del Treball.', 'Mulleres que traballan ou buscan traballo. Estimación harmonizada da Organización Internacional do Traballo.', 'Lan egiten duten edo lana bilatzen duten emakumeak. Lanaren Nazioarteko Erakundearen estimazio harmonizatua.'],
  ],
  'horas-trabajadas': [
    ['Hours worked per year per person employed', 'Hores treballades a l\'any per persona ocupada', 'Horas traballadas ao ano por persoa ocupada', 'Landun bakoitzak urtean lan egindako orduak'],
    ['Hours actually worked in the year divided by the number of people employed, counting full-time and part-time jobs. The OECD warns that it is better for seeing how a country evolves than for comparing countries, because each one\'s sources differ.', 'Hores efectivament treballades a l\'any dividides entre el nombre d\'ocupats, comptant jornades completes i parcials. L\'OCDE avisa que serveix més per veure l\'evolució d\'un país que per comparar països, perquè les fonts de cadascun difereixen.', 'Horas efectivamente traballadas no ano divididas entre o número de ocupados, contando xornadas completas e parciais. A OCDE avisa de que serve mellor para ver a evolución dun país que para comparar países, porque as fontes de cada un difiren.', 'Urtean benetan lan egindako orduak, landun kopuruarekin zatituta, lanaldi osoak eta partzialak kontuan hartuta. ELGAk ohartarazten du herrialde baten bilakaera ikusteko hobea dela herrialdeak alderatzeko baino, bakoitzaren iturriak desberdinak direlako.'],
  ],
  'deuda-publica': [
    ['Public debt', 'Deute públic', 'Débeda pública', 'Zor publikoa'],
    ['Gross debt of all public administrations according to the IMF, which does not use the same definition as the EU\'s excessive deficit procedure.', 'Deute brut del conjunt de les administracions públiques segons l\'FMI, que no fa servir la mateixa definició que el procediment de dèficit excessiu de la UE.', 'Débeda bruta do conxunto das administracións públicas segundo o FMI, que non usa a mesma definición que o procedemento de déficit excesivo da UE.', 'Administrazio publiko guztien zor gordina NDFren arabera; NDFk ez du EBko gehiegizko defizitaren prozeduraren definizio bera erabiltzen.'],
  ],
  'saldo-publico': [
    ['Public finance balance', 'Saldo dels comptes públics', 'Saldo das contas públicas', 'Kontu publikoen saldoa'],
    ['Revenue minus expenditure of all public administrations: negative is a deficit and positive, a surplus.', 'Ingressos menys despeses del conjunt de les administracions públiques: en negatiu és dèficit i en positiu, superàvit.', 'Ingresos menos gastos do conxunto das administracións públicas: en negativo é déficit e en positivo, superávit.', 'Administrazio publiko guztien diru-sarrerak ken gastuak: negatiboan defizita da, eta positiboan, superabita.'],
  ],
  'ingresos-por-impuestos': [
    ['Revenue from taxes and social contributions', 'Ingressos per impostos i cotitzacions', 'Ingresos por impostos e cotizacións', 'Zergen eta kotizazioen bidezko diru-sarrerak'],
    ['What all administrations collect in taxes and social contributions (what is usually called the tax burden). OECD countries only.', 'El que recapten totes les administracions per impostos i cotitzacions socials (el que se sol anomenar pressió fiscal). Només països de l\'OCDE.', 'O que recadan todas as administracións por impostos e cotizacións sociais (o que adoita chamarse presión fiscal). Só países da OCDE.', 'Administrazio guztiek zergen eta gizarte-kotizazioen bidez biltzen dutena (presio fiskala deitu ohi dena). ELGAko herrialdeak bakarrik.'],
  ],
  'cuna-fiscal': [
    ['Tax wedge on wages', 'Falca fiscal sobre el sou', 'Cuña fiscal sobre o soldo', 'Soldataren gaineko zerga-ziria'],
    ['What income tax and social contributions (employee\'s and employer\'s) take, minus benefits, out of what a single employee without children on the average wage costs the company. OECD countries only.', 'El que s\'emporten l\'impost sobre la renda i les cotitzacions socials (del treballador i de l\'empresa), descomptades les prestacions, del que li costa a l\'empresa un assalariat solter i sense fills amb el salari mitjà. Només països de l\'OCDE.', 'O que levan o imposto sobre a renda e as cotizacións sociais (do traballador e da empresa), descontadas as prestacións, do que lle custa á empresa un asalariado solteiro e sen fillos co salario medio. Só países da OCDE.', 'Errentaren gaineko zergak eta gizarte-kotizazioek (langilearenak eta enpresarenak), prestazioak kenduta, eramaten dutena, batez besteko soldata duen soltero eta seme-alabarik gabeko soldatapeko batek enpresari kostatzen dionetik. ELGAko herrialdeak bakarrik.'],
  ],
  'pension-sobre-sueldo': [
    ['Pension compared with last wage', 'Pensió respecte a l\'últim sou', 'Pensión fronte ao último soldo', 'Pentsioa azken soldatarekin alderatuta'],
    ['Net replacement rate: the first pension as a percentage of the last wage, both after taxes and contributions, of a man who starts work today on the average wage and contributes throughout his career, under each country\'s rules in that year. It is an OECD projection (Pensions at a Glance), not what today\'s retirees receive. Mandatory pensions only.', 'Taxa de substitució neta: la primera pensió en percentatge de l\'últim sou, tots dos després d\'impostos i cotitzacions, d\'un home que comença a treballar avui amb el salari mitjà i cotitza tota la carrera, amb les regles de cada país aquell any. És una projecció de l\'OCDE (Pensions at a Glance), no el que cobren els jubilats d\'avui. Només pensions obligatòries.', 'Taxa de substitución neta: a primeira pensión en porcentaxe do último soldo, os dous despois de impostos e cotizacións, dun home que empeza a traballar hoxe co salario medio e cotiza toda a súa carreira, coas regras de cada país nese ano. É unha proxección da OCDE (Pensions at a Glance), non o que cobran os xubilados de hoxe. Só pensións obrigatorias.', 'Ordezkapen-tasa garbia: lehen pentsioa azken soldataren ehuneko gisa, biak zergen eta kotizazioen ondoren, gaur batez besteko soldatarekin lanean hasi eta lan-ibilbide osoan kotizatzen duen gizon batena, urte horretan herrialde bakoitzeko arauekin. ELGAren proiekzio bat da (Pensions at a Glance), ez gaurko erretiratuek kobratzen dutena. Derrigorrezko pentsioak bakarrik.'],
  ],
  'esperanza-de-vida': [['Life expectancy at birth', 'Esperança de vida en néixer', 'Esperanza de vida ao nacer', 'Bizi-itxaropena jaiotzean']],
  'fecundidad': [['Children per woman', 'Fills per dona', 'Fillos por muller', 'Seme-alabak emakume bakoitzeko']],
  'mayores-de-65': [['Population aged 65 or over', 'Població de 65 anys o més', 'Poboación de 65 anos ou máis', '65 urteko edo gehiagoko biztanleria']],
  'gini': [
    ['Income inequality (Gini index)', 'Desigualtat d\'ingressos (índex de Gini)', 'Desigualdade de ingresos (índice de Gini)', 'Diru-sarreren desberdintasuna (Gini indizea)'],
    ['From 0 (everyone has the same income) to 100 (one person has all of it). It comes from surveys that not every country carries out every year, so there are fewer countries and different years.', 'De 0 (tothom ingressa el mateix) a 100 (una persona ho ingressa tot). Surt d\'enquestes que no tots els països fan cada any, així que hi ha menys països i anys diferents.', 'De 0 (todos ingresan o mesmo) a 100 (unha persoa ingrésao todo). Sae de enquisas que non todos os países fan cada ano, así que hai menos países e anos distintos.', '0tik (denek berdin jasotzen dute) 100era (pertsona batek dena jasotzen du). Herrialde guztiek urtero egiten ez dituzten inkestetatik ateratzen da; beraz, herrialde gutxiago eta urte desberdinak daude.'],
  ],
  'homicidios': [
    ['Homicides', 'Homicidis', 'Homicidios', 'Homizidioak'],
    ['Intentional homicides recorded (United Nations Office on Drugs and Crime).', 'Homicidis intencionats registrats (Oficina de les Nacions Unides contra la Droga i el Delicte).', 'Homicidios intencionados rexistrados (Oficina das Nacións Unidas contra a Droga e o Delito).', 'Erregistratutako nahitako homizidioak (Nazio Batuen Droga eta Delituaren aurkako Bulegoa).'],
  ],
  'gasto-sanitario': [
    ['Health spending', 'Despesa en sanitat', 'Gasto en sanidade', 'Osasun-gastua'],
    ['Current health spending, public and private.', 'Despesa corrent en sanitat, pública i privada.', 'Gasto corrente en sanidade, público e privado.', 'Osasuneko gastu arrunta, publikoa eta pribatua.'],
  ],
  'gasto-educacion': [['Public spending on education', 'Despesa pública en educació', 'Gasto público en educación', 'Hezkuntzako gastu publikoa']],
  'gasto-i-d': [
    ['Spending on research and development', 'Despesa en recerca i desenvolupament', 'Gasto en investigación e desenvolvemento', 'Ikerketa eta garapeneko gastua'],
    ['Public and private R&D spending.', 'Despesa pública i privada en R+D.', 'Gasto público e privado en I+D.', 'I+Gko gastu publikoa eta pribatua.'],
  ],
  'emisiones-co2': [
    ['CO₂ emissions per inhabitant', 'Emissions de CO₂ per habitant', 'Emisións de CO₂ por habitante', 'Biztanleko CO₂ isurketak'],
    ['Without counting land use and forests.', 'Sense comptar l\'ús de la terra i els boscos.', 'Sen contar o uso da terra e os bosques.', 'Lurraren erabilera eta basoak kontatu gabe.'],
  ],
  'energia-renovable': [['Renewable energy', 'Energia renovable', 'Enerxía renovable', 'Energia berriztagarria']],
};

/** Variables de las previsiones del FMI. */
export const VARIABLES_FMI: Record<string, Cuatro> = {
  'pib': ['GDP growth', 'Creixement del PIB', 'Crecemento do PIB', 'BPGaren hazkundea'],
  'paro': ['Unemployment rate', 'Taxa d\'atur', 'Taxa de paro', 'Langabezia-tasa'],
  'inflacion': ['Average inflation for the year', 'Inflació mitjana de l\'any', 'Inflación media do ano', 'Urteko batez besteko inflazioa'],
  'deuda': ['Public debt', 'Deute públic', 'Débeda pública', 'Zor publikoa'],
  'saldo-publico': ['Public finance balance', 'Saldo dels comptes públics', 'Saldo das contas públicas', 'Kontu publikoen saldoa'],
  'saldo-exterior': ['Current account balance', 'Saldo per compte corrent', 'Saldo por conta corrente', 'Kontu korronteko saldoa'],
};

/** Zonas de las previsiones que no son países (los países van en src/i18n/paises.ts). */
export const ZONAS_FMI: Record<string, Cuatro> = {
  G163: ['Euro area', 'Zona euro', 'Zona euro', 'Euroguna'],
  G998: ['European Union', 'Unió Europea', 'Unión Europea', 'Europar Batasuna'],
  G110: ['Advanced economies', 'Economies avançades', 'Economías avanzadas', 'Ekonomia aurreratuak'],
  G001: ['World', 'Món', 'Mundo', 'Mundua'],
};

const MESES: Record<string, Cuatro> = {
  abril: ['April', 'abril', 'abril', 'apirila'], octubre: ['October', 'octubre', 'outubro', 'urria'],
  enero: ['January', 'gener', 'xaneiro', 'urtarrila'], julio: ['July', 'juliol', 'xullo', 'uztaila'],
};
const BASE_FUENTE: [RegExp, Cuatro][] = [
  [/^Banco Mundial, Indicadores del desarrollo mundial/, ['World Bank, World Development Indicators', 'Banc Mundial, Indicadors del desenvolupament mundial', 'Banco Mundial, Indicadores do desenvolvemento mundial', 'Munduko Bankua, Munduko Garapen Adierazleak']],
  [/^OCDE, salarios medios anuales/, ['OECD, average annual wages', 'OCDE, salaris mitjans anuals', 'OCDE, salarios medios anuais', 'ELGA, urteko batez besteko soldatak']],
  [/^OCDE, horas efectivamente trabajadas al año por ocupado/, ['OECD, hours actually worked per year per person employed', 'OCDE, hores efectivament treballades a l\'any per ocupat', 'OCDE, horas efectivamente traballadas ao ano por ocupado', 'ELGA, landun bakoitzak urtean benetan lan egindako orduak']],
  [/^OCDE, Estadísticas de ingresos públicos/, ['OECD, Revenue Statistics', 'OCDE, Estadístiques d\'ingressos públics', 'OCDE, Estatísticas de ingresos públicos', 'ELGA, Diru-sarrera publikoen estatistikak']],
  [/^OCDE, Taxing Wages \(cuña fiscal\)/, ['OECD, Taxing Wages (tax wedge)', 'OCDE, Taxing Wages (falca fiscal)', 'OCDE, Taxing Wages (cuña fiscal)', 'ELGA, Taxing Wages (zerga-ziria)']],
  [/^OCDE, Pensions at a Glance \(tasas de sustitución\)/, ['OECD, Pensions at a Glance (replacement rates)', 'OCDE, Pensions at a Glance (taxes de substitució)', 'OCDE, Pensions at a Glance (taxas de substitución)', 'ELGA, Pensions at a Glance (ordezkapen-tasak)']],
];
const FMI: Cuatro = ['International Monetary Fund, World Economic Outlook', 'Fons Monetari Internacional, Perspectives de l\'economia mundial', 'Fondo Monetario Internacional, Perspectivas da economía mundial', 'Nazioarteko Diru Funtsa, Munduko ekonomiaren ikuspegiak'];

/** La fuente de una comparación o de las previsiones en esa lengua (la edición del FMI cambia cada abril y octubre). */
export function fuenteMundo(l: Idioma, es: string): string {
  const k = K[l];
  for (const [re, t] of BASE_FUENTE) if (re.test(es)) return t[k];
  const m = es.match(/^Fondo Monetario Internacional, Perspectivas de la economía mundial(?:, (\w+) de (\d{4}))?/);
  if (m) {
    if (!m[1]) return FMI[k];
    const mes = MESES[m[1]]?.[k] ?? m[1];
    return `${FMI[k]}, ${l === 'en' ? `${mes} ${m[2]}` : l === 'eu' ? `${m[2]}ko ${mes}` : `${mes} de ${m[2]}`}`;
  }
  return es;
}

/** Si la fuente tiene traducción (la prueba traducciones.test.mjs falla con una fuente nueva sin ella). */
export const fuenteMundoTraducida = (es: string) => BASE_FUENTE.some(([re]) => re.test(es)) || /^Fondo Monetario Internacional, Perspectivas de la economía mundial/.test(es);

/** Edición de las previsiones («Perspectivas de la economía mundial, octubre de 2026») en esa lengua, sin el organismo. */
export const edicionFmi = (l: Idioma, edicion: string) => fuenteMundo(l, `Fondo Monetario Internacional, ${edicion}`).split(', ').slice(1).join(', ');

export const temaMundo = (l: Idioma, slug: string) => TEMAS_MUNDO_L[slug]?.[K[l]] ?? slug;
export const unidadMundo = (l: Idioma, u: string) => UNIDADES_MUNDO[u]?.[K[l]] ?? u;
export const nombreMundo = (l: Idioma, k: string, siNo: string) => COMPARACIONES[k]?.[0][K[l]] ?? siNo;
export const notaMundo = (l: Idioma, k: string) => COMPARACIONES[k]?.[1]?.[K[l]];
export const variableFmi = (l: Idioma, k: string, siNo: string) => VARIABLES_FMI[k]?.[K[l]] ?? siNo;
export const zonaFmi = (l: Idioma, code: string) => ZONAS_FMI[code]?.[K[l]];
