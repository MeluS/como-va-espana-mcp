// /gobierno/comunidades/ (quién gobierna en cada comunidad) en inglés, catalán, gallego y euskera. Traducción a mano de
// src/pages/gobierno/comunidades/index.astro. La fórmula de cada gobierno va por su texto en español
// (data/gobierno/ccaa.json): si cambia, la página la enseña en español (lang="es") y la prueba de traducciones avisa.
import type { Idioma } from '../unidades';
import { gobiernoHref } from './gobierno';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_COMUNIDADES: Cuatro = ['regions', 'comunitats', 'comunidades', 'erkidegoak'];
export const comunidadesHref = (l: Idioma) => `${gobiernoHref(l)}${RUTA_COMUNIDADES[K[l]]}/`;

/** Cada fórmula de gobierno: nombre y qué quiere decir. */
export const FORMULAS: Record<string, { name: Cuatro; what: Cuatro }> = {
  'mayoria-absoluta': { name: ['Absolute majority', 'Majoria absoluta', 'Maioría absoluta', 'Gehiengo osoa'], what: ['A single party has more than half the seats', 'Un sol partit té més de la meitat dels escons', 'Un só partido ten máis da metade dos escanos', 'Alderdi bakar batek eserlekuen erdia baino gehiago ditu'] },
  coalicion: { name: ['Coalition', 'Coalició', 'Coalición', 'Koalizioa'], what: ['Several parties share the regional ministries', 'Diversos partits es reparteixen les conselleries', 'Varios partidos repártense as consellerías', 'Hainbat alderdik banatzen dituzte sailak'] },
  acuerdo: { name: ['With agreed support', 'Amb suport pactat', 'Con apoio pactado', 'Adostutako babesarekin'], what: ['One party governs with the agreed support of another that does not join the government', 'Governa un partit amb el suport acordat d\'un altre que no entra al govern', 'Goberna un partido co apoio acordado doutro que non entra no goberno', 'Alderdi batek gobernatzen du, gobernuan sartzen ez den beste baten babes adostuarekin'] },
  minoria: { name: ['Minority', 'En minoria', 'En minoría', 'Gutxiengoan'], what: ['Governs without a majority and negotiates each vote', 'Governa sense majoria i negocia cada votació', 'Goberna sen maioría e negocia cada votación', 'Gehiengorik gabe gobernatzen du eta bozketa bakoitza negoziatzen du'] },
};

/** La fórmula de cada gobierno, por su texto en español. */
export const FORMULA_TEXTO: Record<string, Cuatro> = {
  'Investido el 2 de julio de 2026 con los votos de PP y Vox, tras las elecciones de mayo de 2026. Gobierno de coalición: Vox ocupa una vicepresidencia.': [
    'Sworn in on 2 July 2026 with the votes of PP and Vox, after the May 2026 election. Coalition government: Vox holds a vice-presidency.',
    'Investit el 2 de juliol de 2026 amb els vots del PP i Vox, després de les eleccions de maig de 2026. Govern de coalició: Vox ocupa una vicepresidència.',
    'Investido o 2 de xullo de 2026 cos votos do PP e Vox, tras as eleccións de maio de 2026. Goberno de coalición: Vox ocupa unha vicepresidencia.',
    '2026ko uztailaren 2an inbestitua, PPren eta Voxen botoekin, 2026ko maiatzeko hauteskundeen ondoren. Koalizio-gobernua: Voxek presidenteordetza bat du.',
  ],
  'Coalición de PP y Vox tras las elecciones de febrero de 2026.': [
    'PP and Vox coalition after the February 2026 election.', 'Coalició del PP i Vox després de les eleccions de febrer de 2026.', 'Coalición do PP e Vox tras as eleccións de febreiro de 2026.', 'PPren eta Voxen koalizioa, 2026ko otsaileko hauteskundeen ondoren.',
  ],
  'Coalición del PSOE con IU-Convocatoria por Asturies.': [
    'PSOE coalition with IU-Convocatoria por Asturies.', 'Coalició del PSOE amb IU-Convocatoria por Asturies.', 'Coalición do PSOE con IU-Convocatoria por Asturies.', 'PSOEren koalizioa IU-Convocatoria por Asturiesekin.',
  ],
  'PP en minoría, investida con el apoyo de Vox.': [
    'PP in minority, sworn in with the support of Vox.', 'PP en minoria, investida amb el suport de Vox.', 'PP en minoría, investida co apoio de Vox.', 'PP gutxiengoan, Voxen babesarekin inbestitua.',
  ],
  'Coalición de Coalición Canaria y PP.': [
    'Coalition of Coalición Canaria and PP.', 'Coalició de Coalición Canaria i el PP.', 'Coalición de Coalición Canaria e PP.', 'Coalición Canariaren eta PPren koalizioa.',
  ],
  'PP en minoría.': ['PP in minority.', 'PP en minoria.', 'PP en minoría.', 'PP gutxiengoan.'],
  'Coalición de PP y Vox tras las elecciones de marzo de 2026.': [
    'PP and Vox coalition after the March 2026 election.', 'Coalició del PP i Vox després de les eleccions de març de 2026.', 'Coalición do PP e Vox tras as eleccións de marzo de 2026.', 'PPren eta Voxen koalizioa, 2026ko martxoko hauteskundeen ondoren.',
  ],
  'PSOE con mayoría absoluta.': ['PSOE with an absolute majority.', 'PSOE amb majoria absoluta.', 'PSOE con maioría absoluta.', 'PSOE gehiengo osoarekin.'],
  'PSC en minoría, investido con los votos de ERC y Comuns.': [
    'PSC in minority, sworn in with the votes of ERC and Comuns.', 'PSC en minoria, investit amb els vots d\'ERC i els Comuns.', 'PSC en minoría, investido cos votos de ERC e Comuns.', 'PSC gutxiengoan, ERCren eta Comunsen botoekin inbestitua.',
  ],
  'PP en minoría, con el apoyo parlamentario de Vox.': [
    'PP in minority, with the parliamentary support of Vox.', 'PP en minoria, amb el suport parlamentari de Vox.', 'PP en minoría, co apoio parlamentario de Vox.', 'PP gutxiengoan, Voxen babes parlamentarioarekin.',
  ],
  'Investida de nuevo en abril de 2026 tras un acuerdo con Vox, después de las elecciones de diciembre de 2025. Gobierno de coalición: Vox ocupa una vicepresidencia y la Consejería de Agricultura.': [
    'Sworn in again in April 2026 after an agreement with Vox, following the December 2025 election. Coalition government: Vox holds a vice-presidency and the regional Ministry of Agriculture.',
    'Investida de nou l\'abril de 2026 després d\'un acord amb Vox, després de les eleccions de desembre de 2025. Govern de coalició: Vox ocupa una vicepresidència i la Conselleria d\'Agricultura.',
    'Investida de novo en abril de 2026 tras un acordo con Vox, despois das eleccións de decembro de 2025. Goberno de coalición: Vox ocupa unha vicepresidencia e a Consellería de Agricultura.',
    'Berriro inbestitua 2026ko apirilean, Voxekin akordio bat egin ondoren, 2025eko abenduko hauteskundeen ostean. Koalizio-gobernua: Voxek presidenteordetza bat eta Nekazaritza Saila ditu.',
  ],
  'PP con mayoría absoluta.': ['PP with an absolute majority.', 'PP amb majoria absoluta.', 'PP con maioría absoluta.', 'PP gehiengo osoarekin.'],
  'PP en minoría desde la salida de Vox del Gobierno en 2024.': [
    'PP in minority since Vox left the government in 2024.', 'PP en minoria des de la sortida de Vox del Govern el 2024.', 'PP en minoría desde a saída de Vox do Goberno en 2024.', 'PP gutxiengoan, Vox 2024an Gobernutik atera zenetik.',
  ],
  'Coalición del PSN con Geroa Bai y Contigo Navarra.': [
    'PSN coalition with Geroa Bai and Contigo Navarra.', 'Coalició del PSN amb Geroa Bai i Contigo Navarra.', 'Coalición do PSN con Geroa Bai e Contigo Navarra.', 'PSNren koalizioa Geroa Bai eta Contigo Navarrarekin.',
  ],
  'Coalición de PNV y PSE-EE.': ['PNV and PSE-EE coalition.', 'Coalició del PNB i el PSE-EE.', 'Coalición do PNV e o PSE-EE.', 'EAJ-PNVren eta PSE-EEren koalizioa.'],
};
export const formulaTexto = (l: Idioma, es: string) => FORMULA_TEXTO[es]?.[K[l]] ?? null;

export type TextosComunidades = {
  title: string; description: string; inicio: string; gobierno: string; miga: string; kicker: string; h1: string; lead: string;
  reparto: string; tiempo: string; fichas: string; repartoK: string; repartoH: string; repartoNota: string; fuente: string;
  tiempoH: string; tiempoNota: string; tiempoFuente: string; meses: string; mes: string; anos: string;
  fichasH: string; gobiernos: string; pendientes1: string; pendientesN: string; todas: string; pendiente: string;
  enGobierno: string; toma: string; ultimas: string; resultado: string; proximas: string; verDatos: string; web: string;
  proximasCon: string; pie: string; filtrado1: string; filtradoN: string;
};

export const COMUNIDADES_UI: Record<Idioma, TextosComunidades> = {
  en: {
    title: 'Who governs each region', description: 'The president, the party and the type of government of the {n} autonomous communities and cities, with the date of the last election.',
    inicio: 'Home', gobierno: 'Government and politics', miga: 'Regions', kicker: '17 autonomous communities and 2 autonomous cities · checked on {fecha}',
    h1: 'The {p} holds the presidency of <span class="hl">{n}</span> of the {total} regional governments', lead: 'Who presides over each region, with which parties they govern and since when.',
    reparto: 'Share by party', tiempo: 'Who has been in office longest', fichas: 'Region by region',
    repartoK: 'Share', repartoH: 'How many each party presides', repartoNota: 'The party counted is that of the president. Regional branches are grouped with their national party, except the PSC.', fuente: 'Source: {s}.',
    tiempoH: 'Who has been in office longest', tiempoNota: 'Years since each president first took office, as of {fecha}.', tiempoFuente: 'Source: {s}. Own calculation from the date of taking office.',
    meses: '{n} months', mes: '1 month', anos: '{n} years',
    fichasH: 'Region by region', gobiernos: '{n} governments.', pendientes1: '1 page has the type of government still to be checked and says so.', pendientesN: '{n} pages have the type of government still to be checked and say so.', todas: 'All', pendiente: 'To be checked',
    enGobierno: 'In government', toma: 'Took office', ultimas: 'Last election', resultado: 'result', proximas: 'Next', verDatos: 'See its data', web: 'Government website',
    proximasCon: 'Next elections with a date: {x}.', pie: 'Source: {s}. Checked on {fecha}. Parties are not shown in their colours so as not to give more weight to any of them.',
    filtrado1: '1 government: {k}.', filtradoN: '{n} governments: {k}.',
  },
  ca: {
    title: 'Qui governa a cada comunitat', description: 'El president, el partit i la fórmula de govern de les {n} comunitats i ciutats autònomes, amb la data de les últimes eleccions.',
    inicio: 'Inici', gobierno: 'Govern i política', miga: 'Comunitats', kicker: '17 comunitats i 2 ciutats autònomes · revisat el {fecha}',
    h1: 'El {p} presideix <span class="hl">{n}</span> dels {total} governs autonòmics', lead: 'Qui presideix cada comunitat, amb quins partits governa i des de quan.',
    reparto: 'Repartiment per partit', tiempo: 'Qui fa més temps que és al càrrec', fichas: 'Comunitat per comunitat',
    repartoK: 'Repartiment', repartoH: 'Quantes en presideix cada partit', repartoNota: 'Es compta el partit del president o presidenta. Les federacions s\'agrupen amb el seu partit estatal, excepte el PSC.', fuente: 'Font: {s}.',
    tiempoH: 'Qui fa més temps que és al càrrec', tiempoNota: 'Anys des que cada president va prendre possessió per primera vegada, a {fecha}.', tiempoFuente: 'Font: {s}. Càlcul propi a partir de la data de presa de possessió.',
    meses: '{n} mesos', mes: '1 mes', anos: '{n} anys',
    fichasH: 'Comunitat per comunitat', gobiernos: '{n} governs.', pendientes1: '1 fitxa té la fórmula de govern pendent de contrastar i ho indica.', pendientesN: '{n} fitxes tenen la fórmula de govern pendent de contrastar i ho indiquen.', todas: 'Totes', pendiente: 'Pendent de contrastar',
    enGobierno: 'Al govern', toma: 'Presa de possessió', ultimas: 'Últimes eleccions', resultado: 'resultat', proximas: 'Properes', verDatos: 'Veure\'n les dades', web: 'Web del govern',
    proximasCon: 'Properes eleccions amb data: {x}.', pie: 'Font: {s}. Revisat el {fecha}. Els partits no porten el seu color per no donar més pes a cap.',
    filtrado1: '1 govern: {k}.', filtradoN: '{n} governs: {k}.',
  },
  gl: {
    title: 'Quen goberna en cada comunidade', description: 'O presidente, o partido e a fórmula de goberno das {n} comunidades e cidades autónomas, coa data das últimas eleccións.',
    inicio: 'Inicio', gobierno: 'Goberno e política', miga: 'Comunidades', kicker: '17 comunidades e 2 cidades autónomas · revisado o {fecha}',
    h1: 'O {p} preside <span class="hl">{n}</span> dos {total} gobernos autonómicos', lead: 'Quen preside cada comunidade, con que partidos goberna e desde cando.',
    reparto: 'Reparto por partido', tiempo: 'Quen leva máis tempo no cargo', fichas: 'Comunidade a comunidade',
    repartoK: 'Reparto', repartoH: 'Cantas preside cada partido', repartoNota: 'Cóntase o partido do presidente ou presidenta. As federacións agrúpanse co seu partido estatal, agás o PSC.', fuente: 'Fonte: {s}.',
    tiempoH: 'Quen leva máis tempo no cargo', tiempoNota: 'Anos desde que cada presidente tomou posesión por primeira vez, a {fecha}.', tiempoFuente: 'Fonte: {s}. Cálculo propio a partir da data de toma de posesión.',
    meses: '{n} meses', mes: '1 mes', anos: '{n} anos',
    fichasH: 'Comunidade a comunidade', gobiernos: '{n} gobernos.', pendientes1: '1 ficha ten a fórmula de goberno pendente de contrastar e indícao.', pendientesN: '{n} fichas teñen a fórmula de goberno pendente de contrastar e indícano.', todas: 'Todas', pendiente: 'Pendente de contrastar',
    enGobierno: 'No goberno', toma: 'Toma de posesión', ultimas: 'Últimas eleccións', resultado: 'resultado', proximas: 'Próximas', verDatos: 'Ver os seus datos', web: 'Web do goberno',
    proximasCon: 'Próximas eleccións con data: {x}.', pie: 'Fonte: {s}. Revisado o {fecha}. Os partidos non levan a súa cor para non lle dar máis peso a ningún.',
    filtrado1: '1 goberno: {k}.', filtradoN: '{n} gobernos: {k}.',
  },
  eu: {
    title: 'Nork gobernatzen duen erkidego bakoitzean', description: '{n} erkidego eta hiri autonomoen presidentea, alderdia eta gobernu-formula, azken hauteskundeen datarekin.',
    inicio: 'Hasiera', gobierno: 'Gobernua eta politika', miga: 'Erkidegoak', kicker: '17 erkidego eta 2 hiri autonomo · berrikusia: {fecha}',
    h1: '{p} alderdiak <span class="hl">{n}</span> erkidego-gobernu ditu, guztira {total} daude', lead: 'Nork du erkidego bakoitzeko presidentetza, zer alderdirekin gobernatzen duen eta noiztik.',
    reparto: 'Banaketa alderdika', tiempo: 'Nork daraman denbora gehien karguan', fichas: 'Erkidegoz erkidego',
    repartoK: 'Banaketa', repartoH: 'Zenbat presidentetza dituen alderdi bakoitzak', repartoNota: 'Presidentearen alderdia zenbatzen da. Federazioak beren estatuko alderdiarekin batera zenbatzen dira, PSC izan ezik.', fuente: 'Iturria: {s}.',
    tiempoH: 'Nork daraman denbora gehien karguan', tiempoNota: 'Presidente bakoitzak lehen aldiz kargua hartu zuenetik igarotako urteak, data honetara: {fecha}.', tiempoFuente: 'Iturria: {s}. Kalkulu propioa, kargu-hartzearen datatik abiatuta.',
    meses: '{n} hilabete', mes: 'hilabete 1', anos: '{n} urte',
    fichasH: 'Erkidegoz erkidego', gobiernos: '{n} gobernu.', pendientes1: 'Fitxa batek gobernu-formula egiaztatzeko dauka, eta hala adierazten du.', pendientesN: '{n} fitxak gobernu-formula egiaztatzeko daukate, eta hala adierazten dute.', todas: 'Guztiak', pendiente: 'Egiaztatzeko',
    enGobierno: 'Gobernuan', toma: 'Kargu-hartzea', ultimas: 'Azken hauteskundeak', resultado: 'emaitza', proximas: 'Hurrengoak', verDatos: 'Ikusi bere datuak', web: 'Gobernuaren webgunea',
    proximasCon: 'Data duten hurrengo hauteskundeak: {x}.', pie: 'Iturria: {s}. Berrikusia: {fecha}. Alderdiek ez dute beren kolorea, bati ere pisu handiagoa ez emateko.',
    filtrado1: 'Gobernu 1: {k}.', filtradoN: '{n} gobernu: {k}.',
  },
};

/** La fuente de la página, por su texto en español. */
export const FUENTE_CCAA: Record<string, Cuatro> = {
  'Elaboración propia a partir de las webs de los gobiernos autonómicos y del BOE': [
    'Own compilation from the websites of the regional governments and the BOE', 'Elaboració pròpia a partir dels webs dels governs autonòmics i del BOE', 'Elaboración propia a partir das webs dos gobernos autonómicos e do BOE', 'Elaborazio propioa, erkidegoetako gobernuen webguneetatik eta BOEtik abiatuta',
  ],
};
export const fuenteCcaa = (l: Idioma, es: string) => FUENTE_CCAA[es]?.[K[l]] ?? es;
