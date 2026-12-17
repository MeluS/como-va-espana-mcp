// Indicadores de «vivienda» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
// El alquiler de referencia es siempre el del Índice Inmobiliario Fotocasa, dicho con ese nombre en cada lengua.
import type { Fila } from '../tipos';

type L = 'en' | 'ca' | 'gl' | 'eu';
type T4 = Record<L, string>;
const SERPAVI: T4 = {
  en: 'In each area the median is shown. For Spain we calculate an average of medians weighted by the number of rented homes in the 15 common-regime regions plus Ceuta and Melilla, without the Basque Country or Navarre. It comes out about two years late. For current listings, Fotocasa and idealista are used.',
  ca: 'A cada territori es mostra la mediana. Per a Espanya calculem una mitjana ponderada de medianes pel nombre d\'habitatges llogats a les 15 comunitats de règim comú i Ceuta i Melilla, sense el País Basc ni Navarra. Surt amb uns dos anys de retard. Per als anuncis actuals es fan servir Fotocasa i idealista.',
  gl: 'En cada territorio móstrase a mediana. Para España calculamos unha media ponderada de medianas polo número de vivendas alugadas nas 15 comunidades de réxime común e Ceuta e Melilla, sen o País Vasco nin Navarra. Sae con uns dous anos de atraso. Para os anuncios actuais úsanse Fotocasa e idealista.',
  eu: 'Lurralde bakoitzean mediana erakusten da. Espainiarako, mediana-batez besteko haztatua kalkulatzen dugu alokatutako etxebizitza kopuruaren arabera, erregimen erkideko 15 erkidegoetan eta Ceutan eta Melillan, Euskadi eta Nafarroa gabe. Bi urte inguruko atzerapenarekin argitaratzen da. Gaur egungo iragarkietarako Fotocasa eta idealista erabiltzen dira.',
};
const ECV: T4 = {
  en: 'Our own calculation with microdata from the INE Living Conditions Survey, with its margin of error; a region only appears if that margin does not exceed 8 points.',
  ca: 'Càlcul propi amb les microdades de l\'Enquesta de Condicions de Vida de l\'INE, amb el seu marge d\'error; una comunitat només apareix si aquest marge no passa de 8 punts.',
  gl: 'Cálculo propio cos microdatos da Enquisa de Condicións de Vida do INE, coa súa marxe de erro; unha comunidade só aparece se esa marxe non pasa de 8 puntos.',
  eu: 'INEren Bizi Baldintzei buruzko Inkestaren mikrodatuekin egindako kalkulu propioa, bere errore-tartearekin; erkidego bat tarte hori 8 puntutik gorakoa ez bada bakarrik agertzen da.',
};
const TURIS: T4 = {
  en: 'Until August 2024 the INE looked at February and August. Since November 2024 it looks at May and November. Three months passed between August and November 2024. For a year-on-year comparison the same month and area are used.',
  ca: 'Fins a l\'agost de 2024 l\'INE observava febrer i agost. Des del novembre de 2024 observa maig i novembre. Entre l\'agost i el novembre de 2024 van passar tres mesos. Per a una comparació interanual es fa servir el mateix mes i territori.',
  gl: 'Ata agosto de 2024 o INE observaba febreiro e agosto. Desde novembro de 2024 observa maio e novembro. Entre agosto e novembro de 2024 transcorreron tres meses. Para unha comparación interanual úsase o mesmo mes e territorio.',
  eu: '2024ko abuztura arte INEk otsaila eta abuztua behatzen zituen. 2024ko azarotik maiatza eta azaroa behatzen ditu. 2024ko abuztutik azarora hiru hilabete igaro ziren. Urte arteko alderaketa egiteko hilabete eta lurralde bera erabiltzen dira.',
};
const CENSO: T4 = {
  en: 'The INE expects a frequency of 3 or 4 years. The next census has 1 January 2026 as its reference date. The 2027 calendar plans first results in May and detailed results in December; it does not specify the publication month for this variable.',
  ca: 'L\'INE estima una periodicitat de 3 o 4 anys. El proper cens té data de referència 01/01/2026. El calendari del 2027 preveu primers resultats al maig i resultats detallats al desembre; no especifica el mes de publicació d\'aquesta variable.',
  gl: 'O INE estima unha periodicidade de 3 ou 4 anos. O próximo censo ten data de referencia 01/01/2026. O calendario de 2027 prevé primeiros resultados en maio e resultados detallados en decembro; non especifica o mes de publicación desta variable.',
  eu: 'INEk 3 edo 4 urteko maiztasuna aurreikusten du. Hurrengo erroldaren erreferentzia-data 2026/01/01 da. 2027ko egutegiak lehen emaitzak maiatzean eta emaitza zehatzak abenduan aurreikusten ditu; ez du aldagai honen argitalpen-hilabetea zehazten.',
};
const IRPF: T4 = {
  en: 'Without the Basque Country or Navarre, which have their own tax: the figure for Spain is that of the rest. The statistic starts with the 2023 tax year.',
  ca: 'Sense el País Basc ni Navarra, que tenen el seu propi impost: la dada d\'Espanya és la de la resta. L\'estadística comença en l\'exercici 2023.',
  gl: 'Sen o País Vasco nin Navarra, que teñen o seu propio imposto: o dato de España é o do resto. A estatística comeza no exercicio 2023.',
  eu: 'Euskadi eta Nafarroa gabe, beren zerga propioa baitute: Espainiako datua gainerakoena da. Estatistika 2023ko ekitaldian hasten da.',
};
const ECV2: T4 = {
  en: 'It comes from the Living Conditions Survey.',
  ca: 'Surt de l\'Enquesta de Condicions de Vida.',
  gl: 'Sae da Enquisa de Condicións de Vida.',
  eu: 'Bizi Baldintzei buruzko Inkestatik ateratzen da.',
};

export default {
  "precio-alquiler": {
    en: ["Rental prices", "How much housing rents have risen compared with the previous year, using income tax return data. Available by region, province and municipality with more than 10,000 inhabitants."],
    ca: ["Preu del lloguer", "Quant ha pujat el lloguer d'habitatge respecte a l'any anterior, amb dades de les declaracions de la renda. Disponible per comunitat, província i municipi de més de 10.000 habitants."],
    gl: ["Prezo do alugueiro", "Canto subiu o alugueiro de vivenda respecto ao ano anterior, con datos das declaracións da renda. Dispoñible por comunidade, provincia e concello de máis de 10.000 habitantes."],
    eu: ["Alokairuaren prezioa", "Etxebizitzen alokairua aurreko urtearekin alderatuta zenbat igo den, errenta-aitorpenen datuekin. Erkidego, probintzia eta 10.000 biztanletik gorako udalerriko eskuragarri."],
  },
  "importe-medio-hipoteca": {
    en: ["Average amount of home mortgages", "What is lent on average in each new home mortgage signed in the month: the total amount of those mortgages divided by their number, as the INE calculates it in its press release. It is the capital lent, not the monthly payment."],
    ca: ["Import mitjà de les hipoteques sobre habitatges", "El que es presta de mitjana en cada hipoteca nova sobre un habitatge signada durant el mes: l'import total d'aquestes hipoteques dividit entre el seu nombre, com ho calcula l'INE a la seva nota de premsa. És el capital prestat, no la quota mensual."],
    gl: ["Importe medio das hipotecas sobre vivendas", "O que se presta de media en cada hipoteca nova sobre unha vivenda asinada no mes: o importe total desas hipotecas dividido entre o seu número, como o calcula o INE na súa nota de prensa. É o capital prestado, non a cota mensual."],
    eu: ["Etxebizitzen gaineko hipoteken batez besteko zenbatekoa", "Hilean sinatutako etxebizitza baten gaineko hipoteka berri bakoitzean batez beste maileguan ematen dena: hipoteka horien zenbateko osoa haien kopuruaren artean zatituta, INEk bere prentsa-oharrean kalkulatzen duen bezala. Maileguan emandako kapitala da, ez hileko kuota."],
  },
  "hipotecas-tipo-fijo": {
    en: ["Fixed-rate mortgages", "Percentage of new home mortgages signed at a fixed rate."],
    ca: ["Hipoteques a tipus fix", "Percentatge de les hipoteques noves sobre habitatges que se signen a tipus fix."],
    gl: ["Hipotecas a tipo fixo", "Porcentaxe das hipotecas novas sobre vivendas que se asinan a tipo fixo."],
    eu: ["Tasa finkoko hipotekak", "Tasa finkoan sinatzen diren etxebizitzen gaineko hipoteka berrien ehunekoa."],
  },
  "vivienda-anos-renta": {
    en: ["Years of income needed to buy a home", "How many years of gross income of a median household an average unsubsidised home costs (93.75 m² built, at the price per square metre of the Ministry of Housing's appraised value). It is an affordability indicator produced by the Banco de España since 1987: it does not say what any particular household earns or pays, but how far house prices have drifted from usual income."],
    ca: ["Anys de renda per comprar un habitatge", "Quants anys de renda bruta d'una llar mediana costa un habitatge lliure mitjà (93,75 m² construïts, al preu per metre quadrat del valor taxat del Ministeri d'Habitatge). És un indicador d'accessibilitat que elabora el Banc d'Espanya des del 1987: no diu el que guanya ni el que paga cap llar concreta, sinó quant s'ha allunyat el preu de l'habitatge de la renda habitual."],
    gl: ["Anos de renda para mercar unha vivenda", "Cantos anos de renda bruta dun fogar mediano custa unha vivenda libre media (93,75 m² construídos, ao prezo por metro cadrado do valor taxado do Ministerio de Vivenda). É un indicador de accesibilidade que elabora o Banco de España desde 1987: non di o que gaña nin o que paga ningún fogar en concreto, senón canto se afastou o prezo da vivenda da renda habitual."],
    eu: ["Etxebizitza bat erosteko errenta-urteak", "Batez besteko etxebizitza libre batek (93,75 m² eraikiak, Etxebizitza Ministerioaren tasazio-balioaren metro koadroko prezioan) etxe mediano baten errenta gordinaren zenbat urte balio dituen. Espainiako Bankuak 1987tik egiten duen eskuragarritasun-adierazlea da: ez du esaten etxe jakin batek zer irabazten edo ordaintzen duen, baizik eta etxebizitzaren prezioa ohiko errentatik zenbat urrundu den."],
  },
  "hipoteca-esfuerzo": {
    en: ["Share of income that would go on the mortgage", "What a median household buying an average home today with a standard loan for 80% of its value would pay in mortgage payments in the first year, as a percentage of its disposable income, without tax deductions. It is a theoretical calculation by the Banco de España using each quarter's house prices, interest rates and income: it shows whether buying is more or less affordable than before, not what households with an existing mortgage pay."],
    ca: ["Part de la renda que se n'aniria en la hipoteca", "El que pagaria d'hipoteca el primer any una llar mediana que compra avui un habitatge mitjà amb un préstec estàndard pel 80 % del seu valor, en percentatge de la seva renda disponible, sense comptar deduccions fiscals. És un càlcul teòric del Banc d'Espanya amb el preu de l'habitatge, els tipus d'interès i la renda de cada trimestre: serveix per veure si comprar és més o menys assequible que abans, no el que paguen les llars que ja tenen hipoteca."],
    gl: ["Parte da renda que se iría na hipoteca", "O que pagaría de hipoteca o primeiro ano un fogar mediano que merca hoxe unha vivenda media cun préstamo estándar polo 80 % do seu valor, en porcentaxe da súa renda dispoñible, sen contar deducións fiscais. É un cálculo teórico do Banco de España co prezo da vivenda, os tipos de xuro e a renda de cada trimestre: serve para ver se mercar é máis ou menos asequible ca antes, non o que pagan os fogares que xa teñen hipoteca."],
    eu: ["Hipotekan joango litzatekeen errentaren zatia", "Gaur batez besteko etxebizitza bat bere balioaren % 80rako mailegu estandar batekin erosten duen etxe mediano batek lehen urtean hipotekagatik ordainduko lukeena, bere errenta erabilgarriaren ehunekotan, zerga-kenkariak kontatu gabe. Espainiako Bankuaren kalkulu teorikoa da, hiruhileko bakoitzeko etxebizitzaren prezioarekin, interes-tasekin eta errentarekin: erostea lehen baino eskuragarriagoa ala ez den ikusteko balio du, ez dagoeneko hipoteka duten etxeek zer ordaintzen duten."],
  },
  "alquiler-rentabilidad-bruta": {
    en: ["Gross rental yield", "What renting out a home yields per year, as a percentage of its price: rents collected over the last twelve months divided by the value of the home, before taxes, expenses and empty periods. It is produced by the Banco de España with the INE CPI rent and the Ministry of Housing's appraised value, so it tracks rents in force, not those of advertised flats. By province, the one derived from what is declared in income tax (rentabilidad-alquiler-irpf)."],
    ca: ["Rendibilitat bruta del lloguer", "El que rendeix l'any llogar un habitatge, en percentatge del seu preu: els lloguers cobrats en els darrers dotze mesos dividits pel valor de l'habitatge, abans d'impostos, despeses i períodes buits. L'elabora el Banc d'Espanya amb el lloguer de l'IPC de l'INE i el valor taxat del Ministeri d'Habitatge, de manera que segueix l'evolució dels lloguers en vigor, no la dels pisos anunciats. Per província, la que surt del que es declara a l'IRPF (rentabilidad-alquiler-irpf)."],
    gl: ["Rendibilidade bruta do alugueiro", "O que rende ao ano alugar unha vivenda, en porcentaxe do seu prezo: os alugueiros cobrados nos últimos doce meses divididos polo valor da vivenda, antes de impostos, gastos e períodos baleiros. Elabóraa o Banco de España co alugueiro do IPC do INE e o valor taxado do Ministerio de Vivenda, así que segue a evolución dos alugueiros en vigor, non a dos pisos anunciados. Por provincia, a que sae do declarado no IRPF (rentabilidad-alquiler-irpf)."],
    eu: ["Alokairuaren errentagarritasun gordina", "Etxebizitza bat alokatzeak urtean ematen duena, bere prezioaren ehunekotan: azken hamabi hilabeteetan kobratutako alokairuak etxebizitzaren balioaren artean, zergen, gastuen eta aldi hutsen aurretik. Espainiako Bankuak egiten du INEren KPIko alokairuarekin eta Etxebizitza Ministerioaren tasazio-balioarekin; beraz, indarrean dauden alokairuen bilakaera jarraitzen du, ez iragarritako pisuena. Probintziaka, PFEZean aitortutakotik ateratzen dena (rentabilidad-alquiler-irpf)."],
  },
  "hipotecas-morosidad": {
    en: ["Non-performing household mortgages", "Share of the credit banks have given households to buy a home that is classed as doubtful (unpaid for more than 90 days or unlikely to be repaid), as a percentage of all that credit. Calculated by the Banco de España from the statements institutions send it."],
    ca: ["Morositat de les hipoteques de les llars", "Part del crèdit que els bancs han donat a les llars per comprar habitatge que està qualificada com a dubtosa (impagada més de 90 dies o amb dubtes sobre el cobrament), en percentatge de tot aquest crèdit. La calcula el Banc d'Espanya amb els estats que li envien les entitats."],
    gl: ["Morosidade das hipotecas dos fogares", "Parte do crédito que os bancos lles deron aos fogares para mercar vivenda que está cualificada como dubidosa (impagada máis de 90 días ou con dúbidas sobre o seu cobramento), en porcentaxe de todo ese crédito. Calcúlaa o Banco de España cos estados que lle envían as entidades."],
    eu: ["Etxeen hipoteken berankortasuna", "Bankuek etxeei etxebizitza erosteko emandako kredituaren zati zalantzagarria (90 egun baino gehiago ordaindu gabe edo kobratzeko zalantzekin), kreditu horren guztiaren ehunekotan. Espainiako Bankuak kalkulatzen du erakundeek bidaltzen dizkioten egoeren bidez."],
  },
  "ejecuciones-hipotecarias": {
    en: ["Mortgage foreclosures on primary homes", "Certificates of the start of mortgage foreclosure entered in the land registries on primary homes of individuals. They measure the start of the procedure. The INE and the CGPJ do not link these certificates to repossessions case by case."],
    ca: ["Execucions hipotecàries sobre habitatge habitual", "Certificacions d'inici d'execució hipotecària inscrites als registres de la propietat sobre habitatges habituals de persones físiques. Mesuren l'inici del procediment. L'INE i el CGPJ no enllacen aquestes certificacions amb els lliuraments de possessió cas per cas."],
    gl: ["Execucións hipotecarias sobre vivenda habitual", "Certificacións de inicio de execución hipotecaria inscritas nos rexistros da propiedade sobre vivendas habituais de persoas físicas. Miden o inicio do procedemento. O INE e o CGPJ non ligan estas certificacións coas entregas de posesión caso a caso."],
    eu: ["Ohiko etxebizitzaren gaineko hipoteka-betearazpenak", "Pertsona fisikoen ohiko etxebizitzen gainean jabetza-erregistroetan inskribatutako hipoteka-betearazpenaren hasiera-ziurtagiriak. Prozeduraren hasiera neurtzen dute. INEk eta BJKNk ez dituzte ziurtagiri horiek kasuz kasu jabetza-entregekin lotzen."],
  },
  "alquiler-piso-fotocasa": {
    en: ["Rent of an 80 m² flat (according to the Fotocasa Real Estate Index)", "What Fotocasa listings ask on average for a standard 80 square metre flat, in euros per month: the price per square metre of the Fotocasa Real Estate Index multiplied by 80. Fotocasa publishes this figure for Spain and the regions; for provinces and municipalities it is the same calculation. It is not official data, nor what is signed in the contract. It is ¿Cómo va España?'s rent reference."],
    ca: ["Lloguer d'un pis de 80 m² (segons l'Índex Immobiliari Fotocasa)", "El que demanen de mitjana els anuncis de Fotocasa per un pis estàndard de 80 metres quadrats, en euros al mes: el preu per metre quadrat de l'Índex Immobiliari Fotocasa multiplicat per 80. Fotocasa publica aquesta xifra per a Espanya i les comunitats; per a províncies i municipis és el mateix càlcul. No és una dada oficial ni el que se signa al contracte. És la referència de ¿Cómo va España? per al lloguer."],
    gl: ["Alugueiro dun piso de 80 m² (segundo o Índice Inmobiliario Fotocasa)", "O que piden de media os anuncios de Fotocasa por un piso estándar de 80 metros cadrados, en euros ao mes: o prezo por metro cadrado do Índice Inmobiliario Fotocasa multiplicado por 80. Fotocasa publica esta cifra para España e as comunidades; para provincias e concellos é o mesmo cálculo. Non é un dato oficial nin o que se asina no contrato. É a referencia de ¿Cómo va España? para o alugueiro."],
    eu: ["80 m²-ko pisu baten alokairua (Fotocasa Higiezinen Indizearen arabera)", "Fotocasako iragarkiek 80 metro koadroko pisu estandar batengatik batez beste eskatzen dutena, eurotan hilean: Fotocasa Higiezinen Indizearen metro koadroko prezioa bider 80. Fotocasak zifra hau Espainiarako eta erkidegoetarako argitaratzen du; probintzia eta udalerrietarako kalkulu bera da. Ez da datu ofiziala, ezta kontratuan sinatzen dena ere. ¿Cómo va España?-ren alokairuaren erreferentzia da."],
  },
  "alquiler-piso-idealista": {
    en: ["Rent of an 80 m² flat (idealista)", "What idealista listings ask on average for an 80 square metre flat, in euros per month: its price per square metre multiplied by 80, the same calculation Fotocasa makes. idealista has its own method and does not match Fotocasa. It is not official data; the figures are copied by hand from its monthly report."],
    ca: ["Lloguer d'un pis de 80 m² (idealista)", "El que demanen de mitjana els anuncis d'idealista per un pis de 80 metres quadrats, en euros al mes: el seu preu per metre quadrat multiplicat per 80, el mateix càlcul que fa Fotocasa. idealista té el seu propi mètode i no coincideix amb Fotocasa. No és una dada oficial; les xifres es copien a mà del seu informe mensual."],
    gl: ["Alugueiro dun piso de 80 m² (idealista)", "O que piden de media os anuncios de idealista por un piso de 80 metros cadrados, en euros ao mes: o seu prezo por metro cadrado multiplicado por 80, o mesmo cálculo que fai Fotocasa. idealista ten o seu propio método e non coincide con Fotocasa. Non é un dato oficial; as cifras cópianse a man do seu informe mensual."],
    eu: ["80 m²-ko pisu baten alokairua (idealista)", "idealistako iragarkiek 80 metro koadroko pisu batengatik batez beste eskatzen dutena, eurotan hilean: bere metro koadroko prezioa bider 80, Fotocasak egiten duen kalkulu bera. idealistak bere metodoa du eta ez dator bat Fotocasarekin. Ez da datu ofiziala; zifrak eskuz kopiatzen dira bere hileko txostenetik."],
  },
  "alquiler-idealista": {
    en: ["Advertised rent (idealista)", "Average rent asked in idealista listings, in euros per square metre per month, with its own method (it does not match Fotocasa). It is not official data. The figures are copied by hand from its monthly report, because idealista does not allow it to be downloaded automatically; since July 2026 it uses a new methodology."],
    ca: ["Lloguer anunciat (idealista)", "Preu mitjà del lloguer que demanen els anuncis d'idealista, en euros per metre quadrat al mes, amb el seu propi mètode (no coincideix amb Fotocasa). No és una dada oficial. Les xifres es copien a mà del seu informe mensual, perquè idealista no autoritza a descarregar-lo de manera automàtica; des del juliol de 2026 fa servir una metodologia nova."],
    gl: ["Alugueiro anunciado (idealista)", "Prezo medio do alugueiro que piden os anuncios de idealista, en euros por metro cadrado ao mes, co seu propio método (non coincide con Fotocasa). Non é un dato oficial. As cifras cópianse a man do seu informe mensual, porque idealista non autoriza descargalo de forma automática; desde xullo de 2026 usa unha metodoloxía nova."],
    eu: ["Iragarritako alokairua (idealista)", "idealistako iragarkiek eskatzen duten alokairuaren batez besteko prezioa, eurotan metro koadroko hilean, bere metodoarekin (ez dator bat Fotocasarekin). Ez da datu ofiziala. Zifrak eskuz kopiatzen dira bere hileko txostenetik, idealistak ez baitu baimentzen automatikoki deskargatzea; 2026ko uztailetik metodologia berria erabiltzen du."],
  },
  "alquiler-medio": {
    en: ["Monthly rent in contracts (official, SERPAVI)", `Monthly rent of flats according to income tax returns. ${SERPAVI.en}`],
    ca: ["Lloguer mensual dels contractes (oficial, SERPAVI)", `Lloguer mensual de pisos segons les declaracions de la renda. ${SERPAVI.ca}`],
    gl: ["Alugueiro mensual dos contratos (oficial, SERPAVI)", `Alugueiro mensual de pisos segundo as declaracións da renda. ${SERPAVI.gl}`],
    eu: ["Kontratuetako hileko alokairua (ofiziala, SERPAVI)", `Pisuen hileko alokairua, errenta-aitorpenen arabera. ${SERPAVI.eu}`],
  },
  "alquiler-m2": {
    en: ["Rent per square metre in contracts (official, SERPAVI)", `Monthly rent per square metre of flats according to income tax returns. ${SERPAVI.en}`],
    ca: ["Lloguer per metre quadrat dels contractes (oficial, SERPAVI)", `Lloguer mensual per metre quadrat de pisos segons les declaracions de la renda. ${SERPAVI.ca}`],
    gl: ["Alugueiro por metro cadrado dos contratos (oficial, SERPAVI)", `Alugueiro mensual por metro cadrado de pisos segundo as declaracións da renda. ${SERPAVI.gl}`],
    eu: ["Kontratuetako alokairua metro koadroko (ofiziala, SERPAVI)", `Pisuen metro koadroko hileko alokairua, errenta-aitorpenen arabera. ${SERPAVI.eu}`],
  },
  "alquiler-indice": {
    en: ["Rent index", "Level of rental prices relative to 2015, which equals 100. A value of 120 means 20% more expensive than in 2015."],
    ca: ["Índex del lloguer", "Nivell del preu del lloguer respecte al 2015, que val 100. Un 120 vol dir un 20 % més car que el 2015."],
    gl: ["Índice do alugueiro", "Nivel do prezo do alugueiro respecto a 2015, que vale 100. Un 120 significa un 20 % máis caro que en 2015."],
    eu: ["Alokairuaren indizea", "Alokairuaren prezio-maila 2015ekin alderatuta, 100 balio duena. 120k esan nahi du 2015ean baino % 20 garestiagoa dela."],
  },
  "precio-vivienda-m2": {
    en: ["House price per square metre", "Average price per square metre of unsubsidised homes according to appraisals. By region and province, and in municipalities with more than 25,000 inhabitants and enough appraisals."],
    ca: ["Preu de l'habitatge per metre quadrat", "Preu mitjà per metre quadrat dels habitatges lliures segons les taxacions. Per comunitat i província, i als municipis de més de 25.000 habitants amb prou taxacions."],
    gl: ["Prezo da vivenda por metro cadrado", "Prezo medio por metro cadrado das vivendas libres segundo as taxacións. Por comunidade e provincia, e nos concellos de máis de 25.000 habitantes con suficientes taxacións."],
    eu: ["Etxebizitzaren prezioa metro koadroko", "Etxebizitza libreen metro koadroko batez besteko prezioa, tasazioen arabera. Erkidego eta probintziaka, eta tasazio nahikoak dituzten 25.000 biztanletik gorako udalerrietan."],
  },
  "transacciones-vivienda": {
    en: ["Home sales in each municipality", "Homes sold in the quarter according to deeds signed before a notary, new and second-hand, unsubsidised and subsidised. It is the only official sales statistic that reaches every municipality. It does not match INE sales, which count those entered in the land registry each month."],
    ca: ["Compravendes d'habitatge a cada municipi", "Habitatges venuts durant el trimestre segons les escriptures signades davant notari, nous i de segona mà, lliures i protegits. És l'única estadística oficial de compravendes que arriba a cada municipi. No coincideix amb les compravendes de l'INE, que compten les inscrites al registre de la propietat cada mes."],
    gl: ["Compravendas de vivenda en cada concello", "Vivendas vendidas no trimestre segundo as escrituras asinadas ante notario, novas e de segunda man, libres e protexidas. É a única estatística oficial de compravendas que chega a cada concello. Non coincide coas compravendas do INE, que contan as inscritas no rexistro da propiedade cada mes."],
    eu: ["Etxebizitzen salerosketak udalerri bakoitzean", "Hiruhilekoan saldutako etxebizitzak, notarioaren aurrean sinatutako eskrituren arabera, berriak eta bigarren eskukoak, libreak eta babestuak. Udalerri bakoitzera iristen den salerosketen estatistika ofizial bakarra da. Ez dator bat INEren salerosketekin, hilero jabetza-erregistroan inskribatutakoak zenbatzen baititu."],
  },
  "precio-compraventa-vivienda": {
    en: ["Average sale price of a home", "What was paid on average for a home in the year according to sale deeds signed before a notary, flats and houses, new and used. For Spain and municipalities with more than 20,000 inhabitants. It is the price in the deed, not the asking price or the appraised value."],
    ca: ["Preu mitjà de compravenda d'un habitatge", "El que es va pagar de mitjana per un habitatge durant l'any segons les escriptures de compravenda signades davant notari, pisos i cases, nous i usats. Per a Espanya i per als municipis de més de 20.000 habitants. És el preu escripturat, no el dels anuncis ni el valor de taxació."],
    gl: ["Prezo medio de compravenda dunha vivenda", "O que se pagou de media por unha vivenda no ano segundo as escrituras de compravenda asinadas ante notario, pisos e casas, novas e usadas. Para España e para os concellos de máis de 20.000 habitantes. É o prezo escriturado, non o dos anuncios nin o valor de taxación."],
    eu: ["Etxebizitza baten batez besteko salerosketa-prezioa", "Urtean etxebizitza batengatik batez beste ordaindu zena, notarioaren aurrean sinatutako salerosketa-eskrituren arabera, pisuak eta etxeak, berriak eta erabiliak. Espainiarako eta 20.000 biztanletik gorako udalerrietarako. Eskrituran jasotako prezioa da, ez iragarkietakoa ezta tasazio-balioa ere."],
  },
  "precio-compraventa-vivienda-m2": {
    en: ["Sale price of housing per square metre", "What was paid on average per square metre of housing in the year according to sale deeds signed before a notary. For Spain and municipalities with more than 20,000 inhabitants. It is not the Ministry of Housing's appraised value, which comes from appraisals."],
    ca: ["Preu de compravenda de l'habitatge per metre quadrat", "El que es va pagar de mitjana per metre quadrat d'habitatge durant l'any segons les escriptures de compravenda signades davant notari. Per a Espanya i per als municipis de més de 20.000 habitants. No és el valor taxat del Ministeri d'Habitatge, que surt de les taxacions."],
    gl: ["Prezo de compravenda da vivenda por metro cadrado", "O que se pagou de media por metro cadrado de vivenda no ano segundo as escrituras de compravenda asinadas ante notario. Para España e para os concellos de máis de 20.000 habitantes. Non é o valor taxado do Ministerio de Vivenda, que sae das taxacións."],
    eu: ["Etxebizitzaren salerosketa-prezioa metro koadroko", "Urtean etxebizitzaren metro koadro bakoitzeko batez beste ordaindu zena, notarioaren aurrean sinatutako salerosketa-eskrituren arabera. Espainiarako eta 20.000 biztanletik gorako udalerrietarako. Ez da Etxebizitza Ministerioaren tasazio-balioa, tasazioetatik ateratzen baita."],
  },
  "visados-obra-nueva": {
    en: ["New homes approved (building permits)", "New-build homes that receive the quantity surveyors' approval (visado) each month. It anticipates how much housing is going to be built. By region and province, from the same bulletin (without Ceuta or Melilla, which have no table of their own)."],
    ca: ["Habitatges nous visats", "Habitatges d'obra nova que reben el visat dels aparelladors cada mes. Avança quant habitatge es construirà. Per comunitat i província, del mateix butlletí (sense Ceuta ni Melilla, que no tenen quadre propi)."],
    gl: ["Vivendas novas visadas", "Vivendas de obra nova que reciben o visado dos aparelladores cada mes. Adianta canta vivenda se vai construír. Por comunidade e provincia, do mesmo boletín (sen Ceuta nin Melilla, que non teñen cadro propio)."],
    eu: ["Bisatutako etxebizitza berriak", "Hilero aparejadoreen bisatua jasotzen duten obra berriko etxebizitzak. Zenbat etxebizitza eraikiko den aurreratzen du. Erkidego eta probintziaka, buletin beretik (Ceuta eta Melilla gabe, ez baitute taula propiorik)."],
  },
  "viviendas-terminadas": {
    en: ["Homes completed", "Homes that receive the certificate of completion each month: those that finish being built, unsubsidised and subsidised, by all developers. New-build permits measure what is going to be built; this measures what is finished."],
    ca: ["Habitatges acabats", "Habitatges que reben el certificat de final d'obra cada mes: els que s'acaben de construir, lliures i protegits, de tots els promotors. Els visats d'obra nova mesuren el que es construirà; això, el que s'acaba."],
    gl: ["Vivendas rematadas", "Vivendas que reciben o certificado de fin de obra cada mes: as que se rematan de construír, libres e protexidas, de todos os promotores. Os visados de obra nova miden o que se vai construír; isto, o que se remata."],
    eu: ["Amaitutako etxebizitzak", "Hilero obra-amaierako ziurtagiria jasotzen duten etxebizitzak: eraikitzen amaitzen direnak, libreak eta babestuak, sustatzaile guztienak. Obra berriko bisatuek eraikiko dena neurtzen dute; honek, amaitzen dena."],
  },
  "jovenes-con-sus-padres": {
    en: ["Young people living with their parents", "People aged 18 to 34 living in their parents' home (or that of one of them), according to the Living Conditions Survey."],
    ca: ["Joves que viuen amb els pares", "Persones de 18 a 34 anys que viuen a casa dels pares (o d'un d'ells), segons l'Enquesta de Condicions de Vida."],
    gl: ["Mozos que viven cos seus pais", "Persoas de 18 a 34 anos que viven na casa dos seus pais (ou dun deles), segundo a Enquisa de Condicións de Vida."],
    eu: ["Gurasoekin bizi diren gazteak", "Gurasoen etxean (edo haietako baten etxean) bizi diren 18 eta 34 urte arteko pertsonak, Bizi Baldintzei buruzko Inkestaren arabera."],
  },
  "alquiler-esfuerzo": {
    en: ["Share of income spent on rent", "What a household renting at market price pays in rent, as a percentage of its disposable income: it is the middle value when households are ranked by that percentage (median). Disposable income is that of the whole household (wages of all members, pensions, benefits and aid) after taxes, not one person's wage; and rent is what tenants pay today, many with old contracts, not that of a flat advertised now. That is why it comes out lower than studies comparing listing prices with a salary. It only counts rent, without utilities. Income is that of the year before the survey. It is our own calculation with microdata from the INE Living Conditions Survey: each figure has its margin of error, and a region only appears if that margin does not exceed 8 points."],
    ca: ["Part de la renda que se'n va en el lloguer", "El que paga de lloguer una llar que lloga a preu de mercat, en percentatge de la seva renda disponible: és el valor central quan s'ordenen les llars segons aquest percentatge (mediana). La renda disponible és la de tota la llar (sous de tots els membres, pensions, prestacions i ajudes) després d'impostos, no el sou d'una persona; i el lloguer és el que paguen avui els inquilins, molts amb contractes antics, no el d'un pis anunciat ara. Per això surt per sota dels estudis que comparen el preu dels anuncis amb un salari. Només compta el lloguer, sense subministraments. La renda és la de l'any anterior a l'enquesta. És un càlcul propi amb les microdades de l'Enquesta de Condicions de Vida de l'INE: cada xifra porta el seu marge d'error, i una comunitat només apareix si aquest marge no passa de 8 punts."],
    gl: ["Parte da renda que se vai no alugueiro", "O que paga de alugueiro un fogar que aluga a prezo de mercado, en porcentaxe da súa renda dispoñible: é o valor central ao ordenar os fogares segundo esa porcentaxe (mediana). A renda dispoñible é a de todo o fogar (soldos de todos os seus membros, pensións, prestacións e axudas) despois de impostos, non o soldo dunha persoa; e o alugueiro é o que pagan hoxe os inquilinos, moitos con contratos antigos, non o dun piso anunciado agora. Por iso sae por baixo dos estudos que comparan o prezo dos anuncios cun salario. Só conta o alugueiro, sen subministracións. A renda é a do ano anterior á enquisa. É un cálculo propio cos microdatos da Enquisa de Condicións de Vida do INE: cada cifra leva a súa marxe de erro, e unha comunidade só aparece se esa marxe non pasa de 8 puntos."],
    eu: ["Alokairuan joaten den errentaren zatia", "Merkatu-prezioan alokatzen duen etxe batek alokairuagatik ordaintzen duena, bere errenta erabilgarriaren ehunekotan: etxeak ehuneko horren arabera ordenatzean erdiko balioa da (mediana). Errenta erabilgarria etxe osoarena da (kide guztien soldatak, pentsioak, prestazioak eta laguntzak) zergen ondoren, ez pertsona baten soldata; eta alokairua maizterrek gaur ordaintzen dutena da, asko kontratu zaharrekin, ez orain iragarritako pisu batena. Horregatik ateratzen da iragarkien prezioa soldata batekin alderatzen duten azterketen azpitik. Alokairua bakarrik zenbatzen du, hornidurak gabe. Errenta inkestaren aurreko urtekoa da. INEren Bizi Baldintzei buruzko Inkestaren mikrodatuekin egindako kalkulu propioa da: zifra bakoitzak bere errore-tartea du, eta erkidego bat tarte hori 8 puntutik gorakoa ez bada bakarrik agertzen da."],
  },
  "alquiler-sobrecarga": {
    en: ["People renting at market price whose household spends more than 40% of its disposable income on housing", "People renting at market price in households whose housing costs (rent, community fees and utilities, minus aid) exceed 40% of their disposable income. People (RB050) with declared housing costs are weighted. «Not recorded» and «Not applicable» are excluded. Eurostat definition, which gives the figure only for Spain as a whole; here it comes from microdata of the INE Living Conditions Survey, with its margin of error, and a region only appears if that margin does not exceed 8 points."],
    ca: ["Persones en lloguer de mercat la llar de les quals destina més del 40 % de la renda disponible a l'habitatge", "Persones que viuen de lloguer a preu de mercat en llars les despeses d'habitatge de les quals (lloguer, comunitat i subministraments, menys les ajudes) passen del 40 % de la renda disponible. Es ponderen les persones (RB050) amb despesa d'habitatge declarada. S'exclouen «No consta» i «No aplicable». Definició d'Eurostat, que dona la xifra només per a tota Espanya; aquí surt de les microdades de l'Enquesta de Condicions de Vida de l'INE, amb el seu marge d'error, i una comunitat només apareix si aquest marge no passa de 8 punts."],
    gl: ["Persoas en alugueiro de mercado cuxo fogar destina máis do 40 % da súa renda dispoñible á vivenda", "Persoas que viven de alugueiro a prezo de mercado en fogares cuxos gastos de vivenda (alugueiro, comunidade e subministracións, menos as axudas) pasan do 40 % da súa renda dispoñible. Pondéranse as persoas (RB050) con gasto de vivenda declarado. Exclúense «Non consta» e «Non aplicable». Definición de Eurostat, que dá a cifra só para toda España; aquí sae dos microdatos da Enquisa de Condicións de Vida do INE, coa súa marxe de erro, e unha comunidade só aparece se esa marxe non pasa de 8 puntos."],
    eu: ["Etxebizitzan errenta erabilgarriaren % 40 baino gehiago gastatzen duen etxean merkatuko alokairuan bizi diren pertsonak", "Etxebizitza-gastuak (alokairua, komunitatea eta hornidurak, laguntzak kenduta) errenta erabilgarriaren % 40tik gorakoak dituzten etxeetan merkatu-prezioan alokairuan bizi diren pertsonak. Etxebizitza-gastua aitortu duten pertsonak (RB050) haztatzen dira. «Ez dago jasota» eta «Ez da aplikagarria» kanpoan uzten dira. Eurostaten definizioa, zifra Espainia osorako bakarrik ematen duena; hemen INEren Bizi Baldintzei buruzko Inkestaren mikrodatuetatik ateratzen da, bere errore-tartearekin, eta erkidego bat tarte hori 8 puntutik gorakoa ez bada bakarrik agertzen da."],
  },
  "alquiler-riesgo-pobreza": {
    en: ["Tenants at risk of poverty", "People renting at market price with an income below the poverty threshold (60% of Spain's median). Our own calculation with microdata from the INE Living Conditions Survey, with its margin of error. It is not given by region: with the survey sample, the margin exceeds 8 points in almost all of them."],
    ca: ["Inquilins en risc de pobresa", "Persones que viuen de lloguer a preu de mercat amb una renda per sota del llindar de pobresa (el 60 % de la mediana d'Espanya). Càlcul propi amb les microdades de l'Enquesta de Condicions de Vida de l'INE, amb el seu marge d'error. No es dona per comunitats: amb la mostra de l'enquesta, el marge passa de 8 punts en gairebé totes."],
    gl: ["Inquilinos en risco de pobreza", "Persoas que viven de alugueiro a prezo de mercado cunha renda por baixo do limiar de pobreza (o 60 % da mediana de España). Cálculo propio cos microdatos da Enquisa de Condicións de Vida do INE, coa súa marxe de erro. Non se dá por comunidades: coa mostra da enquisa, a marxe pasa de 8 puntos en case todas."],
    eu: ["Pobrezia-arriskuan dauden maizterrak", "Merkatu-prezioan alokairuan bizi diren eta pobrezia-atalasetik (Espainiako medianaren % 60) beherako errenta duten pertsonak. INEren Bizi Baldintzei buruzko Inkestaren mikrodatuekin egindako kalkulu propioa, bere errore-tartearekin. Ez da erkidegoka ematen: inkestaren laginarekin, tarteak 8 puntu gainditzen ditu ia guztietan."],
  },
  "alquiler-retrasos": {
    en: ["Households that have fallen behind on rent", `Households renting at market price that have at some point fallen behind on rent in the last 12 months because they could not pay it. Households (DB090) with a valid answer are weighted. «Not recorded» and «Not applicable» are excluded. ${ECV.en}`],
    ca: ["Llars que s'han endarrerit a pagar el lloguer", `Llars que lloguen a preu de mercat i s'han endarrerit alguna vegada en el pagament del lloguer en els darrers 12 mesos per no poder pagar-lo. Es ponderen les llars (DB090) amb resposta vàlida. S'exclouen «No consta» i «No aplicable». ${ECV.ca}`],
    gl: ["Fogares que se atrasaron en pagar o alugueiro", `Fogares que alugan a prezo de mercado e se atrasaron algunha vez no pagamento do alugueiro nos últimos 12 meses por non poder pagalo. Pondéranse os fogares (DB090) con resposta válida. Exclúense «Non consta» e «Non aplicable». ${ECV.gl}`],
    eu: ["Alokairua ordaintzen atzeratu diren etxeak", `Merkatu-prezioan alokatzen duten eta azken 12 hilabeteetan alokairua ordaintzen noizbait atzeratu diren etxeak, ordaindu ezin zutelako. Erantzun baliozkoa duten etxeak (DB090) haztatzen dira. «Ez dago jasota» eta «Ez da aplikagarria» kanpoan uzten dira. ${ECV.eu}`],
  },
  "desahucios": {
    en: ["Evictions carried out", "Evictions carried out and handovers of possession of property recorded by the courts each quarter. The statistic of requests received by the common services counts assignments and has a different coverage."],
    ca: ["Desnonaments practicats", "Llançaments practicats i lliuraments de possessió d'immobles registrats pels jutjats cada trimestre. L'estadística de sol·licituds rebudes pels serveis comuns compta encàrrecs i té una altra cobertura."],
    gl: ["Desafiuzamentos practicados", "Lanzamentos practicados e entregas de posesión de inmobles rexistrados polos xulgados cada trimestre. A estatística de solicitudes recibidas polos servizos comúns conta encargos e ten outra cobertura."],
    eu: ["Egindako etxegabetzeak", "Epaitegiek hiruhilekoero erregistratutako etxegabetzeak eta higiezinen jabetza-entregak. Zerbitzu komunek jasotako eskaeren estatistikak enkarguak zenbatzen ditu eta beste estaldura bat du."],
  },
  "desahucios-alquiler": {
    en: ["Evictions under the Urban Leases Act (LAU)", "Evictions carried out and handovers of possession in proceedings under the Urban Leases Act (LAU). The classification identifies the procedure, without detailing the reason for the eviction."],
    ca: ["Llançaments derivats de la LAU", "Llançaments practicats i lliuraments de possessió en procediments derivats de la Llei d'Arrendaments Urbans (LAU). La classificació identifica el procediment, sense detallar el motiu del desnonament."],
    gl: ["Lanzamentos derivados da LAU", "Lanzamentos practicados e entregas de posesión en procedementos derivados da Lei de Arrendamentos Urbanos (LAU). A clasificación identifica o procedemento, sen detallar o motivo do desafiuzamento."],
    eu: ["HHLtik eratorritako etxegabetzeak", "Hiri Errentamenduen Legetik (HHL) eratorritako prozeduretan egindako etxegabetzeak eta jabetza-entregak. Sailkapenak prozedura identifikatzen du, etxegabetzearen arrazoia zehaztu gabe."],
  },
  "desahucios-hipoteca": {
    en: ["Evictions after mortgage foreclosure", "Evictions carried out each quarter following a mortgage foreclosure."],
    ca: ["Desnonaments per execució hipotecària", "Llançaments practicats cada trimestre després d'una execució hipotecària."],
    gl: ["Desafiuzamentos por execución hipotecaria", "Lanzamentos practicados cada trimestre tras unha execución hipotecaria."],
    eu: ["Hipoteka-betearazpenagatiko etxegabetzeak", "Hipoteka-betearazpen baten ondoren hiruhilekoero egindako etxegabetzeak."],
  },
  "ocupacion-ilegal-juicios": {
    en: ["Lawsuits over illegal occupation of homes", "Summary possession proceedings over illegal occupation of homes filed each quarter in the courts. It is the fast civil route created in 2018; it does not include criminal complaints for usurpation."],
    ca: ["Judicis per ocupació il·legal d'habitatges", "Judicis verbals possessoris per ocupació il·legal d'habitatges presentats cada trimestre als jutjats. És la via civil ràpida creada el 2018; no inclou les denúncies penals per usurpació."],
    gl: ["Xuízos por ocupación ilegal de vivendas", "Xuízos verbais posesorios por ocupación ilegal de vivendas presentados cada trimestre nos xulgados. É a vía civil rápida creada en 2018; non inclúe as denuncias penais por usurpación."],
    eu: ["Etxebizitzen legez kanpoko okupazioagatiko epaiketak", "Etxebizitzen legez kanpoko okupazioagatik hiruhilekoero epaitegietan aurkeztutako hitzezko epaiketa posesorioak. 2018an sortutako bide zibil azkarra da; ez ditu usurpazioagatiko salaketa penalak barne hartzen."],
  },
  "usurpaciones": {
    en: ["Trespass and squatting of property", "Offences known to the police each year for trespass of a dwelling or home and for usurpation of property (what is usually called illegal occupation or squatting, «okupación»). It counts reports and interventions, not homes occupied at a given time, and includes premises, warehouses and plots. It adds up all police forces."],
    ca: ["Allanaments i usurpacions d'immobles", "Fets coneguts per la policia cada any per allanament de morada o de domicili i per usurpació d'immobles (el que se sol anomenar ocupació il·legal o «okupació»). Compta denúncies i intervencions, no habitatges ocupats en un moment donat, i inclou locals, naus i solars. Suma tots els cossos de policia."],
    gl: ["Allanamentos e usurpacións de inmobles", "Feitos coñecidos pola policía cada ano por allanamento de morada ou de domicilio e por usurpación de inmobles (o que se adoita chamar ocupación ilegal ou «okupación»). Conta denuncias e intervencións, non vivendas ocupadas nun momento dado, e inclúe locais, naves e soares. Suma todos os corpos de policía."],
    eu: ["Higiezinen bizilekua urratzeak eta usurpazioak", "Poliziak urtero ezagututako egitateak, bizilekua edo egoitza urratzeagatik eta higiezinak usurpatzeagatik (normalean legez kanpoko okupazioa edo «okupazioa» deitzen dena). Salaketak eta esku-hartzeak zenbatzen ditu, ez une jakin batean okupatutako etxebizitzak, eta lokalak, pabiloiak eta orubeak barne hartzen ditu. Polizia-kidego guztiak batzen ditu."],
  },
  "poblacion-alquiler": {
    en: ["Population living in rented housing", "Share of the population living in a rented home, at market or reduced price (social rent or old protected rent), or provided free."],
    ca: ["Població que viu de lloguer", "Part de la població que viu en un habitatge llogat, a preu de mercat o a preu reduït (lloguer social o renda antiga), o cedit."],
    gl: ["Poboación que vive de alugueiro", "Parte da poboación que vive nunha vivenda alugada, a prezo de mercado ou a prezo reducido (alugueiro social ou renda antiga), ou cedida."],
    eu: ["Alokairuan bizi den biztanleria", "Alokatutako etxebizitza batean bizi den biztanleriaren zatia, merkatu-prezioan edo prezio murriztuan (alokairu soziala edo errenta zaharra), edo lagata."],
  },
  "poblacion-alquiler-mercado": {
    en: ["Population renting at market price", "Share of the population paying rent at market price. It does not include social rent, old protected rent or homes provided free."],
    ca: ["Població que viu de lloguer a preu de mercat", "Part de la població que paga un lloguer a preu de mercat. No inclou el lloguer social, la renda antiga ni els habitatges cedits."],
    gl: ["Poboación que vive de alugueiro a prezo de mercado", "Parte da poboación que paga un alugueiro a prezo de mercado. Non inclúe o alugueiro social, a renda antiga nin as vivendas cedidas."],
    eu: ["Merkatu-prezioan alokairuan bizi den biztanleria", "Merkatu-prezioan alokairua ordaintzen duen biztanleriaren zatia. Ez ditu alokairu soziala, errenta zaharra eta lagatako etxebizitzak barne hartzen."],
  },
  "alquiler-extranjeros": {
    en: ["Foreign nationals living in rented housing", `Percentage of residents over 18 with foreign nationality who live in a rented home (at market or reduced price) or one provided free. ${ECV2.en}`],
    ca: ["Estrangers que viuen de lloguer", `Percentatge dels residents majors de 18 anys amb nacionalitat estrangera que viuen en un habitatge llogat (a preu de mercat o reduït) o cedit. ${ECV2.ca}`],
    gl: ["Estranxeiros que viven de alugueiro", `Porcentaxe dos residentes maiores de 18 anos con nacionalidade estranxeira que viven nunha vivenda alugada (a prezo de mercado ou reducido) ou cedida. ${ECV2.gl}`],
    eu: ["Alokairuan bizi diren atzerritarrak", `Atzerriko nazionalitatea duten 18 urtetik gorako egoiliarren artean, alokatutako (merkatu-prezioan edo murriztuan) edo lagatako etxebizitza batean bizi direnen ehunekoa. ${ECV2.eu}`],
  },
  "alquiler-nacionales": {
    en: ["Spaniards living in rented housing", "Percentage of residents over 18 with Spanish nationality who live in a rented home (at market or reduced price) or one provided free. In the EU average, each country with its own nationality."],
    ca: ["Espanyols que viuen de lloguer", "Percentatge dels residents majors de 18 anys amb nacionalitat espanyola que viuen en un habitatge llogat (a preu de mercat o reduït) o cedit. A la mitjana de la UE, cada país amb la seva pròpia nacionalitat."],
    gl: ["Españois que viven de alugueiro", "Porcentaxe dos residentes maiores de 18 anos con nacionalidade española que viven nunha vivenda alugada (a prezo de mercado ou reducido) ou cedida. Na media da UE, cada país coa súa propia nacionalidade."],
    eu: ["Alokairuan bizi diren espainiarrak", "Espainiar nazionalitatea duten 18 urtetik gorako egoiliarren artean, alokatutako (merkatu-prezioan edo murriztuan) edo lagatako etxebizitza batean bizi direnen ehunekoa. EBko batez bestekoan, herrialde bakoitza bere nazionalitatearekin."],
  },
  "viviendas-turisticas": {
    en: ["Tourist homes", `Homes for tourist use advertised on the main platforms according to the INE. ${TURIS.en}`],
    ca: ["Habitatges turístics", `Habitatges d'ús turístic anunciats a les principals plataformes segons l'INE. ${TURIS.ca}`],
    gl: ["Vivendas turísticas", `Vivendas de uso turístico anunciadas nas principais plataformas segundo o INE. ${TURIS.gl}`],
    eu: ["Etxebizitza turistikoak", `Plataforma nagusietan iragarritako erabilera turistikoko etxebizitzak, INEren arabera. ${TURIS.eu}`],
  },
  "viviendas-turisticas-pct": {
    en: ["Tourist homes as a share of all homes", `Percentage of homes in the census that are advertised as homes for tourist use. Since August 2023 the denominator uses the 2021 Census. The earlier percentage belongs to another methodological period. ${TURIS.en}`],
    ca: ["Habitatges turístics sobre el total", `Percentatge dels habitatges censats que s'anuncien com a habitatge d'ús turístic. Des de l'agost de 2023 el denominador fa servir el Cens del 2021. El percentatge anterior pertany a un altre tram metodològic. ${TURIS.ca}`],
    gl: ["Vivendas turísticas sobre o total", `Porcentaxe das vivendas censadas que se anuncian como vivenda de uso turístico. Desde agosto de 2023 o denominador utiliza o Censo de 2021. A porcentaxe anterior pertence a outro tramo metodolóxico. ${TURIS.gl}`],
    eu: ["Etxebizitza turistikoak guztizkoaren gainean", `Erabilera turistikoko etxebizitza gisa iragartzen diren erroldatutako etxebizitzen ehunekoa. 2023ko abuztutik izendatzaileak 2021eko Errolda erabiltzen du. Aurreko ehunekoa beste tarte metodologiko batekoa da. ${TURIS.eu}`],
  },
  "viviendas-vacias-pct": {
    en: ["Empty homes", `Out of every 100 homes, how many were empty according to the 2021 Census: without an electricity contract or with such low consumption that nobody is considered to live there. It does not include those used occasionally (a few days a year). The INE gives the figure for about 3,100 municipalities. ${CENSO.en}`],
    ca: ["Habitatges buits", `De cada 100 habitatges, quants eren buits segons el Cens del 2021: sense contracte de llum o amb un consum tan baix que es considera que no hi viu ningú. No inclou els d'ús esporàdic (uns quants dies l'any). L'INE dona la dada d'uns 3.100 municipis. ${CENSO.ca}`],
    gl: ["Vivendas baleiras", `De cada 100 vivendas, cantas estaban baleiras segundo o Censo de 2021: sen contrato de luz ou cun consumo tan baixo que se considera que non vive ninguén nelas. Non inclúe as de uso esporádico (uns días ao ano). O INE dá o dato duns 3.100 concellos. ${CENSO.gl}`],
    eu: ["Etxebizitza hutsak", `100 etxebizitzatik zenbat zeuden hutsik 2021eko Erroldaren arabera: argi-kontraturik gabe edo inor bizi ez dela jotzeko moduko kontsumo txikiarekin. Ez ditu noizbehinkako erabilerakoak (urtean egun batzuk) barne hartzen. INEk 3.100 udalerri inguruko datua ematen du. ${CENSO.eu}`],
  },
  "viviendas-no-principales-pct": {
    en: ["Homes that are nobody's usual residence", `Out of every 100 homes, how many were nobody's usual residence according to the 2021 Census: empty, second homes, occasional use, tourist or seasonal rentals. Provinces are the sum of their municipalities. ${CENSO.en}`],
    ca: ["Habitatges que no són residència habitual", `De cada 100 habitatges, quants no eren la residència habitual de ningú segons el Cens del 2021: buits, segones residències, d'ús esporàdic, de lloguer turístic o de temporada. Les províncies són la suma dels seus municipis. ${CENSO.ca}`],
    gl: ["Vivendas que non son residencia habitual", `De cada 100 vivendas, cantas non eran a residencia habitual de ninguén segundo o Censo de 2021: baleiras, segundas residencias, de uso esporádico, de alugueiro turístico ou de tempada. As provincias son a suma dos seus concellos. ${CENSO.gl}`],
    eu: ["Ohiko bizileku ez diren etxebizitzak", `100 etxebizitzatik zenbat ez ziren inoren ohiko bizilekua 2021eko Erroldaren arabera: hutsak, bigarren etxebizitzak, noizbehinkako erabilerakoak, alokairu turistikokoak edo denboraldikoak. Probintziak beren udalerrien batura dira. ${CENSO.eu}`],
  },
  "viviendas-alquiladas-irpf": {
    en: ["Rented homes declared in income tax", `Homes that individuals declare in their income tax as rented to be the tenant's usual residence (it does not count seasonal or tourist rentals, or homes owned by companies). ${IRPF.en}`],
    ca: ["Habitatges llogats declarats a l'IRPF", `Habitatges que els particulars declaren a la renda com a llogats perquè siguin la residència habitual de l'inquilí (no compta el lloguer de temporada ni el turístic, ni els habitatges d'empreses). ${IRPF.ca}`],
    gl: ["Vivendas alugadas declaradas no IRPF", `Vivendas que os particulares declaran na renda como alugadas para que sexan a residencia habitual do inquilino (non conta o alugueiro de tempada nin o turístico, nin as vivendas de empresas). ${IRPF.gl}`],
    eu: ["PFEZean aitortutako etxebizitza alokatuak", `Partikularrek errentan maizterraren ohiko bizileku izateko alokatuta gisa aitortzen dituzten etxebizitzak (ez ditu denboraldiko edo turismoko alokairuak, ezta enpresen etxebizitzak ere zenbatzen). ${IRPF.eu}`],
  },
  "viviendas-alquiladas-irpf-pct": {
    en: ["Privately owned homes that are rented out", `Out of every 100 homes that individuals declare in their income tax, how many they rent out as the tenant's usual residence. ${IRPF.en}`],
    ca: ["Habitatges de particulars llogats", `De cada 100 habitatges que els particulars declaren a la renda, quants tenen llogats com a residència habitual de l'inquilí. ${IRPF.ca}`],
    gl: ["Vivendas de particulares alugadas", `De cada 100 vivendas que os particulares declaran na renda, cantas teñen alugadas como residencia habitual do inquilino. ${IRPF.gl}`],
    eu: ["Partikularren etxebizitza alokatuak", `Partikularrek errentan aitortzen dituzten 100 etxebizitzatik zenbat dituzten alokatuta maizterraren ohiko bizileku gisa. ${IRPF.eu}`],
  },
  "rentabilidad-alquiler-irpf": {
    en: ["Gross rental yield declared in income tax", `What renting out a home as a usual residence yields per year, before expenses and taxes: one year's rent divided by the Cadastre reference value of the home, according to what is declared in income tax, by province. Spain's quarterly trend, with another method, is the Banco de España's (alquiler-rentabilidad-bruta). ${IRPF.en}`],
    ca: ["Rendibilitat bruta del lloguer declarat a l'IRPF", `El que rendeix l'any llogar un habitatge com a residència habitual, abans de despeses i impostos: el lloguer d'un any entre el valor de referència del Cadastre de l'habitatge, segons el que es declara a la renda, per província. L'evolució trimestral d'Espanya, amb un altre mètode, és la del Banc d'Espanya (alquiler-rentabilidad-bruta). ${IRPF.ca}`],
    gl: ["Rendibilidade bruta do alugueiro declarado no IRPF", `O que rende ao ano alugar unha vivenda como residencia habitual, antes de gastos e impostos: o alugueiro dun ano entre o valor de referencia do Catastro da vivenda, segundo o declarado na renda, por provincia. A evolución trimestral de España, con outro método, é a do Banco de España (alquiler-rentabilidad-bruta). ${IRPF.gl}`],
    eu: ["PFEZean aitortutako alokairuaren errentagarritasun gordina", `Etxebizitza bat ohiko bizileku gisa alokatzeak urtean ematen duena, gastuen eta zergen aurretik: urtebeteko alokairua etxebizitzaren Katastroko erreferentzia-balioaren artean, errentan aitortutakoaren arabera, probintziaka. Espainiako hiruhileko bilakaera, beste metodo batekin, Espainiako Bankuarena da (alquiler-rentabilidad-bruta). ${IRPF.eu}`],
  },
  "precio-vivienda-nueva": {
    en: ["Price of new homes", "Change over one year in the purchase price of new homes."],
    ca: ["Preu de l'habitatge nou", "Variació en un any del preu de compra dels habitatges nous."],
    gl: ["Prezo da vivenda nova", "Variación nun ano do prezo de compra das vivendas novas."],
    eu: ["Etxebizitza berrien prezioa", "Etxebizitza berrien erosketa-prezioaren urtebeteko aldakuntza."],
  },
  "precio-vivienda-segunda-mano": {
    en: ["Price of second-hand homes", "Change over one year in the purchase price of second-hand homes."],
    ca: ["Preu de l'habitatge de segona mà", "Variació en un any del preu de compra dels habitatges de segona mà."],
    gl: ["Prezo da vivenda de segunda man", "Variación nun ano do prezo de compra das vivendas de segunda man."],
    eu: ["Bigarren eskuko etxebizitzen prezioa", "Bigarren eskuko etxebizitzen erosketa-prezioaren urtebeteko aldakuntza."],
  },
  "compraventas-vivienda-nueva": {
    en: ["Sales of new homes", "New homes bought and recorded in the property registries each month."],
    ca: ["Compravendes d'habitatge nou", "Habitatges nous comprats i inscrits als registres de la propietat cada mes."],
    gl: ["Compravendas de vivenda nova", "Vivendas novas compradas e inscritas nos rexistros da propiedade cada mes."],
    eu: ["Etxebizitza berrien salerosketak", "Hilero erosi eta jabetza-erregistroetan inskribatutako etxebizitza berriak."],
  },
  "compraventas-vivienda-usada": {
    en: ["Sales of second-hand homes", "Second-hand homes bought and recorded in the property registries each month."],
    ca: ["Compravendes d'habitatge de segona mà", "Habitatges de segona mà comprats i inscrits als registres de la propietat cada mes."],
    gl: ["Compravendas de vivenda de segunda man", "Vivendas de segunda man compradas e inscritas nos rexistros da propiedade cada mes."],
    eu: ["Bigarren eskuko etxebizitzen salerosketak", "Hilero erosi eta jabetza-erregistroetan inskribatutako bigarren eskuko etxebizitzak."],
  },
  "herencias-viviendas": {
    en: ["Inherited homes", "Homes that change owner by inheritance and are recorded in the property registries each month."],
    ca: ["Habitatges heretats", "Habitatges que canvien de propietari per herència i inscrits als registres de la propietat cada mes."],
    gl: ["Vivendas herdadas", "Vivendas que cambian de dono por herdanza e inscritas nos rexistros da propiedade cada mes."],
    eu: ["Oinordetzan jasotako etxebizitzak", "Hilero jaraunspen bidez jabez aldatu eta jabetza-erregistroetan inskribatutako etxebizitzak."],
  },
  "donaciones-viviendas": {
    en: ["Donated homes", "Homes that change owner by donation (for example, from parents to children) and are recorded in the property registries each month."],
    ca: ["Habitatges donats", "Habitatges que canvien de propietari per donació (per exemple, de pares a fills) i inscrits als registres de la propietat cada mes."],
    gl: ["Vivendas doadas", "Vivendas que cambian de dono por doazón (por exemplo, de pais a fillos) e inscritas nos rexistros da propiedade cada mes."],
    eu: ["Dohaintzan emandako etxebizitzak", "Hilero dohaintza bidez (adibidez, gurasoengandik seme-alabengana) jabez aldatu eta jabetza-erregistroetan inskribatutako etxebizitzak."],
  },
  "hacinamiento": {
    en: ["People living in homes without enough space", "Share of the population living in a home with fewer rooms than the household needs given its size and the age of its members (overcrowding rate)."],
    ca: ["Persones que viuen en cases amb manca d'espai", "Percentatge de la població que viu en un habitatge amb menys habitacions de les que necessita la llar per la seva mida i l'edat dels seus membres (taxa d'amuntegament)."],
    gl: ["Persoas que viven en casas con falta de espazo", "Porcentaxe da poboación que vive nunha vivenda con menos cuartos dos que necesita o fogar polo seu tamaño e a idade dos seus membros (taxa de amoreamento)."],
    eu: ["Leku faltako etxeetan bizi diren pertsonak", "Etxeko kide kopuruaren eta adinaren arabera behar baino gela gutxiago dituen etxebizitza batean bizi den biztanleriaren ehunekoa (pilaketa-tasa)."],
  },
  "irav": {
    en: ["Index for updating rents (IRAV)", "Index the INE publishes every month as the reference for updating housing rents (article 18 of the Urban Leases Act). It is the lowest of three values: inflation, core inflation and an adjusted rate calculated by the INE. It only applies if the contract has an update clause, using the latest index published on the anniversary date; the temporary limits in force are on the official parameters page."],
    ca: ["Índex per actualitzar els lloguers (IRAV)", "Índex que l'INE publica cada mes com a referència per actualitzar la renda dels lloguers d'habitatge (article 18 de la Llei d'arrendaments urbans). És el menor de tres valors: la inflació, la inflació subjacent i una taxa ajustada que calcula l'INE. Només s'aplica si el contracte té clàusula d'actualització, amb l'últim índex publicat en la data de l'aniversari; els límits temporals en vigor són a la pàgina de paràmetres oficials."],
    gl: ["Índice para actualizar os alugueiros (IRAV)", "Índice que o INE publica cada mes como referencia para actualizar a renda dos alugueiros de vivenda (artigo 18 da Lei de arrendamentos urbanos). É o menor de tres valores: a inflación, a inflación subxacente e unha taxa axustada que calcula o INE. Só se aplica se o contrato ten cláusula de actualización, co último índice publicado na data do aniversario; os límites temporais en vigor están na páxina de parámetros oficiais."],
    eu: ["Alokairuak eguneratzeko indizea (IRAV)", "INEk hilero argitaratzen duen indizea, etxebizitzen alokairuen errenta eguneratzeko erreferentzia gisa (Hiri Errentamenduen Legearen 18. artikulua). Hiru balioetatik txikiena da: inflazioa, azpiko inflazioa eta INEk kalkulatzen duen tasa doitu bat. Kontratuak eguneratze-klausula badu bakarrik aplikatzen da, urteurrenaren egunean argitaratutako azken indizearekin; indarrean dauden aldi baterako mugak parametro ofizialen orrian daude."],
  },
  "tasaciones-viviendas": {
    en: ["Homes appraised", "Appraisals of homes (flats and houses) carried out in the quarter by the appraisal companies supervised by the Banco de España. Almost all are requested for a mortgage, so they anticipate how the housing market is doing."],
    ca: ["Habitatges taxats", "Taxacions d'habitatges (pisos i cases) fetes durant el trimestre per les societats de taxació que supervisa el Banc d'Espanya. Gairebé totes es demanen per a una hipoteca, de manera que avancen com va el mercat de l'habitatge."],
    gl: ["Vivendas taxadas", "Taxacións de vivendas (pisos e casas) feitas no trimestre polas sociedades de taxación que supervisa o Banco de España. Case todas se piden para unha hipoteca, así que adiantan como vai o mercado da vivenda."],
    eu: ["Tasatutako etxebizitzak", "Espainiako Bankuak gainbegiratzen dituen tasazio-sozietateek hiruhilekoan egindako etxebizitzen (pisuak eta etxeak) tasazioak. Ia guztiak hipoteka baterako eskatzen dira, eta, beraz, etxebizitzaren merkatua nola doan aurreratzen dute."],
  },
  "viviendas-protegidas-iniciadas": {
    en: ["Subsidised homes started", "Subsidised homes granted provisional certification each month, the step that starts their construction, under state and regional plans. Some regions report their figures every few months: one month may show zero and the next gather the previous ones."],
    ca: ["Habitatges protegits iniciats", "Habitatges protegits que reben cada mes la qualificació provisional, el tràmit amb què n'arrenca la construcció, en plans estatals i autonòmics. Algunes comunitats comuniquen les dades cada uns quants mesos: un mes pot sortir a zero i el següent reunir els anteriors."],
    gl: ["Vivendas protexidas iniciadas", "Vivendas protexidas que reciben cada mes a cualificación provisional, o trámite co que arrinca a súa construción, en plans estatais e autonómicos. Algunhas comunidades comunican os seus datos cada varios meses: un mes pode saír a cero e o seguinte reunir os anteriores."],
    eu: ["Hasitako etxebizitza babestuak", "Hilero behin-behineko kalifikazioa jasotzen duten etxebizitza babestuak, eraikuntza abiarazten duen izapidea, Estatuko eta erkidegoetako planetan. Erkidego batzuek hainbat hilabetean behin ematen dituzte datuak: hilabete bat zeroan ager daiteke eta hurrengoak aurrekoak bildu."],
  },
  "viviendas-protegidas-terminadas": {
    en: ["Subsidised homes completed", "Subsidised homes granted final certification each month, which is given once the building work is finished, under state and regional plans. Some regions report their figures every few months: one month may show zero and the next gather the previous ones."],
    ca: ["Habitatges protegits acabats", "Habitatges protegits que reben cada mes la qualificació definitiva, que es concedeix quan l'obra està acabada, en plans estatals i autonòmics. Algunes comunitats comuniquen les dades cada uns quants mesos: un mes pot sortir a zero i el següent reunir els anteriors."],
    gl: ["Vivendas protexidas rematadas", "Vivendas protexidas que reciben cada mes a cualificación definitiva, que se concede cando a obra está acabada, en plans estatais e autonómicos. Algunhas comunidades comunican os seus datos cada varios meses: un mes pode saír a cero e o seguinte reunir os anteriores."],
    eu: ["Amaitutako etxebizitza babestuak", "Hilero behin betiko kalifikazioa jasotzen duten etxebizitza babestuak, obra amaituta dagoenean ematen dena, Estatuko eta erkidegoetako planetan. Erkidego batzuek hainbat hilabetean behin ematen dituzte datuak: hilabete bat zeroan ager daiteke eta hurrengoak aurrekoak bildu."],
  },
  "viviendas-protegidas-terminadas-alquiler": {
    en: ["Subsidised homes completed for rent", "Subsidised homes with final certification intended for rent, with or without an option to buy, under state and regional plans. They are part of the subsidised homes completed; the rest are for sale or other forms of tenure."],
    ca: ["Habitatges protegits acabats per a lloguer", "Habitatges protegits amb qualificació definitiva destinats al lloguer, amb opció de compra o sense, en plans estatals i autonòmics. Són una part dels habitatges protegits acabats; la resta es destina a la venda o a altres règims."],
    gl: ["Vivendas protexidas rematadas para alugueiro", "Vivendas protexidas con cualificación definitiva destinadas ao alugueiro, con ou sen opción de compra, en plans estatais e autonómicos. Son unha parte das vivendas protexidas rematadas; o resto destínase á venda ou a outros réximes."],
    eu: ["Alokairurako amaitutako etxebizitza babestuak", "Behin betiko kalifikazioa duten eta alokairura bideratutako etxebizitza babestuak, erosteko aukerarekin edo gabe, Estatuko eta erkidegoetako planetan. Amaitutako etxebizitza babestuen zati bat dira; gainerakoak salmentara edo beste erregimen batzuetara bideratzen dira."],
  },
  "viviendas-protegidas-terminadas-promotor-publico": {
    en: ["Subsidised homes completed by public developers", "Subsidised homes with final certification developed by public authorities and public companies, under state and regional plans. They are part of the subsidised homes completed; the rest are developed by private companies and cooperatives."],
    ca: ["Habitatges protegits acabats de promotor públic", "Habitatges protegits amb qualificació definitiva promoguts per administracions i empreses públiques, en plans estatals i autonòmics. Són una part dels habitatges protegits acabats; la resta els promouen empreses privades i cooperatives."],
    gl: ["Vivendas protexidas rematadas de promotor público", "Vivendas protexidas con cualificación definitiva promovidas por administracións e empresas públicas, en plans estatais e autonómicos. Son unha parte das vivendas protexidas rematadas; o resto promóvenas empresas privadas e cooperativas."],
    eu: ["Sustatzaile publikoen amaitutako etxebizitza babestuak", "Administrazioek eta enpresa publikoek sustatutako behin betiko kalifikazioa duten etxebizitza babestuak, Estatuko eta erkidegoetako planetan. Amaitutako etxebizitza babestuen zati bat dira; gainerakoak enpresa pribatuek eta kooperatibek sustatzen dituzte."],
  },
  "rehabilitacion-protegida-viviendas": {
    en: ["Homes with subsidised renovation approved", "Homes whose publicly supported renovation receives final approval each month, under state and regional plans. Some regions report their figures every few months."],
    ca: ["Habitatges amb rehabilitació protegida aprovada", "Habitatges la rehabilitació dels quals amb ajuts públics rep cada mes l'aprovació definitiva, en plans estatals i autonòmics. Algunes comunitats comuniquen les dades cada uns quants mesos."],
    gl: ["Vivendas con rehabilitación protexida aprobada", "Vivendas cuxa rehabilitación con axudas públicas recibe cada mes a aprobación definitiva, en plans estatais e autonómicos. Algunhas comunidades comunican os seus datos cada varios meses."],
    eu: ["Birgaitze babestua onartuta duten etxebizitzak", "Laguntza publikoekin egindako birgaitzeak hilero behin betiko onespena jasotzen duen etxebizitzak, Estatuko eta erkidegoetako planetan. Erkidego batzuek hainbat hilabetean behin ematen dituzte datuak."],
  },
  "viviendas-libres-iniciadas": {
    en: ["Unsubsidised homes started", "Homes without public subsidy whose construction starts each month, as estimated by the Ministry of Housing. Added to subsidised homes started, they give all the homes that begin to be built."],
    ca: ["Habitatges lliures iniciats", "Habitatges sense protecció pública la construcció dels quals comença cada mes, segons l'estimació del Ministeri d'Habitatge. Sumats als protegits iniciats donen tots els habitatges que es comencen a construir."],
    gl: ["Vivendas libres iniciadas", "Vivendas sen protección pública cuxa construción comeza cada mes, segundo a estimación do Ministerio de Vivenda. Sumadas ás protexidas iniciadas dan todas as vivendas que se empezan a construír."],
    eu: ["Hasitako etxebizitza libreak", "Babes publikorik gabeko etxebizitzak, hilero eraikitzen hasten direnak, Etxebizitza Ministerioaren estimazioaren arabera. Hasitako babestuei gehituta, eraikitzen hasten diren etxebizitza guztiak ematen dituzte."],
  },
  "viviendas-libres-terminadas": {
    en: ["Unsubsidised homes completed", "Homes without public subsidy completed each month, as estimated by the Ministry of Housing, with detail by region and province. It does not match homes completed according to end-of-works certificates, which also count subsidised homes and are only published for Spain as a whole."],
    ca: ["Habitatges lliures acabats", "Habitatges sense protecció pública que s'acaben de construir cada mes, segons l'estimació del Ministeri d'Habitatge, amb detall per comunitat i província. No coincideix amb els habitatges acabats dels certificats de final d'obra, que compten també els protegits i només es publiquen per a tot Espanya."],
    gl: ["Vivendas libres rematadas", "Vivendas sen protección pública que se acaban de construír cada mes, segundo a estimación do Ministerio de Vivenda, con detalle por comunidade e provincia. Non coincide coas vivendas rematadas dos certificados de fin de obra, que contan tamén as protexidas e só se publican para toda España."],
    eu: ["Amaitutako etxebizitza libreak", "Babes publikorik gabeko etxebizitzak, hilero eraikitzen amaitzen direnak, Etxebizitza Ministerioaren estimazioaren arabera, erkidego eta probintziako xehetasunarekin. Ez dator bat obra-amaierako ziurtagirien araberako amaitutako etxebizitzekin, horiek babestuak ere zenbatzen baitituzte eta Espainia osorako bakarrik argitaratzen baitira."],
  },
  "parque-viviendas": {
    en: ["Housing stock", "Total number of homes, main and non-main, according to the estimate the Ministry of Housing makes each year from the census and from the homes completed and demolished."],
    ca: ["Parc d'habitatges", "Habitatges que hi ha en total, principals i no principals, segons l'estimació que el Ministeri d'Habitatge fa cada any a partir del cens i dels habitatges que s'acaben i s'enderroquen."],
    gl: ["Parque de vivendas", "Vivendas que hai en total, principais e non principais, segundo a estimación que o Ministerio de Vivenda fai cada ano a partir do censo e das vivendas que se rematan e se derruban."],
    eu: ["Etxebizitza-parkea", "Guztira dauden etxebizitzak, nagusiak eta ez-nagusiak, Etxebizitza Ministerioak urtero erroldatik eta amaitzen eta eraisten diren etxebizitzetatik abiatuta egiten duen estimazioaren arabera."],
  },
  "viviendas-principales": {
    en: ["Main homes", "Homes that are a household's usual residence, according to the annual estimate of the housing stock. The rest of the stock is second homes and empty homes."],
    ca: ["Habitatges principals", "Habitatges que són la residència habitual d'una llar, segons l'estimació anual del parc d'habitatges. La resta del parc són segones residències i habitatges buits."],
    gl: ["Vivendas principais", "Vivendas que son a residencia habitual dun fogar, segundo a estimación anual do parque de vivendas. O resto do parque son segundas residencias e vivendas baleiras."],
    eu: ["Etxebizitza nagusiak", "Etxeko baten ohiko bizilekua diren etxebizitzak, etxebizitza-parkearen urteko estimazioaren arabera. Parkearen gainerakoa bigarren etxebizitzak eta etxebizitza hutsak dira."],
  },
  "precio-suelo-urbano": {
    en: ["Price of urban land", "Average price per square metre of urban land in the quarter's sales, according to notaries' deeds. In provinces with few sales the Ministry does not give the figure because it is not significant."],
    ca: ["Preu del sòl urbà", "Preu mitjà del metre quadrat de sòl urbà en les compravendes del trimestre, segons les escriptures dels notaris. A les províncies amb poques vendes el Ministeri no dona la dada perquè no és significativa."],
    gl: ["Prezo do solo urbano", "Prezo medio do metro cadrado de solo urbano nas compravendas do trimestre, segundo as escrituras dos notarios. Nas provincias con poucas vendas o Ministerio non dá o dato por non ser significativo."],
    eu: ["Hiri-lurzoruaren prezioa", "Hiri-lurzoruaren metro koadroaren batez besteko prezioa hiruhilekoko salerosketetan, notarioen eskrituren arabera. Salmenta gutxi dituzten probintzietan Ministerioak ez du datua ematen, esanguratsua ez delako."],
  },
  "transacciones-suelo": {
    en: ["Urban land sales", "Number of urban land sales signed before a notary in the quarter."],
    ca: ["Compravendes de sòl urbà", "Nombre de compravendes de sòl urbà signades davant notari durant el trimestre."],
    gl: ["Compravendas de solo urbano", "Número de compravendas de solo urbano asinadas ante notario no trimestre."],
    eu: ["Hiri-lurzoruaren salerosketak", "Hiruhilekoan notarioaren aurrean sinatutako hiri-lurzoruaren salerosketen kopurua."],
  },
  "valor-transacciones-suelo": {
    en: ["Value of urban land sold", "Total amount of the urban land sales signed before a notary in the quarter."],
    ca: ["Valor del sòl urbà venut", "Import total de les compravendes de sòl urbà signades davant notari durant el trimestre."],
    gl: ["Valor do solo urbano vendido", "Importe total das compravendas de solo urbano asinadas ante notario no trimestre."],
    eu: ["Saldutako hiri-lurzoruaren balioa", "Hiruhilekoan notarioaren aurrean sinatutako hiri-lurzoruaren salerosketen zenbateko osoa."],
  },
  "superficie-transacciones-suelo": {
    en: ["Area of urban land sold", "Total area of urban land changing hands through sales in the quarter, in thousands of square metres."],
    ca: ["Superfície de sòl urbà venuda", "Superfície total del sòl urbà que canvia de propietari per compravenda durant el trimestre, en milers de metres quadrats."],
    gl: ["Superficie de solo urbano vendida", "Superficie total do solo urbano que cambia de dono por compravenda no trimestre, en miles de metros cadrados."],
    eu: ["Saldutako hiri-lurzoruaren azalera", "Hiruhilekoan salerosketa bidez jabez aldatzen den hiri-lurzoruaren azalera osoa, mila metro koadrotan."],
  },
  "precio-vivienda-protegida-m2": {
    en: ["Price of subsidised housing per square metre", "Average price per square metre of subsidised homes according to the quarter's appraisals. In provinces with few appraisals the Ministry does not give the figure because it is not representative."],
    ca: ["Preu de l'habitatge protegit per metre quadrat", "Preu mitjà per metre quadrat dels habitatges protegits segons les taxacions del trimestre. A les províncies amb poques taxacions el Ministeri no dona la dada perquè no és representativa."],
    gl: ["Prezo da vivenda protexida por metro cadrado", "Prezo medio por metro cadrado das vivendas protexidas segundo as taxacións do trimestre. Nas provincias con poucas taxacións o Ministerio non dá o dato por non ser representativo."],
    eu: ["Etxebizitza babestuaren prezioa metro koadroko", "Etxebizitza babestuen metro koadroko batez besteko prezioa, hiruhilekoko tasazioen arabera. Tasazio gutxi dituzten probintzietan Ministerioak ez du datua ematen, adierazgarria ez delako."],
  },
} satisfies Record<string, Fila>;
