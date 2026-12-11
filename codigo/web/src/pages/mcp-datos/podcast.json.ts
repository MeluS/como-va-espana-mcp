// El podcast «La semana en datos» para el MCP (sobre_los_datos → podcast): los últimos episodios con su audio,
// su periodo y su transcripción en la web.
import type { APIRoute } from 'astro';
import { PODCAST, loadEpisodios } from '../../lib/podcast';

export const GET: APIRoute = () => {
  const eps = loadEpisodios().slice(0, 8).map((e) => ({
    numero: e.numero, fecha: e.fecha, datos_de: e.rango, titulo: e.titulo, minutos: Math.round(e.duracion / 6) / 10,
    audio: e.audio, transcripcion: `https://comovaespana.es/podcast/${e.fecha}/`, capitulos: e.capitulos.map((c) => c.titulo),
  }));
  return new Response(JSON.stringify({ titulo: PODCAST.titulo, que_es: PODCAST.descripcion, feed: PODCAST.feed, plataformas: PODCAST.plataformas, episodios: eps }),
    { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
