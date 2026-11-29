'use client';

import {useTranslations} from 'next-intl';
import {useEffect, useState} from 'react';

const scrollThreshold = 400;

export function BackToTop() {
  const t = useTranslations('Common');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > scrollThreshold);

    update();
    window.addEventListener('scroll', update, {passive: true});

    return () => window.removeEventListener('scroll', update);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'});
  };

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t('backToTop')}
      title={t('backToTop')}
      className="fixed bottom-5 start-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/40 bg-primary-600 text-white shadow-lg transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-glow focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 motion-safe:animate-fade-up dark:border-gold-500/60 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400 dark:focus-visible:ring-gold-400 motion-reduce:transform-none"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
