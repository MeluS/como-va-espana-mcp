// «Juegos de hoy» (/juegos/ y /juego/) en inglés, catalán, gallego y euskera: rutas, nombres de los juegos, textos de cada
// página, los del navegador (van en data-t de la página, como plantillas con {huecos}) y las plantillas con las que
// lib/juego-calculo.ts y lib/juegos-calculo.ts escriben las preguntas en la lengua. Los nombres de los datos, las fuentes,
// las unidades y los lugares salen de /juegos/textos-<lengua>.json (lib/juegos-lengua.ts). Sin importaciones de node:
// lo leen las páginas y la prueba de traducciones.
import type { Idioma } from '../unidades';

type L4 = [string, string, string, string];
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };
const de = <T>(l: Idioma, x: [T, T, T, T]) => x[K[l]];

export const RUTA_JUEGOS: L4 = ['games', 'jocs', 'xogos', 'jokoak'];
export const IDS_JUEGO = ['mas-o-menos', 'ordena', 'provincia', 'grafica', 'afina', 'ano'] as const;
export type IdJuego = (typeof IDS_JUEGO)[number];
export const SLUG_JUEGO: Record<IdJuego, L4> = {
  'mas-o-menos': ['more-or-less', 'mes-o-menys', 'mais-ou-menos', 'gehiago-ala-gutxiago'],
  ordena: ['rank-it', 'ordena', 'ordena', 'ordenatu'],
  provincia: ['mystery-province', 'provincia-misteriosa', 'provincia-misteriosa', 'probintzia-misteriotsua'],
  grafica: ['untitled-chart', 'grafic-sense-titol', 'grafica-sen-titulo', 'izenbururik-gabeko-grafikoa'],
  afina: ['zero-in', 'afina', 'afina', 'doitu'],
  ano: ['which-year', 'quin-any', 'en-que-ano', 'zein-urtetan'],
};
/** La portada de los juegos en la lengua, o un juego. */
export const juegosHref = (l: Idioma, id?: IdJuego) => `/${l}/${RUTA_JUEGOS[K[l]]}/${id ? `${SLUG_JUEGO[id][K[l]]}/` : ''}`;
/** Qué juego (o la portada, '') es una ruta en otra lengua. */
export function rutaJuego(ruta: string): { l: Idioma; id: IdJuego | '' } | null {
  const m = ruta.match(/^\/(en|ca|gl|eu)\/([a-z]+)\/(?:([a-z-]+)\/)?$/);
  if (!m) return null;
  const l = m[1] as Idioma;
  if (m[2] !== RUTA_JUEGOS[K[l]]) return null;
  if (!m[3]) return { l, id: '' };
  const id = IDS_JUEGO.find((j) => SLUG_JUEGO[j][K[l]] === m[3]);
  return id ? { l, id } : null;
}

export const NOMBRE_JUEGO: Record<IdJuego, L4> = {
  'mas-o-menos': ['More or less?', 'Més o menys?', 'Máis ou menos?', 'Gehiago ala gutxiago?'],
  ordena: ['Rank it', 'Ordena', 'Ordena', 'Ordenatu'],
  provincia: ['The mystery province', 'La província misteriosa', 'A provincia misteriosa', 'Probintzia misteriotsua'],
  grafica: ['The untitled chart', 'El gràfic sense títol', 'A gráfica sen título', 'Izenbururik gabeko grafikoa'],
  afina: ['Zero in', 'Afina', 'Afina', 'Doitu'],
  ano: ['Which year?', 'Quin any?', 'En que ano?', 'Zein urtetan?'],
};
export const QUE_JUEGO: Record<IdJuego, L4> = {
  'mas-o-menos': ['Compare figures in five questions.', 'Compara xifres en cinc preguntes.', 'Compara cifras en cinco preguntas.', 'Alderatu zifrak bost galderatan.'],
  ordena: ['Rank five places from most to least.', 'Ordena cinc llocs de més a menys.', 'Ordena cinco lugares de máis a menos.', 'Ordenatu bost leku gehienetik gutxienera.'],
  provincia: ['Find it in six guesses.', 'Troba-la en sis intents.', 'Atópaa en seis intentos.', 'Aurkitu sei saiakeratan.'],
  grafica: ['Recognise the figure from its trend.', 'Reconeix la dada per la seva evolució.', 'Recoñece o dato pola súa evolución.', 'Ezagutu datua bere bilakaeragatik.'],
  afina: ['Estimate the value of a figure.', "Estima el valor d'una dada.", 'Estima o valor dun dato.', 'Estimatu datu baten balioa.'],
  ano: ['Work out the year from three figures.', "Descobreix l'any amb tres xifres.", 'Descobre o ano con tres cifras.', 'Asmatu urtea hiru zifrarekin.'],
};
/** Los rótulos cortos de la barra de los seis juegos. */
export const CORTO_JUEGO: Record<IdJuego, L4> = {
  'mas-o-menos': ['More/less', 'Més o menys', 'Máis ou menos', 'Gehiago/gutxiago'],
  ordena: ['Rank', 'Ordena', 'Ordena', 'Ordenatu'],
  provincia: ['Map', 'Mapa', 'Mapa', 'Mapa'],
  grafica: ['Chart', 'Gràfic', 'Gráfica', 'Grafikoa'],
  afina: ['Zero in', 'Afina', 'Afina', 'Doitu'],
  ano: ['Year', 'Any', 'Ano', 'Urtea'],
};
export const juegosL = (l: Idioma) => IDS_JUEGO.map((id, i) => ({
  id, nombre: de(l, NOMBRE_JUEGO[id]), que: de(l, QUE_JUEGO[id]), corto: de(l, CORTO_JUEGO[id]), min: ['1 min', '1 min', '2 min', '1 min', '30 s', '30 s'][i],
  enlace: juegosHref(l, id),
}));

// ───────────── Lo que llega de los datos (lib/juego.ts y lib/juegos.ts), por su texto en castellano ─────────────

/** Las preguntas de los duelos, con {a} (el lugar que se enseña) y {b} (el que se adivina). */
export const PREGUNTAS_DUELO: Record<string, L4> = {
  '¿Y en {b}: más o menos?': ['And in {b}: more or less?', 'I a {b}: més o menys?', 'E en {b}: máis ou menos?', 'Eta {b}: gehiago ala gutxiago?'],
  '¿Tiene {b} más o menos paro que {a}?': ['Does {b} have more or less unemployment than {a}?', 'Té {b} més o menys atur que {a}?', 'Ten {b} máis ou menos paro ca {a}?', '{b}: langabezia gehiago ala gutxiago, {a} baino?'],
  '¿Es el alquiler anunciado en {b} más o menos caro que en {a}?': ['Is advertised rent in {b} more or less expensive than in {a}?', 'És el lloguer anunciat a {b} més o menys car que a {a}?', 'É o alugamento anunciado en {b} máis ou menos caro ca en {a}?', '{b}: iragarritako alokairua garestiagoa ala merkeagoa da, {a} baino?'],
  '¿Cuesta más o menos alquilar un piso de 80 m² en {b} que en {a}?': ['Does it cost more or less to rent an 80 m² flat in {b} than in {a}?', 'Costa més o menys llogar un pis de 80 m² a {b} que a {a}?', 'Custa máis ou menos alugar un piso de 80 m² en {b} ca en {a}?', '{b}: 80 m²-ko pisu bat alokatzea garestiagoa ala merkeagoa da, {a} baino?'],
  '¿Tiene {b} más o menos renta media por persona que {a}?': ['Does {b} have a higher or lower average income per person than {a}?', 'Té {b} més o menys renda mitjana per persona que {a}?', 'Ten {b} máis ou menos renda media por persoa ca {a}?', '{b}: pertsonako batez besteko errenta handiagoa ala txikiagoa, {a} baino?'],
  '¿Tienen los hogares de {b} más o menos renta media que los de {a}?': ['Do households in {b} have a higher or lower average income than those in {a}?', 'Tenen les llars de {b} més o menys renda mitjana que les de {a}?', 'Teñen os fogares de {b} máis ou menos renda media cós de {a}?', '{b}: etxeen batez besteko errenta handiagoa ala txikiagoa, {a} baino?'],
  '¿Hay en {b} más o menos desigualdad de renta que en {a}? (índice de Gini)': ['Is there more or less income inequality in {b} than in {a}? (Gini index)', 'Hi ha a {b} més o menys desigualtat de renda que a {a}? (índex de Gini)', 'Hai en {b} máis ou menos desigualdade de renda ca en {a}? (índice de Gini)', '{b}: errenta-desberdintasun handiagoa ala txikiagoa, {a} baino? (Gini indizea)'],
  '¿Se espera vivir más o menos años al nacer en {b} que en {a}?': ['Is life expectancy at birth higher or lower in {b} than in {a}?', 'S’espera viure més o menys anys en néixer a {b} que a {a}?', 'Espérase vivir máis ou menos anos ao nacer en {b} ca en {a}?', '{b}: jaiotzean urte gehiago ala gutxiago bizitzea espero da, {a} baino?'],
  '¿Es la edad media de {b} más o menos alta que la de {a}?': ['Is the average age in {b} higher or lower than in {a}?', 'És l’edat mitjana de {b} més o menys alta que la de {a}?', 'É a idade media de {b} máis ou menos alta ca a de {a}?', '{b}: batez besteko adina handiagoa ala txikiagoa da, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos personas de 65 años o más que en {a}?': ['Does {b} have a higher or lower share of people aged 65 or over than {a}?', 'Hi ha a {b}, en proporció, més o menys persones de 65 anys o més que a {a}?', 'Hai en {b}, en proporción, máis ou menos persoas de 65 anos ou máis ca en {a}?', '{b}: 65 urteko edo gehiagoko pertsonen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos menores de 16 años que en {a}?': ['Does {b} have a higher or lower share of under-16s than {a}?', 'Hi ha a {b}, en proporció, més o menys menors de 16 anys que a {a}?', 'Hai en {b}, en proporción, máis ou menos menores de 16 anos ca en {a}?', '{b}: 16 urtetik beherakoen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Cuesta más o menos el metro cuadrado de vivienda en {b} que en {a}?': ['Does a square metre of housing cost more or less in {b} than in {a}?', 'Costa més o menys el metre quadrat d’habitatge a {b} que a {a}?', 'Custa máis ou menos o metro cadrado de vivenda en {b} ca en {a}?', '{b}: etxebizitzaren metro koadroa garestiagoa ala merkeagoa da, {a} baino?'],
  '¿Tiene la provincia de {b} más o menos habitantes que la de {a}?': ['Does the province of {b} have more or fewer inhabitants than that of {a}?', 'Té la província de {b} més o menys habitants que la de {a}?', 'Ten a provincia de {b} máis ou menos habitantes ca a de {a}?', '{b} probintzia: biztanle gehiago ala gutxiago, {a} probintzia baino?'],
  '¿Es la pensión media de {b} más o menos alta que la de {a}?': ['Is the average pension in {b} higher or lower than in {a}?', 'És la pensió mitjana de {b} més o menys alta que la de {a}?', 'É a pensión media de {b} máis ou menos alta ca a de {a}?', '{b}: batez besteko pentsioa handiagoa ala txikiagoa da, {a} baino?'],
  '¿Es la pensión media de jubilación de {b} más o menos alta que la de {a}?': ['Is the average retirement pension in {b} higher or lower than in {a}?', 'És la pensió mitjana de jubilació de {b} més o menys alta que la de {a}?', 'É a pensión media de xubilación de {b} máis ou menos alta ca a de {a}?', '{b}: erretiro-pentsioaren batez bestekoa handiagoa ala txikiagoa da, {a} baino?'],
  '¿Tienen en {b} más o menos hogares con fibra óptica disponible que en {a}?': ['Do more or fewer homes have fibre available in {b} than in {a}?', 'Tenen a {b} més o menys llars amb fibra òptica disponible que a {a}?', 'Teñen en {b} máis ou menos fogares con fibra óptica dispoñible ca en {a}?', '{b}: zuntz optikoa eskura duten etxe gehiago ala gutxiago, {a} baino?'],
  '¿Tienen en {b} más o menos hogares con cobertura 5G que en {a}?': ['Do more or fewer homes have 5G coverage in {b} than in {a}?', 'Tenen a {b} més o menys llars amb cobertura 5G que a {a}?', 'Teñen en {b} máis ou menos fogares con cobertura 5G ca en {a}?', '{b}: 5G estaldura duten etxe gehiago ala gutxiago, {a} baino?'],
  '¿Tiene el aire de {b} más o menos partículas finas (PM2,5) que el de {a}?': ['Does the air in {b} have more or fewer fine particles (PM2.5) than in {a}?', 'Té l’aire de {b} més o menys partícules fines (PM2,5) que el de {a}?', 'Ten o aire de {b} máis ou menos partículas finas (PM2,5) ca o de {a}?', '{b}: airean partikula fin (PM2,5) gehiago ala gutxiago, {a} baino?'],
  '¿Se casa la gente en {b} más o menos que en {a}? (bodas por 1.000 habitantes)': ['Do people marry more or less in {b} than in {a}? (weddings per 1,000 inhabitants)', 'Es casa la gent a {b} més o menys que a {a}? (casaments per 1.000 habitants)', 'Casa a xente en {b} máis ou menos ca en {a}? (vodas por 1.000 habitantes)', '{b}: jendea gehiago ala gutxiago ezkontzen da, {a} baino? (ezkontzak 1.000 biztanleko)'],
  '¿Hay en {b} más o menos divorcios por habitante que en {a}?': ['Are there more or fewer divorces per inhabitant in {b} than in {a}?', 'Hi ha a {b} més o menys divorcis per habitant que a {a}?', 'Hai en {b} máis ou menos divorcios por habitante ca en {a}?', '{b}: biztanleko dibortzio gehiago ala gutxiago, {a} baino?'],
  '¿Son las madres de {b} más o menos mayores al tener un hijo que las de {a}?': ['Are mothers in {b} older or younger when they have a child than in {a}?', 'Són les mares de {b} més o menys grans en tenir un fill que les de {a}?', 'Son as nais de {b} máis ou menos maiores ao ter un fillo cás de {a}?', '{b}: amak zaharragoak ala gazteagoak dira seme-alaba bat izatean, {a} baino?'],
  '¿Se casa la gente de {b} por primera vez más o menos tarde que la de {a}?': ['Do people in {b} marry for the first time later or earlier than in {a}?', 'Es casa la gent de {b} per primera vegada més o menys tard que la de {a}?', 'Casa a xente de {b} por primeira vez máis ou menos tarde ca a de {a}?', '{b}: jendea lehen aldiz beranduago ala lehenago ezkontzen da, {a} baino?'],
  '¿Viven más o menos personas por hogar en {b} que en {a}?': ['Do more or fewer people live per household in {b} than in {a}?', 'Viuen més o menys persones per llar a {b} que a {a}?', 'Viven máis ou menos persoas por fogar en {b} ca en {a}?', '{b}: etxeko pertsona gehiago ala gutxiago bizi dira, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos hogares de una sola persona que en {a}?': ['Does {b} have a higher or lower share of one-person households than {a}?', 'Hi ha a {b}, en proporció, més o menys llars d’una sola persona que a {a}?', 'Hai en {b}, en proporción, máis ou menos fogares dunha soa persoa ca en {a}?', '{b}: pertsona bakarreko etxeen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Está la gasolina 95 más o menos cara en {b} que en {a}?': ['Is 95 petrol more or less expensive in {b} than in {a}?', 'És la gasolina 95 més o menys cara a {b} que a {a}?', 'Está a gasolina 95 máis ou menos cara en {b} ca en {a}?', '{b}: 95 gasolina garestiagoa ala merkeagoa da, {a} baino?'],
  '¿Está el diésel más o menos caro en {b} que en {a}?': ['Is diesel more or less expensive in {b} than in {a}?', 'És el dièsel més o menys car a {b} que a {a}?', 'Está o diésel máis ou menos caro en {b} ca en {a}?', '{b}: diesela garestiagoa ala merkeagoa da, {a} baino?'],
  '¿Hay en {b} más o menos puntos de recarga de coches eléctricos por habitante que en {a}?': ['Are there more or fewer electric car charging points per inhabitant in {b} than in {a}?', 'Hi ha a {b} més o menys punts de recàrrega de cotxes elèctrics per habitant que a {a}?', 'Hai en {b} máis ou menos puntos de recarga de coches eléctricos por habitante ca en {a}?', '{b}: auto elektrikoak kargatzeko puntu gehiago ala gutxiago biztanleko, {a} baino?'],
  '¿Hay en {b} más o menos delitos por habitante que en {a}?': ['Are there more or fewer crimes per inhabitant in {b} than in {a}?', 'Hi ha a {b} més o menys delictes per habitant que a {a}?', 'Hai en {b} máis ou menos delitos por habitante ca en {a}?', '{b}: biztanleko delitu gehiago ala gutxiago, {a} baino?'],
  '¿Están los hoteles de {b} más o menos llenos que los de {a}?': ['Are hotels in {b} more or less full than in {a}?', 'Estan els hotels de {b} més o menys plens que els de {a}?', 'Están os hoteis de {b} máis ou menos cheos cós de {a}?', '{b}: hotelak beteago ala hutsago daude, {a} baino?'],
  '¿Es una noche de hotel en {b} más o menos cara que en {a}?': ['Is a night in a hotel in {b} more or less expensive than in {a}?', 'És una nit d’hotel a {b} més o menys cara que a {a}?', 'É unha noite de hotel en {b} máis ou menos cara ca en {a}?', '{b}: hotel-gau bat garestiagoa ala merkeagoa da, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos personas con nacionalidad extranjera que en {a}?': ['Does {b} have a higher or lower share of foreign nationals than {a}?', 'Hi ha a {b}, en proporció, més o menys persones amb nacionalitat estrangera que a {a}?', 'Hai en {b}, en proporción, máis ou menos persoas con nacionalidade estranxeira ca en {a}?', '{b}: atzerriko nazionalitatea duten pertsonen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos personas nacidas en el extranjero que en {a}?': ['Does {b} have a higher or lower share of people born abroad than {a}?', 'Hi ha a {b}, en proporció, més o menys persones nascudes a l’estranger que a {a}?', 'Hai en {b}, en proporción, máis ou menos persoas nadas no estranxeiro ca en {a}?', '{b}: atzerrian jaiotako pertsonen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Mueren en {b} más o menos personas de cáncer por habitante que en {a}?': ['Do more or fewer people die of cancer per inhabitant in {b} than in {a}?', 'Moren a {b} més o menys persones de càncer per habitant que a {a}?', 'Morren en {b} máis ou menos persoas de cancro por habitante ca en {a}?', '{b}: biztanleko minbiziz hiltzen diren pertsona gehiago ala gutxiago, {a} baino?'],
  '¿Hay en {b} más o menos coches por habitante que en {a}?': ['Are there more or fewer cars per inhabitant in {b} than in {a}?', 'Hi ha a {b} més o menys cotxes per habitant que a {a}?', 'Hai en {b} máis ou menos coches por habitante ca en {a}?', '{b}: biztanleko auto gehiago ala gutxiago, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos vehículos con etiqueta Cero que en {a}?': ['Does {b} have a higher or lower share of vehicles with the Zero emissions label than {a}?', 'Hi ha a {b}, en proporció, més o menys vehicles amb etiqueta Zero que a {a}?', 'Hai en {b}, en proporción, máis ou menos vehículos con etiqueta Cero ca en {a}?', '{b}: Zero etiketa duten ibilgailuen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos coches de 15 años o más que en {a}?': ['Does {b} have a higher or lower share of cars aged 15 or more than {a}?', 'Hi ha a {b}, en proporció, més o menys cotxes de 15 anys o més que a {a}?', 'Hai en {b}, en proporción, máis ou menos coches de 15 anos ou máis ca en {a}?', '{b}: 15 urteko edo gehiagoko autoen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Hay en {b}, en proporción, más o menos viviendas turísticas que en {a}?': ['Does {b} have a higher or lower share of tourist homes than {a}?', 'Hi ha a {b}, en proporció, més o menys habitatges turístics que a {a}?', 'Hai en {b}, en proporción, máis ou menos vivendas turísticas ca en {a}?', '{b}: etxebizitza turistikoen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Deben los ayuntamientos de {b} más o menos por habitante que los de {a}?': ['Do councils in {b} owe more or less per inhabitant than those in {a}?', 'Deuen els ajuntaments de {b} més o menys per habitant que els de {a}?', 'Deben os concellos de {b} máis ou menos por habitante cós de {a}?', '{b}: udalek zor gehiago ala gutxiago dute biztanleko, {a} baino?'],
  '¿Gastan los ayuntamientos de {b} más o menos por habitante que los de {a}?': ['Do councils in {b} spend more or less per inhabitant than those in {a}?', 'Gasten els ajuntaments de {b} més o menys per habitant que els de {a}?', 'Gastan os concellos de {b} máis ou menos por habitante cós de {a}?', '{b}: udalek gehiago ala gutxiago gastatzen dute biztanleko, {a} baino?'],
  '¿Cobran los ayuntamientos de {b} más o menos impuestos y tasas por habitante que los de {a}?': ['Do councils in {b} collect more or less in taxes and fees per inhabitant than those in {a}?', 'Cobren els ajuntaments de {b} més o menys impostos i taxes per habitant que els de {a}?', 'Cobran os concellos de {b} máis ou menos impostos e taxas por habitante cós de {a}?', '{b}: udalek zerga eta tasa gehiago ala gutxiago kobratzen dute biztanleko, {a} baino?'],
  '¿Trabajan en {b} más o menos personas en las administraciones, por habitante, que en {a}?': ['Do more or fewer people work in public administration, per inhabitant, in {b} than in {a}?', 'Treballen a {b} més o menys persones a les administracions, per habitant, que a {a}?', 'Traballan en {b} máis ou menos persoas nas administracións, por habitante, ca en {a}?', '{b}: administrazioetan biztanleko pertsona gehiago ala gutxiago lan egiten du, {a} baino?'],
  '¿Hay en {b} más o menos bajas laborales nuevas por trabajador que en {a}?': ['Are there more or fewer new sick leaves per worker in {b} than in {a}?', 'Hi ha a {b} més o menys baixes laborals noves per treballador que a {a}?', 'Hai en {b} máis ou menos baixas laborais novas por traballador ca en {a}?', '{b}: langileko lan-baja berri gehiago ala gutxiago, {a} baino?'],
  '¿Hay en {b} más o menos accidentes de trabajo por trabajador que en {a}?': ['Are there more or fewer workplace accidents per worker in {b} than in {a}?', 'Hi ha a {b} més o menys accidents de treball per treballador que a {a}?', 'Hai en {b} máis ou menos accidentes de traballo por traballador ca en {a}?', '{b}: langileko lan-istripu gehiago ala gutxiago, {a} baino?'],
  '¿Acaban la ESO en {b} más o menos jóvenes, en proporción, que en {a}?': ['Do more or fewer young people, in proportion, finish lower secondary school (ESO) in {b} than in {a}?', 'Acaben l’ESO a {b} més o menys joves, en proporció, que a {a}?', 'Rematan a ESO en {b} máis ou menos mozos, en proporción, ca en {a}?', '{b}: DBH amaitzen duten gazteen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Viven en {b} más o menos mayores en una residencia, en proporción, que en {a}?': ['Do more or fewer older people, in proportion, live in a care home in {b} than in {a}?', 'Viuen a {b} més o menys persones grans en una residència, en proporció, que a {a}?', 'Viven en {b} máis ou menos maiores nunha residencia, en proporción, ca en {a}?', '{b}: egoitza batean bizi diren adinekoen proportzioa handiagoa ala txikiagoa, {a} baino?'],
  '¿Se cobra en {b} un salario medio más o menos alto que en {a}?': ['Is the average salary in {b} higher or lower than in {a}?', 'Es cobra a {b} un salari mitjà més o menys alt que a {a}?', 'Cóbrase en {b} un salario medio máis ou menos alto ca en {a}?', '{b}: batez besteko soldata handiagoa ala txikiagoa da, {a} baino?'],
};

/** Nombres propios del juego (no los del catálogo) y las coletillas de Fotocasa. */
export const NOMBRES_JUEGO: Record<string, L4> = {
  'Alquiler anunciado': ['Advertised rent', 'Lloguer anunciat', 'Alugamento anunciado', 'Iragarritako alokairua'],
  'Alquiler anunciado de un piso de 80 m²': ['Advertised rent of an 80 m² flat', 'Lloguer anunciat d’un pis de 80 m²', 'Alugamento anunciado dun piso de 80 m²', '80 m²-ko pisu baten iragarritako alokairua'],
  'Habitantes de España': ['Inhabitants of Spain', 'Habitants d’Espanya', 'Habitantes de España', 'Espainiako biztanleak'],
  'Alquiler anunciado en España': ['Advertised rent in Spain', 'Lloguer anunciat a Espanya', 'Alugamento anunciado en España', 'Iragarritako alokairua Espainian'],
  'Afiliados a la Seguridad Social': ['Social Security registrations', 'Afiliats a la Seguretat Social', 'Afiliados á Seguridade Social', 'Gizarte Segurantzako afiliatuak'],
  'Autónomos afiliados a la Seguridad Social': ['Self-employed registered with Social Security', 'Autònoms afiliats a la Seguretat Social', 'Autónomos afiliados á Seguridade Social', 'Gizarte Segurantzan afiliatutako autonomoak'],
};
export const EN_PCT_PIB: L4 = ['(% of GDP)', '(en % del PIB)', '(en % do PIB)', '(BPGaren %)'];
export const TEXTOS_FOTOCASA: Record<string, L4> = {
  ', según el Índice Inmobiliario Fotocasa': [', according to the Fotocasa Real Estate Index', ', segons l’Índex Immobiliari Fotocasa', ', segundo o Índice Inmobiliario Fotocasa', ', Fotocasa Higiezinen Indizearen arabera'],
  'Precios de anuncios, según el Índice Inmobiliario Fotocasa (no es un dato oficial).': ['Advertised prices, according to the Fotocasa Real Estate Index (not official data).', 'Preus d’anuncis, segons l’Índex Immobiliari Fotocasa (no és una dada oficial).', 'Prezos de anuncios, segundo o Índice Inmobiliario Fotocasa (non é un dato oficial).', 'Iragarkien prezioak, Fotocasa Higiezinen Indizearen arabera (ez da datu ofiziala).'],
};
/** Los temas de «La gráfica sin título» (lib/juegos.ts, GRUPOS). */
export const GRUPOS_JUEGO: Record<string, L4> = {
  empleo: ['employment', 'ocupació', 'emprego', 'enplegua'],
  economía: ['the economy', 'economia', 'economía', 'ekonomia'],
  precios: ['prices', 'preus', 'prezos', 'prezioak'],
  'cuentas públicas': ['public finances', 'comptes públics', 'contas públicas', 'kontu publikoak'],
  vivienda: ['housing', 'habitatge', 'vivenda', 'etxebizitza'],
  'mercados y banca': ['markets and banking', 'mercats i banca', 'mercados e banca', 'merkatuak eta banka'],
  población: ['population', 'població', 'poboación', 'biztanleria'],
  infraestructuras: ['infrastructure', 'infraestructures', 'infraestruturas', 'azpiegiturak'],
  'servicios públicos': ['public services', 'serveis públics', 'servizos públicos', 'zerbitzu publikoak'],
  desigualdad: ['inequality', 'desigualtat', 'desigualdade', 'desberdintasuna'],
  'energía y clima': ['energy and climate', 'energia i clima', 'enerxía e clima', 'energia eta klima'],
  'empresas y hogares': ['businesses and households', 'empreses i llars', 'empresas e fogares', 'enpresak eta etxeak'],
};

// ───────────── Plantillas de las preguntas (lib/juego-calculo.ts y lib/juegos-calculo.ts) ─────────────

export type CalcJuegos = {
  mas: string; menos: string; masDe: string; menosDe: string; subido: string; bajado: string;
  /** «{nombre} en {lugar}: {cifra} ({per}).» */
  contextoDuelo: string;
  /** «Más: {b}, {tb}, frente a {ta} en {a} ({per}).» */
  solucionDuelo: string;
  /** «{nombre}, {per}: {cifra}.» */
  contextoAntes: string;
  /** «{nombre} en España.» */
  enEspana: string;
  preguntaUmbral: string; solucionUmbral: string;
  preguntaTendencia: string; solucionTendencia: string;
  enAnos: [string, string, string]; antes: [string, string, string];
  compartirMasMenos: string;
  ordenaPregunta: string;
  masAlta: string; nMasAlta: string; masBaja: string; nMasBaja: string;
  ciudadAfrica: string; unaProvincia: string; estaEn: string;
  es: string; noEs: string; noEsKm: string;
  rumbos: [string, string, string, string, string, string, string, string];
  pistaAnos: string; pistaMide: string; pistaMax: string; pistaGrupo: string;
  mideEn: string; midePct: string; mideEur: string; mideIndice: string; mideUe: string;
  solucionGrafica: string;
  ultimoDato: string; datoAnterior: string; enLugar: string; espana: string;
  compartirJuegos: string;
};

export const CALC_JUEGOS: Record<Idioma, CalcJuegos> = {
  en: {
    mas: 'More', menos: 'Less', masDe: 'More than {c}', menosDe: 'Less than {c}', subido: 'It has gone up', bajado: 'It has gone down',
    contextoDuelo: '{nombre} in {lugar}: {cifra} ({per}).', solucionDuelo: '{r}: {b}, {tb}, against {ta} in {a}{s} ({per}).',
    contextoAntes: '{nombre}, {per}: {cifra}.', enEspana: '{nombre} in Spain.',
    preguntaUmbral: 'And in the latest figure ({per}): more or less than {c}?', solucionUmbral: '{r}: {cifra} ({per}).',
    preguntaTendencia: 'Has it gone up or down {plazo}, to {per}?', solucionTendencia: '{r}: {cifra} ({per}), against {antes} {hace}.',
    enAnos: ['in a year', 'in five years', 'in ten years'], antes: ['a year earlier', 'five years earlier', 'ten years earlier'],
    compartirMasMenos: 'More or less? No. {n} · {a}/{t}',
    ordenaPregunta: '{nombre} ({unidad}). Rank from most to least.',
    masAlta: 'It is the highest of {t}', nMasAlta: 'It is the {n} highest of {t}', masBaja: 'It is the lowest of {t}', nMasBaja: 'It is the {n} lowest of {t}',
    ciudadAfrica: 'It is an autonomous city in North Africa.', unaProvincia: 'It is a single-province region: {cc}.', estaEn: 'It is in {cc}.',
    es: 'It is {n}!', noEs: 'It is not {n}.', noEsKm: 'It is not {n}: it is {km} km away, to the {hacia}.',
    rumbos: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'],
    pistaAnos: 'It runs from {a0} to {a1}, {n} annual observations.', pistaMide: 'It is measured {medida}.', pistaMax: 'Its highest value was in {y}: {cifra}.', pistaGrupo: 'It is a figure about {grupo}.',
    mideEn: 'in {u}', midePct: 'as a percentage', mideEur: 'in euros', mideIndice: 'as an index', mideUe: 'as an index, with the EU = 100',
    solucionGrafica: '{nombre}: {cifra} in the latest figure ({per}), according to {fuente}.',
    ultimoDato: 'Latest figure ({per}): {cifra}.', datoAnterior: 'Earlier figure ({per}): {cifra}.', enLugar: '{lugar}: {cifra}.', espana: 'Spain',
    compartirJuegos: 'How is Spain doing? · Games No. {n} · {p} points',
  },
  ca: {
    mas: 'Més', menos: 'Menys', masDe: 'Més de {c}', menosDe: 'Menys de {c}', subido: 'Ha pujat', bajado: 'Ha baixat',
    contextoDuelo: '{nombre} a {lugar}: {cifra} ({per}).', solucionDuelo: '{r}: {b}, {tb}, davant de {ta} a {a}{s} ({per}).',
    contextoAntes: '{nombre}, {per}: {cifra}.', enEspana: '{nombre} a Espanya.',
    preguntaUmbral: 'I en l’última dada ({per}): més o menys de {c}?', solucionUmbral: '{r}: {cifra} ({per}).',
    preguntaTendencia: 'Ha pujat o ha baixat {plazo}, fins a {per}?', solucionTendencia: '{r}: {cifra} ({per}), davant de {antes} {hace}.',
    enAnos: ['en un any', 'en cinc anys', 'en deu anys'], antes: ['un any abans', 'cinc anys abans', 'deu anys abans'],
    compartirMasMenos: 'Més o menys? Núm. {n} · {a}/{t}',
    ordenaPregunta: '{nombre} ({unidad}). Ordena de més a menys.',
    masAlta: 'És la més alta de {t}', nMasAlta: 'És la {n} més alta de {t}', masBaja: 'És la més baixa de {t}', nMasBaja: 'És la {n} més baixa de {t}',
    ciudadAfrica: 'És una ciutat autònoma del nord d’Àfrica.', unaProvincia: 'És una comunitat autònoma d’una sola província: {cc}.', estaEn: 'És a {cc}.',
    es: 'És {n}!', noEs: 'No és {n}.', noEsKm: 'No és {n}: és a {km} km, cap al {hacia}.',
    rumbos: ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-oest', 'oest', 'nord-oest'],
    pistaAnos: 'Va de {a0} a {a1}, {n} observacions anuals.', pistaMide: 'Es mesura {medida}.', pistaMax: 'El valor més alt va ser el {y}: {cifra}.', pistaGrupo: 'És una dada de {grupo}.',
    mideEn: 'en {u}', midePct: 'en percentatge', mideEur: 'en euros', mideIndice: 'com a índex', mideUe: 'com a índex, amb la UE = 100',
    solucionGrafica: '{nombre}: {cifra} en l’última dada ({per}), segons {fuente}.',
    ultimoDato: 'Última dada ({per}): {cifra}.', datoAnterior: 'Dada anterior ({per}): {cifra}.', enLugar: '{lugar}: {cifra}.', espana: 'Espanya',
    compartirJuegos: 'Com va Espanya? · Jocs núm. {n} · {p} punts',
  },
  gl: {
    mas: 'Máis', menos: 'Menos', masDe: 'Máis de {c}', menosDe: 'Menos de {c}', subido: 'Subiu', bajado: 'Baixou',
    contextoDuelo: '{nombre} en {lugar}: {cifra} ({per}).', solucionDuelo: '{r}: {b}, {tb}, fronte a {ta} en {a}{s} ({per}).',
    contextoAntes: '{nombre}, {per}: {cifra}.', enEspana: '{nombre} en España.',
    preguntaUmbral: 'E no último dato ({per}): máis ou menos de {c}?', solucionUmbral: '{r}: {cifra} ({per}).',
    preguntaTendencia: 'Subiu ou baixou {plazo}, ata {per}?', solucionTendencia: '{r}: {cifra} ({per}), fronte a {antes} {hace}.',
    enAnos: ['nun ano', 'en cinco anos', 'en dez anos'], antes: ['un ano antes', 'cinco anos antes', 'dez anos antes'],
    compartirMasMenos: 'Máis ou menos? N.º {n} · {a}/{t}',
    ordenaPregunta: '{nombre} ({unidad}). Ordena de máis a menos.',
    masAlta: 'É a máis alta de {t}', nMasAlta: 'É a {n} máis alta de {t}', masBaja: 'É a máis baixa de {t}', nMasBaja: 'É a {n} máis baixa de {t}',
    ciudadAfrica: 'É unha cidade autónoma do norte de África.', unaProvincia: 'É unha comunidade autónoma dunha soa provincia: {cc}.', estaEn: 'Está en {cc}.',
    es: 'É {n}!', noEs: 'Non é {n}.', noEsKm: 'Non é {n}: está a {km} km, cara ao {hacia}.',
    rumbos: ['norte', 'nordeste', 'leste', 'sueste', 'sur', 'suroeste', 'oeste', 'noroeste'],
    pistaAnos: 'Vai de {a0} a {a1}, {n} observacións anuais.', pistaMide: 'Mídese {medida}.', pistaMax: 'O seu valor máis alto foi en {y}: {cifra}.', pistaGrupo: 'É un dato de {grupo}.',
    mideEn: 'en {u}', midePct: 'en porcentaxe', mideEur: 'en euros', mideIndice: 'como índice', mideUe: 'como índice, coa UE = 100',
    solucionGrafica: '{nombre}: {cifra} no último dato ({per}), segundo {fuente}.',
    ultimoDato: 'Último dato ({per}): {cifra}.', datoAnterior: 'Dato anterior ({per}): {cifra}.', enLugar: '{lugar}: {cifra}.', espana: 'España',
    compartirJuegos: 'Como vai España? · Xogos n.º {n} · {p} puntos',
  },
  eu: {
    mas: 'Gehiago', menos: 'Gutxiago', masDe: '{c} baino gehiago', menosDe: '{c} baino gutxiago', subido: 'Igo egin da', bajado: 'Jaitsi egin da',
    contextoDuelo: '{nombre} · {lugar}: {cifra} ({per}).', solucionDuelo: '{r}: {b}, {tb}; {a}: {ta}{s} ({per}).',
    contextoAntes: '{nombre}, {per}: {cifra}.', enEspana: '{nombre} · Espainia.',
    preguntaUmbral: 'Eta azken datuan ({per}): {c} baino gehiago ala gutxiago?', solucionUmbral: '{r}: {cifra} ({per}).',
    preguntaTendencia: 'Igo ala jaitsi egin da {plazo}, {per} arte?', solucionTendencia: '{r}: {cifra} ({per}); {hace}: {antes}.',
    enAnos: ['urtebetean', 'bost urtean', 'hamar urtean'], antes: ['urtebete lehenago', 'bost urte lehenago', 'hamar urte lehenago'],
    compartirMasMenos: 'Gehiago ala gutxiago? {n}. zk. · {a}/{t}',
    ordenaPregunta: '{nombre} ({unidad}). Ordenatu gehienetik gutxienera.',
    masAlta: 'Altuena da, {t} probintziaren artean', nMasAlta: '{n} altuena da, {t} probintziaren artean', masBaja: 'Baxuena da, {t} probintziaren artean', nMasBaja: '{n} baxuena da, {t} probintziaren artean',
    ciudadAfrica: 'Afrika iparraldeko hiri autonomo bat da.', unaProvincia: 'Probintzia bakarreko autonomia-erkidego bat da: {cc}.', estaEn: 'Erkidegoa: {cc}.',
    es: '{n} da!', noEs: 'Ez da {n}.', noEsKm: 'Ez da {n}: {km} km-ra dago, norabidea: {hacia}.',
    rumbos: ['iparraldea', 'ipar-ekialdea', 'ekialdea', 'hego-ekialdea', 'hegoaldea', 'hego-mendebaldea', 'mendebaldea', 'ipar-mendebaldea'],
    pistaAnos: 'Urteak: {a0}-{a1}, urteko {n} behaketa.', pistaMide: 'Neurria: {medida}.', pistaMax: 'Baliorik altuena, {y}: {cifra}.', pistaGrupo: 'Gaia: {grupo}.',
    mideEn: '{u}', midePct: 'ehunekotan', mideEur: 'eurotan', mideIndice: 'indize gisa', mideUe: 'indize gisa, EB = 100',
    solucionGrafica: '{nombre}: {cifra} azken datuan ({per}). Iturria: {fuente}.',
    ultimoDato: 'Azken datua ({per}): {cifra}.', datoAnterior: 'Aurreko datua ({per}): {cifra}.', enLugar: '{lugar}: {cifra}.', espana: 'Espainia',
    compartirJuegos: 'Nola dabil Espainia? · Jokoak, {n}. zk. · {p} puntu',
  },
};
// ───────────── Páginas ─────────────

type PaginaJuego = { titulo: string; intro: string; description: string; como: string };
export const PAGINAS_JUEGO: Record<Exclude<IdJuego, 'mas-o-menos'>, Record<Idioma, PaginaJuego>> = {
  ordena: {
    en: { titulo: 'Rank it: the daily game with Spanish data', intro: 'Put the five places in order, from most to least.', description: 'Five places and one figure. Rank them from most to least. A new game every day, with the latest published figure.', como: 'Drag each place, or move it with the arrows, until they run from most to least (the first one has the most). Each correct position is worth 20 points. When you are done, tap “Check”: you will see each figure and how many you put in the right place.' },
    ca: { titulo: 'Ordena: el joc diari amb dades d’Espanya', intro: 'Posa els cinc llocs de més a menys.', description: 'Cinc llocs i una dada. Ordena’ls de més a menys. Un joc nou cada dia, amb l’última dada publicada.', como: 'Arrossega cada lloc o mou-lo amb les fletxes fins a deixar-los de més a menys (el primer, el que en té més). Cada posició encertada val 20 punts. Quan ho tinguis, toca «Comprova»: veuràs cada xifra i quants n’has deixat al seu lloc.' },
    gl: { titulo: 'Ordena: o xogo diario con datos de España', intro: 'Pon os cinco lugares de máis a menos.', description: 'Cinco lugares e un dato. Ordénaos de máis a menos. Un xogo novo cada día, co último dato publicado.', como: 'Arrastra cada lugar ou móveo coas frechas ata deixalos de máis a menos (o primeiro, o que máis ten). Cada posición acertada vale 20 puntos. Cando o teñas, toca «Comprobar»: verás cada cifra e cantos deixaches no seu sitio.' },
    eu: { titulo: 'Ordenatu: Espainiako datuekin eguneroko jokoa', intro: 'Jarri bost lekuak gehienetik gutxienera.', description: 'Bost leku eta datu bat. Ordenatu gehienetik gutxienera. Joko berri bat egunero, argitaratutako azken datuarekin.', como: 'Arrastatu leku bakoitza edo mugitu geziekin, gehienetik gutxienera geratu arte (lehena, gehien duena). Asmatutako posizio bakoitzak 20 puntu balio ditu. Prest duzunean, sakatu «Egiaztatu»: zifra bakoitza eta zenbat jarri dituzun bere lekuan ikusiko dituzu.' },
  },
  provincia: {
    en: { titulo: 'The mystery province: the daily game with Spanish data', intro: 'Choose on the map or from the list. Each miss gives you another clue.', description: 'A hidden province and five clues from its official data: unemployment, income, age, rent… Can you guess it in six tries?', como: 'You start with one clue: a figure for the province and its rank among all of them. Tap it on the map or choose it from the list and tap “Try”; if it is wrong, you will see how many kilometres away it is and in which direction, it is coloured on the map (warmer is closer) and another clue appears. The last clue gives its region. You have six tries. You start with 100 points and lose 15 for each miss. If you run out of tries, you get 0. Distances are measured between geographical centres.' },
    ca: { titulo: 'La província misteriosa: el joc diari amb dades d’Espanya', intro: 'Tria al mapa o a la llista. Cada error et dona una altra pista.', description: 'Una província amagada i cinc pistes amb les seves dades oficials: atur, renda, edat, lloguer… L’endevines en sis intents?', como: 'Comences amb una pista: una dada de la província i el lloc que ocupa entre totes. Prem-la al mapa o tria-la a la llista i toca «Prova»; si no és aquesta, veuràs a quants quilòmetres és i cap a on, es pinta al mapa (més calent, més a prop) i se’n destapa una altra pista. L’última pista diu la seva comunitat. Tens sis intents. Comences amb 100 punts i en perds 15 per error. Si esgotes els intents, obtens 0. Les distàncies es mesuren entre centres geogràfics.' },
    gl: { titulo: 'A provincia misteriosa: o xogo diario con datos de España', intro: 'Escolle no mapa ou na lista. Cada fallo dáche outra pista.', description: 'Unha provincia agochada e cinco pistas cos seus datos oficiais: paro, renda, idade, alugamento… Adivíñala en seis intentos?', como: 'Comezas cunha pista: un dato da provincia e o posto que ocupa entre todas. Prémea no mapa ou escóllea na lista e toca «Probar»; se non é, verás a cantos quilómetros está e cara a onde, píntase no mapa (máis quente, máis preto) e destápase outra pista. A última pista di a súa comunidade. Tes seis intentos. Comezas con 100 puntos e perdes 15 por fallo. Se esgotas os intentos, obtés 0. As distancias mídense entre centros xeográficos.' },
    eu: { titulo: 'Probintzia misteriotsua: Espainiako datuekin eguneroko jokoa', intro: 'Aukeratu mapan edo zerrendan. Huts bakoitzak beste pista bat ematen dizu.', description: 'Probintzia ezkutu bat eta bost pista bere datu ofizialekin: langabezia, errenta, adina, alokairua… Sei saiakeratan asmatuko duzu?', como: 'Pista batekin hasten zara: probintziaren datu bat eta guztien artean duen postua. Sakatu mapan edo aukeratu zerrendan eta sakatu «Probatu»; ez bada, zenbat kilometrora eta zein norabidetan dagoen ikusiko duzu, mapan margotzen da (beroago, hurbilago) eta beste pista bat agertzen da. Azken pistak bere erkidegoa esaten du. Sei saiakera dituzu. 100 punturekin hasten zara eta huts bakoitzeko 15 galtzen dituzu. Saiakerak agortzen badituzu, 0 lortzen duzu. Distantziak erdigune geografikoen artean neurtzen dira.' },
  },
  grafica: {
    en: { titulo: 'The untitled chart: the daily game with Spanish data', intro: 'Which Spanish figure does this line show? Each miss reveals a clue.', description: 'An untitled chart with at least fifteen years of an official Spanish figure. Do you know what it is? Four answers, a new game every day.', como: 'The line shows the latest figure available for each year. Choose between four options. The first time you miss you will see the unit and the scale. The second time, the highest value. You can win 100, 65 or 30 points. On the third miss the game ends with 0 points.' },
    ca: { titulo: 'El gràfic sense títol: el joc diari amb dades d’Espanya', intro: 'Quina dada d’Espanya dibuixa aquesta línia? Cada error destapa una pista.', description: 'Un gràfic sense títol amb almenys quinze anys d’una dada oficial d’Espanya. Saps quina és? Quatre respostes, un joc nou cada dia.', como: 'La línia mostra l’última dada disponible de cada any. Tria entre quatre opcions. La primera vegada que falles veuràs la unitat i l’escala. La segona, el màxim. Pots guanyar 100, 65 o 30 punts. Al tercer error s’acaba la partida amb 0 punts.' },
    gl: { titulo: 'A gráfica sen título: o xogo diario con datos de España', intro: 'Que dato de España debuxa esta liña? Cada fallo destapa unha pista.', description: 'Unha gráfica sen título con polo menos quince anos dun dato oficial de España. Sabes cal é? Catro respostas, un xogo novo cada día.', como: 'A liña mostra o último dato dispoñible de cada ano. Escolle entre catro opcións. A primeira vez que fallas verás a unidade e a escala. A segunda, o máximo. Podes gañar 100, 65 ou 30 puntos. Ao terceiro fallo remata a partida con 0 puntos.' },
    eu: { titulo: 'Izenbururik gabeko grafikoa: Espainiako datuekin eguneroko jokoa', intro: 'Espainiako zer datu marrazten du lerro honek? Huts bakoitzak pista bat erakusten du.', description: 'Espainiako datu ofizial baten gutxienez hamabost urteko grafiko bat, izenbururik gabe. Badakizu zein den? Lau erantzun, joko berri bat egunero.', como: 'Lerroak urte bakoitzeko azken datu erabilgarria erakusten du. Aukeratu lau aukeren artean. Lehen aldiz huts egitean unitatea eta eskala ikusiko dituzu. Bigarrenean, maximoa. 100, 65 edo 30 puntu irabaz ditzakezu. Hirugarren hutsean partida 0 punturekin amaitzen da.' },
  },
  afina: {
    en: { titulo: 'Zero in: the daily game with Spanish data', intro: 'What is the figure? Type it or move the slider.', description: 'How much is the minimum wage? And unemployment in Cádiz? Hit the figure with a slider. A new official figure every day.', como: 'You may get current or historical figures for Spain and figures for provinces or regions. Look at the period and the unit. Type a figure or adjust the slider with the buttons and tap “Check”. You win up to 100 points. You reach zero if you are off by a quarter of the slider’s range.' },
    ca: { titulo: 'Afina: el joc diari amb dades d’Espanya', intro: 'Quina és la xifra? Escriu-la o mou el control lliscant.', description: 'Quant és el salari mínim? I l’atur de Cadis? Encerta la xifra amb un control lliscant. Una dada oficial nova cada dia.', como: 'Pots trobar dades actuals o històriques d’Espanya i xifres de províncies o comunitats. Fixa’t en el període i en la unitat. Escriu una xifra o ajusta el control lliscant amb els botons i toca «Comprova». Guanyes fins a 100 punts. Arribes a zero si et desvies una quarta part del recorregut.' },
    gl: { titulo: 'Afina: o xogo diario con datos de España', intro: 'Cal é a cifra? Escríbea ou move o control deslizante.', description: 'Canto é o salario mínimo? E o paro de Cádiz? Acerta a cifra cun control deslizante. Un dato oficial novo cada día.', como: 'Podes atopar datos actuais ou históricos de España e cifras de provincias ou comunidades. Fíxate no período e na unidade. Escribe unha cifra ou axusta o control deslizante cos botóns e toca «Comprobar». Gañas ata 100 puntos. Chegas a cero se te desvías unha cuarta parte do percorrido.' },
    eu: { titulo: 'Doitu: Espainiako datuekin eguneroko jokoa', intro: 'Zein da zifra? Idatzi edo mugitu graduatzailea.', description: 'Zenbat da gutxieneko soldata? Eta Cádizko langabezia? Asmatu zifra graduatzaile batekin. Datu ofizial berri bat egunero.', como: 'Espainiako gaurko edo iraganeko datuak eta probintzia edo erkidegoetako zifrak aurki ditzakezu. Begiratu aldiari eta unitateari. Idatzi zifra bat edo doitu graduatzailea botoiekin eta sakatu «Egiaztatu». 100 puntu arte irabazten dituzu. Zerora iristen zara ibilbidearen laurden bat desbideratzen bazara.' },
  },
  ano: {
    en: { titulo: 'Which year? The daily game with Spanish data', intro: 'Three Spanish figures from the same year. Which year is it?', description: 'Unemployment, Euribor and the minimum wage of any year since 1995. Can you guess which one? A new game every day with official data.', como: 'Each figure is the latest available for that year for that indicator. When you answer you will see the exact period and the source. Choose the year with the slider or the buttons and tap “This is the year”. If you get it right, 100 points. You lose 15 for each year out.' },
    ca: { titulo: 'Quin any? El joc diari amb dades d’Espanya', intro: 'Tres dades d’Espanya d’un mateix any. Quin és?', description: 'L’atur, l’euríbor i el salari mínim d’un any qualsevol des del 1995. Endevines quin és? Un joc nou cada dia amb dades oficials.', como: 'Cada xifra és l’última dada disponible d’aquell any per a aquell indicador. En respondre veuràs el període exacte i la font. Tria l’any amb el control lliscant o els botons i toca «És aquest any». Si l’encertes, 100 punts. En perds 15 per cada any de diferència.' },
    gl: { titulo: 'En que ano? O xogo diario con datos de España', intro: 'Tres datos de España dun mesmo ano. Cal é?', description: 'O paro, o euríbor e o salario mínimo dun ano calquera desde 1995. Adivinas cal é? Un xogo novo cada día con datos oficiais.', como: 'Cada cifra é o último dato dispoñible dese ano para ese indicador. Ao responder verás o período exacto e a fonte. Escolle o ano co control deslizante ou os botóns e toca «É este ano». Se acertas, 100 puntos. Perdes 15 por cada ano de diferenza.' },
    eu: { titulo: 'Zein urtetan? Espainiako datuekin eguneroko jokoa', intro: 'Urte bereko Espainiako hiru datu. Zein urte da?', description: 'Langabezia, euriborra eta gutxieneko soldata 1995etik aurrerako edozein urtetakoak. Asmatuko duzu zein den? Joko berri bat egunero datu ofizialekin.', como: 'Zifra bakoitza adierazle horren urte horretako azken datu erabilgarria da. Erantzutean aldi zehatza eta iturria ikusiko dituzu. Aukeratu urtea graduatzailearekin edo botoiekin eta sakatu «Urte hau da». Asmatzen baduzu, 100 puntu. Urte bakoitzeko aldeagatik 15 galtzen dituzu.' },
  },
};

/** Rótulos de la página de «La provincia misteriosa». */
export const PROVINCIA_UI: Record<Idioma, { intentos: string; mapa: string }> = {
  en: { intentos: 'Tries', mapa: 'Map of the provinces with your tries' },
  ca: { intentos: 'Intents', mapa: 'Mapa de les províncies amb els intents' },
  gl: { intentos: 'Intentos', mapa: 'Mapa das provincias cos intentos' },
  eu: { intentos: 'Saiakerak', mapa: 'Probintzien mapa, saiakerekin' },
};

export type PaginaMasMenos = { titulo: string; description: string; como1: string; como2: string; estado: string; verTemas: string };
export const MAS_MENOS: Record<Idioma, PaginaMasMenos> = {
  en: { titulo: 'More or less? The daily game with Spanish data', description: 'Five questions a day with official data: does Cádiz have more or less unemployment than Madrid? Is the minimum wage above €1,400? Play, share your result and come back tomorrow.', como1: 'There are five new questions every day. In some you compare two provinces or two regions; in others, Spain’s latest figure with a round number, or you guess whether it has gone up or down in one, five or ten years. Each correct answer is worth 20 points. When you answer you will see the figure with its period and source.', como2: 'There are {temas} topics and {parejas} pairs of places to compare, so the questions take years to repeat.', estado: 'Five questions with the latest published figure for each topic.', verTemas: 'See the {n} topics' },
  ca: { titulo: 'Més o menys? El joc diari amb dades d’Espanya', description: 'Cinc preguntes al dia amb dades oficials: té Cadis més o menys atur que Madrid? Passa el salari mínim de 1.400 €? Juga, comparteix el resultat i torna demà.', como1: 'Cada dia hi ha cinc preguntes noves. En unes compares dues províncies o dues comunitats; en altres, l’última dada d’Espanya amb una xifra rodona, o endevines si ha pujat o baixat en un, cinc o deu anys. Cada encert val 20 punts. En respondre veuràs la dada amb el seu període i la seva font.', como2: 'Hi ha {temas} temes i {parejas} parelles de llocs per comparar, així que les preguntes triguen anys a repetir-se.', estado: 'Cinc preguntes amb l’última dada publicada de cada tema.', verTemas: 'Mostra els {n} temes' },
  gl: { titulo: 'Máis ou menos? O xogo diario con datos de España', description: 'Cinco preguntas ao día con datos oficiais: ten Cádiz máis ou menos paro ca Madrid? Supera o salario mínimo os 1.400 €? Xoga, comparte o teu resultado e volve mañá.', como1: 'Cada día hai cinco preguntas novas. Nunhas comparas dúas provincias ou dúas comunidades; noutras, o último dato de España cunha cifra redonda, ou adivinas se subiu ou baixou nun, cinco ou dez anos. Cada acerto vale 20 puntos. Ao responder verás o dato co seu período e a súa fonte.', como2: 'Hai {temas} temas e {parejas} parellas de lugares que comparar, así que as preguntas tardan anos en repetirse.', estado: 'Cinco preguntas co último dato publicado de cada tema.', verTemas: 'Ver os {n} temas' },
  eu: { titulo: 'Gehiago ala gutxiago? Espainiako datuekin eguneroko jokoa', description: 'Bost galdera egunean datu ofizialekin: Cádizek Madrilek baino langabezia gehiago ala gutxiago du? Gutxieneko soldatak 1.400 € gainditzen ditu? Jokatu, partekatu emaitza eta itzuli bihar.', como1: 'Egunero bost galdera berri daude. Batzuetan bi probintzia edo bi erkidego alderatzen dituzu; beste batzuetan, Espainiako azken datua zifra biribil batekin, edo asmatu behar duzu urte batean, bostean edo hamarrean igo ala jaitsi den. Asmatze bakoitzak 20 puntu balio ditu. Erantzutean datua bere aldiarekin eta iturriarekin ikusiko duzu.', como2: '{temas} gai eta alderatzeko {parejas} leku-bikote daude; beraz, galderek urteak behar dituzte errepikatzeko.', estado: 'Bost galdera, gai bakoitzeko argitaratutako azken datuarekin.', verTemas: 'Ikusi {n} gaiak' },
};

export type PortadaJuegos = {
  titulo: string; description: string; intro: string; fecha: string; practicarOtros: string; eligeDia: string; ir: string; retosAnteriores: string;
  datosEspana: string; seisEnSeis: string; empezar: string; activaJs: string; diasSeguidos: string; juegaHoy: string; ultimos7: string; nuevosEn: string;
  /** Con {mcp} (enlace a la página del MCP) y {naciste} (enlace a «España desde que naciste»). */
  pie: string;
};
export const PORTADA_JUEGOS: Record<Idioma, PortadaJuegos> = {
  en: { titulo: 'Today’s games: daily games with Spanish data', description: 'Six short games every day with published Spanish data: rank provinces, guess the mystery province, the untitled chart, the year… The same for everyone.', intro: 'There are six challenges a day with Spanish data. Each one is worth up to 100 points. Finishing just one adds a day to your streak.', fecha: 'Today’s games', practicarOtros: 'Practise other days', eligeDia: 'Choose the day', ir: 'Go', retosAnteriores: 'Earlier challenges with the data available today. Play without changing your streak or your points.', datosEspana: 'Spanish data', seisEnSeis: 'Six games in six minutes', empezar: 'Start', activaJs: 'Turn on JavaScript to play.', diasSeguidos: 'days in a row', juegaHoy: 'Play today to start your streak', ultimos7: 'The last seven days', nuevosEn: 'New games in', pie: 'You can also play from an AI assistant with the MCP server (tools <code>juegos_del_dia</code> and <code>juego_mas_o_menos</code>, {mcp}). And to see how everything has changed since your year: {naciste}.' },
  ca: { titulo: 'Jocs d’avui: jocs diaris amb dades d’Espanya', description: 'Sis jocs curts cada dia amb les dades publicades d’Espanya: ordena províncies, endevina la província misteriosa, el gràfic sense títol, l’any… Els mateixos per a tothom.', intro: 'Hi ha sis reptes al dia amb dades d’Espanya. Cadascun val fins a 100 punts. Amb acabar-ne un ja sumes un dia a la teva ratxa.', fecha: 'Jocs d’avui', practicarOtros: 'Practica altres dies', eligeDia: 'Tria el dia', ir: 'Vés-hi', retosAnteriores: 'Reptes anteriors amb les dades disponibles avui. Juga sense canviar la teva ratxa ni els teus punts.', datosEspana: 'Dades d’Espanya', seisEnSeis: 'Sis jocs en sis minuts', empezar: 'Comença', activaJs: 'Activa JavaScript per jugar.', diasSeguidos: 'dies seguits', juegaHoy: 'Juga avui per començar la teva ratxa', ultimos7: 'Els últims set dies', nuevosEn: 'Jocs nous d’aquí a', pie: 'També es juga des d’un assistent d’IA amb el servidor MCP (eines <code>juegos_del_dia</code> i <code>juego_mas_o_menos</code>, {mcp}). I per veure com ha canviat tot des del teu any: {naciste}.' },
  gl: { titulo: 'Xogos de hoxe: xogos diarios con datos de España', description: 'Seis xogos curtos cada día cos datos publicados de España: ordena provincias, adiviña a provincia misteriosa, a gráfica sen título, o ano… Os mesmos para todo o mundo.', intro: 'Hai seis retos ao día con datos de España. Cada un vale ata 100 puntos. Con rematar un xa sumas un día á túa racha.', fecha: 'Xogos de hoxe', practicarOtros: 'Practicar outros días', eligeDia: 'Escolle o día', ir: 'Ir', retosAnteriores: 'Retos anteriores cos datos dispoñibles hoxe. Xoga sen cambiar a túa racha nin os teus puntos.', datosEspana: 'Datos de España', seisEnSeis: 'Seis xogos en seis minutos', empezar: 'Comezar', activaJs: 'Activa JavaScript para xogar.', diasSeguidos: 'días seguidos', juegaHoy: 'Xoga hoxe para comezar a túa racha', ultimos7: 'Os últimos sete días', nuevosEn: 'Novos xogos en', pie: 'Tamén se xoga desde un asistente de IA co servidor MCP (ferramentas <code>juegos_del_dia</code> e <code>juego_mas_o_menos</code>, {mcp}). E para ver como cambiou todo desde o teu ano: {naciste}.' },
  eu: { titulo: 'Gaurko jokoak: Espainiako datuekin eguneroko jokoak', description: 'Sei joko labur egunero Espainiako argitaratutako datuekin: ordenatu probintziak, asmatu probintzia misteriotsua, izenbururik gabeko grafikoa, urtea… Berdinak guztientzat.', intro: 'Egunean sei erronka daude Espainiako datuekin. Bakoitzak 100 puntu arte balio ditu. Bat amaitzearekin egun bat gehitzen diozu zure ratxari.', fecha: 'Gaurko jokoak', practicarOtros: 'Beste egun batzuk praktikatu', eligeDia: 'Aukeratu eguna', ir: 'Joan', retosAnteriores: 'Aurreko erronkak gaur eskuragarri dauden datuekin. Jokatu zure ratxa eta puntuak aldatu gabe.', datosEspana: 'Espainiako datuak', seisEnSeis: 'Sei joko sei minututan', empezar: 'Hasi', activaJs: 'Gaitu JavaScript jokatzeko.', diasSeguidos: 'egun jarraian', juegaHoy: 'Jokatu gaur zure ratxa hasteko', ultimos7: 'Azken zazpi egunak', nuevosEn: 'Joko berriak', pie: 'AA laguntzaile batetik ere joka daiteke MCP zerbitzariarekin (<code>juegos_del_dia</code> eta <code>juego_mas_o_menos</code> tresnak, {mcp}). Eta zure urtetik dena nola aldatu den ikusteko: {naciste}.' },
};

/** Lo de las cabeceras de los juegos (JuegoBarra, JuegoMarco) dicho en la página. */
export type MarcoJuegos = {
  volverA: string; portada: string; comoSeJuega: string; cambiar: string; cerrar: string; practicaSin: string; jugarHoy: string; reglas: string;
  datosHerr: string; datosPie: string; preparando: string; necesitaJs: string; juegosHoy: string; comoUsarlo: string; naciste: string;
};
export const MARCO_JUEGOS: Record<Idioma, MarcoJuegos> = {
  en: { volverA: 'Back to {t}', portada: 'How is Spain doing? Home', comoSeJuega: 'How to play', cambiar: 'Change game', cerrar: 'Close', practicaSin: 'Practice, no streak', jugarHoy: 'Play today', reglas: 'It is the same game for everyone and it changes at midnight (peninsular Spanish time). The daily result is saved on this device. You can practise with earlier challenges using the data available today. Practice does not affect your streak.', datosHerr: 'Data and tools', datosPie: '{d1} and {d2}. You can also play from an AI assistant with the MCP server (tools <code>juegos_del_dia</code> and <code>juego_mas_o_menos</code>, {mcp}).', preparando: 'Getting the game ready…', necesitaJs: 'The game needs JavaScript.', juegosHoy: 'Today’s games', comoUsarlo: 'how to use it', naciste: 'Spain since you were born' },
  ca: { volverA: 'Torna a {t}', portada: 'Com va Espanya? Portada', comoSeJuega: 'Com es juga', cambiar: 'Canvia de joc', cerrar: 'Tanca', practicaSin: 'Pràctica sense ratxa', jugarHoy: 'Juga avui', reglas: 'És el mateix joc per a tothom i canvia a mitjanit (hora peninsular). El resultat diari es desa en aquest dispositiu. Pots practicar amb reptes anteriors amb les dades disponibles avui. La pràctica no afecta la teva ratxa.', datosHerr: 'Dades i eines', datosPie: '{d1} i {d2}. També es juga des d’un assistent d’IA amb el servidor MCP (eines <code>juegos_del_dia</code> i <code>juego_mas_o_menos</code>, {mcp}).', preparando: 'Preparant el joc…', necesitaJs: 'El joc necessita JavaScript.', juegosHoy: 'Jocs d’avui', comoUsarlo: 'com fer-lo servir', naciste: 'Espanya des que vas néixer' },
  gl: { volverA: 'Volver a {t}', portada: 'Como vai España? Portada', comoSeJuega: 'Como se xoga', cambiar: 'Cambiar de xogo', cerrar: 'Pechar', practicaSin: 'Práctica sen racha', jugarHoy: 'Xogar hoxe', reglas: 'É o mesmo xogo para todo o mundo e cambia á medianoite (hora peninsular). O resultado diario gárdase neste dispositivo. Podes practicar con retos anteriores cos datos dispoñibles hoxe. A práctica non afecta á túa racha.', datosHerr: 'Datos e ferramentas', datosPie: '{d1} e {d2}. Tamén se xoga desde un asistente de IA co servidor MCP (ferramentas <code>juegos_del_dia</code> e <code>juego_mas_o_menos</code>, {mcp}).', preparando: 'Preparando o xogo…', necesitaJs: 'O xogo precisa JavaScript.', juegosHoy: 'Xogos de hoxe', comoUsarlo: 'como usalo', naciste: 'España desde que naciches' },
  eu: { volverA: 'Itzuli: {t}', portada: 'Nola dabil Espainia? Hasiera', comoSeJuega: 'Nola jokatu', cambiar: 'Aldatu jokoa', cerrar: 'Itxi', practicaSin: 'Praktika, ratxarik gabe', jugarHoy: 'Jokatu gaur', reglas: 'Joko bera da guztientzat eta gauerdian aldatzen da (penintsulako ordua). Eguneko emaitza gailu honetan gordetzen da. Aurreko erronkekin prakti dezakezu gaur eskuragarri dauden datuekin. Praktikak ez dio zure ratxari eragiten.', datosHerr: 'Datuak eta tresnak', datosPie: '{d1} eta {d2}. AA laguntzaile batetik ere joka daiteke MCP zerbitzariarekin (<code>juegos_del_dia</code> eta <code>juego_mas_o_menos</code> tresnak, {mcp}).', preparando: 'Jokoa prestatzen…', necesitaJs: 'Jokoak JavaScript behar du.', juegosHoy: 'Gaurko jokoak', comoUsarlo: 'nola erabili', naciste: 'Espainia jaio zinenetik' },
};

/** Lo que escriben los scripts del navegador (scripts/juego*.ts), en plantillas con {huecos}; va en data-t de la página. */
export type JsJuegos = {
  meses: string[]; dias: string[]; letras: string[];
  errorCarga: string; falloDefecto: string; volverCargar: string; puntosDe: string; repetir: string; practicarEl: string; masPractica: string; juegosHoy: string;
  siguiente: string; verResultado: string; verResultadoCorto: string; practicar: string; practica: string; numero: string; volverPractica: string; copiado: string; copiaResultado: string; puntosTitulo: string;
  datoDe: string; noHay: string; faltanDatos: string; verDato: string; comprobar: string;
  // ¿Más o menos?
  faltan5: string; preguntaDe: string; correcto: string; fallado: string; siguientePregunta: string; resultadoPractica: string; resultadoHoy: string;
  acierto: string; fallo: string; aciertosDe: string; compartir: string; partida: string; partidas: string; aciertosHist: string;
  // Ordena
  ordenaMas: string; bien: string; pusiste: string; perfecto: string; enSuSitio: string; ordenCorrecto: string; arrastra: string; provincias: string; comunidades: string; subir: string; bajar: string;
  // Provincia
  esCorrecto: string; eraLa: string; intentoDe: string; enJuego: string; intento: string; intentos: string; seisFallos: string; verFicha: string; eligeProvincia: string; eligeProvinciaOpt: string; probar: string; pistasRes: string; pistasInt: string; yaProbaste: string; kmHacia: string;
  // Gráfica
  pista: string; referencia: string; intentoPuntos: string; primeraPista: string; ultimaPista: string; acertadaFallo: string; acertadaFallos: string; aLaPrimera: string; sinIntentos: string; evolucion: string; escalaRelativa: string;
  // Afina
  tuRespuestaEn: string; unPasoMenos: string; unPasoMas: string; ajustar: string; escribeCifra: string; conDecimal: string; conDecimales: string; sinDecimales: string; exacto: string; porDebajo: string; tePasaste: string; tuRespuesta: string; tu: string; datoPublicado: string;
  // ¿En qué año?
  eligeAno: string; anoAntes: string; anoDespues: string; esEsteAno: string; aAno: string; aAnos: string; tuRespuestaFue: string;
  // Portada
  diaSeguido: string; diasSeguidos: string; mejorRacha: string; mejorRachaUno: string; juegaHoy: string; volverHoy: string; tituloPractica: string; llevas: string; llevasUno: string; porJugar: string; hoy: string; juego: string; juegosN: string; todosHechos: string; seguir: string; empezar: string; resultado: string; totalPie: string; dia: string; diasN: string; compartirBoton: string; guardarImagen: string; puntosSr: string; marca: string;
};
export const JS_JUEGOS: Record<Idioma, JsJuegos> = {
  en: {
    meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], dias: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], letras: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    errorCarga: 'The data could not be loaded.', falloDefecto: 'The game could not be loaded. Try again in a moment.', volverCargar: 'Reload', puntosDe: 'points out of {de}', repetir: 'Repeat', practicarEl: 'Practise {f}', masPractica: 'More practice', juegosHoy: 'Today’s games',
    siguiente: 'Next: {n}', verResultado: 'See my result for the day', verResultadoCorto: 'See result', practicar: 'Practise', practica: 'Practice', numero: 'No. {n}', volverPractica: 'Back to practice', copiado: 'Copied', copiaResultado: 'Copy your result', puntosTitulo: '{n} · {p} points',
    datoDe: '{p}', noHay: 'No game today: data are missing. Come back tomorrow.', faltanDatos: 'Data are missing for this game today.', verDato: 'See the figure', comprobar: 'Check',
    faltan5: 'Data are missing for the five questions.', preguntaDe: 'Question {i} of 5 · {p} points', correcto: 'Correct! +20 points', fallado: 'Wrong', siguientePregunta: 'Next', resultadoPractica: 'Practice result', resultadoHoy: 'Today’s result',
    acierto: 'Right', fallo: 'Wrong', aciertosDe: '{n} out of 5 right', compartir: 'Share result', partida: 'game', partidas: 'games', aciertosHist: 'right answers overall',
    ordenaMas: 'Rank from most to least.', bien: 'Right', pusiste: 'You put {n}', perfecto: 'Perfect! Five out of five', enSuSitio: '{n} out of 5 in place', ordenCorrecto: 'Correct order', arrastra: 'Drag or use the arrows', provincias: 'Provinces', comunidades: 'Regions', subir: 'Move {n} up', bajar: 'Move {n} down',
    esCorrecto: 'Correct!', eraLa: 'The answer was', intentoDe: 'Try {i} of {n}', enJuego: 'At stake · {p} points', intento: 'try', intentos: 'tries', seisFallos: '6 misses', verFicha: 'See its page', eligeProvincia: 'Choose a province', eligeProvinciaOpt: 'Choose province', probar: 'Try', pistasRes: 'Clues and results', pistasInt: 'Clues and earlier tries', yaProbaste: 'You have already tried {n}.', kmHacia: '{km} km to the {h}',
    pista: 'Clue', referencia: 'Reference', intentoPuntos: 'Try {i} of 3 · {p} points at stake', primeraPista: 'First clue', ultimaPista: 'Last clue', acertadaFallo: 'Got it with {n} miss', acertadaFallos: 'Got it with {n} misses', aLaPrimera: 'First time!', sinIntentos: 'No tries left', evolucion: 'Annual trend', escalaRelativa: ' on a relative scale from 0 to 100',
    tuRespuestaEn: 'Your answer in {u}', unPasoMenos: 'One step down', unPasoMas: 'One step up', ajustar: 'Adjust the figure', escribeCifra: 'Type a figure between {min} and {max}{dec}.', conDecimal: ' with up to {n} decimal place', conDecimales: ' with up to {n} decimal places', sinDecimales: ' with no decimals', exacto: 'Spot on!', porDebajo: 'You were too low', tePasaste: 'You were too high', tuRespuesta: 'Your answer', tu: 'You', datoPublicado: 'Published figure',
    eligeAno: 'Choose a year', anoAntes: 'One year earlier', anoDespues: 'One year later', esEsteAno: 'This is the year', aAno: '{n} year out', aAnos: '{n} years out', tuRespuestaFue: 'Your answer was {y}.',
    diaSeguido: 'day in a row', diasSeguidos: 'days in a row', mejorRacha: 'Your best streak: {n} days', mejorRachaUno: 'Your best streak: 1 day', juegaHoy: 'Play today to start your streak', volverHoy: 'Back to today', tituloPractica: 'Practice', llevas: 'You have {n} points', llevasUno: 'You have 1 point', porJugar: 'Still to play', hoy: 'Today', juego: 'game', juegosN: 'games', todosHechos: 'All done! More tomorrow.', seguir: 'Continue', empezar: 'Start', resultado: 'Result', totalPie: 'points out of {max} · {h} of {j} games · streak of {v} {d}', dia: 'day', diasN: 'days', compartirBoton: 'Share', guardarImagen: 'Save image', puntosSr: ' points', marca: 'How is Spain doing?',
  },
  ca: {
    meses: ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.'], dias: ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'], letras: ['Dg', 'Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds'],
    errorCarga: 'No s’han pogut carregar les dades.', falloDefecto: 'No s’ha pogut carregar el joc. Torna-ho a provar d’aquí a un moment.', volverCargar: 'Torna a carregar', puntosDe: 'punts de {de}', repetir: 'Repeteix', practicarEl: 'Practica el {f}', masPractica: 'Més pràctica', juegosHoy: 'Jocs d’avui',
    siguiente: 'Següent: {n}', verResultado: 'Mostra el meu resultat del dia', verResultadoCorto: 'Mostra el resultat', practicar: 'Practica', practica: 'Pràctica', numero: 'Núm. {n}', volverPractica: 'Torna a la pràctica', copiado: 'Copiat', copiaResultado: 'Copia el teu resultat', puntosTitulo: '{n} · {p} punts',
    datoDe: '{p}', noHay: 'Avui no hi ha joc: falten dades. Torna demà.', faltanDatos: 'Avui falten dades per a aquest joc.', verDato: 'Mostra la dada', comprobar: 'Comprova',
    faltan5: 'Falten dades per a les cinc preguntes.', preguntaDe: 'Pregunta {i} de 5 · {p} punts', correcto: 'Correcte! +20 punts', fallado: 'Has fallat', siguientePregunta: 'Següent', resultadoPractica: 'Resultat de pràctica', resultadoHoy: 'Resultat d’avui',
    acierto: 'Encert', fallo: 'Error', aciertosDe: '{n} de 5 encerts', compartir: 'Comparteix el resultat', partida: 'partida', partidas: 'partides', aciertosHist: 'd’encerts històrics',
    ordenaMas: 'Ordena de més a menys.', bien: 'Bé', pusiste: 'Hi vas posar {n}', perfecto: 'Perfecte! Cinc de cinc', enSuSitio: '{n} de 5 al seu lloc', ordenCorrecto: 'Ordre correcte', arrastra: 'Arrossega o fes servir les fletxes', provincias: 'Províncies', comunidades: 'Comunitats', subir: 'Puja {n}', bajar: 'Baixa {n}',
    esCorrecto: 'Correcte!', eraLa: 'La resposta era', intentoDe: 'Intent {i} de {n}', enJuego: 'En joc · {p} punts', intento: 'intent', intentos: 'intents', seisFallos: '6 errors', verFicha: 'Mostra la seva fitxa', eligeProvincia: 'Tria una província', eligeProvinciaOpt: 'Tria província', probar: 'Prova', pistasRes: 'Pistes i resultats', pistasInt: 'Pistes i intents anteriors', yaProbaste: 'Ja has provat {n}.', kmHacia: '{km} km cap al {h}',
    pista: 'Pista', referencia: 'Referència', intentoPuntos: 'Intent {i} de 3 · {p} punts en joc', primeraPista: 'Primera pista', ultimaPista: 'Última pista', acertadaFallo: 'Encertada amb {n} error', acertadaFallos: 'Encertada amb {n} errors', aLaPrimera: 'A la primera!', sinIntentos: 'Sense intents', evolucion: 'Evolució anual', escalaRelativa: ' en escala relativa de 0 a 100',
    tuRespuestaEn: 'La teva resposta en {u}', unPasoMenos: 'Un pas menys', unPasoMas: 'Un pas més', ajustar: 'Ajusta la xifra', escribeCifra: 'Escriu una xifra entre {min} i {max}{dec}.', conDecimal: ' amb fins a {n} decimal', conDecimales: ' amb fins a {n} decimals', sinDecimales: ' sense decimals', exacto: 'Exacte!', porDebajo: 'T’has quedat per sota', tePasaste: 'T’has passat', tuRespuesta: 'La teva resposta', tu: 'Tu', datoPublicado: 'Dada publicada',
    eligeAno: 'Tria un any', anoAntes: 'Un any abans', anoDespues: 'Un any després', esEsteAno: 'És aquest any', aAno: 'A {n} any', aAnos: 'A {n} anys', tuRespuestaFue: 'La teva resposta va ser {y}.',
    diaSeguido: 'dia seguit', diasSeguidos: 'dies seguits', mejorRacha: 'La teva millor ratxa: {n} dies', mejorRachaUno: 'La teva millor ratxa: 1 dia', juegaHoy: 'Juga avui per començar la teva ratxa', volverHoy: 'Torna a avui', tituloPractica: 'Pràctica', llevas: 'Portes {n} punts', llevasUno: 'Portes 1 punt', porJugar: 'Per jugar', hoy: 'Avui', juego: 'joc', juegosN: 'jocs', todosHechos: 'Tots fets! Demà, més.', seguir: 'Continua', empezar: 'Comença', resultado: 'Resultat', totalPie: 'punts de {max} · {h} de {j} jocs · ratxa de {v} {d}', dia: 'dia', diasN: 'dies', compartirBoton: 'Comparteix', guardarImagen: 'Desa la imatge', puntosSr: ' punts', marca: 'Com va Espanya?',
  },
  gl: {
    meses: ['xan.', 'feb.', 'mar.', 'abr.', 'maio', 'xuño', 'xul.', 'ago.', 'set.', 'out.', 'nov.', 'dec.'], dias: ['domingo', 'luns', 'martes', 'mércores', 'xoves', 'venres', 'sábado'], letras: ['D', 'L', 'M', 'M', 'X', 'V', 'S'],
    errorCarga: 'Non se puideron cargar os datos.', falloDefecto: 'Non se puido cargar o xogo. Volve tentalo nun momento.', volverCargar: 'Volver cargar', puntosDe: 'puntos de {de}', repetir: 'Repetir', practicarEl: 'Practicar o {f}', masPractica: 'Máis práctica', juegosHoy: 'Xogos de hoxe',
    siguiente: 'Seguinte: {n}', verResultado: 'Ver o meu resultado do día', verResultadoCorto: 'Ver o resultado', practicar: 'Practicar', practica: 'Práctica', numero: 'N.º {n}', volverPractica: 'Volver á práctica', copiado: 'Copiado', copiaResultado: 'Copia o teu resultado', puntosTitulo: '{n} · {p} puntos',
    datoDe: '{p}', noHay: 'Hoxe non hai xogo: faltan datos. Volve mañá.', faltanDatos: 'Hoxe faltan datos para este xogo.', verDato: 'Ver o dato', comprobar: 'Comprobar',
    faltan5: 'Faltan datos para as cinco preguntas.', preguntaDe: 'Pregunta {i} de 5 · {p} puntos', correcto: 'Correcto! +20 puntos', fallado: 'Fallaches', siguientePregunta: 'Seguinte', resultadoPractica: 'Resultado de práctica', resultadoHoy: 'Resultado de hoxe',
    acierto: 'Acerto', fallo: 'Fallo', aciertosDe: '{n} de 5 acertos', compartir: 'Compartir resultado', partida: 'partida', partidas: 'partidas', aciertosHist: 'de acertos históricos',
    ordenaMas: 'Ordena de máis a menos.', bien: 'Ben', pusiste: 'Puxeches {n}', perfecto: 'Perfecto! Cinco de cinco', enSuSitio: '{n} de 5 no seu sitio', ordenCorrecto: 'Orde correcta', arrastra: 'Arrastra ou usa as frechas', provincias: 'Provincias', comunidades: 'Comunidades', subir: 'Subir {n}', bajar: 'Baixar {n}',
    esCorrecto: 'Correcto!', eraLa: 'A resposta era', intentoDe: 'Intento {i} de {n}', enJuego: 'En xogo · {p} puntos', intento: 'intento', intentos: 'intentos', seisFallos: '6 fallos', verFicha: 'Ver a súa ficha', eligeProvincia: 'Escolle unha provincia', eligeProvinciaOpt: 'Escolle provincia', probar: 'Probar', pistasRes: 'Pistas e resultados', pistasInt: 'Pistas e intentos anteriores', yaProbaste: 'Xa probaches {n}.', kmHacia: '{km} km cara ao {h}',
    pista: 'Pista', referencia: 'Referencia', intentoPuntos: 'Intento {i} de 3 · {p} puntos en xogo', primeraPista: 'Primeira pista', ultimaPista: 'Última pista', acertadaFallo: 'Acertada con {n} fallo', acertadaFallos: 'Acertada con {n} fallos', aLaPrimera: 'Á primeira!', sinIntentos: 'Sen intentos', evolucion: 'Evolución anual', escalaRelativa: ' en escala relativa de 0 a 100',
    tuRespuestaEn: 'A túa resposta en {u}', unPasoMenos: 'Un paso menos', unPasoMas: 'Un paso máis', ajustar: 'Axustar a cifra', escribeCifra: 'Escribe unha cifra entre {min} e {max}{dec}.', conDecimal: ' con ata {n} decimal', conDecimales: ' con ata {n} decimais', sinDecimales: ' sen decimais', exacto: 'Exacto!', porDebajo: 'Quedaches por debaixo', tePasaste: 'Pasácheste', tuRespuesta: 'A túa resposta', tu: 'Ti', datoPublicado: 'Dato publicado',
    eligeAno: 'Escolle un ano', anoAntes: 'Un ano antes', anoDespues: 'Un ano despois', esEsteAno: 'É este ano', aAno: 'A {n} ano', aAnos: 'A {n} anos', tuRespuestaFue: 'A túa resposta foi {y}.',
    diaSeguido: 'día seguido', diasSeguidos: 'días seguidos', mejorRacha: 'A túa mellor racha: {n} días', mejorRachaUno: 'A túa mellor racha: 1 día', juegaHoy: 'Xoga hoxe para comezar a túa racha', volverHoy: 'Volver a hoxe', tituloPractica: 'Práctica', llevas: 'Levas {n} puntos', llevasUno: 'Levas 1 punto', porJugar: 'Por xogar', hoy: 'Hoxe', juego: 'xogo', juegosN: 'xogos', todosHechos: 'Todos feitos! Mañá, máis.', seguir: 'Seguir', empezar: 'Comezar', resultado: 'Resultado', totalPie: 'puntos de {max} · {h} de {j} xogos · racha de {v} {d}', dia: 'día', diasN: 'días', compartirBoton: 'Compartir', guardarImagen: 'Gardar imaxe', puntosSr: ' puntos', marca: 'Como vai España?',
  },
  eu: {
    meses: ['urt.', 'ots.', 'mar.', 'api.', 'mai.', 'eka.', 'uzt.', 'abu.', 'ira.', 'urr.', 'aza.', 'abe.'], dias: ['igandea', 'astelehena', 'asteartea', 'asteazkena', 'osteguna', 'ostirala', 'larunbata'], letras: ['Ig', 'Al', 'Ar', 'Az', 'Og', 'Or', 'Lr'],
    errorCarga: 'Ezin izan dira datuak kargatu.', falloDefecto: 'Ezin izan da jokoa kargatu. Saiatu berriro une batean.', volverCargar: 'Kargatu berriro', puntosDe: 'puntu, {de}etik', repetir: 'Errepikatu', practicarEl: 'Praktikatu: {f}', masPractica: 'Praktika gehiago', juegosHoy: 'Gaurko jokoak',
    siguiente: 'Hurrengoa: {n}', verResultado: 'Ikusi nire eguneko emaitza', verResultadoCorto: 'Ikusi emaitza', practicar: 'Praktikatu', practica: 'Praktika', numero: '{n}. zk.', volverPractica: 'Itzuli praktikara', copiado: 'Kopiatuta', copiaResultado: 'Kopiatu zure emaitza', puntosTitulo: '{n} · {p} puntu',
    datoDe: '{p}', noHay: 'Gaur ez dago jokorik: datuak falta dira. Itzuli bihar.', faltanDatos: 'Gaur datuak falta dira joko honetarako.', verDato: 'Ikusi datua', comprobar: 'Egiaztatu',
    faltan5: 'Datuak falta dira bost galderetarako.', preguntaDe: '{i}. galdera (5) · {p} puntu', correcto: 'Zuzena! +20 puntu', fallado: 'Huts egin duzu', siguientePregunta: 'Hurrengoa', resultadoPractica: 'Praktikaren emaitza', resultadoHoy: 'Gaurko emaitza',
    acierto: 'Asmatua', fallo: 'Hutsa', aciertosDe: '5etik {n} asmatuta', compartir: 'Partekatu emaitza', partida: 'partida', partidas: 'partida', aciertosHist: 'asmatze historikoak',
    ordenaMas: 'Ordenatu gehienetik gutxienera.', bien: 'Ondo', pusiste: 'Zuk: {n}.', perfecto: 'Bikain! Bostetik bost', enSuSitio: '5etik {n} bere lekuan', ordenCorrecto: 'Ordena zuzena', arrastra: 'Arrastatu edo erabili geziak', provincias: 'Probintziak', comunidades: 'Erkidegoak', subir: 'Igo: {n}', bajar: 'Jaitsi: {n}',
    esCorrecto: 'Zuzena!', eraLa: 'Erantzuna:', intentoDe: '{i}. saiakera ({n})', enJuego: 'Jokoan · {p} puntu', intento: 'saiakera', intentos: 'saiakera', seisFallos: '6 huts', verFicha: 'Ikusi bere fitxa', eligeProvincia: 'Aukeratu probintzia bat', eligeProvinciaOpt: 'Aukeratu probintzia', probar: 'Probatu', pistasRes: 'Pistak eta emaitzak', pistasInt: 'Pistak eta aurreko saiakerak', yaProbaste: 'Dagoeneko probatu duzu: {n}.', kmHacia: '{km} km · {h}',
    pista: 'Arrastoa', referencia: 'Erreferentzia', intentoPuntos: '{i}. saiakera (3) · {p} puntu jokoan', primeraPista: 'Lehen pista', ultimaPista: 'Azken pista', acertadaFallo: 'Asmatuta, huts {n}ekin', acertadaFallos: 'Asmatuta, {n} hutsekin', aLaPrimera: 'Lehen aldian!', sinIntentos: 'Saiakerarik gabe', evolucion: 'Urteko bilakaera', escalaRelativa: ', 0tik 100erako eskala erlatiboan',
    tuRespuestaEn: 'Zure erantzuna ({u})', unPasoMenos: 'Urrats bat gutxiago', unPasoMas: 'Urrats bat gehiago', ajustar: 'Doitu zifra', escribeCifra: 'Idatzi zifra bat, {min} eta {max} artean{dec}.', conDecimal: ', gehienez hamartar {n}ekin', conDecimales: ', gehienez {n} hamartarrekin', sinDecimales: ', hamartarrik gabe', exacto: 'Zehatz-mehatz!', porDebajo: 'Behetik geratu zara', tePasaste: 'Pasatu egin zara', tuRespuesta: 'Zure erantzuna', tu: 'Zu', datoPublicado: 'Argitaratutako datua',
    eligeAno: 'Aukeratu urte bat', anoAntes: 'Urtebete lehenago', anoDespues: 'Urtebete geroago', esEsteAno: 'Urte hau da', aAno: 'Urte {n}eko aldea', aAnos: '{n} urteko aldea', tuRespuestaFue: 'Zure erantzuna: {y}.',
    diaSeguido: 'egun jarraian', diasSeguidos: 'egun jarraian', mejorRacha: 'Zure ratxarik onena: {n} egun', mejorRachaUno: 'Zure ratxarik onena: egun 1', juegaHoy: 'Jokatu gaur zure ratxa hasteko', volverHoy: 'Itzuli gaurera', tituloPractica: 'Praktika', llevas: '{n} puntu dituzu', llevasUno: 'Puntu 1 duzu', porJugar: 'Jokatzeko', hoy: 'Gaur', juego: 'joko', juegosN: 'joko', todosHechos: 'Denak eginda! Bihar, gehiago.', seguir: 'Jarraitu', empezar: 'Hasi', resultado: 'Emaitza', totalPie: 'puntu, {max}etik · {j}tik {h} joko · ratxa: {v} {d}', dia: 'egun', diasN: 'egun', compartirBoton: 'Partekatu', guardarImagen: 'Gorde irudia', puntosSr: ' puntu', marca: 'Nola dabil Espainia?',
  },
};
