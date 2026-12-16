// «Busca tu municipio» (/territorios/municipios/) en castellano, inglés, catalán, gallego y euskera. Lo usa
// components/territorios/BuscaMunicipios.astro, que pinta las cinco lenguas (en castellano sale como siempre). Los
// nombres, unidades y avisos de cada dato de la ficha son los de METRICAS_L (src/i18n/territorios.ts). Traducción hecha
// a mano. «{x}» se rellena con la cifra o el periodo ya escritos en la lengua; en euskera no se les pegan sufijos.
import type { Idioma } from '../unidades';
import { territoriosHrefL } from '../territorios';
import type { TarjetaMuni } from '../../lib/municipios-tarjeta-lengua';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_MUNICIPIOS: Cuatro = ['municipalities', 'municipis', 'concellos', 'udalerriak'];
export const municipiosHref = (l: Idioma | 'es') => (l === 'es' ? '/territorios/municipios/' : `${territoriosHrefL(l)}${RUTA_MUNICIPIOS[K[l]]}/`);

/** Lo que escribe el navegador: la búsqueda, el estado y, en otras lenguas, la tarjeta de cada municipio. */
export type TextosBuscaMunicipios = {
  error: string; status0: string; uno: string; varios: string; otro: string; cuatro: string; hay: string; ninguno: string; habitantes: string;
  /** Solo en otras lenguas (la tarjeta en castellano la escribe muniHtml). */
  tarjeta?: TarjetaMuni;
};

export type TextosMunicipios = {
  title: string; description: string; ruta: [string, string, string]; rutaAria: string; kicker: string; h1: string; lead: string; fichaPropia: string;
  buscaH2: string; srNombre: string; placeholder: string; foot: string; noscript: string;
  tamH2: string; tamNota: string; tamA: string; tamB: string; tramos: [string, string, string, string, string, string, string]; fuenteCalc: string; fuente: string; fuenteParo: string;
  rentaH2: string; rentaNota: string; rentaEs: string; rentaMas: string; rentaMenos: string; verClasif: string;
  pobH2: string; pobNota: string; pobMas: string; pobMenos: string;
  paroH2: string; paroNota: string; paroEs: string; paroMas: string; paroMenos: string;
  turKicker: string; turH2: string; turNota: string; turEs: string;
  edadH2: string; edadNota: string; edadEs: string; edadMas: string; edadMenos: string; verInd: string;
  extrH2: string; extrNota: string; extrEs: string; extrMas: string; extrMenos: string;
  clasH2: string; clasNota: string; verTodas: string;
  datosH2: string; datosNota: string; cols: [string, string, string, string, string];
  script: TextosBuscaMunicipios;
};

export const MUNICIPIOS_UI: Record<Idioma | 'es', TextosMunicipios> = {
  es: {
    title: 'Busca tu municipio', description: 'La ficha de los {n} municipios de España: población, edad, paro registrado, renta, alquiler, criminalidad y viviendas turísticas, con datos oficiales. Compara hasta cuatro.',
    ruta: ['Portada', 'Territorios', 'Municipios'], rutaAria: 'Ruta', kicker: '{n} municipios · población de {t}',
    h1: 'En la mitad de los municipios vive el {x} de la población',
    lead: 'Son los {n} que tienen {m} habitantes o menos. Busca el tuyo para ver su población, paro, renta, alquiler, criminalidad y viviendas turísticas, y compáralo con otros. Cada municipio tiene además su {f}; la de los de más de {p} habitantes lleva también su evolución.', fichaPropia: 'ficha propia',
    buscaH2: 'Busca tu municipio', srNombre: 'Nombre del municipio', placeholder: 'Escribe un nombre: hay {n}',
    foot: 'La barra y el puesto ordenan de mayor a menor entre los municipios con dato: una barra llena es el valor más alto de España. El paro se ordena por parados por cada 100 habitantes, un cálculo propio para poder comparar municipios de distinto tamaño; no es la tasa de paro, que el INE solo estima una vez al año para los municipios de más de 20.000 habitantes.',
    noscript: 'El buscador necesita JavaScript. Los datos de todos los municipios se pueden descargar más abajo.',
    tamH2: 'Muchos municipios pequeños, poca gente en ellos', tamNota: 'Los municipios de cada tamaño y la parte de la población que vive en ellos, en {t}.', tamA: 'Municipios de cada tamaño', tamB: 'Parte de la población que vive en ellos',
    tramos: ['Menos de 100 habitantes', 'De 100 a 499', 'De 500 a 999', 'De 1.000 a 4.999', 'De 5.000 a 19.999', 'De 20.000 a 99.999', '100.000 o más'],
    fuenteCalc: 'Fuente: {f}. Cálculo propio.', fuente: 'Fuente: {f}.', fuenteParo: 'Fuente: {f} y población del INE. Cálculo propio.',
    rentaH2: 'Dónde hay más y menos renta', rentaNota: 'Renta neta media por persona en {t}, entre los {n} municipios de más de {b} habitantes.{es} Pulsa un municipio para ver su ficha.', rentaEs: ' La media de España es de {v}.',
    rentaMas: 'Los diez con más renta', rentaMenos: 'Los diez con menos renta', verClasif: 'Ver la clasificación completa',
    pobH2: 'Dónde crece y dónde cae la población', pobNota: 'Cambio del número de habitantes entre {a} y {t}, en los municipios de más de {b} habitantes. Las barras grises son caídas. Algún cambio grande se debe a que un municipio se ha dividido o se ha unido a otro.',
    pobMas: 'Los diez que más crecen', pobMenos: 'Los diez que menos crecen o más caen',
    paroH2: 'Dónde hay más y menos paro registrado', paroNota: 'Personas apuntadas al paro por cada 100 habitantes en {t}, en los municipios de más de {b} habitantes.{es} No es la tasa de paro, que se calcula sobre la población activa y que el INE solo estima una vez al año para los municipios de más de 20.000 habitantes ({c}).', paroEs: ' En el conjunto de España son {v}.',
    paroMas: 'Los diez con más paro', paroMenos: 'Los diez con menos paro',
    turKicker: 'Viviendas turísticas', turH2: 'Dónde pesan más los pisos turísticos', turNota: 'Viviendas de uso turístico sobre el total de viviendas en {t}, en los municipios de más de 5.000 habitantes.{es}', turEs: ' En el conjunto de España son el {v}.',
    edadH2: 'Dónde la población es mayor y dónde más joven', edadNota: 'Edad media de los vecinos a 1 de enero de {t}, en los municipios de más de {b} habitantes.{es}', edadEs: ' La de España es de {v} años.',
    edadMas: 'Los diez con más edad media', edadMenos: 'Los diez con menos edad media', verInd: 'Ver el indicador',
    extrH2: 'Dónde vive más población nacida en otro país', extrNota: 'Vecinos nacidos en el extranjero por cada 100 habitantes a 1 de enero de {t}, en los municipios de más de {b} habitantes.{es} Cuenta el lugar de nacimiento, no la nacionalidad.', extrEs: ' En el conjunto de España son el {v}.',
    extrMas: 'Los diez con más', extrMenos: 'Los diez con menos',
    clasH2: 'Todas las clasificaciones', clasNota: 'Los municipios ordenados por cada cifra de su ficha, con la tabla completa de los de más de {b} habitantes.', verTodas: 'Ver todas',
    datosH2: 'Qué datos hay de cada municipio', datosNota: 'No todas las estadísticas llegan a todos los municipios: el alquiler se publica en {a} y la criminalidad en {c}.', cols: ['Dato', 'Fuente', 'Periodo', 'Municipios', 'Descargar'],
    script: {
      error: 'No se han podido cargar los municipios. Recarga la página para intentarlo otra vez.', status0: 'Puedes tener hasta cuatro municipios a la vez para compararlos.',
      uno: 'Un municipio', varios: '{n} municipios', otro: '{x}. Busca otro para compararlos.', cuatro: 'Cuatro municipios. Si añades otro, sale el primero.',
      hay: 'Hay {n} con ese texto. Escribe más para afinar.', ninguno: 'No hay ningún municipio con ese nombre.', habitantes: '{n} habitantes',
    },
  },
  en: {
    title: 'Find your municipality', description: 'The figures for all {n} municipalities in Spain: population, age, registered unemployment, income, rent, crime and tourist dwellings, with official data. Compare up to four.',
    ruta: ['Home', 'Regions', 'Municipalities'], rutaAria: 'Breadcrumb', kicker: '{n} municipalities · population in {t}',
    h1: 'Half of the municipalities are home to {x} of the population',
    lead: 'They are the {n} with {m} inhabitants or fewer. Find yours to see its population, unemployment, income, rent, crime and tourist dwellings, and compare it with others. Each municipality also has its {f}; the Spanish version for those with more than {p} inhabitants also shows how they have changed over time.', fichaPropia: 'own page',
    buscaH2: 'Find your municipality', srNombre: 'Name of the municipality', placeholder: 'Type a name: there are {n}',
    foot: 'The bar and the rank order the municipalities with data from highest to lowest: a full bar is the highest value in Spain. Unemployment is ranked by unemployed people per 100 inhabitants, our own calculation so that municipalities of different sizes can be compared; it is not the unemployment rate, which INE only estimates once a year for municipalities with more than 20,000 inhabitants.',
    noscript: 'The search needs JavaScript. The data for every municipality can be downloaded further down.',
    tamH2: 'Many small municipalities, few people in them', tamNota: 'Municipalities of each size and the share of the population living in them, in {t}.', tamA: 'Municipalities of each size', tamB: 'Share of the population living in them',
    tramos: ['Fewer than 100 inhabitants', '100 to 499', '500 to 999', '1,000 to 4,999', '5,000 to 19,999', '20,000 to 99,999', '100,000 or more'],
    fuenteCalc: 'Source: {f}. Our own calculation.', fuente: 'Source: {f}.', fuenteParo: 'Source: {f} and INE population. Our own calculation.',
    rentaH2: 'Where income is highest and lowest', rentaNota: 'Average net income per person in {t}, among the {n} municipalities with more than {b} inhabitants.{es} Click a municipality to see its page.', rentaEs: ' The average for Spain is {v}.',
    rentaMas: 'The ten with the highest income', rentaMenos: 'The ten with the lowest income', verClasif: 'See the full ranking',
    pobH2: 'Where the population is growing and where it is falling', pobNota: 'Change in the number of inhabitants between {a} and {t}, in municipalities with more than {b} inhabitants. Grey bars are falls. Some big changes are because a municipality has split or merged with another.',
    pobMas: 'The ten growing most', pobMenos: 'The ten growing least or falling most',
    paroH2: 'Where registered unemployment is highest and lowest', paroNota: 'People registered as unemployed per 100 inhabitants in {t}, in municipalities with more than {b} inhabitants.{es} It is not the unemployment rate, which is calculated on the labour force and which INE only estimates once a year for municipalities with more than 20,000 inhabitants ({c}).', paroEs: ' For Spain as a whole it is {v}.',
    paroMas: 'The ten with the most unemployment', paroMenos: 'The ten with the least unemployment',
    turKicker: 'Tourist dwellings', turH2: 'Where tourist flats weigh most', turNota: 'Dwellings for tourist use as a share of all dwellings in {t}, in municipalities with more than 5,000 inhabitants.{es}', turEs: ' For Spain as a whole they are {v}.',
    edadH2: 'Where the population is oldest and where youngest', edadNota: 'Average age of residents on 1 January {t}, in municipalities with more than {b} inhabitants.{es}', edadEs: ' The figure for Spain is {v} years.',
    edadMas: 'The ten with the highest average age', edadMenos: 'The ten with the lowest average age', verInd: 'See the indicator',
    extrH2: 'Where most people born in another country live', extrNota: 'Residents born abroad per 100 inhabitants on 1 January {t}, in municipalities with more than {b} inhabitants.{es} It counts place of birth, not nationality.', extrEs: ' For Spain as a whole they are {v}.',
    extrMas: 'The ten with the most', extrMenos: 'The ten with the fewest',
    clasH2: 'All the rankings', clasNota: 'Municipalities ordered by each figure on their page, with the full table for those with more than {b} inhabitants.', verTodas: 'See them all',
    datosH2: 'What data there is for each municipality', datosNota: 'Not every statistic reaches every municipality: rent is published for {a} and crime for {c}.', cols: ['Figure', 'Source', 'Period', 'Municipalities', 'Download'],
    script: {
      error: 'The municipalities could not be loaded. Reload the page to try again.', status0: 'You can have up to four municipalities at once to compare them.',
      uno: 'One municipality', varios: '{n} municipalities', otro: '{x}. Search for another to compare them.', cuatro: 'Four municipalities. If you add another, the first one goes.',
      hay: 'There are {n} with that text. Type more to narrow it down.', ninguno: 'There is no municipality with that name.', habitantes: '{n} inhabitants',
    },
  },
  ca: {
    title: 'Cerca el teu municipi', description: 'Les dades dels {n} municipis d\'Espanya: població, edat, atur registrat, renda, lloguer, criminalitat i habitatges turístics, amb dades oficials. Compara\'n fins a quatre.',
    ruta: ['Portada', 'Territoris', 'Municipis'], rutaAria: 'Ruta', kicker: '{n} municipis · població del {t}',
    h1: 'A la meitat dels municipis hi viu el {x} de la població',
    lead: 'Són els {n} que tenen {m} habitants o menys. Cerca el teu per veure\'n la població, l\'atur, la renda, el lloguer, la criminalitat i els habitatges turístics, i compara\'l amb altres. Cada municipi té, a més, la seva {f}; la versió en castellà dels de més de {p} habitants també en mostra l\'evolució.', fichaPropia: 'fitxa pròpia',
    buscaH2: 'Cerca el teu municipi', srNombre: 'Nom del municipi', placeholder: 'Escriu un nom: n\'hi ha {n}',
    foot: 'La barra i la posició ordenen de més a menys entre els municipis amb dada: una barra plena és el valor més alt d\'Espanya. L\'atur s\'ordena per aturats per cada 100 habitants, un càlcul propi per poder comparar municipis de mida diferent; no és la taxa d\'atur, que l\'INE només estima un cop l\'any per als municipis de més de 20.000 habitants.',
    noscript: 'El cercador necessita JavaScript. Les dades de tots els municipis es poden baixar més avall.',
    tamH2: 'Molts municipis petits, poca gent', tamNota: 'Els municipis de cada mida i la part de la població que hi viu, el {t}.', tamA: 'Municipis de cada mida', tamB: 'Part de la població que hi viu',
    tramos: ['Menys de 100 habitants', 'De 100 a 499', 'De 500 a 999', 'De 1.000 a 4.999', 'De 5.000 a 19.999', 'De 20.000 a 99.999', '100.000 o més'],
    fuenteCalc: 'Font: {f}. Càlcul propi.', fuente: 'Font: {f}.', fuenteParo: 'Font: {f} i població de l\'INE. Càlcul propi.',
    rentaH2: 'On hi ha més i menys renda', rentaNota: 'Renda neta mitjana per persona el {t}, entre els {n} municipis de més de {b} habitants.{es} Fes clic en un municipi per veure\'n la fitxa.', rentaEs: ' La mitjana d\'Espanya és de {v}.',
    rentaMas: 'Els deu amb més renda', rentaMenos: 'Els deu amb menys renda', verClasif: 'Veure la classificació completa',
    pobH2: 'On creix i on cau la població', pobNota: 'Canvi del nombre d\'habitants entre el {a} i el {t}, als municipis de més de {b} habitants. Les barres grises són caigudes. Algun canvi gran es deu al fet que un municipi s\'ha dividit o s\'ha unit a un altre.',
    pobMas: 'Els deu que més creixen', pobMenos: 'Els deu que menys creixen o més cauen',
    paroH2: 'On hi ha més i menys atur registrat', paroNota: 'Persones inscrites a l\'atur per cada 100 habitants el {t}, als municipis de més de {b} habitants.{es} No és la taxa d\'atur, que es calcula sobre la població activa i que l\'INE només estima un cop l\'any per als municipis de més de 20.000 habitants ({c}).', paroEs: ' En el conjunt d\'Espanya són {v}.',
    paroMas: 'Els deu amb més atur', paroMenos: 'Els deu amb menys atur',
    turKicker: 'Habitatges turístics', turH2: 'On pesen més els pisos turístics', turNota: 'Habitatges d\'ús turístic sobre el total d\'habitatges el {t}, als municipis de més de 5.000 habitants.{es}', turEs: ' En el conjunt d\'Espanya són el {v}.',
    edadH2: 'On la població és més gran i on és més jove', edadNota: 'Edat mitjana dels veïns a 1 de gener del {t}, als municipis de més de {b} habitants.{es}', edadEs: ' La d\'Espanya és de {v} anys.',
    edadMas: 'Els deu amb més edat mitjana', edadMenos: 'Els deu amb menys edat mitjana', verInd: 'Veure l\'indicador',
    extrH2: 'On viu més població nascuda en un altre país', extrNota: 'Veïns nascuts a l\'estranger per cada 100 habitants a 1 de gener del {t}, als municipis de més de {b} habitants.{es} Compta el lloc de naixement, no la nacionalitat.', extrEs: ' En el conjunt d\'Espanya són el {v}.',
    extrMas: 'Els deu amb més', extrMenos: 'Els deu amb menys',
    clasH2: 'Totes les classificacions', clasNota: 'Els municipis ordenats per cada xifra de la seva fitxa, amb la taula completa dels de més de {b} habitants.', verTodas: 'Veure-les totes',
    datosH2: 'Quines dades hi ha de cada municipi', datosNota: 'No totes les estadístiques arriben a tots els municipis: el lloguer es publica en {a} i la criminalitat en {c}.', cols: ['Dada', 'Font', 'Període', 'Municipis', 'Baixar'],
    script: {
      error: 'No s\'han pogut carregar els municipis. Torna a carregar la pàgina per tornar-ho a provar.', status0: 'Pots tenir fins a quatre municipis alhora per comparar-los.',
      uno: 'Un municipi', varios: '{n} municipis', otro: '{x}. Cerca\'n un altre per comparar-los.', cuatro: 'Quatre municipis. Si n\'afegeixes un altre, en surt el primer.',
      hay: 'N\'hi ha {n} amb aquest text. Escriu-ne més per afinar.', ninguno: 'No hi ha cap municipi amb aquest nom.', habitantes: '{n} habitants',
    },
  },
  gl: {
    title: 'Busca o teu concello', description: 'Os datos dos {n} concellos de España: poboación, idade, paro rexistrado, renda, aluguer, criminalidade e vivendas turísticas, con datos oficiais. Compara ata catro.',
    ruta: ['Portada', 'Territorios', 'Concellos'], rutaAria: 'Ruta', kicker: '{n} concellos · poboación de {t}',
    h1: 'Na metade dos concellos vive o {x} da poboación',
    lead: 'Son os {n} que teñen {m} habitantes ou menos. Busca o teu para ver a súa poboación, paro, renda, aluguer, criminalidade e vivendas turísticas, e compárao con outros. Cada concello ten ademais a súa {f}; a versión en castelán dos de máis de {p} habitantes tamén mostra a súa evolución.', fichaPropia: 'ficha propia',
    buscaH2: 'Busca o teu concello', srNombre: 'Nome do concello', placeholder: 'Escribe un nome: hai {n}',
    foot: 'A barra e o posto ordenan de maior a menor entre os concellos con dato: unha barra chea é o valor máis alto de España. O paro ordénase por parados por cada 100 habitantes, un cálculo propio para poder comparar concellos de distinto tamaño; non é a taxa de paro, que o INE só estima unha vez ao ano para os concellos de máis de 20.000 habitantes.',
    noscript: 'O buscador necesita JavaScript. Os datos de todos os concellos pódense descargar máis abaixo.',
    tamH2: 'Moitos concellos pequenos, pouca xente neles', tamNota: 'Os concellos de cada tamaño e a parte da poboación que vive neles, en {t}.', tamA: 'Concellos de cada tamaño', tamB: 'Parte da poboación que vive neles',
    tramos: ['Menos de 100 habitantes', 'De 100 a 499', 'De 500 a 999', 'De 1.000 a 4.999', 'De 5.000 a 19.999', 'De 20.000 a 99.999', '100.000 ou máis'],
    fuenteCalc: 'Fonte: {f}. Cálculo propio.', fuente: 'Fonte: {f}.', fuenteParo: 'Fonte: {f} e poboación do INE. Cálculo propio.',
    rentaH2: 'Onde hai máis e menos renda', rentaNota: 'Renda neta media por persoa en {t}, entre os {n} concellos de máis de {b} habitantes.{es} Preme nun concello para ver a súa ficha.', rentaEs: ' A media de España é de {v}.',
    rentaMas: 'Os dez con máis renda', rentaMenos: 'Os dez con menos renda', verClasif: 'Ver a clasificación completa',
    pobH2: 'Onde medra e onde cae a poboación', pobNota: 'Cambio do número de habitantes entre {a} e {t}, nos concellos de máis de {b} habitantes. As barras grises son caídas. Algún cambio grande débese a que un concello se dividiu ou se uniu a outro.',
    pobMas: 'Os dez que máis medran', pobMenos: 'Os dez que menos medran ou máis caen',
    paroH2: 'Onde hai máis e menos paro rexistrado', paroNota: 'Persoas apuntadas ao paro por cada 100 habitantes en {t}, nos concellos de máis de {b} habitantes.{es} Non é a taxa de paro, que se calcula sobre a poboación activa e que o INE só estima unha vez ao ano para os concellos de máis de 20.000 habitantes ({c}).', paroEs: ' No conxunto de España son {v}.',
    paroMas: 'Os dez con máis paro', paroMenos: 'Os dez con menos paro',
    turKicker: 'Vivendas turísticas', turH2: 'Onde pesan máis os pisos turísticos', turNota: 'Vivendas de uso turístico sobre o total de vivendas en {t}, nos concellos de máis de 5.000 habitantes.{es}', turEs: ' No conxunto de España son o {v}.',
    edadH2: 'Onde a poboación é maior e onde máis nova', edadNota: 'Idade media dos veciños a 1 de xaneiro de {t}, nos concellos de máis de {b} habitantes.{es}', edadEs: ' A de España é de {v} anos.',
    edadMas: 'Os dez con máis idade media', edadMenos: 'Os dez con menos idade media', verInd: 'Ver o indicador',
    extrH2: 'Onde vive máis poboación nada noutro país', extrNota: 'Veciños nados no estranxeiro por cada 100 habitantes a 1 de xaneiro de {t}, nos concellos de máis de {b} habitantes.{es} Conta o lugar de nacemento, non a nacionalidade.', extrEs: ' No conxunto de España son o {v}.',
    extrMas: 'Os dez con máis', extrMenos: 'Os dez con menos',
    clasH2: 'Todas as clasificacións', clasNota: 'Os concellos ordenados por cada cifra da súa ficha, coa táboa completa dos de máis de {b} habitantes.', verTodas: 'Velas todas',
    datosH2: 'Que datos hai de cada concello', datosNota: 'Non todas as estatísticas chegan a todos os concellos: o aluguer publícase en {a} e a criminalidade en {c}.', cols: ['Dato', 'Fonte', 'Período', 'Concellos', 'Descargar'],
    script: {
      error: 'Non se puideron cargar os concellos. Recarga a páxina para intentalo outra vez.', status0: 'Podes ter ata catro concellos á vez para comparalos.',
      uno: 'Un concello', varios: '{n} concellos', otro: '{x}. Busca outro para comparalos.', cuatro: 'Catro concellos. Se engades outro, sae o primeiro.',
      hay: 'Hai {n} con ese texto. Escribe máis para afinar.', ninguno: 'Non hai ningún concello con ese nome.', habitantes: '{n} habitantes',
    },
  },
  eu: {
    title: 'Bilatu zure udalerria', description: 'Espainiako {n} udalerrien datuak: biztanleria, adina, erregistratutako langabezia, errenta, alokairua, kriminalitatea eta etxebizitza turistikoak, datu ofizialekin. Alderatu lau arte.',
    ruta: ['Hasiera', 'Lurraldeak', 'Udalerriak'], rutaAria: 'Bidea', kicker: '{n} udalerri · biztanleria (urtea: {t})',
    h1: 'Udalerrien erdian bizi da biztanleriaren {x}',
    lead: '{m} biztanle edo gutxiago dituzten {n} udalerriak dira. Bilatu zurea, haren biztanleria, langabezia, errenta, alokairua, kriminalitatea eta etxebizitza turistikoak ikusteko, eta alderatu beste batzuekin. Udalerri bakoitzak bere {f} ere badu; {p} biztanletik gorakoen gaztelaniazko bertsioak bilakaera ere erakusten du.', fichaPropia: 'fitxa',
    buscaH2: 'Bilatu zure udalerria', srNombre: 'Udalerriaren izena', placeholder: 'Idatzi izen bat. Guztira: {n}',
    foot: 'Barrak eta postuak handienetik txikienera ordenatzen dituzte datua duten udalerriak: barra betea Espainiako baliorik altuena da. Langabezia 100 biztanleko langabe kopuruaren arabera ordenatzen da, tamaina desberdineko udalerriak alderatu ahal izateko geuk egindako kalkulua; ez da langabezia-tasa, INEk urtean behin bakarrik estimatzen baitu 20.000 biztanletik gorako udalerrietarako.',
    noscript: 'Bilatzaileak JavaScript behar du. Udalerri guztien datuak beherago deskarga daitezke.',
    tamH2: 'Udalerri txiki asko, jende gutxi haietan', tamNota: 'Tamaina bakoitzeko udalerriak eta haietan bizi den biztanleriaren zatia (urtea: {t}).', tamA: 'Tamaina bakoitzeko udalerriak', tamB: 'Haietan bizi den biztanleriaren zatia',
    tramos: ['100 biztanle baino gutxiago', '100-499', '500-999', '1.000-4.999', '5.000-19.999', '20.000-99.999', '100.000 edo gehiago'],
    fuenteCalc: 'Iturria: {f}. Geuk egindako kalkulua.', fuente: 'Iturria: {f}.', fuenteParo: 'Iturria: {f} eta INEren biztanleria. Geuk egindako kalkulua.',
    rentaH2: 'Non dagoen errenta gehien eta gutxien', rentaNota: 'Pertsonako batez besteko errenta garbia (urtea: {t}), {b} biztanletik gorako {n} udalerrien artean.{es} Sakatu udalerri bat haren fitxa ikusteko.', rentaEs: ' Espainiako batez bestekoa: {v}.',
    rentaMas: 'Errenta gehien duten hamarrak', rentaMenos: 'Errenta gutxien duten hamarrak', verClasif: 'Ikusi sailkapen osoa',
    pobH2: 'Non hazten den eta non jaisten den biztanleria', pobNota: 'Biztanle kopuruaren aldaketa ({a} eta {t} artean), {b} biztanletik gorako udalerrietan. Barra grisak jaitsierak dira. Aldaketa handiren bat udalerri bat zatitu edo beste batekin batu delako gertatu da.',
    pobMas: 'Gehien hazten diren hamarrak', pobMenos: 'Gutxien hazten diren edo gehien jaisten diren hamarrak',
    paroH2: 'Non dagoen erregistratutako langabezia gehien eta gutxien', paroNota: 'Langabezian izena emandako pertsonak 100 biztanleko (data: {t}), {b} biztanletik gorako udalerrietan.{es} Ez da langabezia-tasa, biztanleria aktiboaren gainean kalkulatzen baita eta INEk urtean behin bakarrik estimatzen baitu 20.000 biztanletik gorako udalerrietarako ({c}).', paroEs: ' Espainia osoan: {v}.',
    paroMas: 'Langabezia gehien duten hamarrak', paroMenos: 'Langabezia gutxien duten hamarrak',
    turKicker: 'Etxebizitza turistikoak', turH2: 'Non duten pisu turistikoek pisu handiena', turNota: 'Erabilera turistikoko etxebizitzak etxebizitza guztien gainean (data: {t}), 5.000 biztanletik gorako udalerrietan.{es}', turEs: ' Espainia osoan: {v}.',
    edadH2: 'Non den biztanleria zaharrena eta non gazteena', edadNota: 'Bizilagunen batez besteko adina urtarrilaren 1ean (urtea: {t}), {b} biztanletik gorako udalerrietan.{es}', edadEs: ' Espainiakoa: {v} urte.',
    edadMas: 'Batez besteko adin handiena duten hamarrak', edadMenos: 'Batez besteko adin txikiena duten hamarrak', verInd: 'Ikusi adierazlea',
    extrH2: 'Non bizi den beste herrialde batean jaiotako biztanleria gehien', extrNota: 'Atzerrian jaiotako bizilagunak 100 biztanleko urtarrilaren 1ean (urtea: {t}), {b} biztanletik gorako udalerrietan.{es} Jaioterria hartzen da kontuan, ez nazionalitatea.', extrEs: ' Espainia osoan: {v}.',
    extrMas: 'Gehien dituzten hamarrak', extrMenos: 'Gutxien dituzten hamarrak',
    clasH2: 'Sailkapen guztiak', clasNota: 'Udalerriak beren fitxako zifra bakoitzaren arabera ordenatuta, {b} biztanletik gorakoen taula osoarekin.', verTodas: 'Ikusi guztiak',
    datosH2: 'Zer datu dauden udalerri bakoitzeko', datosNota: 'Estatistika guztiak ez dira udalerri guztietara iristen: alokairua {a} udalerritan argitaratzen da eta kriminalitatea {c} udalerritan.', cols: ['Datua', 'Iturria', 'Aldia', 'Udalerriak', 'Deskargatu'],
    script: {
      error: 'Ezin izan dira udalerriak kargatu. Kargatu berriro orria berriz saiatzeko.', status0: 'Lau udalerri arte izan ditzakezu batera, alderatzeko.',
      uno: 'Udalerri bat', varios: '{n} udalerri', otro: '{x}. Bilatu beste bat alderatzeko.', cuatro: 'Lau udalerri. Beste bat gehitzen baduzu, lehena aterako da.',
      hay: 'Testu hori duten udalerriak: {n}. Idatzi gehiago zehazteko.', ninguno: 'Ez dago izen hori duen udalerririk.', habitantes: '{n} biztanle',
    },
  },
};

/** La tarjeta de cada municipio en otras lenguas (lo que no está ya en METRICAS_L y UI_TERRITORIO). */
export const TARJETA_MUNI: Record<Idioma, { quitar: string; quitarAria: string; verFicha: string; verProv: string }> = {
  en: { quitar: 'Remove', quitarAria: 'Remove {x}', verFicha: 'See the page for {x}', verProv: 'See {x}' },
  ca: { quitar: 'Treure', quitarAria: 'Treure {x}', verFicha: 'Veure la fitxa de {x}', verProv: 'Veure {x}' },
  gl: { quitar: 'Quitar', quitarAria: 'Quitar {x}', verFicha: 'Ver a ficha de {x}', verProv: 'Ver {x}' },
  eu: { quitar: 'Kendu', quitarAria: 'Kendu: {x}', verFicha: 'Ikusi fitxa: {x}', verProv: 'Ikusi: {x}' },
};
