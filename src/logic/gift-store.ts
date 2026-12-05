import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type GiftStore = {
  openedDays: number[];
  markOpened: (day: number) => void;
};

export const useGiftStore = create<GiftStore>()(
  persist(
    (set) => ({
      openedDays: [],
      markOpened: (day) =>
        set((state) =>
          state.openedDays.includes(day)
            ? state
            : { openedDays: [...state.openedDays, day] },
        ),
    }),
    {
      name: 'calendario-adviento:opened',
      partialize: (state) => ({ openedDays: state.openedDays }),
    },
  ),
);
