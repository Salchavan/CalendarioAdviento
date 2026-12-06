import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  playConfettiSound,
  startUnwrapSound,
  stopUnwrapSound,
} from '../logic/sound.ts';
import { GiftDoorFace } from './gift-door.tsx';

type UnwrapOverlayProps = {
  day: number;
  today: boolean;
  onDone: () => void;
};

/* Total pointer travel needed, so a single click does not open the gift. */
const SCRATCH_DISTANCE = 1000;

const OVERLAY_CLASS =
  'unwrap-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm';

type Point = {
  x: number;
  y: number;
};

export function UnwrapOverlay({ day, today, onDone }: UnwrapOverlayProps) {
  const [shaking, setShaking] = useState(false);
  const pressed = useRef(false);
  const travelled = useRef(0);
  const lastPoint = useRef<Point | null>(null);
  const completed = useRef(false);
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => stopUnwrapSound, []);

  const finish = () => {
    if (completed.current) return;

    completed.current = true;
    pressed.current = false;
    lastPoint.current = null;
    setShaking(false);
    stopUnwrapSound();
    playConfettiSound();
    doneRef.current();
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (completed.current) return;

    pressed.current = true;
    travelled.current = 0;
    lastPoint.current = { x: event.clientX, y: event.clientY };
    setShaking(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const last = lastPoint.current;
    if (!pressed.current || !last) return;

    lastPoint.current = { x: event.clientX, y: event.clientY };
    travelled.current += Math.hypot(
      event.clientX - last.x,
      event.clientY - last.y,
    );

    startUnwrapSound();

    if (travelled.current >= SCRATCH_DISTANCE) finish();
  };

  const handlePointerEnd = () => {
    if (!pressed.current) return;

    pressed.current = false;
    lastPoint.current = null;
    setShaking(false);
    stopUnwrapSound();
  };

  return (
    <div className={OVERLAY_CLASS} aria-hidden='true'>
      <div
        className={`unwrap-gift h-40 w-40 touch-none ${shaking ? 'is-shaking' : ''}`}
        onPointerEnter={() => setShaking(true)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={() => {
          if (!pressed.current) setShaking(false);
        }}
      >
        <GiftDoorFace day={day} today={today} state='available' />
      </div>
    </div>
  );
}
