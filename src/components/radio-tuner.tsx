import { useEffect, useRef, useState } from 'react';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import { playConfettiSound, setRadioStaticLevel, startRadioStatic, stopRadioStatic } from '../logic/sound.ts';
import { HintTooltip } from './hint-tooltip.tsx';

const MIN_FREQUENCY = 88;
const MAX_FREQUENCY = 108;
const STEP = 0.2;
const MAX_STEP = Math.round((MAX_FREQUENCY - MIN_FREQUENCY) / STEP);
const HOLD_MS = 800;
const REVEAL_DELAY_MS = 1200;
const MIN_START_DISTANCE = 10;
const ROTATION_RANGE = 270;

function frequency(step: number): string {
  return (MIN_FREQUENCY + step * STEP).toFixed(1);
}

function clampStep(step: number): number {
  return Math.min(MAX_STEP, Math.max(0, step));
}

function randomStart(): { left: number; right: number } {
  const left = Math.floor(Math.random() * (MAX_STEP + 1));
  let right = Math.floor(Math.random() * (MAX_STEP + 1));

  while (Math.abs(right - left) < MIN_START_DISTANCE) {
    right = Math.floor(Math.random() * (MAX_STEP + 1));
  }

  return { left, right };
}

type KnobProps = {
  label: string;
  value: number;
  disabled: boolean;
  onValueChange: (value: number) => void;
  onInteract: () => void;
};

function Knob({ label, value, disabled, onValueChange, onInteract }: KnobProps) {
  const drag = useRef<{ startX: number; startValue: number } | null>(null);
  const angle = -135 + (value / MAX_STEP) * ROTATION_RANGE;

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;

    let next: number | null = null;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      next = value - 1;
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      next = value + 1;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = MAX_STEP;
    }

    if (next === null) return;

    event.preventDefault();
    onInteract();
    onValueChange(clampStep(next));
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled) return;

    onInteract();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { startX: event.clientX, startValue: value };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;

    const delta = Math.round((event.clientX - drag.current.startX) / 3);
    onValueChange(clampStep(drag.current.startValue + delta));
  };

  const handlePointerEnd = () => {
    drag.current = null;
  };

  const current = Number(frequency(value));

  return (
    <div className='flex shrink-0 flex-col items-center gap-2'>
      <div
        role='slider'
        tabIndex={disabled ? -1 : 0}
        aria-label={`Rueda ${label}`}
        aria-valuemin={MIN_FREQUENCY}
        aria-valuemax={MAX_FREQUENCY}
        aria-valuenow={current}
        aria-valuetext={`${frequency(value)} MHz`}
        aria-disabled={disabled || undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onKeyDown={handleKeyDown}
        className={`relative size-16 touch-none rounded-full bg-ink/55 p-1 shadow-[inset_0_2px_10px_rgb(0_0_0/0.55)] outline-none select-none focus-visible:ring-2 focus-visible:ring-gold max-[359px]:size-14 sm:size-20 ${
          disabled ? 'opacity-80' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        <div
          className='relative size-full rounded-full bg-gradient-to-br from-[#fff8ef] to-[#c9b891] shadow-md transition-transform duration-75'
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <span className='absolute top-1 left-1/2 h-3.5 w-1 -translate-x-1/2 rounded-full bg-pine sm:h-4' />
          <span className='absolute inset-2 rounded-full border border-pine/15' />
        </div>
      </div>
      <span className='text-[11px] font-semibold tracking-[0.25em] text-gold'>
        {label}
      </span>
    </div>
  );
}

export function RadioTuner({ onSolved }: { onSolved: () => void }) {
  const [start] = useState(randomStart);
  const [left, setLeft] = useState(start.left);
  const [right, setRight] = useState(start.right);
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState<'tuning' | 'solved'>('tuning');
  const onSolvedRef = useRef(onSolved);

  useEffect(() => {
    onSolvedRef.current = onSolved;
  }, [onSolved]);

  useEffect(() => {
    if (!started || phase === 'solved') return;

    setRadioStaticLevel(Math.min(1, Math.abs(left - right) / 30));
  }, [started, left, right, phase]);

  useEffect(() => {
    if (left !== right || phase === 'solved') return;

    const hold = window.setTimeout(() => {
      setPhase('solved');
      stopRadioStatic();
      playConfettiSound();

      void import('../logic/confetti.ts').then(({ launchConfetti }) => {
        launchConfetti({ count: 120, duration: 2000 });
      });
    }, HOLD_MS);

    return () => window.clearTimeout(hold);
  }, [left, right, phase]);

  useEffect(() => {
    if (phase !== 'solved') return;

    const timer = window.setTimeout(
      () => onSolvedRef.current(),
      REVEAL_DELAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => stopRadioStatic, []);

  const matched = left === right;
  const solved = phase === 'solved';

  const interact = () => {
    if (started) return;

    setStarted(true);
    startRadioStatic();
  };

  return (
    <div className='space-y-3'>
      <div className='rounded-3xl bg-gradient-to-b from-pine to-[#083b34] p-3 shadow-xl max-[359px]:p-2 sm:p-4'>
        <div className='flex items-center gap-2 sm:gap-3'>
          <Knob
            label='A'
            value={left}
            disabled={solved}
            onValueChange={setLeft}
            onInteract={interact}
          />

          <div
            className={`flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl border px-2 py-3 transition-colors sm:px-3 ${
              matched
                ? 'border-gold/70 bg-ink/80 shadow-[0_0_18px_rgb(212_160_23/0.35)]'
                : 'border-cream/10 bg-ink/70'
            }`}
          >
            <p className='text-[9px] tracking-[0.35em] text-cream/50 uppercase'>
              FM
            </p>
            <p className='mt-1 flex items-baseline justify-center gap-0.5 font-mono text-xs text-cream tabular-nums sm:gap-1 sm:text-lg'>
              <span>{frequency(left)}</span>
              <span className='text-gold/70'>·</span>
              <span>{frequency(right)}</span>
            </p>
            <div className='mt-2 h-1 w-full overflow-hidden rounded-full bg-cream/15'>
              {solved ? (
                <span className='block h-full w-full bg-gold' />
              ) : matched ? (
                <span className='radio-hold block h-full w-full origin-left bg-gold' />
              ) : null}
            </div>
            <p
              aria-live='polite'
              className={`mt-2 text-[10px] tracking-wide ${
                solved ? 'text-gold' : 'text-cream/60'
              }`}
            >
              {solved
                ? 'Sintonizada'
                : matched
                  ? 'Mantén la señal'
                  : 'Buscando señal'}
            </p>
          </div>

          <Knob
            label='B'
            value={right}
            disabled={solved}
            onValueChange={setRight}
            onInteract={interact}
          />
        </div>
      </div>

      <p className='text-center text-sm text-ink/70'>
        Gira las ruedas hasta que las dos frecuencias coincidan.
      </p>

      <HintTooltip>
        Las dos ruedas deben marcar el mismo número. Mantenlo 0,8 segundos sin
        moverlas.
      </HintTooltip>
    </div>
  );
}
