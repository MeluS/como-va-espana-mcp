// Indicadores de «infraestructuras» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

type L = 'en' | 'ca' | 'gl' | 'eu';
type T4 = Record<L, string>;
const f = (n: T4, a: T4): Fila => ({ en: [n.en, a.en], ca: [n.ca, a.ca], gl: [n.gl, a.gl], eu: [n.eu, a.eu] });
const mas = (a: T4, b: T4): T4 => ({ en: `${a.en} ${b.en}`, ca: `${a.ca} ${b.ca}`, gl: `${a.gl} ${b.gl}`, eu: `${a.eu} ${b.eu}` });

const CALIF: T4 = {
  en: 'The series keeps the status the INE assigns to each month.',
  ca: 'La sèrie conserva la qualificació que assigna l\'INE a cada mes.',
  gl: 'A serie conserva a cualificación que asigna o INE a cada mes.',
  eu: 'Serieak INEk hilabete bakoitzari ematen dion kalifikazioa gordetzen du.',
};
const AENA: T4 = {
  en: 'By region and province, the sum of their airports. Months of the current year are provisional: AENA gives them as final when the year closes.',
  ca: 'Per comunitat i província, la suma dels seus aeroports. Els mesos de l\'any en curs són provisionals: AENA els dona com a definitius en tancar l\'any.',
  gl: 'Por comunidade e provincia, a suma dos seus aeroportos. Os meses do ano en curso son provisionais: AENA dáos como definitivos ao pechar o ano.',
  eu: 'Erkidegoka eta probintziaka, beren aireportuen batura. Aurtengo hilabeteak behin-behinekoak dira: AENAk behin betiko gisa ematen ditu urtea ixtean.',
};
const RENFE: T4 = {
  en: 'According to Renfe\'s methodology, cancelled trains do not count',
  ca: 'Segons la metodologia de Renfe, els trens suprimits no compten',
  gl: 'Segundo a metodoloxía de Renfe, os trens suprimidos non contan',
  eu: 'Renferen metodologiaren arabera, kendutako trenak ez dira kontatzen',
};
const PUNTUAL = (tren: T4): T4 => ({
  en: `${tren.en} trains arriving at their final destination less than 5 minutes late, as a % of those that ran in the month.`,
  ca: `Trens ${tren.ca} que arriben a destinació final amb menys de 5 minuts de retard, en % dels que van circular al mes.`,
  gl: `Trens ${tren.gl} que chegan a destino final con menos de 5 minutos de atraso, en % dos que circularon no mes.`,
  eu: `Azken helmugara 5 minutu baino gutxiagoko atzerapenarekin iristen diren ${tren.eu} trenak, hilean ibili zirenen %-tan.`,
});
const OCDE: T4 = {
  en: 'The constant-price calculation is by the OECD. New construction, extension and renewal, without ordinary maintenance.',
  ca: 'El càlcul a preus constants és de l\'OCDE. Obra nova, ampliació i renovació, sense el manteniment ordinari.',
  gl: 'O cálculo a prezos constantes é da OCDE. Obra nova, ampliación e renovación, sen o mantemento ordinario.',
  eu: 'Prezio konstanteetako kalkulua ELGArena da. Obra berria, handitzea eta berritzea, ohiko mantentze-lanik gabe.',
};
const CONST = (que: T4, entre: T4, extra: T4): T4 => ({
  en: `Investment in ${que.en} in the year, at constant 2015 prices, divided by ${entre.en}. ${extra.en} Our own calculation.`,
  ca: `Inversió de l'any en ${que.ca}, a preus constants del 2015, dividida entre ${entre.ca}. ${extra.ca} Càlcul propi.`,
  gl: `Investimento do ano en ${que.gl}, a prezos constantes de 2015, dividido entre ${entre.gl}. ${extra.gl} Cálculo propio.`,
  eu: `Urteko inbertsioa ${que.eu}, 2015eko prezio konstanteetan, ${entre.eu} zatituta. ${extra.eu} Kalkulu propioa.`,
});
const HAB_EXTRA: T4 = {
  en: 'It takes into account both inflation and the fact that the country has more inhabitants.',
  ca: 'Té en compte alhora la inflació i que el país té més habitants.',
  gl: 'Ten en conta á vez a inflación e que o país ten máis habitantes.',
  eu: 'Inflazioa eta herrialdeak biztanle gehiago dituela, biak batera hartzen ditu kontuan.',
};
const POB: T4 = { en: 'the population on 1 January', ca: 'la població a 1 de gener', gl: 'a poboación a 1 de xaneiro', eu: 'urtarrilaren 1eko biztanleriarekin' };
const ADIF: T4 = {
  en: 'They are mainly roads: almost all railway investment is made by Adif and Adif Alta Velocidad, which are not in this figure.',
  ca: 'Sobretot són carreteres: gairebé tota la inversió ferroviària la fan Adif i Adif Alta Velocidad, que no són en aquesta xifra.',
  gl: 'Sobre todo son estradas: case todo o investimento ferroviario fano Adif e Adif Alta Velocidad, que non están nesta cifra.',
  eu: 'Batez ere errepideak dira: trenbide-inbertsio ia guztia Adifek eta Adif Alta Velocidadek egiten dute, eta ez daude zifra honetan.',
};
const MINIS: T4 = {
  en: 'the infrastructure ministry',
  ca: 'el ministeri de les infraestructures',
  gl: 'o ministerio das infraestruturas',
  eu: 'azpiegituren ministerioak',
};
const COBERT: T4 = {
  en: 'The year is that of the snapshot, at 30 June. Covered means it can be contracted at the home, not that it is contracted. The Ministry calculates it with operators\' data, plot by plot from the Cadastre.',
  ca: 'L\'any és el de la foto, a 30 de juny. Cobert vol dir que es pot contractar a la casa, no que es tingui contractat. Ho calcula el Ministeri amb les dades dels operadors, parcel·la a parcel·la del Cadastre.',
  gl: 'O ano é o da foto, a 30 de xuño. Cuberto quere dicir que se pode contratar na casa, non que se teña contratado. Calcúlao o Ministerio cos datos dos operadores, parcela a parcela do Catastro.',
  eu: 'Urtea argazkiarena da, ekainaren 30ean. Estalita egoteak esan nahi du etxean kontrata daitekeela, ez kontratatuta dagoela. Ministerioak kalkulatzen du operadoreen datuekin, Katastroko lursailez lursail.',
};
const CNMC: T4 = {
  en: 'CNMC data under a CC BY-SA 4.0 licence',
  ca: 'Dades de la CNMC amb llicència CC BY-SA 4.0',
  gl: 'Datos da CNMC con licenza CC BY-SA 4.0',
  eu: 'CNMCren datuak, CC BY-SA 4.0 lizentziarekin',
};
const CNMC_ANUAL: T4 = {
  en: 'Spain, month by month; regions and provinces, at 31 December of each year.',
  ca: 'Espanya, mes a mes; comunitats i províncies, a 31 de desembre de cada any.',
  gl: 'España, mes a mes; comunidades e provincias, a 31 de decembro de cada ano.',
  eu: 'Espainia, hilez hile; erkidegoak eta probintziak, urte bakoitzeko abenduaren 31n.',
};
const PUERTOS: T4 = {
  en: 'By region and province, the sum of their port authorities (Ferrol-San Cibrao, all in A Coruña).',
  ca: 'Per comunitat i província, la suma de les seves autoritats portuàries (Ferrol-San Cibrao, tota a la Corunya).',
  gl: 'Por comunidade e provincia, a suma das súas autoridades portuarias (Ferrol-San Cibrao, toda na Coruña).',
  eu: 'Erkidegoka eta probintziaka, beren portu-agintaritzen batura (Ferrol-San Cibrao, osorik A Coruñan).',
};
const EU2010: T4 = {
  en: 'Eurostat publishes the EU average since 2010.',
  ca: 'Eurostat publica la mitjana de la UE des del 2010.',
  gl: 'Eurostat publica a media da UE desde 2010.',
  eu: 'Eurostatek EBren batez bestekoa argitaratzen du 2010etik.',
};

export default {
  'inversion-publica-pib': f(
    { en: 'Public investment', ca: 'Inversió pública', gl: 'Investimento público', eu: 'Inbertsio publikoa' },
    {
      en: 'What all administrations (State, regions, municipalities and Social Security) invest in roads, railways, buildings, equipment and other durable goods, as a percentage of GDP. It does not include investment by public companies that the national accounts leave outside government, such as Aena.',
      ca: 'El que inverteixen totes les administracions (Estat, comunitats, ajuntaments i Seguretat Social) en carreteres, vies, edificis, equips i altres béns duradors, en percentatge del PIB. No inclou el que inverteixen les empreses públiques que els comptes nacionals deixen fora de les administracions, com Aena.',
      gl: 'O que invisten todas as administracións (Estado, comunidades, concellos e Seguridade Social) en estradas, vías, edificios, equipos e outros bens duradeiros, en porcentaxe do PIB. Non inclúe o que invisten as empresas públicas que as contas nacionais deixan fóra das administracións, como Aena.',
      eu: 'Administrazio guztiek (Estatua, erkidegoak, udalak eta Gizarte Segurantza) errepideetan, trenbideetan, eraikinetan, ekipoetan eta beste ondasun iraunkor batzuetan inbertitzen dutena, BPGaren ehunekotan. Ez du barne hartzen kontu nazionalek administrazioetatik kanpo uzten dituzten enpresa publikoek inbertitzen dutena, Aena kasu.',
    }),
  'puntualidad-ave-larga-distancia': f(
    { en: 'Punctuality of AVE and Long Distance trains', ca: 'Puntualitat de l\'AVE i la Llarga Distància', gl: 'Puntualidade do AVE e a Longa Distancia', eu: 'AVEren eta Distantzia Luzeko trenen puntualtasuna' },
    mas(PUNTUAL({ en: 'Renfe AVE and Long Distance', ca: 'AVE i de Llarga Distància de Renfe', gl: 'AVE e de Longa Distancia de Renfe', eu: 'Renferen AVE eta Distantzia Luzeko' }), {
      en: `${RENFE.en} and the figure combines all causes of delay (including infrastructure, managed by Adif). Only Renfe: it does not include Ouigo or Iryo.`,
      ca: `${RENFE.ca} i la dada ajunta totes les causes del retard (també la infraestructura, que gestiona Adif). Només Renfe: no inclou Ouigo ni Iryo.`,
      gl: `${RENFE.gl} e o dato xunta todas as causas do atraso (tamén a infraestrutura, que xestiona Adif). Só Renfe: non inclúe Ouigo nin Iryo.`,
      eu: `${RENFE.eu} eta datuak atzerapenaren arrazoi guztiak biltzen ditu (baita azpiegitura ere, Adifek kudeatzen duena). Renfe bakarrik: ez ditu Ouigo ezta Iryo ere barne hartzen.`,
    })),
  'puntualidad-media-distancia': f(
    { en: 'Punctuality of Medium Distance trains', ca: 'Puntualitat de la Mitjana Distància', gl: 'Puntualidade da Media Distancia', eu: 'Distantzia Ertaineko trenen puntualtasuna' },
    mas(PUNTUAL({ en: 'Renfe Medium Distance', ca: 'de Mitjana Distància de Renfe', gl: 'de Media Distancia de Renfe', eu: 'Renferen Distantzia Ertaineko' }), {
      en: `${RENFE.en} and the figure combines all causes of delay.`,
      ca: `${RENFE.ca} i la dada ajunta totes les causes del retard.`,
      gl: `${RENFE.gl} e o dato xunta todas as causas do atraso.`,
      eu: `${RENFE.eu} eta datuak atzerapenaren arrazoi guztiak biltzen ditu.`,
    })),
  'puntualidad-cercanias': f(
    { en: 'Punctuality of commuter trains (Cercanías)', ca: 'Puntualitat de Rodalies', gl: 'Puntualidade de Proximidade (Cercanías)', eu: 'Aldiriko trenen puntualtasuna (Cercanías)' },
    mas(PUNTUAL({ en: 'Renfe Cercanías and Rodalies', ca: 'de Rodalies i Cercanías de Renfe', gl: 'de Cercanías e Rodalies de Renfe', eu: 'Renferen Cercanías eta Rodalies' }), {
      en: `All networks together (on-time trains of each network over its services; our own calculation). ${RENFE.en} and only arrival at the end of the route is considered, not intermediate stops.`,
      ca: `Amb tots els nuclis junts (els trens puntuals de cada nucli entre les seves circulacions; càlcul propi). ${RENFE.ca} i només es mira l'arribada al final del recorregut, no les parades intermèdies.`,
      gl: `Con todos os núcleos xuntos (os trens á súa hora de cada núcleo entre as súas circulacións; cálculo propio). ${RENFE.gl} e só se mira a chegada ao final do percorrido, non as paradas intermedias.`,
      eu: `Nukleo guztiak batera (nukleo bakoitzeko garaiz iritsitako trenak bere zirkulazioekin zatituta; kalkulu propioa). ${RENFE.eu} eta ibilbidearen amaierako iritsiera bakarrik begiratzen da, ez tarteko geltokiak.`,
    })),
  'viajeros-transporte-urbano': f(
    { en: 'Urban public transport passengers', ca: 'Viatgers del transport urbà', gl: 'Viaxeiros do transporte urbano', eu: 'Hiri-garraioko bidaiariak' },
    mas({ en: 'Metro and city bus passengers in all cities in the month.', ca: 'Viatgers de metro i autobús urbà de totes les ciutats al mes.', gl: 'Viaxeiros de metro e autobús urbano de todas as cidades no mes.', eu: 'Hiri guztietako metroko eta hiri-autobuseko bidaiariak hilean.' }, CALIF)),
  'viajeros-metro': f(
    { en: 'Metro passengers', ca: 'Viatgers del metro', gl: 'Viaxeiros do metro', eu: 'Metroko bidaiariak' },
    {
      en: 'Passenger journeys in Spain and in the seven metro networks. Each network can cover several municipalities. It includes light rail run by the metro companies. The status the INE assigns to each month is kept.',
      ca: 'Viatges de passatgers a Espanya i a les set xarxes de metro. Cada xarxa pot abastar diversos municipis. Inclou el metro lleuger que gestionen les empreses de metro. Es conserva la qualificació que assigna l\'INE a cada mes.',
      gl: 'Viaxes de pasaxeiros en España e nas sete redes de metro. Cada rede pode abranguer varios concellos. Inclúe o metro lixeiro que xestionan as empresas de metro. Consérvase a cualificación que asigna o INE a cada mes.',
      eu: 'Bidaiarien bidaiak Espainian eta zazpi metro-sareetan. Sare bakoitzak hainbat udalerri har ditzake. Metro-enpresek kudeatzen duten metro arina barne. INEk hilabete bakoitzari ematen dion kalifikazioa gordetzen da.',
    }),
  'viajeros-autobus-urbano': f(
    { en: 'City bus passengers', ca: 'Viatgers de l\'autobús urbà', gl: 'Viaxeiros do autobús urbano', eu: 'Hiri-autobuseko bidaiariak' },
    mas({ en: 'Passengers of regular city buses in the month. By region, the INE does not give those with a single large operator (Balearic Islands, Cantabria, Navarre, La Rioja, Ceuta and Melilla), so as not to reveal its data; by city, only the seven with a metro.', ca: 'Viatgers de l\'autobús urbà regular al mes. Per comunitat, l\'INE no dona les que tenen un sol operador gran (Balears, Cantàbria, Navarra, la Rioja, Ceuta i Melilla), per no revelar-ne les dades; per ciutat, només les set que tenen metro.', gl: 'Viaxeiros do autobús urbano regular no mes. Por comunidade, o INE non dá as que teñen un só operador grande (Baleares, Cantabria, Navarra, A Rioxa, Ceuta e Melilla), para non revelar os seus datos; por cidade, só as sete que teñen metro.', eu: 'Hiri-autobus erregularreko bidaiariak hilean. Erkidegoka, INEk ez ditu ematen operadore handi bakarra dutenak (Balearrak, Kantabria, Nafarroa, Errioxa, Ceuta eta Melilla), haien datuak ez agerian uzteko; hiriz hiri, metroa duten zazpiak bakarrik.' }, CALIF)),
  'viajeros-cercanias': f(
    { en: 'Commuter rail passengers', ca: 'Viatgers de Rodalies', gl: 'Viaxeiros de Cercanías', eu: 'Aldiriko trenetako bidaiariak' },
    mas({ en: 'Passengers of commuter trains (Renfe and those of the regions) in the month.', ca: 'Viatgers dels trens de rodalies (Renfe i els de les comunitats) al mes.', gl: 'Viaxeiros dos trens de Cercanías (Renfe e os das comunidades) no mes.', eu: 'Aldiriko trenetako bidaiariak (Renfe eta erkidegoetakoak) hilean.' }, CALIF)),
  'viajeros-alta-velocidad': f(
    { en: 'High-speed rail passengers', ca: 'Viatgers d\'alta velocitat', gl: 'Viaxeiros de alta velocidade', eu: 'Abiadura handiko bidaiariak' },
    mas({ en: 'Passengers of long-distance high-speed trains in the month, of all companies.', ca: 'Viatgers dels trens d\'alta velocitat de llarga distància al mes, de totes les companyies.', gl: 'Viaxeiros dos trens de alta velocidade de longa distancia no mes, de todas as compañías.', eu: 'Distantzia luzeko abiadura handiko trenetako bidaiariak hilean, konpainia guztietakoak.' }, CALIF)),
  'pasajeros-aeropuertos': f(
    { en: 'Airport passengers', ca: 'Passatgers dels aeroports', gl: 'Pasaxeiros dos aeroportos', eu: 'Aireportuetako bidaiariak' },
    mas({ en: 'Passengers arriving at and departing from AENA network airports in the month (a return trip counts twice at each airport).', ca: 'Passatgers que arriben i surten dels aeroports de la xarxa d\'AENA al mes (un viatge d\'anada i tornada compta dues vegades a cada aeroport).', gl: 'Pasaxeiros que chegan e saen dos aeroportos da rede de AENA no mes (unha viaxe de ida e volta conta dúas veces en cada aeroporto).', eu: 'AENA sareko aireportuetara iristen eta handik irteten diren bidaiariak hilean (joan-etorriko bidaia batek bi aldiz kontatzen du aireportu bakoitzean).' }, AENA)),
  'operaciones-aeropuertos': f(
    { en: 'Flights at airports', ca: 'Vols als aeroports', gl: 'Voos nos aeroportos', eu: 'Aireportuetako hegaldiak' },
    mas({ en: 'Operations (landings and take-offs) at AENA network airports in the month, of all types of flight.', ca: 'Operacions (aterratges i enlairaments) als aeroports de la xarxa d\'AENA al mes, de tota mena de vols.', gl: 'Operacións (aterraxes e despegues) nos aeroportos da rede de AENA no mes, de todo tipo de voos.', eu: 'AENA sareko aireportuetako eragiketak (lurreratzeak eta aireratzeak) hilean, mota guztietako hegaldiak.' }, AENA)),
  'mercancias-aeropuertos': f(
    { en: 'Airport freight', ca: 'Mercaderies dels aeroports', gl: 'Mercadorías dos aeroportos', eu: 'Aireportuetako salgaiak' },
    mas({ en: 'Tonnes of air cargo arriving at and departing from AENA network airports in the month.', ca: 'Tones de càrrega aèria que arriben i surten dels aeroports de la xarxa d\'AENA al mes.', gl: 'Toneladas de carga aérea que chegan e saen dos aeroportos da rede de AENA no mes.', eu: 'AENA sareko aireportuetara iristen eta handik irteten diren aire-zamaren tonak hilean.' }, AENA)),
  'mercancias-carretera': f(
    { en: 'Road freight transport', ca: 'Mercaderies transportades per carretera', gl: 'Mercadorías transportadas por estrada', eu: 'Errepidez garraiatutako salgaiak' },
    { en: 'Tonnes moved in the quarter by lorries with more than 3.5 tonnes of payload registered in Spain, within the country and on international journeys.', ca: 'Tones que mouen al trimestre els camions de més de 3,5 tones de càrrega matriculats a Espanya, dins del país i en viatges internacionals.', gl: 'Toneladas que moven no trimestre os camións de máis de 3,5 toneladas de carga matriculados en España, dentro do país e en viaxes internacionais.', eu: 'Espainian matrikulatutako 3,5 tona baino gehiagoko zama duten kamioiek hiruhilekoan mugitzen dituzten tonak, herrialde barruan eta nazioarteko bidaietan.' }),
  'pasajeros-puertos': f(
    { en: 'Port passengers', ca: 'Passatgers dels ports', gl: 'Pasaxeiros dos portos', eu: 'Portuetako bidaiariak' },
    mas({ en: 'Passengers embarking, disembarking or in transit at State ports in the month, on scheduled ships and cruises.', ca: 'Passatgers que embarquen, desembarquen o passen en trànsit pels ports de l\'Estat al mes, en vaixells de línia i en creuers.', gl: 'Pasaxeiros que embarcan, desembarcan ou pasan en tránsito polos portos do Estado no mes, en barcos de liña e en cruceiros.', eu: 'Estatuko portuetan hilean ontziratzen, lehorreratzen edo igarotzen diren bidaiariak, linea-itsasontzietan eta gurutzaldietan.' }, PUERTOS)),
  'cruceristas': f(
    { en: 'Cruise passengers', ca: 'Creueristes', gl: 'Cruceiristas', eu: 'Gurutzaldietako bidaiariak' },
    { en: 'Cruise passengers embarking, disembarking or calling at State ports in the month. By region and province, the sum of their port authorities.', ca: 'Passatgers de creuer que embarquen, desembarquen o fan escala als ports de l\'Estat al mes. Per comunitat i província, la suma de les seves autoritats portuàries.', gl: 'Pasaxeiros de cruceiro que embarcan, desembarcan ou fan escala nos portos do Estado no mes. Por comunidade e provincia, a suma das súas autoridades portuarias.', eu: 'Estatuko portuetan hilean ontziratzen, lehorreratzen edo eskala egiten duten gurutzaldietako bidaiariak. Erkidegoka eta probintziaka, beren portu-agintaritzen batura.' }),
  'mercancias-puertos': f(
    { en: 'Port freight', ca: 'Mercaderies dels ports', gl: 'Mercadorías dos portos', eu: 'Portuetako salgaiak' },
    mas({ en: 'Tonnes of goods loaded, unloaded or in transit at State ports in the month, including container tare.', ca: 'Tones de mercaderies que carreguen, descarreguen o passen en trànsit pels ports de l\'Estat al mes, amb les tares dels contenidors.', gl: 'Toneladas de mercadorías que cargan, descargan ou pasan en tránsito polos portos do Estado no mes, coas taras dos contedores.', eu: 'Estatuko portuetan hilean kargatzen, deskargatzen edo igarotzen diren salgai-tonak, edukiontzien tarekin.' }, PUERTOS)),
  'licitacion-publica': f(
    { en: 'Public works tenders', ca: 'Licitació d\'obra pública', gl: 'Licitación de obra pública', eu: 'Obra publikoaren lizitazioa' },
    { en: 'Value of construction works (buildings and civil engineering) put out to tender in the month by all public administrations: State, Social Security, autonomous regions and local bodies. It varies a lot from month to month because of large contracts.', ca: 'Import de les obres de construcció (edificis i enginyeria civil) que treuen a concurs al mes totes les administracions públiques: Estat, Seguretat Social, comunitats autònomes i ens locals. Varia molt d\'un mes a l\'altre pels grans contractes.', gl: 'Importe das obras de construción (edificios e enxeñaría civil) que sacan a concurso no mes todas as administracións públicas: Estado, Seguridade Social, comunidades autónomas e entes locais. Varía moito dun mes a outro polos grandes contratos.', eu: 'Administrazio publiko guztiek (Estatua, Gizarte Segurantza, autonomia-erkidegoak eta toki-erakundeak) hilean lehiaketara ateratzen dituzten eraikuntza-obren zenbatekoa (eraikinak eta ingeniaritza zibila). Asko aldatzen da hilabete batetik bestera kontratu handiengatik.' }),
  'inversion-transporte-pib': f(
    { en: 'Public investment in transport', ca: 'Inversió pública en transport', gl: 'Investimento público en transporte', eu: 'Garraioko inbertsio publikoa' },
    mas({ en: 'The part of government investment that goes to transport (roads, rail, ports, airports and urban transport), as a percentage of GDP, according to the European functional classification (COFOG).', ca: 'La part de la inversió de les administracions que va a transport (carreteres, ferrocarril, ports, aeroports i transport urbà), en percentatge del PIB, segons la classificació funcional europea (COFOG).', gl: 'A parte do investimento das administracións que vai a transporte (estradas, ferrocarril, portos, aeroportos e transporte urbano), en porcentaxe do PIB, segundo a clasificación funcional europea (COFOG).', eu: 'Administrazioen inbertsiotik garraiora doan zatia (errepideak, trenbidea, portuak, aireportuak eta hiri-garraioa), BPGaren ehunekotan, Europako sailkapen funtzionalaren arabera (COFOG).' }, EU2010)),
  'gasto-transporte-pib': f(
    { en: 'Public spending on transport', ca: 'Despesa pública en transport', gl: 'Gasto público en transporte', eu: 'Garraioko gastu publikoa' },
    mas({ en: 'Everything administrations spend on transport, as a percentage of GDP: besides their own investment, maintenance, staff and subsidies and transfers to transport.', ca: 'Tot el que gasten les administracions en transport, en percentatge del PIB: a més de la inversió pròpia, la conservació, el personal i les subvencions i transferències al transport.', gl: 'Todo o que gastan as administracións en transporte, en porcentaxe do PIB: ademais do investimento propio, a conservación, o persoal e as subvencións e transferencias ao transporte.', eu: 'Administrazioek garraioan gastatzen duten guztia, BPGaren ehunekotan: inbertsio propioaz gain, kontserbazioa, langileak eta garraiorako dirulaguntzak eta transferentziak.' }, EU2010)),
  'inversion-ferrocarril': f(
    { en: 'Railway investment', ca: 'Inversió en ferrocarril', gl: 'Investimento en ferrocarril', eu: 'Trenbide-inbertsioa' },
    { en: 'Spending in the year on building, extending and renewing the rail network (new construction, reconstruction and major repairs), whether from the State budget or from entities such as Adif. It does not include ordinary maintenance. In euros of each year, not adjusted for inflation.', ca: 'Despesa de l\'any a construir, ampliar i renovar la xarxa ferroviària (obra nova, reconstrucció i grans reparacions), vingui del pressupost de l\'Estat o d\'entitats com Adif. No inclou el manteniment ordinari. En euros de cada any, sense descomptar la inflació.', gl: 'Gasto do ano en construír, ampliar e renovar a rede ferroviaria (obra nova, reconstrución e grandes reparacións), veña do orzamento do Estado ou de entidades como Adif. Non inclúe o mantemento ordinario. En euros de cada ano, sen descontar a inflación.', eu: 'Trenbide-sarea eraikitzeko, handitzeko eta berritzeko urteko gastua (obra berria, berreraikitzea eta konponketa handiak), Estatuaren aurrekontutik edo Adif bezalako erakundeetatik etorri. Ez du ohiko mantentze-lana barne hartzen. Urte bakoitzeko eurotan, inflazioa kendu gabe.' }),
  'inversion-carreteras': f(
    { en: 'Road investment', ca: 'Inversió en carreteres', gl: 'Investimento en estradas', eu: 'Errepide-inbertsioa' },
    { en: 'Spending in the year on building, extending and renewing roads and motorways (new construction, reconstruction and major repairs), by all administrations. It does not include ordinary maintenance. In euros of each year, not adjusted for inflation.', ca: 'Despesa de l\'any a construir, ampliar i renovar carreteres i autovies (obra nova, reconstrucció i grans reparacions), de totes les administracions. No inclou el manteniment ordinari. En euros de cada any, sense descomptar la inflació.', gl: 'Gasto do ano en construír, ampliar e renovar estradas e autovías (obra nova, reconstrución e grandes reparacións), de todas as administracións. Non inclúe o mantemento ordinario. En euros de cada ano, sen descontar a inflación.', eu: 'Errepideak eta autobideak eraikitzeko, handitzeko eta berritzeko urteko gastua (obra berria, berreraikitzea eta konponketa handiak), administrazio guztiena. Ez du ohiko mantentze-lana barne hartzen. Urte bakoitzeko eurotan, inflazioa kendu gabe.' }),
  'inversion-ferrocarril-real': f(
    { en: 'Railway investment, adjusted for inflation', ca: 'Inversió en ferrocarril, descomptant la inflació', gl: 'Investimento en ferrocarril, descontando a inflación', eu: 'Trenbide-inbertsioa, inflazioa kenduta' },
    mas({ en: 'Investment in the rail network each year at constant 2015 prices, so that years can be compared without price rises distorting it: the same money builds less when construction costs more.', ca: 'La inversió a la xarxa ferroviària de cada any a preus constants del 2015, per poder comparar anys sense que la pujada de preus ho distorsioni: amb els mateixos diners es fa menys obra quan construir costa més.', gl: 'O investimento na rede ferroviaria de cada ano a prezos constantes de 2015, para poder comparar anos sen que a suba de prezos o distorsione: co mesmo diñeiro faise menos obra cando construír custa máis.', eu: 'Urte bakoitzeko trenbide-sareko inbertsioa 2015eko prezio konstanteetan, urteak alderatu ahal izateko prezioen igoerak distortsionatu gabe: diru berarekin obra gutxiago egiten da eraikitzea garestiagoa denean.' }, OCDE)),
  'inversion-carreteras-real': f(
    { en: 'Road investment, adjusted for inflation', ca: 'Inversió en carreteres, descomptant la inflació', gl: 'Investimento en estradas, descontando a inflación', eu: 'Errepide-inbertsioa, inflazioa kenduta' },
    mas({ en: 'Investment in roads and motorways each year at constant 2015 prices, so that years can be compared without price rises distorting it.', ca: 'La inversió en carreteres i autovies de cada any a preus constants del 2015, per poder comparar anys sense que la pujada de preus ho distorsioni.', gl: 'O investimento en estradas e autovías de cada ano a prezos constantes de 2015, para poder comparar anos sen que a suba de prezos o distorsione.', eu: 'Urte bakoitzeko errepide eta autobideetako inbertsioa 2015eko prezio konstanteetan, urteak alderatu ahal izateko prezioen igoerak distortsionatu gabe.' }, OCDE)),
  'red-alta-velocidad': f(
    { en: 'High-speed rail network', ca: 'Xarxa d\'alta velocitat', gl: 'Rede de alta velocidade', eu: 'Abiadura handiko sarea' },
    { en: 'Kilometres of lines built for high speed in service at the end of the year. It does not count upgraded conventional lines. Eurostat publishes the figure since 2008.', ca: 'Quilòmetres de línies construïdes per a alta velocitat que estan en servei en acabar l\'any. No compta les línies convencionals adaptades. Eurostat publica la dada des del 2008.', gl: 'Quilómetros de liñas construídas para alta velocidade que están en servizo ao rematar o ano. Non conta as liñas convencionais adaptadas. Eurostat publica o dato desde 2008.', eu: 'Abiadura handirako eraikitako eta urte amaieran zerbitzuan dauden linea-kilometroak. Ez ditu kontatzen egokitutako linea konbentzionalak. Eurostatek 2008tik argitaratzen du datua.' }),
  'red-ferroviaria': f(
    { en: 'Railway network', ca: 'Xarxa ferroviària', gl: 'Rede ferroviaria', eu: 'Trenbide-sarea' },
    { en: 'Kilometres of railway lines in service at the end of the year, counting high-speed and the conventional network.', ca: 'Quilòmetres de línies de ferrocarril en servei en acabar l\'any, comptant l\'alta velocitat i la xarxa convencional.', gl: 'Quilómetros de liñas de ferrocarril en servizo ao rematar o ano, contando a alta velocidade e a rede convencional.', eu: 'Urte amaieran zerbitzuan dauden trenbide-linea kilometroak, abiadura handia eta sare konbentzionala kontatuta.' }),
  'red-autovias': f(
    { en: 'Motorways and dual carriageways', ca: 'Autopistes i autovies', gl: 'Autoestradas e autovías', eu: 'Autopistak eta autobideak' },
    { en: 'Kilometres of motorways and dual carriageways in service, State-owned, regional and toll roads.', ca: 'Quilòmetres d\'autopistes i autovies en servei, de l\'Estat, de les comunitats i de peatge.', gl: 'Quilómetros de autoestradas e autovías en servizo, do Estado, das comunidades e de peaxe.', eu: 'Zerbitzuan dauden autopista eta autobideen kilometroak, Estatukoak, erkidegoetakoak eta ordainpekoak.' }),
  'inversion-ferrocarril-km': f(
    { en: 'Railway investment per kilometre of network', ca: 'Inversió en ferrocarril per quilòmetre de xarxa', gl: 'Investimento en ferrocarril por quilómetro de rede', eu: 'Trenbide-inbertsioa sareko kilometroko' },
    CONST({ en: 'the rail network', ca: 'la xarxa ferroviària', gl: 'a rede ferroviaria', eu: 'trenbide-sarean' },
      { en: 'the kilometres of line in service', ca: 'els quilòmetres de línia en servei', gl: 'os quilómetros de liña en servizo', eu: 'zerbitzuan dauden linea-kilometroekin' },
      { en: 'It is used to compare years taking into account both inflation and the size of the network.', ca: 'Serveix per comparar anys tenint en compte alhora la inflació i la mida de la xarxa.', gl: 'Serve para comparar anos tendo en conta á vez a inflación e o tamaño da rede.', eu: 'Urteak alderatzeko balio du, inflazioa eta sarearen tamaina batera kontuan hartuta.' })),
  'inversion-ferrocarril-km-av': f(
    { en: 'Railway investment per kilometre of high-speed line', ca: 'Inversió en ferrocarril per quilòmetre d\'alta velocitat', gl: 'Investimento en ferrocarril por quilómetro de alta velocidade', eu: 'Trenbide-inbertsioa abiadura handiko kilometroko' },
    CONST({ en: 'the whole rail network', ca: 'tota la xarxa ferroviària', gl: 'toda a rede ferroviaria', eu: 'trenbide-sare osoan' },
      { en: 'the kilometres of high-speed line in service', ca: 'els quilòmetres d\'alta velocitat en servei', gl: 'os quilómetros de alta velocidade en servizo', eu: 'zerbitzuan dauden abiadura handiko kilometroekin' },
      { en: 'This website\'s sources do not separate investment in high speed from investment in the rest of the network, so it is not the cost of a kilometre: it shows how investment has changed as the high-speed network grew. Since 2008.', ca: 'Les fonts d\'aquesta web no separen el que s\'ha invertit en alta velocitat del que s\'ha invertit a la resta de la xarxa, així que no és el cost d\'un quilòmetre: ensenya com ha canviat la inversió mentre la xarxa d\'alta velocitat creixia. Des del 2008.', gl: 'As fontes desta web non separan o investido en alta velocidade do investido no resto da rede, así que non é o custo dun quilómetro: amosa como cambiou o investimento mentres a rede de alta velocidade medraba. Desde 2008.', eu: 'Webgune honen iturriek ez dute bereizten abiadura handian inbertitutakoa eta gainerako sarean inbertitutakoa; beraz, ez da kilometro baten kostua: abiadura handiko sarea hazten zen bitartean inbertsioa nola aldatu den erakusten du. 2008tik.' })),
  'inversion-ferrocarril-habitante': f(
    { en: 'Railway investment per inhabitant', ca: 'Inversió en ferrocarril per habitant', gl: 'Investimento en ferrocarril por habitante', eu: 'Trenbide-inbertsioa biztanleko' },
    CONST({ en: 'the rail network', ca: 'la xarxa ferroviària', gl: 'a rede ferroviaria', eu: 'trenbide-sarean' }, POB, HAB_EXTRA)),
  'inversion-carreteras-habitante': f(
    { en: 'Road investment per inhabitant', ca: 'Inversió en carreteres per habitant', gl: 'Investimento en estradas por habitante', eu: 'Errepide-inbertsioa biztanleko' },
    CONST({ en: 'roads and motorways', ca: 'carreteres i autovies', gl: 'estradas e autovías', eu: 'errepide eta autobideetan' }, POB, HAB_EXTRA)),
  'inversion-carreteras-km': f(
    { en: 'Road investment per kilometre of motorway', ca: 'Inversió en carreteres per quilòmetre d\'autovia', gl: 'Investimento en estradas por quilómetro de autovía', eu: 'Errepide-inbertsioa autobide-kilometroko' },
    CONST({ en: 'all roads', ca: 'totes les carreteres', gl: 'todas as estradas', eu: 'errepide guztietan' },
      { en: 'the kilometres of motorways and dual carriageways in service', ca: 'els quilòmetres d\'autopistes i autovies en servei', gl: 'os quilómetros de autoestradas e autovías en servizo', eu: 'zerbitzuan dauden autopista eta autobideen kilometroekin' },
      { en: 'The sources do not separate investment in motorways from investment in other roads, so it is not the cost of a kilometre of motorway: it is used to compare years taking into account inflation and the size of the network.', ca: 'Les fonts no separen el que s\'ha invertit en autovies del que s\'ha invertit a la resta de carreteres, així que no és el cost d\'un quilòmetre d\'autovia: serveix per comparar anys tenint en compte la inflació i la mida de la xarxa.', gl: 'As fontes non separan o investido en autovías do investido no resto de estradas, así que non é o custo dun quilómetro de autovía: serve para comparar anos tendo en conta a inflación e o tamaño da rede.', eu: 'Iturriek ez dute bereizten autobideetan inbertitutakoa eta gainerako errepideetan inbertitutakoa; beraz, ez da autobide-kilometro baten kostua: urteak alderatzeko balio du, inflazioa eta sarearen tamaina kontuan hartuta.' })),
  'inversion-transportes-ejecutada-real': f(
    { en: 'Investment executed by the Transport Ministry, adjusted for inflation', ca: 'Inversions del Ministeri de Transports executades, descomptant la inflació', gl: 'Investimentos do Ministerio de Transportes executados, descontando a inflación', eu: 'Garraio Ministerioak gauzatutako inbertsioak, inflazioa kenduta' },
    mas({ en: `The investment ${MINIS.en} executed each year, converted to 2025 euros with each year's average CPI so that price rises do not distort the comparison.`, ca: `Les inversions que ${MINIS.ca} va executar cada any, passades a euros del 2025 amb l'IPC mitjà de cada any perquè la pujada de preus no distorsioni la comparació.`, gl: `Os investimentos que ${MINIS.gl} executou cada ano, pasados a euros de 2025 co IPC medio de cada ano para que a suba de prezos non distorsione a comparación.`, eu: `Azpiegituren ministerioak urtero gauzatutako inbertsioak, 2025eko eurotara pasatuta urte bakoitzeko batez besteko KPIarekin, prezioen igoerak alderaketa distortsiona ez dezan.` }, ADIF)),
  'inversion-transportes-presupuesto': f(
    { en: 'Transport Ministry investment: budget', ca: 'Inversions del Ministeri de Transports: pressupost', gl: 'Investimentos do Ministerio de Transportes: orzamento', eu: 'Garraio Ministerioaren inbertsioak: aurrekontua' },
    mas({ en: 'Money the infrastructure ministry (Public Works until 2020, today Transport and Sustainable Mobility) had for investment at the end of the year: the chapter 6 appropriation with the increases and cuts made during the year.', ca: 'Diners que el ministeri de les infraestructures (Foment fins al 2020, avui Transports i Mobilitat Sostenible) tenia per a inversions en acabar l\'any: el crèdit del capítol 6 amb les ampliacions i retallades fetes durant l\'exercici.', gl: 'Diñeiro que o ministerio das infraestruturas (Fomento ata 2020, hoxe Transportes e Mobilidade Sostible) tiña para investimentos ao rematar o ano: o crédito do capítulo 6 coas ampliacións e recortes feitos durante o exercicio.', eu: 'Azpiegituren ministerioak (Sustapena 2020ra arte, gaur Garraio eta Mugikortasun Jasangarria) urte amaieran inbertsioetarako zuen dirua: 6. kapituluko kreditua, ekitaldian egindako handitze eta murrizketekin.' }, ADIF)),
  'inversion-transportes-ejecutada': f(
    { en: 'Transport Ministry investment: executed', ca: 'Inversions del Ministeri de Transports: executat', gl: 'Investimentos do Ministerio de Transportes: executado', eu: 'Garraio Ministerioaren inbertsioak: gauzatua' },
    mas({ en: `Investment ${MINIS.en} actually executed in the year: work done and recognised as expenditure (recognised obligations of chapter 6), with data at 31 December.`, ca: `Inversions que ${MINIS.ca} va executar de debò durant l'any: obra feta i reconeguda com a despesa (obligacions reconegudes del capítol 6), amb dades a 31 de desembre.`, gl: `Investimentos que ${MINIS.gl} executou de verdade no ano: obra feita e recoñecida como gasto (obrigas recoñecidas do capítulo 6), con datos a 31 de decembro.`, eu: `Azpiegituren ministerioak urtean benetan gauzatutako inbertsioak: egindako eta gastu gisa aitortutako obra (6. kapituluko aitortutako betebeharrak), abenduaren 31ko datuekin.` }, ADIF)),
  'inversion-transportes-ejecucion': f(
    { en: 'Transport Ministry investment: share executed', ca: 'Inversions del Ministeri de Transports: part executada', gl: 'Investimentos do Ministerio de Transportes: parte executada', eu: 'Garraio Ministerioaren inbertsioak: gauzatutako zatia' },
    { en: `Out of every 100 euros ${MINIS.en} had for investment at the end of the year, how many were executed (recognised obligations over final appropriations of chapter 6, at 31 December).`, ca: `De cada 100 euros que ${MINIS.ca} tenia per a inversions en acabar l'any, quants se'n van executar (obligacions reconegudes entre crèdits definitius del capítol 6, a 31 de desembre).`, gl: `De cada 100 euros que ${MINIS.gl} tiña para investimentos ao rematar o ano, cantos se executaron (obrigas recoñecidas entre créditos definitivos do capítulo 6, a 31 de decembro).`, eu: `Azpiegituren ministerioak urte amaieran inbertsioetarako zituen 100 eurotik, zenbat gauzatu ziren (aitortutako betebeharrak 6. kapituluko behin betiko kredituekin zatituta, abenduaren 31n).` }),
  'inversion-estado-ejecucion': f(
    { en: 'State investment: share executed', ca: 'Inversions de l\'Estat: part executada', gl: 'Investimentos do Estado: parte executada', eu: 'Estatuaren inbertsioak: gauzatutako zatia' },
    { en: 'Out of every 100 euros all ministries had for investment at the end of the year, how many were executed (chapter 6 of the State budget, at 31 December). It includes Defence investment, which since 2017 has been around half or more of what is executed.', ca: 'De cada 100 euros que tots els ministeris tenien per a inversions en acabar l\'any, quants se\'n van executar (capítol 6 del pressupost de l\'Estat, a 31 de desembre). Inclou les inversions de Defensa, que des del 2017 són al voltant de la meitat o més del que s\'ha executat.', gl: 'De cada 100 euros que todos os ministerios tiñan para investimentos ao rematar o ano, cantos se executaron (capítulo 6 do orzamento do Estado, a 31 de decembro). Inclúe os investimentos de Defensa, que desde 2017 son arredor da metade ou máis do executado.', eu: 'Ministerio guztiek urte amaieran inbertsioetarako zituzten 100 eurotik, zenbat gauzatu ziren (Estatuaren aurrekontuko 6. kapitulua, abenduaren 31n). Defentsaren inbertsioak barne, 2017tik gauzatutakoaren erdia edo gehiago inguru direnak.' }),
  'cobertura-fibra': f(
    { en: 'Homes with fibre available', ca: 'Llars amb fibra òptica disponible', gl: 'Fogares con fibra óptica dispoñible', eu: 'Zuntz optikoa eskuragarri duten etxeak' },
    mas({ en: 'Homes reached by fibre to the home (FTTH), as a percentage of all homes.', ca: 'Llars on arriba la fibra òptica fins a casa (FTTH), en percentatge de totes les llars.', gl: 'Fogares aos que chega a fibra óptica ata a casa (FTTH), en porcentaxe de todos os fogares.', eu: 'Zuntz optikoa etxeraino (FTTH) iristen zaien etxeak, etxe guztien ehunekotan.' }, COBERT)),
  'cobertura-1gbps': f(
    { en: 'Homes with 1 Gbps internet available', ca: 'Llars amb internet d\'1 Gbps disponible', gl: 'Fogares con internet de 1 Gbps dispoñible', eu: '1 Gbps-ko interneta eskuragarri duten etxeak' },
    mas({ en: 'Homes that can contract a fixed connection of at least 1 gigabit per second download, measured at peak hours, as a percentage of all homes.', ca: 'Llars que poden contractar una connexió fixa d\'almenys 1 gigabit per segon de baixada, mesurada a les hores de més ús, en percentatge de totes les llars.', gl: 'Fogares que poden contratar unha conexión fixa de polo menos 1 gigabit por segundo de baixada, medida nas horas de máis uso, en porcentaxe de todos os fogares.', eu: 'Gutxienez segundoko gigabit bateko deskargako konexio finkoa kontrata dezaketen etxeak, erabilera handieneko orduetan neurtuta, etxe guztien ehunekotan.' }, COBERT)),
  'cobertura-5g': f(
    { en: 'Homes with 5G coverage', ca: 'Llars amb cobertura 5G', gl: 'Fogares con cobertura 5G', eu: '5G estaldura duten etxeak' },
    mas({ en: 'Homes with 5G mobile coverage from some operator, in any band, as a percentage of all homes.', ca: 'Llars amb cobertura de telefonia mòbil 5G d\'algun operador, en qualsevol banda, en percentatge de totes les llars.', gl: 'Fogares con cobertura de telefonía móbil 5G dalgún operador, en calquera banda, en porcentaxe de todos os fogares.', eu: 'Operadoreren baten 5G telefonia mugikorreko estaldura duten etxeak, edozein bandatan, etxe guztien ehunekotan.' }, COBERT)),
  'usuarios-internet': f(
    { en: 'People who use the internet', ca: 'Persones que fan servir internet', gl: 'Persoas que usan internet', eu: 'Internet erabiltzen duten pertsonak' },
    { en: 'People aged 16 to 74 who have used the internet in the three months before the survey. The survey is carried out in spring; each region\'s figure has a larger margin of error.', ca: 'Persones de 16 a 74 anys que han fet servir internet en els tres mesos anteriors a l\'enquesta. L\'enquesta es fa a la primavera; la dada de cada comunitat té més marge d\'error.', gl: 'Persoas de 16 a 74 anos que usaron internet nos tres meses anteriores á enquisa. A enquisa faise na primavera; o dato de cada comunidade ten máis marxe de erro.', eu: 'Inkestaren aurreko hiru hilabeteetan internet erabili duten 16 eta 74 urte bitarteko pertsonak. Inkesta udaberrian egiten da; erkidego bakoitzaren datuak errore-tarte handiagoa du.' }),
  'internet-fijo-100hab': f(
    { en: 'Fixed internet lines per 100 inhabitants', ca: 'Línies d\'internet fix per cada 100 habitants', gl: 'Liñas de internet fixo por cada 100 habitantes', eu: 'Internet finkoko lineak 100 biztanleko' },
    {
      en: `Fixed internet connections contracted in homes and businesses (fibre, cable, ADSL, radio...), per 100 inhabitants. They are lines, not households: a home usually has one, and the figure stays below 100 because on average about 2.5 people live in each household. ${CNMC_ANUAL.en} ${CNMC.en}; population from the INE.`,
      ca: `Connexions d'internet fix contractades a cases i empreses (fibra, cable, ADSL, ràdio...), per cada 100 habitants. Són línies, no llars: una casa sol tenir-ne una, i la xifra queda per sota de 100 perquè a cada llar hi viuen de mitjana unes 2,5 persones. ${CNMC_ANUAL.ca} ${CNMC.ca}; la població, de l'INE.`,
      gl: `Conexións de internet fixo contratadas en casas e empresas (fibra, cable, ADSL, radio...), por cada 100 habitantes. Son liñas, non fogares: unha casa adoita ter unha, e a cifra queda por debaixo de 100 porque en cada fogar viven de media unhas 2,5 persoas. ${CNMC_ANUAL.gl} ${CNMC.gl}; a poboación, do INE.`,
      eu: `Etxeetan eta enpresetan kontratatutako internet finkoko konexioak (zuntza, kablea, ADSL, irratia...), 100 biztanleko. Lineak dira, ez etxeak: etxe batek bat izan ohi du, eta zifra 100etik behera geratzen da etxe bakoitzean batez beste 2,5 pertsona inguru bizi direlako. ${CNMC_ANUAL.eu} ${CNMC.eu}; biztanleria, INErena.`,
    }),
  'fibra-lineas-pct': f(
    { en: 'Fixed internet lines that are fibre', ca: 'Línies d\'internet fix que són de fibra', gl: 'Liñas de internet fixo que son de fibra', eu: 'Zuntzezkoak diren internet finkoko lineak' },
    {
      en: `Out of every 100 fixed internet connections contracted, how many are fibre to the home (FTTH); the rest, cable, ADSL, radio or satellite. It is not the same as coverage: here what counts is what is contracted, not what could be contracted. ${CNMC_ANUAL.en} ${CNMC.en}.`,
      ca: `De cada 100 connexions d'internet fix contractades, quantes són de fibra òptica fins a casa (FTTH); la resta, cable, ADSL, ràdio o satèl·lit. No és el mateix que la cobertura: aquí compta el que es té contractat, no el que es podria contractar. ${CNMC_ANUAL.ca} ${CNMC.ca}.`,
      gl: `De cada 100 conexións de internet fixo contratadas, cantas son de fibra óptica ata a casa (FTTH); o resto, cable, ADSL, radio ou satélite. Non é o mesmo ca a cobertura: aquí conta o que se ten contratado, non o que se podería contratar. ${CNMC_ANUAL.gl} ${CNMC.gl}.`,
      eu: `Kontratatutako internet finkoko 100 konexiotik, zenbat diren zuntz optikoa etxeraino (FTTH); gainerakoak, kablea, ADSL, irratia edo satelitea. Ez da estaldura bera: hemen kontratatuta dagoena kontatzen da, ez kontrata litekeena. ${CNMC_ANUAL.eu} ${CNMC.eu}.`,
    }),
  'moviles-100hab': f(
    { en: 'Mobile lines per 100 inhabitants', ca: 'Línies de mòbil per cada 100 habitants', gl: 'Liñas de móbil por cada 100 habitantes', eu: 'Telefono mugikorreko lineak 100 biztanleko' },
    {
      en: `Contract and prepaid mobile phone lines, per 100 inhabitants. It exceeds 100 because some people have more than one (the work one, the tablet data one...). It does not count machine lines (alarms, meters, connected cars), which the CNMC gives separately. Only Spain: the CNMC distributes far fewer lines by province than it gives for Spain as a whole, so they cannot be compared. ${CNMC.en}; population from the INE.`,
      ca: `Línies de telefonia mòbil de contracte i de targeta, per cada 100 habitants. Passa de 100 perquè n'hi ha que en tenen més d'una (la de la feina, la de dades de la tauleta...). No compta les línies de màquines (alarmes, comptadors, cotxes connectats), que la CNMC dona a part. Només Espanya: la CNMC reparteix per província força menys línies que les que dona per a tot Espanya, així que no es poden comparar. ${CNMC.ca}; la població, de l'INE.`,
      gl: `Liñas de telefonía móbil de contrato e de tarxeta, por cada 100 habitantes. Pasa de 100 porque hai quen ten máis dunha (a do traballo, a de datos da tableta...). Non conta as liñas de máquinas (alarmas, contadores, coches conectados), que a CNMC dá á parte. Só España: a CNMC reparte por provincia bastantes menos liñas que as que dá para toda España, así que non se poden comparar. ${CNMC.gl}; a poboación, do INE.`,
      eu: `Kontratuko eta txarteleko telefonia mugikorreko lineak, 100 biztanleko. 100etik gora doa batzuek bat baino gehiago dutelako (lanekoa, tabletaren datuena...). Ez ditu kontatzen makinen lineak (alarmak, kontagailuak, auto konektatuak), CNMCk aparte ematen baititu. Espainia bakarrik: CNMCk probintziaka Espainia osorako ematen dituenak baino dezente linea gutxiago banatzen ditu; beraz, ezin dira alderatu. ${CNMC.eu}; biztanleria, INErena.`,
    }),
  'portabilidades-movil': f(
    { en: 'Mobile numbers switching provider', ca: 'Números de mòbil que canvien de companyia', gl: 'Números de móbil que cambian de compañía', eu: 'Konpainiaz aldatzen diren mugikor-zenbakiak' },
    {
      en: `Mobile lines taking their number to another company each month (portability). It measures how much people switch companies: it rises with offers and competition between operators. On the page, which companies gain and lose customers this way. ${CNMC.en}.`,
      ca: `Línies de mòbil que s'enduen el número a una altra companyia cada mes (portabilitats). Mesura quant es canvia de companyia: puja amb les ofertes i la competència entre operadors. A la fitxa, quines companyies guanyen i perden clients així. ${CNMC.ca}.`,
      gl: `Liñas de móbil que levan o número a outra compañía cada mes (portabilidades). Mide canto se cambia de compañía: sobe coas ofertas e a competencia entre operadores. Na ficha, que compañías gañan e perden clientes así. ${CNMC.gl}.`,
      eu: `Hilero zenbakia beste konpainia batera eramaten duten mugikor-lineak (eramangarritasunak). Konpainiaz zenbat aldatzen den neurtzen du: eskaintzekin eta operadoreen arteko lehiarekin igotzen da. Fitxan, zein konpainiak irabazten eta galtzen dituzten bezeroak horrela. ${CNMC.eu}.`,
    }),
  'antenas-5g': f(
    { en: '5G antennas', ca: 'Antenes de 5G', gl: 'Antenas de 5G', eu: '5G antenak' },
    {
      en: `5G mobile base stations of all companies (in any of their modes: 5G NSA, based on the 4G network, and standalone 5G SA), at 31 December. Spain is the sum of the provinces. ${CNMC.en}.`,
      ca: `Estacions base de telefonia mòbil 5G de totes les companyies (en qualsevol de les seves modalitats: 5G NSA, recolzada en la xarxa 4G, i 5G SA, independent), a 31 de desembre. Espanya és la suma de les províncies. ${CNMC.ca}.`,
      gl: `Estacións base de telefonía móbil 5G de todas as compañías (en calquera das súas modalidades: 5G NSA, apoiada na rede 4G, e 5G SA, independente), a 31 de decembro. España é a suma das provincias. ${CNMC.gl}.`,
      eu: `Konpainia guztien 5G telefonia mugikorreko oinarrizko estazioak (edozein modalitatetan: 5G NSA, 4G sarean oinarritua, eta 5G SA, independentea), abenduaren 31n. Espainia probintzien batura da. ${CNMC.eu}.`,
    }),
  'compras-internet-pct': f(
    { en: 'People who shop online', ca: 'Persones que compren per internet', gl: 'Persoas que compran por internet', eu: 'Interneten erosten duten pertsonak' },
    {
      en: 'People aged 16 to 74 who have bought something online (products, services or subscriptions) in the three months before the survey, which is carried out in spring. It comes from the INE Survey on Equipment and Use of ICT in Households; the latest year is taken from the INE press release, published in November, months before Eurostat.',
      ca: 'Persones de 16 a 74 anys que han comprat alguna cosa per internet (productes, serveis o subscripcions) en els tres mesos anteriors a l\'enquesta, que es fa a la primavera. Surt de l\'Enquesta sobre Equipament i Ús de TIC a les Llars de l\'INE; l\'últim any es pren de la nota de l\'INE, que es publica al novembre, mesos abans que Eurostat.',
      gl: 'Persoas de 16 a 74 anos que compraron algo por internet (produtos, servizos ou subscricións) nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE; o último ano tómase da nota do INE, que se publica en novembro, meses antes ca Eurostat.',
      eu: 'Inkestaren aurreko hiru hilabeteetan interneten zerbait erosi duten 16 eta 74 urte bitarteko pertsonak (produktuak, zerbitzuak edo harpidetzak); inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamenduari eta Erabilerari buruzko Inkestatik dator; azken urtea INEren oharretik hartzen da, azaroan argitaratzen baita, Eurostat baino hilabete lehenago.',
    }),
  "competencias-digitales-basicas": {
    en: ["People with basic digital skills", "Share of people aged 16 to 74 with basic or above-basic digital skills (finding information, communicating, creating content, safety and solving problems with digital tools). It is the indicator of the European Digital Decade target (80 % by 2030). Until 2025 it was measured every two years."],
    ca: ["Persones amb competències digitals bàsiques", "Percentatge de les persones de 16 a 74 anys amb competències digitals bàsiques o avançades (buscar informació, comunicar-se, crear continguts, seguretat i resoldre problemes amb mitjans digitals). És l'indicador de l'objectiu europeu de la Dècada Digital (80 % el 2030). Fins al 2025 es mesurava cada dos anys."],
    gl: ["Persoas con competencias dixitais básicas", "Porcentaxe das persoas de 16 a 74 anos con competencias dixitais básicas ou avanzadas (buscar información, comunicarse, crear contidos, seguridade e resolver problemas con medios dixitais). É o indicador do obxectivo europeo da Década Dixital (80 % en 2030). Ata 2025 medíase cada dous anos."],
    eu: ["Oinarrizko gaitasun digitalak dituzten pertsonak", "Oinarrizko edo goragoko gaitasun digitalak dituzten 16 eta 74 urte bitarteko pertsonen ehunekoa (informazioa bilatzea, komunikatzea, edukiak sortzea, segurtasuna eta arazoak baliabide digitalekin konpontzea). Europako Hamarkada Digitalaren helburuaren adierazlea da (% 80 2030ean). 2025era arte bi urtean behin neurtzen zen."],
  },
  "viajeros-tren": {
    en: ["Rail passengers", "Passengers carried by train in the quarter by all railway companies (commuter, medium-distance, long-distance and high-speed services)."],
    ca: ["Viatgers en tren", "Viatgers transportats en tren durant el trimestre per totes les empreses ferroviàries (rodalia, mitjana distància, llarga distància i alta velocitat)."],
    gl: ["Viaxeiros en tren", "Viaxeiros transportados en tren no trimestre por todas as empresas ferroviarias (proximidades, media distancia, longa distancia e alta velocidade)."],
    eu: ["Treneko bidaiariak", "Hiruhilekoan trenbide-enpresa guztiek trenez garraiatutako bidaiariak (aldiriak, distantzia ertaina, distantzia luzea eta abiadura handia)."],
  },
  "mercancias-tren": {
    en: ["Rail freight", "Tonnes of goods carried by train in the quarter by all railway companies."],
    ca: ["Mercaderies en tren", "Tones de mercaderies transportades en tren durant el trimestre per totes les empreses ferroviàries."],
    gl: ["Mercadorías en tren", "Toneladas de mercadorías transportadas en tren no trimestre por todas as empresas ferroviarias."],
    eu: ["Treneko salgaiak", "Hiruhilekoan trenbide-enpresa guztiek trenez garraiatutako salgai-tonak."],
  },
  "administracion-electronica-pct": {
    en: ["People who use e-government", "People aged 16 to 74 who in the last twelve months have used the website or app of a public authority (checking their own information, booking an appointment, downloading forms, filing their tax return...). Calculated by Eurostat with the survey on ICT use in households carried out by INE."],
    ca: ["Persones que fan servir l'administració electrònica", "Persones de 16 a 74 anys que en els últims dotze mesos han fet servir el web o l'aplicació d'alguna administració pública (consultar informació pròpia, demanar cita, descarregar impresos, presentar la declaració de la renda...). Ho calcula Eurostat amb l'enquesta sobre ús de tecnologies a les llars que fa l'INE."],
    gl: ["Persoas que usan a administración electrónica", "Persoas de 16 a 74 anos que nos últimos doce meses usaron a web ou a aplicación dalgunha administración pública (consultar información propia, pedir cita, descargar impresos, presentar a declaración da renda...). Calcúlao Eurostat coa enquisa sobre uso de tecnoloxías nos fogares que fai o INE."],
    eu: ["Administrazio elektronikoa erabiltzen duten pertsonak", "Azken hamabi hilabeteetan administrazio publikoren baten webgunea edo aplikazioa erabili duten 16 eta 74 urte bitarteko pertsonak (norberaren informazioa kontsultatu, hitzordua eskatu, inprimakiak deskargatu, errenta-aitorpena aurkeztu...). Eurostatek kalkulatzen du, INEk etxeetako teknologien erabilerari buruz egiten duen inkestarekin."],
  },
  "mercancias-tren-cuota": {
    en: ["Freight that travels by rail", "Share of inland freight transport (in tonne-kilometres) carried by rail; the rest goes by road. Calculated by Eurostat with the transport statistics sent by the countries."],
    ca: ["Mercaderies que viatgen en tren", "Part del transport interior de mercaderies (en tones-quilòmetre) que es fa en tren; la resta va per carretera. Ho calcula Eurostat amb les estadístiques de transport que li envien els països."],
    gl: ["Mercadorías que viaxan en tren", "Parte do transporte interior de mercadorías (en toneladas-quilómetro) que se fai en tren; o resto vai por estrada. Calcúlao Eurostat coas estatísticas de transporte que lle mandan os países."],
    eu: ["Trenez doazen salgaiak", "Barneko salgaien garraiotik (tona-kilometrotan) trenez egiten den zatia; gainerakoa errepidez doa. Eurostatek kalkulatzen du, herrialdeek bidaltzen dizkioten garraio-estatistikekin."],
  },
  "viajeros-transporte-colectivo-cuota": {
    en: ["Land travel by public transport", "Share of inland passenger travel by land (in passenger-kilometres) made by train, bus or coach; the rest is made by car. It is a Eurostat estimate with the countries' transport statistics."],
    ca: ["Viatges per terra en transport col·lectiu", "Part dels desplaçaments interiors de viatgers per terra (en viatgers-quilòmetre) que es fan en tren, autobús o autocar; la resta es fa en cotxe. És una estimació d'Eurostat amb les estadístiques de transport dels països."],
    gl: ["Viaxes por terra en transporte colectivo", "Parte dos desprazamentos interiores de viaxeiros por terra (en viaxeiros-quilómetro) que se fan en tren, autobús ou autocar; o resto faise en coche. É unha estimación de Eurostat coas estatísticas de transporte dos países."],
    eu: ["Lurreko bidaiak garraio kolektiboan", "Lurreko barne-bidaiarien joan-etorrietatik (bidaiari-kilometrotan) trenez, autobusez edo autokarrez egiten den zatia; gainerakoa autoz egiten da. Eurostaten estimazioa da, herrialdeetako garraio-estatistikekin."],
  },
  "viajeros-tren-cuota": {
    en: ["Land travel by train", "Share of inland passenger travel by land (in passenger-kilometres) made by train, compared with cars and buses. It is a Eurostat estimate with the countries' transport statistics."],
    ca: ["Viatges per terra en tren", "Part dels desplaçaments interiors de viatgers per terra (en viatgers-quilòmetre) que es fan en tren, davant del cotxe i l'autobús. És una estimació d'Eurostat amb les estadístiques de transport dels països."],
    gl: ["Viaxes por terra en tren", "Parte dos desprazamentos interiores de viaxeiros por terra (en viaxeiros-quilómetro) que se fan en tren, fronte ao coche e ao autobús. É unha estimación de Eurostat coas estatísticas de transporte dos países."],
    eu: ["Lurreko bidaiak trenez", "Lurreko barne-bidaiarien joan-etorrietatik (bidaiari-kilometrotan) trenez egiten den zatia, autoaren eta autobusaren aldean. Eurostaten estimazioa da, herrialdeetako garraio-estatistikekin."],
  },
  "viajeros-transporte-total": f(
    { en: "Public transport passengers, total", ca: "Viatgers del transport públic, total", gl: "Viaxeiros do transporte público, total", eu: "Garraio publikoko bidaiariak, guztira" },
    mas({ en: "Passengers of all public transport in the month: urban (metro and bus), intercity (bus, train, plane and ship on domestic routes) and special and charter transport.", ca: "Viatgers de tot el transport públic al mes: urbà (metro i autobús), interurbà (autobús, tren, avió i vaixell en trajectes interiors) i especial i discrecional.", gl: "Viaxeiros de todo o transporte público no mes: urbano (metro e autobús), interurbano (autobús, tren, avión e barco en traxectos interiores) e especial e discrecional.", eu: "Garraio publiko osoko bidaiariak hilean: hirikoa (metroa eta autobusa), hiriartekoa (autobusa, trena, hegazkina eta itsasontzia barne-ibilbideetan) eta berezia eta diskrezionala." }, CALIF)),
  "viajeros-autobus-interurbano": f(
    { en: "Intercity bus passengers", ca: "Viatgers d'autobús interurbà", gl: "Viaxeiros de autobús interurbano", eu: "Hiriarteko autobuseko bidaiariak" },
    mas({ en: "Passengers of regular bus lines between municipalities in the month: commuter, medium and long distance.", ca: "Viatgers de les línies regulars d'autobús entre municipis al mes: rodalia, mitjana i llarga distància.", gl: "Viaxeiros das liñas regulares de autobús entre concellos no mes: proximidade, media e longa distancia.", eu: "Udalerrien arteko autobus-linea erregularretako bidaiariak hilean: aldirikoak, distantzia ertainekoak eta luzekoak." }, CALIF)),
  "viajeros-tren-media-distancia": f(
    { en: "Medium-distance rail passengers", ca: "Viatgers de tren de mitjana distància", gl: "Viaxeiros de tren de media distancia", eu: "Distantzia ertaineko trenetako bidaiariak" },
    mas({ en: "Passengers of regional and medium-distance trains in the month.", ca: "Viatgers dels trens regionals i de mitjana distància al mes.", gl: "Viaxeiros dos trens rexionais e de media distancia no mes.", eu: "Eskualdeko eta distantzia ertaineko trenetako bidaiariak hilean." }, CALIF)),
  "viajeros-tren-larga-distancia": f(
    { en: "Long-distance rail passengers", ca: "Viatgers de tren de llarga distància", gl: "Viaxeiros de tren de longa distancia", eu: "Distantzia luzeko trenetako bidaiariak" },
    mas({ en: "Passengers of long-distance trains in the month, high-speed included.", ca: "Viatgers dels trens de llarga distància al mes, amb l'alta velocitat inclosa.", gl: "Viaxeiros dos trens de longa distancia no mes, coa alta velocidade incluída.", eu: "Distantzia luzeko trenetako bidaiariak hilean, abiadura handia barne." }, CALIF)),
  "viajeros-avion-interior": f(
    { en: "Air passengers on domestic flights", ca: "Viatgers d'avió en vols interiors", gl: "Viaxeiros de avión en voos interiores", eu: "Barne-hegaldietako hegazkin-bidaiariak" },
    mas({ en: "Passengers of flights between Spanish airports in the month: within the mainland, between the mainland and the islands, Ceuta and Melilla, and between islands.", ca: "Viatgers dels vols entre aeroports espanyols al mes: peninsulars, entre la Península i les illes, Ceuta i Melilla, i entre illes.", gl: "Viaxeiros dos voos entre aeroportos españois no mes: peninsulares, entre a Península e as illas, Ceuta e Melilla, e entre illas.", eu: "Espainiako aireportuen arteko hegaldietako bidaiariak hilean: penintsula barrukoak, Penintsularen eta uharteen, Ceutaren eta Melillaren artekoak, eta uharteen artekoak." }, CALIF)),
  "viajeros-barco-cabotaje": f(
    { en: "Ship passengers between Spanish ports", ca: "Viatgers de vaixell entre ports espanyols", gl: "Viaxeiros de barco entre portos españois", eu: "Espainiako portuen arteko itsasontzi-bidaiariak" },
    mas({ en: "Passengers of regular shipping lines between Spanish ports (cabotage) in the month.", ca: "Viatgers de les línies marítimes regulars entre ports espanyols (cabotatge) al mes.", gl: "Viaxeiros das liñas marítimas regulares entre portos españois (cabotaxe) no mes.", eu: "Espainiako portuen arteko itsas linea erregularretako bidaiariak (kabotajea) hilean." }, CALIF)),
  "viajeros-transporte-especial-discrecional": f(
    { en: "School, work and charter transport passengers", ca: "Viatgers de transport escolar, laboral i discrecional", gl: "Viaxeiros de transporte escolar, laboral e discrecional", eu: "Eskola-, lan- eta aukerako garraioko bidaiariak" },
    mas({ en: "Passengers of special transport (school and workers) and charter transport (coaches hired for trips and excursions) in the month.", ca: "Viatgers del transport especial (escolar i de treballadors) i del discrecional (autocars contractats per a excursions i viatges) al mes.", gl: "Viaxeiros do transporte especial (escolar e de traballadores) e do discrecional (autocares contratados para excursións e viaxes) no mes.", eu: "Garraio bereziko (eskolakoa eta langileena) eta aukerako garraioko (txangoetarako eta bidaietarako kontratatutako autobusak) bidaiariak hilean." }, CALIF)),
  "trafico-autopistas-peaje": f(
    { en: "Traffic on toll motorways", ca: "Trànsit a les autopistes de peatge", gl: "Tráfico nas autoestradas de peaxe", eu: "Bidesaridun autobideetako trafikoa" },
    { en: "Vehicles passing each day, on average, a point on the state toll motorways. The toll network has shrunk as concessions ended (the AP-1 in December 2018, stretches of the AP-7 and the AP-4 in January 2020 and of the AP-7 and the AP-2 in September 2021), so the average is not for the same stretches every year.", ca: "Vehicles que passen cada dia, de mitjana, per un punt de les autopistes estatals de peatge. La xarxa de peatge s'ha anat reduint en acabar les concessions (l'AP-1 el desembre de 2018, trams de l'AP-7 i l'AP-4 el gener de 2020 i de l'AP-7 i l'AP-2 el setembre de 2021), de manera que la mitjana no és dels mateixos trams tots els anys.", gl: "Vehículos que pasan cada día, de media, por un punto das autoestradas estatais de peaxe. A rede de peaxe foise reducindo ao acabaren as concesións (a AP-1 en decembro de 2018, tramos da AP-7 e a AP-4 en xaneiro de 2020 e da AP-7 e a AP-2 en setembro de 2021), así que a media non é dos mesmos tramos todos os anos.", eu: "Estatuko bidesaridun autobideetako puntu batetik egunero, batez beste, igarotzen diren ibilgailuak. Bidesarien sarea murriztuz joan da emakidak amaitzean (AP-1 2018ko abenduan, AP-7 eta AP-4ko zatiak 2020ko urtarrilean eta AP-7 eta AP-2koak 2021eko irailean); beraz, batezbestekoa ez da urtero zati berena." }),
  "trafico-autopistas-peaje-pesados": f(
    { en: "Heavy vehicle traffic on toll motorways", ca: "Trànsit de vehicles pesants a les autopistes de peatge", gl: "Tráfico de vehículos pesados nas autoestradas de peaxe", eu: "Ibilgailu astunen trafikoa bidesaridun autobideetan" },
    { en: "Lorries and coaches passing each day, on average, a point on the state toll motorways. The toll network has shrunk as concessions ended (2018, 2020 and 2021), so the average is not for the same stretches every year.", ca: "Camions i autobusos que passen cada dia, de mitjana, per un punt de les autopistes estatals de peatge. La xarxa de peatge s'ha anat reduint en acabar les concessions (2018, 2020 i 2021), de manera que la mitjana no és dels mateixos trams tots els anys.", gl: "Camións e autobuses que pasan cada día, de media, por un punto das autoestradas estatais de peaxe. A rede de peaxe foise reducindo ao acabaren as concesións (2018, 2020 e 2021), así que a media non é dos mesmos tramos todos os anos.", eu: "Estatuko bidesaridun autobideetako puntu batetik egunero, batez beste, igarotzen diren kamioiak eta autobusak. Bidesarien sarea murriztuz joan da emakidak amaitzean (2018, 2020 eta 2021); beraz, batezbestekoa ez da urtero zati berena." }),
  "adjudicaciones-obras-transportes": f(
    { en: "Works awarded by the Ministry of Transport", ca: "Obres adjudicades pel Ministeri de Transports", gl: "Obras adxudicadas polo Ministerio de Transportes", eu: "Garraio Ministerioak esleitutako obrak" },
    { en: "Amount of the works awarded each month by the Ministry of Transport, its autonomous bodies and its public entities (such as Adif or Puertos del Estado). It is what has already been contracted; tendering measures what goes out to tender.", ca: "Import de les obres que adjudiquen cada mes el Ministeri de Transports, els seus organismes autònoms i les seves entitats públiques (com Adif o Puertos del Estado). És el que ja s'ha contractat; la licitació mesura el que surt a concurs.", gl: "Importe das obras que adxudican cada mes o Ministerio de Transportes, os seus organismos autónomos e as súas entidades públicas (como Adif ou Puertos del Estado). É o xa contratado; a licitación mide o que sae a concurso.", eu: "Garraio Ministerioak, haren erakunde autonomoek eta haren erakunde publikoek (Adif edo Puertos del Estado, adibidez) hilero esleitzen dituzten obren zenbatekoa. Dagoeneko kontratatutakoa da; lizitazioak lehiaketara ateratzen dena neurtzen du." }),
  "hogares-internet-pct": {
    en: ["Households with internet access", "Share of households with at least one person aged 16 to 74 that have internet access at home. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Llars amb internet", "Part de les llars amb almenys una persona de 16 a 74 anys que tenen accés a internet a casa. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Fogares con internet", "Parte dos fogares con polo menos unha persoa de 16 a 74 anos que teñen acceso a internet na casa. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Interneta duten etxeak", "16 eta 74 urte bitarteko pertsona bat gutxienez duten etxeetatik etxean internetera sarbidea dutenen zatia. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "internet-diario-pct": {
    en: ["People who use the internet every day", "Share of people aged 16 to 74 who use the internet every or almost every day (at least five days a week). It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan servir internet cada dia", "Part de les persones de 16 a 74 anys que fan servir internet cada dia o gairebé (almenys cinc dies a la setmana). Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que usan internet a diario", "Parte das persoas de 16 a 74 anos que usan internet todos ou case todos os días (polo menos cinco á semana). Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Internet egunero erabiltzen duten pertsonak", "Internet egunero edo ia egunero (astean bost egunez gutxienez) erabiltzen duten 16 eta 74 urte bitarteko pertsonen zatia. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "nunca-internet-pct": {
    en: ["People who have never used the internet", "Share of people aged 16 to 74 who have never used the internet. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que no han fet servir mai internet", "Part de les persones de 16 a 74 anys que no han fet servir mai internet. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que nunca usaron internet", "Parte das persoas de 16 a 74 anos que nunca usaron internet. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Internet inoiz erabili ez duten pertsonak", "Internet inoiz erabili ez duten 16 eta 74 urte bitarteko pertsonen zatia. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "ia-generativa-pct": {
    en: ["People who use generative AI", "Share of people aged 16 to 74 who used a generative AI tool (programs that write text or create images on request) in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan servir intel·ligència artificial generativa", "Part de les persones de 16 a 74 anys que han fet servir alguna eina d'intel·ligència artificial generativa (programes que escriuen textos o creen imatges a petició) en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que usan intelixencia artificial xerativa", "Parte das persoas de 16 a 74 anos que usaron algunha ferramenta de intelixencia artificial xerativa (programas que escriben textos ou crean imaxes a petición) nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Adimen artifizial sortzailea erabiltzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan adimen artifizial sortzailearen tresnaren bat erabili duten (eskatuta testuak idazten edo irudiak sortzen dituzten programak) 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "ia-generativa-trabajo-pct": {
    en: ["People who use generative AI for work", "Share of people aged 16 to 74 who used a generative AI tool for work in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan servir intel·ligència artificial generativa a la feina", "Part de les persones de 16 a 74 anys que han fet servir alguna eina d'intel·ligència artificial generativa per treballar en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que usan intelixencia artificial xerativa no traballo", "Parte das persoas de 16 a 74 anos que usaron algunha ferramenta de intelixencia artificial xerativa para traballar nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Lanean adimen artifizial sortzailea erabiltzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan lanerako adimen artifizial sortzailearen tresnaren bat erabili duten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "redes-sociales-pct": {
    en: ["People who use social media", "Share of people aged 16 to 74 who took part in social networks (with their own profile, posting or commenting) in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan servir xarxes socials", "Part de les persones de 16 a 74 anys que han participat en xarxes socials (amb perfil propi, publicant o comentant) en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que usan redes sociais", "Parte das persoas de 16 a 74 anos que participaron en redes sociais (con perfil propio, publicando ou comentando) nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Sare sozialak erabiltzen dituzten pertsonak", "Inkestaren aurreko hiru hilabeteetan sare sozialetan parte hartu duten (profil propioarekin, argitaratzen edo iruzkintzen) 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "banca-internet-pct": {
    en: ["People who use online banking", "Share of people aged 16 to 74 who used online or mobile banking in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan servir la banca per internet", "Part de les persones de 16 a 74 anys que han fet servir la banca per internet o al mòbil en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que usan a banca por internet", "Parte das persoas de 16 a 74 anos que usaron a banca por internet ou no móbil nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Interneteko banka erabiltzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan Interneteko edo mugikorreko banka erabili duten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "videollamadas-pct": {
    en: ["People who make calls or video calls over the internet", "Share of people aged 16 to 74 who made calls or video calls over the internet in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan trucades o videotrucades per internet", "Part de les persones de 16 a 74 anys que han fet trucades o videotrucades per internet en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que fan chamadas ou videochamadas por internet", "Parte das persoas de 16 a 74 anos que fixeron chamadas ou videochamadas por internet nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Internet bidez deiak edo bideodeiak egiten dituzten pertsonak", "Inkestaren aurreko hiru hilabeteetan Internet bidez deiak edo bideodeiak egin dituzten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "mensajeria-instantanea-pct": {
    en: ["People who use instant messaging", "Share of people aged 16 to 74 who used instant messaging (WhatsApp, Telegram and the like) in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan servir missatgeria instantània", "Part de les persones de 16 a 74 anys que han fet servir missatgeria instantània (WhatsApp, Telegram i semblants) en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que usan mensaxería instantánea", "Parte das persoas de 16 a 74 anos que usaron mensaxería instantánea (WhatsApp, Telegram e similares) nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Berehalako mezularitza erabiltzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan berehalako mezularitza erabili duten (WhatsApp, Telegram eta antzekoak) 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "correo-electronico-pct": {
    en: ["People who use email", "Share of people aged 16 to 74 who sent or received emails in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan servir el correu electrònic", "Part de les persones de 16 a 74 anys que han enviat o rebut correus electrònics en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que usan o correo electrónico", "Parte das persoas de 16 a 74 anos que enviaron ou recibiron correos electrónicos nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Posta elektronikoa erabiltzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan mezu elektronikoak bidali edo jaso dituzten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "noticias-internet-pct": {
    en: ["People who read the news online", "Share of people aged 16 to 74 who read news, newspapers or news magazines online in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que llegeixen notícies per internet", "Part de les persones de 16 a 74 anys que han llegit notícies, diaris o revistes d'actualitat per internet en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que len noticias por internet", "Parte das persoas de 16 a 74 anos que leron noticias, xornais ou revistas de actualidade por internet nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Albisteak interneten irakurtzen dituzten pertsonak", "Inkestaren aurreko hiru hilabeteetan albisteak, egunkariak edo aldizkariak interneten irakurri dituzten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "salud-internet-pct": {
    en: ["People who look for health information online", "Share of people aged 16 to 74 who looked for health information (illness, injuries, nutrition…) in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que busquen informació de salut per internet", "Part de les persones de 16 a 74 anys que han buscat informació sobre salut (malalties, lesions, nutrició…) en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que buscan información de saúde por internet", "Parte das persoas de 16 a 74 anos que buscaron información sobre saúde (enfermidades, lesións, nutrición…) nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Osasunari buruzko informazioa interneten bilatzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan osasunari buruzko informazioa bilatu duten (gaixotasunak, lesioak, elikadura…) 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "cursos-internet-pct": {
    en: ["People who take online courses", "Share of people aged 16 to 74 who took an online course in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que fan cursos per internet", "Part de les persones de 16 a 74 anys que han fet algun curs per internet en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que fan cursos por internet", "Parte das persoas de 16 a 74 anos que fixeron algún curso por internet nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Interneteko ikastaroak egiten dituzten pertsonak", "Inkestaren aurreko hiru hilabeteetan interneteko ikastaroren bat egin duten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "ventas-particulares-internet-pct": {
    en: ["People who sell things online", "Share of people aged 16 to 74 who sold something online (second-hand websites or apps, auctions…) in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que venen coses per internet", "Part de les persones de 16 a 74 anys que han venut alguna cosa per internet (webs o aplicacions de segona mà, subhastes…) en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que venden cousas por internet", "Parte das persoas de 16 a 74 anos que venderon algo por internet (webs ou aplicacións de segunda man, poxas…) nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Interneten gauzak saltzen dituzten pertsonak", "Inkestaren aurreko hiru hilabeteetan zerbait interneten saldu duten (bigarren eskuko webgune edo aplikazioetan, enkanteetan…) 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "empleo-internet-pct": {
    en: ["People who look for jobs online", "Share of people aged 16 to 74 who looked for a job or sent a job application online in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que busquen feina per internet", "Part de les persones de 16 a 74 anys que han buscat feina o enviat una sol·licitud de feina per internet en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que buscan emprego por internet", "Parte das persoas de 16 a 74 anos que buscaron traballo ou enviaron unha solicitude de emprego por internet nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Lana interneten bilatzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan lana bilatu edo lan-eskaera interneten bidali duten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "participacion-politica-internet-pct": {
    en: ["People who take part in civic or political life online", "Share of people aged 16 to 74 who posted opinions on civic or political issues or voted in online consultations in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que participen en política per internet", "Part de les persones de 16 a 74 anys que han donat la seva opinió sobre afers cívics o polítics o han votat en consultes per internet en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que participan en política por internet", "Parte das persoas de 16 a 74 anos que deron a súa opinión sobre asuntos cívicos ou políticos ou votaron en consultas por internet nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Interneten politikan parte hartzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan gai zibiko edo politikoei buruzko iritzia eman edo interneteko kontsultetan bozkatu duten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
  "productos-internet-pct": {
    en: ["People who look up goods and services online", "Share of people aged 16 to 74 who looked for information on goods or services in the three months before the survey, which is carried out in spring. It comes from INE's Survey on ICT Equipment and Use in Households, published in full by Eurostat."],
    ca: ["Persones que busquen informació de productes per internet", "Part de les persones de 16 a 74 anys que han buscat informació sobre béns o serveis en els tres mesos anteriors a l'enquesta, que es fa a la primavera. Surt de l'Enquesta sobre Equipament i Ús de TIC a les Llars de l'INE, que Eurostat publica amb la sèrie sencera."],
    gl: ["Persoas que buscan información de produtos por internet", "Parte das persoas de 16 a 74 anos que buscaron información sobre bens ou servizos nos tres meses anteriores á enquisa, que se fai na primavera. Sae da Enquisa sobre Equipamento e Uso de TIC nos Fogares do INE, que Eurostat publica coa serie enteira."],
    eu: ["Produktuei buruzko informazioa interneten bilatzen duten pertsonak", "Inkestaren aurreko hiru hilabeteetan ondasun edo zerbitzuei buruzko informazioa bilatu duten 16 eta 74 urte bitarteko pertsonen zatia. Inkesta udaberrian egiten da. INEren Etxeetako IKTen Ekipamendu eta Erabilerari buruzko Inkestatik dator, eta Eurostatek serie osoa argitaratzen du."],
  },
} satisfies Record<string, Fila>;
