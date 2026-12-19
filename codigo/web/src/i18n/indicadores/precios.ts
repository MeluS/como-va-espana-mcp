// Indicadores de «precios» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

type L = 'en' | 'ca' | 'gl' | 'eu';
// Grupos del IPC: «Variación anual de los precios del grupo «X» del IPC, uno de los 13 grandes grupos…».
const grupo = (l: L, g: string) => ({
  en: `Annual change in prices of the CPI group "${g}", one of the 13 main groups of household spending.`,
  ca: `Variació anual dels preus del grup «${g}» de l'IPC, un dels 13 grans grups de despesa de les llars.`,
  gl: `Variación anual dos prezos do grupo «${g}» do IPC, un dos 13 grandes grupos de gasto dos fogares.`,
  eu: `KPIko «${g}» taldeko prezioen urteko aldakuntza, etxeen gastuaren 13 talde nagusietako bat.`,
})[l];
const G = (n: [string, string, string, string]): Fila => ({
  en: [`CPI: ${n[0]}`, grupo('en', n[0])], ca: [`IPC: ${n[1]}`, grupo('ca', n[1])], gl: [`IPC: ${n[2]}`, grupo('gl', n[2])], eu: [`KPI: ${n[3]}`, grupo('eu', n[3])],
});
// Cesta básica: «Variación anual del precio de X, según el IPC».
const C = (n: [string, string, string, string], que: [string, string, string, string]): Fila => ({
  en: [`Basic basket: ${n[0]}`, `Annual change in the price of ${que[0]}, according to the CPI.`],
  ca: [`Cistella bàsica: ${n[1]}`, `Variació anual del preu ${que[1]}, segons l'IPC.`],
  gl: [`Cesta básica: ${n[2]}`, `Variación anual do prezo ${que[2]}, segundo o IPC.`],
  eu: [`Oinarrizko saskia: ${n[3]}`, `${que[3]} prezioaren urteko aldakuntza, KPIaren arabera.`],
});
// Media de las gasolineras del ministerio.
const EST = {
  en: 'Average of the prices reported to the ministry by service stations (about 11,500). It is a simple average of station prices, not weighted by what each one sells, calculated here: the ministry publishes each station\'s price, not the average. The 1st of each month and the last 60 days are kept.',
  ca: 'Mitjana dels preus que comuniquen al ministeri les estacions de servei (unes 11.500). És una mitjana simple dels preus de les estacions, sense ponderar pel que ven cadascuna, calculada aquí: el ministeri publica el preu de cada estació, no la mitjana. Es desa el dia 1 de cada mes i els darrers 60 dies.',
  gl: 'Media dos prezos que lle comunican ao ministerio as estacións de servizo (unhas 11.500). É unha media simple dos prezos das estacións, sen ponderar polo que vende cada unha, calculada aquí: o ministerio publica o prezo de cada estación, non a media. Gárdase o día 1 de cada mes e os últimos 60 días.',
  eu: 'Zerbitzuguneek (11.500 inguru) ministerioari jakinarazten dizkioten prezioen batez bestekoa. Zerbitzuguneen prezioen batez besteko sinplea da, bakoitzak saltzen duenaren arabera haztatu gabe, hemen kalkulatua: ministerioak zerbitzugune bakoitzaren prezioa argitaratzen du, ez batez bestekoa. Hilabete bakoitzeko 1a eta azken 60 egunak gordetzen dira.',
};

export default {
  "gasoleo-a": {
    en: ["Diesel (gasoil A)", "Average pump price of automotive diesel, taxes included, every Monday."],
    ca: ["Gasoil A (dièsel)", "Preu mitjà de venda al públic del gasoil d'automoció, amb impostos, cada dilluns."],
    gl: ["Gasóleo A (diésel)", "Prezo medio de venda ao público do gasóleo de automoción, con impostos, cada luns."],
    eu: ["A gasolioa (diesela)", "Automobilentzako gasolioaren batez besteko salmenta-prezioa, zergak barne, astelehenero."],
  },
  "gasolina-95-estaciones": {
    en: ["95-octane petrol at filling stations", EST.en],
    ca: ["Gasolina 95 a les benzineres", EST.ca],
    gl: ["Gasolina 95 nas gasolineiras", EST.gl],
    eu: ["95 gasolina zerbitzuguneetan", EST.eu],
  },
  "gasoleo-a-estaciones": {
    en: ["Diesel (gasoil A) at filling stations", EST.en],
    ca: ["Gasoil A (dièsel) a les benzineres", EST.ca],
    gl: ["Gasóleo A (diésel) nas gasolineiras", EST.gl],
    eu: ["A gasolioa (diesela) zerbitzuguneetan", EST.eu],
  },
  "ipc-energia": {
    en: ["Energy prices", "Annual change in the price of energy products: electricity, gas, motor fuels and other fuels."],
    ca: ["Preus de l'energia", "Variació anual del preu dels productes energètics: electricitat, gas, carburants i altres combustibles."],
    gl: ["Prezos da enerxía", "Variación anual do prezo dos produtos enerxéticos: electricidade, gas, carburantes e outros combustibles."],
    eu: ["Energiaren prezioak", "Energia-produktuen prezioaren urteko aldakuntza: elektrizitatea, gasa, erregaiak eta beste erregai batzuk."],
  },
  "ipc-servicios": {
    en: ["Prices of services", "Annual change in the price of services: rents, hospitality, transport, insurance, telecommunications and others."],
    ca: ["Preus dels serveis", "Variació anual del preu dels serveis: lloguers, hostaleria, transport, assegurances, telecomunicacions i altres."],
    gl: ["Prezos dos servizos", "Variación anual do prezo dos servizos: alugueiros, hostalaría, transporte, seguros, telecomunicacións e outros."],
    eu: ["Zerbitzuen prezioak", "Zerbitzuen prezioaren urteko aldakuntza: alokairuak, ostalaritza, garraioa, aseguruak, telekomunikazioak eta beste batzuk."],
  },
  "ipc-grupo-alcohol-tabaco": G(['Alcoholic beverages and tobacco', 'Begudes alcohòliques i tabac', 'Bebidas alcohólicas e tabaco', 'Edari alkoholdunak eta tabakoa']),
  "ipc-grupo-vestido": G(['Clothing and footwear', 'Vestit i calçat', 'Vestido e calzado', 'Jantziak eta oinetakoak']),
  "ipc-grupo-vivienda": G(['Housing, water, electricity and gas', 'Habitatge, aigua, llum i gas', 'Vivenda, auga, luz e gas', 'Etxebizitza, ura, argia eta gasa']),
  "ipc-grupo-hogar": G(['Furniture and household goods', 'Mobles i articles de la llar', 'Mobles e artigos do fogar', 'Altzariak eta etxeko gauzak']),
  "ipc-grupo-sanidad": G(['Health', 'Sanitat', 'Sanidade', 'Osasuna']),
  "ipc-grupo-transporte": G(['Transport', 'Transport', 'Transporte', 'Garraioa']),
  "ipc-grupo-comunicaciones": G(['Information and communication', 'Informació i comunicacions', 'Información e comunicacións', 'Informazioa eta komunikazioak']),
  "ipc-grupo-ocio": G(['Recreation, sport and culture', 'Lleure, esport i cultura', 'Lecer, deporte e cultura', 'Aisia, kirola eta kultura']),
  "ipc-grupo-ensenanza": G(['Education', 'Ensenyament', 'Ensino', 'Irakaskuntza']),
  "ipc-grupo-restaurantes": G(['Restaurants and accommodation', 'Restaurants i allotjament', 'Restaurantes e aloxamento', 'Jatetxeak eta ostatua']),
  "ipc-grupo-seguros": G(['Insurance and financial services', 'Assegurances i serveis financers', 'Seguros e servizos financeiros', 'Aseguruak eta finantza-zerbitzuak']),
  "ipc-grupo-cuidado-personal": G(['Personal care and other', 'Cura personal i altres', 'Coidado persoal e outros', 'Zainketa pertsonala eta bestelakoak']),
  "cesta-pan": C(['Bread', 'Pa', 'Pan', 'Ogia'], ['bread and bakery products', 'del pa i els productes de fleca', 'do pan e os produtos de panadaría', 'Ogiaren eta okindegiko produktuen']),
  "cesta-leche": C(['Milk', 'Llet', 'Leite', 'Esnea'], ['whole milk', 'de la llet sencera', 'do leite enteiro', 'Esne osoaren']),
  "cesta-huevos": C(['Eggs', 'Ous', 'Ovos', 'Arrautzak'], ['eggs', 'dels ous', 'dos ovos', 'Arrautzen']),
  "cesta-aceite-oliva": C(['Olive oil', 'Oli d\'oliva', 'Aceite de oliva', 'Oliba-olioa'], ['olive oil', 'de l\'oli d\'oliva', 'do aceite de oliva', 'Oliba-olioaren']),
  "gasto-alimentacion-hogar": {
    en: ["Spending on food and drink for the home per person", "What households spend each month on food and drink to consume at home, divided by the number of inhabitants. It does not count eating out (bars, restaurants, canteens). It changes with prices and with what is bought, and months do not all have the same number of days: compare it with the same month a year earlier. Published by the Ministry of Agriculture with the consumer panel that a market research company prepares for it from the purchases of about 12,500 households. With what is bought of each product over the last twelve months."],
    ca: ["Despesa en menjar i beguda per a casa per persona", "El que gasten les llars cada mes en aliments i begudes per consumir a casa, entre el nombre d'habitants. No compta el que es menja fora (bars, restaurants, menjadors). Canvia amb els preus i amb el que es compra, i els mesos no tenen tots els mateixos dies: compareu-ho amb el mateix mes de l'any anterior. Ho publica el Ministeri d'Agricultura amb el panell de consum que li elabora una empresa d'estudis de mercat amb les compres d'unes 12.500 llars. Amb el que es compra de cada producte en els darrers dotze mesos."],
    gl: ["Gasto en comida e bebida para a casa por persoa", "O que gastan os fogares cada mes en alimentos e bebidas para consumir na casa, entre o número de habitantes. Non conta o que se come fóra (bares, restaurantes, comedores). Cambia cos prezos e co que se merca, e os meses non teñen todos os mesmos días: compárao co mesmo mes do ano anterior. Publícao o Ministerio de Agricultura co panel de consumo que lle elabora unha empresa de estudos de mercado coas compras duns 12.500 fogares. Co que se merca de cada produto nos últimos doce meses."],
    eu: ["Etxerako janari eta edarietan gastua pertsonako", "Etxeek hilero etxean kontsumitzeko janari eta edarietan gastatzen dutena, biztanle kopuruaren artean. Ez du kanpoan jaten dena zenbatzen (tabernak, jatetxeak, jantokiak). Prezioekin eta erosten denarekin aldatzen da, eta hilabeteek ez dituzte egun berak: alderatu aurreko urteko hilabete berarekin. Nekazaritza Ministerioak argitaratzen du, merkatu-azterketako enpresa batek 12.500 etxe inguruko erosketekin prestatzen dion kontsumo-panelarekin. Azken hamabi hilabeteetan produktu bakoitzetik erosten denarekin."],
  },
  "aceite-oliva-origen": {
    en: ["Extra virgin olive oil at origin", "What is paid for a kilo of extra virgin olive oil as it leaves the mill, before taxes, every week: the price at origin, before bottling, distribution and the shop. With the origin and wholesale market prices of other foods."],
    ca: ["Oli d'oliva verge extra en origen", "El que es paga per un quilo d'oli d'oliva verge extra a la sortida de l'almàssera, sense impostos, cada setmana: el preu en origen, abans de l'envasament, la distribució i la botiga. Amb el preu en origen i als mercats majoristes d'altres aliments."],
    gl: ["Aceite de oliva virxe extra en orixe", "O que se paga por un quilo de aceite de oliva virxe extra á saída da almazara, sen impostos, cada semana: o prezo en orixe, antes do envasado, a distribución e a tenda. Co prezo en orixe e nos mercados por xunto doutros alimentos."],
    eu: ["Oliba-olio birjina estra jatorrian", "Oliba-olio birjina estra kilo batengatik ordaintzen dena olio-errotatik irtetean, zergarik gabe, astero: jatorriko prezioa, ontziratu, banatu eta dendara iritsi aurretik. Beste elikagai batzuen jatorriko eta handizkako merkatuetako prezioekin."],
  },
  "cesta-carne": C(['Meat', 'Carn', 'Carne', 'Haragia'], ['fresh, chilled or frozen meat', 'de la carn fresca, refrigerada o congelada', 'da carne fresca, refrixerada ou conxelada', 'Haragi fresko, hoztu edo izoztuaren']),
  "cesta-pescado": C(['Fresh fish', 'Peix fresc', 'Peixe fresco', 'Arrain freskoa'], ['fresh, chilled or frozen fish', 'del peix fresc, refrigerat o congelat', 'do peixe fresco, refrixerado ou conxelado', 'Arrain fresko, hoztu edo izoztuaren']),
  "cesta-fruta": C(['Fresh fruit', 'Fruita fresca', 'Froita fresca', 'Fruta freskoa'], ['fresh stone and pome fruit (apples, pears, peaches and similar)', 'de les fruites fresques de pinyol i de llavor (pomes, peres, préssecs i similars)', 'das froitas frescas de óso e de pebida (mazás, peras, pexegos e similares)', 'Hezurdun eta haziko fruta freskoen (sagarrak, udareak, mertxikak eta antzekoak)']),
  "cesta-patatas": C(['Potatoes', 'Patates', 'Patacas', 'Patatak'], ['potatoes and other tubers', 'de les patates i altres tubercles', 'das patacas e outros tubérculos', 'Patata eta beste tuberkulu batzuen']),
  "cesta-cafe": C(['Coffee', 'Cafè', 'Café', 'Kafea'], ['coffee and coffee substitutes', 'del cafè i els seus succedanis', 'do café e os seus substitutos', 'Kafearen eta haren ordezkoen']),
  "cesta-electricidad": C(['Electricity', 'Llum', 'Luz', 'Argia'], ['electricity paid by households', 'de l\'electricitat que paguen les llars', 'da electricidade que pagan os fogares', 'Etxeek ordaintzen duten elektrizitatearen']),
  "cesta-gas": C(['Natural gas', 'Gas natural', 'Gas natural', 'Gas naturala'], ['natural gas paid by households', 'del gas natural que paguen les llars', 'do gas natural que pagan os fogares', 'Etxeek ordaintzen duten gas naturalaren']),
  "cesta-gasolina": C(['Petrol', 'Gasolina', 'Gasolina', 'Gasolina'], ['petrol', 'de la gasolina', 'da gasolina', 'Gasolinaren']),
  "cesta-alquiler": {
    en: ["Basic basket: Rent", "Annual change in the rent of the main home, according to the CPI (it includes old contracts, which is why it rises less than advertised rents)."],
    ca: ["Cistella bàsica: Lloguer", "Variació anual del preu del lloguer de l'habitatge principal, segons l'IPC (inclou contractes antics, per això puja menys que els anuncis)."],
    gl: ["Cesta básica: Alugueiro", "Variación anual do prezo do alugueiro da vivenda principal, segundo o IPC (inclúe contratos antigos, por iso sobe menos ca os anuncios)."],
    eu: ["Oinarrizko saskia: Alokairua", "Ohiko etxebizitzaren alokairuaren prezioaren urteko aldakuntza, KPIaren arabera (kontratu zaharrak barne hartzen ditu; horregatik iragarkiak baino gutxiago igotzen da)."],
  },
  "cesta-restaurantes": C(['Bars and restaurants', 'Bars i restaurants', 'Bares e restaurantes', 'Tabernak eta jatetxeak'], ['bars, cafés and restaurants', 'de bars, cafeteries i restaurants', 'de bares, cafés e restaurantes', 'Taberna, kafetegi eta jatetxeen']),
  "ipca-general": {
    en: ["Harmonised inflation (HICP)", "Change in prices over the last twelve months using the common European Union method, the one the ECB uses for its 2% target. It is calculated by the INE, which publishes it before Eurostat. It differs from the CPI mainly in that it leaves out some spending (such as part of public health and education) and in how it weights each product."],
    ca: ["Inflació harmonitzada (IPCH)", "Variació dels preus en els darrers dotze mesos amb el mètode comú de la Unió Europea, el que fa servir el BCE per al seu objectiu del 2 %. El calcula l'INE, que el publica abans que Eurostat. Es diferencia de l'IPC sobretot en què no compta algunes despeses (com part de la sanitat i l'ensenyament públics) i en com pondera cada producte."],
    gl: ["Inflación harmonizada (IPCH)", "Variación dos prezos nos últimos doce meses co método común da Unión Europea, o que usa o BCE para o seu obxectivo do 2 %. Calcúlao o INE, que o publica antes ca Eurostat. Diferénciase do IPC sobre todo en que non conta algúns gastos (como parte da sanidade e o ensino públicos) e en como pondera cada produto."],
    eu: ["Inflazio harmonizatua (KPIH)", "Azken hamabi hilabeteetako prezioen aldakuntza, Europar Batasunaren metodo komunarekin, EBZk bere % 2ko helbururako erabiltzen duena. INEk kalkulatzen du eta Eurostatek baino lehen argitaratzen du. KPItik batez ere bereizten da gastu batzuk zenbatzen ez dituelako (osasun eta hezkuntza publikoaren zati bat, esaterako) eta produktu bakoitza nola haztatzen duen."],
  },
  "precios-exportacion": {
    en: ["Export prices, annual change", "How much the prices at which Spanish industrial companies sell abroad have changed in a year."],
    ca: ["Preus d'exportació, variació anual", "Quant han canviat en un any els preus als quals venen fora les empreses industrials espanyoles."],
    gl: ["Prezos de exportación, variación anual", "Canto cambiaron nun ano os prezos aos que venden fóra as empresas industriais españolas."],
    eu: ["Esportazio-prezioak, urteko aldakuntza", "Espainiako industria-enpresek kanpoan saltzeko prezioak urtebetean zenbat aldatu diren."],
  },
  "precios-importacion": {
    en: ["Import prices, annual change", "How much the prices of industrial products bought from abroad, energy included, have changed in a year. What is paid for imports ends up in companies' prices and then in consumer prices."],
    ca: ["Preus d'importació, variació anual", "Quant han canviat en un any els preus dels productes industrials que es compren fora, energia inclosa. El que es paga per importar acaba arribant als preus de les empreses i, després, als del consum."],
    gl: ["Prezos de importación, variación anual", "Canto cambiaron nun ano os prezos dos produtos industriais que se mercan fóra, enerxía incluída. O que se paga por importar acaba chegando aos prezos das empresas e, despois, aos do consumo."],
    eu: ["Inportazio-prezioak, urteko aldakuntza", "Kanpoan erosten diren industria-produktuen prezioak, energia barne, urtebetean zenbat aldatu diren. Inportatzeagatik ordaintzen dena enpresen prezioetara iristen da eta, ondoren, kontsumokoetara."],
  },
  "indice-garantia-competitividad": {
    en: ["Competitiveness Guarantee Index", "Rate used to revise prices and rents in contracts that do not set another index (for example, commercial leases or public contracts). It follows euro-area inflation corrected for the competitiveness Spain has lost since 1999, with a floor of 0% and a ceiling of 2%."],
    ca: ["Índex de Garantia de Competitivitat", "Taxa que es fa servir per revisar preus i rendes en contractes que no fixen cap altre índex (per exemple, lloguers de locals o contractes públics). Segueix la inflació de la zona euro corregida per la competitivitat perduda per Espanya des de 1999, amb un terra del 0 % i un sostre del 2 %."],
    gl: ["Índice de Garantía de Competitividade", "Taxa que se usa para revisar prezos e rendas en contratos que non fixan outro índice (por exemplo, alugueiros de locais ou contratos públicos). Segue a inflación da zona euro corrixida pola competitividade perdida por España desde 1999, cun chan do 0 % e un teito do 2 %."],
    eu: ["Lehiakortasuna Bermatzeko Indizea", "Beste indizerik finkatzen ez duten kontratuetan prezioak eta errentak berrikusteko erabiltzen den tasa (adibidez, lokalen alokairuak edo kontratu publikoak). Euroguneko inflazioari jarraitzen dio, Espainiak 1999tik galdutako lehiakortasunaren arabera zuzenduta, % 0ko zoruarekin eta % 2ko sabaiarekin."],
  },
  "precios-servicios-empresas": {
    en: ["Prices of services to businesses, annual change", "How much the prices that service companies charge other companies have changed in a year: transport, telecommunications, IT, consultancy, advertising, security or cleaning."],
    ca: ["Preus dels serveis a empreses, variació anual", "Quant han canviat en un any els preus que cobren les empreses de serveis a altres empreses: transport, telecomunicacions, informàtica, assessoria, publicitat, seguretat o neteja."],
    gl: ["Prezos dos servizos a empresas, variación anual", "Canto cambiaron nun ano os prezos que cobran as empresas de servizos a outras empresas: transporte, telecomunicacións, informática, asesoría, publicidade, seguridade ou limpeza."],
    eu: ["Enpresentzako zerbitzuen prezioak, urteko aldakuntza", "Zerbitzu-enpresek beste enpresei kobratzen dizkieten prezioak urtebetean zenbat aldatu diren: garraioa, telekomunikazioak, informatika, aholkularitza, publizitatea, segurtasuna edo garbiketa."],
  },
  "precio-material-cemento": {
    en: ["Construction materials price: cement", "Official price index for cement used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: ciment", "Índex oficial del preu de ciment que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: cemento", "Índice oficial do prezo de cemento que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: zementua", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «zementua» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-acero": {
    en: ["Construction materials price: steel", "Official price index for steel used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: acer", "Índex oficial del preu de acer que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: aceiro", "Índice oficial do prezo de aceiro que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: altzairua", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «altzairua» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-energia": {
    en: ["Construction materials price: energy", "Official price index for energy used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: energia", "Índex oficial del preu de energia que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: enerxía", "Índice oficial do prezo de enerxía que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: energia", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «energia» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-ligantes": {
    en: ["Construction materials price: binders (bitumen)", "Official price index for binders (bitumen) used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: lligants (betums)", "Índex oficial del preu de lligants (betums) que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: ligantes (betumes)", "Índice oficial do prezo de ligantes (betumes) que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: lotailuak (betunak)", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «lotailuak (betunak)» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-aridos-rocas": {
    en: ["Construction materials price: aggregates and rock", "Official price index for aggregates and rock used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: àrids i roques", "Índex oficial del preu de àrids i roques que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: áridos e rochas", "Índice oficial do prezo de áridos e rochas que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: agregakinak eta harriak", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «agregakinak eta harriak» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-ceramica": {
    en: ["Construction materials price: ceramics", "Official price index for ceramics used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: ceràmica", "Índex oficial del preu de ceràmica que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: cerámica", "Índice oficial do prezo de cerámica que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: zeramika", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «zeramika» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-madera": {
    en: ["Construction materials price: wood", "Official price index for wood used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: fusta", "Índex oficial del preu de fusta que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: madeira", "Índice oficial do prezo de madeira que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: egurra", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «egurra» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-aluminio": {
    en: ["Construction materials price: aluminium", "Official price index for aluminium used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: alumini", "Índex oficial del preu de alumini que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: aluminio", "Índice oficial do prezo de aluminio que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: aluminioa", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «aluminioa» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-cobre": {
    en: ["Construction materials price: copper", "Official price index for copper used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: coure", "Índex oficial del preu de coure que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: cobre", "Índice oficial do prezo de cobre que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: kobrea", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «kobrea» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-vidrio": {
    en: ["Construction materials price: glass", "Official price index for glass used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: vidre", "Índex oficial del preu de vidre que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: vidro", "Índice oficial do prezo de vidro que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: beira", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «beira» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-plasticos": {
    en: ["Construction materials price: plastic products", "Official price index for plastic products used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: productes plàstics", "Índex oficial del preu de productes plàstics que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: produtos plásticos", "Índice oficial do prezo de produtos plásticos que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: produktu plastikoak", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «produktu plastikoak» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-quimicos": {
    en: ["Construction materials price: chemical products", "Official price index for chemical products used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: productes químics", "Índex oficial del preu de productes químics que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: produtos químicos", "Índice oficial do prezo de produtos químicos que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: produktu kimikoak", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «produktu kimikoak» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-materiales-electronicos": {
    en: ["Construction materials price: electronic materials", "Official price index for electronic materials used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: materials electrònics", "Índex oficial del preu de materials electrònics que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: materiais electrónicos", "Índice oficial do prezo de materiais electrónicos que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: material elektronikoak", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «material elektronikoak» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-focos-luminarias": {
    en: ["Construction materials price: lamps and light fittings", "Official price index for lamps and light fittings used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: focus i lluminàries", "Índex oficial del preu de focus i lluminàries que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: focos e luminarias", "Índice oficial do prezo de focos e luminarias que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: fokuak eta argiak", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «fokuak eta argiak» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precio-material-explosivos": {
    en: ["Construction materials price: explosives", "Official price index for explosives used by public administrations in the formulas that revise the prices of their works contracts, with December 2011 = 100. The INE calculates it mainly from the Industrial Price Index and it comes out several months later, once the State Contracts Price Committee approves it."],
    ca: ["Preu dels materials d'obra: explosius", "Índex oficial del preu de explosius que les administracions fan servir en les fórmules per revisar els preus dels seus contractes d'obres, amb desembre del 2011 = 100. L'INE el calcula sobretot amb l'Índex de Preus Industrials i surt amb diversos mesos de retard, quan l'aprova el Comitè Superior de Preus de Contractes de l'Estat."],
    gl: ["Prezo dos materiais de obra: explosivos", "Índice oficial do prezo de explosivos que as administracións usan nas fórmulas para revisar os prezos dos seus contratos de obras, con decembro de 2011 = 100. O INE calcúlao sobre todo co Índice de Prezos Industriais e sae con varios meses de atraso, cando o aproba o Comité Superior de Prezos de Contratos do Estado."],
    eu: ["Obra-materialen prezioa: lehergaiak", "Administrazioek obra-kontratuen prezioak berrikusteko formuletan erabiltzen duten «lehergaiak» prezioaren indize ofiziala, 2011ko abendua = 100 hartuta. INEk batez ere Industria Prezioen Indizearekin kalkulatzen du, eta hainbat hilabeteko atzerapenarekin argitaratzen da, Estatuko Kontratuen Prezioen Batzorde Nagusiak onartzen duenean."],
  },
  "precios-industriales-consumo": {
    en: ["Industrial prices of consumer goods, annual change", "How much the prices at which industry sells in Spain of consumer goods have changed in a year, at the factory gate and before taxes, according to the INE's Industrial Price Index: food, drinks, clothing, medicines, furniture or household appliances. For Spain and each region."],
    ca: ["Preus industrials dels béns de consum, variació anual", "Quant han canviat en un any els preus als quals la indústria ven a Espanya dels béns de consum, a fàbrica i sense impostos, segons l'Índex de Preus Industrials de l'INE: aliments, begudes, roba, medicaments, mobles o electrodomèstics. A Espanya i a cada comunitat."],
    gl: ["Prezos industriais dos bens de consumo, variación anual", "Canto cambiaron nun ano os prezos aos que a industria vende en España dos bens de consumo, en fábrica e sen impostos, segundo o Índice de Prezos Industriais do INE: alimentos, bebidas, roupa, medicamentos, mobles ou electrodomésticos. En España e en cada comunidade."],
    eu: ["Industria-prezioak: kontsumo-ondasunena, urteko aldakuntza", "Industriak Espainian saltzen dituen prezioak (kontsumo-ondasunena) zenbat aldatu diren urtebetean, lantegian eta zergarik gabe, INEren Industria Prezioen Indizearen arabera: elikagaiak, edariak, arropa, sendagaiak, altzariak edo etxetresna elektrikoak. Espainian eta erkidego bakoitzean."],
  },
  "precios-industriales-consumo-duradero": {
    en: ["Industrial prices of durable consumer goods, annual change", "How much the prices at which industry sells in Spain of durable consumer goods have changed in a year, at the factory gate and before taxes, according to the INE's Industrial Price Index: appliances, furniture, motorcycles or jewellery. For Spain and each region."],
    ca: ["Preus industrials dels béns de consum durador, variació anual", "Quant han canviat en un any els preus als quals la indústria ven a Espanya dels béns de consum durador, a fàbrica i sense impostos, segons l'Índex de Preus Industrials de l'INE: electrodomèstics, mobles, motos o joies. A Espanya i a cada comunitat."],
    gl: ["Prezos industriais dos bens de consumo duradeiro, variación anual", "Canto cambiaron nun ano os prezos aos que a industria vende en España dos bens de consumo duradeiro, en fábrica e sen impostos, segundo o Índice de Prezos Industriais do INE: electrodomésticos, mobles, motos ou xoias. En España e en cada comunidade."],
    eu: ["Industria-prezioak: kontsumo-ondasun iraunkorrena, urteko aldakuntza", "Industriak Espainian saltzen dituen prezioak (kontsumo-ondasun iraunkorrena) zenbat aldatu diren urtebetean, lantegian eta zergarik gabe, INEren Industria Prezioen Indizearen arabera: etxetresna elektrikoak, altzariak, motoak edo bitxiak. Espainian eta erkidego bakoitzean."],
  },
  "precios-industriales-consumo-no-duradero": {
    en: ["Industrial prices of non-durable consumer goods, annual change", "How much the prices at which industry sells in Spain of non-durable consumer goods have changed in a year, at the factory gate and before taxes, according to the INE's Industrial Price Index: food, drinks, clothing, footwear or medicines. For Spain and each region."],
    ca: ["Preus industrials dels béns de consum no durador, variació anual", "Quant han canviat en un any els preus als quals la indústria ven a Espanya dels béns de consum no durador, a fàbrica i sense impostos, segons l'Índex de Preus Industrials de l'INE: aliments, begudes, roba, calçat o medicaments. A Espanya i a cada comunitat."],
    gl: ["Prezos industriais dos bens de consumo non duradeiro, variación anual", "Canto cambiaron nun ano os prezos aos que a industria vende en España dos bens de consumo non duradeiro, en fábrica e sen impostos, segundo o Índice de Prezos Industriais do INE: alimentos, bebidas, roupa, calzado ou medicamentos. En España e en cada comunidade."],
    eu: ["Industria-prezioak: kontsumo-ondasun ez-iraunkorrena, urteko aldakuntza", "Industriak Espainian saltzen dituen prezioak (kontsumo-ondasun ez-iraunkorrena) zenbat aldatu diren urtebetean, lantegian eta zergarik gabe, INEren Industria Prezioen Indizearen arabera: elikagaiak, edariak, arropa, oinetakoak edo sendagaiak. Espainian eta erkidego bakoitzean."],
  },
  "precios-industriales-equipo": {
    en: ["Industrial prices of capital goods, annual change", "How much the prices at which industry sells in Spain of capital goods have changed in a year, at the factory gate and before taxes, according to the INE's Industrial Price Index: machines, vehicles, equipment and tools for production. For Spain and each region."],
    ca: ["Preus industrials dels béns d'equip, variació anual", "Quant han canviat en un any els preus als quals la indústria ven a Espanya dels béns d'equip, a fàbrica i sense impostos, segons l'Índex de Preus Industrials de l'INE: màquines, vehicles, aparells i eines per produir. A Espanya i a cada comunitat."],
    gl: ["Prezos industriais dos bens de equipo, variación anual", "Canto cambiaron nun ano os prezos aos que a industria vende en España dos bens de equipo, en fábrica e sen impostos, segundo o Índice de Prezos Industriais do INE: máquinas, vehículos, aparellos e ferramentas para producir. En España e en cada comunidade."],
    eu: ["Industria-prezioak: ekipo-ondasunena, urteko aldakuntza", "Industriak Espainian saltzen dituen prezioak (ekipo-ondasunena) zenbat aldatu diren urtebetean, lantegian eta zergarik gabe, INEren Industria Prezioen Indizearen arabera: ekoizteko makinak, ibilgailuak, aparatuak eta tresnak. Espainian eta erkidego bakoitzean."],
  },
  "precios-industriales-intermedios": {
    en: ["Industrial prices of intermediate goods, annual change", "How much the prices at which industry sells in Spain of intermediate goods have changed in a year, at the factory gate and before taxes, according to the INE's Industrial Price Index: materials and parts for other industries: steel, chemicals, plastics, paper or cement. For Spain and each region."],
    ca: ["Preus industrials dels béns intermedis, variació anual", "Quant han canviat en un any els preus als quals la indústria ven a Espanya dels béns intermedis, a fàbrica i sense impostos, segons l'Índex de Preus Industrials de l'INE: materials i peces per a altres indústries: acer, química, plàstics, paper o ciment. A Espanya i a cada comunitat."],
    gl: ["Prezos industriais dos bens intermedios, variación anual", "Canto cambiaron nun ano os prezos aos que a industria vende en España dos bens intermedios, en fábrica e sen impostos, segundo o Índice de Prezos Industriais do INE: materiais e pezas para outras industrias: aceiro, química, plásticos, papel ou cemento. En España e en cada comunidade."],
    eu: ["Industria-prezioak: tarteko ondasunena, urteko aldakuntza", "Industriak Espainian saltzen dituen prezioak (tarteko ondasunena) zenbat aldatu diren urtebetean, lantegian eta zergarik gabe, INEren Industria Prezioen Indizearen arabera: beste industrietarako materialak eta piezak: altzairua, kimika, plastikoak, papera edo zementua. Espainian eta erkidego bakoitzean."],
  },
  "precios-industriales-energia": {
    en: ["Industrial prices of energy, annual change", "How much the prices at which industry sells in Spain of energy have changed in a year, at the factory gate and before taxes, according to the INE's Industrial Price Index: electricity, gas, refined fuels and energy extraction. For Spain and each region."],
    ca: ["Preus industrials de l'energia, variació anual", "Quant han canviat en un any els preus als quals la indústria ven a Espanya de l'energia, a fàbrica i sense impostos, segons l'Índex de Preus Industrials de l'INE: electricitat, gas, carburants del refinament i extracció d'energia. A Espanya i a cada comunitat."],
    gl: ["Prezos industriais da enerxía, variación anual", "Canto cambiaron nun ano os prezos aos que a industria vende en España da enerxía, en fábrica e sen impostos, segundo o Índice de Prezos Industriais do INE: electricidade, gas, carburantes do refino e extracción de enerxía. En España e en cada comunidade."],
    eu: ["Industria-prezioak: energiarena, urteko aldakuntza", "Industriak Espainian saltzen dituen prezioak (energiarena) zenbat aldatu diren urtebetean, lantegian eta zergarik gabe, INEren Industria Prezioen Indizearen arabera: elektrizitatea, gasa, findegiko erregaiak eta energia-erauzketa. Espainian eta erkidego bakoitzean."],
  },
  "precios-industriales-sin-energia": {
    en: ["Industrial prices excluding energy, annual change", "How much the prices at which industry sells in Spain excluding energy have changed in a year, at the factory gate and before taxes, according to the INE's Industrial Price Index: everything industry sells except energy, which is the most volatile part. For Spain and each region. Eurostat does not publish this same aggregate for the EU, so there is no European average."],
    ca: ["Preus industrials sense l'energia, variació anual", "Quant han canviat en un any els preus als quals la indústria ven a Espanya sense l'energia, a fàbrica i sense impostos, segons l'Índex de Preus Industrials de l'INE: tot el que ven la indústria menys l'energia, que és la part que més puja i baixa. A Espanya i a cada comunitat. Eurostat no dona aquest mateix agregat per a la UE, així que no hi ha mitjana europea."],
    gl: ["Prezos industriais sen a enerxía, variación anual", "Canto cambiaron nun ano os prezos aos que a industria vende en España sen a enerxía, en fábrica e sen impostos, segundo o Índice de Prezos Industriais do INE: todo o que vende a industria menos a enerxía, que é a parte que máis sobe e baixa. En España e en cada comunidade. Eurostat non dá este mesmo agregado para a UE, así que non hai media europea."],
    eu: ["Industria-prezioak: energia kanpo, urteko aldakuntza", "Industriak Espainian saltzen dituen prezioak (energia kanpo) zenbat aldatu diren urtebetean, lantegian eta zergarik gabe, INEren Industria Prezioen Indizearen arabera: industriak saltzen duen guztia energia izan ezik, gehien igo eta jaisten den zatia baita. Espainian eta erkidego bakoitzean. Eurostatek ez du agregatu bera ematen EBrako; beraz, ez dago Europako batez bestekorik."],
  },
} satisfies Record<string, Fila>;
