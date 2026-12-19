// Juegos libres («Juega cuanto quieras»: La cadena, Contrarreloj y El mapa mudo) en las cinco lenguas: rutas, nombres,
// textos de cada página y los que escribe el navegador (scripts/juegos-libres.ts), que van en data-jgl-t como plantillas
// con {huecos}. Aquí el castellano va con las demás, para que las cinco tengan siempre la misma forma (lo comprueba
// la prueba de traducciones). Las preguntas y las cifras las escriben lib/juegos-libres.ts y lib/juego-calculo.ts.
import type { Idioma } from '../unidades';
import { RUTA_JUEGOS } from './juegos';

export const IDS_LIBRE = ['cadena', 'contrarreloj', 'mapa'] as const;
export type IdLibre = (typeof IDS_LIBRE)[number];
export type Lengua5 = 'es' | Idioma;
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const SLUG_LIBRE: Record<IdLibre, [string, string, string, string]> = {
  cadena: ['the-chain', 'la-cadena', 'a-cadea', 'katea'],
  contrarreloj: ['against-the-clock', 'contrarellotge', 'contra-o-reloxo', 'erlojuaren-aurka'],
  mapa: ['blank-map', 'mapa-mut', 'mapa-mudo', 'mapa-mutua'],
};
/** Un juego libre en la lengua (en castellano, /juegos/<id>/). */
export const libreHref = (l: Lengua5, id: IdLibre) => (l === 'es' ? `/juegos/${id}/` : `/${l}/${RUTA_JUEGOS[K[l]]}/${SLUG_LIBRE[id][K[l]]}/`);

export type PaginaLibre = { nombre: string; que: string; titulo: string; description: string; intro: string; como: string };
export type TextosLibres = {
  paginas: Record<IdLibre, PaginaLibre>;
  /** Portada: los dos apartados nuevos. */
  portada: { hoy: string; libres: string; libresSub: string; marcas: string; marcasSub: string; sinJugar: string; tuMarca: string; marcaCadena: string; marcaReloj: string; marcaMapa: string };
  /** Lo que se dice en la hoja «Cómo se juega» de todos los juegos libres. */
  reglas: string;
  /** Lo que escribe el navegador. */
  js: {
    cadena: string; vidas: string; tuMarca: string; aciertos: string; ronda: string; tiempo: string; de: string;
    empezar: string; otraPartida: string; retar: string; tema: string; alAzar: string; comunidades: string;
    marcaNueva: string; finPartida: string; marcaAnterior: string; marcaEs: string; unAcierto: string; nAciertos: string;
    anteriorBien: string; anteriorMal: string; tusRespuestas: string; verDato: string; verTodos: string;
    reto: string; retoTexto: string; aceptar: string; partidaNueva: string; retoGanado: string; retoPerdido: string; retoEmpate: string; compartirTexto: string;
    relojListo: string; seAcabo: string; segundos: string;
    tocaMapa: string; enQueProvincia: string; confirmar: string; siguiente: string; bien: string; eraAqui: string; hasTocado: string;
    provincias: string; ciudades: string; descubiertas: string; mapa: string; leyendaBien: string; leyendaMal: string;
    sinDatos: string;
  };
};

export const TEXTOS_LIBRES: Record<Lengua5, TextosLibres> = {
  es: {
    paginas: {
      cadena: { nombre: 'La cadena', que: 'Encadena aciertos: tienes tres vidas.', titulo: 'La cadena: el juego sin fin con datos de España', description: '¿Es el alquiler más caro en Burgos o en Palencia? Encadena todas las comparaciones que puedas entre provincias con el último dato publicado. Partidas sin límite.', intro: 'Compara cada lugar con el anterior. Tienes tres vidas.', como: 'Verás la cifra de un lugar y tendrás que decir si en el siguiente es más o menos. Al contestar se enseña la cifra y ese lugar pasa a ser la referencia de la pregunta siguiente. Cada acierto alarga la cadena; con el tercer fallo se acaba. Puedes elegir el tema (alquiler, paro, renta, pensiones y muchos más) y jugar todas las veces que quieras.' },
      contrarreloj: { nombre: 'Contrarreloj', que: 'Todas las preguntas que puedas en 60 segundos.', titulo: 'Contrarreloj: 60 segundos de preguntas con datos de España', description: 'Sesenta segundos y preguntas de más o menos con los datos oficiales de España: paro, precios, pensiones, vivienda… ¿Cuántas aciertas? Partidas sin límite.', intro: 'Tienes 60 segundos. Responde todas las que puedas.', como: 'El reloj empieza cuando pulsas «Empezar». Cada pregunta tiene dos respuestas: toca una y pasa a la siguiente. Los fallos no restan, pero el tiempo corre. Al acabar verás todas las respuestas con su cifra, su periodo y su fuente.' },
      mapa: { nombre: 'El mapa mudo', que: 'Toca el lugar en el mapa.', titulo: 'El mapa mudo: sitúa provincias, comunidades y ciudades de España', description: 'Un mapa de España sin nombres y diez lugares por situar: provincias, comunidades autónomas o ciudades. ¿Cuántos aciertas? Partidas sin límite.', intro: 'Diez lugares por situar en un mapa sin nombres.', como: 'Toca en el mapa la provincia que se pide y pulsa «Confirmar». En «Comunidades» vale cualquier provincia de la comunidad. En «Ciudades» hay que tocar la provincia en la que está la ciudad. Son diez rondas. Con el teclado puedes recorrer las provincias con el tabulador y elegir con Intro.' },
    },
    portada: { hoy: 'Hoy', libres: 'Juega cuanto quieras', libresSub: 'Partidas sin límite, con los mismos datos. No cuentan para la racha diaria.', marcas: 'Tus marcas', marcasSub: 'Se guardan en este aparato, sin cuenta.', sinJugar: 'Sin jugar', tuMarca: 'Tu marca: {n}', marcaCadena: 'mejor cadena', marcaReloj: 'aciertos en 60 s', marcaMapa: 'de 10 en el mapa' },
    reglas: 'Es una partida libre: puedes repetirla todas las veces que quieras y no cuenta para la racha diaria. Tu marca se guarda en este dispositivo. Las cifras son las del último dato publicado por cada fuente.',
    js: {
      cadena: 'Cadena', vidas: 'Vidas', tuMarca: 'Tu marca', aciertos: 'Aciertos', ronda: 'Ronda', tiempo: 'Tiempo', de: '{a} de {b}',
      empezar: 'Empezar', otraPartida: 'Otra partida', retar: 'Retar a alguien', tema: 'Tema', alAzar: 'Al azar', comunidades: 'comunidades',
      marcaNueva: 'Marca nueva', finPartida: 'Fin de la partida', marcaAnterior: 'Tu marca anterior era {n}.', marcaEs: 'Tu marca es {n}.', unAcierto: 'acierto', nAciertos: 'aciertos',
      anteriorBien: 'La anterior, bien', anteriorMal: 'La anterior, mal', tusRespuestas: 'Tus respuestas', verDato: 'Ver el dato en la web', verTodos: 'Ver todos los lugares',
      reto: 'Te han retado', retoTexto: 'Alguien ha hecho {n} en esta misma partida. ¿Llegas más lejos?', aceptar: 'Aceptar el reto', partidaNueva: 'Jugar otra partida', retoGanado: 'Reto superado: {n} frente a {m}.', retoPerdido: 'Reto no superado: {n} frente a {m}.', retoEmpate: 'Empate en el reto: {n}.', compartirTexto: '{juego}, de ¿Cómo va España?: he hecho {n}. ¿Llegas más lejos?',
      relojListo: 'El reloj empieza cuando pulses.', seAcabo: 'Se acabó el tiempo', segundos: 'segundos',
      tocaMapa: 'Toca en el mapa', enQueProvincia: '¿En qué provincia está?', confirmar: 'Confirmar', siguiente: 'Siguiente', bien: '¡Bien!', eraAqui: 'Está marcada en amarillo.', hasTocado: 'Has tocado {n}.',
      provincias: 'Provincias', ciudades: 'Ciudades', descubiertas: 'Provincias acertadas alguna vez: {n} de 50', mapa: 'Mapa de España sin nombres', leyendaBien: 'Acertada', leyendaMal: 'Fallada',
      sinDatos: 'Ahora mismo faltan datos para este juego. Vuelve a intentarlo en un momento.',
    },
  },
  en: {
    paginas: {
      cadena: { nombre: 'The chain', que: 'Chain right answers: you have three lives.', titulo: 'The chain: the endless game with Spanish data', description: 'Is rent higher in Burgos or in Palencia? Chain as many province comparisons as you can with the latest published figure. Unlimited games.', intro: 'Compare each place with the previous one. You have three lives.', como: 'You will see the figure for one place and must say whether the next one is more or less. When you answer, the figure is shown and that place becomes the reference for the next question. Each right answer makes the chain longer; the third miss ends it. You can choose the topic (rent, unemployment, income, pensions and many more) and play as often as you like.' },
      contrarreloj: { nombre: 'Against the clock', que: 'As many questions as you can in 60 seconds.', titulo: 'Against the clock: 60 seconds of questions with Spanish data', description: 'Sixty seconds of more-or-less questions with official Spanish data: unemployment, prices, pensions, housing… How many can you get right? Unlimited games.', intro: 'You have 60 seconds. Answer as many as you can.', como: 'The clock starts when you press “Start”. Each question has two answers: tap one and move on to the next. Misses do not subtract, but time keeps running. At the end you will see every answer with its figure, period and source.' },
      mapa: { nombre: 'The blank map', que: 'Tap the place on the map.', titulo: 'The blank map: place Spain’s provinces, regions and cities', description: 'A map of Spain with no names and ten places to find: provinces, autonomous regions or cities. How many can you get right? Unlimited games.', intro: 'Ten places to find on a map with no names.', como: 'Tap the province you are asked for on the map and press “Confirm”. In “Regions”, any province of the region counts. In “Cities”, tap the province where the city is. There are ten rounds. With the keyboard you can move through the provinces with Tab and choose with Enter.' },
    },
    portada: { hoy: 'Today', libres: 'Play as much as you like', libresSub: 'Unlimited games with the same data. They do not count towards the daily streak.', marcas: 'Your bests', marcasSub: 'Saved on this device, with no account.', sinJugar: 'Not played', tuMarca: 'Your best: {n}', marcaCadena: 'longest chain', marcaReloj: 'right in 60 s', marcaMapa: 'out of 10 on the map' },
    reglas: 'This is a free game: you can replay it as often as you like and it does not count towards the daily streak. Your best is saved on this device. The figures are the latest published by each source.',
    js: {
      cadena: 'Chain', vidas: 'Lives', tuMarca: 'Your best', aciertos: 'Right', ronda: 'Round', tiempo: 'Time', de: '{a} of {b}',
      empezar: 'Start', otraPartida: 'Play again', retar: 'Challenge someone', tema: 'Topic', alAzar: 'Random', comunidades: 'regions',
      marcaNueva: 'New best', finPartida: 'Game over', marcaAnterior: 'Your previous best was {n}.', marcaEs: 'Your best is {n}.', unAcierto: 'right answer', nAciertos: 'right answers',
      anteriorBien: 'Previous one: right', anteriorMal: 'Previous one: wrong', tusRespuestas: 'Your answers', verDato: 'See the figure on the site', verTodos: 'See all the places',
      reto: 'You have been challenged', retoTexto: 'Someone scored {n} in this very game. Can you beat it?', aceptar: 'Accept the challenge', partidaNueva: 'Play another game', retoGanado: 'Challenge beaten: {n} against {m}.', retoPerdido: 'Challenge not beaten: {n} against {m}.', retoEmpate: 'Challenge tied: {n}.', compartirTexto: '{juego}, from How is Spain doing?: I scored {n}. Can you beat it?',
      relojListo: 'The clock starts when you press.', seAcabo: 'Time is up', segundos: 'seconds',
      tocaMapa: 'Tap on the map', enQueProvincia: 'Which province is it in?', confirmar: 'Confirm', siguiente: 'Next', bien: 'Right!', eraAqui: 'It is marked in yellow.', hasTocado: 'You tapped {n}.',
      provincias: 'Provinces', ciudades: 'Cities', descubiertas: 'Provinces you have ever got right: {n} of 50', mapa: 'Map of Spain with no names', leyendaBien: 'Right', leyendaMal: 'Wrong',
      sinDatos: 'Data for this game are missing right now. Try again in a moment.',
    },
  },
  ca: {
    paginas: {
      cadena: { nombre: 'La cadena', que: 'Encadena encerts: tens tres vides.', titulo: 'La cadena: el joc sense fi amb dades d’Espanya', description: 'És més car el lloguer a Burgos o a Palència? Encadena totes les comparacions que puguis entre províncies amb l’última dada publicada. Partides sense límit.', intro: 'Compara cada lloc amb l’anterior. Tens tres vides.', como: 'Veuràs la xifra d’un lloc i hauràs de dir si al següent és més o menys. En respondre es mostra la xifra i aquest lloc passa a ser la referència de la pregunta següent. Cada encert allarga la cadena; amb el tercer error s’acaba. Pots triar el tema (lloguer, atur, renda, pensions i molts més) i jugar tantes vegades com vulguis.' },
      contrarreloj: { nombre: 'Contrarellotge', que: 'Totes les preguntes que puguis en 60 segons.', titulo: 'Contrarellotge: 60 segons de preguntes amb dades d’Espanya', description: 'Seixanta segons i preguntes de més o menys amb les dades oficials d’Espanya: atur, preus, pensions, habitatge… Quantes n’encertes? Partides sense límit.', intro: 'Tens 60 segons. Respon totes les que puguis.', como: 'El rellotge comença quan prems «Comença». Cada pregunta té dues respostes: toca’n una i passa a la següent. Els errors no resten, però el temps corre. En acabar veuràs totes les respostes amb la xifra, el període i la font.' },
      mapa: { nombre: 'El mapa mut', que: 'Toca el lloc al mapa.', titulo: 'El mapa mut: situa províncies, comunitats i ciutats d’Espanya', description: 'Un mapa d’Espanya sense noms i deu llocs per situar: províncies, comunitats autònomes o ciutats. Quants n’encertes? Partides sense límit.', intro: 'Deu llocs per situar en un mapa sense noms.', como: 'Toca al mapa la província que es demana i prem «Confirma». A «Comunitats» val qualsevol província de la comunitat. A «Ciutats» cal tocar la província on és la ciutat. Són deu rondes. Amb el teclat pots recórrer les províncies amb el tabulador i triar amb Retorn.' },
    },
    portada: { hoy: 'Avui', libres: 'Juga tant com vulguis', libresSub: 'Partides sense límit, amb les mateixes dades. No compten per a la ratxa diària.', marcas: 'Les teves marques', marcasSub: 'Es desen en aquest aparell, sense compte.', sinJugar: 'Sense jugar', tuMarca: 'La teva marca: {n}', marcaCadena: 'millor cadena', marcaReloj: 'encerts en 60 s', marcaMapa: 'de 10 al mapa' },
    reglas: 'És una partida lliure: la pots repetir tantes vegades com vulguis i no compta per a la ratxa diària. La teva marca es desa en aquest dispositiu. Les xifres són les de l’última dada publicada per cada font.',
    js: {
      cadena: 'Cadena', vidas: 'Vides', tuMarca: 'La teva marca', aciertos: 'Encerts', ronda: 'Ronda', tiempo: 'Temps', de: '{a} de {b}',
      empezar: 'Comença', otraPartida: 'Una altra partida', retar: 'Repta algú', tema: 'Tema', alAzar: 'A l’atzar', comunidades: 'comunitats',
      marcaNueva: 'Marca nova', finPartida: 'Fi de la partida', marcaAnterior: 'La teva marca anterior era {n}.', marcaEs: 'La teva marca és {n}.', unAcierto: 'encert', nAciertos: 'encerts',
      anteriorBien: 'L’anterior, bé', anteriorMal: 'L’anterior, malament', tusRespuestas: 'Les teves respostes', verDato: 'Mostra la dada al web', verTodos: 'Mostra tots els llocs',
      reto: 'T’han reptat', retoTexto: 'Algú ha fet {n} en aquesta mateixa partida. Arribes més lluny?', aceptar: 'Accepta el repte', partidaNueva: 'Juga una altra partida', retoGanado: 'Repte superat: {n} davant de {m}.', retoPerdido: 'Repte no superat: {n} davant de {m}.', retoEmpate: 'Empat en el repte: {n}.', compartirTexto: '{juego}, de Com va Espanya?: n’he fet {n}. Arribes més lluny?',
      relojListo: 'El rellotge comença quan premis.', seAcabo: 'S’ha acabat el temps', segundos: 'segons',
      tocaMapa: 'Toca al mapa', enQueProvincia: 'A quina província és?', confirmar: 'Confirma', siguiente: 'Següent', bien: 'Bé!', eraAqui: 'Està marcada en groc.', hasTocado: 'Has tocat {n}.',
      provincias: 'Províncies', ciudades: 'Ciutats', descubiertas: 'Províncies encertades alguna vegada: {n} de 50', mapa: 'Mapa d’Espanya sense noms', leyendaBien: 'Encertada', leyendaMal: 'Fallada',
      sinDatos: 'Ara mateix falten dades per a aquest joc. Torna-ho a provar d’aquí a un moment.',
    },
  },
  gl: {
    paginas: {
      cadena: { nombre: 'A cadea', que: 'Encadea acertos: tes tres vidas.', titulo: 'A cadea: o xogo sen fin con datos de España', description: 'É máis caro o alugamento en Burgos ou en Palencia? Encadea todas as comparacións que poidas entre provincias co último dato publicado. Partidas sen límite.', intro: 'Compara cada lugar co anterior. Tes tres vidas.', como: 'Verás a cifra dun lugar e terás que dicir se no seguinte é máis ou menos. Ao responder amósase a cifra e ese lugar pasa a ser a referencia da pregunta seguinte. Cada acerto alonga a cadea; co terceiro fallo acábase. Podes escoller o tema (alugamento, paro, renda, pensións e moitos máis) e xogar todas as veces que queiras.' },
      contrarreloj: { nombre: 'Contra o reloxo', que: 'Todas as preguntas que poidas en 60 segundos.', titulo: 'Contra o reloxo: 60 segundos de preguntas con datos de España', description: 'Sesenta segundos e preguntas de máis ou menos cos datos oficiais de España: paro, prezos, pensións, vivenda… Cantas acertas? Partidas sen límite.', intro: 'Tes 60 segundos. Responde todas as que poidas.', como: 'O reloxo comeza cando premes «Comezar». Cada pregunta ten dúas respostas: toca unha e pasa á seguinte. Os fallos non restan, pero o tempo corre. Ao rematar verás todas as respostas coa súa cifra, o seu período e a súa fonte.' },
      mapa: { nombre: 'O mapa mudo', que: 'Toca o lugar no mapa.', titulo: 'O mapa mudo: sitúa provincias, comunidades e cidades de España', description: 'Un mapa de España sen nomes e dez lugares por situar: provincias, comunidades autónomas ou cidades. Cantos acertas? Partidas sen límite.', intro: 'Dez lugares por situar nun mapa sen nomes.', como: 'Toca no mapa a provincia que se pide e preme «Confirmar». En «Comunidades» vale calquera provincia da comunidade. En «Cidades» hai que tocar a provincia na que está a cidade. Son dez roldas. Co teclado podes percorrer as provincias co tabulador e escoller con Intro.' },
    },
    portada: { hoy: 'Hoxe', libres: 'Xoga canto queiras', libresSub: 'Partidas sen límite, cos mesmos datos. Non contan para a racha diaria.', marcas: 'As túas marcas', marcasSub: 'Gárdanse neste aparello, sen conta.', sinJugar: 'Sen xogar', tuMarca: 'A túa marca: {n}', marcaCadena: 'mellor cadea', marcaReloj: 'acertos en 60 s', marcaMapa: 'de 10 no mapa' },
    reglas: 'É unha partida libre: podes repetila todas as veces que queiras e non conta para a racha diaria. A túa marca gárdase neste dispositivo. As cifras son as do último dato publicado por cada fonte.',
    js: {
      cadena: 'Cadea', vidas: 'Vidas', tuMarca: 'A túa marca', aciertos: 'Acertos', ronda: 'Rolda', tiempo: 'Tempo', de: '{a} de {b}',
      empezar: 'Comezar', otraPartida: 'Outra partida', retar: 'Retar a alguén', tema: 'Tema', alAzar: 'Ao chou', comunidades: 'comunidades',
      marcaNueva: 'Marca nova', finPartida: 'Fin da partida', marcaAnterior: 'A túa marca anterior era {n}.', marcaEs: 'A túa marca é {n}.', unAcierto: 'acerto', nAciertos: 'acertos',
      anteriorBien: 'A anterior, ben', anteriorMal: 'A anterior, mal', tusRespuestas: 'As túas respostas', verDato: 'Ver o dato na web', verTodos: 'Ver todos os lugares',
      reto: 'Retáronte', retoTexto: 'Alguén fixo {n} nesta mesma partida. Chegas máis lonxe?', aceptar: 'Aceptar o reto', partidaNueva: 'Xogar outra partida', retoGanado: 'Reto superado: {n} fronte a {m}.', retoPerdido: 'Reto non superado: {n} fronte a {m}.', retoEmpate: 'Empate no reto: {n}.', compartirTexto: '{juego}, de Como vai España?: fixen {n}. Chegas máis lonxe?',
      relojListo: 'O reloxo comeza cando premas.', seAcabo: 'Acabouse o tempo', segundos: 'segundos',
      tocaMapa: 'Toca no mapa', enQueProvincia: 'En que provincia está?', confirmar: 'Confirmar', siguiente: 'Seguinte', bien: 'Ben!', eraAqui: 'Está marcada en amarelo.', hasTocado: 'Tocaches {n}.',
      provincias: 'Provincias', ciudades: 'Cidades', descubiertas: 'Provincias acertadas algunha vez: {n} de 50', mapa: 'Mapa de España sen nomes', leyendaBien: 'Acertada', leyendaMal: 'Fallada',
      sinDatos: 'Agora mesmo faltan datos para este xogo. Volve tentalo nun momento.',
    },
  },
  eu: {
    paginas: {
      cadena: { nombre: 'Katea', que: 'Kateatu asmatzeak: hiru bizitza dituzu.', titulo: 'Katea: Espainiako datuekin amaierarik gabeko jokoa', description: 'Alokairua garestiagoa da Burgosen ala Palentzian? Kateatu ahal dituzun probintzien arteko konparazio guztiak, argitaratutako azken datuarekin. Mugarik gabeko partidak.', intro: 'Alderatu leku bakoitza aurrekoarekin. Hiru bizitza dituzu.', como: 'Leku baten zifra ikusiko duzu, eta hurrengoan gehiago ala gutxiago den esan beharko duzu. Erantzutean zifra erakusten da, eta leku hori hurrengo galderaren erreferentzia bihurtzen da. Asmatze bakoitzak katea luzatzen du; hirugarren hutsarekin amaitzen da. Gaia aukera dezakezu (alokairua, langabezia, errenta, pentsioak eta beste asko) eta nahi adina aldiz jokatu.' },
      contrarreloj: { nombre: 'Erlojuaren aurka', que: 'Ahal dituzun galdera guztiak 60 segundotan.', titulo: 'Erlojuaren aurka: 60 segundoko galderak Espainiako datuekin', description: 'Hirurogei segundo eta gehiago ala gutxiago galderak Espainiako datu ofizialekin: langabezia, prezioak, pentsioak, etxebizitza… Zenbat asmatuko dituzu? Mugarik gabeko partidak.', intro: '60 segundo dituzu. Erantzun ahal dituzun guztiak.', como: 'Erlojua «Hasi» sakatzean hasten da. Galdera bakoitzak bi erantzun ditu: ukitu bat eta hurrengora pasatuko zara. Hutsek ez dute kentzen, baina denbora aurrera doa. Amaitzean erantzun guztiak ikusiko dituzu, bakoitza bere zifra, aldi eta iturriarekin.' },
      mapa: { nombre: 'Mapa mutua', que: 'Ukitu lekua mapan.', titulo: 'Mapa mutua: kokatu Espainiako probintziak, erkidegoak eta hiriak', description: 'Izenik gabeko Espainiako mapa bat eta kokatzeko hamar leku: probintziak, autonomia-erkidegoak edo hiriak. Zenbat asmatuko dituzu? Mugarik gabeko partidak.', intro: 'Hamar leku kokatzeko, izenik gabeko mapa batean.', como: 'Ukitu mapan eskatzen den probintzia eta sakatu «Berretsi». «Erkidegoak» moduan, erkidegoko edozein probintziak balio du. «Hiriak» moduan, hiria dagoen probintzia ukitu behar da. Hamar txanda dira. Teklatuarekin, tabuladorearekin mugi zaitezke probintzietan eta Sartu teklarekin aukeratu.' },
    },
    portada: { hoy: 'Gaur', libres: 'Jokatu nahi adina', libresSub: 'Mugarik gabeko partidak, datu berberekin. Ez dute eguneroko ratxarako balio.', marcas: 'Zure markak', marcasSub: 'Gailu honetan gordetzen dira, konturik gabe.', sinJugar: 'Jokatu gabe', tuMarca: 'Zure marka: {n}', marcaCadena: 'katerik luzeena', marcaReloj: 'asmatze 60 s-tan', marcaMapa: '10etik, mapan' },
    reglas: 'Partida librea da: nahi adina aldiz errepika dezakezu, eta ez du eguneroko ratxarako balio. Zure marka gailu honetan gordetzen da. Zifrak iturri bakoitzak argitaratutako azken datuarenak dira.',
    js: {
      cadena: 'Katea', vidas: 'Bizitzak', tuMarca: 'Zure marka', aciertos: 'Asmatzeak', ronda: 'Txanda', tiempo: 'Denbora', de: '{a} / {b}',
      empezar: 'Hasi', otraPartida: 'Beste partida bat', retar: 'Desafiatu norbait', tema: 'Gaia', alAzar: 'Ausaz', comunidades: 'erkidegoak',
      marcaNueva: 'Marka berria', finPartida: 'Partidaren amaiera', marcaAnterior: 'Zure aurreko marka: {n}.', marcaEs: 'Zure marka: {n}.', unAcierto: 'asmatze', nAciertos: 'asmatze',
      anteriorBien: 'Aurrekoa, ondo', anteriorMal: 'Aurrekoa, gaizki', tusRespuestas: 'Zure erantzunak', verDato: 'Ikusi datua webgunean', verTodos: 'Ikusi leku guztiak',
      reto: 'Desafioa egin dizute', retoTexto: 'Norbaitek {n} egin du partida honetan bertan. Urrunago iritsiko zara?', aceptar: 'Onartu desafioa', partidaNueva: 'Jokatu beste partida bat', retoGanado: 'Desafioa gaindituta: {n}, eta bestea {m}.', retoPerdido: 'Desafioa ez duzu gainditu: {n}, eta bestea {m}.', retoEmpate: 'Berdinketa desafioan: {n}.', compartirTexto: '{juego}, Nola dabil Espainia? webgunean: {n} egin dut. Urrunago iritsiko zara?',
      relojListo: 'Erlojua sakatzean hasiko da.', seAcabo: 'Denbora amaitu da', segundos: 'segundo',
      tocaMapa: 'Ukitu mapan', enQueProvincia: 'Zein probintziatan dago?', confirmar: 'Berretsi', siguiente: 'Hurrengoa', bien: 'Ondo!', eraAqui: 'Horiz markatuta dago.', hasTocado: '{n} ukitu duzu.',
      provincias: 'Probintziak', ciudades: 'Hiriak', descubiertas: 'Noizbait asmatutako probintziak: {n} / 50', mapa: 'Espainiako mapa, izenik gabe', leyendaBien: 'Asmatua', leyendaMal: 'Huts egina',
      sinDatos: 'Une honetan datuak falta dira joko honetarako. Saiatu berriro pixka bat barru.',
    },
  },
};

/** Los juegos libres con su nombre y su enlace en la lengua. */
export const libresL = (l: Lengua5) => IDS_LIBRE.map((id) => ({ id, nombre: TEXTOS_LIBRES[l].paginas[id].nombre, que: TEXTOS_LIBRES[l].paginas[id].que, enlace: libreHref(l, id) }));
