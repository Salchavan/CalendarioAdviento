import giftData from './gifts.json'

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
  poster?: string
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

export type CarouselPhoto = {
  src: string
  alt: string
  caption?: string
}

export type CarouselGift = GiftBase & {
  type: 'carousel'
  photos: readonly CarouselPhoto[]
}

export type TextGift = GiftBase & {
  type: 'text'
  body: readonly string[]
  author?: string
}

export type Gift =
  | PictureGift
  | VideoGift
  | PoemGift
  | SongGift
  | CarouselGift
  | TextGift

/*
 * El contenido vive en gifts.json para editarlo sin tocar código.
 * Aquí solo se le da tipo; la forma de cada regalo está descrita arriba.
 */
export const GIFTS = giftData.gifts as readonly Gift[]

export function findGift(day: number): Gift | undefined {
  return GIFTS.find((gift) => gift.day === day)
}
