import {existsSync} from 'node:fs';
import path from 'node:path';
import {destinations, type DestinationSlug} from '@/data/destinations';

export type DestinationImageAvailability = Record<DestinationSlug, boolean>;

export function hasDestinationImage(slug: DestinationSlug): boolean {
  const directory = path.join(process.cwd(), 'public', 'destinations');

  return (
    existsSync(path.join(directory, `${slug}.webp`)) &&
    existsSync(path.join(directory, `${slug}-sm.webp`))
  );
}

export function getDestinationImageAvailability(): DestinationImageAvailability {
  return Object.fromEntries(
    destinations.map((destination) => [
      destination.slug,
      hasDestinationImage(destination.slug)
    ])
  ) as DestinationImageAvailability;
}
