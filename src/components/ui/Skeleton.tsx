'use client';

import {useTranslations} from 'next-intl';
import type {ReactNode} from 'react';

type SkeletonProps = {
  className?: string;
};

export function Skeleton({className = ''}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={`block animate-pulse rounded-lg bg-primary-100 dark:bg-white/10 ${className}`}
    />
  );
}

export function LoadingRegion({children}: {children: ReactNode}) {
  const t = useTranslations('Common');

  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{t('loading')}</span>
      {children}
    </div>
  );
}
