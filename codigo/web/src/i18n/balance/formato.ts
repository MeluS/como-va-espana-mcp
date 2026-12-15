// Balance de mandato en inglés, catalán, gallego y euskera: las palabras con las que se escribe cada cifra (lib/balance.ts),
// los avisos de lectura (lib/balance-contexto.ts), las áreas, las notas de ruptura que vienen en los datos, lo que le tocó a
// cada presidente y sus fechas, y los sucesos de las gráficas. Lo usa lib/balance-lengua.ts. Traducción hecha a mano:
// scripts/traducciones.test.mjs falla si llega un aviso, un área, una nota o un presidente sin traducir.
import type { Idioma } from '../unidades';

export type Cuatro = [string, string, string, string];
export const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_BALANCE: Cuatro = ['record', 'balanc', 'balance', 'balantzea'];
export const RUTA_COMPARAR: Cuatro = ['compare', 'comparar', 'comparar', 'alderatu'];
export const balanceHref = (l: Idioma, id?: string) => `/${l}/${RUTA_BALANCE[K[l]]}/${id ? `${id}/` : ''}`;
export const compararHref = (l: Idioma) => `${balanceHref(l)}${RUTA_COMPARAR[K[l]]}/`;

/** Palabras de las cifras: cada una en las cuatro lenguas. Las que llevan {a} o {b} se rellenan. */
export const PAL = {
  sinComparacion: ['No comparison', 'Sense comparació', 'Sen comparación', 'Konparaziorik gabe'],
  noComparable: ['Not comparable', 'No comparable', 'Non comparable', 'Ez da konparagarria'],
  entre: ['Between {a} and {b}', 'Entre {a} i {b}', 'Entre {a} e {b}', '{a} eta {b} artean'],
  minMax: ['Low in {a} and high in {b}', 'Mínim: {a}; màxim: {b}', 'Mínimo: {a}; máximo: {b}', 'Minimoa: {a}; maximoa: {b}'],
  punto: ['point', 'punt', 'punto', 'puntu'],
  puntos: ['points', 'punts', 'puntos', 'puntu'],
  puntosBasicos: ['basis points', 'punts bàsics', 'puntos básicos', 'oinarrizko puntu'],
  sinCambio: ['No change', 'Sense canvi', 'Sen cambio', 'Aldaketarik gabe'],
  descontando: ['{a} after inflation', '{a} descomptant preus', '{a} descontando prezos', '{a} prezioak kenduta'],
  millonesMas: ['{a} million more', '{a} milions més', '{a} millóns máis', '{a} milioi gehiago'],
  millonesMenos: ['{a} million fewer', '{a} milions menys', '{a} millóns menos', '{a} milioi gutxiago'],
  mas: ['{a} more', '{a} més', '{a} máis', '{a} gehiago'],
  menos: ['{a} fewer', '{a} menys', '{a} menos', '{a} gutxiago'],
  mediaMandato: ['Average over the term', 'Mitjana del mandat', 'Media do mandato', 'Agintaldiko batez bestekoa'],
  media4t: ['Average of 4 quarters', 'Mitjana de 4 trimestres', 'Media de 4 trimestres', '4 hiruhilekoren batez bestekoa'],
  media2s: ['Average of 2 half-years', 'Mitjana de 2 semestres', 'Media de 2 semestres', '2 seihilekoren batez bestekoa'],
  media12m: ['12-month average', 'Mitjana de 12 mesos', 'Media de 12 meses', '12 hilabeteko batez bestekoa'],
  noComparableMin: ['not comparable', 'no comparable', 'non comparable', 'ez da konparagarria'],
  mediasHasta: ['12-month averages up to {a}', 'Mitjanes de dotze mesos fins a {a}', 'Medias de doce meses ata {a}', 'Hamabi hilabeteko batez bestekoak, {a} arte'],
  periodosComunes: ['{a} · {b} common periods', '{a} · {b} períodes comuns', '{a} · {b} períodos comúns', '{a} · {b} aldi komun'],
  alAno: ['{a} a year', '{a} l\'any', '{a} ao ano', '{a} urtean'],
  marca: ['{org} flags {a} for {b}.', '{org} marca {a} per a {b}.', '{org} marca {a} para {b}.', '{org}: {a} ({b}).'],
  ruptura: ['a break in the series in {a}', 'una ruptura de sèrie el {a}', 'unha ruptura de serie en {a}', 'serie-haustura: {a}'],
  definicion: ['a different definition in {a}', 'una definició diferent el {a}', 'unha definición distinta en {a}', 'definizio desberdina: {a}'],
  y: [' and ', ' i ', ' e ', ' eta '],
  depende: [' The comparison depends on the definitions being equivalent.', ' La comparació depèn que les definicions siguin equivalents.', ' A comparación depende de que as definicións sexan equivalentes.', ' Konparazioa definizioak baliokideak izatearen araberakoa da.'],
  espana: ['Spain', 'Espanya', 'España', 'Espainia'],
  laUe: ['the EU', 'la UE', 'a UE', 'EB'],
  inicio: ['Start', 'Inici', 'Inicio', 'Hasiera'],
  ano: ['{a} year', '{a} any', '{a} ano', '{a} urte'],
  anos: ['{a} years', '{a} anys', '{a} anos', '{a} urte'],
} satisfies Record<string, Cuatro>;

export const BADGE_L: Record<'mejor' | 'peor' | 'igual' | 'sin-valorar', Cuatro> = {
  mejor: ['▲ Better', '▲ Millor', '▲ Mellor', '▲ Hobeto'],
  peor: ['▼ Worse', '▼ Pitjor', '▼ Peor', '▼ Okerrago'],
  igual: ['= No noticeable change', '= Sense canvi apreciable', '= Sen cambio apreciable', '= Aldaketa nabarmenik gabe'],
  'sin-valorar': ['Not rated', 'Sense valorar', 'Sen valorar', 'Baloratu gabe'],
};

/** España frente a la media de la UE: el verbo de la lectura y cómo se dice la distancia. */
export const GAP = {
  igual: ['Same as the average.', 'Igual que la mitjana.', 'Igual que a media.', 'Batez bestekoaren berdina.'],
  casiIgual: ['Almost the same.', 'Gairebé igual.', 'Case igual.', 'Ia berdin.'],
  cruza: ['Crosses the average.', 'Creua la mitjana.', 'Cruza a media.', 'Batez bestekoa gainditzen du.'],
  acerca: ['Gets closer.', 'S\'hi acosta.', 'Achégase.', 'Hurbiltzen da.'],
  aleja: ['Moves away.', 'S\'allunya.', 'Afástase.', 'Urruntzen da.'],
  amplia: ['Widens its lead.', 'Amplia l\'avantatge.', 'Amplía a vantaxe.', 'Aldea handitzen du.'],
  reduce: ['Narrows its lead.', 'Redueix l\'avantatge.', 'Reduce a vantaxe.', 'Aldea murrizten du.'],
  enLaMedia: ['at the average', 'a la mitjana', 'na media', 'batez bestekoan'],
  encima: ['above', 'per sobre', 'por riba', 'gainetik'],
  debajo: ['below', 'per sota', 'por baixo', 'azpitik'],
  esta: ['It is at the average.', 'És a la mitjana.', 'Está na media.', 'Batez bestekoan dago.'],
  deMediaA: ['From the average to {a} {s}.', 'De ser a la mitjana a {a} {s}.', 'De estar na media a {a} {s}.', 'Batez bestekoan egotetik {a} {s} egotera.'],
  deAMedia: ['From {a} {s} to the average.', 'De {a} {s} a ser a la mitjana.', 'De {a} {s} a estar na media.', '{a} {s} egotetik batez bestekoan egotera.'],
  mismoLado: ['From {a} to {b} {u} {s}.', 'De {a} a {b} {u} {s}.', 'De {a} a {b} {u} {s}.', '{a} → {b} {u} {s}.'],
  cambiaLado: ['From {a} {s} to {b} {s2}.', 'De {a} {s} a {b} {s2}.', 'De {a} {s} a {b} {s2}.', '{a} {s} → {b} {s2}.'],
} satisfies Record<string, Cuatro>;

/** Unidades que van con la cifra (lib/balance.ts, WORD). */
export const PALABRA_UNIDAD: Record<string, Cuatro> = {
  años: ['years', 'anys', 'anos', 'urte'],
  hijos: ['children', 'fills', 'fillos', 'seme-alaba'],
  días: ['days', 'dies', 'días', 'egun'],
  alumnos: ['pupils', 'alumnes', 'alumnos', 'ikasle'],
  veces: ['times', 'vegades', 'veces', 'aldiz'],
};
/** Grandes cantidades de euros. */
export const EUROS: Record<'billones' | 'milMillones', Cuatro> = {
  billones: ['tn €', 'bilions €', 'billóns €', 'bilioi €'],
  milMillones: ['bn €', 'mil M€', 'mil M€', 'mila M€'],
};
export const POR: Record<'mes' | 'litro' | 'barril', Cuatro> = {
  mes: ['Per month', 'Al mes', 'Ao mes', 'Hilean'],
  litro: ['Per litre', 'Per litre', 'Por litro', 'Litroko'],
  barril: ['Per barrel', 'Per barril', 'Por barril', 'Upeleko'],
};

/** Áreas del balance, por su identificador en los datos. */
export const AREAS: Record<string, Cuatro> = {
  empleo: ['Employment', 'Ocupació', 'Emprego', 'Enplegua'],
  economia: ['Economy', 'Economia', 'Economía', 'Ekonomia'],
  'empresas-hogares': ['Businesses and households', 'Empreses i llars', 'Empresas e fogares', 'Enpresak eta etxeak'],
  precios: ['Prices', 'Preus', 'Prezos', 'Prezioak'],
  vivienda: ['Housing', 'Habitatge', 'Vivenda', 'Etxebizitza'],
  'cuentas-publicas': ['Public finances', 'Comptes públics', 'Contas públicas', 'Kontu publikoak'],
  infraestructuras: ['Infrastructure', 'Infraestructures', 'Infraestruturas', 'Azpiegiturak'],
  mercados: ['Stock market and markets', 'Borsa i mercats', 'Bolsa e mercados', 'Burtsa eta merkatuak'],
  demografia: ['Demography', 'Demografia', 'Demografía', 'Demografia'],
  desigualdad: ['Inequality and well-being', 'Desigualtat i benestar', 'Desigualdade e benestar', 'Desberdintasuna eta ongizatea'],
  'servicios-publicos': ['Public services', 'Serveis públics', 'Servizos públicos', 'Zerbitzu publikoak'],
  'energia-clima': ['Energy and climate', 'Energia i clima', 'Enerxía e clima', 'Energia eta klima'],
  europa: ['Europe and regions', 'Europa i territoris', 'Europa e territorios', 'Europa eta lurraldeak'],
};

/** Notas de ruptura que vienen en los datos del balance (ingest/scripts/balance.py), por su texto en castellano. */
export const NOTAS_RUPTURA: Record<string, Cuatro> = {
  'En 2001 cambió la definición de parado (Reglamento 1897/2000 de la CE) y se hizo más estricta: parte de la bajada de ese año es del cambio, así que el dato de antes y el de después no miden lo mismo.': [
    'In 2001 the definition of unemployed changed (EC Regulation 1897/2000) and became stricter: part of that year\'s fall is due to the change, so the figures before and after do not measure the same thing.',
    'El 2001 va canviar la definició d\'aturat (Reglament 1897/2000 de la CE) i es va fer més estricta: part de la baixada d\'aquell any és pel canvi, així que la dada d\'abans i la de després no mesuren el mateix.',
    'En 2001 cambiou a definición de parado (Regulamento 1897/2000 da CE) e fíxose máis estrita: parte da baixada dese ano débese ao cambio, así que o dato de antes e o de despois non miden o mesmo.',
    '2001ean langabearen definizioa aldatu zen (EEren 1897/2000 Erregelamendua) eta zorrotzagoa egin zen: urte horretako jaitsieraren zati bat aldaketaren ondorioa da, beraz, aurreko eta ondorengo datuek ez dute gauza bera neurtzen.',
  ],
  'En la serie nacional de comercio declarado, la AEAT publica la metodología nueva desde enero de 2024. El cierre continuo incorpora revisiones, envíos de bajo valor y exportaciones declaradas en aduanas de otros Estados miembros. Los periodos anteriores corresponden a la metodología histórica.': [
    'In the national series of declared trade, the Tax Agency (AEAT) publishes the new methodology from January 2024. The continuous close includes revisions, low-value shipments and exports declared at customs in other Member States. Earlier periods follow the historical methodology.',
    'En la sèrie nacional de comerç declarat, l\'AEAT publica la metodologia nova des de gener de 2024. El tancament continu incorpora revisions, enviaments de valor baix i exportacions declarades en duanes d\'altres estats membres. Els períodes anteriors corresponen a la metodologia històrica.',
    'Na serie nacional de comercio declarado, a AEAT publica a metodoloxía nova desde xaneiro de 2024. O peche continuo incorpora revisións, envíos de baixo valor e exportacións declaradas en aduanas doutros Estados membros. Os períodos anteriores corresponden á metodoloxía histórica.',
    'Aitortutako merkataritzaren serie nazionalean, AEATk metodologia berria argitaratzen du 2024ko urtarriletik. Etengabeko itxierak berrikuspenak, balio txikiko bidalketak eta beste estatu kide batzuetako aduanetan aitortutako esportazioak barne hartzen ditu. Aurreko aldiak metodologia historikoari dagozkio.',
  ],
  'La ley de libertad sexual de 2022 cambió qué se cuenta como agresión sexual: el dato de antes y el de después no miden lo mismo.': [
    'The 2022 sexual freedom law changed what counts as sexual assault: the figures before and after do not measure the same thing.',
    'La llei de llibertat sexual de 2022 va canviar què es compta com a agressió sexual: la dada d\'abans i la de després no mesuren el mateix.',
    'A lei de liberdade sexual de 2022 cambiou que se conta como agresión sexual: o dato de antes e o de despois non miden o mesmo.',
    '2022ko sexu-askatasunaren legeak aldatu egin zuen zer zenbatzen den sexu-eraso gisa: aurreko eta ondorengo datuek ez dute gauza bera neurtzen.',
  ],
  'El INE cambió la definición de empresa activa en el DIRCE. La observación del 1 de enero de 2023 es la primera de la nueva serie. Las variaciones deben calcularse dentro de cada definición.': [
    'The INE changed the definition of active company in the DIRCE. The observation of 1 January 2023 is the first of the new series. Changes must be calculated within each definition.',
    'L\'INE va canviar la definició d\'empresa activa al DIRCE. L\'observació de l\'1 de gener de 2023 és la primera de la sèrie nova. Les variacions s\'han de calcular dins de cada definició.',
    'O INE cambiou a definición de empresa activa no DIRCE. A observación do 1 de xaneiro de 2023 é a primeira da nova serie. As variacións deben calcularse dentro de cada definición.',
    'INEk DIRCEko enpresa aktiboaren definizioa aldatu zuen. 2023ko urtarrilaren 1eko behaketa da serie berriko lehena. Aldakuntzak definizio bakoitzaren barruan kalkulatu behar dira.',
  ],
  'Los extremos corresponden a meses de observación distintos. Las viviendas turísticas se comparan en el mismo mes.': [
    'The two ends correspond to different observation months. Tourist dwellings are compared in the same month.',
    'Els extrems corresponen a mesos d\'observació diferents. Els habitatges turístics es comparen el mateix mes.',
    'Os extremos corresponden a meses de observación distintos. As vivendas turísticas compáranse no mesmo mes.',
    'Muturrak behaketa-hilabete desberdinei dagozkie. Etxebizitza turistikoak hilabete berean alderatzen dira.',
  ],
  'La cohorte 2014-15 se observa en marzo de 2019. Desde ella cuenta el alta en cualquier día de marzo; en las anteriores contaba el 23.': [
    'The 2014-15 cohort is observed in March 2019. From that cohort on, registration on any day in March counts; for earlier ones it was the 23rd.',
    'La cohort 2014-15 s\'observa el març de 2019. Des d\'aquesta cohort compta l\'alta en qualsevol dia de març; en les anteriors comptava el dia 23.',
    'A cohorte 2014-15 obsérvase en marzo de 2019. Desde ela conta a alta en calquera día de marzo; nas anteriores contaba o día 23.',
    '2014-15eko kohortea 2019ko martxoan behatzen da. Kohorte horretatik aurrera martxoko edozein egunetako alta zenbatzen da; aurrekoetan, 23koa.',
  ],
};

/** Avisos de lectura de cada fila (AVISOS de lib/balance-contexto.ts), por su texto en castellano. */
export const AVISOS_L: Record<string, Cuatro> = {
  'La reforma laboral de 2022 limitó los contratos temporales: parte del cambio viene de la propia norma.': ['The 2022 labour reform limited temporary contracts: part of the change comes from the rule itself.', 'La reforma laboral de 2022 va limitar els contractes temporals: part del canvi ve de la mateixa norma.', 'A reforma laboral de 2022 limitou os contratos temporais: parte do cambio vén da propia norma.', '2022ko lan-erreformak aldi baterako kontratuak mugatu zituen: aldaketaren zati bat arauak berak eragin du.'],
  'Lo fija el Gobierno por decreto.': ['It is set by the Government by decree.', 'El fixa el Govern per decret.', 'Fíxao o Goberno por decreto.', 'Gobernuak finkatzen du dekretu bidez.'],
  'Las obras tardan años: parte de lo que se invierte o se abre en un mandato se decidió en mandatos anteriores.': ['Works take years: part of what is invested or opened in one term was decided in earlier terms.', 'Les obres triguen anys: part del que s\'inverteix o s\'obre en un mandat es va decidir en mandats anteriors.', 'As obras tardan anos: parte do que se inviste ou se abre nun mandato decidiuse en mandatos anteriores.', 'Obrek urteak behar dituzte: agintaldi batean inbertitzen edo irekitzen denaren zati bat aurreko agintaldietan erabaki zen.'],
  'Depende de la subida anual que fija la ley y de que las pensiones nuevas son más altas que las que se dan de baja.': ['It depends on the annual increase set by law and on new pensions being higher than those that end.', 'Depèn de la pujada anual que fixa la llei i que les pensions noves són més altes que les que es donen de baixa.', 'Depende da suba anual que fixa a lei e de que as pensións novas son máis altas que as que se dan de baixa.', 'Legeak finkatzen duen urteko igoeraren araberakoa da, baita pentsio berriak bajan ematen direnak baino handiagoak izatearen araberakoa ere.'],
  'Depende de los tipos de interés del BCE, no del Gobierno.': ['It depends on ECB interest rates, not on the Government.', 'Depèn dels tipus d\'interès del BCE, no del Govern.', 'Depende dos tipos de xuro do BCE, non do Goberno.', 'EBZren interes-tasen araberakoa da, ez Gobernuarena.'],
  'Sigue a los tipos de interés del BCE y a la confianza de los mercados.': ['It follows ECB interest rates and market confidence.', 'Segueix els tipus d\'interès del BCE i la confiança dels mercats.', 'Segue os tipos de xuro do BCE e a confianza dos mercados.', 'EBZren interes-tasei eta merkatuen konfiantzari jarraitzen die.'],
  'Es la distancia con el bono alemán: depende de España, pero también de Alemania y del BCE.': ['It is the gap with the German bond: it depends on Spain, but also on Germany and the ECB.', 'És la distància amb el bo alemany: depèn d\'Espanya, però també d\'Alemanya i del BCE.', 'É a distancia co bono alemán: depende de España, pero tamén de Alemaña e do BCE.', 'Alemaniako bonuarekiko aldea da: Espainiaren araberakoa da, baina baita Alemaniaren eta EBZren araberakoa ere.'],
  'Depende de los resultados de las empresas y de los mercados internacionales.': ['It depends on company results and international markets.', 'Depèn dels resultats de les empreses i dels mercats internacionals.', 'Depende dos resultados das empresas e dos mercados internacionais.', 'Enpresen emaitzen eta nazioarteko merkatuen araberakoa da.'],
  'Es un precio internacional: no depende de España.': ['It is an international price: it does not depend on Spain.', 'És un preu internacional: no depèn d\'Espanya.', 'É un prezo internacional: non depende de España.', 'Nazioarteko prezioa da: ez dago Espainiaren esku.'],
  'Depende sobre todo del precio internacional del petróleo; los impuestos son una parte del precio.': ['It depends mainly on the international price of oil; taxes are part of the price.', 'Depèn sobretot del preu internacional del petroli; els impostos són una part del preu.', 'Depende sobre todo do prezo internacional do petróleo; os impostos son unha parte do prezo.', 'Batez ere petrolioaren nazioarteko prezioaren araberakoa da; zergak prezioaren zati bat dira.'],
  'Es el precio mayorista: depende sobre todo del gas y del peso de las renovables.': ['It is the wholesale price: it depends mainly on gas and on the share of renewables.', 'És el preu majorista: depèn sobretot del gas i del pes de les renovables.', 'É o prezo maiorista: depende sobre todo do gas e do peso das renovables.', 'Handizkako prezioa da: batez ere gasaren eta energia berriztagarrien pisuaren araberakoa da.'],
  'Depende sobre todo de la lluvia.': ['It depends mainly on rainfall.', 'Depèn sobretot de la pluja.', 'Depende sobre todo da choiva.', 'Batez ere euriaren araberakoa da.'],
  'Desde 2002 la sanidad la gestionan las comunidades autónomas.': ['Since 2002 healthcare has been run by the autonomous communities.', 'Des del 2002 la sanitat la gestionen les comunitats autònomes.', 'Desde 2002 a sanidade xestiónana as comunidades autónomas.', '2002tik osasuna autonomia-erkidegoek kudeatzen dute.'],
  'La educación la gestionan las comunidades autónomas, con leyes básicas del Estado.': ['Education is run by the autonomous communities, under basic national laws.', 'L\'educació la gestionen les comunitats autònomes, amb lleis bàsiques de l\'Estat.', 'A educación xestiónana as comunidades autónomas, con leis básicas do Estado.', 'Hezkuntza autonomia-erkidegoek kudeatzen dute, Estatuko oinarrizko legeekin.'],
  'La justicia depende del Estado, del Consejo General del Poder Judicial y de las comunidades.': ['Justice depends on the State, the General Council of the Judiciary and the autonomous communities.', 'La justícia depèn de l\'Estat, del Consell General del Poder Judicial i de les comunitats.', 'A xustiza depende do Estado, do Consello Xeral do Poder Xudicial e das comunidades.', 'Justizia Estatuaren, Botere Judizialaren Kontseilu Nagusiaren eta erkidegoen esku dago.'],
  'Son los hechos conocidos por la policía: cambian con los delitos y también con cuánto se denuncia o se persigue.': ['These are the offences known to the police: they change with crime and also with how much is reported or pursued.', 'Són els fets coneguts per la policia: canvien amb els delictes i també amb quant es denuncia o es persegueix.', 'Son os feitos coñecidos pola policía: cambian cos delitos e tamén con canto se denuncia ou se persegue.', 'Poliziak ezagututako gertakariak dira: delituekin aldatzen dira, baita zenbat salatzen edo jazartzen denarekin ere.'],
  'Desde 2020 hay medidas que suspenden los desahucios de hogares vulnerables.': ['Since 2020 there have been measures suspending evictions of vulnerable households.', 'Des del 2020 hi ha mesures que suspenen els desnonaments de llars vulnerables.', 'Desde 2020 hai medidas que suspenden os desafiuzamentos de fogares vulnerables.', '2020tik etxe zaurgarrien etxegabetzeak eteten dituzten neurriak daude.'],
  'La reforma concursal de 2022 facilitó que particulares y pequeñas empresas se declaren en concurso: parte de la subida viene de la norma.': ['The 2022 insolvency reform made it easier for individuals and small businesses to file for insolvency: part of the rise comes from the rule.', 'La reforma concursal de 2022 va facilitar que particulars i petites empreses es declarin en concurs: part de la pujada ve de la norma.', 'A reforma concursal de 2022 facilitou que particulares e pequenas empresas se declaren en concurso: parte da suba vén da norma.', '2022ko konkurtso-erreformak erraztu egin zuen partikularrek eta enpresa txikiek konkurtsoa deklaratzea: igoeraren zati bat arauak eragin du.'],
  'Son sobre todo préstamos del Estado a la Seguridad Social para pagar las pensiones.': ['They are mostly State loans to the Social Security system to pay pensions.', 'Són sobretot préstecs de l\'Estat a la Seguretat Social per pagar les pensions.', 'Son sobre todo préstamos do Estado á Seguridade Social para pagar as pensións.', 'Batez ere Estatuak Gizarte Segurantzari pentsioak ordaintzeko emandako maileguak dira.'],
  'Es deuda de las comunidades autónomas, no del Gobierno central.': ['It is debt of the autonomous communities, not of the central Government.', 'És deute de les comunitats autònomes, no del Govern central.', 'É débeda das comunidades autónomas, non do Goberno central.', 'Autonomia-erkidegoen zorra da, ez gobernu zentralarena.'],
  'Es deuda de los ayuntamientos, no del Gobierno central.': ['It is debt of the town councils, not of the central Government.', 'És deute dels ajuntaments, no del Govern central.', 'É débeda dos concellos, non do Goberno central.', 'Udalen zorra da, ez gobernu zentralarena.'],
  'En euros casi siempre sube; lo habitual es medirla sobre el tamaño de la economía.': ['In euros it almost always rises; it is usually measured against the size of the economy.', 'En euros gairebé sempre puja; l\'habitual és mesurar-lo sobre la mida de l\'economia.', 'En euros case sempre sobe; o habitual é medila sobre o tamaño da economía.', 'Eurotan ia beti igotzen da; ohikoa ekonomiaren tamainaren gainean neurtzea da.'],
  'Que suba perjudica a quien quiere comprar y favorece a quien ya tiene casa: por eso no se valora.': ['A rise hurts those who want to buy and benefits those who already own a home: that is why it is not rated.', 'Que pugi perjudica qui vol comprar i afavoreix qui ja té casa: per això no es valora.', 'Que suba prexudica a quen quere mercar e favorece a quen xa ten casa: por iso non se valora.', 'Igotzeak erosi nahi duenari kalte egiten dio eta etxea duenari mesede: horregatik ez da baloratzen.'],
  'Recaudar o gastar más no es mejor ni peor por sí mismo: depende de lo que cada cual prefiera.': ['Collecting or spending more is neither better nor worse in itself: it depends on each person\'s preferences.', 'Recaptar o gastar més no és millor ni pitjor per si mateix: depèn del que prefereixi cadascú.', 'Recadar ou gastar máis non é mellor nin peor por si mesmo: depende do que prefira cada quen.', 'Gehiago biltzea edo gastatzea ez da berez hobea edo okerragoa: bakoitzaren lehentasunen araberakoa da.'],
  'Con una población más envejecida hay más fallecimientos aunque la esperanza de vida suba.': ['With an older population there are more deaths even if life expectancy rises.', 'Amb una població més envellida hi ha més defuncions encara que l\'esperança de vida pugi.', 'Cunha poboación máis avellentada hai máis falecementos aínda que a esperanza de vida suba.', 'Biztanleria zahartuago batekin heriotza gehiago daude, bizi-itxaropena igo arren.'],
  'La media de la UE vale siempre 100.': ['The EU average is always 100.', 'La mitjana de la UE val sempre 100.', 'A media da UE vale sempre 100.', 'EBko batez bestekoa beti da 100.'],
};

/** Avisos que salen del propio dato (avisoDe). */
export const AVISO_DATO = {
  margenes: ['Estimated 95% margins ({a}). Each year has its own margin of error. An estimate of the uncertainty of the change between the two years is missing.', 'Marges estimats al 95 % ({a}). Cada any té el seu propi marge d\'error. Falta una estimació de la incertesa del canvi entre els dos anys.', 'Marxes estimadas ao 95 % ({a}). Cada ano ten a súa propia marxe de erro. Falta unha estimación da incerteza do cambio entre os dous anos.', '% 95eko marjina estimatuak ({a}). Urte bakoitzak bere errore-marjina du. Bi urteen arteko aldaketaren ziurgabetasunaren estimazio bat falta da.'],
  margen: ['{a}: ± {b} points', '{a}: ± {b} punts', '{a}: ± {b} puntos', '{a}: ± {b} puntu'],
  empresas: ['The starting point is 1 January {a}, before the start of the term ({b}).', 'El punt inicial correspon a l\'1 de gener de {a}, anterior a l\'inici del mandat ({b}).', 'O punto inicial corresponde ao 1 de xaneiro de {a}, anterior ao inicio do mandato ({b}).', 'Hasierako puntua urtarrilaren 1ekoa da ({a}), agintaldiaren hasiera baino lehenagokoa ({b}).'],
  egresados: ['The dates are those on which registration is observed, in March four years after graduating, not those of the graduation year.', 'Les dates són les d\'observació de l\'afiliació al març, quatre anys després de graduar-se, no les del curs de graduació.', 'As datas son as de observación da afiliación en marzo, catro anos despois de graduarse, non as do curso de graduación.', 'Datak afiliazioa behatzen den martxokoak dira, graduatu eta lau urtera, ez graduazio-ikasturtekoak.'],
  tasa: ['It is a rate of change: it is summarised by its average, not by two dates.', 'És una taxa de variació: es resumeix amb la seva mitjana, no amb dues dates.', 'É unha taxa de variación: resúmese coa súa media, non con dúas datas.', 'Aldakuntza-tasa bat da: batez bestekoarekin laburtzen da, ez bi datarekin.'],
  neutral: ['Going up or down is neither better nor worse in itself.', 'Pujar o baixar no és millor ni pitjor per si mateix.', 'Subir ou baixar non é mellor nin peor por si mesmo.', 'Igotzea edo jaistea ez da berez hobea edo okerragoa.'],
  rangoAlto: ['{v} the highest value of the {n} EU countries with data.', '{v} el valor més alt dels {n} països de la UE amb dada.', '{v} o valor máis alto dos {n} países da UE con dato.', '{v} datua duten EBko {n} herrialdeetako balio handiena.'],
  rangoBajo: ['{v} the lowest value of the {n} EU countries with data.', '{v} el valor més baix dels {n} països de la UE amb dada.', '{v} o valor máis baixo dos {n} países da UE con dato.', '{v} datua duten EBko {n} herrialdeetako balio txikiena.'],
  eraAlAcabar: ['At the end it was', 'En acabar era', 'Ao rematar era', 'Amaieran, hau zen:'],
  esAhora: ['It is now', 'Ara és', 'Agora é', 'Orain, hau da:'],
  ultimoDato: ['The latest figure published is for {a}.', 'L\'última dada publicada és de {a}.', 'O último dato publicado é de {a}.', 'Argitaratutako azken datua: {a}.'],
} satisfies Record<string, Cuatro>;

/** Lo que le tocó a cada presidente y las fechas de su mandato (CONTEXTO de lib/balance-contexto.ts), en el mismo orden. */
export const CONTEXTO_L: Record<string, Record<Idioma, { ctx: string; hitos: [string, string][] }>> = {
  sanchez: {
    en: { ctx: 'Pandemic, price crisis and war in Ukraine', hitos: [['Jun 2018', 'No-confidence motion: Pedro Sánchez replaces Mariano Rajoy'], ['Apr and Nov 2019', 'Two general elections in seven months'], ['Jan 2020', 'First coalition Government of the democratic era'], ['Mar 2020', 'Pandemic and state of alarm'], ['2021', 'European recovery funds begin to arrive'], ['Feb 2022', 'Russia invades Ukraine; inflation reaches 10.8% in July'], ['2022 – 2023', 'The ECB raises interest rates from −0.5% to 4%'], ['Jul 2023', 'General election; investiture in November'], ['Nov 2026', 'General election; the Government becomes a caretaker one']] },
    ca: { ctx: 'Pandèmia, crisi de preus i guerra d\'Ucraïna', hitos: [['Juny 2018', 'Moció de censura: Pedro Sánchez substitueix Mariano Rajoy'], ['Abr. i nov. 2019', 'Dues eleccions generals en set mesos'], ['Gen. 2020', 'Primer govern de coalició de la democràcia'], ['Març 2020', 'Pandèmia i estat d\'alarma'], ['2021', 'Comencen a arribar els fons europeus de recuperació'], ['Febr. 2022', 'Rússia envaeix Ucraïna; la inflació arriba al 10,8 % al juliol'], ['2022 – 2023', 'El BCE apuja els tipus d\'interès del −0,5 % al 4 %'], ['Jul. 2023', 'Eleccions generals; investidura al novembre'], ['Nov. 2026', 'Eleccions generals; el Govern queda en funcions']] },
    gl: { ctx: 'Pandemia, crise de prezos e guerra de Ucraína', hitos: [['Xuño 2018', 'Moción de censura: Pedro Sánchez substitúe a Mariano Rajoy'], ['Abr. e nov. 2019', 'Dúas eleccións xerais en sete meses'], ['Xan. 2020', 'Primeiro goberno de coalición da democracia'], ['Mar. 2020', 'Pandemia e estado de alarma'], ['2021', 'Comezan a chegar os fondos europeos de recuperación'], ['Feb. 2022', 'Rusia invade Ucraína; a inflación chega ao 10,8 % en xullo'], ['2022 – 2023', 'O BCE sobe os tipos de xuro do −0,5 % ao 4 %'], ['Xul. 2023', 'Eleccións xerais; investidura en novembro'], ['Nov. 2026', 'Eleccións xerais; o Goberno queda en funcións']] },
    eu: { ctx: 'Pandemia, prezioen krisia eta Ukrainako gerra', hitos: [['2018 eka.', 'Zentsura mozioa: Pedro Sánchezek Mariano Rajoy ordezkatzen du'], ['2019 api. eta aza.', 'Bi hauteskunde orokor zazpi hilabetean'], ['2020 urt.', 'Demokraziako lehen koalizio-gobernua'], ['2020 mar.', 'Pandemia eta alarma egoera'], ['2021', 'Suspertzeko Europako funtsak iristen hasten dira'], ['2022 ots.', 'Errusiak Ukraina inbaditzen du; inflazioa % 10,8ra iristen da uztailean'], ['2022 – 2023', 'EBZk interes-tasak % −0,5etik % 4ra igotzen ditu'], ['2023 uzt.', 'Hauteskunde orokorrak; inbestidura azaroan'], ['2026 aza.', 'Hauteskunde orokorrak; Gobernua jardunean geratzen da']] },
  },
  rajoy: {
    en: { ctx: 'Euro crisis, bank bailout and recovery', hitos: [['Dec 2011', 'Takes office after the election of 20 November'], ['Feb 2012', 'Labour reform'], ['Jun 2012', 'Spain asks for European help to clean up its banks'], ['Jul 2012', 'The risk premium tops 600 points; the ECB announces it will do “whatever it takes” for the euro'], ['Sep 2012', 'Standard VAT rises from 18% to 21%'], ['Jun 2014', 'Juan Carlos I abdicates and Felipe VI is proclaimed king'], ['Dec 2015 and Jun 2016', 'Two general elections and ten months of caretaker Government'], ['Oct 2017', 'Referendum of 1 October in Catalonia and application of Article 155'], ['Jun 2018', 'Congress passes the no-confidence motion']] },
    ca: { ctx: 'Crisi de l\'euro, rescat bancari i recuperació', hitos: [['Des. 2011', 'Pren possessió després de les eleccions del 20 de novembre'], ['Febr. 2012', 'Reforma laboral'], ['Juny 2012', 'Espanya demana ajuda europea per sanejar la banca'], ['Jul. 2012', 'La prima de risc supera els 600 punts; el BCE anuncia que farà «el que calgui» per l\'euro'], ['Set. 2012', 'L\'IVA general puja del 18 % al 21 %'], ['Juny 2014', 'Abdica Joan Carles I i és proclamat Felip VI'], ['Des. 2015 i juny 2016', 'Dues eleccions generals i deu mesos de govern en funcions'], ['Oct. 2017', 'Referèndum de l\'1 d\'octubre a Catalunya i aplicació de l\'article 155'], ['Juny 2018', 'El Congrés aprova la moció de censura']] },
    gl: { ctx: 'Crise do euro, rescate bancario e recuperación', hitos: [['Dec. 2011', 'Toma posesión tras as eleccións do 20 de novembro'], ['Feb. 2012', 'Reforma laboral'], ['Xuño 2012', 'España pide axuda europea para sanear a banca'], ['Xul. 2012', 'A prima de risco supera os 600 puntos; o BCE anuncia que fará «o que faga falta» polo euro'], ['Set. 2012', 'O IVE xeral sobe do 18 % ao 21 %'], ['Xuño 2014', 'Abdica Xoán Carlos I e é proclamado Filipe VI'], ['Dec. 2015 e xuño 2016', 'Dúas eleccións xerais e dez meses de goberno en funcións'], ['Out. 2017', 'Referendo do 1 de outubro en Cataluña e aplicación do artigo 155'], ['Xuño 2018', 'O Congreso aproba a moción de censura']] },
    eu: { ctx: 'Euroaren krisia, banku-erreskatea eta suspertzea', hitos: [['2011 abe.', 'Kargua hartzen du azaroaren 20ko hauteskundeen ondoren'], ['2012 ots.', 'Lan erreforma'], ['2012 eka.', 'Espainiak Europako laguntza eskatzen du bankuak saneatzeko'], ['2012 uzt.', 'Arrisku-primak 600 puntuak gainditzen ditu; EBZk iragartzen du euroaren alde «behar dena» egingo duela'], ['2012 ira.', 'BEZ orokorra % 18tik % 21era igotzen da'], ['2014 eka.', 'Juan Carlos I.ak abdikatzen du eta Felipe VI.a errege aldarrikatzen dute'], ['2015 abe. eta 2016 eka.', 'Bi hauteskunde orokor eta hamar hilabete gobernua jardunean'], ['2017 urr.', 'Urriaren 1eko erreferenduma Katalunian eta 155. artikuluaren aplikazioa'], ['2018 eka.', 'Kongresuak zentsura mozioa onartzen du']] },
  },
  zapatero: {
    en: { ctx: 'Housing bubble and the 2008 financial crisis', hitos: [['Apr 2004', 'Takes office after the election of 14 March, three days after the 11-M bombings'], ['May 2004', 'Spanish troops return from Iraq'], ['Jul 2005', 'Same-sex marriage law'], ['Dec 2006', 'Dependency law'], ['Mar 2008', 'General election'], ['Sep 2008', 'Collapse of Lehman Brothers and global financial crisis'], ['May 2010', 'Austerity plan: public employees\' pay is cut and pensions are frozen'], ['Sep 2011', 'Reform of Article 135 of the Constitution on the deficit'], ['Oct 2011', 'ETA announces the definitive end of violence']] },
    ca: { ctx: 'Bombolla immobiliària i crisi financera de 2008', hitos: [['Abr. 2004', 'Pren possessió després de les eleccions del 14 de març, tres dies després dels atemptats de l\'11-M'], ['Maig 2004', 'Tornen les tropes espanyoles de l\'Iraq'], ['Jul. 2005', 'Llei del matrimoni entre persones del mateix sexe'], ['Des. 2006', 'Llei de dependència'], ['Març 2008', 'Eleccions generals'], ['Set. 2008', 'Fallida de Lehman Brothers i crisi financera mundial'], ['Maig 2010', 'Pla d\'ajust: baixa el sou dels empleats públics i es congelen les pensions'], ['Set. 2011', 'Reforma de l\'article 135 de la Constitució sobre el dèficit'], ['Oct. 2011', 'ETA anuncia el cessament definitiu de la violència']] },
    gl: { ctx: 'Burbulla inmobiliaria e crise financeira de 2008', hitos: [['Abr. 2004', 'Toma posesión tras as eleccións do 14 de marzo, tres días despois dos atentados do 11-M'], ['Maio 2004', 'Volven as tropas españolas de Iraq'], ['Xul. 2005', 'Lei do matrimonio entre persoas do mesmo sexo'], ['Dec. 2006', 'Lei de dependencia'], ['Mar. 2008', 'Eleccións xerais'], ['Set. 2008', 'Quebra de Lehman Brothers e crise financeira mundial'], ['Maio 2010', 'Plan de axuste: baixa o soldo dos empregados públicos e conxélanse as pensións'], ['Set. 2011', 'Reforma do artigo 135 da Constitución sobre o déficit'], ['Out. 2011', 'ETA anuncia o cesamento definitivo da violencia']] },
    eu: { ctx: 'Higiezinen burbuila eta 2008ko finantza krisia', hitos: [['2004 api.', 'Kargua hartzen du martxoaren 14ko hauteskundeen ondoren, M-11ko atentatuetatik hiru egunera'], ['2004 mai.', 'Espainiako tropak Iraketik itzultzen dira'], ['2005 uzt.', 'Sexu bereko pertsonen arteko ezkontzaren legea'], ['2006 abe.', 'Mendekotasun legea'], ['2008 mar.', 'Hauteskunde orokorrak'], ['2008 ira.', 'Lehman Brothersen porrota eta munduko finantza krisia'], ['2010 mai.', 'Doikuntza plana: enplegatu publikoen soldata jaisten da eta pentsioak izozten dira'], ['2011 ira.', 'Konstituzioaren 135. artikuluaren erreforma, defizitari buruzkoa'], ['2011 urr.', 'ETAk indarkeriaren behin betiko amaiera iragartzen du']] },
  },
  aznar: {
    en: { ctx: 'Joining the euro and years of expansion', hitos: [['May 1996', 'Takes office after the election of 3 March'], ['May 1998', 'Spain joins the group of countries launching the euro'], ['Jan 1999', 'The euro is born; from then on interest rates are set by the ECB'], ['Mar 2000', 'General election: absolute majority'], ['Dec 2001', 'End of compulsory military service'], ['Jan 2002', 'Euro coins and notes begin to circulate'], ['Jun 2002', 'General strike'], ['Nov 2002', 'Sinking of the oil tanker Prestige'], ['Mar 2003', 'Iraq war'], ['Mar 2004', 'The 11 March bombings in Madrid and, three days later, the general election']] },
    ca: { ctx: 'Entrada a l\'euro i anys d\'expansió', hitos: [['Maig 1996', 'Pren possessió després de les eleccions del 3 de març'], ['Maig 1998', 'Espanya entra en el grup de països que estrenen l\'euro'], ['Gen. 1999', 'Neix l\'euro; des d\'aleshores els tipus d\'interès els fixa el BCE'], ['Març 2000', 'Eleccions generals: majoria absoluta'], ['Des. 2001', 'Fi del servei militar obligatori'], ['Gen. 2002', 'Comencen a circular les monedes i els bitllets d\'euro'], ['Juny 2002', 'Vaga general'], ['Nov. 2002', 'Naufragi del petrolier Prestige'], ['Març 2003', 'Guerra de l\'Iraq'], ['Març 2004', 'Atemptats de l\'11 de març a Madrid i, tres dies després, eleccions generals']] },
    gl: { ctx: 'Entrada no euro e anos de expansión', hitos: [['Maio 1996', 'Toma posesión tras as eleccións do 3 de marzo'], ['Maio 1998', 'España entra no grupo de países que estrean o euro'], ['Xan. 1999', 'Nace o euro; os tipos de xuro fíxaos desde entón o BCE'], ['Mar. 2000', 'Eleccións xerais: maioría absoluta'], ['Dec. 2001', 'Fin do servizo militar obrigatorio'], ['Xan. 2002', 'Comezan a circular as moedas e os billetes de euro'], ['Xuño 2002', 'Folga xeral'], ['Nov. 2002', 'Afundimento do petroleiro Prestige'], ['Mar. 2003', 'Guerra de Iraq'], ['Mar. 2004', 'Atentados do 11 de marzo en Madrid e, tres días despois, eleccións xerais']] },
    eu: { ctx: 'Eurora sartzea eta hedapen urteak', hitos: [['1996 mai.', 'Kargua hartzen du martxoaren 3ko hauteskundeen ondoren'], ['1998 mai.', 'Espainia euroa estreinatzen duten herrialdeen taldean sartzen da'], ['1999 urt.', 'Euroa jaiotzen da; harrezkero EBZk finkatzen ditu interes-tasak'], ['2000 mar.', 'Hauteskunde orokorrak: gehiengo osoa'], ['2001 abe.', 'Derrigorrezko soldaduskaren amaiera'], ['2002 urt.', 'Euroko txanponak eta billeteak zirkulatzen hasten dira'], ['2002 eka.', 'Greba orokorra'], ['2002 aza.', 'Prestige petroliontziaren hondoratzea'], ['2003 mar.', 'Irakeko gerra'], ['2004 mar.', 'Martxoaren 11ko atentatuak Madrilen eta, hiru egun geroago, hauteskunde orokorrak']] },
  },
};

/** Sucesos de las gráficas (SUCESOS), por su texto en castellano. */
export const SUCESOS_L: Record<string, Cuatro> = {
  'Nace el euro': ['The euro is born', 'Neix l\'euro', 'Nace o euro', 'Euroa jaiotzen da'],
  'Crisis financiera': ['Financial crisis', 'Crisi financera', 'Crise financeira', 'Finantza krisia'],
  'Rescate bancario': ['Bank bailout', 'Rescat bancari', 'Rescate bancario', 'Banku-erreskatea'],
  'Pandemia': ['Pandemic', 'Pandèmia', 'Pandemia', 'Pandemia'],
  'Guerra de Ucrania y crisis de precios': ['War in Ukraine and price crisis', 'Guerra d\'Ucraïna i crisi de preus', 'Guerra de Ucraína e crise de prezos', 'Ukrainako gerra eta prezioen krisia'],
};

/** Filas de la tabla que compara los mandatos (TABLA_MANDATOS), por indicador. */
export const TABLA_L: Record<string, Cuatro> = {
  'tasa-paro': ['Unemployment rate', 'Taxa d\'atur', 'Taxa de paro', 'Langabezia-tasa'],
  'afiliados-ss-ultimo-dia': ['Social Security registrations', 'Afiliats a la Seguretat Social', 'Afiliados á Seguridade Social', 'Gizarte Segurantzako afiliatuak'],
  'pib-variacion-anual': ['Average GDP growth', 'Creixement mitjà del PIB', 'Crecemento medio do PIB', 'BPGren batez besteko hazkundea'],
  'ipc-general': ['Average inflation', 'Inflació mitjana', 'Inflación media', 'Batez besteko inflazioa'],
  'deuda-pib': ['Public debt, % of GDP', 'Deute públic, % del PIB', 'Débeda pública, % do PIB', 'Zor publikoa, BPGren %'],
  'deficit-pib': ['Public deficit, % of GDP', 'Dèficit públic, % del PIB', 'Déficit público, % do PIB', 'Defizit publikoa, BPGren %'],
  'salario-minimo': ['Minimum wage, after inflation', 'Salari mínim, descomptant preus', 'Salario mínimo, descontando prezos', 'Gutxieneko soldata, prezioak kenduta'],
  'pension-media': ['Average pension, after inflation', 'Pensió mitjana, descomptant preus', 'Pensión media, descontando prezos', 'Batez besteko pentsioa, prezioak kenduta'],
  'precio-vivienda-m2': ['House prices, after inflation', 'Preu de l\'habitatge, descomptant preus', 'Prezo da vivenda, descontando prezos', 'Etxebizitzaren prezioa, prezioak kenduta'],
  'prima-riesgo': ['Risk premium, basis points', 'Prima de risc, punts bàsics', 'Prima de risco, puntos básicos', 'Arrisku-prima, oinarrizko puntuak'],
};

/** Crédito de las fotos. */
export const CREDITO_MONCLOA: Cuatro = ['La Moncloa (Ministry of the Presidency)', 'La Moncloa (Ministeri de la Presidència)', 'A Moncloa (Ministerio da Presidencia)', 'Moncloa (Lehendakaritza Ministerioa)'];
