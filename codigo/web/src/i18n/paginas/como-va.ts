// Informes «Cómo va <lugar> en <año>» en inglés, catalán, gallego y euskera: /en/how-is/<lugar>/, /ca/com-va/<lugar>/,
// /gl/como-vai/<lugar>/ y /eu/nola-doa/<lugar>/, con el mismo <lugar> que en /como-va/. Como en castellano, no son
// páginas compiladas: el Worker (worker/como-va.js) escribe cada informe con src/lib/informe-html-lengua.ts a partir
// del informe en castellano (/como-va/datos/). Aquí, los textos fijos y los de los datos por su texto en castellano
// (nombres de las cifras y unidades): si llega uno nuevo sin traducir, sale en castellano marcado y la prueba falla.
// Sin imports de node: lo lee el Worker.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_COMO_VA: Cuatro = ['how-is', 'com-va', 'como-vai', 'nola-doa'];
/** El índice de los informes, o el de un lugar (el mismo <lugar> que en /como-va/<lugar>/). */
export const comoVaHref = (l: Idioma | 'es', slug?: string) => (l === 'es' ? `/como-va/${slug ? `${slug}/` : ''}` : `/${l}/${RUTA_COMO_VA[K[l]]}/${slug ? `${slug}/` : ''}`);
/** De /en/how-is/<lugar>/ (o la de otra lengua), la lengua y el lugar; null si no es la dirección de un informe. */
export function rutaComoVaLengua(pathname: string): { l: Idioma; slug: string | null } | null {
  const m = pathname.match(/^\/(en|ca|gl|eu)\/([a-z-]+)\/(?:([a-z0-9-]+)\/?)?$/);
  if (!m) return null;
  const l = m[1] as Idioma;
  if (RUTA_COMO_VA[K[l]] !== m[2]) return null;
  return { l, slug: m[3] ?? null };
}

/** Nombres de las cifras del informe y de las cuentas del ayuntamiento, por su nombre en castellano (src/lib/informe-lugar.ts). */
export const FILAS_INFORME_L: Record<string, Cuatro> = {
  'Población': ['Population', 'Població', 'Poboación', 'Biztanleria'],
  'Paro registrado': ['Registered unemployment', 'Atur registrat', 'Paro rexistrado', 'Erregistratutako langabezia'],
  'Afiliados a la Seguridad Social': ['Social Security affiliates', 'Afiliats a la Seguretat Social', 'Afiliados á Seguridade Social', 'Gizarte Segurantzako afiliatuak'],
  'Tasa de paro (estimación del INE)': ['Unemployment rate (INE estimate)', 'Taxa d\'atur (estimació de l\'INE)', 'Taxa de paro (estimación do INE)', 'Langabezia-tasa (INEren estimazioa)'],
  'Tasa de paro (EPA)': ['Unemployment rate (Labour Force Survey)', 'Taxa d\'atur (EPA)', 'Taxa de paro (EPA)', 'Langabezia-tasa (BJI)'],
  'Inflación (IPC, en un año)': ['Inflation (CPI, over a year)', 'Inflació (IPC, en un any)', 'Inflación (IPC, nun ano)', 'Inflazioa (KPI, urtebetean)'],
  'Renta media por persona': ['Average income per person', 'Renda mitjana per persona', 'Renda media por persoa', 'Pertsona bakoitzeko batez besteko errenta'],
  'Alquiler de un piso de 80 m², según el Índice Inmobiliario Fotocasa': ['Rent of an 80 m² flat, according to the Fotocasa Real Estate Index', 'Lloguer d\'un pis de 80 m², segons l\'Índex Immobiliari Fotocasa', 'Aluguer dun piso de 80 m², segundo o Índice Inmobiliario Fotocasa', '80 m²-ko pisu baten alokairua, Fotocasa Higiezinen Indizearen arabera'],
  'Precio de la vivienda (valor tasado)': ['Housing price (appraised value)', 'Preu de l\'habitatge (valor taxat)', 'Prezo da vivenda (valor taxado)', 'Etxebizitzaren prezioa (tasatutako balioa)'],
  'Infracciones penales en 12 meses': ['Criminal offences in 12 months', 'Infraccions penals en 12 mesos', 'Infraccións penais en 12 meses', 'Arau-hauste penalak 12 hilabetean'],
  'Edad media': ['Average age', 'Edat mitjana', 'Idade media', 'Batez besteko adina'],
  'Nacidos en el extranjero': ['Born abroad', 'Nascuts a l\'estranger', 'Nados no estranxeiro', 'Atzerrian jaioak'],
  'Gasto del ayuntamiento': ['Town council spending', 'Despesa de l\'ajuntament', 'Gasto do concello', 'Udalaren gastua'],
  'Deuda del ayuntamiento': ['Town council debt', 'Deute de l\'ajuntament', 'Débeda do concello', 'Udalaren zorra'],
  'Deuda de sus ayuntamientos': ['Debt of its town councils', 'Deute dels seus ajuntaments', 'Débeda dos seus concellos', 'Bere udalen zorra'],
  'Gasto de sus ayuntamientos': ['Spending of its town councils', 'Despesa dels seus ajuntaments', 'Gasto dos seus concellos', 'Bere udalen gastua'],
  'Deuda de la comunidad': ['Regional government debt', 'Deute de la comunitat', 'Débeda da comunidade', 'Erkidegoaren zorra'],
  'Población de 65 años o más': ['Population aged 65 or over', 'Població de 65 anys o més', 'Poboación de 65 anos ou máis', '65 urte edo gehiagoko biztanleria'],
  'Viviendas turísticas': ['Tourist homes', 'Habitatges turístics', 'Vivendas turísticas', 'Etxebizitza turistikoak'],
  'Impuestos y tasas del ayuntamiento': ['Town council taxes and fees', 'Impostos i taxes de l\'ajuntament', 'Impostos e taxas do concello', 'Udalaren zergak eta tasak'],
  'Tipo del IBI urbano': ['Urban property tax (IBI) rate', 'Tipus de l\'IBI urbà', 'Tipo do IBI urbano', 'Hiri-OHZren tasa'],
  'Sueldo del alcalde': ['Mayor\'s salary', 'Sou de l\'alcalde', 'Soldo do alcalde', 'Alkatearen soldata'],
  'Renta media por hogar': ['Average income per household', 'Renda mitjana per llar', 'Renda media por fogar', 'Etxeko batez besteko errenta'],
  // Cuentas del ayuntamiento
  'Gasto': ['Spending', 'Despesa', 'Gasto', 'Gastua'],
  'Ingresos': ['Revenue', 'Ingressos', 'Ingresos', 'Diru-sarrerak'],
  'Impuestos y tasas': ['Taxes and fees', 'Impostos i taxes', 'Impostos e taxas', 'Zergak eta tasak'],
  'Inversión': ['Investment', 'Inversió', 'Investimento', 'Inbertsioa'],
  'Personal': ['Staff', 'Personal', 'Persoal', 'Langileak'],
  'Superávit o déficit': ['Surplus or deficit', 'Superàvit o dèficit', 'Superávit ou déficit', 'Superabita edo defizita'],
  'Gasto social': ['Social spending', 'Despesa social', 'Gasto social', 'Gizarte-gastua'],
  'Deuda a 31 de diciembre': ['Debt at 31 December', 'Deute a 31 de desembre', 'Débeda a 31 de decembro', 'Zorra abenduaren 31n'],
  'Impuesto de circulación (coche de 12 a 16 CV)': ['Vehicle tax (car of 12 to 16 HP)', 'Impost de circulació (cotxe de 12 a 16 CV)', 'Imposto de circulación (coche de 12 a 16 CV)', 'Zirkulazio-zerga (12-16 ZP-ko autoa)'],
};

/** Unidades de las cifras. En inglés, «€ …» lleva el euro delante de la cifra («€858 a month»); en euskera, «% …», el tanto por ciento. */
export const UNIDADES_INFORME_L: Record<string, Cuatro> = {
  '%': ['%', '%', '%', '%'],
  '€': ['€', '€', '€', '€'],
  '€ por hab.': ['€ per inhabitant', '€ per hab.', '€ por hab.', '€ biztanleko'],
  '€ al año': ['€ a year', '€ l\'any', '€ ao ano', '€ urtean'],
  '€ al mes': ['€ a month', '€ al mes', '€ ao mes', '€ hilean'],
  '€/m²': ['€ per m²', '€/m²', '€/m²', '€/m²'],
  'habitantes': ['inhabitants', 'habitants', 'habitantes', 'biztanle'],
  'personas': ['people', 'persones', 'persoas', 'pertsona'],
  'afiliados': ['affiliates', 'afiliats', 'afiliados', 'afiliatu'],
  'años': ['years', 'anys', 'anos', 'urte'],
  'por 1.000 hab.': ['per 1,000 inhabitants', 'per 1.000 hab.', 'por 1.000 hab.', '1.000 biztanleko'],
  '% de las viviendas': ['% of homes', '% dels habitatges', '% das vivendas', '% etxebizitzetan'],
  '% del PIB': ['% of GDP', '% del PIB', '% do PIB', '% BPGaren gainean'],
};

/** Palabras de los cambios en un año («+0,3 puntos», «+1,2 años», «igual»). */
export const CAMBIO_INFORME_L = {
  puntos: ['points', 'punts', 'puntos', 'puntu'] as Cuatro,
  anos: ['years', 'anys', 'anos', 'urte'] as Cuatro,
  igual: ['unchanged', 'igual', 'igual', 'berdin'] as Cuatro,
};
/** El estado del dato que da la fuente. */
export const ESTADO_INFORME_L: Record<string, Cuatro> = {
  avance: ['preliminary', 'avanç', 'avance', 'aurrerapena'],
  provisional: ['provisional', 'provisional', 'provisional', 'behin-behinekoa'],
  estimado: ['estimate', 'estimació', 'estimación', 'zenbatespena'],
  'previsión': ['forecast', 'previsió', 'previsión', 'aurreikuspena'],
};

export type TextosInforme = {
  /** Título del informe: {x} el lugar, {y} el año. En provincias, {x} es `provincia`. */
  titulo: string; provincia: string;
  kicker: { muni: string; prov: string; ccaa: string }; actualizado: string;
  inicio: string; informes: string; pdf: string; prensa: string; compartir: string; copiado: string; copiarTexto: string; copiarCita: string;
  cab: [string, string]; enUnAno: string; sinAno: string; antiguo: string; espana: string;
  notaFilas: string; sin: string;
  cuentasH: string; cuentasNota: string; colPor: string; colImp: string; colTam: string; puesto: string; cuentasFuentes: string;
  tramo: { menos: string; mas: string; entre: string };
  prensaH: string; prensaNota: string; comoFunciona: string; notaKicker: string; fuente: string; fuenteCopia: string; evolucion: string;
  munisH: string; hab: string; munisNota: string;
  citaKicker: string; cita: string; licencia: string;
  masDe: string; fichaDe: string; provEn: string; ccaaEn: string; avisos: string; prensaLocal: string;
  /** Entradilla, con las cifras del informe. */
  ent: {
    pob: string; pobCambio: { mas: string; menos: string };
    paro: string; paroCambio: { mas: string; menos: string; igual: string }; paroEs: { sube: string; baja: string; igual: string };
    enUnAno: string; y: string;
    extra: Record<'afiliados-ss-ultimo-dia' | 'precio-vivienda-m2' | 'renta-media', [string, string]>;
  };
  /** Índice de los informes (/en/how-is/…). */
  indice: {
    title: string; description: string; kicker: string; h1: string; lead: string; busca: string; ph: string; municipios: string;
    grandes: string; ccaaH: string; ceutaMelilla: string; prensaLocal: string; ninguno: string; hab: string; enCastellano: string;
  };
};

export const INFORME_UI: Record<Idioma, TextosInforme> = {
  en: {
    titulo: 'How {x} is doing in {y}', provincia: 'the province of {x}',
    kicker: { muni: 'Municipality report', prov: 'Province report', ccaa: 'Region report' }, actualizado: 'updated on {f}',
    inicio: 'Home', informes: 'Reports', pdf: 'Save as PDF', prensa: 'For the press', compartir: 'Share', copiado: 'Copied', copiarTexto: 'Copy the text', copiarCita: 'Copy the citation',
    cab: ['Figure and period', 'In a year'], enUnAno: ' in a year', sinAno: 'no figure from a year earlier', antiguo: 'The latest figure published by the source', espana: 'Spain: {x}',
    notaFilas: 'Each figure is the latest published by its source. «In a year»: compared with the same period a year earlier. That is why the periods do not match.', sin: ' No figure published for {x}: {lista}.',
    cuentasH: 'The town council\'s accounts',
    cuentasNota: 'What it actually spent and took in during the year, per inhabitant, compared with the median of the {n} municipalities {tramo}, the size bands the Ministry of Finance uses to group municipalities. The rank goes from most to least. More or less is not better or worse: it depends on the services each town council provides.',
    colPor: 'Per inhabitant', colImp: 'Taxes and salary', colTam: 'Towns its size', puesto: 'Rank {p} of {t}',
    cuentasFuentes: 'Sources: Ministry of Finance (budget settlements of local authorities, CONPREL; outstanding debt at 31 December; municipal tax rates) and Ministry for Digital Transformation and the Civil Service (ISPA). «Towns its size» is the median: half of the municipalities in the band are above it and the other half below.',
    tramo: { menos: 'with fewer than {a} inhabitants', mas: 'with more than {a} inhabitants', entre: 'with {a} to {b} inhabitants' },
    prensaH: 'For the press', prensaNota: 'Notes written automatically with the latest figure from each source, without opinion or causes. They can be published as they are or adapted, citing the source and linking to this page.', comoFunciona: 'How it works',
    notaKicker: 'Press note', fuente: 'Source: {f}.', fuenteCopia: 'Source: {f}, via ¿Cómo va España? ({url}).', evolucion: 'Evolution from {a} to {b}',
    munisH: 'Its municipalities', hab: '{n} inhab.', munisNota: 'There is a report for each municipality: <a href="{href}">find it</a>.',
    citaKicker: 'How to cite it', cita: '«{t}», ¿Cómo va España?, {url}. Sources: {f}.', licencia: 'Free to use with the citation (CC BY 4.0). Rent, citing «according to the Fotocasa Real Estate Index».',
    masDe: 'More on {x}', fichaDe: 'The full profile of {x}', provEn: 'Province of {x} in {y}', ccaaEn: '{x} in {y}', avisos: 'Alerts for each new figure', prensaLocal: 'For the local press',
    ent: {
      pob: '{x} has {n} inhabitants{c}.', pobCambio: { mas: ', {d} more than a year ago', menos: ', {d} fewer than a year ago' },
      paro: 'In {p} there were {n} people registered as unemployed{c}{e}.', paroCambio: { mas: ', {d} more than a year earlier', menos: ', {d} fewer than a year earlier', igual: ', the same as a year earlier' },
      paroEs: { sube: '; in Spain it rose by {p}', baja: '; in Spain it fell by {p}', igual: '; in Spain it held steady' },
      enUnAno: 'Over the year, {x}.', y: ' and ',
      extra: {
        'afiliados-ss-ultimo-dia': ['Social Security affiliates rose by {p}', 'Social Security affiliates fell by {p}'],
        'precio-vivienda-m2': ['the appraised price of housing rose by {p}', 'the appraised price of housing fell by {p}'],
        'renta-media': ['average income per person rose by {p}', 'average income per person fell by {p}'],
      },
    },
    indice: {
      title: 'How your municipality is doing in {y}: the report for each place', description: 'The report for {n} municipalities, the provinces and the regions of Spain: twelve key figures with their period, their change over a year and compared with Spain, and the town council\'s accounts.',
      kicker: '{m} municipalities · {c} regions · {p} provinces', h1: 'How your municipality is doing in {y}',
      lead: 'One page per place with the essentials of its year: twelve figures with their period, their change over a year and the figure for Spain, and the town council\'s accounts compared with municipalities of its size. It can be saved as PDF and cited freely.',
      busca: 'Find your municipality', ph: 'Palencia, Getafe, Vilalba…', municipios: 'Municipalities', grandes: 'The most populated municipalities: {x}.', ccaaH: 'Regions and provinces',
      ceutaMelilla: 'Ceuta and Melilla have the report of their municipality: {ceuta} and {melilla}.', prensaLocal: 'Do you work for a local media outlet? <a href="{href}">Notes ready to publish with the data of your province</a>.',
      ninguno: 'No municipality has that name.', hab: '{n} inhab.', enCastellano: '',
    },
  },
  ca: {
    titulo: 'Com va {x} el {y}', provincia: 'la província {de}',
    kicker: { muni: 'Informe del municipi', prov: 'Informe de la província', ccaa: 'Informe de la comunitat' }, actualizado: 'actualitzat el {f}',
    inicio: 'Inici', informes: 'Informes', pdf: 'Desa en PDF', prensa: 'Per a la premsa', compartir: 'Comparteix', copiado: 'Copiat', copiarTexto: 'Copia el text', copiarCita: 'Copia la cita',
    cab: ['Dada i període', 'En un any'], enUnAno: ' en un any', sinAno: 'sense dada de fa un any', antiguo: 'L\'última dada publicada per la font', espana: 'Espanya: {x}',
    notaFilas: 'Cada xifra és l\'última que ha publicat la seva font. «En un any»: davant del mateix període de l\'any anterior. Per això els períodes no coincideixen entre si.', sin: ' Sense dada publicada per a {x}: {lista}.',
    cuentasH: 'Els comptes de l\'ajuntament',
    cuentasNota: 'El que va gastar i ingressar de debò durant l\'any, per habitant, davant de la mediana dels {n} municipis {tramo}, els trams amb què Hisenda agrupa els municipis. El lloc va de més a menys. Més o menys no és millor ni pitjor: depèn dels serveis que presta cada ajuntament.',
    colPor: 'Per habitant', colImp: 'Impostos i sou', colTam: 'Els de la seva mida', puesto: 'Lloc {p} de {t}',
    cuentasFuentes: 'Fonts: Hisenda (liquidacions dels pressupostos de les entitats locals, CONPREL; deute viu a 31 de desembre; tipus dels impostos municipals) i Funció Pública (ISPA). «Els de la seva mida» és la mediana: la meitat dels municipis del tram està per sobre i l\'altra meitat per sota.',
    tramo: { menos: 'de menys de {a} habitants', mas: 'de més de {a} habitants', entre: 'de {a} a {b} habitants' },
    prensaH: 'Per a la premsa', prensaNota: 'Notes escrites soles amb l\'última dada de cada font, sense opinió ni causes. Es poden publicar tal com són o adaptades, citant la font i enllaçant aquesta pàgina.', comoFunciona: 'Com funciona',
    notaKicker: 'Nota per a la premsa', fuente: 'Font: {f}.', fuenteCopia: 'Font: {f}, via ¿Cómo va España? ({url}).', evolucion: 'Evolució: {a} – {b}',
    munisH: 'Els seus municipis', hab: '{n} hab.', munisNota: 'Hi ha un informe de cada municipi: <a href="{href}">cerca\'l</a>.',
    citaKicker: 'Com citar-lo', cita: '«{t}», ¿Cómo va España?, {url}. Fonts: {f}.', licencia: 'Lliure per fer-lo servir amb la cita (CC BY 4.0). El lloguer, citant «segons l\'Índex Immobiliari Fotocasa».',
    masDe: 'Més sobre {x}', fichaDe: 'Fitxa completa: {x}', provEn: 'Província {de} el {y}', ccaaEn: '{x} el {y}', avisos: 'Avisos de cada dada nova', prensaLocal: 'Per a la premsa local',
    ent: {
      pob: '{x}: {n} habitants{c}.', pobCambio: { mas: ', {d} més que fa un any', menos: ', {d} menys que fa un any' },
      paro: 'Atur registrat ({p}): {n} persones{c}{e}.', paroCambio: { mas: ', {d} més que un any abans', menos: ', {d} menys que un any abans', igual: ', les mateixes que un any abans' },
      paroEs: { sube: '; a Espanya va pujar un {p}', baja: '; a Espanya va baixar un {p}', igual: '; a Espanya es va mantenir' },
      enUnAno: 'En un any, {x}.', y: ' i ',
      extra: {
        'afiliados-ss-ultimo-dia': ['els afiliats a la Seguretat Social van pujar un {p}', 'els afiliats a la Seguretat Social van baixar un {p}'],
        'precio-vivienda-m2': ['el preu taxat de l\'habitatge va pujar un {p}', 'el preu taxat de l\'habitatge va baixar un {p}'],
        'renta-media': ['la renda mitjana per persona va pujar un {p}', 'la renda mitjana per persona va baixar un {p}'],
      },
    },
    indice: {
      title: 'Com va el teu municipi el {y}: l\'informe de cada lloc', description: 'L\'informe de {n} municipis, les províncies i les comunitats d\'Espanya: dotze xifres clau amb el seu període, el seu canvi en un any i davant d\'Espanya, i els comptes de l\'ajuntament.',
      kicker: '{m} municipis · {c} comunitats · {p} províncies', h1: 'Com va el teu municipi el {y}',
      lead: 'Una pàgina per lloc amb el més important del seu any: dotze xifres amb el seu període, el seu canvi en un any i la dada d\'Espanya, i els comptes de l\'ajuntament davant dels municipis de la seva mida. Es pot desar en PDF i citar lliurement.',
      busca: 'Cerca el teu municipi', ph: 'Palencia, Getafe, Vilalba…', municipios: 'Municipis', grandes: 'Els municipis més poblats: {x}.', ccaaH: 'Comunitats i províncies',
      ceutaMelilla: 'Ceuta i Melilla tenen l\'informe del seu municipi: {ceuta} i {melilla}.', prensaLocal: 'Treballes en un mitjà local? <a href="{href}">Notes a punt per publicar amb les dades de la teva província</a>.',
      ninguno: 'Cap municipi no es diu així.', hab: '{n} hab.', enCastellano: '',
    },
  },
  gl: {
    titulo: 'Como vai {x} en {y}', provincia: 'a provincia de {x}',
    kicker: { muni: 'Informe do concello', prov: 'Informe da provincia', ccaa: 'Informe da comunidade' }, actualizado: 'actualizado o {f}',
    inicio: 'Inicio', informes: 'Informes', pdf: 'Gardar en PDF', prensa: 'Para a prensa', compartir: 'Compartir', copiado: 'Copiado', copiarTexto: 'Copiar o texto', copiarCita: 'Copiar a cita',
    cab: ['Dato e período', 'Nun ano'], enUnAno: ' nun ano', sinAno: 'sen dato de hai un ano', antiguo: 'O último dato publicado pola fonte', espana: 'España: {x}',
    notaFilas: 'Cada cifra é a última que publicou a súa fonte. «Nun ano»: fronte ao mesmo período do ano anterior. Por iso os períodos non coinciden entre si.', sin: ' Sen dato publicado para {x}: {lista}.',
    cuentasH: 'As contas do concello',
    cuentasNota: 'O que gastou e ingresou de verdade no ano, por habitante, fronte á mediana dos {n} concellos {tramo}, os tramos cos que Facenda agrupa os concellos. O posto vai de máis a menos. Máis ou menos non é mellor nin peor: depende dos servizos que presta cada concello.',
    colPor: 'Por habitante', colImp: 'Impostos e soldo', colTam: 'Os do seu tamaño', puesto: 'Posto {p} de {t}',
    cuentasFuentes: 'Fontes: Facenda (liquidacións dos orzamentos das entidades locais, CONPREL; débeda viva a 31 de decembro; tipos dos impostos municipais) e Función Pública (ISPA). «Os do seu tamaño» é a mediana: a metade dos concellos do tramo está por riba e a outra metade por baixo.',
    tramo: { menos: 'de menos de {a} habitantes', mas: 'de máis de {a} habitantes', entre: 'de {a} a {b} habitantes' },
    prensaH: 'Para a prensa', prensaNota: 'Notas escritas soas co último dato de cada fonte, sen opinión nin causas. Pódense publicar tal cal ou adaptadas, citando a fonte e ligando a esta páxina.', comoFunciona: 'Como funciona',
    notaKicker: 'Nota para a prensa', fuente: 'Fonte: {f}.', fuenteCopia: 'Fonte: {f}, vía ¿Cómo va España? ({url}).', evolucion: 'Evolución: {a} – {b}',
    munisH: 'Os seus concellos', hab: '{n} hab.', munisNota: 'Hai un informe de cada concello: <a href="{href}">búscao</a>.',
    citaKicker: 'Como citalo', cita: '«{t}», ¿Cómo va España?, {url}. Fontes: {f}.', licencia: 'Libre para usar coa cita (CC BY 4.0). O aluguer, citando «segundo o Índice Inmobiliario Fotocasa».',
    masDe: 'Máis sobre {x}', fichaDe: 'A ficha completa de {x}', provEn: 'Provincia de {x} en {y}', ccaaEn: '{x} en {y}', avisos: 'Avisos de cada dato novo', prensaLocal: 'Para a prensa local',
    ent: {
      pob: '{x} ten {n} habitantes{c}.', pobCambio: { mas: ', {d} máis que hai un ano', menos: ', {d} menos que hai un ano' },
      paro: 'En {p} había {n} persoas no paro{c}{e}.', paroCambio: { mas: ', {d} máis que un ano antes', menos: ', {d} menos que un ano antes', igual: ', as mesmas que un ano antes' },
      paroEs: { sube: '; en España subiu un {p}', baja: '; en España baixou un {p}', igual: '; en España mantívose' },
      enUnAno: 'Nun ano, {x}.', y: ' e ',
      extra: {
        'afiliados-ss-ultimo-dia': ['os afiliados á Seguridade Social subiron un {p}', 'os afiliados á Seguridade Social baixaron un {p}'],
        'precio-vivienda-m2': ['o prezo taxado da vivenda subiu un {p}', 'o prezo taxado da vivenda baixou un {p}'],
        'renta-media': ['a renda media por persoa subiu un {p}', 'a renda media por persoa baixou un {p}'],
      },
    },
    indice: {
      title: 'Como vai o teu concello en {y}: o informe de cada lugar', description: 'O informe de {n} concellos, as provincias e as comunidades de España: doce cifras clave co seu período, o seu cambio nun ano e fronte a España, e as contas do concello.',
      kicker: '{m} concellos · {c} comunidades · {p} provincias', h1: 'Como vai o teu concello en {y}',
      lead: 'Unha páxina por lugar co esencial do seu ano: doce cifras co seu período, o seu cambio nun ano e o dato de España, e as contas do concello fronte aos concellos do seu tamaño. Pódese gardar en PDF e citar libremente.',
      busca: 'Busca o teu concello', ph: 'Palencia, Getafe, Vilalba…', municipios: 'Concellos', grandes: 'Os concellos máis poboados: {x}.', ccaaH: 'Comunidades e provincias',
      ceutaMelilla: 'Ceuta e Melilla teñen o informe do seu concello: {ceuta} e {melilla}.', prensaLocal: 'Traballas nun medio local? <a href="{href}">Notas listas para publicar cos datos da túa provincia</a>.',
      ninguno: 'Ningún concello se chama así.', hab: '{n} hab.', enCastellano: '',
    },
  },
  eu: {
    titulo: 'Nola doa {x}? {y} txostena', provincia: '{x} probintzia',
    kicker: { muni: 'Udalerriaren txostena', prov: 'Probintziaren txostena', ccaa: 'Erkidegoaren txostena' }, actualizado: 'eguneratua: {f}',
    inicio: 'Hasiera', informes: 'Txostenak', pdf: 'Gorde PDFan', prensa: 'Prentsarentzat', compartir: 'Partekatu', copiado: 'Kopiatuta', copiarTexto: 'Kopiatu testua', copiarCita: 'Kopiatu aipua',
    cab: ['Datua eta aldia', 'Urtebetean'], enUnAno: ' urtebetean', sinAno: 'ez dago duela urtebeteko daturik', antiguo: 'Iturriak argitaratutako azken datua', espana: 'Espainia: {x}',
    notaFilas: 'Zifra bakoitza bere iturriak argitaratutako azkena da. «Urtebetean»: aurreko urteko aldi berarekin alderatuta. Horregatik aldiak ez datoz bat.', sin: ' Argitaratutako daturik gabe ({x}): {lista}.',
    cuentasH: 'Udalaren kontuak',
    cuentasNota: 'Urtean benetan gastatu eta jaso zuena, biztanleko, tamaina bereko {n} udalerrien medianaren aldean ({tramo}); Ogasunak udalerriak taldekatzeko erabiltzen dituen tarteak dira. Postua gehienetik gutxienera doa. Gehiago edo gutxiago ez da hobea edo txarragoa: udal bakoitzak ematen dituen zerbitzuen araberakoa da.',
    colPor: 'Biztanleko', colImp: 'Zergak eta soldata', colTam: 'Bere tamainakoak', puesto: 'Postua: {p} / {t}',
    cuentasFuentes: 'Iturriak: Ogasuna (toki-erakundeen aurrekontuen likidazioak, CONPREL; zor bizia abenduaren 31n; udal-zergen tasak) eta Funtzio Publikoa (ISPA). «Bere tamainakoak» mediana da: tarteko udalerrien erdia haren gainetik dago eta beste erdia azpitik.',
    tramo: { menos: 'biztanleak: {a} baino gutxiago', mas: 'biztanleak: {a} baino gehiago', entre: 'biztanleak: {a} eta {b} artean' },
    prensaH: 'Prentsarentzat', prensaNota: 'Iturri bakoitzaren azken datuarekin berez idatzitako oharrak, iritzirik eta kausarik gabe. Dauden bezala edo egokituta argitara daitezke, iturria aipatuz eta orri honetara estekatuz.', comoFunciona: 'Nola dabilen',
    notaKicker: 'Prentsa-oharra', fuente: 'Iturria: {f}.', fuenteCopia: 'Iturria: {f}, ¿Cómo va España? bidez ({url}).', evolucion: 'Bilakaera: {a} – {b}',
    munisH: 'Bere udalerriak', hab: '{n} biztanle', munisNota: 'Udalerri bakoitzak bere txostena du: <a href="{href}">bilatu</a>.',
    citaKicker: 'Nola aipatu', cita: '«{t}», ¿Cómo va España?, {url}. Iturriak: {f}.', licencia: 'Aipuarekin erabiltzeko librea (CC BY 4.0). Alokairua, «Fotocasa Higiezinen Indizearen arabera» aipatuz.',
    masDe: 'Gehiago: {x}', fichaDe: 'Fitxa osoa: {x}', provEn: '{x} probintzia ({y})', ccaaEn: '{x} ({y})', avisos: 'Datu berri bakoitzaren oharrak', prensaLocal: 'Tokiko prentsarentzat',
    ent: {
      pob: '{x}: {n} biztanle{c}.', pobCambio: { mas: ', duela urtebete baino {d} gehiago', menos: ', duela urtebete baino {d} gutxiago' },
      paro: 'Erregistratutako langabezia ({p}): {n} pertsona{c}{e}.', paroCambio: { mas: ', urtebete lehenago baino {d} gehiago', menos: ', urtebete lehenago baino {d} gutxiago', igual: ', urtebete lehenago beste' },
      paroEs: { sube: '; Espainian {p} igo zen', baja: '; Espainian {p} jaitsi zen', igual: '; Espainian berdin mantendu zen' },
      enUnAno: 'Urtebetean, {x}.', y: ' eta ',
      extra: {
        'afiliados-ss-ultimo-dia': ['Gizarte Segurantzako afiliatuak {p} igo ziren', 'Gizarte Segurantzako afiliatuak {p} jaitsi ziren'],
        'precio-vivienda-m2': ['etxebizitzaren prezio tasatua {p} igo zen', 'etxebizitzaren prezio tasatua {p} jaitsi zen'],
        'renta-media': ['pertsona bakoitzeko batez besteko errenta {p} igo zen', 'pertsona bakoitzeko batez besteko errenta {p} jaitsi zen'],
      },
    },
    indice: {
      title: 'Nola doa zure udalerria? {y} txostena, leku bakoitzeko', description: '{n} udalerri, Espainiako probintziak eta erkidegoak: hamabi zifra nagusi bere aldiarekin, urtebeteko aldaketarekin eta Espainiarekin alderatuta, eta udalaren kontuak.',
      kicker: '{m} udalerri · {c} erkidego · {p} probintzia', h1: 'Nola doa zure udalerria? {y} txostena',
      lead: 'Orri bat leku bakoitzeko, bere urteko funtsezkoarekin: hamabi zifra bere aldiarekin, urtebeteko aldaketarekin eta Espainiako datuarekin, eta udalaren kontuak bere tamainako udalerriekin alderatuta. PDFan gorde eta libreki aipa daiteke.',
      busca: 'Bilatu zure udalerria', ph: 'Palencia, Getafe, Vilalba…', municipios: 'Udalerriak', grandes: 'Udalerri jendetsuenak: {x}.', ccaaH: 'Erkidegoak eta probintziak',
      ceutaMelilla: 'Ceutak eta Melillak bere udalerriaren txostena dute: {ceuta} eta {melilla}.', prensaLocal: 'Tokiko komunikabide batean lan egiten duzu? <a href="{href}">Zure probintziako datuekin argitaratzeko prest dauden oharrak</a>.',
      ninguno: 'Ez dago izen hori duen udalerririk.', hab: '{n} biztanle', enCastellano: '',
    },
  },
};

/** Las notas para la prensa, escritas en la lengua con las cifras de cada nota (`d` en src/lib/informe-lugar.ts). */
export type TextosNotas = {
  lugar: { prov: string; ccaa: string };
  paro: { titular: { sube: string; baja: string; igual: string }; p1: string; mas: string; menos: string; mes: { mas: string; menos: string }; es: { sube: string; baja: string } };
  afi: { titular: { sube: string; baja: string; igual: string }; p1: string; mas: string; menos: string; mes: { mas: string; menos: string }; es: { sube: string; baja: string } };
  /** Puesto: {k} el ordinal, {n} cuántos; `arriba` y `abajo` según el signo del cambio. */
  pos: { arriba: string; abajo: string; extremos: string; masSube: string; menosBaja: string; masBaja: string; menosSube: string };
  ipc: { titular: { sube: string; baja: string; igual: string }; p1: string; antes: string; es: string; pos: string };
  alq: { titular: string; p1: string; mas: string; menos: string; es: string; anuncios: string; pos: string };
  munis: string;
  quien: { prov: string; ccaa: string };
};

export const NOTAS_UI: Record<Idioma, TextosNotas> = {
  en: {
    lugar: { prov: 'the province of {x}', ccaa: '{x}' },
    paro: {
      titular: { sube: 'Registered unemployment rises by {p} over a year in {lugar}', baja: 'Registered unemployment falls by {p} over a year in {lugar}', igual: 'Registered unemployment holds steady over a year in {lugar}' },
      p1: '{Lugar} had {v} people registered as unemployed in {per}, {d} {masMenos} than a year earlier ({p}){mes}.{es}', mas: 'more', menos: 'fewer',
      mes: { mas: ' and {d} more than the previous month', menos: ' and {d} fewer than the previous month' }, es: { sube: ' In Spain, registered unemployment rose by {p} over the same period.', baja: ' In Spain, registered unemployment fell by {p} over the same period.' },
    },
    afi: {
      titular: { sube: 'Social Security affiliation rises by {p} over a year in {lugar}', baja: 'Social Security affiliation falls by {p} over a year in {lugar}', igual: 'Social Security affiliation holds steady over a year in {lugar}' },
      p1: '{Lugar} had {v} Social Security affiliates in {per}, {d} {masMenos} than a year earlier ({p}){mes}.{es}', mas: 'more', menos: 'fewer',
      mes: { mas: ' and {d} more than the previous month', menos: ' and {d} fewer than the previous month' }, es: { sube: ' In Spain, affiliation rose by {p} over the same period.', baja: ' In Spain, affiliation fell by {p} over the same period.' },
    },
    pos: { arriba: 'It is {k} {quien} where it {cual}', abajo: 'It is {k} {quien} where it {cual}', extremos: '{pos}, out of {n}. Where it {cual1} is {a} ({pa}); where it {cual2}, {b} ({pb}).', masSube: 'rises most', menosBaja: 'falls least', masBaja: 'falls most', menosSube: 'rises least' },
    ipc: {
      titular: { sube: 'Inflation rises to {v} in {lugar}', baja: 'Inflation falls to {v} in {lugar}', igual: 'Inflation stays at {v} in {lugar}' },
      p1: 'Prices in {lugar} rose by {v} in the year to {per}, according to the INE\'s CPI{antes}.{es}', antes: '; a year earlier inflation was {a}', es: ' In Spain, {e}.', pos: 'It is {k} {quien} with the highest inflation out of {n}.',
    },
    alq: {
      titular: 'Renting an 80 m² flat in {lugar} costs {v} a month, according to the Fotocasa Real Estate Index',
      p1: 'Listings ask {v} a month for an 80-square-metre flat in {lugar} in {per}, according to the Fotocasa Real Estate Index{p}.{es} {anuncios}', mas: ', {p} more than a year earlier', menos: ', {p} less than a year earlier',
      es: ' In Spain, {e} a month.', anuncios: 'This is the asking price in listings, not the price in signed contracts.', pos: 'It is {k} most expensive {quien} out of {n} with data.',
    },
    munis: 'In the most populated municipalities ({per}): {lista}.',
    quien: { prov: 'province', ccaa: 'region' },
  },
  ca: {
    lugar: { prov: 'la província {de}', ccaa: '{x}' },
    paro: {
      titular: { sube: 'L\'atur registrat puja un {p} en un any a {lugar}', baja: 'L\'atur registrat baixa un {p} en un any a {lugar}', igual: 'L\'atur registrat es manté en un any a {lugar}' },
      p1: 'Atur registrat a {lugar} ({per}): {v} persones, {d} {masMenos} que un any abans ({p}){mes}.{es}', mas: 'més', menos: 'menys',
      mes: { mas: ' i {d} més que el mes anterior', menos: ' i {d} menys que el mes anterior' }, es: { sube: ' A Espanya, l\'atur registrat va pujar un {p} en el mateix període.', baja: ' A Espanya, l\'atur registrat va baixar un {p} en el mateix període.' },
    },
    afi: {
      titular: { sube: 'L\'afiliació a la Seguretat Social puja un {p} en un any a {lugar}', baja: 'L\'afiliació a la Seguretat Social baixa un {p} en un any a {lugar}', igual: 'L\'afiliació a la Seguretat Social es manté en un any a {lugar}' },
      p1: 'Afiliats a la Seguretat Social a {lugar} ({per}): {v}, {d} {masMenos} que un any abans ({p}){mes}.{es}', mas: 'més', menos: 'menys',
      mes: { mas: ' i {d} més que el mes anterior', menos: ' i {d} menys que el mes anterior' }, es: { sube: ' A Espanya, l\'afiliació va pujar un {p} en el mateix període.', baja: ' A Espanya, l\'afiliació va baixar un {p} en el mateix període.' },
    },
    pos: { arriba: 'És la {quien} número {k} on {cual}', abajo: 'És la {quien} número {k} on {cual}', extremos: '{pos}, de {n}. On {cual1} és {a} ({pa}); on {cual2}, {b} ({pb}).', masSube: 'més puja', menosBaja: 'menys baixa', masBaja: 'més baixa', menosSube: 'menys puja' },
    ipc: {
      titular: { sube: 'La inflació puja fins al {v} a {lugar}', baja: 'La inflació baixa fins al {v} a {lugar}', igual: 'La inflació es queda en el {v} a {lugar}' },
      p1: 'Els preus a {lugar} van pujar un {v} en l\'any fins a {per}, segons l\'IPC de l\'INE{antes}.{es}', antes: '; un any abans la inflació era del {a}', es: ' A Espanya, el {e}.', pos: 'És la {quien} número {k} amb més inflació, de {n}.',
    },
    alq: {
      titular: 'Llogar un pis de 80 m² a {lugar} costa {v} al mes, segons l\'Índex Immobiliari Fotocasa',
      p1: 'El que demanen els anuncis per un pis de 80 metres quadrats a {lugar} és {v} al mes ({per}), segons l\'Índex Immobiliari Fotocasa{p}.{es} {anuncios}', mas: ', un {p} més que un any abans', menos: ', un {p} menys que un any abans',
      es: ' A Espanya, {e} al mes.', anuncios: 'És el preu dels anuncis, no el dels contractes signats.', pos: 'És la {quien} número {k} més cara, de {n} amb dada.',
    },
    munis: 'Als municipis més poblats ({per}): {lista}.',
    quien: { prov: 'província', ccaa: 'comunitat' },
  },
  gl: {
    lugar: { prov: 'a provincia de {x}', ccaa: '{x}' },
    paro: {
      titular: { sube: 'O paro rexistrado sobe un {p} nun ano en {lugar}', baja: 'O paro rexistrado baixa un {p} nun ano en {lugar}', igual: 'O paro rexistrado mantense nun ano en {lugar}' },
      p1: 'Paro rexistrado en {lugar} ({per}): {v} persoas, {d} {masMenos} que un ano antes ({p}){mes}.{es}', mas: 'máis', menos: 'menos',
      mes: { mas: ' e {d} máis que o mes anterior', menos: ' e {d} menos que o mes anterior' }, es: { sube: ' En España, o paro rexistrado subiu un {p} no mesmo período.', baja: ' En España, o paro rexistrado baixou un {p} no mesmo período.' },
    },
    afi: {
      titular: { sube: 'A afiliación á Seguridade Social sobe un {p} nun ano en {lugar}', baja: 'A afiliación á Seguridade Social baixa un {p} nun ano en {lugar}', igual: 'A afiliación á Seguridade Social mantense nun ano en {lugar}' },
      p1: 'Afiliados á Seguridade Social en {lugar} ({per}): {v}, {d} {masMenos} que un ano antes ({p}){mes}.{es}', mas: 'máis', menos: 'menos',
      mes: { mas: ' e {d} máis que o mes anterior', menos: ' e {d} menos que o mes anterior' }, es: { sube: ' En España, a afiliación subiu un {p} no mesmo período.', baja: ' En España, a afiliación baixou un {p} no mesmo período.' },
    },
    pos: { arriba: 'É a {quien} número {k} onde {cual}', abajo: 'É a {quien} número {k} onde {cual}', extremos: '{pos}, de {n}. Onde {cual1} é {a} ({pa}); onde {cual2}, {b} ({pb}).', masSube: 'máis sobe', menosBaja: 'menos baixa', masBaja: 'máis baixa', menosSube: 'menos sobe' },
    ipc: {
      titular: { sube: 'A inflación sobe ata o {v} en {lugar}', baja: 'A inflación baixa ata o {v} en {lugar}', igual: 'A inflación queda no {v} en {lugar}' },
      p1: 'Os prezos en {lugar} subiron un {v} no ano ata {per}, segundo o IPC do INE{antes}.{es}', antes: '; un ano antes a inflación era do {a}', es: ' En España, o {e}.', pos: 'É a {quien} número {k} con máis inflación, de {n}.',
    },
    alq: {
      titular: 'Alugar un piso de 80 m² en {lugar} custa {v} ao mes, segundo o Índice Inmobiliario Fotocasa',
      p1: 'O que piden os anuncios por un piso de 80 metros cadrados en {lugar} é {v} ao mes ({per}), segundo o Índice Inmobiliario Fotocasa{p}.{es} {anuncios}', mas: ', un {p} máis que un ano antes', menos: ', un {p} menos que un ano antes',
      es: ' En España, {e} ao mes.', anuncios: 'É o prezo dos anuncios, non o dos contratos asinados.', pos: 'É a {quien} número {k} máis cara, de {n} con dato.',
    },
    munis: 'Nos concellos máis poboados ({per}): {lista}.',
    quien: { prov: 'provincia', ccaa: 'comunidade' },
  },
  eu: {
    lugar: { prov: '{x} probintzia', ccaa: '{x}' },
    paro: {
      titular: { sube: 'Erregistratutako langabezia {p} igo da urtebetean ({lugar})', baja: 'Erregistratutako langabezia {p} jaitsi da urtebetean ({lugar})', igual: 'Erregistratutako langabezia berdin mantendu da urtebetean ({lugar})' },
      p1: 'Erregistratutako langabezia ({lugar}, {per}): {v} pertsona, urtebete lehenago baino {d} {masMenos} ({p}){mes}.{es}', mas: 'gehiago', menos: 'gutxiago',
      mes: { mas: ', eta aurreko hilean baino {d} gehiago', menos: ', eta aurreko hilean baino {d} gutxiago' }, es: { sube: ' Espainian, erregistratutako langabezia {p} igo zen aldi berean.', baja: ' Espainian, erregistratutako langabezia {p} jaitsi zen aldi berean.' },
    },
    afi: {
      titular: { sube: 'Gizarte Segurantzako afiliazioa {p} igo da urtebetean ({lugar})', baja: 'Gizarte Segurantzako afiliazioa {p} jaitsi da urtebetean ({lugar})', igual: 'Gizarte Segurantzako afiliazioa berdin mantendu da urtebetean ({lugar})' },
      p1: 'Gizarte Segurantzako afiliatuak ({lugar}, {per}): {v}, urtebete lehenago baino {d} {masMenos} ({p}){mes}.{es}', mas: 'gehiago', menos: 'gutxiago',
      mes: { mas: ', eta aurreko hilean baino {d} gehiago', menos: ', eta aurreko hilean baino {d} gutxiago' }, es: { sube: ' Espainian, afiliazioa {p} igo zen aldi berean.', baja: ' Espainian, afiliazioa {p} jaitsi zen aldi berean.' },
    },
    pos: { arriba: 'Postua: {k}, {cual} den {quien}', abajo: 'Postua: {k}, {cual} den {quien}', extremos: '{pos} ({n} guztira). {Cual1} den lekua: {a} ({pa}); {cual2} den lekua: {b} ({pb}).', masSube: 'gehien igotzen', menosBaja: 'gutxien jaisten', masBaja: 'gehien jaisten', menosSube: 'gutxien igotzen' },
    ipc: {
      titular: { sube: 'Inflazioa {v} izatera igo da ({lugar})', baja: 'Inflazioa {v} izatera jaitsi da ({lugar})', igual: 'Inflazioa {v} da oraindik ({lugar})' },
      p1: 'Prezioak {v} igo ziren urtean ({lugar}, {per} arte), INEren KPIaren arabera{antes}.{es}', antes: '; urtebete lehenago inflazioa {a} zen', es: ' Espainian, {e}.', pos: 'Postua: {k}, inflazio handiena duen {quien} ({n} guztira).',
    },
    alq: {
      titular: '80 m²-ko pisu bat alokatzeak {v} balio du hilean ({lugar}), Fotocasa Higiezinen Indizearen arabera',
      p1: 'Iragarkiek 80 metro koadroko pisu batengatik eskatzen dutena ({lugar}, {per}): {v} hilean, Fotocasa Higiezinen Indizearen arabera{p}.{es} {anuncios}', mas: ', urtebete lehenago baino {p} gehiago', menos: ', urtebete lehenago baino {p} gutxiago',
      es: ' Espainian, {e} hilean.', anuncios: 'Iragarkien prezioa da, ez sinatutako kontratuena.', pos: 'Postua: {k}, {quien} garestienen artean ({n} datudun).',
    },
    munis: 'Udalerri jendetsuenetan ({per}): {lista}.',
    quien: { prov: 'probintzia', ccaa: 'erkidegoa' },
  },
};

/** Ordinal del puesto en las notas: «the 3rd», «3a», «3.ª», «3.». */
export function ordinalNota(l: Idioma, k: number): string {
  if (l === 'en') { const s = k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[k % 10] ?? 'th'; return k === 1 ? 'the' : `the ${k}${s}`; }
  return l === 'eu' ? `${k}.` : String(k);
}

/** Fuentes de los informes que no trae src/i18n/fuentes.ts (allí van las del catálogo, por indicador). */
export const FUENTES_INFORME_L: Record<string, Cuatro> = {
  'Ministerio de Hacienda': ['Ministry of Finance', 'Ministeri d\'Hisenda', 'Ministerio de Facenda', 'Ogasun Ministerioa'],
  'Ministerio para la Transformación Digital y de la Función Pública (ISPA)': ['Ministry for Digital Transformation and the Civil Service (ISPA)', 'Ministeri per a la Transformació Digital i de la Funció Pública (ISPA)', 'Ministerio para a Transformación Dixital e da Función Pública (ISPA)', 'Eraldaketa Digitalerako eta Funtzio Publikoko Ministerioa (ISPA)'],
  'Seguridad Social (Tesorería General)': ['Social Security (General Treasury)', 'Seguretat Social (Tresoreria General)', 'Seguridade Social (Tesouraría Xeral)', 'Gizarte Segurantza (Diruzaintza Nagusia)'],
  'Seguridad Social': ['Social Security', 'Seguretat Social', 'Seguridade Social', 'Gizarte Segurantza'],
  'Ministerio del Interior': ['Ministry of the Interior', 'Ministeri de l\'Interior', 'Ministerio do Interior', 'Barne Ministerioa'],
  'Ministerio de Vivienda y Agenda Urbana': ['Ministry of Housing and Urban Agenda', 'Ministeri d\'Habitatge i Agenda Urbana', 'Ministerio de Vivenda e Axenda Urbana', 'Etxebizitza eta Hiri Agendako Ministerioa'],
};
/** Fuentes que se escriben igual en todas las lenguas. */
export const FUENTES_PROPIAS = new Set(['INE', 'SEPE', 'Fotocasa', 'Banco de España']);
