// Indicadores de «energia-clima» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

type L = 'en' | 'ca' | 'gl' | 'eu';
type T4 = Record<L, string>;
const f = (n: T4, a: T4): Fila => ({ en: [n.en, a.en], ca: [n.ca, a.ca], gl: [n.gl, a.gl], eu: [n.eu, a.eu] });

// Electricidad por tecnología, según Eurostat
const ELEC = (n: T4, que: T4): Fila => f(n, {
  en: `Share of the electricity produced each month that comes from ${que.en}. Net generation, according to Eurostat.`,
  ca: `Part de l'electricitat produïda cada mes que surt ${que.ca}. Generació neta, segons Eurostat.`,
  gl: `Parte da electricidade producida cada mes que sae ${que.gl}. Xeración neta, segundo Eurostat.`,
  eu: `Hilero ekoitzitako elektrizitatetik ${que.eu} datorren zatia. Sorkuntza garbia, Eurostaten arabera.`,
});

const RECARGA: T4 = {
  en: 'It counts what is in the official register on the last day of the month, as declared by the owners; the register is saved here month by month since December 2026, because it only gives a snapshot of the day. Figures from industry associations use another method.',
  ca: 'Compta el que hi ha al registre oficial l\'últim dia del mes, segons el que declaren els titulars; el registre es desa aquí mes a mes des del desembre de 2026, perquè només dona la foto del dia. Les xifres de les associacions del sector fan servir un altre mètode.',
  gl: 'Conta o que hai no rexistro oficial o último día do mes, segundo o que declaran os titulares; o rexistro gárdase aquí mes a mes desde decembro de 2026, porque só dá a foto do día. As cifras das asociacións do sector usan outro método.',
  eu: 'Hilaren azken egunean erregistro ofizialean dagoena zenbatzen du, titularrek aitortzen dutenaren arabera; erregistroa hemen hilez hile gordetzen da 2026ko abendutik, eguneko argazkia baino ez baitu ematen. Sektoreko elkarteen zifrek beste metodo bat erabiltzen dute.',
};
const AUTOC: T4 = {
  en: 'Each edition is made with the distributors\' data at its date: the 2025 edition gives less capacity than the 2024 one in some regions (Catalonia, Basque Country, Canary Islands, Balearic Islands), and the ministry does not explain it in the table.',
  ca: 'Cada edició es fa amb les dades de les distribuïdores a la seva data: la del 2025 dona menys potència que la del 2024 en algunes comunitats (Catalunya, País Basc, Canàries, Balears), i el ministeri no ho explica a la taula.',
  gl: 'Cada edición faise cos datos das distribuidoras á súa data: a de 2025 dá menos potencia ca a de 2024 nalgunhas comunidades (Cataluña, País Vasco, Canarias, Baleares), e o ministerio non o explica na táboa.',
  eu: 'Edizio bakoitza banatzaileen datuekin egiten da bere datan: 2025ekoak 2024koak baino potentzia txikiagoa ematen du erkidego batzuetan (Katalunia, Euskadi, Kanariak, Balearrak), eta ministerioak ez du taulan azaltzen.',
};
const PM = (tam: string, oms: string, ue: string): T4 => ({
  en: `It is the average of official monitoring stations with data on at least 75% of days. Each municipality, province, region and Spain is the average of its stations, so it says what the networks measure (they have more stations in cities and next to traffic) and not the exposure of the whole population. For reference, the WHO recommends not exceeding ${oms} µg/m³ as an annual average and the EU sets ${ue} µg/m³ as the limit from 2030. There is no data in this format from 2016 to 2021.`,
  ca: `És la mitjana de les estacions oficials de mesura amb dades d'almenys el 75 % dels dies. Cada municipi, província, comunitat i Espanya és la mitjana de les seves estacions, així que diu el que mesuren les xarxes (que tenen més estacions a les ciutats i al costat del trànsit) i no l'exposició de tota la població. Com a referència, l'OMS recomana no passar de ${oms} µg/m³ de mitjana anual i la UE fixa ${ue} µg/m³ com a límit des del 2030. No hi ha dades en aquest format del 2016 al 2021.`,
  gl: `É a media das estacións oficiais de medición con datos de polo menos o 75 % dos días. Cada concello, provincia, comunidade e España é a media das súas estacións, así que di o que miden as redes (que teñen máis estacións nas cidades e xunto ao tráfico) e non a exposición de toda a poboación. Como referencia, a OMS recomenda non pasar de ${oms} µg/m³ de media anual e a UE fixa ${ue} µg/m³ como límite desde 2030. Non hai datos neste formato de 2016 a 2021.`,
  eu: `Gutxienez egunen % 75ean datuak dituzten neurketa-estazio ofizialen batez bestekoa da. Udalerri, probintzia, erkidego bakoitza eta Espainia bere estazioen batez bestekoa dira; beraz, sareek neurtzen dutena adierazten du (estazio gehiago dituzte hirietan eta trafikoaren ondoan), ez biztanle guztien esposizioa. Erreferentzia gisa, OMEk gomendatzen du urteko batez bestekoak ${oms} µg/m³ ez gainditzea, eta EBk ${ue} µg/m³-ko muga ezartzen du 2030etik aurrera. 2016tik 2021era ez dago formatu honetako daturik.`,
});
const PROVIS: T4 = {
  en: 'Only complete months; the most recent are provisional.',
  ca: 'Només mesos complets; els més recents són provisionals.',
  gl: 'Só meses completos; os máis recentes son provisionais.',
  eu: 'Hilabete osoak bakarrik; berrienak behin-behinekoak dira.',
};
const BALANCE: T4 = {
  en: 'final consumption: it does not count energy lost producing electricity or used by the energy sector itself',
  ca: 'consum final: no compta la que es perd en produir electricitat ni la que fa servir el mateix sector energètic',
  gl: 'consumo final: non conta a que se perde ao producir electricidade nin a que usa o propio sector enerxético',
  eu: 'azken kontsumoa: ez du kontatzen elektrizitatea ekoiztean galtzen dena ezta energia-sektoreak berak erabiltzen duena ere',
};
const BAL_EUROSTAT: T4 = {
  en: 'Eurostat calculates it with the energy balance sent by the Ministry for the Ecological Transition.',
  ca: 'Eurostat la calcula amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica.',
  gl: 'Eurostat calcúlaa co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica.',
  eu: 'Eurostatek Trantsizio Ekologikorako Ministerioak bidaltzen dion balantze energetikoarekin kalkulatzen du.',
};
const MAPA: T4 = {
  en: 'the Ministry of Agriculture, Fisheries and Food',
  ca: 'el Ministeri d\'Agricultura, Pesca i Alimentació',
  gl: 'o Ministerio de Agricultura, Pesca e Alimentación',
  eu: 'Nekazaritza, Arrantza eta Elikadura Ministerioak',
};
const CORES: T4 = {
  en: 'according to the sales that operators report to CORES, the public body that monitors oil reserves',
  ca: 'segons les vendes que comuniquen els operadors a CORES, l\'entitat pública que vigila les reserves de petroli',
  gl: 'segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo',
  eu: 'operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera',
};

export default {
  'ccs-inundaciones-expedientes': {
    en: ["Flood damage claims handled by the CCS", "Property damage cases by year of the flood, excluding cancellations and denials. One flood can cause many claims."],
    ca: ["Expedients del Consorci per inundacions", "Expedients de danys en béns per any de la inundació, descomptades les anul·lacions i denegacions. Una inundació pot generar molts expedients."],
    gl: ["Expedientes do Consorcio por inundacións", "Expedientes de danos en bens por ano da inundación, descontadas as anulacións e denegacións. Unha inundación pode xerar moitos expedientes."],
    eu: ["Partzuergoaren uholde espedienteak", "Ondasunen kalteen espedienteak uholdearen urtearen arabera, baliogabetuak eta ukatuak kenduta. Uholde batek espediente asko sor ditzake."],
  },
  'ccs-inundaciones-indemnizaciones': {
    en: ["CCS compensation for flood damage", "Amounts paid or reserved for property damage by year of loss, in euros at the end of the last year published."],
    ca: ["Indemnitzacions del Consorci per inundacions", "Imports pagats o provisionats per danys en béns segons l’any del sinistre, en euros de tancament del darrer any publicat."],
    gl: ["Indemnizacións do Consorcio por inundacións", "Importes pagados ou provisionados por danos en bens segundo o ano do sinistro, en euros do peche do último ano publicado."],
    eu: ["Partzuergoaren kalte-ordainak uholdeengatik", "Ondasunen kalteengatik ordaindutako edo erreserbatutako zenbatekoak, ezbeharraren urtearen arabera, argitaratutako azken urtearen amaierako eurotan."],
  },
  'ccs-terremotos-expedientes': {
    en: ["Earthquake damage claims handled by the CCS", "Property damage cases by year of the earthquake, excluding cancellations and denials. Almost all are from 2011, the year of the Lorca earthquake. One earthquake can cause many claims."],
    ca: ["Expedients del Consorci per terratrèmols", "Expedients de danys en béns per any del terratrèmol, descomptades les anul·lacions i denegacions. Gairebé tots són del 2011, l’any del terratrèmol de Lorca. Un terratrèmol pot generar molts expedients."],
    gl: ["Expedientes do Consorcio por terremotos", "Expedientes de danos en bens por ano do terremoto, descontadas as anulacións e denegacións. Case todos son de 2011, o ano do terremoto de Lorca. Un terremoto pode xerar moitos expedientes."],
    eu: ["Partzuergoaren lurrikara espedienteak", "Ondasunen kalteen espedienteak lurrikararen urtearen arabera, baliogabetuak eta ukatuak kenduta. Ia denak 2011koak dira, Lorcako lurrikararen urtekoak. Lurrikara batek espediente asko sor ditzake."],
  },
  'ccs-terremotos-indemnizaciones': {
    en: ["CCS compensation for earthquake damage", "Amounts paid or reserved for property damage from earthquakes by year of loss, in euros at the end of the last year published. It only covers insured property."],
    ca: ["Indemnitzacions del Consorci per terratrèmols", "Imports pagats o provisionats per danys en béns per terratrèmols segons l’any del sinistre, en euros de tancament del darrer any publicat. Només cobreix els béns assegurats."],
    gl: ["Indemnizacións do Consorcio por terremotos", "Importes pagados ou provisionados por danos en bens por terremotos segundo o ano do sinistro, en euros do peche do último ano publicado. Só cobre os bens asegurados."],
    eu: ["Partzuergoaren kalte-ordainak lurrikarengatik", "Lurrikarek ondasunetan egindako kalteengatik ordaindutako edo erreserbatutako zenbatekoak, ezbeharraren urtearen arabera, argitaratutako azken urtearen amaierako eurotan. Aseguratutako ondasunak bakarrik hartzen ditu."],
  },
  'ccs-temporales-expedientes': {
    en: ["Windstorm damage claims handled by the CCS", "Property damage cases caused by extraordinary winds or tornadoes, by year of loss, excluding cancellations and denials. Up to 1986 they also include damage from direct rain, hail and snow, which the CCS no longer covers."],
    ca: ["Expedients del Consorci per temporals de vent", "Expedients de danys en béns per vent extraordinari o tornados segons l’any del sinistre, descomptades les anul·lacions i denegacions. Fins al 1986 inclouen també danys de pluja directa, pedra i neu, que avui el Consorci no cobreix."],
    gl: ["Expedientes do Consorcio por temporais de vento", "Expedientes de danos en bens por vento extraordinario ou tornados segundo o ano do sinistro, descontadas as anulacións e denegacións. Ata 1986 inclúen tamén danos de choiva directa, pedrazo e neve, que hoxe o Consorcio non cobre."],
    eu: ["Partzuergoaren haize-ekaitzen espedienteak", "Aparteko haizeak edo tornadoek ondasunetan egindako kalteen espedienteak, ezbeharraren urtearen arabera, baliogabetuak eta ukatuak kenduta. 1986ra arte zuzeneko euriaren, txingorraren eta elurraren kalteak ere sartzen dira, gaur egun Partzuergoak estaltzen ez dituenak."],
  },
  'ccs-temporales-indemnizaciones': {
    en: ["CCS compensation for windstorm damage", "Amounts paid or reserved for property damage from extraordinary winds or tornadoes by year of loss, in euros at the end of the last year published. Up to 1986 they also include damage from direct rain, hail and snow. Wind below that threshold is paid by each person's insurer."],
    ca: ["Indemnitzacions del Consorci per temporals de vent", "Imports pagats o provisionats per danys en béns per vent extraordinari o tornados segons l’any del sinistre, en euros de tancament del darrer any publicat. Fins al 1986 inclouen també danys de pluja directa, pedra i neu. El vent que no arriba a aquest llindar el paga l’asseguradora de cadascú."],
    gl: ["Indemnizacións do Consorcio por temporais de vento", "Importes pagados ou provisionados por danos en bens por vento extraordinario ou tornados segundo o ano do sinistro, en euros do peche do último ano publicado. Ata 1986 inclúen tamén danos de choiva directa, pedrazo e neve. O vento que non chega a ese limiar págao a aseguradora de cadaquén."],
    eu: ["Partzuergoaren kalte-ordainak haize-ekaitzengatik", "Aparteko haizeak edo tornadoek ondasunetan egindako kalteengatik ordaindutako edo erreserbatutako zenbatekoak, ezbeharraren urtearen arabera, argitaratutako azken urtearen amaierako eurotan. 1986ra arte zuzeneko euriaren, txingorraren eta elurraren kalteak ere sartzen dira. Atalase horretara iristen ez den haizea bakoitzaren aseguru-etxeak ordaintzen du."],
  },
  'poblacion-zona-inundable': {
    en: ["Population in flood zones", "People living where the water would reach in a river flood of medium probability (100-year return period: a 1% chance each year), by region and province. Our own sum from the Ministry's risk maps, which only cover the stretches studied because they carry more risk: a place that is not listed is not safe. It does not count flooding from the sea. The studies were done between 2011 and 2024, and the period is the year in which the Ministry updated the map. It is not a series: when it is updated, a change may come from more stretches being studied."],
    ca: ["Població en zona inundable", "Persones que viuen on arribaria l’aigua en una crescuda dels rius de probabilitat mitjana (període de retorn de 100 anys: un 1 % de probabilitat cada any), per comunitat i província. Suma pròpia dels mapes de risc del Ministeri, que només cobreixen els trams estudiats perquè tenen més risc: un lloc que no hi surt no està fora de perill. No compta les inundacions pel mar. Els estudis es van fer entre el 2011 i el 2024, i el període és l’any en què el Ministeri va actualitzar el mapa. No és una sèrie: quan s’actualitzi, un canvi pot venir del fet que s’estudien més trams."],
    gl: ["Poboación en zona inundable", "Persoas que viven onde chegaría a auga nunha crecida dos ríos de probabilidade media (período de retorno de 100 anos: un 1 % de probabilidade cada ano), por comunidade e provincia. Suma propia dos mapas de risco do Ministerio, que só cobren os tramos estudados por teren máis risco: un sitio que non sae non está a salvo. Non conta as inundacións polo mar. Os estudos fixéronse entre 2011 e 2024, e o período é o ano en que o Ministerio actualizou o mapa. Non é unha serie: cando se actualice, un cambio pode vir de que se estudan máis tramos."],
    eu: ["Uholde-arriskuko eremuetako biztanleak", "Probabilitate ertaineko (100 urteko itzulera-aldia: urtero % 1eko probabilitatea) ibai-uholde batean ura iritsiko litzatekeen lekuetan bizi diren pertsonak, erkidegoka eta probintziaka. Gure batura da, Ministerioaren arrisku-mapekin; mapa horiek arrisku handiagoa dutelako aztertu diren tarteak bakarrik hartzen dituzte: agertzen ez den lekua ez dago arriskurik gabe. Ez ditu itsasoak eragindako uholdeak zenbatzen. Azterketak 2011 eta 2024 artean egin ziren, eta aldia Ministerioak mapa eguneratu zuen urtea da. Ez da serie bat: eguneratzen denean, aldaketa tarte gehiago aztertzetik etor daiteke."],
  },
  'poblacion-zona-inundable-500': {
    en: ["Population in flood zones in exceptional floods", "People living where the water would reach in a river flood of an exceptional kind (500-year return period: a 0.2% chance each year), by region and province. Our own sum from the Ministry's risk maps, which only cover the stretches studied because they carry more risk: a place that is not listed is not safe. It does not count flooding from the sea. The studies were done between 2011 and 2024, and the period is the year in which the Ministry updated the map. It is not a series: when it is updated, a change may come from more stretches being studied."],
    ca: ["Població en zona inundable en crescudes excepcionals", "Persones que viuen on arribaria l’aigua en una crescuda dels rius excepcional (període de retorn de 500 anys: un 0,2 % de probabilitat cada any), per comunitat i província. Suma pròpia dels mapes de risc del Ministeri, que només cobreixen els trams estudiats perquè tenen més risc: un lloc que no hi surt no està fora de perill. No compta les inundacions pel mar. Els estudis es van fer entre el 2011 i el 2024, i el període és l’any en què el Ministeri va actualitzar el mapa. No és una sèrie: quan s’actualitzi, un canvi pot venir del fet que s’estudien més trams."],
    gl: ["Poboación en zona inundable en crecidas excepcionais", "Persoas que viven onde chegaría a auga nunha crecida dos ríos excepcional (período de retorno de 500 anos: un 0,2 % de probabilidade cada ano), por comunidade e provincia. Suma propia dos mapas de risco do Ministerio, que só cobren os tramos estudados por teren máis risco: un sitio que non sae non está a salvo. Non conta as inundacións polo mar. Os estudos fixéronse entre 2011 e 2024, e o período é o ano en que o Ministerio actualizou o mapa. Non é unha serie: cando se actualice, un cambio pode vir de que se estudan máis tramos."],
    eu: ["Uholde-arriskuko eremuetako biztanleak, aparteko uholdeetan", "Aparteko (500 urteko itzulera-aldia: urtero % 0,2ko probabilitatea) ibai-uholde batean ura iritsiko litzatekeen lekuetan bizi diren pertsonak, erkidegoka eta probintziaka. Gure batura da, Ministerioaren arrisku-mapekin; mapa horiek arrisku handiagoa dutelako aztertu diren tarteak bakarrik hartzen dituzte: agertzen ez den lekua ez dago arriskurik gabe. Ez ditu itsasoak eragindako uholdeak zenbatzen. Azterketak 2011 eta 2024 artean egin ziren, eta aldia Ministerioak mapa eguneratu zuen urtea da. Ez da serie bat: eguneratzen denean, aldaketa tarte gehiago aztertzetik etor daiteke."],
  },
  'precio-electricidad': f(
    { en: 'Electricity price (wholesale market)', ca: 'Preu de l\'electricitat (mercat majorista)', gl: 'Prezo da electricidade (mercado maiorista)', eu: 'Elektrizitatearen prezioa (handizkako merkatua)' },
    {
      en: 'Daily average of the marginal price of the OMIE peninsular day-ahead market for the Spanish zone, in €/MWh. The household bill includes other components. In the Canary Islands the peninsular price serves as a reference for demand.',
      ca: 'Mitjana diària del preu marginal del mercat diari peninsular de la zona espanyola d\'OMIE, en €/MWh. La factura domèstica inclou altres components. A Canàries el preu peninsular serveix de referència per a la demanda.',
      gl: 'Media diaria do prezo marxinal do mercado diario peninsular da zona española de OMIE, en €/MWh. A factura doméstica inclúe outros compoñentes. En Canarias o prezo peninsular serve de referencia para a demanda.',
      eu: 'OMIEren Espainiako zonako egun aurreko merkatu penintsularreko prezio marjinalaren eguneko batez bestekoa, €/MWh-tan. Etxeko fakturak beste osagai batzuk ere baditu. Kanarietan prezio penintsularra eskariaren erreferentzia da.',
    }),
  'precio-luz-pvpc': f(
    { en: 'Regulated electricity price (PVPC)', ca: 'Preu de la llum regulada (PVPC)', gl: 'Prezo da luz regulada (PVPC)', eu: 'Argindar araututako prezioa (PVPC)' },
    {
      en: 'Simple average of the hourly prices of the energy term of the PVPC 2.0TD tariff in the peninsular market (REData). The hourly prices are added and divided by the 23, 24 or 25 actual hours of the day. The download keeps the sum, the number of hours and the quotient before display rounding. It includes its tolls and charges. The bill also depends on hourly consumption, the power term and taxes. Individuals and micro-enterprises with supply at up to 1 kV and contracted power of up to 10 kW in each time period are eligible. A contract of 10 kW in all periods meets the power limit; exceeding it in a single one rules it out. The OMIE wholesale price is another series.',
      ca: 'Mitjana simple dels preus horaris del terme d\'energia del PVPC 2.0TD al mercat peninsular (REData). Se sumen els preus horaris i es divideix per les 23, 24 o 25 hores reals del dia. La descàrrega conserva la suma, el nombre d\'hores i el quocient abans de l\'arrodoniment de presentació. Inclou els seus peatges i càrrecs. La factura depèn també del consum horari, el terme de potència i els impostos. S\'hi poden acollir les persones físiques i les microempreses amb subministrament a tensió de fins a 1 kV i potència contractada de fins a 10 kW en cada període horari. Un contracte de 10 kW en tots els períodes compleix el límit de potència; superar-lo en un de sol el deixa fora. El preu majorista d\'OMIE és una altra sèrie.',
      gl: 'Media simple dos prezos horarios do termo de enerxía do PVPC 2.0TD no mercado peninsular (REData). Súmanse os prezos horarios e divídese polas 23, 24 ou 25 horas reais do día. A descarga conserva a suma, o número de horas e o cociente antes do redondeo de presentación. Inclúe as súas peaxes e cargos. A factura depende tamén do consumo horario, o termo de potencia e os impostos. Poden acollerse as persoas físicas e as microempresas con subministración a tensión de ata 1 kV e potencia contratada de ata 10 kW en cada período horario. Un contrato de 10 kW en todos os períodos cumpre o límite de potencia; superalo nun só déixao fóra. O prezo maiorista de OMIE é outra serie.',
      eu: 'PVPC 2.0TD tarifaren energia-terminoaren orduko prezioen batez besteko sinplea merkatu penintsularrean (REData). Orduko prezioak batu eta eguneko benetako 23, 24 edo 25 orduekin zatitzen da. Deskargak batura, ordu kopurua eta zatidura gordetzen ditu aurkezpeneko biribildu aurretik. Bere bidesariak eta kargak barne. Fakturak orduko kontsumoaren, potentzia-terminoaren eta zergen mende ere badago. Pertsona fisikoek eta mikroenpresek har dezakete, 1 kV arteko tentsioko hornidurarekin eta ordu-aldi bakoitzean 10 kW arteko potentzia kontratatuarekin. Aldi guztietan 10 kW-eko kontratuak potentzia-muga betetzen du; bakar batean gainditzeak kanpoan uzten du. OMIEren handizkako prezioa beste serie bat da.',
    }),
  'precio-luz-hogares': f(
    { en: 'Electricity price for households', ca: 'Preu de la llum per a les llars', gl: 'Prezo da luz para os fogares', eu: 'Argindarraren prezioa etxeentzat' },
    {
      en: 'What a household pays on average per kWh of electricity, with all taxes and charges, in the half-year, for consumption of between 2,500 and 5,000 kWh a year (that of an average household). It combines free-market and PVPC contracts. The comparison with the EU and with other countries always uses that same band. In Spain and in the EU average, each kWh costs more for households that use less and less for those that use more, so the price for another band, or the average of all bands, cannot be compared with this one. Unlike the OMIE wholesale price, it is the bill price. What a household spends on average on electricity over the whole year is in «Average household spending on electricity».',
      ca: 'El que paga de mitjana una llar per cada kWh d\'electricitat, amb tots els impostos i càrrecs, al semestre, per a un consum d\'entre 2.500 i 5.000 kWh l\'any (el d\'una llar mitjana). Ajunta els contractes del mercat lliure i els del PVPC. La comparació amb la UE i amb altres països fa servir sempre aquest mateix tram. A Espanya i a la mitjana de la UE, el kWh surt més car a les llars que consumeixen menys i més barat a les que consumeixen més, de manera que el preu d\'un altre tram, o la mitjana de tots, no es pot comparar amb aquest. A diferència del preu majorista d\'OMIE, és el de la factura. El que gasta de mitjana una llar en llum en tot l\'any és a «Despesa mitjana d\'una llar en electricitat».',
      gl: 'O que paga de media un fogar por cada kWh de electricidade, con todos os impostos e cargos, no semestre, para un consumo de entre 2.500 e 5.000 kWh ao ano (o dun fogar medio). Xunta os contratos do mercado libre e os do PVPC. A comparación coa UE e con outros países usa sempre ese mesmo tramo. En España e na media da UE, o kWh sae máis caro aos fogares que consomen menos e máis barato aos que consomen máis, así que o prezo doutro tramo, ou a media de todos, non se pode comparar con este. A diferenza do prezo maiorista de OMIE, é o da factura. O que gasta de media un fogar en luz en todo o ano está en «Gasto medio dun fogar en electricidade».',
      eu: 'Etxe batek batez beste kWh elektrizitate bakoitzeko ordaintzen duena, zerga eta karga guztiekin, seihilekoan, urtean 2.500 eta 5.000 kWh arteko kontsumorako (batez besteko etxe batena). Merkatu libreko eta PVPCko kontratuak batzen ditu. EBrekin eta beste herrialde batzuekin alderatzeko, tarte hori bera erabiltzen da beti. Espainian eta EBko batezbestekoan, kWh-a garestiagoa da gutxiago kontsumitzen duten etxeentzat, eta merkeagoa gehiago kontsumitzen dutenentzat; beraz, beste tarte bateko prezioa edo tarte guztien batezbestekoa ezin da honekin alderatu. OMIEren handizkako prezioa ez bezala, fakturakoa da. Etxe batek urte osoan argindarrean batez beste gastatzen duena «Etxe baten batez besteko gastua elektrizitatean» adierazlean dago.',
    }),
  'gasto-luz-hogar': f(
    { en: 'Average household spending on electricity', ca: 'Despesa mitjana d\'una llar en electricitat', gl: 'Gasto medio dun fogar en electricidade', eu: 'Etxe baten batez besteko gastua elektrizitatean' },
    {
      en: 'What a household spends on average on electricity in a year, in euros of each year, according to the Household Budget Survey. It is the average of all households, with taxes; it is not the price per kWh (that is «Electricity price for households»).',
      ca: 'El que gasta de mitjana una llar en electricitat en un any, en euros de cada any, segons l\'Enquesta de Pressupostos Familiars. És la mitjana de totes les llars, amb impostos; no és el preu del kWh (aquest és «Preu de la llum per a les llars»).',
      gl: 'O que gasta de media un fogar en electricidade nun ano, en euros de cada ano, segundo a Enquisa de Orzamentos Familiares. É a media de todos os fogares, con impostos; non é o prezo do kWh (ese é «Prezo da luz para os fogares»).',
      eu: 'Etxe batek urtebetean elektrizitatean batez beste gastatzen duena, urte bakoitzeko eurotan, Familia Aurrekontuen Inkestaren arabera. Etxe guztien batez bestekoa da, zergekin; ez da kWh-aren prezioa (hori «Argindarraren prezioa etxeentzat» da).',
    }),
  'precio-gas-mibgas': f(
    { en: 'Wholesale gas price (MIBGAS)', ca: 'Preu del gas al mercat majorista (MIBGAS)', gl: 'Prezo do gas no mercado maiorista (MIBGAS)', eu: 'Gasaren prezioa handizkako merkatuan (MIBGAS)' },
    {
      en: 'Monthly average of the MIBGAS index, the day-ahead reference price of natural gas in the Spanish organised market (virtual balancing point), in euros per megawatt hour. It is the wholesale price: the household bill also carries tolls, taxes and margin. Only complete months.',
      ca: 'Mitjana del mes de l\'índex MIBGAS, el preu de referència del gas natural per al dia següent al mercat organitzat espanyol (punt virtual de balanç), en euros per megawatt hora. És el preu majorista: el de la factura de les llars porta a més peatges, impostos i marge. Només mesos complets.',
      gl: 'Media do mes do índice MIBGAS, o prezo de referencia do gas natural para o día seguinte no mercado organizado español (punto virtual de balance), en euros por megavatio hora. É o prezo maiorista: o da factura dos fogares leva ademais peaxes, impostos e marxe. Só meses completos.',
      eu: 'MIBGAS indizearen hileko batez bestekoa, gas naturalaren hurrengo eguneko erreferentzia-prezioa Espainiako merkatu antolatuan (balantze-puntu birtuala), euro megawatt-orduko. Handizkako prezioa da: etxeen fakturak bidesariak, zergak eta marjina ere baditu. Hilabete osoak bakarrik.',
    }),
  'precio-gas-hogares': f(
    { en: 'Natural gas price for households', ca: 'Preu del gas natural per a les llars', gl: 'Prezo do gas natural para os fogares', eu: 'Gas naturalaren prezioa etxeentzat' },
    {
      en: 'What a household pays on average per kWh of natural gas, with all taxes and charges, in the half-year, for consumption of between 20 and 200 GJ a year (from about 5,600 to 55,600 kWh, that of a home with gas heating).',
      ca: 'El que paga de mitjana una llar per cada kWh de gas natural, amb tots els impostos i càrrecs, al semestre, per a un consum d\'entre 20 i 200 GJ l\'any (d\'uns 5.600 a 55.600 kWh, el d\'una casa amb calefacció de gas).',
      gl: 'O que paga de media un fogar por cada kWh de gas natural, con todos os impostos e cargos, no semestre, para un consumo de entre 20 e 200 GJ ao ano (duns 5.600 a 55.600 kWh, o dunha casa con calefacción de gas).',
      eu: 'Etxe batek batez beste gas naturalaren kWh bakoitzeko ordaintzen duena, zerga eta karga guztiekin, seihilekoan, urtean 20 eta 200 GJ arteko kontsumorako (5.600 eta 55.600 kWh inguru artean, gas-berokuntza duen etxe batena).',
    }),
  'emisiones-gei-trimestre': f(
    { en: 'Greenhouse gas emissions in the quarter', ca: 'Emissions de gasos d\'efecte hivernacle al trimestre', gl: 'Emisións de gases de efecto invernadoiro no trimestre', eu: 'Berotegi-efektuko gasen isuriak hiruhilekoan' },
    {
      en: 'Greenhouse gases emitted in a quarter by businesses and households resident in Spain (heating and cars included), in thousand tonnes of CO₂ equivalent. It is the INE emissions account, which counts by who emits and not where: it includes what ships, planes and lorries of Spanish companies emit abroad, so it does not match the official inventory. It changes a lot from quarter to quarter (more heating in winter): it is compared with the same quarter of the previous year.',
      ca: 'Gasos d\'efecte hivernacle que emeten en un trimestre les empreses i les llars residents a Espanya (calefacció i cotxe inclosos), en milers de tones de CO₂ equivalent. És el compte d\'emissions de l\'INE, que compta per qui emet i no per on: inclou el que emeten fora els vaixells, avions i camions d\'empreses espanyoles, així que no coincideix amb l\'inventari oficial. Canvia molt d\'un trimestre a l\'altre (més calefacció a l\'hivern): es compara amb el mateix trimestre de l\'any anterior.',
      gl: 'Gases de efecto invernadoiro que emiten nun trimestre as empresas e os fogares residentes en España (calefacción e coche incluídos), en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde: inclúe o que emiten fóra os barcos, avións e camións de empresas españolas, así que non coincide co inventario oficial. Cambia moito dun trimestre a outro (máis calefacción no inverno): compárase co mesmo trimestre do ano anterior.',
      eu: 'Espainian bizi diren enpresek eta etxeek hiruhileko batean isurtzen dituzten berotegi-efektuko gasak (berokuntza eta autoa barne), CO₂ baliokideko milaka tonatan. INEren isurien kontua da, nork isurtzen duen kontatzen duena eta ez non: Espainiako enpresen itsasontziek, hegazkinek eta kamioiek kanpoan isurtzen dutena barne hartzen du; beraz, ez dator bat inbentario ofizialarekin. Asko aldatzen da hiruhileko batetik bestera (berokuntza gehiago neguan): aurreko urteko hiruhileko berarekin alderatzen da.',
    }),
  'dependencia-energetica': f(
    { en: 'Energy import dependency', ca: 'Dependència energètica de l\'exterior', gl: 'Dependencia enerxética do exterior', eu: 'Kanpoko energia-mendekotasuna' },
    {
      en: 'Share of the energy the country consumes that has to be imported.',
      ca: 'Part de l\'energia que consumeix el país que cal importar.',
      gl: 'Parte da enerxía que consume o país que hai que importar.',
      eu: 'Herrialdeak kontsumitzen duen energiatik inportatu behar den zatia.',
    }),
  'consumo-agua-hogares': f(
    { en: 'Household water consumption', ca: 'Consum d\'aigua de les llars', gl: 'Consumo de auga dos fogares', eu: 'Etxeetako ur-kontsumoa' },
    {
      en: 'Litres of public mains water each inhabitant uses per day at home. The INE measures it every two years (even years), with the breakdown by region.',
      ca: 'Litres d\'aigua de la xarxa pública que gasta cada habitant al dia a casa seva. L\'INE ho mesura cada dos anys (anys parells), amb el detall per comunitat autònoma.',
      gl: 'Litros de auga da rede pública que gasta cada habitante ao día na súa casa. O INE mídeo cada dous anos (anos pares), co detalle por comunidade autónoma.',
      eu: 'Biztanle bakoitzak etxean egunean gastatzen dituen sare publikoko ur-litroak. INEk bi urtean behin neurtzen du (urte bikoitiak), erkidegoko xehetasunarekin.',
    }),
  'precio-agua': f(
    { en: 'Water price', ca: 'Preu de l\'aigua', gl: 'Prezo da auga', eu: 'Uraren prezioa' },
    {
      en: 'Unit cost of water: the average charged per cubic metre (1,000 litres), adding supply and sanitation (sewerage and treatment), according to the INE. It is measured every two years (even years), with the breakdown by region.',
      ca: 'Cost unitari de l\'aigua: el que es cobra de mitjana per cada metre cúbic (1.000 litres), sumant l\'abastament i el sanejament (clavegueram i depuració), segons l\'INE. Es mesura cada dos anys (anys parells), amb el detall per comunitat autònoma.',
      gl: 'Custo unitario da auga: o que se cobra de media por cada metro cúbico (1.000 litros), sumando o abastecemento e o saneamento (sumidoiros e depuración), segundo o INE. Mídese cada dous anos (anos pares), co detalle por comunidade autónoma.',
      eu: 'Uraren kostu unitarioa: metro kubiko bakoitzeko (1.000 litro) batez beste kobratzen dena, hornidura eta saneamendua (estolderia eta araztegia) batuta, INEren arabera. Bi urtean behin neurtzen da (urte bikoitiak), erkidegoko xehetasunarekin.',
    }),
  'residuos-municipales-hab': f(
    { en: 'Municipal waste per inhabitant', ca: 'Residus municipals per habitant', gl: 'Residuos municipais por habitante', eu: 'Udal-hondakinak biztanleko' },
    {
      en: 'Kilos of municipal waste (from homes and similar waste from shops and offices) each inhabitant generates in a year, with the common EU definition.',
      ca: 'Quilos de residus municipals (els de les cases i els semblants de comerços i oficines) que genera cada habitant en un any, amb la definició comuna de la UE.',
      gl: 'Quilos de residuos municipais (os das casas e os semellantes de comercios e oficinas) que xera cada habitante nun ano, coa definición común da UE.',
      eu: 'Biztanle bakoitzak urtebetean sortzen dituen udal-hondakinen kiloak (etxeetakoak eta denda eta bulegoetako antzekoak), EBren definizio komunarekin.',
    }),
  'reciclaje-residuos-municipales': f(
    { en: 'Municipal waste recycling', ca: 'Reciclatge de residus municipals', gl: 'Reciclaxe de residuos municipais', eu: 'Udal-hondakinen birziklapena' },
    {
      en: 'Share of municipal waste that is recycled, including composting. The EU has set a target of recycling 55% in 2025 and 60% in 2030.',
      ca: 'Part dels residus municipals que es recicla, inclòs el compostatge. La UE s\'ha fixat reciclar el 55 % el 2025 i el 60 % el 2030.',
      gl: 'Parte dos residuos municipais que se recicla, incluída a compostaxe. A UE fixouse reciclar o 55 % en 2025 e o 60 % en 2030.',
      eu: 'Birziklatzen den udal-hondakinen zatia, konpostatzea barne. EBk % 55 birziklatzea ezarri du 2025erako eta % 60 2030erako.',
    }),
  'residuos-mezclados-hab': f(
    { en: 'Unsorted rubbish per inhabitant', ca: 'Escombraries sense separar per habitant', gl: 'Lixo sen separar por habitante', eu: 'Bereizi gabeko zaborra biztanleko' },
    {
      en: 'Kilos of mixed waste (the general waste bin, unsorted) collected by municipal services per inhabitant per year. What is not here was collected separately: packaging, glass, paper, organic… With the breakdown by region.',
      ca: 'Quilos de residus barrejats (el contenidor de rebuig, sense separar) que recullen els serveis municipals per habitant i any. El que no és aquí s\'ha recollit per separat: envasos, vidre, paper, orgànica… Amb el detall per comunitat autònoma.',
      gl: 'Quilos de residuos mesturados (o colector de resto, sen separar) que recollen os servizos municipais por habitante e ano. O que non está aquí recolleuse por separado: envases, vidro, papel, orgánica… Co detalle por comunidade autónoma.',
      eu: 'Udal-zerbitzuek biztanle eta urte bakoitzeko biltzen dituzten hondakin nahastuen kiloak (errefusaren edukiontzia, bereizi gabe). Hemen ez dagoena bereizita bildu da: ontziak, beira, papera, organikoa… Erkidegoko xehetasunarekin.',
    }),
  'superficie-quemada': f(
    { en: 'Area burned in forest fires', ca: 'Superfície cremada en incendis forestals', gl: 'Superficie queimada en incendios forestais', eu: 'Baso-suteetan erretako azalera' },
    {
      en: 'Hectares burned in the year by forest fires of 30 hectares or more, measured with satellite images by the European Commission\'s EFFIS, by region and province. The current year is a preliminary figure that grows with each fire. Smaller fires do not count, so that years can be compared (EFFIS estimates that those it maps are around 95% of what burns). It is not the official statistic of the Ministry for the Ecological Transition, which adds up the regions\' reports, counts all fires and comes out months later: the figures do not match. Since 2008, when monitoring was already daily.',
      ca: 'Hectàrees que han cremat durant l\'any els incendis forestals de 30 hectàrees o més, mesurades amb imatges de satèl·lit per l\'EFFIS de la Comissió Europea, per comunitat i província. L\'any en curs és un avançament que creix amb cada incendi. Els incendis més petits no compten, perquè els anys es puguin comparar (l\'EFFIS calcula que els que cartografia són al voltant del 95 % del que es crema). No és l\'estadística oficial del Ministeri per a la Transició Ecològica, que suma els parts de les comunitats, compta tots els incendis i surt mesos després: les xifres no coincideixen. Des del 2008, quan el seguiment ja era diari.',
      gl: 'Hectáreas que queimaron no ano os incendios forestais de 30 hectáreas ou máis, medidas con imaxes de satélite polo EFFIS da Comisión Europea, por comunidade e provincia. O ano en curso é un avance que medra con cada incendio. Os incendios máis pequenos non contan, para que os anos se poidan comparar (o EFFIS calcula que os que cartografa son arredor do 95 % do que se queima). Non é a estatística oficial do Ministerio para a Transición Ecolóxica, que suma os partes das comunidades, conta todos os incendios e sae meses despois: as cifras non coinciden. Desde 2008, cando o seguimento xa era diario.',
      eu: 'Urtean 30 hektarea edo gehiagoko baso-suteek erretako hektareak, Europako Batzordearen EFFISek satelite-irudiekin neurtuak, erkidegoka eta probintziaka. Aurtengo urtea aurrerapen bat da, sute bakoitzarekin hazten dena. Sute txikiagoak ez dira kontatzen, urteak alderatu ahal izateko (EFFISen kalkuluz, kartografiatzen dituenak erretzen denaren % 95 inguru dira). Ez da Trantsizio Ekologikorako Ministerioaren estatistika ofiziala; hark erkidegoen txostenak batzen ditu, sute guztiak zenbatzen ditu eta hilabete geroago argitaratzen da: zifrak ez datoz bat. 2008tik, jarraipena egunero egiten zenetik.',
    }),
  'terremotos-magnitud-3': f(
    { en: 'Earthquakes of magnitude 3 or more', ca: 'Terratrèmols de magnitud 3 o més', gl: 'Terremotos de magnitude 3 ou máis', eu: '3ko edo gehiagoko magnitudeko lurrikarak' },
    {
      en: 'Earthquakes of magnitude 3 or more in a year with their epicentre on land in Spain or at sea within 12 miles of its coast, by region and province. More earthquakes does not mean more danger: the count rises when there is a seismic swarm, such as those of El Hierro (2011 to 2013) or the La Palma eruption (2021), and almost none is felt or causes damage. Those below magnitude 3 are not counted, because how many are detected depends on how many stations are nearby. Our own count from the IGN catalogue, which corrects magnitudes afterwards. Since 2003, the first full year with the current scale. The series has complete years; the current year so far is given separately.',
      ca: 'Terratrèmols de magnitud 3 o més en un any amb l\'epicentre en terra d\'Espanya o al mar a menys de 12 milles de la costa, per comunitat i província. Més terratrèmols no vol dir més perill: el recompte puja quan hi ha una sèrie sísmica, com les d\'El Hierro (2011 a 2013) o l\'erupció de La Palma (2021), i gairebé cap no es nota ni fa mal. Els de menys de magnitud 3 no es compten, perquè quants se\'n detecten depèn de les estacions que hi hagi a prop. Recompte propi amb el catàleg de l\'IGN, que corregeix les magnituds després. Des del 2003, el primer any sencer amb l\'escala actual. La sèrie porta anys complets; el que va de l\'any en curs es dona a part.',
      gl: 'Terremotos de magnitude 3 ou máis nun ano co epicentro en terra de España ou no mar a menos de 12 millas da súa costa, por comunidade e provincia. Máis terremotos non quere dicir máis perigo: o reconto sobe cando hai unha serie sísmica, como as do Hierro (2011 a 2013) ou a erupción da Palma (2021), e case ningún se nota nin fai dano. Os de menos de magnitude 3 non se contan, porque cantos se detectan depende das estacións que haxa preto. Conta propia co catálogo do IGN, que corrixe as magnitudes despois. Desde 2003, o primeiro ano enteiro coa escala actual. A serie trae anos completos; o que vai do ano en curso dáse á parte.',
      eu: 'Urtean 3ko edo gehiagoko magnitudea duten lurrikarak, epizentroa Espainiako lurrean edo kostaldetik 12 miliara baino gutxiagora itsasoan dutenak, erkidegoka eta probintziaka. Lurrikara gehiago izateak ez du esan nahi arrisku handiagoa dagoenik: kopurua igo egiten da serie sismiko bat dagoenean, hala nola El Hierrokoa (2011tik 2013ra) edo La Palmako erupzioa (2021), eta ia bat ere ez da nabaritzen, ezta kalterik egiten ere. 3tik beherakoak ez dira zenbatzen, zenbat detektatzen diren inguruko estazio kopuruaren araberakoa delako. Gure zenbaketa da, IGNren katalogoarekin; IGNk geroago zuzentzen ditu magnitudeak. 2003tik, egungo eskalarekin osorik dagoen lehen urtea. Serieak urte osoak ditu; aurtengoa bereiz ematen da.',
    }),
  'particulas-pm25': f(
    { en: 'Fine particles in the air (PM2.5)', ca: 'Partícules fines a l\'aire (PM2,5)', gl: 'Partículas finas no aire (PM2,5)', eu: 'Partikula finak airean (PM2,5)' },
    {
      en: 'Annual average concentration of PM2.5 (particles under 2.5 microns, those that reach deepest into the lungs), in micrograms per cubic metre. ' + PM('', '5', '10').en,
      ca: 'Concentració mitjana a l\'any de PM2,5 (partícules de menys de 2,5 micres, les que arriben més endins dels pulmons), en micrograms per metre cúbic. ' + PM('', '5', '10').ca,
      gl: 'Concentración media no ano de PM2,5 (partículas de menos de 2,5 micras, as que chegan máis dentro dos pulmóns), en microgramos por metro cúbico. ' + PM('', '5', '10').gl,
      eu: 'PM2,5aren urteko batez besteko kontzentrazioa (2,5 mikra baino gutxiagoko partikulak, biriketan sakonen sartzen direnak), mikrogramo metro kubikoko. ' + PM('', '5', '10').eu,
    }),
  'particulas-pm10': f(
    { en: 'Particles in the air (PM10)', ca: 'Partícules a l\'aire (PM10)', gl: 'Partículas no aire (PM10)', eu: 'Partikulak airean (PM10)' },
    {
      en: 'Annual average concentration of PM10 (particles under 10 microns), in micrograms per cubic metre. ' + PM('', '15', '20').en,
      ca: 'Concentració mitjana a l\'any de PM10 (partícules de menys de 10 micres), en micrograms per metre cúbic. ' + PM('', '15', '20').ca,
      gl: 'Concentración media no ano de PM10 (partículas de menos de 10 micras), en microgramos por metro cúbico. ' + PM('', '15', '20').gl,
      eu: 'PM10aren urteko batez besteko kontzentrazioa (10 mikra baino gutxiagoko partikulak), mikrogramo metro kubikoko. ' + PM('', '15', '20').eu,
    }),
  'consumo-gasolina': f(
    { en: 'Petrol consumption', ca: 'Consum de gasolina', gl: 'Consumo de gasolina', eu: 'Gasolina-kontsumoa' },
    {
      en: `Tonnes of petrol (95, 98 and the old 97) sold in the month in each province, ${CORES.en}. A tonne of petrol is about 1,340 litres. It counts where it is sold, not where the user lives.`,
      ca: `Tones de gasolina (95, 98 i l'antiga 97) que es venen al mes a cada província, ${CORES.ca}. Una tona de gasolina són uns 1.340 litres. Compta on es ven, no on viu qui la gasta.`,
      gl: `Toneladas de gasolina (95, 98 e a antiga 97) que se venden no mes en cada provincia, ${CORES.gl}. Unha tonelada de gasolina son uns 1.340 litros. Conta onde se vende, non onde vive quen a gasta.`,
      eu: `Probintzia bakoitzean hilean saltzen diren gasolina-tonak (95, 98 eta 97 zaharra), ${CORES.eu}. Gasolina-tona bat 1.340 litro inguru da. Non saltzen den kontatzen du, ez erabiltzailea non bizi den.`,
    }),
  'consumo-gasoleo-a': f(
    { en: 'Road diesel consumption', ca: 'Consum de gasoil d\'automoció', gl: 'Consumo de gasóleo de automoción', eu: 'Automobilgintzako gasolio-kontsumoa' },
    {
      en: `Tonnes of diesel A (the diesel for cars, vans and lorries) sold in the month in each province, ${CORES.en}. It does not include agricultural diesel (B) or heating oil (C). A tonne of diesel is about 1,190 litres. It counts where it is sold: provinces crossed by lorry routes come out high.`,
      ca: `Tones de gasoil A (el dièsel de cotxes, furgonetes i camions) que es venen al mes a cada província, ${CORES.ca}. No inclou el gasoil agrícola (B) ni el de calefacció (C). Una tona de gasoil són uns 1.190 litres. Compta on es ven: les províncies de pas de camions surten altes.`,
      gl: `Toneladas de gasóleo A (o diésel de coches, furgonetas e camións) que se venden no mes en cada provincia, ${CORES.gl}. Non inclúe o gasóleo agrícola (B) nin o de calefacción (C). Unha tonelada de gasóleo son uns 1.190 litros. Conta onde se vende: as provincias de paso de camións saen altas.`,
      eu: `Probintzia bakoitzean hilean saltzen diren A gasolio-tonak (autoen, furgoneten eta kamioien diesela), ${CORES.eu}. Ez ditu barne hartzen nekazaritzako gasolioa (B) ezta berokuntzakoa (C). Gasolio-tona bat 1.190 litro inguru da. Non saltzen den kontatzen du: kamioi-pasabide diren probintziek zifra altua dute.`,
    }),
  'puntos-recarga': f(
    { en: 'Electric car charging points', ca: 'Punts de recàrrega de cotxes elèctrics', gl: 'Puntos de recarga de coches eléctricos', eu: 'Auto elektrikoak kargatzeko puntuak' },
    {
      en: 'Publicly accessible charging points for electric cars (each point can charge one car at a time) in each province. ' + RECARGA.en,
      ca: 'Punts de recàrrega d\'accés públic per a cotxes elèctrics (cada punt pot carregar un cotxe alhora) a cada província. ' + RECARGA.ca,
      gl: 'Puntos de recarga de acceso público para coches eléctricos (cada punto pode cargar un coche á vez) en cada provincia. ' + RECARGA.gl,
      eu: 'Auto elektrikoentzako sarbide publikoko karga-puntuak (puntu bakoitzak auto bat karga dezake aldi berean) probintzia bakoitzean. ' + RECARGA.eu,
    }),
  'puntos-recarga-rapida': f(
    { en: 'Fast charging points', ca: 'Punts de recàrrega ràpida', gl: 'Puntos de recarga rápida', eu: 'Karga azkarreko puntuak' },
    {
      en: 'Publicly accessible charging points delivering 50 kW or more (fast and ultra-fast charging, the kind on main roads), in each province. ' + RECARGA.en,
      ca: 'Punts de recàrrega d\'accés públic que donen 50 kW o més (càrrega ràpida i ultraràpida, la de les carreteres), a cada província. ' + RECARGA.ca,
      gl: 'Puntos de recarga de acceso público que dan 50 kW ou máis (carga rápida e ultrarrápida, a das estradas), en cada provincia. ' + RECARGA.gl,
      eu: '50 kW edo gehiago ematen dituzten sarbide publikoko karga-puntuak (karga azkarra eta ultra-azkarra, errepideetakoa), probintzia bakoitzean. ' + RECARGA.eu,
    }),
  'puntos-recarga-100mil': f(
    { en: 'Charging points per 100,000 inhabitants', ca: 'Punts de recàrrega per 100.000 habitants', gl: 'Puntos de recarga por 100.000 habitantes', eu: 'Karga-puntuak 100.000 biztanleko' },
    {
      en: 'Publicly accessible charging points for electric cars per 100,000 inhabitants, with the latest INE population. ' + RECARGA.en,
      ca: 'Punts de recàrrega d\'accés públic per a cotxes elèctrics per cada 100.000 habitants, amb l\'última població de l\'INE. ' + RECARGA.ca,
      gl: 'Puntos de recarga de acceso público para coches eléctricos por cada 100.000 habitantes, coa última poboación do INE. ' + RECARGA.gl,
      eu: 'Auto elektrikoentzako sarbide publikoko karga-puntuak 100.000 biztanleko, INEren azken biztanleriarekin. ' + RECARGA.eu,
    }),
  'autoconsumo-fotovoltaico': f(
    { en: 'Rooftop solar self-consumption', ca: 'Autoconsum amb plaques solars', gl: 'Autoconsumo con placas solares', eu: 'Autokontsumoa eguzki-plakekin' },
    {
      en: 'Capacity of self-consumption solar panels (on homes, businesses and warehouses that produce electricity for themselves) installed at year end, in megawatts. ' + AUTOC.en,
      ca: 'Potència de les plaques solars d\'autoconsum (a cases, empreses i naus que produeixen electricitat per a si mateixes) instal·lada a final d\'any, en megawatts. ' + AUTOC.ca,
      gl: 'Potencia das placas solares de autoconsumo (en casas, empresas e naves que producen electricidade para si mesmas) instalada a final de ano, en megavatios. ' + AUTOC.gl,
      eu: 'Autokontsumoko eguzki-plaken potentzia (beretzat elektrizitatea ekoizten duten etxe, enpresa eta pabiloietan) urte amaieran instalatua, megawatt-etan. ' + AUTOC.eu,
    }),
  'autoconsumo-fotovoltaico-hab': f(
    { en: 'Solar self-consumption per inhabitant', ca: 'Autoconsum solar per habitant', gl: 'Autoconsumo solar por habitante', eu: 'Eguzki-autokontsumoa biztanleko' },
    {
      en: 'Watts of self-consumption solar panels per inhabitant, with the INE population at 1 July. An ordinary domestic panel gives about 400 watts. ' + AUTOC.en,
      ca: 'Watts de plaques solars d\'autoconsum per habitant, amb la població de l\'INE a 1 de juliol. Un panell domèstic corrent dona uns 400 watts. ' + AUTOC.ca,
      gl: 'Vatios de placas solares de autoconsumo por habitante, coa poboación do INE a 1 de xullo. Un panel doméstico corrente dá uns 400 vatios. ' + AUTOC.gl,
      eu: 'Autokontsumoko eguzki-plaken watt-ak biztanleko, INEren uztailaren 1eko biztanleriarekin. Etxeko panel arrunt batek 400 watt inguru ematen ditu. ' + AUTOC.eu,
    }),
  'autoconsumo-fotovoltaico-energia': f(
    { en: 'Electricity from solar self-consumption', ca: 'Electricitat de l\'autoconsum solar', gl: 'Electricidade do autoconsumo solar', eu: 'Eguzki-autokontsumoaren elektrizitatea' },
    {
      en: 'Net electricity produced in the year by self-consumption solar panels, in gigawatt hours. There is only data for Spain.',
      ca: 'Electricitat neta que produeixen durant l\'any les plaques solars d\'autoconsum, en gigawatts hora. Només hi ha dada d\'Espanya.',
      gl: 'Electricidade neta que producen no ano as placas solares de autoconsumo, en gigavatios hora. Só hai dato de España.',
      eu: 'Autokontsumoko eguzki-plakek urtean ekoizten duten elektrizitate garbia, gigawatt-orduetan. Espainiako datua bakarrik dago.',
    }),
  'consumo-gas-natural': f(
    { en: 'Natural gas consumption', ca: 'Consum de gas natural', gl: 'Consumo de gas natural', eu: 'Gas naturalaren kontsumoa' },
    {
      en: 'Natural gas consumed in the month in Spain, in gigawatt hours: by households, shops and industry and that burned to generate electricity, according to CORES.',
      ca: 'Gas natural que es consumeix al mes a Espanya, en gigawatts hora: el de llars, comerços i indústria i el que es crema per generar electricitat, segons CORES.',
      gl: 'Gas natural que se consume no mes en España, en gigavatios hora: o de fogares, comercios e industria e o que se queima para xerar electricidade, segundo CORES.',
      eu: 'Espainian hilean kontsumitzen den gas naturala, gigawatt-orduetan: etxeena, dendena eta industriarena eta elektrizitatea sortzeko erretzen dena, CORESen arabera.',
    }),
  'consumo-gas-generacion': f(
    { en: 'Natural gas for electricity generation', ca: 'Gas natural per generar electricitat', gl: 'Gas natural para xerar electricidade', eu: 'Elektrizitatea sortzeko gas naturala' },
    {
      en: 'Natural gas burned in the month in combined-cycle and cogeneration plants to produce electricity, in gigawatt hours. It rises when there is little water, wind or sun.',
      ca: 'Gas natural que es crema al mes a les centrals de cicle combinat i de cogeneració per produir electricitat, en gigawatts hora. Puja quan hi ha poca aigua, poc vent o poc sol.',
      gl: 'Gas natural que se queima no mes nas centrais de ciclo combinado e de coxeración para producir electricidade, en gigavatios hora. Sobe cando hai pouca auga, pouco vento ou pouco sol.',
      eu: 'Ziklo konbinatuko eta kogenerazioko zentraletan hilean elektrizitatea ekoizteko erretzen den gas naturala, gigawatt-orduetan. Ur, haize edo eguzki gutxi dagoenean igotzen da.',
    }),
  'importaciones-gas': f(
    { en: 'Natural gas imports', ca: 'Importacions de gas natural', gl: 'Importacións de gas natural', eu: 'Gas naturalaren inportazioak' },
    {
      en: 'Natural gas entering Spain in the month, in gigawatt hours, by ship (liquefied natural gas) or by pipeline. The page says which countries it comes from.',
      ca: 'Gas natural que entra a Espanya al mes, en gigawatts hora, en vaixell (gas natural liquat) o per gasoducte. La fitxa diu de quins països ve.',
      gl: 'Gas natural que entra en España no mes, en gigavatios hora, en barco (gas natural licuado) ou por gasoduto. A ficha di de que países vén.',
      eu: 'Hilean Espainiara sartzen den gas naturala, gigawatt-orduetan, itsasontziz (gas natural likidotua) edo gasbidez. Fitxak esaten du zein herrialdetatik datorren.',
    }),
  'importaciones-crudo': f(
    { en: 'Crude oil imports', ca: 'Importacions de petroli cru', gl: 'Importacións de petróleo cru', eu: 'Petrolio gordinaren inportazioak' },
    {
      en: 'Crude oil Spain buys in the month for its refineries, in thousand tonnes. The page says which countries it comes from.',
      ca: 'Petroli cru que compra Espanya al mes per a les seves refineries, en milers de tones. La fitxa diu de quins països ve.',
      gl: 'Petróleo cru que compra España no mes para as súas refinarías, en miles de toneladas. A ficha di de que países vén.',
      eu: 'Espainiak hilean bere findegietarako erosten duen petrolio gordina, milaka tonatan. Fitxak esaten du zein herrialdetatik datorren.',
    }),
  'agua-embalsada': f(
    { en: 'Water in reservoirs', ca: 'Aigua embassada', gl: 'Auga embalsada', eu: 'Urtegietako ura' },
    {
      en: 'How much water Spain\'s reservoirs hold relative to their total capacity, every week. With the breakdown by river basin, by region, by province and reservoir by reservoir.',
      ca: 'Quanta aigua guarden els embassaments d\'Espanya respecte a la seva capacitat total, cada setmana. Amb el detall per conca hidrogràfica, per comunitat, per província i embassament per embassament.',
      gl: 'Canta auga gardan os encoros de España respecto á súa capacidade total, cada semana. Co detalle por cunca hidrográfica, por comunidade, por provincia e encoro por encoro.',
      eu: 'Espainiako urtegiek beren edukiera osoaren aldean zenbat ur gordetzen duten, astero. Arro hidrografikoko, erkidegoko, probintziako eta urtegiz urtegiko xehetasunarekin.',
    }),
  'agua-embalsada-consumo': f(
    { en: 'Reservoir water for supply and irrigation', ca: 'Aigua embassada per a consum i reg', gl: 'Auga embalsada para consumo e rega', eu: 'Kontsumorako eta ureztatzeko urtegietako ura' },
    {
      en: 'Fill level of consumptive-use reservoirs, those that supply towns, irrigation and industry.',
      ca: 'Ompliment dels embassaments d\'ús consumptiu, els que abasteixen poblacions, regadius i indústria.',
      gl: 'Enchemento dos encoros de uso consuntivo, os que abastecen poboacións, regadíos e industria.',
      eu: 'Kontsumo-erabilerako urtegien betetze-maila: herriak, ureztatzeak eta industria hornitzen dituztenak.',
    }),
  'agua-embalsada-hidroelectrica': f(
    { en: 'Reservoir water for electricity generation', ca: 'Aigua embassada per produir electricitat', gl: 'Auga embalsada para producir electricidade', eu: 'Elektrizitatea ekoizteko urtegietako ura' },
    {
      en: 'Fill level of hydroelectric reservoirs, those used mainly to generate electricity.',
      ca: 'Ompliment dels embassaments hidroelèctrics, els que es fan servir sobretot per generar electricitat.',
      gl: 'Enchemento dos encoros hidroeléctricos, os que se usan sobre todo para xerar electricidade.',
      eu: 'Urtegi hidroelektrikoen betetze-maila: batez ere elektrizitatea sortzeko erabiltzen direnak.',
    }),
  'electricidad-renovables': ELEC(
    { en: 'Renewable electricity', ca: 'Electricitat renovable', gl: 'Electricidade renovable', eu: 'Elektrizitate berriztagarria' },
    { en: 'renewable sources (water, wind, sun, biomass and others)', ca: 'de fonts renovables (aigua, vent, sol, biomassa i altres)', gl: 'de fontes renovables (auga, vento, sol, biomasa e outras)', eu: 'iturri berriztagarrietatik (ura, haizea, eguzkia, biomasa eta beste batzuk)' }),
  'electricidad-eolica': ELEC(
    { en: 'Wind electricity', ca: 'Electricitat eòlica', gl: 'Electricidade eólica', eu: 'Elektrizitate eolikoa' },
    { en: 'the wind', ca: 'del vent', gl: 'do vento', eu: 'haizetik' }),
  'electricidad-solar': ELEC(
    { en: 'Solar electricity', ca: 'Electricitat solar', gl: 'Electricidade solar', eu: 'Eguzki-elektrizitatea' },
    { en: 'the sun (photovoltaic and solar thermal)', ca: 'del sol (fotovoltaica i termosolar)', gl: 'do sol (fotovoltaica e termosolar)', eu: 'eguzkitik (fotovoltaikoa eta termosolarra)' }),
  'electricidad-hidraulica': ELEC(
    { en: 'Hydroelectric power', ca: 'Electricitat hidràulica', gl: 'Electricidade hidráulica', eu: 'Elektrizitate hidraulikoa' },
    { en: 'hydroelectric plants', ca: 'de centrals hidràuliques', gl: 'de centrais hidráulicas', eu: 'zentral hidraulikoetatik' }),
  'electricidad-nuclear': ELEC(
    { en: 'Nuclear electricity', ca: 'Electricitat nuclear', gl: 'Electricidade nuclear', eu: 'Elektrizitate nuklearra' },
    { en: 'nuclear power plants', ca: 'de centrals nuclears', gl: 'de centrais nucleares', eu: 'zentral nuklearretatik' }),
  'electricidad-gas': ELEC(
    { en: 'Electricity from natural gas', ca: 'Electricitat amb gas natural', gl: 'Electricidade con gas natural', eu: 'Gas naturalarekin sortutako elektrizitatea' },
    { en: 'plants that burn natural gas', ca: 'de centrals que cremen gas natural', gl: 'de centrais que queiman gas natural', eu: 'gas naturala erretzen duten zentraletatik' }),
  'electricidad-carbon': ELEC(
    { en: 'Electricity from coal', ca: 'Electricitat amb carbó', gl: 'Electricidade con carbón', eu: 'Ikatzarekin sortutako elektrizitatea' },
    { en: 'coal-fired plants', ca: 'de centrals de carbó', gl: 'de centrais de carbón', eu: 'ikatz-zentraletatik' }),
  'electricidad-fosiles': ELEC(
    { en: 'Electricity from fossil fuels', ca: 'Electricitat amb combustibles fòssils', gl: 'Electricidade con combustibles fósiles', eu: 'Erregai fosilekin sortutako elektrizitatea' },
    { en: 'fossil fuels (gas, coal and oil products)', ca: 'de combustibles fòssils (gas, carbó i derivats del petroli)', gl: 'de combustibles fósiles (gas, carbón e derivados do petróleo)', eu: 'erregai fosiletatik (gasa, ikatza eta petrolio-eratorriak)' }),
  'electricidad-generada': f(
    { en: 'Electricity generated', ca: 'Electricitat generada', gl: 'Electricidade xerada', eu: 'Sortutako elektrizitatea' },
    {
      en: 'Net electricity produced in Spain each month, adding all technologies.',
      ca: 'Electricitat neta produïda a Espanya cada mes, sumant totes les tecnologies.',
      gl: 'Electricidade neta producida en España cada mes, sumando todas as tecnoloxías.',
      eu: 'Espainian hilero ekoitzitako elektrizitate garbia, teknologia guztiak batuta.',
    }),
  'generacion-electrica-ree': f(
    { en: 'Electricity produced, according to Red Eléctrica', ca: 'Electricitat produïda, segons Red Eléctrica', gl: 'Electricidade producida, segundo Red Eléctrica', eu: 'Ekoitzitako elektrizitatea, Red Eléctricaren arabera' },
    {
      en: 'Electricity produced each month in Spain, adding all technologies, according to Red Eléctrica, the system operator. With the figure for each region: where electricity is produced, which is not where it is consumed. Only complete months; the most recent are provisional and Red Eléctrica revises them. The Eurostat figure («Electricity generated») is the one comparable with other countries and may differ somewhat.',
      ca: 'Electricitat produïda cada mes a Espanya, sumant totes les tecnologies, segons Red Eléctrica, l\'operador del sistema. Amb la dada de cada comunitat autònoma: on es produeix l\'electricitat, que no és on es consumeix. Només mesos complets; els més recents són provisionals i Red Eléctrica els revisa. La xifra d\'Eurostat («Electricitat generada») és la comparable amb altres països i pot diferir una mica.',
      gl: 'Electricidade producida cada mes en España, sumando todas as tecnoloxías, segundo Red Eléctrica, o operador do sistema. Co dato de cada comunidade autónoma: onde se produce a electricidade, que non é onde se consume. Só meses completos; os máis recentes son provisionais e Red Eléctrica revísaos. A cifra de Eurostat («Electricidade xerada») é a comparable con outros países e pode diferir algo.',
      eu: 'Espainian hilero ekoitzitako elektrizitatea, teknologia guztiak batuta, Red Eléctricaren arabera, sistemaren operadorea. Erkidego bakoitzaren datuarekin: elektrizitatea non ekoizten den, ez non kontsumitzen den. Hilabete osoak bakarrik; berrienak behin-behinekoak dira eta Red Eléctricak berrikusten ditu. Eurostaten zifra («Sortutako elektrizitatea») da beste herrialde batzuekin alderagarria, eta zertxobait desberdina izan daiteke.',
    }),
  'generacion-renovable-ree': f(
    { en: 'Renewable electricity, according to Red Eléctrica', ca: 'Electricitat renovable, segons Red Eléctrica', gl: 'Electricidade renovable, segundo Red Eléctrica', eu: 'Elektrizitate berriztagarria, Red Eléctricaren arabera' },
    {
      en: 'Share of the electricity produced each month that comes from renewable sources, according to Red Eléctrica, the system operator: hydro, wind, solar, biofuels, other renewables and half of urban waste. With the figure for each region. It is a percentage of what is produced in each area, not of what it consumes. Only complete months; the most recent are provisional. The Eurostat figure («Renewable electricity») is the one comparable with the EU and may differ somewhat.',
      ca: 'Part de l\'electricitat produïda cada mes que surt de fonts renovables, segons Red Eléctrica, l\'operador del sistema: hidràulica, eòlica, solar, biocombustibles, altres renovables i la meitat dels residus urbans. Amb la dada de cada comunitat autònoma. És un percentatge del que es produeix a cada territori, no del que consumeix. Només mesos complets; els més recents són provisionals. La xifra d\'Eurostat («Electricitat renovable») és la comparable amb la UE i pot diferir una mica.',
      gl: 'Parte da electricidade producida cada mes que sae de fontes renovables, segundo Red Eléctrica, o operador do sistema: hidráulica, eólica, solar, biocombustibles, outras renovables e a metade dos residuos urbanos. Co dato de cada comunidade autónoma. É unha porcentaxe do que se produce en cada territorio, non do que consome. Só meses completos; os máis recentes son provisionais. A cifra de Eurostat («Electricidade renovable») é a comparable coa UE e pode diferir algo.',
      eu: 'Hilero ekoitzitako elektrizitatetik iturri berriztagarrietatik datorren zatia, Red Eléctricaren arabera, sistemaren operadorea: hidraulikoa, eolikoa, eguzkikoa, bioerregaiak, beste berriztagarri batzuk eta hiri-hondakinen erdia. Erkidego bakoitzaren datuarekin. Lurralde bakoitzean ekoizten denaren ehunekoa da, ez kontsumitzen duenarena. Hilabete osoak bakarrik; berrienak behin-behinekoak dira. Eurostaten zifra («Elektrizitate berriztagarria») da EBrekin alderagarria, eta zertxobait desberdina izan daiteke.',
    }),
  'emisiones-co2-electricidad': f(
    { en: 'CO2 emitted producing electricity', ca: 'CO2 emès en produir electricitat', gl: 'CO2 emitido ao producir electricidade', eu: 'Elektrizitatea ekoiztean isuritako CO2a' },
    {
      en: 'Tonnes of CO2 equivalent emitted each month by plants that burn fuel to produce electricity in Spain (combined cycles, cogeneration, coal, engines and turbines on the islands, non-renewable waste), according to Red Eléctrica, the system operator. ' + PROVIS.en,
      ca: 'Tones de CO2 equivalent que emeten cada mes les centrals que cremen combustible per produir electricitat a Espanya (cicles combinats, cogeneració, carbó, motors i turbines de les illes, residus no renovables), segons Red Eléctrica, l\'operador del sistema. ' + PROVIS.ca,
      gl: 'Toneladas de CO2 equivalente que emiten cada mes as centrais que queiman combustible para producir electricidade en España (ciclos combinados, coxeración, carbón, motores e turbinas das illas, residuos non renovables), segundo Red Eléctrica, o operador do sistema. ' + PROVIS.gl,
      eu: 'Espainian elektrizitatea ekoizteko erregaia erretzen duten zentralek hilero isurtzen dituzten CO2 baliokideko tonak (ziklo konbinatuak, kogenerazioa, ikatza, uharteetako motorrak eta turbinak, hondakin ez-berriztagarriak), Red Eléctricaren arabera, sistemaren operadorea. ' + PROVIS.eu,
    }),
  'factor-emision-electricidad': f(
    { en: 'CO2 per kWh of electricity produced', ca: 'CO2 per kWh d\'electricitat produïda', gl: 'CO2 por kWh de electricidade producida', eu: 'CO2a ekoitzitako elektrizitatearen kWh bakoitzeko' },
    {
      en: 'Grams of CO2 equivalent emitted per kilowatt hour produced in Spain in the month, counting all generation (including renewables and nuclear, which do not emit). It is the emission factor published by Red Eléctrica; it falls when there is more sun, wind and water. Only complete months.',
      ca: 'Grams de CO2 equivalent emesos per cada quilowatt hora produït a Espanya al mes, comptant tota la generació (també la renovable i la nuclear, que no emeten). És el factor d\'emissió que publica Red Eléctrica; baixa quan hi ha més sol, vent i aigua. Només mesos complets.',
      gl: 'Gramos de CO2 equivalente emitidos por cada quilovatio hora producido en España no mes, contando toda a xeración (tamén a renovable e a nuclear, que non emiten). É o factor de emisión que publica Red Eléctrica; baixa cando hai máis sol, vento e auga. Só meses completos.',
      eu: 'Espainian hilean ekoitzitako kilowatt-ordu bakoitzeko isuritako CO2 baliokideko gramoak, sorkuntza guztia kontuan hartuta (baita berriztagarria eta nuklearra ere, ez baitute isurtzen). Red Eléctricak argitaratzen duen isuri-faktorea da; eguzki, haize eta ur gehiago dagoenean jaisten da. Hilabete osoak bakarrik.',
    }),
  'demanda-electrica': f(
    { en: 'Electricity consumption', ca: 'Consum d\'electricitat', gl: 'Consumo de electricidade', eu: 'Elektrizitate-kontsumoa' },
    {
      en: 'Electricity consumed each month, according to Red Eléctrica, the system operator: the demand reaching the grids, with transmission losses. With the figure for each region since 2013. ' + PROVIS.en,
      ca: 'Electricitat que es consumeix cada mes, segons Red Eléctrica, l\'operador del sistema: la demanda que arriba a les xarxes, amb les pèrdues del transport. Amb la dada de cada comunitat autònoma des del 2013. ' + PROVIS.ca,
      gl: 'Electricidade que se consume cada mes, segundo Red Eléctrica, o operador do sistema: a demanda que chega ás redes, coas perdas do transporte. Co dato de cada comunidade autónoma desde 2013. ' + PROVIS.gl,
      eu: 'Hilero kontsumitzen den elektrizitatea, Red Eléctricaren arabera, sistemaren operadorea: sareetara iristen den eskaria, garraioko galerekin. Erkidego bakoitzaren datuarekin 2013tik. ' + PROVIS.eu,
    }),
  'demanda-electrica-hab': f(
    { en: 'Electricity consumption per inhabitant', ca: 'Consum d\'electricitat per habitant', gl: 'Consumo de electricidade por habitante', eu: 'Elektrizitate-kontsumoa biztanleko' },
    {
      en: 'Electricity consumed in a year, by households, businesses and industry, divided by the INE population at 1 July. One megawatt hour is 1,000 kilowatt hours. Complete years since 2013, with Red Eléctrica demand.',
      ca: 'Electricitat consumida en un any, la de llars, empreses i indústria, entre la població de l\'INE a 1 de juliol. Un megawatt hora són 1.000 quilowatts hora. Anys complets des del 2013, amb la demanda de Red Eléctrica.',
      gl: 'Electricidade consumida nun ano, a de fogares, empresas e industria, entre a poboación do INE a 1 de xullo. Un megavatio hora son 1.000 quilovatios hora. Anos completos desde 2013, coa demanda de Red Eléctrica.',
      eu: 'Urtebetean kontsumitutako elektrizitatea (etxeena, enpresena eta industriarena), INEren uztailaren 1eko biztanleriarekin zatituta. Megawatt-ordu bat 1.000 kilowatt-ordu dira. Urte osoak 2013tik, Red Eléctricaren eskariarekin.',
    }),
  'superficie-ecologica-pct': f(
    { en: 'Organic farmland', ca: 'Terres de conreu ecològic', gl: 'Terras de cultivo ecolóxico', eu: 'Laborantza ekologikoko lurrak' },
    {
      en: `Share of the utilised agricultural area farmed with certified organic production methods (or in conversion to them). It is compiled by ${MAPA.en}, which gives year N in November of N + 1; Eurostat takes it up a year later. The ministry\'s latest year is provisional: it is calculated with the agricultural area of an earlier year and corrected when closed (2024: 12.3% provisional, 11.9% final).`,
      ca: `Part de la superfície agrària utilitzada que es conrea amb mètodes de producció ecològica certificats (o en conversió). L'elabora ${MAPA.ca}, que dona l'any N al novembre de N + 1; Eurostat la recull un any després. L'últim any del ministeri és provisional: el calcula amb la superfície agrària d'un any anterior i es corregeix en tancar-lo (2024: 12,3 % provisional, 11,9 % definitiu).`,
      gl: `Parte da superficie agraria utilizada que se cultiva con métodos de produción ecolóxica certificados (ou en conversión a eles). Elabóraa ${MAPA.gl}, que dá o ano N en novembro do N + 1; Eurostat recóllea un ano despois. O último ano do ministerio é provisional: calcúlao coa superficie agraria dun ano anterior e corríxese ao pechalo (2024: 12,3 % provisional, 11,9 % definitivo).`,
      eu: `Erabilitako nekazaritza-azaleratik ekoizpen ekologikoko metodo ziurtatuekin (edo horietara bihurtzen ari dena) lantzen den zatia. ${MAPA.eu} egiten du, N urtea N + 1eko azaroan emanez; Eurostatek urtebete geroago jasotzen du. Ministerioaren azken urtea behin-behinekoa da: aurreko urte bateko nekazaritza-azalerarekin kalkulatzen du eta ixtean zuzentzen da (2024: % 12,3 behin-behinekoa, % 11,9 behin betikoa).`,
    }),
  'espacios-protegidos-pct': f(
    { en: 'Protected land', ca: 'Territori protegit', gl: 'Territorio protexido', eu: 'Lurralde babestua' },
    {
      en: 'Share of the country\'s land area within protected areas of the Natura 2000 network and other national protection designations, without counting overlaps twice. Eurostat calculates it with data sent by the Ministry for the Ecological Transition.',
      ca: 'Part de la superfície terrestre del país dins d\'espais protegits de la Xarxa Natura 2000 i d\'altres figures de protecció nacionals, sense comptar dues vegades el que se solapa. Eurostat la calcula amb les dades que li envia el Ministeri per a la Transició Ecològica.',
      gl: 'Parte da superficie terrestre do país dentro de espazos protexidos da Rede Natura 2000 e doutras figuras de protección nacionais, sen contar dúas veces o que se solapa. Eurostat calcúlaa cos datos que lle envía o Ministerio para a Transición Ecolóxica.',
      eu: 'Herrialdeko lur-azaleratik Natura 2000 Sareko eta beste babes-figura nazional batzuetako eremu babestuen barruan dagoen zatia, gainjartzen dena bi aldiz kontatu gabe. Eurostatek Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin kalkulatzen du.',
    }),
  'consumo-energia-final-hab': f(
    { en: 'Energy consumed per inhabitant', ca: 'Energia consumida per habitant', gl: 'Enerxía consumida por habitante', eu: 'Kontsumitutako energia biztanleko' },
    {
      en: `Energy consumed in a year by households, businesses, transport and services (${BALANCE.en}), per inhabitant and in tonnes of oil equivalent. ${BAL_EUROSTAT.en}`,
      ca: `Energia que consumeixen en un any les llars, les empreses, el transport i els serveis (${BALANCE.ca}), per habitant i en tones equivalents de petroli. ${BAL_EUROSTAT.ca}`,
      gl: `Enerxía que consomen nun ano os fogares, as empresas, o transporte e os servizos (${BALANCE.gl}), por habitante e en toneladas equivalentes de petróleo. ${BAL_EUROSTAT.gl}`,
      eu: `Etxeek, enpresek, garraioak eta zerbitzuek urtebetean kontsumitzen duten energia (${BALANCE.eu}), biztanleko eta petrolio baliokideko tonatan. ${BAL_EUROSTAT.eu}`,
    }),
  'consumo-energia-final': f(
    { en: 'Total energy consumed (final consumption)', ca: 'Energia consumida en total (consum final)', gl: 'Enerxía consumida en total (consumo final)', eu: 'Kontsumitutako energia guztira (azken kontsumoa)' },
    {
      en: `All the energy consumed in a year by households, businesses, transport and services in Spain (${BALANCE.en}), in million tonnes of oil equivalent. ${BAL_EUROSTAT.en} The per-inhabitant figure is «Energy consumed per inhabitant».`,
      ca: `Tota l'energia que consumeixen en un any les llars, les empreses, el transport i els serveis a Espanya (${BALANCE.ca}), en milions de tones equivalents de petroli. ${BAL_EUROSTAT.ca} La xifra per habitant és «Energia consumida per habitant».`,
      gl: `Toda a enerxía que consomen nun ano os fogares, as empresas, o transporte e os servizos en España (${BALANCE.gl}), en millóns de toneladas equivalentes de petróleo. ${BAL_EUROSTAT.gl} A cifra por habitante é «Enerxía consumida por habitante».`,
      eu: `Espainian etxeek, enpresek, garraioak eta zerbitzuek urtebetean kontsumitzen duten energia guztia (${BALANCE.eu}), petrolio baliokideko milioika tonatan. ${BAL_EUROSTAT.eu} Biztanleko zifra «Kontsumitutako energia biztanleko» da.`,
    }),
  'capturas-pesca': f(
    { en: 'Catch by the Spanish fishing fleet', ca: 'Pesca capturada per la flota espanyola', gl: 'Pesca capturada pola frota española', eu: 'Espainiako arrantza-flotak harrapatutako arraina' },
    {
      en: `Fish and shellfish caught in a year by the Spanish fishing fleet in all the world's seas, in tonnes live weight (excluding aquaculture). Eurostat publishes it with the catch statistics sent by ${MAPA.en}.`,
      ca: `Peix i marisc que captura en un any la flota pesquera espanyola a tots els mars del món, en tones de pes viu (sense l'aqüicultura). Eurostat ho publica amb l'estadística de captures que li envia ${MAPA.ca}.`,
      gl: `Peixe e marisco que captura nun ano a frota pesqueira española en todos os mares do mundo, en toneladas de peso vivo (sen a acuicultura). Eurostat publícao coa estatística de capturas que lle envía ${MAPA.gl}.`,
      eu: `Espainiako arrantza-flotak munduko itsaso guztietan urtebetean harrapatzen dituen arraina eta itsaskiak, pisu biziko tonatan (akuikultura gabe). Eurostatek ${MAPA.eu} bidaltzen dion harrapaketa-estatistikarekin argitaratzen du.`,
    }),
  'cosecha-cereales': f(
    { en: 'Cereal harvest', ca: 'Collita de cereals', gl: 'Colleita de cereais', eu: 'Zereal-uzta' },
    {
      en: `Wheat, barley, maize, oats, rye, rice and other cereals harvested in Spain in a year, in thousand tonnes at the EU reference moisture. It varies a lot with rainfall: droughts sink the harvest. Eurostat publishes it with the area and production statistics sent by ${MAPA.en}.`,
      ca: `Blat, ordi, blat de moro, civada, sègol, arròs i la resta de cereals collits a Espanya en un any, en milers de tones amb la humitat de referència de la UE. Varia molt amb la pluja: les sequeres enfonsen la collita. Eurostat la publica amb les estadístiques de superfícies i produccions que li envia ${MAPA.ca}.`,
      gl: `Trigo, cebada, millo, avea, centeo, arroz e demais cereais colleitados en España nun ano, en miles de toneladas coa humidade de referencia da UE. Varía moito coa choiva: as secas afunden a colleita. Eurostat publícaa coas estatísticas de superficies e producións que lle envía ${MAPA.gl}.`,
      eu: `Espainian urtebetean bildutako garia, garagarra, artoa, oloa, zekalea, arroza eta gainerako zerealak, milaka tonatan EBren erreferentziako hezetasunarekin. Asko aldatzen da euriarekin: lehorteek uzta hondoratzen dute. Eurostatek ${MAPA.eu} bidaltzen dizkion azalera- eta ekoizpen-estatistikekin argitaratzen du.`,
    }),
  // Temperatura de AEMET y anomalía del INE (16-12-2026).
  'temperatura-media-mes': f(
    { en: 'Average temperature of the month', ca: 'Temperatura mitjana del mes', gl: 'Temperatura media do mes', eu: 'Hilabeteko batez besteko tenperatura' },
    {
      en: 'Average air temperature in mainland Spain during the month, in degrees Celsius, according to the climate summary that AEMET publishes a few weeks after each month ends. It changes a lot with the season: it is compared with the same month a year earlier. Each point also carries its anomaly, how far it was from that month\'s 1991-2020 average (since 2023, when AEMET moved to that reference period). It does not include the Balearic or Canary Islands.',
      ca: 'Temperatura mitjana de l\'aire a l\'Espanya peninsular durant el mes, en graus centígrads, segons el resum climatològic que AEMET publica unes setmanes després d\'acabar cada mes. Canvia molt amb l\'estació: es compara amb el mateix mes de l\'any anterior. Cada punt porta també la seva anomalia, el que es va apartar de la mitjana d\'aquell mes en 1991-2020 (des del 2023, quan AEMET va passar a aquest període de referència). No inclou les Balears ni les Canàries.',
      gl: 'Temperatura media do aire na España peninsular durante o mes, en graos centígrados, segundo o resumo climatolóxico que AEMET publica unhas semanas despois de acabar cada mes. Cambia moito coa estación: compárase co mesmo mes do ano anterior. Cada punto trae tamén a súa anomalía, o que se apartou da media dese mes en 1991-2020 (desde 2023, cando AEMET pasou a ese período de referencia). Non inclúe Baleares nin Canarias.',
      eu: 'Espainia penintsularreko airearen batez besteko tenperatura hilabetean, gradu zentigradutan, AEMETek hilabete bakoitza amaitu eta aste batzuetara argitaratzen duen laburpen klimatologikoaren arabera. Asko aldatzen da urtaroarekin: aurreko urteko hilabete berarekin alderatzen da. Puntu bakoitzak bere anomalia ere badakar, hilabete horren 1991-2020ko batez bestekotik zenbat aldendu zen (2023tik, AEMET erreferentziazko aldi horretara pasatu zenetik). Ez ditu Balearrak eta Kanariak barne hartzen.',
    }),
  'temperatura-media-anual': f(
    { en: 'Average temperature of the year', ca: 'Temperatura mitjana de l\'any', gl: 'Temperatura media do ano', eu: 'Urteko batez besteko tenperatura' },
    {
      en: 'Average air temperature in mainland Spain over the year, in degrees Celsius, according to the annual climate summary that AEMET publishes in mid-January. For the current year, there is the temperature of each month. It does not include the Balearic or Canary Islands.',
      ca: 'Temperatura mitjana de l\'aire a l\'Espanya peninsular al llarg de l\'any, en graus centígrads, segons el resum climatològic anual que AEMET publica a mitjan gener. Per a l\'any en curs hi ha la temperatura de cada mes. No inclou les Balears ni les Canàries.',
      gl: 'Temperatura media do aire na España peninsular ao longo do ano, en graos centígrados, segundo o resumo climatolóxico anual que AEMET publica a mediados de xaneiro. Para o ano en curso está a temperatura de cada mes. Non inclúe Baleares nin Canarias.',
      eu: 'Espainia penintsularreko airearen batez besteko tenperatura urtean zehar, gradu zentigradutan, AEMETek urtarrilaren erdialdean argitaratzen duen urteko laburpen klimatologikoaren arabera. Aurtengo urterako, hilabete bakoitzeko tenperatura dago. Ez ditu Balearrak eta Kanariak barne hartzen.',
    }),
  // Precipitación de los resúmenes de AEMET (17-12-2026).
  'precipitacion-media-mes': f(
    { en: 'Rainfall of the month', ca: 'Pluja del mes', gl: 'Choiva do mes', eu: 'Hilabeteko euria' },
    {
      en: 'Average precipitation in mainland Spain during the month, in millimetres (litres per square metre), according to the climate summary that AEMET publishes a few weeks after each month ends. It changes a lot with the season: it is compared with the same month a year earlier. Each point also carries what percentage it is of that month\'s normal in 1991-2020 (since 2023, when AEMET moved to that reference period). It does not include the Balearic or Canary Islands.',
      ca: 'Precipitació mitjana a l\'Espanya peninsular durant el mes, en mil·límetres (litres per metre quadrat), segons el resum climatològic que AEMET publica unes setmanes després d\'acabar cada mes. Canvia molt amb l\'estació: es compara amb el mateix mes de l\'any anterior. Cada punt porta també quin percentatge és del normal d\'aquell mes en 1991-2020 (des del 2023, quan AEMET va passar a aquest període de referència). No inclou les Balears ni les Canàries.',
      gl: 'Precipitación media na España peninsular durante o mes, en milímetros (litros por metro cadrado), segundo o resumo climatolóxico que AEMET publica unhas semanas despois de acabar cada mes. Cambia moito coa estación: compárase co mesmo mes do ano anterior. Cada punto trae tamén que porcentaxe é do normal dese mes en 1991-2020 (desde 2023, cando AEMET pasou a ese período de referencia). Non inclúe Baleares nin Canarias.',
      eu: 'Espainia penintsularreko batez besteko prezipitazioa hilabetean, milimetrotan (litro metro karratuko), AEMETek hilabete bakoitza amaitu eta aste batzuetara argitaratzen duen laburpen klimatologikoaren arabera. Asko aldatzen da urtaroarekin: aurreko urteko hilabete berarekin alderatzen da. Puntu bakoitzak hilabete horretako 1991-2020ko ohiko balioaren zer ehuneko den ere badakar (2023tik, AEMET erreferentziazko aldi horretara pasatu zenetik). Ez ditu Balearrak eta Kanariak barne hartzen.',
    }),
  'precipitacion-anual': f(
    { en: 'Rainfall of the year', ca: 'Pluja de l\'any', gl: 'Choiva do ano', eu: 'Urteko euria' },
    {
      en: 'Average precipitation in mainland Spain over the year, in millimetres (litres per square metre), according to the annual climate summary that AEMET publishes in mid-January. For the current year, there is the rainfall of each month. It does not include the Balearic or Canary Islands.',
      ca: 'Precipitació mitjana a l\'Espanya peninsular al llarg de l\'any, en mil·límetres (litres per metre quadrat), segons el resum climatològic anual que AEMET publica a mitjan gener. Per a l\'any en curs hi ha la pluja de cada mes. No inclou les Balears ni les Canàries.',
      gl: 'Precipitación media na España peninsular ao longo do ano, en milímetros (litros por metro cadrado), segundo o resumo climatolóxico anual que AEMET publica a mediados de xaneiro. Para o ano en curso está a choiva de cada mes. Non inclúe Baleares nin Canarias.',
      eu: 'Espainia penintsularreko batez besteko prezipitazioa urtean zehar, milimetrotan (litro metro karratuko), AEMETek urtarrilaren erdialdean argitaratzen duen urteko laburpen klimatologikoaren arabera. Aurtengo urterako, hilabete bakoitzeko euria dago. Ez ditu Balearrak eta Kanariak barne hartzen.',
    }),
  'temperatura-anomalia': f(
    { en: 'Temperature of the year compared with normal (anomaly)', ca: 'Temperatura de l\'any davant del normal (anomalia)', gl: 'Temperatura do ano fronte ao normal (anomalía)', eu: 'Urteko tenperatura normalarekin alderatuta (anomalia)' },
    {
      en: 'How many degrees above (or below) normal the year\'s average temperature was, compared with the 1991-2020 average. For Spain, that of mainland Spain. The INE publishes it by region and province with AEMET data, a year later; the latest year comes earlier from AEMET\'s annual climate summary.',
      ca: 'Quants graus per sobre (o per sota) del normal va estar la temperatura mitjana de l\'any, davant de la mitjana de 1991-2020. A Espanya, la de l\'Espanya peninsular. L\'INE la publica per comunitat i província amb les dades d\'AEMET, un any després; l\'últim any surt abans del resum anual d\'AEMET.',
      gl: 'Cantos graos por riba (ou por debaixo) do normal estivo a temperatura media do ano, fronte á media de 1991-2020. En España, a da España peninsular. O INE publícaa por comunidade e provincia cos datos de AEMET, un ano despois; o último ano sae antes do resumo anual de AEMET.',
      eu: 'Urteko batez besteko tenperatura normaletik zenbat gradu gorago (edo beherago) egon zen, 1991-2020ko batez bestekoarekin alderatuta. Espainian, Espainia penintsularrekoa. INEk erkidegoka eta probintziaka argitaratzen du AEMETen datuekin, urtebete geroago; azken urtea lehenago ateratzen da AEMETen urteko laburpenetik.',
    }),
  "impuestos-ambientales": {
    en: ["Environmental taxes", "What is collected in a year from taxes on things that harm the environment: mainly those on energy (fuels, electricity) and transport (vehicle registration and road tax), and those on pollution and resources."],
    ca: ["Impostos ambientals", "El que es recapta en un any amb els impostos que graven allò que fa malbé el medi ambient: sobretot els de l'energia (hidrocarburs, electricitat) i el transport (matriculació, circulació), i els de la contaminació i els recursos."],
    gl: ["Impostos ambientais", "O que se recada nun ano cos impostos que gravan o que dana o medio ambiente: sobre todo os da enerxía (hidrocarburos, electricidade) e o transporte (matriculación, circulación), e os da contaminación e os recursos."],
    eu: ["Ingurumen-zergak", "Ingurumenari kalte egiten dionaren gaineko zergekin urtebetean biltzen dena: batez ere energiarenak (hidrokarburoak, elektrizitatea) eta garraioarenak (matrikulazioa, zirkulazioa), eta kutsadurarenak eta baliabideenak."],
  },
  "consumo-materiales-habitante": {
    en: ["Materials consumed per inhabitant", "Tonnes of materials (minerals, fossil fuels, biomass and metals) the Spanish economy uses in a year per inhabitant: what is extracted in Spain plus what is imported minus what is exported."],
    ca: ["Materials consumits per habitant", "Tones de materials (minerals, combustibles fòssils, biomassa i metalls) que fa servir l'economia espanyola en un any per cada habitant: el que s'extreu a Espanya més el que s'importa menys el que s'exporta."],
    gl: ["Materiais consumidos por habitante", "Toneladas de materiais (minerais, combustibles fósiles, biomasa e metais) que usa a economía española nun ano por cada habitante: o que se extrae en España máis o que se importa menos o que se exporta."],
    eu: ["Biztanleko kontsumitutako materialak", "Espainiako ekonomiak urtebetean biztanle bakoitzeko erabiltzen dituen material-tonak (mineralak, erregai fosilak, biomasa eta metalak): Espainian erauzten dena gehi inportatzen dena ken esportatzen dena."],
  },
  "productividad-materiales": {
    en: ["Wealth generated per tonne of material", "Euros of GDP generated for each tonne of materials the economy consumes. The higher it is, the fewer natural resources are needed to produce the same."],
    ca: ["Riquesa generada per tona de material", "Euros de PIB que es generen per cada tona de materials que consumeix l'economia. Com més alta, menys recursos naturals calen per produir el mateix."],
    gl: ["Riqueza xerada por tonelada de material", "Euros de PIB que se xeran por cada tonelada de materiais que consome a economía. Canto máis alta, menos recursos naturais fan falta para producir o mesmo."],
    eu: ["Material-tona bakoitzeko sortutako aberastasuna", "Ekonomiak kontsumitzen duen material-tona bakoitzeko sortzen diren BPGaren euroak. Zenbat eta handiagoa izan, orduan eta baliabide natural gutxiago behar dira gauza bera ekoizteko."],
  },
  "gasto-proteccion-ambiental-pib": {
    en: ["Spending on protecting the environment", "What public administrations, companies and households spend in a year on protecting the environment (managing waste and wastewater, looking after air, soil and biodiversity), compared with GDP."],
    ca: ["Despesa en protegir el medi ambient", "El que gasten en un any les administracions, les empreses i les llars a protegir el medi ambient (gestionar residus i aigües residuals, tenir cura de l'aire, el sòl i la biodiversitat), comparat amb el PIB."],
    gl: ["Gasto en protexer o medio ambiente", "O que gastan nun ano as administracións, as empresas e os fogares en protexer o medio ambiente (xestionar residuos e augas residuais, coidar o aire, o solo e a biodiversidade), comparado co PIB."],
    eu: ["Ingurumena babesteko gastua", "Administrazioek, enpresek eta etxeek urtebetean ingurumena babesten gastatzen dutena (hondakinak eta hondakin-urak kudeatzea, airea, lurzorua eta biodibertsitatea zaintzea), BPGarekin alderatuta."],
  },
  "economia-ambiental-pib": {
    en: ["Weight of the environmental economy", "Share of GDP generated by activities whose purpose is to protect the environment or manage natural resources: renewable energy, energy saving, waste and water management, among others."],
    ca: ["Pes de l'economia ambiental", "Part del PIB que generen les activitats que tenen com a finalitat protegir el medi ambient o gestionar els recursos naturals: energies renovables, estalvi d'energia, gestió de residus i d'aigües, entre d'altres."],
    gl: ["Peso da economía ambiental", "Parte do PIB que xeran as actividades que teñen como fin protexer o medio ambiente ou xestionar os recursos naturais: enerxías renovables, aforro de enerxía, xestión de residuos e de augas, entre outras."],
    eu: ["Ingurumen-ekonomiaren pisua", "Ingurumena babestea edo baliabide naturalak kudeatzea helburu duten jarduerek sortzen duten BPGaren zatia: energia berriztagarriak, energia aurreztea, hondakinen eta uren kudeaketa, besteak beste."],
  },
  "economia-ambiental-empleo-pct": {
    en: ["Employment in the environmental economy", "Share of Spain's employment, measured in full-time equivalent jobs, in activities whose purpose is to protect the environment or manage natural resources."],
    ca: ["Ocupació en l'economia ambiental", "Part de l'ocupació d'Espanya, mesurada en llocs de treball a temps complet, que és en activitats que tenen com a finalitat protegir el medi ambient o gestionar els recursos naturals."],
    gl: ["Emprego na economía ambiental", "Parte do emprego de España, medido en postos a tempo completo, que está en actividades que teñen como fin protexer o medio ambiente ou xestionar os recursos naturais."],
    eu: ["Enplegua ingurumen-ekonomian", "Espainiako enpleguaren zatia, lanaldi osoko lanpostutan neurtuta, ingurumena babestea edo baliabide naturalak kudeatzea helburu duten jardueretan dagoena."],
  },
  "residuos-generados-habitante": {
    en: ["Waste from the whole economy per inhabitant", "Kilos of waste generated in a year by all economic activities and households, per inhabitant. It includes waste from construction, industry and mining, which is most of it: it is not the same as household rubbish."],
    ca: ["Residus de tota l'economia per habitant", "Quilos de residus que generen en un any totes les activitats econòmiques i les llars, per cada habitant. Inclou els de la construcció, la indústria i la mineria, que són la major part: no és el mateix que les escombraries de les llars."],
    gl: ["Residuos de toda a economía por habitante", "Quilos de residuos que xeran nun ano todas as actividades económicas e os fogares, por cada habitante. Inclúe os da construción, a industria e a minaría, que son a maior parte: non é o mesmo que o lixo dos fogares."],
    eu: ["Ekonomia osoaren hondakinak biztanleko", "Jarduera ekonomiko guztiek eta etxeek urtebetean sortzen dituzten hondakin-kiloak, biztanle bakoitzeko. Eraikuntzakoak, industriakoak eta meatzaritzakoak barne hartzen ditu, gehienak horiek baitira: ez da etxeetako zaborraren gauza bera."],
  },
  "intensidad-energetica": {
    en: ["Energy needed to produce", "Energy the Spanish economy uses for each million euros of GDP. The lower it is, the less energy is needed to produce the same."],
    ca: ["Energia necessària per produir", "Energia que fa servir l'economia espanyola per cada milió d'euros de PIB. Com més baixa, menys energia cal per produir el mateix."],
    gl: ["Enerxía necesaria para producir", "Enerxía que usa a economía española por cada millón de euros de PIB. Canto máis baixa, menos enerxía fai falta para producir o mesmo."],
    eu: ["Ekoizteko behar den energia", "Espainiako ekonomiak BPGaren milioi euro bakoitzeko erabiltzen duen energia. Zenbat eta txikiagoa izan, orduan eta energia gutxiago behar da gauza bera ekoizteko."],
  },
  "inversion-ambiental-industria": {
    en: ["Industry's investment in protecting the environment", "What industrial companies invest in a year in equipment and facilities to pollute less: protecting air and climate, treating wastewater, managing waste or reducing noise."],
    ca: ["Inversió de la indústria a protegir el medi ambient", "El que inverteixen en un any les empreses industrials en equips i instal·lacions per contaminar menys: protegir l'aire i el clima, depurar aigües, gestionar residus o reduir el soroll."],
    gl: ["Investimento da industria en protexer o medio ambiente", "O que invisten nun ano as empresas industriais en equipos e instalacións para contaminar menos: protexer o aire e o clima, depurar augas, xestionar residuos ou reducir o ruído."],
    eu: ["Industriaren inbertsioa ingurumena babesten", "Industria-enpresek urtebetean gutxiago kutsatzeko ekipoetan eta instalazioetan inbertitzen dutena: airea eta klima babestea, urak araztea, hondakinak kudeatzea edo zarata murriztea."],
  },
  "gasto-energia-industria": {
    en: ["Industry's spending on energy", "What mining and manufacturing companies pay in a year for the energy they consume: electricity, gas, diesel and other fuels."],
    ca: ["Despesa de la indústria en energia", "El que paguen en un any les empreses de la indústria extractiva i manufacturera per l'energia que consumeixen: electricitat, gas, gasoil i altres combustibles."],
    gl: ["Gasto da industria en enerxía", "O que pagan nun ano as empresas da industria extractiva e manufactureira pola enerxía que consomen: electricidade, gas, gasóleo e demais combustibles."],
    eu: ["Industriaren energia-gastua", "Erauzketa- eta manufaktura-industriako enpresek kontsumitzen duten energiagatik urtebetean ordaintzen dutena: elektrizitatea, gasa, gasolioa eta gainerako erregaiak."],
  },
  "tasa-circularidad": {
    en: ["Materials used again (circularity rate)", "Share of the materials the economy uses in a year that comes from recycled waste rather than new raw materials. The higher it is, the fewer materials have to be extracted or imported. Eurostat calculates it from material flow accounts and waste and trade statistics."],
    ca: ["Materials que es tornen a fer servir (taxa de circularitat)", "Quina part dels materials que fa servir l'economia en un any ve de residus reciclats i no de matèries primeres noves. Com més alta, menys materials cal extreure o importar. La calcula Eurostat amb els comptes de fluxos de materials i les estadístiques de residus i de comerç."],
    gl: ["Materiais que volven usarse (taxa de circularidade)", "Que parte dos materiais que usa a economía nun ano vén de residuos reciclados e non de materias primas novas. Canto máis alta, menos materiais hai que extraer ou importar. Calcúlaa Eurostat coas contas de fluxos de materiais e as estatísticas de residuos e de comercio."],
    eu: ["Berriz erabiltzen diren materialak (zirkulartasun-tasa)", "Ekonomiak urtebetean erabiltzen dituen materialen zer zati datorren birziklatutako hondakinetatik eta ez lehengai berrietatik. Zenbat eta handiagoa izan, orduan eta material gutxiago erauzi edo inportatu behar da. Eurostatek kalkulatzen du, material-fluxuen kontuekin eta hondakinen eta merkataritzaren estatistikekin."],
  },
  "explotacion-agua": {
    en: ["Water exploitation index (WEI+)", "Water consumed in a year (what is taken from rivers, reservoirs and aquifers minus what is returned), as a percentage of that year's renewable freshwater resources. Above 20% is considered a sign of scarcity; above 40%, severe scarcity. It is the average for the country and the year: it can hide scarcity in a particular river basin or season. Calculated by the European Environment Agency and published by Eurostat."],
    ca: ["Índex d'explotació de l'aigua (WEI+)", "Aigua que es consumeix en un any (la que es treu de rius, embassaments i aqüífers menys la que es retorna), com a percentatge dels recursos renovables d'aigua dolça d'aquell any. Per sobre del 20 % es considera que hi ha escassetat; per sobre del 40 %, que és greu. És la mitjana del país i de l'any: pot tapar l'escassetat d'una conca o d'una estació concreta. El calcula l'Agència Europea de Medi Ambient i el publica Eurostat."],
    gl: ["Índice de explotación da auga (WEI+)", "Auga que se consome nun ano (a que se saca de ríos, encoros e acuíferos menos a que se devolve), como porcentaxe dos recursos renovables de auga doce dese ano. Por riba do 20 % considérase que hai escaseza; por riba do 40 %, que é grave. É a media do país e do ano: pode tapar a escaseza dunha conca ou dunha estación concreta. Calcúlao a Axencia Europea de Medio Ambiente e publícao Eurostat."],
    eu: ["Uraren ustiapen-indizea (WEI+)", "Urtebetean kontsumitzen den ura (ibai, urtegi eta akuiferoetatik ateratzen dena ken itzultzen dena), urte horretako ur gezaren baliabide berriztagarrien ehuneko gisa. % 20tik gora eskasia dagoela jotzen da; % 40tik gora, larria dela. Herrialdearen eta urtearen batezbestekoa da: arro edo urtaro jakin baten eskasia ezkuta dezake. Europako Ingurumen Agentziak kalkulatzen du eta Eurostatek argitaratzen du."],
  },
  "cortas-madera": {
    en: ["Wood harvested from forests", "Roundwood removed from forests in a year, measured under bark: the wood that goes to industry (sawmills, panels, paper pulp) and fuelwood. These are the data Spain reports to Eurostat in the joint forest sector questionnaire."],
    ca: ["Fusta tallada als boscos", "Fusta en rotlle que es treu dels boscos en un any, mesurada sense escorça: la que va a la indústria (serra, taulers, pasta de paper) i la llenya. Són les dades que Espanya comunica a Eurostat en el qüestionari conjunt del sector forestal."],
    gl: ["Madeira cortada nos montes", "Madeira en rolo que se saca dos montes nun ano, medida sen casca: a que vai á industria (serra, taboleiros, pasta de papel) e a leña. Son os datos que España comunica a Eurostat no cuestionario conxunto do sector forestal."],
    eu: ["Basoetan moztutako egurra", "Urtebetean basoetatik ateratzen den egur biribila, azalik gabe neurtuta: industriara doana (zerrategiak, oholak, paper-orea) eta egur-erregaia. Espainiak baso-sektorearen baterako galdetegian Eurostati jakinarazten dizkion datuak dira."],
  },
  "perdidas-clima-habitante": {
    en: ["Economic losses from weather and climate events, per inhabitant", "Economic damage in the year caused by floods, storms, heatwaves, droughts and forest fires, spread over the whole population and at constant prices. It changes a lot from one year to the next: a single severe episode can multiply the figure. The estimate is by the European Environment Agency and Eurostat publishes it."],
    ca: ["Pèrdues econòmiques per fenòmens meteorològics i climàtics, per habitant", "Danys econòmics de l'any causats per inundacions, tempestes, onades de calor, sequeres i incendis forestals, repartits entre tota la població i a preus constants. Canvia molt d'un any a l'altre: un sol episodi greu pot multiplicar la xifra. L'estimació és de l'Agència Europea de Medi Ambient i la publica Eurostat."],
    gl: ["Perdas económicas por fenómenos meteorolóxicos e climáticos, por habitante", "Danos económicos do ano causados por inundacións, treboadas, vagas de calor, secas e incendios forestais, repartidos entre toda a poboación e a prezos constantes. Cambia moito dun ano a outro: un só episodio grave pode multiplicar a cifra. A estimación é da Axencia Europea de Medio Ambiente e publícaa Eurostat."],
    eu: ["Fenomeno meteorologiko eta klimatikoen ondoriozko galera ekonomikoak, biztanleko", "Uholdeek, ekaitzek, bero-boladek, lehorteek eta baso-suteek urtean eragindako kalte ekonomikoak, biztanleria osoaren artean banatuta eta prezio konstanteetan. Asko aldatzen da urte batetik bestera: gertakari larri bakar batek zifra biderka dezake. Estimazioa Europako Ingurumen Agentziarena da, eta Eurostatek argitaratzen du."],
  },
  "perdidas-clima": {
    en: ["Economic losses from weather and climate events", "Economic damage in the year caused by floods, storms, heatwaves, droughts and forest fires, in millions of euros at constant prices. It changes a lot from one year to the next: a single severe episode can multiply the figure. The estimate is by the European Environment Agency and Eurostat publishes it."],
    ca: ["Pèrdues econòmiques per fenòmens meteorològics i climàtics", "Danys econòmics de l'any causats per inundacions, tempestes, onades de calor, sequeres i incendis forestals, en milions d'euros a preus constants. Canvia molt d'un any a l'altre: un sol episodi greu pot multiplicar la xifra. L'estimació és de l'Agència Europea de Medi Ambient i la publica Eurostat."],
    gl: ["Perdas económicas por fenómenos meteorolóxicos e climáticos", "Danos económicos do ano causados por inundacións, treboadas, vagas de calor, secas e incendios forestais, en millóns de euros a prezos constantes. Cambia moito dun ano a outro: un só episodio grave pode multiplicar a cifra. A estimación é da Axencia Europea de Medio Ambiente e publícaa Eurostat."],
    eu: ["Fenomeno meteorologiko eta klimatikoen ondoriozko galera ekonomikoak", "Uholdeek, ekaitzek, bero-boladek, lehorteek eta baso-suteek urtean eragindako kalte ekonomikoak, milioi eurotan eta prezio konstanteetan. Asko aldatzen da urte batetik bestera: gertakari larri bakar batek zifra biderka dezake. Estimazioa Europako Ingurumen Agentziarena da, eta Eurostatek argitaratzen du."],
  },
  "renovables-transporte": {
    en: ["Renewable energy in transport", "Share of the energy used in transport that is renewable (biofuels and renewable electricity), using the EU renewable energy directive method. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia renovable en el transport", "Part de l'energia que fa servir el transport que és renovable (biocarburants i electricitat renovable), amb el mètode de la directiva europea de renovables. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía renovable no transporte", "Parte da enerxía que usa o transporte que é renovable (biocarburantes e electricidade renovable), co método da directiva europea de renovables. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Energia berriztagarria garraioan", "Garraioak erabiltzen duen energiaren zein zati den berriztagarria (bioerregaiak eta elektrizitate berriztagarria), energia berriztagarrien Europako zuzentarauaren metodoarekin. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "renovables-electricidad": {
    en: ["Renewable energy in electricity", "Share of the electricity the country consumes that comes from renewable sources (wind, solar, hydro and others), using the EU renewable energy directive method, which smooths out unusually windy or wet years. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia renovable en l'electricitat", "Part de l'electricitat que consumeix el país que surt de fonts renovables (eòlica, solar, hidràulica i altres), amb el mètode de la directiva europea de renovables, que corregeix els anys de molt o poc vent i aigua. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía renovable na electricidade", "Parte da electricidade que consome o país que sae de fontes renovables (eólica, solar, hidráulica e outras), co método da directiva europea de renovables, que corrixe os anos de moito ou pouco vento e auga. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Energia berriztagarria elektrizitatean", "Herrialdeak kontsumitzen duen elektrizitatearen zein zati datorren iturri berriztagarrietatik (eolikoa, eguzkikoa, hidraulikoa eta beste batzuk), energia berriztagarrien Europako zuzentarauaren metodoarekin; metodo horrek haize eta ur asko edo gutxiko urteak zuzentzen ditu. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "dependencia-energetica-gas": {
    en: ["Import dependency on natural gas", "Share of the natural gas the country consumes that has to be bought abroad (net imports over consumption). It can exceed 100 when more is imported than consumed and the rest is stored or re-exported. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Dependència exterior del gas natural", "Part del gas natural que consumeix el país que cal comprar fora (importacions netes entre consum). Pot passar de 100 si s'importa més del que es consumeix i la resta es guarda o es reexporta. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Dependencia exterior do gas natural", "Parte do gas natural que consome o país que hai que comprar fóra (importacións netas entre consumo). Pode pasar de 100 se se importa máis do que se consome e o resto gárdase ou reexpórtase. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Kanpoko mendekotasuna gas naturalarekiko", "Herrialdeak kontsumitzen duen gas naturalaren zein zati erosi behar den kanpoan (inportazio garbiak kontsumoaren artean). 100 gaindi dezake kontsumitzen dena baino gehiago inportatzen bada eta gainerakoa gorde edo berriro esportatzen bada. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "dependencia-energetica-petroleo": {
    en: ["Import dependency on oil", "Share of the oil the country consumes that has to be bought abroad (net imports over consumption). It can exceed 100 when more is imported than consumed and the rest is stored or re-exported. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Dependència exterior del petroli", "Part del petroli que consumeix el país que cal comprar fora (importacions netes entre consum). Pot passar de 100 si s'importa més del que es consumeix i la resta es guarda o es reexporta. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Dependencia exterior do petróleo", "Parte do petróleo que consome o país que hai que comprar fóra (importacións netas entre consumo). Pode pasar de 100 se se importa máis do que se consome e o resto gárdase ou reexpórtase. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Kanpoko mendekotasuna petrolioarekiko", "Herrialdeak kontsumitzen duen petrolioaren zein zati erosi behar den kanpoan (inportazio garbiak kontsumoaren artean). 100 gaindi dezake kontsumitzen dena baino gehiago inportatzen bada eta gainerakoa gorde edo berriro esportatzen bada. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "dependencia-energetica-carbon": {
    en: ["Import dependency on coal", "Share of the coal the country consumes that has to be bought abroad (net imports over consumption). It can exceed 100 when more is imported than consumed and the rest is stored or re-exported. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Dependència exterior del carbó", "Part del carbó que consumeix el país que cal comprar fora (importacions netes entre consum). Pot passar de 100 si s'importa més del que es consumeix i la resta es guarda o es reexporta. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Dependencia exterior do carbón", "Parte do carbón que consome o país que hai que comprar fóra (importacións netas entre consumo). Pode pasar de 100 se se importa máis do que se consome e o resto gárdase ou reexpórtase. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Kanpoko mendekotasuna ikatzarekiko", "Herrialdeak kontsumitzen duen ikatzaren zein zati erosi behar den kanpoan (inportazio garbiak kontsumoaren artean). 100 gaindi dezake kontsumitzen dena baino gehiago inportatzen bada eta gainerakoa gorde edo berriro esportatzen bada. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "consumo-energia-industria": {
    en: ["Energy consumed by industry", "All the energy (electricity, gas, oil, renewables and heat) consumed in a year by industry in Spain, in thousand tonnes of oil equivalent. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia que consumeix la indústria", "Tota l'energia (electricitat, gas, petroli, renovables i calor) que consumeix en un any la indústria a Espanya, en milers de tones equivalents de petroli. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía que consome a industria", "Toda a enerxía (electricidade, gas, petróleo, renovables e calor) que consome nun ano a industria en España, en miles de toneladas equivalentes de petróleo. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Industriak kontsumitzen duen energia", "Espainian industriak urtean kontsumitzen duen energia guztia (elektrizitatea, gasa, petrolioa, berriztagarriak eta beroa), petrolio baliokide milaka tonatan. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "consumo-energia-transporte": {
    en: ["Energy consumed by transport", "All the energy (electricity, gas, oil, renewables and heat) consumed in a year by transport in Spain, in thousand tonnes of oil equivalent. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia que consumeix el transport", "Tota l'energia (electricitat, gas, petroli, renovables i calor) que consumeix en un any el transport a Espanya, en milers de tones equivalents de petroli. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía que consome o transporte", "Toda a enerxía (electricidade, gas, petróleo, renovables e calor) que consome nun ano o transporte en España, en miles de toneladas equivalentes de petróleo. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Garraioak kontsumitzen duen energia", "Espainian garraioak urtean kontsumitzen duen energia guztia (elektrizitatea, gasa, petrolioa, berriztagarriak eta beroa), petrolio baliokide milaka tonatan. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "consumo-energia-hogares": {
    en: ["Energy consumed by households", "All the energy (electricity, gas, oil, renewables and heat) consumed in a year by households in Spain, in thousand tonnes of oil equivalent. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia que consumeixen les llars", "Tota l'energia (electricitat, gas, petroli, renovables i calor) que consumeixen en un any les llars a Espanya, en milers de tones equivalents de petroli. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía que consomen os fogares", "Toda a enerxía (electricidade, gas, petróleo, renovables e calor) que consomen nun ano os fogares en España, en miles de toneladas equivalentes de petróleo. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeek kontsumitzen duten energia", "Espainian etxeek urtean kontsumitzen duten energia guztia (elektrizitatea, gasa, petrolioa, berriztagarriak eta beroa), petrolio baliokide milaka tonatan. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "consumo-energia-servicios": {
    en: ["Energy consumed by trade and services", "All the energy (electricity, gas, oil, renewables and heat) consumed in a year by trade and services in Spain, in thousand tonnes of oil equivalent. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia que consumeixen el comerç i els serveis", "Tota l'energia (electricitat, gas, petroli, renovables i calor) que consumeixen en un any el comerç i els serveis a Espanya, en milers de tones equivalents de petroli. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía que consomen o comercio e os servizos", "Toda a enerxía (electricidade, gas, petróleo, renovables e calor) que consomen nun ano o comercio e os servizos en España, en miles de toneladas equivalentes de petróleo. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Merkataritzak eta zerbitzuek kontsumitzen duten energia", "Espainian merkataritzak eta zerbitzuek urtean kontsumitzen duten energia guztia (elektrizitatea, gasa, petrolioa, berriztagarriak eta beroa), petrolio baliokide milaka tonatan. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "consumo-energia-primaria": {
    en: ["Primary energy consumption", "All the energy the country uses before it is transformed, including what is lost producing electricity and what the energy sector itself uses (excluding non-energy uses), in million tonnes of oil equivalent. It is the figure used for the EU energy efficiency target. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia primària consumida", "Tota l'energia que fa servir el país abans de transformar-la, inclosa la que es perd en produir electricitat i la que gasta el mateix sector energètic (sense usos no energètics), en milions de tones equivalents de petroli. És la xifra de l'objectiu europeu d'eficiència energètica. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía primaria consumida", "Toda a enerxía que usa o país antes de transformala, incluída a que se perde ao producir electricidade e a que gasta o propio sector enerxético (sen usos non enerxéticos), en millóns de toneladas equivalentes de petróleo. É a cifra do obxectivo europeo de eficiencia enerxética. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Kontsumitutako lehen mailako energia", "Herrialdeak eraldatu aurretik erabiltzen duen energia guztia, elektrizitatea ekoiztean galtzen dena eta energia-sektoreak berak gastatzen duena barne (energiaz besteko erabilerak kanpo), petrolio baliokide milioi tonatan. Energia-eraginkortasunaren Europako helburuaren zifra da. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion energia-balantzearekin."],
  },
  "precio-luz-empresas": {
    en: ["Electricity price for businesses", "Average price a medium-sized business pays per kWh of electricity (consumption of 500 to 2,000 MWh a year), with taxes and charges. Excluding VAT, since businesses recover it. Average price for the half-year, calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de la llum per a les empreses", "El que paga de mitjana una empresa mitjana per cada kWh d'electricitat (consum de 500 a 2.000 MWh l'any), amb impostos i càrrecs. Sense IVA, perquè l'empresa el recupera. Preu mitjà del semestre que calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo da luz para as empresas", "O que paga de media unha empresa mediana por cada kWh de electricidade (consumo de 500 a 2.000 MWh ao ano), con impostos e cargos. Sen IVE, porque a empresa o recupera. Prezo medio do semestre que calcula Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Argiaren prezioa enpresentzat", "Enpresa ertain batek elektrizitatearen kWh bakoitzeko batez beste ordaintzen duena (urtean 500 eta 2.000 MWh arteko kontsumoa), zerga eta kargekin. BEZik gabe, enpresak berreskuratzen duelako. Seihilekoaren batez besteko prezioa, Eurostatek Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin kalkulatua."],
  },
  "precio-gas-empresas": {
    en: ["Natural gas price for businesses", "Average price a medium-sized business pays per kWh of natural gas (consumption of 10,000 to 100,000 GJ a year), with taxes and charges. Excluding VAT, since businesses recover it. Average price for the half-year, calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu del gas natural per a les empreses", "El que paga de mitjana una empresa mitjana per cada kWh de gas natural (consum de 10.000 a 100.000 GJ l'any), amb impostos i càrrecs. Sense IVA, perquè l'empresa el recupera. Preu mitjà del semestre que calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo do gas natural para as empresas", "O que paga de media unha empresa mediana por cada kWh de gas natural (consumo de 10.000 a 100.000 GJ ao ano), con impostos e cargos. Sen IVE, porque a empresa o recupera. Prezo medio do semestre que calcula Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Gas naturalaren prezioa enpresentzat", "Enpresa ertain batek gas naturalaren kWh bakoitzeko batez beste ordaintzen duena (urtean 10.000 eta 100.000 GJ arteko kontsumoa), zerga eta kargekin. BEZik gabe, enpresak berreskuratzen duelako. Seihilekoaren batez besteko prezioa, Eurostatek Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin kalkulatua."],
  },
  "emisiones-gei-agricultura": {
    en: ["Greenhouse gas emissions from agriculture, livestock and fishing", "Greenhouse gases emitted in a quarter by farming, livestock, forestry and fishing, in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle de l'agricultura, la ramaderia i la pesca", "Gasos d'efecte hivernacle que emeten en un trimestre el camp, la ramaderia, els boscos i la pesca, en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro da agricultura, a gandaría e a pesca", "Gases de efecto invernadoiro que emiten nun trimestre o campo, a gandaría, os bosques e a pesca, en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Nekazaritzaren, abeltzaintzaren eta arrantzaren berotegi-efektuko gasen isuriak", "Hiruhileko batean nekazaritzak, abeltzaintzak, basogintzak eta arrantzak isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "emisiones-gei-industria": {
    en: ["Greenhouse gas emissions from industry", "Greenhouse gases emitted in a quarter by industry (factories, mining, power, gas and water), in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle de la indústria", "Gasos d'efecte hivernacle que emeten en un trimestre la indústria (fàbriques, mines, elèctriques, gas i aigua), en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro da industria", "Gases de efecto invernadoiro que emiten nun trimestre a industria (fábricas, minas, eléctricas, gas e auga), en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Industriaren berotegi-efektuko gasen isuriak", "Hiruhileko batean industriak (lantegiak, meategiak, elektrikoak, gasa eta ura) isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "emisiones-gei-manufacturera": {
    en: ["Greenhouse gas emissions from manufacturing", "Greenhouse gases emitted in a quarter by factories (manufacturing), in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle de la indústria manufacturera", "Gasos d'efecte hivernacle que emeten en un trimestre les fàbriques (indústria manufacturera), en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro da industria manufactureira", "Gases de efecto invernadoiro que emiten nun trimestre as fábricas (industria manufactureira), en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Manufaktura-industriaren berotegi-efektuko gasen isuriak", "Hiruhileko batean lantegiek (manufaktura-industriak) isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "emisiones-gei-electricidad": {
    en: ["Greenhouse gas emissions from electricity and gas supply", "Greenhouse gases emitted in a quarter by power plants and gas companies, in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle de les elèctriques i el gas", "Gasos d'efecte hivernacle que emeten en un trimestre les centrals elèctriques i les empreses de gas, en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro das eléctricas e o gas", "Gases de efecto invernadoiro que emiten nun trimestre as centrais eléctricas e as empresas de gas, en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Elektrizitate- eta gas-hornikuntzaren berotegi-efektuko gasen isuriak", "Hiruhileko batean zentral elektrikoek eta gas-enpresek isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "emisiones-gei-construccion": {
    en: ["Greenhouse gas emissions from construction", "Greenhouse gases emitted in a quarter by construction companies, in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle de la construcció", "Gasos d'efecte hivernacle que emeten en un trimestre les empreses de construcció, en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro da construción", "Gases de efecto invernadoiro que emiten nun trimestre as empresas de construción, en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Eraikuntzaren berotegi-efektuko gasen isuriak", "Hiruhileko batean eraikuntza-enpresek isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "emisiones-gei-servicios": {
    en: ["Greenhouse gas emissions from services", "Greenhouse gases emitted in a quarter by service companies (retail, transport, hospitality and others), in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle dels serveis", "Gasos d'efecte hivernacle que emeten en un trimestre les empreses de serveis (comerç, transport, hostaleria i la resta), en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro dos servizos", "Gases de efecto invernadoiro que emiten nun trimestre as empresas de servizos (comercio, transporte, hostalaría e demais), en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Zerbitzuen berotegi-efektuko gasen isuriak", "Hiruhileko batean zerbitzu-enpresek (merkataritza, garraioa, ostalaritza eta gainerakoak) isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "emisiones-gei-transporte": {
    en: ["Greenhouse gas emissions from transport companies", "Greenhouse gases emitted in a quarter by transport and storage companies (trucks, airlines, shipping, rail), in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle de les empreses de transport", "Gasos d'efecte hivernacle que emeten en un trimestre les empreses de transport i emmagatzematge (camions, aerolínies, navilieres, trens), en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro das empresas de transporte", "Gases de efecto invernadoiro que emiten nun trimestre as empresas de transporte e almacenamento (camións, aeroliñas, navieiras, trens), en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Garraio-enpresen berotegi-efektuko gasen isuriak", "Hiruhileko batean garraio- eta biltegiratze-enpresek (kamioiak, aire-konpainiak, itsas konpainiak, trenak) isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "emisiones-gei-hogares": {
    en: ["Greenhouse gas emissions from households", "Greenhouse gases emitted in a quarter by households through their heating and cars, in thousand tonnes of CO₂ equivalent. It is INE's emissions account, which counts by who emits rather than where. It is seasonal: compare with the same quarter a year earlier."],
    ca: ["Emissions de gasos d'efecte hivernacle de les llars", "Gasos d'efecte hivernacle que emeten en un trimestre les llars amb la calefacció i els cotxes, en milers de tones de CO₂ equivalent. És el compte d'emissions de l'INE, que compta per qui emet i no per on. Canvia amb les estacions: es compara amb el mateix trimestre de l'any anterior."],
    gl: ["Emisións de gases de efecto invernadoiro dos fogares", "Gases de efecto invernadoiro que emiten nun trimestre os fogares coa súa calefacción e os seus coches, en miles de toneladas de CO₂ equivalente. É a conta de emisións do INE, que conta por quen emite e non por onde. Cambia coas estacións: compárase co mesmo trimestre do ano anterior."],
    eu: ["Etxeen berotegi-efektuko gasen isuriak", "Hiruhileko batean etxeek beren berokuntzarekin eta autoekin isurtzen dituzten berotegi-efektuko gasak, CO₂ baliokide milaka tonatan. INEren isurien kontua da, nork isurtzen duen zenbatzen du eta ez non. Urtaroen arabera aldatzen da: aurreko urteko hiruhileko berarekin alderatzen da."],
  },
  "energia-hogares-calefaccion": {
    en: ["Energy households use for space heating", "All the energy (electricity, gas, heating oil, firewood and others) households in Spain use in a year for space heating, in terajoules. Calculated by Eurostat from the data Spain sends."],
    ca: ["Energia que gasten les llars en calefacció", "Tota l'energia (electricitat, gas, gasoil, llenya i la resta) que gasten en un any les llars d'Espanya en calefacció, en terajoules. Ho calcula Eurostat amb les dades que li envia Espanya."],
    gl: ["Enerxía que gastan os fogares en calefacción", "Toda a enerxía (electricidade, gas, gasóleo, leña e demais) que gastan nun ano os fogares de España en calefacción, en terajoules. Calcúlao Eurostat cos datos que lle envía España."],
    eu: ["Etxeek berokuntzan gastatzen duten energia", "Espainiako etxeek urtean berokuntzan gastatzen duten energia guztia (elektrizitatea, gasa, gasolioa, egurra eta gainerakoak), terajouletan. Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin."],
  },
  "energia-hogares-agua-caliente": {
    en: ["Energy households use for water heating", "All the energy (electricity, gas, heating oil, firewood and others) households in Spain use in a year for water heating, in terajoules. Calculated by Eurostat from the data Spain sends."],
    ca: ["Energia que gasten les llars en aigua calenta", "Tota l'energia (electricitat, gas, gasoil, llenya i la resta) que gasten en un any les llars d'Espanya en aigua calenta, en terajoules. Ho calcula Eurostat amb les dades que li envia Espanya."],
    gl: ["Enerxía que gastan os fogares en auga quente", "Toda a enerxía (electricidade, gas, gasóleo, leña e demais) que gastan nun ano os fogares de España en auga quente, en terajoules. Calcúlao Eurostat cos datos que lle envía España."],
    eu: ["Etxeek ur beroan gastatzen duten energia", "Espainiako etxeek urtean ur beroan gastatzen duten energia guztia (elektrizitatea, gasa, gasolioa, egurra eta gainerakoak), terajouletan. Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin."],
  },
  "energia-hogares-cocina": {
    en: ["Energy households use for cooking", "All the energy (electricity, gas, heating oil, firewood and others) households in Spain use in a year for cooking, in terajoules. Calculated by Eurostat from the data Spain sends."],
    ca: ["Energia que gasten les llars per cuinar", "Tota l'energia (electricitat, gas, gasoil, llenya i la resta) que gasten en un any les llars d'Espanya per cuinar, en terajoules. Ho calcula Eurostat amb les dades que li envia Espanya."],
    gl: ["Enerxía que gastan os fogares para cociñar", "Toda a enerxía (electricidade, gas, gasóleo, leña e demais) que gastan nun ano os fogares de España para cociñar, en terajoules. Calcúlao Eurostat cos datos que lle envía España."],
    eu: ["Etxeek sukaldatzeko gastatzen duten energia", "Espainiako etxeek urtean sukaldatzeko gastatzen duten energia guztia (elektrizitatea, gasa, gasolioa, egurra eta gainerakoak), terajouletan. Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin."],
  },
  "energia-hogares-electrodomesticos": {
    en: ["Energy households use for lighting and appliances", "All the energy (electricity, gas, heating oil, firewood and others) households in Spain use in a year for lighting and appliances, in terajoules. Calculated by Eurostat from the data Spain sends."],
    ca: ["Energia que gasten les llars en llum i electrodomèstics", "Tota l'energia (electricitat, gas, gasoil, llenya i la resta) que gasten en un any les llars d'Espanya en llum i electrodomèstics, en terajoules. Ho calcula Eurostat amb les dades que li envia Espanya."],
    gl: ["Enerxía que gastan os fogares en luz e electrodomésticos", "Toda a enerxía (electricidade, gas, gasóleo, leña e demais) que gastan nun ano os fogares de España en luz e electrodomésticos, en terajoules. Calcúlao Eurostat cos datos que lle envía España."],
    eu: ["Etxeek argian eta etxetresna elektrikoetan gastatzen duten energia", "Espainiako etxeek urtean argian eta etxetresna elektrikoetan gastatzen duten energia guztia (elektrizitatea, gasa, gasolioa, egurra eta gainerakoak), terajouletan. Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin."],
  },
  "energia-hogares-aire-acondicionado": {
    en: ["Energy households use for air conditioning", "All the energy (electricity, gas, heating oil, firewood and others) households in Spain use in a year for air conditioning, in terajoules. Calculated by Eurostat from the data Spain sends."],
    ca: ["Energia que gasten les llars en aire condicionat", "Tota l'energia (electricitat, gas, gasoil, llenya i la resta) que gasten en un any les llars d'Espanya en aire condicionat, en terajoules. Ho calcula Eurostat amb les dades que li envia Espanya."],
    gl: ["Enerxía que gastan os fogares en aire acondicionado", "Toda a enerxía (electricidade, gas, gasóleo, leña e demais) que gastan nun ano os fogares de España en aire acondicionado, en terajoules. Calcúlao Eurostat cos datos que lle envía España."],
    eu: ["Etxeek aire girotuan gastatzen duten energia", "Espainiako etxeek urtean aire girotuan gastatzen duten energia guztia (elektrizitatea, gasa, gasolioa, egurra eta gainerakoak), terajouletan. Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin."],
  },
  "huella-material-hab": {
    en: ["Material footprint per person", "Tonnes of raw materials (minerals, metals, fuels and biomass) needed worldwide for what Spain consumes in a year, per person. It also counts what was extracted abroad to make imports. Calculated by Eurostat."],
    ca: ["Petjada material per habitant", "Tones de matèries primeres (minerals, metalls, combustibles i biomassa) que calen a tot el món per al que consumeix Espanya en un any, per habitant. Compta també el que es va extreure fora per fabricar el que s'importa. La calcula Eurostat."],
    gl: ["Pegada material por habitante", "Toneladas de materias primas (minerais, metais, combustibles e biomasa) que fan falta en todo o mundo para o que consome España nun ano, por habitante. Conta tamén o que se extraeu fóra para fabricar o que se importa. Calcúlaa Eurostat."],
    eu: ["Biztanleko material-aztarna", "Espainiak urtean kontsumitzen duenerako mundu osoan behar diren lehengaien tonak (mineralak, metalak, erregaiak eta biomasa), biztanleko. Inportatzen dena egiteko kanpoan atera zena ere zenbatzen du. Eurostatek kalkulatzen du."],
  },
  "reciclaje-envases": {
    en: ["Recycling rate of packaging", "Share of all packaging (paper, plastic, glass, metal and wood) placed on the market in Spain that is recycled, using the calculation method the EU requires since 2025 (targets of 65% in 2025 and 70% in 2030 for the total). Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Reciclatge dels envasos", "Part de tots els envasos (paper, plàstic, vidre, metall i fusta) que es posen al mercat a Espanya que es recicla, amb el mètode de càlcul que la UE exigeix des del 2025 (objectius del 65 % el 2025 i el 70 % el 2030 per al total). Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Reciclaxe dos envases", "Parte de todos os envases (papel, plástico, vidro, metal e madeira) que se poñen no mercado en España que se recicla, co método de cálculo que a UE esixe desde 2025 (obxectivos do 65 % en 2025 e o 70 % en 2030 para o total). Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Ontzien birziklapena", "Espainian merkaturatzen diren ontzi guztietatik (papera, plastikoa, beira, metala eta egurra) birziklatzen den zatia, EBk 2025etik eskatzen duen kalkulu-metodoarekin (guztirako helburuak: % 65 2025ean eta % 70 2030ean). Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "reciclaje-envases-papel": {
    en: ["Recycling rate of paper and cardboard packaging", "Share of paper and cardboard packaging placed on the market in Spain that is recycled, using the calculation method the EU requires since 2025 (targets of 65% in 2025 and 70% in 2030 for the total). Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Reciclatge dels envasos de paper i cartró", "Part dels envasos de paper i cartró que es posen al mercat a Espanya que es recicla, amb el mètode de càlcul que la UE exigeix des del 2025 (objectius del 65 % el 2025 i el 70 % el 2030 per al total). Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Reciclaxe dos envases de papel e cartón", "Parte dos envases de papel e cartón que se poñen no mercado en España que se recicla, co método de cálculo que a UE esixe desde 2025 (obxectivos do 65 % en 2025 e o 70 % en 2030 para o total). Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Paper eta kartoizko ontzien birziklapena", "Espainian merkaturatzen diren paper eta kartoizko ontzietatik birziklatzen den zatia, EBk 2025etik eskatzen duen kalkulu-metodoarekin (guztirako helburuak: % 65 2025ean eta % 70 2030ean). Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "reciclaje-envases-plastico": {
    en: ["Recycling rate of plastic packaging", "Share of plastic packaging placed on the market in Spain that is recycled, using the calculation method the EU requires since 2025 (targets of 65% in 2025 and 70% in 2030 for the total). Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Reciclatge dels envasos de plàstic", "Part dels envasos de plàstic que es posen al mercat a Espanya que es recicla, amb el mètode de càlcul que la UE exigeix des del 2025 (objectius del 65 % el 2025 i el 70 % el 2030 per al total). Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Reciclaxe dos envases de plástico", "Parte dos envases de plástico que se poñen no mercado en España que se recicla, co método de cálculo que a UE esixe desde 2025 (obxectivos do 65 % en 2025 e o 70 % en 2030 para o total). Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Plastikozko ontzien birziklapena", "Espainian merkaturatzen diren plastikozko ontzietatik birziklatzen den zatia, EBk 2025etik eskatzen duen kalkulu-metodoarekin (guztirako helburuak: % 65 2025ean eta % 70 2030ean). Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "reciclaje-envases-vidrio": {
    en: ["Recycling rate of glass packaging", "Share of glass packaging placed on the market in Spain that is recycled, using the calculation method the EU requires since 2025 (targets of 65% in 2025 and 70% in 2030 for the total). Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Reciclatge dels envasos de vidre", "Part dels envasos de vidre que es posen al mercat a Espanya que es recicla, amb el mètode de càlcul que la UE exigeix des del 2025 (objectius del 65 % el 2025 i el 70 % el 2030 per al total). Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Reciclaxe dos envases de vidro", "Parte dos envases de vidro que se poñen no mercado en España que se recicla, co método de cálculo que a UE esixe desde 2025 (obxectivos do 65 % en 2025 e o 70 % en 2030 para o total). Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Beirazko ontzien birziklapena", "Espainian merkaturatzen diren beirazko ontzietatik birziklatzen den zatia, EBk 2025etik eskatzen duen kalkulu-metodoarekin (guztirako helburuak: % 65 2025ean eta % 70 2030ean). Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "reciclaje-envases-metal": {
    en: ["Recycling rate of metal packaging", "Share of metal packaging (cans and others) placed on the market in Spain that is recycled, using the calculation method the EU requires since 2025 (targets of 65% in 2025 and 70% in 2030 for the total). Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Reciclatge dels envasos de metall", "Part dels envasos de metall (llaunes i altres) que es posen al mercat a Espanya que es recicla, amb el mètode de càlcul que la UE exigeix des del 2025 (objectius del 65 % el 2025 i el 70 % el 2030 per al total). Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Reciclaxe dos envases de metal", "Parte dos envases de metal (latas e demais) que se poñen no mercado en España que se recicla, co método de cálculo que a UE esixe desde 2025 (obxectivos do 65 % en 2025 e o 70 % en 2030 para o total). Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Metalezko ontzien birziklapena", "Espainian merkaturatzen diren metalezko ontzietatik (latak eta gainerakoak) birziklatzen den zatia, EBk 2025etik eskatzen duen kalkulu-metodoarekin (guztirako helburuak: % 65 2025ean eta % 70 2030ean). Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "reciclaje-envases-madera": {
    en: ["Recycling rate of wooden packaging", "Share of wooden packaging (pallets, crates) placed on the market in Spain that is recycled, using the calculation method the EU requires since 2025 (targets of 65% in 2025 and 70% in 2030 for the total). Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Reciclatge dels envasos de fusta", "Part dels envasos de fusta (palets, caixes) que es posen al mercat a Espanya que es recicla, amb el mètode de càlcul que la UE exigeix des del 2025 (objectius del 65 % el 2025 i el 70 % el 2030 per al total). Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Reciclaxe dos envases de madeira", "Parte dos envases de madeira (palés, caixas) que se poñen no mercado en España que se recicla, co método de cálculo que a UE esixe desde 2025 (obxectivos do 65 % en 2025 e o 70 % en 2030 para o total). Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Egurrezko ontzien birziklapena", "Espainian merkaturatzen diren egurrezko ontzietatik (paletak, kaxak) birziklatzen den zatia, EBk 2025etik eskatzen duen kalkulu-metodoarekin (guztirako helburuak: % 65 2025ean eta % 70 2030ean). Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "desperdicio-alimentos-hab": {
    en: ["Food waste per person", "Kilos of food wasted in total, from farm to home in a year, per person in Spain (edible and inedible parts, such as bones or peel). Calculated by Eurostat from the data Spain sends; the EU aims to halve waste from homes, shops and restaurants."],
    ca: ["Menjar que es llença per habitant", "Quilos de menjar que es llencen en total, des del camp fins a les cases en un any, per habitant d'Espanya (el que es podia menjar i el que no, com ossos o closques). Ho calcula Eurostat amb les dades que li envia Espanya; la UE vol reduir a la meitat el malbaratament de les cases, botigues i restaurants."],
    gl: ["Comida que se tira por habitante", "Quilos de comida que se tiran en total, desde o campo ata as casas nun ano, por habitante de España (o que se podía comer e o que non, como ósos ou cascas). Calcúlao Eurostat cos datos que lle envía España; a UE quere reducir á metade o desperdicio das casas, tendas e restaurantes."],
    eu: ["Biztanleko botatzen den janaria", "Urtean guztira, landatik etxeetaraino botatzen den janari-kiloak, Espainiako biztanleko (jan zitekeena eta ez, hezurrak edo azalak adibidez). Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin; EBk etxe, denda eta jatetxeetako xahutzea erdira jaitsi nahi du."],
  },
  "desperdicio-alimentos-hab-hogares": {
    en: ["Food wasted by households", "Kilos of food wasted by households in a year, per person in Spain (edible and inedible parts, such as bones or peel). Calculated by Eurostat from the data Spain sends; the EU aims to halve waste from homes, shops and restaurants."],
    ca: ["Menjar que es llença a les llars", "Quilos de menjar que es llencen a les llars en un any, per habitant d'Espanya (el que es podia menjar i el que no, com ossos o closques). Ho calcula Eurostat amb les dades que li envia Espanya; la UE vol reduir a la meitat el malbaratament de les cases, botigues i restaurants."],
    gl: ["Comida que se tira nos fogares", "Quilos de comida que se tiran nos fogares nun ano, por habitante de España (o que se podía comer e o que non, como ósos ou cascas). Calcúlao Eurostat cos datos que lle envía España; a UE quere reducir á metade o desperdicio das casas, tendas e restaurantes."],
    eu: ["Etxeetan botatzen den janaria", "Urtean etxeetan botatzen den janari-kiloak, Espainiako biztanleko (jan zitekeena eta ez, hezurrak edo azalak adibidez). Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin; EBk etxe, denda eta jatetxeetako xahutzea erdira jaitsi nahi du."],
  },
  "desperdicio-alimentos-hab-restaurantes": {
    en: ["Food wasted by restaurants and food services", "Kilos of food wasted by restaurants, bars and canteens in a year, per person in Spain (edible and inedible parts, such as bones or peel). Calculated by Eurostat from the data Spain sends; the EU aims to halve waste from homes, shops and restaurants."],
    ca: ["Menjar que es llença a restaurants i menjadors", "Quilos de menjar que es llencen a restaurants, bars i menjadors en un any, per habitant d'Espanya (el que es podia menjar i el que no, com ossos o closques). Ho calcula Eurostat amb les dades que li envia Espanya; la UE vol reduir a la meitat el malbaratament de les cases, botigues i restaurants."],
    gl: ["Comida que se tira en restaurantes e comedores", "Quilos de comida que se tiran en restaurantes, bares e comedores nun ano, por habitante de España (o que se podía comer e o que non, como ósos ou cascas). Calcúlao Eurostat cos datos que lle envía España; a UE quere reducir á metade o desperdicio das casas, tendas e restaurantes."],
    eu: ["Jatetxe eta jantokietan botatzen den janaria", "Urtean jatetxe, taberna eta jantokietan botatzen den janari-kiloak, Espainiako biztanleko (jan zitekeena eta ez, hezurrak edo azalak adibidez). Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin; EBk etxe, denda eta jatetxeetako xahutzea erdira jaitsi nahi du."],
  },
  "desperdicio-alimentos-hab-comercio": {
    en: ["Food wasted by shops and supermarkets", "Kilos of food wasted by shops, supermarkets and distribution in a year, per person in Spain (edible and inedible parts, such as bones or peel). Calculated by Eurostat from the data Spain sends; the EU aims to halve waste from homes, shops and restaurants."],
    ca: ["Menjar que es llença a botigues i supermercats", "Quilos de menjar que es llencen a botigues, supermercats i la distribució en un any, per habitant d'Espanya (el que es podia menjar i el que no, com ossos o closques). Ho calcula Eurostat amb les dades que li envia Espanya; la UE vol reduir a la meitat el malbaratament de les cases, botigues i restaurants."],
    gl: ["Comida que se tira en tendas e supermercados", "Quilos de comida que se tiran en tendas, supermercados e a distribución nun ano, por habitante de España (o que se podía comer e o que non, como ósos ou cascas). Calcúlao Eurostat cos datos que lle envía España; a UE quere reducir á metade o desperdicio das casas, tendas e restaurantes."],
    eu: ["Denda eta supermerkatuetan botatzen den janaria", "Urtean denda, supermerkatu eta banaketan botatzen den janari-kiloak, Espainiako biztanleko (jan zitekeena eta ez, hezurrak edo azalak adibidez). Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin; EBk etxe, denda eta jatetxeetako xahutzea erdira jaitsi nahi du."],
  },
  "desperdicio-alimentos-hab-industria": {
    en: ["Food wasted by the food industry", "Kilos of food wasted by the food and drink industry in a year, per person in Spain (edible and inedible parts, such as bones or peel). Calculated by Eurostat from the data Spain sends; the EU aims to halve waste from homes, shops and restaurants."],
    ca: ["Menjar que es llença a la indústria alimentària", "Quilos de menjar que es llencen a la indústria de l'alimentació i les begudes en un any, per habitant d'Espanya (el que es podia menjar i el que no, com ossos o closques). Ho calcula Eurostat amb les dades que li envia Espanya; la UE vol reduir a la meitat el malbaratament de les cases, botigues i restaurants."],
    gl: ["Comida que se tira na industria alimentaria", "Quilos de comida que se tiran na industria da alimentación e as bebidas nun ano, por habitante de España (o que se podía comer e o que non, como ósos ou cascas). Calcúlao Eurostat cos datos que lle envía España; a UE quere reducir á metade o desperdicio das casas, tendas e restaurantes."],
    eu: ["Elikagaien industrian botatzen den janaria", "Urtean elikagai- eta edari-industrian botatzen den janari-kiloak, Espainiako biztanleko (jan zitekeena eta ez, hezurrak edo azalak adibidez). Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin; EBk etxe, denda eta jatetxeetako xahutzea erdira jaitsi nahi du."],
  },
  "desperdicio-alimentos-hab-campo": {
    en: ["Food wasted in farming and fishing", "Kilos of food wasted in farming, livestock and fishing in a year, per person in Spain (edible and inedible parts, such as bones or peel). Calculated by Eurostat from the data Spain sends; the EU aims to halve waste from homes, shops and restaurants."],
    ca: ["Menjar que es llença al camp i la pesca", "Quilos de menjar que es llencen al camp, la ramaderia i la pesca en un any, per habitant d'Espanya (el que es podia menjar i el que no, com ossos o closques). Ho calcula Eurostat amb les dades que li envia Espanya; la UE vol reduir a la meitat el malbaratament de les cases, botigues i restaurants."],
    gl: ["Comida que se tira no campo e a pesca", "Quilos de comida que se tiran no campo, a gandaría e a pesca nun ano, por habitante de España (o que se podía comer e o que non, como ósos ou cascas). Calcúlao Eurostat cos datos que lle envía España; a UE quere reducir á metade o desperdicio das casas, tendas e restaurantes."],
    eu: ["Landan eta arrantzan botatzen den janaria", "Urtean nekazaritzan, abeltzaintzan eta arrantzan botatzen den janari-kiloak, Espainiako biztanleko (jan zitekeena eta ez, hezurrak edo azalak adibidez). Eurostatek kalkulatzen du Espainiak bidaltzen dizkion datuekin; EBk etxe, denda eta jatetxeetako xahutzea erdira jaitsi nahi du."],
  },
  "amoniaco-agricultura": {
    en: ["Ammonia emissions from agriculture", "Kilos of ammonia emitted by livestock and fertilisers per hectare of farmland in a year. Ammonia pollutes air and water. Calculated by Eurostat from the emissions inventory sent by the Ministry for the Ecological Transition."],
    ca: ["Amoníac que emet el camp", "Quilos d'amoníac que emeten la ramaderia i els adobs per cada hectàrea de terra de conreu en un any. L'amoníac embruta l'aire i l'aigua. Ho calcula Eurostat amb l'inventari d'emissions que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Amoníaco que emite o campo", "Quilos de amoníaco que emiten a gandaría e os abonos por cada hectárea de terra de cultivo nun ano. O amoníaco ensucia o aire e a auga. Calcúlao Eurostat co inventario de emisións que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Nekazaritzak isurtzen duen amoniakoa", "Abeltzaintzak eta ongarriek laborantza-lurreko hektarea bakoitzeko urtean isurtzen duten amoniako-kiloak. Amoniakoak airea eta ura zikintzen ditu. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion isurien inbentarioarekin."],
  },
  "co2-coches-nuevos": {
    en: ["CO₂ per kilometre of new cars", "Average grams of CO₂ per kilometre emitted by new passenger cars registered in Spain in the year, according to type approval. Compiled by the European Environment Agency and published by Eurostat."],
    ca: ["CO₂ per quilòmetre dels cotxes nous", "Grams de CO₂ que emet de mitjana per quilòmetre un turisme nou matriculat l'any a Espanya, segons l'homologació del fabricant. Ho recull l'Agència Europea de Medi Ambient i ho publica Eurostat."],
    gl: ["CO₂ por quilómetro dos coches novos", "Gramos de CO₂ que emite de media por quilómetro un turismo novo matriculado no ano en España, segundo a homologación do fabricante. Recólleo a Axencia Europea de Medio Ambiente e publícao Eurostat."],
    eu: ["Auto berrien kilometroko CO₂", "Urtean Espainian matrikulatutako turismo berri batek batez beste kilometroko isurtzen dituen CO₂ gramoak, fabrikatzailearen homologazioaren arabera. Ingurumenaren Europako Agentziak biltzen du eta Eurostatek argitaratzen du."],
  },
  "aguas-bano-costa-excelentes-pct": {
    en: ["Coastal bathing waters of excellent quality", "Share of Spain's coastal bathing sites with excellent water quality in the season, based on the tests the Ministry of Health sends to the European Environment Agency. Published by Eurostat."],
    ca: ["Platges amb aigües de bany excel·lents", "Part de les zones de bany de mar a Espanya amb aigua de qualitat excel·lent a la temporada, segons les anàlisis que envia el Ministeri de Sanitat a l'Agència Europea de Medi Ambient. Ho publica Eurostat."],
    gl: ["Praias con augas de baño excelentes", "Parte das zonas de baño do mar en España cuxa auga ten calidade excelente na tempada, segundo as análises que envía o Ministerio de Sanidade á Axencia Europea de Medio Ambiente. Publícao Eurostat."],
    eu: ["Bainu-ur bikainak dituzten hondartzak", "Espainiako itsasoko bainu-guneetatik denboraldian ur bikaina dutenen zatia, Osasun Ministerioak Ingurumenaren Europako Agentziari bidaltzen dizkion analisien arabera. Eurostatek argitaratzen du."],
  },
  "aguas-bano-interior-excelentes-pct": {
    en: ["Inland bathing waters of excellent quality", "Share of Spain's river, lake and reservoir bathing sites with excellent water quality in the season, based on the tests the Ministry of Health sends to the European Environment Agency. Published by Eurostat."],
    ca: ["Rius i embassaments amb aigües de bany excel·lents", "Part de les zones de bany de rius, llacs i embassaments d'Espanya amb aigua de qualitat excel·lent a la temporada, segons les anàlisis que envia el Ministeri de Sanitat a l'Agència Europea de Medi Ambient. Ho publica Eurostat."],
    gl: ["Ríos e encoros con augas de baño excelentes", "Parte das zonas de baño de ríos, lagos e encoros de España cuxa auga ten calidade excelente na tempada, segundo as análises que envía o Ministerio de Sanidade á Axencia Europea de Medio Ambiente. Publícao Eurostat."],
    eu: ["Bainu-ur bikainak dituzten ibai eta urtegiak", "Espainiako ibai, laku eta urtegietako bainu-guneetatik denboraldian ur bikaina dutenen zatia, Osasun Ministerioak Ingurumenaren Europako Agentziari bidaltzen dizkion analisien arabera. Eurostatek argitaratzen du."],
  },
  "sequia-ecosistemas-pct": {
    en: ["Area of ecosystems hit by drought", "Share of Spain's land area where drought clearly reduced vegetation growth during the year, measured by satellite. Calculated by the European Environment Agency and published by Eurostat."],
    ca: ["Territori amb ecosistemes danyats per la sequera", "Part de la superfície d'Espanya en què la sequera ha reduït clarament el creixement de la vegetació l'any, mesurat per satèl·lit. Ho calcula l'Agència Europea de Medi Ambient i ho publica Eurostat."],
    gl: ["Territorio con ecosistemas danados pola seca", "Parte da superficie de España na que a seca reduciu claramente o crecemento da vexetación no ano, medido por satélite. Calcúlao a Axencia Europea de Medio Ambiente e publícao Eurostat."],
    eu: ["Lehorteak kaltetutako ekosistemak dituen lurraldea", "Espainiako azaleratik lehorteak urtean landarediaren hazkundea argi murriztu duen zatia, satelitez neurtuta. Ingurumenaren Europako Agentziak kalkulatzen du eta Eurostatek argitaratzen du."],
  },
  "muertes-contaminacion-pm25": {
    en: ["Premature deaths from fine particulate matter", "Deaths brought forward in a year that are attributed to breathing fine particles (PM2.5) above the level recommended by the World Health Organization. An estimate by the European Environment Agency, published by Eurostat."],
    ca: ["Morts prematures per les partícules fines de l'aire", "Morts abans d'hora que s'atribueixen en un any a respirar partícules fines (PM2,5) per sobre del nivell que recomana l'Organització Mundial de la Salut. És una estimació de l'Agència Europea de Medi Ambient; ho publica Eurostat."],
    gl: ["Mortes prematuras polas partículas finas do aire", "Mortes antes de tempo que se atribúen nun ano a respirar partículas finas (PM2,5) por riba do nivel que recomenda a Organización Mundial da Saúde. É unha estimación da Axencia Europea de Medio Ambiente; publícao Eurostat."],
    eu: ["Aireko partikula finek eragindako heriotza goiztiarrak", "Osasunaren Mundu Erakundeak gomendatzen duen mailatik gora partikula finak (PM2,5) arnasteari urtean egozten zaizkion heriotza goiztiarrak. Ingurumenaren Europako Agentziaren estimazioa da; Eurostatek argitaratzen du."],
  },
  "muertes-contaminacion-pm25-100mil": {
    en: ["Premature deaths from fine particulate matter per 100,000 people", "Deaths brought forward by fine particles (PM2.5) in a year per 100,000 people. An estimate by the European Environment Agency, published by Eurostat."],
    ca: ["Morts prematures per les partícules fines de l'aire per 100.000 habitants", "Morts abans d'hora atribuïdes a les partícules fines (PM2,5) en un any per cada 100.000 habitants. És una estimació de l'Agència Europea de Medi Ambient; ho publica Eurostat."],
    gl: ["Mortes prematuras polas partículas finas do aire por 100.000 habitantes", "Mortes antes de tempo atribuídas ás partículas finas (PM2,5) nun ano por cada 100.000 habitantes. É unha estimación da Axencia Europea de Medio Ambiente; publícao Eurostat."],
    eu: ["Aireko partikula finek eragindako heriotza goiztiarrak 100.000 biztanleko", "Partikula finei (PM2,5) urtean egotzitako heriotza goiztiarrak 100.000 biztanleko. Ingurumenaren Europako Agentziaren estimazioa da; Eurostatek argitaratzen du."],
  },
  "energia-hogares-habitante": {
    en: ["Household energy consumption per person", "Energy used by homes in a year (heating, hot water, cooking, lighting and appliances) divided by the population, in kilograms of oil equivalent. Cars are not included. Calculated by Eurostat from the energy balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia que consumeixen les llars per habitant", "Energia que gasten les cases en un any (calefacció, aigua calenta, cuina, llum i aparells) dividida entre els habitants, en quilos equivalents de petroli. No compta el cotxe. Ho calcula Eurostat amb el balanç energètic que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Enerxía que consomen os fogares por habitante", "Enerxía que gastan as casas nun ano (calefacción, auga quente, cociña, luz e aparellos) dividida entre os habitantes, en quilos equivalentes de petróleo. Non conta o coche. Calcúlao Eurostat co balance enerxético que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeek biztanleko kontsumitzen duten energia", "Etxeek urtean gastatzen duten energia (berokuntza, ur beroa, sukaldea, argia eta aparatuak) biztanle kopuruaz zatituta, petrolio baliokidearen kilotan. Autoa ez da sartzen. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion balantze energetikoarekin."],
  },
  "huella-consumo": {
    en: ["Consumption footprint", "Environmental damage from everything an average person consumes in a year (food, housing, transport, appliances, clothing), compared with what the planet can bear per person: 1 is the limit. It adds up 16 impacts such as climate, water and land. Calculated by the European Commission's Joint Research Centre; published by Eurostat."],
    ca: ["Petjada ambiental del consum", "Dany al medi ambient de tot el que consumeix un habitant mitjà en un any (menjar, casa, transport, aparells, roba), comparat amb el que el planeta pot aguantar per persona: 1 és el límit. Suma 16 efectes, com el clima, l'aigua o la terra. Ho calcula el Centre Comú de Recerca de la Comissió Europea; ho publica Eurostat."],
    gl: ["Pegada ambiental do consumo", "Dano ao medio ambiente de todo o que consome un habitante medio nun ano (comida, casa, transporte, aparellos, roupa), comparado co que o planeta pode aguantar por persoa: 1 é o límite. Suma 16 efectos, como o clima, a auga ou a terra. Calcúlao o Centro Común de Investigación da Comisión Europea; publícao Eurostat."],
    eu: ["Kontsumoaren aztarna ekologikoa", "Batez besteko biztanle batek urtean kontsumitzen duen guztiak (janaria, etxea, garraioa, aparatuak, arropa) ingurumenari egiten dion kaltea, planetak pertsonako jasan dezakeenarekin alderatuta: 1 da muga. 16 eragin batzen ditu, hala nola klima, ura edo lurra. Europako Batzordearen Ikerketa Zentro Bateratuak kalkulatzen du; Eurostatek argitaratzen du."],
  },
  "riesgo-plaguicidas": {
    en: ["Risk of chemical pesticides sold", "Index of how much chemical pesticide is sold in Spain and how hazardous it is, with the 2015-2017 average set to 100. It is the EU's harmonised risk indicator; calculated by Eurostat from the pesticide sales sent by the Ministry of Agriculture."],
    ca: ["Risc dels plaguicides que es venen", "Índex que mesura quants plaguicides químics es venen a Espanya i com són de perillosos, amb la mitjana del 2015 al 2017 igual a 100. És l'indicador de risc harmonitzat de la UE; el calcula Eurostat amb les vendes de fitosanitaris que li envia el Ministeri d'Agricultura."],
    gl: ["Risco dos praguicidas que se venden", "Índice que mide cantos praguicidas químicos se venden en España e o perigosos que son, coa media de 2015 a 2017 igual a 100. É o indicador de risco harmonizado da UE; calcúlao Eurostat coas vendas de fitosanitarios que lle envía o Ministerio de Agricultura."],
    eu: ["Saltzen diren pestiziden arriskua", "Espainian zenbat pestizida kimiko saltzen diren eta zein arriskutsuak diren neurtzen duen indizea, 2015etik 2017rako batez bestekoa 100 izanik. EBko arrisku-adierazle harmonizatua da; Eurostatek kalkulatzen du Nekazaritza Ministerioak bidaltzen dizkion produktu fitosanitarioen salmentekin."],
  },
  "plaguicidas-rios-pct": {
    en: ["River monitoring sites with pesticides above the limit", "Share of Spain's river and lake monitoring sites where at least one pesticide exceeds the environmental quality limit in the year. Compiled by the European Environment Agency from the river basin authorities' data; published by Eurostat."],
    ca: ["Rius amb plaguicides per sobre del límit", "Part dels punts de control de rius i llacs d'Espanya on almenys un plaguicida supera el límit de qualitat ambiental l'any. Ho recull l'Agència Europea de Medi Ambient amb les dades de les confederacions hidrogràfiques; ho publica Eurostat."],
    gl: ["Ríos con praguicidas por riba do límite", "Parte dos puntos de control de ríos e lagos de España onde polo menos un praguicida supera o límite de calidade ambiental no ano. Recólleo a Axencia Europea de Medio Ambiente cos datos das confederacións hidrográficas; publícao Eurostat."],
    eu: ["Muga gainditzen duten pestizidak dituzten ibaiak", "Espainiako ibai eta lakuetako kontrol-puntuetatik gutxienez pestizida batek urtean ingurumen-kalitatearen muga gainditzen duen zatia. Ingurumenaren Europako Agentziak biltzen du konfederazio hidrografikoen datuekin; Eurostatek argitaratzen du."],
  },
  "nitratos-aguas-subterraneas": {
    en: ["Nitrate in groundwater", "Average nitrate concentration in Spain's aquifers, in milligrams per litre. It comes mainly from fertilisers and manure; above 50 the water is unfit to drink. Compiled by the European Environment Agency from the river basin authorities' data; published by Eurostat."],
    ca: ["Nitrats a les aigües subterrànies", "Concentració mitjana de nitrats als aqüífers d'Espanya, en mil·ligrams per litre. Venen sobretot dels adobs i els purins; per sobre de 50 l'aigua no és apta per beure. Ho recull l'Agència Europea de Medi Ambient amb les dades de les confederacions hidrogràfiques; ho publica Eurostat."],
    gl: ["Nitratos nas augas subterráneas", "Concentración media de nitratos nos acuíferos de España, en miligramos por litro. Veñen sobre todo dos abonos e os xurros; por riba de 50 a auga non é apta para beber. Recólleo a Axencia Europea de Medio Ambiente cos datos das confederacións hidrográficas; publícao Eurostat."],
    eu: ["Nitratoak lurpeko uretan", "Espainiako akuiferoetako nitratoen batez besteko kontzentrazioa, miligramotan litroko. Batez ere ongarrietatik eta mindietatik datoz; 50etik gora ura ez da edateko modukoa. Ingurumenaren Europako Agentziak biltzen du konfederazio hidrografikoen datuekin; Eurostatek argitaratzen du."],
  },
  "dbo-rios": {
    en: ["Biochemical oxygen demand in rivers", "Average biochemical oxygen demand in Spain's rivers: the oxygen bacteria use over five days to break down organic matter in the water, mostly from urban and livestock discharges. The higher it is, the dirtier the water. Compiled by the European Environment Agency; published by Eurostat."],
    ca: ["Matèria orgànica als rius (DBO5)", "Demanda biològica d'oxigen mitjana dels rius d'Espanya: l'oxigen que gasten els bacteris en cinc dies per descompondre la matèria orgànica de l'aigua, sobretot d'abocaments urbans i ramaders. Com més alta, més bruta. Ho recull l'Agència Europea de Medi Ambient; ho publica Eurostat."],
    gl: ["Materia orgánica nos ríos (DBO5)", "Demanda biolóxica de osíxeno media dos ríos de España: o osíxeno que gastan as bacterias en cinco días para descompoñer a materia orgánica da auga, sobre todo de verteduras urbanas e gandeiras. Canto máis alta, máis sucia. Recólleo a Axencia Europea de Medio Ambiente; publícao Eurostat."],
    eu: ["Materia organikoa ibaietan (DBO5)", "Espainiako ibaien batez besteko oxigeno-eskari biologikoa: bakterioek bost egunetan uretako materia organikoa deskonposatzeko gastatzen duten oxigenoa, batez ere hiri- eta abeltzaintza-isurietatik. Zenbat eta handiagoa, orduan eta zikinagoa. Ingurumenaren Europako Agentziak biltzen du; Eurostatek argitaratzen du."],
  },
  "fosfatos-rios": {
    en: ["Phosphate in rivers", "Average phosphate concentration in Spain's rivers, in milligrams per litre. It comes from sewage, detergents and fertilisers; too much fills the water with algae and strips its oxygen. Compiled by the European Environment Agency; published by Eurostat."],
    ca: ["Fosfats als rius", "Concentració mitjana de fosfats als rius d'Espanya, en mil·ligrams per litre. Venen d'aigües residuals, detergents i adobs, i en excés omplen l'aigua d'algues i li treuen l'oxigen. Ho recull l'Agència Europea de Medi Ambient; ho publica Eurostat."],
    gl: ["Fosfatos nos ríos", "Concentración media de fosfatos nos ríos de España, en miligramos por litro. Veñen de augas residuais, deterxentes e abonos, e en exceso enchen a auga de algas e quítanlle o osíxeno. Recólleo a Axencia Europea de Medio Ambiente; publícao Eurostat."],
    eu: ["Fosfatoak ibaietan", "Espainiako ibaietako fosfatoen batez besteko kontzentrazioa, miligramotan litroko. Hondakin-uretatik, detergenteetatik eta ongarrietatik datoz, eta gehiegi badago ura algaz betetzen da eta oxigenoa galtzen du. Ingurumenaren Europako Agentziak biltzen du; Eurostatek argitaratzen du."],
  },
  "depuracion-aguas-pct": {
    en: ["Population connected to wastewater treatment", "Share of the population whose wastewater receives at least secondary (biological) treatment before returning to rivers and the sea. Calculated by Eurostat from the joint water questionnaire sent by the Ministry for the Ecological Transition."],
    ca: ["Població amb depuració d'aigües residuals", "Part de la població les aigües residuals de la qual passen almenys per un tractament secundari (biològic) abans de tornar a rius i mars. Ho calcula Eurostat amb el qüestionari comú sobre l'aigua que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Poboación con depuración de augas residuais", "Parte da poboación cuxas augas residuais pasan polo menos por un tratamento secundario (biolóxico) antes de volver a ríos e mares. Calcúlao Eurostat co cuestionario común sobre a auga que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Hondakin-uren araztegia duen biztanleria", "Hondakin-urek ibaietara eta itsasoetara itzuli aurretik gutxienez bigarren mailako tratamendu bat (biologikoa) jasotzen duten biztanleen zatia. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dion urari buruzko galdetegi bateratuarekin."],
  },
  "superficie-forestal-pct": {
    en: ["Forest area", "Share of Spain's land covered by forest, using the common FAO definition (over half a hectare with trees taller than five metres covering at least 10% of the ground). Published by Eurostat from the data Spain reports."],
    ca: ["Superfície coberta de bosc", "Part del territori d'Espanya coberta de bosc, amb la definició comuna de la FAO (més de mitja hectàrea amb arbres de més de cinc metres que cobreixen almenys el 10 % del sòl). Ho publica Eurostat amb les dades que envia Espanya."],
    gl: ["Superficie cuberta de bosque", "Parte do territorio de España cuberta por bosque, coa definición común da FAO (máis de media hectárea con árbores de máis de cinco metros que cobren polo menos o 10 % do chan). Publícao Eurostat cos datos que envía España."],
    eu: ["Basoz estalitako azalera", "Espainiako lurraldetik basoz estalitako zatia, FAOren definizio komunarekin (hektarea erdi baino gehiago, lurzoruaren % 10 gutxienez estaltzen duten bost metrotik gorako zuhaitzekin). Eurostatek argitaratzen du Espainiak bidaltzen dituen datuekin."],
  },
  "residuos-peligrosos-habitante": {
    en: ["Hazardous waste per person", "Kilos of hazardous waste (used oils, solvents, batteries, chemical or medical waste) generated in a year by all economic activities and households, per person."],
    ca: ["Residus perillosos per habitant", "Quilos de residus perillosos (olis usats, dissolvents, bateries, restes químiques o sanitàries) que generen en un any totes les activitats econòmiques i les llars, per cada habitant."],
    gl: ["Residuos perigosos por habitante", "Quilos de residuos perigosos (aceites usados, disolventes, baterías, restos químicos ou sanitarios) que xeran nun ano todas as actividades económicas e os fogares, por cada habitante."],
    eu: ["Hondakin arriskutsuak biztanleko", "Jarduera ekonomiko guztiek eta etxeek urtean sortzen dituzten hondakin arriskutsuen kiloak (olio erabiliak, disolbatzaileak, bateriak, hondakin kimikoak edo sanitarioak), biztanleko."],
  },
  "precio-luz-hogares-energia": {
    en: ["Household electricity price: energy and supply", "Part of the price a household pays per kWh that goes to the energy itself and the supplier's margin. Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de la llum de les llars: l'energia i la comercialització", "Part del preu que paga una llar per cada kWh que correspon a l'energia i al marge de la comercialitzadora. Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo da luz dos fogares: a enerxía e a comercialización", "Parte do prezo que paga un fogar por cada kWh que corresponde á enerxía e á marxe da comercializadora. Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen argiaren prezioa: energia eta merkaturatzea", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, energiari eta merkaturatzailearen marjinari dagokiona. Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "precio-luz-hogares-redes": {
    en: ["Household electricity price: network costs", "Part of the price a household pays per kWh that pays for the transmission and distribution networks (tolls). Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de la llum de les llars: les xarxes", "Part del preu que paga una llar per cada kWh que va a pagar les xarxes de transport i distribució (peatges). Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo da luz dos fogares: as redes", "Parte do prezo que paga un fogar por cada kWh que vai pagar as redes de transporte e distribución (peaxes). Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen argiaren prezioa: sareak", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, garraio- eta banaketa-sareak (bidesariak) ordaintzeko. Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "precio-luz-hogares-impuestos": {
    en: ["Household electricity price: taxes, levies and charges", "Part of the price a household pays per kWh that is taxes and charges: VAT, excise duty, system charges and others. Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de la llum de les llars: impostos i càrrecs", "Part del preu que paga una llar per cada kWh que són impostos i càrrecs: IVA, impost especial, càrrecs del sistema i altres. Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo da luz dos fogares: impostos e cargos", "Parte do prezo que paga un fogar por cada kWh que son impostos e cargos: IVE, imposto especial, cargos do sistema e outros. Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen argiaren prezioa: zergak eta kargak", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, zergak eta kargak direnak: BEZa, zerga berezia, sistemaren kargak eta beste batzuk. Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "precio-luz-hogares-iva": {
    en: ["Household electricity price: VAT", "Part of the price a household pays per kWh that is VAT (included in taxes and charges). Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de la llum de les llars: l'IVA", "Part del preu que paga una llar per cada kWh que és IVA (inclosa en els impostos i càrrecs). Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo da luz dos fogares: o IVE", "Parte do prezo que paga un fogar por cada kWh que é IVE (incluída nos impostos e cargos). Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen argiaren prezioa: BEZa", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, BEZa dena (zerga eta karga barruan). Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "precio-gas-hogares-energia": {
    en: ["Household natural gas price: energy and supply", "Part of the price a household pays per kWh that goes to the energy itself and the supplier's margin. Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de el gas natural de les llars: l'energia i la comercialització", "Part del preu que paga una llar per cada kWh que correspon a l'energia i al marge de la comercialitzadora. Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo do gas natural dos fogares: a enerxía e a comercialización", "Parte do prezo que paga un fogar por cada kWh que corresponde á enerxía e á marxe da comercializadora. Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen gas naturalaren prezioa: energia eta merkaturatzea", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, energiari eta merkaturatzailearen marjinari dagokiona. Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "precio-gas-hogares-redes": {
    en: ["Household natural gas price: network costs", "Part of the price a household pays per kWh that pays for the transmission and distribution networks (tolls). Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de el gas natural de les llars: les xarxes", "Part del preu que paga una llar per cada kWh que va a pagar les xarxes de transport i distribució (peatges). Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo do gas natural dos fogares: as redes", "Parte do prezo que paga un fogar por cada kWh que vai pagar as redes de transporte e distribución (peaxes). Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen gas naturalaren prezioa: sareak", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, garraio- eta banaketa-sareak (bidesariak) ordaintzeko. Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "precio-gas-hogares-impuestos": {
    en: ["Household natural gas price: taxes, levies and charges", "Part of the price a household pays per kWh that is taxes and charges: VAT, excise duty, system charges and others. Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de el gas natural de les llars: impostos i càrrecs", "Part del preu que paga una llar per cada kWh que són impostos i càrrecs: IVA, impost especial, càrrecs del sistema i altres. Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo do gas natural dos fogares: impostos e cargos", "Parte do prezo que paga un fogar por cada kWh que son impostos e cargos: IVE, imposto especial, cargos do sistema e outros. Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen gas naturalaren prezioa: zergak eta kargak", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, zergak eta kargak direnak: BEZa, zerga berezia, sistemaren kargak eta beste batzuk. Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "precio-gas-hogares-iva": {
    en: ["Household natural gas price: VAT", "Part of the price a household pays per kWh that is VAT (included in taxes and charges). Average across all consumption bands in the year, in euros per kWh. Calculated by Eurostat from data sent by the Ministry for the Ecological Transition."],
    ca: ["Preu de el gas natural de les llars: l'IVA", "Part del preu que paga una llar per cada kWh que és IVA (inclosa en els impostos i càrrecs). Mitjana de tots els trams de consum l'any, en euros per kWh. Ho calcula Eurostat amb les dades que li envia el Ministeri per a la Transició Ecològica."],
    gl: ["Prezo do gas natural dos fogares: o IVE", "Parte do prezo que paga un fogar por cada kWh que é IVE (incluída nos impostos e cargos). Media de todos os tramos de consumo no ano, en euros por kWh. Calcúlao Eurostat cos datos que lle envía o Ministerio para a Transición Ecolóxica."],
    eu: ["Etxeen gas naturalaren prezioa: BEZa", "Etxe batek kWh bakoitzeko ordaintzen duen prezioaren zatia, BEZa dena (zerga eta karga barruan). Urteko kontsumo-tarte guztien batez bestekoa, eurotan kWh-ko. Eurostatek kalkulatzen du Trantsizio Ekologikorako Ministerioak bidaltzen dizkion datuekin."],
  },
  "renovables-calefaccion": {
    en: ["Renewable energy in heating and cooling", "Share of energy used to heat and cool buildings and industry that comes from renewable sources (biomass, heat pumps, solar thermal). Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia renovable a la calefacció i la refrigeració", "Part de l'energia que s'utilitza per escalfar i refredar edificis i indústries que ve de fonts renovables (biomassa, bombes de calor, solar tèrmica). Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Enerxía renovable na calefacción e a refrixeración", "Parte da enerxía que se usa para quentar e arrefriar edificios e industrias que vén de fontes renovables (biomasa, bombas de calor, solar térmica). Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Energia berriztagarria berokuntzan eta hozkuntzan", "Eraikinak eta industriak berotzeko eta hozteko erabiltzen den energiatik iturri berriztagarrietatik datorren zatia (biomasa, bero-ponpak, eguzki-energia termikoa). Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "combustibles-fosiles-pct": {
    en: ["Share of fossil fuels in energy supply", "Share of all energy available in Spain that comes from fossil fuels: oil, natural gas and coal. Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Pes del petroli, el gas i el carbó en l'energia", "Part de tota l'energia disponible a Espanya que ve de combustibles fòssils: petroli, gas natural i carbó. Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Peso do petróleo, o gas e o carbón na enerxía", "Parte de toda a enerxía dispoñible en España que vén de combustibles fósiles: petróleo, gas natural e carbón. Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Petrolioaren, gasaren eta ikatzaren pisua energian", "Espainian erabilgarri dagoen energia guztitik erregai fosiletatik datorren zatia: petrolioa, gas naturala eta ikatza. Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "autoabastecimiento-energetico-pct": {
    en: ["Energy self-reliance", "Energy produced in Spain (renewables, nuclear and the little domestic extraction) as a percentage of all energy used. Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Energia que produeix Espanya sobre la que fa servir", "Energia produïda a Espanya (renovables, nuclear i la poca extracció pròpia) en percentatge de tota l'energia que es fa servir. Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Enerxía que produce España sobre a que usa", "Enerxía producida en España (renovables, nuclear e a pouca extracción propia) en porcentaxe de toda a enerxía que se usa. Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Espainiak ekoizten duen energia erabiltzen duenaren aldean", "Espainian ekoitzitako energia (berriztagarriak, nuklearra eta bertako erauzketa txikia), erabiltzen den energia osoaren ehunekotan. Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "electrificacion-pct": {
    en: ["Rate of electrification", "Share of all final energy consumed (excluding the energy sector) that is electricity. Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Electrificació del consum d'energia", "Part de tota l'energia que es consumeix (sense comptar el sector energètic) que és electricitat. Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Electrificación do consumo de enerxía", "Parte de toda a enerxía que se consome (sen contar o sector enerxético) que é electricidade. Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Energia-kontsumoaren elektrifikazioa", "Kontsumitzen den energia osotik (energia-sektorea kontatu gabe) elektrizitatea den zatia. Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "electrificacion-hogares-pct": {
    en: ["Rate of electrification in households", "Share of household energy consumption that is electricity. Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Electrificació del consum d'energia de les llars", "Part de l'energia que consumeixen les llars que és electricitat. Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Electrificación do consumo de enerxía dos fogares", "Parte de a enerxía que consomen os fogares que é electricidade. Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Etxeetako energia-kontsumoaren elektrifikazioa", "Etxeek kontsumitzen duten energiatik elektrizitatea den zatia. Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "electrificacion-industria-pct": {
    en: ["Rate of electrification in industry", "Share of industrial energy consumption that is electricity. Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Electrificació del consum d'energia de la indústria", "Part de l'energia que consumeix la indústria que és electricitat. Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Electrificación do consumo de enerxía da industria", "Parte de a enerxía que consome a industria que é electricidade. Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Industriaren energia-kontsumoaren elektrifikazioa", "Industriak kontsumitzen duen energiatik elektrizitatea den zatia. Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "electrificacion-transporte-pct": {
    en: ["Rate of electrification in transport", "Share of transport energy consumption that is electricity. Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Electrificació del transport", "Part de l'energia que consumeix el transport que és electricitat. Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Electrificación do transporte", "Parte de a enerxía que consome o transporte que é electricidade. Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Garraioaren elektrifikazioa", "Garraioak kontsumitzen duen energiatik elektrizitatea den zatia. Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "superficie-solar-termica": {
    en: ["Solar thermal collector surface", "Square metres of solar collectors that heat water in homes, hotels, pools and factories (not photovoltaic panels that produce electricity). Calculated by Eurostat with its common method (energy balances and SHARES) from the balance sent by the Ministry for the Ecological Transition."],
    ca: ["Superfície de plaques solars tèrmiques", "Metres quadrats de captadors solars que escalfen aigua en cases, hotels, piscines i fàbriques (no les plaques fotovoltaiques que donen electricitat). Ho calcula Eurostat amb el seu mètode comú (balanços energètics i SHARES) a partir del balanç que li envia el MITECO."],
    gl: ["Superficie de placas solares térmicas", "Metros cadrados de captadores solares que quentan auga en casas, hoteis, piscinas e fábricas (non as placas fotovoltaicas que dan electricidade). Calcúlao Eurostat co seu método común (balances enerxéticos e SHARES) a partir do balance que lle envía o MITECO."],
    eu: ["Eguzki-plaka termikoen azalera", "Etxeetan, hoteletan, igerilekuetan eta lantegietan ura berotzen duten eguzki-kaptadoreen metro karratuak (ez elektrizitatea ematen duten plaka fotovoltaikoak). Eurostatek kalkulatzen du bere metodo komunarekin (balantze energetikoak eta SHARES), MITECOk bidaltzen dion balantzetik abiatuta."],
  },
  "impuestos-ambientales-energia": {
    en: ["Environmental taxes on energy", "Revenue in a year from environmental taxes on energy: hydrocarbons, electricity, electricity generation, coal and the sale of CO₂ emission allowances, among others."],
    ca: ["Impostos ambientals sobre l'energia", "El que es recapta en un any amb els impostos ambientals que graven l'energia: hidrocarburs, electricitat, producció d'energia elèctrica, carbó i la venda de drets d'emissió de CO₂, entre d'altres."],
    gl: ["Impostos ambientais sobre a enerxía", "O que se recada nun ano cos impostos ambientais que gravan a enerxía: hidrocarburos, electricidade, produción de enerxía eléctrica, carbón e a venda de dereitos de emisión de CO₂, entre outros."],
    eu: ["Energiaren gaineko ingurumen-zergak", "Energia zergapetzen duten ingurumen-zergekin urtebetean biltzen dena: hidrokarburoak, elektrizitatea, energia elektrikoaren ekoizpena, ikatza eta CO₂ isurtzeko eskubideen salmenta, besteak beste."],
  },
  "impuestos-ambientales-transporte": {
    en: ["Environmental taxes on transport", "Revenue in a year from environmental taxes on vehicles: the registration tax and the road tax paid by businesses and households."],
    ca: ["Impostos ambientals sobre el transport", "El que es recapta en un any amb els impostos ambientals sobre els vehicles: el de matriculació i el de circulació que paguen empreses i llars."],
    gl: ["Impostos ambientais sobre o transporte", "O que se recada nun ano cos impostos ambientais sobre os vehículos: o de matriculación e o de circulación que pagan empresas e fogares."],
    eu: ["Garraioaren gaineko ingurumen-zergak", "Ibilgailuen gaineko ingurumen-zergekin urtebetean biltzen dena: enpresek eta etxeek ordaintzen duten matrikulazio-zerga eta zirkulazio-zerga."],
  },
  "impuestos-ambientales-contaminacion": {
    en: ["Environmental taxes on pollution and resources", "Revenue in a year from environmental taxes on pollution and the use of natural resources: landfills, plastic packaging, fluorinated gases, discharges, water levies, radioactive waste, hunting and fishing."],
    ca: ["Impostos ambientals sobre la contaminació i els recursos", "El que es recapta en un any amb els impostos ambientals sobre la contaminació i l'ús de recursos naturals: abocadors, envasos de plàstic, gasos fluorats, abocaments, cànons de l'aigua, residus radioactius, caça i pesca."],
    gl: ["Impostos ambientais sobre a contaminación e os recursos", "O que se recada nun ano cos impostos ambientais sobre a contaminación e o uso de recursos naturais: vertedoiros, envases de plástico, gases fluorados, verteduras, canons da auga, residuos radioactivos, caza e pesca."],
    eu: ["Kutsaduraren eta baliabideen gaineko ingurumen-zergak", "Kutsaduraren eta baliabide naturalen erabileraren gaineko ingurumen-zergekin urtebetean biltzen dena: zabortegiak, plastikozko ontziak, gas fluordunak, isurketak, uraren kanonak, hondakin erradioaktiboak, ehiza eta arrantza."],
  },
  "derechos-emision-co2-ingresos": {
    en: ["Revenue from the sale of CO₂ emission allowances", "What the State takes in a year from auctioning greenhouse gas emission allowances on the European carbon market, which polluting companies must buy."],
    ca: ["Ingressos per la venda de drets d'emissió de CO₂", "El que ingressa l'Estat en un any per subhastar els drets d'emissió de gasos d'efecte d'hivernacle del mercat europeu de carboni, que les empreses que contaminen han de comprar."],
    gl: ["Ingresos pola venda de dereitos de emisión de CO₂", "O que ingresa o Estado nun ano por poxar os dereitos de emisión de gases de efecto invernadoiro do mercado europeo de carbono, que as empresas que contaminan teñen que mercar."],
    eu: ["CO₂ isurtzeko eskubideen salmentagatiko diru-sarrerak", "Estatuak urtebetean jasotzen duena karbonoaren Europako merkatuko berotegi-efektuko gasak isurtzeko eskubideak enkantean jartzeagatik; kutsatzen duten enpresek erosi behar dituzte."],
  },
  "gasto-ambiental-aguas-residuales-pib": {
    en: ["Spending on wastewater treatment", "What governments, businesses and households spend in a year on sewerage and wastewater treatment, compared with GDP. It is part of national spending on environmental protection."],
    ca: ["Despesa en tractar les aigües residuals", "El que gasten en un any les administracions, les empreses i les llars en clavegueram i depuració de les aigües residuals, comparat amb el PIB. És una part de la despesa nacional en protecció del medi ambient."],
    gl: ["Gasto en tratar as augas residuais", "O que gastan nun ano as administracións, as empresas e os fogares en sumidoiros e depuración das augas residuais, comparado co PIB. É unha parte do gasto nacional en protección do medio ambiente."],
    eu: ["Gastua hondakin-urak tratatzen", "Administrazioek, enpresek eta etxeek urtebetean estolderia eta hondakin-uren arazketa gastatzen dutena, BPGarekin alderatuta. Ingurumena babesteko gastu nazionalaren zati bat da."],
  },
  "gasto-ambiental-residuos-pib": {
    en: ["Spending on waste management", "What governments, businesses and households spend in a year on collection, transport, treatment and disposal of waste, compared with GDP. It is part of national spending on environmental protection."],
    ca: ["Despesa a gestionar els residus", "El que gasten en un any les administracions, les empreses i les llars en recollida, transport, tractament i eliminació de residus, comparat amb el PIB. És una part de la despesa nacional en protecció del medi ambient."],
    gl: ["Gasto en xestionar os residuos", "O que gastan nun ano as administracións, as empresas e os fogares en recollida, transporte, tratamento e eliminación de residuos, comparado co PIB. É unha parte do gasto nacional en protección do medio ambiente."],
    eu: ["Gastua hondakinak kudeatzen", "Administrazioek, enpresek eta etxeek urtebetean hondakinak biltzea, garraiatzea, tratatzea eta ezabatzea gastatzen dutena, BPGarekin alderatuta. Ingurumena babesteko gastu nazionalaren zati bat da."],
  },
  "gasto-ambiental-biodiversidad-pib": {
    en: ["Spending on protecting biodiversity and landscapes", "What governments, businesses and households spend in a year on natural areas, species and landscapes, compared with GDP. It is part of national spending on environmental protection."],
    ca: ["Despesa a protegir la biodiversitat i el paisatge", "El que gasten en un any les administracions, les empreses i les llars en espais naturals, espècies i paisatges, comparat amb el PIB. És una part de la despesa nacional en protecció del medi ambient."],
    gl: ["Gasto en protexer a biodiversidade e a paisaxe", "O que gastan nun ano as administracións, as empresas e os fogares en espazos naturais, especies e paisaxes, comparado co PIB. É unha parte do gasto nacional en protección do medio ambiente."],
    eu: ["Gastua biodibertsitatea eta paisaia babesten", "Administrazioek, enpresek eta etxeek urtebetean natura-guneak, espezieak eta paisaiak gastatzen dutena, BPGarekin alderatuta. Ingurumena babesteko gastu nazionalaren zati bat da."],
  },
  "gasto-ambiental-aire-clima-pib": {
    en: ["Spending on protecting air, climate and soil, and against noise", "What governments, businesses and households spend in a year on air and climate, soil and groundwater, radiation, noise and vibration, compared with GDP. It is part of national spending on environmental protection."],
    ca: ["Despesa a protegir l'aire, el clima, el sòl i contra el soroll", "El que gasten en un any les administracions, les empreses i les llars en aire i clima, sòls i aigües subterrànies, radiacions, soroll i vibracions, comparat amb el PIB. És una part de la despesa nacional en protecció del medi ambient."],
    gl: ["Gasto en protexer o aire, o clima, o solo e contra o ruído", "O que gastan nun ano as administracións, as empresas e os fogares en aire e clima, solos e augas subterráneas, radiacións, ruído e vibracións, comparado co PIB. É unha parte do gasto nacional en protección do medio ambiente."],
    eu: ["Gastua airea, klima eta lurzorua babesten eta zarataren aurka", "Administrazioek, enpresek eta etxeek urtebetean airea eta klima, lurzoruak eta lurpeko urak, erradiazioak, zarata eta bibrazioak gastatzen dutena, BPGarekin alderatuta. Ingurumena babesteko gastu nazionalaren zati bat da."],
  },
  "gasto-ambiental-investigacion-pib": {
    en: ["Spending on research and other environmental activities", "What governments, businesses and households spend in a year on research and development, environmental administration and education, compared with GDP. It is part of national spending on environmental protection."],
    ca: ["Despesa en recerca i altres tasques ambientals", "El que gasten en un any les administracions, les empreses i les llars en recerca i desenvolupament, administració i educació ambiental, comparat amb el PIB. És una part de la despesa nacional en protecció del medi ambient."],
    gl: ["Gasto en investigación e outras tarefas ambientais", "O que gastan nun ano as administracións, as empresas e os fogares en investigación e desenvolvemento, administración e educación ambiental, comparado co PIB. É unha parte do gasto nacional en protección do medio ambiente."],
    eu: ["Gastua ikerketan eta beste ingurumen-zeregin batzuetan", "Administrazioek, enpresek eta etxeek urtebetean ikerketa eta garapena, ingurumen-administrazioa eta -hezkuntza gastatzen dutena, BPGarekin alderatuta. Ingurumena babesteko gastu nazionalaren zati bat da."],
  },
  "economia-ambiental-renovables-pib": {
    en: ["Share of the economy from renewable energy", "Share of GDP generated by businesses and public bodies devoted to renewable energy. It is one branch of the environmental economy."],
    ca: ["Pes en l'economia de les energies renovables", "Part del PIB que generen les empreses i administracions dedicades a les energies renovables. És una branca de l'economia ambiental."],
    gl: ["Peso na economía de as enerxías renovables", "Parte do PIB que xeran as empresas e administracións dedicadas a as enerxías renovables. É unha rama da economía ambiental."],
    eu: ["Energia berriztagarriak: ekonomian duen pisua", "Energia berriztagarriak lantzen duten enpresek eta administrazioek sortzen duten BPGaren zatia. Ingurumen-ekonomiaren adar bat da."],
  },
  "economia-ambiental-ahorro-energia-pib": {
    en: ["Share of the economy from energy saving and management", "Share of GDP generated by businesses and public bodies devoted to energy saving and management. It is one branch of the environmental economy."],
    ca: ["Pes en l'economia de l'estalvi i la gestió de l'energia", "Part del PIB que generen les empreses i administracions dedicades a l'estalvi i la gestió de l'energia. És una branca de l'economia ambiental."],
    gl: ["Peso na economía de o aforro e a xestión da enerxía", "Parte do PIB que xeran as empresas e administracións dedicadas a o aforro e a xestión da enerxía. É unha rama da economía ambiental."],
    eu: ["Energia aurreztea eta kudeatzea: ekonomian duen pisua", "Energia aurreztea eta kudeatzea lantzen duten enpresek eta administrazioek sortzen duten BPGaren zatia. Ingurumen-ekonomiaren adar bat da."],
  },
  "economia-ambiental-residuos-pib": {
    en: ["Share of the economy from waste management and recycling", "Share of GDP generated by businesses and public bodies devoted to waste management and recycling. It is one branch of the environmental economy."],
    ca: ["Pes en l'economia de la gestió de residus i el reciclatge", "Part del PIB que generen les empreses i administracions dedicades a la gestió de residus i el reciclatge. És una branca de l'economia ambiental."],
    gl: ["Peso na economía de a xestión de residuos e a reciclaxe", "Parte do PIB que xeran as empresas e administracións dedicadas a a xestión de residuos e a reciclaxe. É unha rama da economía ambiental."],
    eu: ["Hondakinen kudeaketa eta birziklapena: ekonomian duen pisua", "Hondakinen kudeaketa eta birziklapena lantzen duten enpresek eta administrazioek sortzen duten BPGaren zatia. Ingurumen-ekonomiaren adar bat da."],
  },
  "economia-ambiental-aguas-pib": {
    en: ["Share of the economy from wastewater treatment and water saving", "Share of GDP generated by businesses and public bodies devoted to wastewater treatment and water saving. It is one branch of the environmental economy."],
    ca: ["Pes en l'economia de la depuració i l'estalvi d'aigua", "Part del PIB que generen les empreses i administracions dedicades a la depuració i l'estalvi d'aigua. És una branca de l'economia ambiental."],
    gl: ["Peso na economía de a depuración e o aforro de auga", "Parte do PIB que xeran as empresas e administracións dedicadas a a depuración e o aforro de auga. É unha rama da economía ambiental."],
    eu: ["Ura araztea eta aurreztea: ekonomian duen pisua", "Ura araztea eta aurreztea lantzen duten enpresek eta administrazioek sortzen duten BPGaren zatia. Ingurumen-ekonomiaren adar bat da."],
  },
  "economia-ambiental-naturaleza-pib": {
    en: ["Share of the economy from protecting soil, water, biodiversity and forests", "Share of GDP generated by businesses and public bodies devoted to protecting soil, water, biodiversity and forests. It is one branch of the environmental economy."],
    ca: ["Pes en l'economia de la protecció del sòl, les aigües, la biodiversitat i els boscos", "Part del PIB que generen les empreses i administracions dedicades a la protecció del sòl, les aigües, la biodiversitat i els boscos. És una branca de l'economia ambiental."],
    gl: ["Peso na economía de a protección do solo, as augas, a biodiversidade e os bosques", "Parte do PIB que xeran as empresas e administracións dedicadas a a protección do solo, as augas, a biodiversidade e os bosques. É unha rama da economía ambiental."],
    eu: ["Lurzorua, urak, biodibertsitatea eta basoak babestea: ekonomian duen pisua", "Lurzorua, urak, biodibertsitatea eta basoak babestea lantzen duten enpresek eta administrazioek sortzen duten BPGaren zatia. Ingurumen-ekonomiaren adar bat da."],
  },
  "economia-ambiental-renovables-empleo-pct": {
    en: ["Jobs in renewable energy", "Share of Spain's employment, measured in full-time equivalent jobs, that is in renewable energy. It is one branch of the environmental economy."],
    ca: ["Ocupació en les energies renovables", "Part de l'ocupació d'Espanya, mesurada en llocs a temps complet, que és en les energies renovables. És una branca de l'economia ambiental."],
    gl: ["Emprego en as enerxías renovables", "Parte do emprego de España, medido en postos a tempo completo, que está en as enerxías renovables. É unha rama da economía ambiental."],
    eu: ["Enplegua: energia berriztagarriak", "Espainiako enpleguaren zatia, lanaldi osoko lanpostutan neurtuta, energia berriztagarriak arloan dagoena. Ingurumen-ekonomiaren adar bat da."],
  },
  "economia-ambiental-ahorro-energia-empleo-pct": {
    en: ["Jobs in energy saving and management", "Share of Spain's employment, measured in full-time equivalent jobs, that is in energy saving and management. It is one branch of the environmental economy."],
    ca: ["Ocupació en l'estalvi i la gestió de l'energia", "Part de l'ocupació d'Espanya, mesurada en llocs a temps complet, que és en l'estalvi i la gestió de l'energia. És una branca de l'economia ambiental."],
    gl: ["Emprego en o aforro e a xestión da enerxía", "Parte do emprego de España, medido en postos a tempo completo, que está en o aforro e a xestión da enerxía. É unha rama da economía ambiental."],
    eu: ["Enplegua: energia aurreztea eta kudeatzea", "Espainiako enpleguaren zatia, lanaldi osoko lanpostutan neurtuta, energia aurreztea eta kudeatzea arloan dagoena. Ingurumen-ekonomiaren adar bat da."],
  },
  "economia-ambiental-residuos-empleo-pct": {
    en: ["Jobs in waste management and recycling", "Share of Spain's employment, measured in full-time equivalent jobs, that is in waste management and recycling. It is one branch of the environmental economy."],
    ca: ["Ocupació en la gestió de residus i el reciclatge", "Part de l'ocupació d'Espanya, mesurada en llocs a temps complet, que és en la gestió de residus i el reciclatge. És una branca de l'economia ambiental."],
    gl: ["Emprego en a xestión de residuos e a reciclaxe", "Parte do emprego de España, medido en postos a tempo completo, que está en a xestión de residuos e a reciclaxe. É unha rama da economía ambiental."],
    eu: ["Enplegua: hondakinen kudeaketa eta birziklapena", "Espainiako enpleguaren zatia, lanaldi osoko lanpostutan neurtuta, hondakinen kudeaketa eta birziklapena arloan dagoena. Ingurumen-ekonomiaren adar bat da."],
  },
  "subvenciones-ambientales": {
    en: ["Environmental subsidies", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022."],
    ca: ["Subvencions per al medi ambient", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022."],
    gl: ["Subvencións para o medio ambiente", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022."],
    eu: ["Ingurumenerako diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik."],
  },
  "subvenciones-ambientales-renovables": {
    en: ["Subsidies for renewable energy", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only those for producing energy from renewable sources (including renewable premiums)."],
    ca: ["Subvencions per a energies renovables", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les de produir energia amb fonts renovables (incloses les primes a les renovables)."],
    gl: ["Subvencións para enerxías renovables", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as de producir enerxía con fontes renovables (incluídas as primas ás renovables)."],
    eu: ["Energia berriztagarrietarako diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Iturri berriztagarriekin energia ekoizteko direnak bakarrik (berriztagarrien primak barne)."],
  },
  "subvenciones-ambientales-ahorro-energia": {
    en: ["Subsidies for energy saving", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only those for energy saving and management, such as energy retrofits."],
    ca: ["Subvencions per estalviar energia", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les d'estalvi i gestió de l'energia, com la rehabilitació energètica."],
    gl: ["Subvencións para aforrar enerxía", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as de aforro e xestión da enerxía, como a rehabilitación enerxética."],
    eu: ["Energia aurrezteko diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Energia aurrezteko eta kudeatzeko direnak bakarrik, birgaitze energetikoa kasu."],
  },
  "subvenciones-ambientales-aire-clima": {
    en: ["Subsidies for air and climate", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only those for cutting air pollution and greenhouse gas emissions."],
    ca: ["Subvencions per a l'aire i el clima", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les de reduir la contaminació de l'aire i les emissions de gasos d'efecte d'hivernacle."],
    gl: ["Subvencións para o aire e o clima", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as de reducir a contaminación do aire e as emisións de gases de efecto invernadoiro."],
    eu: ["Airerako eta klimarako diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Airearen kutsadura eta berotegi-efektuko gasen isuriak murrizteko direnak bakarrik."],
  },
  "subvenciones-ambientales-aguas": {
    en: ["Subsidies for wastewater", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only those for treating and managing wastewater."],
    ca: ["Subvencions per a aigües residuals", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les de depurar i gestionar les aigües residuals."],
    gl: ["Subvencións para augas residuais", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as de depurar e xestionar as augas residuais."],
    eu: ["Hondakin-uretarako diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Hondakin-urak arazteko eta kudeatzeko direnak bakarrik."],
  },
  "subvenciones-ambientales-residuos": {
    en: ["Subsidies for waste and recycling", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only those for managing waste and recovering and saving materials."],
    ca: ["Subvencions per a residus i reciclatge", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les de gestionar residus i recuperar i estalviar materials."],
    gl: ["Subvencións para residuos e reciclaxe", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as de xestionar residuos e recuperar e aforrar materiais."],
    eu: ["Hondakinetarako eta birziklatzeko diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Hondakinak kudeatzeko eta materialak berreskuratu eta aurrezteko direnak bakarrik."],
  },
  "subvenciones-ambientales-biodiversidad": {
    en: ["Subsidies for biodiversity and landscapes", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only those for protecting biodiversity and landscapes."],
    ca: ["Subvencions per a la biodiversitat i el paisatge", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les de protegir la biodiversitat i els paisatges."],
    gl: ["Subvencións para a biodiversidade e a paisaxe", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as de protexer a biodiversidade e as paisaxes."],
    eu: ["Biodibertsitaterako eta paisaiarako diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Biodibertsitatea eta paisaiak babesteko direnak bakarrik."],
  },
  "subvenciones-ambientales-hogares": {
    en: ["Environmental subsidies received by households", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only those received by households."],
    ca: ["Subvencions per al medi ambient que reben les llars", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les que reben les llars."],
    gl: ["Subvencións para o medio ambiente que reciben os fogares", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as que reciben os fogares."],
    eu: ["Etxeek jasotzen dituzten ingurumenerako diru-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Etxeek jasotzen dituztenak bakarrik."],
  },
  "subvenciones-ambientales-capital": {
    en: ["Environmental investment grants", "Subsidies and other transfers received in a year by companies, households, administrations and institutions to protect the environment or manage natural resources, in millions of euros. INE environmental subsidies account, since 2022. Only capital transfers: grants to invest in equipment, works or installations."],
    ca: ["Ajudes a la inversió per al medi ambient", "Subvencions i altres transferències que reben en un any empreses, llars, administracions i institucions per protegir el medi ambient o gestionar recursos naturals, en milions d'euros. Compte de subvencions mediambientals de l'INE, des del 2022. Només les transferències de capital: ajudes per invertir en equips, obres o instal·lacions."],
    gl: ["Axudas ao investimento para o medio ambiente", "Subvencións e outras transferencias que reciben nun ano empresas, fogares, administracións e institucións para protexer o medio ambiente ou xestionar recursos naturais, en millóns de euros. Conta de subvencións ambientais do INE, desde 2022. Só as transferencias de capital: axudas para investir en equipos, obras ou instalacións."],
    eu: ["Ingurumenerako inbertsio-laguntzak", "Enpresek, etxeek, administrazioek eta erakundeek urtebetean ingurumena babesteko edo baliabide naturalak kudeatzeko jasotzen dituzten diru-laguntzak eta beste transferentzia batzuk, milioi eurotan. INEren ingurumen-diru-laguntzen kontua, 2022tik. Kapital-transferentziak bakarrik: ekipoetan, obretan edo instalazioetan inbertitzeko laguntzak."],
  },
  "emisiones-co2": {
    en: ["Emissions of carbon dioxide (CO₂)", "Emissions of carbon dioxide (CO₂) in Spain in a year, the main greenhouse gas, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de diòxid de carboni (CO₂)", "El que s'emet a Espanya en un any de diòxid de carboni (CO₂), el principal gas d'efecte d'hivernacle, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de dióxido de carbono (CO₂)", "O que se emite en España nun ano de dióxido de carbono (CO₂), o principal gas de efecto invernadoiro, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: karbono dioxidoa (CO₂)", "Espainian urtebetean isurtzen den karbono dioxidoa (CO₂): berotegi-efektuko gas nagusia, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-metano": {
    en: ["Emissions of methane", "Emissions of methane in Spain in a year, greenhouse gas mainly from livestock, landfills and gas leaks, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de metà", "El que s'emet a Espanya en un any de metà, gas d'efecte d'hivernacle que surt sobretot del bestiar, els abocadors i les fuites de gas, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de metano", "O que se emite en España nun ano de metano, gas de efecto invernadoiro que sae sobre todo do gando, os vertedoiros e as fugas de gas, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: metanoa", "Espainian urtebetean isurtzen den metanoa: berotegi-efektuko gasa, batez ere abeltzaintzatik, zabortegietatik eta gas-ihesetatik datorrena, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-metano-agricultura": {
    en: ["Emissions of methane from farming", "Share of methane emissions from farming, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de metà del camp", "Part de les emissions de metà que surt del camp, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de metano do campo", "Parte das emisións de metano que sae do campo, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: metanoa (landa-jarduerenak)", "Metanoa isurien zatia (landa-jarduerenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-metano-residuos": {
    en: ["Emissions of methane from waste and water", "Share of methane emissions from waste and water, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de metà dels residus i l'aigua", "Part de les emissions de metà que surt dels residus i l'aigua, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de metano dos residuos e a auga", "Parte das emisións de metano que sae dos residuos e a auga, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: metanoa (hondakinen eta uraren jarduerenak)", "Metanoa isurien zatia (hondakinen eta uraren jarduerenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-oxido-nitroso": {
    en: ["Emissions of nitrous oxide", "Emissions of nitrous oxide in Spain in a year, greenhouse gas mainly from fertilisers, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxid nitrós", "El que s'emet a Espanya en un any de òxid nitrós, gas d'efecte d'hivernacle que surt sobretot dels adobs, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxido nitroso", "O que se emite en España nun ano de óxido nitroso, gas de efecto invernadoiro que sae sobre todo dos abonos, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: oxido nitrosoa", "Espainian urtebetean isurtzen den oxido nitrosoa: berotegi-efektuko gasa, batez ere ongarrietatik datorrena, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-gases-fluorados": {
    en: ["Emissions of fluorinated gases (HFC)", "Emissions of fluorinated gases (HFC) in Spain in a year, gases from refrigeration and air conditioning, in thousand tonnes of CO₂ equivalent. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de gasos fluorats (HFC)", "El que s'emet a Espanya en un any de gasos fluorats (HFC), gasos dels aparells de fred i aire condicionat, en milers de tones de CO₂ equivalent. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de gases fluorados (HFC)", "O que se emite en España nun ano de gases fluorados (HFC), gases dos aparellos de frío e aire acondicionado, en miles de toneladas de CO₂ equivalente. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: gas fluordunak (HFC)", "Espainian urtebetean isurtzen den gas fluordunak (HFC): hozkailu eta aire girotuko gailuen gasak, CO₂ baliokideko milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-nox": {
    en: ["Emissions of nitrogen oxides (NOx)", "Emissions of nitrogen oxides (NOx) in Spain in a year, air pollutants mainly from diesel engines and power plants, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de nitrogen (NOx)", "El que s'emet a Espanya en un any de òxids de nitrogen (NOx), contaminants de l'aire que surten sobretot dels motors dièsel i les centrals, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de nitróxeno (NOx)", "O que se emite en España nun ano de óxidos de nitróxeno (NOx), contaminantes do aire que saen sobre todo dos motores diésel e as centrais, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: nitrogeno oxidoak (NOx)", "Espainian urtebetean isurtzen den nitrogeno oxidoak (NOx): airearen kutsatzaileak, batez ere diesel motorretatik eta zentraletatik datozenak, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-nox-transporte": {
    en: ["Emissions of nitrogen oxides (NOx) from transport companies", "Share of nitrogen oxides (NOx) emissions from transport companies, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de nitrogen (NOx) de les empreses de transport", "Part de les emissions de òxids de nitrogen (NOx) que surt de les empreses de transport, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de nitróxeno (NOx) das empresas de transporte", "Parte das emisións de óxidos de nitróxeno (NOx) que sae das empresas de transporte, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: nitrogeno oxidoak (NOx) (garraio-enpresenak)", "Nitrogeno oxidoak (NOx) isurien zatia (garraio-enpresenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-nox-electricidad": {
    en: ["Emissions of nitrogen oxides (NOx) from electricity and gas supply", "Share of nitrogen oxides (NOx) emissions from electricity and gas supply, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de nitrogen (NOx) de les elèctriques i el gas", "Part de les emissions de òxids de nitrogen (NOx) que surt de les elèctriques i el gas, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de nitróxeno (NOx) das eléctricas e o gas", "Parte das emisións de óxidos de nitróxeno (NOx) que sae das eléctricas e o gas, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: nitrogeno oxidoak (NOx) (elektrizitate- eta gas-enpresenak)", "Nitrogeno oxidoak (NOx) isurien zatia (elektrizitate- eta gas-enpresenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-nox-industria": {
    en: ["Emissions of nitrogen oxides (NOx) from manufacturing", "Share of nitrogen oxides (NOx) emissions from manufacturing, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de nitrogen (NOx) de la indústria manufacturera", "Part de les emissions de òxids de nitrogen (NOx) que surt de la indústria manufacturera, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de nitróxeno (NOx) da industria manufactureira", "Parte das emisións de óxidos de nitróxeno (NOx) que sae da industria manufactureira, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: nitrogeno oxidoak (NOx) (manufaktura-industriarenak)", "Nitrogeno oxidoak (NOx) isurien zatia (manufaktura-industriarenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-nox-hogares": {
    en: ["Emissions of nitrogen oxides (NOx) from households", "Share of nitrogen oxides (NOx) emissions from households, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de nitrogen (NOx) de les llars", "Part de les emissions de òxids de nitrogen (NOx) que surt de les llars, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de nitróxeno (NOx) dos fogares", "Parte das emisións de óxidos de nitróxeno (NOx) que sae dos fogares, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: nitrogeno oxidoak (NOx) (etxeenak)", "Nitrogeno oxidoak (NOx) isurien zatia (etxeenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-nox-agricultura": {
    en: ["Emissions of nitrogen oxides (NOx) from farming", "Share of nitrogen oxides (NOx) emissions from farming, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de nitrogen (NOx) del camp", "Part de les emissions de òxids de nitrogen (NOx) que surt del camp, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de nitróxeno (NOx) do campo", "Parte das emisións de óxidos de nitróxeno (NOx) que sae do campo, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: nitrogeno oxidoak (NOx) (landa-jarduerenak)", "Nitrogeno oxidoak (NOx) isurien zatia (landa-jarduerenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-sox": {
    en: ["Emissions of sulphur oxides (SOx)", "Emissions of sulphur oxides (SOx) in Spain in a year, pollutants that cause acid rain, from burning coal, fuel oil and ship fuel, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de sofre (SOx)", "El que s'emet a Espanya en un any de òxids de sofre (SOx), contaminants que causen la pluja àcida i surten de cremar carbó, fueloil i combustible de vaixells, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de xofre (SOx)", "O que se emite en España nun ano de óxidos de xofre (SOx), contaminantes que causan a choiva ácida e saen de queimar carbón, fuelóleo e combustible de barcos, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: sufre oxidoak (SOx)", "Espainian urtebetean isurtzen den sufre oxidoak (SOx): euri azidoa eragiten duten kutsatzaileak, ikatza, fuel-olioa eta itsasontzien erregaia erretzetik datozenak, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-sox-industria": {
    en: ["Emissions of sulphur oxides (SOx) from manufacturing", "Share of sulphur oxides (SOx) emissions from manufacturing, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de sofre (SOx) de la indústria manufacturera", "Part de les emissions de òxids de sofre (SOx) que surt de la indústria manufacturera, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de xofre (SOx) da industria manufactureira", "Parte das emisións de óxidos de xofre (SOx) que sae da industria manufactureira, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: sufre oxidoak (SOx) (manufaktura-industriarenak)", "Sufre oxidoak (SOx) isurien zatia (manufaktura-industriarenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-sox-electricidad": {
    en: ["Emissions of sulphur oxides (SOx) from electricity and gas supply", "Share of sulphur oxides (SOx) emissions from electricity and gas supply, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de sofre (SOx) de les elèctriques i el gas", "Part de les emissions de òxids de sofre (SOx) que surt de les elèctriques i el gas, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de xofre (SOx) das eléctricas e o gas", "Parte das emisións de óxidos de xofre (SOx) que sae das eléctricas e o gas, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: sufre oxidoak (SOx) (elektrizitate- eta gas-enpresenak)", "Sufre oxidoak (SOx) isurien zatia (elektrizitate- eta gas-enpresenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-sox-transporte": {
    en: ["Emissions of sulphur oxides (SOx) from transport companies", "Share of sulphur oxides (SOx) emissions from transport companies, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de òxids de sofre (SOx) de les empreses de transport", "Part de les emissions de òxids de sofre (SOx) que surt de les empreses de transport, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de óxidos de xofre (SOx) das empresas de transporte", "Parte das emisións de óxidos de xofre (SOx) que sae das empresas de transporte, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: sufre oxidoak (SOx) (garraio-enpresenak)", "Sufre oxidoak (SOx) isurien zatia (garraio-enpresenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-amoniaco": {
    en: ["Emissions of ammonia", "Emissions of ammonia in Spain in a year, pollutant almost entirely from manure and fertilisers, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de amoníac", "El que s'emet a Espanya en un any de amoníac, contaminant que surt gairebé tot dels fems i els adobs, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de amoníaco", "O que se emite en España nun ano de amoníaco, contaminante que sae case todo do esterco e os abonos, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: amoniakoa", "Espainian urtebetean isurtzen den amoniakoa: ia osorik simaurretik eta ongarrietatik datorren kutsatzailea, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-pm25": {
    en: ["Emissions of fine particles (PM2.5)", "Emissions of fine particles (PM2.5) in Spain in a year, the most harmful to health; mainly from wood stoves, traffic and industry, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de partícules fines (PM2,5)", "El que s'emet a Espanya en un any de partícules fines (PM2,5), les més nocives per a la salut; surten sobretot de les estufes de llenya, el trànsit i la indústria, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de partículas finas (PM2,5)", "O que se emite en España nun ano de partículas finas (PM2,5), as máis daniñas para a saúde; saen sobre todo das estufas de leña, o tráfico e a industria, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: partikula finak (PM2,5)", "Espainian urtebetean isurtzen den partikula finak (PM2,5): osasunerako kaltegarrienak; batez ere egur-sukaldeetatik, trafikotik eta industriatik datoz, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-pm25-hogares": {
    en: ["Emissions of fine particles (PM2.5) from households", "Share of fine particles (PM2.5) emissions from households, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de partícules fines (PM2,5) de les llars", "Part de les emissions de partícules fines (PM2,5) que surt de les llars, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de partículas finas (PM2,5) dos fogares", "Parte das emisións de partículas finas (PM2,5) que sae dos fogares, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: partikula finak (PM2,5) (etxeenak)", "Partikula finak (PM2,5) isurien zatia (etxeenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-pm25-industria": {
    en: ["Emissions of fine particles (PM2.5) from manufacturing", "Share of fine particles (PM2.5) emissions from manufacturing, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de partícules fines (PM2,5) de la indústria manufacturera", "Part de les emissions de partícules fines (PM2,5) que surt de la indústria manufacturera, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de partículas finas (PM2,5) da industria manufactureira", "Parte das emisións de partículas finas (PM2,5) que sae da industria manufactureira, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: partikula finak (PM2,5) (manufaktura-industriarenak)", "Partikula finak (PM2,5) isurien zatia (manufaktura-industriarenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-pm25-agricultura": {
    en: ["Emissions of fine particles (PM2.5) from farming", "Share of fine particles (PM2.5) emissions from farming, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de partícules fines (PM2,5) del camp", "Part de les emissions de partícules fines (PM2,5) que surt del camp, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de partículas finas (PM2,5) do campo", "Parte das emisións de partículas finas (PM2,5) que sae do campo, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: partikula finak (PM2,5) (landa-jarduerenak)", "Partikula finak (PM2,5) isurien zatia (landa-jarduerenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-pm25-transporte": {
    en: ["Emissions of fine particles (PM2.5) from transport companies", "Share of fine particles (PM2.5) emissions from transport companies, in thousand tonnes a year. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de partícules fines (PM2,5) de les empreses de transport", "Part de les emissions de partícules fines (PM2,5) que surt de les empreses de transport, en milers de tones l'any. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de partículas finas (PM2,5) das empresas de transporte", "Parte das emisións de partículas finas (PM2,5) que sae das empresas de transporte, en miles de toneladas ao ano. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: partikula finak (PM2,5) (garraio-enpresenak)", "Partikula finak (PM2,5) isurien zatia (garraio-enpresenak), milaka tonatan urtean. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-pm10": {
    en: ["Emissions of particles (PM10)", "Emissions of particles (PM10) in Spain in a year, particles smaller than 10 microns, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de partícules (PM10)", "El que s'emet a Espanya en un any de partícules (PM10), partícules de menys de 10 micres, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de partículas (PM10)", "O que se emite en España nun ano de partículas (PM10), partículas de menos de 10 micras, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: partikulak (PM10)", "Espainian urtebetean isurtzen den partikulak (PM10): 10 mikra baino txikiagoko partikulak, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-covnm": {
    en: ["Emissions of volatile organic compounds (NMVOC)", "Emissions of volatile organic compounds (NMVOC) in Spain in a year, vapours from solvents, paints and fuels that help form ozone, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de compostos orgànics volàtils (COVNM)", "El que s'emet a Espanya en un any de compostos orgànics volàtils (COVNM), vapors de dissolvents, pintures i combustibles que ajuden a formar ozó, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de compostos orgánicos volátiles (COVNM)", "O que se emite en España nun ano de compostos orgánicos volátiles (COVNM), vapores de disolventes, pinturas e combustibles que axudan a formar ozono, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: konposatu organiko lurrunkorrak (COVNM)", "Espainian urtebetean isurtzen den konposatu organiko lurrunkorrak (COVNM): ozonoa sortzen laguntzen duten disolbatzaile, pintura eta erregaien lurrunak, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "emisiones-co": {
    en: ["Emissions of carbon monoxide (CO)", "Emissions of carbon monoxide (CO) in Spain in a year, toxic gas from incomplete combustion, in thousand tonnes. INE air emissions account, which allocates the national inventory emissions to economic activities and households (private cars and heating)."],
    ca: ["Emissions de monòxid de carboni (CO)", "El que s'emet a Espanya en un any de monòxid de carboni (CO), gas tòxic de la combustió incompleta, en milers de tones. Compte d'emissions a l'atmosfera de l'INE, que reparteix les de l'inventari nacional entre les activitats econòmiques i les llars (cotxes particulars i calefaccions)."],
    gl: ["Emisións de monóxido de carbono (CO)", "O que se emite en España nun ano de monóxido de carbono (CO), gas tóxico da combustión incompleta, en miles de toneladas. Conta de emisións á atmosfera do INE, que reparte as do inventario nacional entre as actividades económicas e os fogares (coches particulares e calefaccións)."],
    eu: ["Isuriak: karbono monoxidoa (CO)", "Espainian urtebetean isurtzen den karbono monoxidoa (CO): errekuntza osatugabeko gas toxikoa, milaka tonatan. INEren atmosferarako isurien kontua, inbentario nazionalekoak jarduera ekonomikoen eta etxeen artean banatzen dituena (auto partikularrak eta berogailuak)."],
  },
  "consumo-gasoleo-agricola": {
    en: ["Agricultural and fishing diesel consumption", "Tonnes of diesel B (for tractors, fishing boats and machinery, with lower taxes) sold in the month in each province. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Consum de gasoil agrícola i pesquer", "Tones de gasoil B (el de tractors, vaixells de pesca i maquinària, amb menys impostos) que es venen durant el mes a cada província. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Consumo de gasóleo agrícola e pesqueiro", "Toneladas de gasóleo B (o de tractores, barcos de pesca e maquinaria, con menos impostos) que se venden no mes en cada provincia. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Nekazaritzako eta arrantzako gasolio-kontsumoa", "Hilabetean probintzia bakoitzean saltzen den B gasolio-tonak (traktoreena, arrantza-ontziena eta makinena, zerga txikiagoekin). Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
  "consumo-gasoleo-calefaccion": {
    en: ["Heating oil consumption", "Tonnes of diesel C (for home and building boilers) sold in the month in each province. It rises sharply in winter. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Consum de gasoil de calefacció", "Tones de gasoil C (el de les calderes de cases i edificis) que es venen durant el mes a cada província. Puja molt a l'hivern. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Consumo de gasóleo de calefacción", "Toneladas de gasóleo C (o das caldeiras de casas e edificios) que se venden no mes en cada provincia. Sobe moito no inverno. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Berokuntzako gasolio-kontsumoa", "Hilabetean probintzia bakoitzean saltzen den C gasolio-tonak (etxe eta eraikinetako galdarena). Neguan asko igotzen da. Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
  "consumo-queroseno-aviacion": {
    en: ["Jet fuel consumption", "Tonnes of aircraft fuel sold in the month in Spain, for domestic and international flights. It closely tracks air traffic. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Consum de querosè d'aviació", "Tones de combustible per a avions que es venen durant el mes a Espanya, per a vols interiors i internacionals. Segueix de prop el trànsit aeri. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Consumo de queroseno de aviación", "Toneladas de combustible para avións que se venden no mes en España, para voos interiores e internacionais. Segue de preto o tráfico aéreo. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Hegazkin-kerosenoaren kontsumoa", "Hilabetean Espainian saltzen diren hegazkin-erregaiaren tonak, barneko eta nazioarteko hegaldietarako. Aire-trafikoari estu jarraitzen dio. Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
  "consumo-glp": {
    en: ["LPG consumption (butane and propane)", "Tonnes of butane and propane sold in the month in Spain: in cylinders, in bulk for tanks and for autogas cars. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Consum de gasos liquats del petroli (butà i propà)", "Tones de butà i propà que es venen durant el mes a Espanya: en bombona, a granel per a dipòsits i per a cotxes d'autogas. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Consumo de gases licuados do petróleo (butano e propano)", "Toneladas de butano e propano que se venden no mes en España: en bombona, a granel para depósitos e para coches de autogás. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Petrolio-gas likuatuen kontsumoa (butanoa eta propanoa)", "Hilabetean Espainian saltzen diren butano eta propano tonak: bonbonetan, ontzietarako soltean eta autogaseko autoetarako. Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
  "consumo-glp-envasado": {
    en: ["Bottled butane and propane consumption", "Tonnes of butane and propane sold in cylinders in the month in Spain. It has been falling for decades as natural gas spreads. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Consum de gas butà i propà en bombona", "Tones de butà i propà que es venen en bombona durant el mes a Espanya. Fa dècades que baixa a mesura que arriba el gas natural. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Consumo de gas butano e propano en bombona", "Toneladas de butano e propano que se venden en bombona no mes en España. Leva décadas baixando a medida que chega o gas natural. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Bonbonako butano eta propano gasaren kontsumoa", "Hilabetean Espainian bonbonan saltzen diren butano eta propano tonak. Hamarkadak daramatza jaisten, gas naturala iritsi ahala. Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
  "consumo-fueloleos": {
    en: ["Fuel oil consumption", "Tonnes of fuel oil sold in the month in Spain: almost all is fuel for ships bunkering in ports; the rest goes to industry and island power plants. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Consum de fueloil", "Tones de fueloil que es venen durant el mes a Espanya: gairebé tot és combustible per a vaixells que proveeixen als ports; la resta va a la indústria i a les centrals de les illes. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Consumo de fuelóleo", "Toneladas de fuelóleo que se venden no mes en España: case todo é combustible para barcos que abastecen nos portos; o resto vai á industria e ás centrais das illas. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Fuel-olio kontsumoa", "Hilabetean Espainian saltzen diren fuel-olio tonak: ia guztia portuetan hornitzen diren itsasontzien erregaia da; gainerakoa industriara eta uharteetako zentraletara doa. Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
  "consumo-productos-petroliferos": {
    en: ["Oil products consumption", "Tonnes of all oil products sold in the month in Spain: petrol, diesel, kerosene, fuel oil, butane and propane, asphalt, lubricants and coke. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Consum de productes petrolífers", "Tones de tots els productes del petroli que es venen durant el mes a Espanya: gasolines, gasoils, querosè, fueloil, butà i propà, asfalts, lubricants i coc. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Consumo de produtos petrolíferos", "Toneladas de todos os produtos do petróleo que se venden no mes en España: gasolinas, gasóleos, queroseno, fuelóleo, butano e propano, asfaltos, lubricantes e coque. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Petrolio-produktuen kontsumoa", "Hilabetean Espainian saltzen diren petrolio-produktu guztien tonak: gasolinak, gasolioak, kerosenoa, fuel-olioa, butanoa eta propanoa, asfaltoak, lubrifikatzaileak eta kokea. Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
  "existencias-petroleo": {
    en: ["Oil and oil product stocks", "Crude oil and oil products stored in Spain on the last day of the month, in thousand tonnes: CORES strategic reserves and company stocks. Based on sales reported by operators to CORES, the public body that oversees oil reserves."],
    ca: ["Reserves de petroli i productes petrolífers", "Petroli cru i productes petrolífers guardats a Espanya l'últim dia del mes, en milers de tones: les reserves estratègiques de CORES i les de les empreses. Segons les vendes que comuniquen els operadors a CORES, l'entitat pública que vigila les reserves de petroli."],
    gl: ["Reservas de petróleo e produtos petrolíferos", "Petróleo cru e produtos petrolíferos gardados en España o último día do mes, en miles de toneladas: as reservas estratéxicas de CORES e as das empresas. Segundo as vendas que comunican os operadores a CORES, a entidade pública que vixía as reservas de petróleo."],
    eu: ["Petrolio eta petrolio-produktuen erreserbak", "Hilabeteko azken egunean Espainian gordetako petrolio gordina eta petrolio-produktuak, milaka tonatan: CORESen erreserba estrategikoak eta enpresenak. Operadoreek CORESi (petrolio-erreserbak zaintzen dituen erakunde publikoari) jakinarazten dizkioten salmenten arabera."],
  },
} satisfies Record<string, Fila>;
