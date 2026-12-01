import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {ButtonLink} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';
import {siteConfig} from '@/config/site';
import {defaultLocale, isLocale, locales} from '@/i18n/locales';

type PrivacyPageProps = {
  params: Promise<{locale: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: PrivacyPageProps): Promise<Metadata> {
  const {locale: requestedLocale} = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = await getTranslations({locale, namespace: 'Privacy'});

  return {
    title: t('metaTitle'),
    description: t('metaDescription')
  };
}

export default async function PrivacyPage({params}: PrivacyPageProps) {
  const {locale} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations('Privacy');

  // Texte à faire valider par le client
  const sections = [
    {title: t('collectedTitle'), body: t('collectedBody')},
    {title: t('purposeTitle'), body: t('purposeBody')},
    {title: t('recipientTitle'), body: t('recipientBody')},
    {title: t('retentionTitle'), body: t('retentionBody')},
    {
      title: t('rightsTitle'),
      body: t('rightsBody', {email: siteConfig.email})
    }
  ];

  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
            {t('eyebrow')}
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t('title')}
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-muted">{t('intro')}</p>
        </Reveal>

        <Reveal className="mt-12 max-w-4xl" delay={80}>
          <div className="grid gap-4 sm:grid-cols-2">
            {sections.map((section) => (
              <div
                key={section.title}
                className="rounded-3xl border border-line bg-surface p-6 shadow-soft"
              >
                <h2 className="text-lg font-bold tracking-tight text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{section.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10" delay={140}>
          <ButtonLink href="/" variant="outline" size="lg">
            {t('home')}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
