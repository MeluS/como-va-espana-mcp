// /avisos/ (avisos de datos: temas, publicaciones, datos sueltos y lugares) en inglés, catalán, gallego y euskera. Los
// avisos se escriben y se envían en castellano (correos, notificaciones, calendarios y RSS): la página en otra lengua lo
// dice, deja elegir lo mismo y apuntarse. La página es un solo componente (src/components/avisos/Avisos.astro); el
// castellano sigue con sus textos de siempre. Los nombres de las publicaciones van por TEXTOS_CAL (calendario.ts) y los
// de los temas por SECCIONES. Traducción hecha a mano. Sin imports de node. En euskera no se pegan sufijos a una marca.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_AVISOS: Cuatro = ['alerts', 'avisos', 'avisos', 'oharrak'];
export const avisosHref = (l: Idioma | 'es') => (l === 'es' ? '/avisos/' : `/${l}/${RUTA_AVISOS[K[l]]}/`);
/** Los datos que se pueden seguir, con su nombre en la lengua (src/pages/avisos/indice-[l].json.ts). */
export const indiceAvisosHref = (l: Idioma) => `/avisos/indice-${l}.json`;

/** Textos del script de la página (van en data-t; sin ellos, el script usa los de siempre en castellano). */
export type TextosAvisosJs = {
  tipos: [string, string, string][]; y: string; nada: string; marca: string; proximo: string;
  seguir: string; seguirX: string; seguirN: string; suFicha: string; todosSusDatos: string; yaEnLista: string;
  ningun: string; cargando: string; vacias: string[]; marcaAlgo: string; invalida: string; hecho: string; apuntado: string;
  error: string; sinRed: string; enlace: string; noAdmite: string; guardarMarcado: string; activadas: string;
  sinPermiso: string; pruebas: string; noActivar: string; hechoPush: string; activar: string; desactivadas: string;
  /** Lo que se pone delante del tipo de un lugar: «Comunidad autónoma», «Provincia», «Municipio (Madrid)». */
  tiposLugar: Record<string, string>;
};

export type TextosAvisos = {
  title: string; description: string; crumbCal: string; crumb: string; kicker: string; h1: [string, string, string]; lead: string;
  ventajas: [string, string, string]; enCastellano: string; muestraCap: string; verDato: string; datoDe: string;
  paso1: string; rapidasAria: string; esencial: string; todos: string; nada: string; buscaLabel: string; buscaPh: string; buscaNota: string;
  sueltosLeg: string; prensaLeg: string; agendaNombre: string; agendaB: string; agendaNota: string;
  docentesLeg: string; docentesNombre: string; docentesB: string; docentesNota: string;
  conFecha: [string, string, string]; datosN: string; elegir: string; elegirEn: string; proximo: string; conTema: string; verTodos: string;
  lugaresLeg: string; lugaresNota: string; barraNada: string; barraMarca: string; continuar: string; continuarSr: string;
  paso2: string; ritmosAria: string; momento: [string, string]; diario: [string, string]; lunes: [string, string]; ritmoNota: string;
  paso3: string; tabsAria: string; tabs: [string, string][]; correoLabel: string; ph: string; seguir: string; trampa: string;
  gestion: [string, string]; boletinB: string; boletinNota: string; verEste: string; boletinLunes: string; guardar: string; baja: string;
  altaNota: string; navP: string; activar: string; desactivar: string; iphone: string; calP: string; calTitle: string; sinCal: string;
  todoCal: [string, string, string, string, string]; rssP: string; sinRss: string; rssTodos: string;
  /** Preguntas y respuestas de abajo; las respuestas, en HTML con las direcciones en castellano (localizarHtml las cambia). */
  faq: [string, string][];
  js: TextosAvisosJs;
};

const TG = 'href="https://t.me/comovaespana" target="_blank" rel="noopener"';
const WA = 'href="https://whatsapp.com/channel/0029VbEedm97IUYSN4OB2A2Q" target="_blank" rel="noopener"';
const BOT = 'href="https://t.me/comovaespanabot" target="_blank" rel="noopener"';

export const AVISOS_UI: Record<Idioma, TextosAvisos> = {
  en: {
    title: 'Alerts for official data',
    description: 'Choose the topics, figures or places you want to follow (jobs, housing, prices, health…) and we will let you know when something new comes out: straight away, in a daily summary or every Monday. By email, in your browser, in your calendar or by RSS. Free, and you can unsubscribe in one click.',
    crumbCal: 'Calendar', crumb: 'Alerts', kicker: 'Alerts and newsletter · free', h1: ['Follow the topics ', 'you care about', ''],
    lead: 'Choose whole topics, a single figure or a place. When the source publishes something new, you get the figure with its period: straight away, in a daily summary or only on Mondays.',
    ventajas: ['Only what you choose', 'No advertising', 'Unsubscribe in one click'],
    enCastellano: 'This page is in English, but the alerts are sent in Spanish: emails, notifications, calendars and RSS feeds are written in Spanish, with the figure and its period.',
    muestraCap: 'What an alert looks like · the latest real one', verDato: 'See the figure and its series', datoDe: 'Figure for {p}',
    paso1: 'What do you want to follow?', rapidasAria: 'Quick selections', esencial: 'The essentials', todos: 'All topics', nada: 'None',
    buscaLabel: 'Search for a figure to follow it', buscaPh: 'Search for a figure: unemployment, CPI, rent, waiting lists…',
    buscaNota: 'You can follow any of the {n} figures on the website that do not change every day, whether or not they have a date in the calendar.',
    sueltosLeg: 'Single figures you follow', prensaLeg: 'For the press', agendaNombre: 'The week’s agenda', agendaB: 'The week’s agenda, every Friday',
    agendaNota: 'An email on Friday afternoons with the official data coming out the following week, with day, time, source and period. Email only.',
    docentesLeg: 'For teachers', docentesNombre: 'For teachers, every Sunday', docentesB: 'Classroom activities with new figures, every Sunday',
    docentesNota: 'An email on Sunday afternoons with the classroom activities whose answer has a new figure that week and what is new on the teachers’ page. If there is nothing new, nothing is sent. Email only.',
    conFecha: ['no fixed date', '1 release with a date', '{n} releases with a date'], datosN: '{n} figures', elegir: 'Choose one by one', elegirEn: ' in {x}', proximo: 'next',
    conTema: 'With the whole topic you also get the other figures in {x}, which have no fixed date: they come out when the source updates them.',
    verTodos: 'See all topics ({n} more)', lugaresLeg: 'Your places · up to {n}',
    lugaresNota: 'Every new figure for a municipality, a province or a region, whatever the series. To follow one, open its page in Spanish and press «Avísame de este lugar»: <a href="/territorios/" hreflang="es">regions and provinces</a> or <a href="/territorios/municipios/" hreflang="es">municipalities</a>.',
    barraNada: 'Nothing chosen', barraMarca: 'Tick what you want to follow', continuar: 'Continue', continuarSr: ': choose how often and how we alert you',
    paso2: 'How often?', ritmosAria: 'How often you get it',
    momento: ['Straight away', 'An email as soon as each figure comes out. Those that arrive with the overnight download come together in one.'],
    diario: ['A daily summary', 'A single email in the afternoon, and only on days when there is data for what you follow.'],
    lunes: ['Mondays only', 'The newsletter «La semana en datos», with your topics at the top. No other emails.'],
    ritmoNota: 'The frequency applies to email. In the browser, the calendar and RSS everything arrives straight away.',
    paso3: 'Where?', tabsAria: 'How to be alerted', tabs: [['Email', 'Recommended'], ['This browser', 'No email needed'], ['Calendar', 'The dates'], ['RSS', 'For apps']],
    correoLabel: 'Your email address', ph: 'you@example.com', seguir: 'Follow', trampa: 'Do not fill in this field',
    gestion: ['What ', ' follows. Change the topics, figures or frequency above and save.'],
    boletinB: 'Also the Monday newsletter', boletinNota: '«La semana en datos»: what the sources have published during the week (in Spanish).', verEste: 'See this week’s issue',
    boletinLunes: 'Included: with «Mondays only», your topics come inside the newsletter.', guardar: 'Save changes', baja: 'Unsubscribe',
    altaNota: 'A single email to confirm the address; nothing is sent until you confirm. Every email has a link to change what you follow and another to unsubscribe.',
    navP: 'A notification on your phone or computer even when the website is not open. No email needed.', activar: 'Turn on notifications', desactivar: 'Turn off',
    iphone: 'On iPhone and iPad, first add the website to the home screen (Share, «Add to Home Screen») and open it from there.',
    calP: 'The dates and times of the releases you follow in Google Calendar, Apple or Outlook. They update themselves if a source changes the date. There is one calendar per release.',
    calTitle: 'Release dates: {n} ({f})', sinCal: 'Tick a topic or a release with a date above to see its calendar here.',
    todoCal: ['Want everything? ', 'Add the full calendar', ' or ', 'download the file', '.'],
    rssP: 'Every figure that arrives, with its number, in your RSS reader. It also works to send it to Slack, Discord or your own group with a service such as IFTTT or Zapier.',
    sinRss: 'Tick above the topics or releases you want to follow by RSS.', rssTodos: 'RSS for all figures',
    faq: [
      ['When does it arrive?', 'Figures with a date in the <a href="/calendario/">calendar</a> are collected automatically a few minutes after they come out. Those without one (health, energy, infrastructure…) arrive when the overnight download finds a new period at the source.'],
      ['What is a new figure?', 'A new period published by the source. The website adding an indicator or correcting a series does not trigger any alert. Figures that change every day or every week (fuel, electricity, reservoirs) are not alerted: they are on the home page.'],
      ['How do I change what I get?', 'Every email has a link to change what you follow or the frequency, and another to unsubscribe. If you sign up again with the same address, we will ask you to confirm the change from your email.'],
      ['What do you store?', 'Your address, what you follow, the frequency and, if you chose a summary, the figures waiting for that email. In the browser, the alert address the browser itself provides, not who you are. Unsubscribing deletes everything. <a href="/privacidad/#avisos-datos">Privacy</a>'],
      ['And on Telegram or WhatsApp?', `The <a ${TG}>Telegram channel</a> carries the same as X: every new figure and every breaking report as soon as it is published, and the other posts of the day. The <a ${WA}>WhatsApp channel</a> has a weekly summary. They are for everyone: there are no topics to choose. And if you want to ask about a figure, the bot <a ${BOT}>@comovaespanabot</a> answers on Telegram like the website’s chat. All in Spanish.`],
    ],
    js: {
      tipos: [['tema', 'topic', 'topics'], ['publicacion', 'release', 'releases'], ['dato', 'figure', 'figures'], ['lugar', 'place', 'places'], ['agenda', 'the Friday agenda', 'the Friday agenda'], ['docentes', 'the teachers’ alert', 'the teachers’ alert']],
      y: ' and ', nada: 'Nothing chosen', marca: 'Tick what you want to follow', proximo: '· next up, {n}, on {f}',
      seguir: 'Follow', seguirX: 'Follow {x}', seguirN: 'Follow your selection ({n})', suFicha: 'its page', todosSusDatos: 'all its figures', yaEnLista: ' · already on your list',
      ningun: 'No figure with that name. Try another word or choose the whole topic.', cargando: 'Loading the figures…',
      vacias: ['the', 'of', 'in', 'and', 'a', 'an', 'for', 'by', 'to', 'on'],
      marcaAlgo: 'Tick at least one topic or figure above that you want to follow.', invalida: 'Enter a valid email address.',
      hecho: 'Done. We have sent you an email: press its link to confirm. If you already followed something with this address, the email confirms the change. If you cannot see it, check your spam folder. The alerts are in Spanish.',
      apuntado: 'Signed up. You will get an email to confirm the address as soon as the alerts are running.',
      error: 'The address could not be signed up. Try again in a while.', sinRed: 'No connection to the website. Try again in a while.',
      enlace: 'That link is no longer valid: you may have confirmed before, unsubscribed, or it may have expired. You can sign up again here.',
      noAdmite: 'This browser does not support website notifications. On iPhone, first add the website to the home screen.',
      guardarMarcado: 'Save selection', activadas: 'Notifications are turned on in this browser.',
      sinPermiso: 'The browser has not allowed notifications. You can change it in the site settings.', pruebas: 'Alerts are not turned on in testing.',
      noActivar: 'Could not turn them on. Try again in a while.', hechoPush: 'Done. In this browser you follow {r}.', activar: 'Turn on notifications',
      desactivadas: 'Notifications turned off in this browser.',
      tiposLugar: { 'Comunidad autónoma': 'Autonomous region', 'Ciudad autónoma': 'Autonomous city', 'Provincia': 'Province', 'Municipio': 'Municipality' },
    },
  },
  ca: {
    title: 'Avisos de dades oficials',
    description: 'Tria els temes, les dades o els llocs que vols seguir (ocupació, habitatge, preus, sanitat…) i t\'avisem quan surt alguna cosa nova: al moment, en un resum diari o cada dilluns. Per correu, al navegador, al teu calendari o per RSS. Gratuït i amb la baixa en un clic.',
    crumbCal: 'Calendari', crumb: 'Avisos', kicker: 'Avisos i butlletí · gratuït', h1: ['Segueix els temes que ', 't\'importen', ''],
    lead: 'Tria temes sencers, una dada concreta o un lloc. Quan la font publica alguna cosa nova, t\'arriba la xifra amb el seu període: al moment, en un resum al dia o només els dilluns.',
    ventajas: ['Només el que triïs', 'Sense publicitat', 'Baixa en un clic'],
    enCastellano: 'Aquesta pàgina és en català, però els avisos s\'envien en castellà: els correus, les notificacions, els calendaris i els RSS estan escrits en castellà, amb la xifra i el seu període.',
    muestraCap: 'Així arriba un avís · l\'últim de debò', verDato: 'Veure la dada i la seva sèrie', datoDe: 'Dada: {p}',
    paso1: 'Què vols seguir?', rapidasAria: 'Seleccions ràpides', esencial: 'L\'essencial', todos: 'Tots els temes', nada: 'Res',
    buscaLabel: 'Cerca una dada per seguir-la', buscaPh: 'Cerca una dada: atur, IPC, lloguer, llistes d\'espera…',
    buscaNota: 'Es pot seguir qualsevol de les {n} dades del web que no canvien cada dia, tinguin o no data al calendari.',
    sueltosLeg: 'Dades soltes que segueixes', prensaLeg: 'Per a la premsa', agendaNombre: 'L\'agenda de la setmana', agendaB: 'L\'agenda de la setmana, cada divendres',
    agendaNota: 'Un correu els divendres a la tarda amb les dades oficials que surten la setmana següent, amb dia, hora, font i període. Només per correu.',
    docentesLeg: 'Per a docents', docentesNombre: 'Per a docents, cada diumenge', docentesB: 'Activitats de classe amb xifres noves, cada diumenge',
    docentesNota: 'Un correu els diumenges a la tarda amb les activitats de classe la solució de les quals té una dada nova aquella setmana i el que hi ha de nou a la pàgina per a docents. Si no hi ha res de nou, no arriba. Només per correu.',
    conFecha: ['sense data fixa', '1 publicació amb data', '{n} publicacions amb data'], datosN: '{n} dades', elegir: 'Triar-los un per un', elegirEn: ' a {x}', proximo: 'pròxim',
    conTema: 'Amb el tema sencer també arriben les altres dades del tema ({x}), que no tenen data fixa: surten quan la font les actualitza.',
    verTodos: 'Veure tots els temes ({n} més)', lugaresLeg: 'Els teus llocs · fins a {n}',
    lugaresNota: 'Cada dada nova d\'un municipi, una província o una comunitat, sigui de la sèrie que sigui. Per seguir-ne un, obre la seva fitxa en castellà i prem «Avísame de este lugar»: <a href="/territorios/" hreflang="es">comunitats i províncies</a> o <a href="/territorios/municipios/" hreflang="es">municipis</a>.',
    barraNada: 'Res triat', barraMarca: 'Marca el que vols seguir', continuar: 'Continuar', continuarSr: ': triar cada quant i com t\'avisem',
    paso2: 'Cada quant?', ritmosAria: 'Cada quant t\'arriba',
    momento: ['Al moment', 'Un correu tan bon punt surt cada dada. Les que arriben amb la descàrrega de la nit van juntes en un.'],
    diario: ['Un resum al dia', 'Un sol correu a la tarda, i només els dies que hi hagi dades del que segueixes.'],
    lunes: ['Només els dilluns', 'El butlletí «La semana en datos», amb el teu a dalt. Cap altre correu.'],
    ritmoNota: 'El ritme és per al correu. Al navegador, al calendari i a l\'RSS tot arriba al moment.',
    paso3: 'On?', tabsAria: 'Forma d\'avís', tabs: [['Correu', 'Recomanat'], ['Aquest navegador', 'Sense donar el correu'], ['Calendari', 'Les dates'], ['RSS', 'Per a programes']],
    correoLabel: 'La teva adreça de correu', ph: 'tu@example.cat', seguir: 'Seguir', trampa: 'No emplenis aquest camp',
    gestion: ['El que segueix ', '. Canvia a dalt els temes, les dades o el ritme i desa.'],
    boletinB: 'A més, el butlletí dels dilluns', boletinNota: '«La semana en datos»: el que han publicat les fonts durant la setmana (en castellà).', verEste: 'Veure el d\'aquesta setmana',
    boletinLunes: 'Hi va inclòs: amb «Només els dilluns», el teu arriba dins del butlletí.', guardar: 'Desar els canvis', baja: 'Donar-me de baixa',
    altaNota: 'Un sol correu per confirmar l\'adreça; sense confirmar no s\'envia res. Cada enviament porta un enllaç per canviar el que segueixes i un altre per donar-te de baixa.',
    navP: 'Una notificació al mòbil o a l\'ordinador encara que no tinguis el web obert. No cal donar el correu.', activar: 'Activar les notificacions', desactivar: 'Desactivar',
    iphone: 'A l\'iPhone i l\'iPad, primer afegeix el web a la pantalla d\'inici (Compartir, «Afegir a la pantalla d\'inici») i obre\'l des d\'allà.',
    calP: 'Les dates i hores de les publicacions que segueixes a Google Calendar, Apple o Outlook. S\'actualitzen soles si una font canvia la data. Hi ha un calendari per publicació.',
    calTitle: 'Dates de publicació: {n} ({f})', sinCal: 'Marca a dalt un tema o una publicació amb data per veure aquí el seu calendari.',
    todoCal: ['Ho vols tot? ', 'Afegir el calendari complet', ' o ', 'baixar el fitxer', '.'],
    rssP: 'Cada dada que arriba, amb la seva xifra, al teu lector d\'RSS. També serveix per portar-la a Slack, Discord o un grup propi amb un servei com IFTTT o Zapier.',
    sinRss: 'Marca a dalt els temes o les publicacions que vols seguir per RSS.', rssTodos: 'RSS de totes les dades',
    faq: [
      ['Quan arriba?', 'Les dades amb data al <a href="/calendario/">calendari</a> es recullen soles pocs minuts després de sortir. Les que no en tenen (sanitat, energia, infraestructures…) arriben quan la descàrrega de cada nit troba un període nou a la font.'],
      ['Què és una dada nova?', 'Un període nou publicat per la font. Que el web afegeixi un indicador o corregeixi una sèrie no dispara cap avís. Les dades que canvien cada dia o cada setmana (carburants, llum, embassaments) no s\'avisen: són a la portada.'],
      ['Com canvio el que m\'arriba?', 'Cada correu porta un enllaç per canviar el que segueixes o el ritme, i un altre per donar-te de baixa. Si t\'apuntes una altra vegada amb la mateixa adreça, et demanarem que confirmis el canvi des del teu correu.'],
      ['Què guardeu?', 'La teva adreça, el que segueixes, el ritme i, si vas triar un resum, les dades que esperen aquell correu. Al navegador, l\'adreça d\'avisos que dona el mateix navegador, no qui ets. Amb la baixa s\'esborra tot. <a href="/privacidad/#avisos-datos">Privadesa</a>'],
      ['I a Telegram o WhatsApp?', `Al <a ${TG}>canal de Telegram</a> surt el mateix que a X: cada dada nova i cada informe d'última hora tan bon punt es publica, i els altres posts del dia. Al <a ${WA}>canal de WhatsApp</a>, un resum de la setmana. Són per a tothom: no s'hi trien temes. I si vols preguntar una dada, el bot <a ${BOT}>@comovaespanabot</a> et contesta a Telegram com el xat del web. Tot en castellà.`],
    ],
    js: {
      tipos: [['tema', 'tema', 'temes'], ['publicacion', 'publicació', 'publicacions'], ['dato', 'dada', 'dades'], ['lugar', 'lloc', 'llocs'], ['agenda', 'l\'agenda dels divendres', 'l\'agenda dels divendres'], ['docentes', 'l\'avís per a docents', 'l\'avís per a docents']],
      y: ' i ', nada: 'Res triat', marca: 'Marca el que vols seguir', proximo: '· el pròxim, {n}, el {f}',
      seguir: 'Seguir', seguirX: 'Seguir {x}', seguirN: 'Seguir el que has marcat ({n})', suFicha: 'la seva fitxa', todosSusDatos: 'totes les seves dades', yaEnLista: ' · ja és a la teva llista',
      ningun: 'Cap dada amb aquest nom. Prova amb una altra paraula o tria el tema sencer.', cargando: 'Carregant les dades…',
      vacias: ['de', 'del', 'la', 'les', 'el', 'els', 'en', 'a', 'al', 'i', 'un', 'una', 'per'],
      marcaAlgo: 'Marca a dalt almenys un tema o una dada que vulguis seguir.', invalida: 'Escriu una adreça de correu vàlida.',
      hecho: 'Fet. T\'hem enviat un correu: prem el seu enllaç per confirmar. Si ja seguies alguna cosa amb aquesta adreça, el correu serveix per confirmar el canvi. Si no el veus, mira al correu brossa. Els avisos són en castellà.',
      apuntado: 'Apuntat. T\'arribarà un correu per confirmar l\'adreça tan bon punt els avisos estiguin en marxa.',
      error: 'No s\'ha pogut apuntar l\'adreça. Prova-ho d\'aquí a una estona.', sinRed: 'No hi ha connexió amb el web. Prova-ho d\'aquí a una estona.',
      enlace: 'Aquest enllaç ja no val: potser vas confirmar abans, et vas donar de baixa o ha caducat. Pots apuntar-te una altra vegada aquí.',
      noAdmite: 'Aquest navegador no admet notificacions de webs. A l\'iPhone, afegeix abans el web a la pantalla d\'inici.',
      guardarMarcado: 'Desar el que has marcat', activadas: 'Les notificacions estan activades en aquest navegador.',
      sinPermiso: 'El navegador no ha donat permís per a les notificacions. Ho pots canviar a la configuració del lloc.', pruebas: 'Els avisos no s\'activen en proves.',
      noActivar: 'No s\'han pogut activar. Prova-ho d\'aquí a una estona.', hechoPush: 'Fet. En aquest navegador segueixes {r}.', activar: 'Activar les notificacions',
      desactivadas: 'Notificacions desactivades en aquest navegador.',
      tiposLugar: { 'Comunidad autónoma': 'Comunitat autònoma', 'Ciudad autónoma': 'Ciutat autònoma', 'Provincia': 'Província', 'Municipio': 'Municipi' },
    },
  },
  gl: {
    title: 'Avisos de datos oficiais',
    description: 'Escolle os temas, os datos ou os lugares que queres seguir (emprego, vivenda, prezos, sanidade…) e avisámoste cando sae algo novo: ao momento, nun resumo diario ou cada luns. Por correo, no navegador, no teu calendario ou por RSS. De balde e coa baixa nun clic.',
    crumbCal: 'Calendario', crumb: 'Avisos', kicker: 'Avisos e boletín · de balde', h1: ['Segue os temas que ', 'che importan', ''],
    lead: 'Escolle temas enteiros, un dato concreto ou un lugar. Cando a fonte publica algo novo, chégache a cifra co seu período: ao momento, nun resumo ao día ou só os luns.',
    ventajas: ['Só o que escollas', 'Sen publicidade', 'Baixa nun clic'],
    enCastellano: 'Esta páxina está en galego, pero os avisos envíanse en castelán: os correos, as notificacións, os calendarios e os RSS están escritos en castelán, coa cifra e o seu período.',
    muestraCap: 'Así chega un aviso · o último de verdade', verDato: 'Ver o dato e a súa serie', datoDe: 'Dato de {p}',
    paso1: 'Que queres seguir?', rapidasAria: 'Seleccións rápidas', esencial: 'O esencial', todos: 'Todos os temas', nada: 'Nada',
    buscaLabel: 'Busca un dato para seguilo', buscaPh: 'Busca un dato: paro, IPC, aluguer, listas de espera…',
    buscaNota: 'Pódese seguir calquera dos {n} datos da web que non cambian cada día, teñan ou non data no calendario.',
    sueltosLeg: 'Datos soltos que segues', prensaLeg: 'Para a prensa', agendaNombre: 'A axenda da semana', agendaB: 'A axenda da semana, cada venres',
    agendaNota: 'Un correo os venres pola tarde cos datos oficiais que saen a semana seguinte, con día, hora, fonte e período. Só por correo.',
    docentesLeg: 'Para docentes', docentesNombre: 'Para docentes, cada domingo', docentesB: 'Actividades de clase con cifras novas, cada domingo',
    docentesNota: 'Un correo os domingos pola tarde coas actividades de clase cuxa solución ten un dato novo esa semana e o novo da páxina para docentes. Se non hai nada novo, non chega. Só por correo.',
    conFecha: ['sen data fixa', '1 publicación con data', '{n} publicacións con data'], datosN: '{n} datos', elegir: 'Escoller un a un', elegirEn: ' en {x}', proximo: 'próximo',
    conTema: 'Co tema enteiro chegan tamén os demais datos de {x}, que non teñen data fixa: saen cando a fonte os actualiza.',
    verTodos: 'Ver todos os temas ({n} máis)', lugaresLeg: 'Os teus lugares · ata {n}',
    lugaresNota: 'Cada dato novo dun concello, unha provincia ou unha comunidade, sexa da serie que sexa. Para seguir un, abre a súa ficha en castelán e preme «Avísame de este lugar»: <a href="/territorios/" hreflang="es">comunidades e provincias</a> ou <a href="/territorios/municipios/" hreflang="es">concellos</a>.',
    barraNada: 'Nada escollido', barraMarca: 'Marca o que queres seguir', continuar: 'Continuar', continuarSr: ': escoller cada canto e como te avisamos',
    paso2: 'Cada canto?', ritmosAria: 'Cada canto che chega',
    momento: ['Ao momento', 'Un correo en canto sae cada dato. Os que chegan coa descarga da noite van xuntos nun.'],
    diario: ['Un resumo ao día', 'Un só correo pola tarde, e só os días en que haxa datos do que segues.'],
    lunes: ['Só os luns', 'O boletín «La semana en datos», co teu arriba. Ningún correo máis.'],
    ritmoNota: 'O ritmo é para o correo. No navegador, no calendario e no RSS todo chega ao momento.',
    paso3: 'Onde?', tabsAria: 'Forma de aviso', tabs: [['Correo', 'Recomendado'], ['Este navegador', 'Sen dar o correo'], ['Calendario', 'As datas'], ['RSS', 'Para programas']],
    correoLabel: 'O teu enderezo de correo', ph: 'ti@example.gal', seguir: 'Seguir', trampa: 'Non enchas este campo',
    gestion: ['O que segue ', '. Cambia arriba os temas, os datos ou o ritmo e garda.'],
    boletinB: 'Ademais, o boletín dos luns', boletinNota: '«La semana en datos»: o que publicaron as fontes na semana (en castelán).', verEste: 'Ver o desta semana',
    boletinLunes: 'Vai incluído: con «Só os luns», o teu chega dentro do boletín.', guardar: 'Gardar os cambios', baja: 'Darme de baixa',
    altaNota: 'Un só correo para confirmar o enderezo; sen confirmar non se envía nada. Cada envío leva unha ligazón para cambiar o que segues e outra para darte de baixa.',
    navP: 'Unha notificación no móbil ou no ordenador aínda que non teñas a web aberta. Non fai falta dar o correo.', activar: 'Activar as notificacións', desactivar: 'Desactivar',
    iphone: 'En iPhone e iPad, primeiro engade a web á pantalla de inicio (Compartir, «Engadir á pantalla de inicio») e ábrea desde aí.',
    calP: 'As datas e horas das publicacións que segues en Google Calendar, Apple ou Outlook. Actualízanse soas se unha fonte cambia a data. Hai un calendario por publicación.',
    calTitle: 'Datas de publicación: {n} ({f})', sinCal: 'Marca arriba un tema ou unha publicación con data para ver aquí o seu calendario.',
    todoCal: ['Queres todo? ', 'Engadir o calendario completo', ' ou ', 'descargar o ficheiro', '.'],
    rssP: 'Cada dato que chega, coa súa cifra, no teu lector de RSS. Tamén serve para levalo a Slack, Discord ou un grupo propio cun servizo como IFTTT ou Zapier.',
    sinRss: 'Marca arriba os temas ou as publicacións que queres seguir por RSS.', rssTodos: 'RSS de todos os datos',
    faq: [
      ['Cando chega?', 'Os datos con data no <a href="/calendario/">calendario</a> recóllense sós aos poucos minutos de saír. Os que non a teñen (sanidade, enerxía, infraestruturas…) chegan cando a descarga de cada noite atopa un período novo na fonte.'],
      ['Que é un dato novo?', 'Un período novo publicado pola fonte. Que a web engada un indicador ou corrixa unha serie non dispara ningún aviso. Os datos que cambian cada día ou cada semana (carburantes, luz, encoros) non se avisan: están na portada.'],
      ['Como cambio o que me chega?', 'Cada correo leva unha ligazón para cambiar o que segues ou o ritmo, e outra para darte de baixa. Se te apuntas outra vez co mesmo enderezo, pedirémosche que confirmes o cambio desde o teu correo.'],
      ['Que gardades?', 'O teu enderezo, o que segues, o ritmo e, se escolliches un resumo, os datos que agardan a ese correo. No navegador, o enderezo de avisos que dá o propio navegador, non quen es. Coa baixa bórrase todo. <a href="/privacidad/#avisos-datos">Privacidade</a>'],
      ['E en Telegram ou WhatsApp?', `No <a ${TG}>canal de Telegram</a> sae o mesmo que en X: cada dato novo e cada informe de última hora en canto se publica, e os demais posts do día. No <a ${WA}>canal de WhatsApp</a>, un resumo da semana. Son para todos: non se escollen temas. E se queres preguntar un dato, o bot <a ${BOT}>@comovaespanabot</a> contéstache en Telegram como o chat da web. Todo en castelán.`],
    ],
    js: {
      tipos: [['tema', 'tema', 'temas'], ['publicacion', 'publicación', 'publicacións'], ['dato', 'dato', 'datos'], ['lugar', 'lugar', 'lugares'], ['agenda', 'a axenda dos venres', 'a axenda dos venres'], ['docentes', 'o aviso para docentes', 'o aviso para docentes']],
      y: ' e ', nada: 'Nada escollido', marca: 'Marca o que queres seguir', proximo: '· o próximo, {n}, o {f}',
      seguir: 'Seguir', seguirX: 'Seguir {x}', seguirN: 'Seguir o marcado ({n})', suFicha: 'a súa ficha', todosSusDatos: 'todos os seus datos', yaEnLista: ' · xa está na túa lista',
      ningun: 'Ningún dato con ese nome. Proba con outra palabra ou escolle o tema enteiro.', cargando: 'Cargando os datos…',
      vacias: ['de', 'do', 'da', 'dos', 'das', 'o', 'a', 'os', 'as', 'en', 'no', 'na', 'por', 'para', 'e', 'un', 'unha'],
      marcaAlgo: 'Marca arriba polo menos un tema ou un dato que queiras seguir.', invalida: 'Escribe un enderezo de correo válido.',
      hecho: 'Feito. Enviámosche un correo: preme a súa ligazón para confirmar. Se xa seguías algo con este enderezo, o correo serve para confirmar o cambio. Se non o ves, mira no correo non desexado. Os avisos están en castelán.',
      apuntado: 'Apuntado. Chegarache un correo para confirmar o enderezo en canto os avisos estean en marcha.',
      error: 'Non se puido apuntar o enderezo. Proba dentro dun anaco.', sinRed: 'Non hai conexión coa web. Proba dentro dun anaco.',
      enlace: 'Esa ligazón xa non vale: pode que confirmases antes, que te desses de baixa ou que caducase. Podes apuntarte outra vez aquí.',
      noAdmite: 'Este navegador non admite notificacións de webs. En iPhone, engade antes a web á pantalla de inicio.',
      guardarMarcado: 'Gardar o marcado', activadas: 'As notificacións están activadas neste navegador.',
      sinPermiso: 'O navegador non deu permiso para as notificacións. Podes cambialo nos axustes do sitio.', pruebas: 'Os avisos non se activan en probas.',
      noActivar: 'Non se puideron activar. Proba dentro dun anaco.', hechoPush: 'Feito. Neste navegador segues {r}.', activar: 'Activar as notificacións',
      desactivadas: 'Notificacións desactivadas neste navegador.',
      tiposLugar: { 'Comunidad autónoma': 'Comunidade autónoma', 'Ciudad autónoma': 'Cidade autónoma', 'Provincia': 'Provincia', 'Municipio': 'Concello' },
    },
  },
  eu: {
    title: 'Datu ofizialen abisuak',
    description: 'Aukeratu jarraitu nahi dituzun gaiak, datuak edo lekuak (enplegua, etxebizitza, prezioak, osasuna…) eta zerbait berria ateratzen denean abisatuko dizugu: berehala, eguneko laburpen batean edo astelehenero. Posta elektronikoz, nabigatzailean, zure egutegian edo RSS bidez. Doan, eta baja klik batean.',
    crumbCal: 'Egutegia', crumb: 'Abisuak', kicker: 'Abisuak eta buletina · doan', h1: ['Jarraitu ', 'axola zaizkizun', ' gaiak'],
    lead: 'Aukeratu gai osoak, datu zehatz bat edo leku bat. Iturriak zerbait berria argitaratzen duenean, zifra eta haren aldia jasoko dituzu: berehala, eguneko laburpen batean edo astelehenetan bakarrik.',
    ventajas: ['Zuk aukeratzen duzuna bakarrik', 'Publizitaterik gabe', 'Baja klik batean'],
    enCastellano: 'Orri hau euskaraz dago, baina abisuak gaztelaniaz bidaltzen dira: mezuak, jakinarazpenak, egutegiak eta RSSak gaztelaniaz idatzita daude, zifrarekin eta haren aldiarekin.',
    muestraCap: 'Horrela iristen da abisu bat · benetako azkena', verDato: 'Ikusi datua eta haren seriea', datoDe: 'Datua: {p}',
    paso1: 'Zer jarraitu nahi duzu?', rapidasAria: 'Hautaketa azkarrak', esencial: 'Funtsezkoa', todos: 'Gai guztiak', nada: 'Ezer ez',
    buscaLabel: 'Bilatu datu bat hura jarraitzeko', buscaPh: 'Bilatu datu bat: langabezia, KPI, alokairua, itxaron-zerrendak…',
    buscaNota: 'Egunero aldatzen ez diren webguneko datu guztiak jarraitu daitezke (guztira: {n}), egutegian datarik izan ala ez.',
    sueltosLeg: 'Jarraitzen dituzun datu solteak', prensaLeg: 'Prentsarentzat', agendaNombre: 'Asteko agenda', agendaB: 'Asteko agenda, ostiralero',
    agendaNota: 'Mezu bat ostiral arratsaldeetan, hurrengo astean aterako diren datu ofizialekin: eguna, ordua, iturria eta aldia. Posta elektronikoz bakarrik.',
    docentesLeg: 'Irakasleentzat', docentesNombre: 'Irakasleentzat, igandero', docentesB: 'Zifra berriak dituzten ikasgelako jarduerak, igandero',
    docentesNota: 'Mezu bat igande arratsaldeetan, aste horretan datu berria duten ikasgelako jarduerekin eta irakasleen orriko berritasunekin. Ezer berririk ez badago, ez da iristen. Posta elektronikoz bakarrik.',
    conFecha: ['data finkorik gabe', 'argitalpen 1 datarekin', '{n} argitalpen datarekin'], datosN: '{n} datu', elegir: 'Banan-banan aukeratu', elegirEn: ' ({x})', proximo: 'hurrengoa',
    conTema: 'Gai osoarekin, data finkorik ez duten gainerako datuak ere iristen dira (gaia: {x}): iturriak eguneratzen dituenean ateratzen dira.',
    verTodos: 'Ikusi gai guztiak ({n} gehiago)', lugaresLeg: 'Zure lekuak · gehienez {n}',
    lugaresNota: 'Udalerri, probintzia edo erkidego baten datu berri bakoitza, edozein serietakoa izanda ere. Bat jarraitzeko, ireki haren fitxa gaztelaniaz eta sakatu «Avísame de este lugar»: <a href="/territorios/" hreflang="es">erkidegoak eta probintziak</a> edo <a href="/territorios/municipios/" hreflang="es">udalerriak</a>.',
    barraNada: 'Ez da ezer aukeratu', barraMarca: 'Markatu jarraitu nahi duzuna', continuar: 'Aurrera', continuarSr: ': aukeratu zenbatero eta nola abisatu',
    paso2: 'Zenbatero?', ritmosAria: 'Zenbatero iristen zaizun',
    momento: ['Berehala', 'Mezu bat datu bakoitza ateratzen den unean. Gaueko deskargarekin iristen direnak mezu bakarrean doaz.'],
    diario: ['Eguneko laburpena', 'Mezu bakarra arratsaldean, eta jarraitzen duzunaren daturik dagoen egunetan bakarrik.'],
    lunes: ['Astelehenetan bakarrik', '«La semana en datos» buletina, zurea goian. Beste mezurik ez.'],
    ritmoNota: 'Erritmoa posta elektronikorako da. Nabigatzailean, egutegian eta RSSan dena berehala iristen da.',
    paso3: 'Non?', tabsAria: 'Abisatzeko modua', tabs: [['Posta', 'Gomendatua'], ['Nabigatzaile hau', 'Posta eman gabe'], ['Egutegia', 'Datak'], ['RSS', 'Programentzat']],
    correoLabel: 'Zure helbide elektronikoa', ph: 'zu@example.eus', seguir: 'Jarraitu', trampa: 'Ez bete eremu hau',
    gestion: ['Helbide honek jarraitzen duena: ', '. Aldatu goian gaiak, datuak edo erritmoa eta gorde.'],
    boletinB: 'Gainera, asteleheneko buletina', boletinNota: '«La semana en datos»: iturriek astean argitaratu dutena (gaztelaniaz).', verEste: 'Ikusi aste honetakoa',
    boletinLunes: 'Barne dago: «Astelehenetan bakarrik» aukerarekin, zurea buletinaren barruan iristen da.', guardar: 'Gorde aldaketak', baja: 'Baja eman',
    altaNota: 'Mezu bakarra helbidea berresteko; berretsi gabe ez da ezer bidaltzen. Bidalketa bakoitzak esteka bat du jarraitzen duzuna aldatzeko eta beste bat baja emateko.',
    navP: 'Jakinarazpen bat mugikorrean edo ordenagailuan, webgunea irekita ez baduzu ere. Ez da posta eman behar.', activar: 'Aktibatu jakinarazpenak', desactivar: 'Desaktibatu',
    iphone: 'iPhonean eta iPadean, gehitu lehenik webgunea hasierako pantailara (Partekatu, «Gehitu hasierako pantailan») eta ireki hortik.',
    calP: 'Jarraitzen dituzun argitalpenen datak eta orduak Google Calendar, Apple edo Outlook egutegietan. Iturri batek data aldatzen badu, berez eguneratzen dira. Argitalpen bakoitzak bere egutegia du.',
    calTitle: 'Argitalpen-datak: {n} ({f})', sinCal: 'Markatu goian datadun gai edo argitalpen bat haren egutegia hemen ikusteko.',
    todoCal: ['Dena nahi duzu? ', 'Gehitu egutegi osoa', ' edo ', 'deskargatu fitxategia', '.'],
    rssP: 'Iristen den datu bakoitza, bere zifrarekin, zure RSS irakurgailuan. Slack, Discord edo talde propio batera eramateko ere balio du, IFTTT edo Zapier bezalako zerbitzu batekin.',
    sinRss: 'Markatu goian RSS bidez jarraitu nahi dituzun gaiak edo argitalpenak.', rssTodos: 'Datu guztien RSSa',
    faq: [
      ['Noiz iristen da?', '<a href="/calendario/">Egutegian</a> data duten datuak argitaratu eta minutu gutxira jasotzen dira, berez. Datarik ez dutenak (osasuna, energia, azpiegiturak…) gaueko deskargak iturrian aldi berri bat aurkitzen duenean iristen dira.'],
      ['Zer da datu berri bat?', 'Iturriak argitaratutako aldi berri bat. Webguneak adierazle bat gehitzeak edo serie bat zuzentzeak ez du abisurik eragiten. Egunero edo astero aldatzen diren datuak (erregaiak, argia, urtegiak) ez dira abisatzen: azalean daude.'],
      ['Nola aldatu iristen zaidana?', 'Mezu bakoitzak esteka bat du jarraitzen duzuna edo erritmoa aldatzeko, eta beste bat baja emateko. Helbide berarekin berriro izena ematen baduzu, aldaketa zure postatik berresteko eskatuko dizugu.'],
      ['Zer gordetzen duzue?', 'Zure helbidea, jarraitzen duzuna, erritmoa eta, laburpena aukeratu baduzu, mezu horren zain dauden datuak. Nabigatzailean, nabigatzaileak berak ematen duen abisu-helbidea, ez nor zaren. Baja ematean dena ezabatzen da. <a href="/privacidad/#avisos-datos">Pribatutasuna</a>'],
      ['Eta Telegram edo WhatsApp?', `<a ${TG}>Telegram kanalean</a> X sare sozialean bezala ateratzen da: datu berri bakoitza eta azken orduko txosten bakoitza argitaratu bezain laster, eta eguneko gainerako argitalpenak. <a ${WA}>WhatsApp kanalean</a>, asteko laburpena. Guztientzat dira: ez da gairik aukeratzen. Eta datu bati buruz galdetu nahi baduzu, <a ${BOT}>@comovaespanabot</a> botak Telegram bidez erantzuten dizu, webguneko txata bezala. Dena gaztelaniaz.`],
    ],
    js: {
      tipos: [['tema', 'gai', 'gai'], ['publicacion', 'argitalpen', 'argitalpen'], ['dato', 'datu', 'datu'], ['lugar', 'leku', 'leku'], ['agenda', 'ostiraleko agenda', 'ostiraleko agenda'], ['docentes', 'irakasleentzako abisua', 'irakasleentzako abisua']],
      y: ' eta ', nada: 'Ez da ezer aukeratu', marca: 'Markatu jarraitu nahi duzuna', proximo: '· hurrengoa: {n}, {f}',
      seguir: 'Jarraitu', seguirX: 'Jarraitu: {x}', seguirN: 'Jarraitu markatutakoari ({n})', suFicha: 'haren fitxa', todosSusDatos: 'haren datu guztiak', yaEnLista: ' · zure zerrendan dago',
      ningun: 'Ez dago izen hori duen daturik. Saiatu beste hitz batekin edo aukeratu gai osoa.', cargando: 'Datuak kargatzen…',
      vacias: ['eta', 'edo', 'bat'],
      marcaAlgo: 'Markatu goian jarraitu nahi duzun gai edo datu bat, gutxienez.', invalida: 'Idatzi baliozko helbide elektroniko bat.',
      hecho: 'Eginda. Mezu bat bidali dizugu: sakatu haren esteka berresteko. Helbide honekin zerbait jarraitzen bazenuen, mezuak aldaketa berresteko balio du. Ez baduzu ikusten, begiratu spam karpetan. Abisuak gaztelaniaz daude.',
      apuntado: 'Izena emanda. Abisuak martxan daudenean, helbidea berresteko mezu bat jasoko duzu.',
      error: 'Ezin izan da helbidea erregistratu. Saiatu berriro geroago.', sinRed: 'Ez dago konexiorik webgunearekin. Saiatu berriro geroago.',
      enlace: 'Esteka horrek ez du balio jada: agian lehenago berretsi zenuen, baja eman zenuen edo iraungi egin da. Hemen eman dezakezu izena berriro.',
      noAdmite: 'Nabigatzaile honek ez ditu webguneen jakinarazpenak onartzen. iPhonean, gehitu lehenik webgunea hasierako pantailara.',
      guardarMarcado: 'Gorde markatutakoa', activadas: 'Jakinarazpenak aktibatuta daude nabigatzaile honetan.',
      sinPermiso: 'Nabigatzaileak ez du jakinarazpenetarako baimenik eman. Gunearen ezarpenetan alda dezakezu.', pruebas: 'Abisuak ez dira probetan aktibatzen.',
      noActivar: 'Ezin izan dira aktibatu. Saiatu berriro geroago.', hechoPush: 'Eginda. Nabigatzaile honetan hau jarraitzen duzu: {r}.', activar: 'Aktibatu jakinarazpenak',
      desactivadas: 'Jakinarazpenak desaktibatuta nabigatzaile honetan.',
      tiposLugar: { 'Comunidad autónoma': 'Autonomia-erkidegoa', 'Ciudad autónoma': 'Hiri autonomoa', 'Provincia': 'Probintzia', 'Municipio': 'Udalerria' },
    },
  },
};
