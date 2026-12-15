// /parametros/ (las cifras que fija una norma: salario mínimo, IPREM, IRAV, IRPH, interés legal, pensiones, butano...)
// en castellano, inglés, catalán, gallego y euskera. La página es un solo componente para las cinco lenguas
// (src/components/parametros/PaginaParametros.astro) y estos son sus textos.
//
// Los textos del fichero de datos (data/parametros/parametros.json) cambian sus cifras cada mes o cada año, así que se
// traducen «por su forma»: la clave es el texto en castellano con cada número cambiado por «#», y la traducción lleva
// {0}, {1}... en su lugar, que se rellenan con los números del texto escritos a la manera de cada lengua. Un texto con
// otra forma sale en castellano (lang="es"); scripts/traducciones.test.mjs falla si es un nombre, una unidad, un uso o un
// detalle. Las normas (títulos del BOE) se quedan en castellano, como las leyes. Traducción hecha a mano.
// Sin imports de node.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_PARAMETROS: Cuatro = ['official-figures', 'parametres-oficials', 'parametros-oficiais', 'parametro-ofizialak'];
export const parametrosHref = (l: Idioma | 'es') => (l === 'es' ? '/parametros/' : `/${l}/${RUTA_PARAMETROS[K[l]]}/`);

export const GRUPO_PARAMETRO: Record<string, Cuatro> = {
  'Salario y alquiler': ['Wages and rent', 'Salari i lloguer', 'Salario e aluguer', 'Soldata eta alokairua'],
  'Rentas y prestaciones': ['Incomes and benefits', 'Rendes i prestacions', 'Rendas e prestacións', 'Errentak eta prestazioak'],
  'Pensiones': ['Pensions', 'Pensions', 'Pensións', 'Pentsioak'],
  'Cotización': ['Social security contributions', 'Cotització', 'Cotización', 'Kotizazioa'],
  'Intereses': ['Interest rates', 'Interessos', 'Xuros', 'Interesak'],
  'Hipotecas': ['Mortgages', 'Hipoteques', 'Hipotecas', 'Hipotekak'],
  'Impuestos': ['Taxes', 'Impostos', 'Impostos', 'Zergak'],
  'Energía': ['Energy', 'Energia', 'Enerxía', 'Energia'],
};

/** Cómo se lee cada campo de `detalle`. */
export const DETALLE_L: Record<string, Cuatro> = {
  diario: ['Per day', 'Al dia', 'Ao día', 'Eguneko'],
  anual: ['Per year', 'A l\'any', 'Ao ano', 'Urteko'],
  anual_12_pagas: ['Per year, in 12 payments', 'A l\'any, en 12 pagues', 'Ao ano, en 12 pagas', 'Urteko, 12 ordainketatan'],
  anual_14_pagas: ['Per year, in 14 payments', 'A l\'any, en 14 pagues', 'Ao ano, en 14 pagas', 'Urteko, 14 ordainketatan'],
  base_minima_grupo_1: ['Minimum base for group 1 (graduates)', 'Base mínima del grup 1 (titulats superiors)', 'Base mínima do grupo 1 (titulados superiores)', '1. taldearen gutxieneko oinarria (goi-mailako tituludunak)'],
  base_minima_grupos_4_a_7: ['Minimum base for groups 4 to 7', 'Base mínima dels grups 4 a 7', 'Base mínima dos grupos 4 a 7', '4. taldetik 7.era arteko gutxieneko oinarria'],
  tipo_contingencias_comunes: ['Contribution for common contingencies', 'Cotització per contingències comunes', 'Cotización por continxencias comúns', 'Kontingentzia arrunten kotizazioa'],
  mei: ['Intergenerational Equity Mechanism (MEI)', 'Mecanisme d\'Equitat Intergeneracional (MEI)', 'Mecanismo de Equidade Interxeracional (MEI)', 'Belaunaldien arteko Ekitate Mekanismoa (MEI)'],
  reducido: ['Reduced', 'Reduït', 'Reducido', 'Murriztua'],
  superreducido: ['Super-reduced', 'Superreduït', 'Superreducido', 'Supermurriztua'],
  termino_fijo: ['Fixed charge', 'Terme fix', 'Termo fixo', 'Termino finkoa'],
  para: ['For', 'Per a', 'Para', 'Norentzat'],
};

/** Los textos del fichero, por su forma (los números, «#»). */
export const FORMAS_PARAMETRO: Record<string, Cuatro> = {
  // Nombres
  'IRAV (índice de referencia para la actualización anual del alquiler de vivienda)': ['IRAV (reference index for the annual update of housing rents)', 'IRAV (índex de referència per a l\'actualització anual del lloguer d\'habitatge)', 'IRAV (índice de referencia para a actualización anual do aluguer de vivenda)', 'IRAV (etxebizitza-alokairuaren urteko eguneratzerako erreferentzia-indizea)'],
  'Salario mínimo interprofesional': ['National minimum wage', 'Salari mínim interprofessional', 'Salario mínimo interprofesional', 'Lanbide arteko gutxieneko soldata'],
  'IPREM mensual': ['Monthly IPREM', 'IPREM mensual', 'IPREM mensual', 'Hileko IPREM'],
  'Ingreso mínimo vital de una persona sola': ['Minimum living income for a single person', 'Ingrés mínim vital d\'una persona sola', 'Ingreso mínimo vital dunha persoa soa', 'Bizitzeko gutxieneko diru-sarrera, pertsona bakarrarentzat'],
  'Pensión máxima': ['Maximum pension', 'Pensió màxima', 'Pensión máxima', 'Gehieneko pentsioa'],
  'Pensión no contributiva': ['Non-contributory pension', 'Pensió no contributiva', 'Pensión non contributiva', 'Kotizaziorik gabeko pentsioa'],
  'Subida de las pensiones contributivas': ['Rise in contributory pensions', 'Pujada de les pensions contributives', 'Suba das pensións contributivas', 'Kotizaziozko pentsioen igoera'],
  'Base máxima de cotización': ['Maximum contribution base', 'Base màxima de cotització', 'Base máxima de cotización', 'Gehieneko kotizazio-oinarria'],
  'Interés de demora en operaciones comerciales': ['Late-payment interest in commercial transactions', 'Interès de demora en operacions comercials', 'Xuro de mora en operacións comerciais', 'Merkataritza-eragiketetako berandutze-interesa'],
  'Interés de demora tributario': ['Late-payment interest on taxes', 'Interès de demora tributari', 'Xuro de mora tributario', 'Zerga-berandutzearen interesa'],
  'Interés legal del dinero': ['Statutory interest rate', 'Interès legal del diner', 'Xuro legal do diñeiro', 'Diruaren legezko interesa'],
  'Euríbor a un año (tipo oficial de referencia)': ['One-year Euribor (official reference rate)', 'Euríbor a un any (tipus oficial de referència)', 'Euríbor a un ano (tipo oficial de referencia)', 'Urtebeteko Euriborra (erreferentziako tasa ofiziala)'],
  'IRPH de las entidades de crédito': ['IRPH of credit institutions', 'IRPH de les entitats de crèdit', 'IRPH das entidades de crédito', 'Kreditu-erakundeen IRPHa'],
  'IRS a cinco años': ['Five-year IRS', 'IRS a cinc anys', 'IRS a cinco anos', 'Bost urteko IRSa'],
  'Tipo medio de los préstamos a la vivienda de la zona euro': ['Average rate on euro area home loans', 'Tipus mitjà dels préstecs a l\'habitatge de la zona euro', 'Tipo medio dos préstamos á vivenda da zona euro', 'Euroguneko etxebizitza-maileguen batez besteko tasa'],
  'IVA general': ['Standard VAT rate', 'IVA general', 'IVE xeral', 'BEZ orokorra'],
  'Precio máximo del butano, antes de impuestos': ['Maximum price of butane, before taxes', 'Preu màxim del butà, abans d\'impostos', 'Prezo máximo do butano, antes de impostos', 'Butanoaren gehieneko prezioa, zergak aurretik'],
  'Tarifa de último recurso del gas (TUR.#)': ['Regulated last-resort gas tariff (TUR.{0})', 'Tarifa d\'últim recurs del gas (TUR.{0})', 'Tarifa de último recurso do gas (TUR.{0})', 'Gasaren azken baliabideko tarifa (TUR.{0})'],
  // Unidades
  '%': ['%', '%', '%', '%'],
  '€ al mes (# pagas)': ['€ a month ({0} payments)', '€ al mes ({0} pagues)', '€ ao mes ({0} pagas)', '€ hilean ({0} ordainketa)'],
  '€ al mes (en # pagas)': ['€ a month (in {0} payments)', '€ al mes (en {0} pagues)', '€ ao mes (en {0} pagas)', '€ hilean ({0} ordainketatan)'],
  '€ al mes': ['€ a month', '€ al mes', '€ ao mes', '€ hilean'],
  '€ al año': ['€ a year', '€ l\'any', '€ ao ano', '€ urtean'],
  'céntimos por kilo': ['cents per kilo', 'cèntims per quilo', 'céntimos por quilo', 'zentimo kiloko'],
  'céntimos por kWh': ['cents per kWh', 'cèntims per kWh', 'céntimos por kWh', 'zentimo kWh-ko'],
  // Usos
  'En el alquiler de vivienda sujeto a la LAU, la renta se actualiza en el aniversario si hay cláusula expresa. Sin ella no hay actualización. El artículo # toma el último IRAV publicado en la fecha de actualización como límite general y como referencia si la cláusula no concreta el índice. Para aniversarios del # de octubre de # al # de diciembre de #, ambos incluidos, rige una limitación extraordinaria. Si la renta supera el precio máximo aplicable conforme al sistema de índices de precios de referencia, no cabe incremento. En los demás casos rige el nuevo pacto entre las partes dentro de los límites legales. Sin nuevo pacto, el incremento no puede superar el # %. Esta medida temporal se circunscribe a esos aniversarios de alquiler de vivienda.': [
    'In housing rentals under the LAU (Urban Leases Act), the rent is updated on the anniversary if the contract has an express clause; without one there is no update. Article {0} takes the latest IRAV published on the update date as the general limit, and as the reference if the clause does not specify the index. For anniversaries from {1} October {2} to {3} December {4}, both inclusive, an extraordinary limit applies. If the rent exceeds the maximum price under the reference price index system, no increase is allowed. In other cases, a new agreement between the parties applies within the legal limits. Without a new agreement, the increase cannot exceed {5}%. This temporary measure applies only to those housing rental anniversaries.',
    'En el lloguer d\'habitatge subjecte a la LAU, la renda s\'actualitza a l\'aniversari si hi ha clàusula expressa. Sense clàusula no hi ha actualització. L\'article {0} pren l\'últim IRAV publicat en la data d\'actualització com a límit general i com a referència si la clàusula no concreta l\'índex. Per als aniversaris del {1} d\'octubre de {2} al {3} de desembre de {4}, tots dos inclosos, regeix una limitació extraordinària. Si la renda supera el preu màxim aplicable d\'acord amb el sistema d\'índexs de preus de referència, no hi cap increment. En els altres casos regeix el nou pacte entre les parts dins dels límits legals. Sense nou pacte, l\'increment no pot superar el {5} %. Aquesta mesura temporal es limita a aquests aniversaris de lloguer d\'habitatge.',
    'No aluguer de vivenda suxeito á LAU, a renda actualízase no aniversario se hai cláusula expresa. Sen ela non hai actualización. O artigo {0} toma o último IRAV publicado na data de actualización como límite xeral e como referencia se a cláusula non concreta o índice. Para aniversarios do {1} de outubro de {2} ao {3} de decembro de {4}, ambos os dous incluídos, rexe unha limitación extraordinaria. Se a renda supera o prezo máximo aplicable conforme ao sistema de índices de prezos de referencia, non cabe incremento. Nos demais casos rexe o novo pacto entre as partes dentro dos límites legais. Sen novo pacto, o incremento non pode superar o {5} %. Esta medida temporal circunscríbese a eses aniversarios de aluguer de vivenda.',
    'LAUren menpeko etxebizitza-alokairuan, errenta urteurrenean eguneratzen da klausula espresua badago; klausularik gabe, ez dago eguneratzerik. {0}. artikuluak eguneratze-datan argitaratutako azken IRAVa hartzen du muga orokortzat, eta erreferentziatzat klausulak indizea zehazten ez badu. Ezohiko muga bat dago urteurren hauetarako: urriaren {1}a ({2}) eta abenduaren {3}a ({4}) bitartekoak, biak barne. Errentak erreferentziazko prezio-indizeen sistemaren araberako gehieneko prezioa gainditzen badu, ezin da igo. Gainerako kasuetan, alderdien arteko itun berria aplikatzen da, legezko mugen barruan. Itun berririk ez badago, igoerak ezin du % {5} gainditu. Aldi baterako neurri hau etxebizitza-alokairuen urteurren horietara mugatzen da.',
  ],
  'Lo menos que se puede pagar por una jornada completa; con # pagas, se reparte el importe de las #.': ['The least that can be paid for a full-time job; with {0} payments, the amount of the {1} is spread across them.', 'El mínim que es pot pagar per una jornada completa; amb {0} pagues, es reparteix l\'import de les {1}.', 'O menos que se pode pagar por unha xornada completa; con {0} pagas, repártese o importe das {1}.', 'Lanaldi oso baten truke ordain daitekeen gutxiena; {0} ordainketarekin, {1} ordainketen zenbatekoa banatzen da.'],
  'Indicador Público de Renta de Efectos Múltiples: la referencia para las ayudas, becas, la justicia gratuita y el subsidio por desempleo (el # % del IPREM).': ['Public Multiple-Effect Income Indicator: the reference for benefits, grants, free legal aid and the unemployment allowance ({0}% of the IPREM).', 'Indicador Públic de Renda d\'Efectes Múltiples: la referència per a les ajudes, beques, la justícia gratuïta i el subsidi per desocupació (el {0} % de l\'IPREM).', 'Indicador Público de Renda de Efectos Múltiples: a referencia para as axudas, bolsas, a xustiza gratuíta e o subsidio por desemprego (o {0} % do IPREM).', 'Ondorio Anitzeko Errenta Adierazle Publikoa: laguntzen, beken, doako justiziaren eta langabezia-sorospenaren erreferentzia (IPREMaren % {0}).'],
  'La cuantía para un hogar de un adulto: la pensión no contributiva anual dividida entre doce. Sube con cada adulto y menor más.': ['The amount for a household of one adult: the annual non-contributory pension divided by twelve. It rises with each additional adult and child.', 'La quantia per a una llar d\'un adult: la pensió no contributiva anual dividida entre dotze. Puja amb cada adult i menor més.', 'A contía para un fogar dun adulto: a pensión non contributiva anual dividida entre doce. Sobe con cada adulto e menor máis.', 'Heldu bakarreko etxe baterako zenbatekoa: kotizaziorik gabeko urteko pentsioa zati hamabi. Heldu eta adingabe bakoitzarekin igotzen da.'],
  'Lo más que puede cobrar al mes una pensión pública contributiva.': ['The most a contributory public pension can pay per month.', 'El màxim que pot cobrar al mes una pensió pública contributiva.', 'O máximo que pode cobrar ao mes unha pensión pública contributiva.', 'Kotizaziozko pentsio publiko batek hilean jaso dezakeen gehiena.'],
  'Lo que cobra al año, en # pagas, quien recibe una pensión no contributiva de jubilación o invalidez sin otros ingresos.': ['What someone receiving a non-contributory retirement or disability pension with no other income gets per year, in {0} payments.', 'El que cobra a l\'any, en {0} pagues, qui rep una pensió no contributiva de jubilació o invalidesa sense altres ingressos.', 'O que cobra ao ano, en {0} pagas, quen recibe unha pensión non contributiva de xubilación ou invalidez sen outros ingresos.', 'Beste diru-sarrerarik gabe erretiro- edo ezintasun-pentsio ez-kotizaziozkoa jasotzen duenak urtean jasotzen duena, {0} ordainketatan.'],
  'Lo que suben en el año las pensiones contributivas: la media del IPC de los doce meses anteriores a diciembre.': ['How much contributory pensions rise in the year: the average CPI of the twelve months to December.', 'El que pugen durant l\'any les pensions contributives: la mitjana de l\'IPC dels dotze mesos anteriors a desembre.', 'O que soben no ano as pensións contributivas: a media do IPC dos doce meses anteriores a decembro.', 'Kotizaziozko pentsioak urtean zenbat igotzen diren: abendua aurreko hamabi hilabeteetako KPIaren batez bestekoa.'],
  'El sueldo mensual a partir del cual ya no se cotiza más a la Seguridad Social (salvo la cotización de solidaridad).': ['The monthly salary above which no further Social Security contributions are paid (except the solidarity contribution).', 'El sou mensual a partir del qual ja no es cotitza més a la Seguretat Social (excepte la cotització de solidaritat).', 'O soldo mensual a partir do cal xa non se cotiza máis á Seguridade Social (salvo a cotización de solidariedade).', 'Hileko soldata, hortik aurrera Gizarte Segurantzari ez zaiona gehiago kotizatzen (elkartasun-kotizazioa izan ezik).'],
  'El que se puede cobrar a una empresa o administración que paga tarde una factura (Ley #/#): el tipo del BCE más # puntos.': ['The rate that can be charged to a company or public body that pays an invoice late (Law {0}/{1}): the ECB rate plus {2} points.', 'El que es pot cobrar a una empresa o administració que paga tard una factura (Llei {0}/{1}): el tipus del BCE més {2} punts.', 'O que se lle pode cobrar a unha empresa ou administración que paga tarde unha factura (Lei {0}/{1}): o tipo do BCE máis {2} puntos.', 'Faktura bat berandu ordaintzen duen enpresa edo administrazio bati kobra dakiokeena ({0}/{1} Legea): EBZren tasa gehi {2} puntu.'],
  'El que cobra Hacienda por las deudas tributarias pagadas tarde (el interés legal más un # %).': ['What the Tax Agency charges on tax debts paid late (the statutory interest rate plus {0}%).', 'El que cobra Hisenda per als deutes tributaris pagats tard (l\'interès legal més un {0} %).', 'O que cobra Facenda polas débedas tributarias pagadas tarde (o xuro legal máis un {0} %).', 'Ogasunak berandu ordaindutako zerga-zorrengatik kobratzen duena (legezko interesa gehi % {0}).'],
  'El interés que se aplica cuando una ley o un contrato remiten al «interés legal», por ejemplo en las deudas sin pactar.': ['The interest that applies when a law or contract refers to the “statutory interest rate”, for example on debts with no agreed rate.', 'L\'interès que s\'aplica quan una llei o un contracte remeten a l\'«interès legal», per exemple en els deutes sense pactar.', 'O xuro que se aplica cando unha lei ou un contrato remiten ao «xuro legal», por exemplo nas débedas sen pactar.', 'Lege edo kontratu batek «legezko interesera» jotzen duenean aplikatzen den interesa, adibidez itundu gabeko zorretan.'],
  'El que usan la mayoría de las hipotecas variables: la media del mes, publicada como tipo oficial.': ['The one most variable-rate mortgages use: the monthly average, published as an official rate.', 'El que fan servir la majoria de les hipoteques variables: la mitjana del mes, publicada com a tipus oficial.', 'O que usan a maioría das hipotecas variables: a media do mes, publicada como tipo oficial.', 'Hipoteka aldakor gehienek erabiltzen dutena: hilabeteko batez bestekoa, tasa ofizial gisa argitaratua.'],
  'El índice de referencia oficial de las hipotecas a más de tres años para vivienda libre.': ['The official reference index for mortgages of more than three years on unsubsidised housing.', 'L\'índex de referència oficial de les hipoteques a més de tres anys per a habitatge lliure.', 'O índice de referencia oficial das hipotecas a máis de tres anos para vivenda libre.', 'Etxebizitza libreko hiru urtetik gorako hipoteken erreferentziako indize ofiziala.'],
  'Permuta de tipos de interés a cinco años: referencia de algunas hipotecas a tipo fijo o mixto.': ['Five-year interest rate swap: the reference for some fixed or mixed-rate mortgages.', 'Permuta de tipus d\'interès a cinc anys: referència d\'algunes hipoteques a tipus fix o mixt.', 'Permuta de tipos de xuro a cinco anos: referencia dalgunhas hipotecas a tipo fixo ou mixto.', 'Bost urteko interes-tasen trukea: tasa finko edo mistoko hipoteka batzuen erreferentzia.'],
  'Entre uno y cinco años, referido al mes anterior; índice oficial que pueden citar las hipotecas.': ['Between one and five years, for the previous month; an official index that mortgages may refer to.', 'Entre un i cinc anys, referit al mes anterior; índex oficial que poden citar les hipoteques.', 'Entre un e cinco anos, referido ao mes anterior; índice oficial que poden citar as hipotecas.', 'Urtebetetik bost urtera bitartean, aurreko hilabeteari dagokiona; hipotekek aipa dezaketen indize ofiziala.'],
  'El tipo de IVA de la mayoría de productos y servicios.': ['The VAT rate on most goods and services.', 'El tipus d\'IVA de la majoria de productes i serveis.', 'O tipo de IVE da maioría de produtos e servizos.', 'Produktu eta zerbitzu gehienen BEZ tasa.'],
  'Lo más que puede costar la bombona de butano antes de impuestos: una de # kilos, # € sin impuestos (cálculo propio).': ['The most a butane cylinder can cost before taxes: a {0}-kilo one, {1} € before taxes (our own calculation).', 'El màxim que pot costar la bombona de butà abans d\'impostos: una de {0} quilos, {1} € sense impostos (càlcul propi).', 'O máximo que pode custar a bombona de butano antes de impostos: unha de {0} quilos, {1} € sen impostos (cálculo propio).', 'Butano-bonbona batek zergak aurretik izan dezakeen gehieneko prezioa: {0} kiloko batek {1} € zergarik gabe (kalkulu propioa).'],
  'El precio regulado del gas para los hogares que lo eligen, sin impuestos.': ['The regulated gas price for households that choose it, before taxes.', 'El preu regulat del gas per a les llars que l\'escullen, sense impostos.', 'O prezo regulado do gas para os fogares que o elixen, sen impostos.', 'Gasaren prezio arautua, aukeratzen duten etxeentzat, zergarik gabe.'],
  // Cálculos y detalles
  '# € al año entre #': ['{0} € a year divided by {1}', '{0} € l\'any entre {1}', '{0} € ao ano entre {1}', '{0} € urtean, zati {1}'],
  '# €': ['{0} €', '{0} €', '{0} €', '{0} €'],
  '# € (cuando la norma remite al salario mínimo anual con pagas extra)': ['{0} € (when the rule refers to the annual minimum wage with extra payments)', '{0} € (quan la norma remet al salari mínim anual amb pagues extra)', '{0} € (cando a norma remite ao salario mínimo anual con pagas extra)', '{0} € (araua aparteko ordainketak dituen urteko gutxieneko soldatara igortzen denean)'],
  '# % (# empresa, # trabajador)': ['{0}% ({1} employer, {2} employee)', '{0} % ({1} empresa, {2} treballador)', '{0} % ({1} empresa, {2} traballador)', '% {0} ({1} enpresak, {2} langileak)'],
  '# puntos': ['{0} points', '{0} punts', '{0} puntos', '{0} puntu'],
  '# %': ['{0}%', '{0} %', '{0} %', '% {0}'],
  '# € por cliente y mes': ['{0} € per customer per month', '{0} € per client i mes', '{0} € por cliente e mes', '{0} € bezero eta hilabete bakoitzeko'],
  'consumos de hasta # kWh al año, sin impuestos': ['consumption of up to {0} kWh a year, before taxes', 'consums de fins a {0} kWh l\'any, sense impostos', 'consumos de ata {0} kWh ao ano, sen impostos', 'urtean {0} kWh arteko kontsumoak, zergarik gabe'],
  'De los # países de la UE, # tienen salario mínimo nacional; los demás lo fijan por convenio.': ['Of the {0} EU countries, {1} have a national minimum wage; the rest set it through collective agreements.', 'Dels {0} països de la UE, {1} tenen salari mínim nacional; els altres el fixen per conveni.', 'Dos {0} países da UE, {1} teñen salario mínimo nacional; os demais fíxano por convenio.', 'EBko {0} herrialdeetatik, {1} herrialdek dute gutxieneko soldata nazionala; gainerakoek hitzarmen bidez finkatzen dute.'],
  // Lo que sigue (si cambia la forma, sale en castellano)
  'El INE lo publica cada mes, hacia mediados.': ['The INE publishes it every month, around mid-month.', 'L\'INE el publica cada mes, cap a mitjan mes.', 'O INE publícao cada mes, cara a mediados.', 'INEk hilero argitaratzen du, hilaren erdialdean.'],
  'El Tesoro publica el del semestre siguiente a primeros de enero y de julio.': ['The Treasury publishes the rate for the next half-year in early January and early July.', 'El Tresor publica el del semestre següent a primers de gener i de juliol.', 'O Tesouro publica o do semestre seguinte a primeiros de xaneiro e de xullo.', 'Diruzaintzak hurrengo seihilekokoa urtarrilaren eta uztailaren hasieran argitaratzen du.'],
};

const HUECO = /\d[\d.,]*\d|\d/g;
/** La forma de un texto: cada número, «#». */
export const formaDe = (s: string) => s.replace(HUECO, '#');
/** «1.221» → 1221; «40,70» → 40,7 con 2 decimales. Los años (cuatro cifras sin punto) se quedan como están. */
function numeroEs(x: string): { v: number; d: number } | null {
  if (/^\d{4}$/.test(x)) return null;
  const [ent, dec = ''] = x.split(',');
  const v = Number(ent.replace(/\./g, '') + (dec ? `.${dec}` : ''));
  return Number.isFinite(v) ? { v, d: dec.length } : null;
}
/** Un texto del fichero en la lengua, con sus números a la manera de la lengua; null si su forma no está traducida. */
export function textoParametroL(l: Idioma, es: string, num: (v: number, d: number) => string): string | null {
  const t = FORMAS_PARAMETRO[formaDe(es)]?.[K[l]];
  if (!t) return null;
  const nums = es.match(HUECO) ?? [];
  return t.replace(/\{(\d+)\}/g, (_, i: string) => { const x = nums[Number(i)] ?? ''; const n = numeroEs(x); return n ? num(n.v, n.d) : x; });
}

/** Los países con salario mínimo de la UE (Eurostat da el nombre en castellano en el fichero), a su código. */
export const PAIS_SMI: Record<string, string> = {
  Alemania: 'DE', Bélgica: 'BE', Bulgaria: 'BG', Chequia: 'CZ', Chipre: 'CY', Croacia: 'HR', Eslovaquia: 'SK', Eslovenia: 'SI', España: 'ES', Estonia: 'EE',
  Francia: 'FR', Grecia: 'GR', Hungría: 'HU', Irlanda: 'IE', Letonia: 'LV', Lituania: 'LT', Luxemburgo: 'LU', Malta: 'MT', 'Países Bajos': 'NL', Polonia: 'PL', Portugal: 'PT', Rumanía: 'RO',
};

export type TextosParametros = {
  title: string; desc: string; kicker: string; comprobadas: string; h1: string; h1Hl: string; lead: string; verNorma: string; calculo: string; yaAprobado: string;
  europa: string; ultimos: string; serie: string; comoH: string; como: string; europaDe: string; mcp: string; mcpTool: string;
  datoDe: string; para: string; enVigor: string; normaEs: string; proximo: string;
};

export const PARAMETROS_UI: Record<Idioma | 'es', TextosParametros> = {
  es: {
    title: 'Parámetros oficiales: IPREM, salario mínimo, IRAV, IRPH e interés legal',
    desc: 'Las cifras que fija una norma y que hacen falta para calcular ayudas, alquileres, hipotecas, intereses y pensiones: salario mínimo, IPREM, IRAV, IRPH, euríbor oficial, interés legal y de demora, pensiones, IVA y butano, con su norma y su enlace al BOE.',
    kicker: 'Parámetros oficiales · {n} cifras', comprobadas: ' · comprobadas el {f}', h1: 'Las cifras que ', h1Hl: 'fija una norma',
    lead: 'El IPREM de una beca, lo más que puede subir el alquiler este año, el IRPH de una hipoteca o el interés de una factura que se paga tarde. Cada cifra lleva desde cuándo rige y el enlace a la norma: lo que vale es la norma, no esta copia.',
    verNorma: 'Ver la norma', calculo: 'Cálculo: {c}.', yaAprobado: 'Ya aprobado:', europa: 'En la UE: España es la {p}.ª de los {de} países con salario mínimo nacional, con {v} ({per}). El más alto, {max} ({vmax}); el más bajo, {min} ({vmin}).',
    ultimos: 'Últimos meses: {x}', serie: 'Su serie desde el principio: {x}', comoH: 'Cómo se mantienen al día',
    como: 'El salario mínimo, el IRAV, el IRPH, el euríbor oficial, los demás tipos de las hipotecas y el interés de demora de las facturas se leen solos cada noche del BOE y del INE. Las demás cifras las fija una ley o un real decreto: cada noche se lee el sumario del BOE y, si sale una norma que puede cambiar alguna, la cifra se marca con un aviso hasta que se comprueba; cada una tiene además una fecha en la que hay que volver a confirmarla.',
    europaDe: 'El puesto en la UE es de {f}.', mcp: 'También en el', mcpTool: 'servidor MCP', datoDe: 'Dato de {p}', para: 'Para el {p}', enVigor: 'En vigor desde el {f}', normaEs: '', proximo: '{v} desde el {f} ({n}).',
  },
  en: {
    title: 'Official figures: IPREM, minimum wage, IRAV, IRPH and statutory interest',
    desc: 'The figures set by law that you need to work out benefits, rents, mortgages, interest and pensions: minimum wage, IPREM, IRAV, IRPH, official Euribor, statutory and late-payment interest, pensions, VAT and butane, each with its legal source and a link to the BOE.',
    kicker: 'Official figures · {n} figures', comprobadas: ' · checked on {f}', h1: 'The figures ', h1Hl: 'set by law',
    lead: 'The IPREM for a grant, the most your rent can rise this year, the IRPH on a mortgage or the interest on an invoice paid late. Each figure shows since when it applies and links to the rule: what counts is the rule, not this copy.',
    verNorma: 'See the rule', calculo: 'Calculation: {c}.', yaAprobado: 'Already approved:', europa: 'In the EU: Spain is number {p} of the {de} countries with a national minimum wage, with {v} ({per}). The highest is {max} ({vmax}); the lowest, {min} ({vmin}).',
    ultimos: 'Latest months: {x}', serie: 'Its full series: {x}', comoH: 'How they are kept up to date',
    como: 'The minimum wage, the IRAV, the IRPH, the official Euribor, the other mortgage rates and the late-payment interest on invoices are read automatically every night from the BOE and the INE. The other figures are set by a law or a royal decree: every night the BOE summary is read and, if a rule comes out that may change one of them, the figure is flagged until it is checked; each also has a date by which it must be confirmed again.',
    europaDe: 'The EU ranking comes from {f}.', mcp: 'Also on the', mcpTool: 'MCP server', datoDe: 'Data for {p}', para: 'For {p}', enVigor: 'In force since {f}', normaEs: 'The legal texts are in Spanish.', proximo: '{v} from {f} ({n}).',
  },
  ca: {
    title: 'Paràmetres oficials: IPREM, salari mínim, IRAV, IRPH i interès legal',
    desc: 'Les xifres que fixa una norma i que calen per calcular ajudes, lloguers, hipoteques, interessos i pensions: salari mínim, IPREM, IRAV, IRPH, euríbor oficial, interès legal i de demora, pensions, IVA i butà, amb la seva norma i l\'enllaç al BOE.',
    kicker: 'Paràmetres oficials · {n} xifres', comprobadas: ' · comprovades el {f}', h1: 'Les xifres que ', h1Hl: 'fixa una norma',
    lead: 'L\'IPREM d\'una beca, el màxim que pot pujar el lloguer aquest any, l\'IRPH d\'una hipoteca o l\'interès d\'una factura que es paga tard. Cada xifra indica des de quan regeix i l\'enllaç a la norma: el que val és la norma, no aquesta còpia.',
    verNorma: 'Veure la norma', calculo: 'Càlcul: {c}.', yaAprobado: 'Ja aprovat:', europa: 'A la UE: Espanya és la {p}a dels {de} països amb salari mínim nacional, amb {v} ({per}). El més alt, {max} ({vmax}); el més baix, {min} ({vmin}).',
    ultimos: 'Últims mesos: {x}', serie: 'La seva sèrie des del principi: {x}', comoH: 'Com es mantenen al dia',
    como: 'El salari mínim, l\'IRAV, l\'IRPH, l\'euríbor oficial, els altres tipus de les hipoteques i l\'interès de demora de les factures es llegeixen sols cada nit del BOE i de l\'INE. Les altres xifres les fixa una llei o un reial decret: cada nit es llegeix el sumari del BOE i, si surt una norma que en pot canviar alguna, la xifra es marca amb un avís fins que es comprova; cadascuna té, a més, una data en què cal tornar a confirmar-la.',
    europaDe: 'La posició a la UE és d\'{f}.', mcp: 'També al', mcpTool: 'servidor MCP', datoDe: 'Dada {dp}', para: 'Per al {p}', enVigor: 'En vigor des del {f}', normaEs: 'Les normes són en castellà.', proximo: '{v} des del {f} ({n}).',
  },
  gl: {
    title: 'Parámetros oficiais: IPREM, salario mínimo, IRAV, IRPH e xuro legal',
    desc: 'As cifras que fixa unha norma e que fan falta para calcular axudas, alugueres, hipotecas, xuros e pensións: salario mínimo, IPREM, IRAV, IRPH, euríbor oficial, xuro legal e de mora, pensións, IVE e butano, coa súa norma e a ligazón ao BOE.',
    kicker: 'Parámetros oficiais · {n} cifras', comprobadas: ' · comprobadas o {f}', h1: 'As cifras que ', h1Hl: 'fixa unha norma',
    lead: 'O IPREM dunha bolsa, o máximo que pode subir o aluguer este ano, o IRPH dunha hipoteca ou o xuro dunha factura que se paga tarde. Cada cifra leva dende cando rexe e a ligazón á norma: o que vale é a norma, non esta copia.',
    verNorma: 'Ver a norma', calculo: 'Cálculo: {c}.', yaAprobado: 'Xa aprobado:', europa: 'Na UE: España é a {p}.ª dos {de} países con salario mínimo nacional, con {v} ({per}). O máis alto, {max} ({vmax}); o máis baixo, {min} ({vmin}).',
    ultimos: 'Últimos meses: {x}', serie: 'A súa serie dende o principio: {x}', comoH: 'Como se manteñen ao día',
    como: 'O salario mínimo, o IRAV, o IRPH, o euríbor oficial, os demais tipos das hipotecas e o xuro de mora das facturas lense sós cada noite do BOE e do INE. As demais cifras fíxaas unha lei ou un real decreto: cada noite lese o sumario do BOE e, se sae unha norma que pode cambiar algunha, a cifra márcase cun aviso ata que se comproba; cada unha ten ademais unha data na que hai que volver confirmala.',
    europaDe: 'O posto na UE é de {f}.', mcp: 'Tamén no', mcpTool: 'servidor MCP', datoDe: 'Dato de {p}', para: 'Para o {p}', enVigor: 'En vigor dende o {f}', normaEs: 'As normas están en castelán.', proximo: '{v} dende o {f} ({n}).',
  },
  eu: {
    title: 'Parametro ofizialak: IPREM, gutxieneko soldata, IRAV, IRPH eta legezko interesa',
    desc: 'Arau batek finkatzen dituen eta laguntzak, alokairuak, hipotekak, interesak eta pentsioak kalkulatzeko behar diren zifrak: gutxieneko soldata, IPREM, IRAV, IRPH, Euribor ofiziala, legezko interesa eta berandutze-interesa, pentsioak, BEZ eta butanoa, bakoitza bere arauarekin eta BOErako estekarekin.',
    kicker: 'Parametro ofizialak · {n} zifra', comprobadas: ' · egiaztatze-data: {f}', h1: 'Arau batek ', h1Hl: 'finkatzen dituen zifrak',
    lead: 'Beka baten IPREMa, alokairua aurten gehienez zenbat igo daitekeen, hipoteka baten IRPHa edo berandu ordaintzen den faktura baten interesa. Zifra bakoitzak noiztik dagoen indarrean eta arauaren esteka ditu: araua da balio duena, ez kopia hau.',
    verNorma: 'Ikusi araua', calculo: 'Kalkulua: {c}.', yaAprobado: 'Onartuta dagoeneko:', europa: 'EBn: Espainia {p}. da gutxieneko soldata nazionala duten {de} herrialdeen artean, {v} ({per}). Altuena: {max} ({vmax}); baxuena: {min} ({vmin}).',
    ultimos: 'Azken hilabeteak: {x}', serie: 'Serie osoa: {x}', comoH: 'Nola eguneratzen diren',
    como: 'Gutxieneko soldata, IRAV, IRPH, Euribor ofiziala, hipoteken beste tasak eta fakturen berandutze-interesa gauero irakurtzen dira bakarrik BOEtik eta INEtik. Gainerako zifrak lege batek edo errege-dekretu batek finkatzen ditu: gauero BOEren laburpena irakurtzen da eta, zifraren bat alda dezakeen arau bat ateratzen bada, zifra abisu batekin markatzen da egiaztatu arte; gainera, bakoitzak berriro baieztatu behar den data bat du.',
    europaDe: 'EBko postua iturri honetatik dator: {f}.', mcp: 'Baita', mcpTool: 'MCP zerbitzarian ere', datoDe: 'Datua: {p}', para: 'Aldia: {p}', enVigor: 'Indarrean: {f}', normaEs: 'Arauak gaztelaniaz daude.', proximo: '{v}, data honetatik aurrera: {f} ({n}).',
  },
};
