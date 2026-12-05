type ConfettiOptions = {
  count?: number;
  duration?: number;
};

const COLORS = ['#db2777', '#f2c94c', '#0f766e', '#b91c1c', '#f9a8d4', '#fff8ef'];

export function launchConfetti({
  count = 140,
  duration = 2400,
}: ConfettiOptions = {}): () => void {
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

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  resize();

  const pieces = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.4,
    vx: (Math.random() - 0.5) * 1.6,
    vy: 1.8 + Math.random() * 2.6,
    size: 5 + Math.random() * 7,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? COLORS[0],
  }));

  let frame = 0;
  const start = performance.now();

  const cleanup = () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };

  const tick = (time: number) => {
    const elapsed = time - start;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const piece of pieces) {
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.vy += 0.03;
      piece.rotation += piece.spin;

      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
      context.restore();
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
