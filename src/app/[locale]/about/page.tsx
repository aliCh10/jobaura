import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {AboutCta, AboutMission, AboutValues} from '@/components/layout/About';
import {StatsGrid} from '@/components/layout/StatsGrid';
import {ButtonLink} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';
import {defaultLocale, isLocale, locales} from '@/i18n/locales';

type AboutPageProps = {
  params: Promise<{locale: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: AboutPageProps): Promise<Metadata> {
  const {locale: requestedLocale} = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = await getTranslations({locale, namespace: 'About'});

  return {
    title: t('metaTitle'),
    description: t('metaDescription')
  };
}

export default async function AboutPage({params}: AboutPageProps) {
  const {locale} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations('About');

  return (
    <>
      <section className="relative overflow-hidden border-b border-primary-100 bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:border-white/10 dark:from-primary-600 dark:via-primary-700 dark:to-primary-900">
        <div
          aria-hidden="true"
          className="absolute -end-24 -top-24 h-80 w-80 rounded-full bg-primary-200/40 blur-3xl motion-safe:animate-float dark:bg-primary-300/20"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -start-20 h-72 w-72 rounded-full bg-primary-100/70 blur-3xl motion-safe:animate-float [animation-delay:-4s] dark:bg-gold-500/10"
        />
        <Container className="relative py-20 sm:py-28">
          <Reveal className="max-w-3xl">
            <p className="inline-flex rounded-full border border-primary-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
              {t('eyebrow')}
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-6xl dark:text-white">
              {t('title')}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-ink-muted sm:text-lg dark:text-primary-100/80">
              {t('description')}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                {t('primaryCta')}
              </ButtonLink>
              <ButtonLink href="/jobs" variant="outline" size="lg">
                {t('secondaryCta')}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <AboutMission />
      <AboutValues />
      <StatsGrid />
      <AboutCta />
    </>
  );
}
