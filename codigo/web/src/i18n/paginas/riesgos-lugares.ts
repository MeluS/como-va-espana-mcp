// Los lugares y las causas de los desastres que paga el Consorcio de Compensación de Seguros, en cada lengua ([en, ca, gl,
// eu]). Aparte de los textos de la página para que lo cargue el Worker sin nada más.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
export const LUGARES_L: Record<string, Cuatro> = {
  'Andalucía occidental': ['western Andalusia', 'Andalusia occidental', 'Andalucía occidental', 'Andaluzia mendebaldea'],
  'Andalucía oriental': ['eastern Andalusia', 'Andalusia oriental', 'Andalucía oriental', 'Andaluzia ekialdea'],
  'Aragón': ['Aragon', 'Aragó', 'Aragón', 'Aragoi'],
  'Asturias': ['Asturias', 'Astúries', 'Asturias', 'Asturias'],
  'Canarias': ['the Canary Islands', 'Canàries', 'Canarias', 'Kanariak'],
  'Cantabria': ['Cantabria', 'Cantàbria', 'Cantabria', 'Kantabria'],
  'Castilla y León': ['Castile and León', 'Castella i Lleó', 'Castela e León', 'Gaztela eta Leon'],
  'Cataluña': ['Catalonia', 'Catalunya', 'Cataluña', 'Katalunia'],
  'Comunidad de Madrid': ['Madrid', 'Comunitat de Madrid', 'Comunidade de Madrid', 'Madrilgo Erkidegoa'],
  'Comunitat Valenciana': ['the Valencian Community', 'Comunitat Valenciana', 'Comunidade Valenciana', 'Valentziako Erkidegoa'],
  'Extremadura': ['Extremadura', 'Extremadura', 'Estremadura', 'Extremadura'],
  'Galicia': ['Galicia', 'Galícia', 'Galicia', 'Galizia'],
  'Gipuzkoa': ['Gipuzkoa', 'Guipúscoa', 'Guipúscoa', 'Gipuzkoa'],
  'Gran parte de España': ['much of Spain', 'gran part d’Espanya', 'gran parte de España', 'Espainiako zati handi bat'],
  'Gran parte de España salvo la Comunitat Valenciana': ['much of Spain except the Valencian Community', 'gran part d’Espanya tret de la Comunitat Valenciana', 'gran parte de España agás a Comunidade Valenciana', 'Espainiako zati handi bat, Valentziako Erkidegoa izan ezik'],
  'Illes Balears': ['the Balearic Islands', 'Illes Balears', 'Illas Baleares', 'Balear Uharteak'],
  'La Palma': ['La Palma', 'La Palma', 'La Palma', 'La Palma'],
  'La Rioja': ['La Rioja', 'La Rioja', 'A Rioxa', 'Errioxa'],
  'Navarra': ['Navarre', 'Navarra', 'Navarra', 'Nafarroa'],
  'Norte peninsular': ['the north of the mainland', 'nord peninsular', 'norte peninsular', 'penintsularen iparraldea'],
  'País Vasco': ['the Basque Country', 'País Basc', 'País Vasco', 'Euskadi'],
  'Región de Murcia': ['Murcia', 'Regió de Múrcia', 'Rexión de Murcia', 'Murtziako Eskualdea'],
  'Sureste peninsular': ['the south-east of the mainland', 'sud-est peninsular', 'sueste peninsular', 'penintsularen hego-ekialdea'],
  'Toledo': ['Toledo', 'Toledo', 'Toledo', 'Toledo'],
  'Zaragoza': ['Zaragoza', 'Saragossa', 'Zaragoza', 'Zaragoza'],
};
export const CAUSAS_L: Record<string, Record<Idioma | 'es', string>> = {
  inundacion: { es: 'inundación', en: 'flood', ca: 'inundació', gl: 'inundación', eu: 'uholdea' },
  temporal: { es: 'viento', en: 'wind', ca: 'vent', gl: 'vento', eu: 'haizea' },
  mar: { es: 'embate de mar', en: 'waves', ca: 'embat de mar', gl: 'embate de mar', eu: 'itsasoaren kolpea' },
  terremoto: { es: 'terremoto', en: 'earthquake', ca: 'terratrèmol', gl: 'terremoto', eu: 'lurrikara' },
  erupcion: { es: 'erupción volcánica', en: 'volcanic eruption', ca: 'erupció volcànica', gl: 'erupción volcánica', eu: 'sumendi-erupzioa' },
};
