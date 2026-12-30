// /legislatura/ (la nueva legislatura y el seguimiento del Gobierno) en inglés, catalán, gallego y euskera. Traducción a
// mano de src/pages/legislatura/index.astro y de los textos de src/lib/legislatura.ts. Los pasos van por su id; los
// textos libres que llegan de las fuentes (títulos del BOE y de las normas, candidato y resultado de cada paso) se
// enseñan en castellano, marcados con lang="es". En euskera las frases no pegan sufijos a una marca.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_LEGISLATURA: Cuatro = ['legislature', 'legislatura', 'lexislatura', 'legegintzaldia'];
export const legislaturaHref = (l: Idioma) => `/${l}/${RUTA_LEGISLATURA[K[l]]}/`;

/** Cada paso hasta tener Gobierno: nombre, rótulo corto y qué es. */
export const PASOS: Record<string, { nombre: Cuatro; corto: Cuatro; explica: Cuatro }> = {
  elecciones: {
    nombre: ['General election', 'Eleccions generals', 'Eleccións xerais', 'Hauteskunde orokorrak'],
    corto: ['Election', 'Eleccions', 'Eleccións', 'Hauteskundeak'],
    explica: ['The 350 members of Congress and the senators are elected.', 'S\'escullen els 350 diputats del Congrés i els senadors.', 'Elíxense os 350 deputados do Congreso e os senadores.', 'Kongresuko 350 diputatuak eta senatariak aukeratzen dira.'],
  },
  'en-funciones': {
    nombre: ['The Government becomes an acting government', 'El Govern passa a estar en funcions', 'O Goberno pasa a estar en funcións', 'Gobernua jardunean geratzen da'],
    corto: ['Acting government', 'En funcions', 'En funcións', 'Jardunean'],
    explica: [
      'The Government ceases and stays on in an acting capacity: it only handles ordinary business and cannot present bills or Budgets (Law 50/1997 on the Government, Article 21).',
      'El Govern cessa i continua en funcions: només despatxa assumptes ordinaris i no pot presentar projectes de llei ni Pressupostos (Llei 50/1997, del Govern, article 21).',
      'O Goberno cesa e segue en funcións: só despacha asuntos ordinarios e non pode presentar proxectos de lei nin Orzamentos (Lei 50/1997, do Goberno, artigo 21).',
      'Gobernuak kargua uzten du eta jardunean jarraitzen du: ohiko gaiak bakarrik kudeatzen ditu, eta ezin du lege-proiekturik ez aurrekonturik aurkeztu (Gobernuari buruzko 50/1997 Legea, 21. artikulua).',
    ],
  },
  resultados: {
    nombre: ['Final results from the Central Electoral Board', 'Resultats definitius de la Junta Electoral Central', 'Resultados definitivos da Xunta Electoral Central', 'Hauteskunde Batzorde Zentralaren behin betiko emaitzak'],
    corto: ['Final results', 'Resultats definitius', 'Resultados definitivos', 'Behin betiko emaitzak'],
    explica: [
      'The Central Electoral Board publishes the official result and the final distribution of seats in the BOE (Official State Gazette); until then the provisional count applies. In 2023 it took 40 days.',
      'La Junta Electoral Central publica al BOE el resultat oficial i el repartiment definitiu d\'escons; fins aleshores val l\'escrutini provisional. El 2023 va trigar 40 dies.',
      'A Xunta Electoral Central publica no BOE o resultado oficial e o reparto definitivo de escanos; ata entón vale o escrutinio provisional. En 2023 tardou 40 días.',
      'Hauteskunde Batzorde Zentralak BOEn argitaratzen ditu emaitza ofiziala eta eserlekuen behin betiko banaketa; ordura arte behin-behineko zenbaketak balio du. 2023an 40 egun behar izan zituen.',
    ],
  },
  constitucion: {
    nombre: ['Constitution of the Cortes', 'Constitució de les Corts', 'Constitución das Cortes', 'Gorteen eraketa'],
    corto: ['Cortes', 'Corts', 'Cortes', 'Gorteak'],
    explica: [
      'The members of Congress and the senators take their seats and each chamber elects its Bureau and its Speaker.',
      'Prenen possessió els diputats i senadors i cada cambra tria la seva Mesa i la seva presidència.',
      'Toman posesión os deputados e senadores e cada cámara elixe a súa Mesa e a súa presidencia.',
      'Diputatuek eta senatariek kargua hartzen dute, eta ganbera bakoitzak bere Mahaia eta lehendakaritza aukeratzen ditu.',
    ],
  },
  consultas: {
    nombre: ['The King\'s round of consultations', 'Ronda de consultes del Rei', 'Rolda de consultas do Rei', 'Erregearen kontsulta-txanda'],
    corto: ['King\'s consultations', 'Consultes del Rei', 'Consultas do Rei', 'Erregearen kontsultak'],
    explica: [
      'The King meets the representatives of the groups with seats and, through the Speaker of Congress, proposes a candidate (Constitution, Article 99.1).',
      'El Rei rep els representants dels grups amb escons i, a través de la presidència del Congrés, proposa un candidat (Constitució, article 99.1).',
      'O Rei recibe os representantes dos grupos con escanos e, a través da presidencia do Congreso, propón un candidato (Constitución, artigo 99.1).',
      'Erregeak eserlekuak dituzten taldeetako ordezkariak hartzen ditu eta, Kongresuko lehendakaritzaren bidez, hautagai bat proposatzen du (Konstituzioa, 99.1 artikulua).',
    ],
  },
  investidura: {
    nombre: ['Investiture vote', 'Votació d\'investidura', 'Votación de investidura', 'Inbestidura-bozketa'],
    corto: ['Investiture', 'Investidura', 'Investidura', 'Inbestidura'],
    explica: [
      'The candidate needs an absolute majority in the first vote (176 yes votes) or, 48 hours later, more yes votes than no votes (Constitution, Article 99.3).',
      'El candidat necessita majoria absoluta a la primera votació (176 sís) o, 48 hores després, més sís que nos (Constitució, article 99.3).',
      'O candidato necesita maioría absoluta na primeira votación (176 votos a favor) ou, 48 horas despois, máis votos a favor ca en contra (Constitución, artigo 99.3).',
      'Hautagaiak gehiengo osoa behar du lehen bozketan (176 baiezko) edo, 48 ordu geroago, ezezkoak baino baiezko gehiago (Konstituzioa, 99.3 artikulua).',
    ],
  },
  presidente: {
    nombre: ['Appointment of the Prime Minister and taking office', 'Nomenament i presa de possessió del president', 'Nomeamento e toma de posesión do presidente', 'Presidentearen izendapena eta kargu-hartzea'],
    corto: ['Prime Minister', 'President', 'Presidente', 'Presidentea'],
    explica: [
      'The King appoints the Prime Minister by royal decree and he or she takes office. This is when the scoreboard starts counting.',
      'El Rei nomena el president per reial decret i aquest pren possessió. Aquí comença a comptar el marcador.',
      'O Rei nomea o presidente por real decreto e este toma posesión. Aquí comeza a contar o marcador.',
      'Erregeak errege-dekretu bidez izendatzen du presidentea, eta honek kargua hartzen du. Hemen hasten da markagailua kontatzen.',
    ],
  },
  ministros: {
    nombre: ['Appointment of the ministers and first Council', 'Nomenament dels ministres i primer Consell', 'Nomeamento dos ministros e primeiro Consello', 'Ministroen izendapena eta lehen Kontseilua'],
    corto: ['Ministers', 'Ministres', 'Ministros', 'Ministroak'],
    explica: [
      'The Prime Minister proposes the ministers, the King appoints them and the first Council of Ministers meets.',
      'El president proposa els ministres, el Rei els nomena i es reuneix el primer Consell de Ministres.',
      'O presidente propón os ministros, o Rei nomeaos e reúnese o primeiro Consello de Ministros.',
      'Presidenteak ministroak proposatzen ditu, Erregeak izendatzen ditu eta Ministroen lehen Kontseilua biltzen da.',
    ],
  },
};
export const pasoL = (l: Idioma, id: string) => { const p = PASOS[id]; return p ? { nombre: p.nombre[K[l]], corto: p.corto[K[l]], explica: p.explica[K[l]] } : null; };

/** Las normas del diario, por su tipo. */
export const TIPO_NORMA_L: Record<string, Cuatro> = {
  ley: ['Law', 'Llei', 'Lei', 'Legea'],
  'ley-organica': ['Organic law', 'Llei orgànica', 'Lei orgánica', 'Lege organikoa'],
  'real-decreto-ley': ['Royal decree-law', 'Reial decret llei', 'Real decreto lei', 'Errege lege-dekretua'],
  'real-decreto-legislativo': ['Royal legislative decree', 'Reial decret legislatiu', 'Real decreto lexislativo', 'Legegintzako errege-dekretua'],
};
export const tipoNormaL = (l: Idioma, kind: string) => TIPO_NORMA_L[kind]?.[K[l]] ?? ['Rule', 'Norma', 'Norma', 'Araua'][K[l]];

/** Los tipos de entrada del diario: rótulo de la etiqueta y del filtro. */
export const TIPOS_DIARIO: Record<string, { tag: Cuatro; filtro: Cuatro }> = {
  Elecciones: { tag: ['Election', 'Eleccions', 'Eleccións', 'Hauteskundeak'], filtro: ['Elections', 'Eleccions', 'Eleccións', 'Hauteskundeak'] },
  Gobierno: { tag: ['Government', 'Govern', 'Goberno', 'Gobernua'], filtro: ['Government', 'Govern', 'Goberno', 'Gobernua'] },
  Congreso: { tag: ['Congress', 'Congrés', 'Congreso', 'Kongresua'], filtro: ['Congress', 'Congrés', 'Congreso', 'Kongresua'] },
  Ley: { tag: ['Law', 'Llei', 'Lei', 'Legea'], filtro: ['Laws', 'Lleis', 'Leis', 'Legeak'] },
  Dato: { tag: ['Data', 'Dada', 'Dato', 'Datua'], filtro: ['Data', 'Dades', 'Datos', 'Datuak'] },
};

export type TextoLegislatura = {
  title: string; descAntes: string; descInicio: string; inicio: string; gobierno: string; miga: string; kicker: string; h1: string;
  estadoInicio: string; estadoFunciones: string; estadoSin: string; funcionesNota: string; lead: string;
  pillPasos: string; pillCongreso: string; pillMarcador: string; pillDiario: string; pillMinisterios: string;
  hastaH: string; faltan: string; manana: string; hoy: string; ahora: string; hoyDia: string; porFijar: string;
  ahoraK: string; siguienteK: string; pasoDe: string; despues: string; aLas: string; prevista: string;
  completado: string; todosPasos: string; marcadorCuenta: string; reglaH: string; regla: string; fuentes: string; fuentesNota: string;
  congresoH: string; escanosMayoria: string; provisional: string; definitivo: string; colPartido: string; colEscanos: string; colVotos: string; colFrente: string; nuevo: string;
  fuenteCongreso: string; ceraNota: string; participacionInterior: string; votacionesGrupos: string; escrutinioLlega: string;
  esperaH: string; esperaNota: string; esperaRepeticion: string;
  marcadorH: string; desdeToma: string; puntoPartida: string; desdeValor: string; sinNuevos: string; desdeVacio: string; marcadorNota: string;
  leyes: string; leyesDesde: string; leyesCuentan: string; decretos: string; decretosNota: string; cambios: string; cambiosNota: string;
  pasosH: string; pasosDe: string; ahoraP: string; completados: string;
  seguimiento: string; tabDiario: string; tabMinisterios: string; filtrar: string; todo: string; fuente: string;
  ministeriosAviso: string; enFunciones: string; sinDatos: string; sinTitular: string; despacha: string; presidencia: string; desdeTomaCorto: string;
  avisosH: string; avisosP: string; avisame: string; sinLegislatura: string;
  eleccionesT: string; eleccionesX: string; resultadoProv: string; resultadoDef: string; normaX: string;
  punto: string; puntos: string; leerEs: string;
};

export const LEGISLATURA_UI: Record<Idioma, TextoLegislatura> = {
  en: {
    title: 'How is the new Government doing?',
    descAntes: 'The 16th legislature, step by step until there is a Government: the new Congress, how long it takes to form a Government and the starting point of the data that will track the next one, ministry by ministry.',
    descInicio: 'How unemployment, prices, debt, housing and the other official data change since the new Government took office, ministry by ministry, and everything it does, day by day.',
    inicio: 'Home', gobierno: 'Government', miga: 'Legislature',
    kicker: '{leg} legislature · Government tracker', h1: 'How is the new Government doing?',
    estadoInicio: 'Government since {fecha}', estadoFunciones: 'Acting government · day {n}', estadoSin: 'No new Government yet',
    funcionesNota: 'Since {fecha} (Article 101 of the Constitution). Data as of {hoy}.',
    lead: 'Here we follow, with official data and without opinion, everything that happens since the election of {fecha}: the formation of the Government, its laws and how the data change from the day it takes office.',
    pillPasos: 'Until there is a Government', pillCongreso: 'The new Congress', pillMarcador: 'The scoreboard', pillDiario: 'Diary', pillMinisterios: 'By ministry',
    hastaH: 'Until there is a Government', faltan: '{n} days to go', manana: 'tomorrow', hoy: 'today', ahora: 'Now', hoyDia: 'Now · today, day {n}', porFijar: 'To be set',
    ahoraK: 'Now', siguienteK: 'Next', pasoDe: 'step {n} of {t}', despues: 'Then:', aLas: 'at {h}', prevista: ' (expected)',
    completado: 'Completed', todosPasos: 'All steps taken', marcadorCuenta: 'The scoreboard below counts from the day the Prime Minister took office.',
    reglaH: 'The two-month rule.', regla: 'If two months pass after the first investiture vote without any candidate winning the confidence of Congress, the King dissolves the Cortes and the election is repeated (Constitution, Article 99.5).',
    fuentes: 'Sources:', fuentesNota: 'What the BOE (Official State Gazette) publishes is checked every night and every morning; the round of consultations and the investiture vote are recorded the same day, from the Royal Household and Congress.',
    congresoH: 'The new Congress', escanosMayoria: '{t} seats · absolute majority, {m}', provisional: 'Provisional', definitivo: 'Final',
    colPartido: 'Party', colEscanos: 'Seats', colVotos: '% votes', colFrente: 'Compared with 2023', nuevo: 'new',
    fuenteCongreso: 'Source:', ceraNota: 'Seats are those of the general count; votes and turnout are those of election night, without voters living abroad (CERA).', participacionInterior: 'Turnout according to the Ministry of the Interior', votacionesGrupos: 'Votes and groups',
    escrutinioLlega: 'The distribution of seats from the election of {fecha} arrives with the count.',
    esperaH: 'How long does it take to have a Government?', esperaNota: 'Days from the election until the Prime Minister takes office', esperaRepeticion: '2015-16 and 2019, with a repeat election. Source:',
    marcadorH: 'The Government scoreboard', desdeToma: 'Since taking office, on {fecha}', puntoPartida: 'Starting point. It starts counting on the day the Prime Minister takes office.',
    desdeValor: '{cambio} since {valor} ({periodo})', sinNuevos: 'No new data since taking office', desdeVacio: 'Since taking office: —',
    marcadorNota: 'The starting point is the last figure for a period that ends before the Prime Minister takes office. Many figures change with the time of year: each data page also compares them with a year earlier. The figures of an area do not depend only on the Government; no causes are attributed here.',
    leyes: 'Laws', leyesDesde: 'Since taking office. BOE', leyesCuentan: 'Counted from taking office. BOE', decretos: 'Royal decree-laws', decretosNota: 'Which Congress must then validate',
    cambios: 'Changes in the Government', cambiosNota: 'Appointments and dismissals of ministers. BOE',
    pasosH: 'Steps towards a Government', pasosDe: '{h} of {t}', ahoraP: 'Now: {p}', completados: 'Completed',
    seguimiento: 'Tracker', tabDiario: 'Diary', tabMinisterios: 'By ministry', filtrar: 'Filter the diary', todo: 'All', fuente: 'Source:',
    ministeriosAviso: 'Until there is a new Government, the acting ministers are shown; once it takes office, the new ones, and the data of each area start counting from that day. The data of an area do not depend only on its ministry: the regions, the European Union, the economy and the calendar all play a part.',
    enFunciones: 'acting', sinDatos: 'No regular official statistics for its area: its rules are followed in the BOE.',
    sinTitular: 'No minister since {fecha}.', despacha: 'Handled by {n}.', presidencia: 'Office of the Prime Minister', desdeTomaCorto: '{cambio} since taking office',
    avisosH: 'We alert you to every figure', avisosP: 'Each figure on the scoreboard, as soon as it is out. By email, in your browser or in your calendar (in Spanish).', avisame: 'Alert me',
    sinLegislatura: 'There is no data on the new legislature yet.',
    eleccionesT: 'General election: {top}', eleccionesX: 'Turnout: {p}. Absolute majority: {m} seats. {r} result.', resultadoProv: 'Provisional', resultadoDef: 'Final', normaX: '{tipo} published in the BOE.',
    punto: 'point', puntos: 'points', leerEs: 'Read this page in Spanish',
  },
  ca: {
    title: 'Com va el nou Govern?',
    descAntes: 'La XVI legislatura, pas a pas fins a tenir Govern: el nou Congrés, quant es triga a formar Govern i el punt de partida de les dades amb què se seguirà el pròxim, ministeri a ministeri.',
    descInicio: 'Com canvien l\'atur, els preus, el deute, l\'habitatge i les altres dades oficials des que va prendre possessió el nou Govern, ministeri a ministeri, i tot el que fa, dia a dia.',
    inicio: 'Inici', gobierno: 'Govern', miga: 'Legislatura',
    kicker: '{leg} legislatura · Seguiment del Govern', h1: 'Com va el nou Govern?',
    estadoInicio: 'Govern des del {fecha}', estadoFunciones: 'Govern en funcions · dia {n}', estadoSin: 'Encara sense Govern nou',
    funcionesNota: 'Des del {fecha} (article 101 de la Constitució). Dades a {hoy}.',
    lead: 'Aquí se segueix, amb dades oficials i sense opinió, tot el que passa des de les eleccions del {fecha}: la formació del Govern, les seves normes i com canvien les dades des del dia que prengui possessió.',
    pillPasos: 'Fins que hi hagi Govern', pillCongreso: 'El nou Congrés', pillMarcador: 'El marcador', pillDiario: 'Diari', pillMinisterios: 'Per ministeri',
    hastaH: 'Fins que hi hagi Govern', faltan: 'falten {n} dies', manana: 'demà', hoy: 'avui', ahora: 'Ara', hoyDia: 'Ara · avui, dia {n}', porFijar: 'Per fixar',
    ahoraK: 'Ara', siguienteK: 'El següent', pasoDe: 'pas {n} de {t}', despues: 'Després:', aLas: 'a les {h}', prevista: ' (prevista)',
    completado: 'Completat', todosPasos: 'Tots els passos fets', marcadorCuenta: 'El marcador de sota compta des de la presa de possessió del president.',
    reglaH: 'La regla dels dos mesos.', regla: 'Si passen dos mesos des de la primera votació d\'investidura sense que cap candidat obtingui la confiança del Congrés, el Rei dissol les Corts i es repeteixen les eleccions (Constitució, article 99.5).',
    fuentes: 'Fonts:', fuentesNota: 'El que publica el BOE es comprova cada nit i cada matí; la ronda de consultes i la investidura s\'anoten el mateix dia, des de la Casa del Rei i el Congrés.',
    congresoH: 'El nou Congrés', escanosMayoria: '{t} escons · majoria absoluta, {m}', provisional: 'Provisional', definitivo: 'Definitiu',
    colPartido: 'Partit', colEscanos: 'Escons', colVotos: '% vots', colFrente: 'Respecte al 2023', nuevo: 'nou',
    fuenteCongreso: 'Font:', ceraNota: 'Els escons són els de l\'escrutini general; els vots i la participació, els de la nit electoral, sense els residents a l\'estranger (CERA).', participacionInterior: 'Participació segons Interior', votacionesGrupos: 'Votacions i grups',
    escrutinioLlega: 'El repartiment d\'escons de les eleccions del {fecha} arriba amb l\'escrutini.',
    esperaH: 'Quant es triga a tenir Govern?', esperaNota: 'Dies des de les eleccions fins a la presa de possessió del president', esperaRepeticion: '2015-16 i 2019, amb repetició d\'eleccions. Font:',
    marcadorH: 'El marcador del Govern', desdeToma: 'Des de la presa de possessió, el {fecha}', puntoPartida: 'Punt de partida. Comença a comptar el dia de la presa de possessió.',
    desdeValor: '{cambio} des de {valor} ({periodo})', sinNuevos: 'Sense dades noves des de la presa de possessió', desdeVacio: 'Des de la presa de possessió: —',
    marcadorNota: 'El punt de partida és l\'última dada d\'un període que acaba abans de la presa de possessió. Moltes dades canvien amb l\'època de l\'any: cada fitxa dona a més la comparació amb un any abans. Les dades d\'una àrea no depenen només del Govern; aquí no s\'atribueixen causes.',
    leyes: 'Lleis', leyesDesde: 'Des de la presa de possessió. BOE', leyesCuentan: 'Compten des de la presa de possessió. BOE', decretos: 'Reials decrets llei', decretosNota: 'Que després ha de convalidar el Congrés',
    cambios: 'Canvis al Govern', cambiosNota: 'Nomenaments i cessaments de ministres. BOE',
    pasosH: 'Passos fins al Govern', pasosDe: '{h} de {t}', ahoraP: 'Ara: {p}', completados: 'Completats',
    seguimiento: 'Seguiment', tabDiario: 'Diari', tabMinisterios: 'Per ministeri', filtrar: 'Filtrar el diari', todo: 'Tot', fuente: 'Font:',
    ministeriosAviso: 'Fins que hi hagi nou Govern surten els ministres en funcions; quan prengui possessió, els nous, i les dades de cada àrea comencen a comptar des d\'aquell dia. Les dades d\'una àrea no depenen només del seu ministeri: hi influeixen les comunitats autònomes, la Unió Europea, l\'economia i el calendari.',
    enFunciones: 'en funcions', sinDatos: 'Sense estadística oficial periòdica de la seva àrea: se\'n segueixen les normes al BOE.',
    sinTitular: 'Sense titular des del {fecha}.', despacha: 'El despatxa {n}.', presidencia: 'Presidència del Govern', desdeTomaCorto: '{cambio} des de la presa de possessió',
    avisosH: 'T\'avisem de cada dada', avisosP: 'Cada dada del marcador, tan bon punt surt. Per correu, al navegador o al teu calendari (en castellà).', avisame: 'Avisa\'m',
    sinLegislatura: 'Encara no hi ha dades de la nova legislatura.',
    eleccionesT: 'Eleccions generals: {top}', eleccionesX: 'Participació: {p}. Majoria absoluta: {m} escons. Resultat {r}.', resultadoProv: 'provisional', resultadoDef: 'definitiu', normaX: '{tipo} publicada al BOE.',
    punto: 'punt', puntos: 'punts', leerEs: 'Llegir aquesta pàgina en castellà',
  },
  gl: {
    title: 'Como vai o novo Goberno?',
    descAntes: 'A XVI lexislatura, paso a paso ata ter Goberno: o novo Congreso, canto se tarda en formar Goberno e o punto de partida dos datos cos que se seguirá o próximo, ministerio a ministerio.',
    descInicio: 'Como cambian o paro, os prezos, a débeda, a vivenda e os demais datos oficiais desde que tomou posesión o novo Goberno, ministerio a ministerio, e todo o que fai, día a día.',
    inicio: 'Inicio', gobierno: 'Goberno', miga: 'Lexislatura',
    kicker: '{leg} lexislatura · Seguimento do Goberno', h1: 'Como vai o novo Goberno?',
    estadoInicio: 'Goberno desde o {fecha}', estadoFunciones: 'Goberno en funcións · día {n}', estadoSin: 'Aínda sen Goberno novo',
    funcionesNota: 'Desde o {fecha} (artigo 101 da Constitución). Datos ao {hoy}.',
    lead: 'Aquí séguese, con datos oficiais e sen opinión, todo o que pasa desde as eleccións do {fecha}: a formación do Goberno, as súas normas e como cambian os datos desde o día en que tome posesión.',
    pillPasos: 'Ata que haxa Goberno', pillCongreso: 'O novo Congreso', pillMarcador: 'O marcador', pillDiario: 'Diario', pillMinisterios: 'Por ministerio',
    hastaH: 'Ata que haxa Goberno', faltan: 'faltan {n} días', manana: 'mañá', hoy: 'hoxe', ahora: 'Agora', hoyDia: 'Agora · hoxe, día {n}', porFijar: 'Por fixar',
    ahoraK: 'Agora', siguienteK: 'O seguinte', pasoDe: 'paso {n} de {t}', despues: 'Despois:', aLas: 'ás {h}', prevista: ' (prevista)',
    completado: 'Completado', todosPasos: 'Todos os pasos dados', marcadorCuenta: 'O marcador de embaixo conta desde a toma de posesión do presidente.',
    reglaH: 'A regra dos dous meses.', regla: 'Se pasan dous meses desde a primeira votación de investidura sen que ningún candidato obteña a confianza do Congreso, o Rei disolve as Cortes e repítense as eleccións (Constitución, artigo 99.5).',
    fuentes: 'Fontes:', fuentesNota: 'O que publica o BOE compróbase cada noite e cada mañá; a rolda de consultas e a investidura anótanse o mesmo día, desde a Casa do Rei e o Congreso.',
    congresoH: 'O novo Congreso', escanosMayoria: '{t} escanos · maioría absoluta, {m}', provisional: 'Provisional', definitivo: 'Definitivo',
    colPartido: 'Partido', colEscanos: 'Escanos', colVotos: '% votos', colFrente: 'Fronte a 2023', nuevo: 'novo',
    fuenteCongreso: 'Fonte:', ceraNota: 'Os escanos son os do escrutinio xeral; os votos e a participación, os da noite electoral, sen os residentes no estranxeiro (CERA).', participacionInterior: 'Participación segundo Interior', votacionesGrupos: 'Votacións e grupos',
    escrutinioLlega: 'O reparto de escanos das eleccións do {fecha} chega co escrutinio.',
    esperaH: 'Canto se tarda en ter Goberno?', esperaNota: 'Días desde as eleccións ata a toma de posesión do presidente', esperaRepeticion: '2015-16 e 2019, con repetición de eleccións. Fonte:',
    marcadorH: 'O marcador do Goberno', desdeToma: 'Desde a toma de posesión, o {fecha}', puntoPartida: 'Punto de partida. Comeza a contar o día da toma de posesión.',
    desdeValor: '{cambio} desde {valor} ({periodo})', sinNuevos: 'Sen datos novos desde a toma de posesión', desdeVacio: 'Desde a toma de posesión: —',
    marcadorNota: 'O punto de partida é o último dato dun período que remata antes da toma de posesión. Moitos datos cambian coa época do ano: cada ficha dá ademais a comparación cun ano antes. Os datos dunha área non dependen só do Goberno; aquí non se atribúen causas.',
    leyes: 'Leis', leyesDesde: 'Desde a toma de posesión. BOE', leyesCuentan: 'Contan desde a toma de posesión. BOE', decretos: 'Reais decretos lei', decretosNota: 'Que logo ten que convalidar o Congreso',
    cambios: 'Cambios no Goberno', cambiosNota: 'Nomeamentos e cesamentos de ministros. BOE',
    pasosH: 'Pasos ata o Goberno', pasosDe: '{h} de {t}', ahoraP: 'Agora: {p}', completados: 'Completados',
    seguimiento: 'Seguimento', tabDiario: 'Diario', tabMinisterios: 'Por ministerio', filtrar: 'Filtrar o diario', todo: 'Todo', fuente: 'Fonte:',
    ministeriosAviso: 'Ata que haxa novo Goberno saen os ministros en funcións; cando tome posesión, os novos, e os datos de cada área empezan a contar desde ese día. Os datos dunha área non dependen só do seu ministerio: inflúen as comunidades autónomas, a Unión Europea, a economía e o calendario.',
    enFunciones: 'en funcións', sinDatos: 'Sen estatística oficial periódica da súa área: séguense as súas normas no BOE.',
    sinTitular: 'Sen titular desde o {fecha}.', despacha: 'Despáchao {n}.', presidencia: 'Presidencia do Goberno', desdeTomaCorto: '{cambio} desde a toma de posesión',
    avisosH: 'Avisámoste de cada dato', avisosP: 'Cada dato do marcador, en canto sae. Por correo, no navegador ou no teu calendario (en castelán).', avisame: 'Avísame',
    sinLegislatura: 'Aínda non hai datos da nova lexislatura.',
    eleccionesT: 'Eleccións xerais: {top}', eleccionesX: 'Participación: {p}. Maioría absoluta: {m} escanos. Resultado {r}.', resultadoProv: 'provisional', resultadoDef: 'definitivo', normaX: '{tipo} publicada no BOE.',
    punto: 'punto', puntos: 'puntos', leerEs: 'Ler esta páxina en castelán',
  },
  eu: {
    title: 'Nola dabil Gobernu berria?',
    descAntes: 'XVI. legegintzaldia, urratsez urrats Gobernua izan arte: Kongresu berria, Gobernua osatzeko zenbat denbora behar den eta hurrengoa ministerioz ministerio jarraitzeko datuen abiapuntua.',
    descInicio: 'Nola aldatzen diren langabezia, prezioak, zorra, etxebizitza eta gainerako datu ofizialak Gobernu berriak kargua hartu zuenetik, ministerioz ministerio, eta egiten duen guztia, egunez egun.',
    inicio: 'Hasiera', gobierno: 'Gobernua', miga: 'Legegintzaldia',
    kicker: '{leg}. legegintzaldia · Gobernuaren jarraipena', h1: 'Nola dabil Gobernu berria?',
    estadoInicio: 'Gobernua, noiztik: {fecha}', estadoFunciones: 'Jarduneko Gobernua · {n}. eguna', estadoSin: 'Oraindik ez dago Gobernu berririk',
    funcionesNota: 'Noiztik: {fecha} (Konstituzioaren 101. artikulua). Datuen eguna: {hoy}.',
    lead: 'Hemen jarraitzen da, datu ofizialekin eta iritzirik gabe, hauteskundeetatik gertatzen den guztia (hauteskundeen eguna: {fecha}): Gobernuaren eraketa, haren arauak eta nola aldatzen diren datuak kargua hartzen duen egunetik.',
    pillPasos: 'Gobernua izan arte', pillCongreso: 'Kongresu berria', pillMarcador: 'Markagailua', pillDiario: 'Egunerokoa', pillMinisterios: 'Ministerioka',
    hastaH: 'Gobernua izan arte', faltan: '{n} egun falta dira', manana: 'bihar', hoy: 'gaur', ahora: 'Orain', hoyDia: 'Orain · gaur, {n}. eguna', porFijar: 'Finkatzeke',
    ahoraK: 'Orain', siguienteK: 'Hurrengoa', pasoDe: '{n}. urratsa, guztira {t}', despues: 'Gero:', aLas: 'ordua: {h}', prevista: ' (aurreikusia)',
    completado: 'Osatua', todosPasos: 'Urrats guztiak eginda', marcadorCuenta: 'Beheko markagailuak presidenteak kargua hartu zuen egunetik kontatzen du.',
    reglaH: 'Bi hilabeteko araua.', regla: 'Lehen inbestidura-bozketatik bi hilabete igarotzen badira hautagai batek ere Kongresuaren konfiantza lortu gabe, Erregeak Gorteak desegiten ditu eta hauteskundeak errepikatzen dira (Konstituzioa, 99.5 artikulua).',
    fuentes: 'Iturriak:', fuentesNota: 'BOEk argitaratzen duena gauero eta goizero egiaztatzen da; kontsulta-txanda eta inbestidura egun berean idazten dira, Errege Etxetik eta Kongresutik.',
    congresoH: 'Kongresu berria', escanosMayoria: '{t} eserleku · gehiengo osoa: {m}', provisional: 'Behin-behinekoa', definitivo: 'Behin betikoa',
    colPartido: 'Alderdia', colEscanos: 'Eserlekuak', colVotos: 'Botoen %', colFrente: '2023arekin alderatuta', nuevo: 'berria',
    fuenteCongreso: 'Iturria:', ceraNota: 'Eserlekuak zenbaketa orokorrekoak dira; botoak eta parte-hartzea, hauteskunde-gauekoak, atzerrian bizi direnak kontuan hartu gabe (CERA).', participacionInterior: 'Parte-hartzea, Barne Ministerioaren arabera', votacionesGrupos: 'Bozketak eta taldeak',
    escrutinioLlega: 'Hauteskundeetako eserlekuen banaketa zenbaketarekin iristen da (hauteskundeen eguna: {fecha}).',
    esperaH: 'Zenbat denbora behar da Gobernua izateko?', esperaNota: 'Hauteskundeetatik presidenteak kargua hartu arteko egunak', esperaRepeticion: '2015-16 eta 2019, hauteskundeak errepikatuta. Iturria:',
    marcadorH: 'Gobernuaren markagailua', desdeToma: 'Kargua hartu zuenetik ({fecha})', puntoPartida: 'Abiapuntua. Kargua hartzen den egunean hasten da kontatzen.',
    desdeValor: '{cambio}, abiapuntua: {valor} ({periodo})', sinNuevos: 'Datu berririk ez kargua hartu zuenetik', desdeVacio: 'Kargua hartu zuenetik: —',
    marcadorNota: 'Abiapuntua kargua hartu aurretik amaitzen den aldi bateko azken datua da. Datu askok urtaroaren arabera aldatzen dira: fitxa bakoitzak urtebete lehenagokoarekin ere alderatzen du. Arlo bateko datuak ez dira Gobernuaren mende bakarrik; hemen ez zaie kausarik egozten.',
    leyes: 'Legeak', leyesDesde: 'Kargua hartu zuenetik. BOE', leyesCuentan: 'Kargua hartzen denetik kontatzen dira. BOE', decretos: 'Errege lege-dekretuak', decretosNota: 'Gero Kongresuak baliozkotu behar dituenak',
    cambios: 'Gobernuko aldaketak', cambiosNota: 'Ministroen izendapenak eta karguz kentzeak. BOE',
    pasosH: 'Gobernurako urratsak', pasosDe: '{h} / {t}', ahoraP: 'Orain: {p}', completados: 'Osatuak',
    seguimiento: 'Jarraipena', tabDiario: 'Egunerokoa', tabMinisterios: 'Ministerioka', filtrar: 'Iragazi egunerokoa', todo: 'Dena', fuente: 'Iturria:',
    ministeriosAviso: 'Gobernu berria izan arte jarduneko ministroak agertzen dira; kargua hartzen duenean, berriak, eta arlo bakoitzeko datuak egun horretatik hasten dira kontatzen. Arlo bateko datuak ez dira bere ministerioaren mende bakarrik: autonomia-erkidegoek, Europar Batasunak, ekonomiak eta egutegiak ere eragiten dute.',
    enFunciones: 'jardunean', sinDatos: 'Bere arloko estatistika ofizial aldizkakorik ez: haren arauak BOEn jarraitzen dira.',
    sinTitular: 'Titularrik gabe, noiztik: {fecha}.', despacha: 'Nork kudeatzen duen: {n}.', presidencia: 'Gobernuko Lehendakaritza', desdeTomaCorto: '{cambio} kargua hartu zuenetik',
    avisosH: 'Datu bakoitzaren berri ematen dizugu', avisosP: 'Markagailuko datu bakoitza, argitaratu bezain laster. Posta elektronikoz, nabigatzailean edo zure egutegian (gaztelaniaz).', avisame: 'Abisatu',
    sinLegislatura: 'Oraindik ez dago legegintzaldi berriaren daturik.',
    eleccionesT: 'Hauteskunde orokorrak: {top}', eleccionesX: 'Parte-hartzea: {p}. Gehiengo osoa: {m} eserleku. Emaitza: {r}.', resultadoProv: 'behin-behinekoa', resultadoDef: 'behin betikoa', normaX: 'BOEn argitaratua ({tipo}).',
    punto: 'puntu', puntos: 'puntu', leerEs: 'Irakurri orri hau gaztelaniaz',
  },
};

/** Estado del dato (provisional o estimado), como lo trae la serie. */
export const ESTADO_DATO: Record<string, Cuatro> = {
  provisional: ['provisional', 'provisional', 'provisional', 'behin-behinekoa'],
  estimado: ['estimated', 'estimat', 'estimado', 'zenbatetsia'],
  avance: ['preliminary', 'avançament', 'avance', 'aurrerapena'],
  definitivo: ['final', 'definitiu', 'definitivo', 'behin betikoa'],
};
export const estadoDatoL = (l: Idioma, e: string | undefined) => (e ? ESTADO_DATO[e]?.[K[l]] ?? e : undefined);

export const PIE_LEGISLATURA: Cuatro = ['How is the new Government doing?', 'Com va el nou Govern?', 'Como vai o novo Goberno?', 'Nola dabil Gobernu berria?'];
