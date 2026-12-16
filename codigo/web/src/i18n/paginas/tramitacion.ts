// «Qué pasó con las leyes propuestas» (/leyes/tramitacion/) en castellano, inglés, catalán, gallego y euskera. Lo usa
// components/leyes/Tramitacion.astro, que pinta las cinco lenguas (en castellano sale como siempre). El título de cada
// iniciativa, quién la firma y las fases del Congreso van en castellano (como las leyes: decisión del 15-12-2026); los
// estados, resultados y tipos de autor van traducidos. Traducción hecha a mano. «{x}» se rellena con la cifra ya escrita.
import type { Idioma } from '../unidades';
import { leyesHref } from './leyes';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_TRAMITACION: Cuatro = ['bills', 'tramitacio', 'tramitacion', 'izapidetzea'];
export const tramitacionHref = (l: Idioma | 'es') => (l === 'es' ? '/leyes/tramitacion/' : `${leyesHref(l)}${RUTA_TRAMITACION[K[l]]}/`);

/** Lo que usa la lista de iniciativas (página y navegador). */
export type TextosIniciativa = {
  kinds: [string, string]; status: Record<string, string>; resultados: Record<string, string>;
  llego: string; aprobacion: string; cierre: string; ficha: string; meses: string[]; ymd?: boolean;
  /** Frases del buscador. */
  encontradas1: string; encontradasN: string; seMuestran: string; recientes: string; ninguna: string; error: string;
};

export type TextosTramitacion = {
  title: string; description: string; sinDatosH: string; sinDatos: string; ruta: [string, string, string]; rutaAria: string;
  kicker: string; h1: string; lead: string; pills: [string, string, string, string];
  aprobadas: string; deTotal: string; delGobierno: string; delResto: string; caducadas: string; caducadasP: string; duracion: string; meses: string; mediana: string;
  enTram: string; disueltas: string; abiertas: string;
  resH2: string; resNota: string; tipos: [string, string]; quien: [string, string]; aprobadasDe: string; glosario: string; fuente: string; verFuente: string;
  autH2: string; autNota: string; caption: string; cols: [string, string, string, string, string, string, string, string]; autFuente: string;
  autores: Record<string, string>; grupo: string;
  cadKicker: string; cadH2: string; cadLead: string; cadFuente: string; fases: Record<string, string>;
  todasH2: string; todasNota: string; srBuscar: string; placeholder: string; srFinal: string; cualquier: string; filtros: [string, string, string]; verMas: string; todasFuente: string;
  lista: TextosIniciativa;
};

const ES_LISTA: TextosIniciativa = {
  kinds: ['Proyecto de ley del Gobierno', 'Proposición de ley'],
  status: { aprobada: 'Aprobada', rechazada: 'Rechazada', retirada: 'Retirada', caducada: 'Caducada', decaida: 'Decaída', inadmitida: 'No admitida', cerrada: 'Pasa al próximo Congreso', subsumida: 'Unida a otra iniciativa' },
  resultados: {}, llego: 'Llegó hasta: {x}', aprobacion: 'Aprobación: {x}', cierre: 'Cierre: {x}', ficha: 'Ficha en el Congreso',
  meses: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  encontradas1: '{n} iniciativa encontrada', encontradasN: '{n} iniciativas encontradas', seMuestran: ', se muestran las {n} más recientes', recientes: 'Las {n} más recientes de {t}. Escribe para buscar entre todas.',
  ninguna: 'No hay ninguna iniciativa con esas palabras.', error: 'No se ha podido cargar la lista completa. Vuelve a intentarlo.',
};

export const TRAMITACION_UI: Record<Idioma | 'es', TextosTramitacion> = {
  es: {
    title: 'Qué pasó con las leyes propuestas', description: 'Las {n} iniciativas de ley presentadas en el Congreso en la {leg} legislatura: cuántas se aprobaron, quién las propuso y dónde se quedaron las demás.',
    sinDatosH: 'Leyes en tramitación', sinDatos: 'Esta página todavía no tiene datos.', ruta: ['Portada', 'Leyes', 'Qué pasó con las propuestas'], rutaAria: 'Ruta',
    kicker: 'Congreso de los Diputados · {leg} legislatura ({a})', h1: 'De cada 100 leyes propuestas se aprobaron {x}',
    lead: 'Entre el {a} y el {b} se presentaron en el Congreso {n} iniciativas de ley. Esto es lo que pasó con cada una.',
    pills: ['Cómo acabaron', 'Quién las propuso', 'Dónde se quedaron', 'Buscar una iniciativa'],
    aprobadas: 'Aprobadas', deTotal: 'de {n}', delGobierno: '{n} del Gobierno', delResto: '{n} del resto', caducadas: 'Caducadas', caducadasP: 'Se quedaron sin votar al acabar la legislatura',
    duracion: 'Duración de los expedientes aprobados', meses: 'meses', mediana: 'Mediana, de la presentación al cierre administrativo',
    enTram: 'En tramitación ahora', disueltas: 'Las Cortes están disueltas', abiertas: 'Iniciativas abiertas',
    resH2: 'Cómo acabaron', resNota: 'Una ley puede nacer de dos maneras. Los proyectos de ley los presenta el Gobierno. Las proposiciones de ley las presentan los grupos del Congreso, el Senado, los parlamentos autonómicos o los ciudadanos con firmas, y el Pleno decide primero si las estudia.',
    tipos: ['Proyectos de ley', 'Proposiciones de ley'], quien: ['Los presenta el Gobierno', 'Las presentan los grupos, el Senado, los parlamentos autonómicos o los ciudadanos'],
    aprobadasDe: 'aprobadas · {a} de {t}', glosario: 'Caducada: no llegó a votarse antes de que acabara la legislatura. Decaída: dejó de tener sentido, por ejemplo porque ya se aprobó otra igual. Retirada: quien la presentó la quitó.',
    fuente: 'Fuente: {f}.', verFuente: 'Ver la fuente',
    autH2: 'Quién las propuso y cuántas salieron', autNota: 'Cada iniciativa, según quién la presentó. Los grupos son los de la {leg} legislatura.', caption: 'Iniciativas de ley presentadas y aprobadas según quién las propuso',
    cols: ['Quién', 'Presentadas, en barras', 'Presentadas', 'Aprobadas', 'Rechazadas', 'Retiradas', 'Caducadas', 'Otro final'], autFuente: 'Fuente: {f}. Cálculo propio. El Grupo Mixto reúne a partidos distintos.',
    autores: {}, grupo: 'Grupo {x}',
    cadKicker: 'Las {n} que caducaron', cadH2: 'Dónde se quedaron', cadLead: 'Cuando se disuelven las Cortes, todo lo que no se ha votado se pierde y hay que volver a presentarlo.', cadFuente: 'Fuente: {f}. Última fase registrada de cada iniciativa.', fases: {},
    todasH2: 'Todas las iniciativas', todasNota: 'Las {n} más recientes. Escribe para buscar entre las {t}.', srBuscar: 'Buscar una iniciativa de ley', placeholder: 'Buscar: vivienda, familias, energía…', srFinal: 'Cómo acabó', cualquier: 'Cualquier final',
    filtros: ['Todas', 'Del Gobierno', 'Del resto'], verMas: 'Ver más iniciativas', todasFuente: 'Fuente: {f}, con los ficheros publicados el {d}.',
    lista: ES_LISTA,
  },
  en: {
    title: 'What happened to the proposed laws', description: 'The {n} bills introduced in the Congress of Deputies in the {leg} legislature: how many were passed, who proposed them and where the rest stalled.',
    sinDatosH: 'Bills going through Parliament', sinDatos: 'This page has no data yet.', ruta: ['Home', 'Laws', 'What happened to the proposals'], rutaAria: 'Breadcrumb',
    kicker: 'Congress of Deputies · {leg} legislature ({a})', h1: 'Of every 100 proposed laws, {x} were passed',
    lead: 'Between {a} and {b}, {n} bills were introduced in the Congress of Deputies. This is what happened to each of them.',
    pills: ['How they ended', 'Who proposed them', 'Where they stalled', 'Search for a bill'],
    aprobadas: 'Passed', deTotal: 'of {n}', delGobierno: '{n} from the Government', delResto: '{n} from the rest', caducadas: 'Lapsed', caducadasP: 'Left without a vote when the legislature ended',
    duracion: 'Length of the files of passed bills', meses: 'months', mediana: 'Median, from introduction to administrative closure',
    enTram: 'Going through Parliament now', disueltas: 'Parliament is dissolved', abiertas: 'Open bills',
    resH2: 'How they ended', resNota: 'A law can start in two ways. Government bills (proyectos de ley) are introduced by the Government. Private members\' bills (proposiciones de ley) are introduced by the groups in Congress, the Senate, the regional parliaments or citizens with signatures, and the plenary first decides whether to consider them.',
    tipos: ['Government bills', 'Private members\' bills'], quien: ['Introduced by the Government', 'Introduced by the groups, the Senate, the regional parliaments or citizens'],
    aprobadasDe: 'passed · {a} of {t}', glosario: 'Lapsed: it was not voted on before the legislature ended. Dropped: it no longer made sense, for example because an identical one had already been passed. Withdrawn: whoever introduced it took it back.',
    fuente: 'Source: {f}.', verFuente: 'See the source',
    autH2: 'Who proposed them and how many got through', autNota: 'Each bill, by who introduced it. The groups are those of the {leg} legislature.', caption: 'Bills introduced and passed by who proposed them',
    cols: ['Who', 'Introduced, as bars', 'Introduced', 'Passed', 'Rejected', 'Withdrawn', 'Lapsed', 'Other ending'], autFuente: 'Source: {f}. Our own calculation. The Mixed Group brings together different parties.',
    autores: { Gobierno: 'Government', Senado: 'Senate', 'Parlamentos autonómicos': 'Regional parliaments', 'Diputados a título individual': 'Individual deputies', 'Varios grupos juntos': 'Several groups together', 'Una comisión del Congreso': 'A committee of Congress' }, grupo: '{x} Group',
    cadKicker: 'The {n} that lapsed', cadH2: 'Where they stalled', cadLead: 'When Parliament is dissolved, everything that has not been voted on is lost and has to be introduced again.', cadFuente: 'Source: {f}. Last recorded stage of each bill.',
    fases: { 'Sin empezar a tramitarse': 'Not yet under way', 'Pendientes de que el Pleno decidiera si las estudiaba': 'Waiting for the plenary to decide whether to consider them', 'A la espera de la respuesta del Gobierno': 'Waiting for the Government\'s reply', 'De vuelta del Senado, pendientes del Pleno': 'Back from the Senate, waiting for the plenary', 'En el Senado': 'In the Senate', 'En una comisión del Congreso': 'In a committee of Congress', 'En el Pleno del Congreso': 'In the plenary of Congress', 'En otra fase': 'At another stage' },
    todasH2: 'All the bills', todasNota: 'The {n} most recent. Type to search among all {t}.', srBuscar: 'Search for a bill', placeholder: 'Search (in Spanish): vivienda, familias, energía…', srFinal: 'How it ended', cualquier: 'Any ending',
    filtros: ['All', 'From the Government', 'From the rest'], verMas: 'See more bills', todasFuente: 'Source: {f}, with the files published on {d}.',
    lista: {
      kinds: ['Government bill', 'Private member\'s bill'],
      status: { aprobada: 'Passed', rechazada: 'Rejected', retirada: 'Withdrawn', caducada: 'Lapsed', decaida: 'Dropped', inadmitida: 'Not admitted', cerrada: 'Carried over to the next Congress', subsumida: 'Merged into another bill' },
      resultados: { 'Aprobado con modificaciones': 'Passed with amendments', 'Aprobado sin modificaciones': 'Passed without amendments', 'Trasladado al próximo Congreso': 'Carried over to the next Congress', 'Inadmitido a trámite con requerimiento de aclaración': 'Not admitted, with a request for clarification', 'Inadmitido a trámite en términos absolutos': 'Not admitted at all', 'Subsumido en otra iniciativa': 'Merged into another bill', 'Caducado sin calificación previa': 'Lapsed before being assessed' },
      llego: 'Got as far as: {x}', aprobacion: 'Passed: {x}', cierre: 'Closed: {x}', ficha: 'Page on the Congress website',
      meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      encontradas1: '{n} bill found', encontradasN: '{n} bills found', seMuestran: ', showing the {n} most recent', recientes: 'The {n} most recent of {t}. Type to search among all of them.',
      ninguna: 'No bill has those words.', error: 'The full list could not be loaded. Try again.',
    },
  },
  ca: {
    title: 'Què va passar amb les lleis proposades', description: 'Les {n} iniciatives de llei presentades al Congrés en la {leg} legislatura: quantes es van aprovar, qui les va proposar i on es van quedar les altres.',
    sinDatosH: 'Lleis en tramitació', sinDatos: 'Aquesta pàgina encara no té dades.', ruta: ['Portada', 'Lleis', 'Què va passar amb les propostes'], rutaAria: 'Ruta',
    kicker: 'Congrés dels Diputats · {leg} legislatura ({a})', h1: 'De cada 100 lleis proposades se\'n van aprovar {x}',
    lead: 'Entre el {a} i el {b} es van presentar al Congrés {n} iniciatives de llei. Això és el que va passar amb cadascuna.',
    pills: ['Com van acabar', 'Qui les va proposar', 'On es van quedar', 'Cercar una iniciativa'],
    aprobadas: 'Aprovades', deTotal: 'de {n}', delGobierno: '{n} del Govern', delResto: '{n} de la resta', caducadas: 'Caducades', caducadasP: 'Es van quedar sense votar en acabar la legislatura',
    duracion: 'Durada dels expedients aprovats', meses: 'mesos', mediana: 'Mediana, de la presentació al tancament administratiu',
    enTram: 'En tramitació ara', disueltas: 'Les Corts estan dissoltes', abiertas: 'Iniciatives obertes',
    resH2: 'Com van acabar', resNota: 'Una llei pot néixer de dues maneres. Els projectes de llei els presenta el Govern. Les proposicions de llei les presenten els grups del Congrés, el Senat, els parlaments autonòmics o els ciutadans amb signatures, i el Ple decideix primer si les estudia.',
    tipos: ['Projectes de llei', 'Proposicions de llei'], quien: ['Els presenta el Govern', 'Les presenten els grups, el Senat, els parlaments autonòmics o els ciutadans'],
    aprobadasDe: 'aprovades · {a} de {t}', glosario: 'Caducada: no es va arribar a votar abans que acabés la legislatura. Decaiguda: va deixar de tenir sentit, per exemple perquè ja se n\'havia aprovat una d\'igual. Retirada: qui la va presentar la va retirar.',
    fuente: 'Font: {f}.', verFuente: 'Veure la font',
    autH2: 'Qui les va proposar i quantes van sortir', autNota: 'Cada iniciativa, segons qui la va presentar. Els grups són els de la {leg} legislatura.', caption: 'Iniciatives de llei presentades i aprovades segons qui les va proposar',
    cols: ['Qui', 'Presentades, en barres', 'Presentades', 'Aprovades', 'Rebutjades', 'Retirades', 'Caducades', 'Un altre final'], autFuente: 'Font: {f}. Càlcul propi. El Grup Mixt reuneix partits diferents.',
    autores: { Gobierno: 'Govern', Senado: 'Senat', 'Parlamentos autonómicos': 'Parlaments autonòmics', 'Diputados a título individual': 'Diputats a títol individual', 'Varios grupos juntos': 'Diversos grups junts', 'Una comisión del Congreso': 'Una comissió del Congrés' }, grupo: 'Grup {x}',
    cadKicker: 'Les {n} que van caducar', cadH2: 'On es van quedar', cadLead: 'Quan es dissolen les Corts, tot el que no s\'ha votat es perd i s\'ha de tornar a presentar.', cadFuente: 'Font: {f}. Última fase registrada de cada iniciativa.',
    fases: { 'Sin empezar a tramitarse': 'Sense començar a tramitar-se', 'Pendientes de que el Pleno decidiera si las estudiaba': 'Pendents que el Ple decidís si les estudiava', 'A la espera de la respuesta del Gobierno': 'A l\'espera de la resposta del Govern', 'De vuelta del Senado, pendientes del Pleno': 'De tornada del Senat, pendents del Ple', 'En el Senado': 'Al Senat', 'En una comisión del Congreso': 'En una comissió del Congrés', 'En el Pleno del Congreso': 'Al Ple del Congrés', 'En otra fase': 'En una altra fase' },
    todasH2: 'Totes les iniciatives', todasNota: 'Les {n} més recents. Escriu per cercar entre les {t}.', srBuscar: 'Cercar una iniciativa de llei', placeholder: 'Cerca (en castellà): vivienda, familias, energía…', srFinal: 'Com va acabar', cualquier: 'Qualsevol final',
    filtros: ['Totes', 'Del Govern', 'De la resta'], verMas: 'Veure més iniciatives', todasFuente: 'Font: {f}, amb els fitxers publicats el {d}.',
    lista: {
      kinds: ['Projecte de llei del Govern', 'Proposició de llei'],
      status: { aprobada: 'Aprovada', rechazada: 'Rebutjada', retirada: 'Retirada', caducada: 'Caducada', decaida: 'Decaiguda', inadmitida: 'No admesa', cerrada: 'Passa al pròxim Congrés', subsumida: 'Unida a una altra iniciativa' },
      resultados: { 'Aprobado con modificaciones': 'Aprovada amb modificacions', 'Aprobado sin modificaciones': 'Aprovada sense modificacions', 'Trasladado al próximo Congreso': 'Traslladada al pròxim Congrés', 'Inadmitido a trámite con requerimiento de aclaración': 'No admesa a tràmit, amb requeriment d\'aclariment', 'Inadmitido a trámite en términos absolutos': 'No admesa a tràmit en termes absoluts', 'Subsumido en otra iniciativa': 'Integrada en una altra iniciativa', 'Caducado sin calificación previa': 'Caducada sense qualificació prèvia' },
      llego: 'Va arribar fins a: {x}', aprobacion: 'Aprovació: {x}', cierre: 'Tancament: {x}', ficha: 'Fitxa al Congrés',
      meses: ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.'],
      encontradas1: '{n} iniciativa trobada', encontradasN: '{n} iniciatives trobades', seMuestran: ', es mostren les {n} més recents', recientes: 'Les {n} més recents de {t}. Escriu per cercar entre totes.',
      ninguna: 'No hi ha cap iniciativa amb aquestes paraules.', error: 'No s\'ha pogut carregar la llista completa. Torna-ho a provar.',
    },
  },
  gl: {
    title: 'Que pasou coas leis propostas', description: 'As {n} iniciativas de lei presentadas no Congreso na {leg} lexislatura: cantas se aprobaron, quen as propuxo e onde quedaron as demais.',
    sinDatosH: 'Leis en tramitación', sinDatos: 'Esta páxina aínda non ten datos.', ruta: ['Portada', 'Leis', 'Que pasou coas propostas'], rutaAria: 'Ruta',
    kicker: 'Congreso dos Deputados · {leg} lexislatura ({a})', h1: 'De cada 100 leis propostas aprobáronse {x}',
    lead: 'Entre o {a} e o {b} presentáronse no Congreso {n} iniciativas de lei. Isto é o que pasou con cada unha.',
    pills: ['Como remataron', 'Quen as propuxo', 'Onde quedaron', 'Buscar unha iniciativa'],
    aprobadas: 'Aprobadas', deTotal: 'de {n}', delGobierno: '{n} do Goberno', delResto: '{n} do resto', caducadas: 'Caducadas', caducadasP: 'Quedaron sen votar ao rematar a lexislatura',
    duracion: 'Duración dos expedientes aprobados', meses: 'meses', mediana: 'Mediana, da presentación ao peche administrativo',
    enTram: 'En tramitación agora', disueltas: 'As Cortes están disoltas', abiertas: 'Iniciativas abertas',
    resH2: 'Como remataron', resNota: 'Unha lei pode nacer de dúas maneiras. Os proxectos de lei preséntaos o Goberno. As proposicións de lei preséntanas os grupos do Congreso, o Senado, os parlamentos autonómicos ou os cidadáns con sinaturas, e o Pleno decide primeiro se as estuda.',
    tipos: ['Proxectos de lei', 'Proposicións de lei'], quien: ['Preséntaos o Goberno', 'Preséntanas os grupos, o Senado, os parlamentos autonómicos ou os cidadáns'],
    aprobadasDe: 'aprobadas · {a} de {t}', glosario: 'Caducada: non chegou a votarse antes de que rematase a lexislatura. Decaída: deixou de ter sentido, por exemplo porque xa se aprobou outra igual. Retirada: quen a presentou retirouna.',
    fuente: 'Fonte: {f}.', verFuente: 'Ver a fonte',
    autH2: 'Quen as propuxo e cantas saíron', autNota: 'Cada iniciativa, segundo quen a presentou. Os grupos son os da {leg} lexislatura.', caption: 'Iniciativas de lei presentadas e aprobadas segundo quen as propuxo',
    cols: ['Quen', 'Presentadas, en barras', 'Presentadas', 'Aprobadas', 'Rexeitadas', 'Retiradas', 'Caducadas', 'Outro final'], autFuente: 'Fonte: {f}. Cálculo propio. O Grupo Mixto reúne partidos distintos.',
    autores: { Gobierno: 'Goberno', Senado: 'Senado', 'Parlamentos autonómicos': 'Parlamentos autonómicos', 'Diputados a título individual': 'Deputados a título individual', 'Varios grupos juntos': 'Varios grupos xuntos', 'Una comisión del Congreso': 'Unha comisión do Congreso' }, grupo: 'Grupo {x}',
    cadKicker: 'As {n} que caducaron', cadH2: 'Onde quedaron', cadLead: 'Cando se disolven as Cortes, todo o que non se votou pérdese e hai que volver presentalo.', cadFuente: 'Fonte: {f}. Última fase rexistrada de cada iniciativa.',
    fases: { 'Sin empezar a tramitarse': 'Sen comezar a tramitarse', 'Pendientes de que el Pleno decidiera si las estudiaba': 'Pendentes de que o Pleno decidise se as estudaba', 'A la espera de la respuesta del Gobierno': 'Á espera da resposta do Goberno', 'De vuelta del Senado, pendientes del Pleno': 'De volta do Senado, pendentes do Pleno', 'En el Senado': 'No Senado', 'En una comisión del Congreso': 'Nunha comisión do Congreso', 'En el Pleno del Congreso': 'No Pleno do Congreso', 'En otra fase': 'Noutra fase' },
    todasH2: 'Todas as iniciativas', todasNota: 'As {n} máis recentes. Escribe para buscar entre as {t}.', srBuscar: 'Buscar unha iniciativa de lei', placeholder: 'Busca (en castelán): vivienda, familias, energía…', srFinal: 'Como rematou', cualquier: 'Calquera final',
    filtros: ['Todas', 'Do Goberno', 'Do resto'], verMas: 'Ver máis iniciativas', todasFuente: 'Fonte: {f}, cos ficheiros publicados o {d}.',
    lista: {
      kinds: ['Proxecto de lei do Goberno', 'Proposición de lei'],
      status: { aprobada: 'Aprobada', rechazada: 'Rexeitada', retirada: 'Retirada', caducada: 'Caducada', decaida: 'Decaída', inadmitida: 'Non admitida', cerrada: 'Pasa ao próximo Congreso', subsumida: 'Unida a outra iniciativa' },
      resultados: { 'Aprobado con modificaciones': 'Aprobada con modificacións', 'Aprobado sin modificaciones': 'Aprobada sen modificacións', 'Trasladado al próximo Congreso': 'Trasladada ao próximo Congreso', 'Inadmitido a trámite con requerimiento de aclaración': 'Non admitida a trámite, con requirimento de aclaración', 'Inadmitido a trámite en términos absolutos': 'Non admitida a trámite en termos absolutos', 'Subsumido en otra iniciativa': 'Integrada noutra iniciativa', 'Caducado sin calificación previa': 'Caducada sen cualificación previa' },
      llego: 'Chegou ata: {x}', aprobacion: 'Aprobación: {x}', cierre: 'Peche: {x}', ficha: 'Ficha no Congreso',
      meses: ['xan.', 'feb.', 'mar.', 'abr.', 'maio', 'xuñ.', 'xul.', 'ago.', 'set.', 'out.', 'nov.', 'dec.'],
      encontradas1: '{n} iniciativa atopada', encontradasN: '{n} iniciativas atopadas', seMuestran: ', móstranse as {n} máis recentes', recientes: 'As {n} máis recentes de {t}. Escribe para buscar entre todas.',
      ninguna: 'Non hai ningunha iniciativa con esas palabras.', error: 'Non se puido cargar a lista completa. Volve intentalo.',
    },
  },
  eu: {
    title: 'Zer gertatu zen proposatutako legeekin', description: 'Kongresuan {leg} legealdian aurkeztutako {n} lege-ekimenak: zenbat onartu ziren, nork proposatu zituen eta non geratu ziren gainerakoak.',
    sinDatosH: 'Izapidetzen ari diren legeak', sinDatos: 'Orri honek oraindik ez du daturik.', ruta: ['Hasiera', 'Legeak', 'Zer gertatu zen proposamenekin'], rutaAria: 'Bidea',
    kicker: 'Diputatuen Kongresua · {leg} legealdia ({a})', h1: 'Proposatutako 100 legetik {x} onartu ziren',
    lead: '{a} eta {b} artean, {n} lege-ekimen aurkeztu ziren Kongresuan. Hau da bakoitzarekin gertatu zena.',
    pills: ['Nola amaitu ziren', 'Nork proposatu zituen', 'Non geratu ziren', 'Bilatu ekimen bat'],
    aprobadas: 'Onartuak', deTotal: 'guztira: {n}', delGobierno: 'Gobernuarenak: {n}', delResto: 'gainerakoenak: {n}', caducadas: 'Iraungiak', caducadasP: 'Bozkatu gabe geratu ziren legealdia amaitzean',
    duracion: 'Onartutako espedienteen iraupena', meses: 'hilabete', mediana: 'Mediana, aurkezpenetik itxiera administratiboraino',
    enTram: 'Orain izapidetzen', disueltas: 'Gorteak desegin dira', abiertas: 'Ekimen irekiak',
    resH2: 'Nola amaitu ziren', resNota: 'Lege bat bi modutara jaio daiteke. Lege-proiektuak Gobernuak aurkezten ditu. Lege-proposamenak Kongresuko taldeek, Senatuak, legebiltzar autonomikoek edo herritarrek sinadurekin aurkezten dituzte, eta Osoko Bilkurak erabakitzen du lehenik aztertuko dituen ala ez.',
    tipos: ['Lege-proiektuak', 'Lege-proposamenak'], quien: ['Gobernuak aurkezten ditu', 'Taldeek, Senatuak, legebiltzar autonomikoek edo herritarrek aurkezten dituzte'],
    aprobadasDe: 'onartuak · {a} / {t}', glosario: 'Iraungia: ez zen bozkatu legealdia amaitu aurretik. Bertan behera geratua: zentzua galdu zuen, adibidez berdina zen beste bat onartu zelako. Erretiratua: aurkeztu zuenak kendu zuen.',
    fuente: 'Iturria: {f}.', verFuente: 'Ikusi iturria',
    autH2: 'Nork proposatu zituen eta zenbat atera ziren', autNota: 'Ekimen bakoitza, nork aurkeztu zuen kontuan hartuta. Taldeak {leg} legealdikoak dira.', caption: 'Aurkeztutako eta onartutako lege-ekimenak, nork proposatu zituen kontuan hartuta',
    cols: ['Nork', 'Aurkeztuak, barretan', 'Aurkeztuak', 'Onartuak', 'Baztertuak', 'Erretiratuak', 'Iraungiak', 'Beste amaiera bat'], autFuente: 'Iturria: {f}. Geuk egindako kalkulua. Talde Mistoak alderdi desberdinak biltzen ditu.',
    autores: { Gobierno: 'Gobernua', Senado: 'Senatua', 'Parlamentos autonómicos': 'Legebiltzar autonomikoak', 'Diputados a título individual': 'Diputatuak banaka', 'Varios grupos juntos': 'Hainbat talde batera', 'Una comisión del Congreso': 'Kongresuko batzorde bat' }, grupo: '{x} taldea',
    cadKicker: 'Iraungitako {n} ekimenak', cadH2: 'Non geratu ziren', cadLead: 'Gorteak desegiten direnean, bozkatu ez den guztia galdu egiten da eta berriro aurkeztu behar da.', cadFuente: 'Iturria: {f}. Ekimen bakoitzaren erregistratutako azken fasea.',
    fases: { 'Sin empezar a tramitarse': 'Izapidetzen hasi gabe', 'Pendientes de que el Pleno decidiera si las estudiaba': 'Osoko Bilkurak aztertuko zituen erabakitzeko zain', 'A la espera de la respuesta del Gobierno': 'Gobernuaren erantzunaren zain', 'De vuelta del Senado, pendientes del Pleno': 'Senatutik itzulita, Osoko Bilkuraren zain', 'En el Senado': 'Senatuan', 'En una comisión del Congreso': 'Kongresuko batzorde batean', 'En el Pleno del Congreso': 'Kongresuko Osoko Bilkuran', 'En otra fase': 'Beste fase batean' },
    todasH2: 'Ekimen guztiak', todasNota: 'Berrienak: {n}. Idatzi guztien artean bilatzeko (guztira: {t}).', srBuscar: 'Bilatu lege-ekimen bat', placeholder: 'Bilatu (gaztelaniaz): vivienda, familias, energía…', srFinal: 'Nola amaitu zen', cualquier: 'Edozein amaiera',
    filtros: ['Guztiak', 'Gobernuarenak', 'Gainerakoenak'], verMas: 'Ikusi ekimen gehiago', todasFuente: 'Iturria: {f}, argitaratze-data: {d}.',
    lista: {
      kinds: ['Gobernuaren lege-proiektua', 'Lege-proposamena'],
      status: { aprobada: 'Onartua', rechazada: 'Baztertua', retirada: 'Erretiratua', caducada: 'Iraungia', decaida: 'Bertan behera', inadmitida: 'Onartu gabea', cerrada: 'Hurrengo Kongresura doa', subsumida: 'Beste ekimen batekin batua' },
      resultados: { 'Aprobado con modificaciones': 'Aldaketekin onartua', 'Aprobado sin modificaciones': 'Aldaketarik gabe onartua', 'Trasladado al próximo Congreso': 'Hurrengo Kongresura eramana', 'Inadmitido a trámite con requerimiento de aclaración': 'Izapidetzeko onartu gabea, argibide-eskaerarekin', 'Inadmitido a trámite en términos absolutos': 'Izapidetzeko erabat onartu gabea', 'Subsumido en otra iniciativa': 'Beste ekimen batean sartua', 'Caducado sin calificación previa': 'Aldez aurretiko kalifikaziorik gabe iraungia' },
      llego: 'Iritsi zen fasea: {x}', aprobacion: 'Onarpena: {x}', cierre: 'Itxiera: {x}', ficha: 'Fitxa Kongresuan',
      meses: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'], ymd: true,
      encontradas1: 'Aurkitutako ekimenak: {n}', encontradasN: 'Aurkitutako ekimenak: {n}', seMuestran: ' (berrienak erakusten dira: {n})', recientes: 'Berrienak: {n} (guztira: {t}). Idatzi guztien artean bilatzeko.',
      ninguna: 'Ez dago hitz horiek dituen ekimenik.', error: 'Ezin izan da zerrenda osoa kargatu. Saiatu berriro.',
    },
  },
};
