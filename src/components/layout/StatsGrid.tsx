import {useTranslations} from 'next-intl';
import type {ReactNode} from 'react';
import {AnimatedNumber} from '@/components/layout/AnimatedNumber';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';
import {stats, type StatKey} from '@/data/stats';

function BriefcaseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12c3 2 6 3 9 3s6-1 9-3" />
    </svg>
  );
}

function VisaIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
      <path d="M14 3v6h6M8 13l2 2 4-4" />
    </svg>
  );
}

function PartnersIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.8M18 14a6 6 0 0 1 3 5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.4 4 5.5 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.5-4-9s1.4-6.6 4-9Z" />
    </svg>
  );
}

const icons: Record<StatKey, ReactNode> = {
  openJobs: <BriefcaseIcon />,
  visasApproved: <VisaIcon />,
  partners: <PartnersIcon />,
  countries: <GlobeIcon />
};

export function StatsGrid() {
  const t = useTranslations('Stats');

  return (
    <section
      aria-labelledby="stats-title"
      className="border-b border-line bg-surfaceAlt py-12 dark:bg-primary-700/25 sm:py-14"
    >
      <Container>
        <h2 id="stats-title" className="sr-only">
          {t('title')}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.key} className="h-full" delay={index * 70}>
              <article className="interactive-card group relative h-full p-6">
                <span
                  className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="icon-tile">{icons[stat.key]}</div>
                <p className="mt-5 text-3xl font-bold tracking-tight text-ink tabular-nums">
                  <AnimatedNumber value={stat.value} />
                </p>
                <p className="mt-1 text-sm font-medium text-ink-muted">{t(stat.key)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
