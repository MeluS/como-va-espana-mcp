// /gobierno/votaciones/ (qué votó cada grupo en el Congreso) en inglés, catalán, gallego y euskera. Traducción a mano de
// src/pages/gobierno/votaciones/index.astro. El título, el tipo y lo que se vota en cada votación son los del Congreso,
// en español (lang="es"), igual que el buscador, que busca en esos textos.
import type { Idioma } from '../unidades';
import type { VoteTextos } from '../../lib/votaciones';
import { gobiernoHref } from './gobierno';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_VOTACIONES: Cuatro = ['votes', 'votacions', 'votacions', 'bozketak'];
export const votacionesHref = (l: Idioma) => `${gobiernoHref(l)}${RUTA_VOTACIONES[K[l]]}/`;

export const VOTO_L: Record<Idioma, VoteTextos> = {
  en: { lang: 'en', pos: { S: 'yes', N: 'no', A: 'abstention', D: 'split', X: 'did not vote', U: 'no data' }, meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], seVota: 'Vote on', aprobada: 'Passed', rechazada: 'Rejected', si: 'yes', no: 'no', abs: 'abst.', diario: 'Record of proceedings' },
  ca: { lang: 'ca', pos: { S: 'sí', N: 'no', A: 'abstenció', D: 'dividit', X: 'no va votar', U: 'sense dades' }, meses: ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.'], seVota: 'Es vota', aprobada: 'Aprovada', rechazada: 'Rebutjada', si: 'sí', no: 'no', abs: 'abst.', diario: 'Diari de sessions' },
  gl: { lang: 'gl', pos: { S: 'si', N: 'non', A: 'abstención', D: 'dividido', X: 'non votou', U: 'sen datos' }, meses: ['xan', 'feb', 'mar', 'abr', 'mai', 'xuñ', 'xul', 'ago', 'set', 'out', 'nov', 'dec'], seVota: 'Vótase', aprobada: 'Aprobada', rechazada: 'Rexeitada', si: 'si', no: 'non', abs: 'abst.', diario: 'Diario de sesións' },
  eu: { lang: 'eu', pos: { S: 'bai', N: 'ez', A: 'abstentzioa', D: 'banatuta', X: 'ez zuen bozkatu', U: 'daturik ez' }, meses: ['urt.', 'ots.', 'mar.', 'api.', 'mai.', 'eka.', 'uzt.', 'abu.', 'ira.', 'urr.', 'aza.', 'abe.'], seVota: 'Bozkatzen da', aprobada: 'Onartua', rechazada: 'Baztertua', si: 'bai', no: 'ez', abs: 'abst.', diario: 'Saioen egunkaria' },
};

export type TextosVotaciones = {
  title: string; description: string; inicio: string; gobierno: string; miga: string; kicker: string; h1: string; lead: string;
  pCoinc: string; pGrupos: string; pAjust: string; pTodas: string;
  votaciones: string; sesiones: string; aprobadas: string; rechazadas: string; delTotal: string; ajustadas: string; ajustadasNota: string;
  coincK: string; coincH: string; coincLead: string; coincNota: string; fuente: string; matriz: string; matrizCap: string; yY: string;
  gruposH: string; gruposNota: string; si: string; no: string; abstencion: string; abs: string; grupo: string; escanos: string; reparto: string; conResultado: string; asistencia: string;
  enGobierno: string; noSeCalcula: string; comoSeCuenta: string; ajustH: string; ajustNota: string;
  todasH: string; primeras: string; buscar: string; buscarPh: string; tipo: string; todosTipos: string; todas: string; por5: string; verMas: string; verFuente: string; datosAbiertos: string;
  // En el navegador
  encontrada1: string; encontradasN: string; seMuestran: string; recientes: string; ninguna: string; fallo: string;
};

export const VOTACIONES_UI: Record<Idioma, TextosVotaciones> = {
  en: {
    title: 'Votes in Congress', description: 'How each group voted in the {n} votes of the plenary of Congress in legislature {leg}: which groups vote together, the closest votes and a search.',
    inicio: 'Home', gobierno: 'Government and politics', miga: 'Votes', kicker: 'Congress of Deputies · legislature {leg} ({anos})', h1: 'How each group voted in <span class="hl">Congress</span>',
    lead: 'The {n} plenary votes between {desde} and {hasta}, with how each parliamentary group voted.',
    pCoinc: 'Who votes with whom', pGrupos: 'Group by group', pAjust: 'The closest votes', pTodas: 'Find a vote',
    votaciones: 'Votes', sesiones: 'In {n} plenary sessions', aprobadas: 'Passed', rechazadas: 'Rejected', delTotal: '{p} of the total', ajustadas: 'Decided by 5 votes or fewer', ajustadasNota: 'Difference between yes and no votes',
    coincK: 'Agreement', coincH: 'Who votes with whom', coincLead: '{a} and {b} voted the same way in {p} of the votes. {c} and {d}, in {q}.',
    coincNota: 'Share of votes in which two groups voted the same way (yes, no or abstention). The darker the cell, the more they agree. The Mixed Group is not shown because it brings together different parties.',
    fuente: 'Source: {s}. Licence {lic}.', matriz: 'Voting agreement matrix', matrizCap: 'Share of votes in which each pair of groups agree', yY: '{a} and {b}: {p}',
    gruposH: 'Group by group', gruposNota: '«With the result» is the share of votes in which the group voted yes or no and that was the outcome. Seats are those on the last day with votes.',
    si: 'Yes', no: 'No', abstencion: 'Abstention', abs: 'Abst.', grupo: 'Group', escanos: 'Seats', reparto: 'How its votes split, as a bar', conResultado: 'With the result', asistencia: 'Attendance',
    enGobierno: 'In government', noSeCalcula: 'Not calculated',
    comoSeCuenta: 'How it is counted: a group\'s position is yes, no or abstention when at least 80% of its members who voted did so the same way. Otherwise the group is shown as split. The Mixed Group brings together different parties, so its agreement with others is not calculated. Source: {s}.',
    ajustH: 'The closest votes', ajustNota: 'The eight with the smallest difference between yes and no votes.',
    todasH: 'All votes', primeras: 'The {n} most recent. Type to search among the {total}. Titles are those of Congress, in Spanish.', buscar: 'Find a vote', buscarPh: 'Search (in Spanish): vivienda, amnistía, pensiones…', tipo: 'Type of vote', todosTipos: 'All types', todas: 'All', por5: 'By 5 votes or fewer', verMas: 'See more votes', verFuente: 'See the source', datosAbiertos: 'Open data of Congress',
    encontrada1: '{n} vote found', encontradasN: '{n} votes found', seMuestran: ', showing the {n} most recent', recientes: 'The {n} most recent of {total}. Type to search among them all.', ninguna: 'No vote with those words.', fallo: 'The full list could not be loaded. Try again.',
  },
  ca: {
    title: 'Votacions del Congrés', description: 'Què va votar cada grup a les {n} votacions del Ple del Congrés de la legislatura {leg}: coincidències entre grups, votacions més ajustades i cercador.',
    inicio: 'Inici', gobierno: 'Govern i política', miga: 'Votacions', kicker: 'Congrés dels Diputats · legislatura {leg} ({anos})', h1: 'Què va votar cada grup al <span class="hl">Congrés</span>',
    lead: 'Les {n} votacions del Ple entre el {desde} i el {hasta}, amb el que va votar cada grup parlamentari.',
    pCoinc: 'Qui vota amb qui', pGrupos: 'Grup a grup', pAjust: 'Les més ajustades', pTodas: 'Buscar una votació',
    votaciones: 'Votacions', sesiones: 'En {n} sessions del Ple', aprobadas: 'Aprovades', rechazadas: 'Rebutjades', delTotal: '{p} del total', ajustadas: 'Decidides per 5 vots o menys', ajustadasNota: 'Diferència entre els sís i els nos',
    coincK: 'Coincidències', coincH: 'Qui vota amb qui', coincLead: '{a} i {b} van votar el mateix en el {p} de les votacions. {c} i {d}, en el {q}.',
    coincNota: 'Percentatge de votacions en què dos grups van votar el mateix (sí, no o abstenció). Com més fosca és la casella, més coincideixen. El Grup Mixt no hi apareix perquè reuneix partits diferents.',
    fuente: 'Font: {s}. Llicència {lic}.', matriz: 'Matriu de coincidències de vot', matrizCap: 'Percentatge de votacions en què coincideix cada parell de grups', yY: '{a} i {b}: {p}',
    gruposH: 'Grup a grup', gruposNota: '«Amb el resultat» és el percentatge de votacions en què el grup va votar sí o no i això va ser el que va sortir. Els escons són els de l\'últim dia amb votacions.',
    si: 'Sí', no: 'No', abstencion: 'Abstenció', abs: 'Abst.', grupo: 'Grup', escanos: 'Escons', reparto: 'Repartiment dels seus vots, en barra', conResultado: 'Amb el resultat', asistencia: 'Assistència',
    enGobierno: 'Al Govern', noSeCalcula: 'No es calcula',
    comoSeCuenta: 'Com es compta: la posició d\'un grup és sí, no o abstenció quan almenys el 80 % dels seus diputats que van votar ho van fer igual. Si no, el grup figura com a dividit. El Grup Mixt reuneix partits diferents i per això no es calcula amb qui coincideix. Font: {s}.',
    ajustH: 'Les votacions més ajustades', ajustNota: 'Les vuit amb menys diferència entre els sís i els nos.',
    todasH: 'Totes les votacions', primeras: 'Les {n} més recents. Escriu per buscar entre les {total}. Els títols són els del Congrés, en castellà.', buscar: 'Buscar una votació', buscarPh: 'Cerca (en castellà): vivienda, amnistía, pensiones…', tipo: 'Tipus de votació', todosTipos: 'Tots els tipus', todas: 'Totes', por5: 'Per 5 vots o menys', verMas: 'Veure més votacions', verFuente: 'Veure la font', datosAbiertos: 'Dades obertes del Congrés',
    encontrada1: '{n} votació trobada', encontradasN: '{n} votacions trobades', seMuestran: ', es mostren les {n} més recents', recientes: 'Les {n} més recents de {total}. Escriu per buscar entre totes.', ninguna: 'No hi ha cap votació amb aquestes paraules.', fallo: 'No s\'ha pogut carregar la llista completa. Torna-ho a provar.',
  },
  gl: {
    title: 'Votacións do Congreso', description: 'Que votou cada grupo nas {n} votacións do Pleno do Congreso da lexislatura {leg}: coincidencias entre grupos, votacións máis axustadas e buscador.',
    inicio: 'Inicio', gobierno: 'Goberno e política', miga: 'Votacións', kicker: 'Congreso dos Deputados · lexislatura {leg} ({anos})', h1: 'Que votou cada grupo no <span class="hl">Congreso</span>',
    lead: 'As {n} votacións do Pleno entre o {desde} e o {hasta}, co que votou cada grupo parlamentario.',
    pCoinc: 'Quen vota con quen', pGrupos: 'Grupo a grupo', pAjust: 'As máis axustadas', pTodas: 'Buscar unha votación',
    votaciones: 'Votacións', sesiones: 'En {n} sesións do Pleno', aprobadas: 'Aprobadas', rechazadas: 'Rexeitadas', delTotal: '{p} do total', ajustadas: 'Decididas por 5 votos ou menos', ajustadasNota: 'Diferenza entre os si e os non',
    coincK: 'Coincidencias', coincH: 'Quen vota con quen', coincLead: '{a} e {b} votaron o mesmo no {p} das votacións. {c} e {d}, no {q}.',
    coincNota: 'Porcentaxe de votacións nas que dous grupos votaron o mesmo (si, non ou abstención). Canto máis escura a casa, máis coinciden. O Grupo Mixto non aparece porque reúne partidos distintos.',
    fuente: 'Fonte: {s}. Licenza {lic}.', matriz: 'Matriz de coincidencias de voto', matrizCap: 'Porcentaxe de votacións nas que coincide cada par de grupos', yY: '{a} e {b}: {p}',
    gruposH: 'Grupo a grupo', gruposNota: '«Co resultado» é a porcentaxe de votacións nas que o grupo votou si ou non e iso foi o que saíu. Os escanos son os do último día con votacións.',
    si: 'Si', no: 'Non', abstencion: 'Abstención', abs: 'Abst.', grupo: 'Grupo', escanos: 'Escanos', reparto: 'Reparto dos seus votos, en barra', conResultado: 'Co resultado', asistencia: 'Asistencia',
    enGobierno: 'No Goberno', noSeCalcula: 'Non se calcula',
    comoSeCuenta: 'Como se conta: a posición dun grupo é si, non ou abstención cando polo menos o 80 % dos seus deputados que votaron o fixeron igual. Se non, o grupo figura como dividido. O Grupo Mixto reúne partidos distintos e por iso non se calcula con quen coincide. Fonte: {s}.',
    ajustH: 'As votacións máis axustadas', ajustNota: 'As oito con menos diferenza entre os si e os non.',
    todasH: 'Todas as votacións', primeras: 'As {n} máis recentes. Escribe para buscar entre as {total}. Os títulos son os do Congreso, en castelán.', buscar: 'Buscar unha votación', buscarPh: 'Busca (en castelán): vivienda, amnistía, pensiones…', tipo: 'Tipo de votación', todosTipos: 'Todos os tipos', todas: 'Todas', por5: 'Por 5 votos ou menos', verMas: 'Ver máis votacións', verFuente: 'Ver a fonte', datosAbiertos: 'Datos abertos do Congreso',
    encontrada1: '{n} votación atopada', encontradasN: '{n} votacións atopadas', seMuestran: ', amósanse as {n} máis recentes', recientes: 'As {n} máis recentes de {total}. Escribe para buscar entre todas.', ninguna: 'Non hai ningunha votación con esas palabras.', fallo: 'Non se puido cargar a lista completa. Volve tentalo.',
  },
  eu: {
    title: 'Kongresuko bozketak', description: 'Zer bozkatu zuen talde bakoitzak {leg}. legegintzaldiko Kongresuko Osoko Bilkurako {n} bozketetan: taldeen arteko bat-etortzeak, bozketa estuenak eta bilatzailea.',
    inicio: 'Hasiera', gobierno: 'Gobernua eta politika', miga: 'Bozketak', kicker: 'Diputatuen Kongresua · {leg}. legegintzaldia ({anos})', h1: 'Zer bozkatu zuen talde bakoitzak <span class="hl">Kongresuan</span>',
    lead: 'Osoko Bilkurako {n} bozketak, {desde} eta {hasta} bitartean, talde parlamentario bakoitzak bozkatu zuenarekin.',
    pCoinc: 'Nork bozkatzen du norekin', pGrupos: 'Taldez talde', pAjust: 'Estuenak', pTodas: 'Bilatu bozketa bat',
    votaciones: 'Bozketak', sesiones: 'Osoko Bilkurako {n} saiotan', aprobadas: 'Onartuak', rechazadas: 'Baztertuak', delTotal: 'Guztizkoaren {p}', ajustadas: '5 botoz edo gutxiagoz erabakiak', ajustadasNota: 'Baiezkoen eta ezezkoen arteko aldea',
    coincK: 'Bat-etortzeak', coincH: 'Nork bozkatzen du norekin', coincLead: '{a} eta {b} taldeek gauza bera bozkatu zuten bozketa hauetan: {p}. {c} eta {d} taldeek: {q}.',
    coincNota: 'Bi taldek gauza bera (bai, ez edo abstentzioa) bozkatu zuten bozketen ehunekoa. Zenbat eta ilunagoa gelaxka, orduan eta gehiago datoz bat. Talde Mistoa ez da agertzen, alderdi desberdinak biltzen dituelako.',
    fuente: 'Iturria: {s}. Lizentzia: {lic}.', matriz: 'Boto-bat-etortzeen matrizea', matrizCap: 'Talde-bikote bakoitza bat datorren bozketen ehunekoa', yY: '{a} eta {b}: {p}',
    gruposH: 'Taldez talde', gruposNota: '«Emaitzarekin» da taldeak bai edo ez bozkatu zuen eta hori atera zen bozketen ehunekoa. Eserlekuak bozketak izan ziren azken egunekoak dira.',
    si: 'Bai', no: 'Ez', abstencion: 'Abstentzioa', abs: 'Abst.', grupo: 'Taldea', escanos: 'Eserlekuak', reparto: 'Bere botoen banaketa, barra batean', conResultado: 'Emaitzarekin', asistencia: 'Bertaratzea',
    enGobierno: 'Gobernuan', noSeCalcula: 'Ez da kalkulatzen',
    comoSeCuenta: 'Nola zenbatzen den: talde baten jarrera bai, ez edo abstentzioa da bozkatu zuten bere diputatuen % 80k gutxienez berdin bozkatu bazuten. Bestela, taldea banatuta agertzen da. Talde Mistoak alderdi desberdinak biltzen ditu, eta horregatik ez da kalkulatzen norekin datorren bat. Iturria: {s}.',
    ajustH: 'Bozketa estuenak', ajustNota: 'Baiezkoen eta ezezkoen arteko alde txikiena duten zortziak.',
    todasH: 'Bozketa guztiak', primeras: 'Berrienak ({n}). Idatzi {total} bozketen artean bilatzeko. Izenburuak Kongresuarenak dira, gaztelaniaz.', buscar: 'Bilatu bozketa bat', buscarPh: 'Bilatu (gaztelaniaz): vivienda, amnistía, pensiones…', tipo: 'Bozketa mota', todosTipos: 'Mota guztiak', todas: 'Guztiak', por5: '5 botoz edo gutxiagoz', verMas: 'Ikusi bozketa gehiago', verFuente: 'Ikusi iturria', datosAbiertos: 'Kongresuaren datu irekiak',
    encontrada1: 'Bozketa {n} aurkitu da', encontradasN: '{n} bozketa aurkitu dira', seMuestran: '; berrienak erakusten dira ({n})', recientes: 'Berrienak ({n}), guztira {total}. Idatzi guztien artean bilatzeko.', ninguna: 'Ez dago hitz horiek dituen bozketarik.', fallo: 'Ezin izan da zerrenda osoa kargatu. Saiatu berriro.',
  },
};
