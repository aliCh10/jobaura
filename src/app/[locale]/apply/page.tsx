import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {ApplyForm} from '@/components/forms/ApplyForm';
import {buttonStyles} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';
import {siteConfig, whatsappHref} from '@/config/site';
import {defaultLocale, isLocale, locales} from '@/i18n/locales';

type ApplyPageProps = {
  params: Promise<{locale: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: ApplyPageProps): Promise<Metadata> {
  const {locale: requestedLocale} = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = await getTranslations({locale, namespace: 'Apply'});

  return {
    title: t('metaTitle'),
    description: t('metaDescription')
  };
}

export default async function ApplyPage({params}: ApplyPageProps) {
  const {locale} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations('Apply');
  const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(t('emailSubject'))}`;

  return (
    <>
      <section className="border-b border-line bg-canvas py-20 sm:py-24">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
              {t('eyebrow')}
            </p>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t('title')}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink-muted">
              {t('description')}
            </p>
          </Reveal>

          <Reveal className="mt-12" delay={80}>
            <h2 className="text-xl font-bold tracking-tight text-ink">
              {t('stepsTitle')}
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {[t('step1'), t('step2'), t('step3')].map((step, index) => (
                <li
                  key={step}
                  className="rounded-3xl border border-line bg-surface p-6 shadow-soft"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-100 text-sm font-bold text-primary-700 dark:bg-gold-500/15 dark:text-gold-300">
                    {index + 1}
                  </span>
                  <p className="mt-4 text-sm leading-6 text-ink-muted">{step}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-14" delay={140}>
            <h2 className="text-xl font-bold tracking-tight text-ink">
              {t('contactTitle')}
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              {t('contactDescription')}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref(t('whatsappMessage'))}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({size: 'lg'})}
              >
                {t('whatsappCta')}
              </a>
              <a href={emailHref} className={buttonStyles({variant: 'outline', size: 'lg'})}>
                {t('emailCta')}
              </a>
              <a href={siteConfig.phoneHref} className={buttonStyles({variant: 'ghost', size: 'lg'})}>
                {t('phoneCta')}
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      <section
        id="apply-form"
        data-form-slot="application"
        className="border-b border-line bg-surfaceAlt/40 py-16 sm:py-20"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                {t('formTitle')}
              </h2>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                {t('formDescription')}
              </p>
            </div>
            <div className="mx-auto mt-10 max-w-4xl">
              <ApplyForm />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
