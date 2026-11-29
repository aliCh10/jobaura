import {useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';

type IconProps = {className?: string};

function CheckIcon({className = 'h-4 w-4'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function CompassIcon({className = 'h-6 w-6'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  );
}

function ExpertiseIcon({className = 'h-6 w-6'}: IconProps) {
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
      <path d="M12 3 3 7l9 4 9-4-9-4Z" />
      <path d="M3 12l9 4 9-4M3 17l9 4 9-4" />
    </svg>
  );
}

function HumanityIcon({className = 'h-6 w-6'}: IconProps) {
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
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M17 11v6M14 14h6" />
    </svg>
  );
}

function TransparencyIcon({className = 'h-6 w-6'}: IconProps) {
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
      <path d="M12 3c4 4 7 7 7 11a7 7 0 1 1-14 0c0-4 3-7 7-11Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 5 0c0-1.4-2.5-3.5-2.5-3.5S9.5 12.6 9.5 14Z" />
    </svg>
  );
}

function CommitmentIcon({className = 'h-6 w-6'}: IconProps) {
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
      <path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.6 6.8 19l1-5.8L3.5 9.2l5.9-.9L12 3Z" />
    </svg>
  );
}

const missionPointKeys = ['guidance', 'network', 'followUp'] as const;
const valueKeys = ['expertise', 'humanity', 'transparency', 'commitment'] as const;

const valueIcons = {
  expertise: ExpertiseIcon,
  humanity: HumanityIcon,
  transparency: TransparencyIcon,
  commitment: CommitmentIcon
};

export function AboutMission() {
  const t = useTranslations('About.mission');
  const points = useTranslations('About.mission.points');

  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
              {t('eyebrow')}
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t('title')}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink-muted">
              {t('body')}
            </p>

            <ul className="mt-8 space-y-5">
              {missionPointKeys.map((key) => (
                <li key={key} className="flex gap-4">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700 dark:bg-gold-500/10 dark:text-gold-300">
                    <CheckIcon />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">
                      {points(`${key}.title`)}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-ink-muted">
                      {points(`${key}.description`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-primary-50 via-white to-primary-100 p-8 shadow-soft dark:border-white/10 dark:from-primary-600 dark:via-primary-700 dark:to-primary-900 sm:p-10">
              <div
                aria-hidden="true"
                className="absolute -end-20 -top-20 h-64 w-64 rounded-full bg-primary-200/50 blur-3xl dark:bg-gold-500/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -start-16 h-64 w-64 rounded-full bg-gold-400/20 blur-3xl dark:bg-primary-300/10"
              />
              <div className="relative grid min-h-[22rem] place-items-center">
                <span
                  aria-hidden="true"
                  className="absolute h-64 w-64 rounded-full border border-primary-200/70 dark:border-white/10"
                />
                <span
                  aria-hidden="true"
                  className="absolute h-48 w-48 rounded-full border border-primary-200/70 dark:border-white/10"
                />
                <span className="grid h-52 w-52 place-items-center rounded-full border border-white/60 bg-white/50 shadow-soft backdrop-blur dark:border-white/20 dark:bg-white/5">
                  <span className="grid h-28 w-28 place-items-center rounded-full bg-primary-600 text-white shadow-glow dark:bg-gold-500 dark:text-primary-900">
                    <CompassIcon className="h-12 w-12" />
                  </span>
                </span>
                <span className="absolute bottom-0 rounded-full border border-white/40 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-700 backdrop-blur dark:border-white/20 dark:bg-white/10 dark:text-gold-200">
                  {t('visualLabel')}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function AboutValues() {
  const t = useTranslations('About.values');
  const items = useTranslations('About.values.items');

  return (
    <section className="border-b border-line bg-surfaceAlt py-20 sm:py-24 dark:bg-primary-700/25">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="inline-flex rounded-full border border-primary-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
            {t('eyebrow')}
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-7 text-ink-muted">
            {t('description')}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {valueKeys.map((key, index) => {
            const Icon = valueIcons[key];

            return (
              <Reveal key={key} className="h-full" delay={index * 70}>
                <article className="interactive-card group h-full p-6">
                  <span className="icon-tile">
                    <Icon />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">
                    {items(`${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-muted">
                    {items(`${key}.description`)}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function AboutCta() {
  const t = useTranslations('About.cta');

  return (
    <section className="bg-canvas py-16 sm:py-20">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 px-6 py-12 text-white shadow-glow sm:px-12">
          <div
            aria-hidden="true"
            className="absolute -end-16 -top-24 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -start-16 h-72 w-72 rounded-full bg-primary-300/20 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-100">
              {t('eyebrow')}
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              {t('title')}
            </h2>
            <p className="mt-4 text-base leading-7 text-primary-100/85">
              {t('description')}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                {t('button')}
              </ButtonLink>
              <ButtonLink href="/jobs" variant="outline" size="lg">
                {t('secondary')}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
