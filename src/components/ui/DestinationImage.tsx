import {getFlagEmoji, type DestinationSlug} from '@/data/destinations';

type DestinationImageProps = {
  slug: DestinationSlug;
  iso: string;
  name: string;
  alt: string;
  available: boolean;
  eager?: boolean;
  sizes?: string;
  className?: string;
};

export function DestinationImage({
  slug,
  iso,
  name,
  alt,
  available,
  eager = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  className = ''
}: DestinationImageProps) {
  if (!available) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary-100 via-surfaceAlt to-gold-300 text-center dark:from-primary-900 dark:via-surfaceAlt dark:to-gold-500/40 ${className}`}
      >
        <span className="text-4xl" aria-hidden="true">
          {getFlagEmoji(iso)}
        </span>
        <span className="px-4 text-sm font-semibold text-ink">{name}</span>
      </div>
    );
  }

  return (
    <img
      src={`/destinations/${slug}.webp`}
      srcSet={`/destinations/${slug}-sm.webp 800w, /destinations/${slug}.webp 1600w`}
      sizes={sizes}
      width={1600}
      height={1000}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
