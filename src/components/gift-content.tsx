import { useState } from 'react';
import type {
  CarouselGift,
  Gift,
  PictureGift,
  PoemGift,
  SongGift,
  TextGift,
  VideoGift,
} from '../data/gifts.ts';
import { assetUrl } from '../logic/assets.ts';
import { parseSpotifyUrl } from '../logic/spotify.ts';

function Picture({ gift }: { gift: PictureGift }) {
  return (
    <figure className='space-y-3'>
      <img
        src={assetUrl(gift.src)}
        alt={gift.alt}
        loading='eager'
        decoding='async'
        className='max-h-[55svh] w-full rounded-2xl bg-white/60 object-contain'
      />
      {gift.caption && (
        <figcaption className='text-center text-sm text-ink/70'>
          {gift.caption}
        </figcaption>
      )}
    </figure>
  );
}

const CAROUSEL_BUTTON =
  'absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/55 text-cream shadow-sm backdrop-blur-sm transition hover:bg-ink/75 focus-visible:outline-2 focus-visible:outline-gold';
const CAROUSEL_DOT = 'size-2.5 rounded-full transition';

function Carousel({ gift }: { gift: CarouselGift }) {
  const [index, setIndex] = useState(0);
  const count = gift.photos.length;
  const photo = gift.photos[index];

  if (!photo) return null;

  const move = (step: number) => setIndex((index + step + count) % count);

  return (
    <figure className='space-y-3'>
      <div className='relative'>
        <img
          src={assetUrl(photo.src)}
          alt={photo.alt}
          loading='eager'
          decoding='async'
          className='max-h-[55svh] w-full rounded-2xl bg-white/60 object-contain'
        />

        {count > 1 && (
          <>
            <button
              type='button'
              aria-label='Foto anterior'
              onClick={() => move(-1)}
              className={`${CAROUSEL_BUTTON} left-2`}
            >
              <svg viewBox='0 0 24 24' fill='none' className='size-4'>
                <path
                  d='m15 5-7 7 7 7'
                  stroke='currentColor'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </button>
            <button
              type='button'
              aria-label='Foto siguiente'
              onClick={() => move(1)}
              className={`${CAROUSEL_BUTTON} right-2`}
            >
              <svg viewBox='0 0 24 24' fill='none' className='size-4'>
                <path
                  d='m9 5 7 7-7 7'
                  stroke='currentColor'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </button>
            <p className='absolute top-3 right-3 rounded-full bg-ink/55 px-2 py-0.5 text-xs text-cream'>
              {index + 1} / {count}
            </p>
          </>
        )}
      </div>

      {photo.caption && (
        <figcaption className='text-center text-sm text-ink/70'>
          {photo.caption}
        </figcaption>
      )}

      {count > 1 && (
        <div className='flex justify-center gap-2'>
          {gift.photos.map((item, dot) => (
            <button
              key={`${dot}-${item.src}`}
              type='button'
              aria-label={`Ir a la foto ${dot + 1}`}
              aria-current={dot === index ? 'true' : undefined}
              onClick={() => setIndex(dot)}
              className={`${CAROUSEL_DOT} ${
                dot === index ? 'w-5 bg-pine' : 'bg-pine/25 hover:bg-pine/50'
              }`}
            />
          ))}
        </div>
      )}
    </figure>
  );
}

function Text({ gift }: { gift: TextGift }) {
  return (
    <div className='space-y-4 rounded-2xl bg-white/70 p-5 text-base leading-relaxed text-ink'>
      {gift.body.map((paragraph, index) => (
        <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
      ))}
      {gift.author && (
        <p className='text-right text-sm text-ink/60'>— {gift.author}</p>
      )}
    </div>
  );
}

function Video({ gift }: { gift: VideoGift }) {
  return (
    <figure className='space-y-3'>
      <video
        controls
        playsInline
        preload='metadata'
        poster={assetUrl(gift.poster)}
        className='w-full rounded-2xl bg-black/80'
      >
        <source src={assetUrl(gift.src)} />
      </video>
      {gift.caption && (
        <figcaption className='text-center text-sm text-ink/70'>
          {gift.caption}
        </figcaption>
      )}
    </figure>
  );
}

function Poem({ gift }: { gift: PoemGift }) {
  return (
    <div className='space-y-2 rounded-2xl bg-white/70 p-5 text-center text-lg leading-relaxed text-ink'>
      {gift.lines.map((line, index) => (
        <p key={`${index}-${line}`}>{line}</p>
      ))}
      {gift.author && (
        <p className='pt-2 text-sm text-ink/60'>— {gift.author}</p>
      )}
    </div>
  );
}

function Song({ gift }: { gift: SongGift }) {
  const spotify = parseSpotifyUrl(gift.url);

  return (
    <div className='space-y-3'>
      {spotify ? (
        <iframe
          title={gift.title}
          src={spotify.embedUrl}
          height={spotify.height}
          loading='lazy'
          allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
          className='w-full rounded-2xl border-0'
        />
      ) : (
        <a
          href={gift.url}
          target='_blank'
          rel='noreferrer'
          className='inline-flex rounded-full bg-pine px-5 py-2 text-sm font-semibold text-cream hover:bg-pine/90'
        >
          Abrir en Spotify
        </a>
      )}
      {gift.note && (
        <p className='text-center text-sm text-ink/70'>{gift.note}</p>
      )}
    </div>
  );
}

export function GiftContent({ gift }: { gift: Gift }) {
  switch (gift.type) {
    case 'picture':
      return <Picture gift={gift} />;
    case 'video':
      return <Video gift={gift} />;
    case 'poem':
      return <Poem gift={gift} />;
    case 'song':
      return <Song gift={gift} />;
    case 'carousel':
      return <Carousel gift={gift} />;
    case 'text':
      return <Text gift={gift} />;
  }
}
