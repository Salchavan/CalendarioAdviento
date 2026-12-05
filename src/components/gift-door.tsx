import type { CSSProperties } from 'react'
import { patternForDay } from '../lib/patterns.ts'
import { BellIcon } from './bell-icon.tsx'

export type DoorState = 'locked' | 'available' | 'opened'

export type GiftDoorProps = {
  day: number
  index: number
  state: DoorState
  special: boolean
  today: boolean
  onOpen: (day: number) => void
  className?: string
}

function labelFor(day: number, state: DoorState, special: boolean): string {
  const kind = special ? 'Regalo especial' : 'Regalo'

  if (state === 'locked') return `${kind} del día ${day}, todavía cerrado`
  if (state === 'opened') return `Volver a abrir el ${kind.toLowerCase()} del día ${day}`

  return `Abrir el ${kind.toLowerCase()} del día ${day}`
}

export function GiftDoor({
  day,
  index,
  state,
  special,
  today,
  onOpen,
  className = '',
}: GiftDoorProps) {
  const locked = state === 'locked'

  return (
    <button
      type="button"
      disabled={locked}
      aria-label={labelFor(day, state, special)}
      onClick={() => onOpen(day)}
      style={{ '--door-index': index } as CSSProperties}
      className={[
        'gift-door door-enter group relative flex w-full touch-manipulation items-center justify-center overflow-hidden rounded-2xl border select-none',
        special ? '' : 'aspect-square',
        special ? 'door-gold' : patternForDay(day),
        special ? 'border-amber-200/80' : 'border-white/40',
        today ? 'ring-2 ring-gold ring-offset-2 ring-offset-cream' : '',
        locked
          ? 'cursor-not-allowed opacity-60 saturate-50'
          : 'cursor-pointer hover:-translate-y-0.5 active:translate-y-px',
        className,
      ].join(' ')}
    >
      {special && <span aria-hidden="true" className="door-shimmer" />}

      <span
        className={[
          'absolute top-2 left-2 flex items-center justify-center rounded-full bg-white font-bold text-ink shadow-sm',
          special
            ? 'size-8 text-sm sm:size-8 sm:text-sm lg:size-10 lg:text-base'
            : 'size-7 text-xs sm:size-8 sm:text-sm',
        ].join(' ')}
      >
        {day}
      </span>

      <BellIcon
        className={[
          'bell text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)]',
          special ? 'h-14 w-14 lg:h-24 lg:w-24' : 'h-10 w-10 sm:h-12 sm:w-12',
        ].join(' ')}
      />

      {locked && (
        <span aria-hidden="true" className="absolute right-2 bottom-2 text-white/90">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={special ? 'size-5 lg:size-7' : 'size-4 sm:size-5'}
          >
            <rect
              x="4.5"
              y="10.5"
              width="15"
              height="10"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M8 10.5V7a4 4 0 0 1 8 0v3.5"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </span>
      )}

      {state === 'opened' && (
        <span
          aria-hidden="true"
          className={[
            'absolute right-2 bottom-2 flex items-center justify-center rounded-full bg-white text-pine shadow-sm',
            special ? 'size-6 lg:size-8' : 'size-5 sm:size-6',
          ].join(' ')}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={special ? 'size-4 lg:size-5' : 'size-3.5 sm:size-4'}
          >
            <path
              d="m5 12.5 4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </button>
  )
}
