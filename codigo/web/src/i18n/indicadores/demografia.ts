// Indicadores de «demografia» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

// Lo que repiten las tasas de muertes por causa.
const BRUTA = {
  en: 'It is the crude rate, not adjusted for age: where there are more older people there are more deaths from this cause even if healthcare is the same. By place of residence; each region is the sum of its provinces.',
  ca: 'És la taxa bruta, sense ajustar per edat: on hi ha més persones grans hi ha més morts per aquesta causa encara que la sanitat sigui igual. Per lloc de residència; cada comunitat és la suma de les seves províncies.',
  gl: 'É a taxa bruta, sen axustar por idade: onde hai máis persoas maiores hai máis mortes por esta causa aínda que a sanidade sexa igual. Por lugar de residencia; cada comunidade é a suma das súas provincias.',
  eu: 'Tasa gordina da, adinaren arabera doitu gabea: adineko pertsona gehiago dauden tokian heriotza gehiago daude kausa honengatik, osasun-sistema berdina izan arren. Bizilekuaren arabera; erkidego bakoitza bere probintzien batura da.',
};
const ACNUR = {
  en: 'These are Ministry of the Interior figures, which UNHCR publishes by month. A month is added when it is complete; the Interior Ministry corrects the most recent weeks.',
  ca: 'Són les xifres del Ministeri de l\'Interior, que l\'ACNUR publica per mesos. Un mes entra quan és complet; Interior corregeix les setmanes més recents.',
  gl: 'Son as cifras do Ministerio do Interior, que ACNUR publica por meses. Un mes entra cando está completo; Interior corrixe as semanas máis recentes.',
  eu: 'Barne Ministerioaren zifrak dira, ACNURek hilabeteka argitaratzen dituenak. Hilabete bat osatuta dagoenean sartzen da; Barne Ministerioak azken asteak zuzentzen ditu.',
};
const MOMO = {
  en: 'It is an estimate by the model using AEMET temperatures, not deaths certified as due to that cause. The current year is provisional.',
  ca: 'És una estimació del model amb la temperatura de l\'AEMET, no morts certificades per aquesta causa. L\'any en curs és provisional.',
  gl: 'É unha estimación do modelo coa temperatura de AEMET, non mortes certificadas por esa causa. O ano en curso é provisional.',
  eu: 'Ereduaren estimazio bat da, AEMETen tenperaturarekin, ez kausa horregatik ziurtatutako heriotzak. Aurtengo urtea behin-behinekoa da.',
};
const ENERO = { en: 'By region and province, on 1 January each year.', ca: 'Per comunitat i província, a 1 de gener de cada any.', gl: 'Por comunidade e provincia, a 1 de xaneiro de cada ano.', eu: 'Erkidegoka eta probintziaka, urte bakoitzeko urtarrilaren 1ean.' };

export default {
  "natalidad": {
    en: ["Births per 1,000 inhabitants", "Births in a year per 1,000 inhabitants."],
    ca: ["Naixements per 1.000 habitants", "Naixements en un any per cada 1.000 habitants."],
    gl: ["Nacementos por 1.000 habitantes", "Nacementos nun ano por cada 1.000 habitantes."],
    eu: ["Jaiotzak 1.000 biztanleko", "Urtebeteko jaiotzak 1.000 biztanleko."],
  },
  "solicitudes-asilo": {
    en: ["Asylum applications", "People applying for international protection (asylum or subsidiary protection) in Spain for the first time in the month. Since July 2026, under the EU Pact on Migration and Asylum, registered rather than formalised applications are counted, so figures before and after cannot be compared; June 2026 is incomplete (only up to the 12th). The latest months are provisional."],
    ca: ["Sol·licituds d'asil", "Persones que demanen protecció internacional (asil o protecció subsidiària) a Espanya per primera vegada durant el mes. Des del juliol de 2026, amb el Pacte de Migració i Asil de la UE, es compten les sol·licituds registrades i no les formalitzades, de manera que les xifres d'abans i de després no es poden comparar; el juny de 2026 és incomplet (només fins al dia 12). Els darrers mesos són provisionals."],
    gl: ["Solicitudes de asilo", "Persoas que piden protección internacional (asilo ou protección subsidiaria) en España por primeira vez no mes. Desde xullo de 2026, co Pacto de Migración e Asilo da UE, cóntanse as solicitudes rexistradas e non as formalizadas, así que as cifras de antes e de despois non se poden comparar; xuño de 2026 está incompleto (só ata o día 12). Os últimos meses son provisionais."],
    eu: ["Asilo-eskaerak", "Hilean lehen aldiz Espainian nazioarteko babesa (asiloa edo babes subsidiarioa) eskatzen duten pertsonak. 2026ko uztailetik, EBren Migrazio eta Asilo Itunarekin, erregistratutako eskaerak zenbatzen dira eta ez formalizatutakoak; beraz, aurreko eta ondorengo zifrak ezin dira alderatu; 2026ko ekaina osatu gabe dago (12ra arte bakarrik). Azken hilabeteak behin-behinekoak dira."],
  },
  "llegadas-irregulares": {
    en: ["Irregular arrivals", `People arriving in Spain irregularly in the month: by sea (small boats to the mainland, the Balearic Islands, Ceuta, Melilla and the Canary Islands) and by land (Ceuta and Melilla). ${ACNUR.en}`],
    ca: ["Arribades irregulars", `Persones que arriben a Espanya de manera irregular durant el mes: per mar (pasteres i caiucs a la península, les Balears, Ceuta, Melilla i les Canàries) i per terra (Ceuta i Melilla). ${ACNUR.ca}`],
    gl: ["Chegadas irregulares", `Persoas que chegan a España de forma irregular no mes: por mar (pateiras e caiucos á península, Baleares, Ceuta, Melilla e Canarias) e por terra (Ceuta e Melilla). ${ACNUR.gl}`],
    eu: ["Etorrera irregularrak", `Hilean Espainiara modu irregularrean iristen diren pertsonak: itsasoz (paterak eta kaiukoak penintsulara, Balearretara, Ceutara, Melillara eta Kanarietara) eta lurrez (Ceuta eta Melilla). ${ACNUR.eu}`],
  },
  "llegadas-irregulares-canarias": {
    en: ["Irregular arrivals in the Canary Islands", `People arriving in the Canary Islands in the month by the Atlantic route (boats from the west coast of Africa). ${ACNUR.en}`],
    ca: ["Arribades irregulars a les Canàries", `Persones que arriben a les Canàries durant el mes per la ruta atlàntica (caiucs i pasteres des de la costa occidental d'Àfrica). ${ACNUR.ca}`],
    gl: ["Chegadas irregulares a Canarias", `Persoas que chegan a Canarias no mes pola ruta atlántica (caiucos e pateiras desde a costa occidental de África). ${ACNUR.gl}`],
    eu: ["Etorrera irregularrak Kanarietara", `Hilean Atlantikoko ibilbidetik (kaiukoak eta paterak Afrikako mendebaldeko kostaldetik) Kanarietara iristen diren pertsonak. ${ACNUR.eu}`],
  },
  "solicitudes-asilo-100mil": {
    en: ["Asylum applications per inhabitant", "People applying for asylum for the first time in the year per 100,000 inhabitants, for comparison with the EU."],
    ca: ["Sol·licituds d'asil per habitant", "Persones que demanen asil per primera vegada durant l'any per cada 100.000 habitants, per comparar amb la UE."],
    gl: ["Solicitudes de asilo por habitante", "Persoas que piden asilo por primeira vez no ano por cada 100.000 habitantes, para comparar coa UE."],
    eu: ["Asilo-eskaerak biztanleko", "Urtean lehen aldiz asiloa eskatzen duten pertsonak 100.000 biztanleko, EBrekin alderatzeko."],
  },
  "asilo-reconocimiento-pct": {
    en: ["Asylum applications accepted", "Out of every 100 asylum applications decided at first instance in the quarter, how many end with protection: refugee status, subsidiary protection or permission on humanitarian grounds."],
    ca: ["Sol·licituds d'asil acceptades", "De cada 100 sol·licituds d'asil resoltes en primera instància durant el trimestre, quantes acaben amb protecció: estatut de refugiat, protecció subsidiària o permís per raons humanitàries."],
    gl: ["Solicitudes de asilo aceptadas", "De cada 100 solicitudes de asilo resoltas en primeira instancia no trimestre, cantas rematan con protección: estatuto de refuxiado, protección subsidiaria ou permiso por razóns humanitarias."],
    eu: ["Onartutako asilo-eskaerak", "Hiruhilekoan lehen auzialdian ebatzitako 100 asilo-eskaeratik zenbatek amaitzen duten babesarekin: errefuxiatu-estatutua, babes subsidiarioa edo arrazoi humanitarioengatiko baimena."],
  },
  "migracion-exterior": {
    en: ["Arrivals from abroad minus departures", "People who settle in a place arriving from abroad minus those who leave it for abroad in a year (net external migration). It does not count moves within Spain."],
    ca: ["Arribades de l'estranger menys sortides", "Persones que s'instal·len en un lloc arribades de l'estranger menys les que se'n van a l'estranger en un any (saldo migratori exterior). No compta les mudances dins d'Espanya."],
    gl: ["Chegadas do estranxeiro menos saídas", "Persoas que se instalan nun lugar chegadas do estranxeiro menos as que se van del ao estranxeiro nun ano (saldo migratorio exterior). Non conta as mudanzas dentro de España."],
    eu: ["Atzerritik etorritakoak ken joandakoak", "Urtebetean atzerritik etorrita toki batean finkatzen diren pertsonak ken handik atzerrira joaten direnak (kanpo-migrazio saldoa). Ez ditu Espainia barruko lekualdatzeak zenbatzen."],
  },
  "hogares": {
    en: ["Households", "Households in Spain at the start of each quarter: groups of people living in the same family dwelling."],
    ca: ["Llars", "Llars que hi ha a Espanya a l'inici de cada trimestre: grups de persones que viuen al mateix habitatge familiar."],
    gl: ["Fogares", "Fogares que hai en España ao comezo de cada trimestre: grupos de persoas que viven na mesma vivenda familiar."],
    eu: ["Etxeak", "Hiruhileko bakoitzaren hasieran Espainian dauden etxeak: familia-etxebizitza berean bizi diren pertsona-taldeak."],
  },
  "tamano-hogar": {
    en: ["People per household", "Average number of people living in each household at the start of each quarter."],
    ca: ["Persones per llar", "Persones que viuen de mitjana a cada llar a l'inici de cada trimestre."],
    gl: ["Persoas por fogar", "Persoas que viven de media en cada fogar ao comezo de cada trimestre."],
    eu: ["Pertsonak etxeko", "Hiruhileko bakoitzaren hasieran etxe bakoitzean batez beste bizi diren pertsonak."],
  },
  "hogares-unipersonales-pct": {
    en: ["Single-person households", "Share of households in which only one person lives, at the start of each quarter."],
    ca: ["Llars d'una sola persona", "Part de les llars en què viu una sola persona, a l'inici de cada trimestre."],
    gl: ["Fogares dunha soa persoa", "Parte dos fogares nos que vive unha soa persoa, ao comezo de cada trimestre."],
    eu: ["Pertsona bakarreko etxeak", "Pertsona bakarra bizi den etxeen zatia, hiruhileko bakoitzaren hasieran."],
  },
  "personas-viven-solas": {
    en: ["People living alone", "Households in which only one person lives, at the start of each quarter: each one is a person living alone in a family dwelling (it does not count people living in a care home or other institution)."],
    ca: ["Persones que viuen soles", "Llars en què viu una sola persona, a l'inici de cada trimestre: cadascuna és una persona que viu sola en un habitatge familiar (no compta qui viu en una residència o un altre establiment col·lectiu)."],
    gl: ["Persoas que viven soas", "Fogares nos que vive unha soa persoa, ao comezo de cada trimestre: cada un é unha persoa que vive soa nunha vivenda familiar (non conta a quen vive nunha residencia ou outro establecemento colectivo)."],
    eu: ["Bakarrik bizi diren pertsonak", "Pertsona bakarra bizi den etxeak, hiruhileko bakoitzaren hasieran: bakoitza familia-etxebizitza batean bakarrik bizi den pertsona bat da (ez ditu zenbatzen egoitza batean edo beste establezimendu kolektibo batean bizi direnak)."],
  },
  "familias-numerosas": {
    en: ["Large families", "Valid large-family certificates on 31 December, general and special category, issued by the regions. It counts families with a certificate, not all those that could have one."],
    ca: ["Famílies nombroses", "Títols de família nombrosa en vigor a 31 de desembre, de categoria general i especial, que expedeixen les comunitats autònomes. Compta famílies amb títol, no totes les que el podrien tenir."],
    gl: ["Familias numerosas", "Títulos de familia numerosa en vigor a 31 de decembro, de categoría xeral e especial, que expiden as comunidades autónomas. Conta familias con título, non todas as que poderían telo."],
    eu: ["Familia ugariak", "Abenduaren 31n indarrean dauden familia ugariaren tituluak, kategoria orokorrekoak eta berezikoak, autonomia-erkidegoek ematen dituztenak. Titulua duten familiak zenbatzen ditu, ez izan lezaketen guztiak."],
  },
  "edad-media-maternidad": {
    en: ["Average age of mothers at childbirth", "Average age of mothers when their children are born in the year, counting all births (not just the first)."],
    ca: ["Edat mitjana de les mares en tenir un fill", "Edat mitjana de les mares en néixer els seus fills durant l'any, comptant tots els naixements (no només el primer)."],
    gl: ["Idade media das nais ao ter un fillo", "Idade media das nais ao naceren os seus fillos no ano, contando todos os nacementos (non só o primeiro)."],
    eu: ["Amen batez besteko adina seme-alaba bat izatean", "Urtean seme-alabak jaiotzean amek duten batez besteko adina, jaiotza guztiak kontuan hartuta (ez lehena bakarrik)."],
  },
  "nupcialidad": {
    en: ["Marriages per 1,000 inhabitants", "Marriages held in the year per 1,000 inhabitants (crude marriage rate), civil and religious, between people of different or the same sex. Marriages are counted by the spouses' residence."],
    ca: ["Casaments per 1.000 habitants", "Matrimonis celebrats durant l'any per cada 1.000 habitants (taxa bruta de nupcialitat), civils i religiosos, entre persones de diferent o del mateix sexe. Compta els casaments segons la residència dels contraents."],
    gl: ["Vodas por 1.000 habitantes", "Matrimonios celebrados no ano por cada 1.000 habitantes (taxa bruta de nupcialidade), civís e relixiosos, entre persoas de distinto ou do mesmo sexo. Conta as vodas segundo a residencia dos contraentes."],
    eu: ["Ezkontzak 1.000 biztanleko", "Urtean egindako ezkontzak 1.000 biztanleko (ezkontza-tasa gordina), zibilak eta erlijiosoak, sexu desberdineko edo bereko pertsonen artean. Ezkontzak ezkongaien bizilekuaren arabera zenbatzen dira."],
  },
  "edad-primer-matrimonio": {
    en: ["Average age at first marriage", "Average age of men and women when they first marry, in the marriages of the year."],
    ca: ["Edat mitjana en casar-se per primera vegada", "Edat mitjana d'homes i dones en casar-se per primera vegada, en els matrimonis de l'any."],
    gl: ["Idade media ao casar por primeira vez", "Idade media de homes e mulleres ao casar por primeira vez, nos matrimonios do ano."],
    eu: ["Lehen aldiz ezkontzeko batez besteko adina", "Gizon eta emakumeen batez besteko adina lehen aldiz ezkontzean, urteko ezkontzetan."],
  },
  "divorcios-tasa": {
    en: ["Divorces per 1,000 inhabitants", "Divorces in the year per 1,000 inhabitants (crude divorce rate), by court ruling or, since 2015, by decree of the court clerk or before a notary (in 2025, 15.9% of divorces were before a notary)."],
    ca: ["Divorcis per 1.000 habitants", "Divorcis durant l'any per cada 1.000 habitants (taxa bruta de divorcis), amb sentència d'un jutjat o, des del 2015, per decret del lletrat de l'Administració de Justícia o davant notari (el 2025, el 15,9 % dels divorcis va ser davant notari)."],
    gl: ["Divorcios por 1.000 habitantes", "Divorcios no ano por cada 1.000 habitantes (taxa bruta de divorcios), con sentenza dun xulgado ou, desde 2015, por decreto do letrado da Administración de Xustiza ou ante notario (en 2025, o 15,9 % dos divorcios foi ante notario)."],
    eu: ["Dibortzioak 1.000 biztanleko", "Urteko dibortzioak 1.000 biztanleko (dibortzio-tasa gordina), epaitegi baten epaiz edo, 2015etik, Justizia Administrazioaren letraduaren dekretuz edo notarioaren aurrean (2025ean, dibortzioen % 15,9 notarioaren aurrean izan zen)."],
  },
  "espanoles-extranjero": {
    en: ["Spaniards living abroad", "People with Spanish nationality registered in the register of Spaniards abroad on 1 January, wherever they were born. By province and municipality, that of registration (where they were registered or that of their parents)."],
    ca: ["Espanyols que viuen a l'estranger", "Persones amb nacionalitat espanyola inscrites al padró d'espanyols a l'estranger a 1 de gener, hagin nascut on hagin nascut. Per província i municipi, el d'inscripció (on estaven empadronats o el dels seus pares)."],
    gl: ["Españois que viven no estranxeiro", "Persoas con nacionalidade española inscritas no padrón de españois no estranxeiro a 1 de xaneiro, nazan onde nazan. Por provincia e concello, o de inscrición (onde estaban empadroados ou o dos seus pais)."],
    eu: ["Atzerrian bizi diren espainiarrak", "Urtarrilaren 1ean atzerriko espainiarren erroldan inskribatuta dauden espainiar nazionalitatea duten pertsonak, non jaio diren kontuan hartu gabe. Probintzia eta udalerriaren arabera, inskripziokoa (non erroldatuta zeuden edo gurasoena)."],
  },
  "esperanza-vida-65": {
    en: ["Life expectancy at 65", "Years of life remaining, on average, for someone turning 65 if the year's mortality rates held."],
    ca: ["Esperança de vida als 65 anys", "Anys de vida que li queden, de mitjana, a qui fa 65 anys si es mantinguessin les taxes de mortalitat de l'any."],
    gl: ["Esperanza de vida aos 65 anos", "Anos de vida que lle quedan, de media, a quen cumpre 65 se se mantivesen as taxas de mortalidade do ano."],
    eu: ["Bizi-itxaropena 65 urterekin", "65 urte betetzen dituenari batez beste geratzen zaizkion bizi-urteak, urteko heriotza-tasak mantenduko balira."],
  },
  "mortalidad-infantil": {
    en: ["Infant mortality", "Children who die before their first birthday per 1,000 live births."],
    ca: ["Mortalitat infantil", "Infants que moren abans de fer un any per cada 1.000 nascuts vius."],
    gl: ["Mortalidade infantil", "Nenos que morren antes de cumprir un ano por cada 1.000 nados vivos."],
    eu: ["Haur-heriotza", "Urtebete bete aurretik hiltzen diren haurrak 1.000 jaiotza biziko."],
  },
  "tasa-mortalidad": {
    en: ["Deaths per 1,000 inhabitants", "Deaths in the year per 1,000 inhabitants (crude death rate). It depends mainly on the age of the population: a place with many older people has more deaths even if people live longer."],
    ca: ["Morts per 1.000 habitants", "Defuncions de l'any per cada 1.000 habitants (taxa bruta de mortalitat). Depèn sobretot de l'edat de la població: un lloc amb molta gent gran té més morts encara que s'hi visqui més."],
    gl: ["Mortes por 1.000 habitantes", "Defuncións do ano por cada 1.000 habitantes (taxa bruta de mortalidade). Depende sobre todo da idade da poboación: un lugar con moitos maiores ten máis mortes aínda que se viva máis."],
    eu: ["Heriotzak 1.000 biztanleko", "Urteko heriotzak 1.000 biztanleko (heriotza-tasa gordina). Batez ere biztanleriaren adinaren araberakoa da: adineko asko dituen toki batek heriotza gehiago ditu, nahiz eta gehiago bizi."],
  },
  "saldo-vegetativo": {
    en: ["Natural increase", "Births minus deaths in the year per 1,000 inhabitants. Negative: more people die than are born, and the population only grows if people arrive from elsewhere."],
    ca: ["Saldo vegetatiu", "Naixements menys defuncions de l'any per cada 1.000 habitants. Negatiu: moren més persones de les que neixen, i la població només creix si arriba gent de fora."],
    gl: ["Saldo vexetativo", "Nacementos menos defuncións do ano por cada 1.000 habitantes. Negativo: morren máis persoas das que nacen, e a poboación só crece se chega xente de fóra."],
    eu: ["Hazkunde begetatiboa", "Urteko jaiotzak ken heriotzak 1.000 biztanleko. Negatiboa: jaiotzen direnak baino pertsona gehiago hiltzen dira, eta biztanleria kanpotik jendea etortzen bada bakarrik hazten da."],
  },
  "tasa-dependencia": {
    en: ["Dependency ratio", "People under 16 and over 64 per 100 people aged 16 to 64. It measures how many people at ages when people do not usually work there are for each person of working age. It is not compared with the EU figure, which Eurostat calculates using under-15s."],
    ca: ["Taxa de dependència", "Menors de 16 i majors de 64 per cada 100 persones de 16 a 64 anys. Mesura quantes persones en edats en què no se sol treballar hi ha per cada persona en edat de treballar. No es compara amb la de la UE, que Eurostat calcula amb els menors de 15."],
    gl: ["Taxa de dependencia", "Menores de 16 e maiores de 64 por cada 100 persoas de 16 a 64 anos. Mide cantas persoas en idades nas que non se adoita traballar hai por cada persoa en idade de traballar. Non se compara coa da UE, que Eurostat calcula cos menores de 15."],
    eu: ["Mendekotasun-tasa", "16 urtetik beherakoak eta 64tik gorakoak, 16 eta 64 urte arteko 100 pertsonako. Lan egiteko adinean dagoen pertsona bakoitzeko normalean lan egiten ez den adinetan zenbat pertsona dauden neurtzen du. Ez da EBkoarekin alderatzen, Eurostatek 15 urtetik beherakoekin kalkulatzen baitu."],
  },
  "nacidos-madre-extranjera-pct": {
    en: ["Births to foreign mothers", "Share of children born in the year whose mother has foreign nationality."],
    ca: ["Nascuts de mare estrangera", "Part dels infants nascuts durant l'any la mare dels quals té nacionalitat estrangera."],
    gl: ["Nados de nai estranxeira", "Parte dos nenos nados no ano cuxa nai ten nacionalidade estranxeira."],
    eu: ["Ama atzerritarraren jaiotzak", "Urtean jaiotako haurren artean, ama atzerriko nazionalitatekoa dutenen zatia."],
  },
  "nacionalidades-concedidas": {
    en: ["People acquiring Spanish nationality", "Residents of Spain who acquire Spanish nationality in the year, by residence, option, naturalisation letter or other routes."],
    ca: ["Persones que obtenen la nacionalitat espanyola", "Residents a Espanya que adquireixen la nacionalitat espanyola durant l'any, per residència, opció, carta de naturalesa o altres vies."],
    gl: ["Persoas que obteñen a nacionalidade española", "Residentes en España que adquiren a nacionalidade española no ano, por residencia, opción, carta de natureza ou outras vías."],
    eu: ["Espainiar nazionalitatea lortzen duten pertsonak", "Urtean espainiar nazionalitatea eskuratzen duten Espainiako bizilagunak, egoitzagatik, aukeragatik, naturalizazio-gutunagatik edo beste bide batzuengatik."],
  },
  "emigrantes-espanoles": {
    en: ["Spaniards moving abroad", "People of Spanish nationality who stop living in Spain to move to another country during the year, of all ages (including children and Spaniards born abroad)."],
    ca: ["Espanyols que se'n van a viure a l'estranger", "Persones de nacionalitat espanyola que deixen de viure a Espanya per anar-se'n a un altre país durant l'any, de totes les edats (inclosos infants i espanyols nascuts fora)."],
    gl: ["Españois que se van vivir ao estranxeiro", "Persoas de nacionalidade española que deixan de vivir en España para irse a outro país durante o ano, de todas as idades (incluídos nenos e españois nados fóra)."],
    eu: ["Atzerrira bizitzera joaten diren espainiarrak", "Urtean Espainian bizitzeari utzi eta beste herrialde batera joaten diren espainiar nazionalitateko pertsonak, adin guztietakoak (haurrak eta atzerrian jaiotako espainiarrak barne)."],
  },
  "inmigraciones-exterior": {
    en: ["Arrivals in Spain from abroad", "People who come to live in Spain from another country during the year, of any nationality (including returning Spaniards). It does not subtract those who leave: that is net external migration."],
    ca: ["Arribades a Espanya des de l'estranger", "Persones que vénen a viure a Espanya des d'un altre país durant l'any, de qualsevol nacionalitat (també els espanyols que tornen). No resta els que se'n van: això és el saldo migratori exterior."],
    gl: ["Chegadas a España desde o estranxeiro", "Persoas que veñen vivir a España desde outro país durante o ano, de calquera nacionalidade (tamén os españois que volven). Non resta os que se van: iso é o saldo migratorio exterior."],
    eu: ["Atzerritik Espainiara etorritakoak", "Urtean beste herrialde batetik Espainiara bizitzera etortzen diren pertsonak, edozein nazionalitatetakoak (itzultzen diren espainiarrak ere bai). Ez ditu joaten direnak kentzen: hori kanpo-migrazio saldoa da."],
  },
  "nacidos-extranjero": {
    en: ["People born abroad", "People who live in Spain and were born in another country, whether or not they have Spanish nationality."],
    ca: ["Persones nascudes a l'estranger", "Persones que viuen a Espanya i van néixer en un altre país, tinguin o no la nacionalitat espanyola."],
    gl: ["Persoas nadas no estranxeiro", "Persoas que viven en España e naceron noutro país, teñan ou non a nacionalidade española."],
    eu: ["Atzerrian jaiotako pertsonak", "Espainian bizi diren eta beste herrialde batean jaio ziren pertsonak, espainiar nazionalitatea izan ala ez."],
  },
  "defunciones": {
    en: ["Deaths", "People who die each month in Spain. The latest months are an estimate that the INE revises."],
    ca: ["Defuncions", "Persones mortes cada mes a Espanya. Els darrers mesos són una estimació que l'INE revisa."],
    gl: ["Defuncións", "Persoas falecidas cada mes en España. Os últimos meses son unha estimación que o INE revisa."],
    eu: ["Heriotzak", "Espainian hilero hiltzen diren pertsonak. Azken hilabeteak INEk berrikusten duen estimazio bat dira."],
  },
  "poblacion-65-mas": {
    en: ["People aged 65 or over", "How many people aged 65 or over live in Spain at the start of each quarter: the sum of the age groups from 65 upwards. The share of the population is «Population aged 65 or over»."],
    ca: ["Persones de 65 anys o més", "Quantes persones de 65 anys o més viuen a Espanya a l'inici de cada trimestre: la suma dels grups d'edat de 65 en endavant. El percentatge sobre la població és «Població de 65 anys o més»."],
    gl: ["Persoas de 65 anos ou máis", "Cantas persoas de 65 anos ou máis viven en España ao comezo de cada trimestre: a suma dos grupos de idade de 65 en diante. A porcentaxe sobre a poboación é «Poboación de 65 anos ou máis»."],
    eu: ["65 urte edo gehiagoko pertsonak", "Hiruhileko bakoitzaren hasieran Espainian 65 urte edo gehiagoko zenbat pertsona bizi diren: 65etik gorako adin-taldeen batura. Biztanleriaren gaineko ehunekoa «65 urte edo gehiagoko biztanleria» da."],
  },
  "poblacion-nacionalidad-espanola": {
    en: ["People with Spanish nationality", `People who live in Spain and have Spanish nationality, whether born here or abroad. It does not count Spaniards living abroad. ${ENERO.en}`],
    ca: ["Persones amb nacionalitat espanyola", `Persones que viuen a Espanya i tenen la nacionalitat espanyola, hagin nascut aquí o fora. No compta els espanyols que viuen a l'estranger. ${ENERO.ca}`],
    gl: ["Persoas con nacionalidade española", `Persoas que viven en España e teñen a nacionalidade española, nacesen aquí ou fóra. Non conta os españois que viven no estranxeiro. ${ENERO.gl}`],
    eu: ["Espainiar nazionalitatea duten pertsonak", `Espainian bizi diren eta espainiar nazionalitatea duten pertsonak, hemen edo kanpoan jaioak. Ez ditu atzerrian bizi diren espainiarrak zenbatzen. ${ENERO.eu}`],
  },
  "poblacion-nacionalidad-extranjera": {
    en: ["People with foreign nationality", `People who live in Spain without Spanish nationality. Someone born abroad who has been naturalised counts as Spanish. ${ENERO.en}`],
    ca: ["Persones amb nacionalitat estrangera", `Persones que viuen a Espanya sense la nacionalitat espanyola. Qui va néixer fora i s'ha nacionalitzat compta com a espanyol. ${ENERO.ca}`],
    gl: ["Persoas con nacionalidade estranxeira", `Persoas que viven en España sen a nacionalidade española. Quen naceu fóra e se nacionalizou conta como español. ${ENERO.gl}`],
    eu: ["Atzerriko nazionalitatea duten pertsonak", `Espainian espainiar nazionalitaterik gabe bizi diren pertsonak. Kanpoan jaio eta nazionalizatu dena espainiartzat zenbatzen da. ${ENERO.eu}`],
  },
  "poblacion-extranjera-pct": {
    en: ["Population with foreign nationality", `Out of every 100 people living in Spain, how many do not have Spanish nationality. It is not the same as being born abroad: someone born in another country who has been naturalised counts as Spanish, and someone born in Spain to foreign parents who has not been naturalised counts as foreign. ${ENERO.en}`],
    ca: ["Població amb nacionalitat estrangera", `De cada 100 persones que viuen a Espanya, quantes no tenen la nacionalitat espanyola. No és el mateix que haver nascut fora: qui va néixer en un altre país i s'ha nacionalitzat compta com a espanyol, i qui va néixer a Espanya de pares estrangers sense nacionalitzar-se compta com a estranger. ${ENERO.ca}`],
    gl: ["Poboación con nacionalidade estranxeira", `De cada 100 persoas que viven en España, cantas non teñen a nacionalidade española. Non é o mesmo que nacer fóra: quen naceu noutro país e se nacionalizou conta como español, e quen naceu en España de pais estranxeiros sen nacionalizarse conta como estranxeiro. ${ENERO.gl}`],
    eu: ["Atzerriko nazionalitatea duen biztanleria", `Espainian bizi diren 100 pertsonatik zenbatek ez duten espainiar nazionalitatea. Ez da kanpoan jaiotzearen berdina: beste herrialde batean jaio eta nazionalizatu dena espainiartzat zenbatzen da, eta Espainian guraso atzerritarrengandik jaio eta nazionalizatu ez dena atzerritartzat. ${ENERO.eu}`],
  },
  "muertes-cancer": {
    en: ["Deaths from cancer", `People who die in the year from a tumour (chapter II of the international classification of diseases), per 100,000 inhabitants. ${BRUTA.en}`],
    ca: ["Morts per càncer", `Persones que moren durant l'any per un tumor (capítol II de la classificació internacional de malalties), per cada 100.000 habitants. ${BRUTA.ca}`],
    gl: ["Mortes por cancro", `Persoas que morren no ano por un tumor (capítulo II da clasificación internacional de enfermidades), por cada 100.000 habitantes. ${BRUTA.gl}`],
    eu: ["Minbiziagatiko heriotzak", `Urtean tumore batengatik (gaixotasunen nazioarteko sailkapenaren II. kapitulua) hiltzen diren pertsonak, 100.000 biztanleko. ${BRUTA.eu}`],
  },
  "muertes-circulatorio": {
    en: ["Deaths from heart and circulatory diseases", `People who die in the year from a disease of the circulatory system (heart attack, stroke, heart failure…; chapter IX), per 100,000 inhabitants. ${BRUTA.en}`],
    ca: ["Morts per malalties del cor i la circulació", `Persones que moren durant l'any per una malaltia del sistema circulatori (infart, ictus, insuficiència cardíaca…; capítol IX), per cada 100.000 habitants. ${BRUTA.ca}`],
    gl: ["Mortes por enfermidades do corazón e da circulación", `Persoas que morren no ano por unha enfermidade do sistema circulatorio (infarto, ictus, insuficiencia cardíaca…; capítulo IX), por cada 100.000 habitantes. ${BRUTA.gl}`],
    eu: ["Bihotzeko eta zirkulazioko gaixotasunengatiko heriotzak", `Urtean zirkulazio-sistemako gaixotasun batengatik (infartua, iktusa, bihotz-gutxiegitasuna…; IX. kapitulua) hiltzen diren pertsonak, 100.000 biztanleko. ${BRUTA.eu}`],
  },
  "muertes-respiratorio": {
    en: ["Deaths from respiratory diseases", `People who die in the year from a disease of the respiratory system (pneumonia, COPD, flu…; chapter X), per 100,000 inhabitants. ${BRUTA.en}`],
    ca: ["Morts per malalties respiratòries", `Persones que moren durant l'any per una malaltia de l'aparell respiratori (pneumònia, MPOC, grip…; capítol X), per cada 100.000 habitants. ${BRUTA.ca}`],
    gl: ["Mortes por enfermidades respiratorias", `Persoas que morren no ano por unha enfermidade do aparello respiratorio (pneumonía, EPOC, gripe…; capítulo X), por cada 100.000 habitantes. ${BRUTA.gl}`],
    eu: ["Arnas gaixotasunengatiko heriotzak", `Urtean arnas aparatuko gaixotasun batengatik (pneumonia, BGBK, gripea…; X. kapitulua) hiltzen diren pertsonak, 100.000 biztanleko. ${BRUTA.eu}`],
  },
  "muertes-suicidio": {
    en: ["Deaths by suicide", "People who die in the year by suicide or self-inflicted injury, per 100,000 inhabitants, according to the medical death certificate and the cause coded by the INE. By place of residence; each region is the sum of its provinces. In a small province there are few deaths a year, so the rate goes up and down a lot from one year to the next. Since 1999, when the INE moved to ICD-10."],
    ca: ["Morts per suïcidi", "Persones que moren durant l'any per suïcidi o lesions autoinfligides, per cada 100.000 habitants, segons el certificat mèdic de defunció i la causa que codifica l'INE. Per lloc de residència; cada comunitat és la suma de les seves províncies. En una província petita són poques morts l'any, de manera que la taxa puja i baixa molt d'un any a l'altre. Des del 1999, quan l'INE va passar a la CIM-10."],
    gl: ["Mortes por suicidio", "Persoas que morren no ano por suicidio ou lesións autoinflixidas, por cada 100.000 habitantes, segundo o certificado médico de defunción e a causa que codifica o INE. Por lugar de residencia; cada comunidade é a suma das súas provincias. Nunha provincia pequena son poucas mortes ao ano, así que a taxa sobe e baixa moito dun ano a outro. Desde 1999, cando o INE pasou á CIE-10."],
    eu: ["Suizidioagatiko heriotzak", "Urtean suizidioz edo norberak eragindako lesioengatik hiltzen diren pertsonak, 100.000 biztanleko, heriotza-ziurtagiri medikoaren eta INEk kodetzen duen kausaren arabera. Bizilekuaren arabera; erkidego bakoitza bere probintzien batura da. Probintzia txiki batean urtean heriotza gutxi dira, beraz tasa asko igotzen eta jaisten da urte batetik bestera. 1999tik, INE GNS-10era igaro zenetik."],
  },
  "ive-tasa": {
    en: ["Voluntary terminations of pregnancy", "Voluntary terminations of pregnancy notified in the year per 1,000 women aged 15 to 44, according to the mandatory register of the centres that perform them. By the woman's region of residence; Ceuta and Melilla are combined at the source and are not given. The Ministry's page gives the last ten years, since 2016."],
    ca: ["Interrupcions voluntàries de l'embaràs", "Interrupcions voluntàries de l'embaràs notificades durant l'any per cada 1.000 dones de 15 a 44 anys, segons el registre obligatori dels centres que les practiquen. Per comunitat de residència de la dona; Ceuta i Melilla van juntes a la font i no es donen. La pàgina del Ministeri dona els deu darrers anys, des del 2016."],
    gl: ["Interrupcións voluntarias do embarazo", "Interrupcións voluntarias do embarazo notificadas no ano por cada 1.000 mulleres de 15 a 44 anos, segundo o rexistro obrigatorio dos centros que as practican. Por comunidade de residencia da muller; Ceuta e Melilla van xuntas na fonte e non se dan. A páxina do Ministerio dá os dez últimos anos, desde 2016."],
    eu: ["Haurdunaldiaren borondatezko etendurak", "Urtean jakinarazitako haurdunaldiaren borondatezko etendurak 15 eta 44 urte arteko 1.000 emakumeko, egiten dituzten zentroen derrigorrezko erregistroaren arabera. Emakumearen bizileku-erkidegoaren arabera; Ceuta eta Melilla batera daude iturrian eta ez dira ematen. Ministerioaren orriak azken hamar urteak ematen ditu, 2016tik."],
  },
  "exceso-mortalidad": {
    en: ["Excess mortality", "How many more (or fewer) deaths there were in the month than the MoMo system's model expected based on previous years, as a percentage. The last few days are corrected for reporting delays and the latest month is provisional."],
    ca: ["Excés de mortalitat", "Quantes defuncions més (o menys) hi va haver durant el mes que les que esperava el model del sistema MoMo segons el que va passar en anys anteriors, en percentatge. Els darrers dies es corregeixen pel retard en la notificació i el darrer mes és provisional."],
    gl: ["Exceso de mortalidade", "Cantas defuncións máis (ou menos) houbo no mes ca as que agardaba o modelo do sistema MoMo segundo o ocorrido en anos anteriores, en porcentaxe. Os últimos días corríxense polo atraso na notificación e o último mes é provisional."],
    eu: ["Gehiegizko hilkortasuna", "Hilean MoMo sistemaren ereduak aurreko urteetan gertatutakoaren arabera espero zituenak baino zenbat heriotza gehiago (edo gutxiago) izan ziren, ehunekotan. Azken egunak jakinarazpenaren atzerapenagatik zuzentzen dira eta azken hilabetea behin-behinekoa da."],
  },
  "muertes-calor": {
    en: ["Deaths attributable to heat", `Deaths that the MoMo system attributes to temperatures above normal in each province, added up over the year. ${MOMO.en}`],
    ca: ["Morts atribuïbles a la calor", `Defuncions que el sistema MoMo atribueix a les temperatures per sobre del que és habitual a cada província, sumades durant l'any. ${MOMO.ca}`],
    gl: ["Mortes atribuíbles á calor", `Defuncións que o sistema MoMo atribúe ás temperaturas por riba do habitual en cada provincia, sumadas no ano. ${MOMO.gl}`],
    eu: ["Beroari egotz dakizkiokeen heriotzak", `MoMo sistemak probintzia bakoitzean ohikoaz gaindiko tenperaturei egozten dizkien heriotzak, urtean batuta. ${MOMO.eu}`],
  },
  "muertes-frio": {
    en: ["Deaths attributable to cold", `Deaths that the MoMo system attributes to temperatures below normal in each province, added up over the year. ${MOMO.en}`],
    ca: ["Morts atribuïbles al fred", `Defuncions que el sistema MoMo atribueix a les temperatures per sota del que és habitual a cada província, sumades durant l'any. ${MOMO.ca}`],
    gl: ["Mortes atribuíbles ao frío", `Defuncións que o sistema MoMo atribúe ás temperaturas por baixo do habitual en cada provincia, sumadas no ano. ${MOMO.gl}`],
    eu: ["Hotzari egotz dakizkiokeen heriotzak", `MoMo sistemak probintzia bakoitzean ohikoaz azpiko tenperaturei egozten dizkien heriotzak, urtean batuta. ${MOMO.eu}`],
  },
  "nacimientos": {
    en: ["Births", "Children born each month in Spain. The latest months are an estimate that the INE revises."],
    ca: ["Naixements", "Infants nascuts cada mes a Espanya. Els darrers mesos són una estimació que l'INE revisa."],
    gl: ["Nacementos", "Nenos nados cada mes en España. Os últimos meses son unha estimación que o INE revisa."],
    eu: ["Jaiotzak", "Espainian hilero jaiotako haurrak. Azken hilabeteak INEk berrikusten duen estimazio bat dira."],
  },
  "edad-media": {
    en: ["Average age of the population", "Average age of people living in Spain on 1 January each year."],
    ca: ["Edat mitjana de la població", "Mitjana d'edat de les persones que viuen a Espanya a 1 de gener de cada any."],
    gl: ["Idade media da poboación", "Media de idade das persoas que viven en España a 1 de xaneiro de cada ano."],
    eu: ["Biztanleriaren batez besteko adina", "Espainian bizi diren pertsonen batez besteko adina, urte bakoitzeko urtarrilaren 1ean."],
  },
  "indice-envejecimiento": {
    en: ["Ageing index", "People over 64 per 100 under 16, on 1 January each year. Above 100 there are more older people than children. It measures the age structure, not the average age."],
    ca: ["Índex d'envelliment", "Persones de més de 64 anys per cada 100 menors de 16, a 1 de gener de cada any. Per sobre de 100 hi ha més gent gran que infants. Mesura l'estructura d'edats, no l'edat mitjana."],
    gl: ["Índice de envellecemento", "Persoas de máis de 64 anos por cada 100 menores de 16, a 1 de xaneiro de cada ano. Por riba de 100 hai máis maiores ca nenos. Mide a estrutura de idades, non a idade media."],
    eu: ["Zahartze-indizea", "64 urtetik gorako pertsonak 16 urtetik beherako 100eko, urte bakoitzeko urtarrilaren 1ean. 100etik gora haurrak baino adineko gehiago daude. Adin-egitura neurtzen du, ez batez besteko adina."],
  },
  "mayores-65-pct": {
    en: ["Population aged 65 or over", "Out of every 100 people living in Spain, how many are 65 or over, on 1 January each year."],
    ca: ["Població de 65 anys o més", "De cada 100 persones que viuen a Espanya, quantes tenen 65 anys o més, a 1 de gener de cada any."],
    gl: ["Poboación de 65 anos ou máis", "De cada 100 persoas que viven en España, cantas teñen 65 anos ou máis, a 1 de xaneiro de cada ano."],
    eu: ["65 urte edo gehiagoko biztanleria", "Espainian bizi diren 100 pertsonatik zenbatek dituzten 65 urte edo gehiago, urte bakoitzeko urtarrilaren 1ean."],
  },
  "menores-16-pct": {
    en: ["Population under 16", "Out of every 100 people living in Spain, how many are under 16, on 1 January each year."],
    ca: ["Població menor de 16 anys", "De cada 100 persones que viuen a Espanya, quantes tenen menys de 16 anys, a 1 de gener de cada any."],
    gl: ["Poboación menor de 16 anos", "De cada 100 persoas que viven en España, cantas teñen menos de 16 anos, a 1 de xaneiro de cada ano."],
    eu: ["16 urtetik beherako biztanleria", "Espainian bizi diren 100 pertsonatik zenbatek dituzten 16 urte baino gutxiago, urte bakoitzeko urtarrilaren 1ean."],
  },
} satisfies Record<string, Fila>;
