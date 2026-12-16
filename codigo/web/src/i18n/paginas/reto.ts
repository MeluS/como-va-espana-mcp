// «Reto con tu municipio» (/docentes/reto/) en inglés, catalán, gallego y euskera: dirección, rótulos de la página,
// textos del script y las frases de las preguntas y respuestas que escribe el Worker (src/lib/reto-lengua.ts, a partir
// de las cifras del reto en castellano de worker/mcp/reto-municipio.js). Traducción hecha a mano. Sin imports de node:
// lo lee también el Worker. En los textos, {n} es el municipio, {x} una cifra, {p} un periodo o un lugar; en catalán,
// {dn} y {dp} son «de»/«d'» con el municipio o la provincia, y en gallego «de A Coruña» pasa a «da Coruña» al escribirlo.
import type { Idioma } from '../unidades';
import { docentesHref, type IdiomaDoc } from '../docentes/textos';

export const RUTA_RETO: Record<Idioma, string> = { en: 'challenge', ca: 'repte', gl: 'reto', eu: 'erronka' };
/** Dirección del reto en cada lengua (la española es /docentes/reto/). */
export const retoHref = (l: IdiomaDoc) => (l === 'es' ? '/docentes/reto/' : docentesHref(l, `${RUTA_RETO[l]}/`));
/** Las preguntas del reto en JSON (el Worker): /api/docentes/reto/<código INE>.json, con ?l= en otra lengua. */
export const retoApi = (l: IdiomaDoc, codigo: string) => `/api/docentes/reto/${codigo}.json${l === 'es' ? '' : `?l=${l}`}`;

type Tres = { mas: string; menos: string; igual: string };
export type TextosReto = {
  /** Unidades de las cifras del reto, por su texto en castellano; {x} es el número ya escrito en la lengua. */
  unidades: Record<string, string>;
  pct: string;
  desde: string; personasAno: string; igualAno: string; porCien: string;
  fotocasa: string; fotocasaFuente: string; datoDe: string;
  /** {p}: «Data for 2024»; {t}: el periodo solo («2024»). */
  antiguo: string;
  espana: string;
  pob: { pregunta: string; gana: string; pierde: string; sinCambio: string; provincia: string; cambio: Tres };
  edad: { pregunta: string; r: Tres };
  mayores: { pregunta: string; r: Tres };
  renta: { pregunta: string; encima: string; debajo: string };
  turisticas: { pregunta: string; r: Tres };
  sinEspana: string;
  enEspana: { encima: string; debajo: string; porHab: string };
  paro: { pregunta: string; cambio: string; r: Tres; divide: string };
  alquiler: { pregunta: string; anuncios: string; espana: string; mas: string; menos: string };
  fuentes: Record<string, string>;
  paraLaClase: string; nota: string;
};

export const RETO_TX: Record<Idioma, TextosReto> = {
  en: {
    unidades: { 'habitantes': '{x} inhabitants', 'años': '{x} years', '% de la población': '{x}% of the population', '€ al año': '€{x} a year', '% de las viviendas': '{x}% of homes', 'personas': '{x} people', '€ al mes': '€{x} a month', '€': '€{x}', '%': '{x}%' },
    pct: '{x}%', desde: '{x} since {p}', personasAno: '{x} people', igualAno: 'The same as a year ago.', porCien: '{x} (Spain: {p})',
    fotocasa: 'according to the Fotocasa Real Estate Index', fotocasaFuente: 'Fotocasa Real Estate Index', datoDe: ' (figure for {p})',
    antiguo: '{p}: it is the latest the source has published. Always give the year with the figure.', espana: 'Spain',
    pob: {
      pregunta: 'How many inhabitants does {n} have? Has it grown over the last ten years? More or less than its province?',
      gana: 'It has gained inhabitants: {x}.', pierde: 'It has lost inhabitants: {x}.',
      sinCambio: 'The page does not give the change over ten years: look up the population ten years ago on the municipality page.',
      provincia: '{p} province: {x} from {a} to {b}.',
      cambio: { mas: 'The change in {n} is greater than that of its province.', menos: 'The change in {n} is smaller than that of its province.', igual: 'The change in {n} is the same as that of its province.' },
    },
    edad: {
      pregunta: 'Is {n} younger or older than Spain? Look at the average age.',
      r: { mas: 'The average age is higher than in Spain: the population is older.', menos: 'The average age is lower than in Spain: the population is younger.', igual: 'The average age is the same as in Spain: the population is just as old.' },
    },
    mayores: {
      pregunta: 'What share of the residents of {n} are 65 or older? More than in Spain?',
      r: { mas: 'In proportion, there are more people aged 65 or over than in Spain.', menos: 'In proportion, there are fewer people aged 65 or over than in Spain.', igual: 'In proportion, there are as many people aged 65 or over as in Spain.' },
    },
    renta: {
      pregunta: 'Is the average income per person in {n} above or below that of Spain?',
      encima: 'It is above that of Spain. Remember it is an average: it does not tell you how much each household has.',
      debajo: 'It is below that of Spain. Remember it is an average: it does not tell you how much each household has.',
    },
    turisticas: {
      pregunta: 'What percentage of the homes in {n} are tourist homes? More than in Spain?',
      r: { mas: 'In proportion, there are more tourist homes than in Spain.', menos: 'In proportion, there are fewer tourist homes than in Spain.', igual: 'In proportion, there are as many tourist homes as in Spain.' },
    },
    sinEspana: 'Compare it with the figure for Spain on its page.',
    enEspana: { encima: 'Above {p} of the {x} municipalities in Spain with data', debajo: 'Below {p} of the {x} municipalities in Spain with data', porHab: ', in unemployed people per inhabitant' },
    paro: {
      pregunta: 'How many people are registered as unemployed in {n}? To compare it with Spain, why do you have to divide by the number of inhabitants?',
      cambio: 'Change in a year: {x}.',
      r: { mas: 'Per 100 inhabitants there are more registered unemployed people than in Spain: {a}, compared with {b}.', menos: 'Per 100 inhabitants there are fewer registered unemployed people than in Spain: {a}, compared with {b}.', igual: 'Per 100 inhabitants there are as many registered unemployed people as in Spain: {a}, compared with {b}.' },
      divide: 'You divide because a large municipality has more unemployed people just because it has more people.',
    },
    alquiler: {
      pregunta: 'How much do listings ask to rent an 80 m² flat in {n}? And in Spain?',
      anuncios: 'This is what the listings ask, not what is signed.',
      espana: 'In Spain, an 80 m² flat is advertised for about {x}:', mas: 'in {p}, more.', menos: 'in {p}, less.',
    },
    fuentes: { 'INE, Viviendas turísticas en España (estadística experimental)': 'INE, Tourist homes in Spain (experimental statistics)', 'Índice Inmobiliario Fotocasa': 'Fotocasa Real Estate Index' },
    paraLaClase: 'Each student does the challenge with their municipality and the class puts the figures together in a shared table (population, average age, unemployment per 100 inhabitants, income). Which municipality is the youngest? Which has the most unemployment per inhabitant? Always compare the same period.',
    nota: 'Only the figures the municipality has are shown: small ones have fewer. Each figure comes with its period; if it is more than a year old, it is the latest the source has published.',
  },
  ca: {
    unidades: { 'habitantes': '{x} habitants', 'años': '{x} anys', '% de la población': '{x} % de la població', '€ al año': "{x} € l'any", '% de las viviendas': '{x} % dels habitatges', 'personas': '{x} persones', '€ al mes': '{x} € al mes', '€': '{x} €', '%': '{x} %' },
    pct: '{x} %', desde: '{x} des de {p}', personasAno: '{x} persones', igualAno: 'Igual que fa un any.', porCien: '{x} (Espanya: {p})',
    fotocasa: "segons l'Índex Immobiliari Fotocasa", fotocasaFuente: 'Índex Immobiliari Fotocasa', datoDe: ' (dada: {p})',
    antiguo: "{p}: és l'última que ha publicat la font. Digues sempre l'any al costat de la xifra.", espana: 'Espanya',
    pob: {
      pregunta: 'Quants habitants té {n}? Ha crescut en els últims deu anys? Més o menys que la seva província?',
      gana: 'Ha guanyat habitants: {x}.', pierde: 'Ha perdut habitants: {x}.',
      sinCambio: 'La fitxa no dona el canvi en deu anys: busqueu la població de fa deu anys a la fitxa del municipi.',
      provincia: 'Província {dp}: {x} del {a} al {b}.',
      cambio: { mas: 'El canvi {dn} és més gran que el de la seva província.', menos: 'El canvi {dn} és més petit que el de la seva província.', igual: 'El canvi {dn} és igual que el de la seva província.' },
    },
    edad: {
      pregunta: "{n} és més jove o més gran que Espanya? Mireu l'edat mitjana.",
      r: { mas: "L'edat mitjana és més alta que la d'Espanya: la població és més gran.", menos: "L'edat mitjana és més baixa que la d'Espanya: la població és més jove.", igual: "L'edat mitjana és igual que la d'Espanya: la població és igual de gran." },
    },
    mayores: {
      pregunta: 'Quina part dels veïns {dn} té 65 anys o més? Més que a Espanya?',
      r: { mas: 'Hi ha més persones de 65 anys o més, en proporció, que a Espanya.', menos: 'Hi ha menys persones de 65 anys o més, en proporció, que a Espanya.', igual: 'Hi ha les mateixes persones de 65 anys o més, en proporció, que a Espanya.' },
    },
    renta: {
      pregunta: "La renda mitjana per persona {dn} està per sobre o per sota de la d'Espanya?",
      encima: "Està per sobre de la d'Espanya. Recordeu que és una mitjana: no diu quant té cada llar.",
      debajo: "Està per sota de la d'Espanya. Recordeu que és una mitjana: no diu quant té cada llar.",
    },
    turisticas: {
      pregunta: 'Quin percentatge dels habitatges {dn} són turístics? Més que a Espanya?',
      r: { mas: 'Hi ha més habitatges turístics, en proporció, que a Espanya.', menos: 'Hi ha menys habitatges turístics, en proporció, que a Espanya.', igual: 'Hi ha els mateixos habitatges turístics, en proporció, que a Espanya.' },
    },
    sinEspana: "Compareu-ho amb la dada d'Espanya a la seva fitxa.",
    enEspana: { encima: "Per sobre del {p} dels {x} municipis d'Espanya amb dada", debajo: "Per sota del {p} dels {x} municipis d'Espanya amb dada", porHab: ', en aturats per habitant' },
    paro: {
      pregunta: "Quantes persones hi ha a l'atur registrat a {n}? Per comparar-ho amb Espanya, per què cal dividir entre els habitants?",
      cambio: 'Canvi en un any: {x}.',
      r: { mas: 'Per cada 100 habitants hi ha més aturats registrats que a Espanya: {a}, davant de {b}.', menos: 'Per cada 100 habitants hi ha menys aturats registrats que a Espanya: {a}, davant de {b}.', igual: 'Per cada 100 habitants hi ha els mateixos aturats registrats que a Espanya: {a}, davant de {b}.' },
      divide: 'Es divideix perquè un municipi gran té més aturats només per tenir més gent.',
    },
    alquiler: {
      pregunta: 'Quant es demana per llogar un pis de 80 m² a {n}? I a Espanya?',
      anuncios: 'És el que demanen els anuncis, no el que se signa.',
      espana: "A Espanya, un pis de 80 m² s'anuncia per uns {x}:", mas: 'a {p}, més.', menos: 'a {p}, menys.',
    },
    fuentes: { 'INE, Viviendas turísticas en España (estadística experimental)': 'INE, Habitatges turístics a Espanya (estadística experimental)', 'Índice Inmobiliario Fotocasa': 'Índex Immobiliari Fotocasa' },
    paraLaClase: 'Cada alumne fa el repte amb el seu municipi i la classe ajunta les xifres en una taula comuna (població, edat mitjana, atur per cada 100 habitants, renda). Quin municipi és el més jove? Quin té més atur per habitant? Compareu sempre el mateix període.',
    nota: "Només surten les dades que té el municipi: els petits en tenen menys. Cada xifra porta el seu període; si és de fa més d'un any, és l'última que ha publicat la font.",
  },
  gl: {
    unidades: { 'habitantes': '{x} habitantes', 'años': '{x} anos', '% de la población': '{x} % da poboación', '€ al año': '{x} € ao ano', '% de las viviendas': '{x} % das vivendas', 'personas': '{x} persoas', '€ al mes': '{x} € ao mes', '€': '{x} €', '%': '{x} %' },
    pct: '{x} %', desde: '{x} desde {p}', personasAno: '{x} persoas', igualAno: 'Igual que hai un ano.', porCien: '{x} (España: {p})',
    fotocasa: 'segundo o Índice Inmobiliario Fotocasa', fotocasaFuente: 'Índice Inmobiliario Fotocasa', datoDe: ' (dato de {p})',
    antiguo: '{p}: é o último que publicou a fonte. Di sempre o ano xunto á cifra.', espana: 'España',
    pob: {
      pregunta: 'Cantos habitantes ten {n}? Medrou nos últimos dez anos? Máis ou menos ca súa provincia?',
      gana: 'Gañou habitantes: {x}.', pierde: 'Perdeu habitantes: {x}.',
      sinCambio: 'A ficha non dá o cambio en dez anos: buscade a poboación de hai dez anos na ficha do concello.',
      provincia: 'Provincia de {p}: {x} de {a} a {b}.',
      cambio: { mas: 'O cambio de {n} é maior que o da súa provincia.', menos: 'O cambio de {n} é menor que o da súa provincia.', igual: 'O cambio de {n} é igual que o da súa provincia.' },
    },
    edad: {
      pregunta: 'É {n} máis novo ou máis vello ca España? Mirade a idade media.',
      r: { mas: 'A idade media é máis alta ca a de España: a poboación é máis vella.', menos: 'A idade media é máis baixa ca a de España: a poboación é máis nova.', igual: 'A idade media é igual ca a de España: a poboación é igual de vella.' },
    },
    mayores: {
      pregunta: 'Que parte dos veciños de {n} ten 65 anos ou máis? Máis ca en España?',
      r: { mas: 'Hai máis persoas de 65 anos ou máis, en proporción, ca en España.', menos: 'Hai menos persoas de 65 anos ou máis, en proporción, ca en España.', igual: 'Hai as mesmas persoas de 65 anos ou máis, en proporción, ca en España.' },
    },
    renta: {
      pregunta: 'A renda media por persoa de {n} está por riba ou por baixo da de España?',
      encima: 'Está por riba da de España. Lembrade que é unha media: non di canto ten cada fogar.',
      debajo: 'Está por baixo da de España. Lembrade que é unha media: non di canto ten cada fogar.',
    },
    turisticas: {
      pregunta: 'Que porcentaxe das vivendas de {n} son turísticas? Máis ca en España?',
      r: { mas: 'Hai máis vivendas turísticas, en proporción, ca en España.', menos: 'Hai menos vivendas turísticas, en proporción, ca en España.', igual: 'Hai as mesmas vivendas turísticas, en proporción, ca en España.' },
    },
    sinEspana: 'Comparádeo co dato de España na súa ficha.',
    enEspana: { encima: 'Por riba do {p} dos {x} concellos de España con dato', debajo: 'Por baixo do {p} dos {x} concellos de España con dato', porHab: ', en parados por habitante' },
    paro: {
      pregunta: 'Cantas persoas hai no paro rexistrado en {n}? Para comparalo con España, por que hai que dividir entre os habitantes?',
      cambio: 'Cambio nun ano: {x}.',
      r: { mas: 'Por cada 100 habitantes hai máis parados rexistrados ca en España: {a}, fronte a {b}.', menos: 'Por cada 100 habitantes hai menos parados rexistrados ca en España: {a}, fronte a {b}.', igual: 'Por cada 100 habitantes hai os mesmos parados rexistrados ca en España: {a}, fronte a {b}.' },
      divide: 'Divídese porque un concello grande ten máis parados só por ter máis xente.',
    },
    alquiler: {
      pregunta: 'Canto se pide por alugar un piso de 80 m² en {n}? E en España?',
      anuncios: 'É o que piden os anuncios, non o que se asina.',
      espana: 'En España, un piso de 80 m² anúnciase por uns {x}:', mas: 'en {p}, máis.', menos: 'en {p}, menos.',
    },
    fuentes: { 'INE, Viviendas turísticas en España (estadística experimental)': 'INE, Vivendas turísticas en España (estatística experimental)', 'Índice Inmobiliario Fotocasa': 'Índice Inmobiliario Fotocasa' },
    paraLaClase: 'Cada alumno fai o reto co seu concello e a clase xunta as cifras nunha táboa común (poboación, idade media, paro por cada 100 habitantes, renda). Que concello é o máis novo? Cal ten máis paro por habitante? Comparade sempre o mesmo período.',
    nota: 'Só saen os datos que ten o concello: os pequenos teñen menos. Cada cifra leva o seu período; se é de hai máis dun ano, é a última que publicou a fonte.',
  },
  eu: {
    unidades: { 'habitantes': '{x} biztanle', 'años': '{x} urte', '% de la población': 'biztanleriaren % {x}', '€ al año': '{x} € urtean', '% de las viviendas': 'etxebizitzen % {x}', 'personas': '{x} pertsona', '€ al mes': '{x} € hilean', '€': '{x} €', '%': '% {x}' },
    pct: '% {x}', desde: '{x} ({p} urteaz geroztik)', personasAno: '{x} pertsona', igualAno: 'Duela urtebete bezala.', porCien: '{x} (Espainia: {p})',
    fotocasa: 'Fotocasa Higiezinen Indizearen arabera', fotocasaFuente: 'Fotocasa Higiezinen Indizea', datoDe: ' (datua: {p})',
    antiguo: 'Iturriak argitaratu duen azkena da ({t}). Esan beti urtea zifrarekin batera.', espana: 'Espainia',
    pob: {
      pregunta: '{n}: zenbat biztanle ditu? Hazi egin da azken hamar urteetan? Bere probintzia baino gehiago ala gutxiago?',
      gana: 'Biztanleak irabazi ditu: {x}.', pierde: 'Biztanleak galdu ditu: {x}.',
      sinCambio: 'Fitxak ez du hamar urteko aldaketa ematen: bilatu duela hamar urteko biztanleria udalerriaren fitxan.',
      provincia: 'Probintzia ({p}): {x}, {a} eta {b} artean.',
      cambio: { mas: 'Udalerriaren aldaketa ({n}) bere probintziarena baino handiagoa da.', menos: 'Udalerriaren aldaketa ({n}) bere probintziarena baino txikiagoa da.', igual: 'Udalerriaren aldaketa ({n}) bere probintziarenaren berdina da.' },
    },
    edad: {
      pregunta: '{n}: Espainia baino gazteagoa ala zaharragoa da? Begiratu batez besteko adinari.',
      r: { mas: 'Batez besteko adina Espainiakoa baino handiagoa da: biztanleria zaharragoa da.', menos: 'Batez besteko adina Espainiakoa baino txikiagoa da: biztanleria gazteagoa da.', igual: 'Batez besteko adina Espainiakoaren berdina da: biztanleria adin berekoa da.' },
    },
    mayores: {
      pregunta: '{n}: bizilagunen zer zatik ditu 65 urte edo gehiago? Espainian baino gehiagok?',
      r: { mas: 'Proportzioan, 65 urte edo gehiagoko pertsona gehiago daude Espainian baino.', menos: 'Proportzioan, 65 urte edo gehiagoko pertsona gutxiago daude Espainian baino.', igual: 'Proportzioan, Espainian adina 65 urte edo gehiagoko pertsona daude.' },
    },
    renta: {
      pregunta: '{n}: pertsona bakoitzeko batez besteko errenta Espainiakoaren gainetik ala azpitik dago?',
      encima: 'Espainiakoaren gainetik dago. Gogoratu batez bestekoa dela: ez du esaten etxe bakoitzak zenbat duen.',
      debajo: 'Espainiakoaren azpitik dago. Gogoratu batez bestekoa dela: ez du esaten etxe bakoitzak zenbat duen.',
    },
    turisticas: {
      pregunta: '{n}: etxebizitzen zer ehuneko dira turistikoak? Espainian baino gehiago?',
      r: { mas: 'Proportzioan, etxebizitza turistiko gehiago daude Espainian baino.', menos: 'Proportzioan, etxebizitza turistiko gutxiago daude Espainian baino.', igual: 'Proportzioan, Espainian adina etxebizitza turistiko daude.' },
    },
    sinEspana: 'Alderatu Espainiako datuarekin bere fitxan.',
    enEspana: { encima: 'Datua duten Espainiako {x} udalerrien {p} baino gorago', debajo: 'Datua duten Espainiako {x} udalerrien {p} baino beherago', porHab: ', biztanleko langabeetan' },
    paro: {
      pregunta: '{n}: zenbat pertsona daude erregistratutako langabezian? Espainiarekin alderatzeko, zergatik zatitu behar da biztanle kopuruaz?',
      cambio: 'Urtebeteko aldaketa: {x}.',
      r: { mas: '100 biztanleko, erregistratutako langabe gehiago daude Espainian baino: {a}; Espainian, {b}.', menos: '100 biztanleko, erregistratutako langabe gutxiago daude Espainian baino: {a}; Espainian, {b}.', igual: '100 biztanleko, Espainian adina langabe erregistratu daude: {a}; Espainian, {b}.' },
      divide: 'Zatitu egiten da, udalerri handi batek langabe gehiago dituelako jende gehiago duelako soilik.',
    },
    alquiler: {
      pregunta: '{n}: zenbat eskatzen da 80 m²-ko pisu bat alokatzeko? Eta Espainian?',
      anuncios: 'Iragarkiek eskatzen dutena da, ez sinatzen dena.',
      espana: 'Espainian, 80 m²-ko pisu baten iragarkiek hau eskatzen dute gutxi gorabehera: {x}.', mas: '{p}: gehiago.', menos: '{p}: gutxiago.',
    },
    fuentes: { 'INE, Viviendas turísticas en España (estadística experimental)': 'INE, Etxebizitza turistikoak Espainian (estatistika esperimentala)', 'Índice Inmobiliario Fotocasa': 'Fotocasa Higiezinen Indizea' },
    paraLaClase: 'Ikasle bakoitzak erronka bere udalerriarekin egiten du, eta klaseak zifrak taula komun batean biltzen ditu (biztanleria, batez besteko adina, langabezia 100 biztanleko, errenta). Zein udalerri da gazteena? Zeinek du langabezia gehien biztanleko? Alderatu beti aldi bera.',
    nota: 'Udalerriak dituen datuak bakarrik agertzen dira: txikiek gutxiago dituzte. Zifra bakoitzak bere aldia du; urtebete baino zaharragoa bada, iturriak argitaratu duen azkena da.',
  },
};

/** Rótulos de la página y del script; {x} es un municipio. */
export type UiReto = {
  title: string; description: string; paraDocentes: string; kicker: string; h1: string; lead: string;
  label: string; placeholder: string; listbox: string; imprimir: string; imprimirResp: string; anadir: string;
  claseH: string; claseNota: string; cols: [string, string, string, string, string, string]; quitar: string; vaciar: string;
  docenteH: string; d1: string; d2: string; d3: string; seguir: string; y: string; mcp1: string; mcpServidor: string; mcp2: string;
  pie: string; licencia: string; impMarca: string; nombre: string; curso: string; fecha: string; pagina: [string, string];
  js: { buscando: string; sinDatos: string; dato: string; espana: string; ultimo: string; verResp: string; fuente: string; todos: string; porCien: string; sinDato: string; quitarX: string };
};

export const RETO_UI: Record<IdiomaDoc, UiReto> = {
  es: {
    title: 'Reto con tu municipio: preguntas de clase con sus datos reales',
    description: 'El alumnado escribe su municipio y sale una ficha de preguntas con sus cifras oficiales (población, edad, paro, renta, alquiler según el Índice Inmobiliario Fotocasa), cada una con su periodo y frente a España. Con tabla común para comparar los municipios de la clase.',
    paraDocentes: 'Para docentes', kicker: 'cualquier curso · 30-50 min', h1: 'Reto con tu municipio',
    lead: 'Escribe tu municipio y responde a las preguntas con sus datos reales. Cada cifra lleva su periodo: compárala siempre con la de España del mismo periodo.',
    label: 'Tu municipio', placeholder: 'Tu municipio: Teruel, Getafe, Vilalba…', listbox: 'Municipios',
    imprimir: 'Imprimir el reto', imprimirResp: 'Imprimir con respuestas', anadir: 'Añadir a la tabla de la clase',
    claseH: 'La tabla de la clase', claseNota: 'Los municipios que habéis añadido en este navegador. ¿Cuál es el más joven? ¿Cuál tiene más paro por habitante? Fijaos en el periodo de cada columna.',
    cols: ['Municipio', 'Habitantes', 'Edad media', 'Paro registrado', 'Renta media por persona', 'Alquiler 80 m² (Fotocasa)'], quitar: 'Quitar', vaciar: 'Vaciar la tabla',
    docenteH: 'Para el docente',
    d1: 'Cada alumno hace el reto con su municipio (o con el de un familiar) y lo añade a la tabla de la clase en el ordenador del aula, o cada uno imprime el suyo.',
    d2: 'Los municipios pequeños tienen menos datos: si falta uno, su pregunta no sale. No es un cero.',
    d3: 'El paro se compara por habitante: un municipio grande tiene más parados solo por tener más gente.',
    seguir: 'Actividades para seguir:', y: 'y', mcp1: 'Con un asistente de IA conectado al', mcpServidor: 'servidor MCP', mcp2: ', la herramienta {a} con {b} da este mismo reto.',
    pie: 'Licencia CC BY 4.0: copia, adapta y reparte citando ¿Cómo va España? ({x}).', licencia: 'Licencia CC BY 4.0',
    impMarca: 'Para docentes · comovaespana.es', nombre: 'Nombre', curso: 'Curso', fecha: 'Fecha', pagina: ['Página ', ' de '],
    js: { buscando: 'Buscando los datos…', sinDatos: 'No hay datos de ese municipio. Prueba con otro cercano.', dato: 'Dato: ', espana: ' · España: ', ultimo: ' Es el último publicado.', verResp: 'Ver la respuesta', fuente: ' Fuente: ', todos: 'Todos los datos de {x} →', porCien: 'por 100 hab.', sinDato: 'Sin dato', quitarX: 'Quitar {x}' },
  },
  en: {
    title: 'Challenge with your municipality: class questions with its real data',
    description: "Students type in their municipality and get a sheet of questions with its official figures (population, age, unemployment, income, rent according to the Fotocasa Real Estate Index), each with its period and compared with Spain. With a shared table to compare the class's municipalities.",
    paraDocentes: 'For teachers', kicker: 'any year · 30-50 min', h1: 'Challenge with your municipality',
    lead: 'Type in your municipality and answer the questions with its real data. Each figure comes with its period: always compare it with the figure for Spain for the same period.',
    label: 'Your municipality', placeholder: 'Your municipality: Teruel, Getafe, Vilalba…', listbox: 'Municipalities',
    imprimir: 'Print the challenge', imprimirResp: 'Print with answers', anadir: 'Add to the class table',
    claseH: 'The class table', claseNota: 'The municipalities you have added in this browser. Which is the youngest? Which has the most unemployment per inhabitant? Look at the period of each column.',
    cols: ['Municipality', 'Inhabitants', 'Average age', 'Registered unemployment', 'Average income per person', 'Rent 80 m² (Fotocasa)'], quitar: 'Remove', vaciar: 'Empty the table',
    docenteH: 'For the teacher',
    d1: "Each student does the challenge with their municipality (or a relative's) and adds it to the class table on the classroom computer, or each one prints their own.",
    d2: 'Small municipalities have less data: if a figure is missing, its question does not appear. It is not a zero.',
    d3: 'Unemployment is compared per inhabitant: a large municipality has more unemployed people just because it has more people.',
    seguir: 'Activities to continue:', y: 'and', mcp1: 'With an AI assistant connected to the', mcpServidor: 'MCP server', mcp2: ', the tool {a} with {b} gives this same challenge.',
    pie: 'Licence CC BY 4.0: copy, adapt and share, crediting ¿Cómo va España? ({x}).', licencia: 'Licence CC BY 4.0',
    impMarca: 'For teachers · comovaespana.es', nombre: 'Name', curso: 'Class', fecha: 'Date', pagina: ['Page ', ' of '],
    js: { buscando: 'Looking up the data…', sinDatos: 'There is no data for that municipality. Try a nearby one.', dato: 'Figure: ', espana: ' · Spain: ', ultimo: ' It is the latest published.', verResp: 'See the answer', fuente: ' Source: ', todos: 'All the data for {x} →', porCien: 'per 100 inhab.', sinDato: 'No data', quitarX: 'Remove {x}' },
  },
  ca: {
    title: 'Repte amb el teu municipi: preguntes de classe amb les seves dades reals',
    description: "L'alumnat escriu el seu municipi i surt una fitxa de preguntes amb les seves xifres oficials (població, edat, atur, renda, lloguer segons l'Índex Immobiliari Fotocasa), cadascuna amb el seu període i davant d'Espanya. Amb una taula comuna per comparar els municipis de la classe.",
    paraDocentes: 'Per a docents', kicker: 'qualsevol curs · 30-50 min', h1: 'Repte amb el teu municipi',
    lead: "Escriu el teu municipi i respon les preguntes amb les seves dades reals. Cada xifra porta el seu període: compara-la sempre amb la d'Espanya del mateix període.",
    label: 'El teu municipi', placeholder: 'El teu municipi: Terol, Getafe, Vilalba…', listbox: 'Municipis',
    imprimir: 'Imprimir el repte', imprimirResp: 'Imprimir amb respostes', anadir: 'Afegir a la taula de la classe',
    claseH: 'La taula de la classe', claseNota: "Els municipis que heu afegit en aquest navegador. Quin és el més jove? Quin té més atur per habitant? Fixeu-vos en el període de cada columna.",
    cols: ['Municipi', 'Habitants', 'Edat mitjana', 'Atur registrat', 'Renda mitjana per persona', 'Lloguer 80 m² (Fotocasa)'], quitar: 'Treure', vaciar: 'Buidar la taula',
    docenteH: 'Per al docent',
    d1: "Cada alumne fa el repte amb el seu municipi (o amb el d'un familiar) i l'afegeix a la taula de la classe a l'ordinador de l'aula, o cadascú imprimeix el seu.",
    d2: 'Els municipis petits tenen menys dades: si en falta una, la seva pregunta no surt. No és un zero.',
    d3: "L'atur es compara per habitant: un municipi gran té més aturats només per tenir més gent.",
    seguir: 'Activitats per continuar:', y: 'i', mcp1: "Amb un assistent d'IA connectat al", mcpServidor: 'servidor MCP', mcp2: ", l'eina {a} amb {b} dona aquest mateix repte.",
    pie: 'Llicència CC BY 4.0: copia, adapta i reparteix citant ¿Cómo va España? ({x}).', licencia: 'Llicència CC BY 4.0',
    impMarca: 'Per a docents · comovaespana.es', nombre: 'Nom', curso: 'Curs', fecha: 'Data', pagina: ['Pàgina ', ' de '],
    js: { buscando: 'Buscant les dades…', sinDatos: "No hi ha dades d'aquest municipi. Prova amb un altre de proper.", dato: 'Dada: ', espana: ' · Espanya: ', ultimo: " És l'última publicada.", verResp: 'Veure la resposta', fuente: ' Font: ', todos: 'Totes les dades: {x} →', porCien: 'per 100 hab.', sinDato: 'Sense dada', quitarX: 'Treure {x}' },
  },
  gl: {
    title: 'Reto co teu concello: preguntas de clase cos seus datos reais',
    description: 'O alumnado escribe o seu concello e sae unha ficha de preguntas coas súas cifras oficiais (poboación, idade, paro, renda, aluguer segundo o Índice Inmobiliario Fotocasa), cada unha co seu período e fronte a España. Cunha táboa común para comparar os concellos da clase.',
    paraDocentes: 'Para docentes', kicker: 'calquera curso · 30-50 min', h1: 'Reto co teu concello',
    lead: 'Escribe o teu concello e responde as preguntas cos seus datos reais. Cada cifra leva o seu período: compáraa sempre coa de España do mesmo período.',
    label: 'O teu concello', placeholder: 'O teu concello: Teruel, Getafe, Vilalba…', listbox: 'Concellos',
    imprimir: 'Imprimir o reto', imprimirResp: 'Imprimir con respostas', anadir: 'Engadir á táboa da clase',
    claseH: 'A táboa da clase', claseNota: 'Os concellos que engadistes neste navegador. Cal é o máis novo? Cal ten máis paro por habitante? Fixádevos no período de cada columna.',
    cols: ['Concello', 'Habitantes', 'Idade media', 'Paro rexistrado', 'Renda media por persoa', 'Aluguer 80 m² (Fotocasa)'], quitar: 'Quitar', vaciar: 'Baleirar a táboa',
    docenteH: 'Para o docente',
    d1: 'Cada alumno fai o reto co seu concello (ou co dun familiar) e engádeo á táboa da clase no ordenador da aula, ou cada un imprime o seu.',
    d2: 'Os concellos pequenos teñen menos datos: se falta un, a súa pregunta non sae. Non é un cero.',
    d3: 'O paro compárase por habitante: un concello grande ten máis parados só por ter máis xente.',
    seguir: 'Actividades para seguir:', y: 'e', mcp1: 'Cun asistente de IA conectado ao', mcpServidor: 'servidor MCP', mcp2: ', a ferramenta {a} con {b} dá este mesmo reto.',
    pie: 'Licenza CC BY 4.0: copia, adapta e reparte citando ¿Cómo va España? ({x}).', licencia: 'Licenza CC BY 4.0',
    impMarca: 'Para docentes · comovaespana.es', nombre: 'Nome', curso: 'Curso', fecha: 'Data', pagina: ['Páxina ', ' de '],
    js: { buscando: 'Buscando os datos…', sinDatos: 'Non hai datos dese concello. Proba con outro próximo.', dato: 'Dato: ', espana: ' · España: ', ultimo: ' É o último publicado.', verResp: 'Ver a resposta', fuente: ' Fonte: ', todos: 'Todos os datos de {x} →', porCien: 'por 100 hab.', sinDato: 'Sen dato', quitarX: 'Quitar {x}' },
  },
  eu: {
    title: 'Erronka zure udalerriarekin: klaseko galderak bere benetako datuekin',
    description: 'Ikasleek beren udalerria idazten dute eta galdera-fitxa bat ateratzen da bere zifra ofizialekin (biztanleria, adina, langabezia, errenta, alokairua Fotocasa Higiezinen Indizearen arabera), bakoitza bere aldiarekin eta Espainiarekin alderatuta. Taula komun batekin, klaseko udalerriak alderatzeko.',
    paraDocentes: 'Irakasleentzat', kicker: 'edozein maila · 30-50 min', h1: 'Erronka zure udalerriarekin',
    lead: 'Idatzi zure udalerria eta erantzun galderei bere benetako datuekin. Zifra bakoitzak bere aldia du: alderatu beti aldi bereko Espainiako zifrarekin.',
    label: 'Zure udalerria', placeholder: 'Zure udalerria: Teruel, Getafe, Vilalba…', listbox: 'Udalerriak',
    imprimir: 'Inprimatu erronka', imprimirResp: 'Inprimatu erantzunekin', anadir: 'Gehitu klaseko taulara',
    claseH: 'Klaseko taula', claseNota: 'Nabigatzaile honetan gehitu dituzuen udalerriak. Zein da gazteena? Zeinek du langabezia gehien biztanleko? Begiratu zutabe bakoitzaren aldiari.',
    cols: ['Udalerria', 'Biztanleak', 'Batez besteko adina', 'Erregistratutako langabezia', 'Batez besteko errenta pertsonako', 'Alokairua 80 m² (Fotocasa)'], quitar: 'Kendu', vaciar: 'Hustu taula',
    docenteH: 'Irakaslearentzat',
    d1: 'Ikasle bakoitzak erronka bere udalerriarekin (edo senide batenarekin) egiten du eta ikasgelako ordenagailuan klaseko taulara gehitzen du, edo bakoitzak berea inprimatzen du.',
    d2: 'Udalerri txikiek datu gutxiago dituzte: bat falta bada, bere galdera ez da agertzen. Ez da zero bat.',
    d3: 'Langabezia biztanleko alderatzen da: udalerri handi batek langabe gehiago ditu jende gehiago duelako soilik.',
    seguir: 'Jarraitzeko jarduerak:', y: 'eta', mcp1: 'AA laguntzaile bat', mcpServidor: 'MCP zerbitzarira', mcp2: ' konektatuta, {a} tresnak {b} argumentuarekin erronka bera ematen du.',
    pie: 'CC BY 4.0 lizentzia: kopiatu, egokitu eta banatu ¿Cómo va España? aipatuz ({x}).', licencia: 'CC BY 4.0 lizentzia',
    impMarca: 'Irakasleentzat · comovaespana.es', nombre: 'Izena', curso: 'Maila', fecha: 'Data', pagina: ['Orria: ', ' / '],
    js: { buscando: 'Datuak bilatzen…', sinDatos: 'Ez dago udalerri horren daturik. Saiatu inguruko beste batekin.', dato: 'Datua: ', espana: ' · Espainia: ', ultimo: ' Argitaratutako azkena da.', verResp: 'Ikusi erantzuna', fuente: ' Iturria: ', todos: 'Datu guztiak: {x} →', porCien: '100 biztanleko', sinDato: 'Daturik ez', quitarX: 'Kendu: {x}' },
  },
};
