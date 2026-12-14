// El fragmento no viaja al servidor. Las consultas de la web son borradores y nunca se envían al abrir.
export const CHAT = 'https://chat.comovaespana.es/';
export function enlaceChat(pregunta: string) {
  const borrador = pregunta.trim().slice(0, 600);
  const destino = (typeof document !== 'undefined' && document.body?.dataset.chatDev) || CHAT;
  return borrador ? destino + '#' + new URLSearchParams({ borrador }) : destino;
}
export function informeMunicipal(nombre: string, provincia?: string) {
  return provincia ? `Informe de ${nombre} (${provincia})` : 'Informe del municipio de ' + nombre;
}
