type GiftBase = {
  day: number
  title: string
}

export type PictureGift = GiftBase & {
  type: 'picture'
  src: string
  alt: string
  caption?: string
}

export type VideoGift = GiftBase & {
  type: 'video'
  src: string
  poster: string
  caption?: string
}

export type PoemGift = GiftBase & {
  type: 'poem'
  lines: readonly string[]
  author?: string
}

export type SongGift = GiftBase & {
  type: 'song'
  url: string
  note?: string
}

export type Gift = PictureGift | VideoGift | PoemGift | SongGift

/*
 * Contenido de los 31 días.
 *
 * - Fotos y vídeos: archivos en public/gifts/ (sin la barra inicial).
 * - Poemas: texto plano, un verso por línea.
 * - Canciones: enlace completo de Spotify (no vale spotify.link).
 *
 * Las rutas y los textos de ejemplo se sustituyen por el contenido real.
 */
export const GIFTS: readonly Gift[] = [
  {
    day: 1,
    type: 'picture',
    title: 'La primera nieve',
    src: 'gifts/dia-01.webp',
    alt: 'Foto de ejemplo del día 1',
    caption: 'Donde empezó todo.',
  },
  {
    day: 2,
    type: 'video',
    title: 'Momentos en bucle',
    src: 'gifts/dia-02.mp4',
    poster: 'gifts/dia-02.jpg',
    caption: 'Un trocito de nosotros en movimiento.',
  },
  {
    day: 3,
    type: 'poem',
    title: 'Diciembre',
    lines: [
      'En diciembre la luz se hace casa',
      'y en tu risa se queda a vivir;',
      'cada puerta que hoy se abre',
      'guarda un trozo de mí para ti.',
    ],
  },
  {
    day: 4,
    type: 'song',
    title: 'Nuestra canción',
    url: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn',
    note: 'Para escuchar juntos.',
  },
  {
    day: 5,
    type: 'picture',
    title: 'Café de invierno',
    src: 'gifts/dia-05.webp',
    alt: 'Foto de ejemplo del día 5',
    caption: 'Dos tazas y ninguna prisa.',
  },
  {
    day: 6,
    type: 'video',
    title: 'Risas',
    src: 'gifts/dia-06.mp4',
    poster: 'gifts/dia-06.jpg',
    caption: 'Las que no salen en las fotos.',
  },
  {
    day: 7,
    type: 'poem',
    title: 'Luces',
    lines: [
      'Las luces de la calle',
      'no saben competir',
      'con la forma en que miras',
      'cuando estás junto a mí.',
    ],
  },
  {
    day: 8,
    type: 'song',
    title: 'Para bailar',
    url: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn',
    note: 'Sube el volumen.',
  },
  {
    day: 9,
    type: 'picture',
    title: 'Tu rincón favorito',
    src: 'gifts/dia-09.webp',
    alt: 'Foto de ejemplo del día 9',
    caption: 'La casa también te recuerda.',
  },
  {
    day: 10,
    type: 'video',
    title: 'Un día cualquiera',
    src: 'gifts/dia-10.mp4',
    poster: 'gifts/dia-10.jpg',
    caption: 'Lo cotidiano, que es lo mejor.',
  },
  {
    day: 11,
    type: 'poem',
    title: 'Carta corta',
    lines: [
      'No caben en un verso',
      'todo lo que te diría;',
      'por eso este calendario:',
      'treinta y un días de poesía.',
    ],
  },
  {
    day: 12,
    type: 'song',
    title: 'La del coche',
    url: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn',
    note: 'La que cantamos mal a propósito.',
  },
  {
    day: 13,
    type: 'picture',
    title: 'El árbol',
    src: 'gifts/dia-13.webp',
    alt: 'Foto de ejemplo del día 13',
    caption: 'Este año también lo montamos juntos.',
  },
  {
    day: 14,
    type: 'video',
    title: 'Un día de estos',
    src: 'gifts/dia-14.mp4',
    poster: 'gifts/dia-14.jpg',
    caption: 'Guardado para repetirlo.',
  },
  {
    day: 15,
    type: 'poem',
    title: 'Sobre la mesa',
    lines: [
      'Dos tazas, una manta,',
      'el ruido de la ciudad;',
      'lo pequeño se vuelve enorme',
      'cuando lo compartes de verdad.',
    ],
  },
  {
    day: 16,
    type: 'song',
    title: 'Para dormir',
    url: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn',
    note: 'Baja la luz y dale al play.',
  },
  {
    day: 17,
    type: 'picture',
    title: 'Sobra un sitio',
    src: 'gifts/dia-17.webp',
    alt: 'Foto de ejemplo del día 17',
    caption: 'Siempre en el mismo lado del sofá.',
  },
  {
    day: 18,
    type: 'video',
    title: 'Nuestra película',
    src: 'gifts/dia-18.mp4',
    poster: 'gifts/dia-18.jpg',
    caption: 'La escena que repetimos mil veces.',
  },
  {
    day: 19,
    type: 'poem',
    title: 'Bajo la manta',
    lines: [
      'Que el frío se quede fuera,',
      'que la noche vaya despacio;',
      'tú y yo bajo la manta,',
      'el mundo en pausa, sin horario.',
    ],
  },
  {
    day: 20,
    type: 'song',
    title: 'Nuestra lista de diciembre',
    url: 'https://open.spotify.com/playlist/37i9dQZF1DX6mMeq1VVekF',
    note: 'Para toda la temporada.',
  },
  {
    day: 21,
    type: 'picture',
    title: 'Amanecer',
    src: 'gifts/dia-21.webp',
    alt: 'Foto de ejemplo del día 21',
    caption: 'El día más corto también tiene luz.',
  },
  {
    day: 22,
    type: 'video',
    title: 'Plan secreto',
    src: 'gifts/dia-22.mp4',
    poster: 'gifts/dia-22.jpg',
    caption: 'No preguntes todavía.',
  },
  {
    day: 23,
    type: 'poem',
    title: 'Casi',
    lines: [
      'Casi termina diciembre,',
      'casi termina el año,',
      'pero lo que hemos abierto',
      'no se cierra con el calendario.',
    ],
  },
  {
    day: 24,
    type: 'picture',
    title: 'Nochebuena',
    src: 'gifts/dia-24.webp',
    alt: 'Foto de ejemplo del día 24',
    caption: 'La noche que huele a casa.',
  },
  {
    day: 25,
    type: 'poem',
    title: 'Navidad',
    lines: [
      'Hoy no pido regalos,',
      'solo verte sonreír;',
      'la Navidad es la excusa',
      'para tenerte cerca de mí.',
    ],
  },
  {
    day: 26,
    type: 'video',
    title: 'Turrón y risas',
    src: 'gifts/dia-26.mp4',
    poster: 'gifts/dia-26.jpg',
    caption: 'El día de no hacer nada.',
  },
  {
    day: 27,
    type: 'picture',
    title: 'Invierno lento',
    src: 'gifts/dia-27.webp',
    alt: 'Foto de ejemplo del día 27',
    caption: 'Sin planes, como nos gusta.',
  },
  {
    day: 28,
    type: 'song',
    title: 'Casi medianoche',
    url: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn',
    note: 'Para el último tramo del año.',
  },
  {
    day: 29,
    type: 'poem',
    title: 'Lo que queda',
    lines: [
      'Quedan días en la cuenta',
      'y un año por estrenar;',
      'lo mejor de todo esto',
      'es que lo vamos a empezar.',
    ],
  },
  {
    day: 30,
    type: 'video',
    title: 'Último baile',
    src: 'gifts/dia-30.mp4',
    poster: 'gifts/dia-30.jpg',
    caption: 'Ensayo para esta noche.',
  },
  {
    day: 31,
    type: 'song',
    title: 'Nochevieja',
    url: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn',
    note: 'La última canción del año.',
  },
]

export function findGift(day: number): Gift | undefined {
  return GIFTS.find((gift) => gift.day === day)
}
