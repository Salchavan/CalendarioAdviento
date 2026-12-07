import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  playConfettiSound,
  playFanfare,
  startUnwrapSound,
  stopUnwrapSound,
} from "../logic/sound.ts";
import { GiftDoorFace } from "./gift-door.tsx";
import { HintTooltip } from "./hint-tooltip.tsx";

type UnwrapOverlayProps = {
  day: number;
  today: boolean;
  special: boolean;
  onDone: () => void;
};

/* Total pointer travel needed, so a single click does not open the gift. */
const SCRATCH_DISTANCE = 4500;
const SPECIAL_REVEAL_MS = 3000;

const OVERLAY_CLASS =
  "unwrap-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/95";

type Point = {
  x: number;
  y: number;
};

export function UnwrapOverlay({
  day,
  today,
  special,
  onDone,
}: UnwrapOverlayProps) {
  const [shaking, setShaking] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const pressed = useRef(false);
  const travelled = useRef(0);
  const lastPoint = useRef<Point | null>(null);
  const completed = useRef(false);
  const alive = useRef(true);
  const revealTimer = useRef<number | null>(null);
  const stopConfetti = useRef<(() => void) | null>(null);
  const stopFireworks = useRef<(() => void) | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    alive.current = true;

    return () => {
      alive.current = false;
      stopUnwrapSound();
      if (revealTimer.current !== null) {
        window.clearTimeout(revealTimer.current);
      }
      stopConfetti.current?.();
      stopFireworks.current?.();
    };
  }, []);

  const finish = () => {
    if (completed.current) return;

    completed.current = true;
    pressed.current = false;
    lastPoint.current = null;
    setShaking(false);
    stopUnwrapSound();
    playConfettiSound();

    if (!special) {
      doneRef.current();
      return;
    }

    setRevealing(true);
    playFanfare();

    void import("../logic/confetti.ts").then(({ launchConfetti }) => {
      if (!alive.current) return;
      stopConfetti.current = launchConfetti({
        count: 340,
        duration: SPECIAL_REVEAL_MS + 400,
      });
    });

    void import('../logic/fireworks.ts').then(({ launchFireworks }) => {
      if (!alive.current) return;
      stopFireworks.current = launchFireworks({
        duration: SPECIAL_REVEAL_MS + 400,
        parent: overlayRef.current,
      });
    });

    revealTimer.current = window.setTimeout(
      () => doneRef.current(),
      SPECIAL_REVEAL_MS,
    );
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (completed.current) return;

    pressed.current = true;
    travelled.current = 0;
    lastPoint.current = { x: event.clientX, y: event.clientY };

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
    setShaking(true);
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
    <div
      ref={overlayRef}
      className={OVERLAY_CLASS}
      role='group'
      aria-label={`Desenvolver el regalo del día ${day}`}
    >
      {revealing && (
        <>
          <span className="special-glow" />
          <span className="special-rays" />
        </>
      )}

      <div
        className={`unwrap-gift h-40 w-40 touch-none ${
          revealing ? "is-revealing" : shaking ? "is-shaking" : ""
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={() => {
          if (!pressed.current) setShaking(false);
        }}
      >
        <GiftDoorFace day={day} today={today} state="available" />
      </div>

      <div className="absolute inset-x-0 top-[calc(50%+9rem)] px-6">
        <HintTooltip>
          Mantén pulsado y arrastra sobre el regalo hasta desenvolverlo.
        </HintTooltip>
      </div>
    </div>
  );
}
