// /gobierno/elecciones/ (las generales por comunidad, provincia y municipio, y desde 1977) en inglés, catalán, gallego y
// euskera. Las siglas y los nombres de los partidos no se traducen. En euskera las frases no pegan sufijos a una marca.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_ELECCIONES: Cuatro = ['elections', 'eleccions', 'eleccions', 'hauteskundeak'];
export const eleccionesHref = (l: Idioma) => `/${l}/${RUTA_ELECCIONES[K[l]]}/`;
export const PIE_ELECCIONES: Cuatro = ['General elections', 'Eleccions generals', 'Eleccións xerais', 'Hauteskunde orokorrak'];
export const pieElecciones = (l: Idioma) => ({ href: eleccionesHref(l), name: PIE_ELECCIONES[K[l]] });

export type TextoElecciones = {
  title: string; description: string; portada: string; gobierno: string; elecciones: string; estas: string; kicker: string; provisional: string; h1: string; h1Hl: string; lead: string;
  escrutinio: string; escrutado: string; escrutinioNota: string; newer: string; newerProv: string; simulador: string; otras: string; autonomicas: string; municipales: string; europeas: string;
  pDesde: string; pParticipacion: string; pComunidad: string; pProvincia: string; pMunicipio: string; p1977: string;
  partEn: string; provEntre: string; votantesDe: string; enAnio: string; sinExterior: string; puntosDe: string;
  deA: string; cambioH: string; cambioLead: string; cambioLeadDif: string; cambioNota: string; cambioNotaSin: string; tambienEntonces: string; candidatura: string; diferencia: string; barras: string;
  participacion: string; dondeMas: string; dondeLead: string; partNotaSin: string; partNota: string; porComunidades: string; espana: string; fuente: string;
  comunidadH: string; comunidadNota: string; comunidad: string; desdeAnio: string; masVotada: string; segunda: string;
  provinciaH: string; provinciaNotaSin: string; provinciaNota: string; provincia: string;
  municipiosK: string; municipioH: string; municipioLead: string; municipioLead2: string; municipioNota: string; buscaMunicipio: string; masVotadaCol: string; municipios: string; censo: string; otrasCand: string;
  diezMas: string; diezMenos: string; grandes: string;
  historiaK: string; historiaH: string; historiaLead: string; historiaUltima: string; participacionSerie: string; historiaAria: string;
  eleccionH: string; eleccionNota: string; eleccion: string; primera: string; mayoriaAbs: string; constituyente: string; legislatura: string; escanos: string; si: string; no: string;
  partidosH: string; partidosNota: string; como: string; maximo: string; maximoUlt: string; enAnioSolo: string; ultimaVez: string; sinCand: string; fuenteHist: string; verFuente: string;
  datosH: string; datosPaquete: string; datosNota: string; datosNota2: string; mas: string; congreso: string; encuestas: string; votaciones: string; leerEs: string;
};

export const ELECCIONES_UI: Record<Idioma, TextoElecciones> = {
  en: {
    title: 'General elections by territory', description: 'How Spain voted in the general election of {dia} in each region, province and municipality: turnout, most-voted list and comparison with {prev}.',
    portada: 'Home', gobierno: 'Government and politics', elecciones: 'Elections', estas: 'You are in', kicker: 'General elections · {dia}', provisional: 'Provisional', h1: 'How Spain voted,', h1Hl: 'territory by territory',
    lead: 'Turnout and the most-voted list in each region, province and municipality in the general election of {dia}.',
    escrutinio: 'Provisional count', escrutado: ' ({pct} counted)', escrutinioNota: ', from the Ministry of the Interior. Without the vote of residents abroad, which is counted in the general count. The proclamation of those elected and its publication by the Central Electoral Board come later.',
    newer: 'For the election of {fecha} there are no official results by territory yet: the previous ones are shown here. The national result', newerProv: ' (provisional)', simulador: 'Seat simulator: what if the vote had been different? (in Spanish)',
    otras: 'Other elections (in Spanish)', autonomicas: 'regional', municipales: 'local', europeas: 'European',
    pDesde: 'Since {anio}', pParticipacion: 'Turnout', pComunidad: 'By region', pProvincia: 'By province', pMunicipio: 'By municipality', p1977: 'Since 1977',
    partEn: 'Turnout in {anio}', provEntre: ' (provisional)', votantesDe: '{v} voters out of {c}', enAnio: 'In {anio}', sinExterior: ', without the vote from abroad', puntosDe: '{d} points from {a} to {b}',
    deA: 'From {a} to {b}', cambioH: 'Each list\'s vote compared with {anio}', cambioLead: '{p} was the most-voted list in Spain, with {pct} of the valid vote', cambioLeadDif: ' ({d} points since {anio})',
    cambioNota: 'Percentage of the valid vote. Each list is compared with the one with the same acronym in {anio}; those standing for the first time or under another name have no comparison. The seats are on the Government page.', cambioNotaSin: 'Percentage of the valid vote, without the vote of residents abroad in both years. Each list is compared with the one with the same acronym in {anio}; those standing for the first time or under another name have no comparison. The seats are on the Government page.',
    tambienEntonces: 'In {anio}, these also had more than 0.5%: {lista}.', candidatura: 'List', diferencia: 'Difference', barras: 'Coloured bar: {a}. Grey bar: {b}.',
    participacion: 'Turnout', dondeMas: 'Where most people voted', dondeLead: '{alta} was the province with the highest turnout ({va}) and {baja} the lowest ({vb}). In Spain as a whole, {pct} of the electoral register voted.',
    partNotaSin: 'Percentage of the register of residents in Spain who voted: the provisional count does not include residents abroad. The comparison with {anio} also leaves them out.', partNota: 'Percentage of the register who voted, including the register of residents abroad, who vote much less and lower the figure in the provinces with most emigration.',
    porComunidades: 'By region', espana: 'Spain', fuente: 'Source',
    comunidadH: 'Region by region', comunidadNota: 'The list with the most votes and the second in each autonomous community and city, with the percentage of the valid vote. Click on a name to see the region\'s page.', comunidad: 'Region', desdeAnio: 'Since {anio}', masVotada: 'Most voted', segunda: 'Second',
    provinciaH: 'Province by province', provinciaNotaSin: 'Provisional count, without the vote of residents abroad. In brackets, the points of difference with {anio} for the same list, also without the vote from abroad.', provinciaNota: 'Includes the vote of residents abroad, which is counted by province.', provincia: 'Province',
    municipiosK: '{n} municipalities', municipioH: 'Municipality by municipality', municipioLead: '{p} was the most-voted list in {n} municipalities', municipioLead2: ' and {p} in {n}', municipioNota: '. Winning in more municipalities is not having more votes: many are very small.',
    buscaMunicipio: 'Find your municipality', masVotadaCol: 'Most-voted list', municipios: 'Municipalities', censo: 'Register living in them', otrasCand: '{n} other lists',
    diezMas: 'The ten municipalities with the highest turnout', diezMenos: 'The ten with the lowest', grandes: 'Turnout among municipalities with more than {n} inhabitants.',
    historiaK: '{n} general elections', historiaH: 'Turnout since {anio}', historiaLead: 'Among the final counts, the highest was in {alta} ({va}) and the lowest in {baja} ({vb}). ', historiaUltima: 'In the latest, on {fecha}, {pct} voted.', participacionSerie: 'Turnout', historiaAria: 'Turnout in the general elections from {a} to {b} (final counts)',
    eleccionH: 'Election by election', eleccionNota: 'The two lists with the most seats in each election to the Congress, with their percentage of the valid vote. The absolute majority is {m} of the {t} seats.', eleccion: 'Election', primera: 'First', mayoriaAbs: 'Absolute majority',
    constituyente: 'Constituent legislature', legislatura: 'Legislature {n}', escanos: 'seats', si: 'Yes', no: 'No',
    partidosH: 'Each party\'s vote, election by election', partidosNota: 'Percentage of the valid vote in each of the {n} elections, from {a} to {b}, for the lists that at some point exceeded {min}%. All the charts use the same scale, from 0 to {max}%. A gap is an election in which it did not stand or did not reach 0.3%. Coalitions and name changes of the same political space are counted together.',
    como: 'As {lista}', maximo: 'Peak: {pct} and {s} seats, in {cuando}.', maximoUlt: 'Peak: {pct} in {cuando}.', enAnioSolo: 'In {anio}', ultimaVez: 'Last time, in {cuando}', sinCand: '{cuando}: no list or below 0.3%',
    fuenteHist: 'Source: {fuente}, which collects the official figures of the Ministry of the Interior and the Central Electoral Board.', verFuente: 'See the source',
    datosH: 'Where these data come from', datosPaquete: ', through the open package', datosNota: 'Results by community, province and municipality as published by the Ministry of the Interior.',
    datosNota2: 'The territorial lists of the same party (PSC, PSE-EE and others) go under the national acronym. Vote percentages are of the valid vote and turnout, of the electoral register.',
    mas: 'More (in Spanish)', congreso: 'the Congress that comes out of the latest elections', encuestas: 'what the polls said', votaciones: 'how each group voted in the Congress', leerEs: 'Read this page in Spanish',
  },
  ca: {
    title: 'Eleccions generals per territori', description: 'Com es va votar a les eleccions generals del {dia} a cada comunitat, província i municipi: participació, candidatura més votada i comparació amb el {prev}.',
    portada: 'Inici', gobierno: 'Govern i política', elecciones: 'Eleccions', estas: 'Ets a', kicker: 'Eleccions generals · {dia}', provisional: 'Provisional', h1: 'Com es va votar,', h1Hl: 'territori a territori',
    lead: 'La participació i la candidatura més votada a cada comunitat, província i municipi a les eleccions generals del {dia}.',
    escrutinio: 'Escrutini provisional', escrutado: ' ({pct} escrutat)', escrutinioNota: ', del Ministeri de l\'Interior. Sense el vot dels residents a l\'estranger, que es compta a l\'escrutini general. La proclamació d\'electes i la seva publicació per la Junta Electoral Central corresponen a una etapa posterior.',
    newer: 'De les eleccions del {fecha} encara no hi ha resultats oficials per territori: aquí es mostren les anteriors. El resultat nacional', newerProv: ' (provisional)', simulador: 'Simulador d\'escons: i si el vot hagués estat un altre? (en castellà)',
    otras: 'Altres eleccions (en castellà)', autonomicas: 'autonòmiques', municipales: 'municipals', europeas: 'europees',
    pDesde: 'Des del {anio}', pParticipacion: 'Participació', pComunidad: 'Per comunitat', pProvincia: 'Per província', pMunicipio: 'Per municipi', p1977: 'Des del 1977',
    partEn: 'Participació el {anio}', provEntre: ' (provisional)', votantesDe: '{v} votants de {c}', enAnio: 'El {anio}', sinExterior: ', sense vot exterior', puntosDe: '{d} punts del {a} al {b}',
    deA: 'Del {a} al {b}', cambioH: 'El vot de cada candidatura, davant del {anio}', cambioLead: '{p} va ser la candidatura més votada a Espanya, amb el {pct} del vot vàlid', cambioLeadDif: ' ({d} punts des del {anio})',
    cambioNota: 'Percentatge del vot vàlid. Es compara cada candidatura amb la de la mateixa sigla el {anio}; les que es presenten per primera vegada o amb un altre nom no tenen comparació. Els escons, a la pàgina del Govern.', cambioNotaSin: 'Percentatge del vot vàlid, sense el vot dels residents a l\'estranger tots dos anys. Es compara cada candidatura amb la de la mateixa sigla el {anio}; les que es presenten per primera vegada o amb un altre nom no tenen comparació. Els escons, a la pàgina del Govern.',
    tambienEntonces: 'El {anio} també van tenir més del 0,5 %: {lista}.', candidatura: 'Candidatura', diferencia: 'Diferència', barras: 'Barra de color: {a}. Barra grisa: {b}.',
    participacion: 'Participació', dondeMas: 'On es va votar més', dondeLead: '{alta} va ser la província amb més participació ({va}) i {baja} la que menys ({vb}). En el conjunt d\'Espanya va votar el {pct} del cens.',
    partNotaSin: 'Percentatge del cens de residents a Espanya que va anar a votar: l\'escrutini provisional no inclou els residents a l\'estranger. La comparació amb el {anio} també els deixa fora.', partNota: 'Percentatge del cens que va anar a votar, inclòs el cens de residents a l\'estranger, que vota molt menys i abaixa la xifra a les províncies amb més emigració.',
    porComunidades: 'Per comunitats', espana: 'Espanya', fuente: 'Font',
    comunidadH: 'Comunitat a comunitat', comunidadNota: 'La candidatura amb més vots i la segona a cada comunitat i ciutat autònoma, amb el percentatge sobre el vot vàlid. Prem un nom per veure la pàgina de la comunitat.', comunidad: 'Comunitat', desdeAnio: 'Des del {anio}', masVotada: 'Més votada', segunda: 'Segona',
    provinciaH: 'Província a província', provinciaNotaSin: 'Escrutini provisional, sense el vot dels residents a l\'estranger. Entre parèntesis, els punts de diferència amb el {anio} de la mateixa candidatura, també sense vot exterior.', provinciaNota: 'Inclou el vot dels residents a l\'estranger, que es compta per província.', provincia: 'Província',
    municipiosK: '{n} municipis', municipioH: 'Municipi a municipi', municipioLead: '{p} va ser la candidatura més votada a {n} municipis', municipioLead2: ' i {p} a {n}', municipioNota: '. Guanyar en més municipis no és tenir més vots: molts són molt petits.',
    buscaMunicipio: 'Busca el teu municipi', masVotadaCol: 'Candidatura més votada', municipios: 'Municipis', censo: 'Cens que hi viu', otrasCand: 'Altres {n} candidatures',
    diezMas: 'Els deu municipis on es va votar més', diezMenos: 'Els deu on menys', grandes: 'Participació entre els municipis de més de {n} habitants.',
    historiaK: '{n} eleccions generals', historiaH: 'La participació des del {anio}', historiaLead: 'Entre els escrutinis definitius, la més alta va ser la del {alta} ({va}) i la més baixa, la del {baja} ({vb}). ', historiaUltima: 'A l\'última, la del {fecha}, va votar el {pct}.', participacionSerie: 'Participació', historiaAria: 'Participació a les eleccions generals del {a} al {b} (escrutinis definitius)',
    eleccionH: 'Elecció a elecció', eleccionNota: 'Les dues candidatures amb més escons a cada elecció al Congrés, amb el seu percentatge de vot vàlid. La majoria absoluta són {m} dels {t} escons.', eleccion: 'Elecció', primera: 'Primera', mayoriaAbs: 'Majoria absoluta',
    constituyente: 'Legislatura constituent', legislatura: '{n} legislatura', escanos: 'escons', si: 'Sí', no: 'No',
    partidosH: 'El vot de cada partit, elecció a elecció', partidosNota: 'Percentatge del vot vàlid a cadascuna de les {n} eleccions, del {a} al {b}, per a les candidatures que alguna vegada van passar del {min} %. Totes les gràfiques van a la mateixa escala, de 0 a {max} %. Un buit és una elecció a la qual no es va presentar o en què no va arribar al 0,3 %. Les coalicions i els canvis de nom d\'un mateix espai es compten junts.',
    como: 'Com a {lista}', maximo: 'Màxim: {pct} i {s} escons, el {cuando}.', maximoUlt: 'Màxim: {pct} el {cuando}.', enAnioSolo: 'El {anio}', ultimaVez: 'Última vegada, el {cuando}', sinCand: '{cuando}: sense candidatura o per sota del 0,3 %',
    fuenteHist: 'Font: {fuente}, que recull les xifres oficials del Ministeri de l\'Interior i de la Junta Electoral Central.', verFuente: 'Veure la font',
    datosH: 'D\'on surten aquestes dades', datosPaquete: ', a través del paquet obert', datosNota: 'Resultats per comunitat, província i municipi tal com els publica el Ministeri de l\'Interior.',
    datosNota2: 'Les candidatures territorials d\'un mateix partit (PSC, PSE-EE i altres) van amb la sigla nacional. Els percentatges de vot són sobre el vot vàlid i la participació, sobre el cens.',
    mas: 'Més (en castellà)', congreso: 'el Congrés que surt de les últimes eleccions', encuestas: 'el que deien les enquestes', votaciones: 'què va votar cada grup al Congrés', leerEs: 'Llegir aquesta pàgina en castellà',
  },
  gl: {
    title: 'Eleccións xerais por territorio', description: 'Como se votou nas eleccións xerais do {dia} en cada comunidade, provincia e concello: participación, candidatura máis votada e comparación con {prev}.',
    portada: 'Inicio', gobierno: 'Goberno e política', elecciones: 'Eleccións', estas: 'Estás en', kicker: 'Eleccións xerais · {dia}', provisional: 'Provisional', h1: 'Como se votou,', h1Hl: 'territorio a territorio',
    lead: 'A participación e a candidatura máis votada en cada comunidade, provincia e concello nas eleccións xerais do {dia}.',
    escrutinio: 'Escrutinio provisional', escrutado: ' ({pct} escrutado)', escrutinioNota: ', do Ministerio do Interior. Sen o voto dos residentes no estranxeiro, que se conta no escrutinio xeral. A proclamación de electos e a súa publicación pola Xunta Electoral Central corresponden a unha etapa posterior.',
    newer: 'Das eleccións do {fecha} aínda non hai resultados oficiais por territorio: aquí amósanse as anteriores. O resultado nacional', newerProv: ' (provisional)', simulador: 'Simulador de escanos: e se o voto fose outro? (en castelán)',
    otras: 'Outras eleccións (en castelán)', autonomicas: 'autonómicas', municipales: 'municipais', europeas: 'europeas',
    pDesde: 'Desde {anio}', pParticipacion: 'Participación', pComunidad: 'Por comunidade', pProvincia: 'Por provincia', pMunicipio: 'Por concello', p1977: 'Desde 1977',
    partEn: 'Participación en {anio}', provEntre: ' (provisional)', votantesDe: '{v} votantes de {c}', enAnio: 'En {anio}', sinExterior: ', sen voto exterior', puntosDe: '{d} puntos de {a} a {b}',
    deA: 'De {a} a {b}', cambioH: 'O voto de cada candidatura, fronte a {anio}', cambioLead: '{p} foi a candidatura máis votada en España, co {pct} do voto válido', cambioLeadDif: ' ({d} puntos desde {anio})',
    cambioNota: 'Porcentaxe do voto válido. Compárase cada candidatura coa da mesma sigla en {anio}; as que se presentan por primeira vez ou con outro nome non teñen comparación. Os escanos, na páxina do Goberno.', cambioNotaSin: 'Porcentaxe do voto válido, sen o voto dos residentes no estranxeiro nos dous anos. Compárase cada candidatura coa da mesma sigla en {anio}; as que se presentan por primeira vez ou con outro nome non teñen comparación. Os escanos, na páxina do Goberno.',
    tambienEntonces: 'En {anio} tamén tiveron máis do 0,5 %: {lista}.', candidatura: 'Candidatura', diferencia: 'Diferenza', barras: 'Barra de cor: {a}. Barra gris: {b}.',
    participacion: 'Participación', dondeMas: 'Onde se votou máis', dondeLead: '{alta} foi a provincia con máis participación ({va}) e {baja} a que menos ({vb}). No conxunto de España votou o {pct} do censo.',
    partNotaSin: 'Porcentaxe do censo de residentes en España que foi votar: o escrutinio provisional non inclúe os residentes no estranxeiro. A comparación con {anio} tamén os deixa fóra.', partNota: 'Porcentaxe do censo que foi votar, incluído o censo de residentes no estranxeiro, que vota moito menos e baixa a cifra nas provincias con máis emigración.',
    porComunidades: 'Por comunidades', espana: 'España', fuente: 'Fonte',
    comunidadH: 'Comunidade a comunidade', comunidadNota: 'A candidatura con máis votos e a segunda en cada comunidade e cidade autónoma, coa porcentaxe sobre o voto válido. Preme nun nome para ver a páxina da comunidade.', comunidad: 'Comunidade', desdeAnio: 'Desde {anio}', masVotada: 'Máis votada', segunda: 'Segunda',
    provinciaH: 'Provincia a provincia', provinciaNotaSin: 'Escrutinio provisional, sen o voto dos residentes no estranxeiro. Entre parénteses, os puntos de diferenza con {anio} desa mesma candidatura, tamén sen voto exterior.', provinciaNota: 'Inclúe o voto dos residentes no estranxeiro, que se conta por provincia.', provincia: 'Provincia',
    municipiosK: '{n} concellos', municipioH: 'Concello a concello', municipioLead: '{p} foi a candidatura máis votada en {n} concellos', municipioLead2: ' e {p} en {n}', municipioNota: '. Gañar en máis concellos non é ter máis votos: moitos son moi pequenos.',
    buscaMunicipio: 'Busca o teu concello', masVotadaCol: 'Candidatura máis votada', municipios: 'Concellos', censo: 'Censo que vive neles', otrasCand: 'Outras {n} candidaturas',
    diezMas: 'Os dez concellos onde máis se votou', diezMenos: 'Os dez onde menos', grandes: 'Participación entre os concellos de máis de {n} habitantes.',
    historiaK: '{n} eleccións xerais', historiaH: 'A participación desde {anio}', historiaLead: 'Entre os escrutinios definitivos, a máis alta foi a de {alta} ({va}) e a máis baixa, a de {baja} ({vb}). ', historiaUltima: 'Na última, a do {fecha}, votou o {pct}.', participacionSerie: 'Participación', historiaAria: 'Participación nas eleccións xerais de {a} a {b} (escrutinios definitivos)',
    eleccionH: 'Elección a elección', eleccionNota: 'As dúas candidaturas con máis escanos en cada elección ao Congreso, coa súa porcentaxe de voto válido. A maioría absoluta son {m} dos {t} escanos.', eleccion: 'Elección', primera: 'Primeira', mayoriaAbs: 'Maioría absoluta',
    constituyente: 'Lexislatura constituínte', legislatura: '{n} lexislatura', escanos: 'escanos', si: 'Si', no: 'Non',
    partidosH: 'O voto de cada partido, elección a elección', partidosNota: 'Porcentaxe do voto válido en cada unha das {n} eleccións, de {a} a {b}, para as candidaturas que algunha vez pasaron do {min} %. Todas as gráficas van á mesma escala, de 0 a {max} %. Un oco é unha elección á que non se presentou ou na que non chegou ao 0,3 %. As coalicións e os cambios de nome dun mesmo espazo cóntanse xuntos.',
    como: 'Como {lista}', maximo: 'Máximo: {pct} e {s} escanos, en {cuando}.', maximoUlt: 'Máximo: {pct} en {cuando}.', enAnioSolo: 'En {anio}', ultimaVez: 'Última vez, en {cuando}', sinCand: '{cuando}: sen candidatura ou por baixo do 0,3 %',
    fuenteHist: 'Fonte: {fuente}, que recolle as cifras oficiais do Ministerio do Interior e da Xunta Electoral Central.', verFuente: 'Ver a fonte',
    datosH: 'De onde saen estes datos', datosPaquete: ', a través do paquete aberto', datosNota: 'Resultados por comunidade, provincia e concello tal como os publica o Ministerio do Interior.',
    datosNota2: 'As candidaturas territoriais dun mesmo partido (PSC, PSE-EE e outras) van coa sigla nacional. As porcentaxes de voto son sobre o voto válido e a participación, sobre o censo.',
    mas: 'Máis (en castelán)', congreso: 'o Congreso que sae das últimas eleccións', encuestas: 'o que dicían as enquisas', votaciones: 'que votou cada grupo no Congreso', leerEs: 'Ler esta páxina en castelán',
  },
  eu: {
    title: 'Hauteskunde orokorrak lurraldez lurralde', description: 'Nola bozkatu zen hauteskunde orokorretan ({dia}) erkidego, probintzia eta udalerri bakoitzean: parte-hartzea, hautagaitza bozkatuena eta alderaketa ({prev}).',
    portada: 'Hasiera', gobierno: 'Gobernua eta politika', elecciones: 'Hauteskundeak', estas: 'Hemen zaude', kicker: 'Hauteskunde orokorrak · {dia}', provisional: 'Behin-behinekoa', h1: 'Nola bozkatu zen,', h1Hl: 'lurraldez lurralde',
    lead: 'Parte-hartzea eta hautagaitza bozkatuena erkidego, probintzia eta udalerri bakoitzean, hauteskunde orokorretan ({dia}).',
    escrutinio: 'Behin-behineko zenbaketa', escrutado: ' ({pct} zenbatuta)', escrutinioNota: ', Barne Ministerioarena. Atzerrian bizi direnen botorik gabe; hori zenbaketa orokorrean zenbatzen da. Hautetsiak aldarrikatzea eta Hauteskunde Batzorde Zentralak argitaratzea geroago etortzen dira.',
    newer: 'Hauteskunde hauetako ({fecha}) emaitza ofizialik ez dago oraindik lurraldeka: aurrekoak erakusten dira hemen. Emaitza nazionala', newerProv: ' (behin-behinekoa)', simulador: 'Eserlekuen simulagailua: eta botoa beste bat izan balitz? (gaztelaniaz)',
    otras: 'Beste hauteskunde batzuk (gaztelaniaz)', autonomicas: 'autonomikoak', municipales: 'udal hauteskundeak', europeas: 'Europakoak',
    pDesde: '{anio}. urtetik', pParticipacion: 'Parte-hartzea', pComunidad: 'Erkidegoka', pProvincia: 'Probintziaka', pMunicipio: 'Udalerrika', p1977: '1977tik',
    partEn: 'Parte-hartzea ({anio})', provEntre: ' (behin-behinekoa)', votantesDe: '{v} hautesle, guztira {c}', enAnio: '{anio}', sinExterior: ', atzerriko botorik gabe', puntosDe: '{d} puntu ({a} – {b})',
    deA: '{a} – {b}', cambioH: 'Hautagaitza bakoitzaren botoa, {anio}. urtearekin alderatuta', cambioLead: '{p} izan zen Espainiako hautagaitza bozkatuena, baliozko botoen {pct}', cambioLeadDif: ' ({d} puntu {anio}. urtetik)',
    cambioNota: 'Baliozko botoen ehunekoa. Hautagaitza bakoitza {anio}. urteko sigla bereko hautagaitzarekin alderatzen da; lehen aldiz edo beste izen batekin aurkezten direnek ez dute alderaketarik. Eserlekuak Gobernuaren orrian daude.', cambioNotaSin: 'Baliozko botoen ehunekoa, bi urteetan atzerrian bizi direnen botorik gabe. Hautagaitza bakoitza {anio}. urteko sigla bereko hautagaitzarekin alderatzen da; lehen aldiz edo beste izen batekin aurkezten direnek ez dute alderaketarik. Eserlekuak Gobernuaren orrian daude.',
    tambienEntonces: '{anio}. urtean % 0,5 baino gehiago izan zuten hauek ere: {lista}.', candidatura: 'Hautagaitza', diferencia: 'Aldea', barras: 'Koloretako barra: {a}. Barra grisa: {b}.',
    participacion: 'Parte-hartzea', dondeMas: 'Non bozkatu zen gehien', dondeLead: 'Parte-hartze handiena izan zuen probintzia: {alta} ({va}); txikiena: {baja} ({vb}). Espainia osoan, erroldaren {pct} joan zen bozkatzera.',
    partNotaSin: 'Espainian bizi direnen erroldatik bozkatzera joan zirenen ehunekoa: behin-behineko zenbaketak ez ditu atzerrian bizi direnak barne hartzen. {anio}. urtearekiko alderaketak ere kanpoan uzten ditu.', partNota: 'Bozkatzera joan zen erroldaren ehunekoa, atzerrian bizi direnen errolda barne; horiek askoz gutxiago bozkatzen dute eta emigrazio handiena duten probintzietan zifra jaisten dute.',
    porComunidades: 'Erkidegoka', espana: 'Espainia', fuente: 'Iturria',
    comunidadH: 'Erkidegoz erkidego', comunidadNota: 'Boto gehien izan zituen hautagaitza eta bigarrena autonomia erkidego eta hiri bakoitzean, baliozko botoen ehunekoarekin. Sakatu izen bat erkidegoaren orria ikusteko.', comunidad: 'Erkidegoa', desdeAnio: '{anio}. urtetik', masVotada: 'Bozkatuena', segunda: 'Bigarrena',
    provinciaH: 'Probintziaz probintzia', provinciaNotaSin: 'Behin-behineko zenbaketa, atzerrian bizi direnen botorik gabe. Parentesi artean, hautagaitza berak {anio}. urtearekiko duen puntu-aldea, hori ere atzerriko botorik gabe.', provinciaNota: 'Atzerrian bizi direnen botoa barne hartzen du, probintziaka zenbatzen baita.', provincia: 'Probintzia',
    municipiosK: '{n} udalerri', municipioH: 'Udalerriz udalerri', municipioLead: '{p}: hautagaitza bozkatuena {n} udalerritan', municipioLead2: '; {p}: {n} udalerritan', municipioNota: '. Udalerri gehiagotan irabaztea ez da boto gehiago izatea: asko oso txikiak dira.',
    buscaMunicipio: 'Bilatu zure udalerria', masVotadaCol: 'Hautagaitza bozkatuena', municipios: 'Udalerriak', censo: 'Bertan bizi den errolda', otrasCand: 'Beste {n} hautagaitza',
    diezMas: 'Gehien bozkatu zuten hamar udalerriak', diezMenos: 'Gutxien bozkatu zuten hamarrak', grandes: '{n} biztanletik gorako udalerrien arteko parte-hartzea.',
    historiaK: '{n} hauteskunde orokor', historiaH: 'Parte-hartzea {anio}. urtetik', historiaLead: 'Behin betiko zenbaketen artean, handiena: {alta} ({va}); txikiena: {baja} ({vb}). ', historiaUltima: 'Azkenekoetan ({fecha}), {pct} joan zen bozkatzera.', participacionSerie: 'Parte-hartzea', historiaAria: 'Parte-hartzea hauteskunde orokorretan, {a} – {b} (behin betiko zenbaketak)',
    eleccionH: 'Hauteskundez hauteskunde', eleccionNota: 'Kongresurako hauteskunde bakoitzean eserleku gehien izan zituzten bi hautagaitzak, baliozko botoen ehunekoarekin. Gehiengo osoa {m} eserleku dira, guztira {t}.', eleccion: 'Hauteskundeak', primera: 'Lehena', mayoriaAbs: 'Gehiengo osoa',
    constituyente: 'Legegintzaldi konstituziogilea', legislatura: '{n}. legegintzaldia', escanos: 'eserleku', si: 'Bai', no: 'Ez',
    partidosH: 'Alderdi bakoitzaren botoa, hauteskundez hauteskunde', partidosNota: 'Baliozko botoen ehunekoa {n} hauteskundeetako bakoitzean ({a} – {b}), noizbait % {min} gainditu zuten hautagaitzentzat. Grafiko guztiak eskala berean daude: 0 eta % {max} bitartean. Hutsune bat hautagaitzarik aurkeztu ez zen edo % 0,3ra iritsi ez zen hauteskundea da. Espazio bereko koalizioak eta izen-aldaketak batera zenbatzen dira.',
    como: 'Izenak: {lista}', maximo: 'Gehienezkoa: {pct} eta {s} eserleku ({cuando}).', maximoUlt: 'Gehienezkoa: {pct} ({cuando}).', enAnioSolo: '{anio}', ultimaVez: 'Azken aldia ({cuando})', sinCand: '{cuando}: hautagaitzarik ez edo % 0,3tik behera',
    fuenteHist: 'Iturria: {fuente}; Barne Ministerioaren eta Hauteskunde Batzorde Zentralaren zifra ofizialak biltzen ditu.', verFuente: 'Ikusi iturria',
    datosH: 'Nondik datozen datu hauek', datosPaquete: ', pakete ireki honen bidez:', datosNota: 'Erkidego, probintzia eta udalerriko emaitzak, Barne Ministerioak argitaratzen dituen bezala.',
    datosNota2: 'Alderdi bereko lurralde hautagaitzak (PSC, PSE-EE eta beste batzuk) sigla nazionalarekin doaz. Botoen ehunekoak baliozko botoen gainean daude, eta parte-hartzea erroldaren gainean.',
    mas: 'Gehiago (gaztelaniaz)', congreso: 'azken hauteskundeetatik ateratzen den Kongresua', encuestas: 'inkestek esaten zutena', votaciones: 'talde bakoitzak Kongresuan zer bozkatu zuen', leerEs: 'Irakurri orri hau gaztelaniaz',
  },
};
