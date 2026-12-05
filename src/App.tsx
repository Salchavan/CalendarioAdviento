function App() {
  return (
    <main className='mx-auto flex min-h-svh w-full max-w-5xl flex-col items-center px-4 py-12 sm:py-16'>
      <header className='text-center'>
        <p className='text-xs font-semibold tracking-[0.35em] text-berry uppercase'>
          Diciembre 2026
        </p>
        <p className='mt-1 text-base text-ink/70'>Calendario Adviento</p>
        <h1 className='mt-3 text-4xl font-bold tracking-tight text-pine sm:text-5xl'>
          Para{' '}
          <span className='font-cursive text-4xl text-berry sm:text-5xl'>
            Maia
          </span>{' '}
          💝
        </h1>
        <p className='mt-1 text-base text-ink/70'>
          De parte de tu amor{' '}
          <span className='font-cursive text-2xl text-pine sm:text-3xl'>
            Salvador
          </span>
        </p>
      </header>

      <section
        aria-label='Calendario'
        className='mt-12 w-full rounded-3xl border border-pine/15 bg-white/60 p-6 text-center text-sm text-ink/60 sm:mt-16'
      >
        31 regalos, uno por día.
      </section>
    </main>
  );
}

export default App;
