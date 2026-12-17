// Indicadores de «economia» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

// Lo que repiten las cuatro series de comercio exterior de la AEAT.
const AEAT = {
  en: 'It is trade declared at customs, without estimates for transactions below the reporting threshold or undeclared ones. The national series uses the historical method up to December 2023 and the new one from January 2024. The Tax Agency (AEAT) revises previous months. Regional series come from separate files and may differ from the national one. The province is the origin of what is sold (where it is made or processed) and the destination of what is bought, not the customs office.',
  ca: 'És el comerç declarat a les duanes, sense les estimacions de les operacions per sota del llindar de declaració ni de les no declarades. La sèrie nacional fa servir la metodologia històrica fins al desembre de 2023 i la nova des del gener de 2024. L\'AEAT revisa els mesos anteriors. Les sèries territorials provenen de fitxers separats i poden diferir de la nacional. La província és la d\'origen del que es ven (on es produeix o es transforma) i la de destinació del que es compra, no la de la duana.',
  gl: 'É o comercio declarado nas aduanas, sen as estimacións das operacións por baixo do limiar de declaración nin das non declaradas. A serie nacional usa a metodoloxía histórica ata decembro de 2023 e a nova desde xaneiro de 2024. A AEAT revisa os meses anteriores. As series territoriais proceden de ficheiros separados e poden diferir da nacional. A provincia é a de orixe do que se vende (onde se produce ou se transforma) e a de destino do que se compra, non a da aduana.',
  eu: 'Aduanetan aitortutako merkataritza da, aitortzeko atalasetik beherako eragiketen eta aitortu gabekoen estimaziorik gabe. Serie nazionalak metodologia historikoa erabiltzen du 2023ko abendura arte eta berria 2024ko urtarriletik aurrera. AEATek aurreko hilabeteak berrikusten ditu. Lurralde-serieak fitxategi bereizietatik datoz eta nazionaletik desberdinak izan daitezke. Probintzia saltzen denaren jatorrikoa da (non ekoizten edo eraldatzen den) eta erosten denaren helmugakoa, ez aduanarena.',
};

export default {
  'oepm-patentes': {
    en: ["National patent applications", "Monthly applications at the OEPM, including international applications entering the Spanish national phase. European filings are counted separately."],
    ca: ["Sol·licituds de patents nacionals", "Sol·licituds mensuals a l’OEPM, incloses les internacionals que entren en fase nacional a Espanya. Les europees es compten a part."],
    gl: ["Solicitudes de patentes nacionais", "Solicitudes mensuais na OEPM, incluídas as internacionais que entran en fase nacional en España. As europeas cóntanse á parte."],
    eu: ["Patente nazionalen eskaerak", "OEPMko hileko eskaerak, Espainiako fase nazionalean sartu diren nazioartekoak barne. Europakoak bereiz zenbatzen dira."],
  },
  'oepm-modelos-utilidad': {
    en: ["Utility model applications", "Monthly applications to protect technical improvements to products, including international filings entering the national phase."],
    ca: ["Sol·licituds de models d’utilitat", "Peticions mensuals per protegir millores tècniques de productes, incloses les internacionals que entren en fase nacional."],
    gl: ["Solicitudes de modelos de utilidade", "Peticións mensuais para protexer melloras técnicas de produtos, incluídas as internacionais que entran na fase nacional."],
    eu: ["Erabilgarritasun ereduen eskaerak", "Produktuen hobekuntza teknikoak babesteko hileko eskaerak, fase nazionalean sartu diren nazioartekoak barne."],
  },
  'oepm-marcas': {
    en: ["National trade mark applications", "Applications filed with the OEPM during the month. Renewals and grants are counted separately."],
    ca: ["Sol·licituds de marques nacionals", "Peticions presentades a l’OEPM durant el mes. Les renovacions i concessions es compten a part."],
    gl: ["Solicitudes de marcas nacionais", "Peticións presentadas na OEPM durante o mes. As renovacións e concesións cóntanse á parte."],
    eu: ["Marka nazionalen eskaerak", "Hilabetean OEPMn aurkeztutako eskaerak. Berritzeak eta emakidak bereiz zenbatzen dira."],
  },
  'oepm-nombres-comerciales': {
    en: ["Trade name applications", "Monthly applications to protect the name identifying a business in the market."],
    ca: ["Sol·licituds de noms comercials", "Peticions del mes per protegir el nom que identifica una empresa al mercat."],
    gl: ["Solicitudes de nomes comerciais", "Peticións do mes para protexer o nome que identifica unha empresa no mercado."],
    eu: ["Merkataritza izenen eskaerak", "Enpresa bat merkatuan identifikatzen duen izena babesteko hileko eskaerak."],
  },
  "exportaciones-bienes": {
    en: ["Goods exports", `Value of goods sold abroad in the month, to other EU countries and outside the EU. It does not include services (tourism, for example). ${AEAT.en}`],
    ca: ["Exportacions de béns", `Valor de les mercaderies que es venen a l'estranger durant el mes, a altres països de la UE i fora. No inclou els serveis (el turisme, per exemple). ${AEAT.ca}`],
    gl: ["Exportacións de bens", `Valor das mercadorías que se venden ao estranxeiro no mes, a outros países da UE e fóra dela. Non inclúe os servizos (o turismo, por exemplo). ${AEAT.gl}`],
    eu: ["Ondasunen esportazioak", `Hilean atzerrira saltzen diren salgaien balioa, EBko beste herrialdeetara eta EBtik kanpora. Ez ditu zerbitzuak barne hartzen (turismoa, adibidez). ${AEAT.eu}`],
  },
  "importaciones-bienes": {
    en: ["Goods imports", `Value of goods bought from abroad in the month, from other EU countries and outside the EU. It does not include services. ${AEAT.en}`],
    ca: ["Importacions de béns", `Valor de les mercaderies que es compren a l'estranger durant el mes, d'altres països de la UE i de fora. No inclou els serveis. ${AEAT.ca}`],
    gl: ["Importacións de bens", `Valor das mercadorías que se compran ao estranxeiro no mes, doutros países da UE e de fóra dela. Non inclúe os servizos. ${AEAT.gl}`],
    eu: ["Ondasunen inportazioak", `Hilean atzerrian erosten diren salgaien balioa, EBko beste herrialdeetatik eta EBtik kanpotik. Ez ditu zerbitzuak barne hartzen. ${AEAT.eu}`],
  },
  "saldo-comercial-bienes": {
    en: ["Goods trade balance", `Goods exports minus imports in the month. If it is negative, more is bought abroad than is sold (in Spain mainly because of oil and gas). ${AEAT.en}`],
    ca: ["Saldo comercial de béns", `Exportacions menys importacions de mercaderies durant el mes. Si és negatiu, es compra fora més del que es ven (a Espanya passa sobretot pel petroli i el gas). ${AEAT.ca}`],
    gl: ["Saldo comercial de bens", `Exportacións menos importacións de mercadorías no mes. Se é negativo, cómprase fóra máis do que se vende (en España pasa sobre todo polo petróleo e o gas). ${AEAT.gl}`],
    eu: ["Ondasunen merkataritza-saldoa", `Salgaien esportazioak ken inportazioak hilean. Negatiboa bada, kanpoan saltzen dena baino gehiago erosten da (Espainian batez ere petrolioagatik eta gasagatik). ${AEAT.eu}`],
  },
  "cobertura-comercial": {
    en: ["Foreign trade coverage ratio", `Goods exports divided by imports, as a percentage: above 100, more is sold abroad than is bought. ${AEAT.en}`],
    ca: ["Taxa de cobertura del comerç exterior", `Exportacions de mercaderies entre importacions, en percentatge: per sobre de 100, es ven fora més del que es compra. ${AEAT.ca}`],
    gl: ["Taxa de cobertura do comercio exterior", `Exportacións de mercadorías entre importacións, en porcentaxe: por riba de 100, véndese fóra máis do que se compra. ${AEAT.gl}`],
    eu: ["Kanpo-merkataritzaren estaldura-tasa", `Salgaien esportazioak inportazioen artean, ehunekotan: 100etik gora, kanpoan erosten dena baino gehiago saltzen da. ${AEAT.eu}`],
  },
  "saldo-exterior": {
    en: ["External balance (current account)", "Difference between what the country earns from and pays to the rest of the world for trade, tourism, income and transfers."],
    ca: ["Saldo amb l'exterior (compte corrent)", "Diferència entre el que el país cobra i paga a la resta del món per comerç, turisme, rendes i transferències."],
    gl: ["Saldo co exterior (conta corrente)", "Diferenza entre o que o país cobra e paga ao resto do mundo por comercio, turismo, rendas e transferencias."],
    eu: ["Kanpoarekiko saldoa (kontu korrontea)", "Herrialdeak gainerako munduari merkataritza, turismo, errenta eta transferentziengatik kobratzen eta ordaintzen dionaren arteko aldea."],
  },
  "posicion-inversion-internacional-pib": {
    en: ["Net international investment position", "What Spain (businesses, banks, government and families) has invested or lent abroad minus what the rest of the world has in Spain, as a percentage of GDP. If it is negative, the country owes more abroad than it is owed. The Banco de España gives the percentage without decimals."],
    ca: ["Posició d'inversió internacional neta", "El que Espanya (empreses, bancs, administracions i famílies) té invertit o prestat a l'estranger menys el que la resta del món té a Espanya, en percentatge del PIB. Si és negativa, el país deu a l'exterior més del que l'exterior li deu. El Banc d'Espanya dona el percentatge sense decimals."],
    gl: ["Posición de investimento internacional neta", "O que España (empresas, bancos, administracións e familias) ten investido ou prestado no estranxeiro menos o que o resto do mundo ten en España, en porcentaxe do PIB. Se é negativa, o país débelle ao exterior máis do que o exterior lle debe. O Banco de España dá a porcentaxe sen decimais."],
    eu: ["Nazioarteko inbertsio-posizio garbia", "Espainiak (enpresek, bankuek, administrazioek eta familiek) atzerrian inbertituta edo maileguan duena ken gainerako munduak Espainian duena, BPGaren ehunekotan. Negatiboa bada, herrialdeak kanpoari zor dio kanpoak hari zor diona baino gehiago. Espainiako Bankuak ehunekoa hamartarrik gabe ematen du."],
  },
  "deuda-externa-pib": {
    en: ["Gross external debt", "Everything that Spain's government, banks, businesses and families owe to the rest of the world (loans, bonds, deposits and other debts, excluding shares), as a percentage of GDP. The Banco de España gives the percentage without decimals."],
    ca: ["Deute extern brut", "Tot el que deuen a la resta del món les administracions, els bancs, les empreses i les famílies d'Espanya (préstecs, bons, dipòsits i altres deutes, sense comptar les accions), en percentatge del PIB. El Banc d'Espanya dona el percentatge sense decimals."],
    gl: ["Débeda externa bruta", "Todo o que lle deben ao resto do mundo as administracións, os bancos, as empresas e as familias de España (préstamos, bonos, depósitos e outras débedas, sen contar as accións), en porcentaxe do PIB. O Banco de España dá a porcentaxe sen decimais."],
    eu: ["Kanpo-zor gordina", "Espainiako administrazioek, bankuek, enpresek eta familiek gainerako munduari zor dioten guztia (maileguak, bonuak, gordailuak eta beste zor batzuk, akzioak kontatu gabe), BPGaren ehunekotan. Espainiako Bankuak ehunekoa hamartarrik gabe ematen du."],
  },
  "inversion-extranjera-directa": {
    en: ["Foreign direct investment in Spain (last 12 months)", "Money put into Spanish companies over the last twelve months by foreign investors who control or hold at least 10% of them (company purchases, capital increases, reinvested earnings and loans between companies in the same group), minus what they have withdrawn. It is the Banco de España's balance of payments; the Ministry of Economy's investment register (DataInvex) measures something else: only declared transactions, without loans or reinvested earnings."],
    ca: ["Inversió estrangera directa a Espanya (darrers 12 mesos)", "Diners que han posat en empreses d'Espanya en els darrers dotze mesos inversors de l'estranger que en controlen o en tenen almenys el 10 % (compres d'empreses, ampliacions de capital, beneficis reinvertits i préstecs entre empreses del mateix grup), menys el que n'han retirat. És la balança de pagaments del Banc d'Espanya; el registre d'inversions del Ministeri d'Economia (DataInvex) mesura una altra cosa: només les operacions declarades, sense préstecs ni beneficis reinvertits."],
    gl: ["Investimento estranxeiro directo en España (últimos 12 meses)", "Diñeiro que meteron en empresas de España nos últimos doce meses investidores do estranxeiro que as controlan ou teñen polo menos o 10 % delas (compras de empresas, ampliacións de capital, beneficios reinvestidos e préstamos entre empresas do mesmo grupo), menos o que retiraron. É a balanza de pagamentos do Banco de España; o rexistro de investimentos do Ministerio de Economía (DataInvex) mide outra cousa: só as operacións declaradas, sen préstamos nin beneficios reinvestidos."],
    eu: ["Atzerriko inbertsio zuzena Espainian (azken 12 hilabeteak)", "Azken hamabi hilabeteetan Espainiako enpresetan sartu duten dirua, enpresa horiek kontrolatzen dituzten edo gutxienez % 10 duten atzerriko inbertitzaileek (enpresa-erosketak, kapital-handitzeak, berrinbertitutako irabaziak eta talde bereko enpresen arteko maileguak), ateratakoa kenduta. Espainiako Bankuaren ordainketa-balantza da; Ekonomia Ministerioaren inbertsio-erregistroak (DataInvex) beste gauza bat neurtzen du: aitortutako eragiketak bakarrik, maileguak eta berrinbertitutako irabaziak gabe."],
  },
  "investigadores": {
    en: ["Researchers", "People working in research in businesses, universities, government and non-profit organisations, counted in full-time equivalents (two people working half-time count as one). Eurostat takes the INE's R&D Activities Statistics in the same year it is published."],
    ca: ["Investigadors", "Persones que es dediquen a la recerca en empreses, universitats, administracions i entitats sense ànim de lucre, comptades en equivalència a jornada completa (dues persones a mitja jornada compten com una). Eurostat recull l'Estadística sobre Activitats d'R+D de l'INE el mateix any que surt."],
    gl: ["Investigadores", "Persoas que se dedican á investigación en empresas, universidades, administracións e entidades sen ánimo de lucro, contadas en equivalencia a xornada completa (dúas persoas a media xornada contan como unha). Eurostat recolle a Estatística sobre Actividades de I+D do INE o mesmo ano que sae."],
    eu: ["Ikertzaileak", "Enpresetan, unibertsitateetan, administrazioetan eta irabazi-asmorik gabeko erakundeetan ikerketan aritzen diren pertsonak, lanaldi osoko baliokidetan zenbatuta (lanaldi erdiko bi pertsona bat bezala zenbatzen dira). Eurostatek INEren I+G Jarduerei buruzko Estatistika argitaratzen den urte berean jasotzen du."],
  },
  "empresas-innovadoras-pct": {
    en: ["Innovative companies", "Share of companies with 10 or more employees that launched a new or improved product or changed their business processes in the three years ending in the reference year (2024: 2022 to 2024). Since 2022 the survey has been carried out every two years."],
    ca: ["Empreses innovadores", "Part de les empreses de 10 o més treballadors que van treure un producte nou o millorat o van canviar els seus processos de negoci en els tres anys que acaben en el de la dada (2024: del 2022 al 2024). Des del 2022 l'enquesta es fa cada dos anys."],
    gl: ["Empresas innovadoras", "Parte das empresas de 10 ou máis empregados que sacaron un produto novo ou mellorado ou cambiaron os seus procesos de negocio nos tres anos que rematan no do dato (2024: de 2022 a 2024). Desde 2022 a enquisa faise cada dous anos."],
    eu: ["Enpresa berritzaileak", "10 langile edo gehiagoko enpresetatik, datuaren urtean amaitzen diren hiru urteetan (2024: 2022tik 2024ra) produktu berri edo hobetu bat atera zuten edo negozio-prozesuak aldatu zituztenen zatia. 2022tik inkesta bi urtean behin egiten da."],
  },
  "empresas-ia-pct": {
    en: ["Companies using artificial intelligence", "Share of companies with 10 or more employees that use some artificial intelligence technology (text analysis, speech recognition, text or image generation, machine learning…) in the first quarter of the year. The question was not asked in 2022."],
    ca: ["Empreses que fan servir intel·ligència artificial", "Part de les empreses de 10 o més treballadors que fan servir alguna tecnologia d'intel·ligència artificial (anàlisi de text, reconeixement de veu, generació de text o imatges, aprenentatge automàtic…) en el primer trimestre de l'any. La pregunta no es va fer el 2022."],
    gl: ["Empresas que usan intelixencia artificial", "Parte das empresas de 10 ou máis empregados que usan algunha tecnoloxía de intelixencia artificial (análise de texto, recoñecemento de voz, xeración de texto ou imaxes, aprendizaxe automática…) no primeiro trimestre do ano. A pregunta non se fixo en 2022."],
    eu: ["Adimen artifiziala erabiltzen duten enpresak", "Urteko lehen hiruhilekoan adimen artifizialeko teknologiaren bat (testu-analisia, ahots-ezagutza, testu edo irudien sorkuntza, ikasketa automatikoa…) erabiltzen duten 10 langile edo gehiagoko enpresen zatia. 2022an ez zen galdera egin."],
  },
  "empresas-venden-internet-pct": {
    en: ["Companies selling online", "Share of companies with 10 or more employees that sold something through e-commerce during the year (on their website or app, on marketplaces or through electronic data interchange)."],
    ca: ["Empreses que venen per internet", "Part de les empreses de 10 o més treballadors que van vendre alguna cosa per comerç electrònic durant l'any (al seu web o en una aplicació, en plataformes de venda o per intercanvi electrònic de dades)."],
    gl: ["Empresas que venden por internet", "Parte das empresas de 10 ou máis empregados que venderon algo por comercio electrónico no ano (na súa web ou nunha aplicación, en plataformas de venda ou por intercambio electrónico de datos)."],
    eu: ["Internet bidez saltzen duten enpresak", "Urtean merkataritza elektronikoaren bidez zerbait saldu zuten 10 langile edo gehiagoko enpresen zatia (beren webgunean edo aplikazio batean, salmenta-plataformetan edo datu-truke elektronikoaren bidez)."],
  },
  "patentes-europeas": {
    en: ["Patent applications to the European Patent Office", "Patent applications filed with the European Patent Office by companies, institutions and individuals from Spain (by applicant's country), per million inhabitants."],
    ca: ["Patents sol·licitades a l'Oficina Europea", "Sol·licituds de patent presentades davant l'Oficina Europea de Patents per empreses, centres i persones d'Espanya (pel país del sol·licitant), per milió d'habitants."],
    gl: ["Patentes solicitadas á Oficina Europea", "Solicitudes de patente presentadas ante a Oficina Europea de Patentes por empresas, centros e persoas de España (polo país do solicitante), por millón de habitantes."],
    eu: ["Europako Bulegoari eskatutako patenteak", "Espainiako enpresek, zentroek eta pertsonek Europako Patente Bulegoan aurkeztutako patente-eskaerak (eskatzailearen herrialdearen arabera), milioi bat biztanleko."],
  },
  "cifra-negocios-industria": {
    en: ["Industrial sales, annual change", "How much the turnover of industrial companies has changed in a year, at current prices (it also rises if only prices rise). Not adjusted for the number of working days in the month."],
    ca: ["Vendes de la indústria, variació anual", "Quant ha canviat en un any el que facturen les empreses industrials, a preus corrents (també puja si només pugen els preus). Sense corregir els dies laborables del mes."],
    gl: ["Vendas da industria, variación anual", "Canto cambiou nun ano o que facturan as empresas industriais, a prezos correntes (tamén sobe se só soben os prezos). Sen corrixir os días laborables do mes."],
    eu: ["Industriaren salmentak, urteko aldakuntza", "Industria-enpresen fakturazioa urtebetean zenbat aldatu den, uneko prezioetan (prezioak bakarrik igotzen badira ere igotzen da). Hileko lanegunak zuzendu gabe."],
  },
  "consumo-cemento": {
    en: ["Cement consumption", "Apparent cement consumption in Spain in the month: production plus imports minus exports, in thousands of tonnes. It closely tracks construction activity. Series code: D_1KB23000."],
    ca: ["Consum de ciment", "Consum aparent de ciment a Espanya durant el mes: el produït més l'importat menys l'exportat, en milers de tones. Segueix de prop la marxa de la construcció. Codi de la sèrie: D_1KB23000."],
    gl: ["Consumo de cemento", "Consumo aparente de cemento en España no mes: o producido máis o importado menos o exportado, en miles de toneladas. Segue de preto a marcha da construción. Código da serie: D_1KB23000."],
    eu: ["Zementu-kontsumoa", "Espainiako zementu-kontsumo itxurazkoa hilean: ekoitzitakoa gehi inportatutakoa ken esportatutakoa, milaka tonatan. Eraikuntzaren joerari hurbiletik jarraitzen dio. Seriearen kodea: D_1KB23000."],
  },
  "produccion-construccion": {
    en: ["Construction output, annual change", "How much the activity of construction companies (buildings and civil engineering) has changed in a year, in volume (without the effect of prices). Not adjusted for working days in the month, which is why it varies a lot from one month to the next. It is a new statistic: the INE has published it since 2025."],
    ca: ["Producció de la construcció, variació anual", "Quant ha canviat en un any l'activitat de les empreses de construcció, edificis i obra civil, en volum (sense l'efecte dels preus). Sense corregir els dies laborables del mes, per això varia molt d'un mes a l'altre. És una estadística nova: l'INE la publica des del 2025."],
    gl: ["Produción da construción, variación anual", "Canto cambiou nun ano a actividade das empresas de construción, edificios e obra civil, en volume (sen o efecto dos prezos). Sen corrixir os días laborables do mes, por iso varía moito dun mes a outro. É unha estatística nova: o INE publícaa desde 2025."],
    eu: ["Eraikuntzaren ekoizpena, urteko aldakuntza", "Eraikuntza-enpresen (eraikinak eta herri-lanak) jarduera urtebetean zenbat aldatu den, bolumenean (prezioen eraginik gabe). Hileko lanegunak zuzendu gabe; horregatik asko aldatzen da hilabete batetik bestera. Estatistika berria da: INEk 2025etik argitaratzen du."],
  },
  "confianza-empresarial": {
    en: ["Business confidence", "How managers of business premises view the course of their business in the quarter that is ending and the one that is starting (INE survey of about 7,000 establishments). Above 100: more confidence than in 2013."],
    ca: ["Confiança dels empresaris", "Com veuen els gerents dels establiments la marxa del seu negoci en el trimestre que acaba i el que comença (enquesta de l'INE a uns 7.000 establiments). Més de 100: més confiança que el 2013."],
    gl: ["Confianza dos empresarios", "Como ven os xerentes dos establecementos a marcha do seu negocio no trimestre que remata e no que comeza (enquisa do INE a uns 7.000 establecementos). Máis de 100: máis confianza que en 2013."],
    eu: ["Enpresaburuen konfiantza", "Establezimenduetako kudeatzaileek nola ikusten duten beren negozioaren joera amaitzen ari den hiruhilekoan eta hasten ari denean (INEren inkesta, 7.000 establezimendu ingururi). 100etik gora: 2013an baino konfiantza handiagoa."],
  },
  "pib-euros": {
    en: ["GDP in euros (last four quarters)", "Value of everything produced in Spain over the last four quarters, at current prices (without discounting inflation)."],
    ca: ["PIB en euros (darrers quatre trimestres)", "Valor de tot el que s'ha produït a Espanya en els darrers quatre trimestres, a preus corrents (sense descomptar la inflació)."],
    gl: ["PIB en euros (últimos catro trimestres)", "Valor de todo o producido en España nos últimos catro trimestres, a prezos correntes (sen descontar a inflación)."],
    eu: ["BPG eurotan (azken lau hiruhilekoak)", "Azken lau hiruhilekoetan Espainian ekoitzitako guztiaren balioa, uneko prezioetan (inflazioa kendu gabe)."],
  },
  "pib-consumo-hogares": {
    en: ["Household consumption, annual change", "How much household consumer spending has grown compared with the same quarter a year earlier, after inflation."],
    ca: ["Consum de les llars, variació anual", "Quant ha crescut la despesa en consum de les llars respecte al mateix trimestre de l'any anterior, descomptant la inflació."],
    gl: ["Consumo dos fogares, variación anual", "Canto creceu o gasto en consumo dos fogares respecto ao mesmo trimestre do ano anterior, descontando a inflación."],
    eu: ["Etxeen kontsumoa, urteko aldakuntza", "Etxeen kontsumo-gastua zenbat hazi den aurreko urteko hiruhileko berarekin alderatuta, inflazioa kenduta."],
  },
  "pib-consumo-publico": {
    en: ["Government consumption, annual change", "How much government consumer spending has grown compared with the same quarter a year earlier, after inflation."],
    ca: ["Consum públic, variació anual", "Quant ha crescut la despesa en consum de les administracions públiques respecte al mateix trimestre de l'any anterior, descomptant la inflació."],
    gl: ["Consumo público, variación anual", "Canto creceu o gasto en consumo das administracións públicas respecto ao mesmo trimestre do ano anterior, descontando a inflación."],
    eu: ["Kontsumo publikoa, urteko aldakuntza", "Administrazio publikoen kontsumo-gastua zenbat hazi den aurreko urteko hiruhileko berarekin alderatuta, inflazioa kenduta."],
  },
  "pib-inversion": {
    en: ["Investment, annual change", "How much investment (gross fixed capital formation: construction, machinery, software) has grown compared with the same quarter a year earlier, after inflation."],
    ca: ["Inversió, variació anual", "Quant ha crescut la inversió (formació bruta de capital fix: construcció, maquinària, programari) respecte al mateix trimestre de l'any anterior, descomptant la inflació."],
    gl: ["Investimento, variación anual", "Canto creceu o investimento (formación bruta de capital fixo: construción, maquinaria, software) respecto ao mesmo trimestre do ano anterior, descontando a inflación."],
    eu: ["Inbertsioa, urteko aldakuntza", "Inbertsioa (kapital finkoaren eraketa gordina: eraikuntza, makineria, softwarea) zenbat hazi den aurreko urteko hiruhileko berarekin alderatuta, inflazioa kenduta."],
  },
  "pib-exportaciones": {
    en: ["Exports, annual change", "How much exports of goods and services have grown compared with the same quarter a year earlier, after inflation."],
    ca: ["Exportacions, variació anual", "Quant han crescut les exportacions de béns i serveis respecte al mateix trimestre de l'any anterior, descomptant la inflació."],
    gl: ["Exportacións, variación anual", "Canto creceron as exportacións de bens e servizos respecto ao mesmo trimestre do ano anterior, descontando a inflación."],
    eu: ["Esportazioak, urteko aldakuntza", "Ondasun eta zerbitzuen esportazioak zenbat hazi diren aurreko urteko hiruhileko berarekin alderatuta, inflazioa kenduta."],
  },
  "pib-importaciones": {
    en: ["Imports, annual change", "How much imports of goods and services have grown compared with the same quarter a year earlier, after inflation."],
    ca: ["Importacions, variació anual", "Quant han crescut les importacions de béns i serveis respecte al mateix trimestre de l'any anterior, descomptant la inflació."],
    gl: ["Importacións, variación anual", "Canto creceron as importacións de bens e servizos respecto ao mesmo trimestre do ano anterior, descontando a inflación."],
    eu: ["Inportazioak, urteko aldakuntza", "Ondasun eta zerbitzuen inportazioak zenbat hazi diren aurreko urteko hiruhileko berarekin alderatuta, inflazioa kenduta."],
  },
  "consumo-hogares-pib": {
    en: ["Household consumption", "Weight of household consumer spending in GDP."],
    ca: ["Consum de les llars", "Pes de la despesa en consum de les llars en el PIB."],
    gl: ["Consumo dos fogares", "Peso do gasto en consumo dos fogares no PIB."],
    eu: ["Etxeen kontsumoa", "Etxeen kontsumo-gastuaren pisua BPGan."],
  },
  "consumo-publico-pib": {
    en: ["Government consumption", "Weight of government consumer spending (health, education, administration) in GDP."],
    ca: ["Consum públic", "Pes de la despesa en consum de les administracions públiques (sanitat, educació, administració) en el PIB."],
    gl: ["Consumo público", "Peso do gasto en consumo das administracións públicas (sanidade, educación, administración) no PIB."],
    eu: ["Kontsumo publikoa", "Administrazio publikoen kontsumo-gastuaren (osasuna, hezkuntza, administrazioa) pisua BPGan."],
  },
  "inversion-pib": {
    en: ["Investment", "Weight of investment (gross fixed capital formation) in GDP."],
    ca: ["Inversió", "Pes de la inversió (formació bruta de capital fix) en el PIB."],
    gl: ["Investimento", "Peso do investimento (formación bruta de capital fixo) no PIB."],
    eu: ["Inbertsioa", "Inbertsioaren (kapital finkoaren eraketa gordina) pisua BPGan."],
  },
  "exportaciones-pib": {
    en: ["Exports", "Goods and services sold abroad, as a percentage of GDP."],
    ca: ["Exportacions", "Béns i serveis venuts a l'exterior, en percentatge del PIB."],
    gl: ["Exportacións", "Bens e servizos vendidos ao exterior, en porcentaxe do PIB."],
    eu: ["Esportazioak", "Kanpora saldutako ondasun eta zerbitzuak, BPGaren ehunekotan."],
  },
  "importaciones-pib": {
    en: ["Imports", "Goods and services bought from abroad, as a percentage of GDP."],
    ca: ["Importacions", "Béns i serveis comprats a l'exterior, en percentatge del PIB."],
    gl: ["Importacións", "Bens e servizos mercados ao exterior, en porcentaxe do PIB."],
    eu: ["Inportazioak", "Kanpotik erositako ondasun eta zerbitzuak, BPGaren ehunekotan."],
  },
  "productividad-hora-variacion": {
    en: ["Productivity per hour, annual change", "How much output per hour worked has grown in a year, after inflation."],
    ca: ["Productivitat per hora, variació anual", "Quant ha crescut en un any el que es produeix per cada hora treballada, descomptant la inflació."],
    gl: ["Produtividade por hora, variación anual", "Canto creceu nun ano o que se produce por cada hora traballada, descontando a inflación."],
    eu: ["Orduko produktibitatea, urteko aldakuntza", "Lan egindako ordu bakoitzeko ekoizten dena urtebetean zenbat hazi den, inflazioa kenduta."],
  },
  "economia-social-vab-pct": {
    en: ["Weight of the social economy in the economy", "Share of Spain's gross value added generated by cooperatives, worker-owned companies, mutual societies, associations, foundations and other social economy entities."],
    ca: ["Pes de l'economia social en l'economia", "Part del valor afegit brut d'Espanya que generen les cooperatives, societats laborals, mutualitats, associacions, fundacions i altres entitats de l'economia social."],
    gl: ["Peso da economía social na economía", "Parte do valor engadido bruto de España que xeran as cooperativas, sociedades laborais, mutualidades, asociacións, fundacións e demais entidades da economía social."],
    eu: ["Gizarte-ekonomiaren pisua ekonomian", "Espainiako balio erantsi gordinetik kooperatibek, lan-sozietateek, mutualitateek, elkarteek, fundazioek eta gizarte-ekonomiako gainerako erakundeek sortzen duten zatia."],
  },
  "contenido-importado-exportaciones": {
    en: ["Import content of exports", "Share of the value of what Spain exports that was generated in other countries (imported components, energy and services embedded in the exported products). It measures how much exports depend on international supply chains."],
    ca: ["Contingut importat de les exportacions", "Part del valor del que Espanya exporta que s'ha generat en altres països (components, energia i serveis importats que van dins dels productes exportats). Mesura quant depèn l'exportació de les cadenes de subministrament internacionals."],
    gl: ["Contido importado das exportacións", "Parte do valor do que España exporta que se xerou noutros países (compoñentes, enerxía e servizos importados que van dentro dos produtos exportados). Mide canto depende a exportación das cadeas de subministración internacionais."],
    eu: ["Esportazioen eduki inportatua", "Espainiak esportatzen duenaren baliotik beste herrialde batzuetan sortu den zatia (esportatutako produktuen barruan doazen osagai, energia eta zerbitzu inportatuak). Esportazioa nazioarteko hornidura-kateen zenbateraino mende dagoen neurtzen du."],
  },
} satisfies Record<string, Fila>;
