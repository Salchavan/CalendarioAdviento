import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type CalendarStore = {
  openedDays: readonly number[];
  solvedDays: readonly number[];
  markOpened: (day: number) => void;
  markSolved: (day: number) => void;
  reset: () => void;
};

export const useCalendarStore = create<CalendarStore>()(
  persist(
    (set) => ({
      openedDays: [],
      solvedDays: [],
      markOpened: (day) =>
        set((state) =>
          state.openedDays.includes(day)
            ? state
            : { openedDays: [...state.openedDays, day] },
        ),
      markSolved: (day) =>
        set((state) =>
          state.solvedDays.includes(day)
            ? state
            : { solvedDays: [...state.solvedDays, day] },
        ),
      reset: () => set({ openedDays: [], solvedDays: [] }),
    }),
    { name: 'calendario-adviento' },
  ),
);
