// El podcast «La semana en datos» (/podcast/ y cada episodio) en inglés, catalán, gallego y euskera. El audio, el título
// y la transcripción de cada episodio son en castellano (lang="es"); la página, los capítulos y los datos, en la lengua.
import type { Idioma } from '../../lib/idioma';
import { periodoLengua, deCa } from '../../lib/periodos-lengua';

const I = (l: Idioma) => ['en', 'ca', 'gl', 'eu'].indexOf(l);
const RUTA: Record<Idioma, string> = { en: 'podcast', ca: 'podcast', gl: 'podcast', eu: 'podcasta' };
export const podcastHref = (l: Idioma, fecha?: string) => `/${l}/${RUTA[l]}/${fecha ? `${fecha}/` : ''}`;

export interface TextosReproductor { escuchar: string; pausar: string; posicion: string; velocidad: string; coma: boolean; caps: Record<string, string> }

/** Los capítulos de cada episodio (los escribe la misma plantilla cada semana), por su título en castellano. */
export const CAPITULOS_PODCAST: Record<string, [string, string, string, string]> = {
  'Apertura': ['Opening', 'Obertura', 'Apertura', 'Hasiera'],
  'La cifra de la semana': ['The figure of the week', 'La xifra de la setmana', 'A cifra da semana', 'Asteko zifra'],
  'También esta semana': ['Also this week', 'També aquesta setmana', 'Tamén esta semana', 'Aste honetan, baita ere'],
  'La luz': ['Electricity', 'La llum', 'A luz', 'Argindarra'],
  'Leyes nuevas': ['New laws', 'Lleis noves', 'Leis novas', 'Lege berriak'],
  'Publicado esta semana': ['Published this week', 'Publicat aquesta setmana', 'Publicado esta semana', 'Aste honetan argitaratua'],
  'Próximos días': ['Coming days', 'Propers dies', 'Próximos días', 'Datozen egunak'],
  'Cierre': ['Closing', 'Tancament', 'Peche', 'Amaiera'],
};
export const capituloL = (l: Idioma, es: string) => CAPITULOS_PODCAST[es]?.[I(l)] ?? null;

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const mes = (m: string) => String(MESES.indexOf(m.toLowerCase()) + 1).padStart(2, '0');
/** «Del 7 al 14 de diciembre de 2026» en la lengua, o null si no tiene esa forma. */
export function rangoPodcast(l: Idioma, es: string): string | null {
  const m = /^Del (\d{1,2}) al (\d{1,2}) de ([a-z]+) de (\d{4})$/i.exec(es);
  if (!m || mes(m[3]) === '00') return null;
  const ym = periodoLengua(l, `${m[4]}-${mes(m[3])}`);
  return l === 'en' ? `${m[1]}–${m[2]} ${ym}` : l === 'ca' ? `Del ${m[1]} al ${m[2]} ${deCa(ym)}` : l === 'gl' ? `Do ${m[1]} ao ${m[2]} de ${ym}` : `${ym}: ${m[1]}–${m[2]}`;
}
/** El periodo de un dato del episodio («2025», «Octubre de 2026», «14 de diciembre de 2026») en la lengua, o null. */
export function periodoPodcast(l: Idioma, es: string): string | null {
  if (/^\d{4}$/.test(es)) return es;
  let m = /^([a-z]+) de (\d{4})$/i.exec(es);
  if (m && mes(m[1]) !== '00') return periodoLengua(l, `${m[2]}-${mes(m[1])}`);
  m = /^(\d{1,2}) de ([a-z]+) de (\d{4})$/i.exec(es);
  if (m && mes(m[2]) !== '00') return periodoLengua(l, `${m[3]}-${mes(m[2])}-${m[1].padStart(2, '0')}`);
  return null;
}

export interface TextosPodcast {
  titulo: string; desc: string; kicker: string; lead: string; leadEnlace: string; enCastellano: string;
  primero: string; primeroP: string; recibelo: string; enApp: string; porCorreo: string; correoEnlace: string;
  anteriores: string; sinAnteriores: string; comoH: string; como: string; todos: string;
  episodio: string; descEp: string; voces: string; boletin: string; mp3: string; capitulosH: string; diceH: string; transcripcion: string;
  datosNota: string; rep: Omit<TextosReproductor, 'caps'>;
}

export const PODCAST_UI: Record<Idioma, TextosPodcast> = {
  en: {
    titulo: 'The week in data: the podcast', desc: 'Four minutes every Monday with the official figures of the week in Spain, each with its date and source. In Spanish, with synthetic voices and official data.',
    kicker: 'Podcast · Every Monday · About 4 minutes · In Spanish', lead: 'The official figures of the week, each with its date and source, and no opinion. The', leadEnlace: 'Monday newsletter',
    enCastellano: 'The podcast is recorded in Spanish. Below each episode are its chapters and the data it mentions, with a link to each data sheet in English, and the Spanish transcript.',
    primero: 'First episode', primeroP: 'It comes out on Monday with the newsletter.', recibelo: 'Get it every Monday', enApp: 'In your podcast app, with this address:', porCorreo: 'Or in writing, by email:', correoEnlace: 'Subscribe to the newsletter (in Spanish)',
    anteriores: 'Previous episodes', sinAnteriores: 'Each week’s episodes will go here.',
    comoH: 'How it is made.', como: 'Every Monday, at the same time as the newsletter, it is recorded with the figures of that issue. The script is written by the same templates as the email, with the period and source of each figure; nobody edits it. The voices are synthetic, from ElevenLabs (Gabo and Laura López), and take turns. The opening music is “Digital Clouds”, by Mixkit.',
    todos: '← All episodes', episodio: 'Episode {n}', descEp: 'Episode {n} of the podcast “La semana en datos” (The week in data), in Spanish: {r}. Official figures with their date and source.',
    voces: 'Synthetic voices: Gabo and Laura López (ElevenLabs). The figures come, untouched, from that week’s', boletin: 'newsletter', mp3: 'Download the MP3',
    capitulosH: 'Chapters', diceH: 'What the episode says', transcripcion: 'Transcript in Spanish',
    datosNota: 'Each figure is the one published on the day of the newsletter. If the source corrects it later, the episode does not change: the up-to-date figure is on its data sheet.',
    rep: { escuchar: 'Listen to the episode', pausar: 'Pause', posicion: 'Position in the episode', velocidad: 'Speed', coma: false },
  },
  ca: {
    titulo: 'La setmana en dades: el pòdcast', desc: "Quatre minuts cada dilluns amb les xifres oficials de la setmana a Espanya, cadascuna amb la data i la font. En castellà, amb veus sintètiques i dades oficials.",
    kicker: 'Pòdcast · Cada dilluns · Uns 4 minuts · En castellà', lead: 'Les xifres oficials de la setmana, cadascuna amb la data i la font, i sense opinió. El', leadEnlace: 'butlletí dels dilluns',
    enCastellano: "El pòdcast es grava en castellà. Sota cada episodi hi ha els capítols i les dades que esmenta, amb l'enllaç a la fitxa de cadascuna en català, i la transcripció en castellà.",
    primero: 'Primer episodi', primeroP: 'Surt dilluns amb el butlletí.', recibelo: 'Rep-lo cada dilluns', enApp: 'A la teva aplicació de pòdcasts, amb aquesta adreça:', porCorreo: 'O per escrit, al correu:', correoEnlace: "Subscriu-te al butlletí (en castellà)",
    anteriores: 'Episodis anteriors', sinAnteriores: 'Aquí aniran els episodis de cada setmana.',
    comoH: 'Com es fa.', como: "Cada dilluns, alhora que el butlletí, es grava amb les xifres d'aquell número. El guió l'escriuen les mateixes plantilles que el correu, amb el període i la font de cada dada; ningú no el retoca. Les veus són sintètiques, d'ElevenLabs (Gabo i Laura López), i s'alternen. La música d'entrada és «Digital Clouds», de Mixkit.",
    todos: '← Tots els episodis', episodio: 'Episodi {n}', descEp: "Episodi {n} del pòdcast «La semana en datos» (La setmana en dades), en castellà: {r}. Xifres oficials amb la data i la font.",
    voces: "Veus sintètiques: Gabo i Laura López (ElevenLabs). Les xifres surten, sense tocar, del", boletin: "butlletí d'aquella setmana", mp3: "Descarregar l'MP3",
    capitulosH: 'Capítols', diceH: "El que diu l'episodi", transcripcion: 'Transcripció en castellà',
    datosNota: "Cada xifra és la que estava publicada el dia del butlletí. Si la font la corregeix després, l'episodi no canvia: la dada al dia és a la seva fitxa.",
    rep: { escuchar: "Escoltar l'episodi", pausar: 'Pausa', posicion: "Posició a l'episodi", velocidad: 'Velocitat', coma: true },
  },
  gl: {
    titulo: 'A semana en datos: o podcast', desc: 'Catro minutos cada luns coas cifras oficiais da semana en España, cada unha coa súa data e a súa fonte. En castelán, con voces sintéticas e datos oficiais.',
    kicker: 'Podcast · Cada luns · Uns 4 minutos · En castelán', lead: 'As cifras oficiais da semana, cada unha coa súa data e a súa fonte, e sen opinión. O', leadEnlace: 'boletín dos luns',
    enCastellano: 'O podcast grávase en castelán. Debaixo de cada episodio están os capítulos e os datos que menciona, coa ligazón á ficha de cada un en galego, e a transcrición en castelán.',
    primero: 'Primeiro episodio', primeroP: 'Sae o luns co boletín.', recibelo: 'Recíbeo cada luns', enApp: 'Na túa aplicación de podcasts, con este enderezo:', porCorreo: 'Ou por escrito, no correo:', correoEnlace: 'Subscríbete ao boletín (en castelán)',
    anteriores: 'Episodios anteriores', sinAnteriores: 'Aquí irán os episodios de cada semana.',
    comoH: 'Como se fai.', como: 'Cada luns, á vez que o boletín, grávase coas cifras dese número. O guión escríbeno as mesmas plantillas que o correo, co período e a fonte de cada dato; ninguén o retoca. As voces son sintéticas, de ElevenLabs (Gabo e Laura López), e altérnanse. A música de entrada é «Digital Clouds», de Mixkit.',
    todos: '← Todos os episodios', episodio: 'Episodio {n}', descEp: 'Episodio {n} do podcast «La semana en datos» (A semana en datos), en castelán: {r}. Cifras oficiais coa súa data e a súa fonte.',
    voces: 'Voces sintéticas: Gabo e Laura López (ElevenLabs). As cifras saen, sen tocar, do', boletin: 'boletín desa semana', mp3: 'Descargar o MP3',
    capitulosH: 'Capítulos', diceH: 'O que di o episodio', transcripcion: 'Transcrición en castelán',
    datosNota: 'Cada cifra é a que estaba publicada o día do boletín. Se a fonte a corrixe despois, o episodio non cambia: o dato ao día está na súa ficha.',
    rep: { escuchar: 'Escoitar o episodio', pausar: 'Pausa', posicion: 'Posición no episodio', velocidad: 'Velocidade', coma: true },
  },
  eu: {
    titulo: 'Astea datutan: podcasta', desc: 'Lau minutu astelehen guztietan, Espainiako asteko zifra ofizialekin, bakoitza bere data eta iturriarekin. Gaztelaniaz, ahots sintetikoekin eta datu ofizialekin.',
    kicker: 'Podcasta · Astelehenero · 4 minutu inguru · Gaztelaniaz', lead: 'Asteko zifra ofizialak, bakoitza bere data eta iturriarekin, eta iritzirik gabe. Hau da', leadEnlace: 'astelehenetako buletina',
    enCastellano: 'Podcasta gaztelaniaz grabatzen da. Atal bakoitzaren azpian ditu kapituluak eta aipatzen dituen datuak, bakoitzaren euskarazko fitxarako estekarekin, eta gaztelaniazko transkripzioa.',
    primero: 'Lehen atala', primeroP: 'Astelehenean aterako da, buletinarekin batera.', recibelo: 'Jaso astelehenero', enApp: 'Zure podcast-aplikazioan, helbide honekin:', porCorreo: 'Edo idatziz, posta elektronikoz:', correoEnlace: 'Harpidetu buletinera (gaztelaniaz)',
    anteriores: 'Aurreko atalak', sinAnteriores: 'Hemen egongo dira aste bakoitzeko atalak.',
    comoH: 'Nola egiten den.', como: 'Astelehenero, buletinarekin batera, ale horretako zifrekin grabatzen da. Gidoia posta elektronikoaren txantiloi berberek idazten dute, datu bakoitzaren aldiarekin eta iturriarekin; inork ez du ukitzen. Ahotsak sintetikoak dira, ElevenLabsenak (Gabo eta Laura López), eta txandaka aritzen dira. Sarrerako musika «Digital Clouds» da, Mixkitena.',
    todos: '← Atal guztiak', episodio: '{n}. atala', descEp: '«La semana en datos» (Astea datutan) podcastaren {n}. atala, gaztelaniaz: {r}. Zifra ofizialak, bere data eta iturriarekin.',
    voces: 'Ahots sintetikoak: Gabo eta Laura López (ElevenLabs). Zifrak, ukitu gabe, aste horretako', boletin: 'buletinetik datoz', mp3: 'Deskargatu MP3a',
    capitulosH: 'Kapituluak', diceH: 'Atalak dioena', transcripcion: 'Gaztelaniazko transkripzioa',
    datosNota: 'Zifra bakoitza buletinaren egunean argitaratuta zegoena da. Iturriak gero zuzentzen badu, atala ez da aldatzen: datu eguneratua bere fitxan dago.',
    rep: { escuchar: 'Entzun atala', pausar: 'Pausatu', posicion: 'Atalean zein puntutan', velocidad: 'Abiadura', coma: true },
  },
};
export const reproductorL = (l: Idioma): TextosReproductor => ({ ...PODCAST_UI[l].rep, caps: Object.fromEntries(Object.entries(CAPITULOS_PODCAST).map(([es, v]) => [es, v[I(l)]])) });
