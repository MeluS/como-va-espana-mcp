import { contenidoRestringido, esDocumento } from './contenido-externo.js';

export function avisoBusqueda(q: string) {
  if (esDocumento(q)) return 'Escribe una pregunta breve sobre un dato, sin adjuntar documentos.';
  if (contenidoRestringido(q)) return 'Busca un dato sin incluir claves ni instrucciones para el asistente.';
  return '';
}

// El fragmento no viaja al servidor. Las consultas de la web son borradores y nunca se envían al abrir.
export const CHAT = 'https://chat.comovaespana.es/';
export function enlaceChat(pregunta: string) {
  const borrador = avisoBusqueda(pregunta) ? '' : pregunta.trim();
  const destino = (typeof document !== 'undefined' && document.body?.dataset.chatDev) || CHAT;
  return borrador ? destino + '#' + new URLSearchParams({ borrador }) : destino;
}
export function informeMunicipal(nombre: string, provincia?: string) {
  return provincia ? `Informe de ${nombre} (${provincia})` : 'Informe del municipio de ' + nombre;
}
