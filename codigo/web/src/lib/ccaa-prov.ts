// Comunidades autónomas y las provincias de cada una, sin dependencias: lo usan la web y el Worker.
export const CCAA: Record<string, string> = {
  '01': 'Andalucía', '02': 'Aragón', '03': 'Asturias', '04': 'Baleares', '05': 'Canarias', '06': 'Cantabria', '07': 'Castilla y León', '08': 'Castilla-La Mancha', '09': 'Cataluña',
  '10': 'Comunidad Valenciana', '11': 'Extremadura', '12': 'Galicia', '13': 'Madrid', '14': 'Murcia', '15': 'Navarra', '16': 'País Vasco', '17': 'La Rioja', '18': 'Ceuta', '19': 'Melilla',
};

export const CCAA_PROV: Record<string, string[]> = {
  '01': ['04', '11', '14', '18', '21', '23', '29', '41'], '02': ['22', '44', '50'], '03': ['33'], '04': ['07'], '05': ['35', '38'], '06': ['39'],
  '07': ['05', '09', '24', '34', '37', '40', '42', '47', '49'], '08': ['02', '13', '16', '19', '45'], '09': ['08', '17', '25', '43'], '10': ['03', '12', '46'],
  '11': ['06', '10'], '12': ['15', '27', '32', '36'], '13': ['28'], '14': ['30'], '15': ['31'], '16': ['01', '20', '48'], '17': ['26'], '18': ['51'], '19': ['52'],
};
