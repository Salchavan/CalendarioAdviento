import type {
  Gift,
  PictureGift,
  PoemGift,
  SongGift,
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
  }
}
