import { useEffect, useRef, useState } from 'react';
import {
  findGift,
  type Gift,
  type PictureGift,
  type PoemGift,
  type SongGift,
  type VideoGift,
} from '../data/gifts.ts';
import { assetUrl } from '../logic/assets.ts';
import { parseSpotifyUrl } from '../logic/spotify.ts';

type GiftModalProps = {
  day: number | null;
  onClose: () => void;
};

const DIALOG_CLASS =
  'm-auto max-h-[90svh] w-[min(92vw,42rem)] overflow-y-auto rounded-3xl border border-pine/10 bg-cream p-0 text-ink shadow-2xl';
const CLOSE_CLASS =
  'flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-sm transition hover:bg-white/80';
const CAPTION_CLASS = 'mt-3 text-sm text-ink/70 italic';
const NOTE_CLASS = 'mt-4 text-sm text-ink/60';

function CloseIcon() {
  return (
    <svg viewBox='0 0 24 24' fill='none' aria-hidden='true' className='size-4'>
      <path
        d='m6 6 12 12M18 6 6 18'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
    </svg>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className='flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-candy/20 via-cream to-gold/40 p-6 text-center'>
      <svg
        viewBox='0 0 24 24'
        fill='none'
        aria-hidden='true'
        className='size-10 text-berry'
      >
        <path
          d='M4 9.5h16V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5ZM3 6.5h18v3H3v-3Z'
          stroke='currentColor'
          strokeWidth='1.8'
          strokeLinejoin='round'
        />
        <path
          d='M12 6.5V21M12 6.5C9 6.5 7 5 7 3.5S9 1 10.5 2 12 6.5 12 6.5Zm0 0C15 6.5 17 5 17 3.5S15 1 13.5 2 12 6.5 12 6.5Z'
          stroke='currentColor'
          strokeWidth='1.8'
          strokeLinejoin='round'
        />
      </svg>
      <p className='mt-3 text-sm font-semibold text-pine'>{title}</p>
      <p className='mt-1 text-xs text-ink/60'>
        Aquí va la foto o el vídeo del día.
      </p>
    </div>
  );
}

function PictureGiftContent({ gift }: { gift: PictureGift }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <Placeholder title={gift.title} />;

  return (
    <figure>
      <img
        src={assetUrl(gift.src)}
        alt={gift.alt}
        loading='lazy'
        onError={() => setFailed(true)}
        className='w-full rounded-2xl bg-white object-cover shadow-sm'
      />
      {gift.caption && <figcaption className={CAPTION_CLASS}>{gift.caption}</figcaption>}
    </figure>
  );
}

function VideoGiftContent({ gift }: { gift: VideoGift }) {
  return (
    <figure>
      <video
        controls
        playsInline
        preload='metadata'
        poster={assetUrl(gift.poster)}
        src={assetUrl(gift.src)}
        className='w-full rounded-2xl bg-ink shadow-sm'
      />
      {gift.caption && <figcaption className={CAPTION_CLASS}>{gift.caption}</figcaption>}
    </figure>
  );
}

function PoemGiftContent({ gift }: { gift: PoemGift }) {
  return (
    <div className='rounded-2xl bg-white/70 p-6 shadow-inner'>
      <p className='font-serif text-lg leading-8 text-ink italic'>
        {gift.lines.map((line, index) => (
          <span key={`${index}-${line}`} className='block'>
            {line}
          </span>
        ))}
      </p>
      {gift.author && (
        <p className='mt-4 text-right text-sm text-ink/60'>— {gift.author}</p>
      )}
    </div>
  );
}

function SongGiftContent({ gift }: { gift: SongGift }) {
  const spotify = parseSpotifyUrl(gift.url);

  if (!spotify) {
    return (
      <a
        href={gift.url}
        target='_blank'
        rel='noreferrer'
        className='inline-flex rounded-full bg-pine px-5 py-3 text-sm font-semibold text-cream'
      >
        Abrir la canción en Spotify
      </a>
    );
  }

  return (
    <div>
      <iframe
        title={`Spotify: ${gift.title}`}
        src={spotify.embedUrl}
        height={spotify.height}
        loading='lazy'
        allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
        className='w-full rounded-2xl border-0'
      />
      {gift.note && <p className={NOTE_CLASS}>{gift.note}</p>}
    </div>
  );
}

function GiftContent({ gift }: { gift: Gift }) {
  switch (gift.type) {
    case 'picture':
      return <PictureGiftContent key={gift.day} gift={gift} />;
    case 'video':
      return <VideoGiftContent key={gift.day} gift={gift} />;
    case 'poem':
      return <PoemGiftContent key={gift.day} gift={gift} />;
    case 'song':
      return <SongGiftContent key={gift.day} gift={gift} />;
  }
}

export function GiftModal({ day, onClose }: GiftModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gift = day === null ? undefined : findGift(day);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (day === null) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
  }, [day]);

  useEffect(() => {
    if (day === null) return;

    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [day]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget && event.button === 0) {
          dialogRef.current?.close();
        }
      }}
      className={DIALOG_CLASS}
    >
      {gift && (
        <article>
          <header className='flex items-start justify-between gap-4 p-5 pb-0 sm:p-7 sm:pb-0'>
            <div>
              <p className='text-xs font-semibold tracking-[0.3em] text-berry uppercase'>
                Día {gift.day}
              </p>
              <h2 className='mt-1 text-2xl font-bold text-pine sm:text-3xl'>
                {gift.title}
              </h2>
            </div>
            <button
              type='button'
              aria-label='Cerrar regalo'
              onClick={() => dialogRef.current?.close()}
              className={CLOSE_CLASS}
            >
              <CloseIcon />
            </button>
          </header>

          <div className='p-5 sm:p-7'>
            <GiftContent gift={gift} />
          </div>
        </article>
      )}
    </dialog>
  );
}
