import { useState } from 'react';
import { CalendarGrid } from './components/calendar-grid.tsx';
import { GiftModal } from './components/gift-modal.tsx';
import { useGiftStore } from './logic/gift-store.ts';

function App() {
  const [now] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const markOpened = useGiftStore((state) => state.markOpened);

  function openGift(day: number) {
    markOpened(day);
    setSelectedDay(day);
  }

  return (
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
        <p className='mt-4 text-sm text-ink/60'>
          Un regalo por día. Se abre el que ya haya llegado.
        </p>
      </header>

      <CalendarGrid now={now} onOpen={openGift} />

      <GiftModal day={selectedDay} onClose={() => setSelectedDay(null)} />
    </main>
  );
}

export default App;
