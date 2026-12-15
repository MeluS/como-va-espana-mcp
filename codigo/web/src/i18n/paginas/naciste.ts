// «España desde que naciste» (/desde-que-naciste/) en inglés, catalán, gallego y euskera: dirección, rótulos y la frase
// de cada dato. Las cifras y la cuenta son las mismas de la página en castellano (lib/naciste-calculo.ts); el HTML lo
// escribe lib/naciste-lengua.ts, en la página generada y en el navegador al cambiar de año. Traducción hecha a mano.
// En euskera no se pegan sufijos a «{v}» ni a los años: se escribe «{v}» detrás de «:» o con la palabra aparte.
import type { Idioma } from '../unidades';

const RUTA: Record<Idioma, string> = { en: 'since-you-were-born', ca: 'des-que-vas-neixer', gl: 'desde-que-naciches', eu: 'jaio-zinenetik' };
export const nacisteHref = (l: Idioma) => `/${l}/${RUTA[l]}/`;
export const pieNaciste = (l: Idioma) => ({ href: nacisteHref(l), name: NACISTE_UI[l].h1 });

/** Los textos que lee el navegador para pintar el resultado (van en `data-textos`). */
export type TextosNaciste = {
  lengua: Idioma;
  desde: string; millones: string; habitantes: string; precios: string;
  antesAhora: string; sub: string; dato: string; ahora: string; cambio: string; caption: string; frasesH2: string; verFrases: string;
  primerDato: string; enEurosHoy: string; entonces: string; pesetas: string; ojo: string; ruptura: string; ultimoEs: string; primerAno: string;
  igual: string; puntos: string; descontando: string;
  millon1: string; millonN: string; alMes: string;
  /** Plantillas de la frase de cada dato: [antes, ahora]; «{v}» es la cifra. */
  frases: Record<string, [string, string]>;
  grupos: Record<string, string>;
  estados: Record<string, string>;
  /** Lo que se rellena al compilar: nombre, ficha, unidad y fuente de cada dato en esta lengua. */
  nombres: Record<string, string>; fichas: Record<string, string>; unidades: Record<string, string>; fuentes: Record<string, string>;
};

type Pagina = {
  title: string; description: string; kicker: string; h1: string; lead: string; label: string; ver: string; rango: string;
  metodoH2: string; metodo: string; datosDe: string; mcpDe: string; comoUsarlo: string; juego: string;
  compartir: string; copiado: string; compartirTexto: string; docTitulo: string; error: string; invalido: string;
  portada: string; calculadoras: string; estas: string;
};

/** Nombres más cortos o más claros que el del catálogo, como en la página en castellano. */
const NOMBRES: Record<Idioma, Record<string, string>> = {
  en: { poblacion: 'Inhabitants', 'mayores-65-pct': 'People aged 65 or over', 'edad-media-maternidad': 'Mothers\' age at having a child', 'edad-primer-matrimonio': 'Age at first marriage', 'afiliados-ss-ultimo-dia': 'Workers registered with Social Security', medicos: 'Doctors per 100,000 people', 'red-autovias': 'Kilometres of motorway and dual carriageway', 'matriculaciones-turismos': 'Cars registered in a year', 'emisiones-gei': 'Emissions per person' },
  ca: { poblacion: 'Habitants', 'mayores-65-pct': 'Persones de 65 anys o més', 'edad-media-maternidad': 'Edat de les mares en tenir un fill', 'edad-primer-matrimonio': 'Edat en casar-se per primera vegada', 'afiliados-ss-ultimo-dia': 'Afiliats a la Seguretat Social', medicos: 'Metges per 100.000 habitants', 'red-autovias': 'Quilòmetres d\'autopista i autovia', 'matriculaciones-turismos': 'Cotxes matriculats en un any', 'emisiones-gei': 'Emissions per habitant' },
  gl: { poblacion: 'Habitantes', 'mayores-65-pct': 'Persoas de 65 anos ou máis', 'edad-media-maternidad': 'Idade das nais ao ter un fillo', 'edad-primer-matrimonio': 'Idade ao casar por primeira vez', 'afiliados-ss-ultimo-dia': 'Afiliados á Seguridade Social', medicos: 'Médicos por 100.000 habitantes', 'red-autovias': 'Quilómetros de autoestrada e autovía', 'matriculaciones-turismos': 'Coches matriculados nun ano', 'emisiones-gei': 'Emisións por habitante' },
  eu: { poblacion: 'Biztanleak', 'mayores-65-pct': '65 urte edo gehiagoko pertsonak', 'edad-media-maternidad': 'Amen adina seme-alaba bat izatean', 'edad-primer-matrimonio': 'Lehen aldiz ezkontzeko adina', 'afiliados-ss-ultimo-dia': 'Gizarte Segurantzako afiliatuak', medicos: 'Medikuak 100.000 biztanleko', 'red-autovias': 'Autobide eta autobia kilometroak', 'matriculaciones-turismos': 'Urtean matrikulatutako autoak', 'emisiones-gei': 'Biztanleko isuriak' },
};
export const nombreNaciste = (l: Idioma, id: string): string | undefined => NOMBRES[l][id];

const FRASES: Record<Idioma, Record<string, [string, string]>> = {
  en: {
    poblacion: ['There were {v} people.', 'Today there are {v}.'],
    'esperanza-vida': ['Life expectancy at birth was {v}.', 'Today it is {v}.'],
    'edad-media': ['The average age was {v}.', 'Today it is {v}.'],
    'mayores-65-pct': ['{v} of people were 65 or older.', 'Today, {v}.'],
    fecundidad: ['Each woman had {v} children on average.', 'Today, {v}.'],
    natalidad: ['{v} babies were born per 1,000 people.', 'Today, {v}.'],
    'edad-media-maternidad': ['Mothers were {v} old on average when giving birth.', 'Today, {v}.'],
    'edad-primer-matrimonio': ['People first married at {v} of age.', 'Now, at {v} of age.'],
    'tasa-paro': ['The unemployment rate was {v}.', 'Today it is {v}.'],
    'afiliados-ss-ultimo-dia': ['There were {v} workers registered with Social Security.', 'Today there are {v}.'],
    'paro-registrado': ['There were {v} registered unemployed.', 'Today there are {v}.'],
    'salario-minimo': ['The minimum wage was {v}.', 'Now it is {v}.'],
    'pension-media': ['The average pension was {v}.', 'Now it is {v}.'],
    'pib-per-capita': ['GDP per person was {v}.', 'Today it is {v}.'],
    'deuda-pib': ['Public debt was {v} of GDP.', 'Today it is {v}.'],
    'precio-vivienda-m2': ['A square metre of housing cost {v}.', 'Today it costs {v}.'],
    'vivienda-anos-renta': ['A home cost {v} of a household\'s income.', 'Today, {v}.'],
    'euribor-12m': ['The Euribor stood at {v}.', 'Today it stands at {v}.'],
    'abandono-escolar': ['{v} of young people left education early.', 'Today, {v}.'],
    'estudios-superiores-25-34': ['{v} of 25 to 34-year-olds had a higher education degree.', 'Today, {v}.'],
    'escolarizacion-0-2': ['{v} of children aged 0 to 2 went to nursery school.', 'Today, {v}.'],
    'alumnos-por-profesor': ['There were {v} per teacher.', 'Today, {v}.'],
    medicos: ['There were {v} doctors per 100,000 people.', 'Today, {v}.'],
    'red-autovias': ['There were {v} of motorways and dual carriageways.', 'Today, {v}.'],
    'oficinas-bancarias': ['There were {v} bank branches.', 'Today {v} remain.'],
    'matriculaciones-turismos': ['{v} cars were registered a year.', 'Today, {v}.'],
    'emisiones-gei': ['Each person emitted {v} tonnes of greenhouse gases.', 'Today, {v}.'],
  },
  ca: {
    poblacion: ['Éreu {v} habitants.', 'Avui sou {v}.'],
    'esperanza-vida': ['En néixer, s\'esperava viure {v}.', 'Avui, {v}.'],
    'edad-media': ['L\'edat mitjana era de {v}.', 'Avui és de {v}.'],
    'mayores-65-pct': ['Tenien 65 anys o més el {v} dels habitants.', 'Avui, el {v}.'],
    fecundidad: ['Cada dona tenia de mitjana {v} fills.', 'Avui, {v}.'],
    natalidad: ['Naixien {v} infants per cada 1.000 habitants.', 'Avui, {v}.'],
    'edad-media-maternidad': ['Les mares tenien de mitjana {v} en tenir un fill.', 'Avui, {v}.'],
    'edad-primer-matrimonio': ['La gent es casava per primera vegada als {v}.', 'Ara, als {v}.'],
    'tasa-paro': ['La taxa d\'atur era del {v}.', 'Avui és del {v}.'],
    'afiliados-ss-ultimo-dia': ['Hi havia {v} afiliats a la Seguretat Social.', 'Avui n\'hi ha {v}.'],
    'paro-registrado': ['Hi havia {v} aturats registrats.', 'Avui n\'hi ha {v}.'],
    'salario-minimo': ['El salari mínim era de {v}.', 'Ara és de {v}.'],
    'pension-media': ['La pensió mitjana era de {v}.', 'Ara és de {v}.'],
    'pib-per-capita': ['El PIB per habitant era de {v}.', 'Avui és de {v}.'],
    'deuda-pib': ['El deute públic era el {v} del PIB.', 'Avui és el {v}.'],
    'precio-vivienda-m2': ['El metre quadrat d\'habitatge costava {v}.', 'Avui costa {v}.'],
    'vivienda-anos-renta': ['Un habitatge costava {v} de renda d\'una llar.', 'Avui, {v}.'],
    'euribor-12m': ['L\'euríbor era al {v}.', 'Avui és al {v}.'],
    'abandono-escolar': ['Deixava aviat els estudis el {v} dels joves.', 'Avui, el {v}.'],
    'estudios-superiores-25-34': ['Tenia estudis superiors el {v} dels de 25 a 34 anys.', 'Avui, el {v}.'],
    'escolarizacion-0-2': ['Anava a l\'escola bressol el {v} dels infants de 0 a 2 anys.', 'Avui, el {v}.'],
    'alumnos-por-profesor': ['Hi havia {v} per professor.', 'Avui, {v}.'],
    medicos: ['Hi havia {v} metges per cada 100.000 habitants.', 'Avui, {v}.'],
    'red-autovias': ['Hi havia {v} d\'autopistes i autovies.', 'Avui, {v}.'],
    'oficinas-bancarias': ['Hi havia {v} oficines bancàries.', 'En queden {v}.'],
    'matriculaciones-turismos': ['Es matriculaven {v} cotxes l\'any.', 'Avui, {v}.'],
    'emisiones-gei': ['Cada habitant emetia {v} tones de gasos d\'efecte d\'hivernacle.', 'Avui, {v}.'],
  },
  gl: {
    poblacion: ['Erades {v} habitantes.', 'Hoxe sodes {v}.'],
    'esperanza-vida': ['Ao nacer, esperábase vivir {v}.', 'Hoxe, {v}.'],
    'edad-media': ['A idade media era de {v}.', 'Hoxe é de {v}.'],
    'mayores-65-pct': ['Tiñan 65 anos ou máis o {v} dos habitantes.', 'Hoxe, o {v}.'],
    fecundidad: ['Cada muller tiña de media {v} fillos.', 'Hoxe, {v}.'],
    natalidad: ['Nacían {v} nenos por cada 1.000 habitantes.', 'Hoxe, {v}.'],
    'edad-media-maternidad': ['As nais tiñan de media {v} ao dar a luz.', 'Hoxe, {v}.'],
    'edad-primer-matrimonio': ['A xente casaba por primeira vez aos {v}.', 'Agora, aos {v}.'],
    'tasa-paro': ['A taxa de paro era do {v}.', 'Hoxe é do {v}.'],
    'afiliados-ss-ultimo-dia': ['Había {v} afiliados á Seguridade Social.', 'Hoxe hai {v}.'],
    'paro-registrado': ['Había {v} parados rexistrados.', 'Hoxe hai {v}.'],
    'salario-minimo': ['O salario mínimo era de {v}.', 'Agora é de {v}.'],
    'pension-media': ['A pensión media era de {v}.', 'Agora é de {v}.'],
    'pib-per-capita': ['O PIB por habitante era de {v}.', 'Hoxe é de {v}.'],
    'deuda-pib': ['A débeda pública era o {v} do PIB.', 'Hoxe é o {v}.'],
    'precio-vivienda-m2': ['O metro cadrado de vivenda custaba {v}.', 'Hoxe custa {v}.'],
    'vivienda-anos-renta': ['Unha vivenda custaba {v} de renda dun fogar.', 'Hoxe, {v}.'],
    'euribor-12m': ['O euríbor estaba no {v}.', 'Hoxe está no {v}.'],
    'abandono-escolar': ['Deixaba cedo os estudos o {v} da mocidade.', 'Hoxe, o {v}.'],
    'estudios-superiores-25-34': ['Tiña estudos superiores o {v} dos de 25 a 34 anos.', 'Hoxe, o {v}.'],
    'escolarizacion-0-2': ['Ía á escola infantil o {v} dos nenos de 0 a 2 anos.', 'Hoxe, o {v}.'],
    'alumnos-por-profesor': ['Había {v} por profesor.', 'Hoxe, {v}.'],
    medicos: ['Había {v} médicos por cada 100.000 habitantes.', 'Hoxe, {v}.'],
    'red-autovias': ['Había {v} de autoestradas e autovías.', 'Hoxe, {v}.'],
    'oficinas-bancarias': ['Había {v} oficinas bancarias.', 'Quedan {v}.'],
    'matriculaciones-turismos': ['Matriculábanse {v} coches ao ano.', 'Hoxe, {v}.'],
    'emisiones-gei': ['Cada habitante emitía {v} toneladas de gases de efecto invernadoiro.', 'Hoxe, {v}.'],
  },
  eu: {
    poblacion: ['{v} biztanle zineten.', 'Gaur {v} zarete.'],
    'esperanza-vida': ['Jaiotzean espero zen bizi-itxaropena: {v}.', 'Gaur: {v}.'],
    'edad-media': ['Batez besteko adina: {v}.', 'Gaur: {v}.'],
    'mayores-65-pct': ['65 urte edo gehiago zituztenak: biztanleen {v}.', 'Gaur: {v}.'],
    fecundidad: ['Emakume bakoitzak batez beste {v} seme-alaba zituen.', 'Gaur: {v}.'],
    natalidad: ['1.000 biztanleko {v} haur jaiotzen ziren.', 'Gaur: {v}.'],
    'edad-media-maternidad': ['Amek batez beste {v} zituzten erditzean.', 'Gaur: {v}.'],
    'edad-primer-matrimonio': ['Lehen aldiz ezkontzeko adina: {v}.', 'Orain: {v}.'],
    'tasa-paro': ['Langabezia-tasa: {v}.', 'Gaur: {v}.'],
    'afiliados-ss-ultimo-dia': ['Gizarte Segurantzan {v} afiliatu zeuden.', 'Gaur: {v}.'],
    'paro-registrado': ['Erregistratutako langabeak: {v}.', 'Gaur: {v}.'],
    'salario-minimo': ['Gutxieneko soldata: {v}.', 'Orain: {v}.'],
    'pension-media': ['Batez besteko pentsioa: {v}.', 'Orain: {v}.'],
    'pib-per-capita': ['Biztanleko BPGa: {v}.', 'Gaur: {v}.'],
    'deuda-pib': ['Zor publikoa: BPGaren {v}.', 'Gaur: {v}.'],
    'precio-vivienda-m2': ['Etxebizitzaren metro koadroa: {v}.', 'Gaur: {v}.'],
    'vivienda-anos-renta': ['Etxebizitza bat erosteko behar zen errenta: {v}.', 'Gaur: {v}.'],
    'euribor-12m': ['Euriborra: {v}.', 'Gaur: {v}.'],
    'abandono-escolar': ['Ikasketak goiz uzten zituzten gazteak: {v}.', 'Gaur: {v}.'],
    'estudios-superiores-25-34': ['Goi-mailako ikasketak zituzten 25 eta 34 urte artekoak: {v}.', 'Gaur: {v}.'],
    'escolarizacion-0-2': ['Haur-eskolara zihoazen 0 eta 2 urte arteko haurrak: {v}.', 'Gaur: {v}.'],
    'alumnos-por-profesor': ['Irakasle bakoitzeko {v} zeuden.', 'Gaur: {v}.'],
    medicos: ['100.000 biztanleko {v} mediku zeuden.', 'Gaur: {v}.'],
    'red-autovias': ['Autobideak eta autobiak: {v}.', 'Gaur: {v}.'],
    'oficinas-bancarias': ['Banku-bulegoak: {v}.', 'Gaur: {v}.'],
    'matriculaciones-turismos': ['Urtean matrikulatutako autoak: {v}.', 'Gaur: {v}.'],
    'emisiones-gei': ['Biztanle bakoitzak {v} tona berotegi-efektuko gas isurtzen zituen.', 'Gaur: {v}.'],
  },
};
export const frasesNaciste = (l: Idioma) => FRASES[l];

const GRUPOS: Record<Idioma, Record<string, string>> = {
  en: { 'Población': 'Population', 'Trabajo y dinero': 'Work and money', 'Vivienda': 'Housing', 'Educación y salud': 'Education and health', 'El país': 'The country' },
  ca: { 'Población': 'Població', 'Trabajo y dinero': 'Feina i diners', 'Vivienda': 'Habitatge', 'Educación y salud': 'Educació i salut', 'El país': 'El país' },
  gl: { 'Población': 'Poboación', 'Trabajo y dinero': 'Traballo e diñeiro', 'Vivienda': 'Vivenda', 'Educación y salud': 'Educación e saúde', 'El país': 'O país' },
  eu: { 'Población': 'Biztanleria', 'Trabajo y dinero': 'Lana eta dirua', 'Vivienda': 'Etxebizitza', 'Educación y salud': 'Hezkuntza eta osasuna', 'El país': 'Herrialdea' },
};
export const gruposNaciste = (l: Idioma) => GRUPOS[l];

const ESTADOS: Record<Idioma, Record<string, string>> = {
  en: { provisional: 'provisional', avance: 'a flash estimate', estimado: 'an estimate', 'previsión': 'a forecast' },
  ca: { provisional: 'provisional', avance: 'un avançament', estimado: 'una estimació', 'previsión': 'una previsió' },
  gl: { provisional: 'provisional', avance: 'un avance', estimado: 'unha estimación', 'previsión': 'unha previsión' },
  eu: { provisional: 'behin-behinekoa', avance: 'aurrerapena', estimado: 'estimazioa', 'previsión': 'aurreikuspena' },
};

type Fijos = Omit<TextosNaciste, 'lengua' | 'frases' | 'grupos' | 'estados' | 'nombres' | 'fichas' | 'unidades' | 'fuentes'>;
const FIJOS: Record<Idioma, Fijos> = {
  en: {
    desde: 'Since {ano}', millones: '{n} million', habitantes: 'people: from {a} to {b}.',
    precios: 'Prices have multiplied by {f} from {p1} to {p2} (INE consumer price index): what cost €100 then costs €{n} today.',
    antesAhora: 'Then and now', sub: '{n} figures. Each one comes with its period; “now” is the latest figure published.',
    dato: 'Figure', ahora: 'Now', cambio: 'Change', caption: 'Spain in {ano} and in the latest figure published',
    frasesH2: 'In sentences, to share', verFrases: 'See all {n} sentences',
    primerDato: 'The series starts in {y}: this is its first figure, not the one for {ano}.',
    enEurosHoy: 'In today\'s euros, {v}', entonces: 'Back then, {p}', pesetas: '{n} pesetas', ojo: 'Note:',
    ruptura: 'The method changed in {y}: figures from before and after are not directly comparable (more on the indicator page).',
    ultimoEs: 'The latest figure is {e}.', primerAno: 'In {y}, the first year with data: {f}',
    igual: 'no change', puntos: '{n} points', descontando: ' after inflation',
    millon1: '1 million', millonN: '{n} million', alMes: 'a month',
  },
  ca: {
    desde: 'Des del {ano}', millones: '{n} milions', habitantes: 'd\'habitants: de {a} a {b}.',
    precios: 'Els preus s\'han multiplicat per {f} des {p1} fins a {p2} (IPC de l\'INE): el que costava 100 € costa avui {n} €.',
    antesAhora: 'Abans i ara', sub: '{n} dades. Cada xifra va amb el seu període; la d\'«ara» és l\'última dada publicada.',
    dato: 'Dada', ahora: 'Ara', cambio: 'Canvi', caption: 'Espanya el {ano} i en l\'última dada publicada',
    frasesH2: 'En frases, per compartir', verFrases: 'Mostra les {n} frases',
    primerDato: 'La sèrie comença el {y}: és la seva primera dada, no la del {ano}.',
    enEurosHoy: 'En euros d\'avui, {v}', entonces: 'Aleshores, {p}', pesetas: '{n} pessetes', ojo: 'Compte:',
    ruptura: 'El mètode va canviar el {y}: les dades d\'abans i de després no es comparen directament (més a la fitxa de la dada).',
    ultimoEs: 'L\'última dada és {e}.', primerAno: 'El {y}, primer any amb dades: {f}',
    igual: 'igual', puntos: '{n} punts', descontando: ' descomptant la inflació',
    millon1: '1 milió', millonN: '{n} milions', alMes: 'al mes',
  },
  gl: {
    desde: 'Desde {ano}', millones: '{n} millóns', habitantes: 'de habitantes: de {a} a {b}.',
    precios: 'Os prezos multiplicáronse por {f} desde {p1} ata {p2} (IPC do INE): o que custaba 100 € custa hoxe {n} €.',
    antesAhora: 'Antes e agora', sub: '{n} datos. Cada cifra vai co seu período; a de «agora» é o último dato publicado.',
    dato: 'Dato', ahora: 'Agora', cambio: 'Cambio', caption: 'España en {ano} e no último dato publicado',
    frasesH2: 'En frases, para compartir', verFrases: 'Ver as {n} frases',
    primerDato: 'A serie comeza en {y}: é o seu primeiro dato, non o de {ano}.',
    enEurosHoy: 'En euros de hoxe, {v}', entonces: 'Daquela, {p}', pesetas: '{n} pesetas', ojo: 'Ollo:',
    ruptura: 'O método cambiou en {y}: os datos de antes e de despois non se comparan sen máis (máis na ficha do dato).',
    ultimoEs: 'O último dato é {e}.', primerAno: 'En {y}, primeiro ano con datos: {f}',
    igual: 'igual', puntos: '{n} puntos', descontando: ' descontando a inflación',
    millon1: '1 millón', millonN: '{n} millóns', alMes: 'ao mes',
  },
  eu: {
    desde: '{ano} urtetik hona', millones: '{n} milioi', habitantes: 'biztanle: lehen {a}, gaur {b}.',
    precios: 'Prezioak {f} aldiz biderkatu dira {p1} eta {p2} artean (INEren KPIa): orduan 100 € balio zuenak gaur {n} € balio du.',
    antesAhora: 'Lehen eta orain', sub: '{n} datu. Zifra bakoitzak bere aldia du; «orain» zutabekoa argitaratutako azken datua da.',
    dato: 'Datua', ahora: 'Orain', cambio: 'Aldaketa', caption: 'Espainia {ano} urtean eta argitaratutako azken datuan',
    frasesH2: 'Esaldietan, partekatzeko', verFrases: 'Ikusi {n} esaldiak',
    primerDato: 'Seriea {y} urtean hasten da: bere lehen datua da, ez {ano} urtekoa.',
    enEurosHoy: 'Gaurko eurotan, {v}', entonces: 'Orduan, {p}', pesetas: '{n} pezeta', ojo: 'Kontuz:',
    ruptura: 'Metodoa {y} urtean aldatu zen: aurreko eta ondorengo datuak ezin dira zuzenean alderatu (gehiago datuaren fitxan).',
    ultimoEs: 'Azken datua: {e}.', primerAno: 'Lehen datua {y} urtekoa da. {f}',
    igual: 'berdin', puntos: '{n} puntu', descontando: ' inflazioa kenduta',
    millon1: '1 milioi', millonN: '{n} milioi', alMes: 'hilean',
  },
};

/** Los textos del resultado, sin lo que se rellena al compilar. */
export const textosNaciste = (l: Idioma): Omit<TextosNaciste, 'nombres' | 'fichas' | 'unidades' | 'fuentes'> => ({ lengua: l, ...FIJOS[l], frases: FRASES[l], grupos: GRUPOS[l], estados: ESTADOS[l] });

export const NACISTE_UI: Record<Idioma, Pagina> = {
  en: {
    title: 'Spain since you were born: how much everything has changed since your year',
    description: 'Enter the year you were born and see how much Spain has changed since: population, life expectancy, unemployment, the minimum wage in today\'s euros, house prices and {n} more figures, each with its period and official source.',
    kicker: 'Calculator', h1: 'Spain since you were born',
    lead: 'Enter your year and see how much the country has changed since then, with official data. Each figure comes with its period, and “now” is always the latest figure published.',
    label: 'You were born in', ver: 'See', rango: 'From {d} to {h}. If a figure did not exist yet in your year, its first figure is used and we say so.',
    metodoH2: 'How it is calculated',
    metodo: 'For each figure we take the last one the source gave in the year you enter (December, or the fourth quarter, if the series is monthly or quarterly) and compare it with the latest published. If a series starts after your year, its first figure is used and we say so. Euros from back then are converted into today\'s euros with the INE consumer price index, for the same month, and those from before 2002 are also given in pesetas (166.386 pesetas per euro). When a series changed its definition between your year and today, we say so. The data say what changed, not why.',
    datosDe: 'The data on this page:', mcpDe: 'The MCP server also gives them with the {t} tool', comoUsarlo: 'how to use it',
    juego: 'And if you fancy playing with data, try {j}, the daily game (in Spanish).',
    compartir: 'Share link', copiado: 'Link copied', compartirTexto: 'How Spain has changed since {ano}, with official data',
    docTitulo: 'Spain since {ano}: how much everything has changed · How is Spain doing?',
    error: 'The data could not be loaded. Try again in a moment.', invalido: 'Enter a year between {d} and {h}.',
    portada: 'Home', calculadoras: 'Calculators', estas: 'You are here',
  },
  ca: {
    title: 'Espanya des que vas néixer: quant ha canviat tot des del teu any',
    description: 'Posa l\'any en què vas néixer i mira quant ha canviat Espanya des d\'aleshores: habitants, esperança de vida, atur, salari mínim en euros d\'avui, preu de l\'habitatge i {n} dades més, cadascuna amb el seu període i la seva font oficial.',
    kicker: 'Calculadora', h1: 'Espanya des que vas néixer',
    lead: 'Posa el teu any i mira quant ha canviat el país des d\'aleshores, amb dades oficials. Cada xifra porta el seu període i la d\'«ara» és sempre l\'última dada publicada.',
    label: 'Vas néixer el', ver: 'Mostra', rango: 'Del {d} al {h}. Si una dada encara no existia el teu any, se\'n fa servir la primera i es diu.',
    metodoH2: 'Com es calcula',
    metodo: 'Per a cada dada es pren l\'última que va donar la font l\'any que poses (desembre, o el quart trimestre, si la sèrie és mensual o trimestral) i es compara amb l\'última publicada. Si una sèrie comença després del teu any, se\'n fa servir la primera dada i s\'avisa. Els euros d\'aleshores es passen a euros d\'avui amb l\'IPC de l\'INE, del mateix mes, i els d\'abans del 2002 es donen també en pessetes (166,386 pessetes per euro). Quan una sèrie va canviar de definició entre el teu any i avui, es diu. Les dades diuen què va canviar, no per què.',
    datosDe: 'Les dades d\'aquesta pàgina:', mcpDe: 'També les dona el servidor MCP amb l\'eina {t}', comoUsarlo: 'com fer-lo servir',
    juego: 'I si et ve de gust jugar amb dades, prova {j}, el joc diari (en castellà).',
    compartir: 'Comparteix l\'enllaç', copiado: 'Enllaç copiat', compartirTexto: 'Com ha canviat Espanya des del {ano}, amb dades oficials',
    docTitulo: 'Espanya des del {ano}: quant ha canviat tot · Com va Espanya?',
    error: 'No s\'han pogut carregar les dades. Torna-ho a provar d\'aquí a un moment.', invalido: 'Posa un any entre el {d} i el {h}.',
    portada: 'Portada', calculadoras: 'Calculadores', estas: 'Ets aquí',
  },
  gl: {
    title: 'España desde que naciches: canto cambiou todo desde o teu ano',
    description: 'Pon o ano no que naciches e mira canto cambiou España desde entón: habitantes, esperanza de vida, paro, salario mínimo en euros de hoxe, prezo da vivenda e {n} datos máis, cada un co seu período e a súa fonte oficial.',
    kicker: 'Calculadora', h1: 'España desde que naciches',
    lead: 'Pon o teu ano e mira canto cambiou o país desde entón, con datos oficiais. Cada cifra leva o seu período e a de «agora» é sempre o último dato publicado.',
    label: 'Naciches en', ver: 'Ver', rango: 'De {d} a {h}. Se un dato aínda non existía no teu ano, úsase o seu primeiro dato e dise.',
    metodoH2: 'Como se calcula',
    metodo: 'Para cada dato tómase o último que deu a fonte no ano que pos (decembro, ou o cuarto trimestre, se a serie é mensual ou trimestral) e compárase co último publicado. Se unha serie comeza despois do teu ano, úsase o seu primeiro dato e avísase. Os euros de entón pásanse a euros de hoxe co IPC do INE, do mesmo mes, e os de antes de 2002 dánse tamén en pesetas (166,386 pesetas por euro). Cando unha serie cambiou de definición entre o teu ano e hoxe, dise. Os datos din que cambiou, non por que.',
    datosDe: 'Os datos desta páxina:', mcpDe: 'Tamén os dá o servidor MCP coa ferramenta {t}', comoUsarlo: 'como usalo',
    juego: 'E se che apetece xogar con datos, proba {j}, o xogo diario (en castelán).',
    compartir: 'Compartir ligazón', copiado: 'Ligazón copiada', compartirTexto: 'Como cambiou España desde {ano}, con datos oficiais',
    docTitulo: 'España desde {ano}: canto cambiou todo · Como vai España?',
    error: 'Non se puideron cargar os datos. Volve tentalo nun momento.', invalido: 'Pon un ano entre {d} e {h}.',
    portada: 'Portada', calculadoras: 'Calculadoras', estas: 'Estás aquí',
  },
  eu: {
    title: 'Espainia jaio zinenetik: zenbat aldatu den dena zure urtetik',
    description: 'Idatzi jaio zinen urtea eta ikusi zenbat aldatu den Espainia ordutik: biztanleak, bizi-itxaropena, langabezia, gutxieneko soldata gaurko eurotan, etxebizitzaren prezioa eta beste {n} datu, bakoitza bere aldiarekin eta iturri ofizialarekin.',
    kicker: 'Kalkulagailua', h1: 'Espainia jaio zinenetik',
    lead: 'Idatzi zure urtea eta ikusi zenbat aldatu den herrialdea ordutik, datu ofizialekin. Zifra bakoitzak bere aldia du, eta «orain» beti argitaratutako azken datua da.',
    label: 'Jaiotze-urtea', ver: 'Ikusi', rango: '{d} eta {h} artean. Zure urtean datu bat oraindik ez bazegoen, bere lehen datua erabiltzen da eta hala esaten da.',
    metodoH2: 'Nola kalkulatzen den',
    metodo: 'Datu bakoitzerako, iturriak zuk idatzitako urtean emandako azkena hartzen da (abendua, edo laugarren hiruhilekoa, seriea hilekoa edo hiruhilekoa bada) eta argitaratutako azkenarekin alderatzen da. Serie bat zure urtearen ondoren hasten bada, bere lehen datua erabiltzen da eta hala esaten da. Orduko euroak gaurko eurotara pasatzen dira INEren KPIarekin, hilabete berekoa, eta 2002 baino lehenagokoak pezetatan ere ematen dira (166,386 pezeta euro bakoitzeko). Serie batek definizioa aldatu badu zure urtearen eta gaurko egunaren artean, hala esaten da. Datuek zer aldatu den esaten dute, ez zergatik.',
    datosDe: 'Orri honetako datuak:', mcpDe: 'MCP zerbitzariak ere ematen ditu, {t} tresnarekin', comoUsarlo: 'nola erabili',
    juego: 'Eta datuekin jolastu nahi baduzu, probatu {j}, eguneko jokoa (gaztelaniaz).',
    compartir: 'Partekatu esteka', copiado: 'Esteka kopiatuta', compartirTexto: 'Nola aldatu den Espainia {ano} urtetik, datu ofizialekin',
    docTitulo: 'Espainia {ano} urtetik: zenbat aldatu den dena · Nola dabil Espainia?',
    error: 'Ezin izan dira datuak kargatu. Saiatu berriro geroago.', invalido: 'Idatzi {d} eta {h} arteko urte bat.',
    portada: 'Hasiera', calculadoras: 'Kalkulagailuak', estas: 'Hemen zaude',
  },
};
