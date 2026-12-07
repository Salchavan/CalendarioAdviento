import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { findGift } from '../data/gifts.ts';
import { assetUrl } from '../logic/assets.ts';
import { isSpecialDay } from '../logic/calendar.ts';
import { useCalendarStore } from '../store/calendar-store.ts';
import { GiftContent } from './gift-content.tsx';
import { PhotoPuzzle } from './photo-puzzle.tsx';
import { PoemCipher } from './poem-cipher.tsx';
import { RadioTuner } from './radio-tuner.tsx';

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
const REPLAY_CLASS =
  'mt-4 w-full rounded-full border border-pine/20 bg-white/70 px-4 py-2 text-sm font-semibold text-pine transition hover:bg-white';
const OUTSIDE_ARROW =
  'absolute top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-pine shadow-lg transition hover:bg-white focus-visible:outline-2 focus-visible:outline-gold sm:flex';
const CLOSE_MS = 180;
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

export function GiftModal({ day, onClose }: GiftModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const dayRef = useRef(day);
  const [closing, setClosing] = useState(false);
  const [replaying, setReplaying] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const gift = findGift(day);
  const solvedDays = useCalendarStore((state) => state.solvedDays);
  const markSolved = useCalendarStore((state) => state.markSolved);
  const solved = solvedDays.includes(day);

  const requestClose = useCallback(() => {
    if (closing) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }

    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, CLOSE_MS);
  }, [closing, onClose]);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const handlePhotoSolved = () => {
    markSolved(day);
    setReplaying(false);

    void import('../logic/confetti.ts').then(({ launchConfetti }) => {
      launchConfetti({ count: 120, duration: 2000 });
    });
  };

  const handleSongSolved = () => {
    markSolved(day);
    setReplaying(false);
  };

  const handlePoemSolved = () => {
    markSolved(day);
    setReplaying(false);

    void import('../logic/confetti.ts').then(({ launchConfetti }) => {
      launchConfetti({ count: 120, duration: 2000 });
    });
  };

  useEffect(() => {
    const currentDay = dayRef.current;
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const main = document.querySelector('main');
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    main?.setAttribute('inert', '');
    main?.setAttribute('aria-hidden', 'true');
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute('inert');
      main?.removeAttribute('aria-hidden');

      const fallback = document.querySelector<HTMLElement>(
        `main button[aria-label$="día ${currentDay}"]`,
      );
      (triggerRef.current ?? fallback)?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose();
    };

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [requestClose]);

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

  const carousel = gift.type === 'carousel' ? gift : null;
  const carouselCount = carousel?.photos.length ?? 0;
  const showPuzzle = gift.type === 'picture' && (!solved || replaying);
  const showRadio = gift.type === 'song' && (!solved || replaying);
  const showPoem = gift.type === 'poem' && (!solved || replaying);
  const moveCarousel = (step: number) => {
    if (carouselCount < 2) return;
    setCarouselIndex(
      (current) => (current + step + carouselCount) % carouselCount,
    );
  };

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;

    const container = dialogRef.current;
    if (!container) return;

    const focusables = Array.from(
      container.querySelectorAll<HTMLElement>(FOCUSABLE),
    ).filter((element) => element.getClientRects().length > 0);

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;

    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !container.contains(active)) {
        event.preventDefault();
        last.focus();
      }
      return;
    }

    if (active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className={`${OVERLAY_CLASS}${closing ? ' is-closing' : ''}`}
      onClick={requestClose}
      role='presentation'
    >
      <div
        ref={dialogRef}
        role='dialog'
        aria-modal='true'
        aria-labelledby='gift-title'
        className={`modal-dialog relative w-full max-w-lg${closing ? ' is-closing' : ''}`}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={trapFocus}
      >
        <div className={`${PANEL_CLASS}${closing ? ' is-closing' : ''}`}>
        <button
          ref={closeRef}
          type='button'
          aria-label='Cerrar regalo'
          onClick={requestClose}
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

        {showPuzzle ? (
          <PhotoPuzzle
            src={assetUrl(gift.src)}
            alt={gift.alt}
            onSolved={handlePhotoSolved}
          />
        ) : showRadio ? (
          <RadioTuner onSolved={handleSongSolved} />
        ) : showPoem ? (
          <PoemCipher
            day={day}
            lines={gift.lines}
            onSolved={handlePoemSolved}
          />
        ) : (
          <>
            <GiftContent
              gift={gift}
              carouselIndex={carouselIndex}
              onCarouselChange={setCarouselIndex}
            />

            {(gift.type === 'picture' ||
              gift.type === 'song' ||
              gift.type === 'poem') &&
              solved && (
                <button
                  type='button'
                  onClick={() => setReplaying(true)}
                  className={REPLAY_CLASS}
                >
                  {gift.type === 'song'
                    ? 'Sintonizar de nuevo'
                    : gift.type === 'poem'
                      ? 'Descifrar de nuevo'
                      : 'Armar de nuevo'}
                </button>
              )}
          </>
        )}
        </div>

        {carousel && carouselCount > 1 && (
          <>
            <button
              type='button'
              aria-label='Foto anterior'
              onClick={(event) => {
                event.stopPropagation();
                moveCarousel(-1);
              }}
              className={`${OUTSIDE_ARROW} -left-12`}
            >
              <svg viewBox='0 0 24 24' fill='none' className='size-5'>
                <path
                  d='m15 5-7 7 7 7'
                  stroke='currentColor'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </button>
            <button
              type='button'
              aria-label='Foto siguiente'
              onClick={(event) => {
                event.stopPropagation();
                moveCarousel(1);
              }}
              className={`${OUTSIDE_ARROW} -right-12`}
            >
              <svg viewBox='0 0 24 24' fill='none' className='size-5'>
                <path
                  d='m9 5 7 7-7 7'
                  stroke='currentColor'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
