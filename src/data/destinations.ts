import rawDestinations from './destinations.json';
import {isLocale} from '@/i18n/locales';

export type LocalizedText = {fr: string; en: string; ar: string};

export type DestinationSlug =
  | 'armenia'
  | 'belgium'
  | 'bulgaria'
  | 'croatia'
  | 'germany'
  | 'hungary';

export type Destination = {
  slug: DestinationSlug;
  iso: string;
  name: LocalizedText;
  imageUrl: string;
  imageAlt: LocalizedText;
  summary: LocalizedText;
  sectors: LocalizedText[];
  requirements: LocalizedText[];
};

export const destinations = rawDestinations as Destination[];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export function localize(text: LocalizedText, locale: string): string {
  return isLocale(locale) ? text[locale] : text.fr;
}

export function getFlagEmoji(iso: string): string {
  return iso
    .toUpperCase()
    .replace(/[A-Z]/g, (letter) =>
      String.fromCodePoint(letter.charCodeAt(0) + 127397)
    );
}
