import { assetUrl } from './assets.ts';

let unwrapAudio: HTMLAudioElement | null = null;
let confettiAudio: HTMLAudioElement | null = null;
let fanfareContext: AudioContext | null = null;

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

/** Short synthesized brass flourish for the special days. */
export function playFanfare(): void {
  if (typeof window === 'undefined') return;

  fanfareContext ??= new AudioContext();
  const audio = fanfareContext;
  if (audio.state === 'suspended') void audio.resume();

  const start = audio.currentTime;
  const notes = [
    { frequency: 523.25, at: 0, duration: 0.18 },
    { frequency: 659.25, at: 0.18, duration: 0.18 },
    { frequency: 783.99, at: 0.36, duration: 0.22 },
    { frequency: 1046.5, at: 0.58, duration: 0.7 },
  ];

  for (const note of notes) {
    const oscillator = audio.createOscillator();
    oscillator.type = 'sawtooth';
    oscillator.frequency.value = note.frequency;

    const filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2200;

    const gain = audio.createGain();
    const noteStart = start + note.at;
    gain.gain.setValueAtTime(0.0001, noteStart);
    gain.gain.exponentialRampToValueAtTime(0.16, noteStart + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      noteStart + note.duration,
    );

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(noteStart);
    oscillator.stop(noteStart + note.duration + 0.02);
  }
}
