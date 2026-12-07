import { useEffect, useState } from 'react';
import { CalendarGrid } from './components/calendar-grid.tsx';
import { GiftModal } from './components/gift-modal.tsx';
import { LoadingScreen } from './components/loading-screen.tsx';
import { UnwrapOverlay } from './components/unwrap-overlay.tsx';
import { CALENDAR_DAYS, isSpecialDay, isToday } from './logic/calendar.ts';
import { preloadGift } from './logic/preload.ts';
import { useCalendarStore } from './store/calendar-store.ts';

function App() {
  const [now] = useState(() => new Date());
  const [ready, setReady] = useState(false);
  const [unwrapping, setUnwrapping] = useState<number | null>(null);
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const openedDays = useCalendarStore((state) => state.openedDays);
  const markOpened = useCalendarStore((state) => state.markOpened);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      for (let day = 1; day <= CALENDAR_DAYS; day += 1) {
        await preloadGift(day);
        if (!cancelled && day === 1) setReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleOpen = (day: number) => {
    if (openedDays.includes(day)) {
      setActiveDay(day);
      return;
    }

    setUnwrapping(day);
    void preloadGift(day);
  };

  const finishUnwrap = (day: number) => {
    markOpened(day);
    setUnwrapping(null);
    setActiveDay(day);
  };

  if (!ready) return <LoadingScreen />;

  return (
    <>
      <main className='mx-auto flex min-h-svh w-full max-w-5xl flex-col items-center px-4 py-12 sm:py-16'>
        <header className='text-center'>
          <p className='text-xs font-semibold tracking-[0.35em] text-berry uppercase'>
            Diciembre 2026
          </p>
          <h1 className='mt-3 text-4xl font-bold tracking-tight text-pine sm:text-5xl'>
            Calendario Adviento
          </h1>
          <p className='mt-5 text-2xl text-ink sm:text-3xl'>
            Para{' '}
            <span className='font-cursive text-4xl text-berry sm:text-5xl'>
              Maia
            </span>{' '}
            💝
          </p>
          <p className='mt-1 text-base text-ink/70'>
            De parte de tu amor{' '}
            <span className='font-cursive text-2xl text-pine sm:text-3xl'>
              Salvador
            </span>
          </p>
          <p className='mt-4 text-sm text-ink/70'>
            Un regalo por día. Se abre el que ya haya llegado.
          </p>
        </header>

        <CalendarGrid now={now} onOpen={handleOpen} />
      </main>

      {unwrapping !== null && (
        <UnwrapOverlay
          day={unwrapping}
          today={isToday(unwrapping, now)}
          special={isSpecialDay(unwrapping)}
          onDone={() => finishUnwrap(unwrapping)}
        />
      )}

      {activeDay !== null && (
        <GiftModal day={activeDay} onClose={() => setActiveDay(null)} />
      )}
    </>
  );
}

export default App;
