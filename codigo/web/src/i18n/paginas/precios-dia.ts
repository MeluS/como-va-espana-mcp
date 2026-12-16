// /mercados/del-dia/ («Precios y mercados del día») en castellano, inglés, catalán, gallego y euskera. La página es una
// sola: src/components/mercados/PreciosDelDia.astro. Los textos de los datos (grupos, nombres cortos, avisos) van aquí
// por el id del indicador o por su texto en castellano en src/lib/precios-del-dia.ts: la prueba de traducciones falla si
// se añade uno sin traducir.
import type { Idioma } from '../unidades';
import { RUTAS_SECCION } from '../paginas-seccion';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_PRECIOS_DIA: Cuatro = ['today', 'del-dia', 'do-dia', 'gaurkoak'];
export const preciosDiaHref = (l: Idioma | 'es') => (l === 'es' ? '/mercados/del-dia/' : `/${l}/${RUTAS_SECCION.mercados[K[l]]}/${RUTA_PRECIOS_DIA[K[l]]}/`);

export type TextosPreciosDia = {
  title: string; description: string; f0: string; bolsa: string; precios: string; lead: string;
  /** Leyenda de colores: verde y su texto, rojo y su texto, gris y su texto. */
  leyenda: [string, string, string, string, string, string];
  grupos: Record<string, string>; corto: Record<string, { n: string; nota?: string }>; sinDiario: Record<string, string>;
  etiquetas: Record<string, string>; sinCambio: string; cent: string; puntos: string; sube: string; baja: string;
  enUnAno: string; desde: string; desdeParen: string; tresMeses: string; dosAnos: string;
  fuente: string; diaria: string; mensual: string; rangoT: string; minimo: string; maximo: string; fichaCompleta: string;
  deposito: string; ultimoDato: string; haceAno: string; refAnterior: string; diferencia: string;
  provH: string; provNota: string; provTodas: string;
  ueH: string; espana: string; semana: string; mediaUe: string; ueNota: string; serieSemanal: string;
  crudoH: string; brentLitro: string; brentDetalle: string; crudoNota: string;
  mesH: string; mediaDe: string; diasDato: string; oficial: string; usanBancos: string; mesNota: string; euriborMensual: string;
  hipH: string; conUltimo: string; conAno: string; conRef: string; alMes: string; hipNota: string; calculaTuya: string;
  pie: string; comoSeHace: string; graficaNota: string;
  /** El último dato es un máximo o un mínimo: «Máximo desde marzo de 2008». */
  maximo1: string; minimo1: string; recordDesde: string; recordToda: string; recordCompartido: string;
};

const ES: TextosPreciosDia = {
  title: 'Precios y mercados del día',
  description: 'Gasolina, gasóleo, luz, euríbor, tipos, euro-dólar, petróleo Brent, oro e IBEX 35 con su último dato, cuánto ha cambiado y su evolución. {f0} Cada cifra con su fecha y su fuente oficial.',
  f0: '{n}: {v} {u} ({p}).', bolsa: 'Bolsa y mercados', precios: 'Precios',
  lead: 'Lo que cuesta llenar el depósito, el precio de la luz, el euríbor, el petróleo, el oro y la bolsa, con su evolución. Cada cifra con su fecha y su fuente. Toca una ficha para ver su gráfica y el detalle.',
  leyenda: ['▲▼ verde', ': va a mejor para el bolsillo o los ahorros · ', '▲▼ rojo', ': va a peor · ', 'gris', ': ni mejor ni peor (el euro-dólar, el oro, el tipo del BCE). La flecha dice si sube o baja.'],
  grupos: {}, corto: {}, sinDiario: {}, etiquetas: {},
  sinCambio: 'sin cambio', cent: 'cént.', puntos: 'puntos', sube: 'Sube {x} {u}', baja: 'Baja {x} {u}',
  enUnAno: 'en un año', desde: 'desde {p}', desdeParen: '(desde {p})', tresMeses: '3 meses', dosAnos: '2 años',
  fuente: 'Fuente:', diaria: 'Un dato por día con mercado.', mensual: 'Un dato por mes.', rangoT: 'Entre el mínimo y el máximo del último año', minimo: 'Mínimo', maximo: 'Máximo', fichaCompleta: 'Ficha completa: serie entera, CSV, citar y avisos',
  deposito: 'Llenar un depósito de {n} litros', ultimoDato: 'Último dato', haceAno: 'Hace un año', refAnterior: 'Referencia anterior', diferencia: 'Diferencia',
  provH: 'Dónde está más barato y más caro', provNota: 'Las tres provincias más baratas y las tres más caras, media de sus gasolineras.', provTodas: 'Las {n} provincias',
  ueH: 'España frente a la UE', espana: 'España', semana: 'semana del {p}', mediaUe: 'Media de la UE', ueNota: 'Es semanal: por eso no coincide con la cifra del día.', serieSemanal: 'Serie semanal',
  crudoH: 'Lo que pesa el crudo en cada litro', brentLitro: 'Brent en euros por litro', brentDetalle: '{b} $ el barril ({tb}) a {c} $ por euro ({tc})', crudoNota: 'Petróleo sin refinar: un barril son 159 litros. La conversión estima el precio del crudo por litro. El precio en surtidor se mide por separado. Cálculo propio.',
  mesH: 'Media del euríbor y último mes oficial', mediaDe: 'Media de {m} hasta el {d}', diasDato: '{n} días con dato', oficial: '{m} (oficial)', usanBancos: 'el que usan los bancos para revisar las hipotecas', mesNota: 'El dato oficial de un mes es la media de sus días y sale a principios del siguiente.', euriborMensual: 'Euríbor mensual',
  hipH: 'Ejemplo: hipoteca de {c} a {a} años', conUltimo: 'Con el último euríbor publicado + {d} punto', conAno: 'Con el euríbor de hace un año + {d} punto', conRef: 'Con el euríbor de referencia anterior + {d} punto', alMes: '{x}/mes', hipNota: 'Ejemplo de cálculo con cuota constante, no una oferta.', calculaTuya: 'Calcula la tuya',
  pie: 'Datos oficiales o de dominio público: Ministerio para la Transición Ecológica (gasolineras), Red Eléctrica (PVPC), OMIE (mercado mayorista), Banco de España (euríbor y bono), Banco Central Europeo (tipo de depósito y euro-dólar), Administración de Información Energética de EE. UU. (Brent), Banco Mundial (oro) y BME (IBEX 35). Se actualizan cada noche y los datos diarios también por la tarde.', comoSeHace: 'Cómo se hace',
  graficaNota: '',
  maximo1: 'Máximo', minimo1: 'Mínimo', recordDesde: '{x} desde {p}', recordToda: '{x} de toda la serie (desde {a})', recordCompartido: ' · compartido con {p}',
};

export const PRECIOS_DIA_UI: Record<Idioma | 'es', TextosPreciosDia> = {
  es: ES,
  en: {
    title: 'Prices and markets today',
    description: 'Petrol, diesel, electricity, Euribor, interest rates, euro-dollar, Brent crude, gold and the IBEX 35 with their latest figure, how much they have changed and their trend. {f0} Each figure with its date and its official source.',
    f0: '{n}: {v} {u} ({p}).', bolsa: 'Markets', precios: 'Prices',
    lead: 'What it costs to fill the tank, the price of electricity, the Euribor, oil, gold and the stock market, with their trend. Each figure with its date and its source. Tap a card to see its chart and the details.',
    leyenda: ['▲▼ green', ': better for your pocket or your savings · ', '▲▼ red', ': worse · ', 'grey', ': neither better nor worse (the euro-dollar, gold, the ECB rate). The arrow says whether it goes up or down.'],
    grupos: { 'En el surtidor y en casa': 'At the pump and at home', 'Dinero e hipoteca': 'Money and mortgages', 'Materias primas y bolsa': 'Commodities and the stock market' },
    corto: {
      'gasolina-95-estaciones': { n: 'Petrol 95' }, 'gasoleo-a-estaciones': { n: 'Diesel' }, 'precio-luz-pvpc': { n: 'Regulated electricity (PVPC)', nota: 'daily average' },
      'precio-electricidad': { n: 'Wholesale electricity', nota: 'daily average' }, 'euribor-12m-diario': { n: '12-month Euribor' }, 'tipo-bce': { n: 'ECB rate (deposit)' },
      'bono-10-anos-diario': { n: 'Spanish 10-year bond' }, 'euro-dolar': { n: 'Euro-dollar' }, brent: { n: 'Brent crude' }, oro: { n: 'Gold', nota: 'monthly average' }, 'ibex-35': { n: 'IBEX 35', nota: 'monthly close' },
    },
    sinDiario: {
      oro: 'The daily price (LBMA, London) is paid for; the World Bank publishes the monthly average for free.',
      'ibex-35': 'BME, which calculates the index, does not publish the daily closes openly; it does publish the monthly one, a few days later.',
      'gasolina-95-estaciones': 'One figure per day in the last two months; before that, the one for the 1st of each month.',
      'gasoleo-a-estaciones': 'One figure per day in the last two months; before that, the one for the 1st of each month.',
    },
    etiquetas: { 'Último día': 'Last day', 'Último mes': 'Last month', 'Una semana': 'One week', 'Un mes': 'One month', 'Un año': 'One year', 'Tres meses': 'Three months', 'Referencia anterior': 'Previous reference' },
    sinCambio: 'no change', cent: 'cents', puntos: 'points', sube: 'Up {x} {u}', baja: 'Down {x} {u}',
    enUnAno: 'in a year', desde: 'since {p}', desdeParen: '(since {p})', tresMeses: '3 months', dosAnos: '2 years',
    fuente: 'Source:', diaria: 'One figure per trading day.', mensual: 'One figure per month.', rangoT: 'Between the lowest and highest of the last year', minimo: 'Lowest', maximo: 'Highest', fichaCompleta: 'Indicator page: full series and the source',
    deposito: 'Filling a {n}-litre tank', ultimoDato: 'Latest figure', haceAno: 'A year ago', refAnterior: 'Previous reference', diferencia: 'Difference',
    provH: 'Where it is cheapest and most expensive', provNota: 'The three cheapest and the three most expensive provinces, average of their filling stations.', provTodas: 'All {n} provinces (in Spanish)',
    ueH: 'Spain compared with the EU', espana: 'Spain', semana: 'week of {p}', mediaUe: 'EU average', ueNota: 'It is weekly, which is why it does not match the daily figure.', serieSemanal: 'Weekly series',
    crudoH: 'How much crude weighs in each litre', brentLitro: 'Brent in euros per litre', brentDetalle: '${b} a barrel ({tb}) at ${c} per euro ({tc})', crudoNota: 'Unrefined oil: a barrel is 159 litres. The conversion estimates the price of crude per litre. The pump price is measured separately. Our own calculation.',
    mesH: 'Euribor average and latest official month', mediaDe: 'Average for {m} up to {d}', diasDato: '{n} days with data', oficial: '{m} (official)', usanBancos: 'the one banks use to review mortgages', mesNota: 'The official figure for a month is the average of its days and comes out at the start of the next one.', euriborMensual: 'Monthly Euribor',
    hipH: 'Example: a {c} mortgage over {a} years', conUltimo: 'With the latest Euribor published + {d} point', conAno: 'With the Euribor of a year ago + {d} point', conRef: 'With the previous reference Euribor + {d} point', alMes: '{x}/month', hipNota: 'An example calculation with a constant payment, not an offer.', calculaTuya: 'Work out yours',
    pie: 'Official or public-domain data: Ministry for the Ecological Transition (filling stations), Red Eléctrica (PVPC), OMIE (wholesale market), Banco de España (Euribor and bond), European Central Bank (deposit rate and euro-dollar), US Energy Information Administration (Brent), World Bank (gold) and BME (IBEX 35). They are updated every night, and the daily data also in the afternoon.', comoSeHace: 'How this website is made',
    graficaNota: 'The chart shows the last year (the last ten years for a monthly series); the full series is on the indicator page.',
    maximo1: 'Highest', minimo1: 'Lowest', recordDesde: '{x} since {p}', recordToda: '{x} of the whole series (since {a})', recordCompartido: ' · shared with {p}',
  },
  ca: {
    title: 'Preus i mercats del dia',
    description: 'Gasolina, gasoil, llum, euríbor, tipus, euro-dòlar, petroli Brent, or i IBEX 35 amb la darrera dada, quant ha canviat i la seva evolució. {f0} Cada xifra amb la seva data i la seva font oficial.',
    f0: '{n}: {v} {u} ({p}).', bolsa: 'Borsa i mercats', precios: 'Preus',
    lead: 'El que costa omplir el dipòsit, el preu de la llum, l\'euríbor, el petroli, l\'or i la borsa, amb la seva evolució. Cada xifra amb la seva data i la seva font. Toca una fitxa per veure\'n el gràfic i el detall.',
    leyenda: ['▲▼ verd', ': va a millor per a la butxaca o els estalvis · ', '▲▼ vermell', ': va a pitjor · ', 'gris', ': ni millor ni pitjor (l\'euro-dòlar, l\'or, el tipus del BCE). La fletxa diu si puja o baixa.'],
    grupos: { 'En el surtidor y en casa': 'Al sortidor i a casa', 'Dinero e hipoteca': 'Diners i hipoteca', 'Materias primas y bolsa': 'Matèries primeres i borsa' },
    corto: {
      'gasolina-95-estaciones': { n: 'Gasolina 95' }, 'gasoleo-a-estaciones': { n: 'Gasoil A' }, 'precio-luz-pvpc': { n: 'Llum regulada (PVPC)', nota: 'mitjana del dia' },
      'precio-electricidad': { n: 'Llum al mercat majorista', nota: 'mitjana del dia' }, 'euribor-12m-diario': { n: 'Euríbor a 12 mesos' }, 'tipo-bce': { n: 'Tipus del BCE (dipòsit)' },
      'bono-10-anos-diario': { n: 'Bo espanyol a 10 anys' }, 'euro-dolar': { n: 'Euro-dòlar' }, brent: { n: 'Petroli Brent' }, oro: { n: 'Or', nota: 'mitjana mensual' }, 'ibex-35': { n: 'IBEX 35', nota: 'tancament mensual' },
    },
    sinDiario: {
      oro: 'El preu de cada dia (LBMA, Londres) és de pagament; el Banc Mundial publica gratis la mitjana de cada mes.',
      'ibex-35': 'BME, que calcula l\'índex, no publica en obert els tancaments de cada dia; sí el de cada mes, uns dies després.',
      'gasolina-95-estaciones': 'Una dada per dia els dos últims mesos; abans, la del dia 1 de cada mes.',
      'gasoleo-a-estaciones': 'Una dada per dia els dos últims mesos; abans, la del dia 1 de cada mes.',
    },
    etiquetas: { 'Último día': 'Últim dia', 'Último mes': 'Últim mes', 'Una semana': 'Una setmana', 'Un mes': 'Un mes', 'Un año': 'Un any', 'Tres meses': 'Tres mesos', 'Referencia anterior': 'Referència anterior' },
    sinCambio: 'sense canvi', cent: 'cèntims', puntos: 'punts', sube: 'Puja {x} {u}', baja: 'Baixa {x} {u}',
    enUnAno: 'en un any', desde: 'des de {p}', desdeParen: '(des de {p})', tresMeses: '3 mesos', dosAnos: '2 anys',
    fuente: 'Font:', diaria: 'Una dada per dia amb mercat.', mensual: 'Una dada per mes.', rangoT: 'Entre el mínim i el màxim de l\'últim any', minimo: 'Mínim', maximo: 'Màxim', fichaCompleta: 'Fitxa de l\'indicador: sèrie sencera i font',
    deposito: 'Omplir un dipòsit de {n} litres', ultimoDato: 'Darrera dada', haceAno: 'Fa un any', refAnterior: 'Referència anterior', diferencia: 'Diferència',
    provH: 'On és més barat i més car', provNota: 'Les tres províncies més barates i les tres més cares, mitjana de les seves benzineres.', provTodas: 'Les {n} províncies (en castellà)',
    ueH: 'Espanya davant de la UE', espana: 'Espanya', semana: 'setmana del {p}', mediaUe: 'Mitjana de la UE', ueNota: 'És setmanal: per això no coincideix amb la xifra del dia.', serieSemanal: 'Sèrie setmanal',
    crudoH: 'El que pesa el cru en cada litre', brentLitro: 'Brent en euros per litre', brentDetalle: '{b} $ el barril ({tb}) a {c} $ per euro ({tc})', crudoNota: 'Petroli sense refinar: un barril són 159 litres. La conversió estima el preu del cru per litre. El preu al sortidor es mesura per separat. Càlcul propi.',
    mesH: 'Mitjana de l\'euríbor i darrer mes oficial', mediaDe: 'Mitjana de {m} fins al {d}', diasDato: '{n} dies amb dada', oficial: '{m} (oficial)', usanBancos: 'el que fan servir els bancs per revisar les hipoteques', mesNota: 'La dada oficial d\'un mes és la mitjana dels seus dies i surt a principis del següent.', euriborMensual: 'Euríbor mensual',
    hipH: 'Exemple: hipoteca de {c} a {a} anys', conUltimo: 'Amb l\'últim euríbor publicat + {d} punt', conAno: 'Amb l\'euríbor de fa un any + {d} punt', conRef: 'Amb l\'euríbor de referència anterior + {d} punt', alMes: '{x}/mes', hipNota: 'Exemple de càlcul amb quota constant, no una oferta.', calculaTuya: 'Calcula la teva',
    pie: 'Dades oficials o de domini públic: Ministeri per a la Transició Ecològica (benzineres), Red Eléctrica (PVPC), OMIE (mercat majorista), Banc d\'Espanya (euríbor i bo), Banc Central Europeu (tipus de dipòsit i euro-dòlar), Administració d\'Informació Energètica dels EUA (Brent), Banc Mundial (or) i BME (IBEX 35). S\'actualitzen cada nit i les dades diàries també a la tarda.', comoSeHace: 'Com es fa',
    graficaNota: 'El gràfic mostra l\'últim any (els últims deu anys en una sèrie mensual); la sèrie sencera és a la fitxa de l\'indicador.',
    maximo1: 'Màxim', minimo1: 'Mínim', recordDesde: '{x} des de {p}', recordToda: '{x} de tota la sèrie (des del {a})', recordCompartido: ' · compartit amb {p}',
  },
  gl: {
    title: 'Prezos e mercados do día',
    description: 'Gasolina, gasóleo, luz, euríbor, tipos, euro-dólar, petróleo Brent, ouro e IBEX 35 co seu último dato, canto cambiou e a súa evolución. {f0} Cada cifra coa súa data e a súa fonte oficial.',
    f0: '{n}: {v} {u} ({p}).', bolsa: 'Bolsa e mercados', precios: 'Prezos',
    lead: 'O que custa encher o depósito, o prezo da luz, o euríbor, o petróleo, o ouro e a bolsa, coa súa evolución. Cada cifra coa súa data e a súa fonte. Toca unha ficha para ver a súa gráfica e o detalle.',
    leyenda: ['▲▼ verde', ': vai a mellor para o peto ou os aforros · ', '▲▼ vermello', ': vai a peor · ', 'gris', ': nin mellor nin peor (o euro-dólar, o ouro, o tipo do BCE). A frecha di se sobe ou baixa.'],
    grupos: { 'En el surtidor y en casa': 'No surtidor e na casa', 'Dinero e hipoteca': 'Diñeiro e hipoteca', 'Materias primas y bolsa': 'Materias primas e bolsa' },
    corto: {
      'gasolina-95-estaciones': { n: 'Gasolina 95' }, 'gasoleo-a-estaciones': { n: 'Gasóleo A' }, 'precio-luz-pvpc': { n: 'Luz regulada (PVPC)', nota: 'media do día' },
      'precio-electricidad': { n: 'Luz no mercado por xunto', nota: 'media do día' }, 'euribor-12m-diario': { n: 'Euríbor a 12 meses' }, 'tipo-bce': { n: 'Tipo do BCE (depósito)' },
      'bono-10-anos-diario': { n: 'Bono español a 10 anos' }, 'euro-dolar': { n: 'Euro-dólar' }, brent: { n: 'Petróleo Brent' }, oro: { n: 'Ouro', nota: 'media mensual' }, 'ibex-35': { n: 'IBEX 35', nota: 'peche mensual' },
    },
    sinDiario: {
      oro: 'O prezo de cada día (LBMA, Londres) é de pagamento; o Banco Mundial publica de balde a media de cada mes.',
      'ibex-35': 'BME, que calcula o índice, non publica en aberto os peches de cada día; si o de cada mes, uns días despois.',
      'gasolina-95-estaciones': 'Un dato por día nos dous últimos meses; antes, o do día 1 de cada mes.',
      'gasoleo-a-estaciones': 'Un dato por día nos dous últimos meses; antes, o do día 1 de cada mes.',
    },
    etiquetas: { 'Último día': 'Último día', 'Último mes': 'Último mes', 'Una semana': 'Unha semana', 'Un mes': 'Un mes', 'Un año': 'Un ano', 'Tres meses': 'Tres meses', 'Referencia anterior': 'Referencia anterior' },
    sinCambio: 'sen cambio', cent: 'céntimos', puntos: 'puntos', sube: 'Sobe {x} {u}', baja: 'Baixa {x} {u}',
    enUnAno: 'nun ano', desde: 'desde {p}', desdeParen: '(desde {p})', tresMeses: '3 meses', dosAnos: '2 anos',
    fuente: 'Fonte:', diaria: 'Un dato por día con mercado.', mensual: 'Un dato por mes.', rangoT: 'Entre o mínimo e o máximo do último ano', minimo: 'Mínimo', maximo: 'Máximo', fichaCompleta: 'Ficha do indicador: serie enteira e fonte',
    deposito: 'Encher un depósito de {n} litros', ultimoDato: 'Último dato', haceAno: 'Hai un ano', refAnterior: 'Referencia anterior', diferencia: 'Diferenza',
    provH: 'Onde está máis barato e máis caro', provNota: 'As tres provincias máis baratas e as tres máis caras, media das súas gasolineiras.', provTodas: 'As {n} provincias (en castelán)',
    ueH: 'España fronte á UE', espana: 'España', semana: 'semana do {p}', mediaUe: 'Media da UE', ueNota: 'É semanal: por iso non coincide coa cifra do día.', serieSemanal: 'Serie semanal',
    crudoH: 'O que pesa o cru en cada litro', brentLitro: 'Brent en euros por litro', brentDetalle: '{b} $ o barril ({tb}) a {c} $ por euro ({tc})', crudoNota: 'Petróleo sen refinar: un barril son 159 litros. A conversión estima o prezo do cru por litro. O prezo no surtidor mídese por separado. Cálculo propio.',
    mesH: 'Media do euríbor e último mes oficial', mediaDe: 'Media de {m} ata o {d}', diasDato: '{n} días con dato', oficial: '{m} (oficial)', usanBancos: 'o que usan os bancos para revisar as hipotecas', mesNota: 'O dato oficial dun mes é a media dos seus días e sae a principios do seguinte.', euriborMensual: 'Euríbor mensual',
    hipH: 'Exemplo: hipoteca de {c} a {a} anos', conUltimo: 'Co último euríbor publicado + {d} punto', conAno: 'Co euríbor de hai un ano + {d} punto', conRef: 'Co euríbor de referencia anterior + {d} punto', alMes: '{x}/mes', hipNota: 'Exemplo de cálculo con cota constante, non unha oferta.', calculaTuya: 'Calcula a túa',
    pie: 'Datos oficiais ou de dominio público: Ministerio para a Transición Ecolóxica (gasolineiras), Red Eléctrica (PVPC), OMIE (mercado por xunto), Banco de España (euríbor e bono), Banco Central Europeo (tipo de depósito e euro-dólar), Administración de Información Enerxética dos EUA (Brent), Banco Mundial (ouro) e BME (IBEX 35). Actualízanse cada noite e os datos diarios tamén pola tarde.', comoSeHace: 'Como se fai',
    graficaNota: 'A gráfica amosa o último ano (os últimos dez anos nunha serie mensual); a serie enteira está na ficha do indicador.',
    maximo1: 'Máximo', minimo1: 'Mínimo', recordDesde: '{x} desde {p}', recordToda: '{x} de toda a serie (desde {a})', recordCompartido: ' · compartido con {p}',
  },
  eu: {
    title: 'Gaurko prezioak eta merkatuak',
    description: 'Gasolina, gasolioa, argia, euriborra, interes-tasak, euro-dolarra, Brent petrolioa, urrea eta IBEX 35, azken datuarekin, zenbat aldatu diren eta haien bilakaera. {f0} Zifra bakoitza bere datarekin eta iturri ofizialarekin.',
    f0: '{n}: {v} {u} ({p}).', bolsa: 'Burtsa eta merkatuak', precios: 'Prezioak',
    lead: 'Depositua betetzeak zenbat balio duen, argiaren prezioa, euriborra, petrolioa, urrea eta burtsa, haien bilakaerarekin. Zifra bakoitza bere datarekin eta iturriarekin. Ukitu fitxa bat haren grafikoa eta xehetasunak ikusteko.',
    leyenda: ['▲▼ berdea', ': hobera doa poltsikorako edo aurrezkietarako · ', '▲▼ gorria', ': okerrera doa · ', 'grisa', ': ez hobera ez okerrera (euro-dolarra, urrea, EBZren tasa). Geziak esaten du igotzen edo jaisten den.'],
    grupos: { 'En el surtidor y en casa': 'Hornigailuan eta etxean', 'Dinero e hipoteca': 'Dirua eta hipoteka', 'Materias primas y bolsa': 'Lehengaiak eta burtsa' },
    corto: {
      'gasolina-95-estaciones': { n: 'Gasolina 95' }, 'gasoleo-a-estaciones': { n: 'A gasolioa' }, 'precio-luz-pvpc': { n: 'Argi arautua (PVPC)', nota: 'eguneko batez bestekoa' },
      'precio-electricidad': { n: 'Argia handizkako merkatuan', nota: 'eguneko batez bestekoa' }, 'euribor-12m-diario': { n: 'Euriborra 12 hilabetera' }, 'tipo-bce': { n: 'EBZren tasa (gordailua)' },
      'bono-10-anos-diario': { n: 'Espainiako bonua 10 urtera' }, 'euro-dolar': { n: 'Euro-dolarra' }, brent: { n: 'Brent petrolioa' }, oro: { n: 'Urrea', nota: 'hileko batez bestekoa' }, 'ibex-35': { n: 'IBEX 35', nota: 'hileko itxiera' },
    },
    sinDiario: {
      oro: 'Egun bakoitzeko prezioa (LBMA, Londres) ordaindu egin behar da; Munduko Bankuak doan argitaratzen du hil bakoitzeko batez bestekoa.',
      'ibex-35': 'BMEk, indizea kalkulatzen duenak, ez ditu modu irekian argitaratzen egun bakoitzeko itxierak; bai hil bakoitzekoa, egun batzuk geroago.',
      'gasolina-95-estaciones': 'Datu bat egunero azken bi hilabeteetan; lehenago, hil bakoitzeko 1ekoa.',
      'gasoleo-a-estaciones': 'Datu bat egunero azken bi hilabeteetan; lehenago, hil bakoitzeko 1ekoa.',
    },
    etiquetas: { 'Último día': 'Azken eguna', 'Último mes': 'Azken hilabetea', 'Una semana': 'Aste bat', 'Un mes': 'Hilabete bat', 'Un año': 'Urte bat', 'Tres meses': 'Hiru hilabete', 'Referencia anterior': 'Aurreko erreferentzia' },
    sinCambio: 'aldaketarik ez', cent: 'zentimo', puntos: 'puntu', sube: 'Igo da: {x} {u}', baja: 'Jaitsi da: {x} {u}',
    enUnAno: 'urtebetean', desde: 'noiztik: {p}', desdeParen: '(noiztik: {p})', tresMeses: '3 hilabete', dosAnos: '2 urte',
    fuente: 'Iturria:', diaria: 'Datu bat merkatua dagoen egun bakoitzeko.', mensual: 'Datu bat hileko.', rangoT: 'Azken urteko minimoaren eta maximoaren artean', minimo: 'Minimoa', maximo: 'Maximoa', fichaCompleta: 'Adierazlearen fitxa: serie osoa eta iturria',
    deposito: '{n} litroko depositua betetzea', ultimoDato: 'Azken datua', haceAno: 'Duela urtebete', refAnterior: 'Aurreko erreferentzia', diferencia: 'Aldea',
    provH: 'Non den merkeena eta garestiena', provNota: 'Hiru probintzia merkeenak eta hiru garestienak, haien gasolindegien batez bestekoa.', provTodas: 'Probintzia guztiak ({n}, gaztelaniaz)',
    ueH: 'Espainia EBrekin alderatuta', espana: 'Espainia', semana: 'astea: {p}', mediaUe: 'EBko batez bestekoa', ueNota: 'Astekoa da: horregatik ez dator bat eguneko zifrarekin.', serieSemanal: 'Asteko seriea',
    crudoH: 'Gordinak litro bakoitzean duen pisua', brentLitro: 'Brent eurotan litroko', brentDetalle: 'Upela: {b} $ ({tb}); eurokoa: {c} $ ({tc})', crudoNota: 'Findu gabeko petrolioa: upela bat 159 litro da. Bihurketak gordinaren litroko prezioa kalkulatzen du gutxi gorabehera. Hornigailuko prezioa bereiz neurtzen da. Kalkulu propioa.',
    mesH: 'Euriborraren batez bestekoa eta azken hilabete ofiziala', mediaDe: 'Batez bestekoa: {m} ({d} arte)', diasDato: 'Datua duten egunak: {n}', oficial: '{m} (ofiziala)', usanBancos: 'bankuek hipotekak berrikusteko erabiltzen dutena', mesNota: 'Hilabete baten datu ofiziala bere egunen batez bestekoa da, eta hurrengoaren hasieran argitaratzen da.', euriborMensual: 'Hileko euriborra',
    hipH: 'Adibidea: hipoteka, {c}, {a} urtera', conUltimo: 'Argitaratutako azken euriborrarekin + {d} puntu', conAno: 'Duela urtebeteko euriborrarekin + {d} puntu', conRef: 'Aurreko erreferentziako euriborrarekin + {d} puntu', alMes: '{x}/hilean', hipNota: 'Kuota konstanteko kalkulu-adibidea, ez eskaintza bat.', calculaTuya: 'Kalkulatu zurea',
    pie: 'Datu ofizialak edo jabari publikokoak: Trantsizio Ekologikorako Ministerioa (gasolindegiak), Red Eléctrica (PVPC), OMIE (handizkako merkatua), Espainiako Bankua (euriborra eta bonua), Europako Banku Zentrala (gordailu-tasa eta euro-dolarra), AEBko Energia Informazioaren Administrazioa (Brent), Munduko Bankua (urrea) eta BME (IBEX 35). Gauero eguneratzen dira, eta eguneko datuak arratsaldez ere bai.', comoSeHace: 'Nola egiten den',
    graficaNota: 'Grafikoak azken urtea erakusten du (azken hamar urteak hileko serie batean); serie osoa adierazlearen fitxan dago.',
    maximo1: 'Maximoa', minimo1: 'Minimoa', recordDesde: '{x} (aurrekoa: {p})', recordToda: '{x}: serie osoan ({a} urteaz geroztik)', recordCompartido: ' · {p} datuarekin batera',
  },
};
