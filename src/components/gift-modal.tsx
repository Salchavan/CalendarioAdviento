import { useEffect, useRef } from 'react';
import { findGift } from '../data/gifts.ts';
import { isSpecialDay } from '../logic/calendar.ts';
import { GiftContent } from './gift-content.tsx';

type GiftModalProps = {
  day: number;
  onClose: () => void;
};

const OVERLAY_CLASS =
  'modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-ink/35 p-4 backdrop-blur-[3px]';
const PANEL_CLASS =
  'gift-modal relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-3xl bg-cream p-5 shadow-2xl sm:p-7';
const CLOSE_CLASS =
  'absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/80 text-ink shadow-sm transition hover:bg-white';

export function GiftModal({ day, onClose }: GiftModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const gift = findGift(day);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;

    const special = isSpecialDay(day);

    void import('../logic/confetti.ts').then(({ launchConfetti }) => {
      if (cancelled) return;
      stop = launchConfetti({
        count: special ? 320 : day === 18 ? 200 : 140,
        duration: special ? 3000 : 2400,
      });
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [day]);

  if (!gift) return null;

  return (
    <div className={OVERLAY_CLASS} onClick={onClose} role='presentation'>
      <div
        role='dialog'
        aria-modal='true'
        aria-labelledby='gift-title'
        className={PANEL_CLASS}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type='button'
          aria-label='Cerrar regalo'
          onClick={onClose}
          className={CLOSE_CLASS}
        >
          <svg viewBox='0 0 24 24' fill='none' className='size-4'>
            <path
              d='m6 6 12 12M18 6 6 18'
              stroke='currentColor'
              strokeWidth='2.2'
              strokeLinecap='round'
            />
          </svg>
        </button>

        <p className='text-xs font-semibold tracking-[0.3em] text-berry uppercase'>
          Día {day}
        </p>
        <h2
          id='gift-title'
          className='mt-1 mb-4 pr-10 font-cursive text-4xl text-pine'
        >
          {gift.title}
        </h2>

        <GiftContent gift={gift} />
      </div>
    </div>
  );
}
