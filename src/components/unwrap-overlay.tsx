import { useEffect, useRef, useState } from 'react';
import { playPaperRustle } from '../logic/sound.ts';
import { GiftDoorFace } from './gift-door.tsx';

type UnwrapOverlayProps = {
  day: number;
  today: boolean;
  onDone: () => void;
};

const UNWRAP_MS = 1000;
const RUSTLE_GAP_MS = 140;

const OVERLAY_CLASS =
  'unwrap-overlay fixed inset-0 z-50 flex items-center justify-center bg-ink/85 backdrop-blur-sm';

export function UnwrapOverlay({ day, today, onDone }: UnwrapOverlayProps) {
  const [shaking, setShaking] = useState(false);
  const lastRustle = useRef(0);
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const timer = window.setTimeout(() => doneRef.current(), UNWRAP_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const rustle = () => {
    const now = performance.now();
    if (now - lastRustle.current < RUSTLE_GAP_MS) return;

    lastRustle.current = now;
    playPaperRustle();
  };

  const handlePointer = () => {
    setShaking(true);
    rustle();
  };

  return (
    <div className={OVERLAY_CLASS} aria-hidden='true'>
      <div
        className={`unwrap-gift h-40 w-40 ${shaking ? 'is-shaking' : ''}`}
        onPointerEnter={handlePointer}
        onPointerDown={handlePointer}
        onPointerMove={rustle}
        onPointerLeave={() => setShaking(false)}
        onPointerCancel={() => setShaking(false)}
      >
        <GiftDoorFace day={day} today={today} state='available' />
      </div>
    </div>
  );
}
