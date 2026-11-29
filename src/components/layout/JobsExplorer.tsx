'use client';

import {useLocale, useTranslations} from 'next-intl';
import {useId, useMemo, useState} from 'react';
import {ButtonLink} from '@/components/ui/Button';
import {Reveal} from '@/components/ui/Reveal';
import {
  destinations,
  getFlagEmoji,
  localize,
  type Destination,
  type DestinationSlug
} from '@/data/destinations';
import {getLanguageOptions, jobs, type JobLanguage} from '@/data/jobs';

const titleOptions = jobs.map((job) => job.id);
const languageOptions = getLanguageOptions();
const destinationBySlug = Object.fromEntries(
  destinations.map((destination) => [destination.slug, destination])
) as Record<DestinationSlug, Destination>;

function FilterIcon({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12c3 2 6 3 9 3s6-1 9-3" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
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

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 motion-reduce:transform-none"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function JobsExplorer() {
  const t = useTranslations('Jobs');
  const offers = useTranslations('Jobs.offers');
  const locale = useLocale();
  const languageT = useTranslations('Jobs.languages');
  const contractT = useTranslations('Jobs.contracts');
  const uid = useId();

  const [selectedTitle, setSelectedTitle] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<DestinationSlug | 'all'>(
    'all'
  );
  const [selectedLanguage, setSelectedLanguage] = useState<JobLanguage | 'all'>(
    'all'
  );

  const hasFilters =
    selectedTitle !== 'all' ||
    selectedCountry !== 'all' ||
    selectedLanguage !== 'all';

  const filtered = useMemo(
    () =>
      jobs.filter((job) => {
        if (selectedTitle !== 'all' && job.id !== selectedTitle) {
          return false;
        }
        if (selectedCountry !== 'all' && job.country !== selectedCountry) {
          return false;
        }
        if (
          selectedLanguage !== 'all' &&
          !job.languages.includes(selectedLanguage)
        ) {
          return false;
        }
        return true;
      }),
    [selectedTitle, selectedCountry, selectedLanguage]
  );

  const clearFilters = () => {
    setSelectedTitle('all');
    setSelectedCountry('all');
    setSelectedLanguage('all');
  };

  const selectClass =
    'h-12 w-full appearance-none rounded-xl border border-line bg-surfaceAlt px-4 pe-10 text-sm font-medium text-ink outline-none transition-colors hover:border-primary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/60 dark:bg-white/5 dark:hover:border-gold-500/50 dark:focus:border-gold-400 dark:focus:ring-gold-400/60';
  const optionClass = 'bg-surface text-ink dark:bg-surfaceAlt dark:text-ink';
  const labelClass =
    'block text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted';

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-10">
      <aside
        aria-labelledby={`${uid}-filters`}
        className="h-fit rounded-3xl border border-line bg-surface p-6 shadow-soft lg:sticky lg:top-28"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-50 text-primary-700 dark:bg-gold-500/10 dark:text-gold-300">
            <FilterIcon />
          </span>
          <h2 id={`${uid}-filters`} className="text-lg font-semibold text-ink">
            {t('filterTitle')}
          </h2>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label htmlFor={`${uid}-title`} className={labelClass}>
              {t('titleLabel')}
            </label>
            <div className="relative mt-2">
              <select
                id={`${uid}-title`}
                value={selectedTitle}
                onChange={(event) => setSelectedTitle(event.target.value)}
                className={selectClass}
              >
                <option value="all" className={optionClass}>{t('allTitles')}</option>
                {titleOptions.map((id) => (
                  <option key={id} value={id} className={optionClass}>
                    {offers(`${id}.title`)}
                  </option>
                ))}
              </select>
              <ChevronIcon />
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-country`} className={labelClass}>
              {t('countryLabel')}
            </label>
            <div className="relative mt-2">
              <select
                id={`${uid}-country`}
                value={selectedCountry}
                onChange={(event) =>
                  setSelectedCountry(event.target.value as DestinationSlug | 'all')
                }
                className={selectClass}
              >
                <option value="all" className={optionClass}>{t('allCountries')}</option>
                {destinations.map((destination) => (
                  <option
                    key={destination.slug}
                    value={destination.slug}
                    className={optionClass}
                  >
                    {getFlagEmoji(destination.iso)} {localize(destination.name, locale)}
                  </option>
                ))}
              </select>
              <ChevronIcon />
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-language`} className={labelClass}>
              {t('languageLabel')}
            </label>
            <div className="relative mt-2">
              <select
                id={`${uid}-language`}
                value={selectedLanguage}
                onChange={(event) =>
                  setSelectedLanguage(event.target.value as JobLanguage | 'all')
                }
                className={selectClass}
              >
                <option value="all" className={optionClass}>{t('allLanguages')}</option>
                {languageOptions.map((language) => (
                  <option key={language} value={language} className={optionClass}>
                    {languageT(language)}
                  </option>
                ))}
              </select>
              <ChevronIcon />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasFilters}
          className="mt-6 w-full rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-primary-300 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gold-500/40 dark:text-gold-300 dark:hover:border-gold-400 dark:focus-visible:ring-gold-400"
        >
          {t('clearFilters')}
        </button>

        <p className="mt-4 text-sm text-ink-muted" aria-live="polite">
          {t('resultsCount', {count: filtered.length})}
        </p>
      </aside>

      <div id="job-results" className="scroll-mt-28">
        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
            {filtered.map((job, index) => (
              <Reveal key={job.id} className="h-full" delay={index * 60}>
                <article className="interactive-card group relative flex h-full flex-col overflow-hidden p-6">
                  <span
                    className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-700 dark:bg-gold-500/10 dark:text-gold-300">
                      <BriefcaseIcon />
                    </span>
                    <span className="rounded-full bg-surfaceAlt px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary-700 dark:text-gold-300">
                      {contractT(job.contract)}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-ink">
                    {offers(`${job.id}.title`)}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary-700 dark:text-primary-200">
                    <PinIcon />
                    <span aria-hidden="true">
                      {getFlagEmoji(destinationBySlug[job.country].iso)}
                    </span>
                    {localize(destinationBySlug[job.country].name, locale)}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-ink-muted">
                    {offers(`${job.id}.summary`)}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.languages.map((language) => (
                      <span
                        key={language}
                        className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-muted"
                      >
                        {languageT(language)}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-line pt-5">
                    <ButtonLink href="/contact" size="sm" className="group">
                      {t('apply')}
                      <ArrowIcon />
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="rounded-3xl border border-dashed border-line bg-surfaceAlt p-10 text-center">
            <p className="text-sm text-ink-muted">{t('noResults')}</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400 dark:focus-visible:ring-gold-400"
            >
              {t('clearFilters')}
            </button>
          </Reveal>
        )}
      </div>
    </div>
  );
}
