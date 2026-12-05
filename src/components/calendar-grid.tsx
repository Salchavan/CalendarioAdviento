import {
  CALENDAR_DAYS,
  isOpenable,
  isToday,
} from '../logic/calendar.ts';
import { useCalendarStore } from '../store/calendar-store.ts';
import { GiftDoor } from './gift-door.tsx';

type CalendarGridProps = {
  now: Date;
  onOpen: (day: number) => void;
};

const PANEL_CLASS =
  'mt-10 w-full rounded-[2rem] border border-pine/10 bg-white/60 p-4 shadow-sm sm:mt-14 sm:p-6';
const GRID_CLASS =
  'grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-7 md:grid-cols-4 lg:grid-cols-6';

export function CalendarGrid({ now, onOpen }: CalendarGridProps) {
  const openedDays = useCalendarStore((state) => state.openedDays);

  return (
    <section aria-labelledby='calendario-title' className={PANEL_CLASS}>
      <h2 id='calendario-title' className='sr-only'>
        Puertas del calendario
      </h2>

      <div className={GRID_CLASS}>
        {Array.from({ length: CALENDAR_DAYS }, (_, index) => index + 1).map(
          (day) => {
            const opened = openedDays.includes(day);
            const state = opened
              ? 'opened'
              : isOpenable(day, now)
                ? 'available'
                : 'locked';

            return (
              <GiftDoor
                key={day}
                day={day}
                index={day - 1}
                state={state}
                today={isToday(day, now)}
                onOpen={onOpen}
              />
            );
          },
        )}
      </div>
    </section>
  );
}
