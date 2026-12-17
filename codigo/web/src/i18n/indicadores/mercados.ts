// Indicadores de «mercados» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

export default {
  "ibex-35": {
    en: ["IBEX 35", "Index of the 35 most traded companies on the Spanish stock exchange. Last figure of each month."],
    ca: ["IBEX 35", "Índex de les 35 empreses més negociades de la borsa espanyola. Darrera dada de cada mes."],
    gl: ["IBEX 35", "Índice das 35 empresas máis negociadas da bolsa española. Último dato de cada mes."],
    eu: ["IBEX 35", "Espainiako burtsan gehien negoziatzen diren 35 enpresen indizea. Hilabete bakoitzeko azken datua."],
  },
  "euribor-12m-diario": {
    en: ["12-month Euribor (daily)", "Value of the one-year Euribor on each business day."],
    ca: ["Euríbor a 12 mesos (diari)", "Valor de l'euríbor a un any cada dia hàbil."],
    gl: ["Euríbor a 12 meses (diario)", "Valor do euríbor a un ano cada día hábil."],
    eu: ["12 hilabeteko Euriborra (egunekoa)", "Urtebeteko Euriborraren balioa egun balioduin bakoitzean."],
  },
  "tipo-hipotecas-nuevas": {
    en: ["Interest rate on new mortgages", "Average interest rate on loans to buy a home granted by banks to households in the month (effective rate without fees, NDER), including renegotiations. It is what a new mortgage costs today, not what existing mortgages pay."],
    ca: ["Tipus d'interès de les hipoteques noves", "Tipus d'interès mitjà dels préstecs per comprar habitatge que els bancs han concedit a les llars durant el mes (tipus efectiu sense comissions, TEDR), incloses les renegociacions. És el que costa avui una hipoteca nova, no el que paguen les que ja estaven signades."],
    gl: ["Tipo de xuro das hipotecas novas", "Tipo de xuro medio dos préstamos para mercar vivenda que os bancos concederon aos fogares no mes (tipo efectivo sen comisións, TEDR), incluídas as renegociacións. É o que custa hoxe unha hipoteca nova, non o que pagan as que xa estaban asinadas."],
    eu: ["Hipoteka berrien interes-tasa", "Bankuek hilean etxeei etxebizitza erosteko emandako maileguen batez besteko interes-tasa (komisiorik gabeko tasa efektiboa, TEDR), birnegoziazioak barne. Gaur hipoteka berri batek zenbat balio duen da, ez lehendik sinatutakoek zenbat ordaintzen duten."],
  },
  "tipo-credito-consumo": {
    en: ["Interest rate on consumer credit", "Average interest rate on consumer loans (cars, household appliances, travel…) granted to households in the month (effective rate without fees, NDER). It does not include credit cards, which are counted separately and are much more expensive."],
    ca: ["Tipus d'interès del crèdit al consum", "Tipus d'interès mitjà dels préstecs al consum (cotxes, electrodomèstics, viatges…) concedits a les llars durant el mes (tipus efectiu sense comissions, TEDR). No inclou les targetes de crèdit, que van a part i surten molt més cares."],
    gl: ["Tipo de xuro do crédito ao consumo", "Tipo de xuro medio dos préstamos ao consumo (coches, electrodomésticos, viaxes…) concedidos aos fogares no mes (tipo efectivo sen comisións, TEDR). Non inclúe as tarxetas de crédito, que van á parte e saen moito máis caras."],
    eu: ["Kontsumo-kredituaren interes-tasa", "Hilean etxeei emandako kontsumo-maileguen (autoak, etxetresna elektrikoak, bidaiak…) batez besteko interes-tasa (komisiorik gabeko tasa efektiboa, TEDR). Ez ditu kreditu-txartelak barne hartzen: bereiz zenbatzen dira eta askoz garestiagoak dira."],
  },
  "tipo-credito-empresas": {
    en: ["Interest rate on loans to businesses", "Average interest rate on loans of any amount granted by banks in the month to non-financial corporations (effective rate without fees, NDER)."],
    ca: ["Tipus d'interès dels préstecs a empreses", "Tipus d'interès mitjà dels préstecs de qualsevol import que els bancs han concedit durant el mes a les empreses no financeres (tipus efectiu sense comissions, TEDR)."],
    gl: ["Tipo de xuro dos préstamos a empresas", "Tipo de xuro medio dos préstamos de calquera importe que os bancos concederon no mes ás empresas non financeiras (tipo efectivo sen comisións, TEDR)."],
    eu: ["Enpresei emandako maileguen interes-tasa", "Bankuek hilean finantzarioak ez diren enpresei edozein zenbatekotan emandako maileguen batez besteko interes-tasa (komisiorik gabeko tasa efektiboa, TEDR)."],
  },
  "tipo-depositos-plazo": {
    en: ["Interest rate on time deposits", "What banks pay on average for the time deposits households open in the month (effective rate, NDER). Current accounts, where most savings are held, pay much less."],
    ca: ["Tipus d'interès dels dipòsits a termini", "El que paguen de mitjana els bancs pels dipòsits a termini que obren les llars durant el mes (tipus efectiu, TEDR). Els comptes a la vista, on hi ha la major part de l'estalvi, paguen molt menys."],
    gl: ["Tipo de xuro dos depósitos a prazo", "O que pagan de media os bancos polos depósitos a prazo que abren os fogares no mes (tipo efectivo, TEDR). As contas á vista, onde está a maior parte do aforro, pagan moito menos."],
    eu: ["Epe finkoko gordailuen interes-tasa", "Etxeek hilean irekitzen dituzten epe finkoko gordailuengatik bankuek batez beste ordaintzen dutena (tasa efektiboa, TEDR). Kontu korronteek, aurrezki gehiena dagoen tokian, askoz gutxiago ordaintzen dute."],
  },
  "morosidad-credito": {
    en: ["Non-performing loans", "Share of all credit lent by banks and specialised lenders to businesses and families in Spain that is classed as doubtful (unpaid for more than 90 days or unlikely to be repaid), as a percentage of the total."],
    ca: ["Morositat del crèdit", "Part de tot el crèdit que els bancs i els establiments financers han prestat a empreses i famílies a Espanya que està qualificada com a dubtosa (impagada més de 90 dies o amb dubtes sobre el cobrament), en percentatge del total."],
    gl: ["Morosidade do crédito", "Parte de todo o crédito que os bancos e os establecementos financeiros prestaron a empresas e familias en España que está cualificada como dubidosa (impagada máis de 90 días ou con dúbidas sobre o seu cobramento), en porcentaxe do total."],
    eu: ["Kredituaren berankortasuna", "Bankuek eta finantza-establezimenduek Espainian enpresei eta familiei maileguan emandako kreditu osoaren zati zalantzagarria (90 egun baino gehiago ordaindu gabe edo kobratzeko zalantzekin), guztizkoaren ehunekotan."],
  },
  "reclamaciones-bancos-10mil": {
    en: ["Complaints against banks per inhabitant", "Complaints filed with the Banco de España per 10,000 inhabitants, using INE population on 1 January. It counts complaints by customers against banks and other institutions that reach the Banco de España after complaining to the institution itself, by the province where the matter arose. Those from outside Spain count in the total."],
    ca: ["Reclamacions als bancs per habitant", "Reclamacions presentades davant el Banc d'Espanya per cada 10.000 habitants, amb la població de l'INE a 1 de gener. Compta les reclamacions de clients contra bancs i altres entitats que arriben al Banc d'Espanya després de reclamar a la mateixa entitat, segons la província on va passar el que es reclama. Les de fora d'Espanya compten en el total."],
    gl: ["Reclamacións aos bancos por habitante", "Reclamacións presentadas ante o Banco de España por cada 10.000 habitantes, coa poboación do INE a 1 de xaneiro. Conta as reclamacións de clientes contra bancos e outras entidades que chegan ao Banco de España despois de reclamar á propia entidade, segundo a provincia onde pasou o reclamado. As de fóra de España contan no total."],
    eu: ["Bankuei egindako erreklamazioak biztanleko", "Espainiako Bankuaren aurrean aurkeztutako erreklamazioak 10.000 biztanleko, INEren urtarrilaren 1eko biztanleriarekin. Bezeroek bankuen eta beste erakunde batzuen aurka egindako erreklamazioak zenbatzen ditu, erakundeari berari erreklamatu ondoren Espainiako Bankura iristen direnak, erreklamatutakoa gertatu zen probintziaren arabera. Espainiatik kanpokoak guztizkoan zenbatzen dira."],
  },
  "reclamaciones-bancos": {
    en: ["Complaints against banks", "Complaints filed with the Banco de España in the year. It counts complaints by customers against banks and other institutions that reach the Banco de España after complaining to the institution itself, by the province where the matter arose. Those from outside Spain count in the total."],
    ca: ["Reclamacions als bancs", "Reclamacions presentades durant l'any davant el Banc d'Espanya. Compta les reclamacions de clients contra bancs i altres entitats que arriben al Banc d'Espanya després de reclamar a la mateixa entitat, segons la província on va passar el que es reclama. Les de fora d'Espanya compten en el total."],
    gl: ["Reclamacións aos bancos", "Reclamacións presentadas no ano ante o Banco de España. Conta as reclamacións de clientes contra bancos e outras entidades que chegan ao Banco de España despois de reclamar á propia entidade, segundo a provincia onde pasou o reclamado. As de fóra de España contan no total."],
    eu: ["Bankuei egindako erreklamazioak", "Urtean Espainiako Bankuaren aurrean aurkeztutako erreklamazioak. Bezeroek bankuen eta beste erakunde batzuen aurka egindako erreklamazioak zenbatzen ditu, erakundeari berari erreklamatu ondoren Espainiako Bankura iristen direnak, erreklamatutakoa gertatu zen probintziaren arabera. Espainiatik kanpokoak guztizkoan zenbatzen dira."],
  },
  "credito-hogares-empresas": {
    en: ["Bank lending to families and businesses", "What families and businesses (everything that is not general government) owe to banks, savings banks and credit cooperatives at the end of the quarter, in billions of euros. Each region and province is where the branch that granted the loan is located; part of it is not assigned to any territory, so the provinces do not add up to the total for Spain."],
    ca: ["Crèdit dels bancs a famílies i empreses", "El que deuen als bancs, caixes i cooperatives de crèdit les famílies i les empreses (tot el que no és l'administració pública) al final del trimestre, en milers de milions d'euros. Cada comunitat i província és la del lloc de l'oficina que va concedir el crèdit; una part no es reparteix per territori, de manera que la suma de les províncies no arriba al total d'Espanya."],
    gl: ["Crédito dos bancos a familias e empresas", "O que lles deben aos bancos, caixas e cooperativas de crédito as familias e as empresas (todo o que non é a administración pública) ao remate do trimestre, en miles de millóns de euros. Cada comunidade e provincia é a do lugar da oficina que deu o crédito; unha parte non se reparte por territorio, así que a suma das provincias non chega ao total de España."],
    eu: ["Bankuek familiei eta enpresei emandako kreditua", "Familiek eta enpresek (administrazio publikoa ez den guztiak) bankuei, aurrezki-kutxei eta kreditu-kooperatibei hiruhilekoaren amaieran zor dietena, mila milioi eurotan. Erkidego eta probintzia bakoitza kreditua eman zuen bulegoaren tokia da; zati bat ez da lurraldeka banatzen, beraz probintzien batura ez da Espainiako guztizkora iristen."],
  },
  "depositos-hogares-empresas": {
    en: ["Deposits of families and businesses in banks", "Money that families and businesses (everything that is not general government) hold in accounts and deposits at banks, savings banks and credit cooperatives at the end of the quarter, in billions of euros. Each region and province is where the branch is located; money held in banks without branches (online banking) is not assigned to any territory, so the provinces do not add up to the total for Spain."],
    ca: ["Dipòsits de famílies i empreses als bancs", "Diners que les famílies i les empreses (tot el que no és l'administració pública) tenen en comptes i dipòsits de bancs, caixes i cooperatives de crèdit al final del trimestre, en milers de milions d'euros. Cada comunitat i província és la del lloc de l'oficina; el que és en bancs sense oficines (banca electrònica) no es reparteix per territori, de manera que la suma de les províncies no arriba al total d'Espanya."],
    gl: ["Depósitos de familias e empresas nos bancos", "Diñeiro que as familias e as empresas (todo o que non é a administración pública) teñen en contas e depósitos de bancos, caixas e cooperativas de crédito ao remate do trimestre, en miles de millóns de euros. Cada comunidade e provincia é a do lugar da oficina; o que está en bancos sen oficinas (banca electrónica) non se reparte por territorio, así que a suma das provincias non chega ao total de España."],
    eu: ["Familien eta enpresen gordailuak bankuetan", "Familiek eta enpresek (administrazio publikoa ez den guztiak) hiruhilekoaren amaieran banku, aurrezki-kutxa eta kreditu-kooperatibetako kontu eta gordailuetan duten dirua, mila milioi eurotan. Erkidego eta probintzia bakoitza bulegoaren tokia da; bulegorik gabeko bankuetan dagoena (banka elektronikoa) ez da lurraldeka banatzen, beraz probintzien batura ez da Espainiako guztizkora iristen."],
  },
  "oficinas-bancarias": {
    en: ["Bank branches", "Branches open in Spain of banks, savings banks, credit cooperatives and specialised lenders at the end of the quarter. Ceuta and Melilla are reported together, so they have no figure of their own."],
    ca: ["Oficines bancàries", "Oficines obertes a Espanya de bancs, caixes, cooperatives de crèdit i establiments financers de crèdit al final del trimestre. Ceuta i Melilla es donen juntes, de manera que no tenen xifra pròpia."],
    gl: ["Oficinas bancarias", "Oficinas abertas en España de bancos, caixas, cooperativas de crédito e establecementos financeiros de crédito ao remate do trimestre. Ceuta e Melilla dánse xuntas, así que non teñen cifra propia."],
    eu: ["Banku-bulegoak", "Bankuek, aurrezki-kutxek, kreditu-kooperatibek eta kreditu-establezimendu finantzarioek Espainian hiruhilekoaren amaieran irekita dituzten bulegoak. Ceuta eta Melilla batera ematen dira, beraz ez dute zifra propiorik."],
  },
  "euro-dolar": {
    en: ["Euro-dollar exchange rate", "How many dollars are paid for one euro, according to the official rate each day."],
    ca: ["Canvi euro-dòlar", "Quants dòlars es paguen per un euro, segons el canvi oficial de cada dia."],
    gl: ["Cambio euro-dólar", "Cantos dólares se pagan por un euro, segundo o cambio oficial de cada día."],
    eu: ["Euro-dolar truke-tasa", "Euro batengatik zenbat dolar ordaintzen diren, egun bakoitzeko truke ofizialaren arabera."],
  },
  "letras-12-meses": {
    en: ["12-month Treasury bills", "Average interest rate on Treasury bills with around one year left to maturity, in spot trading on the market."],
    ca: ["Lletres del Tresor a 12 mesos", "Tipus d'interès mitjà de les lletres del Tresor a les quals els queda al voltant d'un any, en les compravendes al comptat del mercat."],
    gl: ["Letras do Tesouro a 12 meses", "Tipo de xuro medio das letras do Tesouro ás que lles queda arredor dun ano, nas compravendas ao contado do mercado."],
    eu: ["12 hilabeteko Altxorraren letrak", "Urtebete inguru falta zaien Altxorraren letren batez besteko interes-tasa, merkatuko eskudiruzko salerosketetan."],
  },
  "brent": {
    en: ["Brent crude oil", "Spot price of a barrel of Brent, the benchmark oil in Europe, on each trading day, in dollars. The EIA publishes the previous week's days every Wednesday. It is an international price, in the public domain at the EIA."],
    ca: ["Petroli Brent", "Preu al comptat del barril de Brent, el petroli de referència a Europa, cada dia de mercat, en dòlars. L'EIA publica cada dimecres els dies de la setmana anterior. És un preu internacional, de domini públic a l'EIA."],
    gl: ["Petróleo Brent", "Prezo ao contado do barril de Brent, o petróleo de referencia en Europa, cada día de mercado, en dólares. A EIA publica cada mércores os días da semana anterior. É un prezo internacional, de dominio público na EIA."],
    eu: ["Brent petrolioa", "Brent upelaren eskudiruzko prezioa, Europako erreferentziazko petrolioa, merkatu-egun bakoitzean, dolarretan. EIAk asteazkenero argitaratzen ditu aurreko asteko egunak. Nazioarteko prezioa da, EIAn jabari publikoan."],
  },
  "bono-10-anos-diario": {
    en: ["Spanish 10-year bond (daily)", "Average yield on 10-year government bonds in spot trading on the secondary market, on each business day. It is what someone lending to the State for ten years earns: if it rises, new debt costs the State more and pays its buyer more."],
    ca: ["Bo espanyol a 10 anys (diari)", "Rendibilitat mitjana dels bons i obligacions de l'Estat a 10 anys en les compravendes al comptat del mercat secundari, cada dia hàbil. És el que cobra qui presta a l'Estat a deu anys: si puja, el deute nou li costa més a l'Estat i rendeix més a qui el compra."],
    gl: ["Bono español a 10 anos (diario)", "Rendibilidade media dos bonos e obrigas do Estado a 10 anos nas compravendas ao contado do mercado secundario, cada día hábil. É o que cobra quen lle presta ao Estado a dez anos: se sobe, a débeda nova cústalle máis ao Estado e rende máis a quen a compra."],
    eu: ["Espainiako 10 urteko bonua (egunekoa)", "Estatuaren 10 urteko bonu eta obligazioen batez besteko errentagarritasuna bigarren mailako merkatuko eskudiruzko salerosketetan, egun balioduin bakoitzean. Estatuari hamar urterako mailegua ematen dionak kobratzen duena da: igotzen bada, zor berria garestiagoa zaio Estatuari eta errentagarriagoa erosleari."],
  },
  "oro": {
    en: ["Gold", "Monthly average of the gold price in London, in dollars per troy ounce (31.1 grams), according to the World Bank. CC BY 4.0 licence. The daily price (LBMA) is not free to use."],
    ca: ["Or", "Mitjana mensual del preu de l'or a Londres, en dòlars per unça troy (31,1 grams), segons el Banc Mundial. Llicència CC BY 4.0. El preu de cada dia (LBMA) no és d'ús lliure."],
    gl: ["Ouro", "Media mensual do prezo do ouro en Londres, en dólares por onza troy (31,1 gramos), segundo o Banco Mundial. Licenza CC BY 4.0. O prezo de cada día (LBMA) non é de libre uso."],
    eu: ["Urrea", "Urrearen prezioaren hileko batez bestekoa Londresen, dolarretan troy ontza bakoitzeko (31,1 gramo), Munduko Bankuaren arabera. CC BY 4.0 lizentzia. Eguneko prezioa (LBMA) ez da erabilera librekoa."],
  },
  "credito-hogares-saldo": {
    en: ["Bank lending to households", "What households owe to banks and other credit institutions operating in Spain: mortgages, consumer credit and loans to the self-employed. It is the outstanding balance at the end of the month."],
    ca: ["Crèdit dels bancs a les llars", "El que les llars deuen als bancs i a la resta d'entitats de crèdit que operen a Espanya: hipoteques, crèdits al consum i préstecs a autònoms. És el saldo viu a final de mes."],
    gl: ["Crédito dos bancos aos fogares", "O que os fogares deben aos bancos e ás demais entidades de crédito que operan en España: hipotecas, créditos ao consumo e préstamos a autónomos. É o saldo vivo a fin de mes."],
    eu: ["Bankuen kreditua etxeei", "Etxeek Espainian diharduten bankuei eta gainerako kreditu-erakundeei zor dietena: hipotekak, kontsumo-kredituak eta autonomoentzako maileguak. Hilaren amaierako saldo bizia da."],
  },
  "credito-empresas-saldo": {
    en: ["Bank lending to businesses", "What non-financial companies owe to banks and other credit institutions operating in Spain. It is the outstanding balance at the end of the month."],
    ca: ["Crèdit dels bancs a les empreses", "El que les empreses no financeres deuen als bancs i a la resta d'entitats de crèdit que operen a Espanya. És el saldo viu a final de mes."],
    gl: ["Crédito dos bancos ás empresas", "O que as empresas non financeiras deben aos bancos e ás demais entidades de crédito que operan en España. É o saldo vivo a fin de mes."],
    eu: ["Bankuen kreditua enpresei", "Finantzaz kanpoko enpresek Espainian diharduten bankuei eta gainerako kreditu-erakundeei zor dietena. Hilaren amaierako saldo bizia da."],
  },
  "depositos-hogares-saldo": {
    en: ["Household deposits in banks", "Money that households hold in accounts and term deposits at banks and other credit institutions operating in Spain, at the end of the month."],
    ca: ["Dipòsits de les llars als bancs", "Diners que les llars tenen en comptes i dipòsits a termini als bancs i a la resta d'entitats de crèdit que operen a Espanya, a final de mes."],
    gl: ["Depósitos dos fogares nos bancos", "Diñeiro que os fogares teñen en contas e depósitos a prazo nos bancos e nas demais entidades de crédito que operan en España, a fin de mes."],
    eu: ["Etxeen gordailuak bankuetan", "Etxeek Espainian diharduten bankuetan eta gainerako kreditu-erakundeetan kontuetan eta eperako gordailuetan duten dirua, hilaren amaieran."],
  },
  "depositos-empresas-saldo": {
    en: ["Business deposits in banks", "Money that non-financial companies hold in accounts and term deposits at banks and other credit institutions operating in Spain, at the end of the month."],
    ca: ["Dipòsits de les empreses als bancs", "Diners que les empreses no financeres tenen en comptes i dipòsits a termini als bancs i a la resta d'entitats de crèdit que operen a Espanya, a final de mes."],
    gl: ["Depósitos das empresas nos bancos", "Diñeiro que as empresas non financeiras teñen en contas e depósitos a prazo nos bancos e nas demais entidades de crédito que operan en España, a fin de mes."],
    eu: ["Enpresen gordailuak bankuetan", "Finantzaz kanpoko enpresek Espainian diharduten bankuetan eta gainerako kreditu-erakundeetan kontuetan eta eperako gordailuetan duten dirua, hilaren amaieran."],
  },
  "banco-espana-balance": {
    en: ["Banco de España balance sheet", "Total assets of the Banco de España at the end of the month: mainly government debt and other securities bought under the Eurosystem programmes, loans to banks, gold and foreign currency. It grows when the central bank buys debt and shrinks when it stops reinvesting it."],
    ca: ["Balanç del Banc d'Espanya", "Total de l'actiu del Banc d'Espanya a final de mes: sobretot el deute públic i altres valors comprats en els programes de l'Eurosistema, els préstecs als bancs, l'or i les divises. Creix quan el banc central compra deute i es redueix quan deixa de reinvertir-lo."],
    gl: ["Balance do Banco de España", "Total do activo do Banco de España a fin de mes: sobre todo a débeda pública e outros valores comprados nos programas do Eurosistema, os préstamos aos bancos, o ouro e as divisas. Medra cando o banco central compra débeda e redúcese cando deixa de reinvestila."],
    eu: ["Espainiako Bankuaren balantzea", "Espainiako Bankuaren aktibo osoa hilaren amaieran: batez ere Eurosistemaren programetan erositako zor publikoa eta beste balore batzuk, bankuei emandako maileguak, urrea eta dibisak. Banku zentralak zorra erosten duenean hazten da, eta berrinbertitzeari uzten dionean murrizten da."],
  },
  "capitalizacion-bolsa": {
    en: ["Stock market value of Spanish companies", "Market value of all listed shares issued by companies and banks resident in Spain, at the end of the month. It rises and falls with share prices and with capital increases and stock market listings."],
    ca: ["Valor en borsa de les empreses espanyoles", "Valor de mercat de totes les accions cotitzades emeses per empreses i bancs residents a Espanya, a final de mes. Puja i baixa amb les cotitzacions i amb les ampliacions de capital i les sortides a borsa."],
    gl: ["Valor en bolsa das empresas españolas", "Valor de mercado de todas as accións cotizadas emitidas por empresas e bancos residentes en España, a fin de mes. Sobe e baixa coas cotizacións e coas ampliacións de capital e as saídas a bolsa."],
    eu: ["Espainiako enpresen burtsa-balioa", "Espainian egoitza duten enpresek eta bankuek jaulkitako akzio kotizatu guztien merkatu-balioa, hilaren amaieran. Kotizazioekin eta kapital-zabalkuntzekin eta burtsaratzeekin batera igo eta jaisten da."],
  },
  "renta-fija-saldo-vivo": {
    en: ["Outstanding debt in bonds, bills and notes", "Nominal value of all debt securities (bonds, bills, covered bonds and commercial paper) issued by public administrations, banks and companies resident in Spain that are still outstanding at the end of the month. About two thirds are government debt."],
    ca: ["Deute en bons, lletres i pagarés en circulació", "Valor nominal de tots els valors de deute (bons, obligacions, lletres, cèdules i pagarés) emesos per les administracions, els bancs i les empreses residents a Espanya que continuen vius a final de mes. Uns dos terços són deute públic."],
    gl: ["Débeda en bonos, letras e obrigas de pagamento en circulación", "Valor nominal de todos os valores de débeda (bonos, obrigacións, letras, cédulas e obrigas de pagamento) emitidos polas administracións, os bancos e as empresas residentes en España que seguen vivos a fin de mes. Uns dous terzos son débeda pública."],
    eu: ["Zirkulazioan dagoen zorra bonu, letra eta ordaindukoetan", "Espainian egoitza duten administrazioek, bankuek eta enpresek jaulkitako zor-balore guztien (bonuak, obligazioak, letrak, zedulak eta ordaindukoak) balio nominala, hilaren amaieran bizirik jarraitzen dutenena. Bi heren inguru zor publikoa da."],
  },
} satisfies Record<string, Fila>;
