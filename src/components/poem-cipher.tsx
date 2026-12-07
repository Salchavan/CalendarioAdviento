import { useEffect, useMemo, useRef, useState } from 'react';
import { MAX_SHIFT, encryptPoem, poemShift, shiftText } from '../logic/caesar.ts';
import { HintTooltip } from './hint-tooltip.tsx';

type PoemCipherProps = {
  day: number;
  lines: readonly string[];
  onSolved: () => void;
};

const HOLD_MS = 800;

export function PoemCipher({ day, lines, onSolved }: PoemCipherProps) {
  const [value, setValue] = useState(0);
  const onSolvedRef = useRef(onSolved);
  const shift = poemShift(day);
  const text = useMemo(() => lines.join('\n'), [lines]);
  const cipher = useMemo(() => encryptPoem(text, day), [text, day]);
  const shown = useMemo(
    () => (value === 0 ? cipher : shiftText(cipher, -value)),
    [cipher, value],
  );

  useEffect(() => {
    onSolvedRef.current = onSolved;
  }, [onSolved]);

  useEffect(() => {
    if (value !== shift) return;

    const timer = window.setTimeout(() => onSolvedRef.current(), HOLD_MS);

    return () => window.clearTimeout(timer);
  }, [value, shift]);

  return (
    <div className='space-y-3'>
      <p className='text-center text-sm text-ink/70'>
        Mueve la barra hasta que el poema se entienda.
      </p>

      <div className='flex items-center gap-3 rounded-2xl bg-white/70 p-4'>
        <p className='min-w-0 flex-1 whitespace-pre-line text-center text-base leading-relaxed break-words text-ink'>
          {shown}
        </p>

        <div className='flex shrink-0 flex-col items-center gap-2'>
          <output
            aria-live='off'
            className='rounded-full bg-pine px-2.5 py-0.5 text-xs font-semibold text-cream tabular-nums'
          >
            {value}
          </output>
          <input
            type='range'
            min={0}
            max={MAX_SHIFT}
            step={1}
            value={value}
            onChange={(event) => setValue(Number(event.target.value))}
            aria-label='Desplazamiento del cifrado'
            aria-valuetext={`Desplazamiento ${value}`}
            className='h-56 w-6 cursor-pointer accent-pine sm:h-64 [direction:rtl] [writing-mode:vertical-lr]'
          />
          <span className='text-[10px] text-ink/50'>0–{MAX_SHIFT}</span>
        </div>
      </div>

      <HintTooltip>
        Sube el número poco a poco: las letras van cambiando hasta formar palabras
        con sentido. Mantenlo 0,8 segundos cuando lo encuentres.
      </HintTooltip>
    </div>
  );
}
