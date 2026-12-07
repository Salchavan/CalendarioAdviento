type ConfettiOptions = {
  count?: number;
  duration?: number;
};

const COLORS = ['#db2777', '#f2c94c', '#0f766e', '#b91c1c', '#f9a8d4', '#fff8ef'];

export function launchConfetti({
  count = 140,
  duration = 2400,
}: ConfettiOptions = {}): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {};
  }

  const compact = window.matchMedia('(max-width: 640px)').matches;
  const total = compact ? Math.min(110, Math.round(count * 0.55)) : count;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70';
  document.body.appendChild(canvas);

  const context = canvas.getContext('2d');
  if (!context) {
    canvas.remove();
    return () => {};
  }

  const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
  const resize = () => {
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
  };
  resize();

  const pieces = Array.from({ length: total }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.4,
    vx: (Math.random() - 0.5) * 1.6,
    vy: 1.8 + Math.random() * 2.6,
    size: 4 + Math.random() * (compact ? 5 : 7),
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? COLORS[0],
  }));

  let frame = 0;
  const start = performance.now();
  let last = start;

  const cleanup = () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };

  const tick = (time: number) => {
    const elapsed = time - start;
    const step = Math.min((time - last) / 16.667, 2);
    last = time;

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);

    for (const piece of pieces) {
      piece.x += piece.vx * step;
      piece.y += piece.vy * step;
      piece.vy += 0.03 * step;
      piece.rotation += piece.spin * step;

      const cos = Math.cos(piece.rotation);
      const sin = Math.sin(piece.rotation);
      context.setTransform(
        ratio * cos,
        ratio * sin,
        -ratio * sin,
        ratio * cos,
        ratio * piece.x,
        ratio * piece.y,
      );
      context.fillStyle = piece.color;
      context.fillRect(
        -piece.size / 2,
        -piece.size / 2,
        piece.size,
        piece.size * 0.6,
      );
    }

    if (elapsed < duration) {
      frame = requestAnimationFrame(tick);
    } else {
      cleanup();
    }
  };

  frame = requestAnimationFrame(tick);

  return cleanup;
}
