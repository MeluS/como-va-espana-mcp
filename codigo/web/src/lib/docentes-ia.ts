// «La IA en clase» (/docentes/ia-en-clase/): la misma guía para la página y para el MCP (`ia_en_clase` de
// actividades_de_clase), para que los dos canales digan lo mismo.

export const IA_EN_CLASE = {
  titulo: 'La IA en clase, con datos que se pueden comprobar',
  regla: 'Ninguna cifra de una IA vale hasta que se encuentra en su ficha, con el mismo periodo y la misma fuente.',
  en_el_aula: [
    ['Lo usa el docente, en el proyector.', 'Los asistentes tienen una edad mínima en sus condiciones de uso, y así nadie tiene que abrir una cuenta ni dar datos personales.'],
    ['El alumnado pregunta en voz alta y comprueba.', 'Cada grupo busca la cifra en la ficha y anota si coincide, si es de otro periodo o si no aparece.'],
    ['No se escriben datos personales', 'del alumnado en el asistente: ni nombres ni notas.'],
    ['Se dice cuándo se ha usado la IA', 'en un trabajo y para qué, como pide la guía del INTEF.'],
  ] as const,
  preguntas: [
    ['¿Cuál es la tasa de paro de España y de qué trimestre es?', 'Una cifra con su periodo: la primera regla.'],
    ['Compara el paro de mi provincia con el de España en el mismo trimestre.', 'Pide comparar lo comparable.'],
    ['¿Cuánto ha subido el salario mínimo frente a la inflación del mismo mes?', 'Una cuenta que el alumnado puede repetir.'],
    ['Dame una actividad de clase sobre porcentajes para 2.º de ESO con datos de hoy.', 'Usa las actividades de esta página.'],
    ['Prepara el reto de clase con los datos de mi municipio.', 'El reto con tu municipio, desde el asistente.'],
    ['¿Qué dato ha publicado hoy el INE?', 'El calendario de publicaciones.'],
  ] as const,
  funcionan_peor: 'Las preguntas que piden opinar («¿lo hace bien el Gobierno?») o explicar causas («¿por qué sube el paro?»): la web da datos, no opiniones, y un asistente que las contesta mezcla datos con suposiciones.',
  actividades: ['acierta-la-ia', 'comprobar-noticia', 'correlacion-causalidad', 'de-donde-sale-un-dato'] as const,
  intef: {
    nombre: 'Guía sobre el uso de la inteligencia artificial en el ámbito educativo (INTEF, versión 2.0, septiembre de 2026)',
    url: 'https://code.intef.es/wp-content/uploads/2026/09/ACTUALIZACI%C3%93N-GU%C3%8DA-DE-LA-IA-DEF-1-SEPT-2026-Publicable-def-4.pdf',
  },
};
