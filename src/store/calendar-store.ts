import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type CalendarStore = {
  openedDays: readonly number[];
  markOpened: (day: number) => void;
  reset: () => void;
};

export const useCalendarStore = create<CalendarStore>()(
  persist(
    (set) => ({
      openedDays: [],
      markOpened: (day) =>
        set((state) =>
          state.openedDays.includes(day)
            ? state
            : { openedDays: [...state.openedDays, day] },
        ),
      reset: () => set({ openedDays: [] }),
    }),
    { name: 'calendario-adviento' },
  ),
);
