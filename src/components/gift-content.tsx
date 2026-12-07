import { useRef, useState, useEffect } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type {
  CarouselGift,
  Gift,
  PictureGift,
  PoemGift,
  SongGift,
  TextGift,
  VideoGift,
} from "../data/gifts.ts";
import { assetUrl } from "../logic/assets.ts";
import { parseSpotifyUrl } from "../logic/spotify.ts";

function Picture({ gift }: { gift: PictureGift }) {
  return (
    <figure className="space-y-3">
      {gift.caption && (
        <figcaption className="text-center text-sm text-ink/90">
          {gift.caption}
        </figcaption>
      )}
      <img
        src={assetUrl(gift.src)}
        alt={gift.alt}
        loading="eager"
        decoding="async"
        className="max-h-[55svh] w-full rounded-2xl bg-white/60 object-contain"
      />
    </figure>
  );
}

const CAROUSEL_BUTTON =
  "absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/55 text-cream shadow-sm backdrop-blur-sm transition hover:bg-ink/75 focus-visible:outline-2 focus-visible:outline-gold";
const CAROUSEL_DOT = "flex size-6 items-center justify-center rounded-full transition";
const SWIPE_THRESHOLD = 40;

type CarouselProps = {
  gift: CarouselGift;
  index: number;
  onIndexChange: (index: number) => void;
};

function Carousel({ gift, index, onIndexChange }: CarouselProps) {
  const count = gift.photos.length;
  const safeIndex = Math.min(index, count - 1);
  const photo = gift.photos[safeIndex];
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const shownIndex = useRef(safeIndex);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);

  useEffect(() => {
    if (shownIndex.current === safeIndex) return;

    setPreviousIndex(shownIndex.current);
    shownIndex.current = safeIndex;

    const timer = window.setTimeout(() => setPreviousIndex(null), 280);

    return () => window.clearTimeout(timer);
  }, [safeIndex]);

  if (!photo) return null;

  const previousPhoto =
    previousIndex === null ? null : gift.photos[previousIndex];

  const move = (step: number) =>
    onIndexChange((safeIndex + step + count) % count);

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
    }
  };

  return (
    <figure className="space-y-3">
      <div
        className="relative touch-pan-y select-none"
        onPointerDown={(event) => {
          swipeStart.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        {photo.caption && (
          <figcaption className="text-center text-sm text-ink/70 mb-4">
            {photo.caption}
          </figcaption>
        )}
        {previousPhoto && (
          <img
            key={`out-${previousIndex}-${previousPhoto.src}`}
            src={assetUrl(previousPhoto.src)}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            draggable={false}
            className="carousel-fade-out pointer-events-none absolute inset-0 size-full rounded-2xl object-contain"
          />
        )}

        <img
          key={`in-${safeIndex}-${photo.src}`}
          src={assetUrl(photo.src)}
          alt={photo.alt}
          loading="eager"
          decoding="async"
          draggable={false}
          className="carousel-fade-in relative max-h-[55svh] w-full rounded-2xl bg-white/60 object-contain"
        />

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => move(-1)}
              className={`${CAROUSEL_BUTTON} left-2 sm:hidden`}
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="m15 5-7 7 7 7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={() => move(1)}
              className={`${CAROUSEL_BUTTON} right-2 sm:hidden`}
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="m9 5 7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <p className="absolute top-3 right-3 rounded-full bg-ink/55 px-2 py-0.5 text-xs text-cream">
              {safeIndex + 1} / {count}
            </p>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-0">
          {gift.photos.map((item, dot) => (
            <button
              key={`${dot}-${item.src}`}
              type="button"
              aria-label={`Ir a la foto ${dot + 1}`}
              aria-current={dot === safeIndex ? "true" : undefined}
              onClick={() => onIndexChange(dot)}
              className={`${CAROUSEL_DOT} group`}
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  dot === safeIndex
                    ? "w-5 bg-pine"
                    : "w-2.5 bg-pine/25 group-hover:bg-pine/50"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}

function Text({ gift }: { gift: TextGift }) {
  return (
    <div className="space-y-4 rounded-2xl bg-white/70 p-5 text-base leading-relaxed text-ink">
      {gift.body.map((paragraph, index) => (
        <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
      ))}
      {gift.author && (
        <p className="text-right text-sm text-ink/70">— {gift.author}</p>
      )}
    </div>
  );
}

function Video({ gift }: { gift: VideoGift }) {
  return (
    <figure className="space-y-3">
      {gift.caption && (
        <figcaption className="text-center text-sm text-ink/70">
          {gift.caption}
        </figcaption>
      )}
      <video
        controls
        playsInline
        preload="metadata"
        poster={gift.poster ? assetUrl(gift.poster) : undefined}
        className="w-full rounded-2xl bg-black/80"
      >
        <source src={assetUrl(gift.src)} />
      </video>
    </figure>
  );
}

function Poem({ gift }: { gift: PoemGift }) {
  return (
    <div className="space-y-2 rounded-2xl bg-white/70 p-5 text-center text-lg leading-relaxed text-ink">
      {gift.lines.map((line, index) => (
        <p key={`${index}-${line}`}>{line}</p>
      ))}
      {gift.author && (
        <p className="pt-2 text-sm text-ink/70">— {gift.author}</p>
      )}
    </div>
  );
}

function Song({ gift }: { gift: SongGift }) {
  const spotify = parseSpotifyUrl(gift.url);

  return (
    <div className="space-y-3">
      {gift.note && (
        <p className="text-center text-sm text-ink/70">{gift.note}</p>
      )}
      {spotify ? (
        <iframe
          title={gift.title}
          src={spotify.embedUrl}
          height={spotify.height}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="w-full rounded-2xl border-0"
        />
      ) : (
        <a
          href={gift.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-full bg-pine px-5 py-2 text-sm font-semibold text-cream hover:bg-pine/90"
        >
          Abrir en Spotify
        </a>
      )}
    </div>
  );
}

export function GiftContent({
  gift,
  carouselIndex = 0,
  onCarouselChange,
}: {
  gift: Gift;
  carouselIndex?: number;
  onCarouselChange?: (index: number) => void;
}) {
  switch (gift.type) {
    case "picture":
      return <Picture gift={gift} />;
    case "video":
      return <Video gift={gift} />;
    case "poem":
      return <Poem gift={gift} />;
    case "song":
      return <Song gift={gift} />;
    case "carousel":
      return (
        <Carousel
          gift={gift}
          index={carouselIndex}
          onIndexChange={onCarouselChange ?? (() => {})}
        />
      );
    case "text":
      return <Text gift={gift} />;
  }
}
