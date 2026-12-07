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

let radioContext: AudioContext | null = null;
let radioNoise: AudioBufferSourceNode | null = null;
let radioGain: GainNode | null = null;

/** White-noise loop that imitates an untuned FM radio. */
export function startRadioStatic(): void {
  if (typeof window === 'undefined') return;

  radioContext ??= new AudioContext();
  const audio = radioContext;
  if (audio.state === 'suspended') void audio.resume();
  if (radioNoise) return;

  const buffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }

  const source = audio.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = audio.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1500;
  filter.Q.value = 0.7;

  const gain = audio.createGain();
  gain.gain.value = 0.0001;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  source.start();

  radioNoise = source;
  radioGain = gain;
}

/** 0 = silence (frequencies match), 1 = full static. */
export function setRadioStaticLevel(level: number): void {
  if (!radioGain || !radioContext) return;

  const clamped = Math.min(1, Math.max(0, level));
  radioGain.gain.setTargetAtTime(
    clamped * 0.16,
    radioContext.currentTime,
    0.06,
  );
}

export function stopRadioStatic(): void {
  if (radioNoise) {
    try {
      radioNoise.stop();
    } catch {
      // Source already stopped.
    }
    radioNoise.disconnect();
    radioNoise = null;
  }

  radioGain?.disconnect();
  radioGain = null;
}

let applauseContext: AudioContext | null = null;
let applauseBuffer: AudioBuffer | null = null;

/** Synthesized round of applause for a finished minigame. */
export function playApplause(): void {
  if (typeof window === 'undefined') return;

  applauseContext ??= new AudioContext();
  const audio = applauseContext;
  if (audio.state === 'suspended') void audio.resume();
  if (!applauseBuffer) {
    const duration = 1.9;
    const buffer = audio.createBuffer(
      1,
      Math.floor(audio.sampleRate * duration),
      audio.sampleRate,
    );
    const data = buffer.getChannelData(0);

    for (let clap = 0; clap < 90; clap += 1) {
      const start = Math.floor(
        Math.random() * audio.sampleRate * duration * 0.8,
      );
      const length = Math.floor(
        audio.sampleRate * (0.015 + Math.random() * 0.045),
      );
      const peak = 0.18 + Math.random() * 0.32;

      for (let index = 0; index < length; index += 1) {
        const fade = Math.pow(1 - index / length, 2);
        data[start + index] =
          (data[start + index] ?? 0) +
          (Math.random() * 2 - 1) * fade * peak;
      }
    }

    applauseBuffer = buffer;
  }

  const source = audio.createBufferSource();
  source.buffer = applauseBuffer;

  const filter = audio.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1900;
  filter.Q.value = 0.6;

  const gain = audio.createGain();
  gain.gain.value = 0.85;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  source.start();
}
