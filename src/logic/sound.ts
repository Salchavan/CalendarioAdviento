let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  if (context === null) {
    context = new AudioContext();
  }

  if (context.state === 'suspended') {
    void context.resume();
  }

  return context;
}

/** Must run inside a user gesture, before any sound is played. */
export function primeAudio(): void {
  getContext();
}

/** Short band-passed noise burst that reads as crumpling paper. */
export function playPaperRustle(): void {
  const audio = getContext();
  if (!audio) return;

  const duration = 0.16;
  const length = Math.max(1, Math.floor(audio.sampleRate * duration));
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);

  for (let index = 0; index < length; index += 1) {
    const progress = index / length;
    data[index] = (Math.random() * 2 - 1) * (1 - progress);
  }

  const source = audio.createBufferSource();
  source.buffer = buffer;

  const filter = audio.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 2800;
  filter.Q.value = 0.7;

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.18, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  source.start();
}
