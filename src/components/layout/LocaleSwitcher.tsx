'use client';

import {useLocale, useTranslations} from 'next-intl';
import {useTransition, type ChangeEvent} from 'react';
import {isLocale, locales, localeLabels} from '@/i18n/locales';
import {getPathname, usePathname} from '@/i18n/navigation';

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('LocaleSwitcher');
  const [isPending, startTransition] = useTransition();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;

    if (!isLocale(nextLocale) || nextLocale === locale) {
      return;
    }

    const localizedPath = getPathname({href: pathname, locale: nextLocale});
    const destination =
      localizedPath === '/' || localizedPath.endsWith('/')
        ? localizedPath
        : `${localizedPath}/`;

    startTransition(() => {
      window.location.assign(
        `${destination}${window.location.search}${window.location.hash}`
      );
    });
  };

  return (
    <div className="relative">
      <label className="sr-only" htmlFor="locale-switcher">
        {t('label')}
      </label>
      <select
        id="locale-switcher"
        value={locale}
        onChange={handleChange}
        disabled={isPending}
        className="appearance-none rounded-full border border-line bg-surface py-2 ps-3 pe-8 text-sm font-medium text-ink transition-colors hover:border-primary-300 focus:border-primary-500 disabled:opacity-60 dark:border-white/20 dark:bg-white/10 dark:text-ink dark:hover:border-gold-500/50 dark:focus:border-gold-400"
      >
        {locales.map((item) => (
          <option
            key={item}
            value={item}
            className="bg-surface text-ink dark:bg-surfaceAlt dark:text-ink"
          >
            {localeLabels[item]}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted dark:text-white/70"
      >
        <path d="M5.2 7.5 10 12.3l4.8-4.8 1.4 1.4L10 15.1 3.8 8.9l1.4-1.4Z" />
      </svg>
    </div>
  );
}
