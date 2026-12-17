// Indicadores de «empleo» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

type L = 'en' | 'ca' | 'gl' | 'eu';
type T4 = Record<L, string>;
const DISC: T4 = {
  en: 'It counts people aged 16 to 64 with an officially recognised disability (33% or more): the INE cross-matches the Labour Force Survey with the IMSERSO national database of people with disabilities. It is the annual average. It cannot be compared with the quarterly EPA rate, which counts from age 16 with no upper limit.',
  ca: 'Compta les persones de 16 a 64 anys amb una discapacitat reconeguda oficialment (un grau del 33 % o més): l\'INE creua l\'Enquesta de Població Activa amb la Base Estatal de Persones amb Discapacitat de l\'IMSERSO. És la mitjana de l\'any. No es pot comparar amb la taxa de l\'EPA de cada trimestre, que compta des dels 16 anys sense límit d\'edat.',
  gl: 'Conta as persoas de 16 a 64 anos cunha discapacidade recoñecida oficialmente (un grao do 33 % ou máis): o INE cruza a Enquisa de Poboación Activa coa Base Estatal de Persoas con Discapacidade do IMSERSO. É a media do ano. Non se pode comparar coa taxa da EPA de cada trimestre, que conta desde os 16 anos sen límite de idade.',
  eu: 'Ofizialki aitortutako desgaitasuna (% 33ko gradua edo handiagoa) duten 16 eta 64 urte arteko pertsonak zenbatzen ditu: INEk Biztanleria Aktiboaren Inkesta IMSERSOren Desgaitasuna duten Pertsonen Estatuko Datu-basearekin gurutzatzen du. Urteko batez bestekoa da. Ezin da alderatu hiruhileko bakoitzeko BAIko tasarekin, 16 urtetik aurrera eta adin-mugarik gabe zenbatzen baitu.',
};
const PROV: T4 = {
  en: 'Months of the current year are provisional.',
  ca: 'Els mesos de l\'any en curs són provisionals.',
  gl: 'Os meses do ano en curso son provisionais.',
  eu: 'Aurtengo urteko hilabeteak behin-behinekoak dira.',
};
const DIC: T4 = {
  en: 'December 2022 and December 2023 have no figure: the Ministry only published the totals for those years.',
  ca: 'El desembre de 2022 i de 2023 no tenen dada: el Ministeri només va publicar el total d\'aquells anys.',
  gl: 'Decembro de 2022 e de 2023 non teñen dato: o Ministerio só publicou o total deses anos.',
  eu: '2022ko eta 2023ko abenduek ez dute daturik: Ministerioak urte horien guztizkoa bakarrik argitaratu zuen.',
};
const HUELGA: T4 = {
  en: 'It does not include general strikes. Months of the current year are provisional. It goes up and down a lot from one month to the next: a single large strike (education, health, metalworking) can fill a month.',
  ca: 'No inclou les vagues generals. Els mesos de l\'any en curs són provisionals. Puja i baixa molt d\'un mes a l\'altre: una sola vaga gran (educació, sanitat, metall) pot omplir un mes.',
  gl: 'Non inclúe as folgas xerais. Os meses do ano en curso son provisionais. Sobe e baixa moito dun mes a outro: unha soa folga grande (educación, sanidade, metal) pode encher un mes.',
  eu: 'Ez ditu greba orokorrak barne hartzen. Aurtengo urteko hilabeteak behin-behinekoak dira. Asko igotzen eta jaisten da hilabete batetik bestera: greba handi bakar batek (hezkuntza, osasuna, metala) hilabete bat bete dezake.',
};
const AUTONOMOS: T4 = {
  en: 'It starts in 2019, when occupational accident cover became compulsory for the self-employed: the Ministry warns that earlier years are not comparable.',
  ca: 'Comença el 2019, quan la cobertura d\'accidents de treball va passar a ser obligatòria per als autònoms: el Ministeri avisa que els anys anteriors no són comparables.',
  gl: 'Comeza en 2019, cando a cobertura de accidentes de traballo pasou a ser obrigatoria para os autónomos: o Ministerio avisa de que os anos anteriores non son comparables.',
  eu: '2019an hasten da, lan-istripuen estaldura autonomoentzat derrigorrezko bihurtu zenean: Ministerioak ohartarazten du aurreko urteak ez direla alderagarriak.',
};
const SS: T4 = {
  en: 'with the whole system: INSS, Social Institute of the Navy and mutual insurers.',
  ca: 'amb tot el sistema: INSS, Institut Social de la Marina i mútues.',
  gl: 'con todo o sistema: INSS, Instituto Social da Mariña e mutuas.',
  eu: 'sistema osoarekin: INSS, Itsasoko Gizarte Institutua eta mutuak.',
};
const MILES: T4 = { en: 'in thousands.', ca: 'en milers.', gl: 'en miles.', eu: 'milakatan.' };
const SECTOR = (n: [string, string, string, string], que: [string, string, string, string]): Fila => ({
  en: [`Employed in ${n[0]}`, `People working in ${que[0]}, ${MILES.en}`],
  ca: [`Ocupats ${n[1]}`, `Persones que treballen ${que[1]}, ${MILES.ca}`],
  gl: [`Ocupados ${n[2]}`, `Persoas que traballan ${que[2]}, ${MILES.gl}`],
  eu: [`${n[3]} landunak`, `${que[3]} lan egiten duten pertsonak, ${MILES.eu}`],
});

export default {
  'fogasa-importe': {
    en: ["Total paid by FOGASA", "The monthly total paid by the Wage Guarantee Fund includes wage arrears and compensation."],
    ca: ["Import total abonat pel FOGASA", "El total mensual del Fons de Garantia Salarial inclou els salaris pendents i les indemnitzacions."],
    gl: ["Importe total aboado polo FOGASA", "O total mensual do Fondo de Garantía Salarial inclúe os salarios pendentes e as indemnizacións."],
    eu: ["FOGASAk ordaindutako guztizkoa", "Soldatak Bermatzeko Funtsaren hileko guztizkoak ordaindu gabeko soldatak eta kalte-ordainak biltzen ditu."],
  },
  'fogasa-expedientes': {
    en: ["Cases paid by FOGASA", "Cases with payments during the month. A case may cover more than one worker."],
    ca: ["Expedients abonats pel FOGASA", "Expedients amb pagaments durant el mes. Un expedient pot incloure diversos treballadors."],
    gl: ["Expedientes aboados polo FOGASA", "Expedientes con pagamentos durante o mes. Un expediente pode incluír varios traballadores."],
    eu: ["FOGASAk ordaindutako espedienteak", "Hilean ordainketak izan dituzten espedienteak. Espediente batek hainbat langile har ditzake."],
  },
  'fogasa-trabajadores': {
    en: ["Workers receiving FOGASA payments", "Workers covered by payments this month. The same person may appear in several months."],
    ca: ["Treballadors amb pagaments del FOGASA", "Treballadors inclosos en els pagaments del mes. Una persona pot figurar en diversos mesos."],
    gl: ["Traballadores con pagamentos do FOGASA", "Traballadores incluídos nos pagamentos do mes. Unha persoa pode figurar en varios meses."],
    eu: ["FOGASAren ordainketak jaso dituzten langileak", "Hileko ordainketetan sartutako langileak. Pertsona bera hainbat hilabetetan ager daiteke."],
  },
  'fogasa-salarios': {
    en: ["Wage arrears paid by FOGASA", "Unpaid wages covered by the fund during the month, included in total payments."],
    ca: ["Salaris abonats pel FOGASA", "Salaris pendents coberts pel fons durant el mes, inclosos en el total abonat."],
    gl: ["Salarios aboados polo FOGASA", "Salarios pendentes cubertos polo fondo durante o mes, incluídos no total aboado."],
    eu: ["FOGASAk ordaindutako soldatak", "Funtsak hilabetean ordaindutako soldata atzeratuak, guztizkoan sartuta."],
  },
  'fogasa-indemnizaciones': {
    en: ["Compensation paid by FOGASA", "Employment compensation covered by the fund during the month, included in total payments."],
    ca: ["Indemnitzacions abonades pel FOGASA", "Indemnitzacions laborals cobertes pel fons durant el mes, incloses en el total abonat."],
    gl: ["Indemnizacións aboadas polo FOGASA", "Indemnizacións laborais cubertas polo fondo durante o mes, incluídas no total aboado."],
    eu: ["FOGASAk ordaindutako kalte-ordainak", "Funtsak hilabetean ordaindutako laneko kalte-ordainak, guztizkoan sartuta."],
  },
  "afiliados-ss-ultimo-dia": {
    en: ["Social Security affiliates on the last day of the month", "People registered with Social Security on the last day of each month, all schemes. It goes back to 1982, which is why it is used to compare governments. From one month to the next it is misleading: it depends on which day of the week the last day falls, because many contracts end on a Friday or at the end of the month. To follow the monthly trend, see average affiliation. By municipality, employees count where their company's contribution account is (usually the workplace) and the self-employed where they live, so a municipality with industrial estates can have more affiliates than inhabitants; if a scheme has fewer than five affiliates in a municipality, Social Security does not give the exact figure: the sum of what is published is given when the missing part is at most 1%, and otherwise the municipality has no figure."],
    ca: ["Afiliats a la Seguretat Social l'últim dia del mes", "Persones donades d'alta a la Seguretat Social l'últim dia de cada mes, tots els règims. Arriba fins al 1982, per això és la que es fa servir per comparar governs. D'un mes a l'altre enganya: depèn de quin dia de la setmana caigui l'últim dia, perquè molts contractes acaben en divendres o a final de mes. Per seguir el mes a mes, vegeu l'afiliació mitjana. Per municipi, els assalariats compten on té el compte de cotització la seva empresa (normalment, el centre de treball) i els autònoms on viuen, de manera que un municipi amb polígons pot tenir més afiliats que habitants; si en un municipi algun règim té menys de cinc afiliats, la Seguretat Social no dona la xifra exacta: es dona la suma del que s'ha publicat quan el que falta és com a màxim l'1 %, i si no, el municipi va sense dada."],
    gl: ["Afiliados á Seguridade Social o último día do mes", "Persoas dadas de alta na Seguridade Social o último día de cada mes, todos os réximes. Chega ata 1982, por iso é a que se usa para comparar gobernos. Dun mes a outro engana: depende de en que día da semana caia o último día, porque moitos contratos rematan en venres ou a fin de mes. Para seguir o mes a mes, véxase a afiliación media. Por concello, os asalariados contan onde ten a conta de cotización a súa empresa (normalmente, o centro de traballo) e os autónomos onde viven, así que un concello con polígonos pode ter máis afiliados ca habitantes; se nun concello algún réxime ten menos de cinco afiliados, a Seguridade Social non dá a cifra exacta: dáse a suma do publicado cando o que falta é como moito o 1 %, e se non, o concello vai sen dato."],
    eu: ["Gizarte Segurantzako afiliatuak hilabeteko azken egunean", "Hilabete bakoitzeko azken egunean Gizarte Segurantzan alta emanda dauden pertsonak, erregimen guztiak. 1982ra arte iristen da; horregatik erabiltzen da gobernuak alderatzeko. Hilabete batetik bestera engainagarria da: azken eguna asteko zein egunetan erortzen den araberakoa da, kontratu asko ostiralean edo hilabete-amaieran amaitzen baitira. Hilez hileko joera jarraitzeko, ikus batez besteko afiliazioa. Udalerrika, soldatapekoak enpresaren kotizazio-kontua dagoen tokian zenbatzen dira (normalean, lantokian) eta autonomoak bizi diren tokian; beraz, industrialdeak dituen udalerri batek biztanleak baino afiliatu gehiago izan ditzake; udalerri batean erregimenen batek bost afiliatu baino gutxiago baditu, Gizarte Segurantzak ez du zifra zehatza ematen: argitaratutakoaren batura ematen da falta dena gehienez % 1 denean, eta bestela udalerriak ez du daturik."],
  },
  "salario-medio-epa": {
    en: ["Average monthly wage (EPA)", "Average gross monthly wage of employees in their main job, before taxes and social contributions. The INE obtains it from the Tax Agency and Social Security records of the people who answer the Labour Force Survey. It comes out every November with the previous year, six months before the Annual Wage Structure Survey for the same year, which is why it is the most recent annual wage. It does not match the average annual wage divided by 12: the two surveys measure slightly different groups of employees."],
    ca: ["Salari mitjà mensual (EPA)", "Salari brut mensual mitjà dels assalariats a la seva feina principal, abans d'impostos i cotitzacions. L'INE l'obté dels registres d'Hisenda i de la Seguretat Social de les persones que responen l'Enquesta de Població Activa. Surt cada novembre amb l'any anterior, sis mesos abans que l'Enquesta Anual d'Estructura Salarial del mateix any, i per això és el salari anual més recent. No coincideix amb el salari mitjà anual dividit entre 12: les dues enquestes mesuren grups d'assalariats una mica diferents."],
    gl: ["Salario medio mensual (EPA)", "Salario bruto mensual medio dos asalariados no seu emprego principal, antes de impostos e cotizacións. O INE obtéño dos rexistros de Facenda e da Seguridade Social das persoas que responden a Enquisa de Poboación Activa. Sae cada novembro co ano anterior, seis meses antes ca a Enquisa Anual de Estrutura Salarial do mesmo ano, e por iso é o salario anual máis recente. Non coincide co salario medio anual dividido entre 12: as dúas enquisas miden grupos de asalariados algo distintos."],
    eu: ["Hileko batez besteko soldata (BAI)", "Soldatapekoen hileko batez besteko soldata gordina beren lan nagusian, zergen eta kotizazioen aurretik. INEk Biztanleria Aktiboaren Inkestari erantzuten dioten pertsonen Ogasuneko eta Gizarte Segurantzako erregistroetatik lortzen du. Azaroro argitaratzen da aurreko urtearekin, urte bereko Soldata Egituraren Urteko Inkesta baino sei hilabete lehenago; horregatik da urteko soldatarik berriena. Ez dator bat urteko batez besteko soldata 12z zatituta: bi inkestek soldatapeko talde apur bat desberdinak neurtzen dituzte."],
  },
  "coste-salarial-trabajador": {
    en: ["Wage cost per worker per month", "What companies pay on average in wages per worker per month in the quarter: gross wage, bonus payments and arrears, before taxes and social contributions. It is the most recent wage figure, because it comes out about two and a half months after each quarter ends. It counts all workers, including part-timers, and does not include agriculture or domestic work. It goes up and down a lot within the year because of bonus payments, paid mainly in the second and fourth quarters: to know whether wages are rising, compare it with the same quarter a year earlier."],
    ca: ["Cost salarial per treballador al mes", "El que paguen de mitjana les empreses en sous per cada treballador i mes del trimestre: salari brut, pagues extra i endarreriments, abans d'impostos i cotitzacions. És la dada de salaris més recent, perquè surt uns dos mesos i mig després d'acabar cada trimestre. Compta tots els treballadors, també els de jornada parcial, i no inclou l'agricultura ni l'ocupació de la llar. Puja i baixa molt dins de l'any per les pagues extra, que es cobren sobretot el segon i el quart trimestre: per saber si pugen els sous cal comparar-lo amb el mateix trimestre de l'any anterior."],
    gl: ["Custo salarial por traballador ao mes", "O que pagan de media as empresas en soldos por cada traballador e mes do trimestre: salario bruto, pagas extra e atrasos, antes de impostos e cotizacións. É o dato de salarios máis recente, porque sae uns dous meses e medio despois de rematar cada trimestre. Conta todos os traballadores, tamén os de xornada parcial, e non inclúe a agricultura nin o emprego do fogar. Sobe e baixa moito dentro do ano polas pagas extra, que se cobran sobre todo no segundo e no cuarto trimestre: para saber se soben os soldos hai que comparalo co mesmo trimestre do ano anterior."],
    eu: ["Langileko soldata-kostua hilean", "Enpresek hiruhilekoan langile eta hilabete bakoitzeko soldatetan batez beste ordaintzen dutena: soldata gordina, aparteko ordainsariak eta atzerapenak, zergen eta kotizazioen aurretik. Soldaten daturik berriena da, hiruhileko bakoitza amaitu eta bi hilabete eta erdira argitaratzen baita. Langile guztiak zenbatzen ditu, lanaldi partzialekoak ere bai, eta ez ditu nekazaritza eta etxeko enplegua barne hartzen. Urtean zehar asko igotzen eta jaisten da aparteko ordainsariengatik, batez ere bigarren eta laugarren hiruhilekoan kobratzen baitira: soldatak igotzen ari diren jakiteko, aurreko urteko hiruhileko berarekin alderatu behar da."],
  },
  "discapacidad-tasa-actividad": {
    en: ["Activity rate of people with disabilities", `Out of every 100 people with disabilities of working age, how many work or are looking for work. ${DISC.en}`],
    ca: ["Taxa d'activitat de les persones amb discapacitat", `De cada 100 persones amb discapacitat en edat de treballar, quantes treballen o busquen feina. ${DISC.ca}`],
    gl: ["Taxa de actividade das persoas con discapacidade", `De cada 100 persoas con discapacidade en idade de traballar, cantas traballan ou buscan traballo. ${DISC.gl}`],
    eu: ["Desgaitasuna duten pertsonen jarduera-tasa", `Lan egiteko adinean dauden desgaitasuna duten 100 pertsonatik zenbatek egiten duten lan edo bilatzen duten lana. ${DISC.eu}`],
  },
  "discapacidad-tasa-empleo": {
    en: ["Employment rate of people with disabilities", `Out of every 100 people with disabilities of working age, how many have a job. ${DISC.en}`],
    ca: ["Taxa d'ocupació de les persones amb discapacitat", `De cada 100 persones amb discapacitat en edat de treballar, quantes tenen feina. ${DISC.ca}`],
    gl: ["Taxa de emprego das persoas con discapacidade", `De cada 100 persoas con discapacidade en idade de traballar, cantas teñen emprego. ${DISC.gl}`],
    eu: ["Desgaitasuna duten pertsonen enplegu-tasa", `Lan egiteko adinean dauden desgaitasuna duten 100 pertsonatik zenbatek duten enplegua. ${DISC.eu}`],
  },
  "discapacidad-tasa-paro": {
    en: ["Unemployment rate of people with disabilities", `Out of every 100 people with disabilities who work or are looking for work, how many are unemployed. ${DISC.en} The rate for people without disabilities, measured the same way, has its own page.`],
    ca: ["Taxa d'atur de les persones amb discapacitat", `De cada 100 persones amb discapacitat que treballen o busquen feina, quantes són a l'atur. ${DISC.ca} La de les persones sense discapacitat, mesurada igual, té la seva pròpia fitxa.`],
    gl: ["Taxa de paro das persoas con discapacidade", `De cada 100 persoas con discapacidade que traballan ou buscan traballo, cantas están no paro. ${DISC.gl} A das persoas sen discapacidade, medida igual, está na súa propia ficha.`],
    eu: ["Desgaitasuna duten pertsonen langabezia-tasa", `Lan egiten duten edo lana bilatzen duten desgaitasuna duten 100 pertsonatik zenbat dauden langabezian. ${DISC.eu} Desgaitasunik gabeko pertsonena, era berean neurtua, bere fitxan dago.`],
  },
  "sin-discapacidad-tasa-paro": {
    en: ["Unemployment rate of people without disabilities", "Out of every 100 people without disabilities aged 16 to 64 who work or are looking for work, how many are unemployed, measured the same way as for people with disabilities so they can be compared. It is the annual average. It does not match the quarterly EPA unemployment rate, which counts from age 16 with no upper limit and covers everyone."],
    ca: ["Taxa d'atur de les persones sense discapacitat", "De cada 100 persones sense discapacitat de 16 a 64 anys que treballen o busquen feina, quantes són a l'atur, mesurada igual que la de les persones amb discapacitat per poder-les comparar. És la mitjana de l'any. No coincideix amb la taxa d'atur de l'EPA de cada trimestre, que compta des dels 16 anys sense límit d'edat i totes les persones."],
    gl: ["Taxa de paro das persoas sen discapacidade", "De cada 100 persoas sen discapacidade de 16 a 64 anos que traballan ou buscan traballo, cantas están no paro, medida igual ca a das persoas con discapacidade para poder comparalas. É a media do ano. Non coincide coa taxa de paro da EPA de cada trimestre, que conta desde os 16 anos sen límite de idade e a todas as persoas."],
    eu: ["Desgaitasunik gabeko pertsonen langabezia-tasa", "Lan egiten duten edo lana bilatzen duten 16 eta 64 urte arteko desgaitasunik gabeko 100 pertsonatik zenbat dauden langabezian, desgaitasuna dutenena bezala neurtuta, alderatu ahal izateko. Urteko batez bestekoa da. Ez dator bat hiruhileko bakoitzeko BAIko langabezia-tasarekin, 16 urtetik aurrera adin-mugarik gabe eta pertsona guztiak zenbatzen baititu."],
  },
  "discapacidad-salario-medio": {
    en: ["Average annual wage of people with disabilities", "Average gross annual earnings of employees with an officially recognised disability (33% or more), before taxes and social contributions. The INE obtains it by cross-matching the Wage Structure Survey with the IMSERSO national database of people with disabilities and INSS pension records."],
    ca: ["Salari mitjà anual de les persones amb discapacitat", "Guany brut mitjà en un any dels assalariats amb una discapacitat reconeguda oficialment (un grau del 33 % o més), abans d'impostos i cotitzacions. L'INE l'obté creuant l'Enquesta d'Estructura Salarial amb la Base Estatal de Persones amb Discapacitat de l'IMSERSO i els registres de pensions de l'INSS."],
    gl: ["Salario medio anual das persoas con discapacidade", "Ganancia bruta media nun ano dos asalariados cunha discapacidade recoñecida oficialmente (un grao do 33 % ou máis), antes de impostos e cotizacións. O INE obtéña cruzando a Enquisa de Estrutura Salarial coa Base Estatal de Persoas con Discapacidade do IMSERSO e os rexistros de pensións do INSS."],
    eu: ["Desgaitasuna duten pertsonen urteko batez besteko soldata", "Ofizialki aitortutako desgaitasuna (% 33ko gradua edo handiagoa) duten soldatapekoen urteko batez besteko irabazi gordina, zergen eta kotizazioen aurretik. INEk Soldata Egituraren Inkesta IMSERSOren Desgaitasuna duten Pertsonen Estatuko Datu-basearekin eta INSSren pentsio-erregistroekin gurutzatuta lortzen du."],
  },
  "discapacidad-salario-ratio": {
    en: ["Wages of people with disabilities compared with those without", "What an employee with a disability earns on average in a year for every €100 earned by one without a disability, according to the INE. Below 100, they earn less. It compares averages for all employees: it does not account for different occupations, working hours or seniority."],
    ca: ["Salari de les persones amb discapacitat davant les que no en tenen", "El que cobra de mitjana en un any un assalariat amb discapacitat per cada 100 € que cobra un sense discapacitat, segons l'INE. Per sota de 100, cobren menys. Compara mitjanes de tots els assalariats: no descompta que tinguin altres ocupacions, jornades o antiguitat."],
    gl: ["Salario das persoas con discapacidade fronte ás que non a teñen", "O que cobra de media nun ano un asalariado con discapacidade por cada 100 € que cobra un sen discapacidade, segundo o INE. Por baixo de 100, cobran menos. Compara medias de todos os asalariados: non desconta que teñan outras ocupacións, xornadas ou antigüidade."],
    eu: ["Desgaitasuna duten pertsonen soldata desgaitasunik ez dutenekin alderatuta", "Desgaitasuna duen soldatapeko batek urtean batez beste kobratzen duena, desgaitasunik gabeko batek kobratzen dituen 100 € bakoitzeko, INEren arabera. 100etik behera, gutxiago kobratzen dute. Soldatapeko guztien batez bestekoak alderatzen ditu: ez du kontuan hartzen beste lanbide, lanaldi edo antzinatasun batzuk izan ditzaketenik."],
  },
  "tasa-paro-municipios": {
    en: ["Unemployment rate of large municipalities", "Percentage of the labour force without a job in each municipality with more than 20,000 inhabitants, as an annual average, according to the INE's estimate for its Urban Indicators project (using EPA unemployment criteria, not SEPE registered unemployment). It is the only official unemployment rate by municipality. The list of municipalities has grown: about 110 up to 2014, 127 from 2015 to 2023 and more than 430 since 2024. The figure for Spain is from the same project and may not match the EPA annual average."],
    ca: ["Taxa d'atur dels municipis grans", "Percentatge de la població activa que no té feina a cada municipi de més de 20.000 habitants, de mitjana durant l'any, segons l'estimació de l'INE per al seu projecte d'Indicadors Urbans (amb els criteris d'atur de l'EPA, no l'atur registrat al SEPE). És l'única taxa d'atur oficial per municipi. La llista de municipis ha crescut: uns 110 fins al 2014, 127 del 2015 al 2023 i més de 430 des del 2024. La dada d'Espanya és la del mateix projecte i pot no coincidir amb la mitjana anual de l'EPA."],
    gl: ["Taxa de paro dos concellos grandes", "Porcentaxe da poboación activa que non ten emprego en cada concello de máis de 20.000 habitantes, de media no ano, segundo a estimación do INE para o seu proxecto de Indicadores Urbanos (cos criterios de paro da EPA, non o paro rexistrado no SEPE). É a única taxa de paro oficial por concello. A lista de concellos creceu: uns 110 ata 2014, 127 de 2015 a 2023 e máis de 430 desde 2024. O dato de España é o do mesmo proxecto e pode non coincidir coa media anual da EPA."],
    eu: ["Udalerri handien langabezia-tasa", "20.000 biztanletik gorako udalerri bakoitzean enplegurik ez duen biztanleria aktiboaren ehunekoa, urteko batez beste, INEk Hiri Adierazleen proiekturako egindako estimazioaren arabera (BAIko langabezia-irizpideekin, ez SEPEn erregistratutako langabeziarekin). Udalerriko langabezia-tasa ofizial bakarra da. Udalerrien zerrenda hazi egin da: 110 inguru 2014ra arte, 127 2015etik 2023ra eta 430 baino gehiago 2024tik. Espainiako datua proiektu berekoa da eta baliteke BAIko urteko batez bestekoarekin bat ez etortzea."],
  },
  "prestaciones-desempleo": {
    en: ["People receiving unemployment benefits", "People receiving an unemployment benefit on the last day of the month: the contributory benefit (earned by paying contributions), assistance benefits, the agricultural income and the active insertion income. Since November 2024 assistance benefits follow the reform of Royal Decree-law 2/2024, and since 2025 the Ministry republishes each month with the final figures, which are the ones given here. In 2020 and 2021 it includes workers on furlough (ERTE) receiving the benefit."],
    ca: ["Persones que cobren l'atur", "Persones que cobren una prestació per desocupació l'últim dia del mes: la contributiva (la que es guanya cotitzant), els subsidis, la renda agrària i la renda activa d'inserció. Des del novembre de 2024 els subsidis segueixen la reforma del Reial decret llei 2/2024, i des del 2025 el Ministeri republica cada mes amb les dades definitives, que són les que es donen aquí. El 2020 i el 2021 inclou els treballadors en ERTO que cobraven la prestació."],
    gl: ["Persoas que cobran o paro", "Persoas que cobran unha prestación por desemprego o último día do mes: a contributiva (a que se gaña cotizando), os subsidios, a renda agraria e a renda activa de inserción. Desde novembro de 2024 os subsidios seguen a reforma do Real decreto lei 2/2024, e desde 2025 o Ministerio republica cada mes cos datos definitivos, que son os que se dan aquí. En 2020 e 2021 inclúe os traballadores en ERTE que cobraban a prestación."],
    eu: ["Langabezia-prestazioa kobratzen duten pertsonak", "Hilabeteko azken egunean langabezia-prestazio bat kobratzen duten pertsonak: kontributiboa (kotizatuz irabazten dena), sorospenak, nekazaritza-errenta eta gizarteratzeko errenta aktiboa. 2024ko azarotik sorospenek 2/2024 Errege Lege Dekretuaren erreforma jarraitzen dute, eta 2025etik Ministerioak hilero berriro argitaratzen du behin betiko datuekin, hemen ematen direnak. 2020an eta 2021ean prestazioa kobratzen zuten ABEEko langileak barne hartzen ditu."],
  },
  "prestaciones-desempleo-contributiva": {
    en: ["People receiving the contributory benefit", "People receiving the contributory unemployment benefit (the one earned through contributions, «the dole» in the strict sense) on the last day of the month. It includes temporary farm workers at the contributory level and, since June 2025, the employment support supplement at that level."],
    ca: ["Persones que cobren la prestació contributiva", "Persones que cobren la prestació contributiva per desocupació (la que es guanya amb el que s'ha cotitzat, l'«atur» en sentit estricte) l'últim dia del mes. Inclou els treballadors eventuals agraris del nivell contributiu i, des del juny de 2025, el complement de suport a l'ocupació d'aquest nivell."],
    gl: ["Persoas que cobran a prestación contributiva", "Persoas que cobran a prestación contributiva por desemprego (a que se gaña co cotizado, o «paro» en sentido estrito) o último día do mes. Inclúe os traballadores eventuais agrarios do nivel contributivo e, desde xuño de 2025, o complemento de apoio ao emprego dese nivel."],
    eu: ["Prestazio kontributiboa kobratzen duten pertsonak", "Hilabeteko azken egunean langabeziagatiko prestazio kontributiboa (kotizatutakoarekin irabazten dena, «langabezia-saria» zentzu hertsian) kobratzen duten pertsonak. Maila kontributiboko aldi baterako nekazaritza-langileak eta, 2025eko ekainetik, maila horretako enplegurako laguntza-osagarria barne hartzen ditu."],
  },
  "prestaciones-desempleo-cobertura": {
    en: ["Unemployment benefit coverage rate", "Recipients of unemployment benefits as a percentage of registered jobseekers with work experience plus those receiving the temporary farm workers' assistance benefit. It is not the percentage of unemployed people receiving benefits: it leaves out those who have never worked, and recipients may not be registered as unemployed. It is the rate calculated by the Ministry of Labour."],
    ca: ["Taxa de cobertura de l'atur", "Beneficiaris de prestacions per desocupació en percentatge dels aturats registrats amb experiència laboral més els que cobren el subsidi de treballadors eventuals agraris. No és el percentatge d'aturats que cobren: deixa fora els que no han treballat mai, i els beneficiaris poden no estar inscrits com a aturats. És la taxa que calcula el Ministeri de Treball."],
    gl: ["Taxa de cobertura do paro", "Beneficiarios de prestacións por desemprego en porcentaxe dos parados rexistrados con experiencia laboral máis os que cobran o subsidio de traballadores eventuais agrarios. Non é a porcentaxe de parados que cobran: deixa fóra os que nunca traballaron, e os beneficiarios poden non estar inscritos como parados. É a taxa que calcula o Ministerio de Traballo."],
    eu: ["Langabeziaren estaldura-tasa", "Langabezia-prestazioen onuradunak, lan-esperientzia duten erregistratutako langabeen eta aldi baterako nekazaritza-langileen sorospena kobratzen dutenen ehunekotan. Ez da kobratzen duten langabeen ehunekoa: inoiz lan egin ez dutenak kanpoan uzten ditu, eta baliteke onuradunak langabe gisa inskribatuta ez egotea. Lan Ministerioak kalkulatzen duen tasa da."],
  },
  "convenios-subida-salarial": {
    en: ["Pay rise agreed in collective agreements", "Average wage increase set by collective agreements with economic effect in each year, weighted by the workers each agreement covers, before revisions under wage guarantee clauses. The current year is a preview with agreements registered up to the latest month (it changes every month as more are registered), and the last two closed years are provisional. It only counts agreements whose increase can be quantified."],
    ca: ["Pujada salarial pactada en conveni", "Pujada mitjana dels salaris que fixen els convenis col·lectius amb efectes econòmics a cada any, ponderada pels treballadors que cobreix cada conveni, abans de les revisions per clàusula de garantia salarial. L'any en curs és un avanç amb els convenis registrats fins a l'últim mes (canvia cada mes a mesura que se'n registren més), i els dos darrers anys tancats són provisionals. Només compta els convenis la pujada dels quals es pot quantificar."],
    gl: ["Suba salarial pactada en convenio", "Suba media dos salarios que fixan os convenios colectivos con efectos económicos en cada ano, ponderada polos traballadores que cobre cada convenio, antes das revisións por cláusula de garantía salarial. O ano en curso é un avance cos convenios rexistrados ata o último mes (cambia cada mes segundo se rexistran máis), e os dous últimos anos pechados son provisionais. Só conta os convenios cuxa suba se pode cuantificar."],
    eu: ["Hitzarmenean adostutako soldata-igoera", "Urte bakoitzean ondorio ekonomikoak dituzten hitzarmen kolektiboek finkatzen duten soldaten batez besteko igoera, hitzarmen bakoitzak hartzen dituen langileen arabera haztatua, soldata-bermearen klausulagatiko berrikuspenen aurretik. Aurtengo urtea azken hilabetera arte erregistratutako hitzarmenekin egindako aurrerapena da (hilero aldatzen da gehiago erregistratu ahala), eta itxitako azken bi urteak behin-behinekoak dira. Igoera kuantifikatu daitekeen hitzarmenak bakarrik zenbatzen ditu."],
  },
  "convenios-jornada": {
    en: ["Annual working hours agreed in collective agreements", "Hours of work per year set on average by collective agreements with economic effect in each year, weighted by the workers each agreement covers. 1,740 hours a year are equivalent to about 38.5 hours a week. The current year is a preview with agreements registered up to the latest month."],
    ca: ["Jornada anual pactada en conveni", "Hores de treball l'any que fixen de mitjana els convenis col·lectius amb efectes econòmics a cada any, ponderades pels treballadors que cobreix cada conveni. 1.740 hores l'any equivalen a unes 38 hores i mitja a la setmana. L'any en curs és un avanç amb els convenis registrats fins a l'últim mes."],
    gl: ["Xornada anual pactada en convenio", "Horas de traballo ao ano que fixan de media os convenios colectivos con efectos económicos en cada ano, ponderadas polos traballadores que cobre cada convenio. 1.740 horas ao ano equivalen a unhas 38 horas e media á semana. O ano en curso é un avance cos convenios rexistrados ata o último mes."],
    eu: ["Hitzarmenean adostutako urteko lanaldia", "Urte bakoitzean ondorio ekonomikoak dituzten hitzarmen kolektiboek batez beste finkatzen dituzten urteko lan-orduak, hitzarmen bakoitzak hartzen dituen langileen arabera haztatuta. Urteko 1.740 ordu asteko 38 ordu eta erdi ingururen baliokideak dira. Aurtengo urtea azken hilabetera arte erregistratutako hitzarmenekin egindako aurrerapena da."],
  },
  "despidos-colectivos": {
    en: ["Workers affected by collective dismissals", `Workers affected by collective dismissals (formerly redundancy procedures, ERE) notified to the labour authority that start to take effect in the month. ${PROV.en} ${DIC.en}`],
    ca: ["Treballadors afectats per acomiadaments col·lectius", `Treballadors afectats pels acomiadaments col·lectius (els antics ERO d'extinció) comunicats a l'autoritat laboral que comencen a tenir efectes durant el mes. ${PROV.ca} ${DIC.ca}`],
    gl: ["Traballadores afectados por despedimentos colectivos", `Traballadores afectados polos despedimentos colectivos (os antigos ERE de extinción) comunicados á autoridade laboral que comezan a ter efectos no mes. ${PROV.gl} ${DIC.gl}`],
    eu: ["Kaleratze kolektiboek eragindako langileak", `Lan-agintaritzari jakinarazitako eta hilean ondorioak izaten hasten diren kaleratze kolektiboek (iraungitzeko EEE zaharrak) eragindako langileak. ${PROV.eu} ${DIC.eu}`],
  },
  "erte-trabajadores": {
    en: ["Workers affected by new furlough schemes (ERTE)", `Workers affected by temporary employment regulation procedures (ERTE: contract suspension or reduced hours) notified to the labour authority that start to take effect in the month. These are the new ERTEs each month, not how many workers are on ERTE on a given day. ${PROV.en} ${DIC.en}`],
    ca: ["Treballadors afectats per nous ERTO", `Treballadors afectats pels expedients de regulació temporal d'ocupació (ERTO: suspensió de contracte o reducció de jornada) comunicats a l'autoritat laboral que comencen a tenir efectes durant el mes. Són els ERTO nous de cada mes, no quants treballadors són en ERTO en un dia. ${PROV.ca} ${DIC.ca}`],
    gl: ["Traballadores afectados por novos ERTE", `Traballadores afectados polos expedientes de regulación temporal de emprego (ERTE: suspensión de contrato ou redución de xornada) comunicados á autoridade laboral que comezan a ter efectos no mes. Son os ERTE novos de cada mes, non cantos traballadores están en ERTE nun día. ${PROV.gl} ${DIC.gl}`],
    eu: ["ABEE berriek eragindako langileak", `Lan-agintaritzari jakinarazitako eta hilean ondorioak izaten hasten diren aldi baterako enplegu-erregulazioko espedienteek (ABEE: kontratua etetea edo lanaldia murriztea) eragindako langileak. Hilabete bakoitzeko ABEE berriak dira, ez egun jakin batean zenbat langile dauden ABEEn. ${PROV.eu} ${DIC.eu}`],
  },
  "huelgas-jornadas": {
    en: ["Working days lost to strikes", `Working days not worked because of strikes held in the month: each participant counts as many days as they were on strike. ${HUELGA.en}`],
    ca: ["Jornades de treball perdudes per vagues", `Jornades de treball no treballades per vagues que es van fer durant el mes: cada participant compta tantes jornades com dies que va fer vaga. ${HUELGA.ca}`],
    gl: ["Xornadas de traballo perdidas por folgas", `Xornadas de traballo non traballadas por folgas que se desenvolveron no mes: cada participante conta tantas xornadas como días que fixo folga. ${HUELGA.gl}`],
    eu: ["Grebengatik galdutako lanaldiak", `Hilean egindako grebengatik lan egin gabeko lanaldiak: parte-hartzaile bakoitzak greban egon zen egun adina lanaldi zenbatzen ditu. ${HUELGA.eu}`],
  },
  "huelgas-participantes": {
    en: ["Workers who went on strike", `Workers who took part in a strike held in the month. ${HUELGA.en}`],
    ca: ["Treballadors que van fer vaga", `Treballadors que van participar en alguna vaga feta durant el mes. ${HUELGA.ca}`],
    gl: ["Traballadores que fixeron folga", `Traballadores que participaron nalgunha folga desenvolvida no mes. ${HUELGA.gl}`],
    eu: ["Greba egin zuten langileak", `Hilean egindako grebaren batean parte hartu zuten langileak. ${HUELGA.eu}`],
  },
  "huelgas-numero": {
    en: ["Strikes", `Strikes held in the month, at company or sector level. ${HUELGA.en}`],
    ca: ["Vagues", `Vagues que es van fer durant el mes, d'empresa o de sector. ${HUELGA.ca}`],
    gl: ["Folgas", `Folgas que se desenvolveron no mes, de empresa ou de sector. ${HUELGA.gl}`],
    eu: ["Grebak", `Hilean egindako grebak, enpresakoak edo sektorekoak. ${HUELGA.eu}`],
  },
  "accidentes-trabajo-mortales": {
    en: ["Deaths in workplace accidents", `Workers killed in a workplace accident with sick leave during working hours (not counting commuting accidents, in itinere), according to accident reports. It includes heart attacks and strokes suffered while working and traffic accidents during working hours. Final figures for each year, which the Ministry publishes in the middle of the following year; the current year so far comes from the monthly preview. ${AUTONOMOS.en}`],
    ca: ["Morts en accident de treball", `Treballadors morts en un accident de treball amb baixa durant la jornada (sense comptar els del camí d'anada o tornada, in itinere), segons els comunicats d'accident. Inclou els infarts i vessaments soferts treballant i els accidents de trànsit en jornada. Dades definitives de cada any, que el Ministeri publica a mitjan any següent; el que va de l'any en curs surt de l'avanç mensual. ${AUTONOMOS.ca}`],
    gl: ["Mortos en accidente de traballo", `Traballadores mortos nun accidente de traballo con baixa durante a xornada (sen contar os do camiño de ida ou volta, in itinere), segundo os partes de accidente. Inclúe os infartos e derramos sufridos traballando e os accidentes de tráfico en xornada. Datos definitivos de cada ano, que o Ministerio publica a mediados do seguinte; o que vai do ano en curso sae do avance mensual. ${AUTONOMOS.gl}`],
    eu: ["Lan-istripuetan hildakoak", `Lanaldian bajarekin izandako lan-istripu batean hildako langileak (joan-etorriko istripuak kontatu gabe, in itinere), istripu-parteen arabera. Lanean izandako infartuak eta isuriak eta lanaldiko trafiko-istripuak barne hartzen ditu. Urte bakoitzeko behin betiko datuak, Ministerioak hurrengo urtearen erdialdean argitaratzen dituenak; aurtengo urtean daramaguna hileko aurrerapenetik dator. ${AUTONOMOS.eu}`],
  },
  "accidentes-trabajo-mortales-incidencia": {
    en: ["Deaths at work per 100,000 workers", `Fatal workplace accidents during working hours per 100,000 workers registered with Social Security with occupational accident cover (incidence rate calculated by the Ministry of Labour). It allows regions and provinces of different sizes to be compared, although in small ones it goes up and down a lot from year to year because there are few cases. ${AUTONOMOS.en.replace('self-employed:', 'self-employed (more than 2.5 million workers):')}`],
    ca: ["Morts a la feina per 100.000 treballadors", `Accidents de treball mortals durant la jornada per cada 100.000 treballadors afiliats a la Seguretat Social amb la cobertura d'accidents de treball (índex d'incidència que calcula el Ministeri de Treball). Permet comparar comunitats i províncies de mida diferent, encara que a les petites puja i baixa molt d'un any a l'altre perquè són pocs casos. ${AUTONOMOS.ca.replace('autònoms:', 'autònoms (més de 2,5 milions de treballadors):')}`],
    gl: ["Mortes no traballo por 100.000 traballadores", `Accidentes de traballo mortais durante a xornada por cada 100.000 traballadores afiliados á Seguridade Social coa cobertura de accidentes de traballo (índice de incidencia que calcula o Ministerio de Traballo). Permite comparar comunidades e provincias de distinto tamaño, aínda que nas pequenas sobe e baixa moito dun ano a outro porque son poucos casos. ${AUTONOMOS.gl.replace('autónomos:', 'autónomos (máis de 2,5 millóns de traballadores):')}`],
    eu: ["Lanean hildakoak 100.000 langileko", `Lanaldian izandako lan-istripu hilgarriak, lan-istripuen estaldura duten Gizarte Segurantzako 100.000 afiliatuko (Lan Ministerioak kalkulatzen duen intzidentzia-indizea). Tamaina desberdineko erkidegoak eta probintziak alderatzeko aukera ematen du, nahiz eta txikietan asko igo eta jaisten den urte batetik bestera, kasu gutxi direlako. ${AUTONOMOS.eu.replace('zenean:', 'zenean (2,5 milioi langile baino gehiago):')}`],
  },
  "bajas-incidencia": {
    en: ["New sick leaves", `Sick leaves due to illness or accident (temporary incapacity) starting in the month per 1,000 protected workers, counting common ones and those due to workplace accidents or occupational diseases. It is the incidence published by Social Security, ${SS.en} It rises every winter with the flu.`],
    ca: ["Baixes laborals noves", `Baixes per malaltia o accident (incapacitat temporal) que comencen durant el mes per cada 1.000 treballadors protegits, comptant les comunes i les d'accident de treball o malaltia professional. És la incidència que publica la Seguretat Social, ${SS.ca} Puja cada hivern amb la grip.`],
    gl: ["Baixas laborais novas", `Baixas por enfermidade ou accidente (incapacidade temporal) que comezan no mes por cada 1.000 traballadores protexidos, contando as comúns e as de accidente de traballo ou enfermidade profesional. É a incidencia que publica a Seguridade Social, ${SS.gl} Sobe cada inverno coa gripe.`],
    eu: ["Lan-baja berriak", `Hilean hasten diren gaixotasun edo istripuagatiko bajak (aldi baterako ezintasuna) babestutako 1.000 langileko, arruntak eta lan-istripu edo gaixotasun profesionalagatikoak kontuan hartuta. Gizarte Segurantzak argitaratzen duen intzidentzia da, ${SS.eu} Neguero igotzen da gripearekin.`],
  },
  "bajas-prevalencia": {
    en: ["Workers on sick leave", `Workers still on sick leave due to illness or accident (temporary incapacity) on the last day of the month per 1,000 protected workers. It is the prevalence published by Social Security, ${SS.en}`],
    ca: ["Treballadors de baixa", `Treballadors que continuen de baixa per malaltia o accident (incapacitat temporal) l'últim dia del mes per cada 1.000 treballadors protegits. És la prevalença que publica la Seguretat Social, ${SS.ca}`],
    gl: ["Traballadores de baixa", `Traballadores que seguen de baixa por enfermidade ou accidente (incapacidade temporal) o último día do mes por cada 1.000 traballadores protexidos. É a prevalencia que publica a Seguridade Social, ${SS.gl}`],
    eu: ["Bajan dauden langileak", `Hilabeteko azken egunean gaixotasun edo istripuagatik (aldi baterako ezintasuna) bajan jarraitzen duten langileak, babestutako 1.000 langileko. Gizarte Segurantzak argitaratzen duen prebalentzia da, ${SS.eu}`],
  },
  "bajas-duracion": {
    en: ["Average length of sick leave", `Days that sick leaves due to illness or accident (temporary incapacity) ending in the month lasted on average, according to Social Security, ${SS.en}`],
    ca: ["Durada mitjana de les baixes laborals", `Dies que van durar de mitjana les baixes per malaltia o accident (incapacitat temporal) que van acabar durant el mes, segons la Seguretat Social, ${SS.ca}`],
    gl: ["Duración media das baixas laborais", `Días que duraron de media as baixas por enfermidade ou accidente (incapacidade temporal) que remataron no mes, segundo a Seguridade Social, ${SS.gl}`],
    eu: ["Lan-bajen batez besteko iraupena", `Hilean amaitutako gaixotasun edo istripuagatiko bajek (aldi baterako ezintasuna) batez beste iraun zituzten egunak, Gizarte Segurantzaren arabera, ${SS.eu}`],
  },
  "accidentes-trabajo-incidencia": {
    en: ["Workplace accidents per 100,000 workers", `Workplace accidents with sick leave during working hours per 100,000 workers registered with Social Security with occupational accident cover, as an annual average (Ministry of Labour incidence rate). It does not count commuting accidents (in itinere) or those without sick leave. ${AUTONOMOS.en}`],
    ca: ["Accidents de treball per 100.000 treballadors", `Accidents de treball amb baixa ocorreguts durant la jornada per cada 100.000 treballadors afiliats a la Seguretat Social amb la cobertura d'accidents de treball, de mitjana durant l'any (índex d'incidència del Ministeri de Treball). No compta els del camí d'anada o tornada (in itinere) ni els que no donen baixa. ${AUTONOMOS.ca}`],
    gl: ["Accidentes de traballo por 100.000 traballadores", `Accidentes de traballo con baixa ocorridos durante a xornada por cada 100.000 traballadores afiliados á Seguridade Social coa cobertura de accidentes de traballo, de media no ano (índice de incidencia do Ministerio de Traballo). Non conta os do camiño de ida ou volta (in itinere) nin os que non dan baixa. ${AUTONOMOS.gl}`],
    eu: ["Lan-istripuak 100.000 langileko", `Lanaldian bajarekin izandako lan-istripuak, lan-istripuen estaldura duten Gizarte Segurantzako 100.000 afiliatuko, urteko batez beste (Lan Ministerioaren intzidentzia-indizea). Ez ditu joan-etorrikoak (in itinere) ezta bajarik ematen ez dutenak ere zenbatzen. ${AUTONOMOS.eu}`],
  },
  "paro-larga-duracion": {
    en: ["Long-term unemployment", "Percentage of the labour force that has been looking for work for a year or more."],
    ca: ["Atur de llarga durada", "Percentatge de la població activa que fa un any o més que busca feina."],
    gl: ["Paro de longa duración", "Porcentaxe da poboación activa que leva un ano ou máis buscando traballo."],
    eu: ["Iraupen luzeko langabezia", "Urtebete edo gehiago lana bilatzen daraman biztanleria aktiboaren ehunekoa."],
  },
  "ninis": {
    en: ["Young people neither in employment nor in education (NEET)", "Percentage of young people aged 15 to 29 who have no job and are not in any education or training."],
    ca: ["Joves que ni estudien ni treballen", "Percentatge de joves de 15 a 29 anys que no tenen feina ni segueixen cap formació."],
    gl: ["Mozos que nin estudan nin traballan", "Porcentaxe de mozos de 15 a 29 anos que non teñen emprego nin seguen ningunha formación."],
    eu: ["Ez ikasten ez lanean ari ez diren gazteak", "Enplegurik ez duten eta inolako prestakuntzarik egiten ez duten 15 eta 29 urte arteko gazteen ehunekoa."],
  },
  "tasa-paro-hombres": {
    en: ["Unemployment rate for men", "Percentage of economically active men who have no job."],
    ca: ["Taxa d'atur dels homes", "Percentatge dels homes actius que no tenen feina."],
    gl: ["Taxa de paro dos homes", "Porcentaxe dos homes activos que non teñen emprego."],
    eu: ["Gizonen langabezia-tasa", "Enplegurik ez duten gizon aktiboen ehunekoa."],
  },
  "tasa-paro-mujeres": {
    en: ["Unemployment rate for women", "Percentage of economically active women who have no job."],
    ca: ["Taxa d'atur de les dones", "Percentatge de les dones actives que no tenen feina."],
    gl: ["Taxa de paro das mulleres", "Porcentaxe das mulleres activas que non teñen emprego."],
    eu: ["Emakumeen langabezia-tasa", "Enplegurik ez duten emakume aktiboen ehunekoa."],
  },
  "tasa-paro-25-54": {
    en: ["Unemployment rate aged 25 to 54", "Percentage of the labour force aged 25 to 54 who have no job."],
    ca: ["Taxa d'atur de 25 a 54 anys", "Percentatge de la població activa de 25 a 54 anys que no té feina."],
    gl: ["Taxa de paro de 25 a 54 anos", "Porcentaxe da poboación activa de 25 a 54 anos que non ten emprego."],
    eu: ["25 eta 54 urte artekoen langabezia-tasa", "Enplegurik ez duen 25 eta 54 urte arteko biztanleria aktiboaren ehunekoa."],
  },
  "tasa-paro-mayores-55": {
    en: ["Unemployment rate for people over 55", "Percentage of the labour force aged 55 or over who have no job."],
    ca: ["Taxa d'atur dels majors de 55", "Percentatge de la població activa de 55 anys o més que no té feina."],
    gl: ["Taxa de paro dos maiores de 55", "Porcentaxe da poboación activa de 55 anos ou máis que non ten emprego."],
    eu: ["55 urtetik gorakoen langabezia-tasa", "Enplegurik ez duen 55 urte edo gehiagoko biztanleria aktiboaren ehunekoa."],
  },
  "subempleo": {
    en: ["Employed people who would like to work more hours", "People with a job who work fewer hours than they would like, are available to work more and are looking for or want more hours (time-related underemployment), as a percentage of all employed people."],
    ca: ["Ocupats que voldrien treballar més hores", "Persones amb feina que treballen menys hores de les que voldrien, estan disponibles per fer-ne més i en busquen o en volen fer (subocupació per insuficiència d'hores), en percentatge de tots els ocupats."],
    gl: ["Ocupados que quererían traballar máis horas", "Persoas con traballo que traballan menos horas das que quererían, están dispoñibles para facer máis e buscan ou desexan facelas (subemprego por insuficiencia de horas), en porcentaxe de todos os ocupados."],
    eu: ["Ordu gehiago lan egin nahiko luketen landunak", "Nahiko luketena baino ordu gutxiago lan egiten duten, gehiago egiteko prest dauden eta egin nahi dituzten edo bilatzen dituzten lana duten pertsonak (orduen urritasunagatiko azpienplegua), landun guztien ehunekotan."],
  },
  "tasa-actividad": {
    en: ["Activity rate", "Share of people aged 16 or over who work or are looking for work (the labour force). The rest are inactive: students, retirees, people looking after their home or not looking for a job. It is not compared with the EU figure, which Eurostat calculates for ages 15 to 64."],
    ca: ["Taxa d'activitat", "Part de les persones de 16 anys o més que treballen o busquen feina (els actius). La resta són inactius: estudiants, jubilats, persones que s'ocupen de casa seva o que no busquen feina. No es compara amb la de la UE, que Eurostat calcula de 15 a 64 anys."],
    gl: ["Taxa de actividade", "Parte das persoas de 16 anos ou máis que traballan ou buscan traballo (os activos). O resto son inactivos: estudantes, xubilados, persoas que se ocupan da súa casa ou que non buscan emprego. Non se compara coa da UE, que Eurostat calcula de 15 a 64 anos."],
    eu: ["Jarduera-tasa", "Lan egiten duten edo lana bilatzen duten 16 urte edo gehiagoko pertsonen zatia (aktiboak). Gainerakoak ez-aktiboak dira: ikasleak, erretiratuak, etxeaz arduratzen direnak edo lanik bilatzen ez dutenak. Ez da EBkoarekin alderatzen, Eurostatek 15 eta 64 urte artean kalkulatzen baitu."],
  },
  "activos": {
    en: ["Labour force", "People aged 16 or over who work or are looking for work (employed plus unemployed), in thousands."],
    ca: ["Població activa", "Persones de 16 anys o més que treballen o busquen feina (ocupats més aturats), en milers."],
    gl: ["Poboación activa", "Persoas de 16 anos ou máis que traballan ou buscan traballo (ocupados máis parados), en miles."],
    eu: ["Biztanleria aktiboa", "Lan egiten duten edo lana bilatzen duten 16 urte edo gehiagoko pertsonak (landunak gehi langabeak), milakatan."],
  },
  "parados-epa": {
    en: ["Unemployed (EPA)", "People without work who are looking for it and are available to start, according to the Labour Force Survey, in thousands. It is the figure the unemployment rate comes from. It is not unemployment registered at employment offices (SEPE), which counts something else: those who sign up as jobseekers."],
    ca: ["Aturats (EPA)", "Persones sense feina que en busquen i estan disponibles per començar, segons l'Enquesta de Població Activa, en milers. És la xifra de la qual surt la taxa d'atur. No és l'atur registrat a les oficines d'ocupació (SEPE), que compta una altra cosa: qui s'apunta com a demandant."],
    gl: ["Parados (EPA)", "Persoas sen traballo que o buscan e están dispoñibles para comezar, segundo a Enquisa de Poboación Activa, en miles. É a cifra da que sae a taxa de paro. Non é o paro rexistrado nas oficinas de emprego (SEPE), que conta outra cousa: a quen se apunta como demandante."],
    eu: ["Langabeak (BAI)", "Lanik gabe dauden, lana bilatzen duten eta hasteko prest dauden pertsonak, Biztanleria Aktiboaren Inkestaren arabera, milakatan. Langabezia-tasa ateratzen den zifra da. Ez da enplegu-bulegoetan (SEPE) erregistratutako langabezia, beste gauza bat zenbatzen baitu: eskatzaile gisa izena ematen dutenak."],
  },
  "inactivos": {
    en: ["Inactive population", "People aged 16 or over who neither work nor look for work: students, retirees, people doing housework, people with incapacity and others. In thousands."],
    ca: ["Població inactiva", "Persones de 16 anys o més que ni treballen ni busquen feina: estudiants, jubilats, qui es dedica a les feines de la llar, persones amb incapacitat i altres. En milers."],
    gl: ["Poboación inactiva", "Persoas de 16 anos ou máis que nin traballan nin buscan traballo: estudantes, xubilados, quen se dedica ás labores do fogar, persoas con incapacidade e outras. En miles."],
    eu: ["Biztanleria ez-aktiboa", "Ez lan egiten ez lana bilatzen ez duten 16 urte edo gehiagoko pertsonak: ikasleak, erretiratuak, etxeko lanetan aritzen direnak, ezintasuna dutenak eta beste batzuk. Milakatan."],
  },
  "tiempo-parcial-pct": {
    en: ["Part-time workers", "Share of people in employment who work part-time, whether by choice or because they cannot find anything else."],
    ca: ["Ocupats a temps parcial", "Part de les persones amb feina que treballen a jornada parcial, sigui perquè volen o perquè no troben una altra cosa."],
    gl: ["Ocupados a tempo parcial", "Parte das persoas con emprego que traballan a xornada parcial, sexa porque queren ou porque non atopan outra cousa."],
    eu: ["Lanaldi partzialeko landunak", "Lanaldi partzialean lan egiten duten enplegudunen zatia, nahi dutelako edo beste ezer aurkitzen ez dutelako."],
  },
  "parcial-involuntario-pct": {
    en: ["Working part-time because they cannot find a full-time job", "Of the people who work part-time, the share who do so because they have not been able to find a full-time job (involuntary part-time work). Our own calculation with the two INE figures."],
    ca: ["Treballen a temps parcial perquè no troben jornada completa", "De les persones que treballen a temps parcial, quina part ho fa perquè no ha pogut trobar una feina de jornada completa (parcialitat no desitjada). Càlcul propi amb les dues xifres de l'INE."],
    gl: ["Traballan a tempo parcial porque non atopan xornada completa", "Das persoas que traballan a tempo parcial, que parte o fai porque non puido atopar un traballo de xornada completa (parcialidade non desexada). Cálculo propio coas dúas cifras do INE."],
    eu: ["Lanaldi osoa aurkitzen ez dutelako lanaldi partzialean lan egiten dutenak", "Lanaldi partzialean lan egiten dutenetatik, lanaldi osoko lanik aurkitu ezin izan dutelako egiten dutenen zatia (nahi gabeko partzialtasuna). INEren bi zifrekin egindako kalkulu propioa."],
  },
  "tasa-paro-extranjeros": {
    en: ["Unemployment rate of foreign nationals", "Percentage of economically active people with foreign nationality who have no job. The rate for Spaniards is in the same INE table."],
    ca: ["Taxa d'atur dels estrangers", "Percentatge dels actius amb nacionalitat estrangera que no tenen feina. La dels espanyols és a la mateixa taula de l'INE."],
    gl: ["Taxa de paro dos estranxeiros", "Porcentaxe dos activos con nacionalidade estranxeira que non teñen emprego. A dos españois está na mesma táboa do INE."],
    eu: ["Atzerritarren langabezia-tasa", "Enplegurik ez duten atzerriko nazionalitateko aktiboen ehunekoa. Espainiarrena INEren taula berean dago."],
  },
  "tasa-paro-espanoles": {
    en: ["Unemployment rate of Spanish nationals", "Percentage of economically active people with Spanish nationality who have no job."],
    ca: ["Taxa d'atur dels espanyols", "Percentatge dels actius amb nacionalitat espanyola que no tenen feina."],
    gl: ["Taxa de paro dos españois", "Porcentaxe dos activos con nacionalidade española que non teñen emprego."],
    eu: ["Espainiarren langabezia-tasa", "Enplegurik ez duten espainiar nazionalitateko aktiboen ehunekoa."],
  },
  "coste-laboral-trabajador": {
    en: ["Labour cost per worker per month", "What each worker costs the company on average per month: the gross wage plus the social contributions the company pays and other costs (severance pay, training…), minus subsidies. It goes up and down within the year because of bonus payments: compare it with the same quarter a year earlier. Without agriculture or domestic work."],
    ca: ["Cost laboral per treballador al mes", "El que li costa de mitjana a l'empresa cada treballador al mes: el sou brut més les cotitzacions socials que paga l'empresa i altres costos (indemnitzacions, formació…), menys les subvencions. Puja i baixa dins de l'any per les pagues extra: cal comparar-lo amb el mateix trimestre de l'any anterior. Sense agricultura ni ocupació de la llar."],
    gl: ["Custo laboral por traballador ao mes", "O que lle custa de media á empresa cada traballador ao mes: o soldo bruto máis as cotizacións sociais que paga a empresa e outros custos (indemnizacións, formación…), menos as subvencións. Sobe e baixa dentro do ano polas pagas extra: hai que comparalo co mesmo trimestre do ano anterior. Sen agricultura nin emprego do fogar."],
    eu: ["Langileko lan-kostua hilean", "Langile bakoitzak enpresari hilean batez beste kostatzen diona: soldata gordina gehi enpresak ordaintzen dituen gizarte-kotizazioak eta beste kostu batzuk (kalte-ordainak, prestakuntza…), dirulaguntzak kenduta. Urtean zehar igotzen eta jaisten da aparteko ordainsariengatik: aurreko urteko hiruhileko berarekin alderatu behar da. Nekazaritza eta etxeko enplegua gabe."],
  },
  "horas-efectivas-mes": {
    en: ["Hours worked per month per worker", "Hours each employee actually works per month, on average, counting full-time and part-time jobs: contracted hours plus overtime, minus holidays, public holidays, sick leave and other absences. It drops in the summer quarter because of holidays. Without agriculture or domestic work."],
    ca: ["Hores treballades al mes per treballador", "Hores que treballa realment cada assalariat al mes, de mitjana, comptant jornades completes i parcials: les pactades més les extra, menys vacances, festius, baixes i altres absències. Baixa el trimestre d'estiu per les vacances. Sense agricultura ni ocupació de la llar."],
    gl: ["Horas traballadas ao mes por traballador", "Horas que traballa de verdade cada asalariado ao mes, de media, contando xornadas completas e parciais: as pactadas máis as extra, menos vacacións, festivos, baixas e outras ausencias. Baixa no trimestre de verán polas vacacións. Sen agricultura nin emprego do fogar."],
    eu: ["Langileko hilean lan egindako orduak", "Soldatapeko bakoitzak hilean benetan lan egiten dituen orduak, batez beste, lanaldi oso eta partzialak kontuan hartuta: adostutakoak gehi aparteko orduak, oporrak, jaiegunak, bajak eta bestelako absentziak kenduta. Udako hiruhilekoan jaisten da oporrengatik. Nekazaritza eta etxeko enplegua gabe."],
  },
  "vacantes": {
    en: ["Job vacancies", "Jobs that companies and public administrations want to fill with someone from outside and for which they are looking for candidates, on the last day of the quarter. It covers industry, construction and services (excluding domestic work). It is a survey of workplaces: it does not include unpublished offers or those from self-employed people without employees."],
    ca: ["Llocs de treball vacants", "Llocs de treball que les empreses i administracions volen cobrir amb algú de fora i per als quals busquen candidats, l'últim dia del trimestre. Compta la indústria, la construcció i els serveis (sense l'ocupació de la llar). És una enquesta a centres de treball: no inclou les ofertes sense publicar ni les d'autònoms sense treballadors."],
    gl: ["Postos de traballo vacantes", "Postos de traballo que as empresas e administracións queren cubrir con alguén de fóra e para os que están a buscar candidatos, o último día do trimestre. Conta a industria, a construción e os servizos (sen o emprego do fogar). É unha enquisa a centros de traballo: non inclúe as ofertas sen publicar nin as de autónomos sen empregados."],
    eu: ["Lanpostu hutsak", "Enpresek eta administrazioek kanpoko norbaitekin bete nahi dituzten eta hautagaiak bilatzen ari diren lanpostuak, hiruhilekoaren azken egunean. Industria, eraikuntza eta zerbitzuak zenbatzen ditu (etxeko enplegua gabe). Lantokiei egindako inkesta da: ez ditu argitaratu gabeko eskaintzak ezta langilerik gabeko autonomoenak ere barne hartzen."],
  },
  "teletrabajo-habitual-pct": {
    en: ["Employed people who work from home most days", "People with a job who worked from home on more than half the days they worked, as a percentage of all employed people, according to the annual average of the Labour Force Survey."],
    ca: ["Ocupats que teletreballen la majoria dels dies", "Persones amb feina que van treballar des de casa més de la meitat dels dies que van treballar, en percentatge de tots els ocupats, segons la mitjana de l'any de l'Enquesta de Població Activa."],
    gl: ["Ocupados que teletraballan a maioría dos días", "Persoas con traballo que traballaron desde a súa casa máis da metade dos días que traballaron, en porcentaxe de todos os ocupados, segundo a media do ano da Enquisa de Poboación Activa."],
    eu: ["Egun gehienetan telelanean aritzen diren landunak", "Lan egin zuten egunen erdia baino gehiagotan etxetik lan egin zuten lana duten pertsonak, landun guztien ehunekotan, Biztanleria Aktiboaren Inkestaren urteko batez bestekoaren arabera."],
  },
  "teletrabajo-pct": {
    en: ["Employed people who sometimes work from home", "People with a job who worked from home, whether on more than half the days or occasionally, as a percentage of all employed people (sum of the two answers the INE publishes, each with one decimal)."],
    ca: ["Ocupats que teletreballen alguna vegada", "Persones amb feina que van treballar des de casa, sigui més de la meitat dels dies o de tant en tant, en percentatge de tots els ocupats (suma de les dues respostes que publica l'INE, amb un decimal cadascuna)."],
    gl: ["Ocupados que teletraballan algunha vez", "Persoas con traballo que traballaron desde a súa casa, sexa máis da metade dos días ou de cando en vez, en porcentaxe de todos os ocupados (suma das dúas respostas que publica o INE, cun decimal cada unha)."],
    eu: ["Noizbait telelanean aritzen diren landunak", "Etxetik lan egin zuten lana duten pertsonak, egunen erdia baino gehiagotan edo noizean behin, landun guztien ehunekotan (INEk argitaratzen dituen bi erantzunen batura, hamartar batekin bakoitza)."],
  },
  "hogares-todos-parados": {
    en: ["Households with all their active members unemployed", "Percentage of households with at least one person working or looking for work in which all those people are unemployed. It does not count households where nobody works or looks for work, such as those of retirees."],
    ca: ["Llars amb tots els actius a l'atur", "Percentatge de les llars amb almenys una persona que treballa o busca feina en què totes aquestes persones són a l'atur. No compta les llars on ningú no treballa ni busca feina, com les de jubilats."],
    gl: ["Fogares con todos os seus activos no paro", "Porcentaxe dos fogares con polo menos unha persoa que traballa ou busca traballo nos que todas esas persoas están no paro. Non conta os fogares onde ninguén traballa nin busca traballo, como os de xubilados."],
    eu: ["Aktibo guztiak langabezian dituzten etxeak", "Lan egiten duen edo lana bilatzen duen pertsona bat gutxienez duten etxeetatik, pertsona horiek guztiak langabezian dauden etxeen ehunekoa. Ez ditu zenbatzen inork lan egiten ez duen edo lanik bilatzen ez duen etxeak, erretiratuenak adibidez."],
  },
  "paro-estudios-superiores": {
    en: ["Unemployment rate with higher education", "Unemployment rate of people aged 16 to 74 who have completed higher education (university or higher vocational training)."],
    ca: ["Taxa d'atur amb estudis superiors", "Taxa d'atur de les persones de 16 a 74 anys que han acabat estudis superiors (universitat o FP de grau superior)."],
    gl: ["Taxa de paro con estudos superiores", "Taxa de paro das persoas de 16 a 74 anos que remataron estudos superiores (universidade ou FP de grao superior)."],
    eu: ["Langabezia-tasa goi-mailako ikasketekin", "Goi-mailako ikasketak (unibertsitatea edo goi-mailako LH) amaitu dituzten 16 eta 74 urte arteko pertsonen langabezia-tasa."],
  },
  "paro-estudios-basicos": {
    en: ["Unemployment rate with education up to lower secondary", "Unemployment rate of people aged 16 to 74 whose highest level of education is primary or lower secondary (ESO)."],
    ca: ["Taxa d'atur amb estudis fins a l'ESO", "Taxa d'atur de les persones de 16 a 74 anys el nivell d'estudis més alt de les quals és la primària o l'ESO (primera etapa de secundària)."],
    gl: ["Taxa de paro con estudos ata a ESO", "Taxa de paro das persoas de 16 a 74 anos cuxo nivel de estudos máis alto é a primaria ou a ESO (primeira etapa de secundaria)."],
    eu: ["Langabezia-tasa DBHra arteko ikasketekin", "Ikasketa-maila altuena lehen hezkuntza edo DBH (bigarren hezkuntzako lehen etapa) duten 16 eta 74 urte arteko pertsonen langabezia-tasa."],
  },
  "ocupados": {
    en: ["People in employment", "People who work, according to the Labour Force Survey, in thousands."],
    ca: ["Persones amb feina", "Persones que treballen, segons l'Enquesta de Població Activa, en milers."],
    gl: ["Persoas con emprego", "Persoas que traballan, segundo a Enquisa de Poboación Activa, en miles."],
    eu: ["Enplegua duten pertsonak", "Lan egiten duten pertsonak, Biztanleria Aktiboaren Inkestaren arabera, milakatan."],
  },
  "parados-larga-duracion": {
    en: ["Long-term unemployed", "Unemployed people who have been looking for a job for a year or more, according to the Labour Force Survey, in thousands: the sum of those looking for one to two years and those looking for two years or more. The rate over the labour force, comparable with the EU, is Eurostat's."],
    ca: ["Aturats de llarga durada", "Persones a l'atur que fa un any o més que busquen feina, segons l'Enquesta de Població Activa, en milers: la suma dels que fa d'un a dos anys i dels que fa dos anys o més. La taxa sobre la població activa, comparable amb la UE, és la d'Eurostat."],
    gl: ["Parados de longa duración", "Persoas no paro que levan un ano ou máis buscando emprego, segundo a Enquisa de Poboación Activa, en miles: a suma dos que levan de un a dous anos e dos que levan dous anos ou máis. A taxa sobre a poboación activa, comparable coa UE, é a de Eurostat."],
    eu: ["Iraupen luzeko langabeak", "Urtebete edo gehiago lana bilatzen daramaten langabeak, Biztanleria Aktiboaren Inkestaren arabera, milakatan: urtebetetik bi urtera daramatenen eta bi urte edo gehiago daramatenen batura. Biztanleria aktiboaren gaineko tasa, EBrekin alderagarria, Eurostatena da."],
  },
  "ocupados-agricultura": SECTOR(['agriculture', 'a l\'agricultura', 'na agricultura', 'Nekazaritzako'], ['agriculture, livestock farming and fishing', 'a l\'agricultura, la ramaderia i la pesca', 'na agricultura, a gandaría e a pesca', 'Nekazaritzan, abeltzaintzan eta arrantzan']),
  "ocupados-industria": SECTOR(['industry', 'a la indústria', 'na industria', 'Industriako'], ['industry', 'a la indústria', 'na industria', 'Industrian']),
  "ocupados-construccion": SECTOR(['construction', 'a la construcció', 'na construción', 'Eraikuntzako'], ['construction', 'a la construcció', 'na construción', 'Eraikuntzan']),
  "ocupados-servicios": SECTOR(['services', 'als serveis', 'nos servizos', 'Zerbitzuetako'], ['services (retail, hospitality, health, education, public administration and others)', 'als serveis (comerç, hostaleria, sanitat, educació, administració i altres)', 'nos servizos (comercio, hostalaría, sanidade, educación, administración e outros)', 'Zerbitzuetan (merkataritza, ostalaritza, osasuna, hezkuntza, administrazioa eta beste batzuk)']),
  "empleados-publicos": {
    en: ["Public sector employees", "People working for a wage for public administrations and public companies, in thousands."],
    ca: ["Assalariats del sector públic", "Persones que treballen a sou de les administracions i empreses públiques, en milers."],
    gl: ["Asalariados do sector público", "Persoas que traballan a soldo das administracións e empresas públicas, en miles."],
    eu: ["Sektore publikoko soldatapekoak", "Administrazio eta enpresa publikoetan soldatapeko gisa lan egiten duten pertsonak, milakatan."],
  },
  "personal-administraciones": {
    en: ["Public administration staff", "People working for the State (including the Armed Forces, the Police, the Civil Guard and the Justice system), the regions (including their universities) and city councils, provincial councils and island councils, on 1 January and 1 July, according to the Central Staff Register. It is a register, not a survey, and does not include public companies: that is why it does not match EPA public sector employees. In each region and province it counts those who work there, whichever administration they belong to."],
    ca: ["Personal de les administracions públiques", "Persones que treballen per a l'Estat (amb les Forces Armades, la Policia, la Guàrdia Civil i la Justícia), les comunitats autònomes (amb les seves universitats) i els ajuntaments, diputacions i cabildos, a 1 de gener i a 1 de juliol, segons el Registre Central de Personal. És un registre, no una enquesta, i no inclou les empreses públiques: per això no coincideix amb els assalariats del sector públic de l'EPA. A cada comunitat i província compta qui hi treballa, sigui de l'administració que sigui."],
    gl: ["Persoal das administracións públicas", "Persoas que traballan para o Estado (coas Forzas Armadas, a Policía, a Garda Civil e a Xustiza), as comunidades autónomas (coas súas universidades) e os concellos, deputacións e cabidos, a 1 de xaneiro e a 1 de xullo, segundo o Rexistro Central de Persoal. É un rexistro, non unha enquisa, e non inclúe as empresas públicas: por iso non coincide cos asalariados do sector público da EPA. En cada comunidade e provincia conta quen traballa alí, sexa da administración que sexa."],
    eu: ["Administrazio publikoetako langileak", "Estatuarentzat (Indar Armatuak, Polizia, Guardia Zibila eta Justizia barne), autonomia-erkidegoentzat (beren unibertsitateak barne) eta udal, foru-aldundi eta kabildoentzat lan egiten duten pertsonak, urtarrilaren 1ean eta uztailaren 1ean, Langileen Erregistro Zentralaren arabera. Erregistroa da, ez inkesta, eta ez ditu enpresa publikoak barne hartzen: horregatik ez dator bat BAIko sektore publikoko soldatapekoekin. Erkidego eta probintzia bakoitzean han lan egiten dutenak zenbatzen ditu, edozein administraziotakoak izanda ere."],
  },
  "personal-administraciones-por-mil": {
    en: ["Public administration staff per 1,000 inhabitants", "Staff of all public administrations (State, regions and local authorities) working in each place per 1,000 inhabitants, with INE population for the same day. Where there are many State services (Ceuta, Melilla, Madrid) or few inhabitants for the services provided, it comes out higher."],
    ca: ["Personal de les administracions per cada 1.000 habitants", "Personal de totes les administracions públiques (Estat, comunitats autònomes i entitats locals) que treballa a cada lloc per cada 1.000 habitants, amb la població de l'INE del mateix dia. On hi ha molts serveis de l'Estat (Ceuta, Melilla, Madrid) o pocs habitants per als serveis que es donen, surt més alt."],
    gl: ["Persoal das administracións por cada 1.000 habitantes", "Persoal de todas as administracións públicas (Estado, comunidades autónomas e entidades locais) que traballa en cada sitio por cada 1.000 habitantes, coa poboación do INE do mesmo día. Onde hai moitos servizos do Estado (Ceuta, Melilla, Madrid) ou poucos habitantes para os servizos que se dan, sae máis alto."],
    eu: ["Administrazioetako langileak 1.000 biztanleko", "Toki bakoitzean lan egiten duten administrazio publiko guztietako (Estatua, autonomia-erkidegoak eta toki-erakundeak) langileak 1.000 biztanleko, egun bereko INEren biztanleriarekin. Estatuaren zerbitzu asko dauden tokietan (Ceuta, Melilla, Madril) edo ematen diren zerbitzuetarako biztanle gutxi dauden tokietan, handiagoa ateratzen da."],
  },
  "contratos-firmados": {
    en: ["Employment contracts signed", "Employment contracts registered each month with the public employment services."],
    ca: ["Contractes de treball signats", "Contractes de treball registrats cada mes als serveis públics d'ocupació."],
    gl: ["Contratos de traballo asinados", "Contratos de traballo rexistrados cada mes nos servizos públicos de emprego."],
    eu: ["Sinatutako lan-kontratuak", "Enplegu-zerbitzu publikoetan hilero erregistratutako lan-kontratuak."],
  },
  "contratos-indefinidos": {
    en: ["Permanent contracts signed", "Permanent contracts registered each month, including intermittent permanent contracts (fijos discontinuos)."],
    ca: ["Contractes indefinits signats", "Contractes indefinits registrats cada mes, inclosos els fixos discontinus."],
    gl: ["Contratos indefinidos asinados", "Contratos indefinidos rexistrados cada mes, incluídos os fixos descontinuos."],
    eu: ["Sinatutako kontratu mugagabeak", "Hilero erregistratutako kontratu mugagabeak, finko etenak barne."],
  },
  "contratos-temporales": {
    en: ["Temporary contracts signed", "Fixed-term contracts registered each month."],
    ca: ["Contractes temporals signats", "Contractes de durada determinada registrats cada mes."],
    gl: ["Contratos temporais asinados", "Contratos de duración determinada rexistrados cada mes."],
    eu: ["Sinatutako aldi baterako kontratuak", "Hilero erregistratutako iraupen jakineko kontratuak."],
  },
  "contratos-indefinidos-pct": {
    en: ["Share of contracts that are permanent", "Out of every 100 contracts signed in the month, how many are permanent. The 2022 labour reform multiplied this percentage."],
    ca: ["Contractes que són indefinits", "De cada 100 contractes signats durant el mes, quants són indefinits. La reforma laboral del 2022 va multiplicar aquest percentatge."],
    gl: ["Contratos que son indefinidos", "De cada 100 contratos asinados no mes, cantos son indefinidos. A reforma laboral de 2022 multiplicou esta porcentaxe."],
    eu: ["Mugagabeak diren kontratuak", "Hilean sinatutako 100 kontratutik zenbat diren mugagabeak. 2022ko lan-erreformak ehuneko hau biderkatu zuen."],
  },
  "demandas-despido": {
    en: ["Dismissal claims", "Dismissal claims filed each quarter in the labour courts."],
    ca: ["Demandes per acomiadament", "Demandes per acomiadament presentades cada trimestre als jutjats socials."],
    gl: ["Demandas por despedimento", "Demandas por despedimento presentadas cada trimestre nos xulgados do social."],
    eu: ["Kaleratzeagatiko demandak", "Hiruhilekoero lan-arloko epaitegietan aurkeztutako kaleratzeagatiko demandak."],
  },
} satisfies Record<string, Fila>;
