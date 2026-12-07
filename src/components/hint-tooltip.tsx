import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const HINT_DELAY_MS = 10_000;

/** Small help bubble that appears when a minigame is taking a while. */
export function HintTooltip({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), HINT_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      role='status'
      className='hint-tooltip relative mx-auto mt-3 max-w-sm rounded-2xl bg-pine/95 px-3 py-2 text-center text-xs leading-snug text-cream shadow-lg'
    >
      <span
        aria-hidden='true'
        className='absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-pine/95'
      />
      <span aria-hidden='true'>💡 </span>
      {children}
    </div>
  );
}
