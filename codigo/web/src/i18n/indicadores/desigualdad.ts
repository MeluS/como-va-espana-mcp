// Indicadores de «desigualdad» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

// Lo que repiten las preguntas de opinión de la Encuesta de Condiciones de Vida.
const ECV = {
  en: 'It is a question in the Living Conditions Survey: an opinion. There are data for 2013, 2018 and every year since 2021.',
  ca: 'És una pregunta de l\'Enquesta de Condicions de Vida: una opinió. Hi ha dades del 2013, el 2018 i cada any des del 2021.',
  gl: 'É unha pregunta da Enquisa de Condicións de Vida: unha opinión. Hai datos de 2013, 2018 e cada ano desde 2021.',
  eu: 'Bizi Baldintzei buruzko Inkestaren galdera bat da: iritzi bat. 2013ko, 2018ko eta 2021etik urtero datuak daude.',
};

export default {
  "pobreza-mayores": {
    en: ["Risk of poverty or social exclusion among people over 65", "Percentage of people aged 65 or over at risk of poverty or social exclusion."],
    ca: ["Risc de pobresa o exclusió en majors de 65 anys", "Percentatge de persones de 65 anys o més en risc de pobresa o exclusió social."],
    gl: ["Risco de pobreza ou exclusión en maiores de 65 anos", "Porcentaxe de persoas de 65 anos ou máis en risco de pobreza ou exclusión social."],
    eu: ["Pobrezia edo bazterkeria arriskua 65 urtetik gorakoen artean", "Pobrezia edo gizarte-bazterkeria arriskuan dauden 65 urte edo gehiagoko pertsonen ehunekoa."],
  },
  "renta-s80-s20": {
    en: ["Income of the richest 20% compared with the poorest 20%", "How many times the fifth of the population with the highest income earns what the fifth with the lowest income earns (S80/S20 ratio)."],
    ca: ["Renda del 20 % més ric davant del 20 % més pobre", "Quantes vegades ingressa la cinquena part de la població amb més renda el que ingressa la cinquena part amb menys (ràtio S80/S20)."],
    gl: ["Renda do 20 % máis rico fronte ao 20 % máis pobre", "Cantas veces ingresa a quinta parte da poboación con máis renda o que ingresa a quinta parte con menos (ratio S80/S20)."],
    eu: ["% 20 aberatsenaren errenta % 20 pobreenarekin alderatuta", "Errenta handieneko biztanleriaren bostenak errenta txikieneko bostenak baino zenbat aldiz gehiago irabazten duen (S80/S20 ratioa)."],
  },
  "vacaciones-no-puede": {
    en: ["Cannot afford a week's holiday", "Percentage of people living in a household that cannot afford a holiday away from home for at least one week a year."],
    ca: ["No poden anar-se'n una setmana de vacances", "Percentatge de persones que viuen en una llar que no es pot permetre anar de vacances fora de casa almenys una setmana l'any."],
    gl: ["Non poden irse unha semana de vacacións", "Porcentaxe de persoas que viven nun fogar que non se pode permitir ir de vacacións fóra da casa polo menos unha semana ao ano."],
    eu: ["Ezin dute astebeteko oporrik egin", "Urtean gutxienez astebetez etxetik kanpo oporretara joatea ordaindu ezin duen etxe batean bizi diren pertsonen ehunekoa."],
  },
  "gastos-imprevistos-no-puede": {
    en: ["Cannot face an unexpected expense", "Percentage of people living in a household that cannot meet an unexpected expense with its own resources."],
    ca: ["No poden afrontar una despesa imprevista", "Percentatge de persones que viuen en una llar que no té capacitat per afrontar amb recursos propis una despesa imprevista."],
    gl: ["Non poden afrontar un gasto imprevisto", "Porcentaxe de persoas que viven nun fogar que non ten capacidade para afrontar cos seus propios recursos un gasto imprevisto."],
    eu: ["Ezin diote ustekabeko gastu bati aurre egin", "Ustekabeko gastu bati bere baliabideekin aurre egiteko gaitasunik ez duen etxe batean bizi diren pertsonen ehunekoa."],
  },
  "temperatura-vivienda-no-puede": {
    en: ["Cannot keep the home adequately warm or cool", "Percentage of people living in a household that cannot afford to keep the home at an adequate temperature. It is one of the indicators of energy poverty."],
    ca: ["No poden mantenir la casa a una temperatura adequada", "Percentatge de persones que viuen en una llar que no es pot permetre mantenir l'habitatge a una temperatura adequada. És un dels indicadors de pobresa energètica."],
    gl: ["Non poden manter a casa a unha temperatura axeitada", "Porcentaxe de persoas que viven nun fogar que non se pode permitir manter a vivenda a unha temperatura axeitada. É un dos indicadores de pobreza enerxética."],
    eu: ["Ezin dute etxea tenperatura egokian mantendu", "Etxebizitza tenperatura egokian mantentzea ordaindu ezin duen etxe batean bizi diren pertsonen ehunekoa. Pobrezia energetikoaren adierazleetako bat da."],
  },
  "comida-proteinas-no-puede": {
    en: ["Cannot eat meat or fish every other day", "Percentage of people living in a household that cannot afford a meal with meat, chicken or fish (or the vegetarian equivalent) at least every other day."],
    ca: ["No poden menjar carn o peix cada dos dies", "Percentatge de persones que viuen en una llar que no es pot permetre un àpat de carn, pollastre o peix (o l'equivalent vegetarià) almenys cada dos dies."],
    gl: ["Non poden comer carne ou peixe cada dous días", "Porcentaxe de persoas que viven nun fogar que non se pode permitir unha comida de carne, polo ou peixe (ou o seu equivalente vexetariano) polo menos cada dous días."],
    eu: ["Ezin dute bi egunean behin haragirik edo arrainik jan", "Gutxienez bi egunean behin haragi, oilasko edo arrainezko otordu bat (edo horren baliokide begetarianoa) ordaindu ezin duen etxe batean bizi diren pertsonen ehunekoa."],
  },
  "llegar-fin-de-mes": {
    en: ["Households with great difficulty making ends meet", "Percentage of households that say they make ends meet with great difficulty."],
    ca: ["Llars amb molta dificultat per arribar a final de mes", "Percentatge de llars que declaren arribar a final de mes amb molta dificultat."],
    gl: ["Fogares con moita dificultade para chegar a fin de mes", "Porcentaxe de fogares que declaran chegar a fin de mes con moita dificultade."],
    eu: ["Hilabete-amaierara iristeko zailtasun handiak dituzten etxeak", "Hilabete-amaierara zailtasun handiz iristen direla diotenen etxeen ehunekoa."],
  },
  "satisfaccion-vida": {
    en: ["People satisfied with their life", "People aged 16 or over who say their current satisfaction with life is high or very high (7 to 10 on a scale of 0 to 10). It is a question in the Living Conditions Survey: an opinion, not a measure of income. There are data for 2013, 2018 and every year since 2021."],
    ca: ["Persones satisfetes amb la seva vida", "Persones de 16 anys o més que diuen tenir una satisfacció alta o molt alta amb la seva vida actualment (de 7 a 10, en una escala de 0 a 10). És una pregunta de l'Enquesta de Condicions de Vida: una opinió, no una mesura de la renda. Hi ha dades del 2013, el 2018 i cada any des del 2021."],
    gl: ["Persoas satisfeitas coa súa vida", "Persoas de 16 anos ou máis que din ter unha satisfacción alta ou moi alta coa súa vida na actualidade (de 7 a 10, nunha escala de 0 a 10). É unha pregunta da Enquisa de Condicións de Vida: unha opinión, non unha medida da renda. Hai datos de 2013, 2018 e cada ano desde 2021."],
    eu: ["Beren bizitzarekin pozik dauden pertsonak", "Gaur egun beren bizitzarekiko gogobetetasun handia edo oso handia dutela dioten 16 urte edo gehiagoko pertsonak (7tik 10era, 0tik 10erako eskalan). Bizi Baldintzei buruzko Inkestaren galdera bat da: iritzi bat, ez errentaren neurria. 2013ko, 2018ko eta 2021etik urtero datuak daude."],
  },
  "confianza-en-los-demas": {
    en: ["People who trust others", `People aged 16 or over who say they have high or very high trust in most people. ${ECV.en}`],
    ca: ["Persones que confien en els altres", `Persones de 16 anys o més que diuen tenir una confiança alta o molt alta en la majoria de la gent. ${ECV.ca}`],
    gl: ["Persoas que confían nos demais", `Persoas de 16 anos ou máis que din ter unha confianza alta ou moi alta na maioría da xente. ${ECV.gl}`],
    eu: ["Besteengan konfiantza duten pertsonak", `Jende gehienarengan konfiantza handia edo oso handia dutela dioten 16 urte edo gehiagoko pertsonak. ${ECV.eu}`],
  },
  "personas-sin-hogar-alojadas": {
    en: ["Homeless people housed in centres", "Average number of people sleeping each day in shelters, flats and other centres for homeless people that are public or publicly funded. It does not count people sleeping rough who do not use a centre. Published every two years; since 2022 it only counts people over 18 and includes centres that serve only immigrants."],
    ca: ["Persones sense llar allotjades en centres", "Mitjana de persones que dormen cada dia en albergs, pisos i altres centres d'atenció a persones sense llar, públics o amb finançament públic. No compta els qui dormen al carrer sense passar per un centre. Surt cada dos anys; des del 2022 només compta els majors de 18 anys i suma els centres que atenen només immigrants."],
    gl: ["Persoas sen fogar aloxadas en centros", "Media de persoas que dormen cada día en albergues, pisos e outros centros de atención a persoas sen fogar, públicos ou con financiamento público. Non conta a quen dorme na rúa sen pasar por un centro. Sae cada dous anos; desde 2022 só conta os maiores de 18 anos e suma os centros que atenden só a inmigrantes."],
    eu: ["Zentroetan ostatatutako etxerik gabeko pertsonak", "Etxerik gabeko pertsonentzako aterpetxe, pisu eta beste zentro publiko edo publikoki finantzatuetan egunero lo egiten duten pertsonen batez bestekoa. Ez ditu zenbatzen zentroetatik igaro gabe kalean lo egiten dutenak. Bi urtean behin argitaratzen da; 2022tik 18 urtetik gorakoak bakarrik zenbatzen ditu eta etorkinak bakarrik artatzen dituzten zentroak gehitzen ditu."],
  },
  "imv-hogares": {
    en: ["Households receiving the minimum living income", "Minimum living income (IMV) benefits in the month's payroll: one is paid per household (cohabitation unit). It includes those managed by the Basque Country and Navarre. The series starts in January 2024, the first year Social Security publishes on its website."],
    ca: ["Llars amb ingrés mínim vital", "Prestacions de l'ingrés mínim vital a la nòmina del mes: se'n dona una per llar (unitat de convivència). Inclou les que gestionen el País Basc i Navarra. La sèrie comença el gener de 2024, el primer any que publica la Seguretat Social al seu web."],
    gl: ["Fogares con ingreso mínimo vital", "Prestacións do ingreso mínimo vital na nómina do mes: dáse unha por fogar (unidade de convivencia). Inclúe as que xestionan o País Vasco e Navarra. A serie comeza en xaneiro de 2024, o primeiro ano que publica a Seguridade Social na súa páxina."],
    eu: ["Bizitzeko gutxieneko diru-sarrera duten etxeak", "Bizitzeko gutxieneko diru-sarreraren prestazioak hileko nominan: etxe bakoitzeko bat ematen da (bizikidetza-unitatea). Euskadik eta Nafarroak kudeatzen dituztenak barne. Seriea 2024ko urtarrilean hasten da, Gizarte Segurantzak bere webgunean argitaratzen duen lehen urtea."],
  },
  "imv-beneficiarios": {
    en: ["People living on the minimum living income", "Beneficiaries of the minimum living income in the month's payroll: everyone in the households that receive it, children included. It includes the Basque Country and Navarre."],
    ca: ["Persones que viuen de l'ingrés mínim vital", "Beneficiaris de l'ingrés mínim vital a la nòmina del mes: totes les persones de les llars que el cobren, menors inclosos. Inclou el País Basc i Navarra."],
    gl: ["Persoas que viven do ingreso mínimo vital", "Beneficiarios do ingreso mínimo vital na nómina do mes: todas as persoas dos fogares que o cobran, menores incluídos. Inclúe o País Vasco e Navarra."],
    eu: ["Bizitzeko gutxieneko diru-sarreratik bizi diren pertsonak", "Bizitzeko gutxieneko diru-sarreraren onuradunak hileko nominan: kobratzen duten etxeetako pertsona guztiak, adingabeak barne. Euskadi eta Nafarroa barne."],
  },
  "imv-cuantia-hogar": {
    en: ["Average minimum living income per household", "Average monthly amount received by each household with the minimum living income, excluding arrears (the gross payroll amount does include them). It depends on the income the household already has and how many people it has."],
    ca: ["Ingrés mínim vital mitjà per llar", "Quantia mitjana mensual que cobra cada llar amb ingrés mínim vital, sense els endarreriments (l'import brut de la nòmina sí que els porta). Depèn dels ingressos que ja tingui la llar i de quantes persones la formen."],
    gl: ["Ingreso mínimo vital medio por fogar", "Contía media mensual que cobra cada fogar con ingreso mínimo vital, sen os atrasos (o importe bruto da nómina si os leva). Depende dos ingresos que xa teña o fogar e de cantos o forman."],
    eu: ["Etxeko bizitzeko gutxieneko diru-sarrera batez beste", "Bizitzeko gutxieneko diru-sarrera duen etxe bakoitzak hilean batez beste kobratzen duen zenbatekoa, atzerapenak kenduta (nominaren zenbateko gordinak baditu). Etxeak dagoeneko dituen diru-sarreren eta zenbat lagunek osatzen duten araberakoa da."],
  },
  "riqueza-10-mas-rico": {
    en: ["Wealth held by the richest 10%", "Share of households' net wealth (homes, deposits, shares and businesses, minus debts) held by the richest tenth."],
    ca: ["Riquesa en mans del 10 % més ric", "Part de la riquesa neta de les llars (habitatges, dipòsits, accions i negocis, menys deutes) que té la desena part més rica."],
    gl: ["Riqueza en mans do 10 % máis rico", "Parte da riqueza neta dos fogares (vivendas, depósitos, accións e negocios, menos débedas) que ten a décima parte máis rica."],
    eu: ["% 10 aberatsenaren eskuetan dagoen aberastasuna", "Etxeen aberastasun garbiaren (etxebizitzak, gordailuak, akzioak eta negozioak, zorrak kenduta) zein zati duen hamarren aberatsenak."],
  },
  "riqueza-50-mas-pobre": {
    en: ["Wealth held by the poorest half", "Share of households' net wealth held by the half with the least assets."],
    ca: ["Riquesa en mans de la meitat més pobra", "Part de la riquesa neta de les llars que té la meitat amb menys patrimoni."],
    gl: ["Riqueza en mans da metade máis pobre", "Parte da riqueza neta dos fogares que ten a metade con menos patrimonio."],
    eu: ["Erdi pobreenaren eskuetan dagoen aberastasuna", "Etxeen aberastasun garbiaren zein zati duen ondare gutxieneko erdiak."],
  },
  "gini-riqueza": {
    en: ["Wealth inequality (Gini)", "Gini index of households' net wealth: from 0 (everyone has the same) to 100 (one household has everything). Wealth is much more concentrated than income."],
    ca: ["Desigualtat de la riquesa (Gini)", "Índex de Gini de la riquesa neta de les llars: de 0 (tothom té el mateix) a 100 (una llar ho té tot). La riquesa està molt més concentrada que els ingressos."],
    gl: ["Desigualdade da riqueza (Gini)", "Índice de Gini da riqueza neta dos fogares: de 0 (todos teñen o mesmo) a 100 (un fogar teno todo). A riqueza está moito máis concentrada ca os ingresos."],
    eu: ["Aberastasunaren desberdintasuna (Gini)", "Etxeen aberastasun garbiaren Gini indizea: 0tik (denek berdin dute) 100era (etxe batek dena du). Aberastasuna diru-sarrerak baino askoz kontzentratuago dago."],
  },
  "riqueza-mediana-hogar": {
    en: ["Median wealth per household", "Middle value of net wealth when households are ranked from least to most assets."],
    ca: ["Riquesa mediana per llar", "Valor central de la riquesa neta quan s'ordenen les llars de menys a més patrimoni."],
    gl: ["Riqueza mediana por fogar", "Valor central da riqueza neta ao ordenar os fogares de menor a maior patrimonio."],
    eu: ["Etxeko aberastasun mediana", "Aberastasun garbiaren erdiko balioa, etxeak ondare txikienetik handienera ordenatzean."],
  },
  "riqueza-financiera-hogares": {
    en: ["Household savings and investments (financial assets)", "Everything that households (and the non-profit institutions serving them) hold in deposits and cash, shares, investment funds, bonds, insurance and pension plans at the end of the quarter, in billions of euros. It does not include homes or other goods. Series code: DMZ10S0000H.Q."],
    ca: ["Estalvis i inversions de les llars (actius financers)", "Tot el que tenen les llars (i les institucions sense ànim de lucre al seu servei) en dipòsits i efectiu, accions, fons d'inversió, renda fixa, assegurances i plans de pensions, al final del trimestre, en milers de milions d'euros. No inclou els habitatges ni altres béns. Codi de la sèrie: DMZ10S0000H.Q."],
    gl: ["Aforros e investimentos dos fogares (activos financeiros)", "Todo o que teñen os fogares (e as institucións sen fins de lucro ao seu servizo) en depósitos e efectivo, accións, fondos de investimento, renda fixa, seguros e plans de pensións, ao remate do trimestre, en miles de millóns de euros. Non inclúe as vivendas nin outros bens. Código da serie: DMZ10S0000H.Q."],
    eu: ["Etxeen aurrezkiak eta inbertsioak (finantza-aktiboak)", "Etxeek (eta haien zerbitzura dauden irabazi-asmorik gabeko erakundeek) hiruhilekoaren amaieran gordailu eta eskudirutan, akzioetan, inbertsio-funtsetan, errenta finkoan, aseguruetan eta pentsio-planetan duten guztia, mila milioi eurotan. Ez ditu etxebizitzak eta beste ondasunak barne hartzen. Seriearen kodea: DMZ10S0000H.Q."],
  },
  "riqueza-financiera-neta-hogares": {
    en: ["Households' net financial wealth", "Households' financial assets (deposits, shares, funds, insurance and pension plans) minus what they owe (loans, mainly mortgages), at the end of the quarter, in billions of euros. It does not include the value of homes. Series code: DMZ10N0000H.Q."],
    ca: ["Riquesa financera neta de les llars", "Actius financers de les llars (dipòsits, accions, fons, assegurances i plans de pensions) menys el que deuen (préstecs, sobretot hipoteques), al final del trimestre, en milers de milions d'euros. No inclou el valor dels habitatges. Codi de la sèrie: DMZ10N0000H.Q."],
    gl: ["Riqueza financeira neta dos fogares", "Activos financeiros dos fogares (depósitos, accións, fondos, seguros e plans de pensións) menos o que deben (préstamos, sobre todo hipotecas), ao remate do trimestre, en miles de millóns de euros. Non inclúe o valor das vivendas. Código da serie: DMZ10N0000H.Q."],
    eu: ["Etxeen finantza-aberastasun garbia", "Etxeen finantza-aktiboak (gordailuak, akzioak, funtsak, aseguruak eta pentsio-planak) ken zor dutena (maileguak, batez ere hipotekak), hiruhilekoaren amaieran, mila milioi eurotan. Ez du etxebizitzen balioa barne hartzen. Seriearen kodea: DMZ10N0000H.Q."],
  },
  "riesgo-pobreza-monetaria": {
    en: ["Monetary poverty risk", "Share of the population living in a household with income below the poverty threshold (60 % of the median income per consumption unit), with the income of the year before the survey. It is the at-risk-of-poverty rate in the strict sense, without material deprivation or household employment, and one of the three components of the AROPE rate."],
    ca: ["Risc de pobresa monetària", "Percentatge de la població que viu en una llar amb ingressos per sota del llindar de pobresa (el 60 % de la mediana dels ingressos per unitat de consum), amb la renda de l'any anterior a l'enquesta. És la taxa de risc de pobresa en sentit estricte, sense la carència material ni l'ocupació de la llar, i un dels tres components de la taxa AROPE."],
    gl: ["Risco de pobreza monetaria", "Porcentaxe da poboación que vive nun fogar con ingresos por debaixo do limiar de pobreza (o 60 % da mediana dos ingresos por unidade de consumo), coa renda do ano anterior á enquisa. É a taxa de risco de pobreza en sentido estrito, sen a carencia material nin o emprego do fogar, e un dos tres compoñentes da taxa AROPE."],
    eu: ["Pobrezia monetarioaren arriskua", "Pobrezia-atalasearen (kontsumo-unitateko diru-sarreren medianaren % 60) azpiko diru-sarrerak dituen etxe batean bizi den biztanleriaren ehunekoa, inkestaren aurreko urteko errentarekin. Pobrezia-arriskuaren tasa da zentzu hertsian, gabezia materialik eta etxeko enplegurik gabe, eta AROPE tasaren hiru osagaietako bat."],
  },
  "carencia-material-severa": {
    en: ["Severe material and social deprivation", "Share of the population that cannot afford at least 7 of 13 basic items (keeping the home warm, facing unexpected expenses, a week's holiday, replacing worn-out clothes or furniture, an internet connection…). It is one of the three components of the AROPE rate."],
    ca: ["Carència material i social severa", "Percentatge de la població que no es pot permetre almenys 7 de 13 coses bàsiques (mantenir la casa calenta, afrontar imprevistos, una setmana de vacances, substituir roba o mobles vells, connexió a internet…). És un dels tres components de la taxa AROPE."],
    gl: ["Carencia material e social severa", "Porcentaxe da poboación que non pode permitirse polo menos 7 de 13 cousas básicas (manter a casa quente, afrontar imprevistos, unha semana de vacacións, substituír roupa ou mobles vellos, conexión a internet…). É un dos tres compoñentes da taxa AROPE."],
    eu: ["Gabezia material eta sozial larria", "Oinarrizko 13 gauzatik gutxienez 7 ordaindu ezin dituen biztanleriaren ehunekoa (etxea bero mantentzea, ustekabeko gastuei aurre egitea, astebeteko oporrak, arropa edo altzari zaharrak ordeztea, interneteko konexioa…). AROPE tasaren hiru osagaietako bat da."],
  },
  "baja-intensidad-trabajo": {
    en: ["People in households with very little work", "Share of people aged 0 to 64 living in households whose working-age members worked less than 20 % of what they could during the previous year. It is one of the three components of the AROPE rate."],
    ca: ["Persones en llars amb molt poca feina", "Percentatge de les persones de 0 a 64 anys que viuen en llars els membres en edat de treballar de les quals van treballar menys del 20 % del que podien durant l'any anterior. És un dels tres components de la taxa AROPE."],
    gl: ["Persoas en fogares con moi pouco emprego", "Porcentaxe das persoas de 0 a 64 anos que viven en fogares cuxos membros en idade de traballar o fixeron menos do 20 % do que podían durante o ano anterior. É un dos tres compoñentes da taxa AROPE."],
    eu: ["Oso enplegu gutxiko etxeetan bizi diren pertsonak", "Lan egiteko adinean dauden kideek aurreko urtean ahal zutenaren % 20 baino gutxiago lan egin zuten etxeetan bizi diren 0 eta 64 urte bitarteko pertsonen ehunekoa. AROPE tasaren hiru osagaietako bat da."],
  },
  "trabajadores-pobres": {
    en: ["Workers at risk of poverty", "Share of people aged 18 or over in employment who live in a household with income below the poverty threshold."],
    ca: ["Treballadors en risc de pobresa", "Percentatge de les persones de 18 anys o més amb feina que viuen en una llar amb ingressos per sota del llindar de pobresa."],
    gl: ["Traballadores en risco de pobreza", "Porcentaxe das persoas de 18 anos ou máis con emprego que viven nun fogar con ingresos por debaixo do limiar de pobreza."],
    eu: ["Pobrezia-arriskuan dauden langileak", "Pobrezia-atalasearen azpiko diru-sarrerak dituen etxe batean bizi diren 18 urte edo gehiagoko landunen ehunekoa."],
  },
  "riqueza-neta-hogares": {
    en: ["Household net wealth", "Everything households own (homes, deposits, shares, funds, insurance and pension plans) minus what they owe. Homes are a Banco de España estimate and account for about three quarters."],
    ca: ["Riquesa neta de les llars", "Tot el que tenen les llars (habitatges, dipòsits, accions, fons, assegurances i plans de pensions) menys el que deuen. Els habitatges són una estimació del Banc d'Espanya i pesen unes tres quartes parts."],
    gl: ["Riqueza neta dos fogares", "Todo o que teñen os fogares (vivendas, depósitos, accións, fondos, seguros e plans de pensións) menos o que deben. As vivendas son unha estimación do Banco de España e pesan unhas tres cuartas partes."],
    eu: ["Etxeen aberastasun garbia", "Etxeek duten guztia (etxebizitzak, gordailuak, akzioak, funtsak, aseguruak eta pentsio-planak) ken zor dutena. Etxebizitzak Espainiako Bankuaren estimazioa dira eta hiru laurden inguru dira."],
  },
  "riqueza-inmobiliaria-hogares": {
    en: ["Value of households' homes", "Banco de España estimate of what all the homes owned by households are worth, at each quarter's prices. It rises when house prices rise and when new homes are built."],
    ca: ["Valor dels habitatges de les llars", "Estimació del Banc d'Espanya del que valen tots els habitatges que són de les llars, amb els preus de cada trimestre. Puja quan puja el preu de l'habitatge i quan es construeixen cases noves."],
    gl: ["Valor das vivendas dos fogares", "Estimación do Banco de España do que valen todas as vivendas que son dos fogares, cos prezos de cada trimestre. Sobe cando sobe o prezo da vivenda e cando se constrúen casas novas."],
    eu: ["Etxeen etxebizitzen balioa", "Espainiako Bankuaren estimazioa, etxeenak diren etxebizitza guztiek balio dutenari buruzkoa, hiruhileko bakoitzeko prezioekin. Etxebizitzaren prezioa igotzen denean eta etxe berriak eraikitzen direnean igotzen da."],
  },
  "brecha-empleo-genero": {
    en: ["Employment gap between men and women", "Difference between the employment rate of men and that of women aged 20 to 64, in percentage points. If it is 10 points, out of every 100 men of that age 10 more are in work than out of every 100 women. Eurostat calculates it from the Labour Force Survey."],
    ca: ["Bretxa d'ocupació entre homes i dones", "Diferència entre la taxa d'ocupació dels homes i la de les dones de 20 a 64 anys, en punts percentuals. Si és de 10 punts, de cada 100 homes d'aquesta edat en treballen 10 més que de cada 100 dones. La calcula Eurostat amb l'Enquesta de Població Activa."],
    gl: ["Fenda de emprego entre homes e mulleres", "Diferenza entre a taxa de emprego dos homes e a das mulleres de 20 a 64 anos, en puntos porcentuais. Se é de 10 puntos, de cada 100 homes desa idade traballan 10 máis que de cada 100 mulleres. Calcúlaa Eurostat coa Enquisa de Poboación Activa."],
    eu: ["Gizonen eta emakumeen arteko enplegu-arrakala", "20 eta 64 urte bitarteko gizonen enplegu-tasaren eta emakumeenaren arteko aldea, ehuneko-puntutan. 10 puntukoa bada, adin horretako 100 gizonetik 100 emakumetik baino 10 gehiagok egiten dute lan. Eurostatek kalkulatzen du Biztanleria Aktiboaren Inkestarekin."],
  },
  "base-cotizacion-media-mujeres": {
    en: ["Average contribution base of women", "Average monthly base on which women in the General Scheme of the Social Security contribute (without the special schemes for farm workers and household employees). It counts all jobs, full-time and part-time, so part of the difference with men comes from women working part-time more often."],
    ca: ["Base mitjana de cotització de les dones", "Base mitjana mensual per la qual cotitzen les dones del Règim General de la Seguretat Social (sense els sistemes especials agrari i d'empleats de la llar). Compta totes les feines, a jornada completa i parcial, així que part de la diferència amb els homes ve del fet que elles treballen més a temps parcial."],
    gl: ["Base media de cotización das mulleres", "Base media mensual pola que cotizan as mulleres do Réxime Xeral da Seguridade Social (sen os sistemas especiais agrario e de empregados do fogar). Conta todos os empregos, a xornada completa e parcial, así que parte da diferenza cos homes vén de que elas traballan máis a tempo parcial."],
    eu: ["Emakumeen batez besteko kotizazio-oinarria", "Gizarte Segurantzaren Erregimen Orokorreko emakumeek kotizatzen duten hileko batez besteko oinarria (nekazaritzako eta etxeko langileen sistema berezirik gabe). Enplegu guztiak zenbatzen ditu, lanaldi osokoak eta partzialekoak; beraz, gizonekiko aldearen zati bat emakumeek lanaldi partzialean gehiago lan egitetik dator."],
  },
  "base-cotizacion-media-hombres": {
    en: ["Average contribution base of men", "Average monthly base on which men in the General Scheme of the Social Security contribute (without the special schemes for farm workers and household employees). It counts all jobs, full-time and part-time."],
    ca: ["Base mitjana de cotització dels homes", "Base mitjana mensual per la qual cotitzen els homes del Règim General de la Seguretat Social (sense els sistemes especials agrari i d'empleats de la llar). Compta totes les feines, a jornada completa i parcial."],
    gl: ["Base media de cotización dos homes", "Base media mensual pola que cotizan os homes do Réxime Xeral da Seguridade Social (sen os sistemas especiais agrario e de empregados do fogar). Conta todos os empregos, a xornada completa e parcial."],
    eu: ["Gizonen batez besteko kotizazio-oinarria", "Gizarte Segurantzaren Erregimen Orokorreko gizonek kotizatzen duten hileko batez besteko oinarria (nekazaritzako eta etxeko langileen sistema berezirik gabe). Enplegu guztiak zenbatzen ditu, lanaldi osokoak eta partzialekoak."],
  },
  "pobreza-exclusion-discapacidad": {
    en: ["People with disabilities at risk of poverty or social exclusion", "Share of people aged 16 or over with some limitation, moderate or severe, in usual activities because of a health problem who are at risk of poverty or social exclusion (AROPE rate). The limitation is reported by the person in the Living Conditions Survey: it is not the disability certificate. Eurostat flags a break in series in 2024 in the figure for Spain."],
    ca: ["Persones amb discapacitat en risc de pobresa o exclusió", "Percentatge de les persones de 16 anys o més amb alguna limitació, moderada o greu, per a les activitats habituals per un problema de salut que estan en risc de pobresa o exclusió social (taxa AROPE). La limitació la declara la mateixa persona a l'Enquesta de Condicions de Vida: no és el certificat de discapacitat. Eurostat marca una ruptura de sèrie el 2024 en la dada d'Espanya."],
    gl: ["Persoas con discapacidade en risco de pobreza ou exclusión", "Porcentaxe das persoas de 16 anos ou máis con algunha limitación, moderada ou grave, para as actividades habituais por un problema de saúde que están en risco de pobreza ou exclusión social (taxa AROPE). A limitación declaraa a propia persoa na Enquisa de Condicións de Vida: non é o certificado de discapacidade. Eurostat marca unha ruptura de serie en 2024 no dato de España."],
    eu: ["Pobrezia- edo bazterketa-arriskuan dauden desgaitasuna duten pertsonak", "Osasun-arazo batengatik ohiko jardueretarako mugaren bat (ertaina edo larria) duten 16 urteko edo gehiagoko pertsonen artean, pobrezia- edo gizarte-bazterketa-arriskuan daudenen ehunekoa (AROPE tasa). Muga pertsonak berak adierazten du Bizi Baldintzen Inkestan: ez da desgaitasun-ziurtagiria. Eurostatek serie-haustura bat markatzen du 2024an Espainiako datuan."],
  },
} satisfies Record<string, Fila>;
