import type { CSSProperties } from 'react'
import { BellIcon } from './bell-icon.tsx'

export type DoorState = 'locked' | 'available' | 'opened'

type GiftDoorProps = {
  day: number
  index: number
  state: DoorState
  special: boolean
  today: boolean
  onOpen: (day: number) => void
}

const PATTERNS = ['door-teal', 'door-polka', 'door-stripes'] as const

function patternClass(day: number, special: boolean): string {
  return special ? 'door-gold' : PATTERNS[day % PATTERNS.length]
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
        'gift-door door-enter group relative flex aspect-square w-full touch-manipulation items-center justify-center overflow-hidden rounded-2xl border select-none',
        patternClass(day, special),
        special ? 'border-amber-200/80' : 'border-white/40',
        today ? 'ring-2 ring-gold ring-offset-2 ring-offset-cream' : '',
        locked
          ? 'cursor-not-allowed opacity-60 saturate-50'
          : 'cursor-pointer hover:-translate-y-0.5 active:translate-y-px',
      ].join(' ')}
    >
      {special && <span aria-hidden="true" className="door-shimmer" />}

      <span className="absolute top-2 left-2 flex size-7 items-center justify-center rounded-full bg-white text-xs font-bold text-ink shadow-sm sm:size-8 sm:text-sm">
        {day}
      </span>

      <BellIcon className="bell h-10 w-10 text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)] sm:h-12 sm:w-12" />

      {locked && (
        <span aria-hidden="true" className="absolute right-2 bottom-2 text-white/90">
          <svg viewBox="0 0 24 24" fill="none" className="size-4 sm:size-5">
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
          className="absolute right-2 bottom-2 flex size-5 items-center justify-center rounded-full bg-white text-pine shadow-sm sm:size-6"
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-3.5 sm:size-4">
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
