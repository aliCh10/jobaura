'use client';

import {useLocale, useTranslations} from 'next-intl';
import {useMemo, useState, type FormEvent} from 'react';
import {
  destinations,
  getFlagEmoji,
  localize,
  type DestinationSlug
} from '@/data/destinations';
import {jobs} from '@/data/jobs';
import {DestinationImage} from '@/components/ui/DestinationImage';
import {Reveal} from '@/components/ui/Reveal';
import {Link} from '@/i18n/navigation';

type DestinationExplorerProps = {
  imageAvailability: Record<DestinationSlug, boolean>;
};

const jobCounts = Object.fromEntries(
  destinations.map((destination) => [
    destination.slug,
    jobs.filter((job) => job.country === destination.slug).length
  ])
) as Record<DestinationSlug, number>;

function SearchIcon({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
      aria-hidden="true"
    >
      <path d="M5.2 7.5 10 12.3l4.8-4.8 1.4 1.4L10 15.1 3.8 8.9l1.4-1.4Z" />
    </svg>
  );
}

export function DestinationExplorer({imageAvailability}: DestinationExplorerProps) {
  const t = useTranslations('Destinations');
  const locale = useLocale();
  const [query, setQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<DestinationSlug | 'all'>(
    'all'
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();

    return destinations.filter((destination) => {
      if (selectedCountry !== 'all' && destination.slug !== selectedCountry) {
        return false;
      }

      if (!term) {
        return true;
      }

      return [
        destination.slug,
        destination.iso,
        localize(destination.name, locale),
        localize(destination.summary, locale),
        ...destination.sectors.map((sector) => localize(sector, locale))
      ].some((field) => field.toLocaleLowerCase().includes(term));
    });
  }, [query, selectedCountry, locale]);

  const clearSearch = () => {
    setQuery('');
    setSelectedCountry('all');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const results = document.getElementById('destination-results');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    results?.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'start'});
  };

  return (
    <div className="mt-10">
      <form
        role="search"
        onSubmit={handleSubmit}
        className="rounded-3xl border border-line bg-surface p-3 shadow-soft transition-[box-shadow,border-color] duration-300 focus-within:border-gold-500/50 focus-within:shadow-glow sm:p-4"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <label htmlFor="destination-search" className="sr-only">
              {t('searchLabel')}
            </label>
            <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink-muted">
              <SearchIcon />
            </span>
            <input
              id="destination-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('searchPlaceholder')}
              className="h-14 w-full rounded-2xl border border-line bg-surfaceAlt ps-12 pe-4 text-base text-ink outline-none transition-colors placeholder:text-ink-muted hover:border-primary-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/25 dark:bg-white/5 dark:hover:border-gold-500/50 [&::-webkit-search-cancel-button]:appearance-none"
            />
          </div>

          <div className="relative lg:w-56">
            <label htmlFor="destination-country" className="sr-only">
              {t('allCountries')}
            </label>
            <select
              id="destination-country"
              value={selectedCountry}
              onChange={(event) =>
                setSelectedCountry(event.target.value as DestinationSlug | 'all')
              }
              className="h-14 w-full appearance-none rounded-2xl border border-line bg-surfaceAlt px-4 pe-10 text-sm font-medium text-ink outline-none transition-colors hover:border-primary-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/25 dark:bg-white/5 dark:hover:border-gold-500/50"
            >
              <option
                value="all"
                className="bg-surface text-ink dark:bg-surfaceAlt dark:text-ink"
              >
                {t('allCountries')}
              </option>
              {destinations.map((destination) => (
                <option
                  key={destination.slug}
                  value={destination.slug}
                  className="bg-surface text-ink dark:bg-surfaceAlt dark:text-ink"
                >
                  {getFlagEmoji(destination.iso)} {localize(destination.name, locale)}
                </option>
              ))}
            </select>
            <ChevronIcon />
          </div>

          <div className="flex gap-3">
            {query || selectedCountry !== 'all' ? (
              <button
                type="button"
                onClick={clearSearch}
                aria-label={t('clearSearch')}
                className="inline-flex h-14 items-center justify-center rounded-2xl border border-line px-4 text-sm font-semibold text-ink-muted transition-colors hover:border-primary-300 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-400 dark:border-gold-500/40 dark:text-gold-300 dark:hover:bg-gold-500/10 dark:focus-visible:ring-gold-400"
              >
                {t('clearSearch')}
              </button>
            ) : null}
            <button
              type="submit"
              className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-600 px-7 text-sm font-bold text-white shadow-soft transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400 dark:focus-visible:ring-gold-400 lg:flex-none"
            >
              <SearchIcon className="h-4 w-4" />
              {t('searchButton')}
            </button>
          </div>
        </div>
      </form>

      <p className="mt-3 text-sm text-ink-muted" aria-live="polite">
        {t('resultsCount', {count: filtered.length})}
      </p>

      <div id="destination-results" className="scroll-mt-24">
        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((destination, index) => {
              const name = localize(destination.name, locale);

              return (
                <Reveal key={destination.slug} className="h-full" delay={index * 70}>
                  <Link
                    href={`/destinations/${destination.slug}`}
                    className="interactive-card group block h-full overflow-hidden focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-surfaceAlt">
                      <DestinationImage
                        slug={destination.slug}
                        iso={destination.iso}
                        name={name}
                        alt={localize(destination.imageAlt, locale)}
                        available={imageAvailability[destination.slug]}
                        className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                      />
                      {jobCounts[destination.slug] > 0 ? (
                        <span className="absolute bottom-3 start-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-700 backdrop-blur dark:bg-primary-900/85 dark:text-white">
                          {t('jobs', {count: jobCounts[destination.slug]})}
                        </span>
                      ) : null}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="inline-flex items-center gap-2 text-xl font-semibold text-ink">
                          <span aria-hidden="true">{getFlagEmoji(destination.iso)}</span>
                          {name}
                        </h3>
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary-600 dark:text-primary-200">
                          {destination.iso}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-ink-muted">
                        {localize(destination.summary, locale)}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 dark:text-primary-200">
                        {t('explore')}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <Reveal className="mt-6 rounded-3xl border border-dashed border-line bg-surfaceAlt p-10 text-center">
            <p className="text-sm text-ink-muted">{t('noResults')}</p>
            <button
              type="button"
              onClick={clearSearch}
              className="mt-4 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400 dark:focus-visible:ring-gold-400"
            >
              {t('clearSearch')}
            </button>
          </Reveal>
        )}
      </div>
    </div>
  );
}
