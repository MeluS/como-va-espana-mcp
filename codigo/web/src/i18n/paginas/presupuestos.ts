// /presupuestos/ (los Presupuestos Generales del Estado del último año con ley aprobada) en inglés, catalán, gallego y
// euskera. Las áreas y las políticas de gasto van por su código; las secciones (ministerios y otros), por su nombre
// oficial. Lo que no esté aquí (los cientos de programas, una sección nueva) se enseña en castellano con lang="es".
// En euskera las frases no pegan sufijos a una marca.
import type { Idioma } from '../unidades';
import { ministerioL } from './gobierno';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_PRESUPUESTOS: Cuatro = ['budget', 'pressupostos', 'orzamentos', 'aurrekontuak'];
export const presupuestosHref = (l: Idioma) => `/${l}/${RUTA_PRESUPUESTOS[K[l]]}/`;
export const PIE_PRESUPUESTOS: Cuatro = ['State budget', 'Pressupostos de l\'Estat', 'Orzamentos do Estado', 'Estatuko aurrekontuak'];
export const piePresupuestos = (l: Idioma) => ({ href: presupuestosHref(l), name: PIE_PRESUPUESTOS[K[l]] });

/** Áreas de gasto por código. */
export const AREAS_PGE: Record<string, Cuatro> = {
  '1': ['Basic public services', 'Serveis públics bàsics', 'Servizos públicos básicos', 'Oinarrizko zerbitzu publikoak'],
  '2': ['Social protection and promotion', 'Protecció i promoció social', 'Protección e promoción social', 'Gizarte-babesa eta -sustapena'],
  '3': ['Preferential public goods', 'Béns públics de caràcter preferent', 'Bens públicos de carácter preferente', 'Lehentasunezko ondasun publikoak'],
  '4': ['Economic affairs', 'Actuacions de caràcter econòmic', 'Actuacións de carácter económico', 'Izaera ekonomikoko jarduketak'],
  '9': ['General affairs', 'Actuacions de caràcter general', 'Actuacións de carácter xeral', 'Izaera orokorreko jarduketak'],
};
/** Políticas de gasto por código. */
export const POLITICAS_PGE: Record<string, Cuatro> = {
  '11': ['Justice', 'Justícia', 'Xustiza', 'Justizia'],
  '12': ['Defence', 'Defensa', 'Defensa', 'Defentsa'],
  '13': ['Public safety and prisons', 'Seguretat ciutadana i institucions penitenciàries', 'Seguridade cidadá e institucións penitenciarias', 'Herritarren segurtasuna eta espetxeak'],
  '14': ['Foreign policy and development cooperation', 'Política exterior i de cooperació per al desenvolupament', 'Política exterior e de cooperación para o desenvolvemento', 'Kanpo-politika eta garapenerako lankidetza'],
  '21': ['Pensions', 'Pensions', 'Pensións', 'Pentsioak'],
  '22': ['Other cash benefits', 'Altres prestacions econòmiques', 'Outras prestacións económicas', 'Beste prestazio ekonomiko batzuk'],
  '23': ['Social services and social promotion', 'Serveis socials i promoció social', 'Servizos sociais e promoción social', 'Gizarte-zerbitzuak eta gizarte-sustapena'],
  '24': ['Employment promotion', 'Foment de l\'ocupació', 'Fomento do emprego', 'Enplegua sustatzea'],
  '25': ['Unemployment', 'Atur', 'Desemprego', 'Langabezia'],
  '26': ['Access to housing and building promotion', 'Accés a l\'habitatge i foment de l\'edificació', 'Acceso á vivenda e fomento da edificación', 'Etxebizitzarako sarbidea eta eraikuntza sustatzea'],
  '28': ['Management of Labour and Social Economy', 'Gestió i administració de Treball i Economia Social', 'Xestión e administración de Traballo e Economía Social', 'Laneko eta Gizarte Ekonomiako kudeaketa eta administrazioa'],
  '29': ['Management of Inclusion, Social Security and Migration', 'Gestió i administració d\'Inclusió, Seguretat Social i Migracions', 'Xestión e administración de Inclusión, Seguridade Social e Migracións', 'Inklusioaren, Gizarte Segurantzaren eta Migrazioen kudeaketa eta administrazioa'],
  '31': ['Health', 'Sanitat', 'Sanidade', 'Osasuna'],
  '32': ['Education', 'Educació', 'Educación', 'Hezkuntza'],
  '33': ['Culture', 'Cultura', 'Cultura', 'Kultura'],
  '41': ['Agriculture, fisheries and food', 'Agricultura, pesca i alimentació', 'Agricultura, pesca e alimentación', 'Nekazaritza, arrantza eta elikadura'],
  '42': ['Industry and energy', 'Indústria i energia', 'Industria e enerxía', 'Industria eta energia'],
  '43': ['Trade, tourism and SMEs', 'Comerç, turisme i pimes', 'Comercio, turismo e pemes', 'Merkataritza, turismoa eta ETEak'],
  '44': ['Transport subsidies', 'Subvencions al transport', 'Subvencións ao transporte', 'Garraiorako dirulaguntzak'],
  '45': ['Infrastructure and resilient ecosystems', 'Infraestructures i ecosistemes resilients', 'Infraestruturas e ecosistemas resilientes', 'Azpiegiturak eta ekosistema erresilienteak'],
  '46': ['Research, development, innovation and digitalisation', 'Recerca, desenvolupament, innovació i digitalització', 'Investigación, desenvolvemento, innovación e dixitalización', 'Ikerketa, garapena, berrikuntza eta digitalizazioa'],
  '49': ['Other economic affairs', 'Altres actuacions de caràcter econòmic', 'Outras actuacións de carácter económico', 'Izaera ekonomikoko beste jarduketa batzuk'],
  '91': ['Constitutional bodies, Government and others', 'Òrgans constitucionals, Govern i altres', 'Órganos constitucionais, Goberno e outros', 'Konstituzio-organoak, Gobernua eta beste batzuk'],
  '92': ['General services', 'Serveis de caràcter general', 'Servizos de carácter xeral', 'Izaera orokorreko zerbitzuak'],
  '93': ['Financial and tax administration', 'Administració financera i tributària', 'Administración financeira e tributaria', 'Finantza- eta zerga-administrazioa'],
  '94': ['Transfers to other public administrations', 'Transferències a altres administracions públiques', 'Transferencias a outras administracións públicas', 'Beste administrazio publiko batzuei egindako transferentziak'],
  '95': ['Public debt', 'Deute públic', 'Débeda pública', 'Zor publikoa'],
};
/** Secciones del presupuesto que no son un ministerio de hoy (los de hoy los traduce gobierno.ts). */
export const SECCIONES_PGE: Record<string, Cuatro> = {
  'Seguridad Social': ['Social Security', 'Seguretat Social', 'Seguridade Social', 'Gizarte Segurantza'],
  'Sistemas de Financiación de Entes Territoriales': ['Funding systems for regional and local governments', 'Sistemes de finançament d\'ens territorials', 'Sistemas de financiamento de entes territoriais', 'Lurralde-erakundeen finantzaketa-sistemak'],
  'Deuda Pública': ['Public debt', 'Deute públic', 'Débeda pública', 'Zor publikoa'],
  'Clases Pasivas': ['Civil service pensions (Clases Pasivas)', 'Classes passives', 'Clases pasivas', 'Klase pasiboak'],
  'Relaciones Financieras con la Unión Europea': ['Financial relations with the European Union', 'Relacions financeres amb la Unió Europea', 'Relacións financeiras coa Unión Europea', 'Europar Batasunarekiko finantza-harremanak'],
  'Fondo de Contingencia': ['Contingency fund', 'Fons de contingència', 'Fondo de continxencia', 'Kontingentzia-funtsa'],
  'Otras Relaciones Financieras con Entes Territoriales': ['Other financial relations with regional and local governments', 'Altres relacions financeres amb ens territorials', 'Outras relacións financeiras con entes territoriais', 'Lurralde-erakundeekiko beste finantza-harreman batzuk'],
  'Aportaciones al Mutualismo Administrativo': ['Contributions to civil service mutual insurance', 'Aportacions al mutualisme administratiu', 'Achegas ao mutualismo administrativo', 'Administrazio-mutualismorako ekarpenak'],
  'Fondos de Compensación Interterritorial': ['Interterritorial compensation funds', 'Fons de compensació interterritorial', 'Fondos de compensación interterritorial', 'Lurraldeen arteko konpentsazio-funtsak'],
  'Contratación Centralizada': ['Centralised procurement', 'Contractació centralitzada', 'Contratación centralizada', 'Kontratazio zentralizatua'],
  'Cortes Generales': ['Cortes Generales (Parliament)', 'Corts Generals', 'Cortes Xerais', 'Gorte Nagusiak'],
  'Tribunal de Cuentas': ['Court of Audit', 'Tribunal de Comptes', 'Tribunal de Contas', 'Kontuen Auzitegia'],
  'Consejo General del Poder Judicial': ['General Council of the Judiciary', 'Consell General del Poder Judicial', 'Consello Xeral do Poder Xudicial', 'Botere Judizialaren Kontseilu Nagusia'],
  'Tribunal Constitucional': ['Constitutional Court', 'Tribunal Constitucional', 'Tribunal Constitucional', 'Konstituzio Auzitegia'],
  'Consejo de Estado': ['Council of State', 'Consell d\'Estat', 'Consello de Estado', 'Estatu Kontseilua'],
  'Casa de Su Majestad el Rey': ['Royal Household', 'Casa de Sa Majestat el Rei', 'Casa de Súa Maxestade o Rei', 'Errege Maiestatearen Etxea'],
  // Ministerios de 2023 que ya no existen con ese nombre.
  'Ministerio de Hacienda y Función Pública': ['Ministry of Finance and Civil Service', 'Ministeri d\'Hisenda i Funció Pública', 'Ministerio de Facenda e Función Pública', 'Ogasun eta Funtzio Publikoko Ministerioa'],
  'Ministerio de Transportes, Movilidad y Agenda Urbana': ['Ministry of Transport, Mobility and Urban Agenda', 'Ministeri de Transports, Mobilitat i Agenda Urbana', 'Ministerio de Transportes, Mobilidade e Axenda Urbana', 'Garraio, Mugikortasun eta Hiri Agendako Ministerioa'],
  'Ministerio de Industria, Comercio y Turismo': ['Ministry of Industry, Trade and Tourism', 'Ministeri d\'Indústria, Comerç i Turisme', 'Ministerio de Industria, Comercio e Turismo', 'Industria, Merkataritza eta Turismo Ministerioa'],
  'Ministerio de Asuntos Económicos y Transformación Digital': ['Ministry of Economic Affairs and Digital Transformation', 'Ministeri d\'Afers Econòmics i Transformació Digital', 'Ministerio de Asuntos Económicos e Transformación Dixital', 'Ekonomia Gaietako eta Eraldaketa Digitaleko Ministerioa'],
  'Ministerio de Ciencia e Innovación': ['Ministry of Science and Innovation', 'Ministeri de Ciència i Innovació', 'Ministerio de Ciencia e Innovación', 'Zientzia eta Berrikuntza Ministerioa'],
  'Ministerio de Educación y Formación Profesional': ['Ministry of Education and Vocational Training', 'Ministeri d\'Educació i Formació Professional', 'Ministerio de Educación e Formación Profesional', 'Hezkuntza eta Lanbide Heziketa Ministerioa'],
  'Ministerio de Justicia': ['Ministry of Justice', 'Ministeri de Justícia', 'Ministerio de Xustiza', 'Justizia Ministerioa'],
  'Ministerio de Derechos Sociales y Agenda 2030': ['Ministry of Social Rights and 2030 Agenda', 'Ministeri de Drets Socials i Agenda 2030', 'Ministerio de Dereitos Sociais e Axenda 2030', 'Gizarte Eskubideetako eta 2030 Agendako Ministerioa'],
  'Ministerio de Cultura y Deporte': ['Ministry of Culture and Sport', 'Ministeri de Cultura i Esport', 'Ministerio de Cultura e Deporte', 'Kultura eta Kirol Ministerioa'],
  'Ministerio de Política Territorial': ['Ministry of Territorial Policy', 'Ministeri de Política Territorial', 'Ministerio de Política Territorial', 'Lurralde Politikako Ministerioa'],
  'Ministerio de la Presidencia, Relaciones con las Cortes y Memoria Democrática': ['Ministry of the Presidency, Relations with Parliament and Democratic Memory', 'Ministeri de la Presidència, Relacions amb les Corts i Memòria Democràtica', 'Ministerio da Presidencia, Relacións coas Cortes e Memoria Democrática', 'Lehendakaritzako, Gorteekiko Harremanetako eta Memoria Demokratikoko Ministerioa'],
  'Ministerio de Universidades': ['Ministry of Universities', 'Ministeri d\'Universitats', 'Ministerio de Universidades', 'Unibertsitateen Ministerioa'],
  'Ministerio de Consumo': ['Ministry of Consumer Affairs', 'Ministeri de Consum', 'Ministerio de Consumo', 'Kontsumo Ministerioa'],
};
/** El nombre de una sección en la lengua, o null (se enseña en castellano). */
export const seccionL = (l: Idioma, nombre: string): string | null => SECCIONES_PGE[nombre]?.[K[l]] ?? ministerioL(l, nombre) ?? null;
export const areaL = (l: Idioma, code: string): string | null => AREAS_PGE[code]?.[K[l]] ?? null;
export const politicaL = (l: Idioma, code: string): string | null => POLITICAS_PGE[code]?.[K[l]] ?? null;

export type TextoPresupuestos = {
  title: string; description: string; portada: string; estas: string; kicker: string; h1: string;
  prorroga: string; prorrogaNota: string; ordinal: [string, string, string, string, string, string];
  anios: string; aprobado: string; prorrogado: string; sinSS: string; conSS: string; noSePublica: string; prorrogaDe: string;
  presupuestoDe: string; prorrogadoK: string; millones: string; mayor: string; porPersona: string;
  alcance: string; alcanceProrroga: string; sinSSNota: string; noCompara: string; menos: string;
  aria: string; toca: string; tmFuente: string; mEuros: string; delTotal: string; de100: string;
  c100H: string; c100Lead: string; politica: string; deCada100: string; porQue: string; porQueTexto: string; c100Fuente: string; sinSSAnio: string;
  politicasH: string; deMayor: string; conCambio: string; thPolitica: string; thBarras: string; thMillones: string; thMillonesS: string; thHab: string; th100: string; th100S: string; thCambio: string; thCambioS: string; sinDato: string;
  progH: string; progNota: string; progBtn: string; programa: string; porHab: string; deCada100Corto: string;
  minH: string; minLead: string; fuente: string; originales: string; leerEs: string; enCastellano: string;
};

export const PRESUPUESTOS_UI: Record<Idioma, TextoPresupuestos> = {
  en: {
    title: 'Spain\'s State Budget', description: 'What public money is spent on: the latest State Budget approved, for {anio}, by spending policy and by ministry, and those of previous years.',
    portada: 'Home', estas: 'You are in', kicker: 'State Budget · Updated on {fecha}', h1: 'What public money is spent on',
    prorroga: '{anio} runs on the {desde} budget, extended for the {n} year', prorrogaNota: 'The last budget law approved is {ley}. The extension keeps its appropriations, except for those for actions that ended in {desde}, and it is published without Social Security.', ordinal: ['', 'first', 'second', 'third', 'fourth', 'fifth'],
    anios: 'Years', aprobado: 'Approved', prorrogado: 'Extended', sinSS: 'Without Social Security', conSS: 'With Social Security', noSePublica: 'Not published', prorrogaDe: 'Extension of {anio}',
    presupuestoDe: 'Budget for {anio}', prorrogadoK: ' · Extended', millones: 'million euros', mayor: 'The largest item is {p}: {m} million, {pct} of the total. Out of every 100 euros, {n} go there.', porPersona: 'Shared among the {hab} million inhabitants, that is <b>€{e} per person per year</b>, €{mes} a month.',
    alcance: 'Consolidated spending budget, chapters 1 to 8 (without debt repayment): the State, autonomous bodies and other entities with a limiting budget, and Social Security (section 60).', alcanceProrroga: 'Consolidated spending budget, chapters 1 to 8 (without debt repayment): the State, autonomous bodies and other entities with a limiting budget. The documentation of the extension does not include Social Security.', sinSSNota: ' Without Social Security it adds up to {m} million: that is the figure compared with the extended years.', noCompara: ' That is why it is not compared with the {a} million of the {anio} law, but with the {b} million that law gave without Social Security.', menos: ' The extension adds up to {m} million less because it does not carry over the appropriations for actions that ended in {anio}, above all those of the European recovery funds (article 38 of the General Budget Act).',
    aria: 'Budget by area: {lista}.', toca: 'Tap or hover over a block to see what it is and how much it amounts to.', tmFuente: 'Source: Secretariat of State for Budgets and Expenditure, Ministry of Finance. Each colour is a spending area and each block, a policy. The size is proportional to the money. Where the name does not fit, it appears when you hover over or tap the block.', mEuros: '{m} million euros', delTotal: '{pct} of the total', de100: 'Out of every 100 euros, {x}',
    c100H: 'Out of every 100 euros, where they go', c100Lead: 'If the whole budget were 100 euros, this is how they would be shared out among the major areas and, within each one, among its policies.', politica: 'Spending policy', deCada100: 'Out of every 100 euros',
    porQue: 'Why health and education weigh so little.', porQueTexto: 'These are the accounts of the central State, not those of the regions or the town councils. Health and education are mainly paid for by the regions out of their own budgets; part of that money reaches them from here, within «Transfers to other public administrations».',
    c100Fuente: 'Source: Secretariat of State for Budgets and Expenditure, Ministry of Finance. Each figure is the share of that policy in the total budget for {anio}, put over 100 euros.', sinSSAnio: ' This year does not include Social Security, which is why contributory pensions do not appear.',
    politicasH: 'The {n} spending policies', deMayor: 'From largest to smallest', conCambio: ', with the change from {anio}', thPolitica: 'Policy', thBarras: 'Size, as bars', thMillones: 'Million €', thMillonesS: 'M€', thHab: '€ per inhabitant', th100: 'Out of €100', th100S: 'Of €100', thCambio: 'Change since', thCambioS: 'Since', sinDato: 'No data',
    progH: 'The largest programmes', progNota: 'The {n} programmes with the most money out of the {t} in the budget, with their name in Spanish. The search engine for all of them is on the page in Spanish.', progBtn: 'Search a programme (in Spanish)', programa: 'Programme {c}', porHab: '€{e} per inhabitant', deCada100Corto: '€{e} out of every 100',
    minH: 'Who manages it', minLead: 'The same money, broken down by who administers it: the {n} sections of the budget, with the names the ministries had that year. Each one opens into its programmes.', fuente: 'Source: Secretariat of State for Budgets and Expenditure, Ministry of Finance.', originales: 'See the original budget (in Spanish)', leerEs: 'Read this page in Spanish', enCastellano: '(in Spanish)',
  },
  ca: {
    title: 'Pressupostos Generals de l\'Estat', description: 'En què es gasta els diners públics: els últims Pressupostos Generals de l\'Estat aprovats, els del {anio}, per polítiques de despesa i per ministeris, i els dels anys anteriors.',
    portada: 'Inici', estas: 'Ets a', kicker: 'Pressupostos · Actualitzat el {fecha}', h1: 'En què es gasten els diners públics',
    prorroga: 'El {anio} funciona amb els pressupostos del {desde}, prorrogats per {n} any', prorrogaNota: 'L\'última llei de pressupostos aprovada és la {ley}. La pròrroga manté els seus crèdits, llevat dels d\'actuacions que acabaven el {desde}, i es publica sense la Seguretat Social.', ordinal: ['', 'primer', 'segon', 'tercer', 'quart', 'cinquè'],
    anios: 'Anys', aprobado: 'Aprovat', prorrogado: 'Prorrogat', sinSS: 'Sense Seguretat Social', conSS: 'Amb Seguretat Social', noSePublica: 'No es publica', prorrogaDe: 'Pròrroga del {anio}',
    presupuestoDe: 'Pressupost del {anio}', prorrogadoK: ' · Prorrogat', millones: 'milions d\'euros', mayor: 'La partida més gran és {p}: {m} milions, el {pct} del total. De cada 100 euros, {n} hi van.', porPersona: 'Repartit entre els {hab} milions d\'habitants, són <b>{e} € per persona a l\'any</b>, {mes} € al mes.',
    alcance: 'Pressupost consolidat de despeses, capítols 1 a 8 (sense amortització de deute): Estat, organismes autònoms i resta d\'entitats amb pressupost limitatiu, i Seguretat Social (secció 60).', alcanceProrroga: 'Pressupost consolidat de despeses, capítols 1 a 8 (sense amortització de deute): Estat, organismes autònoms i resta d\'entitats amb pressupost limitatiu. La documentació de la pròrroga no inclou la Seguretat Social.', sinSSNota: ' Sense la Seguretat Social suma {m} milions: és la xifra que es compara amb els anys prorrogats.', noCompara: ' Per això no es compara amb els {a} milions de la llei del {anio}, sinó amb els {b} que aquella llei donava sense la Seguretat Social.', menos: ' La pròrroga suma {m} milions menys perquè no arrossega els crèdits d\'actuacions que acabaven el {anio}, sobretot dels fons europeus de recuperació (article 38 de la Llei general pressupostària).',
    aria: 'Repartiment del pressupost per àrees: {lista}.', toca: 'Toca o passa el cursor per un bloc per veure què és i quant suposa.', tmFuente: 'Font: Secretaria d\'Estat de Pressupostos i Despeses, Ministeri d\'Hisenda. Cada color és una àrea de despesa i cada bloc, una política. La mida és proporcional als diners. En els blocs on no hi cap el nom, surt en passar-hi el cursor o en tocar-los.', mEuros: '{m} milions d\'euros', delTotal: 'el {pct} del total', de100: 'De cada 100 euros, {x}',
    c100H: 'De cada 100 euros, on van', c100Lead: 'Si tot el pressupost fossin 100 euros, així es repartirien entre les grans àrees i, dins de cadascuna, entre les seves polítiques.', politica: 'Política de despesa', deCada100: 'De cada 100 euros',
    porQue: 'Per què la sanitat i l\'educació pesen tan poc.', porQueTexto: 'Aquests comptes són els de l\'Estat central, no els de les comunitats autònomes ni els dels ajuntaments. La sanitat i l\'educació les paguen sobretot les comunitats amb els seus propis pressupostos; una part d\'aquests diners els arriba des d\'aquí, dins de «Transferències a altres administracions públiques».',
    c100Fuente: 'Font: Secretaria d\'Estat de Pressupostos i Despeses, Ministeri d\'Hisenda. Cada xifra és la part d\'aquella política en el total del pressupost del {anio}, posada sobre 100 euros.', sinSSAnio: ' Aquest any no inclou la Seguretat Social, i per això no hi apareixen les pensions contributives.',
    politicasH: 'Les {n} polítiques de despesa', deMayor: 'De més gran a més petita', conCambio: ', amb el canvi respecte al {anio}', thPolitica: 'Política', thBarras: 'Mida, en barres', thMillones: 'Milions d\'€', thMillonesS: 'M€', thHab: '€ per habitant', th100: 'De cada 100 €', th100S: 'De 100 €', thCambio: 'Canvi des del', thCambioS: 'Des del', sinDato: 'Sense dada',
    progH: 'Els programes més grans', progNota: 'Els {n} programes amb més diners dels {t} que té el pressupost, amb el nom en castellà. El cercador amb tots és a la pàgina en castellà.', progBtn: 'Cercar un programa (en castellà)', programa: 'Programa {c}', porHab: '{e} € per habitant', deCada100Corto: '{e} € de cada 100',
    minH: 'Qui el gestiona', minLead: 'Els mateixos diners, repartits per qui els administra: les {n} seccions del pressupost, amb els noms dels ministeris d\'aquell any. Cadascuna es desplega en els seus programes.', fuente: 'Font: Secretaria d\'Estat de Pressupostos i Despeses, Ministeri d\'Hisenda.', originales: 'Veure els pressupostos originals (en castellà)', leerEs: 'Llegir aquesta pàgina en castellà', enCastellano: '(en castellà)',
  },
  gl: {
    title: 'Orzamentos Xerais do Estado', description: 'En que se gasta o diñeiro público: os últimos Orzamentos Xerais do Estado aprobados, os de {anio}, por políticas de gasto e por ministerios, e os dos anos anteriores.',
    portada: 'Inicio', estas: 'Estás en', kicker: 'Orzamentos · Actualizado o {fecha}', h1: 'En que se gasta o diñeiro público',
    prorroga: '{anio} funciona cos orzamentos de {desde}, prorrogados por {n} ano', prorrogaNota: 'A última lei de orzamentos aprobada é a {ley}. A prórroga mantén os seus créditos, agás os de actuacións que remataban en {desde}, e publícase sen a Seguridade Social.', ordinal: ['', 'primeiro', 'segundo', 'terceiro', 'cuarto', 'quinto'],
    anios: 'Anos', aprobado: 'Aprobado', prorrogado: 'Prorrogado', sinSS: 'Sen Seguridade Social', conSS: 'Con Seguridade Social', noSePublica: 'Non se publica', prorrogaDe: 'Prórroga de {anio}',
    presupuestoDe: 'Orzamento de {anio}', prorrogadoK: ' · Prorrogado', millones: 'millóns de euros', mayor: 'A partida maior é {p}: {m} millóns, o {pct} do total. De cada 100 euros, {n} van aí.', porPersona: 'Repartido entre os {hab} millóns de habitantes, son <b>{e} € por persoa ao ano</b>, {mes} € ao mes.',
    alcance: 'Orzamento consolidado de gastos, capítulos 1 a 8 (sen amortización de débeda): Estado, organismos autónomos e resto de entidades con orzamento limitativo, e Seguridade Social (sección 60).', alcanceProrroga: 'Orzamento consolidado de gastos, capítulos 1 a 8 (sen amortización de débeda): Estado, organismos autónomos e resto de entidades con orzamento limitativo. A documentación da prórroga non inclúe a Seguridade Social.', sinSSNota: ' Sen a Seguridade Social suma {m} millóns: é a cifra que se compara cos anos prorrogados.', noCompara: ' Por iso non se compara cos {a} millóns da lei de {anio}, senón cos {b} que esa lei daba sen a Seguridade Social.', menos: ' A prórroga suma {m} millóns menos porque non arrastra os créditos de actuacións que remataban en {anio}, sobre todo dos fondos europeos de recuperación (artigo 38 da Lei xeral orzamentaria).',
    aria: 'Reparto do orzamento por áreas: {lista}.', toca: 'Toca ou pasa o cursor por un bloque para ver que é e canto supón.', tmFuente: 'Fonte: Secretaría de Estado de Orzamentos e Gastos, Ministerio de Facenda. Cada cor é unha área de gasto e cada bloque, unha política. O tamaño é proporcional ao diñeiro. Nos bloques onde non cabe o nome, sae ao pasar o cursor ou ao tocalos.', mEuros: '{m} millóns de euros', delTotal: 'o {pct} do total', de100: 'De cada 100 euros, {x}',
    c100H: 'De cada 100 euros, onde van', c100Lead: 'Se todo o orzamento fosen 100 euros, así se repartirían entre as grandes áreas e, dentro de cada unha, entre as súas políticas.', politica: 'Política de gasto', deCada100: 'De cada 100 euros',
    porQue: 'Por que a sanidade e a educación pesan tan pouco.', porQueTexto: 'Estas contas son as do Estado central, non as das comunidades autónomas nin as dos concellos. A sanidade e a educación páganas sobre todo as comunidades cos seus propios orzamentos; unha parte dese diñeiro chégalles desde aquí, dentro de «Transferencias a outras administracións públicas».',
    c100Fuente: 'Fonte: Secretaría de Estado de Orzamentos e Gastos, Ministerio de Facenda. Cada cifra é a parte desa política no total do orzamento de {anio}, posta sobre 100 euros.', sinSSAnio: ' Este ano non inclúe a Seguridade Social, e por iso non aparecen as pensións contributivas.',
    politicasH: 'As {n} políticas de gasto', deMayor: 'De maior a menor', conCambio: ', co cambio respecto a {anio}', thPolitica: 'Política', thBarras: 'Tamaño, en barras', thMillones: 'Millóns de €', thMillonesS: 'M€', thHab: '€ por habitante', th100: 'De cada 100 €', th100S: 'De 100 €', thCambio: 'Cambio desde', thCambioS: 'Desde', sinDato: 'Sen dato',
    progH: 'Os programas máis grandes', progNota: 'Os {n} programas con máis diñeiro dos {t} que ten o orzamento, co nome en castelán. O buscador con todos está na páxina en castelán.', progBtn: 'Buscar un programa (en castelán)', programa: 'Programa {c}', porHab: '{e} € por habitante', deCada100Corto: '{e} € de cada 100',
    minH: 'Quen o xestiona', minLead: 'O mesmo diñeiro, repartido por quen o administra: as {n} seccións do orzamento, cos nomes dos ministerios dese ano. Cada unha desprégase nos seus programas.', fuente: 'Fonte: Secretaría de Estado de Orzamentos e Gastos, Ministerio de Facenda.', originales: 'Ver os orzamentos orixinais (en castelán)', leerEs: 'Ler esta páxina en castelán', enCastellano: '(en castelán)',
  },
  eu: {
    title: 'Estatuko Aurrekontu Orokorrak', description: 'Zertan gastatzen den diru publikoa: onartutako azken Estatuko Aurrekontu Orokorrak ({anio}), gastu-politikaka eta ministerioka, eta aurreko urteetakoak.',
    portada: 'Hasiera', estas: 'Hemen zaude', kicker: 'Aurrekontuak · Eguneratua: {fecha}', h1: 'Zertan gastatzen den diru publikoa',
    prorroga: '{anio}: aurrekontu luzatuak ({desde}), {n} urtez', prorrogaNota: 'Onartutako azken aurrekontu-legea hau da: {ley}. Luzapenak haren kredituak mantentzen ditu, amaitzen ziren jarduketenak izan ezik ({desde}), eta Gizarte Segurantzarik gabe argitaratzen da.', ordinal: ['', 'lehen', 'bigarren', 'hirugarren', 'laugarren', 'bosgarren'],
    anios: 'Urteak', aprobado: 'Onartua', prorrogado: 'Luzatua', sinSS: 'Gizarte Segurantzarik gabe', conSS: 'Gizarte Segurantzarekin', noSePublica: 'Ez da argitaratzen', prorrogaDe: 'Luzapena: {anio}',
    presupuestoDe: 'Aurrekontua: {anio}', prorrogadoK: ' · Luzatua', millones: 'milioi euro', mayor: 'Partidarik handiena hau da: {p}. {m} milioi, guztizkoaren {pct}. 100 eurotik {n} hara doaz.', porPersona: '{hab} milioi biztanleren artean banatuta, <b>{e} € dira pertsonako urtean</b>, {mes} € hilean.',
    alcance: 'Gastuen aurrekontu bateratua, 1etik 8rako kapituluak (zorra amortizatu gabe): Estatua, erakunde autonomoak eta aurrekontu mugatzailea duten gainerako erakundeak, eta Gizarte Segurantza (60. atala).', alcanceProrroga: 'Gastuen aurrekontu bateratua, 1etik 8rako kapituluak (zorra amortizatu gabe): Estatua, erakunde autonomoak eta aurrekontu mugatzailea duten gainerako erakundeak. Luzapenaren dokumentazioak ez du Gizarte Segurantza barne hartzen.', sinSSNota: ' Gizarte Segurantzarik gabe {m} milioi dira: urte luzatuekin alderatzen den zifra da.', noCompara: ' Horregatik ez da alderatzen legearen {a} milioiekin ({anio}), lege horrek Gizarte Segurantzarik gabe ematen zituen {b} milioiekin baizik.', menos: ' Luzapenak {m} milioi gutxiago ditu, ez dituelako amaitzen ziren jarduketen kredituak eramaten ({anio}), batez ere berreskuratze-funts europarrenak (Aurrekontu Lege Orokorraren 38. artikulua).',
    aria: 'Aurrekontuaren banaketa arloka: {lista}.', toca: 'Ukitu bloke bat edo pasatu kurtsorea gainetik zer den eta zenbat den ikusteko.', tmFuente: 'Iturria: Aurrekontu eta Gastuetarako Estatu Idazkaritza, Ogasun Ministerioa. Kolore bakoitza gastu-arlo bat da, eta bloke bakoitza, politika bat. Tamaina diruarekiko proportzionala da. Izena kabitzen ez den blokeetan, kurtsorea pasatzean edo ukitzean agertzen da.', mEuros: '{m} milioi euro', delTotal: 'guztizkoaren {pct}', de100: '100 eurotik: {x}',
    c100H: '100 eurotik, nora doazen', c100Lead: 'Aurrekontu osoa 100 euro balitz, horrela banatuko litzateke arlo handien artean eta, bakoitzaren barruan, haren politiken artean.', politica: 'Gastu-politika', deCada100: '100 eurotik',
    porQue: 'Zergatik duten hain pisu txikia osasunak eta hezkuntzak.', porQueTexto: 'Kontu hauek Estatu zentralarenak dira, ez autonomia-erkidegoenak ezta udalenak ere. Osasuna eta hezkuntza batez ere erkidegoek ordaintzen dituzte beren aurrekontuekin; diru horren zati bat hemendik iristen zaie, «Beste administrazio publiko batzuei egindako transferentziak» atalaren barruan.',
    c100Fuente: 'Iturria: Aurrekontu eta Gastuetarako Estatu Idazkaritza, Ogasun Ministerioa. Zifra bakoitza politika horrek aurrekontu osoan duen zatia da ({anio}), 100 euroren gainean jarrita.', sinSSAnio: ' Urte honek ez du Gizarte Segurantza barne hartzen, eta horregatik ez dira agertzen kotizaziozko pentsioak.',
    politicasH: 'Gastu-politikak: {n}', deMayor: 'Handienetik txikienera', conCambio: ', aldaketarekin (erreferentzia: {anio})', thPolitica: 'Politika', thBarras: 'Tamaina, barretan', thMillones: 'Milioi €', thMillonesS: 'M€', thHab: '€ biztanleko', th100: '100 €-tik', th100S: '100 €-tik', thCambio: 'Aldaketa, urte honetatik:', thCambioS: 'Urtea:', sinDato: 'Daturik ez',
    progH: 'Programarik handienak', progNota: 'Diru gehien duten {n} programak, aurrekontuak dituen {t} programetatik, izena gaztelaniaz dutela. Guztiak dituen bilatzailea gaztelaniazko orrian dago.', progBtn: 'Bilatu programa bat (gaztelaniaz)', programa: '{c} programa', porHab: '{e} € biztanleko', deCada100Corto: '{e} € 100etik',
    minH: 'Nork kudeatzen duen', minLead: 'Diru bera, nork administratzen duen arabera banatuta: aurrekontuaren {n} atalak, urte hartako ministerioen izenekin. Bakoitza bere programetan zabaltzen da.', fuente: 'Iturria: Aurrekontu eta Gastuetarako Estatu Idazkaritza, Ogasun Ministerioa.', originales: 'Ikusi jatorrizko aurrekontuak (gaztelaniaz)', leerEs: 'Irakurri orri hau gaztelaniaz', enCastellano: '(gaztelaniaz)',
  },
};
