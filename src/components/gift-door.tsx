import type { CSSProperties } from 'react';
import { isSpecialDay } from '../logic/calendar.ts';
import { type DoorPattern, patternForDay } from '../logic/patterns.ts';
import { BellIcon } from './bell-icon.tsx';
import { BowIcon } from './bow-icon.tsx';
import { ScratchCover } from './scratch-cover.tsx';

export type DoorState = 'locked' | 'available' | 'opened';
export type SpecialDay = 24 | 31;

export type GiftDoorProps = {
  day: number;
  index: number;
  state: DoorState;
  today: boolean;
  onOpen: (day: number) => void;
};

/*
 * All door styling lives here: grid placement, pattern, states and badges.
 * Day 24 grows two rows on desktop; day 31 becomes a wide banner once there
 * are three or more columns. Both keep an intrinsic square on phones so the
 * grid row never collapses when a special day is the last item.
 */
const DAY_24_LAYOUT =
  'col-span-1 row-span-1 aspect-square lg:row-start-4 lg:col-start-6 lg:row-span-2';
const DAY_31_LAYOUT =
  'col-span-2 row-span-2 aspect-square sm:col-span-3 sm:row-span-1 sm:aspect-auto sm:min-h-40 md:col-start-3 md:col-span-2 lg:col-start-2 lg:col-span-5 lg:min-h-0';

const SPECIAL_LAYOUT: Record<SpecialDay, string> = {
  24: DAY_24_LAYOUT,
  31: DAY_31_LAYOUT,
};

const DOOR_BASE =
  'gift-door door-enter group relative flex h-full w-full touch-manipulation items-center justify-center rounded-2xl border select-none transition duration-200 ease-in-out';
const DOOR_ACTIVE =
  'cursor-pointer hover:scale-110 active:-translate-y-2 active:scale-115';
const DOOR_LOCKED = 'cursor-not-allowed opacity-60 saturate-50';
const DOOR_TODAY = 'outline outline-4 outline-gold outline-offset-2';
const DOOR_SPECIAL = 'door-gold';
const DOOR_HEART = 'door-hearts';
const DOOR_HEART_OUTLINE =
  'outline outline-4 outline-passion outline-offset-2';
const HEART_DAY = 18;

const BOW_CLASS =
  'pointer-events-none absolute -top-3 left-1/2 z-10 w-8 -translate-x-1/2 drop-shadow-sm sm:w-9';
const LID_CLASS =
  'door-lid pointer-events-none absolute inset-x-2 top-0 z-[5] h-[34%] rounded-xl border shadow-lg';
const LID_BOW_CLASS =
  'absolute -top-2 left-1/2 w-8 -translate-x-1/2 drop-shadow-sm sm:w-9';
const OPENED_SHADOW =
  'pointer-events-none absolute inset-x-2 top-[18%] z-[4] h-[12%] rounded-b-xl bg-gradient-to-b from-ink/25 to-transparent';
const BOW_COLORS: Record<DoorPattern, string> = {
  'door-polka': 'text-candy',
  'door-stripes': 'text-berry',
  'door-teal': 'text-teal',
};

const SHIMMER_CLIP =
  'pointer-events-none absolute inset-0 overflow-hidden rounded-2xl';

const NUMBER_BADGE_BASE =
  'absolute top-2 left-2 z-10 flex items-center justify-center rounded-full bg-white font-bold text-ink shadow-sm';
const NUMBER_BADGE_NORMAL = `${NUMBER_BADGE_BASE} size-7 text-xs sm:size-8 sm:text-sm`;
const NUMBER_BADGE_SPECIAL = `${NUMBER_BADGE_BASE} size-8 text-sm lg:size-10 lg:text-base`;

const BELL_BASE = 'bell text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)]';
const BELL_NORMAL = `${BELL_BASE} h-10 w-10 sm:h-12 sm:w-12`;
const BELL_SPECIAL = `${BELL_BASE} h-14 w-14 lg:h-24 lg:w-24`;

const CORNER_LOCK = 'absolute right-2 bottom-2 text-white/90';
const CORNER_OPENED =
  'absolute right-2 bottom-2 flex items-center justify-center rounded-full bg-white text-pine shadow-sm';

function labelFor(day: number, state: DoorState, special: boolean): string {
  const kind = special ? 'Regalo especial' : 'Regalo';

  if (state === 'locked') return `${kind} del día ${day}, todavía cerrado`;
  if (state === 'opened')
    return `Volver a abrir el ${kind.toLowerCase()} del día ${day}`;

  return `Abrir el ${kind.toLowerCase()} del día ${day}`;
}

export function GiftDoor({ day, index, state, today, onOpen }: GiftDoorProps) {
  const locked = state === 'locked';
  const opened = state === 'opened';
  const special = isSpecialDay(day);
  const heart = day === HEART_DAY;
  const pattern = patternForDay(day);
  const needsScratch = state === 'available';
  const bodyPattern = special ? DOOR_SPECIAL : heart ? DOOR_HEART : pattern;
  const bodyBorder = special
    ? 'border-amber-200/80'
    : heart
      ? 'border-rose-200/70'
      : 'border-white/40';
  const bowColor = special
    ? 'text-gold'
    : heart
      ? 'text-beet'
      : BOW_COLORS[pattern];

  return (
    <button
      type='button'
      disabled={locked}
      aria-label={labelFor(day, state, special)}
      onClick={(event) => {
        // A plain tap on an unscratched door must not open it; keyboard
        // activation (detail 0) stays available for accessibility.
        if (needsScratch && event.detail > 0) return;
        onOpen(day);
      }}
      style={{ '--door-index': index } as CSSProperties}
      className={[
        DOOR_BASE,
        special ? SPECIAL_LAYOUT[day as SpecialDay] : 'aspect-square',
        bodyPattern,
        bodyBorder,
        heart ? DOOR_HEART_OUTLINE : today ? DOOR_TODAY : '',
        locked ? DOOR_LOCKED : DOOR_ACTIVE,
      ].join(' ')}
    >
      {opened ? (
        <>
          <span aria-hidden='true' className={OPENED_SHADOW} />
          <span
            aria-hidden='true'
            className={[LID_CLASS, bodyPattern, bodyBorder].join(' ')}
          >
            <BowIcon className={`${LID_BOW_CLASS} ${bowColor}`} />
          </span>
        </>
      ) : (
        <BowIcon className={`${BOW_CLASS} ${bowColor}`} />
      )}

      {special && (
        <span aria-hidden='true' className={SHIMMER_CLIP}>
          <span className='door-shimmer' />
        </span>
      )}

      <span className={special ? NUMBER_BADGE_SPECIAL : NUMBER_BADGE_NORMAL}>
        {day}
      </span>

      <BellIcon className={special ? BELL_SPECIAL : BELL_NORMAL} />

      {locked && (
        <span aria-hidden='true' className={CORNER_LOCK}>
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className={special ? 'size-5 lg:size-7' : 'size-4 sm:size-5'}
          >
            <rect
              x='4.5'
              y='10.5'
              width='15'
              height='10'
              rx='2'
              stroke='currentColor'
              strokeWidth='2'
            />
            <path
              d='M8 10.5V7a4 4 0 0 1 8 0v3.5'
              stroke='currentColor'
              strokeWidth='2'
            />
          </svg>
        </span>
      )}

      {state === 'opened' && (
        <span
          aria-hidden='true'
          className={[
            CORNER_OPENED,
            special ? 'size-6 lg:size-8' : 'size-5 sm:size-6',
          ].join(' ')}
        >
          <svg
            viewBox='0 0 24 24'
            fill='none'
            className={special ? 'size-4 lg:size-5' : 'size-3.5 sm:size-4'}
          >
            <path
              d='m5 12.5 4 4L19 7'
              stroke='currentColor'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </span>
      )}

      {needsScratch && (
        <ScratchCover
          onComplete={() => {
            onOpen(day);
          }}
        />
      )}
    </button>
  );
}
