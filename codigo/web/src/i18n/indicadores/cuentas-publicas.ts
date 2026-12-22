// Indicadores de «cuentas-publicas» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

type L = 'en' | 'ca' | 'gl' | 'eu';
type T4 = Record<L, string>;
const f = (n: T4, a: T4): Fila => ({ en: [n.en, a.en], ca: [n.ca, a.ca], gl: [n.gl, a.gl], eu: [n.eu, a.eu] });
const mas = (a: T4, b: T4): T4 => ({ en: `${a.en} ${b.en}`, ca: `${a.ca} ${b.ca}`, gl: `${a.gl} ${b.gl}`, eu: `${a.eu} ${b.eu}` });

const COHESION: T4 = {
  en: 'Cumulative net payments by the European Commission for the 2021-2027 cohesion funds: net pre-financing plus net interim payments. The figure for each closed year corresponds to its close. The current year includes the payments available when the source is consulted. For the regions only their regional programmes are included; national and multi-regional programmes are left out of the territorial breakdown. Expenditure executed or certified and RRF disbursements are different measures.',
  ca: 'Pagaments nets acumulats de la Comissió Europea per als fons de cohesió 2021-2027: prefinançaments nets més pagaments intermedis nets. La dada de cada any tancat correspon al seu tancament. L\'any en curs recull els pagaments disponibles en consultar la font. A les comunitats només s\'hi inclouen els seus programes regionals; queden fora del desglossament territorial els nacionals i plurirregionals. La despesa executada o certificada i els desemborsaments del MRR són mesures diferents.',
  gl: 'Pagamentos netos acumulados da Comisión Europea para os fondos de cohesión 2021-2027: anticipos netos máis pagamentos intermedios netos. O dato de cada ano pechado corresponde ao seu peche. O ano en curso recolle os pagamentos dispoñibles ao consultar a fonte. Nas comunidades só se inclúen os seus programas rexionais; quedan fóra do desagregado territorial os nacionais e plurirrexionais. O gasto executado ou certificado e os desembolsos do MRR son medidas distintas.',
  eu: 'Europako Batzordeak 2021-2027ko kohesio-funtsetarako egindako ordainketa garbi metatuak: aurrefinantzaketa garbiak gehi tarteko ordainketa garbiak. Itxitako urte bakoitzeko datua bere itxierari dagokio. Aurtengo urteak iturria kontsultatzean eskuragarri dauden ordainketak jasotzen ditu. Erkidegoetan beren eskualde-programak bakarrik sartzen dira; programa nazionalak eta eskualde anitzekoak lurralde-banaketatik kanpo geratzen dira. Gauzatutako edo ziurtatutako gastua eta BEMaren ordainketak neurri desberdinak dira.',
};
const ELISA: T4 = {
  en: 'According to ELISA, it does not measure budget execution.',
  ca: 'Segons ELISA, no mesura l\'execució pressupostària.',
  gl: 'Segundo ELISA, non mide a execución orzamentaria.',
  eu: 'ELISAren arabera, ez du aurrekontu-gauzatzea neurtzen.',
};
const PLACSP: T4 = {
  en: 'Each award is counted the first time it is published on the Public Procurement Platform or on the regional platforms aggregated into it; the month is that of publication.',
  ca: 'Compta cada adjudicació la primera vegada que es publica a la Plataforma de Contractació o a les plataformes autonòmiques que s\'hi agreguen; el mes és el de publicació.',
  gl: 'Conta cada adxudicación a primeira vez que se publica na Plataforma de Contratación ou nas plataformas autonómicas que se agregan a ela; o mes é o de publicación.',
  eu: 'Esleipen bakoitza Kontratazio Plataforman edo hari batzen zaizkion autonomia-plataformetan argitaratzen den lehen aldian kontatzen da; hilabetea argitalpenarena da.',
};
const AEAT: T4 = {
  en: 'Sum of the last 12 months, net of refunds. It includes the share later transferred to regions and municipalities; it does not include the foral tax authorities or social contributions.',
  ca: 'Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després se cedeix a comunitats i ajuntaments; no inclou les hisendes forals ni les cotitzacions socials.',
  gl: 'Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais nin as cotizacións sociais.',
  eu: 'Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; ez ditu foru-ogasunak ezta gizarte-kotizazioak ere barne hartzen.',
};
const SUMA_ADM: T4 = {
  en: 'The sum of the administrations exceeds the total because part of the debt is owed by some administrations to others.',
  ca: 'La suma de les administracions supera el total perquè part del deute és d\'unes administracions amb les altres.',
  gl: 'A suma das administracións supera o total porque parte da débeda é dunhas administracións con outras.',
  eu: 'Administrazioen baturak guztizkoa gainditzen du, zorraren zati bat administrazio batzuek besteekin baitute.',
};
const LOCALES: T4 = {
  en: 'local corporations (municipalities, provincial councils, island councils)',
  ca: 'les corporacions locals (ajuntaments, diputacions, cabildos i consells insulars)',
  gl: 'as corporacións locais (concellos, deputacións, cabidos e consellos insulares)',
  eu: 'toki-korporazioen (udalak, diputazioak, kabildoak eta uharte-kontseiluak)',
};
const AYTO: T4 = {
  en: 'These are the closed accounts that the municipality sends to the Ministry of Finance: what it really spent or received in the year (recognised obligations and rights), not what was budgeted, adding the municipality and its autonomous bodies. Spain, regions and provinces add up only the municipalities that have sent their accounts, divided by their population. The latest year is preliminary: municipalities that have not yet sent them are missing. Ceuta and Melilla are not included, because their accounts combine those of the municipality and the autonomous city.',
  ca: 'Són els comptes liquidats que l\'ajuntament envia a Hisenda: el que de debò va gastar o ingressar durant l\'any (obligacions i drets reconeguts), no el pressupostat, sumant l\'ajuntament i els seus organismes autònoms. Espanya, comunitats i províncies sumen només els ajuntaments que han enviat els seus comptes, dividits per la seva població. L\'últim any és un avançament: hi falten els ajuntaments que encara no els han enviat. Ceuta i Melilla no s\'hi inclouen, perquè els seus comptes ajunten els de l\'ajuntament i la comunitat.',
  gl: 'Son as contas liquidadas que o concello envía a Facenda: o que de verdade gastou ou ingresou no ano (obrigas e dereitos recoñecidos), non o orzado, sumando o concello e os seus organismos autónomos. España, comunidades e provincias suman só os concellos que mandaron as súas contas, divididos pola súa poboación. O último ano é un avance: faltan os concellos que aínda non as enviaron. Ceuta e Melilla non se inclúen, porque as súas contas xuntan as de concello e comunidade.',
  eu: 'Udalak Ogasunari bidaltzen dizkion kontu likidatuak dira: urtean benetan gastatu edo jaso zuena (aitortutako betebeharrak eta eskubideak), ez aurrekontuan jarritakoa, udala eta bere erakunde autonomoak batuta. Espainiak, erkidegoek eta probintziek kontuak bidali dituzten udalak bakarrik batzen dituzte, beren biztanleriarekin zatituta. Azken urtea aurrerapena da: oraindik bidali ez dituzten udalak falta dira. Ceuta eta Melilla ez daude sartuta, beren kontuek udalarenak eta erkidegoarenak batzen baitituzte.',
};
const COMUN: T4 = {
  en: 'Only common-regime municipalities: the Basque Country and Navarre have their own taxes and the Ministry of Finance does not collect them. Spain, regions and provinces are the population-weighted average of their municipalities (our own calculation).',
  ca: 'Només els municipis de règim comú: el País Basc i Navarra tenen els seus propis impostos i Hisenda no els recull. Espanya, comunitats i províncies són la mitjana dels seus municipis ponderada per la població (càlcul propi).',
  gl: 'Só os concellos de réxime común: o País Vasco e Navarra teñen os seus propios impostos e Facenda non os recolle. España, comunidades e provincias son a media dos seus concellos ponderada pola poboación (cálculo propio).',
  eu: 'Erregimen erkideko udalerriak bakarrik: Euskadik eta Nafarroak beren zergak dituzte eta Ogasunak ez ditu jasotzen. Espainia, erkidegoak eta probintziak beren udalerrien batez besteko haztatua dira, biztanleriaren arabera (kalkulu propioa).',
};
const NOMINAL: T4 = {
  en: 'The change measures the nominal change in the average per pension.',
  ca: 'La variació mesura el canvi nominal de la mitjana per pensió.',
  gl: 'A variación mide o cambio nominal da media por pensión.',
  eu: 'Aldakuntzak pentsio bakoitzeko batez bestekoaren aldaketa nominala neurtzen du.',
};
const CLASES: T4 = {
  en: '(all classes: retirement, permanent disability, widowhood, orphanhood and family dependants), on the 1st of each month. A person may receive more than one pension: it is the average per pension, not per pensioner.',
  ca: '(totes les classes: jubilació, incapacitat permanent, viduïtat, orfandat i favor de familiars), el dia 1 de cada mes. Una persona pot cobrar més d\'una pensió: és la mitjana per pensió, no per pensionista.',
  gl: '(todas as clases: xubilación, incapacidade permanente, viuvez, orfandade e favor de familiares), o día 1 de cada mes. Unha persoa pode cobrar máis dunha pensión: é a media por pensión, non por pensionista.',
  eu: '(mota guztiak: erretiroa, ezintasun iraunkorra, alarguntasuna, zurztasuna eta senideen aldekoak), hilabete bakoitzeko 1ean. Pertsona batek pentsio bat baino gehiago jaso dezake: pentsio bakoitzeko batez bestekoa da, ez pentsiodun bakoitzekoa.',
};
const TESORO: T4 = {
  en: 'Since 2016: that year the Bank of Spain changed the data source and the series breaks.',
  ca: 'Des del 2016: aquell any el Banc d\'Espanya va canviar la font de les dades i la sèrie es trenca.',
  gl: 'Desde 2016: ese ano o Banco de España cambiou a fonte dos datos e a serie rompe.',
  eu: '2016tik: urte hartan Espainiako Bankuak datuen iturria aldatu zuen eta seriea eten egiten da.',
};
const UE_NGEU: T4 = {
  en: 'Next Generation EU', ca: 'Next Generation EU', gl: 'Next Generation EU', eu: 'Next Generation EU',
};

// Deuda de una administración en euros y en % del PIB
const DEUDA = (quien: T4, quienNombre: T4, pib: boolean, extra?: T4): Fila => f(
  pib
    ? { en: `${quienNombre.en} (% of GDP)`, ca: `${quienNombre.ca} (% del PIB)`, gl: `${quienNombre.gl} (% do PIB)`, eu: `${quienNombre.eu} (BPGaren %)` }
    : quienNombre,
  {
    en: `Debt of ${quien.en}, ${pib ? 'as a percentage of Spain\'s GDP' : 'in billions of euros'}.${extra ? ' ' + extra.en : ''} ${SUMA_ADM.en}`,
    ca: `Deute de ${quien.ca}, ${pib ? 'en percentatge del PIB d\'Espanya' : 'en milers de milions d\'euros'}.${extra ? ' ' + extra.ca : ''} ${SUMA_ADM.ca}`,
    gl: `Débeda de ${quien.gl}, ${pib ? 'en porcentaxe do PIB de España' : 'en miles de millóns de euros'}.${extra ? ' ' + extra.gl : ''} ${SUMA_ADM.gl}`,
    eu: `${quien.eu.charAt(0).toUpperCase()}${quien.eu.slice(1)} zorra, ${pib ? 'Espainiako BPGaren ehunekotan' : 'milaka milioi eurotan'}.${extra ? ' ' + extra.eu : ''} ${SUMA_ADM.eu}`,
  });

const RECAUD = (imp: T4, nombre: T4): Fila => f(nombre, {
  en: `What the Tax Agency collects from ${imp.en}. ${AEAT.en}`,
  ca: `El que ingressa l'Agència Tributària per ${imp.ca}. ${AEAT.ca}`,
  gl: `O que ingresa a Axencia Tributaria por ${imp.gl}. ${AEAT.gl}`,
  eu: `Zerga Agentziak ${imp.eu} jasotzen duena. ${AEAT.eu}`,
});

export default {
  'gasto-pensiones-proteccion-pib': f(
    { en: 'Social protection spending', ca: 'Despesa en protecció social', gl: 'Gasto en protección social', eu: 'Gizarte-babeseko gastua' },
    { en: 'Public spending on pensions, unemployment, family and other social benefits.', ca: 'Despesa pública en pensions, atur, família i altres prestacions socials.', gl: 'Gasto público en pensións, desemprego, familia e outras prestacións sociais.', eu: 'Pentsioetan, langabezian, familian eta beste gizarte-prestazio batzuetan egindako gastu publikoa.' }),
  'gasto-defensa-pib': f(
    { en: 'Defence spending', ca: 'Despesa en defensa', gl: 'Gasto en defensa', eu: 'Defentsa-gastua' },
    { en: 'Public spending on defence according to the European functional classification (COFOG).', ca: 'Despesa pública en defensa segons la classificació funcional europea (COFOG).', gl: 'Gasto público en defensa segundo a clasificación funcional europea (COFOG).', eu: 'Defentsan egindako gastu publikoa, Europako sailkapen funtzionalaren arabera (COFOG).' }),
  'ue-saldo-presupuesto': f(
    { en: 'Balance with the EU budget', ca: 'Saldo amb el pressupost de la UE', gl: 'Saldo co orzamento da UE', eu: 'EBren aurrekontuarekiko saldoa' },
    {
      en: 'What the EU spends in Spain from its budget minus what Spain contributes, as a percentage of gross national income: positive means Spain receives more than it puts in; negative, it puts in more. Without Next Generation EU, which the EU pays with debt and is separate. It is the simple calculation with the Commission\'s figures, not the «operating balance» it calculates (which removes administration and customs duties). With the 27 countries. A year\'s spending depends a lot on where the multiannual framework stands: when one begins, cohesion funds pay little.',
      ca: 'El que la UE gasta a Espanya amb el seu pressupost menys el que Espanya aporta, en percentatge de la renda nacional bruta: en positiu Espanya rep més del que posa; en negatiu, posa més. Sense el Next Generation EU, que la UE paga amb deute i va a part. És el compte senzill amb les xifres de la Comissió, no el «saldo operatiu» que calcula ella (que treu l\'administració i els aranzels). Amb els 27 països. La despesa d\'un any depèn molt del punt en què és el marc pluriennal: en començar-ne un, els fons de cohesió paguen poc.',
      gl: 'O que a UE gasta en España co seu orzamento menos o que España achega, en porcentaxe da renda nacional bruta: en positivo España recibe máis do que pon; en negativo, pon máis. Sen o Next Generation EU, que a UE paga con débeda e vai á parte. É a conta sinxela coas cifras da Comisión, non o «saldo operativo» que calcula ela (que quita a administración e os aranceis). Cos 27 países. O gasto dun ano depende moito do punto en que está o marco plurianual: ao comezar un, os fondos de cohesión pagan pouco.',
      eu: 'EBk bere aurrekontuarekin Espainian gastatzen duena ken Espainiak ekartzen duena, errenta nazional gordinaren ehunekotan: positiboan Espainiak jartzen duena baino gehiago jasotzen du; negatiboan, gehiago jartzen du. Next Generation EU gabe, EBk zorrarekin ordaintzen baitu eta aparte doa. Batzordearen zifrekin egindako kontu sinplea da, ez Batzordeak kalkulatzen duen «saldo operatiboa» (administrazioa eta muga-zergak kentzen dituena). 27 herrialdeekin. Urte bateko gastua asko dago urte anitzeko esparrua zein puntutan dagoen: bat hastean, kohesio-funtsek gutxi ordaintzen dute.',
    }),
  'ue-saldo-con-ngeu': f(
    { en: 'Balance with the EU, including Next Generation EU', ca: 'Saldo amb la UE, comptant el Next Generation EU', gl: 'Saldo coa UE, contando o Next Generation EU', eu: 'EBrekiko saldoa, Next Generation EU kontuan hartuta' },
    {
      en: 'The balance with the EU budget adding what the country receives from Next Generation EU (mainly the Recovery Facility), as a percentage of gross national income. Next Generation EU is paid with debt that the EU will repay with future budgets, until 2058. Since 2021, with the 27 countries.',
      ca: 'El saldo amb el pressupost de la UE sumant el que el país rep del Next Generation EU (sobretot el Mecanisme de Recuperació), en percentatge de la renda nacional bruta. El Next Generation EU es paga amb deute que la UE retornarà amb pressupostos futurs, fins al 2058. Des del 2021, amb els 27 països.',
      gl: 'O saldo co orzamento da UE sumando o que o país recibe do Next Generation EU (sobre todo o Mecanismo de Recuperación), en porcentaxe da renda nacional bruta. O Next Generation EU págase con débeda que a UE devolverá con orzamentos futuros, ata 2058. Desde 2021, cos 27 países.',
      eu: 'EBren aurrekontuarekiko saldoa, herrialdeak Next Generation EUtik jasotzen duena batuta (batez ere Berreskuratze Mekanismoa), errenta nazional gordinaren ehunekotan. Next Generation EU EBk etorkizuneko aurrekontuekin itzuliko duen zorrarekin ordaintzen da, 2058ra arte. 2021etik, 27 herrialdeekin.',
    }),
  'ue-gasto-espana': f(
    { en: 'What the EU spends in Spain', ca: 'El que gasta la UE a Espanya', gl: 'O que gasta a UE en España', eu: 'EBk Espainian gastatzen duena' },
    {
      en: 'What the EU spends in Spain in the year from its budget: agricultural policy, cohesion funds, research and the rest, without Next Generation EU (which has its own indicator).',
      ca: 'El que la UE gasta a Espanya durant l\'any amb el seu pressupost: política agrària, fons de cohesió, recerca i la resta, sense el Next Generation EU (que va en el seu propi indicador).',
      gl: 'O que a UE gasta en España no ano co seu orzamento: política agraria, fondos de cohesión, investigación e o resto, sen o Next Generation EU (que vai no seu propio indicador).',
      eu: 'EBk urtean bere aurrekontuarekin Espainian gastatzen duena: nekazaritza-politika, kohesio-funtsak, ikerketa eta gainerakoa, Next Generation EU gabe (bere adierazlea baitu).',
    }),
  'ue-ngeu-espana': f(
    { en: `${UE_NGEU.en} received by Spain`, ca: `Next Generation EU rebut per Espanya`, gl: `Next Generation EU recibido por España`, eu: `Espainiak jasotako Next Generation EU` },
    {
      en: 'What the EU pays Spain in the year from Next Generation EU, mainly the transfers of the Recovery and Resilience Facility, according to the Commission. It is what Brussels paid in the year, not what the State has distributed afterwards.',
      ca: 'El que la UE paga a Espanya durant l\'any del Next Generation EU, sobretot les transferències del Mecanisme de Recuperació i Resiliència, segons la Comissió. És el que ha pagat Brussel·les durant l\'any, no el que l\'Estat ha repartit després.',
      gl: 'O que a UE paga a España no ano do Next Generation EU, sobre todo as transferencias do Mecanismo de Recuperación e Resiliencia, segundo a Comisión. É o pagado por Bruxelas no ano, non o que o Estado repartiu despois.',
      eu: 'EBk urtean Next Generation EUtik Espainiari ordaintzen diona, batez ere Berreskuratze eta Erresilientzia Mekanismoaren transferentziak, Batzordearen arabera. Bruselak urtean ordaindutakoa da, ez Estatuak gero banatu duena.',
    }),
  'ue-aportacion-espana': f(
    { en: 'What Spain contributes to the EU', ca: 'El que aporta Espanya a la UE', gl: 'O que achega España á UE', eu: 'Espainiak EBri ekartzen diona' },
    {
      en: 'What Spain puts into the EU budget in the year: the contribution based on gross national income, VAT and non-recycled plastics, the customs duties it collects for the EU (minus what it keeps for collecting them) and the corrections and adjustments from previous years.',
      ca: 'El que Espanya posa al pressupost de la UE durant l\'any: l\'aportació per renda nacional bruta, per IVA i per plàstics sense reciclar, els aranzels que recapta per a la UE (descomptat el que es queda per cobrar-los) i les correccions i ajustos d\'anys anteriors.',
      gl: 'O que España pon no orzamento da UE no ano: a achega por renda nacional bruta, por IVE e por plásticos sen reciclar, os aranceis que recada para a UE (descontado o que se queda por cobralos) e as correccións e axustes de anos anteriores.',
      eu: 'Espainiak urtean EBren aurrekontuan jartzen duena: errenta nazional gordinaren, BEZaren eta birziklatu gabeko plastikoen araberako ekarpena, EBrentzat biltzen dituen muga-zergak (biltzeagatik gordetzen duena kenduta) eta aurreko urteetako zuzenketak eta doikuntzak.',
    }),
  'fondos-cohesion-pagado': f(
    { en: '2021-2027 cohesion funds received', ca: 'Fons de cohesió 2021-2027 cobrats', gl: 'Fondos de cohesión 2021-2027 cobrados', eu: '2021-2027ko kohesio-funts kobratuak' },
    COHESION),
  'fondos-cohesion-pagado-pct': f(
    { en: '2021-2027 cohesion funds received, as a share of the allocation', ca: 'Fons de cohesió 2021-2027 cobrats, sobre l\'assignat', gl: 'Fondos de cohesión 2021-2027 cobrados, sobre o asignado', eu: '2021-2027ko kohesio-funts kobratuak, esleitutakoaren gainean' },
    mas({ en: 'Percentage of the European allocation paid by the Commission.', ca: 'Percentatge de l\'assignació europea pagat per la Comissió.', gl: 'Porcentaxe da asignación europea pagado pola Comisión.', eu: 'Batzordeak ordaindutako Europako esleipenaren ehunekoa.' }, COHESION)),
  'fondos-recuperacion-territorio': f(
    { en: 'Recovery funds awarded in the area', ca: 'Fons de recuperació resolts al territori', gl: 'Fondos de recuperación resoltos no territorio', eu: 'Lurraldean ebatzitako berreskuratze-funtsak' },
    {
      en: `Recovery Plan (Next Generation EU) money in tenders and grants already awarded for the region, cumulative since 2021: what the State calls, distributed by place of execution or the beneficiary's head office, and what the region itself calls. ${ELISA.en} Spain is the sum of the regions. The period is the date of the Government's publication.`,
      ca: `Diners del Pla de Recuperació (Next Generation EU) en licitacions i subvencions ja resoltes amb destinació a la comunitat, acumulats des del 2021: el que convoca l'Estat, repartit pel lloc on s'executa o la seu del beneficiari, i el que convoca la mateixa comunitat. ${ELISA.ca} Espanya és la suma de les comunitats. El període és la data de la publicació del Govern.`,
      gl: `Diñeiro do Plan de Recuperación (Next Generation EU) en licitacións e subvencións xa resoltas con destino na comunidade, acumulado desde 2021: o que convoca o Estado, repartido polo lugar onde se executa ou a sede do beneficiario, e o que convoca a propia comunidade. ${ELISA.gl} España é a suma das comunidades. O período é a data da publicación do Goberno.`,
      eu: `Berreskuratze Planeko (Next Generation EU) dirua, erkidegorako dagoeneko ebatzitako lizitazio eta dirulaguntzetan, 2021etik metatua: Estatuak deitzen duena, gauzatzen den lekuaren edo onuradunaren egoitzaren arabera banatuta, eta erkidegoak berak deitzen duena. ${ELISA.eu} Espainia erkidegoen batura da. Aldia Gobernuaren argitalpenaren data da.`,
    }),
  'fondos-recuperacion-por-habitante': f(
    { en: 'Recovery funds per inhabitant', ca: 'Fons de recuperació per habitant', gl: 'Fondos de recuperación por habitante', eu: 'Berreskuratze-funtsak biztanleko' },
    {
      en: `Recovery Plan funds in tenders and grants awarded for the region, cumulative since 2021, divided by its population (the latest INE estimate). What the State calls is distributed by place of execution or the beneficiary's head office. ${ELISA.en}`,
      ca: `Fons del Pla de Recuperació en licitacions i subvencions resoltes amb destinació a la comunitat, acumulats des del 2021, dividits entre la seva població (l'última estimació de l'INE). El que convoca l'Estat es reparteix pel lloc on s'executa o la seu del beneficiari. ${ELISA.ca}`,
      gl: `Fondos do Plan de Recuperación en licitacións e subvencións resoltas con destino na comunidade, acumulados desde 2021, divididos entre a súa poboación (a última estimación do INE). O que convoca o Estado repártese polo lugar onde se executa ou a sede do beneficiario. ${ELISA.gl}`,
      eu: `Berreskuratze Planeko funtsak erkidegorako ebatzitako lizitazio eta dirulaguntzetan, 2021etik metatuak, bere biztanleriarekin zatituta (INEren azken zenbatespena). Estatuak deitzen duena gauzatzen den lekuaren edo onuradunaren egoitzaren arabera banatzen da. ${ELISA.eu}`,
    }),
  'fondos-recuperacion-beneficiarios': f(
    { en: 'Recovery fund beneficiaries', ca: 'Beneficiaris dels fons de recuperació', gl: 'Beneficiarios dos fondos de recuperación', eu: 'Berreskuratze-funtsen onuradunak' },
    {
      en: 'Households, businesses and other entities that have received something from the Recovery Plan in the region, cumulative since 2021, according to ELISA. Spain is the sum of the regions (a beneficiary with aid in two regions counts in both).',
      ca: 'Llars, empreses i altres entitats que han rebut alguna cosa del Pla de Recuperació a la comunitat, acumulat des del 2021, segons ELISA. Espanya és la suma de les comunitats (un beneficiari amb ajudes en dues comunitats compta a les dues).',
      gl: 'Fogares, empresas e outras entidades que recibiron algo do Plan de Recuperación na comunidade, acumulado desde 2021, segundo ELISA. España é a suma das comunidades (un beneficiario con axudas en dúas comunidades conta nas dúas).',
      eu: 'Erkidegoan Berreskuratze Planetik zerbait jaso duten etxeak, enpresak eta beste erakunde batzuk, 2021etik metatuta, ELISAren arabera. Espainia erkidegoen batura da (bi erkidegotan laguntzak dituen onuradun bat bietan kontatzen da).',
    }),
  'fondos-recuperacion-obligaciones': f(
    { en: 'Recovery funds with payment recognised by the State', ca: 'Fons de recuperació amb el pagament reconegut per l\'Estat', gl: 'Fondos de recuperación co pagamento recoñecido polo Estado', eu: 'Estatuak ordainketa aitortutako berreskuratze-funtsak' },
    {
      en: 'Obligations recognised by the General State Administration charged to the Recovery Plan, cumulative since 2021: the spending the State already has to pay (financial and non-financial, with loans). It is published about twice a year.',
      ca: 'Obligacions reconegudes per l\'Administració General de l\'Estat amb càrrec al Pla de Recuperació, acumulades des del 2021: la despesa que l\'Estat ja ha de pagar (financera i no financera, amb els préstecs). Es publica unes dues vegades l\'any.',
      gl: 'Obrigas recoñecidas pola Administración Xeral do Estado con cargo ao Plan de Recuperación, acumuladas desde 2021: o gasto que o Estado xa debe pagar (financeiro e non financeiro, cos préstamos). Publícase unhas dúas veces ao ano.',
      eu: 'Estatuko Administrazio Orokorrak Berreskuratze Planaren kontura aitortutako betebeharrak, 2021etik metatuak: Estatuak dagoeneko ordaindu behar duen gastua (finantzarioa eta ez-finantzarioa, maileguekin). Urtean bitan inguru argitaratzen da.',
    }),
  'contratos-adjudicados-importe': f(
    { en: 'Value of public contracts awarded', ca: 'Import dels contractes públics adjudicats', gl: 'Importe dos contratos públicos adxudicados', eu: 'Esleitutako kontratu publikoen zenbatekoa' },
    {
      en: `The total, excluding VAT, of public contracts awarded that month by all administrations and their bodies and companies, without minor contracts. ${PLACSP.en} In framework agreements the maximum value of the lot counts. It rises and falls a lot from month to month with large contracts.`,
      ca: `El que sumen, sense IVA, els contractes públics adjudicats aquell mes per totes les administracions i els seus organismes i empreses, sense els contractes menors. ${PLACSP.ca} En els acords marc compta l'import màxim del lot. Puja i baixa molt d'un mes a l'altre amb els contractes grans.`,
      gl: `O que suman, sen IVE, os contratos públicos adxudicados ese mes por todas as administracións e os seus organismos e empresas, sen os contratos menores. ${PLACSP.gl} Nos acordos marco conta o importe máximo do lote. Sobe e baixa moito dun mes a outro cos contratos grandes.`,
      eu: `Hilabete horretan administrazio guztiek eta haien erakunde eta enpresek esleitutako kontratu publikoen batura, BEZik gabe, kontratu txikiak kenduta. ${PLACSP.eu} Esparru-akordioetan sortaren gehieneko zenbatekoa kontatzen da. Asko igo eta jaisten da hilabete batetik bestera kontratu handiekin.`,
    }),
  'contratos-menores-importe': f(
    { en: 'Value of minor contracts', ca: 'Import dels contractes menors', gl: 'Importe dos contratos menores', eu: 'Kontratu txikien zenbatekoa' },
    {
      en: 'The total, excluding VAT, of minor contracts (under 40,000 euros for works and 15,000 for services and supplies, awarded without a tender) published that month. Many bodies publish them all at once every quarter, so a month\'s figure also includes contracts from earlier months.',
      ca: 'El que sumen, sense IVA, els contractes menors (de menys de 40.000 euros en obres i de 15.000 en serveis i subministraments, que s\'adjudiquen sense concurs) publicats aquell mes. Molts òrgans els publiquen de cop cada trimestre, així que la dada d\'un mes recull també contractes de mesos anteriors.',
      gl: 'O que suman, sen IVE, os contratos menores (de menos de 40.000 euros en obras e de 15.000 en servizos e subministracións, que se adxudican sen concurso) publicados ese mes. Moitos órganos publícanos de golpe cada trimestre, así que o dato dun mes recolle tamén contratos de meses anteriores.',
      eu: 'Hilabete horretan argitaratutako kontratu txikien batura, BEZik gabe (obretan 40.000 euro baino gutxiagokoak eta zerbitzu eta horniduretan 15.000 baino gutxiagokoak, lehiaketarik gabe esleitzen direnak). Organo askok hiruhilekoan behin argitaratzen dituzte denak batera; beraz, hilabete bateko datuak aurreko hilabeteetako kontratuak ere jasotzen ditu.',
    }),
  'contratos-una-oferta-pct': f(
    { en: 'Public contracts awarded with a single bid', ca: 'Contractes públics adjudicats amb una sola oferta', gl: 'Contratos públicos adxudicados cunha soa oferta', eu: 'Eskaintza bakarrarekin esleitutako kontratu publikoak' },
    {
      en: `Out of every 100 contracts awarded (excluding minor ones) that state how many bids they received, how many had only one. It is the competition measure used by the European Commission in its single market scoreboard. ${PLACSP.en}`,
      ca: `De cada 100 contractes adjudicats (sense els menors) que diuen quantes ofertes van rebre, quants en van tenir una de sola. És la mesura de competència que fa servir la Comissió Europea al seu quadre d'indicadors del mercat únic. ${PLACSP.ca}`,
      gl: `De cada 100 contratos adxudicados (sen os menores) que din cantas ofertas recibiron, cantos tiveron unha soa. É a medida de competencia que usa a Comisión Europea no seu cadro de indicadores do mercado único. ${PLACSP.gl}`,
      eu: `Zenbat eskaintza jaso zituzten adierazten duten esleitutako 100 kontratutik (txikiak kenduta), zenbatek izan zuten bakarra. Europako Batzordeak merkatu bakarreko adierazleen koadroan erabiltzen duen lehia-neurria da. ${PLACSP.eu}`,
    }),
  'contratos-sin-publicidad-pct': f(
    { en: 'Value awarded by negotiated procedure without publication', ca: 'Import adjudicat per negociat sense publicitat', gl: 'Importe adxudicado por negociado sen publicidade', eu: 'Publizitaterik gabeko prozedura negoziatuaren bidez esleitutako zenbatekoa' },
    {
      en: `Out of every 100 euros awarded (excluding minor contracts), how many were by negotiated procedure without publication, in which the body invites companies directly without prior notice (emergencies, a single possible supplier...). ${PLACSP.en}`,
      ca: `De cada 100 euros adjudicats (sense els contractes menors), quants ho van ser per procediment negociat sense publicitat, en què l'òrgan convida directament les empreses sense anunci previ (urgències, un únic proveïdor possible...). ${PLACSP.ca}`,
      gl: `De cada 100 euros adxudicados (sen os contratos menores), cantos foron por procedemento negociado sen publicidade, no que o órgano invita directamente as empresas sen anuncio previo (urxencias, un único provedor posible...). ${PLACSP.gl}`,
      eu: `Esleitutako 100 eurotik (kontratu txikiak kenduta), zenbat izan ziren publizitaterik gabeko prozedura negoziatuaren bidez; prozedura horretan organoak zuzenean gonbidatzen ditu enpresak aldez aurreko iragarkirik gabe (premiazko kasuak, hornitzaile posible bakarra...). ${PLACSP.eu}`,
    }),
  'presion-fiscal-cotizaciones': f(
    { en: 'Social contributions', ca: 'Cotitzacions socials', gl: 'Cotizacións sociais', eu: 'Gizarte-kotizazioak' },
    { en: 'What is collected in social contributions (employers, workers, self-employed and others), as a percentage of GDP. It is the part of the tax burden that is not taxes.', ca: 'El que es recapta en cotitzacions socials (empreses, treballadors, autònoms i altres), en percentatge del PIB. És la part de la pressió fiscal que no són impostos.', gl: 'O que se recada en cotizacións sociais (empresas, traballadores, autónomos e outras), en porcentaxe do PIB. É a parte da presión fiscal que non son impostos.', eu: 'Gizarte-kotizazioetan biltzen dena (enpresak, langileak, autonomoak eta beste batzuk), BPGaren ehunekotan. Zerga-presioaren zerga ez den zatia da.' }),
  'cotizaciones-empresas-pib': f(
    { en: 'Employers\' social contributions', ca: 'Cotitzacions socials de les empreses', gl: 'Cotizacións sociais das empresas', eu: 'Enpresen gizarte-kotizazioak' },
    { en: 'What companies pay in compulsory social contributions for their employees, as a percentage of GDP.', ca: 'El que paguen les empreses en cotitzacions socials obligatòries pels seus assalariats, en percentatge del PIB.', gl: 'O que pagan as empresas en cotizacións sociais obrigatorias polos seus asalariados, en porcentaxe do PIB.', eu: 'Enpresek beren soldatapekoengatik derrigorrezko gizarte-kotizazioetan ordaintzen dutena, BPGaren ehunekotan.' }),
  'cotizaciones-trabajadores-pib': f(
    { en: 'Employees\' social contributions', ca: 'Cotitzacions socials dels treballadors', gl: 'Cotizacións sociais dos traballadores', eu: 'Langileen gizarte-kotizazioak' },
    { en: 'What employees pay in compulsory social contributions (the part deducted from the payslip), as a percentage of GDP. Without the self-employed.', ca: 'El que paguen els assalariats en cotitzacions socials obligatòries (la part que es descompta de la nòmina), en percentatge del PIB. Sense els autònoms.', gl: 'O que pagan os asalariados en cotizacións sociais obrigatorias (a parte que se desconta da nómina), en porcentaxe do PIB. Sen os autónomos.', eu: 'Soldatapekoek derrigorrezko gizarte-kotizazioetan ordaintzen dutena (nominatik kentzen den zatia), BPGaren ehunekotan. Autonomoak gabe.' }),
  'impuestos-renta-personas-pib': f(
    { en: 'Personal income taxes', ca: 'Impostos sobre la renda de les persones', gl: 'Impostos sobre a renda das persoas', eu: 'Pertsonen errentaren gaineko zergak' },
    { en: 'What is collected through taxes on the income of individuals and households (in Spain, mainly personal income tax, IRPF), as a percentage of GDP.', ca: 'El que es recapta amb els impostos sobre la renda de les persones i les llars (a Espanya, sobretot l\'IRPF), en percentatge del PIB.', gl: 'O que se recada cos impostos sobre a renda das persoas e os fogares (en España, sobre todo o IRPF), en porcentaxe do PIB.', eu: 'Pertsonen eta etxeen errentaren gaineko zergekin biltzen dena (Espainian, batez ere PFEZ), BPGaren ehunekotan.' }),
  'impuesto-sociedades-pib': f(
    { en: 'Corporate profit tax', ca: 'Impost sobre els beneficis de les empreses', gl: 'Imposto sobre os beneficios das empresas', eu: 'Enpresen mozkinen gaineko zerga' },
    { en: 'What is collected through taxes on company profits (corporate income tax), as a percentage of GDP.', ca: 'El que es recapta amb els impostos sobre els beneficis de les empreses (l\'impost de societats), en percentatge del PIB.', gl: 'O que se recada cos impostos sobre os beneficios das empresas (o imposto de sociedades), en porcentaxe do PIB.', eu: 'Enpresen mozkinen gaineko zergekin (sozietate-zerga) biltzen dena, BPGaren ehunekotan.' }),
  'iva-pib': f(
    { en: 'VAT as a share of GDP', ca: 'IVA sobre el PIB', gl: 'IVE sobre o PIB', eu: 'BEZa BPGaren gainean' },
    { en: 'What is collected through VAT, as a percentage of GDP.', ca: 'El que es recapta amb l\'IVA, en percentatge del PIB.', gl: 'O que se recada co IVE, en porcentaxe do PIB.', eu: 'BEZarekin biltzen dena, BPGaren ehunekotan.' }),
  'esfuerzo-fiscal': f(
    { en: 'Tax effort (our own calculation)', ca: 'Esforç fiscal (càlcul propi)', gl: 'Esforzo fiscal (cálculo propio)', eu: 'Zerga-ahalegina (kalkulu propioa)' },
    {
      en: 'Frank index: the country\'s tax burden relative to the EU\'s, divided by its GDP per inhabitant in purchasing power parity (EU = 100). It aims to measure how costly it is to pay taxes according to each country\'s income. It is not an official statistic: no body publishes it and ¿Cómo va España? calculates it. It is criticised: by dividing by income, it raises countries with lower income even if they collect less (Bulgaria comes out above Germany). Since 2014, the first year of GDP per inhabitant in parity used by the website.',
      ca: 'Índex de Frank: la pressió fiscal del país davant la de la UE, dividida entre el seu PIB per habitant en paritat de poder de compra (UE = 100). Pretén mesurar quant costa pagar els impostos segons la renda de cada país. No és una estadística oficial: cap organisme el publica i el calcula ¿Cómo va España?. Té crítiques: en dividir entre la renda, puja els països amb menys renda encara que recaptin menys (Bulgària surt per sobre d\'Alemanya). Des del 2014, primer any del PIB per habitant en paritat que fa servir la web.',
      gl: 'Índice de Frank: a presión fiscal do país fronte á da UE, dividida entre o seu PIB por habitante en paridade de poder de compra (UE = 100). Pretende medir canto custa pagar os impostos segundo a renda de cada país. Non é unha estatística oficial: ningún organismo o publica e calcúlao ¿Cómo va España?. Ten críticas: ao dividir entre a renda, sobe os países con menos renda aínda que recaden menos (Bulgaria sae por riba de Alemaña). Desde 2014, primeiro ano do PIB por habitante en paridade que usa a web.',
      eu: 'Frank indizea: herrialdeko zerga-presioa EBrenaren aldean, bere biztanleko BPGarekin zatituta erosteko ahalmenaren parekotasunean (EB = 100). Herrialde bakoitzaren errentaren arabera zergak ordaintzea zenbat kostatzen den neurtu nahi du. Ez da estatistika ofiziala: ez du inongo erakundek argitaratzen eta ¿Cómo va España?-k kalkulatzen du. Kritikak ditu: errentarekin zatitzean, errenta txikiagoko herrialdeak igotzen ditu nahiz eta gutxiago bildu (Bulgaria Alemaniaren gainetik ateratzen da). 2014tik, webguneak erabiltzen duen parekotasuneko biztanleko BPGaren lehen urtea.',
    }),
  'pensiones-jubilacion': f(
    { en: 'Retirement pensions', ca: 'Pensions de jubilació', gl: 'Pensións de xubilación', eu: 'Erretiro-pentsioak' },
    { en: 'Number of contributory retirement pensions paid by Social Security each month.', ca: 'Nombre de pensions contributives de jubilació que paga la Seguretat Social cada mes.', gl: 'Número de pensións contributivas de xubilación que paga a Seguridade Social cada mes.', eu: 'Gizarte Segurantzak hilero ordaintzen dituen erretiro-pentsio kontributiboen kopurua.' }),
  'nomina-pensiones': f(
    { en: 'Monthly contributory pensions payroll', ca: 'Nòmina mensual de pensions contributives', gl: 'Nómina mensual de pensións contributivas', eu: 'Pentsio kontributiboen hileko nomina' },
    {
      en: 'Ordinary monthly amount of contributory pensions in force on the 1st, without extra payments. Since November 2026 the Social Security amount is used. Before, the number of pensions was multiplied by the average pension rounded to cents, which introduces small differences.',
      ca: 'Import mensual ordinari de les pensions contributives vigents el dia 1, sense pagues extraordinàries. Des del novembre de 2026 es pren l\'import de la Seguretat Social. Abans es multiplicava el nombre de pensions per la pensió mitjana arrodonida a cèntims, cosa que introdueix petites diferències.',
      gl: 'Importe mensual ordinario das pensións contributivas vixentes o día 1, sen pagas extraordinarias. Desde novembro de 2026 tómase o importe da Seguridade Social. Antes multiplicábase o número de pensións pola pensión media redondeada a céntimos, o que introduce pequenas diferenzas.',
      eu: 'Hilaren 1ean indarrean dauden pentsio kontributiboen hileko zenbateko arrunta, aparteko ordainsaririk gabe. 2026ko azarotik Gizarte Segurantzaren zenbatekoa hartzen da. Lehen, pentsio kopurua zentimotara biribildutako batez besteko pentsioarekin biderkatzen zen, eta horrek alde txikiak sartzen ditu.',
    }),
  'pensiones-no-contributivas': f(
    { en: 'Non-contributory pensions', ca: 'Pensions no contributives', gl: 'Pensións non contributivas', eu: 'Pentsio ez-kontributiboak' },
    {
      en: 'Non-contributory retirement and disability pensions on the payroll in the month: those received by people who have not contributed enough for a contributory pension and do not have other sufficient income. It includes Navarre and the Basque Country. The series starts in January 2026; before, IMSERSO only gives the annual figure.',
      ca: 'Pensions no contributives de jubilació i incapacitat en nòmina el mes: les que cobren els qui no han cotitzat prou per a una de contributiva i no tenen altres ingressos suficients. Inclou Navarra i el País Basc. La sèrie comença el gener de 2026; abans, l\'IMSERSO només dona la dada anual.',
      gl: 'Pensións non contributivas de xubilación e incapacidade en nómina no mes: as que cobran quen non cotizou o bastante para unha contributiva e non ten outros ingresos suficientes. Inclúe Navarra e o País Vasco. A serie comeza en xaneiro de 2026; antes, o IMSERSO só dá o dato anual.',
      eu: 'Hilean nominan dauden erretiro- eta ezintasun-pentsio ez-kontributiboak: kontributibo baterako behar adina kotizatu ez dutenek eta beste diru-sarrera nahikorik ez dutenek jasotzen dituztenak. Nafarroa eta Euskadi barne. Seriea 2026ko urtarrilean hasten da; lehen, IMSERSOk urteko datua bakarrik ematen du.',
    }),
  'pension-no-contributiva-media': f(
    { en: 'Average non-contributory pension', ca: 'Pensió no contributiva mitjana', gl: 'Pensión non contributiva media', eu: 'Batez besteko pentsio ez-kontributiboa' },
    {
      en: 'Gross amount of the monthly payroll of non-contributory pensions divided by the number of pensions. June and November have no figure: in those months the payroll includes the extra payment, which is not the same as the monthly instalment.',
      ca: 'Import brut de la nòmina mensual de les pensions no contributives entre el nombre de pensions. Juny i novembre no tenen dada: aquests mesos la nòmina porta la paga extra, que no és igual que la mensualitat.',
      gl: 'Importe bruto da nómina mensual das pensións non contributivas entre o número de pensións. Xuño e novembro non teñen dato: eses meses a nómina leva a paga extra, que non é igual ca a mensualidade.',
      eu: 'Pentsio ez-kontributiboen hileko nominaren zenbateko gordina, pentsio kopuruarekin zatituta. Ekainak eta azaroak ez dute daturik: hilabete horietan nominak aparteko ordainsaria darama, ez baita hileko ordainketaren berdina.',
    }),
  'pension-media-jubilacion': f(
    { en: 'Average retirement pension', ca: 'Pensió mitjana de jubilació', gl: 'Pensión media de xubilación', eu: 'Batez besteko erretiro-pentsioa' },
    mas({ en: 'Average nominal monthly amount, in current euros, of contributory retirement pensions in force on the 1st of each month.', ca: 'Import mitjà mensual nominal, en euros corrents, de les pensions contributives de jubilació en vigor el dia 1 de cada mes.', gl: 'Importe medio mensual nominal, en euros correntes, das pensións contributivas de xubilación en vigor o día 1 de cada mes.', eu: 'Hilabete bakoitzeko 1ean indarrean dauden erretiro-pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan.' }, NOMINAL)),
  'pension-media-hombres': f(
    { en: 'Average pension of men', ca: 'Pensió mitjana dels homes', gl: 'Pensión media dos homes', eu: 'Gizonen batez besteko pentsioa' },
    {
      en: `Average nominal monthly amount, in current euros, of contributory pensions received by men ${CLASES.en} ${NOMINAL.en}`,
      ca: `Import mitjà mensual nominal, en euros corrents, de les pensions contributives que cobren els homes ${CLASES.ca} ${NOMINAL.ca}`,
      gl: `Importe medio mensual nominal, en euros correntes, das pensións contributivas que cobran os homes ${CLASES.gl} ${NOMINAL.gl}`,
      eu: `Gizonek jasotzen dituzten pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan ${CLASES.eu} ${NOMINAL.eu}`,
    }),
  'pension-media-mujeres': f(
    { en: 'Average pension of women', ca: 'Pensió mitjana de les dones', gl: 'Pensión media das mulleres', eu: 'Emakumeen batez besteko pentsioa' },
    {
      en: `Average nominal monthly amount, in current euros, of contributory pensions received by women ${CLASES.en} More than two million are widowhood pensions, received mainly by women and lower than retirement pensions. ${NOMINAL.en}`,
      ca: `Import mitjà mensual nominal, en euros corrents, de les pensions contributives que cobren les dones ${CLASES.ca} Més de dos milions són de viduïtat, que cobren sobretot dones i són més baixes que les de jubilació. ${NOMINAL.ca}`,
      gl: `Importe medio mensual nominal, en euros correntes, das pensións contributivas que cobran as mulleres ${CLASES.gl} Máis de dous millóns son de viuvez, que cobran sobre todo mulleres e son máis baixas ca as de xubilación. ${NOMINAL.gl}`,
      eu: `Emakumeek jasotzen dituzten pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan ${CLASES.eu} Bi milioi baino gehiago alarguntasunekoak dira, batez ere emakumeek jasotzen dituztenak eta erretirokoak baino txikiagoak. ${NOMINAL.eu}`,
    }),
  'pension-media-jubilacion-hombres': f(
    { en: 'Average retirement pension of men', ca: 'Pensió mitjana de jubilació dels homes', gl: 'Pensión media de xubilación dos homes', eu: 'Gizonen batez besteko erretiro-pentsioa' },
    mas({ en: 'Average nominal monthly amount, in current euros, of contributory retirement pensions received by men, on the 1st of each month.', ca: 'Import mitjà mensual nominal, en euros corrents, de les pensions contributives de jubilació que cobren els homes, el dia 1 de cada mes.', gl: 'Importe medio mensual nominal, en euros correntes, das pensións contributivas de xubilación que cobran os homes, o día 1 de cada mes.', eu: 'Gizonek jasotzen dituzten erretiro-pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan, hilabete bakoitzeko 1ean.' }, NOMINAL)),
  'pension-media-jubilacion-mujeres': f(
    { en: 'Average retirement pension of women', ca: 'Pensió mitjana de jubilació de les dones', gl: 'Pensión media de xubilación das mulleres', eu: 'Emakumeen batez besteko erretiro-pentsioa' },
    mas({ en: 'Average nominal monthly amount, in current euros, of contributory retirement pensions received by women, on the 1st of each month.', ca: 'Import mitjà mensual nominal, en euros corrents, de les pensions contributives de jubilació que cobren les dones, el dia 1 de cada mes.', gl: 'Importe medio mensual nominal, en euros correntes, das pensións contributivas de xubilación que cobran as mulleres, o día 1 de cada mes.', eu: 'Emakumeek jasotzen dituzten erretiro-pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan, hilabete bakoitzeko 1ean.' }, NOMINAL)),
  // Pensiones por clase (17-12-2026).
  'pensiones-viudedad': f(
    { en: 'Widowhood pensions', ca: 'Pensions de viduïtat', gl: 'Pensións de viuvez', eu: 'Alarguntasun-pentsioak' },
    {
      en: 'Number of contributory widowhood pensions paid by the Social Security on the 1st of each month: those received by the spouse or partner of a worker or pensioner who has died. They can be received together with a pension of one\'s own, so these are pensions, not people.',
      ca: 'Nombre de pensions contributives de viduïtat que paga la Seguretat Social el dia 1 de cada mes: les que cobra el cònjuge o la parella d\'un treballador o pensionista que ha mort. Es poden cobrar alhora que una pensió pròpia, així que són pensions, no persones.',
      gl: 'Número de pensións contributivas de viuvez que paga a Seguridade Social o día 1 de cada mes: as que cobra o cónxuxe ou a parella dun traballador ou pensionista que morreu. Pódense cobrar á vez ca unha pensión propia, así que son pensións, non persoas.',
      eu: 'Gizarte Segurantzak hil bakoitzaren 1ean ordaintzen dituen alarguntasun-pentsio kontributiboen kopurua: hil den langile edo pentsiodun baten ezkontideak edo bikotekideak jasotzen dituenak. Norberaren pentsioarekin batera jaso daitezke; beraz, pentsioak dira, ez pertsonak.',
    }),
  'pension-media-viudedad': f(
    { en: 'Average widowhood pension', ca: 'Pensió mitjana de viduïtat', gl: 'Pensión media de viuvez', eu: 'Batez besteko alarguntasun-pentsioa' },
    {
      en: `Average nominal monthly amount, in current euros, of contributory widowhood pensions, on the 1st of each month. It is the average per pension, not per person: whoever receives it may also have a pension of their own. ${NOMINAL.en}`,
      ca: `Import mitjà mensual nominal, en euros corrents, de les pensions contributives de viduïtat, el dia 1 de cada mes. És la mitjana per pensió, no per persona: qui la cobra pot tenir a més una pensió pròpia. ${NOMINAL.ca}`,
      gl: `Importe medio mensual nominal, en euros correntes, das pensións contributivas de viuvez, o día 1 de cada mes. É a media por pensión, non por persoa: quen a cobra pode ter ademais unha pensión propia. ${NOMINAL.gl}`,
      eu: `Alarguntasun-pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan, hil bakoitzaren 1ean. Pentsioko batez bestekoa da, ez pertsonakoa: jasotzen duenak bere pentsioa ere izan dezake. ${NOMINAL.eu}`,
    }),
  'pensiones-incapacidad-permanente': f(
    { en: 'Permanent disability pensions', ca: 'Pensions d\'incapacitat permanent', gl: 'Pensións de incapacidade permanente', eu: 'Ezintasun iraunkorreko pentsioak' },
    {
      en: 'Number of contributory permanent disability pensions paid by the Social Security on the 1st of each month: those of people who cannot go on working, at all or in their occupation, because of an illness or an accident. On turning 65 they are counted as retirement pensions.',
      ca: 'Nombre de pensions contributives d\'incapacitat permanent que paga la Seguretat Social el dia 1 de cada mes: les dels qui no poden continuar treballant, del tot o en la seva professió, per una malaltia o un accident. En complir 65 anys passen a comptar-se com a pensions de jubilació.',
      gl: 'Número de pensións contributivas de incapacidade permanente que paga a Seguridade Social o día 1 de cada mes: as de quen non pode seguir traballando, de todo ou na súa profesión, por unha enfermidade ou un accidente. Ao cumprir 65 anos pasan a contarse como pensións de xubilación.',
      eu: 'Gizarte Segurantzak hil bakoitzaren 1ean ordaintzen dituen ezintasun iraunkorreko pentsio kontributiboen kopurua: gaixotasun edo istripu baten ondorioz lanean jarraitu ezin dutenenak, erabat edo beren lanbidean. 65 urte betetzean erretiro-pentsio gisa zenbatzen dira.',
    }),
  'pension-media-incapacidad-permanente': f(
    { en: 'Average permanent disability pension', ca: 'Pensió mitjana d\'incapacitat permanent', gl: 'Pensión media de incapacidade permanente', eu: 'Ezintasun iraunkorreko batez besteko pentsioa' },
    {
      en: `Average nominal monthly amount, in current euros, of contributory permanent disability pensions, on the 1st of each month. On turning 65, these pensions are counted as retirement pensions. ${NOMINAL.en}`,
      ca: `Import mitjà mensual nominal, en euros corrents, de les pensions contributives d'incapacitat permanent, el dia 1 de cada mes. En complir 65 anys, aquestes pensions passen a comptar-se com de jubilació. ${NOMINAL.ca}`,
      gl: `Importe medio mensual nominal, en euros correntes, das pensións contributivas de incapacidade permanente, o día 1 de cada mes. Ao cumprir 65 anos, estas pensións pasan a contarse como de xubilación. ${NOMINAL.gl}`,
      eu: `Ezintasun iraunkorreko pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan, hil bakoitzaren 1ean. 65 urte betetzean, pentsio hauek erretirokotzat zenbatzen dira. ${NOMINAL.eu}`,
    }),
  'pensiones-orfandad': f(
    { en: 'Orphan\'s pensions', ca: 'Pensions d\'orfenesa', gl: 'Pensións de orfandade', eu: 'Zurztasun-pentsioak' },
    {
      en: 'Number of contributory orphan\'s pensions paid by the Social Security on the 1st of each month: those received by the children of a worker or pensioner who has died, while they are minors or young, or with no age limit if they have a disability.',
      ca: 'Nombre de pensions contributives d\'orfenesa que paga la Seguretat Social el dia 1 de cada mes: les que cobren els fills d\'un treballador o pensionista que ha mort, mentre són menors o joves, o sense límit d\'edat si tenen una incapacitat.',
      gl: 'Número de pensións contributivas de orfandade que paga a Seguridade Social o día 1 de cada mes: as que cobran os fillos dun traballador ou pensionista que morreu, mentres son menores ou novos, ou sen límite de idade se teñen unha incapacidade.',
      eu: 'Gizarte Segurantzak hil bakoitzaren 1ean ordaintzen dituen zurztasun-pentsio kontributiboen kopurua: hil den langile edo pentsiodun baten seme-alabek jasotzen dituztenak, adingabeak edo gazteak diren bitartean, edo adin-mugarik gabe ezintasunen bat badute.',
    }),
  'pension-media-orfandad': f(
    { en: 'Average orphan\'s pension', ca: 'Pensió mitjana d\'orfenesa', gl: 'Pensión media de orfandade', eu: 'Batez besteko zurztasun-pentsioa' },
    {
      en: `Average nominal monthly amount, in current euros, of contributory orphan's pensions, on the 1st of each month. ${NOMINAL.en}`,
      ca: `Import mitjà mensual nominal, en euros corrents, de les pensions contributives d'orfenesa, el dia 1 de cada mes. ${NOMINAL.ca}`,
      gl: `Importe medio mensual nominal, en euros correntes, das pensións contributivas de orfandade, o día 1 de cada mes. ${NOMINAL.gl}`,
      eu: `Zurztasun-pentsio kontributiboen hileko batez besteko zenbateko nominala, euro korronteetan, hil bakoitzaren 1ean. ${NOMINAL.eu}`,
    }),
  'gasto-pensiones-pib': f(
    { en: 'Spending on pension cash benefits (ESSPROS)', ca: 'Despesa en prestacions monetàries de pensions (ESSPROS)', gl: 'Gasto en prestacións monetarias de pensións (ESSPROS)', eu: 'Pentsioen diruzko prestazioetako gastua (ESSPROS)' },
    {
      en: 'Pension cash benefits of the public and private social protection schemes covered by ESSPROS. It excludes individual arrangements outside those schemes. The EU aggregate divides joint spending by joint GDP. Public spending by function (COFOG) and the Social Security payroll have different coverage.',
      ca: 'Prestacions monetàries de pensions dels sistemes de protecció social públics i privats coberts per ESSPROS. Exclou els acords individuals aliens a aquests sistemes. L\'agregat de la UE divideix la despesa conjunta pel PIB conjunt. La despesa pública per funcions (COFOG) i la nòmina de la Seguretat Social tenen cobertures diferents.',
      gl: 'Prestacións monetarias de pensións dos sistemas de protección social públicos e privados cubertos por ESSPROS. Exclúe os acordos individuais alleos a eses sistemas. O agregado da UE divide o gasto conxunto polo PIB conxunto. O gasto público por funcións (COFOG) e a nómina da Seguridade Social teñen coberturas distintas.',
      eu: 'ESSPROSek hartzen dituen gizarte-babeseko sistema publiko eta pribatuen pentsioen diruzko prestazioak. Sistema horietatik kanpoko akordio indibidualak kanpoan uzten ditu. EBren agregatuak gastu bateratua BPG bateratuarekin zatitzen du. Funtzioen araberako gastu publikoak (COFOG) eta Gizarte Segurantzaren nominak estaldura desberdinak dituzte.',
    }),
  'deuda-publica-euros': f(
    { en: 'Public debt in euros', ca: 'Deute públic en euros', gl: 'Débeda pública en euros', eu: 'Zor publikoa eurotan' },
    { en: 'Everything owed by Spain\'s public administrations, in billions of euros.', ca: 'Tot el que deuen les administracions públiques espanyoles, en milers de milions d\'euros.', gl: 'Todo o que deben as administracións públicas españolas, en miles de millóns de euros.', eu: 'Espainiako administrazio publikoek zor duten guztia, milaka milioi eurotan.' }),
  'deuda-estado-euros': DEUDA(
    { en: 'the central government (the State and its bodies)', ca: 'l\'Administració central (l\'Estat i els seus organismes)', gl: 'a Administración central (o Estado e os seus organismos)', eu: 'Administrazio zentralaren (Estatua eta bere erakundeak)' },
    { en: 'Debt of the State and its agencies', ca: 'Deute de l\'Estat i els seus organismes', gl: 'Débeda do Estado e os seus organismos', eu: 'Estatuaren eta bere erakundeen zorra' }, false),
  'deuda-estado-pib': DEUDA(
    { en: 'the central government (the State and its bodies)', ca: 'l\'Administració central (l\'Estat i els seus organismes)', gl: 'a Administración central (o Estado e os seus organismos)', eu: 'Administrazio zentralaren (Estatua eta bere erakundeak)' },
    { en: 'Debt of the State and its agencies', ca: 'Deute de l\'Estat i els seus organismes', gl: 'Débeda do Estado e os seus organismos', eu: 'Estatuaren eta bere erakundeen zorra' }, true),
  'deuda-estado-tipo-medio': f(
    { en: 'Average interest rate on State debt', ca: 'Interès mitjà del deute de l\'Estat', gl: 'Xuro medio da débeda do Estado', eu: 'Estatuaren zorraren batez besteko interesa' },
    {
      en: 'Average interest rate on all State debt in euros still outstanding at the end of the month (bills, bonds, obligations and loans), according to the rate at which each security was issued. It rises slowly, as old debt is replaced by new debt.',
      ca: 'Tipus d\'interès mitjà de tot el deute de l\'Estat en euros que continua viu en acabar el mes (lletres, bons, obligacions i préstecs), segons l\'interès al qual es va emetre cada títol. Puja a poc a poc, a mesura que el deute vell es canvia per deute nou.',
      gl: 'Tipo de xuro medio de toda a débeda do Estado en euros que segue viva ao rematar o mes (letras, bonos, obrigas e préstamos), segundo o xuro ao que se emitiu cada título. Sobe devagar, a medida que a débeda vella se cambia por débeda nova.',
      eu: 'Hilabete amaieran bizirik dagoen Estatuaren euro-zor guztiaren batez besteko interes-tasa (letrak, bonuak, obligazioak eta maileguak), titulu bakoitza jaulki zen interesaren arabera. Poliki igotzen da, zor zaharra zor berriagatik aldatzen den heinean.',
    }),
  'deuda-estado-coste-emisiones': f(
    { en: 'Interest rate on new State debt', ca: 'Interès del deute nou de l\'Estat', gl: 'Xuro da débeda nova do Estado', eu: 'Estatuaren zor berriaren interesa' },
    {
      en: 'Average yield of the debt the State issues in the month, across all maturities (bills, bonds and obligations), weighted by the amount issued. It is what it costs the State to borrow today.',
      ca: 'Rendiment mitjà del deute que l\'Estat emet al mes, de tots els terminis (lletres, bons i obligacions), ponderat pel que s\'ha emès. És el que li costa a l\'Estat demanar prestat avui.',
      gl: 'Rendemento medio da débeda que o Estado emite no mes, de todos os prazos (letras, bonos e obrigas), ponderado polo emitido. É o que lle custa ao Estado pedir prestado hoxe.',
      eu: 'Estatuak hilean jaulkitzen duen zorraren batez besteko errendimendua, epe guztietakoa (letrak, bonuak eta obligazioak), jaulkitakoaren arabera haztatua. Estatuari gaur mailegua eskatzea kostatzen zaiona da.',
    }),
  'deuda-estado-vida-media': f(
    { en: 'Average life of State debt', ca: 'Vida mitjana del deute de l\'Estat', gl: 'Vida media da débeda do Estado', eu: 'Estatuaren zorraren batez besteko bizitza' },
    {
      en: 'Average number of years left to repay State debt at the end of the month, including foreign-currency and assumed debt. The longer it is, the longer it takes for an interest rate rise to be felt. The Treasury gives it month by month since January 2025.',
      ca: 'Anys que falten de mitjana per tornar el deute de l\'Estat en acabar el mes, inclòs el deute en divises i l\'assumit. Com més llarga, més triga a notar-se una pujada dels tipus d\'interès. El Tresor la dona mes a mes des del gener de 2025.',
      gl: 'Anos que faltan de media para devolver a débeda do Estado ao rematar o mes, incluída a débeda en divisas e a asumida. Canto máis longa, máis tarda en notarse unha suba dos tipos de xuro. O Tesouro dáa mes a mes desde xaneiro de 2025.',
      eu: 'Hilabete amaieran Estatuaren zorra itzultzeko batez beste falta diren urteak, dibisetako zorra eta bere gain hartutakoa barne. Zenbat eta luzeagoa, orduan eta gehiago behar du interes-tasen igoera bat nabaritzeko. Altxorrak hilez hile ematen du 2025eko urtarriletik.',
    }),
  'deuda-estado-no-residentes': f(
    { en: 'State debt held by non-residents', ca: 'Deute de l\'Estat en mans de no residents', gl: 'Débeda do Estado en mans de non residentes', eu: 'Egoiliar ez direnen esku dagoen Estatuaren zorra' },
    {
      en: `Share of State debt (bills, bonds and obligations, counting stripped principals) held by investors not resident in Spain, as a percentage of the total, at the end of the month. ${TESORO.en}`,
      ca: `Part del deute de l'Estat (lletres, bons i obligacions, comptant els principals segregats) que tenen inversors que no resideixen a Espanya, en percentatge del total, en acabar el mes. ${TESORO.ca}`,
      gl: `Parte da débeda do Estado (letras, bonos e obrigas, contando os principais segregados) que teñen investidores que non residen en España, en porcentaxe do total, ao rematar o mes. ${TESORO.gl}`,
      eu: `Espainian bizi ez diren inbertitzaileek duten Estatuaren zorraren zatia (letrak, bonuak eta obligazioak, printzipal segregatuak kontatuta), guztizkoaren ehunekotan, hilabete amaieran. ${TESORO.eu}`,
    }),
  'deuda-estado-banco-espana': f(
    { en: 'State debt held by the Bank of Spain', ca: 'Deute de l\'Estat en mans del Banc d\'Espanya', gl: 'Débeda do Estado en mans do Banco de España', eu: 'Espainiako Bankuaren esku dagoen Estatuaren zorra' },
    {
      en: `Share of State debt (bills, bonds and obligations, counting stripped principals) held by the Bank of Spain, as a percentage of the total, at the end of the month. It grew with the Eurosystem's debt purchases from 2015 and has been falling since it stopped reinvesting what matures. ${TESORO.en}`,
      ca: `Part del deute de l'Estat (lletres, bons i obligacions, comptant els principals segregats) que té el Banc d'Espanya, en percentatge del total, en acabar el mes. Va créixer amb les compres de deute de l'Eurosistema des del 2015 i baixa des que va deixar de reinvertir el que venç. ${TESORO.ca}`,
      gl: `Parte da débeda do Estado (letras, bonos e obrigas, contando os principais segregados) que ten o Banco de España, en porcentaxe do total, ao rematar o mes. Creceu coas compras de débeda do Eurosistema desde 2015 e baixa desde que deixou de reinvestir o que vence. ${TESORO.gl}`,
      eu: `Espainiako Bankuak duen Estatuaren zorraren zatia (letrak, bonuak eta obligazioak, printzipal segregatuak kontatuta), guztizkoaren ehunekotan, hilabete amaieran. Eurosistemaren zor-erosketekin hazi zen 2015etik, eta jaisten ari da mugaeguneratzen dena berriro inbertitzeari utzi zionetik. ${TESORO.eu}`,
    }),
  'deuda-comunidades-euros': DEUDA(
    { en: 'the autonomous regions', ca: 'les comunitats autònomes', gl: 'as comunidades autónomas', eu: 'Autonomia-erkidegoen' },
    { en: 'Debt of the autonomous regions', ca: 'Deute de les comunitats autònomes', gl: 'Débeda das comunidades autónomas', eu: 'Autonomia-erkidegoen zorra' }, false),
  'deuda-comunidades-pib': DEUDA(
    { en: 'the autonomous regions', ca: 'les comunitats autònomes', gl: 'as comunidades autónomas', eu: 'Autonomia-erkidegoen' },
    { en: 'Debt of the autonomous regions', ca: 'Deute de les comunitats autònomes', gl: 'Débeda das comunidades autónomas', eu: 'Autonomia-erkidegoen zorra' }, true,
    { en: 'On the map, each region\'s debt is compared with that region\'s GDP.', ca: 'Al mapa, el deute de cada comunitat es compara amb el PIB d\'aquella comunitat.', gl: 'No mapa, a débeda de cada comunidade compárase co PIB desa comunidade.', eu: 'Mapan, erkidego bakoitzaren zorra erkidego horren BPGarekin alderatzen da.' }),
  'deficit-estado-mes': f(
    { en: 'State deficit so far this year', ca: 'Dèficit de l\'Estat en el que va d\'any', gl: 'Déficit do Estado no que vai de ano', eu: 'Estatuaren defizita urtean orain arte' },
    {
      en: 'What the State takes in minus what it spends from January to the month, in national accounts, in millions of euros. Negative means deficit. It is the year-to-date total (January, one month; December, the whole year): it is compared with the same month of the previous year. Only the State, without Social Security, the regions or municipalities. It comes out about 40 days after the end of the month.',
      ca: 'El que ingressa l\'Estat menys el que gasta des del gener fins al mes, en comptabilitat nacional, en milions d\'euros. Negatiu vol dir dèficit. És l\'acumulat de l\'any (gener, un mes; desembre, l\'any sencer): es compara amb el mateix mes de l\'any anterior. Només l\'Estat, sense la Seguretat Social, les comunitats ni els ajuntaments. Surt uns 40 dies després d\'acabar el mes.',
      gl: 'O que ingresa o Estado menos o que gasta desde xaneiro ata o mes, en contabilidade nacional, en millóns de euros. Negativo significa déficit. É o acumulado do ano (xaneiro, un mes; decembro, o ano enteiro): compárase co mesmo mes do ano anterior. Só o Estado, sen a Seguridade Social, as comunidades nin os concellos. Sae uns 40 días despois de rematar o mes.',
      eu: 'Estatuak urtarriletik hilabete horretara arte jasotzen duena ken gastatzen duena, kontabilitate nazionalean, milioi eurotan. Negatiboak defizita esan nahi du. Urteko metatua da (urtarrila, hilabete bat; abendua, urte osoa): aurreko urteko hilabete berarekin alderatzen da. Estatua bakarrik, Gizarte Segurantza, erkidegoak eta udalak gabe. Hilabetea amaitu eta 40 egun ingurura argitaratzen da.',
    }),
  'deficit-estado-mes-pib': f(
    { en: 'State deficit so far this year (% of GDP)', ca: 'Dèficit de l\'Estat en el que va d\'any (% del PIB)', gl: 'Déficit do Estado no que vai de ano (% do PIB)', eu: 'Estatuaren defizita urtean orain arte (BPGaren %)' },
    {
      en: 'The State balance from January to the month, as a percentage of the year\'s GDP, as calculated by the IGAE. Negative means deficit. It is the year-to-date total: it is compared with the same month of the previous year. Only the State, without Social Security, the regions or municipalities.',
      ca: 'El saldo de l\'Estat des del gener fins al mes, en percentatge del PIB de l\'any, tal com el calcula la IGAE. Negatiu vol dir dèficit. És l\'acumulat de l\'any: es compara amb el mateix mes de l\'any anterior. Només l\'Estat, sense la Seguretat Social, les comunitats ni els ajuntaments.',
      gl: 'O saldo do Estado desde xaneiro ata o mes, en porcentaxe do PIB do ano, tal como o calcula a IGAE. Negativo significa déficit. É o acumulado do ano: compárase co mesmo mes do ano anterior. Só o Estado, sen a Seguridade Social, as comunidades nin os concellos.',
      eu: 'Estatuaren saldoa urtarriletik hilabete horretara arte, urteko BPGaren ehunekotan, IGAEk kalkulatzen duen bezala. Negatiboak defizita esan nahi du. Urteko metatua da: aurreko urteko hilabete berarekin alderatzen da. Estatua bakarrik, Gizarte Segurantza, erkidegoak eta udalak gabe.',
    }),
  'deficit-comunidades-pib': f(
    { en: 'Regional government deficit (% of GDP)', ca: 'Dèficit de les comunitats autònomes (% del PIB)', gl: 'Déficit das comunidades autónomas (% do PIB)', eu: 'Autonomia-erkidegoen defizita (BPGaren %)' },
    {
      en: 'Difference between what the autonomous regions take in and what they spend in the year, in national accounts. Negative means deficit. For the whole, as a percentage of Spain\'s GDP; on the map, each region\'s as a percentage of its own GDP. The latest year is provisional. Ceuta and Melilla are not included: the IGAE counts them with the municipalities.',
      ca: 'Diferència entre el que ingressen i el que gasten les comunitats autònomes durant l\'any, en comptabilitat nacional. Negatiu vol dir dèficit. Per al conjunt, en percentatge del PIB d\'Espanya; al mapa, el de cada comunitat en percentatge del seu propi PIB. L\'últim any és provisional. Ceuta i Melilla no hi són: la IGAE les compta amb els ajuntaments.',
      gl: 'Diferenza entre o que ingresan e o que gastan as comunidades autónomas no ano, en contabilidade nacional. Negativo significa déficit. Para o conxunto, en porcentaxe do PIB de España; no mapa, o de cada comunidade en porcentaxe do seu propio PIB. O último ano é provisional. Ceuta e Melilla non están: a IGAE cóntaas cos concellos.',
      eu: 'Autonomia-erkidegoek urtean jasotzen eta gastatzen dutenaren arteko aldea, kontabilitate nazionalean. Negatiboak defizita esan nahi du. Multzorako, Espainiako BPGaren ehunekotan; mapan, erkidego bakoitzarena bere BPGaren ehunekotan. Azken urtea behin-behinekoa da. Ceuta eta Melilla ez daude: IGAEk udalekin kontatzen ditu.',
    }),
  'deuda-ayuntamientos-euros': DEUDA(LOCALES,
    { en: 'Debt of municipalities and provincial councils', ca: 'Deute d\'ajuntaments i diputacions', gl: 'Débeda de concellos e deputacións', eu: 'Udalen eta diputazioen zorra' }, false),
  'deuda-ayuntamientos-pib': DEUDA(LOCALES,
    { en: 'Debt of municipalities and provincial councils', ca: 'Deute d\'ajuntaments i diputacions', gl: 'Débeda de concellos e deputacións', eu: 'Udalen eta diputazioen zorra' }, true),
  'deuda-seguridad-social-euros': DEUDA(
    { en: 'Social Security', ca: 'la Seguretat Social', gl: 'a Seguridade Social', eu: 'Gizarte Segurantzaren' },
    { en: 'Social Security debt', ca: 'Deute de la Seguretat Social', gl: 'Débeda da Seguridade Social', eu: 'Gizarte Segurantzaren zorra' }, false),
  'deuda-seguridad-social-pib': DEUDA(
    { en: 'Social Security', ca: 'la Seguretat Social', gl: 'a Seguridade Social', eu: 'Gizarte Segurantzaren' },
    { en: 'Social Security debt', ca: 'Deute de la Seguretat Social', gl: 'Débeda da Seguridade Social', eu: 'Gizarte Segurantzaren zorra' }, true),
  'deuda-publica-exterior': f(
    { en: 'Public debt held abroad', ca: 'Deute públic en mans estrangeres', gl: 'Débeda pública en mans estranxeiras', eu: 'Atzerritarren esku dagoen zor publikoa' },
    { en: 'Share of Spanish public debt held by investors from outside Spain.', ca: 'Part del deute públic espanyol que és en mans d\'inversors de fora d\'Espanya.', gl: 'Parte da débeda pública española que está en mans de investidores de fóra de España.', eu: 'Espainiatik kanpoko inbertitzaileen esku dagoen Espainiako zor publikoaren zatia.' }),
  'recaudacion-total': RECAUD(
    { en: 'all the taxes it manages', ca: 'tots els impostos que gestiona', gl: 'todos os impostos que xestiona', eu: 'kudeatzen dituen zerga guztiengatik' },
    { en: 'Tax revenue', ca: 'Recaptació d\'impostos', gl: 'Recadación de impostos', eu: 'Zerga-bilketa' }),
  'recaudacion-irpf': RECAUD(
    { en: 'personal income tax (IRPF)', ca: 'l\'impost sobre la renda de les persones físiques', gl: 'o imposto sobre a renda das persoas físicas', eu: 'pertsona fisikoen errentaren gaineko zergagatik' },
    { en: 'Personal income tax revenue', ca: 'Recaptació per IRPF', gl: 'Recadación por IRPF', eu: 'PFEZaren bilketa' }),
  'recaudacion-iva': RECAUD(
    { en: 'value added tax', ca: 'l\'impost sobre el valor afegit', gl: 'o imposto sobre o valor engadido', eu: 'balio erantsiaren gaineko zergagatik' },
    { en: 'VAT revenue', ca: 'Recaptació per IVA', gl: 'Recadación por IVE', eu: 'BEZaren bilketa' }),
  'recaudacion-sociedades': RECAUD(
    { en: 'the tax on company profits', ca: 'l\'impost sobre els beneficis de les empreses', gl: 'o imposto sobre os beneficios das empresas', eu: 'enpresen mozkinen gaineko zergagatik' },
    { en: 'Corporate income tax revenue', ca: 'Recaptació per l\'impost de societats', gl: 'Recadación polo imposto de sociedades', eu: 'Sozietate-zergaren bilketa' }),
  'recaudacion-especiales': RECAUD(
    { en: 'excise duties: fuels, tobacco, alcohol, electricity and others', ca: 'els impostos especials: carburants, tabac, alcohol, electricitat i altres', gl: 'os impostos especiais: carburantes, tabaco, alcohol, electricidade e outros', eu: 'zerga berezienegatik (erregaiak, tabakoa, alkohola, elektrizitatea eta beste batzuk)' },
    { en: 'Excise duty revenue', ca: 'Recaptació per impostos especials', gl: 'Recadación por impostos especiais', eu: 'Zerga berezien bilketa' }),
  'intereses-deuda-pib': f(
    { en: 'Interest on public debt', ca: 'Interessos del deute públic', gl: 'Xuros da débeda pública', eu: 'Zor publikoaren interesak' },
    {
      en: 'What all public administrations pay in a year in interest on their debt, as a percentage of GDP (operation D.41 of the national accounts). The latest year comes from the IGAE, which publishes it at the end of March, a few weeks before Eurostat.',
      ca: 'El que paguen en un any totes les administracions públiques pels interessos del seu deute, en percentatge del PIB (operació D.41 dels comptes nacionals). L\'últim any surt de la IGAE, que el publica a finals de març, unes setmanes abans que Eurostat.',
      gl: 'O que pagan nun ano todas as administracións públicas polos xuros da súa débeda, en porcentaxe do PIB (operación D.41 das contas nacionais). O último ano sae da IGAE, que o publica a finais de marzo, unhas semanas antes ca Eurostat.',
      eu: 'Administrazio publiko guztiek urtebetean beren zorraren interesengatik ordaintzen dutena, BPGaren ehunekotan (kontu nazionaletako D.41 eragiketa). Azken urtea IGAEtik dator, martxoaren amaieran argitaratzen baitu, Eurostat baino aste batzuk lehenago.',
    }),
  'irpf-medio-declarante': f(
    { en: 'Average income tax per tax return', ca: 'IRPF mitjà per declaració de la renda', gl: 'IRPF medio por declaración da renda', eu: 'Batez besteko PFEZa errenta-aitorpen bakoitzeko' },
    {
      en: 'What is paid on average in personal income tax per tax return: the resulting liability of the self-assessment (the tax due, almost all paid through payslip withholdings, plus what is payable or minus what is refunded when filing) divided by all returns, including those that come out at zero. A joint return counts once. The division is done by ¿Cómo va España? with the two Tax Agency figures. Without the Basque Country or Navarre, which have their own tax. Each year\'s tax year comes out at the end of the following year.',
      ca: 'El que es paga d\'IRPF de mitjana per cada declaració de la renda: la quota resultant de l\'autoliquidació (l\'impost que correspon, que es paga gairebé tot en les retencions de la nòmina, més el que surt a pagar o menys el que es retorna en declarar) entre totes les declaracions, també les que surten a zero. Una declaració conjunta compta una vegada. La divisió la fa ¿Cómo va España? amb les dues xifres de l\'Agència Tributària. Sense el País Basc ni Navarra, que tenen el seu propi impost. L\'exercici de cada any surt a finals de l\'any següent.',
      gl: 'O que se paga de IRPF de media por cada declaración da renda: a cota resultante da autoliquidación (o imposto que corresponde, que se paga case todo nas retencións da nómina, máis o que sae a pagar ou menos o que se devolve ao declarar) entre todas as declaracións, tamén as que saen a cero. Unha declaración conxunta conta unha vez. A división faina ¿Cómo va España? coas dúas cifras da Axencia Tributaria. Sen o País Vasco nin Navarra, que teñen o seu propio imposto. O exercicio de cada ano sae a finais do ano seguinte.',
      eu: 'Errenta-aitorpen bakoitzeko batez beste PFEZean ordaintzen dena: autolikidazioaren ondoriozko kuota (dagokion zerga, ia osorik nominako atxikipenetan ordaintzen dena, gehi aitortzean ordaintzeko ateratzen dena edo ken itzultzen dena) aitorpen guztiekin zatituta, zeroan ateratzen direnak ere bai. Baterako aitorpen batek behin kontatzen du. Zatiketa ¿Cómo va España?-k egiten du Zerga Agentziaren bi zifrekin. Euskadi eta Nafarroa gabe, beren zerga propioa baitute. Urte bakoitzeko ekitaldia hurrengo urtearen amaieran argitaratzen da.',
    }),
  'sueldo-alcalde': f(
    { en: 'Mayor\'s salary', ca: 'Sou de l\'alcalde', gl: 'Soldo do alcalde', eu: 'Alkatearen soldata' },
    {
      en: 'What the mayor of each municipality received in the year, gross, according to what the municipality itself declares to the Civil Service Ministry. In a municipality it is what its mayor received, whether full-time, part-time or neither (zero if unpaid). Spain, regions and provinces give the average of full-time mayors, those with no other salary. The person\'s name is not given. Municipalities that do not send their data are missing.',
      ca: 'El que va cobrar durant l\'any, en brut, l\'alcalde de cada ajuntament, segons el que el mateix ajuntament declara a Funció Pública. En un municipi és el que va percebre el seu alcalde, tingui dedicació exclusiva, parcial o cap (zero si no cobra). Espanya, comunitats i províncies donen la mitjana dels alcaldes amb dedicació exclusiva, els que no tenen cap altre sou. No es dona el nom de la persona. Hi falten els ajuntaments que no envien les seves dades.',
      gl: 'O que cobrou no ano, en bruto, o alcalde de cada concello, segundo o que o propio concello declara a Función Pública. Nun concello é o que percibiu o seu alcalde, teña dedicación exclusiva, parcial ou ningunha (cero se non cobra). España, comunidades e provincias dan a media dos alcaldes con dedicación exclusiva, os que non teñen outro soldo. Non se dá o nome da persoa. Faltan os concellos que non mandan os seus datos.',
      eu: 'Udal bakoitzeko alkateak urtean gordinean jaso zuena, udalak berak Funtzio Publikoari aitortzen dionaren arabera. Udalerri batean bere alkateak jaso zuena da, dedikazio osoa, partziala edo batere ez izan (zero ez badu kobratzen). Espainiak, erkidegoek eta probintziek dedikazio osoko alkateen batez bestekoa ematen dute, beste soldatarik ez dutenena. Ez da pertsonaren izena ematen. Beren datuak bidaltzen ez dituzten udalak falta dira.',
    }),
  'ayto-gasto-habitante': f(
    { en: 'Municipal spending per inhabitant', ca: 'Despesa de l\'ajuntament per habitant', gl: 'Gasto do concello por habitante', eu: 'Udalaren gastua biztanleko' },
    mas({ en: 'Everything the municipality spent in the year, divided by its inhabitants: staff, purchases and services, interest, grants, investment and debt repayment.', ca: 'Tot el que va gastar l\'ajuntament durant l\'any, dividit entre els seus habitants: personal, compres i serveis, interessos, subvencions, inversions i devolució de deute.', gl: 'Todo o que gastou o concello no ano, dividido entre os seus habitantes: persoal, compras e servizos, xuros, subvencións, investimentos e devolución de débeda.', eu: 'Udalak urtean gastatu zuen guztia, bere biztanleekin zatituta: langileak, erosketak eta zerbitzuak, interesak, dirulaguntzak, inbertsioak eta zorraren itzulketa.' }, AYTO)),
  'ayto-ingresos-habitante': f(
    { en: 'Municipal revenue per inhabitant', ca: 'Ingressos de l\'ajuntament per habitant', gl: 'Ingresos do concello por habitante', eu: 'Udalaren diru-sarrerak biztanleko' },
    mas({ en: 'Everything the municipality received in the year, divided by its inhabitants: its own taxes and fees, transfers from the State and the region, sales of assets and loans received.', ca: 'Tot el que va ingressar l\'ajuntament durant l\'any, dividit entre els seus habitants: impostos i taxes propis, el que li transfereixen l\'Estat i la comunitat, venda de béns i préstecs rebuts.', gl: 'Todo o que ingresou o concello no ano, dividido entre os seus habitantes: impostos e taxas propios, o que lle transfiren o Estado e a comunidade, venda de bens e préstamos recibidos.', eu: 'Udalak urtean jaso zuen guztia, bere biztanleekin zatituta: zerga eta tasa propioak, Estatuak eta erkidegoak transferitzen diotena, ondasunen salmenta eta jasotako maileguak.' }, AYTO)),
  'ayto-saldo-habitante': f(
    { en: 'Municipal surplus or deficit per inhabitant', ca: 'Superàvit o dèficit de l\'ajuntament per habitant', gl: 'Superávit ou déficit do concello por habitante', eu: 'Udalaren superabita edo defizita biztanleko' },
    mas({ en: 'Non-financial revenue minus expenditure for the year (without counting loans or debt repayments), per inhabitant. Positive, the municipality took in more than it spent; negative, it spent more. It is the budget balance, not the national accounts deficit.', ca: 'Ingressos menys despeses no financers de l\'any (sense comptar préstecs ni devolucions de deute), per habitant. En positiu, l\'ajuntament va ingressar més del que va gastar; en negatiu, va gastar més. És el saldo pressupostari, no el dèficit de la comptabilitat nacional.', gl: 'Ingresos menos gastos non financeiros do ano (sen contar préstamos nin devolucións de débeda), por habitante. En positivo, o concello ingresou máis do que gastou; en negativo, gastou máis. É o saldo orzamentario, non o déficit da contabilidade nacional.', eu: 'Urteko diru-sarrera ken gastu ez-finantzarioak (maileguak eta zor-itzulketak kontatu gabe), biztanleko. Positiboan, udalak gastatu zuena baino gehiago jaso zuen; negatiboan, gehiago gastatu zuen. Aurrekontu-saldoa da, ez kontabilitate nazionaleko defizita.' }, AYTO)),
  'ayto-impuestos-habitante': f(
    { en: 'Municipal taxes and fees per inhabitant', ca: 'Impostos i taxes municipals per habitant', gl: 'Impostos e taxas municipais por habitante', eu: 'Udal-zergak eta -tasak biztanleko' },
    mas({ en: 'What the municipality collected in the year through its taxes (property tax IBI, vehicle tax, business tax IAE, land value gains, construction and its share of State taxes) and its fees and public prices, divided by its inhabitants. It is not what each resident pays: businesses and owners who do not live there also pay.', ca: 'El que l\'ajuntament va recaptar durant l\'any amb els seus impostos (IBI, vehicles, IAE, plusvàlua, construccions i la part cedida dels de l\'Estat) i les seves taxes i preus públics, dividit entre els seus habitants. No és el que paga cada veí: també paguen les empreses i els propietaris que no hi viuen.', gl: 'O que o concello recadou no ano cos seus impostos (IBI, vehículos, IAE, plusvalía, construcións e a parte cedida dos do Estado) e as súas taxas e prezos públicos, dividido entre os seus habitantes. Non é o que paga cada veciño: tamén pagan as empresas e os donos que non viven alí.', eu: 'Udalak urtean bere zergekin (OHZ, ibilgailuak, JEZ, gainbalioa, eraikuntzak eta Estatuarenetatik lagatako zatia) eta bere tasa eta prezio publikoekin bildu zuena, bere biztanleekin zatituta. Ez da bizilagun bakoitzak ordaintzen duena: enpresek eta bertan bizi ez diren jabeek ere ordaintzen dute.' }, AYTO)),
  'ayto-personal-habitante': f(
    { en: 'Municipal staff spending per inhabitant', ca: 'Despesa de l\'ajuntament en personal per habitant', gl: 'Gasto do concello en persoal por habitante', eu: 'Udalaren langile-gastua biztanleko' },
    mas({ en: 'Salaries and contributions of the staff of the municipality and its autonomous bodies in the year, divided by its inhabitants.', ca: 'Sous i cotitzacions del personal de l\'ajuntament i dels seus organismes autònoms durant l\'any, dividit entre els seus habitants.', gl: 'Soldos e cotizacións do persoal do concello e dos seus organismos autónomos no ano, dividido entre os seus habitantes.', eu: 'Udaleko eta bere erakunde autonomoetako langileen soldatak eta kotizazioak urtean, bere biztanleekin zatituta.' }, AYTO)),
  'ayto-inversion-habitante': f(
    { en: 'Municipal investment per inhabitant', ca: 'Inversió de l\'ajuntament per habitant', gl: 'Investimento do concello por habitante', eu: 'Udalaren inbertsioa biztanleko' },
    mas({ en: 'What the municipality invested in the year in works, buildings, equipment and other durable goods, divided by its inhabitants. It rises and falls a lot from year to year, especially in small municipalities: a single project can fill a year.', ca: 'El que va invertir l\'ajuntament durant l\'any en obres, edificis, equips i altres béns duradors, dividit entre els seus habitants. Puja i baixa molt d\'un any a l\'altre, sobretot als municipis petits: una sola obra pot omplir un any.', gl: 'O que investiu o concello no ano en obras, edificios, equipos e outros bens duradeiros, dividido entre os seus habitantes. Sobe e baixa moito dun ano a outro, sobre todo nos concellos pequenos: unha soa obra pode encher un ano.', eu: 'Udalak urtean obretan, eraikinetan, ekipoetan eta beste ondasun iraunkor batzuetan inbertitu zuena, bere biztanleekin zatituta. Asko igo eta jaisten da urte batetik bestera, batez ere udalerri txikietan: obra bakar batek urte bat bete dezake.' }, AYTO)),
  'ayto-deuda-habitante': f(
    { en: 'Municipal debt per inhabitant', ca: 'Deute de l\'ajuntament per habitant', gl: 'Débeda do concello por habitante', eu: 'Udalaren zorra biztanleko' },
    {
      en: 'What the municipality owed on 31 December (loans, credits and issued debt, the outstanding debt published by the Ministry of Finance), divided by its inhabitants on 1 January of the following year. It includes its bodies and companies that count as public administration. Spain, regions and provinces add up only municipalities, without provincial councils, island councils or associations of municipalities. Zero means it owes nothing. The Ministry of Finance publishes it once a year, around the end of June of the following year.',
      ca: 'El que devia l\'ajuntament a 31 de desembre (préstecs, crèdits i deute emès, el deute viu que publica Hisenda), dividit entre els seus habitants a 1 de gener de l\'any següent. Inclou els seus organismes i empreses que compten com a Administració pública. Espanya, comunitats i províncies sumen només els ajuntaments, sense diputacions, cabildos, consells insulars ni mancomunitats. Zero vol dir que no deu res. Hisenda el publica una vegada l\'any, cap a finals de juny de l\'any següent.',
      gl: 'O que debía o concello a 31 de decembro (préstamos, créditos e débeda emitida, a débeda viva que publica Facenda), dividido entre os seus habitantes a 1 de xaneiro do ano seguinte. Inclúe os seus organismos e empresas que contan como Administración pública. España, comunidades e provincias suman só os concellos, sen deputacións, cabidos, consellos insulares nin mancomunidades. Cero quere dicir que non debe nada. Facenda publícaa unha vez ao ano, cara a finais de xuño do ano seguinte.',
      eu: 'Udalak abenduaren 31n zor zuena (maileguak, kredituak eta jaulkitako zorra, Ogasunak argitaratzen duen zor bizia), hurrengo urteko urtarrilaren 1eko biztanleekin zatituta. Administrazio publiko gisa kontatzen diren bere erakundeak eta enpresak barne. Espainiak, erkidegoek eta probintziek udalak bakarrik batzen dituzte, diputazio, kabildo, uharte-kontseilu eta mankomunitaterik gabe. Zeroak esan nahi du ez duela ezer zor. Ogasunak urtean behin argitaratzen du, hurrengo urteko ekainaren amaiera aldera.',
    }),
  'ayto-gasto-social-habitante': f(
    { en: 'Municipal social spending per inhabitant', ca: 'Despesa social de l\'ajuntament per habitant', gl: 'Gasto social do concello por habitante', eu: 'Udalaren gizarte-gastua biztanleko' },
    mas({ en: 'What the municipality spent on social protection and promotion (social services, home help, social housing, employment promotion, pensions for its staff) in the year, divided by its inhabitants.', ca: 'El que va gastar l\'ajuntament en protecció i promoció social (serveis socials, ajuda a domicili, habitatge social, foment de l\'ocupació, pensions del seu personal) durant l\'any, dividit entre els seus habitants.', gl: 'O que gastou o concello en protección e promoción social (servizos sociais, axuda no fogar, vivenda social, fomento do emprego, pensións do seu persoal) no ano, dividido entre os seus habitantes.', eu: 'Udalak urtean gizarte-babesean eta -sustapenean gastatu zuena (gizarte-zerbitzuak, etxez etxeko laguntza, gizarte-etxebizitza, enplegu-sustapena, bere langileen pentsioak), bere biztanleekin zatituta.' }, AYTO)),
  'ibi-tipo-urbana': f(
    { en: 'Urban property tax (IBI) rate', ca: 'Tipus de l\'IBI urbà', gl: 'Tipo do IBI urbano', eu: 'Hiri-OHZaren tasa' },
    mas({ en: 'Rate of urban real estate tax (IBI) approved by each municipality: the bill is that percentage of the cadastral value, minus allowances. The law sets it between 0.4% and 1.1%. A higher rate is not always a higher bill: it also depends on when cadastral values were revised.', ca: 'Tipus de gravamen de l\'impost sobre béns immobles (IBI) de naturalesa urbana que aprova cada ajuntament: el rebut és aquest percentatge del valor cadastral, menys les bonificacions. La llei el deixa entre el 0,4 % i l\'1,1 %. Un tipus més alt no sempre és un rebut més alt: depèn també de quan es van revisar els valors cadastrals.', gl: 'Tipo de gravame do imposto sobre bens inmobles (IBI) de natureza urbana que aproba cada concello: o recibo é esa porcentaxe do valor catastral, menos as bonificacións. A lei déixao entre o 0,4 % e o 1,1 %. Un tipo máis alto non sempre é un recibo máis alto: depende tamén de cando se revisaron os valores catastrais.', eu: 'Udal bakoitzak onartzen duen hiri-izaerako ondasun higiezinen gaineko zergaren (OHZ) karga-tasa: ordainagiria balio katastralaren ehuneko hori da, hobariak kenduta. Legeak % 0,4 eta % 1,1 artean uzten du. Tasa altuagoa ez da beti ordainagiri altuagoa: balio katastralak noiz berrikusi ziren ere badago.' }, COMUN)),
  'ivtm-turismo': f(
    { en: 'Road tax on a car of 12 to 16 fiscal horsepower', ca: 'Impost de circulació d\'un cotxe de 12 a 16 cavalls fiscals', gl: 'Imposto de circulación dun coche de 12 a 16 cabalos fiscais', eu: '12 eta 16 zaldi fiskal arteko auto baten zirkulazio-zerga' },
    mas({ en: 'Annual amount of the motor vehicle tax (road tax) set by each municipality for a car of 12 to 15.99 fiscal horsepower, the band of many mid-range cars.', ca: 'Quota anual de l\'impost sobre vehicles de tracció mecànica (l\'impost de circulació) que fixa cada ajuntament per a un turisme de 12 a 15,99 cavalls fiscals, el tram de molts cotxes de gamma mitjana.', gl: 'Cota anual do imposto sobre vehículos de tracción mecánica (o imposto de circulación) que fixa cada concello para un turismo de 12 a 15,99 cabalos fiscais, o tramo de moitos coches de gama media.', eu: 'Udal bakoitzak 12 eta 15,99 zaldi fiskal arteko turismo baterako finkatzen duen trakzio mekanikoko ibilgailuen gaineko zergaren (zirkulazio-zerga) urteko kuota, gama ertaineko auto askoren tartea.' }, COMUN)),
  'icio-tipo': f(
    { en: 'Construction and works tax (ICIO) rate', ca: 'Tipus de l\'impost de construccions i obres (ICIO)', gl: 'Tipo do imposto de construcións e obras (ICIO)', eu: 'Eraikuntza eta obren gaineko zergaren (ICIO) tasa' },
    mas({ en: 'Rate of the tax on constructions, installations and works (ICIO) charged by each municipality on the cost of a project requiring a permit. The law caps it at 4%.', ca: 'Tipus de l\'impost sobre construccions, instal·lacions i obres (ICIO) que cobra cada ajuntament sobre el cost d\'una obra que necessita llicència. La llei el limita al 4 %.', gl: 'Tipo do imposto sobre construcións, instalacións e obras (ICIO) que cobra cada concello sobre o custo dunha obra que precisa licenza. A lei limítao ao 4 %.', eu: 'Udal bakoitzak lizentzia behar duen obra baten kostuaren gainean kobratzen duen eraikuntza, instalazio eta obren gaineko zergaren (ICIO) tasa. Legeak % 4an mugatzen du.' }, COMUN)),
  'deuda-publica-por-habitante': f(
    { en: 'Public debt per inhabitant', ca: 'Deute públic per habitant', gl: 'Débeda pública por habitante', eu: 'Zor publikoa biztanleko' },
    { en: 'Debt of all public administrations divided by the resident population.', ca: 'Deute del conjunt de les administracions públiques dividit entre la població resident.', gl: 'Débeda do conxunto das administracións públicas dividida entre a poboación residente.', eu: 'Administrazio publiko guztien zorra, egoiliar den biztanleriarekin zatituta.' }),
  'aod-rnb-pct': f(
    { en: 'Official development assistance', ca: 'Ajuda oficial al desenvolupament', gl: 'Axuda oficial ao desenvolvemento', eu: 'Garapenerako laguntza ofiziala' },
    { en: 'What Spain devotes to official development assistance (cooperation with developing countries, humanitarian aid and contributions to international organisations), as a percentage of its gross national income. The United Nations target is 0.7%. Until 2017 the OECD counted net disbursements; since 2018 it counts the «grant equivalent», which only adds the gift part of a loan, so the two periods are not fully comparable.', ca: 'El que Espanya destina a ajuda oficial al desenvolupament (cooperació amb països en desenvolupament, ajuda humanitària i aportacions a organismes internacionals), en percentatge de la seva renda nacional bruta. La fita de les Nacions Unides és el 0,7 %. Fins al 2017 l\'OCDE comptava els desemborsaments nets; des del 2018 compta l\'«equivalent de donació», que d\'un préstec només suma la part regalada, de manera que les dues etapes no es comparen del tot.', gl: 'O que España destina a axuda oficial ao desenvolvemento (cooperación con países en desenvolvemento, axuda humanitaria e achegas a organismos internacionais), en porcentaxe da súa renda nacional bruta. A meta das Nacións Unidas é o 0,7 %. Ata 2017 a OCDE contaba os desembolsos netos; desde 2018 conta o «equivalente de doazón», que dun préstamo só suma a parte regalada, así que as dúas etapas non se comparan de todo.', eu: 'Espainiak garapenerako laguntza ofizialera bideratzen duena (garapen-bidean dauden herrialdeekiko lankidetza, laguntza humanitarioa eta nazioarteko erakundeei egindako ekarpenak), bere errenta nazional gordinaren ehuneko gisa. Nazio Batuen helburua % 0,7 da. 2017ra arte ELGAk ordainketa garbiak zenbatzen zituen; 2018tik «dohaintza-baliokidea» zenbatzen du, mailegu batetik oparitutako zatia bakarrik batzen duena, eta beraz bi aldiak ez dira guztiz alderagarriak.' }),
  'aod-euros': f(
    { en: 'Official development assistance, in euros', ca: 'Ajuda oficial al desenvolupament, en euros', gl: 'Axuda oficial ao desenvolvemento, en euros', eu: 'Garapenerako laguntza ofiziala, eurotan' },
    { en: 'What Spain devotes each year to official development assistance, in millions of euros of each year, not adjusted for inflation. Until 2017 the OECD counted net disbursements; since 2018 it counts the «grant equivalent», which only adds the gift part of a loan, so the two periods are not fully comparable.', ca: 'El que Espanya destina cada any a ajuda oficial al desenvolupament, en milions d\'euros de cada any, sense descomptar la inflació. Fins al 2017 l\'OCDE comptava els desemborsaments nets; des del 2018 compta l\'«equivalent de donació», que d\'un préstec només suma la part regalada, de manera que les dues etapes no es comparen del tot.', gl: 'O que España destina cada ano a axuda oficial ao desenvolvemento, en millóns de euros de cada ano, sen descontar a inflación. Ata 2017 a OCDE contaba os desembolsos netos; desde 2018 conta o «equivalente de doazón», que dun préstamo só suma a parte regalada, así que as dúas etapas non se comparan de todo.', eu: 'Espainiak urtero garapenerako laguntza ofizialera bideratzen duena, urte bakoitzeko milioi eurotan, inflazioa kendu gabe. 2017ra arte ELGAk ordainketa garbiak zenbatzen zituen; 2018tik «dohaintza-baliokidea» zenbatzen du, mailegu batetik oparitutako zatia bakarrik batzen duena, eta beraz bi aldiak ez dira guztiz alderagarriak.' }),
  "gasto-discapacidad-pib": {
    en: ["Spending on disability benefits", "Social protection benefits of the disability function of the European social protection accounts (ESSPROS), as a percentage of GDP: disability pensions, other cash benefits for disability and services such as residential care, home help or rehabilitation. The latest year is provisional."],
    ca: ["Despesa en prestacions per discapacitat", "Prestacions de protecció social de la funció d'invalidesa dels comptes europeus de protecció social (SEEPROS), en percentatge del PIB: pensions d'incapacitat, altres prestacions econòmiques per discapacitat i serveis com les residències, l'ajuda a domicili o la rehabilitació. El darrer any és provisional."],
    gl: ["Gasto en prestacións por discapacidade", "Prestacións de protección social da función de invalidez das contas europeas de protección social (SEEPROS), en porcentaxe do PIB: pensións de incapacidade, outras prestacións económicas por discapacidade e servizos como as residencias, a axuda a domicilio ou a rehabilitación. O último ano é provisional."],
    eu: ["Desgaitasun-prestazioetako gastua", "Gizarte-babeseko Europako kontuetako (SEEPROS) baliaezintasun-funtzioko gizarte-babeseko prestazioak, BPGaren ehuneko gisa: ezintasun-pentsioak, desgaitasunagatiko beste prestazio ekonomiko batzuk eta zerbitzuak, hala nola egoitzak, etxez etxeko laguntza edo errehabilitazioa. Azken urtea behin-behinekoa da."],
  },
  "fondo-reserva-seguridad-social": {
    en: ["Social Security Reserve Fund", "Value of the Social Security Reserve Fund, the 'pensions piggy bank', on 31 December of each year, at acquisition price. It was fed by Social Security surpluses until 2010, was used to pay pensions between 2012 and 2019 and has been growing again since 2023 with the contribution of the Intergenerational Equity Mechanism (MEI). One figure a year, when the Social Security sends its report to Parliament, around July."],
    ca: ["Fons de Reserva de la Seguretat Social", "Valor del Fons de Reserva de la Seguretat Social, la «guardiola de les pensions», a 31 de desembre de cada any, a preu d'adquisició. Es va nodrir dels excedents de la Seguretat Social fins al 2010, es va fer servir per pagar pensions entre el 2012 i el 2019 i des del 2023 torna a créixer amb la cotització del Mecanisme d'Equitat Intergeneracional (MEI). Una dada l'any, quan la Seguretat Social envia el seu informe a les Corts, cap al juliol."],
    gl: ["Fondo de Reserva da Seguridade Social", "Valor do Fondo de Reserva da Seguridade Social, o «peto das pensións», a 31 de decembro de cada ano, a prezo de adquisición. Nutriuse dos excedentes da Seguridade Social ata 2010, usouse para pagar pensións entre 2012 e 2019 e desde 2023 volve medrar coa cotización do Mecanismo de Equidade Interxeracional (MEI). Un dato ao ano, cando a Seguridade Social envía o seu informe ás Cortes, cara a xullo."],
    eu: ["Gizarte Segurantzaren Erreserba Funtsa", "Gizarte Segurantzaren Erreserba Funtsaren balioa, «pentsioen itsulapikoa», urte bakoitzeko abenduaren 31n, eskuratze-prezioan. 2010era arte Gizarte Segurantzaren soberakinekin elikatu zen, 2012 eta 2019 artean pentsioak ordaintzeko erabili zen, eta 2023tik berriro hazten ari da Belaunaldien arteko Ekitate Mekanismoaren (MEI) kotizazioarekin. Datu bat urtean, Gizarte Segurantzak bere txostena Gorteetara bidaltzen duenean, uztaila aldera."],
  },
  "fondo-reserva-dotaciones-mei": {
    en: ["MEI contributions to the Reserve Fund", "What enters the Social Security Reserve Fund each year through the Intergenerational Equity Mechanism (MEI), the additional contribution that companies and workers have paid since 2023 to strengthen the 'pensions piggy bank'. It is the difference between the amount accumulated at the end of one year and at the end of the previous one, according to the annual report to Parliament."],
    ca: ["Dotacions del MEI al Fons de Reserva", "El que entra cada any al Fons de Reserva de la Seguretat Social pel Mecanisme d'Equitat Intergeneracional (MEI), la cotització addicional que empreses i treballadors paguen des del 2023 per reforçar la «guardiola de les pensions». És la diferència entre l'acumulat a final d'un any i a final de l'anterior, segons l'informe anual a les Corts."],
    gl: ["Dotacións do MEI ao Fondo de Reserva", "O que entra cada ano no Fondo de Reserva da Seguridade Social polo Mecanismo de Equidade Interxeracional (MEI), a cotización adicional que empresas e traballadores pagan desde 2023 para reforzar o «peto das pensións». É a diferenza entre o acumulado a fin dun ano e a fin do anterior, segundo o informe anual ás Cortes."],
    eu: ["MEIren ekarpenak Erreserba Funtsera", "Belaunaldien arteko Ekitate Mekanismoaren (MEI) bidez urtero Gizarte Segurantzaren Erreserba Funtsean sartzen dena: enpresek eta langileek 2023tik «pentsioen itsulapikoa» indartzeko ordaintzen duten kotizazio gehigarria. Urte baten amaieran eta aurrekoaren amaieran metatutakoaren arteko aldea da, Gorteetarako urteko txostenaren arabera."],
  },
  "deficit-trimestral-pib": {
    en: ["Government balance each quarter", "Difference between what general government takes in and what it spends each quarter, as a percentage of GDP. Negative means a deficit. Seasonally and calendar adjusted data, according to the INE's Quarterly Non-Financial Accounts for Institutional Sectors."],
    ca: ["Saldo públic de cada trimestre", "Diferència entre el que ingressen i el que gasten les administracions públiques cada trimestre, en percentatge del PIB. Negatiu vol dir dèficit. Dades corregides d'estacionalitat i calendari, segons els Comptes Trimestrals no Financers dels Sectors Institucionals de l'INE."],
    gl: ["Saldo público de cada trimestre", "Diferenza entre o que ingresan e o que gastan as administracións públicas en cada trimestre, en porcentaxe do PIB. Negativo significa déficit. Datos corrixidos de estacionalidade e calendario, segundo as Contas Trimestrais non Financeiras dos Sectores Institucionais do INE."],
    eu: ["Saldo publikoa hiruhilekoz", "Administrazio publikoek hiruhileko bakoitzean jasotzen eta gastatzen dutenaren arteko aldea, BPGaren ehunekotan. Negatiboak defizita esan nahi du. Urtaroaren eta egutegiaren arabera zuzendutako datuak, INEren Sektore Instituzionalen Hiruhileko Kontu ez-Finantzarioen arabera."],
  },
  "cuna-fiscal-sueldo-bajo": {
    en: ["Tax wedge on a low wage", "Share of what a single worker without children on two thirds of the average wage costs the employer that goes on income tax and employer and employee social contributions. It is a model case Eurostat calculates with each year's tax and benefit rules, not an average of what people earn."],
    ca: ["Falca fiscal sobre un sou baix", "Part del que li costa a l'empresa un treballador solter sense fills amb dos terços del sou mitjà que se'n va en IRPF i cotitzacions de l'empresa i del treballador. És un cas tipus que calcula Eurostat amb les normes d'impostos i prestacions de cada any, no una mitjana del que cobra la gent."],
    gl: ["Cuña fiscal sobre un soldo baixo", "Parte do que lle custa á empresa un traballador solteiro sen fillos con dous terzos do soldo medio que se vai en IRPF e cotizacións da empresa e do traballador. É un caso tipo que calcula Eurostat coas normas de impostos e prestacións de cada ano, non unha media do que cobra a xente."],
    eu: ["Soldata baxu baten zerga-ziria", "Batez besteko soldataren bi heren dituen langile ezkongabe seme-alabarik gabeak enpresari kostatzen dionaren zein zati joaten den PFEZera eta enpresaren eta langilearen kotizazioetara. Eurostatek urte bakoitzeko zerga eta prestazio arauekin kalkulatzen duen kasu-eredua da, ez jendeak kobratzen duenaren batez bestekoa."],
  },
  "deuda-comunidades-fondos-estado": {
    en: ["Regional government debt owed to central government", "Loans central government has made to the regions through its financing funds (Regional Liquidity Fund, Financial Facility and their successors), in billions of euros. It is the part of their debt owed not to banks or investors but to the State itself."],
    ca: ["Deute de les comunitats autònomes amb l'Estat", "Préstecs que l'Estat ha donat a les comunitats autònomes a través dels fons de finançament (Fons de Liquiditat Autonòmic, Facilitat Financera i els que els van substituir), en milers de milions d'euros. És la part del seu deute que no deuen als bancs ni als inversors, sinó al mateix Estat."],
    gl: ["Débeda das comunidades autónomas co Estado", "Préstamos que o Estado deu ás comunidades autónomas a través dos fondos de financiamento (Fondo de Liquidez Autonómico, Facilidade Financeira e os que os substituíron), en miles de millóns de euros. É a parte da súa débeda que non deben aos bancos nin aos investidores, senón ao propio Estado."],
    eu: ["Autonomia-erkidegoek Estatuarekin duten zorra", "Estatuak autonomia-erkidegoei finantzaketa-funtsen bidez emandako maileguak (Autonomia Erkidegoen Likidezia Funtsa, Finantza Erraztasuna eta haien ordezkoak), milaka milioi eurotan. Haien zorraren zati hori ez diete bankuei ezta inbertitzaileei zor, Estatuari berari baizik."],
  },
  "deuda-comunidades-bonos": {
    en: ["Regional government debt in bonds", "Regional government debt in bonds, notes and commercial paper sold to investors, in billions of euros."],
    ca: ["Deute de les comunitats autònomes en bons", "Deute de les comunitats autònomes en bons, obligacions i pagarés que venen als inversors, en milers de milions d'euros."],
    gl: ["Débeda das comunidades autónomas en bonos", "Débeda das comunidades autónomas en bonos, obrigas e pagarés que venden aos investidores, en miles de millóns de euros."],
    eu: ["Autonomia-erkidegoen zorra bonuetan", "Autonomia-erkidegoek inbertitzaileei saltzen dizkieten bonu, obligazio eta ordaindukietako zorra, milaka milioi eurotan."],
  },
  "deuda-comunidades-bancos": {
    en: ["Regional government debt owed to banks", "Loans from Spanish banks and other financial institutions to the regional governments, in billions of euros."],
    ca: ["Deute de les comunitats autònomes amb els bancs", "Préstecs de bancs i altres entitats financeres espanyoles a les comunitats autònomes, en milers de milions d'euros."],
    gl: ["Débeda das comunidades autónomas cos bancos", "Préstamos de bancos e outras entidades financeiras españolas ás comunidades autónomas, en miles de millóns de euros."],
    eu: ["Autonomia-erkidegoek bankuekin duten zorra", "Banku eta finantza-erakunde espainiarrek autonomia-erkidegoei emandako maileguak, milaka milioi eurotan."],
  },
  "deuda-comunidades-extranjero": {
    en: ["Foreign loans to the regional governments", "Loans the regional governments have received from outside Spain, mainly from the European Investment Bank, in billions of euros."],
    ca: ["Préstecs de l'estranger a les comunitats autònomes", "Préstecs que les comunitats autònomes han rebut de fora d'Espanya, sobretot del Banc Europeu d'Inversions, en milers de milions d'euros."],
    gl: ["Préstamos do estranxeiro ás comunidades autónomas", "Préstamos que as comunidades autónomas recibiron de fóra de España, sobre todo do Banco Europeo de Investimentos, en miles de millóns de euros."],
    eu: ["Atzerritik autonomia-erkidegoei emandako maileguak", "Autonomia-erkidegoek Espainiatik kanpo jaso dituzten maileguak, batez ere Europako Inbertsio Bankutik, milaka milioi eurotan."],
  },
  "avales-estado": {
    en: ["State guarantees", "Loans to companies, banks and other bodies guaranteed by the State (such as the pandemic ICO loans), in billions of euros. A guarantee is a promise to pay if the borrower cannot: it is not debt unless it is called."],
    ca: ["Avals de l'Estat", "Préstecs d'empreses, bancs i altres organismes que l'Estat ha avalat (com els crèdits ICO de la pandèmia), en milers de milions d'euros. Un aval és la promesa de pagar si qui va rebre el préstec no pot: no és deute mentre no s'executa."],
    gl: ["Avais do Estado", "Préstamos de empresas, bancos e outros organismos que o Estado avalou (como os créditos ICO da pandemia), en miles de millóns de euros. Un aval é a promesa de pagar se quen recibiu o préstamo non pode: non é débeda mentres non se executa."],
    eu: ["Estatuaren abalak", "Estatuak abalatutako enpresa, banku eta beste erakunde batzuen maileguak (pandemiako ICO kredituak, adibidez), milaka milioi eurotan. Abala maileguaren hartzaileak ordaindu ezin badu ordaintzeko promesa da: ez da zor exekutatzen ez den bitartean."],
  },
  "avales-comunidades": {
    en: ["Regional government guarantees", "Loans to companies and other bodies guaranteed by the regional governments, in millions of euros. A guarantee is a promise to pay if the borrower cannot: it is not debt unless it is called."],
    ca: ["Avals de les comunitats autònomes", "Préstecs d'empreses i altres organismes que han avalat les comunitats autònomes, en milions d'euros. Un aval és la promesa de pagar si qui va rebre el préstec no pot: no és deute mentre no s'executa."],
    gl: ["Avais das comunidades autónomas", "Préstamos de empresas e outros organismos que avalaron as comunidades autónomas, en millóns de euros. Un aval é a promesa de pagar se quen recibiu o préstamo non pode: non é débeda mentres non se executa."],
    eu: ["Autonomia-erkidegoen abalak", "Autonomia-erkidegoek abalatutako enpresa eta beste erakunde batzuen maileguak, milioi eurotan. Abala maileguaren hartzaileak ordaindu ezin badu ordaintzeko promesa da: ez da zor exekutatzen ez den bitartean."],
  },
  "avales-ayuntamientos": {
    en: ["Local government guarantees", "Loans to companies and other bodies guaranteed by town councils, provincial councils and island councils, in millions of euros. A guarantee is a promise to pay if the borrower cannot: it is not debt unless it is called."],
    ca: ["Avals dels ajuntaments i diputacions", "Préstecs d'empreses i altres organismes que han avalat els ajuntaments, les diputacions, els cabildos i els consells insulars, en milions d'euros. Un aval és la promesa de pagar si qui va rebre el préstec no pot: no és deute mentre no s'executa."],
    gl: ["Avais dos concellos e deputacións", "Préstamos de empresas e outros organismos que avalaron os concellos, as deputacións, os cabidos e os consellos insulares, en millóns de euros. Un aval é a promesa de pagar se quen recibiu o préstamo non pode: non é débeda mentres non se executa."],
    eu: ["Udalen eta foru-aldundien abalak", "Udalek, foru-aldundiek eta uharte-kontseiluek abalatutako enpresa eta beste erakunde batzuen maileguak, milioi eurotan. Abala maileguaren hartzaileak ordaindu ezin badu ordaintzeko promesa da: ez da zor exekutatzen ez den bitartean."],
  },
  "deuda-ayuntamientos-capitales": {
    en: ["Debt of provincial capital city councils", "Total debt of the 50 provincial capital city councils. Debt under the Excessive Deficit Procedure, in millions of euros."],
    ca: ["Deute dels ajuntaments de les capitals de província", "El que deuen en total els ajuntaments de les 50 capitals de província. Deute segons el Protocol de Dèficit Excessiu, en milions d'euros."],
    gl: ["Débeda dos concellos das capitais de provincia", "O que deben en total os concellos das 50 capitais de provincia. Débeda segundo o Protocolo de Déficit Excesivo, en millóns de euros."],
    eu: ["Probintzia-hiriburuetako udalen zorra", "50 probintzia-hiriburuetako udalek guztira zor dutena. Gehiegizko Defizitaren Prozeduraren araberako zorra, milioi eurotan."],
  },
  "deuda-ayuntamientos-grandes-ciudades": {
    en: ["Debt of city councils with more than 300,000 inhabitants", "Total debt of the councils of cities with more than 300,000 inhabitants. Debt under the Excessive Deficit Procedure, in millions of euros."],
    ca: ["Deute dels ajuntaments de més de 300.000 habitants", "El que deuen en total els ajuntaments de les ciutats de més de 300.000 habitants. Deute segons el Protocol de Dèficit Excessiu, en milions d'euros."],
    gl: ["Débeda dos concellos de máis de 300.000 habitantes", "O que deben en total os concellos das cidades de máis de 300.000 habitantes. Débeda segundo o Protocolo de Déficit Excesivo, en millóns de euros."],
    eu: ["300.000 biztanletik gorako udalen zorra", "300.000 biztanletik gorako hirietako udalek guztira zor dutena. Gehiegizko Defizitaren Prozeduraren araberako zorra, milioi eurotan."],
  },
  "deuda-ayuntamientos-diputaciones": {
    en: ["Debt of provincial and island councils", "Total debt of the provincial and foral councils, the Canary Island cabildos and the Balearic island councils. Debt under the Excessive Deficit Procedure, in millions of euros."],
    ca: ["Deute de les diputacions, cabildos i consells insulars", "El que deuen en total les diputacions provincials i forals, els cabildos canaris i els consells insulars de les Balears. Deute segons el Protocol de Dèficit Excessiu, en milions d'euros."],
    gl: ["Débeda das deputacións, cabidos e consellos insulares", "O que deben en total as deputacións provinciais e forais, os cabidos canarios e os consellos insulares de Baleares. Débeda segundo o Protocolo de Déficit Excesivo, en millóns de euros."],
    eu: ["Foru-aldundien eta uharte-kontseiluen zorra", "Probintzia- eta foru-aldundiek, Kanarietako kabildoek eta Balearretako uharte-kontseiluek guztira zor dutena. Gehiegizko Defizitaren Prozeduraren araberako zorra, milioi eurotan."],
  },
  "deuda-ayuntamientos-diputaciones-forales": {
    en: ["Debt of the foral provincial councils", "Debt of the foral councils of Álava, Bizkaia and Gipuzkoa, which collect the taxes in their territory. Debt under the Excessive Deficit Procedure, in millions of euros."],
    ca: ["Deute de les diputacions forals", "El que deuen les diputacions forals d'Àlaba, Biscaia i Guipúscoa, que recapten els impostos al seu territori. Deute segons el Protocol de Dèficit Excessiu, en milions d'euros."],
    gl: ["Débeda das deputacións forais", "O que deben as deputacións forais de Álava, Biscaia e Guipúscoa, que recadan os impostos no seu territorio. Débeda segundo o Protocolo de Déficit Excesivo, en millóns de euros."],
    eu: ["Foru-aldundien zorra", "Arabako, Bizkaiko eta Gipuzkoako foru-aldundiek zor dutena; beren lurraldeko zergak biltzen dituzte. Gehiegizko Defizitaren Prozeduraren araberako zorra, milioi eurotan."],
  },
  "deuda-ayuntamientos-fondos-estado": {
    en: ["Local government debt owed to central government", "Loans central government has made to local councils through its financing funds (such as the supplier payment fund). Debt under the Excessive Deficit Procedure, in millions of euros."],
    ca: ["Deute dels ajuntaments amb l'Estat", "Préstecs que l'Estat ha donat als ajuntaments a través dels seus fons de finançament (com el de pagament a proveïdors). Deute segons el Protocol de Dèficit Excessiu, en milions d'euros."],
    gl: ["Débeda dos concellos co Estado", "Préstamos que o Estado deu aos concellos a través dos seus fondos de financiamento (como o de pagamento a provedores). Débeda segundo o Protocolo de Déficit Excesivo, en millóns de euros."],
    eu: ["Udalek Estatuarekin duten zorra", "Estatuak udalei bere finantzaketa-funtsen bidez emandako maileguak (hornitzaileei ordaintzekoa, adibidez). Gehiegizko Defizitaren Prozeduraren araberako zorra, milioi eurotan."],
  },
  "deuda-publica-corto-plazo": {
    en: ["Short-term public debt", "General government debt in securities maturing within a year (mostly Treasury bills), in billions of euros."],
    ca: ["Deute públic a curt termini", "Deute de les administracions públiques en títols a menys d'un any (sobretot lletres del Tresor), en milers de milions d'euros."],
    gl: ["Débeda pública a curto prazo", "Débeda das administracións públicas en títulos a menos dun ano (sobre todo letras do Tesouro), en miles de millóns de euros."],
    eu: ["Epe laburreko zor publikoa", "Herri-administrazioen zorra urtebete baino gutxiagoko tituluetan (batez ere Altxorraren letrak), milaka milioi eurotan."],
  },
  "deuda-entre-administraciones": {
    en: ["Public debt held by other government bodies", "Part of the debt of some government bodies held by others (for example, State loans to the regions or bonds held by Social Security), in billions of euros. That is why the debts of each level add up to more than total public debt."],
    ca: ["Deute públic en mans d'altres administracions", "Part del deute d'unes administracions que tenen altres (per exemple, els préstecs de l'Estat a les comunitats o els bons que guarda la Seguretat Social), en milers de milions d'euros. Per això la suma del deute de cada administració és més gran que el deute públic total."],
    gl: ["Débeda pública en mans doutras administracións", "Parte da débeda dunhas administracións que teñen outras (por exemplo, os préstamos do Estado ás comunidades ou os bonos que garda a Seguridade Social), en miles de millóns de euros. Por iso a suma da débeda de cada administración é maior que a débeda pública total."],
    eu: ["Beste administrazio batzuen esku dagoen zor publikoa", "Administrazio batzuen zorraren zati bat beste batzuen esku dago (adibidez, Estatuak erkidegoei emandako maileguak edo Gizarte Segurantzak gordetzen dituen bonuak), milaka milioi eurotan. Horregatik, administrazio bakoitzaren zorraren batura zor publiko osoa baino handiagoa da."],
  },
  "gasto-proteccion-social-pib": {
    en: ["Social benefit spending (ESSPROS accounts)", "All social benefits in a year (pensions, health care, unemployment, family, long-term care, housing and anti-exclusion support), public and mandatory private, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa en prestacions socials (comptes SEEPROS)", "Totes les prestacions socials d'un any (pensions, sanitat, atur, família, dependència, habitatge i ajudes contra l'exclusió), públiques i privades obligatòries, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto en prestacións sociais (contas SEEPROS)", "Todas as prestacións sociais dun ano (pensións, sanidade, paro, familia, dependencia, vivenda e axudas contra a exclusión), públicas e privadas obrigatorias, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Gizarte-prestazioetako gastua (SEEPROS kontuak)", "Urte bateko gizarte-prestazio guztiak (pentsioak, osasuna, langabezia, familia, mendekotasuna, etxebizitza eta bazterketaren aurkako laguntzak), publikoak eta derrigorrezko pribatuak, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-proteccion-social-habitante": {
    en: ["Social benefit spending per person", "All social benefits in a year divided by the population. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa en prestacions socials per habitant", "Totes les prestacions socials d'un any dividides entre els habitants. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto en prestacións sociais por habitante", "Todas as prestacións sociais dun ano divididas entre os habitantes. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Gizarte-prestazioetako gastua biztanleko", "Urte bateko gizarte-prestazio guztiak biztanle kopuruaz zatituta. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-sanidad-pib": {
    en: ["Social spending on health care", "Social benefits in a year for health care and sick pay, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa social en sanitat", "Prestacions socials d'un any per a l'atenció sanitària i les baixes per malaltia, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto social en sanidade", "Prestacións sociais dun ano para a atención sanitaria e as baixas por enfermidade, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Osasunerako gastu soziala", "Urte bateko gizarte-prestazioak, osasun-arreta eta gaixotasunagatiko bajak, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-vejez-pib": {
    en: ["Social spending on old age", "Social benefits in a year for retirement pensions, long-term care and other care for older people, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa social en vellesa", "Prestacions socials d'un any per a les pensions de jubilació, la dependència i altres cures de la gent gran, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto social en vellez", "Prestacións sociais dun ano para as pensións de xubilación, a dependencia e outros coidados dos maiores, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Zahartzarorako gastu soziala", "Urte bateko gizarte-prestazioak, erretiro-pentsioak, mendekotasuna eta adinekoen beste zainketa batzuk, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-supervivencia-pib": {
    en: ["Social spending on survivors", "Social benefits in a year for widow's and orphan's pensions and death grants, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa social en viduïtat i orfandat", "Prestacions socials d'un any per a les pensions de viduïtat i orfandat i les ajudes per defunció, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto social en viuvez e orfandade", "Prestacións sociais dun ano para as pensións de viuvez e orfandade e as axudas por falecemento, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Alarguntasun eta umezurztasunerako gastu soziala", "Urte bateko gizarte-prestazioak, alarguntasun- eta umezurztasun-pentsioak eta heriotzagatiko laguntzak, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-familia-pib": {
    en: ["Social spending on family and children", "Social benefits in a year for birth leave, child benefits and childcare services, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa social en família i fills", "Prestacions socials d'un any per a els permisos per naixement, les ajudes per fill i els serveis per a la infància, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto social en familia e fillos", "Prestacións sociais dun ano para os permisos por nacemento, as axudas por fillo e os servizos para a infancia, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Familia eta seme-alabetarako gastu soziala", "Urte bateko gizarte-prestazioak, jaiotzagatiko baimenak, seme-alabengatiko laguntzak eta haurrentzako zerbitzuak, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-desempleo-pib": {
    en: ["Social spending on unemployment", "Social benefits in a year for unemployment benefits and allowances and training for the unemployed, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa social en atur", "Prestacions socials d'un any per a les prestacions i subsidis d'atur i la formació dels aturats, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto social en desemprego", "Prestacións sociais dun ano para as prestacións e subsidios por desemprego e a formación dos parados, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Langabeziarako gastu soziala", "Urte bateko gizarte-prestazioak, langabezia-prestazioak eta -sorospenak eta langabeen prestakuntza, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-vivienda-pib": {
    en: ["Social spending on housing", "Social benefits in a year for rent support and other means-tested housing aid, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa social en habitatge", "Prestacions socials d'un any per a les ajudes al lloguer i altres ajudes per a l'habitatge segons els ingressos, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto social en vivenda", "Prestacións sociais dun ano para as axudas ao aluguer e outras axudas para a vivenda segundo os ingresos, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Etxebizitzarako gastu soziala", "Urte bateko gizarte-prestazioak, alokairurako laguntzak eta diru-sarreren araberako etxebizitzarako beste laguntza batzuk, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-exclusion-pib": {
    en: ["Social spending on social exclusion", "Social benefits in a year for the minimum living income, regional minimum incomes and other anti-poverty support, as a percentage of GDP. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa social contra l'exclusió", "Prestacions socials d'un any per a l'ingrés mínim vital, les rendes mínimes de les comunitats i altres ajudes contra la pobresa, en percentatge del PIB. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto social contra a exclusión", "Prestacións sociais dun ano para o ingreso mínimo vital, as rendas mínimas das comunidades e outras axudas contra a pobreza, en porcentaxe do PIB. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Bazterketaren aurkako gastu soziala", "Urte bateko gizarte-prestazioak, bizitzeko gutxieneko diru-sarrera, erkidegoetako gutxieneko errentak eta pobreziaren aurkako beste laguntza batzuk, BPGaren ehunekotan. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "proteccion-social-cotizaciones-pct": {
    en: ["Social protection financed by contributions", "Share of social protection receipts that comes from employer and worker contributions. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Protecció social pagada amb cotitzacions", "Part del que entra al sistema de protecció social que ve de les cotitzacions d'empreses i treballadors. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Protección social pagada con cotizacións", "Parte do que entra no sistema de protección social que vén das cotizacións de empresas e traballadores. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Kotizazioekin ordaindutako babes soziala", "Babes sozialeko sistemara sartzen denetik enpresen eta langileen kotizazioetatik datorren zatia. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "proteccion-social-impuestos-pct": {
    en: ["Social protection financed by general government", "Share of social protection receipts paid by government out of taxes (transfers from the State and regions), not from contributions. From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Protecció social pagada amb impostos", "Part del que entra al sistema de protecció social que paguen les administracions amb impostos (transferències de l'Estat i les comunitats), no amb cotitzacions. Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Protección social pagada con impostos", "Parte do que entra no sistema de protección social que pagan as administracións con impostos (transferencias do Estado e as comunidades), non con cotizacións. Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Zergekin ordaindutako babes soziala", "Babes sozialeko sistemara sartzen denetik administrazioek zergekin ordaintzen duten zatia (Estatuaren eta erkidegoen transferentziak), ez kotizazioekin. Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "gasto-social-neto-pib": {
    en: ["Net social protection spending", "Social protection spending as a percentage of GDP after deducting the taxes and contributions paid by benefit recipients (for example, income tax on pensions). From the European social protection accounts (ESSPROS), compiled by Spain with the common EU method; published by Eurostat."],
    ca: ["Despesa en protecció social després d'impostos", "Despesa en protecció social en percentatge del PIB després de restar els impostos i cotitzacions que paguen els que cobren les prestacions (per exemple, l'IRPF de les pensions). Surt dels comptes europeus de protecció social (SEEPROS), que elabora Espanya amb el mètode comú de la UE; ho publica Eurostat."],
    gl: ["Gasto en protección social despois de impostos", "Gasto en protección social en porcentaxe do PIB despois de restar os impostos e cotizacións que pagan os que cobran as prestacións (por exemplo, o IRPF das pensións). Sae das contas europeas de protección social (SEEPROS), que elabora España co método común da UE; publícao Eurostat."],
    eu: ["Zergen ondoko babes sozialeko gastua", "Babes sozialeko gastua BPGaren ehunekotan, prestazioak jasotzen dituztenek ordaintzen dituzten zergak eta kotizazioak kenduta (adibidez, pentsioen PFEZ). Babes sozialeko Europako kontuetatik dator (SEEPROS), Espainiak EBko metodo komunarekin egiten dituenak; Eurostatek argitaratzen du."],
  },
  "letras-tesoro-hogares": {
    en: ["Treasury bills held by households", "Face value of Treasury bills (central government debt of one year or less) held by households and non-profit institutions at the end of the month, in billions of euros."],
    ca: ["Lletres del Tresor en mans de les llars", "Valor nominal de les Lletres del Tresor (deute de l'Estat a un any o menys) que tenen les famílies i les institucions sense ànim de lucre a final de mes, en milers de milions d'euros."],
    gl: ["Letras do Tesouro en mans dos fogares", "Valor nominal das Letras do Tesouro (débeda do Estado a un ano ou menos) que teñen as familias e as institucións sen fins de lucro a fin de mes, en miles de millóns de euros."],
    eu: ["Etxeen esku dauden Altxorraren letrak", "Familiek eta irabazi-asmorik gabeko erakundeek hilabete amaieran dituzten Altxorraren letren (urtebete edo gutxiagoko Estatuaren zorra) balio nominala, mila milioi eurotan."],
  },
  "bonos-estado-hogares": {
    en: ["Government bonds held by households", "Face value of government bonds (debt of more than one year) held by households and non-profit institutions at the end of the month, in billions of euros."],
    ca: ["Bons i obligacions de l'Estat en mans de les llars", "Valor nominal dels bons i obligacions de l'Estat (deute a més d'un any) que tenen les famílies i les institucions sense ànim de lucre a final de mes, en milers de milions d'euros."],
    gl: ["Bonos e obrigas do Estado en mans dos fogares", "Valor nominal dos bonos e obrigas do Estado (débeda a máis dun ano) que teñen as familias e as institucións sen fins de lucro a fin de mes, en miles de millóns de euros."],
    eu: ["Etxeen esku dauden Estatuaren bonuak eta obligazioak", "Familiek eta irabazi-asmorik gabeko erakundeek hilabete amaieran dituzten Estatuaren bonu eta obligazioen (urtebete baino gehiagoko zorra) balio nominala, mila milioi eurotan."],
  },
  "bonos-estado-bancos": {
    en: ["Government bonds held by banks", "Face value of government bonds held by Spanish banks and other credit institutions (excluding the Bank of Spain and money market funds) at the end of the month, in billions of euros."],
    ca: ["Bons i obligacions de l'Estat en mans dels bancs", "Valor nominal dels bons i obligacions de l'Estat que tenen els bancs i altres entitats de crèdit espanyoles (sense el Banc d'Espanya ni els fons monetaris) a final de mes, en milers de milions d'euros."],
    gl: ["Bonos e obrigas do Estado en mans dos bancos", "Valor nominal dos bonos e obrigas do Estado que teñen os bancos e demais entidades de crédito españolas (sen o Banco de España nin os fondos monetarios) a fin de mes, en miles de millóns de euros."],
    eu: ["Bankuen esku dauden Estatuaren bonuak eta obligazioak", "Espainiako bankuek eta gainerako kreditu-erakundeek (Espainiako Bankua eta diru-funtsak kanpo) hilabete amaieran dituzten Estatuaren bonu eta obligazioen balio nominala, mila milioi eurotan."],
  },
  "recaudacion-irnr": {
    en: ["Non-resident income tax revenue", "What the Tax Agency collects from non-resident income tax, paid by people earning money in Spain without living here (dividends, interest, rents, wages). Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost de no residents", "El que ingressa l'Agència Tributària per l'impost sobre la renda de no residents, l'IRPF dels qui guanyen diners a Espanya sense viure-hi (dividends, interessos, lloguers, sous). Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto de non residentes", "O que ingresa a Axencia Tributaria por o imposto sobre a renda de non residentes, o IRPF de quen gaña diñeiro en España sen vivir aquí (dividendos, xuros, alugueiros, soldos). Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Ez-egoiliarren zergaren bilketa", "Zerga Agentziak jasotzen duena: ez-egoiliarren errentaren gaineko zerga, Espainian bizi gabe hemen dirua irabazten dutenen PFEZa (dibidenduak, interesak, alokairuak, soldatak). Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-hidrocarburos": {
    en: ["Fuel duty revenue", "What the Tax Agency collects from the excise duty on hydrocarbons: petrol, diesel, natural gas and other fuels. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre els carburants", "El que ingressa l'Agència Tributària per l'impost especial sobre hidrocarburs: gasolina, gasoil, gas natural i altres combustibles. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre os carburantes", "O que ingresa a Axencia Tributaria por o imposto especial sobre hidrocarburos: gasolina, gasóleo, gas natural e outros combustibles. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Erregaien gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: hidrokarburoen gaineko zerga berezia: gasolina, gasolioa, gas naturala eta beste erregai batzuk. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-tabaco": {
    en: ["Tobacco duty revenue", "What the Tax Agency collects from the excise duty on tobacco products: cigarettes, rolling tobacco and cigars. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre el tabac", "El que ingressa l'Agència Tributària per l'impost especial sobre les labors del tabac: cigarretes, picadura i puros. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre o tabaco", "O que ingresa a Axencia Tributaria por o imposto especial sobre as labores do tabaco: cigarros, picadura e puros. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Tabakoaren gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: tabako-laboreen gaineko zerga berezia: zigarroak, txikitua eta puruak. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-alcohol": {
    en: ["Alcohol duty revenue", "What the Tax Agency collects from the excise duty on alcohol and spirits (wine pays none). Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre l'alcohol", "El que ingressa l'Agència Tributària per l'impost especial sobre l'alcohol i les begudes destil·lades (el vi no en paga). Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre o alcohol", "O que ingresa a Axencia Tributaria por o imposto especial sobre o alcohol e as bebidas destiladas (o viño non paga). Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Alkoholaren gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: alkoholaren eta edari distilatuen gaineko zerga berezia (ardoak ez du ordaintzen). Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-cerveza": {
    en: ["Beer duty revenue", "What the Tax Agency collects from the excise duty on beer. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre la cervesa", "El que ingressa l'Agència Tributària per l'impost especial sobre la cervesa. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre a cervexa", "O que ingresa a Axencia Tributaria por o imposto especial sobre a cervexa. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Garagardoaren gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: garagardoaren gaineko zerga berezia. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-electricidad": {
    en: ["Electricity tax revenue", "What the Tax Agency collects from the excise duty on electricity included in power bills. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre l'electricitat", "El que ingressa l'Agència Tributària per l'impost especial sobre l'electricitat que va a la factura de la llum. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre a electricidade", "O que ingresa a Axencia Tributaria por o imposto especial sobre a electricidade que vai na factura da luz. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Elektrizitatearen gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: argindar-fakturan doan elektrizitatearen gaineko zerga berezia. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-envases-plastico": {
    en: ["Plastic packaging tax revenue", "What the Tax Agency collects from the tax on non-reusable plastic packaging, charged since 2023. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre els envasos de plàstic", "El que ingressa l'Agència Tributària per l'impost sobre els envasos de plàstic no reutilitzables, que es cobra des del 2023. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre os envases de plástico", "O que ingresa a Axencia Tributaria por o imposto sobre os envases de plástico non reutilizables, que se cobra desde 2023. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Plastikozko ontzien gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: berrerabili ezin diren plastikozko ontzien gaineko zerga, 2023tik kobratzen dena. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-primas-seguros": {
    en: ["Insurance premium tax revenue", "What the Tax Agency collects from the insurance premium tax (car, home, health and others; life insurance pays none). Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre les primes d'assegurances", "El que ingressa l'Agència Tributària per l'impost sobre les primes d'assegurances (cotxe, llar, salut i altres; el de vida no en paga). Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre as primas de seguros", "O que ingresa a Axencia Tributaria por o imposto sobre as primas de seguros (coche, fogar, saúde e outros; o de vida non paga). Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Aseguru-primen gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: aseguru-primen gaineko zerga (autoa, etxea, osasuna eta beste batzuk; bizi-aseguruak ez du ordaintzen). Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-trafico-exterior": {
    en: ["Customs duty revenue", "What the Tax Agency collects from customs duties on goods arriving from outside the EU; almost all of it then goes to the EU budget. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per aranzels", "El que ingressa l'Agència Tributària per els aranzels que paguen les mercaderies que arriben de fora de la UE (impost sobre el trànsit exterior); gairebé tot va després al pressupost de la UE. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación por aranceis", "O que ingresa a Axencia Tributaria por os aranceis que pagan as mercadorías que chegan de fóra da UE (imposto sobre o tráfico exterior); case todo vai despois ao orzamento da UE. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Muga-zergen bilketa", "Zerga Agentziak jasotzen duena: EBtik kanpotik datozen salgaiek ordaintzen dituzten muga-zergak; ia guztia EBren aurrekontura doa gero. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-transacciones-financieras": {
    en: ["Financial transaction tax revenue", "What the Tax Agency collects from the financial transaction tax (on purchases of shares in large companies), charged since 2021. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre les transaccions financeres", "El que ingressa l'Agència Tributària per l'impost sobre les transaccions financeres (la «taxa Tobin» a la compra d'accions de grans empreses), que es cobra des del 2021. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre as transaccións financeiras", "O que ingresa a Axencia Tributaria por o imposto sobre as transaccións financeiras (a «taxa Tobin» á compra de accións de grandes empresas), que se cobra desde 2021. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Finantza-transakzioen gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: finantza-transakzioen gaineko zerga (enpresa handien akzioen erosketaren gainekoa), 2021etik kobratzen dena. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-servicios-digitales": {
    en: ["Digital services tax revenue", "What the Tax Agency collects from the digital services tax (on online advertising and data sales by big tech), charged since 2021. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre els serveis digitals", "El que ingressa l'Agència Tributària per l'impost sobre determinats serveis digitals (la «taxa Google» a la publicitat a internet i la venda de dades de les grans tecnològiques), que es cobra des del 2021. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre os servizos dixitais", "O que ingresa a Axencia Tributaria por o imposto sobre determinados servizos dixitais (a «taxa Google» á publicidade en internet e á venda de datos das grandes tecnolóxicas), que se cobra desde 2021. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Zerbitzu digitalen gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: zerbitzu digital jakin batzuen gaineko zerga (teknologia-enpresa handien interneteko publizitatearen eta datu-salmentaren gainekoa), 2021etik kobratzen dena. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-juego": {
    en: ["Online gambling tax revenue", "What the Tax Agency collects from the state tax on gambling activities (online betting and gaming; casinos and bingo halls pay the regions). Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació per l'impost sobre el joc en línia", "El que ingressa l'Agència Tributària per l'impost estatal sobre activitats del joc (apostes i joc per internet; els casinos i bingos paguen a les comunitats). Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polo imposto sobre o xogo en liña", "O que ingresa a Axencia Tributaria por o imposto estatal sobre actividades do xogo (apostas e xogo por internet; os casinos e bingos pagan ás comunidades). Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Lineako jokoaren gaineko zergaren bilketa", "Zerga Agentziak jasotzen duena: joko-jardueren gaineko estatuko zerga (interneteko apustuak eta jokoa; kasinoek eta bingoek erkidegoei ordaintzen diete). Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "recaudacion-medioambientales": {
    en: ["State environmental tax revenue", "What the Tax Agency collects from the state environmental taxes: on electricity generation, nuclear fuel and fluorinated gases. Sum of the last 12 months, net of refunds. It includes the share later passed on to regions and municipalities; it excludes the Basque and Navarre tax authorities."],
    ca: ["Recaptació pels impostos mediambientals de l'Estat", "El que ingressa l'Agència Tributària per els impostos mediambientals de l'Estat: sobre la producció d'electricitat, els combustibles nuclears i els gasos fluorats. Suma dels últims 12 mesos, descomptades les devolucions. Inclou la part que després es cedeix a comunitats i ajuntaments; no inclou les hisendes forals."],
    gl: ["Recadación polos impostos ambientais do Estado", "O que ingresa a Axencia Tributaria por os impostos ambientais do Estado: sobre a produción de electricidade, os combustibles nucleares e os gases fluorados. Suma dos últimos 12 meses, descontadas as devolucións. Inclúe a parte que despois se cede a comunidades e concellos; non inclúe as facendas forais."],
    eu: ["Estatuaren ingurumen-zergen bilketa", "Zerga Agentziak jasotzen duena: Estatuaren ingurumen-zergak: elektrizitatearen ekoizpenaren, erregai nuklearren eta gas fluordunen gainekoak. Azken 12 hilabeteen batura, itzulketak kenduta. Gero erkidegoei eta udalei lagatzen zaien zatia barne; foru-ogasunak kanpo."],
  },
  "pensionistas-hacienda": {
    en: ["People who received a pension during the year, according to the Tax Agency", "People who received any pension during the year (from Social Security, the civil service scheme or another payer). Someone with two pensions counts once. Excluding the Basque Country and Navarre, which have their own tax authorities: the figure for Spain covers the rest. It comes from the withholding returns filed by employers and public bodies with the Tax Agency; each year is published in November of the next."],
    ca: ["Persones que van cobrar una pensió durant l'any, segons Hisenda", "Persones que van cobrar alguna pensió durant l'any (de la Seguretat Social, de classes passives o d'un altre pagador). Qui cobra dues pensions compta una vegada. Sense el País Basc ni Navarra, que tenen Hisenda pròpia: la dada d'Espanya és la de la resta. Surt de les retencions que declaren empreses i administracions a l'Agència Tributària; cada any es publica al novembre del següent."],
    gl: ["Persoas que cobraron unha pensión no ano, segundo Facenda", "Persoas que cobraron algunha pensión durante o ano (da Seguridade Social, de clases pasivas ou doutro pagador). Quen cobra dúas pensións conta unha vez. Sen o País Vasco nin Navarra, que teñen Facenda propia: o dato de España é o do resto. Sae das retencións que declaran empresas e administracións á Axencia Tributaria; cada ano publícase en novembro do seguinte."],
    eu: ["Urtean pentsioa jaso zuten pertsonak, Ogasunaren arabera", "Urtean zehar pentsioren bat jaso zuten pertsonak (Gizarte Segurantzarena, klase pasiboena edo beste ordaintzaile batena). Bi pentsio kobratzen dituenak behin zenbatzen du. Euskadi eta Nafarroa gabe, ogasun propioa baitute: Espainiako datua gainerakoarena da. Enpresek eta administrazioek Zerga Agentziari aitortzen dizkioten atxikipenetatik dator; urte bakoitza hurrengoaren azaroan argitaratzen da."],
  },
  "pension-media-hacienda": {
    en: ["Average annual pension received, according to the Tax Agency", "Average gross amount received in the year by each pensioner, adding up all their pensions. Excluding the Basque Country and Navarre, which have their own tax authorities: the figure for Spain covers the rest. It comes from the withholding returns filed by employers and public bodies with the Tax Agency; each year is published in November of the next."],
    ca: ["Pensió mitjana anual cobrada, segons Hisenda", "El que va cobrar de mitjana durant l'any, en brut, cada pensionista, sumant totes les seves pensions. Sense el País Basc ni Navarra, que tenen Hisenda pròpia: la dada d'Espanya és la de la resta. Surt de les retencions que declaren empreses i administracions a l'Agència Tributària; cada any es publica al novembre del següent."],
    gl: ["Pensión media anual cobrada, segundo Facenda", "O que cobrou de media no ano, en bruto, cada pensionista, sumando todas as súas pensións. Sen o País Vasco nin Navarra, que teñen Facenda propia: o dato de España é o do resto. Sae das retencións que declaran empresas e administracións á Axencia Tributaria; cada ano publícase en novembro do seguinte."],
    eu: ["Kobratutako urteko batez besteko pentsioa, Ogasunaren arabera", "Urtean batez beste, gordinean, kobratu zuena pentsiodun bakoitzak, pentsio guztiak batuta. Euskadi eta Nafarroa gabe, ogasun propioa baitute: Espainiako datua gainerakoarena da. Enpresek eta administrazioek Zerga Agentziari aitortzen dizkioten atxikipenetatik dator; urte bakoitza hurrengoaren azaroan argitaratzen da."],
  },
  "pension-media-hacienda-hombres": {
    en: ["Average annual pension of men, according to the Tax Agency", "Average gross amount received in the year by each male pensioner, adding up all their pensions. Excluding the Basque Country and Navarre, which have their own tax authorities: the figure for Spain covers the rest. It comes from the withholding returns filed by employers and public bodies with the Tax Agency; each year is published in November of the next."],
    ca: ["Pensió mitjana anual dels homes, segons Hisenda", "El que va cobrar de mitjana durant l'any, en brut, cada home pensionista, sumant totes les seves pensions. Sense el País Basc ni Navarra, que tenen Hisenda pròpia: la dada d'Espanya és la de la resta. Surt de les retencions que declaren empreses i administracions a l'Agència Tributària; cada any es publica al novembre del següent."],
    gl: ["Pensión media anual dos homes, segundo Facenda", "O que cobrou de media no ano, en bruto, cada home pensionista, sumando todas as súas pensións. Sen o País Vasco nin Navarra, que teñen Facenda propia: o dato de España é o do resto. Sae das retencións que declaran empresas e administracións á Axencia Tributaria; cada ano publícase en novembro do seguinte."],
    eu: ["Gizonen urteko batez besteko pentsioa, Ogasunaren arabera", "Urtean batez beste, gordinean, kobratu zuena gizon pentsiodun bakoitzak, pentsio guztiak batuta. Euskadi eta Nafarroa gabe, ogasun propioa baitute: Espainiako datua gainerakoarena da. Enpresek eta administrazioek Zerga Agentziari aitortzen dizkioten atxikipenetatik dator; urte bakoitza hurrengoaren azaroan argitaratzen da."],
  },
  "pension-media-hacienda-mujeres": {
    en: ["Average annual pension of women, according to the Tax Agency", "Average gross amount received in the year by each female pensioner, adding up all their pensions. Excluding the Basque Country and Navarre, which have their own tax authorities: the figure for Spain covers the rest. It comes from the withholding returns filed by employers and public bodies with the Tax Agency; each year is published in November of the next."],
    ca: ["Pensió mitjana anual de les dones, segons Hisenda", "El que va cobrar de mitjana durant l'any, en brut, cada dona pensionista, sumant totes les seves pensions. Sense el País Basc ni Navarra, que tenen Hisenda pròpia: la dada d'Espanya és la de la resta. Surt de les retencions que declaren empreses i administracions a l'Agència Tributària; cada any es publica al novembre del següent."],
    gl: ["Pensión media anual das mulleres, segundo Facenda", "O que cobrou de media no ano, en bruto, cada muller pensionista, sumando todas as súas pensións. Sen o País Vasco nin Navarra, que teñen Facenda propia: o dato de España é o do resto. Sae das retencións que declaran empresas e administracións á Axencia Tributaria; cada ano publícase en novembro do seguinte."],
    eu: ["Emakumeen urteko batez besteko pentsioa, Ogasunaren arabera", "Urtean batez beste, gordinean, kobratu zuena emakume pentsiodun bakoitzak, pentsio guztiak batuta. Euskadi eta Nafarroa gabe, ogasun propioa baitute: Espainiako datua gainerakoarena da. Enpresek eta administrazioek Zerga Agentziari aitortzen dizkioten atxikipenetatik dator; urte bakoitza hurrengoaren azaroan argitaratzen da."],
  },
  "declarantes-patrimonio": {
    en: ["People who file wealth tax returns", "People who file a wealth tax return for each year. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Persones que declaren l'impost sobre el patrimoni", "Persones que presenten la declaració de l'impost sobre el patrimoni de cada any. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Persoas que declaran o imposto sobre o patrimonio", "Persoas que presentan a declaración do imposto sobre o patrimonio de cada ano. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Ondarearen gaineko zerga aitortzen duten pertsonak", "Urte bakoitzeko ondarearen gaineko zergaren aitorpena aurkezten duten pertsonak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "pagan-impuesto-patrimonio": {
    en: ["People who pay wealth tax", "People whose wealth tax return leaves something to pay, after any discount applied by their region. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Persones que paguen l'impost sobre el patrimoni", "Persones a qui la declaració de l'impost sobre el patrimoni els surt a pagar, després de les bonificacions de la seva comunitat. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Persoas que pagan o imposto sobre o patrimonio", "Persoas ás que a declaración do imposto sobre o patrimonio lles sae a pagar, despois das bonificacións da súa comunidade. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Ondarearen gaineko zerga ordaintzen duten pertsonak", "Ondarearen gaineko zergaren aitorpena ordaintzeko ateratzen zaien pertsonak, beren erkidegoko hobarien ondoren. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "impuesto-patrimonio-importe": {
    en: ["Wealth tax paid", "What wealth tax returns for each year leave to pay, after regional discounts. It does not include the separate tax on large fortunes. Excluding the Basque Country and Navarre."],
    ca: ["El que es paga per l'impost sobre el patrimoni", "El que surt a pagar a les declaracions de l'impost sobre el patrimoni de cada any, després de les bonificacions de les comunitats. No inclou l'impost a les grans fortunes, que és un altre. Sense el País Basc ni Navarra."],
    gl: ["O que se paga polo imposto sobre o patrimonio", "O que sae a pagar nas declaracións do imposto sobre o patrimonio de cada ano, despois das bonificacións das comunidades. Non inclúe o imposto ás grandes fortunas, que é outro. Sen o País Vasco nin Navarra."],
    eu: ["Ondarearen gaineko zergagatik ordaintzen dena", "Urte bakoitzeko ondarearen gaineko zergaren aitorpenetan ordaintzeko ateratzen dena, erkidegoen hobarien ondoren. Ez du fortuna handien gaineko zerga sartzen, beste bat baita. Euskadi eta Nafarroa gabe."],
  },
  "impuesto-patrimonio-medio": {
    en: ["Wealth tax per person who pays it", "Average yearly wealth tax paid by each person who owes it. It does not include the separate tax on large fortunes. Excluding the Basque Country and Navarre."],
    ca: ["Impost sobre el patrimoni per persona que el paga", "El que paga de mitjana a l'any per l'impost sobre el patrimoni cada persona a qui li surt a pagar. No inclou l'impost a les grans fortunes, que és un altre. Sense el País Basc ni Navarra."],
    gl: ["Imposto sobre o patrimonio por persoa que o paga", "O que paga de media ao ano polo imposto sobre o patrimonio cada persoa á que lle sae a pagar. Non inclúe o imposto ás grandes fortunas, que é outro. Sen o País Vasco nin Navarra."],
    eu: ["Ondarearen gaineko zerga, ordaintzen duen pertsona bakoitzeko", "Ordaintzeko ateratzen zaion pertsona bakoitzak urtean batez beste ondarearen gaineko zergagatik ordaintzen duena. Ez du fortuna handien gaineko zerga sartzen, beste bat baita. Euskadi eta Nafarroa gabe."],
  },
  "impuesto-patrimonio-bonificacion": {
    en: ["Wealth tax waived by the regions", "Wealth tax not paid because of the discounts approved by each region, such as Madrid's. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Impost sobre el patrimoni que perdonen les comunitats", "El que es deixa de pagar de l'impost sobre el patrimoni per les bonificacions que aprova cada comunitat, com la de Madrid. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Imposto sobre o patrimonio que perdoan as comunidades", "O que se deixa de pagar do imposto sobre o patrimonio polas bonificacións que aproba cada comunidade, como a de Madrid. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Erkidegoek barkatzen duten ondarearen gaineko zerga", "Erkidego bakoitzak onartutako hobariengatik, Madrilekoagatik adibidez, ondarearen gaineko zergatik ordaintzen ez dena. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado": {
    en: ["Wealth declared to the Tax Agency", "Value of all assets in wealth tax returns, including exempt ones (such as the main home up to 300,000 euros or the family business), before deducting debts. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Patrimoni que es declara a Hisenda", "Valor de tots els béns que surten a les declaracions de l'impost sobre el patrimoni, també els que no paguen (com l'habitatge habitual fins a 300.000 euros o l'empresa familiar), sense restar els deutes. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Patrimonio que se declara a Facenda", "Valor de todos os bens que aparecen nas declaracións do imposto sobre o patrimonio, tamén os que non pagan (como a vivenda habitual ata 300.000 euros ou a empresa familiar), sen restar as débedas. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Ogasunari aitortzen zaion ondarea", "Ondarearen gaineko zergaren aitorpenetan agertzen diren ondasun guztien balioa, ordaintzen ez dutenena ere bai (ohiko etxebizitza 300.000 euroraino edo familia-enpresa, adibidez), zorrak kendu gabe. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-medio-declarado": {
    en: ["Average wealth of those who file for wealth tax", "Average value of the assets of each person who files a wealth tax return, before deducting debts. It is not the average wealth of the population. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Patrimoni mitjà de qui declara l'impost", "Valor mitjà dels béns de cada persona que declara l'impost sobre el patrimoni, sense restar els deutes. No és la riquesa mitjana de la població. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Patrimonio medio de quen declara o imposto", "Valor medio dos bens de cada persoa que declara o imposto sobre o patrimonio, sen restar as débedas. Non é a riqueza media da poboación. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Zerga aitortzen dutenen batez besteko ondarea", "Ondarearen gaineko zerga aitortzen duen pertsona bakoitzaren ondasunen batez besteko balioa, zorrak kendu gabe. Ez da biztanleriaren batez besteko aberastasuna. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-medio-declarado-hombres": {
    en: ["Average wealth of men who file for wealth tax", "Average value of the assets of each man who files a wealth tax return, before deducting debts. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Patrimoni mitjà dels homes que declaren l'impost", "Valor mitjà dels béns de cada home que declara l'impost sobre el patrimoni, sense restar els deutes. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Patrimonio medio dos homes que declaran o imposto", "Valor medio dos bens de cada home que declara o imposto sobre o patrimonio, sen restar as débedas. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Zerga aitortzen duten gizonen batez besteko ondarea", "Ondarearen gaineko zerga aitortzen duen gizon bakoitzaren ondasunen batez besteko balioa, zorrak kendu gabe. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-medio-declarado-mujeres": {
    en: ["Average wealth of women who file for wealth tax", "Average value of the assets of each woman who files a wealth tax return, before deducting debts. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Patrimoni mitjà de les dones que declaren l'impost", "Valor mitjà dels béns de cada dona que declara l'impost sobre el patrimoni, sense restar els deutes. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Patrimonio medio das mulleres que declaran o imposto", "Valor medio dos bens de cada muller que declara o imposto sobre o patrimonio, sen restar as débedas. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Zerga aitortzen duten emakumeen batez besteko ondarea", "Ondarearen gaineko zerga aitortzen duen emakume bakoitzaren ondasunen batez besteko balioa, zorrak kendu gabe. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "declarantes-patrimonio-mujeres-pct": {
    en: ["Women among wealth tax filers", "Out of every 100 people who file wealth tax returns, how many are women. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Dones entre els qui declaren l'impost sobre el patrimoni", "De cada 100 persones que declaren l'impost sobre el patrimoni, quantes són dones. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Mulleres entre quen declara o imposto sobre o patrimonio", "De cada 100 persoas que declaran o imposto sobre o patrimonio, cantas son mulleres. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Emakumeak ondarearen gaineko zerga aitortzen dutenen artean", "Ondarearen gaineko zerga aitortzen duten 100 pertsonatik zenbat diren emakumeak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "declarantes-patrimonio-mas-6-millones": {
    en: ["People with more than 6 million euros in wealth tax returns", "People declaring more than 6.01 million euros after deducting debts and exempt assets such as family businesses. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Persones amb més de 6 milions d'euros a l'impost sobre el patrimoni", "Persones que declaren més de 6,01 milions d'euros després de treure els deutes i els béns exempts, com l'empresa familiar. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Persoas con máis de 6 millóns de euros no imposto sobre o patrimonio", "Persoas que declaran máis de 6,01 millóns de euros despois de quitar as débedas e os bens exentos, como a empresa familiar. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["6 milioi eurotik gorako ondarea duten pertsonak ondarearen gaineko zergan", "Zorrak eta salbuetsitako ondasunak (familia-enpresa, adibidez) kendu ondoren 6,01 milioi euro baino gehiago aitortzen dituzten pertsonak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "declarantes-patrimonio-mas-30-millones": {
    en: ["People with more than 30 million euros in wealth tax returns", "People declaring more than 30.05 million euros after deducting debts and exempt assets such as family businesses. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Persones amb més de 30 milions d'euros a l'impost sobre el patrimoni", "Persones que declaren més de 30,05 milions d'euros després de treure els deutes i els béns exempts, com l'empresa familiar. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Persoas con máis de 30 millóns de euros no imposto sobre o patrimonio", "Persoas que declaran máis de 30,05 millóns de euros despois de quitar as débedas e os bens exentos, como a empresa familiar. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["30 milioi eurotik gorako ondarea duten pertsonak ondarearen gaineko zergan", "Zorrak eta salbuetsitako ondasunak (familia-enpresa, adibidez) kendu ondoren 30,05 milioi euro baino gehiago aitortzen dituzten pertsonak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-exento-pct": {
    en: ["Share of declared wealth exempt from the tax", "Out of every 100 euros declared, how many are exempt: mostly family businesses, plus the main home up to 300,000 euros. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Part del patrimoni declarat que no paga l'impost", "De cada 100 euros que es declaren, els que estan exempts: sobretot empreses familiars, i l'habitatge habitual fins a 300.000 euros. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Parte do patrimonio declarado que non paga o imposto", "De cada 100 euros que se declaran, os que están exentos: sobre todo empresas familiares, e a vivenda habitual ata 300.000 euros. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Aitortutako ondaretik zergarik ordaintzen ez duen zatia", "Aitortutako 100 euro bakoitzetik, salbuetsita daudenak: batez ere familia-enpresak, eta ohiko etxebizitza 300.000 euroraino. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-inmuebles-pct": {
    en: ["Property in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in homes and other property. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Immobles en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en habitatges i altres immobles. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Inmobles no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en vivendas e outros inmobles. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Higiezinak aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, etxebizitzetan eta beste higiezin batzuetan daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-empresas-no-cotizadas-pct": {
    en: ["Unlisted companies in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in shares in unlisted companies, mostly family businesses. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Empreses que no cotitzen en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en accions i participacions d'empreses que no cotitzen a la borsa, gairebé sempre empreses familiars. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Empresas que non cotizan no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en accións e participacións de empresas que non cotizan en bolsa, case sempre empresas familiares. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Kotizatzen ez duten enpresak aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, burtsan kotizatzen ez duten enpresen akzioetan eta partaidetzetan, ia beti familia-enpresetan daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-acciones-cotizadas-pct": {
    en: ["Listed shares in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in shares in listed companies. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Accions de borsa en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en accions d'empreses que cotitzen a la borsa. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Accións de bolsa no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en accións de empresas que cotizan en bolsa. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Burtsako akzioak aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, burtsan kotizatzen duten enpresen akzioetan daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-fondos-pct": {
    en: ["Investment funds in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in investment funds and investment companies. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Fons d'inversió en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en fons d'inversió i societats d'inversió. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Fondos de investimento no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en fondos de investimento e sociedades de investimento. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Inbertsio-funtsak aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, inbertsio-funtsetan eta inbertsio-sozietateetan daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-cuentas-pct": {
    en: ["Accounts and deposits in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in bank accounts and deposits. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Comptes i dipòsits en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en comptes i dipòsits al banc. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Contas e depósitos no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en contas e depósitos no banco. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Kontuak eta gordailuak aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, banku-kontuetan eta gordailuetan daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-deuda-bonos-pct": {
    en: ["Government debt and bonds in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in government debt and bonds. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Deute públic i bons en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en deute públic i bons. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Débeda pública e bonos no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en débeda pública e bonos. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Zor publikoa eta bonuak aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, zor publikoan eta bonuetan daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-seguros-pct": {
    en: ["Life insurance and annuities in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in life insurance and annuities. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Assegurances de vida i rendes en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en assegurances de vida i rendes. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Seguros de vida e rendas no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en seguros de vida e rendas. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Bizi-aseguruak eta errentak aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, bizi-aseguruetan eta errentetan daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-negocio-propio-pct": {
    en: ["Own business in declared wealth", "Out of every 100 euros declared for the wealth tax, how many are held in assets of their own business, such as premises or machinery. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Negoci propi en el patrimoni declarat", "De cada 100 euros que declaren a l'impost sobre el patrimoni, els que estan en béns del propi negoci, com un local o maquinària. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Negocio propio no patrimonio declarado", "De cada 100 euros que declaran no imposto sobre o patrimonio, os que están en bens do propio negocio, como un local ou maquinaria. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Norberaren negozioa aitortutako ondarean", "Ondarearen gaineko zergan aitortutako 100 euro bakoitzetik, norberaren negozioaren ondasunetan, hala nola lokal batean edo makinerian daudenak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-arte": {
    en: ["Art and antiques in wealth tax returns", "Value of the works of art and antiques declared for the wealth tax. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Art i antiguitats a l'impost sobre el patrimoni", "Valor de les obres d'art i antiguitats que es declaren a l'impost sobre el patrimoni. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Arte e antigüidades no imposto sobre o patrimonio", "Valor das obras de arte e antigüidades que se declaran no imposto sobre o patrimonio. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Artea eta antzinakoak ondarearen gaineko zergan", "Ondarearen gaineko zergan aitortzen diren artelanen eta antzinakoen balioa. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-vehiculos-joyas": {
    en: ["Cars, boats and jewellery in wealth tax returns", "Value of the vehicles, boats, aircraft, jewellery and furs declared for the wealth tax. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Cotxes, vaixells i joies a l'impost sobre el patrimoni", "Valor dels vehicles, embarcacions, avions, joies i pells que es declaren a l'impost sobre el patrimoni. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Coches, barcos e xoias no imposto sobre o patrimonio", "Valor dos vehículos, embarcacións, avións, xoias e peles que se declaran no imposto sobre o patrimonio. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Autoak, itsasontziak eta bitxiak ondarearen gaineko zergan", "Ondarearen gaineko zergan aitortzen diren ibilgailu, itsasontzi, hegazkin, bitxi eta larruen balioa. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-criptomonedas": {
    en: ["Cryptocurrencies in wealth tax returns", "Value of the cryptocurrencies declared for the wealth tax. They have had their own box since 2021. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Criptomonedes a l'impost sobre el patrimoni", "Valor de les criptomonedes que es declaren a l'impost sobre el patrimoni. Tenen casella pròpia des del 2021. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Criptomoedas no imposto sobre o patrimonio", "Valor das criptomoedas que se declaran no imposto sobre o patrimonio. Teñen cadro propio desde 2021. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Kriptotxanponak ondarearen gaineko zergan", "Ondarearen gaineko zergan aitortzen diren kriptotxanponen balioa. 2021etik dute beren laukia. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "declarantes-patrimonio-criptomonedas": {
    en: ["People declaring cryptocurrencies for the wealth tax", "People who include cryptocurrencies in their wealth tax return. They have had their own box since 2021. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Persones que declaren criptomonedes a l'impost sobre el patrimoni", "Persones que posen criptomonedes a la seva declaració de l'impost sobre el patrimoni. Tenen casella pròpia des del 2021. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Persoas que declaran criptomoedas no imposto sobre o patrimonio", "Persoas que poñen criptomoedas na súa declaración do imposto sobre o patrimonio. Teñen cadro propio desde 2021. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Ondarearen gaineko zergan kriptotxanponak aitortzen dituzten pertsonak", "Ondarearen gaineko zergaren aitorpenean kriptotxanponak jartzen dituzten pertsonak. 2021etik dute beren laukia. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
  "patrimonio-declarado-deudas": {
    en: ["Debts of wealth tax filers", "Debts deducted in wealth tax returns. Those who owe tax or own more than 2 million euros in assets must file. The Basque Country and Navarre, which have their own tax, are not included."],
    ca: ["Deutes dels qui declaren l'impost sobre el patrimoni", "Deutes que es resten a les declaracions de l'impost sobre el patrimoni. Declara qui ha de pagar o té més de 2 milions d'euros en béns. Sense el País Basc ni Navarra, que tenen el seu propi impost."],
    gl: ["Débedas de quen declara o imposto sobre o patrimonio", "Débedas que se restan nas declaracións do imposto sobre o patrimonio. Declara quen ten que pagar ou ten máis de 2 millóns de euros en bens. Sen o País Vasco nin Navarra, que teñen o seu propio imposto."],
    eu: ["Ondarearen gaineko zerga aitortzen dutenen zorrak", "Ondarearen gaineko zergaren aitorpenetan kentzen diren zorrak. Ordaindu behar duenak edo 2 milioi eurotik gorako ondasunak dituenak aitortzen du. Euskadi eta Nafarroa gabe, beren zerga baitute."],
  },
} satisfies Record<string, Fila>;
