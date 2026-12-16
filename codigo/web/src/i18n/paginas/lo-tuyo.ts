// /lo-tuyo/ (tu lugar y tus datos, guardados en el navegador) en inglés, catalán, gallego y euskera. La página es un
// solo componente (src/components/lo-tuyo/LoTuyo.astro); el castellano sigue con sus textos de siempre. Lo guardado es
// lo mismo en todas las lenguas (localStorage). Las cuatro cifras del lugar llegan en castellano del Worker
// (/insertar/lugar/<id>.json) y se pasan a la lengua con src/lib/lo-tuyo-lengua.ts. Sin imports de node.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_LO_TUYO: Cuatro = ['your-data', 'el-teu', 'o-teu', 'zurea'];
export const loTuyoHref = (l: Idioma | 'es') => (l === 'es' ? '/lo-tuyo/' : `/${l}/${RUTA_LO_TUYO[K[l]]}/`);
/** El último dato de cada indicador, con su nombre y su formato en la lengua (src/pages/lo-tuyo/datos-[l].json.ts). */
export const datosTuyoHref = (l: Idioma) => `/lo-tuyo/datos-${l}.json`;

/** Lo que llega en castellano en las cuatro cifras del lugar, por su texto o por el indicador. */
export const CIFRAS_LUGAR_L = {
  nombres: {
    'poblacion': ['Population', 'Població', 'Poboación', 'Biztanleria'],
    'paro-registrado': ['Registered unemployment', 'Atur registrat', 'Paro rexistrado', 'Erregistratutako langabezia'],
    'alquiler-piso-fotocasa': ['Rent of an 80 m² flat', 'Lloguer d\'un pis de 80 m²', 'Aluguer dun piso de 80 m²', '80 m²-ko pisu baten alokairua'],
    'renta-media': ['Average income per person', 'Renda mitjana per persona', 'Renda media por persoa', 'Pertsona bakoitzeko batez besteko errenta'],
  } as Record<string, Cuatro>,
  unidades: {
    'habitantes': ['inhabitants', 'habitants', 'habitantes', 'biztanle'],
    'personas': ['people', 'persones', 'persoas', 'pertsona'],
    '€ al mes': ['€ a month', '€ al mes', '€ ao mes', '€ hilean'],
    '€ al año': ['€ a year', '€ l\'any', '€ ao ano', '€ urtean'],
  } as Record<string, Cuatro>,
  /** Los trozos del detalle, separados por « · »; {x} es una cifra y {y} un año. */
  desde: ['{x} since {y}', '{x} des de {y}', '{x} desde {y}', '{x} ({y} urteaz geroztik)'] as Cuatro,
  enUnAno: ['{x} in a year', '{x} en un any', '{x} nun ano', '{x} urtebetean'] as Cuatro,
  haceUnAno: ['A year ago: {x}', 'Fa un any: {x}', 'Hai un ano: {x}', 'Duela urtebete: {x}'] as Cuatro,
  espana: ['Spain: {x}', 'Espanya: {x}', 'España: {x}', 'Espainia: {x}'] as Cuatro,
  datoDe: ['Figure for {x}', 'Dada: {x}', 'Dato de {x}', 'Datua: {x}'] as Cuatro,
  fotocasa: ['according to the Fotocasa Real Estate Index', 'segons l\'Índex Immobiliari Fotocasa', 'segundo o Índice Inmobiliario Fotocasa', 'Fotocasa Higiezinen Indizearen arabera'] as Cuatro,
  tipos: {
    'municipio': ['Municipality', 'Municipi', 'Concello', 'Udalerria'],
    'provincia': ['Province', 'Província', 'Provincia', 'Probintzia'],
    'comunidad': ['Autonomous region', 'Comunitat autònoma', 'Comunidade autónoma', 'Autonomia-erkidegoa'],
  } as Record<string, Cuatro>,
};

/** Textos del script de la página (van en data-t). */
export type TextosTuyoJs = {
  nuevo: string; sinCifras: string; verDatos: string; cuantos: string; sinDatos: string; quitarX: string; quitado: string;
  lleno: string; anadeOtro: string; buscaUno: string; consultados: string; resultados: string; ninguno: string; guardar: string;
  guardarX: string; guardado: string; esTuLugar: string; sinLugar: string; yaNoLugar: string; borrado: string;
};

export type TextosTuyo = {
  title: string; description: string; portada: string; kicker: string; h1: string; lead: string; nota: string;
  tuLugar: string; cambiar: string; quitar: string; eligeLugar: string; phLugar: string; tusDatos: string; vacio: [string, string, string];
  anadeOtro: string; phDato: string; consultados: string; prefieres: [string, string, string]; borrar: string; js: TextosTuyoJs;
};

export const TUYO_UI: Record<Idioma, TextosTuyo> = {
  en: {
    title: 'Your data: your place and your figures', description: 'Your municipality and the figures you follow, on a single page with what is new marked. No account: it is only saved in your browser.',
    portada: 'Home', kicker: 'No account · only in this browser', h1: 'Your data',
    lead: 'Your place and the figures you save, on a single page. What has come out since your last visit is marked «New». Nothing is sent anywhere: if you change phone or clear the browser data, it starts from scratch.',
    nota: 'What you save here is the same in every language of the website.',
    tuLugar: 'Your place', cambiar: 'Change', quitar: 'Remove', eligeLugar: 'Choose your municipality, province or region', phLugar: 'Type a name, for example Palencia',
    tusDatos: 'Your figures', vacio: ['You have not saved any figure yet. Search for it here or, on the page of any indicator in Spanish, press ', '☆ Guardar en lo tuyo', '.'],
    anadeOtro: 'Add another figure: type its name', phDato: 'For example: rent, pensions, petrol', consultados: 'Some of the most viewed:',
    prefieres: ['Would you rather we alert you? ', 'Get your figures and your place by email or in the browser', ', when they come out or once a week (the alerts are in Spanish).'],
    borrar: 'Delete everything of yours from this browser',
    js: {
      nuevo: 'New', sinCifras: 'We could not bring the figures right now. Open the page of the place to see them.', verDatos: 'See the {n} figures for {l}',
      cuantos: '{n} of {m}', sinDatos: 'We could not bring the figures right now. Try again in a moment.', quitarX: 'Remove {x}', quitado: 'Removed: {x}.',
      lleno: 'You already have {m} figures, the maximum: remove one to add another.', anadeOtro: 'Add another figure: type its name', buscaUno: 'Search for a figure to save it',
      consultados: 'Some of the most viewed:', resultados: 'Results:', ninguno: 'We could not find any figure with that name.', guardar: '☆ Save', guardarX: 'Save {x}',
      guardado: 'Saved: {x}.', esTuLugar: '{l} is your place.', sinLugar: 'We could not find that place.', yaNoLugar: '{l} is no longer your place.',
      borrado: 'Deleted. This page no longer keeps anything of yours.',
    },
  },
  ca: {
    title: 'El teu: el teu lloc i les teves dades', description: 'El teu municipi i les dades que segueixes, en una sola pàgina i amb el que és nou marcat. Sense compte: només es guarda al teu navegador.',
    portada: 'Inici', kicker: 'Sense compte · només en aquest navegador', h1: 'El teu',
    lead: 'El teu lloc i les dades que guardes, en una sola pàgina. El que ha sortit des de la teva última visita porta la marca «Nou». No s\'envia res enlloc: si canvies de mòbil o esborres les dades del navegador, comença de zero.',
    nota: 'El que guardes aquí és el mateix en totes les llengües del web.',
    tuLugar: 'El teu lloc', cambiar: 'Canviar', quitar: 'Treure', eligeLugar: 'Tria el teu municipi, província o comunitat', phLugar: 'Escriu un nom, per exemple Palència',
    tusDatos: 'Les teves dades', vacio: ['Encara no has guardat cap dada. Cerca-la aquí o, a la fitxa en castellà de qualsevol indicador, prem ', '☆ Guardar en lo tuyo', '.'],
    anadeOtro: 'Afegeix una altra dada: escriu-ne el nom', phDato: 'Per exemple: lloguer, pensions, gasolina', consultados: 'Algunes de les més consultades:',
    prefieres: ['Prefereixes que t\'avisem? ', 'Rep les teves dades i el teu lloc per correu o al navegador', ', quan surtin o un cop per setmana (els avisos són en castellà).'],
    borrar: 'Esborrar tot el teu d\'aquest navegador',
    js: {
      nuevo: 'Nou', sinCifras: 'No hem pogut portar les xifres ara. Obre la fitxa del lloc per veure-les.', verDatos: 'Veure les {n} dades: {l}',
      cuantos: '{n} de {m}', sinDatos: 'No hem pogut portar les dades ara. Prova-ho d\'aquí a un moment.', quitarX: 'Treure {x}', quitado: 'Tret: {x}.',
      lleno: 'Ja tens {m} dades, el màxim: treu-ne alguna per afegir-ne una altra.', anadeOtro: 'Afegeix una altra dada: escriu-ne el nom', buscaUno: 'Cerca una dada per guardar-la',
      consultados: 'Algunes de les més consultades:', resultados: 'Resultats:', ninguno: 'No hem trobat cap dada amb aquest nom.', guardar: '☆ Guardar', guardarX: 'Guardar {x}',
      guardado: 'Guardat: {x}.', esTuLugar: '{l} és el teu lloc.', sinLugar: 'No hem trobat aquest lloc.', yaNoLugar: '{l} ja no és el teu lloc.',
      borrado: 'Esborrat. Aquesta pàgina ja no guarda res teu.',
    },
  },
  gl: {
    title: 'O teu: o teu lugar e os teus datos', description: 'O teu concello e os datos que segues, nunha soa páxina e co novo marcado. Sen conta: só se garda no teu navegador.',
    portada: 'Inicio', kicker: 'Sen conta · só neste navegador', h1: 'O teu',
    lead: 'O teu lugar e os datos que gardas, nunha soa páxina. O que saíu desde a túa última visita leva a marca «Novo». Non se manda nada a ningures: se cambias de móbil ou borras os datos do navegador, empeza de cero.',
    nota: 'O que gardes aquí é o mesmo en todas as linguas da web.',
    tuLugar: 'O teu lugar', cambiar: 'Cambiar', quitar: 'Quitar', eligeLugar: 'Escolle o teu concello, provincia ou comunidade', phLugar: 'Escribe un nome, por exemplo Palencia',
    tusDatos: 'Os teus datos', vacio: ['Aínda non gardaches ningún dato. Búscao aquí ou, na ficha en castelán de calquera indicador, preme ', '☆ Guardar en lo tuyo', '.'],
    anadeOtro: 'Engade outro dato: escribe o seu nome', phDato: 'Por exemplo: aluguer, pensións, gasolina', consultados: 'Algúns dos máis consultados:',
    prefieres: ['Prefires que te avisemos? ', 'Recibe os teus datos e o teu lugar por correo ou no navegador', ', cando saian ou unha vez por semana (os avisos están en castelán).'],
    borrar: 'Borrar todo o teu deste navegador',
    js: {
      nuevo: 'Novo', sinCifras: 'Non puidemos traer as cifras agora. Abre a ficha do lugar para velas.', verDatos: 'Ver os {n} datos de {l}',
      cuantos: '{n} de {m}', sinDatos: 'Non puidemos traer os datos agora. Proba dentro dun momento.', quitarX: 'Quitar {x}', quitado: 'Quitado: {x}.',
      lleno: 'Xa tes {m} datos, o máximo: quita algún para engadir outro.', anadeOtro: 'Engade outro dato: escribe o seu nome', buscaUno: 'Busca un dato para gardalo',
      consultados: 'Algúns dos máis consultados:', resultados: 'Resultados:', ninguno: 'Non atopamos ningún dato con ese nome.', guardar: '☆ Gardar', guardarX: 'Gardar {x}',
      guardado: 'Gardado: {x}.', esTuLugar: '{l} é o teu lugar.', sinLugar: 'Non atopamos ese lugar.', yaNoLugar: '{l} xa non é o teu lugar.',
      borrado: 'Borrado. Esta páxina xa non garda nada teu.',
    },
  },
  eu: {
    title: 'Zurea: zure lekua eta zure datuak', description: 'Zure udalerria eta jarraitzen dituzun datuak, orri bakarrean eta berria markatuta. Konturik gabe: zure nabigatzailean bakarrik gordetzen da.',
    portada: 'Hasiera', kicker: 'Konturik gabe · nabigatzaile honetan bakarrik', h1: 'Zurea',
    lead: 'Zure lekua eta gordetzen dituzun datuak, orri bakarrean. Zure azken bisitatik atera denak «Berria» marka darama. Ez da ezer inora bidaltzen: mugikorra aldatzen baduzu edo nabigatzailearen datuak ezabatzen badituzu, hutsetik hasten da.',
    nota: 'Hemen gordetzen duzuna berbera da webguneko hizkuntza guztietan.',
    tuLugar: 'Zure lekua', cambiar: 'Aldatu', quitar: 'Kendu', eligeLugar: 'Aukeratu zure udalerria, probintzia edo erkidegoa', phLugar: 'Idatzi izen bat, adibidez Palentzia',
    tusDatos: 'Zure datuak', vacio: ['Oraindik ez duzu daturik gorde. Bilatu hemen edo, edozein adierazleren gaztelaniazko fitxan, sakatu ', '☆ Guardar en lo tuyo', '.'],
    anadeOtro: 'Gehitu beste datu bat: idatzi haren izena', phDato: 'Adibidez: alokairua, pentsioak, gasolina', consultados: 'Gehien kontsultatutako batzuk:',
    prefieres: ['Nahiago duzu guk abisatzea? ', 'Jaso zure datuak eta zure lekua posta elektronikoz edo nabigatzailean', ', ateratzen direnean edo astean behin (abisuak gaztelaniaz daude).'],
    borrar: 'Ezabatu zure guztia nabigatzaile honetatik',
    js: {
      nuevo: 'Berria', sinCifras: 'Ezin izan ditugu zifrak orain ekarri. Ireki lekuaren fitxa ikusteko.', verDatos: 'Ikusi datu guztiak ({n}): {l}',
      cuantos: '{n} / {m}', sinDatos: 'Ezin izan ditugu datuak orain ekarri. Saiatu berriro geroago.', quitarX: 'Kendu: {x}', quitado: 'Kenduta: {x}.',
      lleno: 'Datu kopuru handiena duzu jada ({m}): kendu bat beste bat gehitzeko.', anadeOtro: 'Gehitu beste datu bat: idatzi haren izena', buscaUno: 'Bilatu datu bat hura gordetzeko',
      consultados: 'Gehien kontsultatutako batzuk:', resultados: 'Emaitzak:', ninguno: 'Ez dugu izen hori duen daturik aurkitu.', guardar: '☆ Gorde', guardarX: 'Gorde: {x}',
      guardado: 'Gordeta: {x}.', esTuLugar: 'Zure lekua: {l}.', sinLugar: 'Ez dugu leku hori aurkitu.', yaNoLugar: 'Jada ez da zure lekua: {l}.',
      borrado: 'Ezabatuta. Orri honek jada ez du zure ezer gordetzen.',
    },
  },
};
