import { assetUrl } from './assets.ts';

let unwrapAudio: HTMLAudioElement | null = null;
let confettiAudio: HTMLAudioElement | null = null;

/** Loops the wrapping-paper sound while the visitor scratches the gift. */
export function startUnwrapSound(): void {
  unwrapAudio ??= new Audio(assetUrl('envoltorio.mp3'));
  unwrapAudio.loop = true;
  unwrapAudio.volume = 0.7;

  if (!unwrapAudio.paused) return;

  unwrapAudio.currentTime = 0;
  void unwrapAudio.play().catch(() => {});
}

export function stopUnwrapSound(): void {
  if (!unwrapAudio || unwrapAudio.paused) return;

  unwrapAudio.pause();
  unwrapAudio.currentTime = 0;
}

/** Plays once the gift is fully unwrapped. */
export function playConfettiSound(): void {
  confettiAudio ??= new Audio(assetUrl('confeti.mp3'));
  confettiAudio.volume = 0.8;
  confettiAudio.currentTime = 0;
  void confettiAudio.play().catch(() => {});
}
