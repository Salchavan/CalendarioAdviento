const TILE =
  'aspect-square animate-pulse rounded-2xl bg-white/80 motion-reduce:animate-none';

/** Skeleton shown until the first gift is ready. */
export function LoadingScreen() {
  return (
    <main
      aria-busy='true'
      className='mx-auto flex min-h-svh w-full max-w-5xl flex-col items-center px-4 py-12 sm:py-16'
    >
      <header className='w-full text-center'>
        <p role='status' className='sr-only'>
          Cargando calendario…
        </p>
        <div className='mx-auto h-3 w-36 animate-pulse rounded-full bg-pine/10 motion-reduce:animate-none' />
        <div className='mx-auto mt-4 h-10 w-72 max-w-full animate-pulse rounded-2xl bg-pine/10 motion-reduce:animate-none sm:h-12' />
        <div className='mx-auto mt-6 h-7 w-48 animate-pulse rounded-full bg-pine/10 motion-reduce:animate-none' />
        <div className='mx-auto mt-3 h-4 w-64 max-w-full animate-pulse rounded-full bg-pine/10 motion-reduce:animate-none' />
      </header>

      <section className='mt-10 w-full rounded-[2rem] border border-pine/10 bg-white/60 p-4 shadow-sm sm:mt-14 sm:p-6'>
        <div
          aria-hidden='true'
          className='grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-7 md:grid-cols-4 lg:grid-cols-6'
        >
          {Array.from({ length: 31 }, (_, index) => (
            <div key={index} className={TILE} />
          ))}
        </div>
      </section>
    </main>
  );
}
