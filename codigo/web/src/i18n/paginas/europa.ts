// /europa/ (España frente a la media de la UE) y /europa/<país>/ (España frente a cada país) en inglés, catalán,
// gallego y euskera. Los nombres de los países están en src/i18n/paises.ts; los de los indicadores, en src/i18n/indicadores.
// Marcas: {n} número, {total} países, {edge} tope, {pais} el otro país, {abs} diferencia, {a} {b} puestos.
// En euskera las frases no pegan sufijos a una marca: «Espainia eta Alemania», no «Alemaniaren aurrean».
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_EUROPA: Cuatro = ['europe', 'europa', 'europa', 'europa'];
export const europaHref = (l: Idioma, pais?: string) => `/${l}/${RUTA_EUROPA[K[l]]}/${pais ? `${pais}/` : ''}`;
export const PIE_EUROPA: Cuatro = ['Spain in the European Union', 'Espanya a la Unió Europea', 'España na Unión Europea', 'Espainia Europar Batasunean'];
export const pieEuropa = (l: Idioma) => ({ href: europaHref(l), name: PIE_EUROPA[K[l]] });

export type TextoEuropa = {
  title: string; description: string; kicker: string; h1: string; h1Hl: string; lead: string;
  pPuestos: string; pPaises: string; pMedia: string; pParlamento: string;
  porEncima: string; deN: string; porDebajo: string; noSiempre: string;
  paisAPais: string; dondeEsta: string; dondeLead: string; dondeNota: string; fuenteEurostat: string;
  primeros: string; ultimos: string; primerosNota: string; ultimosNota: string; ninguno: string; compartido: string; puestoDe: string;
  caraACara: string; frenteCada: string; eligeLead: string; frenteMedia: string; espana: string; mediaUe: string; ue: string; ueEn: string; fuenteMedia: string;
  igualUe: string; masQueUe: string; menosQueUe: string; punto: string; puntos: string; baseCero: string; serieEuropea: string; ipca: string;
  // País
  tituloPais: string; descPais: string; kickerPais: string; h1Pais: string; leadPais: string; leadEmpate: string; leadSin: string;
  pDiferencias: string; pEvolucion: string; pTodos: string; pOtro: string; mejorEs: string; mejorOtro: string; deIndicadores: string;
  empate1: string; empateN: string; cuentaQuien: string; loMasDistinto: string; dondeSeparan: string; separanLead: string; separanNota: string; fuenteVarios: string;
  saleMejorEs: string; saleMejorOtro: string; ningunoMin: string; posLinea: string; evolucionK: string; comoCambian: string; fuenteEvol: string; enPeriodo: string;
  indicadorAIndicador: string; mejorEspana: string; mejorPais: string; igualQue: string; igual: string; mas: string; menos: string; masQue: string; menosQue: string;
  fuenteTodos: string; otroPais: string; laMediaUe: string; estados: Record<'provisional' | 'avance' | 'estimado' | 'previsión', string>; leerEs: string; portada: string; estas: string;
};

export const EUROPA_UI: Record<Idioma, TextoEuropa> = {
  en: {
    title: 'Spain in the European Union: compared with the other countries', description: 'Spain compared with the European Union average, indicator by indicator: unemployment, GDP, debt, inflation, housing, poverty, life expectancy and more.',
    kicker: 'Spain in Europe · {n} comparisons', h1: 'Spain compared with the', h1Hl: 'European Union', lead: 'The same indicator and the same period, with the average of the twenty-seven alongside.',
    pPuestos: 'Position among the 27', pPaises: 'Country by country', pMedia: 'Compared with the average', pParlamento: 'How Spanish parties vote in the European Parliament (in Spanish)',
    porEncima: 'Above the average', deN: 'of {n} indicators', porDebajo: 'Below or equal', noSiempre: 'Being above is not always better: it depends on the indicator',
    paisAPais: 'Country by country', dondeEsta: 'Where Spain stands among the 27', dondeLead: 'Spain\'s position in {n} indicators with a clear direction, counting from the country with the best figure.',
    dondeNota: '«Better» is higher or lower depending on the indicator: less unemployment, longer life expectancy. Those without a clear direction, such as public spending, are not included here. In {medio} of the {n}, Spain is in the middle.', fuenteEurostat: 'Source: Eurostat.',
    primeros: 'Among the first {edge}', ultimos: 'Among the last {edge}', primerosNota: 'Indicators in which Spain is among the countries with the best figure.', ultimosNota: 'Indicators in which Spain is among the countries with the worst figure.',
    ninguno: 'None.', compartido: ' (tied)', puestoDe: '{pos} of {total}',
    caraACara: 'Head to head', frenteCada: 'Spain compared with each country', eligeLead: 'Choose a country to see in which indicators Spain has the better figure, in which the other country does, and how both have changed over the years.',
    frenteMedia: 'Compared with the average, indicator by indicator', espana: 'Spain', mediaUe: 'EU average', ue: 'EU', ueEn: 'EU: {p}', fuenteMedia: 'Source: Eurostat and the bodies cited in each indicator. The average is that of the 27-country European Union.',
    igualUe: 'Same as the EU', masQueUe: '{abs} more than the EU', menosQueUe: '{abs} less than the EU', punto: 'point', puntos: 'points', baseCero: 'European base equal to zero', serieEuropea: 'European series', ipca: 'Harmonised inflation (HICP)',
    tituloPais: 'Spain compared with {pais}', descPais: 'Spain and {pais} compared in {n} indicators with the same source and the same period: unemployment, GDP per inhabitant, debt, inflation, poverty, life expectancy and more.',
    kickerPais: 'Country by country · {n} indicators', h1Pais: 'Spain compared with', leadPais: 'Of the {n} indicators with a clear direction in which both have data, Spain has the better figure in {a} and {pais} in {b}', leadEmpate: '; in {n} they are level', leadSin: 'The indicators in which there are data for Spain and {pais}, side by side.',
    pDiferencias: 'Where they differ most', pEvolucion: 'Change over time', pTodos: 'All indicators', pOtro: 'Another country', mejorEs: 'Better figure for Spain', mejorOtro: 'Better figure for {pais}', deIndicadores: 'of {n} indicators',
    empate1: '1 tie. ', empateN: '{n} ties. ', cuentaQuien: 'What counts is who is ahead, not by how much', loMasDistinto: 'The biggest differences', dondeSeparan: 'Where they differ most',
    separanLead: 'The indicators with the most positions between the two when the European Union countries are ranked from best figure to worst.', separanNota: '«Better» is higher or lower depending on the indicator: less unemployment, longer life expectancy. Those without a clear direction, such as public spending, are compared further down but do not count here.',
    fuenteVarios: 'Source: Eurostat and the bodies cited in each indicator.', saleMejorEs: 'Where Spain comes out better', saleMejorOtro: 'Where {pais} comes out better', ningunoMin: 'None with {n} countries or more.',
    posLinea: 'Spain, {a} of {total}. {pais}, {b}. {periodo}.', evolucionK: 'Change over time', comoCambian: 'How they have changed', fuenteEvol: 'Source: Eurostat. The figure for Spain here is Eurostat\'s, which may differ slightly from the national source used on each indicator\'s page.', enPeriodo: '{periodo}: Spain, {a}. {pais}, {b}.',
    indicadorAIndicador: 'Indicator by indicator', mejorEspana: '{d} · Spain better', mejorPais: '{d} · {pais} better', igualQue: 'Same as {pais}', igual: 'Same', mas: '{abs} more', menos: '{abs} less', masQue: '{abs} more than {pais}', menosQue: '{abs} less than {pais}',
    fuenteTodos: 'Source: Eurostat and the bodies cited in each indicator. The latest period in which both countries have data is compared.', otroPais: 'Spain compared with another country', laMediaUe: 'The EU average',
    estados: { provisional: 'provisional', avance: 'flash estimate', estimado: 'estimated', previsión: 'forecast' }, leerEs: 'Read this page in Spanish', portada: 'Home', estas: 'You are in',
  },
  ca: {
    title: 'Espanya a la Unió Europea: comparació amb els altres països', description: 'Espanya davant de la mitjana de la Unió Europea, indicador per indicador: atur, PIB, deute, inflació, habitatge, pobresa, esperança de vida i més.',
    kicker: 'Espanya a Europa · {n} comparacions', h1: 'Espanya davant de la', h1Hl: 'Unió Europea', lead: 'El mateix indicador i el mateix període, amb la mitjana dels vint-i-set al costat.',
    pPuestos: 'Posició entre els 27', pPaises: 'País per país', pMedia: 'Davant de la mitjana', pParlamento: 'Què voten els partits espanyols al Parlament Europeu (en castellà)',
    porEncima: 'Per sobre de la mitjana', deN: 'de {n} indicadors', porDebajo: 'Per sota o igual', noSiempre: 'Estar per sobre no sempre és millor: depèn de l\'indicador',
    paisAPais: 'País per país', dondeEsta: 'On és Espanya entre els 27', dondeLead: 'La posició d\'Espanya en {n} indicadors que tenen un sentit clar, comptant des del país amb millor dada.',
    dondeNota: '«Millor» és més alt o més baix segons l\'indicador: menys atur, més esperança de vida. Els que no tenen un sentit clar, com la despesa pública, no hi entren. En {medio} dels {n}, Espanya és a la zona mitjana.', fuenteEurostat: 'Font: Eurostat.',
    primeros: 'Entre els {edge} primers', ultimos: 'Entre els {edge} últims', primerosNota: 'Indicadors en què Espanya és entre els països amb millor dada.', ultimosNota: 'Indicadors en què Espanya és entre els països amb pitjor dada.',
    ninguno: 'Cap.', compartido: ' (compartida)', puestoDe: '{pos} de {total}',
    caraACara: 'Cara a cara', frenteCada: 'Espanya davant de cada país', eligeLead: 'Tria un país i veuràs en quins indicadors té millor dada Espanya, en quins l\'altre i com han canviat tots dos amb els anys.',
    frenteMedia: 'Davant de la mitjana, indicador per indicador', espana: 'Espanya', mediaUe: 'Mitjana de la UE', ue: 'UE', ueEn: 'UE: {p}', fuenteMedia: 'Font: Eurostat i els organismes citats a cada indicador. La mitjana és la de la Unió Europea de 27 països.',
    igualUe: 'Igual que la UE', masQueUe: '{abs} més que la UE', menosQueUe: '{abs} menys que la UE', punto: 'punt', puntos: 'punts', baseCero: 'Base europea igual a zero', serieEuropea: 'sèrie europea', ipca: 'Inflació harmonitzada (IPCH)',
    tituloPais: 'Espanya davant de {pais}', descPais: 'Espanya i {pais} comparades en {n} indicadors amb la mateixa font i el mateix període: atur, PIB per habitant, deute, inflació, pobresa, esperança de vida i més.',
    kickerPais: 'País per país · {n} indicadors', h1Pais: 'Espanya davant de', leadPais: 'Dels {n} indicadors amb un sentit clar en què hi ha dada de tots dos, Espanya té millor dada en {a} i {pais} en {b}', leadEmpate: '; en {n} empaten', leadSin: 'Els indicadors en què hi ha dada d\'Espanya i de {pais}, un al costat de l\'altre.',
    pDiferencias: 'On se separen més', pEvolucion: 'Evolució', pTodos: 'Tots els indicadors', pOtro: 'Un altre país', mejorEs: 'Millor dada d\'Espanya', mejorOtro: 'Millor dada de {pais}', deIndicadores: 'de {n} indicadors',
    empate1: '1 empat. ', empateN: '{n} empats. ', cuentaQuien: 'Compta qui va per davant, no per quant', loMasDistinto: 'El més diferent', dondeSeparan: 'On se separen més',
    separanLead: 'Els indicadors en què hi ha més posicions de distància entre tots dos en ordenar els països de la Unió Europea de la millor dada a la pitjor.', separanNota: '«Millor» és més alt o més baix segons l\'indicador: menys atur, més esperança de vida. Els que no tenen un sentit clar, com la despesa pública, es comparen més avall però no compten aquí.',
    fuenteVarios: 'Font: Eurostat i els organismes citats a cada indicador.', saleMejorEs: 'On Espanya surt millor', saleMejorOtro: 'On surt millor {pais}', ningunoMin: 'Cap amb {n} països o més.',
    posLinea: 'Espanya, {a} de {total}. {pais}, {b}. {periodo}.', evolucionK: 'Evolució', comoCambian: 'Com han anat canviant', fuenteEvol: 'Font: Eurostat. La dada d\'Espanya és aquí la d\'Eurostat, que pot diferir una mica de la de la font nacional que es fa servir a la fitxa de cada indicador.', enPeriodo: '{periodo}: Espanya, {a}. {pais}, {b}.',
    indicadorAIndicador: 'Indicador per indicador', mejorEspana: '{d} · millor Espanya', mejorPais: '{d} · millor {pais}', igualQue: 'Igual que {pais}', igual: 'Igual', mas: '{abs} més', menos: '{abs} menys', masQue: '{abs} més que {pais}', menosQue: '{abs} menys que {pais}',
    fuenteTodos: 'Font: Eurostat i els organismes citats a cada indicador. Es compara l\'últim període en què tots dos països tenen dada.', otroPais: 'Espanya davant d\'un altre país', laMediaUe: 'La mitjana de la UE',
    estados: { provisional: 'provisional', avance: 'avançament', estimado: 'estimat', previsión: 'previsió' }, leerEs: 'Llegir aquesta pàgina en castellà', portada: 'Inici', estas: 'Ets a',
  },
  gl: {
    title: 'España na Unión Europea: comparación cos demais países', description: 'España fronte á media da Unión Europea, indicador a indicador: paro, PIB, débeda, inflación, vivenda, pobreza, esperanza de vida e máis.',
    kicker: 'España en Europa · {n} comparacións', h1: 'España fronte á', h1Hl: 'Unión Europea', lead: 'O mesmo indicador e o mesmo período, coa media dos vinte e sete ao lado.',
    pPuestos: 'Posto entre os 27', pPaises: 'País a país', pMedia: 'Fronte á media', pParlamento: 'Que votan os partidos españois no Parlamento Europeo (en castelán)',
    porEncima: 'Por riba da media', deN: 'de {n} indicadores', porDebajo: 'Por debaixo ou igual', noSiempre: 'Estar por riba non sempre é mellor: depende do indicador',
    paisAPais: 'País a país', dondeEsta: 'Onde está España entre os 27', dondeLead: 'O posto de España en {n} indicadores que teñen un sentido claro, contando desde o país co mellor dato.',
    dondeNota: '«Mellor» é máis alto ou máis baixo segundo o indicador: menos paro, máis esperanza de vida. Os que non teñen un sentido claro, como o gasto público, non entran aquí. En {medio} dos {n}, España está na zona media.', fuenteEurostat: 'Fonte: Eurostat.',
    primeros: 'Entre os {edge} primeiros', ultimos: 'Entre os {edge} últimos', primerosNota: 'Indicadores nos que España está entre os países co mellor dato.', ultimosNota: 'Indicadores nos que España está entre os países co peor dato.',
    ninguno: 'Ningún.', compartido: ' (compartido)', puestoDe: '{pos} de {total}',
    caraACara: 'Cara a cara', frenteCada: 'España fronte a cada país', eligeLead: 'Escolle un país e verás en que indicadores ten mellor dato España, en cales o outro e como cambiaron os dous cos anos.',
    frenteMedia: 'Fronte á media, indicador a indicador', espana: 'España', mediaUe: 'Media da UE', ue: 'UE', ueEn: 'UE: {p}', fuenteMedia: 'Fonte: Eurostat e os organismos citados en cada indicador. A media é a da Unión Europea de 27 países.',
    igualUe: 'Igual que a UE', masQueUe: '{abs} máis que a UE', menosQueUe: '{abs} menos que a UE', punto: 'punto', puntos: 'puntos', baseCero: 'Base europea igual a cero', serieEuropea: 'serie europea', ipca: 'Inflación harmonizada (IPCH)',
    tituloPais: 'España fronte a {pais}', descPais: 'España e {pais} comparadas en {n} indicadores coa mesma fonte e o mesmo período: paro, PIB por habitante, débeda, inflación, pobreza, esperanza de vida e máis.',
    kickerPais: 'País a país · {n} indicadores', h1Pais: 'España fronte a', leadPais: 'Dos {n} indicadores cun sentido claro nos que hai dato dos dous, España ten mellor dato en {a} e {pais} en {b}', leadEmpate: '; en {n} empatan', leadSin: 'Os indicadores nos que hai dato de España e de {pais}, un ao lado do outro.',
    pDiferencias: 'Onde se separan máis', pEvolucion: 'Evolución', pTodos: 'Todos os indicadores', pOtro: 'Outro país', mejorEs: 'Mellor dato de España', mejorOtro: 'Mellor dato de {pais}', deIndicadores: 'de {n} indicadores',
    empate1: '1 empate. ', empateN: '{n} empates. ', cuentaQuien: 'Conta quen vai por diante, non por canto', loMasDistinto: 'O máis distinto', dondeSeparan: 'Onde se separan máis',
    separanLead: 'Os indicadores nos que hai máis postos de distancia entre os dous ao ordenar os países da Unión Europea do mellor dato ao peor.', separanNota: '«Mellor» é máis alto ou máis baixo segundo o indicador: menos paro, máis esperanza de vida. Os que non teñen un sentido claro, como o gasto público, compáranse máis abaixo pero non contan aquí.',
    fuenteVarios: 'Fonte: Eurostat e os organismos citados en cada indicador.', saleMejorEs: 'Onde España sae mellor', saleMejorOtro: 'Onde sae mellor {pais}', ningunoMin: 'Ningún con {n} países ou máis.',
    posLinea: 'España, {a} de {total}. {pais}, {b}. {periodo}.', evolucionK: 'Evolución', comoCambian: 'Como foron cambiando', fuenteEvol: 'Fonte: Eurostat. O dato de España é aquí o de Eurostat, que pode diferir un pouco do da fonte nacional que se usa na ficha de cada indicador.', enPeriodo: '{periodo}: España, {a}. {pais}, {b}.',
    indicadorAIndicador: 'Indicador a indicador', mejorEspana: '{d} · mellor España', mejorPais: '{d} · mellor {pais}', igualQue: 'Igual que {pais}', igual: 'Igual', mas: '{abs} máis', menos: '{abs} menos', masQue: '{abs} máis que {pais}', menosQue: '{abs} menos que {pais}',
    fuenteTodos: 'Fonte: Eurostat e os organismos citados en cada indicador. Compárase o último período no que os dous países teñen dato.', otroPais: 'España fronte a outro país', laMediaUe: 'A media da UE',
    estados: { provisional: 'provisional', avance: 'avance', estimado: 'estimado', previsión: 'previsión' }, leerEs: 'Ler esta páxina en castelán', portada: 'Inicio', estas: 'Estás en',
  },
  eu: {
    title: 'Espainia Europar Batasunean: beste herrialdeekin alderatuta', description: 'Espainia eta Europar Batasuneko batez bestekoa, adierazlez adierazle: langabezia, BPGa, zorra, inflazioa, etxebizitza, pobrezia, bizi-itxaropena eta gehiago.',
    kicker: 'Espainia Europan · {n} alderaketa', h1: 'Espainia eta', h1Hl: 'Europar Batasuna', lead: 'Adierazle bera eta aldi bera, hogeita zazpien batez bestekoarekin batera.',
    pPuestos: 'Postua 27en artean', pPaises: 'Herrialdez herrialde', pMedia: 'Batez bestekoarekin alderatuta', pParlamento: 'Zer bozkatzen duten alderdi espainiarrek Europako Parlamentuan (gaztelaniaz)',
    porEncima: 'Batez bestekoaren gainetik', deN: '{n} adierazletatik', porDebajo: 'Azpitik edo berdin', noSiempre: 'Gainetik egotea ez da beti hobea: adierazlearen araberakoa da',
    paisAPais: 'Herrialdez herrialde', dondeEsta: 'Non dago Espainia 27en artean', dondeLead: 'Espainiaren postua norabide argia duten {n} adierazletan, datu onena duen herrialdetik hasita.',
    dondeNota: '«Hobea» handiagoa edo txikiagoa da adierazlearen arabera: langabezia gutxiago, bizi-itxaropen handiagoa. Norabide argirik ez dutenak, gastu publikoa adibidez, ez daude hemen. Espainia erdialdean dago {medio} adierazletan (guztira {n}).', fuenteEurostat: 'Iturria: Eurostat.',
    primeros: 'Lehen {edge} herrialdeen artean', ultimos: 'Azken {edge} herrialdeen artean', primerosNota: 'Espainia datu onena duten herrialdeen artean dagoen adierazleak.', ultimosNota: 'Espainia datu txarrena duten herrialdeen artean dagoen adierazleak.',
    ninguno: 'Bat ere ez.', compartido: ' (partekatua)', puestoDe: '{pos}. (guztira {total})',
    caraACara: 'Aurrez aurre', frenteCada: 'Espainia eta herrialde bakoitza', eligeLead: 'Aukeratu herrialde bat eta ikusiko duzu zein adierazletan duen Espainiak datu hobea, zeinetan besteak, eta nola aldatu diren biak urteotan.',
    frenteMedia: 'Batez bestekoarekin alderatuta, adierazlez adierazle', espana: 'Espainia', mediaUe: 'EBko batez bestekoa', ue: 'EB', ueEn: 'EB: {p}', fuenteMedia: 'Iturria: Eurostat eta adierazle bakoitzean aipatutako erakundeak. Batez bestekoa 27 herrialdeko Europar Batasunarena da.',
    igualUe: 'EBren berdina', masQueUe: 'EB baino {abs} gehiago', menosQueUe: 'EB baino {abs} gutxiago', punto: 'puntu', puntos: 'puntu', baseCero: 'Europako oinarria zero da', serieEuropea: 'Europako seriea', ipca: 'Inflazio harmonizatua (KPIH)',
    tituloPais: 'Espainia eta {pais}, alderatuta', descPais: 'Espainia eta {pais} {n} adierazletan alderatuta, iturri eta aldi berarekin: langabezia, biztanleko BPGa, zorra, inflazioa, pobrezia, bizi-itxaropena eta gehiago.',
    kickerPais: 'Herrialdez herrialde · {n} adierazle', h1Pais: 'Espainia eta', leadPais: 'Norabide argia duten eta bientzat daturik duten {n} adierazle daude: Espainiak datu hobea du {a} adierazletan; {pais}: {b} adierazletan', leadEmpate: '; {n} adierazletan berdin daude', leadSin: 'Espainiaren eta {pais} herrialdearen datuak dituzten adierazleak, bata bestearen ondoan.',
    pDiferencias: 'Non bereizten diren gehien', pEvolucion: 'Bilakaera', pTodos: 'Adierazle guztiak', pOtro: 'Beste herrialde bat', mejorEs: 'Espainiaren datu hobea', mejorOtro: 'Datu hobea: {pais}', deIndicadores: '{n} adierazletatik',
    empate1: 'Berdinketa 1. ', empateN: '{n} berdinketa. ', cuentaQuien: 'Nor dagoen aurretik da kontuan hartzen dena, ez zenbatean', loMasDistinto: 'Desberdinena', dondeSeparan: 'Non bereizten diren gehien',
    separanLead: 'Europar Batasuneko herrialdeak datu onenetik txarrenera ordenatzean, bien artean postu gehien dagoen adierazleak.', separanNota: '«Hobea» handiagoa edo txikiagoa da adierazlearen arabera: langabezia gutxiago, bizi-itxaropen handiagoa. Norabide argirik ez dutenak, gastu publikoa adibidez, beherago alderatzen dira, baina hemen ez dute balio.',
    fuenteVarios: 'Iturria: Eurostat eta adierazle bakoitzean aipatutako erakundeak.', saleMejorEs: 'Non ateratzen den hobeto Espainia', saleMejorOtro: 'Non ateratzen den hobeto: {pais}', ningunoMin: 'Bat ere ez {n} herrialde edo gehiagorekin.',
    posLinea: 'Espainia: {a}. postua (guztira {total}). {pais}: {b}. postua. {periodo}.', evolucionK: 'Bilakaera', comoCambian: 'Nola aldatu diren', fuenteEvol: 'Iturria: Eurostat. Espainiaren datua hemen Eurostatena da, eta adierazle bakoitzaren fitxan erabiltzen den iturri nazionalekoaren apur bat desberdina izan daiteke.', enPeriodo: '{periodo}: Espainia, {a}. {pais}, {b}.',
    indicadorAIndicador: 'Adierazlez adierazle', mejorEspana: '{d} · hobea Espainia', mejorPais: '{d} · hobea {pais}', igualQue: 'Berdin: {pais}', igual: 'Berdin', mas: '{abs} gehiago', menos: '{abs} gutxiago', masQue: '{abs} gehiago ({pais})', menosQue: '{abs} gutxiago ({pais})',
    fuenteTodos: 'Iturria: Eurostat eta adierazle bakoitzean aipatutako erakundeak. Bi herrialdeek daturik duten azken aldia alderatzen da.', otroPais: 'Espainia eta beste herrialde bat', laMediaUe: 'EBko batez bestekoa',
    estados: { provisional: 'behin-behinekoa', avance: 'aurrerapena', estimado: 'zenbatetsia', previsión: 'aurreikuspena' }, leerEs: 'Irakurri orri hau gaztelaniaz', portada: 'Hasiera', estas: 'Hemen zaude',
  },
};
