import {
  CALENDAR_DAYS,
  CALENDAR_YEAR,
  isOpenable,
  isSpecialDay,
} from '../lib/calendar.ts'
import { GiftDoor } from './gift-door.tsx'

type CalendarGridProps = {
  now: Date
  onOpen: (day: number) => void
}

function isToday(day: number, now: Date): boolean {
  return (
    now.getFullYear() === CALENDAR_YEAR &&
    now.getMonth() === 11 &&
    now.getDate() === day
  )
}

export function CalendarGrid({ now, onOpen }: CalendarGridProps) {
  return (
    <section
      aria-labelledby="calendario-title"
      className="mt-10 w-full rounded-[2rem] border border-pine/10 bg-white/60 p-4 shadow-sm sm:mt-14 sm:p-6"
    >
      <h2 id="calendario-title" className="sr-only">
        Puertas del calendario
      </h2>

      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: CALENDAR_DAYS }, (_, index) => index + 1).map(
          (day) => (
            <li key={day}>
              <GiftDoor
                day={day}
                index={day - 1}
                state={isOpenable(day, now) ? 'available' : 'locked'}
                special={isSpecialDay(day)}
                today={isToday(day, now)}
                onOpen={onOpen}
              />
            </li>
          ),
        )}
      </ol>
    </section>
  )
}
