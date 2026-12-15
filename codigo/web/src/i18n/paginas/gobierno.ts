// /gobierno/ (quién gobierna, el Congreso y los gobiernos desde 1977) en inglés, catalán, gallego y euskera.
// Los ministerios se traducen por su nombre oficial en castellano (MINISTERIOS): la prueba traducciones.test.mjs falla
// si data/gobierno/gobierno.json trae uno sin traducir. Los textos libres de La Moncloa (cambios de Gobierno, notas de
// vacantes) se enseñan en castellano, marcados con lang="es".
// En euskera las frases no pegan sufijos a una marca.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_GOBIERNO: Cuatro = ['government', 'govern', 'goberno', 'gobernua'];
export const gobiernoHref = (l: Idioma) => `/${l}/${RUTA_GOBIERNO[K[l]]}/`;
export const PIE_GOBIERNO: Cuatro = ['Who governs Spain', 'Qui governa Espanya', 'Quen goberna España', 'Nork gobernatzen du Espainia'];
export const pieGobierno = (l: Idioma) => ({ href: gobiernoHref(l), name: PIE_GOBIERNO[K[l]] });

export const MINISTERIOS: Record<string, Cuatro> = {
  'Ministerio de Economía, Comercio y Empresa': ['Ministry of Economy, Trade and Business', 'Ministeri d\'Economia, Comerç i Empresa', 'Ministerio de Economía, Comercio e Empresa', 'Ekonomia, Merkataritza eta Enpresa Ministerioa'],
  'Ministerio de Trabajo y Economía Social': ['Ministry of Labour and Social Economy', 'Ministeri de Treball i Economia Social', 'Ministerio de Traballo e Economía Social', 'Lan eta Gizarte Ekonomia Ministerioa'],
  'Ministerio para la Transición Ecológica y el Reto Demográfico': ['Ministry for the Ecological Transition and the Demographic Challenge', 'Ministeri per a la Transició Ecològica i el Repte Demogràfic', 'Ministerio para a Transición Ecolóxica e o Reto Demográfico', 'Trantsizio Ekologikorako eta Erronka Demografikorako Ministerioa'],
  'Ministerio de Asuntos Exteriores, Unión Europea y Cooperación': ['Ministry of Foreign Affairs, European Union and Cooperation', 'Ministeri d\'Afers Exteriors, Unió Europea i Cooperació', 'Ministerio de Asuntos Exteriores, Unión Europea e Cooperación', 'Kanpo Arazoetako, Europar Batasuneko eta Lankidetzako Ministerioa'],
  'Ministerio de la Presidencia, Justicia y Relaciones con las Cortes': ['Ministry of the Presidency, Justice and Relations with the Cortes', 'Ministeri de la Presidència, Justícia i Relacions amb les Corts', 'Ministerio da Presidencia, Xustiza e Relacións coas Cortes', 'Presidentetzako, Justiziako eta Gorteekiko Harremanetarako Ministerioa'],
  'Ministerio de Defensa': ['Ministry of Defence', 'Ministeri de Defensa', 'Ministerio de Defensa', 'Defentsa Ministerioa'],
  'Ministerio de Hacienda': ['Ministry of Finance', 'Ministeri d\'Hisenda', 'Ministerio de Facenda', 'Ogasun Ministerioa'],
  'Ministerio del Interior': ['Ministry of the Interior', 'Ministeri de l\'Interior', 'Ministerio do Interior', 'Barne Ministerioa'],
  'Ministerio de Educación, Formación Profesional y Deportes': ['Ministry of Education, Vocational Training and Sport', 'Ministeri d\'Educació, Formació Professional i Esports', 'Ministerio de Educación, Formación Profesional e Deportes', 'Hezkuntza, Lanbide Heziketa eta Kirol Ministerioa'],
  'Ministerio de Industria y Turismo': ['Ministry of Industry and Tourism', 'Ministeri d\'Indústria i Turisme', 'Ministerio de Industria e Turismo', 'Industria eta Turismo Ministerioa'],
  'Ministerio de Agricultura, Pesca y Alimentación': ['Ministry of Agriculture, Fisheries and Food', 'Ministeri d\'Agricultura, Pesca i Alimentació', 'Ministerio de Agricultura, Pesca e Alimentación', 'Nekazaritza, Arrantza eta Elikadura Ministerioa'],
  'Ministerio de Política Territorial y Memoria Democrática': ['Ministry of Territorial Policy and Democratic Memory', 'Ministeri de Política Territorial i Memòria Democràtica', 'Ministerio de Política Territorial e Memoria Democrática', 'Lurralde Politikako eta Memoria Demokratikoko Ministerioa'],
  'Ministerio de Vivienda y Agenda Urbana': ['Ministry of Housing and Urban Agenda', 'Ministeri d\'Habitatge i Agenda Urbana', 'Ministerio de Vivenda e Axenda Urbana', 'Etxebizitza eta Hiri Agenda Ministerioa'],
  'Ministerio de Cultura': ['Ministry of Culture', 'Ministeri de Cultura', 'Ministerio de Cultura', 'Kultura Ministerioa'],
  'Ministerio de Sanidad': ['Ministry of Health', 'Ministeri de Sanitat', 'Ministerio de Sanidade', 'Osasun Ministerioa'],
  'Ministerio de Derechos Sociales, Consumo y Agenda 2030': ['Ministry of Social Rights, Consumer Affairs and 2030 Agenda', 'Ministeri de Drets Socials, Consum i Agenda 2030', 'Ministerio de Dereitos Sociais, Consumo e Axenda 2030', 'Gizarte Eskubideetako, Kontsumoko eta 2030 Agendako Ministerioa'],
  'Ministerio de Ciencia, Innovación y Universidades': ['Ministry of Science, Innovation and Universities', 'Ministeri de Ciència, Innovació i Universitats', 'Ministerio de Ciencia, Innovación e Universidades', 'Zientzia, Berrikuntza eta Unibertsitate Ministerioa'],
  'Ministerio de Igualdad': ['Ministry of Equality', 'Ministeri d\'Igualtat', 'Ministerio de Igualdade', 'Berdintasun Ministerioa'],
  'Ministerio de Inclusión, Seguridad Social y Migraciones': ['Ministry of Inclusion, Social Security and Migration', 'Ministeri d\'Inclusió, Seguretat Social i Migracions', 'Ministerio de Inclusión, Seguridade Social e Migracións', 'Inklusio, Gizarte Segurantza eta Migrazio Ministerioa'],
  'Ministerio para la Transformación Digital y de la Función Pública': ['Ministry for Digital Transformation and the Civil Service', 'Ministeri per a la Transformació Digital i de la Funció Pública', 'Ministerio para a Transformación Dixital e da Función Pública', 'Eraldaketa Digitalerako eta Funtzio Publikoko Ministerioa'],
  'Ministerio de Juventud e Infancia': ['Ministry of Youth and Children', 'Ministeri de Joventut i Infància', 'Ministerio de Mocidade e Infancia', 'Gazteria eta Haurtzaro Ministerioa'],
  'Ministerio de Transportes y Movilidad Sostenible': ['Ministry of Transport and Sustainable Mobility', 'Ministeri de Transports i Mobilitat Sostenible', 'Ministerio de Transportes e Mobilidade Sostible', 'Garraio eta Mugikortasun Iraunkorreko Ministerioa'],
};
export const ministerioL = (l: Idioma, es: string) => MINISTERIOS[es]?.[K[l]];

/** Las vicepresidencias, con el género que trae La Moncloa. */
export const VICEPRESIDENCIAS: Record<string, Cuatro> = {
  'Vicepresidente primero': ['First Deputy Prime Minister', 'Vicepresident primer', 'Vicepresidente primeiro', 'Lehen presidenteordea'],
  'Vicepresidenta primera': ['First Deputy Prime Minister', 'Vicepresidenta primera', 'Vicepresidenta primeira', 'Lehen presidenteordea'],
  'Vicepresidente segundo': ['Second Deputy Prime Minister', 'Vicepresident segon', 'Vicepresidente segundo', 'Bigarren presidenteordea'],
  'Vicepresidenta segunda': ['Second Deputy Prime Minister', 'Vicepresidenta segona', 'Vicepresidenta segunda', 'Bigarren presidenteordea'],
  'Vicepresidente tercero': ['Third Deputy Prime Minister', 'Vicepresident tercer', 'Vicepresidente terceiro', 'Hirugarren presidenteordea'],
  'Vicepresidenta tercera': ['Third Deputy Prime Minister', 'Vicepresidenta tercera', 'Vicepresidenta terceira', 'Hirugarren presidenteordea'],
  'Vicepresidente cuarto': ['Fourth Deputy Prime Minister', 'Vicepresident quart', 'Vicepresidente cuarto', 'Laugarren presidenteordea'],
  'Vicepresidenta cuarta': ['Fourth Deputy Prime Minister', 'Vicepresidenta quarta', 'Vicepresidenta cuarta', 'Laugarren presidenteordea'],
};
export const vicepresidenciaL = (l: Idioma, es: string) => VICEPRESIDENCIAS[es]?.[K[l]];

export type TextoGobierno = {
  title: string; description: string; kicker: string; h1: string; sueldos: string; enFunciones: string; enFuncionesNota: string; legislaturaLink: string;
  foto: string; retrato: string; presidente: string; presidenta: string; enFuncionesCargo: string; partido: string; desde: string; gobiernoActual: string; coalicion: string; legislatura: string;
  notaCis: string; sobre10: string; barometro: string; composicion: string; composicionTexto: string; vacanteDe: string; biografiaMoncloa: string; balance: string;
  cambios: string; enCastellano: string; consejo: string; porOrden: string; desdeMes: string; deNota: string; sabeQuien: string; biografia: string; vacante: string; vacanteDesde: string;
  notaCisTexto: string; verNotas: string; fuenteMoncloa: string; verComposicion: string; portavoz: string;
  congresoK: string; congresoH: string; provisional: string; notaProvisional: string; notaDefinitiva: string; mayoria: string; participacion: string; sinExterior: string; participacionInterior: string;
  hemiAria: string; partidoCol: string; escanos: string; cambioDesde: string; desdeCorto: string; votos: string; pctVoto: string; nuevo: string; fuente: string; verFuente: string;
  comoSeVoto: string; simulador: string; otras: string; autonomicas: string; municipales: string; europeas: string;
  sumaH: string; sumaProvisional: string; sumaNota: string; ninguno: string; quitar: string; deEscanos: string; hemiSumaAria: string;
  justa: string; conMargen1: string; conMargenN: string; falta1: string; faltanN: string; dosTercios: string; tresQuintos: string; mayoriaAbs: string;
  votacionesH: string; votacionesNota: string; verVotaciones: string; parlamentoH: string; parlamentoNota: string; verParlamento: string; ccaaH: string; ccaaNota: string; verCcaa: string;
  historia: string; desde1977: string; desde1977Lead: string; hoy: string; aAnio: string; fuenteSola: string;
  balanceK: string; balanceH: string; balanceLead: string; verBalance: string; mismaGrafica: string; leerEs: string;
};

export const GOBIERNO_UI: Record<Idioma, TextoGobierno> = {
  en: {
    title: 'Government of Spain: prime minister, ministers and support', description: 'Who governs Spain: the prime minister, the ministers with their post and photo, the Congress and the governments since 1977, with official data.',
    kicker: 'Government and politics · Updated on {fecha}', h1: 'Who governs Spain', sueldos: 'How much the prime minister, ministers, members of parliament and your mayor earn (in Spanish) →',
    enFunciones: 'Acting government since {fecha}', enFuncionesNota: 'It continues in office until the new Government takes office (Article 101 of the Constitution).', legislaturaLink: 'The steps towards the new Government and its data since taking office (in Spanish)',
    foto: 'Photo', retrato: 'Official portrait of {nombre}', presidente: 'Prime Minister', presidenta: 'Prime Minister', enFuncionesCargo: ', acting', partido: 'Party', desde: 'Prime Minister since', gobiernoActual: 'Current Government',
    coalicion: 'Coalition of {partidos}', legislatura: 'legislature {n}', notaCis: 'CIS rating', sobre10: '{n} out of 10', barometro: 'in the barometer of {mes}',
    composicion: 'Composition', composicionTexto: '{vps} deputy prime ministers and {n} ministries', vacanteDe: ', {n} of them vacant', biografiaMoncloa: 'Official biography at La Moncloa (in Spanish)', balance: 'Record in office: what Spain does {nombre} leave? (in Spanish)',
    cambios: 'Changes in this Government', enCastellano: 'In Spanish, as published by La Moncloa.', consejo: 'The Council of Ministers', porOrden: 'In order of precedence.', desdeMes: 'Since {mes}',
    deNota: 'CIS rating', sabeQuien: '. {pct} know who they are', biografia: 'Official biography', vacante: 'Vacant', vacanteDesde: 'Vacant since {fecha}',
    notaCisTexto: 'The rating is the average from 1 to 10 that each member of the Government receives from those who know who they are, in the CIS barometer of {mes}. The fewer people know who they are, the fewer give a rating.', verNotas: 'See all the ratings and how they have changed (in Spanish)',
    fuenteMoncloa: 'Source of the data: lamoncloa.gob.es website. Ministry of the Presidency.', verComposicion: 'See the official composition', portavoz: 'Government spokesperson',
    congresoK: 'Congress of Deputies · Legislature {n}', congresoH: 'The Congress that comes out of {fecha}', provisional: 'Provisional result',
    notaProvisional: 'Provisional result of the general election of {fecha}. This election-night count excludes the vote from abroad and the changes of the general count.', notaDefinitiva: 'Result of the general election of {fecha}.',
    mayoria: 'Absolute majority: {n} seats.', participacion: 'Turnout: {pct}', sinExterior: ' of the register of residents in Spain, without the vote from abroad', participacionInterior: 'Turnout according to the Ministry of the Interior',
    hemiAria: 'Distribution of the {n} seats: {lista}.', partidoCol: 'Party', escanos: 'Seats', cambioDesde: 'Change since', desdeCorto: 'Since', votos: 'Votes', pctVoto: '% of vote', nuevo: 'New', fuente: 'Source', verFuente: 'See the source',
    comoSeVoto: 'How each region, province and municipality voted (in Spanish)', simulador: 'Seat simulator and seats decided by the fewest votes (in Spanish)', otras: 'Other elections (in Spanish)', autonomicas: 'regional', municipales: 'local', europeas: 'European',
    sumaH: 'Add up a majority', sumaProvisional: 'Seats from the provisional election-night count, without the vote from abroad. ', sumaNota: 'Choose parties and see whether together they reach the {n} seats of the absolute majority. To invest a prime minister, in the second vote more yeses than noes are enough.',
    ninguno: 'No party chosen. {n} seats are needed for the absolute majority.', quitar: 'Remove all', deEscanos: 'of {n} seats', hemiSumaAria: 'Chamber of {n} seats that fills up with the chosen parties. The line marks the absolute majority, {m}.',
    justa: '{partidos}: absolute majority, just.', conMargen1: '{partidos}: absolute majority, with 1 seat to spare.', conMargenN: '{partidos}: absolute majority, with {n} seats to spare.', falta1: '{partidos}: 1 seat short of the absolute majority.', faltanN: '{partidos}: {n} seats short of the absolute majority.',
    dosTercios: ' It also exceeds two thirds ({n}).', tresQuintos: ' It also exceeds three fifths ({n}).', mayoriaAbs: 'Absolute majority: {n}',
    votacionesH: 'How each group voted in the previous legislature', votacionesNota: 'The {n} votes of the plenary of legislature {leg}: who voted with whom, the closest ones and a search engine (in Spanish).', verVotaciones: 'See the votes',
    parlamentoH: 'How Spanish parties vote in the European Parliament', parlamentoNota: 'The MEPs elected in Spain and how each party voted in the final votes of the plenary in Strasbourg and Brussels since 2024 (in Spanish).', verParlamento: 'See the European Parliament',
    ccaaH: 'Who governs each region', ccaaNota: 'The president, the party and the form of government of the {n} autonomous communities and cities (in Spanish).', verCcaa: 'See the regional governments',
    historia: 'History', desde1977: 'Governments since 1977', desde1977Lead: '{p} prime ministers and {g} governments since the first elections of democracy.', hoy: 'today', aAnio: '{a} to {b}', fuenteSola: 'Source: {fuente}.',
    balanceK: 'Record in office', balanceH: 'How the country was at the start and end of each premiership', balanceLead: 'It is in the record in office, with the same rules for every prime minister, the context of each one and each indicator over time (in Spanish).', verBalance: 'See the record of each prime minister', mismaGrafica: 'The prime ministers on the same chart',
    leerEs: 'Read this page in Spanish',
  },
  ca: {
    title: 'Govern d\'Espanya: president, ministres i suports', description: 'Qui governa Espanya: el president, els ministres amb el seu càrrec i la seva foto, el Congrés i els governs des del 1977, amb dades oficials.',
    kicker: 'Govern i política · Actualitzat el {fecha}', h1: 'Qui governa Espanya', sueldos: 'Quant cobren el president, els ministres, els diputats i el teu alcalde (en castellà) →',
    enFunciones: 'Govern en funcions des del {fecha}', enFuncionesNota: 'Continua en funcions fins que prengui possessió el nou Govern (article 101 de la Constitució).', legislaturaLink: 'Els passos fins al nou Govern i les seves dades des de la presa de possessió (en castellà)',
    foto: 'Foto', retrato: 'Retrat oficial de {nombre}', presidente: 'President del Govern', presidenta: 'Presidenta del Govern', enFuncionesCargo: ', en funcions', partido: 'Partit', desde: 'President des del', gobiernoActual: 'Govern actual',
    coalicion: 'Coalició de {partidos}', legislatura: '{n} legislatura', notaCis: 'Nota al CIS', sobre10: '{n} sobre 10', barometro: 'al baròmetre de {mes}',
    composicion: 'Composició', composicionTexto: '{vps} vicepresidències i {n} ministeris', vacanteDe: ', {n} d\'ells vacant', biografiaMoncloa: 'Biografia oficial a la Moncloa (en castellà)', balance: 'Balanç de mandat: quina Espanya deixa {nombre}? (en castellà)',
    cambios: 'Canvis en aquest Govern', enCastellano: 'En castellà, tal com ho publica la Moncloa.', consejo: 'El Consell de Ministres', porOrden: 'Per ordre de precedència.', desdeMes: 'Des de {mes}',
    deNota: 'de nota al CIS', sabeQuien: '. Sap qui és el {pct}', biografia: 'Biografia oficial', vacante: 'Vacant', vacanteDesde: 'Vacant des del {fecha}',
    notaCisTexto: 'La nota és la mitjana d\'1 a 10 que rep cada membre del Govern de qui sap qui és, al baròmetre del CIS de {mes}. Com menys gent sap qui és, menys persones posen nota.', verNotas: 'Veure totes les notes i com han canviat (en castellà)',
    fuenteMoncloa: 'Origen de les dades: lloc web lamoncloa.gob.es. Ministeri de la Presidència.', verComposicion: 'Veure la composició oficial', portavoz: 'Portaveu del Govern',
    congresoK: 'Congrés dels Diputats · {n} legislatura', congresoH: 'El Congrés que surt del {fecha}', provisional: 'Resultat provisional',
    notaProvisional: 'Resultat provisional de les eleccions generals del {fecha}. Aquest tall de la nit electoral exclou el vot exterior i els canvis de l\'escrutini general.', notaDefinitiva: 'Resultat de les eleccions generals del {fecha}.',
    mayoria: 'Majoria absoluta: {n} escons.', participacion: 'Participació: {pct}', sinExterior: ' del cens de residents a Espanya, sense el vot exterior', participacionInterior: 'Participació segons Interior',
    hemiAria: 'Repartiment dels {n} escons: {lista}.', partidoCol: 'Partit', escanos: 'Escons', cambioDesde: 'Canvi des del', desdeCorto: 'Des del', votos: 'Vots', pctVoto: '% de vot', nuevo: 'Nou', fuente: 'Font', verFuente: 'Veure la font',
    comoSeVoto: 'Com es va votar a cada comunitat, província i municipi (en castellà)', simulador: 'Simulador d\'escons i escons decidits per menys vots (en castellà)', otras: 'Altres eleccions (en castellà)', autonomicas: 'autonòmiques', municipales: 'municipals', europeas: 'europees',
    sumaH: 'Suma una majoria', sumaProvisional: 'Escons de l\'escrutini provisional de la nit electoral, sense vot exterior. ', sumaNota: 'Tria partits i mira si junts arriben als {n} escons de la majoria absoluta. Per investir president n\'hi ha prou en segona votació amb més sís que nos.',
    ninguno: 'Cap partit triat. Falten {n} escons per a la majoria absoluta.', quitar: 'Treure\'ls tots', deEscanos: 'de {n} escons', hemiSumaAria: 'Hemicicle de {n} escons que s\'omple amb els partits triats. La línia marca la majoria absoluta, {m}.',
    justa: '{partidos}: majoria absoluta, justa.', conMargen1: '{partidos}: majoria absoluta, amb 1 escó de marge.', conMargenN: '{partidos}: majoria absoluta, amb {n} escons de marge.', falta1: '{partidos}: falta 1 escó per a la majoria absoluta.', faltanN: '{partidos}: falten {n} escons per a la majoria absoluta.',
    dosTercios: ' També supera els dos terços ({n}).', tresQuintos: ' També supera els tres cinquens ({n}).', mayoriaAbs: 'Majoria absoluta: {n}',
    votacionesH: 'Què va votar cada grup a la legislatura anterior', votacionesNota: 'Les {n} votacions del Ple de la {leg} legislatura: qui va votar amb qui, les més ajustades i un cercador (en castellà).', verVotaciones: 'Veure les votacions',
    parlamentoH: 'Què voten els partits espanyols al Parlament Europeu', parlamentoNota: 'Els eurodiputats elegits a Espanya i què va votar cada partit a les votacions finals del Ple d\'Estrasburg i Brussel·les des del 2024 (en castellà).', verParlamento: 'Veure el Parlament Europeu',
    ccaaH: 'Qui governa a cada comunitat', ccaaNota: 'El president, el partit i la fórmula de govern de les {n} comunitats i ciutats autònomes (en castellà).', verCcaa: 'Veure els governs autonòmics',
    historia: 'Història', desde1977: 'Els governs des del 1977', desde1977Lead: '{p} presidents i {g} governs des de les primeres eleccions de la democràcia.', hoy: 'avui', aAnio: '{a} a {b}', fuenteSola: 'Font: {fuente}.',
    balanceK: 'Balanç de mandat', balanceH: 'Com era el país en començar i en acabar cada presidència', balanceLead: 'És al Balanç de mandat, amb les mateixes regles per a tots els presidents, el context de cadascun i cada indicador en el temps (en castellà).', verBalance: 'Veure el balanç de cada president', mismaGrafica: 'Els presidents, a la mateixa gràfica',
    leerEs: 'Llegir aquesta pàgina en castellà',
  },
  gl: {
    title: 'Goberno de España: presidente, ministros e apoios', description: 'Quen goberna España: o presidente, os ministros co seu cargo e a súa foto, o Congreso e os gobernos desde 1977, con datos oficiais.',
    kicker: 'Goberno e política · Actualizado o {fecha}', h1: 'Quen goberna España', sueldos: 'Canto cobran o presidente, os ministros, os deputados e o teu alcalde (en castelán) →',
    enFunciones: 'Goberno en funcións desde o {fecha}', enFuncionesNota: 'Segue en funcións ata que tome posesión o novo Goberno (artigo 101 da Constitución).', legislaturaLink: 'Os pasos ata o novo Goberno e os seus datos desde a toma de posesión (en castelán)',
    foto: 'Foto', retrato: 'Retrato oficial de {nombre}', presidente: 'Presidente do Goberno', presidenta: 'Presidenta do Goberno', enFuncionesCargo: ', en funcións', partido: 'Partido', desde: 'Presidente desde o', gobiernoActual: 'Goberno actual',
    coalicion: 'Coalición de {partidos}', legislatura: '{n} lexislatura', notaCis: 'Nota no CIS', sobre10: '{n} sobre 10', barometro: 'no barómetro de {mes}',
    composicion: 'Composición', composicionTexto: '{vps} vicepresidencias e {n} ministerios', vacanteDe: ', {n} deles vacante', biografiaMoncloa: 'Biografía oficial na Moncloa (en castelán)', balance: 'Balance de mandato: que España deixa {nombre}? (en castelán)',
    cambios: 'Cambios neste Goberno', enCastellano: 'En castelán, tal como o publica a Moncloa.', consejo: 'O Consello de Ministros', porOrden: 'Por orde de precedencia.', desdeMes: 'Desde {mes}',
    deNota: 'de nota no CIS', sabeQuien: '. Sabe quen é o {pct}', biografia: 'Biografía oficial', vacante: 'Vacante', vacanteDesde: 'Vacante desde o {fecha}',
    notaCisTexto: 'A nota é a media de 1 a 10 que recibe cada membro do Goberno de quen sabe quen é, no barómetro do CIS de {mes}. Canta menos xente sabe quen é, menos persoas poñen nota.', verNotas: 'Ver todas as notas e como cambiaron (en castelán)',
    fuenteMoncloa: 'Orixe dos datos: sitio web lamoncloa.gob.es. Ministerio da Presidencia.', verComposicion: 'Ver a composición oficial', portavoz: 'Portavoz do Goberno',
    congresoK: 'Congreso dos Deputados · {n} lexislatura', congresoH: 'O Congreso que sae do {fecha}', provisional: 'Resultado provisional',
    notaProvisional: 'Resultado provisional das eleccións xerais do {fecha}. Este corte da noite electoral exclúe o voto exterior e os cambios do escrutinio xeral.', notaDefinitiva: 'Resultado das eleccións xerais do {fecha}.',
    mayoria: 'Maioría absoluta: {n} escanos.', participacion: 'Participación: {pct}', sinExterior: ' do censo de residentes en España, sen o voto exterior', participacionInterior: 'Participación segundo Interior',
    hemiAria: 'Reparto dos {n} escanos: {lista}.', partidoCol: 'Partido', escanos: 'Escanos', cambioDesde: 'Cambio desde', desdeCorto: 'Desde', votos: 'Votos', pctVoto: '% de voto', nuevo: 'Novo', fuente: 'Fonte', verFuente: 'Ver a fonte',
    comoSeVoto: 'Como se votou en cada comunidade, provincia e concello (en castelán)', simulador: 'Simulador de escanos e escanos decididos por menos votos (en castelán)', otras: 'Outras eleccións (en castelán)', autonomicas: 'autonómicas', municipales: 'municipais', europeas: 'europeas',
    sumaH: 'Suma unha maioría', sumaProvisional: 'Escanos do escrutinio provisional da noite electoral, sen voto exterior. ', sumaNota: 'Escolle partidos e mira se xuntos chegan aos {n} escanos da maioría absoluta. Para investir presidente abonda en segunda votación con máis sís que nons.',
    ninguno: 'Ningún partido escollido. Faltan {n} escanos para a maioría absoluta.', quitar: 'Quitar todos', deEscanos: 'de {n} escanos', hemiSumaAria: 'Hemiciclo de {n} escanos que se vai enchendo cos partidos escollidos. A liña marca a maioría absoluta, {m}.',
    justa: '{partidos}: maioría absoluta, xusta.', conMargen1: '{partidos}: maioría absoluta, con 1 escano de marxe.', conMargenN: '{partidos}: maioría absoluta, con {n} escanos de marxe.', falta1: '{partidos}: falta 1 escano para a maioría absoluta.', faltanN: '{partidos}: faltan {n} escanos para a maioría absoluta.',
    dosTercios: ' Tamén supera os dous terzos ({n}).', tresQuintos: ' Tamén supera os tres quintos ({n}).', mayoriaAbs: 'Maioría absoluta: {n}',
    votacionesH: 'Que votou cada grupo na lexislatura anterior', votacionesNota: 'As {n} votacións do Pleno da {leg} lexislatura: quen votou con quen, as máis axustadas e un buscador (en castelán).', verVotaciones: 'Ver as votacións',
    parlamentoH: 'Que votan os partidos españois no Parlamento Europeo', parlamentoNota: 'Os eurodeputados elixidos en España e o que votou cada partido nas votacións finais do Pleno de Estrasburgo e Bruxelas desde 2024 (en castelán).', verParlamento: 'Ver o Parlamento Europeo',
    ccaaH: 'Quen goberna en cada comunidade', ccaaNota: 'O presidente, o partido e a fórmula de goberno das {n} comunidades e cidades autónomas (en castelán).', verCcaa: 'Ver os gobernos autonómicos',
    historia: 'Historia', desde1977: 'Os gobernos desde 1977', desde1977Lead: '{p} presidentes e {g} gobernos desde as primeiras eleccións da democracia.', hoy: 'hoxe', aAnio: '{a} a {b}', fuenteSola: 'Fonte: {fuente}.',
    balanceK: 'Balance de mandato', balanceH: 'Como estaba o país ao comezar e ao rematar cada presidencia', balanceLead: 'Está no Balance de mandato, coas mesmas regras para todos os presidentes, o contexto de cada un e cada indicador no tempo (en castelán).', verBalance: 'Ver o balance de cada presidente', mismaGrafica: 'Os presidentes, na mesma gráfica',
    leerEs: 'Ler esta páxina en castelán',
  },
  eu: {
    title: 'Espainiako Gobernua: presidentea, ministroak eta babesak', description: 'Nork gobernatzen du Espainia: presidentea, ministroak beren karguarekin eta argazkiarekin, Kongresua eta 1977tik izan diren gobernuak, datu ofizialekin.',
    kicker: 'Gobernua eta politika · Eguneratua: {fecha}', h1: 'Nork gobernatzen du Espainia', sueldos: 'Zenbat kobratzen duten presidenteak, ministroek, diputatuek eta zure alkateak (gaztelaniaz) →',
    enFunciones: 'Jarduneko Gobernua, data honetatik: {fecha}', enFuncionesNota: 'Jardunean jarraituko du Gobernu berriak kargua hartu arte (Konstituzioaren 101. artikulua).', legislaturaLink: 'Gobernu berrirainoko urratsak eta haren datuak kargua hartu zuenetik (gaztelaniaz)',
    foto: 'Argazkia', retrato: 'Erretratu ofiziala: {nombre}', presidente: 'Gobernuko presidentea', presidenta: 'Gobernuko presidentea', enFuncionesCargo: ', jardunean', partido: 'Alderdia', desde: 'Presidente noiztik', gobiernoActual: 'Gaur egungo Gobernua',
    coalicion: 'Koalizioa: {partidos}', legislatura: '{n}. legegintzaldia', notaCis: 'Nota CISen', sobre10: '{n} / 10', barometro: 'barometroa: {mes}',
    composicion: 'Osaera', composicionTexto: '{vps} presidenteorde eta {n} ministerio', vacanteDe: ', horietatik {n} hutsik', biografiaMoncloa: 'Biografia ofiziala Moncloan (gaztelaniaz)', balance: 'Agintaldiaren balantzea: zer Espainia uzten du {nombre}? (gaztelaniaz)',
    cambios: 'Gobernu honetako aldaketak', enCastellano: 'Gaztelaniaz, Moncloak argitaratzen duen bezala.', consejo: 'Ministro Kontseilua', porOrden: 'Lehentasun ordenan.', desdeMes: 'Noiztik: {mes}',
    deNota: 'nota CISen', sabeQuien: '. Nor den dakitenak: {pct}', biografia: 'Biografia ofiziala', vacante: 'Hutsik', vacanteDesde: 'Hutsik, data honetatik: {fecha}',
    notaCisTexto: 'Nota Gobernuko kide bakoitzak nor den dakitenengandik jasotzen duen 1etik 10erako batez bestekoa da, CISen barometroan ({mes}). Zenbat eta jende gutxiagok jakin nor den, orduan eta pertsona gutxiagok jartzen dute nota.', verNotas: 'Ikusi nota guztiak eta nola aldatu diren (gaztelaniaz)',
    fuenteMoncloa: 'Datuen jatorria: lamoncloa.gob.es webgunea. Presidentetza Ministerioa.', verComposicion: 'Ikusi osaera ofiziala', portavoz: 'Gobernuko bozeramailea',
    congresoK: 'Diputatuen Kongresua · {n}. legegintzaldia', congresoH: 'Hauteskundeetatik ateratzen den Kongresua ({fecha})', provisional: 'Behin-behineko emaitza',
    notaProvisional: 'Hauteskunde orokorren behin-behineko emaitza ({fecha}). Hauteskunde gaueko zenbaketa honek ez ditu barne hartzen atzerriko botoa eta zenbaketa orokorreko aldaketak.', notaDefinitiva: 'Hauteskunde orokorren emaitza ({fecha}).',
    mayoria: 'Gehiengo osoa: {n} eserleku.', participacion: 'Parte-hartzea: {pct}', sinExterior: ', Espainian bizi direnen erroldan, atzerriko botorik gabe', participacionInterior: 'Parte-hartzea Barne Ministerioaren arabera',
    hemiAria: '{n} eserlekuen banaketa: {lista}.', partidoCol: 'Alderdia', escanos: 'Eserlekuak', cambioDesde: 'Aldaketa, noiztik:', desdeCorto: 'Noiztik:', votos: 'Botoak', pctVoto: 'Botoen %', nuevo: 'Berria', fuente: 'Iturria', verFuente: 'Ikusi iturria',
    comoSeVoto: 'Nola bozkatu zen erkidego, probintzia eta udalerri bakoitzean (gaztelaniaz)', simulador: 'Eserlekuen simulagailua eta boto gutxienek erabakitako eserlekuak (gaztelaniaz)', otras: 'Beste hauteskunde batzuk (gaztelaniaz)', autonomicas: 'autonomikoak', municipales: 'udal hauteskundeak', europeas: 'Europakoak',
    sumaH: 'Batu gehiengo bat', sumaProvisional: 'Hauteskunde gaueko behin-behineko zenbaketako eserlekuak, atzerriko botorik gabe. ', sumaNota: 'Aukeratu alderdiak eta begiratu ea elkarrekin gehiengo osoaren {n} eserlekuetara iristen diren. Presidentea inbestitzeko, bigarren bozketan nahikoa da ezezkoak baino baiezko gehiago izatea.',
    ninguno: 'Ez da alderdirik aukeratu. Gehiengo osorako {n} eserleku falta dira.', quitar: 'Kendu guztiak', deEscanos: '{n} eserlekutatik', hemiSumaAria: '{n} eserlekuko hemizikloa, aukeratutako alderdiekin betetzen dena. Marrak gehiengo osoa adierazten du: {m}.',
    justa: '{partidos}: gehiengo osoa, justu-justu.', conMargen1: '{partidos}: gehiengo osoa, eserleku 1eko tartearekin.', conMargenN: '{partidos}: gehiengo osoa, {n} eserlekuko tartearekin.', falta1: '{partidos}: eserleku 1 falta da gehiengo osorako.', faltanN: '{partidos}: {n} eserleku falta dira gehiengo osorako.',
    dosTercios: ' Bi herenak ere gainditzen ditu ({n}).', tresQuintos: ' Bost hirurenak ere gainditzen ditu ({n}).', mayoriaAbs: 'Gehiengo osoa: {n}',
    votacionesH: 'Zer bozkatu zuen talde bakoitzak aurreko legegintzaldian', votacionesNota: 'Osoko bilkurako {n} bozketak ({leg}. legegintzaldia): nork bozkatu zuen norekin, estuenak eta bilatzaile bat (gaztelaniaz).', verVotaciones: 'Ikusi bozketak',
    parlamentoH: 'Zer bozkatzen duten alderdi espainiarrek Europako Parlamentuan', parlamentoNota: 'Espainian hautatutako eurodiputatuak eta alderdi bakoitzak zer bozkatu zuen Estrasburgoko eta Bruselako osoko bilkuraren azken bozketetan, 2024tik (gaztelaniaz).', verParlamento: 'Ikusi Europako Parlamentua',
    ccaaH: 'Nork gobernatzen du erkidego bakoitzean', ccaaNota: '{n} autonomia erkidego eta hiri autonomoetako presidentea, alderdia eta gobernu formula (gaztelaniaz).', verCcaa: 'Ikusi gobernu autonomikoak',
    historia: 'Historia', desde1977: 'Gobernuak 1977tik', desde1977Lead: '{p} presidente eta {g} gobernu demokraziako lehen hauteskundeetatik.', hoy: 'gaur', aAnio: '{a} – {b}', fuenteSola: 'Iturria: {fuente}.',
    balanceK: 'Agintaldiaren balantzea', balanceH: 'Nola zegoen herrialdea presidentetza bakoitzaren hasieran eta amaieran', balanceLead: 'Agintaldiaren balantzean dago, presidente guztientzat arau berekin, bakoitzaren testuinguruarekin eta adierazle bakoitza denboran zehar (gaztelaniaz).', verBalance: 'Ikusi presidente bakoitzaren balantzea', mismaGrafica: 'Presidenteak grafiko berean',
    leerEs: 'Irakurri orri hau gaztelaniaz',
  },
};
