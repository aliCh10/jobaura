import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {JobsExplorer} from '@/components/layout/JobsExplorer';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';
import {defaultLocale, isLocale, locales} from '@/i18n/locales';

type JobsPageProps = {
  params: Promise<{locale: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: JobsPageProps): Promise<Metadata> {
  const {locale: requestedLocale} = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = await getTranslations({locale, namespace: 'Jobs'});

  return {
    title: t('metaTitle'),
    description: t('metaDescription')
  };
}

export default async function JobsPage({params}: JobsPageProps) {
  const {locale} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations('Jobs');

  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
            {t('eyebrow')}
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t('title')}
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-muted">
            {t('description')}
          </p>
        </Reveal>

        <JobsExplorer />
      </Container>
    </section>
  );
}
