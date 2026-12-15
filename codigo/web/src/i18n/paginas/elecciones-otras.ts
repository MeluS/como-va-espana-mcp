// /gobierno/elecciones/autonomicas/, /europeas/ y /municipales/ en inglés, catalán, gallego y euskera. Traducción a mano
// de las páginas en español y de SerieElecciones.astro y ResultadoEleccion.astro. Las siglas y los nombres de las
// candidaturas no se traducen. Las notas de cada elección se traducen por su texto en castellano (NOTAS_ELECCION): si
// llega una nueva sin traducir, sale en castellano con lang="es" y la prueba de traducciones avisa. En euskera las
// frases no pegan sufijos a una marca.
import type { Idioma } from '../unidades';
import { eleccionesHref } from './elecciones';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export type TipoOtras = 'autonomicas' | 'europeas' | 'municipales';

export const RUTA_OTRAS: Record<TipoOtras, Cuatro> = {
  autonomicas: ['regional', 'autonomiques', 'autonomicas', 'autonomikoak'],
  europeas: ['european', 'europees', 'europeas', 'europarlamentua'],
  municipales: ['local', 'municipals', 'municipais', 'udalak'],
};
export const otraEleccionHref = (l: Idioma, tipo: TipoOtras) => `${eleccionesHref(l)}${RUTA_OTRAS[tipo][K[l]]}/`;
export const esTipoOtras = (x: string | undefined): x is TipoOtras => x === 'autonomicas' || x === 'europeas' || x === 'municipales';

/** Escaños o concejales: detrás de una cifra, como cabecera de columna y «en juego». */
export const QUE_L: Record<'escanos' | 'concejales', Record<Idioma, { n: string; col: string; juego: string }>> = {
  escanos: {
    en: { n: 'seats', col: 'Seats', juego: 'Seats at stake' },
    ca: { n: 'escons', col: 'Escons', juego: 'Escons en joc' },
    gl: { n: 'escanos', col: 'Escanos', juego: 'Escanos en xogo' },
    eu: { n: 'eserleku', col: 'Eserlekuak', juego: 'Jokoan dauden eserlekuak' },
  },
  concejales: {
    en: { n: 'councillors', col: 'Councillors', juego: 'Councillors at stake' },
    ca: { n: 'regidors', col: 'Regidors', juego: 'Regidors en joc' },
    gl: { n: 'concelleiros', col: 'Concelleiros', juego: 'Concelleiros en xogo' },
    eu: { n: 'zinegotzi', col: 'Zinegotziak', juego: 'Jokoan dauden zinegotziak' },
  },
};

/** La tabla de resultados (ResultadoEleccion.astro). */
export type TextoTabla = { candidatura: string; cambio: string; voto: string; votos: string; nueva: string; otra: string; otras: string; resto: string; blanco: string; total: string; aria: string };
export const TABLA_L: Record<Idioma, TextoTabla> = {
  en: { candidatura: 'List', cambio: 'Change', voto: 'Vote', votos: 'Votes', nueva: 'new', otra: 'One other list', otras: '{n} other lists', resto: 'All other lists', blanco: 'Blank', total: 'Total', aria: 'Result: lists, votes and {que}' },
  ca: { candidatura: 'Candidatura', cambio: 'Canvi', voto: 'Vot', votos: 'Vots', nueva: 'nova', otra: 'Una altra candidatura', otras: 'Altres {n} candidatures', resto: 'La resta de candidatures', blanco: 'En blanc', total: 'Total', aria: 'Resultat: candidatures, vots i {que}' },
  gl: { candidatura: 'Candidatura', cambio: 'Cambio', voto: 'Voto', votos: 'Votos', nueva: 'nova', otra: 'Outra candidatura', otras: 'Outras {n} candidaturas', resto: 'O resto de candidaturas', blanco: 'En branco', total: 'Total', aria: 'Resultado: candidaturas, votos e {que}' },
  eu: { candidatura: 'Hautagaitza', cambio: 'Aldaketa', voto: 'Botoa', votos: 'Botoak', nueva: 'berria', otra: 'Beste hautagaitza bat', otras: 'Beste {n} hautagaitza', resto: 'Gainerako hautagaitzak', blanco: 'Zuriak', total: 'Guztira', aria: 'Emaitza: hautagaitzak, botoak eta {que}' },
};

/** Lo que comparten las tres páginas. */
export type TextoComun = { portada: string; gobierno: string; elecciones: string; estas: string; sinDatos: string; datosH: string; mas: string; generales: string; autonomicas: string; municipales: string; europeas: string; encuestas: string; leerEs: string; fuente: string };
export const COMUN_OTRAS: Record<Idioma, TextoComun> = {
  en: { portada: 'Home', gobierno: 'Government and politics', elecciones: 'Elections', estas: 'You are in', sinDatos: 'This page has no data yet.', datosH: 'Where these data come from', mas: 'More', generales: 'general elections', autonomicas: 'regional', municipales: 'local', europeas: 'European', encuestas: 'polls', leerEs: 'Read this page in Spanish', fuente: 'Source' },
  ca: { portada: 'Inici', gobierno: 'Govern i política', elecciones: 'Eleccions', estas: 'Ets a', sinDatos: 'Aquesta pàgina encara no té dades.', datosH: 'D\'on surten aquestes dades', mas: 'Més', generales: 'eleccions generals', autonomicas: 'autonòmiques', municipales: 'municipals', europeas: 'europees', encuestas: 'enquestes', leerEs: 'Llegir aquesta pàgina en castellà', fuente: 'Font' },
  gl: { portada: 'Inicio', gobierno: 'Goberno e política', elecciones: 'Eleccións', estas: 'Estás en', sinDatos: 'Esta páxina aínda non ten datos.', datosH: 'De onde saen estes datos', mas: 'Máis', generales: 'eleccións xerais', autonomicas: 'autonómicas', municipales: 'municipais', europeas: 'europeas', encuestas: 'enquisas', leerEs: 'Ler esta páxina en castelán', fuente: 'Fonte' },
  eu: { portada: 'Hasiera', gobierno: 'Gobernua eta politika', elecciones: 'Hauteskundeak', estas: 'Hemen zaude', sinDatos: 'Orri honek oraindik ez du daturik.', datosH: 'Nondik datozen datu hauek', mas: 'Gehiago', generales: 'hauteskunde orokorrak', autonomicas: 'autonomikoak', municipales: 'udal hauteskundeak', europeas: 'Europakoak', encuestas: 'inkestak', leerEs: 'Irakurri orri hau gaztelaniaz', fuente: 'Iturria' },
};

/** Europeas y municipales (SerieElecciones.astro): lo común a las dos. */
export type TextoSerie = {
  kicker: string; pUltimas: string; pPart: string; pTodas: string; partEn: string; votantesDe: string; enAnio: string; puntosDe: string;
  resultadoH: string; ganador: string; fuente: string; verFuente: string; csv: string; eleccionesK: string; partH: string; partLead: string; partSerie: string;
  eleccionH: string; eleccionNota: string; eleccion: string; primera: string; segunda: string; resumen: string; proclamacion: string; ampliacion: string; censo: string; datosP: string;
};
export const SERIE_L: Record<Idioma, TextoSerie> = {
  en: {
    kicker: '{nombre} · {n} since {anio}', pUltimas: 'The {anio} election', pPart: 'Turnout', pTodas: 'All, since {anio}', partEn: 'Turnout in {anio}', votantesDe: '{v} voters out of {c}', enAnio: 'In {anio}', puntosDe: '{d} points from {a} to {b}',
    resultadoH: 'The {anio} result', ganador: '{p} was the list with the most votes: {v}, {pct} of the valid vote, and {s} {que} out of {t}.', fuente: 'Source: {atrib}, which collects {fuente} ({lic}).', verFuente: 'See the source', csv: 'Download all the elections (CSV)',
    eleccionesK: '{n} elections', partH: 'Turnout since {anio}', partLead: 'The highest was in {alta} ({va}) and the lowest in {baja} ({vb}). In the latest, {pct} of the register voted.', partSerie: 'Turnout',
    eleccionH: 'Election by election', eleccionNota: 'The two lists with the most votes in each election, with their percentage of the valid vote and their {que}. Below, the full result of each one.', eleccion: 'Election', primera: 'First', segunda: 'Second',
    resumen: 'Turnout: {pct} · {p}, {v}', proclamacion: 'Proclamation of those elected', ampliacion: 'Agreement on the extra seats', censo: 'Register: {c} · Voters: {v} · Invalid: {nu}',
    datosP: 'From the results table in each election\'s article on the English Wikipedia ({lic}), which collects {fuente}. The Ministry of the Interior does not allow its results to be downloaded automatically.',
  },
  ca: {
    kicker: '{nombre} · {n} des del {anio}', pUltimas: 'Les del {anio}', pPart: 'Participació', pTodas: 'Totes, des del {anio}', partEn: 'Participació el {anio}', votantesDe: '{v} votants de {c}', enAnio: 'El {anio}', puntosDe: '{d} punts del {a} al {b}',
    resultadoH: 'El resultat del {anio}', ganador: '{p} va ser la candidatura amb més vots: {v}, el {pct} del vot vàlid, i {s} {que} de {t}.', fuente: 'Font: {atrib}, que recull {fuente} ({lic}).', verFuente: 'Veure la font', csv: 'Descarregar totes les eleccions (CSV)',
    eleccionesK: '{n} eleccions', partH: 'La participació des del {anio}', partLead: 'La més alta va ser la del {alta} ({va}) i la més baixa, la del {baja} ({vb}). A l\'última va votar el {pct} del cens.', partSerie: 'Participació',
    eleccionH: 'Elecció a elecció', eleccionNota: 'Les dues candidatures amb més vots a cada convocatòria, amb el seu percentatge del vot vàlid i els seus {que}. A sota, el resultat complet de cadascuna.', eleccion: 'Elecció', primera: 'Primera', segunda: 'Segona',
    resumen: 'Participació: {pct} · {p}, {v}', proclamacion: 'Proclamació d\'electes', ampliacion: 'Acord d\'ampliació', censo: 'Cens: {c} · Votants: {v} · Nuls: {nu}',
    datosP: 'De la taula de resultats de l\'article de cada elecció a la Wikipedia en anglès ({lic}), que recull {fuente}. El Ministeri de l\'Interior no deixa descarregar els seus resultats de manera automàtica.',
  },
  gl: {
    kicker: '{nombre} · {n} desde {anio}', pUltimas: 'As de {anio}', pPart: 'Participación', pTodas: 'Todas, desde {anio}', partEn: 'Participación en {anio}', votantesDe: '{v} votantes de {c}', enAnio: 'En {anio}', puntosDe: '{d} puntos de {a} a {b}',
    resultadoH: 'O resultado de {anio}', ganador: '{p} foi a candidatura con máis votos: {v}, o {pct} do voto válido, e {s} {que} de {t}.', fuente: 'Fonte: {atrib}, que recolle {fuente} ({lic}).', verFuente: 'Ver a fonte', csv: 'Descargar todas as eleccións (CSV)',
    eleccionesK: '{n} eleccións', partH: 'A participación desde {anio}', partLead: 'A máis alta foi a de {alta} ({va}) e a máis baixa, a de {baja} ({vb}). Na última votou o {pct} do censo.', partSerie: 'Participación',
    eleccionH: 'Elección a elección', eleccionNota: 'As dúas candidaturas con máis votos en cada convocatoria, coa súa porcentaxe do voto válido e os seus {que}. Debaixo, o resultado completo de cada unha.', eleccion: 'Elección', primera: 'Primeira', segunda: 'Segunda',
    resumen: 'Participación: {pct} · {p}, {v}', proclamacion: 'Proclamación de electos', ampliacion: 'Acordo de ampliación', censo: 'Censo: {c} · Votantes: {v} · Nulos: {nu}',
    datosP: 'Da táboa de resultados do artigo de cada elección na Wikipedia en inglés ({lic}), que recolle {fuente}. O Ministerio do Interior non deixa descargar os seus resultados de forma automática.',
  },
  eu: {
    kicker: '{nombre} · {n}, {anio}. urtetik', pUltimas: '{anio}. urtekoak', pPart: 'Parte-hartzea', pTodas: 'Guztiak, {anio}. urtetik', partEn: 'Parte-hartzea ({anio})', votantesDe: '{v} hautesle, guztira {c}', enAnio: '{anio}', puntosDe: '{d} puntu ({a} – {b})',
    resultadoH: '{anio}. urteko emaitza', ganador: '{p}: boto gehien izan zituen hautagaitza; {v} boto, baliozko botoen {pct}, eta {s} {que}, guztira {t}.', fuente: 'Iturria: {atrib}; {fuente} biltzen ditu ({lic}).', verFuente: 'Ikusi iturria', csv: 'Deskargatu hauteskunde guztiak (CSV)',
    eleccionesK: '{n} hauteskunde', partH: 'Parte-hartzea {anio}. urtetik', partLead: 'Handiena: {alta} ({va}); txikiena: {baja} ({vb}). Azkenekoetan, erroldaren {pct} joan zen bozkatzera.', partSerie: 'Parte-hartzea',
    eleccionH: 'Hauteskundez hauteskunde', eleccionNota: 'Deialdi bakoitzean boto gehien izan zituzten bi hautagaitzak, baliozko botoen ehunekoarekin eta beren {que} kopuruarekin. Azpian, bakoitzaren emaitza osoa.', eleccion: 'Hauteskundeak', primera: 'Lehena', segunda: 'Bigarrena',
    resumen: 'Parte-hartzea: {pct} · {p}, {v}', proclamacion: 'Hautetsien aldarrikapena', ampliacion: 'Handitze-erabakia', censo: 'Errolda: {c} · Hautesleak: {v} · Baliogabeak: {nu}',
    datosP: 'Hauteskunde bakoitzak ingelesezko Wikipedian duen artikuluko emaitza-taulatik ({lic}); {fuente} biltzen ditu. Barne Ministerioak ez du uzten bere emaitzak modu automatikoan deskargatzen.',
  },
};

/** Lo propio de las europeas y de las municipales. `entrada` lleva {ult}, que es `ult` con la fecha y el número de elegidos. */
export type TextoTipo = { title: string; description: string; descUlt: string; nombre: string; miga: string; titulo: string; resaltado: string; entrada: string; ult: string; orden: string; fuenteTexto: string; notas: [string, string]; aria: string };
export const TIPO_L: Record<'europeas' | 'municipales', Record<Idioma, TextoTipo>> = {
  europeas: {
    en: {
      title: 'European elections in Spain: results since 1987', description: 'Results of the European Parliament elections in Spain since 1987: turnout, votes and seats for each list.', descUlt: ' The latest were held on {fecha}.',
      nombre: 'European elections', miga: 'European', titulo: 'What Spain votes', resaltado: 'for Europe',
      entrada: 'The results in Spain of the elections to the European Parliament since 1987, the first after joining the European Community{ult}.', ult: '. The latest were held on {fecha} and {n} MEPs were elected',
      orden: 'The whole of Spain is a single constituency and there is no minimum percentage to enter the seat allocation. The lists shown are those with a seat or with at least 1% of the valid vote.',
      fuenteTexto: 'the official results of the Central Electoral Board and the Ministry of the Interior',
      notas: ['Vote percentages are of the valid vote and turnout, of the electoral register. The number of MEPs Spain elects has changed with the enlargements of the Union and with the departure of the United Kingdom.', 'Many lists are coalitions that only exist for these elections: they go under the name they stood with. “Change” is the seats each one wins or loses compared with the previous election, according to the source.'],
      aria: 'Turnout in the European elections from {a} to {b}',
    },
    ca: {
      title: 'Eleccions europees a Espanya: resultats des del 1987', description: 'Resultats de les eleccions al Parlament Europeu a Espanya des del 1987: participació, vots i escons de cada candidatura.', descUlt: ' Les últimes, del {fecha}.',
      nombre: 'Eleccions europees', miga: 'Europees', titulo: 'Què vota Espanya', resaltado: 'per a Europa',
      entrada: 'Els resultats a Espanya de les eleccions al Parlament Europeu des del 1987, les primeres després de l\'entrada a la Comunitat Europea{ult}.', ult: '. Les últimes van ser el {fecha} i es van escollir {n} eurodiputats',
      orden: 'Tota Espanya és una sola circumscripció i no hi ha percentatge mínim per entrar en el repartiment. Es mostren les candidatures amb escó o amb almenys l\'1 % del vot vàlid.',
      fuenteTexto: 'els resultats oficials de la Junta Electoral Central i del Ministeri de l\'Interior',
      notas: ['Els percentatges de vot són sobre el vot vàlid i la participació, sobre el cens. El nombre d\'eurodiputats que escull Espanya ha canviat amb les ampliacions de la Unió i amb la sortida del Regne Unit.', 'Moltes candidatures són coalicions que només existeixen per a aquestes eleccions: van amb el nom amb què es van presentar. «Canvi» són els escons que guanya o perd respecte a les anteriors, segons la font.'],
      aria: 'Participació a les eleccions europees del {a} al {b}',
    },
    gl: {
      title: 'Eleccións europeas en España: resultados desde 1987', description: 'Resultados das eleccións ao Parlamento Europeo en España desde 1987: participación, votos e escanos de cada candidatura.', descUlt: ' As últimas, do {fecha}.',
      nombre: 'Eleccións europeas', miga: 'Europeas', titulo: 'Que vota España', resaltado: 'para Europa',
      entrada: 'Os resultados en España das eleccións ao Parlamento Europeo desde 1987, as primeiras tras a entrada na Comunidade Europea{ult}.', ult: '. As últimas foron o {fecha} e elixíronse {n} eurodeputados',
      orden: 'Toda España é unha soa circunscrición e non hai porcentaxe mínima para entrar no reparto. Amósanse as candidaturas con escano ou con polo menos o 1 % do voto válido.',
      fuenteTexto: 'os resultados oficiais da Xunta Electoral Central e do Ministerio do Interior',
      notas: ['As porcentaxes de voto son sobre o voto válido e a participación, sobre o censo. O número de eurodeputados que elixe España cambiou coas ampliacións da Unión e coa saída do Reino Unido.', 'Moitas candidaturas son coalicións que só existen para estas eleccións: van co nome co que se presentaron. «Cambio» son os escanos que gaña ou perde respecto ás anteriores, segundo a fonte.'],
      aria: 'Participación nas eleccións europeas de {a} a {b}',
    },
    eu: {
      title: 'Europako hauteskundeak Espainian: emaitzak 1987tik', description: 'Europako Parlamenturako hauteskundeen emaitzak Espainian 1987tik: hautagaitza bakoitzaren parte-hartzea, botoak eta eserlekuak.', descUlt: ' Azkenak: {fecha}.',
      nombre: 'Europako hauteskundeak', miga: 'Europakoak', titulo: 'Zer bozkatzen du Espainiak', resaltado: 'Europarako',
      entrada: 'Europako Parlamenturako hauteskundeen emaitzak Espainian 1987tik; Europako Erkidegoan sartu ondorengo lehenak izan ziren{ult}.', ult: '. Azkenak: {fecha}; {n} eurodiputatu aukeratu ziren',
      orden: 'Espainia osoa barruti bakarra da, eta ez dago gutxieneko ehunekorik banaketan sartzeko. Eserlekua edo baliozko botoen % 1 gutxienez lortu zuten hautagaitzak erakusten dira.',
      fuenteTexto: 'Hauteskunde Batzorde Zentralaren eta Barne Ministerioaren emaitza ofizialak',
      notas: ['Boto-ehunekoak baliozko botoen gainean daude, eta parte-hartzea erroldaren gainean. Espainiak aukeratzen dituen eurodiputatuen kopurua aldatu egin da Batasunaren handitzeekin eta Erresuma Batuaren irteerarekin.', 'Hautagaitza asko hauteskunde hauetarako bakarrik dauden koalizioak dira: aurkeztu ziren izenarekin agertzen dira. «Aldaketa»: aurreko hauteskundeekin alderatuta irabazten edo galtzen dituen eserlekuak, iturriaren arabera.'],
      aria: 'Parte-hartzea Europako hauteskundeetan, {a} – {b}',
    },
  },
  municipales: {
    en: {
      title: 'Local elections: results across Spain since 1979', description: 'The total for all of Spain in the local elections since 1979: turnout, votes and councillors for each list.', descUlt: ' The latest were held on {fecha}.',
      nombre: 'Local elections', miga: 'Local', titulo: 'What is voted in', resaltado: 'the town halls',
      entrada: 'The total for all of Spain in the local elections since 1979{ult}.', ult: '. The latest were held on {fecha} and {n} councillors were elected in more than 8,000 municipalities',
      orden: 'Ordered by councillors. Having more councillors is not having more votes: in small municipalities far fewer votes are needed per councillor. The lists shown are those with at least 0.5% of the valid vote; the rest, with their councillors, are added together.',
      fuenteTexto: 'the official results of the Ministry of the Interior',
      notas: ['It is the sum of all the municipalities, not the result of each town hall: who governs in each one depends on its council and on pacts. Vote percentages are of the valid vote and turnout, of the electoral register.', 'Each list goes under the name it stood with that year; local coalitions of the same party are added up as the source does. “Change” is the councillors each one wins or loses compared with the previous election, according to the source.'],
      aria: 'Turnout in the local elections from {a} to {b}',
    },
    ca: {
      title: 'Eleccions municipals: resultats a tota Espanya des del 1979', description: 'La suma de tota Espanya de les eleccions municipals des del 1979: participació, vots i regidors de cada candidatura.', descUlt: ' Les últimes, del {fecha}.',
      nombre: 'Eleccions municipals', miga: 'Municipals', titulo: 'Què es vota', resaltado: 'als ajuntaments',
      entrada: 'La suma de tota Espanya de les eleccions municipals des del 1979{ult}.', ult: '. Les últimes van ser el {fecha} i es van escollir {n} regidors a més de 8.000 municipis',
      orden: 'Ordenades per regidors. Tenir més regidors no és tenir més vots: als municipis petits calen molts menys vots per regidor. Es mostren les candidatures amb almenys el 0,5 % del vot vàlid; la resta, amb els seus regidors, van sumades.',
      fuenteTexto: 'els resultats oficials del Ministeri de l\'Interior',
      notas: ['És la suma de tots els municipis, no el resultat de cada ajuntament: qui governa a cadascun depèn del seu ple i dels pactes. Els percentatges de vot són sobre el vot vàlid i la participació, sobre el cens.', 'Cada candidatura va amb el nom amb què es va presentar aquell any; les coalicions locals d\'un mateix partit se sumen com ho fa la font. «Canvi» són els regidors que guanya o perd respecte a les anteriors, segons la font.'],
      aria: 'Participació a les eleccions municipals del {a} al {b}',
    },
    gl: {
      title: 'Eleccións municipais: resultados en toda España desde 1979', description: 'A suma de toda España das eleccións municipais desde 1979: participación, votos e concelleiros de cada candidatura.', descUlt: ' As últimas, do {fecha}.',
      nombre: 'Eleccións municipais', miga: 'Municipais', titulo: 'Que se vota', resaltado: 'nos concellos',
      entrada: 'A suma de toda España das eleccións municipais desde 1979{ult}.', ult: '. As últimas foron o {fecha} e elixíronse {n} concelleiros en máis de 8.000 concellos',
      orden: 'Ordenadas por concelleiros. Ter máis concelleiros non é ter máis votos: nos concellos pequenos fan falta moitos menos votos por concelleiro. Amósanse as candidaturas con polo menos o 0,5 % do voto válido; o resto, cos seus concelleiros, vai sumado.',
      fuenteTexto: 'os resultados oficiais do Ministerio do Interior',
      notas: ['É a suma de todos os concellos, non o resultado de cada un: quen goberna en cada concello depende do seu pleno e dos pactos. As porcentaxes de voto son sobre o voto válido e a participación, sobre o censo.', 'Cada candidatura vai co nome co que se presentou ese ano; as coalicións locais dun mesmo partido súmanse como o fai a fonte. «Cambio» son os concelleiros que gaña ou perde respecto ás anteriores, segundo a fonte.'],
      aria: 'Participación nas eleccións municipais de {a} a {b}',
    },
    eu: {
      title: 'Udal hauteskundeak: emaitzak Espainia osoan 1979tik', description: 'Udal hauteskundeen batura Espainia osoan 1979tik: hautagaitza bakoitzaren parte-hartzea, botoak eta zinegotziak.', descUlt: ' Azkenak: {fecha}.',
      nombre: 'Udal hauteskundeak', miga: 'Udalak', titulo: 'Zer bozkatzen da', resaltado: 'udaletan',
      entrada: 'Udal hauteskundeen batura Espainia osoan 1979tik{ult}.', ult: '. Azkenak: {fecha}; {n} zinegotzi aukeratu ziren 8.000 udalerri baino gehiagotan',
      orden: 'Zinegotzien arabera ordenatuta. Zinegotzi gehiago izatea ez da boto gehiago izatea: udalerri txikietan askoz boto gutxiago behar dira zinegotzi bakoitzeko. Baliozko botoen % 0,5 gutxienez lortu zuten hautagaitzak erakusten dira; gainerakoak, beren zinegotziekin, batuta doaz.',
      fuenteTexto: 'Barne Ministerioaren emaitza ofizialak',
      notas: ['Udalerri guztien batura da, ez udal bakoitzaren emaitza: udal bakoitzean nork gobernatzen duen bere osoko bilkuraren eta itunen araberakoa da. Boto-ehunekoak baliozko botoen gainean daude, eta parte-hartzea erroldaren gainean.', 'Hautagaitza bakoitza urte hartan aurkeztu zen izenarekin doa; alderdi bereko tokiko koalizioak iturriak egiten duen bezala batzen dira. «Aldaketa»: aurreko hauteskundeekin alderatuta irabazten edo galtzen dituen zinegotziak, iturriaren arabera.'],
      aria: 'Parte-hartzea udal hauteskundeetan, {a} – {b}',
    },
  },
};

/** La página de las autonómicas. */
export type TextoAutonomicas = {
  title: string; description: string; nombre: string; miga: string; kicker: string; h1: string; h1Hl: string; lead: string; pTodas: string; pUna: string; pQuien: string;
  absH: string; deN: string; absP: string; primeraH: string; enN: string; y: string; primeraP: string; tablaH: string; tablaNota: string;
  comunidad: string; fecha: string; mayoria: string; de: string; si: string; no: string; fuente: string; descargar: string; unaH: string; unaNota: string;
  voto: string; mayAbs: string; mayNo: string; preside: string; quien: string; datosDe: string; verFuente: string; datosP: string; datosNota: string;
};
export const AUTONOMICAS_L: Record<Idioma, TextoAutonomicas> = {
  en: {
    title: 'Regional elections: results in each region', description: 'The result of the latest regional elections in the {n} autonomous communities and cities: turnout, seats and votes for each list.',
    nombre: 'Regional elections', miga: 'Regional', kicker: 'Regional elections · {n} parliaments', h1: 'What was voted in', h1Hl: 'each region',
    lead: 'The result of the latest election to the parliament of each autonomous community and city. The most recent: {name}, {fecha}.', pTodas: 'All, in one table', pUna: 'Region by region', pQuien: 'Who governs',
    absH: 'With an absolute majority', deN: 'of {n}', absP: 'Parliaments in which one list has more than half of the seats', primeraH: 'Largest party in seats', enN: '{p} in {n}', y: 'And {lista}. ', primeraP: 'Being first is not governing: it depends on the pacts',
    tablaH: 'All {n}, in one table', tablaNota: 'The two lists with the most seats in each parliament. Highest turnout: {alta} ({va}); lowest: {baja} ({vb}). They are not from the same day, so they cannot simply be compared.',
    comunidad: 'Region', fecha: 'Date', mayoria: 'Absolute majority', de: 'of {t}', si: 'Yes', no: 'No ({m})',
    fuente: 'Source: {atrib}, in each election\'s article, which collects the official results from the electoral boards and the regional governments ({lic}).', descargar: 'Download (CSV)',
    unaH: 'Region by region', unaNota: 'The lists with a seat or with at least 1% of the valid vote. “Change” is the seats each one wins or loses compared with the previous election.',
    voto: '{pct} of the register voted ({v} out of {c}). {p} was the list with the most seats: {s} out of {t}', mayAbs: ', an absolute majority', mayNo: '; the absolute majority is {m}',
    preside: 'The government is led by {pres} ({party}).', quien: 'Who governs in each region', datosDe: 'Data for this region', verFuente: 'Source',
    datosP: 'From the results table in each election\'s article on the English Wikipedia ({lic}), which collects the official figures from each electoral board and the regional governments. The Ministry of the Interior does not organise these elections and there is no single official file with all of them.',
    datosNota: 'Vote percentages are of the valid vote and turnout, of the electoral register. Each list goes under the name it stood with in that region. When a region votes again, its result replaces the previous one.',
  },
  ca: {
    title: 'Eleccions autonòmiques: resultats a cada comunitat', description: 'El resultat de les últimes eleccions autonòmiques a les {n} comunitats i ciutats autònomes: participació, escons i vots de cada candidatura.',
    nombre: 'Eleccions autonòmiques', miga: 'Autonòmiques', kicker: 'Eleccions autonòmiques · {n} parlaments', h1: 'Què es va votar a', h1Hl: 'cada comunitat',
    lead: 'El resultat de les últimes eleccions al parlament de cada comunitat i ciutat autònoma. Les més recents: {name}, {fecha}.', pTodas: 'Totes, en una taula', pUna: 'Comunitat a comunitat', pQuien: 'Qui governa',
    absH: 'Amb majoria absoluta', deN: 'de {n}', absP: 'Parlaments en què una candidatura té més de la meitat dels escons', primeraH: 'Primera força en escons', enN: '{p} a {n}', y: 'I {lista}. ', primeraP: 'Ser la primera no és governar: depèn dels pactes',
    tablaH: 'Les {n}, en una taula', tablaNota: 'Les dues candidatures amb més escons a cada parlament. La participació més alta: {alta} ({va}); la més baixa: {baja} ({vb}). No són del mateix dia, així que no es comparen sense més.',
    comunidad: 'Comunitat', fecha: 'Data', mayoria: 'Majoria absoluta', de: 'de {t}', si: 'Sí', no: 'No ({m})',
    fuente: 'Font: {atrib}, a l\'article de cada elecció, que recull els resultats oficials de les juntes electorals i dels governs autonòmics ({lic}).', descargar: 'Descarregar (CSV)',
    unaH: 'Comunitat a comunitat', unaNota: 'Les candidatures amb escó o amb almenys l\'1 % del vot vàlid. «Canvi» són els escons que guanya o perd respecte a les eleccions anteriors.',
    voto: 'Va votar el {pct} del cens ({v} de {c}). {p} va ser la candidatura amb més escons: {s} de {t}', mayAbs: ', majoria absoluta', mayNo: '; la majoria absoluta són {m}',
    preside: 'Presideix el govern {pres} ({party}).', quien: 'Qui governa a cada comunitat', datosDe: 'Dades de la comunitat', verFuente: 'Font',
    datosP: 'De la taula de resultats de l\'article de cada elecció a la Wikipedia en anglès ({lic}), que recull les xifres oficials de cada junta electoral i dels governs autonòmics. El Ministeri de l\'Interior no organitza aquestes eleccions i no hi ha un fitxer oficial únic amb totes.',
    datosNota: 'Els percentatges de vot són sobre el vot vàlid i la participació, sobre el cens. Cada candidatura va amb el nom amb què es va presentar a aquella comunitat. Quan una comunitat torni a votar, el seu resultat substituirà l\'anterior.',
  },
  gl: {
    title: 'Eleccións autonómicas: resultados en cada comunidade', description: 'O resultado das últimas eleccións autonómicas nas {n} comunidades e cidades autónomas: participación, escanos e votos de cada candidatura.',
    nombre: 'Eleccións autonómicas', miga: 'Autonómicas', kicker: 'Eleccións autonómicas · {n} parlamentos', h1: 'Que se votou en', h1Hl: 'cada comunidade',
    lead: 'O resultado das últimas eleccións ao parlamento de cada comunidade e cidade autónoma. As máis recentes: {name}, {fecha}.', pTodas: 'Todas, nunha táboa', pUna: 'Comunidade a comunidade', pQuien: 'Quen goberna',
    absH: 'Con maioría absoluta', deN: 'de {n}', absP: 'Parlamentos nos que unha candidatura ten máis da metade dos escanos', primeraH: 'Primeira forza en escanos', enN: '{p} en {n}', y: 'E {lista}. ', primeraP: 'Ser a primeira non é gobernar: depende dos pactos',
    tablaH: 'As {n}, nunha táboa', tablaNota: 'As dúas candidaturas con máis escanos en cada parlamento. A participación máis alta: {alta} ({va}); a máis baixa: {baja} ({vb}). Non son do mesmo día, así que non se comparan sen máis.',
    comunidad: 'Comunidade', fecha: 'Data', mayoria: 'Maioría absoluta', de: 'de {t}', si: 'Si', no: 'Non ({m})',
    fuente: 'Fonte: {atrib}, no artigo de cada elección, que recolle os resultados oficiais das xuntas electorais e dos gobernos autonómicos ({lic}).', descargar: 'Descargar (CSV)',
    unaH: 'Comunidade a comunidade', unaNota: 'As candidaturas con escano ou con polo menos o 1 % do voto válido. «Cambio» son os escanos que gaña ou perde respecto ás eleccións anteriores.',
    voto: 'Votou o {pct} do censo ({v} de {c}). {p} foi a candidatura con máis escanos: {s} de {t}', mayAbs: ', maioría absoluta', mayNo: '; a maioría absoluta son {m}',
    preside: 'Preside o goberno {pres} ({party}).', quien: 'Quen goberna en cada comunidade', datosDe: 'Datos da comunidade', verFuente: 'Fonte',
    datosP: 'Da táboa de resultados do artigo de cada elección na Wikipedia en inglés ({lic}), que recolle as cifras oficiais de cada xunta electoral e dos gobernos autonómicos. O Ministerio do Interior non organiza estas eleccións e non hai un ficheiro oficial único con todas.',
    datosNota: 'As porcentaxes de voto son sobre o voto válido e a participación, sobre o censo. Cada candidatura vai co nome co que se presentou nesa comunidade. Cando unha comunidade volva votar, o seu resultado substituirá o anterior.',
  },
  eu: {
    title: 'Hauteskunde autonomikoak: emaitzak erkidego bakoitzean', description: 'Azken hauteskunde autonomikoen emaitza {n} autonomia erkidego eta hirietan: hautagaitza bakoitzaren parte-hartzea, eserlekuak eta botoak.',
    nombre: 'Hauteskunde autonomikoak', miga: 'Autonomikoak', kicker: 'Hauteskunde autonomikoak · {n} parlamentu', h1: 'Zer bozkatu zen', h1Hl: 'erkidego bakoitzean',
    lead: 'Autonomia erkidego eta hiri bakoitzeko parlamenturako azken hauteskundeen emaitza. Berrienak: {name}, {fecha}.', pTodas: 'Guztiak, taula batean', pUna: 'Erkidegoz erkidego', pQuien: 'Nork gobernatzen du',
    absH: 'Gehiengo osoarekin', deN: '/ {n}', absP: 'Hautagaitza batek eserlekuen erdia baino gehiago dituen parlamentuak', primeraH: 'Lehen indarra eserlekuetan', enN: '{p}: {n}', y: 'Eta {lista}. ', primeraP: 'Lehena izatea ez da gobernatzea: itunen araberakoa da',
    tablaH: '{n} parlamentuak, taula batean', tablaNota: 'Parlamentu bakoitzean eserleku gehien izan zituzten bi hautagaitzak. Parte-hartze handiena: {alta} ({va}); txikiena: {baja} ({vb}). Ez dira egun berekoak; beraz, ezin dira besterik gabe alderatu.',
    comunidad: 'Erkidegoa', fecha: 'Data', mayoria: 'Gehiengo osoa', de: '/ {t}', si: 'Bai', no: 'Ez ({m})',
    fuente: 'Iturria: {atrib}, hauteskunde bakoitzaren artikuluan; hauteskunde-batzordeen eta autonomia-gobernuen emaitza ofizialak biltzen ditu ({lic}).', descargar: 'Deskargatu (CSV)',
    unaH: 'Erkidegoz erkidego', unaNota: 'Eserlekua edo baliozko botoen % 1 gutxienez lortu zuten hautagaitzak. «Aldaketa»: aurreko hauteskundeekin alderatuta irabazten edo galtzen dituen eserlekuak.',
    voto: 'Erroldaren {pct} joan zen bozkatzera ({v}, guztira {c}). {p}: eserleku gehien izan zituen hautagaitza; {s}, guztira {t}', mayAbs: ', gehiengo osoa', mayNo: '; gehiengo osoa {m} eserleku dira',
    preside: 'Gobernuko presidentea: {pres} ({party}).', quien: 'Nork gobernatzen du erkidego bakoitzean', datosDe: 'Erkidegoaren datuak', verFuente: 'Iturria',
    datosP: 'Hauteskunde bakoitzak ingelesezko Wikipedian duen artikuluko emaitza-taulatik ({lic}); hauteskunde-batzorde bakoitzaren eta autonomia-gobernuen zifra ofizialak biltzen ditu. Barne Ministerioak ez ditu hauteskunde hauek antolatzen, eta ez dago guztiak biltzen dituen fitxategi ofizial bakarrik.',
    datosNota: 'Boto-ehunekoak baliozko botoen gainean daude, eta parte-hartzea erroldaren gainean. Hautagaitza bakoitza erkidego horretan aurkeztu zen izenarekin doa. Erkidego batek berriro bozkatzen duenean, haren emaitzak aurrekoa ordeztuko du.',
  },
};

/** La cámara que se elige en cada comunidad, por su nombre en castellano. */
export const CAMARAS: Record<string, Cuatro> = {
  'Parlamento de Andalucía': ['Parliament of Andalusia', 'Parlament d\'Andalusia', 'Parlamento de Andalucía', 'Andaluziako Parlamentua'],
  'Cortes de Aragón': ['Cortes of Aragon', 'Corts d\'Aragó', 'Cortes de Aragón', 'Aragoiko Gorteak'],
  'Junta General del Principado de Asturias': ['General Junta of the Principality of Asturias', 'Junta General del Principat d\'Astúries', 'Xunta Xeral do Principado de Asturias', 'Asturiasko Printzerriko Batzar Nagusia'],
  'Parlamento de las Islas Baleares': ['Parliament of the Balearic Islands', 'Parlament de les Illes Balears', 'Parlamento das Illas Baleares', 'Balear Uharteetako Parlamentua'],
  'Parlamento de Canarias': ['Parliament of the Canary Islands', 'Parlament de Canàries', 'Parlamento de Canarias', 'Kanarietako Parlamentua'],
  'Parlamento de Cantabria': ['Parliament of Cantabria', 'Parlament de Cantàbria', 'Parlamento de Cantabria', 'Kantabriako Parlamentua'],
  'Cortes de Castilla y León': ['Cortes of Castile and León', 'Corts de Castella i Lleó', 'Cortes de Castela e León', 'Gaztela eta Leongo Gorteak'],
  'Cortes de Castilla-La Mancha': ['Cortes of Castilla–La Mancha', 'Corts de Castella-la Manxa', 'Cortes de Castela-A Mancha', 'Gaztela-Mantxako Gorteak'],
  'Parlamento de Cataluña': ['Parliament of Catalonia', 'Parlament de Catalunya', 'Parlamento de Cataluña', 'Kataluniako Parlamentua'],
  'Cortes Valencianas': ['Corts Valencianes', 'Corts Valencianes', 'Cortes Valencianas', 'Valentziako Gorteak'],
  'Asamblea de Extremadura': ['Assembly of Extremadura', 'Assemblea d\'Extremadura', 'Asemblea de Estremadura', 'Extremadurako Biltzarra'],
  'Parlamento de Galicia': ['Parliament of Galicia', 'Parlament de Galícia', 'Parlamento de Galicia', 'Galiziako Parlamentua'],
  'Asamblea de Madrid': ['Assembly of Madrid', 'Assemblea de Madrid', 'Asemblea de Madrid', 'Madrilgo Biltzarra'],
  'Asamblea Regional de Murcia': ['Regional Assembly of Murcia', 'Assemblea Regional de Múrcia', 'Asemblea Rexional de Murcia', 'Murtziako Eskualde Biltzarra'],
  'Parlamento de Navarra': ['Parliament of Navarre', 'Parlament de Navarra', 'Parlamento de Navarra', 'Nafarroako Parlamentua'],
  'Parlamento Vasco': ['Basque Parliament', 'Parlament Basc', 'Parlamento Vasco', 'Eusko Legebiltzarra'],
  'Parlamento de La Rioja': ['Parliament of La Rioja', 'Parlament de La Rioja', 'Parlamento da Rioxa', 'Errioxako Parlamentua'],
  'Asamblea de Ceuta': ['Assembly of Ceuta', 'Assemblea de Ceuta', 'Asemblea de Ceuta', 'Ceutako Biltzarra'],
  'Asamblea de Melilla': ['Assembly of Melilla', 'Assemblea de Melilla', 'Asemblea de Melilla', 'Melillako Biltzarra'],
};

/** Las notas de cada elección, por su texto en castellano (data/elecciones/*.json). */
export const NOTAS_ELECCION: Record<string, Cuatro> = {
  'Canarias vota con dos papeletas. Los votos son los de las circunscripciones insulares, que eligen 61 de los 70 escaños; los otros 9 salen de una lista autonómica.': [
    'The Canary Islands vote with two ballots. The votes are those of the island constituencies, which elect 61 of the 70 seats; the other 9 come from a regional list.',
    'Canàries vota amb dues paperetes. Els vots són els de les circumscripcions insulars, que escullen 61 dels 70 escons; els altres 9 surten d\'una llista autonòmica.',
    'Canarias vota con dúas papeletas. Os votos son os das circunscricións insulares, que elixen 61 dos 70 escanos; os outros 9 saen dunha lista autonómica.',
    'Kanariek bi txartelekin bozkatzen dute. Botoak uharteetako barrutietakoak dira, eta horiek 70 eserlekuetatik 61 aukeratzen dituzte; beste 9ak autonomia-zerrenda batetik ateratzen dira.',
  ],
  'Se eligieron 54 eurodiputados. El 1 de febrero de 2020 se añadieron cinco tras la salida del Reino Unido: uno del PSOE, uno del PP, uno de Cs, uno de Vox y uno de Junts.': [
    '54 MEPs were elected. On 1 February 2020 five more were added after the United Kingdom left: one each for PSOE, PP, Cs, Vox and Junts.',
    'Es van escollir 54 eurodiputats. L\'1 de febrer de 2020 se\'n van afegir cinc després de la sortida del Regne Unit: un del PSOE, un del PP, un de Cs, un de Vox i un de Junts.',
    'Elixíronse 54 eurodeputados. O 1 de febreiro de 2020 engadíronse cinco tras a saída do Reino Unido: un do PSOE, un do PP, un de Cs, un de Vox e un de Junts.',
    '54 eurodiputatu aukeratu ziren. 2020ko otsailaren 1ean bost gehitu ziren, Erresuma Batua irten ondoren: bana PSOE, PP, Cs, Vox eta Junts alderdientzat.',
  ],
  'Se eligieron 50 eurodiputados. El 1 de diciembre de 2011 se añadieron cuatro por la reforma de los tratados europeos: dos del PSOE, uno del PP y uno de Coalición por Europa.': [
    '50 MEPs were elected. On 1 December 2011 four more were added because of the reform of the European treaties: two for PSOE, one for PP and one for Coalición por Europa.',
    'Es van escollir 50 eurodiputats. L\'1 de desembre de 2011 se\'n van afegir quatre per la reforma dels tractats europeus: dos del PSOE, un del PP i un de Coalición por Europa.',
    'Elixíronse 50 eurodeputados. O 1 de decembro de 2011 engadíronse catro pola reforma dos tratados europeos: dous do PSOE, un do PP e un de Coalición por Europa.',
    '50 eurodiputatu aukeratu ziren. 2011ko abenduaren 1ean lau gehitu ziren, Europako itunen erreformagatik: bi PSOE alderdiarentzat, bat PP alderdiarentzat eta bat Coalición por Europa koalizioarentzat.',
  ],
  'En la fuente, los concejales de las candidaturas suman 3 menos que el total que da (66979).': [
    'In the source, the lists\' councillors add up to 3 fewer than the total it gives (66,979).',
    'A la font, els regidors de les candidatures sumen 3 menys que el total que dona (66.979).',
    'Na fonte, os concelleiros das candidaturas suman 3 menos que o total que dá (66.979).',
    'Iturrian, hautagaitzen zinegotziak iturriak ematen duen guztizkoa baino 3 gutxiago dira (66.979).',
  ],
  'En la fuente, los concejales de las candidaturas suman 59 más que el total que da (66131).': [
    'In the source, the lists\' councillors add up to 59 more than the total it gives (66,131).',
    'A la font, els regidors de les candidatures sumen 59 més que el total que dona (66.131).',
    'Na fonte, os concelleiros das candidaturas suman 59 máis que o total que dá (66.131).',
    'Iturrian, hautagaitzen zinegotziak iturriak ematen duen guztizkoa baino 59 gehiago dira (66.131).',
  ],
};

/** Una nota o una cámara en esta lengua; si falta, el texto en castellano marcado como tal. */
export const traduceDe = (tabla: Record<string, Cuatro>, l: Idioma, es: string): { texto: string; es: boolean } => {
  const t = tabla[es]?.[K[l]];
  return t ? { texto: t, es: false } : { texto: es, es: true };
};
