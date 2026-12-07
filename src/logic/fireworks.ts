type FireworksOptions = {
  duration?: number;
  /** Element that hosts the canvas. Defaults to a fixed full-screen layer. */
  parent?: HTMLElement | null;
};

type Particle = {
  x: number;
  y: number;
  previousX: number;
  previousY: number;
  velocityX: number;
  velocityY: number;
  life: number;
  maxLife: number;
  color: string;
  width: number;
};

const COLORS = [
  '#f2c94c',
  '#d4a017',
  '#b91c1c',
  '#db2777',
  '#f9a8d4',
  '#fff8ef',
  '#0f766e',
];

const BURST_INTERVAL = 420;

export function launchFireworks({
  duration = 3400,
  parent = null,
}: FireworksOptions = {}): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  const compact = window.matchMedia('(max-width: 640px)').matches;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = parent
    ? 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1'
    : 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60';
  (parent ?? document.body).appendChild(canvas);

  const context = canvas.getContext('2d');
  if (!context) {
    canvas.remove();
    return () => {};
  }

  const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
  const resize = () => {
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const particles: Particle[] = [];

  const burst = () => {
    const centerX = window.innerWidth * (0.15 + Math.random() * 0.7);
    const centerY = window.innerHeight * (0.12 + Math.random() * 0.35);
    const color = COLORS[Math.floor(Math.random() * COLORS.length)] ?? COLORS[0];
    const count = compact
      ? 24 + Math.floor(Math.random() * 14)
      : 46 + Math.floor(Math.random() * 26);

    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 4.4;
      const life = 55 + Math.random() * 35;

      particles.push({
        x: centerX,
        y: centerY,
        previousX: centerX,
        previousY: centerY,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        life,
        maxLife: life,
        color,
        width: 1.4 + Math.random() * 1.8,
      });
    }
  };

  let frame = 0;
  let lastBurst = 0;
  const start = performance.now();
  let last = start;

  const cleanup = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    canvas.remove();
  };

  const tick = (time: number) => {
    const elapsed = time - start;
    const step = Math.min((time - last) / 16.667, 2);
    last = time;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    if (elapsed < duration - 400 && time - lastBurst > BURST_INTERVAL) {
      burst();
      lastBurst = time;
    }

    context.lineCap = 'round';

    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index]!;
      particle.life -= step;

      if (particle.life <= 0) {
        particles.splice(index, 1);
        continue;
      }

      particle.previousX = particle.x;
      particle.previousY = particle.y;
      const drag = Math.pow(0.985, step);
      particle.velocityX *= drag;
      particle.velocityY = particle.velocityY * drag + 0.06 * step;
      particle.x += particle.velocityX * step;
      particle.y += particle.velocityY * step;

      const fade = particle.life / particle.maxLife;
      context.globalAlpha = fade;
      context.strokeStyle = particle.color;
      context.lineWidth = particle.width * fade;
      context.beginPath();
      context.moveTo(particle.previousX, particle.previousY);
      context.lineTo(particle.x, particle.y);
      context.stroke();
    }

    context.globalAlpha = 1;

    if (elapsed < duration) {
      frame = requestAnimationFrame(tick);
    } else {
      cleanup();
    }
  };

  frame = requestAnimationFrame(tick);

  return cleanup;
}
