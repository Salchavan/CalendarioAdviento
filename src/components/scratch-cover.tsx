import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';

type ScratchCoverProps = {
  onComplete: () => void;
};

const MIN_DISTANCE = 420;
const PASSES = 2.5;

function point(event: PointerEvent, canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();

  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function paint(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  const context = canvas.getContext('2d');
  if (!context) return;

  const { width, height } = rect;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);

  const paper = context.createLinearGradient(0, 0, width, height);
  paper.addColorStop(0, '#fffaf0');
  paper.addColorStop(1, '#f2e2b8');
  context.fillStyle = paper;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = 'rgba(184, 134, 11, 0.16)';
  context.lineWidth = 4;
  const step = Math.max(8, Math.min(14, width * 0.08));
  for (let x = -height; x < width + height; x += step) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x + height, height);
    context.stroke();
  }

  context.fillStyle = 'rgba(146, 94, 10, 0.85)';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = `700 ${Math.max(13, Math.min(40, width * 0.11))}px ui-sans-serif, system-ui, sans-serif`;
  context.fillText('RASCA', width / 2, height / 2);
}

export function ScratchCover({ onComplete }: ScratchCoverProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const travelled = useRef(0);
  const finished = useRef(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    paint(canvasRef.current);
  }, []);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  function scratch(
    canvas: HTMLCanvasElement,
    from: { x: number; y: number } | null,
    to: { x: number; y: number },
  ) {
    const context = canvas.getContext('2d');
    if (!context) return;

    const radius = Math.max(
      16,
      Math.min(30, canvas.getBoundingClientRect().width * 0.11),
    );

    context.globalCompositeOperation = 'destination-out';
    context.lineWidth = radius * 2;
    context.lineCap = 'round';
    context.lineJoin = 'round';

    if (from) {
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
    }

    context.beginPath();
    context.arc(to.x, to.y, radius, 0, Math.PI * 2);
    context.fill();
  }

  function finish(canvas: HTMLCanvasElement) {
    if (finished.current) return;
    finished.current = true;

    const context = canvas.getContext('2d');
    context?.clearRect(0, 0, canvas.width, canvas.height);

    timer.current = window.setTimeout(onComplete, 160);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (finished.current || event.button !== 0) return;

    const canvas = event.currentTarget;
    canvas.setPointerCapture(event.pointerId);
    drawing.current = true;
    last.current = point(event.nativeEvent, canvas);
    scratch(canvas, null, last.current);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawing.current || finished.current) return;

    const canvas = event.currentTarget;
    const current = point(event.nativeEvent, canvas);
    const previous = last.current;

    scratch(canvas, previous, current);

    if (previous) {
      travelled.current += Math.hypot(
        current.x - previous.x,
        current.y - previous.y,
      );
    }

    last.current = current;

    const threshold = Math.max(
      MIN_DISTANCE,
      canvas.getBoundingClientRect().width * PASSES,
    );

    if (travelled.current >= threshold) finish(canvas);
  }

  function handlePointerEnd() {
    drawing.current = false;
    last.current = null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      onClick={(event) => event.stopPropagation()}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className='absolute inset-0 z-[1] size-full touch-pan-y cursor-crosshair rounded-2xl select-none'
    />
  );
}
