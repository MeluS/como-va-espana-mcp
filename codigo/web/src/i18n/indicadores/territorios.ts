// Indicadores de «territorios» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

export default {
  "pib-per-capita-territorios": {
    en: ["GDP per person by region", "What each region and province produces in a year divided by its number of inhabitants."],
    ca: ["PIB per habitant per territori", "El que produeix cada comunitat i cada província en un any dividit entre els seus habitants."],
    gl: ["PIB por habitante por territorio", "O que produce cada comunidade e cada provincia nun ano dividido entre os seus habitantes."],
    eu: ["Biztanleko BPG lurraldeka", "Erkidego eta probintzia bakoitzak urtebetean ekoizten duena, bere biztanleen artean zatituta."],
  },
  "renta-media": {
    en: ["Average income per person", "Net income over a year divided by everyone living in the area, according to Tax Agency data. Available by region, province and municipality."],
    ca: ["Renda mitjana per persona", "Ingressos nets d'un any dividits entre totes les persones del territori, segons dades d'Hisenda. Disponible per comunitat, província i municipi."],
    gl: ["Renda media por persoa", "Ingresos netos dun ano divididos entre todas as persoas do territorio, segundo datos de Facenda. Dispoñible por comunidade, provincia e concello."],
    eu: ["Pertsonako batez besteko errenta", "Urte bateko diru-sarrera garbiak, lurraldeko pertsona guztien artean zatituta, Ogasunaren datuen arabera. Erkidego, probintzia eta udalerriko eskuragarri."],
  },
  "renta-hogar": {
    en: ["Average income per household", "Average net income of a household over a year, according to Tax Agency data. Available by region, province and municipality."],
    ca: ["Renda mitjana per llar", "Ingressos nets mitjans d'una llar en un any, segons dades d'Hisenda. Disponible per comunitat, província i municipi."],
    gl: ["Renda media por fogar", "Ingresos netos medios dun fogar nun ano, segundo datos de Facenda. Dispoñible por comunidade, provincia e concello."],
    eu: ["Etxeko batez besteko errenta", "Etxe batek urtebetean dituen batez besteko diru-sarrera garbiak, Ogasunaren datuen arabera. Erkidego, probintzia eta udalerriko eskuragarri."],
  },
  "gini-renta": {
    en: ["Income inequality by area (Gini)", "From 0 (everyone earns the same) to 100 (one person earns everything), calculated by the INE with Tax Agency data. It goes down to municipality level. It is not the same as the Gini from the Living Conditions Survey, which is the one compared with Europe."],
    ca: ["Desigualtat de renda per territori (Gini)", "De 0 (tothom ingressa el mateix) a 100 (una persona ho ingressa tot), calculat per l'INE amb dades d'Hisenda. Arriba fins al municipi. No coincideix amb el Gini de l'Enquesta de Condicions de Vida, que és el que es compara amb Europa."],
    gl: ["Desigualdade de renda por territorio (Gini)", "De 0 (todos ingresan o mesmo) a 100 (unha persoa ingrésao todo), calculado polo INE con datos de Facenda. Chega ata o concello. Non coincide co Gini da Enquisa de Condicións de Vida, que é o que se compara con Europa."],
    eu: ["Errenta-desberdintasuna lurraldeka (Gini)", "0tik (denek berdin irabazten dute) 100era (pertsona batek dena irabazten du), INEk Ogasunaren datuekin kalkulatua. Udalerriraino iristen da. Ez dator bat Bizi Baldintzei buruzko Inkestaren Ginirekin, Europarekin alderatzen dena baita."],
  },
  "renta-p80-p20": {
    en: ["Income gap between the richest 20% and the poorest 20% (P80/P20)", "How many times the person at the threshold of the top-income 20% earns what the person at the threshold of the bottom-income 20% earns (P80/P20 ratio), according to Tax Agency data. It goes down to municipality level."],
    ca: ["Distància de renda entre el 20 % més ric i el 20 % més pobre (P80/P20)", "Quantes vegades ingressa la persona que marca el límit del 20 % amb més renda el que ingressa la que marca el límit del 20 % amb menys (relació P80/P20), segons dades d'Hisenda. Arriba fins al municipi."],
    gl: ["Distancia de renda entre o 20 % máis rico e o 20 % máis pobre (P80/P20)", "Cantas veces ingresa a persoa que marca o límite do 20 % con máis renda o que ingresa a que marca o límite do 20 % con menos (relación P80/P20), segundo datos de Facenda. Chega ata o concello."],
    eu: ["Errenta-tartea % 20 aberatsenaren eta % 20 pobreenaren artean (P80/P20)", "Errenta handieneko % 20aren muga markatzen duen pertsonak errenta txikieneko % 20aren muga markatzen duenak baino zenbat aldiz gehiago irabazten duen (P80/P20 erlazioa), Ogasunaren datuen arabera. Udalerriraino iristen da."],
  },
} satisfies Record<string, Fila>;
