// Noticias de datos (/noticias-de-datos/) e informes de los organismos (/informes/) en inglés, catalán, gallego y euskera.
// Los textos de cada artículo los traduce la IA al publicarse (ingest/ia/traducir.py → data/traducciones/); aquí van los
// rótulos de las páginas. Un artículo sin traducción a una lengua se enlaza en castellano, marcado como tal.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_NOTICIAS: Cuatro = ['data-news', 'noticies-de-dades', 'noticias-de-datos', 'datu-berriak'];
export const RUTA_INFORMES: Cuatro = ['reports', 'informes', 'informes', 'txostenak'];
export const noticiasDatosHref = (l: Idioma, slug?: string) => `/${l}/${RUTA_NOTICIAS[K[l]]}/${slug ? `${slug}/` : ''}`;
export const informesHref = (l: Idioma, slug?: string) => `/${l}/${RUTA_INFORMES[K[l]]}/${slug ? `${slug}/` : ''}`;

/** «0,9 puntos menos», «un 2,3 % más» o «igual» (ingest/articulos/datos.py) en cada lengua; null si la forma es otra. */
export function cambioL(l: Idioma, es: string | null | undefined, n: (v: number, d: number) => string): string | null {
  if (!es) return null;
  if (es === 'igual') return ['no change', 'igual', 'igual', 'berdin'][K[l]];
  const num = (s: string) => { const d = s.split(',')[1]?.length ?? 0; return n(Number(s.replace(/\./g, '').replace(',', '.')), d); };
  let m = es.match(/^(\d[\d.,]*) (puntos?) (más|menos)$/);
  if (m) {
    const uno = m[2] === 'punto';
    const mas = m[3] === 'más';
    const x = num(m[1]);
    return [
      `${x} ${uno ? 'point' : 'points'} ${mas ? 'higher' : 'lower'}`,
      `${x} ${uno ? 'punt' : 'punts'} ${mas ? 'més' : 'menys'}`,
      `${x} ${uno ? 'punto' : 'puntos'} ${mas ? 'máis' : 'menos'}`,
      `${x} puntu ${mas ? 'gehiago' : 'gutxiago'}`,
    ][K[l]];
  }
  m = es.match(/^un (\d[\d.,]*) % (más|menos)$/);
  if (m) {
    const mas = m[2] === 'más';
    const x = num(m[1]);
    return [`${x}% ${mas ? 'higher' : 'lower'}`, `un ${x} % ${mas ? 'més' : 'menys'}`, `un ${x} % ${mas ? 'máis' : 'menos'}`, `% ${x} ${mas ? 'gehiago' : 'gutxiago'}`][K[l]];
  }
  return null;
}

export type TextoArticulos = {
  // Noticias de datos
  ndTitulo: string; ndDesc: string; ndKicker: string; ndLead: string; calendario: string; avisos: string; ndVacio: string; masReciente: string;
  datoNuevo: string; datos: string; hayMasReciente: string; hayMasRecienteTexto: string; leerArticuloDe: string; verFicha: string;
  serieAl: string; enCifras: string; periodo: string; valor: string; cambio: string; porComunidades: string; frenteA: string;
  noBaja: string; bajaEn: string; subeEn: string; dondeMasBaja: string; dondeMasSube: string; lasComunidades: string; comunidad: string; porComunidad: string;
  enContexto: string; queViene: string; elDatoDe: string; elProximo: string; sePublica: string; avisame: string;
  fuente: string; publicacionOriginal: string; publicadoFuente: string; publicadoFuenteDia: string; recogido: string; fichaSiempre: string; csv: string; error: string;
  notaIa: string; notaIaContexto: string; notaTraduccion: string; masNoticias: string; todas: string; enCastellano: string; graficaDe: string;
  // Informes
  infTitulo: string; infDesc: string; infKicker: string; infLead: string; detrasDato: string; organismo: string; todos: string; infVacio: string;
  proximos: string; porConfirmar: string; todoCalendario: string; informe: string; fichaEstudio: string; publicadoPor: string;
  descargarPdf: string; leerOriginal: string; hechoIa: string; enEsteArticulo: string; claves: string; clavesH: string; queDice: string; estudioAlcance: string;
  contextoOficial: string; contextoOficialNota: string; queVieneAhora: string; fuentes: string; descargarOriginal: string; comprobado: string; avisanos: string;
  otrosInformes: string; todosInformes: string; graficasEs: string; revision: string; publicaciones: string; publicacion: string;
};

export const ARTICULOS_UI: Record<Idioma, TextoArticulos> = {
  en: {
    ndTitulo: 'Data news', ndDesc: 'Each important official figure (unemployment, Social Security affiliation, CPI, LFS, GDP, housing…) reported on the day it comes out: figure, period, regions, context and source.',
    ndKicker: 'New data · as it comes out', ndLead: 'One article for each important official figure on the day it is published, with its period, how it is doing by region and when the next one arrives.',
    calendario: 'Calendar', avisos: 'Alerts (in Spanish)', ndVacio: 'There are no articles yet.', masReciente: 'There is already a more recent figure',
    datoNuevo: 'New data', datos: 'Data', hayMasReciente: 'There is a more recent figure.', hayMasRecienteTexto: 'This article is from {d} and covers {p}. The latest figure is for {u}:', leerArticuloDe: 'Read the article on {p}', verFicha: 'See the page with the latest figure',
    serieAl: 'The series as it stood when this article was published. Source: {s}.', enCifras: 'In figures', periodo: 'Period', valor: 'Value', cambio: 'Change', porComunidades: 'By region',
    frenteA: 'Compared with {p}', noBaja: 'it does not fall in any region', bajaEn: 'it falls in {n} of the {t} regions', subeEn: ' and rises in {n}', dondeMasBaja: 'It falls most in {c}', dondeMasSube: 'It rises most in {c}',
    lasComunidades: 'The {n} regions', comunidad: 'Region', porComunidad: '{x} by region',
    enContexto: 'In context', queViene: 'What comes next', elDatoDe: 'The figure for {p}', elProximo: 'The next figure', sePublica: 'is published on', avisame: 'Alert me when it comes out (in Spanish)',
    fuente: 'Source:', publicacionOriginal: 'Original release', publicadoFuente: 'Published by the source on {d} at {h}', publicadoFuenteDia: 'Published by the source on {d}', recogido: 'collected by the website at {h}.',
    fichaSiempre: 'Indicator page, always with the latest figure', csv: 'Download the data (CSV)', error: 'Spot an error?',
    notaIa: 'The headline and the standfirst are those of the “New data” alert, written with AI and with every figure checked against the series before publication.', notaIaContexto: ' “In context” is the indicator summary, also written with AI and checked.',
    notaTraduccion: 'Translated from Spanish with AI; a program checks that every figure is the same as in the original.', masNoticias: 'More data news', todas: 'All', enCastellano: '(in Spanish)', graficaDe: 'Chart of {x}',
    infTitulo: 'Reports from official bodies', infDesc: 'What the reports of the Bank of Spain, the ECB, AIReF, the CNMC, the IMF, the OECD, the European Commission, Funcas and OCU say, with their source and the related official data.',
    infKicker: 'Latest from official bodies', infLead: 'Reports from official bodies and OCU consumer studies, with their source, period and method. AI-written articles are labelled and their figures are checked against the report.',
    detrasDato: 'Behind the data · our own reports with figures for Spain and Europe (in Spanish)', organismo: 'Body or source', todos: 'All', infVacio: 'There are no articles yet.',
    proximos: 'Upcoming reports', porConfirmar: '(to be confirmed)', todoCalendario: 'The whole calendar', informe: 'Report', fichaEstudio: 'Study sheet', publicadoPor: 'Report published by {o} on {d}.',
    descargarPdf: 'Download the report (PDF)', leerOriginal: 'Read the original report', hechoIa: 'AI-written text, with every figure checked against its sources', enEsteArticulo: 'In this article', claves: 'Key points', clavesH: 'Key points of the report',
    queDice: 'What the report says', estudioAlcance: 'The study and its scope', contextoOficial: 'Updated official context',
    contextoOficialNota: 'Series related to the topic, each with its own period and source. They are not part of the report and do not show cause and effect or validate its forecasts.',
    queVieneAhora: 'What comes next', fuentes: 'Sources', descargarOriginal: 'Download the original report (PDF)', comprobado: 'Every figure and quotation in this text was checked against the sources cited before publication.', avisanos: 'Spot an error? Let us know',
    otrosInformes: 'Other reports', todosInformes: 'All reports', graficasEs: 'The charts and comparisons of this article are on the Spanish page', revision: 'Revision', publicaciones: '{n} publications', publicacion: '1 publication',
  },
  ca: {
    ndTitulo: 'Notícies de dades', ndDesc: 'Cada dada oficial important (atur, afiliació, IPC, EPA, PIB, habitatge…) explicada el dia que surt: xifra, període, comunitats, context i font.',
    ndKicker: 'Dada nova · al moment', ndLead: 'Un article per cada dada oficial important el dia que surt, amb el seu període, com va per comunitats i quan arriba la següent.',
    calendario: 'Calendari', avisos: 'Avisos (en castellà)', ndVacio: 'Encara no hi ha cap article.', masReciente: 'Ja hi ha una dada més recent',
    datoNuevo: 'Dada nova', datos: 'Dades', hayMasReciente: 'Hi ha una dada més recent.', hayMasRecienteTexto: 'Aquest article és del {d} i explica {p}. L\'última dada és de {u}:', leerArticuloDe: 'Llegir l\'article de {p}', verFicha: 'Veure la fitxa amb l\'última dada',
    serieAl: 'Sèrie tal com estava en publicar-se aquest article. Font: {s}.', enCifras: 'En xifres', periodo: 'Període', valor: 'Valor', cambio: 'Canvi', porComunidades: 'Per comunitats',
    frenteA: 'Respecte a {p}', noBaja: 'no baixa a cap comunitat', bajaEn: 'baixa a {n} de les {t} comunitats', subeEn: ' i puja a {n}', dondeMasBaja: 'On més baixa és {c}', dondeMasSube: 'On més puja, {c}',
    lasComunidades: 'Les {n} comunitats', comunidad: 'Comunitat', porComunidad: '{x} per comunitat',
    enContexto: 'En context', queViene: 'Què ve ara', elDatoDe: 'La dada de {p}', elProximo: 'La propera dada', sePublica: 'es publica el', avisame: 'Avisa\'m quan surti (en castellà)',
    fuente: 'Font:', publicacionOriginal: 'Publicació original', publicadoFuente: 'Publicat per la font el {d} a les {h}', publicadoFuenteDia: 'Publicat per la font el {d}', recogido: 'recollit pel web a les {h}.',
    fichaSiempre: 'Fitxa de l\'indicador, sempre amb l\'última dada', csv: 'Descarregar les dades (CSV)', error: 'Hi veus un error?',
    notaIa: 'El titular i l\'entradeta són els de l\'avís «Dada nova», redactats amb IA i amb cada xifra comprovada amb la sèrie abans de publicar-se.', notaIaContexto: ' «En context» és el resum de l\'indicador, també amb IA i comprovat.',
    notaTraduccion: 'Traduït del castellà amb IA; un programa comprova que cada xifra és la mateixa que a l\'original.', masNoticias: 'Més notícies de dades', todas: 'Totes', enCastellano: '(en castellà)', graficaDe: 'Gràfica de {x}',
    infTitulo: 'Informes dels organismes', infDesc: 'El que diuen els informes del Banc d\'Espanya, el BCE, l\'AIReF, la CNMC, l\'FMI, l\'OCDE, la Comissió Europea, Funcas i OCU, amb la seva font i les dades oficials relacionades.',
    infKicker: 'Última hora dels organismes', infLead: 'Informes d\'organismes i estudis de consum de l\'OCU, amb la seva font, període i mètode. Els articles fets amb IA s\'identifiquen i les seves xifres es comproven amb l\'informe.',
    detrasDato: 'Darrere la dada · informes propis amb xifres d\'Espanya i d\'Europa (en castellà)', organismo: 'Organisme o font', todos: 'Tots', infVacio: 'Encara no hi ha cap article.',
    proximos: 'Propers informes', porConfirmar: '(per confirmar)', todoCalendario: 'Tot el calendari', informe: 'Informe', fichaEstudio: 'Fitxa d\'estudi', publicadoPor: 'Informe publicat per {o} el {d}.',
    descargarPdf: 'Descarregar l\'informe (PDF)', leerOriginal: 'Llegir l\'informe original', hechoIa: 'Text fet amb IA, amb cada xifra comprovada a les seves fonts', enEsteArticulo: 'En aquest article', claves: 'Les claus', clavesH: 'Les claus de l\'informe',
    queDice: 'Què diu l\'informe', estudioAlcance: 'L\'estudi i el seu abast', contextoOficial: 'Context oficial actualitzat',
    contextoOficialNota: 'Sèries relacionades amb el tema, amb el seu propi període i font. No formen part de l\'informe ni demostren relacions de causa i efecte ni validen les seves previsions.',
    queVieneAhora: 'Què ve ara', fuentes: 'Fonts', descargarOriginal: 'Descarregar l\'informe original (PDF)', comprobado: 'Cada xifra i cada cita d\'aquest text s\'han comprovat amb les fonts citades abans de publicar-lo.', avisanos: 'Hi veus un error? Avisa\'ns',
    otrosInformes: 'Altres informes', todosInformes: 'Tots els informes', graficasEs: 'Les gràfiques i comparacions d\'aquest article són a la pàgina en castellà', revision: 'Revisió', publicaciones: '{n} publicacions', publicacion: '1 publicació',
  },
  gl: {
    ndTitulo: 'Noticias de datos', ndDesc: 'Cada dato oficial importante (paro, afiliación, IPC, EPA, PIB, vivenda…) contado o día que sae: cifra, período, comunidades, contexto e fonte.',
    ndKicker: 'Dato novo · ao momento', ndLead: 'Un artigo por cada dato oficial importante o día que sae, co seu período, como vai por comunidades e cando chega o seguinte.',
    calendario: 'Calendario', avisos: 'Avisos (en castelán)', ndVacio: 'Aínda non hai ningún artigo.', masReciente: 'Xa hai un dato máis recente',
    datoNuevo: 'Dato novo', datos: 'Datos', hayMasReciente: 'Hai un dato máis recente.', hayMasRecienteTexto: 'Este artigo é do {d} e conta {p}. O último dato é de {u}:', leerArticuloDe: 'Ler o artigo de {p}', verFicha: 'Ver a ficha co último dato',
    serieAl: 'Serie tal como estaba ao publicarse este artigo. Fonte: {s}.', enCifras: 'En cifras', periodo: 'Período', valor: 'Valor', cambio: 'Cambio', porComunidades: 'Por comunidades',
    frenteA: 'Fronte a {p}', noBaja: 'non baixa en ningunha comunidade', bajaEn: 'baixa en {n} das {t} comunidades', subeEn: ' e sobe en {n}', dondeMasBaja: 'Onde máis baixa é {c}', dondeMasSube: 'Onde máis sobe, {c}',
    lasComunidades: 'As {n} comunidades', comunidad: 'Comunidade', porComunidad: '{x} por comunidade',
    enContexto: 'En contexto', queViene: 'Que vén agora', elDatoDe: 'O dato de {p}', elProximo: 'O próximo dato', sePublica: 'publícase o', avisame: 'Avísame cando saia (en castelán)',
    fuente: 'Fonte:', publicacionOriginal: 'Publicación orixinal', publicadoFuente: 'Publicado pola fonte o {d} ás {h}', publicadoFuenteDia: 'Publicado pola fonte o {d}', recogido: 'recollido pola web ás {h}.',
    fichaSiempre: 'Ficha do indicador, sempre co último dato', csv: 'Descargar os datos (CSV)', error: 'Ves un erro?',
    notaIa: 'O titular e a entradiña son os do aviso «Dato novo», redactados con IA e con cada cifra comprobada coa serie antes de publicarse.', notaIaContexto: ' «En contexto» é o resumo do indicador, tamén con IA e comprobado.',
    notaTraduccion: 'Traducido do castelán con IA; un programa comproba que cada cifra é a mesma que no orixinal.', masNoticias: 'Máis noticias de datos', todas: 'Todas', enCastellano: '(en castelán)', graficaDe: 'Gráfica de {x}',
    infTitulo: 'Informes dos organismos', infDesc: 'O que din os informes do Banco de España, o BCE, a AIReF, a CNMC, o FMI, a OCDE, a Comisión Europea, Funcas e OCU, coa súa fonte e os datos oficiais relacionados.',
    infKicker: 'Última hora dos organismos', infLead: 'Informes de organismos e estudos de consumo da OCU, coa súa fonte, período e método. Os artigos feitos con IA identifícanse e as súas cifras compróbanse co informe.',
    detrasDato: 'Detrás do dato · informes propios con cifras de España e Europa (en castelán)', organismo: 'Organismo ou fonte', todos: 'Todos', infVacio: 'Aínda non hai ningún artigo.',
    proximos: 'Próximos informes', porConfirmar: '(por confirmar)', todoCalendario: 'Todo o calendario', informe: 'Informe', fichaEstudio: 'Ficha de estudo', publicadoPor: 'Informe publicado por {o} o {d}.',
    descargarPdf: 'Descargar o informe (PDF)', leerOriginal: 'Ler o informe orixinal', hechoIa: 'Texto feito con IA, con cada cifra comprobada nas súas fontes', enEsteArticulo: 'Neste artigo', claves: 'As claves', clavesH: 'As claves do informe',
    queDice: 'Que di o informe', estudioAlcance: 'O estudo e o seu alcance', contextoOficial: 'Contexto oficial actualizado',
    contextoOficialNota: 'Series relacionadas co tema, co seu propio período e fonte. Non forman parte do informe nin demostran relacións de causa e efecto nin validan as súas previsións.',
    queVieneAhora: 'Que vén agora', fuentes: 'Fontes', descargarOriginal: 'Descargar o informe orixinal (PDF)', comprobado: 'Cada cifra e cada cita deste texto comprobáronse coas fontes citadas antes de publicalo.', avisanos: 'Ves un erro? Avísanos',
    otrosInformes: 'Outros informes', todosInformes: 'Todos os informes', graficasEs: 'As gráficas e comparacións deste artigo están na páxina en castelán', revision: 'Revisión', publicaciones: '{n} publicacións', publicacion: '1 publicación',
  },
  eu: {
    ndTitulo: 'Datu berriak', ndDesc: 'Datu ofizial garrantzitsu bakoitza (langabezia, afiliazioa, KPI, BJA, BPG, etxebizitza…) argitaratzen den egunean kontatuta: zifra, aldia, erkidegoak, testuingurua eta iturria.',
    ndKicker: 'Datu berria · berehala', ndLead: 'Artikulu bat datu ofizial garrantzitsu bakoitzeko, argitaratzen den egunean, bere aldiarekin, erkidegoka nola doan eta hurrengoa noiz iristen den.',
    calendario: 'Egutegia', avisos: 'Abisuak (gaztelaniaz)', ndVacio: 'Oraindik ez dago artikulurik.', masReciente: 'Badago datu berriagorik',
    datoNuevo: 'Datu berria', datos: 'Datuak', hayMasReciente: 'Badago datu berriagorik.', hayMasRecienteTexto: 'Artikulu hau data honetakoa da: {d}. Aldia: {p}. Azken datua ({u}):', leerArticuloDe: 'Irakurri artikulua ({p})', verFicha: 'Ikusi fitxa azken datuarekin',
    serieAl: 'Seriea artikulu hau argitaratu zenean zegoen bezala. Iturria: {s}.', enCifras: 'Zifretan', periodo: 'Aldia', valor: 'Balioa', cambio: 'Aldaketa', porComunidades: 'Erkidegoka',
    frenteA: 'Aurreko aldiarekin alderatuta ({p})', noBaja: 'ez da jaisten inongo erkidegotan', bajaEn: '{t} erkidegoetatik {n} erkidegotan jaisten da', subeEn: ' eta {n} erkidegotan igotzen da', dondeMasBaja: 'Gehien jaisten den erkidegoa: {c}', dondeMasSube: 'Gehien igotzen den erkidegoa: {c}',
    lasComunidades: '{n} erkidegoak', comunidad: 'Erkidegoa', porComunidad: '{x}, erkidegoka',
    enContexto: 'Testuinguruan', queViene: 'Zer datorren', elDatoDe: 'Datua ({p})', elProximo: 'Hurrengo datua', sePublica: 'argitaratuko da:', avisame: 'Abisatu ateratzen denean (gaztelaniaz)',
    fuente: 'Iturria:', publicacionOriginal: 'Jatorrizko argitalpena', publicadoFuente: 'Iturriak argitaratua: {d}, {h}', publicadoFuenteDia: 'Iturriak argitaratua: {d}', recogido: 'webguneak jasoa: {h}.',
    fichaSiempre: 'Adierazlearen fitxa, beti azken datuarekin', csv: 'Deskargatu datuak (CSV)', error: 'Akatsen bat ikusten duzu?',
    notaIa: 'Titularra eta sarrera «Datu berria» abisukoak dira, AArekin idatziak, eta zifra bakoitza seriearekin egiaztatu da argitaratu aurretik.', notaIaContexto: ' «Testuinguruan» adierazlearen laburpena da, hura ere AArekin egina eta egiaztatua.',
    notaTraduccion: 'Gaztelaniatik AArekin itzulia; programa batek egiaztatzen du zifra bakoitza jatorrizkoaren berdina dela.', masNoticias: 'Datu berri gehiago', todas: 'Guztiak', enCastellano: '(gaztelaniaz)', graficaDe: 'Grafikoa: {x}',
    infTitulo: 'Erakundeen txostenak', infDesc: 'Espainiako Bankuaren, EBZren, AIReFen, CNMCren, NDFren, ELGAren, Europako Batzordearen, Funcasen eta OCUren txostenek zer dioten, beren iturriarekin eta lotutako datu ofizialekin.',
    infKicker: 'Erakundeen azken orduko berriak', infLead: 'Erakundeen txostenak eta OCUren kontsumo-azterlanak, beren iturri, aldi eta metodoarekin. AArekin egindako artikuluak identifikatzen dira eta haien zifrak txostenarekin egiaztatzen dira.',
    detrasDato: 'Datuaren atzean · Espainiako eta Europako zifrekin egindako txosten propioak (gaztelaniaz)', organismo: 'Erakundea edo iturria', todos: 'Guztiak', infVacio: 'Oraindik ez dago artikulurik.',
    proximos: 'Hurrengo txostenak', porConfirmar: '(berresteko)', todoCalendario: 'Egutegi osoa', informe: 'Txostena', fichaEstudio: 'Azterlanaren fitxa', publicadoPor: 'Txostena argitaratu duena: {o}, data: {d}.',
    descargarPdf: 'Deskargatu txostena (PDF)', leerOriginal: 'Irakurri jatorrizko txostena', hechoIa: 'AArekin egindako testua, zifra bakoitza bere iturrietan egiaztatuta', enEsteArticulo: 'Artikulu honetan', claves: 'Gakoak', clavesH: 'Txostenaren gakoak',
    queDice: 'Zer dio txostenak', estudioAlcance: 'Azterlana eta bere irismena', contextoOficial: 'Testuinguru ofizial eguneratua',
    contextoOficialNota: 'Gaiarekin lotutako serieak, bakoitza bere aldi eta iturriarekin. Ez dira txostenaren parte, eta ez dute kausa-efektu harremanik frogatzen ezta aurreikuspenak baliozkotzen ere.',
    queVieneAhora: 'Zer datorren orain', fuentes: 'Iturriak', descargarOriginal: 'Deskargatu jatorrizko txostena (PDF)', comprobado: 'Testu honetako zifra eta aipu bakoitza aipatutako iturriekin egiaztatu da argitaratu aurretik.', avisanos: 'Akatsen bat ikusten duzu? Jakinarazi',
    otrosInformes: 'Beste txosten batzuk', todosInformes: 'Txosten guztiak', graficasEs: 'Artikulu honetako grafikoak eta alderaketak gaztelaniazko orrian daude', revision: 'Berrikuspena', publicaciones: '{n} argitalpen', publicacion: 'Argitalpen 1',
  },
};
