// Vídeos de los balances de mandato. Los ficheros están en Cloudflare R2 y los sirve el Worker en /videos/
// (worker/videos.js). Cada nombre lleva la fecha de la versión: si se rehace el vídeo, se sube con otro nombre.
// Para subir uno: curl -X PUT -H "x-clave: …" --data-binary @fichero.mp4 https://comovaespana.es/api/videos/<nombre>

export interface VideoBalance {
  fecha: string; // día en que se cerraron las cifras del vídeo
  duracion: string; // «8 min 14 s»
  segundos: number;
  horizontal: { mp4: string; poster: string }; // 1920 × 1080, en pantallas anchas
  vertical: { mp4: string; poster: string }; // 1080 × 1920, en el móvil
  enX?: string; // el post en el que se publicó
  // Capítulos: segundo en que empieza cada escena (tiempos.json del render) y su título, el mismo que sale en pantalla.
  capitulos?: { t: number; nm: string; grupo: 'intro' | 'datos' | 'mas' | 'cierre' }[];
}

export const VIDEOS_BALANCE: Record<string, VideoBalance> = {
  sanchez: {
    fecha: '2026-12-02',
    duracion: '8 min 14 s',
    segundos: 494,
    horizontal: { mp4: '/videos/balance-sanchez-horizontal-2026-12-02.mp4', poster: '/videos/balance-sanchez-horizontal-2026-12-02.jpg' },
    vertical: { mp4: '/videos/balance-sanchez-vertical-2026-12-02.mp4', poster: '/videos/balance-sanchez-vertical-2026-12-02.jpg' },
    enX: 'https://x.com/comovaespana/status/2128192162361999691',
    capitulos: [
      { t: 0, nm: 'Ocho años y medio, en datos', grupo: 'intro' },
      { t: 15.52, nm: 'El recuento: 84 mejoran, 48 empeoran', grupo: 'intro' },
      { t: 26.82, nm: 'Empleo', grupo: 'datos' },
      { t: 42.99, nm: 'Contratos', grupo: 'datos' },
      { t: 54.66, nm: 'Salarios y pensiones', grupo: 'datos' },
      { t: 69.95, nm: 'Economía', grupo: 'datos' },
      { t: 82.45, nm: 'Precios', grupo: 'datos' },
      { t: 98.3, nm: 'Vivienda: precios', grupo: 'datos' },
      { t: 109.08, nm: 'Vivienda: hogares', grupo: 'datos' },
      { t: 118.58, nm: 'Vivienda pública', grupo: 'datos' },
      { t: 141.72, nm: 'Empresas y hogares', grupo: 'datos' },
      { t: 155.52, nm: 'Cuentas públicas', grupo: 'datos' },
      { t: 171, nm: 'Infraestructuras', grupo: 'datos' },
      { t: 185.64, nm: 'Desigualdad', grupo: 'datos' },
      { t: 198.33, nm: 'Educación y sanidad', grupo: 'datos' },
      { t: 210.51, nm: 'Justicia y seguridad', grupo: 'datos' },
      { t: 224.68, nm: 'Población', grupo: 'datos' },
      { t: 235.7, nm: 'Inmigración', grupo: 'datos' },
      { t: 256.28, nm: 'Regularización extraordinaria', grupo: 'datos' },
      { t: 279.88, nm: 'Energía', grupo: 'datos' },
      { t: 289.55, nm: 'Mercados', grupo: 'datos' },
      { t: 300.43, nm: 'Lo que preocupa', grupo: 'datos' },
      { t: 321.66, nm: 'Lo que pasó en estos años', grupo: 'mas' },
      { t: 365.89, nm: 'Ocho años y medio de política', grupo: 'mas' },
      { t: 406.4, nm: 'Fuera de España', grupo: 'mas' },
      { t: 427.22, nm: 'Casos judiciales', grupo: 'mas' },
      { t: 471.53, nm: '¿Y tú, qué opinas?', grupo: 'cierre' },
    ],
  },
};
