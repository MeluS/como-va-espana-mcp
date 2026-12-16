// /europa/parlamento/ (qué votan los partidos españoles en el Parlamento Europeo) en castellano, inglés, catalán, gallego
// y euskera. La página es una sola: src/components/europa/ParlamentoEuropeo.astro. Los títulos de cada votación y lo que
// se vota son los del Parlamento, en castellano (lang="es"), igual que el buscador, que busca en esos textos.
import type { Idioma } from '../unidades';
import { europaHref } from './europa';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_PARLAMENTO: Cuatro = ['parliament', 'parlament', 'parlamento', 'parlamentua'];
export const parlamentoHref = (l: Idioma | 'es') => (l === 'es' ? '/europa/parlamento/' : `${europaHref(l)}${RUTA_PARLAMENTO[K[l]]}/`);

export type TextosParlamento = {
  title: string; description: string; inicio: string; europa: string; miga: string; kicker: string; h1: string; lead: string;
  pMeps: string; pCoinc: string; pPartidos: string; pTodas: string;
  votFinales: string; enSesiones: string; meps: string; de720: string; aprobadas: string; rechazadas: string; delTotal: string;
  mepsK: string; mepsH: string; mepsNota: string; escano1: string; escanoN: string; votoEn: string; dejaron: string; dejo: string;
  fuente: string; grupos: string;
  coincK: string; coincH: string; coincLead: string; coincNota: string; matriz: string; matrizCap: string; yY: string;
  partidosH: string; partidosNota: string; si: string; no: string; abstencion: string; abs: string; partido: string; escanos: string; reparto: string; dividido: string; conResultado: string; votoEnCol: string;
  comoSeCuenta: string;
  todasH: string; primeras: string; buscar: string; buscarPh: string; tipo: string; todosTipos: string; todas: string; por5: string; verMas: string;
  pie1: string; datosAbiertos: string; pie2: string; nominales: string;
  // En el navegador (en las otras lenguas, los de /gobierno/votaciones/)
  encontrada1: string; encontradasN: string; seMuestran: string; recientes: string; ninguna: string; fallo: string;
};

const ES: TextosParlamento = {
  title: 'Parlamento Europeo: qué votan los partidos españoles',
  description: 'Los {n} eurodiputados elegidos en España y lo que votó cada partido español en las {v} votaciones finales del Pleno del Parlamento Europeo desde julio de 2024.',
  inicio: 'Portada', europa: 'España en Europa', miga: 'Parlamento Europeo', kicker: 'Parlamento Europeo · {leg}.ª legislatura (desde 2024)',
  h1: 'Qué votan los partidos españoles en el <span class="hl">Parlamento Europeo</span>',
  lead: 'Las {v} votaciones finales del Pleno entre el {desde} y el {hasta}, con lo que votó cada partido español, y los {n} eurodiputados elegidos en España.',
  pMeps: 'Eurodiputados', pCoinc: 'Quién vota con quién', pPartidos: 'Partido a partido', pTodas: 'Buscar una votación',
  votFinales: 'Votaciones finales', enSesiones: 'En {s} días de Pleno, hasta el {p}', meps: 'Eurodiputados españoles', de720: 'De 720 en todo el Parlamento', aprobadas: 'Aprobadas', rechazadas: 'Rechazadas', delTotal: '{p} del total',
  mepsK: 'Elegidos en España', mepsH: 'Los eurodiputados españoles',
  mepsNota: 'Cada partido con sus eurodiputados y el grupo del Parlamento Europeo en el que se sientan. «Votó en» es la parte de las votaciones finales celebradas desde que tiene el escaño en las que votó (sí, no o abstención).',
  escano1: '{n} escaño', escanoN: '{n} escaños', votoEn: 'votó en el {p}', dejaron: 'Dejaron el escaño en esta legislatura: {lista}.', dejo: '{nombre} ({partido}, hasta el {fecha})',
  fuente: 'Fuente: {s}.', grupos: 'Grupos: PPE, Partido Popular Europeo; S&D, Socialistas y Demócratas; PfE, Patriotas por Europa; ECR, Conservadores y Reformistas Europeos; Renew, Renovar Europa; Verts/ALE, Verdes/Alianza Libre Europea; The Left, La Izquierda; ESN, Europa de las Naciones Soberanas; NI, no inscritos.',
  coincK: 'Coincidencias', coincH: 'Quién vota con quién', coincLead: '{a} y {b} votaron lo mismo en el {p} de las votaciones finales. {c} y {d}, en el {q}.',
  coincNota: 'Porcentaje de votaciones finales en las que dos partidos españoles votaron lo mismo (sí, no o abstención), contando solo las que votaron los dos. Cuanto más oscura la casilla, más coinciden.',
  matriz: 'Matriz de coincidencias de voto, desplazable horizontalmente', matrizCap: 'Porcentaje de votaciones en que coinciden cada par de partidos', yY: '{a} y {b}: {p}',
  partidosH: 'Partido a partido', partidosNota: '«Con el resultado» es el porcentaje de votaciones en las que el partido votó sí o no y eso fue lo que salió. «Votó en» es la parte de las votaciones en que votó al menos uno de sus eurodiputados, contando solo desde que tiene escaño (y hasta que lo pierde).',
  si: 'Sí', no: 'No', abstencion: 'Abstención', abs: 'Abs.', partido: 'Partido', escanos: 'Escaños', reparto: 'Reparto de sus votos, en barra', dividido: 'Dividido', conResultado: 'Con el resultado', votoEnCol: 'Votó en',
  comoSeCuenta: 'Cómo se cuenta: {m} Fuente: {s}.',
  todasH: 'Todas las votaciones finales', primeras: 'Las {n} más recientes. Escribe para buscar entre las {total}.', buscar: 'Buscar una votación', buscarPh: 'Buscar: Ucrania, migración, presupuesto…', tipo: 'Qué se vota', todosTipos: 'Todo lo que se vota', todas: 'Todas', por5: 'Por 5 votos o menos', verMas: 'Ver más votaciones',
  pie1: 'Fuente: {s}. {lic}.', datosAbiertos: 'Datos abiertos del Parlamento Europeo', pie2: '. Los títulos son los del Parlamento; las votaciones de enmiendas no se cuentan.', nominales: 'Votaciones nominales',
  encontrada1: '{n} votación encontrada', encontradasN: '{n} votaciones encontradas', seMuestran: ', se muestran las {n} más recientes', recientes: 'Las {n} más recientes de {total}. Escribe para buscar entre todas.', ninguna: 'No hay ninguna votación con esas palabras.', fallo: 'No se ha podido cargar la lista completa. Vuelve a intentarlo.',
};

type SinNavegador = Omit<TextosParlamento, 'encontrada1' | 'encontradasN' | 'seMuestran' | 'recientes' | 'ninguna' | 'fallo'>;
export const PARLAMENTO_UI: { es: TextosParlamento } & Record<Idioma, SinNavegador> = {
  es: ES,
  en: {
    title: 'European Parliament: how Spanish parties vote',
    description: 'The {n} MEPs elected in Spain and how each Spanish party voted in the {v} final votes of the European Parliament plenary since July 2024.',
    inicio: 'Home', europa: 'Spain in the European Union', miga: 'European Parliament', kicker: 'European Parliament · {leg}th term (since 2024)',
    h1: 'How Spanish parties vote in the <span class="hl">European Parliament</span>',
    lead: 'The {v} final plenary votes between {desde} and {hasta}, with how each Spanish party voted, and the {n} MEPs elected in Spain.',
    pMeps: 'MEPs', pCoinc: 'Who votes with whom', pPartidos: 'Party by party', pTodas: 'Find a vote',
    votFinales: 'Final votes', enSesiones: 'On {s} plenary days, up to {p}', meps: 'Spanish MEPs', de720: 'Out of 720 in the whole Parliament', aprobadas: 'Passed', rechazadas: 'Rejected', delTotal: '{p} of the total',
    mepsK: 'Elected in Spain', mepsH: 'The Spanish MEPs',
    mepsNota: 'Each party with its MEPs and the European Parliament group they sit in. «Voted in» is the share of the final votes held since they took their seat in which they voted (yes, no or abstention).',
    escano1: '{n} seat', escanoN: '{n} seats', votoEn: 'voted in {p}', dejaron: 'Left their seat during this term: {lista}.', dejo: '{nombre} ({partido}, until {fecha})',
    fuente: 'Source: {s}.', grupos: 'Groups: PPE, European People\'s Party; S&D, Socialists and Democrats; PfE, Patriots for Europe; ECR, European Conservatives and Reformists; Renew, Renew Europe; Verts/ALE, Greens/European Free Alliance; The Left, The Left; ESN, Europe of Sovereign Nations; NI, non-attached members.',
    coincK: 'Agreement', coincH: 'Who votes with whom', coincLead: '{a} and {b} voted the same way in {p} of the final votes. {c} and {d}, in {q}.',
    coincNota: 'Share of final votes in which two Spanish parties voted the same way (yes, no or abstention), counting only those in which both voted. The darker the cell, the more they agree.',
    matriz: 'Voting agreement matrix, scrolls horizontally', matrizCap: 'Share of votes in which each pair of parties agree', yY: '{a} and {b}: {p}',
    partidosH: 'Party by party', partidosNota: '«With the result» is the share of votes in which the party voted yes or no and that was the outcome. «Voted in» is the share of votes in which at least one of its MEPs voted, counting only while it had a seat.',
    si: 'Yes', no: 'No', abstencion: 'Abstention', abs: 'Abst.', partido: 'Party', escanos: 'Seats', reparto: 'How its votes split, as a bar', dividido: 'Split', conResultado: 'With the result', votoEnCol: 'Voted in',
    comoSeCuenta: 'How it is counted: {m} Source: {s}.',
    todasH: 'All final votes', primeras: 'The {n} most recent. Type to search among the {total}. Titles are those of the Parliament, in Spanish.', buscar: 'Find a vote', buscarPh: 'Search (in Spanish): Ucrania, migración, presupuesto…', tipo: 'What is voted on', todosTipos: 'Everything voted on', todas: 'All', por5: 'By 5 votes or fewer', verMas: 'See more votes',
    pie1: 'Source: {s}. {lic}.', datosAbiertos: 'European Parliament open data', pie2: '. Titles are those of the Parliament, in Spanish; votes on amendments are not counted.', nominales: 'Roll-call votes',
  },
  ca: {
    title: 'Parlament Europeu: què voten els partits espanyols',
    description: 'Els {n} eurodiputats elegits a Espanya i el que va votar cada partit espanyol en les {v} votacions finals del Ple del Parlament Europeu des del juliol del 2024.',
    inicio: 'Inici', europa: 'Espanya a la Unió Europea', miga: 'Parlament Europeu', kicker: 'Parlament Europeu · {leg}a legislatura (des del 2024)',
    h1: 'Què voten els partits espanyols al <span class="hl">Parlament Europeu</span>',
    lead: 'Les {v} votacions finals del Ple entre el {desde} i el {hasta}, amb el que va votar cada partit espanyol, i els {n} eurodiputats elegits a Espanya.',
    pMeps: 'Eurodiputats', pCoinc: 'Qui vota amb qui', pPartidos: 'Partit a partit', pTodas: 'Buscar una votació',
    votFinales: 'Votacions finals', enSesiones: 'En {s} dies de Ple, fins al {p}', meps: 'Eurodiputats espanyols', de720: 'De 720 en tot el Parlament', aprobadas: 'Aprovades', rechazadas: 'Rebutjades', delTotal: '{p} del total',
    mepsK: 'Elegits a Espanya', mepsH: 'Els eurodiputats espanyols',
    mepsNota: 'Cada partit amb els seus eurodiputats i el grup del Parlament Europeu on seuen. «Va votar en» és la part de les votacions finals celebrades des que té l\'escó en què va votar (sí, no o abstenció).',
    escano1: '{n} escó', escanoN: '{n} escons', votoEn: 'va votar en el {p}', dejaron: 'Van deixar l\'escó en aquesta legislatura: {lista}.', dejo: '{nombre} ({partido}, fins al {fecha})',
    fuente: 'Font: {s}.', grupos: 'Grups: PPE, Partit Popular Europeu; S&D, Socialistes i Demòcrates; PfE, Patriotes per Europa; ECR, Conservadors i Reformistes Europeus; Renew, Renew Europe; Verts/ALE, Verds/Aliança Lliure Europea; The Left, L\'Esquerra; ESN, Europa de les Nacions Sobiranes; NI, no inscrits.',
    coincK: 'Coincidències', coincH: 'Qui vota amb qui', coincLead: '{a} i {b} van votar el mateix en el {p} de les votacions finals. {c} i {d}, en el {q}.',
    coincNota: 'Percentatge de votacions finals en què dos partits espanyols van votar el mateix (sí, no o abstenció), comptant només les que van votar tots dos. Com més fosca és la casella, més coincideixen.',
    matriz: 'Matriu de coincidències de vot, desplaçable horitzontalment', matrizCap: 'Percentatge de votacions en què coincideix cada parell de partits', yY: '{a} i {b}: {p}',
    partidosH: 'Partit a partit', partidosNota: '«Amb el resultat» és el percentatge de votacions en què el partit va votar sí o no i això va ser el que va sortir. «Va votar en» és la part de les votacions en què va votar almenys un dels seus eurodiputats, comptant només des que té escó (i fins que el perd).',
    si: 'Sí', no: 'No', abstencion: 'Abstenció', abs: 'Abst.', partido: 'Partit', escanos: 'Escons', reparto: 'Repartiment dels seus vots, en barra', dividido: 'Dividit', conResultado: 'Amb el resultat', votoEnCol: 'Va votar en',
    comoSeCuenta: 'Com es compta: {m} Font: {s}.',
    todasH: 'Totes les votacions finals', primeras: 'Les {n} més recents. Escriu per buscar entre les {total}. Els títols són els del Parlament, en castellà.', buscar: 'Buscar una votació', buscarPh: 'Cerca (en castellà): Ucrania, migración, presupuesto…', tipo: 'Què es vota', todosTipos: 'Tot el que es vota', todas: 'Totes', por5: 'Per 5 vots o menys', verMas: 'Veure més votacions',
    pie1: 'Font: {s}. {lic}.', datosAbiertos: 'Dades obertes del Parlament Europeu', pie2: '. Els títols són els del Parlament, en castellà; les votacions d\'esmenes no es compten.', nominales: 'Votacions nominals',
  },
  gl: {
    title: 'Parlamento Europeo: que votan os partidos españois',
    description: 'Os {n} eurodeputados elixidos en España e o que votou cada partido español nas {v} votacións finais do Pleno do Parlamento Europeo desde xullo de 2024.',
    inicio: 'Inicio', europa: 'España na Unión Europea', miga: 'Parlamento Europeo', kicker: 'Parlamento Europeo · {leg}.ª lexislatura (desde 2024)',
    h1: 'Que votan os partidos españois no <span class="hl">Parlamento Europeo</span>',
    lead: 'As {v} votacións finais do Pleno entre o {desde} e o {hasta}, co que votou cada partido español, e os {n} eurodeputados elixidos en España.',
    pMeps: 'Eurodeputados', pCoinc: 'Quen vota con quen', pPartidos: 'Partido a partido', pTodas: 'Buscar unha votación',
    votFinales: 'Votacións finais', enSesiones: 'En {s} días de Pleno, ata o {p}', meps: 'Eurodeputados españois', de720: 'De 720 en todo o Parlamento', aprobadas: 'Aprobadas', rechazadas: 'Rexeitadas', delTotal: '{p} do total',
    mepsK: 'Elixidos en España', mepsH: 'Os eurodeputados españois',
    mepsNota: 'Cada partido cos seus eurodeputados e o grupo do Parlamento Europeo no que se sentan. «Votou en» é a parte das votacións finais celebradas desde que ten o escano nas que votou (si, non ou abstención).',
    escano1: '{n} escano', escanoN: '{n} escanos', votoEn: 'votou no {p}', dejaron: 'Deixaron o escano nesta lexislatura: {lista}.', dejo: '{nombre} ({partido}, ata o {fecha})',
    fuente: 'Fonte: {s}.', grupos: 'Grupos: PPE, Partido Popular Europeo; S&D, Socialistas e Demócratas; PfE, Patriotas por Europa; ECR, Conservadores e Reformistas Europeos; Renew, Renovar Europa; Verts/ALE, Verdes/Alianza Libre Europea; The Left, A Esquerda; ESN, Europa das Nacións Soberanas; NI, non inscritos.',
    coincK: 'Coincidencias', coincH: 'Quen vota con quen', coincLead: '{a} e {b} votaron o mesmo no {p} das votacións finais. {c} e {d}, no {q}.',
    coincNota: 'Porcentaxe de votacións finais nas que dous partidos españois votaron o mesmo (si, non ou abstención), contando só as que votaron os dous. Canto máis escura a casa, máis coinciden.',
    matriz: 'Matriz de coincidencias de voto, desprazable horizontalmente', matrizCap: 'Porcentaxe de votacións nas que coincide cada par de partidos', yY: '{a} e {b}: {p}',
    partidosH: 'Partido a partido', partidosNota: '«Co resultado» é a porcentaxe de votacións nas que o partido votou si ou non e iso foi o que saíu. «Votou en» é a parte das votacións nas que votou polo menos un dos seus eurodeputados, contando só desde que ten escano (e ata que o perde).',
    si: 'Si', no: 'Non', abstencion: 'Abstención', abs: 'Abst.', partido: 'Partido', escanos: 'Escanos', reparto: 'Reparto dos seus votos, en barra', dividido: 'Dividido', conResultado: 'Co resultado', votoEnCol: 'Votou en',
    comoSeCuenta: 'Como se conta: {m} Fonte: {s}.',
    todasH: 'Todas as votacións finais', primeras: 'As {n} máis recentes. Escribe para buscar entre as {total}. Os títulos son os do Parlamento, en castelán.', buscar: 'Buscar unha votación', buscarPh: 'Busca (en castelán): Ucrania, migración, presupuesto…', tipo: 'Que se vota', todosTipos: 'Todo o que se vota', todas: 'Todas', por5: 'Por 5 votos ou menos', verMas: 'Ver máis votacións',
    pie1: 'Fonte: {s}. {lic}.', datosAbiertos: 'Datos abertos do Parlamento Europeo', pie2: '. Os títulos son os do Parlamento, en castelán; as votacións de emendas non se contan.', nominales: 'Votacións nominais',
  },
  eu: {
    title: 'Europako Parlamentua: zer bozkatzen duten alderdi espainiarrek',
    description: 'Espainian hautatutako europarlamentariak ({n}) eta alderdi espainiar bakoitzak zer bozkatu zuen Europako Parlamentuko Osoko Bilkurako azken bozketetan ({v}), 2024ko uztailetik.',
    inicio: 'Hasiera', europa: 'Espainia Europar Batasunean', miga: 'Europako Parlamentua', kicker: 'Europako Parlamentua · {leg}. legegintzaldia (2024tik aurrera)',
    h1: 'Zer bozkatzen duten alderdi espainiarrek <span class="hl">Europako Parlamentuan</span>',
    lead: 'Osoko Bilkurako azken bozketak ({v}), {desde} eta {hasta} bitartean, alderdi espainiar bakoitzak bozkatu zuenarekin, eta Espainian hautatutako europarlamentariak ({n}).',
    pMeps: 'Europarlamentariak', pCoinc: 'Nork bozkatzen du norekin', pPartidos: 'Alderdiz alderdi', pTodas: 'Bilatu bozketa bat',
    votFinales: 'Azken bozketak', enSesiones: 'Osoko Bilkurako egunak: {s}; azkena: {p}', meps: 'Europarlamentari espainiarrak', de720: 'Parlamentu osoan, 720', aprobadas: 'Onartuak', rechazadas: 'Baztertuak', delTotal: 'Guztizkoaren {p}',
    mepsK: 'Espainian hautatuak', mepsH: 'Europarlamentari espainiarrak',
    mepsNota: 'Alderdi bakoitza bere europarlamentariekin eta haiek eserita dauden Europako Parlamentuko taldearekin. «Bozkatu zuen» da eserlekua duenetik egindako azken bozketetatik zenbatetan bozkatu zuen (bai, ez edo abstentzioa).',
    escano1: '{n} eserleku', escanoN: '{n} eserleku', votoEn: 'bozkatu zuen: {p}', dejaron: 'Legegintzaldi honetan eserlekua utzi zuten: {lista}.', dejo: '{nombre} ({partido}; azken eguna: {fecha})',
    fuente: 'Iturria: {s}.', grupos: 'Taldeak: PPE, Europako Alderdi Popularra; S&D, Sozialistak eta Demokratak; PfE, Europarako Abertzaleak; ECR, Europako Kontserbadoreak eta Erreformistak; Renew, Renew Europe; Verts/ALE, Berdeak/Europako Aliantza Askea; The Left, Ezkerra; ESN, Nazio Subiranoen Europa; NI, atxiki gabeak.',
    coincK: 'Bat-etortzeak', coincH: 'Nork bozkatzen du norekin', coincLead: '{a} eta {b} alderdiek gauza bera bozkatu zuten azken bozketa hauetan: {p}. {c} eta {d} alderdiek: {q}.',
    coincNota: 'Bi alderdi espainiarrek gauza bera (bai, ez edo abstentzioa) bozkatu zuten azken bozketen ehunekoa, biek bozkatu zituztenak bakarrik kontuan hartuta. Zenbat eta ilunagoa gelaxka, orduan eta gehiago datoz bat.',
    matriz: 'Boto-bat-etortzeen matrizea, horizontalki korritu daiteke', matrizCap: 'Alderdi-bikote bakoitza bat datorren bozketen ehunekoa', yY: '{a} eta {b}: {p}',
    partidosH: 'Alderdiz alderdi', partidosNota: '«Emaitzarekin» da alderdiak bai edo ez bozkatu zuen eta hori atera zen bozketen ehunekoa. «Bozkatu zuen» da bere europarlamentarietako batek gutxienez bozkatu zuen bozketen zatia, eserlekua duenetik (eta galdu arte) bakarrik kontatuta.',
    si: 'Bai', no: 'Ez', abstencion: 'Abstentzioa', abs: 'Abst.', partido: 'Alderdia', escanos: 'Eserlekuak', reparto: 'Bere botoen banaketa, barra batean', dividido: 'Banatuta', conResultado: 'Emaitzarekin', votoEnCol: 'Bozkatu zuen',
    comoSeCuenta: 'Nola zenbatzen den: {m} Iturria: {s}.',
    todasH: 'Azken bozketa guztiak', primeras: 'Berrienak: {n}. Idatzi guztien artean bilatzeko (guztira: {total}). Izenburuak Parlamentuarenak dira, gaztelaniaz.', buscar: 'Bilatu bozketa bat', buscarPh: 'Bilatu (gaztelaniaz): Ucrania, migración, presupuesto…', tipo: 'Zer bozkatzen den', todosTipos: 'Bozkatzen den guztia', todas: 'Guztiak', por5: '5 botoz edo gutxiagoz', verMas: 'Ikusi bozketa gehiago',
    pie1: 'Iturria: {s}. {lic}.', datosAbiertos: 'Europako Parlamentuaren datu irekiak', pie2: '. Izenburuak Parlamentuarenak dira, gaztelaniaz; zuzenketen bozketak ez dira zenbatzen.', nominales: 'Izenezko bozketak',
  },
};

/** Fuente, licencia y método del fichero de datos (data/europa/parlamento-europeo.json), por su texto en castellano. Si
 * cambian sin traducción, salen en castellano (lang="es") y la prueba de traducciones avisa. */
export const TEXTOS_DATOS_PE: Record<string, Record<Idioma, string>> = {
  'Parlamento Europeo, datos abiertos (API v2)': {
    en: 'European Parliament, open data (API v2)', ca: 'Parlament Europeu, dades obertes (API v2)', gl: 'Parlamento Europeo, datos abertos (API v2)', eu: 'Europako Parlamentua, datu irekiak (API v2)',
  },
  'Reutilización autorizada citando la fuente (Decisión de la Mesa del Parlamento Europeo de 2019)': {
    en: 'Reuse authorised with attribution (Decision of the Bureau of the European Parliament of 2019)',
    ca: 'Reutilització autoritzada citant la font (Decisió de la Mesa del Parlament Europeu del 2019)',
    gl: 'Reutilización autorizada citando a fonte (Decisión da Mesa do Parlamento Europeo de 2019)',
    eu: 'Berrerabilpena baimenduta, iturria aipatuta (Europako Parlamentuko Mahaiaren 2019ko Erabakia)',
  },
  'Solo las votaciones nominales finales de cada punto (el conjunto del texto de una resolución, el acuerdo provisional con el Consejo, la votación única o la resolución legislativa), no las enmiendas. Un partido español vota sí, no o abstención cuando al menos el 80 % de sus eurodiputados que votaron lo hicieron igual; si no, se cuenta como dividido, y como «no votó» si no votó ninguno. Las votaciones de cuando un partido aún no tenía (o ya no tenía) eurodiputados no cuentan para él. La coincidencia entre dos partidos solo se da si votaron juntos al menos 20 veces.': {
    en: 'Only the final roll-call votes on each item (the text as a whole of a resolution, the provisional agreement with the Council, the single vote or the legislative resolution), not amendments. A Spanish party votes yes, no or abstention when at least 80% of its MEPs who voted did so the same way; otherwise it counts as split, and as «did not vote» if none of them voted. Votes held when a party did not yet have (or no longer had) MEPs do not count for it. Agreement between two parties is only given if both voted in at least 20 of the same votes.',
    ca: 'Només les votacions nominals finals de cada punt (el conjunt del text d\'una resolució, l\'acord provisional amb el Consell, la votació única o la resolució legislativa), no les esmenes. Un partit espanyol vota sí, no o abstenció quan almenys el 80 % dels seus eurodiputats que van votar ho van fer igual; si no, es compta com a dividit, i com a «no va votar» si no en va votar cap. Les votacions de quan un partit encara no tenia (o ja no tenia) eurodiputats no compten per a ell. La coincidència entre dos partits només es dona si tots dos van votar almenys en 20 de les mateixes votacions.',
    gl: 'Só as votacións nominais finais de cada punto (o conxunto do texto dunha resolución, o acordo provisional co Consello, a votación única ou a resolución lexislativa), non as emendas. Un partido español vota si, non ou abstención cando polo menos o 80 % dos seus eurodeputados que votaron o fixeron igual; se non, cóntase como dividido, e como «non votou» se non votou ningún. As votacións de cando un partido aínda non tiña (ou xa non tiña) eurodeputados non contan para el. A coincidencia entre dous partidos só se dá se os dous votaron polo menos en 20 das mesmas votacións.',
    eu: 'Puntu bakoitzeko azken izenezko bozketak bakarrik (ebazpen baten testu osoa, Kontseiluarekiko behin-behineko akordioa, bozketa bakarra edo legegintza-ebazpena), ez zuzenketak. Alderdi espainiar batek bai, ez edo abstentzioa bozkatzen du bozkatu zuten bere europarlamentarien % 80k gutxienez berdin bozkatu bazuten; bestela, banatuta gisa zenbatzen da, eta «ez zuen bozkatu» gisa haietako inork bozkatu ez bazuen. Alderdi batek oraindik europarlamentaririk ez zuenean (edo jada ez zuenean) egindako bozketak ez dira harentzat zenbatzen. Bi alderdiren arteko bat-etortzea biek bozketa berberetatik gutxienez 20tan bozkatu badute bakarrik ematen da.',
  },
};

/** Nombre de un partido que no es nombre propio. */
export const PARTIDOS_PE: Record<string, Record<Idioma, string>> = {
  Independiente: { en: 'Independent', ca: 'Independent', gl: 'Independente', eu: 'Independentea' },
};
