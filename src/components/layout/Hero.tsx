import {useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';

export function Hero() {
  const t = useTranslations('Home');

  return (
    <section className="relative overflow-hidden border-b border-primary-100 bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:border-white/10 dark:from-primary-600 dark:via-primary-700 dark:to-primary-900">
      <div
        aria-hidden="true"
        className="absolute -end-24 -top-24 h-80 w-80 rounded-full bg-primary-200/40 blur-3xl motion-safe:animate-float dark:bg-primary-300/20"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -start-20 h-72 w-72 rounded-full bg-primary-100/70 blur-3xl motion-safe:animate-float [animation-delay:-4s] dark:bg-primary-400/10"
      />
      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 motion-safe:animate-fade-up dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
            <span
              className="h-1.5 w-1.5 rounded-full bg-gold-500 motion-safe:animate-pulse"
              aria-hidden="true"
            />
            {t('eyebrow')}
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-ink motion-safe:animate-fade-up [animation-delay:80ms] sm:text-5xl lg:text-6xl dark:text-white">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-ink-muted motion-safe:animate-fade-up [animation-delay:160ms] sm:text-lg dark:text-primary-100/80">
            {t('description')}
          </p>
          <div className="mt-9 flex flex-col gap-3 motion-safe:animate-fade-up [animation-delay:240ms] sm:flex-row">
            <ButtonLink href="/jobs" size="lg">
              {t('exploreJobs')}
            </ButtonLink>
            <ButtonLink href="/apply" variant="outline" size="lg">
              {t('spontaneousApply')}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
