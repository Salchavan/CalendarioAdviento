import { findGift } from '../data/gifts.ts';
import { assetUrl } from './assets.ts';

/** Max wait per image so a missing or slow file never blocks the queue. */
const LOAD_TIMEOUT_MS = 6000;

function mediaFor(day: number): string[] {
  const gift = findGift(day);
  if (!gift) return [];

  switch (gift.type) {
    case 'picture':
      return [gift.src];
    case 'carousel':
      return gift.photos.map((photo) => photo.src);
    case 'video':
      return gift.poster ? [gift.poster] : [];
    default:
      return [];
  }
}

function loadImage(path: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image();
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };
    const timer = window.setTimeout(done, LOAD_TIMEOUT_MS);

    image.onload = done;
    image.onerror = done;
    image.src = assetUrl(path);
    void image.decode?.().then(done).catch(() => {});
  });
}

/** Loads and decodes every image of one day, in order. */
export async function preloadGift(day: number): Promise<void> {
  for (const path of mediaFor(day)) {
    await loadImage(path);
  }
}
